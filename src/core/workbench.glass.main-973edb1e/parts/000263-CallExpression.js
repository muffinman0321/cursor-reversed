E(), ho(), sp(), Ri(), Xte(), Sz(), Gxr(), T7t(), Lt(), cz(), k6e = 8, peh = class {
        constructor(t) {
          this._values = t;
        }
        hasChanged(t) {
          return this._values[t];
        }
      }, SYo = class {
        constructor() {
          this.stableMinimapLayoutInput = null, this.stableFitMaxMinimapScale = 0, this.stableFitRemainingWidth = 0;
        }
      }, c2 = class {
        constructor(t, e, n, i) {
          this.id = t, this.name = e, this.defaultValue = n, this.schema = i;
        }
        applyUpdate(t, e) {
          return qxr(t, e);
        }
        compute(t, e, n) {
          return n;
        }
      }, Yai = class {
        constructor(t, e) {
          this.newValue = t, this.didChange = e;
        }
      }, e1t = class {
        constructor(t) {
          this.schema = void 0, this.id = t, this.name = "_never_", this.defaultValue = void 0;
        }
        applyUpdate(t, e) {
          return qxr(t, e);
        }
        validate(t) {
          return this.defaultValue;
        }
      }, W7t = class {
        constructor(t, e, n, i) {
          this.id = t, this.name = e, this.defaultValue = n, this.schema = i;
        }
        applyUpdate(t, e) {
          return qxr(t, e);
        }
        validate(t) {
          return typeof t > "u" ? this.defaultValue : t;
        }
        compute(t, e, n) {
          return n;
        }
      }, M1 = class extends W7t {
        constructor(t, e, n, i = void 0) {
          typeof i < "u" && (i.type = "boolean", i.default = n), super(t, e, n, i);
        }
        validate(t) {
          return bp(t, this.defaultValue);
        }
      }, $I = class Xly extends W7t {
        static clampedInt(e, n, i, r) {
          return H7t(e, n, i, r);
        }
        constructor(e, n, i, r, s, o = void 0) {
          typeof o < "u" && (o.type = "integer", o.default = i, o.minimum = r, o.maximum = s), super(e, n, i, o), this.minimum = r, this.maximum = s;
        }
        validate(e) {
          return Xly.clampedInt(e, this.defaultValue, this.minimum, this.maximum);
        }
      }, h0e = class Qly extends W7t {
        static clamp(e, n, i) {
          return e < n ? n : e > i ? i : e;
        }
        static float(e, n) {
          if (typeof e == "number") return e;
          if (typeof e > "u") return n;
          const i = parseFloat(e);
          return isNaN(i) ? n : i;
        }
        constructor(e, n, i, r, s) {
          typeof s < "u" && (s.type = "number", s.default = i), super(e, n, i, s), this.validationFn = r;
        }
        validate(e) {
          return this.validationFn(Qly.float(e, this.defaultValue));
        }
      }, uoe = class Zly extends W7t {
        static string(e, n) {
          return typeof e != "string" ? n : e;
        }
        constructor(e, n, i, r = void 0) {
          typeof r < "u" && (r.type = "string", r.default = i), super(e, n, i, r);
        }
        validate(e) {
          return Zly.string(e, this.defaultValue);
        }
      }, vP = class extends W7t {
        constructor(t, e, n, i, r = void 0) {
          typeof r < "u" && (r.type = "string", r.enum = i, r.default = n), super(t, e, n, r), this._allowedValues = i;
        }
        validate(t) {
          return gP(t, this.defaultValue, this._allowedValues);
        }
      }, g_n = class extends c2 {
        constructor(t, e, n, i, r, s, o = void 0) {
          typeof o < "u" && (o.type = "string", o.enum = r, o.default = i), super(t, e, n, o), this._allowedValues = r, this._convert = s;
        }
        validate(t) {
          return typeof t != "string" ? this.defaultValue : this._allowedValues.indexOf(t) === -1 ? this.defaultValue : this._convert(t);
        }
      }, meh = class extends c2 {
        constructor() {
          super(2, "accessibilitySupport", 0, {
            type: "string",
            enum: ["auto", "on", "off"],
            enumDescriptions: [D(322, null), D(323, null), D(324, null)],
            default: "auto",
            tags: ["accessibility"],
            description: D(325, null)
          });
        }
        validate(t) {
          switch (t) {
            case "auto":
              return 0;
            case "off":
              return 1;
            case "on":
              return 2;
          }
          return this.defaultValue;
        }
        compute(t, e, n) {
          return n === 0 ? t.accessibilitySupport : n;
        }
      }, feh = class extends c2 {
        constructor() {
          const t = {
            insertSpace: !0,
            ignoreEmptyLines: !0
          };
          super(23, "comments", t, {
            "editor.comments.insertSpace": {
              type: "boolean",
              default: t.insertSpace,
              description: D(326, null)
            },
            "editor.comments.ignoreEmptyLines": {
              type: "boolean",
              default: t.ignoreEmptyLines,
              description: D(327, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            insertSpace: bp(e.insertSpace, this.defaultValue.insertSpace),
            ignoreEmptyLines: bp(e.ignoreEmptyLines, this.defaultValue.ignoreEmptyLines)
          };
        }
      }, ahe = (t => (t[t.Line = 1] = "Line", t[t.Block = 2] = "Block", t[t.Underline = 3] = "Underline", t[t.LineThin = 4] = "LineThin", t[t.BlockOutline = 5] = "BlockOutline", t[t.UnderlineThin = 6] = "UnderlineThin", t))(ahe || {}), geh = class extends e1t {
        constructor() {
          super(148);
        }
        compute(t, e, n) {
          const i = ["monaco-editor"];
          return e.get(41) && i.push(e.get(41)), t.extraEditorClassName && i.push(t.extraEditorClassName), e.get(75) === "default" ? i.push("mouse-default") : e.get(75) === "copy" && i.push("mouse-copy"), e.get(116) && i.push("showUnused"), e.get(145) && i.push("showDeprecated"), i.join(" ");
        }
      }, veh = class extends M1 {
        constructor() {
          super(38, "emptySelectionClipboard", !0, {
            description: D(328, null)
          });
        }
        compute(t, e, n) {
          return n && t.emptySelectionClipboard;
        }
      }, _eh = class extends c2 {
        constructor() {
          const t = {
            cursorMoveOnType: !0,
            seedSearchStringFromSelection: "always",
            autoFindInSelection: "never",
            globalFindClipboard: !1,
            addExtraSpaceOnTop: !0,
            loop: !0,
            history: "workspace",
            replaceHistory: "workspace"
          };
          super(43, "find", t, {
            "editor.find.cursorMoveOnType": {
              type: "boolean",
              default: t.cursorMoveOnType,
              description: D(329, null)
            },
            "editor.find.seedSearchStringFromSelection": {
              type: "string",
              enum: ["never", "always", "selection"],
              default: t.seedSearchStringFromSelection,
              enumDescriptions: [D(330, null), D(331, null), D(332, null)],
              description: D(333, null)
            },
            "editor.find.autoFindInSelection": {
              type: "string",
              enum: ["never", "always", "multiline"],
              default: t.autoFindInSelection,
              enumDescriptions: [D(334, null), D(335, null), D(336, null)],
              description: D(337, null)
            },
            "editor.find.globalFindClipboard": {
              type: "boolean",
              default: t.globalFindClipboard,
              description: D(338, null),
              included: vr
            },
            "editor.find.addExtraSpaceOnTop": {
              type: "boolean",
              default: t.addExtraSpaceOnTop,
              description: D(339, null)
            },
            "editor.find.loop": {
              type: "boolean",
              default: t.loop,
              description: D(340, null)
            },
            "editor.find.history": {
              type: "string",
              enum: ["never", "workspace"],
              default: "workspace",
              enumDescriptions: [D(341, null), D(342, null)],
              description: D(343, null)
            },
            "editor.find.replaceHistory": {
              type: "string",
              enum: ["never", "workspace"],
              default: "workspace",
              enumDescriptions: [D(344, null), D(345, null)],
              description: D(346, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            cursorMoveOnType: bp(e.cursorMoveOnType, this.defaultValue.cursorMoveOnType),
            seedSearchStringFromSelection: typeof t.seedSearchStringFromSelection == "boolean" ? t.seedSearchStringFromSelection ? "always" : "never" : gP(e.seedSearchStringFromSelection, this.defaultValue.seedSearchStringFromSelection, ["never", "always", "selection"]),
            autoFindInSelection: typeof t.autoFindInSelection == "boolean" ? t.autoFindInSelection ? "always" : "never" : gP(e.autoFindInSelection, this.defaultValue.autoFindInSelection, ["never", "always", "multiline"]),
            globalFindClipboard: bp(e.globalFindClipboard, this.defaultValue.globalFindClipboard),
            addExtraSpaceOnTop: bp(e.addExtraSpaceOnTop, this.defaultValue.addExtraSpaceOnTop),
            loop: bp(e.loop, this.defaultValue.loop),
            history: gP(e.history, this.defaultValue.history, ["never", "workspace"]),
            replaceHistory: gP(e.replaceHistory, this.defaultValue.replaceHistory, ["never", "workspace"])
          };
        }
      }, Vxr = class dGn extends c2 {
        constructor() {
          super(53, "fontLigatures", dGn.OFF, {
            anyOf: [{
              type: "boolean",
              description: D(347, null)
            }, {
              type: "string",
              description: D(348, null)
            }],
            description: D(349, null),
            default: !1
          });
        }
        validate(e) {
          return typeof e > "u" ? this.defaultValue : typeof e == "string" ? e === "false" || e.length === 0 ? dGn.OFF : e === "true" ? dGn.ON : e : e ? dGn.ON : dGn.OFF;
        }
      }, Vxr.OFF = '"liga" off, "calt" off', Vxr.ON = '"liga" on, "calt" on', _nt = Vxr, Kxr = class hGn extends c2 {
        constructor() {
          super(56, "fontVariations", hGn.OFF, {
            anyOf: [{
              type: "boolean",
              description: D(350, null)
            }, {
              type: "string",
              description: D(351, null)
            }],
            description: D(352, null),
            default: !1
          });
        }
        validate(e) {
          return typeof e > "u" ? this.defaultValue : typeof e == "string" ? e === "false" ? hGn.OFF : e === "true" ? hGn.TRANSLATE : e : e ? hGn.TRANSLATE : hGn.OFF;
        }
        compute(e, n, i) {
          return e.fontInfo.fontVariationSettings;
        }
      }, Kxr.OFF = "normal", Kxr.TRANSLATE = "translate", Yxr = Kxr, beh = class extends e1t {
        constructor() {
          super(52);
        }
        compute(t, e, n) {
          return t.fontInfo;
        }
      }, yeh = class extends e1t {
        constructor() {
          super(147);
        }
        compute(t, e, n) {
          return t.inputMode === "overtype" ? e.get(84) : e.get(28);
        }
      }, Seh = class extends e1t {
        constructor() {
          super(157);
        }
        compute(t, e) {
          return typeof globalThis.EditContext == "function" && e.get(37);
        }
      }, keh = class extends W7t {
        constructor() {
          super(54, "fontSize", W3.fontSize, {
            type: "number",
            minimum: 6,
            maximum: 100,
            default: W3.fontSize,
            description: D(353, null)
          });
        }
        validate(t) {
          const e = h0e.float(t, this.defaultValue);
          return e === 0 ? W3.fontSize : h0e.clamp(e, 6, 100);
        }
        compute(t, e, n) {
          return t.fontInfo.fontSize;
        }
      }, Xai = class pGn extends c2 {
        constructor() {
          super(55, "fontWeight", W3.fontWeight, {
            anyOf: [{
              type: "number",
              minimum: pGn.MINIMUM_VALUE,
              maximum: pGn.MAXIMUM_VALUE,
              errorMessage: D(354, null)
            }, {
              type: "string",
              pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
            }, {
              enum: pGn.SUGGESTION_VALUES
            }],
            default: W3.fontWeight,
            description: D(355, null)
          });
        }
        validate(e) {
          return e === "normal" || e === "bold" ? e : String($I.clampedInt(e, W3.fontWeight, pGn.MINIMUM_VALUE, pGn.MAXIMUM_VALUE));
        }
      }, Xai.SUGGESTION_VALUES = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], Xai.MINIMUM_VALUE = 1, Xai.MAXIMUM_VALUE = 1e3, weh = Xai, Ceh = class extends c2 {
        constructor() {
          const t = {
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
            e = {
              type: "string",
              enum: ["peek", "gotoAndPeek", "goto"],
              default: t.multiple,
              enumDescriptions: [D(356, null), D(357, null), D(358, null)]
            },
            n = ["", "editor.action.referenceSearch.trigger", "editor.action.goToReferences", "editor.action.peekImplementation", "editor.action.goToImplementation", "editor.action.peekTypeDefinition", "editor.action.goToTypeDefinition", "editor.action.explainSymbol", "editor.action.peekDeclaration", "editor.action.revealDeclaration", "editor.action.peekDefinition", "editor.action.revealDefinitionAside", "editor.action.revealDefinition"];
          super(60, "gotoLocation", t, {
            "editor.gotoLocation.multiple": {
              deprecationMessage: D(359, null)
            },
            "editor.gotoLocation.multipleDefinitions": {
              description: D(360, null),
              ...e
            },
            "editor.gotoLocation.multipleTypeDefinitions": {
              description: D(361, null),
              ...e
            },
            "editor.gotoLocation.multipleDeclarations": {
              description: D(362, null),
              ...e
            },
            "editor.gotoLocation.multipleImplementations": {
              description: D(363, null),
              ...e
            },
            "editor.gotoLocation.multipleReferences": {
              description: D(364, null),
              ...e
            },
            "editor.gotoLocation.alternativeDefinitionCommand": {
              type: "string",
              default: t.alternativeDefinitionCommand,
              enum: n,
              description: D(365, null)
            },
            "editor.gotoLocation.alternativeTypeDefinitionCommand": {
              type: "string",
              default: t.alternativeTypeDefinitionCommand,
              enum: n,
              description: D(366, null)
            },
            "editor.gotoLocation.alternativeDeclarationCommand": {
              type: "string",
              default: t.alternativeDeclarationCommand,
              enum: n,
              description: D(367, null)
            },
            "editor.gotoLocation.alternativeImplementationCommand": {
              type: "string",
              default: t.alternativeImplementationCommand,
              enum: n,
              description: D(368, null)
            },
            "editor.gotoLocation.alternativeReferenceCommand": {
              type: "string",
              default: t.alternativeReferenceCommand,
              enum: n,
              description: D(369, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            multiple: gP(e.multiple, this.defaultValue.multiple, ["peek", "gotoAndPeek", "goto"]),
            multipleDefinitions: e.multipleDefinitions ?? gP(e.multipleDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleTypeDefinitions: e.multipleTypeDefinitions ?? gP(e.multipleTypeDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleDeclarations: e.multipleDeclarations ?? gP(e.multipleDeclarations, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleImplementations: e.multipleImplementations ?? gP(e.multipleImplementations, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleReferences: e.multipleReferences ?? gP(e.multipleReferences, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleTests: e.multipleTests ?? gP(e.multipleTests, "peek", ["peek", "gotoAndPeek", "goto"]),
            alternativeDefinitionCommand: uoe.string(e.alternativeDefinitionCommand, this.defaultValue.alternativeDefinitionCommand),
            alternativeTypeDefinitionCommand: uoe.string(e.alternativeTypeDefinitionCommand, this.defaultValue.alternativeTypeDefinitionCommand),
            alternativeDeclarationCommand: uoe.string(e.alternativeDeclarationCommand, this.defaultValue.alternativeDeclarationCommand),
            alternativeImplementationCommand: uoe.string(e.alternativeImplementationCommand, this.defaultValue.alternativeImplementationCommand),
            alternativeReferenceCommand: uoe.string(e.alternativeReferenceCommand, this.defaultValue.alternativeReferenceCommand),
            alternativeTestsCommand: uoe.string(e.alternativeTestsCommand, this.defaultValue.alternativeTestsCommand)
          };
        }
      }, Teh = class extends c2 {
        constructor() {
          const t = {
            enabled: !0,
            delay: 300,
            hidingDelay: 300,
            sticky: !0,
            above: !0
          };
          super(62, "hover", t, {
            "editor.hover.enabled": {
              type: "boolean",
              default: t.enabled,
              description: D(370, null)
            },
            "editor.hover.delay": {
              type: "number",
              default: t.delay,
              minimum: 0,
              maximum: 1e4,
              description: D(371, null)
            },
            "editor.hover.sticky": {
              type: "boolean",
              default: t.sticky,
              description: D(372, null)
            },
            "editor.hover.hidingDelay": {
              type: "integer",
              minimum: 0,
              default: t.hidingDelay,
              description: D(373, null)
            },
            "editor.hover.above": {
              type: "boolean",
              default: t.above,
              description: D(374, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            delay: $I.clampedInt(e.delay, this.defaultValue.delay, 0, 1e4),
            sticky: bp(e.sticky, this.defaultValue.sticky),
            hidingDelay: $I.clampedInt(e.hidingDelay, this.defaultValue.hidingDelay, 0, 6e5),
            above: bp(e.above, this.defaultValue.above)
          };
        }
      }, kYo = class zro extends e1t {
        constructor() {
          super(151);
        }
        compute(e, n, i) {
          return zro.computeLayout(n, {
            memory: e.memory,
            outerWidth: e.outerWidth,
            outerHeight: e.outerHeight,
            isDominatedByLongLines: e.isDominatedByLongLines,
            lineHeight: e.fontInfo.lineHeight,
            viewLineCount: e.viewLineCount,
            lineNumbersDigitCount: e.lineNumbersDigitCount,
            typicalHalfwidthCharacterWidth: e.fontInfo.typicalHalfwidthCharacterWidth,
            maxDigitWidth: e.fontInfo.maxDigitWidth,
            pixelRatio: e.pixelRatio,
            glyphMarginDecorationLaneCount: e.glyphMarginDecorationLaneCount
          });
        }
        static computeContainedMinimapLineCount(e) {
          const n = e.height / e.lineHeight,
            i = Math.floor(e.paddingTop / e.lineHeight);
          let r = Math.floor(e.paddingBottom / e.lineHeight);
          e.scrollBeyondLastLine && (r = Math.max(r, n - 1));
          const s = (i + e.viewLineCount + r) / (e.pixelRatio * e.height),
            o = Math.floor(e.viewLineCount / s);
          return {
            typicalViewportLineCount: n,
            extraLinesBeforeFirstLine: i,
            extraLinesBeyondLastLine: r,
            desiredRatio: s,
            minimapLineCount: o
          };
        }
        static _computeMinimapLayout(e, n) {
          const i = e.outerWidth,
            r = e.outerHeight,
            s = e.pixelRatio;
          if (!e.minimap.enabled) return {
            renderMinimap: 0,
            minimapLeft: 0,
            minimapWidth: 0,
            minimapHeightIsEditorHeight: !1,
            minimapIsSampling: !1,
            minimapScale: 1,
            minimapLineHeight: 1,
            minimapCanvasInnerWidth: 0,
            minimapCanvasInnerHeight: Math.floor(s * r),
            minimapCanvasOuterWidth: 0,
            minimapCanvasOuterHeight: r
          };
          const o = n.stableMinimapLayoutInput,
            a = o && e.outerHeight === o.outerHeight && e.lineHeight === o.lineHeight && e.typicalHalfwidthCharacterWidth === o.typicalHalfwidthCharacterWidth && e.pixelRatio === o.pixelRatio && e.scrollBeyondLastLine === o.scrollBeyondLastLine && e.paddingTop === o.paddingTop && e.paddingBottom === o.paddingBottom && e.minimap.enabled === o.minimap.enabled && e.minimap.side === o.minimap.side && e.minimap.size === o.minimap.size && e.minimap.showSlider === o.minimap.showSlider && e.minimap.renderCharacters === o.minimap.renderCharacters && e.minimap.maxColumn === o.minimap.maxColumn && e.minimap.scale === o.minimap.scale && e.verticalScrollbarWidth === o.verticalScrollbarWidth && e.isViewportWrapping === o.isViewportWrapping,
            l = e.lineHeight,
            c = e.typicalHalfwidthCharacterWidth,
            u = e.scrollBeyondLastLine,
            d = e.minimap.renderCharacters;
          let h = s >= 2 ? Math.round(e.minimap.scale * 2) : e.minimap.scale;
          const p = e.minimap.maxColumn,
            f = e.minimap.size,
            g = e.minimap.side,
            _ = e.verticalScrollbarWidth,
            b = e.viewLineCount,
            y = e.remainingWidth,
            S = e.isViewportWrapping,
            k = d ? 2 : 3;
          let w = Math.floor(s * r);
          const T = w / s;
          let I = !1,
            A = !1,
            P = k * h,
            M = h / s,
            N = 1;
          if (f === "fill" || f === "fit") {
            const {
              typicalViewportLineCount: z,
              extraLinesBeforeFirstLine: K,
              extraLinesBeyondLastLine: G,
              desiredRatio: Y,
              minimapLineCount: Q
            } = zro.computeContainedMinimapLineCount({
              viewLineCount: b,
              scrollBeyondLastLine: u,
              paddingTop: e.paddingTop,
              paddingBottom: e.paddingBottom,
              height: r,
              lineHeight: l,
              pixelRatio: s
            });
            if (b / Q > 1) I = !0, A = !0, h = 1, P = 1, M = h / s;else {
              let ee = !1,
                te = h + 1;
              if (f === "fit") {
                const ie = Math.ceil((K + b + G) * P);
                S && a && y <= n.stableFitRemainingWidth ? (ee = !0, te = n.stableFitMaxMinimapScale) : ee = ie > w;
              }
              if (f === "fill" || ee) {
                I = !0;
                const ie = h;
                P = Math.min(l * s, Math.max(1, Math.floor(1 / Y))), S && a && y <= n.stableFitRemainingWidth && (te = n.stableFitMaxMinimapScale), h = Math.min(te, Math.max(1, Math.floor(P / k))), h > ie && (N = Math.min(2, h / ie)), M = h / s / N, w = Math.ceil(Math.max(z, K + b + G) * P), S ? (n.stableMinimapLayoutInput = e, n.stableFitRemainingWidth = y, n.stableFitMaxMinimapScale = h) : (n.stableMinimapLayoutInput = null, n.stableFitRemainingWidth = 0);
              }
            }
          }
          const O = Math.floor(p * M),
            U = Math.min(O, Math.max(0, Math.floor((y - _ - 2) * M / (c + M))) + k6e);
          let j = Math.floor(s * U);
          const $ = j / s;
          j = Math.floor(j * N);
          const H = d ? 1 : 2,
            W = g === "left" ? 0 : i - U - _;
          return {
            renderMinimap: H,
            minimapLeft: W,
            minimapWidth: U,
            minimapHeightIsEditorHeight: I,
            minimapIsSampling: A,
            minimapScale: h,
            minimapLineHeight: P,
            minimapCanvasInnerWidth: j,
            minimapCanvasInnerHeight: w,
            minimapCanvasOuterWidth: $,
            minimapCanvasOuterHeight: T
          };
        }
        static computeLayout(e, n) {
          const i = n.outerWidth | 0,
            r = n.outerHeight | 0,
            s = n.lineHeight | 0,
            o = n.lineNumbersDigitCount | 0,
            a = n.typicalHalfwidthCharacterWidth,
            l = n.maxDigitWidth,
            c = n.pixelRatio,
            u = n.viewLineCount,
            d = e.get(142),
            h = d === "inherit" ? e.get(141) : d,
            p = h === "inherit" ? e.get(137) : h,
            f = e.get(140),
            g = n.isDominatedByLongLines,
            _ = e.get(59),
            b = e.get(69).renderType !== 0,
            y = e.get(70),
            S = e.get(110),
            k = e.get(88),
            w = e.get(74),
            T = e.get(108),
            I = T.verticalScrollbarSize,
            A = T.verticalHasArrows,
            P = T.arrowSize,
            M = T.horizontalScrollbarSize,
            N = e.get(45),
            O = e.get(115) !== "never";
          let U = e.get(67);
          N && O && (U += 16);
          let j = 0;
          if (b) {
            const se = Math.max(o, y);
            j = Math.round(se * l);
          }
          let $ = 0;
          _ && ($ = s * n.glyphMarginDecorationLaneCount);
          let H = 0,
            W = H + $,
            z = W + j,
            K = z + U;
          const G = i - $ - j - U;
          let Y = !1,
            Q = !1,
            X = -1;
          h === "inherit" && g ? (Y = !0, Q = !0) : p === "on" || p === "bounded" ? Q = !0 : p === "wordWrapColumn" && (X = f);
          const ee = zro._computeMinimapLayout({
            outerWidth: i,
            outerHeight: r,
            lineHeight: s,
            typicalHalfwidthCharacterWidth: a,
            pixelRatio: c,
            scrollBeyondLastLine: S,
            paddingTop: k.top,
            paddingBottom: k.bottom,
            minimap: w,
            verticalScrollbarWidth: I,
            viewLineCount: u,
            remainingWidth: G,
            isViewportWrapping: Q
          }, n.memory || new SYo());
          ee.renderMinimap !== 0 && ee.minimapLeft === 0 && (H += ee.minimapWidth, W += ee.minimapWidth, z += ee.minimapWidth, K += ee.minimapWidth);
          const te = G - ee.minimapWidth,
            ie = Math.max(1, Math.floor((te - I - 2) / a)),
            re = A ? P : 0;
          return Q && (X = Math.max(1, ie), p === "bounded" && (X = Math.min(X, f))), {
            width: i,
            height: r,
            glyphMarginLeft: H,
            glyphMarginWidth: $,
            glyphMarginDecorationLaneCount: n.glyphMarginDecorationLaneCount,
            lineNumbersLeft: W,
            lineNumbersWidth: j,
            decorationsLeft: z,
            decorationsWidth: U,
            contentLeft: K,
            contentWidth: te,
            minimap: ee,
            viewportColumn: ie,
            isWordWrapMinified: Y,
            isViewportWrapping: Q,
            wrappingColumn: X,
            verticalScrollbarWidth: I,
            horizontalScrollbarHeight: M,
            overviewRuler: {
              top: re,
              width: I,
              height: r - 2 * re,
              right: 0
            }
          };
        }
      }, Eeh = class extends c2 {
        constructor() {
          super(144, "wrappingStrategy", "simple", {
            "editor.wrappingStrategy": {
              enumDescriptions: [D(375, null), D(376, null)],
              type: "string",
              enum: ["simple", "advanced"],
              default: "simple",
              description: D(377, null)
            }
          });
        }
        validate(t) {
          return gP(t, "simple", ["simple", "advanced"]);
        }
        compute(t, e, n) {
          return e.get(2) === 2 ? "advanced" : n;
        }
      }, v_n = (t => (t.Off = "off", t.OnCode = "onCode", t.On = "on", t))(v_n || {}), Ieh = class extends c2 {
        constructor() {
          const t = {
            enabled: "off"
          };
          super(66, "lightbulb", t, {
            "editor.lightbulb.enabled": {
              type: "string",
              enum: ["off", "onCode", "on"],
              default: t.enabled,
              enumDescriptions: [D(378, null), D(379, null), D(380, null)],
              description: D(381, null)
            }
          });
        }
        validate(t) {
          return !t || typeof t != "object" ? this.defaultValue : {
            enabled: gP(t.enabled, this.defaultValue.enabled, ["off", "onCode", "on"])
          };
        }
      }, xeh = class extends c2 {
        constructor() {
          const t = {
            enabled: !0,
            maxLineCount: 5,
            defaultModel: "outlineModel",
            scrollWithEditor: !0
          };
          super(120, "stickyScroll", t, {
            "editor.stickyScroll.enabled": {
              type: "boolean",
              default: t.enabled,
              description: D(382, null)
            },
            "editor.stickyScroll.maxLineCount": {
              type: "number",
              default: t.maxLineCount,
              minimum: 1,
              maximum: 20,
              description: D(383, null)
            },
            "editor.stickyScroll.defaultModel": {
              type: "string",
              enum: ["outlineModel", "foldingProviderModel", "indentationModel"],
              default: t.defaultModel,
              description: D(384, null)
            },
            "editor.stickyScroll.scrollWithEditor": {
              type: "boolean",
              default: t.scrollWithEditor,
              description: D(385, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            maxLineCount: $I.clampedInt(e.maxLineCount, this.defaultValue.maxLineCount, 1, 20),
            defaultModel: gP(e.defaultModel, this.defaultValue.defaultModel, ["outlineModel", "foldingProviderModel", "indentationModel"]),
            scrollWithEditor: bp(e.scrollWithEditor, this.defaultValue.scrollWithEditor)
          };
        }
      }, Aeh = class extends c2 {
        constructor() {
          const t = {
            enabled: "on",
            fontSize: 0,
            fontFamily: "",
            padding: !1,
            maximumLength: 43
          };
          super(146, "inlayHints", t, {
            "editor.inlayHints.enabled": {
              type: "string",
              default: t.enabled,
              description: D(386, null),
              enum: ["on", "onUnlessPressed", "offUnlessPressed", "off"],
              markdownEnumDescriptions: [D(387, null), D(388, null, vr ? "Ctrl+Option" : "Ctrl+Alt"), D(389, null, vr ? "Ctrl+Option" : "Ctrl+Alt"), D(390, null)]
            },
            "editor.inlayHints.fontSize": {
              type: "number",
              default: t.fontSize,
              markdownDescription: D(391, null, "`#editor.fontSize#`", "`5`")
            },
            "editor.inlayHints.fontFamily": {
              type: "string",
              default: t.fontFamily,
              markdownDescription: D(392, null, "`#editor.fontFamily#`")
            },
            "editor.inlayHints.padding": {
              type: "boolean",
              default: t.padding,
              description: D(393, null)
            },
            "editor.inlayHints.maximumLength": {
              type: "number",
              default: t.maximumLength,
              markdownDescription: D(394, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return typeof e.enabled == "boolean" && (e.enabled = e.enabled ? "on" : "off"), {
            enabled: gP(e.enabled, this.defaultValue.enabled, ["on", "off", "offUnlessPressed", "onUnlessPressed"]),
            fontSize: $I.clampedInt(e.fontSize, this.defaultValue.fontSize, 0, 100),
            fontFamily: uoe.string(e.fontFamily, this.defaultValue.fontFamily),
            padding: bp(e.padding, this.defaultValue.padding),
            maximumLength: $I.clampedInt(e.maximumLength, this.defaultValue.maximumLength, 0, Number.MAX_SAFE_INTEGER)
          };
        }
      }, Reh = class extends c2 {
        constructor() {
          super(67, "lineDecorationsWidth", 10);
        }
        validate(t) {
          return typeof t == "string" && /^\d+(\.\d+)?ch$/.test(t) ? -parseFloat(t.substring(0, t.length - 2)) : $I.clampedInt(t, this.defaultValue, 0, 1e3);
        }
        compute(t, e, n) {
          return n < 0 ? $I.clampedInt(-n * t.fontInfo.typicalHalfwidthCharacterWidth, this.defaultValue, 0, 1e3) : n;
        }
      }, Peh = class extends h0e {
        constructor() {
          super(68, "lineHeight", W3.lineHeight, t => h0e.clamp(t, 0, 150), {
            markdownDescription: D(395, null)
          });
        }
        compute(t, e, n) {
          return t.fontInfo.lineHeight;
        }
      }