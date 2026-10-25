var EditorOptions = {
  acceptSuggestionOnCommitCharacter: register2(new EditorBooleanOption(0, "acceptSuggestionOnCommitCharacter", !0, {
    markdownDescription: localize(544, null)
  })),
  acceptSuggestionOnEnter: register2(new EditorStringEnumOption(1, "acceptSuggestionOnEnter", "on", ["on", "smart", "off"], {
    markdownEnumDescriptions: ["", localize(545, null), ""],
    markdownDescription: localize(546, null)
  })),
  accessibilitySupport: register2(new EditorAccessibilitySupport()),
  accessibilityPageSize: register2(new EditorIntOption(3, "accessibilityPageSize", 500, 1, Constants.MAX_SAFE_SMALL_INTEGER, {
    description: localize(547, null),
    tags: ["accessibility"]
  })),
  ariaLabel: register2(new EditorStringOption(4, "ariaLabel", localize(548, null))),
  ariaRequired: register2(new EditorBooleanOption(5, "ariaRequired", !1, void 0)),
  screenReaderAnnounceInlineSuggestion: register2(new EditorBooleanOption(8, "screenReaderAnnounceInlineSuggestion", !0, {
    description: localize(549, null),
    tags: ["accessibility"]
  })),
  autoClosingBrackets: register2(new EditorStringEnumOption(6, "autoClosingBrackets", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", localize(550, null), localize(551, null), ""],
    description: localize(552, null)
  })),
  autoClosingComments: register2(new EditorStringEnumOption(7, "autoClosingComments", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", localize(553, null), localize(554, null), ""],
    description: localize(555, null)
  })),
  autoClosingDelete: register2(new EditorStringEnumOption(9, "autoClosingDelete", "auto", ["always", "auto", "never"], {
    enumDescriptions: ["", localize(556, null), ""],
    description: localize(557, null)
  })),
  autoClosingOvertype: register2(new EditorStringEnumOption(10, "autoClosingOvertype", "auto", ["always", "auto", "never"], {
    enumDescriptions: ["", localize(558, null), ""],
    description: localize(559, null)
  })),
  autoClosingQuotes: register2(new EditorStringEnumOption(11, "autoClosingQuotes", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", localize(560, null), localize(561, null), ""],
    description: localize(562, null)
  })),
  autoIndent: register2(new EditorEnumOption(12, "autoIndent", 4, "full", ["none", "keep", "brackets", "advanced", "full"], _autoIndentFromString, {
    enumDescriptions: [localize(563, null), localize(564, null), localize(565, null), localize(566, null), localize(567, null)],
    description: localize(568, null)
  })),
  automaticLayout: register2(new EditorBooleanOption(13, "automaticLayout", !1)),
  autoSurround: register2(new EditorStringEnumOption(14, "autoSurround", "languageDefined", ["languageDefined", "quotes", "brackets", "never"], {
    enumDescriptions: [localize(569, null), localize(570, null), localize(571, null), ""],
    description: localize(572, null)
  })),
  bracketPairColorization: register2(new BracketPairColorization()),
  bracketPairGuides: register2(new GuideOptions()),
  stickyTabStops: register2(new EditorBooleanOption(121, "stickyTabStops", !1, {
    description: localize(573, null)
  })),
  codeLens: register2(new EditorBooleanOption(17, "codeLens", !0, {
    description: localize(574, null)
  })),
  codeLensFontFamily: register2(new EditorStringOption(18, "codeLensFontFamily", "", {
    description: localize(575, null)
  })),
  codeLensFontSize: register2(new EditorIntOption(19, "codeLensFontSize", 0, 0, 100, {
    type: "number",
    default: 0,
    minimum: 0,
    maximum: 100,
    markdownDescription: localize(576, null)
  })),
  colorDecorators: register2(new EditorBooleanOption(20, "colorDecorators", !0, {
    description: localize(577, null)
  })),
  colorDecoratorActivatedOn: register2(new EditorStringEnumOption(154, "colorDecoratorsActivatedOn", "clickAndHover", ["clickAndHover", "hover", "click"], {
    enumDescriptions: [localize(578, null), localize(579, null), localize(580, null)],
    description: localize(581, null)
  })),
  colorDecoratorsLimit: register2(new EditorIntOption(21, "colorDecoratorsLimit", 500, 1, 1e6, {
    markdownDescription: localize(582, null)
  })),
  columnSelection: register2(new EditorBooleanOption(22, "columnSelection", !1, {
    description: localize(583, null)
  })),
  comments: register2(new EditorComments()),
  contextmenu: register2(new EditorBooleanOption(24, "contextmenu", !0)),
  copyWithSyntaxHighlighting: register2(new EditorBooleanOption(25, "copyWithSyntaxHighlighting", !0, {
    description: localize(584, null)
  })),
  cursorBlinking: register2(new EditorEnumOption(26, "cursorBlinking", 1, "blink", ["blink", "smooth", "phase", "expand", "solid", "hidden"], cursorBlinkingStyleFromString, {
    description: localize(585, null)
  })),
  cursorSmoothCaretAnimation: register2(new EditorStringEnumOption(27, "cursorSmoothCaretAnimation", "off", ["off", "explicit", "on"], {
    enumDescriptions: [localize(586, null), localize(587, null), localize(588, null)],
    description: localize(589, null)
  })),
  cursorStyle: register2(new EditorEnumOption(28, "cursorStyle", 1, "line", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], cursorStyleFromString, {
    description: localize(590, null)
  })),
  overtypeCursorStyle: register2(new EditorEnumOption(84, "overtypeCursorStyle", 2, "block", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], cursorStyleFromString, {
    description: localize(591, null)
  })),
  cursorSurroundingLines: register2(new EditorIntOption(29, "cursorSurroundingLines", 0, 0, Constants.MAX_SAFE_SMALL_INTEGER, {
    description: localize(592, null)
  })),
  cursorSurroundingLinesStyle: register2(new EditorStringEnumOption(30, "cursorSurroundingLinesStyle", "default", ["default", "all"], {
    enumDescriptions: [localize(593, null), localize(594, null)],
    markdownDescription: localize(595, null)
  })),
  cursorWidth: register2(new EditorIntOption(31, "cursorWidth", 0, 0, Constants.MAX_SAFE_SMALL_INTEGER, {
    markdownDescription: localize(596, null)
  })),
  disableLayerHinting: register2(new EditorBooleanOption(32, "disableLayerHinting", !1)),
  disableMonospaceOptimizations: register2(new EditorBooleanOption(33, "disableMonospaceOptimizations", !1)),
  domReadOnly: register2(new EditorBooleanOption(34, "domReadOnly", !1)),
  dragAndDrop: register2(new EditorBooleanOption(35, "dragAndDrop", !0, {
    description: localize(597, null)
  })),
  emptySelectionClipboard: register2(new EditorEmptySelectionClipboard()),
  dropIntoEditor: register2(new EditorDropIntoEditor()),
  experimentalEditContextEnabled: register2(new EditorBooleanOption(37, "experimentalEditContextEnabled", product_default.quality !== "stable", {
    description: localize(598, null),
    included: isChrome || isEdge || isNative
  })),
  stickyScroll: register2(new EditorStickyScroll()),
  experimentalGpuAcceleration: register2(new EditorStringEnumOption(39, "experimentalGpuAcceleration", "off", ["off", "on"], {
    tags: ["experimental"],
    enumDescriptions: [localize(599, null), localize(600, null)],
    description: localize(601, null)
  })),
  experimentalWhitespaceRendering: register2(new EditorStringEnumOption(40, "experimentalWhitespaceRendering", "svg", ["svg", "font", "off"], {
    enumDescriptions: [localize(602, null), localize(603, null), localize(604, null)],
    description: localize(605, null)
  })),
  extraEditorClassName: register2(new EditorStringOption(41, "extraEditorClassName", "")),
  fastScrollSensitivity: register2(new EditorFloatOption(42, "fastScrollSensitivity", 5, e => e <= 0 ? 5 : e, {
    markdownDescription: localize(606, null)
  })),
  find: register2(new EditorFind()),
  fixedOverflowWidgets: register2(new EditorBooleanOption(44, "fixedOverflowWidgets", !1)),
  folding: register2(new EditorBooleanOption(45, "folding", !0, {
    description: localize(607, null)
  })),
  foldingStrategy: register2(new EditorStringEnumOption(46, "foldingStrategy", "auto", ["auto", "indentation"], {
    enumDescriptions: [localize(608, null), localize(609, null)],
    description: localize(610, null)
  })),
  foldingHighlight: register2(new EditorBooleanOption(47, "foldingHighlight", !0, {
    description: localize(611, null)
  })),
  foldingImportsByDefault: register2(new EditorBooleanOption(48, "foldingImportsByDefault", !1, {
    description: localize(612, null)
  })),
  foldingMaximumRegions: register2(new EditorIntOption(49, "foldingMaximumRegions", 5e3, 10, 65e3, {
    description: localize(613, null)
  })),
  unfoldOnClickAfterEndOfLine: register2(new EditorBooleanOption(50, "unfoldOnClickAfterEndOfLine", !1, {
    description: localize(614, null)
  })),
  fontFamily: register2(new EditorStringOption(51, "fontFamily", EDITOR_FONT_DEFAULTS.fontFamily, {
    description: localize(615, null)
  })),
  fontInfo: register2(new EditorFontInfo()),
  fontLigatures2: register2(new EditorFontLigatures()),
  fontSize: register2(new EditorFontSize()),
  fontWeight: register2(new EditorFontWeight()),
  fontVariations: register2(new EditorFontVariations()),
  formatOnPaste: register2(new EditorBooleanOption(57, "formatOnPaste", !1, {
    description: localize(616, null)
  })),
  formatOnType: register2(new EditorBooleanOption(58, "formatOnType", !1, {
    description: localize(617, null)
  })),
  glyphMargin: register2(new EditorBooleanOption(59, "glyphMargin", !0, {
    description: localize(618, null)
  })),
  gotoLocation: register2(new EditorGoToLocation()),
  hideCursorInOverviewRuler: register2(new EditorBooleanOption(61, "hideCursorInOverviewRuler", !1, {
    description: localize(619, null)
  })),
  hover: register2(new EditorHover()),
  inDiffEditor: register2(new EditorBooleanOption(63, "inDiffEditor", !1)),
  letterSpacing: register2(new EditorFloatOption(65, "letterSpacing", EDITOR_FONT_DEFAULTS.letterSpacing, e => EditorFloatOption.clamp(e, -5, 20), {
    description: localize(620, null)
  })),
  lightbulb: register2(new EditorLightbulb()),
  lineDecorationsWidth: register2(new EditorLineDecorationsWidth()),
  lineHeight: register2(new EditorLineHeight()),
  lineNumbers: register2(new EditorRenderLineNumbersOption()),
  lineNumbersMinChars: register2(new EditorIntOption(70, "lineNumbersMinChars", 5, 1, 300)),
  linkedEditing: register2(new EditorBooleanOption(71, "linkedEditing", !1, {
    description: localize(621, null)
  })),
  links: register2(new EditorBooleanOption(72, "links", !0, {
    description: localize(622, null)
  })),
  matchBrackets: register2(new EditorStringEnumOption(73, "matchBrackets", "always", ["always", "near", "never"], {
    description: localize(623, null)
  })),
  minimap: register2(new EditorMinimap()),
  mouseStyle: register2(new EditorStringEnumOption(75, "mouseStyle", "text", ["text", "default", "copy"])),
  mouseWheelScrollSensitivity: register2(new EditorFloatOption(76, "mouseWheelScrollSensitivity", 1, e => e === 0 ? 1 : e, {
    markdownDescription: localize(624, null)
  })),
  mouseWheelZoom: register2(new EditorBooleanOption(77, "mouseWheelZoom", !1, {
    markdownDescription: localize(isMacintosh ? 625 : 626, null)
  })),
  multiCursorMergeOverlapping: register2(new EditorBooleanOption(78, "multiCursorMergeOverlapping", !0, {
    description: localize(627, null)
  })),
  multiCursorModifier: register2(new EditorEnumOption(79, "multiCursorModifier", "altKey", "alt", ["ctrlCmd", "alt"], _multiCursorModifierFromString, {
    markdownEnumDescriptions: [localize(628, null), localize(629, null)],
    markdownDescription: localize(630, null)
  })),
  multiCursorPaste: register2(new EditorStringEnumOption(80, "multiCursorPaste", "spread", ["spread", "full"], {
    markdownEnumDescriptions: [localize(631, null), localize(632, null)],
    markdownDescription: localize(633, null)
  })),
  multiCursorLimit: register2(new EditorIntOption(81, "multiCursorLimit", 1e4, 1, 1e5, {
    markdownDescription: localize(634, null)
  })),
  occurrencesHighlight: register2(new EditorStringEnumOption(82, "occurrencesHighlight", "singleFile", ["off", "singleFile", "multiFile"], {
    markdownEnumDescriptions: [localize(635, null), localize(636, null), localize(637, null)],
    markdownDescription: localize(638, null)
  })),
  occurrencesHighlightDelay: register2(new EditorIntOption(83, "occurrencesHighlightDelay", 0, 0, 2e3, {
    description: localize(639, null),
    tags: ["preview"]
  })),
  overtypeOnPaste: register2(new EditorBooleanOption(85, "overtypeOnPaste", !0, {
    description: localize(640, null)
  })),
  overviewRulerBorder: register2(new EditorBooleanOption(86, "overviewRulerBorder", !0, {
    description: localize(641, null)
  })),
  overviewRulerLanes: register2(new EditorIntOption(87, "overviewRulerLanes", 3, 0, 3)),
  padding: register2(new EditorPadding()),
  pasteAs: register2(new EditorPasteAs()),
  parameterHints: register2(new EditorParameterHints()),
  peekWidgetDefaultFocus: register2(new EditorStringEnumOption(91, "peekWidgetDefaultFocus", "tree", ["tree", "editor"], {
    enumDescriptions: [localize(642, null), localize(643, null)],
    description: localize(644, null)
  })),
  placeholder: register2(new PlaceholderOption()),
  definitionLinkOpensInPeek: register2(new EditorBooleanOption(93, "definitionLinkOpensInPeek", !1, {
    description: localize(645, null)
  })),
  quickSuggestions: register2(new EditorQuickSuggestions()),
  quickSuggestionsDelay: register2(new EditorIntOption(95, "quickSuggestionsDelay", 10, 0, Constants.MAX_SAFE_SMALL_INTEGER, {
    description: localize(646, null)
  })),
  readOnly: register2(new EditorBooleanOption(96, "readOnly", !1)),
  readOnlyMessage: register2(new ReadonlyMessage()),
  renameOnType: register2(new EditorBooleanOption(98, "renameOnType", !1, {
    description: localize(647, null),
    markdownDeprecationMessage: localize(648, null)
  })),
  renderControlCharacters: register2(new EditorBooleanOption(99, "renderControlCharacters", !0, {
    description: localize(649, null),
    restricted: !0
  })),
  renderFinalNewline: register2(new EditorStringEnumOption(100, "renderFinalNewline", isLinux ? "dimmed" : "on", ["off", "on", "dimmed"], {
    description: localize(650, null)
  })),
  renderLineHighlight: register2(new EditorStringEnumOption(101, "renderLineHighlight", "line", ["none", "gutter", "line", "all"], {
    enumDescriptions: ["", "", "", localize(651, null)],
    description: localize(652, null)
  })),
  renderLineHighlightOnlyWhenFocus: register2(new EditorBooleanOption(102, "renderLineHighlightOnlyWhenFocus", !1, {
    description: localize(653, null)
  })),
  renderValidationDecorations: register2(new EditorStringEnumOption(103, "renderValidationDecorations", "editable", ["editable", "on", "off"])),
  renderWhitespace: register2(new EditorStringEnumOption(104, "renderWhitespace", "selection", ["none", "boundary", "selection", "trailing", "all"], {
    enumDescriptions: ["", localize(654, null), localize(655, null), localize(656, null), ""],
    description: localize(657, null)
  })),
  revealHorizontalRightPadding: register2(new EditorIntOption(105, "revealHorizontalRightPadding", 15, 0, 1e3)),
  roundedSelection: register2(new EditorBooleanOption(106, "roundedSelection", !0, {
    description: localize(658, null)
  })),
  rulers: register2(new EditorRulers()),
  scrollbar: register2(new EditorScrollbar()),
  scrollBeyondLastColumn: register2(new EditorIntOption(109, "scrollBeyondLastColumn", 4, 0, Constants.MAX_SAFE_SMALL_INTEGER, {
    description: localize(659, null)
  })),
  scrollBeyondLastLine: register2(new EditorBooleanOption(110, "scrollBeyondLastLine", !0, {
    description: localize(660, null)
  })),
  scrollPredominantAxis: register2(new EditorBooleanOption(111, "scrollPredominantAxis", !0, {
    description: localize(661, null)
  })),
  selectionClipboard: register2(new EditorBooleanOption(112, "selectionClipboard", !0, {
    description: localize(662, null),
    included: isLinux
  })),
  selectionHighlight: register2(new EditorBooleanOption(113, "selectionHighlight", !0, {
    description: localize(663, null)
  })),
  selectOnLineNumbers: register2(new EditorBooleanOption(114, "selectOnLineNumbers", !0)),
  showFoldingControls: register2(new EditorStringEnumOption(115, "showFoldingControls", "mouseover", ["always", "never", "mouseover"], {
    enumDescriptions: [localize(664, null), localize(665, null), localize(666, null)],
    description: localize(667, null)
  })),
  showUnused: register2(new EditorBooleanOption(116, "showUnused", !0, {
    description: localize(668, null)
  })),
  showDeprecated: register2(new EditorBooleanOption(145, "showDeprecated", !0, {
    description: localize(669, null)
  })),
  inlayHints: register2(new EditorInlayHints()),
  snippetSuggestions: register2(new EditorStringEnumOption(117, "snippetSuggestions", "inline", ["top", "bottom", "inline", "none"], {
    enumDescriptions: [localize(670, null), localize(671, null), localize(672, null), localize(673, null)],
    description: localize(674, null)
  })),
  smartSelect: register2(new SmartSelect()),
  smoothScrolling: register2(new EditorBooleanOption(119, "smoothScrolling", !1, {
    description: localize(675, null)
  })),
  stopRenderingLineAfter: register2(new EditorIntOption(122, "stopRenderingLineAfter", 1e4, -1, Constants.MAX_SAFE_SMALL_INTEGER)),
  suggest: register2(new EditorSuggest()),
  inlineSuggest: register2(new InlineEditorSuggest()),
  inlineCompletionsAccessibilityVerbose: register2(new EditorBooleanOption(155, "inlineCompletionsAccessibilityVerbose", !1, {
    description: localize(676, null)
  })),
  automaticLayoutIgnoreHeight: register2(new EditorBooleanOption(156, "automaticLayoutIgnoreHeight", !1)),
  suggestFontSize: register2(new EditorIntOption(124, "suggestFontSize", 0, 0, 1e3, {
    markdownDescription: localize(677, null, "`0`", "`#editor.fontSize#`")
  })),
  suggestLineHeight: register2(new EditorIntOption(125, "suggestLineHeight", 0, 0, 1e3, {
    markdownDescription: localize(678, null, "`0`", "`#editor.lineHeight#`")
  })),
  suggestOnTriggerCharacters: register2(new EditorBooleanOption(126, "suggestOnTriggerCharacters", !0, {
    description: localize(679, null)
  })),
  suggestSelection: register2(new EditorStringEnumOption(127, "suggestSelection", "first", ["first", "recentlyUsed", "recentlyUsedByPrefix"], {
    markdownEnumDescriptions: [localize(680, null), localize(681, null), localize(682, null)],
    description: localize(683, null)
  })),
  tabCompletion: register2(new EditorStringEnumOption(128, "tabCompletion", "off", ["on", "off", "onlySnippets"], {
    enumDescriptions: [localize(684, null), localize(685, null), localize(686, null)],
    description: localize(687, null)
  })),
  tabIndex: register2(new EditorIntOption(129, "tabIndex", 0, -1, Constants.MAX_SAFE_SMALL_INTEGER)),
  unicodeHighlight: register2(new UnicodeHighlight()),
  unusualLineTerminators: register2(new EditorStringEnumOption(131, "unusualLineTerminators", "prompt", ["auto", "off", "prompt"], {
    enumDescriptions: [localize(688, null), localize(689, null), localize(690, null)],
    description: localize(691, null)
  })),
  useShadowDOM: register2(new EditorBooleanOption(132, "useShadowDOM", !0)),
  useTabStops: register2(new EditorBooleanOption(133, "useTabStops", !0, {
    description: localize(692, null)
  })),
  wordBreak: register2(new EditorStringEnumOption(134, "wordBreak", "normal", ["normal", "keepAll"], {
    markdownEnumDescriptions: [localize(693, null), localize(694, null)],
    description: localize(695, null)
  })),
  wordSegmenterLocales: register2(new WordSegmenterLocales()),
  wordSeparators: register2(new EditorStringOption(136, "wordSeparators", USUAL_WORD_SEPARATORS, {
    description: localize(696, null)
  })),
  wordWrap: register2(new EditorStringEnumOption(137, "wordWrap", "off", ["off", "on", "wordWrapColumn", "bounded"], {
    markdownEnumDescriptions: [localize(697, null), localize(698, null), localize(699, null), localize(700, null)],
    description: localize(701, null)
  })),
  wordWrapBreakAfterCharacters: register2(new EditorStringOption(138, "wordWrapBreakAfterCharacters", " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63")),
  wordWrapBreakBeforeCharacters: register2(new EditorStringOption(139, "wordWrapBreakBeforeCharacters", "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B")),
  wordWrapColumn: register2(new EditorIntOption(140, "wordWrapColumn", 80, 1, Constants.MAX_SAFE_SMALL_INTEGER, {
    markdownDescription: localize(702, null)
  })),
  wordWrapOverride1: register2(new EditorStringEnumOption(141, "wordWrapOverride1", "inherit", ["off", "on", "inherit"])),
  wordWrapOverride2: register2(new EditorStringEnumOption(142, "wordWrapOverride2", "inherit", ["off", "on", "inherit"])),
  effectiveCursorStyle: register2(new EffectiveCursorStyle()),
  editorClassName: register2(new EditorClassName()),
  defaultColorDecorators: register2(new EditorStringEnumOption(153, "defaultColorDecorators", "auto", ["auto", "always", "never"], {
    enumDescriptions: [localize(703, null), localize(704, null), localize(705, null)],
    description: localize(706, null)
  })),
  pixelRatio: register2(new EditorPixelRatio()),
  tabFocusMode: register2(new EditorBooleanOption(150, "tabFocusMode", !1, {
    markdownDescription: localize(707, null)
  })),
  layoutInfo: register2(new EditorLayoutInfoComputer()),
  wrappingInfo: register2(new EditorWrappingInfoComputer()),
  wrappingIndent: register2(new WrappingIndentOption()),
  wrappingStrategy: register2(new WrappingStrategy()),
  effectiveExperimentalEditContextEnabled: register2(new EffectiveExperimentalEditContextEnabled()),
  commentOnLineNumbers: register2(new EditorBooleanOption(158, "commentOnLineNumbers", !1, {
    description: localize(708, null)
  }))
};
function score(e, a, n, t, s, r) {
  if (Array.isArray(e)) {
    let o = 0;
    for (const i of e) {
      const l = score(i, a, n, t, s, r);
      if (l === 10) return l;
      l > o && (o = l);
    }
    return o;
  } else {
    if (typeof e == "string") return t ? e === "*" ? 5 : e === n ? 10 : 0 : 0;
    if (e) {
      const {
        language: o,
        pattern: i,
        scheme: l,
        hasAccessToAllModels: m,
        notebookType: d
      } = e;
      if (!t && !m) return 0;
      d && s && (a = s);
      let c = 0;
      if (l) if (l === a.scheme) c = 10;else if (l === "*") c = 5;else return 0;
      if (o) if (o === n) c = 10;else if (o === "*") c = Math.max(c, 5);else return 0;
      if (d) if (d === r) c = 10;else if (d === "*" && r !== void 0) c = Math.max(c, 5);else return 0;
      if (i) {
        let u;
        if (typeof i == "string" ? u = i : u = {
          ...i,
          base: normalize(i.base)
        }, u === a.fsPath || match(u, a.fsPath)) c = 10;else return 0;
      }
      return c;
    } else return 0;
  }
}
function targetsNotebooks(e) {
  return typeof e == "string" ? !1 : Array.isArray(e) ? e.some(targetsNotebooks) : !!e.notebookType;
}
var IndentAction = (e => (e[e.None = 0] = "None", e[e.Indent = 1] = "Indent", e[e.IndentOutdent = 2] = "IndentOutdent", e[e.Outdent = 3] = "Outdent", e))(IndentAction || {});
function normalizeTimeZoneHeader(e) {
  const a = e?.trim();
  if (a) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: a
    }).format(new Date(0)), a;
  } catch {
    return;
  }
}
var UploadType = (e => (e.Upload = "upload", e.Syncing = "syncing", e))(UploadType || {}),
  agentStreamMetadataContextKey = {
    symbol: Symbol.for("cursor.agentStreamMetadata"),
    defaultValue: void 0
  },
  CLIENT_KEY_HEADER_NAME = "x-client-key",
  GHOST_MODE_HEADER_NAME = "x-ghost-mode",
  ELIGIBLE_FOR_SNIPPET_LEARNING_HEADER_NAME = "x-new-onboarding-completed",
  SESSION_ID_HEADER_NAME = "x-session-id",
  CLIENT_VERSION_HEADER_NAME = "x-cursor-client-version",
  CLIENT_COMMIT_HEADER_NAME = "x-cursor-client-commit";
function ghostModeHeaderValue(e) {
  if (e === !0) return "true";
  if (e === !1) return "false";
  if (e === void 0) return "implicit-false";
  {
    let a = e;
    return a = a, "true";
  }
}
function enhancedObfuscate(e) {
  let a = 165;
  for (let n = 0; n < e.length; n++) e[n] = (e[n] ^ a) + n % 256, a = e[n];
  return e;
}
function getRequestHeadersExceptAccessToken({
  req: e,
  machineId: a,
  macMachineId: n,
  base64Fn: t,
  cursorVersion: s,
  cursorCommit: r,
  privacyMode: o,
  eligibleForSnippetLearning: i,
  backupRequestId: l,
  clientKey: m,
  sessionId: d,
  configVersion: c,
  isAnysphereUser: u,
  clientType: _,
  clientLayout: T,
  clientOs: v,
  clientArch: g,
  clientOsVersion: h,
  clientDeviceMemory: S,
  localCliMode: y
}) {
  try {
    const A = Math.floor(Date.now() / 1e6),
      C = new Uint8Array([A >> 40 & 255, A >> 32 & 255, A >> 24 & 255, A >> 16 & 255, A >> 8 & 255, A & 255]),
      M = enhancedObfuscate(C),
      b = t(M);
    e.header.set("x-cursor-checksum", n === void 0 ? `${b}${a}` : `${b}${a}/${n}`);
  } catch {}
  e.header.set(CLIENT_VERSION_HEADER_NAME, s), r !== void 0 && r.length > 0 && e.header.set(CLIENT_COMMIT_HEADER_NAME, r), e.header.set("x-cursor-client-type", _ ?? "ide"), T !== void 0 && e.header.set("x-cursor-client-layout", T), v !== void 0 && e.header.set("x-cursor-client-os", v), g !== void 0 && e.header.set("x-cursor-client-arch", g), h !== void 0 && e.header.set("x-cursor-client-os-version", h), S !== void 0 && /^\d{1,16}$/.test(S) && e.header.set("x-cursor-client-device-memory", S), e.header.set("x-cursor-client-device-type", "desktop"), y && e.header.set("local-client-mode", "true"), u && e.header.set("x-cursor-canary", "true"), c !== void 0 && c !== "" && e.header.set("x-cursor-config-version", c), d !== void 0 && e.header.set(SESSION_ID_HEADER_NAME, d), e.header.set(ELIGIBLE_FOR_SNIPPET_LEARNING_HEADER_NAME, i && o === !1 ? "true" : "false"), e.header.set(GHOST_MODE_HEADER_NAME, ghostModeHeaderValue(o)), m !== void 0 && e.header.set(CLIENT_KEY_HEADER_NAME, m);
  try {
    const A = normalizeTimeZoneHeader(Intl.DateTimeFormat().resolvedOptions().timeZone);
    A !== void 0 && e.header.set("x-cursor-timezone", A);
  } catch {}
  try {
    l && (e.header.has("x-request-id") || e.header.set("x-request-id", l), e.header.has("x-amzn-trace-id") || e.header.set("x-amzn-trace-id", `Root=${l}`));
  } catch {}
}
var MembershipType = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(MembershipType || {}),
  MEMBERSHIP_TYPE_VALUES = new Set(Object.values(MembershipType)),
  CURSOR_WORKTREES_DIR = ".cursor/worktrees",
  CURSOR_WORKTREES_GLOB = `${CURSOR_WORKTREES_DIR}/**`,
  _ctx;
try {
  const e = await import("@anysphere/context");
  _ctx = {
    createContext: e.createContext,
    createSpan: e.createSpan
  };
} catch (e) {
  console.debug("@anysphere/context unavailable \u2014 tracing will be disabled:", e);
}
function isTracingDisabled2() {
  return !getProcessGlobalState().enabled || !_ctx;
}
var NO_OP = {
    end() {},
    spanContext() {},
    setAttribute() {},
    setError() {},
    startSpan() {
      return NO_OP;
    },
    [Symbol.dispose]() {}
  },
  OtelSpanWrapper = class fs {
    constructor(a, n) {
      this._ended = !1, this._span = a, this._ctx = n;
    }
    end() {
      this._ended || (this._span.end(), this._ended = !0);
    }
    spanContext() {
      try {
        const a = this._span.spanContext();
        return {
          traceId: a.traceId,
          spanId: a.spanId,
          traceFlags: a.traceFlags
        };
      } catch {
        return;
      }
    }
    setAttribute(a, n) {
      this._span.setAttribute(a, n === void 0 ? "undefined" : n);
    }
    setError(a) {
      let n = "internal_error";
      a instanceof Error ? (n = a.message || n, this._span.setAttribute("error.stack", a.stack ?? ""), this._span.setAttribute("error.type", a.name ?? a.constructor?.name ?? "Error")) : typeof a == "string" ? n = a : a != null && (n = String(a)), this._span.setAttribute("error.message", n), this._span.setStatus({
        code: StatusCode.ERROR,
        message: n
      });
    }
    startSpan(a) {
      try {
        if (!_ctx) return NO_OP;
        const n = _ctx.createSpan(this._ctx.withName(a));
        return new fs(n.span, n.ctx);
      } catch {
        return NO_OP;
      }
    }
    [Symbol.dispose]() {
      this.end();
    }
  };
function span(e) {
  if (isTracingDisabled2() || Math.random() >= getRootSpanSampleRate(e)) return NO_OP;
  try {
    if (!_ctx) return NO_OP;
    const a = _ctx.createContext().withName(e),
      n = _ctx.createSpan(a);
    return new OtelSpanWrapper(n.span, n.ctx);
  } catch {
    return NO_OP;
  }
}
function runInSpan(e, a) {
  return runInSpanLifecycle(span(e), a);
}
function withSpan2(e) {
  return function (a, n, t) {
    const s = t.value,
      r = e ?? n;
    return t.value = function (...o) {
      return runInSpan(r, () => s.apply(this, o));
    }, t;
  };
}
function getTraceparent2(e) {
  return formatTraceparent(e?.spanContext?.());
}