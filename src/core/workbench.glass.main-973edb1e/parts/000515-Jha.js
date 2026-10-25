Jha,
  epa,
  Jpi,
  WPh,
  GPh,
  tpa,
  npa,
  qPh,
  zPh,
  VPh,
  KPh,
  YPh,
  GP1 = L({
    "open-element-stack.js"() {
      E(), Qit(), Jha = new Set([rn.DD, rn.DT, rn.LI, rn.OPTGROUP, rn.OPTION, rn.P, rn.RB, rn.RP, rn.RT, rn.RTC]), epa = new Set([...Jha, rn.CAPTION, rn.COLGROUP, rn.TBODY, rn.TD, rn.TFOOT, rn.TH, rn.THEAD, rn.TR]), Jpi = new Set([rn.APPLET, rn.CAPTION, rn.HTML, rn.MARQUEE, rn.OBJECT, rn.TABLE, rn.TD, rn.TEMPLATE, rn.TH]), WPh = new Set([...Jpi, rn.OL, rn.UL]), GPh = new Set([...Jpi, rn.BUTTON]), tpa = new Set([rn.ANNOTATION_XML, rn.MI, rn.MN, rn.MO, rn.MS, rn.MTEXT]), npa = new Set([rn.DESC, rn.FOREIGN_OBJECT, rn.TITLE]), qPh = new Set([rn.TR, rn.TEMPLATE, rn.HTML]), zPh = new Set([rn.TBODY, rn.TFOOT, rn.THEAD, rn.TEMPLATE, rn.HTML]), VPh = new Set([rn.TABLE, rn.TEMPLATE, rn.HTML]), KPh = new Set([rn.TD, rn.TH]), YPh = class {
        get currentTmplContentOrNode() {
          return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
        }
        constructor(t, e, n) {
          this.treeAdapter = e, this.handler = n, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = rn.UNKNOWN, this.current = t;
        }
        _indexOf(t) {
          return this.items.lastIndexOf(t, this.stackTop);
        }
        _isInTemplate() {
          return this.currentTagId === rn.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === op.HTML;
        }
        _updateCurrentElement() {
          this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
        }
        push(t, e) {
          this.stackTop++, this.items[this.stackTop] = t, this.current = t, this.tagIDs[this.stackTop] = e, this.currentTagId = e, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(t, e, !0);
        }
        pop() {
          const t = this.current;
          this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, !0);
        }
        replace(t, e) {
          const n = this._indexOf(t);
          this.items[n] = e, n === this.stackTop && (this.current = e);
        }
        insertAfter(t, e, n) {
          const i = this._indexOf(t) + 1;
          this.items.splice(i, 0, e), this.tagIDs.splice(i, 0, n), this.stackTop++, i === this.stackTop && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, i === this.stackTop);
        }
        popUntilTagNamePopped(t) {
          let e = this.stackTop + 1;
          do e = this.tagIDs.lastIndexOf(t, e - 1); while (e > 0 && this.treeAdapter.getNamespaceURI(this.items[e]) !== op.HTML);
          this.shortenToLength(Math.max(e, 0));
        }
        shortenToLength(t) {
          for (; this.stackTop >= t;) {
            const e = this.current;
            this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, this.stackTop < t);
          }
        }
        popUntilElementPopped(t) {
          const e = this._indexOf(t);
          this.shortenToLength(Math.max(e, 0));
        }
        popUntilPopped(t, e) {
          const n = this._indexOfTagNames(t, e);
          this.shortenToLength(Math.max(n, 0));
        }
        popUntilNumberedHeaderPopped() {
          this.popUntilPopped(f6r, op.HTML);
        }
        popUntilTableCellPopped() {
          this.popUntilPopped(KPh, op.HTML);
        }
        popAllUpToHtmlElement() {
          this.tmplCount = 0, this.shortenToLength(1);
        }
        _indexOfTagNames(t, e) {
          for (let n = this.stackTop; n >= 0; n--) if (t.has(this.tagIDs[n]) && this.treeAdapter.getNamespaceURI(this.items[n]) === e) return n;
          return -1;
        }
        clearBackTo(t, e) {
          const n = this._indexOfTagNames(t, e);
          this.shortenToLength(n + 1);
        }
        clearBackToTableContext() {
          this.clearBackTo(VPh, op.HTML);
        }
        clearBackToTableBodyContext() {
          this.clearBackTo(zPh, op.HTML);
        }
        clearBackToTableRowContext() {
          this.clearBackTo(qPh, op.HTML);
        }
        remove(t) {
          const e = this._indexOf(t);
          e >= 0 && (e === this.stackTop ? this.pop() : (this.items.splice(e, 1), this.tagIDs.splice(e, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, !1)));
        }
        tryPeekProperlyNestedBodyElement() {
          return this.stackTop >= 1 && this.tagIDs[1] === rn.BODY ? this.items[1] : null;
        }
        contains(t) {
          return this._indexOf(t) > -1;
        }
        getCommonAncestor(t) {
          const e = this._indexOf(t) - 1;
          return e >= 0 ? this.items[e] : null;
        }
        isRootHtmlElementCurrent() {
          return this.stackTop === 0 && this.tagIDs[0] === rn.HTML;
        }
        hasInDynamicScope(t, e) {
          for (let n = this.stackTop; n >= 0; n--) {
            const i = this.tagIDs[n];
            switch (this.treeAdapter.getNamespaceURI(this.items[n])) {
              case op.HTML:
                {
                  if (i === t) return !0;
                  if (e.has(i)) return !1;
                  break;
                }
              case op.SVG:
                {
                  if (npa.has(i)) return !1;
                  break;
                }
              case op.MATHML:
                {
                  if (tpa.has(i)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInScope(t) {
          return this.hasInDynamicScope(t, Jpi);
        }
        hasInListItemScope(t) {
          return this.hasInDynamicScope(t, WPh);
        }
        hasInButtonScope(t) {
          return this.hasInDynamicScope(t, GPh);
        }
        hasNumberedHeaderInScope() {
          for (let t = this.stackTop; t >= 0; t--) {
            const e = this.tagIDs[t];
            switch (this.treeAdapter.getNamespaceURI(this.items[t])) {
              case op.HTML:
                {
                  if (f6r.has(e)) return !0;
                  if (Jpi.has(e)) return !1;
                  break;
                }
              case op.SVG:
                {
                  if (npa.has(e)) return !1;
                  break;
                }
              case op.MATHML:
                {
                  if (tpa.has(e)) return !1;
                  break;
                }
            }
          }
          return !0;
        }
        hasInTableScope(t) {
          for (let e = this.stackTop; e >= 0; e--) if (this.treeAdapter.getNamespaceURI(this.items[e]) === op.HTML) switch (this.tagIDs[e]) {
            case t:
              return !0;
            case rn.TABLE:
            case rn.HTML:
              return !1;
          }
          return !0;
        }
        hasTableBodyContextInTableScope() {
          for (let t = this.stackTop; t >= 0; t--) if (this.treeAdapter.getNamespaceURI(this.items[t]) === op.HTML) switch (this.tagIDs[t]) {
            case rn.TBODY:
            case rn.THEAD:
            case rn.TFOOT:
              return !0;
            case rn.TABLE:
            case rn.HTML:
              return !1;
          }
          return !0;
        }
        hasInSelectScope(t) {
          for (let e = this.stackTop; e >= 0; e--) if (this.treeAdapter.getNamespaceURI(this.items[e]) === op.HTML) switch (this.tagIDs[e]) {
            case t:
              return !0;
            case rn.OPTION:
            case rn.OPTGROUP:
              break;
            default:
              return !1;
          }
          return !0;
        }
        generateImpliedEndTags() {
          for (; this.currentTagId !== void 0 && Jha.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsThoroughly() {
          for (; this.currentTagId !== void 0 && epa.has(this.currentTagId);) this.pop();
        }
        generateImpliedEndTagsWithExclusion(t) {
          for (; this.currentTagId !== void 0 && this.currentTagId !== t && epa.has(this.currentTagId);) this.pop();
        }
      };
    }
  }),
  v6r,
  CWe,
  ipa,
  XPh,
  qP1 = L({
    "formatting-element-list.js"() {
      E(), v6r = 3, (function (t) {
        t[t.Marker = 0] = "Marker", t[t.Element = 1] = "Element";
      })(CWe || (CWe = {})), ipa = {
        type: CWe.Marker
      }, XPh = class {
        constructor(t) {
          this.treeAdapter = t, this.entries = [], this.bookmark = null;
        }
        _getNoahArkConditionCandidates(t, e) {
          const n = [],
            i = e.length,
            r = this.treeAdapter.getTagName(t),
            s = this.treeAdapter.getNamespaceURI(t);
          for (let o = 0; o < this.entries.length; o++) {
            const a = this.entries[o];
            if (a.type === CWe.Marker) break;
            const {
              element: l
            } = a;
            if (this.treeAdapter.getTagName(l) === r && this.treeAdapter.getNamespaceURI(l) === s) {
              const c = this.treeAdapter.getAttrList(l);
              c.length === i && n.push({
                idx: o,
                attrs: c
              });
            }
          }
          return n;
        }
        _ensureNoahArkCondition(t) {
          if (this.entries.length < v6r) return;
          const e = this.treeAdapter.getAttrList(t),
            n = this._getNoahArkConditionCandidates(t, e);
          if (n.length < v6r) return;
          const i = new Map(e.map(s => [s.name, s.value]));
          let r = 0;
          for (let s = 0; s < n.length; s++) {
            const o = n[s];
            o.attrs.every(a => i.get(a.name) === a.value) && (r += 1, r >= v6r && this.entries.splice(o.idx, 1));
          }
        }
        insertMarker() {
          this.entries.unshift(ipa);
        }
        pushElement(t, e) {
          this._ensureNoahArkCondition(t), this.entries.unshift({
            type: CWe.Element,
            element: t,
            token: e
          });
        }
        insertElementAfterBookmark(t, e) {
          const n = this.entries.indexOf(this.bookmark);
          this.entries.splice(n, 0, {
            type: CWe.Element,
            element: t,
            token: e
          });
        }
        removeEntry(t) {
          const e = this.entries.indexOf(t);
          e !== -1 && this.entries.splice(e, 1);
        }
        clearToLastMarker() {
          const t = this.entries.indexOf(ipa);
          t === -1 ? this.entries.length = 0 : this.entries.splice(0, t + 1);
        }
        getElementEntryInScopeWithTagName(t) {
          const e = this.entries.find(n => n.type === CWe.Marker || this.treeAdapter.getTagName(n.element) === t);
          return e && e.type === CWe.Element ? e : null;
        }
        getElementEntry(t) {
          return this.entries.find(e => e.type === CWe.Element && e.element === t);
        }
      };
    }
  }),
  Zit,
  rpa = L({
    "default.js"() {
      E(), Qit(), Zit = {
        createDocument() {
          return {
            nodeName: "#document",
            mode: e2e.NO_QUIRKS,
            childNodes: []
          };
        },
        createDocumentFragment() {
          return {
            nodeName: "#document-fragment",
            childNodes: []
          };
        },
        createElement(t, e, n) {
          return {
            nodeName: t,
            tagName: t,
            attrs: n,
            namespaceURI: e,
            childNodes: [],
            parentNode: null
          };
        },
        createCommentNode(t) {
          return {
            nodeName: "#comment",
            data: t,
            parentNode: null
          };
        },
        createTextNode(t) {
          return {
            nodeName: "#text",
            value: t,
            parentNode: null
          };
        },
        appendChild(t, e) {
          t.childNodes.push(e), e.parentNode = t;
        },
        insertBefore(t, e, n) {
          const i = t.childNodes.indexOf(n);
          t.childNodes.splice(i, 0, e), e.parentNode = t;
        },
        setTemplateContent(t, e) {
          t.content = e;
        },
        getTemplateContent(t) {
          return t.content;
        },
        setDocumentType(t, e, n, i) {
          const r = t.childNodes.find(s => s.nodeName === "#documentType");
          if (r) r.name = e, r.publicId = n, r.systemId = i;else {
            const s = {
              nodeName: "#documentType",
              name: e,
              publicId: n,
              systemId: i,
              parentNode: null
            };
            Zit.appendChild(t, s);
          }
        },
        setDocumentMode(t, e) {
          t.mode = e;
        },
        getDocumentMode(t) {
          return t.mode;
        },
        detachNode(t) {
          if (t.parentNode) {
            const e = t.parentNode.childNodes.indexOf(t);
            t.parentNode.childNodes.splice(e, 1), t.parentNode = null;
          }
        },
        insertText(t, e) {
          if (t.childNodes.length > 0) {
            const n = t.childNodes[t.childNodes.length - 1];
            if (Zit.isTextNode(n)) {
              n.value += e;
              return;
            }
          }
          Zit.appendChild(t, Zit.createTextNode(e));
        },
        insertTextBefore(t, e, n) {
          const i = t.childNodes[t.childNodes.indexOf(n) - 1];
          i && Zit.isTextNode(i) ? i.value += e : Zit.insertBefore(t, Zit.createTextNode(e), n);
        },
        adoptAttributes(t, e) {
          const n = new Set(t.attrs.map(i => i.name));
          for (let i = 0; i < e.length; i++) n.has(e[i].name) || t.attrs.push(e[i]);
        },
        getFirstChild(t) {
          return t.childNodes[0];
        },
        getChildNodes(t) {
          return t.childNodes;
        },
        getParentNode(t) {
          return t.parentNode;
        },
        getAttrList(t) {
          return t.attrs;
        },
        getTagName(t) {
          return t.tagName;
        },
        getNamespaceURI(t) {
          return t.namespaceURI;
        },
        getTextNodeContent(t) {
          return t.value;
        },
        getCommentNodeContent(t) {
          return t.data;
        },
        getDocumentTypeNodeName(t) {
          return t.name;
        },
        getDocumentTypeNodePublicId(t) {
          return t.publicId;
        },
        getDocumentTypeNodeSystemId(t) {
          return t.systemId;
        },
        isTextNode(t) {
          return t.nodeName === "#text";
        },
        isCommentNode(t) {
          return t.nodeName === "#comment";
        },
        isDocumentTypeNode(t) {
          return t.nodeName === "#documentType";
        },
        isElementNode(t) {
          return Object.prototype.hasOwnProperty.call(t, "tagName");
        },
        setNodeSourceCodeLocation(t, e) {
          t.sourceCodeLocation = e;
        },
        getNodeSourceCodeLocation(t) {
          return t.sourceCodeLocation;
        },
        updateNodeSourceCodeLocation(t, e) {
          t.sourceCodeLocation = {
            ...t.sourceCodeLocation,
            ...e
          };
        }
      };
    }
  })