function Ua(t, e) {
    var r = e.tagName;
    t.openElements.hasInScope(r) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(r), t.activeFormattingElements.clearToLastMarker());
  }
  function gu(t) {
    t._reconstructActiveFormattingElements(), t._insertFakeElement(s.BR), t.openElements.pop(), t.framesetOk = !1;
  }
  function y1(t, e) {
    for (var r = e.tagName, n = t.openElements.stackTop; n > 0; n--) {
      var i = t.openElements.items[n];
      if (t.treeAdapter.getTagName(i) === r) {
        t.openElements.generateImpliedEndTagsWithExclusion(r), t.openElements.popUntilElementPopped(i);
        break;
      }
      if (t._isSpecialElement(i)) break;
    }
  }
  function Kr(t, e) {
    var r = e.tagName;
    switch (r.length) {
      case 1:
        r === s.A || r === s.B || r === s.I || r === s.S || r === s.U ? pe(t, e) : r === s.P ? mu(t, e) : y1(t, e);
        break;
      case 2:
        r === s.DL || r === s.UL || r === s.OL ? Te(t, e) : r === s.LI ? du(t, e) : r === s.DD || r === s.DT ? _u(t, e) : r === s.H1 || r === s.H2 || r === s.H3 || r === s.H4 || r === s.H5 || r === s.H6 ? Au(t, e) : r === s.BR ? gu(t, e) : r === s.EM || r === s.TT ? pe(t, e) : y1(t, e);
        break;
      case 3:
        r === s.BIG ? pe(t, e) : r === s.DIR || r === s.DIV || r === s.NAV ? Te(t, e) : y1(t, e);
        break;
      case 4:
        r === s.BODY ? Tu(t, e) : r === s.HTML ? pu(t, e) : r === s.FORM ? Eu(t, e) : r === s.CODE || r === s.FONT || r === s.NOBR ? pe(t, e) : r === s.MAIN || r === s.MENU ? Te(t, e) : y1(t, e);
        break;
      case 5:
        r === s.ASIDE ? Te(t, e) : r === s.SMALL ? pe(t, e) : y1(t, e);
        break;
      case 6:
        r === s.CENTER || r === s.FIGURE || r === s.FOOTER || r === s.HEADER || r === s.HGROUP ? Te(t, e) : r === s.APPLET || r === s.OBJECT ? Ua(t, e) : r === s.STRIKE || r === s.STRONG ? pe(t, e) : y1(t, e);
        break;
      case 7:
        r === s.ADDRESS || r === s.ARTICLE || r === s.DETAILS || r === s.SECTION || r === s.SUMMARY ? Te(t, e) : r === s.MARQUEE ? Ua(t, e) : y1(t, e);
        break;
      case 8:
        r === s.FIELDSET ? Te(t, e) : r === s.TEMPLATE ? Ie(t, e) : y1(t, e);
        break;
      case 10:
        r === s.BLOCKQUOTE || r === s.FIGCAPTION ? Te(t, e) : y1(t, e);
        break;
      default:
        y1(t, e);
    }
  }
  function se(t, e) {
    t.tmplInsertionModeStackTop > -1 ? Wa(t, e) : t.stopped = !0;
  }
  function Nu(t, e) {
    e.tagName === s.SCRIPT && (t.pendingScript = t.openElements.current), t.openElements.pop(), t.insertionMode = t.originalInsertionMode;
  }
  function Su(t, e) {
    t.openElements.pop(), t.insertionMode = t.originalInsertionMode, t._processToken(e);
  }
  function zr(t, e) {
    var r = t.openElements.currentTagName;
    r === s.TABLE || r === s.TBODY || r === s.TFOOT || r === s.THEAD || r === s.TR ? (t.pendingCharacterTokens = [], t.hasNonWhitespacePendingCharacterToken = !1, t.originalInsertionMode = t.insertionMode, t.insertionMode = V1, t._processToken(e)) : A1(t, e);
  }
  function Ou(t, e) {
    t.openElements.clearBackToTableContext(), t.activeFormattingElements.insertMarker(), t._insertElement(e, L.HTML), t.insertionMode = C1;
  }
  function ku(t, e) {
    t.openElements.clearBackToTableContext(), t._insertElement(e, L.HTML), t.insertionMode = E1;
  }
  function Iu(t, e) {
    t.openElements.clearBackToTableContext(), t._insertFakeElement(s.COLGROUP), t.insertionMode = E1, t._processToken(e);
  }
  function Cu(t, e) {
    t.openElements.clearBackToTableContext(), t._insertElement(e, L.HTML), t.insertionMode = l1;
  }
  function vu(t, e) {
    t.openElements.clearBackToTableContext(), t._insertFakeElement(s.TBODY), t.insertionMode = l1, t._processToken(e);
  }
  function Ru(t, e) {
    t.openElements.hasInTableScope(s.TABLE) && (t.openElements.popUntilTagNamePopped(s.TABLE), t._resetInsertionMode(), t._processToken(e));
  }
  function xu(t, e) {
    var r = h.getTokenAttr(e, Ga.TYPE);
    r && r.toLowerCase() === Ka ? t._appendElement(e, L.HTML) : A1(t, e);
  }
  function bu(t, e) {
    !t.formElement && t.openElements.tmplCount === 0 && (t._insertElement(e, L.HTML), t.formElement = t.openElements.current, t.openElements.pop());
  }
  function Vr(t, e) {
    var r = e.tagName;
    switch (r.length) {
      case 2:
        r === s.TD || r === s.TH || r === s.TR ? vu(t, e) : A1(t, e);
        break;
      case 3:
        r === s.COL ? Iu(t, e) : A1(t, e);
        break;
      case 4:
        r === s.FORM ? bu(t, e) : A1(t, e);
        break;
      case 5:
        r === s.TABLE ? Ru(t, e) : r === s.STYLE ? T1(t, e) : r === s.TBODY || r === s.TFOOT || r === s.THEAD ? Cu(t, e) : r === s.INPUT ? xu(t, e) : A1(t, e);
        break;
      case 6:
        r === s.SCRIPT ? T1(t, e) : A1(t, e);
        break;
      case 7:
        r === s.CAPTION ? Ou(t, e) : A1(t, e);
        break;
      case 8:
        r === s.COLGROUP ? ku(t, e) : r === s.TEMPLATE ? T1(t, e) : A1(t, e);
        break;
      default:
        A1(t, e);
    }
  }
  function Yr(t, e) {
    var r = e.tagName;
    r === s.TABLE ? t.openElements.hasInTableScope(s.TABLE) && (t.openElements.popUntilTagNamePopped(s.TABLE), t._resetInsertionMode()) : r === s.TEMPLATE ? Ie(t, e) : r !== s.BODY && r !== s.CAPTION && r !== s.COL && r !== s.COLGROUP && r !== s.HTML && r !== s.TBODY && r !== s.TD && r !== s.TFOOT && r !== s.TH && r !== s.THEAD && r !== s.TR && A1(t, e);
  }
  function A1(t, e) {
    var r = t.fosterParentingEnabled;
    t.fosterParentingEnabled = !0, t._processTokenInBodyMode(e), t.fosterParentingEnabled = r;
  }
  function Mu(t, e) {
    t.pendingCharacterTokens.push(e);
  }
  function Du(t, e) {
    t.pendingCharacterTokens.push(e), t.hasNonWhitespacePendingCharacterToken = !0;
  }
  function Lu(t, e) {
    var r = 0;
    if (t.hasNonWhitespacePendingCharacterToken) for (; r < t.pendingCharacterTokens.length; r++) A1(t, t.pendingCharacterTokens[r]);else for (; r < t.pendingCharacterTokens.length; r++) t._insertCharacters(t.pendingCharacterTokens[r]);
    t.insertionMode = t.originalInsertionMode, t._processToken(e);
  }
  function yu(t, e) {
    var r = e.tagName;
    r === s.CAPTION || r === s.COL || r === s.COLGROUP || r === s.TBODY || r === s.TD || r === s.TFOOT || r === s.TH || r === s.THEAD || r === s.TR ? t.openElements.hasInTableScope(s.CAPTION) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(s.CAPTION), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = i1, t._processToken(e)) : m1(t, e);
  }
  function Pu(t, e) {
    var r = e.tagName;
    r === s.CAPTION || r === s.TABLE ? t.openElements.hasInTableScope(s.CAPTION) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(s.CAPTION), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = i1, r === s.TABLE && t._processToken(e)) : r !== s.BODY && r !== s.COL && r !== s.COLGROUP && r !== s.HTML && r !== s.TBODY && r !== s.TD && r !== s.TFOOT && r !== s.TH && r !== s.THEAD && r !== s.TR && Kr(t, e);
  }
  function Hu(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.COL ? t._appendElement(e, L.HTML) : r === s.TEMPLATE ? T1(t, e) : jr(t, e);
  }
  function Fu(t, e) {
    var r = e.tagName;
    r === s.COLGROUP ? t.openElements.currentTagName === s.COLGROUP && (t.openElements.pop(), t.insertionMode = i1) : r === s.TEMPLATE ? Ie(t, e) : r !== s.COL && jr(t, e);
  }
  function jr(t, e) {
    t.openElements.currentTagName === s.COLGROUP && (t.openElements.pop(), t.insertionMode = i1, t._processToken(e));
  }
  function wu(t, e) {
    var r = e.tagName;
    r === s.TR ? (t.openElements.clearBackToTableBodyContext(), t._insertElement(e, L.HTML), t.insertionMode = p1) : r === s.TH || r === s.TD ? (t.openElements.clearBackToTableBodyContext(), t._insertFakeElement(s.TR), t.insertionMode = p1, t._processToken(e)) : r === s.CAPTION || r === s.COL || r === s.COLGROUP || r === s.TBODY || r === s.TFOOT || r === s.THEAD ? t.openElements.hasTableBodyContextInTableScope() && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = i1, t._processToken(e)) : Vr(t, e);
  }
  function Bu(t, e) {
    var r = e.tagName;
    r === s.TBODY || r === s.TFOOT || r === s.THEAD ? t.openElements.hasInTableScope(r) && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = i1) : r === s.TABLE ? t.openElements.hasTableBodyContextInTableScope() && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = i1, t._processToken(e)) : (r !== s.BODY && r !== s.CAPTION && r !== s.COL && r !== s.COLGROUP || r !== s.HTML && r !== s.TD && r !== s.TH && r !== s.TR) && Yr(t, e);
  }
  function Uu(t, e) {
    var r = e.tagName;
    r === s.TH || r === s.TD ? (t.openElements.clearBackToTableRowContext(), t._insertElement(e, L.HTML), t.insertionMode = v1, t.activeFormattingElements.insertMarker()) : r === s.CAPTION || r === s.COL || r === s.COLGROUP || r === s.TBODY || r === s.TFOOT || r === s.THEAD || r === s.TR ? t.openElements.hasInTableScope(s.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = l1, t._processToken(e)) : Vr(t, e);
  }
  function qu(t, e) {
    var r = e.tagName;
    r === s.TR ? t.openElements.hasInTableScope(s.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = l1) : r === s.TABLE ? t.openElements.hasInTableScope(s.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = l1, t._processToken(e)) : r === s.TBODY || r === s.TFOOT || r === s.THEAD ? (t.openElements.hasInTableScope(r) || t.openElements.hasInTableScope(s.TR)) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = l1, t._processToken(e)) : (r !== s.BODY && r !== s.CAPTION && r !== s.COL && r !== s.COLGROUP || r !== s.HTML && r !== s.TD && r !== s.TH) && Yr(t, e);
  }
  function Gu(t, e) {
    var r = e.tagName;
    r === s.CAPTION || r === s.COL || r === s.COLGROUP || r === s.TBODY || r === s.TD || r === s.TFOOT || r === s.TH || r === s.THEAD || r === s.TR ? (t.openElements.hasInTableScope(s.TD) || t.openElements.hasInTableScope(s.TH)) && (t._closeTableCell(), t._processToken(e)) : m1(t, e);
  }
  function Ku(t, e) {
    var r = e.tagName;
    r === s.TD || r === s.TH ? t.openElements.hasInTableScope(r) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(r), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = p1) : r === s.TABLE || r === s.TBODY || r === s.TFOOT || r === s.THEAD || r === s.TR ? t.openElements.hasInTableScope(r) && (t._closeTableCell(), t._processToken(e)) : r !== s.BODY && r !== s.CAPTION && r !== s.COL && r !== s.COLGROUP && r !== s.HTML && Kr(t, e);
  }
  function Ya(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.OPTION ? (t.openElements.currentTagName === s.OPTION && t.openElements.pop(), t._insertElement(e, L.HTML)) : r === s.OPTGROUP ? (t.openElements.currentTagName === s.OPTION && t.openElements.pop(), t.openElements.currentTagName === s.OPTGROUP && t.openElements.pop(), t._insertElement(e, L.HTML)) : r === s.INPUT || r === s.KEYGEN || r === s.TEXTAREA || r === s.SELECT ? t.openElements.hasInSelectScope(s.SELECT) && (t.openElements.popUntilTagNamePopped(s.SELECT), t._resetInsertionMode(), r !== s.SELECT && t._processToken(e)) : (r === s.SCRIPT || r === s.TEMPLATE) && T1(t, e);
  }
  function ja(t, e) {
    var r = e.tagName;
    if (r === s.OPTGROUP) {
      var n = t.openElements.items[t.openElements.stackTop - 1],
        i = n && t.treeAdapter.getTagName(n);
      t.openElements.currentTagName === s.OPTION && i === s.OPTGROUP && t.openElements.pop(), t.openElements.currentTagName === s.OPTGROUP && t.openElements.pop();
    } else r === s.OPTION ? t.openElements.currentTagName === s.OPTION && t.openElements.pop() : r === s.SELECT && t.openElements.hasInSelectScope(s.SELECT) ? (t.openElements.popUntilTagNamePopped(s.SELECT), t._resetInsertionMode()) : r === s.TEMPLATE && Ie(t, e);
  }
  function zu(t, e) {
    var r = e.tagName;
    r === s.CAPTION || r === s.TABLE || r === s.TBODY || r === s.TFOOT || r === s.THEAD || r === s.TR || r === s.TD || r === s.TH ? (t.openElements.popUntilTagNamePopped(s.SELECT), t._resetInsertionMode(), t._processToken(e)) : Ya(t, e);
  }
  function Vu(t, e) {
    var r = e.tagName;
    r === s.CAPTION || r === s.TABLE || r === s.TBODY || r === s.TFOOT || r === s.THEAD || r === s.TR || r === s.TD || r === s.TH ? t.openElements.hasInTableScope(r) && (t.openElements.popUntilTagNamePopped(s.SELECT), t._resetInsertionMode(), t._processToken(e)) : ja(t, e);
  }
  function Yu(t, e) {
    var r = e.tagName;
    if (r === s.BASE || r === s.BASEFONT || r === s.BGSOUND || r === s.LINK || r === s.META || r === s.NOFRAMES || r === s.SCRIPT || r === s.STYLE || r === s.TEMPLATE || r === s.TITLE) T1(t, e);else {
      var n = Y1[r] || u1;
      t._popTmplInsertionMode(), t._pushTmplInsertionMode(n), t.insertionMode = n, t._processToken(e);
    }
  }
  function ju(t, e) {
    e.tagName === s.TEMPLATE && Ie(t, e);
  }
  function Wa(t, e) {
    t.openElements.tmplCount > 0 ? (t.openElements.popUntilTagNamePopped(s.TEMPLATE), t.activeFormattingElements.clearToLastMarker(), t._popTmplInsertionMode(), t._resetInsertionMode(), t._processToken(e)) : t.stopped = !0;
  }
  function Wu(t, e) {
    e.tagName === s.HTML ? m1(t, e) : Wr(t, e);
  }
  function Qu(t, e) {
    e.tagName === s.HTML ? t.fragmentContext || (t.insertionMode = $1) : Wr(t, e);
  }
  function Wr(t, e) {
    t.insertionMode = u1, t._processToken(e);
  }
  function Xu(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.FRAMESET ? t._insertElement(e, L.HTML) : r === s.FRAME ? t._appendElement(e, L.HTML) : r === s.NOFRAMES && T1(t, e);
  }
  function $u(t, e) {
    e.tagName === s.FRAMESET && !t.openElements.isRootHtmlElementCurrent() && (t.openElements.pop(), !t.fragmentContext && t.openElements.currentTagName !== s.FRAMESET && (t.insertionMode = Q1));
  }
  function Ju(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.NOFRAMES && T1(t, e);
  }
  function Zu(t, e) {
    e.tagName === s.HTML && (t.insertionMode = X1);
  }
  function ec(t, e) {
    e.tagName === s.HTML ? m1(t, e) : zt(t, e);
  }
  function zt(t, e) {
    t.insertionMode = u1, t._processToken(e);
  }
  function tc(t, e) {
    var r = e.tagName;
    r === s.HTML ? m1(t, e) : r === s.NOFRAMES && T1(t, e);
  }
  function rc(t, e) {
    e.chars = C5.REPLACEMENT_CHARACTER, t._insertCharacters(e);
  }
  function nc(t, e) {
    t._insertCharacters(e), t.framesetOk = !1;
  }
  function ic(t, e) {
    if (z1.causesExit(e) && !t.fragmentContext) {
      for (; t.treeAdapter.getNamespaceURI(t.openElements.current) !== L.HTML && !t._isIntegrationPoint(t.openElements.current);) t.openElements.pop();
      t._processToken(e);
    } else {
      var r = t._getAdjustedCurrentElement(),
        n = t.treeAdapter.getNamespaceURI(r);
      n === L.MATHML ? z1.adjustTokenMathMLAttrs(e) : n === L.SVG && (z1.adjustTokenSVGTagName(e), z1.adjustTokenSVGAttrs(e)), z1.adjustTokenXMLAttrs(e), e.selfClosing ? t._appendElement(e, n) : t._insertElement(e, n);
    }
  }
  function sc(t, e) {
    for (var r = t.openElements.stackTop; r > 0; r--) {
      var n = t.openElements.items[r];
      if (t.treeAdapter.getNamespaceURI(n) === L.HTML) {
        t._processToken(e);
        break;
      }
      if (t.treeAdapter.getTagName(n).toLowerCase() === e.tagName) {
        t.openElements.popUntilElementPopped(n);
        break;
      }
    }
  }