I(), br(), bu(), qn(), A5(), aN(), gwi(), gMe(), ut(), OW(), qCe = 8, eVc = class {
        constructor(e) {
          this._values = e;
        }
        hasChanged(e) {
          return this._values[e];
        }
      }, jos = class {
        constructor() {
          this.stableMinimapLayoutInput = null, this.stableFitMaxMinimapScale = 0, this.stableFitRemainingWidth = 0;
        }
      }, RE = class {
        constructor(e, t, n, i) {
          this.id = e, this.name = t, this.defaultValue = n, this.schema = i;
        }
        applyUpdate(e, t) {
          return fwi(e, t);
        }
        compute(e, t, n) {
          return n;
        }
      }, tyn = class {
        constructor(e, t) {
          this.newValue = e, this.didChange = t;
        }
      }, RYe = class {
        constructor(e) {
          this.schema = void 0, this.id = e, this.name = "_never_", this.defaultValue = void 0;
        }
        applyUpdate(e, t) {
          return fwi(e, t);
        }
        validate(e) {
          return this.defaultValue;
        }
      }, dft = class {
        constructor(e, t, n, i) {
          this.id = e, this.name = t, this.defaultValue = n, this.schema = i;
        }
        applyUpdate(e, t) {
          return fwi(e, t);
        }
        validate(e) {
          return typeof e > "u" ? this.defaultValue : e;
        }
        compute(e, t, n) {
          return n;
        }
      }, I_ = class extends dft {
        constructor(e, t, n, i = void 0) {
          typeof i < "u" && (i.type = "boolean", i.default = n), super(e, t, n, i);
        }
        validate(e) {
          return Ld(e, this.defaultValue);
        }
      }, D0 = class NKm extends dft {
        static clampedInt(t, n, i, r) {
          return uft(t, n, i, r);
        }
        constructor(t, n, i, r, s, o = void 0) {
          typeof o < "u" && (o.type = "integer", o.default = i, o.minimum = r, o.maximum = s), super(t, n, i, o), this.minimum = r, this.maximum = s;
        }
        validate(t) {
          return NKm.clampedInt(t, this.defaultValue, this.minimum, this.maximum);
        }
      }, bue = class OKm extends dft {
        static clamp(t, n, i) {
          return t < n ? n : t > i ? i : t;
        }
        static float(t, n) {
          if (typeof t == "number") return t;
          if (typeof t > "u") return n;
          const i = parseFloat(t);
          return isNaN(i) ? n : i;
        }
        constructor(t, n, i, r, s) {
          typeof s < "u" && (s.type = "number", s.default = i), super(t, n, i, s), this.validationFn = r;
        }
        validate(t) {
          return this.validationFn(OKm.float(t, this.defaultValue));
        }
      }, IY = class FKm extends dft {
        static string(t, n) {
          return typeof t != "string" ? n : t;
        }
        constructor(t, n, i, r = void 0) {
          typeof r < "u" && (r.type = "string", r.default = i), super(t, n, i, r);
        }
        validate(t) {
          return FKm.string(t, this.defaultValue);
        }
      }, EI = class extends dft {
        constructor(e, t, n, i, r = void 0) {
          typeof r < "u" && (r.type = "string", r.enum = i, r.default = n), super(e, t, n, r), this._allowedValues = i;
        }
        validate(e) {
          return TI(e, this.defaultValue, this._allowedValues);
        }
      }, bBt = class extends RE {
        constructor(e, t, n, i, r, s, o = void 0) {
          typeof o < "u" && (o.type = "string", o.enum = r, o.default = i), super(e, t, n, o), this._allowedValues = r, this._convert = s;
        }
        validate(e) {
          return typeof e != "string" ? this.defaultValue : this._allowedValues.indexOf(e) === -1 ? this.defaultValue : this._convert(e);
        }
      }, tVc = class extends RE {
        constructor() {
          super(2, "accessibilitySupport", 0, {
            type: "string",
            enum: ["auto", "on", "off"],
            enumDescriptions: [k(322, null), k(323, null), k(324, null)],
            default: "auto",
            tags: ["accessibility"],
            description: k(325, null)
          });
        }
        validate(e) {
          switch (e) {
            case "auto":
              return 0;
            case "off":
              return 1;
            case "on":
              return 2;
          }
          return this.defaultValue;
        }
        compute(e, t, n) {
          return n === 0 ? e.accessibilitySupport : n;
        }
      }, nVc = class extends RE {
        constructor() {
          const e = {
            insertSpace: !0,
            ignoreEmptyLines: !0
          };
          super(23, "comments", e, {
            "editor.comments.insertSpace": {
              type: "boolean",
              default: e.insertSpace,
              description: k(326, null)
            },
            "editor.comments.ignoreEmptyLines": {
              type: "boolean",
              default: e.ignoreEmptyLines,
              description: k(327, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            insertSpace: Ld(t.insertSpace, this.defaultValue.insertSpace),
            ignoreEmptyLines: Ld(t.ignoreEmptyLines, this.defaultValue.ignoreEmptyLines)
          };
        }
      }, x6 = (e => (e[e.Line = 1] = "Line", e[e.Block = 2] = "Block", e[e.Underline = 3] = "Underline", e[e.LineThin = 4] = "LineThin", e[e.BlockOutline = 5] = "BlockOutline", e[e.UnderlineThin = 6] = "UnderlineThin", e))(x6 || {}), iVc = class extends RYe {
        constructor() {
          super(148);
        }
        compute(e, t, n) {
          const i = ["monaco-editor"];
          return t.get(41) && i.push(t.get(41)), e.extraEditorClassName && i.push(e.extraEditorClassName), t.get(75) === "default" ? i.push("mouse-default") : t.get(75) === "copy" && i.push("mouse-copy"), t.get(116) && i.push("showUnused"), t.get(145) && i.push("showDeprecated"), i.join(" ");
        }
      }, rVc = class extends I_ {
        constructor() {
          super(38, "emptySelectionClipboard", !0, {
            description: k(328, null)
          });
        }
        compute(e, t, n) {
          return n && e.emptySelectionClipboard;
        }
      }, sVc = class extends RE {
        constructor() {
          const e = {
            cursorMoveOnType: !0,
            seedSearchStringFromSelection: "always",
            autoFindInSelection: "never",
            globalFindClipboard: !1,
            addExtraSpaceOnTop: !0,
            loop: !0,
            history: "workspace",
            replaceHistory: "workspace"
          };
          super(43, "find", e, {
            "editor.find.cursorMoveOnType": {
              type: "boolean",
              default: e.cursorMoveOnType,
              description: k(329, null)
            },
            "editor.find.seedSearchStringFromSelection": {
              type: "string",
              enum: ["never", "always", "selection"],
              default: e.seedSearchStringFromSelection,
              enumDescriptions: [k(330, null), k(331, null), k(332, null)],
              description: k(333, null)
            },
            "editor.find.autoFindInSelection": {
              type: "string",
              enum: ["never", "always", "multiline"],
              default: e.autoFindInSelection,
              enumDescriptions: [k(334, null), k(335, null), k(336, null)],
              description: k(337, null)
            },
            "editor.find.globalFindClipboard": {
              type: "boolean",
              default: e.globalFindClipboard,
              description: k(338, null),
              included: Di
            },
            "editor.find.addExtraSpaceOnTop": {
              type: "boolean",
              default: e.addExtraSpaceOnTop,
              description: k(339, null)
            },
            "editor.find.loop": {
              type: "boolean",
              default: e.loop,
              description: k(340, null)
            },
            "editor.find.history": {
              type: "string",
              enum: ["never", "workspace"],
              default: "workspace",
              enumDescriptions: [k(341, null), k(342, null)],
              description: k(343, null)
            },
            "editor.find.replaceHistory": {
              type: "string",
              enum: ["never", "workspace"],
              default: "workspace",
              enumDescriptions: [k(344, null), k(345, null)],
              description: k(346, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            cursorMoveOnType: Ld(t.cursorMoveOnType, this.defaultValue.cursorMoveOnType),
            seedSearchStringFromSelection: typeof e.seedSearchStringFromSelection == "boolean" ? e.seedSearchStringFromSelection ? "always" : "never" : TI(t.seedSearchStringFromSelection, this.defaultValue.seedSearchStringFromSelection, ["never", "always", "selection"]),
            autoFindInSelection: typeof e.autoFindInSelection == "boolean" ? e.autoFindInSelection ? "always" : "never" : TI(t.autoFindInSelection, this.defaultValue.autoFindInSelection, ["never", "always", "multiline"]),
            globalFindClipboard: Ld(t.globalFindClipboard, this.defaultValue.globalFindClipboard),
            addExtraSpaceOnTop: Ld(t.addExtraSpaceOnTop, this.defaultValue.addExtraSpaceOnTop),
            loop: Ld(t.loop, this.defaultValue.loop),
            history: TI(t.history, this.defaultValue.history, ["never", "workspace"]),
            replaceHistory: TI(t.replaceHistory, this.defaultValue.replaceHistory, ["never", "workspace"])
          };
        }
      }, _wi = class Ran extends RE {
        constructor() {
          super(53, "fontLigatures", Ran.OFF, {
            anyOf: [{
              type: "boolean",
              description: k(347, null)
            }, {
              type: "string",
              description: k(348, null)
            }],
            description: k(349, null),
            default: !1
          });
        }
        validate(t) {
          return typeof t > "u" ? this.defaultValue : typeof t == "string" ? t === "false" || t.length === 0 ? Ran.OFF : t === "true" ? Ran.ON : t : t ? Ran.ON : Ran.OFF;
        }
      }, _wi.OFF = '"liga" off, "calt" off', _wi.ON = '"liga" on, "calt" on', H9e = _wi, bwi = class Man extends RE {
        constructor() {
          super(56, "fontVariations", Man.OFF, {
            anyOf: [{
              type: "boolean",
              description: k(350, null)
            }, {
              type: "string",
              description: k(351, null)
            }],
            description: k(352, null),
            default: !1
          });
        }
        validate(t) {
          return typeof t > "u" ? this.defaultValue : typeof t == "string" ? t === "false" ? Man.OFF : t === "true" ? Man.TRANSLATE : t : t ? Man.TRANSLATE : Man.OFF;
        }
        compute(t, n, i) {
          return t.fontInfo.fontVariationSettings;
        }
      }, bwi.OFF = "normal", bwi.TRANSLATE = "translate", ywi = bwi, oVc = class extends RYe {
        constructor() {
          super(52);
        }
        compute(e, t, n) {
          return e.fontInfo;
        }
      }, aVc = class extends RYe {
        constructor() {
          super(147);
        }
        compute(e, t, n) {
          return e.inputMode === "overtype" ? t.get(84) : t.get(28);
        }
      }, cVc = class extends RYe {
        constructor() {
          super(157);
        }
        compute(e, t) {
          return typeof globalThis.EditContext == "function" && t.get(37);
        }
      }, lVc = class extends dft {
        constructor() {
          super(54, "fontSize", _A.fontSize, {
            type: "number",
            minimum: 6,
            maximum: 100,
            default: _A.fontSize,
            description: k(353, null)
          });
        }
        validate(e) {
          const t = bue.float(e, this.defaultValue);
          return t === 0 ? _A.fontSize : bue.clamp(t, 6, 100);
        }
        compute(e, t, n) {
          return e.fontInfo.fontSize;
        }
      }, nyn = class Dan extends RE {
        constructor() {
          super(55, "fontWeight", _A.fontWeight, {
            anyOf: [{
              type: "number",
              minimum: Dan.MINIMUM_VALUE,
              maximum: Dan.MAXIMUM_VALUE,
              errorMessage: k(354, null)
            }, {
              type: "string",
              pattern: "^(normal|bold|1000|[1-9][0-9]{0,2})$"
            }, {
              enum: Dan.SUGGESTION_VALUES
            }],
            default: _A.fontWeight,
            description: k(355, null)
          });
        }
        validate(t) {
          return t === "normal" || t === "bold" ? t : String(D0.clampedInt(t, _A.fontWeight, Dan.MINIMUM_VALUE, Dan.MAXIMUM_VALUE));
        }
      }, nyn.SUGGESTION_VALUES = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], nyn.MINIMUM_VALUE = 1, nyn.MAXIMUM_VALUE = 1e3, uVc = nyn, dVc = class extends RE {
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
            t = {
              type: "string",
              enum: ["peek", "gotoAndPeek", "goto"],
              default: e.multiple,
              enumDescriptions: [k(356, null), k(357, null), k(358, null)]
            },
            n = ["", "editor.action.referenceSearch.trigger", "editor.action.goToReferences", "editor.action.peekImplementation", "editor.action.goToImplementation", "editor.action.peekTypeDefinition", "editor.action.goToTypeDefinition", "editor.action.explainSymbol", "editor.action.peekDeclaration", "editor.action.revealDeclaration", "editor.action.peekDefinition", "editor.action.revealDefinitionAside", "editor.action.revealDefinition"];
          super(60, "gotoLocation", e, {
            "editor.gotoLocation.multiple": {
              deprecationMessage: k(359, null)
            },
            "editor.gotoLocation.multipleDefinitions": {
              description: k(360, null),
              ...t
            },
            "editor.gotoLocation.multipleTypeDefinitions": {
              description: k(361, null),
              ...t
            },
            "editor.gotoLocation.multipleDeclarations": {
              description: k(362, null),
              ...t
            },
            "editor.gotoLocation.multipleImplementations": {
              description: k(363, null),
              ...t
            },
            "editor.gotoLocation.multipleReferences": {
              description: k(364, null),
              ...t
            },
            "editor.gotoLocation.alternativeDefinitionCommand": {
              type: "string",
              default: e.alternativeDefinitionCommand,
              enum: n,
              description: k(365, null)
            },
            "editor.gotoLocation.alternativeTypeDefinitionCommand": {
              type: "string",
              default: e.alternativeTypeDefinitionCommand,
              enum: n,
              description: k(366, null)
            },
            "editor.gotoLocation.alternativeDeclarationCommand": {
              type: "string",
              default: e.alternativeDeclarationCommand,
              enum: n,
              description: k(367, null)
            },
            "editor.gotoLocation.alternativeImplementationCommand": {
              type: "string",
              default: e.alternativeImplementationCommand,
              enum: n,
              description: k(368, null)
            },
            "editor.gotoLocation.alternativeReferenceCommand": {
              type: "string",
              default: e.alternativeReferenceCommand,
              enum: n,
              description: k(369, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            multiple: TI(t.multiple, this.defaultValue.multiple, ["peek", "gotoAndPeek", "goto"]),
            multipleDefinitions: t.multipleDefinitions ?? TI(t.multipleDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleTypeDefinitions: t.multipleTypeDefinitions ?? TI(t.multipleTypeDefinitions, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleDeclarations: t.multipleDeclarations ?? TI(t.multipleDeclarations, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleImplementations: t.multipleImplementations ?? TI(t.multipleImplementations, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleReferences: t.multipleReferences ?? TI(t.multipleReferences, "peek", ["peek", "gotoAndPeek", "goto"]),
            multipleTests: t.multipleTests ?? TI(t.multipleTests, "peek", ["peek", "gotoAndPeek", "goto"]),
            alternativeDefinitionCommand: IY.string(t.alternativeDefinitionCommand, this.defaultValue.alternativeDefinitionCommand),
            alternativeTypeDefinitionCommand: IY.string(t.alternativeTypeDefinitionCommand, this.defaultValue.alternativeTypeDefinitionCommand),
            alternativeDeclarationCommand: IY.string(t.alternativeDeclarationCommand, this.defaultValue.alternativeDeclarationCommand),
            alternativeImplementationCommand: IY.string(t.alternativeImplementationCommand, this.defaultValue.alternativeImplementationCommand),
            alternativeReferenceCommand: IY.string(t.alternativeReferenceCommand, this.defaultValue.alternativeReferenceCommand),
            alternativeTestsCommand: IY.string(t.alternativeTestsCommand, this.defaultValue.alternativeTestsCommand)
          };
        }
      }, hVc = class extends RE {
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
              description: k(370, null)
            },
            "editor.hover.delay": {
              type: "number",
              default: e.delay,
              minimum: 0,
              maximum: 1e4,
              description: k(371, null)
            },
            "editor.hover.sticky": {
              type: "boolean",
              default: e.sticky,
              description: k(372, null)
            },
            "editor.hover.hidingDelay": {
              type: "integer",
              minimum: 0,
              default: e.hidingDelay,
              description: k(373, null)
            },
            "editor.hover.above": {
              type: "boolean",
              default: e.above,
              description: k(374, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            delay: D0.clampedInt(t.delay, this.defaultValue.delay, 0, 1e4),
            sticky: Ld(t.sticky, this.defaultValue.sticky),
            hidingDelay: D0.clampedInt(t.hidingDelay, this.defaultValue.hidingDelay, 0, 6e5),
            above: Ld(t.above, this.defaultValue.above)
          };
        }
      }, Vos = class tPr extends RYe {
        constructor() {
          super(151);
        }
        compute(t, n, i) {
          return tPr.computeLayout(n, {
            memory: t.memory,
            outerWidth: t.outerWidth,
            outerHeight: t.outerHeight,
            isDominatedByLongLines: t.isDominatedByLongLines,
            lineHeight: t.fontInfo.lineHeight,
            viewLineCount: t.viewLineCount,
            lineNumbersDigitCount: t.lineNumbersDigitCount,
            typicalHalfwidthCharacterWidth: t.fontInfo.typicalHalfwidthCharacterWidth,
            maxDigitWidth: t.fontInfo.maxDigitWidth,
            pixelRatio: t.pixelRatio,
            glyphMarginDecorationLaneCount: t.glyphMarginDecorationLaneCount
          });
        }
        static computeContainedMinimapLineCount(t) {
          const n = t.height / t.lineHeight,
            i = Math.floor(t.paddingTop / t.lineHeight);
          let r = Math.floor(t.paddingBottom / t.lineHeight);
          t.scrollBeyondLastLine && (r = Math.max(r, n - 1));
          const s = (i + t.viewLineCount + r) / (t.pixelRatio * t.height),
            o = Math.floor(t.viewLineCount / s);
          return {
            typicalViewportLineCount: n,
            extraLinesBeforeFirstLine: i,
            extraLinesBeyondLastLine: r,
            desiredRatio: s,
            minimapLineCount: o
          };
        }
        static _computeMinimapLayout(t, n) {
          const i = t.outerWidth,
            r = t.outerHeight,
            s = t.pixelRatio;
          if (!t.minimap.enabled) return {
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
            a = o && t.outerHeight === o.outerHeight && t.lineHeight === o.lineHeight && t.typicalHalfwidthCharacterWidth === o.typicalHalfwidthCharacterWidth && t.pixelRatio === o.pixelRatio && t.scrollBeyondLastLine === o.scrollBeyondLastLine && t.paddingTop === o.paddingTop && t.paddingBottom === o.paddingBottom && t.minimap.enabled === o.minimap.enabled && t.minimap.side === o.minimap.side && t.minimap.size === o.minimap.size && t.minimap.showSlider === o.minimap.showSlider && t.minimap.renderCharacters === o.minimap.renderCharacters && t.minimap.maxColumn === o.minimap.maxColumn && t.minimap.scale === o.minimap.scale && t.verticalScrollbarWidth === o.verticalScrollbarWidth && t.isViewportWrapping === o.isViewportWrapping,
            c = t.lineHeight,
            l = t.typicalHalfwidthCharacterWidth,
            u = t.scrollBeyondLastLine,
            h = t.minimap.renderCharacters;
          let p = s >= 2 ? Math.round(t.minimap.scale * 2) : t.minimap.scale;
          const g = t.minimap.maxColumn,
            f = t.minimap.size,
            v = t.minimap.side,
            b = t.verticalScrollbarWidth,
            y = t.viewLineCount,
            w = t.remainingWidth,
            E = t.isViewportWrapping,
            x = h ? 2 : 3;
          let A = Math.floor(s * r);
          const M = A / s;
          let D = !1,
            L = !1,
            O = x * p,
            F = p / s,
            H = 1;
          if (f === "fill" || f === "fit") {
            const {
              typicalViewportLineCount: Z,
              extraLinesBeforeFirstLine: X,
              extraLinesBeyondLastLine: K,
              desiredRatio: Q,
              minimapLineCount: te
            } = tPr.computeContainedMinimapLineCount({
              viewLineCount: y,
              scrollBeyondLastLine: u,
              paddingTop: t.paddingTop,
              paddingBottom: t.paddingBottom,
              height: r,
              lineHeight: c,
              pixelRatio: s
            });
            if (y / te > 1) D = !0, L = !0, p = 1, O = 1, F = p / s;else {
              let ne = !1,
                oe = p + 1;
              if (f === "fit") {
                const ce = Math.ceil((X + y + K) * O);
                E && a && w <= n.stableFitRemainingWidth ? (ne = !0, oe = n.stableFitMaxMinimapScale) : ne = ce > A;
              }
              if (f === "fill" || ne) {
                D = !0;
                const ce = p;
                O = Math.min(c * s, Math.max(1, Math.floor(1 / Q))), E && a && w <= n.stableFitRemainingWidth && (oe = n.stableFitMaxMinimapScale), p = Math.min(oe, Math.max(1, Math.floor(O / x))), p > ce && (H = Math.min(2, p / ce)), F = p / s / H, A = Math.ceil(Math.max(Z, X + y + K) * O), E ? (n.stableMinimapLayoutInput = t, n.stableFitRemainingWidth = w, n.stableFitMaxMinimapScale = p) : (n.stableMinimapLayoutInput = null, n.stableFitRemainingWidth = 0);
              }
            }
          }
          const B = Math.floor(g * F),
            G = Math.min(B, Math.max(0, Math.floor((w - b - 2) * F / (l + F))) + qCe);
          let j = Math.floor(s * G);
          const q = j / s;
          j = Math.floor(j * H);
          const z = h ? 1 : 2,
            Y = v === "left" ? 0 : i - G - b;
          return {
            renderMinimap: z,
            minimapLeft: Y,
            minimapWidth: G,
            minimapHeightIsEditorHeight: D,
            minimapIsSampling: L,
            minimapScale: p,
            minimapLineHeight: O,
            minimapCanvasInnerWidth: j,
            minimapCanvasInnerHeight: A,
            minimapCanvasOuterWidth: q,
            minimapCanvasOuterHeight: M
          };
        }
        static computeLayout(t, n) {
          const i = n.outerWidth | 0,
            r = n.outerHeight | 0,
            s = n.lineHeight | 0,
            o = n.lineNumbersDigitCount | 0,
            a = n.typicalHalfwidthCharacterWidth,
            c = n.maxDigitWidth,
            l = n.pixelRatio,
            u = n.viewLineCount,
            h = t.get(142),
            p = h === "inherit" ? t.get(141) : h,
            g = p === "inherit" ? t.get(137) : p,
            f = t.get(140),
            v = n.isDominatedByLongLines,
            b = t.get(59),
            y = t.get(69).renderType !== 0,
            w = t.get(70),
            E = t.get(110),
            x = t.get(88),
            A = t.get(74),
            M = t.get(108),
            D = M.verticalScrollbarSize,
            L = M.verticalHasArrows,
            O = M.arrowSize,
            F = M.horizontalScrollbarSize,
            H = t.get(45),
            B = t.get(115) !== "never";
          let G = t.get(67);
          H && B && (G += 16);
          let j = 0;
          if (y) {
            const ue = Math.max(o, w);
            j = Math.round(ue * c);
          }
          let q = 0;
          b && (q = s * n.glyphMarginDecorationLaneCount);
          let z = 0,
            Y = z + q,
            Z = Y + j,
            X = Z + G;
          const K = i - q - j - G;
          let Q = !1,
            te = !1,
            ee = -1;
          p === "inherit" && v ? (Q = !0, te = !0) : g === "on" || g === "bounded" ? te = !0 : g === "wordWrapColumn" && (ee = f);
          const ne = tPr._computeMinimapLayout({
            outerWidth: i,
            outerHeight: r,
            lineHeight: s,
            typicalHalfwidthCharacterWidth: a,
            pixelRatio: l,
            scrollBeyondLastLine: E,
            paddingTop: x.top,
            paddingBottom: x.bottom,
            minimap: A,
            verticalScrollbarWidth: D,
            viewLineCount: u,
            remainingWidth: K,
            isViewportWrapping: te
          }, n.memory || new jos());
          ne.renderMinimap !== 0 && ne.minimapLeft === 0 && (z += ne.minimapWidth, Y += ne.minimapWidth, Z += ne.minimapWidth, X += ne.minimapWidth);
          const oe = K - ne.minimapWidth,
            ce = Math.max(1, Math.floor((oe - D - 2) / a)),
            le = L ? O : 0;
          return te && (ee = Math.max(1, ce), g === "bounded" && (ee = Math.min(ee, f))), {
            width: i,
            height: r,
            glyphMarginLeft: z,
            glyphMarginWidth: q,
            glyphMarginDecorationLaneCount: n.glyphMarginDecorationLaneCount,
            lineNumbersLeft: Y,
            lineNumbersWidth: j,
            decorationsLeft: Z,
            decorationsWidth: G,
            contentLeft: X,
            contentWidth: oe,
            minimap: ne,
            viewportColumn: ce,
            isWordWrapMinified: Q,
            isViewportWrapping: te,
            wrappingColumn: ee,
            verticalScrollbarWidth: D,
            horizontalScrollbarHeight: F,
            overviewRuler: {
              top: le,
              width: D,
              height: r - 2 * le,
              right: 0
            }
          };
        }
      }, pVc = class extends RE {
        constructor() {
          super(144, "wrappingStrategy", "simple", {
            "editor.wrappingStrategy": {
              enumDescriptions: [k(375, null), k(376, null)],
              type: "string",
              enum: ["simple", "advanced"],
              default: "simple",
              description: k(377, null)
            }
          });
        }
        validate(e) {
          return TI(e, "simple", ["simple", "advanced"]);
        }
        compute(e, t, n) {
          return t.get(2) === 2 ? "advanced" : n;
        }
      }, yBt = (e => (e.Off = "off", e.OnCode = "onCode", e.On = "on", e))(yBt || {}), mVc = class extends RE {
        constructor() {
          const e = {
            enabled: "off"
          };
          super(66, "lightbulb", e, {
            "editor.lightbulb.enabled": {
              type: "string",
              enum: ["off", "onCode", "on"],
              default: e.enabled,
              enumDescriptions: [k(378, null), k(379, null), k(380, null)],
              description: k(381, null)
            }
          });
        }
        validate(e) {
          return !e || typeof e != "object" ? this.defaultValue : {
            enabled: TI(e.enabled, this.defaultValue.enabled, ["off", "onCode", "on"])
          };
        }
      }, gVc = class extends RE {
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
              description: k(382, null)
            },
            "editor.stickyScroll.maxLineCount": {
              type: "number",
              default: e.maxLineCount,
              minimum: 1,
              maximum: 20,
              description: k(383, null)
            },
            "editor.stickyScroll.defaultModel": {
              type: "string",
              enum: ["outlineModel", "foldingProviderModel", "indentationModel"],
              default: e.defaultModel,
              description: k(384, null)
            },
            "editor.stickyScroll.scrollWithEditor": {
              type: "boolean",
              default: e.scrollWithEditor,
              description: k(385, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            maxLineCount: D0.clampedInt(t.maxLineCount, this.defaultValue.maxLineCount, 1, 20),
            defaultModel: TI(t.defaultModel, this.defaultValue.defaultModel, ["outlineModel", "foldingProviderModel", "indentationModel"]),
            scrollWithEditor: Ld(t.scrollWithEditor, this.defaultValue.scrollWithEditor)
          };
        }
      }, fVc = class extends RE {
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
              description: k(386, null),
              enum: ["on", "onUnlessPressed", "offUnlessPressed", "off"],
              markdownEnumDescriptions: [k(387, null), k(388, null, Di ? "Ctrl+Option" : "Ctrl+Alt"), k(389, null, Di ? "Ctrl+Option" : "Ctrl+Alt"), k(390, null)]
            },
            "editor.inlayHints.fontSize": {
              type: "number",
              default: e.fontSize,
              markdownDescription: k(391, null, "`#editor.fontSize#`", "`5`")
            },
            "editor.inlayHints.fontFamily": {
              type: "string",
              default: e.fontFamily,
              markdownDescription: k(392, null, "`#editor.fontFamily#`")
            },
            "editor.inlayHints.padding": {
              type: "boolean",
              default: e.padding,
              description: k(393, null)
            },
            "editor.inlayHints.maximumLength": {
              type: "number",
              default: e.maximumLength,
              markdownDescription: k(394, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return typeof t.enabled == "boolean" && (t.enabled = t.enabled ? "on" : "off"), {
            enabled: TI(t.enabled, this.defaultValue.enabled, ["on", "off", "offUnlessPressed", "onUnlessPressed"]),
            fontSize: D0.clampedInt(t.fontSize, this.defaultValue.fontSize, 0, 100),
            fontFamily: IY.string(t.fontFamily, this.defaultValue.fontFamily),
            padding: Ld(t.padding, this.defaultValue.padding),
            maximumLength: D0.clampedInt(t.maximumLength, this.defaultValue.maximumLength, 0, Number.MAX_SAFE_INTEGER)
          };
        }
      }, vVc = class extends RE {
        constructor() {
          super(67, "lineDecorationsWidth", 10);
        }
        validate(e) {
          return typeof e == "string" && /^\d+(\.\d+)?ch$/.test(e) ? -parseFloat(e.substring(0, e.length - 2)) : D0.clampedInt(e, this.defaultValue, 0, 1e3);
        }
        compute(e, t, n) {
          return n < 0 ? D0.clampedInt(-n * e.fontInfo.typicalHalfwidthCharacterWidth, this.defaultValue, 0, 1e3) : n;
        }
      }, _Vc = class extends bue {
        constructor() {
          super(68, "lineHeight", _A.lineHeight, e => bue.clamp(e, 0, 150), {
            markdownDescription: k(395, null)
          });
        }
        compute(e, t, n) {
          return e.fontInfo.lineHeight;
        }
      }