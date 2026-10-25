function QPh(t, e) {
  return e.some(n => t.startsWith(n));
}
function zP1(t) {
  return t.name === spa && t.publicId === null && (t.systemId === null || t.systemId === ZPh);
}
function VP1(t) {
  if (t.name !== spa) return e2e.QUIRKS;
  const {
    systemId: e
  } = t;
  if (e && e.toLowerCase() === JPh) return e2e.QUIRKS;
  let {
    publicId: n
  } = t;
  if (n !== null) {
    if (n = n.toLowerCase(), tMh.has(n)) return e2e.QUIRKS;
    let i = e === null ? eMh : opa;
    if (QPh(n, i)) return e2e.QUIRKS;
    if (i = e === null ? apa : nMh, QPh(n, i)) return e2e.LIMITED_QUIRKS;
  }
  return e2e.NO_QUIRKS;
}
var spa,
  ZPh,
  JPh,
  opa,
  eMh,
  tMh,
  apa,
  nMh,
  KP1 = L({
    "doctype.js"() {
      E(), Qit(), spa = "html", ZPh = "about:legacy-compat", JPh = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd", opa = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"], eMh = [...opa, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"], tMh = new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]), apa = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], nMh = [...apa, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"];
    }
  });
function YP1(t) {
  const e = t.tagID;
  return e === rn.FONT && t.attrs.some(({
    name: i
  }) => i === Ljt.COLOR || i === Ljt.SIZE || i === Ljt.FACE) || uMh.has(e);
}
function iMh(t) {
  for (let e = 0; e < t.attrs.length; e++) if (t.attrs[e].name === sMh) {
    t.attrs[e].name = oMh;
    break;
  }
}
function rMh(t) {
  for (let e = 0; e < t.attrs.length; e++) {
    const n = aMh.get(t.attrs[e].name);
    n != null && (t.attrs[e].name = n);
  }
}
function lpa(t) {
  for (let e = 0; e < t.attrs.length; e++) {
    const n = lMh.get(t.attrs[e].name);
    n && (t.attrs[e].prefix = n.prefix, t.attrs[e].name = n.name, t.attrs[e].namespace = n.namespace);
  }
}
function XP1(t) {
  const e = cMh.get(t.tagName);
  e != null && (t.tagName = e, t.tagID = uSn(t.tagName));
}
function QP1(t, e) {
  return e === op.MATHML && (t === rn.MI || t === rn.MO || t === rn.MN || t === rn.MS || t === rn.MTEXT);
}
function ZP1(t, e, n) {
  if (e === op.MATHML && t === rn.ANNOTATION_XML) {
    for (let i = 0; i < n.length; i++) if (n[i].name === Ljt.ENCODING) {
      const r = n[i].value.toLowerCase();
      return r === cpa.TEXT_HTML || r === cpa.APPLICATION_XML;
    }
  }
  return e === op.SVG && (t === rn.FOREIGN_OBJECT || t === rn.DESC || t === rn.TITLE);
}
function JP1(t, e, n, i) {
  return (!i || i === op.HTML) && ZP1(t, e, n) || (!i || i === op.MATHML) && QP1(t, e);
}
var cpa,
  sMh,
  oMh,
  aMh,
  lMh,
  cMh,
  uMh,
  dMh = L({
    "foreign-content.js"() {
      E(), Qit(), cpa = {
        TEXT_HTML: "text/html",
        APPLICATION_XML: "application/xhtml+xml"
      }, sMh = "definitionurl", oMh = "definitionURL", aMh = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map(t => [t.toLowerCase(), t])), lMh = new Map([["xlink:actuate", {
        prefix: "xlink",
        name: "actuate",
        namespace: op.XLINK
      }], ["xlink:arcrole", {
        prefix: "xlink",
        name: "arcrole",
        namespace: op.XLINK
      }], ["xlink:href", {
        prefix: "xlink",
        name: "href",
        namespace: op.XLINK
      }], ["xlink:role", {
        prefix: "xlink",
        name: "role",
        namespace: op.XLINK
      }], ["xlink:show", {
        prefix: "xlink",
        name: "show",
        namespace: op.XLINK
      }], ["xlink:title", {
        prefix: "xlink",
        name: "title",
        namespace: op.XLINK
      }], ["xlink:type", {
        prefix: "xlink",
        name: "type",
        namespace: op.XLINK
      }], ["xml:lang", {
        prefix: "xml",
        name: "lang",
        namespace: op.XML
      }], ["xml:space", {
        prefix: "xml",
        name: "space",
        namespace: op.XML
      }], ["xmlns", {
        prefix: "",
        name: "xmlns",
        namespace: op.XMLNS
      }], ["xmlns:xlink", {
        prefix: "xmlns",
        name: "xlink",
        namespace: op.XMLNS
      }]]), cMh = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map(t => [t.toLowerCase(), t])), uMh = new Set([rn.B, rn.BIG, rn.BLOCKQUOTE, rn.BODY, rn.BR, rn.CENTER, rn.CODE, rn.DD, rn.DIV, rn.DL, rn.DT, rn.EM, rn.EMBED, rn.H1, rn.H2, rn.H3, rn.H4, rn.H5, rn.H6, rn.HEAD, rn.HR, rn.I, rn.IMG, rn.LI, rn.LISTING, rn.MENU, rn.META, rn.NOBR, rn.OL, rn.P, rn.PRE, rn.RUBY, rn.S, rn.SMALL, rn.SPAN, rn.STRONG, rn.STRIKE, rn.SUB, rn.SUP, rn.TABLE, rn.TT, rn.U, rn.UL, rn.VAR]);
    }
  });
function eM1(t, e) {
  let n = t.activeFormattingElements.getElementEntryInScopeWithTagName(e.tagName);
  return n ? t.openElements.contains(n.element) ? t.openElements.hasInScope(e.tagID) || (n = null) : (t.activeFormattingElements.removeEntry(n), n = null) : _Mh(t, e), n;
}
function tM1(t, e) {
  let n = null,
    i = t.openElements.stackTop;
  for (; i >= 0; i--) {
    const r = t.openElements.items[i];
    if (r === e.element) break;
    t._isSpecialElement(r, t.openElements.tagIDs[i]) && (n = r);
  }
  return n || (t.openElements.shortenToLength(Math.max(i, 0)), t.activeFormattingElements.removeEntry(e)), n;
}
function nM1(t, e, n) {
  let i = e,
    r = t.openElements.getCommonAncestor(e);
  for (let s = 0, o = r; o !== n; s++, o = r) {
    r = t.openElements.getCommonAncestor(o);
    const a = t.activeFormattingElements.getElementEntry(o),
      l = a && s >= RMh;
    !a || l ? (l && t.activeFormattingElements.removeEntry(a), t.openElements.remove(o)) : (o = iM1(t, a), i === e && (t.activeFormattingElements.bookmark = a), t.treeAdapter.detachNode(i), t.treeAdapter.appendChild(o, i), i = o);
  }
  return i;
}
function iM1(t, e) {
  const n = t.treeAdapter.getNamespaceURI(e.element),
    i = t.treeAdapter.createElement(e.token.tagName, n, e.token.attrs);
  return t.openElements.replace(e.element, i), e.element = i, i;
}
function rM1(t, e, n) {
  const i = t.treeAdapter.getTagName(e),
    r = uSn(i);
  if (t._isElementCausesFosterParenting(r)) t._fosterParentElement(n);else {
    const s = t.treeAdapter.getNamespaceURI(e);
    r === rn.TEMPLATE && s === op.HTML && (e = t.treeAdapter.getTemplateContent(e)), t.treeAdapter.appendChild(e, n);
  }
}
function sM1(t, e, n) {
  const i = t.treeAdapter.getNamespaceURI(n.element),
    {
      token: r
    } = n,
    s = t.treeAdapter.createElement(r.tagName, i, r.attrs);
  t._adoptNodes(e, s), t.treeAdapter.appendChild(e, s), t.activeFormattingElements.insertElementAfterBookmark(s, r), t.activeFormattingElements.removeEntry(n), t.openElements.remove(n.element), t.openElements.insertAfter(e, s, r.tagID);
}
function upa(t, e) {
  for (let n = 0; n < AMh; n++) {
    const i = eM1(t, e);
    if (!i) break;
    const r = tM1(t, i);
    if (!r) break;
    t.activeFormattingElements.bookmark = i;
    const s = nM1(t, r, i.element),
      o = t.openElements.getCommonAncestor(i.element);
    t.treeAdapter.detachNode(s), o && rM1(t, o, s), sM1(t, r, i);
  }
}
function dpa(t, e) {
  t._appendCommentNode(e, t.openElements.currentTmplContentOrNode);
}
function oM1(t, e) {
  t._appendCommentNode(e, t.openElements.items[0]);
}
function aM1(t, e) {
  t._appendCommentNode(e, t.document);
}
function hpa(t, e) {
  if (t.stopped = !0, e.location) {
    const n = t.fragmentContext ? 0 : 2;
    for (let i = t.openElements.stackTop; i >= n; i--) t._setEndLocation(t.openElements.items[i], e);
    if (!t.fragmentContext && t.openElements.stackTop >= 0) {
      const i = t.openElements.items[0],
        r = t.treeAdapter.getNodeSourceCodeLocation(i);
      if (r && !r.endTag && (t._setEndLocation(i, e), t.openElements.stackTop >= 1)) {
        const s = t.openElements.items[1],
          o = t.treeAdapter.getNodeSourceCodeLocation(s);
        o && !o.endTag && t._setEndLocation(s, e);
      }
    }
  }
}
function lM1(t, e) {
  t._setDocumentType(e);
  const n = e.forceQuirks ? e2e.QUIRKS : VP1(e);
  zP1(e) || t._err(e, mu.nonConformingDoctype), t.treeAdapter.setDocumentMode(t.document, n), t.insertionMode = Po.BEFORE_HTML;
}
function emi(t, e) {
  t._err(e, mu.missingDoctype, !0), t.treeAdapter.setDocumentMode(t.document, e2e.QUIRKS), t.insertionMode = Po.BEFORE_HTML, t._processToken(e);
}
function cM1(t, e) {
  e.tagID === rn.HTML ? (t._insertElement(e, op.HTML), t.insertionMode = Po.BEFORE_HEAD) : tmi(t, e);
}
function uM1(t, e) {
  const n = e.tagID;
  (n === rn.HTML || n === rn.HEAD || n === rn.BODY || n === rn.BR) && tmi(t, e);
}
function tmi(t, e) {
  t._insertFakeRootElement(), t.insertionMode = Po.BEFORE_HEAD, t._processToken(e);
}
function dM1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.HEAD:
      {
        t._insertElement(e, op.HTML), t.headElement = t.openElements.current, t.insertionMode = Po.IN_HEAD;
        break;
      }
    default:
      nmi(t, e);
  }
}
function hM1(t, e) {
  const n = e.tagID;
  n === rn.HEAD || n === rn.BODY || n === rn.HTML || n === rn.BR ? nmi(t, e) : t._err(e, mu.endTagWithoutMatchingOpenElement);
}
function nmi(t, e) {
  t._insertFakeElement(ql.HEAD, rn.HEAD), t.headElement = t.openElements.current, t.insertionMode = Po.IN_HEAD, t._processToken(e);
}
function h5e(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.BASE:
    case rn.BASEFONT:
    case rn.BGSOUND:
    case rn.LINK:
    case rn.META:
      {
        t._appendElement(e, op.HTML), e.ackSelfClosing = !0;
        break;
      }
    case rn.TITLE:
      {
        t._switchToTextParsing(e, Jj.RCDATA);
        break;
      }
    case rn.NOSCRIPT:
      {
        t.options.scriptingEnabled ? t._switchToTextParsing(e, Jj.RAWTEXT) : (t._insertElement(e, op.HTML), t.insertionMode = Po.IN_HEAD_NO_SCRIPT);
        break;
      }
    case rn.NOFRAMES:
    case rn.STYLE:
      {
        t._switchToTextParsing(e, Jj.RAWTEXT);
        break;
      }
    case rn.SCRIPT:
      {
        t._switchToTextParsing(e, Jj.SCRIPT_DATA);
        break;
      }
    case rn.TEMPLATE:
      {
        t._insertTemplate(e), t.activeFormattingElements.insertMarker(), t.framesetOk = !1, t.insertionMode = Po.IN_TEMPLATE, t.tmplInsertionModeStack.unshift(Po.IN_TEMPLATE);
        break;
      }
    case rn.HEAD:
      {
        t._err(e, mu.misplacedStartTagForHeadElement);
        break;
      }
    default:
      imi(t, e);
  }
}
function pM1(t, e) {
  switch (e.tagID) {
    case rn.HEAD:
      {
        t.openElements.pop(), t.insertionMode = Po.AFTER_HEAD;
        break;
      }
    case rn.BODY:
    case rn.BR:
    case rn.HTML:
      {
        imi(t, e);
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    default:
      t._err(e, mu.endTagWithoutMatchingOpenElement);
  }
}
function Ojt(t, e) {
  t.openElements.tmplCount > 0 ? (t.openElements.generateImpliedEndTagsThoroughly(), t.openElements.currentTagId !== rn.TEMPLATE && t._err(e, mu.closingOfElementWithOpenChildElements), t.openElements.popUntilTagNamePopped(rn.TEMPLATE), t.activeFormattingElements.clearToLastMarker(), t.tmplInsertionModeStack.shift(), t._resetInsertionMode()) : t._err(e, mu.endTagWithoutMatchingOpenElement);
}
function imi(t, e) {
  t.openElements.pop(), t.insertionMode = Po.AFTER_HEAD, t._processToken(e);
}
function mM1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.BASEFONT:
    case rn.BGSOUND:
    case rn.HEAD:
    case rn.LINK:
    case rn.META:
    case rn.NOFRAMES:
    case rn.STYLE:
      {
        h5e(t, e);
        break;
      }
    case rn.NOSCRIPT:
      {
        t._err(e, mu.nestedNoscriptInHead);
        break;
      }
    default:
      rmi(t, e);
  }
}
function fM1(t, e) {
  switch (e.tagID) {
    case rn.NOSCRIPT:
      {
        t.openElements.pop(), t.insertionMode = Po.IN_HEAD;
        break;
      }
    case rn.BR:
      {
        rmi(t, e);
        break;
      }
    default:
      t._err(e, mu.endTagWithoutMatchingOpenElement);
  }
}
function rmi(t, e) {
  const n = e.type === qI.EOF ? mu.openElementsLeftAfterEof : mu.disallowedContentInNoscriptInHead;
  t._err(e, n), t.openElements.pop(), t.insertionMode = Po.IN_HEAD, t._processToken(e);
}
function gM1(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.BODY:
      {
        t._insertElement(e, op.HTML), t.framesetOk = !1, t.insertionMode = Po.IN_BODY;
        break;
      }
    case rn.FRAMESET:
      {
        t._insertElement(e, op.HTML), t.insertionMode = Po.IN_FRAMESET;
        break;
      }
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
        t._err(e, mu.abandonedHeadElementChild), t.openElements.push(t.headElement, rn.HEAD), h5e(t, e), t.openElements.remove(t.headElement);
        break;
      }
    case rn.HEAD:
      {
        t._err(e, mu.misplacedStartTagForHeadElement);
        break;
      }
    default:
      smi(t, e);
  }
}
function vM1(t, e) {
  switch (e.tagID) {
    case rn.BODY:
    case rn.HTML:
    case rn.BR:
      {
        smi(t, e);
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    default:
      t._err(e, mu.endTagWithoutMatchingOpenElement);
  }
}
function smi(t, e) {
  t._insertFakeElement(ql.BODY, rn.BODY), t.insertionMode = Po.IN_BODY, _6r(t, e);
}
function _6r(t, e) {
  switch (e.type) {
    case qI.CHARACTER:
      {
        pMh(t, e);
        break;
      }
    case qI.WHITESPACE_CHARACTER:
      {
        hMh(t, e);
        break;
      }
    case qI.COMMENT:
      {
        dpa(t, e);
        break;
      }
    case qI.START_TAG:
      {
        qoe(t, e);
        break;
      }
    case qI.END_TAG:
      {
        b6r(t, e);
        break;
      }
    case qI.EOF:
      {
        bMh(t, e);
        break;
      }
    default:
  }
}
function hMh(t, e) {
  t._reconstructActiveFormattingElements(), t._insertCharacters(e);
}
function pMh(t, e) {
  t._reconstructActiveFormattingElements(), t._insertCharacters(e), t.framesetOk = !1;
}
function _M1(t, e) {
  t.openElements.tmplCount === 0 && t.treeAdapter.adoptAttributes(t.openElements.items[0], e.attrs);
}
function bM1(t, e) {
  const n = t.openElements.tryPeekProperlyNestedBodyElement();
  n && t.openElements.tmplCount === 0 && (t.framesetOk = !1, t.treeAdapter.adoptAttributes(n, e.attrs));
}
function yM1(t, e) {
  const n = t.openElements.tryPeekProperlyNestedBodyElement();
  t.framesetOk && n && (t.treeAdapter.detachNode(n), t.openElements.popAllUpToHtmlElement(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_FRAMESET);
}
function SM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML);
}
function kM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t.openElements.currentTagId !== void 0 && f6r.has(t.openElements.currentTagId) && t.openElements.pop(), t._insertElement(e, op.HTML);
}
function wM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML), t.skipNextNewLine = !0, t.framesetOk = !1;
}
function CM1(t, e) {
  const n = t.openElements.tmplCount > 0;
  (!t.formElement || n) && (t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML), n || (t.formElement = t.openElements.current));
}
function TM1(t, e) {
  t.framesetOk = !1;
  const n = e.tagID;
  for (let i = t.openElements.stackTop; i >= 0; i--) {
    const r = t.openElements.tagIDs[i];
    if (n === rn.LI && r === rn.LI || (n === rn.DD || n === rn.DT) && (r === rn.DD || r === rn.DT)) {
      t.openElements.generateImpliedEndTagsWithExclusion(r), t.openElements.popUntilTagNamePopped(r);
      break;
    }
    if (r !== rn.ADDRESS && r !== rn.DIV && r !== rn.P && t._isSpecialElement(t.openElements.items[i], r)) break;
  }
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML);
}
function EM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML), t.tokenizer.state = Jj.PLAINTEXT;
}
function IM1(t, e) {
  t.openElements.hasInScope(rn.BUTTON) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(rn.BUTTON)), t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML), t.framesetOk = !1;
}
function xM1(t, e) {
  const n = t.activeFormattingElements.getElementEntryInScopeWithTagName(ql.A);
  n && (upa(t, e), t.openElements.remove(n.element), t.activeFormattingElements.removeEntry(n)), t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
}
function AM1(t, e) {
  t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
}
function RM1(t, e) {
  t._reconstructActiveFormattingElements(), t.openElements.hasInScope(rn.NOBR) && (upa(t, e), t._reconstructActiveFormattingElements()), t._insertElement(e, op.HTML), t.activeFormattingElements.pushElement(t.openElements.current, e);
}
function PM1(t, e) {
  t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML), t.activeFormattingElements.insertMarker(), t.framesetOk = !1;
}
function MM1(t, e) {
  t.treeAdapter.getDocumentMode(t.document) !== e2e.QUIRKS && t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._insertElement(e, op.HTML), t.framesetOk = !1, t.insertionMode = Po.IN_TABLE;
}
function mMh(t, e) {
  t._reconstructActiveFormattingElements(), t._appendElement(e, op.HTML), t.framesetOk = !1, e.ackSelfClosing = !0;
}
function fMh(t) {
  const e = RPh(t, Ljt.TYPE);
  return e != null && e.toLowerCase() === xMh;
}
function DM1(t, e) {
  t._reconstructActiveFormattingElements(), t._appendElement(e, op.HTML), fMh(e) || (t.framesetOk = !1), e.ackSelfClosing = !0;
}
function NM1(t, e) {
  t._appendElement(e, op.HTML), e.ackSelfClosing = !0;
}
function LM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._appendElement(e, op.HTML), t.framesetOk = !1, e.ackSelfClosing = !0;
}
function OM1(t, e) {
  e.tagName = ql.IMG, e.tagID = rn.IMG, mMh(t, e);
}
function FM1(t, e) {
  t._insertElement(e, op.HTML), t.skipNextNewLine = !0, t.tokenizer.state = Jj.RCDATA, t.originalInsertionMode = t.insertionMode, t.framesetOk = !1, t.insertionMode = Po.TEXT;
}
function BM1(t, e) {
  t.openElements.hasInButtonScope(rn.P) && t._closePElement(), t._reconstructActiveFormattingElements(), t.framesetOk = !1, t._switchToTextParsing(e, Jj.RAWTEXT);
}
function UM1(t, e) {
  t.framesetOk = !1, t._switchToTextParsing(e, Jj.RAWTEXT);
}
function gMh(t, e) {
  t._switchToTextParsing(e, Jj.RAWTEXT);
}
function jM1(t, e) {
  t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML), t.framesetOk = !1, t.insertionMode = t.insertionMode === Po.IN_TABLE || t.insertionMode === Po.IN_CAPTION || t.insertionMode === Po.IN_TABLE_BODY || t.insertionMode === Po.IN_ROW || t.insertionMode === Po.IN_CELL ? Po.IN_SELECT_IN_TABLE : Po.IN_SELECT;
}
function $M1(t, e) {
  t.openElements.currentTagId === rn.OPTION && t.openElements.pop(), t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML);
}
function HM1(t, e) {
  t.openElements.hasInScope(rn.RUBY) && t.openElements.generateImpliedEndTags(), t._insertElement(e, op.HTML);
}
function WM1(t, e) {
  t.openElements.hasInScope(rn.RUBY) && t.openElements.generateImpliedEndTagsWithExclusion(rn.RTC), t._insertElement(e, op.HTML);
}
function GM1(t, e) {
  t._reconstructActiveFormattingElements(), iMh(e), lpa(e), e.selfClosing ? t._appendElement(e, op.MATHML) : t._insertElement(e, op.MATHML), e.ackSelfClosing = !0;
}
function qM1(t, e) {
  t._reconstructActiveFormattingElements(), rMh(e), lpa(e), e.selfClosing ? t._appendElement(e, op.SVG) : t._insertElement(e, op.SVG), e.ackSelfClosing = !0;
}
function vMh(t, e) {
  t._reconstructActiveFormattingElements(), t._insertElement(e, op.HTML);
}
function qoe(t, e) {
  switch (e.tagID) {
    case rn.I:
    case rn.S:
    case rn.B:
    case rn.U:
    case rn.EM:
    case rn.TT:
    case rn.BIG:
    case rn.CODE:
    case rn.FONT:
    case rn.SMALL:
    case rn.STRIKE:
    case rn.STRONG:
      {
        AM1(t, e);
        break;
      }
    case rn.A:
      {
        xM1(t, e);
        break;
      }
    case rn.H1:
    case rn.H2:
    case rn.H3:
    case rn.H4:
    case rn.H5:
    case rn.H6:
      {
        kM1(t, e);
        break;
      }
    case rn.P:
    case rn.DL:
    case rn.OL:
    case rn.UL:
    case rn.DIV:
    case rn.DIR:
    case rn.NAV:
    case rn.MAIN:
    case rn.MENU:
    case rn.ASIDE:
    case rn.CENTER:
    case rn.FIGURE:
    case rn.FOOTER:
    case rn.HEADER:
    case rn.HGROUP:
    case rn.DIALOG:
    case rn.DETAILS:
    case rn.ADDRESS:
    case rn.ARTICLE:
    case rn.SEARCH:
    case rn.SECTION:
    case rn.SUMMARY:
    case rn.FIELDSET:
    case rn.BLOCKQUOTE:
    case rn.FIGCAPTION:
      {
        SM1(t, e);
        break;
      }
    case rn.LI:
    case rn.DD:
    case rn.DT:
      {
        TM1(t, e);
        break;
      }
    case rn.BR:
    case rn.IMG:
    case rn.WBR:
    case rn.AREA:
    case rn.EMBED:
    case rn.KEYGEN:
      {
        mMh(t, e);
        break;
      }
    case rn.HR:
      {
        LM1(t, e);
        break;
      }
    case rn.RB:
    case rn.RTC:
      {
        HM1(t, e);
        break;
      }
    case rn.RT:
    case rn.RP:
      {
        WM1(t, e);
        break;
      }
    case rn.PRE:
    case rn.LISTING:
      {
        wM1(t, e);
        break;
      }
    case rn.XMP:
      {
        BM1(t, e);
        break;
      }
    case rn.SVG:
      {
        qM1(t, e);
        break;
      }
    case rn.HTML:
      {
        _M1(t, e);
        break;
      }
    case rn.BASE:
    case rn.LINK:
    case rn.META:
    case rn.STYLE:
    case rn.TITLE:
    case rn.SCRIPT:
    case rn.BGSOUND:
    case rn.BASEFONT:
    case rn.TEMPLATE:
      {
        h5e(t, e);
        break;
      }
    case rn.BODY:
      {
        bM1(t, e);
        break;
      }
    case rn.FORM:
      {
        CM1(t, e);
        break;
      }
    case rn.NOBR:
      {
        RM1(t, e);
        break;
      }
    case rn.MATH:
      {
        GM1(t, e);
        break;
      }
    case rn.TABLE:
      {
        MM1(t, e);
        break;
      }
    case rn.INPUT:
      {
        DM1(t, e);
        break;
      }
    case rn.PARAM:
    case rn.TRACK:
    case rn.SOURCE:
      {
        NM1(t, e);
        break;
      }
    case rn.IMAGE:
      {
        OM1(t, e);
        break;
      }
    case rn.BUTTON:
      {
        IM1(t, e);
        break;
      }
    case rn.APPLET:
    case rn.OBJECT:
    case rn.MARQUEE:
      {
        PM1(t, e);
        break;
      }
    case rn.IFRAME:
      {
        UM1(t, e);
        break;
      }
    case rn.SELECT:
      {
        jM1(t, e);
        break;
      }
    case rn.OPTION:
    case rn.OPTGROUP:
      {
        $M1(t, e);
        break;
      }
    case rn.NOEMBED:
    case rn.NOFRAMES:
      {
        gMh(t, e);
        break;
      }
    case rn.FRAMESET:
      {
        yM1(t, e);
        break;
      }
    case rn.TEXTAREA:
      {
        FM1(t, e);
        break;
      }
    case rn.NOSCRIPT:
      {
        t.options.scriptingEnabled ? gMh(t, e) : vMh(t, e);
        break;
      }
    case rn.PLAINTEXT:
      {
        EM1(t, e);
        break;
      }
    case rn.COL:
    case rn.TH:
    case rn.TD:
    case rn.TR:
    case rn.HEAD:
    case rn.FRAME:
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
    case rn.CAPTION:
    case rn.COLGROUP:
      break;
    default:
      vMh(t, e);
  }
}
function zM1(t, e) {
  if (t.openElements.hasInScope(rn.BODY) && (t.insertionMode = Po.AFTER_BODY, t.options.sourceCodeLocationInfo)) {
    const n = t.openElements.tryPeekProperlyNestedBodyElement();
    n && t._setEndLocation(n, e);
  }
}
function VM1(t, e) {
  t.openElements.hasInScope(rn.BODY) && (t.insertionMode = Po.AFTER_BODY, EMh(t, e));
}
function KM1(t, e) {
  const n = e.tagID;
  t.openElements.hasInScope(n) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(n));
}
function YM1(t) {
  const e = t.openElements.tmplCount > 0,
    {
      formElement: n
    } = t;
  e || (t.formElement = null), (n || e) && t.openElements.hasInScope(rn.FORM) && (t.openElements.generateImpliedEndTags(), e ? t.openElements.popUntilTagNamePopped(rn.FORM) : n && t.openElements.remove(n));
}
function XM1(t) {
  t.openElements.hasInButtonScope(rn.P) || t._insertFakeElement(ql.P, rn.P), t._closePElement();
}
function QM1(t) {
  t.openElements.hasInListItemScope(rn.LI) && (t.openElements.generateImpliedEndTagsWithExclusion(rn.LI), t.openElements.popUntilTagNamePopped(rn.LI));
}
function ZM1(t, e) {
  const n = e.tagID;
  t.openElements.hasInScope(n) && (t.openElements.generateImpliedEndTagsWithExclusion(n), t.openElements.popUntilTagNamePopped(n));
}
function JM1(t) {
  t.openElements.hasNumberedHeaderInScope() && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilNumberedHeaderPopped());
}
function eD1(t, e) {
  const n = e.tagID;
  t.openElements.hasInScope(n) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(n), t.activeFormattingElements.clearToLastMarker());
}
function tD1(t) {
  t._reconstructActiveFormattingElements(), t._insertFakeElement(ql.BR, rn.BR), t.openElements.pop(), t.framesetOk = !1;
}
function _Mh(t, e) {
  const n = e.tagName,
    i = e.tagID;
  for (let r = t.openElements.stackTop; r > 0; r--) {
    const s = t.openElements.items[r],
      o = t.openElements.tagIDs[r];
    if (i === o && (i !== rn.UNKNOWN || t.treeAdapter.getTagName(s) === n)) {
      t.openElements.generateImpliedEndTagsWithExclusion(i), t.openElements.stackTop >= r && t.openElements.shortenToLength(r);
      break;
    }
    if (t._isSpecialElement(s, o)) break;
  }
}
function b6r(t, e) {
  switch (e.tagID) {
    case rn.A:
    case rn.B:
    case rn.I:
    case rn.S:
    case rn.U:
    case rn.EM:
    case rn.TT:
    case rn.BIG:
    case rn.CODE:
    case rn.FONT:
    case rn.NOBR:
    case rn.SMALL:
    case rn.STRIKE:
    case rn.STRONG:
      {
        upa(t, e);
        break;
      }
    case rn.P:
      {
        XM1(t);
        break;
      }
    case rn.DL:
    case rn.UL:
    case rn.OL:
    case rn.DIR:
    case rn.DIV:
    case rn.NAV:
    case rn.PRE:
    case rn.MAIN:
    case rn.MENU:
    case rn.ASIDE:
    case rn.BUTTON:
    case rn.CENTER:
    case rn.FIGURE:
    case rn.FOOTER:
    case rn.HEADER:
    case rn.HGROUP:
    case rn.DIALOG:
    case rn.ADDRESS:
    case rn.ARTICLE:
    case rn.DETAILS:
    case rn.SEARCH:
    case rn.SECTION:
    case rn.SUMMARY:
    case rn.LISTING:
    case rn.FIELDSET:
    case rn.BLOCKQUOTE:
    case rn.FIGCAPTION:
      {
        KM1(t, e);
        break;
      }
    case rn.LI:
      {
        QM1(t);
        break;
      }
    case rn.DD:
    case rn.DT:
      {
        ZM1(t, e);
        break;
      }
    case rn.H1:
    case rn.H2:
    case rn.H3:
    case rn.H4:
    case rn.H5:
    case rn.H6:
      {
        JM1(t);
        break;
      }
    case rn.BR:
      {
        tD1(t);
        break;
      }
    case rn.BODY:
      {
        zM1(t, e);
        break;
      }
    case rn.HTML:
      {
        VM1(t, e);
        break;
      }
    case rn.FORM:
      {
        YM1(t);
        break;
      }
    case rn.APPLET:
    case rn.OBJECT:
    case rn.MARQUEE:
      {
        eD1(t, e);
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    default:
      _Mh(t, e);
  }
}
function bMh(t, e) {
  t.tmplInsertionModeStack.length > 0 ? TMh(t, e) : hpa(t, e);
}
function nD1(t, e) {
  var n;
  e.tagID === rn.SCRIPT && ((n = t.scriptHandler) === null || n === void 0 || n.call(t, t.openElements.current)), t.openElements.pop(), t.insertionMode = t.originalInsertionMode;
}
function iD1(t, e) {
  t._err(e, mu.eofInElementThatCanContainOnlyText), t.openElements.pop(), t.insertionMode = t.originalInsertionMode, t.onEof(e);
}
function ppa(t, e) {
  if (t.openElements.currentTagId !== void 0 && gpa.has(t.openElements.currentTagId)) switch (t.pendingCharacterTokens.length = 0, t.hasNonWhitespacePendingCharacterToken = !1, t.originalInsertionMode = t.insertionMode, t.insertionMode = Po.IN_TABLE_TEXT, e.type) {
    case qI.CHARACTER:
      {
        SMh(t, e);
        break;
      }
    case qI.WHITESPACE_CHARACTER:
      {
        yMh(t, e);
        break;
      }
  } else ami(t, e);
}
function rD1(t, e) {
  t.openElements.clearBackToTableContext(), t.activeFormattingElements.insertMarker(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_CAPTION;
}
function sD1(t, e) {
  t.openElements.clearBackToTableContext(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_COLUMN_GROUP;
}
function oD1(t, e) {
  t.openElements.clearBackToTableContext(), t._insertFakeElement(ql.COLGROUP, rn.COLGROUP), t.insertionMode = Po.IN_COLUMN_GROUP, mpa(t, e);
}
function aD1(t, e) {
  t.openElements.clearBackToTableContext(), t._insertElement(e, op.HTML), t.insertionMode = Po.IN_TABLE_BODY;
}
function lD1(t, e) {
  t.openElements.clearBackToTableContext(), t._insertFakeElement(ql.TBODY, rn.TBODY), t.insertionMode = Po.IN_TABLE_BODY, S6r(t, e);
}
function cD1(t, e) {
  t.openElements.hasInTableScope(rn.TABLE) && (t.openElements.popUntilTagNamePopped(rn.TABLE), t._resetInsertionMode(), t._processStartTag(e));
}
function uD1(t, e) {
  fMh(e) ? t._appendElement(e, op.HTML) : ami(t, e), e.ackSelfClosing = !0;
}
function dD1(t, e) {
  !t.formElement && t.openElements.tmplCount === 0 && (t._insertElement(e, op.HTML), t.formElement = t.openElements.current, t.openElements.pop());
}
function dSn(t, e) {
  switch (e.tagID) {
    case rn.TD:
    case rn.TH:
    case rn.TR:
      {
        lD1(t, e);
        break;
      }
    case rn.STYLE:
    case rn.SCRIPT:
    case rn.TEMPLATE:
      {
        h5e(t, e);
        break;
      }
    case rn.COL:
      {
        oD1(t, e);
        break;
      }
    case rn.FORM:
      {
        dD1(t, e);
        break;
      }
    case rn.TABLE:
      {
        cD1(t, e);
        break;
      }
    case rn.TBODY:
    case rn.TFOOT:
    case rn.THEAD:
      {
        aD1(t, e);
        break;
      }
    case rn.INPUT:
      {
        uD1(t, e);
        break;
      }
    case rn.CAPTION:
      {
        rD1(t, e);
        break;
      }
    case rn.COLGROUP:
      {
        sD1(t, e);
        break;
      }
    default:
      ami(t, e);
  }
}
function omi(t, e) {
  switch (e.tagID) {
    case rn.TABLE:
      {
        t.openElements.hasInTableScope(rn.TABLE) && (t.openElements.popUntilTagNamePopped(rn.TABLE), t._resetInsertionMode());
        break;
      }
    case rn.TEMPLATE:
      {
        Ojt(t, e);
        break;
      }
    case rn.BODY:
    case rn.CAPTION:
    case rn.COL:
    case rn.COLGROUP:
    case rn.HTML:
    case rn.TBODY:
    case rn.TD:
    case rn.TFOOT:
    case rn.TH:
    case rn.THEAD:
    case rn.TR:
      break;
    default:
      ami(t, e);
  }
}
function ami(t, e) {
  const n = t.fosterParentingEnabled;
  t.fosterParentingEnabled = !0, _6r(t, e), t.fosterParentingEnabled = n;
}
function yMh(t, e) {
  t.pendingCharacterTokens.push(e);
}
function SMh(t, e) {
  t.pendingCharacterTokens.push(e), t.hasNonWhitespacePendingCharacterToken = !0;
}
function lmi(t, e) {
  let n = 0;
  if (t.hasNonWhitespacePendingCharacterToken) for (; n < t.pendingCharacterTokens.length; n++) ami(t, t.pendingCharacterTokens[n]);else for (; n < t.pendingCharacterTokens.length; n++) t._insertCharacters(t.pendingCharacterTokens[n]);
  t.insertionMode = t.originalInsertionMode, t._processToken(e);
}
function hD1(t, e) {
  const n = e.tagID;
  bpa.has(n) ? t.openElements.hasInTableScope(rn.CAPTION) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(rn.CAPTION), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = Po.IN_TABLE, dSn(t, e)) : qoe(t, e);
}
function pD1(t, e) {
  const n = e.tagID;
  switch (n) {
    case rn.CAPTION:
    case rn.TABLE:
      {
        t.openElements.hasInTableScope(rn.CAPTION) && (t.openElements.generateImpliedEndTags(), t.openElements.popUntilTagNamePopped(rn.CAPTION), t.activeFormattingElements.clearToLastMarker(), t.insertionMode = Po.IN_TABLE, n === rn.TABLE && omi(t, e));
        break;
      }
    case rn.BODY:
    case rn.COL:
    case rn.COLGROUP:
    case rn.HTML:
    case rn.TBODY:
    case rn.TD:
    case rn.TFOOT:
    case rn.TH:
    case rn.THEAD:
    case rn.TR:
      break;
    default:
      b6r(t, e);
  }
}
function mpa(t, e) {
  switch (e.tagID) {
    case rn.HTML:
      {
        qoe(t, e);
        break;
      }
    case rn.COL:
      {
        t._appendElement(e, op.HTML), e.ackSelfClosing = !0;
        break;
      }
    case rn.TEMPLATE:
      {
        h5e(t, e);
        break;
      }
    default:
      y6r(t, e);
  }
}