function F$b(t, e) {
  const n = L$b(Jt, {
    as: "p",
    color: "secondary",
    size: "sm",
    children: [t, e ? L$b(BYI, {
      children: [" ", N$b(Fn, {
        tone: "accent",
        frame: "content",
        onClick: e,
        size: "sm",
        variant: "text",
        children: "Learn more"
      })]
    }) : null]
  });
  return e ? n : N$b(to, {
    children: n
  });
}
function jYI(t) {
  const e = LYI(41),
    {
      cloudAvailability: n,
      experimentEligible: i,
      isCloudTargetSelected: r,
      onConnectGitHub: s
    } = t,
    o = i === void 0 ? !0 : i,
    a = Qe(eb),
    {
      closeModal: l,
      openModal: c
    } = wee(),
    u = FYI(!1);
  let d;
  e[0] !== n || e[1] !== r ? (d = kNC(n, r), e[0] = n, e[1] = r, e[2] = d) : d = e[2];
  const h = d,
    p = n.status === "repo_not_accessible",
    f = n.status === "needs_github_connect",
    g = dJt(O$b, "variant"),
    _ = dOn(O$b, "enabled", o && h),
    b = LKe(UYI, "variant", _);
  let y;
  e[3] !== b ? (y = wNC(b), e[3] = b, e[4] = y) : y = e[4];
  const S = y;
  let k;
  e[5] !== b ? (k = CNC(b), e[5] = b, e[6] = k) : k = e[6];
  const w = k;
  let T;
  e[7] !== a ? (T = () => {
    a.open(G_c, {
      openExternal: !0
    });
  }, e[7] = a, e[8] = T) : T = e[8];
  const I = T;
  let A;
  e[9] !== s ? (A = async () => {
    u.current = !0, await s();
  }, e[9] = s, e[10] = A) : A = e[10];
  const P = A;
  let M;
  e[11] !== n || e[12] !== w || e[13] !== S || e[14] !== f || e[15] !== p || e[16] !== c || e[17] !== P ? (M = () => {
    if (!W_c(n)) return;
    const Y = Ten(n);
    if (Y === void 0) return;
    if (p ? S.skipModal : f ? w.skipModal : !1) {
      P();
      return;
    }
    const X = T3s(Y),
      ee = p ? {
        title: S.modal.title,
        connectLabel: S.modal.connectLabel,
        repoAccessByline: S.modal.byline,
        learnMoreUrl: S.modal.learnMore ? G_c : void 0
      } : f ? {
        title: w.modal.title,
        connectLabel: w.modal.connectLabel,
        ...(w.modal.description !== void 0 ? {
          description: w.modal.description
        } : {})
      } : {};
    c("github-connect", {
      ...X,
      ...ee,
      onClose: () => {
        u.current = !1;
      },
      onConnectGithub: () => P()
    });
  }, e[11] = n, e[12] = w, e[13] = S, e[14] = f, e[15] = p, e[16] = c, e[17] = P, e[18] = M) : M = e[18];
  const N = M;
  let O, U;
  if (e[19] !== l || e[20] !== n.status ? (O = () => {
    !u.current || n.status !== "available" || (u.current = !1, l("github-connect"));
  }, U = [n.status, l], e[19] = l, e[20] = n.status, e[21] = O, e[22] = U) : (O = e[21], U = e[22]), OYI(O, U), !_ || !h) return null;
  let j;
  e[23] !== n || e[24] !== w || e[25] !== S || e[26] !== f || e[27] !== p ? (j = p ? S.pillLabel : f ? w.pillLabel : tu_(n), e[23] = n, e[24] = w, e[25] = S, e[26] = f, e[27] = p, e[28] = j) : j = e[28];
  const $ = j;
  let H;
  e[29] !== w || e[30] !== S || e[31] !== I || e[32] !== f || e[33] !== p ? (H = p ? S.tooltipText ? F$b(S.tooltipText, S.tooltipLearnMore ? I : void 0) : void 0 : f && w.tooltipText ? F$b(w.tooltipText) : void 0, e[29] = w, e[30] = S, e[31] = I, e[32] = f, e[33] = p, e[34] = H) : H = e[34];
  const W = H,
    z = p || g === "primary" ? "primary" : "default",
    K = p && S.tooltipText !== void 0 && !!S.tooltipLearnMore;
  let G;
  return e[35] !== N || e[36] !== $ || e[37] !== K || e[38] !== W || e[39] !== z ? (G = {
    icon: "github",
    label: $,
    onClick: N,
    treatment: z,
    tooltipContent: W,
    tooltipIsPreviewCard: K
  }, e[35] = N, e[36] = $, e[37] = K, e[38] = W, e[39] = z, e[40] = G) : G = e[40], G;
}
E(), Rt(), Xn(), bi(), VJ(), Ja(), wu(), pJ(), $4e(), WG(), bAs(), sVe(), OM(), pfs(), oS(), gv(), Ss(), Jy(), NA(), bs(), qf(), BT(), zd();
import { useCallback as GNt, useEffect as Fru, useMemo as $YI, useRef as Bru, useState as B$b } from "./react-runtime/react/esm-index-production.js";
E();
function HYI(t, e) {
  let n;
  return {
    clear() {
      n = t();
    },
    restore() {
      if (n === void 0) return;
      const i = n;
      n = void 0, e(i);
    }
  };
}
CL(), o6(), d8i(), ZKv(), HM(), HPt(), F0(), GPt(), zYe(), Yn(), r6(), hee(), mBi(), Gme(), e3e(), z7n(), xc(), dy(), Ice(), a5c(), fu(), a3(), Sd(), wce(), eVl(), UE(), Zuc(), DBe(), gzv(), QBn(), m7(), Rpc(), G6i(), wzv(), mm(), Hbc(), E(), bi(), JDn(), s5c(), E();
function U$b(t) {
  const {
      message: e,
      prompt: n
    } = t,
    i = e.trim(),
    r = n.trim();
  if (r.length === 0) return !1;
  if (i === r) return !0;
  if (!i.startsWith(r)) return !1;
  const s = i.charAt(r.length);
  return !/[\p{L}\p{N}]/u.test(s);
}
function WYI(t) {
  const {
      message: e,
      pendingIntentService: n
    } = t,
    i = n.getPendingPluginPromptActivation();
  if (i === void 0 || U$b({
    message: e,
    prompt: i.prompt
  })) return i;
  n.clearPendingPluginPromptActivation(i);
}
async function GYI(t) {
  return Promise.race([t, Promise.resolve(!1)]);
}
function qYI(t) {
  const {
    activation: e,
    message: n,
    pluginReadyForCreate: i,
    pendingIntentService: r,
    recommendedActionsService: s,
    analyticsService: o
  } = t;
  r.clearPendingPluginPromptActivation(e);
  const a = e.recommendedAction;
  if (a === void 0 || !i || !U$b({
    message: n,
    prompt: e.prompt
  })) return;
  const {
      actionId: l,
      actionKind: c,
      pluginName: u,
      pluginId: d
    } = a,
    h = s.getCurrentCacheIdentity();
  s.completeRecommendedAction(new p3l({
    actionId: l
  })).then(() => {
    h !== void 0 && toE({
      identity: h,
      actionId: l
    });
    const p = {
      actionId: l,
      actionKind: c,
      ...(u !== void 0 ? {
        pluginName: u
      } : {}),
      ...(d !== void 0 ? {
        pluginId: d
      } : {})
    };
    o.trackEvent("glass.empty_state.recommended_action.completed", p);
  }).catch(Sr);
}
OUi(), d4v(), j4n();
var zYI = 15e3,
  j$b = {
    kind: "ineligible"
  };
function VYI({
  moveToCloud: t,
  canHandleMoveToCloud: e
}) {
  switch (t.kind) {
    case "ineligible":
      return t;
    case "eligible":
      return {
        kind: "eligible",
        offered: t.offered && e
      };
    default:
      return t;
  }
}
function $$b({
  selectedTarget: t,
  pendingNewProject: e,
  selfHostedAvailable: n,
  remoteControlAvailable: i,
  selectedTargetBranchName: r,
  defaultBranchesByRepo: s,
  resolvedDefaultBranchesByRepo: o,
  reposNeedingMismatchGate: a,
  branchMismatchMoveToCloud: l = j$b,
  onBranchMismatchMoveToCloud: c,
  emptyStateSupportsPromptAttachments: u,
  draftAgent: d,
  selectedDraftId: h,
  resetDraftInputVersion: p,
  selectedMode: f,
  onSelectAgent: g,
  images: _,
  waitForPendingImagePersists: b,
  getCloudDocumentFiles: y,
  getLocalDocumentFileSelections: S,
  clearCloudDocumentFiles: k,
  restoreCloudDocumentFiles: w,
  promptInputRef: T,
  clearPromptAttachments: I,
  discardPendingDraft: A,
  stopVoice: P,
  recordSelectedTargetBranch: M,
  recordAllSelectedTargetBranches: N,
  setEmptyStatePostInstallPlugin: O,
  setOptimisticPluginFlowState: U
}) {
  const {
      workspace: j
    } = ox(),
    {
      homeWorkspaceIdentifier: $
    } = $Pt(),
    H = s6(d, Oc.Composer),
    W = jo(H),
    {
      mutateAsync: z
    } = Ah_(j),
    K = $YI(() => new t0l({
      composerDataHandle: d.composerDataHandle,
      workspaceFactory: d.workspaceFactory
    }), [d]);
  Fru(() => () => K.dispose(), [K]);
  const G = cre(),
    Y = Qe(Zr),
    Q = Qe(el),
    X = Qe(Pr),
    ee = Qe(cK);
  QKv(d.composerDataHandle);
  const te = Qe(K4e),
    ie = Qe(LE),
    re = Qe(fb),
    se = Qe(Jp),
    oe = Qe(SEe),
    le = Qe(Om),
    ce = Qe(Vu),
    ae = qO(ce, "modelNudgesEnabled") ?? !0,
    de = GNt(() => Lh(ce, "modelNudgesEnabled"), [ce]),
    ue = JS(),
    pe = Qe(dh),
    me = Qe(ia),
    fe = Qe(LP),
    be = Qe(Ece),
    ge = Qe(KGi),
    _e = Qe(Yin),
    Ee = jh(HG),
    [ye, Te] = B$b(!1),
    Ce = Bru(!1),
    De = Bru(!1),
    Re = WPt(),
    {
      authId: Me
    } = fN(),
    Fe = Jbc(o.length > 0 ? o : r),
    we = `${h}:${p ?? 0}`,
    [$e, Le] = B$b(() => ({
      sessionKey: we,
      selection: eyc(t),
      branchKey: Fe
    }));
  $e.sessionKey !== we ? Le({
    sessionKey: we,
    selection: eyc(t),
    branchKey: Fe
  }) : $e.branchKey === void 0 && Fe !== void 0 && Le({
    ...$e,
    branchKey: Fe
  });
  const qe = GNt(() => Ce.current ? De.current ? (De.current = !1, !0) : !1 : (Ce.current = !0, Te(!0), !0), []),
    Ue = GNt(() => {
      De.current = !1, Ce.current = !1, Te(!1);
    }, []),
    Pe = GNt(() => {
      De.current && Ue();
    }, [Ue]),
    Oe = GNt(() => {
      T.current?.clear(), A();
    }, [A, T]),
    Je = Bru(void 0),
    it = `${h}:${p ?? 0}`,
    rt = GNt(() => ult(G, h, ze => ze.composerDataHandle), [G, h]);
  Fru(() => {
    if (ae) return;
    const ze = UB(d.composerDataHandle)?.pendingModelNudge;
    ze !== void 0 && !GRi(ze.experimentName) && d.composerDataHandle.setData("pendingModelNudge", void 0);
  }, [d, ae]), Fru(() => {
    const ze = js0({
      getComposerDataHandle: rt,
      agentClientService: te,
      adminSettingsService: re,
      aiSettingsService: ie,
      analyticsService: Y,
      getModelNudgesEnabled: de,
      modelConfigService: le,
      userSettings: me.applicationUserPersistentStorage,
      onUnexpectedError: Sr
    });
    return Je.current = {
      key: it,
      prefetch: ze
    }, () => {
      ze.dispose();
    };
  }, [te, re, ie, Y, it, de, rt, ae, le, me]);
  const Ke = GNt(async () => {
    const ze = d.composerDataHandle,
      ct = Je.current;
    return cJw(ze, le, ct?.key === it ? ct.prefetch : void 0);
  }, [d, it, le]);
  return {
    handleSubmit: GNt(async ze => {
      const ct = ze.byVoice,
        ht = d.composerDataHandle,
        xe = u && (ht.data.context?.selectedVideos?.length ?? 0) > 0,
        lt = Eh_({
          pendingNewProject: e,
          selectedTarget: t
        }),
        He = J5C(S(ze.mentions), ze.mentions, b1s(W.current, J_)),
        Ne = (lt ? ze.text ?? "" : jew(ze.text ?? "", ze.mentions, He)).trim();
      if (!lt && $ew(ze.commands)) {
        Pe(), Q.notify({
          severity: ii.Warning,
          message: "Plugin skills selected for Cloud can't run in this environment. Remove them or switch back to Cloud.",
          id: lm.cloudPluginSkillLocalRetarget,
          toastDurationMs: 6e3,
          closeNotificationOnToastDismiss: !0
        });
        return;
      }
      const tt = ee.prepareRequestedSubmission(d, {
          text: Ne,
          richText: ze.richText
        }),
        ot = tt ? i9v(ze, tt.turn) : ze;
      if (!Juc(ot, {
        imageCount: _.length,
        videoCount: xe ? 1 : 0,
        blockAttachmentOnlySubmit: lt
      })) {
        Pe();
        return;
      }
      if (lt && !fzv({
        text: ot.text ?? "",
        imageCount: _.length
      })) {
        Pe();
        return;
      }
      W.current !== void 0 && EJv(W.current);
      const pt = ht.data.pluginFlowState;
      if (pt) {
        Pe(), pt.step === "pending" && pt.selectedPlugin && (U?.({
          step: "confirm",
          action: pt.action,
          selectedPlugin: pt.selectedPlugin
        }), ht.setData("pluginFlowState", {
          step: "confirm",
          action: pt.action,
          selectedPlugin: pt.selectedPlugin
        }));
        return;
      }
      P(), O(null), _.length > 0 && (await b());
      const mt = _.map(Bn => Bn.file),
        bt = y(ze.mentions),
        It = Z9_(lt ? bt : []);
      It.rejectedFiles.length > 0 && XBn(Q, "too_large"), It.unsupportedFiles.length > 0 && XBn(Q, "unsupported_type");
      const Et = It.eligibleDocuments,
        Tt = BLn(ht.data.context, ze.commands, ze.mentions),
        Gt = new Set(He.map(Bn => Bn.uuid)),
        jt = (Tt.context.fileSelections ?? []).filter(Bn => !Gt.has(Bn.uuid ?? "")),
        Ft = lt ? jt : [...jt, ...He],
        Wt = Gt.size === 0 ? Tt.context : {
          ...Tt.context,
          fileSelections: Ft
        };
      Tt.hasBrowserMention && me.setApplicationUserPersistentStorage("lastBrowserConnectionMode", "editor");
      const nn = fOn(e !== void 0),
        tn = gOn(f, nn) ? "agent" : f ?? "agent",
        gn = Quc(ht.data, X, lt);
      let Tn = t;
      const In = e !== void 0 ? _e.getOrCreateNewRepositoryFlowId(h) : void 0;
      let en,
        wn = !1;
      if (e !== void 0) {
        const Bn = bHg(e, Re);
        switch (Bn.kind) {
          case "ogNoRepoLocal":
            Tn = fOi();
            break;
          case "ogNoRepoCloud":
            Tn = pKe();
            break;
          case "blocked":
            Pe(), gc_(Me), KNn(Q, Bn.message);
            return;
          case "originMint":
            try {
              const Hi = await _e.resolveNewProjectTarget({
                prompt: Ne,
                runtime: "cloud",
                draftId: h,
                namespace: Bn.namespace
              });
              Tn = Hi.target, wn = !0, Hi.kind === "cloud" && (en = Hi.seededEmptyRoot);
            } catch (Hi) {
              if (VVT(Hi)) Tn = pKe();else {
                const vi = KVT(Hi);
                vi || Sr(Hi), Pe(), KNn(Q, vi ? IBl : "Couldn't create the project. Please try again.");
                return;
              }
            }
            break;
          default:
            return Bn;
        }
      }
      let fn = U4n({
        selectedTarget: Tn,
        selfHostedAvailable: n,
        remoteControlAvailable: i,
        homeWorkspaceIdentifier: $
      });
      try {
        fn = await Ih_(fn, () => z({
          scope: "personal"
        }));
      } catch {
        Pe(), Q.notify({
          severity: ii.Error,
          message: "Couldn't set up the no-repository cloud environment. Try again.",
          toastDurationMs: 6e3,
          closeNotificationOnToastDismiss: !0
        });
        return;
      }
      const {
          selectedTargetBranchName: xn,
          defaultBranchesByRepo: di,
          reposNeedingMismatchGate: Vn
        } = eFC({
          isNewProjectSubmit: e !== void 0,
          selectedTargetBranchName: r,
          defaultBranchesByRepo: s,
          reposNeedingMismatchGate: a
        }),
        Ti = Moc(tt?.turn, {
          text: Ne,
          richText: ze.richText,
          images: mt,
          context: Wt
        }),
        hi = fn.environment.type === "new" ? bMr(Ti.context) : Ti.context,
        Ai = fn.destination?.type === "worktree" && fn.destination.target === "new";
      if (!qe()) return;
      const Ci = WYI({
          message: Ne,
          pendingIntentService: be
        }),
        un = Ci !== void 0 && (await Xd(Ci.pluginReady, zYI)) === !0;
      fn.destination?.type === "worktree" && t?.glassWorktreeMode && Y.trackEvent("git_worktree.create", {
        worktreeMode: t.glassWorktreeMode,
        submitEntry: ze.submitEntry ?? "keyboard",
        submitSource: "new_agent"
      }), t && !ru(t) && Y.trackEvent("glass.cloud_agent.submitted", {
        entrypoint: "empty_state"
      });
      const Ln = H4n(t),
        Jn = Y.privacyModeAllowsGitTelemetryInAnalytics(),
        Pi = s.length > 0 ? s : r,
        Mi = eyc(t);
      if (Y.trackEvent("glass.new_agent.submitted", {
        ...Qtn(t, {
          branchName: Pi,
          includeCodeIdentity: Jn
        }),
        isCloud: t !== void 0 && !ru(t),
        repoCount: Ln.repoCount,
        isMultiRepo: Ln.isMultiRepo,
        mode: tn ?? "agent",
        branchCount: s.length > 0 ? s.length : r !== void 0 ? 1 : 0,
        submitEntry: ze.submitEntry ?? "keyboard",
        repoChangedFromInitial: Mi.repoKey !== $e.selection.repoKey,
        branchChangedFromInitial: Jbc(Pi) !== $e.branchKey,
        runtimeChangedFromInitial: Mi.runtimeKind !== $e.selection.runtimeKind,
        ...(In !== void 0 ? {
          creationKind: "new_repository",
          newRepositoryFlowId: In
        } : ct !== void 0 ? {
          creationKind: "voice_call"
        } : {})
      }), tFC({
        submitCtx: fn,
        reposNeedingMismatchGateLength: Vn.length
      })) try {
        const Bn = await K.confirmInitialSubmitBranches({
          targets: Vn,
          moveToCloud: ct !== void 0 || tt !== void 0 ? j$b : VYI({
            moveToCloud: l,
            canHandleMoveToCloud: c !== void 0
          })
        });
        if (Bn === "cancelled") {
          tt?.markCancelled(), Ue();
          return;
        }
        if (Bn === "move-to-cloud") {
          if (c === void 0) {
            Sr(new Error("Branch-mismatch tray resolved move-to-cloud without a cloud re-target handler")), Ue();
            return;
          }
          c(ze) ? De.current = !0 : Ue();
          return;
        }
      } catch (Bn) {
        Sr(Bn), Ue();
        return;
      }
      const Nn = xe ? ht.data.context?.selectedVideos?.length ?? 0 : 0,
        Gn = ze.mentions.filter(Bn => (Bn.type === "file" || Bn.type === "folder" || Bn.type === "doc") && !Bn.uuid.startsWith("cloud-document:")).length;
      $dw(Y, {
        entrypoint: "empty_state",
        isCloud: lt,
        files: [...mt, ...Et],
        extraVideoCount: Nn,
        mentionCount: Gn
      });
      const Ei = await Ke();
      let Pn;
      try {
        A();
      } catch (Bn) {
        Sr(Bn), Ue();
        return;
      }
      const An = Ci !== void 0 && (un || (await GYI(Ci.pluginReady))),
        zn = () => {
          Ci !== void 0 && qYI({
            activation: Ci,
            message: Ne,
            pluginReadyForCreate: An,
            pendingIntentService: be,
            recommendedActionsService: ge,
            analyticsService: Y
          });
        },
        kn = HYI(() => k(ze.mentions), w),
        Di = jbc({
          submitCtx: fn,
          selectedDraftId: h,
          agentApprovalModeOverride: d.composerDataHandle.data.agentApprovalModeOverride,
          selectedTargetBranchName: xn,
          modelConfig: Ei,
          projectAgentCreation: !1,
          isCloudNewProjectSubmit: wn && lt,
          projectName: void 0,
          projectAppearance: void 0,
          dashboardUserId: me.applicationUserPersistentStorage.dashboardUserId,
          promptPreview: Ti.text,
          firstProjectOnboardingEnabled: !1
        }),
        on = Bn => {
          Ee?.moveAgent({
            fromAgentId: Bn,
            toAgentId: d.header.id
          });
        },
        Xt = {
          onCreateFailed: Bn => {
            on(Bn), kn.restore(), se.getActiveAgentId() === Bn && g(void 0, {
              promoteEmptyStateDraft: !1,
              preserveEmptyStateDraftOnClear: !0
            });
          },
          onCreated: Bn => {
            Ee?.moveAgent({
              fromAgentId: d.header.id,
              toAgentId: Bn.header.id
            }), Pn = Bn.header.id, di.length > 0 ? N?.() : xn && M?.(xn), rKl(Bn.header.id), Apc({
              draftAgentId: h,
              targetAgentId: Bn.header.id,
              tabPersistenceService: pe,
              layoutService: ue,
              selectAgent: Hi => {
                g(Hi, {
                  promoteEmptyStateDraft: !1
                });
              },
              consumeEmptyStateStep: Hi => {
                oe.consumeEmptyStateStep(Hi);
              }
            }), I(), kn.clear(), Oe();
          },
          onWorktreeSetupComplete: Bn => {
            zn(), Pn !== void 0 && Pn !== Bn.header.id && (rKl(Bn.header.id), Ee?.moveAgent({
              fromAgentId: Pn,
              toAgentId: Bn.header.id
            }), pe.scheduleDraftPromotion(Pn, Bn.header.id)), ue.persistEditorPanelVisibility(Bn.header.id);
            const Hi = se.getActiveAgentId(),
              vi = Hi === void 0 || Hi === Pn || Hi === uh;
            g(Bn.header.id, {
              promoteEmptyStateDraft: !1,
              preserveActiveAgent: !vi
            });
          }
        },
        vn = Bn => G.createAgent(Ti.text, fn.environment, {
          ...Di,
          context: hi,
          richText: Ti.richText,
          images: Ti.images,
          documents: Et,
          unifiedMode: tn,
          startedAsNewProject: wn ? !0 : void 0,
          newRepositoryFlowId: In,
          newProjectSeededEmptyRoot: en,
          ...gn,
          submitEventCtx: {
            entry: ze.submitEntry ?? "keyboard",
            source: "new_agent",
            submitRequestedAt: ze.submitRequestedAt
          },
          ...(di.length > 0 ? {
            defaultBranchesByRepo: di
          } : {}),
          ...(ct?.forceBubbleId === void 0 ? {} : {
            forceBubbleId: ct.forceBubbleId
          }),
          onCreateCancelled: Hi => {
            on(Hi), kn.restore();
          },
          onWorktreeSetupFailed: Hi => {
            on(Hi);
          },
          ...Bn
        }).catch(Hi => {
          Sr(Hi);
        }).finally(Ue),
        Hn = await ee.followDraftCreate({
          draftAgentId: d.header.id,
          submission: tt,
          callbacks: Xt,
          create: vn
        });
      if (!Hn) return;
      e !== void 0 && _e.clearDraft(h), Ai || zn();
      try {
        odc({
          data: ze,
          analyticsService: Y,
          experimentService: X
        });
        const Bn = u4v(Hn.header);
        Bn !== void 0 && fe.addProject(Bn);
      } catch (Bn) {
        throw Hn.dispose(), Bn;
      }
      const Rn = {
        agentId: Hn.header.id,
        agentName: Hn.header.name.value
      };
      return Hn.dispose(), Rn;
    }, [t, e, Re, Me, ee, _e, h, u, z, _, b, y, S, k, w, qe, Oe, Ue, Pe, P, I, A, d, W, ue, pe, me, M, N, r, s, a, l, c, K, $, G, Y, Q, $e, Ke, se, oe, X, fe, be, ge, g, f, n, i, O, U, Ee]),
    isCreatingAgent: ye,
    releaseAgentCreationHold: Pe,
    branchMismatchRequest: K.branchMismatchRequest
  };
}
Ohc(), j7i(), E(), eFi();
import { c as KYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function YYI(t) {
  const e = KYI(2);
  let n;
  return e[0] !== t ? (n = edv(t), e[0] = t, e[1] = n) : n = e[1], n;
}
E(), w_(), UE();
import { c as XYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QYI(t) {
  const e = XYI(3),
    {
      selectedTarget: n,
      workspaceMetadataService: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = () => {
    if (n === void 0 || !ru(n)) return;
    const o = i.getMetadata(n.id)?.workerId?.trim();
    return o === "" ? void 0 : o;
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  return Lp(i.onDidChangeMetadata, s);
}
E();
import { c as ZYI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as JYI } from "./react-runtime/react/esm-index-production.js";
function eXI(t) {
  const e = ZYI(7),
    {
      currentRuntimeKey: n,
      setSelectedTarget: i
    } = t,
    r = JYI(void 0);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = (h, p) => {
    r.current = {
      revertTo: h,
      cloudKey: p
    };
  }, e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] !== n || e[2] !== i ? (a = () => {
    const h = r.current;
    r.current = void 0, !(h === void 0 || h.cloudKey !== n) && i(h.revertTo);
  }, e[1] = n, e[2] = i, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = () => {
    r.current = void 0;
  }, e[4] = c) : c = e[4];
  const u = c;
  let d;
  return e[5] !== l ? (d = {
    rememberRuntimeBeforeSendToCloud: o,
    restoreRuntimeAfterAbandon: l,
    clearPendingRuntimeRevert: u
  }, e[5] = l, e[6] = d) : d = e[6], d;
}
hV_(), E(), k1(), W8_(), m7(), Yyc(), XH_(), nG_(), pDc();
import { c as H$b } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), s_(), HM(), zYe(), Yn(), z7n(), Bb(), m7();
import { c as W$b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tXI } from "./react-runtime/react/esm-index-production.js";
import { jsx as yHn, jsxs as G$b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nXI(t) {
  const e = W$b(6),
    {
      onGetStarted: n,
      visible: i
    } = t,
    r = i === void 0 ? !0 : i;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = G$b(gi.BannerContent, {
    children: [yHn(gi.BannerTitle, {
      children: xBl
    }), yHn(gi.BannerDescription, {
      children: yHg
    })]
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== n ? (o = G$b(gi.Banner, {
    children: [s, yHn(gi.BannerActions, {
      children: yHn(Fn, {
        variant: "primary",
        onClick: l => {
          l.stopPropagation(), n();
        },
        children: SHg
      })
    })]
  }), e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== o || e[4] !== r ? (a = yHn(gi.Root, {
    visible: r,
    children: o
  }), e[3] = o, e[4] = r, e[5] = a) : a = e[5], a;
}
function iXI(t) {
  const e = W$b(16),
    {
      draftId: n,
      setupReason: i,
      visible: r
    } = t,
    s = Qe(eb),
    o = Qe(Fv),
    a = Qe(Yin),
    {
      authId: l
    } = fN();
  let c, u;
  e[0] !== n || e[1] !== a || e[2] !== i || e[3] !== r ? (c = () => {
    r && a.trackOriginSetupTrayShown(n, i);
  }, u = [n, a, i, r], e[0] = n, e[1] = a, e[2] = i, e[3] = r, e[4] = c, e[5] = u) : (c = e[4], u = e[5]), tXI(c, u);
  let d;
  e[6] !== l || e[7] !== o || e[8] !== n || e[9] !== a || e[10] !== s || e[11] !== i ? (d = () => {
    a.trackOriginSetupTrayAction(n, i), XDC(l), s.open(gj0(o.getWebsiteUrl()), {
      openExternal: !0
    });
  }, e[6] = l, e[7] = o, e[8] = n, e[9] = a, e[10] = s, e[11] = i, e[12] = d) : d = e[12];
  const h = d;
  if (!r) return null;
  let p;
  return e[13] !== h || e[14] !== r ? (p = yHn(nXI, {
    onGetStarted: h,
    visible: r
  }), e[13] = h, e[14] = r, e[15] = p) : p = e[15], p;
}
PG_(), OG_(), gV_(), vV_(), jXv(), cW_(), npc(), tQ();
import { jsx as SHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var q$b = "new-project-origin-unavailable";
function rXI(t) {
  const e = H$b(106),
    {
      agentError: n,
      agentWorkspace: i,
      branchMismatch: r,
      creditGrant: s,
      draftId: o,
      modelWarning: a,
      originUnavailable: l,
      pluginConfirm: c,
      pluginInstalled: u,
      scopeKey: d,
      surfaceActive: h,
      thirdPartyUsageNudge: p,
      usageLimit: f
    } = t;
  let g;
  e[0] !== r.agentBranch || e[1] !== r.currentBranch || e[2] !== r.visible ? (g = r.visible ? [r.agentBranch, r.currentBranch] : [], e[0] = r.agentBranch, e[1] = r.currentBranch, e[2] = r.visible, e[3] = g) : g = e[3];
  let _;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = [], e[4] = _) : _ = e[4];
  let b;
  e[5] !== d || e[6] !== g ? (b = {
    edgeIds: g,
    prefix: "branch-mismatch",
    scopeKey: d,
    stableIds: _
  }, e[5] = d, e[6] = g, e[7] = b) : b = e[7];
  const y = tE(b);
  let S;
  e[8] !== l ? (S = l === null ? [] : [l.setupReason], e[8] = l, e[9] = S) : S = e[9];
  let k;
  e[10] !== d || e[11] !== S ? (k = {
    prefix: q$b,
    scopeKey: d,
    stableIds: S
  }, e[10] = d, e[11] = S, e[12] = k) : k = e[12];
  const w = tE(k),
    T = cG_(f !== null);
  let I;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (I = [], e[13] = I) : I = e[13];
  let A;
  e[14] !== d || e[15] !== T ? (A = {
    edgeIds: T,
    prefix: "usage-limit-policy",
    scopeKey: d,
    stableIds: I
  }, e[14] = d, e[15] = T, e[16] = A) : A = e[16];
  const P = tE(A);
  let M;
  e[17] !== p ? (M = p === null ? [] : [p.nudge.nudgeId], e[17] = p, e[18] = M) : M = e[18];
  let N;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (N = [], e[19] = N) : N = e[19];
  let O;
  e[20] !== d || e[21] !== M ? (O = {
    edgeIds: M,
    prefix: "third-party-usage-nudge",
    scopeKey: d,
    stableIds: N
  }, e[20] = d, e[21] = M, e[22] = O) : O = e[22];
  const U = tE(O),
    j = c.selectedPlugin;
  let $;
  e[23] !== j || e[24] !== c.action ? ($ = j === null ? [] : [String(j.id), c.action], e[23] = j, e[24] = c.action, e[25] = $) : $ = e[25];
  let H;
  e[26] !== d || e[27] !== $ ? (H = {
    prefix: "plugin-confirm",
    scopeKey: d,
    stableIds: $
  }, e[26] = d, e[27] = $, e[28] = H) : H = e[28];
  const W = tE(H),
    z = u.plugin;
  let K;
  e[29] !== z ? (K = z === null ? [] : [String(z.id)], e[29] = z, e[30] = K) : K = e[30];
  let G;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (G = [], e[31] = G) : G = e[31];
  let Y;
  e[32] !== d || e[33] !== K ? (Y = {
    edgeIds: K,
    prefix: "plugin-installed",
    scopeKey: d,
    stableIds: G
  }, e[32] = d, e[33] = K, e[34] = Y) : Y = e[34];
  const Q = tE(Y),
    X = z === null ? void 0 : z.displayName || z.name;
  let ee;
  e[35] !== n || e[36] !== i ? (ee = Le => {
    const {
      active: qe
    } = Le;
    return SHn(YH_, {
      agentWorkspace: i,
      error: n,
      isTopActionableTray: qe
    });
  }, e[35] = n, e[36] = i, e[37] = ee) : ee = e[37];
  const te = `error:${d}`;
  let ie;
  e[38] !== n.title || e[39] !== n.visible || e[40] !== ee || e[41] !== te ? (ie = KH_({
    announcement: n.title,
    available: n.visible,
    content: ee,
    eventKey: te
  }), e[38] = n.title, e[39] = n.visible, e[40] = ee, e[41] = te, e[42] = ie) : ie = e[42];
  let re;
  if (e[43] !== i || e[44] !== r || e[45] !== y) {
    let Le;
    e[47] !== i || e[48] !== r ? (Le = qe => {
      const {
        active: Ue
      } = qe;
      return SHn(uUC, {
        agentWorkspace: i,
        isTopActionableTray: Ue,
        placement: "footer",
        showFullBranchNamesInDescription: !0,
        state: r,
        switchIsPrimary: !0
      });
    }, e[47] = i, e[48] = r, e[49] = Le) : Le = e[49], re = uf_({
      announcement: cf_(r),
      available: r.visible,
      content: Le,
      eventKey: y
    }), e[43] = i, e[44] = r, e[45] = y, e[46] = re;
  } else re = e[46];
  const se = l !== null;
  let oe;
  e[50] !== o || e[51] !== l ? (oe = l === null ? null : SHn(iXI, {
    draftId: o,
    setupReason: l.setupReason,
    visible: !0
  }), e[50] = o, e[51] = l, e[52] = oe) : oe = e[52];
  let le;
  e[53] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    type: "informative"
  }, e[53] = le) : le = e[53];
  let ce;
  e[54] !== w || e[55] !== se || e[56] !== oe ? (ce = {
    announcement: xBl,
    available: se,
    content: oe,
    eventKey: w,
    id: q$b,
    presentation: le
  }, e[54] = w, e[55] = se, e[56] = oe, e[57] = ce) : ce = e[57];
  let ae;
  e[58] !== f || e[59] !== P ? (ae = uG_({
    eventKey: P,
    notice: f
  }), e[58] = f, e[59] = P, e[60] = ae) : ae = e[60];
  const de = p?.nudge.label,
    ue = p !== null;
  let pe;
  e[61] !== p ? (pe = p === null ? null : SHn(X9T, {
    result: p
  }), e[61] = p, e[62] = pe) : pe = e[62];
  let me;
  e[63] !== p ? (me = () => p?.onDismiss(), e[63] = p, e[64] = me) : me = e[64];
  let fe;
  e[65] !== de || e[66] !== ue || e[67] !== pe || e[68] !== me || e[69] !== U ? (fe = tG_({
    announcement: de,
    available: ue,
    content: pe,
    eventKey: U,
    onDismiss: me
  }), e[65] = de, e[66] = ue, e[67] = pe, e[68] = me, e[69] = U, e[70] = fe) : fe = e[70];
  const be = j?.displayName,
    ge = j !== null;
  let _e;
  e[71] !== c ? (_e = SHn(AG_, {
    ...c,
    appearance: "banner"
  }), e[71] = c, e[72] = _e) : _e = e[72];
  let Ee;
  e[73] !== W || e[74] !== be || e[75] !== ge || e[76] !== _e ? (Ee = xG_({
    announcement: be,
    available: ge,
    content: _e,
    eventKey: W
  }), e[73] = W, e[74] = be, e[75] = ge, e[76] = _e, e[77] = Ee) : Ee = e[77];
  const ye = z !== null;
  let Te;
  e[78] !== X || e[79] !== z || e[80] !== u.onDismiss ? (Te = z === null ? null : SHn(NG_, {
    onDismiss: u.onDismiss,
    plugin: {
      displayName: X ?? z.name,
      logoUrl: z.logoUrl,
      publisher: z.publisher
    },
    pluginDisplayName: X ?? z.name
  }), e[78] = X, e[79] = z, e[80] = u.onDismiss, e[81] = Te) : Te = e[81];
  let Ce;
  e[82] !== X || e[83] !== u.onDismiss || e[84] !== Q || e[85] !== ye || e[86] !== Te ? (Ce = LG_({
    available: ye,
    content: Te,
    eventKey: Q,
    onDismiss: u.onDismiss,
    pluginDisplayName: X
  }), e[82] = X, e[83] = u.onDismiss, e[84] = Q, e[85] = ye, e[86] = Te, e[87] = Ce) : Ce = e[87];
  let De;
  e[88] !== s || e[89] !== a || e[90] !== ie || e[91] !== re || e[92] !== ce || e[93] !== ae || e[94] !== fe || e[95] !== Ee || e[96] !== Ce ? (De = [ie, re, a, ce, ae, fe, Ee, Ce, s], e[88] = s, e[89] = a, e[90] = ie, e[91] = re, e[92] = ce, e[93] = ae, e[94] = fe, e[95] = Ee, e[96] = Ce, e[97] = De) : De = e[97];
  const Re = De;
  let Me;
  e[98] !== Re || e[99] !== d ? (Me = {
    descriptors: Re,
    scopeKey: d
  }, e[98] = Re, e[99] = d, e[100] = Me) : Me = e[100];
  const Fe = tpc(Me);
  lW_(Fe.slot.shown, h);
  let we;
  e[101] !== Fe ? (we = UXv(Fe), e[101] = Fe, e[102] = we) : we = e[102];
  let $e;
  return e[103] !== Fe || e[104] !== we ? ($e = {
    controller: Fe,
    shownTray: we
  }, e[103] = Fe, e[104] = we, e[105] = $e) : $e = e[105], $e;
}
function sXI(t) {
  const e = H$b(6),
    {
      controller: n,
      keyboardEnabled: i,
      keyboardTarget: r,
      onPluginNudge: s,
      pluginConfirm: o,
      pluginInstalledDismiss: a,
      showPluginNudge: l
    } = t,
    c = mV_({
      activeTray: n.activeTray,
      externalRows: {
        "plugin-nudge": l,
        "switch-mode": !1
      }
    });
  H8_({
    enabled: i,
    target: r,
    topActionableTrayId: c
  });
  const u = {
      confirm: o,
      installed: {
        onDismiss: a
      },
      onPluginNudge: s
    },
    d = yHs(c, "primary", {
      installedHasPrimary: !1
    });
  let h;
  e[0] !== d ? (h = {
    enabled: d
  }, e[0] = d, e[1] = h) : h = e[1], du("trayPrimaryActionRequested", () => o3c(c, "primary", u), h);
  let p;
  e[2] !== c ? (p = yHs(c, "cancel", {
    installedHasPrimary: !1
  }), e[2] = c, e[3] = p) : p = e[3];
  let f;
  e[4] !== p ? (f = {
    enabled: p
  }, e[4] = p, e[5] = f) : f = e[5], du("trayCancelRequested", () => o3c(c, "cancel", u), f);
}
E(), CR(), Ve();
import { c as oXI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as aXI, useState as z$b } from "./react-runtime/react/esm-index-production.js";
var V$b = "data-empty-state-centered-block",
  K$b = "data-empty-state-footer-region",
  lXI = {
    [V$b]: ""
  },
  cXI = {
    [K$b]: ""
  },
  uXI = '[data-component="agent-panel-empty-state"]',
  Y$b = `[${V$b}]`,
  dXI = `[${K$b}]`,
  hXI = ".ui-prompt-input-editor__content",
  pXI = '[data-component="glass-empty-state-onboarding-footer"], [data-component="glass-empty-state-rotating-tips"], [data-component="claude-code-import-cta"]';
function FZi(t) {
  const e = Number.parseFloat(t);
  return Number.isFinite(e) ? e : 0;
}
function X$b(t) {
  return t.getClientRects().length > 0;
}
function mXI(t) {
  const e = t.querySelector(dXI);
  return e !== null && e.childElementCount > 0 ? e : null;
}