xY = {
        acceptSuggestionOnCommitCharacter: Aa(new I_(0, "acceptSuggestionOnCommitCharacter", !0, {
          markdownDescription: k(544, null)
        })),
        acceptSuggestionOnEnter: Aa(new EI(1, "acceptSuggestionOnEnter", "on", ["on", "smart", "off"], {
          markdownEnumDescriptions: ["", k(545, null), ""],
          markdownDescription: k(546, null)
        })),
        accessibilitySupport: Aa(new tVc()),
        accessibilityPageSize: Aa(new D0(3, "accessibilityPageSize", 500, 1, Sy.MAX_SAFE_SMALL_INTEGER, {
          description: k(547, null),
          tags: ["accessibility"]
        })),
        ariaLabel: Aa(new IY(4, "ariaLabel", k(548, null))),
        ariaRequired: Aa(new I_(5, "ariaRequired", !1, void 0)),
        screenReaderAnnounceInlineSuggestion: Aa(new I_(8, "screenReaderAnnounceInlineSuggestion", !0, {
          description: k(549, null),
          tags: ["accessibility"]
        })),
        autoClosingBrackets: Aa(new EI(6, "autoClosingBrackets", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", k(550, null), k(551, null), ""],
          description: k(552, null)
        })),
        autoClosingComments: Aa(new EI(7, "autoClosingComments", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", k(553, null), k(554, null), ""],
          description: k(555, null)
        })),
        autoClosingDelete: Aa(new EI(9, "autoClosingDelete", "auto", ["always", "auto", "never"], {
          enumDescriptions: ["", k(556, null), ""],
          description: k(557, null)
        })),
        autoClosingOvertype: Aa(new EI(10, "autoClosingOvertype", "auto", ["always", "auto", "never"], {
          enumDescriptions: ["", k(558, null), ""],
          description: k(559, null)
        })),
        autoClosingQuotes: Aa(new EI(11, "autoClosingQuotes", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", k(560, null), k(561, null), ""],
          description: k(562, null)
        })),
        autoIndent: Aa(new bBt(12, "autoIndent", 4, "full", ["none", "keep", "brackets", "advanced", "full"], ZHg, {
          enumDescriptions: [k(563, null), k(564, null), k(565, null), k(566, null), k(567, null)],
          description: k(568, null)
        })),
        automaticLayout: Aa(new I_(13, "automaticLayout", !1)),
        autoSurround: Aa(new EI(14, "autoSurround", "languageDefined", ["languageDefined", "quotes", "brackets", "never"], {
          enumDescriptions: [k(569, null), k(570, null), k(571, null), ""],
          description: k(572, null)
        })),
        bracketPairColorization: Aa(new MVc()),
        bracketPairGuides: Aa(new DVc()),
        stickyTabStops: Aa(new I_(121, "stickyTabStops", !1, {
          description: k(573, null)
        })),
        codeLens: Aa(new I_(17, "codeLens", !0, {
          description: k(574, null)
        })),
        codeLensFontFamily: Aa(new IY(18, "codeLensFontFamily", "", {
          description: k(575, null)
        })),
        codeLensFontSize: Aa(new D0(19, "codeLensFontSize", 0, 0, 100, {
          type: "number",
          default: 0,
          minimum: 0,
          maximum: 100,
          markdownDescription: k(576, null)
        })),
        colorDecorators: Aa(new I_(20, "colorDecorators", !0, {
          description: k(577, null)
        })),
        colorDecoratorActivatedOn: Aa(new EI(154, "colorDecoratorsActivatedOn", "clickAndHover", ["clickAndHover", "hover", "click"], {
          enumDescriptions: [k(578, null), k(579, null), k(580, null)],
          description: k(581, null)
        })),
        colorDecoratorsLimit: Aa(new D0(21, "colorDecoratorsLimit", 500, 1, 1e6, {
          markdownDescription: k(582, null)
        })),
        columnSelection: Aa(new I_(22, "columnSelection", !1, {
          description: k(583, null)
        })),
        comments: Aa(new nVc()),
        contextmenu: Aa(new I_(24, "contextmenu", !0)),
        copyWithSyntaxHighlighting: Aa(new I_(25, "copyWithSyntaxHighlighting", !0, {
          description: k(584, null)
        })),
        cursorBlinking: Aa(new bBt(26, "cursorBlinking", 1, "blink", ["blink", "smooth", "phase", "expand", "solid", "hidden"], Qjc, {
          description: k(585, null)
        })),
        cursorSmoothCaretAnimation: Aa(new EI(27, "cursorSmoothCaretAnimation", "off", ["off", "explicit", "on"], {
          enumDescriptions: [k(586, null), k(587, null), k(588, null)],
          description: k(589, null)
        })),
        cursorStyle: Aa(new bBt(28, "cursorStyle", 1, "line", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], Gos, {
          description: k(590, null)
        })),
        overtypeCursorStyle: Aa(new bBt(84, "overtypeCursorStyle", 2, "block", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], Gos, {
          description: k(591, null)
        })),
        cursorSurroundingLines: Aa(new D0(29, "cursorSurroundingLines", 0, 0, Sy.MAX_SAFE_SMALL_INTEGER, {
          description: k(592, null)
        })),
        cursorSurroundingLinesStyle: Aa(new EI(30, "cursorSurroundingLinesStyle", "default", ["default", "all"], {
          enumDescriptions: [k(593, null), k(594, null)],
          markdownDescription: k(595, null)
        })),
        cursorWidth: Aa(new D0(31, "cursorWidth", 0, 0, Sy.MAX_SAFE_SMALL_INTEGER, {
          markdownDescription: k(596, null)
        })),
        disableLayerHinting: Aa(new I_(32, "disableLayerHinting", !1)),
        disableMonospaceOptimizations: Aa(new I_(33, "disableMonospaceOptimizations", !1)),
        domReadOnly: Aa(new I_(34, "domReadOnly", !1)),
        dragAndDrop: Aa(new I_(35, "dragAndDrop", !0, {
          description: k(597, null)
        })),
        emptySelectionClipboard: Aa(new rVc()),
        dropIntoEditor: Aa(new BVc()),
        experimentalEditContextEnabled: Aa(new I_(37, "experimentalEditContextEnabled", sw.quality !== "stable", {
          description: k(598, null),
          included: xFt || xts || rb
        })),
        stickyScroll: Aa(new gVc()),
        experimentalGpuAcceleration: Aa(new EI(39, "experimentalGpuAcceleration", "off", ["off", "on"], {
          tags: ["experimental"],
          enumDescriptions: [k(599, null), k(600, null)],
          description: k(601, null)
        })),
        experimentalWhitespaceRendering: Aa(new EI(40, "experimentalWhitespaceRendering", "svg", ["svg", "font", "off"], {
          enumDescriptions: [k(602, null), k(603, null), k(604, null)],
          description: k(605, null)
        })),
        extraEditorClassName: Aa(new IY(41, "extraEditorClassName", "")),
        fastScrollSensitivity: Aa(new bue(42, "fastScrollSensitivity", 5, e => e <= 0 ? 5 : e, {
          markdownDescription: k(606, null)
        })),
        find: Aa(new sVc()),
        fixedOverflowWidgets: Aa(new I_(44, "fixedOverflowWidgets", !1)),
        folding: Aa(new I_(45, "folding", !0, {
          description: k(607, null)
        })),
        foldingStrategy: Aa(new EI(46, "foldingStrategy", "auto", ["auto", "indentation"], {
          enumDescriptions: [k(608, null), k(609, null)],
          description: k(610, null)
        })),
        foldingHighlight: Aa(new I_(47, "foldingHighlight", !0, {
          description: k(611, null)
        })),
        foldingImportsByDefault: Aa(new I_(48, "foldingImportsByDefault", !1, {
          description: k(612, null)
        })),
        foldingMaximumRegions: Aa(new D0(49, "foldingMaximumRegions", 5e3, 10, 65e3, {
          description: k(613, null)
        })),
        unfoldOnClickAfterEndOfLine: Aa(new I_(50, "unfoldOnClickAfterEndOfLine", !1, {
          description: k(614, null)
        })),
        fontFamily: Aa(new IY(51, "fontFamily", _A.fontFamily, {
          description: k(615, null)
        })),
        fontInfo: Aa(new oVc()),
        fontLigatures2: Aa(new H9e()),
        fontSize: Aa(new lVc()),
        fontWeight: Aa(new uVc()),
        fontVariations: Aa(new ywi()),
        formatOnPaste: Aa(new I_(57, "formatOnPaste", !1, {
          description: k(616, null)
        })),
        formatOnType: Aa(new I_(58, "formatOnType", !1, {
          description: k(617, null)
        })),
        glyphMargin: Aa(new I_(59, "glyphMargin", !0, {
          description: k(618, null)
        })),
        gotoLocation: Aa(new dVc()),
        hideCursorInOverviewRuler: Aa(new I_(61, "hideCursorInOverviewRuler", !1, {
          description: k(619, null)
        })),
        hover: Aa(new hVc()),
        inDiffEditor: Aa(new I_(63, "inDiffEditor", !1)),
        letterSpacing: Aa(new bue(65, "letterSpacing", _A.letterSpacing, e => bue.clamp(e, -5, 20), {
          description: k(620, null)
        })),
        lightbulb: Aa(new mVc()),
        lineDecorationsWidth: Aa(new vVc()),
        lineHeight: Aa(new _Vc()),
        lineNumbers: Aa(new TVc()),
        lineNumbersMinChars: Aa(new D0(70, "lineNumbersMinChars", 5, 1, 300)),
        linkedEditing: Aa(new I_(71, "linkedEditing", !1, {
          description: k(621, null)
        })),
        links: Aa(new I_(72, "links", !0, {
          description: k(622, null)
        })),
        matchBrackets: Aa(new EI(73, "matchBrackets", "always", ["always", "near", "never"], {
          description: k(623, null)
        })),
        minimap: Aa(new bVc()),
        mouseStyle: Aa(new EI(75, "mouseStyle", "text", ["text", "default", "copy"])),
        mouseWheelScrollSensitivity: Aa(new bue(76, "mouseWheelScrollSensitivity", 1, e => e === 0 ? 1 : e, {
          markdownDescription: k(624, null)
        })),
        mouseWheelZoom: Aa(new I_(77, "mouseWheelZoom", !1, {
          markdownDescription: k(Di ? 625 : 626, null)
        })),
        multiCursorMergeOverlapping: Aa(new I_(78, "multiCursorMergeOverlapping", !0, {
          description: k(627, null)
        })),
        multiCursorModifier: Aa(new bBt(79, "multiCursorModifier", "altKey", "alt", ["ctrlCmd", "alt"], JHg, {
          markdownEnumDescriptions: [k(628, null), k(629, null)],
          markdownDescription: k(630, null)
        })),
        multiCursorPaste: Aa(new EI(80, "multiCursorPaste", "spread", ["spread", "full"], {
          markdownEnumDescriptions: [k(631, null), k(632, null)],
          markdownDescription: k(633, null)
        })),
        multiCursorLimit: Aa(new D0(81, "multiCursorLimit", 1e4, 1, 1e5, {
          markdownDescription: k(634, null)
        })),
        occurrencesHighlight: Aa(new EI(82, "occurrencesHighlight", "singleFile", ["off", "singleFile", "multiFile"], {
          markdownEnumDescriptions: [k(635, null), k(636, null), k(637, null)],
          markdownDescription: k(638, null)
        })),
        occurrencesHighlightDelay: Aa(new D0(83, "occurrencesHighlightDelay", 0, 0, 2e3, {
          description: k(639, null),
          tags: ["preview"]
        })),
        overtypeOnPaste: Aa(new I_(85, "overtypeOnPaste", !0, {
          description: k(640, null)
        })),
        overviewRulerBorder: Aa(new I_(86, "overviewRulerBorder", !0, {
          description: k(641, null)
        })),
        overviewRulerLanes: Aa(new D0(87, "overviewRulerLanes", 3, 0, 3)),
        padding: Aa(new yVc()),
        pasteAs: Aa(new UVc()),
        parameterHints: Aa(new SVc()),
        peekWidgetDefaultFocus: Aa(new EI(91, "peekWidgetDefaultFocus", "tree", ["tree", "editor"], {
          enumDescriptions: [k(642, null), k(643, null)],
          description: k(644, null)
        })),
        placeholder: Aa(new wVc()),
        definitionLinkOpensInPeek: Aa(new I_(93, "definitionLinkOpensInPeek", !1, {
          description: k(645, null)
        })),
        quickSuggestions: Aa(new CVc()),
        quickSuggestionsDelay: Aa(new D0(95, "quickSuggestionsDelay", 10, 0, Sy.MAX_SAFE_SMALL_INTEGER, {
          description: k(646, null)
        })),
        readOnly: Aa(new I_(96, "readOnly", !1)),
        readOnlyMessage: Aa(new IVc()),
        renameOnType: Aa(new I_(98, "renameOnType", !1, {
          description: k(647, null),
          markdownDeprecationMessage: k(648, null)
        })),
        renderControlCharacters: Aa(new I_(99, "renderControlCharacters", !0, {
          description: k(649, null),
          restricted: !0
        })),
        renderFinalNewline: Aa(new EI(100, "renderFinalNewline", ff ? "dimmed" : "on", ["off", "on", "dimmed"], {
          description: k(650, null)
        })),
        renderLineHighlight: Aa(new EI(101, "renderLineHighlight", "line", ["none", "gutter", "line", "all"], {
          enumDescriptions: ["", "", "", k(651, null)],
          description: k(652, null)
        })),
        renderLineHighlightOnlyWhenFocus: Aa(new I_(102, "renderLineHighlightOnlyWhenFocus", !1, {
          description: k(653, null)
        })),
        renderValidationDecorations: Aa(new EI(103, "renderValidationDecorations", "editable", ["editable", "on", "off"])),
        renderWhitespace: Aa(new EI(104, "renderWhitespace", "selection", ["none", "boundary", "selection", "trailing", "all"], {
          enumDescriptions: ["", k(654, null), k(655, null), k(656, null), ""],
          description: k(657, null)
        })),
        revealHorizontalRightPadding: Aa(new D0(105, "revealHorizontalRightPadding", 15, 0, 1e3)),
        roundedSelection: Aa(new I_(106, "roundedSelection", !0, {
          description: k(658, null)
        })),
        rulers: Aa(new EVc()),
        scrollbar: Aa(new xVc()),
        scrollBeyondLastColumn: Aa(new D0(109, "scrollBeyondLastColumn", 4, 0, Sy.MAX_SAFE_SMALL_INTEGER, {
          description: k(659, null)
        })),
        scrollBeyondLastLine: Aa(new I_(110, "scrollBeyondLastLine", !0, {
          description: k(660, null)
        })),
        scrollPredominantAxis: Aa(new I_(111, "scrollPredominantAxis", !0, {
          description: k(661, null)
        })),
        selectionClipboard: Aa(new I_(112, "selectionClipboard", !0, {
          description: k(662, null),
          included: ff
        })),
        selectionHighlight: Aa(new I_(113, "selectionHighlight", !0, {
          description: k(663, null)
        })),
        selectOnLineNumbers: Aa(new I_(114, "selectOnLineNumbers", !0)),
        showFoldingControls: Aa(new EI(115, "showFoldingControls", "mouseover", ["always", "never", "mouseover"], {
          enumDescriptions: [k(664, null), k(665, null), k(666, null)],
          description: k(667, null)
        })),
        showUnused: Aa(new I_(116, "showUnused", !0, {
          description: k(668, null)
        })),
        showDeprecated: Aa(new I_(145, "showDeprecated", !0, {
          description: k(669, null)
        })),
        inlayHints: Aa(new fVc()),
        snippetSuggestions: Aa(new EI(117, "snippetSuggestions", "inline", ["top", "bottom", "inline", "none"], {
          enumDescriptions: [k(670, null), k(671, null), k(672, null), k(673, null)],
          description: k(674, null)
        })),
        smartSelect: Aa(new LVc()),
        smoothScrolling: Aa(new I_(119, "smoothScrolling", !1, {
          description: k(675, null)
        })),
        stopRenderingLineAfter: Aa(new D0(122, "stopRenderingLineAfter", 1e4, -1, Sy.MAX_SAFE_SMALL_INTEGER)),
        suggest: Aa(new PVc()),
        inlineSuggest: Aa(new RVc()),
        inlineCompletionsAccessibilityVerbose: Aa(new I_(155, "inlineCompletionsAccessibilityVerbose", !1, {
          description: k(676, null)
        })),
        automaticLayoutIgnoreHeight: Aa(new I_(156, "automaticLayoutIgnoreHeight", !1)),
        suggestFontSize: Aa(new D0(124, "suggestFontSize", 0, 0, 1e3, {
          markdownDescription: k(677, null, "`0`", "`#editor.fontSize#`")
        })),
        suggestLineHeight: Aa(new D0(125, "suggestLineHeight", 0, 0, 1e3, {
          markdownDescription: k(678, null, "`0`", "`#editor.lineHeight#`")
        })),
        suggestOnTriggerCharacters: Aa(new I_(126, "suggestOnTriggerCharacters", !0, {
          description: k(679, null)
        })),
        suggestSelection: Aa(new EI(127, "suggestSelection", "first", ["first", "recentlyUsed", "recentlyUsedByPrefix"], {
          markdownEnumDescriptions: [k(680, null), k(681, null), k(682, null)],
          description: k(683, null)
        })),
        tabCompletion: Aa(new EI(128, "tabCompletion", "off", ["on", "off", "onlySnippets"], {
          enumDescriptions: [k(684, null), k(685, null), k(686, null)],
          description: k(687, null)
        })),
        tabIndex: Aa(new D0(129, "tabIndex", 0, -1, Sy.MAX_SAFE_SMALL_INTEGER)),
        unicodeHighlight: Aa(new AVc()),
        unusualLineTerminators: Aa(new EI(131, "unusualLineTerminators", "prompt", ["auto", "off", "prompt"], {
          enumDescriptions: [k(688, null), k(689, null), k(690, null)],
          description: k(691, null)
        })),
        useShadowDOM: Aa(new I_(132, "useShadowDOM", !0)),
        useTabStops: Aa(new I_(133, "useTabStops", !0, {
          description: k(692, null)
        })),
        wordBreak: Aa(new EI(134, "wordBreak", "normal", ["normal", "keepAll"], {
          markdownEnumDescriptions: [k(693, null), k(694, null)],
          description: k(695, null)
        })),
        wordSegmenterLocales: Aa(new NVc()),
        wordSeparators: Aa(new IY(136, "wordSeparators", vYe, {
          description: k(696, null)
        })),
        wordWrap: Aa(new EI(137, "wordWrap", "off", ["off", "on", "wordWrapColumn", "bounded"], {
          markdownEnumDescriptions: [k(697, null), k(698, null), k(699, null), k(700, null)],
          description: k(701, null)
        })),
        wordWrapBreakAfterCharacters: Aa(new IY(138, "wordWrapBreakAfterCharacters", " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63")),
        wordWrapBreakBeforeCharacters: Aa(new IY(139, "wordWrapBreakBeforeCharacters", "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B")),
        wordWrapColumn: Aa(new D0(140, "wordWrapColumn", 80, 1, Sy.MAX_SAFE_SMALL_INTEGER, {
          markdownDescription: k(702, null)
        })),
        wordWrapOverride1: Aa(new EI(141, "wordWrapOverride1", "inherit", ["off", "on", "inherit"])),
        wordWrapOverride2: Aa(new EI(142, "wordWrapOverride2", "inherit", ["off", "on", "inherit"])),
        effectiveCursorStyle: Aa(new aVc()),
        editorClassName: Aa(new iVc()),
        defaultColorDecorators: Aa(new EI(153, "defaultColorDecorators", "auto", ["auto", "always", "never"], {
          enumDescriptions: [k(703, null), k(704, null), k(705, null)],
          description: k(706, null)
        })),
        pixelRatio: Aa(new kVc()),
        tabFocusMode: Aa(new I_(150, "tabFocusMode", !1, {
          markdownDescription: k(707, null)
        })),
        layoutInfo: Aa(new Vos()),
        wrappingInfo: Aa(new FVc()),
        wrappingIndent: Aa(new OVc()),
        wrappingStrategy: Aa(new pVc()),
        effectiveExperimentalEditContextEnabled: Aa(new cVc()),
        commentOnLineNumbers: Aa(new I_(158, "commentOnLineNumbers", !1, {
          description: k(708, null)
        }))
      }