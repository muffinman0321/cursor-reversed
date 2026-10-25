function spT(t) {
  const e = $N_(14),
    {
      displayedBranchName: n,
      currentBranchName: i,
      contextBranchName: r,
      contextBranchPrState: s,
      authoritativePullRequestState: o,
      pullRequestEntries: a,
      repositorySelection: l,
      repoUrls: c,
      trackedGitRepos: u,
      editorPanelAnalytics: d,
      onSelect: h
    } = t,
    p = JhT({
      displayedBranchName: n,
      currentBranchName: i,
      repositorySelection: l,
      repoUrls: c,
      trackedGitRepos: u
    }),
    {
      pullRequestState: f,
      lifecycle: g
    } = rpT({
      repoUrl: p.repoUrl,
      branchName: p.branchName
    }),
    _ = o?.prUrl;
  let b;
  e[0] !== _ ? (b = dN(_), e[0] = _, e[1] = b) : b = e[1];
  const y = ZAt(b),
    S = r ?? "";
  let k;
  e[2] !== s || e[3] !== a || e[4] !== S ? (k = {
    contextBranch: S,
    contextBranchPrState: s,
    pullRequestEntries: a
  }, e[2] = s, e[3] = a, e[4] = S, e[5] = k) : k = e[5];
  const w = LN_(k),
    T = epT({
      pullRequestState: f,
      lifecycle: g,
      branchName: p.branchName,
      repoUrl: p.repoUrl
    }) ?? tpT({
      pullRequestState: o,
      lifecycle: y,
      displayedBranchName: n,
      contextBranchName: r
    }),
    I = ZhT({
      viewPrEntries: w,
      singleEntry: T,
      displayedBranchName: n,
      contextBranchName: r
    });
  switch (I.kind) {
    case "none":
      return null;
    case "menu":
      {
        let A;
        return e[6] !== I.entries || e[7] !== d || e[8] !== h ? (A = HN_(XhT, {
          editorPanelAnalytics: d,
          entries: I.entries,
          onSelect: h
        }), e[6] = I.entries, e[7] = d, e[8] = h, e[9] = A) : A = e[9], A;
      }
    case "single":
      {
        let A;
        return e[10] !== I.entry || e[11] !== d || e[12] !== h ? (A = HN_(YhT, {
          editorPanelAnalytics: d,
          entry: I.entry,
          onSelect: h
        }), e[10] = I.entry, e[11] = d, e[12] = h, e[13] = A) : A = e[13], A;
      }
    default:
      return I;
  }
}
var GN_,
  opT = L({
    "scm-header-view-pr-button.react.js"() {
      "use strict";

      E(), nS(), xlt(), vb(), Hze(), i7(), Ug(), OOi(), KV(), kd(), eQ(), rx(), ON_(), QhT(), tK(), GN_ = new aa(Mp.resolved(void 0));
    }
  });
function apT(t) {
  switch (t.kind) {
    case "files-changed":
      return {
        filterScope: "uncommitted"
      };
    case "last-agent-turn":
      return {
        filterScope: "lastTurn"
      };
    case "staged":
      return {
        filterScope: "staged"
      };
    case "unstaged":
      return {
        filterScope: "unstaged"
      };
    case "all-changes":
      return {
        filterScope: "allChanges"
      };
    case "all-commits":
      return {
        filterScope: "branch",
        committedSelection: {
          kind: "allCommits"
        }
      };
    case "commit":
      return {
        filterScope: "branch",
        committedSelection: {
          kind: "commitRange",
          oldestCommitSha: t.hash,
          newestCommitSha: t.hash
        }
      };
    case "commit-range":
      return {
        filterScope: "branch",
        committedSelection: {
          kind: "commitRange",
          oldestCommitSha: t.oldestHash,
          newestCommitSha: t.newestHash
        }
      };
    default:
      return t;
  }
}
function qN_(t, e) {
  switch (t) {
    case "uncommitted":
      return {
        kind: "files-changed"
      };
    case "allChanges":
      return {
        kind: "all-changes"
      };
    case "lastTurn":
      return {
        kind: "last-agent-turn"
      };
    case "staged":
      return {
        kind: "staged"
      };
    case "unstaged":
      return {
        kind: "unstaged"
      };
    case "branch":
      return lpT(e);
    default:
      return t;
  }
}
function lpT(t) {
  if (t === void 0) return {
    kind: "all-commits"
  };
  switch (t.kind) {
    case "allCommits":
      return {
        kind: "all-commits"
      };
    case "commitRange":
      return t.oldestCommitSha === t.newestCommitSha ? {
        kind: "commit",
        hash: t.oldestCommitSha
      } : {
        kind: "commit-range",
        newestHash: t.newestCommitSha,
        oldestHash: t.oldestCommitSha
      };
    default:
      return t;
  }
}
var cpT = L({
  "changes-scope-selection-map.js"() {
    "use strict";

    E();
  }
});
import { c as upT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dpT(t) {
  const e = upT(19),
    {
      service: n,
      filterScope: i,
      setFilterScope: r,
      onPersistFilterScope: s,
      committedSelection: o,
      setCommittedSelection: a,
      allowAllChangesScope: l
    } = t;
  let c;
  e[0] !== l || e[1] !== o || e[2] !== i ? (c = qN_(i === "allChanges" && !l ? "uncommitted" : i, o), e[0] = l, e[1] = o, e[2] = i, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== l || e[5] !== s || e[6] !== a || e[7] !== r ? (d = _ => {
    if (_.kind === "all-changes" && !l) return;
    const b = apT(_);
    b.committedSelection && a(b.committedSelection), r(b.filterScope), s?.(b.filterScope);
  }, e[4] = l, e[5] = s, e[6] = a, e[7] = r, e[8] = d) : d = e[8];
  const h = d;
  let p;
  e[9] !== s || e[10] !== u.kind || e[11] !== n || e[12] !== a || e[13] !== r ? (p = _ => {
    const {
      hash: b,
      checked: y
    } = _;
    u.kind === "all-commits" || u.kind === "commit" || u.kind === "commit-range" ? n?.toggleCommittedCommitChecked({
      commitSha: b,
      checked: y
    }) : a({
      kind: "commitRange",
      oldestCommitSha: b,
      newestCommitSha: b
    }), r("branch"), s?.("branch");
  }, e[9] = s, e[10] = u.kind, e[11] = n, e[12] = a, e[13] = r, e[14] = p) : p = e[14];
  const f = p;
  let g;
  return e[15] !== f || e[16] !== h || e[17] !== u ? (g = {
    selection: u,
    onSelect: h,
    onCommitCheckedChange: f
  }, e[15] = f, e[16] = h, e[17] = u, e[18] = g) : g = e[18], g;
}
var hpT = L({
  "use-changes-scope-model.react.js"() {
    "use strict";

    E(), cpT();
  }
});
function KMt(t) {
  const e = t?.trim();
  return e && e !== "HEAD" ? e : void 0;
}
function ppT({
  pullRequestBaseBranch: t,
  defaultBaseBranch: e
}) {
  const n = KMt(t);
  if (!n) return;
  const i = KMt(e);
  if (i) return n === i ? void 0 : n;
}
function zN_({
  manualBaseBranch: t,
  pullRequestBaseBranch: e,
  defaultBaseBranch: n
}) {
  const i = KMt(t);
  return i || ppT({
    pullRequestBaseBranch: e,
    defaultBaseBranch: n
  });
}
function mpT({
  manualBaseBranch: t,
  pullRequestBaseBranch: e,
  defaultBaseBranch: n
}) {
  return zN_({
    manualBaseBranch: t,
    pullRequestBaseBranch: e,
    defaultBaseBranch: n
  }) ?? KMt(n);
}
function fpT({
  defaultBaseBranch: t,
  effectiveBaseBranch: e,
  branchOptions: n
}) {
  const i = new Set(),
    r = [],
    s = o => {
      const a = KMt(o);
      !a || i.has(a) || r.length >= VN_ || (i.add(a), r.push(a));
    };
  s(t), s(e);
  for (const o of n) s(o);
  return r;
}
var VN_,
  KN_ = L({
    "scm-header-base-branch.js"() {
      "use strict";

      E(), VN_ = 50;
    }
  });
import { c as gpT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as vpT } from "./react-runtime/react/esm-index-production.js";
function _pT(t) {
  const e = gpT(21),
    {
      enabled: n,
      repositoryIdentityKey: i,
      defaultBaseBranch: r,
      pullRequestBaseBranch: s,
      branchOptions: o,
      initialManualSelections: a,
      onManualSelectionChange: l
    } = t;
  let c;
  e[0] !== a ? (c = () => new Map(a), e[0] = a, e[1] = c) : c = e[1];
  const [u, d] = vpT(c);
  let h, p;
  if (e[2] !== r || e[3] !== n || e[4] !== u || e[5] !== s || e[6] !== i) {
    const k = n ? u.get(i) : void 0,
      w = n ? s : void 0;
    h = zN_({
      manualBaseBranch: k,
      pullRequestBaseBranch: w,
      defaultBaseBranch: r
    }), p = mpT({
      manualBaseBranch: k,
      pullRequestBaseBranch: w,
      defaultBaseBranch: r
    }), e[2] = r, e[3] = n, e[4] = u, e[5] = s, e[6] = i, e[7] = h, e[8] = p;
  } else h = e[7], p = e[8];
  const f = p;
  let g;
  e[9] !== o || e[10] !== r || e[11] !== f ? (g = fpT({
    defaultBaseBranch: r,
    effectiveBaseBranch: f,
    branchOptions: o
  }), e[9] = o, e[10] = r, e[11] = f, e[12] = g) : g = e[12];
  const _ = g;
  let b;
  e[13] !== l || e[14] !== i ? (b = k => {
    const w = KMt(k);
    d(T => {
      const I = new Map(T);
      return w ? I.set(i, w) : I.delete(i), I;
    }), l(i, w);
  }, e[13] = l, e[14] = i, e[15] = b) : b = e[15];
  const y = b;
  let S;
  return e[16] !== _ || e[17] !== h || e[18] !== f || e[19] !== y ? (S = {
    committedBaseRefOverride: h,
    effectiveBaseBranchName: f,
    baseBranchOptions: _,
    selectBaseBranch: y
  }, e[16] = _, e[17] = h, e[18] = f, e[19] = y, e[20] = S) : S = e[20], S;
}
var bpT = L({
  "use-scm-header-base-branch.react.js"() {
    "use strict";

    E(), KN_();
  }
});
import { c as ypT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as SpT, useRef as kpT, useState as wpT } from "./react-runtime/react/esm-index-production.js";
function CpT(t) {
  const e = t.currentWorkspaceBranchName?.trim() || void 0;
  if (t.isDraftAgent || t.isViewingCurrentGitState) return {
    source: "checkedOut",
    branchName: e
  };
  const n = t.viewedBranchName?.trim() || void 0;
  if (n) return {
    source: "viewed",
    branchName: n
  };
  if (t.isBranchStatusPickerEligible || t.isWorktreeAgentWorkspace) return {
    source: "checkedOut",
    branchName: e
  };
  const i = t.associatedBranchName?.trim() || void 0;
  return i ? {
    source: "associated",
    branchName: i,
    isCheckedOut: i === e
  } : {
    source: "checkedOut",
    branchName: e
  };
}
function TpT(t) {
  return t.source === "checkedOut" || t.source === "associated" && t.isCheckedOut;
}
function EpT(t) {
  const e = ypT(33),
    {
      composerId: n,
      repositoryIdentityKey: i,
      isBranchScopeActive: r,
      isDraftAgent: s,
      isViewingCurrentGitState: o,
      isBranchStatusPickerEligible: a,
      isWorktreeAgentWorkspace: l,
      associatedBranchName: c,
      currentWorkspaceBranchName: u,
      setIsViewingCurrentGitState: d,
      onSelectAllCommits: h,
      onSelectCurrentWorkspaceBranch: p
    } = t,
    [f, g] = wpT(),
    _ = r && f?.repositoryIdentityKey === i ? f : void 0;
  let b;
  e[0] !== u ? (b = u?.trim() || void 0, e[0] = u, e[1] = b) : b = e[1];
  const y = b;
  let S, k, w;
  if (e[2] !== c || e[3] !== u || e[4] !== a || e[5] !== s || e[6] !== o || e[7] !== l || e[8] !== _?.branchName) {
    const H = CpT({
      isDraftAgent: s,
      isViewingCurrentGitState: o,
      isBranchStatusPickerEligible: a,
      isWorktreeAgentWorkspace: l,
      viewedBranchName: _?.branchName,
      associatedBranchName: c,
      currentWorkspaceBranchName: u
    });
    k = H.source === "checkedOut" ? void 0 : H.branchName, S = k, w = TpT(H), e[2] = c, e[3] = u, e[4] = a, e[5] = s, e[6] = o, e[7] = l, e[8] = _?.branchName, e[9] = S, e[10] = k, e[11] = w;
  } else S = e[9], k = e[10], w = e[11];
  const T = w;
  let I;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (I = () => {
    g(void 0);
  }, e[12] = I) : I = e[12];
  const A = I;
  let P;
  e[13] !== n || e[14] !== r || e[15] !== i ? (P = {
    composerId: n,
    repositoryIdentityKey: i,
    isBranchScopeActive: r
  }, e[13] = n, e[14] = r, e[15] = i, e[16] = P) : P = e[16];
  const M = kpT(P);
  let N, O;
  e[17] !== n || e[18] !== r || e[19] !== i ? (N = () => {
    const H = M.current;
    M.current = {
      composerId: n,
      repositoryIdentityKey: i,
      isBranchScopeActive: r
    };
    const W = H.composerId !== n,
      z = H.repositoryIdentityKey !== i,
      K = H.isBranchScopeActive && !r;
    !W && !z && !K || g(G => {
      if (!(W || K) && !(z && G?.repositoryIdentityKey !== i)) return G;
    });
  }, O = [n, r, i], e[17] = n, e[18] = r, e[19] = i, e[20] = N, e[21] = O) : (N = e[20], O = e[21]), SpT(N, O);
  let U;
  e[22] !== y || e[23] !== h || e[24] !== p || e[25] !== i || e[26] !== d ? (U = H => {
    const W = H.branchName.trim();
    if (H.isCheckedOut ?? (H.repoName === i && y !== void 0 && W === y)) {
      g(void 0), p();
      return;
    }
    d(!1), g(W ? {
      branchName: W,
      repositoryIdentityKey: H.repoName
    } : void 0), h();
  }, e[22] = y, e[23] = h, e[24] = p, e[25] = i, e[26] = d, e[27] = U) : U = e[27];
  const j = U;
  let $;
  return e[28] !== S || e[29] !== k || e[30] !== j || e[31] !== T ? ($ = {
    committedTargetBranch: S,
    displayedBranchName: k,
    isDisplayingCheckedOutState: T,
    clearViewedBranchName: A,
    handleViewBranch: j
  }, e[28] = S, e[29] = k, e[30] = j, e[31] = T, e[32] = $) : $ = e[32], $;
}
var IpT = L({
  "use-scm-header-branch-view.react.js"() {
    "use strict";

    E();
  }
});
import { c as xpT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ApT, useRef as txc } from "./react-runtime/react/esm-index-production.js";
function nxc(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function YN_() {
  const t = xpT(12),
    e = txc(null),
    n = txc(!1),
    i = txc(!1);
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = P => {
    i.current = P;
    const M = e.current;
    P ? M?.style.setProperty(V$i, "pointer") : M?.style.removeProperty(V$i);
  }, t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = P => {
    s(nxc(P));
  }, t[1] = o) : o = t[1];
  const a = o;
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
    s(!1);
  }, t[2] = l) : l = t[2];
  const c = l;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    n.current || (n.current = !0, document.addEventListener("keydown", a), document.addEventListener("keyup", a), window.addEventListener("blur", c));
  }, t[3] = u) : u = t[3];
  const d = u;
  let h;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    n.current && (n.current = !1, document.removeEventListener("keydown", a), document.removeEventListener("keyup", a), window.removeEventListener("blur", c));
  }, t[4] = h) : h = t[4];
  const p = h;
  let f;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = P => {
    e.current?.style.removeProperty(V$i), e.current = P, i.current && P?.style.setProperty(V$i, "pointer");
  }, t[5] = f) : f = t[5];
  const g = f;
  let _;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = P => {
    d(), s(nxc(P));
  }, t[6] = _) : _ = t[6];
  const b = _;
  let y;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    c(), p();
  }, t[7] = y) : y = t[7];
  const S = y;
  let k;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (k = P => {
    s(nxc(P));
  }, t[8] = k) : k = t[8];
  const w = k;
  let T, I;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (I = () => () => {
    c(), p();
  }, T = [c, p], t[9] = T, t[10] = I) : (T = t[9], I = t[10]), ApT(I, T);
  let A;
  return t[11] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    ref: g,
    onPointerEnter: b,
    onPointerLeave: S,
    onPointerMove: w
  }, t[11] = A) : A = t[11], A;
}
var V$i,
  XN_ = L({
    "use-primary-modifier-active.react.js"() {
      "use strict";

      E(), Ri(), V$i = "--ui-default-diff-line-cursor";
    }
  });
function QN_({
  isCloudAgent: t,
  connectionState: e,
  machineReachabilityStatus: n
}) {
  if (!t) return "reconnect";
  if (e === "preparing") return "preparing";
  switch (n) {
    case "preparing":
      return "preparing";
    case "unreachable":
      return "machine-offline";
    case "loading":
      return "checking";
    case "forbidden":
      return "no-access";
    default:
      return "reconnect";
  }
}
function RpT({
  presentationKind: t,
  connectionState: e,
  resolverProgressMessage: n
}) {
  return t === "preparing" ? "Preparing workspace" : n !== void 0 ? n : e === "reconnecting" ? "Reconnecting\u2026" : "Connecting";
}
function PpT(t) {
  return t !== "no-access";
}
function MpT(t, e) {
  return t.agentId === e.agentId && (t.status === "preparing" || t.status === "forbidden" || t.status === "private-worker") && e.status === "reachable";
}
function DpT({
  previous: t,
  current: e,
  workspaceConnected: n
}) {
  return e.status === "loading" && t.agentId === e.agentId && !n ? t : e;
}
var ZN_ = L({
  "workspace-connection-presentation.js"() {
    "use strict";

    E();
  }
});
function ixc(t, e, n) {
  return {
    kind: "handler",
    id: t,
    label: e,
    run: () => (n(), Promise.resolve())
  };
}
function NpT(t, e, n) {
  if (!n.canModify) return [];
  const i = [];
  if ((t.isDirectory || t.stageState !== "staged") && i.push(ixc("changes-stage", t.isDirectory ? "Stage Folder" : "Stage", () => e.stage(t.path))), (t.isDirectory || t.stageState !== "unstaged") && i.push(ixc("changes-unstage", t.isDirectory ? "Unstage Folder" : "Unstage", () => e.unstage(t.path))), n.canDiscard) {
    let r = "Discard Changes";
    t.isDirectory ? r = "Discard Folder Changes" : t.status === "untracked" ? r = "Delete" : t.status === "deleted" && (r = "Restore"), i.push(ixc("changes-discard", r, () => e.discard(t)));
  }
  return i;
}
function LpT(t, e) {
  return t.kind === "separator" ? !0 : JN_.has(t.id) ? e.status === "deleted" ? t.id !== "rename" && t.id !== "delete" : e.status !== "untracked" || t.id !== "delete" : !1;
}
function OpT(t) {
  const e = NpT(t.target, t.actions, t.capabilities),
    n = Ey_(Ckc.filter(i => LpT(i, t.target)), t.context);
  return [...(e.length > 0 ? [e] : []), ...wkc(n)];
}
function FpT(t, e) {
  return t === null || t === "" ? e : `${t.replace(/\/+$/, "")}/${e.replace(/^\/+/, "")}`;
}
function BpT(t) {
  const e = t.workspaceContextService.resolveRelativePath(FpT(t.submodulePath, t.path));
  return {
    uri: e,
    uris: [e],
    isDirectory: t.isDirectory,
    activeWorkspace: t.activeWorkspace,
    editorPanelWorkspace: t.editorPanelWorkspace
  };
}
var JN_,
  UpT = L({
    "changes-context-menu.js"() {
      "use strict";

      E(), uXe(), JN_ = new Set(["revealInOs", "copyPath", "copyRelativePath", "copyCursorComLink", "rename", "delete"]);
    }
  });
function jpT(t) {
  let e = 0,
    n = 0;
  for (const i of t) if (i.kind !== "read-only") {
    if (e++, i.inclusion === "partial") return "some";
    i.inclusion === "included" && n++;
  }
  return n === 0 ? "none" : n === e ? "all" : "some";
}
function $pT(t) {
  return t !== "all";
}
function eL_(t) {
  return t?.kind === "mutable" && (t.inclusion === "excluded" || t.inclusion === "partial");
}
function HpT(t, e, n) {
  if (!e) return n.has(t);
  const i = t.endsWith("/") ? t : `${t}/`;
  for (const r of n) if (r.startsWith(i)) return !0;
  return !1;
}
function WpT(t) {
  const e = new Set();
  for (const n of t) {
    if (!eL_(n)) continue;
    let i = n.path.indexOf("/");
    for (; i !== -1;) e.add(n.path.slice(0, i + 1)), i = n.path.indexOf("/", i + 1);
  }
  return e;
}
var GpT = L({
  "changes-sidebar.model.js"() {
    "use strict";

    E();
  }
});
import { c as ein } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as qpT, useContext as zpT, useId as tL_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as s3, jsxs as K$i, Fragment as VpT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KpT(t) {
  return t === "all" ? "Unstage All" : t === "some" ? "Stage All Remaining Changes" : "Stage All";
}
function YpT(t) {
  return t === "partial" ? "Stage Remaining Changes" : t === "included" ? "Unstage File" : "Stage File";
}
function nL_() {
  const t = zpT(rxc);
  if (t === null) throw new Error("ChangesSidebar compound components must be rendered inside ChangesSidebar.Root");
  return t;
}
function iL_(t) {
  const e = ein(15),
    {
      checked: n,
      disabled: i,
      indeterminate: r,
      label: s,
      onCheckedChange: o
    } = t,
    a = i === void 0 ? !1 : i,
    l = r === void 0 ? !1 : r,
    c = tL_(),
    u = u$(o);
  let d;
  e[0] !== s ? (d = s3(to, {
    title: s
  }), e[0] = s, e[1] = d) : d = e[1];
  let h;
  e[2] !== c || e[3] !== n || e[4] !== a || e[5] !== u || e[6] !== l || e[7] !== s ? (h = s3(X3, {
    "aria-label": s,
    checked: n,
    disabled: a,
    id: c,
    indeterminate: l,
    onCheckedChange: u,
    onClick: QpT,
    onKeyDown: XpT
  }), e[2] = c, e[3] = n, e[4] = a, e[5] = u, e[6] = l, e[7] = s, e[8] = h) : h = e[8];
  let p;
  e[9] !== c || e[10] !== h ? (p = s3("label", {
    "data-changes-sidebar-checkbox-hit-target": "",
    htmlFor: c,
    onClick: JpT,
    onKeyDown: ZpT,
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
    children: h
  }), e[9] = c, e[10] = h, e[11] = p) : p = e[11];
  let f;
  return e[12] !== d || e[13] !== p ? (f = s3(Cs, {
    content: d,
    openDelay: 400,
    placement: "bottom",
    sameAxisOnly: !0,
    children: p
  }), e[12] = d, e[13] = p, e[14] = f) : f = e[14], f;
}
function XpT(t) {
  return t.stopPropagation();
}
function QpT(t) {
  return t.stopPropagation();
}
function ZpT(t) {
  return t.stopPropagation();
}
function JpT(t) {
  return t.stopPropagation();
}
function rL_(t) {
  const e = ein(14),
    {
      diff: n,
      status: i
    } = t,
    r = aL_[i],
    s = n !== void 0 && (n.additions > 0 || n.deletions > 0);
  let o;
  e[0] !== n || e[1] !== s ? (o = s && n ? K$i("span", {
    "data-changes-sidebar-loc": "",
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-8x9d4c glass-z7xqw4 glass-2lah0s glass-1wm8ruf glass-spwq11 glass-ss6m8b",
    children: [n.additions > 0 ? K$i("span", {
      className: "glass-1w5rjie",
      children: ["+", n.additions]
    }) : null, n.deletions > 0 ? K$i("span", {
      className: "glass-1jh5svw",
      children: ["-", n.deletions]
    }) : null]
  }) : s3("span", {
    className: "glass-8x9d4c glass-2lah0s glass-1eu7oa3"
  }), e[0] = n, e[1] = s, e[2] = o) : o = e[2];
  let a;
  e[3] !== i ? (a = Ma(sxc.trailingIconSlot, sxc.trailingStatusPinned, lL_[i]), e[3] = i, e[4] = a) : a = e[4];
  let l;
  e[5] !== r.icon || e[6] !== r.label ? (l = s3($t, {
    "aria-label": r.label,
    name: r.icon,
    size: "base"
  }), e[5] = r.icon, e[6] = r.label, e[7] = l) : l = e[7];
  let c;
  e[8] !== a || e[9] !== l ? (c = s3("span", {
    "data-changes-sidebar-status": "",
    ...a,
    children: l
  }), e[8] = a, e[9] = l, e[10] = c) : c = e[10];
  let u;
  return e[11] !== o || e[12] !== c ? (u = K$i(VpT, {
    children: [o, c]
  }), e[11] = o, e[12] = c, e[13] = u) : u = e[13], u;
}
function sL_(t) {
  const e = ein(22),
    {
      files: n,
      onFileInclusionChange: i,
      onAllFilesInclusionChange: r,
      busyPaths: s,
      children: o
    } = t,
    a = s === void 0 ? oL_ : s;
  let l;
  e[0] !== n ? (l = n.filter(tmT), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n ? (u = new Map(n.map(emT)), e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== n ? (h = jpT(n), e[4] = n, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== n ? (f = WpT(n), e[6] = n, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] !== a || e[9] !== g || e[10] !== n || e[11] !== d || e[12] !== p || e[13] !== c || e[14] !== r || e[15] !== i ? (_ = {
    files: n,
    mutableFiles: c,
    filesByPath: d,
    discardableDirectories: g,
    busyPaths: a,
    inclusion: p,
    onFileInclusionChange: i,
    onAllFilesInclusionChange: r
  }, e[8] = a, e[9] = g, e[10] = n, e[11] = d, e[12] = p, e[13] = c, e[14] = r, e[15] = i, e[16] = _) : _ = e[16];
  const b = _;
  let y;
  e[17] !== o ? (y = s3("aside", {
    className: "glass-78zum5 glass-dt5ytf glass-euugli glass-h8yej3 glass-5yr21d glass-b3r6kr glass-jbqb8w glass-1wd3ewq glass-1acoasx glass-11wthnw glass-1ja60sm",
    children: o
  }), e[17] = o, e[18] = y) : y = e[18];
  let S;
  return e[19] !== y || e[20] !== b ? (S = s3(rxc, {
    value: b,
    children: y
  }), e[19] = y, e[20] = b, e[21] = S) : S = e[21], S;
}
function emT(t) {
  return [t.path, t];
}
function tmT(t) {
  return t.kind === "mutable";
}
function nmT(t) {
  const e = ein(6),
    {
      value: n,
      onChange: i,
      placeholder: r
    } = t,
    s = r === void 0 ? "Summarize your changes..." : r;
  let o;
  e[0] !== i ? (o = l => i(l.currentTarget.value), e[0] = i, e[1] = o) : o = e[1];
  let a;
  return e[2] !== s || e[3] !== o || e[4] !== n ? (a = s3("div", {
    className: "glass-9f619 glass-f6zju3 glass-16b7oty glass-cnij5n glass-o7x2bt",
    children: s3(Fu.Root, {
      layout: "textarea",
      size: "xl",
      variant: "default",
      children: s3(Fu.Textarea, {
        "aria-label": "Commit summary",
        autoResize: !1,
        minRows: 3,
        onChange: o,
        placeholder: s,
        value: n
      })
    })
  }), e[2] = s, e[3] = o, e[4] = n, e[5] = a) : a = e[5], a;
}
function imT(t) {
  const e = ein(6),
    {
      label: n,
      onCommit: i,
      onDropdownClick: r,
      disabled: s
    } = t,
    o = n === void 0 ? "Commit & Push" : n,
    a = s === void 0 ? !1 : s;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    "aria-label": "Commit options"
  }, e[0] = l) : l = e[0];
  let c;
  return e[1] !== a || e[2] !== o || e[3] !== i || e[4] !== r ? (c = s3("div", {
    className: "glass-9f619 glass-78zum5 glass-6s0dn4 glass-f6zju3 glass-16b7oty glass-cnij5n glass-o7x2bt",
    children: s3(yki, {
      tone: "monochrome",
      disabled: a,
      dropdownTriggerProps: l,
      fullWidth: !0,
      onClick: i,
      onDropdownClick: r,
      size: "md",
      children: o
    })
  }), e[1] = a, e[2] = o, e[3] = i, e[4] = r, e[5] = c) : c = e[5], c;
}
function rmT(t) {
  const e = ein(24),
    {
      label: n,
      style: i,
      trailingAction: r
    } = t,
    {
      mutableFiles: s,
      inclusion: o,
      busyPaths: a,
      onAllFilesInclusionChange: l
    } = nL_(),
    c = o === "all",
    u = o === "some",
    d = s.length > 0 && l !== void 0,
    h = tL_();
  let p;
  e[0] !== o ? (p = KpT(o), e[0] = o, e[1] = p) : p = e[1];
  const f = p,
    g = n !== void 0 && n.length > 0 ? n : d ? f : void 0;
  let _;
  e[2] !== o || e[3] !== l ? (_ = () => {
    l?.($pT(o));
  }, e[2] = o, e[3] = l, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-9f619 glass-euugli glass-1e94bgo glass-ehausa glass-exx8yu glass-17v7654 glass-18d9i69 glass-yab65l"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-9f619 glass-euugli glass-1e94bgo glass-ehausa glass-exx8yu glass-17v7654 glass-18d9i69 glass-yab65l glass--default-marker"
    }
  }, e[5] = y) : y = e[5];
  const S = y[!!r << 0];
  let k;
  e[6] !== h || e[7] !== f || e[8] !== c || e[9] !== a || e[10] !== b || e[11] !== d || e[12] !== u ? (k = d ? s3(Cs, {
    content: s3(to, {
      title: f
    }),
    openDelay: 400,
    placement: "bottom",
    sameAxisOnly: !0,
    children: s3("label", {
      "data-changes-sidebar-checkbox-hit-target": "",
      htmlFor: h,
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
      children: s3(X3, {
        "aria-label": f,
        checked: c,
        disabled: a.size > 0,
        id: h,
        indeterminate: u,
        onCheckedChange: b
      })
    })
  }) : null, e[6] = h, e[7] = f, e[8] = c, e[9] = a, e[10] = b, e[11] = d, e[12] = u, e[13] = k) : k = e[13];
  let w;
  e[14] !== g ? (w = g ? s3("span", {
    className: "glass-euugli glass-1iyjqo2 glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu glass-1fcty0u",
    children: g
  }) : s3("span", {
    className: "glass-euugli glass-1iyjqo2 glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu glass-1fcty0u",
    "aria-hidden": !0
  }), e[14] = g, e[15] = w) : w = e[15];
  let T;
  e[16] !== r ? (T = r ? s3("span", {
    className: "glass-l56j7k glass-16bvwqk glass-78zum5 glass-6s0dn4 glass-8x9d4c glass-2lah0s glass-g01cxk glass-7io9iq glass-41520q glass-47corl glass-mfb51f glass-18e8gqr",
    children: r
  }) : null, e[16] = r, e[17] = T) : T = e[17];
  let I;
  return e[18] !== i || e[19] !== S || e[20] !== k || e[21] !== w || e[22] !== T ? (I = s3("div", {
    className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-11twubx glass-cnij5n",
    children: K$i("div", {
      "data-changes-sidebar-scope-row": "",
      ...S,
      style: i,
      children: [k, w, T]
    })
  }), e[18] = i, e[19] = S, e[20] = k, e[21] = w, e[22] = T, e[23] = I) : I = e[23], I;
}
function smT(t) {
  const e = ein(31),
    {
      emptyLabel: n,
      activeFilePath: i,
      draggable: r,
      fileIconVariant: s,
      getDragData: o,
      onFileClick: a,
      onItemContextMenu: l,
      onDiscard: c,
      stylexStyles: u,
      tone: d
    } = t,
    h = n === void 0 ? "No changes" : n,
    {
      files: p,
      filesByPath: f,
      discardableDirectories: g,
      busyPaths: _,
      onFileInclusionChange: b
    } = nL_();
  let y;
  e[0] !== p ? (y = p.map(omT), e[0] = p, e[1] = y) : y = e[1];
  const S = y;
  let k;
  e[2] !== _ ? (k = (U, j) => HpT(U, j, _), e[2] = _, e[3] = k) : k = e[3];
  const w = k;
  let T;
  e[4] !== f || e[5] !== w || e[6] !== b ? (T = U => {
    const {
      node: j,
      isDirectory: $
    } = U;
    if ($) return null;
    const H = f.get(j.path);
    if (H?.kind !== "mutable") return null;
    const W = H.inclusion === "included",
      z = YpT(H.inclusion);
    return s3(iL_, {
      checked: W,
      disabled: w(j.path, !1) || !b,
      indeterminate: H.inclusion === "partial",
      label: z,
      onCheckedChange: () => b?.(j.path, !W)
    });
  }, e[4] = f, e[5] = w, e[6] = b, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] !== f || e[9] !== w ? (A = U => {
    const {
      node: j,
      isDirectory: $
    } = U;
    if (w(j.path, $)) return s3("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-16bvwqk",
      children: s3(Ig, {
        "aria-label": `Discarding changes to ${j.path}`,
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      })
    });
    if ($) return null;
    const W = f.get(j.path);
    return W ? s3(rL_, {
      diff: W.diff,
      status: W.status
    }) : null;
  }, e[8] = f, e[9] = w, e[10] = A) : A = e[10];
  const P = A;
  let M;
  e[11] !== g || e[12] !== f || e[13] !== w || e[14] !== c ? (M = U => {
    const {
      node: j,
      isDirectory: $
    } = U;
    if (w(j.path, $) || c === void 0) return null;
    const H = f.get(j.path);
    return ($ ? g.has(j.path) : eL_(H)) ? s3("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-16bvwqk",
      children: s3(co, {
        "aria-label": `Discard changes to ${j.path}`,
        tone: "secondary",
        icon: "arrow-u-up-left",
        onClick: () => c($ ? {
          kind: "folder",
          path: j.path
        } : {
          kind: "file",
          path: j.path
        }),
        size: "sm",
        variant: "text"
      })
    }) : null;
  }, e[11] = g, e[12] = f, e[13] = w, e[14] = c, e[15] = M) : M = e[15];
  const N = M;
  let O;
  return e[16] !== i || e[17] !== r || e[18] !== h || e[19] !== s || e[20] !== o || e[21] !== w || e[22] !== a || e[23] !== l || e[24] !== I || e[25] !== P || e[26] !== N || e[27] !== u || e[28] !== d || e[29] !== S ? (O = s3("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-1iyjqo2 glass-b3r6kr glass-cnij5n",
    children: S.length === 0 ? s3("div", {
      className: "glass-9f619 glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: h
    }) : s3(C$r, {
      activeFilePath: i,
      animateFolderToggles: m3e.animateFolderToggles,
      draggable: r,
      fileIconVariant: s,
      files: S,
      getDragData: o,
      isRowDisabled: w,
      onFileClick: a,
      onItemContextMenu: l,
      pathLabelTooltip: "tooltip",
      renderLeadingAccessory: I,
      renderTrailingAccessory: P,
      renderTrailingAction: N,
      stylexStyles: u,
      tone: d,
      rowHeightPx: m3e.rowHeightPx
    })
  }), e[16] = i, e[17] = r, e[18] = h, e[19] = s, e[20] = o, e[21] = w, e[22] = a, e[23] = l, e[24] = I, e[25] = P, e[26] = N, e[27] = u, e[28] = d, e[29] = S, e[30] = O) : O = e[30], O;
}
function omT(t) {
  return {
    path: t.path,
    diff: t.diff
  };
}
var rxc,
  oL_,
  sxc,
  aL_,
  lL_,
  W8s,
  cL_ = L({
    "changes-sidebar.react.js"() {
      "use strict";

      E(), Rt(), nf(), fnn(), GpT(), rxc = qpT(null), oL_ = new Set(), sxc = {
        trailingIconSlot: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-16bvwqk",
          $$css: !0
        },
        trailingStatusPinned: {
          kVAEAm: "glass-10l6tqk",
          kCIrl2: "glass-1s3hisn",
          k87sOh: "glass-13vifvy",
          krVfgx: "glass-1ey2m1c",
          kZKoxP: "glass-1a6rlst",
          keoZOQ: "glass-r1yuqi",
          k1K539: "glass-4ii5y1",
          kY2c9j: "glass-1vjfegm",
          $$css: !0
        }
      }, aL_ = {
        added: {
          label: "Added",
          icon: "diff-added"
        },
        modified: {
          label: "Modified",
          icon: "diff-modified"
        },
        deleted: {
          label: "Deleted",
          icon: "diff-removed"
        },
        renamed: {
          label: "Renamed",
          icon: "diff-renamed"
        },
        untracked: {
          label: "Untracked",
          icon: "diff-added"
        }
      }, lL_ = {
        added: {
          kMwMTN: "glass-p6nzhx",
          $$css: !0
        },
        modified: {
          kMwMTN: "glass-4qtrdv",
          $$css: !0
        },
        deleted: {
          kMwMTN: "glass-ku4wcm",
          $$css: !0
        },
        renamed: {
          kMwMTN: "glass-1rbygr4",
          $$css: !0
        },
        untracked: {
          kMwMTN: "glass-p6nzhx",
          $$css: !0
        }
      }, W8s = Object.assign(sL_, {
        Root: sL_,
        Summary: nmT,
        CommitButton: imT,
        ScopeRow: rmT,
        Tree: smT
      });
    }
  });
import { c as uL_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Y$i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function amT(t) {
  return t.map(e => ({
    path: e.path,
    diffKey: S3e(e),
    status: e.status,
    diff: {
      additions: e.additions,
      deletions: e.deletions
    }
  }));
}