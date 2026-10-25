_stateScriptDataDoubleEscapeEnd(t) {
          if (this.preprocessor.startsWith(Phe.SCRIPT, !1) && $Ph(this.preprocessor.peek(Phe.SCRIPT.length))) {
            this._emitCodePoint(t);
            for (let e = 0; e < Phe.SCRIPT.length; e++) this._emitCodePoint(this._consume());
            this.state = Ks.SCRIPT_DATA_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(t));
        }
        _stateBeforeAttributeName(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.SOLIDUS:
            case ks.GREATER_THAN_SIGN:
            case ks.EOF:
              {
                this.state = Ks.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(t);
                break;
              }
            case ks.EQUALS_SIGN:
              {
                this._err(mu.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = Ks.ATTRIBUTE_NAME;
                break;
              }
            default:
              this._createAttr(""), this.state = Ks.ATTRIBUTE_NAME, this._stateAttributeName(t);
          }
        }
        _stateAttributeName(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
            case ks.SOLIDUS:
            case ks.GREATER_THAN_SIGN:
            case ks.EOF:
              {
                this._leaveAttrName(), this.state = Ks.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(t);
                break;
              }
            case ks.EQUALS_SIGN:
              {
                this._leaveAttrName(), this.state = Ks.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case ks.QUOTATION_MARK:
            case ks.APOSTROPHE:
            case ks.LESS_THAN_SIGN:
              {
                this._err(mu.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(t);
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.currentAttr.name += T4;
                break;
              }
            default:
              this.currentAttr.name += String.fromCodePoint(Zpi(t) ? g6r(t) : t);
          }
        }
        _stateAfterAttributeName(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.SOLIDUS:
              {
                this.state = Ks.SELF_CLOSING_START_TAG;
                break;
              }
            case ks.EQUALS_SIGN:
              {
                this.state = Ks.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._createAttr(""), this.state = Ks.ATTRIBUTE_NAME, this._stateAttributeName(t);
          }
        }
        _stateBeforeAttributeValue(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.QUOTATION_MARK:
              {
                this.state = Ks.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                this.state = Ks.ATTRIBUTE_VALUE_SINGLE_QUOTED;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingAttributeValue), this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            default:
              this.state = Ks.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(t);
          }
        }
        _stateAttributeValueDoubleQuoted(t) {
          switch (t) {
            case ks.QUOTATION_MARK:
              {
                this.state = Ks.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case ks.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.currentAttr.value += T4;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(t);
          }
        }
        _stateAttributeValueSingleQuoted(t) {
          switch (t) {
            case ks.APOSTROPHE:
              {
                this.state = Ks.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case ks.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.currentAttr.value += T4;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(t);
          }
        }
        _stateAttributeValueUnquoted(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ks.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case ks.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.currentAttr.value += T4;
                break;
              }
            case ks.QUOTATION_MARK:
            case ks.APOSTROPHE:
            case ks.LESS_THAN_SIGN:
            case ks.EQUALS_SIGN:
            case ks.GRAVE_ACCENT:
              {
                this._err(mu.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(t);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(t);
          }
        }
        _stateAfterAttributeValueQuoted(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ks.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case ks.SOLIDUS:
              {
                this._leaveAttrValue(), this.state = Ks.SELF_CLOSING_START_TAG;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingWhitespaceBetweenAttributes), this.state = Ks.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(t);
          }
        }
        _stateSelfClosingStartTag(t) {
          switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                const e = this.currentToken;
                e.selfClosing = !0, this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.unexpectedSolidusInTag), this.state = Ks.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(t);
          }
        }
        _stateBogusComment(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentComment(e);
                break;
              }
            case ks.EOF:
              {
                this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.data += T4;
                break;
              }
            default:
              e.data += String.fromCodePoint(t);
          }
        }
        _stateMarkupDeclarationOpen(t) {
          this._consumeSequenceIfMatch(Phe.DASH_DASH, !0) ? (this._createCommentToken(Phe.DASH_DASH.length + 1), this.state = Ks.COMMENT_START) : this._consumeSequenceIfMatch(Phe.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(Phe.DOCTYPE.length + 1), this.state = Ks.DOCTYPE) : this._consumeSequenceIfMatch(Phe.CDATA_START, !0) ? this.inForeignNode ? this.state = Ks.CDATA_SECTION : (this._err(mu.cdataInHtmlContent), this._createCommentToken(Phe.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = Ks.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(mu.incorrectlyOpenedComment), this._createCommentToken(2), this.state = Ks.BOGUS_COMMENT, this._stateBogusComment(t));
        }
        _stateCommentStart(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.COMMENT_START_DASH;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptClosingOfEmptyComment), this.state = Ks.DATA;
                const e = this.currentToken;
                this.emitCurrentComment(e);
                break;
              }
            default:
              this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateCommentStartDash(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.COMMENT_END;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptClosingOfEmptyComment), this.state = Ks.DATA, this.emitCurrentComment(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInComment), this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            default:
              e.data += "-", this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateComment(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.COMMENT_END_DASH;
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                e.data += "<", this.state = Ks.COMMENT_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.data += T4;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInComment), this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            default:
              e.data += String.fromCodePoint(t);
          }
        }
        _stateCommentLessThanSign(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.EXCLAMATION_MARK:
              {
                e.data += "!", this.state = Ks.COMMENT_LESS_THAN_SIGN_BANG;
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                e.data += "<";
                break;
              }
            default:
              this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateCommentLessThanSignBang(t) {
          t === ks.HYPHEN_MINUS ? this.state = Ks.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = Ks.COMMENT, this._stateComment(t));
        }
        _stateCommentLessThanSignBangDash(t) {
          t === ks.HYPHEN_MINUS ? this.state = Ks.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = Ks.COMMENT_END_DASH, this._stateCommentEndDash(t));
        }
        _stateCommentLessThanSignBangDashDash(t) {
          t !== ks.GREATER_THAN_SIGN && t !== ks.EOF && this._err(mu.nestedComment), this.state = Ks.COMMENT_END, this._stateCommentEnd(t);
        }
        _stateCommentEndDash(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.COMMENT_END;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInComment), this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            default:
              e.data += "-", this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateCommentEnd(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentComment(e);
                break;
              }
            case ks.EXCLAMATION_MARK:
              {
                this.state = Ks.COMMENT_END_BANG;
                break;
              }
            case ks.HYPHEN_MINUS:
              {
                e.data += "-";
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInComment), this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            default:
              e.data += "--", this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateCommentEndBang(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                e.data += "--!", this.state = Ks.COMMENT_END_DASH;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.incorrectlyClosedComment), this.state = Ks.DATA, this.emitCurrentComment(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInComment), this.emitCurrentComment(e), this._emitEOFToken();
                break;
              }
            default:
              e.data += "--!", this.state = Ks.COMMENT, this._stateComment(t);
          }
        }
        _stateDoctype(t) {
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.BEFORE_DOCTYPE_NAME;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(t);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), this._createDoctypeToken(null);
                const e = this.currentToken;
                e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingWhitespaceBeforeDoctypeName), this.state = Ks.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(t);
          }
        }
        _stateBeforeDoctypeName(t) {
          if (Zpi(t)) this._createDoctypeToken(String.fromCharCode(g6r(t))), this.state = Ks.DOCTYPE_NAME;else switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._createDoctypeToken(T4), this.state = Ks.DOCTYPE_NAME;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingDoctypeName), this._createDoctypeToken(null);
                const e = this.currentToken;
                e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), this._createDoctypeToken(null);
                const e = this.currentToken;
                e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._createDoctypeToken(String.fromCodePoint(t)), this.state = Ks.DOCTYPE_NAME;
          }
        }
        _stateDoctypeName(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.AFTER_DOCTYPE_NAME;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.name += T4;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              e.name += String.fromCodePoint(Zpi(t) ? g6r(t) : t);
          }
        }
        _stateAfterDoctypeName(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._consumeSequenceIfMatch(Phe.PUBLIC, !1) ? this.state = Ks.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(Phe.SYSTEM, !1) ? this.state = Ks.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(mu.invalidCharacterSequenceAfterDoctypeName), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t));
          }
        }
        _stateAfterDoctypePublicKeyword(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case ks.QUOTATION_MARK:
              {
                this._err(mu.missingWhitespaceAfterDoctypePublicKeyword), e.publicId = "", this.state = Ks.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                this._err(mu.missingWhitespaceAfterDoctypePublicKeyword), e.publicId = "", this.state = Ks.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingDoctypePublicIdentifier), e.forceQuirks = !0, this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypePublicIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateBeforeDoctypePublicIdentifier(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.QUOTATION_MARK:
              {
                e.publicId = "", this.state = Ks.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                e.publicId = "", this.state = Ks.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingDoctypePublicIdentifier), e.forceQuirks = !0, this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypePublicIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateDoctypePublicIdentifierDoubleQuoted(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.QUOTATION_MARK:
              {
                this.state = Ks.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.publicId += T4;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptDoctypePublicIdentifier), e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              e.publicId += String.fromCodePoint(t);
          }
        }
        _stateDoctypePublicIdentifierSingleQuoted(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.APOSTROPHE:
              {
                this.state = Ks.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.publicId += T4;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptDoctypePublicIdentifier), e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              e.publicId += String.fromCodePoint(t);
          }
        }
        _stateAfterDoctypePublicIdentifier(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.QUOTATION_MARK:
              {
                this._err(mu.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                this._err(mu.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateBetweenDoctypePublicAndSystemIdentifiers(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.QUOTATION_MARK:
              {
                e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateAfterDoctypeSystemKeyword(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case ks.QUOTATION_MARK:
              {
                this._err(mu.missingWhitespaceAfterDoctypeSystemKeyword), e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                this._err(mu.missingWhitespaceAfterDoctypeSystemKeyword), e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateBeforeDoctypeSystemIdentifier(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.QUOTATION_MARK:
              {
                e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case ks.APOSTROPHE:
              {
                e.systemId = "", this.state = Ks.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.DATA, this.emitCurrentDoctype(e);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.missingQuoteBeforeDoctypeSystemIdentifier), e.forceQuirks = !0, this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateDoctypeSystemIdentifierDoubleQuoted(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.QUOTATION_MARK:
              {
                this.state = Ks.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.systemId += T4;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptDoctypeSystemIdentifier), e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              e.systemId += String.fromCodePoint(t);
          }
        }
        _stateDoctypeSystemIdentifierSingleQuoted(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.APOSTROPHE:
              {
                this.state = Ks.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.systemId += T4;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.abruptDoctypeSystemIdentifier), e.forceQuirks = !0, this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              e.systemId += String.fromCodePoint(t);
          }
        }
        _stateAfterDoctypeSystemIdentifier(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              break;
            case ks.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInDoctype), e.forceQuirks = !0, this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = Ks.BOGUS_DOCTYPE, this._stateBogusDoctype(t);
          }
        }
        _stateBogusDoctype(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(e), this.state = Ks.DATA;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter);
                break;
              }
            case ks.EOF:
              {
                this.emitCurrentDoctype(e), this._emitEOFToken();
                break;
              }
            default:
          }
        }
        _stateCdataSection(t) {
          switch (t) {
            case ks.RIGHT_SQUARE_BRACKET:
              {
                this.state = Ks.CDATA_SECTION_BRACKET;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInCdata), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateCdataSectionBracket(t) {
          t === ks.RIGHT_SQUARE_BRACKET ? this.state = Ks.CDATA_SECTION_END : (this._emitChars("]"), this.state = Ks.CDATA_SECTION, this._stateCdataSection(t));
        }
        _stateCdataSectionEnd(t) {
          switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA;
                break;
              }
            case ks.RIGHT_SQUARE_BRACKET:
              {
                this._emitChars("]");
                break;
              }
            default:
              this._emitChars("]]"), this.state = Ks.CDATA_SECTION, this._stateCdataSection(t);
          }
        }
        _stateCharacterReference() {
          let t = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
          if (t < 0) if (this.preprocessor.lastChunkWritten) t = this.entityDecoder.end();else {
            this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
            return;
          }
          t === 0 ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference(ks.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && UPh(this.preprocessor.peek(1)) ? Ks.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState;
        }
        _stateAmbiguousAmpersand(t) {
          UPh(t) ? this._flushCodePointConsumedAsCharacterReference(t) : (t === ks.SEMICOLON && this._err(mu.unknownNamedCharacterReference), this.state = this.returnState, this._callState(t));
        }