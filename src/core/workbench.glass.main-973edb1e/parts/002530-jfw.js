function jfw(t) {
  const e = as(),
    {
      showHover: n,
      hideHover: i
    } = OF(800),
    r = vt(() => t.composerId),
    s = vt(() => {
      const $n = r();
      if ($n) return e.composerDataService.resolveComposerIdToSelected($n);
    }),
    [o, a] = Yt(void 0);
  jn(() => {
    const $n = s();
    if (!$n) {
      a(void 0);
      return;
    }
    let Nn = !1;
    e.composerDataService.getComposerHandleById($n).then(Gn => {
      Nn || a(Gn);
    }), Zn(() => {
      Nn = !0;
    });
  });
  const l = SIl(() => o()),
    {
      hasStagedChanges: c,
      isLoading: u
    } = dhv(e.gitContextService),
    {
      canCreatePullRequest: d,
      isLoading: h
    } = zmw(e.gitContextService),
    p = () => t.fromBugbot === !0 ? i_.DiffWithMain : t.fromBackgroundAgent ? i_.All : t.initialMode,
    [f, g] = Yt(p()),
    [_] = UVe(e.diffChangeSourceRegistry.descriptorsObservable);
  tu(() => {
    const $n = e.diffChangeSourceRegistry.onDidChange(() => {
      !me() && t.fromBugbot !== !0 && !t.fromBackgroundAgent && f() !== i_.DiffWithMain && it();
    });
    Zn(() => $n.dispose());
  });
  const [b, y] = Yt(void 0),
    S = new S6e({
      forceIntegerValues: !0,
      smoothScrollDuration: 0,
      scheduleAtNextAnimationFrame: $n => sT(Qr(document), $n)
    });
  let k;
  const w = () => {
      k && clearTimeout(k), k = setTimeout(() => {
        I?.dismissHovers();
      }, 50);
    },
    T = $n => {
      const Gn = $n.detail?.scrollDelta;
      if (typeof Gn == "number" && Gn !== 0) {
        const Ei = S.getCurrentScrollPosition();
        S.setScrollPositionNow({
          scrollTop: Ei.scrollTop + Gn
        });
      }
    };
  Zn(() => {
    S.dispose(), k && clearTimeout(k);
  }), jn(() => {
    const $n = b();
    $n && ($n.addEventListener("diff-editor-scroll-compensate", T), Zn(() => {
      $n.removeEventListener("diff-editor-scroll-compensate", T);
    }));
  });
  let I;
  const [A, P] = Yt(!1);
  let M;
  const N = new Set(),
    O = new Map(),
    [U, j] = Yt(new Set());
  let $;
  const H = $n => ZFe(e.workspaceContextService, $n),
    W = () => {
      const Nn = oe().getSnapshot(),
        Gn = new Set();
      for (const Ei of Nn?.bugs ?? []) {
        const Pn = Ei.locations?.[0];
        if (!Pn) continue;
        const An = H(Pn.file);
        if (!An) {
          const zn = !e.cursorAuthenticationService.reactivePrivacyMode();
          e.analyticsService.trackEvent("bug_bot.url_resolution_failed", {
            cause: "normalize",
            ...(typeof Ei.id == "string" && Ei.id.length > 0 ? {
              bugId: Ei.id
            } : {}),
            ...(zn ? {
              file: typeof Pn.file == "string" ? Pn.file : void 0,
              description: typeof Ei.description == "string" ? Ei.description : void 0,
              locations: (Ei.locations ?? []).map(kn => ({
                file: typeof kn.file == "string" ? kn.file : void 0,
                startLine: typeof kn.startLine == "number" ? kn.startLine : void 0,
                endLine: typeof kn.endLine == "number" ? kn.endLine : void 0
              }))
            } : {})
          });
        }
        An && Gn.add(An);
      }
      return Gn;
    },
    z = $n => $n ? NTt(e.workspaceContextService, $n) : void 0,
    K = $n => {
      if ($n) {
        try {
          const Nn = st.parse($n),
            Gn = NTt(e.workspaceContextService, Nn);
          if (Gn) return Gn;
        } catch {}
        return ZFe(e.workspaceContextService, $n.replace(/^file:\/\//, ""));
      }
    };
  tu(() => {
    if (t.fromBugbot === !0 && l()) {
      const Gn = W();
      j(Gn);
    }
    const $n = Gn => {
      const Ei = Gn.detail?.file,
        Pn = Gn.detail?.startLine,
        An = Gn.detail?.endLine,
        zn = K(Ei);
      let kn = typeof An == "number" ? An : Pn;
      zn && (A() && rt().length > 0 && G(zn, kn) || (M = {
        file: zn,
        lineNumber: kn
      }, it()));
    };
    window.addEventListener("review-changes-scroll-to-file", $n), Zn(() => {
      window.removeEventListener("review-changes-scroll-to-file", $n);
    });
    const Nn = Gn => {
      const Ei = Gn.detail?.file,
        Pn = Gn.detail?.startLine,
        An = Gn.detail?.endLine;
      let zn = K(Ei),
        kn = typeof An == "number" ? An : Pn;
      if (!zn) {
        const Xt = oe().getSnapshot(),
          vn = fMg(Xt?.bugs ?? []);
        vn && (zn = ZFe(e.workspaceContextService, vn.file), kn = vn.line);
      }
      if (!zn) return;
      if (f() !== i_.DiffWithMain) {
        M = {
          file: zn,
          lineNumber: kn
        }, g(i_.DiffWithMain);
        return;
      }
      const Di = te();
      if (Di.length > 0) {
        const on = Di.findIndex(Xt => {
          const vn = Xt.locations?.[0],
            Hn = typeof vn?.file == "string" ? vn.file : void 0;
          if (!Hn) return !1;
          const Rn = Hn === zn || Hn.endsWith(zn) || zn.endsWith(Hn);
          if (!Rn) return !1;
          const Bn = typeof vn?.startLine == "number" ? vn.startLine : void 0;
          return typeof kn != "number" || typeof Bn != "number" ? Rn : Math.abs(Bn - kn) <= 1;
        });
        on >= 0 && se(on);
      }
      A() && rt().length > 0 && G(zn, kn) || (M = {
        file: zn,
        lineNumber: kn
      }, it());
    };
    window.addEventListener("bugbot-scroll-to-file", Nn), Zn(() => {
      window.removeEventListener("bugbot-scroll-to-file", Nn);
    });
  });
  const G = ($n, Nn) => {
    if (!I || !$n) return !1;
    const Gn = rt().find(kn => {
      const Di = z(kn.modifiedUri);
      return $n === Di;
    });
    if (Gn) {
      const kn = Gn.modifiedUri?.toString(),
        Di = kn || Gn.originalUri?.toString();
      if (kn && I?.expandResourceByUri(kn), Di) {
        const on = typeof Nn == "number" ? Math.max(1, Nn) : void 0;
        return N.has(Di) ? (setTimeout(() => {
          requestAnimationFrame(() => {
            I?.scrollToResource({
              modifiedUri: Di,
              lineNumber: on
            });
          });
        }, 100), !0) : (O.clear(), O.set(Di, {
          line: on
        }), !0);
      }
    }
    const Ei = !e.cursorAuthenticationService.reactivePrivacyMode(),
      Pn = te()[re()],
      An = f(),
      zn = An === i_.DiffWithMain ? "diff_with_main" : An === i_.Pending ? "pending" : "all";
    return e.analyticsService.trackEvent("bug_bot.url_resolution_failed", {
      cause: "scroll_map",
      mode: zn,
      ...(Pn?.id && {
        bugId: Pn.id
      }),
      ...(Ei && {
        file: $n,
        description: Pn?.description,
        locations: Pn?.locations?.map(kn => ({
          file: kn.file,
          startLine: kn.startLine,
          endLine: kn.endLine
        }))
      })
    }), !1;
  };
  jn(() => {
    if (!l() || f() !== i_.DiffWithMain) return;
    const $n = oe();
    let Nn;
    $ === void 0 && ($ = $n.getSnapshot()?.runId);
    const Gn = $n.onDidChange(Ei => {
      const Pn = Ei?.runId,
        An = Pn !== $;
      An && ($ = Pn, j(() => new Set()));
      const zn = W(),
        kn = U();
      let on = zn.size === kn.size;
      if (on) {
        for (const vn of zn) if (!kn.has(vn)) {
          on = !1;
          break;
        }
      }
      on || j(zn);
      const Xt = JSON.stringify(Array.from(zn).sort());
      if (An) {
        Nn = Xt, it();
        return;
      }
      Xt !== Nn && (Nn = Xt, it());
    });
    Zn(() => {
      Gn.dispose();
    });
  }), jn(() => {
    const $n = rt(),
      Nn = A();
    if (!M || !Nn || $n.length === 0) return;
    if ($n.find(Ei => {
      const Pn = z(Ei.modifiedUri),
        An = z(Ei.originalUri),
        zn = M.file;
      return Pn && (Pn.endsWith(zn) || Pn.includes(zn)) || An && (An.endsWith(zn) || An.includes(zn));
    })) {
      const Ei = M.file,
        Pn = M.lineNumber;
      M = void 0, requestAnimationFrame(() => {
        G(Ei, Pn);
      });
    }
  });
  let Y = !1;
  jn(() => {
    const $n = !!t.scrollToFile,
      Nn = A(),
      Gn = rt().length > 0;
    $n && Nn && Gn && !Y && (Y = !0, requestAnimationFrame(() => {
      const An = t.scrollToFile,
        zn = K(An);
      if (!zn) return;
      const kn = G(zn, t.scrollToLine),
        Di = te();
      if (Di.length > 0) {
        const on = t.scrollToLine,
          Xt = Di.findIndex(vn => {
            const Hn = vn.locations?.[0],
              Rn = typeof Hn?.file == "string" ? Hn.file : void 0;
            if (!Rn) return !1;
            const Bn = Rn === zn || Rn.endsWith(zn) || zn.endsWith(Rn);
            if (!Bn) return !1;
            const Hi = typeof Hn?.startLine == "number" ? Hn.startLine : void 0;
            return typeof on != "number" || typeof Hi != "number" ? Bn : Math.abs(Hi - on) <= 1;
          });
        Xt >= 0 && se(Xt);
      }
      kn || (M = {
        file: zn,
        lineNumber: t.scrollToLine
      });
    }));
  });
  let Q = !1;
  jn(() => {
    const $n = !!t.scrollToReviewFile,
      Nn = A(),
      Gn = rt().length > 0;
    $n && Nn && Gn && !Q && (Q = !0, requestAnimationFrame(() => {
      const An = t.scrollToReviewFile,
        zn = K(An);
      zn && (G(zn, t.scrollToLine) || (M = {
        file: zn,
        lineNumber: t.scrollToLine
      }));
    }));
  }), tu(() => {
    const $n = () => {
      ge();
    };
    window.addEventListener("reviewchanges-switch-to-issues", $n), Zn(() => window.removeEventListener("reviewchanges-switch-to-issues", $n));
  });
  const [X, ee] = Yt(0),
    [te, ie] = Yt([]),
    [re, se] = Yt(0),
    oe = () => e.instantiationService.invokeFunction($n => $n.get(iKe)),
    le = ($n, Nn) => {
      const Gn = e.instantiationService.invokeFunction(Ei => Ei.get(Ni));
      zJ(Gn, $n, Nn);
    };
  tu(() => {
    try {
      const Nn = oe(),
        Gn = Nn.getSnapshot(),
        Ei = Gn?.bugs.length ?? 0;
      ee(Ei), ie(Gn?.bugs ?? []), t.fromBugbot === !0 && !(Gn?.isRunning || Gn?.state === "starting" || Gn?.state === "streaming") && Ei === 0 && (le("ReviewChangesPane.onMount.emptySnapshot", {
        runId: Gn?.runId,
        state: Gn?.state,
        bugCount: Ei,
        hadSnapshot: Gn !== void 0
      }), setTimeout(() => {
        de("onMount.emptySnapshot");
      }, 0));
      const Pn = Nn.onDidChange(An => {
        const zn = An?.bugs ?? [],
          kn = zn.length;
        ee(kn), ie(zn), kn > 0 ? se(Di => Math.min(Math.max(0, Di), kn - 1)) : se(0);
      });
      Zn(() => Pn.dispose());
    } catch {}
    const $n = Nn => {
      const Ei = Nn.detail?.bugId;
      if (Ei === void 0) return;
      const zn = (oe().getSnapshot()?.bugs ?? []).findIndex(kn => kn.id === Ei);
      zn >= 0 && se(zn);
    };
    window.addEventListener("bugbot-select-issue", $n), Zn(() => window.removeEventListener("bugbot-select-issue", $n));
  });
  const ce = () => `${String(X())} Issue${X() !== 1 ? "s" : ""} Found`,
    ae = () => X() > 0,
    de = async $n => {
      for (const Nn of e.editorGroupService.groups) for (const Gn of Nn.editors) if (Gn instanceof ZV && Gn.options?.fromBugbot === !0) return le("ReviewChangesPane.closeTab", {
        reason: $n,
        composerId: Gn.composerId,
        name: Gn.getName(),
        groupId: Nn.id
      }), await e.editorService.closeEditor({
        editor: Gn,
        groupId: Nn.id
      }), !0;
      return le("ReviewChangesPane.closeTab.notFound", {
        reason: $n
      }), !1;
    };
  let ue = !1,
    pe;
  jn(() => {
    const $n = X(),
      Nn = pe;
    if (pe = $n, !ue && Nn !== void 0 && Nn > 0 && $n === 0) {
      if (t.fromBugbot === !0) {
        ue = !0, le("ReviewChangesPane.issueCountDroppedToZero", {
          previousCount: Nn,
          currentCount: $n
        }), setTimeout(async () => {
          await de("issueCountDroppedToZero");
        }, 0);
        return;
      }
      f() === i_.DiffWithMain && (ue = !0, setTimeout(() => {
        const Gn = $e() > 0 ? i_.Pending : i_.All;
        g(Gn);
      }, 0));
    }
  });
  const me = vt(() => t.composerId === void 0),
    fe = vt(() => {
      const $n = o();
      return $n ? ($n.data.subagentComposerIds?.length ?? 0) > 0 : !1;
    });
  jn(() => {
    fe() && f() === i_.All && g(i_.Pending);
  });
  const be = vt(() => s()),
    ge = async () => {
      f() !== i_.DiffWithMain && g(i_.DiffWithMain);
      const $n = W();
      j($n), await it();
      const Gn = oe().getSnapshot(),
        Ei = fMg(Gn?.bugs ?? []);
      if (Ei && typeof Ei.file == "string") {
        const Pn = ZFe(e.workspaceContextService, Ei.file),
          An = new CustomEvent("bugbot-scroll-to-file", {
            detail: {
              file: Pn,
              startLine: Ei.endLine,
              endLine: Ei.endLine
            }
          });
        window.dispatchEvent(An);
      }
    },
    [_e, Ee] = Yt(0);
  let ye;
  const [Te, Ce] = Yt(!1),
    De = async () => {
      if (Te()) return;
      const $n = be();
      if (!$n) {
        e.notificationService.warn("Cannot create PR: No active composer found");
        return;
      }
      e.analyticsService.trackEvent("diff_review.open_pr_clicked"), Ce(!0);
      try {
        await e.composerService.submitAgentCreatePullRequest($n);
      } catch (Nn) {
        const Gn = Nn instanceof Error ? Nn.message : String(Nn);
        e.notificationService.error(`Failed to create PR: ${Gn}`);
      } finally {
        Ce(!1);
      }
    };
  let Re;
  const Me = new Map(),
    Fe = xC(e.inlineDiffService.inlineDiffs);
  jn($n => {
    if (me()) return [];
    const Nn = new Set(($n || []).map(An => An.id)),
      Gn = Fe(),
      Ei = be(),
      Pn = ws(() => Gn.filter(An => An.composerMetadata?.composerId === Ei));
    for (const An of Pn) An.uri && !Nn.has(An.id) && I?.expandResourceByUri(An.uri.toString());
    return t.fromBugbot === !0 || t.fromBackgroundAgent || f() === i_.DiffWithMain || Nn.size === 0 && Pn.length > 0 && f() !== i_.Pending && g(i_.Pending), Pn;
  });
  let we = !1;
  jn(() => {
    if (me() || we) return;
    const $n = lt(),
      Nn = Fe();
    $n && (we = !0, it());
  });
  const [$e, Le] = Yt(0),
    [qe, Ue] = Yt(!1),
    [Pe, Oe] = Yt(void 0);
  let Je;
  const it = async () => {
      Je && Je.abort();
      const $n = new AbortController();
      if (Je = $n, f() === i_.DiffWithMain && rt().length === 0 && Ue(!0), me()) {
        try {
          const Gn = t.gitMode === "diffWithMain" ? await e.gitContextService.getDefaultBranch() : void 0,
            Ei = await e.reviewChangesService.getMultiDiffItemsForGit({
              mode: t.gitMode ?? "unstaged",
              signal: $n.signal,
              baseRef: Gn
            });
          $n.signal.aborted || (ht.updateResources(Ei.items), Le(0));
        } catch (Gn) {
          if (Gn instanceof Error && Gn.name === "AbortError") return;
          throw Gn;
        } finally {
          $n.signal.aborted || Ue(!1);
        }
        return;
      }
      const Nn = (() => {
        if (f() === i_.DiffWithMain && l()) return Array.from(U());
      })();
      try {
        const Gn = be();
        if (!Gn) return;
        const Ei = e.reviewChangesService.getPendingCount(Gn),
          {
            resources: Pn,
            contentsOmitted: An
          } = await e.reviewChangesService.getResources({
            composerId: Gn,
            mode: f(),
            ...(Nn ? {
              filterRelativePaths: Nn
            } : {}),
            ...(t.fromBackgroundAgent?.bcId ? {
              bcId: t.fromBackgroundAgent.bcId
            } : {}),
            signal: $n.signal
          });
        if (!$n.signal.aborted) {
          Oe(An === !0 ? lAs : void 0);
          let zn = Pn;
          if (f() === i_.DiffWithMain && (zn = await mfw(Pn, Array.from(U()), e.workspaceContextService, e.fileService, e.instantiationService, e.composerTextModelService), $n.signal.aborted)) return;
          ht.updateResources(zn), Le(Ei);
        }
      } catch (Gn) {
        if (Gn instanceof Error && Gn.name === "AbortError") return;
        throw Gn;
      } finally {
        $n.signal.aborted || Ue(!1);
      }
    },
    [rt, Ke] = Yt([]);
  ofw({
    vs: e,
    bugsList: te,
    resources: rt,
    isBugbotEnabled: l
  });
  const nt = vt(() => {
      const $n = o()?.data,
        Nn = $n?.totalLinesAdded ?? 0,
        Gn = $n?.totalLinesRemoved ?? 0;
      return Nn + Gn > 0 || rt().length > 0 ? !0 : $e() > 0;
    }),
    ze = vt(() => !nt() || u() || h() ? !1 : c() && d());
  let ct,
    ht = new dFi(e.instantiationService, e.composerTextModelService);
  const xe = () => {
    ct && ct.dispose(), ht.dispose();
    const $n = be();
    $n && e.reviewChangesService.disposeModels($n), ht = new dFi(e.instantiationService, e.composerTextModelService), ct = new Pt(), ht.resourcesObservable.recomputeInitiallyAndOnChange(ct, Nn => {
      Ke(Nn || []);
    });
  };
  tu(() => {
    xe();
  }), jn($n => {
    const Nn = f(),
      Gn = JSON.stringify({
        currMode: Nn
      });
    return Gn !== $n && (Ue(!0), xe(), it()), Gn;
  }), Zn(() => {
    Ft.dispose(), Je && (Je.abort(), Je = void 0);
    const $n = be();
    $n && e.reviewChangesService.disposeModels($n), ht.dispose(), ct && (ct.dispose(), ct = void 0);
  });
  const lt = vt(() => {
      if (me() || t.fromBugbot === !0 || t.fromBackgroundAgent) return !0;
      const $n = be();
      return $n ? e.composerDataService.getHandleIfLoadedReactive($n)?.data.hasLoaded === !0 : !0;
    }),
    [He, Ne] = Yt(!1),
    tt = vt(() => o()?.data.status === "generating"),
    [ot, gt] = Yt(!1);
  jn(() => {
    const Nn = o()?.data.isApplyingWorktree === !0;
    let Gn;
    Nn ? Gn = window.setTimeout(() => gt(!0), 1e3) : gt(!1), Zn(() => {
      Gn !== void 0 && window.clearTimeout(Gn);
    });
  });
  const pt = vt(() => o()?.data.isApplyingWorktree === !0),
    mt = vt(() => o()?.data.isUndoingWorktree === !0),
    bt = vt(() => !me() && t.fromBugbot !== !0 && !t.fromBackgroundAgent && $e() > 0),
    It = vt(() => !bt() && !ae()),
    Et = vt(() => He() ? 520 : 580),
    Tt = vt(() => It()),
    Gt = vt(() => _e() < Et() && !Tt()),
    jt = vt(() => !t.fromBackgroundAgent && l()),
    Ft = Ufw({
      composerEventService: e.composerEventService,
      getCurrentMode: () => f(),
      setMode: g
    });
  jn(() => {
    if (me() || t.fromBugbot === !0) {
      Ft.updateActiveComposer(void 0);
      return;
    }
    Ft.updateActiveComposer(be());
  });
  const Wt = vt(() => {
      if (me()) return !1;
      const $n = o();
      if (!$n) return !1;
      const Nn = e.composerDataService.getComposerData($n);
      return !!(Nn?.applied && Nn?.appliedDiffs && Nn.appliedDiffs.length > 0);
    }),
    nn = vt(() => Wt() ? "Undo all applied changes. This agent will go back to the worktree." : "Undo all applied changes"),
    tn = vt(() => {
      if (me()) return !1;
      const $n = o();
      if (!$n) return !1;
      const Nn = e.composerDataService.getComposerData($n),
        Gn = !!Nn?.gitWorktree?.worktreePath,
        Ei = Nn?.totalLinesAdded ?? 0,
        Pn = Nn?.totalLinesRemoved ?? 0;
      return Gn && Ei + Pn > 0;
    }),
    gn = vt(() => He() && Wt()),
    Tn = vt(() => !He() && ($e() > 0 || Wt())),
    In = vt(() => Wt() ? "Undo all applied changes across all files" : "Undo all pending changes across all files"),
    en = vt(() => Tn() || gn()),
    wn = RMi(),
    fn = vt(() => ($e() > 0 || tn()) && !He() && !wn()),
    xn = vt(() => en() || fn()),
    di = vt(() => gn() ? nn() : In()),
    Vn = vt(() => gn() ? "Undo Apply" : "Undo All");
  jn(() => {
    if (me()) {
      Ne(!1);
      return;
    }
    if (t.fromBugbot === !0 || t.fromBackgroundAgent) {
      Ne(!1);
      return;
    }
    const $n = be();
    if (!$n) {
      Ne(!1);
      return;
    }
    const Gn = e.composerDataService.getHandleIfLoadedReactive($n)?.data;
    Ne(!!Gn?.gitWorktree?.worktreePath);
  }), jn(() => {
    if (me() || t.fromBugbot === !0 || t.fromBackgroundAgent) return;
    const $n = be();
    if (!$n) return;
    const Nn = e.composerDataService.onDidChangeComposerWorktree(({
      composerId: Gn,
      worktreePath: Ei
    }) => {
      if (Gn === $n) {
        const Pn = !!Ei,
          An = He();
        Ne(Pn), An !== Pn && (xe(), it());
      }
    });
    Zn(() => {
      Nn.dispose();
    });
  }), jn(() => {
    if (me() || t.fromBugbot === !0 || t.fromBackgroundAgent) return;
    const $n = be();
    if (!$n) return;
    const Nn = _().filter(Ei => Ei.metadata?.composerId === $n);
    f() === i_.Pending && Nn.length === 0 && !fe() && g(i_.All);
  });
  const Ti = async () => {
      if (e.analyticsService.trackEvent("agent_layout.undo_all_clicked"), !me()) try {
        const $n = o();
        if (!$n) return;
        const Nn = e.composerDataService.getComposerData($n);
        if (Nn?.applied && Nn?.appliedDiffs && Nn.appliedDiffs.length > 0) {
          await e.composerService.undoAllAppliedChanges($n.composerId);
          return;
        }
        const Gn = rt() || [];
        for (const Ei of Gn) {
          const Pn = Ei.goToFileUri || Ei.modifiedUri || Ei.originalUri;
          if (!Pn) continue;
          const An = e.diffChangeSourceRegistry.getDescriptorsForUri(Pn);
          for (const zn of An) await e.diffChangeSourceRegistry.reject(zn.id, {
            close: !0
          });
          try {
            await e.textFileService.save(Pn, {
              skipSaveParticipants: !0
            });
          } catch (zn) {
            console.error("[MultiDiffTabContent] Undo save failed:", zn);
          }
        }
      } catch ($n) {
        console.error("[MultiDiffTabContent] Undo all failed:", $n);
      }
    },
    hi = async () => {
      if (e.analyticsService.trackEvent("agent_layout.keep_all_clicked"), !me()) try {
        const $n = rt() || [];
        for (const Nn of $n) {
          const Gn = Nn.goToFileUri || Nn.modifiedUri || Nn.originalUri;
          if (!Gn) continue;
          const Ei = e.diffChangeSourceRegistry.getDescriptorsForUri(Gn);
          for (const Pn of Ei) await e.diffChangeSourceRegistry.accept(Pn.id);
          try {
            await e.textFileService.save(Gn);
          } catch (Pn) {
            console.error("[MultiDiffTabContent] Keep all failed:", Pn);
          }
        }
        await iat(e), fe() || g(i_.All);
      } catch ($n) {
        console.error("[MultiDiffTabContent] Keep all failed:", $n);
      }
    },
    Ai = async $n => {
      $n !== f() && g($n);
    },
    [Ci] = UVe(e.reviewChangesService.effectiveDiffViewMode),
    un = $n => {
      $n.preventDefault(), $n.stopPropagation(), i();
      const Nn = new rl("unified-diff-mode", "Unified View", void 0, !0, () => {
        e.reviewChangesService.setDiffViewMode(qse.Unified);
      });
      Nn.checked = Ci() === qse.Unified;
      const Gn = new rl("split-diff-mode", "Split View", void 0, !0, () => {
        e.reviewChangesService.setDiffViewMode(qse.Split);
      });
      Gn.checked = Ci() === qse.Split;
      const Ei = new rl("expand-all", "Expand All", void 0, !0, () => {
          I && I.expandAll();
        }),
        Pn = new rl("collapse-all", "Collapse All", void 0, !0, () => {
          I && I.collapseAll();
        }),
        An = [Nn, Gn, new Qh(), Ei, Pn];
      e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: $n.clientX,
          y: $n.clientY
        }),
        getActions: () => An
      });
    },
    Ln = $n => {
      const Nn = te();
      if (Nn.length === 0) return;
      const Gn = re(),
        Ei = $n === "prev" ? (Gn - 1 + Nn.length) % Nn.length : (Gn + 1) % Nn.length;
      se(Ei);
      const An = Nn[Ei].locations?.[0],
        zn = typeof An?.file == "string" ? An.file : void 0;
      if (zn && !G(zn, An?.endLine)) {
        const kn = new CustomEvent("bugbot-scroll-to-file", {
          detail: {
            file: zn,
            startLine: An?.endLine,
            endLine: An?.endLine
          }
        });
        window.dispatchEvent(kn);
      }
    },
    Jn = async () => {
      ghv(e);
      const Nn = oe().getSnapshot();
      Nn?.bugs && Nn.bugs.length > 0 && (await e.composerService.handleBugBotFixAll(Nn.bugs));
    },
    Pi = () => `${t.composerId}-${f()}-${Ci()}`,
    Mi = () => me() ? qe() : !lt() || qe();
  return tu(() => {
    if (ye) {
      const $n = new ResizeObserver(Nn => {
        for (const Gn of Nn) Ee(Gn.contentRect.width);
      });
      $n.observe(ye), Zn(() => {
        $n.disconnect();
      });
    }
  }), (() => {
    var $n = Wpv(),
      Nn = $n.firstChild,
      Gn = Nn.firstChild,
      Ei = Gn.nextSibling,
      Pn = Ei.firstChild,
      An = Pn.nextSibling,
      zn = An.firstChild,
      kn = zn.firstChild,
      Di = Nn.nextSibling,
      on = ye;
    return typeof on == "function" ? td(on, $n) : ye = $n, je($n, Ie(Ipv, {
      containerRef: () => ye,
      mountedEditors: Me,
      multiDiffRef: I,
      onWidgetCreated: Xt => {
        Re = Xt;
      }
    }), Nn), je(Gn, Ie(Bt, {
      get when() {
        return Kr(() => t.fromBugbot !== !0)() && !fe();
      },
      get children() {
        var Xt = Mpv();
        return Xt.addEventListener("mouseleave", () => i()), Xt.addEventListener("mouseenter", vn => {
          const Hn = vn.currentTarget.getBoundingClientRect();
          n({
            target: {
              targetElements: [vn.currentTarget],
              y: Hn.bottom + 2
            },
            content: me() ? t.gitModeLabel || "Git changes" : "All changes from this Agent chat",
            appearance: {
              compact: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: $u.BELOW
            }
          });
        }), Xt.addEventListener("click", () => Ai(i_.All)), je(Xt, (() => {
          var vn = Kr(() => !!(me() && t.gitModeLabel));
          return () => vn() ? t.gitModeLabel : Gt() ? "All" : "All Changes";
        })()), Wn(vn => {
          var Hn = f() === i_.All,
            Rn = f() !== i_.All,
            Bn = !!It();
          return Hn !== vn.e && Xt.classList.toggle("active", vn.e = Hn), Rn !== vn.t && Xt.classList.toggle("inactive", vn.t = Rn), Bn !== vn.a && Xt.classList.toggle("single-tab", vn.a = Bn), vn;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Xt;
      }
    }), null), je(Gn, Ie(Bt, {
      get when() {
        return bt();
      },
      get children() {
        var Xt = Opv();
        return Xt.addEventListener("mouseleave", () => i()), Xt.addEventListener("mouseenter", vn => {
          const Hn = vn.currentTarget.getBoundingClientRect();
          n({
            target: {
              targetElements: [vn.currentTarget],
              y: Hn.bottom + 2
            },
            content: wn() ? "Latest changes from this Agent chat" : "Changes waiting to be confirmed",
            appearance: {
              compact: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: $u.BELOW
            }
          });
        }), Xt.addEventListener("click", () => Ai(i_.Pending)), je(Xt, Ie(Bt, {
          get when() {
            return wn();
          },
          get children() {
            return Dpv();
          }
        }), null), je(Xt, Ie(Bt, {
          get when() {
            return !wn();
          },
          get children() {
            return [(() => {
              var vn = Npv();
              return je(vn, () => String($e())), vn;
            })(), (() => {
              var vn = Lpv();
              return je(vn, (() => {
                var Hn = Kr(() => !!Gt());
                return () => Hn() ? "Pending" : `Pending Change${$e() > 1 ? "s" : ""}`;
              })()), vn;
            })()];
          }
        }), null), Wn(vn => {
          var Hn = f() === i_.Pending,
            Rn = f() !== i_.Pending;
          return Hn !== vn.e && Xt.classList.toggle("active", vn.e = Hn), Rn !== vn.t && Xt.classList.toggle("inactive", vn.t = Rn), vn;
        }, {
          e: void 0,
          t: void 0
        }), Xt;
      }
    }), null), je(Gn, Ie(Bt, {
      get when() {
        return ae();
      },
      get children() {
        var Xt = Bpv(),
          vn = Xt.firstChild;
        return je(vn, ce), je(Xt, Ie(Bt, {
          get when() {
            return X() > 0;
          },
          get children() {
            return Fpv();
          }
        }), null), Wn(Hn => {
          var Rn = f() === i_.DiffWithMain,
            Bn = f() !== i_.DiffWithMain,
            Hi = t.fromBugbot === !0;
          return Rn !== Hn.e && Xt.classList.toggle("active", Hn.e = Rn), Bn !== Hn.t && Xt.classList.toggle("inactive", Hn.t = Bn), Hi !== Hn.a && Xt.classList.toggle("single-tab", Hn.a = Hi), Hn;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Xt;
      }
    }), null), je(Ei, Ie(Bt, {
      get when() {
        return Kr(() => f() === i_.DiffWithMain)() && X() > 0;
      },
      get children() {
        var Xt = Upv(),
          vn = Xt.firstChild,
          Hn = vn.firstChild;
        return je(vn, Ie(Z_, {
          get codicon() {
            return yt.chevronUp;
          },
          size: 16,
          iconClass: "review-issues-stepper-icon",
          onClick: Rn => {
            Rn.stopPropagation(), Ln("prev");
          }
        }), Hn), je(Hn, () => `Issue ${Math.min(re() + 1, Math.max(1, te().length))}/${te().length}`), je(vn, Ie(Z_, {
          get codicon() {
            return yt.chevronDown;
          },
          size: 16,
          iconClass: "review-issues-stepper-icon",
          onClick: Rn => {
            Rn.stopPropagation(), Ln("next");
          }
        }), null), Xt;
      }
    }), Pn), je(Pn, Ie(Bt, {
      get when() {
        return Kr(() => !!(He() && !Wt()))() && !tt();
      },
      get children() {
        return Ie(dl, {
          variant: "primary",
          onClick: async () => {
            const Xt = be();
            if (Xt) try {
              await e.composerService.applyWorktreeToCurrentBranch(Xt);
              const vn = e.composerDataService.getComposerDataIfLoaded(Xt);
              vn?.applied === !0 && !vn?.gitWorktree?.worktreePath && g(i_.All);
            } catch (vn) {
              console.error("[ReviewChangesPane] Failed to apply worktree:", vn);
            }
          },
          hintText: "Apply changes to the main working directory",
          get showLoadingSpinner() {
            return ot();
          },
          get disabled() {
            return mt();
          },
          children: "Apply"
        });
      }
    }), null), je(Pn, Ie(Bt, {
      get when() {
        return xn();
      },
      get children() {
        var Xt = jpv();
        return je(Xt, Ie(Bt, {
          get when() {
            return en();
          },
          get children() {
            return Ie(dl, {
              variant: "text",
              get hintText() {
                return di();
              },
              onClick: Ti,
              get disabled() {
                return pt();
              },
              get children() {
                return Vn();
              }
            });
          }
        }), null), je(Xt, Ie(Bt, {
          get when() {
            return fn();
          },
          get children() {
            return Ie(dl, {
              variant: "text",
              hintText: "Keep all pending changes and save files",
              onClick: hi,
              get disabled() {
                return mt();
              },
              children: "Keep All"
            });
          }
        }), null), Xt;
      }
    }), null), je(Pn, Ie(Bt, {
      get when() {
        return Kr(() => !me())() && jt();
      },
      get children() {
        var Xt = $pv();
        return je(Xt, Ie(efw, {
          entrypoint: "review_changes"
        })), Xt;
      }
    }), null), je(Pn, Ie(Bt, {
      get when() {
        return Kr(() => f() === i_.DiffWithMain)() && X() > 0;
      },
      get children() {
        return Ie(dl, {
          variant: "primary",
          onClick: Jn,
          children: "Fix All"
        });
      }
    }), null), je(Ei, Ie(Cfw, {
      get hasWorktree() {
        return He();
      },
      get mode() {
        return f();
      },
      get fromBackgroundAgent() {
        return t.fromBackgroundAgent;
      },
      get canCreatePullRequest() {
        return d();
      },
      get isGitOnlyMode() {
        return me();
      },
      get shouldShowCommitPrButton() {
        return ze();
      },
      get resources() {
        return rt();
      },
      handleCreatePr: De
    }), An), zn.addEventListener("mouseleave", () => i()), zn.addEventListener("mouseenter", Xt => {
      n({
        target: Xt.currentTarget,
        content: "More options",
        appearance: {
          compact: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: $u.BELOW
        }
      });
    }), zn.addEventListener("click", un), Di.addEventListener("mousedown", Xt => {
      const vn = b();
      if (rt().length === 0) {
        const Hn = vn ?? Xt.currentTarget;
        Hn.tabIndex < 0 && (Hn.tabIndex = 0), Xt.preventDefault(), Hn.focus();
      }
    }), je(Di, Ie(Bt, {
      get when() {
        return Mi();
      },
      get children() {
        var Xt = Hpv();
        return je(Xt, Ie(MDe, {
          size: 20
        })), Xt;
      }
    }), null), je(Di, Ie(Bt, {
      get when() {
        return !Mi();
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return Pi();
          },
          keyed: !0,
          get children() {
            return Ie(gI, {
              disableAutoSizing: !0,
              scrollingDirection: "vertical",
              scrollable: S,
              style: {
                height: "100%",
                "overflow-x": "clip"
              },
              nonReactiveElementOptions: {
                useShadows: !1,
                mouseWheelSmoothScroll: !1
              },
              childStyle: {
                padding: "0px 8px",
                overflowX: "clip"
              },
              get innerContainerStyle() {
                return rt().length === 0 ? {
                  height: "100%",
                  display: "flex",
                  "align-items": "center",
                  "justify-content": "center"
                } : void 0;
              },
              get innerContainerClass() {
                return rt().length === 0 ? "app-layout-multi-diff-root external-scroll review-changes-empty-scroll-root" : "app-layout-multi-diff-root external-scroll";
              },
              setInnerContainerRef: y,
              onScroll: w,
              get children() {
                return Ie(pAs, {
                  getShowKeep: () => f() === i_.Pending && !wn(),
                  getShowUndo: () => f() === i_.Pending,
                  get emptyMessage() {
                    return Pe() ?? (f() === i_.Pending ? "No pending changes to review" : "No changes to review");
                  },
                  listType: "flat",
                  get resources() {
                    return rt();
                  },
                  get diffViewMode() {
                    return Ci();
                  },
                  get isLoading() {
                    return Mi();
                  },
                  scrollable: S,
                  containerRef: b,
                  ref: Xt => {
                    I = Xt, P(!!Xt);
                    try {
                      Re && Re.setMultiDiffRef(Xt);
                    } catch {}
                  },
                  get readonly() {
                    return f() === i_.All;
                  },
                  onReadonlyClick: (Xt, vn, Hn) => {
                    const Rn = Xt.goToFileUri || Xt.modifiedUri || Xt.originalUri;
                    Rn && e.editorService.openEditor({
                      resource: Rn,
                      options: {
                        pinned: !0,
                        selection: {
                          startLineNumber: vn,
                          startColumn: Hn || 1
                        }
                      }
                    });
                  },
                  onDiffEditorMount: (Xt, vn, Hn) => {
                    const Rn = Xt.modifiedUri?.toString() || Xt.originalUri?.toString();
                    if (Rn && (N.add(Rn), Me.set(Rn, {
                      resource: Xt,
                      editor: vn,
                      widget: Hn
                    }), O.has(Rn))) {
                      const Hi = O.get(Rn)?.line;
                      setTimeout(() => {
                        requestAnimationFrame(() => {
                          I?.scrollToResource({
                            modifiedUri: Rn,
                            lineNumber: Hi
                          });
                        });
                      }, 100), O.delete(Rn);
                    }
                  },
                  onDiffEditorUnmount: Xt => {
                    const vn = Xt.modifiedUri?.toString() || Xt.originalUri?.toString();
                    vn && (N.delete(vn), Me.delete(vn));
                  }
                });
              }
            });
          }
        });
      }
    }), null), Wn(Xt => {
      var vn = ni.asClassName(yt.ellipsisTwo),
        Hn = rt().length === 0 ? 0 : -1;
      return vn !== Xt.e && Lr(kn, Xt.e = vn), Hn !== Xt.t && So(Di, "tabindex", Xt.t = Hn), Xt;
    }, {
      e: void 0,
      t: void 0
    }), $n;
  })();
}