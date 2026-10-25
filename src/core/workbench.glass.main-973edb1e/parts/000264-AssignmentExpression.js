Meh = class extends c2 {
        constructor() {
          const t = {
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
          super(74, "minimap", t, {
            "editor.minimap.enabled": {
              type: "boolean",
              default: t.enabled,
              description: D(396, null)
            },
            "editor.minimap.autohide": {
              type: "boolean",
              default: t.autohide,
              description: D(397, null)
            },
            "editor.minimap.size": {
              type: "string",
              enum: ["proportional", "fill", "fit"],
              enumDescriptions: [D(398, null), D(399, null), D(400, null)],
              default: t.size,
              description: D(401, null)
            },
            "editor.minimap.side": {
              type: "string",
              enum: ["left", "right"],
              default: t.side,
              description: D(402, null)
            },
            "editor.minimap.showSlider": {
              type: "string",
              enum: ["always", "mouseover"],
              default: t.showSlider,
              description: D(403, null)
            },
            "editor.minimap.scale": {
              type: "number",
              default: t.scale,
              minimum: 1,
              maximum: 3,
              enum: [1, 2, 3],
              description: D(404, null)
            },
            "editor.minimap.renderCharacters": {
              type: "boolean",
              default: t.renderCharacters,
              description: D(405, null)
            },
            "editor.minimap.maxColumn": {
              type: "number",
              default: t.maxColumn,
              description: D(406, null)
            },
            "editor.minimap.showRegionSectionHeaders": {
              type: "boolean",
              default: t.showRegionSectionHeaders,
              description: D(407, null)
            },
            "editor.minimap.showMarkSectionHeaders": {
              type: "boolean",
              default: t.showMarkSectionHeaders,
              description: D(408, null)
            },
            "editor.minimap.markSectionHeaderRegex": {
              type: "string",
              default: t.markSectionHeaderRegex,
              description: D(409, null)
            },
            "editor.minimap.sectionHeaderFontSize": {
              type: "number",
              default: t.sectionHeaderFontSize,
              description: D(410, null)
            },
            "editor.minimap.sectionHeaderLetterSpacing": {
              type: "number",
              default: t.sectionHeaderLetterSpacing,
              description: D(411, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          let n = this.defaultValue.markSectionHeaderRegex;
          const i = t.markSectionHeaderRegex;
          if (typeof i == "string") try {
            new RegExp(i, "d"), n = i;
          } catch {}
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            autohide: bp(e.autohide, this.defaultValue.autohide),
            size: gP(e.size, this.defaultValue.size, ["proportional", "fill", "fit"]),
            side: gP(e.side, this.defaultValue.side, ["right", "left"]),
            showSlider: gP(e.showSlider, this.defaultValue.showSlider, ["always", "mouseover"]),
            renderCharacters: bp(e.renderCharacters, this.defaultValue.renderCharacters),
            scale: $I.clampedInt(e.scale, 1, 1, 3),
            maxColumn: $I.clampedInt(e.maxColumn, this.defaultValue.maxColumn, 1, 1e4),
            showRegionSectionHeaders: bp(e.showRegionSectionHeaders, this.defaultValue.showRegionSectionHeaders),
            showMarkSectionHeaders: bp(e.showMarkSectionHeaders, this.defaultValue.showMarkSectionHeaders),
            markSectionHeaderRegex: n,
            sectionHeaderFontSize: h0e.clamp(e.sectionHeaderFontSize ?? this.defaultValue.sectionHeaderFontSize, 4, 32),
            sectionHeaderLetterSpacing: h0e.clamp(e.sectionHeaderLetterSpacing ?? this.defaultValue.sectionHeaderLetterSpacing, 0, 5)
          };
        }
      }, Deh = class extends c2 {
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
              description: D(412, null)
            },
            "editor.padding.bottom": {
              type: "number",
              default: 0,
              minimum: 0,
              maximum: 1e3,
              description: D(413, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            top: $I.clampedInt(e.top, 0, 0, 1e3),
            bottom: $I.clampedInt(e.bottom, 0, 0, 1e3)
          };
        }
      }, Neh = class extends c2 {
        constructor() {
          const t = {
            enabled: !0,
            cycle: !0
          };
          super(90, "parameterHints", t, {
            "editor.parameterHints.enabled": {
              type: "boolean",
              default: t.enabled,
              description: D(414, null)
            },
            "editor.parameterHints.cycle": {
              type: "boolean",
              default: t.cycle,
              description: D(415, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            cycle: bp(e.cycle, this.defaultValue.cycle)
          };
        }
      }, Leh = class extends e1t {
        constructor() {
          super(149);
        }
        compute(t, e, n) {
          return t.pixelRatio;
        }
      }, Oeh = class extends c2 {
        constructor() {
          super(92, "placeholder", void 0);
        }
        validate(t) {
          return typeof t > "u" ? this.defaultValue : typeof t == "string" ? t : this.defaultValue;
        }
      }, Feh = class extends c2 {
        constructor() {
          const t = {
              other: "on",
              comments: "off",
              strings: "off"
            },
            e = [{
              type: "boolean"
            }, {
              type: "string",
              enum: ["on", "inline", "off"],
              enumDescriptions: [D(416, null), D(417, null), D(418, null)]
            }];
          super(94, "quickSuggestions", t, {
            type: "object",
            additionalProperties: !1,
            properties: {
              strings: {
                anyOf: e,
                default: t.strings,
                description: D(419, null)
              },
              comments: {
                anyOf: e,
                default: t.comments,
                description: D(420, null)
              },
              other: {
                anyOf: e,
                default: t.other,
                description: D(421, null)
              }
            },
            default: t,
            markdownDescription: D(422, null, "`#editor.suggestOnTriggerCharacters#`")
          }), this.defaultValue = t;
        }
        validate(t) {
          if (typeof t == "boolean") {
            const l = t ? "on" : "off";
            return {
              comments: l,
              strings: l,
              other: l
            };
          }
          if (!t || typeof t != "object") return this.defaultValue;
          const {
              other: e,
              comments: n,
              strings: i
            } = t,
            r = ["on", "inline", "off"];
          let s, o, a;
          return typeof e == "boolean" ? s = e ? "on" : "off" : s = gP(e, this.defaultValue.other, r), typeof n == "boolean" ? o = n ? "on" : "off" : o = gP(n, this.defaultValue.comments, r), typeof i == "boolean" ? a = i ? "on" : "off" : a = gP(i, this.defaultValue.strings, r), {
            other: s,
            comments: o,
            strings: a
          };
        }
      }, Beh = class extends c2 {
        constructor() {
          super(69, "lineNumbers", {
            renderType: 1,
            renderFn: null
          }, {
            type: "string",
            enum: ["off", "on", "relative", "interval"],
            enumDescriptions: [D(423, null), D(424, null), D(425, null), D(426, null)],
            default: "on",
            description: D(427, null)
          });
        }
        validate(t) {
          let e = this.defaultValue.renderType,
            n = this.defaultValue.renderFn;
          return typeof t < "u" && (typeof t == "function" ? (e = 4, n = t) : t === "interval" ? e = 3 : t === "relative" ? e = 2 : t === "on" ? e = 1 : e = 0), {
            renderType: e,
            renderFn: n
          };
        }
      }, Ueh = class extends c2 {
        constructor() {
          const t = [],
            e = {
              type: "number",
              description: D(428, null)
            };
          super(107, "rulers", t, {
            type: "array",
            items: {
              anyOf: [e, {
                type: ["object"],
                properties: {
                  column: e,
                  color: {
                    type: "string",
                    description: D(429, null),
                    format: "color-hex"
                  }
                }
              }]
            },
            default: t,
            description: D(430, null)
          });
        }
        validate(t) {
          if (Array.isArray(t)) {
            const e = [];
            for (const n of t) if (typeof n == "number") e.push({
              column: $I.clampedInt(n, 0, 0, 1e4),
              color: null
            });else if (n && typeof n == "object") {
              const i = n;
              e.push({
                column: $I.clampedInt(i.column, 0, 0, 1e4),
                color: i.color
              });
            }
            return e.sort((n, i) => n.column - i.column), e;
          }
          return this.defaultValue;
        }
      }, jeh = class extends c2 {
        constructor() {
          super(97, "readOnlyMessage", void 0);
        }
        validate(t) {
          return !t || typeof t != "object" ? this.defaultValue : t;
        }
      }, $eh = class extends c2 {
        constructor() {
          const t = {
            vertical: oO.Auto,
            horizontal: oO.Auto,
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
          super(108, "scrollbar", t, {
            "editor.scrollbar.vertical": {
              type: "string",
              enum: ["auto", "visible", "hidden"],
              enumDescriptions: [D(431, null), D(432, null), D(433, null)],
              default: "auto",
              description: D(434, null)
            },
            "editor.scrollbar.horizontal": {
              type: "string",
              enum: ["auto", "visible", "hidden"],
              enumDescriptions: [D(435, null), D(436, null), D(437, null)],
              default: "auto",
              description: D(438, null)
            },
            "editor.scrollbar.verticalScrollbarSize": {
              type: "number",
              default: t.verticalScrollbarSize,
              description: D(439, null)
            },
            "editor.scrollbar.horizontalScrollbarSize": {
              type: "number",
              default: t.horizontalScrollbarSize,
              description: D(440, null)
            },
            "editor.scrollbar.scrollByPage": {
              type: "boolean",
              default: t.scrollByPage,
              description: D(441, null)
            },
            "editor.scrollbar.ignoreHorizontalScrollbarInContentHeight": {
              type: "boolean",
              default: t.ignoreHorizontalScrollbarInContentHeight,
              description: D(442, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t,
            n = $I.clampedInt(e.horizontalScrollbarSize, this.defaultValue.horizontalScrollbarSize, 0, 1e3),
            i = $I.clampedInt(e.verticalScrollbarSize, this.defaultValue.verticalScrollbarSize, 0, 1e3);
          return {
            arrowSize: $I.clampedInt(e.arrowSize, this.defaultValue.arrowSize, 0, 1e3),
            vertical: heh(e.vertical, this.defaultValue.vertical),
            horizontal: heh(e.horizontal, this.defaultValue.horizontal),
            useShadows: bp(e.useShadows, this.defaultValue.useShadows),
            verticalHasArrows: bp(e.verticalHasArrows, this.defaultValue.verticalHasArrows),
            horizontalHasArrows: bp(e.horizontalHasArrows, this.defaultValue.horizontalHasArrows),
            handleMouseWheel: bp(e.handleMouseWheel, this.defaultValue.handleMouseWheel),
            ignoreVerticalScrolling: bp(e.ignoreVerticalScrolling, this.defaultValue.ignoreVerticalScrolling),
            alwaysConsumeMouseWheel: bp(e.alwaysConsumeMouseWheel, this.defaultValue.alwaysConsumeMouseWheel),
            horizontalScrollbarSize: n,
            horizontalSliderSize: $I.clampedInt(e.horizontalSliderSize, n, 0, 1e3),
            verticalScrollbarSize: i,
            verticalSliderSize: $I.clampedInt(e.verticalSliderSize, i, 0, 1e3),
            scrollByPage: bp(e.scrollByPage, this.defaultValue.scrollByPage),
            ignoreHorizontalScrollbarInContentHeight: bp(e.ignoreHorizontalScrollbarInContentHeight, this.defaultValue.ignoreHorizontalScrollbarInContentHeight)
          };
        }
      }, lhe = "inUntrustedWorkspace", Qte = {
        allowedCharacters: "editor.unicodeHighlight.allowedCharacters",
        invisibleCharacters: "editor.unicodeHighlight.invisibleCharacters",
        nonBasicASCII: "editor.unicodeHighlight.nonBasicASCII",
        ambiguousCharacters: "editor.unicodeHighlight.ambiguousCharacters",
        includeComments: "editor.unicodeHighlight.includeComments",
        includeStrings: "editor.unicodeHighlight.includeStrings",
        allowedLocales: "editor.unicodeHighlight.allowedLocales"
      }, Heh = class extends c2 {
        constructor() {
          const t = {
            nonBasicASCII: lhe,
            invisibleCharacters: !0,
            ambiguousCharacters: !0,
            includeComments: lhe,
            includeStrings: !0,
            allowedCharacters: {},
            allowedLocales: {
              _os: !0,
              _vscode: !0
            }
          };
          super(130, "unicodeHighlight", t, {
            [Qte.nonBasicASCII]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, lhe],
              default: t.nonBasicASCII,
              description: D(443, null)
            },
            [Qte.invisibleCharacters]: {
              restricted: !0,
              type: "boolean",
              default: t.invisibleCharacters,
              description: D(444, null)
            },
            [Qte.ambiguousCharacters]: {
              restricted: !0,
              type: "boolean",
              default: t.ambiguousCharacters,
              description: D(445, null)
            },
            [Qte.includeComments]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, lhe],
              default: t.includeComments,
              description: D(446, null)
            },
            [Qte.includeStrings]: {
              restricted: !0,
              type: ["boolean", "string"],
              enum: [!0, !1, lhe],
              default: t.includeStrings,
              description: D(447, null)
            },
            [Qte.allowedCharacters]: {
              restricted: !0,
              type: "object",
              default: t.allowedCharacters,
              description: D(448, null),
              additionalProperties: {
                type: "boolean"
              }
            },
            [Qte.allowedLocales]: {
              restricted: !0,
              type: "object",
              additionalProperties: {
                type: "boolean"
              },
              default: t.allowedLocales,
              description: D(449, null)
            }
          });
        }
        applyUpdate(t, e) {
          let n = !1;
          e.allowedCharacters && t && (Jh(t.allowedCharacters, e.allowedCharacters) || (t = {
            ...t,
            allowedCharacters: e.allowedCharacters
          }, n = !0)), e.allowedLocales && t && (Jh(t.allowedLocales, e.allowedLocales) || (t = {
            ...t,
            allowedLocales: e.allowedLocales
          }, n = !0));
          const i = super.applyUpdate(t, e);
          return n ? new Yai(i.newValue, !0) : i;
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            nonBasicASCII: f_n(e.nonBasicASCII, lhe, [!0, !1, lhe]),
            invisibleCharacters: bp(e.invisibleCharacters, this.defaultValue.invisibleCharacters),
            ambiguousCharacters: bp(e.ambiguousCharacters, this.defaultValue.ambiguousCharacters),
            includeComments: f_n(e.includeComments, lhe, [!0, !1, lhe]),
            includeStrings: f_n(e.includeStrings, lhe, [!0, !1, lhe]),
            allowedCharacters: this.validateBooleanMap(t.allowedCharacters, this.defaultValue.allowedCharacters),
            allowedLocales: this.validateBooleanMap(t.allowedLocales, this.defaultValue.allowedLocales)
          };
        }
        validateBooleanMap(t, e) {
          if (typeof t != "object" || !t) return e;
          const n = {};
          for (const [i, r] of Object.entries(t)) r === !0 && (n[i] = !0);
          return n;
        }
      }, Weh = class extends c2 {
        constructor() {
          const t = {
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
          super(64, "inlineSuggest", t, {
            "editor.inlineSuggest.enabled": {
              type: "boolean",
              default: t.enabled,
              description: D(450, null)
            },
            "editor.inlineSuggest.showToolbar": {
              type: "string",
              default: t.showToolbar,
              enum: ["always", "onHover", "never"],
              enumDescriptions: [D(451, null), D(452, null), D(453, null)],
              description: D(454, null)
            },
            "editor.inlineSuggest.syntaxHighlightingEnabled": {
              type: "boolean",
              default: t.syntaxHighlightingEnabled,
              description: D(455, null)
            },
            "editor.inlineSuggest.suppressSuggestions": {
              type: "boolean",
              default: t.suppressSuggestions,
              description: D(456, null)
            },
            "editor.inlineSuggest.fontFamily": {
              type: "string",
              default: t.fontFamily,
              description: D(457, null)
            },
            "editor.inlineSuggest.edits.allowCodeShifting": {
              type: "string",
              default: t.edits.allowCodeShifting,
              description: D(458, null),
              enum: ["always", "horizontal", "never"],
              tags: ["nextEditSuggestions"]
            },
            "editor.inlineSuggest.edits.renderSideBySide": {
              type: "string",
              default: t.edits.renderSideBySide,
              description: D(459, null),
              enum: ["auto", "never"],
              enumDescriptions: [D(460, null), D(461, null)],
              tags: ["nextEditSuggestions"]
            },
            "editor.inlineSuggest.edits.showCollapsed": {
              type: "boolean",
              default: t.edits.showCollapsed,
              description: D(462, null),
              tags: ["nextEditSuggestions"]
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            mode: gP(e.mode, this.defaultValue.mode, ["prefix", "subword", "subwordSmart"]),
            showToolbar: gP(e.showToolbar, this.defaultValue.showToolbar, ["always", "onHover", "never"]),
            suppressSuggestions: bp(e.suppressSuggestions, this.defaultValue.suppressSuggestions),
            keepOnBlur: bp(e.keepOnBlur, this.defaultValue.keepOnBlur),
            fontFamily: uoe.string(e.fontFamily, this.defaultValue.fontFamily),
            syntaxHighlightingEnabled: bp(e.syntaxHighlightingEnabled, this.defaultValue.syntaxHighlightingEnabled),
            edits: {
              enabled: bp(e.edits?.enabled, this.defaultValue.edits.enabled),
              showCollapsed: bp(e.edits?.showCollapsed, this.defaultValue.edits.showCollapsed),
              allowCodeShifting: gP(e.edits?.allowCodeShifting, this.defaultValue.edits.allowCodeShifting, ["always", "horizontal", "never"]),
              renderSideBySide: gP(e.edits?.renderSideBySide, this.defaultValue.edits.renderSideBySide, ["never", "auto"]),
              useMultiLineGhostText: bp(e.edits?.useMultiLineGhostText, this.defaultValue.edits.useMultiLineGhostText)
            }
          };
        }
      }, Geh = class extends c2 {
        constructor() {
          const t = {
            enabled: wz.bracketPairColorizationOptions.enabled,
            independentColorPoolPerBracketType: wz.bracketPairColorizationOptions.independentColorPoolPerBracketType
          };
          super(15, "bracketPairColorization", t, {
            "editor.bracketPairColorization.enabled": {
              type: "boolean",
              default: t.enabled,
              markdownDescription: D(463, null, "`#workbench.colorCustomizations#`")
            },
            "editor.bracketPairColorization.independentColorPoolPerBracketType": {
              type: "boolean",
              default: t.independentColorPoolPerBracketType,
              description: D(464, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            independentColorPoolPerBracketType: bp(e.independentColorPoolPerBracketType, this.defaultValue.independentColorPoolPerBracketType)
          };
        }
      }, qeh = class extends c2 {
        constructor() {
          const t = {
            bracketPairs: !1,
            bracketPairsHorizontal: "active",
            highlightActiveBracketPair: !0,
            indentation: !0,
            highlightActiveIndentation: !0
          };
          super(16, "guides", t, {
            "editor.guides.bracketPairs": {
              type: ["boolean", "string"],
              enum: [!0, "active", !1],
              enumDescriptions: [D(465, null), D(466, null), D(467, null)],
              default: t.bracketPairs,
              description: D(468, null)
            },
            "editor.guides.bracketPairsHorizontal": {
              type: ["boolean", "string"],
              enum: [!0, "active", !1],
              enumDescriptions: [D(469, null), D(470, null), D(471, null)],
              default: t.bracketPairsHorizontal,
              description: D(472, null)
            },
            "editor.guides.highlightActiveBracketPair": {
              type: "boolean",
              default: t.highlightActiveBracketPair,
              description: D(473, null)
            },
            "editor.guides.indentation": {
              type: "boolean",
              default: t.indentation,
              description: D(474, null)
            },
            "editor.guides.highlightActiveIndentation": {
              type: ["boolean", "string"],
              enum: [!0, "always", !1],
              enumDescriptions: [D(475, null), D(476, null), D(477, null)],
              default: t.highlightActiveIndentation,
              description: D(478, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            bracketPairs: f_n(e.bracketPairs, this.defaultValue.bracketPairs, [!0, !1, "active"]),
            bracketPairsHorizontal: f_n(e.bracketPairsHorizontal, this.defaultValue.bracketPairsHorizontal, [!0, !1, "active"]),
            highlightActiveBracketPair: bp(e.highlightActiveBracketPair, this.defaultValue.highlightActiveBracketPair),
            indentation: bp(e.indentation, this.defaultValue.indentation),
            highlightActiveIndentation: f_n(e.highlightActiveIndentation, this.defaultValue.highlightActiveIndentation, [!0, !1, "always"])
          };
        }
      }