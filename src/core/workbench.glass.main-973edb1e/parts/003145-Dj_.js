function Dj_({
  composerDataHandle: t,
  cloudRunActive: e,
  workspace: n,
  triggerSubmit: i,
  agentName: r,
  transcriptDrawsRunFailure: s = !1
}) {
  const o = t,
    a = ji(n, iu),
    l = ji(n, eb),
    c = Qe(ts),
    u = ji(n, el),
    d = ji(n, ep),
    h = ji(n, L0),
    p = ji(n, LE),
    f = ji(n, Om),
    g = Qe(fb),
    _ = Qe(Y_),
    b = Qe(Fv),
    y = jh(RV),
    S = Qe(ia),
    k = Qe(v$),
    w = Qe(Pr),
    T = Qe(BC),
    I = zl(k, Te => Te.autoSwitchNoticeComposerId()),
    A = O3T({
      handle: o,
      cloudRunActive: e,
      transcriptDrawsRunFailure: s
    }),
    {
      refreshProfile: P
    } = LWl(),
    M = JBe(),
    N = zht(() => ({
      resumeCloudAgent: Te => {
        T.resumeCloudAgentFromTerminalError(Te).catch(Ce => {
          u.error(Ce instanceof Error ? Ce.message : "Failed to retry cloud agent.");
        });
      },
      openUsageSettings: () => M({
        openTab: "plan-usage"
      })
    }), [T, u, M]);
  l$s(() => {
    wTe(A?.error?.error, ko.ACCOUNT_CLOSED) && P();
  }, [A?.error?.error, P]);
  const O = A?.resumeOnRetry === !0,
    U = zht(() => ({
      commandService: a,
      openerService: l,
      cursorAuthService: c,
      notificationService: u,
      dismissBubbleError: (Te, Ce) => {
        wc(Te.composerId) && T.dismissCloudAgentError(Te.composerId);
        const De = Ce ?? Aj_(Te.data.fullConversationHeadersOnly);
        De && Te.setData("conversationMap", De, Re => ({
          ...Re,
          errorDetails: void 0
        })), Te.setData("submitErrorDetails", void 0);
      },
      retryLastMessage: (Te, Ce) => {
        if (Rj_(O, Te)) {
          N.resumeCloudAgent(Te.composerId);
          return;
        }
        if (O) {
          h.resumeChat(Te);
          return;
        }
        i();
      },
      aiSettingsService: p,
      modelConfigService: f,
      adminSettingsService: g,
      uiOverlayService: _,
      cursorCredsService: b,
      usageDataService: y
    }), [a, l, c, u, p, f, g, _, b, y, h, T, N, O, i]),
    j = $3T(o, A, U),
    [$, H] = tWi(() => ({
      snapshot: A,
      manuallyOpened: !1
    })),
    [W, z] = tWi(null),
    [K, G] = tWi("pro");
  let Y = $;
  $.snapshot !== A && (Y = {
    snapshot: A,
    manuallyOpened: !1
  }, H(Y));
  const Q = A?.error?.details?.buttons?.some(Te => Te.action?.case === "configureSpendLimit"),
    X = A?.error?.details?.additionalInfo?.deferSpendLimitPicker === "true",
    ee = !!(Q && !X) || Y.manuallyOpened,
    te = W !== null && W === A,
    ie = zht(() => A?.error?.details?.planChoices ?? [], [A?.error?.details?.planChoices]),
    re = K3T(K, ie),
    se = A?.error?.details?.additionalInfo?.configureSpendLimitKind,
    oe = z3T(A),
    le = tMc(async () => {
      if (te || !o) return;
      const Te = oe.selectedAmount === "custom" ? `$${oe.customAmountValue}` : oe.selectedAmount ?? "",
        Ce = Te.trim();
      if ((Ce.startsWith("$") ? Ce.substring(1).trim() : Ce) === "") {
        u.notify({
          severity: ii.Error,
          message: "The amount cannot be empty",
          id: lm.spendLimitEmpty
        });
        return;
      }
      const Re = jCl(Te);
      if (Re === void 0) {
        u.notify({
          severity: ii.Error,
          message: "The amount needs to be a valid number",
          id: lm.spendLimitInvalidNumber
        });
        return;
      }
      if (Re < 0) {
        u.notify({
          severity: ii.Error,
          message: "The amount needs to be a valid number",
          id: lm.spendLimitInvalidNumber
        });
        return;
      }
      const Me = Re === 0;
      z(A);
      try {
        const Fe = await c.dashboardClient(),
          we = c.membershipType() === Ur.ENTERPRISE ? S.applicationUserPersistentStorage.aiSettings.teamIds : [];
        if (se === "user-team") {
          const $e = we?.at(0);
          if (!$e) {
            u.notify({
              severity: ii.Error,
              message: "Team not found",
              id: lm.spendLimitTeamNotFound
            });
            return;
          }
          const Le = await Fe.getHardLimit({
            teamId: $e
          });
          await Fe.setHardLimit({
            teamId: $e,
            hardLimit: Le.hardLimit ?? void 0,
            noUsageBasedAllowed: !1,
            hardLimitPerUser: Re,
            preserveHardLimitPerUser: !1
          }), u.info("Per-user spend limit set successfully!");
        } else await Fe.setHardLimit({
          teamId: we?.at(0),
          hardLimit: Me ? void 0 : Re,
          noUsageBasedAllowed: Me,
          preserveHardLimitPerUser: !0
        }), u.info("Spend limit set successfully!");
        OCl(U, o), j?.();
      } catch (Fe) {
        const we = bzf(Fe);
        u.notify({
          severity: ii.Error,
          message: `Something went wrong setting your spend limit: ${we}`,
          id: lm.spendLimitFailed
        });
      } finally {
        z(Fe => Fe === A ? null : Fe);
      }
    }, [te, o, A, se, c, S, U, u, j, oe]),
    ce = tMc(() => {
      H(Te => ({
        ...Te,
        manuallyOpened: !0
      }));
    }, []),
    ae = tMc(() => {
      if (!o) return;
      const Te = o.data,
        Ce = o.composerId;
      d.createComposer({
        partialState: {
          context: {
            ...SS(Te.context),
            composers: [{
              composerId: Ce
            }]
          },
          text: Te.text,
          richText: Te.richText
        }
      });
    }, [o, d]),
    de = B3T(A, o, U, h, j, ae, N, {
      isSettingLimit: ee,
      onOpenSpendLimitPicker: ce,
      onConfirmSpendLimit: le,
      isConfirmLoading: te
    }, {
      planChoices: ie,
      selectedTier: re
    }),
    ue = j3T(A, o, U, j, {
      isSettingLimit: ee,
      onOpenSpendLimitPicker: ce,
      onConfirmSpendLimit: le,
      isConfirmLoading: te
    }, {
      planChoices: ie,
      selectedTier: re
    });
  H3T(A, o, U, k, w), W3T(A, o, U, k);
  const pe = zht(() => !A || A.displayMode === "generic" ? void 0 : (ue.find(Ce => Ce.actionCase === "upgrade" || Ce.actionCase === "upgradeChoice") ?? ue.find(Ce => Ce.actionCase === "url"))?.onClick, [A, ue]),
    me = zht(() => !A || A.displayMode === "generic" ? void 0 : A.displayMode === "weekly-usage-limit" ? ue.find(Ce => Ce.actionCase === "clientAction") : (A.displayMode === "usage-limit-full" ? ue.find(Ce => Ce.actionCase === "configureSpendLimit") : void 0) ?? ue.find(Ce => Ce.actionCase === "switchModel"), [A, ue]),
    fe = zht(() => !A || A.displayMode === "generic" ? void 0 : (ue.find(Ce => Ce.actionCase === "upgrade" || Ce.actionCase === "upgradeChoice") ?? ue.find(Ce => Ce.actionCase === "url"))?.label || "Upgrade", [A, ue]),
    be = zht(() => ie.length === 0 ? !1 : A?.error?.details?.buttons?.some(Te => Te.action?.case === "upgradeChoice") ?? !1, [ie, A?.error?.details?.buttons]),
    ge = zl(c, Te => Te.reactiveMembershipType()),
    _e = Krc(),
    Ee = zl(y, Te => Te?.nextUpgrade()?.dashboardAction !== void 0),
    ye = zht(() => {
      if (!A || A.displayMode !== "usage-limit-full" && A.displayMode !== "usage-limit-compact" || pe !== void 0 || me !== void 0 || be) return;
      const Te = zb0({
        errorDetails: A.error,
        membershipType: ge,
        isRetryable: A.isRetryable,
        canBuyCredits: _e
      });
      switch (Te) {
        case "buy-credits":
          return {
            kind: Te,
            secondary: {
              label: Mzf,
              onClick: () => BCl(U, KCl, {
                entrypoint: Nzf
              })
            },
            upgrade: Ee ? {
              label: Dzf,
              onClick: tvs(U, j)
            } : void 0
          };
        case "set-spend-limit":
          return {
            kind: Te,
            secondary: {
              label: Lzf,
              onClick: ee ? () => void le() : ce
            }
          };
        case "try-again":
          return o === void 0 ? {
            kind: Te
          } : {
            kind: Te,
            secondary: {
              label: nMc,
              onClick: () => Pj_(A, o, U, j)
            }
          };
        case "dismiss":
          return {
            kind: Te
          };
      }
    }, [A, pe, me, be, ge, _e, Ee, U, j, ee, le, ce, o]);
  return zht(() => {
    if (!A) return Lj_;
    const Te = DCl(A.error, Pe => p.isModelDisabled(Pe)),
      Ce = Te !== void 0 ? "generic" : ye?.kind === "buy-credits" ? "weekly-usage-limit" : A.displayMode,
      De = Ce === "weekly-usage-limit" && !fzf(A.error) ? void 0 : A.error?.details?.detail ?? void 0,
      Re = Ce === "usage-limit-full" && ee,
      Me = PCe({
        isEnterprise: c.membershipType() === Ur.ENTERPRISE,
        group: w.getExperimentParam(Mpe, "group", {
          disableExposureLog: !0
        }),
        killSwitch: w.checkFeatureGate("limit_hit_ui_kill_switch", {
          disableExposureLog: !0
        })
      }),
      Fe = NCl(A.error),
      we = wTe(A.error?.error, ko.ACCOUNT_CLOSED),
      $e = wTe(A.error?.error, ko.BAD_MODEL_NAME),
      Le = LCl(A.error),
      qe = A.error?.details?.buttons?.some(Pe => Pe.action?.case === "switchModel") ?? !1,
      Ue = Le && !qe && !fzf(A.error) && (Ce === "usage-limit-compact" || Ce === "usage-limit-full" || Ce === "weekly-usage-limit");
    return {
      visible: !vzf({
        errorDetails: A.error,
        isLimitHitTreatment: Me,
        replacementNoticeComposerId: I,
        composerId: o?.composerId
      }),
      title: V3T(Te !== void 0 ? WCl : we ? HDi : $e ? Nj_ : A.title, r),
      detail: Te !== void 0 ? GCl : we ? WDi : A.detail,
      detailParagraphs: we ? WDi.split(`

`) : A.cloudAgentStreamErrorTray?.paragraphs,
      errorMessage: A.errorMessage,
      stackTrace: A.stackTrace,
      requestId: A.requestId,
      showRequestId: A.showRequestId,
      buttons: de,
      onDismiss: j,
      displayMode: Ce,
      isModelSwitchRequired: Fe,
      isLimitHitBubble: Le,
      isHardBlockLimitHitBubble: Ue,
      limitType: A.error?.details?.additionalInfo?.configureSpendLimitKind,
      subtitle: De,
      amountOptions: Re ? oe.amountOptions : void 0,
      selectedAmount: Re ? oe.selectedAmount : void 0,
      onAmountSelect: Re ? oe.onAmountSelect : void 0,
      customAmountValue: oe.customAmountValue,
      onCustomAmountChange: Re ? oe.onCustomAmountChange : void 0,
      currentUsage: 0,
      maxUsage: 0,
      usageLabel: void 0,
      upgradeLabel: ye?.upgrade?.label ?? fe,
      onUpgrade: ye?.upgrade?.onClick ?? pe,
      secondaryActionLabel: ye?.secondary?.label ?? me?.label,
      onSecondaryAction: ye?.secondary?.onClick ?? me?.onClick,
      errorJson: A.errorJson,
      allowCommandLinks: A.allowCommandLinks,
      planChoices: be ? ie : [],
      selectedTier: re,
      onTierSelect: be ? G : void 0
    };
  }, [A, w, de, j, oe, fe, pe, me, ye, ee, be, ie, re, G, c, p, I, o, r]);
}
var Nj_,
  nMc,
  Lj_,
  Oj_,
  Fj_ = L({
    "use-composer-error.react.js"() {
      "use strict";

      E(), _a(), _i(), ju(), qu(), mp(), Sn(), Ja(), Hm(), g1(), xV(), pJ(), LV(), CTe(), Fsg(), Ebe(), pG(), vT(), s_(), xie(), Jy(), NA(), Rs(), GXt(), bs(), qf(), BT(), Yy(), Yrc(), Dp(), xc(), dy(), Bb(), _Fv(), A3T(), M3T(), Bm(), Vxs(), HM(), e7e(), Yn(), zf(), Nj_ = "Model Not Available", nMc = "Try again", Lj_ = {
        visible: !1,
        title: "",
        detail: "",
        detailParagraphs: void 0,
        errorMessage: void 0,
        stackTrace: void 0,
        requestId: void 0,
        showRequestId: !0,
        buttons: [],
        onDismiss: void 0,
        displayMode: "generic",
        isModelSwitchRequired: !1,
        isLimitHitBubble: !1,
        isHardBlockLimitHitBubble: !1,
        limitType: void 0,
        subtitle: void 0,
        amountOptions: void 0,
        selectedAmount: void 0,
        onAmountSelect: void 0,
        customAmountValue: "",
        onCustomAmountChange: void 0,
        currentUsage: 0,
        maxUsage: 0,
        usageLabel: void 0,
        upgradeLabel: void 0,
        onUpgrade: void 0,
        secondaryActionLabel: void 0,
        onSecondaryAction: void 0,
        errorJson: void 0,
        allowCommandLinks: !1,
        planChoices: [],
        selectedTier: "",
        onTierSelect: void 0
      }, Oj_ = /^Agent\b/;
    }
  });
function iMc(t) {
  return vXa(t) ?? zes;
}
function Bj_(t, e) {
  if (t === void 0 || e === void 0 || e === "" || Wes(e)) return;
  let n;
  try {
    n = new URL(t);
  } catch {
    try {
      n = new URL(`https://${t}`);
    } catch {
      return;
    }
  }
  let i;
  try {
    i = new URL(`https://${e}`);
  } catch {
    return;
  }
  if (!(n.host.toLowerCase() === e.toLowerCase() || n.hostname.toLowerCase() === i.hostname.toLowerCase() && (n.port === "" || n.port === i.port))) return;
  const s = n.pathname.replace(/\.git\/?$/i, "").split("/").filter(Boolean),
    o = s.length === 3 && s[0]?.toLowerCase() === "git",
    a = s.length === 2 && s[0]?.toLowerCase() !== "git",
    l = o ? s[1] : a ? s[0] : "",
    c = o ? s[2] : a ? s[1] : "";
  return l !== void 0 && l !== "" && c !== void 0 && c !== "" ? {
    owner: l,
    name: c
  } : void 0;
}
var nWi = L({
  "origin-dev-host.js"() {
    "use strict";

    E(), zo();
  }
});
function Y3T(t) {
  return c$s.get(t);
}
function X3T(t, e) {
  c$s.set(t, e);
}
function Uj_(t) {
  c$s.delete(t);
}
var c$s,
  jj_ = L({
    "local-repo-remotes-cache.js"() {
      "use strict";

      E(), c$s = new Map();
    }
  });
function $j_(t) {
  switch (t) {
    case "private":
      return QVe.PRIVATE;
    case "internal":
      return QVe.INTERNAL;
    default:
      return t;
  }
}
function Q3T(t) {
  switch (t) {
    case "private":
      return oCi.PRIVATE;
    case "internal":
      return oCi.INTERNAL;
    default:
      return t;
  }
}
function Hj_(t) {
  return t instanceof Ts && t.code === tr.AlreadyExists;
}
function Z3T(t) {
  if (t instanceof iWi) return "name_taken";
  if (!(t instanceof Ts)) return "unknown";
  switch (t.code) {
    case tr.InvalidArgument:
    case tr.FailedPrecondition:
      return "validation";
    case tr.Unauthenticated:
    case tr.PermissionDenied:
      return "auth";
    case tr.DeadlineExceeded:
    case tr.ResourceExhausted:
    case tr.Unavailable:
      return "service_unavailable";
    default:
      return "unknown";
  }
}
async function J3T(t) {
  const {
      rpc: e,
      requestedName: n,
      verb: i
    } = t,
    s = (await e.catch(l => {
      throw Hj_(l) ? new iWi(n) : l;
    })).repository?.identifier,
    o = s?.org.trim() ?? "",
    a = s?.name.trim() ?? "";
  if (o.length === 0 || a.length === 0) throw new Error(`Origin ${i} the repository but didn't return its identity.`);
  return {
    org: o,
    name: a
  };
}
var Ein,
  iWi,
  u$s,
  v7n = L({
    "glass-create-repo-service.js"() {
      "use strict";

      E(), zo(), Gd(), Hu(), qle(), qt(), Ve(), Un(), kt(), ul(), jc(), Ss(), s_(), Rs(), nWi(), jj_(), Ein = gl("glassCreateRepoService"), iWi = class extends Error {
        constructor(t) {
          super(`A repository named "${t}" already exists.`);
        }
      }, u$s = class extends at {
        constructor(t, e, n, i, r) {
          super(), this._aiService = t, this._analyticsService = e, this._agentRepositoryService = n, this._authenticationService = i, this._cursorCredsService = r, this._onDidCreateRepoForAgent = this._register(new Ze()), this.onDidCreateRepoForAgent = this._onDidCreateRepoForAgent.event, this._createdAgentIds = new Set(), this._createRepoTrayOpenedAgentIds = new Set(), this._createRepoAttemptCountByAgentId = new Map(), this._publishedDraftNames = new Map(), this._pendingLocalCreates = new Map();
        }
        _buildCloneUrl(t) {
          const e = iMc(this._cursorCredsService.getOriginBackendUrl()),
            n = Ges({
              owner: t.org,
              name: t.name
            });
          return `https://${e}${n}.git`;
        }
        wasRepoCreatedForAgent(t) {
          return this._createdAgentIds.has(t);
        }
        getPublishedDraftName(t) {
          return this._publishedDraftNames.get(t);
        }
        trackCreateRepoTrayOpened(t) {
          this._createRepoTrayOpenedAgentIds.has(t.agentId) || (this._createRepoTrayOpenedAgentIds.add(t.agentId), this._analyticsService.trackEvent("new_repository.create_repo_tray_opened", {
            bcId: t.agentId,
            surface: "glass",
            suggestionsState: t.suggestionsState,
            accountKind: t.accountKind
          }));
        }
        trackCreateRepoSubmitted(t) {
          const e = (this._createRepoAttemptCountByAgentId.get(t.agentId) ?? 0) + 1;
          return this._createRepoAttemptCountByAgentId.set(t.agentId, e), this._analyticsService.trackEvent("new_repository.create_repo_submitted", {
            bcId: t.agentId,
            surface: "glass",
            nameChoice: t.nameChoice,
            visibility: t.visibility,
            attemptNumber: e
          }), {
            agentId: t.agentId,
            attemptNumber: e,
            startedAtMs: Date.now()
          };
        }
        trackCreateRepoOutcome(t, e) {
          this._analyticsService.trackEvent("new_repository.create_repo_outcome", {
            bcId: t.agentId,
            surface: "glass",
            outcome: e === void 0 ? "success" : "failure",
            durationMs: Math.max(0, Date.now() - t.startedAtMs),
            ...(e === void 0 ? {} : {
              failureReason: Z3T(e)
            })
          });
        }
        trackCreateRepoTrayClosed(t, e) {
          this._createdAgentIds.has(t) || this._analyticsService.trackEvent("new_repository.create_repo_tray_dismissed", {
            bcId: t,
            surface: "glass",
            furthestStep: e.furthestStep,
            lastInteraction: e.lastInteraction,
            submitAttempts: e.submitAttempts,
            openMs: Math.max(0, Date.now() - e.openedAtMs)
          });
        }
        async publishCloudDraft(t) {
          const n = await (await this._aiService.backgroundComposerClient()).publishBackgroundComposerTempRepo(new NVa({
              bcId: t.agentId,
              newName: t.newName,
              visibility: Q3T(t.visibility)
            })).catch(s => {
              throw Hj_(s) ? new iWi(t.newName) : s;
            }),
            i = n.owner.trim(),
            r = n.name.trim();
          if (i.length === 0 || r.length === 0) throw new Error("Origin published the repository but didn't return its identity.");
          return this._publishedDraftNames.set(t.agentId, t.currentName), n.canonicalRepoUrl.trim() !== "" && this._agentRepositoryService.applyPublishedCloudRepoUrl({
            agentId: t.agentId,
            canonicalRepoUrl: n.canonicalRepoUrl
          }), this._markCreated(t.agentId), {
            org: i,
            name: r
          };
        }
        async createRepoForLocalAgent(t) {
          const e = t.gitContextService,
            n = await this._resolveLocalBranchName(e, t.repoPath),
            i = `${t.agentId}\0${t.namespace}\0${t.name}`;
          let r = this._pendingLocalCreates.get(i);
          if (r === void 0) {
            const a = await this._aiService.originClient();
            r = {
              identity: await J3T({
                rpc: a.createRepo(new iNi({
                  identifier: {
                    org: t.namespace,
                    name: t.name
                  },
                  repoKind: z9e.STANDARD,
                  visibility: $j_(t.visibility),
                  defaultBranch: n
                })),
                requestedName: t.name,
                verb: "created"
              }),
              visibility: t.visibility
            }, this._pendingLocalCreates.set(i, r);
          } else r.visibility !== t.visibility && (await (await this._aiService.originClient()).updateRepoVisibility(new T3l({
            identifier: {
              org: r.identity.org,
              name: r.identity.name
            },
            visibility: $j_(t.visibility)
          })), r.visibility = t.visibility);
          const s = r.identity,
            o = this._buildCloneUrl(s);
          return await this._setOriginRemote({
            git: e,
            repoPath: t.repoPath,
            cloneUrl: o
          }), await this._ensureCommit(e, t.repoPath), await this._pushWithCursorToken({
            git: e,
            repoPath: t.repoPath,
            branchName: n,
            cloneUrl: o
          }), this._pendingLocalCreates.delete(i), Uj_(t.repoPath), this._markCreated(t.agentId), s;
        }
        _markCreated(t) {
          this._createdAgentIds.add(t), this._onDidCreateRepoForAgent.fire(t);
        }
        async _resolveLocalBranchName(t, e) {
          const n = (await t.executeGitCommand(e, ["symbolic-ref", "--short", "HEAD"], {
            caller: "GlassCreateRepoService.resolveLocalBranchName",
            retry: !1
          })).trim();
          if (n.length === 0) throw new Error("Couldn't resolve the project's git branch.");
          return n;
        }
        async _setOriginRemote(t) {
          const {
              git: e,
              repoPath: n,
              cloneUrl: i
            } = t,
            r = await e.getRemoteNames({
              cwd: n
            });
          if (r === void 0) throw new Error("Couldn't read the project's git remotes.");
          if (!r.includes("origin")) {
            await e.executeGitCommand(n, ["remote", "add", "origin", i], {
              caller: "GlassCreateRepoService.setOriginRemote",
              retry: !1
            });
            return;
          }
          const s = (await e.executeGitCommand(n, ["remote", "get-url", "origin"], {
              caller: "GlassCreateRepoService.setOriginRemote.getUrl",
              retry: !1
            })).trim(),
            o = `${new URL(i).origin}/git/`;
          if (!s.startsWith(o)) throw new Error("This project already has an origin remote. Remove it to create a new repository.");
          await e.executeGitCommand(n, ["remote", "set-url", "origin", i], {
            caller: "GlassCreateRepoService.setOriginRemote",
            retry: !1
          });
        }
        async _ensureCommit(t, e) {
          const n = await t.executeGitCommand(e, ["rev-parse", "--verify", "HEAD"], {
              caller: "GlassCreateRepoService.ensureCommit.head",
              retry: !1
            }).then(() => !0, () => !1),
            r = (await t.executeGitCommand(e, ["status", "--porcelain"], {
              caller: "GlassCreateRepoService.ensureCommit.status",
              retry: !1
            })).trim().length > 0;
          if (!(n && !r)) {
            if (r && (await t.stageAllChanges(e)), n) {
              await t.commitChanges(e, "Publish local changes");
              return;
            }
            await t.executeGitCommand(e, ["commit", "--allow-empty", "-m", "Initial commit"], {
              caller: "GlassCreateRepoService.ensureCommit.initialCommit",
              retry: !1
            });
          }
        }
        async _pushWithCursorToken(t) {
          const {
              git: e,
              repoPath: n,
              branchName: i,
              cloneUrl: r
            } = t,
            s = await this._authenticationService.getAccessToken(),
            o = oGm([new URL(r).host], s);
          if (o === void 0) throw new Error("Sign in to Cursor to push this project.");
          const a = [...Object.entries(o), ["credential.helper", ""], ["core.askPass", ""], ["core.sshCommand", "false"], ["core.fsmonitor", "false"], [`http.${r}.proxy`, ""], [`http.${r}.sslVerify`, "true"]],
            l = {
              GIT_CONFIG_COUNT: String(a.length),
              GIT_ASKPASS: "",
              GIT_TERMINAL_PROMPT: "0"
            };
          a.forEach(([c, u], d) => {
            l[`GIT_CONFIG_KEY_${d}`] = c, l[`GIT_CONFIG_VALUE_${d}`] = u;
          }), await e.executeGitCommand(n, ["push", "--no-verify", "-u", "origin", i], {
            caller: "GlassCreateRepoService.push",
            retry: !1,
            env: l
          });
        }
      }, u$s = Ae([F(0, Ql), F(1, Zr), F(2, oa), F(3, ts), F(4, Fv)], u$s), Cn(Ein, u$s, 2, 1);
    }
  });
import { c as eNT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tNT, useState as Wj_ } from "./react-runtime/react/esm-index-production.js";
function Gj_(t, e, n) {
  const i = eNT(12),
    [r, s] = Wj_(void 0),
    [o, a] = Wj_(0),
    l = n && r?.hasNoRemotes !== !1 ? t?.onDidGitPush : void 0;
  let c;
  i[0] !== e ? (c = f => {
    e !== void 0 && f === e && (Uj_(e), a(iNT));
  }, i[0] = e, i[1] = c) : c = i[1], VQt(l, c);
  const u = Qe(Ein);
  let d;
  i[2] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    a(nNT);
  }, i[2] = d) : d = i[2], VQt(n ? u.onDidCreateRepoForAgent : void 0, d);
  let h;
  i[3] !== n || i[4] !== t || i[5] !== e ? (h = () => {
    if (!n || t === void 0 || e === void 0) {
      s(void 0);
      return;
    }
    const f = Y3T(e);
    if (f !== void 0) {
      s(f);
      return;
    }
    let g = !1;
    return rNT(t, e).then(_ => {
      if (!g) {
        if (_ === void 0) {
          s(void 0);
          return;
        }
        X3T(e, _), s(_);
      }
    }).catch(() => {
      g || s(void 0);
    }), () => {
      g = !0;
    };
  }, i[3] = n, i[4] = t, i[5] = e, i[6] = h) : h = i[6];
  let p;
  return i[7] !== n || i[8] !== t || i[9] !== o || i[10] !== e ? (p = [n, t, e, o], i[7] = n, i[8] = t, i[9] = o, i[10] = e, i[11] = p) : p = i[11], tNT(h, p), r;
}
function nNT(t) {
  return t + 1;
}
function iNT(t) {
  return t + 1;
}
async function rNT(t, e) {
  const n = await t.getRemoteNames({
    cwd: e
  });
  if (n === void 0) return;
  if (!n.includes("origin")) return {
    hasNoRemotes: n.length === 0,
    originRemoteUrl: void 0
  };
  const i = (await t.executeGitCommand(e, ["remote", "get-url", "origin"], {
    caller: "useLocalRepoRemotes.getOriginUrl",
    retry: !1
  })).trim();
  return {
    hasNoRemotes: !1,
    originRemoteUrl: i.length > 0 ? i : void 0
  };
}
var qj_ = L({
    "use-local-repo-remotes.react.js"() {
      "use strict";

      E(), Yn(), w_(), v7n(), jj_();
    }
  }),
  gDt,
  d$s,
  Iin = L({
    "glass-product-service.js"() {
      "use strict";

      E(), Un(), kt(), au(), gDt = gl("glassProductService"), d$s = class {
        constructor(t) {
          this._productService = t;
        }
        get vscodeService() {
          return this._productService;
        }
        get version() {
          return this._productService.version;
        }
        get nameShort() {
          return this._productService.nameShort;
        }
        get dataFolderName() {
          return this._productService.dataFolderName;
        }
        get internalBuild() {
          return this._productService.internalBuild;
        }
        get extensionsGallery() {
          return this._productService.extensionsGallery;
        }
        get honorManagedReleaseTrackOverride() {
          return this._productService.honorManagedReleaseTrackOverride;
        }
        get urlProtocol() {
          return this._productService.urlProtocol;
        }
      }, d$s = Ae([F(0, _c)], d$s), Cn(gDt, d$s, 1, 1);
    }
  });
function sNT(t) {
  return t.userOnCursorTeam && t.stepId === Yj_;
}
function oNT(t) {
  const e = t.repoName.trim().toLowerCase();
  if (e === "") return "unknown";
  const n = [e],
    i = t.previousRepoName?.trim().toLowerCase() ?? "";
  i !== "" && n.push(i);
  let r;
  try {
    r = JSON.parse(t.payloadText);
  } catch {
    return "unknown";
  }
  const s = Array.isArray(r) ? r : typeof r == "object" && r !== null && Array.isArray(r.projects) ? r.projects : void 0;
  return s === void 0 ? "unknown" : s.some(o => n.some(a => aNT(o, a))) ? "linked" : "not-linked";
}
function aNT(t, e) {
  if (typeof t != "object" || t === null) return !1;
  const n = t,
    i = n.name;
  if (typeof i == "string" && i.trim().toLowerCase() === e) return !0;
  const r = `/${e}`,
    s = Object.entries(n);
  for (const [o, a] of s) {
    if (typeof a == "object" && a !== null) {
      s.push(...Object.entries(a));
      continue;
    }
    if (typeof a != "string") continue;
    const l = a.trim().toLowerCase().replace(/\.git$/, "");
    if (l.endsWith(r) || o.toLowerCase() === "repo" && l === e) return !0;
  }
  return !1;
}
function lNT(t) {
  return t === "cloud" || t === "local" ? t : void 0;
}
function cNT({
  runtime: t,
  cloudGateEnabled: e,
  localGateEnabled: n
}) {
  switch (t) {
    case "cloud":
      return e;
    case "local":
      return n;
    case void 0:
      return !1;
  }
}
function zj_(t, e) {
  return uNT(t, e) !== void 0;
}
function uNT(t, e) {
  return Vj_(t, e)?.name;
}
function Vj_(t, e) {
  const n = bpe(t) ?? Bj_(t, e);
  return n !== void 0 && !cXa(n.name) ? {
    owner: n.owner,
    name: n.name
  } : void 0;
}
function dNT(t, e) {
  return t.length === 1 && zj_(t[0], e);
}
var h$s,
  Kj_,
  Yj_,
  hNT,
  Xj_ = L({
    "connect-vercel-pill.js"() {
      "use strict";

      E(), zo(), Su(), nWi(), h$s = "vercel", Kj_ = "Reconnect Vercel", Yj_ = "upgrade-team", hNT = new RegExp(`(^|[^a-zA-Z0-9_])${h$s}([^a-zA-Z0-9_]|$)`, "i");
    }
  });
function vDt(t) {
  return `${t}:dismissed`;
}
function pNT(t) {
  return {
    text: `/${t.slashCommand} ${t.promptBody}`.trimEnd(),
    simulatedMsgReason: Ou.USER_QUICK_ACTION,
    simulatedMessageMetadata: {
      title: t.compactTitle
    }
  };
}
var Qj_,
  Zj_,
  Jj_,
  e$_,
  rMc = L({
    "model.js"() {
      "use strict";

      E(), Su(), Qj_ = {
        configVersion: "unavailable",
        probes: [],
        steps: [],
        serverFacts: new Map()
      }, Zj_ = new Set([]), Jj_ = new Map([["vercel", new Set(["list_projects"])]]), e$_ = new Set(["origin_vercel_connected", "origin_vercel_publish_access", "vercel_repo_link", "vercel_team_plan"]);
    }
  });
function rWi(t) {
  return t.fact === "probe-result" || t.fact === "probe-linked-with-latch-fallback";
}
function sWi(t, e) {
  const n = (() => {
    switch (t.fact) {
      case "started-as-new-project":
        return e.startedAsNewProject;
      case "repo-is-standard-origin":
        return e.repoIsStandardOrigin;
      case "is-subagent-conversation":
        return e.isSubagentConversation;
      case "plugin-installed":
        return e.isPluginInstalled(t.pluginName);
      case "probe-result":
        return e.getProbeResult(t.probeId) === t.expectedResult;
      case "step-latched":
        return e.isLatched(t.latchKey);
      case "server-fact":
        {
          const i = e.getServerFact(t.key);
          return i === void 0 ? !1 : t.expectedValue === "" ? i === "true" : i === t.expectedValue;
        }
      case "probe-linked-with-latch-fallback":
        switch (e.getProbeResultStrict(t.probeId)) {
          case "linked":
            return !0;
          case "not-linked":
            return !1;
          case "unknown":
            return e.isLatched(t.latchKey);
        }
      case "mcp-needs-auth":
        return e.mcpServerNeedsAuth(t.serverNameMatch) === !0;
    }
  })();
  return t.negate ? !n : n;
}
function sMc(t, e) {
  return t.dismissible && e.isLatched(vDt(t.id));
}
function t$_(t, e) {
  return (t.presentation === "pill" || t.presentation === "plugin-nudge") && e.agentPublishButtonHidden;
}
function mNT(t, e) {
  return t.disabled?.when.every(n => sWi(n, e)) === !0;
}
function fNT(t, e) {
  return t.steps.find(n => !sMc(n, e) && !t$_(n, e) && n.visibleWhen.every(i => sWi(i, e)));
}
function gNT(t, e) {
  const n = {
    ...e,
    getProbeResult: s => e.getProbeResultStrict(s)
  };
  let i = !1,
    r = !1;
  for (const s of t.steps) {
    if (s.presentation !== "blocking-tray" || sMc(s, e)) continue;
    const o = c => c.fact === "mcp-needs-auth" && e.mcpServerNeedsAuth(c.serverNameMatch) === "unknown";
    if (!s.visibleWhen.every(c => rWi(c) || o(c) || sWi(c, e))) continue;
    if (s.visibleWhen.some(o)) {
      i = !0;
      continue;
    }
    const l = s.visibleWhen.filter(rWi);
    if (l.some(c => e.getProbeResultStrict(c.probeId) === "unknown")) {
      i = !0;
      continue;
    }
    l.every(c => sWi(c, n)) && (r = !0);
  }
  return {
    pending: i,
    blocking: r
  };
}
function vNT(t, e) {
  const n = new Set();
  for (const i of t.steps) {
    if (sMc(i, e) || t$_(i, e)) continue;
    const r = [...i.visibleWhen.filter(rWi), ...(i.disabled?.when.filter(rWi) ?? [])];
    if (!(r.length === 0 || !i.visibleWhen.every(o => rWi(o) || sWi(o, e)))) for (const o of r) n.add(o.probeId);
  }
  return n;
}
var _NT = L({
  "evaluate.js"() {
    "use strict";

    E(), rMc();
  }
});
function bNT(t) {
  switch (t.interpreter) {
    case Foi.VERCEL_PROJECT_LINK_MATCH:
      return {
        kind: "vercel-project-link-match"
      };
    case Foi.JSON_PATH_EQUALS:
      return t.interpreterParam !== "" ? {
        kind: "json-path-equals",
        path: t.interpreterParam,
        expectedValue: t.interpreterExpectedValue
      } : void 0;
    case Foi.BOOLEAN_FIELD:
      return t.interpreterParam !== "" ? {
        kind: "boolean-field",
        path: t.interpreterParam
      } : void 0;
    default:
      return;
  }
}
function yNT(t) {
  if (t.id === "") return;
  const e = t.backendMethod !== "";
  if (e && !e$_.has(t.backendMethod)) return;
  if (!e) {
    if (t.mcpServerNameMatch === "" || t.toolName === "") return;
    const r = Jj_.get(t.mcpServerNameMatch.toLowerCase());
    if (r === void 0 || !r.has(t.toolName)) return;
  }
  const n = bNT(t);
  if (n === void 0) return;
  let i = {};
  if (t.argsJson !== "") try {
    const r = JSON.parse(t.argsJson);
    if (typeof r != "object" || r === null || Array.isArray(r)) return;
    i = r;
  } catch {
    return;
  }
  return {
    id: t.id,
    mcpServerNameMatch: t.mcpServerNameMatch,
    toolName: t.toolName,
    args: i,
    interpreter: n,
    backendMethod: e ? t.backendMethod : void 0
  };
}
function SNT(t) {
  try {
    const e = new URL(t);
    return e.protocol === "https:" || e.protocol === "http:" && (e.hostname === "localhost" || e.hostname === "127.0.0.1");
  } catch {
    return !1;
  }
}
function kNT(t) {
  const e = t.action;
  switch (e.case) {
    case "externalUrl":
      return SNT(e.value) ? {
        kind: "external-url",
        url: e.value
      } : void 0;
    case "installPlugin":
      {
        if (e.value.pluginName === "") return;
        const n = e.value.authTarget === rIr.CLOUD ? "cloud" : e.value.authTarget === rIr.LOCAL ? "local" : void 0;
        return {
          kind: "install-plugin",
          pluginName: e.value.pluginName,
          authTarget: n,
          redirectMetadata: {
            ...e.value.redirectMetadata
          }
        };
      }
    case "submitFollowup":
      return e.value.slashCommand === "" || e.value.compactTitle === "" ? void 0 : {
        kind: "submit-followup",
        slashCommand: e.value.slashCommand,
        promptBody: e.value.promptBody,
        compactTitle: e.value.compactTitle,
        latchKey: e.value.latchKey !== "" ? e.value.latchKey : void 0
      };
    case "clientAction":
      return Zj_.has(e.value.commandId) ? {
        kind: "client-action",
        commandId: e.value.commandId,
        args: {
          ...e.value.args
        }
      } : void 0;
    case "dismiss":
      return {
        kind: "dismiss"
      };
    case "mcpAuthenticate":
      return e.value.serverNameMatch !== "" ? {
        kind: "mcp-authenticate",
        serverNameMatch: e.value.serverNameMatch,
        postAuthReturnPathTemplate: e.value.postAuthReturnPathTemplate !== "" ? e.value.postAuthReturnPathTemplate : void 0
      } : void 0;
    default:
      return;
  }
}
function wNT(t) {
  const e = kNT(t);
  if (e === void 0) return;
  const n = t.buttonType === oF.LEADING ? "leading" : t.buttonType === oF.PRIMARY ? "primary" : t.buttonType === oF.SECONDARY ? "secondary" : void 0;
  return {
    label: t.label,
    style: n,
    action: e
  };
}