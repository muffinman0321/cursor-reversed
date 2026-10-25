function vRt(r, e) {
  return e.some(a => r.startsWith(a));
}
function Isr(r) {
  return r.name === kRt && r.publicId === null && (r.systemId === null || r.systemId === Rsr);
}
function Nsr(r) {
  if (r.name !== kRt) return d3.QUIRKS;
  const {
    systemId: e
  } = r;
  if (e && e.toLowerCase() === Msr) return d3.QUIRKS;
  let {
    publicId: a
  } = r;
  if (a !== null) {
    if (a = a.toLowerCase(), jsr.has(a)) return d3.QUIRKS;
    let s = e === null ? Psr : xRt;
    if (vRt(a, s)) return d3.QUIRKS;
    if (s = e === null ? CRt : Lsr, vRt(a, s)) return d3.LIMITED_QUIRKS;
  }
  return d3.NO_QUIRKS;
}
var kRt,
  Rsr,
  Msr,
  xRt,
  Psr,
  jsr,
  CRt,
  Lsr,
  I4i = Te({
    "doctype.js"() {
      fP(), kRt = "html", Rsr = "about:legacy-compat", Msr = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd", xRt = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"], Psr = [...xRt, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"], jsr = new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]), CRt = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], Lsr = [...CRt, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"], i(vRt, "hasPrefix"), i(Isr, "isConforming"), i(Nsr, "getDocumentMode");
    }
  });
function Dsr(r) {
  const e = r.tagID;
  return e === be.FONT && r.attrs.some(({
    name: s
  }) => s === mP.COLOR || s === mP.SIZE || s === mP.FACE) || Vsr.has(e);
}
function SRt(r) {
  for (let e = 0; e < r.attrs.length; e++) if (r.attrs[e].name === qsr) {
    r.attrs[e].name = Usr;
    break;
  }
}
function ERt(r) {
  for (let e = 0; e < r.attrs.length; e++) {
    const a = Gsr.get(r.attrs[e].name);
    a != null && (r.attrs[e].name = a);
  }
}
function XNe(r) {
  for (let e = 0; e < r.attrs.length; e++) {
    const a = Wsr.get(r.attrs[e].name);
    a && (r.attrs[e].prefix = a.prefix, r.attrs[e].name = a.name, r.attrs[e].namespace = a.namespace);
  }
}
function Fsr(r) {
  const e = Hsr.get(r.tagName);
  e != null && (r.tagName = e, r.tagID = uJ(r.tagName));
}
function Osr(r, e) {
  return e === di.MATHML && (r === be.MI || r === be.MO || r === be.MN || r === be.MS || r === be.MTEXT);
}
function zsr(r, e, a) {
  if (e === di.MATHML && r === be.ANNOTATION_XML) {
    for (let s = 0; s < a.length; s++) if (a[s].name === mP.ENCODING) {
      const l = a[s].value.toLowerCase();
      return l === ARt.TEXT_HTML || l === ARt.APPLICATION_XML;
    }
  }
  return e === di.SVG && (r === be.FOREIGN_OBJECT || r === be.DESC || r === be.TITLE);
}
function Bsr(r, e, a, s) {
  return (!s || s === di.HTML) && zsr(r, e, a) || (!s || s === di.MATHML) && Osr(r, e);
}
var ARt,
  qsr,
  Usr,
  Gsr,
  Wsr,
  Hsr,
  Vsr,
  Zsr = Te({
    "foreign-content.js"() {
      fP(), ARt = {
        TEXT_HTML: "text/html",
        APPLICATION_XML: "application/xhtml+xml"
      }, qsr = "definitionurl", Usr = "definitionURL", Gsr = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(r => [r.toLowerCase(), r])), Wsr = new Map([["xlink:actuate", {
        prefix: "xlink",
        name: "actuate",
        namespace: di.XLINK
      }], ["xlink:arcrole", {
        prefix: "xlink",
        name: "arcrole",
        namespace: di.XLINK
      }], ["xlink:href", {
        prefix: "xlink",
        name: "href",
        namespace: di.XLINK
      }], ["xlink:role", {
        prefix: "xlink",
        name: "role",
        namespace: di.XLINK
      }], ["xlink:show", {
        prefix: "xlink",
        name: "show",
        namespace: di.XLINK
      }], ["xlink:title", {
        prefix: "xlink",
        name: "title",
        namespace: di.XLINK
      }], ["xlink:type", {
        prefix: "xlink",
        name: "type",
        namespace: di.XLINK
      }], ["xml:lang", {
        prefix: "xml",
        name: "lang",
        namespace: di.XML
      }], ["xml:space", {
        prefix: "xml",
        name: "space",
        namespace: di.XML
      }], ["xmlns", {
        prefix: "",
        name: "xmlns",
        namespace: di.XMLNS
      }], ["xmlns:xlink", {
        prefix: "xmlns",
        name: "xlink",
        namespace: di.XMLNS
      }]]), Hsr = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(r => [r.toLowerCase(), r])), Vsr = new Set([be.B, be.BIG, be.BLOCKQUOTE, be.BODY, be.BR, be.CENTER, be.CODE, be.DD, be.DIV, be.DL, be.DT, be.EM, be.EMBED, be.H1, be.H2, be.H3, be.H4, be.H5, be.H6, be.HEAD, be.HR, be.I, be.IMG, be.LI, be.LISTING, be.MENU, be.META, be.NOBR, be.OL, be.P, be.PRE, be.RUBY, be.S, be.SMALL, be.SPAN, be.STRONG, be.STRIKE, be.SUB, be.SUP, be.TABLE, be.TT, be.U, be.UL, be.VAR]), i(Dsr, "causesExit"), i(SRt, "adjustTokenMathMLAttrs"), i(ERt, "adjustTokenSVGAttrs"), i(XNe, "adjustTokenXMLAttrs"), i(Fsr, "adjustTokenSVGTagName"), i(Osr, "isMathMLTextIntegrationPoint"), i(zsr, "isHtmlIntegrationPoint"), i(Bsr, "isIntegrationPoint");
    }
  });
function Ksr(r, e) {
  let a = r.activeFormattingElements.getElementEntryInScopeWithTagName(e.tagName);
  return a ? r.openElements.contains(a.element) ? r.openElements.hasInScope(e.tagID) || (a = null) : (r.activeFormattingElements.removeEntry(a), a = null) : PRt(r, e), a;
}
function Xsr(r, e) {
  let a = null,
    s = r.openElements.stackTop;
  for (; s >= 0; s--) {
    const l = r.openElements.items[s];
    if (l === e.element) break;
    r._isSpecialElement(l, r.openElements.tagIDs[s]) && (a = l);
  }
  return a || (r.openElements.shortenToLength(Math.max(s, 0)), r.activeFormattingElements.removeEntry(e)), a;
}
function Ysr(r, e, a) {
  let s = e,
    l = r.openElements.getCommonAncestor(e);
  for (let u = 0, p = l; p !== a; u++, p = l) {
    l = r.openElements.getCommonAncestor(p);
    const m = r.activeFormattingElements.getElementEntry(p),
      b = m && u >= $lr;
    !m || b ? (b && r.activeFormattingElements.removeEntry(m), r.openElements.remove(p)) : (p = Jsr(r, m), s === e && (r.activeFormattingElements.bookmark = m), r.treeAdapter.detachNode(s), r.treeAdapter.appendChild(p, s), s = p);
  }
  return s;
}
function Jsr(r, e) {
  const a = r.treeAdapter.getNamespaceURI(e.element),
    s = r.treeAdapter.createElement(e.token.tagName, a, e.token.attrs);
  return r.openElements.replace(e.element, s), e.element = s, s;
}
function Qsr(r, e, a) {
  const s = r.treeAdapter.getTagName(e),
    l = uJ(s);
  if (r._isElementCausesFosterParenting(l)) r._fosterParentElement(a);else {
    const u = r.treeAdapter.getNamespaceURI(e);
    l === be.TEMPLATE && u === di.HTML && (e = r.treeAdapter.getTemplateContent(e)), r.treeAdapter.appendChild(e, a);
  }
}
function ecr(r, e, a) {
  const s = r.treeAdapter.getNamespaceURI(a.element),
    {
      token: l
    } = a,
    u = r.treeAdapter.createElement(l.tagName, s, l.attrs);
  r._adoptNodes(e, u), r.treeAdapter.appendChild(e, u), r.activeFormattingElements.insertElementAfterBookmark(u, l), r.activeFormattingElements.removeEntry(a), r.openElements.remove(a.element), r.openElements.insertAfter(e, u, l.tagID);
}
function YNe(r, e) {
  for (let a = 0; a < Tlr; a++) {
    const s = Ksr(r, e);
    if (!s) break;
    const l = Xsr(r, s);
    if (!l) break;
    r.activeFormattingElements.bookmark = s;
    const u = Ysr(r, l, s.element),
      p = r.openElements.getCommonAncestor(s.element);
    r.treeAdapter.detachNode(u), p && Qsr(r, p, u), ecr(r, l, s);
  }
}
function JNe(r, e) {
  r._appendCommentNode(e, r.openElements.currentTmplContentOrNode);
}
function tcr(r, e) {
  r._appendCommentNode(e, r.openElements.items[0]);
}
function ncr(r, e) {
  r._appendCommentNode(e, r.document);
}
function QNe(r, e) {
  if (r.stopped = !0, e.location) {
    const a = r.fragmentContext ? 0 : 2;
    for (let s = r.openElements.stackTop; s >= a; s--) r._setEndLocation(r.openElements.items[s], e);
    if (!r.fragmentContext && r.openElements.stackTop >= 0) {
      const s = r.openElements.items[0],
        l = r.treeAdapter.getNodeSourceCodeLocation(s);
      if (l && !l.endTag && (r._setEndLocation(s, e), r.openElements.stackTop >= 1)) {
        const u = r.openElements.items[1],
          p = r.treeAdapter.getNodeSourceCodeLocation(u);
        p && !p.endTag && r._setEndLocation(u, e);
      }
    }
  }
}
function rcr(r, e) {
  r._setDocumentType(e);
  const a = e.forceQuirks ? d3.QUIRKS : Nsr(e);
  Isr(e) || r._err(e, kr.nonConformingDoctype), r.treeAdapter.setDocumentMode(r.document, a), r.insertionMode = an.BEFORE_HTML;
}
function pJ(r, e) {
  r._err(e, kr.missingDoctype, !0), r.treeAdapter.setDocumentMode(r.document, d3.QUIRKS), r.insertionMode = an.BEFORE_HTML, r._processToken(e);
}
function icr(r, e) {
  e.tagID === be.HTML ? (r._insertElement(e, di.HTML), r.insertionMode = an.BEFORE_HEAD) : mJ(r, e);
}
function acr(r, e) {
  const a = e.tagID;
  (a === be.HTML || a === be.HEAD || a === be.BODY || a === be.BR) && mJ(r, e);
}
function mJ(r, e) {
  r._insertFakeRootElement(), r.insertionMode = an.BEFORE_HEAD, r._processToken(e);
}
function ocr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.HEAD:
      {
        r._insertElement(e, di.HTML), r.headElement = r.openElements.current, r.insertionMode = an.IN_HEAD;
        break;
      }
    default:
      fJ(r, e);
  }
}
function scr(r, e) {
  const a = e.tagID;
  a === be.HEAD || a === be.BODY || a === be.HTML || a === be.BR ? fJ(r, e) : r._err(e, kr.endTagWithoutMatchingOpenElement);
}
function fJ(r, e) {
  r._insertFakeElement(Gn.HEAD, be.HEAD), r.headElement = r.openElements.current, r.insertionMode = an.IN_HEAD, r._processToken(e);
}
function G4(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.BASE:
    case be.BASEFONT:
    case be.BGSOUND:
    case be.LINK:
    case be.META:
      {
        r._appendElement(e, di.HTML), e.ackSelfClosing = !0;
        break;
      }
    case be.TITLE:
      {
        r._switchToTextParsing(e, fh.RCDATA);
        break;
      }
    case be.NOSCRIPT:
      {
        r.options.scriptingEnabled ? r._switchToTextParsing(e, fh.RAWTEXT) : (r._insertElement(e, di.HTML), r.insertionMode = an.IN_HEAD_NO_SCRIPT);
        break;
      }
    case be.NOFRAMES:
    case be.STYLE:
      {
        r._switchToTextParsing(e, fh.RAWTEXT);
        break;
      }
    case be.SCRIPT:
      {
        r._switchToTextParsing(e, fh.SCRIPT_DATA);
        break;
      }
    case be.TEMPLATE:
      {
        r._insertTemplate(e), r.activeFormattingElements.insertMarker(), r.framesetOk = !1, r.insertionMode = an.IN_TEMPLATE, r.tmplInsertionModeStack.unshift(an.IN_TEMPLATE);
        break;
      }
    case be.HEAD:
      {
        r._err(e, kr.misplacedStartTagForHeadElement);
        break;
      }
    default:
      hJ(r, e);
  }
}
function ccr(r, e) {
  switch (e.tagID) {
    case be.HEAD:
      {
        r.openElements.pop(), r.insertionMode = an.AFTER_HEAD;
        break;
      }
    case be.BODY:
    case be.BR:
    case be.HTML:
      {
        hJ(r, e);
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    default:
      r._err(e, kr.endTagWithoutMatchingOpenElement);
  }
}
function hP(r, e) {
  r.openElements.tmplCount > 0 ? (r.openElements.generateImpliedEndTagsThoroughly(), r.openElements.currentTagId !== be.TEMPLATE && r._err(e, kr.closingOfElementWithOpenChildElements), r.openElements.popUntilTagNamePopped(be.TEMPLATE), r.activeFormattingElements.clearToLastMarker(), r.tmplInsertionModeStack.shift(), r._resetInsertionMode()) : r._err(e, kr.endTagWithoutMatchingOpenElement);
}
function hJ(r, e) {
  r.openElements.pop(), r.insertionMode = an.AFTER_HEAD, r._processToken(e);
}
function lcr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.BASEFONT:
    case be.BGSOUND:
    case be.HEAD:
    case be.LINK:
    case be.META:
    case be.NOFRAMES:
    case be.STYLE:
      {
        G4(r, e);
        break;
      }
    case be.NOSCRIPT:
      {
        r._err(e, kr.nestedNoscriptInHead);
        break;
      }
    default:
      gJ(r, e);
  }
}
function ucr(r, e) {
  switch (e.tagID) {
    case be.NOSCRIPT:
      {
        r.openElements.pop(), r.insertionMode = an.IN_HEAD;
        break;
      }
    case be.BR:
      {
        gJ(r, e);
        break;
      }
    default:
      r._err(e, kr.endTagWithoutMatchingOpenElement);
  }
}
function gJ(r, e) {
  const a = e.type === su.EOF ? kr.openElementsLeftAfterEof : kr.disallowedContentInNoscriptInHead;
  r._err(e, a), r.openElements.pop(), r.insertionMode = an.IN_HEAD, r._processToken(e);
}
function dcr(r, e) {
  switch (e.tagID) {
    case be.HTML:
      {
        S0(r, e);
        break;
      }
    case be.BODY:
      {
        r._insertElement(e, di.HTML), r.framesetOk = !1, r.insertionMode = an.IN_BODY;
        break;
      }
    case be.FRAMESET:
      {
        r._insertElement(e, di.HTML), r.insertionMode = an.IN_FRAMESET;
        break;
      }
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
        r._err(e, kr.abandonedHeadElementChild), r.openElements.push(r.headElement, be.HEAD), G4(r, e), r.openElements.remove(r.headElement);
        break;
      }
    case be.HEAD:
      {
        r._err(e, kr.misplacedStartTagForHeadElement);
        break;
      }
    default:
      bJ(r, e);
  }
}
function pcr(r, e) {
  switch (e.tagID) {
    case be.BODY:
    case be.HTML:
    case be.BR:
      {
        bJ(r, e);
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    default:
      r._err(e, kr.endTagWithoutMatchingOpenElement);
  }
}
function bJ(r, e) {
  r._insertFakeElement(Gn.BODY, be.BODY), r.insertionMode = an.IN_BODY, Dfe(r, e);
}
function Dfe(r, e) {
  switch (e.type) {
    case su.CHARACTER:
      {
        $Rt(r, e);
        break;
      }
    case su.WHITESPACE_CHARACTER:
      {
        TRt(r, e);
        break;
      }
    case su.COMMENT:
      {
        JNe(r, e);
        break;
      }
    case su.START_TAG:
      {
        S0(r, e);
        break;
      }
    case su.END_TAG:
      {
        Ffe(r, e);
        break;
      }
    case su.EOF:
      {
        jRt(r, e);
        break;
      }
    default:
  }
}
function TRt(r, e) {
  r._reconstructActiveFormattingElements(), r._insertCharacters(e);
}
function $Rt(r, e) {
  r._reconstructActiveFormattingElements(), r._insertCharacters(e), r.framesetOk = !1;
}
function mcr(r, e) {
  r.openElements.tmplCount === 0 && r.treeAdapter.adoptAttributes(r.openElements.items[0], e.attrs);
}
function fcr(r, e) {
  const a = r.openElements.tryPeekProperlyNestedBodyElement();
  a && r.openElements.tmplCount === 0 && (r.framesetOk = !1, r.treeAdapter.adoptAttributes(a, e.attrs));
}
function hcr(r, e) {
  const a = r.openElements.tryPeekProperlyNestedBodyElement();
  r.framesetOk && a && (r.treeAdapter.detachNode(a), r.openElements.popAllUpToHtmlElement(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_FRAMESET);
}
function gcr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML);
}
function bcr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r.openElements.currentTagId !== void 0 && Pfe.has(r.openElements.currentTagId) && r.openElements.pop(), r._insertElement(e, di.HTML);
}
function ycr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML), r.skipNextNewLine = !0, r.framesetOk = !1;
}
function wcr(r, e) {
  const a = r.openElements.tmplCount > 0;
  (!r.formElement || a) && (r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML), a || (r.formElement = r.openElements.current));
}
function _cr(r, e) {
  r.framesetOk = !1;
  const a = e.tagID;
  for (let s = r.openElements.stackTop; s >= 0; s--) {
    const l = r.openElements.tagIDs[s];
    if (a === be.LI && l === be.LI || (a === be.DD || a === be.DT) && (l === be.DD || l === be.DT)) {
      r.openElements.generateImpliedEndTagsWithExclusion(l), r.openElements.popUntilTagNamePopped(l);
      break;
    }
    if (l !== be.ADDRESS && l !== be.DIV && l !== be.P && r._isSpecialElement(r.openElements.items[s], l)) break;
  }
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML);
}
function vcr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML), r.tokenizer.state = fh.PLAINTEXT;
}
function kcr(r, e) {
  r.openElements.hasInScope(be.BUTTON) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(be.BUTTON)), r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML), r.framesetOk = !1;
}
function xcr(r, e) {
  const a = r.activeFormattingElements.getElementEntryInScopeWithTagName(Gn.A);
  a && (YNe(r, e), r.openElements.remove(a.element), r.activeFormattingElements.removeEntry(a)), r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML), r.activeFormattingElements.pushElement(r.openElements.current, e);
}
function Ccr(r, e) {
  r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML), r.activeFormattingElements.pushElement(r.openElements.current, e);
}
function Scr(r, e) {
  r._reconstructActiveFormattingElements(), r.openElements.hasInScope(be.NOBR) && (YNe(r, e), r._reconstructActiveFormattingElements()), r._insertElement(e, di.HTML), r.activeFormattingElements.pushElement(r.openElements.current, e);
}
function Ecr(r, e) {
  r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML), r.activeFormattingElements.insertMarker(), r.framesetOk = !1;
}
function Acr(r, e) {
  r.treeAdapter.getDocumentMode(r.document) !== d3.QUIRKS && r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._insertElement(e, di.HTML), r.framesetOk = !1, r.insertionMode = an.IN_TABLE;
}
function IRt(r, e) {
  r._reconstructActiveFormattingElements(), r._appendElement(e, di.HTML), r.framesetOk = !1, e.ackSelfClosing = !0;
}
function NRt(r) {
  const e = VNe(r, mP.TYPE);
  return e != null && e.toLowerCase() === Alr;
}
function Tcr(r, e) {
  r._reconstructActiveFormattingElements(), r._appendElement(e, di.HTML), NRt(e) || (r.framesetOk = !1), e.ackSelfClosing = !0;
}
function $cr(r, e) {
  r._appendElement(e, di.HTML), e.ackSelfClosing = !0;
}
function Icr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._appendElement(e, di.HTML), r.framesetOk = !1, e.ackSelfClosing = !0;
}
function Ncr(r, e) {
  e.tagName = Gn.IMG, e.tagID = be.IMG, IRt(r, e);
}
function Rcr(r, e) {
  r._insertElement(e, di.HTML), r.skipNextNewLine = !0, r.tokenizer.state = fh.RCDATA, r.originalInsertionMode = r.insertionMode, r.framesetOk = !1, r.insertionMode = an.TEXT;
}
function Mcr(r, e) {
  r.openElements.hasInButtonScope(be.P) && r._closePElement(), r._reconstructActiveFormattingElements(), r.framesetOk = !1, r._switchToTextParsing(e, fh.RAWTEXT);
}
function Pcr(r, e) {
  r.framesetOk = !1, r._switchToTextParsing(e, fh.RAWTEXT);
}
function RRt(r, e) {
  r._switchToTextParsing(e, fh.RAWTEXT);
}
function jcr(r, e) {
  r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML), r.framesetOk = !1, r.insertionMode = r.insertionMode === an.IN_TABLE || r.insertionMode === an.IN_CAPTION || r.insertionMode === an.IN_TABLE_BODY || r.insertionMode === an.IN_ROW || r.insertionMode === an.IN_CELL ? an.IN_SELECT_IN_TABLE : an.IN_SELECT;
}
function Lcr(r, e) {
  r.openElements.currentTagId === be.OPTION && r.openElements.pop(), r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML);
}
function Dcr(r, e) {
  r.openElements.hasInScope(be.RUBY) && r.openElements.generateImpliedEndTags(), r._insertElement(e, di.HTML);
}
function Fcr(r, e) {
  r.openElements.hasInScope(be.RUBY) && r.openElements.generateImpliedEndTagsWithExclusion(be.RTC), r._insertElement(e, di.HTML);
}
function Ocr(r, e) {
  r._reconstructActiveFormattingElements(), SRt(e), XNe(e), e.selfClosing ? r._appendElement(e, di.MATHML) : r._insertElement(e, di.MATHML), e.ackSelfClosing = !0;
}
function zcr(r, e) {
  r._reconstructActiveFormattingElements(), ERt(e), XNe(e), e.selfClosing ? r._appendElement(e, di.SVG) : r._insertElement(e, di.SVG), e.ackSelfClosing = !0;
}
function MRt(r, e) {
  r._reconstructActiveFormattingElements(), r._insertElement(e, di.HTML);
}
function S0(r, e) {
  switch (e.tagID) {
    case be.I:
    case be.S:
    case be.B:
    case be.U:
    case be.EM:
    case be.TT:
    case be.BIG:
    case be.CODE:
    case be.FONT:
    case be.SMALL:
    case be.STRIKE:
    case be.STRONG:
      {
        Ccr(r, e);
        break;
      }
    case be.A:
      {
        xcr(r, e);
        break;
      }
    case be.H1:
    case be.H2:
    case be.H3:
    case be.H4:
    case be.H5:
    case be.H6:
      {
        bcr(r, e);
        break;
      }
    case be.P:
    case be.DL:
    case be.OL:
    case be.UL:
    case be.DIV:
    case be.DIR:
    case be.NAV:
    case be.MAIN:
    case be.MENU:
    case be.ASIDE:
    case be.CENTER:
    case be.FIGURE:
    case be.FOOTER:
    case be.HEADER:
    case be.HGROUP:
    case be.DIALOG:
    case be.DETAILS:
    case be.ADDRESS:
    case be.ARTICLE:
    case be.SEARCH:
    case be.SECTION:
    case be.SUMMARY:
    case be.FIELDSET:
    case be.BLOCKQUOTE:
    case be.FIGCAPTION:
      {
        gcr(r, e);
        break;
      }
    case be.LI:
    case be.DD:
    case be.DT:
      {
        _cr(r, e);
        break;
      }
    case be.BR:
    case be.IMG:
    case be.WBR:
    case be.AREA:
    case be.EMBED:
    case be.KEYGEN:
      {
        IRt(r, e);
        break;
      }
    case be.HR:
      {
        Icr(r, e);
        break;
      }
    case be.RB:
    case be.RTC:
      {
        Dcr(r, e);
        break;
      }
    case be.RT:
    case be.RP:
      {
        Fcr(r, e);
        break;
      }
    case be.PRE:
    case be.LISTING:
      {
        ycr(r, e);
        break;
      }
    case be.XMP:
      {
        Mcr(r, e);
        break;
      }
    case be.SVG:
      {
        zcr(r, e);
        break;
      }
    case be.HTML:
      {
        mcr(r, e);
        break;
      }
    case be.BASE:
    case be.LINK:
    case be.META:
    case be.STYLE:
    case be.TITLE:
    case be.SCRIPT:
    case be.BGSOUND:
    case be.BASEFONT:
    case be.TEMPLATE:
      {
        G4(r, e);
        break;
      }
    case be.BODY:
      {
        fcr(r, e);
        break;
      }
    case be.FORM:
      {
        wcr(r, e);
        break;
      }
    case be.NOBR:
      {
        Scr(r, e);
        break;
      }
    case be.MATH:
      {
        Ocr(r, e);
        break;
      }
    case be.TABLE:
      {
        Acr(r, e);
        break;
      }
    case be.INPUT:
      {
        Tcr(r, e);
        break;
      }
    case be.PARAM:
    case be.TRACK:
    case be.SOURCE:
      {
        $cr(r, e);
        break;
      }
    case be.IMAGE:
      {
        Ncr(r, e);
        break;
      }
    case be.BUTTON:
      {
        kcr(r, e);
        break;
      }
    case be.APPLET:
    case be.OBJECT:
    case be.MARQUEE:
      {
        Ecr(r, e);
        break;
      }
    case be.IFRAME:
      {
        Pcr(r, e);
        break;
      }
    case be.SELECT:
      {
        jcr(r, e);
        break;
      }
    case be.OPTION:
    case be.OPTGROUP:
      {
        Lcr(r, e);
        break;
      }
    case be.NOEMBED:
    case be.NOFRAMES:
      {
        RRt(r, e);
        break;
      }
    case be.FRAMESET:
      {
        hcr(r, e);
        break;
      }
    case be.TEXTAREA:
      {
        Rcr(r, e);
        break;
      }
    case be.NOSCRIPT:
      {
        r.options.scriptingEnabled ? RRt(r, e) : MRt(r, e);
        break;
      }
    case be.PLAINTEXT:
      {
        vcr(r, e);
        break;
      }
    case be.COL:
    case be.TH:
    case be.TD:
    case be.TR:
    case be.HEAD:
    case be.FRAME:
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
    case be.CAPTION:
    case be.COLGROUP:
      break;
    default:
      MRt(r, e);
  }
}
function Bcr(r, e) {
  if (r.openElements.hasInScope(be.BODY) && (r.insertionMode = an.AFTER_BODY, r.options.sourceCodeLocationInfo)) {
    const a = r.openElements.tryPeekProperlyNestedBodyElement();
    a && r._setEndLocation(a, e);
  }
}
function qcr(r, e) {
  r.openElements.hasInScope(be.BODY) && (r.insertionMode = an.AFTER_BODY, qRt(r, e));
}
function Ucr(r, e) {
  const a = e.tagID;
  r.openElements.hasInScope(a) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(a));
}
function Gcr(r) {
  const e = r.openElements.tmplCount > 0,
    {
      formElement: a
    } = r;
  e || (r.formElement = null), (a || e) && r.openElements.hasInScope(be.FORM) && (r.openElements.generateImpliedEndTags(), e ? r.openElements.popUntilTagNamePopped(be.FORM) : a && r.openElements.remove(a));
}
function Wcr(r) {
  r.openElements.hasInButtonScope(be.P) || r._insertFakeElement(Gn.P, be.P), r._closePElement();
}
function Hcr(r) {
  r.openElements.hasInListItemScope(be.LI) && (r.openElements.generateImpliedEndTagsWithExclusion(be.LI), r.openElements.popUntilTagNamePopped(be.LI));
}
function Vcr(r, e) {
  const a = e.tagID;
  r.openElements.hasInScope(a) && (r.openElements.generateImpliedEndTagsWithExclusion(a), r.openElements.popUntilTagNamePopped(a));
}
function Zcr(r) {
  r.openElements.hasNumberedHeaderInScope() && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilNumberedHeaderPopped());
}
function Kcr(r, e) {
  const a = e.tagID;
  r.openElements.hasInScope(a) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(a), r.activeFormattingElements.clearToLastMarker());
}
function Xcr(r) {
  r._reconstructActiveFormattingElements(), r._insertFakeElement(Gn.BR, be.BR), r.openElements.pop(), r.framesetOk = !1;
}
function PRt(r, e) {
  const a = e.tagName,
    s = e.tagID;
  for (let l = r.openElements.stackTop; l > 0; l--) {
    const u = r.openElements.items[l],
      p = r.openElements.tagIDs[l];
    if (s === p && (s !== be.UNKNOWN || r.treeAdapter.getTagName(u) === a)) {
      r.openElements.generateImpliedEndTagsWithExclusion(s), r.openElements.stackTop >= l && r.openElements.shortenToLength(l);
      break;
    }
    if (r._isSpecialElement(u, p)) break;
  }
}
function Ffe(r, e) {
  switch (e.tagID) {
    case be.A:
    case be.B:
    case be.I:
    case be.S:
    case be.U:
    case be.EM:
    case be.TT:
    case be.BIG:
    case be.CODE:
    case be.FONT:
    case be.NOBR:
    case be.SMALL:
    case be.STRIKE:
    case be.STRONG:
      {
        YNe(r, e);
        break;
      }
    case be.P:
      {
        Wcr(r);
        break;
      }
    case be.DL:
    case be.UL:
    case be.OL:
    case be.DIR:
    case be.DIV:
    case be.NAV:
    case be.PRE:
    case be.MAIN:
    case be.MENU:
    case be.ASIDE:
    case be.BUTTON:
    case be.CENTER:
    case be.FIGURE:
    case be.FOOTER:
    case be.HEADER:
    case be.HGROUP:
    case be.DIALOG:
    case be.ADDRESS:
    case be.ARTICLE:
    case be.DETAILS:
    case be.SEARCH:
    case be.SECTION:
    case be.SUMMARY:
    case be.LISTING:
    case be.FIELDSET:
    case be.BLOCKQUOTE:
    case be.FIGCAPTION:
      {
        Ucr(r, e);
        break;
      }
    case be.LI:
      {
        Hcr(r);
        break;
      }
    case be.DD:
    case be.DT:
      {
        Vcr(r, e);
        break;
      }
    case be.H1:
    case be.H2:
    case be.H3:
    case be.H4:
    case be.H5:
    case be.H6:
      {
        Zcr(r);
        break;
      }
    case be.BR:
      {
        Xcr(r);
        break;
      }
    case be.BODY:
      {
        Bcr(r, e);
        break;
      }
    case be.HTML:
      {
        qcr(r, e);
        break;
      }
    case be.FORM:
      {
        Gcr(r);
        break;
      }
    case be.APPLET:
    case be.OBJECT:
    case be.MARQUEE:
      {
        Kcr(r, e);
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    default:
      PRt(r, e);
  }
}
function jRt(r, e) {
  r.tmplInsertionModeStack.length > 0 ? BRt(r, e) : QNe(r, e);
}
function Ycr(r, e) {
  var a;
  e.tagID === be.SCRIPT && ((a = r.scriptHandler) === null || a === void 0 || a.call(r, r.openElements.current)), r.openElements.pop(), r.insertionMode = r.originalInsertionMode;
}
function Jcr(r, e) {
  r._err(e, kr.eofInElementThatCanContainOnlyText), r.openElements.pop(), r.insertionMode = r.originalInsertionMode, r.onEof(e);
}
function eRe(r, e) {
  if (r.openElements.currentTagId !== void 0 && GRt.has(r.openElements.currentTagId)) switch (r.pendingCharacterTokens.length = 0, r.hasNonWhitespacePendingCharacterToken = !1, r.originalInsertionMode = r.insertionMode, r.insertionMode = an.IN_TABLE_TEXT, e.type) {
    case su.CHARACTER:
      {
        DRt(r, e);
        break;
      }
    case su.WHITESPACE_CHARACTER:
      {
        LRt(r, e);
        break;
      }
  } else wJ(r, e);
}
function Qcr(r, e) {
  r.openElements.clearBackToTableContext(), r.activeFormattingElements.insertMarker(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_CAPTION;
}
function elr(r, e) {
  r.openElements.clearBackToTableContext(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_COLUMN_GROUP;
}
function tlr(r, e) {
  r.openElements.clearBackToTableContext(), r._insertFakeElement(Gn.COLGROUP, be.COLGROUP), r.insertionMode = an.IN_COLUMN_GROUP, tRe(r, e);
}
function nlr(r, e) {
  r.openElements.clearBackToTableContext(), r._insertElement(e, di.HTML), r.insertionMode = an.IN_TABLE_BODY;
}
function rlr(r, e) {
  r.openElements.clearBackToTableContext(), r._insertFakeElement(Gn.TBODY, be.TBODY), r.insertionMode = an.IN_TABLE_BODY, zfe(r, e);
}
function ilr(r, e) {
  r.openElements.hasInTableScope(be.TABLE) && (r.openElements.popUntilTagNamePopped(be.TABLE), r._resetInsertionMode(), r._processStartTag(e));
}
function alr(r, e) {
  NRt(e) ? r._appendElement(e, di.HTML) : wJ(r, e), e.ackSelfClosing = !0;
}
function olr(r, e) {
  !r.formElement && r.openElements.tmplCount === 0 && (r._insertElement(e, di.HTML), r.formElement = r.openElements.current, r.openElements.pop());
}
function OB(r, e) {
  switch (e.tagID) {
    case be.TD:
    case be.TH:
    case be.TR:
      {
        rlr(r, e);
        break;
      }
    case be.STYLE:
    case be.SCRIPT:
    case be.TEMPLATE:
      {
        G4(r, e);
        break;
      }
    case be.COL:
      {
        tlr(r, e);
        break;
      }
    case be.FORM:
      {
        olr(r, e);
        break;
      }
    case be.TABLE:
      {
        ilr(r, e);
        break;
      }
    case be.TBODY:
    case be.TFOOT:
    case be.THEAD:
      {
        nlr(r, e);
        break;
      }
    case be.INPUT:
      {
        alr(r, e);
        break;
      }
    case be.CAPTION:
      {
        Qcr(r, e);
        break;
      }
    case be.COLGROUP:
      {
        elr(r, e);
        break;
      }
    default:
      wJ(r, e);
  }
}
function yJ(r, e) {
  switch (e.tagID) {
    case be.TABLE:
      {
        r.openElements.hasInTableScope(be.TABLE) && (r.openElements.popUntilTagNamePopped(be.TABLE), r._resetInsertionMode());
        break;
      }
    case be.TEMPLATE:
      {
        hP(r, e);
        break;
      }
    case be.BODY:
    case be.CAPTION:
    case be.COL:
    case be.COLGROUP:
    case be.HTML:
    case be.TBODY:
    case be.TD:
    case be.TFOOT:
    case be.TH:
    case be.THEAD:
    case be.TR:
      break;
    default:
      wJ(r, e);
  }
}
function wJ(r, e) {
  const a = r.fosterParentingEnabled;
  r.fosterParentingEnabled = !0, Dfe(r, e), r.fosterParentingEnabled = a;
}
function LRt(r, e) {
  r.pendingCharacterTokens.push(e);
}
function DRt(r, e) {
  r.pendingCharacterTokens.push(e), r.hasNonWhitespacePendingCharacterToken = !0;
}
function _J(r, e) {
  let a = 0;
  if (r.hasNonWhitespacePendingCharacterToken) for (; a < r.pendingCharacterTokens.length; a++) wJ(r, r.pendingCharacterTokens[a]);else for (; a < r.pendingCharacterTokens.length; a++) r._insertCharacters(r.pendingCharacterTokens[a]);
  r.insertionMode = r.originalInsertionMode, r._processToken(e);
}
function slr(r, e) {
  const a = e.tagID;
  ZRt.has(a) ? r.openElements.hasInTableScope(be.CAPTION) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(be.CAPTION), r.activeFormattingElements.clearToLastMarker(), r.insertionMode = an.IN_TABLE, OB(r, e)) : S0(r, e);
}
function clr(r, e) {
  const a = e.tagID;
  switch (a) {
    case be.CAPTION:
    case be.TABLE:
      {
        r.openElements.hasInTableScope(be.CAPTION) && (r.openElements.generateImpliedEndTags(), r.openElements.popUntilTagNamePopped(be.CAPTION), r.activeFormattingElements.clearToLastMarker(), r.insertionMode = an.IN_TABLE, a === be.TABLE && yJ(r, e));
        break;
      }
    case be.BODY:
    case be.COL:
    case be.COLGROUP:
    case be.HTML:
    case be.TBODY:
    case be.TD:
    case be.TFOOT:
    case be.TH:
    case be.THEAD:
    case be.TR:
      break;
    default:
      Ffe(r, e);
  }
}