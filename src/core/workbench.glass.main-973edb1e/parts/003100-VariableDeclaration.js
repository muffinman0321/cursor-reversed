var nD_,
  iIc = L({
    "pr-diff-list-model.js"() {
      "use strict";

      E(), Ve(), JM_(), YM_(), QM_(), tD_(), _Xe(), nD_ = class extends eIc {
        constructor() {
          const t = new YEc();
          super(t), this._findDocuments = [], this._findDocumentModel = new ZEc(), this._findSourcesByDiffKey = new Map(), this._hydratedFindDocumentOverrides = new Map(), this._seededDiffKeys = new Set(), this._lastDefaultCollapsedDiffKeys = new Set(), this._lifetimeAttached = !1, this._register(t);
        }
        attach() {
          this._lifetimeAttached || (this.bindVirtualizerLifetime(), this._lifetimeAttached = !0);
        }
        detach() {
          this.unbindVirtualizerLifetime(), this._lifetimeAttached = !1;
        }
        setDiffs(t, e, n) {
          const i = v8s.orderByFileTree(t, u => u.path),
            r = i.map(u => this._createFindSource(u)),
            s = new Map(r.map(u => [u.document.diffKey, u]));
          for (const [u, d] of this._hydratedFindDocumentOverrides) {
            const h = s.get(u);
            (!h || d.contentRevisionKey !== n || !this._findDocumentModel.areDocumentsEqual([d.sourceDocument], [h.document])) && this._hydratedFindDocumentOverrides.delete(u);
          }
          this._contentRevisionKey = n, this._findSourcesByDiffKey = s;
          const o = r.map(u => this._hydratedFindDocumentOverrides.get(u.document.diffKey)?.hydratedDocument ?? u.document),
            a = new Set(e ?? []);
          if (this._findDocumentModel.areDocumentsEqual(this._findDocuments, o)) {
            this._lastDefaultCollapsedDiffKeys = a;
            return;
          }
          this._findDocuments = o;
          const l = o.map(u => ({
            id: u.diffKey,
            key: u.diffKey
          }));
          this.activeVirtualizer.setFilePaths(l.map(u => u.id)), this._seedCardOpenDefaults(i, a), this._reexpandViewedFilesAfterContentChange(new Set(l.map(u => u.id)), a), this._lastDefaultCollapsedDiffKeys = a;
          const c = new Map(i.map(u => [S3e(u), u.status === "added" ? 999 : 3]));
          this._findEngine.setDocuments(o, c), this.setRows(l);
        }
        setHydratedFileContext(t) {
          const e = this._createFindSource(t.sourceDiff),
            n = e.document.diffKey,
            i = this._findDocumentModel.createDocument({
              ...e.input,
              originalContent: t.originalContent,
              modifiedContent: t.modifiedContent,
              byteSize: t.originalContent.length + t.modifiedContent.length,
              precomputedDiff: void 0,
              contentsLineSpace: "file"
            }),
            r = {
              contentRevisionKey: t.contentRevisionKey,
              sourceDocument: e.document,
              hydratedDocument: i
            };
          if (t.contentRevisionKey !== this._contentRevisionKey) {
            this._hydratedFindDocumentOverrides.set(n, r);
            return;
          }
          const s = this._findSourcesByDiffKey.get(n);
          if (!s || !this._findDocumentModel.areDocumentsEqual([e.document], [s.document])) return;
          const o = this._findDocuments.findIndex(c => c.diffKey === n),
            a = this._findDocuments[o];
          if (!a || this._findDocumentModel.areDocumentsEqual([a], [i])) return;
          this._hydratedFindDocumentOverrides.set(n, r);
          const l = [...this._findDocuments];
          l[o] = i, this._findDocuments = l, this._findEngine.updateDocument(i);
        }
        _seedCardOpenDefaults(t, e) {
          const n = new Set(t.map(i => S3e(i)));
          for (const i of [...this._seededDiffKeys]) n.has(i) || this._seededDiffKeys.delete(i);
          for (const i of t) {
            const r = S3e(i);
            this._seededDiffKeys.has(r) || (this._seededDiffKeys.add(r), (i.status === "deleted" || e.has(r)) && this.setCardOpen({
              filePath: r,
              open: !1
            }));
          }
        }
        _reexpandViewedFilesAfterContentChange(t, e) {
          for (const n of this._lastDefaultCollapsedDiffKeys) t.has(n) && !e.has(n) && this.setCardOpen({
            filePath: n,
            open: !0
          });
        }
        _getSearchFilePath(t) {
          return t.status === "renamed" ? t.fullPath ?? t.path : t.fullPath || t.path;
        }
        _createFindSource(t) {
          const e = {
            diffKey: S3e(t),
            filePath: this._getSearchFilePath(t),
            originalContent: t.originalContent,
            modifiedContent: t.modifiedContent,
            additions: t.additions,
            deletions: t.deletions,
            byteSize: t.originalContent.length + t.modifiedContent.length,
            precomputedDiff: t.precomputedDiff,
            contentsLineSpace: t.precomputedDiff ? "diffRows" : "file"
          };
          return {
            input: e,
            document: this._findDocumentModel.createDocument(e)
          };
        }
      };
    }
  });
function L$i({
  queryClient: t,
  queryKey: e,
  queryFn: n,
  retry: i = !1,
  retryDelay: r
}) {
  (async () => {
    await t.cancelQueries({
      queryKey: e
    }), await t.fetchQuery({
      queryKey: e,
      queryFn: n,
      retry: i,
      retryDelay: r,
      staleTime: 0
    });
  })().catch(() => {});
}
var _8s = L({
  "pr-query-refresh.js"() {
    "use strict";

    E();
  }
});
import { c as iD_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function nlT(t) {
  if (t === null || typeof t != "object") return !1;
  const e = t;
  return e.name === "ConnectError" && e.code === lD_;
}
function rD_(t) {
  if (nlT(t)) return !0;
  if (t instanceof Error) {
    const e = t.message;
    if (e === "AbortError" || e === "Canceled" || /aborted|canceled|cancelled/i.test(e)) return !0;
  }
  return !!(typeof t == "string" && (t === "Canceled" || /canceled|cancelled/i.test(t)));
}
function sD_(t) {
  const e = iD_(4),
    {
      prUrl: n,
      paths: i,
      enabled: r
    } = t;
  let s;
  return e[0] !== r || e[1] !== i || e[2] !== n ? (s = {
    prUrl: n,
    paths: i,
    enabled: r
  }, e[0] = r, e[1] = i, e[2] = n, e[3] = s) : s = e[3], oD_(s).ownersByPath;
}
function oD_(t) {
  const e = iD_(27),
    {
      prUrl: n,
      paths: i,
      enabled: r
    } = t,
    s = Qe(mce);
  let o, a, l, c, u;
  e[0] !== r || e[1] !== i || e[2] !== n ? (l = n?.trim(), o = Z80(i), a = o.join("\0"), c = r && !!l && o.length > 0, u = l ? Bk.codeowners(l, o) : Bk.codeowners("", o), e[0] = r, e[1] = i, e[2] = n, e[3] = o, e[4] = a, e[5] = l, e[6] = c, e[7] = u) : (o = e[3], a = e[4], l = e[5], c = e[6], u = e[7]);
  const d = u;
  let h;
  e[8] !== o || e[9] !== l || e[10] !== s ? (h = () => s.fetchPullRequestCodeownersOnce(l ?? "", o), e[8] = o, e[9] = l, e[10] = s, e[11] = h) : h = e[11];
  let p;
  e[12] !== c || e[13] !== d || e[14] !== h ? (p = {
    queryKey: d,
    queryFn: h,
    enabled: c,
    retry: slT,
    retryDelay: 400
  }, e[12] = c, e[13] = d, e[14] = h, e[15] = p) : p = e[15];
  const f = em(p, G1);
  let g;
  e[16] !== o.length || e[17] !== a || e[18] !== l || e[19] !== s || e[20] !== c ? (g = k => {
    if (!c || !l || o.length === 0) return;
    const w = a.split("\0").filter(rlT);
    L$i({
      queryClient: G1,
      queryKey: Bk.codeowners(l, w),
      queryFn: () => s.fetchPullRequestCodeownersOnce(l, w, k?.skipCache === !1 ? void 0 : {
        skipCache: !0
      }),
      retry: ilT,
      retryDelay: 400
    });
  }, e[16] = o.length, e[17] = a, e[18] = l, e[19] = s, e[20] = c, e[21] = g) : g = e[21];
  const _ = g,
    b = f.data ?? aD_,
    y = c && (f.isPending || f.isFetching);
  let S;
  return e[22] !== b || e[23] !== f.isSuccess || e[24] !== _ || e[25] !== y ? (S = {
    ownersByPath: b,
    isLoading: y,
    isSuccess: f.isSuccess,
    refresh: _
  }, e[22] = b, e[23] = f.isSuccess, e[24] = _, e[25] = y, e[26] = S) : S = e[26], S;
}
function ilT(t, e) {
  return t < 1 && rD_(e);
}
function rlT(t) {
  return t.length > 0;
}
function slT(t, e) {
  return t < 1 && rD_(e);
}
var aD_,
  lD_,
  rIc = L({
    "use-pull-request-codeowners.react.js"() {
      "use strict";

      E(), xh(), Ome(), Ame(), FDe(), _8s(), Yn(), aD_ = new Map(), lD_ = 1;
    }
  });
function cD_(t, e) {
  return `--- a/${e}
+++ b/${e}
${t}`;
}
var uD_ = L({
  "diff-selection-utils.js"() {
    "use strict";

    E();
  }
});
function dD_(t) {
  const e = t?.replace(/^\/+/, "").trim();
  return e && e.length > 0 ? e : void 0;
}
function b8s(t) {
  const e = [t.fullPath, t.path, t.renamedFromPath].map(dD_).filter(n => n !== void 0);
  return [...new Set(e)];
}
var y8s = L({
  "codeowners-path-utils.js"() {
    "use strict";

    E();
  }
});
function sIc(t) {
  const e = Qe(L2s);
  return zVf(t, e).lineTokenizer;
}
var oIc = L({
  "use-vscode-line-tokenizer.react.js"() {
    "use strict";

    E(), MZl(), wvs(), Yn();
  }
});
import { c as olT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hD_(t) {
  const e = olT(3),
    n = AWe();
  let i;
  return e[0] !== t || e[1] !== n ? (i = c9h(t, n), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
var pD_ = L({
  "use-glass-path-file-card-icon.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as alT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as llT, useEffectEvent as S8s, useRef as clT, useState as mD_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as ulT } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as dlT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fD_({
  containmentRoot: t,
  diffScrollRoot: e,
  lineRows: n
}) {
  const i = t.ownerDocument.defaultView,
    r = i?.getSelection();
  if (!i || !r || !Nki.isNonEmptyWithin(r, e) || !r.toString().trim()) return null;
  const s = r.getRangeAt(0),
    o = qQh({
      selection: r,
      diffScrollRoot: e,
      containmentRoot: t
    });
  if (!o) return null;
  const a = Q9r({
    anchorRow: o.startRow,
    focusRow: o.endRow,
    lineRows: n
  });
  if (!a) return null;
  const l = u4a({
    fallbackContextElement: e,
    range: s
  });
  return l ? {
    anchor: l,
    selection: a
  } : null;
}
function hlT(t) {
  const e = alT(42),
    {
      containmentRootRef: n,
      diffScrollRootRef: i,
      lineRowsRef: r,
      onDiffLineSelectionChange: s,
      renderSelectionActions: o
    } = t,
    a = clT(null),
    [l, c] = mD_(null),
    [u, d] = mD_(null),
    h = l?.anchor ?? null;
  let p;
  e[0] !== h ? (p = {
    anchor: h
  }, e[0] = h, e[1] = p) : p = e[1];
  const {
      floatingRef: f,
      floatingStyle: g
    } = TSi(p),
    {
      zIndex: _
    } = Zj("tooltip", l !== null);
  let b;
  e[2] !== f ? (b = G => {
    a.current = G, f(G);
  }, e[2] = f, e[3] = b) : b = e[3];
  const y = b;
  let S;
  e[4] !== s ? (S = G => {
    s(G);
  }, e[4] = s, e[5] = S) : S = e[5];
  const k = S8s(S);
  let w;
  e[6] !== s ? (w = () => {
    al().getSelection()?.removeAllRanges(), c(null), d(null), s(null);
  }, e[6] = s, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== n || e[9] !== i || e[10] !== r || e[11] !== k ? (I = () => {
    const G = n.current,
      Y = i.current,
      Q = r.current;
    if (!G || !Y || !Q || Q.length === 0) {
      c(null), d(null), k(null);
      return;
    }
    const X = fD_({
      containmentRoot: G,
      diffScrollRoot: Y,
      lineRows: Q
    });
    if (!X) {
      c(null), d(null), k(null);
      return;
    }
    k(X.selection), c(X), d(G.ownerDocument.body);
  }, e[8] = n, e[9] = i, e[10] = r, e[11] = k, e[12] = I) : I = e[12];
  const A = S8s(I);
  let P;
  e[13] !== n || e[14] !== i || e[15] !== r || e[16] !== k || e[17] !== l ? (P = () => {
    if (l === null) return;
    const G = n.current,
      Y = i.current,
      Q = r.current;
    (!G || !Y || !Q || !fD_({
      containmentRoot: G,
      diffScrollRoot: Y,
      lineRows: Q
    })) && (c(null), d(null), k(null));
  }, e[13] = n, e[14] = i, e[15] = r, e[16] = k, e[17] = l, e[18] = P) : P = e[18];
  const M = S8s(P);
  let N;
  e[19] !== k ? (N = () => {
    al().getSelection()?.removeAllRanges(), c(null), d(null), k(null);
  }, e[19] = k, e[20] = N) : N = e[20];
  const O = S8s(N);
  let U;
  e[21] !== n || e[22] !== M || e[23] !== O || e[24] !== A ? (U = () => {
    const G = al(),
      Y = () => M(),
      Q = () => A(),
      X = () => A(),
      ee = te => {
        if (te.button !== 0) return;
        const ie = te.target;
        ie instanceof Node && (n.current?.contains(ie) || a.current?.contains(ie)) || O();
      };
    return G.document.addEventListener("selectionchange", Y), G.document.addEventListener("mouseup", Q, !0), G.document.addEventListener("keyup", X, !0), G.document.addEventListener("pointerdown", ee, !0), G.addEventListener("resize", O), () => {
      G.document.removeEventListener("selectionchange", Y), G.document.removeEventListener("mouseup", Q, !0), G.document.removeEventListener("keyup", X, !0), G.document.removeEventListener("pointerdown", ee, !0), G.removeEventListener("resize", O);
    };
  }, e[21] = n, e[22] = M, e[23] = O, e[24] = A, e[25] = U) : U = e[25];
  let j;
  if (e[26] !== n ? (j = [n], e[26] = n, e[27] = j) : j = e[27], llT(U, j), !l || !o || !u) return null;
  const $ = _ ?? void 0;
  let H;
  e[28] !== g || e[29] !== $ ? (H = {
    ...g,
    zIndex: $
  }, e[28] = g, e[29] = $, e[30] = H) : H = e[30];
  let W;
  e[31] !== T || e[32] !== o || e[33] !== l.selection ? (W = o({
    selection: l.selection,
    clearSelection: T
  }), e[31] = T, e[32] = o, e[33] = l.selection, e[34] = W) : W = e[34];
  let z;
  e[35] !== y || e[36] !== H || e[37] !== W ? (z = dlT("div", {
    onClick: flT,
    onMouseDown: mlT,
    onPointerDown: plT,
    ref: y,
    style: H,
    children: W
  }), e[35] = y, e[36] = H, e[37] = W, e[38] = z) : z = e[38];
  let K;
  return e[39] !== u || e[40] !== z ? (K = ulT(z, u), e[39] = u, e[40] = z, e[41] = K) : K = e[41], K;
}
function plT(t) {
  return t.stopPropagation();
}
function mlT(t) {
  return t.stopPropagation();
}
function flT(t) {
  return t.stopPropagation();
}
var glT = L({
  "use-glass-diff-native-text-selection-add-to-chat.react.js"() {
    "use strict";

    E(), Rt(), qn();
  }
});
import { c as aIc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as vlT, memo as _lT, useRef as lIc } from "./react-runtime/react/esm-index-production.js";
import { jsx as DU, jsxs as k8s, Fragment as blT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gD_(t) {
  const e = aIc(19),
    {
      ariaLabel: n,
      open: i,
      onOpenChange: r,
      onOpenFile: s,
      onCopyPath: o,
      secondaryCopyAction: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = DU($t, {
    name: "arrow-right-up"
  }), e[0] = l) : l = e[0];
  let c;
  e[1] !== s ? (c = DU(vl.Item, {
    leading: l,
    onSelect: s,
    children: "Open File"
  }), e[1] = s, e[2] = c) : c = e[2];
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = DU($t, {
    name: "copy"
  }), e[3] = u) : u = e[3];
  let d;
  e[4] !== o ? (d = DU(vl.Item, {
    leading: u,
    onSelect: o,
    children: "Copy File Path"
  }), e[4] = o, e[5] = d) : d = e[5];
  let h;
  e[6] !== a ? (h = a ? DU(vl.Item, {
    leading: DU($t, {
      name: "copy"
    }),
    onSelect: a.handleCopy,
    children: a.label
  }) : null, e[6] = a, e[7] = h) : h = e[7];
  let p;
  e[8] !== c || e[9] !== d || e[10] !== h ? (p = k8s(vl.Section, {
    children: [c, d, h]
  }), e[8] = c, e[9] = d, e[10] = h, e[11] = p) : p = e[11];
  let f;
  e[12] !== n || e[13] !== p ? (f = DU(vl.Content, {
    "aria-label": n,
    maxWidth: kI,
    minWidth: GM,
    children: p
  }), e[12] = n, e[13] = p, e[14] = f) : f = e[14];
  let g;
  return e[15] !== r || e[16] !== i || e[17] !== f ? (g = DU(vl, {
    onOpenChange: r,
    open: i,
    children: f
  }), e[15] = r, e[16] = i, e[17] = f, e[18] = g) : g = e[18], g;
}
function ylT(t) {
  const e = aIc(10),
    {
      body: n,
      diffScrollRootRef: i,
      lineRowsRef: r,
      onDiffScrollRootChange: s
    } = t,
    {
      diff: o
    } = n;
  let a;
  e[0] !== i || e[1] !== s ? (a = h => {
    i.current = h, s?.(h);
  }, e[0] = i, e[1] = s, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== o || e[4] !== r ? (c = (h, p) => {
    r.current = h, o.onLineRows?.(h, p);
  }, e[3] = o, e[4] = r, e[5] = c) : c = e[5];
  const u = c;
  let d;
  return e[6] !== o || e[7] !== u || e[8] !== l ? (d = DU(zhe.Content, {
    children: DU(iTa, {
      ...o,
      stableGroupKeys: !0,
      onLineRows: u,
      scrollableRef: l
    })
  }), e[6] = o, e[7] = u, e[8] = l, e[9] = d) : d = e[9], d;
}
function SlT({
  path: t,
  onCopyPath: e,
  onOpenPath: n
}) {
  return t.kind === "renamed" ? DU(zhe.RenamedPath, {
    newPath: t.newPath,
    oldPath: t.oldPath,
    onCopyPath: e,
    onOpenPath: n,
    pathActionsStyle: vBn.pathActions,
    rootStyle: vBn.path
  }) : DU(zhe.SimplePath, {
    onCopyPath: e,
    onOpenPath: n,
    path: t.path,
    pathActionsStyle: vBn.pathActions,
    rootStyle: vBn.path
  });
}
function klT({
  body: t,
  isSubmodule: e,
  diffScrollRootRef: n,
  lineRowsRef: i,
  onDiffScrollRootChange: r
}) {
  switch (t.kind) {
    case "generated":
      return DU(zhe.GeneratedContent, {
        onLoad: t.handleLoad
      });
    case "text":
      return DU(ylT, {
        body: t,
        diffScrollRootRef: n,
        lineRowsRef: i,
        onDiffScrollRootChange: r
      });
    case "largeDiff":
      return DU(zhe.LargeDiffContent, {
        hint: t.hint,
        onLoad: t.handleLoad
      });
    case "empty":
      return DU(zhe.EmptyContent, {
        rootStyle: e ? cIc.submoduleEmpty : void 0,
        children: t.children
      });
    case "content":
      return DU(zhe.Content, {
        children: t.children
      });
    case "unavailable":
      return DU(zhe.UnavailableContent, {});
    case "custom":
      return t.children;
    default:
      return t;
  }
}
var vBn,
  cIc,
  uIc,
  vD_ = L({
    "diff-card.react.js"() {
      "use strict";

      E(), Rt(), Xx(), glT(), vBn = {
        path: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          $$css: !0
        },
        pathActions: {
          kayTVb: "glass-14yy4lh",
          $$css: !0
        },
        stats: {
          kayTVb: "glass-9ek82g",
          $$css: !0
        }
      }, cIc = {
        submoduleHeader: {
          kZKoxP: "glass-6oilt0",
          $$css: !0
        },
        submoduleEmpty: {
          k9WMMc: "glass-dpxx8g",
          kLKAdn: "glass-1t8xvyj",
          kpe85a: "glass-1jkygx",
          kGO01o: "glass-usxwy5",
          kE3dHu: "glass-1o7kk3e",
          $$css: !0
        }
      }, uIc = _lT(function (e) {
        const n = aIc(46),
          {
            model: i,
            onNativeSelectionChange: r,
            renderNativeSelectionActions: s,
            onCopyPath: o,
            onOpenPath: a,
            onOpenChange: l,
            onRootClick: c,
            onRootContextMenu: u,
            onRootElementChange: d,
            onDiffScrollRootChange: h,
            onTitleClick: p,
            onTitleContextMenu: f
          } = e,
          g = lIc(null),
          _ = lIc(null),
          b = lIc(null);
        let y;
        n[0] !== d ? (y = le => {
          g.current = le, d?.(le);
        }, n[0] = d, n[1] = y) : y = n[1];
        const S = y;
        let k;
        n[2] !== i.status || n[3] !== i.trailing ? (k = i.status || i.trailing ? k8s(blT, {
          children: [i.status ? DU(zhe.Status, {
            tone: i.status.tone,
            children: i.status.label
          }) : null, i.trailing]
        }) : void 0, n[2] = i.status, n[3] = i.trailing, n[4] = k) : k = n[4];
        const w = k,
          T = hlT({
            containmentRootRef: g,
            diffScrollRootRef: _,
            lineRowsRef: b,
            onDiffLineSelectionChange: r,
            renderSelectionActions: s
          }),
          I = zhe;
        let A;
        n[5] !== i.className ? (A = pi("glass-diff-card", i.className), n[5] = i.className, n[6] = A) : A = n[6];
        const P = i.collapsible,
          M = i.contentReady === !0 ? "true" : void 0,
          N = i.filePath,
          O = i.dataSubmodule || void 0,
          U = "bottom",
          j = i.open,
          $ = "unified-diff",
          H = i.stickyHeader,
          W = i.stickyTop,
          z = i.style,
          K = "borderless",
          G = i.icon,
          Y = i.dataSubmodule ? cIc.submoduleHeader : void 0;
        let Q;
        n[7] !== i.path || n[8] !== o || n[9] !== a ? (Q = SlT({
          path: i.path,
          onCopyPath: o,
          onOpenPath: a
        }), n[7] = i.path, n[8] = o, n[9] = a, n[10] = Q) : Q = n[10];
        let X;
        n[11] !== Q ? (X = DU("span", {
          "data-glass-diff-card-title-path": "",
          className: "glass-jp7ctv",
          children: Q
        }), n[11] = Q, n[12] = X) : X = n[12];
        let ee;
        n[13] !== i.additions || n[14] !== i.deletions ? (ee = DU(zhe.Stats, {
          additions: i.additions,
          deletions: i.deletions,
          rootStyle: vBn.stats
        }), n[13] = i.additions, n[14] = i.deletions, n[15] = ee) : ee = n[15];
        let te;
        n[16] !== i.rightMeta ? (te = i.rightMeta ? DU("span", {
          "data-glass-diff-card-right-meta": "",
          className: "glass-o1ph6p glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-8x9d4c glass-yab65l glass-2lah0s",
          children: i.rightMeta
        }) : null, n[16] = i.rightMeta, n[17] = te) : te = n[17];
        let ie;
        n[18] !== w || n[19] !== i.icon || n[20] !== p || n[21] !== f || n[22] !== Y || n[23] !== X || n[24] !== ee || n[25] !== te ? (ie = k8s(zhe.Header, {
          icon: G,
          onContextMenu: f,
          onTitleClick: p,
          rootStyle: Y,
          trailing: w,
          children: [X, ee, te]
        }), n[18] = w, n[19] = i.icon, n[20] = p, n[21] = f, n[22] = Y, n[23] = X, n[24] = ee, n[25] = te, n[26] = ie) : ie = n[26];
        const re = i.afterHeader,
          se = i.body.map(le => DU(vlT, {
            children: klT({
              body: le,
              isSubmodule: !!i.dataSubmodule,
              diffScrollRootRef: _,
              lineRowsRef: b,
              onDiffScrollRootChange: h
            })
          }, le.key));
        let oe;
        return n[27] !== i.afterHeader || n[28] !== i.collapsible || n[29] !== i.filePath || n[30] !== i.open || n[31] !== i.stickyHeader || n[32] !== i.stickyTop || n[33] !== i.style || n[34] !== T || n[35] !== l || n[36] !== c || n[37] !== u || n[38] !== S || n[39] !== ie || n[40] !== se || n[41] !== I.Root || n[42] !== A || n[43] !== M || n[44] !== O ? (oe = k8s(I.Root, {
          className: A,
          collapsible: P,
          "data-diff-content-ready": M,
          "data-file-path": N,
          "data-submodule": O,
          divider: U,
          onClick: c,
          onContextMenu: u,
          onOpenChange: l,
          open: j,
          presentation: $,
          ref: S,
          stickyHeader: H,
          stickyTop: W,
          style: z,
          variant: K,
          children: [ie, re, se, T]
        }), n[27] = i.afterHeader, n[28] = i.collapsible, n[29] = i.filePath, n[30] = i.open, n[31] = i.stickyHeader, n[32] = i.stickyTop, n[33] = i.style, n[34] = T, n[35] = l, n[36] = c, n[37] = u, n[38] = S, n[39] = ie, n[40] = se, n[41] = I.Root, n[42] = A, n[43] = M, n[44] = O, n[45] = oe) : oe = n[45], oe;
      });
    }
  });
function O$i(t) {
  return t === "added" || t === "untracked" || t === "deleted";
}
function _D_(t) {
  if (!(!t.isRenamed || !t.fromPath || t.fromPath === t.toPath)) return {
    fromPath: t.fromPath,
    toPath: t.toPath
  };
}
function bD_(t) {
  switch (t) {
    case "added":
    case "untracked":
      return {
        tone: "added",
        label: "New"
      };
    case "deleted":
      return {
        tone: "deleted",
        label: "Deleted"
      };
    case "renamed":
      return {
        tone: "renamed",
        label: "Renamed"
      };
    case "modified":
    case void 0:
      return;
    default:
      return t;
  }
}
function yD_(t) {
  const e = [];
  return t.generated?.visible && e.push({
    key: "generated",
    kind: "generated",
    handleLoad: t.generated.handleLoad
  }), t.shouldRenderText && t.textDiff && e.push({
    key: "text",
    kind: "text",
    diff: t.textDiff
  }), t.largeDiff?.visible && e.push({
    key: "large-diff",
    kind: "largeDiff",
    hint: t.largeDiff.hint,
    handleLoad: t.largeDiff.handleLoad
  }), t.renameWithoutChangesVisible && e.push({
    key: "rename-empty",
    kind: "empty",
    children: "File renamed without changes"
  }), t.whitespaceOnlyVisible && e.push({
    key: "whitespace-empty",
    kind: "empty",
    children: "Only whitespace changes"
  }), t.emptyFileVisible && e.push({
    key: "empty-file",
    kind: "empty",
    children: "Empty file"
  }), t.unavailableVisible && e.push({
    key: "unavailable",
    kind: "unavailable"
  }), e;
}
function wlT(t) {
  return !t.hasLoadedDiffContents || t.isBinary || !O$i(t.status) || t.originalLength !== 0 || t.modifiedLength !== 0 ? !1 : t.byteSize !== void 0 ? t.byteSize === 0 : t.status !== "untracked" && t.additions === 0 && t.deletions === 0;
}
function ClT(t) {
  return !t.showDiff || t.isRenameWithoutChanges || t.isEmptyTextFile ? !1 : t.cannotRenderDueToByteSize || t.hasLoadedDiffContents && !t.hasDiffContent;
}
function TlT(t) {
  return t.showDiff && !t.isRenameWithoutChanges && t.isEmptyTextFile;
}
function ElT(t) {
  if (!(!t.altKey || t.isSubmodule)) return !t.currentOpen;
}
function SD_(t) {
  if (t) {
    if (t.kind === "deferred") return "Search result found inside";
    if (t.kind === "limited") return `${t.count}+ search results inside`;
    if (!(t.count <= 0)) return `${t.count} search result${t.count === 1 ? "" : "s"} inside`;
  }
}
var dIc,
  w8s = L({
    "diff-card-utils.js"() {
      "use strict";

      E(), dIc = 16;
    }
  });
function kD_(t) {
  return t.isOpen ? t.isGeneratedPlaceholderVisible ? {
    kind: "terminalPlaceholder",
    reason: "generated"
  } : t.showDiff ? t.skippedDueToLineLimit ? {
    kind: "terminalPlaceholder",
    reason: "skippedDueToLineLimit"
  } : t.isRenameWithoutChanges ? {
    kind: "terminalPlaceholder",
    reason: "renameWithoutChanges"
  } : t.isWhitespaceOnlyChange ? {
    kind: "terminalPlaceholder",
    reason: "whitespaceOnly"
  } : t.hasDiffContent ? {
    kind: "terminalText"
  } : {
    kind: "terminalPlaceholder",
    reason: "empty"
  } : {
    kind: "opening",
    floorPx: y3e(t.currentHeightPx)
  } : {
    kind: "collapsed"
  };
}
var wD_ = L({
  "diff-list-row-phase.js"() {
    "use strict";

    E(), fBn();
  }
});
import { c as IlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function CD_(t) {
  if (t !== void 0) return {
    startLineNumber: t,
    startColumn: 1,
    endLineNumber: t,
    endColumn: 1
  };
}
function xlT(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function TD_(t) {
  const e = t?.trim();
  if (!e) return;
  const n = Number.parseInt(e, 10);
  return Number.isNaN(n) ? void 0 : n;
}
function hIc(t) {
  return TD_(t?.querySelector(pIc)?.textContent);
}
function _Bn(t, e) {
  const n = t.closest(C8s);
  if (n) {
    const o = hIc(n);
    if (o !== void 0) return o;
    if (e !== void 0) return;
    for (const a of n.parentElement?.querySelectorAll(C8s) ?? []) {
      const l = hIc(a);
      if (l !== void 0) return l;
    }
  }
  const i = t.closest(xD_);
  if (i && e === void 0) for (const o of i.querySelectorAll(C8s)) {
    const a = hIc(o);
    if (a !== void 0) return a;
  }
  const r = t.closest(ID_);
  if (!r) return;
  const s = Array.from(r.querySelectorAll(pIc)).map(o => TD_(o.textContent));
  if (e === void 0) {
    const o = s.filter(a => a !== void 0);
    return o.length === 0 ? void 0 : r.dataset.type === "removed" ? o[0] : o[o.length - 1];
  }
  if (s.length >= 2) return e === "original" ? s[0] : s[s.length - 1];
  if (s.length === 1) {
    const o = s[0];
    switch (r.dataset.type) {
      case "removed":
        return e === "original" ? o : void 0;
      case "added":
        return e === "modified" ? o : void 0;
      default:
        return e === "modified" ? o : void 0;
    }
  }
}
function ED_(t) {
  const e = IlT(2);
  let n;
  return e[0] !== t ? (n = i => {
    if (!xlT(i)) return;
    const r = i.target,
      s = Vc(r) ? _Bn(r) : void 0;
    s !== void 0 && (i.preventDefault(), i.stopPropagation(), t(s));
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
var ID_,
  pIc,
  C8s,
  xD_,
  F$i = L({
    "diff-line-navigation.react.js"() {
      "use strict";

      E(), qn(), Ri(), ID_ = ".ui-default-diff__line", pIc = ".ui-default-diff__line-number", C8s = ".ui-default-diff__split-cell", xD_ = ".ui-default-diff__split-row";
    }
  });
import { c as AlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as T8s, useState as RlT, useSyncExternalStore as PlT } from "./react-runtime/react/esm-index-production.js";
function AD_(t) {
  const e = AlT(26),
    {
      host: n,
      rowId: i,
      isSubmodule: r,
      onSubmoduleTitleClick: s,
      onToggleAllFilesOpen: o
    } = t,
    a = r === void 0 ? !1 : r;
  let l;
  e[0] !== n ? (l = W => {
    const z = n.onDidChange(W);
    return () => z.dispose();
  }, e[0] = n, e[1] = l) : l = e[1];
  let c;
  e[2] !== n || e[3] !== i ? (c = () => n.getCardOpenState(i), e[2] = n, e[3] = i, e[4] = c) : c = e[4];
  const u = PlT(l, c),
    [d, h] = RlT(null),
    p = T8s(null),
    f = T8s(null),
    g = T8s(void 0);
  let _;
  e[5] !== n || e[6] !== i ? (_ = W => {
    g.current?.dispose(), p.current = W, g.current = W ? n.bindMountedCardElement(i, W) : void 0;
  }, e[5] = n, e[6] = i, e[7] = _) : _ = e[7];
  const b = _,
    y = T8s(void 0);
  let S;
  e[8] !== n || e[9] !== i ? (S = W => {
    y.current?.dispose(), f.current = W, y.current = W ? n.bindCardDiffContentElement(i, W) : void 0;
  }, e[8] = n, e[9] = i, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (w = W => {
    W || h(null);
  }, e[11] = w) : w = e[11];
  const T = w;
  let I;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (I = (W, z) => {
    W.preventDefault(), W.stopPropagation(), h({
      anchor: {
        x: W.clientX,
        y: W.clientY
      },
      lineNumber: z
    });
  }, e[12] = I) : I = e[12];
  const A = I;
  let P;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (P = W => A(W), e[13] = P) : P = e[13];
  const M = P;
  let N;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (N = W => {
    const z = W.target;
    A(W, z instanceof HTMLElement ? _Bn(z) : void 0);
  }, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== u || e[16] !== a || e[17] !== s || e[18] !== o ? (U = W => {
    if (a) {
      W.preventDefault(), s?.();
      return;
    }
    const z = ElT({
      altKey: W.altKey,
      currentOpen: u,
      isSubmodule: !1
    });
    z !== void 0 && o && (W.preventDefault(), o(z));
  }, e[15] = u, e[16] = a, e[17] = s, e[18] = o, e[19] = U) : U = e[19];
  const $ = a || o ? U : void 0;
  let H;
  return e[20] !== d || e[21] !== k || e[22] !== b || e[23] !== u || e[24] !== $ ? (H = {
    isOpen: u,
    contextMenuState: d,
    rootRef: p,
    diffScrollRootRef: f,
    handleRootElementChange: b,
    handleDiffScrollRootChange: k,
    handleDiffContextMenu: O,
    handleTitleContextMenu: M,
    handleContextMenuOpenChange: T,
    titleClickHandler: $
  }, e[20] = d, e[21] = k, e[22] = b, e[23] = u, e[24] = $, e[25] = H) : H = e[25], H;
}
var RD_ = L({
  "use-diff-card-controller.react.js"() {
    "use strict";

    E(), F$i(), w8s();
  }
});
function MlT(t, e) {
  const n = e + 1,
    i = t.querySelectorAll(".ui-default-diff__line");
  for (const r of i) if (_Bn(r) === n) return r.scrollIntoView({
    block: "center",
    behavior: "instant"
  }), !0;
  return !1;
}
var DlT = L({
  "diff-search-navigation.react.js"() {
    "use strict";

    E(), F$i();
  }
});
import { c as NlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffectEvent as LlT, useLayoutEffect as OlT, useSyncExternalStore as FlT } from "./react-runtime/react/esm-index-production.js";
function PD_(t) {
  const e = NlT(18),
    {
      model: n,
      rowId: i,
      isOpen: r,
      diffScrollRootRef: s,
      computeContentOffsetFromCardTopPx: o
    } = t;
  let a, l;
  e[0] !== n ? (a = g => {
    const _ = n.onDidChangeFind(g);
    return () => _.dispose();
  }, l = () => n.getFindSnapshot(), e[0] = n, e[1] = a, e[2] = l) : (a = e[1], l = e[2]);
  const u = FlT(a, l).scrollTarget,
    d = LlT(o),
    h = vWe();
  let p;
  e[3] !== d || e[4] !== s || e[5] !== r || e[6] !== n || e[7] !== h || e[8] !== i || e[9] !== u ? (p = () => {
    if (!u || u.diffKey !== i) return;
    if (!r) {
      n.setCardOpen({
        filePath: i,
        open: !0
      });
      return;
    }
    const g = () => {
        const b = s.current;
        return b && MlT(b, u.lineIndex) ? (n.clearScrollTarget(), !0) : !1;
      },
      _ = () => {
        const b = d(u);
        return b === void 0 ? !1 : (n.scrollRevealOffsetInRow(i, b), n.clearScrollTarget(), !0);
      };
    if (!g()) return h.request(() => {
      g() || _();
    }), () => h.dispose();
  }, e[3] = d, e[4] = s, e[5] = r, e[6] = n, e[7] = h, e[8] = i, e[9] = u, e[10] = p) : p = e[10];
  let f;
  e[11] !== s || e[12] !== r || e[13] !== n || e[14] !== h || e[15] !== i || e[16] !== u ? (f = [n, i, r, u, s, h], e[11] = s, e[12] = r, e[13] = n, e[14] = h, e[15] = i, e[16] = u, e[17] = f) : f = e[17], OlT(p, f);
}
var MD_ = L({
    "use-diff-card-match-reveal.react.js"() {
      "use strict";

      E(), Rt(), DlT();
    }
  }),
  mIc,
  DD_ = L({
    "glass-diff-selection-add-to-chat-service.contract.js"() {
      "use strict";

      E(), kt(), IKg(), mIc = vEs;
    }
  }),
  ND_,
  LD_ = L({
    "glass-diff-selection-add-to-chat-service.js"() {
      "use strict";

      E(), Un(), DD_(), DD_(), ND_ = class {
        constructor() {
          this._seq = 0, this._active = null;
        }
        setActiveHandler(t) {
          const e = ++this._seq;
          return this._active = {
            id: e,
            handler: t
          }, e;
        }
        clearHandler(t) {
          this._active?.id === t && (this._active = null);
        }
        tryExecute() {
          const t = this._active;
          return t ? (t.handler.run(), !0) : !1;
        }
        collectMentions() {
          return this._active?.handler.collectMentions() ?? [];
        }
        hasActiveHandler() {
          return this._active !== null;
        }
      }, Cn(mIc, ND_, 1);
    }
  });
import { c as BlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as UlT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jlT(t) {
  const e = BlT(6),
    {
      activateOnMouseDown: n,
      addToChatKeybindingLabel: i,
      onAddToChat: r,
      onAskInSideChat: s
    } = t,
    o = !!s;
  let a;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o ? (a = UlT($Ns, {
    activateOnMouseDown: n,
    addToChatKeybindingLabel: i,
    "aria-label": "Diff selection actions",
    onAddToChat: r,
    onAskInSideChat: s,
    sideChatAvailable: o
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
var $lT = L({
  "diff-selection-actions-button.react.js"() {
    "use strict";

    E(), HNs();
  }
});
import { c as HlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as WlT, useRef as fIc } from "./react-runtime/react/esm-index-production.js";
import { jsx as GlT } from "./react-runtime/react/esm-jsx-runtime-production.js";