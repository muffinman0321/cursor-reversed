bVc = class extends RE {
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
              description: k(396, null)
            },
            "editor.minimap.autohide": {
              type: "boolean",
              default: e.autohide,
              description: k(397, null)
            },
            "editor.minimap.size": {
              type: "string",
              enum: ["proportional", "fill", "fit"],
              enumDescriptions: [k(398, null), k(399, null), k(400, null)],
              default: e.size,
              description: k(401, null)
            },
            "editor.minimap.side": {
              type: "string",
              enum: ["left", "right"],
              default: e.side,
              description: k(402, null)
            },
            "editor.minimap.showSlider": {
              type: "string",
              enum: ["always", "mouseover"],
              default: e.showSlider,
              description: k(403, null)
            },
            "editor.minimap.scale": {
              type: "number",
              default: e.scale,
              minimum: 1,
              maximum: 3,
              enum: [1, 2, 3],
              description: k(404, null)
            },
            "editor.minimap.renderCharacters": {
              type: "boolean",
              default: e.renderCharacters,
              description: k(405, null)
            },
            "editor.minimap.maxColumn": {
              type: "number",
              default: e.maxColumn,
              description: k(406, null)
            },
            "editor.minimap.showRegionSectionHeaders": {
              type: "boolean",
              default: e.showRegionSectionHeaders,
              description: k(407, null)
            },
            "editor.minimap.showMarkSectionHeaders": {
              type: "boolean",
              default: e.showMarkSectionHeaders,
              description: k(408, null)
            },
            "editor.minimap.markSectionHeaderRegex": {
              type: "string",
              default: e.markSectionHeaderRegex,
              description: k(409, null)
            },
            "editor.minimap.sectionHeaderFontSize": {
              type: "number",
              default: e.sectionHeaderFontSize,
              description: k(410, null)
            },
            "editor.minimap.sectionHeaderLetterSpacing": {
              type: "number",
              default: e.sectionHeaderLetterSpacing,
              description: k(411, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          let n = this.defaultValue.markSectionHeaderRegex;
          const i = e.markSectionHeaderRegex;
          if (typeof i == "string") try {
            new RegExp(i, "d"), n = i;
          } catch {}
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            autohide: Ld(t.autohide, this.defaultValue.autohide),
            size: TI(t.size, this.defaultValue.size, ["proportional", "fill", "fit"]),
            side: TI(t.side, this.defaultValue.side, ["right", "left"]),
            showSlider: TI(t.showSlider, this.defaultValue.showSlider, ["always", "mouseover"]),
            renderCharacters: Ld(t.renderCharacters, this.defaultValue.renderCharacters),
            scale: D0.clampedInt(t.scale, 1, 1, 3),
            maxColumn: D0.clampedInt(t.maxColumn, this.defaultValue.maxColumn, 1, 1e4),
            showRegionSectionHeaders: Ld(t.showRegionSectionHeaders, this.defaultValue.showRegionSectionHeaders),
            showMarkSectionHeaders: Ld(t.showMarkSectionHeaders, this.defaultValue.showMarkSectionHeaders),
            markSectionHeaderRegex: n,
            sectionHeaderFontSize: bue.clamp(t.sectionHeaderFontSize ?? this.defaultValue.sectionHeaderFontSize, 4, 32),
            sectionHeaderLetterSpacing: bue.clamp(t.sectionHeaderLetterSpacing ?? this.defaultValue.sectionHeaderLetterSpacing, 0, 5)
          };
        }
      }, yVc = class extends RE {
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
              description: k(412, null)
            },
            "editor.padding.bottom": {
              type: "number",
              default: 0,
              minimum: 0,
              maximum: 1e3,
              description: k(413, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            top: D0.clampedInt(t.top, 0, 0, 1e3),
            bottom: D0.clampedInt(t.bottom, 0, 0, 1e3)
          };
        }
      }, SVc = class extends RE {
        constructor() {
          const e = {
            enabled: !0,
            cycle: !0
          };
          super(90, "parameterHints", e, {
            "editor.parameterHints.enabled": {
              type: "boolean",
              default: e.enabled,
              description: k(414, null)
            },
            "editor.parameterHints.cycle": {
              type: "boolean",
              default: e.cycle,
              description: k(415, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            cycle: Ld(t.cycle, this.defaultValue.cycle)
          };
        }
      }, kVc = class extends RYe {
        constructor() {
          super(149);
        }
        compute(e, t, n) {
          return e.pixelRatio;
        }
      }, wVc = class extends RE {
        constructor() {
          super(92, "placeholder", void 0);
        }
        validate(e) {
          return typeof e > "u" ? this.defaultValue : typeof e == "string" ? e : this.defaultValue;
        }
      }, CVc = class extends RE {
        constructor() {
          const e = {
              other: "on",
              comments: "off",
              strings: "off"
            },
            t = [{
              type: "boolean"
            }, {
              type: "string",
              enum: ["on", "inline", "off"],
              enumDescriptions: [k(416, null), k(417, null), k(418, null)]
            }];
          super(94, "quickSuggestions", e, {
            type: "object",
            additionalProperties: !1,
            properties: {
              strings: {
                anyOf: t,
                default: e.strings,
                description: k(419, null)
              },
              comments: {
                anyOf: t,
                default: e.comments,
                description: k(420, null)
              },
              other: {
                anyOf: t,
                default: e.other,
                description: k(421, null)
              }
            },
            default: e,
            markdownDescription: k(422, null, "`#editor.suggestOnTriggerCharacters#`")
          }), this.defaultValue = e;
        }
        validate(e) {
          if (typeof e == "boolean") {
            const c = e ? "on" : "off";
            return {
              comments: c,
              strings: c,
              other: c
            };
          }
          if (!e || typeof e != "object") return this.defaultValue;
          const {
              other: t,
              comments: n,
              strings: i
            } = e,
            r = ["on", "inline", "off"];
          let s, o, a;
          return typeof t == "boolean" ? s = t ? "on" : "off" : s = TI(t, this.defaultValue.other, r), typeof n == "boolean" ? o = n ? "on" : "off" : o = TI(n, this.defaultValue.comments, r), typeof i == "boolean" ? a = i ? "on" : "off" : a = TI(i, this.defaultValue.strings, r), {
            other: s,
            comments: o,
            strings: a
          };
        }
      }, TVc = class extends RE {
        constructor() {
          super(69, "lineNumbers", {
            renderType: 1,
            renderFn: null
          }, {
            type: "string",
            enum: ["off", "on", "relative", "interval"],
            enumDescriptions: [k(423, null), k(424, null), k(425, null), k(426, null)],
            default: "on",
            description: k(427, null)
          });
        }
        validate(e) {
          let t = this.defaultValue.renderType,
            n = this.defaultValue.renderFn;
          return typeof e < "u" && (typeof e == "function" ? (t = 4, n = e) : e === "interval" ? t = 3 : e === "relative" ? t = 2 : e === "on" ? t = 1 : t = 0), {
            renderType: t,
            renderFn: n
          };
        }
      }, EVc = class extends RE {
        constructor() {
          const e = [],
            t = {
              type: "number",
              description: k(428, null)
            };
          super(107, "rulers", e, {
            type: "array",
            items: {
              anyOf: [t, {
                type: ["object"],
                properties: {
                  column: t,
                  color: {
                    type: "string",
                    description: k(429, null),
                    format: "color-hex"
                  }
                }
              }]
            },
            default: e,
            description: k(430, null)
          });
        }
        validate(e) {
          if (Array.isArray(e)) {
            const t = [];
            for (const n of e) if (typeof n == "number") t.push({
              column: D0.clampedInt(n, 0, 0, 1e4),
              color: null
            });else if (n && typeof n == "object") {
              const i = n;
              t.push({
                column: D0.clampedInt(i.column, 0, 0, 1e4),
                color: i.color
              });
            }
            return t.sort((n, i) => n.column - i.column), t;
          }
          return this.defaultValue;
        }
      }, IVc = class extends RE {
        constructor() {
          super(97, "readOnlyMessage", void 0);
        }
        validate(e) {
          return !e || typeof e != "object" ? this.defaultValue : e;
        }
      }, xVc = class extends RE {
        constructor() {
          const e = {
            vertical: u1.Auto,
            horizontal: u1.Auto,
            arrowSize: 11,
            useShadows: !0,
            verticalHasArrows: !1,
            horizontalHasArrows: !1,
            horizontalScrollbarSize: 12,
            horizontalSliderSize: 12,
            verticalScrollbarSize: 14,
            verticalSliderSize: 14,
            handleMouseWheel: !0,
            ignoreVerticalScrolling: !1,
            alwaysConsumeMouseWheel: !0,
            scrollByPage: !1,
            ignoreHorizontalScrollbarInContentHeight: !1
          };
          super(108, "scrollbar", e, {
            "editor.scrollbar.vertical": {
              type: "string",
              enum: ["auto", "visible", "hidden"],
              enumDescriptions: [k(431, null), k(432, null), k(433, null)],
              default: "auto",
              description: k(434, null)
            },
            "editor.scrollbar.horizontal": {
              type: "string",
              enum: ["auto", "visible", "hidden"],
              enumDescriptions: [k(435, null), k(436, null), k(437, null)],
              default: "auto",
              description: k(438, null)
            },
            "editor.scrollbar.verticalScrollbarSize": {
              type: "number",
              default: e.verticalScrollbarSize,
              description: k(439, null)
            },
            "editor.scrollbar.horizontalScrollbarSize": {
              type: "number",
              default: e.horizontalScrollbarSize,
              description: k(440, null)
            },
            "editor.scrollbar.scrollByPage": {
              type: "boolean",
              default: e.scrollByPage,
              description: k(441, null)
            },
            "editor.scrollbar.ignoreHorizontalScrollbarInContentHeight": {
              type: "boolean",
              default: e.ignoreHorizontalScrollbarInContentHeight,
              description: k(442, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e,
            n = D0.clampedInt(t.horizontalScrollbarSize, this.defaultValue.horizontalScrollbarSize, 0, 1e3),
            i = D0.clampedInt(t.verticalScrollbarSize, this.defaultValue.verticalScrollbarSize, 0, 1e3);
          return {
            arrowSize: D0.clampedInt(t.arrowSize, this.defaultValue.arrowSize, 0, 1e3),
            vertical: Jjc(t.vertical, this.defaultValue.vertical),
            horizontal: Jjc(t.horizontal, this.defaultValue.horizontal),
            useShadows: Ld(t.useShadows, this.defaultValue.useShadows),
            verticalHasArrows: Ld(t.verticalHasArrows, this.defaultValue.verticalHasArrows),
            horizontalHasArrows: Ld(t.horizontalHasArrows, this.defaultValue.horizontalHasArrows),
            handleMouseWheel: Ld(t.handleMouseWheel, this.defaultValue.handleMouseWheel),
            ignoreVerticalScrolling: Ld(t.ignoreVerticalScrolling, this.defaultValue.ignoreVerticalScrolling),
            alwaysConsumeMouseWheel: Ld(t.alwaysConsumeMouseWheel, this.defaultValue.alwaysConsumeMouseWheel),
            horizontalScrollbarSize: n,
            horizontalSliderSize: D0.clampedInt(t.horizontalSliderSize, n, 0, 1e3),
            verticalScrollbarSize: i,
            verticalSliderSize: D0.clampedInt(t.verticalSliderSize, i, 0, 1e3),
            scrollByPage: Ld(t.scrollByPage, this.defaultValue.scrollByPage),
            ignoreHorizontalScrollbarInContentHeight: Ld(t.ignoreHorizontalScrollbarInContentHeight, this.defaultValue.ignoreHorizontalScrollbarInContentHeight)
          };
        }
      }, _ee = "inUntrustedWorkspace", AV = {
        allowedCharacters: "editor.unicodeHighlight.allowedCharacters",
        invisibleCharacters: "editor.unicodeHighlight.invisibleCharacters",
        nonBasicASCII: "editor.unicodeHighlight.nonBasicASCII",
        ambiguousCharacters: "editor.unicodeHighlight.ambiguousCharacters",
        includeComments: "editor.unicodeHighlight.includeComments",
        includeStrings: "editor.unicodeHighlight.includeStrings",
        allowedLocales: "editor.unicodeHighlight.allowedLocales"
      }, AVc = class extends RE {
        constructor() {
          const e = {
            nonBasicASCII: _ee,
            invisibleCharacters: !0,
            ambiguousCharacters: !0,
            includeComments: _ee,
            includeStrings: !0,
            allowedCharacters: {},
            allowedLocales: {
              _os: !0,
              _vscode: !0
            }
          };
          super(130, "unicodeHighlight", e, {
            [AV.nonBasicASCII]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, _ee],
              default: e.nonBasicASCII,
              description: k(443, null)
            },
            [AV.invisibleCharacters]: {
              restricted: !0,
              type: "boolean",
              default: e.invisibleCharacters,
              description: k(444, null)
            },
            [AV.ambiguousCharacters]: {
              restricted: !0,
              type: "boolean",
              default: e.ambiguousCharacters,
              description: k(445, null)
            },
            [AV.includeComments]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, _ee],
              default: e.includeComments,
              description: k(446, null)
            },
            [AV.includeStrings]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, _ee],
              default: e.includeStrings,
              description: k(447, null)
            },
            [AV.allowedCharacters]: {
              restricted: !0,
              type: "object",
              default: e.allowedCharacters,
              description: k(448, null),
              additionalProperties: {
                type: "boolean"
              }
            },
            [AV.allowedLocales]: {
              restricted: !0,
              type: "object",
              additionalProperties: {
                type: "boolean"
              },
              default: e.allowedLocales,
              description: k(449, null)
            }
          });
        }
        applyUpdate(e, t) {
          let n = !1;
          t.allowedCharacters && e && (Wd(e.allowedCharacters, t.allowedCharacters) || (e = {
            ...e,
            allowedCharacters: t.allowedCharacters
          }, n = !0)), t.allowedLocales && e && (Wd(e.allowedLocales, t.allowedLocales) || (e = {
            ...e,
            allowedLocales: t.allowedLocales
          }, n = !0));
          const i = super.applyUpdate(e, t);
          return n ? new tyn(i.newValue, !0) : i;
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            nonBasicASCII: _Bt(t.nonBasicASCII, _ee, [!0, !1, _ee]),
            invisibleCharacters: Ld(t.invisibleCharacters, this.defaultValue.invisibleCharacters),
            ambiguousCharacters: Ld(t.ambiguousCharacters, this.defaultValue.ambiguousCharacters),
            includeComments: _Bt(t.includeComments, _ee, [!0, !1, _ee]),
            includeStrings: _Bt(t.includeStrings, _ee, [!0, !1, _ee]),
            allowedCharacters: this.validateBooleanMap(e.allowedCharacters, this.defaultValue.allowedCharacters),
            allowedLocales: this.validateBooleanMap(e.allowedLocales, this.defaultValue.allowedLocales)
          };
        }
        validateBooleanMap(e, t) {
          if (typeof e != "object" || !e) return t;
          const n = {};
          for (const [i, r] of Object.entries(e)) r === !0 && (n[i] = !0);
          return n;
        }
      }, RVc = class extends RE {
        constructor() {
          const e = {
            enabled: !0,
            mode: "subwordSmart",
            showToolbar: "onHover",
            suppressSuggestions: !1,
            keepOnBlur: !1,
            fontFamily: "default",
            syntaxHighlightingEnabled: !0,
            edits: {
              enabled: !0,
              showCollapsed: !1,
              renderSideBySide: "auto",
              allowCodeShifting: "always",
              useMultiLineGhostText: !0
            }
          };
          super(64, "inlineSuggest", e, {
            "editor.inlineSuggest.enabled": {
              type: "boolean",
              default: e.enabled,
              description: k(450, null)
            },
            "editor.inlineSuggest.showToolbar": {
              type: "string",
              default: e.showToolbar,
              enum: ["always", "onHover", "never"],
              enumDescriptions: [k(451, null), k(452, null), k(453, null)],
              description: k(454, null)
            },
            "editor.inlineSuggest.syntaxHighlightingEnabled": {
              type: "boolean",
              default: e.syntaxHighlightingEnabled,
              description: k(455, null)
            },
            "editor.inlineSuggest.suppressSuggestions": {
              type: "boolean",
              default: e.suppressSuggestions,
              description: k(456, null)
            },
            "editor.inlineSuggest.fontFamily": {
              type: "string",
              default: e.fontFamily,
              description: k(457, null)
            },
            "editor.inlineSuggest.edits.allowCodeShifting": {
              type: "string",
              default: e.edits.allowCodeShifting,
              description: k(458, null),
              enum: ["always", "horizontal", "never"],
              tags: ["nextEditSuggestions"]
            },
            "editor.inlineSuggest.edits.renderSideBySide": {
              type: "string",
              default: e.edits.renderSideBySide,
              description: k(459, null),
              enum: ["auto", "never"],
              enumDescriptions: [k(460, null), k(461, null)],
              tags: ["nextEditSuggestions"]
            },
            "editor.inlineSuggest.edits.showCollapsed": {
              type: "boolean",
              default: e.edits.showCollapsed,
              description: k(462, null),
              tags: ["nextEditSuggestions"]
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            mode: TI(t.mode, this.defaultValue.mode, ["prefix", "subword", "subwordSmart"]),
            showToolbar: TI(t.showToolbar, this.defaultValue.showToolbar, ["always", "onHover", "never"]),
            suppressSuggestions: Ld(t.suppressSuggestions, this.defaultValue.suppressSuggestions),
            keepOnBlur: Ld(t.keepOnBlur, this.defaultValue.keepOnBlur),
            fontFamily: IY.string(t.fontFamily, this.defaultValue.fontFamily),
            syntaxHighlightingEnabled: Ld(t.syntaxHighlightingEnabled, this.defaultValue.syntaxHighlightingEnabled),
            edits: {
              enabled: Ld(t.edits?.enabled, this.defaultValue.edits.enabled),
              showCollapsed: Ld(t.edits?.showCollapsed, this.defaultValue.edits.showCollapsed),
              allowCodeShifting: TI(t.edits?.allowCodeShifting, this.defaultValue.edits.allowCodeShifting, ["always", "horizontal", "never"]),
              renderSideBySide: TI(t.edits?.renderSideBySide, this.defaultValue.edits.renderSideBySide, ["never", "auto"]),
              useMultiLineGhostText: Ld(t.edits?.useMultiLineGhostText, this.defaultValue.edits.useMultiLineGhostText)
            }
          };
        }
      }, MVc = class extends RE {
        constructor() {
          const e = {
            enabled: RU.bracketPairColorizationOptions.enabled,
            independentColorPoolPerBracketType: RU.bracketPairColorizationOptions.independentColorPoolPerBracketType
          };
          super(15, "bracketPairColorization", e, {
            "editor.bracketPairColorization.enabled": {
              type: "boolean",
              default: e.enabled,
              markdownDescription: k(463, null, "`#workbench.colorCustomizations#`")
            },
            "editor.bracketPairColorization.independentColorPoolPerBracketType": {
              type: "boolean",
              default: e.independentColorPoolPerBracketType,
              description: k(464, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            independentColorPoolPerBracketType: Ld(t.independentColorPoolPerBracketType, this.defaultValue.independentColorPoolPerBracketType)
          };
        }
      }, DVc = class extends RE {
        constructor() {
          const e = {
            bracketPairs: !1,
            bracketPairsHorizontal: "active",
            highlightActiveBracketPair: !0,
            indentation: !0,
            highlightActiveIndentation: !0
          };
          super(16, "guides", e, {
            "editor.guides.bracketPairs": {
              type: ["boolean", "string"],
              enum: [!0, "active", !1],
              enumDescriptions: [k(465, null), k(466, null), k(467, null)],
              default: e.bracketPairs,
              description: k(468, null)
            },
            "editor.guides.bracketPairsHorizontal": {
              type: ["boolean", "string"],
              enum: [!0, "active", !1],
              enumDescriptions: [k(469, null), k(470, null), k(471, null)],
              default: e.bracketPairsHorizontal,
              description: k(472, null)
            },
            "editor.guides.highlightActiveBracketPair": {
              type: "boolean",
              default: e.highlightActiveBracketPair,
              description: k(473, null)
            },
            "editor.guides.indentation": {
              type: "boolean",
              default: e.indentation,
              description: k(474, null)
            },
            "editor.guides.highlightActiveIndentation": {
              type: ["boolean", "string"],
              enum: [!0, "always", !1],
              enumDescriptions: [k(475, null), k(476, null), k(477, null)],
              default: e.highlightActiveIndentation,
              description: k(478, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            bracketPairs: _Bt(t.bracketPairs, this.defaultValue.bracketPairs, [!0, !1, "active"]),
            bracketPairsHorizontal: _Bt(t.bracketPairsHorizontal, this.defaultValue.bracketPairsHorizontal, [!0, !1, "active"]),
            highlightActiveBracketPair: Ld(t.highlightActiveBracketPair, this.defaultValue.highlightActiveBracketPair),
            indentation: Ld(t.indentation, this.defaultValue.indentation),
            highlightActiveIndentation: _Bt(t.highlightActiveIndentation, this.defaultValue.highlightActiveIndentation, [!0, !1, "always"])
          };
        }
      }