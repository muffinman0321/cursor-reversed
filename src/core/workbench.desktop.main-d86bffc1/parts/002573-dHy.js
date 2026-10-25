function dHy(e) {
  const t = xr(),
    {
      composerService: n
    } = t,
    {
      composerDataHandle: i,
      currentComposer: r
    } = ben(() => e.composerDataHandle),
    s = He(() => r().composerId),
    o = He(() => r().createdFromBackgroundAgent?.bcId),
    a = He(() => o() !== void 0),
    c = He(() => {
      const Be = o();
      if (Be) return t.backgroundComposerDataService.data.backgroundComposers.find(dt => dt.bcId === Be);
    }),
    l = He(() => {
      const Be = c();
      return Be?.diffStats?.totalFiles ?? Be?.cachedFileCount ?? 0;
    }),
    [u] = KYe(async () => {
      const Be = await t.pathService.userHome();
      return Loe(Be);
    }),
    h = He(() => {
      if (r().isNAL) {
        const dt = r().conversationState.fileStatesV2;
        return Object.keys(dt).map(et => rN(Ae.file(et), t.workbenchEnvironmentService.remoteAuthority, t.pathService.defaultUriScheme).toString()).filter(et => !yen(et, u(), t.workspaceContextService));
      }
      const Be = Object.keys(r().codeBlockData || {});
      return Be ? Be.filter(dt => {
        if (yen(dt, u(), t.workspaceContextService)) return !1;
        const et = r().codeBlockData[dt];
        return Object.values(et).some(Qe => !Qe.isNotApplied);
      }) : [];
    }),
    p = wQp(i, {
      includeSubComposers: !0
    }),
    g = He(() => a() ? [] : p().filter(Be => !yen(Be.uri.toString(), u(), t.workspaceContextService))),
    f = He(() => {
      const Be = g();
      return Be.length > 0 ? [...new Set(Be.map(dt => dt.uri.toString()))] : !a() && e.forceVisible?.() && h().length > 0 ? h() : [];
    }, void 0, {
      equals: Nra
    }),
    v = He(() => Lra(f())),
    b = He(() => a() ? l() : v().totalCount),
    {
      shouldShowCancel: y,
      shouldShowAcceptAll: w,
      shouldShowRejectAll: E
    } = OSr(i),
    x = He(() => t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER)?.isCurrentlyRunningTerminalInForeground() ?? !1),
    A = He(() => t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(e.composerDataHandle)),
    M = He(() => t.composerDataService.getToolFormer(e.composerDataHandle)),
    D = He(() => e.pendingDecisionGroup.length > 0),
    L = He(() => e.pendingDecisionGroup.length === 0 ? null : e.pendingDecisionGroup[0].clientSideTool),
    O = He(() => {
      if (!D() || !M()) return 0;
      const Be = new Set();
      for (const dt of e.pendingDecisionGroup) {
        const et = M().getBubbleIdByToolCallId(dt.toolCallId);
        if (!et) continue;
        const Qe = M().getBubbleData(et);
        if (!Qe) continue;
        const lt = Qe.tool;
        if (lt === ct.EDIT_FILE) {
          const xe = Qe.params?.relativeWorkspacePath;
          xe && Be.add(xe);
        } else if (lt === ct.EDIT_FILE_V2) {
          const xe = Qe.params?.relativeWorkspacePath;
          xe && Be.add(xe);
        }
      }
      return Be.size;
    }),
    F = He(() => {
      if (!D()) return "Keep All";
      const Be = O();
      if (Be === 1) {
        const dt = L();
        return Vjt[dt]?.accept ?? "Keep";
      }
      if (Be === 0 && e.pendingDecisionGroup.length === 1) {
        const dt = L();
        return Vjt[dt]?.accept ?? "Keep";
      }
      return "Keep All";
    }),
    H = He(() => {
      if (!D()) return "Undo All";
      const Be = O();
      if (Be === 1) {
        const dt = L();
        return Vjt[dt]?.reject ?? "Undo";
      }
      if (Be === 0 && e.pendingDecisionGroup.length === 1) {
        const dt = L();
        return Vjt[dt]?.reject ?? "Undo";
      }
      return "Undo All";
    }),
    [B, G] = $t(),
    j = $rt(B),
    q = He(() => t.keybindingService.lookupKeybinding(r8e)?.getLabel() ?? void 0),
    z = He(() => t.keybindingService.lookupKeybinding(Ykt)?.getLabel() ?? void 0),
    Y = "Review Changes",
    Z = async () => {
      const dt = r().createdFromBackgroundAgent?.bcId,
        et = dt !== void 0;
      if (t.analyticsService.trackEvent("review_changes.opened", {
        entrypoint: "composer_toolbar_button",
        composer_id: e.composerDataHandle.data.composerId
      }), et) {
        await t.reviewChangesService.openOrUpdateReviewChangesEditor(e.composerDataHandle.data.composerId, {
          fromBackgroundAgent: {
            bcId: dt
          }
        });
        return;
      }
      await t.reviewChangesService.openOrUpdateReviewChangesEditor(e.composerDataHandle.data.composerId, void 0);
    },
    X = He(() => {
      const Be = r();
      if (!Be) return !1;
      const dt = t.composerDataService.getComposerData(i()) ?? Be;
      return dt.gitWorktree?.worktreePath && dt.applied === !0 ? !0 : !!(dt.applied && dt.appliedDiffs && dt.appliedDiffs.length > 0);
    }),
    K = He(() => g().length > 0),
    Q = He(() => !!r()?.gitWorktree?.worktreePath),
    te = He(() => Q() ? X() : E() || X()),
    ee = He(() => !(Q() || !w())),
    ne = He(() => {
      const Be = e.chatStatus();
      return Be === "generating" || Be === "applying";
    }),
    oe = He(() => {
      if (!Q() || ne()) return !1;
      const Be = r();
      return !Be || (t.composerDataService.getComposerData(i()) ?? Be).applied === !0 ? !1 : K() || e.shouldShowReviewChangesButton;
    }),
    ce = He(() => !!(e.forceVisible?.() && e.hasAnyFiles() || D() && M() || y() && !e.hasPendingQuestionnaire || te() || ee() || oe() || e.shouldShowReviewChangesButton || e.hasPendingEdits() || e.numFiles() > 0 || x() || A() || e.chatStatus() === "generating" && e.isBlockingUserDecision && !e.hasPendingQuestionnaire)),
    le = He(() => !e.hasPendingQuestionnaire && ce()),
    ue = He(() => {
      const Be = r();
      return Be.isApplyingWorktree === !0 || Be.isUndoingWorktree === !0;
    }),
    de = He(() => {
      const Be = r();
      return Be.isApplyingWorktree === !0 || Be.isUndoingWorktree === !0;
    }),
    pe = He(() => X() ? "This agent will go back to the worktree" : "Undo all applied worktree changes"),
    fe = He(() => {
      const Be = r();
      if (!Be) return 0;
      const dt = t.composerDataService.getComposerData(i()) ?? Be;
      if (dt.applied !== !0) return 0;
      const et = dt.appliedDiffs?.length ?? 0;
      return et > 0 ? et : h().length;
    }),
    [me, Ce] = $t(!1);
  sn(() => {
    const Be = r().isApplyingWorktree === !0;
    let dt;
    Be ? dt = window.setTimeout(() => Ce(!0), 1e3) : Ce(!1), Rn(() => {
      dt !== void 0 && window.clearTimeout(dt);
    });
  });
  const ye = He(() => X()),
    [ke, Re] = $t(!1);
  sn(() => {
    s(), Re(!1);
  }), sn(() => {
    (!te() || de()) && Re(!1);
  }), sn(() => {
    if (!ke()) return;
    const Be = window.setTimeout(() => Re(!1), 4e3);
    Rn(() => window.clearTimeout(Be));
  });
  const Ne = He(() => !1),
    [Ke, qe, je] = yae(),
    it = 140,
    Ge = Be => {
      const dt = Be.getBoundingClientRect();
      return {
        x: dt.right - it,
        y: dt.top - 4
      };
    },
    Xe = He(() => {
      const Be = [];
      return Q() ? X() && Be.push({
        id: "undo-action",
        title: "Undo Apply",
        isDisabled: de(),
        hintText: pe(),
        onClick: async () => {
          const dt = s();
          await t.composerService.undoAllAppliedChanges(dt), je();
        }
      }) : te() && Be.push({
        id: "undo-action",
        title: X() ? "Undo Apply" : "Undo",
        isDisabled: de(),
        hintText: X() ? pe() : void 0,
        onClick: async () => {
          const dt = s(),
            et = t.composerDataService.getComposerData(i());
          if (et?.applied && et?.appliedDiffs && et.appliedDiffs.length > 0) {
            await t.composerService.undoAllAppliedChanges(dt);
            return;
          }
          e.onRejectAllOverrideClick ? e.onRejectAllOverrideClick() : n.rejectAll(dt), je();
        }
      }), ee() && Be.push({
        id: "keep-action",
        title: "Keep",
        isDisabled: ue(),
        hintText: "Accept all changes",
        onClick: async () => {
          const dt = s();
          je(), await n.acceptAll(dt), await s7e(t, "composer");
        }
      }), oe() && Be.push({
        id: "apply-action",
        title: "Apply",
        isDisabled: ue(),
        hintText: "Apply changes to the main working directory",
        onClick: async () => {
          const dt = s();
          await t.composerService.applyWorktreeToCurrentBranch(dt), je();
        }
      }), Be.length === 0 ? [] : [{
        type: "items",
        items: Be
      }];
    });
  return (() => {
    var Be = rHy(),
      dt = Be.firstChild,
      et = dt.firstChild;
    return ou(G, Be), dt.style.setProperty("display", "flex"), dt.style.setProperty("align-items", "center"), dt.style.setProperty("width", "100%"), dt.style.setProperty("height", "26px"), Fe(dt, _e(Dt, {
      get when() {
        return Wr(() => !e.hasPendingQuestionnaire)() && ce();
      },
      get children() {
        var Qe = iHy(),
          lt = Qe.firstChild,
          xe = lt.firstChild;
        return Qe.addEventListener("mouseup", () => {
          e.isDragging?.() || e.canShowFileList() && e.onToggleFileList();
        }), lt.style.setProperty("display", "flex"), lt.style.setProperty("align-items", "center"), lt.style.setProperty("gap", "4px"), Fe(lt, _e(Dt, {
          get when() {
            return e.canShowFileList();
          },
          get children() {
            var rt = goa();
            return rt.style.setProperty("color", "var(--cursor-icon-secondary)"), rt.style.setProperty("font-size", "14px"), rt.style.setProperty("flex-shrink", "0"), Dn(Ue => {
              var mt = e.isFileListExpanded() ? "rotate(90deg)" : "rotate(0deg)",
                at = Ft.asClassName(Oe.chevronRight);
              return mt !== Ue.e && ((Ue.e = mt) != null ? rt.style.setProperty("transform", mt) : rt.style.removeProperty("transform")), at !== Ue.t && Ki(rt, Ue.t = at), Ue;
            }, {
              e: void 0,
              t: void 0
            }), rt;
          }
        }), xe), Fe(xe, _e(XT, {
          fallback: [],
          get children() {
            return [_e(Gd, {
              get when() {
                return e.hasPendingEdits();
              },
              get children() {
                var rt = Z$y(),
                  Ue = rt.firstChild;
                return Fe(rt, b, Ue), Fe(rt, () => b() === 1 ? "" : "s", null), rt;
              }
            }), _e(Gd, {
              get when() {
                return Wr(() => !!(Q() && X()))() && fe() > 0;
              },
              get children() {
                var rt = Q$y(),
                  Ue = rt.firstChild,
                  mt = Ue.nextSibling,
                  at = mt.nextSibling;
                return Fe(rt, fe, Ue), Fe(rt, () => fe() === 1 ? "" : "s", mt), rt;
              }
            }), _e(Gd, {
              get when() {
                return Wr(() => !!e.forceVisible?.())() && e.hasAnyFiles();
              },
              get children() {
                var rt = J$y(),
                  Ue = rt.firstChild;
                return Fe(rt, b, Ue), Fe(rt, () => b() === 1 ? "" : "s", null), rt;
              }
            }), _e(Gd, {
              get when() {
                return x();
              },
              get children() {
                var rt = eHy(),
                  Ue = rt.firstChild;
                return Fe(rt, _e(WIt, {
                  show: !0
                }), null), rt;
              }
            }), _e(Gd, {
              get when() {
                return A();
              },
              get children() {
                var rt = tHy(),
                  Ue = rt.firstChild;
                return Fe(rt, _e(WIt, {
                  show: !0
                }), null), rt;
              }
            }), _e(Gd, {
              get when() {
                return e.chatStatus() === "generating" && e.isBlockingUserDecision && !e.hasPendingQuestionnaire;
              },
              get children() {
                var rt = nHy(),
                  Ue = rt.firstChild;
                return Fe(rt, _e(WIt, {
                  show: !0
                }), null), rt;
              }
            }), _e(Gd, {
              get when() {
                return Wr(() => e.chatStatus() in foa && e.chatStatus() !== "completed")() && !(e.hasPendingQuestionnaire && e.chatStatus() === "generating");
              },
              get children() {
                var rt = goa();
                return Fe(rt, () => foa[e.chatStatus()].label, null), Fe(rt, _e(Dt, {
                  get when() {
                    return foa[e.chatStatus()].loading;
                  },
                  get children() {
                    return _e(WIt, {
                      show: !0
                    });
                  }
                }), null), rt;
              }
            })];
          }
        })), Dn(rt => {
          var Ue = {
              ...skr(e.canShowFileList())
            },
            mt = {
              color: "var(--cursor-icon-secondary)",
              ...Pen()
            };
          return rt.e = Oa(Qe, Ue, rt.e), rt.t = Oa(xe, mt, rt.t), rt;
        }, {
          e: void 0,
          t: void 0
        }), Qe;
      }
    }), et), et.style.setProperty("display", "flex"), et.style.setProperty("align-items", "center"), et.style.setProperty("justify-content", "flex-end"), et.style.setProperty("margin", "0px"), et.style.setProperty("padding", "4px"), et.style.setProperty("gap", "4px"), et.style.setProperty("flex-shrink", "0"), et.style.setProperty("overflow", "visible"), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !!D())() && M();
      },
      get children() {
        return _e(Od, {
          variant: "text",
          onClick: () => {
            const Qe = M();
            if (Qe) for (const lt of e.pendingDecisionGroup) Qe.rejectToolCall(lt.toolCallId);
          },
          get style() {
            return HIe();
          },
          get hintText() {
            return Wr(() => j().width <= jkt)() ? H() + (z() ? " " + z() : "") : void 0;
          },
          get children() {
            return [Wr(() => H()), Wr(() => Wr(() => !!(j().width > jkt && z()))() ? " " + z() : "")];
          }
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !!D())() && M();
      },
      get children() {
        return _e(Od, {
          variant: "secondary",
          class: "py-0",
          onClick: () => {
            const Qe = M();
            if (Qe) for (const lt of e.pendingDecisionGroup) Qe.acceptToolCall(lt.toolCallId);
          },
          get style() {
            return HIe();
          },
          get hintText() {
            return Wr(() => j().width <= jkt)() ? `${F()} (${Noe("\u23CE")})` : void 0;
          },
          get children() {
            return [Wr(() => F()), Wr(() => Wr(() => j().width > jkt)() ? " " + Noe("\u23CE") : "")];
          }
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return !(D() && M()) && y() && !e.hasPendingQuestionnaire;
      },
      get children() {
        return _e(Od, {
          variant: "text",
          onClick: Qe => {
            const lt = r().createdFromBackgroundAgent?.bcId;
            if (lt) {
              Qe.stopPropagation(), Qe.preventDefault(), t.backgroundComposerService.archiveBackgroundComposer(lt);
              return;
            }
            const xe = t.composerDataService.resolveComposerIdToSelected(s());
            n.cancelCurrentStep(xe), t.analyticsService.trackEvent("composer.cancel_chat", {
              composerId: s(),
              source: "composer_cancel_button"
            });
          },
          get style() {
            return HIe();
          },
          get keybinding() {
            return Wr(() => j().width > jkt)() ? q() : void 0;
          },
          children: "Stop"
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !!Ne())() && (te() || ee() || oe());
      },
      get children() {
        return _e(bv, {
          get codicon() {
            return Oe.ellipsisTwo;
          },
          onClick: Qe => {
            Qe.stopPropagation();
            const lt = Qe.currentTarget;
            qe(Ge(lt));
          },
          hintText: "More actions",
          class: "[&>span]:!text-[14px]"
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !Ne())() && te();
      },
      get children() {
        return _e(Od, {
          variant: "text",
          onClick: () => {
            (async () => {
              if (!ke()) {
                Re(!0);
                return;
              }
              Re(!1);
              const Qe = s(),
                lt = t.composerDataService.getComposerData(i());
              if (Q() && ye()) {
                await t.composerService.undoAllAppliedChanges(Qe);
                return;
              }
              if (lt?.applied && lt?.appliedDiffs && lt.appliedDiffs.length > 0) {
                await t.composerService.undoAllAppliedChanges(Qe);
                return;
              }
              Q() || (e.onRejectAllOverrideClick ? e.onRejectAllOverrideClick() : n.rejectAll(Qe));
            })();
          },
          get style() {
            return {
              ...HIe(),
              cursor: de() ? "default" : void 0
            };
          },
          get disabled() {
            return de();
          },
          keybinding: void 0,
          get hintText() {
            return Wr(() => !!ke())() ? "Click again to confirm undo" : Wr(() => !!ye())() ? pe() : void 0;
          },
          get children() {
            return Wr(() => !!ke())() ? "Confirm" : e.rejectAllLabelOverride ?? (ye() ? "Undo Apply" : b() > 1 ? "Undo All" : "Undo");
          }
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !Ne())() && ee();
      },
      get children() {
        return _e(Od, {
          get variant() {
            return e.shouldShowReviewChangesButton ? "text" : "secondary";
          },
          class: "py-0",
          onClick: () => {
            (async () => {
              const Qe = s();
              await n.acceptAll(Qe), await s7e(t, "composer");
            })();
          },
          get style() {
            return {
              ...HIe(),
              cursor: ue() ? "default" : void 0
            };
          },
          showLoadingSpinner: !1,
          get disabled() {
            return ue();
          },
          hintText: "Accept all changes",
          keybinding: void 0,
          get children() {
            return b() > 1 ? "Keep All" : "Keep";
          }
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return Wr(() => !Ne())() && oe();
      },
      get children() {
        return _e(Od, {
          variant: "text",
          class: "py-0",
          onClick: () => {
            (async () => {
              const Qe = s();
              await t.composerService.applyWorktreeToCurrentBranch(Qe);
            })();
          },
          get style() {
            return {
              ...HIe(),
              cursor: ue() ? "default" : void 0
            };
          },
          get showLoadingSpinner() {
            return me();
          },
          get disabled() {
            return ue();
          },
          hintText: "Apply changes to the main working directory",
          keybinding: void 0,
          children: "Apply"
        });
      }
    }), null), Fe(et, _e(Dt, {
      get when() {
        return e.shouldShowReviewChangesButton;
      },
      get children() {
        return _e(Od, {
          variant: "secondary",
          class: "py-0",
          onClick: Z,
          get style() {
            return HIe();
          },
          hintText: Y,
          get children() {
            return e.reviewButtonText ?? "Review";
          }
        });
      }
    }), null), Fe(Be, _e(Dt, {
      get when() {
        return Ke() !== null;
      },
      get children() {
        return _e(iSe, {
          get position() {
            return Ke();
          },
          onClose: je,
          get sections() {
            return Xe();
          },
          width: it
        });
      }
    }), null), Fe(Be, _e(Dt, {
      get when() {
        return Wr(() => !!e.isFileListExpanded())() && e.canShowFileList();
      },
      get children() {
        return _e(N$y, {
          composerDataHandle: i,
          get groupedFiles() {
            return v();
          }
        });
      }
    }), null), Dn(Qe => {
      var lt = {
          ...e.styles
        },
        xe = le() ? "space-between" : "flex-end";
      return Qe.e = Oa(Be, lt, Qe.e), xe !== Qe.t && ((Qe.t = xe) != null ? dt.style.setProperty("justify-content", xe) : dt.style.removeProperty("justify-content")), Qe;
    }, {
      e: void 0,
      t: void 0
    }), Be;
  })();
}
I(), Ve(), Ve(), ti(), $N(), mEt(), ho();
import hHy from "./react-runtime/react/esm-index-production.js";
import { flushSync as NQp } from "./react-runtime/react-dom/esm-index-production.js";
import pHy from "./react-runtime/react-dom/esm-client-production.js";
I(), Sc(), mi(), Rb(), ro(), Si(), Ar(), qp();
import { useCallback as mHy, useEffect as OQp, useLayoutEffect as gHy, useMemo as okr, useRef as FQp, useState as voa } from "./react-runtime/react/esm-index-production.js";
import { createPortal as fHy } from "./react-runtime/react-dom/esm-index-production.js";
I(), qp();
var tVn = 2147483647,
  BQp = "Grok and Composer Usage",
  vHy = "Non-Grok usage and usage beyond limits consumes additional usage.";
function _Hy(e) {
  return e.startsWith("Get ") ? e : `Get ${e}`;
}
function bHy(e, t) {
  return e.includedUsagePeriod === "weekly" ? e.includedUsageResetsAt : t ?? e.billingCycleEnd;
}
function yHy(e, t = Date.now()) {
  if (e.includedUsagePeriod === "weekly") {
    const i = e.includedUsageResetsAt;
    return i ? `Weekly usage resets on ${yoa(i)} (${WQp(i, t)})` : void 0;
  }
  const n = e.billingCycleEnd;
  return n ? `Usage limits reset on ${yoa(n)} (${WQp(n, t)})` : void 0;
}
function SHy(e) {
  switch (e) {
    case "pro":
    case "pro_plus":
    case "ultra":
      return !0;
    default:
      return !1;
  }
}
function kHy(e, t) {
  if (e === null) return xHy(t);
  const {
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } = e;
  return e.dashboardAction !== void 0 ? {
    handOff: {
      kind: "dashboardAction",
      dashboardAction: e.dashboardAction
    },
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } : SHy(e.tier) ? {
    handOff: {
      kind: "checkout",
      tier: e.tier
    },
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } : null;
}
function wHy(e) {
  return e?.handOff.kind === "dashboardAction" ? e : null;
}
var UQp = "Upgrade your plan",
  $Qp = "Choose a plan with more usage";
function _oa(e, t) {
  return e === void 0 ? {
    kind: "pending",
    label: UQp,
    description: $Qp
  } : HQp(e, t);
}
async function boa(e, t) {
  const n = e.kind === "pending" ? await CHy(t.usageDataService) : e;
  switch (n.kind) {
    case "unifiedPlanPicker":
      t.unifiedSkuBillingService.openUnifiedPlanPicker();
      return;
    case "unifiedHandOff":
      return t.unifiedSkuBillingService.runUpgradeHandOff(n.dashboardAction);
    case "stripePro":
      return t.startStripePro();
  }
}
async function CHy(e) {
  const t = await e.ensurePlanInfo();
  return HQp(t?.isMerged ?? !1, e.nextUpgrade());
}
function HQp(e, t) {
  if (!e) return {
    kind: "stripePro"
  };
  const n = t?.dashboardAction;
  return t === null || n === void 0 ? {
    kind: "unifiedPlanPicker",
    label: UQp,
    description: $Qp
  } : {
    kind: "unifiedHandOff",
    label: `Upgrade to ${t.name}`,
    description: t.description,
    dashboardAction: n
  };
}
function yoa(e) {
  return new Date(e).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });
}
function WQp(e, t = Date.now()) {
  const n = e - t;
  if (!Number.isFinite(n) || n <= 0) return "0 minutes left";
  const i = 1440 * 60 * 1e3;
  if (n >= i) {
    const a = Math.ceil(n / i);
    return `${a} day${a === 1 ? "" : "s"} left`;
  }
  const r = Math.floor(n / (1e3 * 60)),
    s = Math.floor(r / 60),
    o = r % 60;
  return s > 0 && o > 0 ? `${s} hour${s === 1 ? "" : "s"} and ${o} minute${o === 1 ? "" : "s"} left` : s > 0 ? `${s} hour${s === 1 ? "" : "s"} left` : `${o} minute${o === 1 ? "" : "s"} left`;
}
function THy(e) {
  return new Date(e).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}
function uAt(e) {
  const t = Math.round(e);
  return Math.abs(e - t) < .01 ? t.toString() : e.toFixed(2);
}
function Soa(e) {
  const t = e ?? 0;
  return t > 0 && t < 1 ? 1 : Math.min(t, 100);
}
function EHy(e) {
  return e.showsUnifiedBilling === !0 ? "unified" : e.membershipType === Ji.EXPRESS ? "cursorModelsOnly" : e.usesSpilloverUsageDisplay ? "split" : "total";
}
function IHy(e) {
  const {
    membershipType: t,
    subscriptionStatus: n,
    isEnterprise: i
  } = e;
  switch (t) {
    case Ji.ENTERPRISE:
      return {
        planName: i ? "Enterprise" : "Team",
        includedAmount: 0,
        price: ""
      };
    case Ji.ULTRA:
      return {
        planName: "Ultra",
        includedAmount: 400,
        price: ""
      };
    case Ji.PRO_PLUS:
      return {
        planName: n === "trialing" ? "Pro+ Trial" : "Pro+",
        includedAmount: 70,
        price: "$60/mo"
      };
    case Ji.PRO:
      return {
        planName: n === "trialing" ? "Pro Trial" : "Pro",
        includedAmount: 20,
        price: "$20/mo"
      };
    case Ji.PRO_STUDENT:
      return {
        planName: "Pro",
        includedAmount: 20,
        price: ""
      };
    case Ji.EXPRESS:
      return {
        planName: "Start",
        includedAmount: 0,
        price: ""
      };
    case Ji.FREE_TRIAL:
      return {
        planName: "Pro Trial",
        includedAmount: 20,
        price: ""
      };
    case Ji.FREE:
      return {
        planName: "Free",
        includedAmount: 0,
        price: ""
      };
    case Ji.PREMIUM:
      return {
        planName: "Premium",
        includedAmount: 0,
        price: ""
      };
    case Ji.PLUS:
      return {
        planName: "Plus",
        includedAmount: 0,
        price: ""
      };
    case Ji.SUPER:
      return {
        planName: "Super",
        includedAmount: 0,
        price: ""
      };
    case Ji.UNIFIED_ULTRA:
      return {
        planName: "Ultra",
        includedAmount: 0,
        price: ""
      };
    default:
      {
        const r = t;
        return {
          planName: "Free",
          includedAmount: 0,
          price: ""
        };
      }
  }
}
function xHy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
    case Ji.PRO:
      return {
        handOff: {
          kind: "checkout",
          tier: "pro_plus"
        },
        name: "Get Pro+",
        amount: 70,
        price: "$60/mo",
        description: "Unlock 3x more usage on Agent & more"
      };
    case Ji.PRO_PLUS:
      return {
        handOff: {
          kind: "checkout",
          tier: "ultra"
        },
        name: "Get Ultra",
        amount: 400,
        price: "$200/mo",
        description: ""
      };
    default:
      return null;
  }
}
function koa(e) {
  const {
    membershipType: t,
    subscriptionStatus: n
  } = e;
  return t === Ji.FREE || t === Ji.FREE_TRIAL || t === Ji.EXPRESS || VLe(t) ? !0 : (t === Ji.PRO || t === Ji.PRO_PLUS) && n === "trialing";
}
function AHy(e) {
  const {
    membershipType: t,
    subscriptionStatus: n,
    shouldGetTrialFromGates: i
  } = e;
  return VLe(t) ? null : t === Ji.FREE ? i ? {
    buttonText: "Free 7-day trial",
    tier: "pro",
    allowTrial: !0
  } : {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  } : t === Ji.FREE_TRIAL ? {
    buttonText: "Start Pro Now",
    tier: "pro",
    allowTrial: !0
  } : t === Ji.EXPRESS ? {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  } : t === Ji.PRO && n === "trialing" ? {
    buttonText: "Start Pro Now",
    tier: "pro",
    allowTrial: !0
  } : t === Ji.PRO_PLUS && n === "trialing" ? {
    buttonText: "Start Pro+ Now",
    tier: "pro_plus",
    allowTrial: !0
  } : {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  };
}
function RHy(e) {
  return e === Ji.FREE_TRIAL ? {
    buttonText: "Start Pro Now",
    tier: "pro"
  } : e === Ji.PRO ? {
    buttonText: "Start Pro Now",
    tier: "pro"
  } : e === Ji.PRO_PLUS ? {
    buttonText: "Start Pro+ Now",
    tier: "pro_plus"
  } : {
    buttonText: "Start Plan Now",
    tier: "pro"
  };
}
function akr(e) {
  return e === null ? "disabled" : e >= tVn ? "unlimited" : "fixed";
}
function MHy(e) {
  return e.noUsageBasedAllowed === !0 ? {
    hardLimit: null,
    inputValue: ""
  } : e.hardLimit >= tVn ? {
    hardLimit: tVn,
    inputValue: ""
  } : {
    hardLimit: e.hardLimit,
    inputValue: e.hardLimit.toString()
  };
}
function DHy(e) {
  const {
      savedHardLimit: t,
      mode: n,
      inputValue: i
    } = e,
    r = akr(t);
  if (r !== n) return !0;
  if (r === "fixed" && n === "fixed") {
    const s = i.trim();
    if (s === "") return !0;
    const o = parseInt(s, 10);
    return isNaN(o) ? !0 : o !== t;
  }
  return !1;
}
function PHy(e) {
  const {
    mode: t,
    inputValue: n
  } = e;
  if (t === "disabled") return {
    ok: !0,
    hardLimit: 0,
    noUsageBasedAllowed: !0
  };
  if (t === "unlimited") return {
    ok: !0,
    hardLimit: tVn,
    noUsageBasedAllowed: !1
  };
  const i = n.trim();
  if (i === "") return {
    ok: !1,
    errorMessage: "Please enter a limit amount"
  };
  const r = parseInt(i, 10);
  return isNaN(r) || r <= 0 ? {
    ok: !1,
    errorMessage: "Limit must be a positive number"
  } : {
    ok: !0,
    hardLimit: r,
    noUsageBasedAllowed: !1
  };
}
function LHy(e) {
  return akr(e) === "fixed" ? e : null;
}
I();
function NHy(e, t) {
  return e instanceof t.Element;
}
function OHy({
  eventPath: e,
  targetWindow: t,
  usageTriggerElement: n
}) {
  const i = e.some(s => NHy(s, t) && s.classList.contains("composer-usage-limit-popover")),
    r = e.includes(n);
  return !i && !r;
}
function GQp(e) {
  return e > 0 && e < 1 ? 1 : Math.round(Math.min(Math.max(e, 0), 100));
}
function FHy(e) {
  const t = GQp(e.autoPercentUsed),
    n = GQp(e.apiPercentUsed);
  return `${e.autoTitle}: ${t}% used \xB7 ${e.apiTitle}: ${n}% used`;
}
function BHy(e) {
  return e.isInSeparateUsageBarsGroup ? e.spilloverCurrentUsageMessage ? e.spilloverCurrentUsageMessage : e.isAutoModelSelected ? e.autoModelSelectedDisplayMessage ?? e.displayMessage : e.namedModelSelectedDisplayMessage ?? e.displayMessage : e.displayMessage;
}
function UHy({
  displayMode: e,
  hasExpiredPromoReminder: t,
  usageDisplayEnabled: n,
  planUsage: i,
  spendLimitUsage: r,
  isInSeparateUsageBarsGroup: s,
  isAutoModelSelected: o
}) {
  if (e === "never") return !1;
  if (t) return !0;
  if (n === !1) return !1;
  if (e === "always") return i !== null;
  if (!i) return !1;
  const a = i.displayThreshold ?? 50;
  return (HHy({
    isAutoModelSelected: o,
    isInSeparateUsageBarsGroup: s,
    planUsage: i,
    spendLimitUsage: r
  }) ?? 0) >= a;
}
function $Hy(e, t) {
  const n = t?.limit ?? 0,
    i = e.limit + n;
  if (i > 0) {
    const r = e.used + (n > 0 ? t?.used ?? 0 : 0);
    return Math.min(r / i * 100, 100);
  }
  return e.usedPercentage;
}
function HHy(e) {
  if (e.planUsage !== null) return e.isInSeparateUsageBarsGroup ? e.isAutoModelSelected ? e.planUsage.totalPercentUsed ?? 0 : e.planUsage.apiPercentUsed ?? 0 : $Hy(e.planUsage, e.spendLimitUsage);
}
I();
var WHy = "cursor.creditGrantPrimaryDismissedPromos";
function GHy(e) {
  let t = null;
  for (const n of e) n.showInClient !== !0 || n.source !== "promo_campaign" || (!t || n.expiresAtMs < t.expiresAtMs) && (t = n);
  return t;
}
function jHy(e, t) {
  const n = e.allowedModelIds,
    i = e.allowedModelTags;
  if (n && n.length > 0) return cat(n);
  const r = (e.allowedModelSelections ?? []).find(s => s.maxMode !== !0 && s.parameters.length === 0);
  if (r !== void 0) return cat([r.modelId]);
  if (i && i.length > 0) {
    const s = t.filter(o => Nsa(o.name, o.clientDisplayName, i));
    return s.length === 0 ? null : cat(s.map(o => o.name));
  }
  return null;
}
function VHy(e) {
  return e ? {
    grantId: e.grantId,
    totalCents: BigInt(e.totalCents),
    promoModelId: e.promoModelId
  } : null;
}
function qHy(e) {
  const t = Number(e.totalCents) / 100;
  if (!Number.isFinite(t)) return null;
  const n = t === Math.floor(t) ? `$${Math.floor(t)}` : `$${t.toFixed(2)}`;
  return e.promoModelDisplayName ? `${n} free ${e.promoModelDisplayName} credits expired` : `${n} free credits expired`;
}
I(), ro();
import { useEffect as nVn, useMemo as jQp, useRef as zHy, useState as KHy } from "./react-runtime/react/esm-index-production.js";
var jWe = (e, t, n) => {
  e?.warn(`[usePromoExpirationReminder] ${t}`, n);
};
function YHy({
  activeGrants: e,
  availableModels: t,
  currentComposerModelId: n,
  composerMessageCount: i,
  storageService: r,
  usageLimitPolicyStatusService: s,
  composerLogService: o
}) {
  const [a, c] = FSr({
      storageService: r,
      key: WHy,
      scope: 0,
      target: 0,
      defaultValue: null
    }),
    [l, u] = KHy(null);
  nVn(() => {
    let f = !1;
    try {
      s.addConsumer(), f = !0;
    } catch (v) {
      jWe(o, "failed to register usage-limit consumer", v);
    }
    return () => {
      if (f) try {
        s.removeConsumer();
      } catch (v) {
        jWe(o, "failed to remove usage-limit consumer", v);
      }
    };
  }, [s]);
  const h = jQp(() => {
    try {
      return GHy(e);
    } catch (f) {
      return jWe(o, "failed to resolve active promo grant", f), null;
    }
  }, [e]);
  nVn(() => {
    try {
      if (!h) return;
      const f = Number(h.expiresAtMs);
      if (!Number.isFinite(f) || f <= 0) return;
      if (a?.grantId === h.grantId) {
        f > Date.now() && c(null);
        return;
      }
      if (!a && l === h.grantId) return;
      const v = rn.setTimeout(() => {
        try {
          const b = jHy(h, t);
          if (n === null || b !== null && n !== b) return;
          const y = {
            grantId: h.grantId,
            totalCents: h.totalCents.toString(),
            promoModelId: b
          };
          c(w => w?.grantId === y.grantId && w.totalCents === y.totalCents && w.promoModelId === y.promoModelId ? w : y);
        } catch (b) {
          jWe(o, "failed to apply promo expiration reminder", b);
        }
      }, Math.max(0, f - Date.now()));
      return () => rn.clearTimeout(v);
    } catch (f) {
      jWe(o, "failed to schedule promo expiration reminder", f);
      return;
    }
  }, [t, n, l, a, c, h]), nVn(() => {
    if (l) try {
      (!h || h.grantId !== l) && u(null);
    } catch (f) {
      jWe(o, "failed to clear dismissed promo reminder guard", f);
    }
  }, [l, h]), nVn(() => {
    if (a) try {
      if (n === null) return;
      a.promoModelId !== null && n !== a.promoModelId && c(null);
    } catch (f) {
      jWe(o, "failed to clear promo reminder on model mismatch", f);
    }
  }, [n, a, c]);
  const p = jQp(() => {
      try {
        return VHy(a);
      } catch (f) {
        return jWe(o, "failed to compute promo reminder payload", f), null;
      }
    }, [a]),
    g = zHy(void 0);
  return nVn(() => {
    try {
      const f = g.current;
      g.current = i, f !== void 0 && i > f && p !== null && (u(p.grantId), c(null));
    } catch (f) {
      jWe(o, "failed to clear promo reminder after user message", f);
    }
  }, [i, p, c]), p;
}
import { jsxs as l7, jsx as qIe, Fragment as VQp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var XHy = {
  "--cursor-icon-content": `"${Aee("gauge")}"`,
  "--icon-size": "14px"
};
function ZHy(e) {
  return new Date(e).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}