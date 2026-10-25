"use strict";

  var h = Oe(),
    N5 = ca(),
    qa = ha(),
    S5 = Ia(),
    O5 = Pt(),
    k5 = Ht(),
    I5 = Ft(),
    z1 = Gr(),
    C5 = He(),
    ke = D1(),
    s = ke.TAG_NAMES,
    L = ke.NAMESPACES,
    Ga = ke.ATTRS,
    v5 = {
      locationInfo: !1,
      treeAdapter: O5
    },
    Ka = "hidden",
    R5 = 8,
    x5 = 3,
    j1 = "INITIAL_MODE",
    P1 = "BEFORE_HTML_MODE",
    N1 = "BEFORE_HEAD_MODE",
    S1 = "IN_HEAD_MODE",
    O1 = "AFTER_HEAD_MODE",
    u1 = "IN_BODY_MODE",
    g1 = "TEXT_MODE",
    i1 = "IN_TABLE_MODE",
    V1 = "IN_TABLE_TEXT_MODE",
    C1 = "IN_CAPTION_MODE",
    E1 = "IN_COLUMN_GROUP_MODE",
    l1 = "IN_TABLE_BODY_MODE",
    p1 = "IN_ROW_MODE",
    v1 = "IN_CELL_MODE",
    F1 = "IN_SELECT_MODE",
    w1 = "IN_SELECT_IN_TABLE_MODE",
    k1 = "IN_TEMPLATE_MODE",
    H1 = "AFTER_BODY_MODE",
    I1 = "IN_FRAMESET_MODE",
    Q1 = "AFTER_FRAMESET_MODE",
    $1 = "AFTER_AFTER_BODY_MODE",
    X1 = "AFTER_AFTER_FRAMESET_MODE",
    W1 = Object.create(null);
  W1[s.TR] = p1;
  W1[s.TBODY] = W1[s.THEAD] = W1[s.TFOOT] = l1;
  W1[s.CAPTION] = C1;
  W1[s.COLGROUP] = E1;
  W1[s.TABLE] = i1;
  W1[s.BODY] = u1;
  W1[s.FRAMESET] = I1;
  var Y1 = Object.create(null);
  Y1[s.CAPTION] = Y1[s.COLGROUP] = Y1[s.TBODY] = Y1[s.TFOOT] = Y1[s.THEAD] = i1;
  Y1[s.COL] = E1;
  Y1[s.TR] = l1;
  Y1[s.TD] = Y1[s.TH] = p1;
  var p = Object.create(null);
  p[j1] = Object.create(null);
  p[j1][h.CHARACTER_TOKEN] = p[j1][h.NULL_CHARACTER_TOKEN] = Va;
  p[j1][h.WHITESPACE_CHARACTER_TOKEN] = K;
  p[j1][h.COMMENT_TOKEN] = c1;
  p[j1][h.DOCTYPE_TOKEN] = F5;
  p[j1][h.START_TAG_TOKEN] = p[j1][h.END_TAG_TOKEN] = p[j1][h.EOF_TOKEN] = Va;
  p[P1] = Object.create(null);
  p[P1][h.CHARACTER_TOKEN] = p[P1][h.NULL_CHARACTER_TOKEN] = Bt;
  p[P1][h.WHITESPACE_CHARACTER_TOKEN] = K;
  p[P1][h.COMMENT_TOKEN] = c1;
  p[P1][h.DOCTYPE_TOKEN] = K;
  p[P1][h.START_TAG_TOKEN] = w5;
  p[P1][h.END_TAG_TOKEN] = B5;
  p[P1][h.EOF_TOKEN] = Bt;
  p[N1] = Object.create(null);
  p[N1][h.CHARACTER_TOKEN] = p[N1][h.NULL_CHARACTER_TOKEN] = Ut;
  p[N1][h.WHITESPACE_CHARACTER_TOKEN] = K;
  p[N1][h.COMMENT_TOKEN] = c1;
  p[N1][h.DOCTYPE_TOKEN] = K;
  p[N1][h.START_TAG_TOKEN] = U5;
  p[N1][h.END_TAG_TOKEN] = q5;
  p[N1][h.EOF_TOKEN] = Ut;
  p[S1] = Object.create(null);
  p[S1][h.CHARACTER_TOKEN] = p[S1][h.NULL_CHARACTER_TOKEN] = qt;
  p[S1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[S1][h.COMMENT_TOKEN] = c1;
  p[S1][h.DOCTYPE_TOKEN] = K;
  p[S1][h.START_TAG_TOKEN] = T1;
  p[S1][h.END_TAG_TOKEN] = Ie;
  p[S1][h.EOF_TOKEN] = qt;
  p[O1] = Object.create(null);
  p[O1][h.CHARACTER_TOKEN] = p[O1][h.NULL_CHARACTER_TOKEN] = Gt;
  p[O1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[O1][h.COMMENT_TOKEN] = c1;
  p[O1][h.DOCTYPE_TOKEN] = K;
  p[O1][h.START_TAG_TOKEN] = G5;
  p[O1][h.END_TAG_TOKEN] = K5;
  p[O1][h.EOF_TOKEN] = Gt;
  p[u1] = Object.create(null);
  p[u1][h.CHARACTER_TOKEN] = Kt;
  p[u1][h.NULL_CHARACTER_TOKEN] = K;
  p[u1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[u1][h.COMMENT_TOKEN] = c1;
  p[u1][h.DOCTYPE_TOKEN] = K;
  p[u1][h.START_TAG_TOKEN] = m1;
  p[u1][h.END_TAG_TOKEN] = Kr;
  p[u1][h.EOF_TOKEN] = se;
  p[g1] = Object.create(null);
  p[g1][h.CHARACTER_TOKEN] = p[g1][h.NULL_CHARACTER_TOKEN] = p[g1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[g1][h.COMMENT_TOKEN] = p[g1][h.DOCTYPE_TOKEN] = p[g1][h.START_TAG_TOKEN] = K;
  p[g1][h.END_TAG_TOKEN] = Nu;
  p[g1][h.EOF_TOKEN] = Su;
  p[i1] = Object.create(null);
  p[i1][h.CHARACTER_TOKEN] = p[i1][h.NULL_CHARACTER_TOKEN] = p[i1][h.WHITESPACE_CHARACTER_TOKEN] = zr;
  p[i1][h.COMMENT_TOKEN] = c1;
  p[i1][h.DOCTYPE_TOKEN] = K;
  p[i1][h.START_TAG_TOKEN] = Vr;
  p[i1][h.END_TAG_TOKEN] = Yr;
  p[i1][h.EOF_TOKEN] = se;
  p[V1] = Object.create(null);
  p[V1][h.CHARACTER_TOKEN] = Du;
  p[V1][h.NULL_CHARACTER_TOKEN] = K;
  p[V1][h.WHITESPACE_CHARACTER_TOKEN] = Mu;
  p[V1][h.COMMENT_TOKEN] = p[V1][h.DOCTYPE_TOKEN] = p[V1][h.START_TAG_TOKEN] = p[V1][h.END_TAG_TOKEN] = p[V1][h.EOF_TOKEN] = Lu;
  p[C1] = Object.create(null);
  p[C1][h.CHARACTER_TOKEN] = Kt;
  p[C1][h.NULL_CHARACTER_TOKEN] = K;
  p[C1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[C1][h.COMMENT_TOKEN] = c1;
  p[C1][h.DOCTYPE_TOKEN] = K;
  p[C1][h.START_TAG_TOKEN] = yu;
  p[C1][h.END_TAG_TOKEN] = Pu;
  p[C1][h.EOF_TOKEN] = se;
  p[E1] = Object.create(null);
  p[E1][h.CHARACTER_TOKEN] = p[E1][h.NULL_CHARACTER_TOKEN] = jr;
  p[E1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[E1][h.COMMENT_TOKEN] = c1;
  p[E1][h.DOCTYPE_TOKEN] = K;
  p[E1][h.START_TAG_TOKEN] = Hu;
  p[E1][h.END_TAG_TOKEN] = Fu;
  p[E1][h.EOF_TOKEN] = se;
  p[l1] = Object.create(null);
  p[l1][h.CHARACTER_TOKEN] = p[l1][h.NULL_CHARACTER_TOKEN] = p[l1][h.WHITESPACE_CHARACTER_TOKEN] = zr;
  p[l1][h.COMMENT_TOKEN] = c1;
  p[l1][h.DOCTYPE_TOKEN] = K;
  p[l1][h.START_TAG_TOKEN] = wu;
  p[l1][h.END_TAG_TOKEN] = Bu;
  p[l1][h.EOF_TOKEN] = se;
  p[p1] = Object.create(null);
  p[p1][h.CHARACTER_TOKEN] = p[p1][h.NULL_CHARACTER_TOKEN] = p[p1][h.WHITESPACE_CHARACTER_TOKEN] = zr;
  p[p1][h.COMMENT_TOKEN] = c1;
  p[p1][h.DOCTYPE_TOKEN] = K;
  p[p1][h.START_TAG_TOKEN] = Uu;
  p[p1][h.END_TAG_TOKEN] = qu;
  p[p1][h.EOF_TOKEN] = se;
  p[v1] = Object.create(null);
  p[v1][h.CHARACTER_TOKEN] = Kt;
  p[v1][h.NULL_CHARACTER_TOKEN] = K;
  p[v1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[v1][h.COMMENT_TOKEN] = c1;
  p[v1][h.DOCTYPE_TOKEN] = K;
  p[v1][h.START_TAG_TOKEN] = Gu;
  p[v1][h.END_TAG_TOKEN] = Ku;
  p[v1][h.EOF_TOKEN] = se;
  p[F1] = Object.create(null);
  p[F1][h.CHARACTER_TOKEN] = B1;
  p[F1][h.NULL_CHARACTER_TOKEN] = K;
  p[F1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[F1][h.COMMENT_TOKEN] = c1;
  p[F1][h.DOCTYPE_TOKEN] = K;
  p[F1][h.START_TAG_TOKEN] = Ya;
  p[F1][h.END_TAG_TOKEN] = ja;
  p[F1][h.EOF_TOKEN] = se;
  p[w1] = Object.create(null);
  p[w1][h.CHARACTER_TOKEN] = B1;
  p[w1][h.NULL_CHARACTER_TOKEN] = K;
  p[w1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[w1][h.COMMENT_TOKEN] = c1;
  p[w1][h.DOCTYPE_TOKEN] = K;
  p[w1][h.START_TAG_TOKEN] = zu;
  p[w1][h.END_TAG_TOKEN] = Vu;
  p[w1][h.EOF_TOKEN] = se;
  p[k1] = Object.create(null);
  p[k1][h.CHARACTER_TOKEN] = Kt;
  p[k1][h.NULL_CHARACTER_TOKEN] = K;
  p[k1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[k1][h.COMMENT_TOKEN] = c1;
  p[k1][h.DOCTYPE_TOKEN] = K;
  p[k1][h.START_TAG_TOKEN] = Yu;
  p[k1][h.END_TAG_TOKEN] = ju;
  p[k1][h.EOF_TOKEN] = Wa;
  p[H1] = Object.create(null);
  p[H1][h.CHARACTER_TOKEN] = p[H1][h.NULL_CHARACTER_TOKEN] = Wr;
  p[H1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[H1][h.COMMENT_TOKEN] = H5;
  p[H1][h.DOCTYPE_TOKEN] = K;
  p[H1][h.START_TAG_TOKEN] = Wu;
  p[H1][h.END_TAG_TOKEN] = Qu;
  p[H1][h.EOF_TOKEN] = tt;
  p[I1] = Object.create(null);
  p[I1][h.CHARACTER_TOKEN] = p[I1][h.NULL_CHARACTER_TOKEN] = K;
  p[I1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[I1][h.COMMENT_TOKEN] = c1;
  p[I1][h.DOCTYPE_TOKEN] = K;
  p[I1][h.START_TAG_TOKEN] = Xu;
  p[I1][h.END_TAG_TOKEN] = $u;
  p[I1][h.EOF_TOKEN] = tt;
  p[Q1] = Object.create(null);
  p[Q1][h.CHARACTER_TOKEN] = p[Q1][h.NULL_CHARACTER_TOKEN] = K;
  p[Q1][h.WHITESPACE_CHARACTER_TOKEN] = B1;
  p[Q1][h.COMMENT_TOKEN] = c1;
  p[Q1][h.DOCTYPE_TOKEN] = K;
  p[Q1][h.START_TAG_TOKEN] = Ju;
  p[Q1][h.END_TAG_TOKEN] = Zu;
  p[Q1][h.EOF_TOKEN] = tt;
  p[$1] = Object.create(null);
  p[$1][h.CHARACTER_TOKEN] = zt;
  p[$1][h.NULL_CHARACTER_TOKEN] = zt;
  p[$1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[$1][h.COMMENT_TOKEN] = za;
  p[$1][h.DOCTYPE_TOKEN] = K;
  p[$1][h.START_TAG_TOKEN] = ec;
  p[$1][h.END_TAG_TOKEN] = zt;
  p[$1][h.EOF_TOKEN] = tt;
  p[X1] = Object.create(null);
  p[X1][h.CHARACTER_TOKEN] = p[X1][h.NULL_CHARACTER_TOKEN] = K;
  p[X1][h.WHITESPACE_CHARACTER_TOKEN] = Ce;
  p[X1][h.COMMENT_TOKEN] = za;
  p[X1][h.DOCTYPE_TOKEN] = K;
  p[X1][h.START_TAG_TOKEN] = tc;
  p[X1][h.END_TAG_TOKEN] = K;
  p[X1][h.EOF_TOKEN] = tt;
  var U = Qa.exports = function (t) {
    this.options = k5(v5, t), this.treeAdapter = this.options.treeAdapter, this.pendingScript = null, this.options.locationInfo && new S5(this);
  };
  U.prototype.parse = function (t) {
    var e = this.treeAdapter.createDocument();
    return this._bootstrap(e, null), this.tokenizer.write(t, !0), this._runParsingLoop(null), e;
  };
  U.prototype.parseFragment = function (t, e) {
    e || (e = this.treeAdapter.createElement(s.TEMPLATE, L.HTML, []));
    var r = this.treeAdapter.createElement("documentmock", L.HTML, []);
    this._bootstrap(r, e), this.treeAdapter.getTagName(e) === s.TEMPLATE && this._pushTmplInsertionMode(k1), this._initTokenizerForFragmentParsing(), this._insertFakeRootElement(), this._resetInsertionMode(), this._findFormInFragmentContext(), this.tokenizer.write(t, !0), this._runParsingLoop(null);
    var n = this.treeAdapter.getFirstChild(r),
      i = this.treeAdapter.createDocumentFragment();
    return this._adoptNodes(n, i), i;
  };
  U.prototype._bootstrap = function (t, e) {
    this.tokenizer = new h(this.options), this.stopped = !1, this.insertionMode = j1, this.originalInsertionMode = "", this.document = t, this.fragmentContext = e, this.headElement = null, this.formElement = null, this.openElements = new N5(this.document, this.treeAdapter), this.activeFormattingElements = new qa(this.treeAdapter), this.tmplInsertionModeStack = [], this.tmplInsertionModeStackTop = -1, this.currentTmplInsertionMode = null, this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1;
  };
  U.prototype._runParsingLoop = function (t) {
    for (; !this.stopped;) {
      this._setupTokenizerCDATAMode();
      var e = this.tokenizer.getNextToken();
      if (e.type === h.HIBERNATION_TOKEN) break;
      if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.type === h.WHITESPACE_CHARACTER_TOKEN && e.chars[0] === `
`)) {
        if (e.chars.length === 1) continue;
        e.chars = e.chars.substr(1);
      }
      if (this._processInputToken(e), t && this.pendingScript) break;
    }
  };
  U.prototype.runParsingLoopForCurrentChunk = function (t, e) {
    if (this._runParsingLoop(e), e && this.pendingScript) {
      var r = this.pendingScript;
      this.pendingScript = null, e(r);
      return;
    }
    t && t();
  };
  U.prototype._setupTokenizerCDATAMode = function () {
    var t = this._getAdjustedCurrentElement();
    this.tokenizer.allowCDATA = t && t !== this.document && this.treeAdapter.getNamespaceURI(t) !== L.HTML && !this._isIntegrationPoint(t);
  };
  U.prototype._switchToTextParsing = function (t, e) {
    this._insertElement(t, L.HTML), this.tokenizer.state = e, this.originalInsertionMode = this.insertionMode, this.insertionMode = g1;
  };
  U.prototype.switchToPlaintextParsing = function () {
    this.insertionMode = g1, this.originalInsertionMode = u1, this.tokenizer.state = h.MODE.PLAINTEXT;
  };
  U.prototype._getAdjustedCurrentElement = function () {
    return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
  };
  U.prototype._findFormInFragmentContext = function () {
    var t = this.fragmentContext;
    do {
      if (this.treeAdapter.getTagName(t) === s.FORM) {
        this.formElement = t;
        break;
      }
      t = this.treeAdapter.getParentNode(t);
    } while (t);
  };
  U.prototype._initTokenizerForFragmentParsing = function () {
    if (this.treeAdapter.getNamespaceURI(this.fragmentContext) === L.HTML) {
      var t = this.treeAdapter.getTagName(this.fragmentContext);
      t === s.TITLE || t === s.TEXTAREA ? this.tokenizer.state = h.MODE.RCDATA : t === s.STYLE || t === s.XMP || t === s.IFRAME || t === s.NOEMBED || t === s.NOFRAMES || t === s.NOSCRIPT ? this.tokenizer.state = h.MODE.RAWTEXT : t === s.SCRIPT ? this.tokenizer.state = h.MODE.SCRIPT_DATA : t === s.PLAINTEXT && (this.tokenizer.state = h.MODE.PLAINTEXT);
    }
  };
  U.prototype._setDocumentType = function (t) {
    this.treeAdapter.setDocumentType(this.document, t.name, t.publicId, t.systemId);
  };
  U.prototype._attachElementToTree = function (t) {
    if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(t);else {
      var e = this.openElements.currentTmplContent || this.openElements.current;
      this.treeAdapter.appendChild(e, t);
    }
  };
  U.prototype._appendElement = function (t, e) {
    var r = this.treeAdapter.createElement(t.tagName, e, t.attrs);
    this._attachElementToTree(r);
  };
  U.prototype._insertElement = function (t, e) {
    var r = this.treeAdapter.createElement(t.tagName, e, t.attrs);
    this._attachElementToTree(r), this.openElements.push(r);
  };
  U.prototype._insertFakeElement = function (t) {
    var e = this.treeAdapter.createElement(t, L.HTML, []);
    this._attachElementToTree(e), this.openElements.push(e);
  };
  U.prototype._insertTemplate = function (t) {
    var e = this.treeAdapter.createElement(t.tagName, L.HTML, t.attrs),
      r = this.treeAdapter.createDocumentFragment();
    this.treeAdapter.setTemplateContent(e, r), this._attachElementToTree(e), this.openElements.push(e);
  };
  U.prototype._insertFakeRootElement = function () {
    var t = this.treeAdapter.createElement(s.HTML, L.HTML, []);
    this.treeAdapter.appendChild(this.openElements.current, t), this.openElements.push(t);
  };
  U.prototype._appendCommentNode = function (t, e) {
    var r = this.treeAdapter.createCommentNode(t.data);
    this.treeAdapter.appendChild(e, r);
  };
  U.prototype._insertCharacters = function (t) {
    if (this._shouldFosterParentOnInsertion()) this._fosterParentText(t.chars);else {
      var e = this.openElements.currentTmplContent || this.openElements.current;
      this.treeAdapter.insertText(e, t.chars);
    }
  };
  U.prototype._adoptNodes = function (t, e) {
    for (;;) {
      var r = this.treeAdapter.getFirstChild(t);
      if (!r) break;
      this.treeAdapter.detachNode(r), this.treeAdapter.appendChild(e, r);
    }
  };
  U.prototype._shouldProcessTokenInForeignContent = function (t) {
    var e = this._getAdjustedCurrentElement();
    if (!e || e === this.document) return !1;
    var r = this.treeAdapter.getNamespaceURI(e);
    if (r === L.HTML || this.treeAdapter.getTagName(e) === s.ANNOTATION_XML && r === L.MATHML && t.type === h.START_TAG_TOKEN && t.tagName === s.SVG) return !1;
    var n = t.type === h.CHARACTER_TOKEN || t.type === h.NULL_CHARACTER_TOKEN || t.type === h.WHITESPACE_CHARACTER_TOKEN,
      i = t.type === h.START_TAG_TOKEN && t.tagName !== s.MGLYPH && t.tagName !== s.MALIGNMARK;
    return (i || n) && this._isIntegrationPoint(e, L.MATHML) || (t.type === h.START_TAG_TOKEN || n) && this._isIntegrationPoint(e, L.HTML) ? !1 : t.type !== h.EOF_TOKEN;
  };
  U.prototype._processToken = function (t) {
    p[this.insertionMode][t.type](this, t);
  };
  U.prototype._processTokenInBodyMode = function (t) {
    p[u1][t.type](this, t);
  };
  U.prototype._processTokenInForeignContent = function (t) {
    t.type === h.CHARACTER_TOKEN ? nc(this, t) : t.type === h.NULL_CHARACTER_TOKEN ? rc(this, t) : t.type === h.WHITESPACE_CHARACTER_TOKEN ? B1(this, t) : t.type === h.COMMENT_TOKEN ? c1(this, t) : t.type === h.START_TAG_TOKEN ? ic(this, t) : t.type === h.END_TAG_TOKEN && sc(this, t);
  };
  U.prototype._processInputToken = function (t) {
    this._shouldProcessTokenInForeignContent(t) ? this._processTokenInForeignContent(t) : this._processToken(t);
  };
  U.prototype._isIntegrationPoint = function (t, e) {
    var r = this.treeAdapter.getTagName(t),
      n = this.treeAdapter.getNamespaceURI(t),
      i = this.treeAdapter.getAttrList(t);
    return z1.isIntegrationPoint(r, n, i, e);
  };
  U.prototype._reconstructActiveFormattingElements = function () {
    var t = this.activeFormattingElements.length;
    if (t) {
      var e = t,
        r = null;
      do if (e--, r = this.activeFormattingElements.entries[e], r.type === qa.MARKER_ENTRY || this.openElements.contains(r.element)) {
        e++;
        break;
      } while (e > 0);
      for (var n = e; n < t; n++) r = this.activeFormattingElements.entries[n], this._insertElement(r.token, this.treeAdapter.getNamespaceURI(r.element)), r.element = this.openElements.current;
    }
  };
  U.prototype._closeTableCell = function () {
    this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = p1;
  };
  U.prototype._closePElement = function () {
    this.openElements.generateImpliedEndTagsWithExclusion(s.P), this.openElements.popUntilTagNamePopped(s.P);
  };
  U.prototype._resetInsertionMode = function () {
    for (var t = this.openElements.stackTop, e = !1; t >= 0; t--) {
      var r = this.openElements.items[t];
      t === 0 && (e = !0, this.fragmentContext && (r = this.fragmentContext));
      var n = this.treeAdapter.getTagName(r),
        i = W1[n];
      if (i) {
        this.insertionMode = i;
        break;
      } else if (!e && (n === s.TD || n === s.TH)) {
        this.insertionMode = v1;
        break;
      } else if (!e && n === s.HEAD) {
        this.insertionMode = S1;
        break;
      } else if (n === s.SELECT) {
        this._resetInsertionModeForSelect(t);
        break;
      } else if (n === s.TEMPLATE) {
        this.insertionMode = this.currentTmplInsertionMode;
        break;
      } else if (n === s.HTML) {
        this.insertionMode = this.headElement ? O1 : N1;
        break;
      } else if (e) {
        this.insertionMode = u1;
        break;
      }
    }
  };
  U.prototype._resetInsertionModeForSelect = function (t) {
    if (t > 0) for (var e = t - 1; e > 0; e--) {
      var r = this.openElements.items[e],
        n = this.treeAdapter.getTagName(r);
      if (n === s.TEMPLATE) break;
      if (n === s.TABLE) {
        this.insertionMode = w1;
        return;
      }
    }
    this.insertionMode = F1;
  };
  U.prototype._pushTmplInsertionMode = function (t) {
    this.tmplInsertionModeStack.push(t), this.tmplInsertionModeStackTop++, this.currentTmplInsertionMode = t;
  };
  U.prototype._popTmplInsertionMode = function () {
    this.tmplInsertionModeStack.pop(), this.tmplInsertionModeStackTop--, this.currentTmplInsertionMode = this.tmplInsertionModeStack[this.tmplInsertionModeStackTop];
  };
  U.prototype._isElementCausesFosterParenting = function (t) {
    var e = this.treeAdapter.getTagName(t);
    return e === s.TABLE || e === s.TBODY || e === s.TFOOT || e === s.THEAD || e === s.TR;
  };
  U.prototype._shouldFosterParentOnInsertion = function () {
    return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.current);
  };
  U.prototype._findFosterParentingLocation = function () {
    for (var t = {
        parent: null,
        beforeElement: null
      }, e = this.openElements.stackTop; e >= 0; e--) {
      var r = this.openElements.items[e],
        n = this.treeAdapter.getTagName(r),
        i = this.treeAdapter.getNamespaceURI(r);
      if (n === s.TEMPLATE && i === L.HTML) {
        t.parent = this.treeAdapter.getTemplateContent(r);
        break;
      } else if (n === s.TABLE) {
        t.parent = this.treeAdapter.getParentNode(r), t.parent ? t.beforeElement = r : t.parent = this.openElements.items[e - 1];
        break;
      }
    }
    return t.parent || (t.parent = this.openElements.items[0]), t;
  };
  U.prototype._fosterParentElement = function (t) {
    var e = this._findFosterParentingLocation();
    e.beforeElement ? this.treeAdapter.insertBefore(e.parent, t, e.beforeElement) : this.treeAdapter.appendChild(e.parent, t);
  };
  U.prototype._fosterParentText = function (t) {
    var e = this._findFosterParentingLocation();
    e.beforeElement ? this.treeAdapter.insertTextBefore(e.parent, t, e.beforeElement) : this.treeAdapter.insertText(e.parent, t);
  };
  U.prototype._isSpecialElement = function (t) {
    var e = this.treeAdapter.getTagName(t),
      r = this.treeAdapter.getNamespaceURI(t);
    return ke.SPECIAL_ELEMENTS[r][e];
  };
  function b5(t, e) {
    var r = t.activeFormattingElements.getElementEntryInScopeWithTagName(e.tagName);
    return r ? t.openElements.contains(r.element) ? t.openElements.hasInScope(e.tagName) || (r = null) : (t.activeFormattingElements.removeEntry(r), r = null) : y1(t, e), r;
  }
  function M5(t, e) {
    for (var r = null, n = t.openElements.stackTop; n >= 0; n--) {
      var i = t.openElements.items[n];
      if (i === e.element) break;
      t._isSpecialElement(i) && (r = i);
    }
    return r || (t.openElements.popUntilElementPopped(e.element), t.activeFormattingElements.removeEntry(e)), r;
  }
  function D5(t, e, r) {
    for (var n = e, i = t.openElements.getCommonAncestor(e), o = 0, a = i; a !== r; o++, a = i) {
      i = t.openElements.getCommonAncestor(a);
      var l = t.activeFormattingElements.getElementEntry(a),
        u = l && o >= x5,
        c = !l || u;
      c ? (u && t.activeFormattingElements.removeEntry(l), t.openElements.remove(a)) : (a = L5(t, l), n === e && (t.activeFormattingElements.bookmark = l), t.treeAdapter.detachNode(n), t.treeAdapter.appendChild(a, n), n = a);
    }
    return n;
  }
  function L5(t, e) {
    var r = t.treeAdapter.getNamespaceURI(e.element),
      n = t.treeAdapter.createElement(e.token.tagName, r, e.token.attrs);
    return t.openElements.replace(e.element, n), e.element = n, n;
  }
  function y5(t, e, r) {
    if (t._isElementCausesFosterParenting(e)) t._fosterParentElement(r);else {
      var n = t.treeAdapter.getTagName(e),
        i = t.treeAdapter.getNamespaceURI(e);
      n === s.TEMPLATE && i === L.HTML && (e = t.treeAdapter.getTemplateContent(e)), t.treeAdapter.appendChild(e, r);
    }
  }
  function P5(t, e, r) {
    var n = t.treeAdapter.getNamespaceURI(r.element),
      i = r.token,
      o = t.treeAdapter.createElement(i.tagName, n, i.attrs);
    t._adoptNodes(e, o), t.treeAdapter.appendChild(e, o), t.activeFormattingElements.insertElementAfterBookmark(o, r.token), t.activeFormattingElements.removeEntry(r), t.openElements.remove(r.element), t.openElements.insertAfter(e, o);
  }
  function pe(t, e) {
    for (var r, n = 0; n < R5 && (r = b5(t, e, r), !!r); n++) {
      var i = M5(t, r);
      if (!i) break;
      t.activeFormattingElements.bookmark = r;
      var o = D5(t, i, r.element),
        a = t.openElements.getCommonAncestor(r.element);
      t.treeAdapter.detachNode(o), y5(t, a, o), P5(t, i, r);
    }
  }
  function K() {}
  function c1(t, e) {
    t._appendCommentNode(e, t.openElements.currentTmplContent || t.openElements.current);
  }
  function H5(t, e) {
    t._appendCommentNode(e, t.openElements.items[0]);
  }
  function za(t, e) {
    t._appendCommentNode(e, t.document);
  }
  function B1(t, e) {
    t._insertCharacters(e);
  }
  function tt(t) {
    t.stopped = !0;
  }
  function F5(t, e) {
    t._setDocumentType(e);
    var r = e.forceQuirks ? ke.DOCUMENT_MODE.QUIRKS : I5.getDocumentMode(e.name, e.publicId, e.systemId);
    t.treeAdapter.setDocumentMode(t.document, r), t.insertionMode = P1;
  }
  function Va(t, e) {
    t.treeAdapter.setDocumentMode(t.document, ke.DOCUMENT_MODE.QUIRKS), t.insertionMode = P1, t._processToken(e);
  }
  function w5(t, e) {
    e.tagName === s.HTML ? (t._insertElement(e, L.HTML), t.insertionMode = N1) : Bt(t, e);
  }
  function B5(t, e) {
    var r = e.tagName;
    (r === s.HTML || r === s.HEAD || r === s.BODY || r === s.BR) && Bt(t, e);
  }
  function Bt(t, e) {
    t._insertFakeRootElement(), t.insertionMode = N1, t._processToken(e);
  }
  function U5(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.HEAD ? (t._insertElement(e, L.HTML), t.headElement = t.openElements.current, t.insertionMode = S1) : Ut(t, e);
  }
  function q5(t, e) {
    var r = e.tagName;
    (r === s.HEAD || r === s.BODY || r === s.HTML || r === s.BR) && Ut(t, e);
  }
  function Ut(t, e) {
    t._insertFakeElement(s.HEAD), t.headElement = t.openElements.current, t.insertionMode = S1, t._processToken(e);
  }
  function T1(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.BASE || r === s.BASEFONT || r === s.BGSOUND || r === s.LINK || r === s.META ? t._appendElement(e, L.HTML) : r === s.TITLE ? t._switchToTextParsing(e, h.MODE.RCDATA) : r === s.NOSCRIPT || r === s.NOFRAMES || r === s.STYLE ? t._switchToTextParsing(e, h.MODE.RAWTEXT) : r === s.SCRIPT ? t._switchToTextParsing(e, h.MODE.SCRIPT_DATA) : r === s.TEMPLATE ? (t._insertTemplate(e, L.HTML), t.activeFormattingElements.insertMarker(), t.framesetOk = !1, t.insertionMode = k1, t._pushTmplInsertionMode(k1)) : r !== s.HEAD && qt(t, e);
  }
  function Ie(t, e) {
    var r = e.tagName;
    r === s.HEAD ? (t.openElements.pop(), t.insertionMode = O1) : r === s.BODY || r === s.BR || r === s.HTML ? qt(t, e) : r === s.TEMPLATE && t.openElements.tmplCount > 0 && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(s.TEMPLATE), t.activeFormattingElements.clearToLastMarker(), t._popTmplInsertionMode(), t._resetInsertionMode());
  }
  function qt(t, e) {
    t.openElements.pop(), t.insertionMode = O1, t._processToken(e);
  }
  function G5(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.BODY ? (t._insertElement(e, L.HTML), t.framesetOk = !1, t.insertionMode = u1) : r === s.FRAMESET ? (t._insertElement(e, L.HTML), t.insertionMode = I1) : r === s.BASE || r === s.BASEFONT || r === s.BGSOUND || r === s.LINK || r === s.META || r === s.NOFRAMES || r === s.SCRIPT || r === s.STYLE || r === s.TEMPLATE || r === s.TITLE ? (t.openElements.push(t.headElement), T1(t, e), t.openElements.remove(t.headElement)) : r !== s.HEAD && Gt(t, e);
  }
  function K5(t, e) {
    var r = e.tagName;
    r === s.BODY || r === s.HTML || r === s.BR ? Gt(t, e) : r === s.TEMPLATE && Ie(t, e);
  }
  function Gt(t, e) {
    t._insertFakeElement(s.BODY), t.insertionMode = u1, t._processToken(e);
  }
  function Ce(t, e) {
    t._reconstructActiveFormattingElements(), t._insertCharacters(e);
  }
  function Kt(t, e) {
    t._reconstructActiveFormattingElements(), t._insertCharacters(e), t.framesetOk = !1;
  }
  function z5(t, e) {
    t.openElements.tmplCount === 0 && t.treeAdapter.adoptAttributes(t.openElements.items[0], e.attrs);
  }
  function V5(t, e) {
    var r = t.openElements.tryPeekProperlyNestedBodyElement();
    r && t.openElements.tmplCount === 0 && (t.framesetOk = !1, t.treeAdapter.adoptAttributes(r, e.attrs));
  }
  function Y5(t, e) {
    var r = t.openElements.tryPeekProperlyNestedBodyElement();
    t.framesetOk && r && (t.treeAdapter.detachNode(r), t.openElements.popAllUpToHtmlElement(), t._insertElement(e, L.HTML), t.insertionMode = I1);
  }
  function ie(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML);
  }
  function j5(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement();
    var r = t.openElements.currentTagName;
    (r === s.H1 || r === s.H2 || r === s.H3 || r === s.H4 || r === s.H5 || r === s.H6) && t.openElements.pop(), t._insertElement(e, L.HTML);
  }
  function ya(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML), t.skipNextNewLine = !0, t.framesetOk = !1;
  }
  function W5(t, e) {
    var r = t.openElements.tmplCount > 0;
    (!t.formElement || r) && (t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML), r || (t.formElement = t.openElements.current));
  }
  function Q5(t, e) {
    t.framesetOk = !1;
    for (var r = e.tagName, n = t.openElements.stackTop; n >= 0; n--) {
      var i = t.openElements.items[n],
        o = t.treeAdapter.getTagName(i),
        a = null;
      if (r === s.LI && o === s.LI ? a = s.LI : (r === s.DD || r === s.DT) && (o === s.DD || o === s.DT) && (a = o), a) {
        t.openElements.generateImpliedEndTagsWithExclusion(a), t.openElements.popUntilTagNamePopped(a);
        break;
      }
      if (o !== s.ADDRESS && o !== s.DIV && o !== s.P && t._isSpecialElement(i)) break;
    }
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML);
  }
  function X5(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML), t.tokenizer.state = h.MODE.PLAINTEXT;
  }
  function $5(t, e) {
    t.openElements.hasInScope(s.BUTTON) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(s.BUTTON)), t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML), t.framesetOk = !1;
  }
  function J5(t, e) {
    var r = t.activeFormattingElements.getElementEntryInScopeWithTagName(s.A);
    r && (pe(t, e), t.openElements.remove(r.element), t.activeFormattingElements.removeEntry(r)), t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
  }
  function qe(t, e) {
    t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
  }
  function Z5(t, e) {
    t._reconstructActiveFormattingElements(), t.openElements.hasInScope(s.NOBR) && (pe(t, e), t._reconstructActiveFormattingElements()), t._insertElement(e, L.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
  }
  function Pa(t, e) {
    t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML), t.activeFormattingElements.insertMarker(), t.framesetOk = !1;
  }
  function eu(t, e) {
    t.treeAdapter.getDocumentMode(t.document) !== ke.DOCUMENT_MODE.QUIRKS && t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._insertElement(e, L.HTML), t.framesetOk = !1, t.insertionMode = i1;
  }
  function Ge(t, e) {
    t._reconstructActiveFormattingElements(), t._appendElement(e, L.HTML), t.framesetOk = !1;
  }
  function tu(t, e) {
    t._reconstructActiveFormattingElements(), t._appendElement(e, L.HTML);
    var r = h.getTokenAttr(e, Ga.TYPE);
    (!r || r.toLowerCase() !== Ka) && (t.framesetOk = !1);
  }
  function Ha(t, e) {
    t._appendElement(e, L.HTML);
  }
  function ru(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t.openElements.currentTagName === s.MENUITEM && t.openElements.pop(), t._appendElement(e, L.HTML), t.framesetOk = !1;
  }
  function nu(t, e) {
    e.tagName = s.IMG, Ge(t, e);
  }
  function iu(t, e) {
    t._insertElement(e, L.HTML), t.skipNextNewLine = !0, t.tokenizer.state = h.MODE.RCDATA, t.originalInsertionMode = t.insertionMode, t.framesetOk = !1, t.insertionMode = g1;
  }
  function su(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t._reconstructActiveFormattingElements(), t.framesetOk = !1, t._switchToTextParsing(e, h.MODE.RAWTEXT);
  }
  function ou(t, e) {
    t.framesetOk = !1, t._switchToTextParsing(e, h.MODE.RAWTEXT);
  }
  function Fa(t, e) {
    t._switchToTextParsing(e, h.MODE.RAWTEXT);
  }
  function au(t, e) {
    t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML), t.framesetOk = !1, t.insertionMode === i1 || t.insertionMode === C1 || t.insertionMode === l1 || t.insertionMode === p1 || t.insertionMode === v1 ? t.insertionMode = w1 : t.insertionMode = F1;
  }
  function wa(t, e) {
    t.openElements.currentTagName === s.OPTION && t.openElements.pop(), t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML);
  }
  function Ba(t, e) {
    t.openElements.hasInScope(s.RUBY) && t.openElements.generateImpliedEndTags(), t._insertElement(e, L.HTML);
  }
  function lu(t, e) {
    t.openElements.hasInScope(s.RUBY) && t.openElements.generateImpliedEndTagsWithExclusion(s.RTC), t._insertElement(e, L.HTML);
  }
  function uu(t, e) {
    t.openElements.currentTagName === s.MENUITEM && t.openElements.pop(), t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML);
  }
  function cu(t, e) {
    t.openElements.hasInButtonScope(s.P) && t._closePElement(), t.openElements.currentTagName === s.MENUITEM && t.openElements.pop(), t._insertElement(e, L.HTML);
  }
  function fu(t, e) {
    t._reconstructActiveFormattingElements(), z1.adjustTokenMathMLAttrs(e), z1.adjustTokenXMLAttrs(e), e.selfClosing ? t._appendElement(e, L.MATHML) : t._insertElement(e, L.MATHML);
  }
  function hu(t, e) {
    t._reconstructActiveFormattingElements(), z1.adjustTokenSVGAttrs(e), z1.adjustTokenXMLAttrs(e), e.selfClosing ? t._appendElement(e, L.SVG) : t._insertElement(e, L.SVG);
  }
  function L1(t, e) {
    t._reconstructActiveFormattingElements(), t._insertElement(e, L.HTML);
  }
  function m1(t, e) {
    var r = e.tagName;
    switch (r.length) {
      case 1:
        r === s.I || r === s.S || r === s.B || r === s.U ? qe(t, e) : r === s.P ? ie(t, e) : r === s.A ? J5(t, e) : L1(t, e);
        break;
      case 2:
        r === s.DL || r === s.OL || r === s.UL ? ie(t, e) : r === s.H1 || r === s.H2 || r === s.H3 || r === s.H4 || r === s.H5 || r === s.H6 ? j5(t, e) : r === s.LI || r === s.DD || r === s.DT ? Q5(t, e) : r === s.EM || r === s.TT ? qe(t, e) : r === s.BR ? Ge(t, e) : r === s.HR ? ru(t, e) : r === s.RB ? Ba(t, e) : r === s.RT || r === s.RP ? lu(t, e) : r !== s.TH && r !== s.TD && r !== s.TR && L1(t, e);
        break;
      case 3:
        r === s.DIV || r === s.DIR || r === s.NAV ? ie(t, e) : r === s.PRE ? ya(t, e) : r === s.BIG ? qe(t, e) : r === s.IMG || r === s.WBR ? Ge(t, e) : r === s.XMP ? su(t, e) : r === s.SVG ? hu(t, e) : r === s.RTC ? Ba(t, e) : r !== s.COL && L1(t, e);
        break;
      case 4:
        r === s.HTML ? z5(t, e) : r === s.BASE || r === s.LINK || r === s.META ? T1(t, e) : r === s.BODY ? V5(t, e) : r === s.MAIN ? ie(t, e) : r === s.FORM ? W5(t, e) : r === s.CODE || r === s.FONT ? qe(t, e) : r === s.NOBR ? Z5(t, e) : r === s.AREA ? Ge(t, e) : r === s.MATH ? fu(t, e) : r === s.MENU ? cu(t, e) : r !== s.HEAD && L1(t, e);
        break;
      case 5:
        r === s.STYLE || r === s.TITLE ? T1(t, e) : r === s.ASIDE ? ie(t, e) : r === s.SMALL ? qe(t, e) : r === s.TABLE ? eu(t, e) : r === s.EMBED ? Ge(t, e) : r === s.INPUT ? tu(t, e) : r === s.PARAM || r === s.TRACK ? Ha(t, e) : r === s.IMAGE ? nu(t, e) : r !== s.FRAME && r !== s.TBODY && r !== s.TFOOT && r !== s.THEAD && L1(t, e);
        break;
      case 6:
        r === s.SCRIPT ? T1(t, e) : r === s.CENTER || r === s.FIGURE || r === s.FOOTER || r === s.HEADER || r === s.HGROUP ? ie(t, e) : r === s.BUTTON ? $5(t, e) : r === s.STRIKE || r === s.STRONG ? qe(t, e) : r === s.APPLET || r === s.OBJECT ? Pa(t, e) : r === s.KEYGEN ? Ge(t, e) : r === s.SOURCE ? Ha(t, e) : r === s.IFRAME ? ou(t, e) : r === s.SELECT ? au(t, e) : r === s.OPTION ? wa(t, e) : L1(t, e);
        break;
      case 7:
        r === s.BGSOUND ? T1(t, e) : r === s.DETAILS || r === s.ADDRESS || r === s.ARTICLE || r === s.SECTION || r === s.SUMMARY ? ie(t, e) : r === s.LISTING ? ya(t, e) : r === s.MARQUEE ? Pa(t, e) : r === s.NOEMBED ? Fa(t, e) : r !== s.CAPTION && L1(t, e);
        break;
      case 8:
        r === s.BASEFONT ? T1(t, e) : r === s.MENUITEM ? uu(t, e) : r === s.FRAMESET ? Y5(t, e) : r === s.FIELDSET ? ie(t, e) : r === s.TEXTAREA ? iu(t, e) : r === s.TEMPLATE ? T1(t, e) : r === s.NOSCRIPT ? Fa(t, e) : r === s.OPTGROUP ? wa(t, e) : r !== s.COLGROUP && L1(t, e);
        break;
      case 9:
        r === s.PLAINTEXT ? X5(t, e) : L1(t, e);
        break;
      case 10:
        r === s.BLOCKQUOTE || r === s.FIGCAPTION ? ie(t, e) : L1(t, e);
        break;
      default:
        L1(t, e);
    }
  }
  function Tu(t) {
    t.openElements.hasInScope(s.BODY) && (t.insertionMode = H1);
  }
  function pu(t, e) {
    t.openElements.hasInScope(s.BODY) && (t.insertionMode = H1, t._processToken(e));
  }
  function Te(t, e) {
    var r = e.tagName;
    t.openElements.hasInScope(r) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(r));
  }
  function Eu(t) {
    var e = t.openElements.tmplCount > 0,
      r = t.formElement;
    e || (t.formElement = null), (r || e) && t.openElements.hasInScope(s.FORM) && (t.openElements.generateImpliedEndTags(), e ? t.openElements.popUntilTagNamePopped(s.FORM) : t.openElements.remove(r));
  }
  function mu(t) {
    t.openElements.hasInButtonScope(s.P) || t._insertFakeElement(s.P), t._closePElement();
  }
  function du(t) {
    t.openElements.hasInListItemScope(s.LI) && (t.openElements.generateImpliedEndTagsWithExclusion(s.LI), t.openElements.popUntilTagNamePopped(s.LI));
  }
  function _u(t, e) {
    var r = e.tagName;
    t.openElements.hasInScope(r) && (t.openElements.generateImpliedEndTagsWithExclusion(r), t.openElements.popUntilTagNamePopped(r));
  }
  function Au(t) {
    t.openElements.hasNumberedHeaderInScope() && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilNumberedHeaderPopped());
  }