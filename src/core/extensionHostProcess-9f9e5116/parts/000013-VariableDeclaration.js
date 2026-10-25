var JTt = {
  acceptSuggestionOnCommitCharacter: z(new He(0, "acceptSuggestionOnCommitCharacter", !0, {
    markdownDescription: h(544, null)
  })),
  acceptSuggestionOnEnter: z(new Nn(1, "acceptSuggestionOnEnter", "on", ["on", "smart", "off"], {
    markdownEnumDescriptions: ["", h(545, null), ""],
    markdownDescription: h(546, null)
  })),
  accessibilitySupport: z(new NEe()),
  accessibilityPageSize: z(new Tn(3, "accessibilityPageSize", 500, 1, Io.MAX_SAFE_SMALL_INTEGER, {
    description: h(547, null),
    tags: ["accessibility"]
  })),
  ariaLabel: z(new St(4, "ariaLabel", h(548, null))),
  ariaRequired: z(new He(5, "ariaRequired", !1, void 0)),
  screenReaderAnnounceInlineSuggestion: z(new He(8, "screenReaderAnnounceInlineSuggestion", !0, {
    description: h(549, null),
    tags: ["accessibility"]
  })),
  autoClosingBrackets: z(new Nn(6, "autoClosingBrackets", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", h(550, null), h(551, null), ""],
    description: h(552, null)
  })),
  autoClosingComments: z(new Nn(7, "autoClosingComments", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", h(553, null), h(554, null), ""],
    description: h(555, null)
  })),
  autoClosingDelete: z(new Nn(9, "autoClosingDelete", "auto", ["always", "auto", "never"], {
    enumDescriptions: ["", h(556, null), ""],
    description: h(557, null)
  })),
  autoClosingOvertype: z(new Nn(10, "autoClosingOvertype", "auto", ["always", "auto", "never"], {
    enumDescriptions: ["", h(558, null), ""],
    description: h(559, null)
  })),
  autoClosingQuotes: z(new Nn(11, "autoClosingQuotes", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
    enumDescriptions: ["", h(560, null), h(561, null), ""],
    description: h(562, null)
  })),
  autoIndent: z(new bp(12, "autoIndent", 4, "full", ["none", "keep", "brackets", "advanced", "full"], AEe, {
    enumDescriptions: [h(563, null), h(564, null), h(565, null), h(566, null), h(567, null)],
    description: h(568, null)
  })),
  automaticLayout: z(new He(13, "automaticLayout", !1)),
  autoSurround: z(new Nn(14, "autoSurround", "languageDefined", ["languageDefined", "quotes", "brackets", "never"], {
    enumDescriptions: [h(569, null), h(570, null), h(571, null), ""],
    description: h(572, null)
  })),
  bracketPairColorization: z(new mRe()),
  bracketPairGuides: z(new cRe()),
  stickyTabStops: z(new He(121, "stickyTabStops", !1, {
    description: h(573, null)
  })),
  codeLens: z(new He(17, "codeLens", !0, {
    description: h(574, null)
  })),
  codeLensFontFamily: z(new St(18, "codeLensFontFamily", "", {
    description: h(575, null)
  })),
  codeLensFontSize: z(new Tn(19, "codeLensFontSize", 0, 0, 100, {
    type: "number",
    default: 0,
    minimum: 0,
    maximum: 100,
    markdownDescription: h(576, null)
  })),
  colorDecorators: z(new He(20, "colorDecorators", !0, {
    description: h(577, null)
  })),
  colorDecoratorActivatedOn: z(new Nn(154, "colorDecoratorsActivatedOn", "clickAndHover", ["clickAndHover", "hover", "click"], {
    enumDescriptions: [h(578, null), h(579, null), h(580, null)],
    description: h(581, null)
  })),
  colorDecoratorsLimit: z(new Tn(21, "colorDecoratorsLimit", 500, 1, 1e6, {
    markdownDescription: h(582, null)
  })),
  columnSelection: z(new He(22, "columnSelection", !1, {
    description: h(583, null)
  })),
  comments: z(new MEe()),
  contextmenu: z(new He(24, "contextmenu", !0)),
  copyWithSyntaxHighlighting: z(new He(25, "copyWithSyntaxHighlighting", !0, {
    description: h(584, null)
  })),
  cursorBlinking: z(new bp(26, "cursorBlinking", 1, "blink", ["blink", "smooth", "phase", "expand", "solid", "hidden"], OEe, {
    description: h(585, null)
  })),
  cursorSmoothCaretAnimation: z(new Nn(27, "cursorSmoothCaretAnimation", "off", ["off", "explicit", "on"], {
    enumDescriptions: [h(586, null), h(587, null), h(588, null)],
    description: h(589, null)
  })),
  cursorStyle: z(new bp(28, "cursorStyle", 1, "line", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], c5, {
    description: h(590, null)
  })),
  overtypeCursorStyle: z(new bp(84, "overtypeCursorStyle", 2, "block", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], c5, {
    description: h(591, null)
  })),
  cursorSurroundingLines: z(new Tn(29, "cursorSurroundingLines", 0, 0, Io.MAX_SAFE_SMALL_INTEGER, {
    description: h(592, null)
  })),
  cursorSurroundingLinesStyle: z(new Nn(30, "cursorSurroundingLinesStyle", "default", ["default", "all"], {
    enumDescriptions: [h(593, null), h(594, null)],
    markdownDescription: h(595, null)
  })),
  cursorWidth: z(new Tn(31, "cursorWidth", 0, 0, Io.MAX_SAFE_SMALL_INTEGER, {
    markdownDescription: h(596, null)
  })),
  disableLayerHinting: z(new He(32, "disableLayerHinting", !1)),
  disableMonospaceOptimizations: z(new He(33, "disableMonospaceOptimizations", !1)),
  domReadOnly: z(new He(34, "domReadOnly", !1)),
  dragAndDrop: z(new He(35, "dragAndDrop", !0, {
    description: h(597, null)
  })),
  emptySelectionClipboard: z(new bEe()),
  dropIntoEditor: z(new gRe()),
  experimentalEditContextEnabled: z(new He(37, "experimentalEditContextEnabled", Nl.quality !== "stable", {
    description: h(598, null),
    included: CA || $3 || q3
  })),
  stickyScroll: z(new $Ee()),
  experimentalGpuAcceleration: z(new Nn(39, "experimentalGpuAcceleration", "off", ["off", "on"], {
    tags: ["experimental"],
    enumDescriptions: [h(599, null), h(600, null)],
    description: h(601, null)
  })),
  experimentalWhitespaceRendering: z(new Nn(40, "experimentalWhitespaceRendering", "svg", ["svg", "font", "off"], {
    enumDescriptions: [h(602, null), h(603, null), h(604, null)],
    description: h(605, null)
  })),
  extraEditorClassName: z(new St(41, "extraEditorClassName", "")),
  fastScrollSensitivity: z(new Ms(42, "fastScrollSensitivity", 5, e => e <= 0 ? 5 : e, {
    markdownDescription: h(606, null)
  })),
  find: z(new DEe()),
  fixedOverflowWidgets: z(new He(44, "fixedOverflowWidgets", !1)),
  folding: z(new He(45, "folding", !0, {
    description: h(607, null)
  })),
  foldingStrategy: z(new Nn(46, "foldingStrategy", "auto", ["auto", "indentation"], {
    enumDescriptions: [h(608, null), h(609, null)],
    description: h(610, null)
  })),
  foldingHighlight: z(new He(47, "foldingHighlight", !0, {
    description: h(611, null)
  })),
  foldingImportsByDefault: z(new He(48, "foldingImportsByDefault", !1, {
    description: h(612, null)
  })),
  foldingMaximumRegions: z(new Tn(49, "foldingMaximumRegions", 5e3, 10, 65e3, {
    description: h(613, null)
  })),
  unfoldOnClickAfterEndOfLine: z(new He(50, "unfoldOnClickAfterEndOfLine", !1, {
    description: h(614, null)
  })),
  fontFamily: z(new St(51, "fontFamily", Ao.fontFamily, {
    description: h(615, null)
  })),
  fontInfo: z(new LEe()),
  fontLigatures2: z(new UEe()),
  fontSize: z(new BEe()),
  fontWeight: z(new FEe()),
  fontVariations: z(new wEe()),
  formatOnPaste: z(new He(57, "formatOnPaste", !1, {
    description: h(616, null)
  })),
  formatOnType: z(new He(58, "formatOnType", !1, {
    description: h(617, null)
  })),
  glyphMargin: z(new He(59, "glyphMargin", !0, {
    description: h(618, null)
  })),
  gotoLocation: z(new qEe()),
  hideCursorInOverviewRuler: z(new He(61, "hideCursorInOverviewRuler", !1, {
    description: h(619, null)
  })),
  hover: z(new HEe()),
  inDiffEditor: z(new He(63, "inDiffEditor", !1)),
  letterSpacing: z(new Ms(65, "letterSpacing", Ao.letterSpacing, e => Ms.clamp(e, -5, 20), {
    description: h(620, null)
  })),
  lightbulb: z(new KEe()),
  lineDecorationsWidth: z(new YEe()),
  lineHeight: z(new jEe()),
  lineNumbers: z(new tRe()),
  lineNumbersMinChars: z(new Tn(70, "lineNumbersMinChars", 5, 1, 300)),
  linkedEditing: z(new He(71, "linkedEditing", !1, {
    description: h(621, null)
  })),
  links: z(new He(72, "links", !0, {
    description: h(622, null)
  })),
  matchBrackets: z(new Nn(73, "matchBrackets", "always", ["always", "near", "never"], {
    description: h(623, null)
  })),
  minimap: z(new XEe()),
  mouseStyle: z(new Nn(75, "mouseStyle", "text", ["text", "default", "copy"])),
  mouseWheelScrollSensitivity: z(new Ms(76, "mouseWheelScrollSensitivity", 1, e => e === 0 ? 1 : e, {
    markdownDescription: h(624, null)
  })),
  mouseWheelZoom: z(new He(77, "mouseWheelZoom", !1, {
    markdownDescription: h(Ia ? 625 : 626, null)
  })),
  multiCursorMergeOverlapping: z(new He(78, "multiCursorMergeOverlapping", !0, {
    description: h(627, null)
  })),
  multiCursorModifier: z(new bp(79, "multiCursorModifier", "altKey", "alt", ["ctrlCmd", "alt"], JEe, {
    markdownEnumDescriptions: [h(628, null), h(629, null)],
    markdownDescription: h(630, null)
  })),
  multiCursorPaste: z(new Nn(80, "multiCursorPaste", "spread", ["spread", "full"], {
    markdownEnumDescriptions: [h(631, null), h(632, null)],
    markdownDescription: h(633, null)
  })),
  multiCursorLimit: z(new Tn(81, "multiCursorLimit", 1e4, 1, 1e5, {
    markdownDescription: h(634, null)
  })),
  occurrencesHighlight: z(new Nn(82, "occurrencesHighlight", "singleFile", ["off", "singleFile", "multiFile"], {
    markdownEnumDescriptions: [h(635, null), h(636, null), h(637, null)],
    markdownDescription: h(638, null)
  })),
  occurrencesHighlightDelay: z(new Tn(83, "occurrencesHighlightDelay", 0, 0, 2e3, {
    description: h(639, null),
    tags: ["preview"]
  })),
  overtypeOnPaste: z(new He(85, "overtypeOnPaste", !0, {
    description: h(640, null)
  })),
  overviewRulerBorder: z(new He(86, "overviewRulerBorder", !0, {
    description: h(641, null)
  })),
  overviewRulerLanes: z(new Tn(87, "overviewRulerLanes", 3, 0, 3)),
  padding: z(new QEe()),
  pasteAs: z(new kRe()),
  parameterHints: z(new ZEe()),
  peekWidgetDefaultFocus: z(new Nn(91, "peekWidgetDefaultFocus", "tree", ["tree", "editor"], {
    enumDescriptions: [h(642, null), h(643, null)],
    description: h(644, null)
  })),
  placeholder: z(new nRe()),
  definitionLinkOpensInPeek: z(new He(93, "definitionLinkOpensInPeek", !1, {
    description: h(645, null)
  })),
  quickSuggestions: z(new aRe()),
  quickSuggestionsDelay: z(new Tn(95, "quickSuggestionsDelay", 10, 0, Io.MAX_SAFE_SMALL_INTEGER, {
    description: h(646, null)
  })),
  readOnly: z(new He(96, "readOnly", !1)),
  readOnlyMessage: z(new sRe()),
  renameOnType: z(new He(98, "renameOnType", !1, {
    description: h(647, null),
    markdownDeprecationMessage: h(648, null)
  })),
  renderControlCharacters: z(new He(99, "renderControlCharacters", !0, {
    description: h(649, null),
    restricted: !0
  })),
  renderFinalNewline: z(new Nn(100, "renderFinalNewline", oa ? "dimmed" : "on", ["off", "on", "dimmed"], {
    description: h(650, null)
  })),
  renderLineHighlight: z(new Nn(101, "renderLineHighlight", "line", ["none", "gutter", "line", "all"], {
    enumDescriptions: ["", "", "", h(651, null)],
    description: h(652, null)
  })),
  renderLineHighlightOnlyWhenFocus: z(new He(102, "renderLineHighlightOnlyWhenFocus", !1, {
    description: h(653, null)
  })),
  renderValidationDecorations: z(new Nn(103, "renderValidationDecorations", "editable", ["editable", "on", "off"])),
  renderWhitespace: z(new Nn(104, "renderWhitespace", "selection", ["none", "boundary", "selection", "trailing", "all"], {
    enumDescriptions: ["", h(654, null), h(655, null), h(656, null), ""],
    description: h(657, null)
  })),
  revealHorizontalRightPadding: z(new Tn(105, "revealHorizontalRightPadding", 15, 0, 1e3)),
  roundedSelection: z(new He(106, "roundedSelection", !0, {
    description: h(658, null)
  })),
  rulers: z(new rRe()),
  scrollbar: z(new oRe()),
  scrollBeyondLastColumn: z(new Tn(109, "scrollBeyondLastColumn", 4, 0, Io.MAX_SAFE_SMALL_INTEGER, {
    description: h(659, null)
  })),
  scrollBeyondLastLine: z(new He(110, "scrollBeyondLastLine", !0, {
    description: h(660, null)
  })),
  scrollPredominantAxis: z(new He(111, "scrollPredominantAxis", !0, {
    description: h(661, null)
  })),
  selectionClipboard: z(new He(112, "selectionClipboard", !0, {
    description: h(662, null),
    included: oa
  })),
  selectionHighlight: z(new He(113, "selectionHighlight", !0, {
    description: h(663, null)
  })),
  selectOnLineNumbers: z(new He(114, "selectOnLineNumbers", !0)),
  showFoldingControls: z(new Nn(115, "showFoldingControls", "mouseover", ["always", "never", "mouseover"], {
    enumDescriptions: [h(664, null), h(665, null), h(666, null)],
    description: h(667, null)
  })),
  showUnused: z(new He(116, "showUnused", !0, {
    description: h(668, null)
  })),
  showDeprecated: z(new He(145, "showDeprecated", !0, {
    description: h(669, null)
  })),
  inlayHints: z(new zEe()),
  snippetSuggestions: z(new Nn(117, "snippetSuggestions", "inline", ["top", "bottom", "inline", "none"], {
    enumDescriptions: [h(670, null), h(671, null), h(672, null), h(673, null)],
    description: h(674, null)
  })),
  smartSelect: z(new uRe()),
  smoothScrolling: z(new He(119, "smoothScrolling", !1, {
    description: h(675, null)
  })),
  stopRenderingLineAfter: z(new Tn(122, "stopRenderingLineAfter", 1e4, -1, Io.MAX_SAFE_SMALL_INTEGER)),
  suggest: z(new dRe()),
  inlineSuggest: z(new lRe()),
  inlineCompletionsAccessibilityVerbose: z(new He(155, "inlineCompletionsAccessibilityVerbose", !1, {
    description: h(676, null)
  })),
  automaticLayoutIgnoreHeight: z(new He(156, "automaticLayoutIgnoreHeight", !1)),
  suggestFontSize: z(new Tn(124, "suggestFontSize", 0, 0, 1e3, {
    markdownDescription: h(677, null, "`0`", "`#editor.fontSize#`")
  })),
  suggestLineHeight: z(new Tn(125, "suggestLineHeight", 0, 0, 1e3, {
    markdownDescription: h(678, null, "`0`", "`#editor.lineHeight#`")
  })),
  suggestOnTriggerCharacters: z(new He(126, "suggestOnTriggerCharacters", !0, {
    description: h(679, null)
  })),
  suggestSelection: z(new Nn(127, "suggestSelection", "first", ["first", "recentlyUsed", "recentlyUsedByPrefix"], {
    markdownEnumDescriptions: [h(680, null), h(681, null), h(682, null)],
    description: h(683, null)
  })),
  tabCompletion: z(new Nn(128, "tabCompletion", "off", ["on", "off", "onlySnippets"], {
    enumDescriptions: [h(684, null), h(685, null), h(686, null)],
    description: h(687, null)
  })),
  tabIndex: z(new Tn(129, "tabIndex", 0, -1, Io.MAX_SAFE_SMALL_INTEGER)),
  unicodeHighlight: z(new iRe()),
  unusualLineTerminators: z(new Nn(131, "unusualLineTerminators", "prompt", ["auto", "off", "prompt"], {
    enumDescriptions: [h(688, null), h(689, null), h(690, null)],
    description: h(691, null)
  })),
  useShadowDOM: z(new He(132, "useShadowDOM", !0)),
  useTabStops: z(new He(133, "useTabStops", !0, {
    description: h(692, null)
  })),
  wordBreak: z(new Nn(134, "wordBreak", "normal", ["normal", "keepAll"], {
    markdownEnumDescriptions: [h(693, null), h(694, null)],
    description: h(695, null)
  })),
  wordSegmenterLocales: z(new pRe()),
  wordSeparators: z(new St(136, "wordSeparators", s5, {
    description: h(696, null)
  })),
  wordWrap: z(new Nn(137, "wordWrap", "off", ["off", "on", "wordWrapColumn", "bounded"], {
    markdownEnumDescriptions: [h(697, null), h(698, null), h(699, null), h(700, null)],
    description: h(701, null)
  })),
  wordWrapBreakAfterCharacters: z(new St(138, "wordWrapBreakAfterCharacters", " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63")),
  wordWrapBreakBeforeCharacters: z(new St(139, "wordWrapBreakBeforeCharacters", "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B")),
  wordWrapColumn: z(new Tn(140, "wordWrapColumn", 80, 1, Io.MAX_SAFE_SMALL_INTEGER, {
    markdownDescription: h(702, null)
  })),
  wordWrapOverride1: z(new Nn(141, "wordWrapOverride1", "inherit", ["off", "on", "inherit"])),
  wordWrapOverride2: z(new Nn(142, "wordWrapOverride2", "inherit", ["off", "on", "inherit"])),
  effectiveCursorStyle: z(new GEe()),
  editorClassName: z(new PEe()),
  defaultColorDecorators: z(new Nn(153, "defaultColorDecorators", "auto", ["auto", "always", "never"], {
    enumDescriptions: [h(703, null), h(704, null), h(705, null)],
    description: h(706, null)
  })),
  pixelRatio: z(new eRe()),
  tabFocusMode: z(new He(150, "tabFocusMode", !1, {
    markdownDescription: h(707, null)
  })),
  layoutInfo: z(new VEe()),
  wrappingInfo: z(new TRe()),
  wrappingIndent: z(new _Re()),
  wrappingStrategy: z(new WEe()),
  effectiveExperimentalEditContextEnabled: z(new xEe()),
  commentOnLineNumbers: z(new He(158, "commentOnLineNumbers", !1, {
    description: h(708, null)
  }))
};
T(), T(), T();
var u5 = class o_e {
  constructor(n) {
    this._proxyIdentifierBrand = void 0, this.sid = n, this.nid = ++o_e.count;
  }
};
u5.count = 0;
var p5 = u5,
  _5 = [];
function Z(e) {
  const n = new p5(e);
  return _5[n.nid] = n, n;
}
function No(e) {
  return _5[e]?.sid ?? "$unknown";
}
var Aa = class {
    constructor(e) {
      this.value = e;
    }
  },
  RRe = "AGENT_EXEC_SESSION_NOT_FOUND",
  SRe = "AGENT_EXEC_STREAM_ABORTED_BEFORE_START",
  Ta = (e => (e[e.Int8Array = 1] = "Int8Array", e[e.Uint8Array = 2] = "Uint8Array", e[e.Uint8ClampedArray = 3] = "Uint8ClampedArray", e[e.Int16Array = 4] = "Int16Array", e[e.Uint16Array = 5] = "Uint16Array", e[e.Int32Array = 6] = "Int32Array", e[e.Uint32Array = 7] = "Uint32Array", e[e.Float32Array = 8] = "Float32Array", e[e.Float64Array = 9] = "Float64Array", e[e.BigInt64Array = 10] = "BigInt64Array", e[e.BigUint64Array = 11] = "BigUint64Array", e))(Ta || {}),
  T5 = (e => (e[e.None = 0] = "None", e[e.Process = 1] = "Process", e[e.Output = 2] = "Output", e[e.Hybrid = 3] = "Hybrid", e))(T5 || {}),
  yRe = class i_e {
    static mixin(n) {
      return n._id = i_e._n++, n;
    }
  };
yRe._n = 0;
var je = (e => (e.label = "a", e.kind = "b", e.detail = "c", e.documentation = "d", e.sortText = "e", e.filterText = "f", e.preselect = "g", e.insertText = "h", e.insertTextRules = "i", e.range = "j", e.commitCharacters = "k", e.additionalTextEdits = "l", e.kindModifier = "m", e.commandIdent = "n", e.commandId = "o", e.commandArguments = "p", e))(je || {}),
  Dp = (e => (e.defaultRanges = "a", e.completions = "b", e.isIncomplete = "c", e.duration = "d", e))(Dp || {}),
  Te = {
    MainThreadAuthentication: Z("MainThreadAuthentication"),
    MainThreadBulkEdits: Z("MainThreadBulkEdits"),
    MainThreadClipboard: Z("MainThreadClipboard"),
    MainThreadCommands: Z("MainThreadCommands"),
    MainThreadComments: Z("MainThreadComments"),
    MainThreadConfiguration: Z("MainThreadConfiguration"),
    MainThreadConsole: Z("MainThreadConsole"),
    MainThreadDebugService: Z("MainThreadDebugService"),
    MainThreadDecorations: Z("MainThreadDecorations"),
    MainThreadDiagnostics: Z("MainThreadDiagnostics"),
    MainThreadDialogs: Z("MainThreadDiaglogs"),
    MainThreadDocuments: Z("MainThreadDocuments"),
    MainThreadDocumentContentProviders: Z("MainThreadDocumentContentProviders"),
    MainThreadTextEditors: Z("MainThreadTextEditors"),
    MainThreadEditorInsets: Z("MainThreadEditorInsets"),
    MainThreadEditorTabs: Z("MainThreadEditorTabs"),
    MainThreadErrors: Z("MainThreadErrors"),
    MainThreadTreeViews: Z("MainThreadTreeViews"),
    MainThreadDownloadService: Z("MainThreadDownloadService"),
    MainThreadLanguageFeatures: Z("MainThreadLanguageFeatures"),
    MainThreadLanguages: Z("MainThreadLanguages"),
    MainThreadLogger: Z("MainThreadLogger"),
    MainThreadMessageService: Z("MainThreadMessageService"),
    MainThreadOutputService: Z("MainThreadOutputService"),
    MainThreadProgress: Z("MainThreadProgress"),
    MainThreadQuickDiff: Z("MainThreadQuickDiff"),
    MainThreadQuickOpen: Z("MainThreadQuickOpen"),
    MainThreadStatusBar: Z("MainThreadStatusBar"),
    MainThreadSecretState: Z("MainThreadSecretState"),
    MainThreadStorage: Z("MainThreadStorage"),
    MainThreadSpeech: Z("MainThreadSpeechProvider"),
    MainThreadTelemetry: Z("MainThreadTelemetry"),
    MainThreadTerminalService: Z("MainThreadTerminalService"),
    MainThreadTerminalShellIntegration: Z("MainThreadTerminalShellIntegration"),
    MainThreadWebviews: Z("MainThreadWebviews"),
    MainThreadWebviewPanels: Z("MainThreadWebviewPanels"),
    MainThreadWebviewViews: Z("MainThreadWebviewViews"),
    MainThreadCustomEditors: Z("MainThreadCustomEditors"),
    MainThreadUrls: Z("MainThreadUrls"),
    MainThreadUriOpeners: Z("MainThreadUriOpeners"),
    MainThreadProfileContentHandlers: Z("MainThreadProfileContentHandlers"),
    MainThreadWorkspace: Z("MainThreadWorkspace"),
    MainThreadFileSystem: Z("MainThreadFileSystem"),
    MainThreadFileSystemEventService: Z("MainThreadFileSystemEventService"),
    MainThreadExtensionService: Z("MainThreadExtensionService"),
    MainThreadSCM: Z("MainThreadSCM"),
    MainThreadSearch: Z("MainThreadSearch"),
    MainThreadShare: Z("MainThreadShare"),
    MainThreadTask: Z("MainThreadTask"),
    MainThreadWindow: Z("MainThreadWindow"),
    MainThreadLabelService: Z("MainThreadLabelService"),
    MainThreadNotebook: Z("MainThreadNotebook"),
    MainThreadNotebookDocuments: Z("MainThreadNotebookDocumentsShape"),
    MainThreadNotebookEditors: Z("MainThreadNotebookEditorsShape"),
    MainThreadNotebookKernels: Z("MainThreadNotebookKernels"),
    MainThreadNotebookRenderers: Z("MainThreadNotebookRenderers"),
    MainThreadInteractive: Z("MainThreadInteractive"),
    MainThreadTheming: Z("MainThreadTheming"),
    MainThreadTunnelService: Z("MainThreadTunnelService"),
    MainThreadManagedSockets: Z("MainThreadManagedSockets"),
    MainThreadTimeline: Z("MainThreadTimeline"),
    MainThreadTesting: Z("MainThreadTesting"),
    MainThreadLocalization: Z("MainThreadLocalizationShape"),
    MainThreadMcp: Z("MainThreadMcpShape"),
    MainThreadAiRelatedInformation: Z("MainThreadAiRelatedInformation"),
    MainThreadAiEmbeddingVector: Z("MainThreadAiEmbeddingVector"),
    MainThreadCursor: Z("MainThreadCursor"),
    MainThreadCursorAgentHost: Z("MainThreadCursorAgentHost"),
    MainThreadAgentHostModule: Z("MainThreadAgentHostModule"),
    MainThreadAgentHostTurns: Z("MainThreadAgentHostTurns"),
    MainThreadShellExec: Z("MainThreadShellExec"),
    MainThreadCursorExplorerProviderService: Z("MainThreadCursorExplorerProviderService"),
    MainThreadSocketProvider: Z("MainThreadSocketProvider"),
    MainThreadSocketConsumer: Z("MainThreadSocketConsumer"),
    MainThreadCheckoutProvider: Z("MainThreadCheckoutProvider")
  },
  Ie = {
    ExtHostCommands: Z("ExtHostCommands"),
    ExtHostConfiguration: Z("ExtHostConfiguration"),
    ExtHostDiagnostics: Z("ExtHostDiagnostics"),
    ExtHostDebugService: Z("ExtHostDebugService"),
    ExtHostDecorations: Z("ExtHostDecorations"),
    ExtHostDocumentsAndEditors: Z("ExtHostDocumentsAndEditors"),
    ExtHostDocuments: Z("ExtHostDocuments"),
    ExtHostDocumentContentProviders: Z("ExtHostDocumentContentProviders"),
    ExtHostDocumentSaveParticipant: Z("ExtHostDocumentSaveParticipant"),
    ExtHostEditors: Z("ExtHostEditors"),
    ExtHostTreeViews: Z("ExtHostTreeViews"),
    ExtHostFileSystem: Z("ExtHostFileSystem"),
    ExtHostFileSystemInfo: Z("ExtHostFileSystemInfo"),
    ExtHostFileSystemEventService: Z("ExtHostFileSystemEventService"),
    ExtHostLanguages: Z("ExtHostLanguages"),
    ExtHostLanguageFeatures: Z("ExtHostLanguageFeatures"),
    ExtHostQuickOpen: Z("ExtHostQuickOpen"),
    ExtHostQuickDiff: Z("ExtHostQuickDiff"),
    ExtHostStatusBar: Z("ExtHostStatusBar"),
    ExtHostShare: Z("ExtHostShare"),
    ExtHostExtensionService: Z("ExtHostExtensionService"),
    ExtHostLogLevelServiceShape: Z("ExtHostLogLevelServiceShape"),
    ExtHostTerminalService: Z("ExtHostTerminalService"),
    ExtHostTerminalShellIntegration: Z("ExtHostTerminalShellIntegration"),
    ExtHostSCM: Z("ExtHostSCM"),
    ExtHostSearch: Z("ExtHostSearch"),
    ExtHostTask: Z("ExtHostTask"),
    ExtHostWorkspace: Z("ExtHostWorkspace"),
    ExtHostWindow: Z("ExtHostWindow"),
    ExtHostWebviews: Z("ExtHostWebviews"),
    ExtHostWebviewPanels: Z("ExtHostWebviewPanels"),
    ExtHostCustomEditors: Z("ExtHostCustomEditors"),
    ExtHostWebviewViews: Z("ExtHostWebviewViews"),
    ExtHostEditorInsets: Z("ExtHostEditorInsets"),
    ExtHostEditorTabs: Z("ExtHostEditorTabs"),
    ExtHostProgress: Z("ExtHostProgress"),
    ExtHostComments: Z("ExtHostComments"),
    ExtHostSecretState: Z("ExtHostSecretState"),
    ExtHostStorage: Z("ExtHostStorage"),
    ExtHostUrls: Z("ExtHostUrls"),
    ExtHostUriOpeners: Z("ExtHostUriOpeners"),
    ExtHostProfileContentHandlers: Z("ExtHostProfileContentHandlers"),
    ExtHostOutputService: Z("ExtHostOutputService"),
    ExtHostLabelService: Z("ExtHostLabelService"),
    ExtHostNotebook: Z("ExtHostNotebook"),
    ExtHostNotebookDocuments: Z("ExtHostNotebookDocuments"),
    ExtHostNotebookEditors: Z("ExtHostNotebookEditors"),
    ExtHostNotebookKernels: Z("ExtHostNotebookKernels"),
    ExtHostNotebookRenderers: Z("ExtHostNotebookRenderers"),
    ExtHostNotebookDocumentSaveParticipant: Z("ExtHostNotebookDocumentSaveParticipant"),
    ExtHostInteractive: Z("ExtHostInteractive"),
    ExtHostSpeech: Z("ExtHostSpeech"),
    ExtHostEmbeddings: Z("ExtHostEmbeddings"),
    ExtHostAiRelatedInformation: Z("ExtHostAiRelatedInformation"),
    ExtHostAiEmbeddingVector: Z("ExtHostAiEmbeddingVector"),
    ExtHostTheming: Z("ExtHostTheming"),
    ExtHostTunnelService: Z("ExtHostTunnelService"),
    ExtHostManagedSockets: Z("ExtHostManagedSockets"),
    ExtHostAuthentication: Z("ExtHostAuthentication"),
    ExtHostTimeline: Z("ExtHostTimeline"),
    ExtHostTesting: Z("ExtHostTesting"),
    ExtHostTelemetry: Z("ExtHostTelemetry"),
    ExtHostLocalization: Z("ExtHostLocalization"),
    ExtHostMcp: Z("ExtHostMcp"),
    ExtHostCursor: Z("ExtHostCursor"),
    ExtHostCursorAgentHost: Z("ExtHostCursorAgentHost"),
    ExtHostAgentHostTurns: Z("ExtHostAgentHostTurns"),
    ExtHostShellExec: Z("ExtHostShellExec"),
    ExtHostCursorExplorerProviderService: Z("ExtHostCursorExplorerProviderService"),
    ExtHostSocketProvider: Z("ExtHostSocketProvider"),
    ExtHostSocketConsumer: Z("ExtHostSocketConsumer"),
    ExtHostCheckoutProvider: Z("ExtHostCheckoutProvider")
  };
T(), T();