__export(grok_exports, {
  Avatar: () => Avatar,
  AvatarStack: () => AvatarStack,
  Bars: () => Bars,
  BulletList: () => BulletList,
  Button: () => Button,
  CalendarHeatmap: () => CalendarHeatmap,
  Callout: () => Callout,
  Checkbox: () => Checkbox,
  Checklist: () => Checklist,
  ColumnSeries: () => ColumnSeries,
  Columns: () => Columns,
  DayView: () => DayView,
  Diagram: () => Diagram,
  Divider: () => Divider,
  Equation: () => Equation,
  Frac: () => Frac,
  Fragment: () => import_react24.Fragment,
  Grid: () => Grid,
  Heatmap: () => Heatmap,
  Input: () => Input,
  Legend: () => Legend,
  LineChart: () => LineChart,
  LinkCards: () => LinkCards,
  Matrix2x2: () => Matrix2x2,
  Metrics: () => Metrics,
  MonthView: () => MonthView,
  NumberedList: () => NumberedList,
  Page: () => Page,
  Paren: () => Paren,
  Pie: () => Pie,
  Pow: () => Pow,
  Properties: () => Properties,
  ProsCons: () => ProsCons,
  Quote: () => Quote,
  Rows: () => Rows,
  Scatter: () => Scatter,
  Section: () => Section,
  Segmented: () => Segmented,
  Select: () => Select,
  Sqrt: () => Sqrt,
  StackedBars: () => StackedBars,
  Status: () => Status,
  Steps: () => Steps,
  Sum: () => Sum,
  Table: () => Table,
  TableOfContents: () => TableOfContents,
  Text: () => Text,
  Toggle: () => Toggle,
  Venn: () => Venn,
  WeekView: () => WeekView,
  computeDAGLayout: () => computeDAGLayout2,
  useCallback: () => import_react24.useCallback,
  useEffect: () => import_react24.useEffect,
  useGrokTheme: () => useGrokTheme,
  useMemo: () => import_react24.useMemo,
  useReducer: () => import_react24.useReducer,
  useRef: () => import_react24.useRef,
  useState: () => import_react24.useState
});
var import_react24 = __toESM(require_react(), 1),
  import_jsx_runtime = __toESM(require_jsx_runtime(), 1),
  ON_ACCENT_DARK = "#191C22",
  ON_ACCENT_LIGHT = "#FFFFFF",
  canvasPaletteDark = {
    foreground: "#F0F0F0",
    foregroundSecondary: "#F0F0F0BD",
    foregroundTertiary: "#F0F0F099",
    foregroundQuaternary: "#F0F0F05C",
    editor: "#181818",
    chrome: "#141414",
    sidebar: "#181818",
    elevated: "#181818",
    fillPrimary: "#F0F0F033",
    fillSecondary: "#F0F0F024",
    fillTertiary: "#F0F0F014",
    fillQuaternary: "#F0F0F00F",
    strokePrimary: "#F0F0F033",
    strokeSecondary: "#F0F0F01F",
    strokeTertiary: "#F0F0F014",
    strokeFocused: "#F0F0F0",
    accent: "#599CE7",
    buttonBackground: "#599CE7",
    buttonForeground: ON_ACCENT_DARK,
    buttonHoverBackground: "#68A4E8",
    link: "#7BAFE9",
    diffInsertedLine: "#3FA26633",
    diffRemovedLine: "#B8004933",
    diffStripAdded: "#3FA2668F",
    diffStripRemoved: "#FC6B838F"
  },
  canvasPaletteLight = {
    foreground: "#141414",
    foregroundSecondary: "#141414BD",
    foregroundTertiary: "#14141499",
    foregroundQuaternary: "#1414145C",
    editor: "#FCFCFC",
    chrome: "#F8F8F8",
    sidebar: "#F3F3F3",
    elevated: "#FCFCFC",
    fillPrimary: "#14141433",
    fillSecondary: "#14141424",
    fillTertiary: "#14141414",
    fillQuaternary: "#1414140F",
    strokePrimary: "#14141433",
    strokeSecondary: "#1414141F",
    strokeTertiary: "#14141414",
    strokeFocused: "#2778C1",
    accent: "#2778C1",
    buttonBackground: "#2778C1",
    buttonForeground: "#FCFCFC",
    buttonHoverBackground: "#256EB0",
    link: "#2778C1",
    diffInsertedLine: "#00AF6624",
    diffRemovedLine: "#FF617B38",
    diffStripAdded: "#007041CC",
    diffStripRemoved: "#BE1744CC"
  },
  GROK_INK_LIGHT = "#141414",
  GROK_INK_DARK = "#FCFCFC",
  GROK_BASE_LIGHT = "#FCFCFC",
  GROK_BASE_DARK = "#070707",
  GROK_FILL_LIGHT = "#070707",
  GROK_FILL_DARK = "#FAFAFA",
  canvasPaletteGrokDark = {
    foreground: GROK_INK_DARK,
    foregroundSecondary: "#FCFCFCBD",
    foregroundTertiary: "#FCFCFC99",
    foregroundQuaternary: "#FCFCFC5C",
    editor: GROK_BASE_DARK,
    chrome: GROK_BASE_DARK,
    sidebar: "#111111",
    elevated: "#111111",
    fillPrimary: "#FCFCFC33",
    fillSecondary: "#FCFCFC24",
    fillTertiary: "#FCFCFC14",
    fillQuaternary: "#FCFCFC0F",
    strokePrimary: "#FCFCFC33",
    strokeSecondary: "#FCFCFC1F",
    strokeTertiary: "#FCFCFC14",
    strokeFocused: GROK_INK_DARK,
    accent: GROK_FILL_DARK,
    buttonBackground: GROK_FILL_DARK,
    buttonForeground: "#141414",
    buttonHoverBackground: "#D5D5D5",
    link: GROK_INK_DARK,
    diffInsertedLine: "#00C97233",
    diffRemovedLine: "#FF263C33",
    diffStripAdded: "#00C9728F",
    diffStripRemoved: "#FF263C8F"
  },
  canvasPaletteGrokLight = {
    foreground: GROK_INK_LIGHT,
    foregroundSecondary: "#141414BD",
    foregroundTertiary: "#14141499",
    foregroundQuaternary: "#1414145C",
    editor: GROK_BASE_LIGHT,
    chrome: "#F7F7F7",
    sidebar: "#F3F3F3",
    elevated: GROK_BASE_LIGHT,
    fillPrimary: "#14141433",
    fillSecondary: "#14141424",
    fillTertiary: "#14141414",
    fillQuaternary: "#1414140F",
    strokePrimary: "#14141433",
    strokeSecondary: "#1414141F",
    strokeTertiary: "#14141414",
    strokeFocused: GROK_INK_LIGHT,
    accent: GROK_FILL_LIGHT,
    buttonBackground: GROK_FILL_LIGHT,
    buttonForeground: "#FCFCFC",
    buttonHoverBackground: "#2F2F2F",
    link: GROK_INK_LIGHT,
    diffInsertedLine: "#00C97224",
    diffRemovedLine: "#FF263C38",
    diffStripAdded: "#009957CC",
    diffStripRemoved: "#C21D2ECC"
  };
function parseHexColor(e) {
  const n = e.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]+$/.test(n)) return;
  let t, a, r;
  if (3 === n.length || 4 === n.length) t = n[0] + n[0], a = n[1] + n[1], r = n[2] + n[2];else {
    if (6 !== n.length && 8 !== n.length) return;
    t = n.slice(0, 2), a = n.slice(2, 4), r = n.slice(4, 6);
  }
  return {
    r: Number.parseInt(t, 16),
    g: Number.parseInt(a, 16),
    b: Number.parseInt(r, 16)
  };
}
function parseCanvasHostThemeBrand(e) {
  return "grok" === e ? "grok" : "cursor";
}
function applyWorkbenchSurfaces(e, n) {
  let t = e;
  return n.editorBackground && void 0 !== parseHexColor(n.editorBackground) && (t = {
    ...t,
    editor: n.editorBackground,
    chrome: n.editorBackground,
    elevated: n.editorBackground
  }), n.editorForeground && void 0 !== parseHexColor(n.editorForeground) && (t = {
    ...t,
    foreground: n.editorForeground
  }), t;
}
var BT601_RED_WEIGHT = 299,
  BT601_GREEN_WEIGHT = 587,
  BT601_BLUE_WEIGHT = 114,
  ON_ACCENT_BRIGHTNESS_THRESHOLD = 150;
function applyPrimaryColor(e, n) {
  const t = parseHexColor(n);
  if (!t) return e;
  const a = (t.r * BT601_RED_WEIGHT + t.g * BT601_GREEN_WEIGHT + t.b * BT601_BLUE_WEIGHT) / 1e3 > ON_ACCENT_BRIGHTNESS_THRESHOLD ? ON_ACCENT_DARK : ON_ACCENT_LIGHT;
  return {
    ...e,
    accent: n,
    buttonBackground: n,
    buttonHoverBackground: n,
    strokeFocused: n,
    link: n,
    buttonForeground: a
  };
}
var chartPalette = {
    green: "#1F8A65E8",
    darkGreen: "#0D855AE0",
    lightGreen: "#52B896E0",
    mintGreen: "#7DCAB0E0",
    blue: "#2E79B5E0",
    lightBlue: "#70B0D8E0",
    indigo: "#5A6CC0F0",
    lightIndigo: "#9AAADCE0",
    purple: "#7B64B8F0",
    lightPurple: "#AA98D8E0",
    warmPink: "#C85898E0",
    lightPink: "#E8A0C4E0",
    brightOrange: "#F0A040E0",
    deepOrange: "#C06028E0",
    goldenYellow: "#E8C030E0",
    darkAmber: "#C04848E0",
    warmPeach: "#F0A088E0",
    vibrantTeal: "#2A9A8AE0",
    muted: "#8888A8E0",
    neutralLine: "#888899D0"
  },
  categoryPaletteDark = {
    gray: canvasPaletteDark.foregroundTertiary,
    purple: "#9386F2",
    green: "#3FA266",
    yellow: "#F1B467",
    cyan: "#81A1C1",
    pink: "#B48EAD",
    blue: "#7BAFE9",
    orange: "#DD7F76",
    red: "#FC6B83"
  },
  categoryPaletteLight = {
    gray: canvasPaletteLight.foregroundTertiary,
    purple: "#7565CC",
    green: "#007041",
    yellow: "#A46700",
    cyan: "#176C74",
    pink: "#92156A",
    blue: "#2778C1",
    orange: "#C93714",
    red: "#BE1744"
  },
  categoryPaletteGrokDark = {
    gray: canvasPaletteGrokDark.foregroundTertiary,
    purple: "#9159FE",
    green: "#00C972",
    yellow: "#FF9800",
    cyan: "#00BCA6",
    pink: "#FF309B",
    blue: "#1084FE",
    orange: "#FF6700",
    red: "#FF263C"
  },
  categoryPaletteGrokLight = {
    gray: canvasPaletteGrokLight.foregroundTertiary,
    purple: "#6E44C1",
    green: "#009957",
    yellow: "#C27400",
    cyan: "#008F7E",
    pink: "#C22476",
    blue: "#0C64C1",
    orange: "#C24E00",
    red: "#C21D2E"
  },
  chartColorSequence = [chartPalette.green, chartPalette.lightBlue, chartPalette.indigo, chartPalette.brightOrange, chartPalette.deepOrange, chartPalette.goldenYellow, chartPalette.warmPink, chartPalette.warmPeach, chartPalette.purple, chartPalette.mintGreen, chartPalette.muted, chartPalette.vibrantTeal],
  chartPaletteGrok = {
    green: "#00C972E8",
    darkGreen: "#009957E0",
    lightGreen: "#38D591E0",
    mintGreen: "#78E2B4E0",
    blue: "#1084FEE0",
    lightBlue: "#459FFEE0",
    indigo: "#0C64C1F0",
    lightIndigo: "#80BEFEE0",
    purple: "#9159FEF0",
    lightPurple: "#A97EFEE0",
    warmPink: "#FF309BE0",
    lightPink: "#FF5EB1E0",
    brightOrange: "#FF6700E0",
    deepOrange: "#C24E00E0",
    goldenYellow: "#FF9800E0",
    darkAmber: "#FF263CE0",
    warmPeach: "#FF8838E0",
    vibrantTeal: "#00BCA6E0",
    muted: "#777777E0",
    neutralLine: "#777777D0"
  },
  chartColorSequenceGrok = ["#1084FE", "#FF6700", "#9159FE", chartPaletteGrok.green, chartPaletteGrok.vibrantTeal, chartPaletteGrok.goldenYellow, chartPaletteGrok.warmPink, chartPaletteGrok.lightBlue, chartPaletteGrok.lightPurple, chartPaletteGrok.mintGreen, chartPaletteGrok.muted, chartPaletteGrok.deepOrange];
function buildTokens(e, n) {
  return {
    bg: {
      editor: e.editor,
      chrome: e.chrome,
      elevated: e.elevated
    },
    text: {
      primary: e.foreground,
      secondary: e.foregroundSecondary,
      tertiary: e.foregroundTertiary,
      quaternary: e.foregroundQuaternary,
      link: e.link,
      onAccent: e.buttonForeground
    },
    stroke: {
      primary: e.strokePrimary,
      secondary: e.strokeSecondary,
      tertiary: e.strokeTertiary,
      focused: e.strokeFocused
    },
    fill: {
      primary: e.fillPrimary,
      secondary: e.fillSecondary,
      tertiary: e.fillTertiary,
      quaternary: e.fillQuaternary
    },
    accent: {
      primary: e.accent,
      control: e.buttonBackground,
      controlHover: e.buttonHoverBackground
    },
    diff: {
      insertedLine: e.diffInsertedLine,
      removedLine: e.diffRemovedLine,
      stripAdded: e.diffStripAdded,
      stripRemoved: e.diffStripRemoved
    },
    category: n
  };
}
var canvasTokens = buildTokens(canvasPaletteDark, categoryPaletteDark),
  canvasTokensLight = buildTokens(canvasPaletteLight, categoryPaletteLight);
function buildHostTokens(e, n) {
  const t = parseCanvasHostThemeBrand(n?.brand),
    a = "light" === e || "hc-light" === e,
    r = "grok" === t;
  let i = applyWorkbenchSurfaces(r ? a ? canvasPaletteGrokLight : canvasPaletteGrokDark : a ? canvasPaletteLight : canvasPaletteDark, {
    editorBackground: n?.editorBackground,
    editorForeground: n?.editorForeground
  });
  !r && n?.primary && (i = applyPrimaryColor(i, n.primary));
  return {
    tokens: buildTokens(i, r ? a ? categoryPaletteGrokLight : categoryPaletteGrokDark : a ? categoryPaletteLight : categoryPaletteDark),
    palette: i,
    brand: t
  };
}
function chartThemeForBrand(e) {
  return "grok" === e ? {
    palette: chartPaletteGrok,
    sequence: chartColorSequenceGrok
  } : {
    palette: chartPalette,
    sequence: chartColorSequence
  };
}
var import_react2 = __toESM(require_react(), 1);
function createEventMapStore(e, n, t) {
  return {
    getSnapshot(e) {
      const t = window.__cursorCanvas;
      if (t) return n(t).get(e);
    },
    subscribe(n, a) {
      const r = e => {
        e instanceof CustomEvent && t(e.detail) === n && a();
      };
      return document.addEventListener(e, r), () => {
        document.removeEventListener(e, r);
      };
    }
  };
}
var DATA_EVENT_NAME = "cursor-canvas-data-change",
  canvasDataStore = createEventMapStore(DATA_EVENT_NAME, e => e.data, e => e?.key),
  import_react = __toESM(require_react(), 1),
  hostStateStore = createEventMapStore("cursor-canvas-state-change", e => e.state, e => e?.channel);
function getHostStateSnapshot(e) {
  return hostStateStore.getSnapshot(e);
}
function subscribeToHostState(e, n) {
  return hostStateStore.subscribe(e, n);
}
function useHostState(e) {
  return (0, import_react.useSyncExternalStore)(n => subscribeToHostState(e, n), () => getHostStateSnapshot(e));
}
var canvasTypography = {
    fontFamily: "inherit",
    h1: {
      fontSize: "24px",
      lineHeight: "30px",
      fontWeight: 590
    },
    h2: {
      fontSize: "18px",
      lineHeight: "24px",
      fontWeight: 590
    },
    h3: {
      fontSize: "16px",
      lineHeight: "22px",
      fontWeight: 590
    },
    body: {
      fontSize: "14px",
      lineHeight: "20px",
      fontWeight: 400
    },
    small: {
      fontSize: "12px",
      lineHeight: "16px",
      fontWeight: 400
    }
  },
  canvasFontFamilyCursor = canvasTypography.fontFamily,
  canvasFontFamilyGrok = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  canvasSpacing = {
    .5: 2,
    1: 4,
    1.5: 6,
    2: 8,
    2.5: 10,
    3: 12,
    3.5: 14,
    4: 16,
    4.5: 18,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40
  },
  canvasRadius = {
    none: 0,
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    full: 9999
  },
  canvasRadiusGrok = {
    none: 0,
    xs: 2,
    sm: 4,
    md: 8,
    lg: 10,
    xl: 14,
    full: 9999
  },
  canvasTypographyGrok = {
    fontFamily: canvasFontFamilyGrok,
    h1: {
      fontSize: "24px",
      lineHeight: "30px",
      fontWeight: 550
    },
    h2: {
      fontSize: "18px",
      lineHeight: "24px",
      fontWeight: 550
    },
    h3: {
      fontSize: "16px",
      lineHeight: "22px",
      fontWeight: 550
    },
    body: canvasTypography.body,
    small: canvasTypography.small
  };
function canvasRadiusForBrand(e) {
  return "grok" === e ? canvasRadiusGrok : canvasRadius;
}
function canvasTypographyForBrand(e) {
  return "grok" === e ? canvasTypographyGrok : canvasTypography;
}
function buildHostTheme(e, n, t, a) {
  return {
    ...t,
    kind: e,
    brand: n,
    tokens: t,
    palette: a,
    radius: canvasRadiusForBrand(n),
    typography: canvasTypographyForBrand(n),
    chart: chartThemeForBrand(n)
  };
}
var cachedRawPrimary,
  cachedRawEditorBackground,
  cachedRawEditorForeground,
  initialTokens = buildHostTokens("dark"),
  cachedTheme = buildHostTheme("dark", initialTokens.brand, initialTokens.tokens, initialTokens.palette),
  cachedKind = "dark",
  cachedBrand = "cursor";
function systemFallbackKind() {
  if ("undefined" != typeof window && "function" == typeof window.matchMedia) try {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  } catch {}
  return "dark";
}
function resolveTheme(e) {
  const n = e?.kind,
    t = parseCanvasHostThemeBrand(e?.brand),
    a = "string" == typeof e?.primary ? e.primary : void 0,
    r = "string" == typeof e?.editorBackground ? e.editorBackground : void 0,
    i = "string" == typeof e?.editorForeground ? e.editorForeground : void 0,
    s = "string" == typeof n && n.length > 0 ? n : systemFallbackKind();
  if (s === cachedKind && t === cachedBrand && a === cachedRawPrimary && r === cachedRawEditorBackground && i === cachedRawEditorForeground) return cachedTheme;
  cachedKind = s, cachedBrand = t, cachedRawPrimary = a, cachedRawEditorBackground = r, cachedRawEditorForeground = i;
  const {
    tokens: o,
    palette: l
  } = buildHostTokens(s, {
    brand: t,
    primary: a,
    editorBackground: r,
    editorForeground: i
  });
  return cachedTheme = buildHostTheme(s, t, o, l);
}
function useHostTheme() {
  return resolveTheme(useHostState("theme"));
}
var grokPaletteLight = {
    bg: {
      base: "#fcfcfc",
      subtle: "#f7f7f7",
      elevated: "#fcfcfc"
    },
    text: {
      primary: "#141414",
      secondary: "#14141499",
      tertiary: "#14141466",
      onColor: "#fcfcfc",
      onPrimary: "#fcfcfc",
      accent: "#0c64c1",
      success: "#009957",
      warning: "#c27400",
      danger: "#c21d2e",
      accentDeep: "#084382",
      successDeep: "#00673a",
      warningDeep: "#824e00",
      dangerDeep: "#82131f"
    },
    fill: {
      primary: "#070707",
      primaryHover: "#2f2f2f",
      secondary: "#77777717",
      accent: "#1084fe",
      controlChecked: "#070707",
      accentSubtle: "#1084fe17",
      successSubtle: "#00c97217",
      warningSubtle: "#ff980017",
      dangerSubtle: "#ff263c17"
    },
    border: {
      subtle: "#1414140d",
      weak: "#1414141a",
      default: "#14141426",
      strong: "#1414144d",
      focus: "#14141466"
    }
  },
  grokPaletteDark = {
    bg: {
      base: "#070707",
      subtle: "#111111",
      elevated: "#181818"
    },
    text: {
      primary: "#fcfcfc",
      secondary: "#fcfcfc99",
      tertiary: "#fcfcfc66",
      onColor: "#fcfcfc",
      onPrimary: "#141414",
      accent: "#459ffe",
      success: "#38d591",
      warning: "#ffaf38",
      danger: "#ff5667",
      accentDeep: "#80befe",
      successDeep: "#78e2b4",
      warningDeep: "#ffc878",
      dangerDeep: "#ff8c98"
    },
    fill: {
      primary: "#fafafa",
      primaryHover: "#d5d5d5",
      secondary: "#7777772c",
      accent: "#1084fe",
      controlChecked: "#5a5a5a",
      accentSubtle: "#1084fe2c",
      successSubtle: "#00c9722c",
      warningSubtle: "#ff98002c",
      dangerSubtle: "#ff263c2c"
    },
    border: {
      subtle: "#fcfcfc0d",
      weak: "#fcfcfc1a",
      default: "#fcfcfc26",
      strong: "#fcfcfc4d",
      focus: "#fcfcfc66"
    }
  },
  grokDataVizLight = {
    categorical: ["#1084FE", "#FF9800", "#00BCA6"],
    other: "#777777",
    negative: "#FF263C",
    singleSeriesRest: "#80BEFE",
    areaAlpha: "29",
    bandAlpha: "40",
    blueTint: "#1084FE29",
    blue5: "#084382",
    sequential: ["#80BEFE", "#459FFE", "#1084FE", "#0C64C1", "#084382"],
    diverging: ["#C21D2E", "#FF8C98", "#E8E8E8", "#80BEFE", "#0C64C1"]
  },
  grokDataVizDark = {
    categorical: ["#1084FE", "#FF9800", "#00BCA6"],
    other: "#777777",
    negative: "#FF263C",
    singleSeriesRest: "#084382",
    areaAlpha: "3D",
    bandAlpha: "40",
    blueTint: "#1084FE3D",
    blue5: "#80BEFE",
    sequential: ["#084382", "#0C64C1", "#1084FE", "#459FFE", "#80BEFE"],
    diverging: ["#FF5667", "#82131F", "#262626", "#084382", "#459FFE"]
  },
  grokFontSans = '-apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", sans-serif',
  grokFontMono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  grokFontSansXvf = `"XVF", ${grokFontSans}`,
  grokFontMonoXvf = `"XVF Mono", ${grokFontMono}`,
  grokWeight = {
    regular: 400,
    medium: 500,
    semibold: 600
  },
  GROK_XVF_REGULAR_WEIGHT_DARWIN = 425,
  grokWeightXvfDarwin = {
    ...grokWeight,
    regular: GROK_XVF_REGULAR_WEIGHT_DARWIN
  },
  grokType = {
    heading1: {
      fontSize: "30px",
      lineHeight: "36px",
      letterSpacing: "-0.4px"
    },
    heading2: {
      fontSize: "24px",
      lineHeight: "30px",
      letterSpacing: "-0.25px"
    },
    heading3: {
      fontSize: "20px",
      lineHeight: "26px",
      letterSpacing: "-0.1px"
    },
    body1: {
      fontSize: "16px",
      lineHeight: "24px",
      letterSpacing: "0.1px"
    },
    subtext: {
      fontSize: "14px",
      lineHeight: "20px",
      letterSpacing: "0.1px"
    },
    table: {
      fontSize: "15px",
      lineHeight: "22px",
      letterSpacing: "0.1px"
    },
    metric: {
      fontSize: "24px",
      lineHeight: "30px",
      letterSpacing: "-0.25px"
    },
    body2: {
      fontSize: "13px",
      lineHeight: "18px",
      letterSpacing: "-0.08px"
    },
    label: {
      fontSize: "12px",
      lineHeight: "16px",
      letterSpacing: "0"
    },
    caption: {
      fontSize: "11px",
      lineHeight: "16px",
      letterSpacing: "0.055px"
    },
    code: {
      fontSize: "13px",
      lineHeight: "20px",
      letterSpacing: "0"
    }
  },
  GROK_XVF_HEADING_VARIATION_SETTINGS = '"opsz" 12',
  grokTypeXvf = {
    ...grokType,
    heading1: {
      ...grokType.heading1,
      fontVariationSettings: GROK_XVF_HEADING_VARIATION_SETTINGS
    },
    heading2: {
      ...grokType.heading2,
      fontVariationSettings: GROK_XVF_HEADING_VARIATION_SETTINGS
    },
    body2: {
      ...grokType.body2,
      letterSpacing: "0.015em"
    },
    label: {
      ...grokType.label,
      letterSpacing: "0.01em"
    },
    caption: {
      ...grokType.caption,
      letterSpacing: "0.01em"
    }
  },
  grokRadius = {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999
  },
  grokMarkRadius = {
    bar: 6,
    segment: 2,
    slice: 3
  },
  GROK_PAGE_COLUMN_PX = 700,
  GROK_PAGE_WIDE_MAX_PX = 1280,
  SURFACE_INK_PERCENT = {
    light: {
      subtle: 2,
      elevated: 0
    },
    dark: {
      subtle: 4,
      elevated: 7
    }
  };
function paperOf(e, n, t) {
  if (void 0 === t || t === n.bg.base) return n.bg;
  const a = e => 0 === e ? t : `color-mix(in srgb, ${n.text.primary} ${e}%, ${t})`;
  return {
    base: t,
    subtle: a(SURFACE_INK_PERCENT[e].subtle),
    elevated: a(SURFACE_INK_PERCENT[e].elevated)
  };
}
var FONTS = {
  system: {
    family: grokFontSans,
    mono: grokFontMono,
    ...grokType
  },
  xvf: {
    family: grokFontSansXvf,
    mono: grokFontMonoXvf,
    ...grokTypeXvf
  }
};
function isDarwinDesktop(e = globalThis.navigator) {
  if (void 0 === e) return !1;
  const n = e.userAgentData,
    t = "string" == typeof n?.platform ? n.platform : e.platform;
  return /^mac/i.test(t ?? "") && (e.maxTouchPoints ?? 0) <= 1;
}
function weightScale(e, n) {
  return "xvf" === e && n ? grokWeightXvfDarwin : grokWeight;
}
function buildGrokTheme(e, n, t, a) {
  const r = "light" === e ? grokPaletteLight : grokPaletteDark;
  return {
    ...r,
    bg: paperOf(e, r, n),
    kind: e,
    font: FONTS[t],
    weight: weightScale(t, a),
    radius: grokRadius,
    dataviz: "light" === e ? grokDataVizLight : grokDataVizDark,
    chart: [r.text.primary, r.text.tertiary, `color-mix(in srgb, ${r.text.tertiary} 45%, transparent)`, r.fill.secondary]
  };
}
var THEME_CACHE_LIMIT = 8,
  themes = new Map();
function grokTheme(e, n, t, a) {
  const r = `${e}|${n ?? ""}|${t}|${a ? "darwin" : ""}`;
  let i = themes.get(r);
  return void 0 === i && (themes.size >= THEME_CACHE_LIMIT && themes.clear(), i = buildGrokTheme(e, n, t, a), themes.set(r, i)), i;
}
function useHostPaper() {
  const e = useHostState("theme"),
    n = e?.editorBackground;
  return "string" == typeof n && void 0 !== parseHexColor(n) ? n : void 0;
}
function useHostTypeface() {
  const e = useHostState("theme");
  return "xvf" === e?.typeface ? "xvf" : "system";
}
function useGrokTheme() {
  const {
    kind: e
  } = useHostTheme();
  return grokTheme("light" === e || "hc-light" === e ? "light" : "dark", useHostPaper(), useHostTypeface(), isDarwinDesktop());
}
var import_react3 = __toESM(require_react(), 1),
  RHYTHM = {
    afterTitle: 20,
    paragraph: 16,
    block: 24,
    listItem: 8,
    embed: 32,
    metrics: 40,
    chartToChart: 16,
    sameKind: 12,
    caption: 12
  },
  SectionDepthContext = (0, import_react3.createContext)(0),
  GRID_CELL_SECTION_DEPTH = 2,
  kinds = new WeakMap();
function markBlockKind(e, n) {
  return kinds.set(e, n), e;
}
var figures = new WeakSet();
function markFigure(e) {
  return figures.add(e), e;
}
function isFigure(e) {
  if (!(0, import_react3.isValidElement)(e)) return !1;
  const n = e.type;
  if ("string" == typeof n) return !0;
  if ("function" != typeof n && "object" != typeof n) return !1;
  if (figures.has(n)) return !0;
  const t = kinds.get(n);
  return void 0 === t || "chart" === t || "metrics" === t;
}
function kindOf(e) {
  return "string" == typeof e || "number" == typeof e ? "text" : !(0, import_react3.isValidElement)(e) || "function" != typeof e.type && "object" != typeof e.type ? "embed" : kinds.get(e.type) ?? "embed";
}
var isProse = e => "text" === e || "list" === e;
function spaceBetween({
  prev: e,
  next: n
}) {
  return "control" === e ? 0 : "metrics" === e || "metrics" === n ? RHYTHM.metrics : "text" === e && "text" === n ? RHYTHM.paragraph : "list" === e && "list" === n || "callout" === e && "callout" === n ? RHYTHM.sameKind : isProse(e) && isProse(n) ? RHYTHM.block : "chart" === e && "chart" === n ? RHYTHM.chartToChart : RHYTHM.embed;
}
function gapsBetween(e, {
  afterHeading: n,
  precededBy: t,
  beforeSection: a
}) {
  return e.map((r, i) => {
    const s = kindOf(r);
    if (0 === i) return void 0 !== n ? n : void 0 === t ? 0 : "section" === s ? a : spaceBetween({
      prev: t,
      next: s
    });
    if ("section" === s) return a;
    const o = kindOf(e[i - 1]);
    return spaceBetween({
      prev: "section" === o ? "embed" : o,
      next: s
    });
  });
}
function typeStyle(e, n, t, a) {
  const r = e.font[n];
  return {
    margin: 0,
    fontFamily: "code" === n ? e.font.mono : e.font.family,
    fontSize: r.fontSize,
    lineHeight: r.lineHeight,
    letterSpacing: r.letterSpacing,
    fontWeight: e.weight[t],
    ...(void 0 === r.fontVariationSettings ? {} : {
      fontOpticalSizing: "none",
      fontVariationSettings: r.fontVariationSettings
    }),
    color: a
  };
}
function captionStyle(e) {
  return typeStyle(e, "subtext", "regular", e.text.secondary);
}
var truncate = {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  tabularNums = {
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "normal"
  },
  LEGEND_GAP = 16;
function hairline(e) {
  return `0.5px solid ${e.border.subtle}`;
}
var BOX_TOUCH_MIN_HEIGHT_PX = 44;
function countText(e) {
  if ("number" == typeof e && Number.isFinite(e) && !(e < 0)) return Math.round(e).toLocaleString("en-US");
}
function seriesColor(e, n) {
  return e.dataviz.categorical[n] ?? e.dataviz.other;
}
var INITIALS_FONT_SIZE_PX = {
  24: 9,
  28: 10,
  32: 12
};
function stackOverlapPx(e) {
  return e / 8;
}
var STACK_RING_WIDTH_PX = 1.5,
  LABEL_GAP_PX = 16;
function initialsOf(e) {
  const n = e.trim().split(/\s+/u).filter(e => "" !== e);
  if (0 === n.length) return "";
  return (1 === n.length ? [n[0] ?? ""] : [n[0] ?? "", n[n.length - 1] ?? ""]).map(e => {
    const n = e.replace(/^\p{P}+/u, "");
    return firstGrapheme("" === n ? e : n).toUpperCase();
  }).join("");
}
function firstGrapheme(e) {
  if ("undefined" != typeof Intl && "function" == typeof Intl.Segmenter) {
    const n = new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }).segment(e)[Symbol.iterator]().next();
    return n.done ? "" : n.value.segment;
  }
  return Array.from(e)[0] ?? "";
}
function hueIndexOf(e, n) {
  let t = 0;
  for (const n of e.trim().toLowerCase()) t = 31 * t + (n.codePointAt(0) ?? 0) >>> 0;
  return 0 === n ? 0 : t % n;
}
function Tile({
  theme: e,
  name: n,
  text: t,
  size: a,
  background: r,
  color: i,
  title: s,
  ring: o,
  style: l
}) {
  return (0, import_jsx_runtime.jsx)("span", {
    role: "img",
    "aria-label": n,
    title: s ?? n,
    style: {
      ...typeStyle(e, "label", "medium", i),
      fontSize: INITIALS_FONT_SIZE_PX[a],
      boxSizing: "border-box",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "none",
      width: a,
      height: a,
      borderRadius: 9999,
      background: r,
      border: o ? `${STACK_RING_WIDTH_PX}px solid ${e.bg.base}` : void 0,
      overflow: "hidden",
      userSelect: "none",
      ...l
    },
    children: t
  });
}
function Avatar({
  name: e,
  size: n = 32,
  neutral: t = !1
}) {
  const a = useGrokTheme();
  return (0, import_jsx_runtime.jsx)(Tile, {
    theme: a,
    name: e,
    text: initialsOf(e),
    size: n,
    background: t ? a.fill.secondary : seriesColor(a, hueIndexOf(e, a.dataviz.categorical.length)),
    color: t ? a.text.secondary : a.text.onColor,
    ring: !1
  });
}
function splitStack(e, n) {
  const t = void 0 !== n && Number.isFinite(n) ? Math.max(1, Math.floor(n)) : 3;
  return e.length <= t ? {
    shown: e,
    hidden: []
  } : {
    shown: e.slice(0, t),
    hidden: e.slice(t)
  };
}
function namesLine(e, n) {
  const t = e.map(e => e.name.trim()).filter(e => "" !== e);
  return n > 0 ? `${t.join(", ")} and ${n} more` : t.length <= 1 ? t[0] ?? "" : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`;
}
function AvatarStack({
  people: e,
  max: n,
  size: t = 32,
  label: a
}) {
  const r = useGrokTheme();
  if (0 === e.length) return null;
  const {
      shown: i,
      hidden: s
    } = splitStack(e, n),
    o = stackOverlapPx(t),
    l = i.length + (s.length > 0 ? 1 : 0),
    c = (0, import_jsx_runtime.jsxs)("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        flex: "none",
        padding: 2,
        isolation: "isolate"
      },
      children: [i.map((e, n) => (0, import_jsx_runtime.jsx)(Tile, {
        theme: r,
        name: e.name,
        text: initialsOf(e.name),
        size: t,
        background: seriesColor(r, n),
        color: r.text.onColor,
        ring: !0,
        style: {
          zIndex: l - n,
          marginRight: n === l - 1 ? void 0 : -o
        }
      }, `${n}-${e.name}`)), 0 === s.length ? null : (0, import_jsx_runtime.jsx)(Tile, {
        theme: r,
        name: `${s.length} more`,
        text: `+${s.length}`,
        size: t,
        background: r.dataviz.other,
        color: r.text.onColor,
        title: s.map(e => e.name).join(", "),
        ring: !0,
        style: {
          zIndex: 1
        }
      })]
    });
  return void 0 === a ? c : (0, import_jsx_runtime.jsxs)("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: LABEL_GAP_PX,
      minWidth: 0
    },
    children: [c, (0, import_jsx_runtime.jsxs)("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0
      },
      children: [(0, import_jsx_runtime.jsx)("div", {
        style: typeStyle(r, "subtext", "medium", r.text.primary),
        children: a
      }), (0, import_jsx_runtime.jsx)("div", {
        style: typeStyle(r, "label", "regular", r.text.secondary),
        children: namesLine(i, s.length)
      })]
    })]
  });
}
markBlockKind(Avatar, "embed"), markBlockKind(AvatarStack, "embed");
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1),
  import_react6 = __toESM(require_react(), 1),
  import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1),
  HOUR_PX = 44,
  HOUR_COL = 53,
  HOUR_COL_MINUTES = 66,
  GUTTER_GAP = 8,
  EVENT_INSET = 12,
  LABEL_PAD = 9,
  MIN_EVENT_PX = 24,
  EVENT_GAP = 2,
  MARK_LABEL_PX = 16,
  MARK_LABEL_GAP = 2,
  MARK_LINE_PX = 2,
  MARK_DOT_PX = 8,
  MARK_NOTE_GAP = 8,
  MARK_NOTE_MAX_WIDTH = "40%",
  EVENT_PAD = 4,
  EVENT_ACCENT_PX = 3,
  HOLD_BORDER_PX = 1.5,
  TITLE_LINE_PX = MARK_LABEL_PX + 1,
  TITLE_ROW_PX = EVENT_PAD + TITLE_LINE_PX + 1;
function aboveLine(e) {
  return e - MARK_LABEL_GAP - MARK_LABEL_PX;
}
function clearLabelTop(e, n, t) {
  const a = aboveLine(e),
    r = e + MARK_LINE_PX + MARK_LABEL_GAP,
    i = [...n, [e - MARK_LABEL_GAP, e + MARK_LINE_PX + MARK_LABEL_GAP]],
    s = e => e >= 0 && e + MARK_LABEL_PX <= t && i.every(([n, t]) => e + MARK_LABEL_PX <= n || e >= t);
  if (s(a)) return a;
  if (s(r)) return r;
  return [0, t - MARK_LABEL_PX, ...i.flatMap(([e, n]) => [e - MARK_LABEL_PX, n])].filter(s).sort((e, n) => Math.abs(e - a) - Math.abs(n - a) || e - n)[0];
}
function placeMarkLabel({
  lineY: e,
  texts: n,
  fills: t = [],
  height: a
}) {
  return (0 === t.length ? void 0 : clearLabelTop(e, [...n, ...t], a)) ?? clearLabelTop(e, n, a) ?? aboveLine(e);
}
function uncoveredSpans(e) {
  const n = [...e].sort((e, n) => e[0] - n[0]),
    t = [];
  let a = 0;
  for (const [e, r] of n) e > a && t.push([a, e]), a = Math.max(a, r);
  return a < 100 && t.push([a, 100]), t;
}
function layoutLanes(e) {
  const n = e.map((e, n) => n).sort((n, t) => (e[n]?.top ?? 0) - (e[t]?.top ?? 0)),
    t = e.map(() => 0),
    a = e.map(() => 1);
  let r = [],
    i = -1 / 0;
  const s = [],
    o = () => {
      if (0 !== r.length) {
        for (const e of r) a[e] = s.length;
        r = [], s.length = 0;
      }
    };
  for (const a of n) {
    const n = e[a];
    if (void 0 === n) continue;
    n.top >= i && o();
    let l = s.findIndex(e => e <= n.top);
    l < 0 && (l = s.length);
    const c = n.top + n.height;
    s[l] = c, t[a] = l, r.push(a), i = Math.max(i, c);
  }
  return o(), {
    lane: t,
    lanes: a
  };
}
function naturalBottom(e, n) {
  return Math.max(...n.map(n => (e[n]?.top ?? 0) + (e[n]?.height ?? 0)));
}
function placeSlots(e, {
  groupBottom: n,
  foldedCount: t
}) {
  const a = [];
  let r,
    i = -1 / 0;
  return e.forEach(({
    index: s,
    block: o
  }, l) => {
    const c = Math.max(o.top, i),
      u = (e.length - 1 - l) * (MIN_EVENT_PX + EVENT_GAP),
      m = Math.max(MIN_EVENT_PX, Math.min(o.height, n - c - u));
    void 0 === s ? r = {
      top: c,
      height: m,
      count: t
    } : a.push([s, {
      top: c,
      height: m
    }]), i = c + m + EVENT_GAP;
  }), {
    placed: a,
    more: r,
    bottom: i - EVENT_GAP
  };
}
function planGroup(e, n, {
  limit: t,
  reach: a
}) {
  const r = n => e[n]?.top ?? 0,
    i = n => e[n]?.height ?? 0,
    s = n => {
      const t = e[n];
      return void 0 === t ? [] : [{
        index: n,
        block: t
      }];
    },
    o = [...n].sort((e, n) => r(e) - r(n)),
    l = Math.min(...o.map(r)),
    c = naturalBottom(e, o),
    u = Math.max(1, Math.floor((t - l + EVENT_GAP) / (MIN_EVENT_PX + EVENT_GAP))),
    m = placeSlots(o.flatMap(s), {
      groupBottom: c,
      foldedCount: 0
    }),
    d = o.every(n => !0 !== e[n]?.free) && m.bottom - c < HOUR_PX && m.bottom <= a;
  if (o.length <= u || d) return m;
  const p = [...o];
  for (let n = p.length - 1; n >= 0 && p.length > u; n -= 1) !0 === e[p[n] ?? -1]?.free && p.splice(n, 1);
  const b = new Set();
  if (p.length > u) {
    const e = new Set();
    let n = -1 / 0;
    for (const t of p) r(t) < n && e.add(t), n = Math.max(n, r(t) + i(t));
    const t = [...p].sort((n, t) => Number(e.has(t)) - Number(e.has(n)) || i(n) - i(t) || p.indexOf(t) - p.indexOf(n));
    for (const e of t.slice(0, p.length - Math.max(1, u - 1))) b.add(e);
    1 === b.size && b.clear();
  }
  const g = p.filter(e => b.has(e)),
    h = p.filter(e => !b.has(e)).flatMap(s);
  return g.length > 0 && (h.push({
    index: void 0,
    block: {
      top: Math.min(...g.map(r)),
      height: MIN_EVENT_PX
    }
  }), h.sort((e, n) => e.block.top - n.block.top || Number(void 0 === e.index) - Number(void 0 === n.index))), placeSlots(h, {
    groupBottom: c,
    foldedCount: g.length
  });
}
function stackGroups(e) {
  const n = e.map((e, n) => n).sort((n, t) => (e[n]?.top ?? 0) - (e[t]?.top ?? 0)),
    t = [];
  let a = [],
    r = -1 / 0,
    i = -1 / 0;
  for (const s of n) {
    const n = e[s];
    if (void 0 === n) continue;
    const o = n.top >= i && n.height >= MIN_EVENT_PX;
    (0 === a.length || n.top >= r || o) && (a = [], t.push(a)), a.push(s), r = Math.max(r, n.top + Math.max(n.height, MIN_EVENT_PX)), i = Math.max(i, n.top + n.height);
  }
  return t;
}
function stackBlocks(e, n = e => e, t = 1 / 0) {
  const a = e.map(() => {}),
    r = [],
    i = e => {
      for (const [n, t] of e.placed) a[n] = t;
      void 0 !== e.more && r.push(e.more);
    },
    s = stackGroups(e),
    o = n => void 0 === n ? 1 / 0 : Math.min(...n.map(n => e[n]?.top ?? 0));
  let l,
    c = [],
    u = !1;
  return s.forEach((a, r) => {
    void 0 !== l && o(a) < l.bottom ? (c.push(...a), u = !0) : (void 0 !== l && i(l), c = [...a], u = !1);
    const m = Math.min(t, o(s[r + 1]) - 1),
      d = Math.min(n(naturalBottom(e, c)), m);
    l = planGroup(e, c, {
      limit: d,
      reach: u ? -1 / 0 : m
    });
  }), void 0 !== l && i(l), {
    placed: a,
    more: r
  };
}
function clockLabel(e) {
  let n = Math.floor(e),
    t = Math.round(60 * (e - n));
  60 === t && (n += 1, t = 0);
  const a = n % 12 || 12,
    r = n % 24 < 12 ? "AM" : "PM";
  return 0 === t ? `${a} ${r}` : `${a}:${String(t).padStart(2, "0")} ${r}`;
}
var LABEL_GAP_PX2 = 2 * LABEL_PAD + 6,
  DAY_HOUR_MIN = 0,
  DAY_HOUR_MAX = 24;
function dayHourBounds({
  start: e,
  end: n
}) {
  if (Number.isNaN(e) || Number.isNaN(n)) return;
  const t = e => Math.min(DAY_HOUR_MAX, Math.max(DAY_HOUR_MIN, e)),
    a = t(e),
    r = t(n);
  return r > a ? {
    start: a,
    end: r
  } : void 0;
}