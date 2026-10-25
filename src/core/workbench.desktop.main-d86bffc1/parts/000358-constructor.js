constructor(e, t) {
          this.options = e, this.handler = t, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = Ur.DATA, this.returnState = Ur.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
            name: "",
            value: ""
          }, this.preprocessor = new rxl(t), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new dxl(oxl, (n, i) => {
            this.preprocessor.pos = this.entityStartPos + i - 1, this._flushCodePointConsumedAsCharacterReference(n);
          }, t.onParseError ? {
            missingSemicolonAfterCharacterReference: () => {
              this._err(ol.missingSemicolonAfterCharacterReference, 1);
            },
            absenceOfDigitsInNumericCharacterReference: n => {
              this._err(ol.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + n);
            },
            validateNumericCharacterReference: n => {
              const i = Ggf(n);
              i && this._err(i, 1);
            }
          } : void 0);
        }
        _err(e, t = 0) {
          var n, i;
          (i = (n = this.handler).onParseError) === null || i === void 0 || i.call(n, this.preprocessor.getError(e, t));
        }
        getCurrentLocation(e) {
          return this.options.sourceCodeLocationInfo ? {
            startLine: this.preprocessor.line,
            startCol: this.preprocessor.col - e,
            startOffset: this.preprocessor.offset - e,
            endLine: -1,
            endCol: -1,
            endOffset: -1
          } : null;
        }
        _runParsingLoop() {
          if (!this.inLoop) {
            for (this.inLoop = !0; this.active && !this.paused;) {
              this.consumedAfterSnapshot = 0;
              const e = this._consume();
              this._ensureHibernation() || this._callState(e);
            }
            this.inLoop = !1;
          }
        }
        pause() {
          this.paused = !0;
        }
        resume(e) {
          if (!this.paused) throw new Error("Parser was already resumed");
          this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || e?.());
        }
        write(e, t, n) {
          this.active = !0, this.preprocessor.write(e, t), this._runParsingLoop(), this.paused || n?.();
        }
        insertHtmlAtCurrentPos(e) {
          this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(e), this._runParsingLoop();
        }
        _ensureHibernation() {
          return this.preprocessor.endOfChunkHit ? (this.preprocessor.retreat(this.consumedAfterSnapshot), this.consumedAfterSnapshot = 0, this.active = !1, !0) : !1;
        }
        _consume() {
          return this.consumedAfterSnapshot++, this.preprocessor.advance();
        }
        _advanceBy(e) {
          this.consumedAfterSnapshot += e;
          for (let t = 0; t < e; t++) this.preprocessor.advance();
        }
        _consumeSequenceIfMatch(e, t) {
          return this.preprocessor.startsWith(e, t) ? (this._advanceBy(e.length - 1), !0) : !1;
        }
        _createStartTagToken() {
          this.currentToken = {
            type: L0.START_TAG,
            tagName: "",
            tagID: Ut.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(1)
          };
        }
        _createEndTagToken() {
          this.currentToken = {
            type: L0.END_TAG,
            tagName: "",
            tagID: Ut.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(2)
          };
        }
        _createCommentToken(e) {
          this.currentToken = {
            type: L0.COMMENT,
            data: "",
            location: this.getCurrentLocation(e)
          };
        }
        _createDoctypeToken(e) {
          this.currentToken = {
            type: L0.DOCTYPE,
            name: e,
            forceQuirks: !1,
            publicId: null,
            systemId: null,
            location: this.currentLocation
          };
        }
        _createCharacterToken(e, t) {
          this.currentCharacterToken = {
            type: e,
            chars: t,
            location: this.currentLocation
          };
        }
        _createAttr(e) {
          this.currentAttr = {
            name: e,
            value: ""
          }, this.currentLocation = this.getCurrentLocation(0);
        }
        _leaveAttrName() {
          var e, t;
          const n = this.currentToken;
          if (sxl(n, this.currentAttr.name) === null) {
            if (n.attrs.push(this.currentAttr), n.location && this.currentLocation) {
              const i = (e = (t = n.location).attrs) !== null && e !== void 0 ? e : t.attrs = Object.create(null);
              i[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue();
            }
          } else this._err(ol.duplicateAttribute);
        }
        _leaveAttrValue() {
          this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset);
        }
        prepareToken(e) {
          this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
        }
        emitCurrentTagToken() {
          const e = this.currentToken;
          this.prepareToken(e), e.tagID = eUt(e.tagName), e.type === L0.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(ol.endTagWithAttributes), e.selfClosing && this._err(ol.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk();
        }
        emitCurrentComment(e) {
          this.prepareToken(e), this.handler.onComment(e), this.preprocessor.dropParsedChunk();
        }
        emitCurrentDoctype(e) {
          this.prepareToken(e), this.handler.onDoctype(e), this.preprocessor.dropParsedChunk();
        }
        _emitCurrentCharacterToken(e) {
          if (this.currentCharacterToken) {
            switch (e && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e.startLine, this.currentCharacterToken.location.endCol = e.startCol, this.currentCharacterToken.location.endOffset = e.startOffset), this.currentCharacterToken.type) {
              case L0.CHARACTER:
                {
                  this.handler.onCharacter(this.currentCharacterToken);
                  break;
                }
              case L0.NULL_CHARACTER:
                {
                  this.handler.onNullCharacter(this.currentCharacterToken);
                  break;
                }
              case L0.WHITESPACE_CHARACTER:
                {
                  this.handler.onWhitespaceCharacter(this.currentCharacterToken);
                  break;
                }
            }
            this.currentCharacterToken = null;
          }
        }
        _emitEOFToken() {
          const e = this.getCurrentLocation(0);
          e && (e.endLine = e.startLine, e.endCol = e.startCol, e.endOffset = e.startOffset), this._emitCurrentCharacterToken(e), this.handler.onEof({
            type: L0.EOF,
            location: e
          }), this.active = !1;
        }
        _appendCharToCurrentCharacterToken(e, t) {
          if (this.currentCharacterToken) if (this.currentCharacterToken.type === e) {
            this.currentCharacterToken.chars += t;
            return;
          } else this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
          this._createCharacterToken(e, t);
        }
        _emitCodePoint(e) {
          const t = gxl(e) ? L0.WHITESPACE_CHARACTER : e === mr.NULL ? L0.NULL_CHARACTER : L0.CHARACTER;
          this._appendCharToCurrentCharacterToken(t, String.fromCodePoint(e));
        }
        _emitChars(e) {
          this._appendCharToCurrentCharacterToken(L0.CHARACTER, e);
        }
        _startCharacterReference() {
          this.returnState = this.state, this.state = Ur.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? g4e.Attribute : g4e.Legacy);
        }
        _isCharacterReferenceInAttribute() {
          return this.returnState === Ur.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === Ur.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === Ur.ATTRIBUTE_VALUE_UNQUOTED;
        }
        _flushCodePointConsumedAsCharacterReference(e) {
          this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e) : this._emitCodePoint(e);
        }
        _callState(e) {
          switch (this.state) {
            case Ur.DATA:
              {
                this._stateData(e);
                break;
              }
            case Ur.RCDATA:
              {
                this._stateRcdata(e);
                break;
              }
            case Ur.RAWTEXT:
              {
                this._stateRawtext(e);
                break;
              }
            case Ur.SCRIPT_DATA:
              {
                this._stateScriptData(e);
                break;
              }
            case Ur.PLAINTEXT:
              {
                this._statePlaintext(e);
                break;
              }
            case Ur.TAG_OPEN:
              {
                this._stateTagOpen(e);
                break;
              }
            case Ur.END_TAG_OPEN:
              {
                this._stateEndTagOpen(e);
                break;
              }
            case Ur.TAG_NAME:
              {
                this._stateTagName(e);
                break;
              }
            case Ur.RCDATA_LESS_THAN_SIGN:
              {
                this._stateRcdataLessThanSign(e);
                break;
              }
            case Ur.RCDATA_END_TAG_OPEN:
              {
                this._stateRcdataEndTagOpen(e);
                break;
              }
            case Ur.RCDATA_END_TAG_NAME:
              {
                this._stateRcdataEndTagName(e);
                break;
              }
            case Ur.RAWTEXT_LESS_THAN_SIGN:
              {
                this._stateRawtextLessThanSign(e);
                break;
              }
            case Ur.RAWTEXT_END_TAG_OPEN:
              {
                this._stateRawtextEndTagOpen(e);
                break;
              }
            case Ur.RAWTEXT_END_TAG_NAME:
              {
                this._stateRawtextEndTagName(e);
                break;
              }
            case Ur.SCRIPT_DATA_LESS_THAN_SIGN:
              {
                this._stateScriptDataLessThanSign(e);
                break;
              }
            case Ur.SCRIPT_DATA_END_TAG_OPEN:
              {
                this._stateScriptDataEndTagOpen(e);
                break;
              }
            case Ur.SCRIPT_DATA_END_TAG_NAME:
              {
                this._stateScriptDataEndTagName(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPE_START:
              {
                this._stateScriptDataEscapeStart(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPE_START_DASH:
              {
                this._stateScriptDataEscapeStartDash(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED:
              {
                this._stateScriptDataEscaped(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED_DASH:
              {
                this._stateScriptDataEscapedDash(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataEscapedDashDash(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataEscapedLessThanSign(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
              {
                this._stateScriptDataEscapedEndTagOpen(e);
                break;
              }
            case Ur.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
              {
                this._stateScriptDataEscapedEndTagName(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPE_START:
              {
                this._stateScriptDataDoubleEscapeStart(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPED:
              {
                this._stateScriptDataDoubleEscaped(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
              {
                this._stateScriptDataDoubleEscapedDash(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataDoubleEscapedDashDash(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataDoubleEscapedLessThanSign(e);
                break;
              }
            case Ur.SCRIPT_DATA_DOUBLE_ESCAPE_END:
              {
                this._stateScriptDataDoubleEscapeEnd(e);
                break;
              }
            case Ur.BEFORE_ATTRIBUTE_NAME:
              {
                this._stateBeforeAttributeName(e);
                break;
              }
            case Ur.ATTRIBUTE_NAME:
              {
                this._stateAttributeName(e);
                break;
              }
            case Ur.AFTER_ATTRIBUTE_NAME:
              {
                this._stateAfterAttributeName(e);
                break;
              }
            case Ur.BEFORE_ATTRIBUTE_VALUE:
              {
                this._stateBeforeAttributeValue(e);
                break;
              }
            case Ur.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
              {
                this._stateAttributeValueDoubleQuoted(e);
                break;
              }
            case Ur.ATTRIBUTE_VALUE_SINGLE_QUOTED:
              {
                this._stateAttributeValueSingleQuoted(e);
                break;
              }
            case Ur.ATTRIBUTE_VALUE_UNQUOTED:
              {
                this._stateAttributeValueUnquoted(e);
                break;
              }
            case Ur.AFTER_ATTRIBUTE_VALUE_QUOTED:
              {
                this._stateAfterAttributeValueQuoted(e);
                break;
              }
            case Ur.SELF_CLOSING_START_TAG:
              {
                this._stateSelfClosingStartTag(e);
                break;
              }
            case Ur.BOGUS_COMMENT:
              {
                this._stateBogusComment(e);
                break;
              }
            case Ur.MARKUP_DECLARATION_OPEN:
              {
                this._stateMarkupDeclarationOpen(e);
                break;
              }
            case Ur.COMMENT_START:
              {
                this._stateCommentStart(e);
                break;
              }
            case Ur.COMMENT_START_DASH:
              {
                this._stateCommentStartDash(e);
                break;
              }
            case Ur.COMMENT:
              {
                this._stateComment(e);
                break;
              }
            case Ur.COMMENT_LESS_THAN_SIGN:
              {
                this._stateCommentLessThanSign(e);
                break;
              }
            case Ur.COMMENT_LESS_THAN_SIGN_BANG:
              {
                this._stateCommentLessThanSignBang(e);
                break;
              }
            case Ur.COMMENT_LESS_THAN_SIGN_BANG_DASH:
              {
                this._stateCommentLessThanSignBangDash(e);
                break;
              }
            case Ur.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
              {
                this._stateCommentLessThanSignBangDashDash(e);
                break;
              }
            case Ur.COMMENT_END_DASH:
              {
                this._stateCommentEndDash(e);
                break;
              }
            case Ur.COMMENT_END:
              {
                this._stateCommentEnd(e);
                break;
              }
            case Ur.COMMENT_END_BANG:
              {
                this._stateCommentEndBang(e);
                break;
              }
            case Ur.DOCTYPE:
              {
                this._stateDoctype(e);
                break;
              }
            case Ur.BEFORE_DOCTYPE_NAME:
              {
                this._stateBeforeDoctypeName(e);
                break;
              }
            case Ur.DOCTYPE_NAME:
              {
                this._stateDoctypeName(e);
                break;
              }
            case Ur.AFTER_DOCTYPE_NAME:
              {
                this._stateAfterDoctypeName(e);
                break;
              }
            case Ur.AFTER_DOCTYPE_PUBLIC_KEYWORD:
              {
                this._stateAfterDoctypePublicKeyword(e);
                break;
              }
            case Ur.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateBeforeDoctypePublicIdentifier(e);
                break;
              }
            case Ur.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierDoubleQuoted(e);
                break;
              }
            case Ur.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierSingleQuoted(e);
                break;
              }
            case Ur.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateAfterDoctypePublicIdentifier(e);
                break;
              }
            case Ur.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
              {
                this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
                break;
              }
            case Ur.AFTER_DOCTYPE_SYSTEM_KEYWORD:
              {
                this._stateAfterDoctypeSystemKeyword(e);
                break;
              }
            case Ur.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateBeforeDoctypeSystemIdentifier(e);
                break;
              }
            case Ur.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierDoubleQuoted(e);
                break;
              }
            case Ur.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierSingleQuoted(e);
                break;
              }
            case Ur.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateAfterDoctypeSystemIdentifier(e);
                break;
              }
            case Ur.BOGUS_DOCTYPE:
              {
                this._stateBogusDoctype(e);
                break;
              }
            case Ur.CDATA_SECTION:
              {
                this._stateCdataSection(e);
                break;
              }
            case Ur.CDATA_SECTION_BRACKET:
              {
                this._stateCdataSectionBracket(e);
                break;
              }
            case Ur.CDATA_SECTION_END:
              {
                this._stateCdataSectionEnd(e);
                break;
              }
            case Ur.CHARACTER_REFERENCE:
              {
                this._stateCharacterReference();
                break;
              }
            case Ur.AMBIGUOUS_AMPERSAND:
              {
                this._stateAmbiguousAmpersand(e);
                break;
              }
            default:
              throw new Error("Unknown state");
          }
        }
        _stateData(e) {
          switch (e) {
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.TAG_OPEN;
                break;
              }
            case mr.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitCodePoint(e);
                break;
              }
            case mr.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateRcdata(e) {
          switch (e) {
            case mr.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.RCDATA_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateRawtext(e) {
          switch (e) {
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.RAWTEXT_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptData(e) {
          switch (e) {
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _statePlaintext(e) {
          switch (e) {
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateTagOpen(e) {
          if (zZe(e)) this._createStartTagToken(), this.state = Ur.TAG_NAME, this._stateTagName(e);else switch (e) {
            case mr.EXCLAMATION_MARK:
              {
                this.state = Ur.MARKUP_DECLARATION_OPEN;
                break;
              }
            case mr.SOLIDUS:
              {
                this.state = Ur.END_TAG_OPEN;
                break;
              }
            case mr.QUESTION_MARK:
              {
                this._err(ol.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = Ur.BOGUS_COMMENT, this._stateBogusComment(e);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = Ur.DATA, this._stateData(e);
          }
        }
        _stateEndTagOpen(e) {
          if (zZe(e)) this._createEndTagToken(), this.state = Ur.TAG_NAME, this._stateTagName(e);else switch (e) {
            case mr.GREATER_THAN_SIGN:
              {
                this._err(ol.missingEndTagName), this.state = Ur.DATA;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
                break;
              }
            default:
              this._err(ol.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = Ur.BOGUS_COMMENT, this._stateBogusComment(e);
          }
        }
        _stateTagName(e) {
          const t = this.currentToken;
          switch (e) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              {
                this.state = Ur.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case mr.SOLIDUS:
              {
                this.state = Ur.SELF_CLOSING_START_TAG;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.DATA, this.emitCurrentTagToken();
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), t.tagName += T2;
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              t.tagName += String.fromCodePoint(hTn(e) ? LDi(e) : e);
          }
        }
        _stateRcdataLessThanSign(e) {
          e === mr.SOLIDUS ? this.state = Ur.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = Ur.RCDATA, this._stateRcdata(e));
        }
        _stateRcdataEndTagOpen(e) {
          zZe(e) ? (this.state = Ur.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</"), this.state = Ur.RCDATA, this._stateRcdata(e));
        }
        handleSpecialEndTag(e) {
          if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
          this._createEndTagToken();
          const t = this.currentToken;
          switch (t.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
            case mr.SPACE:
            case mr.LINE_FEED:
            case mr.TABULATION:
            case mr.FORM_FEED:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ur.BEFORE_ATTRIBUTE_NAME, !1;
            case mr.SOLIDUS:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ur.SELF_CLOSING_START_TAG, !1;
            case mr.GREATER_THAN_SIGN:
              return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = Ur.DATA, !1;
            default:
              return !this._ensureHibernation();
          }
        }
        _stateRcdataEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ur.RCDATA, this._stateRcdata(e));
        }
        _stateRawtextLessThanSign(e) {
          e === mr.SOLIDUS ? this.state = Ur.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = Ur.RAWTEXT, this._stateRawtext(e));
        }
        _stateRawtextEndTagOpen(e) {
          zZe(e) ? (this.state = Ur.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</"), this.state = Ur.RAWTEXT, this._stateRawtext(e));
        }
        _stateRawtextEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ur.RAWTEXT, this._stateRawtext(e));
        }
        _stateScriptDataLessThanSign(e) {
          switch (e) {
            case mr.SOLIDUS:
              {
                this.state = Ur.SCRIPT_DATA_END_TAG_OPEN;
                break;
              }
            case mr.EXCLAMATION_MARK:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
                break;
              }
            default:
              this._emitChars("<"), this.state = Ur.SCRIPT_DATA, this._stateScriptData(e);
          }
        }
        _stateScriptDataEndTagOpen(e) {
          zZe(e) ? (this.state = Ur.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</"), this.state = Ur.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ur.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscapeStart(e) {
          e === mr.HYPHEN_MINUS ? (this.state = Ur.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = Ur.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscapeStartDash(e) {
          e === mr.HYPHEN_MINUS ? (this.state = Ur.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = Ur.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscaped(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDash(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.state = Ur.SCRIPT_DATA_ESCAPED, this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ur.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDashDash(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.state = Ur.SCRIPT_DATA_ESCAPED, this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ur.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedLessThanSign(e) {
          e === mr.SOLIDUS ? this.state = Ur.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : zZe(e) ? (this._emitChars("<"), this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<"), this.state = Ur.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagOpen(e) {
          zZe(e) ? (this.state = Ur.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</"), this.state = Ur.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ur.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscapeStart(e) {
          if (this.preprocessor.startsWith(Gee.SCRIPT, !1) && fxl(this.preprocessor.peek(Gee.SCRIPT.length))) {
            this._emitCodePoint(e);
            for (let t = 0; t < Gee.SCRIPT.length; t++) this._emitCodePoint(this._consume());
            this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ur.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscaped(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDash(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDashDash(e) {
          switch (e) {
            case mr.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case mr.LESS_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case mr.GREATER_THAN_SIGN:
              {
                this.state = Ur.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case mr.NULL:
              {
                this._err(ol.unexpectedNullCharacter), this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(T2);
                break;
              }
            case mr.EOF:
              {
                this._err(ol.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedLessThanSign(e) {
          e === mr.SOLIDUS ? (this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = Ur.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
        }