function gvT(t) {
  const e = hvT(15),
    [n, i] = mvT(void 0),
    r = NO_(void 0),
    s = NO_(void 0),
    o = t.request;
  o !== void 0 && (o.filterScope !== "allChanges" || t.allChangesDiffScopeEnabled) && n !== o.requestId && (i(o.requestId), t.filterScope !== o.filterScope && t.setFilterScope(o.filterScope));
  let l, c, u;
  if (e[0] !== n || e[1] !== t || e[2] !== o) {
    l = o?.filePath === void 0 ? void 0 : t.toWorkspaceRelativePath(o.filePath);
    const f = o?.revealMode === "current-filter";
    c = t.resetFileTreeFilters, u = fvT({
      request: o,
      appliedScopeRequestId: n,
      filterScope: t.filterScope,
      allChangesDiffScopeEnabled: t.allChangesDiffScopeEnabled,
      relativeFilePath: l,
      revealFilePaths: f ? t.currentFilePaths : t.lastTurnFilePaths,
      currentFilePaths: t.currentFilePaths,
      isRevealFileListSettled: f ? t.isCurrentFileListSettled : t.isLastTurnFileListSettled,
      canResetFileTreeFilters: c !== void 0 && t.areFileTreeFiltersHidingFiles === !0,
      revealCurrentFilter: f
    }), e[0] = n, e[1] = t, e[2] = o, e[3] = l, e[4] = c, e[5] = u;
  } else l = e[3], c = e[4], u = e[5];
  const d = u;
  let h, p;
  e[6] !== t.model || e[7] !== t.service || e[8] !== t.tabId || e[9] !== d || e[10] !== l || e[11] !== o || e[12] !== c ? (h = () => {
    if (!(o === void 0 || d === "idle" || d === "wait") && r.current !== o.requestId) {
      if (d === "reset-filters") {
        c !== void 0 && s.current !== o.requestId && (s.current = o.requestId, c());
        return;
      }
      d === "reveal" && l !== void 0 && (t.model.setCardOpen({
        filePath: l,
        open: !0,
        revealHeaderIfOutsideViewport: !0
      }), t.model.scrollToFile(l)), r.current = o.requestId, t.service.completeDiffTabPresentationRequest(t.tabId, o.requestId);
    }
  }, p = [t.model, t.service, t.tabId, d, l, o, c], e[6] = t.model, e[7] = t.service, e[8] = t.tabId, e[9] = d, e[10] = l, e[11] = o, e[12] = c, e[13] = h, e[14] = p) : (h = e[13], p = e[14]), pvT(h, p);
}
var vvT = L({
  "use-diff-tab-presentation-request.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as _vT } from "./react-runtime/react/esm-index-production.js";
function LO_(t) {
  return Number.isFinite(t) ? Math.min(Gxc, Math.max(Wxc, t)) : jle.diffTreeSidebarWidth;
}
function bvT(t) {
  const e = LO_(t.editorPreferences.diffTreeSidebarWidth),
    n = _vT(i => {
      const r = LO_(i);
      t.setEditorPreferences(s => ({
        ...s,
        diffTreeSidebarWidth: r
      }));
    }, [t.setEditorPreferences]);
  return j2t({
    defaultWidth: jle.diffTreeSidebarWidth,
    minWidth: Wxc,
    maxWidth: Gxc,
    direction: t.direction,
    controlledWidth: e,
    onResizeEnd: n
  });
}
var Wxc,
  Gxc,
  yvT = L({
    "use-diff-tree-sidebar-resize.react.js"() {
      "use strict";

      E(), $2t(), fme(), Wxc = 180, Gxc = 460;
    }
  });
import { c as SvT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kvT(t) {
  const e = SvT(15),
    {
      files: n
    } = t,
    {
      flags: i,
      filterTokens: r,
      resetFilters: s,
      toChrome: o
    } = $3_(N3_);
  let a;
  e[0] !== n || e[1] !== r || e[2] !== i ? (a = buT({
    files: n,
    filterTokens: r,
    flags: i
  }), e[0] = n, e[1] = r, e[2] = i, e[3] = a) : a = e[3];
  const {
    visibleFiles: l,
    hiddenCount: c
  } = a;
  let u;
  e[4] !== l ? (u = l.map(wvT), e[4] = l, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] !== c || e[7] !== o || e[8] !== l.length ? (h = o({
    hiddenCount: c,
    visibleCount: l.length
  }), e[6] = c, e[7] = o, e[8] = l.length, e[9] = h) : h = e[9];
  const p = h;
  let f;
  return e[10] !== p || e[11] !== c || e[12] !== s || e[13] !== d ? (f = {
    visiblePaths: d,
    hiddenCount: c,
    chrome: p,
    resetFilters: s
  }, e[10] = p, e[11] = c, e[12] = s, e[13] = d, e[14] = f) : f = e[14], f;
}
function wvT(t) {
  return t.path;
}
var CvT = L({
  "use-local-diff-file-tree-filters.react.js"() {
    "use strict";

    E(), kBn(), H3_();
  }
});
import { c as TvT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as OO_ } from "./react-runtime/react/esm-index-production.js";
function EvT(t) {
  const e = TvT(6),
    {
      composerId: n,
      initialFilterScope: i,
      initialFilterScopeRequestId: r,
      isCloudAgent: s,
      allChangesDiffScopeEnabled: o,
      workspaceFilterScopePreference: a,
      setFilterScope: l,
      hasUncommittedChanges: c
    } = t;
  let u;
  e[0] !== o || e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s ? (u = JSON.stringify([n, i, r, s, o]), e[0] = o, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = u) : u = e[5];
  const d = u,
    [h, p] = OO_(d),
    [f, g] = OO_(!1);
  h !== d ? (p(d), g(!0)) : f && (g(!1), l(Sxc({
    initialFilterScope: i,
    preferredFilterScope: a,
    isCloudAgent: s,
    allowAllChangesScope: o,
    hasUncommittedChanges: c
  })));
}
var IvT = L({
    "use-reset-diff-filter-scope-on-identity-change.react.js"() {
      "use strict";

      E(), zL_();
    }
  }),
  FO_ = {};
fa(FO_, {
  DiffTabContent: () => UO_,
  getPrStatusMeta: () => Vxc
});
import { useCallback as tA, useEffect as QMt, useMemo as o3, useRef as xvT, useState as Uht, useSyncExternalStore as qxc } from "./react-runtime/react/esm-index-production.js";
import { jsx as WE, Fragment as BO_, jsxs as zxc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AvT(t, e, n) {
  switch (t) {
    case "lastTurn":
      return n.isLastTurnGenerating ? "No changes in this turn yet" : "No changes in the last turn";
    case "uncommitted":
      return n.isCloudAgent ? n.hasRemoteBranchOrPr ? "All changes have been pushed to the remote branch" : "No changes on this cloud agent's branch yet" : "No uncommitted changes on your local branch";
    case "allChanges":
      return e ? `No changes against ${e}` : "No changes on this branch";
    case "unstaged":
      return "No unstaged changes";
    case "staged":
      return "No staged changes";
    case "branch":
      return n.isAllCommitsSelection ? e ? `No committed changes against ${e}` : "No branch changes" : "No changes in selected commits";
    default:
      return t;
  }
}
function Vxc(t) {
  return t.prUrl ? t.isMerged ? {
    icon: "git-merge",
    label: "Merged",
    variant: "merged"
  } : t.isClosed ? {
    icon: "git-pull-request-closed",
    label: "Closed",
    variant: "closed"
  } : t.isDraft ? {
    icon: "git-pull-request-draft",
    label: "Draft",
    variant: "draft"
  } : {
    icon: "git-pull-request",
    label: "Open",
    variant: "open"
  } : t.branchName?.trim() ? {
    icon: "git-branch",
    label: "Branch",
    variant: "draft"
  } : null;
}