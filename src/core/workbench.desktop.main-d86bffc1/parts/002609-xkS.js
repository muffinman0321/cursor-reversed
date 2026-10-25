function xkS(e) {
  const t = xr(),
    {
      showHover: n,
      hideHover: i
    } = SB(800),
    r = He(() => e.composerId),
    s = He(() => {
      const ji = r();
      if (ji) return t.composerDataService.resolveComposerIdToSelected(ji);
    }),
    [o, a] = $t(void 0);
  sn(() => {
    const ji = s();
    if (!ji) {
      a(void 0);
      return;
    }
    let hr = !1;
    t.composerDataService.getComposerHandleById(ji).then(Gi => {
      hr || a(Gi);
    }), Rn(() => {
      hr = !0;
    });
  });
  const c = Ffr(() => o()),
    {
      hasStagedChanges: l,
      isLoading: u
    } = rum(t.gitContextService),
    {
      canCreatePullRequest: h,
      isLoading: p
    } = xSS(t.gitContextService),
    g = () => e.fromBugbot === !0 ? Fg.DiffWithMain : e.fromBackgroundAgent ? Fg.All : e.initialMode,
    [f, v] = $t(g()),
    [b] = tIe(t.diffChangeSourceRegistry.descriptorsObservable);
  il(() => {
    const ji = t.diffChangeSourceRegistry.onDidChange(() => {
      !Re() && e.fromBugbot !== !0 && !e.fromBackgroundAgent && f() !== Fg.DiffWithMain && Tt();
    });
    Rn(() => ji.dispose());
  });
  const [y, w] = $t(void 0),
    E = new cve({
      forceIntegerValues: !0,
      smoothScrollDuration: 0,
      scheduleAtNextAnimationFrame: ji => E_(Ii(document), ji)
    });
  let x;
  const A = () => {
      x && clearTimeout(x), x = setTimeout(() => {
        D?.dismissHovers();
      }, 50);
    },
    M = ji => {
      const Gi = ji.detail?.scrollDelta;
      if (typeof Gi == "number" && Gi !== 0) {
        const bs = E.getCurrentScrollPosition();
        E.setScrollPositionNow({
          scrollTop: bs.scrollTop + Gi
        });
      }
    };
  Rn(() => {
    E.dispose(), x && clearTimeout(x);
  }), sn(() => {
    const ji = y();
    ji && (ji.addEventListener("diff-editor-scroll-compensate", M), Rn(() => {
      ji.removeEventListener("diff-editor-scroll-compensate", M);
    }));
  });
  let D;
  const [L, O] = $t(!1);
  let F;
  const H = new Set(),
    B = new Map(),
    [G, j] = $t(new Set());
  let q;
  const z = ji => Rbe(t.workspaceContextService, ji),
    Y = () => {
      const hr = de().getSnapshot(),
        Gi = new Set();
      for (const bs of hr?.bugs ?? []) {
        const qo = bs.locations?.[0];
        if (!qo) continue;
        const Fa = z(qo.file);
        if (!Fa) {
          const ta = !t.cursorAuthenticationService.reactivePrivacyMode();
          t.analyticsService.trackEvent("bug_bot.url_resolution_failed", {
            cause: "normalize",
            ...(typeof bs.id == "string" && bs.id.length > 0 ? {
              bugId: bs.id
            } : {}),
            ...(ta ? {
              file: typeof qo.file == "string" ? qo.file : void 0,
              description: typeof bs.description == "string" ? bs.description : void 0,
              locations: (bs.locations ?? []).map(Ss => ({
                file: typeof Ss.file == "string" ? Ss.file : void 0,
                startLine: typeof Ss.startLine == "number" ? Ss.startLine : void 0,
                endLine: typeof Ss.endLine == "number" ? Ss.endLine : void 0
              }))
            } : {})
          });
        }
        Fa && Gi.add(Fa);
      }
      return Gi;
    },
    Z = ji => ji ? wnt(t.workspaceContextService, ji) : void 0,
    X = ji => {
      if (ji) {
        try {
          const hr = Ae.parse(ji),
            Gi = wnt(t.workspaceContextService, hr);
          if (Gi) return Gi;
        } catch {}
        return Rbe(t.workspaceContextService, ji.replace(/^file:\/\//, ""));
      }
    };
  il(() => {
    if (e.fromBugbot === !0 && c()) {
      const Gi = Y();
      j(Gi);
    }
    const ji = Gi => {
      const bs = Gi.detail?.file,
        qo = Gi.detail?.startLine,
        Fa = Gi.detail?.endLine,
        ta = X(bs);
      let Ss = typeof Fa == "number" ? Fa : qo;
      ta && (L() && Wt().length > 0 && K(ta, Ss) || (F = {
        file: ta,
        lineNumber: Ss
      }, Tt()));
    };
    window.addEventListener("review-changes-scroll-to-file", ji), Rn(() => {
      window.removeEventListener("review-changes-scroll-to-file", ji);
    });
    const hr = Gi => {
      const bs = Gi.detail?.file,
        qo = Gi.detail?.startLine,
        Fa = Gi.detail?.endLine;
      let ta = X(bs),
        Ss = typeof Fa == "number" ? Fa : qo;
      if (!ta) {
        const An = de().getSnapshot(),
          Jn = dYp(An?.bugs ?? []);
        Jn && (ta = Rbe(t.workspaceContextService, Jn.file), Ss = Jn.line);
      }
      if (!ta) return;
      if (f() !== Fg.DiffWithMain) {
        F = {
          file: ta,
          lineNumber: Ss
        }, v(Fg.DiffWithMain);
        return;
      }
      const la = oe();
      if (la.length > 0) {
        const xn = la.findIndex(An => {
          const Jn = An.locations?.[0],
            or = typeof Jn?.file == "string" ? Jn.file : void 0;
          if (!or) return !1;
          const $n = or === ta || or.endsWith(ta) || ta.endsWith(or);
          if (!$n) return !1;
          const vi = typeof Jn?.startLine == "number" ? Jn.startLine : void 0;
          return typeof Ss != "number" || typeof vi != "number" ? $n : Math.abs(vi - Ss) <= 1;
        });
        xn >= 0 && ue(xn);
      }
      L() && Wt().length > 0 && K(ta, Ss) || (F = {
        file: ta,
        lineNumber: Ss
      }, Tt());
    };
    window.addEventListener("bugbot-scroll-to-file", hr), Rn(() => {
      window.removeEventListener("bugbot-scroll-to-file", hr);
    });
  });
  const K = (ji, hr) => {
    if (!D || !ji) return !1;
    const Gi = Wt().find(Ss => {
      const la = Z(Ss.modifiedUri);
      return ji === la;
    });
    if (Gi) {
      const Ss = Gi.modifiedUri?.toString(),
        la = Ss || Gi.originalUri?.toString();
      if (Ss && D?.expandResourceByUri(Ss), la) {
        const xn = typeof hr == "number" ? Math.max(1, hr) : void 0;
        return H.has(la) ? (setTimeout(() => {
          requestAnimationFrame(() => {
            D?.scrollToResource({
              modifiedUri: la,
              lineNumber: xn
            });
          });
        }, 100), !0) : (B.clear(), B.set(la, {
          line: xn
        }), !0);
      }
    }
    const bs = !t.cursorAuthenticationService.reactivePrivacyMode(),
      qo = oe()[le()],
      Fa = f(),
      ta = Fa === Fg.DiffWithMain ? "diff_with_main" : Fa === Fg.Pending ? "pending" : "all";
    return t.analyticsService.trackEvent("bug_bot.url_resolution_failed", {
      cause: "scroll_map",
      mode: ta,
      ...(qo?.id && {
        bugId: qo.id
      }),
      ...(bs && {
        file: ji,
        description: qo?.description,
        locations: qo?.locations?.map(Ss => ({
          file: Ss.file,
          startLine: Ss.startLine,
          endLine: Ss.endLine
        }))
      })
    }), !1;
  };
  sn(() => {
    if (!c() || f() !== Fg.DiffWithMain) return;
    const ji = de();
    let hr;
    q === void 0 && (q = ji.getSnapshot()?.runId);
    const Gi = ji.onDidChange(bs => {
      const qo = bs?.runId,
        Fa = qo !== q;
      Fa && (q = qo, j(() => new Set()));
      const ta = Y(),
        Ss = G();
      let xn = ta.size === Ss.size;
      if (xn) {
        for (const Jn of ta) if (!Ss.has(Jn)) {
          xn = !1;
          break;
        }
      }
      xn || j(ta);
      const An = JSON.stringify(Array.from(ta).sort());
      if (Fa) {
        hr = An, Tt();
        return;
      }
      An !== hr && (hr = An, Tt());
    });
    Rn(() => {
      Gi.dispose();
    });
  }), sn(() => {
    const ji = Wt(),
      hr = L();
    if (!F || !hr || ji.length === 0) return;
    if (ji.find(bs => {
      const qo = Z(bs.modifiedUri),
        Fa = Z(bs.originalUri),
        ta = F.file;
      return qo && (qo.endsWith(ta) || qo.includes(ta)) || Fa && (Fa.endsWith(ta) || Fa.includes(ta));
    })) {
      const bs = F.file,
        qo = F.lineNumber;
      F = void 0, requestAnimationFrame(() => {
        K(bs, qo);
      });
    }
  });
  let Q = !1;
  sn(() => {
    const ji = !!e.scrollToFile,
      hr = L(),
      Gi = Wt().length > 0;
    ji && hr && Gi && !Q && (Q = !0, requestAnimationFrame(() => {
      const Fa = e.scrollToFile,
        ta = X(Fa);
      if (!ta) return;
      const Ss = K(ta, e.scrollToLine),
        la = oe();
      if (la.length > 0) {
        const xn = e.scrollToLine,
          An = la.findIndex(Jn => {
            const or = Jn.locations?.[0],
              $n = typeof or?.file == "string" ? or.file : void 0;
            if (!$n) return !1;
            const vi = $n === ta || $n.endsWith(ta) || ta.endsWith($n);
            if (!vi) return !1;
            const no = typeof or?.startLine == "number" ? or.startLine : void 0;
            return typeof xn != "number" || typeof no != "number" ? vi : Math.abs(no - xn) <= 1;
          });
        An >= 0 && ue(An);
      }
      Ss || (F = {
        file: ta,
        lineNumber: e.scrollToLine
      });
    }));
  });
  let te = !1;
  sn(() => {
    const ji = !!e.scrollToReviewFile,
      hr = L(),
      Gi = Wt().length > 0;
    ji && hr && Gi && !te && (te = !0, requestAnimationFrame(() => {
      const Fa = e.scrollToReviewFile,
        ta = X(Fa);
      ta && (K(ta, e.scrollToLine) || (F = {
        file: ta,
        lineNumber: e.scrollToLine
      }));
    }));
  }), il(() => {
    const ji = () => {
      qe();
    };
    window.addEventListener("reviewchanges-switch-to-issues", ji), Rn(() => window.removeEventListener("reviewchanges-switch-to-issues", ji));
  });
  const [ee, ne] = $t(0),
    [oe, ce] = $t([]),
    [le, ue] = $t(0),
    de = () => t.instantiationService.invokeFunction(ji => ji.get(ESe)),
    pe = (ji, hr) => {
      const Gi = t.instantiationService.invokeFunction(bs => bs.get(Gn));
      vj(Gi, ji, hr);
    };
  il(() => {
    try {
      const hr = de(),
        Gi = hr.getSnapshot(),
        bs = Gi?.bugs.length ?? 0;
      ne(bs), ce(Gi?.bugs ?? []), e.fromBugbot === !0 && !(Gi?.isRunning || Gi?.state === "starting" || Gi?.state === "streaming") && bs === 0 && (pe("ReviewChangesPane.onMount.emptySnapshot", {
        runId: Gi?.runId,
        state: Gi?.state,
        bugCount: bs,
        hadSnapshot: Gi !== void 0
      }), setTimeout(() => {
        Ce("onMount.emptySnapshot");
      }, 0));
      const qo = hr.onDidChange(Fa => {
        const ta = Fa?.bugs ?? [],
          Ss = ta.length;
        ne(Ss), ce(ta), Ss > 0 ? ue(la => Math.min(Math.max(0, la), Ss - 1)) : ue(0);
      });
      Rn(() => qo.dispose());
    } catch {}
    const ji = hr => {
      const bs = hr.detail?.bugId;
      if (bs === void 0) return;
      const ta = (de().getSnapshot()?.bugs ?? []).findIndex(Ss => Ss.id === bs);
      ta >= 0 && ue(ta);
    };
    window.addEventListener("bugbot-select-issue", ji), Rn(() => window.removeEventListener("bugbot-select-issue", ji));
  });
  const fe = () => `${String(ee())} Issue${ee() !== 1 ? "s" : ""} Found`,
    me = () => ee() > 0,
    Ce = async ji => {
      for (const hr of t.editorGroupService.groups) for (const Gi of hr.editors) if (Gi instanceof z4 && Gi.options?.fromBugbot === !0) return pe("ReviewChangesPane.closeTab", {
        reason: ji,
        composerId: Gi.composerId,
        name: Gi.getName(),
        groupId: hr.id
      }), await t.editorService.closeEditor({
        editor: Gi,
        groupId: hr.id
      }), !0;
      return pe("ReviewChangesPane.closeTab.notFound", {
        reason: ji
      }), !1;
    };
  let ye = !1,
    ke;
  sn(() => {
    const ji = ee(),
      hr = ke;
    if (ke = ji, !ye && hr !== void 0 && hr > 0 && ji === 0) {
      if (e.fromBugbot === !0) {
        ye = !0, pe("ReviewChangesPane.issueCountDroppedToZero", {
          previousCount: hr,
          currentCount: ji
        }), setTimeout(async () => {
          await Ce("issueCountDroppedToZero");
        }, 0);
        return;
      }
      f() === Fg.DiffWithMain && (ye = !0, setTimeout(() => {
        const Gi = rt() > 0 ? Fg.Pending : Fg.All;
        v(Gi);
      }, 0));
    }
  });
  const Re = He(() => e.composerId === void 0),
    Ne = He(() => {
      const ji = o();
      return ji ? (ji.data.subagentComposerIds?.length ?? 0) > 0 : !1;
    });
  sn(() => {
    Ne() && f() === Fg.All && v(Fg.Pending);
  });
  const Ke = He(() => s()),
    qe = async () => {
      f() !== Fg.DiffWithMain && v(Fg.DiffWithMain);
      const ji = Y();
      j(ji), await Tt();
      const Gi = de().getSnapshot(),
        bs = dYp(Gi?.bugs ?? []);
      if (bs && typeof bs.file == "string") {
        const qo = Rbe(t.workspaceContextService, bs.file),
          Fa = new CustomEvent("bugbot-scroll-to-file", {
            detail: {
              file: qo,
              startLine: bs.endLine,
              endLine: bs.endLine
            }
          });
        window.dispatchEvent(Fa);
      }
    },
    [je, it] = $t(0);
  let Ge;
  const [Xe, Be] = $t(!1),
    dt = async () => {
      if (Xe()) return;
      const ji = Ke();
      if (!ji) {
        t.notificationService.warn("Cannot create PR: No active composer found");
        return;
      }
      t.analyticsService.trackEvent("diff_review.open_pr_clicked"), Be(!0);
      try {
        await t.composerService.submitAgentCreatePullRequest(ji);
      } catch (hr) {
        const Gi = hr instanceof Error ? hr.message : String(hr);
        t.notificationService.error(`Failed to create PR: ${Gi}`);
      } finally {
        Be(!1);
      }
    };
  let et;
  const Qe = new Map(),
    lt = Bk(t.inlineDiffService.inlineDiffs);
  sn(ji => {
    if (Re()) return [];
    const hr = new Set((ji || []).map(Fa => Fa.id)),
      Gi = lt(),
      bs = Ke(),
      qo = yr(() => Gi.filter(Fa => Fa.composerMetadata?.composerId === bs));
    for (const Fa of qo) Fa.uri && !hr.has(Fa.id) && D?.expandResourceByUri(Fa.uri.toString());
    return e.fromBugbot === !0 || e.fromBackgroundAgent || f() === Fg.DiffWithMain || hr.size === 0 && qo.length > 0 && f() !== Fg.Pending && v(Fg.Pending), qo;
  });
  let xe = !1;
  sn(() => {
    if (Re() || xe) return;
    const ji = St(),
      hr = lt();
    ji && (xe = !0, Tt());
  });
  const [rt, Ue] = $t(0),
    [mt, at] = $t(!1),
    [Je, ht] = $t(void 0);
  let Ot;
  const Tt = async () => {
      Ot && Ot.abort();
      const ji = new AbortController();
      if (Ot = ji, f() === Fg.DiffWithMain && Wt().length === 0 && at(!0), Re()) {
        try {
          const Gi = e.gitMode === "diffWithMain" ? await t.gitContextService.getDefaultBranch() : void 0,
            bs = await t.reviewChangesService.getMultiDiffItemsForGit({
              mode: e.gitMode ?? "unstaged",
              signal: ji.signal,
              baseRef: Gi
            });
          ji.signal.aborted || (st.updateResources(bs.items), Ue(0));
        } catch (Gi) {
          if (Gi instanceof Error && Gi.name === "AbortError") return;
          throw Gi;
        } finally {
          ji.signal.aborted || at(!1);
        }
        return;
      }
      const hr = (() => {
        if (f() === Fg.DiffWithMain && c()) return Array.from(G());
      })();
      try {
        const Gi = Ke();
        if (!Gi) return;
        const bs = t.reviewChangesService.getPendingCount(Gi),
          {
            resources: qo,
            contentsOmitted: Fa
          } = await t.reviewChangesService.getResources({
            composerId: Gi,
            mode: f(),
            ...(hr ? {
              filterRelativePaths: hr
            } : {}),
            ...(e.fromBackgroundAgent?.bcId ? {
              bcId: e.fromBackgroundAgent.bcId
            } : {}),
            signal: ji.signal
          });
        if (!ji.signal.aborted) {
          ht(Fa === !0 ? oda : void 0);
          let ta = qo;
          if (f() === Fg.DiffWithMain && (ta = await JSS(qo, Array.from(G()), t.workspaceContextService, t.fileService, t.instantiationService, t.composerTextModelService), ji.signal.aborted)) return;
          st.updateResources(ta), Ue(bs);
        }
      } catch (Gi) {
        if (Gi instanceof Error && Gi.name === "AbortError") return;
        throw Gi;
      } finally {
        ji.signal.aborted || at(!1);
      }
    },
    [Wt, Ht] = $t([]);
  QSS({
    vs: t,
    bugsList: oe,
    resources: Wt,
    isBugbotEnabled: c
  });
  const Pt = He(() => {
      const ji = o()?.data,
        hr = ji?.totalLinesAdded ?? 0,
        Gi = ji?.totalLinesRemoved ?? 0;
      return hr + Gi > 0 || Wt().length > 0 ? !0 : rt() > 0;
    }),
    Kt = He(() => !Pt() || u() || p() ? !1 : l() && h());
  let gt,
    st = new K7n(t.instantiationService, t.composerTextModelService);
  const tt = () => {
    gt && gt.dispose(), st.dispose();
    const ji = Ke();
    ji && t.reviewChangesService.disposeModels(ji), st = new K7n(t.instantiationService, t.composerTextModelService), gt = new We(), st.resourcesObservable.recomputeInitiallyAndOnChange(gt, hr => {
      Ht(hr || []);
    });
  };
  il(() => {
    tt();
  }), sn(ji => {
    const hr = f(),
      Gi = JSON.stringify({
        currMode: hr
      });
    return Gi !== ji && (at(!0), tt(), Tt()), Gi;
  }), Rn(() => {
    Qn.dispose(), Ot && (Ot.abort(), Ot = void 0);
    const ji = Ke();
    ji && t.reviewChangesService.disposeModels(ji), st.dispose(), gt && (gt.dispose(), gt = void 0);
  });
  const St = He(() => {
      if (Re() || e.fromBugbot === !0 || e.fromBackgroundAgent) return !0;
      const ji = Ke();
      return ji ? t.composerDataService.getHandleIfLoadedReactive(ji)?.data.hasLoaded === !0 : !0;
    }),
    [kt, bt] = $t(!1),
    Bt = He(() => o()?.data.status === "generating"),
    [Xt, tn] = $t(!1);
  sn(() => {
    const hr = o()?.data.isApplyingWorktree === !0;
    let Gi;
    hr ? Gi = window.setTimeout(() => tn(!0), 1e3) : tn(!1), Rn(() => {
      Gi !== void 0 && window.clearTimeout(Gi);
    });
  });
  const ln = He(() => o()?.data.isApplyingWorktree === !0),
    an = He(() => o()?.data.isUndoingWorktree === !0),
    pn = He(() => !Re() && e.fromBugbot !== !0 && !e.fromBackgroundAgent && rt() > 0),
    In = He(() => !pn() && !me()),
    Nn = He(() => kt() ? 520 : 580),
    Ln = He(() => In()),
    Ni = He(() => je() < Nn() && !Ln()),
    Hi = He(() => !e.fromBackgroundAgent && c()),
    Qn = IkS({
      composerEventService: t.composerEventService,
      getCurrentMode: () => f(),
      setMode: v
    });
  sn(() => {
    if (Re() || e.fromBugbot === !0) {
      Qn.updateActiveComposer(void 0);
      return;
    }
    Qn.updateActiveComposer(Ke());
  });
  const Bn = He(() => {
      if (Re()) return !1;
      const ji = o();
      if (!ji) return !1;
      const hr = t.composerDataService.getComposerData(ji);
      return !!(hr?.applied && hr?.appliedDiffs && hr.appliedDiffs.length > 0);
    }),
    Ti = He(() => Bn() ? "Undo all applied changes. This agent will go back to the worktree." : "Undo all applied changes"),
    cr = He(() => {
      if (Re()) return !1;
      const ji = o();
      if (!ji) return !1;
      const hr = t.composerDataService.getComposerData(ji),
        Gi = !!hr?.gitWorktree?.worktreePath,
        bs = hr?.totalLinesAdded ?? 0,
        qo = hr?.totalLinesRemoved ?? 0;
      return Gi && bs + qo > 0;
    }),
    _r = He(() => kt() && Bn()),
    Qr = He(() => !kt() && (rt() > 0 || Bn())),
    Dr = He(() => Bn() ? "Undo all applied changes across all files" : "Undo all pending changes across all files"),
    si = He(() => Qr() || _r()),
    Pr = g8n(),
    Tr = He(() => (rt() > 0 || cr()) && !kt() && !Pr()),
    wr = He(() => si() || Tr()),
    gs = He(() => _r() ? Ti() : Dr()),
    Er = He(() => _r() ? "Undo Apply" : "Undo All");
  sn(() => {
    if (Re()) {
      bt(!1);
      return;
    }
    if (e.fromBugbot === !0 || e.fromBackgroundAgent) {
      bt(!1);
      return;
    }
    const ji = Ke();
    if (!ji) {
      bt(!1);
      return;
    }
    const Gi = t.composerDataService.getHandleIfLoadedReactive(ji)?.data;
    bt(!!Gi?.gitWorktree?.worktreePath);
  }), sn(() => {
    if (Re() || e.fromBugbot === !0 || e.fromBackgroundAgent) return;
    const ji = Ke();
    if (!ji) return;
    const hr = t.composerDataService.onDidChangeComposerWorktree(({
      composerId: Gi,
      worktreePath: bs
    }) => {
      if (Gi === ji) {
        const qo = !!bs,
          Fa = kt();
        bt(qo), Fa !== qo && (tt(), Tt());
      }
    });
    Rn(() => {
      hr.dispose();
    });
  }), sn(() => {
    if (Re() || e.fromBugbot === !0 || e.fromBackgroundAgent) return;
    const ji = Ke();
    if (!ji) return;
    const hr = b().filter(bs => bs.metadata?.composerId === ji);
    f() === Fg.Pending && hr.length === 0 && !Ne() && v(Fg.All);
  });
  const so = async () => {
      if (t.analyticsService.trackEvent("agent_layout.undo_all_clicked"), !Re()) try {
        const ji = o();
        if (!ji) return;
        const hr = t.composerDataService.getComposerData(ji);
        if (hr?.applied && hr?.appliedDiffs && hr.appliedDiffs.length > 0) {
          await t.composerService.undoAllAppliedChanges(ji.composerId);
          return;
        }
        const Gi = Wt() || [];
        for (const bs of Gi) {
          const qo = bs.goToFileUri || bs.modifiedUri || bs.originalUri;
          if (!qo) continue;
          const Fa = t.diffChangeSourceRegistry.getDescriptorsForUri(qo);
          for (const ta of Fa) await t.diffChangeSourceRegistry.reject(ta.id, {
            close: !0
          });
          try {
            await t.textFileService.save(qo, {
              skipSaveParticipants: !0
            });
          } catch (ta) {
            console.error("[MultiDiffTabContent] Undo save failed:", ta);
          }
        }
      } catch (ji) {
        console.error("[MultiDiffTabContent] Undo all failed:", ji);
      }
    },
    ss = async () => {
      if (t.analyticsService.trackEvent("agent_layout.keep_all_clicked"), !Re()) try {
        const ji = Wt() || [];
        for (const hr of ji) {
          const Gi = hr.goToFileUri || hr.modifiedUri || hr.originalUri;
          if (!Gi) continue;
          const bs = t.diffChangeSourceRegistry.getDescriptorsForUri(Gi);
          for (const qo of bs) await t.diffChangeSourceRegistry.accept(qo.id);
          try {
            await t.textFileService.save(Gi);
          } catch (qo) {
            console.error("[MultiDiffTabContent] Keep all failed:", qo);
          }
        }
        await s7e(t), Ne() || v(Fg.All);
      } catch (ji) {
        console.error("[MultiDiffTabContent] Keep all failed:", ji);
      }
    },
    ra = async ji => {
      ji !== f() && v(ji);
    },
    [Vo] = tIe(t.reviewChangesService.effectiveDiffViewMode),
    li = ji => {
      ji.preventDefault(), ji.stopPropagation(), i();
      const hr = new dr("unified-diff-mode", "Unified View", void 0, !0, () => {
        t.reviewChangesService.setDiffViewMode(vY.Unified);
      });
      hr.checked = Vo() === vY.Unified;
      const Gi = new dr("split-diff-mode", "Split View", void 0, !0, () => {
        t.reviewChangesService.setDiffViewMode(vY.Split);
      });
      Gi.checked = Vo() === vY.Split;
      const bs = new dr("expand-all", "Expand All", void 0, !0, () => {
          D && D.expandAll();
        }),
        qo = new dr("collapse-all", "Collapse All", void 0, !0, () => {
          D && D.collapseAll();
        }),
        Fa = [hr, Gi, new Jc(), bs, qo];
      t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ji.clientX,
          y: ji.clientY
        }),
        getActions: () => Fa
      });
    },
    gr = ji => {
      const hr = oe();
      if (hr.length === 0) return;
      const Gi = le(),
        bs = ji === "prev" ? (Gi - 1 + hr.length) % hr.length : (Gi + 1) % hr.length;
      ue(bs);
      const Fa = hr[bs].locations?.[0],
        ta = typeof Fa?.file == "string" ? Fa.file : void 0;
      if (ta && !K(ta, Fa?.endLine)) {
        const Ss = new CustomEvent("bugbot-scroll-to-file", {
          detail: {
            file: ta,
            startLine: Fa?.endLine,
            endLine: Fa?.endLine
          }
        });
        window.dispatchEvent(Ss);
      }
    },
    es = async () => {
      pum(t);
      const hr = de().getSnapshot();
      hr?.bugs && hr.bugs.length > 0 && (await t.composerService.handleBugBotFixAll(hr.bugs));
    },
    Ra = () => `${e.composerId}-${f()}-${Vo()}`,
    _c = () => Re() ? mt() : !St() || mt();
  return il(() => {
    if (Ge) {
      const ji = new ResizeObserver(hr => {
        for (const Gi of hr) it(Gi.contentRect.width);
      });
      ji.observe(Ge), Rn(() => {
        ji.disconnect();
      });
    }
  }), (() => {
    var ji = EkS(),
      hr = ji.firstChild,
      Gi = hr.firstChild,
      bs = Gi.nextSibling,
      qo = bs.firstChild,
      Fa = qo.nextSibling,
      ta = Fa.firstChild,
      Ss = ta.firstChild,
      la = hr.nextSibling,
      xn = Ge;
    return typeof xn == "function" ? ou(xn, ji) : Ge = ji, Fe(ji, _e(Dbp, {
      containerRef: () => Ge,
      mountedEditors: Qe,
      multiDiffRef: D,
      onWidgetCreated: An => {
        et = An;
      }
    }), hr), Fe(Gi, _e(Dt, {
      get when() {
        return Wr(() => e.fromBugbot !== !0)() && !Ne();
      },
      get children() {
        var An = gkS();
        return An.addEventListener("mouseleave", () => i()), An.addEventListener("mouseenter", Jn => {
          const or = Jn.currentTarget.getBoundingClientRect();
          n({
            target: {
              targetElements: [Jn.currentTarget],
              y: or.bottom + 2
            },
            content: Re() ? e.gitModeLabel || "Git changes" : "All changes from this Agent chat",
            appearance: {
              compact: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: Al.BELOW
            }
          });
        }), An.addEventListener("click", () => ra(Fg.All)), Fe(An, (() => {
          var Jn = Wr(() => !!(Re() && e.gitModeLabel));
          return () => Jn() ? e.gitModeLabel : Ni() ? "All" : "All Changes";
        })()), Dn(Jn => {
          var or = f() === Fg.All,
            $n = f() !== Fg.All,
            vi = !!In();
          return or !== Jn.e && An.classList.toggle("active", Jn.e = or), $n !== Jn.t && An.classList.toggle("inactive", Jn.t = $n), vi !== Jn.a && An.classList.toggle("single-tab", Jn.a = vi), Jn;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), An;
      }
    }), null), Fe(Gi, _e(Dt, {
      get when() {
        return pn();
      },
      get children() {
        var An = bkS();
        return An.addEventListener("mouseleave", () => i()), An.addEventListener("mouseenter", Jn => {
          const or = Jn.currentTarget.getBoundingClientRect();
          n({
            target: {
              targetElements: [Jn.currentTarget],
              y: or.bottom + 2
            },
            content: Pr() ? "Latest changes from this Agent chat" : "Changes waiting to be confirmed",
            appearance: {
              compact: !0,
              skipFadeInAnimation: !0
            },
            position: {
              hoverPosition: Al.BELOW
            }
          });
        }), An.addEventListener("click", () => ra(Fg.Pending)), Fe(An, _e(Dt, {
          get when() {
            return Pr();
          },
          get children() {
            return fkS();
          }
        }), null), Fe(An, _e(Dt, {
          get when() {
            return !Pr();
          },
          get children() {
            return [(() => {
              var Jn = vkS();
              return Fe(Jn, () => String(rt())), Jn;
            })(), (() => {
              var Jn = _kS();
              return Fe(Jn, (() => {
                var or = Wr(() => !!Ni());
                return () => or() ? "Pending" : `Pending Change${rt() > 1 ? "s" : ""}`;
              })()), Jn;
            })()];
          }
        }), null), Dn(Jn => {
          var or = f() === Fg.Pending,
            $n = f() !== Fg.Pending;
          return or !== Jn.e && An.classList.toggle("active", Jn.e = or), $n !== Jn.t && An.classList.toggle("inactive", Jn.t = $n), Jn;
        }, {
          e: void 0,
          t: void 0
        }), An;
      }
    }), null), Fe(Gi, _e(Dt, {
      get when() {
        return me();
      },
      get children() {
        var An = SkS(),
          Jn = An.firstChild;
        return Fe(Jn, fe), Fe(An, _e(Dt, {
          get when() {
            return ee() > 0;
          },
          get children() {
            return ykS();
          }
        }), null), Dn(or => {
          var $n = f() === Fg.DiffWithMain,
            vi = f() !== Fg.DiffWithMain,
            no = e.fromBugbot === !0;
          return $n !== or.e && An.classList.toggle("active", or.e = $n), vi !== or.t && An.classList.toggle("inactive", or.t = vi), no !== or.a && An.classList.toggle("single-tab", or.a = no), or;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), An;
      }
    }), null), Fe(bs, _e(Dt, {
      get when() {
        return Wr(() => f() === Fg.DiffWithMain)() && ee() > 0;
      },
      get children() {
        var An = kkS(),
          Jn = An.firstChild,
          or = Jn.firstChild;
        return Fe(Jn, _e(bv, {
          get codicon() {
            return Oe.chevronUp;
          },
          size: 16,
          iconClass: "review-issues-stepper-icon",
          onClick: $n => {
            $n.stopPropagation(), gr("prev");
          }
        }), or), Fe(or, () => `Issue ${Math.min(le() + 1, Math.max(1, oe().length))}/${oe().length}`), Fe(Jn, _e(bv, {
          get codicon() {
            return Oe.chevronDown;
          },
          size: 16,
          iconClass: "review-issues-stepper-icon",
          onClick: $n => {
            $n.stopPropagation(), gr("next");
          }
        }), null), An;
      }
    }), qo), Fe(qo, _e(Dt, {
      get when() {
        return Wr(() => !!(kt() && !Bn()))() && !Bt();
      },
      get children() {
        return _e(Od, {
          variant: "primary",
          onClick: async () => {
            const An = Ke();
            if (An) try {
              await t.composerService.applyWorktreeToCurrentBranch(An);
              const Jn = t.composerDataService.getComposerDataIfLoaded(An);
              Jn?.applied === !0 && !Jn?.gitWorktree?.worktreePath && v(Fg.All);
            } catch (Jn) {
              console.error("[ReviewChangesPane] Failed to apply worktree:", Jn);
            }
          },
          hintText: "Apply changes to the main working directory",
          get showLoadingSpinner() {
            return Xt();
          },
          get disabled() {
            return an();
          },
          children: "Apply"
        });
      }
    }), null), Fe(qo, _e(Dt, {
      get when() {
        return wr();
      },
      get children() {
        var An = wkS();
        return Fe(An, _e(Dt, {
          get when() {
            return si();
          },
          get children() {
            return _e(Od, {
              variant: "text",
              get hintText() {
                return gs();
              },
              onClick: so,
              get disabled() {
                return ln();
              },
              get children() {
                return Er();
              }
            });
          }
        }), null), Fe(An, _e(Dt, {
          get when() {
            return Tr();
          },
          get children() {
            return _e(Od, {
              variant: "text",
              hintText: "Keep all pending changes and save files",
              onClick: ss,
              get disabled() {
                return an();
              },
              children: "Keep All"
            });
          }
        }), null), An;
      }
    }), null), Fe(qo, _e(Dt, {
      get when() {
        return Wr(() => !Re())() && Hi();
      },
      get children() {
        var An = CkS();
        return Fe(An, _e(YSS, {
          entrypoint: "review_changes"
        })), An;
      }
    }), null), Fe(qo, _e(Dt, {
      get when() {
        return Wr(() => f() === Fg.DiffWithMain)() && ee() > 0;
      },
      get children() {
        return _e(Od, {
          variant: "primary",
          onClick: es,
          children: "Fix All"
        });
      }
    }), null), Fe(bs, _e(mkS, {
      get hasWorktree() {
        return kt();
      },
      get mode() {
        return f();
      },
      get fromBackgroundAgent() {
        return e.fromBackgroundAgent;
      },
      get canCreatePullRequest() {
        return h();
      },
      get isGitOnlyMode() {
        return Re();
      },
      get shouldShowCommitPrButton() {
        return Kt();
      },
      get resources() {
        return Wt();
      },
      handleCreatePr: dt
    }), Fa), ta.addEventListener("mouseleave", () => i()), ta.addEventListener("mouseenter", An => {
      n({
        target: An.currentTarget,
        content: "More options",
        appearance: {
          compact: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: Al.BELOW
        }
      });
    }), ta.addEventListener("click", li), la.addEventListener("mousedown", An => {
      const Jn = y();
      if (Wt().length === 0) {
        const or = Jn ?? An.currentTarget;
        or.tabIndex < 0 && (or.tabIndex = 0), An.preventDefault(), or.focus();
      }
    }), Fe(la, _e(Dt, {
      get when() {
        return _c();
      },
      get children() {
        var An = TkS();
        return Fe(An, _e(Sst, {
          size: 20
        })), An;
      }
    }), null), Fe(la, _e(Dt, {
      get when() {
        return !_c();
      },
      get children() {
        return _e(Dt, {
          get when() {
            return Ra();
          },
          keyed: !0,
          get children() {
            return _e(V8, {
              disableAutoSizing: !0,
              scrollingDirection: "vertical",
              scrollable: E,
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
                return Wt().length === 0 ? {
                  height: "100%",
                  display: "flex",
                  "align-items": "center",
                  "justify-content": "center"
                } : void 0;
              },
              get innerContainerClass() {
                return Wt().length === 0 ? "app-layout-multi-diff-root external-scroll review-changes-empty-scroll-root" : "app-layout-multi-diff-root external-scroll";
              },
              setInnerContainerRef: w,
              onScroll: A,
              get children() {
                return _e(vpr, {
                  getShowKeep: () => f() === Fg.Pending && !Pr(),
                  getShowUndo: () => f() === Fg.Pending,
                  get emptyMessage() {
                    return Je() ?? (f() === Fg.Pending ? "No pending changes to review" : "No changes to review");
                  },
                  listType: "flat",
                  get resources() {
                    return Wt();
                  },
                  get diffViewMode() {
                    return Vo();
                  },
                  get isLoading() {
                    return _c();
                  },
                  scrollable: E,
                  containerRef: y,
                  ref: An => {
                    D = An, O(!!An);
                    try {
                      et && et.setMultiDiffRef(An);
                    } catch {}
                  },
                  get readonly() {
                    return f() === Fg.All;
                  },
                  onReadonlyClick: (An, Jn, or) => {
                    const $n = An.goToFileUri || An.modifiedUri || An.originalUri;
                    $n && t.editorService.openEditor({
                      resource: $n,
                      options: {
                        pinned: !0,
                        selection: {
                          startLineNumber: Jn,
                          startColumn: or || 1
                        }
                      }
                    });
                  },
                  onDiffEditorMount: (An, Jn, or) => {
                    const $n = An.modifiedUri?.toString() || An.originalUri?.toString();
                    if ($n && (H.add($n), Qe.set($n, {
                      resource: An,
                      editor: Jn,
                      widget: or
                    }), B.has($n))) {
                      const no = B.get($n)?.line;
                      setTimeout(() => {
                        requestAnimationFrame(() => {
                          D?.scrollToResource({
                            modifiedUri: $n,
                            lineNumber: no
                          });
                        });
                      }, 100), B.delete($n);
                    }
                  },
                  onDiffEditorUnmount: An => {
                    const Jn = An.modifiedUri?.toString() || An.originalUri?.toString();
                    Jn && (H.delete(Jn), Qe.delete(Jn));
                  }
                });
              }
            });
          }
        });
      }
    }), null), Dn(An => {
      var Jn = Ft.asClassName(Oe.ellipsisTwo),
        or = Wt().length === 0 ? 0 : -1;
      return Jn !== An.e && Ki(Ss, An.e = Jn), or !== An.t && Bs(la, "tabindex", An.t = or), An;
    }, {
      e: void 0,
      t: void 0
    }), ji;
  })();
}