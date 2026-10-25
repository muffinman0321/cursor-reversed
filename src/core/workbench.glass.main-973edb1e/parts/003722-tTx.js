function tTx(t) {
  const {
      selectedAgent: e,
      resolvedAgentReference: n,
      cloudProjects: i,
      logicalEnvironments: r,
      confirmLeavingAutomations: s,
      clearSelectedAgent: o,
      onSelectAgent: a,
      recordCreatedDraftInMRU: l,
      getAgentPendingMode: c,
      runWithPreferredTargetForNewAgent: u,
      newProjectAvailableForNoRepoSection: d = !1,
      resetSelectionToNewAgentSurface: h,
      revealNewAgentSidebarAction: p = () => {},
      registerPendingSidebarDraft: f,
      restoreEmptyStateDraftEnvironmentAfterConfiguration: g,
      getStashedEmptyStateDraftEnvironment: _ = () => {},
      setPendingMode: b,
      setPendingTarget: y,
      setPendingOutputChannel: S,
      setPendingExternalFileOpen: k,
      setPendingPrompt: w,
      setEmptyStateResetVersion: T
    } = t,
    I = Qe(oa),
    A = Qe(hk),
    P = Qe(ll),
    M = Qe($me),
    N = Qe(LP),
    O = Qe(Ece),
    U = Qe(tg),
    j = Qe(Zr),
    $ = Qe(Utn),
    H = Qe(B7i),
    W = JS(),
    z = Qe(Nw),
    K = Qe(Jp),
    G = Qe(z1e),
    Y = Qe(kFn),
    Q = Qe(Yin),
    X = Qe(Pr),
    ee = Qe(ia),
    te = XPt(),
    {
      homeWorkspaceIdentifier: ie
    } = $Pt(),
    re = l6s(),
    se = N5(async Je => {
      if (Je?.skipConfirmLeavingAutomations !== !0 && !(await s("new-agent"))) return !1;
      const it = performance.now();
      Je?.shouldResetFocusedTile !== !0 && H.beginContext(uh, "new_agent_surface", it), O.clearPendingPluginPromptActivation(), Je?.shouldResetFocusedTile === !0 ? w(void 0) : w(Je?.pendingPrompt);
      const rt = Je?.shouldOpenEditorPanel ?? !1,
        Ke = e?.status === "loaded" ? e.reference : void 0,
        nt = Je?.shouldResetFocusedTile !== !0 && Ke && DzI({
          emptyStateDraft: I.getEmptyStateDraft(),
          pendingPrompt: O.getSnapshot().pendingPrompt
        }) ? MzI({
          sourceMode: c(Ke),
          multitaskModeEnabled: !_xi(Ke.header)
        }) : void 0,
        ze = Je?.initialMode === "agent" ? void 0 : Je?.initialMode ?? nt;
      if (Je?.shouldResetFocusedTile === !0) {
        const xe = Ke?.header,
          lt = xe === void 0 || xe.source === "draft" ? xe?.targetEnvironment : tAi(xe.targetEnvironment);
        return (async () => {
          const He = GEt();
          H.beginContext(He, "new_agent_surface", it);
          const Ne = lt ?? I.getEmptyStateDraft().header.targetEnvironment;
          try {
            try {
              var tt = rno();
              const ot = tt.u(await I.getOrCreateTileDraft(He, {
                targetEnvironment: Ne
              }));
              l(ot), P.emit({
                type: "restoreDraftIntoFocusedTileRequested",
                payload: {
                  draftId: He
                }
              });
            } catch (ot) {
              tt.e = ot;
            } finally {
              tt.d();
            }
          } catch (ot) {
            Sr(ot);
          }
        })(), !1;
      }
      if (p(), Ke?.header.source !== "draft") {
        const xe = Je?.shouldSelectPromotedDraft !== !0,
          lt = Y.value;
        let He = !1;
        const Ne = I.createDraftFromEmptyState({
          remainOnEmptyState: xe,
          onCreated: tt => {
            He = !0, l(tt), Je?.shouldSelectPromotedDraft === !0 && (P.emit({
              type: "restoreDraftIntoFocusedTileRequested",
              payload: {
                draftId: tt.header.id
              }
            }), a(tt.header.id, {
              promoteEmptyStateDraft: !1,
              origin: {
                surface: "new-agent",
                startedAtMs: it
              }
            }));
          }
        });
        Je?.shouldSelectPromotedDraft === !0 && Ne.then(tt => {
          tt || He || !Y.isCurrent(lt) || (P.emit({
            type: "exitTilesetRequested"
          }), h());
        }), T(tt => tt + 1);
      }
      const ct = I.getEmptyStateDraft();
      ct.composerDataHandle.setData("isProject", !1), ct.composerDataHandle.setData("name", void 0), ct.composerDataHandle.setData("projectAppearance", void 0), Je?.pendingPluginConfirmPrefill !== void 0 ? h$_({
        composerDataHandle: ct.composerDataHandle,
        selectedPlugin: Je.pendingPluginConfirmPrefill.selectedPlugin,
        prefill: {
          prompt: Je.pendingPluginConfirmPrefill.prompt
        }
      }) : ct.composerDataHandle.data.pluginFlowState != null && ct.composerDataHandle.setData("pluginFlowState", null), (Ke || Je?.initialMode !== void 0) && (b(ze), A.setComposerUnifiedMode(ct.composerDataHandle, tAs(ze)));
      const ht = W.computePendingEditorPanelVisibility({
        shouldOpenEditorPanel: rt,
        resolvedAgentReference: n
      });
      return Je?.shouldSelectPromotedDraft !== !0 && P.emit({
        type: "exitTilesetRequested"
      }), M.setPreferredWorkspaceIdentifier(void 0), sag(I), Je?.shouldSelectPromotedDraft !== !0 && h(), ht;
    }, [M, I, P, A, s, Y, c, W, H, a, O, l, h, p, n, e, T, b, w]),
    oe = N5(async Je => {
      const it = await se(Je);
      return it && W.syncEditorPanelVisibility(it), it;
    }, [W, se]),
    le = N5(async Je => {
      const it = await se({
        ...(Je.shouldOpenEditorPanel ? {
          shouldOpenEditorPanel: !0
        } : {}),
        ...(Je.skipConfirmLeavingAutomations ? {
          skipConfirmLeavingAutomations: !0
        } : {}),
        ...(Je.shouldSelectPromotedDraft ? {
          shouldSelectPromotedDraft: !0
        } : {}),
        ...(Je.shouldResetFocusedTile ? {
          shouldResetFocusedTile: !0
        } : {}),
        ...(Je.initialMode ? {
          initialMode: Je.initialMode
        } : {}),
        ...(Je.pendingPrompt ? {
          pendingPrompt: Je.pendingPrompt
        } : {}),
        ...(Je.pendingPluginConfirmPrefill ? {
          pendingPluginConfirmPrefill: Je.pendingPluginConfirmPrefill
        } : {})
      });
      if (!it) return !1;
      const rt = Je.target,
        Ke = tce(rt);
      return k(void 0), I.updateDraftHeader(uh, Ke), S(nt => {
        if (!(Je.preservePendingOutputChannel !== !0 || !ru(rt))) return nt?.workspaceIdentifier.id === rt.id.id ? nt : void 0;
      }), ru(rt) && Je.recordPreferredWorkspace !== !1 && M.setPreferredWorkspaceIdentifier(rt.id), y(rt), W.syncEditorPanelVisibility(it), !0;
    }, [M, I, W, se, k, S, y]),
    ce = N5(async Je => {
      Je?.skipConfirmLeavingAutomations !== !0 && !(await s("new-agent")) || (Je?.shouldResetFocusedTile !== !0 && p(), await u(qau(e, I), async it => it === void 0 ? !!(await oe({
        ...Je,
        skipConfirmLeavingAutomations: !0
      })) : le({
        target: it,
        preservePendingOutputChannel: ru(it),
        recordPreferredWorkspace: !1,
        shouldOpenEditorPanel: Je?.shouldOpenEditorPanel,
        skipConfirmLeavingAutomations: !0,
        shouldSelectPromotedDraft: Je?.shouldSelectPromotedDraft,
        shouldResetFocusedTile: Je?.shouldResetFocusedTile,
        initialMode: Je?.initialMode,
        pendingPrompt: Je?.pendingPrompt,
        pendingPluginConfirmPrefill: Je?.pendingPluginConfirmPrefill
      }), {
        fallbackHeader: I.getEmptyStateDraft().header
      }));
    }, [I, s, oe, le, p, u, e]),
    ae = N5(async (Je, it) => {
      let Ke = it ? I.getAgentHeader(it) : void 0;
      if (!Ke && e?.status === "loaded" && (Ke = e.reference.header), !Ke && (e?.status === "loading" || e?.status === "error") && (Ke = I.getAgentHeader(e.agentId)), !Ke) {
        await ce(Je);
        return;
      }
      const nt = jAt(jX(Ke.targetEnvironment, i, U, Fk(Ke.trackedGitRepos.value)), Ke);
      await le({
        target: nt,
        preservePendingOutputChannel: ru(nt),
        shouldOpenEditorPanel: Je?.shouldOpenEditorPanel,
        skipConfirmLeavingAutomations: Je?.skipConfirmLeavingAutomations,
        initialMode: Je?.initialMode,
        pendingPrompt: Je?.pendingPrompt,
        pendingPluginConfirmPrefill: Je?.pendingPluginConfirmPrefill
      });
    }, [I, i, ce, le, e, U]),
    de = N5(Je => {
      g(), ce(Je);
    }, [ce, g]),
    ue = N5(async Je => {
      await ae({
        pendingPrompt: Je.mentions.length > 0 ? x6i(Je.mentions) : void 0
      }, Je.sourceAgentId);
    }, [ae]),
    pe = N5(async Je => {
      if (!(await s("new-agent"))) return;
      const it = Je.workspaceIdentifier;
      o({
        preservePendingOutputChannel: !0
      }), I.updateDraftHeader(uh, {
        type: "existing",
        environment: it
      }), M.setPreferredWorkspaceIdentifier(it), y(gZt(it, U)), S({
        workspaceIdentifier: it,
        outputChannelId: Je.outputChannelId
      }), await oe({
        shouldOpenEditorPanel: !0,
        skipConfirmLeavingAutomations: !0
      });
    }, [M, I, o, s, oe, U]),
    me = N5(async Je => {
      if (!(await s("new-agent"))) return;
      p();
      const it = jX({
          type: "existing",
          environment: Je.workspaceIdentifier
        }, i, U, void 0),
        rt = Je.presentation?.kind === "picker-with-files";
      await le({
        target: it,
        skipConfirmLeavingAutomations: !0,
        shouldOpenEditorPanel: rt
      }), rt && (await iA0(I.getEmptyStateDraft(), W));
    }, [I, i, s, le, W, p, U]),
    fe = N5(async Je => {
      (await s("new-agent")) && (p(), await le({
        target: WCx({
          repoUrls: Je.repoUrls,
          cloudProjects: i
        }),
        skipConfirmLeavingAutomations: !0
      }));
    }, [i, s, le, p]),
    be = N5(async Je => {
      (await s("new-agent")) && (o({
        preservePendingOutputChannel: !0
      }), I.updateDraftHeader(uh, {
        type: "existing",
        environment: Je.workspaceIdentifier
      }), M.setPreferredWorkspaceIdentifier(Je.workspaceIdentifier), y(gZt(Je.workspaceIdentifier, U)), k({
        workspaceIdentifier: Je.workspaceIdentifier,
        uriString: Je.uri,
        selection: Je.selection
      }), await oe({
        shouldOpenEditorPanel: !0,
        skipConfirmLeavingAutomations: !0
      }));
    }, [M, I, o, s, oe, U]),
    ge = N5(async Je => {
      if (!(await s("new-agent"))) return;
      o({
        preservePendingOutputChannel: !0
      }), Je.workspaceIdentifier !== void 0 && (I.updateDraftHeader(uh, {
        type: "existing",
        environment: Je.workspaceIdentifier
      }), M.setPreferredWorkspaceIdentifier(Je.workspaceIdentifier), y(gZt(Je.workspaceIdentifier, U))), await oe({
        shouldOpenEditorPanel: !0,
        skipConfirmLeavingAutomations: !0,
        pendingPrompt: {
          text: Je.text,
          richText: Je.richText
        }
      });
      const it = I.getEmptyStateDraft();
      A.setComposerUnifiedMode(it.composerDataHandle, "agent");
    }, [M, I, o, A, s, oe, U]),
    _e = N5(Je => {
      const it = Je.newAgentTargetSource ?? Je,
        rt = AXb(Je);
      if (rt) return IXb(mN(rt), Je.displayName);
      const Ke = zjb(it.headers);
      if (Ke) {
        const ze = jAt(jX(Ke.targetEnvironment, i, U, Fk(Ke.trackedGitRepos.value)), Ke);
        return IXb(ze, Je.displayName);
      }
      const nt = it.projects[0];
      if (nt) {
        if (nt.type === "repo") {
          const ze = UAt({
            repoUrls: nt.repoUrls,
            cloudProjects: i,
            displayName: nt.name
          });
          return ze === void 0 ? void 0 : {
            ...ze,
            startTargetSelection: "repos"
          };
        }
        return mN(nt);
      }
    }, [i, U]),
    Ee = N5(async (Je, it) => {
      try {
        var rt = rno();
        const nt = rt.u(await I.createSidebarDraft(Je, {
          retainEmptyStateWorkspace: !0,
          modelConfig: it
        })).header.id;
        try {
          await G.openChatPopout(nt);
        } catch (ze) {
          throw await I.discardDraftIfEmpty(nt), ze;
        }
        return !0;
      } catch (Ke) {
        rt.e = Ke;
      } finally {
        rt.d();
      }
    }, [I, G]),
    ye = N5(Je => {
      const it = I.getEmptyStateDraft(),
        rt = _() ?? it.header.targetEnvironment,
        Ke = it.composerDataHandle.data.modelConfig,
        nt = Je === void 0 ? rt : tce(Je),
        ze = nt.type === rt.type && !vlt(Ke) ? Ke : void 0;
      return Ee(nt, ze);
    }, [I, _, Ee]),
    Te = N5(async () => {
      const Je = _() === void 0 ? I.getEmptyStateDraft().header : void 0;
      await u(qau(e, I), ye, {
        fallbackHeader: Je
      });
    }, [I, _, ye, u, e]),
    Ce = N5(async (Je, it) => {
      const rt = it === "new-window";
      if (!rt && !(await s("new-agent"))) return;
      const Ke = performance.now(),
        nt = JCx({
          section: Je,
          target: _e(Je),
          newProjectAvailable: d
        }),
        ze = async ht => {
          if (Je.displayName === "Home" && Je.subtitle === void 0 && pZt(ht) && Q.noteNewProjectRuntime("local"), rt) return Ee(tce(ht));
          H.beginContext(uh, "new_agent_surface", Ke);
          const xe = tce(ht);
          let lt;
          await I.createDraftFromEmptyState({
            onCreated: ot => {
              lt = ot.header.id, l(ot);
            }
          });
          let He, Ne;
          if (lt !== void 0) I.updateDraftHeader(lt, xe, {
            reseedModelConfigOnSurfaceChange: !0
          }), T(ot => ot + 1), Ne = lt;else {
            const ot = await I.createSidebarDraft(xe);
            He = ot, Ne = ot.header.id;
          }
          return f(Ne), y(void 0), ru(ht) ? S(ot => ot?.workspaceIdentifier.id === ht.id.id ? ot : void 0) : S(void 0), (await a(Ne, {
            promoteEmptyStateDraft: !1,
            preservePendingOutputChannel: !0,
            origin: {
              surface: "new-agent",
              startedAtMs: Ke
            }
          })) ? (P.emit({
            type: "exitTilesetRequested"
          }), He?.dispose(), !0) : (H.clearContext(uh), await I.discardDraftIfEmpty(Ne), He?.dispose(), !1);
        },
        ct = async ht => {
          const xe = ht ?? nt;
          return xe ? ze(xe) : rt ? ye(void 0) : !!(await oe({
            skipConfirmLeavingAutomations: !0
          }));
        };
      if (MGb(Je.id)) {
        await u(qau(e, I), ct, {
          fallbackHeader: I.getEmptyStateDraft().header
        });
        return;
      }
      if (xXb(Je)) {
        await ct(void 0);
        return;
      }
      if (Je.kind === "project" && !eTx(Je)) {
        const ht = Je.newAgentTargetSource ?? Je,
          xe = zjb(ht.headers);
        if (xe !== void 0) {
          const lt = QCx(xe, N);
          await u(xe, He => ct(He !== void 0 && !NPs(ZCx(He, N), lt) ? nt : He));
          return;
        }
      }
      nt ? await ze(nt) : rt ? await ye(void 0) : await oe();
    }, [I, P, s, oe, Q, N, H, d, a, Ee, ye, l, f, _e, u, e, T, S, y]),
    De = N5(Je => Ce(Je, "main-window"), [Ce]),
    Re = N5(Je => Ce(Je, "new-window"), [Ce]),
    Me = XCx(!1),
    Fe = N5(Je => {
      K.getActiveAgentId() === Je && a(void 0, {
        promoteEmptyStateDraft: !1
      });
    }, [K, a]),
    we = N5(async Je => {
      (await a(Je, {
        promoteEmptyStateDraft: !1
      })) && P.emit({
        type: "exitTilesetRequested"
      });
    }, [P, a]),
    $e = N5(Je => {
      Je !== void 0 && $.recordRowClick();
      const it = {
        createAttemptId: xi(),
        createAttemptStartedAtMs: Date.now(),
        projectCount: lUi(I.agents.value)
      };
      return j.trackEvent("glass.projects.new_project_clicked", {
        createAttemptId: it.createAttemptId,
        projectCount: it.projectCount,
        entryPoint: Je === void 0 ? "new_project_button" : "staged_row"
      }), it;
    }, [I, j, $]),
    Le = N5((Je, it) => !re || Me.current || z.isOpen("create-project") ? Promise.resolve(void 0) : (Me.current = !0, (it?.leavingConfirmed ? Promise.resolve(!0) : s("new-agent")).then(async rt => {
      if (!rt) return;
      const Ke = it?.attempt ?? $e(Je);
      return z.openModal("create-project", {
        createAttemptId: Ke.createAttemptId,
        createAttemptStartedAtMs: Ke.createAttemptStartedAtMs,
        projectCount: Ke.projectCount,
        sourceAgentId: e?.agentId,
        stagedProject: Je,
        onCreated: we,
        onCreateFailedAfterClose: Fe
      }), Ke;
    }).catch(rt => {
      Sr(rt);
    }).finally(() => {
      Me.current = !1;
    })), [s, Fe, z, re, we, e, $e]),
    qe = N5(async () => {
      Me.current = !0;
      try {
        try {
          var Je = rno();
          if (!(await s("new-agent"))) return;
          const it = $e(void 0);
          let rt, Ke;
          try {
            rt = Q.buildNoRepoProjectRequest({
              homeWorkspaceIdentifier: ie,
              dashboardUserId: ee.applicationUserPersistentStorage.dashboardUserId,
              firstProjectOnboardingEnabled: R_c(X),
              forceFirstProjectExperience: X.checkFeatureGate("dev_only_force_first_project_experience", {
                disableExposureLog: !0
              }),
              existingProjectCount: it.projectCount
            }), Ke = await I.createAgent(rt.request.text, rt.request.environment, {
              ...rt.request.options,
              onCreateFailed: (ze, ct, ht) => {
                Q.notifyProjectCreateFailed(ht ?? NNn, ct), Fe(ze);
              },
              onCreateCancelled: Fe
            });
          } catch (ze) {
            Sr(ze), Q.notifyProjectCreateFailed(dHg(ze), ze);
            return;
          }
          const nt = Je.u(Ke);
          j.trackEvent("glass.projects.created", {
            projectId: nt.header.id,
            ...nyc({
              target: rt.target,
              createOptions: rt.request.options,
              stagedProject: void 0,
              hasCustomName: !1,
              hasCustomAppearance: !1
            }),
            createAttemptId: it.createAttemptId
          }), uUi(nt.header.id, "waiting"), await we(nt.header.id);
        } catch (it) {
          Je.e = it;
        } finally {
          Je.d();
        }
      } catch (it) {
        Sr(it);
      } finally {
        Me.current = !1;
      }
    }, [I, j, s, Fe, X, Q, ie, ee, we, $e]),
    Ue = N5(() => {
      if (!(!re || Me.current || z.isOpen("create-project"))) {
        if (X.checkFeatureGate("glass_projects_instant_create", {
          disableExposureLog: !1
        })) {
          qe();
          return;
        }
        Le(void 0);
      }
    }, [qe, X, z, Le, re]),
    Pe = N5(async Je => {
      let it = !1;
      const rt = async xe => {
        if (nt(), xe.instantCreate === "fell_back_create_failed") {
          const He = await Le(Je, {
            attempt: xe.attempt,
            leavingConfirmed: it
          });
          return He === void 0 && $.notifyCreateFailed(xe.error, xe.userFacingMessage), {
            kind: "routed",
            instantCreate: "fell_back_create_failed",
            openedDialog: He !== void 0,
            errorClass: UFC(xe.error),
            createAttemptId: xe.attempt.createAttemptId
          };
        }
        const lt = await Le(Je, {
          leavingConfirmed: it
        });
        return lt === void 0 ? {
          kind: "refused"
        } : {
          kind: "routed",
          instantCreate: "fell_back_target",
          openedDialog: !0,
          createAttemptId: lt.createAttemptId
        };
      };
      Me.current = !0;
      let Ke = !0;
      const nt = () => {
        Ke && (Ke = !1, Me.current = !1);
      };
      let ze, ct;
      try {
        const xe = await BFC({
          row: Je,
          listedEnvironments: r,
          fetchEnvironment: bt => $.getEnvironment(bt)
        });
        if (xe.kind === "fallback") return await rt({
          instantCreate: "fell_back_target"
        });
        if (!(await s("new-agent"))) return {
          kind: "refused"
        };
        if (it = !0, !$.isListed(Je.bcId)) return {
          kind: "refused"
        };
        const lt = U4n({
            selectedTarget: xe.target,
            selfHostedAvailable: te.selfHostedAvailable,
            remoteControlAvailable: te.remoteControlAvailable,
            homeWorkspaceIdentifier: ie
          }),
          He = $.instantCreateModelConfig(lt.environment);
        ct = $e(Je);
        const Ne = new ayc(j, {
            createAttemptId: ct.createAttemptId,
            projectCount: ct.projectCount
          }),
          tt = tyc({
            submitContext: lt,
            modelConfig: He,
            projectName: Je.name.trim(),
            projectAppearance: Je.appearance,
            stagedProjectId: Je.bcId,
            dashboardUserId: ee.applicationUserPersistentStorage.dashboardUserId,
            firstProjectOnboardingEnabled: R_c(X),
            forceFirstProjectExperience: X.checkFeatureGate("dev_only_force_first_project_experience", {
              disableExposureLog: !0
            }),
            existingProjectCount: ct.projectCount
          }),
          ot = Ybc(Je, xe.target),
          gt = new df(),
          pt = bt => {
            gt.complete(bt), $.recordPromote(bt.outcome, ot, "instant"), $.relist();
          };
        try {
          ze = await I.createAgent(tt.text, tt.environment, {
            ...tt.options,
            onCreateSucceeded: () => pt({
              outcome: "created"
            }),
            onCreateFailed: (bt, It, Et) => {
              pt(Bh_(It) ? {
                outcome: "gone"
              } : {
                outcome: "failed",
                error: It,
                userFacingMessage: Et
              }), Fe(bt);
            },
            onCreateCancelled: bt => {
              pt({
                outcome: "cancelled"
              }), Fe(bt);
            }
          });
        } catch (bt) {
          return Sr(bt), await rt({
            instantCreate: "fell_back_create_failed",
            error: bt,
            userFacingMessage: void 0,
            attempt: ct
          });
        }
        try {
          var ht = rno();
          const bt = ht.u(ze);
          Ne.trackCreated({
            projectId: bt.header.id,
            ...nyc({
              target: xe.target,
              createOptions: tt.options,
              stagedProject: Je,
              hasCustomName: !0,
              hasCustomAppearance: !0
            }),
            instantCreate: !0
          });
          try {
            uUi(bt.header.id, "waiting"), await we(bt.header.id);
          } catch (It) {
            Sr(It);
          }
        } catch (bt) {
          ht.e = bt;
        } finally {
          ht.d();
        }
        nt();
        const mt = await gt.p;
        switch (mt.outcome) {
          case "created":
          case "cancelled":
            return {
              kind: "routed",
              instantCreate: "bypassed",
              openedDialog: !1,
              createAttemptId: ct.createAttemptId
            };
          case "gone":
            return $.notifyStagedProjectGone(), {
              kind: "routed",
              instantCreate: "fell_back_gone",
              openedDialog: !1,
              createAttemptId: ct.createAttemptId
            };
          case "failed":
            return await rt({
              instantCreate: "fell_back_create_failed",
              error: mt.error,
              userFacingMessage: mt.userFacingMessage,
              attempt: ct
            });
        }
      } catch (xe) {
        return Sr(xe), ct === void 0 ? await rt({
          instantCreate: "fell_back_target"
        }) : ze !== void 0 ? {
          kind: "routed",
          instantCreate: "bypassed",
          openedDialog: !1,
          createAttemptId: ct.createAttemptId
        } : await rt({
          instantCreate: "fell_back_create_failed",
          error: xe,
          userFacingMessage: void 0,
          attempt: ct
        });
      } finally {
        nt();
      }
    }, [I, j, s, Fe, X, ie, r, Le, te, ee, we, $, $e]),
    Oe = N5(async Je => {
      if (!re || Me.current || z.isOpen("create-project")) return {
        kind: "refused"
      };
      const it = Je.instantCreateEligible ? $.isInstantCreateEnabled() ? void 0 : "gate_off" : "ineligible";
      if (it !== void 0) {
        const rt = await Le(Je);
        return rt === void 0 ? {
          kind: "refused"
        } : {
          kind: "routed",
          instantCreate: it,
          openedDialog: !0,
          createAttemptId: rt.createAttemptId
        };
      }
      return Pe(Je);
    }, [Pe, z, Le, re, $]);
  return du("newAgentRequested", de), du("newProjectRequested", Ue), du("newAgentWithWorkspaceTargetRequested", me), du("newAgentWithCloudTargetRequested", fe), du("newAgentWithContextRequested", ue), du("openMcpOutputInNewWorkspaceRequested", pe), du("openExternalFileInEmptyWorkspaceRequested", be), du("bugbotGlassEmptyDraftHandoffRequested", ge), {
    createNewAgentWithPreferredDefault: ce,
    onNewAgent: de,
    onNewProjectAgent: Ue,
    onCreateProjectFromStagedRow: Oe,
    onNewAgentInWorkspace: De,
    onNewAgentInNewWindow: Te,
    onNewAgentInWorkspaceInNewWindow: Re
  };
}
E(), Xn(), mp(), Hu(), imn(), g_(), eXt(), Hl(), ul(), j$f(), vb(), oS(), zat(), ZB(), gv(), Ss(), Jy(), bs();
import { startTransition as nTx, useCallback as gNe, useEffect as _an, useLayoutEffect as jJi, useRef as EIe, useState as iTx } from "./react-runtime/react/esm-index-production.js";
dEe(), Dp(), Dw(), B6s(), xce(), ire(), Cu(), U7i(), E(), Ve(), Un(), kt(), Ja(), jm(), ul(), oS(), Ss(), Jy(), NA(), Rs(), bs(), qf(), fu();
var RXb = gl("glassApplicationOpenRecentComposerModelSwitchService"),
  zau = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this.agentRepositoryService = n, this.coordinator = this._register(new VIb(t, e, i, r, s, o, a, l, c, {
        surface: "glass",
        whenRecentComposersReady: () => this.agentRepositoryService.whenLocalAgentScanComplete,
        getRecentComposerHeaders: () => this.agentRepositoryService.agents.value.map(rTx),
        getVisibleComposerId: () => this.visibleComposerId,
        getNewChatComposer: () => {
          const u = this.agentRepositoryService.getEmptyStateDraft();
          return {
            composerId: u.header.id,
            composerDataHandle: u.composerDataHandle
          };
        },
        loadComposer: async u => {
          const d = this.agentRepositoryService.getAgent(u);
          return d === void 0 ? void 0 : {
            composerDataHandle: d.composerDataHandle,
            dispose: () => d.dispose()
          };
        }
      }));
    }
    setVisibleComposerId(t) {
      this.visibleComposerId = t;
    }
    applyPendingSwitch(t) {
      this.coordinator.applyPendingSwitch(t.header.id, t.composerDataHandle);
    }
  };
zau = Ae([F(0, Vu), F(1, ia), F(2, oa), F(3, ts), F(4, Pr), F(5, LE), F(6, fb), F(7, Om), F(8, Zr), F(9, qh)], zau);
function rTx(t) {
  return {
    id: t.id,
    isArchived: t.isArchived.value,
    isLocal: (t.source === "local" || t.source === "draft") && !lN(t.id) && !tTe(t.id),
    isSubagent: t.subagentParentId !== void 0,
    lastUpdatedAt: t.lastUpdatedAt.value
  };
}
Cn(RXb, zau, 0, 1), dx(), Mee(), RR(), Fb(), Bm(), o5n(), E(), mp(), bi();
var sTx = [150, 300, 600, 1200],
  oTx = 8e3;
function aTx({
  agentId: t,
  failedAttempts: e,
  elapsedMs: n,
  error: i
}) {
  if (!wc(t)) return {
    kind: "give-up",
    reason: "not-retryable"
  };
  if (Ra(i)) return {
    kind: "give-up",
    reason: "cancelled"
  };
  const r = sTx[e - 1];
  return r === void 0 ? {
    kind: "give-up",
    reason: "attempts-exhausted"
  } : n + r >= oTx ? {
    kind: "give-up",
    reason: "budget-exhausted"
  } : {
    kind: "retry",
    delayMs: r
  };
}
k1(), HPt(), F0(), kd(), Yn(), yZv();
function sno(t) {
  return t !== void 0 && t !== uh;
}
function Vau(t, e) {
  t.setData("selectedSubComposerId", e === null ? void 0 : e);
}
function PXb(t, e) {
  const n = t.get(e);
  if (n !== void 0) return t.delete(e), n.desired;
}
function lTx(t) {
  if (t?.selectedSubComposerId !== void 0) return t.selectedSubComposerId;
  if (t?.resetSelectedSubagent === !0) return null;
}
function Kau(t) {
  t?.status === "loaded" && (t.reference.composerDataHandle.setData("lastFocusedBubbleId", void 0), t.reference.composerDataHandle.setData("selectedBubbleId", void 0));
}
function cTx(t) {
  const {
    agentId: e,
    existingAgent: n,
    desiredNestedSelection: i,
    setSelectedAgent: r,
    isStale: s
  } = t;
  let o = !1;
  try {
    i !== void 0 && Vau(n.composerDataHandle, i);
    const a = {
      status: "loaded",
      agentId: e,
      reference: n
    };
    r(s === void 0 ? a : l => s() ? l : a), o = !0;
  } finally {
    o || n.dispose();
  }
}
function MXb(t, e) {
  for (const n of [...t]) n !== e && (t.delete(n), n.dispose());
}