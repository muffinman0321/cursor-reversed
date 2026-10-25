var Q8s,
  uO_,
  Z8s = L({
    "diff-tab-header.react.js"() {
      "use strict";

      E(), fPn(), Rt(), Ri(), i7(), Xx(), F_(), Bm(), k1(), HF(), Uk(), wKe(), Akc(), L7e(), LfT(), UfT(), X2t(), eO_(), ltn(), WfT(), zfT(), Q8s = {
        branchArrow: {
          kmuXW: "glass-2lah0s",
          kMwMTN: "glass-1e4uaio",
          $$css: !0
        },
        branchArrowLocal: {
          keTefX: "glass-v0cmg5",
          $$css: !0
        },
        branchArrowCompact: {
          keTefX: "glass-1lziwak",
          $$css: !0
        }
      }, uO_ = [];
    }
  });
import { c as igT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as PBn, jsxs as rgT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sgT(t) {
  const e = igT(4),
    {
      onLoad: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = PBn(yp.Header, {
    children: PBn(yp.Description, {
      children: "Large diffs are hidden by default."
    })
  }), e[0] = i) : i = e[0];
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = PBn(to, {
    title: "Rendering very large diffs can slow down or crash the window"
  }), e[1] = r) : r = e[1];
  let s;
  return e[2] !== n ? (s = rgT(yp.Root, {
    children: [i, PBn(yp.Content, {
      children: PBn(Cs, {
        content: r,
        offset: 6,
        placement: "top",
        children: PBn(Fn, {
          onClick: n,
          variant: "outline",
          children: "Load Diff"
        })
      })
    })]
  }), e[2] = n, e[3] = s) : s = e[3], s;
}
var ogT = L({
  "diff-tab-large-diff-gate.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function agT({
  hasCloudScmUnavailableMessage: t,
  isLastTurnScope: e,
  hasLocalDiffFiles: n,
  isInitialLoad: i,
  isCloudAgentScmDiscoveryPending: r,
  isDiffProviderWarmingUp: s,
  isWorkspaceConnected: o
}) {
  return t || e || n ? !1 : !o || i || r || s;
}
function lgT({
  shouldUseCloudCachedDiff: t,
  cachedDiffStatus: e,
  hasLocalDiffFiles: n
}) {
  return !t || n ? {
    showCachedBody: !1,
    showLoadingPlaceholder: !1
  } : e === "loading" ? {
    showCachedBody: !1,
    showLoadingPlaceholder: !0
  } : {
    showCachedBody: !0,
    showLoadingPlaceholder: !1
  };
}
var cgT = L({
  "diff-tab-loading.js"() {
    "use strict";

    E();
  }
});
import { useCallback as ugT, useState as dO_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as dgT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hgT({
  service: t,
  onInitStarted: e,
  onInitCompleted: n
}) {
  const {
      workspace: i
    } = _f(),
    r = ji(i, iu),
    s = Qe(Lc),
    [o, a] = dO_(!1),
    [l, c] = dO_(),
    u = ugT(async () => {
      if (!o) {
        a(!0), c(void 0), e?.();
        try {
          await r.executeCommand("git.init", !0), await t.refreshAll();
        } catch (d) {
          s.error("[DiffTabNoRepoEmptyState] Failed to initialize git repository:", d), c(d instanceof Error ? d.message : "Failed to initialize repository");
        } finally {
          n?.(), a(!1);
        }
      }
    }, [r, o, s, n, e, t]);
  return dgT(yp, {
    body: l ?? "Use a Git repository to track changes",
    cta: {
      disabled: o,
      label: "Initialize Repository",
      onClick: u
    },
    title: l === void 0 ? void 0 : "Unable to initialize repository"
  });
}
var pgT = L({
  "diff-tab-no-repo-empty-state.react.js"() {
    "use strict";

    E(), Rt(), Yn(), Dp(), Cu(), Xg();
  }
});
function mgT({
  diffService: t,
  scope: e,
  comparisonMode: n,
  filePath: i,
  subPath: r
}) {
  return t.getScopedFileUri({
    scope: e,
    comparisonMode: n,
    filePath: i,
    subPath: r
  })?.toString();
}
var fgT = L({
  "diff-file-open-utils.js"() {
    "use strict";

    E();
  }
});
import { startTransition as ggT, useCallback as Ixc, useEffect as vgT, useMemo as xxc, useRef as _gT, useState as Axc } from "./react-runtime/react/esm-index-production.js";
function hO_(t) {
  return () => {
    t.cancel(), t.dispose();
  };
}
function pO_(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.original === e.original && t.modified === e.modified;
}
function nin(t, e) {
  const n = "fileContents" in e && !pO_(t.fileContents, e.fileContents) ? e.fileContents : t.fileContents,
    i = t.patchBackedDiff,
    r = "patchBackedDiff" in e ? e.patchBackedDiff : i,
    s = i !== void 0 && r !== void 0 && pO_(i.contents, r.contents);
  let o = r;
  s && (o = i.lineTokens === void 0 && r.lineTokens !== void 0 ? {
    ...i,
    lineTokens: r.lineTokens
  } : i);
  const a = e.loadingStatus ?? t.loadingStatus;
  return n === t.fileContents && o === t.patchBackedDiff && a === t.loadingStatus ? t : {
    fileContents: n,
    patchBackedDiff: o,
    loadingStatus: a
  };
}
function Rxc(t) {
  if (!(t?.contents === void 0 || t.precomputedDiff === void 0)) return {
    contents: t.contents,
    diff: t.precomputedDiff
  };
}
function mO_(t, e, n, i) {
  if (!t) return {
    fileContents: void 0,
    patchBackedDiff: Rxc(e),
    loadingStatus: "idle"
  };
  if (e !== void 0) return {
    fileContents: e.contents,
    patchBackedDiff: Rxc(e),
    loadingStatus: "idle"
  };
  const r = n.getCachedDiffMaterial(i);
  return {
    fileContents: r?.contents,
    patchBackedDiff: r,
    loadingStatus: "loading"
  };
}
function fO_(t, e, n, i) {
  if (!(t !== void 0 || !e)) return n.getStaleMediaDataUrl(i);
}
function bgT({
  filePath: t,
  scope: e,
  comparisonMode: n,
  subPath: i,
  shouldLoadText: r,
  shouldLoadMedia: s,
  mediaScope: o,
  diffService: a,
  providedFileChange: l
}) {
  const c = Mye(gO_),
    u = o ?? e,
    d = xxc(() => ({
      scope: e,
      filePath: t,
      subPath: i
    }), [t, e, i]),
    h = xxc(() => ({
      scope: u,
      filePath: t,
      subPath: i
    }), [t, u, i]),
    p = xxc(() => ({
      ...d,
      comparisonMode: n
    }), [n, d]),
    [f, g] = Axc(() => fO_(l, s, a, {
      scope: u,
      filePath: t,
      subPath: i
    })),
    [_, b] = Axc(() => mO_(r, l, a, {
      scope: e,
      filePath: t,
      subPath: i,
      comparisonMode: n
    })),
    y = jo(_.fileContents),
    S = _gT(l?.contents !== void 0),
    [k, w] = Axc({
      shouldLoadText: r,
      shouldLoadMedia: s,
      textFileArgs: p,
      providedFileChange: l,
      mediaScopedFileArgs: h
    });
  (k.shouldLoadText !== r || k.shouldLoadMedia !== s || k.textFileArgs !== p || k.providedFileChange !== l || k.mediaScopedFileArgs !== h) && (w({
    shouldLoadText: r,
    shouldLoadMedia: s,
    textFileArgs: p,
    providedFileChange: l,
    mediaScopedFileArgs: h
  }), b(mO_(r, l, a, p)), g(fO_(l, s, a, h)));
  const T = Ixc(() => {
      if (l !== void 0) {
        g(void 0);
        return;
      }
      if (!s) {
        g(void 0);
        return;
      }
      const P = a.getStaleMediaDataUrl(h);
      P && g(P), a.getMediaDataUrl(h).then(g).catch(() => g(void 0));
    }, [a, l, h, s]),
    I = Ixc(async ({
      immediateContents: P,
      token: M
    }) => {
      if (!M.isCancellationRequested) try {
        const N = await a.getDiffMaterial(p);
        if (M.isCancellationRequested) return;
        const O = S.current;
        if (S.current = !0, N === void 0) {
          P === void 0 && b(j => nin(j, {
            fileContents: void 0,
            patchBackedDiff: void 0,
            loadingStatus: "idle"
          }));
          return;
        }
        const U = () => {
          b(j => nin(j, {
            fileContents: N.contents,
            patchBackedDiff: N,
            loadingStatus: "idle"
          }));
        };
        O ? ggT(U) : U();
      } catch {
        if (M.isCancellationRequested || P) return;
        b(N => nin(N, {
          fileContents: void 0,
          patchBackedDiff: void 0,
          loadingStatus: "idle"
        }));
      } finally {
        M.isCancellationRequested || b(N => nin(N, {
          loadingStatus: "idle"
        }));
      }
    }, [a, p]),
    A = Ixc(() => {
      if (!r) {
        b(j => nin(j, {
          patchBackedDiff: void 0,
          loadingStatus: "idle"
        }));
        return;
      }
      if (l !== void 0) {
        S.current = l.contents !== void 0, b(j => nin(j, {
          fileContents: l.contents,
          patchBackedDiff: Rxc(l),
          loadingStatus: "idle"
        }));
        return;
      }
      const P = S.current ? y.current : void 0,
        M = a.getCachedDiffMaterial(p),
        N = M?.contents ?? P,
        O = P !== void 0 ? N : void 0;
      b(j => nin(j, {
        ...(M !== void 0 ? {
          fileContents: M.contents,
          patchBackedDiff: M
        } : O === void 0 ? {
          patchBackedDiff: void 0
        } : {}),
        loadingStatus: O === void 0 ? "loading" : "idle"
      }));
      const U = new Al();
      return QE(I({
        immediateContents: O,
        token: U.token
      }), U.token), hO_(U);
    }, [a, y, l, I, r, p]);
  return vgT(() => {
    let P;
    if (S.current = l?.contents !== void 0, l === void 0 && (s && a.getMediaDataUrl(h).then(g).catch(() => g(void 0)), r)) {
      const j = new Al(),
        $ = I({
          immediateContents: void 0,
          token: j.token
        });
      QE($, j.token), P = hO_(j);
    }
    const M = () => {
      c.trigger(() => {
        T(), P?.(), P = A();
      });
    };
    if (l !== void 0) return () => {
      c.cancel(), P?.();
    };
    const N = j => {
        j.type === "fileContentUpdated" && j.payload.path === t && M();
      },
      O = a.subscribe(e, N),
      U = u !== e ? a.subscribe(u, N) : void 0;
    return () => {
      O.dispose(), U?.dispose(), c.cancel(), P?.();
    };
  }, [a, t, c, h, l, I, A, T, u, e, s, r]), {
    mediaDataUrl: f,
    fileContents: _.fileContents,
    precomputedDiffContents: _.patchBackedDiff?.contents,
    precomputedDiff: _.patchBackedDiff?.diff,
    precomputedLineTokens: _.patchBackedDiff?.lineTokens,
    loadingStatus: _.loadingStatus
  };
}
var gO_,
  ygT = L({
    "use-diff-file-contents-loader.react.js"() {
      "use strict";

      E(), Rt(), Xn(), fo(), YTe(), gO_ = 300;
    }
  });
import { memo as SgT, useCallback as aH, useEffect as kgT, useLayoutEffect as vO_, useMemo as F7e, useState as wgT, useSyncExternalStore as _O_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as LU, Fragment as J8s, jsxs as eUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CgT({
  scopedEntry: t,
  unstagedEntry: e,
  stagedEntry: n,
  committedEntry: i,
  comparisonMode: r,
  isIndeterminate: s
}) {
  return e?.status === "untracked" && (n?.status === "deleted" || s) ? {
    ...e,
    status: "modified"
  } : e && n?.status === "renamed" && n.renamedFromPath ? {
    ...e,
    status: "renamed",
    renamedFromPath: n.renamedFromPath
  } : e ?? n ?? (r === "allChangesAgainstMergeBase" ? i : void 0) ?? t;
}
function TgT(t) {
  return t.isOpen ? t.isSubmodule ? t.commitRange === void 0 ? {
    kind: "opening",
    floorPx: t.currentHeightPx
  } : {
    kind: "terminalMedia",
    mediaKind: "submodule"
  } : t.isBinary ? t.viewableMediaKind && t.mediaDataUrl ? {
    kind: "terminalMedia",
    mediaKind: t.viewableMediaKind
  } : {
    kind: "terminalMedia",
    mediaKind: "binary"
  } : t.showDiff && t.loadingStatus === "loading" && t.deferredReason === void 0 ? {
    kind: "loadingText",
    floorPx: t.currentHeightPx
  } : t.cannotRenderDueToByteSize ? {
    kind: "terminalPlaceholder",
    reason: "unavailableByteSize"
  } : t.deferredReason !== void 0 ? {
    kind: "terminalPlaceholder",
    reason: t.deferredReason
  } : t.showDiff && !t.hasLoadedDiffContents ? {
    kind: "loadingText",
    floorPx: t.currentHeightPx
  } : kD_({
    isOpen: t.isOpen,
    currentHeightPx: t.currentHeightPx,
    showDiff: t.showDiff,
    isGeneratedPlaceholderVisible: !1,
    skippedDueToLineLimit: !1,
    hasDiffContent: t.hasDiffContent,
    isRenameWithoutChanges: t.isRenameWithoutChanges,
    isWhitespaceOnlyChange: t.isWhitespaceOnlyChange
  }) : {
    kind: "collapsed"
  };
}
var Pxc,
  EgT = L({
    "diff-file-card.react.js"() {
      "use strict";

      E(), YDe(), Rt(), tB(), Gl(), Sn(), Sd(), Zie(), x2(), F_(), oIc(), pD_(), HF(), p4n(), Yn(), S1(), itn(), fBn(), eQ(), JX(), tPt(), ePt(), fme(), P2t(), xc(), dy(), B9s(), a3(), vD_(), w8s(), wD_(), RD_(), MD_(), F$i(), uD_(), Xg(), ekc(), Qb_(), FD_(), fgT(), q8s(), TN_(), ygT(), Pxc = SgT(function ({
        filePath: e,
        scope: n,
        mediaScope: i,
        comparisonMode: r = "scoped",
        allChangesStats: s,
        virtualizer: o,
        intersectionObserver: a,
        minHeight: l,
        isActive: c,
        isIndeterminate: u,
        isSelected: d,
        onCopyPath: h,
        onDiscard: p,
        onFileSelectedChange: f,
        onToggleAllFilesOpen: g,
        onEnterSubmodule: _,
        onSelectionActivated: b,
        onSelectionCleared: y,
        subPath: S,
        commitRange: k,
        hideStageControls: w,
        providedFileChange: T,
        diffSearchMatchSummary: I
      }) {
        const {
            workspace: A,
            inputComposer: P,
            resolvedAgentReference: M,
            selectionMenuSideChatAvailable: N,
            createSideChatFromSelectionMentions: O
          } = _f(),
          {
            code: U
          } = h4n(),
          j = Qe(Sb),
          $ = ji(A, el),
          H = ji(A, NE),
          W = ji(A, iq),
          z = ji(A, J_),
          K = G8s(),
          G = ji(A, _Ee),
          Y = ji(A, aji),
          Q = ji(A, dh),
          X = sIc(G),
          [ee] = bN({
            key: Uh.EDITOR_PREFERENCES,
            defaultValue: jle,
            decode: pye
          }),
          te = Ydc({
            service: W,
            scope: n,
            filePath: e,
            subPath: S
          }),
          ie = T?.entry ?? te,
          se = Ydc({
            service: W,
            scope: n === "staged" ? "unstaged" : "staged",
            filePath: e,
            subPath: S
          }),
          oe = Ydc({
            service: W,
            scope: "committed",
            filePath: e,
            subPath: S
          }),
          le = n === "unstaged" ? ie : n === "staged" ? se : void 0,
          ce = n === "staged" ? ie : n === "unstaged" ? se : void 0,
          ae = r === "allChangesAgainstMergeBase" ? oe : void 0,
          de = T?.entry ?? (qme(r) ? CgT({
            scopedEntry: te,
            unstagedEntry: le,
            stagedEntry: ce,
            committedEntry: ae,
            comparisonMode: r,
            isIndeterminate: u
          }) : te),
          ue = F7e(() => _D_({
            isRenamed: de?.status === "renamed",
            toPath: e,
            fromPath: de?.renamedFromPath
          }), [de, e]),
          pe = !S && de?.isSubmodule === !0,
          me = hD_(e),
          fe = F7e(() => mgT({
            diffService: W,
            scope: n,
            comparisonMode: r,
            filePath: e,
            subPath: S
          }), [r, W, e, n, S]),
          be = F7e(() => wVv({
            filePath: e,
            subPath: S
          }), [e, S]),
          ge = Yu(e),
          {
            viewableMediaKind: _e,
            isBinary: Ee
          } = F7e(() => {
            const Wr = _6e(e);
            return {
              viewableMediaKind: oac(Wr),
              isBinary: de?.isBinary === !0 || Wr !== void 0
            };
          }, [e, de]),
          ye = _e === "image",
          Te = _e === "video",
          Ce = F7e(() => r0n(e), [e]),
          De = !Ee,
          Re = aH(() => {
            _?.(e);
          }, [e, _]),
          Me = AD_({
            host: o,
            rowId: e,
            isSubmodule: pe,
            onSubmoduleTitleClick: Re,
            onToggleAllFilesOpen: g
          }),
          {
            isOpen: Fe
          } = Me,
          we = qme(r) ? s?.additions ?? (le?.additions ?? 0) + (ce?.additions ?? 0) : ie?.additions ?? 0,
          $e = qme(r) ? s?.deletions ?? (le?.deletions ?? 0) + (ce?.deletions ?? 0) : ie?.deletions ?? 0,
          [Le, qe] = wgT(() => ({
            filePath: e,
            hasLoadedProvidedLargeDiff: !1
          }));
        let Ue = Le;
        Le.filePath !== e && (Ue = {
          filePath: e,
          hasLoadedProvidedLargeDiff: !1
        }, qe(Ue));
        const Pe = Ue.hasLoadedProvidedLargeDiff,
          Oe = aH(Wr => {
            if (T !== void 0) return () => {};
            const Ji = W.onDidChangeLargeDiffLoadOptIns(Wr);
            return () => Ji.dispose();
          }, [W, T]),
          Je = F7e(() => ({
            scope: n,
            filePath: e,
            subPath: S,
            comparisonMode: r,
            allChangesStats: qme(r) ? s : void 0
          }), [s, r, e, n, S]),
          it = aH(() => T !== void 0 ? ahT({
            providedFileChange: T,
            userOptedIn: Pe
          }) : W.classifyDiffRenderability(Je), [Je, W, Pe, T]),
          rt = _O_(Oe, it),
          Ke = rt.kind === "deferred" ? rt.reason : void 0,
          nt = Ke !== void 0,
          ze = rt.kind === "unavailable",
          {
            mediaDataUrl: ct,
            fileContents: ht,
            precomputedDiffContents: xe,
            precomputedDiff: lt,
            precomputedLineTokens: He,
            loadingStatus: Ne
          } = bgT({
            filePath: e,
            scope: n,
            mediaScope: i,
            comparisonMode: r,
            subPath: S,
            shouldLoadText: De && Fe && !pe && !nt && !ze,
            shouldLoadMedia: _e !== void 0 && Ee && de?.status !== "deleted",
            diffService: W,
            providedFileChange: T
          }),
          tt = aH(() => {
            if (T !== void 0) {
              qe(Wr => Wr.hasLoadedProvidedLargeDiff ? Wr : {
                ...Wr,
                hasLoadedProvidedLargeDiff: !0
              });
              return;
            }
            W.reportLargeDiffLoaded(Je);
          }, [Je, W, T]),
          ot = aH(Wr => {
            Wr || K.clearPinnedRevealsForFile(e), o.setCardOpen({
              filePath: e,
              open: Wr,
              revealHeaderIfOutsideViewport: Wr ? void 0 : !0
            });
          }, [K, e, o]),
          gt = rt.kind === "renderable",
          pt = aH(async () => {
            if (lt) return Vkt(lt);
            if (ht !== void 0 && !_7i({
              precomputedDiff: void 0,
              originalContent: ht.original,
              modifiedContent: ht.modified
            })) return Vkt(p2e(ht.original, ht.modified, {
              computeInlineChanges: !1
            }));
            if (T !== void 0) return rhT(T);
            const Wr = await W.getDiffMaterial({
              scope: n,
              filePath: e,
              subPath: S,
              comparisonMode: r
            });
            return Wr?.diff ? Vkt(Wr.diff) : void 0;
          }, [r, W, ht, e, lt, T, n, S]),
          mt = F7e(() => {
            if (!(T === void 0 || S)) return z.resolveRelativePath(T.absolutePath)?.toString();
          }, [T, S, z]),
          bt = aH(async Wr => {
            const Ji = mt ?? fe;
            if (!Ji) return;
            const gs = Wr ?? (await pt());
            Q.activateFileTab({
              uriString: Ji,
              ownerAgentId: M.header.id,
              selection: CD_(gs)
            });
          }, [fe, mt, pt, M.header.id, Q]),
          It = aH(() => {
            bt(void 0);
          }, [bt]),
          Et = aH(() => {
            bt(Me.contextMenuState?.lineNumber);
          }, [Me.contextMenuState?.lineNumber, bt]),
          Tt = ED_(bt),
          Gt = aH(Wr => {
            const Ji = Y.onDidChange(Wr);
            return () => Ji.dispose();
          }, [Y]),
          jt = aH(() => {
            if (!(!Me.contextMenuState || !fe || pe)) return Y.resolveRemoteFileUrl(fe);
          }, [Me.contextMenuState, fe, pe, Y]),
          Ft = _O_(Gt, jt),
          Wt = aH(() => {
            Ft && j.writeText(Ft).then(() => {
              $.notify({
                severity: ii.Info,
                message: "Copied remote URL to clipboard",
                id: lm.copyRemoteUrl
              });
            });
          }, [j, $, Ft]),
          nn = aH(() => {
            if (ue) {
              h({
                kind: "renamed",
                path: ue.toPath,
                oldPath: ue.fromPath,
                newPath: ue.toPath
              });
              return;
            }
            h({
              kind: "simple",
              path: e
            });
          }, [ue, e, h]),
          tn = aH(Wr => {
            if (u) {
              f?.(e, !0);
              return;
            }
            f?.(e, Wr);
          }, [e, u, f]),
          gn = aH(() => {
            p(e);
          }, [e, p]),
          Tn = aH((Wr, Ji) => {
            const gs = Math.min(Wr.patch.range.start, Wr.patch.range.end),
              zs = Math.max(Wr.patch.range.start, Wr.patch.range.end),
              Jr = fe ? st.parse(fe) : void 0,
              mo = cD_(Wr.patch.unifiedPatchText, be);
            return uYg({
              cursorIgnoreService: H,
              fileUri: Jr,
              filePath: be,
              labelName: ge,
              startLine: gs,
              endLine: zs,
              diffText: mo,
              payload: Jr ? {
                case: "codeSelection",
                uri: aY0(Jr.toJSON()),
                range: {
                  selectionStartLineNumber: gs,
                  positionLineNumber: zs
                },
                filePath: be,
                fileName: ge
              } : {
                case: "gitPRDiffSelection",
                prUrl: "",
                filePath: be,
                startLine: gs,
                endLine: zs,
                diffContent: mo
              },
              clearSelection: Ji
            });
          }, [H, ge, fe, be]),
          In = aH((Wr, Ji) => {
            const gs = Tn(Wr, Ji);
            CBe({
              composerEventService: P.composerEventService,
              cursorIgnoreService: H,
              composerHandle: P.composerHandle
            }, gs, {
              focusOptions: {
                focusMode: "instant"
              }
            });
          }, [Tn, H, P]),
          en = aH((Wr, Ji) => Tn(Wr, Ji), [Tn]),
          wn = aH((Wr, Ji) => {
            const gs = Tn(Wr, Ji);
            O(gs);
          }, [Tn, O]),
          {
            onDiffLineSelectionChange: fn,
            renderDiffSelectionActions: xn,
            renderNativeDiffSelectionActions: di,
            onDiffSelectionEnd: Vn
          } = OD_({
            workspace: A,
            selectionOwnerKey: e,
            onAddToChatFromSelection: In,
            onAskInSideChatFromSelection: N ? wn : void 0,
            onCollectMentionsFromSelection: en,
            onSelectionActivated: b,
            onSelectionCleared: y
          }),
          Ti = aH((Wr, Ji) => {
            o.reportHunkShape(e, Wr.length, Ji.separators);
          }, [e, o]),
          hi = aH(Wr => {
            Wr.stopPropagation();
          }, []),
          Ai = bD_(de?.status),
          Ci = O$i(de?.status),
          un = Ci ? "unified" : ee.diffViewMode ?? "unified",
          Ln = Ci ? !1 : ee.diffIgnoreWhitespace ?? !1,
          Jn = ee.diffWordWrap ?? !1,
          Pi = De && Fe && !pe,
          Mi = xe ?? ht,
          $n = ht !== void 0,
          Nn = F7e(() => {
            if (!(!Ln || ze)) {
              if (lt) return O9r(lt.lines);
              if (!(!$n || !Mi) && gt) return p2e(Mi.original, Mi.modified, {
                ignoreWhitespace: !0
              });
            }
          }, [Ln, $n, Mi, ze, gt, lt]),
          Gn = F7e(() => {
            if (!Nn) return;
            let Wr = 0,
              Ji = 0;
            for (const gs of Nn.lines) gs.type === "added" ? Wr++ : gs.type === "removed" && Ji++;
            return {
              additions: Wr,
              deletions: Ji
            };
          }, [Nn]),
          Ei = Gn?.additions ?? we,
          Pn = Gn?.deletions ?? $e,
          An = rt.kind === "renderable" ? void 0 : rt.reason,
          zn = WEc({
            additions: we,
            deletions: $e,
            status: de?.status,
            isBinary: Ee,
            isSubmodule: pe,
            byteSize: de?.byteSize,
            predictedPlaceholderReason: An,
            classification: rt.kind === "deferred" ? `${rt.kind}:${rt.reason}` : rt.kind,
            ignoreWhitespace: Ln,
            wordWrap: Jn
          });
        vO_(() => {
          o.registerFacts({
            filePath: e,
            isOpen: Fe,
            additions: Ei,
            deletions: Pn,
            status: de?.status,
            isBinary: Ee,
            byteSize: de?.byteSize,
            predictedPlaceholderReason: An,
            lineHeightPx: U.lineHeightPx,
            widthBand: f8s(Me.rootRef.current?.clientWidth ?? 0),
            comparisonMode: r,
            viewMode: un,
            wordWrap: Jn,
            contentVersion: zn
          });
        }, [Ei, U.lineHeightPx, r, Pn, de, de?.byteSize, de?.status, un, Jn, e, Ee, Fe, An, zn, o]);
        const kn = Nn ?? lt,
          Di = !!(Mi && (Mi.original.length > 0 || Mi.modified.length > 0)),
          on = wlT({
            status: de?.status,
            isBinary: Ee,
            hasLoadedDiffContents: $n,
            originalLength: Mi?.original.length,
            modifiedLength: Mi?.modified.length,
            byteSize: de?.byteSize,
            additions: we,
            deletions: $e
          }),
          Xt = !!(Ln && Nn !== void 0 && !Nn.hasChanges && Di && Mi?.original !== Mi?.modified && !nt && !ze),
          vn = aH(Wr => {
            const Ji = Me.rootRef.current;
            if (Ji) {
              if (nt) {
                const gs = Ji.querySelector(".ui-diff-card__large-diff");
                if (!gs) return;
                const zs = Ji.getBoundingClientRect(),
                  Jr = gs.getBoundingClientRect();
                return Jr.top - zs.top + Jr.height / 2;
              }
              if (Mi) return K.listRevealOffsetPxForMatch({
                filePath: e,
                cardRoot: Ji,
                diffScrollRoot: Me.diffScrollRootRef.current,
                lineOneBased: Wr.lineIndex + 1,
                side: Wr.side,
                viewMode: un,
                lineHeightPx: U.lineHeightPx,
                original: Mi.original,
                modified: Mi.modified,
                precomputedDiff: lt,
                displayEntry: de
              });
            }
          }, [U.lineHeightPx, Mi, K, un, de, e, lt, nt]);
        PD_({
          model: K,
          rowId: e,
          isOpen: Fe,
          diffScrollRootRef: Me.diffScrollRootRef,
          computeContentOffsetFromCardTopPx: vn
        });
        const Hn = de?.status === "renamed" && $n && Mi !== void 0 && Mi.original === Mi.modified,
          Bn = Fe && !(Pi && Ne === "loading" && !nt || pe && k === void 0);
        kgT(() => (o.setCardContentReady(e, Bn), () => o.setCardContentReady(e, !1)), [o, e, Bn]);
        const Hi = F7e(() => TgT({
          isOpen: Fe,
          currentHeightPx: o.getRowHeight(e),
          showDiff: Pi,
          loadingStatus: Ne,
          deferredReason: Ke,
          cannotRenderDueToByteSize: ze,
          isSubmodule: pe,
          isBinary: Ee,
          viewableMediaKind: _e,
          mediaDataUrl: ct,
          hasLoadedDiffContents: $n,
          hasDiffContent: Di,
          isRenameWithoutChanges: Hn,
          isWhitespaceOnlyChange: Xt,
          commitRange: k
        }), [ze, k, e, Di, $n, ct, Ee, ye, Te, _e, Fe, Hn, pe, Xt, Ne, Pi, Ke, o]);
        vO_(() => {
          o.reportPhase(e, Hi);
        }, [e, Hi, o]);
        const vi = "Discard Changes",
          nr = u ? "Stage Remaining Changes" : d ? "Unstage File" : "Stage File",
          $i = F7e(() => LU(X3, {
            "aria-label": `Select ${ge}`,
            checked: d,
            indeterminate: u,
            onCheckedChange: tn,
            size: "lg"
          }), [ge, tn, u, d]),
          mi = pe || !w ? eUs(J8s, {
            children: [pe ? LU("span", {
              className: "glass-3nfvp2 glass-6s0dn4 glass-1k6wstc glass-1d3mw78 glass-4p5aij glass-17v7654 glass-1j85h84 glass-1lfpczk glass-1i4c3av glass-19aaqeu glass-i07v4r glass-uxw1ft glass-2lah0s",
              children: "Submodule"
            }) : null, !w && n === "unstaged" && !pe && LU(Cs, {
              content: LU(to, {
                title: vi
              }),
              openDelay: 400,
              placement: "bottom",
              sameAxisOnly: !0,
              children: LU(co, {
                "aria-label": vi,
                icon: "arrow-u-up-left",
                onClick: gn,
                size: "md",
                iconSize: "base"
              })
            }), !w && LU(Cs, {
              content: LU(to, {
                title: nr
              }),
              openDelay: 400,
              placement: "bottom",
              sameAxisOnly: !0,
              children: LU("span", {
                onClick: hi,
                className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
                children: $i
              })
            })]
          }) : void 0,
          _r = [];
        pe && _r.push({
          key: "submodule",
          kind: "empty",
          children: k ? k.oldSha || k.newSha ? LU("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-1fk3f8j glass-fifm61 glass-1hx0egp",
            children: k.oldSha && k.newSha ? eUs(J8s, {
              children: [LU("span", {
                className: "glass-vrbanz",
                children: k.oldSha.slice(0, 7)
              }), LU("span", {
                children: "\u2192"
              }), LU("span", {
                className: "glass-vrbanz",
                children: k.newSha.slice(0, 7)
              })]
            }) : k.newSha ? eUs(J8s, {
              children: [LU("span", {
                children: "New at "
              }), LU("span", {
                className: "glass-vrbanz",
                children: k.newSha.slice(0, 7)
              })]
            }) : k.oldSha ? eUs(J8s, {
              children: [LU("span", {
                children: "Removed from "
              }), LU("span", {
                className: "glass-vrbanz",
                children: k.oldSha.slice(0, 7)
              })]
            }) : null
          }) : null : LU("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-1fk3f8j glass-fifm61 glass-1hx0egp",
            children: "Loading..."
          })
        }), Pi && Ne === "loading" && !Di && !nt && _r.push({
          key: "loading",
          kind: "empty",
          children: "Loading diff..."
        }), Pi && Ne !== "loading" && !$n && !nt && !ze && _r.push({
          key: "load-failed",
          kind: "empty",
          children: "Failed to load diff"
        }), _r.push(...yD_({
          shouldRenderText: Pi && Di && !Hn && !Xt && !nt && !ze,
          textDiff: Mi ? {
            coloredLineNumbers: !0,
            contextLines: K.contextLinesForEntry(de),
            expandableUnchanged: kn ? Tkn(kn) : !0,
            fontSizePx: U.fontSizePx,
            gutterFontSizePx: U.gutterFontSizePx,
            ignoreWhitespace: kn ? !1 : Ln,
            initialRevealedRanges: K.getPinnedRevealsForFile(e),
            initialVirtualizedLineCount: 0,
            intersectionObserver: a,
            language: Ce,
            lineHeightPx: U.lineHeightPx,
            lineTokenizer: X,
            modified: Mi.modified,
            onLineRows: Ti,
            onRevealedRangesChange: Wr => {
              K.reportPinnedReveals(e, Wr);
            },
            onSelectionChange: fn,
            onSelectionEnd: Vn,
            original: Mi.original,
            precomputedDiff: kn,
            precomputedLineTokens: He,
            renderSelectionActions: xn,
            showLineNumbers: "partial",
            showPlusMinus: !1,
            sync: !1,
            viewMode: un,
            virtualizationGroupSize: dIc,
            wordWrap: Jn
          } : void 0,
          largeDiff: {
            visible: Pi && nt && !ze,
            hint: SD_(I),
            handleLoad: tt
          },
          renameWithoutChangesVisible: Pi && Hn,
          whitespaceOnlyVisible: Pi && !Hn && Xt,
          emptyFileVisible: TlT({
            showDiff: Pi,
            isRenameWithoutChanges: Hn,
            isEmptyTextFile: on
          }),
          unavailableVisible: ClT({
            showDiff: Pi,
            isRenameWithoutChanges: Hn,
            cannotRenderDueToByteSize: ze,
            hasLoadedDiffContents: $n,
            hasDiffContent: Di,
            isEmptyTextFile: on
          })
        })), !De && Fe && ye && ct && _r.push({
          key: "image-preview",
          kind: "content",
          children: LU("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1ficeh5 glass-z9ne9l glass-1ht9rhz",
            children: LU(q9s, {
              alt: e,
              imageSrc: ct,
              inlinePreview: !0,
              path: e
            })
          })
        }), !De && Fe && Te && ct && _r.push({
          key: "video-preview",
          kind: "content",
          children: LU("div", {
            className: "glass-78zum5 glass-dt5ytf glass-1ficeh5 glass-102oo0g",
            children: LU(Xb_, {
              compactInset: !0,
              isActive: c,
              videoSrc: ct
            })
          })
        }), !De && Fe && Ee && (!_e || !ct) && _r.push({
          key: "binary-empty",
          kind: "empty",
          children: ye && de?.status === "deleted" ? "Image deleted" : Te && de?.status === "deleted" ? "Video deleted" : "Binary file not shown"
        });
        const As = {
          filePath: e,
          style: l !== void 0 ? {
            minHeight: l
          } : void 0,
          dataSubmodule: pe,
          open: Fe,
          contentReady: Fe && Pi && Di && !nt && !ze && !Hn && !Xt,
          collapsible: !pe,
          stickyHeader: !0,
          icon: pe ? "package" : me,
          path: ue ? {
            kind: "renamed",
            oldPath: ue.fromPath,
            newPath: ue.toPath
          } : {
            kind: "simple",
            path: e
          },
          additions: Ei,
          deletions: Pn,
          status: Ai,
          trailing: mi,
          afterHeader: LU(gD_, {
            ariaLabel: "Diff File Actions",
            onCopyPath: nn,
            onOpenChange: Me.handleContextMenuOpenChange,
            onOpenFile: Et,
            open: Me.contextMenuState?.anchor ?? null,
            secondaryCopyAction: Ft ? {
              label: "Copy Remote URL",
              handleCopy: Wt
            } : void 0
          }),
          body: _r
        };
        return LU(uIc, {
          model: As,
          onCopyPath: h,
          onDiffScrollRootChange: Me.handleDiffScrollRootChange,
          onNativeSelectionChange: fn,
          onOpenChange: ot,
          onOpenPath: It,
          renderNativeSelectionActions: di,
          onRootClick: Tt,
          onRootContextMenu: Me.handleDiffContextMenu,
          onRootElementChange: Me.handleRootElementChange,
          onTitleClick: Me.titleClickHandler,
          onTitleContextMenu: Me.handleTitleContextMenu
        });
      });
    }
  });
import { c as eHi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Mxc, useDeferredValue as IgT, useEffect as xgT, useLayoutEffect as AgT, useRef as bO_, useState as RgT, useSyncExternalStore as PgT } from "./react-runtime/react/esm-index-production.js";
import { jsx as iin, Fragment as MgT, jsxs as DgT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function NgT(t, e) {
  return O$i(t) ? "unified" : e;
}
function LgT(t, e) {
  return {
    filePath: t,
    additions: e?.additions ?? 0,
    deletions: e?.deletions ?? 0,
    status: void 0,
    isBinary: !1,
    isSubmodule: !1,
    byteSize: void 0
  };
}