function tRe(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.COL:
      {
        r._appendElement(e, di.HTML), e.ackSelfClosing = !0;
        break;
      }
    case be.TEMPLATE:
      {
        G4(r, e);
        break;
      }
    default:
      Ofe(r, e);
  }
}
function llr(r, e) {
  switch (e.tagID) {
    case be.COLGROUP:
      {
        r.openElements.currentTagId === be.COLGROUP && (r.openElements.pop(), r.insertionMode = an.IN_TABLE);
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    case be.COL:
      break;
    default:
      Ofe(r, e);
  }
}
function Ofe(r, e) {
  r.openElements.currentTagId === be.COLGROUP && (r.openElements.pop(), r.insertionMode = an.IN_TABLE, r._processToken(e));
}
function zfe(r, e) {
  switch (e.tagID) {
    case be.TR:
      {
        r.openElements.clearBackToTableBodyContext(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_ROW;
        break;
      }
    case be.TH:
    case be.TD:
      {
        r.openElements.clearBackToTableBodyContext(), r._insertFakeElement(Gn.TR, be.TR), r.insertionMode = an.IN_ROW, Bfe(r, e);
        break;
      }
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
      {
        r.openElements.hasTableBodyContextInTableScope() && (r.openElements.clearBackToTableBodyContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE, OB(r, e));
        break;
      }
    default:
      OB(r, e);
  }
}
function nRe(r, e) {
  const a = e.tagID;
  switch (e.tagID) {
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
      {
        r.openElements.hasInTableScope(a) && (r.openElements.clearBackToTableBodyContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE);
        break;
      }
    case be.TABLE:
      {
        r.openElements.hasTableBodyContextInTableScope() && (r.openElements.clearBackToTableBodyContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE, yJ(r, e));
        break;
      }
    case be.BODY:
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.HTML:
    case be.TD:
    case be.TH:
    case be.TR:
      break;
    default:
      yJ(r, e);
  }
}
function Bfe(r, e) {
  switch (e.tagID) {
    case be.TH:
    case be.TD:
      {
        r.openElements.clearBackToTableRowContext(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_CELL, r.activeFormattingElements.insertMarker();
        break;
      }
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
    case be.TR:
      {
        r.openElements.hasInTableScope(be.TR) && (r.openElements.clearBackToTableRowContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE_BODY, zfe(r, e));
        break;
      }
    default:
      OB(r, e);
  }
}
function FRt(r, e) {
  switch (e.tagID) {
    case be.TR:
      {
        r.openElements.hasInTableScope(be.TR) && (r.openElements.clearBackToTableRowContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE_BODY);
        break;
      }
    case be.TABLE:
      {
        r.openElements.hasInTableScope(be.TR) && (r.openElements.clearBackToTableRowContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE_BODY, nRe(r, e));
        break;
      }
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
      {
        (r.openElements.hasInTableScope(e.tagID) || r.openElements.hasInTableScope(be.TR)) && (r.openElements.clearBackToTableRowContext(), r.openElements.pop(), r.insertionMode = an.IN_TABLE_BODY, nRe(r, e));
        break;
      }
    case be.BODY:
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.HTML:
    case be.TD:
    case be.TH:
      break;
    default:
      yJ(r, e);
  }
}
function ulr(r, e) {
  const a = e.tagID;
  ZRt.has(a) ? (r.openElements.hasInTableScope(be.TD) || r.openElements.hasInTableScope(be.TH)) && (r._closeTableCell(), Bfe(r, e)) : S0(r, e);
}
function dlr(r, e) {
  const a = e.tagID;
  switch (a) {
    case be.TD:
    case be.TH:
      {
        r.openElements.hasInTableScope(a) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(a), r.activeFormattingElements.clearToLastMarker(), r.insertionMode = an.IN_ROW);
        break;
      }
    case be.TABLE:
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
    case be.TR:
      {
        r.openElements.hasInTableScope(a) && (r._closeTableCell(), FRt(r, e));
        break;
      }
    case be.BODY:
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.HTML:
      break;
    default:
      Ffe(r, e);
  }
}
function ORt(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.OPTION:
      {
        r.openElements.currentTagId === be.OPTION && r.openElements.pop(), r._insertElement(e, di.HTML);
        break;
      }
    case be.OPTGROUP:
      {
        r.openElements.currentTagId === be.OPTION && r.openElements.pop(), r.openElements.currentTagId === be.OPTGROUP && r.openElements.pop(), r._insertElement(e, di.HTML);
        break;
      }
    case be.HR:
      {
        r.openElements.currentTagId === be.OPTION && r.openElements.pop(), r.openElements.currentTagId === be.OPTGROUP && r.openElements.pop(), r._appendElement(e, di.HTML), e.ackSelfClosing = !0;
        break;
      }
    case be.INPUT:
    case be.KEYGEN:
    case be.TEXTAREA:
    case be.SELECT:
      {
        r.openElements.hasInSelectScope(be.SELECT) && (r.openElements.popUntilTagNamePopped(be.SELECT), r._resetInsertionMode(), e.tagID !== be.SELECT && r._processStartTag(e));
        break;
      }
    case be.SCRIPT:
    case be.TEMPLATE:
      {
        G4(r, e);
        break;
      }
    default:
  }
}
function zRt(r, e) {
  switch (e.tagID) {
    case be.OPTGROUP:
      {
        r.openElements.stackTop > 0 && r.openElements.currentTagId === be.OPTION && r.openElements.tagIDs[r.openElements.stackTop - 1] === be.OPTGROUP && r.openElements.pop(), r.openElements.currentTagId === be.OPTGROUP && r.openElements.pop();
        break;
      }
    case be.OPTION:
      {
        r.openElements.currentTagId === be.OPTION && r.openElements.pop();
        break;
      }
    case be.SELECT:
      {
        r.openElements.hasInSelectScope(be.SELECT) && (r.openElements.popUntilTagNamePopped(be.SELECT), r._resetInsertionMode());
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    default:
  }
}
function plr(r, e) {
  const a = e.tagID;
  a === be.CAPTION || a === be.TABLE || a === be.TBODY || a === be.TFOOT || a === be.THEAD || a === be.TR || a === be.TD || a === be.TH ? (r.openElements.popUntilTagNamePopped(be.SELECT), r._resetInsertionMode(), r._processStartTag(e)) : ORt(r, e);
}
function mlr(r, e) {
  const a = e.tagID;
  a === be.CAPTION || a === be.TABLE || a === be.TBODY || a === be.TFOOT || a === be.THEAD || a === be.TR || a === be.TD || a === be.TH ? r.openElements.hasInTableScope(a) && (r.openElements.popUntilTagNamePopped(be.SELECT), r._resetInsertionMode(), r.onEndTag(e)) : zRt(r, e);
}
function flr(r, e) {
  switch (e.tagID) {
    case be.BASE:
    case be.BASEFONT:
    case be.BGSOUND:
    case be.LINK:
    case be.META:
    case be.NOFRAMES:
    case be.SCRIPT:
    case be.STYLE:
    case be.TEMPLATE:
    case be.TITLE:
      {
        G4(r, e);
        break;
      }
    case be.CAPTION:
    case be.COLGROUP:
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
      {
        r.tmplInsertionModeStack[0] = an.IN_TABLE, r.insertionMode = an.IN_TABLE, OB(r, e);
        break;
      }
    case be.COL:
      {
        r.tmplInsertionModeStack[0] = an.IN_COLUMN_GROUP, r.insertionMode = an.IN_COLUMN_GROUP, tRe(r, e);
        break;
      }
    case be.TR:
      {
        r.tmplInsertionModeStack[0] = an.IN_TABLE_BODY, r.insertionMode = an.IN_TABLE_BODY, zfe(r, e);
        break;
      }
    case be.TD:
    case be.TH:
      {
        r.tmplInsertionModeStack[0] = an.IN_ROW, r.insertionMode = an.IN_ROW, Bfe(r, e);
        break;
      }
    default:
      r.tmplInsertionModeStack[0] = an.IN_BODY, r.insertionMode = an.IN_BODY, S0(r, e);
  }
}
function hlr(r, e) {
  e.tagID === be.TEMPLATE && hP(r, e);
}
function BRt(r, e) {
  r.openElements.tmplCount > 0 ? (r.openElements.popUntilTagNamePopped(be.TEMPLATE), r.activeFormattingElements.clearToLastMarker(), r.tmplInsertionModeStack.shift(), r._resetInsertionMode(), r.onEof(e)) : QNe(r, e);
}
function glr(r, e) {
  e.tagID === be.HTML ? S0(r, e) : qfe(r, e);
}
function qRt(r, e) {
  var a;
  if (e.tagID === be.HTML) {
    if (r.fragmentContext || (r.insertionMode = an.AFTER_AFTER_BODY), r.options.sourceCodeLocationInfo && r.openElements.tagIDs[0] === be.HTML) {
      r._setEndLocation(r.openElements.items[0], e);
      const s = r.openElements.items[1];
      s && !(!((a = r.treeAdapter.getNodeSourceCodeLocation(s)) === null || a === void 0) && a.endTag) && r._setEndLocation(s, e);
    }
  } else qfe(r, e);
}
function qfe(r, e) {
  r.insertionMode = an.IN_BODY, Dfe(r, e);
}
function blr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.FRAMESET:
      {
        r._insertElement(e, di.HTML);
        break;
      }
    case be.FRAME:
      {
        r._appendElement(e, di.HTML), e.ackSelfClosing = !0;
        break;
      }
    case be.NOFRAMES:
      {
        G4(r, e);
        break;
      }
    default:
  }
}
function ylr(r, e) {
  e.tagID === be.FRAMESET && !r.openElements.isRootHtmlElementCurrent() && (r.openElements.pop(), !r.fragmentContext && r.openElements.currentTagId !== be.FRAMESET && (r.insertionMode = an.AFTER_FRAMESET));
}
function wlr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.NOFRAMES:
      {
        G4(r, e);
        break;
      }
    default:
  }
}
function _lr(r, e) {
  e.tagID === be.HTML && (r.insertionMode = an.AFTER_AFTER_FRAMESET);
}
function vlr(r, e) {
  e.tagID === be.HTML ? S0(r, e) : Ufe(r, e);
}
function Ufe(r, e) {
  r.insertionMode = an.IN_BODY, Dfe(r, e);
}
function klr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.NOFRAMES:
      {
        G4(r, e);
        break;
      }
    default:
  }
}
function xlr(r, e) {
  e.chars = dm, r._insertCharacters(e);
}
function Clr(r, e) {
  r._insertCharacters(e), r.framesetOk = !1;
}
function URt(r) {
  for (; r.treeAdapter.getNamespaceURI(r.openElements.current) !== di.HTML && r.openElements.currentTagId !== void 0 && !r._isIntegrationPoint(r.openElements.currentTagId, r.openElements.current);) r.openElements.pop();
}
function Slr(r, e) {
  if (Dsr(e)) URt(r), r._startTagOutsideForeignContent(e);else {
    const a = r._getAdjustedCurrentElement(),
      s = r.treeAdapter.getNamespaceURI(a);
    s === di.MATHML ? SRt(e) : s === di.SVG && (Fsr(e), ERt(e)), XNe(e), e.selfClosing ? r._appendElement(e, s) : r._insertElement(e, s), e.ackSelfClosing = !0;
  }
}
function Elr(r, e) {
  if (e.tagID === be.P || e.tagID === be.BR) {
    URt(r), r._endTagOutsideForeignContent(e);
    return;
  }
  for (let a = r.openElements.stackTop; a > 0; a--) {
    const s = r.openElements.items[a];
    if (r.treeAdapter.getNamespaceURI(s) === di.HTML) {
      r._endTagOutsideForeignContent(e);
      break;
    }
    const l = r.treeAdapter.getTagName(s);
    if (l.toLowerCase() === e.tagName) {
      e.tagName = l, r.openElements.shortenToLength(a);
      break;
    }
  }
}