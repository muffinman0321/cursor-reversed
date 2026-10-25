constructor(e, a) {
          this.options = e, this.handler = a, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = Ft.DATA, this.returnState = Ft.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
            name: "",
            value: ""
          }, this.preprocessor = new tsr(a), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new msr(nsr, (s, l) => {
            this.preprocessor.pos = this.entityStartPos + l - 1, this._flushCodePointConsumedAsCharacterReference(s);
          }, a.onParseError ? {
            missingSemicolonAfterCharacterReference: i(() => {
              this._err(kr.missingSemicolonAfterCharacterReference, 1);
            }, "missingSemicolonAfterCharacterReference"),
            absenceOfDigitsInNumericCharacterReference: i(s => {
              this._err(kr.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + s);
            }, "absenceOfDigitsInNumericCharacterReference"),
            validateNumericCharacterReference: i(s => {
              const l = wsr(s);
              l && this._err(l, 1);
            }, "validateNumericCharacterReference")
          } : void 0);
        }
        _err(e, a = 0) {
          var s, l;
          (l = (s = this.handler).onParseError) === null || l === void 0 || l.call(s, this.preprocessor.getError(e, a));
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
        write(e, a, s) {
          this.active = !0, this.preprocessor.write(e, a), this._runParsingLoop(), this.paused || s?.();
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
          for (let a = 0; a < e; a++) this.preprocessor.advance();
        }
        _consumeSequenceIfMatch(e, a) {
          return this.preprocessor.startsWith(e, a) ? (this._advanceBy(e.length - 1), !0) : !1;
        }
        _createStartTagToken() {
          this.currentToken = {
            type: su.START_TAG,
            tagName: "",
            tagID: be.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(1)
          };
        }
        _createEndTagToken() {
          this.currentToken = {
            type: su.END_TAG,
            tagName: "",
            tagID: be.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(2)
          };
        }
        _createCommentToken(e) {
          this.currentToken = {
            type: su.COMMENT,
            data: "",
            location: this.getCurrentLocation(e)
          };
        }
        _createDoctypeToken(e) {
          this.currentToken = {
            type: su.DOCTYPE,
            name: e,
            forceQuirks: !1,
            publicId: null,
            systemId: null,
            location: this.currentLocation
          };
        }
        _createCharacterToken(e, a) {
          this.currentCharacterToken = {
            type: e,
            chars: a,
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
          var e, a;
          const s = this.currentToken;
          if (VNe(s, this.currentAttr.name) === null) {
            if (s.attrs.push(this.currentAttr), s.location && this.currentLocation) {
              const l = (e = (a = s.location).attrs) !== null && e !== void 0 ? e : a.attrs = Object.create(null);
              l[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue();
            }
          } else this._err(kr.duplicateAttribute);
        }
        _leaveAttrValue() {
          this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset);
        }
        prepareToken(e) {
          this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
        }
        emitCurrentTagToken() {
          const e = this.currentToken;
          this.prepareToken(e), e.tagID = uJ(e.tagName), e.type === su.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(kr.endTagWithAttributes), e.selfClosing && this._err(kr.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk();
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
              case su.CHARACTER:
                {
                  this.handler.onCharacter(this.currentCharacterToken);
                  break;
                }
              case su.NULL_CHARACTER:
                {
                  this.handler.onNullCharacter(this.currentCharacterToken);
                  break;
                }
              case su.WHITESPACE_CHARACTER:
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
            type: su.EOF,
            location: e
          }), this.active = !1;
        }
        _appendCharToCurrentCharacterToken(e, a) {
          if (this.currentCharacterToken) if (this.currentCharacterToken.type === e) {
            this.currentCharacterToken.chars += a;
            return;
          } else this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
          this._createCharacterToken(e, a);
        }
        _emitCodePoint(e) {
          const a = uRt(e) ? su.WHITESPACE_CHARACTER : e === $t.NULL ? su.NULL_CHARACTER : su.CHARACTER;
          this._appendCharToCurrentCharacterToken(a, String.fromCodePoint(e));
        }
        _emitChars(e) {
          this._appendCharToCurrentCharacterToken(su.CHARACTER, e);
        }
        _startCharacterReference() {
          this.returnState = this.state, this.state = Ft.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? KT.Attribute : KT.Legacy);
        }
        _isCharacterReferenceInAttribute() {
          return this.returnState === Ft.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === Ft.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === Ft.ATTRIBUTE_VALUE_UNQUOTED;
        }
        _flushCodePointConsumedAsCharacterReference(e) {
          this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e) : this._emitCodePoint(e);
        }
        _callState(e) {
          switch (this.state) {
            case Ft.DATA:
              {
                this._stateData(e);
                break;
              }
            case Ft.RCDATA:
              {
                this._stateRcdata(e);
                break;
              }
            case Ft.RAWTEXT:
              {
                this._stateRawtext(e);
                break;
              }
            case Ft.SCRIPT_DATA:
              {
                this._stateScriptData(e);
                break;
              }
            case Ft.PLAINTEXT:
              {
                this._statePlaintext(e);
                break;
              }
            case Ft.TAG_OPEN:
              {
                this._stateTagOpen(e);
                break;
              }
            case Ft.END_TAG_OPEN:
              {
                this._stateEndTagOpen(e);
                break;
              }
            case Ft.TAG_NAME:
              {
                this._stateTagName(e);
                break;
              }
            case Ft.RCDATA_LESS_THAN_SIGN:
              {
                this._stateRcdataLessThanSign(e);
                break;
              }
            case Ft.RCDATA_END_TAG_OPEN:
              {
                this._stateRcdataEndTagOpen(e);
                break;
              }
            case Ft.RCDATA_END_TAG_NAME:
              {
                this._stateRcdataEndTagName(e);
                break;
              }
            case Ft.RAWTEXT_LESS_THAN_SIGN:
              {
                this._stateRawtextLessThanSign(e);
                break;
              }
            case Ft.RAWTEXT_END_TAG_OPEN:
              {
                this._stateRawtextEndTagOpen(e);
                break;
              }
            case Ft.RAWTEXT_END_TAG_NAME:
              {
                this._stateRawtextEndTagName(e);
                break;
              }
            case Ft.SCRIPT_DATA_LESS_THAN_SIGN:
              {
                this._stateScriptDataLessThanSign(e);
                break;
              }
            case Ft.SCRIPT_DATA_END_TAG_OPEN:
              {
                this._stateScriptDataEndTagOpen(e);
                break;
              }
            case Ft.SCRIPT_DATA_END_TAG_NAME:
              {
                this._stateScriptDataEndTagName(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPE_START:
              {
                this._stateScriptDataEscapeStart(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPE_START_DASH:
              {
                this._stateScriptDataEscapeStartDash(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED:
              {
                this._stateScriptDataEscaped(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED_DASH:
              {
                this._stateScriptDataEscapedDash(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataEscapedDashDash(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataEscapedLessThanSign(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
              {
                this._stateScriptDataEscapedEndTagOpen(e);
                break;
              }
            case Ft.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
              {
                this._stateScriptDataEscapedEndTagName(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPE_START:
              {
                this._stateScriptDataDoubleEscapeStart(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPED:
              {
                this._stateScriptDataDoubleEscaped(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
              {
                this._stateScriptDataDoubleEscapedDash(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataDoubleEscapedDashDash(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataDoubleEscapedLessThanSign(e);
                break;
              }
            case Ft.SCRIPT_DATA_DOUBLE_ESCAPE_END:
              {
                this._stateScriptDataDoubleEscapeEnd(e);
                break;
              }
            case Ft.BEFORE_ATTRIBUTE_NAME:
              {
                this._stateBeforeAttributeName(e);
                break;
              }
            case Ft.ATTRIBUTE_NAME:
              {
                this._stateAttributeName(e);
                break;
              }
            case Ft.AFTER_ATTRIBUTE_NAME:
              {
                this._stateAfterAttributeName(e);
                break;
              }
            case Ft.BEFORE_ATTRIBUTE_VALUE:
              {
                this._stateBeforeAttributeValue(e);
                break;
              }
            case Ft.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
              {
                this._stateAttributeValueDoubleQuoted(e);
                break;
              }
            case Ft.ATTRIBUTE_VALUE_SINGLE_QUOTED:
              {
                this._stateAttributeValueSingleQuoted(e);
                break;
              }
            case Ft.ATTRIBUTE_VALUE_UNQUOTED:
              {
                this._stateAttributeValueUnquoted(e);
                break;
              }
            case Ft.AFTER_ATTRIBUTE_VALUE_QUOTED:
              {
                this._stateAfterAttributeValueQuoted(e);
                break;
              }
            case Ft.SELF_CLOSING_START_TAG:
              {
                this._stateSelfClosingStartTag(e);
                break;
              }
            case Ft.BOGUS_COMMENT:
              {
                this._stateBogusComment(e);
                break;
              }
            case Ft.MARKUP_DECLARATION_OPEN:
              {
                this._stateMarkupDeclarationOpen(e);
                break;
              }
            case Ft.COMMENT_START:
              {
                this._stateCommentStart(e);
                break;
              }
            case Ft.COMMENT_START_DASH:
              {
                this._stateCommentStartDash(e);
                break;
              }
            case Ft.COMMENT:
              {
                this._stateComment(e);
                break;
              }
            case Ft.COMMENT_LESS_THAN_SIGN:
              {
                this._stateCommentLessThanSign(e);
                break;
              }
            case Ft.COMMENT_LESS_THAN_SIGN_BANG:
              {
                this._stateCommentLessThanSignBang(e);
                break;
              }
            case Ft.COMMENT_LESS_THAN_SIGN_BANG_DASH:
              {
                this._stateCommentLessThanSignBangDash(e);
                break;
              }
            case Ft.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
              {
                this._stateCommentLessThanSignBangDashDash(e);
                break;
              }
            case Ft.COMMENT_END_DASH:
              {
                this._stateCommentEndDash(e);
                break;
              }
            case Ft.COMMENT_END:
              {
                this._stateCommentEnd(e);
                break;
              }
            case Ft.COMMENT_END_BANG:
              {
                this._stateCommentEndBang(e);
                break;
              }
            case Ft.DOCTYPE:
              {
                this._stateDoctype(e);
                break;
              }
            case Ft.BEFORE_DOCTYPE_NAME:
              {
                this._stateBeforeDoctypeName(e);
                break;
              }
            case Ft.DOCTYPE_NAME:
              {
                this._stateDoctypeName(e);
                break;
              }
            case Ft.AFTER_DOCTYPE_NAME:
              {
                this._stateAfterDoctypeName(e);
                break;
              }
            case Ft.AFTER_DOCTYPE_PUBLIC_KEYWORD:
              {
                this._stateAfterDoctypePublicKeyword(e);
                break;
              }
            case Ft.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateBeforeDoctypePublicIdentifier(e);
                break;
              }
            case Ft.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierDoubleQuoted(e);
                break;
              }
            case Ft.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierSingleQuoted(e);
                break;
              }
            case Ft.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateAfterDoctypePublicIdentifier(e);
                break;
              }
            case Ft.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
              {
                this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
                break;
              }
            case Ft.AFTER_DOCTYPE_SYSTEM_KEYWORD:
              {
                this._stateAfterDoctypeSystemKeyword(e);
                break;
              }
            case Ft.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateBeforeDoctypeSystemIdentifier(e);
                break;
              }
            case Ft.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierDoubleQuoted(e);
                break;
              }
            case Ft.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierSingleQuoted(e);
                break;
              }
            case Ft.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateAfterDoctypeSystemIdentifier(e);
                break;
              }
            case Ft.BOGUS_DOCTYPE:
              {
                this._stateBogusDoctype(e);
                break;
              }
            case Ft.CDATA_SECTION:
              {
                this._stateCdataSection(e);
                break;
              }
            case Ft.CDATA_SECTION_BRACKET:
              {
                this._stateCdataSectionBracket(e);
                break;
              }
            case Ft.CDATA_SECTION_END:
              {
                this._stateCdataSectionEnd(e);
                break;
              }
            case Ft.CHARACTER_REFERENCE:
              {
                this._stateCharacterReference();
                break;
              }
            case Ft.AMBIGUOUS_AMPERSAND:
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
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.TAG_OPEN;
                break;
              }
            case $t.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitCodePoint(e);
                break;
              }
            case $t.EOF:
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
            case $t.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.RCDATA_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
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
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.RAWTEXT_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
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
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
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
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateTagOpen(e) {
          if (XT(e)) this._createStartTagToken(), this.state = Ft.TAG_NAME, this._stateTagName(e);else switch (e) {
            case $t.EXCLAMATION_MARK:
              {
                this.state = Ft.MARKUP_DECLARATION_OPEN;
                break;
              }
            case $t.SOLIDUS:
              {
                this.state = Ft.END_TAG_OPEN;
                break;
              }
            case $t.QUESTION_MARK:
              {
                this._err(kr.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = Ft.BOGUS_COMMENT, this._stateBogusComment(e);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = Ft.DATA, this._stateData(e);
          }
        }
        _stateEndTagOpen(e) {
          if (XT(e)) this._createEndTagToken(), this.state = Ft.TAG_NAME, this._stateTagName(e);else switch (e) {
            case $t.GREATER_THAN_SIGN:
              {
                this._err(kr.missingEndTagName), this.state = Ft.DATA;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
                break;
              }
            default:
              this._err(kr.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = Ft.BOGUS_COMMENT, this._stateBogusComment(e);
          }
        }
        _stateTagName(e) {
          const a = this.currentToken;
          switch (e) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              {
                this.state = Ft.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case $t.SOLIDUS:
              {
                this.state = Ft.SELF_CLOSING_START_TAG;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.DATA, this.emitCurrentTagToken();
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), a.tagName += dm;
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              a.tagName += String.fromCodePoint(dJ(e) ? jfe(e) : e);
          }
        }
        _stateRcdataLessThanSign(e) {
          e === $t.SOLIDUS ? this.state = Ft.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = Ft.RCDATA, this._stateRcdata(e));
        }
        _stateRcdataEndTagOpen(e) {
          XT(e) ? (this.state = Ft.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</"), this.state = Ft.RCDATA, this._stateRcdata(e));
        }
        handleSpecialEndTag(e) {
          if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
          this._createEndTagToken();
          const a = this.currentToken;
          switch (a.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
            case $t.SPACE:
            case $t.LINE_FEED:
            case $t.TABULATION:
            case $t.FORM_FEED:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ft.BEFORE_ATTRIBUTE_NAME, !1;
            case $t.SOLIDUS:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ft.SELF_CLOSING_START_TAG, !1;
            case $t.GREATER_THAN_SIGN:
              return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = Ft.DATA, !1;
            default:
              return !this._ensureHibernation();
          }
        }
        _stateRcdataEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ft.RCDATA, this._stateRcdata(e));
        }
        _stateRawtextLessThanSign(e) {
          e === $t.SOLIDUS ? this.state = Ft.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = Ft.RAWTEXT, this._stateRawtext(e));
        }
        _stateRawtextEndTagOpen(e) {
          XT(e) ? (this.state = Ft.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</"), this.state = Ft.RAWTEXT, this._stateRawtext(e));
        }
        _stateRawtextEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ft.RAWTEXT, this._stateRawtext(e));
        }
        _stateScriptDataLessThanSign(e) {
          switch (e) {
            case $t.SOLIDUS:
              {
                this.state = Ft.SCRIPT_DATA_END_TAG_OPEN;
                break;
              }
            case $t.EXCLAMATION_MARK:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
                break;
              }
            default:
              this._emitChars("<"), this.state = Ft.SCRIPT_DATA, this._stateScriptData(e);
          }
        }
        _stateScriptDataEndTagOpen(e) {
          XT(e) ? (this.state = Ft.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</"), this.state = Ft.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ft.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscapeStart(e) {
          e === $t.HYPHEN_MINUS ? (this.state = Ft.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = Ft.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscapeStartDash(e) {
          e === $t.HYPHEN_MINUS ? (this.state = Ft.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = Ft.SCRIPT_DATA, this._stateScriptData(e));
        }
        _stateScriptDataEscaped(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDash(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.state = Ft.SCRIPT_DATA_ESCAPED, this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ft.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedDashDash(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.state = Ft.SCRIPT_DATA_ESCAPED, this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ft.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataEscapedLessThanSign(e) {
          e === $t.SOLIDUS ? this.state = Ft.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : XT(e) ? (this._emitChars("<"), this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<"), this.state = Ft.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagOpen(e) {
          XT(e) ? (this.state = Ft.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</"), this.state = Ft.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataEscapedEndTagName(e) {
          this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = Ft.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscapeStart(e) {
          if (this.preprocessor.startsWith(bw.SCRIPT, !1) && dRt(this.preprocessor.peek(bw.SCRIPT.length))) {
            this._emitCodePoint(e);
            for (let a = 0; a < bw.SCRIPT.length; a++) this._emitCodePoint(this._consume());
            this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ft.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
        }
        _stateScriptDataDoubleEscaped(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDash(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedDashDash(e) {
          switch (e) {
            case $t.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case $t.LESS_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case $t.GREATER_THAN_SIGN:
              {
                this.state = Ft.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case $t.NULL:
              {
                this._err(kr.unexpectedNullCharacter), this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(dm);
                break;
              }
            case $t.EOF:
              {
                this._err(kr.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
          }
        }
        _stateScriptDataDoubleEscapedLessThanSign(e) {
          e === $t.SOLIDUS ? (this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = Ft.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
        }