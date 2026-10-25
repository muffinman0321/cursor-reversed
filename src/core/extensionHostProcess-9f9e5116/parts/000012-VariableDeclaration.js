var oRe = class extends In {
    constructor() {
      const e = {
        vertical: xc.Auto,
        horizontal: xc.Auto,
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
          enumDescriptions: [h(431, null), h(432, null), h(433, null)],
          default: "auto",
          description: h(434, null)
        },
        "editor.scrollbar.horizontal": {
          type: "string",
          enum: ["auto", "visible", "hidden"],
          enumDescriptions: [h(435, null), h(436, null), h(437, null)],
          default: "auto",
          description: h(438, null)
        },
        "editor.scrollbar.verticalScrollbarSize": {
          type: "number",
          default: e.verticalScrollbarSize,
          description: h(439, null)
        },
        "editor.scrollbar.horizontalScrollbarSize": {
          type: "number",
          default: e.horizontalScrollbarSize,
          description: h(440, null)
        },
        "editor.scrollbar.scrollByPage": {
          type: "boolean",
          default: e.scrollByPage,
          description: h(441, null)
        },
        "editor.scrollbar.ignoreHorizontalScrollbarInContentHeight": {
          type: "boolean",
          default: e.ignoreHorizontalScrollbarInContentHeight,
          description: h(442, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e,
        a = Tn.clampedInt(n.horizontalScrollbarSize, this.defaultValue.horizontalScrollbarSize, 0, 1e3),
        r = Tn.clampedInt(n.verticalScrollbarSize, this.defaultValue.verticalScrollbarSize, 0, 1e3);
      return {
        arrowSize: Tn.clampedInt(n.arrowSize, this.defaultValue.arrowSize, 0, 1e3),
        vertical: d5(n.vertical, this.defaultValue.vertical),
        horizontal: d5(n.horizontal, this.defaultValue.horizontal),
        useShadows: fe(n.useShadows, this.defaultValue.useShadows),
        verticalHasArrows: fe(n.verticalHasArrows, this.defaultValue.verticalHasArrows),
        horizontalHasArrows: fe(n.horizontalHasArrows, this.defaultValue.horizontalHasArrows),
        handleMouseWheel: fe(n.handleMouseWheel, this.defaultValue.handleMouseWheel),
        ignoreVerticalScrolling: fe(n.ignoreVerticalScrolling, this.defaultValue.ignoreVerticalScrolling),
        alwaysConsumeMouseWheel: fe(n.alwaysConsumeMouseWheel, this.defaultValue.alwaysConsumeMouseWheel),
        horizontalScrollbarSize: a,
        horizontalSliderSize: Tn.clampedInt(n.horizontalSliderSize, a, 0, 1e3),
        verticalScrollbarSize: r,
        verticalSliderSize: Tn.clampedInt(n.verticalSliderSize, r, 0, 1e3),
        scrollByPage: fe(n.scrollByPage, this.defaultValue.scrollByPage),
        ignoreHorizontalScrollbarInContentHeight: fe(n.ignoreHorizontalScrollbarInContentHeight, this.defaultValue.ignoreHorizontalScrollbarInContentHeight)
      };
    }
  },
  es = "inUntrustedWorkspace",
  Hl = {
    allowedCharacters: "editor.unicodeHighlight.allowedCharacters",
    invisibleCharacters: "editor.unicodeHighlight.invisibleCharacters",
    nonBasicASCII: "editor.unicodeHighlight.nonBasicASCII",
    ambiguousCharacters: "editor.unicodeHighlight.ambiguousCharacters",
    includeComments: "editor.unicodeHighlight.includeComments",
    includeStrings: "editor.unicodeHighlight.includeStrings",
    allowedLocales: "editor.unicodeHighlight.allowedLocales"
  },
  iRe = class extends In {
    constructor() {
      const e = {
        nonBasicASCII: es,
        invisibleCharacters: !0,
        ambiguousCharacters: !0,
        includeComments: es,
        includeStrings: !0,
        allowedCharacters: {},
        allowedLocales: {
          _os: !0,
          _vscode: !0
        }
      };
      super(130, "unicodeHighlight", e, {
        [Hl.nonBasicASCII]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, es],
          default: e.nonBasicASCII,
          description: h(443, null)
        },
        [Hl.invisibleCharacters]: {
          restricted: !0,
          type: "boolean",
          default: e.invisibleCharacters,
          description: h(444, null)
        },
        [Hl.ambiguousCharacters]: {
          restricted: !0,
          type: "boolean",
          default: e.ambiguousCharacters,
          description: h(445, null)
        },
        [Hl.includeComments]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, es],
          default: e.includeComments,
          description: h(446, null)
        },
        [Hl.includeStrings]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, es],
          default: e.includeStrings,
          description: h(447, null)
        },
        [Hl.allowedCharacters]: {
          restricted: !0,
          type: "object",
          default: e.allowedCharacters,
          description: h(448, null),
          additionalProperties: {
            type: "boolean"
          }
        },
        [Hl.allowedLocales]: {
          restricted: !0,
          type: "object",
          additionalProperties: {
            type: "boolean"
          },
          default: e.allowedLocales,
          description: h(449, null)
        }
      });
    }
    applyUpdate(e, n) {
      let a = !1;
      n.allowedCharacters && e && (Kt(e.allowedCharacters, n.allowedCharacters) || (e = {
        ...e,
        allowedCharacters: n.allowedCharacters
      }, a = !0)), n.allowedLocales && e && (Kt(e.allowedLocales, n.allowedLocales) || (e = {
        ...e,
        allowedLocales: n.allowedLocales
      }, a = !0));
      const r = super.applyUpdate(e, n);
      return a ? new Vh(r.newValue, !0) : r;
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        nonBasicASCII: qc(n.nonBasicASCII, es, [!0, !1, es]),
        invisibleCharacters: fe(n.invisibleCharacters, this.defaultValue.invisibleCharacters),
        ambiguousCharacters: fe(n.ambiguousCharacters, this.defaultValue.ambiguousCharacters),
        includeComments: qc(n.includeComments, es, [!0, !1, es]),
        includeStrings: qc(n.includeStrings, es, [!0, !1, es]),
        allowedCharacters: this.validateBooleanMap(e.allowedCharacters, this.defaultValue.allowedCharacters),
        allowedLocales: this.validateBooleanMap(e.allowedLocales, this.defaultValue.allowedLocales)
      };
    }
    validateBooleanMap(e, n) {
      if (typeof e != "object" || !e) return n;
      const a = {};
      for (const [r, s] of Object.entries(e)) s === !0 && (a[r] = !0);
      return a;
    }
  },
  lRe = class extends In {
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
          description: h(450, null)
        },
        "editor.inlineSuggest.showToolbar": {
          type: "string",
          default: e.showToolbar,
          enum: ["always", "onHover", "never"],
          enumDescriptions: [h(451, null), h(452, null), h(453, null)],
          description: h(454, null)
        },
        "editor.inlineSuggest.syntaxHighlightingEnabled": {
          type: "boolean",
          default: e.syntaxHighlightingEnabled,
          description: h(455, null)
        },
        "editor.inlineSuggest.suppressSuggestions": {
          type: "boolean",
          default: e.suppressSuggestions,
          description: h(456, null)
        },
        "editor.inlineSuggest.fontFamily": {
          type: "string",
          default: e.fontFamily,
          description: h(457, null)
        },
        "editor.inlineSuggest.edits.allowCodeShifting": {
          type: "string",
          default: e.edits.allowCodeShifting,
          description: h(458, null),
          enum: ["always", "horizontal", "never"],
          tags: ["nextEditSuggestions"]
        },
        "editor.inlineSuggest.edits.renderSideBySide": {
          type: "string",
          default: e.edits.renderSideBySide,
          description: h(459, null),
          enum: ["auto", "never"],
          enumDescriptions: [h(460, null), h(461, null)],
          tags: ["nextEditSuggestions"]
        },
        "editor.inlineSuggest.edits.showCollapsed": {
          type: "boolean",
          default: e.edits.showCollapsed,
          description: h(462, null),
          tags: ["nextEditSuggestions"]
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        mode: bn(n.mode, this.defaultValue.mode, ["prefix", "subword", "subwordSmart"]),
        showToolbar: bn(n.showToolbar, this.defaultValue.showToolbar, ["always", "onHover", "never"]),
        suppressSuggestions: fe(n.suppressSuggestions, this.defaultValue.suppressSuggestions),
        keepOnBlur: fe(n.keepOnBlur, this.defaultValue.keepOnBlur),
        fontFamily: St.string(n.fontFamily, this.defaultValue.fontFamily),
        syntaxHighlightingEnabled: fe(n.syntaxHighlightingEnabled, this.defaultValue.syntaxHighlightingEnabled),
        edits: {
          enabled: fe(n.edits?.enabled, this.defaultValue.edits.enabled),
          showCollapsed: fe(n.edits?.showCollapsed, this.defaultValue.edits.showCollapsed),
          allowCodeShifting: bn(n.edits?.allowCodeShifting, this.defaultValue.edits.allowCodeShifting, ["always", "horizontal", "never"]),
          renderSideBySide: bn(n.edits?.renderSideBySide, this.defaultValue.edits.renderSideBySide, ["never", "auto"]),
          useMultiLineGhostText: fe(n.edits?.useMultiLineGhostText, this.defaultValue.edits.useMultiLineGhostText)
        }
      };
    }
  },
  mRe = class extends In {
    constructor() {
      const e = {
        enabled: r5.bracketPairColorizationOptions.enabled,
        independentColorPoolPerBracketType: r5.bracketPairColorizationOptions.independentColorPoolPerBracketType
      };
      super(15, "bracketPairColorization", e, {
        "editor.bracketPairColorization.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: h(463, null, "`#workbench.colorCustomizations#`")
        },
        "editor.bracketPairColorization.independentColorPoolPerBracketType": {
          type: "boolean",
          default: e.independentColorPoolPerBracketType,
          description: h(464, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        independentColorPoolPerBracketType: fe(n.independentColorPoolPerBracketType, this.defaultValue.independentColorPoolPerBracketType)
      };
    }
  },
  cRe = class extends In {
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
          enumDescriptions: [h(465, null), h(466, null), h(467, null)],
          default: e.bracketPairs,
          description: h(468, null)
        },
        "editor.guides.bracketPairsHorizontal": {
          type: ["boolean", "string"],
          enum: [!0, "active", !1],
          enumDescriptions: [h(469, null), h(470, null), h(471, null)],
          default: e.bracketPairsHorizontal,
          description: h(472, null)
        },
        "editor.guides.highlightActiveBracketPair": {
          type: "boolean",
          default: e.highlightActiveBracketPair,
          description: h(473, null)
        },
        "editor.guides.indentation": {
          type: "boolean",
          default: e.indentation,
          description: h(474, null)
        },
        "editor.guides.highlightActiveIndentation": {
          type: ["boolean", "string"],
          enum: [!0, "always", !1],
          enumDescriptions: [h(475, null), h(476, null), h(477, null)],
          default: e.highlightActiveIndentation,
          description: h(478, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        bracketPairs: qc(n.bracketPairs, this.defaultValue.bracketPairs, [!0, !1, "active"]),
        bracketPairsHorizontal: qc(n.bracketPairsHorizontal, this.defaultValue.bracketPairsHorizontal, [!0, !1, "active"]),
        highlightActiveBracketPair: fe(n.highlightActiveBracketPair, this.defaultValue.highlightActiveBracketPair),
        indentation: fe(n.indentation, this.defaultValue.indentation),
        highlightActiveIndentation: qc(n.highlightActiveIndentation, this.defaultValue.highlightActiveIndentation, [!0, !1, "always"])
      };
    }
  };
function qc(e, n, a) {
  const r = a.indexOf(e);
  return r === -1 ? n : a[r];
}
var dRe = class extends In {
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
          enumDescriptions: [h(479, null), h(480, null)],
          default: e.insertMode,
          description: h(481, null)
        },
        "editor.suggest.filterGraceful": {
          type: "boolean",
          default: e.filterGraceful,
          description: h(482, null)
        },
        "editor.suggest.localityBonus": {
          type: "boolean",
          default: e.localityBonus,
          description: h(483, null)
        },
        "editor.suggest.shareSuggestSelections": {
          type: "boolean",
          default: e.shareSuggestSelections,
          markdownDescription: h(484, null)
        },
        "editor.suggest.selectionMode": {
          type: "string",
          enum: ["always", "never", "whenTriggerCharacter", "whenQuickSuggestion"],
          enumDescriptions: [h(485, null), h(486, null), h(487, null), h(488, null)],
          default: e.selectionMode,
          markdownDescription: h(489, null, "`#editor.quickSuggestions#`", "`#editor.suggestOnTriggerCharacters#`")
        },
        "editor.suggest.snippetsPreventQuickSuggestions": {
          type: "boolean",
          default: e.snippetsPreventQuickSuggestions,
          description: h(490, null)
        },
        "editor.suggest.showIcons": {
          type: "boolean",
          default: e.showIcons,
          description: h(491, null)
        },
        "editor.suggest.showStatusBar": {
          type: "boolean",
          default: e.showStatusBar,
          description: h(492, null)
        },
        "editor.suggest.preview": {
          type: "boolean",
          default: e.preview,
          description: h(493, null)
        },
        "editor.suggest.showInlineDetails": {
          type: "boolean",
          default: e.showInlineDetails,
          description: h(494, null)
        },
        "editor.suggest.maxVisibleSuggestions": {
          type: "number",
          deprecationMessage: h(495, null)
        },
        "editor.suggest.filteredTypes": {
          type: "object",
          deprecationMessage: h(496, null)
        },
        "editor.suggest.showMethods": {
          type: "boolean",
          default: !0,
          markdownDescription: h(497, null)
        },
        "editor.suggest.showFunctions": {
          type: "boolean",
          default: !0,
          markdownDescription: h(498, null)
        },
        "editor.suggest.showConstructors": {
          type: "boolean",
          default: !0,
          markdownDescription: h(499, null)
        },
        "editor.suggest.showDeprecated": {
          type: "boolean",
          default: !0,
          markdownDescription: h(500, null)
        },
        "editor.suggest.matchOnWordStartOnly": {
          type: "boolean",
          default: !0,
          markdownDescription: h(501, null)
        },
        "editor.suggest.showFields": {
          type: "boolean",
          default: !0,
          markdownDescription: h(502, null)
        },
        "editor.suggest.showVariables": {
          type: "boolean",
          default: !0,
          markdownDescription: h(503, null)
        },
        "editor.suggest.showClasses": {
          type: "boolean",
          default: !0,
          markdownDescription: h(504, null)
        },
        "editor.suggest.showStructs": {
          type: "boolean",
          default: !0,
          markdownDescription: h(505, null)
        },
        "editor.suggest.showInterfaces": {
          type: "boolean",
          default: !0,
          markdownDescription: h(506, null)
        },
        "editor.suggest.showModules": {
          type: "boolean",
          default: !0,
          markdownDescription: h(507, null)
        },
        "editor.suggest.showProperties": {
          type: "boolean",
          default: !0,
          markdownDescription: h(508, null)
        },
        "editor.suggest.showEvents": {
          type: "boolean",
          default: !0,
          markdownDescription: h(509, null)
        },
        "editor.suggest.showOperators": {
          type: "boolean",
          default: !0,
          markdownDescription: h(510, null)
        },
        "editor.suggest.showUnits": {
          type: "boolean",
          default: !0,
          markdownDescription: h(511, null)
        },
        "editor.suggest.showValues": {
          type: "boolean",
          default: !0,
          markdownDescription: h(512, null)
        },
        "editor.suggest.showConstants": {
          type: "boolean",
          default: !0,
          markdownDescription: h(513, null)
        },
        "editor.suggest.showEnums": {
          type: "boolean",
          default: !0,
          markdownDescription: h(514, null)
        },
        "editor.suggest.showEnumMembers": {
          type: "boolean",
          default: !0,
          markdownDescription: h(515, null)
        },
        "editor.suggest.showKeywords": {
          type: "boolean",
          default: !0,
          markdownDescription: h(516, null)
        },
        "editor.suggest.showWords": {
          type: "boolean",
          default: !0,
          markdownDescription: h(517, null)
        },
        "editor.suggest.showColors": {
          type: "boolean",
          default: !0,
          markdownDescription: h(518, null)
        },
        "editor.suggest.showFiles": {
          type: "boolean",
          default: !0,
          markdownDescription: h(519, null)
        },
        "editor.suggest.showReferences": {
          type: "boolean",
          default: !0,
          markdownDescription: h(520, null)
        },
        "editor.suggest.showCustomcolors": {
          type: "boolean",
          default: !0,
          markdownDescription: h(521, null)
        },
        "editor.suggest.showFolders": {
          type: "boolean",
          default: !0,
          markdownDescription: h(522, null)
        },
        "editor.suggest.showTypeParameters": {
          type: "boolean",
          default: !0,
          markdownDescription: h(523, null)
        },
        "editor.suggest.showSnippets": {
          type: "boolean",
          default: !0,
          markdownDescription: h(524, null)
        },
        "editor.suggest.showUsers": {
          type: "boolean",
          default: !0,
          markdownDescription: h(525, null)
        },
        "editor.suggest.showIssues": {
          type: "boolean",
          default: !0,
          markdownDescription: h(526, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        insertMode: bn(n.insertMode, this.defaultValue.insertMode, ["insert", "replace"]),
        filterGraceful: fe(n.filterGraceful, this.defaultValue.filterGraceful),
        snippetsPreventQuickSuggestions: fe(n.snippetsPreventQuickSuggestions, this.defaultValue.filterGraceful),
        localityBonus: fe(n.localityBonus, this.defaultValue.localityBonus),
        shareSuggestSelections: fe(n.shareSuggestSelections, this.defaultValue.shareSuggestSelections),
        selectionMode: bn(n.selectionMode, this.defaultValue.selectionMode, ["always", "never", "whenQuickSuggestion", "whenTriggerCharacter"]),
        showIcons: fe(n.showIcons, this.defaultValue.showIcons),
        showStatusBar: fe(n.showStatusBar, this.defaultValue.showStatusBar),
        preview: fe(n.preview, this.defaultValue.preview),
        previewMode: bn(n.previewMode, this.defaultValue.previewMode, ["prefix", "subword", "subwordSmart"]),
        showInlineDetails: fe(n.showInlineDetails, this.defaultValue.showInlineDetails),
        showMethods: fe(n.showMethods, this.defaultValue.showMethods),
        showFunctions: fe(n.showFunctions, this.defaultValue.showFunctions),
        showConstructors: fe(n.showConstructors, this.defaultValue.showConstructors),
        showDeprecated: fe(n.showDeprecated, this.defaultValue.showDeprecated),
        matchOnWordStartOnly: fe(n.matchOnWordStartOnly, this.defaultValue.matchOnWordStartOnly),
        showFields: fe(n.showFields, this.defaultValue.showFields),
        showVariables: fe(n.showVariables, this.defaultValue.showVariables),
        showClasses: fe(n.showClasses, this.defaultValue.showClasses),
        showStructs: fe(n.showStructs, this.defaultValue.showStructs),
        showInterfaces: fe(n.showInterfaces, this.defaultValue.showInterfaces),
        showModules: fe(n.showModules, this.defaultValue.showModules),
        showProperties: fe(n.showProperties, this.defaultValue.showProperties),
        showEvents: fe(n.showEvents, this.defaultValue.showEvents),
        showOperators: fe(n.showOperators, this.defaultValue.showOperators),
        showUnits: fe(n.showUnits, this.defaultValue.showUnits),
        showValues: fe(n.showValues, this.defaultValue.showValues),
        showConstants: fe(n.showConstants, this.defaultValue.showConstants),
        showEnums: fe(n.showEnums, this.defaultValue.showEnums),
        showEnumMembers: fe(n.showEnumMembers, this.defaultValue.showEnumMembers),
        showKeywords: fe(n.showKeywords, this.defaultValue.showKeywords),
        showWords: fe(n.showWords, this.defaultValue.showWords),
        showColors: fe(n.showColors, this.defaultValue.showColors),
        showFiles: fe(n.showFiles, this.defaultValue.showFiles),
        showReferences: fe(n.showReferences, this.defaultValue.showReferences),
        showFolders: fe(n.showFolders, this.defaultValue.showFolders),
        showTypeParameters: fe(n.showTypeParameters, this.defaultValue.showTypeParameters),
        showSnippets: fe(n.showSnippets, this.defaultValue.showSnippets),
        showUsers: fe(n.showUsers, this.defaultValue.showUsers),
        showIssues: fe(n.showIssues, this.defaultValue.showIssues)
      };
    }
  },
  uRe = class extends In {
    constructor() {
      super(118, "smartSelect", {
        selectLeadingAndTrailingWhitespace: !0,
        selectSubwords: !0
      }, {
        "editor.smartSelect.selectLeadingAndTrailingWhitespace": {
          description: h(527, null),
          default: !0,
          type: "boolean"
        },
        "editor.smartSelect.selectSubwords": {
          description: h(528, null),
          default: !0,
          type: "boolean"
        }
      });
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : {
        selectLeadingAndTrailingWhitespace: fe(e.selectLeadingAndTrailingWhitespace, this.defaultValue.selectLeadingAndTrailingWhitespace),
        selectSubwords: fe(e.selectSubwords, this.defaultValue.selectSubwords)
      };
    }
  },
  pRe = class extends In {
    constructor() {
      const e = [];
      super(135, "wordSegmenterLocales", e, {
        anyOf: [{
          description: h(529, null),
          type: "string"
        }, {
          description: h(530, null),
          type: "array",
          items: {
            type: "string"
          }
        }]
      });
    }
    validate(e) {
      if (typeof e == "string" && (e = [e]), Array.isArray(e)) {
        const n = [];
        for (const a of e) if (typeof a == "string") try {
          Intl.Segmenter.supportedLocalesOf(a).length > 0 && n.push(a);
        } catch {}
        return n;
      }
      return this.defaultValue;
    }
  },
  _Re = class extends In {
    constructor() {
      super(143, "wrappingIndent", 1, {
        "editor.wrappingIndent": {
          type: "string",
          enum: ["none", "same", "indent", "deepIndent"],
          enumDescriptions: [h(531, null), h(532, null), h(533, null), h(534, null)],
          description: h(535, null),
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
    compute(e, n, a) {
      return n.get(2) === 2 ? 0 : a;
    }
  },
  TRe = class extends ql {
    constructor() {
      super(152);
    }
    compute(e, n, a) {
      const r = n.get(151);
      return {
        isDominatedByLongLines: e.isDominatedByLongLines,
        isWordWrapMinified: r.isWordWrapMinified,
        isViewportWrapping: r.isViewportWrapping,
        wrappingColumn: r.wrappingColumn
      };
    }
  },
  gRe = class extends In {
    constructor() {
      const e = {
        enabled: !0,
        showDropSelector: "afterDrop"
      };
      super(36, "dropIntoEditor", e, {
        "editor.dropIntoEditor.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: h(536, null)
        },
        "editor.dropIntoEditor.showDropSelector": {
          type: "string",
          markdownDescription: h(537, null),
          enum: ["afterDrop", "never"],
          enumDescriptions: [h(538, null), h(539, null)],
          default: "afterDrop"
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        showDropSelector: bn(n.showDropSelector, this.defaultValue.showDropSelector, ["afterDrop", "never"])
      };
    }
  },
  kRe = class extends In {
    constructor() {
      const e = {
        enabled: !1,
        showPasteSelector: "afterPaste"
      };
      super(89, "pasteAs", e, {
        "editor.pasteAs.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: h(540, null)
        },
        "editor.pasteAs.showPasteSelector": {
          type: "string",
          markdownDescription: h(541, null),
          enum: ["afterPaste", "never"],
          enumDescriptions: [h(542, null), h(543, null)],
          default: "afterPaste"
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const n = e;
      return {
        enabled: fe(n.enabled, this.defaultValue.enabled),
        showPasteSelector: bn(n.showPasteSelector, this.defaultValue.showPasteSelector, ["afterPaste", "never"])
      };
    }
  },
  vRe = "Consolas, 'Courier New', monospace",
  hRe = "Menlo, Monaco, 'Courier New', monospace",
  fRe = "'Droid Sans Mono', 'monospace', monospace",
  Ao = {
    fontFamily: Ia ? hRe : oa ? fRe : vRe,
    fontWeight: "normal",
    fontSize: Ia ? 12 : 14,
    lineHeight: 0,
    letterSpacing: 0
  },
  ERe = [];
function z(e) {
  return ERe[e.id] = e, e;
}