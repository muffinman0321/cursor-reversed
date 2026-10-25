var Gr = S(he => {
  "use strict";

  var Ur = Oe(),
    qr = D1(),
    F = qr.TAG_NAMES,
    h1 = qr.NAMESPACES,
    wt = qr.ATTRS,
    La = {
      TEXT_HTML: "text/html",
      APPLICATION_XML: "application/xhtml+xml"
    },
    p5 = "definitionurl",
    E5 = "definitionURL",
    m5 = {
      attributename: "attributeName",
      attributetype: "attributeType",
      basefrequency: "baseFrequency",
      baseprofile: "baseProfile",
      calcmode: "calcMode",
      clippathunits: "clipPathUnits",
      diffuseconstant: "diffuseConstant",
      edgemode: "edgeMode",
      filterunits: "filterUnits",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      limitingconeangle: "limitingConeAngle",
      markerheight: "markerHeight",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      numoctaves: "numOctaves",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      refx: "refX",
      refy: "refY",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stitchtiles: "stitchTiles",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textlength: "textLength",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      xchannelselector: "xChannelSelector",
      ychannelselector: "yChannelSelector",
      zoomandpan: "zoomAndPan"
    },
    d5 = {
      "xlink:actuate": {
        prefix: "xlink",
        name: "actuate",
        namespace: h1.XLINK
      },
      "xlink:arcrole": {
        prefix: "xlink",
        name: "arcrole",
        namespace: h1.XLINK
      },
      "xlink:href": {
        prefix: "xlink",
        name: "href",
        namespace: h1.XLINK
      },
      "xlink:role": {
        prefix: "xlink",
        name: "role",
        namespace: h1.XLINK
      },
      "xlink:show": {
        prefix: "xlink",
        name: "show",
        namespace: h1.XLINK
      },
      "xlink:title": {
        prefix: "xlink",
        name: "title",
        namespace: h1.XLINK
      },
      "xlink:type": {
        prefix: "xlink",
        name: "type",
        namespace: h1.XLINK
      },
      "xml:base": {
        prefix: "xml",
        name: "base",
        namespace: h1.XML
      },
      "xml:lang": {
        prefix: "xml",
        name: "lang",
        namespace: h1.XML
      },
      "xml:space": {
        prefix: "xml",
        name: "space",
        namespace: h1.XML
      },
      xmlns: {
        prefix: "",
        name: "xmlns",
        namespace: h1.XMLNS
      },
      "xmlns:xlink": {
        prefix: "xmlns",
        name: "xlink",
        namespace: h1.XMLNS
      }
    },
    _5 = he.SVG_TAG_NAMES_ADJUSTMENT_MAP = {
      altglyph: "altGlyph",
      altglyphdef: "altGlyphDef",
      altglyphitem: "altGlyphItem",
      animatecolor: "animateColor",
      animatemotion: "animateMotion",
      animatetransform: "animateTransform",
      clippath: "clipPath",
      feblend: "feBlend",
      fecolormatrix: "feColorMatrix",
      fecomponenttransfer: "feComponentTransfer",
      fecomposite: "feComposite",
      feconvolvematrix: "feConvolveMatrix",
      fediffuselighting: "feDiffuseLighting",
      fedisplacementmap: "feDisplacementMap",
      fedistantlight: "feDistantLight",
      feflood: "feFlood",
      fefunca: "feFuncA",
      fefuncb: "feFuncB",
      fefuncg: "feFuncG",
      fefuncr: "feFuncR",
      fegaussianblur: "feGaussianBlur",
      feimage: "feImage",
      femerge: "feMerge",
      femergenode: "feMergeNode",
      femorphology: "feMorphology",
      feoffset: "feOffset",
      fepointlight: "fePointLight",
      fespecularlighting: "feSpecularLighting",
      fespotlight: "feSpotLight",
      fetile: "feTile",
      feturbulence: "feTurbulence",
      foreignobject: "foreignObject",
      glyphref: "glyphRef",
      lineargradient: "linearGradient",
      radialgradient: "radialGradient",
      textpath: "textPath"
    },
    B = Object.create(null);
  B[F.B] = !0;
  B[F.BIG] = !0;
  B[F.BLOCKQUOTE] = !0;
  B[F.BODY] = !0;
  B[F.BR] = !0;
  B[F.CENTER] = !0;
  B[F.CODE] = !0;
  B[F.DD] = !0;
  B[F.DIV] = !0;
  B[F.DL] = !0;
  B[F.DT] = !0;
  B[F.EM] = !0;
  B[F.EMBED] = !0;
  B[F.H1] = !0;
  B[F.H2] = !0;
  B[F.H3] = !0;
  B[F.H4] = !0;
  B[F.H5] = !0;
  B[F.H6] = !0;
  B[F.HEAD] = !0;
  B[F.HR] = !0;
  B[F.I] = !0;
  B[F.IMG] = !0;
  B[F.LI] = !0;
  B[F.LISTING] = !0;
  B[F.MENU] = !0;
  B[F.META] = !0;
  B[F.NOBR] = !0;
  B[F.OL] = !0;
  B[F.P] = !0;
  B[F.PRE] = !0;
  B[F.RUBY] = !0;
  B[F.S] = !0;
  B[F.SMALL] = !0;
  B[F.SPAN] = !0;
  B[F.STRONG] = !0;
  B[F.STRIKE] = !0;
  B[F.SUB] = !0;
  B[F.SUP] = !0;
  B[F.TABLE] = !0;
  B[F.TT] = !0;
  B[F.U] = !0;
  B[F.UL] = !0;
  B[F.VAR] = !0;
  he.causesExit = function (t) {
    var e = t.tagName,
      r = e === F.FONT && (Ur.getTokenAttr(t, wt.COLOR) !== null || Ur.getTokenAttr(t, wt.SIZE) !== null || Ur.getTokenAttr(t, wt.FACE) !== null);
    return r ? !0 : B[e];
  };
  he.adjustTokenMathMLAttrs = function (t) {
    for (var e = 0; e < t.attrs.length; e++) if (t.attrs[e].name === p5) {
      t.attrs[e].name = E5;
      break;
    }
  };
  he.adjustTokenSVGAttrs = function (t) {
    for (var e = 0; e < t.attrs.length; e++) {
      var r = m5[t.attrs[e].name];
      r && (t.attrs[e].name = r);
    }
  };
  he.adjustTokenXMLAttrs = function (t) {
    for (var e = 0; e < t.attrs.length; e++) {
      var r = d5[t.attrs[e].name];
      r && (t.attrs[e].prefix = r.prefix, t.attrs[e].name = r.name, t.attrs[e].namespace = r.namespace);
    }
  };
  he.adjustTokenSVGTagName = function (t) {
    var e = _5[t.tagName];
    e && (t.tagName = e);
  };
  function A5(t, e) {
    return e === h1.MATHML && (t === F.MI || t === F.MO || t === F.MN || t === F.MS || t === F.MTEXT);
  }
  function g5(t, e, r) {
    if (e === h1.MATHML && t === F.ANNOTATION_XML) {
      for (var n = 0; n < r.length; n++) if (r[n].name === wt.ENCODING) {
        var i = r[n].value.toLowerCase();
        return i === La.TEXT_HTML || i === La.APPLICATION_XML;
      }
    }
    return e === h1.SVG && (t === F.FOREIGN_OBJECT || t === F.DESC || t === F.TITLE);
  }
  he.isIntegrationPoint = function (t, e, r, n) {
    return !!((!n || n === h1.HTML) && g5(t, e, r) || (!n || n === h1.MATHML) && A5(t, e));
  };
});