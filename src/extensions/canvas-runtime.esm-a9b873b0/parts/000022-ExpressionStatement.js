__export(dist_exports, {
  Badge: () => Badge,
  BarChart: () => BarChart,
  Button: () => Button,
  Callout: () => Callout,
  Card: () => Card,
  CardBody: () => CardBody,
  CardHeader: () => CardHeader,
  Checkbox: () => Checkbox,
  Chip: () => Chip,
  Code: () => Code,
  CollapsibleSection: () => CollapsibleSection,
  DiffStats: () => DiffStats,
  DiffView: () => DiffView,
  Divider: () => Divider,
  Grid: () => Grid,
  H1: () => H1,
  H2: () => H2,
  H3: () => H3,
  IconButton: () => IconButton,
  LineChart: () => LineChart,
  Link: () => Link,
  PieChart: () => PieChart,
  Pill: () => Pill,
  Row: () => Row,
  Select: () => Select,
  Spacer: () => Spacer,
  Stack: () => Stack,
  Stat: () => Stat,
  Swatch: () => Swatch,
  Table: () => Table,
  Tag: () => Tag,
  Text: () => Text,
  TextArea: () => TextArea,
  TextInput: () => TextInput,
  TodoList: () => TodoList,
  TodoListCard: () => TodoListCard,
  Toggle: () => Toggle,
  UsageBar: () => UsageBar,
  canvasPaletteDark: () => canvasPaletteDark,
  canvasPaletteGrokDark: () => canvasPaletteGrokDark,
  canvasPaletteGrokLight: () => canvasPaletteGrokLight,
  canvasPaletteLight: () => canvasPaletteLight,
  canvasTokens: () => canvasTokens,
  canvasTokensLight: () => canvasTokensLight,
  categoryPaletteDark: () => categoryPaletteDark,
  categoryPaletteLight: () => categoryPaletteLight,
  colorPalette: () => colorPalette,
  computeDAGLayout: () => computeDAGLayout,
  mergeStyle: () => mergeStyle,
  usageColorSequence: () => usageColorSequence,
  useCanvasAction: () => useCanvasAction,
  useCanvasState: () => useCanvasState,
  useEffect: () => import_react8.useEffect,
  useHostTheme: () => useHostTheme,
  useMemo: () => import_react8.useMemo,
  useRef: () => import_react8.useRef,
  useState: () => import_react8.useState
});
var import_react8 = __toESM(require_react(), 1),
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
  colorPalette = categoryPaletteDark,
  usageColorSequence = ["gray", "purple", "green", "yellow", "cyan", "pink", "blue", "orange", "red"],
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
  let s = applyWorkbenchSurfaces(r ? a ? canvasPaletteGrokLight : canvasPaletteGrokDark : a ? canvasPaletteLight : canvasPaletteDark, {
    editorBackground: n?.editorBackground,
    editorForeground: n?.editorForeground
  });
  !r && n?.primary && (s = applyPrimaryColor(s, n.primary));
  return {
    tokens: buildTokens(s, r ? a ? categoryPaletteGrokLight : categoryPaletteGrokDark : a ? categoryPaletteLight : categoryPaletteDark),
    palette: s,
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
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1),
  import_react4 = __toESM(require_react(), 1),
  import_react2 = __toESM(require_react(), 1);
function dispatchCanvasAction(e) {
  const n = window.__cursorCanvas;
  if (!n) return;
  const t = n.canvasId;
  if (!t) return;
  const a = n.tokenParam ?? "";
  fetch(`/canvas/${t}/action${a}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(e)
  }).catch(e => {
    console.warn("[canvas] action dispatch failed:", e);
  });
}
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
  FLUSH_DELAY_MS = 150,
  canvasDataStore = createEventMapStore(DATA_EVENT_NAME, e => e.data, e => e?.key),
  pendingFlush = new Map();
function getCanvasDataSnapshot(e) {
  return canvasDataStore.getSnapshot(e);
}
function subscribeToCanvasData(e, n) {
  return canvasDataStore.subscribe(e, n);
}
function setCanvasData(e, n) {
  const t = window.__cursorCanvas;
  if (!t) return;
  t.data.set(e, n), document.dispatchEvent(new CustomEvent(DATA_EVENT_NAME, {
    detail: {
      key: e
    }
  }));
  const a = t.canvasId;
  if (!a) return;
  const r = pendingFlush.get(e);
  void 0 !== r && clearTimeout(r);
  const s = t.tokenParam ?? "";
  pendingFlush.set(e, setTimeout(() => {
    pendingFlush.delete(e);
    const n = t.data.get(e);
    fetch(`/canvas/${a}/state${s}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        key: e,
        value: n
      })
    }).catch(e => {
      console.warn("[canvas] state persist failed:", e);
    });
  }, FLUSH_DELAY_MS));
}
var import_react = __toESM(require_react(), 1),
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
    s = "string" == typeof e?.editorForeground ? e.editorForeground : void 0,
    i = "string" == typeof n && n.length > 0 ? n : systemFallbackKind();
  if (i === cachedKind && t === cachedBrand && a === cachedRawPrimary && r === cachedRawEditorBackground && s === cachedRawEditorForeground) return cachedTheme;
  cachedKind = i, cachedBrand = t, cachedRawPrimary = a, cachedRawEditorBackground = r, cachedRawEditorForeground = s;
  const {
    tokens: o,
    palette: l
  } = buildHostTokens(i, {
    brand: t,
    primary: a,
    editorBackground: r,
    editorForeground: s
  });
  return cachedTheme = buildHostTheme(i, t, o, l);
}
function useHostTheme() {
  return resolveTheme(useHostState("theme"));
}
function useCanvasState(e, n) {
  const t = (0, import_react2.useRef)(n);
  t.current = n;
  const a = (0, import_react2.useSyncExternalStore)(n => subscribeToCanvasData(e, n), () => getCanvasDataSnapshot(e));
  return [void 0 !== a ? a : n, (0, import_react2.useCallback)(n => {
    const a = getCanvasDataSnapshot(e) ?? t.current,
      r = "function" == typeof n ? n(a) : n;
    setCanvasData(e, r);
  }, [e])];
}
function useCanvasAction() {
  return (0, import_react2.useCallback)(e => {
    dispatchCanvasAction(e);
  }, []);
}
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1),
  import_react3 = __toESM(require_react(), 1),
  import_jsx_runtime = __toESM(require_jsx_runtime(), 1),
  CALLOUT_ICON_VIEWBOX = 300,
  CALLOUT_TONE_ICON_PX = 12,
  CALLOUT_ICON_GLYPH_TRANSFORM = `matrix(1 0 0 -1 0 ${CALLOUT_ICON_VIEWBOX})`,
  NEUTRAL_FILLED_CIRCLE_RADIUS = 132,
  NEUTRAL_FILLED_CIRCLE_CENTER = CALLOUT_ICON_VIEWBOX / 2,
  calloutToneIconPaths = {
    info: "M150 293Q189 293 222.0 274.0Q255 255 274.0 222.0Q293 189 293.0 150.0Q293 111 274.0 78.0Q255 45 222.0 26.0Q189 7 150.0 7.0Q111 7 78.0 26.0Q45 45 26.0 78.0Q7 111 7.0 150.0Q7 189 26.0 222.0Q45 255 78.0 274.0Q111 293 150 293ZM150 270Q118 270 90.5 253.5Q63 237 46.5 209.5Q30 182 30.0 150.0Q30 118 46.5 90.5Q63 63 90.5 46.5Q118 30 150.0 30.0Q182 30 209.5 46.5Q237 63 253.5 90.5Q270 118 270.0 150.0Q270 182 253.5 209.5Q237 237 209.5 253.5Q182 270 150 270ZM150 152Q155 152 158.5 148.5Q162 145 162 141V94Q162 89 158.5 85.5Q155 82 150.0 82.0Q145 82 141.5 85.5Q138 89 138 94V141Q138 145 141.5 148.5Q145 152 150 152ZM150 216Q158 216 163.5 210.5Q169 205 169.0 197.0Q169 189 163.5 183.5Q158 178 150.0 178.0Q142 178 136.5 183.5Q131 189 131.0 197.0Q131 205 136.5 210.5Q142 216 150 216Z",
    warning: "M116 268Q123 281 136.5 286.0Q150 291 163.5 286.0Q177 281 185 268L290 86Q298 73 295.0 59.0Q292 45 281.0 35.5Q270 26 256 26H44Q30 26 19.0 35.5Q8 45 5.0 59.0Q2 73 10 86ZM164 257Q159 265 150.0 265.0Q141 265 136 257L30 74Q26 66 30.5 57.5Q35 49 44 49H256Q265 49 269.5 57.5Q274 66 270 74ZM150 113Q158 113 163.5 107.5Q169 102 169.0 94.0Q169 86 163.5 80.5Q158 75 150.0 75.0Q142 75 136.5 80.5Q131 86 131.0 94.0Q131 102 136.5 107.5Q142 113 150 113ZM150 209Q155 209 158.5 205.5Q162 202 162 197V150Q162 145 158.5 141.5Q155 138 150.0 138.0Q145 138 141.5 141.5Q138 145 138 150V197Q138 202 141.5 205.5Q145 209 150 209Z",
    "circles-check": "M117 227Q147 227 172.5 212.5Q198 198 212.5 172.5Q227 147 227.0 117.0Q227 87 212.5 62.0Q198 37 172.5 22.0Q147 7 117.0 7.0Q87 7 62.0 22.0Q37 37 22.0 62.0Q7 87 7.0 117.0Q7 147 22.0 172.5Q37 198 62.0 212.5Q87 227 117 227ZM117 204Q94 204 74.0 192.5Q54 181 42.0 161.0Q30 141 30.0 117.5Q30 94 42.0 74.0Q54 54 74.0 42.0Q94 30 117.5 30.0Q141 30 161.0 42.0Q181 54 192.5 74.0Q204 94 204.0 117.5Q204 141 192.5 161.0Q181 181 161.0 192.5Q141 204 117 204ZM146 144Q150 148 155.0 148.0Q160 148 163.0 144.5Q166 141 166.0 136.0Q166 131 163 128L123 87Q117 81 108.0 81.0Q99 81 93 87L71 109Q68 112 68.0 117.0Q68 122 71.5 125.5Q75 129 80.0 129.0Q85 129 88 125L108 106ZM128 278Q160 297 197.0 292.0Q234 287 260.5 260.5Q287 234 292.0 197.0Q297 160 278 128Q276 124 271.0 122.5Q266 121 262.0 123.5Q258 126 256.5 130.5Q255 135 258 139Q273 165 269.0 194.0Q265 223 244.0 244.0Q223 265 194.0 269.0Q165 273 139 258Q135 255 130.5 256.5Q126 258 123.5 262.0Q121 266 122.5 271.0Q124 276 128 278Z",
    "exclamation-circle": "M150 293Q189 293 222.0 274.0Q255 255 274.0 222.0Q293 189 293.0 150.0Q293 111 274.0 78.0Q255 45 222.0 26.0Q189 7 150.0 7.0Q111 7 78.0 26.0Q45 45 26.0 78.0Q7 111 7.0 150.0Q7 189 26.0 222.0Q45 255 78.0 274.0Q111 293 150 293ZM150 270Q118 270 90.5 253.5Q63 237 46.5 209.5Q30 182 30.0 150.0Q30 118 46.5 90.5Q63 63 90.5 46.5Q118 30 150.0 30.0Q182 30 209.5 46.5Q237 63 253.5 90.5Q270 118 270.0 150.0Q270 182 253.5 209.5Q237 237 209.5 253.5Q182 270 150 270ZM150 113Q158 113 163.5 107.5Q169 102 169.0 94.0Q169 86 163.5 80.5Q158 75 150.0 75.0Q142 75 136.5 80.5Q131 86 131.0 94.0Q131 102 136.5 107.5Q142 113 150 113ZM150 227Q155 227 158.5 223.5Q162 220 162 216V150Q162 145 158.5 141.5Q155 138 150.0 138.0Q145 138 141.5 141.5Q138 145 138 150V216Q138 220 141.5 223.5Q145 227 150 227Z"
  },
  calloutToneIconGlyph = {
    info: "info",
    success: "circles-check",
    warning: "warning",
    danger: "exclamation-circle"
  };
function CalloutToneIcon({
  tone: e,
  color: n
}) {
  const t = {
    display: "block",
    flexShrink: 0,
    color: n
  };
  return (0, import_jsx_runtime.jsx)("svg", {
    width: CALLOUT_TONE_ICON_PX,
    height: CALLOUT_TONE_ICON_PX,
    viewBox: `0 0 ${CALLOUT_ICON_VIEWBOX} ${CALLOUT_ICON_VIEWBOX}`,
    "aria-hidden": "true",
    style: t,
    children: "neutral" === e ? (0, import_jsx_runtime.jsx)("circle", {
      cx: NEUTRAL_FILLED_CIRCLE_CENTER,
      cy: NEUTRAL_FILLED_CIRCLE_CENTER,
      r: NEUTRAL_FILLED_CIRCLE_RADIUS,
      fill: "currentColor"
    }) : (0, import_jsx_runtime.jsx)("g", {
      transform: CALLOUT_ICON_GLYPH_TRANSFORM,
      children: (0, import_jsx_runtime.jsx)("path", {
        fill: "currentColor",
        d: calloutToneIconPaths[calloutToneIconGlyph[e]]
      })
    })
  });
}
function mergeStyle(e, n) {
  return n ? {
    ...e,
    ...n
  } : e;
}
var mono = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
function Stack({
  children: e,
  gap: n = 12,
  style: t
}) {
  return (0, import_jsx_runtime2.jsx)("div", {
    style: mergeStyle({
      display: "flex",
      flexDirection: "column",
      gap: `${n}px`,
      width: "100%"
    }, t),
    children: e
  });
}
function Row({
  children: e,
  gap: n = 8,
  align: t = "center",
  justify: a = "start",
  wrap: r = !1,
  style: s
}) {
  return (0, import_jsx_runtime2.jsx)("div", {
    style: mergeStyle({
      display: "flex",
      flexDirection: "row",
      flexWrap: r ? "wrap" : "nowrap",
      alignItems: t,
      justifyContent: a,
      gap: `${n}px`,
      width: "100%"
    }, s),
    children: e
  });
}
function Grid({
  children: e,
  columns: n,
  gap: t = 12,
  align: a = "stretch",
  style: r
}) {
  const s = "number" == typeof n ? `repeat(${n}, minmax(0, 1fr))` : n;
  return (0, import_jsx_runtime2.jsx)("div", {
    style: mergeStyle({
      display: "grid",
      gridTemplateColumns: s,
      gap: `${t}px`,
      alignItems: a,
      width: "100%"
    }, r),
    children: e
  });
}
function Divider({
  style: e
}) {
  const {
    tokens: n
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)("hr", {
    style: mergeStyle({
      width: "100%",
      border: "none",
      borderTop: `1px solid ${n.stroke.tertiary}`,
      margin: 0
    }, e)
  });
}
function Spacer() {
  return (0, import_jsx_runtime2.jsx)("div", {
    style: {
      flex: 1
    }
  });
}
var tableCellPadding = {
  padding: `${canvasSpacing[2]}px ${canvasSpacing[3]}px`
};
function rowToneMarkerColors(e) {
  return {
    success: e.lightGreen,
    danger: e.darkAmber,
    warning: e.brightOrange,
    info: e.lightBlue,
    neutral: e.muted
  };
}
var rowToneMarkerSizePx = canvasSpacing[1.5],
  rowToneMarkerOffsetTopPx = (20 - rowToneMarkerSizePx) / 2;
function RowToneMarker({
  tone: e
}) {
  const {
    chart: n
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)("span", {
    "aria-hidden": !0,
    style: {
      width: rowToneMarkerSizePx,
      height: rowToneMarkerSizePx,
      marginTop: rowToneMarkerOffsetTopPx,
      borderRadius: "50%",
      background: rowToneMarkerColors(n.palette)[e],
      flexShrink: 0
    }
  });
}
function Table({
  headers: e = [],
  rows: n = [],
  columnAlign: t,
  rowTone: a,
  framed: r = !0,
  striped: s = !1,
  stickyHeader: i = !1,
  style: o,
  emptyMessage: l = "No rows."
}) {
  const {
    tokens: c,
    radius: u,
    typography: p
  } = useHostTheme();
  if (0 === e.length) return (0, import_jsx_runtime2.jsx)("div", {
    style: {
      padding: `${canvasSpacing[3]}px`,
      color: c.text.secondary,
      fontSize: p.body.fontSize,
      fontFamily: p.fontFamily
    },
    children: "Add at least one header."
  });
  const d = e.length,
    m = {
      minWidth: "100%",
      borderCollapse: i ? "separate" : "collapse",
      ...(i ? {
        borderSpacing: 0
      } : void 0),
      tableLayout: "auto",
      fontSize: p.body.fontSize,
      lineHeight: p.body.lineHeight,
      fontFamily: p.fontFamily,
      color: c.text.primary
    },
    g = e => t?.[e] ?? "left",
    h = e => ({
      ...tableCellPadding,
      textAlign: g(e),
      fontWeight: 600,
      color: c.text.primary,
      borderBottom: `1px solid ${c.stroke.secondary}`,
      ...(i ? {
        position: "sticky",
        top: 0,
        zIndex: 2,
        backgroundColor: c.bg.editor,
        backgroundImage: `linear-gradient(${c.fill.quaternary}, ${c.fill.quaternary})`
      } : void 0)
    }),
    b = {
      background: i ? void 0 : c.fill.quaternary
    },
    f = e => ({
      ...tableCellPadding,
      textAlign: g(e),
      verticalAlign: "top"
    }),
    y = {
      borderBottom: `1px solid ${c.stroke.tertiary}`
    },
    _ = {
      background: c.fill.quaternary
    },
    x = (0, import_jsx_runtime2.jsxs)("table", {
      style: mergeStyle(m, o),
      children: [(0, import_jsx_runtime2.jsx)("thead", {
        style: b,
        children: (0, import_jsx_runtime2.jsx)("tr", {
          children: e.map((e, n) => (0, import_jsx_runtime2.jsx)("th", {
            scope: "col",
            style: h(n),
            children: e
          }, n))
        })
      }), (0, import_jsx_runtime2.jsx)("tbody", {
        children: 0 === n.length ? (0, import_jsx_runtime2.jsx)("tr", {
          children: (0, import_jsx_runtime2.jsx)("td", {
            colSpan: d,
            style: mergeStyle(f(0), {
              color: c.text.secondary,
              borderBottom: `1px solid ${c.stroke.tertiary}`
            }),
            children: l
          })
        }) : n.map((e, t) => {
          const r = a?.[t];
          return (0, import_jsx_runtime2.jsx)("tr", {
            style: {
              ...(t < n.length - 1 ? y : void 0),
              ...(s && t % 2 == 1 ? _ : void 0)
            },
            children: Array.from({
              length: d
            }, (n, t) => {
              const a = e[t] ?? null;
              return (0, import_jsx_runtime2.jsx)("td", {
                style: f(t),
                children: r && 0 === t ? (0, import_jsx_runtime2.jsxs)("span", {
                  style: {
                    display: "inline-flex",
                    alignItems: "flex-start",
                    gap: `${canvasSpacing[1.5]}px`,
                    minWidth: 0,
                    maxWidth: "100%"
                  },
                  children: [(0, import_jsx_runtime2.jsx)(RowToneMarker, {
                    tone: r
                  }), (0, import_jsx_runtime2.jsx)("span", {
                    style: {
                      minWidth: 0,
                      flex: 1
                    },
                    children: a
                  })]
                }) : a
              }, t);
            })
          }, t);
        })
      })]
    });
  return r ? (0, import_jsx_runtime2.jsx)("div", {
    style: {
      width: "100%",
      minWidth: 0,
      boxSizing: "border-box",
      ...(i ? {
        height: "100%",
        maxHeight: "100%",
        minHeight: 0
      } : void 0),
      border: `1px solid ${c.stroke.tertiary}`,
      borderRadius: `${u.lg}px`,
      background: c.bg.editor,
      overflowX: "auto",
      overflowY: i ? "auto" : "clip"
    },
    children: x
  }) : x;
}
var textWeightMap = {
    normal: 400,
    medium: 500,
    semibold: 590,
    bold: 650
  },
  typographyInlineContext = (0, import_react3.createContext)(!1);
function Text({
  children: e,
  tone: n = "primary",
  size: t = "body",
  as: a,
  weight: r = "normal",
  italic: s = !1,
  truncate: i = !1,
  style: o
}) {
  const {
      tokens: l,
      typography: c
    } = useHostTheme(),
    u = (0, import_react3.useContext)(typographyInlineContext),
    p = a ?? (u ? "span" : "p"),
    d = {
      primary: l.text.primary,
      secondary: l.text.secondary,
      tertiary: l.text.tertiary,
      quaternary: l.text.quaternary
    },
    m = "small" === t ? c.small : c.body,
    g = !0 === i ? "end" : !1 === i ? null : i,
    h = null !== g ? {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      ...("span" === p ? {
        display: "inline-block",
        maxWidth: "100%"
      } : {}),
      ...("start" === g ? {
        direction: "rtl",
        textAlign: "left"
      } : {})
    } : void 0,
    b = "start" === g ? (0, import_jsx_runtime2.jsx)("bdi", {
      children: e
    }) : e;
  return (0, import_jsx_runtime2.jsx)(typographyInlineContext.Provider, {
    value: !0,
    children: "span" === p ? (0, import_jsx_runtime2.jsx)("span", {
      style: mergeStyle({
        margin: 0,
        color: d[n],
        fontFamily: c.fontFamily,
        fontSize: m.fontSize,
        lineHeight: m.lineHeight,
        fontWeight: textWeightMap[r],
        fontStyle: s ? "italic" : void 0,
        ...h
      }, o),
      children: b
    }) : (0, import_jsx_runtime2.jsx)("p", {
      style: mergeStyle({
        margin: 0,
        color: d[n],
        fontFamily: c.fontFamily,
        fontSize: m.fontSize,
        lineHeight: m.lineHeight,
        fontWeight: textWeightMap[r],
        fontStyle: s ? "italic" : void 0,
        ...h
      }, o),
      children: b
    })
  });
}
function H1({
  children: e,
  style: n
}) {
  const {
    tokens: t,
    typography: a
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)(typographyInlineContext.Provider, {
    value: !0,
    children: (0, import_jsx_runtime2.jsx)("h1", {
      style: mergeStyle({
        margin: 0,
        color: t.text.primary,
        fontFamily: a.fontFamily,
        fontSize: a.h1.fontSize,
        lineHeight: a.h1.lineHeight,
        fontWeight: a.h1.fontWeight
      }, n),
      children: e
    })
  });
}
function H2({
  children: e,
  style: n
}) {
  const {
    tokens: t,
    typography: a
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)(typographyInlineContext.Provider, {
    value: !0,
    children: (0, import_jsx_runtime2.jsx)("h2", {
      style: mergeStyle({
        margin: 0,
        color: t.text.primary,
        fontFamily: a.fontFamily,
        fontSize: a.h2.fontSize,
        lineHeight: a.h2.lineHeight,
        fontWeight: a.h2.fontWeight
      }, n),
      children: e
    })
  });
}
function H3({
  children: e,
  style: n
}) {
  const {
    tokens: t,
    typography: a
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)(typographyInlineContext.Provider, {
    value: !0,
    children: (0, import_jsx_runtime2.jsx)("h3", {
      style: mergeStyle({
        margin: 0,
        color: t.text.primary,
        fontFamily: a.fontFamily,
        fontSize: a.h3.fontSize,
        lineHeight: a.h3.lineHeight,
        fontWeight: a.h3.fontWeight
      }, n),
      children: e
    })
  });
}
function Code({
  children: e,
  style: n
}) {
  const {
    tokens: t,
    radius: a
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)("code", {
    style: mergeStyle({
      fontFamily: mono,
      fontSize: "0.92em",
      padding: "2px 5px",
      borderRadius: `${a.sm}px`,
      background: t.fill.quaternary,
      color: t.text.primary
    }, n),
    children: e
  });
}
function Link({
  children: e,
  href: n,
  style: t
}) {
  const {
    tokens: a,
    typography: r
  } = useHostTheme();
  return (0, import_jsx_runtime2.jsx)("a", {
    href: n,
    target: "_blank",
    rel: "noopener noreferrer",
    style: mergeStyle({
      color: a.text.link,
      fontFamily: r.fontFamily,
      textDecoration: "underline",
      textUnderlineOffset: "2px",
      textDecorationColor: `${a.text.link}80`
    }, t),
    children: e
  });
}
var defaultCardChrome = {
    size: "base",
    stickyHeader: !1,
    collapsible: !1,
    isOpen: !0,
    toggle: () => {}
  },
  CardChromeContext = (0, import_react3.createContext)(defaultCardChrome);
function CanvasChevron({
  expanded: e
}) {
  return (0, import_jsx_runtime2.jsx)("svg", {
    width: 12,
    height: 12,
    viewBox: "0 0 12 12",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": !0,
    style: {
      display: "block",
      flexShrink: 0,
      color: "inherit",
      transform: e ? void 0 : "rotate(-90deg)"
    },
    children: (0, import_jsx_runtime2.jsx)("path", {
      d: "M3 4.5 6 7.5 9 4.5",
      stroke: "currentColor",
      strokeWidth: 1.2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
function Card({
  children: e,
  variant: n = "default",
  size: t = "base",
  stickyHeader: a = !1,
  collapsible: r = !1,
  defaultOpen: s = !0,
  open: i,
  onOpenChange: o,
  style: l
}) {
  const {
      tokens: c,
      radius: u
    } = useHostTheme(),
    p = void 0 !== i,
    [d, m] = (0, import_react3.useState)(s),
    g = !r || (p ? i : d),
    h = (0, import_react3.useCallback)(() => {
      if (!r) return;
      const e = !g;
      p || m(e), o?.(e);
    }, [r, g, p, o]),
    b = {
      boxSizing: "border-box",
      background: c.bg.editor,
      overflow: "clip",
      ...("default" === n ? {
        border: `1px solid ${c.stroke.tertiary}`,
        borderRadius: `${u.lg}px`
      } : {
        border: "none",
        borderRadius: 0
      })
    };
  return (0, import_jsx_runtime2.jsx)(CardChromeContext.Provider, {
    value: {
      size: t,
      stickyHeader: a,
      collapsible: r,
      isOpen: g,
      toggle: h
    },
    children: (0, import_jsx_runtime2.jsx)("div", {
      style: mergeStyle(b, l),
      children: (0, import_jsx_runtime2.jsx)("div", {
        style: {
          boxSizing: "border-box",
          position: "relative"
        },
        children: e
      })
    })
  });
}
function compactTrailingPills(e) {
  if ((0, import_react3.isValidElement)(e) && e.type === Pill) {
    if ("sm" !== e.props.size) return (0, import_react3.cloneElement)(e, {
      size: "sm"
    });
  }
  return e;
}