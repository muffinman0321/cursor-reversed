var iAl,
  rAl,
  sAl,
  Cs,
  oAl,
  B0s,
  U0s,
  $0s,
  H0s,
  aAl = W({
    "index.js"() {
      I(), y0s(), jgf(), Vgf(), E0s(), Kgf(), $xl(), MDi(), v0s(), f4e(), DDi(), iAl = "hidden", rAl = 8, sAl = 3, (function (e) {
        e[e.INITIAL = 0] = "INITIAL", e[e.BEFORE_HTML = 1] = "BEFORE_HTML", e[e.BEFORE_HEAD = 2] = "BEFORE_HEAD", e[e.IN_HEAD = 3] = "IN_HEAD", e[e.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", e[e.AFTER_HEAD = 5] = "AFTER_HEAD", e[e.IN_BODY = 6] = "IN_BODY", e[e.TEXT = 7] = "TEXT", e[e.IN_TABLE = 8] = "IN_TABLE", e[e.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", e[e.IN_CAPTION = 10] = "IN_CAPTION", e[e.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", e[e.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", e[e.IN_ROW = 13] = "IN_ROW", e[e.IN_CELL = 14] = "IN_CELL", e[e.IN_SELECT = 15] = "IN_SELECT", e[e.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", e[e.IN_TEMPLATE = 17] = "IN_TEMPLATE", e[e.AFTER_BODY = 18] = "AFTER_BODY", e[e.IN_FRAMESET = 19] = "IN_FRAMESET", e[e.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", e[e.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", e[e.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
      })(Cs || (Cs = {})), oAl = {
        startLine: -1,
        startCol: -1,
        startOffset: -1,
        endLine: -1,
        endCol: -1,
        endOffset: -1
      }, B0s = new Set([Ut.TABLE, Ut.TBODY, Ut.TFOOT, Ut.THEAD, Ut.TR]), U0s = {
        scriptingEnabled: !0,
        sourceCodeLocationInfo: !1,
        treeAdapter: v4e,
        onParseError: null
      }, $0s = class {
        constructor(e, t, n = null, i = null) {
          this.fragmentContext = n, this.scriptHandler = i, this.currentToken = null, this.stopped = !1, this.insertionMode = Cs.INITIAL, this.originalInsertionMode = Cs.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
            ...U0s,
            ...e
          }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = t ?? this.treeAdapter.createDocument(), this.tokenizer = new vxl(this.options, this), this.activeFormattingElements = new Txl(this.treeAdapter), this.fragmentContextID = n ? eUt(this.treeAdapter.getTagName(n)) : Ut.UNKNOWN, this._setContextModes(n ?? this.document, this.fragmentContextID), this.openElements = new Cxl(this.document, this.treeAdapter, this);
        }
        static parse(e, t) {
          const n = new this(t);
          return n.tokenizer.write(e, !0), n.document;
        }
        static getFragmentParser(e, t) {
          const n = {
            ...U0s,
            ...t
          };
          e ?? (e = n.treeAdapter.createElement(fa.TEMPLATE, Td.HTML, []));
          const i = n.treeAdapter.createElement("documentmock", Td.HTML, []),
            r = new this(n, i, e);
          return r.fragmentContextID === Ut.TEMPLATE && r.tmplInsertionModeStack.unshift(Cs.IN_TEMPLATE), r._initTokenizerForFragmentParsing(), r._insertFakeRootElement(), r._resetInsertionMode(), r._findFormInFragmentContext(), r;
        }
        getFragment() {
          const e = this.treeAdapter.getFirstChild(this.document),
            t = this.treeAdapter.createDocumentFragment();
          return this._adoptNodes(e, t), t;
        }
        _err(e, t, n) {
          var i;
          if (!this.onParseError) return;
          const r = (i = e.location) !== null && i !== void 0 ? i : oAl,
            s = {
              code: t,
              startLine: r.startLine,
              startCol: r.startCol,
              startOffset: r.startOffset,
              endLine: n ? r.startLine : r.endLine,
              endCol: n ? r.startCol : r.endCol,
              endOffset: n ? r.startOffset : r.endOffset
            };
          this.onParseError(s);
        }
        onItemPush(e, t, n) {
          var i, r;
          (r = (i = this.treeAdapter).onItemPush) === null || r === void 0 || r.call(i, e), n && this.openElements.stackTop > 0 && this._setContextModes(e, t);
        }
        onItemPop(e, t) {
          var n, i;
          if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), (i = (n = this.treeAdapter).onItemPop) === null || i === void 0 || i.call(n, e, this.openElements.current), t) {
            let r, s;
            this.openElements.stackTop === 0 && this.fragmentContext ? (r = this.fragmentContext, s = this.fragmentContextID) : {
              current: r,
              currentTagId: s
            } = this.openElements, this._setContextModes(r, s);
          }
        }
        _setContextModes(e, t) {
          const n = e === this.document || e && this.treeAdapter.getNamespaceURI(e) === Td.HTML;
          this.currentNotInHTML = !n, this.tokenizer.inForeignNode = !n && e !== void 0 && t !== void 0 && !this._isIntegrationPoint(t, e);
        }
        _switchToTextParsing(e, t) {
          this._insertElement(e, Td.HTML), this.tokenizer.state = t, this.originalInsertionMode = this.insertionMode, this.insertionMode = Cs.TEXT;
        }
        switchToPlaintextParsing() {
          this.insertionMode = Cs.TEXT, this.originalInsertionMode = Cs.IN_BODY, this.tokenizer.state = j5.PLAINTEXT;
        }
        _getAdjustedCurrentElement() {
          return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
        }
        _findFormInFragmentContext() {
          let e = this.fragmentContext;
          for (; e;) {
            if (this.treeAdapter.getTagName(e) === fa.FORM) {
              this.formElement = e;
              break;
            }
            e = this.treeAdapter.getParentNode(e);
          }
        }
        _initTokenizerForFragmentParsing() {
          if (!(!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== Td.HTML)) switch (this.fragmentContextID) {
            case Ut.TITLE:
            case Ut.TEXTAREA:
              {
                this.tokenizer.state = j5.RCDATA;
                break;
              }
            case Ut.STYLE:
            case Ut.XMP:
            case Ut.IFRAME:
            case Ut.NOEMBED:
            case Ut.NOFRAMES:
            case Ut.NOSCRIPT:
              {
                this.tokenizer.state = j5.RAWTEXT;
                break;
              }
            case Ut.SCRIPT:
              {
                this.tokenizer.state = j5.SCRIPT_DATA;
                break;
              }
            case Ut.PLAINTEXT:
              {
                this.tokenizer.state = j5.PLAINTEXT;
                break;
              }
            default:
          }
        }
        _setDocumentType(e) {
          const t = e.name || "",
            n = e.publicId || "",
            i = e.systemId || "";
          if (this.treeAdapter.setDocumentType(this.document, t, n, i), e.location) {
            const s = this.treeAdapter.getChildNodes(this.document).find(o => this.treeAdapter.isDocumentTypeNode(o));
            s && this.treeAdapter.setNodeSourceCodeLocation(s, e.location);
          }
        }
        _attachElementToTree(e, t) {
          if (this.options.sourceCodeLocationInfo) {
            const n = t && {
              ...t,
              startTag: t
            };
            this.treeAdapter.setNodeSourceCodeLocation(e, n);
          }
          if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e);else {
            const n = this.openElements.currentTmplContentOrNode;
            this.treeAdapter.appendChild(n ?? this.document, e);
          }
        }
        _appendElement(e, t) {
          const n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
          this._attachElementToTree(n, e.location);
        }
        _insertElement(e, t) {
          const n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
          this._attachElementToTree(n, e.location), this.openElements.push(n, e.tagID);
        }
        _insertFakeElement(e, t) {
          const n = this.treeAdapter.createElement(e, Td.HTML, []);
          this._attachElementToTree(n, null), this.openElements.push(n, t);
        }
        _insertTemplate(e) {
          const t = this.treeAdapter.createElement(e.tagName, Td.HTML, e.attrs),
            n = this.treeAdapter.createDocumentFragment();
          this.treeAdapter.setTemplateContent(t, n), this._attachElementToTree(t, e.location), this.openElements.push(t, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, null);
        }
        _insertFakeRootElement() {
          const e = this.treeAdapter.createElement(fa.HTML, Td.HTML, []);
          this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.openElements.current, e), this.openElements.push(e, Ut.HTML);
        }
        _appendCommentNode(e, t) {
          const n = this.treeAdapter.createCommentNode(e.data);
          this.treeAdapter.appendChild(t, n), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, e.location);
        }
        _insertCharacters(e) {
          let t, n;
          if (this._shouldFosterParentOnInsertion() ? ({
            parent: t,
            beforeElement: n
          } = this._findFosterParentingLocation(), n ? this.treeAdapter.insertTextBefore(t, e.chars, n) : this.treeAdapter.insertText(t, e.chars)) : (t = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t, e.chars)), !e.location) return;
          const i = this.treeAdapter.getChildNodes(t),
            r = n ? i.lastIndexOf(n) : i.length,
            s = i[r - 1];
          if (this.treeAdapter.getNodeSourceCodeLocation(s)) {
            const {
              endLine: a,
              endCol: c,
              endOffset: l
            } = e.location;
            this.treeAdapter.updateNodeSourceCodeLocation(s, {
              endLine: a,
              endCol: c,
              endOffset: l
            });
          } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, e.location);
        }
        _adoptNodes(e, t) {
          for (let n = this.treeAdapter.getFirstChild(e); n; n = this.treeAdapter.getFirstChild(e)) this.treeAdapter.detachNode(n), this.treeAdapter.appendChild(t, n);
        }
        _setEndLocation(e, t) {
          if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
            const n = t.location,
              i = this.treeAdapter.getTagName(e),
              r = t.type === L0.END_TAG && i === t.tagName ? {
                endTag: {
                  ...n
                },
                endLine: n.endLine,
                endCol: n.endCol,
                endOffset: n.endOffset
              } : {
                endLine: n.startLine,
                endCol: n.startCol,
                endOffset: n.startOffset
              };
            this.treeAdapter.updateNodeSourceCodeLocation(e, r);
          }
        }
        shouldProcessStartTagTokenInForeignContent(e) {
          if (!this.currentNotInHTML) return !1;
          let t, n;
          return this.openElements.stackTop === 0 && this.fragmentContext ? (t = this.fragmentContext, n = this.fragmentContextID) : {
            current: t,
            currentTagId: n
          } = this.openElements, e.tagID === Ut.SVG && this.treeAdapter.getTagName(t) === fa.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(t) === Td.MATHML ? !1 : this.tokenizer.inForeignNode || (e.tagID === Ut.MGLYPH || e.tagID === Ut.MALIGNMARK) && n !== void 0 && !this._isIntegrationPoint(n, t, Td.HTML);
        }
        _processToken(e) {
          switch (e.type) {
            case L0.CHARACTER:
              {
                this.onCharacter(e);
                break;
              }
            case L0.NULL_CHARACTER:
              {
                this.onNullCharacter(e);
                break;
              }
            case L0.COMMENT:
              {
                this.onComment(e);
                break;
              }
            case L0.DOCTYPE:
              {
                this.onDoctype(e);
                break;
              }
            case L0.START_TAG:
              {
                this._processStartTag(e);
                break;
              }
            case L0.END_TAG:
              {
                this.onEndTag(e);
                break;
              }
            case L0.EOF:
              {
                this.onEof(e);
                break;
              }
            case L0.WHITESPACE_CHARACTER:
              {
                this.onWhitespaceCharacter(e);
                break;
              }
          }
        }
        _isIntegrationPoint(e, t, n) {
          const i = this.treeAdapter.getNamespaceURI(t),
            r = this.treeAdapter.getAttrList(t);
          return Jgf(e, i, r, n);
        }
        _reconstructActiveFormattingElements() {
          const e = this.activeFormattingElements.entries.length;
          if (e) {
            const t = this.activeFormattingElements.entries.findIndex(i => i.type === BDe.Marker || this.openElements.contains(i.element)),
              n = t === -1 ? e - 1 : t - 1;
            for (let i = n; i >= 0; i--) {
              const r = this.activeFormattingElements.entries[i];
              this._insertElement(r.token, this.treeAdapter.getNamespaceURI(r.element)), r.element = this.openElements.current;
            }
          }
        }
        _closeTableCell() {
          this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = Cs.IN_ROW;
        }
        _closePElement() {
          this.openElements.generateImpliedEndTagsWithExclusion(Ut.P), this.openElements.popUntilTagNamePopped(Ut.P);
        }
        _resetInsertionMode() {
          for (let e = this.openElements.stackTop; e >= 0; e--) switch (e === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e]) {
            case Ut.TR:
              {
                this.insertionMode = Cs.IN_ROW;
                return;
              }
            case Ut.TBODY:
            case Ut.THEAD:
            case Ut.TFOOT:
              {
                this.insertionMode = Cs.IN_TABLE_BODY;
                return;
              }
            case Ut.CAPTION:
              {
                this.insertionMode = Cs.IN_CAPTION;
                return;
              }
            case Ut.COLGROUP:
              {
                this.insertionMode = Cs.IN_COLUMN_GROUP;
                return;
              }
            case Ut.TABLE:
              {
                this.insertionMode = Cs.IN_TABLE;
                return;
              }
            case Ut.BODY:
              {
                this.insertionMode = Cs.IN_BODY;
                return;
              }
            case Ut.FRAMESET:
              {
                this.insertionMode = Cs.IN_FRAMESET;
                return;
              }
            case Ut.SELECT:
              {
                this._resetInsertionModeForSelect(e);
                return;
              }
            case Ut.TEMPLATE:
              {
                this.insertionMode = this.tmplInsertionModeStack[0];
                return;
              }
            case Ut.HTML:
              {
                this.insertionMode = this.headElement ? Cs.AFTER_HEAD : Cs.BEFORE_HEAD;
                return;
              }
            case Ut.TD:
            case Ut.TH:
              {
                if (e > 0) {
                  this.insertionMode = Cs.IN_CELL;
                  return;
                }
                break;
              }
            case Ut.HEAD:
              {
                if (e > 0) {
                  this.insertionMode = Cs.IN_HEAD;
                  return;
                }
                break;
              }
          }
          this.insertionMode = Cs.IN_BODY;
        }
        _resetInsertionModeForSelect(e) {
          if (e > 0) for (let t = e - 1; t > 0; t--) {
            const n = this.openElements.tagIDs[t];
            if (n === Ut.TEMPLATE) break;
            if (n === Ut.TABLE) {
              this.insertionMode = Cs.IN_SELECT_IN_TABLE;
              return;
            }
          }
          this.insertionMode = Cs.IN_SELECT;
        }
        _isElementCausesFosterParenting(e) {
          return B0s.has(e);
        }
        _shouldFosterParentOnInsertion() {
          return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
        }
        _findFosterParentingLocation() {
          for (let e = this.openElements.stackTop; e >= 0; e--) {
            const t = this.openElements.items[e];
            switch (this.openElements.tagIDs[e]) {
              case Ut.TEMPLATE:
                {
                  if (this.treeAdapter.getNamespaceURI(t) === Td.HTML) return {
                    parent: this.treeAdapter.getTemplateContent(t),
                    beforeElement: null
                  };
                  break;
                }
              case Ut.TABLE:
                {
                  const n = this.treeAdapter.getParentNode(t);
                  return n ? {
                    parent: n,
                    beforeElement: t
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
          const t = this._findFosterParentingLocation();
          t.beforeElement ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement) : this.treeAdapter.appendChild(t.parent, e);
        }
        _isSpecialElement(e, t) {
          const n = this.treeAdapter.getNamespaceURI(e);
          return pxl[n].has(t);
        }
        onCharacter(e) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            Avf(this, e);
            return;
          }
          switch (this.insertionMode) {
            case Cs.INITIAL:
              {
                mTn(this, e);
                break;
              }
            case Cs.BEFORE_HTML:
              {
                gTn(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
              {
                fTn(this, e);
                break;
              }
            case Cs.IN_HEAD:
              {
                vTn(this, e);
                break;
              }
            case Cs.IN_HEAD_NO_SCRIPT:
              {
                _Tn(this, e);
                break;
              }
            case Cs.AFTER_HEAD:
              {
                bTn(this, e);
                break;
              }
            case Cs.IN_BODY:
            case Cs.IN_CAPTION:
            case Cs.IN_CELL:
            case Cs.IN_TEMPLATE:
              {
                Wxl(this, e);
                break;
              }
            case Cs.TEXT:
            case Cs.IN_SELECT:
            case Cs.IN_SELECT_IN_TABLE:
              {
                this._insertCharacters(e);
                break;
              }
            case Cs.IN_TABLE:
            case Cs.IN_TABLE_BODY:
            case Cs.IN_ROW:
              {
                N0s(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                Xxl(this, e);
                break;
              }
            case Cs.IN_COLUMN_GROUP:
              {
                BDi(this, e);
                break;
              }
            case Cs.AFTER_BODY:
              {
                HDi(this, e);
                break;
              }
            case Cs.AFTER_AFTER_BODY:
              {
                WDi(this, e);
                break;
              }
            default:
          }
        }
        onNullCharacter(e) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            xvf(this, e);
            return;
          }
          switch (this.insertionMode) {
            case Cs.INITIAL:
              {
                mTn(this, e);
                break;
              }
            case Cs.BEFORE_HTML:
              {
                gTn(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
              {
                fTn(this, e);
                break;
              }
            case Cs.IN_HEAD:
              {
                vTn(this, e);
                break;
              }
            case Cs.IN_HEAD_NO_SCRIPT:
              {
                _Tn(this, e);
                break;
              }
            case Cs.AFTER_HEAD:
              {
                bTn(this, e);
                break;
              }
            case Cs.TEXT:
              {
                this._insertCharacters(e);
                break;
              }
            case Cs.IN_TABLE:
            case Cs.IN_TABLE_BODY:
            case Cs.IN_ROW:
              {
                N0s(this, e);
                break;
              }
            case Cs.IN_COLUMN_GROUP:
              {
                BDi(this, e);
                break;
              }
            case Cs.AFTER_BODY:
              {
                HDi(this, e);
                break;
              }
            case Cs.AFTER_AFTER_BODY:
              {
                WDi(this, e);
                break;
              }
            default:
          }
        }
        onComment(e) {
          if (this.skipNextNewLine = !1, this.currentNotInHTML) {
            P0s(this, e);
            return;
          }
          switch (this.insertionMode) {
            case Cs.INITIAL:
            case Cs.BEFORE_HTML:
            case Cs.BEFORE_HEAD:
            case Cs.IN_HEAD:
            case Cs.IN_HEAD_NO_SCRIPT:
            case Cs.AFTER_HEAD:
            case Cs.IN_BODY:
            case Cs.IN_TABLE:
            case Cs.IN_CAPTION:
            case Cs.IN_COLUMN_GROUP:
            case Cs.IN_TABLE_BODY:
            case Cs.IN_ROW:
            case Cs.IN_CELL:
            case Cs.IN_SELECT:
            case Cs.IN_SELECT_IN_TABLE:
            case Cs.IN_TEMPLATE:
            case Cs.IN_FRAMESET:
            case Cs.AFTER_FRAMESET:
              {
                P0s(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                kTn(this, e);
                break;
              }
            case Cs.AFTER_BODY:
              {
                off(this, e);
                break;
              }
            case Cs.AFTER_AFTER_BODY:
            case Cs.AFTER_AFTER_FRAMESET:
              {
                aff(this, e);
                break;
              }
            default:
          }
        }
        onDoctype(e) {
          switch (this.skipNextNewLine = !1, this.insertionMode) {
            case Cs.INITIAL:
              {
                cff(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
            case Cs.IN_HEAD:
            case Cs.IN_HEAD_NO_SCRIPT:
            case Cs.AFTER_HEAD:
              {
                this._err(e, ol.misplacedDoctype);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                kTn(this, e);
                break;
              }
            default:
          }
        }
        onStartTag(e) {
          this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, ol.nonVoidHtmlElementStartTagWithTrailingSolidus);
        }
        _processStartTag(e) {
          this.shouldProcessStartTagTokenInForeignContent(e) ? Rvf(this, e) : this._startTagOutsideForeignContent(e);
        }
        _startTagOutsideForeignContent(e) {
          switch (this.insertionMode) {
            case Cs.INITIAL:
              {
                mTn(this, e);
                break;
              }
            case Cs.BEFORE_HTML:
              {
                lff(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
              {
                dff(this, e);
                break;
              }
            case Cs.IN_HEAD:
              {
                V0e(this, e);
                break;
              }
            case Cs.IN_HEAD_NO_SCRIPT:
              {
                mff(this, e);
                break;
              }
            case Cs.AFTER_HEAD:
              {
                fff(this, e);
                break;
              }
            case Cs.IN_BODY:
              {
                dX(this, e);
                break;
              }
            case Cs.IN_TABLE:
              {
                tUt(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                kTn(this, e);
                break;
              }
            case Cs.IN_CAPTION:
              {
                hvf(this, e);
                break;
              }
            case Cs.IN_COLUMN_GROUP:
              {
                O0s(this, e);
                break;
              }
            case Cs.IN_TABLE_BODY:
              {
                UDi(this, e);
                break;
              }
            case Cs.IN_ROW:
              {
                $Di(this, e);
                break;
              }
            case Cs.IN_CELL:
              {
                gvf(this, e);
                break;
              }
            case Cs.IN_SELECT:
              {
                Qxl(this, e);
                break;
              }
            case Cs.IN_SELECT_IN_TABLE:
              {
                vvf(this, e);
                break;
              }
            case Cs.IN_TEMPLATE:
              {
                bvf(this, e);
                break;
              }
            case Cs.AFTER_BODY:
              {
                Svf(this, e);
                break;
              }
            case Cs.IN_FRAMESET:
              {
                kvf(this, e);
                break;
              }
            case Cs.AFTER_FRAMESET:
              {
                Cvf(this, e);
                break;
              }
            case Cs.AFTER_AFTER_BODY:
              {
                Evf(this, e);
                break;
              }
            case Cs.AFTER_AFTER_FRAMESET:
              {
                Ivf(this, e);
                break;
              }
            default:
          }
        }
        onEndTag(e) {
          this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? Mvf(this, e) : this._endTagOutsideForeignContent(e);
        }
        _endTagOutsideForeignContent(e) {
          switch (this.insertionMode) {
            case Cs.INITIAL:
              {
                mTn(this, e);
                break;
              }
            case Cs.BEFORE_HTML:
              {
                uff(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
              {
                hff(this, e);
                break;
              }
            case Cs.IN_HEAD:
              {
                pff(this, e);
                break;
              }
            case Cs.IN_HEAD_NO_SCRIPT:
              {
                gff(this, e);
                break;
              }
            case Cs.AFTER_HEAD:
              {
                vff(this, e);
                break;
              }
            case Cs.IN_BODY:
              {
                FDi(this, e);
                break;
              }
            case Cs.TEXT:
              {
                nvf(this, e);
                break;
              }
            case Cs.IN_TABLE:
              {
                yTn(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                kTn(this, e);
                break;
              }
            case Cs.IN_CAPTION:
              {
                pvf(this, e);
                break;
              }
            case Cs.IN_COLUMN_GROUP:
              {
                mvf(this, e);
                break;
              }
            case Cs.IN_TABLE_BODY:
              {
                F0s(this, e);
                break;
              }
            case Cs.IN_ROW:
              {
                Zxl(this, e);
                break;
              }
            case Cs.IN_CELL:
              {
                fvf(this, e);
                break;
              }
            case Cs.IN_SELECT:
              {
                Jxl(this, e);
                break;
              }
            case Cs.IN_SELECT_IN_TABLE:
              {
                _vf(this, e);
                break;
              }
            case Cs.IN_TEMPLATE:
              {
                yvf(this, e);
                break;
              }
            case Cs.AFTER_BODY:
              {
                tAl(this, e);
                break;
              }
            case Cs.IN_FRAMESET:
              {
                wvf(this, e);
                break;
              }
            case Cs.AFTER_FRAMESET:
              {
                Tvf(this, e);
                break;
              }
            case Cs.AFTER_AFTER_BODY:
              {
                WDi(this, e);
                break;
              }
            default:
          }
        }
        onEof(e) {
          switch (this.insertionMode) {
            case Cs.INITIAL:
              {
                mTn(this, e);
                break;
              }
            case Cs.BEFORE_HTML:
              {
                gTn(this, e);
                break;
              }
            case Cs.BEFORE_HEAD:
              {
                fTn(this, e);
                break;
              }
            case Cs.IN_HEAD:
              {
                vTn(this, e);
                break;
              }
            case Cs.IN_HEAD_NO_SCRIPT:
              {
                _Tn(this, e);
                break;
              }
            case Cs.AFTER_HEAD:
              {
                bTn(this, e);
                break;
              }
            case Cs.IN_BODY:
            case Cs.IN_TABLE:
            case Cs.IN_CAPTION:
            case Cs.IN_COLUMN_GROUP:
            case Cs.IN_TABLE_BODY:
            case Cs.IN_ROW:
            case Cs.IN_CELL:
            case Cs.IN_SELECT:
            case Cs.IN_SELECT_IN_TABLE:
              {
                Kxl(this, e);
                break;
              }
            case Cs.TEXT:
              {
                ivf(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                kTn(this, e);
                break;
              }
            case Cs.IN_TEMPLATE:
              {
                eAl(this, e);
                break;
              }
            case Cs.AFTER_BODY:
            case Cs.IN_FRAMESET:
            case Cs.AFTER_FRAMESET:
            case Cs.AFTER_AFTER_BODY:
            case Cs.AFTER_AFTER_FRAMESET:
              {
                L0s(this, e);
                break;
              }
            default:
          }
        }
        onWhitespaceCharacter(e) {
          if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === mr.LINE_FEED)) {
            if (e.chars.length === 1) return;
            e.chars = e.chars.substr(1);
          }
          if (this.tokenizer.inForeignNode) {
            this._insertCharacters(e);
            return;
          }
          switch (this.insertionMode) {
            case Cs.IN_HEAD:
            case Cs.IN_HEAD_NO_SCRIPT:
            case Cs.AFTER_HEAD:
            case Cs.TEXT:
            case Cs.IN_COLUMN_GROUP:
            case Cs.IN_SELECT:
            case Cs.IN_SELECT_IN_TABLE:
            case Cs.IN_FRAMESET:
            case Cs.AFTER_FRAMESET:
              {
                this._insertCharacters(e);
                break;
              }
            case Cs.IN_BODY:
            case Cs.IN_CAPTION:
            case Cs.IN_CELL:
            case Cs.IN_TEMPLATE:
            case Cs.AFTER_BODY:
            case Cs.AFTER_AFTER_BODY:
            case Cs.AFTER_AFTER_FRAMESET:
              {
                Hxl(this, e);
                break;
              }
            case Cs.IN_TABLE:
            case Cs.IN_TABLE_BODY:
            case Cs.IN_ROW:
              {
                N0s(this, e);
                break;
              }
            case Cs.IN_TABLE_TEXT:
              {
                Yxl(this, e);
                break;
              }
            default:
          }
        }
      }, H0s = new Set([Ut.CAPTION, Ut.COL, Ut.COLGROUP, Ut.TBODY, Ut.TD, Ut.TFOOT, Ut.TH, Ut.THEAD, Ut.TR]);
    }
  }),
  Dvf,
  Pvf = W({
    "escape.js"() {
      I(), Dvf = String.prototype.codePointAt == null ? (e, t) => (e.charCodeAt(t) & 64512) === 55296 ? (e.charCodeAt(t) - 55296) * 1024 + e.charCodeAt(t + 1) - 56320 + 65536 : e.charCodeAt(t) : (e, t) => e.codePointAt(t);
    }
  }),
  Lvf,
  Nvf = W({
    "index.js"() {
      I(), f4e(), Pvf(), E0s(), Lvf = new Set([fa.AREA, fa.BASE, fa.BASEFONT, fa.BGSOUND, fa.BR, fa.COL, fa.EMBED, fa.FRAME, fa.HR, fa.IMG, fa.INPUT, fa.KEYGEN, fa.LINK, fa.META, fa.PARAM, fa.SOURCE, fa.TRACK, fa.WBR]);
    }
  }),
  Ovf = W({
    "index.js"() {
      I(), aAl(), E0s(), Nvf(), MDi(), $xl(), f4e(), DDi(), y0s();
    }
  });
function cAl(e) {
  return t;
  function t(n) {
    const i = n && n.position && n.position[e] || {};
    if (typeof i.line == "number" && i.line > 0 && typeof i.column == "number" && i.column > 0) return {
      line: i.line,
      column: i.column,
      offset: typeof i.offset == "number" && i.offset > -1 ? i.offset : void 0
    };
  }
}
function lAl(e) {
  const t = q0e(e),
    n = wTn(e);
  if (t && n) return {
    start: t,
    end: n
  };
}
var wTn,
  q0e,
  CTn = W({
    "index.js"() {
      I(), wTn = cAl("end"), q0e = cAl("start");
    }
  });
function uAl(e, t) {
  const n = qvf(e),
    i = d0s("type", {
      handlers: {
        root: Fvf,
        element: Bvf,
        text: Uvf,
        comment: hAl,
        doctype: $vf,
        raw: Wvf
      },
      unknown: Gvf
    }),
    r = {
      parser: n ? new $0s(W0s) : $0s.getFragmentParser(void 0, W0s),
      handle(a) {
        i(a, r);
      },
      stitches: !1,
      options: t || {}
    };
  i(e, r), nUt(r, q0e());
  const s = n ? r.parser.document : r.parser.getFragment(),
    o = fgf(s, {
      file: r.options.file
    });
  return r.stitches && W0e(o, "comment", function (a, c, l) {
    const u = a;
    if (u.value.stitch && l && c !== void 0) {
      const h = l.children;
      return h[c] = u.value.stitch, c;
    }
  }), o.type === "root" && o.children.length === 1 && o.children[0].type === e.type ? o.children[0] : o;
}
function dAl(e, t) {
  let n = -1;
  if (e) for (; ++n < e.length;) t.handle(e[n]);
}
function Fvf(e, t) {
  dAl(e.children, t);
}
function Bvf(e, t) {
  jvf(e, t), dAl(e.children, t), Vvf(e, t);
}
function Uvf(e, t) {
  t.parser.tokenizer.state > 4 && (t.parser.tokenizer.state = 0);
  const n = {
    type: L0.CHARACTER,
    chars: e.value,
    location: TTn(e)
  };
  nUt(t, q0e(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken);
}
function $vf(e, t) {
  const n = {
    type: L0.DOCTYPE,
    name: "html",
    forceQuirks: !1,
    publicId: "",
    systemId: "",
    location: TTn(e)
  };
  nUt(t, q0e(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken);
}
function Hvf(e, t) {
  t.stitches = !0;
  const n = zvf(e);
  if ("children" in e && "children" in n) {
    const i = uAl({
      type: "root",
      children: e.children
    }, t.options);
    n.children = i.children;
  }
  hAl({
    type: "comment",
    value: {
      stitch: n
    }
  }, t);
}
function hAl(e, t) {
  const n = e.value,
    i = {
      type: L0.COMMENT,
      data: n,
      location: TTn(e)
    };
  nUt(t, q0e(e)), t.parser.currentToken = i, t.parser._processToken(t.parser.currentToken);
}