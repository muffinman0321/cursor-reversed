var WUe,
  y6v = W({
    "SplitButton.js"() {
      "use strict";

      I(), Tf(), Ehl(), Qiu(), lCn(), xM(), pw(), ip(), pF(), C2(), WUe = {
        mainFullWidth: {
          kzQI83: "ui-1iyjqo2",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        dropdown: {
          kmuXW: "ui-2lah0s",
          kOIVth: "ui-137clkk",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kzqmXN: "ui-16bvwqk ui-ah2vel ui-1h3pki4",
          $$css: !0
        },
        dropdownWithLeadingIcon: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-cbmsab ui-1mt5wgp ui-1j2v8xj",
          kpe85a: "ui-g31tg3",
          kE3dHu: "ui-43mhey",
          $$css: !0
        },
        dropdownRounded: {
          kpe85a: "ui-14ndyrl",
          kzqmXN: "ui-ig3iin ui-4qnxre ui-5kl4et",
          $$css: !0
        },
        dropdownWithLeadingIconRounded: {
          kzqmXN: "ui-14atkfc",
          kpe85a: "ui-1jkygx ui-pgs8de ui-1f2yi34 ui-dj55lt",
          $$css: !0
        },
        dropdownIcon: {
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          kGuDYH: "ui-dzlmae",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      };
    }
  }),
  rHs,
  DMu = W({
    "shared.js"() {
      "use strict";

      I(), rHs = ["sidebar", "chrome", "editor", "base", "accent", "accentForegroundBright", "onPrimary", "brand", "focus", "success", "successFill", "successFillHover", "successFillPressed", "successFillBright", "successForeground", "successForegroundHover", "successForegroundBright", "warn", "warnFill", "warnFillHover", "warnFillPressed", "warnFillBright", "warnForeground", "warnForegroundHover", "warnForegroundBright", "danger", "dangerFill", "dangerFillHover", "dangerFillPressed", "dangerFillBright", "dangerForeground", "dangerForegroundHover", "dangerForegroundBright", "added", "addedForegroundBright", "modified", "modifiedForegroundBright", "removed", "removedForegroundBright", "untracked", "untrackedForegroundBright", "terminalAnsiBlack", "terminalAnsiRed", "terminalAnsiYellow", "terminalAnsiGreen", "terminalAnsiCyan", "terminalAnsiBlue", "terminalAnsiMagenta", "terminalAnsiWhite", "terminalAnsiBrightBlack", "terminalAnsiBrightRed", "terminalAnsiBrightYellow", "terminalAnsiBrightGreen", "terminalAnsiBrightCyan", "terminalAnsiBrightBlue", "terminalAnsiBrightMagenta", "terminalAnsiBrightWhite", "red", "redFill", "redFillHover", "redFillPressed", "redFillBright", "redForeground", "redForegroundHover", "redForegroundBright", "orange", "orangeFill", "orangeFillHover", "orangeFillPressed", "orangeFillBright", "orangeForeground", "orangeForegroundHover", "orangeForegroundBright", "yellow", "yellowFill", "yellowFillHover", "yellowFillPressed", "yellowFillBright", "yellowForeground", "yellowForegroundHover", "yellowForegroundBright", "green", "greenFill", "greenFillHover", "greenFillPressed", "greenFillBright", "greenForeground", "greenForegroundHover", "greenForegroundBright", "cyan", "cyanFill", "cyanFillHover", "cyanFillPressed", "cyanFillBright", "cyanForeground", "cyanForegroundHover", "cyanForegroundBright", "blue", "blueFill", "blueFillHover", "blueFillPressed", "blueFillBright", "blueForeground", "blueForegroundHover", "blueForegroundBright", "magenta", "magentaFill", "magentaFillHover", "magentaFillPressed", "magentaFillBright", "magentaForeground", "magentaForegroundHover", "magentaForegroundBright", "purple", "purpleFill", "purpleFillHover", "purpleFillPressed", "purpleFillBright", "purpleForeground", "purpleForegroundHover", "purpleForegroundBright", "brown", "brownFill", "brownFillHover", "brownFillPressed", "brownFillBright", "brownForeground", "brownForegroundHover", "brownForegroundBright", "diffAddedLineBackground", "diffAddedTextBackground", "diffRemovedLineBackground", "diffRemovedTextBackground"];
    }
  }),
  S6v,
  PMu,
  LMu,
  sHs,
  NMu,
  k6v = W({
    "semantic-schema.js"() {
      "use strict";

      I(), eTu(), DMu(), S6v = new Set(rHs), PMu = zLv("light"), LMu = {
        foreground: {
          op: "ref",
          ref: "base"
        },
        textPrimary: {
          op: "ref",
          ref: "base"
        },
        textSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 74
        },
        textTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 60
        },
        textQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 36
        },
        textInvert: {
          op: "ref",
          ref: "editor"
        },
        textMedia: {
          op: "mixWhite",
          whitePercent: 100
        },
        textActive: {
          op: "ref",
          ref: "textPrimary"
        },
        textFocused: {
          op: "ref",
          ref: "textPrimary"
        },
        textOnPrimary: {
          op: "ref",
          ref: "onPrimary"
        },
        textOnPrimarySecondary: {
          op: "mixTransparent",
          ref: "onPrimary",
          percent: 74
        },
        ...PMu,
        textAccent: {
          op: "ref",
          ref: "accent"
        },
        textLink: {
          op: "ref",
          ref: "textBluePrimary"
        },
        bgLinkHover: {
          op: "ref",
          ref: "bgBlueSecondary"
        },
        iconPrimary: {
          op: "ref",
          ref: "base"
        },
        iconSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 66
        },
        iconTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 52
        },
        iconQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 28
        },
        iconAccentPrimary: {
          op: "ref",
          ref: "accentForegroundBright"
        },
        iconOnPrimary: {
          op: "ref",
          ref: "onPrimary"
        },
        iconOnPrimarySecondary: {
          op: "mixTransparent",
          ref: "onPrimary",
          percent: 66
        },
        bgPrimary: {
          op: "mixTransparent",
          ref: "base",
          percent: 20
        },
        bgSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 14
        },
        bgTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 8
        },
        bgQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 6
        },
        bgQuinary: {
          op: "mixTransparent",
          ref: "base",
          percent: 4
        },
        bgMedia: {
          op: "mixBlack",
          blackPercent: 72
        },
        bgMediaHover: {
          op: "mixBlack",
          blackPercent: 54
        },
        bgElevated: {
          op: "ref",
          ref: "editor"
        },
        bgChrome: {
          op: "ref",
          ref: "chrome"
        },
        bgCard: {
          op: "ref",
          ref: "bgQuaternary"
        },
        bgInput: {
          op: "ref",
          ref: "editor"
        },
        bgInputField: {
          op: "mixTransparentOverlay",
          ref: "base",
          percent: 3
        },
        bgInputSurface: {
          op: "ref",
          ref: "bgQuaternary"
        },
        bgEditor: {
          op: "ref",
          ref: "editor"
        },
        bgSidebar: {
          op: "ref",
          ref: "sidebar"
        },
        bgDiffInserted: {
          op: "ref",
          ref: "diffAddedLineBackground"
        },
        bgDiffRemoved: {
          op: "ref",
          ref: "diffRemovedLineBackground"
        },
        bgGitAddedHover: {
          op: "mixTwo",
          k1: "base",
          p1: 10,
          k2: "added"
        },
        bgGitModifiedHover: {
          op: "mixTwo",
          k1: "base",
          p1: 10,
          k2: "modified"
        },
        bgGitRemovedHover: {
          op: "mixTwo",
          k1: "base",
          p1: 10,
          k2: "removed"
        },
        bgGitUntrackedHover: {
          op: "mixTwo",
          k1: "base",
          p1: 10,
          k2: "untracked"
        },
        bgActive: {
          op: "mixTransparent",
          ref: "base",
          percent: 16
        },
        bgFocused: {
          op: "mixTransparent",
          ref: "base",
          percent: 22
        },
        bgAccent: {
          op: "ref",
          ref: "accent"
        },
        bgAccentHover: {
          op: "mixTwo",
          k1: "base",
          p1: 10,
          k2: "accent"
        },
        strokeControlDivider: {
          op: "mixBlack",
          blackPercent: 16
        },
        strokeControlDividerMonochrome: {
          op: "mixTransparent",
          ref: "editor",
          percent: 16
        },
        strokePrimary: {
          op: "mixTransparent",
          ref: "base",
          percent: 20
        },
        strokeSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 12
        },
        strokeMedia: {
          op: "mixWhite",
          whitePercent: 12
        },
        strokeTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 8
        },
        strokeTertiaryOpaque: {
          op: "mixTwo",
          k1: "base",
          p1: 8,
          k2: "chrome"
        },
        strokeQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 4
        },
        strokeFocused: {
          op: "ref",
          ref: "focus",
          fadePercent: 15
        },
        strokeFocusRing: {
          op: "ref",
          ref: "accent"
        },
        strokeHighContrast: {
          op: "mixTransparent",
          ref: "base",
          percent: 0
        },
        shadowPrimary: {
          op: "mixBlack",
          blackPercent: 20
        },
        shadowSecondary: {
          op: "mixTransparent",
          ref: "shadowPrimary",
          percent: 60
        },
        shadowTertiary: {
          op: "mixTransparent",
          ref: "shadowPrimary",
          percent: 30
        },
        shadowWorkbench: {
          op: "shadow",
          candidates: [{
            x: 0,
            y: 0,
            blur: 8,
            spread: 2,
            primaryMixPercent: 40
          }]
        },
        boxShadowSm: {
          op: "shadow",
          candidates: [{
            x: 0,
            y: 2,
            blur: 8,
            spread: 0,
            shadowToken: "shadowSecondary"
          }]
        },
        boxShadowBase: {
          op: "shadow",
          candidates: [{
            x: 0,
            y: 0,
            blur: 8,
            spread: 2,
            shadowToken: "shadowPrimary"
          }]
        },
        boxShadowSoft: {
          op: "shadow",
          candidates: [{
            x: 0,
            y: 0,
            blur: 8,
            spread: 2,
            shadowToken: "shadowTertiary"
          }]
        },
        boxShadowPopup: {
          op: "shadow",
          candidates: [{
            x: 0,
            y: 3,
            blur: 8,
            spread: 0,
            shadowToken: "shadowSecondary"
          }, {
            x: 0,
            y: 2,
            blur: 5,
            spread: 0,
            shadowToken: "shadowSecondary"
          }, {
            x: 0,
            y: 1,
            blur: 1,
            spread: 0,
            shadowToken: "shadowSecondary"
          }]
        },
        boxShadowLg: {
          op: "shadow",
          candidates: [{
            inset: !0,
            x: 0,
            y: 0,
            blur: 4,
            spread: 0,
            literalColor: "oklch(1 0 0 / 0.05)"
          }, {
            x: 0,
            y: 0,
            blur: 3,
            spread: 0,
            shadowToken: "shadowSecondary"
          }, {
            x: 0,
            y: 16,
            blur: 24,
            spread: 0,
            shadowToken: "shadowTertiary"
          }]
        },
        boxShadowXl: {
          op: "shadow",
          candidates: [{
            inset: !0,
            x: 0,
            y: 0,
            blur: 4,
            spread: 0,
            literalColor: "oklch(1 0 0 / 0.05)"
          }, {
            x: 0,
            y: 0,
            blur: 6,
            spread: 8,
            shadowToken: "shadowSecondary"
          }, {
            x: 0,
            y: 24,
            blur: 16,
            spread: 6,
            shadowToken: "shadowTertiary"
          }]
        },
        buttonDangerBackground: {
          op: "ref",
          ref: "bgDangerPrimary"
        },
        buttonDangerForeground: {
          op: "ref",
          ref: "textInvert"
        },
        buttonDangerHoverBackground: {
          op: "mixBlackRef",
          ref: "dangerFill",
          colorPercent: 85
        },
        buttonDangerActiveBackground: {
          op: "ref",
          ref: "buttonDangerHoverBackground"
        },
        buttonDangerSoftBackground: {
          op: "ref",
          ref: "bgDangerQuaternary"
        },
        buttonDangerSoftHoverBackground: {
          op: "ref",
          ref: "bgDangerTertiary"
        },
        controlDisabledBackground: {
          op: "ref",
          ref: "bgQuinary"
        },
        controlDisabledBorder: {
          op: "ref",
          ref: "strokeTertiary"
        },
        controlDisabledForeground: {
          op: "ref",
          ref: "textQuaternary"
        },
        buttonPrimaryBackground: {
          op: "ref",
          ref: "bgAccent"
        },
        buttonPrimaryForeground: {
          op: "ref",
          ref: "textOnPrimary"
        },
        buttonPrimaryHoverBackground: {
          op: "ref",
          ref: "bgAccentHover"
        },
        buttonPrimaryActiveBackground: {
          op: "ref",
          ref: "buttonPrimaryHoverBackground"
        },
        buttonSecondaryBackground: {
          op: "ref",
          ref: "bgTertiary"
        },
        buttonSecondaryForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        buttonSecondaryHoverBackground: {
          op: "ref",
          ref: "bgSecondary"
        },
        buttonSuccessBackground: {
          op: "ref",
          ref: "bgSuccessPrimary"
        },
        buttonSuccessForeground: {
          op: "ref",
          ref: "textInvert"
        },
        buttonSuccessHoverBackground: {
          op: "mixWhiteRef",
          ref: "successFill",
          colorPercent: 85
        },
        buttonSuccessActiveBackground: {
          op: "ref",
          ref: "buttonSuccessHoverBackground"
        },
        buttonSuccessSoftBackground: {
          op: "ref",
          ref: "bgSuccessQuaternary"
        },
        buttonSuccessSoftHoverBackground: {
          op: "ref",
          ref: "bgSuccessTertiary"
        },
        buttonWarningBackground: {
          op: "ref",
          ref: "bgWarningPrimary"
        },
        buttonWarningForeground: {
          op: "ref",
          ref: "textInvert"
        },
        buttonWarningHoverBackground: {
          op: "mixTwoOklab",
          k1: "base",
          p1: 10,
          k2: "warnFill"
        },
        buttonWarningActiveBackground: {
          op: "ref",
          ref: "buttonWarningHoverBackground"
        },
        buttonWarningSoftBackground: {
          op: "ref",
          ref: "bgWarningQuaternary"
        },
        buttonWarningSoftHoverBackground: {
          op: "ref",
          ref: "bgWarningTertiary"
        },
        titlebarActiveForeground: {
          op: "ref",
          ref: "textSecondary"
        },
        titlebarInactiveForeground: {
          op: "ref",
          ref: "textTertiary"
        },
        commandCenterForeground: {
          op: "ref",
          ref: "textSecondary"
        },
        commandCenterBackground: {
          op: "ref",
          ref: "bgTertiary"
        },
        commandCenterBorder: {
          op: "ref",
          ref: "strokeSecondary"
        },
        commandCenterActiveForeground: {
          op: "ref",
          ref: "textSecondary"
        },
        commandCenterActiveBorder: {
          op: "ref",
          ref: "strokePrimary"
        },
        commandCenterActiveBackground: {
          op: "ref",
          ref: "bgSecondary"
        },
        commandCenterInactiveForeground: {
          op: "ref",
          ref: "textTertiary"
        },
        commandCenterInactiveBorder: {
          op: "ref",
          ref: "strokeSecondary"
        },
        terminalBackground: {
          op: "ref",
          ref: "chrome"
        },
        terminalForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        terminalSelectionBackground: {
          op: "mixTransparent",
          ref: "base",
          percent: 12
        },
        scrollbarThumbBackground: {
          op: "mixTransparentOverlay",
          ref: "base",
          percent: 14
        },
        scrollbarThumbHoverBackground: {
          op: "mixTransparentOverlay",
          ref: "base",
          percent: 22
        },
        scrollbarThumbActiveBackground: {
          op: "mixTransparentOverlay",
          ref: "base",
          percent: 26
        },
        scrollbarShadow: {
          op: "ref",
          ref: "shadowPrimary"
        },
        progressBarBackground: {
          op: "ref",
          ref: "accent"
        },
        toolbarHoverBackground: {
          op: "ref",
          ref: "bgTertiary"
        },
        inputBorder: {
          op: "ref",
          ref: "strokeSecondary"
        },
        inputPlaceholderForeground: {
          op: "ref",
          ref: "textQuaternary"
        },
        editorForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        editorLineHighlightBackground: {
          op: "mixTransparent",
          ref: "base",
          percent: 8
        },
        editorLineNumberForeground: {
          op: "ref",
          ref: "textTertiary"
        },
        editorLineNumberActiveForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        editorCursorForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        editorSelectionBackground: {
          op: "mixTransparent",
          ref: "accent",
          percent: 42
        },
        editorInactiveSelectionBackground: {
          op: "mixTransparent",
          ref: "accent",
          percent: 30
        },
        editorSelectionHighlightBackground: {
          op: "mixTransparentAlpha",
          key: "accent",
          percent: 32,
          alpha: 128 / 255
        },
        editorWidgetBackground: {
          op: "ref",
          ref: "bgElevated"
        },
        editorWidgetBorder: {
          op: "ref",
          ref: "strokeSecondary"
        },
        editorWidgetForeground: {
          op: "ref",
          ref: "textPrimary"
        },
        editorGutterBackground: {
          op: "ref",
          ref: "editor"
        },
        editorWhitespaceForeground: {
          op: "mixTransparent",
          ref: "base",
          percent: 22
        },
        editorBracketMatchBackground: {
          op: "mixTransparent",
          ref: "success",
          percent: 22
        },
        editorBracketMatchBorder: {
          op: "mixTransparent",
          ref: "base",
          percent: 52
        },
        editorIndentGuideBackground: {
          op: "mixTransparent",
          ref: "base",
          percent: 22
        },
        editorIndentGuideActiveBackground: {
          op: "mixTransparent",
          ref: "base",
          percent: 40
        },
        editorFindMatchBackground: {
          op: "mixTransparent",
          ref: "warn",
          percent: 72
        },
        editorFindMatchHighlightBackground: {
          op: "mixTransparentOverlay",
          ref: "warn",
          percent: 32
        },
        bgSearchMatch: {
          op: "mixTransparentOverlay",
          ref: "yellow",
          percent: 22
        },
        bgSearchMatchCurrent: {
          op: "mixTransparentOverlay",
          ref: "yellow",
          percent: 32
        },
        textCodeBlockBackground: {
          op: "ref",
          ref: "bgElevated"
        },
        textLinkActive: {
          op: "ref",
          ref: "accent"
        }
      }, sHs = {
        textPrimary: {
          op: "ref",
          ref: "base"
        },
        textSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 84
        },
        textTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 72
        },
        textQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 60
        },
        textGitAddedSecondary: {
          op: "mixTransparent",
          ref: "added",
          percent: 88
        },
        textGitAddedTertiary: {
          op: "mixTransparent",
          ref: "added",
          percent: 76
        },
        textGitAddedQuaternary: {
          op: "mixTransparent",
          ref: "added",
          percent: 64
        },
        textGitModifiedSecondary: {
          op: "mixTransparent",
          ref: "modified",
          percent: 88
        },
        textGitModifiedTertiary: {
          op: "mixTransparent",
          ref: "modified",
          percent: 76
        },
        textGitModifiedQuaternary: {
          op: "mixTransparent",
          ref: "modified",
          percent: 64
        },
        textGitRemovedSecondary: {
          op: "mixTransparent",
          ref: "removed",
          percent: 88
        },
        textGitRemovedTertiary: {
          op: "mixTransparent",
          ref: "removed",
          percent: 76
        },
        textGitRemovedQuaternary: {
          op: "mixTransparent",
          ref: "removed",
          percent: 64
        },
        textGitUntrackedSecondary: {
          op: "mixTransparent",
          ref: "untracked",
          percent: 88
        },
        textGitUntrackedTertiary: {
          op: "mixTransparent",
          ref: "untracked",
          percent: 76
        },
        textGitUntrackedQuaternary: {
          op: "mixTransparent",
          ref: "untracked",
          percent: 64
        },
        textRedSecondary: {
          op: "mixTransparent",
          ref: "redForeground",
          percent: 88
        },
        textYellowSecondary: {
          op: "mixTransparent",
          ref: "yellowForeground",
          percent: 88
        },
        textGreenSecondary: {
          op: "mixTransparent",
          ref: "greenForeground",
          percent: 88
        },
        textMagentaSecondary: {
          op: "mixTransparent",
          ref: "magentaForeground",
          percent: 88
        },
        textPurpleSecondary: {
          op: "mixTransparent",
          ref: "purpleForeground",
          percent: 88
        },
        textCyanSecondary: {
          op: "mixTransparent",
          ref: "cyanForeground",
          percent: 88
        },
        textBlueSecondary: {
          op: "mixTransparent",
          ref: "blueForeground",
          percent: 88
        },
        textOrangeSecondary: {
          op: "mixTransparent",
          ref: "orangeForeground",
          percent: 88
        },
        textAccentSecondary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 88
        },
        iconGitAddedSecondary: {
          op: "mixTransparent",
          ref: "addedForegroundBright",
          percent: 80
        },
        iconGitAddedTertiary: {
          op: "mixTransparent",
          ref: "addedForegroundBright",
          percent: 68
        },
        iconGitAddedQuaternary: {
          op: "mixTransparent",
          ref: "addedForegroundBright",
          percent: 56
        },
        iconGitModifiedSecondary: {
          op: "mixTransparent",
          ref: "modifiedForegroundBright",
          percent: 80
        },
        iconGitModifiedTertiary: {
          op: "mixTransparent",
          ref: "modifiedForegroundBright",
          percent: 68
        },
        iconGitModifiedQuaternary: {
          op: "mixTransparent",
          ref: "modifiedForegroundBright",
          percent: 56
        },
        iconGitRemovedSecondary: {
          op: "mixTransparent",
          ref: "removedForegroundBright",
          percent: 80
        },
        iconGitRemovedTertiary: {
          op: "mixTransparent",
          ref: "removedForegroundBright",
          percent: 68
        },
        iconGitRemovedQuaternary: {
          op: "mixTransparent",
          ref: "removedForegroundBright",
          percent: 56
        },
        iconGitUntrackedSecondary: {
          op: "mixTransparent",
          ref: "untrackedForegroundBright",
          percent: 80
        },
        iconGitUntrackedTertiary: {
          op: "mixTransparent",
          ref: "untrackedForegroundBright",
          percent: 68
        },
        iconGitUntrackedQuaternary: {
          op: "mixTransparent",
          ref: "untrackedForegroundBright",
          percent: 56
        },
        iconRedSecondary: {
          op: "mixTransparent",
          ref: "redForegroundBright",
          percent: 80
        },
        iconYellowSecondary: {
          op: "mixTransparent",
          ref: "yellowForegroundBright",
          percent: 80
        },
        iconGreenSecondary: {
          op: "mixTransparent",
          ref: "greenForegroundBright",
          percent: 80
        },
        iconMagentaSecondary: {
          op: "mixTransparent",
          ref: "magentaForegroundBright",
          percent: 80
        },
        iconPurpleSecondary: {
          op: "mixTransparent",
          ref: "purpleForegroundBright",
          percent: 80
        },
        iconCyanSecondary: {
          op: "mixTransparent",
          ref: "cyanForegroundBright",
          percent: 80
        },
        iconBlueSecondary: {
          op: "mixTransparent",
          ref: "blueForegroundBright",
          percent: 80
        },
        iconOrangeSecondary: {
          op: "mixTransparent",
          ref: "orangeForegroundBright",
          percent: 80
        },
        iconAccentSecondary: {
          op: "mixTransparent",
          ref: "accentForegroundBright",
          percent: 80
        },
        iconPrimary: {
          op: "ref",
          ref: "base"
        },
        iconSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 76
        },
        iconTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 64
        },
        iconQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 52
        },
        bgPrimary: {
          op: "mixTransparent",
          ref: "base",
          percent: 36
        },
        bgSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 24
        },
        bgTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 14
        },
        bgQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 8
        },
        bgQuinary: {
          op: "mixTransparent",
          ref: "base",
          percent: 5
        },
        bgInputField: {
          op: "ref",
          ref: "bgInput"
        },
        bgInputSurface: {
          op: "ref",
          ref: "bgInput"
        },
        bgYellowSecondary: {
          op: "mixTransparent",
          ref: "yellowFillBright",
          percent: 24
        },
        bgRedSecondary: {
          op: "mixTransparent",
          ref: "redFillBright",
          percent: 24
        },
        bgGreenSecondary: {
          op: "mixTransparent",
          ref: "greenFillBright",
          percent: 24
        },
        bgMagentaSecondary: {
          op: "mixTransparent",
          ref: "magentaFillBright",
          percent: 24
        },
        bgCyanSecondary: {
          op: "mixTransparent",
          ref: "cyanFillBright",
          percent: 24
        },
        bgBlueSecondary: {
          op: "mixTransparent",
          ref: "blueFillBright",
          percent: 24
        },
        strokePrimary: {
          op: "mixTransparent",
          ref: "base",
          percent: 48
        },
        strokeSecondary: {
          op: "mixTransparent",
          ref: "base",
          percent: 36
        },
        strokeTertiary: {
          op: "mixTransparent",
          ref: "base",
          percent: 28
        },
        strokeTertiaryOpaque: {
          op: "mixTwo",
          k1: "base",
          p1: 28,
          k2: "chrome"
        },
        strokeQuaternary: {
          op: "mixTransparent",
          ref: "base",
          percent: 20
        },
        strokeGitAddedSecondary: {
          op: "mixTransparent",
          ref: "added",
          percent: 56
        },
        strokeGitModified: {
          op: "mixTransparent",
          ref: "modified",
          percent: 80
        },
        strokeGitModifiedSecondary: {
          op: "mixTransparent",
          ref: "modified",
          percent: 56
        },
        strokeGitRemovedSecondary: {
          op: "mixTransparent",
          ref: "removed",
          percent: 56
        },
        strokeGitUntracked: {
          op: "mixTransparent",
          ref: "untracked",
          percent: 80
        },
        strokeGitUntrackedSecondary: {
          op: "mixTransparent",
          ref: "untracked",
          percent: 56
        },
        strokeAccent: {
          op: "mixTransparent",
          ref: "accent",
          percent: 80
        },
        strokeAccentSecondary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 56
        },
        strokeRedPrimary: {
          op: "mixTransparent",
          ref: "redFill",
          percent: 80
        },
        strokeRedSecondary: {
          op: "mixTransparent",
          ref: "redFill",
          percent: 56
        },
        strokeYellowPrimary: {
          op: "mixTransparent",
          ref: "yellowFill",
          percent: 80
        },
        strokeYellowSecondary: {
          op: "mixTransparent",
          ref: "yellowFill",
          percent: 56
        },
        strokeGreenPrimary: {
          op: "mixTransparent",
          ref: "greenFill",
          percent: 80
        },
        strokeGreenSecondary: {
          op: "mixTransparent",
          ref: "greenFill",
          percent: 56
        },
        strokeMagentaPrimary: {
          op: "mixTransparent",
          ref: "magentaFill",
          percent: 80
        },
        strokeMagentaSecondary: {
          op: "mixTransparent",
          ref: "magentaFill",
          percent: 56
        },
        strokeCyanPrimary: {
          op: "mixTransparent",
          ref: "cyanFill",
          percent: 80
        },
        strokeCyanSecondary: {
          op: "mixTransparent",
          ref: "cyanFill",
          percent: 56
        },
        strokeBluePrimary: {
          op: "mixTransparent",
          ref: "blueFill",
          percent: 80
        },
        strokeBlueSecondary: {
          op: "mixTransparent",
          ref: "blueFill",
          percent: 56
        },
        strokeFocused: {
          op: "ref",
          ref: "focus",
          fadePercent: 100
        },
        strokeFocusRing: {
          op: "ref",
          ref: "focus"
        },
        strokeHighContrast: {
          op: "mixTransparent",
          ref: "base",
          percent: 36
        },
        textRedTertiary: {
          op: "mixTransparent",
          ref: "redForeground",
          percent: 76
        },
        textOrangeTertiary: {
          op: "mixTransparent",
          ref: "orangeForeground",
          percent: 76
        },
        textYellowTertiary: {
          op: "mixTransparent",
          ref: "yellowForeground",
          percent: 76
        },
        textGreenTertiary: {
          op: "mixTransparent",
          ref: "greenForeground",
          percent: 76
        },
        textCyanTertiary: {
          op: "mixTransparent",
          ref: "cyanForeground",
          percent: 76
        },
        textBlueTertiary: {
          op: "mixTransparent",
          ref: "blueForeground",
          percent: 76
        },
        textMagentaTertiary: {
          op: "mixTransparent",
          ref: "magentaForeground",
          percent: 76
        },
        textPurpleTertiary: {
          op: "mixTransparent",
          ref: "purpleForeground",
          percent: 76
        },
        textAccentTertiary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 76
        },
        textRedQuaternary: {
          op: "mixTransparent",
          ref: "redForeground",
          percent: 64
        },
        textOrangeQuaternary: {
          op: "mixTransparent",
          ref: "orangeForeground",
          percent: 64
        },
        textYellowQuaternary: {
          op: "mixTransparent",
          ref: "yellowForeground",
          percent: 64
        },
        textGreenQuaternary: {
          op: "mixTransparent",
          ref: "greenForeground",
          percent: 64
        },
        textCyanQuaternary: {
          op: "mixTransparent",
          ref: "cyanForeground",
          percent: 64
        },
        textBlueQuaternary: {
          op: "mixTransparent",
          ref: "blueForeground",
          percent: 64
        },
        textMagentaQuaternary: {
          op: "mixTransparent",
          ref: "magentaForeground",
          percent: 64
        },
        textPurpleQuaternary: {
          op: "mixTransparent",
          ref: "purpleForeground",
          percent: 64
        },
        textAccentQuaternary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 64
        },
        iconRedTertiary: {
          op: "mixTransparent",
          ref: "redForegroundBright",
          percent: 68
        },
        iconOrangeTertiary: {
          op: "mixTransparent",
          ref: "orangeForegroundBright",
          percent: 68
        },
        iconYellowTertiary: {
          op: "mixTransparent",
          ref: "yellowForegroundBright",
          percent: 68
        },
        iconGreenTertiary: {
          op: "mixTransparent",
          ref: "greenForegroundBright",
          percent: 68
        },
        iconCyanTertiary: {
          op: "mixTransparent",
          ref: "cyanForegroundBright",
          percent: 68
        },
        iconBlueTertiary: {
          op: "mixTransparent",
          ref: "blueForegroundBright",
          percent: 68
        },
        iconMagentaTertiary: {
          op: "mixTransparent",
          ref: "magentaForegroundBright",
          percent: 68
        },
        iconPurpleTertiary: {
          op: "mixTransparent",
          ref: "purpleForegroundBright",
          percent: 68
        },
        iconAccentTertiary: {
          op: "mixTransparent",
          ref: "accentForegroundBright",
          percent: 68
        },
        iconRedQuaternary: {
          op: "mixTransparent",
          ref: "redForegroundBright",
          percent: 56
        },
        iconOrangeQuaternary: {
          op: "mixTransparent",
          ref: "orangeForegroundBright",
          percent: 56
        },
        iconYellowQuaternary: {
          op: "mixTransparent",
          ref: "yellowForegroundBright",
          percent: 56
        },
        iconGreenQuaternary: {
          op: "mixTransparent",
          ref: "greenForegroundBright",
          percent: 56
        },
        iconCyanQuaternary: {
          op: "mixTransparent",
          ref: "cyanForegroundBright",
          percent: 56
        },
        iconBlueQuaternary: {
          op: "mixTransparent",
          ref: "blueForegroundBright",
          percent: 56
        },
        iconMagentaQuaternary: {
          op: "mixTransparent",
          ref: "magentaForegroundBright",
          percent: 56
        },
        iconPurpleQuaternary: {
          op: "mixTransparent",
          ref: "purpleForegroundBright",
          percent: 56
        },
        iconAccentQuaternary: {
          op: "mixTransparent",
          ref: "accentForegroundBright",
          percent: 56
        },
        strokePurplePrimary: {
          op: "mixTransparent",
          ref: "purpleFill",
          percent: 80
        },
        strokePurpleSecondary: {
          op: "mixTransparent",
          ref: "purpleFill",
          percent: 56
        },
        strokeRedTertiary: {
          op: "mixTransparent",
          ref: "redFill",
          percent: 40
        },
        strokeOrangeTertiary: {
          op: "mixTransparent",
          ref: "orangeFill",
          percent: 40
        },
        strokeYellowTertiary: {
          op: "mixTransparent",
          ref: "yellowFill",
          percent: 40
        },
        strokeGreenTertiary: {
          op: "mixTransparent",
          ref: "greenFill",
          percent: 40
        },
        strokeCyanTertiary: {
          op: "mixTransparent",
          ref: "cyanFill",
          percent: 40
        },
        strokeBlueTertiary: {
          op: "mixTransparent",
          ref: "blueFill",
          percent: 40
        },
        strokeMagentaTertiary: {
          op: "mixTransparent",
          ref: "magentaFill",
          percent: 40
        },
        strokePurpleTertiary: {
          op: "mixTransparent",
          ref: "purpleFill",
          percent: 40
        },
        strokeAccentTertiary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 40
        },
        strokeRedQuaternary: {
          op: "mixTransparent",
          ref: "redFill",
          percent: 28
        },
        strokeOrangeQuaternary: {
          op: "mixTransparent",
          ref: "orangeFill",
          percent: 28
        },
        strokeYellowQuaternary: {
          op: "mixTransparent",
          ref: "yellowFill",
          percent: 28
        },
        strokeGreenQuaternary: {
          op: "mixTransparent",
          ref: "greenFill",
          percent: 28
        },
        strokeCyanQuaternary: {
          op: "mixTransparent",
          ref: "cyanFill",
          percent: 28
        },
        strokeBlueQuaternary: {
          op: "mixTransparent",
          ref: "blueFill",
          percent: 28
        },
        strokeMagentaQuaternary: {
          op: "mixTransparent",
          ref: "magentaFill",
          percent: 28
        },
        strokePurpleQuaternary: {
          op: "mixTransparent",
          ref: "purpleFill",
          percent: 28
        },
        strokeAccentQuaternary: {
          op: "mixTransparent",
          ref: "accent",
          percent: 28
        }
      }, NMu = {
        light: {
          shadowPrimary: {
            op: "mixBlack",
            blackPercent: 6
          },
          boxShadowPopup: {
            op: "shadow",
            candidates: [{
              x: 0,
              y: 6,
              blur: 18,
              spread: 0,
              literalColor: "lch(0% 0 0 / 0.02)"
            }, {
              x: 0,
              y: 3,
              blur: 9,
              spread: 0,
              literalColor: "lch(0% 0 0 / 0.04)"
            }, {
              x: 0,
              y: 1,
              blur: 1,
              spread: 0,
              literalColor: "lch(0% 0 0 / 0.04)"
            }]
          }
        },
        dark: {
          ...b8s("dark")
        },
        lightHighContrast: {
          ...b8s("lightHighContrast"),
          ...sHs
        },
        darkHighContrast: {
          ...b8s("darkHighContrast"),
          ...sHs
        }
      };
    }
  });