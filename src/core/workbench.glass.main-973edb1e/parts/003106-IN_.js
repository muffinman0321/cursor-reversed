function IN_({
  composerDataHandle: t,
  composerDataService: e,
  composerDiffScopeService: n,
  composerEventService: i,
  logService: r,
  toWorkspaceRelativePath: s
}) {
  const o = t.composerId,
    [a, l] = U8s(0),
    c = Jnn([]),
    u = Jnn(void 0),
    d = Jnn(void 0),
    h = Jnn(void 0),
    p = Jnn(0),
    [f, g] = U8s(0),
    _ = Jnn(0),
    [b, y] = U8s(0),
    [S, k] = U8s({
      status: "idle"
    }),
    w = jo(S),
    T = Mye(xN_),
    I = lhT(X => yN_({
      composerDataHandle: X,
      composerDataService: e
    }), [e]),
    A = O2(t, I),
    P = q$i(() => yN_({
      composerDataHandle: t,
      composerDataService: e
    }), [t, e, A, a]),
    M = P === void 0 ? void 0 : `${chT(P)}|sub:${b}`,
    N = jo(P),
    O = jo(M),
    U = jo(a);
  EN_(() => {
    const X = () => {
        const ue = _.current;
        ue > 0 && (_.current = 0, y(pe => pe + ue));
      },
      ee = () => {
        T.cancel(), c.current = [], u.current = void 0, d.current = void 0, h.current = void 0, p.current = 0, X(), g(ue => ue + 1), l(ue => ue + 1);
      };
    let te = !1;
    const ie = ue => {
        T.isTriggered() || T.trigger(async () => {
          const pe = p.current;
          p.current = 0;
          const me = N.current;
          let fe;
          if (ue.shouldReseedFromTurn && me?.isGenerating === !0) {
            const be = await jKl({
              vsContext: {
                composerDataService: e
              },
              composerDataHandle: t,
              pairIndex: me.pairIndex,
              aiHeaders: [...me.aiHeaders],
              diffScopeService: n
            });
            if (te) return;
            const ge = be.map(UKl),
              _e = n8r(ge),
              Ee = j8s(me),
              ye = u.current !== _e || h.current !== Ee;
            c.current = ge, u.current = _e, h.current = Ee, fe = be.length, ye || (fe = void 0);
          }
          (pe > 0 || fe !== void 0) && g(be => be + 1), X(), l(be => be + 1);
        });
      },
      re = ue => {
        ue.composerId !== o && (_.current += 1);
        const pe = ue.composerId === o || N.current?.isGenerating === !0;
        let me = !0;
        if (pe && ue.uri !== void 0 && (ue.beforeContent !== void 0 || ue.afterContent !== void 0)) {
          const fe = c.current;
          c.current = [...fe, {
            kind: "edit",
            path: ue.uri?.fsPath,
            index: fe.length,
            beforeContent: ue.beforeContent,
            afterContent: ue.afterContent,
            isSuccessful: !0
          }], me = !1;
        }
        p.current += 1, ie({
          reason: "edit",
          shouldReseedFromTurn: me
        });
      },
      se = ue => {
        ue.composerId !== o && (_.current += 1), ie({
          reason: "non-edit",
          shouldReseedFromTurn: !0
        });
      },
      oe = ue => ue === o || Sfv({
        composerDataService: e,
        composerId: ue,
        ancestorComposerId: o
      }),
      le = sn.filter(i.onDidFinishStreamChat, ue => ue.composerId === o)(ee),
      ce = sn.filter(i.onDidComposerStopGenerating, ue => ue.composerId === o)(ee),
      ae = sn.filter(i.onDidFinishAiEditToolCall, ue => oe(ue.composerId))(re),
      de = sn.filter(i.onDidDeleteFileToolCall, ue => oe(ue.composerId))(se);
    return () => {
      te = !0, T.cancel(), le.dispose(), ce.dispose(), ae.dispose(), de.dispose();
    };
  }, [i, o, T, t, e, n, N, O, U]), EN_(() => {
    if (P === void 0) {
      const ie = w.current;
      if (UB(t)?.status === "generating" && ie.status === "loaded" && ie.requestKey.startsWith(`${o}:`)) return;
      k({
        status: "idle"
      });
      return;
    }
    if (M === void 0) return;
    const X = j8s(P);
    if (P.isGenerating && h.current !== X) {
      const ie = c.current.length > 0;
      c.current = [], u.current = void 0, d.current = void 0, h.current = X, p.current = 0, ie && g(re => re + 1);
    }
    if (P.isGenerating) {
      if (!(c.current.length === 0 && d.current !== M)) return;
      const re = M;
      d.current = re, jKl({
        vsContext: {
          composerDataService: e
        },
        composerDataHandle: t,
        pairIndex: P.pairIndex,
        aiHeaders: [...P.aiHeaders],
        diffScopeService: n
      }).then(se => {
        if (d.current !== re || h.current !== X) return;
        const le = [...se, ...c.current].map(UKl);
        c.current = le, u.current = n8r(le), g(ce => ce + 1);
      });
      return;
    }
    d.current !== void 0 && (d.current = void 0);
    const ee = w.current;
    if (ee.status === "loaded" && ee.requestKey === M) return;
    let te = !1;
    return k(ie => ie.status === "loaded" && ie.requestKey === M ? ie : {
      status: "loading",
      turnKey: P.turnKey,
      requestKey: M,
      previousScopeResult: ie.status === "loaded" ? ie.scopeResult : ie.status === "loading" ? ie.previousScopeResult : void 0
    }), kfv({
      vsContext: {
        composerDataService: e
      },
      composerDataHandle: t,
      pairIndex: P.pairIndex,
      aiHeaders: [...P.aiHeaders],
      diffScopeService: n
    }).then(ie => {
      te || (k({
        status: "loaded",
        turnKey: P.turnKey,
        requestKey: M,
        liveTurnKey: j8s(P),
        scopeResult: ie
      }), P.isGenerating || (c.current = [], u.current = void 0, h.current = void 0, g(re => re + 1)));
    }).catch(ie => {
      te || (r.error(`[useLastTurnDiffScope] Failed to resolve last-turn diff scope (composerId=${o}, turnKey=${P.turnKey}):`, ie), k({
        status: "error",
        turnKey: P.turnKey,
        requestKey: M
      }));
    }), () => {
      te = !0;
    };
  }, [t, e, n, o, w, P, M, f, r]);
  const j = P?.isGenerating === !0 || c.current.length > 0,
    $ = q$i(() => {
      const X = c.current;
      return !j || X.length === 0 ? void 0 : n.resolveScope(o, "live-turn", X);
    }, [n, o, j, f]),
    H = S.status === "loaded" && P !== void 0 && S.liveTurnKey === j8s(P) ? S.scopeResult : void 0,
    W = $ ?? (j ? H : uhT(S)),
    z = P?.isGenerating === !0 && H === void 0,
    K = Jnn(void 0),
    G = q$i(() => {
      const X = ihT(W, s);
      return ohT(K.current, X) ? K.current : (K.current = X, X);
    }, [W, s]),
    Y = q$i(() => G === void 0 ? AN_ : [...G.keys()], [G]),
    Q = q$i(() => {
      if (G === void 0) return RN_;
      const X = new Map();
      for (const [ee, te] of G) X.set(ee, {
        additions: te.entry.additions,
        deletions: te.entry.deletions
      });
      return X;
    }, [G]);
  return {
    providedFileChangesByPath: G,
    filePaths: Y,
    statsByPath: Q,
    isGenerating: j,
    isDisplayingCurrentTurn: z,
    isFileListSettled: P === void 0 || (S.status === "loaded" || S.status === "error") && !j,
    isInitialLoading: S.status === "loading" && S.previousScopeResult === void 0,
    hasError: S.status === "error"
  };
}
var xN_,
  AN_,
  RN_,
  PN_ = L({
    "use-last-turn-diff-scope.react.js"() {
      "use strict";

      E(), Rt(), qt(), pJ(), BKl(), zKl(), YTe(), zf(), SN_(), TN_(), xN_ = 500, AN_ = Object.freeze([]), RN_ = new Map();
    }
  });
function $8s(t) {
  return {
    added: t.additions,
    removed: t.deletions
  };
}
function dhT(t) {
  const e = t.additions !== void 0 && t.deletions !== void 0;
  return {
    hash: t.sha,
    subject: t.title || t.sha,
    totals: e ? {
      added: t.additions ?? 0,
      removed: t.deletions ?? 0
    } : void 0
  };
}
function hhT({
  localFileCount: t,
  renderedFileCount: e,
  shouldSuppressLocalScopeStats: n
}) {
  return e !== void 0 ? e : n ? 0 : t;
}
function phT({
  shouldSuppressLocalLiveScopeStats: t,
  localUncommittedFileCount: e,
  renderedFilesChangedCount: n,
  stagingRowsUseRenderedStats: i,
  stagedFileCount: r,
  unstagedFileCount: s
}) {
  return {
    filesChanged: hhT({
      localFileCount: e,
      renderedFileCount: n,
      shouldSuppressLocalScopeStats: t
    }),
    staged: t ? 0 : i && n !== void 0 ? n : r,
    unstaged: t ? 0 : i && n !== void 0 ? n : s
  };
}
function mhT({
  shouldSuppressLocalLiveScopeStats: t,
  stagingRowsUseRenderedStats: e,
  renderedFilesChangedTotals: n,
  stagedTotals: i,
  unstagedTotals: r
}) {
  return t ? {
    staged: void 0,
    unstaged: void 0
  } : e && n ? {
    staged: n,
    unstaged: n
  } : {
    staged: i,
    unstaged: r
  };
}
function fhT({
  shouldSuppressLocalLiveScopeStats: t,
  localUncommittedStats: e,
  renderedFilesChangedTotals: n
}) {
  if (!t) {
    if (n !== void 0) return n;
    if (e) return $8s(e);
  }
}
function ghT({
  includeAllChanges: t,
  includeLocalGitRows: e,
  lastTurnTotals: n,
  filesChangedCount: i,
  filesChangedTotals: r,
  stagedCount: s,
  stagedTotals: o,
  unstagedCount: a,
  unstagedTotals: l,
  allChangesTotals: c,
  allCommitsTotals: u,
  commits: d,
  onCommitCheckedChange: h
}) {
  const p = [{
    kind: "last-agent-turn",
    totals: n
  }];
  return e && (p.push({
    kind: "files-changed",
    fileCount: i,
    totals: r
  }, {
    kind: "staged",
    fileCount: s,
    totals: o
  }, {
    kind: "unstaged",
    fileCount: a,
    totals: l
  }), t && p.push({
    kind: "all-changes",
    totals: c
  })), p.push({
    kind: "commits",
    allCommitsTotals: u,
    commits: d,
    onCommitCheckedChange: h
  }), p;
}
function vhT({
  isDisplayingCheckedOutState: t,
  selectionKind: e
}) {
  return t ? !1 : e === "all-changes" || e === "files-changed" || e === "staged" || e === "unstaged";
}
var _hT = L({
  "scm-changes-scope-utils.js"() {
    "use strict";

    E();
  }
});
import { c as bhT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as MN_, useRef as yhT, useState as ShT } from "./react-runtime/react/esm-index-production.js";
import { jsx as z$i, jsxs as khT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZIc({
  service: t,
  scope: e,
  filePaths: n
}) {
  const i = new Map();
  for (const r of n) {
    const s = t.getFileEntry({
      scope: e,
      filePath: r
    });
    s && i.set(r, {
      additions: s.additions,
      deletions: s.deletions
    });
  }
  return $8s(ctn({
    filePaths: n,
    allChangesStatsByPath: i
  }));
}
function whT(t) {
  return t.kind === "all-commits" || t.kind === "commit" || t.kind === "commit-range";
}
function ChT(t, e) {
  return t.current === e ? !1 : (t.current = e, !0);
}
function ThT(t, e) {
  t.current === e && (t.current = void 0);
}
function EhT({
  lastAutoLoadedKeyRef: t,
  commitsKey: e,
  load: n,
  onError: i
}) {
  ChT(t, e) && n().catch(r => {
    ThT(t, e), i(r);
  });
}
function IhT(t) {
  const e = bhT(77),
    {
      selection: n,
      onSelect: i,
      onCommitCheckedChange: r,
      inert: s,
      isDisplayingCheckedOutState: o,
      renderedFilesChangedCount: a,
      renderedFilesChangedTotals: l,
      stagingRowsUseRenderedStats: c,
      shouldSuppressLocalLiveScopeStats: u,
      shouldSuppressLocalScopeStats: d,
      trigger: h
    } = t,
    p = o === void 0 ? !0 : o,
    f = u ?? d === !0,
    {
      workspace: g,
      resolvedAgentReference: _
    } = _f(),
    b = ji(g, iq),
    y = Qe(no),
    S = ji(g, kOn),
    k = Qe(Xb),
    w = Qe(Lc),
    T = ji(g, J_),
    I = _l("glass_all_changes_diff_scope");
  let A;
  e[0] !== b ? (A = {
    service: b,
    scope: "unstaged"
  }, e[0] = b, e[1] = A) : A = e[1];
  const P = rFn(A);
  let M;
  e[2] !== b ? (M = {
    service: b,
    scope: "staged"
  }, e[2] = b, e[3] = M) : M = e[3];
  const N = rFn(M);
  let O;
  e[4] !== b ? (O = {
    service: b,
    scope: "committed"
  }, e[4] = b, e[5] = O) : O = e[5];
  const U = rFn(O),
    j = Vdc(b),
    $ = cKv(b),
    H = yhT(void 0),
    [W, z] = ShT(!1),
    K = I && p && !f && (W || n.kind === "all-changes");
  let G;
  e[6] !== b || e[7] !== K ? (G = {
    service: b,
    enabled: K
  }, e[6] = b, e[7] = K, e[8] = G) : G = e[8];
  const Y = dKv(G);
  let Q;
  e[9] !== w || e[10] !== b ? (Q = () => {
    b.getCommittedBranchCommits({
      forceRefresh: !0
    }).catch(De => {
      w.warn("[ScmChangesScopeMenu] Failed to load committed branch commits:", De);
    });
  }, e[9] = w, e[10] = b, e[11] = Q) : Q = e[11];
  const X = Q;
  let ee;
  e[12] !== X ? (ee = De => {
    z(De), De && X();
  }, e[12] = X, e[13] = ee) : ee = e[13];
  const te = ee;
  let ie, re;
  e[14] !== $.commits.length || e[15] !== $.configuredTargetRefName || e[16] !== $.mergeBaseRefName || e[17] !== s || e[18] !== w || e[19] !== n || e[20] !== b || e[21] !== d ? (re = () => {
    if (s || d || !whT(n) || !$.mergeBaseRefName) return;
    const De = [$.configuredTargetRefName ?? "", $.mergeBaseRefName].join("\0");
    EhT({
      lastAutoLoadedKeyRef: H,
      commitsKey: De,
      load: () => b.getCommittedBranchCommits({
        forceRefresh: $.commits.length > 0
      }),
      onError: Re => {
        w.warn("[ScmChangesScopeMenu] Failed to auto-load committed branch commits:", Re);
      }
    });
  }, ie = [$.commits.length, $.configuredTargetRefName, $.mergeBaseRefName, s, w, n, b, d], e[14] = $.commits.length, e[15] = $.configuredTargetRefName, e[16] = $.mergeBaseRefName, e[17] = s, e[18] = w, e[19] = n, e[20] = b, e[21] = d, e[22] = ie, e[23] = re) : (ie = e[22], re = e[23]), MN_(re, ie);
  let se;
  e[24] !== T ? (se = De => T.asRelativePath(T.resolveRelativePath(De), !1), e[24] = T, e[25] = se) : se = e[25];
  const oe = se;
  let le;
  e[26] !== y || e[27] !== S || e[28] !== k || e[29] !== w || e[30] !== _.composerDataHandle || e[31] !== oe ? (le = {
    composerDataHandle: _.composerDataHandle,
    composerDataService: y,
    composerDiffScopeService: S,
    composerEventService: k,
    logService: w,
    toWorkspaceRelativePath: oe
  }, e[26] = y, e[27] = S, e[28] = k, e[29] = w, e[30] = _.composerDataHandle, e[31] = oe, e[32] = le) : le = e[32];
  const ce = IN_(le);
  let ae, de;
  e[33] !== s || e[34] !== p || e[35] !== i || e[36] !== n.kind ? (ae = () => {
    !s && vhT({
      isDisplayingCheckedOutState: p,
      selectionKind: n.kind
    }) && i({
      kind: "all-commits"
    });
  }, de = [s, p, i, n.kind], e[33] = s, e[34] = p, e[35] = i, e[36] = n.kind, e[37] = ae, e[38] = de) : (ae = e[37], de = e[38]), MN_(ae, de);
  let ue;
  e[39] !== b || e[40] !== N.filePaths ? (ue = ZIc({
    service: b,
    scope: "staged",
    filePaths: N.filePaths
  }), e[39] = b, e[40] = N.filePaths, e[41] = ue) : ue = e[41];
  const pe = ue;
  let me;
  e[42] !== b || e[43] !== P.filePaths ? (me = ZIc({
    service: b,
    scope: "unstaged",
    filePaths: P.filePaths
  }), e[42] = b, e[43] = P.filePaths, e[44] = me) : me = e[44];
  const fe = me;
  let be;
  e[45] !== U.filePaths || e[46] !== b ? (be = ZIc({
    service: b,
    scope: "committed",
    filePaths: U.filePaths
  }), e[45] = U.filePaths, e[46] = b, e[47] = be) : be = e[47];
  const ge = be;
  let _e;
  e[48] !== ce.filePaths || e[49] !== ce.statsByPath ? (_e = $8s(ctn({
    filePaths: ce.filePaths,
    allChangesStatsByPath: ce.statsByPath
  })), e[48] = ce.filePaths, e[49] = ce.statsByPath, e[50] = _e) : _e = e[50];
  const Ee = _e;
  let ye;
  if (e[51] !== Y || e[52] !== I || e[53] !== $.commits || e[54] !== $.selection.kind || e[55] !== ge || e[56] !== p || e[57] !== Ee || e[58] !== r || e[59] !== a || e[60] !== l || e[61] !== d || e[62] !== N.filePaths.length || e[63] !== pe || e[64] !== c || e[65] !== f || e[66] !== j || e[67] !== P.filePaths.length || e[68] !== fe) {
    const De = phT({
        shouldSuppressLocalLiveScopeStats: f,
        localUncommittedFileCount: j?.fileCount ?? 0,
        renderedFilesChangedCount: a,
        stagingRowsUseRenderedStats: c,
        stagedFileCount: N.filePaths.length,
        unstagedFileCount: P.filePaths.length
      }),
      Re = mhT({
        shouldSuppressLocalLiveScopeStats: f,
        stagingRowsUseRenderedStats: c,
        renderedFilesChangedTotals: l,
        stagedTotals: pe,
        unstagedTotals: fe
      });
    ye = ghT({
      includeAllChanges: I,
      includeLocalGitRows: p,
      lastTurnTotals: Ee,
      filesChangedCount: De.filesChanged,
      filesChangedTotals: fhT({
        shouldSuppressLocalLiveScopeStats: f,
        localUncommittedStats: j,
        renderedFilesChangedTotals: l
      }),
      stagedCount: De.staged,
      stagedTotals: Re.staged,
      unstagedCount: De.unstaged,
      unstagedTotals: Re.unstaged,
      allChangesTotals: f || !Y.isLoaded ? void 0 : $8s(Y),
      allCommitsTotals: !d && $.selection.kind === "allCommits" ? ge : void 0,
      commits: d ? [] : $.commits.map(dhT),
      onCommitCheckedChange: r
    }), e[51] = Y, e[52] = I, e[53] = $.commits, e[54] = $.selection.kind, e[55] = ge, e[56] = p, e[57] = Ee, e[58] = r, e[59] = a, e[60] = l, e[61] = d, e[62] = N.filePaths.length, e[63] = pe, e[64] = c, e[65] = f, e[66] = j, e[67] = P.filePaths.length, e[68] = fe, e[69] = ye;
  } else ye = e[69];
  const Te = ye;
  let Ce;
  return e[70] !== te || e[71] !== s || e[72] !== i || e[73] !== Te || e[74] !== n || e[75] !== h ? (Ce = z$i("div", {
    "data-component": "scm-changes-scope-menu",
    className: "glass-3nfvp2 glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-chqpdp glass-euugli",
    children: s ? z$i(vN_, {
      inert: !0,
      rowStat: "diff",
      rows: Te,
      selection: n
    }) : h ? khT(mn, {
      onOpenChange: te,
      children: [z$i(mn.Trigger, {
        children: h
      }), z$i(gN_, {
        onSelect: i,
        rowStat: "diff",
        rows: Te,
        selection: n
      })]
    }) : z$i(vN_, {
      onOpenChange: te,
      onSelect: i,
      rowStat: "diff",
      rows: Te,
      selection: n
    })
  }), e[70] = te, e[71] = s, e[72] = i, e[73] = Te, e[74] = n, e[75] = h, e[76] = Ce) : Ce = e[76], Ce;
}
var xhT = L({
  "scm-changes-scope-menu.react.js"() {
    "use strict";

    E(), Rt(), Sd(), Hl(), gFi(), iS(), pu(), Yn(), eQ(), JX(), Cu(), zdT(), PN_(), Xg(), _hT();
  }
});
function AhT(t) {
  return (t.path || t.fsPath).replace(/\\/g, "/").split("/").filter(n => n !== "");
}
function RhT(t) {
  if (t.worktree) return {
    id: t.id,
    label: t.worktree.repoName,
    isWorktree: !0,
    disambiguator: t.worktree.checkoutId
  };
  const e = AhT(t.rootUri),
    n = t.label.trim();
  return {
    id: t.id,
    label: n !== "" ? n : e.at(-1) ?? "",
    isWorktree: !1,
    disambiguator: e.at(-2)
  };
}
function DN_(t) {
  return `${t.isWorktree}:${t.label.toLowerCase()}`;
}
function PhT(t) {
  const e = t.map(RhT),
    n = new Map();
  for (const i of e) {
    const r = DN_(i);
    n.set(r, (n.get(r) ?? 0) + 1);
  }
  return e.map(i => {
    const r = (n.get(DN_(i)) ?? 0) > 1;
    return i.isWorktree ? {
      id: i.id,
      label: i.label,
      description: r ? i.disambiguator : "Worktree",
      isWorktree: !0
    } : {
      id: i.id,
      label: i.label,
      description: r ? i.disambiguator : void 0,
      isWorktree: !1
    };
  });
}
var MhT = L({
  "scm-repository-picker.js"() {
    "use strict";

    E();
  }
});
import { c as DhT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as VMt, jsxs as NhT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LhT(t) {
  const e = DhT(20),
    {
      mode: n
    } = t,
    {
      workspace: i
    } = _f(),
    r = ji(i, iq),
    s = utn(r);
  let o;
  e[0] !== s.repositories ? (o = PhT(s.repositories), e[0] = s.repositories, e[1] = o) : o = e[1];
  const a = o;
  if (a.length < 2) return null;
  let l;
  e[2] !== s ? (l = Xdc(s, {
    fallback: "first"
  }), e[2] = s, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== a || e[5] !== c?.id ? (u = a.find(y => y.id === c?.id) ?? a[0], e[4] = a, e[5] = c?.id, e[6] = u) : u = e[6];
  const d = u;
  if (n === "static") {
    let y;
    return e[7] !== d.label ? (y = VMt("span", {
      "data-component": "scm-repository-picker",
      className: "glass-78zum5 glass-6s0dn4 glass-s83m0k glass-euugli glass-b3r6kr",
      children: VMt(Q3_, {
        label: d.label
      })
    }), e[7] = d.label, e[8] = y) : y = e[8], y;
  }
  let h;
  e[9] !== d.label ? (h = VMt(X3_, {
    ariaAction: "switch repository",
    label: d.label
  }), e[9] = d.label, e[10] = h) : h = e[10];
  const p = s.selectRepository,
    f = d.id;
  let g;
  e[11] !== a ? (g = a.map(OhT), e[11] = a, e[12] = g) : g = e[12];
  let _;
  e[13] !== s.selectRepository || e[14] !== d.id || e[15] !== g ? (_ = VMt(mn.Content, {
    "aria-label": "Repositories",
    children: VMt(mn.RadioGroup, {
      "aria-label": "Repositories",
      onValueChange: p,
      value: f,
      children: g
    })
  }), e[13] = s.selectRepository, e[14] = d.id, e[15] = g, e[16] = _) : _ = e[16];
  let b;
  return e[17] !== h || e[18] !== _ ? (b = VMt("div", {
    "data-component": "scm-repository-picker",
    className: "glass-78zum5 glass-6s0dn4 glass-s83m0k glass-euugli glass-b3r6kr",
    children: NhT(mn, {
      children: [h, _]
    })
  }), e[17] = h, e[18] = _, e[19] = b) : b = e[19], b;
}
function OhT(t) {
  return VMt(mn.RadioItem, {
    closeOnSelect: !0,
    description: t.description,
    label: t.description ? `${t.label}, ${t.description}` : t.label,
    leading: VMt($t, {
      color: "secondary",
      name: t.isWorktree ? "git-branch" : "folder"
    }),
    value: t.id,
    children: t.label
  }, t.id);
}
var FhT = L({
  "scm-repository-picker.react.js"() {
    "use strict";

    E(), Rt(), Yn(), eQ(), JX(), Z3_(), Xg(), MhT();
  }
});
import { c as BhT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as CBn, jsxs as JIc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UhT(t) {
  const e = BhT(30),
    {
      selection: n,
      onSelect: i,
      onCommitCheckedChange: r,
      isScopeMenuInert: s,
      isBranchPickerInert: o,
      renderedFilesChangedCount: a,
      renderedFilesChangedTotals: l,
      stagingRowsUseRenderedStats: c,
      shouldSuppressLocalLiveScopeStats: u,
      shouldSuppressLocalScopeStats: d,
      displayedBranchName: h,
      isDisplayingCheckedOutState: p,
      onViewBranch: f,
      baseBranchControl: g,
      trailing: _,
      trailingControl: b
    } = t;
  let y;
  e[0] !== p || e[1] !== s || e[2] !== r || e[3] !== i || e[4] !== a || e[5] !== l || e[6] !== n || e[7] !== u || e[8] !== d || e[9] !== c ? (y = CBn(IhT, {
    inert: s,
    isDisplayingCheckedOutState: p,
    onCommitCheckedChange: r,
    onSelect: i,
    renderedFilesChangedCount: a,
    renderedFilesChangedTotals: l,
    selection: n,
    stagingRowsUseRenderedStats: c,
    shouldSuppressLocalLiveScopeStats: u,
    shouldSuppressLocalScopeStats: d
  }), e[0] = p, e[1] = s, e[2] = r, e[3] = i, e[4] = a, e[5] = l, e[6] = n, e[7] = u, e[8] = d, e[9] = c, e[10] = y) : y = e[10];
  const S = o ? "static" : "menu";
  let k;
  e[11] !== S ? (k = CBn(LhT, {
    mode: S
  }), e[11] = S, e[12] = k) : k = e[12];
  const w = o ? "static" : "menu";
  let T;
  e[13] !== h || e[14] !== f || e[15] !== w ? (T = CBn("div", {
    "data-scm-header-branch-picker": !0,
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-7cu23a glass-euugli glass-b3r6kr",
    children: CBn(EdT, {
      displayedBranchName: h,
      mode: w,
      onViewBranch: f
    })
  }), e[13] = h, e[14] = f, e[15] = w, e[16] = T) : T = e[16];
  let I;
  e[17] !== g ? (I = g ? CBn("div", {
    "data-scm-header-base-branch-picker": !0,
    className: "glass-78zum5 glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr",
    children: g
  }) : null, e[17] = g, e[18] = I) : I = e[18];
  let A;
  e[19] !== y || e[20] !== k || e[21] !== T || e[22] !== I ? (A = JIc("div", {
    "data-scm-header-leading": !0,
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-b3r6kr",
    children: [y, k, T, I]
  }), e[19] = y, e[20] = k, e[21] = T, e[22] = I, e[23] = A) : A = e[23];
  let P;
  e[24] !== _ || e[25] !== b ? (P = _ || b ? JIc("div", {
    "data-scm-header-trailing": !0,
    className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-ozqiw3 glass-11twubx glass-2lah0s glass-193iq5w glass-8x9d4c glass-3zvfii",
    children: [_, b ? CBn("span", {
      "data-scm-header-trailing-control": !0,
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
      children: b
    }) : null]
  }) : null, e[24] = _, e[25] = b, e[26] = P) : P = e[26];
  let M;
  return e[27] !== A || e[28] !== P ? (M = JIc("div", {
    "data-component": "scm-header-row",
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-11twubx glass-ozqiw3 glass-2lah0s glass-9f619 glass-1lfmsv0 glass-euugli glass-43mhey glass-h8yej3 glass-b3r6kr",
    children: [A, P]
  }), e[27] = A, e[28] = P, e[29] = M) : M = e[29], M;
}
var jhT = L({
  "scm-header-row.react.js"() {
    "use strict";

    E(), IdT(), xhT(), FhT();
  }
});
function $hT(t) {
  const e = t.prNumber;
  if (e) return t.label.endsWith(`#${e}`) ? void 0 : `#${e}`;
}
function HhT(t) {
  const e = new Map(),
    n = new Set(),
    i = [],
    r = (a, l, c) => {
      const u = a?.trim();
      if (!u) return;
      const d = c?.title?.trim(),
        h = e.get(u);
      if (h) {
        d && !n.has(u) && (h.label = d, h.title = d, n.add(u));
        return;
      }
      const p = sV(u),
        f = {
          id: ap(u),
          branchName: l,
          prUrl: u,
          label: d || l || (p ? `PR #${p}` : "Pull Request"),
          title: d,
          prNumber: p,
          icon: c ? een(c) : "git-pull-request"
        };
      d && n.add(u), e.set(u, f), i.push(f);
    },
    s = WhT(t.lifecycleByUrl),
    o = qPs(t.contextBranchPrState, s);
  GhT(t.contextBranchPrState?.prUrl, s) && r(o?.prUrl, t.contextBranch, o);
  for (const a of t.pullRequestStates) {
    const l = lAv(a);
    r(l?.prUrl, a.entry.branchName?.trim() ?? "", qPs(l, s));
  }
  return i;
}
function WhT(t) {
  if (t) return e => t.get(e) ?? _kl;
}
function GhT(t, e) {
  const n = t?.trim();
  if (!n) return !1;
  if (!e) return !0;
  const i = dN(n) ?? n;
  return sme(e(i)) !== void 0;
}
var NN_ = L({
  "view-prs-entries.js"() {
    "use strict";

    E(), nS(), i7(), zo(), tK();
  }
});
import { c as qhT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LN_(t) {
  const e = qhT(8),
    {
      contextBranch: n,
      contextBranchPrState: i,
      pullRequestEntries: r
    } = t,
    s = zu(r),
    o = s5i(s);
  i?.prUrl;
  let a;
  if (e[0] !== i?.prUrl || e[1] !== o) {
    a = h3w(o);
    const d = dN(i?.prUrl);
    d && a.push(d), e[0] = i?.prUrl, e[1] = o, e[2] = a;
  } else a = e[2];
  const c = gW0(a);
  let u;
  return e[3] !== n || e[4] !== i || e[5] !== o || e[6] !== c ? (u = HhT({
    contextBranch: n,
    contextBranchPrState: i,
    pullRequestStates: o,
    lifecycleByUrl: c
  }), e[3] = n, e[4] = i, e[5] = o, e[6] = c, e[7] = u) : u = e[7], u;
}
var ON_ = L({
  "use-view-prs-entries.react.js"() {
    "use strict";

    E(), KV(), kd(), tK(), WLn(), NN_();
  }
});
function FN_(t) {
  return t?.prUrl ? t.isMerged ? "merged" : t.isClosed ? "closed" : t.isDraft ? "draft" : "open" : "unknown";
}
function BN_(t) {
  return t ? (t.totalCount ?? 0) <= 0 ? "none" : (t.failureCount ?? 0) > 0 ? "failure" : (t.pendingCount ?? 0) > 0 || t.checks?.some(n => n.status === "running" || n.status === "queued" || n.status === "pending") ? "pending" : (t.checks?.some(n => n.status === "cancelled") ?? !1) && (t.successCount ?? 0) === 0 && (t.neutralCount ?? 0) === 0 ? "cancelled" : (t.successCount ?? 0) > 0 ? "success" : (t.neutralCount ?? 0) > 0 ? "neutral" : (t.skippedCount ?? 0) > 0 ? "skipped" : "unknown" : void 0;
}
function zhT(t, e) {
  t.trackEvent("glass.scm.action_menu_opened", e);
}
function VhT(t, e) {
  t.trackEvent("glass.scm.action_clicked", e);
}
function KhT(t, e) {
  t.trackEvent("glass.scm.action_outcome", e);
}
function wN(t, e) {
  if (t) try {
    VhT(t.service, {
      ...t.getContext?.(),
      surface: t.surface,
      ...e
    });
  } catch (n) {
    Sr(n);
  }
}
function TBn(t, e) {
  if (t) try {
    zhT(t.service, {
      ...t.getContext?.(),
      surface: t.surface,
      ...e
    });
  } catch (n) {
    Sr(n);
  }
}
function NU(t, e) {
  if (t) try {
    KhT(t.service, {
      ...t.getContext?.(),
      surface: t.surface,
      ...e
    });
  } catch (n) {
    Sr(n);
  }
}
async function Nht(t, e, n) {
  try {
    const i = await n();
    return NU(t, {
      ...e,
      outcome: "success"
    }), i;
  } catch (i) {
    throw NU(t, {
      ...e,
      outcome: "failure",
      failureReason: e.failureReason ?? "exception"
    }), i;
  }
}
var L7e = L({
  "glass-editor-panel-analytics.js"() {
    "use strict";

    E(), bi();
  }
});
function exc(t) {
  return hAv(t) ? B4i(t) : void 0;
}
var UN_ = L({
  "pr-status-icon-tint.js"() {
    "use strict";

    E(), tK();
  }
});
import { c as jN_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as O7e, jsxs as H8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YhT(t) {
  const e = jN_(15),
    {
      entry: n,
      onSelect: i,
      editorPanelAnalytics: r
    } = t;
  let s;
  e[0] !== r || e[1] !== n.prUrl || e[2] !== i ? (s = () => {
    wN(r, {
      controlGroup: "secondary_action",
      actionSource: "button",
      action: "view_pr"
    }), i(n.prUrl);
  }, e[0] = r, e[1] = n.prUrl, e[2] = i, e[3] = s) : s = e[3];
  let o;
  e[4] !== n.icon ? (o = exc(n.icon), e[4] = n.icon, e[5] = o) : o = e[5];
  let a;
  e[6] !== n.icon || e[7] !== o ? (a = O7e($t, {
    "aria-hidden": !0,
    color: o,
    name: n.icon,
    size: "sm"
  }), e[6] = n.icon, e[7] = o, e[8] = a) : a = e[8];
  let l;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (l = O7e("span", {
    children: "View PR"
  }), e[9] = l) : l = e[9];
  let c;
  e[10] !== a ? (c = H8s("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
    children: [a, l]
  }), e[10] = a, e[11] = c) : c = e[11];
  let u;
  return e[12] !== s || e[13] !== c ? (u = O7e("span", {
    className: "glass-3nfvp2",
    children: O7e(Fn, {
      onClick: s,
      size: "md",
      variant: "outline",
      children: c
    })
  }), e[12] = s, e[13] = c, e[14] = u) : u = e[14], u;
}
function XhT(t) {
  const e = jN_(19),
    {
      entries: n,
      onSelect: i,
      editorPanelAnalytics: r
    } = t;
  let s;
  e[0] !== r || e[1] !== n.length ? (s = d => {
    d && TBn(r, {
      menuKind: "view_prs_picker",
      availableActionCount: n.length
    });
  }, e[0] = r, e[1] = n.length, e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = O7e($t, {
    "aria-hidden": !0,
    name: "git-pull-request",
    size: "sm"
  }), e[3] = o) : o = e[3];
  let a;
  e[4] !== n.length ? (a = O7e(mn.Trigger, {
    children: O7e(Fn, {
      "aria-label": "View PRs",
      size: "md",
      variant: "outline",
      children: H8s("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
        children: [o, H8s("span", {
          children: ["View PRs ", n.length]
        })]
      })
    })
  }), e[4] = n.length, e[5] = a) : a = e[5];
  let l;
  if (e[6] !== r || e[7] !== n || e[8] !== i) {
    let d;
    e[10] !== r || e[11] !== i ? (d = h => O7e(mn.Item, {
      leading: O7e($t, {
        "aria-hidden": !0,
        color: exc(h.icon),
        name: h.icon,
        size: "sm"
      }),
      onSelect: () => {
        wN(r, {
          controlGroup: "secondary_action",
          actionSource: "menu_item",
          action: "view_prs_picker_select_pr"
        }), i(h.prUrl);
      },
      trailing: $hT(h),
      children: h.label
    }, h.prUrl), e[10] = r, e[11] = i, e[12] = d) : d = e[12], l = n.map(d), e[6] = r, e[7] = n, e[8] = i, e[9] = l;
  } else l = e[9];
  let c;
  e[13] !== l ? (c = O7e(mn.Content, {
    "aria-label": "Open Pull Request tab",
    maxHeight: Scc,
    maxWidth: kI,
    children: l
  }), e[13] = l, e[14] = c) : c = e[14];
  let u;
  return e[15] !== s || e[16] !== a || e[17] !== c ? (u = O7e("span", {
    className: "glass-3nfvp2",
    children: H8s(mn, {
      onOpenChange: s,
      children: [a, c]
    })
  }), e[15] = s, e[16] = a, e[17] = c, e[18] = u) : u = e[18], u;
}
var QhT = L({
  "view-prs-button.react.js"() {
    "use strict";

    E(), Rt(), Xx(), L7e(), UN_(), NN_();
  }
});
import { c as $N_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as HN_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EBn(t) {
  const e = t?.trim();
  return e && e !== "HEAD" ? e : void 0;
}
function WN_(t) {
  const e = EBn(t.displayedBranchName),
    n = EBn(t.contextBranchName);
  return !!(e && e !== n);
}
function ZhT(t) {
  return !WN_(t) && t.viewPrEntries.length > 1 ? {
    kind: "menu",
    entries: t.viewPrEntries
  } : t.singleEntry ? {
    kind: "single",
    entry: t.singleEntry
  } : {
    kind: "none"
  };
}
function JhT(t) {
  const e = Xdc(t.repositorySelection, {
      fallback: "onlyRepository"
    }),
    n = bpl(t.trackedGitRepos, e ? C7i(e) : void 0),
    i = t.repositorySelection.repositories.length === 1 && t.repoUrls.length === 1 ? t.repoUrls[0] : void 0;
  return {
    branchName: EBn(t.displayedBranchName ?? t.currentBranchName),
    repoUrl: n ?? i
  };
}
function epT(t) {
  const e = EBn(t.branchName),
    n = t.repoUrl?.trim(),
    i = t.pullRequestState;
  if (!e || !n || !i || sme(t.lifecycle) === void 0) return;
  const r = EBn(i.branchName);
  if (r && r !== e || !sTt(i.repoUrl, n)) return;
  const s = dN(i.prUrl);
  return s ? {
    prUrl: s,
    icon: een(J2i(i, t.lifecycle))
  } : void 0;
}
function tpT(t) {
  const e = t.pullRequestState;
  if (!e || WN_(t)) return;
  const n = dN(e.prUrl);
  if (n) return {
    prUrl: n,
    icon: een(J2i(e, t.lifecycle))
  };
}
function npT(t) {
  if (!(!t.isCloudAgent || !Mp.isResolved(t.agentPullRequestState) || !t.agentPullRequestState.value)) return t.contextBranchPrState;
}
function ipT(t) {
  const e = t.repoUrl?.trim(),
    n = h2n(t.branchName);
  return !e || !n ? GN_ : t.branchMetadataService.resolveBranch(e, n);
}
function rpT(t) {
  const e = $N_(15),
    n = XNn();
  let i;
  e[0] !== t.branchName ? (i = EBn(t.branchName), e[0] = t.branchName, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n || e[3] !== r || e[4] !== t.repoUrl ? (s = ipT({
    branchMetadataService: n,
    repoUrl: t.repoUrl,
    branchName: r
  }), e[2] = n, e[3] = r, e[4] = t.repoUrl, e[5] = s) : s = e[5];
  const a = zu(s);
  let l;
  e[6] !== a ? (l = Mp.isResolved(a) && a.value?.trim() || void 0, e[6] = a, e[7] = l) : l = e[7];
  const c = l;
  let u;
  e[8] !== r || e[9] !== t.repoUrl || e[10] !== c ? (u = c ? {
    prUrl: c,
    repoUrl: t.repoUrl,
    branchName: r ?? "",
    baseBranch: "",
    diffs: []
  } : void 0, e[8] = r, e[9] = t.repoUrl, e[10] = c, e[11] = u) : u = e[11];
  const d = u,
    h = ZAt(c);
  let p;
  return e[12] !== d || e[13] !== h ? (p = {
    pullRequestState: d,
    lifecycle: h
  }, e[12] = d, e[13] = h, e[14] = p) : p = e[14], p;
}