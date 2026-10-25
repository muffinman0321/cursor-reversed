var FEe = Kh,
  qEe = class extends In {
    constructor() {
      const e = {
          multiple: "peek",
          multipleDefinitions: "peek",
          multipleTypeDefinitions: "peek",
          multipleDeclarations: "peek",
          multipleImplementations: "peek",
          multipleReferences: "peek",
          multipleTests: "peek",
          alternativeDefinitionCommand: "editor.action.goToReferences",
          alternativeTypeDefinitionCommand: "editor.action.goToReferences",
          alternativeDeclarationCommand: "editor.action.goToReferences",
          alternativeImplementationCommand: "",
          alternativeReferenceCommand: "",
          alternativeTestsCommand: ""
        },
        n = {
          type: "string",
          enum: ["peek", "gotoAndPeek", "goto"],
          default: e.multiple,
          enumDescriptions: [h(356, null), h(357, null), h(358, null)]
        },
        a = ["", "editor.action.referenceSearch.trigger", "editor.action.goToReferences", "editor.action.peekImplementation", "editor.action.goToImplementation", "editor.action.peekTypeDefinition", "editor.action.goToTypeDefinition", "editor.action.explainSymbol", "editor.action.peekDeclaration", "editor.action.revealDeclaration", "editor.action.peekDefinition", "editor.action.revealDefinitionAside", "editor.action.revealDefinition"];
      super(60, "gotoLocation", e, {
        "editor.gotoLocation.multiple": {
          deprecationMessage: h(359, null)
        },
        "editor.gotoLocation.multipleDefinitions": {
          description: h(360, null),
          ...n
        },
        "editor.gotoLocation.multipleTypeDefinitions": {
          description: h(361, null),
          ...n
        },
        "editor.gotoLocation.multipleDeclarations": {
          description: h(362, null),
          ...n
        },
        "editor.gotoLocation.multipleImplementations": {
          description: h(363, null),
          ...n
        },
        "editor.gotoLocation.multipleReferences": {
          description: h(364, null),
          ...n
        },
        "editor.gotoLocation.alternativeDefinitionCommand": {
          type: "string",
          default: e.alternativeDefinitionCommand,
          enum: a,
          description: h(365, null)
        },
        "editor.gotoLocation.alternativeTypeDefinitionCommand": {
          type: "string",
          default: e.alternativeTypeDefinitionCommand,
          enum: a,
          description: h(366, null)
        },
        "editor.gotoLocation.alternativeDeclarationCommand": {
          type: "string",
          default: e.alternativeDeclarationCommand,
          enum: a,
          description: h(367, null)
        },
        "editor.gotoLocation.alternativeImplementationCommand": {
          type: "string",
          default: e.alternativeImplementationCommand,
          enum: a,
          description: h(368, null)
        },
        "editor.gotoLocation.alternativeReferenceCommand": {
          type: "string",
          default: e.alternativeReferenceCommand,
          enum: a,
          description: h(369, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        multiple: bn(n.multiple, this.defaultValue.multiple, ["peek", "gotoAndPeek", "goto"]),
        multipleDefinitions: n.multipleDefinitions ?? bn(n.multipleDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleTypeDefinitions: n.multipleTypeDefinitions ?? bn(n.multipleTypeDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleDeclarations: n.multipleDeclarations ?? bn(n.multipleDeclarations, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleImplementations: n.multipleImplementations ?? bn(n.multipleImplementations, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleReferences: n.multipleReferences ?? bn(n.multipleReferences, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleTests: n.multipleTests ?? bn(n.multipleTests, "peek", ["peek", "gotoAndPeek", "goto"]),
        alternativeDefinitionCommand: St.string(n.alternativeDefinitionCommand, this.defaultValue.alternativeDefinitionCommand),
        alternativeTypeDefinitionCommand: St.string(n.alternativeTypeDefinitionCommand, this.defaultValue.alternativeTypeDefinitionCommand),
        alternativeDeclarationCommand: St.string(n.alternativeDeclarationCommand, this.defaultValue.alternativeDeclarationCommand),
        alternativeImplementationCommand: St.string(n.alternativeImplementationCommand, this.defaultValue.alternativeImplementationCommand),
        alternativeReferenceCommand: St.string(n.alternativeReferenceCommand, this.defaultValue.alternativeReferenceCommand),
        alternativeTestsCommand: St.string(n.alternativeTestsCommand, this.defaultValue.alternativeTestsCommand)
      };
    }
  },
  HEe = class extends In {
    constructor() {
      const e = {
        enabled: !0,
        delay: 300,
        hidingDelay: 300,
        sticky: !0,
        above: !0
      };
      super(62, "hover", e, {
        "editor.hover.enabled": {
          type: "boolean",
          default: e.enabled,
          description: h(370, null)
        },
        "editor.hover.delay": {
          type: "number",
          default: e.delay,
          minimum: 0,
          maximum: 1e4,
          description: h(371, null)
        },
        "editor.hover.sticky": {
          type: "boolean",
          default: e.sticky,
          description: h(372, null)
        },
        "editor.hover.hidingDelay": {
          type: "integer",
          minimum: 0,
          default: e.hidingDelay,
          description: h(373, null)
        },
        "editor.hover.above": {
          type: "boolean",
          default: e.above,
          description: h(374, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        delay: Tn.clampedInt(n.delay, this.defaultValue.delay, 0, 1e4),
        sticky: fe(n.sticky, this.defaultValue.sticky),
        hidingDelay: Tn.clampedInt(n.hidingDelay, this.defaultValue.hidingDelay, 0, 6e5),
        above: fe(n.above, this.defaultValue.above)
      };
    }
  },
  VEe = class qI extends ql {
    constructor() {
      super(151);
    }
    compute(n, a, r) {
      return qI.computeLayout(a, {
        memory: n.memory,
        outerWidth: n.outerWidth,
        outerHeight: n.outerHeight,
        isDominatedByLongLines: n.isDominatedByLongLines,
        lineHeight: n.fontInfo.lineHeight,
        viewLineCount: n.viewLineCount,
        lineNumbersDigitCount: n.lineNumbersDigitCount,
        typicalHalfwidthCharacterWidth: n.fontInfo.typicalHalfwidthCharacterWidth,
        maxDigitWidth: n.fontInfo.maxDigitWidth,
        pixelRatio: n.pixelRatio,
        glyphMarginDecorationLaneCount: n.glyphMarginDecorationLaneCount
      });
    }
    static computeContainedMinimapLineCount(n) {
      const a = n.height / n.lineHeight,
        r = Math.floor(n.paddingTop / n.lineHeight);
      let s = Math.floor(n.paddingBottom / n.lineHeight);
      n.scrollBeyondLastLine && (s = Math.max(s, a - 1));
      const o = (r + n.viewLineCount + s) / (n.pixelRatio * n.height),
        i = Math.floor(n.viewLineCount / o);
      return {
        typicalViewportLineCount: a,
        extraLinesBeforeFirstLine: r,
        extraLinesBeyondLastLine: s,
        desiredRatio: o,
        minimapLineCount: i
      };
    }
    static _computeMinimapLayout(n, a) {
      const r = n.outerWidth,
        s = n.outerHeight,
        o = n.pixelRatio;
      if (!n.minimap.enabled) return {
        renderMinimap: 0,
        minimapLeft: 0,
        minimapWidth: 0,
        minimapHeightIsEditorHeight: !1,
        minimapIsSampling: !1,
        minimapScale: 1,
        minimapLineHeight: 1,
        minimapCanvasInnerWidth: 0,
        minimapCanvasInnerHeight: Math.floor(o * s),
        minimapCanvasOuterWidth: 0,
        minimapCanvasOuterHeight: s
      };
      const i = a.stableMinimapLayoutInput,
        l = i && n.outerHeight === i.outerHeight && n.lineHeight === i.lineHeight && n.typicalHalfwidthCharacterWidth === i.typicalHalfwidthCharacterWidth && n.pixelRatio === i.pixelRatio && n.scrollBeyondLastLine === i.scrollBeyondLastLine && n.paddingTop === i.paddingTop && n.paddingBottom === i.paddingBottom && n.minimap.enabled === i.minimap.enabled && n.minimap.side === i.minimap.side && n.minimap.size === i.minimap.size && n.minimap.showSlider === i.minimap.showSlider && n.minimap.renderCharacters === i.minimap.renderCharacters && n.minimap.maxColumn === i.minimap.maxColumn && n.minimap.scale === i.minimap.scale && n.verticalScrollbarWidth === i.verticalScrollbarWidth && n.isViewportWrapping === i.isViewportWrapping,
        m = n.lineHeight,
        d = n.typicalHalfwidthCharacterWidth,
        u = n.scrollBeyondLastLine,
        p = n.minimap.renderCharacters;
      let _ = o >= 2 ? Math.round(n.minimap.scale * 2) : n.minimap.scale;
      const g = n.minimap.maxColumn,
        v = n.minimap.size,
        R = n.minimap.side,
        E = n.verticalScrollbarWidth,
        S = n.viewLineCount,
        C = n.remainingWidth,
        I = n.isViewportWrapping,
        M = p ? 2 : 3;
      let N = Math.floor(o * s);
      const U = N / o;
      let B = !1,
        q = !1,
        H = M * _,
        W = _ / o,
        ee = 1;
      if (v === "fill" || v === "fit") {
        const {
          typicalViewportLineCount: ce,
          extraLinesBeforeFirstLine: he,
          extraLinesBeyondLastLine: Ce,
          desiredRatio: O,
          minimapLineCount: G
        } = qI.computeContainedMinimapLineCount({
          viewLineCount: S,
          scrollBeyondLastLine: u,
          paddingTop: n.paddingTop,
          paddingBottom: n.paddingBottom,
          height: s,
          lineHeight: m,
          pixelRatio: o
        });
        if (S / G > 1) B = !0, q = !0, _ = 1, H = 1, W = _ / o;else {
          let X = !1,
            Re = _ + 1;
          if (v === "fit") {
            const V = Math.ceil((he + S + Ce) * H);
            I && l && C <= a.stableFitRemainingWidth ? (X = !0, Re = a.stableFitMaxMinimapScale) : X = V > N;
          }
          if (v === "fill" || X) {
            B = !0;
            const V = _;
            H = Math.min(m * o, Math.max(1, Math.floor(1 / O))), I && l && C <= a.stableFitRemainingWidth && (Re = a.stableFitMaxMinimapScale), _ = Math.min(Re, Math.max(1, Math.floor(H / M))), _ > V && (ee = Math.min(2, _ / V)), W = _ / o / ee, N = Math.ceil(Math.max(ce, he + S + Ce) * H), I ? (a.stableMinimapLayoutInput = n, a.stableFitRemainingWidth = C, a.stableFitMaxMinimapScale = _) : (a.stableMinimapLayoutInput = null, a.stableFitRemainingWidth = 0);
          }
        }
      }
      const re = Math.floor(g * W),
        Se = Math.min(re, Math.max(0, Math.floor((C - E - 2) * W / (d + W))) + yEe);
      let me = Math.floor(o * Se);
      const Y = me / o;
      me = Math.floor(me * ee);
      const j = p ? 1 : 2,
        ie = R === "left" ? 0 : r - Se - E;
      return {
        renderMinimap: j,
        minimapLeft: ie,
        minimapWidth: Se,
        minimapHeightIsEditorHeight: B,
        minimapIsSampling: q,
        minimapScale: _,
        minimapLineHeight: H,
        minimapCanvasInnerWidth: me,
        minimapCanvasInnerHeight: N,
        minimapCanvasOuterWidth: Y,
        minimapCanvasOuterHeight: U
      };
    }
    static computeLayout(n, a) {
      const r = a.outerWidth | 0,
        s = a.outerHeight | 0,
        o = a.lineHeight | 0,
        i = a.lineNumbersDigitCount | 0,
        l = a.typicalHalfwidthCharacterWidth,
        m = a.maxDigitWidth,
        d = a.pixelRatio,
        u = a.viewLineCount,
        p = n.get(142),
        _ = p === "inherit" ? n.get(141) : p,
        g = _ === "inherit" ? n.get(137) : _,
        v = n.get(140),
        R = a.isDominatedByLongLines,
        E = n.get(59),
        S = n.get(69).renderType !== 0,
        C = n.get(70),
        I = n.get(110),
        M = n.get(88),
        N = n.get(74),
        U = n.get(108),
        B = U.verticalScrollbarSize,
        q = U.verticalHasArrows,
        H = U.arrowSize,
        W = U.horizontalScrollbarSize,
        ee = n.get(45),
        re = n.get(115) !== "never";
      let Se = n.get(67);
      ee && re && (Se += 16);
      let me = 0;
      if (S) {
        const Ee = Math.max(i, C);
        me = Math.round(Ee * m);
      }
      let Y = 0;
      E && (Y = o * a.glyphMarginDecorationLaneCount);
      let j = 0,
        ie = j + Y,
        ce = ie + me,
        he = ce + Se;
      const Ce = r - Y - me - Se;
      let O = !1,
        G = !1,
        x = -1;
      _ === "inherit" && R ? (O = !0, G = !0) : g === "on" || g === "bounded" ? G = !0 : g === "wordWrapColumn" && (x = v);
      const X = qI._computeMinimapLayout({
        outerWidth: r,
        outerHeight: s,
        lineHeight: o,
        typicalHalfwidthCharacterWidth: l,
        pixelRatio: d,
        scrollBeyondLastLine: I,
        paddingTop: M.top,
        paddingBottom: M.bottom,
        minimap: N,
        verticalScrollbarWidth: B,
        viewLineCount: u,
        remainingWidth: Ce,
        isViewportWrapping: G
      }, a.memory || new CEe());
      X.renderMinimap !== 0 && X.minimapLeft === 0 && (j += X.minimapWidth, ie += X.minimapWidth, ce += X.minimapWidth, he += X.minimapWidth);
      const Re = Ce - X.minimapWidth,
        V = Math.max(1, Math.floor((Re - B - 2) / l)),
        oe = q ? H : 0;
      return G && (x = Math.max(1, V), g === "bounded" && (x = Math.min(x, v))), {
        width: r,
        height: s,
        glyphMarginLeft: j,
        glyphMarginWidth: Y,
        glyphMarginDecorationLaneCount: a.glyphMarginDecorationLaneCount,
        lineNumbersLeft: ie,
        lineNumbersWidth: me,
        decorationsLeft: ce,
        decorationsWidth: Se,
        contentLeft: he,
        contentWidth: Re,
        minimap: X,
        viewportColumn: V,
        isWordWrapMinified: O,
        isViewportWrapping: G,
        wrappingColumn: x,
        verticalScrollbarWidth: B,
        horizontalScrollbarHeight: W,
        overviewRuler: {
          top: oe,
          width: B,
          height: s - 2 * oe,
          right: 0
        }
      };
    }
  },
  WEe = class extends In {
    constructor() {
      super(144, "wrappingStrategy", "simple", {
        "editor.wrappingStrategy": {
          enumDescriptions: [h(375, null), h(376, null)],
          type: "string",
          enum: ["simple", "advanced"],
          default: "simple",
          description: h(377, null)
        }
      });
    }
    validate(e) {
      return bn(e, "simple", ["simple", "advanced"]);
    }
    compute(e, n, a) {
      return n.get(2) === 2 ? "advanced" : a;
    }
  },
  KEe = class extends In {
    constructor() {
      const e = {
        enabled: "off"
      };
      super(66, "lightbulb", e, {
        "editor.lightbulb.enabled": {
          type: "string",
          enum: ["off", "onCode", "on"],
          default: e.enabled,
          enumDescriptions: [h(378, null), h(379, null), h(380, null)],
          description: h(381, null)
        }
      });
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : {
        enabled: bn(e.enabled, this.defaultValue.enabled, ["off", "onCode", "on"])
      };
    }
  },
  $Ee = class extends In {
    constructor() {
      const e = {
        enabled: !0,
        maxLineCount: 5,
        defaultModel: "outlineModel",
        scrollWithEditor: !0
      };
      super(120, "stickyScroll", e, {
        "editor.stickyScroll.enabled": {
          type: "boolean",
          default: e.enabled,
          description: h(382, null)
        },
        "editor.stickyScroll.maxLineCount": {
          type: "number",
          default: e.maxLineCount,
          minimum: 1,
          maximum: 20,
          description: h(383, null)
        },
        "editor.stickyScroll.defaultModel": {
          type: "string",
          enum: ["outlineModel", "foldingProviderModel", "indentationModel"],
          default: e.defaultModel,
          description: h(384, null)
        },
        "editor.stickyScroll.scrollWithEditor": {
          type: "boolean",
          default: e.scrollWithEditor,
          description: h(385, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        maxLineCount: Tn.clampedInt(n.maxLineCount, this.defaultValue.maxLineCount, 1, 20),
        defaultModel: bn(n.defaultModel, this.defaultValue.defaultModel, ["outlineModel", "foldingProviderModel", "indentationModel"]),
        scrollWithEditor: fe(n.scrollWithEditor, this.defaultValue.scrollWithEditor)
      };
    }
  },
  zEe = class extends In {
    constructor() {
      const e = {
        enabled: "on",
        fontSize: 0,
        fontFamily: "",
        padding: !1,
        maximumLength: 43
      };
      super(146, "inlayHints", e, {
        "editor.inlayHints.enabled": {
          type: "string",
          default: e.enabled,
          description: h(386, null),
          enum: ["on", "onUnlessPressed", "offUnlessPressed", "off"],
          markdownEnumDescriptions: [h(387, null), h(388, null, Ia ? "Ctrl+Option" : "Ctrl+Alt"), h(389, null, Ia ? "Ctrl+Option" : "Ctrl+Alt"), h(390, null)]
        },
        "editor.inlayHints.fontSize": {
          type: "number",
          default: e.fontSize,
          markdownDescription: h(391, null, "`#editor.fontSize#`", "`5`")
        },
        "editor.inlayHints.fontFamily": {
          type: "string",
          default: e.fontFamily,
          markdownDescription: h(392, null, "`#editor.fontFamily#`")
        },
        "editor.inlayHints.padding": {
          type: "boolean",
          default: e.padding,
          description: h(393, null)
        },
        "editor.inlayHints.maximumLength": {
          type: "number",
          default: e.maximumLength,
          markdownDescription: h(394, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return typeof n.enabled == "boolean" && (n.enabled = n.enabled ? "on" : "off"), {
        enabled: bn(n.enabled, this.defaultValue.enabled, ["on", "off", "offUnlessPressed", "onUnlessPressed"]),
        fontSize: Tn.clampedInt(n.fontSize, this.defaultValue.fontSize, 0, 100),
        fontFamily: St.string(n.fontFamily, this.defaultValue.fontFamily),
        padding: fe(n.padding, this.defaultValue.padding),
        maximumLength: Tn.clampedInt(n.maximumLength, this.defaultValue.maximumLength, 0, Number.MAX_SAFE_INTEGER)
      };
    }
  },
  YEe = class extends In {
    constructor() {
      super(67, "lineDecorationsWidth", 10);
    }
    validate(e) {
      return typeof e == "string" && /^\d+(\.\d+)?ch$/.test(e) ? -parseFloat(e.substring(0, e.length - 2)) : Tn.clampedInt(e, this.defaultValue, 0, 1e3);
    }
    compute(e, n, a) {
      return a < 0 ? Tn.clampedInt(-a * e.fontInfo.typicalHalfwidthCharacterWidth, this.defaultValue, 0, 1e3) : a;
    }
  },
  jEe = class extends Ms {
    constructor() {
      super(68, "lineHeight", Ao.lineHeight, e => Ms.clamp(e, 0, 150), {
        markdownDescription: h(395, null)
      });
    }
    compute(e, n, a) {
      return e.fontInfo.lineHeight;
    }
  },
  XEe = class extends In {
    constructor() {
      const e = {
        enabled: !1,
        size: "proportional",
        side: "right",
        showSlider: "mouseover",
        autohide: !1,
        renderCharacters: !0,
        maxColumn: 120,
        scale: 1,
        showRegionSectionHeaders: !0,
        showMarkSectionHeaders: !0,
        markSectionHeaderRegex: "\\bMARK:\\s*(?<separator>-?)\\s*(?<label>.*)$",
        sectionHeaderFontSize: 9,
        sectionHeaderLetterSpacing: 1
      };
      super(74, "minimap", e, {
        "editor.minimap.enabled": {
          type: "boolean",
          default: e.enabled,
          description: h(396, null)
        },
        "editor.minimap.autohide": {
          type: "boolean",
          default: e.autohide,
          description: h(397, null)
        },
        "editor.minimap.size": {
          type: "string",
          enum: ["proportional", "fill", "fit"],
          enumDescriptions: [h(398, null), h(399, null), h(400, null)],
          default: e.size,
          description: h(401, null)
        },
        "editor.minimap.side": {
          type: "string",
          enum: ["left", "right"],
          default: e.side,
          description: h(402, null)
        },
        "editor.minimap.showSlider": {
          type: "string",
          enum: ["always", "mouseover"],
          default: e.showSlider,
          description: h(403, null)
        },
        "editor.minimap.scale": {
          type: "number",
          default: e.scale,
          minimum: 1,
          maximum: 3,
          enum: [1, 2, 3],
          description: h(404, null)
        },
        "editor.minimap.renderCharacters": {
          type: "boolean",
          default: e.renderCharacters,
          description: h(405, null)
        },
        "editor.minimap.maxColumn": {
          type: "number",
          default: e.maxColumn,
          description: h(406, null)
        },
        "editor.minimap.showRegionSectionHeaders": {
          type: "boolean",
          default: e.showRegionSectionHeaders,
          description: h(407, null)
        },
        "editor.minimap.showMarkSectionHeaders": {
          type: "boolean",
          default: e.showMarkSectionHeaders,
          description: h(408, null)
        },
        "editor.minimap.markSectionHeaderRegex": {
          type: "string",
          default: e.markSectionHeaderRegex,
          description: h(409, null)
        },
        "editor.minimap.sectionHeaderFontSize": {
          type: "number",
          default: e.sectionHeaderFontSize,
          description: h(410, null)
        },
        "editor.minimap.sectionHeaderLetterSpacing": {
          type: "number",
          default: e.sectionHeaderLetterSpacing,
          description: h(411, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      let a = this.defaultValue.markSectionHeaderRegex;
      const r = e.markSectionHeaderRegex;
      if (typeof r == "string") try {
        new RegExp(r, "d"), a = r;
      } catch {}
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        autohide: fe(n.autohide, this.defaultValue.autohide),
        size: bn(n.size, this.defaultValue.size, ["proportional", "fill", "fit"]),
        side: bn(n.side, this.defaultValue.side, ["right", "left"]),
        showSlider: bn(n.showSlider, this.defaultValue.showSlider, ["always", "mouseover"]),
        renderCharacters: fe(n.renderCharacters, this.defaultValue.renderCharacters),
        scale: Tn.clampedInt(n.scale, 1, 1, 3),
        maxColumn: Tn.clampedInt(n.maxColumn, this.defaultValue.maxColumn, 1, 1e4),
        showRegionSectionHeaders: fe(n.showRegionSectionHeaders, this.defaultValue.showRegionSectionHeaders),
        showMarkSectionHeaders: fe(n.showMarkSectionHeaders, this.defaultValue.showMarkSectionHeaders),
        markSectionHeaderRegex: a,
        sectionHeaderFontSize: Ms.clamp(n.sectionHeaderFontSize ?? this.defaultValue.sectionHeaderFontSize, 4, 32),
        sectionHeaderLetterSpacing: Ms.clamp(n.sectionHeaderLetterSpacing ?? this.defaultValue.sectionHeaderLetterSpacing, 0, 5)
      };
    }
  };
function JEe(e) {
  return e === "ctrlCmd" ? Ia ? "metaKey" : "ctrlKey" : "altKey";
}
var QEe = class extends In {
    constructor() {
      super(88, "padding", {
        top: 0,
        bottom: 0
      }, {
        "editor.padding.top": {
          type: "number",
          default: 0,
          minimum: 0,
          maximum: 1e3,
          description: h(412, null)
        },
        "editor.padding.bottom": {
          type: "number",
          default: 0,
          minimum: 0,
          maximum: 1e3,
          description: h(413, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        top: Tn.clampedInt(n.top, 0, 0, 1e3),
        bottom: Tn.clampedInt(n.bottom, 0, 0, 1e3)
      };
    }
  },
  ZEe = class extends In {
    constructor() {
      const e = {
        enabled: !0,
        cycle: !0
      };
      super(90, "parameterHints", e, {
        "editor.parameterHints.enabled": {
          type: "boolean",
          default: e.enabled,
          description: h(414, null)
        },
        "editor.parameterHints.cycle": {
          type: "boolean",
          default: e.cycle,
          description: h(415, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        cycle: fe(n.cycle, this.defaultValue.cycle)
      };
    }
  },
  eRe = class extends ql {
    constructor() {
      super(149);
    }
    compute(e, n, a) {
      return e.pixelRatio;
    }
  },
  nRe = class extends In {
    constructor() {
      super(92, "placeholder", void 0);
    }
    validate(e) {
      return typeof e > "u" ? this.defaultValue : typeof e == "string" ? e : this.defaultValue;
    }
  },
  aRe = class extends In {
    constructor() {
      const e = {
          other: "on",
          comments: "off",
          strings: "off"
        },
        n = [{
          type: "boolean"
        }, {
          type: "string",
          enum: ["on", "inline", "off"],
          enumDescriptions: [h(416, null), h(417, null), h(418, null)]
        }];
      super(94, "quickSuggestions", e, {
        type: "object",
        additionalProperties: !1,
        properties: {
          strings: {
            anyOf: n,
            default: e.strings,
            description: h(419, null)
          },
          comments: {
            anyOf: n,
            default: e.comments,
            description: h(420, null)
          },
          other: {
            anyOf: n,
            default: e.other,
            description: h(421, null)
          }
        },
        default: e,
        markdownDescription: h(422, null, "`#editor.suggestOnTriggerCharacters#`")
      }), this.defaultValue = e;
    }
    validate(e) {
      if (typeof e == "boolean") {
        const m = e ? "on" : "off";
        return {
          comments: m,
          strings: m,
          other: m
        };
      }
      if (!e || typeof e != "object") return this.defaultValue;
      const {
          other: n,
          comments: a,
          strings: r
        } = e,
        s = ["on", "inline", "off"];
      let o, i, l;
      return typeof n == "boolean" ? o = n ? "on" : "off" : o = bn(n, this.defaultValue.other, s), typeof a == "boolean" ? i = a ? "on" : "off" : i = bn(a, this.defaultValue.comments, s), typeof r == "boolean" ? l = r ? "on" : "off" : l = bn(r, this.defaultValue.strings, s), {
        other: o,
        comments: i,
        strings: l
      };
    }
  },
  tRe = class extends In {
    constructor() {
      super(69, "lineNumbers", {
        renderType: 1,
        renderFn: null
      }, {
        type: "string",
        enum: ["off", "on", "relative", "interval"],
        enumDescriptions: [h(423, null), h(424, null), h(425, null), h(426, null)],
        default: "on",
        description: h(427, null)
      });
    }
    validate(e) {
      let n = this.defaultValue.renderType,
        a = this.defaultValue.renderFn;
      return typeof e < "u" && (typeof e == "function" ? (n = 4, a = e) : e === "interval" ? n = 3 : e === "relative" ? n = 2 : e === "on" ? n = 1 : n = 0), {
        renderType: n,
        renderFn: a
      };
    }
  },
  rRe = class extends In {
    constructor() {
      const e = [],
        n = {
          type: "number",
          description: h(428, null)
        };
      super(107, "rulers", e, {
        type: "array",
        items: {
          anyOf: [n, {
            type: ["object"],
            properties: {
              column: n,
              color: {
                type: "string",
                description: h(429, null),
                format: "color-hex"
              }
            }
          }]
        },
        default: e,
        description: h(430, null)
      });
    }
    validate(e) {
      if (Array.isArray(e)) {
        const n = [];
        for (const a of e) if (typeof a == "number") n.push({
          column: Tn.clampedInt(a, 0, 0, 1e4),
          color: null
        });else if (a && typeof a == "object") {
          const r = a;
          n.push({
            column: Tn.clampedInt(r.column, 0, 0, 1e4),
            color: r.color
          });
        }
        return n.sort((a, r) => a.column - r.column), n;
      }
      return this.defaultValue;
    }
  },
  sRe = class extends In {
    constructor() {
      super(97, "readOnlyMessage", void 0);
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : e;
    }
  };
function d5(e, n) {
  if (typeof e != "string") return n;
  switch (e) {
    case "hidden":
      return xc.Hidden;
    case "visible":
      return xc.Visible;
    default:
      return xc.Auto;
  }
}