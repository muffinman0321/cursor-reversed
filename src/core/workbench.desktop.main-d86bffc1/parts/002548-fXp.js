function fXp(e) {
  const t = xr(),
    n = He(() => PSr(t.usageDataService.nextUpgrade()));
  return il(() => {
    t.usageDataService.addConsumer(), t.usageDataService.refetch(!1), Rn(() => {
      t.usageDataService.removeConsumer();
    });
  }), _e(mXp, {
    get analyticsService() {
      return t.analyticsService;
    },
    get cursorAuthenticationService() {
      return t.cursorAuthenticationService;
    },
    get notificationService() {
      return t.notificationService;
    },
    get onLimitApplied() {
      return e.onLimitApplied;
    },
    get onUpgradeOverride() {
      return e.onUpgradeOverride;
    },
    get portalRoot() {
      return t.portalElement;
    },
    get reactiveStorageService() {
      return t.reactiveStorageService;
    },
    get unifiedSkuBilling() {
      return LSr(t);
    },
    get status() {
      return e.status;
    },
    surface: "classic",
    get upgradeTarget() {
      return n();
    },
    get usageLimitPolicyStatusService() {
      return t.usageLimitPolicyStatusService;
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), v0(), ho(), VPo(), I(), Qt(), VPo(), qPo();
function vXp(e) {
  const {
    composerKey: t,
    entry: n
  } = e;
  if (!(!e.enabled || t === void 0 || n === void 0 || n.dismissed)) return {
    composerKey: t,
    entry: n,
    action: mL_(e.copy, e.isInstalled)
  };
}
function usa(e, t) {
  return {
    surface: e,
    job: t.entry.job,
    showNumber: t.entry.showNumber,
    cta: t.action.kind
  };
}
function WBy(e, t) {
  const n = vXp(t);
  return n === void 0 ? null : {
    title: gL_(t.copy),
    description: n.entry.description,
    action: n.action,
    onAction: () => {
      e.analyticsService.trackEvent("grok_bot_contextual_banner.clicked", usa(t.surface, n)), e.openerService.open(Ae.parse(n.action.url), {
        openExternal: !0
      }), I5h(n.composerKey);
    },
    onDismiss: () => {
      e.analyticsService.trackEvent("grok_bot_contextual_banner.dismissed", usa(t.surface, n)), I5h(n.composerKey);
    }
  };
}
function GBy(e, t) {
  const {
    composerKey: n,
    entry: i
  } = t;
  if (n === void 0 || i === void 0 || i.shownLogged) return;
  const r = vXp(t);
  r !== void 0 && bL_(n) && e.analyticsService.trackEvent("grok_bot_contextual_banner.shown", usa(t.surface, r));
}
qPo(), I();
var jBy = ["Grok Bot", "Grok Bot Lab"],
  dsa = "grokBotInstalled";
I(), mi();
import { jsx as POe, jsxs as _Xp, Fragment as VBy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qBy = 16;
function zBy({
  title: e,
  description: t,
  action: n,
  onAction: i,
  onDismiss: r
}) {
  return _Xp(VBy, {
    children: [POe(Ah.BannerLeading, {
      children: POe(lEu, {
        "aria-hidden": !0,
        size: qBy
      })
    }), _Xp(Ah.BannerContent, {
      children: [POe(Ah.BannerTitle, {
        children: e
      }), POe(Ah.BannerDescription, {
        children: t
      })]
    }), POe(Ah.BannerActions, {
      children: POe(Sr, {
        onClick: s => {
          s.stopPropagation(), i();
        },
        variant: "primary",
        children: n.label
      })
    }), POe(Ah.BannerCloseButton, {
      "aria-label": "Dismiss",
      onClick: r
    })]
  });
}
function KBy(e) {
  return POe(Ah.Root, {
    children: POe(Ah.Banner, {
      children: POe(zBy, {
        ...e
      })
    })
  });
}
var YBy = Et("<div>"),
  XBy = VI(KBy),
  ZBy = {
    disableExposureLog: !0
  };
function bXp(e) {
  const t = xr(),
    [n] = jF(t.storageService, dsa),
    [i, r] = $t(0);
  Rn(fL_(() => r(u => u + 1)));
  const s = He(() => (i(), vL_(e.composerId()))),
    o = {
      analyticsService: t.analyticsService,
      openerService: t.openerService
    },
    a = u => t.experimentService.getDynamicConfigParam(w5h, u, ZBy),
    c = He(() => ({
      surface: "classic",
      composerKey: e.composerId(),
      entry: s(),
      enabled: e.isDisplayAllowed(),
      copy: {
        title: a("title"),
        downloadCtaLabel: a("downloadCtaLabel"),
        downloadUrl: a("downloadUrl"),
        openCtaLabel: a("openCtaLabel"),
        openUrl: a("openUrl")
      },
      isInstalled: n() === !0
    })),
    l = He(() => WBy(o, c()));
  return sn(() => {
    GBy(o, c());
  }), _e(Dt, {
    get when() {
      return l();
    },
    children: u => (() => {
      var h = YBy();
      return Fe(h, _e(XBy, {
        get action() {
          return u().action;
        },
        get description() {
          return u().description;
        },
        get onAction() {
          return u().onAction;
        },
        get onDismiss() {
          return u().onDismiss;
        },
        get title() {
          return u().title;
        }
      })), Dn(p => Oa(h, e.position === "below" ? {
        "margin-top": "8px"
      } : {
        "margin-bottom": "8px"
      }, p)), h;
    })()
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), v0(), ho(), qit(), I(), RA(), $u();
function QBy(e, t, n) {
  if (e === void 0 || e.length === 0 || e.toLowerCase() === t.toLowerCase()) return !1;
  const i = n.find(r => r.name === e);
  return !(i === void 0 || i.vendor === void 0 || i.vendor.id === rjt.CURSOR);
}
function JBy(e, t) {
  return t.some(n => n.name === e);
}
function e5y(e) {
  return e === null ? !1 : (e.stage ?? yw.UNSPECIFIED) === yw.UNSPECIFIED && !e.isInSlowPool;
}
I(), I(), mi();
import { jsx as BWe, jsxs as yXp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function t5y({
  label: e,
  description: t,
  ctaLabel: n,
  onCta: i,
  onDismiss: r,
  tone: s = "warning",
  icon: o,
  ctaDisabled: a = !1,
  embedded: c = !1,
  ...l
}) {
  const u = t !== void 0,
    h = r !== void 0;
  return BWe("div", {
    className: "glass-1lliihq glass-h8yej3 glass-12h1iku glass-z5zud7",
    children: yXp("div", {
      ...l,
      ...{
        0: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-6s0dn4 glass-1mfogrr glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-f1vpex glass-1pkpdue glass-1s928wv glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w"
        },
        4: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-f1vpex glass-1pkpdue glass-1s928wv glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-7a106z"
        },
        2: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-6s0dn4 glass-1mfogrr glass-13ly8rp glass-1xlntvz glass-1o7kk3e glass-f1vpex glass-1pkpdue glass-1s928wv glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-1yxiud8"
        },
        6: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-13ly8rp glass-1xlntvz glass-1o7kk3e glass-f1vpex glass-1pkpdue glass-1s928wv glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-7a106z glass-1yxiud8"
        },
        1: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-6s0dn4 glass-1mfogrr glass-13ly8rp glass-1xlntvz glass-1pkpdue glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-jbqb8w glass-1uhho1l glass-1xpa7k glass-vnigvn"
        },
        5: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-13ly8rp glass-1xlntvz glass-1pkpdue glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-7a106z glass-jbqb8w glass-1uhho1l glass-1xpa7k glass-vnigvn"
        },
        3: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-6s0dn4 glass-1mfogrr glass-13ly8rp glass-1xlntvz glass-1pkpdue glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-jbqb8w glass-1uhho1l glass-1xpa7k glass-vnigvn"
        },
        7: {
          className: "glass-1n2onr6 glass-9f619 glass-78zum5 glass-1a02dak glass-h8yej3 glass-euugli glass-ehausa glass-13ly8rp glass-1xlntvz glass-1pkpdue glass-1j6awrg glass-arstr8 glass-itxdhh glass-1k48kgn glass-ldcgda glass-2q1x1w glass-7a106z glass-jbqb8w glass-1uhho1l glass-1xpa7k glass-vnigvn"
        }
      }[!!u << 2 | !!(i !== void 0 || h) << 1 | !!c << 0],
      "data-embedded": c ? "true" : void 0,
      children: [BWe("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-1b6ohxb glass-2lah0s",
        children: BWe(ki, {
          "aria-hidden": !0,
          color: h ? s === "notice" ? "secondary" : "primary" : "red",
          name: o ?? (h ? "gauge" : "exclamation-triangle"),
          size: "lg"
        })
      }), yXp("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-nz9w4z",
        children: [BWe("span", {
          className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1wd3ewq glass-j0a0fe",
          children: e
        }), t === void 0 ? null : BWe("span", {
          className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-19aaqeu glass-j0a0fe",
          children: t
        })]
      }), i === void 0 ? null : BWe("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-13a6bvl glass-2lah0s glass-1g77sc7 glass-16kfy6k glass-dl72j9 glass-16q15g2"
          },
          1: {
            className: "glass-78zum5 glass-13a6bvl glass-2lah0s glass-9ek82g glass-1l7klhg"
          }
        }[!!u << 0],
        children: BWe(Sr, {
          tone: "monochrome",
          disabled: a,
          onClick: p => {
            p.stopPropagation(), i();
          },
          size: "lg",
          variant: "primary",
          children: n
        })
      }), r === void 0 ? null : BWe("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1b6ohxb glass-199an13 glass-2lah0s"
          },
          1: {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-170hpbr glass-1a1pcdx glass-jst10v glass-1mru337"
          }
        }[(i !== void 0 && !u) << 0],
        children: BWe(rp, {
          "aria-label": "Dismiss",
          tone: "tertiary",
          frame: "content",
          icon: "x",
          onClick: p => {
            p.stopPropagation(), r();
          },
          size: "sm",
          variant: "text"
        })
      })]
    })
  });
}
import { jsx as n5y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i5y({
  nudge: e,
  embedded: t,
  onAccept: n,
  onDismiss: i
}) {
  return n5y(t5y, {
    ctaLabel: e.ctaLabel,
    description: e.description,
    embedded: t,
    label: e.label,
    onCta: n,
    onDismiss: i,
    tone: "notice"
  });
}
var r5y = Et("<div>"),
  s5y = VI(i5y);
function SXp(e) {
  const t = xr(),
    [n] = jF(t.storageService, "modelNudgesEnabled"),
    [i, r] = $t(null);
  let s = null;
  const o = He(() => {
      const h = t.modelConfigService.getEffectiveModelConfigForComposer(e.composerDataHandle),
        p = h.selectedModels?.[0]?.modelId ?? h.modelName;
      return t.modelConfigService.resolveModelNameToCatalog(p);
    }),
    a = He(() => t.modelConfigService.getAvailableDefaultModels()),
    c = He(() => {
      if (!n() || !e.isDisplayAllowed()) return null;
      const h = i() ?? t.usageLimitPolicyStatusService.thirdPartyUsageNudge();
      if (h === null || e.composerDataHandle.composerId !== t.composerDataService.selectedComposerId) return null;
      const p = o(),
        g = a();
      return !e5y(t.usageLimitPolicyStatusService.status()) || !JBy(h.targetModel, g) || !QBy(p, h.targetModel, g) ? null : h;
    });
  sn(() => {
    const h = c();
    h !== null && (i() === null && r(h), s !== h.nudgeId && (s = h.nudgeId, t.analyticsService.trackEvent("third_party_usage_nudge.seen", {
      nudgeId: h.nudgeId,
      threshold: h.threshold,
      targetModel: h.targetModel,
      experimentName: h.experimentName
    }), t.usageLimitPolicyStatusService.clearThirdPartyUsageNudge()));
  });
  const l = () => {
      const h = i() ?? c();
      h !== null && (t.aiSettingsService.enableModel(h.targetModel), t.modelConfigService.setModelConfigForComposer(e.composerDataHandle, {
        modelName: h.targetModel
      }, Q6n(e.composerDataHandle), {
        updateGlobalConfig: !0
      }), t.analyticsService.trackEvent("third_party_usage_nudge.accepted", {
        nudgeId: h.nudgeId,
        threshold: h.threshold,
        targetModel: h.targetModel,
        experimentName: h.experimentName
      }), r(null), t.usageLimitPolicyStatusService.clearThirdPartyUsageNudge());
    },
    u = () => {
      const h = i() ?? c();
      h !== null && t.analyticsService.trackEvent("third_party_usage_nudge.dismissed", {
        nudgeId: h.nudgeId,
        threshold: h.threshold,
        experimentName: h.experimentName
      }), r(null), t.usageLimitPolicyStatusService.clearThirdPartyUsageNudge();
    };
  return _e(Dt, {
    get when() {
      return c();
    },
    children: h => (() => {
      var p = r5y();
      return Fe(p, _e(s5y, {
        get nudge() {
          return h();
        },
        onAccept: l,
        onDismiss: u
      })), Dn(g => Oa(p, e.position === "below" ? {
        "margin-top": "8px"
      } : {
        "margin-bottom": "8px"
      }, g)), p;
    })()
  });
}
Rcr(), qMo(), fEe(), T8(), If(), I(), YD(), qm(), lL(), iT();
function o5y(e) {
  for (let t = e.length - 1; t >= 0; t--) if (p0t(e[t])) return e[t];
}
function a5y(e) {
  return e.hasQueueItems && !e.isEditingQueueItem && !e.hasDraftText ? e.focusedQueueActions ? "focus-last-queue-item" : "edit-last-queue-item" : "select-last-human-bubble";
}
function kXp(e, t, n) {
  const i = gSr(t.data),
    r = PI(n.extras.contextOverride ?? zS()),
    s = t.composerId,
    o = n.extras.richText ?? "",
    a = n.query,
    c = MKp({
      targetId: n.id,
      text: a,
      richText: o,
      context: r,
      restoreSnapshot: i?.restoreSnapshot
    });
  e.composerDataService.updateComposerData(t, {
    editingQueueItemId: n.id,
    ...TOy(c),
    text: a,
    richText: o
  }), e.composerDataService.updateComposerDataSetStore(t, u => u("context", r)), (n.extras.modelOverride || n.extras.maxModeOverride !== void 0) && e.modelConfigService.setModelConfigForComposer(t, {
    ...(n.extras.modelOverride ? {
      modelName: n.extras.modelOverride
    } : {}),
    ...(n.extras.maxModeOverride !== void 0 ? {
      maxMode: n.extras.maxModeOverride
    } : {})
  }), n.extras.unifiedModeOverride && e.composerModesService.setComposerUnifiedMode(t, n.extras.unifiedModeOverride), e.composerEventService.fireShouldForceText({
    composerId: s
  }), e.composerViewsService.focus(s, !0), e.composerDataService.getComposerCapability(t, fs.QUEUING)?.tryDispatchNextQueueItem();
}
I(), ro();
var NSr = new Map();
function c5y(e, t) {
  return NSr.set(e, t), () => {
    NSr.get(e) === t && NSr.delete(e);
  };
}
function wXp(e, t, n) {
  n();
  const i = () => NSr.get(e)?.[t]() ?? !1;
  return i() || queueMicrotask(() => {
    i() || rn.requestAnimationFrame(() => {
      i();
    });
  }), !0;
}
function l5y(e) {
  return e <= 0 ? "prompt" : e === 1 ? 0 : 1;
}
function u5y(e) {
  return e.submitOnCmdEnter ? e.isMacintosh ? "\u2318\u2325\u23CE" : "\u2303\u2387\u23CE" : "\u23CE";
}
SF(), I(), tr();
var CXp = 1e4;
function d5y(e) {
  switch (e) {
    case "admin-policy":
      return "Run Everything is disabled by admin settings";
    case "permissions-file":
      return "Run Everything is disabled by permissions.json";
    case "ask-mode":
      return "Run Everything is not available in Ask mode. Switch to Agent mode first.";
    default:
      return e;
  }
}
function h5y(e) {
  const t = e.composerModesService.enableComposerRunEverything(e.composerHandle);
  switch (t.kind) {
    case "enabled":
      e.notificationService.notify({
        severity: _i.Info,
        message: "Run Everything enabled for this agent",
        toastDurationMs: CXp,
        closeNotificationOnToastDismiss: !0
      });
      break;
    case "already-enabled":
      e.notificationService.notify({
        severity: _i.Info,
        message: "Run Everything is already enabled for this agent",
        toastDurationMs: CXp,
        closeNotificationOnToastDismiss: !0
      });
      break;
    case "blocked":
      e.notificationService.warn(d5y(t.reason));
      break;
    default:
      return t;
  }
  return t;
}
qit(), Tg(), I(), ti(), xae(), $N(), ho();
function OSr(e) {
  const t = xr(),
    {
      composerDataService: n,
      composerCodeBlockService: i,
      diffChangeSourceRegistry: r
    } = t,
    s = g8n(),
    [o] = tIe(r.descriptorsObservable),
    a = He(() => t.composerUtilsService.shouldShowCancel(e())),
    c = He(() => (o(), i.hasPendingDiffs(e()))),
    l = He(() => {
      const p = n.getComposerData(e()),
        g = !!p?.gitWorktree?.worktreePath;
      return s() && p?.isNAL ? !1 : c() && !a() && !g;
    }),
    u = He(() => n.getComposerData(e())?.gitWorktree?.worktreePath ? !1 : c() && !a()),
    h = He(() => i.getLastAppliedCodeBlocks(e()).length > 0);
  return {
    shouldShowCancel: a,
    shouldShowAcceptAll: l,
    shouldShowRejectAll: u,
    shouldShowCompletedFiles: h
  };
}
I(), ti(), I(), ti(), Il(), hi(), Qt(), eo(), ho(), VY();
var p5y = {
    ...Kwn,
    addImage: () => {},
    addDocumentAttachment: () => {},
    addVideoAttachment: () => {},
    removeDocumentAttachment: () => {},
    removeVideoAttachment: () => {},
    insertConsoleLog: () => {},
    removeConsoleLog: () => {},
    insertGitPRDiffSelection: () => {},
    removeGitPRDiffSelection: () => {}
  },
  m5y = (e, t, n, i, r, s, o) => {
    const a = xr();
    return He(() => ({
      ...p5y,
      ...(i().supportsGit ? {
        insertCommit: (l, u) => {
          e("selectedCommits", l, l.uuid, l.uuid ? !1 : u);
        },
        commits: r().selectedCommits ?? [],
        removeCommit: (l, u) => {
          t("selectedCommits", l, u ?? !1);
        },
        insertPullRequest: (l, u) => {
          e("selectedPullRequests", l, l.uuid, l.uuid ? !1 : u);
        },
        pullRequests: r().selectedPullRequests ?? [],
        removePullRequest: (l, u) => {
          t("selectedPullRequests", l, u ?? !1);
        },
        insertGitDiff: (l, u) => {
          e("gitDiff", !0, l, l ? !1 : u);
        },
        removeGitDiff: l => {
          t("gitDiff", void 0, l ?? !1);
        },
        insertDiffToMain: (l, u) => {
          e("gitDiffFromBranchToMain", !0, l, l ? !1 : u);
        },
        removeDiffToMain: l => {
          t("gitDiffFromBranchToMain", void 0, l ?? !1);
        },
        gitPRDiffSelections: r().gitPRDiffSelections ?? [],
        insertGitPRDiffSelection: (l, u) => {
          e("gitPRDiffSelections", l, l.uuid, l.uuid ? !1 : u);
        },
        removeGitPRDiffSelection: (l, u) => {
          t("gitPRDiffSelections", l, u ?? !1);
        }
      } : {}),
      ...(i().supportsFilesAndFolders ? {
        folderSelections: r().folderSelections ?? [],
        insertFolderSelection: (l, u) => {
          e("folderSelections", l, l.uuid, l.uuid ? !1 : u);
        },
        removeFolderSelection: (l, u) => {
          t("folderSelections", l, u ?? !1);
        }
      } : {}),
      selections: r().selections ?? [],
      insertSelection(l, u) {
        e("selections", l, l.uuid, l.uuid ? !1 : u);
      },
      removeSelection: (l, u) => {
        t("selections", l, u ?? !1);
      },
      replaceSelections: (l, u) => {
        s("selections", l, u ?? !1);
      },
      selectedDocs: r().selectedDocs ?? [],
      insertDocs(l, u) {
        e("selectedDocs", l, l.uuid, l.uuid ? !1 : u);
      },
      removeDocs: (l, u) => {
        const h = r().selectedDocs?.findIndex(p => p.docId === l) ?? -1;
        h !== -1 && t("selectedDocs", h, u ?? !1);
      },
      ...(i().supportsPlaywrightMcp ? {
        setBrowserConnection: (l, u, h) => {
          a.composerDataService.updateComposerData(o(), {
            browserConnection: "editor",
            browserChipManuallyDisabled: !1,
            browserChipManuallyEnabled: !0
          }), a.reactiveStorageService.setApplicationUserPersistentStorage("lastBrowserConnectionMode", "editor"), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1);
        },
        removeBrowserConnection: l => {
          a.composerDataService.updateComposerData(o(), {
            browserConnection: void 0
          }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !0);
        },
        addPlaywrightMcp: (l, u) => {
          a.composerDataService.updateComposerData(o(), {
            browserConnection: "editor",
            browserChipManuallyDisabled: !1,
            browserChipManuallyEnabled: !0
          }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1);
        },
        removePlaywrightMcp: l => {
          a.composerDataService.updateComposerData(o(), {
            browserConnection: void 0,
            browserChipManuallyDisabled: !0,
            browserChipManuallyEnabled: !1
          }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !0);
        }
      } : {}),
      ...(i().supportsUiElement ? {
        addUiElement: (l, u) => {
          e("uiElementSelections", !0, l, l ? !1 : u);
        },
        removeUiElement: l => {
          t("uiElementSelections", void 0, l ?? !1);
        }
      } : {}),
      insertConsoleLog: (l, u) => {
        e("consoleLogs", l, l.uuid, l.uuid ? !1 : u);
      },
      removeConsoleLog: (l, u) => {
        const h = r().consoleLogs?.findIndex(p => p.uuid && l.uuid && p.uuid === l.uuid) ?? -1;
        h !== -1 && t("consoleLogs", h, u ?? !1);
      },
      ...(i().supportsLink ? {
        insertLink: (l, u) => {
          e("externalLinks", l, l.uuid, l.uuid ? !1 : u);
        },
        linksSelections: r().externalLinks ?? [],
        removeLink: (l, u) => {
          const h = r().externalLinks?.findIndex(p => p.uuid === l) ?? -1;
          h !== -1 && t("externalLinks", h, u ?? !1);
        }
      } : {}),
      insertBrowserSelection: (l, u) => {
        e("browserSelections", {
          browserId: l.browserId,
          url: l.url,
          pageTitle: l.pageTitle,
          uuid: l.uuid
        }, l.uuid, l.uuid ? !1 : u);
      },
      browserSelections: r().browserSelections ?? [],
      removeBrowserSelection: (l, u) => {
        t("browserSelections", l, u ?? !1);
      },
      addImage: l => {
        e("selectedImages", l);
      },
      addDocumentAttachment: l => {
        e("selectedDocuments", l);
      },
      addVideoAttachment: l => {
        e("selectedVideos", l);
      },
      insertImage: (l, u) => {
        const h = new Image();
        h.src = $d.uriToBrowserUri(Ae.from(l.uri)).toString(), h.onload = () => {
          e("selectedImages", {
            uuid: l.uuid ?? zn(),
            path: Ae.from(l.uri).fsPath,
            dimension: {
              width: h.naturalWidth,
              height: h.naturalHeight
            },
            loadedAt: Date.now()
          }, l.uuid, l.uuid ? !1 : u);
        };
      },
      imageSelections: r().selectedImages ?? [],
      removeImage: (l, u) => {
        t("selectedImages", l, u ?? !1);
      },
      removeDocumentAttachment: (l, u) => {
        t("selectedDocuments", l, u ?? !1);
      },
      removeVideoAttachment: (l, u) => {
        t("selectedVideos", l, u ?? !1);
      },
      insertFileSelection: (l, u) => {
        e("fileSelections", l, l.uuid, l.uuid ? !1 : u);
      },
      fileSelections: r().fileSelections ?? [],
      removeFileSelection: (l, u) => {
        t("fileSelections", l, u ?? !1);
      },
      replaceFileSelections: (l, u) => {
        s("fileSelections", l, u ?? !1);
      },
      terminalSelections: r().terminalSelections ?? [],
      insertTerminalSelection(l, u) {
        e("terminalSelections", l, l.uuid, l.uuid ? !1 : u);
      },
      removeTerminalSelection(l, u) {
        t("terminalSelections", l, u ?? !1);
      },
      terminalFiles: r().terminalFiles ?? [],
      insertTerminalFile(l, u) {
        e("terminalFiles", l, l.uuid, l.uuid ? !1 : u);
      },
      removeTerminalFile(l, u) {
        t("terminalFiles", l, u ?? !1);
      },
      removeMention: l => (n(l), !0),
      ...(i().supportsComposers ? {
        insertComposer: (l, u) => {
          e("composers", {
            composerId: l.composerId
          }, l.uuid, l.uuid ? !1 : u);
        },
        composers: r().composers ?? [],
        removeComposer: (l, u) => {
          const h = r().composers?.findIndex(p => p.composerId === l) ?? -1;
          h !== -1 && t("composers", h, u ?? !1);
        }
      } : {}),
      ...(i().supportsCursorRules ? {
        insertCursorRule: (l, u) => {
          e("cursorRules", {
            filename: l.filename,
            slashSubject: Vtt(l.slashSubject)
          }, l.uuid, l.uuid ? !1 : u);
        },
        cursorRules: r().cursorRules ?? [],
        removeCursorRule: (l, u) => {
          const h = r().cursorRules?.findIndex(p => p.filename === l) ?? -1;
          h !== -1 && t("cursorRules", h, u ?? !1);
        }
      } : {}),
      ...(i().supportsCursorCommands ? {
        insertCursorCommand: (l, u) => {
          e("cursorCommands", {
            filename: l.filename,
            uuid: l.uuid,
            content: l.content,
            parameters: l.parameters,
            slashSubject: Vtt(l.slashSubject)
          }, l.uuid, l.uuid ? !1 : u);
        },
        cursorCommandIds: r().cursorCommands?.map(l => l.uuid || l.filename) ?? [],
        removeCursorCommand: (l, u) => {
          const h = r().cursorCommands?.findIndex(p => p.uuid === l || p.filename === l) ?? -1;
          h !== -1 && t("cursorCommands", h, u ?? !1);
        }
      } : {}),
      ...(i().supportsSubagents ? {
        insertSubagent: (l, u) => {
          e("subagentSelections", {
            name: l.name,
            uuid: l.uuid ?? "",
            slashSubject: Vtt(l.slashSubject)
          }, l.uuid, l.uuid ? !1 : u);
        },
        subagentSelections: r().subagentSelections?.map(l => ({
          name: l.name,
          uuid: l.uuid,
          description: "",
          prompt: ""
        })) ?? [],
        removeSubagent: (l, u) => {
          const h = r().subagentSelections?.findIndex(p => p.name === l) ?? -1;
          h !== -1 && t("subagentSelections", h, u ?? !1);
        }
      } : {})
    }));
  };
lL(), ho();
var TXp = (e, t, n) => {
  const i = xr(),
    {
      composerDataService: r,
      composerContextService: s
    } = i,
    o = He(() => {
      if (n) return r.getComposerBubble(e(), n())?.context ?? zS();
      const h = e().data;
      if (!h) throw new Error("[composer] No current composer available");
      return h.context ?? zS();
    });
  return m5y((h, p, g, f) => {
    n ? s.addBubbleContext({
      composerHandle: e(),
      bubbleId: n(),
      contextType: h,
      value: p,
      uuid: g,
      addToUndoRedo: f
    }) : s.addContext({
      composerHandle: e(),
      contextType: h,
      value: p,
      uuid: g,
      addToUndoRedo: f
    });
  }, (h, p, g) => {
    n ? s.removeBubbleContext({
      composerHandle: e(),
      bubbleId: n(),
      contextType: h,
      index: p,
      addToUndoRedo: g
    }) : s.removeContext({
      composerHandle: e(),
      contextType: h,
      index: p,
      addToUndoRedo: g
    });
  }, h => {
    n ? s.removeBubbleMention(e(), n(), h) : s.removeMention(e(), h);
  }, t, o, (h, p, g) => {
    n ? s.addAllListContext({
      composerHandle: e(),
      bubbleId: n(),
      contextType: h,
      values: p,
      addToUndoRedo: g
    }) : s.addAllListContext({
      composerHandle: e(),
      contextType: h,
      values: p,
      addToUndoRedo: g
    });
  }, e);
};
I(), ti(), eo(), lL(), ho();
function g5y(e, t, n) {
  const i = xr(),
    {
      composerDataService: r
    } = i,
    {
      currentComposer: s
    } = $Ie(() => e()),
    o = He(() => {
      if (n.bubbleId) return r.getComposerBubble(e(), n.bubbleId)?.context ?? zS();
      const p = e().data;
      if (!p) throw new Error("[composer] No current composer available");
      return p.context ?? zS();
    }),
    a = zn(),
    c = He(() => o()?.selectedImages ?? []),
    l = p => `image-pill-${s().composerId}-${p}-${a}`,
    u = (p, g = !0) => {
      t()?.removeImage?.(p, g);
    };
  return {
    images: c,
    deleteLastImage: () => {
      const p = c();
      return p.length === 0 ? !1 : (u(p.length - 1, !0), !0);
    },
    removeImage: u,
    generateImageId: l
  };
}
I(), ti(), Zbe(), ho();
var EXp = e => {
  const t = xr();
  return He(() => ({
    supportsGit: !0,
    supportsPlaywrightMcp: (() => {
      try {
        return (t.mcpService?.allServers?.() ?? []).some(r => {
          const s = r.name?.toLowerCase()?.includes(uH),
            o = r.url?.toLowerCase()?.includes(uH),
            a = r.identifier === qte || r.name === qte;
          return !!(s || o || a);
        });
      } catch {
        return !1;
      }
    })(),
    supportsLink: !0,
    supportsCursorRules: !0,
    supportsCursorCommands: !0,
    supportsSkills: !0,
    supportsSubagents: !0,
    supportsNotepads: !0,
    supportsComposers: e(),
    supportsFilesAndFolders: !0,
    supportsFiles: !1,
    supportsTerminal: !0,
    supportsReviewChanges: !0,
    supportsWorkflows: !0,
    supportsProjects: !0
  }));
};
I(), ti(), qm(), ho();
function f5y(e) {
  const t = xr(),
    {
      composerDataService: n
    } = t,
    {
      currentComposer: i
    } = $Ie(e);
  return He(() => {
    const s = i();
    if (!s || s.status !== "generating") return !1;
    const o = n.getComposerCapability(e(), fs.TOOL_FORMER);
    return o ? o.shouldShowCancelAndResume() : !1;
  });
}
I(), iT(), ho();
function IXp(e) {
  const t = xr(),
    {
      currentComposer: n
    } = $Ie(e);
  return () => {
    const i = n(),
      r = i.composerId;
    t.composerService.createComposer({
      partialState: {
        context: {
          ...PI(i.context),
          composers: [{
            composerId: r
          }]
        },
        text: i.text,
        richText: i.richText
      }
    });
  };
}
CC(), G$e(), I(), xy();
var Wjn = "composer-autocomplete-ghost",
  xXp = e => e.getEditorState().read(() => {
    const t = Qp();
    for (const n of t.getChildren()) for (const i of n.getChildren()) if (tOe(i)) return i;
  }),
  hsa = e => {
    const t = e.getRootElement();
    t === null || t.ownerDocument.defaultView === null || e.update(() => {
      const n = Qp();
      for (const i of n.getChildren()) for (const r of i.getChildren()) tOe(r) && r.remove();
    }, {
      tag: Wjn,
      discrete: !0
    });
  },
  AXp = e => {
    try {
      return jQt.forceEmptyText = !0, e.getEditorState().read(() => {
        const t = Qp(),
          n = s => {
            if (tOe(s)) return "";
            if (_l(s)) return s.getTextContent();
            if (oB(s)) return `
`;
            if (Yc(s)) {
              let o = "";
              const a = s.getChildren();
              for (const c of a) o += n(c);
              return o;
            }
            return "";
          },
          i = t.getChildren(),
          r = [];
        for (const s of i) r.push(n(s));
        return r.join(`
`);
      });
    } finally {
      jQt.forceEmptyText = !1;
    }
  };
I(), Ve(), ti(), ho(), v0(), I(), mi(), zcr();
import { useEffect as RXp } from "./react-runtime/react/esm-index-production.js";
I(), Jt(), we();
import { useCallback as MXp, useEffect as Gjn, useEffectEvent as v5y, useMemo as _5y, useSyncExternalStore as b5y } from "./react-runtime/react/esm-index-production.js";
I(), sd(), P2e();
import { c as y5y } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as S5y } from "./react-runtime/react/esm-index-production.js";
function _j(e, t, n) {
  const i = y5y(9);
  let r;
  i[0] !== n || i[1] !== t || i[2] !== e ? (r = Rh(e, t, n), i[0] = n, i[1] = t, i[2] = e, i[3] = r) : r = i[3];
  const s = r;
  let o;
  i[4] !== s ? (o = () => s, i[4] = s, i[5] = o) : o = i[5];
  const a = Lpe(o);
  let c, l;
  return i[6] !== s ? (c = () => () => s.dispose(), l = [s], i[6] = s, i[7] = c, i[8] = l) : (c = i[7], l = i[8]), S5y(c, l), a;
}
I(), we(), bu();
import { useCallback as DXp, useEffect as k5y, useRef as w5y, useState as C5y } from "./react-runtime/react/esm-index-production.js";
I();
function T5y(e, t, n) {
  if (e === void 0) return t;
  try {
    const i = JSON.parse(e);
    return n ? n(i) ?? t : i;
  } catch {
    return t;
  }
}
function PXp(e) {
  return typeof e == "boolean" ? e : void 0;
}
function FSr({
  storageService: e,
  key: t,
  scope: n,
  target: i = 0,
  defaultValue: r,
  acceptExternal: s = !1,
  readLatestOnWrite: o = s,
  decode: a
}) {
  const c = DXp(() => !e || !t ? r : T5y(e.get(t, n), r, a), [e, t, n, r, a]),
    [l, u] = C5y(c),
    h = w5y(t);
  h.current !== t && (h.current = t, u(c())), k5y(() => {
    if (!e || !t) return;
    const g = new We(),
      f = e.onDidChangeValue(n, t, g);
    return g.add(f(v => {
      if (v.external && !s) return;
      const b = c();
      u(y => Wd(y, b) ? y : b);
    })), () => g.dispose();
  }, [e, t, c, s, n]);
  const p = DXp(g => {
    u(f => {
      const v = o && e && t ? c() : f,
        b = g instanceof Function ? g(v) : g;
      return e && t && e.store(t, JSON.stringify(b), n, i), b;
    });
  }, [t, c, o, n, e, i]);
  return [l, p];
}
zcr();
function E5y(e) {
  return LH_(e) ?? void 0;
}
var psa = {
    failed_payment: 0,
    mandate_reauthorization: 0,
    pending_cancellation: 0
  },
  wQ = {
    pending: !1,
    mountedHosts: 0,
    refreshOnFocus: void 0,
    listeners: new Set()
  };
function I5y(e) {
  return wQ.listeners.add(e), () => {
    wQ.listeners.delete(e);
  };
}
function x5y() {
  return wQ.pending;
}
function LXp(e) {
  wQ.pending = e;
  for (const t of wQ.listeners) t();
}
function A5y(e, t, n) {
  try {
    e.trackEvent("billing_banner.shown", {
      bannerType: t
    });
  } catch (i) {
    n?.error(`Failed to track billing banner shown event (${t}):`, i);
  }
}
function R5y(e, t) {
  try {
    e.trackEvent("billing_banner.manage_billing_clicked", {
      bannerType: t
    });
  } catch {}
}