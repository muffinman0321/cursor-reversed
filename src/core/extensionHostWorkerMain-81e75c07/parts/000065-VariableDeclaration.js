var EditorScrollbar = class extends BaseEditorOption {
    constructor() {
      const e = {
        vertical: ScrollbarVisibility.Auto,
        horizontal: ScrollbarVisibility.Auto,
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
          enumDescriptions: [localize(431, null), localize(432, null), localize(433, null)],
          default: "auto",
          description: localize(434, null)
        },
        "editor.scrollbar.horizontal": {
          type: "string",
          enum: ["auto", "visible", "hidden"],
          enumDescriptions: [localize(435, null), localize(436, null), localize(437, null)],
          default: "auto",
          description: localize(438, null)
        },
        "editor.scrollbar.verticalScrollbarSize": {
          type: "number",
          default: e.verticalScrollbarSize,
          description: localize(439, null)
        },
        "editor.scrollbar.horizontalScrollbarSize": {
          type: "number",
          default: e.horizontalScrollbarSize,
          description: localize(440, null)
        },
        "editor.scrollbar.scrollByPage": {
          type: "boolean",
          default: e.scrollByPage,
          description: localize(441, null)
        },
        "editor.scrollbar.ignoreHorizontalScrollbarInContentHeight": {
          type: "boolean",
          default: e.ignoreHorizontalScrollbarInContentHeight,
          description: localize(442, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e,
        n = EditorIntOption.clampedInt(a.horizontalScrollbarSize, this.defaultValue.horizontalScrollbarSize, 0, 1e3),
        t = EditorIntOption.clampedInt(a.verticalScrollbarSize, this.defaultValue.verticalScrollbarSize, 0, 1e3);
      return {
        arrowSize: EditorIntOption.clampedInt(a.arrowSize, this.defaultValue.arrowSize, 0, 1e3),
        vertical: _scrollbarVisibilityFromString(a.vertical, this.defaultValue.vertical),
        horizontal: _scrollbarVisibilityFromString(a.horizontal, this.defaultValue.horizontal),
        useShadows: boolean(a.useShadows, this.defaultValue.useShadows),
        verticalHasArrows: boolean(a.verticalHasArrows, this.defaultValue.verticalHasArrows),
        horizontalHasArrows: boolean(a.horizontalHasArrows, this.defaultValue.horizontalHasArrows),
        handleMouseWheel: boolean(a.handleMouseWheel, this.defaultValue.handleMouseWheel),
        ignoreVerticalScrolling: boolean(a.ignoreVerticalScrolling, this.defaultValue.ignoreVerticalScrolling),
        alwaysConsumeMouseWheel: boolean(a.alwaysConsumeMouseWheel, this.defaultValue.alwaysConsumeMouseWheel),
        horizontalScrollbarSize: n,
        horizontalSliderSize: EditorIntOption.clampedInt(a.horizontalSliderSize, n, 0, 1e3),
        verticalScrollbarSize: t,
        verticalSliderSize: EditorIntOption.clampedInt(a.verticalSliderSize, t, 0, 1e3),
        scrollByPage: boolean(a.scrollByPage, this.defaultValue.scrollByPage),
        ignoreHorizontalScrollbarInContentHeight: boolean(a.ignoreHorizontalScrollbarInContentHeight, this.defaultValue.ignoreHorizontalScrollbarInContentHeight)
      };
    }
  },
  inUntrustedWorkspace = "inUntrustedWorkspace",
  unicodeHighlightConfigKeys = {
    allowedCharacters: "editor.unicodeHighlight.allowedCharacters",
    invisibleCharacters: "editor.unicodeHighlight.invisibleCharacters",
    nonBasicASCII: "editor.unicodeHighlight.nonBasicASCII",
    ambiguousCharacters: "editor.unicodeHighlight.ambiguousCharacters",
    includeComments: "editor.unicodeHighlight.includeComments",
    includeStrings: "editor.unicodeHighlight.includeStrings",
    allowedLocales: "editor.unicodeHighlight.allowedLocales"
  },
  UnicodeHighlight = class extends BaseEditorOption {
    constructor() {
      const e = {
        nonBasicASCII: inUntrustedWorkspace,
        invisibleCharacters: !0,
        ambiguousCharacters: !0,
        includeComments: inUntrustedWorkspace,
        includeStrings: !0,
        allowedCharacters: {},
        allowedLocales: {
          _os: !0,
          _vscode: !0
        }
      };
      super(130, "unicodeHighlight", e, {
        [unicodeHighlightConfigKeys.nonBasicASCII]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, inUntrustedWorkspace],
          default: e.nonBasicASCII,
          description: localize(443, null)
        },
        [unicodeHighlightConfigKeys.invisibleCharacters]: {
          restricted: !0,
          type: "boolean",
          default: e.invisibleCharacters,
          description: localize(444, null)
        },
        [unicodeHighlightConfigKeys.ambiguousCharacters]: {
          restricted: !0,
          type: "boolean",
          default: e.ambiguousCharacters,
          description: localize(445, null)
        },
        [unicodeHighlightConfigKeys.includeComments]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, inUntrustedWorkspace],
          default: e.includeComments,
          description: localize(446, null)
        },
        [unicodeHighlightConfigKeys.includeStrings]: {
          restricted: !0,
          type: ["boolean", "string"],
          enum: [!0, !1, inUntrustedWorkspace],
          default: e.includeStrings,
          description: localize(447, null)
        },
        [unicodeHighlightConfigKeys.allowedCharacters]: {
          restricted: !0,
          type: "object",
          default: e.allowedCharacters,
          description: localize(448, null),
          additionalProperties: {
            type: "boolean"
          }
        },
        [unicodeHighlightConfigKeys.allowedLocales]: {
          restricted: !0,
          type: "object",
          additionalProperties: {
            type: "boolean"
          },
          default: e.allowedLocales,
          description: localize(449, null)
        }
      });
    }
    applyUpdate(e, a) {
      let n = !1;
      a.allowedCharacters && e && (equals2(e.allowedCharacters, a.allowedCharacters) || (e = {
        ...e,
        allowedCharacters: a.allowedCharacters
      }, n = !0)), a.allowedLocales && e && (equals2(e.allowedLocales, a.allowedLocales) || (e = {
        ...e,
        allowedLocales: a.allowedLocales
      }, n = !0));
      const t = super.applyUpdate(e, a);
      return n ? new ApplyUpdateResult(t.newValue, !0) : t;
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        nonBasicASCII: primitiveSet(a.nonBasicASCII, inUntrustedWorkspace, [!0, !1, inUntrustedWorkspace]),
        invisibleCharacters: boolean(a.invisibleCharacters, this.defaultValue.invisibleCharacters),
        ambiguousCharacters: boolean(a.ambiguousCharacters, this.defaultValue.ambiguousCharacters),
        includeComments: primitiveSet(a.includeComments, inUntrustedWorkspace, [!0, !1, inUntrustedWorkspace]),
        includeStrings: primitiveSet(a.includeStrings, inUntrustedWorkspace, [!0, !1, inUntrustedWorkspace]),
        allowedCharacters: this.validateBooleanMap(e.allowedCharacters, this.defaultValue.allowedCharacters),
        allowedLocales: this.validateBooleanMap(e.allowedLocales, this.defaultValue.allowedLocales)
      };
    }
    validateBooleanMap(e, a) {
      if (typeof e != "object" || !e) return a;
      const n = {};
      for (const [t, s] of Object.entries(e)) s === !0 && (n[t] = !0);
      return n;
    }
  },
  InlineEditorSuggest = class extends BaseEditorOption {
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
          description: localize(450, null)
        },
        "editor.inlineSuggest.showToolbar": {
          type: "string",
          default: e.showToolbar,
          enum: ["always", "onHover", "never"],
          enumDescriptions: [localize(451, null), localize(452, null), localize(453, null)],
          description: localize(454, null)
        },
        "editor.inlineSuggest.syntaxHighlightingEnabled": {
          type: "boolean",
          default: e.syntaxHighlightingEnabled,
          description: localize(455, null)
        },
        "editor.inlineSuggest.suppressSuggestions": {
          type: "boolean",
          default: e.suppressSuggestions,
          description: localize(456, null)
        },
        "editor.inlineSuggest.fontFamily": {
          type: "string",
          default: e.fontFamily,
          description: localize(457, null)
        },
        "editor.inlineSuggest.edits.allowCodeShifting": {
          type: "string",
          default: e.edits.allowCodeShifting,
          description: localize(458, null),
          enum: ["always", "horizontal", "never"],
          tags: ["nextEditSuggestions"]
        },
        "editor.inlineSuggest.edits.renderSideBySide": {
          type: "string",
          default: e.edits.renderSideBySide,
          description: localize(459, null),
          enum: ["auto", "never"],
          enumDescriptions: [localize(460, null), localize(461, null)],
          tags: ["nextEditSuggestions"]
        },
        "editor.inlineSuggest.edits.showCollapsed": {
          type: "boolean",
          default: e.edits.showCollapsed,
          description: localize(462, null),
          tags: ["nextEditSuggestions"]
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        mode: stringSet(a.mode, this.defaultValue.mode, ["prefix", "subword", "subwordSmart"]),
        showToolbar: stringSet(a.showToolbar, this.defaultValue.showToolbar, ["always", "onHover", "never"]),
        suppressSuggestions: boolean(a.suppressSuggestions, this.defaultValue.suppressSuggestions),
        keepOnBlur: boolean(a.keepOnBlur, this.defaultValue.keepOnBlur),
        fontFamily: EditorStringOption.string(a.fontFamily, this.defaultValue.fontFamily),
        syntaxHighlightingEnabled: boolean(a.syntaxHighlightingEnabled, this.defaultValue.syntaxHighlightingEnabled),
        edits: {
          enabled: boolean(a.edits?.enabled, this.defaultValue.edits.enabled),
          showCollapsed: boolean(a.edits?.showCollapsed, this.defaultValue.edits.showCollapsed),
          allowCodeShifting: stringSet(a.edits?.allowCodeShifting, this.defaultValue.edits.allowCodeShifting, ["always", "horizontal", "never"]),
          renderSideBySide: stringSet(a.edits?.renderSideBySide, this.defaultValue.edits.renderSideBySide, ["never", "auto"]),
          useMultiLineGhostText: boolean(a.edits?.useMultiLineGhostText, this.defaultValue.edits.useMultiLineGhostText)
        }
      };
    }
  },
  BracketPairColorization = class extends BaseEditorOption {
    constructor() {
      const e = {
        enabled: EDITOR_MODEL_DEFAULTS.bracketPairColorizationOptions.enabled,
        independentColorPoolPerBracketType: EDITOR_MODEL_DEFAULTS.bracketPairColorizationOptions.independentColorPoolPerBracketType
      };
      super(15, "bracketPairColorization", e, {
        "editor.bracketPairColorization.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: localize(463, null, "`#workbench.colorCustomizations#`")
        },
        "editor.bracketPairColorization.independentColorPoolPerBracketType": {
          type: "boolean",
          default: e.independentColorPoolPerBracketType,
          description: localize(464, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        independentColorPoolPerBracketType: boolean(a.independentColorPoolPerBracketType, this.defaultValue.independentColorPoolPerBracketType)
      };
    }
  },
  GuideOptions = class extends BaseEditorOption {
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
          enumDescriptions: [localize(465, null), localize(466, null), localize(467, null)],
          default: e.bracketPairs,
          description: localize(468, null)
        },
        "editor.guides.bracketPairsHorizontal": {
          type: ["boolean", "string"],
          enum: [!0, "active", !1],
          enumDescriptions: [localize(469, null), localize(470, null), localize(471, null)],
          default: e.bracketPairsHorizontal,
          description: localize(472, null)
        },
        "editor.guides.highlightActiveBracketPair": {
          type: "boolean",
          default: e.highlightActiveBracketPair,
          description: localize(473, null)
        },
        "editor.guides.indentation": {
          type: "boolean",
          default: e.indentation,
          description: localize(474, null)
        },
        "editor.guides.highlightActiveIndentation": {
          type: ["boolean", "string"],
          enum: [!0, "always", !1],
          enumDescriptions: [localize(475, null), localize(476, null), localize(477, null)],
          default: e.highlightActiveIndentation,
          description: localize(478, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        bracketPairs: primitiveSet(a.bracketPairs, this.defaultValue.bracketPairs, [!0, !1, "active"]),
        bracketPairsHorizontal: primitiveSet(a.bracketPairsHorizontal, this.defaultValue.bracketPairsHorizontal, [!0, !1, "active"]),
        highlightActiveBracketPair: boolean(a.highlightActiveBracketPair, this.defaultValue.highlightActiveBracketPair),
        indentation: boolean(a.indentation, this.defaultValue.indentation),
        highlightActiveIndentation: primitiveSet(a.highlightActiveIndentation, this.defaultValue.highlightActiveIndentation, [!0, !1, "always"])
      };
    }
  };
function primitiveSet(e, a, n) {
  const t = n.indexOf(e);
  return t === -1 ? a : n[t];
}
var EditorSuggest = class extends BaseEditorOption {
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
          enumDescriptions: [localize(479, null), localize(480, null)],
          default: e.insertMode,
          description: localize(481, null)
        },
        "editor.suggest.filterGraceful": {
          type: "boolean",
          default: e.filterGraceful,
          description: localize(482, null)
        },
        "editor.suggest.localityBonus": {
          type: "boolean",
          default: e.localityBonus,
          description: localize(483, null)
        },
        "editor.suggest.shareSuggestSelections": {
          type: "boolean",
          default: e.shareSuggestSelections,
          markdownDescription: localize(484, null)
        },
        "editor.suggest.selectionMode": {
          type: "string",
          enum: ["always", "never", "whenTriggerCharacter", "whenQuickSuggestion"],
          enumDescriptions: [localize(485, null), localize(486, null), localize(487, null), localize(488, null)],
          default: e.selectionMode,
          markdownDescription: localize(489, null, "`#editor.quickSuggestions#`", "`#editor.suggestOnTriggerCharacters#`")
        },
        "editor.suggest.snippetsPreventQuickSuggestions": {
          type: "boolean",
          default: e.snippetsPreventQuickSuggestions,
          description: localize(490, null)
        },
        "editor.suggest.showIcons": {
          type: "boolean",
          default: e.showIcons,
          description: localize(491, null)
        },
        "editor.suggest.showStatusBar": {
          type: "boolean",
          default: e.showStatusBar,
          description: localize(492, null)
        },
        "editor.suggest.preview": {
          type: "boolean",
          default: e.preview,
          description: localize(493, null)
        },
        "editor.suggest.showInlineDetails": {
          type: "boolean",
          default: e.showInlineDetails,
          description: localize(494, null)
        },
        "editor.suggest.maxVisibleSuggestions": {
          type: "number",
          deprecationMessage: localize(495, null)
        },
        "editor.suggest.filteredTypes": {
          type: "object",
          deprecationMessage: localize(496, null)
        },
        "editor.suggest.showMethods": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(497, null)
        },
        "editor.suggest.showFunctions": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(498, null)
        },
        "editor.suggest.showConstructors": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(499, null)
        },
        "editor.suggest.showDeprecated": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(500, null)
        },
        "editor.suggest.matchOnWordStartOnly": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(501, null)
        },
        "editor.suggest.showFields": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(502, null)
        },
        "editor.suggest.showVariables": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(503, null)
        },
        "editor.suggest.showClasses": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(504, null)
        },
        "editor.suggest.showStructs": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(505, null)
        },
        "editor.suggest.showInterfaces": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(506, null)
        },
        "editor.suggest.showModules": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(507, null)
        },
        "editor.suggest.showProperties": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(508, null)
        },
        "editor.suggest.showEvents": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(509, null)
        },
        "editor.suggest.showOperators": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(510, null)
        },
        "editor.suggest.showUnits": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(511, null)
        },
        "editor.suggest.showValues": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(512, null)
        },
        "editor.suggest.showConstants": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(513, null)
        },
        "editor.suggest.showEnums": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(514, null)
        },
        "editor.suggest.showEnumMembers": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(515, null)
        },
        "editor.suggest.showKeywords": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(516, null)
        },
        "editor.suggest.showWords": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(517, null)
        },
        "editor.suggest.showColors": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(518, null)
        },
        "editor.suggest.showFiles": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(519, null)
        },
        "editor.suggest.showReferences": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(520, null)
        },
        "editor.suggest.showCustomcolors": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(521, null)
        },
        "editor.suggest.showFolders": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(522, null)
        },
        "editor.suggest.showTypeParameters": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(523, null)
        },
        "editor.suggest.showSnippets": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(524, null)
        },
        "editor.suggest.showUsers": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(525, null)
        },
        "editor.suggest.showIssues": {
          type: "boolean",
          default: !0,
          markdownDescription: localize(526, null)
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        insertMode: stringSet(a.insertMode, this.defaultValue.insertMode, ["insert", "replace"]),
        filterGraceful: boolean(a.filterGraceful, this.defaultValue.filterGraceful),
        snippetsPreventQuickSuggestions: boolean(a.snippetsPreventQuickSuggestions, this.defaultValue.filterGraceful),
        localityBonus: boolean(a.localityBonus, this.defaultValue.localityBonus),
        shareSuggestSelections: boolean(a.shareSuggestSelections, this.defaultValue.shareSuggestSelections),
        selectionMode: stringSet(a.selectionMode, this.defaultValue.selectionMode, ["always", "never", "whenQuickSuggestion", "whenTriggerCharacter"]),
        showIcons: boolean(a.showIcons, this.defaultValue.showIcons),
        showStatusBar: boolean(a.showStatusBar, this.defaultValue.showStatusBar),
        preview: boolean(a.preview, this.defaultValue.preview),
        previewMode: stringSet(a.previewMode, this.defaultValue.previewMode, ["prefix", "subword", "subwordSmart"]),
        showInlineDetails: boolean(a.showInlineDetails, this.defaultValue.showInlineDetails),
        showMethods: boolean(a.showMethods, this.defaultValue.showMethods),
        showFunctions: boolean(a.showFunctions, this.defaultValue.showFunctions),
        showConstructors: boolean(a.showConstructors, this.defaultValue.showConstructors),
        showDeprecated: boolean(a.showDeprecated, this.defaultValue.showDeprecated),
        matchOnWordStartOnly: boolean(a.matchOnWordStartOnly, this.defaultValue.matchOnWordStartOnly),
        showFields: boolean(a.showFields, this.defaultValue.showFields),
        showVariables: boolean(a.showVariables, this.defaultValue.showVariables),
        showClasses: boolean(a.showClasses, this.defaultValue.showClasses),
        showStructs: boolean(a.showStructs, this.defaultValue.showStructs),
        showInterfaces: boolean(a.showInterfaces, this.defaultValue.showInterfaces),
        showModules: boolean(a.showModules, this.defaultValue.showModules),
        showProperties: boolean(a.showProperties, this.defaultValue.showProperties),
        showEvents: boolean(a.showEvents, this.defaultValue.showEvents),
        showOperators: boolean(a.showOperators, this.defaultValue.showOperators),
        showUnits: boolean(a.showUnits, this.defaultValue.showUnits),
        showValues: boolean(a.showValues, this.defaultValue.showValues),
        showConstants: boolean(a.showConstants, this.defaultValue.showConstants),
        showEnums: boolean(a.showEnums, this.defaultValue.showEnums),
        showEnumMembers: boolean(a.showEnumMembers, this.defaultValue.showEnumMembers),
        showKeywords: boolean(a.showKeywords, this.defaultValue.showKeywords),
        showWords: boolean(a.showWords, this.defaultValue.showWords),
        showColors: boolean(a.showColors, this.defaultValue.showColors),
        showFiles: boolean(a.showFiles, this.defaultValue.showFiles),
        showReferences: boolean(a.showReferences, this.defaultValue.showReferences),
        showFolders: boolean(a.showFolders, this.defaultValue.showFolders),
        showTypeParameters: boolean(a.showTypeParameters, this.defaultValue.showTypeParameters),
        showSnippets: boolean(a.showSnippets, this.defaultValue.showSnippets),
        showUsers: boolean(a.showUsers, this.defaultValue.showUsers),
        showIssues: boolean(a.showIssues, this.defaultValue.showIssues)
      };
    }
  },
  SmartSelect = class extends BaseEditorOption {
    constructor() {
      super(118, "smartSelect", {
        selectLeadingAndTrailingWhitespace: !0,
        selectSubwords: !0
      }, {
        "editor.smartSelect.selectLeadingAndTrailingWhitespace": {
          description: localize(527, null),
          default: !0,
          type: "boolean"
        },
        "editor.smartSelect.selectSubwords": {
          description: localize(528, null),
          default: !0,
          type: "boolean"
        }
      });
    }
    validate(e) {
      return !e || typeof e != "object" ? this.defaultValue : {
        selectLeadingAndTrailingWhitespace: boolean(e.selectLeadingAndTrailingWhitespace, this.defaultValue.selectLeadingAndTrailingWhitespace),
        selectSubwords: boolean(e.selectSubwords, this.defaultValue.selectSubwords)
      };
    }
  },
  WordSegmenterLocales = class extends BaseEditorOption {
    constructor() {
      const e = [];
      super(135, "wordSegmenterLocales", e, {
        anyOf: [{
          description: localize(529, null),
          type: "string"
        }, {
          description: localize(530, null),
          type: "array",
          items: {
            type: "string"
          }
        }]
      });
    }
    validate(e) {
      if (typeof e == "string" && (e = [e]), Array.isArray(e)) {
        const a = [];
        for (const n of e) if (typeof n == "string") try {
          Intl.Segmenter.supportedLocalesOf(n).length > 0 && a.push(n);
        } catch {}
        return a;
      }
      return this.defaultValue;
    }
  },
  WrappingIndentOption = class extends BaseEditorOption {
    constructor() {
      super(143, "wrappingIndent", 1, {
        "editor.wrappingIndent": {
          type: "string",
          enum: ["none", "same", "indent", "deepIndent"],
          enumDescriptions: [localize(531, null), localize(532, null), localize(533, null), localize(534, null)],
          description: localize(535, null),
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
    compute(e, a, n) {
      return a.get(2) === 2 ? 0 : n;
    }
  },
  EditorWrappingInfoComputer = class extends ComputedEditorOption {
    constructor() {
      super(152);
    }
    compute(e, a, n) {
      const t = a.get(151);
      return {
        isDominatedByLongLines: e.isDominatedByLongLines,
        isWordWrapMinified: t.isWordWrapMinified,
        isViewportWrapping: t.isViewportWrapping,
        wrappingColumn: t.wrappingColumn
      };
    }
  },
  EditorDropIntoEditor = class extends BaseEditorOption {
    constructor() {
      const e = {
        enabled: !0,
        showDropSelector: "afterDrop"
      };
      super(36, "dropIntoEditor", e, {
        "editor.dropIntoEditor.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: localize(536, null)
        },
        "editor.dropIntoEditor.showDropSelector": {
          type: "string",
          markdownDescription: localize(537, null),
          enum: ["afterDrop", "never"],
          enumDescriptions: [localize(538, null), localize(539, null)],
          default: "afterDrop"
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        showDropSelector: stringSet(a.showDropSelector, this.defaultValue.showDropSelector, ["afterDrop", "never"])
      };
    }
  },
  EditorPasteAs = class extends BaseEditorOption {
    constructor() {
      const e = {
        enabled: !1,
        showPasteSelector: "afterPaste"
      };
      super(89, "pasteAs", e, {
        "editor.pasteAs.enabled": {
          type: "boolean",
          default: e.enabled,
          markdownDescription: localize(540, null)
        },
        "editor.pasteAs.showPasteSelector": {
          type: "string",
          markdownDescription: localize(541, null),
          enum: ["afterPaste", "never"],
          enumDescriptions: [localize(542, null), localize(543, null)],
          default: "afterPaste"
        }
      });
    }
    validate(e) {
      if (!e || typeof e != "object") return this.defaultValue;
      const a = e;
      return {
        enabled: boolean(a.enabled, this.defaultValue.enabled),
        showPasteSelector: stringSet(a.showPasteSelector, this.defaultValue.showPasteSelector, ["afterPaste", "never"])
      };
    }
  },
  DEFAULT_WINDOWS_FONT_FAMILY = "Consolas, 'Courier New', monospace",
  DEFAULT_MAC_FONT_FAMILY = "Menlo, Monaco, 'Courier New', monospace",
  DEFAULT_LINUX_FONT_FAMILY = "'Droid Sans Mono', 'monospace', monospace",
  EDITOR_FONT_DEFAULTS = {
    fontFamily: isMacintosh ? DEFAULT_MAC_FONT_FAMILY : isLinux ? DEFAULT_LINUX_FONT_FAMILY : DEFAULT_WINDOWS_FONT_FAMILY,
    fontWeight: "normal",
    fontSize: isMacintosh ? 12 : 14,
    lineHeight: 0,
    letterSpacing: 0
  },
  editorOptionsRegistry = [];
function register2(e) {
  return editorOptionsRegistry[e.id] = e, e;
}