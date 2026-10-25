"use strict";

  const t = {
    d: (e, i) => {
      if (Array.isArray(i)) for (var s = 0; s < i.length;) {
        var n = i[s++],
          r = i[s++];
        t.o(e, n) ? 0 === r && s++ : 0 === r ? Object.defineProperty(e, n, {
          enumerable: !0,
          value: i[s++]
        }) : Object.defineProperty(e, n, {
          enumerable: !0,
          get: r
        });
      } else for (var n in i) t.o(i, n) && !t.o(e, n) && Object.defineProperty(e, n, {
        enumerable: !0,
        get: i[n]
      });
    },
    o: (t, e) => Object.prototype.hasOwnProperty.call(t, e),
    r: t => {
      Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
        value: "Module"
      }), Object.defineProperty(t, "__esModule", {
        value: !0
      });
    }
  };
  let e = {};
  t.r(e), t.d(e, {
    default: () => Ln
  });
  var i = {};
  t.r(i), t.d(i, {
    AbortException: () => B,
    AnnotationEditorLayer: () => on,
    AnnotationEditorParamsType: () => u,
    AnnotationEditorType: () => d,
    AnnotationEditorUIManager: () => Bt,
    AnnotationLayer: () => Os,
    AnnotationMode: () => h,
    AnnotationType: () => m,
    CSSConstants: () => vt,
    ColorPicker: () => ts,
    DOMSVGFactory: () => as,
    DrawLayer: () => ln,
    FeatureTest: () => N,
    GlobalWorkerOptions: () => pi,
    ImageKind: () => g,
    InvalidPDFException: () => I,
    MathClamp: () => W,
    OPS: () => b,
    OutputScale: () => mt,
    PDFDataRangeTransport: () => Gi,
    PDFDateString: () => ht,
    PDFWorker: () => Xi,
    PasswordResponses: () => v,
    PermissionFlag: () => p,
    PixelsPerInch: () => Q,
    RenderingCancelledException: () => tt,
    ResponseException: () => R,
    SignatureExtractor: () => en,
    SupportedImageMimeTypes: () => ft,
    TextLayer: () => ji,
    TouchManager: () => Nt,
    Util: () => z,
    VerbosityLevel: () => f,
    XfaLayer: () => Y,
    applyOpacity: () => yt,
    build: () => Zi,
    createValidAbsoluteUrl: () => C,
    fetchData: () => J,
    findContrastColor: () => Et,
    getDocument: () => $i,
    getFilenameFromUrl: () => st,
    getPdfFilenameFromUrl: () => nt,
    getRGB: () => dt,
    getUuid: () => V,
    getXfaPageViewport: () => ct,
    isDataScheme: () => et,
    isPdfFile: () => it,
    isValidExplicitDest: () => Jt,
    noContextMenu: () => ot,
    normalizeUnicode: () => $,
    renderRichText: () => Ct,
    setLayerDimensions: () => gt,
    shadow: () => M,
    stopEvent: () => lt,
    updateUrlHash: () => T,
    version: () => Ji
  });