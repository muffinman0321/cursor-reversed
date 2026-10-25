function KfT(t) {
  const e = RBn(80),
    {
      children: n,
      controller: i,
      ctaMenuOpen: r,
      headerMenuOpen: s,
      isToggleAllDiffsDisabled: o,
      allowAgentPromptCommitActions: a,
      commitActionInFlight: l,
      isCreatePrResolving: c,
      isPrActionLoading: u,
      disableGitMutations: d,
      visibleCommittedCount: h,
      visibleUncommittedCount: p,
      commitCreatePrHasDraftSupport: f,
      onAbortCommitActionLoading: g,
      onCommitActionStarted: _,
      onCommitCreatePr: b,
      onCtaMenuOpenChange: y,
      onHeaderMenuOpenChange: S,
      onRefreshDiffs: k,
      onToggleAllDiffs: w,
      secondaryAction: T,
      showCreatePr: I,
      hasExternalCommittedWork: A,
      preferCreatePr: P,
      externalWorkTargetsDifferentBranch: M,
      diffBodyExternallySourced: N,
      toggleAllDiffsLabel: O,
      areAllDiffsCollapsed: U,
      isFindOpen: j,
      onSearchToggle: $,
      editorPanelAnalytics: H
    } = t,
    W = a === void 0 ? !0 : a,
    z = l === void 0 ? null : l,
    K = c === void 0 ? !1 : c,
    G = A === void 0 ? !1 : A,
    Y = M === void 0 ? !1 : M,
    Q = N === void 0 ? !1 : N,
    X = j === void 0 ? !1 : j,
    {
      activeSnapshot: ee
    } = i,
    te = p ?? i.uncommittedCount,
    ie = h ?? i.committedCount,
    re = !Q && ee.isLoading && ee.filePaths.length === 0,
    se = !re && te === 0,
    oe = !Q && !re && ee.filePaths.length === 0 && !!ee.error,
    le = ie > 0 || G,
    ce = !Q && i.hasUnpushedCommits,
    ae = i.isRefreshing;
  let de;
  e[0] !== i.isOnDefaultBranch || e[1] !== d || e[2] !== le || e[3] !== oe || e[4] !== ce || e[5] !== se || e[6] !== I ? (de = Izv({
    noChanges: se,
    hasCommittedChanges: le,
    hasUnpushedCommits: ce,
    isOnDefaultBranch: i.isOnDefaultBranch,
    showCreatePr: I,
    hasLoadError: oe,
    disableGitMutations: d
  }), e[0] = i.isOnDefaultBranch, e[1] = d, e[2] = le, e[3] = oe, e[4] = ce, e[5] = se, e[6] = I, e[7] = de) : de = e[7];
  const ue = de,
    pe = !re && ue.size > 0,
    me = W && !re && K && !pe;
  let fe;
  e[8] !== i || e[9] !== H || e[10] !== k ? (fe = () => {
    wN(H, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "refresh_changes"
    }), k?.(), k || i.manualRefresh();
  }, e[8] = i, e[9] = H, e[10] = k, e[11] = fe) : fe = e[11];
  const be = fe,
    [ge, _e] = iO_(!0);
  let Ee;
  e[12] !== H || e[13] !== S ? (Ee = ct => {
    ct && (_e(!0), TBn(H, {
      menuKind: "header_kebab"
    })), S?.(ct);
  }, e[12] = H, e[13] = S, e[14] = Ee) : Ee = e[14];
  const ye = Ee;
  let Te;
  e[15] !== H || e[16] !== X || e[17] !== $ ? (Te = () => {
    wN(H, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "find_in_diff"
    }), X || _e(!1), $?.();
  }, e[15] = H, e[16] = X, e[17] = $, e[18] = Te) : Te = e[18];
  const Ce = Te;
  let De;
  e[19] !== U || e[20] !== H || e[21] !== w ? (De = () => {
    wN(H, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: U ? "expand_all_files" : "collapse_all_files"
    }), w?.();
  }, e[19] = U, e[20] = H, e[21] = w, e[22] = De) : De = e[22];
  const Re = De,
    Me = Op(LHl),
    Fe = Op(BHl);
  du("refreshRequested", be);
  let we;
  e[23] !== n ? (we = Xv("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli",
    children: n
  }), e[23] = n, e[24] = we) : we = e[24];
  let $e;
  e[25] !== me || e[26] !== ae ? ($e = (ae || me) && Xv("div", {
    "aria-label": ae ? "Refreshing Changes" : "Resolving pull request status",
    className: "glass-78zum5 glass-6s0dn4 glass-4b2ntj glass-dt55o3",
    children: Xv(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    })
  }), e[25] = me, e[26] = ae, e[27] = $e) : $e = e[27];
  let Le;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Le = Xv(mn.Trigger, {
    children: Xv(co, {
      "aria-label": "Editor Options",
      icon: "ellipsis",
      size: "md",
      iconSize: "base"
    })
  }), e[28] = Le) : Le = e[28];
  let qe;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (qe = Xv(Ekc, {
    showAutoSave: !1,
    showDiffIgnoreWhitespace: !0,
    showDiffViewMode: !0,
    showDiffWordWrap: !0,
    showEditingPreferences: !1,
    showFormatOnSave: !1,
    showLineNumbers: !1,
    showWordWrap: !1
  }), e[29] = qe) : qe = e[29];
  let Ue;
  e[30] !== Ce || e[31] !== $ ? (Ue = $ && Xv(mn.Item, {
    onSelect: Ce,
    trailing: vr ? "\u2318F" : "Ctrl+F",
    children: "Find in Changes"
  }), e[30] = Ce, e[31] = $, e[32] = Ue) : Ue = e[32];
  let Pe;
  e[33] !== Re || e[34] !== o || e[35] !== w || e[36] !== O || e[37] !== Fe ? (Pe = O && w && Xv(mn.Item, {
    disabled: o,
    onSelect: Re,
    trailing: Fe,
    children: O
  }), e[33] = Re, e[34] = o, e[35] = w, e[36] = O, e[37] = Fe, e[38] = Pe) : Pe = e[38];
  let Oe;
  e[39] !== be || e[40] !== Me ? (Oe = Xv(mn.Item, {
    onSelect: be,
    trailing: Me,
    children: "Refresh Changes"
  }), e[39] = be, e[40] = Me, e[41] = Oe) : Oe = e[41];
  let Je;
  e[42] !== Ue || e[43] !== Pe || e[44] !== Oe ? (Je = A7(mn.Content, {
    "aria-label": "Editor Options",
    maxWidth: kI,
    minWidth: GM,
    children: [qe, A7(mn.Section, {
      children: [Ue, Pe, Oe]
    })]
  }), e[42] = Ue, e[43] = Pe, e[44] = Oe, e[45] = Je) : Je = e[45];
  let it;
  e[46] !== ye || e[47] !== s || e[48] !== ge || e[49] !== Je ? (it = A7(mn, {
    onOpenChange: ye,
    open: s,
    returnFocusOnSelect: ge,
    children: [Le, Je]
  }), e[46] = ye, e[47] = s, e[48] = ge, e[49] = Je, e[50] = it) : it = e[50];
  let rt;
  e[51] !== T ? (rt = T && Xv("span", {
    className: "glass-3nfvp2",
    children: T
  }), e[51] = T, e[52] = rt) : rt = e[52];
  let Ke;
  e[53] !== W || e[54] !== z || e[55] !== f || e[56] !== i || e[57] !== r || e[58] !== H || e[59] !== Y || e[60] !== ce || e[61] !== re || e[62] !== u || e[63] !== se || e[64] !== g || e[65] !== _ || e[66] !== b || e[67] !== y || e[68] !== P || e[69] !== pe || e[70] !== ue ? (Ke = W && !re && pe && Xv(ngT, {
    commitActionInFlight: z,
    commitCreatePrHasDraftSupport: f,
    controller: i,
    ctaMenuOpen: r,
    editorPanelAnalytics: H,
    externalWorkTargetsDifferentBranch: Y,
    hasDirtyChanges: !se,
    hasUnpushedCommits: ce,
    isPrActionLoading: u,
    onAbortCommitActionLoading: g,
    onCommitActionStarted: _,
    onCommitCreatePr: b,
    onCtaMenuOpenChange: y,
    preferCreatePr: P,
    supportedActions: ue
  }), e[53] = W, e[54] = z, e[55] = f, e[56] = i, e[57] = r, e[58] = H, e[59] = Y, e[60] = ce, e[61] = re, e[62] = u, e[63] = se, e[64] = g, e[65] = _, e[66] = b, e[67] = y, e[68] = P, e[69] = pe, e[70] = ue, e[71] = Ke) : Ke = e[71];
  let nt;
  e[72] !== $e || e[73] !== it || e[74] !== rt || e[75] !== Ke ? (nt = A7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-ozqiw3 glass-11twubx glass-2lah0s glass-193iq5w glass-8x9d4c glass-jwf9q1",
    children: [$e, it, rt, Ke]
  }), e[72] = $e, e[73] = it, e[74] = rt, e[75] = Ke, e[76] = nt) : nt = e[76];
  let ze;
  return e[77] !== we || e[78] !== nt ? (ze = A7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-11twubx glass-ozqiw3 glass-2lah0s glass-9f619 glass-1lfmsv0",
    children: [we, nt]
  }), e[77] = we, e[78] = nt, e[79] = ze) : ze = e[79], ze;
}
function YfT(t) {
  const e = RBn(6),
    {
      badge: n,
      showIcon: i
    } = t,
    r = i === void 0 ? !0 : i;
  let s;
  e[0] !== n.variant ? (s = gkl(n.variant) ? bjg(n.variant) : "secondary", e[0] = n.variant, e[1] = s) : s = e[1];
  const o = r ? n.icon : void 0;
  let a;
  return e[2] !== n.label || e[3] !== s || e[4] !== o ? (a = Xv(DD, {
    color: s,
    icon: o,
    size: "sm",
    variant: "filled",
    "data-component": "diff-tab-status-badge",
    children: n.label
  }), e[2] = n.label, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function XfT(t) {
  const e = RBn(13),
    {
      badge: n,
      badgePlaceholder: i,
      branchName: r,
      baseBranchName: s,
      copyText: o,
      repositoryPicker: a,
      showArrow: l,
      compactBranchLabel: c,
      showBadgeIcon: u
    } = t,
    d = u === void 0 ? !0 : u;
  let h;
  e[0] !== n || e[1] !== i || e[2] !== a || e[3] !== d ? (h = n && !a ? Xv("span", {
    className: "glass-3nfvp2 glass-1f1oiij",
    children: Xv(YfT, {
      badge: n,
      showIcon: d
    })
  }) : i && !a ? Xv("span", {
    className: "glass-3nfvp2 glass-1f1oiij",
    children: i
  }) : null, e[0] = n, e[1] = i, e[2] = a, e[3] = d, e[4] = h) : h = e[4];
  const p = h;
  let f;
  return e[5] !== p || e[6] !== s || e[7] !== r || e[8] !== c || e[9] !== o || e[10] !== a || e[11] !== l ? (f = Xv("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-b3r6kr",
    children: r ? A7("span", {
      "data-component": "diff-tab-branch",
      ...{
        0: {
          className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-b3r6kr glass-fifm61 glass-19aaqeu"
        },
        1: {
          className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-b3r6kr glass-fifm61 glass-19aaqeu glass-137clkk"
        }
      }[!!c << 0],
      children: [p, a, Xv(yKr, {
        className: {
          0: {
            className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-euugli"
          },
          1: {
            className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-euugli glass-j3b58b"
          }
        }[!!a << 0].className,
        compact: c,
        copyDescription: "branch name",
        copyText: o,
        label: r,
        presentation: "pill",
        rootClass: "ui-copy-branch-label"
      }), l && s && A7(X8s, {
        children: [Xv($t, {
          "aria-hidden": !0,
          name: "arrow-right",
          rootStyle: [Q8s.branchArrow, c ? Q8s.branchArrowCompact : Q8s.branchArrowLocal],
          size: 10
        }), Xv(yKr, {
          className: {
            0: {
              className: "glass-2lah0s glass-euugli glass-193iq5w glass-dpwr4b"
            },
            1: {
              className: "glass-2lah0s glass-euugli glass-193iq5w glass-j3b58b"
            }
          }[!!c << 0].className,
          compact: c,
          copyDescription: "branch name",
          copyText: o,
          label: s,
          presentation: "pill",
          rootClass: "ui-copy-branch-label"
        })]
      })]
    }) : A7("span", {
      "data-component": "diff-tab-branch",
      ...{
        0: {
          className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-b3r6kr glass-fifm61 glass-19aaqeu"
        },
        1: {
          className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-b3r6kr glass-fifm61 glass-19aaqeu glass-137clkk"
        }
      }[!!c << 0],
      children: [p, a]
    })
  }), e[5] = p, e[6] = s, e[7] = r, e[8] = c, e[9] = o, e[10] = a, e[11] = l, e[12] = f) : f = e[12], f;
}
function QfT({
  fileCount: t,
  additions: e,
  deletions: n,
  stageAllState: i,
  onStageAllToggle: r,
  onDiscardAll: s,
  children: o,
  trailingControl: a,
  filterScope: l,
  onFilterScopeChange: c,
  committedRangeMenuProps: u,
  isAllCommitsSelection: d = u?.selection.kind !== "commitRange",
  baseBranchControl: h,
  filterScopeCounts: p,
  hasEnumeratedBranchCommits: f,
  showSummaryFileCount: g = !0,
  showLastTurnScope: _ = !0,
  isLastTurnGenerating: b = !1,
  showLineStats: y = !0,
  scopeSwitchingDisabled: S = !1
}) {
  const k = y && (e > 0 || n > 0),
    w = l ?? "uncommitted",
    T = YL_({
      scope: w,
      fileCount: t,
      isAllCommitsSelection: d,
      branchCommitCount: p?.branch,
      hasEnumeratedBranchCommits: f,
      showSummaryFileCount: g,
      isLastTurnGenerating: b
    }),
    I = l !== void 0 && (c !== void 0 || S),
    A = w !== "branch" && w !== "allChanges" && t > 0,
    P = i === "checked" ? "Unstage All" : i === "indeterminate" ? "Stage All Remaining Changes" : "Stage All",
    M = i === "checked",
    N = i === "indeterminate",
    O = nO_($ => {
      r?.($);
    }, [r]),
    U = nO_($ => {
      $.stopPropagation();
    }, []),
    j = VfT(() => Xv(X3, {
      "aria-label": P,
      checked: M,
      indeterminate: N,
      onCheckedChange: O,
      size: "lg"
    }), [O, M, N, P]);
  return A7("div", {
    className: pi("diff-tab-stats-bar", {
      0: {
        className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-u0aao5 glass-9f619 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-2lah0s glass-so031l glass-1q0q8m5 glass-17fyfba glass-1ys0zz1"
      },
      1: {
        className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-u0aao5 glass-9f619 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-2lah0s glass-so031l glass-1q0q8m5 glass-17fyfba glass-jbqb8w"
      }
    }[(t === 0) << 0].className),
    "data-empty-changes": t === 0 ? "" : void 0,
    "data-has-leading": o ? "" : void 0,
    children: [o ? Xv("span", {
      className: pi("diff-tab-stats-bar__leading", "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-dwehgt"),
      children: o
    }) : null, A7("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-11wthnw glass-1ja60sm glass-vu1jfw glass-ss6m8b",
      children: [I && l ? Xv(NfT, {
        committedRangeMenuProps: S ? void 0 : u,
        disabled: S,
        fileCount: t,
        filterScope: l,
        hasEnumeratedBranchCommits: f,
        isAllCommitsSelection: d,
        isLastTurnGenerating: b,
        onFilterScopeChange: c,
        scopeCounts: p,
        showLastTurnScope: _,
        showSummaryFileCount: g
      }) : Xv("span", {
        className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-uxw1ft glass-20ajya",
        children: T
      }), h && w === "branch" && d ? Xv("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-euugli glass-b3r6kr",
        children: h
      }) : null, k ? A7(X8s, {
        children: [e > 0 && A7("span", {
          className: "glass-t1zr94",
          children: ["+", e]
        }), n > 0 && A7("span", {
          className: "glass-r243le",
          children: ["-", n]
        })]
      }) : null]
    }), A7("span", {
      className: pi("diff-tab-stats-bar__actions", "glass-3nfvp2 glass-6s0dn4 glass-ehausa glass-8x9d4c glass-1xpa7k"),
      children: [A && s && Xv(Cs, {
        content: Xv(to, {
          title: w === "unstaged" ? "Discard Unstaged Changes" : "Discard All Changes"
        }),
        openDelay: 400,
        placement: "bottom",
        sameAxisOnly: !0,
        children: Xv("span", {
          className: "glass-3nfvp2 glass-6s0dn4",
          children: Xv(co, {
            "aria-label": w === "unstaged" ? "Discard Unstaged Changes" : "Discard All Changes",
            icon: "arrow-u-up-left",
            onClick: s,
            size: "md",
            iconSize: "base"
          })
        })
      }), A && i && r && Xv(Cs, {
        content: Xv(to, {
          title: P
        }),
        openDelay: 400,
        placement: "bottom",
        sameAxisOnly: !0,
        children: Xv("span", {
          onClick: U,
          className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
          children: j
        })
      })]
    }), a ? Xv("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-1cb0e12",
      children: a
    }) : null]
  });
}
function ZfT(t) {
  const e = RBn(18),
    {
      fileCount: n,
      additions: i,
      deletions: r,
      children: s,
      actions: o,
      summaryOverride: a
    } = t,
    l = i > 0 || r > 0,
    c = `${n} ${n === 1 ? "File" : "Files"} Changed`;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = pi("diff-tab-stats-bar", "glass-78zum5 glass-6s0dn4 glass-11twubx glass-u0aao5 glass-9f619 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-2lah0s glass-so031l glass-1q0q8m5 glass-17fyfba glass-1ys0zz1"), e[0] = u) : u = e[0];
  const d = s ? "" : void 0;
  let h;
  e[1] !== s ? (h = s ? Xv("span", {
    className: pi("diff-tab-stats-bar__leading", "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-dwehgt"),
    children: s
  }) : null, e[1] = s, e[2] = h) : h = e[2];
  let p;
  e[3] !== i || e[4] !== r || e[5] !== l || e[6] !== c || e[7] !== a ? (p = a ?? A7(X8s, {
    children: [Xv("span", {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-uxw1ft glass-20ajya",
      children: c
    }), l ? A7(X8s, {
      children: [i > 0 && A7("span", {
        className: "glass-t1zr94",
        children: ["+", i]
      }), r > 0 && A7("span", {
        className: "glass-r243le",
        children: ["-", r]
      })]
    }) : null]
  }), e[3] = i, e[4] = r, e[5] = l, e[6] = c, e[7] = a, e[8] = p) : p = e[8];
  let f;
  e[9] !== p ? (f = Xv("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-11wthnw glass-1ja60sm glass-vu1jfw glass-ss6m8b",
    children: p
  }), e[9] = p, e[10] = f) : f = e[10];
  let g;
  e[11] !== o ? (g = o ? Xv("span", {
    className: pi("diff-tab-stats-bar__actions", "glass-3nfvp2 glass-6s0dn4 glass-ehausa glass-8x9d4c glass-1xpa7k"),
    children: o
  }) : null, e[11] = o, e[12] = g) : g = e[12];
  let _;
  return e[13] !== d || e[14] !== h || e[15] !== f || e[16] !== g ? (_ = A7("div", {
    className: u,
    "data-has-leading": d,
    children: [h, f, g]
  }), e[13] = d, e[14] = h, e[15] = f, e[16] = g, e[17] = _) : _ = e[17], _;
}
function rO_(t) {
  switch (t) {
    case "squash":
    case "merge":
    case "rebase":
      return !0;
    default:
      return !1;
  }
}
function sO_(t) {
  switch (t) {
    case "squash":
      return "git-commit";
    case "merge":
      return "git-merge";
    case "rebase":
      return "git-branch";
    default:
      return t;
  }
}
function oO_(t) {
  switch (t.type) {
    case "merge":
    case "mergeWhenReady":
      return t.optionalChecksOutstanding ? "monochrome" : "success";
    case "resolveMergeConflicts":
      return "warning";
    default:
      return "monochrome";
  }
}
function aO_(t) {
  switch (t) {
    case "merge":
      return "Merging...";
    case "mergeWhenReady":
      return F7f.enqueuing;
    case "markAsReady":
      return "Updating...";
    case "enableAutoMerge":
      return "Enabling...";
    case "disableAutoMerge":
      return "Disabling...";
    case "removeFromMergeQueue":
      return "Removing...";
    case "resolveMergeConflicts":
      return "Fixing...";
    case "createPr":
      return "Creating PR...";
    case "mergeUnavailable":
      return "Refreshing...";
    default:
      return t;
  }
}
function lO_(t) {
  const e = RBn(110),
    {
      action: n,
      handlers: i,
      blockActions: r,
      isPrActionLoading: s,
      ctaMenuOpen: o,
      onCtaMenuOpenChange: a,
      editorPanelAnalytics: l
    } = t,
    [c, u] = HfT(n),
    [d, h] = iO_(null);
  let p;
  e[0] !== s ? (p = {
    isPrActionLoading: s,
    setLoadingButtonPresentation: h
  }, e[0] = s, e[1] = p) : p = e[1], qfT(p);
  let f;
  e[2] !== n || e[3] !== c ? (f = YuC(n, c), e[2] = n, e[3] = c, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] !== n.dropdownOptions || e[6] !== n.mergeMethodPick || e[7] !== c ? (_ = KuC({
    dropdownOptions: n.dropdownOptions,
    mergeMethodPick: n.mergeMethodPick
  }, c), e[5] = n.dropdownOptions, e[6] = n.mergeMethodPick, e[7] = c, e[8] = _) : _ = e[8];
  const b = _;
  let y;
  e[9] !== n.disabled || e[10] !== n.optionalChecksOutstanding || e[11] !== n.type || e[12] !== r || e[13] !== l || e[14] !== i || e[15] !== s || e[16] !== b ? (y = () => {
    if (n.disabled || r || s || n.type === "mergeUnavailable") return;
    h({
      tone: oO_({
        type: n.type,
        optionalChecksOutstanding: n.optionalChecksOutstanding
      }),
      label: aO_(n.type),
      variant: "primary"
    });
    const ge = n.type === "markAsReady" ? "mark_ready" : n.type === "merge" || n.type === "mergeWhenReady" ? "merge" : n.type === "enableAutoMerge" ? "enable_auto_merge" : n.type === "removeFromMergeQueue" ? "remove_from_merge_queue" : "disable_auto_merge";
    wN(l, {
      controlGroup: "primary_action",
      actionSource: "split_main",
      action: ge,
      githubActionType: n.type === "mergeWhenReady" ? "merge" : n.type,
      mergeMethod: b === "squash" || b === "merge" || b === "rebase" ? b : void 0
    }), JfT(n.type, b, i);
  }, e[9] = n.disabled, e[10] = n.optionalChecksOutstanding, e[11] = n.type, e[12] = r, e[13] = l, e[14] = i, e[15] = s, e[16] = b, e[17] = y) : y = e[17];
  const S = y;
  let k;
  e[18] !== n.disabled || e[19] !== n.type || e[20] !== r || e[21] !== l || e[22] !== s || e[23] !== u ? (k = ge => {
    n.disabled || r || s || n.type !== "mergeUnavailable" && (wN(l, {
      controlGroup: "split_action",
      actionSource: "menu_item",
      action: "select_merge_method",
      githubActionType: n.type === "mergeWhenReady" ? "merge" : n.type,
      mergeMethod: ge === "squash" || ge === "merge" || ge === "rebase" ? ge : void 0
    }), u(ge));
  }, e[18] = n.disabled, e[19] = n.type, e[20] = r, e[21] = l, e[22] = s, e[23] = u, e[24] = k) : k = e[24];
  const w = k;
  let T;
  e[25] !== i ? (T = ge => {
    i.onCreatePr(ge);
  }, e[25] = i, e[26] = T) : T = e[26];
  const I = T,
    A = n.type === "merge" || n.type === "enableAutoMerge",
    P = n.dropdownOptions ?? uO_;
  let M;
  if (e[27] !== P || e[28] !== w) {
    let ge;
    e[30] !== w ? (ge = _e => [_e.value, () => w(_e.value)], e[30] = w, e[31] = ge) : ge = e[31], M = new Map(P.map(ge)), e[27] = P, e[28] = w, e[29] = M;
  } else M = e[29];
  const N = M;
  let O;
  e[32] !== P.length || e[33] !== l || e[34] !== a ? (O = ge => {
    ge && TBn(l, {
      menuKind: "primary_action_split",
      availableActionCount: P.length
    }), a?.(ge);
  }, e[32] = P.length, e[33] = l, e[34] = a, e[35] = O) : O = e[35];
  const U = O,
    j = n.disabled || s;
  let $;
  e[36] !== n ? ($ = oO_(n), e[36] = n, e[37] = $) : $ = e[37];
  const H = $;
  let W;
  e: {
    if (!A || !b || !rO_(b)) {
      W = void 0;
      break e;
    }
    let ge;
    e[38] !== b ? (ge = sO_(b), e[38] = b, e[39] = ge) : ge = e[39], W = ge;
  }
  const z = W;
  let K;
  e[40] !== n.type || e[41] !== d?.label ? (K = d?.label ?? aO_(n.type), e[40] = n.type, e[41] = d?.label, e[42] = K) : K = e[42];
  const G = K,
    Y = s ? G : g;
  let Q;
  e[43] !== n.tooltip ? (Q = n.tooltip?.trim(), e[43] = n.tooltip, e[44] = Q) : Q = e[44];
  const X = Q,
    ee = X && X !== g ? X : void 0;
  let te;
  e[45] !== s || e[46] !== G ? (te = s ? A7("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: [Xv(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }), G]
  }) : null, e[45] = s, e[46] = G, e[47] = te) : te = e[47];
  const ie = te;
  if (n.type === "createPr") {
    const ge = !!(n.dropdownOptions && n.dropdownOptions.length > 0);
    let _e;
    return e[48] !== n.disabled || e[49] !== o || e[50] !== l || e[51] !== I || e[52] !== ge || e[53] !== s || e[54] !== a ? (_e = Xv(tO_, {
      ctaMenuOpen: o,
      disabled: n.disabled,
      editorPanelAnalytics: l,
      hasDraftSupport: ge,
      isLoading: s,
      onCreatePr: I,
      onCtaMenuOpenChange: a
    }), e[48] = n.disabled, e[49] = o, e[50] = l, e[51] = I, e[52] = ge, e[53] = s, e[54] = a, e[55] = _e) : _e = e[55], _e;
  }
  let re;
  e[56] !== n.queueStatus || e[57] !== n.queueStatusDetail || e[58] !== n.queueStatusTooltip ? (re = ge => n.queueStatus === void 0 ? ge : A7("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy",
    children: [Xv(Cs, {
      content: Xv(to, {
        title: n.queueStatusTooltip ?? n.queueStatus,
        subtitle: n.queueStatusDetail
      }),
      placement: "bottom",
      children: Xv("span", {
        className: "glass-1wm8ruf glass-4b2ntj glass-uxw1ft glass-b3r6kr glass-lyipyv glass-1mrxg6j",
        children: n.queueStatus
      })
    }), ge]
  }), e[56] = n.queueStatus, e[57] = n.queueStatusDetail, e[58] = n.queueStatusTooltip, e[59] = re) : re = e[59];
  const se = re;
  if (s) {
    const ge = d?.tone ?? H,
      _e = d?.variant ?? "primary";
    let Ee;
    e[60] !== ie || e[61] !== ge || e[62] !== _e ? (Ee = Xv("span", {
      className: "glass-3nfvp2",
      children: Xv(Fn, {
        tone: ge,
        disabled: !0,
        size: "md",
        variant: _e,
        children: ie
      })
    }), e[60] = ie, e[61] = ge, e[62] = _e, e[63] = Ee) : Ee = e[63];
    let ye;
    return e[64] !== Ee || e[65] !== se ? (ye = se(Ee), e[64] = Ee, e[65] = se, e[66] = ye) : ye = e[66], ye;
  }
  if (P.length <= 1) {
    const ge = j ? "outline" : "primary",
      _e = ie ?? g;
    let Ee;
    e[67] !== H || e[68] !== S || e[69] !== j || e[70] !== ge || e[71] !== _e ? (Ee = Xv("span", {
      className: "glass-3nfvp2",
      children: Xv(Fn, {
        tone: H,
        disabled: j,
        onClick: S,
        size: "md",
        variant: ge,
        children: _e
      })
    }), e[67] = H, e[68] = S, e[69] = j, e[70] = ge, e[71] = _e, e[72] = Ee) : Ee = e[72];
    const ye = Ee;
    let Te;
    e[73] !== ee || e[74] !== ye ? (Te = ee ? Xv(Cs, {
      content: Xv(to, {
        title: ee
      }),
      placement: "bottom",
      children: ye
    }) : ye, e[73] = ee, e[74] = ye, e[75] = Te) : Te = e[75];
    let Ce;
    return e[76] !== Te || e[77] !== se ? (Ce = se(Te), e[76] = Te, e[77] = se, e[78] = Ce) : Ce = e[78], Ce;
  }
  let oe;
  e[79] !== j || e[80] !== ee ? (oe = j && ee ? void 0 : ee ? Xv(to, {
    title: ee
  }) : void 0, e[79] = j, e[80] = ee, e[81] = oe) : oe = e[81];
  const le = oe;
  let ce;
  e[82] === Symbol.for("react.memo_cache_sentinel") ? (ce = Xv(to, {
    title: "More Options"
  }), e[82] = ce) : ce = e[82];
  let ae;
  e[83] !== H || e[84] !== z || e[85] !== S || e[86] !== j || e[87] !== Y || e[88] !== le ? (ae = Xv(Txc, {
    appearance: H,
    disabled: j,
    dropdownLeadingIcon: z,
    dropdownAriaLabel: "PR Actions",
    dropdownTooltip: ce,
    mainTooltip: le,
    onClick: S,
    children: Y
  }), e[83] = H, e[84] = z, e[85] = S, e[86] = j, e[87] = Y, e[88] = le, e[89] = ae) : ae = e[89];
  let de;
  e[90] !== N || e[91] !== P || e[92] !== j || e[93] !== b || e[94] !== A ? (de = A ? Xv(mn.Section, {
    title: "Merge Method",
    children: Xv(mn.RadioGroup, {
      "aria-label": "Merge Method",
      onValueChange: ge => {
        N.get(ge)?.();
      },
      value: b ?? "",
      children: P.map(ge => Xv(mn.RadioItem, {
        closeOnSelect: !0,
        description: ge.description,
        disabled: j,
        leading: rO_(ge.value) ? Xv($t, {
          name: sO_(ge.value)
        }) : void 0,
        value: ge.value,
        children: ge.label
      }, ge.value))
    })
  }) : P.map(ge => Xv(mn.Item, {
    disabled: j,
    onSelect: N.get(ge.value),
    children: ge.label
  }, ge.value)), e[90] = N, e[91] = P, e[92] = j, e[93] = b, e[94] = A, e[95] = de) : de = e[95];
  let ue;
  e[96] !== de ? (ue = Xv(mn.Content, {
    "aria-label": "PR Actions",
    maxWidth: kI,
    minWidth: GM,
    children: de
  }), e[96] = de, e[97] = ue) : ue = e[97];
  let pe;
  e[98] !== o || e[99] !== U || e[100] !== ae || e[101] !== ue ? (pe = Xv("span", {
    className: "glass-3nfvp2",
    children: A7(mn, {
      closeOnSelect: !0,
      onOpenChange: U,
      open: o,
      children: [ae, ue]
    })
  }), e[98] = o, e[99] = U, e[100] = ae, e[101] = ue, e[102] = pe) : pe = e[102];
  const me = pe;
  let fe;
  e[103] !== j || e[104] !== ee || e[105] !== me ? (fe = j && ee ? Xv(Cs, {
    content: Xv(to, {
      title: ee
    }),
    placement: "bottom",
    children: me
  }) : me, e[103] = j, e[104] = ee, e[105] = me, e[106] = fe) : fe = e[106];
  let be;
  return e[107] !== fe || e[108] !== se ? (be = se(fe), e[107] = fe, e[108] = se, e[109] = be) : be = e[109], be;
}
function JfT(t, e, n) {
  switch (t) {
    case "createPr":
      n.onCreatePr(e === "draft" ? {
        draft: !0
      } : e === "ready" ? {
        draft: !1
      } : void 0);
      return;
    case "markAsReady":
      n.onMarkAsReady();
      return;
    case "merge":
      n.onMerge(e);
      return;
    case "mergeWhenReady":
      n.onMergeWhenReady();
      return;
    case "enableAutoMerge":
      n.onEnableAutoMerge(e ?? "squash");
      return;
    case "disableAutoMerge":
      n.onDisableAutoMerge();
      return;
    case "removeFromMergeQueue":
      n.onRemoveFromMergeQueue();
      return;
    case "resolveMergeConflicts":
      n.onResolveMergeConflicts();
      return;
    case "mergeUnavailable":
      return;
    default:
      {
        const i = t;
      }
  }
}
function cO_(t) {
  return tFn[t];
}
function egT(t) {
  switch (t) {
    case "createBranchAndCommit":
      return "create_branch_and_commit";
    case "createBranchCommitAndPush":
      return "create_branch_commit_and_push";
    case "createBranch":
      return "create_branch";
    case "createPrWithChanges":
      return "create_pr_with_changes";
    case "createPr":
      return "push_and_create_pr";
    case "commitAndPush":
      return "commit_and_push";
    case "commit":
      return "commit";
    case "push":
      return "push";
    default:
      return t;
  }
}
function tgT(t, e) {
  return e ? {
    tone: t ? "secondary" : "monochrome",
    variant: "outline"
  } : t ? {
    variant: "secondary"
  } : {
    tone: "monochrome",
    variant: "primary"
  };
}
function ngT(t) {
  const e = RBn(94),
    {
      commitActionInFlight: n,
      commitCreatePrHasDraftSupport: i,
      ctaMenuOpen: r,
      controller: s,
      editorPanelAnalytics: o,
      isPrActionLoading: a,
      onAbortCommitActionLoading: l,
      onCommitActionStarted: c,
      onCommitCreatePr: u,
      onCtaMenuOpenChange: d,
      preferCreatePr: h,
      externalWorkTargetsDifferentBranch: p,
      secondary: f,
      supportedActions: g,
      hasDirtyChanges: _,
      hasUnpushedCommits: b
    } = t,
    y = n === void 0 ? null : n,
    S = Op(eHl);
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    key: Uh.DIFF_TAB_DEFAULT_ACTION,
    defaultValue: "auto"
  }, e[0] = k) : k = e[0];
  const [w, T] = bN(k);
  let I;
  e[1] !== s || e[2] !== u ? (I = async () => u ? (await u(), !0) : await s.pushAndCreatePrWithAgent(), e[1] = s, e[2] = u, e[3] = I) : I = e[3];
  const A = I;
  let P;
  e[4] !== s.commitAllWithAgent || e[5] !== s.commitAndPushAllWithAgent || e[6] !== s.createBranchAndCommitWithAgent || e[7] !== s.createBranchCommitAndPushWithAgent || e[8] !== s.createBranchWithAgent || e[9] !== s.createPrWithAgent || e[10] !== s.pushWithAgent || e[11] !== A ? (P = {
    createBranchAndCommit: s.createBranchAndCommitWithAgent,
    createBranchCommitAndPush: s.createBranchCommitAndPushWithAgent,
    createBranch: s.createBranchWithAgent,
    createPrWithChanges: s.createPrWithAgent,
    createPr: A,
    commit: s.commitAllWithAgent,
    commitAndPush: s.commitAndPushAllWithAgent,
    push: s.pushWithAgent
  }, e[4] = s.commitAllWithAgent, e[5] = s.commitAndPushAllWithAgent, e[6] = s.createBranchAndCommitWithAgent, e[7] = s.createBranchCommitAndPushWithAgent, e[8] = s.createBranchWithAgent, e[9] = s.createPrWithAgent, e[10] = s.pushWithAgent, e[11] = A, e[12] = P) : P = e[12];
  const M = P;
  let N;
  e[13] !== g ? (N = m7i.filter(De => g.has(De)), e[13] = g, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== s.isOnDefaultBranch || e[16] !== p || e[17] !== _ || e[18] !== b || e[19] !== h || e[20] !== w || e[21] !== g ? (U = Tzv(w, g, Czv({
    isOnDefaultBranch: s.isOnDefaultBranch,
    hasUnpushedCommits: b,
    hasDirtyChanges: _,
    preferCreatePr: h,
    externalWorkTargetsDifferentBranch: p
  })), e[15] = s.isOnDefaultBranch, e[16] = p, e[17] = _, e[18] = b, e[19] = h, e[20] = w, e[21] = g, e[22] = U) : U = e[22];
  const j = U;
  let $;
  e[23] !== M || e[24] !== y || e[25] !== o || e[26] !== a || e[27] !== l || e[28] !== c || e[29] !== u || e[30] !== j ? ($ = async () => {
    if (!j || y !== null || a) return;
    wN(o, {
      controlGroup: "primary_action",
      actionSource: "split_main",
      action: egT(j)
    }), j === "createPr" && u || c?.(j), (await M[j]()) || l?.();
  }, e[23] = M, e[24] = y, e[25] = o, e[26] = a, e[27] = l, e[28] = c, e[29] = u, e[30] = j, e[31] = $) : $ = e[31];
  const H = $;
  let W;
  e[32] !== O || e[33] !== j ? (W = j ? O.filter(De => De !== j) : O, e[32] = O, e[33] = j, e[34] = W) : W = e[34];
  const z = W;
  let K;
  e[35] !== o || e[36] !== T ? (K = De => {
    wN(o, {
      controlGroup: "split_action",
      actionSource: "menu_item",
      action: "select_commit_action_preference"
    }), T(De);
  }, e[35] = o, e[36] = T, e[37] = K) : K = e[37];
  const G = K;
  let Y;
  e[38] !== G ? (Y = {
    createBranchAndCommit: () => G("createBranchAndCommit"),
    createBranchCommitAndPush: () => G("createBranchCommitAndPush"),
    createBranch: () => G("createBranch"),
    createPrWithChanges: () => G("createPrWithChanges"),
    createPr: () => G("createPr"),
    commitAndPush: () => G("commitAndPush"),
    commit: () => G("commit"),
    push: () => G("push")
  }, e[38] = G, e[39] = Y) : Y = e[39];
  const Q = Y;
  let X;
  e[40] !== u ? (X = De => {
    u?.(De);
  }, e[40] = u, e[41] = X) : X = e[41];
  const ee = X;
  let te;
  e[42] !== z.length || e[43] !== o || e[44] !== d ? (te = De => {
    De && TBn(o, {
      menuKind: "primary_action_split",
      availableActionCount: z.length
    }), d?.(De);
  }, e[42] = z.length, e[43] = o, e[44] = d, e[45] = te) : te = e[45];
  const ie = te;
  if (!j) return null;
  let re;
  e[46] !== j ? (re = cO_(j), e[46] = j, e[47] = re) : re = e[47];
  const se = re,
    oe = z.length > 0,
    le = y !== null || a === !0;
  let ce;
  e[48] !== le || e[49] !== f ? (ce = tgT(f, le), e[48] = le, e[49] = f, e[50] = ce) : ce = e[50];
  const ae = ce,
    de = f ? "secondary" : "monochrome";
  let ue;
  e[51] !== y || e[52] !== se ? (ue = y !== null ? cO_(y).loadingLabel : se.loadingLabel, e[51] = y, e[52] = se, e[53] = ue) : ue = e[53];
  const pe = ue;
  let me;
  e[54] !== le || e[55] !== pe ? (me = le ? A7("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: [Xv(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }), pe]
  }) : null, e[54] = le, e[55] = pe, e[56] = me) : me = e[56];
  const fe = me;
  if (!oe && j === "createPr" && u) {
    const De = i ?? !1;
    let Re;
    return e[57] !== r || e[58] !== o || e[59] !== ee || e[60] !== le || e[61] !== d || e[62] !== f || e[63] !== De ? (Re = Xv(tO_, {
      ctaMenuOpen: r,
      editorPanelAnalytics: o,
      hasDraftSupport: De,
      isLoading: le,
      onCreatePr: ee,
      onCtaMenuOpenChange: d,
      secondary: f
    }), e[57] = r, e[58] = o, e[59] = ee, e[60] = le, e[61] = d, e[62] = f, e[63] = De, e[64] = Re) : Re = e[64], Re;
  }
  if (!oe) {
    let De;
    e[65] !== H ? (De = () => void H(), e[65] = H, e[66] = De) : De = e[66];
    const Re = fe ?? se.label;
    let Me;
    return e[67] !== ae || e[68] !== le || e[69] !== De || e[70] !== Re ? (Me = Xv("span", {
      className: "glass-3nfvp2",
      children: Xv(Fn, {
        ...ae,
        disabled: le,
        onClick: De,
        size: "md",
        children: Re
      })
    }), e[67] = ae, e[68] = le, e[69] = De, e[70] = Re, e[71] = Me) : Me = e[71], Me;
  }
  let be;
  e[72] !== S ? (be = Xv(to, {
    shortcut: S,
    title: "Open Diff Menu"
  }), e[72] = S, e[73] = be) : be = e[73];
  let ge;
  e[74] !== H ? (ge = () => void H(), e[74] = H, e[75] = ge) : ge = e[75];
  const _e = le ? pe : se.label;
  let Ee;
  e[76] !== le || e[77] !== de || e[78] !== be || e[79] !== ge || e[80] !== _e ? (Ee = Xv(Txc, {
    appearance: de,
    disabled: le,
    dropdownAriaLabel: "Diff Actions",
    dropdownTooltip: be,
    onClick: ge,
    children: _e
  }), e[76] = le, e[77] = de, e[78] = be, e[79] = ge, e[80] = _e, e[81] = Ee) : Ee = e[81];
  let ye;
  if (e[82] !== z || e[83] !== Q) {
    let De;
    e[85] !== Q ? (De = Re => Xv(mn.Item, {
      onSelect: Q[Re],
      children: tFn[Re].label
    }, Re), e[85] = Q, e[86] = De) : De = e[86], ye = z.map(De), e[82] = z, e[83] = Q, e[84] = ye;
  } else ye = e[84];
  let Te;
  e[87] !== ye ? (Te = Xv(mn.Content, {
    "aria-label": "Diff Actions",
    maxWidth: kI,
    minWidth: GM,
    children: ye
  }), e[87] = ye, e[88] = Te) : Te = e[88];
  let Ce;
  return e[89] !== r || e[90] !== ie || e[91] !== Ee || e[92] !== Te ? (Ce = Xv("span", {
    className: "glass-3nfvp2",
    children: A7(mn, {
      closeOnSelect: !0,
      onOpenChange: ie,
      open: r,
      children: [Ee, Te]
    })
  }), e[89] = r, e[90] = ie, e[91] = Ee, e[92] = Te, e[93] = Ce) : Ce = e[93], Ce;
}