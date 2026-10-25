function c3g(t) {
  const e = as(),
    [n] = c7(e.storageService, aLi),
    [i, r] = Yt(0);
  Zn(JDf(() => r(u => u + 1)));
  const s = vt(() => (i(), e3f(t.composerId()))),
    o = {
      analyticsService: e.analyticsService,
      openerService: e.openerService
    },
    a = u => e.experimentService.getDynamicConfigParam(lYt, u, h3g),
    l = vt(() => ({
      surface: "classic",
      composerKey: t.composerId(),
      entry: s(),
      enabled: t.isDisplayAllowed(),
      copy: {
        title: a("title"),
        downloadCtaLabel: a("downloadCtaLabel"),
        downloadUrl: a("downloadUrl"),
        openCtaLabel: a("openCtaLabel"),
        openUrl: a("openUrl")
      },
      isInstalled: n() === !0
    })),
    c = vt(() => t3g(o, l()));
  return jn(() => {
    n3g(o, l());
  }), Ie(Bt, {
    get when() {
      return c();
    },
    children: u => (() => {
      var d = u3g();
      return je(d, Ie(d3g, {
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
      })), Wn(h => Ka(d, t.position === "below" ? {
        "margin-top": "8px"
      } : {
        "margin-bottom": "8px"
      }, h)), d;
    })()
  });
}
var u3g,
  d3g,
  h3g,
  oD0 = L({
    "GrokBotContextualBannerClassic.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Ble(), Pw(), Vo(), vhs(), i3g(), bhs(), n6l(), l3g(), u3g = Ct("<div>"), d3g = tx(sD0), h3g = {
        disableExposureLog: !0
      };
    }
  });
function p3g(t, e, n) {
  if (t === void 0 || t.length === 0 || t.toLowerCase() === e.toLowerCase()) return !1;
  const i = n.find(r => r.name === t);
  return !(i === void 0 || i.vendor === void 0 || i.vendor.id === yvn.CURSOR);
}
function m3g(t, e) {
  return e.some(n => n.name === t);
}
function f3g(t) {
  return t === null ? !1 : (t.stage ?? Nk.UNSPECIFIED) === Nk.UNSPECIFIED && !t.isInSlowPool;
}
var g3g = L({
  "thirdPartyUsageNudgeShared.js"() {
    "use strict";

    E(), cM(), Mu();
  }
});
import { jsx as Vct, jsxs as v3g } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aD0({
  label: t,
  description: e,
  ctaLabel: n,
  onCta: i,
  onDismiss: r,
  tone: s = "warning",
  icon: o,
  ctaDisabled: a = !1,
  embedded: l = !1,
  ...c
}) {
  const u = e !== void 0,
    d = r !== void 0;
  return Vct("div", {
    className: "glass-1lliihq glass-h8yej3 glass-12h1iku glass-z5zud7",
    children: v3g("div", {
      ...c,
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
      }[!!u << 2 | !!(i !== void 0 || d) << 1 | !!l << 0],
      "data-embedded": l ? "true" : void 0,
      children: [Vct("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-1b6ohxb glass-2lah0s",
        children: Vct($t, {
          "aria-hidden": !0,
          color: d ? s === "notice" ? "secondary" : "primary" : "red",
          name: o ?? (d ? "gauge" : "exclamation-triangle"),
          size: "lg"
        })
      }), v3g("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-nz9w4z",
        children: [Vct("span", {
          className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-1wd3ewq glass-j0a0fe",
          children: t
        }), e === void 0 ? null : Vct("span", {
          className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-19aaqeu glass-j0a0fe",
          children: e
        })]
      }), i === void 0 ? null : Vct("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-13a6bvl glass-2lah0s glass-1g77sc7 glass-16kfy6k glass-dl72j9 glass-16q15g2"
          },
          1: {
            className: "glass-78zum5 glass-13a6bvl glass-2lah0s glass-9ek82g glass-1l7klhg"
          }
        }[!!u << 0],
        children: Vct(Fn, {
          tone: "monochrome",
          disabled: a,
          onClick: h => {
            h.stopPropagation(), i();
          },
          size: "lg",
          variant: "primary",
          children: n
        })
      }), r === void 0 ? null : Vct("span", {
        ...{
          0: {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1b6ohxb glass-199an13 glass-2lah0s"
          },
          1: {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-170hpbr glass-1a1pcdx glass-jst10v glass-1mru337"
          }
        }[(i !== void 0 && !u) << 0],
        children: Vct(co, {
          "aria-label": "Dismiss",
          tone: "tertiary",
          frame: "content",
          icon: "x",
          onClick: h => {
            h.stopPropagation(), r();
          },
          size: "sm",
          variant: "text"
        })
      })]
    })
  });
}
var lD0 = L({
  "limit-hit-bubble.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as cD0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uD0({
  nudge: t,
  embedded: e,
  onAccept: n,
  onDismiss: i
}) {
  return cD0(aD0, {
    ctaLabel: t.ctaLabel,
    description: t.description,
    embedded: e,
    label: t.label,
    onCta: n,
    onDismiss: i,
    tone: "notice"
  });
}
var dD0 = L({
  "ThirdPartyUsageNudgeBubble.react.js"() {
    "use strict";

    E(), lD0();
  }
});
function _3g(t) {
  const e = as(),
    [n] = c7(e.storageService, "modelNudgesEnabled"),
    [i, r] = Yt(null);
  let s = null;
  const o = vt(() => {
      const d = e.modelConfigService.getEffectiveModelConfigForComposer(t.composerDataHandle),
        h = d.selectedModels?.[0]?.modelId ?? d.modelName;
      return e.modelConfigService.resolveModelNameToCatalog(h);
    }),
    a = vt(() => e.modelConfigService.getAvailableDefaultModels()),
    l = vt(() => {
      if (!n() || !t.isDisplayAllowed()) return null;
      const d = i() ?? e.usageLimitPolicyStatusService.thirdPartyUsageNudge();
      if (d === null || t.composerDataHandle.composerId !== e.composerDataService.selectedComposerId) return null;
      const h = o(),
        p = a();
      return !f3g(e.usageLimitPolicyStatusService.status()) || !m3g(d.targetModel, p) || !p3g(h, d.targetModel, p) ? null : d;
    });
  jn(() => {
    const d = l();
    d !== null && (i() === null && r(d), s !== d.nudgeId && (s = d.nudgeId, e.analyticsService.trackEvent("third_party_usage_nudge.seen", {
      nudgeId: d.nudgeId,
      threshold: d.threshold,
      targetModel: d.targetModel,
      experimentName: d.experimentName
    }), e.usageLimitPolicyStatusService.clearThirdPartyUsageNudge()));
  });
  const c = () => {
      const d = i() ?? l();
      d !== null && (e.aiSettingsService.enableModel(d.targetModel), e.modelConfigService.setModelConfigForComposer(t.composerDataHandle, {
        modelName: d.targetModel
      }, nIt(t.composerDataHandle), {
        updateGlobalConfig: !0
      }), e.analyticsService.trackEvent("third_party_usage_nudge.accepted", {
        nudgeId: d.nudgeId,
        threshold: d.threshold,
        targetModel: d.targetModel,
        experimentName: d.experimentName
      }), r(null), e.usageLimitPolicyStatusService.clearThirdPartyUsageNudge());
    },
    u = () => {
      const d = i() ?? l();
      d !== null && e.analyticsService.trackEvent("third_party_usage_nudge.dismissed", {
        nudgeId: d.nudgeId,
        threshold: d.threshold,
        experimentName: d.experimentName
      }), r(null), e.usageLimitPolicyStatusService.clearThirdPartyUsageNudge();
    };
  return Ie(Bt, {
    get when() {
      return l();
    },
    children: d => (() => {
      var h = b3g();
      return je(h, Ie(y3g, {
        get nudge() {
          return d();
        },
        onAccept: c,
        onDismiss: u
      })), Wn(p => Ka(h, t.position === "below" ? {
        "margin-top": "8px"
      } : {
        "margin-bottom": "8px"
      }, p)), h;
    })()
  });
}
var b3g,
  y3g,
  hD0 = L({
    "ThirdPartyUsageNudgeClassic.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Pw(), Vo(), Ble(), $4e(), g3g(), dD0(), b3g = Ct("<div>"), y3g = tx(uD0);
    }
  });
function pD0(t) {
  for (let e = t.length - 1; e >= 0; e--) if (YFe(t[e])) return t[e];
}
function mD0(t) {
  return t.hasQueueItems && !t.isEditingQueueItem && !t.hasDraftText ? t.focusedQueueActions ? "focus-last-queue-item" : "edit-last-queue-item" : "select-last-human-bubble";
}
function S3g(t, e, n) {
  const i = lAt(e.data),
    r = SS(n.extras.contextOverride ?? Ly()),
    s = e.composerId,
    o = n.extras.richText ?? "",
    a = n.query,
    l = LLl({
      targetId: n.id,
      text: a,
      richText: o,
      context: r,
      restoreSnapshot: i?.restoreSnapshot
    });
  t.composerDataService.updateComposerData(e, {
    editingQueueItemId: n.id,
    ...pks(l),
    text: a,
    richText: o
  }), t.composerDataService.updateComposerDataSetStore(e, u => u("context", r)), (n.extras.modelOverride || n.extras.maxModeOverride !== void 0) && t.modelConfigService.setModelConfigForComposer(e, {
    ...(n.extras.modelOverride ? {
      modelName: n.extras.modelOverride
    } : {}),
    ...(n.extras.maxModeOverride !== void 0 ? {
      maxMode: n.extras.maxModeOverride
    } : {})
  }), n.extras.unifiedModeOverride && t.composerModesService.setComposerUnifiedMode(e, n.extras.unifiedModeOverride), t.composerEventService.fireShouldForceText({
    composerId: s
  }), t.composerViewsService.focus(s, !0), t.composerDataService.getComposerCapability(e, lo.QUEUING)?.tryDispatchNextQueueItem();
}
var k3g = L({
  "composerQueueEditActions.js"() {
    "use strict";

    E(), TP(), og(), IM(), BT(), Bie();
  }
});
function fD0(t, e) {
  return lLi.set(t, e), () => {
    lLi.get(t) === e && lLi.delete(t);
  };
}
function w3g(t, e, n) {
  n();
  const i = () => lLi.get(t)?.[e]() ?? !1;
  return i() || queueMicrotask(() => {
    i() || Ut.requestAnimationFrame(() => {
      i();
    });
  }), !0;
}
function gD0(t) {
  return t <= 0 ? "prompt" : t === 1 ? 0 : 1;
}
function vD0(t) {
  return t.submitOnCmdEnter ? t.isMacintosh ? "\u2318\u2325\u23CE" : "\u2303\u2387\u23CE" : "\u23CE";
}
var lLi,
  C3g = L({
    "composerQueueKeyboardNavigation.js"() {
      "use strict";

      E(), Ns(), lLi = new Map();
    }
  });
function _D0(t) {
  switch (t) {
    case "admin-policy":
      return "Run Everything is disabled by admin settings";
    case "permissions-file":
      return "Run Everything is disabled by permissions.json";
    case "ask-mode":
      return "Run Everything is not available in Ask mode. Switch to Agent mode first.";
    default:
      return t;
  }
}
function T3g(t) {
  const e = t.composerModesService.enableComposerRunEverything(t.composerHandle);
  switch (e.kind) {
    case "enabled":
      t.notificationService.notify({
        severity: ii.Info,
        message: "Run Everything enabled for this agent",
        toastDurationMs: i6l,
        closeNotificationOnToastDismiss: !0
      });
      break;
    case "already-enabled":
      t.notificationService.notify({
        severity: ii.Info,
        message: "Run Everything is already enabled for this agent",
        toastDurationMs: i6l,
        closeNotificationOnToastDismiss: !0
      });
      break;
    case "blocked":
      t.notificationService.warn(_D0(e.reason));
      break;
    default:
      return e;
  }
  return e;
}
var i6l,
  E3g = L({
    "composerRunEverythingAction.js"() {
      "use strict";

      E(), Gs(), i6l = 1e4;
    }
  });
function Zks(t) {
  const e = as(),
    {
      composerDataService: n,
      composerCodeBlockService: i,
      diffChangeSourceRegistry: r
    } = e,
    s = RMi(),
    [o] = UVe(r.descriptorsObservable),
    a = vt(() => e.composerUtilsService.shouldShowCancel(t())),
    l = vt(() => (o(), i.hasPendingDiffs(t()))),
    c = vt(() => {
      const h = n.getComposerData(t()),
        p = !!h?.gitWorktree?.worktreePath;
      return s() && h?.isNAL ? !1 : l() && !a() && !p;
    }),
    u = vt(() => n.getComposerData(t())?.gitWorktree?.worktreePath ? !1 : l() && !a()),
    d = vt(() => i.getLastAppliedCodeBlocks(t()).length > 0);
  return {
    shouldShowCancel: a,
    shouldShowAcceptAll: c,
    shouldShowRejectAll: u,
    shouldShowCompletedFiles: d
  };
}
var r6l = L({
    "useComposerCollectedStatuses.js"() {
      "use strict";

      E(), _i(), uye(), c5(), Vo();
    }
  }),
  I3g,
  x3g,
  bD0 = L({
    "useContextSideEffects.js"() {
      "use strict";

      E(), _i(), zo(), Yi(), Sn(), ta(), Vo(), UY(), I3g = {
        ...ait,
        addImage: () => {},
        addDocumentAttachment: () => {},
        addVideoAttachment: () => {},
        removeDocumentAttachment: () => {},
        removeVideoAttachment: () => {},
        insertConsoleLog: () => {},
        removeConsoleLog: () => {},
        insertGitPRDiffSelection: () => {},
        removeGitPRDiffSelection: () => {}
      }, x3g = (t, e, n, i, r, s, o) => {
        const a = as();
        return vt(() => ({
          ...I3g,
          ...(i().supportsGit ? {
            insertCommit: (c, u) => {
              t("selectedCommits", c, c.uuid, c.uuid ? !1 : u);
            },
            commits: r().selectedCommits ?? [],
            removeCommit: (c, u) => {
              e("selectedCommits", c, u ?? !1);
            },
            insertPullRequest: (c, u) => {
              t("selectedPullRequests", c, c.uuid, c.uuid ? !1 : u);
            },
            pullRequests: r().selectedPullRequests ?? [],
            removePullRequest: (c, u) => {
              e("selectedPullRequests", c, u ?? !1);
            },
            insertGitDiff: (c, u) => {
              t("gitDiff", !0, c, c ? !1 : u);
            },
            removeGitDiff: c => {
              e("gitDiff", void 0, c ?? !1);
            },
            insertDiffToMain: (c, u) => {
              t("gitDiffFromBranchToMain", !0, c, c ? !1 : u);
            },
            removeDiffToMain: c => {
              e("gitDiffFromBranchToMain", void 0, c ?? !1);
            },
            gitPRDiffSelections: r().gitPRDiffSelections ?? [],
            insertGitPRDiffSelection: (c, u) => {
              t("gitPRDiffSelections", c, c.uuid, c.uuid ? !1 : u);
            },
            removeGitPRDiffSelection: (c, u) => {
              e("gitPRDiffSelections", c, u ?? !1);
            }
          } : {}),
          ...(i().supportsFilesAndFolders ? {
            folderSelections: r().folderSelections ?? [],
            insertFolderSelection: (c, u) => {
              t("folderSelections", c, c.uuid, c.uuid ? !1 : u);
            },
            removeFolderSelection: (c, u) => {
              e("folderSelections", c, u ?? !1);
            }
          } : {}),
          selections: r().selections ?? [],
          insertSelection(c, u) {
            t("selections", c, c.uuid, c.uuid ? !1 : u);
          },
          removeSelection: (c, u) => {
            e("selections", c, u ?? !1);
          },
          replaceSelections: (c, u) => {
            s("selections", c, u ?? !1);
          },
          selectedDocs: r().selectedDocs ?? [],
          insertDocs(c, u) {
            t("selectedDocs", c, c.uuid, c.uuid ? !1 : u);
          },
          removeDocs: (c, u) => {
            const d = r().selectedDocs?.findIndex(h => h.docId === c) ?? -1;
            d !== -1 && e("selectedDocs", d, u ?? !1);
          },
          ...(i().supportsPlaywrightMcp ? {
            setBrowserConnection: (c, u, d) => {
              a.composerDataService.updateComposerData(o(), {
                browserConnection: "editor",
                browserChipManuallyDisabled: !1,
                browserChipManuallyEnabled: !0
              }), a.reactiveStorageService.setApplicationUserPersistentStorage("lastBrowserConnectionMode", "editor"), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1);
            },
            removeBrowserConnection: c => {
              a.composerDataService.updateComposerData(o(), {
                browserConnection: void 0
              }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !0);
            },
            addPlaywrightMcp: (c, u) => {
              a.composerDataService.updateComposerData(o(), {
                browserConnection: "editor",
                browserChipManuallyDisabled: !1,
                browserChipManuallyEnabled: !0
              }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1);
            },
            removePlaywrightMcp: c => {
              a.composerDataService.updateComposerData(o(), {
                browserConnection: void 0,
                browserChipManuallyDisabled: !0,
                browserChipManuallyEnabled: !1
              }), a.reactiveStorageService.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !0);
            }
          } : {}),
          ...(i().supportsUiElement ? {
            addUiElement: (c, u) => {
              t("uiElementSelections", !0, c, c ? !1 : u);
            },
            removeUiElement: c => {
              e("uiElementSelections", void 0, c ?? !1);
            }
          } : {}),
          insertConsoleLog: (c, u) => {
            t("consoleLogs", c, c.uuid, c.uuid ? !1 : u);
          },
          removeConsoleLog: (c, u) => {
            const d = r().consoleLogs?.findIndex(h => h.uuid && c.uuid && h.uuid === c.uuid) ?? -1;
            d !== -1 && e("consoleLogs", d, u ?? !1);
          },
          ...(i().supportsLink ? {
            insertLink: (c, u) => {
              t("externalLinks", c, c.uuid, c.uuid ? !1 : u);
            },
            linksSelections: r().externalLinks ?? [],
            removeLink: (c, u) => {
              const d = r().externalLinks?.findIndex(h => h.uuid === c) ?? -1;
              d !== -1 && e("externalLinks", d, u ?? !1);
            }
          } : {}),
          insertBrowserSelection: (c, u) => {
            t("browserSelections", {
              browserId: c.browserId,
              url: c.url,
              pageTitle: c.pageTitle,
              uuid: c.uuid
            }, c.uuid, c.uuid ? !1 : u);
          },
          browserSelections: r().browserSelections ?? [],
          removeBrowserSelection: (c, u) => {
            e("browserSelections", c, u ?? !1);
          },
          addImage: c => {
            t("selectedImages", c);
          },
          addDocumentAttachment: c => {
            t("selectedDocuments", c);
          },
          addVideoAttachment: c => {
            t("selectedVideos", c);
          },
          insertImage: (c, u) => {
            const d = new Image();
            d.src = Gp.uriToBrowserUri(st.from(c.uri)).toString(), d.onload = () => {
              t("selectedImages", {
                uuid: c.uuid ?? xi(),
                path: st.from(c.uri).fsPath,
                dimension: {
                  width: d.naturalWidth,
                  height: d.naturalHeight
                },
                loadedAt: Date.now()
              }, c.uuid, c.uuid ? !1 : u);
            };
          },
          imageSelections: r().selectedImages ?? [],
          removeImage: (c, u) => {
            e("selectedImages", c, u ?? !1);
          },
          removeDocumentAttachment: (c, u) => {
            e("selectedDocuments", c, u ?? !1);
          },
          removeVideoAttachment: (c, u) => {
            e("selectedVideos", c, u ?? !1);
          },
          insertFileSelection: (c, u) => {
            t("fileSelections", c, c.uuid, c.uuid ? !1 : u);
          },
          fileSelections: r().fileSelections ?? [],
          removeFileSelection: (c, u) => {
            e("fileSelections", c, u ?? !1);
          },
          replaceFileSelections: (c, u) => {
            s("fileSelections", c, u ?? !1);
          },
          terminalSelections: r().terminalSelections ?? [],
          insertTerminalSelection(c, u) {
            t("terminalSelections", c, c.uuid, c.uuid ? !1 : u);
          },
          removeTerminalSelection(c, u) {
            e("terminalSelections", c, u ?? !1);
          },
          terminalFiles: r().terminalFiles ?? [],
          insertTerminalFile(c, u) {
            t("terminalFiles", c, c.uuid, c.uuid ? !1 : u);
          },
          removeTerminalFile(c, u) {
            e("terminalFiles", c, u ?? !1);
          },
          removeMention: c => (n(c), !0),
          ...(i().supportsComposers ? {
            insertComposer: (c, u) => {
              t("composers", {
                composerId: c.composerId
              }, c.uuid, c.uuid ? !1 : u);
            },
            composers: r().composers ?? [],
            removeComposer: (c, u) => {
              const d = r().composers?.findIndex(h => h.composerId === c) ?? -1;
              d !== -1 && e("composers", d, u ?? !1);
            }
          } : {}),
          ...(i().supportsCursorRules ? {
            insertCursorRule: (c, u) => {
              t("cursorRules", {
                filename: c.filename,
                slashSubject: iTt(c.slashSubject)
              }, c.uuid, c.uuid ? !1 : u);
            },
            cursorRules: r().cursorRules ?? [],
            removeCursorRule: (c, u) => {
              const d = r().cursorRules?.findIndex(h => h.filename === c) ?? -1;
              d !== -1 && e("cursorRules", d, u ?? !1);
            }
          } : {}),
          ...(i().supportsCursorCommands ? {
            insertCursorCommand: (c, u) => {
              t("cursorCommands", {
                filename: c.filename,
                uuid: c.uuid,
                content: c.content,
                parameters: c.parameters,
                slashSubject: iTt(c.slashSubject)
              }, c.uuid, c.uuid ? !1 : u);
            },
            cursorCommandIds: r().cursorCommands?.map(c => c.uuid || c.filename) ?? [],
            removeCursorCommand: (c, u) => {
              const d = r().cursorCommands?.findIndex(h => h.uuid === c || h.filename === c) ?? -1;
              d !== -1 && e("cursorCommands", d, u ?? !1);
            }
          } : {}),
          ...(i().supportsSubagents ? {
            insertSubagent: (c, u) => {
              t("subagentSelections", {
                name: c.name,
                uuid: c.uuid ?? "",
                slashSubject: iTt(c.slashSubject)
              }, c.uuid, c.uuid ? !1 : u);
            },
            subagentSelections: r().subagentSelections?.map(c => ({
              name: c.name,
              uuid: c.uuid,
              description: "",
              prompt: ""
            })) ?? [],
            removeSubagent: (c, u) => {
              const d = r().subagentSelections?.findIndex(h => h.name === c) ?? -1;
              d !== -1 && e("subagentSelections", d, u ?? !1);
            }
          } : {})
        }));
      };
    }
  }),
  s6l,
  A3g = L({
    "useComposerContextSideEffects.js"() {
      "use strict";

      E(), _i(), bD0(), IM(), Vo(), s6l = (t, e, n) => {
        const i = as(),
          {
            composerDataService: r,
            composerContextService: s
          } = i,
          o = vt(() => {
            if (n) return r.getComposerBubble(t(), n())?.context ?? Ly();
            const d = t().data;
            if (!d) throw new Error("[composer] No current composer available");
            return d.context ?? Ly();
          });
        return x3g((d, h, p, f) => {
          n ? s.addBubbleContext({
            composerHandle: t(),
            bubbleId: n(),
            contextType: d,
            value: h,
            uuid: p,
            addToUndoRedo: f
          }) : s.addContext({
            composerHandle: t(),
            contextType: d,
            value: h,
            uuid: p,
            addToUndoRedo: f
          });
        }, (d, h, p) => {
          n ? s.removeBubbleContext({
            composerHandle: t(),
            bubbleId: n(),
            contextType: d,
            index: h,
            addToUndoRedo: p
          }) : s.removeContext({
            composerHandle: t(),
            contextType: d,
            index: h,
            addToUndoRedo: p
          });
        }, d => {
          n ? s.removeBubbleMention(t(), n(), d) : s.removeMention(t(), d);
        }, e, o, (d, h, p) => {
          n ? s.addAllListContext({
            composerHandle: t(),
            bubbleId: n(),
            contextType: d,
            values: h,
            addToUndoRedo: p
          }) : s.addAllListContext({
            composerHandle: t(),
            contextType: d,
            values: h,
            addToUndoRedo: p
          });
        }, t);
      };
    }
  });
function yD0(t, e, n) {
  const i = as(),
    {
      composerDataService: r
    } = i,
    {
      currentComposer: s
    } = Q9e(() => t()),
    o = vt(() => {
      if (n.bubbleId) return r.getComposerBubble(t(), n.bubbleId)?.context ?? Ly();
      const h = t().data;
      if (!h) throw new Error("[composer] No current composer available");
      return h.context ?? Ly();
    }),
    a = xi(),
    l = vt(() => o()?.selectedImages ?? []),
    c = h => `image-pill-${s().composerId}-${h}-${a}`,
    u = (h, p = !0) => {
      e()?.removeImage?.(h, p);
    };
  return {
    images: l,
    deleteLastImage: () => {
      const h = l();
      return h.length === 0 ? !1 : (u(h.length - 1, !0), !0);
    },
    removeImage: u,
    generateImageId: c
  };
}
var SD0 = L({
    "useComposerImages.js"() {
      "use strict";

      E(), _i(), ta(), IM(), Vo(), gme();
    }
  }),
  o6l,
  R3g = L({
    "useComposerSupports.js"() {
      "use strict";

      E(), _i(), jCe(), Vo(), o6l = t => {
        const e = as();
        return vt(() => ({
          supportsGit: !0,
          supportsPlaywrightMcp: (() => {
            try {
              return (e.mcpService?.allServers?.() ?? []).some(r => {
                const s = r.name?.toLowerCase()?.includes(bX),
                  o = r.url?.toLowerCase()?.includes(bX),
                  a = r.identifier === jpe || r.name === jpe;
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
          supportsComposers: t(),
          supportsFilesAndFolders: !0,
          supportsFiles: !1,
          supportsTerminal: !0,
          supportsReviewChanges: !0,
          supportsWorkflows: !0,
          supportsProjects: !0
        }));
      };
    }
  });
function kD0(t) {
  const e = as(),
    {
      composerDataService: n
    } = e,
    {
      currentComposer: i
    } = Q9e(t);
  return vt(() => {
    const s = i();
    if (!s || s.status !== "generating") return !1;
    const o = n.getComposerCapability(t(), lo.TOOL_FORMER);
    return o ? o.shouldShowCancelAndResume() : !1;
  });
}
var wD0 = L({
  "useShouldShowCancelAndResume.js"() {
    "use strict";

    E(), _i(), og(), Vo(), gme();
  }
});
function P3g(t) {
  const e = as(),
    {
      currentComposer: n
    } = Q9e(t);
  return () => {
    const i = n(),
      r = i.composerId;
    e.composerService.createComposer({
      partialState: {
        context: {
          ...SS(i.context),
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
var M3g = L({
    "useStartNewChatWithSummary.js"() {
      "use strict";

      E(), BT(), Vo(), gme();
    }
  }),
  L3n,
  a6l,
  Jks,
  l6l,
  c6l = L({
    "GhostTextUtils.js"() {
      "use strict";

      E(), D0(), Iys(), L3n = "composer-autocomplete-ghost", a6l = t => t.getEditorState().read(() => {
        const e = fg();
        for (const n of e.getChildren()) for (const i of n.getChildren()) if (M9e(i)) return i;
      }), Jks = t => {
        const e = t.getRootElement();
        e === null || e.ownerDocument.defaultView === null || t.update(() => {
          const n = fg();
          for (const i of n.getChildren()) for (const r of i.getChildren()) M9e(r) && r.remove();
        }, {
          tag: L3n,
          discrete: !0
        });
      }, l6l = t => {
        try {
          return WXt.forceEmptyText = !0, t.getEditorState().read(() => {
            const e = fg(),
              n = s => {
                if (M9e(s)) return "";
                if (Au(s)) return s.getTextContent();
                if (iU(s)) return `
`;
                if (Kc(s)) {
                  let o = "";
                  const a = s.getChildren();
                  for (const l of a) o += n(l);
                  return o;
                }
                return "";
              },
              i = e.getChildren(),
              r = [];
            for (const s of i) r.push(n(s));
            return r.join(`
`);
          });
        } finally {
          WXt.forceEmptyText = !1;
        }
      };
    }
  });
import { c as CD0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as TD0, useState as ED0 } from "./react-runtime/react/esm-index-production.js";
function $M(t) {
  const e = CD0(7);
  let n;
  e[0] !== t ? (n = () => t()?.get(), e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = ED0(n);
  let s;
  e[2] !== t ? (s = t(), e[2] = t, e[3] = s) : s = e[3];
  const o = s;
  let a, l;
  return e[4] !== o ? (a = () => {
    if (!o) {
      r(void 0);
      return;
    }
    const c = Rve(o, r);
    return () => c.dispose();
  }, l = [o], e[4] = o, e[5] = a, e[6] = l) : (a = e[5], l = e[6]), TD0(a, l), i;
}
var h7 = L({
  "use-observable.react.js"() {
    "use strict";

    E(), Qc();
  }
});
import { c as ID0 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xD0 } from "./react-runtime/react/esm-index-production.js";
function qO(t, e, n) {
  const i = ID0(9);
  let r;
  i[0] !== n || i[1] !== e || i[2] !== t ? (r = tp(t, e, n), i[0] = n, i[1] = e, i[2] = t, i[3] = r) : r = i[3];
  const s = r;
  let o;
  i[4] !== s ? (o = () => s, i[4] = s, i[5] = o) : o = i[5];
  const a = $M(o);
  let l, c;
  return i[6] !== s ? (l = () => () => s.dispose(), c = [s], i[6] = s, i[7] = l, i[8] = c) : (l = i[7], c = i[8]), xD0(l, c), a;
}
var VJ = L({
  "use-application-property.react.js"() {
    "use strict";

    E(), wu(), h7();
  }
});
import { useCallback as D3g, useEffect as AD0, useRef as RD0, useState as PD0 } from "./react-runtime/react/esm-index-production.js";
function u6l(t) {
  return typeof t == "boolean" ? t : void 0;
}
function KJ({
  storageService: t,
  key: e,
  scope: n,
  target: i = 0,
  defaultValue: r,
  acceptExternal: s = !1,
  readLatestOnWrite: o = s,
  decode: a
}) {
  const l = D3g(() => !t || !e ? r : Ict(t.get(e, n), r, a), [t, e, n, r, a]),
    [c, u] = PD0(l),
    d = RD0(e);
  d.current !== e && (d.current = e, u(l())), AD0(() => {
    if (!t || !e) return;
    const p = new Pt(),
      f = t.onDidChangeValue(n, e, p);
    return p.add(f(g => {
      if (g.external && !s) return;
      const _ = l();
      u(b => Jh(b, _) ? b : _);
    })), () => p.dispose();
  }, [t, e, l, s, n]);
  const h = D3g(p => {
    u(f => {
      const g = o && t && e ? l() : f,
        _ = p instanceof Function ? p(g) : p;
      return t && e && t.store(e, JSON.stringify(_), n, i), _;
    });
  }, [e, l, o, n, t, i]);
  return [c, h];
}
var $Te = L({
  "use-persistent-state.react.js"() {
    "use strict";

    E(), Ve(), sp(), xct();
  }
});
import { useCallback as N3g, useEffect as cLi, useEffectEvent as MD0, useMemo as DD0, useSyncExternalStore as ND0 } from "./react-runtime/react/esm-index-production.js";
function LD0(t) {
  return ry0(t) ?? void 0;
}
function OD0(t) {
  return Uie.listeners.add(t), () => {
    Uie.listeners.delete(t);
  };
}
function FD0() {
  return Uie.pending;
}
function L3g(t) {
  Uie.pending = t;
  for (const e of Uie.listeners) e();
}
function BD0(t, e, n) {
  try {
    t.trackEvent("billing_banner.shown", {
      bannerType: e
    });
  } catch (i) {
    n?.error(`Failed to track billing banner shown event (${e}):`, i);
  }
}
function UD0(t, e) {
  try {
    t.trackEvent("billing_banner.manage_billing_clicked", {
      bannerType: e
    });
  } catch {}
}