Nve = {
        acceptSuggestionOnCommitCharacter: tc(new M1(0, "acceptSuggestionOnCommitCharacter", !0, {
          markdownDescription: D(544, null)
        })),
        acceptSuggestionOnEnter: tc(new vP(1, "acceptSuggestionOnEnter", "on", ["on", "smart", "off"], {
          markdownEnumDescriptions: ["", D(545, null), ""],
          markdownDescription: D(546, null)
        })),
        accessibilitySupport: tc(new meh()),
        accessibilityPageSize: tc(new $I(3, "accessibilityPageSize", 500, 1, rI.MAX_SAFE_SMALL_INTEGER, {
          description: D(547, null),
          tags: ["accessibility"]
        })),
        ariaLabel: tc(new uoe(4, "ariaLabel", D(548, null))),
        ariaRequired: tc(new M1(5, "ariaRequired", !1, void 0)),
        screenReaderAnnounceInlineSuggestion: tc(new M1(8, "screenReaderAnnounceInlineSuggestion", !0, {
          description: D(549, null),
          tags: ["accessibility"]
        })),
        autoClosingBrackets: tc(new vP(6, "autoClosingBrackets", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", D(550, null), D(551, null), ""],
          description: D(552, null)
        })),
        autoClosingComments: tc(new vP(7, "autoClosingComments", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", D(553, null), D(554, null), ""],
          description: D(555, null)
        })),
        autoClosingDelete: tc(new vP(9, "autoClosingDelete", "auto", ["always", "auto", "never"], {
          enumDescriptions: ["", D(556, null), ""],
          description: D(557, null)
        })),
        autoClosingOvertype: tc(new vP(10, "autoClosingOvertype", "auto", ["always", "auto", "never"], {
          enumDescriptions: ["", D(558, null), ""],
          description: D(559, null)
        })),
        autoClosingQuotes: tc(new vP(11, "autoClosingQuotes", "languageDefined", ["always", "languageDefined", "beforeWhitespace", "never"], {
          enumDescriptions: ["", D(560, null), D(561, null), ""],
          description: D(562, null)
        })),
        autoIndent: tc(new g_n(12, "autoIndent", 4, "full", ["none", "keep", "brackets", "advanced", "full"], hd1, {
          enumDescriptions: [D(563, null), D(564, null), D(565, null), D(566, null), D(567, null)],
          description: D(568, null)
        })),
        automaticLayout: tc(new M1(13, "automaticLayout", !1)),
        autoSurround: tc(new vP(14, "autoSurround", "languageDefined", ["languageDefined", "quotes", "brackets", "never"], {
          enumDescriptions: [D(569, null), D(570, null), D(571, null), ""],
          description: D(572, null)
        })),
        bracketPairColorization: tc(new Geh()),
        bracketPairGuides: tc(new qeh()),
        stickyTabStops: tc(new M1(121, "stickyTabStops", !1, {
          description: D(573, null)
        })),
        codeLens: tc(new M1(17, "codeLens", !0, {
          description: D(574, null)
        })),
        codeLensFontFamily: tc(new uoe(18, "codeLensFontFamily", "", {
          description: D(575, null)
        })),
        codeLensFontSize: tc(new $I(19, "codeLensFontSize", 0, 0, 100, {
          type: "number",
          default: 0,
          minimum: 0,
          maximum: 100,
          markdownDescription: D(576, null)
        })),
        colorDecorators: tc(new M1(20, "colorDecorators", !0, {
          description: D(577, null)
        })),
        colorDecoratorActivatedOn: tc(new vP(154, "colorDecoratorsActivatedOn", "clickAndHover", ["clickAndHover", "hover", "click"], {
          enumDescriptions: [D(578, null), D(579, null), D(580, null)],
          description: D(581, null)
        })),
        colorDecoratorsLimit: tc(new $I(21, "colorDecoratorsLimit", 500, 1, 1e6, {
          markdownDescription: D(582, null)
        })),
        columnSelection: tc(new M1(22, "columnSelection", !1, {
          description: D(583, null)
        })),
        comments: tc(new feh()),
        contextmenu: tc(new M1(24, "contextmenu", !0)),
        copyWithSyntaxHighlighting: tc(new M1(25, "copyWithSyntaxHighlighting", !0, {
          description: D(584, null)
        })),
        cursorBlinking: tc(new g_n(26, "cursorBlinking", 1, "blink", ["blink", "smooth", "phase", "expand", "solid", "hidden"], pd1, {
          description: D(585, null)
        })),
        cursorSmoothCaretAnimation: tc(new vP(27, "cursorSmoothCaretAnimation", "off", ["off", "explicit", "on"], {
          enumDescriptions: [D(586, null), D(587, null), D(588, null)],
          description: D(589, null)
        })),
        cursorStyle: tc(new g_n(28, "cursorStyle", 1, "line", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], deh, {
          description: D(590, null)
        })),
        overtypeCursorStyle: tc(new g_n(84, "overtypeCursorStyle", 2, "block", ["line", "block", "underline", "line-thin", "block-outline", "underline-thin"], deh, {
          description: D(591, null)
        })),
        cursorSurroundingLines: tc(new $I(29, "cursorSurroundingLines", 0, 0, rI.MAX_SAFE_SMALL_INTEGER, {
          description: D(592, null)
        })),
        cursorSurroundingLinesStyle: tc(new vP(30, "cursorSurroundingLinesStyle", "default", ["default", "all"], {
          enumDescriptions: [D(593, null), D(594, null)],
          markdownDescription: D(595, null)
        })),
        cursorWidth: tc(new $I(31, "cursorWidth", 0, 0, rI.MAX_SAFE_SMALL_INTEGER, {
          markdownDescription: D(596, null)
        })),
        disableLayerHinting: tc(new M1(32, "disableLayerHinting", !1)),
        disableMonospaceOptimizations: tc(new M1(33, "disableMonospaceOptimizations", !1)),
        domReadOnly: tc(new M1(34, "domReadOnly", !1)),
        dragAndDrop: tc(new M1(35, "dragAndDrop", !0, {
          description: D(597, null)
        })),
        emptySelectionClipboard: tc(new veh()),
        dropIntoEditor: tc(new Qeh()),
        experimentalEditContextEnabled: tc(new M1(37, "experimentalEditContextEnabled", Qw.quality !== "stable", {
          description: D(598, null),
          included: Jbr || bMo || vw
        })),
        stickyScroll: tc(new xeh()),
        experimentalGpuAcceleration: tc(new vP(39, "experimentalGpuAcceleration", "off", ["off", "on"], {
          tags: ["experimental"],
          enumDescriptions: [D(599, null), D(600, null)],
          description: D(601, null)
        })),
        experimentalWhitespaceRendering: tc(new vP(40, "experimentalWhitespaceRendering", "svg", ["svg", "font", "off"], {
          enumDescriptions: [D(602, null), D(603, null), D(604, null)],
          description: D(605, null)
        })),
        extraEditorClassName: tc(new uoe(41, "extraEditorClassName", "")),
        fastScrollSensitivity: tc(new h0e(42, "fastScrollSensitivity", 5, t => t <= 0 ? 5 : t, {
          markdownDescription: D(606, null)
        })),
        find: tc(new _eh()),
        fixedOverflowWidgets: tc(new M1(44, "fixedOverflowWidgets", !1)),
        folding: tc(new M1(45, "folding", !0, {
          description: D(607, null)
        })),
        foldingStrategy: tc(new vP(46, "foldingStrategy", "auto", ["auto", "indentation"], {
          enumDescriptions: [D(608, null), D(609, null)],
          description: D(610, null)
        })),
        foldingHighlight: tc(new M1(47, "foldingHighlight", !0, {
          description: D(611, null)
        })),
        foldingImportsByDefault: tc(new M1(48, "foldingImportsByDefault", !1, {
          description: D(612, null)
        })),
        foldingMaximumRegions: tc(new $I(49, "foldingMaximumRegions", 5e3, 10, 65e3, {
          description: D(613, null)
        })),
        unfoldOnClickAfterEndOfLine: tc(new M1(50, "unfoldOnClickAfterEndOfLine", !1, {
          description: D(614, null)
        })),
        fontFamily: tc(new uoe(51, "fontFamily", W3.fontFamily, {
          description: D(615, null)
        })),
        fontInfo: tc(new beh()),
        fontLigatures2: tc(new _nt()),
        fontSize: tc(new keh()),
        fontWeight: tc(new weh()),
        fontVariations: tc(new Yxr()),
        formatOnPaste: tc(new M1(57, "formatOnPaste", !1, {
          description: D(616, null)
        })),
        formatOnType: tc(new M1(58, "formatOnType", !1, {
          description: D(617, null)
        })),
        glyphMargin: tc(new M1(59, "glyphMargin", !0, {
          description: D(618, null)
        })),
        gotoLocation: tc(new Ceh()),
        hideCursorInOverviewRuler: tc(new M1(61, "hideCursorInOverviewRuler", !1, {
          description: D(619, null)
        })),
        hover: tc(new Teh()),
        inDiffEditor: tc(new M1(63, "inDiffEditor", !1)),
        letterSpacing: tc(new h0e(65, "letterSpacing", W3.letterSpacing, t => h0e.clamp(t, -5, 20), {
          description: D(620, null)
        })),
        lightbulb: tc(new Ieh()),
        lineDecorationsWidth: tc(new Reh()),
        lineHeight: tc(new Peh()),
        lineNumbers: tc(new Beh()),
        lineNumbersMinChars: tc(new $I(70, "lineNumbersMinChars", 5, 1, 300)),
        linkedEditing: tc(new M1(71, "linkedEditing", !1, {
          description: D(621, null)
        })),
        links: tc(new M1(72, "links", !0, {
          description: D(622, null)
        })),
        matchBrackets: tc(new vP(73, "matchBrackets", "always", ["always", "near", "never"], {
          description: D(623, null)
        })),
        minimap: tc(new Meh()),
        mouseStyle: tc(new vP(75, "mouseStyle", "text", ["text", "default", "copy"])),
        mouseWheelScrollSensitivity: tc(new h0e(76, "mouseWheelScrollSensitivity", 1, t => t === 0 ? 1 : t, {
          markdownDescription: D(624, null)
        })),
        mouseWheelZoom: tc(new M1(77, "mouseWheelZoom", !1, {
          markdownDescription: D(vr ? 625 : 626, null)
        })),
        multiCursorMergeOverlapping: tc(new M1(78, "multiCursorMergeOverlapping", !0, {
          description: D(627, null)
        })),
        multiCursorModifier: tc(new g_n(79, "multiCursorModifier", "altKey", "alt", ["ctrlCmd", "alt"], fd1, {
          markdownEnumDescriptions: [D(628, null), D(629, null)],
          markdownDescription: D(630, null)
        })),
        multiCursorPaste: tc(new vP(80, "multiCursorPaste", "spread", ["spread", "full"], {
          markdownEnumDescriptions: [D(631, null), D(632, null)],
          markdownDescription: D(633, null)
        })),
        multiCursorLimit: tc(new $I(81, "multiCursorLimit", 1e4, 1, 1e5, {
          markdownDescription: D(634, null)
        })),
        occurrencesHighlight: tc(new vP(82, "occurrencesHighlight", "singleFile", ["off", "singleFile", "multiFile"], {
          markdownEnumDescriptions: [D(635, null), D(636, null), D(637, null)],
          markdownDescription: D(638, null)
        })),
        occurrencesHighlightDelay: tc(new $I(83, "occurrencesHighlightDelay", 0, 0, 2e3, {
          description: D(639, null),
          tags: ["preview"]
        })),
        overtypeOnPaste: tc(new M1(85, "overtypeOnPaste", !0, {
          description: D(640, null)
        })),
        overviewRulerBorder: tc(new M1(86, "overviewRulerBorder", !0, {
          description: D(641, null)
        })),
        overviewRulerLanes: tc(new $I(87, "overviewRulerLanes", 3, 0, 3)),
        padding: tc(new Deh()),
        pasteAs: tc(new Zeh()),
        parameterHints: tc(new Neh()),
        peekWidgetDefaultFocus: tc(new vP(91, "peekWidgetDefaultFocus", "tree", ["tree", "editor"], {
          enumDescriptions: [D(642, null), D(643, null)],
          description: D(644, null)
        })),
        placeholder: tc(new Oeh()),
        definitionLinkOpensInPeek: tc(new M1(93, "definitionLinkOpensInPeek", !1, {
          description: D(645, null)
        })),
        quickSuggestions: tc(new Feh()),
        quickSuggestionsDelay: tc(new $I(95, "quickSuggestionsDelay", 10, 0, rI.MAX_SAFE_SMALL_INTEGER, {
          description: D(646, null)
        })),
        readOnly: tc(new M1(96, "readOnly", !1)),
        readOnlyMessage: tc(new jeh()),
        renameOnType: tc(new M1(98, "renameOnType", !1, {
          description: D(647, null),
          markdownDeprecationMessage: D(648, null)
        })),
        renderControlCharacters: tc(new M1(99, "renderControlCharacters", !0, {
          description: D(649, null),
          restricted: !0
        })),
        renderFinalNewline: tc(new vP(100, "renderFinalNewline", n_ ? "dimmed" : "on", ["off", "on", "dimmed"], {
          description: D(650, null)
        })),
        renderLineHighlight: tc(new vP(101, "renderLineHighlight", "line", ["none", "gutter", "line", "all"], {
          enumDescriptions: ["", "", "", D(651, null)],
          description: D(652, null)
        })),
        renderLineHighlightOnlyWhenFocus: tc(new M1(102, "renderLineHighlightOnlyWhenFocus", !1, {
          description: D(653, null)
        })),
        renderValidationDecorations: tc(new vP(103, "renderValidationDecorations", "editable", ["editable", "on", "off"])),
        renderWhitespace: tc(new vP(104, "renderWhitespace", "selection", ["none", "boundary", "selection", "trailing", "all"], {
          enumDescriptions: ["", D(654, null), D(655, null), D(656, null), ""],
          description: D(657, null)
        })),
        revealHorizontalRightPadding: tc(new $I(105, "revealHorizontalRightPadding", 15, 0, 1e3)),
        roundedSelection: tc(new M1(106, "roundedSelection", !0, {
          description: D(658, null)
        })),
        rulers: tc(new Ueh()),
        scrollbar: tc(new $eh()),
        scrollBeyondLastColumn: tc(new $I(109, "scrollBeyondLastColumn", 4, 0, rI.MAX_SAFE_SMALL_INTEGER, {
          description: D(659, null)
        })),
        scrollBeyondLastLine: tc(new M1(110, "scrollBeyondLastLine", !0, {
          description: D(660, null)
        })),
        scrollPredominantAxis: tc(new M1(111, "scrollPredominantAxis", !0, {
          description: D(661, null)
        })),
        selectionClipboard: tc(new M1(112, "selectionClipboard", !0, {
          description: D(662, null),
          included: n_
        })),
        selectionHighlight: tc(new M1(113, "selectionHighlight", !0, {
          description: D(663, null)
        })),
        selectOnLineNumbers: tc(new M1(114, "selectOnLineNumbers", !0)),
        showFoldingControls: tc(new vP(115, "showFoldingControls", "mouseover", ["always", "never", "mouseover"], {
          enumDescriptions: [D(664, null), D(665, null), D(666, null)],
          description: D(667, null)
        })),
        showUnused: tc(new M1(116, "showUnused", !0, {
          description: D(668, null)
        })),
        showDeprecated: tc(new M1(145, "showDeprecated", !0, {
          description: D(669, null)
        })),
        inlayHints: tc(new Aeh()),
        snippetSuggestions: tc(new vP(117, "snippetSuggestions", "inline", ["top", "bottom", "inline", "none"], {
          enumDescriptions: [D(670, null), D(671, null), D(672, null), D(673, null)],
          description: D(674, null)
        })),
        smartSelect: tc(new Veh()),
        smoothScrolling: tc(new M1(119, "smoothScrolling", !1, {
          description: D(675, null)
        })),
        stopRenderingLineAfter: tc(new $I(122, "stopRenderingLineAfter", 1e4, -1, rI.MAX_SAFE_SMALL_INTEGER)),
        suggest: tc(new zeh()),
        inlineSuggest: tc(new Weh()),
        inlineCompletionsAccessibilityVerbose: tc(new M1(155, "inlineCompletionsAccessibilityVerbose", !1, {
          description: D(676, null)
        })),
        automaticLayoutIgnoreHeight: tc(new M1(156, "automaticLayoutIgnoreHeight", !1)),
        suggestFontSize: tc(new $I(124, "suggestFontSize", 0, 0, 1e3, {
          markdownDescription: D(677, null, "`0`", "`#editor.fontSize#`")
        })),
        suggestLineHeight: tc(new $I(125, "suggestLineHeight", 0, 0, 1e3, {
          markdownDescription: D(678, null, "`0`", "`#editor.lineHeight#`")
        })),
        suggestOnTriggerCharacters: tc(new M1(126, "suggestOnTriggerCharacters", !0, {
          description: D(679, null)
        })),
        suggestSelection: tc(new vP(127, "suggestSelection", "first", ["first", "recentlyUsed", "recentlyUsedByPrefix"], {
          markdownEnumDescriptions: [D(680, null), D(681, null), D(682, null)],
          description: D(683, null)
        })),
        tabCompletion: tc(new vP(128, "tabCompletion", "off", ["on", "off", "onlySnippets"], {
          enumDescriptions: [D(684, null), D(685, null), D(686, null)],
          description: D(687, null)
        })),
        tabIndex: tc(new $I(129, "tabIndex", 0, -1, rI.MAX_SAFE_SMALL_INTEGER)),
        unicodeHighlight: tc(new Heh()),
        unusualLineTerminators: tc(new vP(131, "unusualLineTerminators", "prompt", ["auto", "off", "prompt"], {
          enumDescriptions: [D(688, null), D(689, null), D(690, null)],
          description: D(691, null)
        })),
        useShadowDOM: tc(new M1(132, "useShadowDOM", !0)),
        useTabStops: tc(new M1(133, "useTabStops", !0, {
          description: D(692, null)
        })),
        wordBreak: tc(new vP(134, "wordBreak", "normal", ["normal", "keepAll"], {
          markdownEnumDescriptions: [D(693, null), D(694, null)],
          description: D(695, null)
        })),
        wordSegmenterLocales: tc(new Keh()),
        wordSeparators: tc(new uoe(136, "wordSeparators", pai, {
          description: D(696, null)
        })),
        wordWrap: tc(new vP(137, "wordWrap", "off", ["off", "on", "wordWrapColumn", "bounded"], {
          markdownEnumDescriptions: [D(697, null), D(698, null), D(699, null), D(700, null)],
          description: D(701, null)
        })),
        wordWrapBreakAfterCharacters: tc(new uoe(138, "wordWrapBreakAfterCharacters", " 	})]?|/&.,;\xA2\xB0\u2032\u2033\u2030\u2103\u3001\u3002\uFF61\uFF64\uFFE0\uFF0C\uFF0E\uFF1A\uFF1B\uFF1F\uFF01\uFF05\u30FB\uFF65\u309D\u309E\u30FD\u30FE\u30FC\u30A1\u30A3\u30A5\u30A7\u30A9\u30C3\u30E3\u30E5\u30E7\u30EE\u30F5\u30F6\u3041\u3043\u3045\u3047\u3049\u3063\u3083\u3085\u3087\u308E\u3095\u3096\u31F0\u31F1\u31F2\u31F3\u31F4\u31F5\u31F6\u31F7\u31F8\u31F9\u31FA\u31FB\u31FC\u31FD\u31FE\u31FF\u3005\u303B\uFF67\uFF68\uFF69\uFF6A\uFF6B\uFF6C\uFF6D\uFF6E\uFF6F\uFF70\u201D\u3009\u300B\u300D\u300F\u3011\u3015\uFF09\uFF3D\uFF5D\uFF63")),
        wordWrapBreakBeforeCharacters: tc(new uoe(139, "wordWrapBreakBeforeCharacters", "([{\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B\uFF5B\uFF62\xA3\xA5\uFF04\uFFE1\uFFE5+\uFF0B")),
        wordWrapColumn: tc(new $I(140, "wordWrapColumn", 80, 1, rI.MAX_SAFE_SMALL_INTEGER, {
          markdownDescription: D(702, null)
        })),
        wordWrapOverride1: tc(new vP(141, "wordWrapOverride1", "inherit", ["off", "on", "inherit"])),
        wordWrapOverride2: tc(new vP(142, "wordWrapOverride2", "inherit", ["off", "on", "inherit"])),
        effectiveCursorStyle: tc(new yeh()),
        editorClassName: tc(new geh()),
        defaultColorDecorators: tc(new vP(153, "defaultColorDecorators", "auto", ["auto", "always", "never"], {
          enumDescriptions: [D(703, null), D(704, null), D(705, null)],
          description: D(706, null)
        })),
        pixelRatio: tc(new Leh()),
        tabFocusMode: tc(new M1(150, "tabFocusMode", !1, {
          markdownDescription: D(707, null)
        })),
        layoutInfo: tc(new kYo()),
        wrappingInfo: tc(new Xeh()),
        wrappingIndent: tc(new Yeh()),
        wrappingStrategy: tc(new Eeh()),
        effectiveExperimentalEditContextEnabled: tc(new Seh()),
        commentOnLineNumbers: tc(new M1(158, "commentOnLineNumbers", !1, {
          description: D(708, null)
        }))
      }