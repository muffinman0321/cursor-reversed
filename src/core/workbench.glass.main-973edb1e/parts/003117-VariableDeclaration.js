var jO_,
  $O_,
  Kxc,
  iUs,
  HO_,
  WO_,
  Yxc = L({
    "diff-tab-content.react.js"() {
      "use strict";

      E(), Rt(), Su(), qt(), s0(), Sd(), Hl(), pJ(), gFi(), iS(), WIn(), eme(), vb(), Ug(), Ss(), j1(), qf(), Wpe(), Bh(), HEc(), F_(), Av(), AYe(), Xpc(), k1(), pu(), OM_(), HF(), p4n(), GG(), VJv(), F0(), UOs(), KV(), kd(), Yn(), itn(), eQ(), JX(), tPt(), ePt(), XEc(), J6s(), aYe(), rnn(), xc(), dy(), a3(), QM_(), Xg(), tK(), iIc(), j3_(), $Ic(), kBn(), z3_(), WLn(), zuT(), jhT(), opT(), hpT(), bpT(), IpT(), gce(), Tdt(), XN_(), ZN_(), CL_(), IL_(), WmT(), ZmT(), Wdc(), nfT(), w_(), S1(), KO(), Cu(), Bb(), fu(), L7e(), mcc(), qL_(), X2t(), NJv(), zL_(), Z8s(), ogT(), cgT(), pgT(), SN_(), ltn(), q8s(), BgT(), qgT(), KgT(), imc(), lmc(), SL_(), dvT(), vvT(), yvT(), PN_(), CvT(), IvT(), jO_ = 6, $O_ = "unstaged", Kxc = Object.freeze([]), iUs = Object.freeze([]), HO_ = Object.freeze([]), WO_ = new Map([[Ou.DIFF_TAB_COMMIT, "commit"], [Ou.DIFF_TAB_COMMIT_AND_PUSH, "commitAndPush"], [Ou.DIFF_TAB_CREATE_BRANCH, "createBranch"], [Ou.DIFF_TAB_PUSH, "push"], [Ou.DIFF_TAB_CREATE_PR, "createPr"]]);
    }
  });
function RvT(t) {
  if (!t.hasAgentReference) return {
    kind: "loading"
  };
  if (t.hasAgentWorkspace) return {
    kind: "live"
  };
  switch (t.machineReachabilityStatus) {
    case "unreachable":
      return {
        kind: "cached"
      };
    case "forbidden":
    case "private-worker":
      return {
        kind: "unavailable",
        reason: t.machineReachabilityStatus
      };
    case "loading":
    case "reachable":
    case "preparing":
      return {
        kind: "loading"
      };
    default:
      return t.machineReachabilityStatus;
  }
}
var PvT = L({
    "agent-changes-tab-state.js"() {
      "use strict";

      E();
    }
  }),
  GO_ = {};
fa(GO_, {
  AgentChangesTabContent: () => NvT
});
import { c as qO_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as lH, jsxs as MvT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DvT(t) {
  const e = qO_(30),
    {
      cachedDiff: n,
      ownerAgentId: i
    } = t,
    {
      workspace: r
    } = ox(),
    s = Qe(Sb),
    o = Qe(el),
    a = nIc(n.diffs);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    rootMargin: m8s
  }, e[0] = l) : l = e[0];
  const {
    intersectionObserver: c,
    setRootRef: u
  } = Uvi(l);
  let d;
  e[1] !== u ? (d = A => {
    u(A?.viewportElement ?? null);
  }, e[1] = u, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== s || e[4] !== o ? (p = async A => (await s.writeText(A.path), o.notify({
    severity: ii.Info,
    message: "Copied path to clipboard",
    id: lm.copyDiffPath
  }), !0), e[3] = s, e[4] = o, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== f || e[7] !== c || e[8] !== i || e[9] !== r ? (g = (A, P, M) => {
    const N = S3e(A);
    return lH(SIc, {
      diff: A,
      diffKey: N,
      diffListModel: P,
      diffSearch: M,
      interactionMode: "readOnly",
      intersectionObserver: c,
      onAddSelectionToChat: VO_,
      onCollectSelectionMentions: KO_,
      onCopyPath: f,
      onSelectionActivated: YO_,
      onSelectionCleared: XO_,
      ownerAgentId: i,
      prUrl: void 0,
      serviceWorkspace: r
    }, N);
  }, e[6] = f, e[7] = c, e[8] = i, e[9] = r, e[10] = g) : g = e[10];
  const _ = g;
  let b = 0,
    y = 0;
  for (const A of n.diffs) b = b + A.additions, y = y + A.deletions;
  let S;
  e[11] !== b || e[12] !== y ? (S = {
    additions: b,
    deletions: y
  }, e[11] = b, e[12] = y, e[13] = S) : S = e[13];
  const k = S;
  if (n.status === "loading") {
    let A;
    return e[14] === Symbol.for("react.memo_cache_sentinel") ? (A = lH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
      "data-component": "cached-agent-changes",
      "data-loading": !0,
      children: lH(e6, {
        label: "Loading changes"
      })
    }), e[14] = A) : A = e[14], A;
  }
  if (n.status === "error") {
    let A;
    return e[15] === Symbol.for("react.memo_cache_sentinel") ? (A = lH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
      "data-component": "cached-agent-changes",
      children: lH(yp, {
        body: "Couldn't load this agent's changes."
      })
    }), e[15] = A) : A = e[15], A;
  }
  if (n.diffs.length === 0) {
    let A;
    return e[16] === Symbol.for("react.memo_cache_sentinel") ? (A = lH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
      "data-component": "cached-agent-changes",
      children: lH(yp, {
        body: "No changes"
      })
    }), e[16] = A) : A = e[16], A;
  }
  let w;
  e[17] !== n.diffs.length || e[18] !== k.additions || e[19] !== k.deletions ? (w = lH("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
    children: lH(QfT, {
      additions: k.additions,
      deletions: k.deletions,
      fileCount: n.diffs.length,
      filterScope: "branch",
      scopeSwitchingDisabled: !0
    })
  }), e[17] = n.diffs.length, e[18] = k.additions, e[19] = k.deletions, e[20] = w) : w = e[20];
  let T;
  e[21] !== n.diffs || e[22] !== n.fileContentsOmitted || e[23] !== a || e[24] !== h || e[25] !== _ ? (T = lH("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-b3r6kr",
    children: lH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
      children: n.fileContentsOmitted ? lH(yp, {
        body: aAs,
        title: oAs
      }) : lH(NIc, {
        diffs: n.diffs,
        model: a,
        onScrollAreaRef: h,
        renderDiffCard: _,
        totalDiffCount: n.diffs.length
      })
    })
  }), e[21] = n.diffs, e[22] = n.fileContentsOmitted, e[23] = a, e[24] = h, e[25] = _, e[26] = T) : T = e[26];
  let I;
  return e[27] !== w || e[28] !== T ? (I = MvT("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
    "data-component": "cached-agent-changes",
    children: [w, T]
  }), e[27] = w, e[28] = T, e[29] = I) : I = e[29], I;
}
function NvT(t) {
  const e = qO_(31),
    n = _f(),
    {
      workspace: i
    } = ox(),
    r = tq(t.bcId),
    s = r.kind === "ready" ? r.agentReference : void 0,
    o = s6(s, Oc.Git),
    a = !!(s && !o);
  let l;
  e[0] !== a ? (l = {
    enabled: a
  }, e[0] = a, e[1] = l) : l = e[1];
  const c = gYe(i, s?.header.id, l),
    u = !!s,
    d = !!o;
  let h;
  e[2] !== c.status || e[3] !== u || e[4] !== d ? (h = RvT({
    hasAgentReference: u,
    hasAgentWorkspace: d,
    machineReachabilityStatus: c.status
  }), e[2] = c.status, e[3] = u, e[4] = d, e[5] = h) : h = e[5];
  const p = h,
    {
      repoUrls: f,
      primaryActiveBranchName: g
    } = G$(s?.header),
    {
      pinnedBaseCommit: _,
      isResolving: b
    } = tmc(i, p.kind === "cached" ? s?.header : void 0);
  let y;
  e[6] !== _ || e[7] !== g || e[8] !== f[0] ? (y = rmc({
    pinnedBaseCommit: _,
    branchName: g,
    repoUrl: f[0]
  }), e[6] = _, e[7] = g, e[8] = f[0], e[9] = y) : y = e[9];
  const S = p.kind === "cached" && !b;
  let k;
  e[10] !== y || e[11] !== S ? (k = {
    target: y,
    enabled: S
  }, e[10] = y, e[11] = S, e[12] = k) : k = e[12];
  const w = smc(i, p.kind === "cached" ? t.bcId : null, k);
  let T;
  e: {
    if (!s || !o) {
      T = void 0;
      break e;
    }
    let A;
    e[13] !== n || e[14] !== s || e[15] !== o ? (A = {
      ...n,
      workspace: o,
      resolvedAgentReference: s,
      showPrTabForPrUrl: n.showPrTabForPrUrl,
      activateDiffTab: zO_,
      selectionMenuSideChatAvailable: !1
    }, e[13] = n, e[14] = s, e[15] = o, e[16] = A) : A = e[16], T = A;
  }
  const I = T;
  if (r.kind === "error") {
    let A;
    return e[17] === Symbol.for("react.memo_cache_sentinel") ? (A = lH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
      children: lH(yp, {
        body: "Unable to load cloud agent changes"
      })
    }), e[17] = A) : A = e[17], A;
  }
  switch (p.kind) {
    case "cached":
      {
        if (!s) throw new Error("Cached agent changes require an agent reference");
        let A;
        return e[18] !== w || e[19] !== s.header.id ? (A = lH(DvT, {
          cachedDiff: w,
          ownerAgentId: s.header.id
        }), e[18] = w, e[19] = s.header.id, e[20] = A) : A = e[20], A;
      }
    case "unavailable":
      {
        const A = p.reason === "forbidden" ? "You are not authorized to access this agent's changes." : "Changes are not available for self-hosted workers from this workspace.";
        let P;
        return e[21] !== A ? (P = lH("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
          children: lH(yp, {
            body: A
          })
        }), e[21] = A, e[22] = P) : P = e[22], P;
      }
    case "loading":
      {
        let A;
        return e[23] === Symbol.for("react.memo_cache_sentinel") ? (A = lH("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
          "data-loading": !0,
          children: lH(e6, {
            ariaLabel: "Loading cloud agent changes",
            label: "Loading changes"
          })
        }), e[23] = A) : A = e[23], A;
      }
    case "live":
      {
        if (!s || !o || !I) throw new Error("Live agent changes require a materialized workspace");
        let A;
        e[24] !== t.initialFilterScope || e[25] !== t.initialFilterScopeRequestId || e[26] !== t.presentationRequest ? (A = lH(UO_, {
          initialFilterScope: t.initialFilterScope,
          initialFilterScopeRequestId: t.initialFilterScopeRequestId,
          presentationRequest: t.presentationRequest
        }), e[24] = t.initialFilterScope, e[25] = t.initialFilterScopeRequestId, e[26] = t.presentationRequest, e[27] = A) : A = e[27];
        let P;
        return e[28] !== I || e[29] !== A ? (P = lH(Aen.Provider, {
          value: I,
          children: A
        }), e[28] = I, e[29] = A, e[30] = P) : P = e[30], P;
      }
    default:
      return p;
  }
}
var zO_,
  VO_,
  KO_,
  YO_,
  XO_,
  LvT = L({
    "agent-changes-tab-content.react.js"() {
      "use strict";

      E(), Rt(), lFi(), zd(), o6(), GG(), Yn(), r6(), S1(), Dht(), xc(), dy(), mee(), Yxc(), Z8s(), imc(), lmc(), Xg(), t3_(), iIc(), y3_(), _Xe(), gce(), Tdt(), PvT(), zO_ = () => {}, VO_ = () => {}, KO_ = () => [], YO_ = () => {}, XO_ = () => {};
    }
  }),
  QO_ = {};
fa(QO_, {
  AgentFilesTabContent: () => FvT
});
import { c as Xxc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as OvT } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZMt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FvT(t) {
  const e = Xxc(62),
    {
      bcId: n,
      file: i,
      label: r,
      ownerAgentId: s
    } = t,
    o = _f(),
    a = ji(o.workspace, dh),
    l = tq(n),
    c = l.kind === "ready" ? l.agentReference : void 0,
    u = s6(c, Oc.Files),
    d = c !== void 0,
    h = i?.requestId;
  let p;
  e[0] !== d || e[1] !== h ? (p = {
    enabled: d,
    recheckUnreachableOn: h
  }, e[0] = d, e[1] = h, e[2] = p) : p = e[2];
  const f = gYe(o.workspace, c?.header.id, p),
    g = BvT(u),
    _ = u !== void 0;
  let b;
  e[3] !== l.kind || e[4] !== f.status || e[5] !== _ ? (b = KDw({
    agentLoadState: l.kind,
    hasAgentWorkspace: _,
    machineReachabilityStatus: f.status
  }), e[3] = l.kind, e[4] = f.status, e[5] = _, e[6] = b) : b = e[6];
  const y = b,
    S = f.status,
    [k, w] = OvT(),
    T = i?.requestId;
  let I;
  e[7] !== k || e[8] !== S || e[9] !== T ? (I = YDw({
    requestId: T,
    deletion: k,
    reachability: S
  }), e[7] = k, e[8] = S, e[9] = T, e[10] = I) : I = e[10];
  const A = I;
  let P;
  e[11] !== c || e[12] !== u || e[13] !== o ? (P = c && u ? {
    ...o,
    workspace: u,
    resolvedAgentReference: c,
    activateDiffTab: JO_,
    selectionMenuSideChatAvailable: !1
  } : void 0, e[11] = c, e[12] = u, e[13] = o, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] !== n || e[16] !== r || e[17] !== s || e[18] !== a ? (N = (G, Y) => {
    a.beginEditorPanelOpen(s), iAv({
      tabPersistenceService: a,
      bcId: n,
      label: r,
      ownerAgentId: s,
      uri: G,
      selection: Y
    });
  }, e[15] = n, e[16] = r, e[17] = s, e[18] = a, e[19] = N) : N = e[19];
  const O = N;
  let U;
  e[20] !== S ? (U = G => {
    w({
      requestId: G,
      reachability: S
    });
  }, e[20] = S, e[21] = U) : U = e[21];
  const j = U,
    {
      manager: $,
      groupId: H,
      tabId: W
    } = o$();
  let z;
  e[22] !== i || e[23] !== H || e[24] !== $ || e[25] !== t || e[26] !== W ? (z = G => {
    const Y = ZDw(i, G);
    Y !== void 0 && $.replace({
      groupId: H,
      tabId: W,
      kind: Ot.AgentFiles,
      props: {
        ...t,
        file: Y
      }
    });
  }, e[22] = i, e[23] = H, e[24] = $, e[25] = t, e[26] = W, e[27] = z) : z = e[27];
  const K = z;
  if (A === "awaiting-machine") {
    let G;
    return e[28] === Symbol.for("react.memo_cache_sentinel") ? (G = ZMt(ZO_, {}), e[28] = G) : G = e[28], G;
  }
  switch (y.kind) {
    case "loading":
      {
        let G;
        return e[29] === Symbol.for("react.memo_cache_sentinel") ? (G = ZMt(ZO_, {}), e[29] = G) : G = e[29], G;
      }
    case "unavailable":
      {
        const G = e6_[y.reason];
        let Y;
        return e[30] !== G ? (Y = ZMt("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr",
          children: ZMt(yp, {
            body: G
          })
        }), e[30] = G, e[31] = Y) : Y = e[31], Y;
      }
    case "live":
    case "file-only":
      {
        const G = y.kind === "live" ? g : Qxc;
        let Y, Q, X, ee, te, ie, re, se;
        if (e[32] !== n || e[33] !== i || e[34] !== A || e[35] !== G || e[36] !== j || e[37] !== K || e[38] !== O || e[39] !== s) {
          const de = i ? XDw({
              bcId: n,
              path: i.path,
              folders: G
            }) : void 0,
            ue = A === "missing";
          Y = $0_, Q = `agent-files:${s}:${n}`, X = ue ? "This file no longer exists." : "No file to show.", ee = i && de && !ue ? {
            uriString: de.uri.toString(),
            headerUriString: QDw(de).toString(),
            selection: i.selection,
            requestId: i.requestId
          } : void 0, te = j, ie = K, re = O, se = de?.treeUri?.toString(), e[32] = n, e[33] = i, e[34] = A, e[35] = G, e[36] = j, e[37] = K, e[38] = O, e[39] = s, e[40] = Y, e[41] = Q, e[42] = X, e[43] = ee, e[44] = te, e[45] = ie, e[46] = re, e[47] = se;
        } else Y = e[40], Q = e[41], X = e[42], ee = e[43], te = e[44], ie = e[45], re = e[46], se = e[47];
        const oe = y.kind === "live" && G.length > 0;
        let le;
        e[48] !== Y || e[49] !== Q || e[50] !== X || e[51] !== ee || e[52] !== te || e[53] !== ie || e[54] !== re || e[55] !== se || e[56] !== oe ? (le = ZMt(Y, {
          controllerKey: Q,
          emptyStateText: X,
          file: ee,
          onFileDeleted: te,
          onModePicked: ie,
          onShowFile: re,
          treeUriString: se,
          showTree: oe
        }), e[48] = Y, e[49] = Q, e[50] = X, e[51] = ee, e[52] = te, e[53] = ie, e[54] = re, e[55] = se, e[56] = oe, e[57] = le) : le = e[57];
        const ce = le;
        let ae;
        return e[58] !== M || e[59] !== y.kind || e[60] !== ce ? (ae = M && y.kind === "live" ? ZMt(Aen.Provider, {
          value: M,
          children: ce
        }) : ce, e[58] = M, e[59] = y.kind, e[60] = ce, e[61] = ae) : ae = e[61], ae;
      }
    default:
      return y;
  }
}
function ZO_() {
  const t = Xxc(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = ZMt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
    "data-loading": !0,
    children: ZMt(e6, {
      ariaLabel: "Loading agent files",
      label: "Loading files"
    })
  }), t[0] = e) : e = t[0], e;
}
function BvT(t) {
  const e = Xxc(4),
    n = $y(t, J_);
  let i;
  e[0] !== n ? (i = () => n?.getWorkspace().folders, e[0] = n, e[1] = i) : i = e[1];
  const r = i,
    s = Lp(n?.onDidChangeWorkspaceFolders, r);
  let o;
  return e[2] !== s ? (o = s?.map(UvT) ?? Qxc, e[2] = s, e[3] = o) : o = e[3], o;
}
function UvT(t) {
  return t.uri;
}
var Qxc,
  JO_,
  e6_,
  jvT = L({
    "agent-files-tab-content.react.js"() {
      "use strict";

      E(), Rt(), zd(), o6(), w_(), Yn(), a3(), Sd(), l_(), mee(), Xg(), z0_(), gce(), Tdt(), ptc(), Qxc = [], JO_ = () => {}, e6_ = {
        unreachable: "The worker's machine may not be running.",
        forbidden: "You are not authorized to access this agent's files.",
        "load-error": "Unable to load this agent's files."
      };
    }
  });
function $vT(t, e = []) {
  const n = new Map(),
    i = GvT(e);
  for (const r of t.getDiagnostics().workspaces) {
    const s = HvT(r.remoteAuthority),
      o = i.get(r.workspaceId);
    n.set(r.workspaceId, {
      displayName: r.displayName || "This workspace",
      environmentLabel: s.label,
      environmentKind: s.kind,
      agentSessionLabel: o?.agentSessionLabel,
      repoLabel: o?.repoLabel,
      branchLabel: o?.branchLabel
    });
  }
  return n;
}
function HvT(t) {
  const e = c_(t);
  switch (e.type) {
    case "local":
      return {
        label: void 0,
        kind: e.type
      };
    case "remote-ssh":
      return {
        label: `SSH: ${e.host}`,
        kind: e.type
      };
    case "remote-wsl":
      return {
        label: `WSL: ${e.host}`,
        kind: e.type
      };
    case "dev-container":
      return {
        label: `Dev container: ${e.name}`,
        kind: e.type
      };
    case "background-agent":
      return {
        label: "Background agent",
        kind: e.type
      };
    default:
      return e;
  }
}
function t6_(t, e, n, i) {
  const r = zvT(t, e, n);
  return i?.isCurrent ? `Current: ${r}` : r;
}
function WvT(t, e) {
  if (!t) return;
  const n = e.get(t);
  if (n) return i6_(n6_(t, n.displayName), n);
}
function GvT(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.environment.value.id,
      r = n.trackedGitRepos.value,
      o = Fk(r)[0],
      a = {
        agentSessionLabel: qvT(n.name.value),
        repoLabel: o ? FC(o) : void 0,
        branchLabel: wcs(r),
        lastUpdatedAt: n.lastUpdatedAt.value
      },
      l = e.get(i);
    (!l || l.lastUpdatedAt < a.lastUpdatedAt) && e.set(i, a);
  }
  return e;
}
function qvT(t) {
  const e = t.trim();
  if (!(!e || e === wG)) return e;
}
function zvT(t, e, n) {
  if (!t) return n;
  const i = e.get(t);
  return i ? i6_(n6_(t, i.displayName), i) : n;
}
function n6_(t, e) {
  return t === eI.id ? r6_ : e;
}
function i6_(t, e) {
  const n = e.environmentKind ?? "local",
    i = [n === "background-agent" && e.repoLabel ? e.repoLabel : t];
  return n === "background-agent" && (Zxc(i, e.agentSessionLabel), Zxc(i, e.branchLabel)), Zxc(i, e.environmentLabel ?? e.remoteHostLabel), i.join(" \xB7 ");
}
function Zxc(t, e) {
  const n = e?.trim();
  if (!n) return;
  const i = n.toLocaleLowerCase();
  t.some(r => r.toLocaleLowerCase() === i) || t.push(n);
}
var r6_,
  s6_ = L({
    "output-tab-labels.js"() {
      "use strict";

      E(), Sd(), vb(), mm(), r6_ = "Root";
    }
  });
function VvT(t, e) {
  const n = [],
    i = [],
    r = [],
    s = [];
  for (const o of t) o.workspaceId === eI.id ? n.push(o) : o.workspaceId === e ? i.push(o) : o.workspaceId ? s.push(o) : r.push(o);
  return {
    rootWorkbenchDescriptors: n,
    matchingWorkspaceDescriptors: i,
    noWorkspaceIdDescriptors: r,
    otherWorkspaceDescriptors: s,
    otherWorkspaceGroups: Array.from(s.reduce((o, a) => {
      const l = a.workspaceId;
      if (!l) return o;
      let c = o.get(l);
      return c || (c = [], o.set(l, c)), c.push(a), o;
    }, new Map()), ([o, a]) => ({
      workspaceId: o,
      descriptors: a
    })),
    orderedDescriptors: [...n, ...i, ...r, ...s]
  };
}
var KvT = L({
  "output-tab-descriptor-groups.js"() {
    "use strict";

    E(), Sd();
  }
});
function YvT(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function XvT(t, e) {
  if (t) return {
    channelId: t,
    requestId: e
  };
}
function Jxc(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.channelId === e.channelId && t.requestId === e.requestId;
}
function eAc(t) {
  return t.kind === "none" ? void 0 : t.identity;
}
function QvT(t, e, n) {
  if (Jxc(eAc(t), n)) return {
    request: t,
    lastRequestGeneration: e
  };
  if (n === void 0) return {
    request: {
      kind: "none"
    },
    lastRequestGeneration: e
  };
  const i = e + 1;
  return {
    request: {
      kind: "pending",
      identity: n,
      generation: i
    },
    lastRequestGeneration: i
  };
}
function iHi(t, e) {
  return t.orderedDescriptors.some(n => n.id === e);
}
function ZvT(t, e) {
  const n = t.matchingWorkspaceDescriptors.find(i => i.label === l6_);
  return n !== void 0 ? n.id : e !== void 0 && iHi(t, e) ? e : t.orderedDescriptors[0]?.id ?? "";
}
function tAc(t) {
  return t.kind !== "pending" ? t : {
    kind: "acknowledged",
    identity: t.identity,
    generation: t.generation
  };
}
function o6_(t, e) {
  const n = VvT(e.descriptors, e.workspaceId),
    i = t?.request ?? {
      kind: "none"
    },
    r = t !== void 0 && t.workspaceId !== e.workspaceId,
    s = r && Jxc(eAc(i), e.explicitRequest),
    o = QvT(i, t?.lastRequestGeneration ?? 0, e.explicitRequest);
  let a = s ? tAc(o.request) : o.request;
  const l = a.kind === "none" ? void 0 : a.identity.channelId;
  let c = t?.selectedId ?? "";
  return a.kind === "pending" && e.isActive && iHi(n, a.identity.channelId) ? (c = a.identity.channelId, a = tAc(a)) : (r || !iHi(n, c)) && (c = (t === void 0 && l !== void 0 && iHi(n, l) ? l : void 0) ?? ZvT(n, e.activeOutputChannelId)), {
    sourceDescriptors: e.descriptors,
    descriptorGroups: n,
    selectedId: c,
    request: a,
    lastRequestGeneration: o.lastRequestGeneration,
    workspaceId: e.workspaceId,
    activeOutputChannelId: e.activeOutputChannelId,
    isActive: e.isActive
  };
}
function a6_(t, e) {
  return t.sourceDescriptors === e.descriptors && t.workspaceId === e.workspaceId && t.activeOutputChannelId === e.activeOutputChannelId && t.isActive === e.isActive && Jxc(eAc(t.request), e.explicitRequest);
}
function JvT(t) {
  return o6_(void 0, t);
}
function e_T(t, e) {
  switch (e.type) {
    case "reconcile":
      return a6_(t, e.input) ? t : o6_(t, e.input);
    case "manual-select":
      {
        if (!iHi(t.descriptorGroups, e.channelId)) return t;
        const n = tAc(t.request);
        return t.selectedId === e.channelId && n === t.request ? t : {
          ...t,
          selectedId: e.channelId,
          request: n
        };
      }
    default:
      return e;
  }
}
var l6_,
  nAc = L({
    "output-tab-state.js"() {
      "use strict";

      E(), KvT(), l6_ = "Window";
    }
  });
import { c as t_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function n_T(t, e) {
  const n = t_T(6);
  let i;
  n[0] !== e.onDidRegisterChannel || n[1] !== e.onDidRemoveChannel ? (i = sn.any(e.onDidRegisterChannel, e.onDidRemoveChannel), n[0] = e.onDidRegisterChannel, n[1] = e.onDidRemoveChannel, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== t ? (s = () => t.getChannelDescriptors(), n[3] = t, n[4] = s) : s = n[4];
  const o = s;
  let a;
  return n[5] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    isEqual: YvT
  }, n[5] = a) : a = n[5], Lp(r, o, a);
}
var i_T = L({
  "use-output-channel-descriptors.react.js"() {
    "use strict";

    E(), qt(), w_(), nAc();
  }
});
import { c as r_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useReducer as s_T } from "./react-runtime/react/esm-index-production.js";
function o_T(t) {
  const e = r_T(3),
    [n, i] = s_T(e_T, t, JvT);
  a6_(n, t) || i({
    type: "reconcile",
    input: t
  });
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = a => {
    i({
      type: "manual-select",
      channelId: a
    });
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  return e[1] !== n ? (o = {
    snapshot: n,
    selectChannel: s
  }, e[1] = n, e[2] = o) : o = e[2], o;
}
var a_T = L({
  "use-output-tab-snapshot.react.js"() {
    "use strict";

    E(), nAc();
  }
});
import { c as l_T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function c_T(t, e) {
  return t.displayName === e.displayName && t.remoteHostLabel === e.remoteHostLabel && t.environmentLabel === e.environmentLabel && t.environmentKind === e.environmentKind && t.agentSessionLabel === e.agentSessionLabel && t.repoLabel === e.repoLabel && t.branchLabel === e.branchLabel;
}
function u_T(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r === void 0 || !c_T(i, r)) return !1;
  }
  return !0;
}
function d_T(t, e) {
  return u_T(t.workspaceInfoById, e.workspaceInfoById);
}
function h_T(t, e) {
  const n = l_T(5),
    i = bpC(e);
  let r;
  n[0] !== e || n[1] !== i || n[2] !== t ? (r = () => ({
    headerFieldsToken: i,
    workspaceInfoById: $vT(t, e)
  }), n[0] = e, n[1] = i, n[2] = t, n[3] = r) : r = n[3];
  const s = r;
  let o;
  return n[4] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    isEqual: d_T
  }, n[4] = o) : o = n[4], Lp(t.onDidChangeDiagnostics, s, o).workspaceInfoById;
}
var p_T = L({
    "use-output-tab-workspace-info.react.js"() {
      "use strict";

      E(), QDe(), w_(), s6_();
    }
  }),
  c6_ = {};
fa(c6_, {
  OutputTabContent: () => v_T
});
import { useCallback as rin, useEffect as u6_, useMemo as NBn, useRef as rUs, useState as m_T } from "./react-runtime/react/esm-index-production.js";
import { jsx as kre, jsxs as rHi, Fragment as f_T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function g_T(t) {
  switch (t) {
    case "off":
    case "on":
    case "wordWrapColumn":
    case "bounded":
      return t;
    case !0:
      return "on";
    default:
      return "off";
  }
}
function d6_(t) {
  const e = {
      wordWrap: "on",
      lineNumbers: "off",
      glyphMargin: !1,
      lineDecorationsWidth: 20,
      rulers: [],
      folding: !1,
      scrollBeyondLastLine: !1,
      renderLineHighlight: "none",
      minimap: {
        enabled: !1
      },
      renderValidationDecorations: "editable",
      readOnly: !0,
      links: !0,
      stickyScroll: {
        enabled: !1
      },
      unicodeHighlight: {
        nonBasicASCII: !1,
        invisibleCharacters: !1,
        ambiguousCharacters: !1
      }
    },
    n = t.getValue("[Log]");
  return n?.["editor.minimap.enabled"] && (e.minimap = {
    enabled: !0
  }), n && "editor.wordWrap" in n && (e.wordWrap = g_T(n["editor.wordWrap"])), e;
}