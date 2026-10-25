var pSc,
  mSc,
  fSc,
  h__,
  p__,
  m__,
  gSc,
  yWC = L({
    "browser-tab-content.react.js"() {
      "use strict";

      E(), ice(), Rt(), nf(), Ve(), Ri(), _I(), h7(), sTe(), D$(), YKf(), F4(), iS(), gPv(), KI(), LJ(), Ss(), DF(), Xx(), F_(), X$(), Bm(), k1(), bYe(), pu(), HF(), $2t(), Yn(), S1(), Dp(), fme(), Cu(), xc(), dy(), qHv(), fu(), a3(), Sut(), I2t(), W5n(), DX(), ILs(), zrC(), UWv(), fYe(), z5n(), toC(), QZv(), cjC(), gg_(), u$C(), m$C(), y$C(), H$C(), CPv(), X$C(), nHC(), cHC(), zQv(), mHC(), IHC(), FHC(), UHC(), y9s(), Xg(), aLs(), qHC(), JHC(), l__(), $g_(), gWC(), pSc = 1920, mSc = 1080, fSc = 1, h__ = 220, p__ = 180, m__ = 460, gSc = {
        reloadButtonLoading: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-13vifvy",
          kt4wiu: "glass-tijo5x",
          krVfgx: "glass-1ey2m1c",
          kLqNvP: "glass-1o0tod",
          kY2c9j: "glass-1nxvy1v",
          kSiTet: "glass-g01cxk glass-1rc3ffk",
          kfzvcC: "glass-47corl glass-rebw9r",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-12s1jxh",
          kAMwcw: "glass-6ekqhr",
          $$css: !0
        },
        content: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        }
      };
    }
  });
function SWC(t) {
  const e = t.filePath !== void 0,
    n = e && t.largeFileGate !== void 0,
    i = e && t.error !== void 0,
    r = e && !n && t.imageDataUrl !== void 0,
    s = e && !n && t.videoDataUrl !== void 0,
    o = e && !n && t.audioDataUrl !== void 0,
    a = e && !n && !i && (t.pdfBytesGeneration !== void 0 || t.contentType === "pdf"),
    l = a && t.pdfBytesGeneration !== void 0,
    c = a && t.pdfBytesGeneration === void 0,
    u = e && t.svgShowPreview && !n && !i,
    d = r || s || o || u || l || c,
    h = e && t.showDelayedLoadingIndicator && !n,
    p = e && t.markdownShowPreview && !d && !n && !i,
    f = p && t.isPreviewHostUnavailable,
    g = p && !t.isPreviewHostUnavailable,
    _ = e && !n && !i && !d,
    b = _ && t.mermaidShowPreview,
    y = _ && t.texShowPreview === !0,
    S = (h || f || c) && !b && !g && !y && !u,
    k = e && !t.isPreviewHostUnavailable && t.csvShowTable && t.csvDelimiter !== void 0 && !d;
  return {
    showLargeFileGate: n,
    showFileError: i,
    showImagePreview: r,
    showVideoPreview: s,
    showAudioPreview: o,
    showPdfPreview: l,
    showLoadingPlaceholder: S,
    showMarkdownPreview: g,
    showMermaidPreview: b,
    showCsvTable: k,
    showSvgPreview: u,
    showTexPreview: y,
    showMonaco: e && !i && !n && !d && !S && !g && !b && !y && !k && !f && !c
  };
}
var kWC = L({
  "file-tab-editor-panel-presentation.js"() {
    "use strict";

    E();
  }
});
import { c as wWC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function f__(t) {
  const e = wWC(17),
    {
      filePath: n,
      editorSnapshot: i,
      isPreviewHostUnavailable: r,
      markdownOverlay: s,
      mermaidPreview: o,
      csvTable: a,
      svgPreview: l,
      texPreview: c
    } = t,
    u = nNs(!!n && i.isLoading, g__),
    d = l.preview.status !== "hidden",
    h = c.preview.status !== "hidden";
  let p;
  return e[0] !== a.delimiter || e[1] !== a.showTable || e[2] !== i.audioDataUrl || e[3] !== i.contentType || e[4] !== i.error || e[5] !== i.imageDataUrl || e[6] !== i.largeFileGate || e[7] !== i.pdfBytesGeneration || e[8] !== i.videoDataUrl || e[9] !== n || e[10] !== r || e[11] !== s.showPreview || e[12] !== o.showPreview || e[13] !== u || e[14] !== d || e[15] !== h ? (p = SWC({
    filePath: n,
    error: i.error,
    imageDataUrl: i.imageDataUrl,
    videoDataUrl: i.videoDataUrl,
    audioDataUrl: i.audioDataUrl,
    pdfBytesGeneration: i.pdfBytesGeneration,
    contentType: i.contentType,
    largeFileGate: i.largeFileGate,
    isPreviewHostUnavailable: r,
    showDelayedLoadingIndicator: u,
    markdownShowPreview: s.showPreview,
    mermaidShowPreview: o.showPreview,
    csvShowTable: a.showTable,
    csvDelimiter: a.delimiter,
    svgShowPreview: d,
    texShowPreview: h
  }), e[0] = a.delimiter, e[1] = a.showTable, e[2] = i.audioDataUrl, e[3] = i.contentType, e[4] = i.error, e[5] = i.imageDataUrl, e[6] = i.largeFileGate, e[7] = i.pdfBytesGeneration, e[8] = i.videoDataUrl, e[9] = n, e[10] = r, e[11] = s.showPreview, e[12] = o.showPreview, e[13] = u, e[14] = d, e[15] = h, e[16] = p) : p = e[16], p;
}
var g__,
  CWC = L({
    "use-file-tab-editor-panel-presentation.react.js"() {
      "use strict";

      E(), kWC(), vBi(), g__ = 800;
    }
  });
function TWC(t) {
  return b__[n2(t).toLowerCase()];
}
function EWC() {
  return {
    row: [],
    field: "",
    fieldStarted: !1,
    inQuotes: !1
  };
}
function v__(t) {
  t.row.push(t.field), t.field = "", t.fieldStarted = !1;
}
function IWC(t, e) {
  v__(t);
  let n = !1,
    i = t.row;
  return i.length > e && (n = !0, i = i.slice(0, e)), t.row = [], {
    cells: i,
    truncatedColumns: n
  };
}
function xWC(t, e, n, i) {
  return t.inQuotes ? e === '"' ? n === '"' ? (t.field += '"', "continue") : (t.inQuotes = !1, "continue") : (t.field += e, "continue") : e === '"' && !t.fieldStarted ? (t.inQuotes = !0, t.fieldStarted = !0, "continue") : e === i ? (v__(t), "continue") : e === "\r" || e === `
` ? "row" : (t.field += e, t.fieldStarted = !0, "continue");
}
function ___(t, e, n = w9s) {
  const i = EWC();
  let r = !1;
  for (let o = 0; o < t.length; o++) {
    const a = t[o];
    if (i.inQuotes && a === '"' && t[o + 1] === '"') {
      i.field += '"', o += 1;
      continue;
    }
    if (xWC(i, a, t[o + 1], e) === "row") break;
  }
  const s = IWC(i, n);
  return r = s.truncatedColumns, {
    cells: s.cells,
    truncatedColumns: r
  };
}
var w9s,
  C9s,
  rji,
  b__,
  vSc = L({
    "glass-csv-table.js"() {
      "use strict";

      E(), Rr(), w9s = 256, C9s = 28, rji = {
        TABLE: "table",
        RAW: "raw"
      }, b__ = {
        ".csv": ",",
        ".tsv": "	"
      };
    }
  });
import { c as AWC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as RWC } from "./react-runtime/react/esm-index-production.js";
function PWC(t) {
  const e = AWC(22),
    {
      filePath: n,
      editorType: i
    } = t,
    {
      workspace: r
    } = _f(),
    s = ji(r, iMi);
  let o;
  e: {
    if (!n) {
      o = void 0;
      break e;
    }
    try {
      let T;
      e[0] !== n ? (T = st.parse(n), e[0] = n, e[1] = T) : T = e[1], o = T;
    } catch {
      o = void 0;
    }
  }
  const a = o;
  let l;
  e[2] !== a ? (l = a ? TWC(a) : void 0, e[2] = a, e[3] = l) : l = e[3];
  const c = l,
    u = a !== void 0 && i === "code" && c !== void 0;
  let d;
  e[4] !== a ? (d = a?.toString(), e[4] = a, e[5] = d) : d = e[5];
  const h = d;
  let p;
  e[6] !== s || e[7] !== a || e[8] !== h ? (p = T => {
    const I = [s.onDidModeChange(A => {
      A.key === KD.CSV_TABLE && h && A.uri.toString() === h && T();
    }), s.onDidCsvTableDefaultModeChange(() => {
      a && s.getStoredMode(KD.CSV_TABLE, a) === void 0 && T();
    })];
    return () => {
      for (const A of I) A.dispose();
    };
  }, e[6] = s, e[7] = a, e[8] = h, e[9] = p) : p = e[9];
  const f = p;
  let g;
  e[10] !== s || e[11] !== a ? (g = () => a ? s.getMode(KD.CSV_TABLE, a, {
    defaultWhenUnset: rji.RAW
  }) ?? rji.RAW : rji.RAW, e[10] = s, e[11] = a, e[12] = g) : g = e[12];
  const b = RWC(f, g);
  let y;
  e[13] !== s || e[14] !== a ? (y = T => {
    a && s.setMode(KD.CSV_TABLE, a, T);
  }, e[13] = s, e[14] = a, e[15] = y) : y = e[15];
  const S = y,
    k = u && b === rji.TABLE;
  let w;
  return e[16] !== c || e[17] !== u || e[18] !== b || e[19] !== S || e[20] !== k ? (w = {
    showTable: k,
    showModeSwitcher: u,
    headerMode: b,
    delimiter: c,
    onHeaderModeChange: S
  }, e[16] = c, e[17] = u, e[18] = b, e[19] = S, e[20] = k, e[21] = w) : w = e[21], w;
}
var MWC = L({
  "use-glass-csv-table.react.js"() {
    "use strict";

    E(), Sn(), rMi(), Xg(), vSc(), Yn();
  }
});
import { c as DWC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NWC, useState as LWC, useSyncExternalStore as y__ } from "./react-runtime/react/esm-index-production.js";
function OWC(t) {
  const e = DWC(32),
    {
      editorHandle: n,
      filePath: i,
      editorType: r,
      isActiveTab: s,
      isPreviewHostUnavailable: o
    } = t,
    a = n.markdownWysiwygSurface;
  let l;
  e[0] !== a ? (l = H => {
    const W = a.subscribeMarkdownUi(H);
    return () => W.dispose();
  }, e[0] = a, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== a ? (u = () => a.getMarkdownUiSnapshot(), e[2] = a, e[3] = u) : u = e[3];
  const h = y__(c, u);
  let p;
  e[4] !== a ? (p = H => {
    const W = a.subscribeRichTextEditor(H);
    return () => W.dispose();
  }, e[4] = a, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== a ? (g = () => a.getRichTextEditor(), e[6] = a, e[7] = g) : g = e[7];
  const b = y__(f, g);
  let y;
  e[8] !== r || e[9] !== i || e[10] !== a ? (y = a.computeUiSnapshotFor(i, r), e[8] = r, e[9] = i, e[10] = a, e[11] = y) : y = e[11];
  const S = y,
    w = h.filePath === i && h.editorType === r && S.showModeSwitcher && h.showModeSwitcher ? h : S,
    [T, I] = LWC(null);
  let A;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (A = H => {
    I(H);
  }, e[12] = A) : A = e[12];
  const P = A,
    M = W3n();
  let N, O;
  e[13] !== r || e[14] !== i || e[15] !== T || e[16] !== s || e[17] !== o || e[18] !== M || e[19] !== a || e[20] !== w.showPreview ? (N = () => (a.syncRendererLayout({
    filePath: i,
    editorType: r,
    isActiveTab: s,
    hostElement: o ? null : T,
    rootWorkspaceServices: M,
    showPreview: w.showPreview
  }), () => {
    a.reactEffectCleanup();
  }), O = [a, i, r, s, o, T, M, w.showPreview], e[13] = r, e[14] = i, e[15] = T, e[16] = s, e[17] = o, e[18] = M, e[19] = a, e[20] = w.showPreview, e[21] = N, e[22] = O) : (N = e[21], O = e[22]), NWC(N, O);
  let U;
  e[23] !== a ? (U = H => {
    a.setHeaderMode(H);
  }, e[23] = a, e[24] = U) : U = e[24];
  const j = U;
  let $;
  return e[25] !== b || e[26] !== T || e[27] !== j || e[28] !== w.headerMode || e[29] !== w.showModeSwitcher || e[30] !== w.showPreview ? ($ = {
    showPreview: w.showPreview,
    hostElement: T,
    hostRef: P,
    showModeSwitcher: w.showModeSwitcher,
    headerMode: w.headerMode,
    onHeaderModeChange: j,
    editor: b
  }, e[25] = b, e[26] = T, e[27] = j, e[28] = w.headerMode, e[29] = w.showModeSwitcher, e[30] = w.showPreview, e[31] = $) : $ = e[31], $;
}
var FWC = L({
  "use-glass-markdown-overlay.react.js"() {
    "use strict";

    E(), r6();
  }
});
import { c as BWC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as UWC } from "./react-runtime/react/esm-index-production.js";
function _Sc(t, e) {
  const n = BWC(6);
  let i;
  n[0] !== t || n[1] !== e ? (i = a => {
    if (!e) return jWC;
    const l = new Pt(),
      c = l.add(new ei()),
      u = () => {
        c.value = t.getTextModel()?.onDidChangeContent(a);
      };
    return u(), l.add({
      dispose: t.subscribe("snapshotChanged", () => {
        u(), a();
      })
    }), () => l.dispose();
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== t || n[4] !== e ? (s = () => e ? t.getTextModel()?.getValue() : void 0, n[3] = t, n[4] = e, n[5] = s) : s = n[5], UWC(r, s);
}
function jWC() {}
var bSc = L({
  "use-glass-text-model-value.react.js"() {
    "use strict";

    E(), Ve();
  }
});
import { c as $WC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as HWC } from "./react-runtime/react/esm-index-production.js";
function WWC(t) {
  const e = $WC(26),
    {
      editorHandle: n,
      filePath: i,
      editorType: r,
      editorSnapshot: s
    } = t,
    {
      workspace: o
    } = _f(),
    a = ji(o, iMi);
  let l;
  e: {
    if (!i) {
      l = void 0;
      break e;
    }
    try {
      let H;
      e[0] !== i ? (H = st.parse(i), e[0] = i, e[1] = H) : H = e[1], l = H;
    } catch {
      l = void 0;
    }
  }
  const c = l;
  let u;
  e[2] !== r || e[3] !== c ? (u = c !== void 0 && r === "code" && rXt(c), e[2] = r, e[3] = c, e[4] = u) : u = e[4];
  const h = u;
  let p;
  e[5] !== c ? (p = c?.toString(), e[5] = c, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== a || e[8] !== f ? (g = H => {
    const W = a.onDidModeChange(z => {
      z.key === KD.MARKDOWN_EDITOR && f && z.uri.toString() === f && H();
    });
    return () => W.dispose();
  }, e[7] = a, e[8] = f, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== a || e[11] !== c ? (b = () => c ? a.getMode(KD.MARKDOWN_EDITOR, c, {
    defaultWhenUnset: D2.RICH
  }) ?? D2.RICH : D2.RICH, e[10] = a, e[11] = c, e[12] = b) : b = e[12];
  const S = HWC(_, b),
    k = s.currentFilePath === i && !s.isLoading,
    w = k && (s.error !== void 0 || s.largeFileGate !== void 0 || s.contentType !== "text"),
    T = h && !w,
    I = T && S === D2.RICH,
    A = I && k && s.contentType === "text",
    P = _Sc(n, A);
  let M;
  e[13] !== a || e[14] !== c ? (M = H => {
    c && a.setMode(KD.MARKDOWN_EDITOR, c, H === "rich" ? D2.RICH : D2.RAW);
  }, e[13] = a, e[14] = c, e[15] = M) : M = e[15];
  const N = M;
  let O;
  e: {
    if (!I) {
      let W;
      e[16] === Symbol.for("react.memo_cache_sentinel") ? (W = {
        status: "hidden"
      }, e[16] = W) : W = e[16], O = W;
      break e;
    }
    if (P === void 0) {
      let W;
      e[17] === Symbol.for("react.memo_cache_sentinel") ? (W = {
        status: "loading"
      }, e[17] = W) : W = e[17], O = W;
      break e;
    }
    let H;
    e[18] !== P ? (H = {
      status: "ready",
      content: P
    }, e[18] = P, e[19] = H) : H = e[19], O = H;
  }
  const U = O,
    j = S === D2.RICH ? "rich" : "raw";
  let $;
  return e[20] !== N || e[21] !== U || e[22] !== T || e[23] !== I || e[24] !== j ? ($ = {
    showPreview: I,
    showModeSwitcher: T,
    headerMode: j,
    preview: U,
    onHeaderModeChange: N
  }, e[20] = N, e[21] = U, e[22] = T, e[23] = I, e[24] = j, e[25] = $) : $ = e[25], $;
}
var GWC = L({
  "use-glass-mermaid-preview.react.js"() {
    "use strict";

    E(), Sn(), rMi(), sXt(), Qlt(), Xg(), bSc(), Yn();
  }
});
function qWC(t) {
  return t === "source" ? "source" : "preview";
}
function zWC(t) {
  if (!t) return !1;
  try {
    return n2(st.parse(t)).toLowerCase() === ".svg";
  } catch {
    return !1;
  }
}
var VWC = L({
    "glass-svg-preview-eligibility.js"() {
      "use strict";

      E(), Rr(), Sn();
    }
  }),
  S__ = {};
fa(S__, {
  sanitizeSvgMarkupForLocalPreview: () => k__,
  svgSourceToPreviewDataUrl: () => KWC
});
function k__(t) {
  if (!(typeof document > "u" || typeof ioe.sanitize != "function")) return ioe.sanitize(t, {
    USE_PROFILES: {
      svg: !0,
      svgFilters: !0
    },
    ADD_TAGS: ["use"],
    FORBID_TAGS: ["script", "foreignObject"]
  });
}
function KWC(t) {
  const e = k__(t)?.trim();
  if (!(!e || !/<svg[\s>]/i.test(e))) return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
}
var YWC = L({
  "glass-svg-preview-utils.js"() {
    "use strict";

    E(), Iyt();
  }
});
import { useEffect as XWC, useMemo as w__, useState as QWC } from "./react-runtime/react/esm-index-production.js";
function ZWC({
  editorHandle: t,
  filePath: e,
  editorType: n,
  editorSnapshot: i
}) {
  const [r, s] = bN({
      key: Uh.SVG_VIEW_MODE,
      defaultValue: "preview",
      decode: qWC
    }),
    o = e !== void 0 && n === "code" && zWC(e),
    a = i.currentFilePath === e && !i.isLoading,
    l = a && (i.error !== void 0 || i.largeFileGate !== void 0 || i.contentType !== "text"),
    c = o && !l,
    u = c && r === "preview",
    d = u && a && i.contentType === "text",
    h = _Sc(t, d),
    [p, f] = QWC(() => C__);
  XWC(() => {
    if (!d || p !== void 0) return;
    let _ = !1;
    return Promise.resolve().then(() => (YWC(), S__)).then(({
      svgSourceToPreviewDataUrl: b
    }) => {
      C__ = b, _ || f(() => b);
    }).catch(() => {
      _ || f(() => () => {});
    }), () => {
      _ = !0;
    };
  }, [d, p]);
  const g = w__(() => {
    if (!u) return {
      status: "hidden"
    };
    if (h === void 0 || p === void 0) return {
      status: "loading"
    };
    const _ = p(h);
    return _ !== void 0 ? {
      status: "ready",
      dataUrl: _
    } : {
      status: "unavailable"
    };
  }, [u, h, p]);
  return w__(() => ({
    showModeSwitcher: c,
    preview: g,
    mode: r,
    onModeChange: s
  }), [c, g, r, s]);
}
var C__,
  JWC = L({
    "use-glass-svg-preview.react.js"() {
      "use strict";

      E(), VWC(), F_(), HF(), bSc();
    }
  });
function eGC(t) {
  return t === "source" ? "source" : "preview";
}
function T__(t) {
  if (!t) return !1;
  try {
    return E__.has(n2(st.parse(t)).toLowerCase());
  } catch {
    return !1;
  }
}
var E__,
  I__ = L({
    "glass-tex-preview-eligibility.js"() {
      "use strict";

      E(), Rr(), Sn(), E__ = new Set([".tex", ".latex", ".ltx"]);
    }
  });
function tGC({
  forceExternal: t,
  isHandledByGlass: e,
  isTrusted: n
}) {
  return !n && (t || !e);
}
async function ySc({
  dialogService: t,
  forceExternal: e,
  href: n,
  isHandledByGlass: i,
  isTrusted: r,
  openerService: s,
  uri: o
}) {
  if (tGC({
    forceExternal: e,
    isHandledByGlass: i,
    isTrusted: r
  })) {
    const {
      confirmed: a
    } = await t.confirm({
      type: "warning",
      message: "Open external link?",
      detail: `This link points to:

${n}

It's outside Cursor's trusted set. Only continue if you trust the source.`,
      primaryButton: "Open Link"
    });
    if (!a) return !1;
  }
  return s.open(o, {
    ...(e ? {
      openExternal: !0
    } : {}),
    fromUserGesture: !0,
    suppressLocalhostAutoOpenToast: !0
  });
}
var SSc = L({
    "glass-markdown-link.js"() {
      "use strict";

      E();
    }
  }),
  x__ = {};
fa(x__, {
  isGlassTexPreviewLinkTrusted: () => A__,
  openGlassTexPreviewLink: () => R__,
  texSourceToPreviewMarkdown: () => iGC
});
function A__(t) {
  return t.scheme === Mt.data;
}
function nGC(t, e) {
  try {
    return st.parse(t, !0);
  } catch {
    if (!e) return;
    try {
      const n = st.parse(e).toString(!0);
      return st.parse(new URL(t, n).toString(), !0);
    } catch {
      return;
    }
  }
}
async function R__({
  dialogService: t,
  forceExternal: e,
  href: n,
  openerService: i,
  sourceFilePath: r
}) {
  const s = n.trim();
  if (!s) return !0;
  const o = nGC(s, r);
  return o?.scheme && (await ySc({
    dialogService: t,
    forceExternal: e,
    href: s,
    isHandledByGlass: !1,
    isTrusted: A__(o),
    openerService: i,
    uri: o
  })), !0;
}
function iGC(t) {
  const e = rGC(t);
  if (!e.hasDocumentEnv) return gK(wSc(t)).trim();
  const n = sGC(e.preamble),
    i = gK(wSc(e.body));
  return [n, i].map(r => r.trim()).filter(r => r.length > 0).join(`

`);
}
function rGC(t) {
  let e = 0;
  for (; e < t.length;) {
    const n = xSc(t, e);
    if (n !== void 0) {
      e = n;
      continue;
    }
    if (c9n(t, e, "begin")) {
      const i = T9s(t, e);
      if (i?.name === "document") {
        const r = ESc(t, i.contentStart, "document");
        return {
          hasDocumentEnv: !0,
          preamble: t.slice(0, e),
          body: t.slice(i.contentStart, r?.innerEnd ?? t.length)
        };
      }
    }
    e += 1;
  }
  return {
    hasDocumentEnv: !1,
    preamble: "",
    body: t
  };
}
function sGC(t) {
  const e = wSc(t),
    n = kSc(e, "title"),
    i = kSc(e, "author")?.replace(/\s*\\and\s*/g, ", "),
    r = kSc(e, "date"),
    s = [];
  if (n) {
    const c = gK(n).trim();
    c.length > 0 && s.push(`# ${c}`);
  }
  const o = i ? gK(i).trim() : "",
    a = r ? gK(r).trim() : "",
    l = [o, a].filter(c => c.length > 0).join(" \xB7 ");
  return l.length > 0 && s.push(`*${l}*`), s.join(`

`);
}
function kSc(t, e) {
  let n = 0;
  for (; n < t.length;) {
    if (c9n(t, n, e)) return TSc(t, n + 1 + e.length).brace;
    n += 1;
  }
}
function wSc(t) {
  let e = "",
    n = 0;
  for (; n < t.length;) {
    const i = xSc(t, n);
    if (i !== void 0) {
      n = i;
      continue;
    }
    const r = T9s(t, n);
    if (r && RSc.has(r.name)) {
      const o = ESc(t, r.contentStart, r.name)?.afterEnd ?? t.length;
      e += t.slice(n, o), n = o;
      continue;
    }
    e += t[n], n += 1;
  }
  return e;
}
function gK(t) {
  let e = 0,
    n = "";
  for (; e < t.length;) {
    const i = oGC(t, e);
    if (i) {
      n += i.markdown, e = i.end;
      continue;
    }
    const r = lGC(t, e);
    if (r) {
      n += r.markdown, e = r.end;
      continue;
    }
    const s = dGC(t, e);
    if (s) {
      n += s.markdown, e = s.end;
      continue;
    }
    if (t.startsWith("---", e)) {
      n += "\u2014", e += 3;
      continue;
    }
    if (t.startsWith("--", e)) {
      n += "\u2013", e += 2;
      continue;
    }
    if (t.startsWith("``", e) || t.startsWith("''", e)) {
      n += '"', e += 2;
      continue;
    }
    if (t[e] === "~") {
      n += " ", e += 1;
      continue;
    }
    n += t[e], e += 1;
  }
  return n.replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`);
}
function oGC(t, e) {
  return CSc(t, e, "$$", "$$", ISc) ?? CSc(t, e, "\\[", "\\]", ISc) ?? CSc(t, e, "\\(", "\\)", n => `\\(${E9s(n)}\\)`) ?? aGC(t, e);
}
function CSc(t, e, n, i, r) {
  if (!t.startsWith(n, e)) return;
  const s = t.indexOf(i, e + n.length);
  if (s !== -1) return {
    markdown: r(t.slice(e + n.length, s)),
    end: s + i.length
  };
}
function aGC(t, e) {
  if (!(t[e] === "$" && t[e + 1] !== "$" && !ASc(t, e))) return;
  const i = mGC(t, e + 1);
  if (i !== void 0) return {
    markdown: `\\(${E9s(t.slice(e + 1, i))}\\)`,
    end: i + 1
  };
}
function lGC(t, e) {
  const n = T9s(t, e);
  if (!n) return;
  const i = ESc(t, n.contentStart, n.name);
  return {
    markdown: cGC(n.name, n.note, t.slice(n.contentStart, i?.innerEnd ?? t.length)),
    end: i?.afterEnd ?? t.length
  };
}
function cGC(t, e, n) {
  if (M__.has(t)) {
    const i = E9s(n).trim();
    return t === "equation" || t === "equation*" || t === "displaymath" ? ISc(i) : `

$$
\\begin{${t}}
${i}
\\end{${t}}
$$

`;
  }
  if (t === "itemize") return P__(n, !1);
  if (t === "enumerate") return P__(n, !0);
  if (t === "abstract" || t === "quote" || t === "quotation") {
    const i = gK(n).trim();
    return i.length === 0 ? "" : `

${C0(i).map(r => `> ${r}`).join(`
`)}

`;
  }
  if (D__.has(t)) {
    const i = t.charAt(0).toUpperCase() + t.slice(1),
      r = e ? ` (${gK(e).trim()})` : "",
      s = gK(n).trim();
    return `

**${i}${r}.** ${s}

`;
  }
  return RSc.has(t) ? `

\`\`\`
${n.replace(/^\n/, "").replace(/\n$/, "")}
\`\`\`

` : gK(n);
}
function P__(t, e) {
  const n = uGC(t);
  return n.length === 0 ? gK(t) : `

${n.map((r, s) => {
    const o = gK(r).trim().replace(/\n/g, `
  `);
    return e ? `${s + 1}. ${o}` : `- ${o}`;
  }).join(`
`)}

`;
}
function uGC(t) {
  const e = [];
  let n = 0,
    i;
  for (; n < t.length;) {
    if (c9n(t, n, "item")) {
      i !== void 0 && e.push(i);
      const r = n + 1 + 4,
        s = pht(t, h3e(t, r), "[", "]");
      i = "", n = s?.end ?? r;
      continue;
    }
    i !== void 0 && (i += t[n]), n += 1;
  }
  return i !== void 0 && e.push(i), e;
}
function dGC(t, e) {
  const n = pGC(t, e);
  if (!n || n.name === "begin" || n.name === "end") return;
  if (n.name === "\\") return {
    markdown: `
`,
    end: pht(t, h3e(t, n.end), "[", "]")?.end ?? n.end
  };
  if (n.name === "," || n.name === " " || n.name === "quad") return {
    markdown: " ",
    end: n.end
  };
  if (n.name === "qquad") return {
    markdown: "  ",
    end: n.end
  };
  if (n.name === "par" || n.name === "newline") return {
    markdown: `

`,
    end: n.end
  };
  if (L__.has(n.name)) return {
    markdown: "",
    end: h3e(t, n.end)
  };
  if (N__.has(n.name)) return {
    markdown: n.name,
    end: n.end
  };
  if (O__.has(n.name)) return {
    markdown: "",
    end: hGC(t, n.end)
  };
  const i = TSc(t, n.end),
    r = F__[n.name];
  if (r !== void 0) return rXe(i, o => `${r} ${gK(o).trim()}

`);
  const s = B__[n.name];
  if (s !== void 0) return rXe(i, o => `${s}${gK(o).trim()}${s}`);
  switch (n.name) {
    case "title":
      return rXe(i, o => `# ${gK(o).trim()}

`);
    case "author":
    case "date":
      return rXe(i, o => `*${gK(o).trim()}*

`);
    case "paragraph":
    case "subparagraph":
      return rXe(i, o => `**${gK(o).trim()}**

`);
    case "texttt":
      return rXe(i, o => `\`${gK(o).trim().replace(/\s+/g, " ")}\``);
    case "href":
      {
        const o = TSc(t, i.end),
          a = i.brace;
        if (!a) return {
          markdown: "",
          end: o.end
        };
        const l = o.brace ?? a;
        return {
          markdown: `[${gK(l).trim()}](${a.trim()})`,
          end: o.end
        };
      }
    case "url":
      return rXe(i, o => o.trim());
    case "cite":
      return rXe(i, o => `[${o.trim()}]`);
    case "ref":
    case "eqref":
      return rXe(i, o => `(${o.trim()})`);
    case "footnote":
    case "caption":
      return rXe(i, o => `*${gK(o).trim()}*`);
    default:
      return i.brace !== void 0 ? {
        markdown: gK(i.brace),
        end: i.end
      } : {
        markdown: "",
        end: h3e(t, n.end)
      };
  }
}
function rXe(t, e) {
  return t.brace ? {
    markdown: e(t.brace),
    end: t.end
  } : {
    markdown: "",
    end: t.end
  };
}
function TSc(t, e) {
  let n = h3e(t, e);
  for (;;) {
    const r = pht(t, n, "[", "]");
    if (!r) break;
    n = h3e(t, r.end);
  }
  const i = pht(t, n, "{", "}");
  return i ? {
    brace: i.content,
    end: i.end
  } : {
    brace: void 0,
    end: n
  };
}
function hGC(t, e) {
  let n = h3e(t, e);
  for (;;) {
    const i = pht(t, n, "[", "]");
    if (i) {
      n = h3e(t, i.end);
      continue;
    }
    const r = pht(t, n, "{", "}");
    if (r) {
      n = h3e(t, r.end);
      continue;
    }
    break;
  }
  return n;
}
function pGC(t, e) {
  if (t[e] !== "\\") return;
  const n = t[e + 1];
  if (n !== void 0) {
    if (/[a-zA-Z]/.test(n)) {
      let i = e + 2;
      for (; i < t.length && /[a-zA-Z]/.test(t[i] ?? "");) i += 1;
      return t[i] === "*" && (i += 1), {
        name: t.slice(e + 1, i).replace(/\*$/, ""),
        end: i
      };
    }
    return {
      name: n,
      end: e + 2
    };
  }
}
function c9n(t, e, n) {
  if (t[e] !== "\\" || t.slice(e + 1, e + 1 + n.length) !== n) return !1;
  const i = t[e + 1 + n.length];
  return i === void 0 || !/[a-zA-Z]/.test(i);
}
function T9s(t, e) {
  if (!c9n(t, e, "begin")) return;
  const n = pht(t, h3e(t, e + 6), "{", "}");
  if (!n) return;
  const i = h3e(t, n.end),
    r = pht(t, i, "[", "]");
  return {
    name: n.content.trim(),
    note: r?.content,
    contentStart: r?.end ?? i
  };
}
function ESc(t, e, n) {
  let i = 1,
    r = e;
  for (; r < t.length;) {
    const s = xSc(t, r);
    if (s !== void 0) {
      r = s;
      continue;
    }
    if (c9n(t, r, "begin")) {
      const o = T9s(t, r);
      if (o?.name === n) {
        i += 1, r = o.contentStart;
        continue;
      }
    }
    if (c9n(t, r, "end")) {
      const o = pht(t, h3e(t, r + 4), "{", "}");
      if (o?.content.trim() === n) {
        if (i -= 1, i === 0) return {
          innerEnd: r,
          afterEnd: o.end
        };
        r = o.end;
        continue;
      }
    }
    r += 1;
  }
}
function pht(t, e, n, i) {
  if (t[e] !== n) return;
  let r = 0;
  for (let s = e; s < t.length; s += 1) {
    if (t[s] === "\\" && s + 1 < t.length) {
      s += 1;
      continue;
    }
    if (t[s] === n) r += 1;else if (t[s] === i && (r -= 1, r === 0)) return {
      content: t.slice(e + 1, s),
      end: s + 1
    };
  }
}
function mGC(t, e) {
  let n = e;
  for (; n < t.length;) {
    if (t[n] === "$" && !ASc(t, n) && t[n + 1] !== "$") return n;
    n += 1;
  }
}
function ISc(t) {
  const e = E9s(t).trim();
  return e.length === 0 ? "" : `

\\[
${e}
\\]

`;
}
function E9s(t) {
  return t.replace(/\\label\s*\{[^{}]*\}/g, "").replace(/\\nonumber\b/g, "");
}
function h3e(t, e) {
  let n = e;
  for (; n < t.length && /[ \t]/.test(t[n] ?? "");) n += 1;
  return n;
}
function xSc(t, e) {
  if (t[e] !== "%" || ASc(t, e)) return;
  let n = e + 1;
  for (; n < t.length && t[n] !== `
`;) n += 1;
  return n;
}
function ASc(t, e) {
  let n = 0,
    i = e - 1;
  for (; i >= 0 && t[i] === "\\";) n += 1, i -= 1;
  return n % 2 === 1;
}
var M__,
  D__,
  RSc,
  N__,
  L__,
  O__,
  F__,
  B__,
  U__ = L({
    "glass-tex-preview.js"() {
      "use strict";

      E(), Yi(), Da(), Sn(), SSc(), M__ = new Set(["equation", "equation*", "displaymath", "align", "align*", "aligned", "gather", "gather*", "multline", "multline*", "eqnarray", "eqnarray*"]), D__ = new Set(["theorem", "lemma", "proof", "definition", "proposition", "corollary", "remark", "example"]), RSc = new Set(["verbatim", "lstlisting"]), N__ = new Set(["%", "$", "_", "&", "{", "}"]), L__ = new Set(["maketitle", "tableofcontents", "noindent", "centering", "raggedright", "raggedleft", "flushleft", "flushright", "newpage", "clearpage", "pagebreak", "linebreak", "hline", "today", "and"]), O__ = new Set(["documentclass", "usepackage", "RequirePackage", "newcommand", "renewcommand", "providecommand", "newenvironment", "renewenvironment", "label", "hspace", "vspace", "vskip", "includegraphics", "input", "include", "bibliography", "bibliographystyle"]), F__ = {
        section: "##",
        subsection: "###",
        subsubsection: "####"
      }, B__ = {
        textbf: "**",
        underline: "**",
        textit: "*",
        emph: "*",
        textsl: "*"
      };
    }
  });
import { useEffect as fGC, useMemo as j__, useState as gGC } from "./react-runtime/react/esm-index-production.js";
function vGC({
  editorHandle: t,
  filePath: e,
  editorType: n,
  editorSnapshot: i
}) {
  const [r, s] = bN({
      key: Uh.TEX_VIEW_MODE,
      defaultValue: "preview",
      decode: eGC
    }),
    o = e !== void 0 && n === "code" && T__(e),
    a = i.currentFilePath === e && !i.isLoading,
    l = a && (i.error !== void 0 || i.largeFileGate !== void 0 || i.contentType !== "text"),
    c = o && !l,
    u = c && r === "preview",
    d = u && a && i.contentType === "text",
    h = _Sc(t, d),
    [p, f] = gGC(() => $__);
  fGC(() => {
    if (!d || p !== void 0) return;
    let _ = !1;
    return Promise.resolve().then(() => (U__(), x__)).then(({
      texSourceToPreviewMarkdown: b
    }) => {
      $__ = b, _ || f(() => b);
    }).catch(() => {
      _ || f(() => () => {});
    }), () => {
      _ = !0;
    };
  }, [d, p]);
  const g = j__(() => {
    if (!u) return {
      status: "hidden"
    };
    if (h === void 0 || p === void 0) return {
      status: "loading"
    };
    const _ = p(h);
    return _ !== void 0 ? {
      status: "ready",
      markdown: _
    } : {
      status: "unavailable"
    };
  }, [u, h, p]);
  return j__(() => ({
    showModeSwitcher: c,
    preview: g,
    mode: r,
    onModeChange: s
  }), [c, g, r, s]);
}
var $__,
  _GC = L({
    "use-glass-tex-preview.react.js"() {
      "use strict";

      E(), I__(), F_(), HF(), bSc();
    }
  }),
  I9s,
  H__,
  W__,
  G__,
  q__ = L({
    "glass-code-font-weights.js"() {
      "use strict";

      E(), I9s = "400", H__ = "500", W__ = "600", G__ = {
        "--cursor-font-weight-normal-code": I9s,
        "--cursor-font-weight-medium-code": H__,
        "--cursor-font-weight-semibold-code": W__
      };
    }
  });
async function bGC({
  files: t,
  uri: e,
  logService: n,
  token: i,
  timeoutMs: r = z__
}) {
  if (e.scheme === Mt.untitled) return;
  const s = t.get(e);
  if (!s || !s.isResolved() || s.isDisposed()) return;
  const o = new Al(i);
  try {
    await Xd(t.runSaveParticipants(s, {
      reason: 1
    }, dRe.None, o.token), r, () => {
      n.warn(`[Glass] Save participants exceeded ${r}ms; cancelling and saving without them`, e.toString()), o.cancel();
    });
  } catch (a) {
    Ra(a) ? n.trace("[Glass] Save participants were cancelled; saving without them", e.toString()) : n.warn("[Glass] Save participants failed; saving without them", e.toString(), a);
  } finally {
    o.dispose();
  }
}
var z__,
  yGC = L({
    "glass-editor-save-participants.js"() {
      "use strict";

      E(), Xn(), fo(), bi(), Yi(), sb(), z__ = 5e3;
    }
  });
function SGC(t) {
  const e = t.getDynamicConfigParam(V__, "code_gate_bytes", {
    disableExposureLog: !0
  });
  return typeof e != "number" || !Number.isFinite(e) ? K__ : Math.min(X__, Math.max(Y__, Math.round(e)));
}
var V__,
  K__,
  Y__,
  X__,
  kGC = L({
    "glass-large-file-gate-config.js"() {
      "use strict";

      E(), wOs(), V__ = "glass_large_file_gate_config", K__ = wdc, Y__ = Cdc, X__ = Z2t;
    }
  });
function wGC(t) {
  if (!t) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  const n = Q__.safeParse(e);
  return n.success ? n.data : void 0;
}
var Q__,
  CGC = L({
    "glass-markdown-preview-view-state.js"() {
      "use strict";

      E(), Ng(), Q__ = Ge.object({
        scrollTop: Ge.number(),
        scrollLeft: Ge.number(),
        cursor: Ge.object({
          from: Ge.number(),
          to: Ge.number()
        }).optional(),
        anchor: Ge.object({
          blockIndex: Ge.number(),
          offsetPx: Ge.number()
        }).optional()
      });
    }
  });
function TGC(t) {
  const e = uX(t);
  return e ? {
    icon: {
      name: e.kind === "cloud" && e.view === "changes" ? "plus-minus" : e.kind === "cloud" && e.view === "desktop" ? "device-desktop" : "agent"
    }
  } : void 0;
}
var x9s,
  EGC = L({
    "markdown-pr-rich-link-presentation.js"() {
      "use strict";

      E(), Ve(), R2(), nS(), dTe(), zo(), wKe(), kAs(), x9s = class extends at {
        constructor(t) {
          super(), this._lifecycleStore = t, this._storeSubscriptions = this._register(new ua()), this._listenersByPrKey = new Map(), this._register(this._lifecycleStore.onDidChangeLifecycle(e => {
            const n = this._listenersByPrKey.get(e);
            if (n) for (const i of [...n]) i();
          }));
        }
        resolve(t) {
          const e = TGC(t);
          if (e) return e;
          const n = mKl.resolve(t),
            i = lI(t);
          if (!i) return n;
          const r = eZt(this._lifecycleStore.getLifecycle(i.canonicalUrl));
          return r ? {
            icon: {
              name: r.name,
              color: r.color
            },
            statusLabel: r.label
          } : n;
        }
        subscribe(t, e) {
          const n = lI(t);
          if (this._store.isDisposed || !n) return () => {};
          const i = ap(n.canonicalUrl);
          let r = this._listenersByPrKey.get(i);
          return r || (r = new Set(), this._listenersByPrKey.set(i, r), this._storeSubscriptions.set(i, this._lifecycleStore.subscribe(n.canonicalUrl))), r.add(e), () => {
            const s = this._listenersByPrKey.get(i);
            s?.delete(e), s?.size === 0 && (this._listenersByPrKey.delete(i), this._storeSubscriptions.deleteAndDispose(i));
          };
        }
      }, x9s = Ae([F(0, xle)], x9s);
    }
  });
async function IGC(t, e) {
  await t.revert(0, {
    force: !0
  }), await e?.();
}