function UO_({
  initialFilterScope: t,
  initialFilterScopeRequestId: e,
  presentationRequest: n
}) {
  const i = n?.filterScope ?? t,
    {
      workspace: r,
      resolvedAgentReference: s,
      showPrTabForPrUrl: o
    } = _f(),
    {
      code: a
    } = h4n(),
    l = zu(s.pullRequestState),
    c = zu(s.pullRequestStates),
    u = s5i(c),
    {
      repoUrls: d
    } = G$(s.header),
    h = jO_ * a.lineHeightPx,
    {
      groupId: p,
      isActive: f,
      tabId: g
    } = o$(),
    _ = Qe(hEe),
    b = _l(T2t),
    y = d[0],
    S = tA(() => {
      _.startGithubConnectFlow({
        source: "diff",
        githubRepo: y
      });
    }, [_, y]),
    k = JS(),
    w = WM(k, Sl => Sl.editorPanelVisible);
  $aT(r, f, {
    toastDurationMs: $Ec,
    onConnect: b ? S : void 0
  });
  const T = ji(r, iq),
    I = utn(T),
    A = o3(() => sFn(I), [I]),
    P = I.selectedRepositoryId ?? I.activeRepositoryId,
    M = ji(r, Om),
    N = Qe(tg),
    O = Qe(Sb),
    U = Qe(bL),
    j = Qe(QD),
    $ = Qe(Lc),
    H = Qe(el),
    W = Qe(eb),
    z = Qe(Xb),
    K = Qe(no),
    G = ji(r, kOn),
    Y = ji(r, ob),
    Q = ji(r, J_),
    X = ji(r, dh),
    ee = ji(r, lht),
    te = ji(r, _ie),
    ie = s.header.source === "cloud",
    re = lFn({
      agentReference: s,
      statusReactive: s.header.status
    }),
    se = ie && re,
    oe = gYe(r, ie ? s.header.id : void 0),
    le = zu(te.connectionState),
    ce = QN_({
      isCloudAgent: ie,
      connectionState: le,
      machineReachabilityStatus: oe.status
    }),
    ae = s.header.source === "draft",
    de = s.header.trackedGitRepos,
    ue = yb("glass_all_changes_diff_scope", f),
    pe = yb(Bdc, f),
    me = qxc(tA(Sl => {
      const sl = de.onChange(Sl);
      return () => sl.dispose();
    }, [de]), tA(() => de.value.length, [de]), tA(() => de.value.length, [de])),
    fe = Gpc({
      agentSource: s.header.source,
      trackedRepoCount: me,
      workspaceIdentifier: s.workspaceIdentifier
    }),
    be = zJv(s.header),
    ge = N0(N, s.header.environment.value),
    _e = LuC({
      agentSource: s.header.source,
      remoteAuthority: ge
    }),
    Ee = ie && !_e,
    {
      ref: ye,
      onPointerEnter: Te,
      onPointerLeave: Ce,
      onPointerMove: De
    } = YN_(),
    Re = s.composerDataHandle.composerId,
    Me = xvT(!1),
    Fe = ji(r, g8s),
    we = ji(r, Vu),
    $e = Qe(Zr),
    {
      editorPreferences: Le,
      setEditorPreferences: qe,
      sidebarExpanded: Ue,
      setSidebarExpanded: Pe
    } = pcc(p, "diff"),
    [Oe, Je] = bN(ie ? {
      key: Uh.DIFF_PANEL_FILTER_SCOPE_CLOUD,
      defaultValue: void 0,
      decode: jVv
    } : {
      key: Uh.DIFF_PANEL_FILTER_SCOPE,
      defaultValue: void 0,
      workspace: r,
      decode: jVv
    }),
    it = PmT(T),
    rt = MmT({
      service: T,
      scopeSnapshots: it,
      modelConfigService: M,
      storageService: we,
      isActive: f,
      selectedRepositoryPath: A
    }),
    {
      unstagedSnapshot: Ke,
      stagedSnapshot: nt,
      committedSnapshot: ze
    } = it,
    [ct, ht] = Uht(!1),
    [xe, lt] = Uht(!1),
    He = Qe(HIn),
    Ne = Zdc(Re),
    tt = Ne === void 0 ? null : WO_.get(Ne) ?? null,
    ot = tA(() => {
      He.clearOngoingGitAction(Re);
    }, [Re, He]),
    gt = tA(Sl => {
      $e.trackEvent("glass.git_action.submitted", {
        action: Sl,
        source: "diff_tab_header"
      });
    }, [$e]),
    [pt, mt] = Uht(!1),
    [bt, It] = Uht(!1),
    [Et, Tt] = Uht(!1),
    Gt = Sxc({
      initialFilterScope: i,
      preferredFilterScope: Oe,
      isCloudAgent: ie,
      allowAllChangesScope: ue,
      hasUncommittedChanges: rt.uncommittedCount > 0
    }),
    [jt, Ft] = Uht(Gt),
    Wt = !!rt.activeSubmodulePath,
    nn = jt === "allChanges" && (!ue || Wt) ? "uncommitted" : jt,
    tn = jt === "allChanges" && ue || nn === "branch" || nn === "lastTurn",
    gn = dKv({
      service: T,
      enabled: ue && jt === "allChanges" && !Wt
    }),
    Tn = () => {
      Ft("branch"), Je("branch"), T.setCommittedDiffSelection({
        kind: "allCommits"
      });
    },
    In = tA(Sl => Q.asRelativePath(Q.resolveRelativePath(Sl), !1), [Q]),
    en = IN_({
      composerDataHandle: s.composerDataHandle,
      composerDataService: K,
      composerDiffScopeService: G,
      composerEventService: z,
      logService: $,
      toWorkspaceRelativePath: In
    }),
    [wn, fn] = Uht(() => ae ? !0 : UB(s.composerDataHandle)?.glassDiffPreferViewCurrentGitState ?? !1),
    xn = () => {
      fn(!0), Ft("uncommitted"), Je("uncommitted"), s.composerDataHandle.setData("glassDiffPreferViewCurrentGitState", !0);
    },
    {
      width: di,
      isResizing: Vn,
      panelRef: Ti,
      handleProps: {
        onMouseDown: hi
      }
    } = bvT({
      editorPreferences: Le,
      setEditorPreferences: qe,
      direction: "left"
    }),
    Ai = qxc(tA(Sl => {
      const sl = de.onChange(Sl),
        yf = VKt(de, Sl);
      return () => {
        sl.dispose(), yf.dispose();
      };
    }, [de]), tA(() => Ccs(de.value, A), [de, A]), tA(() => Ccs(de.value, A), [de, A])),
    {
      committedTargetBranch: Ci,
      displayedBranchName: un,
      isDisplayingCheckedOutState: Ln,
      handleViewBranch: Jn
    } = EpT({
      composerId: Re,
      repositoryIdentityKey: P,
      isBranchScopeActive: jt === "branch",
      isDraftAgent: ae,
      isViewingCurrentGitState: wn,
      isBranchStatusPickerEligible: fe,
      isWorktreeAgentWorkspace: be,
      associatedBranchName: Ai,
      currentWorkspaceBranchName: rt.currentBranch,
      setIsViewingCurrentGitState: fn,
      onSelectAllCommits: Tn,
      onSelectCurrentWorkspaceBranch: xn
    });
  QMt(() => {
    T.setCommittedTargetRefName(Ci);
  }, [Ci, T]), QMt(() => () => {
    T.setCommittedTargetRefName(void 0);
  }, [T]), QMt(() => {
    if (ae) {
      ot(), fn(!0);
      return;
    }
    UB(s.composerDataHandle) !== void 0 && fn(!!s.composerDataHandle.data.glassDiffPreferViewCurrentGitState);
  }, [ot, ae, s]);
  const {
      fileScopeMap: Pi
    } = rt,
    Mi = kTs(l?.value),
    $n = o3(() => KVv({
      associatedBranchName: ae ? void 0 : Ai,
      currentWorkspaceBranchName: rt.currentBranch,
      isViewingCurrentGitState: ae || wn
    }), [Ai, rt.currentBranch, ae, wn]),
    Nn = !be && !ie && !ae && $n.shouldShowCurrentGitStateCta,
    Gn = ccC({
      agentSource: s.header.source,
      associatedBranchName: Ai,
      currentWorkspaceBranchName: rt.currentBranch,
      isViewingCurrentGitState: wn,
      isBranchStatusPickerEligible: fe,
      isWorktreeAgentWorkspace: be
    }),
    Ei = o3(() => bpl(de.value, A) ?? d[0], [de, A, d]),
    Pn = Hdc({
      associatedBranchName: Ai,
      currentBranch: rt.currentBranch,
      preferLiveCheckout: be || Ee || Nn || wn
    }),
    An = OuC({
      contextBranch: Pn,
      associatedBranchName: Ai,
      preferAssociatedBranch: Ee
    }),
    zn = vtc({
      primaryState: l,
      pullRequestStatesSnapshot: u,
      branchName: Pn,
      repoPath: A
    }),
    {
      committedBranchModel: kn,
      isAllCommitsSelection: Di
    } = GgT({
      service: T,
      composerId: Re,
      committedTargetBranch: Ci,
      filterScope: jt,
      shouldShowGithubView: !1,
      activeSubmodulePath: rt.activeSubmodulePath ?? void 0
    }),
    on = rt.uncommittedCount,
    Xt = rt.committedCount,
    vn = rt.effectiveFilePaths,
    Hn = rt.allChangesStatsByPath,
    Rn = o3(() => {
      const Sl = ctn({
        filePaths: vn,
        allChangesStatsByPath: Hn
      });
      return {
        added: Sl.additions,
        removed: Sl.deletions
      };
    }, [vn, Hn]),
    {
      pullRequestState: Bn,
      isResolving: Hi,
      showPrChangesTab: vi,
      isPrChangesTabDisabled: nr,
      ciChecks: $i,
      hasPullRequest: mi,
      showCreatePr: _r,
      createPrFallbackUrl: rs,
      pullRequestBaseBranch: As,
      isCommittedPullRequestBasePending: Wr
    } = uvT({
      repoUrl: Ei,
      contextBranch: Pn,
      repoUrls: d,
      baseBranch: rt.baseBranch,
      localUncommittedCount: on,
      localCommittedCount: Xt,
      isActive: f,
      isEditorPanelVisible: w,
      authoritativePullRequestSource: ie ? {
        state: zn
      } : void 0,
      loadCommittedPullRequestBase: pe
    }),
    Ji = o3(() => {
      const Sl = "local";
      return {
        surface: "local_diff_tab",
        service: $e,
        getContext: () => ({
          isCloudAgent: ie,
          isMultiPrEnabled: !0,
          diffView: Sl,
          prStatus: FN_(Mi),
          fileCount: Mi?.diffs?.length,
          visibleUncommittedCount: on,
          visibleCommittedCount: Xt,
          isOnDefaultBranch: rt.isOnDefaultBranch,
          filterScope: jt,
          checkStatus: BN_($i.checkStatus),
          reviewDecision: Mi?.reviewDecision,
          commitCount: Mi?.commitCount,
          reviewCount: Mi?.reviewCount
        })
      };
    }, [$e, $i.checkStatus, rt.isOnDefaultBranch, jt, ie, Mi, Xt, on]),
    gs = o3(() => {
      switch (nn) {
        case "lastTurn":
          return Ke;
        case "branch":
          return ze;
        case "staged":
          return nt;
        case "unstaged":
        case "uncommitted":
        case "allChanges":
          return Ke;
        default:
          return nn;
      }
    }, [ze, nt, Ke, nn]),
    zs = nn === "branch" ? "committed" : nn === "staged" ? "staged" : "unstaged",
    Jr = o3(() => {
      if (nn !== "lastTurn" && Wt) return vn;
      switch (nn) {
        case "lastTurn":
          return en.filePaths;
        case "uncommitted":
          return vn;
        case "allChanges":
          return gn.filePaths;
        case "unstaged":
          return Ke.filePaths;
        case "staged":
          return nt.filePaths;
        case "branch":
          return ze.filePaths;
        default:
          return nn;
      }
    }, [gn.filePaths, Wt, en.filePaths, vn, Ke, nt, ze, nn]),
    mo = o3(() => v8s.orderByFileTree(Jr, Sl => Sl), [Jr]),
    {
      scope: ml,
      comparisonMode: Pa
    } = guC(nn),
    Or = o3(() => {
      if (nn === "lastTurn") return en.statsByPath;
      if (nn === "uncommitted") return Hn;
      if (nn === "allChanges") return gn.statsByPath;
      const Sl = ml,
        sl = new Map();
      for (const yf of mo) {
        const sf = T.getFileEntry({
          scope: Sl,
          filePath: yf
        });
        sf && sl.set(yf, {
          additions: sf.additions,
          deletions: sf.deletions
        });
      }
      return sl;
    }, [nn, gn.statsByPath, ml, mo, en.statsByPath, T, Hn, Ke, nt, ze]),
    go = o3(() => {
      if (tn) return new Map();
      if (nn === "uncommitted") return Pi;
      if (nn === "staged") {
        const Sl = new Map();
        for (const sl of mo) Sl.set(sl, "staged");
        return Sl;
      }
      if (nn === "unstaged") {
        const Sl = new Map();
        for (const sl of mo) Sl.set(sl, "unstaged");
        return Sl;
      }
      return new Map();
    }, [tn, nn, mo, Pi]),
    $s = o3(() => ({
      filePaths: mo,
      fileCount: mo.length,
      scopeMap: go,
      allChangesStatsByPath: nn === "uncommitted" ? Hn : Or,
      scope: ml,
      comparisonMode: Pa,
      providedFileChangesByPath: nn === "lastTurn" ? en.providedFileChangesByPath : void 0
    }), [mo, go, nn, Hn, Or, ml, Pa, en.providedFileChangesByPath]),
    ha = o3(() => $s.fileCount > 0 ? iUs : HmT({
      activeScope: nn,
      visibleLocalFilePaths: vn,
      visibleLocalStatsByPath: Hn,
      lastTurnFilePaths: en.filePaths,
      lastTurnStatsByPath: en.statsByPath,
      stagedFilePaths: nt.filePaths,
      getStagedStats: Sl => T.getFileEntry({
        scope: "staged",
        filePath: Sl
      }),
      unstagedFilePaths: Ke.filePaths,
      getUnstagedStats: Sl => T.getFileEntry({
        scope: "unstaged",
        filePath: Sl
      }),
      committedFilePaths: ze.filePaths,
      getCommittedStats: Sl => T.getFileEntry({
        scope: "committed",
        filePath: Sl
      })
    }), [ze, $s.fileCount, en.filePaths, en.statsByPath, T, nt, Ke, nn, vn, Hn]),
    Jo = tA(Sl => {
      if (nn === "branch") return "committed";
      if (nn === "staged") return "staged";
      if (nn === "unstaged") return "unstaged";
      const sl = Pi.get(Sl);
      return nn === "allChanges" && sl === void 0 ? "committed" : sl === "staged" ? "staged" : $O_;
    }, [nn, Pi]),
    Ol = rt.localChangesStatsEpoch,
    Zs = o3(() => Ol < 0 ? [] : $s.filePaths.map(Sl => {
      const yf = $s.providedFileChangesByPath?.get(Sl)?.entry ?? T.getFileEntry({
        scope: Jo(Sl),
        filePath: Sl,
        subPath: rt.activeSubmodulePath ?? void 0
      });
      return _uT({
        path: Sl,
        status: yf?.status,
        renamedFromPath: yf?.renamedFromPath
      });
    }), [rt.activeSubmodulePath, $s.filePaths, $s.providedFileChangesByPath, Jo, Ol, T]),
    io = kvT({
      files: Zs
    }),
    Yo = io.visiblePaths,
    nc = o3(() => ctn({
      filePaths: $s.filePaths,
      allChangesStatsByPath: $s.allChangesStatsByPath
    }), [$s.allChangesStatsByPath, $s.filePaths]),
    wo = $s.fileCount > xdc,
    bl = o3(() => {
      if (wo) return 0;
      const Sl = nc.additions + nc.deletions;
      if (Sl > 0) return Sl;
      const sl = rt.activeSubmodulePath ?? void 0,
        yf = (Rf, l1) => {
          const Gk = T.getFileEntry({
            scope: Rf,
            filePath: l1,
            subPath: sl
          });
          return (Gk?.additions ?? 0) + (Gk?.deletions ?? 0);
        };
      let sf = 0;
      for (const Rf of $s.filePaths) if (sf += nn === "uncommitted" ? yf("staged", Rf) + yf("unstaged", Rf) : nn === "allChanges" ? yf("committed", Rf) + yf("staged", Rf) + yf("unstaged", Rf) : yf(Jo(Rf), Rf), sf > Idc) return sf;
      return sf;
    }, [rt.activeSubmodulePath, wo, nn, $s.filePaths, Jo, nc, T]),
    hl = kn.selection,
    Fi = hl.kind === "commitRange" ? `${hl.oldestCommitSha}..${hl.newestCommitSha}` : hl.kind,
    Kn = `${jt}
${$s.scope}
${rt.activeSubmodulePath ?? ""}
${A ?? ""}
${jt === "branch" ? Fi : ""}`,
    [dr, Gr] = Uht(null),
    es = uuC({
      fileCount: $s.fileCount,
      additions: bl,
      deletions: 0
    }),
    Si = dr !== Kn && es,
    Bs = tA(() => {
      Gr(Kn);
    }, [Kn]),
    Cr = $s.fileCount === 0 || Si,
    Hr = $s.scope,
    Us = o3(() => Fe.getVirtualizer({
      scope: Hr,
      subPath: rt.activeSubmodulePath ?? void 0
    }), [rt.activeSubmodulePath, Hr, Fe]),
    _o = tA(Sl => {
      const sl = Us.onDidChange(Sl);
      return () => sl.dispose();
    }, [Us]),
    Li = jo(Jo),
    cr = o3(() => ({
      active: !0,
      scope: $s.scope,
      comparisonMode: $s.comparisonMode,
      subPath: rt.activeSubmodulePath ?? void 0,
      filePaths: Si ? Kxc : Yo,
      source: jt === "lastTurn" ? {
        kind: "provided",
        fileChangesByPath: $s.providedFileChangesByPath
      } : {
        kind: "git",
        resolveFileScope: Sl => Li.current(Sl)
      },
      allChangesStatsByPath: $s.allChangesStatsByPath
    }), [rt.activeSubmodulePath, Yo, $s.allChangesStatsByPath, $s.comparisonMode, $s.providedFileChangesByPath, $s.scope, jt, Li, Si]),
    ar = gmT(T, Fe, cr),
    {
      snapshot: Ki,
      open: _s,
      close: Hs
    } = tfT(ar),
    Is = tA(() => {
      Ki.isOpen ? Hs() : _s();
    }, [Hs, Ki.isOpen, _s]),
    Ls = o3(() => Si ? Kxc : Yo.filter(Sl => T.getFileEntry({
      scope: Jo(Sl),
      filePath: Sl,
      subPath: rt.activeSubmodulePath ?? void 0
    })?.isSubmodule !== !0), [rt.activeSubmodulePath, Yo, Jo, Si, T]),
    xa = tA(() => Ls.length > 0 && Ls.every(Sl => !Us.getCardOpenState(Sl)), [Ls, Us]),
    pa = qxc(_o, xa),
    yl = o3(() => tn ? [] : nn === "staged" ? [...$s.filePaths] : $s.filePaths.filter(Sl => {
      const sl = go.get(Sl);
      return sl === "staged" || sl === "partial";
    }), [tn, nn, $s.filePaths, go]),
    fr = o3(() => tn || nn === "staged" || nn === "unstaged" ? [] : $s.filePaths.filter(Sl => go.get(Sl) === "partial"), [tn, nn, $s.filePaths, go]),
    Qa = tA(Sl => {
      const sl = P3_({
        hiddenCount: io.hiddenCount,
        visiblePaths: Yo
      });
      if (sl === void 0) {
        if (Sl) {
          rt.stageAll();
          return;
        }
        rt.unstageAll();
        return;
      }
      if (Sl) {
        rt.stagePaths(sl);
        return;
      }
      rt.unstagePaths(sl);
    }, [rt, Yo, io.hiddenCount]),
    mc = nn === "uncommitted" ? "uncommitted" : $s.scope,
    Fc = tA(Sl => {
      T.setCommittedDiffSelection(Sl);
    }, [T]),
    ac = dpT({
      service: T,
      filterScope: jt,
      setFilterScope: Ft,
      onPersistFilterScope: Je,
      committedSelection: kn.selection,
      setCommittedSelection: Fc,
      allowAllChangesScope: ue
    }),
    [Bu, Qd] = Uht(),
    dd = Bu !== void 0 && Bu.repositoryIdentityKey === P ? Bu.options : HO_,
    wd = tA(() => {
      const Sl = P;
      T.getCommittedBaseBranchOptions().then(sl => {
        Qd({
          repositoryIdentityKey: Sl,
          options: sl
        });
      }).catch(sl => {
        $.warn("[DiffTabContent] Failed to load base branch options:", sl);
      });
    }, [P, $, T]),
    Zd = o3(() => T.getManualCommittedBaseSelections(), [T]),
    $h = tA((Sl, sl) => {
      T.setManualCommittedBaseBranch(Sl, sl);
    }, [T]),
    {
      committedBaseRefOverride: eo,
      effectiveBaseBranchName: Vl,
      baseBranchOptions: Ms,
      selectBaseBranch: da
    } = _pT({
      enabled: pe,
      repositoryIdentityKey: P,
      defaultBaseBranch: rt.baseBranch,
      pullRequestBaseBranch: As,
      branchOptions: dd,
      initialManualSelections: Zd,
      onManualSelectionChange: $h
    }),
    {
      pinnedBaseCommit: fl,
      isResolving: ya
    } = tmc(r, s.header),
    yc = o3(() => eo !== void 0 ? {
      kind: "branch",
      branchName: eo
    } : fl !== void 0 ? {
      kind: "pinnedCommit",
      sha: fl
    } : void 0, [fl, eo]);
  QMt(() => {
    T.setCommittedBaseRefName(yc, {
      pending: Wr || ya
    });
  }, [yc, P, ya, Wr, T]), QMt(() => (ee.setContext(Nxt.key, Hr), () => ee.deleteContext(Nxt.key)), [ee, Hr]);
  const jd = o3(() => ({
    header: f,
    cta: f
  }), [f]);
  du("editorPanelCtaMenuRequested", () => {
    jd.cta && It(Sl => !Sl);
  });
  const Jd = tA(({
    direction: Sl
  }) => {
    f && Yo.length !== 0 && (Tt(!0), Fe.getVirtualizer({
      scope: Hr,
      subPath: rt.activeSubmodulePath ?? void 0
    }).scrollViewportBy(Sl * h));
  }, [rt.activeSubmodulePath, h, Yo, f, Hr, Tt, Fe]);
  du("diffTabLineScrollRequested", Jd);
  const Hd = tA(({
    direction: Sl
  }) => {
    if (!f) return;
    const sl = Yo;
    if (sl.length === 0) return;
    Tt(!0);
    const sf = Fe.getVirtualizer({
        scope: Hr,
        subPath: rt.activeSubmodulePath ?? void 0
      }).getTopVisibleFilePath(),
      Rf = sf ? sl.indexOf(sf) : -1,
      l1 = Math.max(0, Math.min(sl.length - 1, Rf + Sl)),
      Gk = sl[l1];
    Gk !== void 0 && ar.scrollToFile(Gk);
  }, [rt.activeSubmodulePath, Yo, f, ar, Hr, Tt, Fe]);
  du("diffTabScrollRequested", Hd), gvT({
    tabId: g,
    request: n,
    filterScope: jt,
    currentFilePaths: Yo,
    isCurrentFileListSettled: nn === "lastTurn" ? en.isFileListSettled : nn === "allChanges" ? gn.isLoaded : nn === "uncommitted" ? !Ke.isLoading && !nt.isLoading : !gs.isLoading,
    lastTurnFilePaths: en.filePaths,
    isLastTurnFileListSettled: en.isFileListSettled,
    allChangesDiffScopeEnabled: ue,
    model: ar,
    service: X,
    setFilterScope: Ft,
    toWorkspaceRelativePath: In,
    resetFileTreeFilters: io.resetFilters,
    areFileTreeFiltersHidingFiles: io.hiddenCount > 0
  });
  const fm = () => {
      Tt(!1);
    },
    xf = () => {
      ht(!0);
    },
    C_ = () => {
      ht(!1);
    },
    bo = tA(() => {
      if (f) {
        if (rt.manualRefresh(), A) {
          const Sl = Y.getCachedCurrentBranch({
            cwd: A
          })?.trim();
          Sl && s.refreshPullRequestStateNow(A, Sl);
        }
        $i.refresh();
      }
    }, [rt, f, Y, s, A, $i.refresh]),
    cp = tA(() => {
      if (!f || nr) return;
      const Sl = Bn?.prUrl?.trim();
      Sl && o(Sl);
    }, [f, nr, Bn?.prUrl, o]);
  du("diffTabToggleViewRequested", cp);
  const Ag = tA((Sl, sl) => {
      tn || (sl ? (rt.stagePath(Sl), Fe.getVirtualizer({
        scope: $s.scope,
        subPath: rt.activeSubmodulePath ?? void 0
      }).setCardOpen({
        filePath: Sl,
        open: !1,
        revealHeaderIfOutsideViewport: !0
      })) : rt.unstagePath(Sl));
    }, [rt.stagePath, rt.unstagePath, rt.activeSubmodulePath, tn, $s.scope, Fe]),
    jv = tA(() => {
      if (!f || tn || Yo.length === 0) return;
      const yf = Fe.getVirtualizer({
        scope: Hr,
        subPath: rt.activeSubmodulePath ?? void 0
      }).getTopVisibleFilePath();
      if (!yf) return;
      const Rf = go.get(yf) === "staged";
      Ag(yf, !Rf);
    }, [rt, tn, go, Yo, Ag, f, Hr, Fe]);
  du("editorPanelToggleItemSelectionRequested", jv);
  const _g = tA(() => {
    const Sl = Fe.getVirtualizer({
      scope: Hr,
      subPath: rt.activeSubmodulePath ?? void 0
    });
    FuC({
      fileCount: Yo.length,
      isActive: f,
      isGithubView: !1,
      topVisibleFilePath: Sl.getTopVisibleFilePath(),
      getCardOpenState: sl => Sl.getCardOpenState(sl),
      setCardOpen: sl => Sl.setCardOpen(sl)
    });
  }, [rt.activeSubmodulePath, Yo.length, f, Hr, Fe]);
  du("editorPanelToggleItemFoldRequested", _g);
  const Zg = o3(() => {
      if (!rt.activeSubmodulePath || !rt.submoduleCommitInfo) return;
      const {
        commitCount: Sl
      } = rt.submoduleCommitInfo;
      if (Sl > 0) return `No uncommitted changes \xB7 ${Sl} ${Sl === 1 ? "commit" : "commits"} ahead`;
    }, [rt.activeSubmodulePath, rt.submoduleCommitInfo]),
    ga = tA(Sl => rt.requestDiscard(Sl, !1, lxc({
      fileStageState: $s.scopeMap.get(Sl),
      fallbackScope: mc
    })), [rt.requestDiscard, mc, $s.scopeMap]),
    th = tA(() => rt.exitSubmodule(), [rt]),
    Hh = tA(Sl => rt.enterSubmodule(Sl), [rt.enterSubmodule]),
    lb = Sl => {
      Sl === "allChanges" && !ue || (Ft(Sl), Je(Sl));
    },
    s1 = tA(async Sl => (await O.writeText(Sl.path), H.notify({
      severity: ii.Info,
      message: "Copied path to clipboard",
      id: lm.copyDiffPath
    }), !0), [O, H]);
  EvT({
    composerId: Re,
    initialFilterScope: t,
    initialFilterScopeRequestId: e,
    isCloudAgent: ie,
    allChangesDiffScopeEnabled: ue,
    workspaceFilterScopePreference: Oe,
    setFilterScope: Ft,
    hasUncommittedChanges: rt.uncommittedCount > 0
  }), VQt(X.onDidRequestDefaultDiffScope, () => {
    ie && Ft(Sxc({
      initialFilterScope: t,
      preferredFilterScope: Oe,
      isCloudAgent: ie,
      allowAllChangesScope: ue,
      hasUncommittedChanges: rt.uncommittedCount > 0
    }));
  }), VgT(jd, mt, It), QMt(() => {
    const Sl = gs.error;
    if (!Sl || ie && I.repositories.length === 0 && de.value.length > 0) return;
    const yf = emc(Sl) ?? "unknown",
      sf = A ?? "<no repo>",
      Rf = JbC({
        gitEnabledConfig: U.getValue("git.enabled"),
        gitMissingContextKey: j.getContextKeyValue("git.missing"),
        hasGitContextProvider: Y.hasGitContextProvider()
      }),
      l1 = `[DiffTabContent] snapshot error (kind=${yf}, scope=${zs}, agentSource=${s.header.source}, repo=${sf}, ${Rf}): ${Sl}`;
    yf === "notGitRepository" ? $.warn(l1) : $.error(l1);
  }, [U, j, Y, $, zs, gs.error, s.header.source, A, ie, de, I.repositories.length]);
  const yv = jt !== "lastTurn" && QbC({
      snapshotError: gs.error,
      visibleFileCount: $s.fileCount
    }),
    $v = o3(() => emc(gs.error), [gs.error]),
    qy = o3(() => {
      if (!(!yv || !$v)) return ZbC($v);
    }, [yv, $v]),
    V1 = PJv({
      isCloudAgent: ie,
      repositoryCount: I.repositories.length,
      hasSnapshotError: yv,
      snapshotErrorKind: $v,
      machineReachabilityStatus: oe.status,
      workspaceConnectionState: le
    }),
    fy = V1 && de.value.length > 0,
    pS = MJv({
      isCloudAgent: ie,
      repositoryCount: I.repositories.length,
      hasSnapshotError: yv,
      snapshotErrorKind: $v,
      machineReachabilityStatus: oe.status,
      workspaceConnectionState: le
    }),
    o1 = $s.fileCount > 0,
    Af = o3(() => {
      if (V1) switch (oe.status) {
        case "forbidden":
          return "You are not authorized to access this agent's changes.";
        case "private-worker":
          return "Changes are not available for self-hosted workers from this workspace.";
        default:
          return;
      }
    }, [V1, oe.status]),
    Cb = An !== Pn ? !!Mi?.prUrl?.trim() : mi,
    C1 = FJv({
      isCloudAgent: ie,
      hasLocalCommittedChanges: Xt > 0,
      hasPullRequest: Cb
    }),
    m_ = smc(r, ie ? s.header.id : null, {
      target: rmc({
        pinnedBaseCommit: fl,
        branchName: An,
        repoUrl: Ei || void 0
      }),
      enabled: (pS || C1) && !ya
    }),
    Qm = m_.status === "loaded" && m_.diffs.length > 0 ? Mp.resolved({
      branchName: An ?? "",
      baseBranch: "",
      diffs: m_.diffs,
      fileContentsOmitted: m_.fileContentsOmitted
    }) : void 0,
    Qf = W3_({
      diffs: m_.diffs,
      prUrl: Mi?.prUrl,
      enabled: m_.diffs.length > 0
    }),
    bf = nIc(Qf.visibleDiffs),
    pg = lgT({
      shouldUseCloudCachedDiff: pS,
      cachedDiffStatus: m_.status,
      hasLocalDiffFiles: o1
    }),
    rf = pg.showCachedBody,
    Ed = TfT({
      shouldUseCloudCachedDiff: rf
    }),
    zm = nn === "allChanges" ? !gn.isLoaded : nn !== "lastTurn" && gs.isLoading && !V1 && $s.fileCount === 0,
    Rg = !ie && $v === "notGitRepository";
  ct && o1 && ht(!1);
  const Tb = tA((Sl, sl) => {
      if (xe) return;
      lt(!0);
      const yf = Mi?.prUrl ?? "<no pr>",
        sf = A ?? "<no repo>";
      sl().catch(Rf => {
        $.error(`[DiffTabContent] Pull request action failed (action=${Sl}, repo=${sf}, prUrl=${yf}):`, Rf), b7l(H, Sl, Rf);
      }).finally(() => {
        lt(!1);
      });
    }, [xe, $, H, Mi?.prUrl, A, lt]),
    B_ = tA(Sl => eKv({
      pullRequestActions: s.pullRequestActions,
      isCloudAgent: ie,
      createPrFallbackUrl: rs,
      openerService: W,
      options: Sl,
      selectedRepositoryPath: A,
      submitAgentCreatePr: rt.pushAndCreatePrWithAgent
    }), [rt.pushAndCreatePrWithAgent, rs, ie, W, s.pullRequestActions, A]),
    f_ = tA(Sl => {
      Me.current = !0, gt("createPr"), Tb(Sl?.draft === !0 ? "create_draft_pr" : "create_pr", async () => {
        let sl = !1;
        try {
          sl = (await B_(Sl)).waitsForAgentCompletion;
        } finally {
          sl || ot();
        }
      });
    }, [ot, B_, gt, Tb]);
  QMt(() => {
    if (!Me.current || Hi || nr) return;
    const Sl = Bn?.prUrl?.trim();
    Sl && (Me.current = !1, o(Sl));
  }, [nr, Hi, Bn?.prUrl, o]), QMt(() => {
    const Sl = sn.filter(z.onDidFinishStreamChatForWorkspace, sl => sl.workspaceIdentifier.id === Q.getWorkspace().id)(sl => {
      if (sl.composerId !== Re || !sl.humanBubbleId) return;
      const sf = K.getComposerBubble(s.composerDataHandle, sl.humanBubbleId)?.simulatedMsgReason;
      if (VdT(sf) && !(!sl.isCompleted || sl.isAborted || sl.isErrored)) {
        if ((sf === Ou.DIFF_TAB_PUSH || sf === Ou.DIFF_TAB_COMMIT_AND_PUSH || sf === Ou.DIFF_TAB_CREATE_PR || sf === Ou.DIFF_TAB_FIX_MERGE_CONFLICTS) && (Me.current = !0, A)) {
          const Rf = Y.getCachedCurrentBranch({
            cwd: A
          })?.trim();
          Rf && (s.startPullRequestStateBurst(A, Rf), s.refreshPullRequestStateNow(A, Rf));
        }
        (sf === Ou.DIFF_TAB_CREATE_BRANCH || sf === Ou.DIFF_TAB_PUSH || sf === Ou.DIFF_TAB_COMMIT_AND_PUSH || sf === Ou.DIFF_TAB_CREATE_PR || sf === Ou.DIFF_TAB_FIX_MERGE_CONFLICTS) && T.refreshAllQuiet();
      }
    });
    return () => Sl.dispose();
  }, [K, z, Re, Y, s, A, T, Q]);
  const $c = tA(() => {
      const Sl = pa;
      for (const sl of Ls) Us.setCardOpen({
        filePath: sl,
        open: Sl
      });
    }, [pa, Ls, Us]),
    tm = tA(() => {
      !f || Ls.length === 0 || (wN(Ji, {
        controlGroup: "secondary_action",
        actionSource: "keybinding",
        action: pa ? "expand_all_files" : "collapse_all_files"
      }), $c());
    }, [pa, Ji, $c, f, Ls.length]);
  du("collapseOrExpandAllDiffsRequested", tm);
  const Ld = tA(Sl => {
      if (Ls.length !== 0) for (const sl of Ls) Us.setCardOpen({
        filePath: sl,
        open: Sl
      });
    }, [Ls, Us]),
    Df = o3(() => {
      if (Ls.length !== 0) return pa ? "Expand All" : "Collapse All";
    }, [pa, Ls.length]),
    gm = $c,
    Nf = tA(() => {
      Pe(Sl => !Sl);
    }, [Pe]),
    a1 = o3(() => WE(hxc, {
      disabled: Cr,
      disabledReason: $s.fileCount === 0 ? "No changed files to show" : void 0,
      isSidebarExpanded: Ue && !Cr,
      onToggleSidebar: Nf,
      side: "right"
    }), [$s.fileCount, Nf, Ue, Cr]),
    Er = o3(() => WE(hxc, {
      disabled: m_.diffs.length === 0,
      disabledReason: m_.diffs.length === 0 ? "No changed files to show" : void 0,
      isSidebarExpanded: Ue && m_.diffs.length > 0,
      onToggleSidebar: Nf,
      side: "right"
    }), [m_.diffs.length, Nf, Ue]),
    Go = o3(() => Zg || AvT(nn, Vl || rt.baseBranch, {
      isCloudAgent: _e,
      hasRemoteBranchOrPr: vi,
      isAllCommitsSelection: Di,
      isLastTurnGenerating: en.isDisplayingCurrentTurn
    }), [rt.baseBranch, Vl, _e, Di, en.isDisplayingCurrentTurn, vi, Zg, nn]),
    Wi = yv && $v === "gitProviderUnavailable",
    Dn = jt === "lastTurn" && en.isInitialLoading,
    or = agT({
      hasCloudScmUnavailableMessage: !!Af,
      isLastTurnScope: jt === "lastTurn",
      hasLocalDiffFiles: o1,
      isInitialLoad: zm,
      isCloudAgentScmDiscoveryPending: fy,
      isDiffProviderWarmingUp: Wi,
      isWorkspaceConnected: le === "connected"
    }) || Dn,
    ns = ce === "preparing" && !pS && Af === void 0,
    Ea = ns || pg.showLoadingPlaceholder,
    xo = (pS || C1) && m_.diffs.length > 0,
    va = xo && !!An?.trim() && !!rt.currentBranch?.trim() && An !== rt.currentBranch,
    Ml = An !== Pn && Mi?.prUrl?.trim() ? Mi : Bn,
    sd = rf && m_.diffs.length > 0,
    hh = dmc({
      isCloudAgent: ie,
      createPrTargetBranch: An,
      pullRequestState: Ml ?? Mi,
      fallbackBaseBranch: Vl || rt.baseBranch
    }),
    Qp = hmc({
      showCreatePr: _r && !Cb,
      externalCommittedChanges: xo,
      isResolving: Hi,
      hasPullRequest: Cb,
      createPrTargetsBaseBranch: hh
    }),
    $f = hyC({
      isResolving: Hi,
      localUncommittedCount: on,
      localCommittedCount: Xt,
      externalCommittedChanges: xo,
      pullRequestState: Ml,
      createPrTargetsBaseBranch: hh
    }),
    $b = sd ? m_.diffs.length : Xt;
  return WE(oxc.Provider, {
    value: ar,
    children: zxc("div", {
      "data-component": "diff-tab-content",
      "data-loading": Ea || void 0,
      onPointerEnter: Te,
      onPointerLeave: Ce,
      onPointerMove: De,
      ref: ye,
      ...{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-jbqb8w"
        },
        1: {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-b3r6kr glass-jbqb8w glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j"
        }
      }[!!Ea << 0],
      children: [!Ea && WE("div", {
        className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-9f619 glass-exx8yu glass-16b7oty glass-18d9i69 glass-yab65l glass-178xt8z glass-13fuv20 glass-1aeic0j glass-so031l glass-1q0q8m5 glass-17fyfba",
        children: WE(UhT, {
          baseBranchControl: pe && ac.selection.kind === "all-commits" ? WE(quT, {
            baseBranchName: Vl,
            baseBranchOptions: Ms,
            defaultBaseBranch: rt.baseBranch,
            isInert: pS,
            onRequestOptions: wd,
            onSelectBaseBranch: da
          }) : void 0,
          displayedBranchName: un,
          isBranchPickerInert: rf,
          isScopeMenuInert: rf,
          isDisplayingCheckedOutState: Ln,
          onCommitCheckedChange: ac.onCommitCheckedChange,
          onSelect: ac.onSelect,
          onViewBranch: Jn,
          renderedFilesChangedCount: rf ? m_.diffs.length : vn.length,
          renderedFilesChangedTotals: rf ? void 0 : Rn,
          selection: ac.selection,
          stagingRowsUseRenderedStats: !!rt.activeSubmodulePath,
          shouldSuppressLocalLiveScopeStats: Ed,
          shouldSuppressLocalScopeStats: rf,
          trailing: WE(KfT, {
            allowAgentPromptCommitActions: !ae && !Gn,
            commitActionInFlight: tt,
            commitCreatePrHasDraftSupport: JVv(s.pullRequestActions),
            controller: rt,
            ctaMenuOpen: bt,
            diffBodyExternallySourced: sd,
            disableGitMutations: se,
            editorPanelAnalytics: Ji,
            headerMenuOpen: pt,
            isCreatePrResolving: $f,
            isPrActionLoading: xe,
            onAbortCommitActionLoading: ot,
            onCommitActionStarted: gt,
            onCommitCreatePr: f_,
            onCtaMenuOpenChange: It,
            onHeaderMenuOpenChange: mt,
            onRefreshDiffs: bo,
            isFindOpen: Ki.isOpen,
            onSearchToggle: Is,
            onToggleAllDiffs: gm,
            preferCreatePr: ie,
            secondaryAction: WE(spT, {
              authoritativePullRequestState: npT({
                agentPullRequestState: zn,
                contextBranchPrState: Bn,
                isCloudAgent: ie
              }),
              contextBranchName: Pn,
              contextBranchPrState: Bn,
              currentBranchName: rt.currentBranch,
              displayedBranchName: un,
              editorPanelAnalytics: Ji,
              onSelect: o,
              pullRequestEntries: s.pullRequestStates,
              repositorySelection: I,
              repoUrls: d,
              trackedGitRepos: de.value
            }),
            externalWorkTargetsDifferentBranch: va,
            hasExternalCommittedWork: xo,
            showCreatePr: Qp,
            areAllDiffsCollapsed: pa,
            toggleAllDiffsLabel: Df,
            visibleCommittedCount: $b,
            visibleUncommittedCount: on
          }),
          trailingControl: rf ? Er : a1
        })
      }), WE("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-b3r6kr",
        children: Ea ? WE(e6, {
          label: ns ? "Preparing workspace" : "Loading changes"
        }) : rf ? Qm ? WE(BO_, {
          children: WE(mxc, {
            isSidebarResizing: Vn,
            onSidebarResizeMouseDown: hi,
            side: "right",
            sidebar: Ue && m_.diffs.length > 0 ? WE(kL_, {
              diffs: Qf.visibleDiffs,
              filters: Qf.chrome,
              model: bf
            }) : void 0,
            sidebarRef: Ti,
            sidebarWidth: di,
            children: WE(U3_, {
              branchName: Ai ?? "",
              diffModel: bf,
              displayedDiffs: Qf.visibleDiffs,
              disableBranchFallback: !0,
              fallbackRepoPath: A,
              hiddenFileCount: Qf.hiddenCount,
              onResetFileFilters: Qf.resetFilters,
              pullRequestState: Qm
            })
          })
        }) : m_.status === "error" ? WE("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
          children: WE(yp, {
            body: "Couldn't load this agent's changes."
          })
        }) : WE("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
          children: WE(RL_, {
            activeScopeEmptyLabel: "No changes",
            contextBranch: Pn ?? "",
            contextBranchPrState: mi ? Bn : void 0,
            onSelectPullRequest: o,
            onSelectScope: lb,
            pullRequestEntries: s.pullRequestStates,
            repoUrl: Ei,
            scopeSuggestions: iUs
          })
        }) : (zm || fy) && Af ? WE(yp, {
          body: Af
        }) : WE(BO_, {
          children: zxc(mxc, {
            isSidebarResizing: Vn,
            onSidebarResizeMouseDown: hi,
            side: "right",
            sidebar: Ue && !Cr ? WE(FmT, {
              controller: rt,
              discardScope: mc,
              filters: io.chrome,
              readOnly: tn,
              diffStatsByPath: qme($s.comparisonMode) ? $s.allChangesStatsByPath : void 0,
              filePaths: Yo,
              fallbackScope: nn === "allChanges" ? "committed" : void 0,
              fileScopeMap: nn === "allChanges" ? Pi : $s.scopeMap,
              providedFileChangesByPath: $s.providedFileChangesByPath,
              onFileStageChange: tn ? void 0 : Ag,
              onStageAllToggle: tn ? void 0 : Qa,
              scope: $s.scope
            }) : void 0,
            sidebarRef: Ti,
            sidebarWidth: di,
            children: [rt.activeSubmodulePath && zxc("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-10w6t97 glass-2lah0s glass-9f619 glass-exx8yu glass-16b7oty glass-18d9i69 glass-o7x2bt glass-so031l glass-1q0q8m5 glass-17fyfba glass-fifm61 glass-19aaqeu",
              children: [WE("button", {
                onClick: th,
                type: "button",
                className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-c342km glass-ng3xce glass-1r7ld26 glass-k4zqy5 glass-jbqb8w glass-1iuyybk glass-19aaqeu glass-7gh5u8 glass-1ypdohk glass-2lah0s glass-1717udv",
                children: WE($t, {
                  "aria-hidden": !0,
                  name: "arrow-left",
                  size: 12
                })
              }), WE($t, {
                "aria-hidden": !0,
                name: "package",
                size: 12
              }), WE("span", {
                className: "glass-1yl5bsf glass-1wd3ewq glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
                children: rt.activeSubmodulePath
              }), WE("span", {
                className: "glass-3nfvp2 glass-6s0dn4 glass-1k6wstc glass-1d3mw78 glass-exx8yu glass-17v7654 glass-18d9i69 glass-1lfpczk glass-1i4c3av glass-19aaqeu glass-i07v4r glass-uxw1ft glass-2lah0s",
                children: "Submodule"
              })]
            }), or ? WE(e6, {
              label: "Loading changes"
            }) : rt.submoduleIsLoading ? WE(e6, {}) : rt.submoduleError ? WE(yp, {
              body: rt.submoduleError
            }) : jt === "lastTurn" && en.hasError ? WE(yp, {
              body: "Couldn't load last turn changes."
            }) : yv ? Af ? WE(yp, {
              body: Af
            }) : Rg ? WE(hgT, {
              onInitCompleted: C_,
              onInitStarted: xf,
              service: T
            }) : WE(yp, {
              body: $v === "notGitRepository" ? "Failed to load changes" : qy ?? "Failed to load changes"
            }) : ct ? WE(e6, {}) : $s.fileCount === 0 ? WE(RL_, {
              activeScopeEmptyLabel: Go,
              contextBranch: Pn ?? "",
              contextBranchPrState: mi ? Bn : void 0,
              onSelectPullRequest: o,
              onSelectScope: lb,
              pullRequestEntries: s.pullRequestStates,
              repoUrl: Ei,
              scopeSuggestions: rt.activeSubmodulePath ? iUs : ha
            }) : Si ? WE(sgT, {
              onLoad: Bs
            }) : Yo.length === 0 ? WE(N8s, {
              hiddenCount: io.hiddenCount,
              onReset: io.resetFilters
            }) : WE("div", {
              className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-2lwn1j glass-euugli glass-b3r6kr glass-h8yej3",
              children: WE(EO_, {
                allChangesStatsByPath: $s.allChangesStatsByPath,
                comparisonMode: $s.comparisonMode,
                diffSearchMatchSummaryByPath: Ki.matchSummaryByPath,
                filePaths: Yo,
                fileScopeMap: tn ? void 0 : $s.scopeMap,
                findCommandBridgeEnabled: f,
                hideStageControls: tn,
                indeterminateFilePaths: fr,
                isActive: f,
                onCopyPath: s1,
                onDiscard: ga,
                onEnterSubmodule: rt.activeSubmodulePath ? void 0 : Hh,
                onFileSelectedChange: Ag,
                onMouseMove: fm,
                onToggleAllFilesOpen: Ld,
                providedFileChangesByPath: $s.providedFileChangesByPath,
                rowHeightFactsSeedByPath: rt.rowHeightFactsSeedByPath,
                scope: $s.scope,
                selectedFilePaths: yl,
                shouldApplyKeyboardNavMinHeight: Et,
                subPath: rt.activeSubmodulePath ?? void 0,
                submoduleCommitRanges: rt.submoduleCommitRanges
              })
            })]
          })
        })
      }), WE(UL_, {})]
    })
  });
}