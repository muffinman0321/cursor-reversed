mRt,
  fRt,
  Lfe,
  ksr,
  xsr,
  hRt,
  gRt,
  Csr,
  Ssr,
  Esr,
  Asr,
  bRt,
  Tsr,
  T4i = Te({
    "open-element-stack.js"() {
      fP(), mRt = new Set([be.DD, be.DT, be.LI, be.OPTGROUP, be.OPTION, be.P, be.RB, be.RP, be.RT, be.RTC]), fRt = new Set([...mRt, be.CAPTION, be.COLGROUP, be.TBODY, be.TD, be.TFOOT, be.TH, be.THEAD, be.TR]), Lfe = new Set([be.APPLET, be.CAPTION, be.HTML, be.MARQUEE, be.OBJECT, be.TABLE, be.TD, be.TEMPLATE, be.TH]), ksr = new Set([...Lfe, be.OL, be.UL]), xsr = new Set([...Lfe, be.BUTTON]), hRt = new Set([be.ANNOTATION_XML, be.MI, be.MN, be.MO, be.MS, be.MTEXT]), gRt = new Set([be.DESC, be.FOREIGN_OBJECT, be.TITLE]), Csr = new Set([be.TR, be.TEMPLATE, be.HTML]), Ssr = new Set([be.TBODY, be.TFOOT, be.THEAD, be.TEMPLATE, be.HTML]), Esr = new Set([be.TABLE, be.TEMPLATE, be.HTML]), Asr = new Set([be.TD, be.TH]), bRt = class {
        get currentTmplContentOrNode() {
          return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
        }
        constructor(e, a, s) {
          this.treeAdapter = a, this.handler = s, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = be.UNKNOWN, this.current = e;
        }
        _indexOf(e) {
          return this.items.lastIndexOf(e, this.stackTop);
        }
        _isInTemplate() {
          return this.currentTagId === be.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === di.HTML;
        }
        _updateCurrentElement() {
          this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
        }
        push(e, a) {
          this.stackTop++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = a, this.currentTagId = a, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, a, !0);
        }
        pop() {
          const e = this.current;
          this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !0);
        }
        replace(e, a) {
          const s = this._indexOf(e);
          this.items[s] = a, s === this.stackTop && (this.current = a);
        }
        insertAfter(e, a, s) {
          const l = this._indexOf(e) + 1;
          this.items.splice(l, 0, a), this.tagIDs.splice(l, 0, s), this.stackTop++, l === this.stackTop && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, l === this.stackTop);
        }
        popUntilTagNamePopped(e) {
          let a = this.stackTop + 1;
          do a = this.tagIDs.lastIndexOf(e, a - 1); while (a > 0 && this.treeAdapter.getNamespaceURI(this.items[a]) !== di.HTML);
          this.shortenToLength(Math.max(a, 0));
        }
        shortenToLength(e) {
          for (; this.stackTop >= e;) {
            const a = this.current;
            this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(a, this.stackTop < e);
          }
        }
        popUntilElementPopped(e) {
          const a = this._indexOf(e);
          this.shortenToLength(Math.max(a, 0));
        }
        popUntilPopped(e, a) {
          const s = this._indexOfTagNames(e, a);
          this.shortenToLength(Math.max(s, 0));
        }
        popUntilNumberedHeaderPopped() {
          this.popUntilPopped(Pfe, di.HTML);
        }
        popUntilTableCellPopped() {
          this.popUntilPopped(Asr, di.HTML);
        }
        popAllUpToHtmlElement() {
          this.tmplCount = 0, this.shortenToLength(1);
        }
        _indexOfTagNames(e, a) {
          for (let s = this.stackTop; s >= 0; s--) if (e.has(this.tagIDs[s]) && this.treeAdapter.getNamespaceURI(this.items[s]) === a) return s;
          return -1;
        }
        clearBackTo(e, a) {
          const s = this._indexOfTagNames(e, a);
          this.shortenToLength(s + 1);
        }
        clearBackToTableContext() {
          this.clearBackTo(Esr, di.HTML);
        }
        clearBackToTableBodyContext() {
          this.clearBackTo(Ssr, di.HTML);
        }
        clearBackToTableRowContext() {
          this.clearBackTo(Csr, di.HTML);
        }
        remove(e) {
          const a = this._indexOf(e);
          a >= 0 && (a === this.stackTop ? this.pop() : (this.items.splice(a, 1), this.tagIDs.splice(a, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !1)));
        }
        tryPeekProperlyNestedBodyElement() {
          return this.stackTop >= 1 && this.tagIDs[1] === be.BODY ? this.items[1] : null;
        }
        contains(e) {
          return this._indexOf(e) > -1;
        }
        getCommonAncestor(e) {
          const a = this._indexOf(e) - 1;
          return a >= 0 ? this.items[a] : null;
        }
        isRootHtmlElementCurrent() {
          return this.stackTop === 0 && this.tagIDs[0] === be.HTML;
        }
        hasInDynamicScope(e, a) {
          for (let s = this.stackTop; s >= 0; s--) {
            const l = this.tagIDs[s];
            switch (this.treeAdapter.getNamespaceURI(this.items[s])) {
              case di.HTML:
                {
                  if (l === e) return !0;
                  if (a.has(l)) return !1;
                  break;
                }
              case di.SVG:
                {
                  if (gRt.has(l)) return !1;
                  break;
                }
              case di.MATHML:
                {
                  if (hRt.has(l)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInScope(e) {
          return this.hasInDynamicScope(e, Lfe);
        }
        hasInListItemScope(e) {
          return this.hasInDynamicScope(e, ksr);
        }
        hasInButtonScope(e) {
          return this.hasInDynamicScope(e, xsr);
        }
        hasNumberedHeaderInScope() {
          for (let e = this.stackTop; e >= 0; e--) {
            const a = this.tagIDs[e];
            switch (this.treeAdapter.getNamespaceURI(this.items[e])) {
              case di.HTML:
                {
                  if (Pfe.has(a)) return !0;
                  if (Lfe.has(a)) return !1;
                  break;
                }
              case di.SVG:
                {
                  if (gRt.has(a)) return !1;
                  break;
                }
              case di.MATHML:
                {
                  if (hRt.has(a)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInTableScope(e) {
          for (let a = this.stackTop; a >= 0; a--) if (this.treeAdapter.getNamespaceURI(this.items[a]) === di.HTML) switch (this.tagIDs[a]) {
            case e:
              return !0;
            case be.TABLE:
            case be.HTML:
              return !1;
          }
          return !0;
        }
        hasTableBodyContextInTableScope() {
          for (let e = this.stackTop; e >= 0; e--) if (this.treeAdapter.getNamespaceURI(this.items[e]) === di.HTML) switch (this.tagIDs[e]) {
            case be.TBODY:
            case be.THEAD:
            case be.TFOOT:
              return !0;
            case be.TABLE:
            case be.HTML:
              return !1;
          }
          return !0;
        }
        hasInSelectScope(e) {
          for (let a = this.stackTop; a >= 0; a--) if (this.treeAdapter.getNamespaceURI(this.items[a]) === di.HTML) switch (this.tagIDs[a]) {
            case e:
              return !0;
            case be.OPTION:
            case be.OPTGROUP:
              break;
            default:
              return !1;
          }
          return !0;
        }
        generateImpliedEndTags() {
          for (; this.currentTagId !== void 0 && mRt.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsThoroughly() {
          for (; this.currentTagId !== void 0 && fRt.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsWithExclusion(e) {
          for (; this.currentTagId !== void 0 && this.currentTagId !== e && fRt.has(this.currentTagId);) this.pop();
        }
      }, i(bRt, "OpenElementStack"), Tsr = bRt;
    }
  }),
  KNe,
  US,
  yRt,
  wRt,
  $sr,
  $4i = Te({
    "formatting-element-list.js"() {
      KNe = 3, (function (r) {
        r[r.Marker = 0] = "Marker", r[r.Element = 1] = "Element";
      })(US || (US = {})), yRt = {
        type: US.Marker
      }, wRt = class {
        constructor(e) {
          this.treeAdapter = e, this.entries = [], this.bookmark = null;
        }
        _getNoahArkConditionCandidates(e, a) {
          const s = [],
            l = a.length,
            u = this.treeAdapter.getTagName(e),
            p = this.treeAdapter.getNamespaceURI(e);
          for (let m = 0; m < this.entries.length; m++) {
            const b = this.entries[m];
            if (b.type === US.Marker) break;
            const {
              element: g
            } = b;
            if (this.treeAdapter.getTagName(g) === u && this.treeAdapter.getNamespaceURI(g) === p) {
              const _ = this.treeAdapter.getAttrList(g);
              _.length === l && s.push({
                idx: m,
                attrs: _
              });
            }
          }
          return s;
        }
        _ensureNoahArkCondition(e) {
          if (this.entries.length < KNe) return;
          const a = this.treeAdapter.getAttrList(e),
            s = this._getNoahArkConditionCandidates(e, a);
          if (s.length < KNe) return;
          const l = new Map(a.map(p => [p.name, p.value]));
          let u = 0;
          for (let p = 0; p < s.length; p++) {
            const m = s[p];
            m.attrs.every(b => l.get(b.name) === b.value) && (u += 1, u >= KNe && this.entries.splice(m.idx, 1));
          }
        }
        insertMarker() {
          this.entries.unshift(yRt);
        }
        pushElement(e, a) {
          this._ensureNoahArkCondition(e), this.entries.unshift({
            type: US.Element,
            element: e,
            token: a
          });
        }
        insertElementAfterBookmark(e, a) {
          const s = this.entries.indexOf(this.bookmark);
          this.entries.splice(s, 0, {
            type: US.Element,
            element: e,
            token: a
          });
        }
        removeEntry(e) {
          const a = this.entries.indexOf(e);
          a !== -1 && this.entries.splice(a, 1);
        }
        clearToLastMarker() {
          const e = this.entries.indexOf(yRt);
          e === -1 ? this.entries.length = 0 : this.entries.splice(0, e + 1);
        }
        getElementEntryInScopeWithTagName(e) {
          const a = this.entries.find(s => s.type === US.Marker || this.treeAdapter.getTagName(s.element) === e);
          return a && a.type === US.Element ? a : null;
        }
        getElementEntry(e) {
          return this.entries.find(a => a.type === US.Element && a.element === e);
        }
      }, i(wRt, "FormattingElementList"), $sr = wRt;
    }
  }),
  YT,
  _Rt = Te({
    "default.js"() {
      fP(), YT = {
        createDocument() {
          return {
            nodeName: "#document",
            mode: d3.NO_QUIRKS,
            childNodes: []
          };
        },
        createDocumentFragment() {
          return {
            nodeName: "#document-fragment",
            childNodes: []
          };
        },
        createElement(r, e, a) {
          return {
            nodeName: r,
            tagName: r,
            attrs: a,
            namespaceURI: e,
            childNodes: [],
            parentNode: null
          };
        },
        createCommentNode(r) {
          return {
            nodeName: "#comment",
            data: r,
            parentNode: null
          };
        },
        createTextNode(r) {
          return {
            nodeName: "#text",
            value: r,
            parentNode: null
          };
        },
        appendChild(r, e) {
          r.childNodes.push(e), e.parentNode = r;
        },
        insertBefore(r, e, a) {
          const s = r.childNodes.indexOf(a);
          r.childNodes.splice(s, 0, e), e.parentNode = r;
        },
        setTemplateContent(r, e) {
          r.content = e;
        },
        getTemplateContent(r) {
          return r.content;
        },
        setDocumentType(r, e, a, s) {
          const l = r.childNodes.find(u => u.nodeName === "#documentType");
          if (l) l.name = e, l.publicId = a, l.systemId = s;else {
            const u = {
              nodeName: "#documentType",
              name: e,
              publicId: a,
              systemId: s,
              parentNode: null
            };
            YT.appendChild(r, u);
          }
        },
        setDocumentMode(r, e) {
          r.mode = e;
        },
        getDocumentMode(r) {
          return r.mode;
        },
        detachNode(r) {
          if (r.parentNode) {
            const e = r.parentNode.childNodes.indexOf(r);
            r.parentNode.childNodes.splice(e, 1), r.parentNode = null;
          }
        },
        insertText(r, e) {
          if (r.childNodes.length > 0) {
            const a = r.childNodes[r.childNodes.length - 1];
            if (YT.isTextNode(a)) {
              a.value += e;
              return;
            }
          }
          YT.appendChild(r, YT.createTextNode(e));
        },
        insertTextBefore(r, e, a) {
          const s = r.childNodes[r.childNodes.indexOf(a) - 1];
          s && YT.isTextNode(s) ? s.value += e : YT.insertBefore(r, YT.createTextNode(e), a);
        },
        adoptAttributes(r, e) {
          const a = new Set(r.attrs.map(s => s.name));
          for (let s = 0; s < e.length; s++) a.has(e[s].name) || r.attrs.push(e[s]);
        },
        getFirstChild(r) {
          return r.childNodes[0];
        },
        getChildNodes(r) {
          return r.childNodes;
        },
        getParentNode(r) {
          return r.parentNode;
        },
        getAttrList(r) {
          return r.attrs;
        },
        getTagName(r) {
          return r.tagName;
        },
        getNamespaceURI(r) {
          return r.namespaceURI;
        },
        getTextNodeContent(r) {
          return r.value;
        },
        getCommentNodeContent(r) {
          return r.data;
        },
        getDocumentTypeNodeName(r) {
          return r.name;
        },
        getDocumentTypeNodePublicId(r) {
          return r.publicId;
        },
        getDocumentTypeNodeSystemId(r) {
          return r.systemId;
        },
        isTextNode(r) {
          return r.nodeName === "#text";
        },
        isCommentNode(r) {
          return r.nodeName === "#comment";
        },
        isDocumentTypeNode(r) {
          return r.nodeName === "#documentType";
        },
        isElementNode(r) {
          return Object.prototype.hasOwnProperty.call(r, "tagName");
        },
        setNodeSourceCodeLocation(r, e) {
          r.sourceCodeLocation = e;
        },
        getNodeSourceCodeLocation(r) {
          return r.sourceCodeLocation;
        },
        updateNodeSourceCodeLocation(r, e) {
          r.sourceCodeLocation = {
            ...r.sourceCodeLocation,
            ...e
          };
        }
      };
    }
  })