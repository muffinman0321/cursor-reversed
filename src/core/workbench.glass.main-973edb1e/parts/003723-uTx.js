function uTx(t) {
  const {
      workspace: e,
      selectedAgent: n,
      setSelectedAgent: i,
      setEmptyStateResetVersion: r,
      confirmLeavingAutomations: s,
      sidebarEditorPanelType: o,
      activeSidebarAction: a,
      setActiveSidebarAction: l,
      getAgentPendingMode: c,
      setPendingMode: u,
      setPendingOutputChannel: d,
      setPendingExternalFileOpen: h,
      clearPreConfigurationDraftEnvironmentStash: p,
      recentlyOpenedWorkspaceProjects: f,
      removedRecentProjects: g,
      applyTilesetRouting: _,
      restoredMainBotConversationId: b
    } = t,
    y = Qe(oa),
    S = Qe(no),
    k = ji(e, UIt),
    w = Qe(Jp),
    T = Qe(kFn),
    I = ji(e, dh),
    A = Qe($me),
    P = Qe(LP),
    M = Qe(ll),
    N = ji(e, iu),
    {
      homeWorkspaceIdentifier: O
    } = $Pt(),
    U = ji(e, Zr),
    j = ji(e, Lc),
    $ = Qe(Pr),
    H = Qe(fb),
    W = Qe(vee),
    z = Qe(Fon),
    K = gNe(Ue => {
      $.checkFeatureGate("glass_chat_switch_post_paint_commit", {
        disableExposureLog: !0
      }) ? nTx(Ue) : Ue();
    }, [$]),
    [G, Y] = iTx(0),
    Q = Qe(RXb),
    X = n === void 0 ? uh : n.status === "loaded" ? n.agentId : void 0;
  jJi(() => (Q.setVisibleComposerId(X), () => Q.setVisibleComposerId(void 0)), [Q, X]);
  const ee = Qe(B7i),
    te = JS(),
    ie = EIe(!1),
    re = zu(y.agents),
    se = EIe(n);
  se.current = n;
  const oe = EIe(void 0),
    le = EIe(void 0),
    ce = EIe(!1),
    ae = EIe(!1),
    de = EIe(new Map()),
    ue = EIe(void 0),
    pe = EIe(new Set()),
    me = EIe(new WeakMap()),
    fe = EIe(void 0),
    be = EIe(void 0),
    ge = gNe(Ue => {
      const Pe = le.current;
      le.current = {
        agentId: Ue
      };
      try {
        w.setActiveAgentId(Ue);
      } finally {
        le.current = Pe;
      }
    }, [w]),
    _e = gNe(Ue => {
      const Pe = be.current;
      Pe !== void 0 && Pe !== Ue && (be.current = void 0, y.discardDraftIfEmpty(Pe));
    }, [y]),
    Ee = gNe(Ue => {
      _e(Ue), be.current = Ue;
    }, [_e]),
    ye = gNe(Ue => {
      w3s(), T.invalidate(), _e(void 0), Kau(se.current);
      const Pe = w.getActiveAgentId();
      if (Ue?.preserveSidebarAction !== !0 && l("new-agent"), i(void 0), se.current = void 0, !Ue?.preservePendingOutputChannel && !Ue?.preserveEmptyStateDraftOnClear) {
        d(void 0);
        const Oe = y.getEmptyStateDraft();
        if (!Eru(Oe, {
          includeSelectedMedia: !0
        })) {
          const Je = P.getFallbackWorkspaceIdentifier() ?? O;
          A.setPreferredWorkspaceIdentifier(void 0), y.updateDraftHeader(uh, {
            type: "existing",
            environment: Je
          }, {
            persistTarget: !1
          }), Oe.composerDataHandle.data.draftBranchOverrides && Oe.composerDataHandle.setData("draftBranchOverrides", void 0);
        }
      }
      h(void 0), Pe !== void 0 && ge(void 0), jzI(te, Ue?.preserveEditorPanelVisibility === !0);
    }, [A, y, _e, T, w, P, te, ge]),
    Te = gNe(() => {
      T.invalidate(), _e(void 0), Kau(se.current), l("new-agent"), i(void 0), se.current = void 0, ge(void 0);
    }, [_e, T, w, ge, l]),
    Ce = gNe(() => {
      T.invalidate(), ge(void 0), IOI(w), l("new-agent");
    }, [T, w, ge, l]),
    De = gNe(Ue => {
      k.recordAgentVisit(Ue.header.id, "foreground");
    }, [k]),
    Re = gNe((Ue, Pe) => {
      k.recordAgentVisit(Ue.header.id, "foreground", {
        behindComposerId: Pe
      });
    }, [k]),
    Me = gNe(async (Ue, Pe) => {
      if (Pe?.preserveActiveAgent) return !1;
      const Oe = performance.now(),
        Je = {
          getAgentHeader: wn => y.getAgentHeader(wn),
          rememberedConversation: z.rememberedConversation
        },
        it = xGI({
          agentId: Ue,
          options: Pe,
          isMainBotConversation: wn => rru(wn, Je)
        });
      if (it.kind === "main-bot-pane") return T.claim(Ue), w.getActiveAgentId() === Ue && ge(se.current?.agentId), M.emit({
        type: "openMainBotRequested"
      }), !1;
      const rt = it.agentId,
        Ke = it.options,
        nt = rt === void 0 ? void 0 : y.getAgentHeader(rt),
        ze = nt !== void 0 && y1(nt) ? nt.subagentParentId : void 0,
        ct = ze ?? (nt === void 0 ? void 0 : $yf({
          header: nt,
          parentAgentId: nt.subagentParentId?.trim() || S.getComposerDataIfLoaded(nt.id)?.subagentInfo?.parentComposerId?.trim(),
          getAgentHeader: wn => y.getAgentHeader(wn)
        })),
        ht = ct === void 0 ? void 0 : y.getAgentHeader(ct),
        xe = ht?.cloudSource === Ll.AUTOMATIONS || ht?.createdFromLocalScheduledTask !== void 0,
        lt = ht !== void 0 && jf(ht) && kZt(H),
        He = xe && ze === void 0 || ct !== void 0 && !ljb(ct, Je) ? void 0 : ct,
        Ne = He ?? rt,
        tt = He === void 0 || nt === void 0 ? Ke : {
          ...Ke,
          markAgentReadOnOpen: !1,
          ...(ze === void 0 ? {
            selectedSubComposerId: nt.id
          } : {
            resetSelectedSubagent: WB_({
              headerSubagentParentId: ht?.subagentParentId
            })
          })
        },
        ot = T.claim(Ne);
      if (tt?.selectedSubComposerId !== void 0 && T.setDesiredSubComposerId(tt.selectedSubComposerId), tt?.preserveSidebarAction !== !0) {
        const wn = await s();
        if (emn("stage.confirmGate"), !wn) return T.isCurrent(ot) && T.claim(w.getActiveAgentId()), !1;
      }
      if (!T.isCurrent(ot)) return !1;
      const gt = Ne !== void 0 && tt?.skipTilesetRouting !== !0 ? _(Ne) : !1;
      if (!T.isCurrent(ot)) return !1;
      ze !== void 0 && He !== void 0 && nt !== void 0 ? (N.executeCommand(ZHl, He, nt.id), Gjb(Ke) && vin({
        header: nt,
        agentRepositoryService: y,
        logService: j
      })) : lt && He !== void 0 && nt !== void 0 && UBb({
        projectAgentId: He,
        header: nt,
        openState: W,
        analyticsService: U,
        surface: te.getSnapshot().editorPanelFullscreen ? "fullscreen_strip" : "panel_panes"
      });
      const pt = Pon(w),
        mt = ROI({
          persistActiveAgentId: w.getActiveAgentId(),
          lastRealAgentId: w.getLastRealAgentId()
        });
      POI(Ne, tt?.origin, mt) && MBb(w);
      const bt = performance.now(),
        It = se.current;
      if (Ne !== void 0 && It?.agentId !== Ne && Kau(It), Ne !== void 0 && o === "configuration" && (I.closeAgentOwnedFileAndBrowserTabs(uh), te.setEditorPanelVisibilityForAgent(uh, !1), p()), (tt?.promoteEmptyStateDraft ?? !gt) && Ne !== void 0 && se.current === void 0 && (y.createDraftFromEmptyState({
        onCreated: wn => Re(wn, Ne)
      }), r(wn => wn + 1)), Ne === void 0) return ye(tt), !0;
      ee.clearContext(uh);
      const Tt = It?.agentId !== Ne,
        Gt = Tt && fe.current === ot;
      let jt;
      if (Tt && !Gt) {
        const wn = tt?.origin,
          fn = wn?.surface === "new-agent" ? wn.startedAtMs : void 0,
          xn = fn !== void 0 && Number.isFinite(fn) && fn > 0 ? Math.max(bt, fn) : bt;
        wn?.surface !== "window-initial" && tt?.skipAgentVisit !== !0 ? ee.beginContext(Ne, wn?.surface === "new-agent" ? "new_agent_surface" : "agent_switch", xn) : tt?.skipAgentVisit === !0 && wn?.surface !== "window-initial" && ee.clearContext(Ne), pOI(Ne), w3s("superseded");
        const di = cqw();
        if (di || $.checkFeatureGate("glass_chat_switch_tracing", {
          disableExposureLog: !0
        })) {
          const Vn = fA("glass.chat_switch", di ? 1 : void 0);
          if (Vn.spanContext() !== void 0) {
            gqw({
              generation: T.value,
              agentId: Ne,
              root: Vn
            }), tt?.selectionInputTimeStampMs !== void 0 && y2t(T.value, "input_to_handler_ms", Math.max(0, Math.round(Oe - tt.selectionInputTimeStampMs)));
            const Ti = wn?.surface === "new-agent" || wn?.surface === "window-initial" ? "unknown" : wn?.surface ?? (tt?.selectionInputTimeStampMs === void 0 ? "unknown" : "sidebar");
            y2t(T.value, "surface", Ti), jt = Sqw(T.value);
          }
        }
      }
      const Ft = ot,
        Wt = () => T.isCurrent(Ft);
      _e(Ne);
      const nn = lTx(tt),
        gn = tt?.preserveEditorPanelVisibility === !0 ? te.getSnapshot().editorPanelVisible : void 0,
        Tn = () => {
          gn !== void 0 && te.setEditorPanelVisibilityForAgent(Ne, gn), te.syncEditorPanelVisibilityForAgent(Ne);
        };
      if (nn !== void 0 ? de.current.set(Ne, {
        desired: nn,
        generation: ot
      }) : tt?.preservePendingNestedSelection || de.current.delete(Ne), Gt) return !0;
      !MOI({
        agentId: Ne,
        origin: tt?.origin,
        skipPersistAdopt: pt,
        preserveSidebarAction: tt?.preserveSidebarAction,
        restoreAgentId: mt
      }) && T.isCurrent(ot) && l(void 0), tt?.preservePendingOutputChannel || d(void 0), h(void 0);
      const In = y.getAgentHeader(Ne);
      if (Tt) {
        y2t(Ft, "agent_kind", bqw(Ne, In?.source)), y2t(Ft, "agent_running", In?.status?.value === "in_progress");
        const wn = In?.subagentParentId ? y.getAgentHeader(In.subagentParentId) : void 0;
        y2t(Ft, "is_project", In !== void 0 && xOi({
          header: In,
          parentHeader: wn
        }));
      }
      if (In && RzI(tt) && k.recordAgentVisit(Ne, In.source === "cloud" ? "background" : "foreground"), In && Gjb(tt) && vin({
        header: In,
        agentRepositoryService: y,
        logService: j
      }), In && !tt?.preserveEmptyStateDraftHeader) {
        const wn = In,
          fn = Ft;
        queueMicrotask(() => {
          if (!T.isCurrent(fn)) return;
          const xn = Fk(wn.trackedGitRepos.value),
            di = Kjb(wn.targetEnvironment, O, {
              repoUrls: xn,
              recentlyOpenedWorkspaceProjects: f,
              removedRecentProjects: g
            });
          y.updateDraftHeader(uh, wn.source === "draft" ? di : tAi(di));
        });
      }
      if (It?.status === "loaded" && It.agentId === Ne) return jt?.end(), pqw(Ne), nn !== void 0 && (Vau(It.reference.composerDataHandle, nn), de.current.delete(Ne)), u(c(It.reference)), ge(Ne), Tn(), !0;
      It?.agentId !== Ne && In?.source === "claude-code" && U.trackEvent("claude_code.session_opened");
      const en = y.getAgent(Ne, {
        recoverCloudStream: !0
      });
      if (en) {
        Tt && y2t(Ft, "branch", "cached-adopt"), jt?.end(), ue.current = void 0, pe.current.add(en);
        let wn = !1;
        const fn = xn => {
          if (!ie.current || !Wt()) {
            pe.current.delete(en) && en.dispose(), de.current.get(Ne)?.generation === ot && de.current.delete(Ne), Cen(Ft, "superseded");
            return;
          }
          const di = XFv(Ft, "adopt");
          try {
            xn !== void 0 && emn(xn);
            const Vn = PXb(de.current, Ne);
            if (me.current.set(en, {
              nestedSelection: Vn !== void 0 ? Vn : nn
            }), cTx({
              agentId: Ne,
              existingAgent: en,
              desiredNestedSelection: void 0,
              setSelectedAgent: i,
              isStale: () => !Wt() || !pe.current.has(en)
            }), wn = !0, se.current = {
              status: "loaded",
              agentId: Ne,
              reference: en
            }, di.traceParent !== void 0) {
              zFv(Ft);
              const Ti = en.composerDataHandle.data.fullConversationHeadersOnly;
              Ti !== void 0 && YFv({
                generation: Ft,
                bubbleCount: Ti.length
              });
            }
            VFv(Ft), GFv(Ft, en.composerDataHandle.composerId), ge(Ne), Tn();
          } finally {
            di.end();
          }
        };
        if (Tt) {
          fe.current = ot;
          const xn = () => {
            try {
              fn("stage.adoptAfterPaint");
            } catch (di) {
              if (j.error("[useGlassRootState] Deferred cached-agent adopt failed:", di), !wn) {
                pe.current.delete(en), Cen(Ft, "error", KFv(di));
                const Vn = se.current;
                Vn?.status === "loading" && Vn.agentId !== Ne && ye();
              }
              ue.current = void 0;
            } finally {
              fe.current === ot && (fe.current = void 0);
            }
          };
          K(() => {
            xn();
          });
        } else fn();
        return !0;
      }
      return Tt && y2t(Ft, "branch", "cold-load"), jt?.end(), u(void 0), i({
        status: "loading",
        agentId: Ne
      }), Y(ot), ue.current = Ne, ge(Ne), Tn(), !0;
    }, [H, k, y, U, ye, _, p, M, N, S, s, _e, T, $, c, w, I, te, j, z, ee, W, f, Re, g, K, o, l, ge, r, h, u, d, i, O]);
  jJi(() => {
    if (ae.current) return;
    const Ue = w.getActiveAgentId();
    if (Ue !== void 0 && Ue === b) {
      ae.current = !0, ge(void 0);
      return;
    }
    const Pe = xOI({
      persistActiveAgentId: Ue,
      activeSidebarAction: a,
      skipPersistAdopt: Pon(w)
    });
    if (Pe === "wait") return;
    if (Pe === "skip" || Pe === "new-agent-chrome") {
      ae.current = !0, Pe === "new-agent-chrome" && (ge(void 0), Ron(a) || l("new-agent"));
      return;
    }
    if (!sno(Ue)) return;
    ae.current = !0, ce.current = !0;
    const Oe = T.claim(Ue);
    se.current?.agentId !== Ue && (l(void 0), i({
      status: "loading",
      agentId: Ue
    }), Y(Oe), ue.current = Ue);
  }, [a, T, w, b, ge, l, i]), jJi(() => {
    const Ue = w.onDidChangeActiveAgentId(Pe => {
      const Oe = le.current;
      if (Oe !== void 0 && Oe.agentId === Pe) {
        sno(Pe) && (ce.current = !0);
        return;
      }
      if (Pe === void 0) {
        if (Ron(a)) return;
        ye();
        return;
      }
      if (Pe === uh) return;
      if (Ron(a) || Pon(w)) {
        ge(void 0);
        return;
      }
      const Je = !ce.current;
      ce.current = !0, se.current?.agentId !== Pe && Me(Pe, {
        origin: {
          surface: Je ? "window-initial" : "mirror"
        }
      });
    });
    return () => Ue.dispose();
  }, [a, ye, w, Me, ge]), jJi(() => {
    const Ue = w.onDidClearUnavailableActiveAgent(() => {
      ye();
    });
    return () => Ue.dispose();
  }, [w, ye]), _an(() => {
    if (!n) {
      oe.current = void 0, ue.current = void 0;
      return;
    }
    const Ue = y.getAgentHeader(n.agentId) !== void 0;
    if (NzI({
      selectedAgentId: n.agentId,
      transientHeaderGapAgentId: ue.current
    })) {
      Ue && (oe.current = n.agentId), LzI({
        selectedAgent: n,
        transientHeaderGapAgentId: ue.current,
        hasSelectedAgentHeader: Ue
      }) && (ue.current = void 0);
      return;
    }
    if (Ue) {
      oe.current = n.agentId;
      return;
    }
    const Pe = oe.current === n.agentId;
    FzI(n, Ue, Pe) && (oe.current = void 0, ye());
  }, [re, y, ye, n]), _an(() => {
    n?.status === "loaded" && QFv(n.agentId);
  }, [n]);
  const Fe = n?.status === "loading" ? n.agentId : void 0,
    we = n?.status === "loaded" ? n.reference : void 0,
    $e = EIe(void 0);
  _an(() => {
    const Ue = pe.current;
    if (MXb(Ue, we), !!we) return $e.current = we, () => {
      $e.current = void 0, Ue.delete(we), we.dispose();
    };
  }, [we]), jJi(() => {
    if (!we) return;
    u(c(we));
    const Ue = me.current.get(we);
    Ue !== void 0 && (me.current.delete(we), Q.applyPendingSwitch(we), Ue.nestedSelection !== void 0 && Vau(we.composerDataHandle, Ue.nestedSelection));
  }, [we, Q, c, u]), _an(() => {
    const Ue = pe.current;
    return () => {
      MXb(Ue, $e.current);
    };
  }, []), _an(() => {
    if (Fe === void 0) return;
    const Ue = Fe,
      Pe = se.current;
    if (Pe?.status === "loaded" && Pe.agentId === Ue) return;
    S.prefetchTranscriptHeightTail(Ue);
    let Oe,
      Je = !1,
      it,
      rt;
    const Ke = T.value,
      nt = () => !T.isCurrent(Ke),
      ze = () => {
        de.current.get(Ue)?.generation === Ke && de.current.delete(Ue);
      };
    let ct = 0;
    const ht = async lt => {
        const He = Date.now();
        for (;;) try {
          return await y.loadAgent(Ue, {
            traceParent: lt.traceParent
          });
        } catch (Ne) {
          if (ct++, Je || nt()) throw Ne;
          const tt = aTx({
            agentId: Ue,
            failedAttempts: ct,
            elapsedMs: Date.now() - He,
            error: Ne
          });
          if (tt.kind === "give-up") throw Ne;
          rt = pd(tt.delayMs);
          try {
            await rt;
          } catch {}
          if (rt = void 0, Je || nt()) throw Ne;
        }
      },
      xe = async () => {
        const lt = XFv(Ke, "load");
        let He;
        try {
          He = await ht(lt);
        } catch (ot) {
          lt.endFailed(), (!Je || nt()) && ze(), Je || (Cen(Ke, "error", KFv(ot)), j.error(`[useGlassRootState] Failed to load agent after ${ct} attempt(s):`, ot), wc(Ue) ? i({
            status: "error",
            agentId: Ue,
            error: ot
          }) : ye());
          return;
        }
        if (lt.traceParent !== void 0) {
          const ot = He.composerDataHandle.data.fullConversationHeadersOnly;
          ot !== void 0 && YFv({
            generation: Ke,
            bubbleCount: ot.length
          });
        }
        lt.end();
        const Ne = () => Je || nt() || se.current?.status !== "loading" || se.current.agentId !== Ue,
          tt = () => {
            nt() && (ze(), Cen(Ke, "superseded")), Oe = void 0, He.dispose();
          };
        if (Ne()) {
          tt();
          return;
        }
        if (iRn(He.header)) {
          ze(), He.dispose(), M.emit({
            type: "openMainBotRequested"
          });
          return;
        }
        Oe = He, lt.traceParent !== void 0 && zFv(Ke), VFv(Ke), GFv(Ke, He.composerDataHandle.composerId), K(() => {
          if (Ne()) {
            tt();
            return;
          }
          const ot = PXb(de.current, Ue);
          me.current.set(He, {
            nestedSelection: ot
          }), pe.current.add(He);
          const gt = {
            status: "loaded",
            agentId: Ue,
            reference: He
          };
          i(pt => Ne() || !pe.current.has(He) ? pt : gt);
        });
      };
    return y.getAgentHeader(Ue) || wc(Ue) ? xe() : it = y.agents.onChange(lt => {
      if (!Je) {
        if (nt()) {
          it?.dispose(), it = void 0, Cen(Ke, "superseded");
          return;
        }
        lt.some(He => He.id === Ue) && (it?.dispose(), it = void 0, xe());
      }
    }), () => {
      Je = !0, nt() && ze(), rt?.cancel(), it?.dispose();
      const lt = se.current?.status === "loaded" ? se.current.reference : void 0;
      Oe && Oe !== lt && (pe.current.delete(Oe), Oe.dispose());
    };
  }, [y, Q, ye, M, S, T, Fe, G, j, K, i]), _an(() => (ie.current = !0, () => {
    ie.current = !1, queueMicrotask(() => {
      ie.current || w3s();
    });
  }), []), _an(() => {
    const Ue = U$f(({
      agentId: Pe
    }) => {
      wqw(Pe);
    });
    return () => Ue.dispose();
  }, []);
  const Le = gNe(async (Ue, Pe) => {
      ue.current = Ue, (await Me(Pe, {
        preserveEditorPanelVisibility: !0
      })) || (ue.current = void 0);
    }, [Me]),
    qe = gNe(Ue => {
      (async () => (await Me(Ue.agentId, {
        promoteEmptyStateDraft: Ue.promoteEmptyStateDraft,
        preserveEditorPanelVisibility: Ue.preserveEditorPanelVisibility,
        resetSelectedSubagent: Ue.resetSelectedSubagent,
        markAgentReadOnOpen: Ue.markAgentReadOnOpen,
        skipTilesetRouting: Ue.exitTilesetOnSuccess,
        preserveSidebarAction: Ue.preserveSidebarAction,
        origin: Ue.origin
      })) && Ue.exitTilesetOnSuccess && M.emit({
        type: "exitTilesetRequested"
      }))();
    }, [Me, M]);
  return du("selectAgentRequested", qe), {
    onSelectAgent: Me,
    clearSelectedAgent: ye,
    resetSelectionToNewAgentSurface: Te,
    revealNewAgentSidebarAction: Ce,
    recordCreatedDraftInMRU: De,
    registerPendingSidebarDraft: Ee,
    onAgentMigrationHandoff: Le
  };
}
uee(), JOs(), E(), ME(), pJ(), nce(), OM(), ul(), gv(), Ss(), DBe(), Fb(), k1(), Yn(), zf();
import { c as dTx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as hTx } from "./react-runtime/react/esm-index-production.js";
function pTx(t) {
  const e = UB(t.composerDataHandle);
  if (e !== void 0) return eAs(e.unifiedMode);
}
function mTx(t) {
  const e = dTx(16),
    {
      workspace: n,
      selectedAgent: i
    } = t,
    r = Qe(oa),
    s = ji(n, hk),
    o = Qe(Jp),
    a = ji(n, Zr),
    [l, c] = hTx(),
    u = i?.status === "loaded" ? i.reference.composerDataHandle : void 0,
    d = zl(u, gTx);
  let h;
  e[0] !== i?.status || e[1] !== d ? (h = i?.status === "loaded" ? eAs(d) : void 0, e[0] = i?.status, e[1] = d, e[2] = h) : h = e[2];
  const p = h;
  i?.status === "loaded" && l !== p && c(p);
  const f = i?.status === "loaded" ? p : l,
    g = fTx;
  let _;
  e[3] !== r || e[4] !== o ? (_ = I => {
    const A = o.getActiveAgentId();
    return A === void 0 ? I(r.getEmptyStateDraft()) : ult(r, A, I);
  }, e[3] = r, e[4] = o, e[5] = _) : _ = e[5];
  const b = _;
  let y;
  e[6] !== a || e[7] !== s || e[8] !== b ? (y = I => {
    b(A => {
      if (A.header.source === "draft") {
        const O = mKg();
        if (O?.applyMode) {
          O.applyMode(tAs(I));
          return;
        }
      }
      if (gOn(I, fOn(_xi(A.header)))) return;
      const P = A.workspaceFactory.workspace.value,
        M = P ? t9(P, hk) : s,
        N = tAs(I);
      if (M.setComposerUnifiedMode(A.composerDataHandle, N), A.header.source === "draft" && c(eAs(I)), N === "plan") {
        const O = A.composerDataHandle.data;
        a.trackEvent("composer.plan_mode.entry_point", {
          entrypoint: "keyboard_shortcut",
          model: O.modelConfig?.modelName ?? "unknown",
          composerId: O.composerId,
          invocationID: O.latestChatGenerationUUID
        });
      }
    });
  }, e[6] = a, e[7] = s, e[8] = b, e[9] = y) : y = e[9];
  const S = y;
  let k;
  e[10] !== S ? (k = I => {
    S(I.mode);
  }, e[10] = S, e[11] = k) : k = e[11], du("setPendingModeRequested", k);
  let T;
  return e[12] !== f || e[13] !== S || e[14] !== b ? (T = {
    pendingMode: f,
    setPendingMode: c,
    getAgentPendingMode: g,
    withModeTarget: b,
    onSetPendingMode: S
  }, e[12] = f, e[13] = S, e[14] = b, e[15] = T) : T = e[15], T;
}
function fTx(t) {
  return pTx(t);
}
function gTx(t) {
  return t?.data.unifiedMode ?? "agent";
}
E(), Rt(), ul(), oS(), Bh(), dEe(), UE(), QFs(), mm(), k1(), HPt(), Yn();
import { c as vTx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as DXb, useState as _Tx } from "./react-runtime/react/esm-index-production.js";
function bTx(t) {
  const e = vTx(33),
    {
      selectedAgent: n,
      activeSidebarAction: i,
      cloudProjects: r,
      onSelectAgent: s,
      setPendingOutputChannel: o
    } = t,
    a = Qe(oa),
    l = Qe($me),
    c = Qe(tg),
    {
      isHomeWorkspace: u
    } = $Pt(),
    [d, h] = _Tx(),
    p = jo(r);
  let f, g;
  e[0] !== l || e[1] !== a || e[2] !== p || e[3] !== u || e[4] !== c ? (f = () => {
    const U = $ => {
      if ($ === void 0 || u($)) {
        h(void 0);
        return;
      }
      const H = a.getAgentHeader(uh),
        W = {
          cloudProjects: p.current,
          workspaceMetadataService: c
        },
        z = H === void 0 || ru(VYe(H, W));
      h(K => z ? gZt($, c) : K !== void 0 && !ru(K) ? K : void 0);
    };
    U(l.getPreferredWorkspaceIdentifier());
    const j = l.onDidChangePreferredWorkspace(U);
    return () => j.dispose();
  }, g = [l, a, p, u, c], e[0] = l, e[1] = a, e[2] = p, e[3] = u, e[4] = c, e[5] = f, e[6] = g) : (f = e[5], g = e[6]), DXb(f, g);
  let _, b;
  e[7] !== i || e[8] !== a || e[9] !== r || e[10] !== d || e[11] !== n || e[12] !== c ? (_ = () => {
    const U = n?.status === "loaded" || n?.status === "loading" || n?.status === "error" ? n.agentId : void 0,
      j = n?.status === "loaded" ? n.reference.header.source : void 0;
    if (!v3C({
      selectedAgentId: U,
      selectedAgentSource: j,
      activeSidebarAction: i
    })) return;
    const {
      consumed: $
    } = b3C({
      agentRepositoryService: a,
      workspaceMetadataService: c,
      cloudProjects: r,
      draftId: uh,
      pendingTarget: d
    });
    $ && h(void 0);
  }, b = [i, a, r, d, n, c], e[7] = i, e[8] = a, e[9] = r, e[10] = d, e[11] = n, e[12] = c, e[13] = _, e[14] = b) : (_ = e[13], b = e[14]), DXb(_, b);
  let y;
  e[15] !== l || e[16] !== a || e[17] !== s || e[18] !== o ? (y = U => {
    if (h(U), ru(U)) {
      o(j => j?.workspaceIdentifier.id === U.id.id ? j : void 0), a.updateDraftHeader(uh, tce(U)), l.setPreferredWorkspaceIdentifier(U.id), s(void 0, {
        preservePendingOutputChannel: !0
      });
      return;
    }
    o(void 0), s(void 0, {
      preserveEmptyStateDraftOnClear: !0
    });
  }, e[15] = l, e[16] = a, e[17] = s, e[18] = o, e[19] = y) : y = e[19];
  const S = y;
  let k;
  e[20] !== S || e[21] !== c ? (k = U => {
    S(gZt(U, c));
  }, e[20] = S, e[21] = c, e[22] = k) : k = e[22];
  const w = k;
  let T;
  e[23] !== S ? (T = U => {
    ru(U) || S(U);
  }, e[23] = S, e[24] = T) : T = e[24];
  const I = T;
  let A;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    h(void 0);
  }, e[25] = A) : A = e[25];
  const P = A;
  let M;
  e[26] !== w ? (M = U => {
    w(U.workspaceIdentifier);
  }, e[26] = w, e[27] = M) : M = e[27], du("setPendingWorkspaceTargetRequested", M);
  let O;
  return e[28] !== I || e[29] !== S || e[30] !== w || e[31] !== d ? (O = {
    pendingTarget: d,
    setPendingTarget: h,
    onSetPendingTarget: S,
    onSetPendingWorkspaceTarget: w,
    onSetPendingCloudTarget: I,
    onPendingTargetConsumed: P
  }, e[28] = I, e[29] = S, e[30] = w, e[31] = d, e[32] = O) : O = e[32], O;
}
E(), Ve(), Ss();
import { c as yTx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ono } from "./react-runtime/react/esm-index-production.js";
E(), bi(), CEe();
import { c as STx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as kTx, useRef as wTx } from "./react-runtime/react/esm-index-production.js";
E(), bi(), CEe(), zO(), y4n();
var NXb = ["workspace", "environment", "branch", "environmentIcon", "timestamp", "source", "prState"];
function LXb(t) {
  return oPC(t) ? "source" : J8i(t) || t === "cloud" || t === "local" ? "environment" : t === "archived" || t === "unread_only" ? "more_filters" : t.startsWith("git:") ? "git" : "status";
}
function OXb(t) {
  return Object.values(t).some(e => e !== void 0 && e.length > 0);
}
function CTx(t, e) {
  const n = Btn(t.groupBy),
    i = lOi(Uvc(t.filter.show)),
    r = NXb.every(s => t.subtitle[s] === GTe[s]);
  return {
    groupBy: n,
    sortAgentsBy: t.sortAgentsBy,
    sortGroupsBy: t.sortGroupsBy,
    hasPersistedSettings: e,
    isDefaultFilter: i,
    isDefaultSubtitle: r,
    isFullyDefault: n === dDe.groupBy && i && t.sortAgentsBy === dDe.sortAgentsBy && t.sortGroupsBy === dDe.sortGroupsBy && r && t.compact === dDe.compact && !OXb(t.sectionOrderByGroupBy) && !OXb(t.collapsedSectionIdsByGroupBy) && t.removedSectionIds.length === 0
  };
}
function TTx(t, e) {
  const n = JSON.stringify(e);
  return {
    emitSettingsActive: t.snapshotKey !== n,
    emitGroupByActive: t.groupBy !== e.groupBy,
    next: {
      snapshotKey: n,
      groupBy: e.groupBy
    }
  };
}
function ETx(t, e, n) {
  try {
    ITx(t, e.groupBy, n.groupBy), xTx(t, e, n), ATx(t, e.subtitle, n.subtitle), RTx(t, e.filter.show, n.filter.show);
  } catch (i) {
    Sr(i);
  }
}
function ITx(t, e, n) {
  e !== n && t.trackEvent("unified_sidebar.group_by_changed", {
    groupBy: Btn(n),
    previousGroupBy: Btn(e)
  });
}
function xTx(t, e, n) {
  e.sortAgentsBy !== n.sortAgentsBy && t.trackEvent("unified_sidebar.sort_changed", {
    field: "agents",
    sortBy: n.sortAgentsBy,
    previousSortBy: e.sortAgentsBy
  }), e.sortGroupsBy !== n.sortGroupsBy && t.trackEvent("unified_sidebar.sort_changed", {
    field: "groups",
    sortBy: n.sortGroupsBy,
    previousSortBy: e.sortGroupsBy
  });
}
function ATx(t, e, n) {
  for (const i of NXb) e[i] !== n[i] && t.trackEvent("unified_sidebar.subtitle_changed", {
    field: i,
    value: String(n[i])
  });
}
function RTx(t, e, n) {
  const i = Uvc(e),
    r = Uvc(n),
    s = new Set(i),
    o = new Set(r),
    a = new Set();
  for (const l of r) s.has(l) || a.add(LXb(l));
  for (const l of i) o.has(l) || a.add(LXb(l));
  for (const l of a) t.trackEvent("unified_sidebar.filter_changed", {
    category: l
  });
}
function PTx(t, e, n) {
  const i = STx(6);
  let r;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    snapshotKey: void 0,
    groupBy: void 0
  }, i[0] = r) : r = i[0];
  const s = wTx(r);
  let o, a;
  i[1] !== t || i[2] !== n || i[3] !== e ? (o = () => {
    const l = CTx(n, TPC(e)),
      c = TTx(s.current, l);
    if (!(!c.emitSettingsActive && !c.emitGroupByActive)) {
      s.current = c.next;
      try {
        c.emitSettingsActive && t.trackEvent("unified_sidebar.settings_active", l), c.emitGroupByActive && t.trackEvent("unified_sidebar.group_by_active", {
          groupBy: l.groupBy
        });
      } catch (u) {
        Sr(u);
      }
    }
  }, a = [t, n, e], i[1] = t, i[2] = n, i[3] = e, i[4] = o, i[5] = a) : (o = i[4], a = i[5]), kTx(o, a);
}
CEe(), fu(), Yn(), YG();
function MTx(t) {
  const e = yTx(24),
    n = ji(t, Vu),
    i = ji(t, Zr);
  let r;
  e[0] !== n ? (r = w => {
    const T = new Pt();
    return T.add(n.onDidChangeValue(qo.APPLICATION, w4n, T)(w)), () => T.dispose();
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n ? (o = () => eUi(n), e[2] = n, e[3] = o) : o = e[3];
  const l = VO(s, o),
    c = YGb();
  let u, d;
  e[4] !== c || e[5] !== n ? (u = () => {
    if (!c || EPC(n)) return;
    IPC(n);
    const w = eUi(n),
      T = $vc(w, "source:third_party");
    T !== w && tUi(n, T);
  }, d = [c, n], e[4] = c, e[5] = n, e[6] = u, e[7] = d) : (u = e[6], d = e[7]), ono(u, d);
  let h, p;
  e[8] !== n ? (h = () => {
    if (xPC(n)) return;
    APC(n);
    const w = eUi(n),
      T = $vc(w, "source:mobile");
    T !== w && tUi(n, T);
  }, p = [n], e[8] = n, e[9] = h, e[10] = p) : (h = e[9], p = e[10]), ono(h, p);
  let f, g;
  e[11] !== n ? (f = () => {
    if (RPC(n)) return;
    const w = eUi(n),
      T = $vc(w, "source:sand");
    T !== w && tUi(n, T), PPC(n);
  }, g = [n], e[11] = n, e[12] = f, e[13] = g) : (f = e[12], g = e[13]), ono(f, g);
  let _, b;
  e[14] !== n ? (_ = () => {
    if (bl_(n)) return;
    const w = hl_(n),
      T = Hvc(w, "error");
    T !== w && tUi(n, T), MPC(n);
  }, b = [n], e[14] = n, e[15] = _, e[16] = b) : (_ = e[15], b = e[16]), ono(_, b);
  let y;
  e[17] !== i || e[18] !== l || e[19] !== n ? (y = w => {
    ETx(i, l, w), tUi(n, w);
  }, e[17] = i, e[18] = l, e[19] = n, e[20] = y) : y = e[20];
  const S = y;
  PTx(i, n, l);
  let k;
  return e[21] !== S || e[22] !== l ? (k = {
    sidebarSettings: l,
    onSidebarSettingsChange: S
  }, e[21] = S, e[22] = l, e[23] = k) : k = e[23], k;
}
F0(), GPt(), e7e(), E(), Rt(), gu(), Ve(), xS(), MP(), ul(), n7(), O_(), eme(), Ss(), CF(), bs(), FO();
import { c as FXb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ano, useRef as Yau, useState as Xau, useSyncExternalStore as DTx } from "./react-runtime/react/esm-index-production.js";
Dw(), xc(), fu(), E(), S_(), $B();
var NTx = 2,
  LTx = 2,
  OTx = 1e4,
  FTx = 3e4;
function BXb(t) {
  return DTt(t, {
    trimTrailingSlashes: !0,
    lowercaseOnWindows: !0
  });
}
function BTx(t) {
  if (t.source !== "local" || t.subagentParentId !== void 0 || t.isArchived.value) return;
  const e = t.trackedGitRepos.value[0],
    n = e?.repoUrl.value?.trim(),
    i = n ? cg(n) : "",
    r = t.location?.value,
    s = r?.type === "worktree" ? r.sourceRepoRootPath ?? e?.repoPath : e?.repoPath;
  return {
    agentId: t.id,
    isRunning: t.status.value === "in_progress",
    repoUrl: i.length > 0 ? i : void 0,
    repoRootPath: s === void 0 || s.length === 0 ? void 0 : BXb(s)
  };
}
function UTx(t) {
  if (t.status === "deleted" || t.status === "archived" || t.status === "missing") return;
  const e = t.sourceRepoRootPath;
  return {
    sourceRepoRootPath: e === void 0 || e.length === 0 ? void 0 : BXb(e)
  };
}
function UXb(t) {
  let e;
  for (const n of t.values()) (e === void 0 || n.count > e.count) && (e = n);
  return e;
}
function jXb(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = e(i);
    if (r === void 0) continue;
    const s = n.get(r) ?? {
      count: 0,
      repoUrl: void 0
    };
    s.count += 1, s.repoUrl ??= i.repoUrl, n.set(r, s);
  }
  return n;
}
function jTx(t, e) {
  const n = t.filter(c => c.isRunning),
    i = jXb(n, c => c.repoUrl),
    r = jXb(n, c => c.repoRootPath),
    s = [UXb(i), UXb(r)].filter(c => c !== void 0).filter(c => c.count >= NTx).sort((c, u) => u.count - c.count),
    o = s.find(c => c.repoUrl !== void 0) ?? s[0];
  if (o !== void 0) return {
    kind: "parallel_agents",
    repoUrl: o.repoUrl,
    runningAgentCount: o.count,
    worktreeCount: 0
  };
  const a = new Map();
  for (const c of e) c.sourceRepoRootPath !== void 0 && a.set(c.sourceRepoRootPath, (a.get(c.sourceRepoRootPath) ?? 0) + 1);
  let l;
  for (const [c, u] of a) {
    if (u < LTx) continue;
    const d = n.filter(h => h.repoRootPath === c);
    d.length !== 0 && (l === void 0 || u > l.worktreeCount) && (l = {
      kind: "multi_worktree",
      repoUrl: d.find(h => h.repoUrl !== void 0)?.repoUrl,
      runningAgentCount: d.length,
      worktreeCount: u
    });
  }
  return l;
}
function $Xb(t) {
  if (!(t === void 0 || t.repoUrl === void 0)) return `${t.kind}|${t.repoUrl}`;
}
function $Tx(t) {
  switch (t) {
    case "parallel_agents":
      return "Multiple local agents detected in this repo";
    case "multi_worktree":
      return "Multiple worktrees detected in this repo";
  }
}
var HTx = "Cloud agents run in isolated, secure VMs with a clone of your repo. They are easier to parallelize and avoid creating conflicts.";
E(), F_();
var lno = 10080 * 60 * 1e3,
  HXb = 3;
function WXb(t) {
  if (t.length !== 0) return `${Uh.PARALLEL_AGENTS_CLOUD_NUDGE_CADENCE_V1}/${encodeURIComponent(t)}`;
}
function Qau(t, e) {
  return Object.keys(t).length === e.length && e.every(i => Object.hasOwn(t, i));
}
function WTx(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t > 0 && t <= Number.MAX_SAFE_INTEGER - lno;
}
function GXb(t) {
  if (t === void 0) return {
    kind: "missing"
  };
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return {
      kind: "invalid"
    };
  }
  if (typeof e != "object" || e === null || Array.isArray(e) || !("kind" in e)) return {
    kind: "invalid"
  };
  switch (e.kind) {
    case "shown_once":
      return !Qau(e, ["kind", "firstShownAtMs"]) || !("firstShownAtMs" in e) || !WTx(e.firstShownAtMs) ? {
        kind: "invalid"
      } : {
        kind: "valid",
        raw: t,
        state: {
          kind: "shown_once",
          firstShownAtMs: e.firstShownAtMs
        }
      };
    case "exhausted":
      return Qau(e, ["kind"]) ? {
        kind: "valid",
        raw: t,
        state: {
          kind: "exhausted"
        }
      } : {
        kind: "invalid"
      };
    case "suppressed":
      return Qau(e, ["kind"]) ? {
        kind: "valid",
        raw: t,
        state: {
          kind: "suppressed"
        }
      } : {
        kind: "invalid"
      };
    default:
      return {
        kind: "invalid"
      };
  }
}
function qXb(t) {
  switch (t.kind) {
    case "shown_once":
      return JSON.stringify({
        kind: t.kind,
        firstShownAtMs: t.firstShownAtMs
      });
    case "exhausted":
    case "suppressed":
      return JSON.stringify({
        kind: t.kind
      });
    default:
      return t;
  }
}