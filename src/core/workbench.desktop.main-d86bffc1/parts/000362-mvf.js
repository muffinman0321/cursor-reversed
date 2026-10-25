function mvf(e, t) {
  switch (t.tagID) {
    case Ut.COLGROUP:
      {
        e.openElements.currentTagId === Ut.COLGROUP && (e.openElements.pop(), e.insertionMode = Cs.IN_TABLE);
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    case Ut.COL:
      break;
    default:
      BDi(e, t);
  }
}
function BDi(e, t) {
  e.openElements.currentTagId === Ut.COLGROUP && (e.openElements.pop(), e.insertionMode = Cs.IN_TABLE, e._processToken(t));
}
function UDi(e, t) {
  switch (t.tagID) {
    case Ut.TR:
      {
        e.openElements.clearBackToTableBodyContext(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_ROW;
        break;
      }
    case Ut.TH:
    case Ut.TD:
      {
        e.openElements.clearBackToTableBodyContext(), e._insertFakeElement(fa.TR, Ut.TR), e.insertionMode = Cs.IN_ROW, $Di(e, t);
        break;
      }
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
      {
        e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE, tUt(e, t));
        break;
      }
    default:
      tUt(e, t);
  }
}
function F0s(e, t) {
  const n = t.tagID;
  switch (t.tagID) {
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
      {
        e.openElements.hasInTableScope(n) && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE);
        break;
      }
    case Ut.TABLE:
      {
        e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE, yTn(e, t));
        break;
      }
    case Ut.BODY:
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.HTML:
    case Ut.TD:
    case Ut.TH:
    case Ut.TR:
      break;
    default:
      yTn(e, t);
  }
}
function $Di(e, t) {
  switch (t.tagID) {
    case Ut.TH:
    case Ut.TD:
      {
        e.openElements.clearBackToTableRowContext(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_CELL, e.activeFormattingElements.insertMarker();
        break;
      }
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
    case Ut.TR:
      {
        e.openElements.hasInTableScope(Ut.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE_BODY, UDi(e, t));
        break;
      }
    default:
      tUt(e, t);
  }
}
function Zxl(e, t) {
  switch (t.tagID) {
    case Ut.TR:
      {
        e.openElements.hasInTableScope(Ut.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE_BODY);
        break;
      }
    case Ut.TABLE:
      {
        e.openElements.hasInTableScope(Ut.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE_BODY, F0s(e, t));
        break;
      }
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
      {
        (e.openElements.hasInTableScope(t.tagID) || e.openElements.hasInTableScope(Ut.TR)) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = Cs.IN_TABLE_BODY, F0s(e, t));
        break;
      }
    case Ut.BODY:
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.HTML:
    case Ut.TD:
    case Ut.TH:
      break;
    default:
      yTn(e, t);
  }
}
function gvf(e, t) {
  const n = t.tagID;
  H0s.has(n) ? (e.openElements.hasInTableScope(Ut.TD) || e.openElements.hasInTableScope(Ut.TH)) && (e._closeTableCell(), $Di(e, t)) : dX(e, t);
}
function fvf(e, t) {
  const n = t.tagID;
  switch (n) {
    case Ut.TD:
    case Ut.TH:
      {
        e.openElements.hasInTableScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = Cs.IN_ROW);
        break;
      }
    case Ut.TABLE:
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
    case Ut.TR:
      {
        e.openElements.hasInTableScope(n) && (e._closeTableCell(), Zxl(e, t));
        break;
      }
    case Ut.BODY:
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.HTML:
      break;
    default:
      FDi(e, t);
  }
}
function Qxl(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.OPTION:
      {
        e.openElements.currentTagId === Ut.OPTION && e.openElements.pop(), e._insertElement(t, Td.HTML);
        break;
      }
    case Ut.OPTGROUP:
      {
        e.openElements.currentTagId === Ut.OPTION && e.openElements.pop(), e.openElements.currentTagId === Ut.OPTGROUP && e.openElements.pop(), e._insertElement(t, Td.HTML);
        break;
      }
    case Ut.HR:
      {
        e.openElements.currentTagId === Ut.OPTION && e.openElements.pop(), e.openElements.currentTagId === Ut.OPTGROUP && e.openElements.pop(), e._appendElement(t, Td.HTML), t.ackSelfClosing = !0;
        break;
      }
    case Ut.INPUT:
    case Ut.KEYGEN:
    case Ut.TEXTAREA:
    case Ut.SELECT:
      {
        e.openElements.hasInSelectScope(Ut.SELECT) && (e.openElements.popUntilTagNamePopped(Ut.SELECT), e._resetInsertionMode(), t.tagID !== Ut.SELECT && e._processStartTag(t));
        break;
      }
    case Ut.SCRIPT:
    case Ut.TEMPLATE:
      {
        V0e(e, t);
        break;
      }
    default:
  }
}
function Jxl(e, t) {
  switch (t.tagID) {
    case Ut.OPTGROUP:
      {
        e.openElements.stackTop > 0 && e.openElements.currentTagId === Ut.OPTION && e.openElements.tagIDs[e.openElements.stackTop - 1] === Ut.OPTGROUP && e.openElements.pop(), e.openElements.currentTagId === Ut.OPTGROUP && e.openElements.pop();
        break;
      }
    case Ut.OPTION:
      {
        e.openElements.currentTagId === Ut.OPTION && e.openElements.pop();
        break;
      }
    case Ut.SELECT:
      {
        e.openElements.hasInSelectScope(Ut.SELECT) && (e.openElements.popUntilTagNamePopped(Ut.SELECT), e._resetInsertionMode());
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    default:
  }
}
function vvf(e, t) {
  const n = t.tagID;
  n === Ut.CAPTION || n === Ut.TABLE || n === Ut.TBODY || n === Ut.TFOOT || n === Ut.THEAD || n === Ut.TR || n === Ut.TD || n === Ut.TH ? (e.openElements.popUntilTagNamePopped(Ut.SELECT), e._resetInsertionMode(), e._processStartTag(t)) : Qxl(e, t);
}
function _vf(e, t) {
  const n = t.tagID;
  n === Ut.CAPTION || n === Ut.TABLE || n === Ut.TBODY || n === Ut.TFOOT || n === Ut.THEAD || n === Ut.TR || n === Ut.TD || n === Ut.TH ? e.openElements.hasInTableScope(n) && (e.openElements.popUntilTagNamePopped(Ut.SELECT), e._resetInsertionMode(), e.onEndTag(t)) : Jxl(e, t);
}
function bvf(e, t) {
  switch (t.tagID) {
    case Ut.BASE:
    case Ut.BASEFONT:
    case Ut.BGSOUND:
    case Ut.LINK:
    case Ut.META:
    case Ut.NOFRAMES:
    case Ut.SCRIPT:
    case Ut.STYLE:
    case Ut.TEMPLATE:
    case Ut.TITLE:
      {
        V0e(e, t);
        break;
      }
    case Ut.CAPTION:
    case Ut.COLGROUP:
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
      {
        e.tmplInsertionModeStack[0] = Cs.IN_TABLE, e.insertionMode = Cs.IN_TABLE, tUt(e, t);
        break;
      }
    case Ut.COL:
      {
        e.tmplInsertionModeStack[0] = Cs.IN_COLUMN_GROUP, e.insertionMode = Cs.IN_COLUMN_GROUP, O0s(e, t);
        break;
      }
    case Ut.TR:
      {
        e.tmplInsertionModeStack[0] = Cs.IN_TABLE_BODY, e.insertionMode = Cs.IN_TABLE_BODY, UDi(e, t);
        break;
      }
    case Ut.TD:
    case Ut.TH:
      {
        e.tmplInsertionModeStack[0] = Cs.IN_ROW, e.insertionMode = Cs.IN_ROW, $Di(e, t);
        break;
      }
    default:
      e.tmplInsertionModeStack[0] = Cs.IN_BODY, e.insertionMode = Cs.IN_BODY, dX(e, t);
  }
}
function yvf(e, t) {
  t.tagID === Ut.TEMPLATE && fbt(e, t);
}
function eAl(e, t) {
  e.openElements.tmplCount > 0 ? (e.openElements.popUntilTagNamePopped(Ut.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode(), e.onEof(t)) : L0s(e, t);
}
function Svf(e, t) {
  t.tagID === Ut.HTML ? dX(e, t) : HDi(e, t);
}
function tAl(e, t) {
  var n;
  if (t.tagID === Ut.HTML) {
    if (e.fragmentContext || (e.insertionMode = Cs.AFTER_AFTER_BODY), e.options.sourceCodeLocationInfo && e.openElements.tagIDs[0] === Ut.HTML) {
      e._setEndLocation(e.openElements.items[0], t);
      const i = e.openElements.items[1];
      i && !(!((n = e.treeAdapter.getNodeSourceCodeLocation(i)) === null || n === void 0) && n.endTag) && e._setEndLocation(i, t);
    }
  } else HDi(e, t);
}
function HDi(e, t) {
  e.insertionMode = Cs.IN_BODY, ODi(e, t);
}
function kvf(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.FRAMESET:
      {
        e._insertElement(t, Td.HTML);
        break;
      }
    case Ut.FRAME:
      {
        e._appendElement(t, Td.HTML), t.ackSelfClosing = !0;
        break;
      }
    case Ut.NOFRAMES:
      {
        V0e(e, t);
        break;
      }
    default:
  }
}
function wvf(e, t) {
  t.tagID === Ut.FRAMESET && !e.openElements.isRootHtmlElementCurrent() && (e.openElements.pop(), !e.fragmentContext && e.openElements.currentTagId !== Ut.FRAMESET && (e.insertionMode = Cs.AFTER_FRAMESET));
}
function Cvf(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.NOFRAMES:
      {
        V0e(e, t);
        break;
      }
    default:
  }
}
function Tvf(e, t) {
  t.tagID === Ut.HTML && (e.insertionMode = Cs.AFTER_AFTER_FRAMESET);
}
function Evf(e, t) {
  t.tagID === Ut.HTML ? dX(e, t) : WDi(e, t);
}
function WDi(e, t) {
  e.insertionMode = Cs.IN_BODY, ODi(e, t);
}
function Ivf(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.NOFRAMES:
      {
        V0e(e, t);
        break;
      }
    default:
  }
}
function xvf(e, t) {
  t.chars = T2, e._insertCharacters(t);
}
function Avf(e, t) {
  e._insertCharacters(t), e.framesetOk = !1;
}
function nAl(e) {
  for (; e.treeAdapter.getNamespaceURI(e.openElements.current) !== Td.HTML && e.openElements.currentTagId !== void 0 && !e._isIntegrationPoint(e.openElements.currentTagId, e.openElements.current);) e.openElements.pop();
}
function Rvf(e, t) {
  if (Ygf(t)) nAl(e), e._startTagOutsideForeignContent(t);else {
    const n = e._getAdjustedCurrentElement(),
      i = e.treeAdapter.getNamespaceURI(n);
    i === Td.MATHML ? Dxl(t) : i === Td.SVG && (Xgf(t), Pxl(t)), R0s(t), t.selfClosing ? e._appendElement(t, i) : e._insertElement(t, i), t.ackSelfClosing = !0;
  }
}
function Mvf(e, t) {
  if (t.tagID === Ut.P || t.tagID === Ut.BR) {
    nAl(e), e._endTagOutsideForeignContent(t);
    return;
  }
  for (let n = e.openElements.stackTop; n > 0; n--) {
    const i = e.openElements.items[n];
    if (e.treeAdapter.getNamespaceURI(i) === Td.HTML) {
      e._endTagOutsideForeignContent(t);
      break;
    }
    const r = e.treeAdapter.getTagName(i);
    if (r.toLowerCase() === t.tagName) {
      t.tagName = r, e.openElements.shortenToLength(n);
      break;
    }
  }
}