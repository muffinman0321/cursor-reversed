_stateScriptDataDoubleEscapeEnd(e) {
          if (this.preprocessor.startsWith(bw.SCRIPT, !1) && dRt(this.preprocessor.peek(bw.SCRIPT.length))) {
            this._emitCodePoint(e);
            for (let a = 0; a < bw.SCRIPT.length; a++) this._emitCodePoint(this._consume());
            this.state = Ft.SCRIPT_DATA_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
        }
        _stateBeforeAttributeName(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.SOLIDUS:
            case $t.GREATER_THAN_SIGN:
            case $t.EOF:
              {
                this.state = Ft.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                break;
              }
            case $t.EQUALS_SIGN:
              {
                this._err(kr.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = Ft.ATTRIBUTE_NAME;
                break;
              }
            default:
              this._createAttr(""), this.state = Ft.ATTRIBUTE_NAME, this._stateAttributeName(e);
          }
        }
        _stateAttributeName(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
            case $t.SOLIDUS:
            case $t.GREATER_THAN_SIGN:
            case $t.EOF:
              {
                this._leaveAttrName(), this.state = Ft.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                break;
              }
            case $t.EQUALS_SIGN:
              {
                this._leaveAttrName(), this.state = Ft.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case $t.QUOTATION_MARK:
            case $t.APOSTROPHE:
            case $t.LESS_THAN_SIGN:
              {
                this._err(kr.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.currentAttr.name += dm;
                break;
              }
            default:
              this.currentAttr.name += String.fromCodePoint(dJ(e) ? jfe(e) : e);
          }
        }
        _stateAfterAttributeName(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.SOLIDUS:
              {
                this.state = Ft.SELF_CLOSING_START_TAG;
                break;
              }
            case $t.EQUALS_SIGN:
              {
                this.state = Ft.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._createAttr(""), this.state = Ft.ATTRIBUTE_NAME, this._stateAttributeName(e);
          }
        }
        _stateBeforeAttributeValue(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.QUOTATION_MARK:
              {
                this.state = Ft.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                this.state = Ft.ATTRIBUTE_VALUE_SINGLE_QUOTED;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingAttributeValue), this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            default:
              this.state = Ft.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e);
          }
        }
        _stateAttributeValueDoubleQuoted(e) {
          switch (e) {
            case $t.QUOTATION_MARK:
              {
                this.state = Ft.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case $t.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.currentAttr.value += dm;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueSingleQuoted(e) {
          switch (e) {
            case $t.APOSTROPHE:
              {
                this.state = Ft.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case $t.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.currentAttr.value += dm;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueUnquoted(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ft.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case $t.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.currentAttr.value += dm;
                break;
              }
            case $t.QUOTATION_MARK:
            case $t.APOSTROPHE:
            case $t.LESS_THAN_SIGN:
            case $t.EQUALS_SIGN:
            case $t.GRAVE_ACCENT:
              {
                this._err(kr.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAfterAttributeValueQuoted(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ft.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case $t.SOLIDUS:
              {
                this._leaveAttrValue(), this.state = Ft.SELF_CLOSING_START_TAG;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingWhitespaceBetweenAttributes), this.state = Ft.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
          }
        }
        _stateSelfClosingStartTag(e) {
          switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                const a = this.currentToken;
                a.selfClosing = !0, this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.unexpectedSolidusInTag), this.state = Ft.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
          }
        }
        _stateBogusComment(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentComment(a);
                break;
              }
            case $t.EOF:
              {
                this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.data += dm;
                break;
              }
            default:
              a.data += String.fromCodePoint(e);
          }
        }
        _stateMarkupDeclarationOpen(e) {
          this._consumeSequenceIfMatch(bw.DASH_DASH, !0) ? (this._createCommentToken(bw.DASH_DASH.length + 1), this.state = Ft.COMMENT_START) : this._consumeSequenceIfMatch(bw.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(bw.DOCTYPE.length + 1), this.state = Ft.DOCTYPE) : this._consumeSequenceIfMatch(bw.CDATA_START, !0) ? this.inForeignNode ? this.state = Ft.CDATA_SECTION : (this._err(kr.cdataInHtmlContent), this._createCommentToken(bw.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = Ft.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(kr.incorrectlyOpenedComment), this._createCommentToken(2), this.state = Ft.BOGUS_COMMENT, this._stateBogusComment(e));
        }
        _stateCommentStart(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.COMMENT_START_DASH;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptClosingOfEmptyComment), this.state = Ft.DATA;
                const a = this.currentToken;
                this.emitCurrentComment(a);
                break;
              }
            default:
              this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentStartDash(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.COMMENT_END;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptClosingOfEmptyComment), this.state = Ft.DATA, this.emitCurrentComment(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInComment), this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            default:
              a.data += "-", this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateComment(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.COMMENT_END_DASH;
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                a.data += "<", this.state = Ft.COMMENT_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.data += dm;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInComment), this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            default:
              a.data += String.fromCodePoint(e);
          }
        }
        _stateCommentLessThanSign(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.EXCLAMATION_MARK:
              {
                a.data += "!", this.state = Ft.COMMENT_LESS_THAN_SIGN_BANG;
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                a.data += "<";
                break;
              }
            default:
              this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentLessThanSignBang(e) {
          e === $t.HYPHEN_MINUS ? this.state = Ft.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = Ft.COMMENT, this._stateComment(e));
        }
        _stateCommentLessThanSignBangDash(e) {
          e === $t.HYPHEN_MINUS ? this.state = Ft.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = Ft.COMMENT_END_DASH, this._stateCommentEndDash(e));
        }
        _stateCommentLessThanSignBangDashDash(e) {
          e !== $t.GREATER_THAN_SIGN && e !== $t.EOF && this._err(kr.nestedComment), this.state = Ft.COMMENT_END, this._stateCommentEnd(e);
        }
        _stateCommentEndDash(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.COMMENT_END;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInComment), this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            default:
              a.data += "-", this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentEnd(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentComment(a);
                break;
              }
            case $t.EXCLAMATION_MARK:
              {
                this.state = Ft.COMMENT_END_BANG;
                break;
              }
            case $t.HYPHEN_MINUS:
              {
                a.data += "-";
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInComment), this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            default:
              a.data += "--", this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentEndBang(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                a.data += "--!", this.state = Ft.COMMENT_END_DASH;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.incorrectlyClosedComment), this.state = Ft.DATA, this.emitCurrentComment(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInComment), this.emitCurrentComment(a), this._emitEOFToken();
                break;
              }
            default:
              a.data += "--!", this.state = Ft.COMMENT, this._stateComment(e);
          }
        }
        _stateDoctype(e) {
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.BEFORE_DOCTYPE_NAME;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), this._createDoctypeToken(null);
                const a = this.currentToken;
                a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingWhitespaceBeforeDoctypeName), this.state = Ft.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
          }
        }
        _stateBeforeDoctypeName(e) {
          if (dJ(e)) this._createDoctypeToken(String.fromCharCode(jfe(e))), this.state = Ft.DOCTYPE_NAME;else switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._createDoctypeToken(dm), this.state = Ft.DOCTYPE_NAME;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingDoctypeName), this._createDoctypeToken(null);
                const a = this.currentToken;
                a.forceQuirks = !0, this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), this._createDoctypeToken(null);
                const a = this.currentToken;
                a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._createDoctypeToken(String.fromCodePoint(e)), this.state = Ft.DOCTYPE_NAME;
          }
        }
        _stateDoctypeName(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.AFTER_DOCTYPE_NAME;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.name += dm;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              a.name += String.fromCodePoint(dJ(e) ? jfe(e) : e);
          }
        }
        _stateAfterDoctypeName(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._consumeSequenceIfMatch(bw.PUBLIC, !1) ? this.state = Ft.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(bw.SYSTEM, !1) ? this.state = Ft.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(kr.invalidCharacterSequenceAfterDoctypeName), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e));
          }
        }
        _stateAfterDoctypePublicKeyword(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case $t.QUOTATION_MARK:
              {
                this._err(kr.missingWhitespaceAfterDoctypePublicKeyword), a.publicId = "", this.state = Ft.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                this._err(kr.missingWhitespaceAfterDoctypePublicKeyword), a.publicId = "", this.state = Ft.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingDoctypePublicIdentifier), a.forceQuirks = !0, this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypePublicIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypePublicIdentifier(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.QUOTATION_MARK:
              {
                a.publicId = "", this.state = Ft.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                a.publicId = "", this.state = Ft.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingDoctypePublicIdentifier), a.forceQuirks = !0, this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypePublicIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateDoctypePublicIdentifierDoubleQuoted(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.QUOTATION_MARK:
              {
                this.state = Ft.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.publicId += dm;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptDoctypePublicIdentifier), a.forceQuirks = !0, this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              a.publicId += String.fromCodePoint(e);
          }
        }
        _stateDoctypePublicIdentifierSingleQuoted(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.APOSTROPHE:
              {
                this.state = Ft.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.publicId += dm;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptDoctypePublicIdentifier), a.forceQuirks = !0, this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              a.publicId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypePublicIdentifier(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.QUOTATION_MARK:
              {
                this._err(kr.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                this._err(kr.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBetweenDoctypePublicAndSystemIdentifiers(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.QUOTATION_MARK:
              {
                a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateAfterDoctypeSystemKeyword(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case $t.QUOTATION_MARK:
              {
                this._err(kr.missingWhitespaceAfterDoctypeSystemKeyword), a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                this._err(kr.missingWhitespaceAfterDoctypeSystemKeyword), a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypeSystemIdentifier(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.QUOTATION_MARK:
              {
                a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case $t.APOSTROPHE:
              {
                a.systemId = "", this.state = Ft.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.DATA, this.emitCurrentDoctype(a);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.missingQuoteBeforeDoctypeSystemIdentifier), a.forceQuirks = !0, this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateDoctypeSystemIdentifierDoubleQuoted(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.QUOTATION_MARK:
              {
                this.state = Ft.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.systemId += dm;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptDoctypeSystemIdentifier), a.forceQuirks = !0, this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              a.systemId += String.fromCodePoint(e);
          }
        }
        _stateDoctypeSystemIdentifierSingleQuoted(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.APOSTROPHE:
              {
                this.state = Ft.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.systemId += dm;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.abruptDoctypeSystemIdentifier), a.forceQuirks = !0, this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              a.systemId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypeSystemIdentifier(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              break;
            case $t.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInDoctype), a.forceQuirks = !0, this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = Ft.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBogusDoctype(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(a), this.state = Ft.DATA;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter);
                break;
              }
            case $t.EOF:
              {
                this.emitCurrentDoctype(a), this._emitEOFToken();
                break;
              }
            default:
          }
        }
        _stateCdataSection(e) {
          switch (e) {
            case $t.RIGHT_SQUARE_BRACKET:
              {
                this.state = Ft.CDATA_SECTION_BRACKET;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInCdata), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateCdataSectionBracket(e) {
          e === $t.RIGHT_SQUARE_BRACKET ? this.state = Ft.CDATA_SECTION_END : (this._emitChars("]"), this.state = Ft.CDATA_SECTION, this._stateCdataSection(e));
        }
        _stateCdataSectionEnd(e) {
          switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA;
                break;
              }
            case $t.RIGHT_SQUARE_BRACKET:
              {
                this._emitChars("]");
                break;
              }
            default:
              this._emitChars("]]"), this.state = Ft.CDATA_SECTION, this._stateCdataSection(e);
          }
        }
        _stateCharacterReference() {
          let e = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
          if (e < 0) if (this.preprocessor.lastChunkWritten) e = this.entityDecoder.end();else {
            this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
            return;
          }
          e === 0 ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference($t.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && lRt(this.preprocessor.peek(1)) ? Ft.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState;
        }
        _stateAmbiguousAmpersand(e) {
          lRt(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === $t.SEMICOLON && this._err(kr.unknownNamedCharacterReference), this.state = this.returnState, this._callState(e));
        }