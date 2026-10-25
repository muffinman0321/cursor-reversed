zeh = class extends c2 {
        constructor() {
          const t = {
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
          super(123, "suggest", t, {
            "editor.suggest.insertMode": {
              type: "string",
              enum: ["insert", "replace"],
              enumDescriptions: [D(479, null), D(480, null)],
              default: t.insertMode,
              description: D(481, null)
            },
            "editor.suggest.filterGraceful": {
              type: "boolean",
              default: t.filterGraceful,
              description: D(482, null)
            },
            "editor.suggest.localityBonus": {
              type: "boolean",
              default: t.localityBonus,
              description: D(483, null)
            },
            "editor.suggest.shareSuggestSelections": {
              type: "boolean",
              default: t.shareSuggestSelections,
              markdownDescription: D(484, null)
            },
            "editor.suggest.selectionMode": {
              type: "string",
              enum: ["always", "never", "whenTriggerCharacter", "whenQuickSuggestion"],
              enumDescriptions: [D(485, null), D(486, null), D(487, null), D(488, null)],
              default: t.selectionMode,
              markdownDescription: D(489, null, "`#editor.quickSuggestions#`", "`#editor.suggestOnTriggerCharacters#`")
            },
            "editor.suggest.snippetsPreventQuickSuggestions": {
              type: "boolean",
              default: t.snippetsPreventQuickSuggestions,
              description: D(490, null)
            },
            "editor.suggest.showIcons": {
              type: "boolean",
              default: t.showIcons,
              description: D(491, null)
            },
            "editor.suggest.showStatusBar": {
              type: "boolean",
              default: t.showStatusBar,
              description: D(492, null)
            },
            "editor.suggest.preview": {
              type: "boolean",
              default: t.preview,
              description: D(493, null)
            },
            "editor.suggest.showInlineDetails": {
              type: "boolean",
              default: t.showInlineDetails,
              description: D(494, null)
            },
            "editor.suggest.maxVisibleSuggestions": {
              type: "number",
              deprecationMessage: D(495, null)
            },
            "editor.suggest.filteredTypes": {
              type: "object",
              deprecationMessage: D(496, null)
            },
            "editor.suggest.showMethods": {
              type: "boolean",
              default: !0,
              markdownDescription: D(497, null)
            },
            "editor.suggest.showFunctions": {
              type: "boolean",
              default: !0,
              markdownDescription: D(498, null)
            },
            "editor.suggest.showConstructors": {
              type: "boolean",
              default: !0,
              markdownDescription: D(499, null)
            },
            "editor.suggest.showDeprecated": {
              type: "boolean",
              default: !0,
              markdownDescription: D(500, null)
            },
            "editor.suggest.matchOnWordStartOnly": {
              type: "boolean",
              default: !0,
              markdownDescription: D(501, null)
            },
            "editor.suggest.showFields": {
              type: "boolean",
              default: !0,
              markdownDescription: D(502, null)
            },
            "editor.suggest.showVariables": {
              type: "boolean",
              default: !0,
              markdownDescription: D(503, null)
            },
            "editor.suggest.showClasses": {
              type: "boolean",
              default: !0,
              markdownDescription: D(504, null)
            },
            "editor.suggest.showStructs": {
              type: "boolean",
              default: !0,
              markdownDescription: D(505, null)
            },
            "editor.suggest.showInterfaces": {
              type: "boolean",
              default: !0,
              markdownDescription: D(506, null)
            },
            "editor.suggest.showModules": {
              type: "boolean",
              default: !0,
              markdownDescription: D(507, null)
            },
            "editor.suggest.showProperties": {
              type: "boolean",
              default: !0,
              markdownDescription: D(508, null)
            },
            "editor.suggest.showEvents": {
              type: "boolean",
              default: !0,
              markdownDescription: D(509, null)
            },
            "editor.suggest.showOperators": {
              type: "boolean",
              default: !0,
              markdownDescription: D(510, null)
            },
            "editor.suggest.showUnits": {
              type: "boolean",
              default: !0,
              markdownDescription: D(511, null)
            },
            "editor.suggest.showValues": {
              type: "boolean",
              default: !0,
              markdownDescription: D(512, null)
            },
            "editor.suggest.showConstants": {
              type: "boolean",
              default: !0,
              markdownDescription: D(513, null)
            },
            "editor.suggest.showEnums": {
              type: "boolean",
              default: !0,
              markdownDescription: D(514, null)
            },
            "editor.suggest.showEnumMembers": {
              type: "boolean",
              default: !0,
              markdownDescription: D(515, null)
            },
            "editor.suggest.showKeywords": {
              type: "boolean",
              default: !0,
              markdownDescription: D(516, null)
            },
            "editor.suggest.showWords": {
              type: "boolean",
              default: !0,
              markdownDescription: D(517, null)
            },
            "editor.suggest.showColors": {
              type: "boolean",
              default: !0,
              markdownDescription: D(518, null)
            },
            "editor.suggest.showFiles": {
              type: "boolean",
              default: !0,
              markdownDescription: D(519, null)
            },
            "editor.suggest.showReferences": {
              type: "boolean",
              default: !0,
              markdownDescription: D(520, null)
            },
            "editor.suggest.showCustomcolors": {
              type: "boolean",
              default: !0,
              markdownDescription: D(521, null)
            },
            "editor.suggest.showFolders": {
              type: "boolean",
              default: !0,
              markdownDescription: D(522, null)
            },
            "editor.suggest.showTypeParameters": {
              type: "boolean",
              default: !0,
              markdownDescription: D(523, null)
            },
            "editor.suggest.showSnippets": {
              type: "boolean",
              default: !0,
              markdownDescription: D(524, null)
            },
            "editor.suggest.showUsers": {
              type: "boolean",
              default: !0,
              markdownDescription: D(525, null)
            },
            "editor.suggest.showIssues": {
              type: "boolean",
              default: !0,
              markdownDescription: D(526, null)
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            insertMode: gP(e.insertMode, this.defaultValue.insertMode, ["insert", "replace"]),
            filterGraceful: bp(e.filterGraceful, this.defaultValue.filterGraceful),
            snippetsPreventQuickSuggestions: bp(e.snippetsPreventQuickSuggestions, this.defaultValue.filterGraceful),
            localityBonus: bp(e.localityBonus, this.defaultValue.localityBonus),
            shareSuggestSelections: bp(e.shareSuggestSelections, this.defaultValue.shareSuggestSelections),
            selectionMode: gP(e.selectionMode, this.defaultValue.selectionMode, ["always", "never", "whenQuickSuggestion", "whenTriggerCharacter"]),
            showIcons: bp(e.showIcons, this.defaultValue.showIcons),
            showStatusBar: bp(e.showStatusBar, this.defaultValue.showStatusBar),
            preview: bp(e.preview, this.defaultValue.preview),
            previewMode: gP(e.previewMode, this.defaultValue.previewMode, ["prefix", "subword", "subwordSmart"]),
            showInlineDetails: bp(e.showInlineDetails, this.defaultValue.showInlineDetails),
            showMethods: bp(e.showMethods, this.defaultValue.showMethods),
            showFunctions: bp(e.showFunctions, this.defaultValue.showFunctions),
            showConstructors: bp(e.showConstructors, this.defaultValue.showConstructors),
            showDeprecated: bp(e.showDeprecated, this.defaultValue.showDeprecated),
            matchOnWordStartOnly: bp(e.matchOnWordStartOnly, this.defaultValue.matchOnWordStartOnly),
            showFields: bp(e.showFields, this.defaultValue.showFields),
            showVariables: bp(e.showVariables, this.defaultValue.showVariables),
            showClasses: bp(e.showClasses, this.defaultValue.showClasses),
            showStructs: bp(e.showStructs, this.defaultValue.showStructs),
            showInterfaces: bp(e.showInterfaces, this.defaultValue.showInterfaces),
            showModules: bp(e.showModules, this.defaultValue.showModules),
            showProperties: bp(e.showProperties, this.defaultValue.showProperties),
            showEvents: bp(e.showEvents, this.defaultValue.showEvents),
            showOperators: bp(e.showOperators, this.defaultValue.showOperators),
            showUnits: bp(e.showUnits, this.defaultValue.showUnits),
            showValues: bp(e.showValues, this.defaultValue.showValues),
            showConstants: bp(e.showConstants, this.defaultValue.showConstants),
            showEnums: bp(e.showEnums, this.defaultValue.showEnums),
            showEnumMembers: bp(e.showEnumMembers, this.defaultValue.showEnumMembers),
            showKeywords: bp(e.showKeywords, this.defaultValue.showKeywords),
            showWords: bp(e.showWords, this.defaultValue.showWords),
            showColors: bp(e.showColors, this.defaultValue.showColors),
            showFiles: bp(e.showFiles, this.defaultValue.showFiles),
            showReferences: bp(e.showReferences, this.defaultValue.showReferences),
            showFolders: bp(e.showFolders, this.defaultValue.showFolders),
            showTypeParameters: bp(e.showTypeParameters, this.defaultValue.showTypeParameters),
            showSnippets: bp(e.showSnippets, this.defaultValue.showSnippets),
            showUsers: bp(e.showUsers, this.defaultValue.showUsers),
            showIssues: bp(e.showIssues, this.defaultValue.showIssues)
          };
        }
      }, Veh = class extends c2 {
        constructor() {
          super(118, "smartSelect", {
            selectLeadingAndTrailingWhitespace: !0,
            selectSubwords: !0
          }, {
            "editor.smartSelect.selectLeadingAndTrailingWhitespace": {
              description: D(527, null),
              default: !0,
              type: "boolean"
            },
            "editor.smartSelect.selectSubwords": {
              description: D(528, null),
              default: !0,
              type: "boolean"
            }
          });
        }
        validate(t) {
          return !t || typeof t != "object" ? this.defaultValue : {
            selectLeadingAndTrailingWhitespace: bp(t.selectLeadingAndTrailingWhitespace, this.defaultValue.selectLeadingAndTrailingWhitespace),
            selectSubwords: bp(t.selectSubwords, this.defaultValue.selectSubwords)
          };
        }
      }, Keh = class extends c2 {
        constructor() {
          const t = [];
          super(135, "wordSegmenterLocales", t, {
            anyOf: [{
              description: D(529, null),
              type: "string"
            }, {
              description: D(530, null),
              type: "array",
              items: {
                type: "string"
              }
            }]
          });
        }
        validate(t) {
          if (typeof t == "string" && (t = [t]), Array.isArray(t)) {
            const e = [];
            for (const n of t) if (typeof n == "string") try {
              Intl.Segmenter.supportedLocalesOf(n).length > 0 && e.push(n);
            } catch {}
            return e;
          }
          return this.defaultValue;
        }
      }, Yeh = class extends c2 {
        constructor() {
          super(143, "wrappingIndent", 1, {
            "editor.wrappingIndent": {
              type: "string",
              enum: ["none", "same", "indent", "deepIndent"],
              enumDescriptions: [D(531, null), D(532, null), D(533, null), D(534, null)],
              description: D(535, null),
              default: "same"
            }
          });
        }
        validate(t) {
          switch (t) {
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
        compute(t, e, n) {
          return e.get(2) === 2 ? 0 : n;
        }
      }, Xeh = class extends e1t {
        constructor() {
          super(152);
        }
        compute(t, e, n) {
          const i = e.get(151);
          return {
            isDominatedByLongLines: t.isDominatedByLongLines,
            isWordWrapMinified: i.isWordWrapMinified,
            isViewportWrapping: i.isViewportWrapping,
            wrappingColumn: i.wrappingColumn
          };
        }
      }, Qeh = class extends c2 {
        constructor() {
          const t = {
            enabled: !0,
            showDropSelector: "afterDrop"
          };
          super(36, "dropIntoEditor", t, {
            "editor.dropIntoEditor.enabled": {
              type: "boolean",
              default: t.enabled,
              markdownDescription: D(536, null)
            },
            "editor.dropIntoEditor.showDropSelector": {
              type: "string",
              markdownDescription: D(537, null),
              enum: ["afterDrop", "never"],
              enumDescriptions: [D(538, null), D(539, null)],
              default: "afterDrop"
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            showDropSelector: gP(e.showDropSelector, this.defaultValue.showDropSelector, ["afterDrop", "never"])
          };
        }
      }, Zeh = class extends c2 {
        constructor() {
          const t = {
            enabled: !1,
            showPasteSelector: "afterPaste"
          };
          super(89, "pasteAs", t, {
            "editor.pasteAs.enabled": {
              type: "boolean",
              default: t.enabled,
              markdownDescription: D(540, null)
            },
            "editor.pasteAs.showPasteSelector": {
              type: "string",
              markdownDescription: D(541, null),
              enum: ["afterPaste", "never"],
              enumDescriptions: [D(542, null), D(543, null)],
              default: "afterPaste"
            }
          });
        }
        validate(t) {
          if (!t || typeof t != "object") return this.defaultValue;
          const e = t;
          return {
            enabled: bp(e.enabled, this.defaultValue.enabled),
            showPasteSelector: gP(e.showPasteSelector, this.defaultValue.showPasteSelector, ["afterPaste", "never"])
          };
        }
      }, Jeh = "Consolas, 'Courier New', monospace", eth = "Menlo, Monaco, 'Courier New', monospace", tth = "'Droid Sans Mono', 'monospace', monospace", W3 = {
        fontFamily: vr ? eth : n_ ? tth : Jeh,
        fontWeight: "normal",
        fontSize: vr ? 12 : 14,
        lineHeight: 0,
        letterSpacing: 0
      }, t1t = []