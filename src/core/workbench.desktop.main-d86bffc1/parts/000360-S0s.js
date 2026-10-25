S0s,
  k0s,
  pTn,
  _xl,
  bxl,
  w0s,
  C0s,
  yxl,
  Sxl,
  kxl,
  wxl,
  Cxl,
  jgf = W({
    "open-element-stack.js"() {
      I(), f4e(), S0s = new Set([Ut.DD, Ut.DT, Ut.LI, Ut.OPTGROUP, Ut.OPTION, Ut.P, Ut.RB, Ut.RP, Ut.RT, Ut.RTC]), k0s = new Set([...S0s, Ut.CAPTION, Ut.COLGROUP, Ut.TBODY, Ut.TD, Ut.TFOOT, Ut.TH, Ut.THEAD, Ut.TR]), pTn = new Set([Ut.APPLET, Ut.CAPTION, Ut.HTML, Ut.MARQUEE, Ut.OBJECT, Ut.TABLE, Ut.TD, Ut.TEMPLATE, Ut.TH]), _xl = new Set([...pTn, Ut.OL, Ut.UL]), bxl = new Set([...pTn, Ut.BUTTON]), w0s = new Set([Ut.ANNOTATION_XML, Ut.MI, Ut.MN, Ut.MO, Ut.MS, Ut.MTEXT]), C0s = new Set([Ut.DESC, Ut.FOREIGN_OBJECT, Ut.TITLE]), yxl = new Set([Ut.TR, Ut.TEMPLATE, Ut.HTML]), Sxl = new Set([Ut.TBODY, Ut.TFOOT, Ut.THEAD, Ut.TEMPLATE, Ut.HTML]), kxl = new Set([Ut.TABLE, Ut.TEMPLATE, Ut.HTML]), wxl = new Set([Ut.TD, Ut.TH]), Cxl = class {
        get currentTmplContentOrNode() {
          return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
        }
        constructor(e, t, n) {
          this.treeAdapter = t, this.handler = n, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = Ut.UNKNOWN, this.current = e;
        }
        _indexOf(e) {
          return this.items.lastIndexOf(e, this.stackTop);
        }
        _isInTemplate() {
          return this.currentTagId === Ut.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === Td.HTML;
        }
        _updateCurrentElement() {
          this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
        }
        push(e, t) {
          this.stackTop++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = t, this.currentTagId = t, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, t, !0);
        }
        pop() {
          const e = this.current;
          this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !0);
        }
        replace(e, t) {
          const n = this._indexOf(e);
          this.items[n] = t, n === this.stackTop && (this.current = t);
        }
        insertAfter(e, t, n) {
          const i = this._indexOf(e) + 1;
          this.items.splice(i, 0, t), this.tagIDs.splice(i, 0, n), this.stackTop++, i === this.stackTop && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, i === this.stackTop);
        }
        popUntilTagNamePopped(e) {
          let t = this.stackTop + 1;
          do t = this.tagIDs.lastIndexOf(e, t - 1); while (t > 0 && this.treeAdapter.getNamespaceURI(this.items[t]) !== Td.HTML);
          this.shortenToLength(Math.max(t, 0));
        }
        shortenToLength(e) {
          for (; this.stackTop >= e;) {
            const t = this.current;
            this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, this.stackTop < e);
          }
        }
        popUntilElementPopped(e) {
          const t = this._indexOf(e);
          this.shortenToLength(Math.max(t, 0));
        }
        popUntilPopped(e, t) {
          const n = this._indexOfTagNames(e, t);
          this.shortenToLength(Math.max(n, 0));
        }
        popUntilNumberedHeaderPopped() {
          this.popUntilPopped(PDi, Td.HTML);
        }
        popUntilTableCellPopped() {
          this.popUntilPopped(wxl, Td.HTML);
        }
        popAllUpToHtmlElement() {
          this.tmplCount = 0, this.shortenToLength(1);
        }
        _indexOfTagNames(e, t) {
          for (let n = this.stackTop; n >= 0; n--) if (e.has(this.tagIDs[n]) && this.treeAdapter.getNamespaceURI(this.items[n]) === t) return n;
          return -1;
        }
        clearBackTo(e, t) {
          const n = this._indexOfTagNames(e, t);
          this.shortenToLength(n + 1);
        }
        clearBackToTableContext() {
          this.clearBackTo(kxl, Td.HTML);
        }
        clearBackToTableBodyContext() {
          this.clearBackTo(Sxl, Td.HTML);
        }
        clearBackToTableRowContext() {
          this.clearBackTo(yxl, Td.HTML);
        }
        remove(e) {
          const t = this._indexOf(e);
          t >= 0 && (t === this.stackTop ? this.pop() : (this.items.splice(t, 1), this.tagIDs.splice(t, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !1)));
        }
        tryPeekProperlyNestedBodyElement() {
          return this.stackTop >= 1 && this.tagIDs[1] === Ut.BODY ? this.items[1] : null;
        }
        contains(e) {
          return this._indexOf(e) > -1;
        }
        getCommonAncestor(e) {
          const t = this._indexOf(e) - 1;
          return t >= 0 ? this.items[t] : null;
        }
        isRootHtmlElementCurrent() {
          return this.stackTop === 0 && this.tagIDs[0] === Ut.HTML;
        }
        hasInDynamicScope(e, t) {
          for (let n = this.stackTop; n >= 0; n--) {
            const i = this.tagIDs[n];
            switch (this.treeAdapter.getNamespaceURI(this.items[n])) {
              case Td.HTML:
                {
                  if (i === e) return !0;
                  if (t.has(i)) return !1;
                  break;
                }
              case Td.SVG:
                {
                  if (C0s.has(i)) return !1;
                  break;
                }
              case Td.MATHML:
                {
                  if (w0s.has(i)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInScope(e) {
          return this.hasInDynamicScope(e, pTn);
        }
        hasInListItemScope(e) {
          return this.hasInDynamicScope(e, _xl);
        }
        hasInButtonScope(e) {
          return this.hasInDynamicScope(e, bxl);
        }
        hasNumberedHeaderInScope() {
          for (let e = this.stackTop; e >= 0; e--) {
            const t = this.tagIDs[e];
            switch (this.treeAdapter.getNamespaceURI(this.items[e])) {
              case Td.HTML:
                {
                  if (PDi.has(t)) return !0;
                  if (pTn.has(t)) return !1;
                  break;
                }
              case Td.SVG:
                {
                  if (C0s.has(t)) return !1;
                  break;
                }
              case Td.MATHML:
                {
                  if (w0s.has(t)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInTableScope(e) {
          for (let t = this.stackTop; t >= 0; t--) if (this.treeAdapter.getNamespaceURI(this.items[t]) === Td.HTML) switch (this.tagIDs[t]) {
            case e:
              return !0;
            case Ut.TABLE:
            case Ut.HTML:
              return !1;
          }
          return !0;
        }
        hasTableBodyContextInTableScope() {
          for (let e = this.stackTop; e >= 0; e--) if (this.treeAdapter.getNamespaceURI(this.items[e]) === Td.HTML) switch (this.tagIDs[e]) {
            case Ut.TBODY:
            case Ut.THEAD:
            case Ut.TFOOT:
              return !0;
            case Ut.TABLE:
            case Ut.HTML:
              return !1;
          }
          return !0;
        }
        hasInSelectScope(e) {
          for (let t = this.stackTop; t >= 0; t--) if (this.treeAdapter.getNamespaceURI(this.items[t]) === Td.HTML) switch (this.tagIDs[t]) {
            case e:
              return !0;
            case Ut.OPTION:
            case Ut.OPTGROUP:
              break;
            default:
              return !1;
          }
          return !0;
        }
        generateImpliedEndTags() {
          for (; this.currentTagId !== void 0 && S0s.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsThoroughly() {
          for (; this.currentTagId !== void 0 && k0s.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsWithExclusion(e) {
          for (; this.currentTagId !== void 0 && this.currentTagId !== e && k0s.has(this.currentTagId);) this.pop();
        }
      };
    }
  }),
  NDi,
  BDe,
  T0s,
  Txl,
  Vgf = W({
    "formatting-element-list.js"() {
      I(), NDi = 3, (function (e) {
        e[e.Marker = 0] = "Marker", e[e.Element = 1] = "Element";
      })(BDe || (BDe = {})), T0s = {
        type: BDe.Marker
      }, Txl = class {
        constructor(e) {
          this.treeAdapter = e, this.entries = [], this.bookmark = null;
        }
        _getNoahArkConditionCandidates(e, t) {
          const n = [],
            i = t.length,
            r = this.treeAdapter.getTagName(e),
            s = this.treeAdapter.getNamespaceURI(e);
          for (let o = 0; o < this.entries.length; o++) {
            const a = this.entries[o];
            if (a.type === BDe.Marker) break;
            const {
              element: c
            } = a;
            if (this.treeAdapter.getTagName(c) === r && this.treeAdapter.getNamespaceURI(c) === s) {
              const l = this.treeAdapter.getAttrList(c);
              l.length === i && n.push({
                idx: o,
                attrs: l
              });
            }
          }
          return n;
        }
        _ensureNoahArkCondition(e) {
          if (this.entries.length < NDi) return;
          const t = this.treeAdapter.getAttrList(e),
            n = this._getNoahArkConditionCandidates(e, t);
          if (n.length < NDi) return;
          const i = new Map(t.map(s => [s.name, s.value]));
          let r = 0;
          for (let s = 0; s < n.length; s++) {
            const o = n[s];
            o.attrs.every(a => i.get(a.name) === a.value) && (r += 1, r >= NDi && this.entries.splice(o.idx, 1));
          }
        }
        insertMarker() {
          this.entries.unshift(T0s);
        }
        pushElement(e, t) {
          this._ensureNoahArkCondition(e), this.entries.unshift({
            type: BDe.Element,
            element: e,
            token: t
          });
        }
        insertElementAfterBookmark(e, t) {
          const n = this.entries.indexOf(this.bookmark);
          this.entries.splice(n, 0, {
            type: BDe.Element,
            element: e,
            token: t
          });
        }
        removeEntry(e) {
          const t = this.entries.indexOf(e);
          t !== -1 && this.entries.splice(t, 1);
        }
        clearToLastMarker() {
          const e = this.entries.indexOf(T0s);
          e === -1 ? this.entries.length = 0 : this.entries.splice(0, e + 1);
        }
        getElementEntryInScopeWithTagName(e) {
          const t = this.entries.find(n => n.type === BDe.Marker || this.treeAdapter.getTagName(n.element) === e);
          return t && t.type === BDe.Element ? t : null;
        }
        getElementEntry(e) {
          return this.entries.find(t => t.type === BDe.Element && t.element === e);
        }
      };
    }
  }),
  v4e,
  E0s = W({
    "default.js"() {
      I(), f4e(), v4e = {
        createDocument() {
          return {
            nodeName: "#document",
            mode: g_e.NO_QUIRKS,
            childNodes: []
          };
        },
        createDocumentFragment() {
          return {
            nodeName: "#document-fragment",
            childNodes: []
          };
        },
        createElement(e, t, n) {
          return {
            nodeName: e,
            tagName: e,
            attrs: n,
            namespaceURI: t,
            childNodes: [],
            parentNode: null
          };
        },
        createCommentNode(e) {
          return {
            nodeName: "#comment",
            data: e,
            parentNode: null
          };
        },
        createTextNode(e) {
          return {
            nodeName: "#text",
            value: e,
            parentNode: null
          };
        },
        appendChild(e, t) {
          e.childNodes.push(t), t.parentNode = e;
        },
        insertBefore(e, t, n) {
          const i = e.childNodes.indexOf(n);
          e.childNodes.splice(i, 0, t), t.parentNode = e;
        },
        setTemplateContent(e, t) {
          e.content = t;
        },
        getTemplateContent(e) {
          return e.content;
        },
        setDocumentType(e, t, n, i) {
          const r = e.childNodes.find(s => s.nodeName === "#documentType");
          if (r) r.name = t, r.publicId = n, r.systemId = i;else {
            const s = {
              nodeName: "#documentType",
              name: t,
              publicId: n,
              systemId: i,
              parentNode: null
            };
            v4e.appendChild(e, s);
          }
        },
        setDocumentMode(e, t) {
          e.mode = t;
        },
        getDocumentMode(e) {
          return e.mode;
        },
        detachNode(e) {
          if (e.parentNode) {
            const t = e.parentNode.childNodes.indexOf(e);
            e.parentNode.childNodes.splice(t, 1), e.parentNode = null;
          }
        },
        insertText(e, t) {
          if (e.childNodes.length > 0) {
            const n = e.childNodes[e.childNodes.length - 1];
            if (v4e.isTextNode(n)) {
              n.value += t;
              return;
            }
          }
          v4e.appendChild(e, v4e.createTextNode(t));
        },
        insertTextBefore(e, t, n) {
          const i = e.childNodes[e.childNodes.indexOf(n) - 1];
          i && v4e.isTextNode(i) ? i.value += t : v4e.insertBefore(e, v4e.createTextNode(t), n);
        },
        adoptAttributes(e, t) {
          const n = new Set(e.attrs.map(i => i.name));
          for (let i = 0; i < t.length; i++) n.has(t[i].name) || e.attrs.push(t[i]);
        },
        getFirstChild(e) {
          return e.childNodes[0];
        },
        getChildNodes(e) {
          return e.childNodes;
        },
        getParentNode(e) {
          return e.parentNode;
        },
        getAttrList(e) {
          return e.attrs;
        },
        getTagName(e) {
          return e.tagName;
        },
        getNamespaceURI(e) {
          return e.namespaceURI;
        },
        getTextNodeContent(e) {
          return e.value;
        },
        getCommentNodeContent(e) {
          return e.data;
        },
        getDocumentTypeNodeName(e) {
          return e.name;
        },
        getDocumentTypeNodePublicId(e) {
          return e.publicId;
        },
        getDocumentTypeNodeSystemId(e) {
          return e.systemId;
        },
        isTextNode(e) {
          return e.nodeName === "#text";
        },
        isCommentNode(e) {
          return e.nodeName === "#comment";
        },
        isDocumentTypeNode(e) {
          return e.nodeName === "#documentType";
        },
        isElementNode(e) {
          return Object.prototype.hasOwnProperty.call(e, "tagName");
        },
        setNodeSourceCodeLocation(e, t) {
          e.sourceCodeLocation = t;
        },
        getNodeSourceCodeLocation(e) {
          return e.sourceCodeLocation;
        },
        updateNodeSourceCodeLocation(e, t) {
          e.sourceCodeLocation = {
            ...e.sourceCodeLocation,
            ...t
          };
        }
      };
    }
  })