function mD1(t, e) {
  switch (e.tagID) {
    case rn.COLGROUP:
      {
        t.openElements.currentTagId === rn.COLGROUP && (t.openElements.pop(), t.insertionMode = Po.IN_TABLE);
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    case rn.COL:
      break;
    default:
      y6r(t, e);
  }
}
function y6r(t, e) {
  t.openElements.currentTagId === rn.COLGROUP && (t.openElements.pop(), t.insertionMode = Po.IN_TABLE, t._processToken(e));
}
function S6r(t, e) {
  switch (e.tagID) {
    case rn.TR:
      {
        t.openElements.clearBackToTableBodyContext(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_ROW;
        break;
      }
    case rn.TH:
    case rn.TD:
      {
        t.openElements.clearBackToTableBodyContext(), t._insertFakeElement(ql.TR, rn.TR), t.insertionMode = Po.IN_ROW, k6r(t, e);
        break;
      }
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
      {
        t.openElements.hasTableBodyContextInTableScope() && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE, dSn(t, e));
        break;
      }
    default:
      dSn(t, e);
  }
}
function fpa(t, e) {
  const n = e.tagID;
  switch (e.tagID) {
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
      {
        t.openElements.hasInTableScope(n) && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE);
        break;
      }
    case rn.TABLE:
      {
        t.openElements.hasTableBodyContextInTableScope() && (t.openElements.clearBackToTableBodyContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE, omi(t, e));
        break;
      }
    case rn.BODY:
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.HTML:
    case rn.TD:
    case rn.TH:
    case rn.TR:
      break;
    default:
      omi(t, e);
  }
}
function k6r(t, e) {
  switch (e.tagID) {
    case rn.TH:
    case rn.TD:
      {
        t.openElements.clearBackToTableRowContext(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_CELL, t.activeFormattingElements.insertMarker();
        break;
      }
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
    case rn.TR:
      {
        t.openElements.hasInTableScope(rn.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE_BODY, S6r(t, e));
        break;
      }
    default:
      dSn(t, e);
  }
}
function kMh(t, e) {
  switch (e.tagID) {
    case rn.TR:
      {
        t.openElements.hasInTableScope(rn.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE_BODY);
        break;
      }
    case rn.TABLE:
      {
        t.openElements.hasInTableScope(rn.TR) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE_BODY, fpa(t, e));
        break;
      }
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
      {
        (t.openElements.hasInTableScope(e.tagID) || t.openElements.hasInTableScope(rn.TR)) && (t.openElements.clearBackToTableRowContext(), t.openElements.pop(), t.insertionMode = Po.IN_TABLE_BODY, fpa(t, e));
        break;
      }
    case rn.BODY:
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.HTML:
    case rn.TD:
    case rn.TH:
      break;
    default:
      omi(t, e);
  }
}
function fD1(t, e) {
  const n = e.tagID;
  bpa.has(n) ? (t.openElements.hasInTableScope(rn.TD) || t.openElements.hasInTableScope(rn.TH)) && (t._closeTableCell(), k6r(t, e)) : qoe(t, e);
}
function gD1(t, e) {
  const n = e.tagID;
  switch (n) {
    case rn.TD:
    case rn.TH:
      {
        t.openElements.hasInTableScope(n) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(n), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = Po.IN_ROW);
        break;
      }
    case rn.TABLE:
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
    case rn.TR:
      {
        t.openElements.hasInTableScope(n) && (t._closeTableCell(), kMh(t, e));
        break;
      }
    case rn.BODY:
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.HTML:
      break;
    default:
      b6r(t, e);
  }
}
function wMh(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.OPTION:
      {
        t.openElements.currentTagId === rn.OPTION && t.openElements.pop(), t._insertElement(e, op.HTML);
        break;
      }
    case rn.OPTGROUP:
      {
        t.openElements.currentTagId === rn.OPTION && t.openElements.pop(), t.openElements.currentTagId === rn.OPTGROUP && t.openElements.pop(), t._insertElement(e, op.HTML);
        break;
      }
    case rn.HR:
      {
        t.openElements.currentTagId === rn.OPTION && t.openElements.pop(), t.openElements.currentTagId === rn.OPTGROUP && t.openElements.pop(), t._appendElement(e, op.HTML), e.ackSelfClosing = !0;
        break;
      }
    case rn.INPUT:
    case rn.KEYGEN:
    case rn.TEXTAREA:
    case rn.SELECT:
      {
        t.openElements.hasInSelectScope(rn.SELECT) && (t.openElements.popUntilTagNamePopped(rn.SELECT), t._resetInsertionMode(), e.tagID !== rn.SELECT && t._processStartTag(e));
        break;
      }
    case rn.SCRIPT:
    case rn.TEMPLATE:
      {
        h5e(t, e);
        break;
      }
    default:
  }
}
function CMh(t, e) {
  switch (e.tagID) {
    case rn.OPTGROUP:
      {
        t.openElements.stackTop > 0 && t.openElements.currentTagId === rn.OPTION && t.openElements.tagIDs[t.openElements.stackTop - 1] === rn.OPTGROUP && t.openElements.pop(), t.openElements.currentTagId === rn.OPTGROUP && t.openElements.pop();
        break;
      }
    case rn.OPTION:
      {
        t.openElements.currentTagId === rn.OPTION && t.openElements.pop();
        break;
      }
    case rn.SELECT:
      {
        t.openElements.hasInSelectScope(rn.SELECT) && (t.openElements.popUntilTagNamePopped(rn.SELECT), t._resetInsertionMode());
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    default:
  }
}
function vD1(t, e) {
  const n = e.tagID;
  n === rn.CAPTION || n === rn.TABLE || n === rn.TBODY || n === rn.TFOOT || n === rn.THEAD || n === rn.TR || n === rn.TD || n === rn.TH ? (t.openElements.popUntilTagNamePopped(rn.SELECT), t._resetInsertionMode(), t._processStartTag(e)) : wMh(t, e);
}
function _D1(t, e) {
  const n = e.tagID;
  n === rn.CAPTION || n === rn.TABLE || n === rn.TBODY || n === rn.TFOOT || n === rn.THEAD || n === rn.TR || n === rn.TD || n === rn.TH ? t.openElements.hasInTableScope(n) && (t.openElements.popUntilTagNamePopped(rn.SELECT), t._resetInsertionMode(), t.onEndTag(e)) : CMh(t, e);
}
function bD1(t, e) {
  switch (e.tagID) {
    case rn.BASE:
    case rn.BASEFONT:
    case rn.BGSOUND:
    case rn.LINK:
    case rn.META:
    case rn.NOFRAMES:
    case rn.SCRIPT:
    case rn.STYLE:
    case rn.TEMPLATE:
    case rn.TITLE:
      {
        h5e(t, e);
        break;
      }
    case rn.CAPTION:
    case rn.COLGROUP:
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
      {
        t.tmplInsertionModeStack[0] = Po.IN_TABLE, t.insertionMode = Po.IN_TABLE, dSn(t, e);
        break;
      }
    case rn.COL:
      {
        t.tmplInsertionModeStack[0] = Po.IN_COLUMN_GROUP, t.insertionMode = Po.IN_COLUMN_GROUP, mpa(t, e);
        break;
      }
    case rn.TR:
      {
        t.tmplInsertionModeStack[0] = Po.IN_TABLE_BODY, t.insertionMode = Po.IN_TABLE_BODY, S6r(t, e);
        break;
      }
    case rn.TD:
    case rn.TH:
      {
        t.tmplInsertionModeStack[0] = Po.IN_ROW, t.insertionMode = Po.IN_ROW, k6r(t, e);
        break;
      }
    default:
      t.tmplInsertionModeStack[0] = Po.IN_BODY, t.insertionMode = Po.IN_BODY, qoe(t, e);
  }
}
function yD1(t, e) {
  e.tagID === rn.TEMPLATE && Ojt(t, e);
}
function TMh(t, e) {
  t.openElements.tmplCount > 0 ? (t.openElements.popUntilTagNamePopped(rn.TEMPLATE), t.activeFormattingElements.clearToLastMarker(), t.tmplInsertionModeStack.shift(), t._resetInsertionMode(), t.onEof(e)) : hpa(t, e);
}
function SD1(t, e) {
  e.tagID === rn.HTML ? qoe(t, e) : w6r(t, e);
}
function EMh(t, e) {
  var n;
  if (e.tagID === rn.HTML) {
    if (t.fragmentContext || (t.insertionMode = Po.AFTER_AFTER_BODY), t.options.sourceCodeLocationInfo && t.openElements.tagIDs[0] === rn.HTML) {
      t._setEndLocation(t.openElements.items[0], e);
      const i = t.openElements.items[1];
      i && !(!((n = t.treeAdapter.getNodeSourceCodeLocation(i)) === null || n === void 0) && n.endTag) && t._setEndLocation(i, e);
    }
  } else w6r(t, e);
}
function w6r(t, e) {
  t.insertionMode = Po.IN_BODY, _6r(t, e);
}
function kD1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.FRAMESET:
      {
        t._insertElement(e, op.HTML);
        break;
      }
    case rn.FRAME:
      {
        t._appendElement(e, op.HTML), e.ackSelfClosing = !0;
        break;
      }
    case rn.NOFRAMES:
      {
        h5e(t, e);
        break;
      }
    default:
  }
}
function wD1(t, e) {
  e.tagID === rn.FRAMESET && !t.openElements.isRootHtmlElementCurrent() && (t.openElements.pop(), !t.fragmentContext && t.openElements.currentTagId !== rn.FRAMESET && (t.insertionMode = Po.AFTER_FRAMESET));
}
function CD1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.NOFRAMES:
      {
        h5e(t, e);
        break;
      }
    default:
  }
}
function TD1(t, e) {
  e.tagID === rn.HTML && (t.insertionMode = Po.AFTER_AFTER_FRAMESET);
}
function ED1(t, e) {
  e.tagID === rn.HTML ? qoe(t, e) : C6r(t, e);
}
function C6r(t, e) {
  t.insertionMode = Po.IN_BODY, _6r(t, e);
}
function ID1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.NOFRAMES:
      {
        h5e(t, e);
        break;
      }
    default:
  }
}
function xD1(t, e) {
  e.chars = T4, t._insertCharacters(e);
}
function AD1(t, e) {
  t._insertCharacters(e), t.framesetOk = !1;
}
function IMh(t) {
  for (; t.treeAdapter.getNamespaceURI(t.openElements.current) !== op.HTML && t.openElements.currentTagId !== void 0 && !t._isIntegrationPoint(t.openElements.currentTagId, t.openElements.current);) t.openElements.pop();
}
function RD1(t, e) {
  if (YP1(e)) IMh(t), t._startTagOutsideForeignContent(e);else {
    const n = t._getAdjustedCurrentElement(),
      i = t.treeAdapter.getNamespaceURI(n);
    i === op.MATHML ? iMh(e) : i === op.SVG && (XP1(e), rMh(e)), lpa(e), e.selfClosing ? t._appendElement(e, i) : t._insertElement(e, i), e.ackSelfClosing = !0;
  }
}
function PD1(t, e) {
  if (e.tagID === rn.P || e.tagID === rn.BR) {
    IMh(t), t._endTagOutsideForeignContent(e);
    return;
  }
  for (let n = t.openElements.stackTop; n > 0; n--) {
    const i = t.openElements.items[n];
    if (t.treeAdapter.getNamespaceURI(i) === op.HTML) {
      t._endTagOutsideForeignContent(e);
      break;
    }
    const r = t.treeAdapter.getTagName(i);
    if (r.toLowerCase() === e.tagName) {
      e.tagName = r, t.openElements.shortenToLength(n);
      break;
    }
  }
}