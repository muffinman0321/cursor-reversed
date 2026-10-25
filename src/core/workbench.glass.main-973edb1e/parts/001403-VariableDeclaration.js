var zwn,
  wWr,
  nEp,
  iEp,
  rEp,
  sEp,
  oEp,
  CWr,
  PWt,
  Vwn,
  Dwe,
  TWr,
  EWr,
  IWr,
  xWr,
  LDa,
  aEp,
  ODa = L({
    "tokens.js"() {
      "use strict";

      E(), ykt(), zwn = {
        text: {
          primary: "var(--vscode-foreground)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 74%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 60%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 36%, transparent)",
          invert: "var(--vscode-editor-background)",
          active: "var(--vscode-list-activeSelectionForeground)",
          focused: "var(--vscode-list-focusForeground)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 78%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 78%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 78%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 78%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 78%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 78%, transparent)",
          link: "var(--cursor-text-link)"
        },
        icon: {
          primary: "var(--vscode-foreground)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 66%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 52%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 28%, transparent)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 70%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 70%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 70%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 70%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 70%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 70%, transparent)",
          purplePrimary: "var(--vscode-charts-purple)",
          purpleSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 70%, transparent)",
          accentPrimary: "var(--vscode-button-background)",
          accentSecondary: "color-mix(in srgb, var(--vscode-button-background) 70%, transparent)"
        },
        bg: {
          primary: "color-mix(in srgb, var(--vscode-foreground) 20%, transparent)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 14%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 8%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          quinary: "color-mix(in srgb, var(--vscode-foreground) 4%, transparent)",
          elevated: "var(--vscode-dropdown-background, var(--vscode-quickInput-background))",
          card: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          input: "var(--vscode-input-background)",
          chrome: "var(--vscode-terminal-background, var(--vscode-panel-background, var(--vscode-sideBar-background)))",
          editor: "var(--vscode-editor-background)",
          sidebar: "var(--vscode-sideBar-background)",
          diffInserted: "var(--vscode-diffEditor-insertedLineBackground)",
          diffRemoved: "var(--vscode-diffEditor-removedLineBackground)",
          active: "var(--vscode-list-activeSelectionBackground)",
          focused: "var(--vscode-list-focusBackground)",
          redPrimary: "var(--vscode-charts-red)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 12%, transparent)",
          yellowPrimary: "var(--vscode-charts-yellow)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 12%, transparent)",
          greenPrimary: "var(--vscode-charts-green)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 12%, transparent)",
          magentaPrimary: "var(--vscode-charts-purple)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 12%, transparent)",
          cyanPrimary: "var(--vscode-charts-blue)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 12%, transparent)",
          orangePrimary: "var(--vscode-charts-orange)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 12%, transparent)",
          purplePrimary: "var(--vscode-charts-purple)",
          purpleSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 12%, transparent)",
          purpleTertiary: "color-mix(in srgb, var(--vscode-charts-purple) 8%, transparent)"
        },
        stroke: {
          primary: "color-mix(in srgb, var(--vscode-foreground) 20%, transparent)",
          secondary: "color-mix(in srgb, var(--vscode-foreground) 12%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          quaternary: "color-mix(in srgb, var(--vscode-foreground) 6%, transparent)",
          focused: "var(--vscode-focusBorder)",
          accent: "color-mix(in srgb, var(--vscode-button-background) 56%, transparent)",
          redPrimary: "color-mix(in srgb, var(--vscode-charts-red) 56%, transparent)",
          redSecondary: "color-mix(in srgb, var(--vscode-charts-red) 32%, transparent)",
          yellowPrimary: "color-mix(in srgb, var(--vscode-charts-yellow) 56%, transparent)",
          yellowSecondary: "color-mix(in srgb, var(--vscode-charts-yellow) 32%, transparent)",
          greenPrimary: "color-mix(in srgb, var(--vscode-charts-green) 56%, transparent)",
          greenSecondary: "color-mix(in srgb, var(--vscode-charts-green) 32%, transparent)",
          magentaPrimary: "color-mix(in srgb, var(--vscode-charts-purple) 56%, transparent)",
          magentaSecondary: "color-mix(in srgb, var(--vscode-charts-purple) 32%, transparent)",
          cyanPrimary: "color-mix(in srgb, var(--vscode-charts-blue) 56%, transparent)",
          cyanSecondary: "color-mix(in srgb, var(--vscode-charts-blue) 32%, transparent)",
          orangePrimary: "color-mix(in srgb, var(--vscode-charts-orange) 56%, transparent)",
          orangeSecondary: "color-mix(in srgb, var(--vscode-charts-orange) 32%, transparent)"
        },
        shadow: {
          primary: "var(--vscode-widget-shadow)",
          secondary: "color-mix(in srgb, var(--vscode-widget-shadow) 60%, transparent)",
          tertiary: "color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)"
        },
        boxShadow: {
          sm: "0 2px 8px 0px var(--cursor-shadow-secondary)",
          base: "0 0 8px 2px var(--cursor-shadow-primary)",
          soft: "0 0 8px 2px var(--cursor-shadow-tertiary)",
          popup: "0 3px 8px var(--cursor-shadow-secondary), 0 2px 5px var(--cursor-shadow-secondary), 0 1px 1px var(--cursor-shadow-secondary)",
          lg: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 3px 0 var(--cursor-shadow-secondary), 0 16px 24px 0 var(--cursor-shadow-tertiary)",
          xl: "0 0 4px 0 oklch(1 0 0 / 0.05) inset, 0 0 6px 8px var(--cursor-shadow-secondary), 0 24px 16px 6px var(--cursor-shadow-tertiary)",
          workbench: "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 40%, transparent)"
        },
        fontFamily: {
          sans: "var(--cursor-font-family, var(--vscode-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif))",
          mono: "var(--cursor-font-family-mono, var(--monaco-monospace-font, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace))"
        },
        scrollbar: {
          verticalSize: "var(--vscode-scrollbar-vertical-size, 14px)",
          horizontalSize: "var(--vscode-scrollbar-horizontal-size, 12px)",
          thumbBackground: "var(--vscode-scrollbarSlider-background)",
          thumbHoverBackground: "var(--vscode-scrollbarSlider-hoverBackground)",
          thumbActiveBackground: "var(--vscode-scrollbarSlider-activeBackground)"
        },
        syntax: {
          foreground: "oklch(0.878 0.01 286.202)",
          background: "oklch(0.209 0 0)",
          keyword: "oklch(0.811 0.079 191.639)",
          string: "oklch(0.769 0.132 329.919)",
          function: "oklch(0.805 0.097 58.138)",
          number: "oklch(0.849 0.086 80.222)",
          comment: "oklch(0.919 0 0 / 0.369)",
          constant: "oklch(0.854 0.131 83.385)",
          parameter: "oklch(0.878 0.01 286.202)",
          punctuation: "oklch(0.878 0.01 286.202)",
          link: "oklch(0.799 0.106 249.274)",
          stringExpression: "oklch(0.769 0.132 329.919)"
        },
        button: {
          background: "var(--vscode-button-background)",
          foreground: "var(--vscode-button-foreground)",
          hoverBackground: "var(--vscode-button-hoverBackground)",
          secondaryBackground: "var(--vscode-button-secondaryBackground)",
          secondaryForeground: "var(--vscode-button-secondaryForeground)",
          secondaryHoverBackground: "var(--vscode-button-secondaryHoverBackground)"
        }
      }, wWr = {
        primary: "var(--cursor-text-primary)",
        secondary: "var(--cursor-text-secondary)",
        tertiary: "var(--cursor-text-tertiary)",
        quaternary: "var(--cursor-text-quaternary)",
        invert: "var(--cursor-text-invert)",
        media: "var(--cursor-text-media)",
        active: "var(--cursor-text-active)",
        focused: "var(--cursor-text-focused)",
        gitAddedPrimary: "var(--cursor-text-git-added-primary)",
        gitAddedSecondary: "var(--cursor-text-git-added-secondary)",
        gitAddedTertiary: "var(--cursor-text-git-added-tertiary)",
        gitAddedQuaternary: "var(--cursor-text-git-added-quaternary)",
        gitModifiedPrimary: "var(--cursor-text-git-modified-primary)",
        gitModifiedSecondary: "var(--cursor-text-git-modified-secondary)",
        gitModifiedTertiary: "var(--cursor-text-git-modified-tertiary)",
        gitModifiedQuaternary: "var(--cursor-text-git-modified-quaternary)",
        gitRemovedPrimary: "var(--cursor-text-git-removed-primary)",
        gitRemovedSecondary: "var(--cursor-text-git-removed-secondary)",
        gitRemovedTertiary: "var(--cursor-text-git-removed-tertiary)",
        gitRemovedQuaternary: "var(--cursor-text-git-removed-quaternary)",
        gitUntrackedPrimary: "var(--cursor-text-git-untracked-primary)",
        gitUntrackedSecondary: "var(--cursor-text-git-untracked-secondary)",
        gitUntrackedTertiary: "var(--cursor-text-git-untracked-tertiary)",
        gitUntrackedQuaternary: "var(--cursor-text-git-untracked-quaternary)",
        redPrimary: "var(--cursor-text-red-primary)",
        redSecondary: "var(--cursor-text-red-secondary)",
        yellowPrimary: "var(--cursor-text-yellow-primary)",
        yellowSecondary: "var(--cursor-text-yellow-secondary)",
        greenPrimary: "var(--cursor-text-green-primary)",
        greenSecondary: "var(--cursor-text-green-secondary)",
        magentaPrimary: "var(--cursor-text-magenta-primary)",
        magentaSecondary: "var(--cursor-text-magenta-secondary)",
        cyanPrimary: "var(--cursor-text-cyan-primary)",
        cyanSecondary: "var(--cursor-text-cyan-secondary)",
        orangePrimary: "var(--cursor-text-orange-primary)",
        orangeSecondary: "var(--cursor-text-orange-secondary)",
        link: "var(--cursor-text-link)"
      }, nEp = {
        primary: "var(--cursor-icon-primary)",
        secondary: "var(--cursor-icon-secondary)",
        tertiary: "var(--cursor-icon-tertiary)",
        quaternary: "var(--cursor-icon-quaternary)",
        gitAddedPrimary: "var(--cursor-icon-git-added-primary)",
        gitAddedSecondary: "var(--cursor-icon-git-added-secondary)",
        gitAddedTertiary: "var(--cursor-icon-git-added-tertiary)",
        gitAddedQuaternary: "var(--cursor-icon-git-added-quaternary)",
        gitModifiedPrimary: "var(--cursor-icon-git-modified-primary)",
        gitModifiedSecondary: "var(--cursor-icon-git-modified-secondary)",
        gitModifiedTertiary: "var(--cursor-icon-git-modified-tertiary)",
        gitModifiedQuaternary: "var(--cursor-icon-git-modified-quaternary)",
        gitRemovedPrimary: "var(--cursor-icon-git-removed-primary)",
        gitRemovedSecondary: "var(--cursor-icon-git-removed-secondary)",
        gitRemovedTertiary: "var(--cursor-icon-git-removed-tertiary)",
        gitRemovedQuaternary: "var(--cursor-icon-git-removed-quaternary)",
        gitUntrackedPrimary: "var(--cursor-icon-git-untracked-primary)",
        gitUntrackedSecondary: "var(--cursor-icon-git-untracked-secondary)",
        gitUntrackedTertiary: "var(--cursor-icon-git-untracked-tertiary)",
        gitUntrackedQuaternary: "var(--cursor-icon-git-untracked-quaternary)",
        redPrimary: "var(--cursor-icon-red-primary)",
        redSecondary: "var(--cursor-icon-red-secondary)",
        yellowPrimary: "var(--cursor-icon-yellow-primary)",
        yellowSecondary: "var(--cursor-icon-yellow-secondary)",
        greenPrimary: "var(--cursor-icon-green-primary)",
        greenSecondary: "var(--cursor-icon-green-secondary)",
        magentaPrimary: "var(--cursor-icon-magenta-primary)",
        magentaSecondary: "var(--cursor-icon-magenta-secondary)",
        cyanPrimary: "var(--cursor-icon-cyan-primary)",
        cyanSecondary: "var(--cursor-icon-cyan-secondary)",
        orangePrimary: "var(--cursor-icon-orange-primary)",
        orangeSecondary: "var(--cursor-icon-orange-secondary)",
        purplePrimary: "var(--cursor-icon-purple-primary)",
        purpleSecondary: "var(--cursor-icon-purple-secondary)",
        accentPrimary: "var(--cursor-icon-accent-primary)",
        accentSecondary: "var(--cursor-icon-accent-secondary)"
      }, iEp = {
        primary: "var(--cursor-bg-primary)",
        secondary: "var(--cursor-bg-secondary)",
        tertiary: "var(--cursor-bg-tertiary)",
        quaternary: "var(--cursor-bg-quaternary)",
        quinary: "var(--cursor-bg-quinary)",
        media: "var(--cursor-bg-media)",
        mediaHover: "var(--cursor-bg-media-hover)",
        elevated: "var(--cursor-bg-elevated)",
        card: "var(--cursor-bg-card)",
        input: "var(--cursor-bg-input)",
        inputField: "var(--cursor-bg-input-field)",
        inputSurface: "var(--cursor-bg-input-surface)",
        chrome: "var(--cursor-bg-chrome)",
        editor: "var(--cursor-bg-editor)",
        sidebar: "var(--cursor-bg-sidebar)",
        diffInserted: "var(--cursor-bg-diff-inserted)",
        diffRemoved: "var(--cursor-bg-diff-removed)",
        gitAddedPrimary: "var(--cursor-bg-git-added-primary)",
        gitAddedHover: "var(--cursor-bg-git-added-hover)",
        gitAddedSecondary: "var(--cursor-bg-git-added-secondary)",
        gitAddedTertiary: "var(--cursor-bg-git-added-tertiary)",
        gitAddedQuaternary: "var(--cursor-bg-git-added-quaternary)",
        gitModifiedPrimary: "var(--cursor-bg-git-modified-primary)",
        gitModifiedHover: "var(--cursor-bg-git-modified-hover)",
        gitModifiedSecondary: "var(--cursor-bg-git-modified-secondary)",
        gitModifiedTertiary: "var(--cursor-bg-git-modified-tertiary)",
        gitModifiedQuaternary: "var(--cursor-bg-git-modified-quaternary)",
        gitRemovedPrimary: "var(--cursor-bg-git-removed-primary)",
        gitRemovedHover: "var(--cursor-bg-git-removed-hover)",
        gitRemovedSecondary: "var(--cursor-bg-git-removed-secondary)",
        gitRemovedTertiary: "var(--cursor-bg-git-removed-tertiary)",
        gitRemovedQuaternary: "var(--cursor-bg-git-removed-quaternary)",
        gitUntrackedPrimary: "var(--cursor-bg-git-untracked-primary)",
        gitUntrackedHover: "var(--cursor-bg-git-untracked-hover)",
        gitUntrackedSecondary: "var(--cursor-bg-git-untracked-secondary)",
        gitUntrackedTertiary: "var(--cursor-bg-git-untracked-tertiary)",
        gitUntrackedQuaternary: "var(--cursor-bg-git-untracked-quaternary)",
        active: "var(--cursor-bg-active)",
        focused: "var(--cursor-bg-focused)",
        redPrimary: "var(--cursor-bg-red-primary)",
        redSecondary: "var(--cursor-bg-red-secondary)",
        yellowPrimary: "var(--cursor-bg-yellow-primary)",
        yellowSecondary: "var(--cursor-bg-yellow-secondary)",
        greenPrimary: "var(--cursor-bg-green-primary)",
        greenSecondary: "var(--cursor-bg-green-secondary)",
        magentaPrimary: "var(--cursor-bg-magenta-primary)",
        magentaSecondary: "var(--cursor-bg-magenta-secondary)",
        cyanPrimary: "var(--cursor-bg-cyan-primary)",
        cyanSecondary: "var(--cursor-bg-cyan-secondary)",
        orangePrimary: "var(--cursor-bg-orange-primary)",
        orangeSecondary: "var(--cursor-bg-orange-secondary)",
        purplePrimary: "var(--cursor-bg-purple-primary)",
        purpleSecondary: "var(--cursor-bg-purple-secondary)",
        purpleTertiary: "var(--cursor-bg-purple-tertiary)"
      }, rEp = {
        primary: "var(--cursor-stroke-primary)",
        secondary: "var(--cursor-stroke-secondary)",
        controlDivider: "var(--cursor-stroke-control-divider)",
        controlDividerMonochrome: "var(--cursor-stroke-control-divider-monochrome)",
        media: "var(--cursor-stroke-media)",
        tertiary: "var(--cursor-stroke-tertiary)",
        tertiaryOpaque: "var(--cursor-stroke-tertiary-opaque)",
        quaternary: "var(--cursor-stroke-quaternary)",
        focused: "var(--cursor-stroke-focused)",
        focusRing: "var(--cursor-stroke-focus-ring)",
        accent: "var(--cursor-stroke-accent)",
        gitAdded: "var(--cursor-stroke-git-added)",
        gitAddedSecondary: "var(--cursor-stroke-git-added-secondary)",
        gitModified: "var(--cursor-stroke-git-modified)",
        gitModifiedSecondary: "var(--cursor-stroke-git-modified-secondary)",
        gitRemoved: "var(--cursor-stroke-git-removed)",
        gitRemovedSecondary: "var(--cursor-stroke-git-removed-secondary)",
        gitUntracked: "var(--cursor-stroke-git-untracked)",
        gitUntrackedSecondary: "var(--cursor-stroke-git-untracked-secondary)",
        redPrimary: "var(--cursor-stroke-red-primary)",
        redSecondary: "var(--cursor-stroke-red-secondary)",
        yellowPrimary: "var(--cursor-stroke-yellow-primary)",
        yellowSecondary: "var(--cursor-stroke-yellow-secondary)",
        greenPrimary: "var(--cursor-stroke-green-primary)",
        greenSecondary: "var(--cursor-stroke-green-secondary)",
        magentaPrimary: "var(--cursor-stroke-magenta-primary)",
        magentaSecondary: "var(--cursor-stroke-magenta-secondary)",
        cyanPrimary: "var(--cursor-stroke-cyan-primary)",
        cyanSecondary: "var(--cursor-stroke-cyan-secondary)",
        orangePrimary: "var(--cursor-stroke-orange-primary)",
        orangeSecondary: "var(--cursor-stroke-orange-secondary)"
      }, sEp = {
        primary: "var(--cursor-shadow-primary)",
        secondary: "var(--cursor-shadow-secondary)",
        tertiary: "var(--cursor-shadow-tertiary)"
      }, oEp = {
        sm: "var(--cursor-box-shadow-sm)",
        base: "var(--cursor-box-shadow-base)",
        soft: "var(--cursor-box-shadow-soft)",
        popup: "var(--cursor-box-shadow-popup)",
        lg: "var(--cursor-box-shadow-lg)",
        xl: "var(--cursor-box-shadow-xl)",
        workbench: "var(--cursor-shadow-workbench)"
      }, CWr = {
        1: 1,
        2: 2
      }, PWt = {
        instant: 50,
        fast: 100,
        normal: 150,
        slow: 200,
        slower: 300
      }, Vwn = {
        default: "ease",
        in: "ease-in",
        out: "ease-out",
        inOut: "ease-in-out",
        inStrong: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
        outStrong: "cubic-bezier(0.165, 0.84, 0.44, 1)",
        outCubic: "cubic-bezier(0.215, 0.61, 0.355, 1)",
        outQuint: "cubic-bezier(0.16, 1, 0.3, 1)",
        inOutStrong: "cubic-bezier(0.77, 0, 0.175, 1)"
      }, Dwe = {
        "ne-0.25": -1,
        "ne-0.5": -2,
        "ne-0.75": -3,
        "ne-1": -4,
        "ne-1.25": -5,
        "ne-1.5": -6,
        "ne-1.75": -7,
        "ne-2": -8,
        "ne-2.25": -9,
        "ne-2.5": -10,
        "ne-2.75": -11,
        "ne-3": -12,
        "ne-3.25": -13,
        "ne-3.5": -14,
        "ne-3.75": -15,
        "ne-4": -16,
        "ne-4.25": -17,
        "ne-4.5": -18,
        "ne-4.75": -19,
        "ne-5": -20,
        "0.25": 1,
        "0.5": 2,
        "0.75": 3,
        1: 4,
        "1.25": 5,
        "1.5": 6,
        "1.75": 7,
        2: 8,
        "2.25": 9,
        "2.5": 10,
        "2.75": 11,
        3: 12,
        "3.25": 13,
        "3.5": 14,
        "3.75": 15,
        4: 16,
        "4.25": 17,
        "4.5": 18,
        "4.75": 19,
        5: 20,
        "5.5": 22,
        6: 24,
        "6.5": 26,
        7: 28,
        "7.5": 30,
        8: 32,
        "8.5": 34,
        9: 36,
        "9.5": 38,
        10: 40,
        11: 44,
        12: 48,
        13: 52,
        14: 56,
        15: 60,
        16: 64,
        17: 68,
        18: 72,
        19: 76,
        20: 80
      }, TWr = {
        none: 0,
        xs: 2,
        sm: 4,
        base: 6,
        lg: 8,
        xl: 12,
        "2xl": 14,
        "3xl": 16,
        "4xl": 18,
        full: 9999
      }, EWr = {
        xs: 20,
        sm: 24,
        base: 28,
        lg: 32
      }, IWr = {
        xs: 11,
        sm: 12,
        base: 13,
        lg: 14
      }, xWr = {
        xs: 14,
        sm: 16,
        base: 18,
        lg: 22
      }, LDa = {
        xs: .07,
        sm: 0,
        base: -.08,
        lg: -.15,
        xl: .08,
        "2xl": -.46,
        "3xl": -.26
      }, aEp = {
        sans: "var(--cursor-font-family-sans)",
        mono: "var(--cursor-font-family-mono)"
      };
    }
  });
function lEp(t) {
  const [e, n] = t.split("-");
  switch (e) {
    case "top":
    case "right":
    case "bottom":
    case "left":
      return {
        side: e,
        alignment: n === "start" || n === "end" ? n : void 0
      };
    default:
      throw new Error(`Unsupported floating placement: ${t}`);
  }
}
function gLS(t) {
  const {
    side: e,
    alignment: n
  } = lEp(t);
  switch (e) {
    case "top":
      return `${cEp(n)} bottom`;
    case "right":
      return `left ${uEp(n)}`;
    case "bottom":
      return `${cEp(n)} top`;
    case "left":
      return `right ${uEp(n)}`;
  }
}
function vLS(t, e = {}) {
  const {
      side: n
    } = lEp(t),
    i = e.offset ?? hEp,
    r = e.scale ?? dEp;
  switch (n) {
    case "top":
      return `translate3d(0, ${i}px, 0) scale(${r})`;
    case "right":
      return `translate3d(-${i}px, 0, 0) scale(${r})`;
    case "bottom":
      return `translate3d(0, -${i}px, 0) scale(${r})`;
    case "left":
      return `translate3d(${i}px, 0, 0) scale(${r})`;
  }
}
function _LS(t, e) {
  return {
    opacity: 0,
    transform: vLS(t, e)
  };
}
function bLS(t) {
  return {
    transformOrigin: gLS(t),
    transitionTimingFunction: pEp
  };
}
function yLS({
  closeDuration: t = FDa.close,
  transform: e
} = {}) {
  return {
    duration: {
      open: FDa.open,
      close: t
    },
    initial: ({
      placement: n
    }) => _LS(n, e),
    common: ({
      placement: n
    }) => bLS(n)
  };
}
function cEp(t) {
  switch (t) {
    case "start":
      return "left";
    case "end":
      return "right";
    case void 0:
      return "center";
  }
}
function uEp(t) {
  switch (t) {
    case "start":
      return "top";
    case "end":
      return "bottom";
    case void 0:
      return "center";
  }
}
var dEp,
  hEp,
  FDa,
  pEp,
  SLS = L({
    "floating-anchor-animation.js"() {
      "use strict";

      E(), ODa(), dEp = .98, hEp = 2, FDa = {
        open: PWt.fast,
        close: PWt.fast
      }, pEp = Vwn.outQuint;
    }
  });
function mEp(t) {
  const e = `var(${AWr}, 100vh)`;
  return t == null || kLS(t) ? e : `min(${Kwn(t)}, ${e})`;
}
function kLS(t) {
  return typeof t == "string" && fEp.has(t.trim().toLowerCase());
}
function Kwn(t) {
  return typeof t == "number" ? `${t}px` : t;
}
function BDa(t) {
  return `min(${t}, var(${$Da}, 100vw))`;
}
function UDa(t) {
  const {
      width: e,
      minWidth: n,
      maxWidth: i,
      clampToAvailableWidth: r = !1
    } = t,
    o = e === void 0 && (n !== void 0 || i !== void 0) ? "max-content" : Kwn(e ?? "200px");
  return r ? {
    width: o === "max-content" ? o : BDa(o),
    ...(n != null && {
      minWidth: BDa(Kwn(n))
    }),
    maxWidth: BDa(i != null ? Kwn(i) : gEp)
  } : {
    width: o,
    ...(n != null && {
      minWidth: Kwn(n)
    }),
    ...(i != null && {
      maxWidth: Kwn(i)
    })
  };
}
var jDa,
  $Da,
  AWr,
  fEp,
  gEp,
  Qbi = L({
    "menu-surface-dimensions.js"() {
      "use strict";

      E(), jDa = 360, $Da = "--ui-menu-available-width", AWr = "--ui-menu-available-height", fEp = new Set(["none", "auto", "initial", "inherit", "unset", "revert", "revert-layer", "min-content", "max-content", "fit-content", "stretch"]), gEp = "320px";
    }
  });
import { c as vEp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as wLS, useRef as CLS, useEffect as TLS } from "./react-runtime/react/esm-index-production.js";
function HDa({
  isOpen: t,
  isPositioned: e
}) {
  return t && !e ? {
    opacity: 0
  } : void 0;
}
function ELS(t, e) {
  const n = vEp(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    if (!t) return;
    const s = e.current;
    if (!(s instanceof HTMLElement)) return;
    const o = s.closest('[role="menu"]');
    if (o != null) return o.style.pointerEvents = "none", s.style.pointerEvents = "auto", () => {
      o.style.pointerEvents = "", s.style.pointerEvents = "";
    };
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), wLS(i, r);
}
function ILS() {
  return {
    name: "bottomAnchor",
    fn({
      y: t,
      placement: e,
      rects: n,
      elements: i
    }) {
      if (!e.startsWith("top")) return {};
      const r = i.floating.offsetParent,
        s = r === document.body && window.getComputedStyle(r).position === "static";
      return {
        data: {
          bottom: (!r || r === document.documentElement || s ? document.documentElement.clientHeight || window.innerHeight : r.clientHeight) - t - n.floating.height
        }
      };
    }
  };
}
function RWr(t) {
  const e = vEp(4),
    n = t === void 0 ? 200 : t,
    i = CLS(0);
  let r, s;
  e[0] !== n ? (r = () => {
    const a = () => {
      i.current = Date.now() + n;
    };
    return window.addEventListener("focus", a), () => {
      window.removeEventListener("focus", a);
    };
  }, s = [n], e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), TLS(r, s);
  let o;
  return e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = a => {
    const l = a.target,
      c = l instanceof Node ? l.ownerDocument : document,
      u = Date.now(),
      d = c?.hasFocus() ?? document.hasFocus(),
      h = u >= i.current;
    return d && h;
  }, e[3] = o) : o = e[3], o;
}
var _Ep,
  PWr = L({
    "menu-utils.js"() {
      "use strict";

      E(), _Ep = 50;
    }
  });
import { jsx as bEp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xLS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as ALS, useContext as RLS, useState as WDa, useRef as Zbi, useLayoutEffect as PLS } from "./react-runtime/react/esm-index-production.js";
function MWt(t) {
  const e = RLS(MWr);
  if (!e) throw new Error(`${t} must be used within LegacyMenu`);
  return e;
}
function Ywn() {
  return MWt("LegacyMenu.useContext");
}
function GDa(t) {
  const e = xLS(100),
    {
      children: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      activeIndex: o,
      onActiveIndexChange: a,
      placement: l,
      offset: c,
      flip: u,
      closeOnSelect: d,
      instantClose: h,
      instantTransitions: p,
      returnFocusOnSelect: f,
      returnFocus: g,
      focusItemOnOpen: _,
      virtualFocus: b,
      shouldKeepOpenDuringDrag: y,
      lockPositionWhileOpen: S,
      dismissOnReferenceScroll: k,
      enableClick: w,
      strategy: T,
      shouldDismissOutsidePress: I
    } = t,
    A = r === void 0 ? !1 : r,
    P = l === void 0 ? "bottom-start" : l,
    M = c === void 0 ? 4 : c,
    N = u === void 0 ? !0 : u,
    O = h === void 0 ? !1 : h,
    U = p === void 0 ? !1 : p,
    j = f === void 0 ? !0 : f,
    $ = _ === void 0 ? !1 : _,
    H = b === void 0 ? !1 : b,
    W = y === void 0 ? !1 : y,
    z = S === void 0 ? !1 : S,
    K = k === void 0 ? !1 : k,
    G = w === void 0 ? !0 : w,
    Y = Nua(),
    [Q, X] = UW(i, A, s, "LegacyMenu.Root (open)"),
    [ee, te] = WDa(""),
    ie = Zbi(null),
    [re, se] = WDa(!1),
    [oe, le] = WDa(!1),
    [ce, ae] = UW(o, null, a, "LegacyMenu.Root (activeIndex)"),
    {
      focusItemOnHoverEnabled: de,
      markKeyboardNavigation: ue,
      markPointerNavigation: pe,
      resetFocusItemOnHover: me
    } = WTp();
  let fe;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (fe = [], e[0] = fe) : fe = e[0];
  const be = Zbi(fe);
  let ge;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (ge = [], e[1] = ge) : ge = e[1];
  const _e = Zbi(ge),
    Ee = Zbi(null);
  let ye;
  e[2] !== me || e[3] !== ae || e[4] !== X ? (ye = Jn => {
    X(Jn), Jn ? (te(""), Ee.current = null) : ae(null), me();
  }, e[2] = me, e[3] = ae, e[4] = X, e[5] = ye) : ye = e[5];
  const Te = ye,
    Ce = Zbi(!1);
  let De, Re;
  e[6] !== Q || e[7] !== me ? (De = () => {
    const Jn = Ce.current;
    Ce.current = Q, !Jn && Q && te(""), Jn !== Q && me();
  }, Re = [Q, me], e[6] = Q, e[7] = me, e[8] = De, e[9] = Re) : (De = e[8], Re = e[9]), PLS(De, Re);
  let Me;
  e[10] !== M ? (Me = uhi(M), e[10] = M, e[11] = Me) : Me = e[11];
  let Fe;
  e[12] !== N ? (Fe = N ? [hhi()] : [], e[12] = N, e[13] = Fe) : Fe = e[13];
  let we, $e, Le;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (we = dhi(), $e = $Nr({
    padding: 8,
    apply(Jn) {
      const {
        availableHeight: Pi,
        elements: Mi
      } = Jn;
      Mi.floating.style.setProperty(AWr, `${Math.max(0, Math.floor(Pi))}px`);
    }
  }), Le = ILS(), e[14] = we, e[15] = $e, e[16] = Le) : (we = e[14], $e = e[15], Le = e[16]);
  let qe;
  e[17] !== Me || e[18] !== Fe ? (qe = [Me, ...Fe, we, $e, Le], e[17] = Me, e[18] = Fe, e[19] = qe) : qe = e[19];
  const Ue = z ? void 0 : S1n;
  let Pe;
  e[20] !== Te || e[21] !== Q || e[22] !== Y || e[23] !== P || e[24] !== T || e[25] !== qe || e[26] !== Ue ? (Pe = {
    nodeId: Y,
    open: Q,
    onOpenChange: Te,
    placement: P,
    strategy: T,
    middleware: qe,
    whileElementsMounted: Ue,
    transform: !1
  }, e[20] = Te, e[21] = Q, e[22] = Y, e[23] = P, e[24] = T, e[25] = qe, e[26] = Ue, e[27] = Pe) : Pe = e[27];
  const {
    refs: Oe,
    floatingStyles: Je,
    middlewareData: it,
    context: rt,
    update: Ke
  } = kpi(Pe);
  let nt, ze;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (nt = {
    open: 75
  }, ze = tAh({
    blockPointerEvents: !0,
    requireIntent: !1
  }), e[28] = nt, e[29] = ze) : (nt = e[28], ze = e[29]);
  let ct;
  e[30] !== oe ? (ct = {
    enabled: oe,
    delay: nt,
    handleClose: ze
  }, e[30] = oe, e[31] = ct) : ct = e[31];
  const ht = Uxh(rt, ct),
    xe = G && !oe;
  let lt;
  e[32] !== xe ? (lt = {
    enabled: xe
  }, e[32] = xe, e[33] = lt) : lt = e[33];
  const He = jua(rt, lt),
    Ne = RWr();
  let tt;
  e[34] !== Ne || e[35] !== I || e[36] !== W ? (tt = Jn => I !== void 0 && !I(Jn) || W && Q3.getInstance().hasData() ? !1 : Ne(Jn), e[34] = Ne, e[35] = I, e[36] = W, e[37] = tt) : tt = e[37];
  const ot = tt;
  let gt;
  e[38] !== K || e[39] !== ot ? (gt = {
    ancestorScroll: K,
    outsidePressEvent: "click",
    outsidePress: ot
  }, e[38] = K, e[39] = ot, e[40] = gt) : gt = e[40];
  const pt = $ua(rt, gt);
  let mt;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (mt = {
    role: "menu"
  }, e[41] = mt) : mt = e[41];
  const bt = qua(rt, mt),
    It = H || re;
  let Et;
  e[42] !== ce || e[43] !== de || e[44] !== $ || e[45] !== ae || e[46] !== It ? (Et = {
    listRef: be,
    activeIndex: ce,
    onNavigate: ae,
    loop: !1,
    virtual: It,
    focusItemOnOpen: $,
    focusItemOnHover: de
  }, e[42] = ce, e[43] = de, e[44] = $, e[45] = ae, e[46] = It, e[47] = Et) : Et = e[47];
  const Tt = Yxh(rt, Et),
    Gt = re ? void 0 : ae,
    jt = !re;
  let Ft;
  e[48] !== ce || e[49] !== Gt || e[50] !== jt ? (Ft = {
    listRef: _e,
    activeIndex: ce,
    onMatch: Gt,
    enabled: jt
  }, e[48] = ce, e[49] = Gt, e[50] = jt, e[51] = Ft) : Ft = e[51];
  const Wt = Zxh(rt, Ft);
  let nn;
  e[52] !== He || e[53] !== pt || e[54] !== ht || e[55] !== Tt || e[56] !== bt || e[57] !== Wt ? (nn = [ht, He, pt, bt, Tt, Wt], e[52] = He, e[53] = pt, e[54] = ht, e[55] = Tt, e[56] = bt, e[57] = Wt, e[58] = nn) : nn = e[58];
  const {
      getReferenceProps: tn,
      getFloatingProps: gn,
      getItemProps: Tn
    } = Wua(nn),
    In = HTp(Tn, Q);
  let en;
  e[59] !== tn || e[60] !== Q || e[61] !== Oe.setReference ? (en = Jn => ({
    ...UTp(tn(Jn)),
    ref: Oe.setReference,
    "aria-haspopup": "menu",
    "aria-expanded": Q
  }), e[59] = tn, e[60] = Q, e[61] = Oe.setReference, e[62] = en) : en = e[62];
  const wn = en;
  let fn;
  e[63] !== O || e[64] !== U ? (fn = U ? {
    duration: yEp,
    initial: SEp
  } : yLS(O ? {
    closeDuration: 0
  } : void 0), e[63] = O, e[64] = U, e[65] = fn) : fn = e[65];
  const xn = fn,
    {
      isMounted: di,
      styles: Vn
    } = Qxh(rt, xn),
    Ti = re ? Y : void 0,
    hi = Vn;
  let Ai;
  e[66] !== ce || e[67] !== d || e[68] !== rt || e[69] !== Je || e[70] !== gn || e[71] !== In || e[72] !== tn || e[73] !== wn || e[74] !== oe || e[75] !== re || e[76] !== di || e[77] !== Q || e[78] !== ue || e[79] !== pe || e[80] !== it || e[81] !== Y || e[82] !== Oe || e[83] !== g || e[84] !== j || e[85] !== ee || e[86] !== ae || e[87] !== X || e[88] !== ot || e[89] !== Ti || e[90] !== hi || e[91] !== Ke || e[92] !== H ? (Ai = {
    isOpen: Q,
    isMounted: di,
    setIsOpen: X,
    activeIndex: ce,
    setActiveIndex: ae,
    markKeyboardNavigation: ue,
    markPointerNavigation: pe,
    virtualFocus: H,
    searchValue: ee,
    setSearchValue: te,
    hasSearchInput: re,
    setHasSearchInput: se,
    enableHover: oe,
    setHasHoverTrigger: le,
    closeOnSelect: d,
    returnFocusOnSelect: j,
    returnFocus: g,
    nodeId: Y,
    activeDescendantIdPrefix: Ti,
    listRef: be,
    labelsRef: _e,
    searchInputRef: ie,
    refs: Oe,
    floatingStyles: Je,
    middlewareData: it,
    transitionStyles: hi,
    context: rt,
    updateFloating: Ke,
    getReferenceProps: tn,
    getFloatingProps: gn,
    getItemProps: In,
    getTriggerProps: wn,
    dismissCauseRef: Ee,
    shouldAllowPointerInteraction: ot
  }, e[66] = ce, e[67] = d, e[68] = rt, e[69] = Je, e[70] = gn, e[71] = In, e[72] = tn, e[73] = wn, e[74] = oe, e[75] = re, e[76] = di, e[77] = Q, e[78] = ue, e[79] = pe, e[80] = it, e[81] = Y, e[82] = Oe, e[83] = g, e[84] = j, e[85] = ee, e[86] = ae, e[87] = X, e[88] = ot, e[89] = Ti, e[90] = hi, e[91] = Ke, e[92] = H, e[93] = Ai) : Ai = e[93];
  const Ci = Ai;
  let un;
  e[94] !== n || e[95] !== Ci ? (un = bEp(MWr.Provider, {
    value: Ci,
    children: n
  }), e[94] = n, e[95] = Ci, e[96] = un) : un = e[96];
  let Ln;
  return e[97] !== Y || e[98] !== un ? (Ln = bEp(Lua, {
    id: Y,
    children: un
  }), e[97] = Y, e[98] = un, e[99] = Ln) : Ln = e[99], Ln;
}
var yEp,
  SEp,
  MWr,
  IGe = L({
    "menu-context.js"() {
      "use strict";

      E(), W6(), Ihe(), c0t(), SLS(), awt(), Qbi(), PWr(), k1n(), Oit(), yEp = {
        open: 0,
        close: 0
      }, SEp = {
        opacity: 1,
        transform: "none"
      }, MWr = ALS(null);
    }
  });
import { createContext as MLS, useContext as DLS } from "./react-runtime/react/esm-index-production.js";