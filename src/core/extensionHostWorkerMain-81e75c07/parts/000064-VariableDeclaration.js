var EditorFontWeight = _EditorFontWeight,
  EditorGoToLocation = class extends BaseEditorOption {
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
        a = {
          type: "string",
          enum: ["peek", "gotoAndPeek", "goto"],
          default: e.multiple,
          enumDescriptions: [localize(356, null), localize(357, null), localize(358, null)]
        },
        n = ["", "editor.action.referenceSearch.trigger", "editor.action.goToReferences", "editor.action.peekImplementation", "editor.action.goToImplementation", "editor.action.peekTypeDefinition", "editor.action.goToTypeDefinition", "editor.action.explainSymbol", "editor.action.peekDeclaration", "editor.action.revealDeclaration", "editor.action.peekDefinition", "editor.action.revealDefinitionAside", "editor.action.revealDefinition"];
      super(60, "gotoLocation", e, {
        "editor.gotoLocation.multiple": {
          deprecationMessage: localize(359, null)
        },
        "editor.gotoLocation.multipleDefinitions": {
          description: localize(360, null),
          ...a
        },
        "editor.gotoLocation.multipleTypeDefinitions": {
          description: localize(361, null),
          ...a
        },
        "editor.gotoLocation.multipleDeclarations": {
          description: localize(362, null),
          ...a
        },
        "editor.gotoLocation.multipleImplementations": {
          description: localize(363, null),
          ...a
        },
        "editor.gotoLocation.multipleReferences": {
          description: localize(364, null),
          ...a
        },
        "editor.gotoLocation.alternativeDefinitionCommand": {
          type: "string",
          default: e.alternativeDefinitionCommand,
          enum: n,
          description: localize(365, null)
        },
        "editor.gotoLocation.alternativeTypeDefinitionCommand": {
          type: "string",
          default: e.alternativeTypeDefinitionCommand,
          enum: n,
          description: localize(366, null)
        },
        "editor.gotoLocation.alternativeDeclarationCommand": {
          type: "string",
          default: e.alternativeDeclarationCommand,
          enum: n,
          description: localize(367, null)
        },
        "editor.gotoLocation.alternativeImplementationCommand": {
          type: "string",
          default: e.alternativeImplementationCommand,
          enum: n,
          description: localize(368, null)
        },
        "editor.gotoLocation.alternativeReferenceCommand": {
          type: "string",
          default: e.alternativeReferenceCommand,
          enum: n,
          description: localize(369, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        multiple: stringSet(a.multiple, this.defaultValue.multiple, ["peek", "gotoAndPeek", "goto"]),
        multipleDefinitions: a.multipleDefinitions ?? stringSet(a.multipleDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleTypeDefinitions: a.multipleTypeDefinitions ?? stringSet(a.multipleTypeDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleDeclarations: a.multipleDeclarations ?? stringSet(a.multipleDeclarations, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleImplementations: a.multipleImplementations ?? stringSet(a.multipleImplementations, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleReferences: a.multipleReferences ?? stringSet(a.multipleReferences, "peek", ["peek", "gotoAndPeek", "goto"]),
        multipleTests: a.multipleTests ?? stringSet(a.multipleTests, "peek", ["peek", "gotoAndPeek", "goto"]),
        alternativeDefinitionCommand: EditorStringOption.string(a.alternativeDefinitionCommand, this.defaultValue.alternativeDefinitionCommand),
        alternativeTypeDefinitionCommand: EditorStringOption.string(a.alternativeTypeDefinitionCommand, this.defaultValue.alternativeTypeDefinitionCommand),
        alternativeDeclarationCommand: EditorStringOption.string(a.alternativeDeclarationCommand, this.defaultValue.alternativeDeclarationCommand),
        alternativeImplementationCommand: EditorStringOption.string(a.alternativeImplementationCommand, this.defaultValue.alternativeImplementationCommand),
        alternativeReferenceCommand: EditorStringOption.string(a.alternativeReferenceCommand, this.defaultValue.alternativeReferenceCommand),
        alternativeTestsCommand: EditorStringOption.string(a.alternativeTestsCommand, this.defaultValue.alternativeTestsCommand)
      };
    }
  },
  EditorHover = class extends BaseEditorOption {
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
          description: localize(370, null)
        },
        "editor.hover.delay": {
          type: "number",
          default: e.delay,
          minimum: 0,
          maximum: 1e4,
          description: localize(371, null)
        },
        "editor.hover.sticky": {
          type: "boolean",
          default: e.sticky,
          description: localize(372, null)
        },
        "editor.hover.hidingDelay": {
          type: "integer",
          minimum: 0,
          default: e.hidingDelay,
          description: localize(373, null)
        },
        "editor.hover.above": {
          type: "boolean",
          default: e.above,
          description: localize(374, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        delay: EditorIntOption.clampedInt(a.delay, this.defaultValue.delay, 0, 1e4),
        sticky: boolean(a.sticky, this.defaultValue.sticky),
        hidingDelay: EditorIntOption.clampedInt(a.hidingDelay, this.defaultValue.hidingDelay, 0, 6e5),
        above: boolean(a.above, this.defaultValue.above)
      };
    }
  },
  EditorLayoutInfoComputer = class xn extends ComputedEditorOption {
    constructor() {
      super(151);
    }
    compute(a, n, t) {
      return xn.computeLayout(n, {
        memory: a.memory,
        outerWidth: a.outerWidth,
        outerHeight: a.outerHeight,
        isDominatedByLongLines: a.isDominatedByLongLines,
        lineHeight: a.fontInfo.lineHeight,
        viewLineCount: a.viewLineCount,
        lineNumbersDigitCount: a.lineNumbersDigitCount,
        typicalHalfwidthCharacterWidth: a.fontInfo.typicalHalfwidthCharacterWidth,
        maxDigitWidth: a.fontInfo.maxDigitWidth,
        pixelRatio: a.pixelRatio,
        glyphMarginDecorationLaneCount: a.glyphMarginDecorationLaneCount
      });
    }
    static computeContainedMinimapLineCount(a) {
      const n = a.height / a.lineHeight,
        t = Math.floor(a.paddingTop / a.lineHeight);
      let s = Math.floor(a.paddingBottom / a.lineHeight);
      a.scrollBeyondLastLine && (s = Math.max(s, n - 1));
      const r = (t + a.viewLineCount + s) / (a.pixelRatio * a.height),
        o = Math.floor(a.viewLineCount / r);
      return {
        typicalViewportLineCount: n,
        extraLinesBeforeFirstLine: t,
        extraLinesBeyondLastLine: s,
        desiredRatio: r,
        minimapLineCount: o
      };
    }
    static _computeMinimapLayout(a, n) {
      const t = a.outerWidth,
        s = a.outerHeight,
        r = a.pixelRatio;
      if (!a.minimap.enabled) return {
        renderMinimap: 0,
        minimapLeft: 0,
        minimapWidth: 0,
        minimapHeightIsEditorHeight: !1,
        minimapIsSampling: !1,
        minimapScale: 1,
        minimapLineHeight: 1,
        minimapCanvasInnerWidth: 0,
        minimapCanvasInnerHeight: Math.floor(r * s),
        minimapCanvasOuterWidth: 0,
        minimapCanvasOuterHeight: s
      };
      const o = n.stableMinimapLayoutInput,
        i = o && a.outerHeight === o.outerHeight && a.lineHeight === o.lineHeight && a.typicalHalfwidthCharacterWidth === o.typicalHalfwidthCharacterWidth && a.pixelRatio === o.pixelRatio && a.scrollBeyondLastLine === o.scrollBeyondLastLine && a.paddingTop === o.paddingTop && a.paddingBottom === o.paddingBottom && a.minimap.enabled === o.minimap.enabled && a.minimap.side === o.minimap.side && a.minimap.size === o.minimap.size && a.minimap.showSlider === o.minimap.showSlider && a.minimap.renderCharacters === o.minimap.renderCharacters && a.minimap.maxColumn === o.minimap.maxColumn && a.minimap.scale === o.minimap.scale && a.verticalScrollbarWidth === o.verticalScrollbarWidth && a.isViewportWrapping === o.isViewportWrapping,
        l = a.lineHeight,
        m = a.typicalHalfwidthCharacterWidth,
        d = a.scrollBeyondLastLine,
        c = a.minimap.renderCharacters;
      let u = r >= 2 ? Math.round(a.minimap.scale * 2) : a.minimap.scale;
      const _ = a.minimap.maxColumn,
        T = a.minimap.size,
        v = a.minimap.side,
        g = a.verticalScrollbarWidth,
        h = a.viewLineCount,
        S = a.remainingWidth,
        y = a.isViewportWrapping,
        A = c ? 2 : 3;
      let C = Math.floor(r * s);
      const M = C / r;
      let b = !1,
        U = !1,
        G = A * u,
        x = u / r,
        F = 1;
      if (T === "fill" || T === "fit") {
        const {
          typicalViewportLineCount: B,
          extraLinesBeforeFirstLine: H,
          extraLinesBeyondLastLine: K,
          desiredRatio: E,
          minimapLineCount: I
        } = xn.computeContainedMinimapLineCount({
          viewLineCount: h,
          scrollBeyondLastLine: d,
          paddingTop: a.paddingTop,
          paddingBottom: a.paddingBottom,
          height: s,
          lineHeight: l,
          pixelRatio: r
        });
        if (h / I > 1) b = !0, U = !0, u = 1, G = 1, x = u / r;else {
          let P = !1,
            $ = u + 1;
          if (T === "fit") {
            const z = Math.ceil((H + h + K) * G);
            y && i && S <= n.stableFitRemainingWidth ? (P = !0, $ = n.stableFitMaxMinimapScale) : P = z > C;
          }
          if (T === "fill" || P) {
            b = !0;
            const z = u;
            G = Math.min(l * r, Math.max(1, Math.floor(1 / E))), y && i && S <= n.stableFitRemainingWidth && ($ = n.stableFitMaxMinimapScale), u = Math.min($, Math.max(1, Math.floor(G / A))), u > z && (F = Math.min(2, u / z)), x = u / r / F, C = Math.ceil(Math.max(B, H + h + K) * G), y ? (n.stableMinimapLayoutInput = a, n.stableFitRemainingWidth = S, n.stableFitMaxMinimapScale = u) : (n.stableMinimapLayoutInput = null, n.stableFitRemainingWidth = 0);
          }
        }
      }
      const V = Math.floor(_ * x),
        X = Math.min(V, Math.max(0, Math.floor((S - g - 2) * x / (m + x))) + MINIMAP_GUTTER_WIDTH);
      let J = Math.floor(r * X);
      const L = J / r;
      J = Math.floor(J * F);
      const D = c ? 1 : 2,
        w = v === "left" ? 0 : t - X - g;
      return {
        renderMinimap: D,
        minimapLeft: w,
        minimapWidth: X,
        minimapHeightIsEditorHeight: b,
        minimapIsSampling: U,
        minimapScale: u,
        minimapLineHeight: G,
        minimapCanvasInnerWidth: J,
        minimapCanvasInnerHeight: C,
        minimapCanvasOuterWidth: L,
        minimapCanvasOuterHeight: M
      };
    }
    static computeLayout(a, n) {
      const t = n.outerWidth | 0,
        s = n.outerHeight | 0,
        r = n.lineHeight | 0,
        o = n.lineNumbersDigitCount | 0,
        i = n.typicalHalfwidthCharacterWidth,
        l = n.maxDigitWidth,
        m = n.pixelRatio,
        d = n.viewLineCount,
        c = a.get(142),
        u = c === "inherit" ? a.get(141) : c,
        _ = u === "inherit" ? a.get(137) : u,
        T = a.get(140),
        v = n.isDominatedByLongLines,
        g = a.get(59),
        h = a.get(69).renderType !== 0,
        S = a.get(70),
        y = a.get(110),
        A = a.get(88),
        C = a.get(74),
        M = a.get(108),
        b = M.verticalScrollbarSize,
        U = M.verticalHasArrows,
        G = M.arrowSize,
        x = M.horizontalScrollbarSize,
        F = a.get(45),
        V = a.get(115) !== "never";
      let X = a.get(67);
      F && V && (X += 16);
      let J = 0;
      if (h) {
        const oe = Math.max(o, S);
        J = Math.round(oe * l);
      }
      let L = 0;
      g && (L = r * n.glyphMarginDecorationLaneCount);
      let D = 0,
        w = D + L,
        B = w + J,
        H = B + X;
      const K = t - L - J - X;
      let E = !1,
        I = !1,
        N = -1;
      u === "inherit" && v ? (E = !0, I = !0) : _ === "on" || _ === "bounded" ? I = !0 : _ === "wordWrapColumn" && (N = T);
      const P = xn._computeMinimapLayout({
        outerWidth: t,
        outerHeight: s,
        lineHeight: r,
        typicalHalfwidthCharacterWidth: i,
        pixelRatio: m,
        scrollBeyondLastLine: y,
        paddingTop: A.top,
        paddingBottom: A.bottom,
        minimap: C,
        verticalScrollbarWidth: b,
        viewLineCount: d,
        remainingWidth: K,
        isViewportWrapping: I
      }, n.memory || new ComputeOptionsMemory());
      P.renderMinimap !== 0 && P.minimapLeft === 0 && (D += P.minimapWidth, w += P.minimapWidth, B += P.minimapWidth, H += P.minimapWidth);
      const $ = K - P.minimapWidth,
        z = Math.max(1, Math.floor(($ - b - 2) / i)),
        Y = U ? G : 0;
      return I && (N = Math.max(1, z), _ === "bounded" && (N = Math.min(N, T))), {
        width: t,
        height: s,
        glyphMarginLeft: D,
        glyphMarginWidth: L,
        glyphMarginDecorationLaneCount: n.glyphMarginDecorationLaneCount,
        lineNumbersLeft: w,
        lineNumbersWidth: J,
        decorationsLeft: B,
        decorationsWidth: X,
        contentLeft: H,
        contentWidth: $,
        minimap: P,
        viewportColumn: z,
        isWordWrapMinified: E,
        isViewportWrapping: I,
        wrappingColumn: N,
        verticalScrollbarWidth: b,
        horizontalScrollbarHeight: x,
        overviewRuler: {
          top: Y,
          width: b,
          height: s - 2 * Y,
          right: 0
        }
      };
    }
  },
  WrappingStrategy = class extends BaseEditorOption {
    constructor() {
      super(144, "wrappingStrategy", "simple", {
        "editor.wrappingStrategy": {
          enumDescriptions: [localize(375, null), localize(376, null)],
          type: "string",
          enum: ["simple", "advanced"],
          default: "simple",
          description: localize(377, null)
        }
      });
    }
    validate(e) {
      return stringSet(e, "simple", ["simple", "advanced"]);
    }
    compute(e, a, n) {
      return a.get(2) === 2 ? "advanced" : n;
    }
  },
  EditorLightbulb = class extends BaseEditorOption {
    constructor() {
      const e = {
        enabled: "off"
      };
      super(66, "lightbulb", e, {
        "editor.lightbulb.enabled": {
          type: "string",
          enum: ["off", "onCode", "on"],
          default: e.enabled,
          enumDescriptions: [localize(378, null), localize(379, null), localize(380, null)],
          description: localize(381, null)
        }
      });
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : {
        enabled: stringSet(e.enabled, this.defaultValue.enabled, ["off", "onCode", "on"])
      };
    }
  },
  EditorStickyScroll = class extends BaseEditorOption {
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
          description: localize(382, null)
        },
        "editor.stickyScroll.maxLineCount": {
          type: "number",
          default: e.maxLineCount,
          minimum: 1,
          maximum: 20,
          description: localize(383, null)
        },
        "editor.stickyScroll.defaultModel": {
          type: "string",
          enum: ["outlineModel", "foldingProviderModel", "indentationModel"],
          default: e.defaultModel,
          description: localize(384, null)
        },
        "editor.stickyScroll.scrollWithEditor": {
          type: "boolean",
          default: e.scrollWithEditor,
          description: localize(385, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        maxLineCount: EditorIntOption.clampedInt(a.maxLineCount, this.defaultValue.maxLineCount, 1, 20),
        defaultModel: stringSet(a.defaultModel, this.defaultValue.defaultModel, ["outlineModel", "foldingProviderModel", "indentationModel"]),
        scrollWithEditor: boolean(a.scrollWithEditor, this.defaultValue.scrollWithEditor)
      };
    }
  },
  EditorInlayHints = class extends BaseEditorOption {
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
          description: localize(386, null),
          enum: ["on", "onUnlessPressed", "offUnlessPressed", "off"],
          markdownEnumDescriptions: [localize(387, null), localize(388, null, isMacintosh ? "Ctrl+Option" : "Ctrl+Alt"), localize(389, null, isMacintosh ? "Ctrl+Option" : "Ctrl+Alt"), localize(390, null)]
        },
        "editor.inlayHints.fontSize": {
          type: "number",
          default: e.fontSize,
          markdownDescription: localize(391, null, "`#editor.fontSize#`", "`5`")
        },
        "editor.inlayHints.fontFamily": {
          type: "string",
          default: e.fontFamily,
          markdownDescription: localize(392, null, "`#editor.fontFamily#`")
        },
        "editor.inlayHints.padding": {
          type: "boolean",
          default: e.padding,
          description: localize(393, null)
        },
        "editor.inlayHints.maximumLength": {
          type: "number",
          default: e.maximumLength,
          markdownDescription: localize(394, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return typeof a.enabled == "boolean" && (a.enabled = a.enabled ? "on" : "off"), {
        enabled: stringSet(a.enabled, this.defaultValue.enabled, ["on", "off", "offUnlessPressed", "onUnlessPressed"]),
        fontSize: EditorIntOption.clampedInt(a.fontSize, this.defaultValue.fontSize, 0, 100),
        fontFamily: EditorStringOption.string(a.fontFamily, this.defaultValue.fontFamily),
        padding: boolean(a.padding, this.defaultValue.padding),
        maximumLength: EditorIntOption.clampedInt(a.maximumLength, this.defaultValue.maximumLength, 0, Number.MAX_SAFE_INTEGER)
      };
    }
  },
  EditorLineDecorationsWidth = class extends BaseEditorOption {
    constructor() {
      super(67, "lineDecorationsWidth", 10);
    }
    validate(e) {
      return typeof e == "string" && /^\d+(\.\d+)?ch$/.test(e) ? -parseFloat(e.substring(0, e.length - 2)) : EditorIntOption.clampedInt(e, this.defaultValue, 0, 1e3);
    }
    compute(e, a, n) {
      return n < 0 ? EditorIntOption.clampedInt(-n * e.fontInfo.typicalHalfwidthCharacterWidth, this.defaultValue, 0, 1e3) : n;
    }
  },
  EditorLineHeight = class extends EditorFloatOption {
    constructor() {
      super(68, "lineHeight", EDITOR_FONT_DEFAULTS.lineHeight, e => EditorFloatOption.clamp(e, 0, 150), {
        markdownDescription: localize(395, null)
      });
    }
    compute(e, a, n) {
      return e.fontInfo.lineHeight;
    }
  },
  EditorMinimap = class extends BaseEditorOption {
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
          description: localize(396, null)
        },
        "editor.minimap.autohide": {
          type: "boolean",
          default: e.autohide,
          description: localize(397, null)
        },
        "editor.minimap.size": {
          type: "string",
          enum: ["proportional", "fill", "fit"],
          enumDescriptions: [localize(398, null), localize(399, null), localize(400, null)],
          default: e.size,
          description: localize(401, null)
        },
        "editor.minimap.side": {
          type: "string",
          enum: ["left", "right"],
          default: e.side,
          description: localize(402, null)
        },
        "editor.minimap.showSlider": {
          type: "string",
          enum: ["always", "mouseover"],
          default: e.showSlider,
          description: localize(403, null)
        },
        "editor.minimap.scale": {
          type: "number",
          default: e.scale,
          minimum: 1,
          maximum: 3,
          enum: [1, 2, 3],
          description: localize(404, null)
        },
        "editor.minimap.renderCharacters": {
          type: "boolean",
          default: e.renderCharacters,
          description: localize(405, null)
        },
        "editor.minimap.maxColumn": {
          type: "number",
          default: e.maxColumn,
          description: localize(406, null)
        },
        "editor.minimap.showRegionSectionHeaders": {
          type: "boolean",
          default: e.showRegionSectionHeaders,
          description: localize(407, null)
        },
        "editor.minimap.showMarkSectionHeaders": {
          type: "boolean",
          default: e.showMarkSectionHeaders,
          description: localize(408, null)
        },
        "editor.minimap.markSectionHeaderRegex": {
          type: "string",
          default: e.markSectionHeaderRegex,
          description: localize(409, null)
        },
        "editor.minimap.sectionHeaderFontSize": {
          type: "number",
          default: e.sectionHeaderFontSize,
          description: localize(410, null)
        },
        "editor.minimap.sectionHeaderLetterSpacing": {
          type: "number",
          default: e.sectionHeaderLetterSpacing,
          description: localize(411, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      let n = this.defaultValue.markSectionHeaderRegex;
      const t = e.markSectionHeaderRegex;
      if (typeof t == "string") try {
        new RegExp(t, "d"), n = t;
      } catch {}
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        autohide: boolean(a.autohide, this.defaultValue.autohide),
        size: stringSet(a.size, this.defaultValue.size, ["proportional", "fill", "fit"]),
        side: stringSet(a.side, this.defaultValue.side, ["right", "left"]),
        showSlider: stringSet(a.showSlider, this.defaultValue.showSlider, ["always", "mouseover"]),
        renderCharacters: boolean(a.renderCharacters, this.defaultValue.renderCharacters),
        scale: EditorIntOption.clampedInt(a.scale, 1, 1, 3),
        maxColumn: EditorIntOption.clampedInt(a.maxColumn, this.defaultValue.maxColumn, 1, 1e4),
        showRegionSectionHeaders: boolean(a.showRegionSectionHeaders, this.defaultValue.showRegionSectionHeaders),
        showMarkSectionHeaders: boolean(a.showMarkSectionHeaders, this.defaultValue.showMarkSectionHeaders),
        markSectionHeaderRegex: n,
        sectionHeaderFontSize: EditorFloatOption.clamp(a.sectionHeaderFontSize ?? this.defaultValue.sectionHeaderFontSize, 4, 32),
        sectionHeaderLetterSpacing: EditorFloatOption.clamp(a.sectionHeaderLetterSpacing ?? this.defaultValue.sectionHeaderLetterSpacing, 0, 5)
      };
    }
  };
function _multiCursorModifierFromString(e) {
  return e === "ctrlCmd" ? isMacintosh ? "metaKey" : "ctrlKey" : "altKey";
}
var EditorPadding = class extends BaseEditorOption {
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
          description: localize(412, null)
        },
        "editor.padding.bottom": {
          type: "number",
          default: 0,
          minimum: 0,
          maximum: 1e3,
          description: localize(413, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        top: EditorIntOption.clampedInt(a.top, 0, 0, 1e3),
        bottom: EditorIntOption.clampedInt(a.bottom, 0, 0, 1e3)
      };
    }
  },
  EditorParameterHints = class extends BaseEditorOption {
    constructor() {
      const e = {
        enabled: !0,
        cycle: !0
      };
      super(90, "parameterHints", e, {
        "editor.parameterHints.enabled": {
          type: "boolean",
          default: e.enabled,
          description: localize(414, null)
        },
        "editor.parameterHints.cycle": {
          type: "boolean",
          default: e.cycle,
          description: localize(415, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        cycle: boolean(a.cycle, this.defaultValue.cycle)
      };
    }
  },
  EditorPixelRatio = class extends ComputedEditorOption {
    constructor() {
      super(149);
    }
    compute(e, a, n) {
      return e.pixelRatio;
    }
  },
  PlaceholderOption = class extends BaseEditorOption {
    constructor() {
      super(92, "placeholder", void 0);
    }
    validate(e) {
      return typeof e > "u" ? this.defaultValue : typeof e == "string" ? e : this.defaultValue;
    }
  },
  EditorQuickSuggestions = class extends BaseEditorOption {
    constructor() {
      const e = {
          other: "on",
          comments: "off",
          strings: "off"
        },
        a = [{
          type: "boolean"
        }, {
          type: "string",
          enum: ["on", "inline", "off"],
          enumDescriptions: [localize(416, null), localize(417, null), localize(418, null)]
        }];
      super(94, "quickSuggestions", e, {
        type: "object",
        additionalProperties: !1,
        properties: {
          strings: {
            anyOf: a,
            default: e.strings,
            description: localize(419, null)
          },
          comments: {
            anyOf: a,
            default: e.comments,
            description: localize(420, null)
          },
          other: {
            anyOf: a,
            default: e.other,
            description: localize(421, null)
          }
        },
        default: e,
        markdownDescription: localize(422, null, "`#editor.suggestOnTriggerCharacters#`")
      }), this.defaultValue = e;
    }
    validate(e) {
      if (typeof e == "boolean") {
        const l = e ? "on" : "off";
        return {
          comments: l,
          strings: l,
          other: l
        };
      }
      if (!e || typeof e != "object") return this.defaultValue;
      const {
          other: a,
          comments: n,
          strings: t
        } = e,
        s = ["on", "inline", "off"];
      let r, o, i;
      return typeof a == "boolean" ? r = a ? "on" : "off" : r = stringSet(a, this.defaultValue.other, s), typeof n == "boolean" ? o = n ? "on" : "off" : o = stringSet(n, this.defaultValue.comments, s), typeof t == "boolean" ? i = t ? "on" : "off" : i = stringSet(t, this.defaultValue.strings, s), {
        other: r,
        comments: o,
        strings: i
      };
    }
  },
  EditorRenderLineNumbersOption = class extends BaseEditorOption {
    constructor() {
      super(69, "lineNumbers", {
        renderType: 1,
        renderFn: null
      }, {
        type: "string",
        enum: ["off", "on", "relative", "interval"],
        enumDescriptions: [localize(423, null), localize(424, null), localize(425, null), localize(426, null)],
        default: "on",
        description: localize(427, null)
      });
    }
    validate(e) {
      let a = this.defaultValue.renderType,
        n = this.defaultValue.renderFn;
      return typeof e < "u" && (typeof e == "function" ? (a = 4, n = e) : e === "interval" ? a = 3 : e === "relative" ? a = 2 : e === "on" ? a = 1 : a = 0), {
        renderType: a,
        renderFn: n
      };
    }
  },
  EditorRulers = class extends BaseEditorOption {
    constructor() {
      const e = [],
        a = {
          type: "number",
          description: localize(428, null)
        };
      super(107, "rulers", e, {
        type: "array",
        items: {
          anyOf: [a, {
            type: ["object"],
            properties: {
              column: a,
              color: {
                type: "string",
                description: localize(429, null),
                format: "color-hex"
              }
            }
          }]
        },
        default: e,
        description: localize(430, null)
      });
    }
    validate(e) {
      if (Array.isArray(e)) {
        const a = [];
        for (const n of e) if (typeof n == "number") a.push({
          column: EditorIntOption.clampedInt(n, 0, 0, 1e4),
          color: null
        });else if (n && typeof n == "object") {
          const t = n;
          a.push({
            column: EditorIntOption.clampedInt(t.column, 0, 0, 1e4),
            color: t.color
          });
        }
        return a.sort((n, t) => n.column - t.column), a;
      }
      return this.defaultValue;
    }
  },
  ReadonlyMessage = class extends BaseEditorOption {
    constructor() {
      super(97, "readOnlyMessage", void 0);
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : e;
    }
  };
function _scrollbarVisibilityFromString(e, a) {
  if (typeof e != "string") return a;
  switch (e) {
    case "hidden":
      return ScrollbarVisibility.Hidden;
    case "visible":
      return ScrollbarVisibility.Visible;
    default:
      return ScrollbarVisibility.Auto;
  }
}