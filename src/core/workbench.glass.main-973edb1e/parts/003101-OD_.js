function OD_(t) {
  const e = HlT(41),
    {
      workspace: n,
      selectionOwnerKey: i,
      onAddToChatFromSelection: r,
      onAskInSideChatFromSelection: s,
      onCollectMentionsFromSelection: o,
      onSelectionActivated: a,
      onSelectionCleared: l,
      variant: c
    } = t,
    u = c === void 0 ? "addOnSelectionEnd" : c,
    d = ji(n, lht),
    h = ji(n, mIc),
    p = Op(mle),
    f = fIc(0),
    g = fIc(null),
    _ = fIc(null);
  let b;
  e[0] !== h || e[1] !== d || e[2] !== l || e[3] !== i ? (b = () => g.current !== null || _.current !== null || f.current !== 0 ? (g.current = null, _.current = null, l?.(i), f.current !== 0 && (h.clearHandler(f.current), f.current = 0), h.hasActiveHandler() || d.deleteContext(XDi.key), !0) : !1, e[0] = h, e[1] = d, e[2] = l, e[3] = i, e[4] = b) : b = e[4];
  const y = b;
  let S;
  e[5] !== y ? (S = () => {
    const G = _.current;
    y() && G?.();
  }, e[5] = y, e[6] = S) : S = e[6];
  const k = S;
  let w;
  e[7] !== k ? (w = () => {
    al().getSelection()?.removeAllRanges(), k();
  }, e[7] = k, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e[9] !== k || e[10] !== T || e[11] !== h || e[12] !== d || e[13] !== r || e[14] !== o ? (I = G => {
    if (G !== null) {
      g.current = G, f.current !== 0 && h.clearHandler(f.current), f.current = h.setActiveHandler({
        run: () => {
          const Y = g.current;
          if (!Y) return;
          const X = _.current ?? T;
          r(Y, X);
        },
        collectMentions: () => {
          const Y = g.current;
          if (!Y || !o) return [];
          const X = _.current ?? T;
          return o(Y, X);
        }
      }), d.setContext(XDi.key, !0);
      return;
    }
    k();
  }, e[9] = k, e[10] = T, e[11] = h, e[12] = d, e[13] = r, e[14] = o, e[15] = I) : I = e[15];
  const A = I;
  let P, M;
  e[16] !== y ? (P = () => () => {
    y();
  }, M = [y], e[16] = y, e[17] = P, e[18] = M) : (P = e[17], M = e[18]), WlT(P, M);
  let N;
  e[19] !== p || e[20] !== r || e[21] !== s ? (N = G => {
    const {
      activateOnMouseDown: Y,
      clearSelection: Q,
      selection: X
    } = G;
    return _.current = Q, GlT(jlT, {
      activateOnMouseDown: Y,
      addToChatKeybindingLabel: p,
      onAskInSideChat: s ? () => s(X, Q) : void 0,
      onAddToChat: () => r(X, Q)
    });
  }, e[19] = p, e[20] = r, e[21] = s, e[22] = N) : N = e[22];
  const O = N;
  let U;
  e[23] !== O ? (U = G => O(G), e[23] = O, e[24] = U) : U = e[24];
  const j = U;
  let $;
  e[25] !== O ? ($ = G => O({
    ...G,
    activateOnMouseDown: !0
  }), e[25] = O, e[26] = $) : $ = e[26];
  const H = $;
  let W;
  e[27] !== r || e[28] !== a || e[29] !== i || e[30] !== u ? (W = G => {
    _.current = G.clearSelection, a?.(i, G.clearSelection), u === "addOnSelectionEnd" && r(G.selection, G.clearSelection);
  }, e[27] = r, e[28] = a, e[29] = i, e[30] = u, e[31] = W) : W = e[31];
  const z = W;
  if (u === "floatingButton") {
    let G;
    return e[32] !== A || e[33] !== z || e[34] !== j || e[35] !== H ? (G = {
      onDiffLineSelectionChange: A,
      onDiffSelectionEnd: z,
      renderDiffSelectionActions: j,
      renderNativeDiffSelectionActions: H
    }, e[32] = A, e[33] = z, e[34] = j, e[35] = H, e[36] = G) : G = e[36], G;
  }
  let K;
  return e[37] !== A || e[38] !== z || e[39] !== H ? (K = {
    onDiffLineSelectionChange: A,
    onDiffSelectionEnd: z,
    renderNativeDiffSelectionActions: H
  }, e[37] = A, e[38] = z, e[39] = H, e[40] = K) : K = e[40], K;
}
var FD_ = L({
  "use-diff-selection-add-to-chat.react.js"() {
    "use strict";

    E(), qn(), Av(), Bm(), Uk(), Yn(), LD_(), rnn(), $lT();
  }
});
import { c as qlT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as E8s, jsxs as BD_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UD_(t) {
  return t.trim().replace(/^@/, "");
}
function zlT(t) {
  const e = UD_(t).split("/")[0];
  return e !== void 0 && HD_.test(e) ? e : void 0;
}
function jD_(t, e) {
  if (!e || lI(e) === void 0) return;
  const n = zlT(t);
  return n === void 0 ? void 0 : `https://github.com/${n}.png?size=40`;
}
function VlT(t) {
  const e = UD_(t),
    n = e.split("/"),
    i = n[n.length - 1] ?? e,
    r = i.split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return (r.length >= 2 ? `${r[0]?.[0] ?? ""}${r[1]?.[0] ?? ""}` : i.slice(0, 2)).toUpperCase();
}
function KlT(t) {
  const e = qlT(29),
    {
      owners: n,
      prUrl: i
    } = t;
  if (n.length === 0) return null;
  let r, s, o, a, l, c, u, d;
  if (e[0] !== n || e[1] !== i) {
    const g = n.slice(0, $D_);
    s = n.length - g.length;
    let _;
    e[10] !== n ? (_ = n.join(", "), e[10] = n, e[11] = _) : _ = e[11];
    const b = `Code owners: ${_}`;
    r = Cs, e[12] !== b ? (u = E8s(to, {
      title: b
    }), e[12] = b, e[13] = u) : u = e[13], d = "top", o = b, a = "codeowners-facepile", l = "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-xymvpz";
    let y;
    e[14] !== i ? (y = (S, k) => E8s("span", {
      "data-codeowners-avatar": !0,
      ...(k === 0 ? {
        className: "glass-1n2onr6 glass-3nfvp2 glass-1i4c3av glass-3553bd glass-1vjfegm"
      } : k === 1 ? {
        className: "glass-1n2onr6 glass-3nfvp2 glass-1i4c3av glass-3553bd glass-htitgo glass-2450tk"
      } : {
        className: "glass-1n2onr6 glass-3nfvp2 glass-1i4c3av glass-3553bd glass-zkaem6 glass-2450tk"
      }),
      children: E8s(rG, {
        alt: S,
        fallback: VlT(S),
        size: "sm",
        src: jD_(S, i)
      })
    }, S), e[14] = i, e[15] = y) : y = e[15], c = g.map(y), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9];
  let h;
  e[16] !== s ? (h = s > 0 ? BD_("span", {
    "data-codeowners-overflow": !0,
    className: "glass-3nfvp2 glass-6s0dn4 glass-7cu23a glass-1e4uaio glass-11wthnw glass-20ajya glass-o5v014 glass-ss6m8b",
    children: ["+", s]
  }) : null, e[16] = s, e[17] = h) : h = e[17];
  let p;
  e[18] !== o || e[19] !== a || e[20] !== l || e[21] !== c || e[22] !== h ? (p = BD_("span", {
    "aria-label": o,
    "data-component": a,
    className: l,
    children: [c, h]
  }), e[18] = o, e[19] = a, e[20] = l, e[21] = c, e[22] = h, e[23] = p) : p = e[23];
  let f;
  return e[24] !== r || e[25] !== u || e[26] !== d || e[27] !== p ? (f = E8s(r, {
    content: u,
    placement: d,
    children: p
  }), e[24] = r, e[25] = u, e[26] = d, e[27] = p, e[28] = f) : f = e[28], f;
}
var $D_,
  HD_,
  WD_ = L({
    "codeowners-facepile.react.js"() {
      "use strict";

      E(), Rt(), zo(), $D_ = 3, HD_ = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
    }
  });
function YlT(t) {
  return oac(_6e(t)) === "image" ? "image" : void 0;
}
function XlT(t) {
  return t.isOpen ? t.hasPreview ? {
    kind: "terminalMedia",
    mediaKind: "image"
  } : {
    kind: "terminalMedia",
    mediaKind: "binary"
  } : {
    kind: "collapsed"
  };
}
function QlT(t) {
  return t.isImage ? !1 : t.showDiff && !t.hasDiffContent && !t.isRenameWithoutChanges && !t.withheldLargeDiff;
}
function ZlT(t) {
  return t === "deleted" ? "Image deleted" : "Binary file not shown";
}
var JlT = L({
  "pr-diff-card-media.js"() {
    "use strict";

    E(), tB(), P2t();
  }
});
function ecT(t) {
  if (t.status === "deleted") return;
  const e = t.headSha?.trim();
  return e && e.length > 0 ? e : void 0;
}
function tcT(t) {
  return t.enabled ? (t.prUrl?.trim().length ?? 0) > 0 && (t.remoteCommit?.trim().length ?? 0) > 0 ? "remote-only" : "local-then-remote" : "none";
}
function GD_(t) {
  if (!(t.contentBase64.length === 0 || t.maxBytes < 0)) try {
    const e = P3(t.contentBase64).buffer;
    return e.byteLength > t.maxBytes ? void 0 : e;
  } catch {
    return;
  }
}
var gIc,
  vIc = L({
    "pr-diff-card-remote-image.js"() {
      "use strict";

      E(), za(), gIc = 5 * 1024 * 1024;
    }
  });
async function ncT(t) {
  if (t.signal.aborted) throw xde("Pull request file context fetch aborted");
  const [e, n] = await Promise.all([t.pullRequestRepositoryService.fetchPullRequestFileContentsOnce({
    prUrl: t.prUrl,
    path: t.originalPath,
    ref: t.baseSha,
    maxBytes: t.maxBytes
  }, {
    signal: t.signal
  }), t.pullRequestRepositoryService.fetchPullRequestFileContentsOnce({
    prUrl: t.prUrl,
    path: t.modifiedPath,
    ref: t.headSha,
    maxBytes: t.maxBytes
  }, {
    signal: t.signal
  })]);
  if (t.signal.aborted) throw xde("Pull request file context fetch aborted");
  if (e.status !== "ok" || n.status !== "ok") return {
    kind: "unavailable"
  };
  const i = qD_(e.contentBase64, t.maxBytes),
    r = qD_(n.contentBase64, t.maxBytes);
  return i === void 0 || r === void 0 ? {
    kind: "unavailable"
  } : Art(i, VWe) || Art(r, VWe) ? {
    kind: "unavailable"
  } : {
    kind: "ready",
    originalContent: i,
    modifiedContent: r
  };
}
function qD_(t, e) {
  const n = GD_({
    contentBase64: t,
    maxBytes: e
  });
  return n ? Ar.wrap(n).toString() : void 0;
}
var icT = L({
  "pr-diff-file-context-load.js"() {
    "use strict";

    E(), Rt(), bi(), za(), vIc();
  }
});
import { c as rcT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as scT } from "./react-runtime/react/esm-index-production.js";
function ocT(t) {
  if (t.diff.status !== "modified" && t.diff.status !== "renamed") return;
  const {
      prUrl: e,
      baseSha: n,
      headSha: i
    } = t,
    r = t.diff.fullPath,
    s = t.diff.status === "renamed" ? t.diff.renamedFromPath : r;
  if (!(!e || !n || !i || !s || !r)) return {
    prUrl: e,
    baseSha: n,
    headSha: i,
    originalPath: s,
    modifiedPath: r
  };
}
function acT(t) {
  const e = rcT(22),
    n = Qe(_Me),
    i = ocT(t),
    [r, s] = scT(!1),
    o = i ? Bk.fileContext({
      ...i,
      maxBytes: TOs
    }) : [...Bk.all, "fileContext", "disabled"];
  let a;
  e[0] !== i || e[1] !== n ? (a = i ? w => {
    const {
      signal: T
    } = w;
    return ncT({
      ...i,
      maxBytes: TOs,
      pullRequestRepositoryService: n,
      signal: T
    });
  } : xNn, e[0] = i, e[1] = n, e[2] = a) : a = e[2];
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = rS(2), e[3] = l) : l = e[3];
  let c;
  e[4] !== r || e[5] !== o || e[6] !== a ? (c = {
    queryKey: o,
    queryFn: a,
    enabled: r,
    retry: l,
    staleTime: Number.POSITIVE_INFINITY
  }, e[4] = r, e[5] = o, e[6] = a, e[7] = c) : c = e[7];
  const u = em(c, G1),
    {
      isError: d,
      isFetching: h,
      refetch: p
    } = u;
  let f;
  e[8] !== d || e[9] !== h || e[10] !== p || e[11] !== s ? (f = () => {
    s(!0), !h && d && p();
  }, e[8] = d, e[9] = h, e[10] = p, e[11] = s, e[12] = f) : f = e[12];
  const g = f;
  let _;
  e[13] !== i || e[14] !== d || e[15] !== h || e[16] !== u.data?.kind ? (_ = i ? jQh({
    unavailable: u.data?.kind === "unavailable",
    loading: h,
    failed: d
  }) : "unavailable", e[13] = i, e[14] = d, e[15] = h, e[16] = u.data?.kind, e[17] = _) : _ = e[17];
  const b = _,
    y = u.data?.kind === "ready" ? u.data : void 0,
    S = b !== "unavailable" ? g : void 0;
  let k;
  return e[18] !== b || e[19] !== y || e[20] !== S ? (k = {
    contents: y,
    onRequestExpandUnchanged: S,
    fetchState: b
  }, e[18] = b, e[19] = y, e[20] = S, e[21] = k) : k = e[21], k;
}
var lcT = L({
  "use-pr-diff-file-context.react.js"() {
    "use strict";

    E(), Rt(), xh(), Q4e(), pf(), Yn(), itn(), Ame(), FDe(), icT();
  }
});
async function ccT(t) {
  return t.source === "remote-only" ? zD_(t) : (await ucT(t)) ?? (await zD_(t));
}
async function ucT(t) {
  if (!t.signal.aborted) try {
    try {
      const n = await t.fileService.stat(t.fileUri);
      if (n.size !== void 0 && n.size > t.localMaxBytes) return;
    } catch {}
    if (t.signal.aborted) return;
    const e = await t.fileService.readFile(t.fileUri);
    return t.signal.aborted ? void 0 : e.value.buffer;
  } catch {
    return;
  }
}
async function zD_(t) {
  if (!(!t.prUrl || !t.remoteCommit || t.signal.aborted)) try {
    const e = await t.pullRequestRepositoryService.fetchPullRequestFileContentsOnce({
      prUrl: t.prUrl,
      path: t.path,
      ref: t.remoteCommit,
      maxBytes: gIc
    }, {
      signal: t.signal
    });
    return t.signal.aborted || e.status !== "ok" || !e.contentBase64 ? void 0 : GD_({
      contentBase64: e.contentBase64,
      maxBytes: gIc
    });
  } catch {
    return;
  }
}
var dcT = L({
  "pr-diff-card-image-load.js"() {
    "use strict";

    E(), vIc();
  }
});
import { c as hcT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as pcT, useState as VD_ } from "./react-runtime/react/esm-index-production.js";
function mcT(t) {
  const e = hcT(33);
  let n, i;
  e[0] !== t.enabled || e[1] !== t.headSha || e[2] !== t.prUrl || e[3] !== t.status ? (n = ecT({
    status: t.status,
    headSha: t.headSha
  }), i = tcT({
    enabled: t.enabled,
    prUrl: t.prUrl,
    remoteCommit: n
  }), e[0] = t.enabled, e[1] = t.headSha, e[2] = t.prUrl, e[3] = t.status, e[4] = n, e[5] = i) : (n = e[4], i = e[5]);
  const r = i,
    [s, o] = VD_(null);
  let a;
  e[6] !== t.fileService || e[7] !== t.fileUri || e[8] !== t.headSha || e[9] !== t.localMaxBytes || e[10] !== t.path || e[11] !== t.prUrl || e[12] !== t.pullRequestRepositoryService || e[13] !== t.status || e[14] !== n || e[15] !== r ? (a = {
    generation: 0,
    source: r,
    fileUri: t.fileUri,
    path: t.path,
    prUrl: t.prUrl,
    headSha: t.headSha,
    localMaxBytes: t.localMaxBytes,
    status: t.status,
    remoteCommit: n,
    fileService: t.fileService,
    pullRequestRepositoryService: t.pullRequestRepositoryService
  }, e[6] = t.fileService, e[7] = t.fileUri, e[8] = t.headSha, e[9] = t.localMaxBytes, e[10] = t.path, e[11] = t.prUrl, e[12] = t.pullRequestRepositoryService, e[13] = t.status, e[14] = n, e[15] = r, e[16] = a) : a = e[16];
  const [l, c] = VD_(a);
  (l.source !== r || l.fileUri !== t.fileUri || l.path !== t.path || l.prUrl !== t.prUrl || l.headSha !== t.headSha || l.localMaxBytes !== t.localMaxBytes || l.status !== t.status || l.remoteCommit !== n || l.fileService !== t.fileService || l.pullRequestRepositoryService !== t.pullRequestRepositoryService) && (c({
    generation: l.generation + 1,
    source: r,
    fileUri: t.fileUri,
    path: t.path,
    prUrl: t.prUrl,
    headSha: t.headSha,
    localMaxBytes: t.localMaxBytes,
    status: t.status,
    remoteCommit: n,
    fileService: t.fileService,
    pullRequestRepositoryService: t.pullRequestRepositoryService
  }), s !== null && o(null));
  const u = l.generation;
  let d, h;
  if (e[17] !== t.fileService || e[18] !== t.fileUri || e[19] !== t.localMaxBytes || e[20] !== t.path || e[21] !== t.prUrl || e[22] !== t.pullRequestRepositoryService || e[23] !== u || e[24] !== n || e[25] !== r ? (d = () => {
    if (r === "none") return;
    const f = new AbortController();
    let g;
    const _ = u;
    return (async () => {
      const b = await ccT({
        source: r,
        fileUri: t.fileUri,
        fileService: t.fileService,
        localMaxBytes: t.localMaxBytes,
        prUrl: t.prUrl,
        path: t.path,
        remoteCommit: n,
        pullRequestRepositoryService: t.pullRequestRepositoryService,
        signal: f.signal
      });
      if (f.signal.aborted) return;
      if (!b) {
        o({
          generation: _,
          status: "empty"
        });
        return;
      }
      const y = _6e(t.path) ?? "application/octet-stream",
        S = new Blob([Uint8Array.from(b)], {
          type: y
        }),
        k = URL.createObjectURL(S);
      if (f.signal.aborted) {
        URL.revokeObjectURL(k);
        return;
      }
      g = k, o({
        generation: _,
        status: "ready",
        objectUrl: k
      });
    })(), () => {
      f.abort(), g && URL.revokeObjectURL(g);
    };
  }, h = [t.fileService, t.fileUri, t.localMaxBytes, t.path, t.prUrl, t.pullRequestRepositoryService, u, n, r], e[17] = t.fileService, e[18] = t.fileUri, e[19] = t.localMaxBytes, e[20] = t.path, e[21] = t.prUrl, e[22] = t.pullRequestRepositoryService, e[23] = u, e[24] = n, e[25] = r, e[26] = d, e[27] = h) : (d = e[26], h = e[27]), pcT(d, h), r === "none") {
    let f;
    return e[28] === Symbol.for("react.memo_cache_sentinel") ? (f = {
      status: "idle"
    }, e[28] = f) : f = e[28], f;
  }
  if (s === null || s.generation !== u) {
    let f;
    return e[29] === Symbol.for("react.memo_cache_sentinel") ? (f = {
      status: "loading"
    }, e[29] = f) : f = e[29], f;
  }
  let p;
  return e[30] !== s.objectUrl || e[31] !== s.status ? (p = s.status === "ready" ? {
    status: "ready",
    objectUrl: s.objectUrl
  } : {
    status: "empty"
  }, e[30] = s.objectUrl, e[31] = s.status, e[32] = p) : p = e[32], p;
}
var fcT = L({
  "use-pr-diff-image-preview.react.js"() {
    "use strict";

    E(), tB(), dcT(), vIc();
  }
});
import { c as KD_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as gcT, useCallback as sfe, useEffect as YD_, useLayoutEffect as XD_, useMemo as bBn, useState as _Ic } from "./react-runtime/react/esm-index-production.js";
import { jsx as bXe, Fragment as vcT, jsxs as _cT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QD_(t) {
  return t.replace(/\r\n?/g, `
`);
}
function ZD_(t) {
  return t.endsWith(`
`) ? t.slice(0, -1) : t;
}
function JD_(t, e) {
  const n = QD_(t),
    i = QD_(e),
    r = n.endsWith(`
`),
    s = i.endsWith(`
`);
  return r === s ? {
    originalContent: n,
    modifiedContent: i
  } : {
    originalContent: r ? ZD_(n) : n,
    modifiedContent: s ? ZD_(i) : i
  };
}
function bcT(t) {
  let e = !1;
  const n = [],
    i = [];
  let r = [],
    s = [];
  const o = () => {
    r.length > 0 && (n.push(r), r = []), s.length > 0 && (i.push(s), s = []);
  };
  for (const a of t) {
    if (a.isSyntheticUnchanged) {
      e = !0, o();
      continue;
    }
    const l = a.originalTokenLineNumber ?? a.originalLineNumber,
      c = a.modifiedTokenLineNumber ?? a.modifiedLineNumber;
    a.type !== "added" && l !== void 0 && r.push({
      tokenKey: `orig:${l}`,
      content: a.content
    }), a.type !== "removed" && c !== void 0 && s.push({
      tokenKey: `mod:${c}`,
      content: a.content
    });
  }
  return o(), {
    hasSyntheticGaps: e,
    originalGroups: n,
    modifiedGroups: i
  };
}
function ycT(t, e, n, i) {
  const r = KD_(12),
    [s, o] = _Ic();
  let a;
  r[0] !== t.lines ? (a = bcT(t.lines), r[0] = t.lines, r[1] = a) : a = r[1];
  const l = a,
    c = i && l.hasSyntheticGaps,
    u = c && s !== void 0 && s.language === e && s.modifiedGroups === l.modifiedGroups && s.originalGroups === l.originalGroups ? s.tokens : yIc;
  let d, h;
  r[2] !== l.modifiedGroups || r[3] !== l.originalGroups || r[4] !== e || r[5] !== n || r[6] !== c ? (d = () => {
    if (!c || !n) return;
    let f = !1;
    const g = async (_, b) => {
      for (const y of _) {
        const S = y.map(kcT).join(`
`),
          k = y.map(ScT),
          w = await n({
            language: e,
            text: S,
            lineNumbers: k
          });
        for (let T = 0; T < y.length; T++) b.set(y[T].tokenKey, w.get(T + 1) ?? [{
          content: y[T].content,
          col: 0
        }]);
      }
    };
    return (async () => {
      const _ = new Map();
      await Promise.all([g(l.originalGroups, _), g(l.modifiedGroups, _)]), f || o({
        language: e,
        modifiedGroups: l.modifiedGroups,
        originalGroups: l.originalGroups,
        tokens: _
      });
    })().catch(() => {
      f || o({
        language: e,
        modifiedGroups: l.modifiedGroups,
        originalGroups: l.originalGroups,
        tokens: yIc
      });
    }), () => {
      f = !0;
    };
  }, h = [l.modifiedGroups, l.originalGroups, e, n, c], r[2] = l.modifiedGroups, r[3] = l.originalGroups, r[4] = e, r[5] = n, r[6] = c, r[7] = d, r[8] = h) : (d = r[7], h = r[8]), YD_(d, h);
  let p;
  return r[9] !== u || r[10] !== c ? (p = {
    lineTokens: u,
    shouldUse: c
  }, r[9] = u, r[10] = c, r[11] = p) : p = r[11], p;
}
function ScT(t, e) {
  return e + 1;
}
function kcT(t) {
  return t.content;
}
function wcT(t, e) {
  const n = KD_(21),
    {
      allowLineLimitDiffComputation: i,
      enabled: r,
      ignoreWhitespace: s
    } = e;
  let o;
  e: {
    if (!r) {
      let p;
      n[0] !== t.additions || n[1] !== t.deletions ? (p = {
        diffResult: bIc,
        additions: t.additions,
        deletions: t.deletions,
        skippedDueToLineLimit: !1,
        hasComputedDiff: !1
      }, n[0] = t.additions, n[1] = t.deletions, n[2] = p) : p = n[2], o = p;
      break e;
    }
    let a;
    n[3] !== i || n[4] !== t.modifiedContent || n[5] !== t.originalContent || n[6] !== t.precomputedDiff ? (a = !i && _7i({
      precomputedDiff: t.precomputedDiff,
      originalContent: t.originalContent,
      modifiedContent: t.modifiedContent
    }), n[3] = i, n[4] = t.modifiedContent, n[5] = t.originalContent, n[6] = t.precomputedDiff, n[7] = a) : a = n[7];
    const l = a;
    let c, u, d;
    if (n[8] !== t.modifiedContent || n[9] !== t.originalContent || n[10] !== t.precomputedDiff || n[11] !== s || n[12] !== l) {
      if (l) d = bIc;else if (t.precomputedDiff) d = s ? O9r(t.precomputedDiff.lines) : t.precomputedDiff;else {
        const {
          originalContent: p,
          modifiedContent: f
        } = JD_(t.originalContent, t.modifiedContent);
        d = p2e(p, f, {
          ignoreWhitespace: s
        });
      }
      c = 0, u = 0;
      for (const p of d.lines) p.type === "added" ? c++ : p.type === "removed" && u++;
      n[8] = t.modifiedContent, n[9] = t.originalContent, n[10] = t.precomputedDiff, n[11] = s, n[12] = l, n[13] = c, n[14] = u, n[15] = d;
    } else c = n[13], u = n[14], d = n[15];
    let h;
    n[16] !== c || n[17] !== u || n[18] !== d || n[19] !== l ? (h = {
      diffResult: d,
      additions: c,
      deletions: u,
      skippedDueToLineLimit: l,
      hasComputedDiff: !0
    }, n[16] = c, n[17] = u, n[18] = d, n[19] = l, n[20] = h) : h = n[20], o = h;
  }
  return o;
}