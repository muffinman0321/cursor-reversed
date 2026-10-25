var fBs,
  gBs,
  $1_,
  vBs,
  r0c,
  H1_ = L({
    "files-app-shell.react.js"() {
      "use strict";

      E(), gEe(), EL(), JG(), Rt(), NKC(), Yi(), aF(), Sn(), lf(), vv(), Sd(), Ss(), F_(), VPs(), b1_(), k1(), pu(), HF(), $2t(), Yn(), BKC(), dEe(), fme(), unn(), xc(), s3i(), a3(), k1_(), $xt(), W4i(), mm(), fK(), fYe(), Xg(), Tdt(), eYC(), a1_(), db_(), t1_(), PYC(), D1_(), T1_(), O1_(), fBs = new WeakMap(), gBs = new Set(), $1_ = {
        isReplaceExpanded: void 0,
        onPreserveCaseChange: void 0,
        onReplace: void 0,
        onReplaceExpandedChange: void 0,
        onReplaceValueChange: void 0,
        preserveCase: void 0,
        replaceValue: void 0
      }, vBs = OYC(function ({
        state: e,
        browseOnly: n = !1
      }) {
        const i = _l("project_agent_team_store"),
          r = e.currentFilePath === void 0 ? void 0 : ZKC({
            filePath: e.currentFilePath,
            includeTeam: i,
            panelAgentId: e.editorPanelAgentId
          });
        return mBs("div", {
          "data-component": "file-tab-sidebar",
          "data-side": "right",
          "data-resizing": e.isSidebarResizing || void 0,
          ref: e.sidebarPanelRef,
          className: "glass-78zum5 glass-dt5ytf glass-16grhtn glass-s83m0k glass-euugli glass-1n2onr6 glass-e0pwq glass-19ypqd9 glass-1arpupx glass-jbqb8w glass-b3r6kr glass-7kn1wf glass-1iy912z",
          style: {
            width: e.resizedSidebarWidth
          },
          children: [f3e("div", {
            className: pi("file-tab-tree-scroll", {
              0: {
                className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli"
              },
              1: {
                className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-1s85apg"
              }
            }[(e.sidebarMode !== "search") << 0].className),
            "data-hidden": e.sidebarMode !== "search" || void 0,
            ref: e.sidebarScrollRef,
            children: f3e(qYC, {
              activeFilePath: e.currentFilePath,
              browseOnly: n,
              commandBridgeAgentId: e.editorPanelAgentId,
              collapsedFiles: e.collapsedFiles,
              dismissedFiles: e.dismissedFiles,
              dismissedMatches: e.dismissedMatches,
              excludePattern: e.excludePattern,
              fileTreeLoadState: e.fileTreeLoadState,
              focusVersion: e.searchFocusVersion,
              includePattern: e.includePattern,
              isActive: e.sidebarMode === "search",
              onClearResults: e.handleClearSearchResults,
              onCollapsedFilesChange: e.handleCollapsedFilesChange,
              onDismissedFilesChange: e.handleDismissedFilesChange,
              onDismissedMatchesChange: e.handleDismissedMatchesChange,
              onExcludePatternChange: e.handleExcludePatternChange,
              onIncludePatternChange: e.handleIncludePatternChange,
              onInputElementChange: e.handleSearchInputElementChange,
              onOptionsChange: e.handleSearchOptionsChange,
              onQueryChange: e.handleSearchQueryChange,
              onSearchSubmit: e.handleSearchSubmit,
              onShowNextSearchQuery: e.handleShowNextSearchQuery,
              onShowPreviousSearchQuery: e.handleShowPreviousSearchQuery,
              onSearchAllFiles: e.handleSearchAllFiles,
              onSelectMatch: e.handleSearchMatchSelect,
              options: e.searchOptions,
              query: e.searchQuery,
              isReplaceExpanded: e.isReplaceExpanded,
              onPreserveCaseChange: e.handlePreserveCaseChange,
              onReplace: e.handleReplace,
              onReplaceExpandedChange: e.handleReplaceExpandedChange,
              onReplaceValueChange: e.handleReplaceValueChange,
              preserveCase: e.preserveCase,
              replaceValue: e.replaceValue,
              snapshot: e.searchSnapshot
            })
          }), f3e("div", {
            className: pi("file-tab-tree-scroll", {
              0: {
                className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli"
              },
              1: {
                className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-1s85apg"
              }
            }[(e.sidebarMode !== "files") << 0].className),
            "data-hidden": e.sidebarMode !== "files" || void 0,
            children: f3e("div", {
              className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j",
              children: r !== void 0 ? f3e(JKC, {
                active: e.sidebarMode === "files",
                revealPath: r
              }) : f3e(s1_, {
                acceptPaste: e.sidebarMode === "files",
                browseOnly: n,
                controllerKey: e.fileTreeControllerKey,
                currentFilePath: e.currentFilePath,
                onOpenFile: e.handleOpenFile,
                onSelectFile: e.handlePreviewFile,
                ref: e.sidebarFileTreeRef
              })
            })
          }), f3e("div", {
            className: pi("file-tab-tree-scroll", {
              0: {
                className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli"
              },
              1: {
                className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-1s85apg"
              }
            }[(e.sidebarMode !== "references") << 0].className),
            "data-hidden": e.sidebarMode !== "references" || void 0,
            children: f3e(RYC, {
              activeFilePath: e.currentFilePath,
              onClear: e.handleClearReferences,
              onOpenReference: e.handleOpenSymbolReference
            })
          }), f3e(mYe, {
            hoverTint: !1,
            isResizing: e.isSidebarResizing,
            label: "Resize sidebar",
            onMouseDown: e.handleSidebarResizeMouseDown,
            position: "left",
            width: e.resizedSidebarWidth
          })]
        });
      }), r0c = {};
    }
  });
import { c as VYC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as s0c, useImperativeHandle as KYC, useRef as YYC, useState as XYC } from "./react-runtime/react/esm-index-production.js";
import { jsx as o0c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function W1_(t) {
  const e = VYC(56),
    {
      editor: n,
      onClose: i,
      config: r,
      ref: s
    } = t,
    o = Qe(fC),
    {
      isActive: a
    } = o$(),
    l = Op(r.nextMatchCommandId),
    c = Op(r.previousMatchCommandId),
    u = Op(r.closeCommandId),
    d = YYC(null),
    [h, p] = XYC(kFe),
    f = jo(n),
    g = vWe();
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
    d.current?.focus(), d.current?.select();
  }, e[0] = _) : _ = e[0];
  const b = _;
  let y;
  e[1] !== o ? (y = () => {
    o.setContext(MX.key, !0);
  }, e[1] = o, e[2] = y) : y = e[2];
  const S = y;
  let k;
  e[3] !== o ? (k = () => {
    o.deleteContext(MX.key);
  }, e[3] = o, e[4] = k) : k = e[4];
  const w = k;
  let T, I;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (T = () => ({
    focusAndSelect: b
  }), I = [b], e[5] = T, e[6] = I) : (T = e[5], I = e[6]), KYC(s, T, I);
  let A, P;
  e[7] !== f || e[8] !== g ? (A = () => (g.request(b), () => {
    g.dispose(), f.current?.clearSearchQuery();
  }), P = [f, b, g], e[7] = f, e[8] = g, e[9] = A, e[10] = P) : (A = e[9], P = e[10]), s0c(A, P);
  let M;
  e[11] !== n ? (M = me => {
    const fe = n?.setSearchQuery(me);
    p(fe ?? {
      ...kFe,
      query: me
    });
  }, e[11] = n, e[12] = M) : M = e[12];
  const N = M,
    O = jo(h.query);
  let U, j;
  e[13] !== n || e[14] !== O ? (j = () => {
    const me = n?.editor;
    if (!n || !me) return;
    const fe = () => {
      O.current && p(n.getSearchResult());
    };
    return O.current && p(n.setSearchQuery(O.current)), me.on("update", fe), () => {
      me.off("update", fe);
    };
  }, U = [n, O], e[13] = n, e[14] = O, e[15] = U, e[16] = j) : (U = e[15], j = e[16]), s0c(j, U);
  let $;
  e[17] !== n ? ($ = () => {
    const me = n?.selectNextSearchResult();
    me && p(me);
  }, e[17] = n, e[18] = $) : $ = e[18];
  const H = $;
  let W;
  e[19] !== n ? (W = () => {
    const me = n?.selectPreviousSearchResult();
    me && p(me);
  }, e[19] = n, e[20] = W) : W = e[20];
  const z = W;
  let K, G;
  e[21] !== r.visibleContextKey || e[22] !== a || e[23] !== o ? (K = () => {
    const me = r.visibleContextKey;
    return o.setContext(me, !!a), () => {
      o.setContext(me, !1), o.deleteContext(MX.key);
    };
  }, G = [r.visibleContextKey, a, o], e[21] = r.visibleContextKey, e[22] = a, e[23] = o, e[24] = K, e[25] = G) : (K = e[24], G = e[25]), s0c(K, G);
  let Y;
  e[26] !== a ? (Y = {
    enabled: a
  }, e[26] = a, e[27] = Y) : Y = e[27], du(r.nextMatchEvent, H, Y);
  let Q;
  e[28] !== a ? (Q = {
    enabled: a
  }, e[28] = a, e[29] = Q) : Q = e[29], du(r.previousMatchEvent, z, Q);
  let X;
  e[30] !== a ? (X = {
    enabled: a
  }, e[30] = a, e[31] = X) : X = e[31], du(r.closeEvent, i, X);
  let ee;
  e[32] !== H || e[33] !== z ? (ee = me => {
    const fe = vr ? me.metaKey : me.ctrlKey;
    if (fe && me.key === "f") {
      me.preventDefault(), b();
      return;
    }
    fe && me.key.toLowerCase() === "g" && (me.preventDefault(), me.stopPropagation(), me.shiftKey ? z() : H());
  }, e[32] = H, e[33] = z, e[34] = ee) : ee = e[34];
  const te = ee,
    ie = h.total,
    re = h.current,
    se = ie > 0 ? `${re} of ${ie}` : h.query ? "0 of 0" : "";
  let oe;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-9f619 glass-ibrke4 glass-13ly8rp glass-1yxiud8 glass-18d9i69 glass-yab65l glass-47corl"
  }, e[35] = oe) : oe = e[35];
  const le = oe;
  let ce;
  e[36] !== r.zIndex ? (ce = {
    ...le.style,
    zIndex: r.zIndex
  }, e[36] = r.zIndex, e[37] = ce) : ce = e[37];
  const ae = se || void 0,
    de = ie === 0;
  let ue;
  e[38] !== u || e[39] !== H || e[40] !== z || e[41] !== te || e[42] !== l || e[43] !== i || e[44] !== N || e[45] !== c || e[46] !== h.query || e[47] !== ae || e[48] !== de ? (ue = o0c("div", {
    className: "glass-67bb7w",
    children: o0c(TWt, {
      closeShortcut: u,
      inputRef: d,
      matchCountLabel: ae,
      navigationDisabled: de,
      nextShortcut: l,
      onClose: i,
      onKeyDown: te,
      onNext: H,
      onPrevious: z,
      onQueryChange: N,
      previousShortcut: c,
      query: h.query
    })
  }), e[38] = u, e[39] = H, e[40] = z, e[41] = te, e[42] = l, e[43] = i, e[44] = N, e[45] = c, e[46] = h.query, e[47] = ae, e[48] = de, e[49] = ue) : ue = e[49];
  let pe;
  return e[50] !== r.dataComponent || e[51] !== w || e[52] !== S || e[53] !== ce || e[54] !== ue ? (pe = o0c("div", {
    className: le.className,
    "data-component": r.dataComponent,
    onBlur: w,
    onFocus: S,
    style: ce,
    children: ue
  }), e[50] = r.dataComponent, e[51] = w, e[52] = S, e[53] = ce, e[54] = ue, e[55] = pe) : pe = e[55], pe;
}
var G1_ = L({
  "rich-text-find-bar.react.js"() {
    "use strict";

    E(), Rt(), Ri(), Av(), k1(), Uk(), Yn(), ax();
  }
});
import { c as QYC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ZYC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JYC(t) {
  const e = QYC(4),
    {
      editor: n,
      onClose: i,
      ref: r
    } = t;
  let s;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (s = ZYC(W1_, {
    config: q1_,
    editor: n,
    onClose: i,
    ref: r
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3], s;
}
var q1_,
  eXC = L({
    "markdown-preview-find-bar.react.js"() {
      "use strict";

      E(), Av(), Bm(), G1_(), q1_ = {
        visibleContextKey: JDi.key,
        nextMatchCommandId: BJg,
        previousMatchCommandId: UJg,
        closeCommandId: FJg,
        nextMatchEvent: "markdownPreviewFindNextMatchRequested",
        previousMatchEvent: "markdownPreviewFindPreviousMatchRequested",
        closeEvent: "markdownPreviewFindCloseRequested",
        dataComponent: "file-tab-markdown-find-bar",
        zIndex: 12
      };
    }
  });
import { c as tXC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsxs as z1_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createElement as nXC } from "./react-runtime/react/esm-index-production.js";
function iXC(t) {
  const e = tXC(11),
    {
      snapshot: n
    } = t;
  if (n.entries.length === 0) return null;
  let i;
  e[0] !== n.entries.length || e[1] !== n.index ? (i = z1_("div", {
    className: "glass-13ebx5f glass-1qaq26d glass-19aaqeu",
    children: ["Nav Stack (", n.entries.length, ", idx=", n.index, ")"]
  }), e[0] = n.entries.length, e[1] = n.index, e[2] = i) : i = e[2];
  let r;
  if (e[3] !== n.entries || e[4] !== n.index) {
    let o;
    e[6] !== n.index ? (o = (a, l) => {
      const c = a.uri ?? "",
        u = c.split("/"),
        d = u[u.length - 1] || c,
        h = l === n.index;
      return nXC("div", {
        ...{
          0: {
            className: "glass-5pb957 glass-g31tg3 glass-1mmyrcj glass-43mhey glass-18zih8k glass-uxw1ft glass-b3r6kr glass-lyipyv glass-4b2ntj"
          },
          1: {
            className: "glass-5pb957 glass-g31tg3 glass-1mmyrcj glass-43mhey glass-18zih8k glass-uxw1ft glass-b3r6kr glass-lyipyv glass-1gxx7xa glass-70xvah"
          }
        }[!!h << 0],
        "data-current": h || void 0,
        key: `${c}-${a.line ?? "no-line"}`
      }, h ? "\u25B8 " : "  ", d, a.line !== void 0 ? `:${a.line}` : "");
    }, e[6] = n.index, e[7] = o) : o = e[7], r = n.entries.map(o), e[3] = n.entries, e[4] = n.index, e[5] = r;
  } else r = e[5];
  let s;
  return e[8] !== i || e[9] !== r ? (s = z1_("div", {
    className: "glass-10l6tqk glass-mzdka5 glass-1qo02jc glass-14g40p9 glass-tsb6sg glass-vn2z4z glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1043rbw glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-y5h43f glass-mpsg8l glass-spwq11 glass-uyqlj2 glass-1odjw0f glass-1jzhcrs glass-1j9u4d2 glass-47corl glass-1iy03kw",
    "data-component": "navigation-debug-overlay",
    children: [i, r]
  }), e[8] = i, e[9] = r, e[10] = s) : s = e[10], s;
}
var rXC = L({
  "navigation-debug-overlay.react.js"() {
    "use strict";

    E();
  }
});
import { c as V1_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as _Bs } from "./react-runtime/react/esm-index-production.js";
import { createPortal as sXC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as oXC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function K1_(t, e) {
  const n = e.flatMap(({
      boardId: c,
      cardId: u
    }) => {
      const d = t.querySelectorAll(`[${Eit}="${c}"][data-project-card-id="${u}"]`);
      return d.length === 1 ? [d[0]] : [];
    }),
    i = n[0];
  if (!i) return null;
  const r = i.getBoundingClientRect();
  let s = r.top,
    o = r.right,
    a = r.bottom,
    l = r.left;
  for (const c of n.slice(1)) {
    const u = c.getBoundingClientRect();
    s = Math.min(s, u.top), o = Math.max(o, u.right), a = Math.max(a, u.bottom), l = Math.min(l, u.left);
  }
  return new DOMRect(l, s, o - l, a - s);
}
function aXC(t, e) {
  const n = K1_(t, e);
  return n ? {
    contextElement: t,
    getBoundingClientRect: () => K1_(t, e) ?? n
  } : null;
}
function lXC(t) {
  const e = t.ownerDocument.getSelection();
  return e !== null && !e.isCollapsed && e.toString().trim().length > 0 && e.anchorNode !== null && e.focusNode !== null && t.contains(e.anchorNode) && t.contains(e.focusNode);
}
function cXC(t) {
  const e = V1_(6),
    {
      groupId: n,
      tabId: i
    } = t,
    {
      workspace: r
    } = _f(),
    s = ji(r, iu);
  let o;
  e[0] !== n || e[1] !== i ? (o = {
    sourceTab: {
      groupId: n,
      tabId: i
    }
  }, e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  return e[3] !== a || e[4] !== s ? (l = () => {
    s.executeCommand(mle, a);
  }, e[3] = a, e[4] = s, e[5] = l) : l = e[5], l;
}
function uXC(t) {
  const e = V1_(38),
    {
      groupId: n,
      previewElement: i,
      tabId: r
    } = t,
    s = _Bs(W3r, Gdi),
    o = _Bs(W3r, D0h, vXC);
  let a;
  e[0] !== i.ownerDocument ? (a = Q => {
    const X = i.ownerDocument;
    return X.addEventListener("selectionchange", Q), () => X.removeEventListener("selectionchange", Q);
  }, e[0] = i.ownerDocument, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== i ? (c = () => lXC(i), e[2] = i, e[3] = c) : c = e[3];
  const d = _Bs(l, c, gXC);
  let h;
  e[4] !== i || e[5] !== s.length ? (h = Q => {
    if (s.length === 0) return fXC;
    const X = i.ownerDocument.defaultView?.MutationObserver;
    if (!X) return mXC;
    const ee = new X(Q);
    return ee.observe(i, {
      attributeFilter: [Eit, "data-project-card-id"],
      attributes: !0,
      childList: !0,
      subtree: !0
    }), () => ee.disconnect();
  }, e[4] = i, e[5] = s.length, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== i || e[8] !== s ? (f = () => s.map(Q => {
    const {
      boardId: X,
      cardId: ee
    } = Q;
    return i.querySelectorAll(`[${Eit}="${X}"][data-project-card-id="${ee}"]`).length;
  }).filter(pXC).length, e[7] = i, e[8] = s, e[9] = f) : f = e[9];
  const _ = _Bs(p, f, hXC);
  let b;
  e[10] !== _ || e[11] !== i || e[12] !== s ? (b = _ === 0 ? null : aXC(i, s), e[10] = _, e[11] = i, e[12] = s, e[13] = b) : b = e[13];
  const y = b,
    {
      workspace: S,
      selectionMenuSideChatAvailable: k
    } = _f(),
    w = ji(S, iu);
  let T;
  e[14] !== n || e[15] !== r ? (T = {
    groupId: n,
    tabId: r
  }, e[14] = n, e[15] = r, e[16] = T) : T = e[16];
  const I = cXC(T),
    A = Op(mle);
  let P;
  e[17] !== y ? (P = {
    anchor: y
  }, e[17] = y, e[18] = P) : P = e[18];
  const {
      floatingRef: M,
      floatingStyle: N
    } = TSi(P),
    {
      zIndex: O
    } = Zj("tooltip", y !== null);
  let U;
  e[19] !== n || e[20] !== r ? (U = {
    sourceTab: {
      groupId: n,
      tabId: r
    }
  }, e[19] = n, e[20] = r, e[21] = U) : U = e[21];
  const j = U;
  let $;
  e[22] !== j || e[23] !== w ? ($ = () => {
    w.executeCommand(XZt, j).then(dXC);
  }, e[22] = j, e[23] = w, e[24] = $) : $ = e[24];
  const H = $;
  if (!y || d || o) return null;
  const W = k ? H : void 0,
    z = O ?? void 0;
  let K;
  e[25] !== N || e[26] !== z ? (K = {
    ...N,
    zIndex: z
  }, e[25] = N, e[26] = z, e[27] = K) : K = e[27];
  let G;
  e[28] !== A || e[29] !== M || e[30] !== I || e[31] !== k || e[32] !== W || e[33] !== K ? (G = oXC($Ns, {
    activateOnMouseDown: !0,
    addToChatKeybindingLabel: A,
    "aria-label": "Project card selection actions",
    onAddToChat: I,
    onAskInSideChat: W,
    ref: M,
    sideChatAvailable: k,
    style: K
  }), e[28] = A, e[29] = M, e[30] = I, e[31] = k, e[32] = W, e[33] = K, e[34] = G) : G = e[34];
  let Y;
  return e[35] !== i.ownerDocument.body || e[36] !== G ? (Y = sXC(G, i.ownerDocument.body), e[35] = i.ownerDocument.body, e[36] = G, e[37] = Y) : Y = e[37], Y;
}
function dXC(t) {
  t && Y6e();
}
function hXC() {
  return 0;
}
function pXC(t) {
  return t === 1;
}
function mXC() {}
function fXC() {}
function gXC() {
  return !1;
}
function vXC() {
  return !1;
}
var _XC = L({
  "project-card-selection-actions.react.js"() {
    "use strict";

    E(), Rt(), Bm(), Uk(), Yn(), Dp(), HNs(), Xg();
  }
});
function Y1_(t) {
  return Math.max(1, Math.floor(t + 1e-6));
}
function bXC(t) {
  return Math.min(1, Math.max(0, t));
}
function yXC(t, e) {
  let n = 0;
  for (const i of t) n = Math.max(n, i.width);
  return n > 0 && e > 0 ? e / n : 1;
}
function X1_({
  pageSizes: t,
  scale: e,
  gap: n
}) {
  const i = [];
  let r = 0,
    s = 0;
  for (const o of t) {
    const a = {
      top: r,
      width: Y1_(o.width * e),
      height: Y1_(o.height * e)
    };
    i.push(a), s = Math.max(s, a.width), r += a.height + n;
  }
  return {
    pages: i,
    width: s
  };
}
function Q1_(t, e) {
  const {
    pages: n
  } = t;
  let i = 0,
    r = n.length - 1;
  for (; i < r;) {
    const s = i + r + 1 >> 1;
    n[s].top <= e ? i = s : r = s - 1;
  }
  return i;
}
function SXC(t, e) {
  const {
    pages: n
  } = t;
  if (n.length === 0 || e.scrollTop < Sji) return 0;
  if (e.maxScrollTop - e.scrollTop < Sji) return n.length - 1;
  const i = e.scrollTop + e.viewportHeight;
  let r = Q1_(t, e.scrollTop),
    s = -1 / 0;
  for (let o = r; o < n.length && n[o].top < i; o++) {
    const a = n[o],
      l = Math.min(a.top + a.height, i) - Math.max(a.top, e.scrollTop);
    l > s && (r = o, s = l);
  }
  return r;
}
function kXC(t, e, n) {
  const i = t.pages[e];
  return i !== void 0 && i.top >= n.scrollTop - Sji && i.top + i.height <= n.scrollTop + n.viewportHeight + Sji;
}
function wXC(t, {
  scrollTop: e,
  scrollLeft: n
}) {
  if (t.pages.length === 0) return a0c;
  const i = Q1_(t, e),
    r = t.pages[i];
  return {
    pageIndex: i,
    pageFraction: bXC((e - r.top) / r.height),
    widthFraction: t.width > 0 ? Math.max(0, n) / t.width : 0
  };
}
function Z1_(t, e) {
  const n = t.pages[Math.min(e.pageIndex, t.pages.length - 1)];
  return n === void 0 ? {
    top: 0,
    left: 0
  } : {
    top: n.top + e.pageFraction * n.height,
    left: e.widthFraction * t.width
  };
}
var a0c,
  Sji,
  CXC = L({
    "glass-pdf-layout.js"() {
      "use strict";

      E(), a0c = {
        pageIndex: 0,
        pageFraction: 0,
        widthFraction: 0
      }, Sji = 1;
    }
  });
function TXC() {
  let t = Promise.resolve();
  return e => {
    const n = t.then(e, e);
    return t = n.then(() => {}, () => {}), n;
  };
}
var EXC = L({
    "glass-pdfjs-worker-queue.js"() {
      "use strict";

      E();
    }
  }),
  J1_ = {};
fa(J1_, {
  AbortException: () => fXe,
  AnnotationEditorLayer: () => _wc,
  AnnotationEditorParamsType: () => Jx,
  AnnotationEditorType: () => Fw,
  AnnotationEditorUIManager: () => bnn,
  AnnotationLayer: () => dwc,
  AnnotationMode: () => mXe,
  AnnotationType: () => iH,
  CSSConstants: () => C0c,
  ColorPicker: () => YBs,
  DOMSVGFactory: () => M9n,
  DrawLayer: () => bwc,
  FeatureTest: () => sQ,
  GlobalWorkerOptions: () => knn,
  ImageKind: () => C9n,
  InvalidPDFException: () => Pji,
  MathClamp: () => Uce,
  OPS: () => _nn,
  OutputScale: () => yht,
  PDFDataRangeTransport: () => KBs,
  PDFDateString: () => Dji,
  PDFWorker: () => jji,
  PasswordResponses: () => y0c,
  PermissionFlag: () => g0c,
  PixelsPerInch: () => wMt,
  RenderingCancelledException: () => Mji,
  ResponseException: () => E9n,
  SignatureExtractor: () => IMt,
  SupportedImageMimeTypes: () => Nji,
  TextLayer: () => Uji,
  TouchManager: () => FBs,
  Util: () => u_,
  VerbosityLevel: () => T9n,
  XfaLayer: () => LBs,
  applyOpacity: () => oS_,
  build: () => nwc,
  createValidAbsoluteUrl: () => l0c,
  fetchData: () => y9n,
  findContrastColor: () => uS_,
  getDocument: () => kS_,
  getFilenameFromUrl: () => iS_,
  getPdfFilenameFromUrl: () => rS_,
  getRGB: () => S9n,
  getUuid: () => u0c,
  getXfaPageViewport: () => sS_,
  isDataScheme: () => wji,
  isPdfFile: () => yBs,
  isValidExplicitDest: () => R0c,
  noContextMenu: () => AEe,
  normalizeUnicode: () => tS_,
  renderRichText: () => h0c,
  setLayerDimensions: () => SMt,
  shadow: () => nE,
  stopEvent: () => RU,
  updateUrlHash: () => c0c,
  version: () => twc
});
function IXC(t) {
  Number.isInteger(t) && (Rji = t);
}
function xXC() {
  return Rji;
}
function bBs(t) {
  Rji >= T9n.INFOS && console.info(`Info: ${t}`);
}
function SC(t) {
  Rji >= T9n.WARNINGS && console.warn(`Warning: ${t}`);
}
function E5(t) {
  throw new Error(t);
}
function FR(t, e) {
  t || E5(e);
}
function l0c(t, e = null, n = null) {
  if (!t) return null;
  if (n && typeof t == "string" && (n.addDefaultProtocol && t.startsWith("www.") && t.match(/\./g)?.length >= 2 && (t = `http://${t}`), n.tryConvertEncoding)) try {
    t = (function (s) {
      return decodeURIComponent(escape(s));
    })(t);
  } catch {}
  const i = e ? URL.parse(t, e) : URL.parse(t);
  return (function (s) {
    switch (s?.protocol) {
      case "http:":
      case "https:":
      case "ftp:":
      case "mailto:":
      case "tel:":
        return !0;
      default:
        return !1;
    }
  })(i) ? i : null;
}
function c0c(t, e, n = !1) {
  const i = URL.parse(t);
  return i ? (i.hash = e, i.href) : n && l0c(t, "http://example.com") ? t.split("#", 1)[0] + (e ? `#${e}` : "") : "";
}
function nE(t, e, n, i = !1) {
  return Object.defineProperty(t, e, {
    value: n,
    enumerable: !i,
    configurable: !0,
    writable: !1
  }), n;
}
function eS_(t) {
  typeof t == "object" && t?.length !== void 0 || E5("Invalid argument for bytesToString");
  const e = t.length,
    n = 8192;
  if (e < n) return String.fromCharCode.apply(null, t);
  const i = [];
  for (let r = 0; r < e; r += n) {
    const s = Math.min(r + n, e),
      o = t.subarray(r, s);
    i.push(String.fromCharCode.apply(null, o));
  }
  return i.join("");
}
function kji(t) {
  typeof t != "string" && E5("Invalid argument for stringToBytes");
  const e = t.length,
    n = new Uint8Array(e);
  for (let i = 0; i < e; ++i) n[i] = 255 & t.charCodeAt(i);
  return n;
}
function tS_(t) {
  return MBs || (MBs = /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu, k0c = new Map([["\uFB05", "\u017Ft"]])), t.replaceAll(MBs, (e, n, i) => n ? n.normalize("NFKC") : k0c.get(i));
}
function u0c() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
  const t = new Uint8Array(32);
  return crypto.getRandomValues(t), eS_(t);
}
function Uce(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function nS_(t) {
  return Uint8Array.prototype.toBase64 ? t.toBase64() : btoa(eS_(t));
}
async function y9n(t, e = "text") {
  if (Cji(t, document.baseURI)) {
    const n = await fetch(t);
    if (!n.ok) throw new Error(n.statusText);
    switch (e) {
      case "arraybuffer":
        return n.arrayBuffer();
      case "blob":
        return n.blob();
      case "json":
        return n.json();
    }
    return n.text();
  }
  return new Promise((n, i) => {
    const r = new XMLHttpRequest();
    r.open("GET", t, !0), r.responseType = e, r.onreadystatechange = () => {
      if (r.readyState === XMLHttpRequest.DONE) if (r.status !== 200 && r.status !== 0) i(new Error(r.statusText));else {
        switch (e) {
          case "arraybuffer":
          case "blob":
          case "json":
            n(r.response);
            return;
        }
        n(r.responseText);
      }
    }, r.send(null);
  });
}
function wji(t) {
  const e = t.length;
  let n = 0;
  for (; n < e && t[n].trim() === "";) n++;
  return t.substring(n, n + 5).toLowerCase() === "data:";
}
function yBs(t) {
  return typeof t == "string" && /\.pdf$/i.test(t);
}
function iS_(t) {
  return [t] = t.split(/[#?]/, 1), t.substring(t.lastIndexOf("/") + 1);
}
function rS_(t, e = "document.pdf") {
  if (typeof t != "string") return e;
  if (wji(t)) return SC('getPdfFilenameFromUrl: ignore "data:"-URL for performance reasons.'), e;
  const n = (o => {
    try {
      return new URL(o);
    } catch {
      try {
        return new URL(decodeURIComponent(o));
      } catch {
        try {
          return new URL(o, "https://foo.bar");
        } catch {
          try {
            return new URL(decodeURIComponent(o), "https://foo.bar");
          } catch {
            return null;
          }
        }
      }
    }
  })(t);
  if (!n) return e;
  const i = o => {
      try {
        let a = decodeURIComponent(o);
        return a.includes("/") ? (a = a.split("/").at(-1), a.test(/^\.pdf$/i) ? a : o) : a;
      } catch {
        return o;
      }
    },
    r = /\.pdf$/i,
    s = n.pathname.split("/").at(-1);
  if (r.test(s)) return i(s);
  if (n.searchParams.size > 0) {
    const o = Array.from(n.searchParams.values()).reverse();
    for (const l of o) if (r.test(l)) return i(l);
    const a = Array.from(n.searchParams.keys()).reverse();
    for (const l of a) if (r.test(l)) return i(l);
  }
  if (n.hash) {
    const o = /[^/?#=]+\.pdf\b(?!.*\.pdf\b)/i.exec(n.hash);
    if (o) return i(o[0]);
  }
  return e;
}
function Cji(t, e) {
  const n = e ? URL.parse(t, e) : URL.parse(t);
  return n?.protocol === "http:" || n?.protocol === "https:";
}
function AEe(t) {
  t.preventDefault();
}
function RU(t) {
  t.preventDefault(), t.stopPropagation();
}
function sS_(t, {
  scale: e = 1,
  rotation: n = 0
}) {
  const {
      width: i,
      height: r
    } = t.attributes.style,
    s = [0, 0, parseInt(i), parseInt(r)];
  return new OBs({
    viewBox: s,
    userUnit: 1,
    scale: e,
    rotation: n
  });
}
function S9n(t) {
  if (t.startsWith("#")) {
    const e = parseInt(t.slice(1), 16);
    return [(16711680 & e) >> 16, (65280 & e) >> 8, 255 & e];
  }
  return t.startsWith("rgb(") ? t.slice(4, -1).split(",").map(e => parseInt(e)) : t.startsWith("rgba(") ? t.slice(5, -1).split(",").map(e => parseInt(e)).slice(0, 3) : (SC(`Not a valid color format: "${t}"`), [0, 0, 0]);
}
function PU(t) {
  const {
    a: e,
    b: n,
    c: i,
    d: r,
    e: s,
    f: o
  } = t.getTransform();
  return [e, n, i, r, s, o];
}
function pXe(t) {
  const {
    a: e,
    b: n,
    c: i,
    d: r,
    e: s,
    f: o
  } = t.getTransform().invertSelf();
  return [e, n, i, r, s, o];
}
function SMt(t, e, n = !1, i = !0) {
  if (e instanceof OBs) {
    const {
        pageWidth: r,
        pageHeight: s
      } = e.rawDims,
      {
        style: o
      } = t,
      a = sQ.isCSSRoundSupported,
      l = `var(--total-scale-factor) * ${r}px`,
      c = `var(--total-scale-factor) * ${s}px`,
      u = a ? `round(down, ${l}, var(--scale-round-x))` : `calc(${l})`,
      d = a ? `round(down, ${c}, var(--scale-round-y))` : `calc(${c})`;
    n && e.rotation % 180 != 0 ? (o.width = d, o.height = u) : (o.width = u, o.height = d);
  }
  i && t.setAttribute("data-main-rotation", e.rotation);
}
function oS_(t, e, n, i) {
  const r = 255 * (1 - (i = Math.min(Math.max(i ?? 1, 0), 1)));
  return [t = Math.round(t * i + r), e = Math.round(e * i + r), n = Math.round(n * i + r)];
}
function aS_(t, e) {
  const n = t[0] / 255,
    i = t[1] / 255,
    r = t[2] / 255,
    s = Math.max(n, i, r),
    o = Math.min(n, i, r),
    a = (s + o) / 2;
  if (s === o) e[0] = e[1] = 0;else {
    const l = s - o;
    switch (e[1] = a < .5 ? l / (s + o) : l / (2 - s - o), s) {
      case n:
        e[0] = 60 * ((i - r) / l + (i < r ? 6 : 0));
        break;
      case i:
        e[0] = 60 * ((r - n) / l + 2);
        break;
      case r:
        e[0] = 60 * ((n - i) / l + 4);
    }
  }
  e[2] = a;
}
function d0c(t, e) {
  const n = t[0],
    i = t[1],
    r = t[2],
    s = (1 - Math.abs(2 * r - 1)) * i,
    o = s * (1 - Math.abs(n / 60 % 2 - 1)),
    a = r - s / 2;
  switch (Math.floor(n / 60)) {
    case 0:
      e[0] = s + a, e[1] = o + a, e[2] = a;
      break;
    case 1:
      e[0] = o + a, e[1] = s + a, e[2] = a;
      break;
    case 2:
      e[0] = a, e[1] = s + a, e[2] = o + a;
      break;
    case 3:
      e[0] = a, e[1] = o + a, e[2] = s + a;
      break;
    case 4:
      e[0] = o + a, e[1] = a, e[2] = s + a;
      break;
    case 5:
    case 6:
      e[0] = s + a, e[1] = a, e[2] = o + a;
  }
}
function lS_(t) {
  return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}
function cS_(t, e, n) {
  d0c(t, n), n.map(lS_);
  const i = .2126 * n[0] + .7152 * n[1] + .0722 * n[2];
  d0c(e, n), n.map(lS_);
  const r = .2126 * n[0] + .7152 * n[1] + .0722 * n[2];
  return i > r ? (i + .05) / (r + .05) : (r + .05) / (i + .05);
}
function uS_(t, e) {
  const n = t[0] + 256 * t[1] + 65536 * t[2] + 16777216 * e[0] + 4294967296 * e[1] + 1099511627776 * e[2];
  let i = T0c.get(n);
  if (i) return i;
  const r = new Float32Array(9),
    s = r.subarray(0, 3),
    o = r.subarray(3, 6);
  aS_(t, o);
  const a = r.subarray(6, 9);
  aS_(e, a);
  const l = a[2] < .5,
    c = l ? 12 : 4.5;
  if (o[2] = l ? Math.sqrt(o[2]) : 1 - Math.sqrt(1 - o[2]), cS_(o, a, s) < c) {
    let u, d;
    l ? (u = o[2], d = 1) : (u = 0, d = o[2]);
    const h = .005;
    for (; d - u > h;) {
      const p = o[2] = (u + d) / 2;
      l === cS_(o, a, s) < c ? u = p : d = p;
    }
    o[2] = l ? d : u;
  }
  return d0c(o, s), i = u_.makeHexColor(Math.round(255 * s[0]), Math.round(255 * s[1]), Math.round(255 * s[2])), T0c.set(n, i), i;
}
function h0c({
  html: t,
  dir: e,
  className: n
}, i) {
  const r = document.createDocumentFragment();
  if (typeof t == "string") {
    const s = document.createElement("p");
    s.dir = e || "auto";
    const o = t.split(/(?:\r\n?|\n)/);
    for (let a = 0, l = o.length; a < l; ++a) {
      const c = o[a];
      s.append(document.createTextNode(c)), a < l - 1 && s.append(document.createElement("br"));
    }
    r.append(s);
  } else LBs.render({
    xfaHtml: t,
    div: r,
    intent: "richText"
  });
  r.firstChild.classList.add("richText", n), i.append(r);
}
function dS_(t, e, n) {
  for (const i of n) e.addEventListener(i, t[i].bind(t));
}
function SBs(t) {
  if (typeof t != "string") return null;
  if (t.endsWith("/")) return t;
  throw new Error(`Invalid factory url: "${t}" must include trailing slash.`);
}
function hS_() {}
function l1e(t) {
  if (t instanceof fXe || t instanceof Pji || t instanceof S0c || t instanceof E9n || t instanceof RBs) return t;
  switch (t instanceof Error || typeof t == "object" && t !== null || E5('wrapReason: Expected "reason" to be a (possibly cloned) Error.'), t.name) {
    case "AbortException":
      return new fXe(t.message);
    case "InvalidPDFException":
      return new Pji(t.message);
    case "PasswordException":
      return new S0c(t.message, t.code);
    case "ResponseException":
      return new E9n(t.message, t.status, t.missing);
    case "UnknownErrorException":
      return new RBs(t.message, t.details);
  }
  return new RBs(t.message, t.toString());
}
async function p0c(t) {
  const e = process.getBuiltinModule("fs"),
    n = await e.promises.readFile(t);
  return new Uint8Array(n);
}
function kBs(t, e, n, i, r, s) {
  t[4 * e + 0] = Math.min(t[4 * e + 0], n), t[4 * e + 1] = Math.min(t[4 * e + 1], i), t[4 * e + 2] = Math.max(t[4 * e + 2], r), t[4 * e + 3] = Math.max(t[4 * e + 3], s);
}
function m0c(t, e) {
  if (!e) return;
  const n = e[2] - e[0],
    i = e[3] - e[1],
    r = new Path2D();
  r.rect(e[0], e[1], n, i), t.clip(r);
}
function f0c(t, e, n, i, r, s, o, a) {
  const l = e.coords,
    c = e.colors,
    u = t.data,
    d = 4 * t.width;
  let h;
  l[n + 1] > l[i + 1] && (h = n, n = i, i = h, h = s, s = o, o = h), l[i + 1] > l[r + 1] && (h = i, i = r, r = h, h = o, o = a, a = h), l[n + 1] > l[i + 1] && (h = n, n = i, i = h, h = s, s = o, o = h);
  const p = (l[n] + e.offsetX) * e.scaleX,
    f = (l[n + 1] + e.offsetY) * e.scaleY,
    g = (l[i] + e.offsetX) * e.scaleX,
    _ = (l[i + 1] + e.offsetY) * e.scaleY,
    b = (l[r] + e.offsetX) * e.scaleX,
    y = (l[r + 1] + e.offsetY) * e.scaleY;
  if (f >= y) return;
  const S = c[s],
    k = c[s + 1],
    w = c[s + 2],
    T = c[o],
    I = c[o + 1],
    A = c[o + 2],
    P = c[a],
    M = c[a + 1],
    N = c[a + 2],
    O = Math.round(f),
    U = Math.round(y);
  let j, $, H, W, z, K, G, Y;
  for (let Q = O; Q <= U; Q++) {
    if (Q < _) {
      const re = Q < f ? 0 : (f - Q) / (f - _);
      j = p - (p - g) * re, $ = S - (S - T) * re, H = k - (k - I) * re, W = w - (w - A) * re;
    } else {
      let re;
      re = Q > y ? 1 : _ === y ? 0 : (_ - Q) / (_ - y), j = g - (g - b) * re, $ = T - (T - P) * re, H = I - (I - M) * re, W = A - (A - N) * re;
    }
    let X;
    X = Q < f ? 0 : Q > y ? 1 : (f - Q) / (f - y), z = p - (p - b) * X, K = S - (S - P) * X, G = k - (k - M) * X, Y = w - (w - N) * X;
    const ee = Math.round(Math.min(j, z)),
      te = Math.round(Math.max(j, z));
    let ie = d * Q + 4 * ee;
    for (let re = ee; re <= te; re++) X = (j - re) / (j - z), X < 0 ? X = 0 : X > 1 && (X = 1), u[ie++] = $ - ($ - K) * X | 0, u[ie++] = H - (H - G) * X | 0, u[ie++] = W - (W - Y) * X | 0, u[ie++] = 255;
  }
}