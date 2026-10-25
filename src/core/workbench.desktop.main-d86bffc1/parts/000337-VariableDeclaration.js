var FDe = W({
    "default.js"() {
      I();
    }
  }),
  K4t,
  TIl = W({
    "schema.js"() {
      I(), K4t = class {
        constructor(e, t, n) {
          this.normal = t, this.property = e, n && (this.space = n);
        }
      }, K4t.prototype.normal = {}, K4t.prototype.property = {}, K4t.prototype.space = void 0;
    }
  });
function EIl(e, t) {
  const n = {},
    i = {};
  for (const r of e) Object.assign(n, r.property), Object.assign(i, r.normal);
  return new K4t(n, i, t);
}
var Xmf = W({
  "merge.js"() {
    I(), TIl();
  }
});
function lTn(e) {
  return e.toLowerCase();
}
var ZCs = W({
    "normalize.js"() {
      I();
    }
  }),
  Wee,
  IIl = W({
    "info.js"() {
      I(), Wee = class {
        constructor(e, t) {
          this.attribute = t, this.property = e;
        }
      }, Wee.prototype.attribute = "", Wee.prototype.booleanish = !1, Wee.prototype.boolean = !1, Wee.prototype.commaOrSpaceSeparated = !1, Wee.prototype.commaSeparated = !1, Wee.prototype.defined = !1, Wee.prototype.mustUseProperty = !1, Wee.prototype.number = !1, Wee.prototype.overloadedBoolean = !1, Wee.prototype.property = "", Wee.prototype.spaceSeparated = !1, Wee.prototype.space = void 0;
    }
  }),
  kDi = {};
rc(kDi, {
  boolean: () => gw,
  booleanish: () => W6,
  commaOrSpaceSeparated: () => Ose,
  commaSeparated: () => pbt,
  number: () => Uh,
  overloadedBoolean: () => wDi,
  spaceSeparated: () => iL
});
function hbt() {
  return 2 ** ++xIl;
}
var xIl,
  gw,
  W6,
  wDi,
  Uh,
  iL,
  pbt,
  Ose,
  CDi = W({
    "types.js"() {
      I(), xIl = 0, gw = hbt(), W6 = hbt(), wDi = hbt(), Uh = hbt(), iL = hbt(), pbt = hbt(), Ose = hbt();
    }
  });
function AIl(e, t, n) {
  n && (e[t] = n);
}
var TDi,
  EDi,
  RIl = W({
    "defined-info.js"() {
      I(), IIl(), CDi(), TDi = Object.keys(kDi), EDi = class extends Wee {
        constructor(e, t, n, i) {
          let r = -1;
          if (super(e, t), AIl(this, "space", i), typeof n == "number") for (; ++r < TDi.length;) {
            const s = TDi[r];
            AIl(this, TDi[r], (n & kDi[s]) === kDi[s]);
          }
        }
      }, EDi.prototype.defined = !0;
    }
  });
function Y4t(e) {
  const t = {},
    n = {};
  for (const [i, r] of Object.entries(e.properties)) {
    const s = new EDi(i, e.transform(e.attributes || {}, i), r, e.space);
    e.mustUseProperty && e.mustUseProperty.includes(i) && (s.mustUseProperty = !0), t[i] = s, n[lTn(i)] = i, n[lTn(s.attribute)] = i;
  }
  return new K4t(t, n, e.space);
}
var X4t = W({
    "create.js"() {
      I(), ZCs(), RIl(), TIl();
    }
  }),
  QCs,
  Zmf = W({
    "aria.js"() {
      I(), X4t(), CDi(), QCs = Y4t({
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: W6,
          ariaAutoComplete: null,
          ariaBusy: W6,
          ariaChecked: W6,
          ariaColCount: Uh,
          ariaColIndex: Uh,
          ariaColSpan: Uh,
          ariaControls: iL,
          ariaCurrent: null,
          ariaDescribedBy: iL,
          ariaDetails: null,
          ariaDisabled: W6,
          ariaDropEffect: iL,
          ariaErrorMessage: null,
          ariaExpanded: W6,
          ariaFlowTo: iL,
          ariaGrabbed: W6,
          ariaHasPopup: null,
          ariaHidden: W6,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: iL,
          ariaLevel: Uh,
          ariaLive: null,
          ariaModal: W6,
          ariaMultiLine: W6,
          ariaMultiSelectable: W6,
          ariaOrientation: null,
          ariaOwns: iL,
          ariaPlaceholder: null,
          ariaPosInSet: Uh,
          ariaPressed: W6,
          ariaReadOnly: W6,
          ariaRelevant: null,
          ariaRequired: W6,
          ariaRoleDescription: iL,
          ariaRowCount: Uh,
          ariaRowIndex: Uh,
          ariaRowSpan: Uh,
          ariaSelected: W6,
          ariaSetSize: Uh,
          ariaSort: null,
          ariaValueMax: Uh,
          ariaValueMin: Uh,
          ariaValueNow: Uh,
          ariaValueText: null,
          role: null
        },
        transform(e, t) {
          return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
        }
      });
    }
  });
function MIl(e, t) {
  return t in e ? e[t] : t;
}
var DIl = W({
  "case-sensitive-transform.js"() {
    I();
  }
});
function PIl(e, t) {
  return MIl(e, t.toLowerCase());
}
var LIl = W({
    "case-insensitive-transform.js"() {
      I(), DIl();
    }
  }),
  NIl,
  Qmf = W({
    "html.js"() {
      I(), LIl(), X4t(), CDi(), NIl = Y4t({
        attributes: {
          acceptcharset: "accept-charset",
          classname: "class",
          htmlfor: "for",
          httpequiv: "http-equiv"
        },
        mustUseProperty: ["checked", "multiple", "muted", "selected"],
        properties: {
          abbr: null,
          accept: pbt,
          acceptCharset: iL,
          accessKey: iL,
          action: null,
          allow: null,
          allowFullScreen: gw,
          allowPaymentRequest: gw,
          allowUserMedia: gw,
          alt: null,
          as: null,
          async: gw,
          autoCapitalize: null,
          autoComplete: iL,
          autoFocus: gw,
          autoPlay: gw,
          blocking: iL,
          capture: null,
          charSet: null,
          checked: gw,
          cite: null,
          className: iL,
          cols: Uh,
          colSpan: null,
          content: null,
          contentEditable: W6,
          controls: gw,
          controlsList: iL,
          coords: Uh | pbt,
          crossOrigin: null,
          data: null,
          dateTime: null,
          decoding: null,
          default: gw,
          defer: gw,
          dir: null,
          dirName: null,
          disabled: gw,
          download: wDi,
          draggable: W6,
          encType: null,
          enterKeyHint: null,
          fetchPriority: null,
          form: null,
          formAction: null,
          formEncType: null,
          formMethod: null,
          formNoValidate: gw,
          formTarget: null,
          headers: iL,
          height: Uh,
          hidden: wDi,
          high: Uh,
          href: null,
          hrefLang: null,
          htmlFor: iL,
          httpEquiv: iL,
          id: null,
          imageSizes: null,
          imageSrcSet: null,
          inert: gw,
          inputMode: null,
          integrity: null,
          is: null,
          isMap: gw,
          itemId: null,
          itemProp: iL,
          itemRef: iL,
          itemScope: gw,
          itemType: iL,
          kind: null,
          label: null,
          lang: null,
          language: null,
          list: null,
          loading: null,
          loop: gw,
          low: Uh,
          manifest: null,
          max: null,
          maxLength: Uh,
          media: null,
          method: null,
          min: null,
          minLength: Uh,
          multiple: gw,
          muted: gw,
          name: null,
          nonce: null,
          noModule: gw,
          noValidate: gw,
          onAbort: null,
          onAfterPrint: null,
          onAuxClick: null,
          onBeforeMatch: null,
          onBeforePrint: null,
          onBeforeToggle: null,
          onBeforeUnload: null,
          onBlur: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onContextLost: null,
          onContextMenu: null,
          onContextRestored: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFormData: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLanguageChange: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadEnd: null,
          onLoadStart: null,
          onMessage: null,
          onMessageError: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRejectionHandled: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onScrollEnd: null,
          onSecurityPolicyViolation: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onSlotChange: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnhandledRejection: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onWheel: null,
          open: gw,
          optimum: Uh,
          pattern: null,
          ping: iL,
          placeholder: null,
          playsInline: gw,
          popover: null,
          popoverTarget: null,
          popoverTargetAction: null,
          poster: null,
          preload: null,
          readOnly: gw,
          referrerPolicy: null,
          rel: iL,
          required: gw,
          reversed: gw,
          rows: Uh,
          rowSpan: Uh,
          sandbox: iL,
          scope: null,
          scoped: gw,
          seamless: gw,
          selected: gw,
          shadowRootClonable: gw,
          shadowRootDelegatesFocus: gw,
          shadowRootMode: null,
          shape: null,
          size: Uh,
          sizes: null,
          slot: null,
          span: Uh,
          spellCheck: W6,
          src: null,
          srcDoc: null,
          srcLang: null,
          srcSet: null,
          start: Uh,
          step: null,
          style: null,
          tabIndex: Uh,
          target: null,
          title: null,
          translate: null,
          type: null,
          typeMustMatch: gw,
          useMap: null,
          value: W6,
          width: Uh,
          wrap: null,
          writingSuggestions: null,
          align: null,
          aLink: null,
          archive: iL,
          axis: null,
          background: null,
          bgColor: null,
          border: Uh,
          borderColor: null,
          bottomMargin: Uh,
          cellPadding: null,
          cellSpacing: null,
          char: null,
          charOff: null,
          classId: null,
          clear: null,
          code: null,
          codeBase: null,
          codeType: null,
          color: null,
          compact: gw,
          declare: gw,
          event: null,
          face: null,
          frame: null,
          frameBorder: null,
          hSpace: Uh,
          leftMargin: Uh,
          link: null,
          longDesc: null,
          lowSrc: null,
          marginHeight: Uh,
          marginWidth: Uh,
          noResize: gw,
          noHref: gw,
          noShade: gw,
          noWrap: gw,
          object: null,
          profile: null,
          prompt: null,
          rev: null,
          rightMargin: Uh,
          rules: null,
          scheme: null,
          scrolling: W6,
          standby: null,
          summary: null,
          text: null,
          topMargin: Uh,
          valueType: null,
          version: null,
          vAlign: null,
          vLink: null,
          vSpace: Uh,
          allowTransparency: null,
          autoCorrect: null,
          autoSave: null,
          disablePictureInPicture: gw,
          disableRemotePlayback: gw,
          prefix: null,
          property: null,
          results: Uh,
          security: null,
          unselectable: null
        },
        space: "html",
        transform: PIl
      });
    }
  }),
  OIl,
  Jmf = W({
    "svg.js"() {
      I(), DIl(), X4t(), CDi(), OIl = Y4t({
        attributes: {
          accentHeight: "accent-height",
          alignmentBaseline: "alignment-baseline",
          arabicForm: "arabic-form",
          baselineShift: "baseline-shift",
          capHeight: "cap-height",
          className: "class",
          clipPath: "clip-path",
          clipRule: "clip-rule",
          colorInterpolation: "color-interpolation",
          colorInterpolationFilters: "color-interpolation-filters",
          colorProfile: "color-profile",
          colorRendering: "color-rendering",
          crossOrigin: "crossorigin",
          dataType: "datatype",
          dominantBaseline: "dominant-baseline",
          enableBackground: "enable-background",
          fillOpacity: "fill-opacity",
          fillRule: "fill-rule",
          floodColor: "flood-color",
          floodOpacity: "flood-opacity",
          fontFamily: "font-family",
          fontSize: "font-size",
          fontSizeAdjust: "font-size-adjust",
          fontStretch: "font-stretch",
          fontStyle: "font-style",
          fontVariant: "font-variant",
          fontWeight: "font-weight",
          glyphName: "glyph-name",
          glyphOrientationHorizontal: "glyph-orientation-horizontal",
          glyphOrientationVertical: "glyph-orientation-vertical",
          hrefLang: "hreflang",
          horizAdvX: "horiz-adv-x",
          horizOriginX: "horiz-origin-x",
          horizOriginY: "horiz-origin-y",
          imageRendering: "image-rendering",
          letterSpacing: "letter-spacing",
          lightingColor: "lighting-color",
          markerEnd: "marker-end",
          markerMid: "marker-mid",
          markerStart: "marker-start",
          navDown: "nav-down",
          navDownLeft: "nav-down-left",
          navDownRight: "nav-down-right",
          navLeft: "nav-left",
          navNext: "nav-next",
          navPrev: "nav-prev",
          navRight: "nav-right",
          navUp: "nav-up",
          navUpLeft: "nav-up-left",
          navUpRight: "nav-up-right",
          onAbort: "onabort",
          onActivate: "onactivate",
          onAfterPrint: "onafterprint",
          onBeforePrint: "onbeforeprint",
          onBegin: "onbegin",
          onCancel: "oncancel",
          onCanPlay: "oncanplay",
          onCanPlayThrough: "oncanplaythrough",
          onChange: "onchange",
          onClick: "onclick",
          onClose: "onclose",
          onCopy: "oncopy",
          onCueChange: "oncuechange",
          onCut: "oncut",
          onDblClick: "ondblclick",
          onDrag: "ondrag",
          onDragEnd: "ondragend",
          onDragEnter: "ondragenter",
          onDragExit: "ondragexit",
          onDragLeave: "ondragleave",
          onDragOver: "ondragover",
          onDragStart: "ondragstart",
          onDrop: "ondrop",
          onDurationChange: "ondurationchange",
          onEmptied: "onemptied",
          onEnd: "onend",
          onEnded: "onended",
          onError: "onerror",
          onFocus: "onfocus",
          onFocusIn: "onfocusin",
          onFocusOut: "onfocusout",
          onHashChange: "onhashchange",
          onInput: "oninput",
          onInvalid: "oninvalid",
          onKeyDown: "onkeydown",
          onKeyPress: "onkeypress",
          onKeyUp: "onkeyup",
          onLoad: "onload",
          onLoadedData: "onloadeddata",
          onLoadedMetadata: "onloadedmetadata",
          onLoadStart: "onloadstart",
          onMessage: "onmessage",
          onMouseDown: "onmousedown",
          onMouseEnter: "onmouseenter",
          onMouseLeave: "onmouseleave",
          onMouseMove: "onmousemove",
          onMouseOut: "onmouseout",
          onMouseOver: "onmouseover",
          onMouseUp: "onmouseup",
          onMouseWheel: "onmousewheel",
          onOffline: "onoffline",
          onOnline: "ononline",
          onPageHide: "onpagehide",
          onPageShow: "onpageshow",
          onPaste: "onpaste",
          onPause: "onpause",
          onPlay: "onplay",
          onPlaying: "onplaying",
          onPopState: "onpopstate",
          onProgress: "onprogress",
          onRateChange: "onratechange",
          onRepeat: "onrepeat",
          onReset: "onreset",
          onResize: "onresize",
          onScroll: "onscroll",
          onSeeked: "onseeked",
          onSeeking: "onseeking",
          onSelect: "onselect",
          onShow: "onshow",
          onStalled: "onstalled",
          onStorage: "onstorage",
          onSubmit: "onsubmit",
          onSuspend: "onsuspend",
          onTimeUpdate: "ontimeupdate",
          onToggle: "ontoggle",
          onUnload: "onunload",
          onVolumeChange: "onvolumechange",
          onWaiting: "onwaiting",
          onZoom: "onzoom",
          overlinePosition: "overline-position",
          overlineThickness: "overline-thickness",
          paintOrder: "paint-order",
          panose1: "panose-1",
          pointerEvents: "pointer-events",
          referrerPolicy: "referrerpolicy",
          renderingIntent: "rendering-intent",
          shapeRendering: "shape-rendering",
          stopColor: "stop-color",
          stopOpacity: "stop-opacity",
          strikethroughPosition: "strikethrough-position",
          strikethroughThickness: "strikethrough-thickness",
          strokeDashArray: "stroke-dasharray",
          strokeDashOffset: "stroke-dashoffset",
          strokeLineCap: "stroke-linecap",
          strokeLineJoin: "stroke-linejoin",
          strokeMiterLimit: "stroke-miterlimit",
          strokeOpacity: "stroke-opacity",
          strokeWidth: "stroke-width",
          tabIndex: "tabindex",
          textAnchor: "text-anchor",
          textDecoration: "text-decoration",
          textRendering: "text-rendering",
          transformOrigin: "transform-origin",
          typeOf: "typeof",
          underlinePosition: "underline-position",
          underlineThickness: "underline-thickness",
          unicodeBidi: "unicode-bidi",
          unicodeRange: "unicode-range",
          unitsPerEm: "units-per-em",
          vAlphabetic: "v-alphabetic",
          vHanging: "v-hanging",
          vIdeographic: "v-ideographic",
          vMathematical: "v-mathematical",
          vectorEffect: "vector-effect",
          vertAdvY: "vert-adv-y",
          vertOriginX: "vert-origin-x",
          vertOriginY: "vert-origin-y",
          wordSpacing: "word-spacing",
          writingMode: "writing-mode",
          xHeight: "x-height",
          playbackOrder: "playbackorder",
          timelineBegin: "timelinebegin"
        },
        properties: {
          about: Ose,
          accentHeight: Uh,
          accumulate: null,
          additive: null,
          alignmentBaseline: null,
          alphabetic: Uh,
          amplitude: Uh,
          arabicForm: null,
          ascent: Uh,
          attributeName: null,
          attributeType: null,
          azimuth: Uh,
          bandwidth: null,
          baselineShift: null,
          baseFrequency: null,
          baseProfile: null,
          bbox: null,
          begin: null,
          bias: Uh,
          by: null,
          calcMode: null,
          capHeight: Uh,
          className: iL,
          clip: null,
          clipPath: null,
          clipPathUnits: null,
          clipRule: null,
          color: null,
          colorInterpolation: null,
          colorInterpolationFilters: null,
          colorProfile: null,
          colorRendering: null,
          content: null,
          contentScriptType: null,
          contentStyleType: null,
          crossOrigin: null,
          cursor: null,
          cx: null,
          cy: null,
          d: null,
          dataType: null,
          defaultAction: null,
          descent: Uh,
          diffuseConstant: Uh,
          direction: null,
          display: null,
          dur: null,
          divisor: Uh,
          dominantBaseline: null,
          download: gw,
          dx: null,
          dy: null,
          edgeMode: null,
          editable: null,
          elevation: Uh,
          enableBackground: null,
          end: null,
          event: null,
          exponent: Uh,
          externalResourcesRequired: null,
          fill: null,
          fillOpacity: Uh,
          fillRule: null,
          filter: null,
          filterRes: null,
          filterUnits: null,
          floodColor: null,
          floodOpacity: null,
          focusable: null,
          focusHighlight: null,
          fontFamily: null,
          fontSize: null,
          fontSizeAdjust: null,
          fontStretch: null,
          fontStyle: null,
          fontVariant: null,
          fontWeight: null,
          format: null,
          fr: null,
          from: null,
          fx: null,
          fy: null,
          g1: pbt,
          g2: pbt,
          glyphName: pbt,
          glyphOrientationHorizontal: null,
          glyphOrientationVertical: null,
          glyphRef: null,
          gradientTransform: null,
          gradientUnits: null,
          handler: null,
          hanging: Uh,
          hatchContentUnits: null,
          hatchUnits: null,
          height: null,
          href: null,
          hrefLang: null,
          horizAdvX: Uh,
          horizOriginX: Uh,
          horizOriginY: Uh,
          id: null,
          ideographic: Uh,
          imageRendering: null,
          initialVisibility: null,
          in: null,
          in2: null,
          intercept: Uh,
          k: Uh,
          k1: Uh,
          k2: Uh,
          k3: Uh,
          k4: Uh,
          kernelMatrix: Ose,
          kernelUnitLength: null,
          keyPoints: null,
          keySplines: null,
          keyTimes: null,
          kerning: null,
          lang: null,
          lengthAdjust: null,
          letterSpacing: null,
          lightingColor: null,
          limitingConeAngle: Uh,
          local: null,
          markerEnd: null,
          markerMid: null,
          markerStart: null,
          markerHeight: null,
          markerUnits: null,
          markerWidth: null,
          mask: null,
          maskContentUnits: null,
          maskUnits: null,
          mathematical: null,
          max: null,
          media: null,
          mediaCharacterEncoding: null,
          mediaContentEncodings: null,
          mediaSize: Uh,
          mediaTime: null,
          method: null,
          min: null,
          mode: null,
          name: null,
          navDown: null,
          navDownLeft: null,
          navDownRight: null,
          navLeft: null,
          navNext: null,
          navPrev: null,
          navRight: null,
          navUp: null,
          navUpLeft: null,
          navUpRight: null,
          numOctaves: null,
          observer: null,
          offset: null,
          onAbort: null,
          onActivate: null,
          onAfterPrint: null,
          onBeforePrint: null,
          onBegin: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnd: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFocusIn: null,
          onFocusOut: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadStart: null,
          onMessage: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onMouseWheel: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRepeat: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onShow: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onZoom: null,
          opacity: null,
          operator: null,
          order: null,
          orient: null,
          orientation: null,
          origin: null,
          overflow: null,
          overlay: null,
          overlinePosition: Uh,
          overlineThickness: Uh,
          paintOrder: null,
          panose1: null,
          path: null,
          pathLength: Uh,
          patternContentUnits: null,
          patternTransform: null,
          patternUnits: null,
          phase: null,
          ping: iL,
          pitch: null,
          playbackOrder: null,
          pointerEvents: null,
          points: null,
          pointsAtX: Uh,
          pointsAtY: Uh,
          pointsAtZ: Uh,
          preserveAlpha: null,
          preserveAspectRatio: null,
          primitiveUnits: null,
          propagate: null,
          property: Ose,
          r: null,
          radius: null,
          referrerPolicy: null,
          refX: null,
          refY: null,
          rel: Ose,
          rev: Ose,
          renderingIntent: null,
          repeatCount: null,
          repeatDur: null,
          requiredExtensions: Ose,
          requiredFeatures: Ose,
          requiredFonts: Ose,
          requiredFormats: Ose,
          resource: null,
          restart: null,
          result: null,
          rotate: null,
          rx: null,
          ry: null,
          scale: null,
          seed: null,
          shapeRendering: null,
          side: null,
          slope: null,
          snapshotTime: null,
          specularConstant: Uh,
          specularExponent: Uh,
          spreadMethod: null,
          spacing: null,
          startOffset: null,
          stdDeviation: null,
          stemh: null,
          stemv: null,
          stitchTiles: null,
          stopColor: null,
          stopOpacity: null,
          strikethroughPosition: Uh,
          strikethroughThickness: Uh,
          string: null,
          stroke: null,
          strokeDashArray: Ose,
          strokeDashOffset: null,
          strokeLineCap: null,
          strokeLineJoin: null,
          strokeMiterLimit: Uh,
          strokeOpacity: Uh,
          strokeWidth: null,
          style: null,
          surfaceScale: Uh,
          syncBehavior: null,
          syncBehaviorDefault: null,
          syncMaster: null,
          syncTolerance: null,
          syncToleranceDefault: null,
          systemLanguage: Ose,
          tabIndex: Uh,
          tableValues: null,
          target: null,
          targetX: Uh,
          targetY: Uh,
          textAnchor: null,
          textDecoration: null,
          textRendering: null,
          textLength: null,
          timelineBegin: null,
          title: null,
          transformBehavior: null,
          type: null,
          typeOf: Ose,
          to: null,
          transform: null,
          transformOrigin: null,
          u1: null,
          u2: null,
          underlinePosition: Uh,
          underlineThickness: Uh,
          unicode: null,
          unicodeBidi: null,
          unicodeRange: null,
          unitsPerEm: Uh,
          values: null,
          vAlphabetic: Uh,
          vMathematical: Uh,
          vectorEffect: null,
          vHanging: Uh,
          vIdeographic: Uh,
          version: null,
          vertAdvY: Uh,
          vertOriginX: Uh,
          vertOriginY: Uh,
          viewBox: null,
          viewTarget: null,
          visibility: null,
          width: null,
          widths: null,
          wordSpacing: null,
          writingMode: null,
          x: null,
          x1: null,
          x2: null,
          xChannelSelector: null,
          xHeight: Uh,
          y: null,
          y1: null,
          y2: null,
          yChannelSelector: null,
          z: null,
          zoomAndPan: null
        },
        space: "svg",
        transform: MIl
      });
    }
  }),
  JCs,
  egf = W({
    "xlink.js"() {
      I(), X4t(), JCs = Y4t({
        properties: {
          xLinkActuate: null,
          xLinkArcRole: null,
          xLinkHref: null,
          xLinkRole: null,
          xLinkShow: null,
          xLinkTitle: null,
          xLinkType: null
        },
        space: "xlink",
        transform(e, t) {
          return "xlink:" + t.slice(5).toLowerCase();
        }
      });
    }
  }),
  e0s,
  tgf = W({
    "xmlns.js"() {
      I(), X4t(), LIl(), e0s = Y4t({
        attributes: {
          xmlnsxlink: "xmlns:xlink"
        },
        properties: {
          xmlnsXLink: null,
          xmlns: null
        },
        space: "xmlns",
        transform: PIl
      });
    }
  }),
  t0s,
  ngf = W({
    "xml.js"() {
      I(), X4t(), t0s = Y4t({
        properties: {
          xmlBase: null,
          xmlLang: null,
          xmlSpace: null
        },
        space: "xml",
        transform(e, t) {
          return "xml:" + t.slice(3).toLowerCase();
        }
      });
    }
  }),
  FIl,
  igf = W({
    "hast-to-react.js"() {
      I(), FIl = {
        classId: "classID",
        dataType: "datatype",
        itemId: "itemID",
        strokeDashArray: "strokeDasharray",
        strokeDashOffset: "strokeDashoffset",
        strokeLineCap: "strokeLinecap",
        strokeLineJoin: "strokeLinejoin",
        strokeMiterLimit: "strokeMiterlimit",
        typeOf: "typeof",
        xLinkActuate: "xlinkActuate",
        xLinkArcRole: "xlinkArcrole",
        xLinkHref: "xlinkHref",
        xLinkRole: "xlinkRole",
        xLinkShow: "xlinkShow",
        xLinkTitle: "xlinkTitle",
        xLinkType: "xlinkType",
        xmlnsXLink: "xmlnsXlink"
      };
    }
  });
function uTn(e, t) {
  const n = lTn(t);
  let i = t,
    r = Wee;
  if (n in e.normal) return e.property[e.normal[n]];
  if (n.length > 4 && n.slice(0, 4) === "data" && UIl.test(t)) {
    if (t.charAt(4) === "-") {
      const s = t.slice(5).replace(n0s, sgf);
      i = "data" + s.charAt(0).toUpperCase() + s.slice(1);
    } else {
      const s = t.slice(4);
      if (!n0s.test(s)) {
        let o = s.replace(BIl, rgf);
        o.charAt(0) !== "-" && (o = "-" + o), t = "data" + o;
      }
    }
    r = EDi;
  }
  return new r(i, t);
}
function rgf(e) {
  return "-" + e.toLowerCase();
}
function sgf(e) {
  return e.charAt(1).toUpperCase();
}
var BIl,
  n0s,
  UIl,
  dTn = W({
    "find.js"() {
      I(), RIl(), IIl(), ZCs(), BIl = /[A-Z]/g, n0s = /-[a-z]/g, UIl = /^data[-\w.:]+$/i;
    }
  }),
  mbt,
  G0e,
  Z4t = W({
    "index.js"() {
      I(), Xmf(), Zmf(), Qmf(), Jmf(), egf(), tgf(), ngf(), mbt = EIl([QCs, NIl, JCs, e0s, t0s], "html"), G0e = EIl([QCs, OIl, JCs, e0s, t0s], "svg");
    }
  });
function $Il(e) {
  const t = [],
    n = String(e || "");
  let i = n.indexOf(","),
    r = 0,
    s = !1;
  for (; !s;) {
    i === -1 && (i = n.length, s = !0);
    const o = n.slice(r, i).trim();
    (o || !s) && t.push(o), r = i + 1, i = n.indexOf(",", r);
  }
  return t;
}
function i0s(e, t) {
  const n = t || {};
  return (e[e.length - 1] === "" ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")).trim();
}
var IDi = W({
  "index.js"() {
    I();
  }
});
function ogf(e, t) {
  const n = e || "",
    i = {};
  let r = 0,
    s,
    o;
  for (; r < n.length;) {
    r0s.lastIndex = r;
    const a = r0s.exec(n),
      c = n.slice(r, a ? a.index : n.length);
    c && (s ? s === "#" ? i.id = c : Array.isArray(i.className) ? i.className.push(c) : i.className = [c] : o = c, r += c.length), a && (s = a[0], r++);
  }
  return {
    type: "element",
    tagName: o || t || "div",
    properties: i,
    children: []
  };
}
var r0s,
  agf = W({
    "index.js"() {
      I(), r0s = /[#.]/g;
    }
  });
function HIl(e) {
  const t = String(e || "").trim();
  return t ? t.split(/[ \t\n\r\f]+/g) : [];
}
function s0s(e) {
  return e.join(" ").trim();
}
var xDi = W({
  "index.js"() {
    I();
  }
});
function WIl(e, t, n) {
  const i = n ? dgf(n) : void 0;
  function r(s, o, ...a) {
    let c;
    if (s == null) {
      c = {
        type: "root",
        children: []
      };
      const l = o;
      a.unshift(l);
    } else {
      c = ogf(s, t);
      const l = c.tagName.toLowerCase(),
        u = i ? i.get(l) : void 0;
      if (c.tagName = u || l, cgf(o)) a.unshift(o);else for (const [h, p] of Object.entries(o)) lgf(e, c.properties, h, p);
    }
    for (const l of a) o0s(c.children, l);
    return c.type === "element" && c.tagName === "template" && (c.content = {
      type: "root",
      children: c.children
    }, c.children = []), c;
  }
  return r;
}
function cgf(e) {
  if (e === null || typeof e != "object" || Array.isArray(e)) return !0;
  if (typeof e.type != "string") return !1;
  const t = e,
    n = Object.keys(e);
  for (const i of n) {
    const r = t[i];
    if (r && typeof r == "object") {
      if (!Array.isArray(r)) return !0;
      const s = r;
      for (const o of s) if (typeof o != "number" && typeof o != "string") return !0;
    }
  }
  return !!("children" in e && Array.isArray(e.children));
}
function lgf(e, t, n, i) {
  const r = uTn(e, n);
  let s;
  if (i != null) {
    if (typeof i == "number") {
      if (Number.isNaN(i)) return;
      s = i;
    } else typeof i == "boolean" ? s = i : typeof i == "string" ? r.spaceSeparated ? s = HIl(i) : r.commaSeparated ? s = $Il(i) : r.commaOrSpaceSeparated ? s = HIl($Il(i).join(" ")) : s = GIl(r, r.property, i) : Array.isArray(i) ? s = [...i] : s = r.property === "style" ? ugf(i) : String(i);
    if (Array.isArray(s)) {
      const o = [];
      for (const a of s) o.push(GIl(r, r.property, a));
      s = o;
    }
    r.property === "className" && Array.isArray(t.className) && (s = t.className.concat(s)), t[r.property] = s;
  }
}
function o0s(e, t) {
  if (t != null) if (typeof t == "number" || typeof t == "string") e.push({
    type: "text",
    value: String(t)
  });else if (Array.isArray(t)) for (const n of t) o0s(e, n);else if (typeof t == "object" && "type" in t) t.type === "root" ? o0s(e, t.children) : e.push(t);else throw new Error("Expected node, nodes, or string, got `" + t + "`");
}
function GIl(e, t, n) {
  if (typeof n == "string") {
    if (e.number && n && !Number.isNaN(Number(n))) return Number(n);
    if ((e.boolean || e.overloadedBoolean) && (n === "" || lTn(n) === lTn(t))) return !0;
  }
  return n;
}
function ugf(e) {
  const t = [];
  for (const [n, i] of Object.entries(e)) t.push([n, i].join(": "));
  return t.join("; ");
}
function dgf(e) {
  const t = new Map();
  for (const n of e) t.set(n.toLowerCase(), n);
  return t;
}