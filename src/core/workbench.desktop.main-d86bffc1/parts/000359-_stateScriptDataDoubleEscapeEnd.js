_stateScriptDataDoubleEscapeEnd(e) {
          if (this.preprocessor.startsWith(Gee.SCRIPT, !1) && fxl(this.preprocessor.peek(Gee.SCRIPT.length))) {
            this._emitCodePoint(e);
            for (let t = 0; t < Gee.SCRIPT.length; t++) this._emitCodePoint(this._consume());
            this.state = Ur.SCRIPT_DATA_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
        }
        _stateBeforeAttributeName(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.SOLIDUS:
            case mr.GREATER_THAN_SIGN:
            case mr.EOF:
              {
                this.state = Ur.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                break;
              }
            case mr.EQUALS_SIGN:
              {
                this._err(ol.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = Ur.ATTRIBUTE_NAME;
                break;
              }
            default:
              this._createAttr(""), this.state = Ur.ATTRIBUTE_NAME, this._stateAttributeName(e);
          }
        }
        _stateAttributeName(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
            case mr.SOLIDUS:
            case mr.GREATER_THAN_SIGN:
            case mr.EOF:
              {
                this._leaveAttrName(), this.state = Ur.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
                break;
              }
            case mr.EQUALS_SIGN:
              {
                this._leaveAttrName(), this.state = Ur.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case mr.QUOTATION_MARK:
            case mr.APOSTROPHE:
            case mr.LESS_THAN_SIGN:
              {
                this._err(ol.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.currentAttr.name += T2;
                break;
              }
            default:
              this.currentAttr.name += String.fromCodePoint(hTn(e) ? LDi(e) : e);
          }
        }
        _stateAfterAttributeName(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.SOLIDUS:
              {
                this.state = Ur.SELF_CLOSING_START_TAG;
                break;
              }
            case mr.EQUALS_SIGN:
              {
                this.state = Ur.BEFORE_ATTRIBUTE_VALUE;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._createAttr(""), this.state = Ur.ATTRIBUTE_NAME, this._stateAttributeName(e);
          }
        }
        _stateBeforeAttributeValue(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.QUOTATION_MARK:
              {
                this.state = Ur.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                this.state = Ur.ATTRIBUTE_VALUE_SINGLE_QUOTED;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingAttributeValue), this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            default:
              this.state = Ur.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e);
          }
        }
        _stateAttributeValueDoubleQuoted(e) {
          switch (e) {
            case mr.QUOTATION_MARK:
              {
                this.state = Ur.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case mr.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.currentAttr.value += T2;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueSingleQuoted(e) {
          switch (e) {
            case mr.APOSTROPHE:
              {
                this.state = Ur.AFTER_ATTRIBUTE_VALUE_QUOTED;
                break;
              }
            case mr.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.currentAttr.value += T2;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAttributeValueUnquoted(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ur.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case mr.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.currentAttr.value += T2;
                break;
              }
            case mr.QUOTATION_MARK:
            case mr.APOSTROPHE:
            case mr.LESS_THAN_SIGN:
            case mr.EQUALS_SIGN:
            case mr.GRAVE_ACCENT:
              {
                this._err(ol.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this.currentAttr.value += String.fromCodePoint(e);
          }
        }
        _stateAfterAttributeValueQuoted(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this._leaveAttrValue(), this.state = Ur.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case mr.SOLIDUS:
              {
                this._leaveAttrValue(), this.state = Ur.SELF_CLOSING_START_TAG;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._leaveAttrValue(), this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingWhitespaceBetweenAttributes), this.state = Ur.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
          }
        }
        _stateSelfClosingStartTag(e) {
          switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                const t = this.currentToken;
                t.selfClosing = !0, this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.unexpectedSolidusInTag), this.state = Ur.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
          }
        }
        _stateBogusComment(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentComment(t);
                break;
              }
            case mr.EOF:
              {
                this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.data += T2;
                break;
              }
            default:
              t.data += String.fromCodePoint(e);
          }
        }
        _stateMarkupDeclarationOpen(e) {
          this._consumeSequenceIfMatch(Gee.DASH_DASH, !0) ? (this._createCommentToken(Gee.DASH_DASH.length + 1), this.state = Ur.COMMENT_START) : this._consumeSequenceIfMatch(Gee.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(Gee.DOCTYPE.length + 1), this.state = Ur.DOCTYPE) : this._consumeSequenceIfMatch(Gee.CDATA_START, !0) ? this.inForeignNode ? this.state = Ur.CDATA_SECTION : (this._err(ol.cdataInHtmlContent), this._createCommentToken(Gee.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = Ur.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(ol.incorrectlyOpenedComment), this._createCommentToken(2), this.state = Ur.BOGUS_COMMENT, this._stateBogusComment(e));
        }
        _stateCommentStart(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.COMMENT_START_DASH;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptClosingOfEmptyComment), this.state = Ur.DATA;
                const t = this.currentToken;
                this.emitCurrentComment(t);
                break;
              }
            default:
              this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentStartDash(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.COMMENT_END;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptClosingOfEmptyComment), this.state = Ur.DATA, this.emitCurrentComment(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            default:
              t.data += "-", this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateComment(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.COMMENT_END_DASH;
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                t.data += "<", this.state = Ur.COMMENT_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.data += T2;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            default:
              t.data += String.fromCodePoint(e);
          }
        }
        _stateCommentLessThanSign(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.EXCLAMATION_MARK:
              {
                t.data += "!", this.state = Ur.COMMENT_LESS_THAN_SIGN_BANG;
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                t.data += "<";
                break;
              }
            default:
              this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentLessThanSignBang(e) {
          e === mr.HYPHEN_MINUS ? this.state = Ur.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = Ur.COMMENT, this._stateComment(e));
        }
        _stateCommentLessThanSignBangDash(e) {
          e === mr.HYPHEN_MINUS ? this.state = Ur.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = Ur.COMMENT_END_DASH, this._stateCommentEndDash(e));
        }
        _stateCommentLessThanSignBangDashDash(e) {
          e !== mr.GREATER_THAN_SIGN && e !== mr.EOF && this._err(ol.nestedComment), this.state = Ur.COMMENT_END, this._stateCommentEnd(e);
        }
        _stateCommentEndDash(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.COMMENT_END;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            default:
              t.data += "-", this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentEnd(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentComment(t);
                break;
              }
            case mr.EXCLAMATION_MARK:
              {
                this.state = Ur.COMMENT_END_BANG;
                break;
              }
            case mr.HYPHEN_MINUS:
              {
                t.data += "-";
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            default:
              t.data += "--", this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateCommentEndBang(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                t.data += "--!", this.state = Ur.COMMENT_END_DASH;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.incorrectlyClosedComment), this.state = Ur.DATA, this.emitCurrentComment(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
                break;
              }
            default:
              t.data += "--!", this.state = Ur.COMMENT, this._stateComment(e);
          }
        }
        _stateDoctype(e) {
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.BEFORE_DOCTYPE_NAME;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), this._createDoctypeToken(null);
                const t = this.currentToken;
                t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingWhitespaceBeforeDoctypeName), this.state = Ur.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
          }
        }
        _stateBeforeDoctypeName(e) {
          if (hTn(e)) this._createDoctypeToken(String.fromCharCode(LDi(e))), this.state = Ur.DOCTYPE_NAME;else switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._createDoctypeToken(T2), this.state = Ur.DOCTYPE_NAME;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingDoctypeName), this._createDoctypeToken(null);
                const t = this.currentToken;
                t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), this._createDoctypeToken(null);
                const t = this.currentToken;
                t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._createDoctypeToken(String.fromCodePoint(e)), this.state = Ur.DOCTYPE_NAME;
          }
        }
        _stateDoctypeName(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.AFTER_DOCTYPE_NAME;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.name += T2;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              t.name += String.fromCodePoint(hTn(e) ? LDi(e) : e);
          }
        }
        _stateAfterDoctypeName(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._consumeSequenceIfMatch(Gee.PUBLIC, !1) ? this.state = Ur.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(Gee.SYSTEM, !1) ? this.state = Ur.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(ol.invalidCharacterSequenceAfterDoctypeName), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e));
          }
        }
        _stateAfterDoctypePublicKeyword(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case mr.QUOTATION_MARK:
              {
                this._err(ol.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = Ur.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                this._err(ol.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = Ur.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypePublicIdentifier(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.QUOTATION_MARK:
              {
                t.publicId = "", this.state = Ur.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                t.publicId = "", this.state = Ur.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateDoctypePublicIdentifierDoubleQuoted(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.QUOTATION_MARK:
              {
                this.state = Ur.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.publicId += T2;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              t.publicId += String.fromCodePoint(e);
          }
        }
        _stateDoctypePublicIdentifierSingleQuoted(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.APOSTROPHE:
              {
                this.state = Ur.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.publicId += T2;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              t.publicId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypePublicIdentifier(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.QUOTATION_MARK:
              {
                this._err(ol.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                this._err(ol.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBetweenDoctypePublicAndSystemIdentifiers(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.QUOTATION_MARK:
              {
                t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateAfterDoctypeSystemKeyword(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case mr.QUOTATION_MARK:
              {
                this._err(ol.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                this._err(ol.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBeforeDoctypeSystemIdentifier(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.QUOTATION_MARK:
              {
                t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
                break;
              }
            case mr.APOSTROPHE:
              {
                t.systemId = "", this.state = Ur.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.DATA, this.emitCurrentDoctype(t);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateDoctypeSystemIdentifierDoubleQuoted(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.QUOTATION_MARK:
              {
                this.state = Ur.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.systemId += T2;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              t.systemId += String.fromCodePoint(e);
          }
        }
        _stateDoctypeSystemIdentifierSingleQuoted(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.APOSTROPHE:
              {
                this.state = Ur.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.systemId += T2;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              t.systemId += String.fromCodePoint(e);
          }
        }
        _stateAfterDoctypeSystemIdentifier(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              break;
            case mr.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = Ur.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
          }
        }
        _stateBogusDoctype(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                this.emitCurrentDoctype(t), this.state = Ur.DATA;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter);
                break;
              }
            case mr.EOF:
              {
                this.emitCurrentDoctype(t), this._emitEOFToken();
                break;
              }
            default:
          }
        }
        _stateCdataSection(e) {
          switch (e) {
            case mr.RIGHT_SQUARE_BRACKET:
              {
                this.state = Ur.CDATA_SECTION_BRACKET;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInCdata), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateCdataSectionBracket(e) {
          e === mr.RIGHT_SQUARE_BRACKET ? this.state = Ur.CDATA_SECTION_END : (this._emitChars("]"), this.state = Ur.CDATA_SECTION, this._stateCdataSection(e));
        }
        _stateCdataSectionEnd(e) {
          switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA;
                break;
              }
            case mr.RIGHT_SQUARE_BRACKET:
              {
                this._emitChars("]");
                break;
              }
            default:
              this._emitChars("]]"), this.state = Ur.CDATA_SECTION, this._stateCdataSection(e);
          }
        }
        _stateCharacterReference() {
          let e = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
          if (e < 0) if (this.preprocessor.lastChunkWritten) e = this.entityDecoder.end();else {
            this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
            return;
          }
          e === 0 ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference(mr.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && mxl(this.preprocessor.peek(1)) ? Ur.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState;
        }
        _stateAmbiguousAmpersand(e) {
          mxl(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === mr.SEMICOLON && this._err(ol.unknownNamedCharacterReference), this.state = this.returnState, this._callState(e));
        }