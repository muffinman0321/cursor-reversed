var xMh,
  AMh,
  RMh,
  Po,
  PMh,
  gpa,
  vpa,
  _pa,
  bpa,
  MMh = L({
    "index.js"() {
      E(), Zha(), GP1(), qP1(), rpa(), KP1(), dMh(), p6r(), Yha(), Qit(), m6r(), xMh = "hidden", AMh = 8, RMh = 3, (function (t) {
        t[t.INITIAL = 0] = "INITIAL", t[t.BEFORE_HTML = 1] = "BEFORE_HTML", t[t.BEFORE_HEAD = 2] = "BEFORE_HEAD", t[t.IN_HEAD = 3] = "IN_HEAD", t[t.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", t[t.AFTER_HEAD = 5] = "AFTER_HEAD", t[t.IN_BODY = 6] = "IN_BODY", t[t.TEXT = 7] = "TEXT", t[t.IN_TABLE = 8] = "IN_TABLE", t[t.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", t[t.IN_CAPTION = 10] = "IN_CAPTION", t[t.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", t[t.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", t[t.IN_ROW = 13] = "IN_ROW", t[t.IN_CELL = 14] = "IN_CELL", t[t.IN_SELECT = 15] = "IN_SELECT", t[t.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", t[t.IN_TEMPLATE = 17] = "IN_TEMPLATE", t[t.AFTER_BODY = 18] = "AFTER_BODY", t[t.IN_FRAMESET = 19] = "IN_FRAMESET", t[t.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", t[t.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", t[t.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
      })(Po || (Po = {})), PMh = {
        startLine: -1,
        startCol: -1,
        startOffset: -1,
        endLine: -1,
        endCol: -1,
        endOffset: -1
      }, gpa = new Set([rn.TABLE, rn.TBODY, rn.TFOOT, rn.THEAD, rn.TR]), vpa = {
        scriptingEnabled: !0,
        sourceCodeLocationInfo: !1,
        treeAdapter: Zit,
        onParseError: null
      }, _pa = class {
        constructor(t, e, n = null, i = null) {
          this.fragmentContext = n, this.scriptHandler = i, this.currentToken = null, this.stopped = !1, this.insertionMode = Po.INITIAL, this.originalInsertionMode = Po.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
            ...vpa,
            ...t
          }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = e ?? this.treeAdapter.createDocument(), this.tokenizer = new HPh(this.options, this), this.activeFormattingElements = new XPh(this.treeAdapter), this.fragmentContextID = n ? uSn(this.treeAdapter.getTagName(n)) : rn.UNKNOWN, this._setContextModes(n ?? this.document, this.fragmentContextID), this.openElements = new YPh(this.document, this.treeAdapter, this);
        }
        static parse(t, e) {
          const n = new this(e);
          return n.tokenizer.write(t, !0), n.document;
        }
        static getFragmentParser(t, e) {
          const n = {
            ...vpa,
            ...e
          };
          t ?? (t = n.treeAdapter.createElement(ql.TEMPLATE, op.HTML, []));
          const i = n.treeAdapter.createElement("documentmock", op.HTML, []),
            r = new this(n, i, t);
          return r.fragmentContextID === rn.TEMPLATE && r.tmplInsertionModeStack.unshift(Po.IN_TEMPLATE), r._initTokenizerForFragmentParsing(), r._insertFakeRootElement(), r._resetInsertionMode(), r._findFormInFragmentContext(), r;
        }
        getFragment() {
          const t = this.treeAdapter.getFirstChild(this.document),
            e = this.treeAdapter.createDocumentFragment();
          return this._adoptNodes(t, e), e;
        }
        _err(t, e, n) {
          var i;
          if (!this.onParseError) return;
          const r = (i = t.location) !== null && i !== void 0 ? i : PMh,
            s = {
              code: e,
              startLine: r.startLine,
              startCol: r.startCol,
              startOffset: r.startOffset,
              endLine: n ? r.startLine : r.endLine,
              endCol: n ? r.startCol : r.endCol,
              endOffset: n ? r.startOffset : r.endOffset
            };
          this.onParseError(s);
        }
        onItemPush(t, e, n) {
          var i, r;
          (r = (i = this.treeAdapter).onItemPush) === null || r === void 0 || r.call(i, t), n && this.openElements.stackTop > 0 && this._setContextModes(t, e);
        }
        onItemPop(t, e) {
          var n, i;
          if (this.options.sourceCodeLocationInfo && this._setEndLocation(t, this.currentToken), (i = (n = this.treeAdapter).onItemPop) === null || i === void 0 || i.call(n, t, this.openElements.current), e) {
            let r, s;
            this.openElements.stackTop === 0 && this.fragmentContext ? (r = this.fragmentContext, s = this.fragmentContextID) : {
              current: r,
              currentTagId: s
            } = this.openElements, this._setContextModes(r, s);
          }
        }
        _setContextModes(t, e) {
          const n = t === this.document || t && this.treeAdapter.getNamespaceURI(t) === op.HTML;
          this.currentNotInHTML = !n, this.tokenizer.inForeignNode = !n && t !== void 0 && e !== void 0 && !this._isIntegrationPoint(e, t);
        }
        _switchToTextParsing(t, e) {
          this._insertElement(t, op.HTML), this.tokenizer.state = e, this.originalInsertionMode = this.insertionMode, this.insertionMode = Po.TEXT;
        }
        switchToPlaintextParsing() {
          this.insertionMode = Po.TEXT, this.originalInsertionMode = Po.IN_BODY, this.tokenizer.state = Jj.PLAINTEXT;
        }
        _getAdjustedCurrentElement() {
          return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
        }
        _findFormInFragmentContext() {
          let t = this.fragmentContext;
          for (; t;) {
            if (this.treeAdapter.getTagName(t) === ql.FORM) {
              this.formElement = t;
              break;
            }
            t = this.treeAdapter.getParentNode(t);
          }
        }
        _initTokenizerForFragmentParsing() {
          if (!(!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== op.HTML)) switch (this.fragmentContextID) {
            case rn.TITLE:
            case rn.TEXTAREA:
              {
                this.tokenizer.state = Jj.RCDATA;
                break;
              }
            case rn.STYLE:
            case rn.XMP:
            case rn.IFRAME:
            case rn.NOEMBED:
            case rn.NOFRAMES:
            case rn.NOSCRIPT:
              {
                this.tokenizer.state = Jj.RAWTEXT;
                break;
              }
            case rn.SCRIPT:
              {
                this.tokenizer.state = Jj.SCRIPT_DATA;
                break;
              }
            case rn.PLAINTEXT:
              {
                this.tokenizer.state = Jj.PLAINTEXT;
                break;
              }
            default:
          }
        }
        _setDocumentType(t) {
          const e = t.name || "",
            n = t.publicId || "",
            i = t.systemId || "";
          if (this.treeAdapter.setDocumentType(this.document, e, n, i), t.location) {
            const s = this.treeAdapter.getChildNodes(this.document).find(o => this.treeAdapter.isDocumentTypeNode(o));
            s && this.treeAdapter.setNodeSourceCodeLocation(s, t.location);
          }
        }
        _attachElementToTree(t, e) {
          if (this.options.sourceCodeLocationInfo) {
            const n = e && {
              ...e,
              startTag: e
            };
            this.treeAdapter.setNodeSourceCodeLocation(t, n);
          }
          if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(t);else {
            const n = this.openElements.currentTmplContentOrNode;
            this.treeAdapter.appendChild(n ?? this.document, t);
          }
        }
        _appendElement(t, e) {
          const n = this.treeAdapter.createElement(t.tagName, e, t.attrs);
          this._attachElementToTree(n, t.location);
        }
        _insertElement(t, e) {
          const n = this.treeAdapter.createElement(t.tagName, e, t.attrs);
          this._attachElementToTree(n, t.location), this.openElements.push(n, t.tagID);
        }
        _insertFakeElement(t, e) {
          const n = this.treeAdapter.createElement(t, op.HTML, []);
          this._attachElementToTree(n, null), this.openElements.push(n, e);
        }
        _insertTemplate(t) {
          const e = this.treeAdapter.createElement(t.tagName, op.HTML, t.attrs),
            n = this.treeAdapter.createDocumentFragment();
          this.treeAdapter.setTemplateContent(e, n), this._attachElementToTree(e, t.location), this.openElements.push(e, t.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, null);
        }
        _insertFakeRootElement() {
          const t = this.treeAdapter.createElement(ql.HTML, op.HTML, []);
          this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(t, null), this.treeAdapter.appendChild(this.openElements.current, t), this.openElements.push(t, rn.HTML);
        }
        _appendCommentNode(t, e) {
          const n = this.treeAdapter.createCommentNode(t.data);
          this.treeAdapter.appendChild(e, n), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, t.location);
        }
        _insertCharacters(t) {
          let e, n;
          if (this._shouldFosterParentOnInsertion() ? ({
            parent: e,
            beforeElement: n
          } = this._findFosterParentingLocation(), n ? this.treeAdapter.insertTextBefore(e, t.chars, n) : this.treeAdapter.insertText(e, t.chars)) : (e = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(e, t.chars)), !t.location) return;
          const i = this.treeAdapter.getChildNodes(e),
            r = n ? i.lastIndexOf(n) : i.length,
            s = i[r - 1];
          if (this.treeAdapter.getNodeSourceCodeLocation(s)) {
            const {
              endLine: a,
              endCol: l,
              endOffset: c
            } = t.location;
            this.treeAdapter.updateNodeSourceCodeLocation(s, {
              endLine: a,
              endCol: l,
              endOffset: c
            });
          } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(s, t.location);
        }
        _adoptNodes(t, e) {
          for (let n = this.treeAdapter.getFirstChild(t); n; n = this.treeAdapter.getFirstChild(t)) this.treeAdapter.detachNode(n), this.treeAdapter.appendChild(e, n);
        }
        _setEndLocation(t, e) {
          if (this.treeAdapter.getNodeSourceCodeLocation(t) && e.location) {
            const n = e.location,
              i = this.treeAdapter.getTagName(t),
              r = e.type === qI.END_TAG && i === e.tagName ? {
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
            this.treeAdapter.updateNodeSourceCodeLocation(t, r);
          }
        }
        shouldProcessStartTagTokenInForeignContent(t) {
          if (!this.currentNotInHTML) return !1;
          let e, n;
          return this.openElements.stackTop === 0 && this.fragmentContext ? (e = this.fragmentContext, n = this.fragmentContextID) : {
            current: e,
            currentTagId: n
          } = this.openElements, t.tagID === rn.SVG && this.treeAdapter.getTagName(e) === ql.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(e) === op.MATHML ? !1 : this.tokenizer.inForeignNode || (t.tagID === rn.MGLYPH || t.tagID === rn.MALIGNMARK) && n !== void 0 && !this._isIntegrationPoint(n, e, op.HTML);
        }
        _processToken(t) {
          switch (t.type) {
            case qI.CHARACTER:
              {
                this.onCharacter(t);
                break;
              }
            case qI.NULL_CHARACTER:
              {
                this.onNullCharacter(t);
                break;
              }
            case qI.COMMENT:
              {
                this.onComment(t);
                break;
              }
            case qI.DOCTYPE:
              {
                this.onDoctype(t);
                break;
              }
            case qI.START_TAG:
              {
                this._processStartTag(t);
                break;
              }
            case qI.END_TAG:
              {
                this.onEndTag(t);
                break;
              }
            case qI.EOF:
              {
                this.onEof(t);
                break;
              }
            case qI.WHITESPACE_CHARACTER:
              {
                this.onWhitespaceCharacter(t);
                break;
              }
          }
        }
        _isIntegrationPoint(t, e, n) {
          const i = this.treeAdapter.getNamespaceURI(e),
            r = this.treeAdapter.getAttrList(e);
          return JP1(t, i, r, n);
        }
        _reconstructActiveFormattingElements() {
          const t = this.activeFormattingElements.entries.length;
          if (t) {
            const e = this.activeFormattingElements.entries.findIndex(i => i.type === CWe.Marker || this.openElements.contains(i.element)),
              n = e === -1 ? t - 1 : e - 1;
            for (let i = n; i >= 0; i--) {
              const r = this.activeFormattingElements.entries[i];
              this._insertElement(r.token, this.treeAdapter.getNamespaceURI(r.element)), r.element = this.openElements.current;
            }
          }
        }
        _closeTableCell() {
          this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = Po.IN_ROW;
        }
        _closePElement() {
          this.openElements.generateImpliedEndTagsWithExclusion(rn.P), this.openElements.popUntilTagNamePopped(rn.P);
        }
        _resetInsertionMode() {
          for (let t = this.openElements.stackTop; t >= 0; t--) switch (t === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[t]) {
            case rn.TR:
              {
                this.insertionMode = Po.IN_ROW;
                return;
              }
            case rn.TBODY:
            case rn.THEAD:
            case rn.TFOOT:
              {
                this.insertionMode = Po.IN_TABLE_BODY;
                return;
              }
            case rn.CAPTION:
              {
                this.insertionMode = Po.IN_CAPTION;
                return;
              }
            case rn.COLGROUP:
              {
                this.insertionMode = Po.IN_COLUMN_GROUP;
                return;
              }
            case rn.TABLE:
              {
                this.insertionMode = Po.IN_TABLE;
                return;
              }
            case rn.BODY:
              {
                this.insertionMode = Po.IN_BODY;
                return;
              }
            case rn.FRAMESET:
              {
                this.insertionMode = Po.IN_FRAMESET;
                return;
              }
            case rn.SELECT:
              {
                this._resetInsertionModeForSelect(t);
                return;
              }
            case rn.TEMPLATE:
              {
                this.insertionMode = this.tmplInsertionModeStack[0];
                return;
              }
            case rn.HTML:
              {
                this.insertionMode = this.headElement ? Po.AFTER_HEAD : Po.BEFORE_HEAD;
                return;
              }
            case rn.TD:
            case rn.TH:
              {
                if (t > 0) {
                  this.insertionMode = Po.IN_CELL;
                  return;
                }
                break;
              }
            case rn.HEAD:
              {
                if (t > 0) {
                  this.insertionMode = Po.IN_HEAD;
                  return;
                }
                break;
              }
          }
          this.insertionMode = Po.IN_BODY;
        }
        _resetInsertionModeForSelect(t) {
          if (t > 0) for (let e = t - 1; e > 0; e--) {
            const n = this.openElements.tagIDs[e];
            if (n === rn.TEMPLATE) break;
            if (n === rn.TABLE) {
              this.insertionMode = Po.IN_SELECT_IN_TABLE;
              return;
            }
          }
          this.insertionMode = Po.IN_SELECT;
        }
        _isElementCausesFosterParenting(t) {
          return gpa.has(t);
        }
        _shouldFosterParentOnInsertion() {
          return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
        }
        _findFosterParentingLocation() {
          for (let t = this.openElements.stackTop; t >= 0; t--) {
            const e = this.openElements.items[t];
            switch (this.openElements.tagIDs[t]) {
              case rn.TEMPLATE:
                {
                  if (this.treeAdapter.getNamespaceURI(e) === op.HTML) return {
                    parent: this.treeAdapter.getTemplateContent(e),
                    beforeElement: null
                  };
                  break;
                }
              case rn.TABLE:
                {
                  const n = this.treeAdapter.getParentNode(e);
                  return n ? {
                    parent: n,
                    beforeElement: e
                  } : {
                    parent: this.openElements.items[t - 1],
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
        _fosterParentElement(t) {
          const e = this._findFosterParentingLocation();
          e.beforeElement ? this.treeAdapter.insertBefore(e.parent, t, e.beforeElement) : this.treeAdapter.appendChild(e.parent, t);
        }
        _isSpecialElement(t, e) {
          const n = this.treeAdapter.getNamespaceURI(t);
          return BPh[n].has(e);
        }
        onCharacter(t) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            AD1(this, t);
            return;
          }
          switch (this.insertionMode) {
            case Po.INITIAL:
              {
                emi(this, t);
                break;
              }
            case Po.BEFORE_HTML:
              {
                tmi(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
              {
                nmi(this, t);
                break;
              }
            case Po.IN_HEAD:
              {
                imi(this, t);
                break;
              }
            case Po.IN_HEAD_NO_SCRIPT:
              {
                rmi(this, t);
                break;
              }
            case Po.AFTER_HEAD:
              {
                smi(this, t);
                break;
              }
            case Po.IN_BODY:
            case Po.IN_CAPTION:
            case Po.IN_CELL:
            case Po.IN_TEMPLATE:
              {
                pMh(this, t);
                break;
              }
            case Po.TEXT:
            case Po.IN_SELECT:
            case Po.IN_SELECT_IN_TABLE:
              {
                this._insertCharacters(t);
                break;
              }
            case Po.IN_TABLE:
            case Po.IN_TABLE_BODY:
            case Po.IN_ROW:
              {
                ppa(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                SMh(this, t);
                break;
              }
            case Po.IN_COLUMN_GROUP:
              {
                y6r(this, t);
                break;
              }
            case Po.AFTER_BODY:
              {
                w6r(this, t);
                break;
              }
            case Po.AFTER_AFTER_BODY:
              {
                C6r(this, t);
                break;
              }
            default:
          }
        }
        onNullCharacter(t) {
          if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
            xD1(this, t);
            return;
          }
          switch (this.insertionMode) {
            case Po.INITIAL:
              {
                emi(this, t);
                break;
              }
            case Po.BEFORE_HTML:
              {
                tmi(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
              {
                nmi(this, t);
                break;
              }
            case Po.IN_HEAD:
              {
                imi(this, t);
                break;
              }
            case Po.IN_HEAD_NO_SCRIPT:
              {
                rmi(this, t);
                break;
              }
            case Po.AFTER_HEAD:
              {
                smi(this, t);
                break;
              }
            case Po.TEXT:
              {
                this._insertCharacters(t);
                break;
              }
            case Po.IN_TABLE:
            case Po.IN_TABLE_BODY:
            case Po.IN_ROW:
              {
                ppa(this, t);
                break;
              }
            case Po.IN_COLUMN_GROUP:
              {
                y6r(this, t);
                break;
              }
            case Po.AFTER_BODY:
              {
                w6r(this, t);
                break;
              }
            case Po.AFTER_AFTER_BODY:
              {
                C6r(this, t);
                break;
              }
            default:
          }
        }
        onComment(t) {
          if (this.skipNextNewLine = !1, this.currentNotInHTML) {
            dpa(this, t);
            return;
          }
          switch (this.insertionMode) {
            case Po.INITIAL:
            case Po.BEFORE_HTML:
            case Po.BEFORE_HEAD:
            case Po.IN_HEAD:
            case Po.IN_HEAD_NO_SCRIPT:
            case Po.AFTER_HEAD:
            case Po.IN_BODY:
            case Po.IN_TABLE:
            case Po.IN_CAPTION:
            case Po.IN_COLUMN_GROUP:
            case Po.IN_TABLE_BODY:
            case Po.IN_ROW:
            case Po.IN_CELL:
            case Po.IN_SELECT:
            case Po.IN_SELECT_IN_TABLE:
            case Po.IN_TEMPLATE:
            case Po.IN_FRAMESET:
            case Po.AFTER_FRAMESET:
              {
                dpa(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                lmi(this, t);
                break;
              }
            case Po.AFTER_BODY:
              {
                oM1(this, t);
                break;
              }
            case Po.AFTER_AFTER_BODY:
            case Po.AFTER_AFTER_FRAMESET:
              {
                aM1(this, t);
                break;
              }
            default:
          }
        }
        onDoctype(t) {
          switch (this.skipNextNewLine = !1, this.insertionMode) {
            case Po.INITIAL:
              {
                lM1(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
            case Po.IN_HEAD:
            case Po.IN_HEAD_NO_SCRIPT:
            case Po.AFTER_HEAD:
              {
                this._err(t, mu.misplacedDoctype);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                lmi(this, t);
                break;
              }
            default:
          }
        }
        onStartTag(t) {
          this.skipNextNewLine = !1, this.currentToken = t, this._processStartTag(t), t.selfClosing && !t.ackSelfClosing && this._err(t, mu.nonVoidHtmlElementStartTagWithTrailingSolidus);
        }
        _processStartTag(t) {
          this.shouldProcessStartTagTokenInForeignContent(t) ? RD1(this, t) : this._startTagOutsideForeignContent(t);
        }
        _startTagOutsideForeignContent(t) {
          switch (this.insertionMode) {
            case Po.INITIAL:
              {
                emi(this, t);
                break;
              }
            case Po.BEFORE_HTML:
              {
                cM1(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
              {
                dM1(this, t);
                break;
              }
            case Po.IN_HEAD:
              {
                h5e(this, t);
                break;
              }
            case Po.IN_HEAD_NO_SCRIPT:
              {
                mM1(this, t);
                break;
              }
            case Po.AFTER_HEAD:
              {
                gM1(this, t);
                break;
              }
            case Po.IN_BODY:
              {
                qoe(this, t);
                break;
              }
            case Po.IN_TABLE:
              {
                dSn(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                lmi(this, t);
                break;
              }
            case Po.IN_CAPTION:
              {
                hD1(this, t);
                break;
              }
            case Po.IN_COLUMN_GROUP:
              {
                mpa(this, t);
                break;
              }
            case Po.IN_TABLE_BODY:
              {
                S6r(this, t);
                break;
              }
            case Po.IN_ROW:
              {
                k6r(this, t);
                break;
              }
            case Po.IN_CELL:
              {
                fD1(this, t);
                break;
              }
            case Po.IN_SELECT:
              {
                wMh(this, t);
                break;
              }
            case Po.IN_SELECT_IN_TABLE:
              {
                vD1(this, t);
                break;
              }
            case Po.IN_TEMPLATE:
              {
                bD1(this, t);
                break;
              }
            case Po.AFTER_BODY:
              {
                SD1(this, t);
                break;
              }
            case Po.IN_FRAMESET:
              {
                kD1(this, t);
                break;
              }
            case Po.AFTER_FRAMESET:
              {
                CD1(this, t);
                break;
              }
            case Po.AFTER_AFTER_BODY:
              {
                ED1(this, t);
                break;
              }
            case Po.AFTER_AFTER_FRAMESET:
              {
                ID1(this, t);
                break;
              }
            default:
          }
        }
        onEndTag(t) {
          this.skipNextNewLine = !1, this.currentToken = t, this.currentNotInHTML ? PD1(this, t) : this._endTagOutsideForeignContent(t);
        }
        _endTagOutsideForeignContent(t) {
          switch (this.insertionMode) {
            case Po.INITIAL:
              {
                emi(this, t);
                break;
              }
            case Po.BEFORE_HTML:
              {
                uM1(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
              {
                hM1(this, t);
                break;
              }
            case Po.IN_HEAD:
              {
                pM1(this, t);
                break;
              }
            case Po.IN_HEAD_NO_SCRIPT:
              {
                fM1(this, t);
                break;
              }
            case Po.AFTER_HEAD:
              {
                vM1(this, t);
                break;
              }
            case Po.IN_BODY:
              {
                b6r(this, t);
                break;
              }
            case Po.TEXT:
              {
                nD1(this, t);
                break;
              }
            case Po.IN_TABLE:
              {
                omi(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                lmi(this, t);
                break;
              }
            case Po.IN_CAPTION:
              {
                pD1(this, t);
                break;
              }
            case Po.IN_COLUMN_GROUP:
              {
                mD1(this, t);
                break;
              }
            case Po.IN_TABLE_BODY:
              {
                fpa(this, t);
                break;
              }
            case Po.IN_ROW:
              {
                kMh(this, t);
                break;
              }
            case Po.IN_CELL:
              {
                gD1(this, t);
                break;
              }
            case Po.IN_SELECT:
              {
                CMh(this, t);
                break;
              }
            case Po.IN_SELECT_IN_TABLE:
              {
                _D1(this, t);
                break;
              }
            case Po.IN_TEMPLATE:
              {
                yD1(this, t);
                break;
              }
            case Po.AFTER_BODY:
              {
                EMh(this, t);
                break;
              }
            case Po.IN_FRAMESET:
              {
                wD1(this, t);
                break;
              }
            case Po.AFTER_FRAMESET:
              {
                TD1(this, t);
                break;
              }
            case Po.AFTER_AFTER_BODY:
              {
                C6r(this, t);
                break;
              }
            default:
          }
        }
        onEof(t) {
          switch (this.insertionMode) {
            case Po.INITIAL:
              {
                emi(this, t);
                break;
              }
            case Po.BEFORE_HTML:
              {
                tmi(this, t);
                break;
              }
            case Po.BEFORE_HEAD:
              {
                nmi(this, t);
                break;
              }
            case Po.IN_HEAD:
              {
                imi(this, t);
                break;
              }
            case Po.IN_HEAD_NO_SCRIPT:
              {
                rmi(this, t);
                break;
              }
            case Po.AFTER_HEAD:
              {
                smi(this, t);
                break;
              }
            case Po.IN_BODY:
            case Po.IN_TABLE:
            case Po.IN_CAPTION:
            case Po.IN_COLUMN_GROUP:
            case Po.IN_TABLE_BODY:
            case Po.IN_ROW:
            case Po.IN_CELL:
            case Po.IN_SELECT:
            case Po.IN_SELECT_IN_TABLE:
              {
                bMh(this, t);
                break;
              }
            case Po.TEXT:
              {
                iD1(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                lmi(this, t);
                break;
              }
            case Po.IN_TEMPLATE:
              {
                TMh(this, t);
                break;
              }
            case Po.AFTER_BODY:
            case Po.IN_FRAMESET:
            case Po.AFTER_FRAMESET:
            case Po.AFTER_AFTER_BODY:
            case Po.AFTER_AFTER_FRAMESET:
              {
                hpa(this, t);
                break;
              }
            default:
          }
        }
        onWhitespaceCharacter(t) {
          if (this.skipNextNewLine && (this.skipNextNewLine = !1, t.chars.charCodeAt(0) === ks.LINE_FEED)) {
            if (t.chars.length === 1) return;
            t.chars = t.chars.substr(1);
          }
          if (this.tokenizer.inForeignNode) {
            this._insertCharacters(t);
            return;
          }
          switch (this.insertionMode) {
            case Po.IN_HEAD:
            case Po.IN_HEAD_NO_SCRIPT:
            case Po.AFTER_HEAD:
            case Po.TEXT:
            case Po.IN_COLUMN_GROUP:
            case Po.IN_SELECT:
            case Po.IN_SELECT_IN_TABLE:
            case Po.IN_FRAMESET:
            case Po.AFTER_FRAMESET:
              {
                this._insertCharacters(t);
                break;
              }
            case Po.IN_BODY:
            case Po.IN_CAPTION:
            case Po.IN_CELL:
            case Po.IN_TEMPLATE:
            case Po.AFTER_BODY:
            case Po.AFTER_AFTER_BODY:
            case Po.AFTER_AFTER_FRAMESET:
              {
                hMh(this, t);
                break;
              }
            case Po.IN_TABLE:
            case Po.IN_TABLE_BODY:
            case Po.IN_ROW:
              {
                ppa(this, t);
                break;
              }
            case Po.IN_TABLE_TEXT:
              {
                yMh(this, t);
                break;
              }
            default:
          }
        }
      }, bpa = new Set([rn.CAPTION, rn.COL, rn.COLGROUP, rn.TBODY, rn.TD, rn.TFOOT, rn.TH, rn.THEAD, rn.TR]);
    }
  }),
  MD1,
  DD1 = L({
    "escape.js"() {
      E(), MD1 = String.prototype.codePointAt == null ? (t, e) => (t.charCodeAt(e) & 64512) === 55296 ? (t.charCodeAt(e) - 55296) * 1024 + t.charCodeAt(e + 1) - 56320 + 65536 : t.charCodeAt(e) : (t, e) => t.codePointAt(e);
    }
  }),
  ND1,
  LD1 = L({
    "index.js"() {
      E(), Qit(), DD1(), rpa(), ND1 = new Set([ql.AREA, ql.BASE, ql.BASEFONT, ql.BGSOUND, ql.BR, ql.COL, ql.EMBED, ql.FRAME, ql.HR, ql.IMG, ql.INPUT, ql.KEYGEN, ql.LINK, ql.META, ql.PARAM, ql.SOURCE, ql.TRACK, ql.WBR]);
    }
  }),
  OD1 = L({
    "index.js"() {
      E(), MMh(), rpa(), LD1(), p6r(), dMh(), Qit(), m6r(), Zha();
    }
  });
function DMh(t) {
  return e;
  function e(n) {
    const i = n && n.position && n.position[t] || {};
    if (typeof i.line == "number" && i.line > 0 && typeof i.column == "number" && i.column > 0) return {
      line: i.line,
      column: i.column,
      offset: typeof i.offset == "number" && i.offset > -1 ? i.offset : void 0
    };
  }
}
function NMh(t) {
  const e = p5e(t),
    n = cmi(t);
  if (e && n) return {
    start: e,
    end: n
  };
}
var cmi,
  p5e,
  umi = L({
    "index.js"() {
      E(), cmi = DMh("end"), p5e = DMh("start");
    }
  });
function LMh(t, e) {
  const n = zD1(t),
    i = Wha("type", {
      handlers: {
        root: FD1,
        element: BD1,
        text: UD1,
        comment: FMh,
        doctype: jD1,
        raw: HD1
      },
      unknown: WD1
    }),
    r = {
      parser: n ? new _pa(ypa) : _pa.getFragmentParser(void 0, ypa),
      handle(a) {
        i(a, r);
      },
      stitches: !1,
      options: e || {}
    };
  i(t, r), hSn(r, p5e());
  const s = n ? r.parser.document : r.parser.getFragment(),
    o = gP1(s, {
      file: r.options.file
    });
  return r.stitches && c5e(o, "comment", function (a, l, c) {
    const u = a;
    if (u.value.stitch && c && l !== void 0) {
      const d = c.children;
      return d[l] = u.value.stitch, l;
    }
  }), o.type === "root" && o.children.length === 1 && o.children[0].type === t.type ? o.children[0] : o;
}
function OMh(t, e) {
  let n = -1;
  if (t) for (; ++n < t.length;) e.handle(t[n]);
}
function FD1(t, e) {
  OMh(t.children, e);
}
function BD1(t, e) {
  GD1(t, e), OMh(t.children, e), qD1(t, e);
}
function UD1(t, e) {
  e.parser.tokenizer.state > 4 && (e.parser.tokenizer.state = 0);
  const n = {
    type: qI.CHARACTER,
    chars: t.value,
    location: dmi(t)
  };
  hSn(e, p5e(t)), e.parser.currentToken = n, e.parser._processToken(e.parser.currentToken);
}
function jD1(t, e) {
  const n = {
    type: qI.DOCTYPE,
    name: "html",
    forceQuirks: !1,
    publicId: "",
    systemId: "",
    location: dmi(t)
  };
  hSn(e, p5e(t)), e.parser.currentToken = n, e.parser._processToken(e.parser.currentToken);
}
function $D1(t, e) {
  e.stitches = !0;
  const n = VD1(t);
  if ("children" in t && "children" in n) {
    const i = LMh({
      type: "root",
      children: t.children
    }, e.options);
    n.children = i.children;
  }
  FMh({
    type: "comment",
    value: {
      stitch: n
    }
  }, e);
}
function FMh(t, e) {
  const n = t.value,
    i = {
      type: qI.COMMENT,
      data: n,
      location: dmi(t)
    };
  hSn(e, p5e(t)), e.parser.currentToken = i, e.parser._processToken(e.parser.currentToken);
}