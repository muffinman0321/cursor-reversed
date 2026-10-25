function installCanvasDesignPicker() {
  const e = readCanvasSourceAnchorsGlobal();
  if (void 0 === e || "undefined" == typeof window || "undefined" == typeof document) return;
  let n,
    t,
    a,
    r,
    s = !1;
  const i = () => {
      const {
        hover: e,
        pick: i
      } = (void 0 !== n && void 0 !== t || (n = createRing(), t = createRing(), document.body.append(n, t)), {
        hover: n,
        pick: t
      });
      placeRing(e, s ? a : void 0, "hover"), placeRing(i, r?.resolution.entries[r.depth]?.dom, "pick");
    },
    o = () => {
      const e = void 0 === r ? void 0 : selectionFrom(r.resolution, r.depth);
      postToParent({
        type: CANVAS_DESIGN_PICKED_MESSAGE_TYPE,
        selection: e ?? null
      }), i();
    },
    l = e => {
      const n = resolveCanvasSelection(e.target),
        t = n?.entries[0]?.dom;
      t !== a && (a = t, i());
    },
    c = e => {
      if (0 !== e.button) return;
      e.preventDefault(), e.stopPropagation();
      const n = resolveCanvasSelection(e.target);
      r = void 0 === n ? void 0 : {
        resolution: n,
        depth: 0
      }, o();
    },
    u = e => {
      "Escape" === e.key && void 0 !== r && (r = void 0, o());
    };
  window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    const n = parseCanvasDesignModeMessage(e.data);
    if (void 0 !== n) return void (e => {
      if (e !== s) {
        if (s = e, s) document.addEventListener("mousemove", l, !0), document.addEventListener("click", c, !0), document.addEventListener("keydown", u, !0), window.addEventListener("scroll", i, !0), window.addEventListener("resize", i), document.documentElement.style.cursor = "crosshair";else if (document.removeEventListener("mousemove", l, !0), document.removeEventListener("click", c, !0), document.removeEventListener("keydown", u, !0), window.removeEventListener("scroll", i, !0), window.removeEventListener("resize", i), document.documentElement.style.cursor = "", a = void 0, void 0 !== r) return r = void 0, void o();
        i();
      }
    })(n.enabled);
    if (isCanvasDesignClearMessage(e.data)) return void (void 0 !== r && (r = void 0, o()));
    const t = parseCanvasDesignSelectMessage(e.data);
    if (void 0 !== t && void 0 !== r) {
      const e = r.depth + t.depth;
      void 0 !== r.resolution.entries[e] && (r = {
        resolution: r.resolution,
        depth: e
      }, o());
    }
  }), postToParent({
    type: CANVAS_DESIGN_CAPABLE_MESSAGE_TYPE,
    sourceFile: e.sourceFile
  });
}
var CANVAS_PREVIEW_RESIZE_MESSAGE_TYPE = "cursor-canvas-preview-resize";
function getCanvasRuntimeGlobal() {
  return globalThis;
}
function getCursorCanvas() {
  return getCanvasRuntimeGlobal().__cursorCanvas;
}
function reportErrorToHost(e, n) {
  try {
    getCursorCanvas()?.reportError?.(e, n);
  } catch (e) {
    console.warn("[CursorCanvas] Failed to report error to host", {
      errorType: e instanceof Error ? e.name : typeof e
    });
  }
}
function isLightKind(e) {
  return "light" === e || "hc-light" === e;
}
function isCanvasPreviewMode() {
  if ("undefined" == typeof window || !window.location) return !1;
  try {
    return new URLSearchParams(window.location.search).has("preview");
  } catch {
    return !1;
  }
}
function applyBodyTheme(e, n) {
  const t = document.body.style;
  if (t.background = e.background, t.color = e.foreground, t.colorScheme = isLightKind(e.kind) ? "light" : "dark", t.fontFamily = e.fontFamily, t.fontSize = `${CANVAS_FRAME_BASE_FONT_SIZE_PX}px`, t.lineHeight = String(CANVAS_FRAME_BASE_LINE_HEIGHT), t.setProperty("--cursor-canvas-focus-ring-color", e.focusRing), n?.previewMode) t.padding = "0";else {
    const e = n?.narrowViewport ? CANVAS_BODY_PADDING_NARROW_PX : CANVAS_BODY_PADDING_VERTICAL_PX,
      a = n?.narrowViewport ? CANVAS_BODY_PADDING_NARROW_PX : CANVAS_BODY_PADDING_HORIZONTAL_PX;
    t.padding = "", t.paddingTop = `${e}px`, t.paddingBottom = `${e}px`, t.setProperty("padding-inline", `var(${CANVAS_FRAME_GUTTER_CSS_VAR}, ${a}px)`);
  }
  const a = isLightKind(e.kind) ? canvasShikiPaletteLight : canvasShikiPaletteDark;
  applyCanvasShikiVars(document.body, a, e.background);
}
function useCursorBodyTheme() {
  const e = useHostTheme();
  return import_react10.default.useMemo(() => ({
    kind: e.kind,
    background: e.tokens.bg.editor,
    foreground: e.tokens.text.primary,
    focusRing: e.tokens.stroke.focused,
    fontFamily: canvasSansFontStackForBrand(e.brand)
  }), [e]);
}
function CanvasShell({
  children: e,
  previewMode: n,
  useBodyTheme: t
}) {
  const a = t(),
    r = useNarrowViewport();
  return import_react10.default.useLayoutEffect(() => {
    applyBodyTheme(a, {
      previewMode: n,
      narrowViewport: r
    });
  }, [a, n, r]), e;
}
function narrowViewportQuery() {
  if ("undefined" != typeof window && "function" == typeof window.matchMedia) return window.matchMedia(CANVAS_NARROW_VIEWPORT_MEDIA_QUERY);
}
function subscribeToNarrowViewport(e) {
  const n = narrowViewportQuery();
  return n?.addEventListener("change", e), () => n?.removeEventListener("change", e);
}
function useNarrowViewport() {
  return import_react10.default.useSyncExternalStore(subscribeToNarrowViewport, () => narrowViewportQuery()?.matches ?? !1);
}
function applyPreviewLayoutOverrides(e) {
  e.style.pointerEvents = "none", e.style.minHeight = "0", e.style.setProperty(CANVAS_VIEWPORT_HEIGHT_CSS_VAR, "100vh"), document.body.style.padding = "0", document.body.style.minHeight = "0", document.documentElement.style.minHeight = "0";
  const n = document.createElement("style");
  n.textContent = "#root > *:first-child{padding-inline:0!important;padding-block-start:0!important}", document.head.appendChild(n);
}
var PREVIEW_CONTENT_BOTTOM_PADDING_PX = CANVAS_BODY_PADDING_VERTICAL_PX;
function measureNaturalContentHeight(e) {
  const n = e.getBoundingClientRect();
  let t = n.top;
  const a = e => {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) return;
    const n = e.getBoundingClientRect();
    if (n.height <= 0 || n.width <= 0) return;
    if (e.children.length > 0) {
      for (let n = 0; n < e.children.length; n++) {
        const t = e.children.item(n);
        t && a(t);
      }
      return;
    }
    const r = e.tagName,
      s = "IMG" === r || "SVG" === r || "CANVAS" === r || "VIDEO" === r || "INPUT" === r || "BUTTON" === r,
      i = (e.textContent ?? "").trim().length > 0;
    (s || i) && n.bottom > t && (t = n.bottom);
  };
  return a(e), Math.ceil(Math.max(0, t - n.top));
}
function measureNaturalContentWidth(e) {
  const n = e.firstElementChild;
  if (!(n instanceof HTMLElement)) return 0;
  const t = n.getBoundingClientRect();
  return Math.ceil(Math.max(0, t.width));
}
function installPreviewResizeReporter(e) {
  if ("undefined" == typeof ResizeObserver || "undefined" == typeof window || !window.parent) return;
  let n = -1,
    t = -1;
  const a = () => {
    const a = measureNaturalContentHeight(e);
    if (a <= 0) return;
    const r = measureNaturalContentWidth(e);
    ((e, a) => {
      if (!(e <= 0 || e === n && a === t)) {
        n = e, t = a;
        try {
          const n = {
            type: CANVAS_PREVIEW_RESIZE_MESSAGE_TYPE,
            height: e,
            width: a
          };
          window.parent.postMessage(n, "*");
        } catch {}
      }
    })(a + PREVIEW_CONTENT_BOTTOM_PADDING_PX, r);
  };
  new ResizeObserver(() => {
    a();
  }).observe(e);
}
function errorMessageOf(e) {
  return e instanceof Error ? e.message : String(e);
}
function renderBootstrapError(e, n = "module") {
  const t = document.getElementById("root") ?? document.body;
  t && (t.innerHTML = canvasErrorPanelHtml(e)), reportErrorToHost(e, n);
}
var HostRuntimeErrorBoundary = class extends import_react10.default.Component {
    constructor() {
      super(...arguments), this.state = {
        errorMessage: null
      };
    }
    static getDerivedStateFromError(e) {
      return {
        errorMessage: errorMessageOf(e)
      };
    }
    componentDidCatch(e, n) {
      console.error("[CursorCanvas] Runtime error", e, n), reportErrorToHost(errorMessageOf(e), "render");
    }
    render() {
      const {
        errorMessage: e
      } = this.state;
      return null === e ? this.props.children : this.props.silent ? null : import_react10.default.createElement("div", {
        dangerouslySetInnerHTML: {
          __html: canvasErrorPanelHtml(e)
        }
      });
    }
  },
  REACT_ELEMENT_TYPE_KEY = "$$typeof";
function describeInvalidCanvasDefaultExport(e) {
  const n = "Default export a component: `export default function Canvas() { ... }`.";
  if (void 0 === e) return `The canvas module has no default export. ${n}`;
  if ("function" == typeof e) {
    const t = Object.prototype.toString.call(e);
    return "[object AsyncFunction]" === t || "[object AsyncGeneratorFunction]" === t ? "The canvas default export is an async function. React components cannot be async; load data in an effect and keep the component synchronous." : "[object GeneratorFunction]" === t ? `The canvas default export is a generator function, not a React component. ${n}` : void 0;
  }
  if ("object" == typeof e && null !== e && REACT_ELEMENT_TYPE_KEY in e) return "props" in e ? "The canvas default export is a JSX element, not a component. Wrap it in a function: `export default function Canvas() { return ...; }`." : void 0;
  return `The canvas default export is ${null === e ? "null" : Array.isArray(e) ? "an array" : "a " + typeof e}, not a React component. ${n}`;
}
async function mountCanvas(e) {
  await mountCanvasWithKit(e, {
    globals: dist_exports,
    useBodyTheme: useCursorBodyTheme
  });
}
async function mountCanvasWithKit(e, n) {
  const t = isCanvasPreviewMode(),
    a = getCanvasRuntimeGlobal();
  a.React = import_react10.default, Object.assign(a, import_react10.default), Object.assign(a, n.globals), installSourceAnchorRuntime();
  const r = document.getElementById("root");
  if (r instanceof HTMLElement) {
    t && applyPreviewLayoutOverrides(r);
    try {
      const a = (await import(e)).default,
        s = describeInvalidCanvasDefaultExport(a);
      if (void 0 !== s) throw new Error(s);
      (0, import_client.createRoot)(r).render(import_react10.default.createElement(HostRuntimeErrorBoundary, {
        silent: t
      }, import_react10.default.createElement(CanvasShell, {
        previewMode: t,
        useBodyTheme: n.useBodyTheme
      }, import_react10.default.createElement(a)))), t ? installPreviewResizeReporter(r) : installCanvasDesignPicker();
    } catch (e) {
      if (t) return void console.warn("[CursorCanvas] Preview render failed", {
        message: e instanceof Error ? e.message : String(e)
      });
      renderBootstrapError(e instanceof Error ? e.message : String(e));
    }
  } else t || renderBootstrapError("Canvas root element was not found.", "frame");
}
export { CANVAS_PREVIEW_RESIZE_MESSAGE_TYPE, HostRuntimeErrorBoundary, applyBodyTheme, describeInvalidCanvasDefaultExport, isCanvasPreviewMode, measureNaturalContentHeight, measureNaturalContentWidth, mountCanvas, mountCanvasWithKit, renderBootstrapError };