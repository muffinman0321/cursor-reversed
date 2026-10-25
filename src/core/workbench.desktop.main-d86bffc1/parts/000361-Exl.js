function Exl(e, t) {
  return t.some(n => e.startsWith(n));
}
function qgf(e) {
  return e.name === I0s && e.publicId === null && (e.systemId === null || e.systemId === Ixl);
}
function zgf(e) {
  if (e.name !== I0s) return g_e.QUIRKS;
  const {
    systemId: t
  } = e;
  if (t && t.toLowerCase() === xxl) return g_e.QUIRKS;
  let {
    publicId: n
  } = e;
  if (n !== null) {
    if (n = n.toLowerCase(), Rxl.has(n)) return g_e.QUIRKS;
    let i = t === null ? Axl : x0s;
    if (Exl(n, i)) return g_e.QUIRKS;
    if (i = t === null ? A0s : Mxl, Exl(n, i)) return g_e.LIMITED_QUIRKS;
  }
  return g_e.NO_QUIRKS;
}
var I0s,
  Ixl,
  xxl,
  x0s,
  Axl,
  Rxl,
  A0s,
  Mxl,
  Kgf = W({
    "doctype.js"() {
      I(), f4e(), I0s = "html", Ixl = "about:legacy-compat", xxl = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd", x0s = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"], Axl = [...x0s, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"], Rxl = new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]), A0s = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], Mxl = [...A0s, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"];
    }
  });
function Ygf(e) {
  const t = e.tagID;
  return t === Ut.FONT && e.attrs.some(({
    name: i
  }) => i === gbt.COLOR || i === gbt.SIZE || i === gbt.FACE) || Uxl.has(t);
}
function Dxl(e) {
  for (let t = 0; t < e.attrs.length; t++) if (e.attrs[t].name === Lxl) {
    e.attrs[t].name = Nxl;
    break;
  }
}
function Pxl(e) {
  for (let t = 0; t < e.attrs.length; t++) {
    const n = Oxl.get(e.attrs[t].name);
    n != null && (e.attrs[t].name = n);
  }
}
function R0s(e) {
  for (let t = 0; t < e.attrs.length; t++) {
    const n = Fxl.get(e.attrs[t].name);
    n && (e.attrs[t].prefix = n.prefix, e.attrs[t].name = n.name, e.attrs[t].namespace = n.namespace);
  }
}
function Xgf(e) {
  const t = Bxl.get(e.tagName);
  t != null && (e.tagName = t, e.tagID = eUt(e.tagName));
}
function Zgf(e, t) {
  return t === Td.MATHML && (e === Ut.MI || e === Ut.MO || e === Ut.MN || e === Ut.MS || e === Ut.MTEXT);
}
function Qgf(e, t, n) {
  if (t === Td.MATHML && e === Ut.ANNOTATION_XML) {
    for (let i = 0; i < n.length; i++) if (n[i].name === gbt.ENCODING) {
      const r = n[i].value.toLowerCase();
      return r === M0s.TEXT_HTML || r === M0s.APPLICATION_XML;
    }
  }
  return t === Td.SVG && (e === Ut.FOREIGN_OBJECT || e === Ut.DESC || e === Ut.TITLE);
}
function Jgf(e, t, n, i) {
  return (!i || i === Td.HTML) && Qgf(e, t, n) || (!i || i === Td.MATHML) && Zgf(e, t);
}
var M0s,
  Lxl,
  Nxl,
  Oxl,
  Fxl,
  Bxl,
  Uxl,
  $xl = W({
    "foreign-content.js"() {
      I(), f4e(), M0s = {
        TEXT_HTML: "text/html",
        APPLICATION_XML: "application/xhtml+xml"
      }, Lxl = "definitionurl", Nxl = "definitionURL", Oxl = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(e => [e.toLowerCase(), e])), Fxl = new Map([["xlink:actuate", {
        prefix: "xlink",
        name: "actuate",
        namespace: Td.XLINK
      }], ["xlink:arcrole", {
        prefix: "xlink",
        name: "arcrole",
        namespace: Td.XLINK
      }], ["xlink:href", {
        prefix: "xlink",
        name: "href",
        namespace: Td.XLINK
      }], ["xlink:role", {
        prefix: "xlink",
        name: "role",
        namespace: Td.XLINK
      }], ["xlink:show", {
        prefix: "xlink",
        name: "show",
        namespace: Td.XLINK
      }], ["xlink:title", {
        prefix: "xlink",
        name: "title",
        namespace: Td.XLINK
      }], ["xlink:type", {
        prefix: "xlink",
        name: "type",
        namespace: Td.XLINK
      }], ["xml:lang", {
        prefix: "xml",
        name: "lang",
        namespace: Td.XML
      }], ["xml:space", {
        prefix: "xml",
        name: "space",
        namespace: Td.XML
      }], ["xmlns", {
        prefix: "",
        name: "xmlns",
        namespace: Td.XMLNS
      }], ["xmlns:xlink", {
        prefix: "xmlns",
        name: "xlink",
        namespace: Td.XMLNS
      }]]), Bxl = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(e => [e.toLowerCase(), e])), Uxl = new Set([Ut.B, Ut.BIG, Ut.BLOCKQUOTE, Ut.BODY, Ut.BR, Ut.CENTER, Ut.CODE, Ut.DD, Ut.DIV, Ut.DL, Ut.DT, Ut.EM, Ut.EMBED, Ut.H1, Ut.H2, Ut.H3, Ut.H4, Ut.H5, Ut.H6, Ut.HEAD, Ut.HR, Ut.I, Ut.IMG, Ut.LI, Ut.LISTING, Ut.MENU, Ut.META, Ut.NOBR, Ut.OL, Ut.P, Ut.PRE, Ut.RUBY, Ut.S, Ut.SMALL, Ut.SPAN, Ut.STRONG, Ut.STRIKE, Ut.SUB, Ut.SUP, Ut.TABLE, Ut.TT, Ut.U, Ut.UL, Ut.VAR]);
    }
  });
function eff(e, t) {
  let n = e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);
  return n ? e.openElements.contains(n.element) ? e.openElements.hasInScope(t.tagID) || (n = null) : (e.activeFormattingElements.removeEntry(n), n = null) : zxl(e, t), n;
}
function tff(e, t) {
  let n = null,
    i = e.openElements.stackTop;
  for (; i >= 0; i--) {
    const r = e.openElements.items[i];
    if (r === t.element) break;
    e._isSpecialElement(r, e.openElements.tagIDs[i]) && (n = r);
  }
  return n || (e.openElements.shortenToLength(Math.max(i, 0)), e.activeFormattingElements.removeEntry(t)), n;
}
function nff(e, t, n) {
  let i = t,
    r = e.openElements.getCommonAncestor(t);
  for (let s = 0, o = r; o !== n; s++, o = r) {
    r = e.openElements.getCommonAncestor(o);
    const a = e.activeFormattingElements.getElementEntry(o),
      c = a && s >= sAl;
    !a || c ? (c && e.activeFormattingElements.removeEntry(a), e.openElements.remove(o)) : (o = iff(e, a), i === t && (e.activeFormattingElements.bookmark = a), e.treeAdapter.detachNode(i), e.treeAdapter.appendChild(o, i), i = o);
  }
  return i;
}
function iff(e, t) {
  const n = e.treeAdapter.getNamespaceURI(t.element),
    i = e.treeAdapter.createElement(t.token.tagName, n, t.token.attrs);
  return e.openElements.replace(t.element, i), t.element = i, i;
}
function rff(e, t, n) {
  const i = e.treeAdapter.getTagName(t),
    r = eUt(i);
  if (e._isElementCausesFosterParenting(r)) e._fosterParentElement(n);else {
    const s = e.treeAdapter.getNamespaceURI(t);
    r === Ut.TEMPLATE && s === Td.HTML && (t = e.treeAdapter.getTemplateContent(t)), e.treeAdapter.appendChild(t, n);
  }
}
function sff(e, t, n) {
  const i = e.treeAdapter.getNamespaceURI(n.element),
    {
      token: r
    } = n,
    s = e.treeAdapter.createElement(r.tagName, i, r.attrs);
  e._adoptNodes(t, s), e.treeAdapter.appendChild(t, s), e.activeFormattingElements.insertElementAfterBookmark(s, r), e.activeFormattingElements.removeEntry(n), e.openElements.remove(n.element), e.openElements.insertAfter(t, s, r.tagID);
}
function D0s(e, t) {
  for (let n = 0; n < rAl; n++) {
    const i = eff(e, t);
    if (!i) break;
    const r = tff(e, i);
    if (!r) break;
    e.activeFormattingElements.bookmark = i;
    const s = nff(e, r, i.element),
      o = e.openElements.getCommonAncestor(i.element);
    e.treeAdapter.detachNode(s), o && rff(e, o, s), sff(e, r, i);
  }
}
function P0s(e, t) {
  e._appendCommentNode(t, e.openElements.currentTmplContentOrNode);
}
function off(e, t) {
  e._appendCommentNode(t, e.openElements.items[0]);
}
function aff(e, t) {
  e._appendCommentNode(t, e.document);
}
function L0s(e, t) {
  if (e.stopped = !0, t.location) {
    const n = e.fragmentContext ? 0 : 2;
    for (let i = e.openElements.stackTop; i >= n; i--) e._setEndLocation(e.openElements.items[i], t);
    if (!e.fragmentContext && e.openElements.stackTop >= 0) {
      const i = e.openElements.items[0],
        r = e.treeAdapter.getNodeSourceCodeLocation(i);
      if (r && !r.endTag && (e._setEndLocation(i, t), e.openElements.stackTop >= 1)) {
        const s = e.openElements.items[1],
          o = e.treeAdapter.getNodeSourceCodeLocation(s);
        o && !o.endTag && e._setEndLocation(s, t);
      }
    }
  }
}
function cff(e, t) {
  e._setDocumentType(t);
  const n = t.forceQuirks ? g_e.QUIRKS : zgf(t);
  qgf(t) || e._err(t, ol.nonConformingDoctype), e.treeAdapter.setDocumentMode(e.document, n), e.insertionMode = Cs.BEFORE_HTML;
}
function mTn(e, t) {
  e._err(t, ol.missingDoctype, !0), e.treeAdapter.setDocumentMode(e.document, g_e.QUIRKS), e.insertionMode = Cs.BEFORE_HTML, e._processToken(t);
}
function lff(e, t) {
  t.tagID === Ut.HTML ? (e._insertElement(t, Td.HTML), e.insertionMode = Cs.BEFORE_HEAD) : gTn(e, t);
}
function uff(e, t) {
  const n = t.tagID;
  (n === Ut.HTML || n === Ut.HEAD || n === Ut.BODY || n === Ut.BR) && gTn(e, t);
}
function gTn(e, t) {
  e._insertFakeRootElement(), e.insertionMode = Cs.BEFORE_HEAD, e._processToken(t);
}
function dff(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.HEAD:
      {
        e._insertElement(t, Td.HTML), e.headElement = e.openElements.current, e.insertionMode = Cs.IN_HEAD;
        break;
      }
    default:
      fTn(e, t);
  }
}
function hff(e, t) {
  const n = t.tagID;
  n === Ut.HEAD || n === Ut.BODY || n === Ut.HTML || n === Ut.BR ? fTn(e, t) : e._err(t, ol.endTagWithoutMatchingOpenElement);
}
function fTn(e, t) {
  e._insertFakeElement(fa.HEAD, Ut.HEAD), e.headElement = e.openElements.current, e.insertionMode = Cs.IN_HEAD, e._processToken(t);
}
function V0e(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.BASE:
    case Ut.BASEFONT:
    case Ut.BGSOUND:
    case Ut.LINK:
    case Ut.META:
      {
        e._appendElement(t, Td.HTML), t.ackSelfClosing = !0;
        break;
      }
    case Ut.TITLE:
      {
        e._switchToTextParsing(t, j5.RCDATA);
        break;
      }
    case Ut.NOSCRIPT:
      {
        e.options.scriptingEnabled ? e._switchToTextParsing(t, j5.RAWTEXT) : (e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_HEAD_NO_SCRIPT);
        break;
      }
    case Ut.NOFRAMES:
    case Ut.STYLE:
      {
        e._switchToTextParsing(t, j5.RAWTEXT);
        break;
      }
    case Ut.SCRIPT:
      {
        e._switchToTextParsing(t, j5.SCRIPT_DATA);
        break;
      }
    case Ut.TEMPLATE:
      {
        e._insertTemplate(t), e.activeFormattingElements.insertMarker(), e.framesetOk = !1, e.insertionMode = Cs.IN_TEMPLATE, e.tmplInsertionModeStack.unshift(Cs.IN_TEMPLATE);
        break;
      }
    case Ut.HEAD:
      {
        e._err(t, ol.misplacedStartTagForHeadElement);
        break;
      }
    default:
      vTn(e, t);
  }
}
function pff(e, t) {
  switch (t.tagID) {
    case Ut.HEAD:
      {
        e.openElements.pop(), e.insertionMode = Cs.AFTER_HEAD;
        break;
      }
    case Ut.BODY:
    case Ut.BR:
    case Ut.HTML:
      {
        vTn(e, t);
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    default:
      e._err(t, ol.endTagWithoutMatchingOpenElement);
  }
}
function fbt(e, t) {
  e.openElements.tmplCount > 0 ? (e.openElements.generateImpliedEndTagsThoroughly(), e.openElements.currentTagId !== Ut.TEMPLATE && e._err(t, ol.closingOfElementWithOpenChildElements), e.openElements.popUntilTagNamePopped(Ut.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode()) : e._err(t, ol.endTagWithoutMatchingOpenElement);
}
function vTn(e, t) {
  e.openElements.pop(), e.insertionMode = Cs.AFTER_HEAD, e._processToken(t);
}
function mff(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.BASEFONT:
    case Ut.BGSOUND:
    case Ut.HEAD:
    case Ut.LINK:
    case Ut.META:
    case Ut.NOFRAMES:
    case Ut.STYLE:
      {
        V0e(e, t);
        break;
      }
    case Ut.NOSCRIPT:
      {
        e._err(t, ol.nestedNoscriptInHead);
        break;
      }
    default:
      _Tn(e, t);
  }
}
function gff(e, t) {
  switch (t.tagID) {
    case Ut.NOSCRIPT:
      {
        e.openElements.pop(), e.insertionMode = Cs.IN_HEAD;
        break;
      }
    case Ut.BR:
      {
        _Tn(e, t);
        break;
      }
    default:
      e._err(t, ol.endTagWithoutMatchingOpenElement);
  }
}
function _Tn(e, t) {
  const n = t.type === L0.EOF ? ol.openElementsLeftAfterEof : ol.disallowedContentInNoscriptInHead;
  e._err(t, n), e.openElements.pop(), e.insertionMode = Cs.IN_HEAD, e._processToken(t);
}
function fff(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.BODY:
      {
        e._insertElement(t, Td.HTML), e.framesetOk = !1, e.insertionMode = Cs.IN_BODY;
        break;
      }
    case Ut.FRAMESET:
      {
        e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_FRAMESET;
        break;
      }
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
        e._err(t, ol.abandonedHeadElementChild), e.openElements.push(e.headElement, Ut.HEAD), V0e(e, t), e.openElements.remove(e.headElement);
        break;
      }
    case Ut.HEAD:
      {
        e._err(t, ol.misplacedStartTagForHeadElement);
        break;
      }
    default:
      bTn(e, t);
  }
}
function vff(e, t) {
  switch (t.tagID) {
    case Ut.BODY:
    case Ut.HTML:
    case Ut.BR:
      {
        bTn(e, t);
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    default:
      e._err(t, ol.endTagWithoutMatchingOpenElement);
  }
}
function bTn(e, t) {
  e._insertFakeElement(fa.BODY, Ut.BODY), e.insertionMode = Cs.IN_BODY, ODi(e, t);
}
function ODi(e, t) {
  switch (t.type) {
    case L0.CHARACTER:
      {
        Wxl(e, t);
        break;
      }
    case L0.WHITESPACE_CHARACTER:
      {
        Hxl(e, t);
        break;
      }
    case L0.COMMENT:
      {
        P0s(e, t);
        break;
      }
    case L0.START_TAG:
      {
        dX(e, t);
        break;
      }
    case L0.END_TAG:
      {
        FDi(e, t);
        break;
      }
    case L0.EOF:
      {
        Kxl(e, t);
        break;
      }
    default:
  }
}
function Hxl(e, t) {
  e._reconstructActiveFormattingElements(), e._insertCharacters(t);
}
function Wxl(e, t) {
  e._reconstructActiveFormattingElements(), e._insertCharacters(t), e.framesetOk = !1;
}
function _ff(e, t) {
  e.openElements.tmplCount === 0 && e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
}
function bff(e, t) {
  const n = e.openElements.tryPeekProperlyNestedBodyElement();
  n && e.openElements.tmplCount === 0 && (e.framesetOk = !1, e.treeAdapter.adoptAttributes(n, t.attrs));
}
function yff(e, t) {
  const n = e.openElements.tryPeekProperlyNestedBodyElement();
  e.framesetOk && n && (e.treeAdapter.detachNode(n), e.openElements.popAllUpToHtmlElement(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_FRAMESET);
}
function Sff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML);
}
function kff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e.openElements.currentTagId !== void 0 && PDi.has(e.openElements.currentTagId) && e.openElements.pop(), e._insertElement(t, Td.HTML);
}
function wff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML), e.skipNextNewLine = !0, e.framesetOk = !1;
}
function Cff(e, t) {
  const n = e.openElements.tmplCount > 0;
  (!e.formElement || n) && (e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML), n || (e.formElement = e.openElements.current));
}
function Tff(e, t) {
  e.framesetOk = !1;
  const n = t.tagID;
  for (let i = e.openElements.stackTop; i >= 0; i--) {
    const r = e.openElements.tagIDs[i];
    if (n === Ut.LI && r === Ut.LI || (n === Ut.DD || n === Ut.DT) && (r === Ut.DD || r === Ut.DT)) {
      e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.popUntilTagNamePopped(r);
      break;
    }
    if (r !== Ut.ADDRESS && r !== Ut.DIV && r !== Ut.P && e._isSpecialElement(e.openElements.items[i], r)) break;
  }
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML);
}
function Eff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML), e.tokenizer.state = j5.PLAINTEXT;
}
function Iff(e, t) {
  e.openElements.hasInScope(Ut.BUTTON) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(Ut.BUTTON)), e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML), e.framesetOk = !1;
}
function xff(e, t) {
  const n = e.activeFormattingElements.getElementEntryInScopeWithTagName(fa.A);
  n && (D0s(e, t), e.openElements.remove(n.element), e.activeFormattingElements.removeEntry(n)), e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Aff(e, t) {
  e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Rff(e, t) {
  e._reconstructActiveFormattingElements(), e.openElements.hasInScope(Ut.NOBR) && (D0s(e, t), e._reconstructActiveFormattingElements()), e._insertElement(t, Td.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Mff(e, t) {
  e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML), e.activeFormattingElements.insertMarker(), e.framesetOk = !1;
}
function Dff(e, t) {
  e.treeAdapter.getDocumentMode(e.document) !== g_e.QUIRKS && e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._insertElement(t, Td.HTML), e.framesetOk = !1, e.insertionMode = Cs.IN_TABLE;
}
function Gxl(e, t) {
  e._reconstructActiveFormattingElements(), e._appendElement(t, Td.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function jxl(e) {
  const t = sxl(e, gbt.TYPE);
  return t != null && t.toLowerCase() === iAl;
}
function Pff(e, t) {
  e._reconstructActiveFormattingElements(), e._appendElement(t, Td.HTML), jxl(t) || (e.framesetOk = !1), t.ackSelfClosing = !0;
}
function Lff(e, t) {
  e._appendElement(t, Td.HTML), t.ackSelfClosing = !0;
}
function Nff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._appendElement(t, Td.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function Off(e, t) {
  t.tagName = fa.IMG, t.tagID = Ut.IMG, Gxl(e, t);
}
function Fff(e, t) {
  e._insertElement(t, Td.HTML), e.skipNextNewLine = !0, e.tokenizer.state = j5.RCDATA, e.originalInsertionMode = e.insertionMode, e.framesetOk = !1, e.insertionMode = Cs.TEXT;
}
function Bff(e, t) {
  e.openElements.hasInButtonScope(Ut.P) && e._closePElement(), e._reconstructActiveFormattingElements(), e.framesetOk = !1, e._switchToTextParsing(t, j5.RAWTEXT);
}
function Uff(e, t) {
  e.framesetOk = !1, e._switchToTextParsing(t, j5.RAWTEXT);
}
function Vxl(e, t) {
  e._switchToTextParsing(t, j5.RAWTEXT);
}
function $ff(e, t) {
  e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML), e.framesetOk = !1, e.insertionMode = e.insertionMode === Cs.IN_TABLE || e.insertionMode === Cs.IN_CAPTION || e.insertionMode === Cs.IN_TABLE_BODY || e.insertionMode === Cs.IN_ROW || e.insertionMode === Cs.IN_CELL ? Cs.IN_SELECT_IN_TABLE : Cs.IN_SELECT;
}
function Hff(e, t) {
  e.openElements.currentTagId === Ut.OPTION && e.openElements.pop(), e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML);
}
function Wff(e, t) {
  e.openElements.hasInScope(Ut.RUBY) && e.openElements.generateImpliedEndTags(), e._insertElement(t, Td.HTML);
}
function Gff(e, t) {
  e.openElements.hasInScope(Ut.RUBY) && e.openElements.generateImpliedEndTagsWithExclusion(Ut.RTC), e._insertElement(t, Td.HTML);
}
function jff(e, t) {
  e._reconstructActiveFormattingElements(), Dxl(t), R0s(t), t.selfClosing ? e._appendElement(t, Td.MATHML) : e._insertElement(t, Td.MATHML), t.ackSelfClosing = !0;
}
function Vff(e, t) {
  e._reconstructActiveFormattingElements(), Pxl(t), R0s(t), t.selfClosing ? e._appendElement(t, Td.SVG) : e._insertElement(t, Td.SVG), t.ackSelfClosing = !0;
}
function qxl(e, t) {
  e._reconstructActiveFormattingElements(), e._insertElement(t, Td.HTML);
}
function dX(e, t) {
  switch (t.tagID) {
    case Ut.I:
    case Ut.S:
    case Ut.B:
    case Ut.U:
    case Ut.EM:
    case Ut.TT:
    case Ut.BIG:
    case Ut.CODE:
    case Ut.FONT:
    case Ut.SMALL:
    case Ut.STRIKE:
    case Ut.STRONG:
      {
        Aff(e, t);
        break;
      }
    case Ut.A:
      {
        xff(e, t);
        break;
      }
    case Ut.H1:
    case Ut.H2:
    case Ut.H3:
    case Ut.H4:
    case Ut.H5:
    case Ut.H6:
      {
        kff(e, t);
        break;
      }
    case Ut.P:
    case Ut.DL:
    case Ut.OL:
    case Ut.UL:
    case Ut.DIV:
    case Ut.DIR:
    case Ut.NAV:
    case Ut.MAIN:
    case Ut.MENU:
    case Ut.ASIDE:
    case Ut.CENTER:
    case Ut.FIGURE:
    case Ut.FOOTER:
    case Ut.HEADER:
    case Ut.HGROUP:
    case Ut.DIALOG:
    case Ut.DETAILS:
    case Ut.ADDRESS:
    case Ut.ARTICLE:
    case Ut.SEARCH:
    case Ut.SECTION:
    case Ut.SUMMARY:
    case Ut.FIELDSET:
    case Ut.BLOCKQUOTE:
    case Ut.FIGCAPTION:
      {
        Sff(e, t);
        break;
      }
    case Ut.LI:
    case Ut.DD:
    case Ut.DT:
      {
        Tff(e, t);
        break;
      }
    case Ut.BR:
    case Ut.IMG:
    case Ut.WBR:
    case Ut.AREA:
    case Ut.EMBED:
    case Ut.KEYGEN:
      {
        Gxl(e, t);
        break;
      }
    case Ut.HR:
      {
        Nff(e, t);
        break;
      }
    case Ut.RB:
    case Ut.RTC:
      {
        Wff(e, t);
        break;
      }
    case Ut.RT:
    case Ut.RP:
      {
        Gff(e, t);
        break;
      }
    case Ut.PRE:
    case Ut.LISTING:
      {
        wff(e, t);
        break;
      }
    case Ut.XMP:
      {
        Bff(e, t);
        break;
      }
    case Ut.SVG:
      {
        Vff(e, t);
        break;
      }
    case Ut.HTML:
      {
        _ff(e, t);
        break;
      }
    case Ut.BASE:
    case Ut.LINK:
    case Ut.META:
    case Ut.STYLE:
    case Ut.TITLE:
    case Ut.SCRIPT:
    case Ut.BGSOUND:
    case Ut.BASEFONT:
    case Ut.TEMPLATE:
      {
        V0e(e, t);
        break;
      }
    case Ut.BODY:
      {
        bff(e, t);
        break;
      }
    case Ut.FORM:
      {
        Cff(e, t);
        break;
      }
    case Ut.NOBR:
      {
        Rff(e, t);
        break;
      }
    case Ut.MATH:
      {
        jff(e, t);
        break;
      }
    case Ut.TABLE:
      {
        Dff(e, t);
        break;
      }
    case Ut.INPUT:
      {
        Pff(e, t);
        break;
      }
    case Ut.PARAM:
    case Ut.TRACK:
    case Ut.SOURCE:
      {
        Lff(e, t);
        break;
      }
    case Ut.IMAGE:
      {
        Off(e, t);
        break;
      }
    case Ut.BUTTON:
      {
        Iff(e, t);
        break;
      }
    case Ut.APPLET:
    case Ut.OBJECT:
    case Ut.MARQUEE:
      {
        Mff(e, t);
        break;
      }
    case Ut.IFRAME:
      {
        Uff(e, t);
        break;
      }
    case Ut.SELECT:
      {
        $ff(e, t);
        break;
      }
    case Ut.OPTION:
    case Ut.OPTGROUP:
      {
        Hff(e, t);
        break;
      }
    case Ut.NOEMBED:
    case Ut.NOFRAMES:
      {
        Vxl(e, t);
        break;
      }
    case Ut.FRAMESET:
      {
        yff(e, t);
        break;
      }
    case Ut.TEXTAREA:
      {
        Fff(e, t);
        break;
      }
    case Ut.NOSCRIPT:
      {
        e.options.scriptingEnabled ? Vxl(e, t) : qxl(e, t);
        break;
      }
    case Ut.PLAINTEXT:
      {
        Eff(e, t);
        break;
      }
    case Ut.COL:
    case Ut.TH:
    case Ut.TD:
    case Ut.TR:
    case Ut.HEAD:
    case Ut.FRAME:
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
    case Ut.CAPTION:
    case Ut.COLGROUP:
      break;
    default:
      qxl(e, t);
  }
}
function qff(e, t) {
  if (e.openElements.hasInScope(Ut.BODY) && (e.insertionMode = Cs.AFTER_BODY, e.options.sourceCodeLocationInfo)) {
    const n = e.openElements.tryPeekProperlyNestedBodyElement();
    n && e._setEndLocation(n, t);
  }
}
function zff(e, t) {
  e.openElements.hasInScope(Ut.BODY) && (e.insertionMode = Cs.AFTER_BODY, tAl(e, t));
}
function Kff(e, t) {
  const n = t.tagID;
  e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n));
}
function Yff(e) {
  const t = e.openElements.tmplCount > 0,
    {
      formElement: n
    } = e;
  t || (e.formElement = null), (n || t) && e.openElements.hasInScope(Ut.FORM) && (e.openElements.generateImpliedEndTags(), t ? e.openElements.popUntilTagNamePopped(Ut.FORM) : n && e.openElements.remove(n));
}
function Xff(e) {
  e.openElements.hasInButtonScope(Ut.P) || e._insertFakeElement(fa.P, Ut.P), e._closePElement();
}
function Zff(e) {
  e.openElements.hasInListItemScope(Ut.LI) && (e.openElements.generateImpliedEndTagsWithExclusion(Ut.LI), e.openElements.popUntilTagNamePopped(Ut.LI));
}
function Qff(e, t) {
  const n = t.tagID;
  e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTagsWithExclusion(n), e.openElements.popUntilTagNamePopped(n));
}
function Jff(e) {
  e.openElements.hasNumberedHeaderInScope() && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilNumberedHeaderPopped());
}
function evf(e, t) {
  const n = t.tagID;
  e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker());
}
function tvf(e) {
  e._reconstructActiveFormattingElements(), e._insertFakeElement(fa.BR, Ut.BR), e.openElements.pop(), e.framesetOk = !1;
}
function zxl(e, t) {
  const n = t.tagName,
    i = t.tagID;
  for (let r = e.openElements.stackTop; r > 0; r--) {
    const s = e.openElements.items[r],
      o = e.openElements.tagIDs[r];
    if (i === o && (i !== Ut.UNKNOWN || e.treeAdapter.getTagName(s) === n)) {
      e.openElements.generateImpliedEndTagsWithExclusion(i), e.openElements.stackTop >= r && e.openElements.shortenToLength(r);
      break;
    }
    if (e._isSpecialElement(s, o)) break;
  }
}
function FDi(e, t) {
  switch (t.tagID) {
    case Ut.A:
    case Ut.B:
    case Ut.I:
    case Ut.S:
    case Ut.U:
    case Ut.EM:
    case Ut.TT:
    case Ut.BIG:
    case Ut.CODE:
    case Ut.FONT:
    case Ut.NOBR:
    case Ut.SMALL:
    case Ut.STRIKE:
    case Ut.STRONG:
      {
        D0s(e, t);
        break;
      }
    case Ut.P:
      {
        Xff(e);
        break;
      }
    case Ut.DL:
    case Ut.UL:
    case Ut.OL:
    case Ut.DIR:
    case Ut.DIV:
    case Ut.NAV:
    case Ut.PRE:
    case Ut.MAIN:
    case Ut.MENU:
    case Ut.ASIDE:
    case Ut.BUTTON:
    case Ut.CENTER:
    case Ut.FIGURE:
    case Ut.FOOTER:
    case Ut.HEADER:
    case Ut.HGROUP:
    case Ut.DIALOG:
    case Ut.ADDRESS:
    case Ut.ARTICLE:
    case Ut.DETAILS:
    case Ut.SEARCH:
    case Ut.SECTION:
    case Ut.SUMMARY:
    case Ut.LISTING:
    case Ut.FIELDSET:
    case Ut.BLOCKQUOTE:
    case Ut.FIGCAPTION:
      {
        Kff(e, t);
        break;
      }
    case Ut.LI:
      {
        Zff(e);
        break;
      }
    case Ut.DD:
    case Ut.DT:
      {
        Qff(e, t);
        break;
      }
    case Ut.H1:
    case Ut.H2:
    case Ut.H3:
    case Ut.H4:
    case Ut.H5:
    case Ut.H6:
      {
        Jff(e);
        break;
      }
    case Ut.BR:
      {
        tvf(e);
        break;
      }
    case Ut.BODY:
      {
        qff(e, t);
        break;
      }
    case Ut.HTML:
      {
        zff(e, t);
        break;
      }
    case Ut.FORM:
      {
        Yff(e);
        break;
      }
    case Ut.APPLET:
    case Ut.OBJECT:
    case Ut.MARQUEE:
      {
        evf(e, t);
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    default:
      zxl(e, t);
  }
}
function Kxl(e, t) {
  e.tmplInsertionModeStack.length > 0 ? eAl(e, t) : L0s(e, t);
}
function nvf(e, t) {
  var n;
  t.tagID === Ut.SCRIPT && ((n = e.scriptHandler) === null || n === void 0 || n.call(e, e.openElements.current)), e.openElements.pop(), e.insertionMode = e.originalInsertionMode;
}
function ivf(e, t) {
  e._err(t, ol.eofInElementThatCanContainOnlyText), e.openElements.pop(), e.insertionMode = e.originalInsertionMode, e.onEof(t);
}
function N0s(e, t) {
  if (e.openElements.currentTagId !== void 0 && B0s.has(e.openElements.currentTagId)) switch (e.pendingCharacterTokens.length = 0, e.hasNonWhitespacePendingCharacterToken = !1, e.originalInsertionMode = e.insertionMode, e.insertionMode = Cs.IN_TABLE_TEXT, t.type) {
    case L0.CHARACTER:
      {
        Xxl(e, t);
        break;
      }
    case L0.WHITESPACE_CHARACTER:
      {
        Yxl(e, t);
        break;
      }
  } else STn(e, t);
}
function rvf(e, t) {
  e.openElements.clearBackToTableContext(), e.activeFormattingElements.insertMarker(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_CAPTION;
}
function svf(e, t) {
  e.openElements.clearBackToTableContext(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_COLUMN_GROUP;
}
function ovf(e, t) {
  e.openElements.clearBackToTableContext(), e._insertFakeElement(fa.COLGROUP, Ut.COLGROUP), e.insertionMode = Cs.IN_COLUMN_GROUP, O0s(e, t);
}
function avf(e, t) {
  e.openElements.clearBackToTableContext(), e._insertElement(t, Td.HTML), e.insertionMode = Cs.IN_TABLE_BODY;
}
function cvf(e, t) {
  e.openElements.clearBackToTableContext(), e._insertFakeElement(fa.TBODY, Ut.TBODY), e.insertionMode = Cs.IN_TABLE_BODY, UDi(e, t);
}
function lvf(e, t) {
  e.openElements.hasInTableScope(Ut.TABLE) && (e.openElements.popUntilTagNamePopped(Ut.TABLE), e._resetInsertionMode(), e._processStartTag(t));
}
function uvf(e, t) {
  jxl(t) ? e._appendElement(t, Td.HTML) : STn(e, t), t.ackSelfClosing = !0;
}
function dvf(e, t) {
  !e.formElement && e.openElements.tmplCount === 0 && (e._insertElement(t, Td.HTML), e.formElement = e.openElements.current, e.openElements.pop());
}
function tUt(e, t) {
  switch (t.tagID) {
    case Ut.TD:
    case Ut.TH:
    case Ut.TR:
      {
        cvf(e, t);
        break;
      }
    case Ut.STYLE:
    case Ut.SCRIPT:
    case Ut.TEMPLATE:
      {
        V0e(e, t);
        break;
      }
    case Ut.COL:
      {
        ovf(e, t);
        break;
      }
    case Ut.FORM:
      {
        dvf(e, t);
        break;
      }
    case Ut.TABLE:
      {
        lvf(e, t);
        break;
      }
    case Ut.TBODY:
    case Ut.TFOOT:
    case Ut.THEAD:
      {
        avf(e, t);
        break;
      }
    case Ut.INPUT:
      {
        uvf(e, t);
        break;
      }
    case Ut.CAPTION:
      {
        rvf(e, t);
        break;
      }
    case Ut.COLGROUP:
      {
        svf(e, t);
        break;
      }
    default:
      STn(e, t);
  }
}
function yTn(e, t) {
  switch (t.tagID) {
    case Ut.TABLE:
      {
        e.openElements.hasInTableScope(Ut.TABLE) && (e.openElements.popUntilTagNamePopped(Ut.TABLE), e._resetInsertionMode());
        break;
      }
    case Ut.TEMPLATE:
      {
        fbt(e, t);
        break;
      }
    case Ut.BODY:
    case Ut.CAPTION:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.HTML:
    case Ut.TBODY:
    case Ut.TD:
    case Ut.TFOOT:
    case Ut.TH:
    case Ut.THEAD:
    case Ut.TR:
      break;
    default:
      STn(e, t);
  }
}
function STn(e, t) {
  const n = e.fosterParentingEnabled;
  e.fosterParentingEnabled = !0, ODi(e, t), e.fosterParentingEnabled = n;
}
function Yxl(e, t) {
  e.pendingCharacterTokens.push(t);
}
function Xxl(e, t) {
  e.pendingCharacterTokens.push(t), e.hasNonWhitespacePendingCharacterToken = !0;
}
function kTn(e, t) {
  let n = 0;
  if (e.hasNonWhitespacePendingCharacterToken) for (; n < e.pendingCharacterTokens.length; n++) STn(e, e.pendingCharacterTokens[n]);else for (; n < e.pendingCharacterTokens.length; n++) e._insertCharacters(e.pendingCharacterTokens[n]);
  e.insertionMode = e.originalInsertionMode, e._processToken(t);
}
function hvf(e, t) {
  const n = t.tagID;
  H0s.has(n) ? e.openElements.hasInTableScope(Ut.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(Ut.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = Cs.IN_TABLE, tUt(e, t)) : dX(e, t);
}
function pvf(e, t) {
  const n = t.tagID;
  switch (n) {
    case Ut.CAPTION:
    case Ut.TABLE:
      {
        e.openElements.hasInTableScope(Ut.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(Ut.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = Cs.IN_TABLE, n === Ut.TABLE && yTn(e, t));
        break;
      }
    case Ut.BODY:
    case Ut.COL:
    case Ut.COLGROUP:
    case Ut.HTML:
    case Ut.TBODY:
    case Ut.TD:
    case Ut.TFOOT:
    case Ut.TH:
    case Ut.THEAD:
    case Ut.TR:
      break;
    default:
      FDi(e, t);
  }
}
function O0s(e, t) {
  switch (t.tagID) {
    case Ut.HTML:
      {
        dX(e, t);
        break;
      }
    case Ut.COL:
      {
        e._appendElement(t, Td.HTML), t.ackSelfClosing = !0;
        break;
      }
    case Ut.TEMPLATE:
      {
        V0e(e, t);
        break;
      }
    default:
      BDi(e, t);
  }
}