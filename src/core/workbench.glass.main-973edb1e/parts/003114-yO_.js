function yO_(t) {
  const e = eHi(31),
    {
      filePaths: n,
      scope: i,
      comparisonMode: r,
      subPath: s,
      allChangesStatsByPath: o,
      rowHeightFactsSeedByPath: a,
      providedFileChangesByPath: l
    } = t,
    c = r === void 0 ? "scoped" : r,
    {
      workspace: u,
      isResizing: d
    } = _f(),
    {
      code: h
    } = h4n();
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    key: Uh.EDITOR_PREFERENCES,
    defaultValue: jle,
    decode: pye
  }, e[0] = p) : p = e[0];
  const [f] = bN(p),
    g = jo(d),
    _ = ji(u, g8s),
    b = ji(u, iq);
  let y;
  e[1] !== i || e[2] !== s || e[3] !== _ ? (y = _.getVirtualizer({
    scope: i,
    subPath: s
  }), e[1] = i, e[2] = s, e[3] = _, e[4] = y) : y = e[4];
  const S = y;
  let k, w;
  e[5] !== c || e[6] !== n || e[7] !== i || e[8] !== s || e[9] !== _ || e[10] !== S ? (k = () => {
    _.syncView({
      scope: i,
      subPath: s
    }), S.setFilePaths(n), S.setViewId(`${i}:${c}:${s ?? ""}`);
  }, w = [n, i, c, s, _, S], e[5] = c, e[6] = n, e[7] = i, e[8] = s, e[9] = _, e[10] = S, e[11] = k, e[12] = w) : (k = e[11], w = e[12]), AgT(k, w);
  const T = jo(S);
  let I, A;
  e[13] !== T ? (I = () => {
    T.current.restoreScrollAnchor();
  }, A = [T], e[13] = T, e[14] = I, e[15] = A) : (I = e[14], A = e[15]), xgT(I, A);
  let P;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    rootMargin: m8s
  }, e[16] = P) : P = e[16];
  const {
      intersectionObserver: M,
      setRootRef: N
    } = Uvi(P),
    [O, U] = RgT(null),
    j = bO_(null),
    $ = f.diffViewMode ?? "unified",
    H = f.diffIgnoreWhitespace ?? !1;
  for (const re of n) {
    const se = a?.get(re) ?? LgT(re, o?.get(re)),
      oe = o?.get(re),
      le = l?.get(re),
      ce = qme(c) ? oe?.additions ?? se.additions : se.additions,
      ae = qme(c) ? oe?.deletions ?? se.deletions : se.deletions,
      de = O$i(se.status) ? !1 : H,
      ue = le !== void 0 ? {
        kind: "renderable"
      } : b.classifyDiffRenderability({
        scope: i,
        filePath: re,
        subPath: s,
        comparisonMode: c,
        allChangesStats: qme(c) ? oe : void 0
      }),
      pe = ue.kind === "renderable" ? void 0 : ue.reason,
      me = WEc({
        additions: ce,
        deletions: ae,
        status: se.status,
        isBinary: se.isBinary,
        isSubmodule: se.isSubmodule,
        byteSize: se.byteSize,
        predictedPlaceholderReason: pe,
        classification: ue.kind === "deferred" ? `${ue.kind}:${ue.reason}` : ue.kind,
        ignoreWhitespace: de,
        wordWrap: f.diffWordWrap ?? !1
      });
    S.registerFacts({
      filePath: re,
      isOpen: S.getCardOpenState(re),
      additions: ce,
      deletions: ae,
      status: se.status,
      isBinary: se.isBinary,
      byteSize: se.byteSize,
      predictedPlaceholderReason: pe,
      lineHeightPx: h.lineHeightPx,
      widthBand: f8s(O?.clientWidth ?? 0),
      comparisonMode: c,
      viewMode: NgT(se.status, $),
      wordWrap: f.diffWordWrap ?? !1,
      contentVersion: me
    });
  }
  let W;
  e[17] !== N || e[18] !== S ? (W = re => {
    const se = re?.viewportElement ?? null;
    j.current = se, U(se), N(se), S.onViewportChanged(se ?? void 0);
  }, e[17] = N, e[18] = S, e[19] = W) : W = e[19];
  const z = W;
  let K;
  e[20] !== g || e[21] !== O ? (K = re => {
    if (!O) return OgT;
    const se = new ResizeObserver(() => {
      g.current || re();
    });
    return se.observe(O), () => {
      se.disconnect();
    };
  }, e[20] = g, e[21] = O, e[22] = K) : K = e[22];
  const G = K;
  let Y;
  e[23] !== O?.clientHeight ? (Y = () => O?.clientHeight ?? 0, e[23] = O?.clientHeight, e[24] = Y) : Y = e[24];
  const X = PgT(G, Y);
  let ee;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (ee = {
    "--diff-card-scroll-padding-px": `${pBn}px`
  }, e[25] = ee) : ee = e[25];
  const te = ee;
  let ie;
  return e[26] !== M || e[27] !== z || e[28] !== X || e[29] !== S ? (ie = {
    intersectionObserver: M,
    listStyle: te,
    setScrollAreaRef: z,
    viewportElementRef: j,
    viewportHeight: X,
    virtualizer: S
  }, e[26] = M, e[27] = z, e[28] = X, e[29] = S, e[30] = ie) : ie = e[30], ie;
}
function OgT() {}
function SO_() {
  const t = eHi(3),
    e = bO_(null);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = (a, l) => {
    const c = e.current;
    c && c.filePath !== a && c.clearSelection(), e.current = {
      filePath: a,
      clearSelection: l
    };
  }, t[0] = n) : n = t[0];
  const i = n;
  let r;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = a => {
    e.current?.filePath === a && (e.current = null);
  }, t[1] = r) : r = t[1];
  const s = r;
  let o;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    handleSelectionActivated: i,
    handleSelectionCleared: s
  }, t[2] = o) : o = t[2], o;
}
function kO_(t, e, n, i) {
  const r = i?.get(t) ?? e;
  return qme(n) ? e : r === "partial" ? "unstaged" : r;
}
function wO_(t, e, n, i) {
  return qme(n) ? (i?.get(t) ?? e) === "staged" ? "staged" : "unstaged" : void 0;
}
function FgT(t) {
  return t.editorPanelFullscreen;
}
var Bht,
  Dxc,
  CO_,
  TO_,
  EO_,
  BgT = L({
    "local-diff-list-view.react.js"() {
      "use strict";

      E(), Rt(), F_(), pu(), HF(), p4n(), F0(), Yn(), fBn(), JX(), tPt(), Dht(), XEc(), fme(), w8s(), _3_(), Xg(), EgT(), q8s(), Bht = {
        listRoot: {
          kzqmXN: "glass-h8yej3",
          kZKoxP: "glass-5yr21d",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        listViewport: {
          kSOgLn: "glass-1xzczws",
          $$css: !0
        },
        listContent: {
          kVAEAm: "glass-1n2onr6",
          kzqmXN: "glass-h8yej3",
          kB7OPa: "glass-9f619",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-1egpv2n",
          kZCmMZ: "glass-1c1uobl",
          $$css: !0
        },
        listContentFullscreen: {
          kGO01o: "glass-1l0t4pe",
          $$css: !0
        }
      }, Dxc = 24, CO_ = Mxc(function (e) {
        const n = eHi(80),
          {
            isActive: i,
            filePaths: r,
            scope: s,
            comparisonMode: o,
            allChangesStatsByPath: a,
            rowHeightFactsSeedByPath: l,
            selectedFilePaths: c,
            indeterminateFilePaths: u,
            shouldApplyKeyboardNavMinHeight: d,
            onCopyPath: h,
            onDiscard: p,
            onFileSelectedChange: f,
            onToggleAllFilesOpen: g,
            onMouseMove: _,
            onEnterSubmodule: b,
            subPath: y,
            submoduleCommitRanges: S,
            fileScopeMap: k,
            findCommandBridgeEnabled: w,
            hideStageControls: T,
            diffSearchMatchSummaryByPath: I,
            providedFileChangesByPath: A,
            isFullscreen: P
          } = e,
          M = o === void 0 ? "scoped" : o;
        let N;
        n[0] !== a || n[1] !== M || n[2] !== r || n[3] !== A || n[4] !== l || n[5] !== s || n[6] !== y ? (N = {
          comparisonMode: M,
          filePaths: r,
          allChangesStatsByPath: a,
          rowHeightFactsSeedByPath: l,
          providedFileChangesByPath: A,
          scope: s,
          subPath: y
        }, n[0] = a, n[1] = M, n[2] = r, n[3] = A, n[4] = l, n[5] = s, n[6] = y, n[7] = N) : N = n[7];
        const {
            intersectionObserver: O,
            listStyle: U,
            setScrollAreaRef: j,
            viewportElementRef: $,
            viewportHeight: H,
            virtualizer: W
          } = yO_(N),
          {
            handleSelectionActivated: z,
            handleSelectionCleared: K
          } = SO_();
        let G;
        n[8] !== c ? (G = new Set(c), n[8] = c, n[9] = G) : G = n[9];
        const Y = G;
        let Q;
        n[10] !== u ? (Q = new Set(u), n[10] = u, n[11] = Q) : Q = n[11];
        const X = Q;
        let ee;
        n[12] !== r ? (ee = r.at(-1), n[12] = r, n[13] = ee) : ee = n[13];
        const te = ee,
          ie = G8s();
        xIc(ie, w);
        let re;
        n[14] !== w || n[15] !== ie || n[16] !== $ ? (re = iin(AIc, {
          commandBridgeEnabled: w,
          highlightContainerRef: $,
          model: ie
        }), n[14] = w, n[15] = ie, n[16] = $, n[17] = re) : re = n[17];
        const se = P && Bht.listContentFullscreen;
        let oe;
        n[18] !== se ? (oe = [Bht.listContent, se], n[18] = se, n[19] = oe) : oe = n[19];
        let le;
        if (n[20] !== a || n[21] !== M || n[22] !== I || n[23] !== r || n[24] !== k || n[25] !== z || n[26] !== K || n[27] !== T || n[28] !== X || n[29] !== O || n[30] !== i || n[31] !== te || n[32] !== h || n[33] !== p || n[34] !== b || n[35] !== f || n[36] !== g || n[37] !== A || n[38] !== s || n[39] !== Y || n[40] !== d || n[41] !== y || n[42] !== S || n[43] !== H || n[44] !== W) {
          let de;
          n[46] !== a || n[47] !== M || n[48] !== I || n[49] !== k || n[50] !== z || n[51] !== K || n[52] !== T || n[53] !== X || n[54] !== O || n[55] !== i || n[56] !== te || n[57] !== h || n[58] !== p || n[59] !== b || n[60] !== f || n[61] !== g || n[62] !== A || n[63] !== s || n[64] !== Y || n[65] !== d || n[66] !== y || n[67] !== S || n[68] !== H || n[69] !== W ? (de = ue => iin(Pxc, {
            allChangesStats: a?.get(ue),
            commitRange: S?.get(ue),
            comparisonMode: M,
            diffSearchMatchSummary: I?.get(ue),
            filePath: ue,
            hideStageControls: T,
            intersectionObserver: O,
            isActive: i,
            isIndeterminate: X.has(ue),
            isSelected: Y.has(ue),
            minHeight: d && ue === te ? Math.max(0, H - pBn - Dxc) : void 0,
            onCopyPath: h,
            onDiscard: p,
            onEnterSubmodule: b,
            onFileSelectedChange: f,
            onSelectionActivated: z,
            onSelectionCleared: K,
            onToggleAllFilesOpen: g,
            providedFileChange: A?.get(ue),
            mediaScope: wO_(ue, s, M, k),
            scope: kO_(ue, s, M, k),
            subPath: y,
            virtualizer: W
          }, `${s}-${M}-${y ?? ""}-${ue}`), n[46] = a, n[47] = M, n[48] = I, n[49] = k, n[50] = z, n[51] = K, n[52] = T, n[53] = X, n[54] = O, n[55] = i, n[56] = te, n[57] = h, n[58] = p, n[59] = b, n[60] = f, n[61] = g, n[62] = A, n[63] = s, n[64] = Y, n[65] = d, n[66] = y, n[67] = S, n[68] = H, n[69] = W, n[70] = de) : de = n[70], le = r.map(de), n[20] = a, n[21] = M, n[22] = I, n[23] = r, n[24] = k, n[25] = z, n[26] = K, n[27] = T, n[28] = X, n[29] = O, n[30] = i, n[31] = te, n[32] = h, n[33] = p, n[34] = b, n[35] = f, n[36] = g, n[37] = A, n[38] = s, n[39] = Y, n[40] = d, n[41] = y, n[42] = S, n[43] = H, n[44] = W, n[45] = le;
        } else le = n[45];
        let ce;
        n[71] !== U || n[72] !== _ || n[73] !== j || n[74] !== oe || n[75] !== le ? (ce = iin(Uf, {
          contentStyle: oe,
          "data-component": "local-diff-list",
          onMouseMove: _,
          ref: j,
          rootStyle: Bht.listRoot,
          scrollPadding: 0,
          style: U,
          viewportStyle: Bht.listViewport,
          children: le
        }), n[71] = U, n[72] = _, n[73] = j, n[74] = oe, n[75] = le, n[76] = ce) : ce = n[76];
        let ae;
        return n[77] !== re || n[78] !== ce ? (ae = DgT(MgT, {
          children: [re, ce]
        }), n[77] = re, n[78] = ce, n[79] = ae) : ae = n[79], ae;
      }), TO_ = Mxc(function (e) {
        const n = eHi(51),
          {
            isActive: i,
            filePaths: r,
            scope: s,
            comparisonMode: o,
            allChangesStatsByPath: a,
            rowHeightFactsSeedByPath: l,
            selectedFilePaths: c,
            indeterminateFilePaths: u,
            shouldApplyKeyboardNavMinHeight: d,
            onCopyPath: h,
            onDiscard: p,
            onFileSelectedChange: f,
            onToggleAllFilesOpen: g,
            onMouseMove: _,
            onEnterSubmodule: b,
            subPath: y,
            submoduleCommitRanges: S,
            fileScopeMap: k,
            findCommandBridgeEnabled: w,
            hideStageControls: T,
            diffSearchMatchSummaryByPath: I,
            providedFileChangesByPath: A,
            isFullscreen: P
          } = e,
          M = o === void 0 ? "scoped" : o;
        let N;
        n[0] !== a || n[1] !== M || n[2] !== r || n[3] !== A || n[4] !== l || n[5] !== s || n[6] !== y ? (N = {
          comparisonMode: M,
          filePaths: r,
          allChangesStatsByPath: a,
          rowHeightFactsSeedByPath: l,
          providedFileChangesByPath: A,
          scope: s,
          subPath: y
        }, n[0] = a, n[1] = M, n[2] = r, n[3] = A, n[4] = l, n[5] = s, n[6] = y, n[7] = N) : N = n[7];
        const {
            intersectionObserver: O,
            listStyle: U,
            setScrollAreaRef: j,
            viewportHeight: $,
            virtualizer: H
          } = yO_(N),
          {
            handleSelectionActivated: W,
            handleSelectionCleared: z
          } = SO_();
        let K;
        n[8] !== c ? (K = new Set(c), n[8] = c, n[9] = K) : K = n[9];
        const G = K;
        let Y;
        n[10] !== u ? (Y = new Set(u), n[10] = u, n[11] = Y) : Y = n[11];
        const Q = Y;
        let X;
        n[12] !== r ? (X = r.at(-1), n[12] = r, n[13] = X) : X = n[13];
        const ee = X,
          te = G8s();
        let ie;
        n[14] !== ee || n[15] !== d || n[16] !== $ ? (ie = de => d && de.id === ee ? Math.max(0, $ - pBn - Dxc) : void 0, n[14] = ee, n[15] = d, n[16] = $, n[17] = ie) : ie = n[17];
        const re = ie;
        let se;
        n[18] !== a || n[19] !== M || n[20] !== I || n[21] !== k || n[22] !== W || n[23] !== z || n[24] !== T || n[25] !== Q || n[26] !== O || n[27] !== i || n[28] !== h || n[29] !== p || n[30] !== b || n[31] !== f || n[32] !== g || n[33] !== A || n[34] !== s || n[35] !== G || n[36] !== y || n[37] !== S || n[38] !== H ? (se = de => {
          const ue = de.id;
          return iin(Pxc, {
            allChangesStats: a?.get(ue),
            commitRange: S?.get(ue),
            comparisonMode: M,
            diffSearchMatchSummary: I?.get(ue),
            filePath: ue,
            hideStageControls: T,
            intersectionObserver: O,
            isActive: i,
            isIndeterminate: Q.has(ue),
            isSelected: G.has(ue),
            onCopyPath: h,
            onDiscard: p,
            onEnterSubmodule: b,
            onFileSelectedChange: f,
            onSelectionActivated: W,
            onSelectionCleared: z,
            onToggleAllFilesOpen: g,
            mediaScope: wO_(ue, s, M, k),
            providedFileChange: A?.get(ue),
            scope: kO_(ue, s, M, k),
            subPath: y,
            virtualizer: H
          });
        }, n[18] = a, n[19] = M, n[20] = I, n[21] = k, n[22] = W, n[23] = z, n[24] = T, n[25] = Q, n[26] = O, n[27] = i, n[28] = h, n[29] = p, n[30] = b, n[31] = f, n[32] = g, n[33] = A, n[34] = s, n[35] = G, n[36] = y, n[37] = S, n[38] = H, n[39] = se) : se = n[39];
        const oe = se,
          le = P && Bht.listContentFullscreen;
        let ce;
        n[40] !== le ? (ce = [Bht.listContent, le], n[40] = le, n[41] = ce) : ce = n[41];
        let ae;
        return n[42] !== w || n[43] !== re || n[44] !== U || n[45] !== te || n[46] !== _ || n[47] !== oe || n[48] !== j || n[49] !== ce ? (ae = iin(RIc, {
          contentStyle: ce,
          dataComponent: "local-diff-list",
          findCommandBridgeEnabled: w,
          getRowMinHeight: re,
          model: te,
          onMouseMove: _,
          onScrollAreaRef: j,
          renderRow: oe,
          rootStyle: Bht.listRoot,
          scrollPadding: 0,
          style: U,
          viewportStyle: Bht.listViewport
        }), n[42] = w, n[43] = re, n[44] = U, n[45] = te, n[46] = _, n[47] = oe, n[48] = j, n[49] = ce, n[50] = ae) : ae = n[50], ae;
      }), EO_ = Mxc(function (e) {
        const n = eHi(9),
          i = IgT(e.filePaths);
        let r;
        n[0] !== i || n[1] !== e ? (r = i === e.filePaths ? e : {
          ...e,
          filePaths: i
        }, n[0] = i, n[1] = e, n[2] = r) : r = n[2];
        const s = r,
          o = yb("diff_tab_viewport_virtualization", !0),
          a = JS(),
          l = WM(a, FgT);
        if (o) {
          let u;
          return n[3] !== l || n[4] !== s ? (u = iin(TO_, {
            ...s,
            isFullscreen: l
          }), n[3] = l, n[4] = s, n[5] = u) : u = n[5], u;
        }
        let c;
        return n[6] !== l || n[7] !== s ? (c = iin(CO_, {
          ...s,
          isFullscreen: l
        }), n[6] = l, n[7] = s, n[8] = c) : c = n[8], c;
      });
    }
  });
import { c as UgT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as MBn } from "./react-runtime/react/esm-index-production.js";
function jgT(t) {
  const e = UgT(42),
    {
      service: n,
      composerId: i,
      committedTargetBranch: r,
      filterScope: s,
      shouldShowGithubView: o,
      activeSubmodulePath: a
    } = t,
    l = cKv(n);
  let c, u;
  e[0] !== n ? (c = () => () => {
    n.setCommittedDiffSelection({
      kind: "allCommits"
    });
  }, u = [n], e[0] = n, e[1] = c, e[2] = u) : (c = e[1], u = e[2]), MBn(c, u);
  let d;
  e[3] !== n ? (d = () => {
    n.setCommittedDiffSelection({
      kind: "allCommits"
    });
  }, e[3] = n, e[4] = d) : d = e[4];
  let h;
  e[5] !== i || e[6] !== n ? (h = [i, n], e[5] = i, e[6] = n, e[7] = h) : h = e[7], MBn(d, h);
  let p, f;
  e[8] !== s || e[9] !== n ? (p = () => {
    s !== "branch" && n.setCommittedDiffSelection({
      kind: "allCommits"
    });
  }, f = [s, n], e[8] = s, e[9] = n, e[10] = p, e[11] = f) : (p = e[10], f = e[11]), MBn(p, f);
  let g;
  e[12] !== a || e[13] !== s || e[14] !== n || e[15] !== o ? (g = H => {
    s !== "branch" || o || a || n.getCommittedBranchCommits({
      forceRefresh: H
    }).catch($gT);
  }, e[12] = a, e[13] = s, e[14] = n, e[15] = o, e[16] = g) : g = e[16];
  const _ = g;
  let b;
  e[17] !== _ ? (b = () => {
    _(!1);
  }, e[17] = _, e[18] = b) : b = e[18];
  let y;
  e[19] !== r || e[20] !== i || e[21] !== _ ? (y = [r, i, _], e[19] = r, e[20] = i, e[21] = _, e[22] = y) : y = e[22], MBn(b, y);
  const S = s === "branch" && !o && !a;
  let k, w;
  e[23] !== n || e[24] !== S ? (k = () => {
    n.setCommittedBranchAutoRefreshEnabled(S);
  }, w = [n, S], e[23] = n, e[24] = S, e[25] = k, e[26] = w) : (k = e[25], w = e[26]), MBn(k, w);
  let T, I;
  e[27] !== n ? (T = () => () => {
    n.setCommittedBranchAutoRefreshEnabled(!1);
  }, I = [n], e[27] = n, e[28] = T, e[29] = I) : (T = e[28], I = e[29]), MBn(T, I);
  let A;
  e[30] !== _ ? (A = H => {
    H && _(!0);
  }, e[30] = _, e[31] = A) : A = e[31];
  const P = A;
  let M;
  e[32] !== n ? (M = H => {
    const {
      commitSha: W,
      checked: z
    } = H;
    n.toggleCommittedCommitChecked({
      commitSha: W,
      checked: z
    });
  }, e[32] = n, e[33] = M) : M = e[33];
  const N = M;
  let O;
  e[34] !== n ? (O = () => {
    n.setCommittedDiffSelection({
      kind: "allCommits"
    });
  }, e[34] = n, e[35] = O) : O = e[35];
  const U = O,
    j = l.selection.kind === "allCommits";
  let $;
  return e[36] !== l || e[37] !== N || e[38] !== P || e[39] !== U || e[40] !== j ? ($ = {
    committedBranchModel: l,
    committedBranchCommits: l.commits,
    committedDiffSelection: l.selection,
    isAllCommitsSelection: j,
    onCommittedRangeMenuOpenChange: P,
    onCommittedCommitCheckedChange: N,
    onCommittedSelectAll: U
  }, e[36] = l, e[37] = N, e[38] = P, e[39] = U, e[40] = j, e[41] = $) : $ = e[41], $;
}
function $gT(t) {}
var HgT = L({
  "use-committed-diff-selection.react.js"() {
    "use strict";

    E(), eQ();
  }
});
import { c as WgT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GgT(t) {
  const e = WgT(18),
    {
      service: n,
      composerId: i,
      committedTargetBranch: r,
      filterScope: s,
      shouldShowGithubView: o,
      activeSubmodulePath: a
    } = t;
  let l;
  e[0] !== a || e[1] !== r || e[2] !== i || e[3] !== s || e[4] !== n || e[5] !== o ? (l = {
    service: n,
    composerId: i,
    committedTargetBranch: r,
    filterScope: s,
    shouldShowGithubView: o,
    activeSubmodulePath: a
  }, e[0] = a, e[1] = r, e[2] = i, e[3] = s, e[4] = n, e[5] = o, e[6] = l) : l = e[6];
  const {
    committedBranchModel: c,
    committedBranchCommits: u,
    committedDiffSelection: d,
    isAllCommitsSelection: h,
    onCommittedCommitCheckedChange: p,
    onCommittedRangeMenuOpenChange: f,
    onCommittedSelectAll: g
  } = jgT(l);
  let _;
  e[7] !== u || e[8] !== d || e[9] !== s || e[10] !== p || e[11] !== f || e[12] !== g ? (_ = s === "branch" ? {
    commits: u,
    selection: d,
    onCommitCheckedChange: p,
    onSelectAll: g,
    onOpenChange: f
  } : void 0, e[7] = u, e[8] = d, e[9] = s, e[10] = p, e[11] = f, e[12] = g, e[13] = _) : _ = e[13];
  const b = _;
  let y;
  return e[14] !== c || e[15] !== b || e[16] !== h ? (y = {
    isAllCommitsSelection: h,
    committedRangeMenuProps: b,
    committedBranchModel: c
  }, e[14] = c, e[15] = b, e[16] = h, e[17] = y) : y = e[17], y;
}
var qgT = L({
  "use-branch-diff-scope-model.react.js"() {
    "use strict";

    E(), HgT();
  }
});
import { useState as zgT } from "./react-runtime/react/esm-index-production.js";
function VgT(t, e, n) {
  const [i, r] = zgT(t);
  i !== t && (r(t), t.header || e(!1), t.cta || n(!1));
}
var KgT = L({
  "use-close-diff-tab-menus-when-inactive.react.js"() {
    "use strict";

    E();
  }
});
function Nxc(t, e) {
  const n = t.get(e, qo.APPLICATION);
  if (n) try {
    const i = JSON.parse(n);
    return i.schema !== Lxc || typeof i.updatedAtMs != "number" || i.checkStatusJson === void 0 || i.checkStatusJson === null ? void 0 : i;
  } catch {
    return;
  }
}
function IO_(t) {
  const e = pog(t.prUrl);
  if (!t.storageService || !e) return;
  const n = Nxc(t.storageService, e);
  if (n) try {
    return eCi.fromJson(n.checkStatusJson, {
      ignoreUnknownFields: !0
    });
  } catch {
    return;
  }
}
function YgT(t) {
  tHi || (tHi = !0, xO_(t));
}
function XgT(t) {
  const e = pog(t.prUrl);
  if (!t.storageService || !e || t.checkStatus === void 0 || (t.checkStatus.totalCount ?? 0) <= 0 && (t.checkStatus.checks?.length ?? 0) === 0) return;
  const i = t.storageService.get(e, qo.APPLICATION) === void 0,
    r = {
      schema: Lxc,
      updatedAtMs: Date.now(),
      checkStatusJson: t.checkStatus.toJson()
    };
  t.storageService.store(e, JSON.stringify(r), qo.APPLICATION, qg.USER), tHi ? i && AO_(t.storageService) : (tHi = !0, xO_(t.storageService));
}
function xO_(t, e = Date.now()) {
  for (const n of t.keys(qo.APPLICATION, qg.USER)) {
    if (!n.startsWith(Oxc)) continue;
    const i = Nxc(t, n);
    (!i || e - i.updatedAtMs > RO_) && t.remove(n, qo.APPLICATION);
  }
  AO_(t);
}
function AO_(t) {
  const e = t.keys(qo.APPLICATION, qg.USER).filter(i => i.startsWith(Oxc));
  if (e.length <= Fxc) return;
  const n = [];
  for (const i of e) {
    const r = Nxc(t, i);
    r && n.push({
      key: i,
      updatedAtMs: r.updatedAtMs
    });
  }
  n.sort((i, r) => r.updatedAtMs - i.updatedAtMs);
  for (const i of n.slice(Fxc)) t.remove(i.key, qo.APPLICATION);
}
var Lxc,
  Oxc,
  RO_,
  Fxc,
  tHi,
  PO_ = L({
    "glass-pr-checks-persisted-cache.js"() {
      "use strict";

      E(), BJr(), F_(), fu(), Lxc = 2, Oxc = `${Uh.PR_CHECKS_CACHE}/`, RO_ = 10080 * 60 * 1e3, Fxc = 50, tHi = !1;
    }
  });
import { c as QgT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZgT(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.name === e.name && t.message === e.message;
}
function JgT(t, e) {
  return t === e || t.isLoading === e.isLoading && t.ghAvailable === e.ghAvailable && t.ghAvailabilityResolved === e.ghAvailabilityResolved && ZgT(t.error, e.error) && Jh(t.checkStatus, e.checkStatus);
}
function evT(t, e, n) {
  const i = IO_({
    storageService: n.storageService,
    prUrl: e
  });
  return {
    storeKey: t,
    prUrl: e,
    snapshot: {
      ...Hxc,
      checkStatus: i
    },
    services: n,
    subscribers: new Set(),
    activeSubscriberCount: 0,
    inFlight: void 0,
    timerHandle: void 0,
    pendingRefreshSkipCache: void 0,
    consecutiveErrors: 0,
    hasFetched: !1,
    lastCompletedAt: void 0,
    ghAvailabilityInFlight: !1,
    ghAvailabilityRequestId: 0
  };
}
function Bxc(t, e, n) {
  let i = nUs.get(t);
  return i || (i = evT(t, e, n), nUs.set(t, i)), i.services = n, i;
}
function tvT(t) {
  for (const e of t.subscribers) e();
}
function DBn(t, e) {
  t.snapshot = e, tvT(t);
}
function nHi(t) {
  t.timerHandle !== void 0 && (clearTimeout(t.timerHandle), t.timerHandle = void 0);
}
function Uxc(t) {
  t.subscribers.size > 0 || t.inFlight !== void 0 || (nHi(t), nUs.delete(t.storeKey));
}
function jxc(t, e) {
  t.activeSubscriberCount === 0 || t.inFlight !== void 0 || (nHi(t), t.timerHandle = setTimeout(() => {
    t.timerHandle = void 0, tUs(t, {
      skipCache: !1,
      showLoading: !1
    });
  }, e));
}
function nvT(t) {
  if (t.lastCompletedAt === void 0) {
    jxc(t, t.services.pollingConfig.pollIntervalMs);
    return;
  }
  const e = Date.now() - t.lastCompletedAt,
    n = Math.max(0, t.services.pollingConfig.pollIntervalMs - e);
  jxc(t, n);
}
function ivT(t) {
  if (t.snapshot.ghAvailabilityResolved || t.ghAvailabilityInFlight) return;
  t.ghAvailabilityInFlight = !0;
  const e = ++t.ghAvailabilityRequestId;
  t.services.prRepositoryService.isGhCliAvailable().then(n => {
    e === t.ghAvailabilityRequestId && DBn(t, {
      ...t.snapshot,
      ghAvailable: n,
      ghAvailabilityResolved: !0
    });
  }).catch(() => {
    e === t.ghAvailabilityRequestId && DBn(t, {
      ...t.snapshot,
      ghAvailable: !1,
      ghAvailabilityResolved: !0
    });
  }).finally(() => {
    e === t.ghAvailabilityRequestId && (t.ghAvailabilityInFlight = !1);
  });
}
function $xc(t) {
  if (t.hasFetched || t.snapshot.checkStatus !== void 0) return;
  const e = IO_({
    storageService: t.services.storageService,
    prUrl: t.prUrl
  });
  e !== void 0 && DBn(t, {
    ...t.snapshot,
    checkStatus: e,
    error: void 0
  });
}
function rvT(t) {
  if ($xc(t), ivT(t), !t.hasFetched && t.inFlight === void 0) {
    tUs(t, {
      skipCache: !1,
      showLoading: !0
    });
    return;
  }
  t.inFlight === void 0 && t.timerHandle === void 0 && nvT(t);
}
function svT(t, e, n) {
  return t.services = e, t.subscribers.add(n), t.activeSubscriberCount++, rvT(t), n(), () => {
    t.subscribers.delete(n), t.activeSubscriberCount = Math.max(0, t.activeSubscriberCount - 1), t.activeSubscriberCount === 0 && (nHi(t), t.pendingRefreshSkipCache = void 0), Uxc(t);
  };
}
function ovT(t, e, n) {
  return t.services = e, t.subscribers.add(n), $xc(t), n(), () => {
    t.subscribers.delete(n), Uxc(t);
  };
}
function avT(t, e) {
  const n = e?.skipCache !== !1;
  if (nHi(t), t.inFlight !== void 0) {
    t.pendingRefreshSkipCache = t.pendingRefreshSkipCache === !0 || n;
    return;
  }
  tUs(t, {
    skipCache: n,
    showLoading: !0
  });
}
async function tUs(t, e) {
  if (t.inFlight !== void 0) return t.inFlight;
  nHi(t), e.showLoading && DBn(t, {
    ...t.snapshot,
    isLoading: !0,
    error: void 0
  });
  const n = t.services,
    i = (async () => {
      try {
        const r = await n.prRepositoryService.getPullRequestChecks(t.prUrl, e.skipCache ? {
          skipCache: !0
        } : void 0);
        t.consecutiveErrors = 0, t.hasFetched = !0, t.lastCompletedAt = Date.now(), XgT({
          storageService: t.services.storageService,
          prUrl: t.prUrl,
          checkStatus: r
        }), DBn(t, {
          ...t.snapshot,
          checkStatus: r,
          isLoading: !1,
          error: void 0
        });
      } catch (r) {
        t.consecutiveErrors++, t.lastCompletedAt = Date.now(), DBn(t, {
          ...t.snapshot,
          isLoading: !1,
          error: r instanceof Error ? r : new Error(String(r))
        });
      } finally {
        t.inFlight = void 0;
        const r = t.pendingRefreshSkipCache;
        if (t.pendingRefreshSkipCache = void 0, r !== void 0 && t.activeSubscriberCount > 0) tUs(t, {
          skipCache: r,
          showLoading: !0
        });else if (t.activeSubscriberCount > 0) {
          const s = r0l({
            baseIntervalMs: t.services.pollingConfig.pollIntervalMs,
            consecutiveFailures: t.consecutiveErrors,
            multiplier: t.services.pollingConfig.pollErrorBackoffMultiplier,
            maxBackoffMs: t.services.pollingConfig.pollMaxBackoffMs
          });
          jxc(t, s);
        }
        Uxc(t);
      }
    })();
  return t.inFlight = i, i;
}
function MO_(t) {
  const e = QgT(27),
    {
      prUrl: n,
      enabled: i
    } = t,
    r = Qe(mce),
    s = Qe(Vu),
    o = Qe(Pr);
  let a;
  e[0] !== o ? (a = mfs(o), e[0] = o, e[1] = a) : a = e[1];
  const l = a,
    c = l.prChecksPollIntervalMs,
    u = l.prChecksPollMaxBackoffMs,
    d = l.prChecksErrorBackoffMultiplier;
  let h;
  e[2] !== n ? (h = n?.trim(), e[2] = n, e[3] = h) : h = e[3];
  const p = h,
    f = p;
  let g;
  e[4] !== d || e[5] !== c || e[6] !== u || e[7] !== r || e[8] !== s ? (g = () => ({
    prRepositoryService: r,
    storageService: s,
    pollingConfig: {
      pollIntervalMs: c,
      pollMaxBackoffMs: u,
      pollErrorBackoffMultiplier: d
    }
  }), e[4] = d, e[5] = c, e[6] = u, e[7] = r, e[8] = s, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== i || e[11] !== _ || e[12] !== p || e[13] !== f ? (b = I => {
    if (!p || !f) return lvT;
    const A = _(),
      P = Bxc(f, p, A);
    return i ? svT(P, A, I) : ovT(P, A, I);
  }, e[10] = i, e[11] = _, e[12] = p, e[13] = f, e[14] = b) : b = e[14];
  let y;
  e[15] !== _ || e[16] !== p || e[17] !== f ? (y = () => {
    if (!p || !f) return Hxc;
    const I = Bxc(f, p, _());
    return $xc(I), I.snapshot;
  }, e[15] = _, e[16] = p, e[17] = f, e[18] = y) : y = e[18];
  const S = VO(b, y, JgT);
  let k;
  e[19] !== i || e[20] !== _ || e[21] !== p || e[22] !== f ? (k = I => {
    if (!i || !p) return;
    const A = _();
    if (!f) return;
    const P = Bxc(f, p, A);
    avT(P, I);
  }, e[19] = i, e[20] = _, e[21] = p, e[22] = f, e[23] = k) : k = e[23];
  const w = k;
  let T;
  return e[24] !== w || e[25] !== S ? (T = {
    ...S,
    refresh: w
  }, e[24] = w, e[25] = S, e[26] = T) : T = e[26], T;
}
function lvT() {}
var Hxc,
  nUs,
  DO_ = L({
    "use-pull-request-checks.react.js"() {
      "use strict";

      E(), sp(), gfs(), Ome(), bs(), PO_(), fu(), Yn(), YG(), Hxc = {
        checkStatus: void 0,
        isLoading: !1,
        error: void 0,
        ghAvailable: !1,
        ghAvailabilityResolved: !1
      }, nUs = new Map();
    }
  });
import { c as cvT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uvT(t) {
  const e = cvT(46),
    {
      repoUrl: n,
      contextBranch: i,
      repoUrls: r,
      baseBranch: s,
      localUncommittedCount: o,
      localCommittedCount: a,
      isActive: l,
      isEditorPanelVisible: c,
      authoritativePullRequestSource: u,
      loadCommittedPullRequestBase: d
    } = t,
    h = d === void 0 ? !1 : d;
  let p;
  e[0] !== u || e[1] !== i || e[2] !== a || e[3] !== o || e[4] !== n ? (p = {
    repoUrl: n,
    branchName: i,
    localUncommittedCount: o,
    localCommittedCount: a,
    authoritativePullRequestSource: u
  }, e[0] = u, e[1] = i, e[2] = a, e[3] = o, e[4] = n, e[5] = p) : p = e[5];
  const {
      pullRequestState: f,
      isResolving: g,
      showCreatePr: _
    } = GJv(p),
    b = f?.baseBranch;
  let y;
  e[6] !== b ? (y = KMt(b), e[6] = b, e[7] = y) : y = e[7];
  const S = y,
    k = f?.prUrl,
    w = h && !S;
  let T;
  e[8] !== l || e[9] !== c || e[10] !== w ? (T = ftc({
    isActive: l,
    isEditorPanelVisible: c,
    shouldFetch: w
  }), e[8] = l, e[9] = c, e[10] = w, e[11] = T) : T = e[11];
  let I;
  e[12] !== k || e[13] !== T ? (I = {
    prUrl: k,
    enabled: T
  }, e[12] = k, e[13] = T, e[14] = I) : I = e[14];
  const A = oOi(I);
  let P;
  e[15] !== A.state?.baseBranch || e[16] !== S ? (P = S ?? KMt(A.state?.baseBranch), e[15] = A.state?.baseBranch, e[16] = S, e[17] = P) : P = e[17];
  const M = P;
  let N, O, U, j, $, H;
  if (e[18] !== l || e[19] !== c || e[20] !== f) {
    N = cmc(f), U = umc(f), O = !U;
    const Q = U && N;
    $ = MO_, H = f?.prUrl, j = oAv({
      isActive: l,
      isEditorPanelVisible: c,
      shouldShowCiTab: Q
    }), e[18] = l, e[19] = c, e[20] = f, e[21] = N, e[22] = O, e[23] = U, e[24] = j, e[25] = $, e[26] = H;
  } else N = e[21], O = e[22], U = e[23], j = e[24], $ = e[25], H = e[26];
  let W;
  e[27] !== j || e[28] !== H ? (W = {
    prUrl: H,
    enabled: j
  }, e[27] = j, e[28] = H, e[29] = W) : W = e[29];
  const z = $(W);
  f?.prUrl;
  let K;
  if (e[30] !== s || e[31] !== i || e[32] !== f?.prUrl || e[33] !== r) {
    e: {
      if (f?.prUrl) {
        K = void 0;
        break e;
      }
      const Q = s?.trim(),
        X = i?.trim();
      if (!Q || !X) {
        K = void 0;
        break e;
      }
      for (const ee of r) {
        const te = hzm({
          repoUrl: ee,
          baseBranch: Q,
          headBranch: X
        });
        if (te) {
          K = te;
          break e;
        }
      }
      K = void 0;
    }
    e[30] = s, e[31] = i, e[32] = f?.prUrl, e[33] = r, e[34] = K;
  } else K = e[34];
  const G = K;
  let Y;
  return e[35] !== A.isLoading || e[36] !== z || e[37] !== G || e[38] !== N || e[39] !== O || e[40] !== g || e[41] !== M || e[42] !== f || e[43] !== _ || e[44] !== U ? (Y = {
    pullRequestState: f,
    isResolving: g,
    showPrChangesTab: U,
    isPrChangesTabDisabled: O,
    ciChecks: z,
    hasPullRequest: N,
    showCreatePr: _,
    createPrFallbackUrl: G,
    pullRequestBaseBranch: M,
    isCommittedPullRequestBasePending: A.isLoading
  }, e[35] = A.isLoading, e[36] = z, e[37] = G, e[38] = N, e[39] = O, e[40] = g, e[41] = M, e[42] = f, e[43] = _, e[44] = U, e[45] = Y) : Y = e[45], Y;
}
var dvT = L({
  "use-diff-tab-pr-affordances.react.js"() {
    "use strict";

    E(), nS(), qJv(), DO_(), HIc(), Q6s(), tK(), KN_();
  }
});
import { c as hvT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as pvT, useRef as NO_, useState as mvT } from "./react-runtime/react/esm-index-production.js";
function fvT(t) {
  const e = t.request;
  return e === void 0 ? "idle" : e.filterScope === "allChanges" && !t.allChangesDiffScopeEnabled ? "complete" : t.appliedScopeRequestId !== e.requestId ? "wait" : t.filterScope !== e.filterScope || t.relativeFilePath === void 0 ? "complete" : t.revealFilePaths.includes(t.relativeFilePath) ? t.currentFilePaths.includes(t.relativeFilePath) ? "reveal" : !t.revealCurrentFilter && t.canResetFileTreeFilters ? "reset-filters" : t.isRevealFileListSettled ? "complete" : "wait" : t.isRevealFileListSettled ? "complete" : "wait";
}