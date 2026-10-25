constructor(t, e) {
          this.options = t, this.handler = e, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = Ks.DATA, this.returnState = Ks.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
            name: "",
            value: ""
          }, this.preprocessor = new APh(e), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new OPh(PPh, (n, i) => {
            this.preprocessor.pos = this.entityStartPos + i - 1, this._flushCodePointConsumedAsCharacterReference(n);
          }, e.onParseError ? {
            missingSemicolonAfterCharacterReference: () => {
              this._err(mu.missingSemicolonAfterCharacterReference, 1);
            },
            absenceOfDigitsInNumericCharacterReference: n => {
              this._err(mu.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + n);
            },
            validateNumericCharacterReference: n => {
              const i = WP1(n);
              i && this._err(i, 1);
            }
          } : void 0);
        }
        _err(t, e = 0) {
          var n, i;
          (i = (n = this.handler).onParseError) === null || i === void 0 || i.call(n, this.preprocessor.getError(t, e));
        }
        getCurrentLocation(t) {
          return this.options.sourceCodeLocationInfo ? {
            startLine: this.preprocessor.line,
            startCol: this.preprocessor.col - t,
            startOffset: this.preprocessor.offset - t,
            endLine: -1,
            endCol: -1,
            endOffset: -1
          } : null;
        }
        _runParsingLoop() {
          if (!this.inLoop) {
            for (this.inLoop = !0; this.active && !this.paused;) {
              this.consumedAfterSnapshot = 0;
              const t = this._consume();
              this._ensureHibernation() || this._callState(t);
            }
            this.inLoop = !1;
          }
        }
        pause() {
          this.paused = !0;
        }
        resume(t) {
          if (!this.paused) throw new Error("Parser was already resumed");
          this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || t?.());
        }
        write(t, e, n) {
          this.active = !0, this.preprocessor.write(t, e), this._runParsingLoop(), this.paused || n?.();
        }
        insertHtmlAtCurrentPos(t) {
          this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(t), this._runParsingLoop();
        }
        _ensureHibernation() {
          return this.preprocessor.endOfChunkHit ? (this.preprocessor.retreat(this.consumedAfterSnapshot), this.consumedAfterSnapshot = 0, this.active = !1, !0) : !1;
        }
        _consume() {
          return this.consumedAfterSnapshot++, this.preprocessor.advance();
        }
        _advanceBy(t) {
          this.consumedAfterSnapshot += t;
          for (let e = 0; e < t; e++) this.preprocessor.advance();
        }
        _consumeSequenceIfMatch(t, e) {
          return this.preprocessor.startsWith(t, e) ? (this._advanceBy(t.length - 1), !0) : !1;
        }
        _createStartTagToken() {
          this.currentToken = {
            type: qI.START_TAG,
            tagName: "",
            tagID: rn.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(1)
          };
        }
        _createEndTagToken() {
          this.currentToken = {
            type: qI.END_TAG,
            tagName: "",
            tagID: rn.UNKNOWN,
            selfClosing: !1,
            ackSelfClosing: !1,
            attrs: [],
            location: this.getCurrentLocation(2)
          };
        }
        _createCommentToken(t) {
          this.currentToken = {
            type: qI.COMMENT,
            data: "",
            location: this.getCurrentLocation(t)
          };
        }
        _createDoctypeToken(t) {
          this.currentToken = {
            type: qI.DOCTYPE,
            name: t,
            forceQuirks: !1,
            publicId: null,
            systemId: null,
            location: this.currentLocation
          };
        }
        _createCharacterToken(t, e) {
          this.currentCharacterToken = {
            type: t,
            chars: e,
            location: this.currentLocation
          };
        }
        _createAttr(t) {
          this.currentAttr = {
            name: t,
            value: ""
          }, this.currentLocation = this.getCurrentLocation(0);
        }
        _leaveAttrName() {
          var t, e;
          const n = this.currentToken;
          if (RPh(n, this.currentAttr.name) === null) {
            if (n.attrs.push(this.currentAttr), n.location && this.currentLocation) {
              const i = (t = (e = n.location).attrs) !== null && t !== void 0 ? t : e.attrs = Object.create(null);
              i[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue();
            }
          } else this._err(mu.duplicateAttribute);
        }
        _leaveAttrValue() {
          this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset);
        }
        prepareToken(t) {
          this._emitCurrentCharacterToken(t.location), this.currentToken = null, t.location && (t.location.endLine = this.preprocessor.line, t.location.endCol = this.preprocessor.col + 1, t.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
        }
        emitCurrentTagToken() {
          const t = this.currentToken;
          this.prepareToken(t), t.tagID = uSn(t.tagName), t.type === qI.START_TAG ? (this.lastStartTagName = t.tagName, this.handler.onStartTag(t)) : (t.attrs.length > 0 && this._err(mu.endTagWithAttributes), t.selfClosing && this._err(mu.endTagWithTrailingSolidus), this.handler.onEndTag(t)), this.preprocessor.dropParsedChunk();
        }
        emitCurrentComment(t) {
          this.prepareToken(t), this.handler.onComment(t), this.preprocessor.dropParsedChunk();
        }
        emitCurrentDoctype(t) {
          this.prepareToken(t), this.handler.onDoctype(t), this.preprocessor.dropParsedChunk();
        }
        _emitCurrentCharacterToken(t) {
          if (this.currentCharacterToken) {
            switch (t && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = t.startLine, this.currentCharacterToken.location.endCol = t.startCol, this.currentCharacterToken.location.endOffset = t.startOffset), this.currentCharacterToken.type) {
              case qI.CHARACTER:
                {
                  this.handler.onCharacter(this.currentCharacterToken);
                  break;
                }
              case qI.NULL_CHARACTER:
                {
                  this.handler.onNullCharacter(this.currentCharacterToken);
                  break;
                }
              case qI.WHITESPACE_CHARACTER:
                {
                  this.handler.onWhitespaceCharacter(this.currentCharacterToken);
                  break;
                }
            }
            this.currentCharacterToken = null;
          }
        }
        _emitEOFToken() {
          const t = this.getCurrentLocation(0);
          t && (t.endLine = t.startLine, t.endCol = t.startCol, t.endOffset = t.startOffset), this._emitCurrentCharacterToken(t), this.handler.onEof({
            type: qI.EOF,
            location: t
          }), this.active = !1;
        }
        _appendCharToCurrentCharacterToken(t, e) {
          if (this.currentCharacterToken) if (this.currentCharacterToken.type === t) {
            this.currentCharacterToken.chars += e;
            return;
          } else this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
          this._createCharacterToken(t, e);
        }
        _emitCodePoint(t) {
          const e = jPh(t) ? qI.WHITESPACE_CHARACTER : t === ks.NULL ? qI.NULL_CHARACTER : qI.CHARACTER;
          this._appendCharToCurrentCharacterToken(e, String.fromCodePoint(t));
        }
        _emitChars(t) {
          this._appendCharToCurrentCharacterToken(qI.CHARACTER, t);
        }
        _startCharacterReference() {
          this.returnState = this.state, this.state = Ks.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? Xit.Attribute : Xit.Legacy);
        }
        _isCharacterReferenceInAttribute() {
          return this.returnState === Ks.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === Ks.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === Ks.ATTRIBUTE_VALUE_UNQUOTED;
        }
        _flushCodePointConsumedAsCharacterReference(t) {
          this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(t) : this._emitCodePoint(t);
        }
        _callState(t) {
          switch (this.state) {
            case Ks.DATA:
              {
                this._stateData(t);
                break;
              }
            case Ks.RCDATA:
              {
                this._stateRcdata(t);
                break;
              }
            case Ks.RAWTEXT:
              {
                this._stateRawtext(t);
                break;
              }
            case Ks.SCRIPT_DATA:
              {
                this._stateScriptData(t);
                break;
              }
            case Ks.PLAINTEXT:
              {
                this._statePlaintext(t);
                break;
              }
            case Ks.TAG_OPEN:
              {
                this._stateTagOpen(t);
                break;
              }
            case Ks.END_TAG_OPEN:
              {
                this._stateEndTagOpen(t);
                break;
              }
            case Ks.TAG_NAME:
              {
                this._stateTagName(t);
                break;
              }
            case Ks.RCDATA_LESS_THAN_SIGN:
              {
                this._stateRcdataLessThanSign(t);
                break;
              }
            case Ks.RCDATA_END_TAG_OPEN:
              {
                this._stateRcdataEndTagOpen(t);
                break;
              }
            case Ks.RCDATA_END_TAG_NAME:
              {
                this._stateRcdataEndTagName(t);
                break;
              }
            case Ks.RAWTEXT_LESS_THAN_SIGN:
              {
                this._stateRawtextLessThanSign(t);
                break;
              }
            case Ks.RAWTEXT_END_TAG_OPEN:
              {
                this._stateRawtextEndTagOpen(t);
                break;
              }
            case Ks.RAWTEXT_END_TAG_NAME:
              {
                this._stateRawtextEndTagName(t);
                break;
              }
            case Ks.SCRIPT_DATA_LESS_THAN_SIGN:
              {
                this._stateScriptDataLessThanSign(t);
                break;
              }
            case Ks.SCRIPT_DATA_END_TAG_OPEN:
              {
                this._stateScriptDataEndTagOpen(t);
                break;
              }
            case Ks.SCRIPT_DATA_END_TAG_NAME:
              {
                this._stateScriptDataEndTagName(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPE_START:
              {
                this._stateScriptDataEscapeStart(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPE_START_DASH:
              {
                this._stateScriptDataEscapeStartDash(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED:
              {
                this._stateScriptDataEscaped(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED_DASH:
              {
                this._stateScriptDataEscapedDash(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataEscapedDashDash(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataEscapedLessThanSign(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
              {
                this._stateScriptDataEscapedEndTagOpen(t);
                break;
              }
            case Ks.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
              {
                this._stateScriptDataEscapedEndTagName(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPE_START:
              {
                this._stateScriptDataDoubleEscapeStart(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPED:
              {
                this._stateScriptDataDoubleEscaped(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
              {
                this._stateScriptDataDoubleEscapedDash(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
              {
                this._stateScriptDataDoubleEscapedDashDash(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
              {
                this._stateScriptDataDoubleEscapedLessThanSign(t);
                break;
              }
            case Ks.SCRIPT_DATA_DOUBLE_ESCAPE_END:
              {
                this._stateScriptDataDoubleEscapeEnd(t);
                break;
              }
            case Ks.BEFORE_ATTRIBUTE_NAME:
              {
                this._stateBeforeAttributeName(t);
                break;
              }
            case Ks.ATTRIBUTE_NAME:
              {
                this._stateAttributeName(t);
                break;
              }
            case Ks.AFTER_ATTRIBUTE_NAME:
              {
                this._stateAfterAttributeName(t);
                break;
              }
            case Ks.BEFORE_ATTRIBUTE_VALUE:
              {
                this._stateBeforeAttributeValue(t);
                break;
              }
            case Ks.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
              {
                this._stateAttributeValueDoubleQuoted(t);
                break;
              }
            case Ks.ATTRIBUTE_VALUE_SINGLE_QUOTED:
              {
                this._stateAttributeValueSingleQuoted(t);
                break;
              }
            case Ks.ATTRIBUTE_VALUE_UNQUOTED:
              {
                this._stateAttributeValueUnquoted(t);
                break;
              }
            case Ks.AFTER_ATTRIBUTE_VALUE_QUOTED:
              {
                this._stateAfterAttributeValueQuoted(t);
                break;
              }
            case Ks.SELF_CLOSING_START_TAG:
              {
                this._stateSelfClosingStartTag(t);
                break;
              }
            case Ks.BOGUS_COMMENT:
              {
                this._stateBogusComment(t);
                break;
              }
            case Ks.MARKUP_DECLARATION_OPEN:
              {
                this._stateMarkupDeclarationOpen(t);
                break;
              }
            case Ks.COMMENT_START:
              {
                this._stateCommentStart(t);
                break;
              }
            case Ks.COMMENT_START_DASH:
              {
                this._stateCommentStartDash(t);
                break;
              }
            case Ks.COMMENT:
              {
                this._stateComment(t);
                break;
              }
            case Ks.COMMENT_LESS_THAN_SIGN:
              {
                this._stateCommentLessThanSign(t);
                break;
              }
            case Ks.COMMENT_LESS_THAN_SIGN_BANG:
              {
                this._stateCommentLessThanSignBang(t);
                break;
              }
            case Ks.COMMENT_LESS_THAN_SIGN_BANG_DASH:
              {
                this._stateCommentLessThanSignBangDash(t);
                break;
              }
            case Ks.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
              {
                this._stateCommentLessThanSignBangDashDash(t);
                break;
              }
            case Ks.COMMENT_END_DASH:
              {
                this._stateCommentEndDash(t);
                break;
              }
            case Ks.COMMENT_END:
              {
                this._stateCommentEnd(t);
                break;
              }
            case Ks.COMMENT_END_BANG:
              {
                this._stateCommentEndBang(t);
                break;
              }
            case Ks.DOCTYPE:
              {
                this._stateDoctype(t);
                break;
              }
            case Ks.BEFORE_DOCTYPE_NAME:
              {
                this._stateBeforeDoctypeName(t);
                break;
              }
            case Ks.DOCTYPE_NAME:
              {
                this._stateDoctypeName(t);
                break;
              }
            case Ks.AFTER_DOCTYPE_NAME:
              {
                this._stateAfterDoctypeName(t);
                break;
              }
            case Ks.AFTER_DOCTYPE_PUBLIC_KEYWORD:
              {
                this._stateAfterDoctypePublicKeyword(t);
                break;
              }
            case Ks.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateBeforeDoctypePublicIdentifier(t);
                break;
              }
            case Ks.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierDoubleQuoted(t);
                break;
              }
            case Ks.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypePublicIdentifierSingleQuoted(t);
                break;
              }
            case Ks.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
              {
                this._stateAfterDoctypePublicIdentifier(t);
                break;
              }
            case Ks.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
              {
                this._stateBetweenDoctypePublicAndSystemIdentifiers(t);
                break;
              }
            case Ks.AFTER_DOCTYPE_SYSTEM_KEYWORD:
              {
                this._stateAfterDoctypeSystemKeyword(t);
                break;
              }
            case Ks.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateBeforeDoctypeSystemIdentifier(t);
                break;
              }
            case Ks.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierDoubleQuoted(t);
                break;
              }
            case Ks.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
              {
                this._stateDoctypeSystemIdentifierSingleQuoted(t);
                break;
              }
            case Ks.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
              {
                this._stateAfterDoctypeSystemIdentifier(t);
                break;
              }
            case Ks.BOGUS_DOCTYPE:
              {
                this._stateBogusDoctype(t);
                break;
              }
            case Ks.CDATA_SECTION:
              {
                this._stateCdataSection(t);
                break;
              }
            case Ks.CDATA_SECTION_BRACKET:
              {
                this._stateCdataSectionBracket(t);
                break;
              }
            case Ks.CDATA_SECTION_END:
              {
                this._stateCdataSectionEnd(t);
                break;
              }
            case Ks.CHARACTER_REFERENCE:
              {
                this._stateCharacterReference();
                break;
              }
            case Ks.AMBIGUOUS_AMPERSAND:
              {
                this._stateAmbiguousAmpersand(t);
                break;
              }
            default:
              throw new Error("Unknown state");
          }
        }
        _stateData(t) {
          switch (t) {
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.TAG_OPEN;
                break;
              }
            case ks.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitCodePoint(t);
                break;
              }
            case ks.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateRcdata(t) {
          switch (t) {
            case ks.AMPERSAND:
              {
                this._startCharacterReference();
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.RCDATA_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateRawtext(t) {
          switch (t) {
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.RAWTEXT_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateScriptData(t) {
          switch (t) {
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _statePlaintext(t) {
          switch (t) {
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateTagOpen(t) {
          if (ukt(t)) this._createStartTagToken(), this.state = Ks.TAG_NAME, this._stateTagName(t);else switch (t) {
            case ks.EXCLAMATION_MARK:
              {
                this.state = Ks.MARKUP_DECLARATION_OPEN;
                break;
              }
            case ks.SOLIDUS:
              {
                this.state = Ks.END_TAG_OPEN;
                break;
              }
            case ks.QUESTION_MARK:
              {
                this._err(mu.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = Ks.BOGUS_COMMENT, this._stateBogusComment(t);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = Ks.DATA, this._stateData(t);
          }
        }
        _stateEndTagOpen(t) {
          if (ukt(t)) this._createEndTagToken(), this.state = Ks.TAG_NAME, this._stateTagName(t);else switch (t) {
            case ks.GREATER_THAN_SIGN:
              {
                this._err(mu.missingEndTagName), this.state = Ks.DATA;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
                break;
              }
            default:
              this._err(mu.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = Ks.BOGUS_COMMENT, this._stateBogusComment(t);
          }
        }
        _stateTagName(t) {
          const e = this.currentToken;
          switch (t) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              {
                this.state = Ks.BEFORE_ATTRIBUTE_NAME;
                break;
              }
            case ks.SOLIDUS:
              {
                this.state = Ks.SELF_CLOSING_START_TAG;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.DATA, this.emitCurrentTagToken();
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), e.tagName += T4;
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInTag), this._emitEOFToken();
                break;
              }
            default:
              e.tagName += String.fromCodePoint(Zpi(t) ? g6r(t) : t);
          }
        }
        _stateRcdataLessThanSign(t) {
          t === ks.SOLIDUS ? this.state = Ks.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = Ks.RCDATA, this._stateRcdata(t));
        }
        _stateRcdataEndTagOpen(t) {
          ukt(t) ? (this.state = Ks.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(t)) : (this._emitChars("</"), this.state = Ks.RCDATA, this._stateRcdata(t));
        }
        handleSpecialEndTag(t) {
          if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
          this._createEndTagToken();
          const e = this.currentToken;
          switch (e.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
            case ks.SPACE:
            case ks.LINE_FEED:
            case ks.TABULATION:
            case ks.FORM_FEED:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ks.BEFORE_ATTRIBUTE_NAME, !1;
            case ks.SOLIDUS:
              return this._advanceBy(this.lastStartTagName.length), this.state = Ks.SELF_CLOSING_START_TAG, !1;
            case ks.GREATER_THAN_SIGN:
              return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = Ks.DATA, !1;
            default:
              return !this._ensureHibernation();
          }
        }
        _stateRcdataEndTagName(t) {
          this.handleSpecialEndTag(t) && (this._emitChars("</"), this.state = Ks.RCDATA, this._stateRcdata(t));
        }
        _stateRawtextLessThanSign(t) {
          t === ks.SOLIDUS ? this.state = Ks.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = Ks.RAWTEXT, this._stateRawtext(t));
        }
        _stateRawtextEndTagOpen(t) {
          ukt(t) ? (this.state = Ks.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(t)) : (this._emitChars("</"), this.state = Ks.RAWTEXT, this._stateRawtext(t));
        }
        _stateRawtextEndTagName(t) {
          this.handleSpecialEndTag(t) && (this._emitChars("</"), this.state = Ks.RAWTEXT, this._stateRawtext(t));
        }
        _stateScriptDataLessThanSign(t) {
          switch (t) {
            case ks.SOLIDUS:
              {
                this.state = Ks.SCRIPT_DATA_END_TAG_OPEN;
                break;
              }
            case ks.EXCLAMATION_MARK:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
                break;
              }
            default:
              this._emitChars("<"), this.state = Ks.SCRIPT_DATA, this._stateScriptData(t);
          }
        }
        _stateScriptDataEndTagOpen(t) {
          ukt(t) ? (this.state = Ks.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(t)) : (this._emitChars("</"), this.state = Ks.SCRIPT_DATA, this._stateScriptData(t));
        }
        _stateScriptDataEndTagName(t) {
          this.handleSpecialEndTag(t) && (this._emitChars("</"), this.state = Ks.SCRIPT_DATA, this._stateScriptData(t));
        }
        _stateScriptDataEscapeStart(t) {
          t === ks.HYPHEN_MINUS ? (this.state = Ks.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = Ks.SCRIPT_DATA, this._stateScriptData(t));
        }
        _stateScriptDataEscapeStartDash(t) {
          t === ks.HYPHEN_MINUS ? (this.state = Ks.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = Ks.SCRIPT_DATA, this._stateScriptData(t));
        }
        _stateScriptDataEscaped(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateScriptDataEscapedDash(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.state = Ks.SCRIPT_DATA_ESCAPED, this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ks.SCRIPT_DATA_ESCAPED, this._emitCodePoint(t);
          }
        }
        _stateScriptDataEscapedDashDash(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.state = Ks.SCRIPT_DATA_ESCAPED, this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ks.SCRIPT_DATA_ESCAPED, this._emitCodePoint(t);
          }
        }
        _stateScriptDataEscapedLessThanSign(t) {
          t === ks.SOLIDUS ? this.state = Ks.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : ukt(t) ? (this._emitChars("<"), this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(t)) : (this._emitChars("<"), this.state = Ks.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(t));
        }
        _stateScriptDataEscapedEndTagOpen(t) {
          ukt(t) ? (this.state = Ks.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(t)) : (this._emitChars("</"), this.state = Ks.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(t));
        }
        _stateScriptDataEscapedEndTagName(t) {
          this.handleSpecialEndTag(t) && (this._emitChars("</"), this.state = Ks.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(t));
        }
        _stateScriptDataDoubleEscapeStart(t) {
          if (this.preprocessor.startsWith(Phe.SCRIPT, !1) && $Ph(this.preprocessor.peek(Phe.SCRIPT.length))) {
            this._emitCodePoint(t);
            for (let e = 0; e < Phe.SCRIPT.length; e++) this._emitCodePoint(this._consume());
            this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED;
          } else this._ensureHibernation() || (this.state = Ks.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(t));
        }
        _stateScriptDataDoubleEscaped(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this._emitCodePoint(t);
          }
        }
        _stateScriptDataDoubleEscapedDash(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(t);
          }
        }
        _stateScriptDataDoubleEscapedDashDash(t) {
          switch (t) {
            case ks.HYPHEN_MINUS:
              {
                this._emitChars("-");
                break;
              }
            case ks.LESS_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
                break;
              }
            case ks.GREATER_THAN_SIGN:
              {
                this.state = Ks.SCRIPT_DATA, this._emitChars(">");
                break;
              }
            case ks.NULL:
              {
                this._err(mu.unexpectedNullCharacter), this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars(T4);
                break;
              }
            case ks.EOF:
              {
                this._err(mu.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
                break;
              }
            default:
              this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(t);
          }
        }
        _stateScriptDataDoubleEscapedLessThanSign(t) {
          t === ks.SOLIDUS ? (this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = Ks.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(t));
        }