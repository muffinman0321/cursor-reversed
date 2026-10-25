var Alr,
  Tlr,
  $lr,
  an,
  Ilr,
  GRt,
  WRt,
  HRt,
  VRt,
  ZRt,
  Nlr = Te({
    "index.js"() {
      vsr(), T4i(), $4i(), _Rt(), I4i(), Zsr(), HNe(), nRt(), fP(), iRt(), Alr = "hidden", Tlr = 8, $lr = 3, (function (r) {
        r[r.INITIAL = 0] = "INITIAL", r[r.BEFORE_HTML = 1] = "BEFORE_HTML", r[r.BEFORE_HEAD = 2] = "BEFORE_HEAD", r[r.IN_HEAD = 3] = "IN_HEAD", r[r.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", r[r.AFTER_HEAD = 5] = "AFTER_HEAD", r[r.IN_BODY = 6] = "IN_BODY", r[r.TEXT = 7] = "TEXT", r[r.IN_TABLE = 8] = "IN_TABLE", r[r.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", r[r.IN_CAPTION = 10] = "IN_CAPTION", r[r.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", r[r.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", r[r.IN_ROW = 13] = "IN_ROW", r[r.IN_CELL = 14] = "IN_CELL", r[r.IN_SELECT = 15] = "IN_SELECT", r[r.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", r[r.IN_TEMPLATE = 17] = "IN_TEMPLATE", r[r.AFTER_BODY = 18] = "AFTER_BODY", r[r.IN_FRAMESET = 19] = "IN_FRAMESET", r[r.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", r[r.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", r[r.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
      })(an || (an = {})), Ilr = {
        startLine: -1,
        startCol: -1,
        startOffset: -1,
        endLine: -1,
        endCol: -1,
        endOffset: -1
      }, GRt = new Set([be.TABLE, be.TBODY, be.TFOOT, be.THEAD, be.TR]), WRt = {
        scriptingEnabled: !0,
        sourceCodeLocationInfo: !1,
        treeAdapter: YT,
        onParseError: null
      }, HRt = class {
        constructor(e, a, s = null, l = null) {
          this.fragmentContext = s, this.scriptHandler = l, this.currentToken = null, this.stopped = !1, this.insertionMode = an.INITIAL, this.originalInsertionMode = an.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
            ...WRt,
            ...e
          }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = a ?? this.treeAdapter.createDocument(), this.tokenizer = new _sr(this.options, this), this.activeFormattingElements = new $sr(this.treeAdapter), this.fragmentContextID = s ? uJ(this.treeAdapter.getTagName(s)) : be.UNKNOWN, this._setContextModes(s ?? this.document, this.fragmentContextID), this.openElements = new Tsr(this.document, this.treeAdapter, this);
        }
        static parse(e, a) {
          const s = new this(a);
          return s.tokenizer.write(e, !0), s.document;
        }
        static getFragmentParser(e, a) {
          const s = {
            ...WRt,
            ...a
          };
          e ?? (e = s.treeAdapter.createElement(Gn.TEMPLATE, di.HTML, []));
          const l = s.treeAdapter.createElement("documentmock", di.HTML, []),
            u = new this(s, l, e);
          return u.fragmentContextID === be.TEMPLATE && u.tmplInsertionModeStack.unshift(an.IN_TEMPLATE), u._initTokenizerForFragmentParsing(), u._insertFakeRootElement(), u._resetInsertionMode(), u._findFormInFragmentContext(), u;
        }
        getFragment() {
          const e = this.treeAdapter.getFirstChild(this.document),
            a = this.treeAdapter.createDocumentFragment();
          return this._adoptNodes(e, a), a;
        }
        _err(e, a, s) {
          var l;
          if (!this.onParseError) return;
          const u = (l = e.location) !== null && l !== void 0 ? l : Ilr,
            p = {
              code: a,
              startLine: u.startLine,
              startCol: u.startCol,
              startOffset: u.startOffset,
              endLine: s ? u.startLine : u.endLine,
              endCol: s ? u.startCol : u.endCol,
              endOffset: s ? u.startOffset : u.endOffset
            };
          this.onParseError(p);
        }
        onItemPush(e, a, s) {
          var l, u;
          (u = (l = this.treeAdapter).onItemPush) === null || u === void 0 || u.call(l, e), s && this.openElements.stackTop > 0 && this._setContextModes(e, a);
        }
        onItemPop(e, a) {
          var s, l;
          if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), (l = (s = this.treeAdapter).onItemPop) === null || l === void 0 || l.call(s, e, this.openElements.current), a) {
            let u, p;
            this.openElements.stackTop === 0 && this.fragmentContext ? (u = this.fragmentContext, p = this.fragmentContextID) : {
              current: u,
              currentTagId: p
            } = this.openElements, this._setContextModes(u, p);
          }
        }
        _setContextModes(e, a) {
          const s = e === this.document || e && this.treeAdapter.getNamespaceURI(e) === di.HTML;
          this.currentNotInHTML = !s, this.tokenizer.inForeignNode = !s && e !== void 0 && a !== void 0 && !this._isIntegrationPoint(a, e);
        }
        _switchToTextParsing(e, a) {
          this._insertElement(e, di.HTML), this.tokenizer.state = a, this.originalInsertionMode = this.insertionMode, this.insertionMode = an.TEXT;
        }
        switchToPlaintextParsing() {
          this.insertionMode = an.TEXT, this.originalInsertionMode = an.IN_BODY, this.tokenizer.state = fh.PLAINTEXT;
        }
        _getAdjustedCurrentElement() {
          return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
        }
        _findFormInFragmentContext() {
          let e = this.fragmentContext;
          for (; e;) {
            if (this.treeAdapter.getTagName(e) === Gn.FORM) {
              this.formElement = e;
              break;
            }
            e = this.treeAdapter.getParentNode(e);
          }
        }
        _initTokenizerForFragmentParsing() {
          if (!(!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== di.HTML)) switch (this.fragmentContextID) {
            case be.TITLE:
            case be.TEXTAREA:
              {
                this.tokenizer.state = fh.RCDATA;
                break;
              }
            case be.STYLE:
            case be.XMP:
            case be.IFRAME:
            case be.NOEMBED:
            case be.NOFRAMES:
            case be.NOSCRIPT:
              {
                this.tokenizer.state = fh.RAWTEXT;
                break;
              }
            case be.SCRIPT:
              {
                this.tokenizer.state = fh.SCRIPT_DATA;
                break;
              }
            case be.PLAINTEXT:
              {
                this.tokenizer.state = fh.PLAINTEXT;
                break;
              }
            default:
          }
        }
        _setDocumentType(e) {
          const a = e.name || "",
            s = e.publicId || "",
            l = e.systemId || "";
          if (this.treeAdapter.setDocumentType(this.document, a, s, l), e.location) {
            const p = this.treeAdapter.getChildNodes(this.document).find(m => this.treeAdapter.isDocumentTypeNode(m));
            p && this.treeAdapter.setNodeSourceCodeLocation(p, e.location);
          }
        }
        _attachElementToTree(e, a) {
          if (this.options.sourceCodeLocationInfo) {
            const s = a && {
              ...a,
              startTag: a
            };
            this.treeAdapter.setNodeSourceCodeLocation(e, s);
          }
          if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e);else {
            const s = this.openElements.currentTmplContentOrNode;
            this.treeAdapter.appendChild(s ?? this.document, e);
          }
        }
        _appendElement(e, a) {
          const s = this.treeAdapter.createElement(e.tagName, a, e.attrs);
          this._attachElementToTree(s, e.location);
        }
        _insertElement(e, a) {
          const s = this.treeAdapter.createElement(e.tagName, a, e.attrs);
          this._attachElementToTree(s, e.location), this.openElements.push(s, e.tagID);
        }
        _insertFakeElement(e, a) {
          const s = this.treeAdapter.createElement(e, di.HTML, []);
          this._attachElementToTree(s, null), this.openElements.push(s, a);
        }
        _insertTemplate(e) {
          const a = this.treeAdapter.createElement(e.tagName, di.HTML, e.attrs),
            s = this.treeAdapter.createDocumentFragment();
          this.treeAdapter.setTemplateContent(a, s), this._attachElementToTree(a, e.location), this.openElements.push(a, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, null);
        }
        _insertFakeRootElement() {
          const e = this.treeAdapter.createElement(Gn.HTML, di.HTML, []);
          this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.openElements.current, e), this.openElements.push(e, be.HTML);
        }
        _appendCommentNode(e, a) {
          const s = this.treeAdapter.createCommentNode(e.data);
          this.treeAdapter.appendChild(a, s), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, e.location);
        }
        _insertCharacters(e) {
          let a, s;
          if (this._shouldFosterParentOnInsertion() ? ({
            parent: a,
            beforeElement: s
          } = this._findFosterParentingLocation(), s ? this.treeAdapter.insertTextBefore(a, e.chars, s) : this.treeAdapter.insertText(a, e.chars)) : (a = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(a, e.chars)), !e.location) return;
          const l = this.treeAdapter.getChildNodes(a),
            u = s ? l.lastIndexOf(s) : l.length,
            p = l[u - 1];
          if (this.treeAdapter.getNodeSourceCodeLocation(p)) {
            const {
              endLine: b,
              endCol: g,
              endOffset: _
            } = e.location;
            this.treeAdapter.updateNodeSourceCodeLocation(p, {
              endLine: b,
              endCol: g,
              endOffset: _
            });
          } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(p, e.location);
        }
        _adoptNodes(e, a) {
          for (let s = this.treeAdapter.getFirstChild(e); s; s = this.treeAdapter.getFirstChild(e)) this.treeAdapter.detachNode(s), this.treeAdapter.appendChild(a, s);
        }
        _setEndLocation(e, a) {
          if (this.treeAdapter.getNodeSourceCodeLocation(e) && a.location) {
            const s = a.location,
              l = this.treeAdapter.getTagName(e),
              u = a.type === su.END_TAG && l === a.tagName ? {
                endTag: {
                  ...s
                },
                endLine: s.endLine,
                endCol: s.endCol,
                endOffset: s.endOffset
              } : {
                endLine: s.startLine,
                endCol: s.startCol,
                endOffset: s.startOffset
              };
            this.treeAdapter.updateNodeSourceCodeLocation(e, u);
          }
        }
        shouldProcessStartTagTokenInForeignContent(e) {
          if (!this.currentNotInHTML) return !1;
          let a, s;
          return this.openElements.stackTop === 0 && this.fragmentContext ? (a = this.fragmentContext, s = this.fragmentContextID) : {
            current: a,
            currentTagId: s
          } = this.openElements, e.tagID === be.SVG && this.treeAdapter.getTagName(a) === Gn.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(a) === di.MATHML ? !1 : this.tokenizer.inForeignNode || (e.tagID === be.MGLYPH || e.tagID === be.MALIGNMARK) && s !== void 0 && !this._isIntegrationPoint(s, a, di.HTML);
        }
        _processToken(e) {
          switch (e.type) {
            case su.CHARACTER:
              {
                this.onCharacter(e);
                break;
              }
            case su.NULL_CHARACTER:
              {
                this.onNullCharacter(e);
                break;
              }
            case su.COMMENT:
              {
                this.onComment(e);
                break;
              }
            case su.DOCTYPE:
              {
                this.onDoctype(e);
                break;
              }
            case su.START_TAG:
              {
                this._processStartTag(e);
                break;
              }
            case su.END_TAG:
              {
                this.onEndTag(e);
                break;
              }
            case su.EOF:
              {
                this.onEof(e);
                break;
              }
            case su.WHITESPACE_CHARACTER:
              {
                this.onWhitespaceCharacter(e);
                break;
              }
          }
        }
        _isIntegrationPoint(e, a, s) {
          const l = this.treeAdapter.getNamespaceURI(a),
            u = this.treeAdapter.getAttrList(a);
          return Bsr(e, l, u, s);
        }
        _reconstructActiveFormattingElements() {
          const e = this.activeFormattingElements.entries.length;
          if (e) {
            const a = this.activeFormattingElements.entries.findIndex(l => l.type === US.Marker || this.openElements.contains(l.element)),
              s = a === -1 ? e - 1 : a - 1;
            for (let l = s; l >= 0; l--) {
              const u = this.activeFormattingElements.entries[l];
              this._insertElement(u.token, this.treeAdapter.getNamespaceURI(u.element)), u.element = this.openElements.current;
            }
          }
        }
        _closeTableCell() {
          this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = an.IN_ROW;
        }
        _closePElement() {
          this.openElements.generateImpliedEndTagsWithExclusion(be.P), this.openElements.popUntilTagNamePopped(be.P);
        }
        _resetInsertionMode() {
          for (let e = this.openElements.stackTop; e >= 0; e--) switch (e === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e]) {
            case be.TR:
              {
                this.insertionMode = an.IN_ROW;
                return;
              }
            case be.TBODY:
            case be.THEAD:
            case be.TFOOT:
              {
                this.insertionMode = an.IN_TABLE_BODY;
                return;
              }
            case be.CAPTION:
              {
                this.insertionMode = an.IN_CAPTION;
                return;
              }
            case be.COLGROUP:
              {
                this.insertionMode = an.IN_COLUMN_GROUP;
                return;
              }
            case be.TABLE:
              {
                this.insertionMode = an.IN_TABLE;
                return;
              }
            case be.BODY:
              {
                this.insertionMode = an.IN_BODY;
                return;
              }
            case be.FRAMESET:
              {
                this.insertionMode = an.IN_FRAMESET;
                return;
              }
            case be.SELECT:
              {
                this._resetInsertionModeForSelect(e);
                return;
              }
            case be.TEMPLATE:
              {
                this.insertionMode = this.tmplInsertionModeStack[0];
                return;
              }
            case be.HTML:
              {
                this.insertionMode = this.headElement ? an.AFTER_HEAD : an.BEFORE_HEAD;
                return;
              }
            case be.TD:
            case be.TH:
              {
                if (e > 0) {
                  this.insertionMode = an.IN_CELL;
                  return;
                }
                break;
              }
            case be.HEAD:
              {
                if (e > 0) {
                  this.insertionMode = an.IN_HEAD;
                  return;
                }
                break;
              }
          }
          this.insertionMode = an.IN_BODY;
        }
        _resetInsertionModeForSelect(e) {
          if (e > 0) for (let a = e - 1; a > 0; a--) {
            const s = this.openElements.tagIDs[a];
            if (s === be.TEMPLATE) break;
            if (s === be.TABLE) {
              this.insertionMode = an.IN_SELECT_IN_TABLE;
              return;
            }
          }
          this.insertionMode = an.IN_SELECT;
        }
        _isElementCausesFosterParenting(e) {
          return GRt.has(e);
        }
        _shouldFosterParentOnInsertion() {
          return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
        }
        _findFosterParentingLocation() {
          for (let e = this.openElements.stackTop; e >= 0; e--) {
            const a = this.openElements.items[e];
            switch (this.openElements.tagIDs[e]) {
              case be.TEMPLATE:
                {
                  if (this.treeAdapter.getNamespaceURI(a) === di.HTML) return {
                    parent: this.treeAdapter.getTemplateContent(a),
                    beforeElement: null
                  };
                  break;
                }
              case be.TABLE:
                {
                  const s = this.treeAdapter.getParentNode(a);
                  return s ? {
                    parent: s,
                    beforeElement: a
                  } : {
                    parent: this.openElements.items[e - 1],
                    beforeElement: null
                  };
                }
              default:
            }
          }
          return {
            parent: this.openElements.items[0],
            beforeElement: null
          };
        }
        _fosterParentElement(e) {
          const a = this._findFosterParentingLocation();
          a.beforeElement ? this.treeAdapter.insertBefore(a.parent, e, a.beforeElement) : this.treeAdapter.appendChild(a.parent, e);
        }
        _isSpecialElement(e, a) {
          const s = this.treeAdapter.getNamespaceURI(e);
          return cRt[s].has(a);
        }
        onCharacter(e) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            Clr(this, e);
            return;
          }
          switch (this.insertionMode) {
            case an.INITIAL:
              {
                pJ(this, e);
                break;
              }
            case an.BEFORE_HTML:
              {
                mJ(this, e);
                break;
              }
            case an.BEFORE_HEAD:
              {
                fJ(this, e);
                break;
              }
            case an.IN_HEAD:
              {
                hJ(this, e);
                break;
              }
            case an.IN_HEAD_NO_SCRIPT:
              {
                gJ(this, e);
                break;
              }
            case an.AFTER_HEAD:
              {
                bJ(this, e);
                break;
              }
            case an.IN_BODY:
            case an.IN_CAPTION:
            case an.IN_CELL:
            case an.IN_TEMPLATE:
              {
                $Rt(this, e);
                break;
              }
            case an.TEXT:
            case an.IN_SELECT:
            case an.IN_SELECT_IN_TABLE:
              {
                this._insertCharacters(e);
                break;
              }
            case an.IN_TABLE:
            case an.IN_TABLE_BODY:
            case an.IN_ROW:
              {
                eRe(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                DRt(this, e);
                break;
              }
            case an.IN_COLUMN_GROUP:
              {
                Ofe(this, e);
                break;
              }
            case an.AFTER_BODY:
              {
                qfe(this, e);
                break;
              }
            case an.AFTER_AFTER_BODY:
              {
                Ufe(this, e);
                break;
              }
            default:
          }
        }
        onNullCharacter(e) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            xlr(this, e);
            return;
          }
          switch (this.insertionMode) {
            case an.INITIAL:
              {
                pJ(this, e);
                break;
              }
            case an.BEFORE_HTML:
              {
                mJ(this, e);
                break;
              }
            case an.BEFORE_HEAD:
              {
                fJ(this, e);
                break;
              }
            case an.IN_HEAD:
              {
                hJ(this, e);
                break;
              }
            case an.IN_HEAD_NO_SCRIPT:
              {
                gJ(this, e);
                break;
              }
            case an.AFTER_HEAD:
              {
                bJ(this, e);
                break;
              }
            case an.TEXT:
              {
                this._insertCharacters(e);
                break;
              }
            case an.IN_TABLE:
            case an.IN_TABLE_BODY:
            case an.IN_ROW:
              {
                eRe(this, e);
                break;
              }
            case an.IN_COLUMN_GROUP:
              {
                Ofe(this, e);
                break;
              }
            case an.AFTER_BODY:
              {
                qfe(this, e);
                break;
              }
            case an.AFTER_AFTER_BODY:
              {
                Ufe(this, e);
                break;
              }
            default:
          }
        }
        onComment(e) {
          if (this.skipNextNewLine = !1, this.currentNotInHTML) {
            JNe(this, e);
            return;
          }
          switch (this.insertionMode) {
            case an.INITIAL:
            case an.BEFORE_HTML:
            case an.BEFORE_HEAD:
            case an.IN_HEAD:
            case an.IN_HEAD_NO_SCRIPT:
            case an.AFTER_HEAD:
            case an.IN_BODY:
            case an.IN_TABLE:
            case an.IN_CAPTION:
            case an.IN_COLUMN_GROUP:
            case an.IN_TABLE_BODY:
            case an.IN_ROW:
            case an.IN_CELL:
            case an.IN_SELECT:
            case an.IN_SELECT_IN_TABLE:
            case an.IN_TEMPLATE:
            case an.IN_FRAMESET:
            case an.AFTER_FRAMESET:
              {
                JNe(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                _J(this, e);
                break;
              }
            case an.AFTER_BODY:
              {
                tcr(this, e);
                break;
              }
            case an.AFTER_AFTER_BODY:
            case an.AFTER_AFTER_FRAMESET:
              {
                ncr(this, e);
                break;
              }
            default:
          }
        }
        onDoctype(e) {
          switch (this.skipNextNewLine = !1, this.insertionMode) {
            case an.INITIAL:
              {
                rcr(this, e);
                break;
              }
            case an.BEFORE_HEAD:
            case an.IN_HEAD:
            case an.IN_HEAD_NO_SCRIPT:
            case an.AFTER_HEAD:
              {
                this._err(e, kr.misplacedDoctype);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                _J(this, e);
                break;
              }
            default:
          }
        }
        onStartTag(e) {
          this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, kr.nonVoidHtmlElementStartTagWithTrailingSolidus);
        }
        _processStartTag(e) {
          this.shouldProcessStartTagTokenInForeignContent(e) ? Slr(this, e) : this._startTagOutsideForeignContent(e);
        }
        _startTagOutsideForeignContent(e) {
          switch (this.insertionMode) {
            case an.INITIAL:
              {
                pJ(this, e);
                break;
              }
            case an.BEFORE_HTML:
              {
                icr(this, e);
                break;
              }
            case an.BEFORE_HEAD:
              {
                ocr(this, e);
                break;
              }
            case an.IN_HEAD:
              {
                G4(this, e);
                break;
              }
            case an.IN_HEAD_NO_SCRIPT:
              {
                lcr(this, e);
                break;
              }
            case an.AFTER_HEAD:
              {
                dcr(this, e);
                break;
              }
            case an.IN_BODY:
              {
                S0(this, e);
                break;
              }
            case an.IN_TABLE:
              {
                OB(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                _J(this, e);
                break;
              }
            case an.IN_CAPTION:
              {
                slr(this, e);
                break;
              }
            case an.IN_COLUMN_GROUP:
              {
                tRe(this, e);
                break;
              }
            case an.IN_TABLE_BODY:
              {
                zfe(this, e);
                break;
              }
            case an.IN_ROW:
              {
                Bfe(this, e);
                break;
              }
            case an.IN_CELL:
              {
                ulr(this, e);
                break;
              }
            case an.IN_SELECT:
              {
                ORt(this, e);
                break;
              }
            case an.IN_SELECT_IN_TABLE:
              {
                plr(this, e);
                break;
              }
            case an.IN_TEMPLATE:
              {
                flr(this, e);
                break;
              }
            case an.AFTER_BODY:
              {
                glr(this, e);
                break;
              }
            case an.IN_FRAMESET:
              {
                blr(this, e);
                break;
              }
            case an.AFTER_FRAMESET:
              {
                wlr(this, e);
                break;
              }
            case an.AFTER_AFTER_BODY:
              {
                vlr(this, e);
                break;
              }
            case an.AFTER_AFTER_FRAMESET:
              {
                klr(this, e);
                break;
              }
            default:
          }
        }
        onEndTag(e) {
          this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? Elr(this, e) : this._endTagOutsideForeignContent(e);
        }
        _endTagOutsideForeignContent(e) {
          switch (this.insertionMode) {
            case an.INITIAL:
              {
                pJ(this, e);
                break;
              }
            case an.BEFORE_HTML:
              {
                acr(this, e);
                break;
              }
            case an.BEFORE_HEAD:
              {
                scr(this, e);
                break;
              }
            case an.IN_HEAD:
              {
                ccr(this, e);
                break;
              }
            case an.IN_HEAD_NO_SCRIPT:
              {
                ucr(this, e);
                break;
              }
            case an.AFTER_HEAD:
              {
                pcr(this, e);
                break;
              }
            case an.IN_BODY:
              {
                Ffe(this, e);
                break;
              }
            case an.TEXT:
              {
                Ycr(this, e);
                break;
              }
            case an.IN_TABLE:
              {
                yJ(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                _J(this, e);
                break;
              }
            case an.IN_CAPTION:
              {
                clr(this, e);
                break;
              }
            case an.IN_COLUMN_GROUP:
              {
                llr(this, e);
                break;
              }
            case an.IN_TABLE_BODY:
              {
                nRe(this, e);
                break;
              }
            case an.IN_ROW:
              {
                FRt(this, e);
                break;
              }
            case an.IN_CELL:
              {
                dlr(this, e);
                break;
              }
            case an.IN_SELECT:
              {
                zRt(this, e);
                break;
              }
            case an.IN_SELECT_IN_TABLE:
              {
                mlr(this, e);
                break;
              }
            case an.IN_TEMPLATE:
              {
                hlr(this, e);
                break;
              }
            case an.AFTER_BODY:
              {
                qRt(this, e);
                break;
              }
            case an.IN_FRAMESET:
              {
                ylr(this, e);
                break;
              }
            case an.AFTER_FRAMESET:
              {
                _lr(this, e);
                break;
              }
            case an.AFTER_AFTER_BODY:
              {
                Ufe(this, e);
                break;
              }
            default:
          }
        }
        onEof(e) {
          switch (this.insertionMode) {
            case an.INITIAL:
              {
                pJ(this, e);
                break;
              }
            case an.BEFORE_HTML:
              {
                mJ(this, e);
                break;
              }
            case an.BEFORE_HEAD:
              {
                fJ(this, e);
                break;
              }
            case an.IN_HEAD:
              {
                hJ(this, e);
                break;
              }
            case an.IN_HEAD_NO_SCRIPT:
              {
                gJ(this, e);
                break;
              }
            case an.AFTER_HEAD:
              {
                bJ(this, e);
                break;
              }
            case an.IN_BODY:
            case an.IN_TABLE:
            case an.IN_CAPTION:
            case an.IN_COLUMN_GROUP:
            case an.IN_TABLE_BODY:
            case an.IN_ROW:
            case an.IN_CELL:
            case an.IN_SELECT:
            case an.IN_SELECT_IN_TABLE:
              {
                jRt(this, e);
                break;
              }
            case an.TEXT:
              {
                Jcr(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                _J(this, e);
                break;
              }
            case an.IN_TEMPLATE:
              {
                BRt(this, e);
                break;
              }
            case an.AFTER_BODY:
            case an.IN_FRAMESET:
            case an.AFTER_FRAMESET:
            case an.AFTER_AFTER_BODY:
            case an.AFTER_AFTER_FRAMESET:
              {
                QNe(this, e);
                break;
              }
            default:
          }
        }
        onWhitespaceCharacter(e) {
          if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === $t.LINE_FEED)) {
            if (e.chars.length === 1) return;
            e.chars = e.chars.substr(1);
          }
          if (this.tokenizer.inForeignNode) {
            this._insertCharacters(e);
            return;
          }
          switch (this.insertionMode) {
            case an.IN_HEAD:
            case an.IN_HEAD_NO_SCRIPT:
            case an.AFTER_HEAD:
            case an.TEXT:
            case an.IN_COLUMN_GROUP:
            case an.IN_SELECT:
            case an.IN_SELECT_IN_TABLE:
            case an.IN_FRAMESET:
            case an.AFTER_FRAMESET:
              {
                this._insertCharacters(e);
                break;
              }
            case an.IN_BODY:
            case an.IN_CAPTION:
            case an.IN_CELL:
            case an.IN_TEMPLATE:
            case an.AFTER_BODY:
            case an.AFTER_AFTER_BODY:
            case an.AFTER_AFTER_FRAMESET:
              {
                TRt(this, e);
                break;
              }
            case an.IN_TABLE:
            case an.IN_TABLE_BODY:
            case an.IN_ROW:
              {
                eRe(this, e);
                break;
              }
            case an.IN_TABLE_TEXT:
              {
                LRt(this, e);
                break;
              }
            default:
          }
        }
      }, i(HRt, "Parser"), VRt = HRt, i(Ksr, "aaObtainFormattingElementEntry"), i(Xsr, "aaObtainFurthestBlock"), i(Ysr, "aaInnerLoop"), i(Jsr, "aaRecreateElementFromEntry"), i(Qsr, "aaInsertLastNodeInCommonAncestor"), i(ecr, "aaReplaceFormattingElement"), i(YNe, "callAdoptionAgency"), i(JNe, "appendComment"), i(tcr, "appendCommentToRootHtmlElement"), i(ncr, "appendCommentToDocument"), i(QNe, "stopParsing"), i(rcr, "doctypeInInitialMode"), i(pJ, "tokenInInitialMode"), i(icr, "startTagBeforeHtml"), i(acr, "endTagBeforeHtml"), i(mJ, "tokenBeforeHtml"), i(ocr, "startTagBeforeHead"), i(scr, "endTagBeforeHead"), i(fJ, "tokenBeforeHead"), i(G4, "startTagInHead"), i(ccr, "endTagInHead"), i(hP, "templateEndTagInHead"), i(hJ, "tokenInHead"), i(lcr, "startTagInHeadNoScript"), i(ucr, "endTagInHeadNoScript"), i(gJ, "tokenInHeadNoScript"), i(dcr, "startTagAfterHead"), i(pcr, "endTagAfterHead"), i(bJ, "tokenAfterHead"), i(Dfe, "modeInBody"), i(TRt, "whitespaceCharacterInBody"), i($Rt, "characterInBody"), i(mcr, "htmlStartTagInBody"), i(fcr, "bodyStartTagInBody"), i(hcr, "framesetStartTagInBody"), i(gcr, "addressStartTagInBody"), i(bcr, "numberedHeaderStartTagInBody"), i(ycr, "preStartTagInBody"), i(wcr, "formStartTagInBody"), i(_cr, "listItemStartTagInBody"), i(vcr, "plaintextStartTagInBody"), i(kcr, "buttonStartTagInBody"), i(xcr, "aStartTagInBody"), i(Ccr, "bStartTagInBody"), i(Scr, "nobrStartTagInBody"), i(Ecr, "appletStartTagInBody"), i(Acr, "tableStartTagInBody"), i(IRt, "areaStartTagInBody"), i(NRt, "isHiddenInput"), i(Tcr, "inputStartTagInBody"), i($cr, "paramStartTagInBody"), i(Icr, "hrStartTagInBody"), i(Ncr, "imageStartTagInBody"), i(Rcr, "textareaStartTagInBody"), i(Mcr, "xmpStartTagInBody"), i(Pcr, "iframeStartTagInBody"), i(RRt, "rawTextStartTagInBody"), i(jcr, "selectStartTagInBody"), i(Lcr, "optgroupStartTagInBody"), i(Dcr, "rbStartTagInBody"), i(Fcr, "rtStartTagInBody"), i(Ocr, "mathStartTagInBody"), i(zcr, "svgStartTagInBody"), i(MRt, "genericStartTagInBody"), i(S0, "startTagInBody"), i(Bcr, "bodyEndTagInBody"), i(qcr, "htmlEndTagInBody"), i(Ucr, "addressEndTagInBody"), i(Gcr, "formEndTagInBody"), i(Wcr, "pEndTagInBody"), i(Hcr, "liEndTagInBody"), i(Vcr, "ddEndTagInBody"), i(Zcr, "numberedHeaderEndTagInBody"), i(Kcr, "appletEndTagInBody"), i(Xcr, "brEndTagInBody"), i(PRt, "genericEndTagInBody"), i(Ffe, "endTagInBody"), i(jRt, "eofInBody"), i(Ycr, "endTagInText"), i(Jcr, "eofInText"), i(eRe, "characterInTable"), i(Qcr, "captionStartTagInTable"), i(elr, "colgroupStartTagInTable"), i(tlr, "colStartTagInTable"), i(nlr, "tbodyStartTagInTable"), i(rlr, "tdStartTagInTable"), i(ilr, "tableStartTagInTable"), i(alr, "inputStartTagInTable"), i(olr, "formStartTagInTable"), i(OB, "startTagInTable"), i(yJ, "endTagInTable"), i(wJ, "tokenInTable"), i(LRt, "whitespaceCharacterInTableText"), i(DRt, "characterInTableText"), i(_J, "tokenInTableText"), ZRt = new Set([be.CAPTION, be.COL, be.COLGROUP, be.TBODY, be.TD, be.TFOOT, be.TH, be.THEAD, be.TR]), i(slr, "startTagInCaption"), i(clr, "endTagInCaption"), i(tRe, "startTagInColumnGroup"), i(llr, "endTagInColumnGroup"), i(Ofe, "tokenInColumnGroup"), i(zfe, "startTagInTableBody"), i(nRe, "endTagInTableBody"), i(Bfe, "startTagInRow"), i(FRt, "endTagInRow"), i(ulr, "startTagInCell"), i(dlr, "endTagInCell"), i(ORt, "startTagInSelect"), i(zRt, "endTagInSelect"), i(plr, "startTagInSelectInTable"), i(mlr, "endTagInSelectInTable"), i(flr, "startTagInTemplate"), i(hlr, "endTagInTemplate"), i(BRt, "eofInTemplate"), i(glr, "startTagAfterBody"), i(qRt, "endTagAfterBody"), i(qfe, "tokenAfterBody"), i(blr, "startTagInFrameset"), i(ylr, "endTagInFrameset"), i(wlr, "startTagAfterFrameset"), i(_lr, "endTagAfterFrameset"), i(vlr, "startTagAfterAfterBody"), i(Ufe, "tokenAfterAfterBody"), i(klr, "startTagAfterAfterFrameset"), i(xlr, "nullCharacterInForeignContent"), i(Clr, "characterInForeignContent"), i(URt, "popUntilHtmlOrIntegrationPoint"), i(Slr, "startTagInForeignContent"), i(Elr, "endTagInForeignContent");
    }
  }),
  N4i,
  R4i = Te({
    "escape.js"() {
      N4i = String.prototype.codePointAt == null ? (r, e) => (r.charCodeAt(e) & 64512) === 55296 ? (r.charCodeAt(e) - 55296) * 1024 + r.charCodeAt(e + 1) - 56320 + 65536 : r.charCodeAt(e) : (r, e) => r.codePointAt(e);
    }
  }),
  M4i,
  P4i = Te({
    "index.js"() {
      fP(), R4i(), _Rt(), M4i = new Set([Gn.AREA, Gn.BASE, Gn.BASEFONT, Gn.BGSOUND, Gn.BR, Gn.COL, Gn.EMBED, Gn.FRAME, Gn.HR, Gn.IMG, Gn.INPUT, Gn.KEYGEN, Gn.LINK, Gn.META, Gn.PARAM, Gn.SOURCE, Gn.TRACK, Gn.WBR]);
    }
  }),
  j4i = Te({
    "index.js"() {
      Nlr(), _Rt(), Nlr(), P4i(), HNe(), Zsr(), fP(), iRt(), vsr();
    }
  });