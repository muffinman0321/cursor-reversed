function (e, t) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          }), t.assert = function (e, t) {
            if (!e) throw new Error("ASSERT: " + t);
          };
        }, function (e, t) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var r = function () {
            function e() {
              this.errors = [], this.tolerant = !1;
            }
            return e.prototype.recordError = function (e) {
              this.errors.push(e);
            }, e.prototype.tolerate = function (e) {
              if (!this.tolerant) throw e;
              this.recordError(e);
            }, e.prototype.constructError = function (e, t) {
              var r = new Error(e);
              try {
                throw r;
              } catch (e) {
                Object.create && Object.defineProperty && (r = Object.create(e), Object.defineProperty(r, "column", {
                  value: t
                }));
              }
              return r;
            }, e.prototype.createError = function (e, t, r, n) {
              var s = "Line " + t + ": " + n,
                o = this.constructError(s, r);
              return o.index = e, o.lineNumber = t, o.description = n, o;
            }, e.prototype.throwError = function (e, t, r, n) {
              throw this.createError(e, t, r, n);
            }, e.prototype.tolerateError = function (e, t, r, n) {
              var s = this.createError(e, t, r, n);
              if (!this.tolerant) throw s;
              this.recordError(s);
            }, e;
          }();
          t.ErrorHandler = r;
        }, function (e, t) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          }), t.Messages = {
            BadGetterArity: "Getter must not have any formal parameters",
            BadSetterArity: "Setter must have exactly one formal parameter",
            BadSetterRestParameter: "Setter function argument must not be a rest parameter",
            ConstructorIsAsync: "Class constructor may not be an async method",
            ConstructorSpecialMethod: "Class constructor may not be an accessor",
            DeclarationMissingInitializer: "Missing initializer in %0 declaration",
            DefaultRestParameter: "Unexpected token =",
            DuplicateBinding: "Duplicate binding %0",
            DuplicateConstructor: "A class may only have one constructor",
            DuplicateProtoProperty: "Duplicate __proto__ fields are not allowed in object literals",
            ForInOfLoopInitializer: "%0 loop variable declaration may not have an initializer",
            GeneratorInLegacyContext: "Generator declarations are not allowed in legacy contexts",
            IllegalBreak: "Illegal break statement",
            IllegalContinue: "Illegal continue statement",
            IllegalExportDeclaration: "Unexpected token",
            IllegalImportDeclaration: "Unexpected token",
            IllegalLanguageModeDirective: "Illegal 'use strict' directive in function with non-simple parameter list",
            IllegalReturn: "Illegal return statement",
            InvalidEscapedReservedWord: "Keyword must not contain escaped characters",
            InvalidHexEscapeSequence: "Invalid hexadecimal escape sequence",
            InvalidLHSInAssignment: "Invalid left-hand side in assignment",
            InvalidLHSInForIn: "Invalid left-hand side in for-in",
            InvalidLHSInForLoop: "Invalid left-hand side in for-loop",
            InvalidModuleSpecifier: "Unexpected token",
            InvalidRegExp: "Invalid regular expression",
            LetInLexicalBinding: "let is disallowed as a lexically bound name",
            MissingFromClause: "Unexpected token",
            MultipleDefaultsInSwitch: "More than one default clause in switch statement",
            NewlineAfterThrow: "Illegal newline after throw",
            NoAsAfterImportNamespace: "Unexpected token",
            NoCatchOrFinally: "Missing catch or finally after try",
            ParameterAfterRestParameter: "Rest parameter must be last formal parameter",
            Redeclaration: "%0 '%1' has already been declared",
            StaticPrototype: "Classes may not have static property named prototype",
            StrictCatchVariable: "Catch variable may not be eval or arguments in strict mode",
            StrictDelete: "Delete of an unqualified identifier in strict mode.",
            StrictFunction: "In strict mode code, functions can only be declared at top level or inside a block",
            StrictFunctionName: "Function name may not be eval or arguments in strict mode",
            StrictLHSAssignment: "Assignment to eval or arguments is not allowed in strict mode",
            StrictLHSPostfix: "Postfix increment/decrement may not have eval or arguments operand in strict mode",
            StrictLHSPrefix: "Prefix increment/decrement may not have eval or arguments operand in strict mode",
            StrictModeWith: "Strict mode code may not include a with statement",
            StrictOctalLiteral: "Octal literals are not allowed in strict mode.",
            StrictParamDupe: "Strict mode function may not have duplicate parameter names",
            StrictParamName: "Parameter name eval or arguments is not allowed in strict mode",
            StrictReservedWord: "Use of future reserved word in strict mode",
            StrictVarName: "Variable name may not be eval or arguments in strict mode",
            TemplateOctalLiteral: "Octal literals are not allowed in template strings.",
            UnexpectedEOS: "Unexpected end of input",
            UnexpectedIdentifier: "Unexpected identifier",
            UnexpectedNumber: "Unexpected number",
            UnexpectedReserved: "Unexpected reserved word",
            UnexpectedString: "Unexpected string",
            UnexpectedTemplate: "Unexpected quasi %0",
            UnexpectedToken: "Unexpected token %0",
            UnexpectedTokenIllegal: "Unexpected token ILLEGAL",
            UnknownLabel: "Undefined label '%0'",
            UnterminatedRegExp: "Invalid regular expression: missing /"
          };
        }, function (e, t, r) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          });
          var n = r(9),
            s = r(4),
            o = r(11);
          function i(e) {
            return "0123456789abcdef".indexOf(e.toLowerCase());
          }
          function a(e) {
            return "01234567".indexOf(e);
          }
          var c = function () {
            function e(e, t) {
              this.source = e, this.errorHandler = t, this.trackComment = !1, this.isModule = !1, this.length = e.length, this.index = 0, this.lineNumber = e.length > 0 ? 1 : 0, this.lineStart = 0, this.curlyStack = [];
            }
            return e.prototype.saveState = function () {
              return {
                index: this.index,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart
              };
            }, e.prototype.restoreState = function (e) {
              this.index = e.index, this.lineNumber = e.lineNumber, this.lineStart = e.lineStart;
            }, e.prototype.eof = function () {
              return this.index >= this.length;
            }, e.prototype.throwUnexpectedToken = function (e) {
              return void 0 === e && (e = o.Messages.UnexpectedTokenIllegal), this.errorHandler.throwError(this.index, this.lineNumber, this.index - this.lineStart + 1, e);
            }, e.prototype.tolerateUnexpectedToken = function (e) {
              void 0 === e && (e = o.Messages.UnexpectedTokenIllegal), this.errorHandler.tolerateError(this.index, this.lineNumber, this.index - this.lineStart + 1, e);
            }, e.prototype.skipSingleLineComment = function (e) {
              var t,
                r,
                n = [];
              for (this.trackComment && (n = [], t = this.index - e, r = {
                start: {
                  line: this.lineNumber,
                  column: this.index - this.lineStart - e
                },
                end: {}
              }); !this.eof();) {
                var o = this.source.charCodeAt(this.index);
                if (++this.index, s.Character.isLineTerminator(o)) {
                  if (this.trackComment) {
                    r.end = {
                      line: this.lineNumber,
                      column: this.index - this.lineStart - 1
                    };
                    var i = {
                      multiLine: !1,
                      slice: [t + e, this.index - 1],
                      range: [t, this.index - 1],
                      loc: r
                    };
                    n.push(i);
                  }
                  return 13 === o && 10 === this.source.charCodeAt(this.index) && ++this.index, ++this.lineNumber, this.lineStart = this.index, n;
                }
              }
              return this.trackComment && (r.end = {
                line: this.lineNumber,
                column: this.index - this.lineStart
              }, i = {
                multiLine: !1,
                slice: [t + e, this.index],
                range: [t, this.index],
                loc: r
              }, n.push(i)), n;
            }, e.prototype.skipMultiLineComment = function () {
              var e,
                t,
                r = [];
              for (this.trackComment && (r = [], e = this.index - 2, t = {
                start: {
                  line: this.lineNumber,
                  column: this.index - this.lineStart - 2
                },
                end: {}
              }); !this.eof();) {
                var n = this.source.charCodeAt(this.index);
                if (s.Character.isLineTerminator(n)) 13 === n && 10 === this.source.charCodeAt(this.index + 1) && ++this.index, ++this.lineNumber, ++this.index, this.lineStart = this.index;else if (42 === n) {
                  if (47 === this.source.charCodeAt(this.index + 1)) {
                    if (this.index += 2, this.trackComment) {
                      t.end = {
                        line: this.lineNumber,
                        column: this.index - this.lineStart
                      };
                      var o = {
                        multiLine: !0,
                        slice: [e + 2, this.index - 2],
                        range: [e, this.index],
                        loc: t
                      };
                      r.push(o);
                    }
                    return r;
                  }
                  ++this.index;
                } else ++this.index;
              }
              return this.trackComment && (t.end = {
                line: this.lineNumber,
                column: this.index - this.lineStart
              }, o = {
                multiLine: !0,
                slice: [e + 2, this.index],
                range: [e, this.index],
                loc: t
              }, r.push(o)), this.tolerateUnexpectedToken(), r;
            }, e.prototype.scanComments = function () {
              var e;
              this.trackComment && (e = []);
              for (var t = 0 === this.index; !this.eof();) {
                var r = this.source.charCodeAt(this.index);
                if (s.Character.isWhiteSpace(r)) ++this.index;else if (s.Character.isLineTerminator(r)) ++this.index, 13 === r && 10 === this.source.charCodeAt(this.index) && ++this.index, ++this.lineNumber, this.lineStart = this.index, t = !0;else if (47 === r) {
                  if (47 === (r = this.source.charCodeAt(this.index + 1))) {
                    this.index += 2;
                    var n = this.skipSingleLineComment(2);
                    this.trackComment && (e = e.concat(n)), t = !0;
                  } else {
                    if (42 !== r) break;
                    this.index += 2, n = this.skipMultiLineComment(), this.trackComment && (e = e.concat(n));
                  }
                } else if (t && 45 === r) {
                  if (45 !== this.source.charCodeAt(this.index + 1) || 62 !== this.source.charCodeAt(this.index + 2)) break;
                  this.index += 3, n = this.skipSingleLineComment(3), this.trackComment && (e = e.concat(n));
                } else {
                  if (60 !== r || this.isModule) break;
                  if ("!--" !== this.source.slice(this.index + 1, this.index + 4)) break;
                  this.index += 4, n = this.skipSingleLineComment(4), this.trackComment && (e = e.concat(n));
                }
              }
              return e;
            }, e.prototype.isFutureReservedWord = function (e) {
              switch (e) {
                case "enum":
                case "export":
                case "import":
                case "super":
                  return !0;
                default:
                  return !1;
              }
            }, e.prototype.isStrictModeReservedWord = function (e) {
              switch (e) {
                case "implements":
                case "interface":
                case "package":
                case "private":
                case "protected":
                case "public":
                case "static":
                case "yield":
                case "let":
                  return !0;
                default:
                  return !1;
              }
            }, e.prototype.isRestrictedWord = function (e) {
              return "eval" === e || "arguments" === e;
            }, e.prototype.isKeyword = function (e) {
              switch (e.length) {
                case 2:
                  return "if" === e || "in" === e || "do" === e;
                case 3:
                  return "var" === e || "for" === e || "new" === e || "try" === e || "let" === e;
                case 4:
                  return "this" === e || "else" === e || "case" === e || "void" === e || "with" === e || "enum" === e;
                case 5:
                  return "while" === e || "break" === e || "catch" === e || "throw" === e || "const" === e || "yield" === e || "class" === e || "super" === e;
                case 6:
                  return "return" === e || "typeof" === e || "delete" === e || "switch" === e || "export" === e || "import" === e;
                case 7:
                  return "default" === e || "finally" === e || "extends" === e;
                case 8:
                  return "function" === e || "continue" === e || "debugger" === e;
                case 10:
                  return "instanceof" === e;
                default:
                  return !1;
              }
            }, e.prototype.codePointAt = function (e) {
              var t = this.source.charCodeAt(e);
              if (t >= 55296 && t <= 56319) {
                var r = this.source.charCodeAt(e + 1);
                r >= 56320 && r <= 57343 && (t = 1024 * (t - 55296) + r - 56320 + 65536);
              }
              return t;
            }, e.prototype.scanHexEscape = function (e) {
              for (var t = "u" === e ? 4 : 2, r = 0, n = 0; n < t; ++n) {
                if (this.eof() || !s.Character.isHexDigit(this.source.charCodeAt(this.index))) return null;
                r = 16 * r + i(this.source[this.index++]);
              }
              return String.fromCharCode(r);
            }, e.prototype.scanUnicodeCodePointEscape = function () {
              var e = this.source[this.index],
                t = 0;
              for ("}" === e && this.throwUnexpectedToken(); !this.eof() && (e = this.source[this.index++], s.Character.isHexDigit(e.charCodeAt(0)));) t = 16 * t + i(e);
              return (t > 1114111 || "}" !== e) && this.throwUnexpectedToken(), s.Character.fromCodePoint(t);
            }, e.prototype.getIdentifier = function () {
              for (var e = this.index++; !this.eof();) {
                var t = this.source.charCodeAt(this.index);
                if (92 === t) return this.index = e, this.getComplexIdentifier();
                if (t >= 55296 && t < 57343) return this.index = e, this.getComplexIdentifier();
                if (!s.Character.isIdentifierPart(t)) break;
                ++this.index;
              }
              return this.source.slice(e, this.index);
            }, e.prototype.getComplexIdentifier = function () {
              var e,
                t = this.codePointAt(this.index),
                r = s.Character.fromCodePoint(t);
              for (this.index += r.length, 92 === t && (117 !== this.source.charCodeAt(this.index) && this.throwUnexpectedToken(), ++this.index, "{" === this.source[this.index] ? (++this.index, e = this.scanUnicodeCodePointEscape()) : null !== (e = this.scanHexEscape("u")) && "\\" !== e && s.Character.isIdentifierStart(e.charCodeAt(0)) || this.throwUnexpectedToken(), r = e); !this.eof() && (t = this.codePointAt(this.index), s.Character.isIdentifierPart(t));) r += e = s.Character.fromCodePoint(t), this.index += e.length, 92 === t && (r = r.substr(0, r.length - 1), 117 !== this.source.charCodeAt(this.index) && this.throwUnexpectedToken(), ++this.index, "{" === this.source[this.index] ? (++this.index, e = this.scanUnicodeCodePointEscape()) : null !== (e = this.scanHexEscape("u")) && "\\" !== e && s.Character.isIdentifierPart(e.charCodeAt(0)) || this.throwUnexpectedToken(), r += e);
              return r;
            }, e.prototype.octalToDecimal = function (e) {
              var t = "0" !== e,
                r = a(e);
              return !this.eof() && s.Character.isOctalDigit(this.source.charCodeAt(this.index)) && (t = !0, r = 8 * r + a(this.source[this.index++]), "0123".indexOf(e) >= 0 && !this.eof() && s.Character.isOctalDigit(this.source.charCodeAt(this.index)) && (r = 8 * r + a(this.source[this.index++]))), {
                code: r,
                octal: t
              };
            }, e.prototype.scanIdentifier = function () {
              var e,
                t = this.index,
                r = 92 === this.source.charCodeAt(t) ? this.getComplexIdentifier() : this.getIdentifier();
              if (3 != (e = 1 === r.length ? 3 : this.isKeyword(r) ? 4 : "null" === r ? 5 : "true" === r || "false" === r ? 1 : 3) && t + r.length !== this.index) {
                var n = this.index;
                this.index = t, this.tolerateUnexpectedToken(o.Messages.InvalidEscapedReservedWord), this.index = n;
              }
              return {
                type: e,
                value: r,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: t,
                end: this.index
              };
            }, e.prototype.scanPunctuator = function () {
              var e = this.index,
                t = this.source[this.index];
              switch (t) {
                case "(":
                case "{":
                  "{" === t && this.curlyStack.push("{"), ++this.index;
                  break;
                case ".":
                  ++this.index, "." === this.source[this.index] && "." === this.source[this.index + 1] && (this.index += 2, t = "...");
                  break;
                case "}":
                  ++this.index, this.curlyStack.pop();
                  break;
                case ")":
                case ";":
                case ",":
                case "[":
                case "]":
                case ":":
                case "?":
                case "~":
                  ++this.index;
                  break;
                default:
                  ">>>=" === (t = this.source.substr(this.index, 4)) ? this.index += 4 : "===" === (t = t.substr(0, 3)) || "!==" === t || ">>>" === t || "<<=" === t || ">>=" === t || "**=" === t ? this.index += 3 : "&&" === (t = t.substr(0, 2)) || "||" === t || "==" === t || "!=" === t || "+=" === t || "-=" === t || "*=" === t || "/=" === t || "++" === t || "--" === t || "<<" === t || ">>" === t || "&=" === t || "|=" === t || "^=" === t || "%=" === t || "<=" === t || ">=" === t || "=>" === t || "**" === t ? this.index += 2 : (t = this.source[this.index], "<>=!+-*%&|^/".indexOf(t) >= 0 && ++this.index);
              }
              return this.index === e && this.throwUnexpectedToken(), {
                type: 7,
                value: t,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.scanHexLiteral = function (e) {
              for (var t = ""; !this.eof() && s.Character.isHexDigit(this.source.charCodeAt(this.index));) t += this.source[this.index++];
              return 0 === t.length && this.throwUnexpectedToken(), s.Character.isIdentifierStart(this.source.charCodeAt(this.index)) && this.throwUnexpectedToken(), {
                type: 6,
                value: parseInt("0x" + t, 16),
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.scanBinaryLiteral = function (e) {
              for (var t, r = ""; !this.eof() && ("0" === (t = this.source[this.index]) || "1" === t);) r += this.source[this.index++];
              return 0 === r.length && this.throwUnexpectedToken(), this.eof() || (t = this.source.charCodeAt(this.index), (s.Character.isIdentifierStart(t) || s.Character.isDecimalDigit(t)) && this.throwUnexpectedToken()), {
                type: 6,
                value: parseInt(r, 2),
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.scanOctalLiteral = function (e, t) {
              var r = "",
                n = !1;
              for (s.Character.isOctalDigit(e.charCodeAt(0)) ? (n = !0, r = "0" + this.source[this.index++]) : ++this.index; !this.eof() && s.Character.isOctalDigit(this.source.charCodeAt(this.index));) r += this.source[this.index++];
              return n || 0 !== r.length || this.throwUnexpectedToken(), (s.Character.isIdentifierStart(this.source.charCodeAt(this.index)) || s.Character.isDecimalDigit(this.source.charCodeAt(this.index))) && this.throwUnexpectedToken(), {
                type: 6,
                value: parseInt(r, 8),
                octal: n,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: t,
                end: this.index
              };
            }, e.prototype.isImplicitOctalLiteral = function () {
              for (var e = this.index + 1; e < this.length; ++e) {
                var t = this.source[e];
                if ("8" === t || "9" === t) return !1;
                if (!s.Character.isOctalDigit(t.charCodeAt(0))) return !0;
              }
              return !0;
            }, e.prototype.scanNumericLiteral = function () {
              var e = this.index,
                t = this.source[e];
              n.assert(s.Character.isDecimalDigit(t.charCodeAt(0)) || "." === t, "Numeric literal must start with a decimal digit or a decimal point");
              var r = "";
              if ("." !== t) {
                if (r = this.source[this.index++], t = this.source[this.index], "0" === r) {
                  if ("x" === t || "X" === t) return ++this.index, this.scanHexLiteral(e);
                  if ("b" === t || "B" === t) return ++this.index, this.scanBinaryLiteral(e);
                  if ("o" === t || "O" === t) return this.scanOctalLiteral(t, e);
                  if (t && s.Character.isOctalDigit(t.charCodeAt(0)) && this.isImplicitOctalLiteral()) return this.scanOctalLiteral(t, e);
                }
                for (; s.Character.isDecimalDigit(this.source.charCodeAt(this.index));) r += this.source[this.index++];
                t = this.source[this.index];
              }
              if ("." === t) {
                for (r += this.source[this.index++]; s.Character.isDecimalDigit(this.source.charCodeAt(this.index));) r += this.source[this.index++];
                t = this.source[this.index];
              }
              if ("e" === t || "E" === t) if (r += this.source[this.index++], "+" !== (t = this.source[this.index]) && "-" !== t || (r += this.source[this.index++]), s.Character.isDecimalDigit(this.source.charCodeAt(this.index))) for (; s.Character.isDecimalDigit(this.source.charCodeAt(this.index));) r += this.source[this.index++];else this.throwUnexpectedToken();
              return s.Character.isIdentifierStart(this.source.charCodeAt(this.index)) && this.throwUnexpectedToken(), {
                type: 6,
                value: parseFloat(r),
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.scanStringLiteral = function () {
              var e = this.index,
                t = this.source[e];
              n.assert("'" === t || '"' === t, "String literal must starts with a quote"), ++this.index;
              for (var r = !1, i = ""; !this.eof();) {
                var a = this.source[this.index++];
                if (a === t) {
                  t = "";
                  break;
                }
                if ("\\" === a) {
                  if ((a = this.source[this.index++]) && s.Character.isLineTerminator(a.charCodeAt(0))) ++this.lineNumber, "\r" === a && "\n" === this.source[this.index] && ++this.index, this.lineStart = this.index;else switch (a) {
                    case "u":
                      if ("{" === this.source[this.index]) ++this.index, i += this.scanUnicodeCodePointEscape();else {
                        var c = this.scanHexEscape(a);
                        null === c && this.throwUnexpectedToken(), i += c;
                      }
                      break;
                    case "x":
                      var l = this.scanHexEscape(a);
                      null === l && this.throwUnexpectedToken(o.Messages.InvalidHexEscapeSequence), i += l;
                      break;
                    case "n":
                      i += "\n";
                      break;
                    case "r":
                      i += "\r";
                      break;
                    case "t":
                      i += "\t";
                      break;
                    case "b":
                      i += "\b";
                      break;
                    case "f":
                      i += "\f";
                      break;
                    case "v":
                      i += "\v";
                      break;
                    case "8":
                    case "9":
                      i += a, this.tolerateUnexpectedToken();
                      break;
                    default:
                      if (a && s.Character.isOctalDigit(a.charCodeAt(0))) {
                        var u = this.octalToDecimal(a);
                        r = u.octal || r, i += String.fromCharCode(u.code);
                      } else i += a;
                  }
                } else {
                  if (s.Character.isLineTerminator(a.charCodeAt(0))) break;
                  i += a;
                }
              }
              return "" !== t && (this.index = e, this.throwUnexpectedToken()), {
                type: 8,
                value: i,
                octal: r,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.scanTemplate = function () {
              var e = "",
                t = !1,
                r = this.index,
                n = "`" === this.source[r],
                i = !1,
                a = 2;
              for (++this.index; !this.eof();) {
                var c = this.source[this.index++];
                if ("`" === c) {
                  a = 1, i = !0, t = !0;
                  break;
                }
                if ("$" === c) {
                  if ("{" === this.source[this.index]) {
                    this.curlyStack.push("${"), ++this.index, t = !0;
                    break;
                  }
                  e += c;
                } else if ("\\" === c) {
                  if (c = this.source[this.index++], s.Character.isLineTerminator(c.charCodeAt(0))) ++this.lineNumber, "\r" === c && "\n" === this.source[this.index] && ++this.index, this.lineStart = this.index;else switch (c) {
                    case "n":
                      e += "\n";
                      break;
                    case "r":
                      e += "\r";
                      break;
                    case "t":
                      e += "\t";
                      break;
                    case "u":
                      if ("{" === this.source[this.index]) ++this.index, e += this.scanUnicodeCodePointEscape();else {
                        var l = this.index,
                          u = this.scanHexEscape(c);
                        null !== u ? e += u : (this.index = l, e += c);
                      }
                      break;
                    case "x":
                      var d = this.scanHexEscape(c);
                      null === d && this.throwUnexpectedToken(o.Messages.InvalidHexEscapeSequence), e += d;
                      break;
                    case "b":
                      e += "\b";
                      break;
                    case "f":
                      e += "\f";
                      break;
                    case "v":
                      e += "\v";
                      break;
                    default:
                      "0" === c ? (s.Character.isDecimalDigit(this.source.charCodeAt(this.index)) && this.throwUnexpectedToken(o.Messages.TemplateOctalLiteral), e += "\0") : s.Character.isOctalDigit(c.charCodeAt(0)) ? this.throwUnexpectedToken(o.Messages.TemplateOctalLiteral) : e += c;
                  }
                } else s.Character.isLineTerminator(c.charCodeAt(0)) ? (++this.lineNumber, "\r" === c && "\n" === this.source[this.index] && ++this.index, this.lineStart = this.index, e += "\n") : e += c;
              }
              return t || this.throwUnexpectedToken(), n || this.curlyStack.pop(), {
                type: 10,
                value: this.source.slice(r + 1, this.index - a),
                cooked: e,
                head: n,
                tail: i,
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: r,
                end: this.index
              };
            }, e.prototype.testRegExp = function (e, t) {
              var r = e,
                n = this;
              t.indexOf("u") >= 0 && (r = r.replace(/\\u\{([0-9a-fA-F]+)\}|\\u([a-fA-F0-9]{4})/g, (function (e, t, r) {
                var s = parseInt(t || r, 16);
                return s > 1114111 && n.throwUnexpectedToken(o.Messages.InvalidRegExp), s <= 65535 ? String.fromCharCode(s) : "￿";
              })).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "￿"));
              try {
                RegExp(r);
              } catch (e) {
                this.throwUnexpectedToken(o.Messages.InvalidRegExp);
              }
              try {
                return new RegExp(e, t);
              } catch (e) {
                return null;
              }
            }, e.prototype.scanRegExpBody = function () {
              var e = this.source[this.index];
              n.assert("/" === e, "Regular expression literal must start with a slash");
              for (var t = this.source[this.index++], r = !1, i = !1; !this.eof();) if (t += e = this.source[this.index++], "\\" === e) e = this.source[this.index++], s.Character.isLineTerminator(e.charCodeAt(0)) && this.throwUnexpectedToken(o.Messages.UnterminatedRegExp), t += e;else if (s.Character.isLineTerminator(e.charCodeAt(0))) this.throwUnexpectedToken(o.Messages.UnterminatedRegExp);else if (r) "]" === e && (r = !1);else {
                if ("/" === e) {
                  i = !0;
                  break;
                }
                "[" === e && (r = !0);
              }
              return i || this.throwUnexpectedToken(o.Messages.UnterminatedRegExp), t.substr(1, t.length - 2);
            }, e.prototype.scanRegExpFlags = function () {
              for (var e = ""; !this.eof();) {
                var t = this.source[this.index];
                if (!s.Character.isIdentifierPart(t.charCodeAt(0))) break;
                if (++this.index, "\\" !== t || this.eof()) e += t;else if ("u" === (t = this.source[this.index])) {
                  ++this.index;
                  var r = this.index,
                    n = this.scanHexEscape("u");
                  if (null !== n) for (e += n; r < this.index; ++r) this.source[r];else this.index = r, e += "u";
                  this.tolerateUnexpectedToken();
                } else this.tolerateUnexpectedToken();
              }
              return e;
            }, e.prototype.scanRegExp = function () {
              var e = this.index,
                t = this.scanRegExpBody(),
                r = this.scanRegExpFlags();
              return {
                type: 9,
                value: "",
                pattern: t,
                flags: r,
                regex: this.testRegExp(t, r),
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: e,
                end: this.index
              };
            }, e.prototype.lex = function () {
              if (this.eof()) return {
                type: 2,
                value: "",
                lineNumber: this.lineNumber,
                lineStart: this.lineStart,
                start: this.index,
                end: this.index
              };
              var e = this.source.charCodeAt(this.index);
              return s.Character.isIdentifierStart(e) ? this.scanIdentifier() : 40 === e || 41 === e || 59 === e ? this.scanPunctuator() : 39 === e || 34 === e ? this.scanStringLiteral() : 46 === e ? s.Character.isDecimalDigit(this.source.charCodeAt(this.index + 1)) ? this.scanNumericLiteral() : this.scanPunctuator() : s.Character.isDecimalDigit(e) ? this.scanNumericLiteral() : 96 === e || 125 === e && "${" === this.curlyStack[this.curlyStack.length - 1] ? this.scanTemplate() : e >= 55296 && e < 57343 && s.Character.isIdentifierStart(this.codePointAt(this.index)) ? this.scanIdentifier() : this.scanPunctuator();
            }, e;
          }();
          t.Scanner = c;
        }, function (e, t) {
          "use strict";

          Object.defineProperty(t, "__esModule", {
            value: !0
          }), t.TokenName = {}, t.TokenName[1] = "Boolean", t.TokenName[2] = "<end>", t.TokenName[3] = "Identifier", t.TokenName[4] = "Keyword", t.TokenName[5] = "Null", t.TokenName[6] = "Numeric", t.TokenName[7] = "Punctuator", t.TokenName[8] = "String", t.TokenName[9] = "RegularExpression", t.TokenName[10] = "Template";
        }