PVc = class extends RE {
        constructor() {
          const e = {
            insertMode: "insert",
            filterGraceful: !0,
            snippetsPreventQuickSuggestions: !1,
            localityBonus: !1,
            shareSuggestSelections: !1,
            selectionMode: "always",
            showIcons: !0,
            showStatusBar: !1,
            preview: !1,
            previewMode: "subwordSmart",
            showInlineDetails: !0,
            showMethods: !0,
            showFunctions: !0,
            showConstructors: !0,
            showDeprecated: !0,
            matchOnWordStartOnly: !0,
            showFields: !0,
            showVariables: !0,
            showClasses: !0,
            showStructs: !0,
            showInterfaces: !0,
            showModules: !0,
            showProperties: !0,
            showEvents: !0,
            showOperators: !0,
            showUnits: !0,
            showValues: !0,
            showConstants: !0,
            showEnums: !0,
            showEnumMembers: !0,
            showKeywords: !0,
            showWords: !0,
            showColors: !0,
            showFiles: !0,
            showReferences: !0,
            showFolders: !0,
            showTypeParameters: !0,
            showSnippets: !0,
            showUsers: !0,
            showIssues: !0
          };
          super(123, "suggest", e, {
            "editor.suggest.insertMode": {
              type: "string",
              enum: ["insert", "replace"],
              enumDescriptions: [k(479, null), k(480, null)],
              default: e.insertMode,
              description: k(481, null)
            },
            "editor.suggest.filterGraceful": {
              type: "boolean",
              default: e.filterGraceful,
              description: k(482, null)
            },
            "editor.suggest.localityBonus": {
              type: "boolean",
              default: e.localityBonus,
              description: k(483, null)
            },
            "editor.suggest.shareSuggestSelections": {
              type: "boolean",
              default: e.shareSuggestSelections,
              markdownDescription: k(484, null)
            },
            "editor.suggest.selectionMode": {
              type: "string",
              enum: ["always", "never", "whenTriggerCharacter", "whenQuickSuggestion"],
              enumDescriptions: [k(485, null), k(486, null), k(487, null), k(488, null)],
              default: e.selectionMode,
              markdownDescription: k(489, null, "`#editor.quickSuggestions#`", "`#editor.suggestOnTriggerCharacters#`")
            },
            "editor.suggest.snippetsPreventQuickSuggestions": {
              type: "boolean",
              default: e.snippetsPreventQuickSuggestions,
              description: k(490, null)
            },
            "editor.suggest.showIcons": {
              type: "boolean",
              default: e.showIcons,
              description: k(491, null)
            },
            "editor.suggest.showStatusBar": {
              type: "boolean",
              default: e.showStatusBar,
              description: k(492, null)
            },
            "editor.suggest.preview": {
              type: "boolean",
              default: e.preview,
              description: k(493, null)
            },
            "editor.suggest.showInlineDetails": {
              type: "boolean",
              default: e.showInlineDetails,
              description: k(494, null)
            },
            "editor.suggest.maxVisibleSuggestions": {
              type: "number",
              deprecationMessage: k(495, null)
            },
            "editor.suggest.filteredTypes": {
              type: "object",
              deprecationMessage: k(496, null)
            },
            "editor.suggest.showMethods": {
              type: "boolean",
              default: !0,
              markdownDescription: k(497, null)
            },
            "editor.suggest.showFunctions": {
              type: "boolean",
              default: !0,
              markdownDescription: k(498, null)
            },
            "editor.suggest.showConstructors": {
              type: "boolean",
              default: !0,
              markdownDescription: k(499, null)
            },
            "editor.suggest.showDeprecated": {
              type: "boolean",
              default: !0,
              markdownDescription: k(500, null)
            },
            "editor.suggest.matchOnWordStartOnly": {
              type: "boolean",
              default: !0,
              markdownDescription: k(501, null)
            },
            "editor.suggest.showFields": {
              type: "boolean",
              default: !0,
              markdownDescription: k(502, null)
            },
            "editor.suggest.showVariables": {
              type: "boolean",
              default: !0,
              markdownDescription: k(503, null)
            },
            "editor.suggest.showClasses": {
              type: "boolean",
              default: !0,
              markdownDescription: k(504, null)
            },
            "editor.suggest.showStructs": {
              type: "boolean",
              default: !0,
              markdownDescription: k(505, null)
            },
            "editor.suggest.showInterfaces": {
              type: "boolean",
              default: !0,
              markdownDescription: k(506, null)
            },
            "editor.suggest.showModules": {
              type: "boolean",
              default: !0,
              markdownDescription: k(507, null)
            },
            "editor.suggest.showProperties": {
              type: "boolean",
              default: !0,
              markdownDescription: k(508, null)
            },
            "editor.suggest.showEvents": {
              type: "boolean",
              default: !0,
              markdownDescription: k(509, null)
            },
            "editor.suggest.showOperators": {
              type: "boolean",
              default: !0,
              markdownDescription: k(510, null)
            },
            "editor.suggest.showUnits": {
              type: "boolean",
              default: !0,
              markdownDescription: k(511, null)
            },
            "editor.suggest.showValues": {
              type: "boolean",
              default: !0,
              markdownDescription: k(512, null)
            },
            "editor.suggest.showConstants": {
              type: "boolean",
              default: !0,
              markdownDescription: k(513, null)
            },
            "editor.suggest.showEnums": {
              type: "boolean",
              default: !0,
              markdownDescription: k(514, null)
            },
            "editor.suggest.showEnumMembers": {
              type: "boolean",
              default: !0,
              markdownDescription: k(515, null)
            },
            "editor.suggest.showKeywords": {
              type: "boolean",
              default: !0,
              markdownDescription: k(516, null)
            },
            "editor.suggest.showWords": {
              type: "boolean",
              default: !0,
              markdownDescription: k(517, null)
            },
            "editor.suggest.showColors": {
              type: "boolean",
              default: !0,
              markdownDescription: k(518, null)
            },
            "editor.suggest.showFiles": {
              type: "boolean",
              default: !0,
              markdownDescription: k(519, null)
            },
            "editor.suggest.showReferences": {
              type: "boolean",
              default: !0,
              markdownDescription: k(520, null)
            },
            "editor.suggest.showCustomcolors": {
              type: "boolean",
              default: !0,
              markdownDescription: k(521, null)
            },
            "editor.suggest.showFolders": {
              type: "boolean",
              default: !0,
              markdownDescription: k(522, null)
            },
            "editor.suggest.showTypeParameters": {
              type: "boolean",
              default: !0,
              markdownDescription: k(523, null)
            },
            "editor.suggest.showSnippets": {
              type: "boolean",
              default: !0,
              markdownDescription: k(524, null)
            },
            "editor.suggest.showUsers": {
              type: "boolean",
              default: !0,
              markdownDescription: k(525, null)
            },
            "editor.suggest.showIssues": {
              type: "boolean",
              default: !0,
              markdownDescription: k(526, null)
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            insertMode: TI(t.insertMode, this.defaultValue.insertMode, ["insert", "replace"]),
            filterGraceful: Ld(t.filterGraceful, this.defaultValue.filterGraceful),
            snippetsPreventQuickSuggestions: Ld(t.snippetsPreventQuickSuggestions, this.defaultValue.filterGraceful),
            localityBonus: Ld(t.localityBonus, this.defaultValue.localityBonus),
            shareSuggestSelections: Ld(t.shareSuggestSelections, this.defaultValue.shareSuggestSelections),
            selectionMode: TI(t.selectionMode, this.defaultValue.selectionMode, ["always", "never", "whenQuickSuggestion", "whenTriggerCharacter"]),
            showIcons: Ld(t.showIcons, this.defaultValue.showIcons),
            showStatusBar: Ld(t.showStatusBar, this.defaultValue.showStatusBar),
            preview: Ld(t.preview, this.defaultValue.preview),
            previewMode: TI(t.previewMode, this.defaultValue.previewMode, ["prefix", "subword", "subwordSmart"]),
            showInlineDetails: Ld(t.showInlineDetails, this.defaultValue.showInlineDetails),
            showMethods: Ld(t.showMethods, this.defaultValue.showMethods),
            showFunctions: Ld(t.showFunctions, this.defaultValue.showFunctions),
            showConstructors: Ld(t.showConstructors, this.defaultValue.showConstructors),
            showDeprecated: Ld(t.showDeprecated, this.defaultValue.showDeprecated),
            matchOnWordStartOnly: Ld(t.matchOnWordStartOnly, this.defaultValue.matchOnWordStartOnly),
            showFields: Ld(t.showFields, this.defaultValue.showFields),
            showVariables: Ld(t.showVariables, this.defaultValue.showVariables),
            showClasses: Ld(t.showClasses, this.defaultValue.showClasses),
            showStructs: Ld(t.showStructs, this.defaultValue.showStructs),
            showInterfaces: Ld(t.showInterfaces, this.defaultValue.showInterfaces),
            showModules: Ld(t.showModules, this.defaultValue.showModules),
            showProperties: Ld(t.showProperties, this.defaultValue.showProperties),
            showEvents: Ld(t.showEvents, this.defaultValue.showEvents),
            showOperators: Ld(t.showOperators, this.defaultValue.showOperators),
            showUnits: Ld(t.showUnits, this.defaultValue.showUnits),
            showValues: Ld(t.showValues, this.defaultValue.showValues),
            showConstants: Ld(t.showConstants, this.defaultValue.showConstants),
            showEnums: Ld(t.showEnums, this.defaultValue.showEnums),
            showEnumMembers: Ld(t.showEnumMembers, this.defaultValue.showEnumMembers),
            showKeywords: Ld(t.showKeywords, this.defaultValue.showKeywords),
            showWords: Ld(t.showWords, this.defaultValue.showWords),
            showColors: Ld(t.showColors, this.defaultValue.showColors),
            showFiles: Ld(t.showFiles, this.defaultValue.showFiles),
            showReferences: Ld(t.showReferences, this.defaultValue.showReferences),
            showFolders: Ld(t.showFolders, this.defaultValue.showFolders),
            showTypeParameters: Ld(t.showTypeParameters, this.defaultValue.showTypeParameters),
            showSnippets: Ld(t.showSnippets, this.defaultValue.showSnippets),
            showUsers: Ld(t.showUsers, this.defaultValue.showUsers),
            showIssues: Ld(t.showIssues, this.defaultValue.showIssues)
          };
        }
      }, LVc = class extends RE {
        constructor() {
          super(118, "smartSelect", {
            selectLeadingAndTrailingWhitespace: !0,
            selectSubwords: !0
          }, {
            "editor.smartSelect.selectLeadingAndTrailingWhitespace": {
              description: k(527, null),
              default: !0,
              type: "boolean"
            },
            "editor.smartSelect.selectSubwords": {
              description: k(528, null),
              default: !0,
              type: "boolean"
            }
          });
        }
        validate(e) {
          return !e || typeof e != "object" ? this.defaultValue : {
            selectLeadingAndTrailingWhitespace: Ld(e.selectLeadingAndTrailingWhitespace, this.defaultValue.selectLeadingAndTrailingWhitespace),
            selectSubwords: Ld(e.selectSubwords, this.defaultValue.selectSubwords)
          };
        }
      }, NVc = class extends RE {
        constructor() {
          const e = [];
          super(135, "wordSegmenterLocales", e, {
            anyOf: [{
              description: k(529, null),
              type: "string"
            }, {
              description: k(530, null),
              type: "array",
              items: {
                type: "string"
              }
            }]
          });
        }
        validate(e) {
          if (typeof e == "string" && (e = [e]), Array.isArray(e)) {
            const t = [];
            for (const n of e) if (typeof n == "string") try {
              Intl.Segmenter.supportedLocalesOf(n).length > 0 && t.push(n);
            } catch {}
            return t;
          }
          return this.defaultValue;
        }
      }, OVc = class extends RE {
        constructor() {
          super(143, "wrappingIndent", 1, {
            "editor.wrappingIndent": {
              type: "string",
              enum: ["none", "same", "indent", "deepIndent"],
              enumDescriptions: [k(531, null), k(532, null), k(533, null), k(534, null)],
              description: k(535, null),
              default: "same"
            }
          });
        }
        validate(e) {
          switch (e) {
            case "none":
              return 0;
            case "same":
              return 1;
            case "indent":
              return 2;
            case "deepIndent":
              return 3;
          }
          return 1;
        }
        compute(e, t, n) {
          return t.get(2) === 2 ? 0 : n;
        }
      }, FVc = class extends RYe {
        constructor() {
          super(152);
        }
        compute(e, t, n) {
          const i = t.get(151);
          return {
            isDominatedByLongLines: e.isDominatedByLongLines,
            isWordWrapMinified: i.isWordWrapMinified,
            isViewportWrapping: i.isViewportWrapping,
            wrappingColumn: i.wrappingColumn
          };
        }
      }, BVc = class extends RE {
        constructor() {
          const e = {
            enabled: !0,
            showDropSelector: "afterDrop"
          };
          super(36, "dropIntoEditor", e, {
            "editor.dropIntoEditor.enabled": {
              type: "boolean",
              default: e.enabled,
              markdownDescription: k(536, null)
            },
            "editor.dropIntoEditor.showDropSelector": {
              type: "string",
              markdownDescription: k(537, null),
              enum: ["afterDrop", "never"],
              enumDescriptions: [k(538, null), k(539, null)],
              default: "afterDrop"
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            showDropSelector: TI(t.showDropSelector, this.defaultValue.showDropSelector, ["afterDrop", "never"])
          };
        }
      }, UVc = class extends RE {
        constructor() {
          const e = {
            enabled: !1,
            showPasteSelector: "afterPaste"
          };
          super(89, "pasteAs", e, {
            "editor.pasteAs.enabled": {
              type: "boolean",
              default: e.enabled,
              markdownDescription: k(540, null)
            },
            "editor.pasteAs.showPasteSelector": {
              type: "string",
              markdownDescription: k(541, null),
              enum: ["afterPaste", "never"],
              enumDescriptions: [k(542, null), k(543, null)],
              default: "afterPaste"
            }
          });
        }
        validate(e) {
          if (!e || typeof e != "object") return this.defaultValue;
          const t = e;
          return {
            enabled: Ld(t.enabled, this.defaultValue.enabled),
            showPasteSelector: TI(t.showPasteSelector, this.defaultValue.showPasteSelector, ["afterPaste", "never"])
          };
        }
      }, $Vc = "Consolas, 'Courier New', monospace", HVc = "Menlo, Monaco, 'Courier New', monospace", WVc = "'Droid Sans Mono', 'monospace', monospace", _A = {
        fontFamily: Di ? HVc : ff ? WVc : $Vc,
        fontWeight: "normal",
        fontSize: Di ? 12 : 14,
        lineHeight: 0,
        letterSpacing: 0
      }, MYe = []