function U40(t) {
  const e = as(),
    {
      composerService: n
    } = e,
    {
      composerDataHandle: i,
      currentComposer: r
    } = v3n(() => t.composerDataHandle),
    s = vt(() => r().composerId),
    o = vt(() => r().createdFromBackgroundAgent?.bcId),
    a = vt(() => o() !== void 0),
    l = vt(() => {
      const Ce = o();
      if (Ce) return e.backgroundComposerDataService.data.backgroundComposers.find(De => De.bcId === Ce);
    }),
    c = vt(() => {
      const Ce = l();
      return Ce?.diffStats?.totalFiles ?? Ce?.cachedFileCount ?? 0;
    }),
    [u] = mtt(async () => {
      const Ce = await e.pathService.userHome();
      return fbe(Ce);
    }),
    d = vt(() => {
      if (r().isNAL) {
        const De = r().conversationState.fileStatesV2;
        return Object.keys(De).map(Re => A6(st.file(Re), e.workbenchEnvironmentService.remoteAuthority, e.pathService.defaultUriScheme).toString()).filter(Re => !b3n(Re, u(), e.workspaceContextService));
      }
      const Ce = Object.keys(r().codeBlockData || {});
      return Ce ? Ce.filter(De => {
        if (b3n(De, u(), e.workspaceContextService)) return !1;
        const Re = r().codeBlockData[De];
        return Object.values(Re).some(Me => !Me.isNotApplied);
      }) : [];
    }),
    h = LBg(i, {
      includeSubComposers: !0
    }),
    p = vt(() => a() ? [] : h().filter(Ce => !b3n(Ce.uri.toString(), u(), e.workspaceContextService))),
    f = vt(() => {
      const Ce = p();
      return Ce.length > 0 ? [...new Set(Ce.map(De => De.uri.toString()))] : !a() && t.forceVisible?.() && d().length > 0 ? d() : [];
    }, void 0, {
      equals: tOl
    }),
    g = vt(() => eOl(f())),
    _ = vt(() => a() ? c() : g().totalCount),
    {
      shouldShowCancel: b,
      shouldShowAcceptAll: y,
      shouldShowRejectAll: S
    } = Zks(i),
    k = vt(() => e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER)?.isCurrentlyRunningTerminalInForeground() ?? !1),
    w = vt(() => e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(t.composerDataHandle)),
    T = vt(() => e.composerDataService.getToolFormer(t.composerDataHandle)),
    I = vt(() => t.pendingDecisionGroup.length > 0),
    A = vt(() => t.pendingDecisionGroup.length === 0 ? null : t.pendingDecisionGroup[0].clientSideTool),
    P = vt(() => {
      if (!I() || !T()) return 0;
      const Ce = new Set();
      for (const De of t.pendingDecisionGroup) {
        const Re = T().getBubbleIdByToolCallId(De.toolCallId);
        if (!Re) continue;
        const Me = T().getBubbleData(Re);
        if (!Me) continue;
        const Fe = Me.tool;
        if (Fe === St.EDIT_FILE) {
          const we = Me.params?.relativeWorkspacePath;
          we && Ce.add(we);
        } else if (Fe === St.EDIT_FILE_V2) {
          const we = Me.params?.relativeWorkspacePath;
          we && Ce.add(we);
        }
      }
      return Ce.size;
    }),
    M = vt(() => {
      if (!I()) return "Keep All";
      const Ce = P();
      if (Ce === 1) {
        const De = A();
        return VIn[De]?.accept ?? "Keep";
      }
      if (Ce === 0 && t.pendingDecisionGroup.length === 1) {
        const De = A();
        return VIn[De]?.accept ?? "Keep";
      }
      return "Keep All";
    }),
    N = vt(() => {
      if (!I()) return "Undo All";
      const Ce = P();
      if (Ce === 1) {
        const De = A();
        return VIn[De]?.reject ?? "Undo";
      }
      if (Ce === 0 && t.pendingDecisionGroup.length === 1) {
        const De = A();
        return VIn[De]?.reject ?? "Undo";
      }
      return "Undo All";
    }),
    [O, U] = Yt(),
    j = JIt(O),
    $ = vt(() => e.keybindingService.lookupKeybinding(pot)?.getLabel() ?? void 0),
    H = vt(() => e.keybindingService.lookupKeybinding(JGt)?.getLabel() ?? void 0),
    W = "Review Changes",
    z = async () => {
      const De = r().createdFromBackgroundAgent?.bcId,
        Re = De !== void 0;
      if (e.analyticsService.trackEvent("review_changes.opened", {
        entrypoint: "composer_toolbar_button",
        composer_id: t.composerDataHandle.data.composerId
      }), Re) {
        await e.reviewChangesService.openOrUpdateReviewChangesEditor(t.composerDataHandle.data.composerId, {
          fromBackgroundAgent: {
            bcId: De
          }
        });
        return;
      }
      await e.reviewChangesService.openOrUpdateReviewChangesEditor(t.composerDataHandle.data.composerId, void 0);
    },
    K = vt(() => {
      const Ce = r();
      if (!Ce) return !1;
      const De = e.composerDataService.getComposerData(i()) ?? Ce;
      return De.gitWorktree?.worktreePath && De.applied === !0 ? !0 : !!(De.applied && De.appliedDiffs && De.appliedDiffs.length > 0);
    }),
    G = vt(() => p().length > 0),
    Y = vt(() => !!r()?.gitWorktree?.worktreePath),
    Q = vt(() => Y() ? K() : S() || K()),
    X = vt(() => !(Y() || !y())),
    ee = vt(() => {
      const Ce = t.chatStatus();
      return Ce === "generating" || Ce === "applying";
    }),
    te = vt(() => {
      if (!Y() || ee()) return !1;
      const Ce = r();
      return !Ce || (e.composerDataService.getComposerData(i()) ?? Ce).applied === !0 ? !1 : G() || t.shouldShowReviewChangesButton;
    }),
    ie = vt(() => !!(t.forceVisible?.() && t.hasAnyFiles() || I() && T() || b() && !t.hasPendingQuestionnaire || Q() || X() || te() || t.shouldShowReviewChangesButton || t.hasPendingEdits() || t.numFiles() > 0 || k() || w() || t.chatStatus() === "generating" && t.isBlockingUserDecision && !t.hasPendingQuestionnaire)),
    re = vt(() => !t.hasPendingQuestionnaire && ie()),
    se = vt(() => {
      const Ce = r();
      return Ce.isApplyingWorktree === !0 || Ce.isUndoingWorktree === !0;
    }),
    oe = vt(() => {
      const Ce = r();
      return Ce.isApplyingWorktree === !0 || Ce.isUndoingWorktree === !0;
    }),
    le = vt(() => K() ? "This agent will go back to the worktree" : "Undo all applied worktree changes"),
    ce = vt(() => {
      const Ce = r();
      if (!Ce) return 0;
      const De = e.composerDataService.getComposerData(i()) ?? Ce;
      if (De.applied !== !0) return 0;
      const Re = De.appliedDiffs?.length ?? 0;
      return Re > 0 ? Re : d().length;
    }),
    [ae, de] = Yt(!1);
  jn(() => {
    const Ce = r().isApplyingWorktree === !0;
    let De;
    Ce ? De = window.setTimeout(() => de(!0), 1e3) : de(!1), Zn(() => {
      De !== void 0 && window.clearTimeout(De);
    });
  });
  const ue = vt(() => K()),
    [pe, me] = Yt(!1);
  jn(() => {
    s(), me(!1);
  }), jn(() => {
    (!Q() || oe()) && me(!1);
  }), jn(() => {
    if (!pe()) return;
    const Ce = window.setTimeout(() => me(!1), 4e3);
    Zn(() => window.clearTimeout(Ce));
  });
  const fe = vt(() => !1),
    [be, ge, _e] = tye(),
    Ee = 140,
    ye = Ce => {
      const De = Ce.getBoundingClientRect();
      return {
        x: De.right - Ee,
        y: De.top - 4
      };
    },
    Te = vt(() => {
      const Ce = [];
      return Y() ? K() && Ce.push({
        id: "undo-action",
        title: "Undo Apply",
        isDisabled: oe(),
        hintText: le(),
        onClick: async () => {
          const De = s();
          await e.composerService.undoAllAppliedChanges(De), _e();
        }
      }) : Q() && Ce.push({
        id: "undo-action",
        title: K() ? "Undo Apply" : "Undo",
        isDisabled: oe(),
        hintText: K() ? le() : void 0,
        onClick: async () => {
          const De = s(),
            Re = e.composerDataService.getComposerData(i());
          if (Re?.applied && Re?.appliedDiffs && Re.appliedDiffs.length > 0) {
            await e.composerService.undoAllAppliedChanges(De);
            return;
          }
          t.onRejectAllOverrideClick ? t.onRejectAllOverrideClick() : n.rejectAll(De), _e();
        }
      }), X() && Ce.push({
        id: "keep-action",
        title: "Keep",
        isDisabled: se(),
        hintText: "Accept all changes",
        onClick: async () => {
          const De = s();
          _e(), await n.acceptAll(De), await iat(e, "composer");
        }
      }), te() && Ce.push({
        id: "apply-action",
        title: "Apply",
        isDisabled: se(),
        hintText: "Apply changes to the main working directory",
        onClick: async () => {
          const De = s();
          await e.composerService.applyWorktreeToCurrentBranch(De), _e();
        }
      }), Ce.length === 0 ? [] : [{
        type: "items",
        items: Ce
      }];
    });
  return (() => {
    var Ce = K7g(),
      De = Ce.firstChild,
      Re = De.firstChild;
    return td(U, Ce), De.style.setProperty("display", "flex"), De.style.setProperty("align-items", "center"), De.style.setProperty("width", "100%"), De.style.setProperty("height", "26px"), je(De, Ie(Bt, {
      get when() {
        return Kr(() => !t.hasPendingQuestionnaire)() && ie();
      },
      get children() {
        var Me = V7g(),
          Fe = Me.firstChild,
          we = Fe.firstChild;
        return Me.addEventListener("mouseup", () => {
          t.isDragging?.() || t.canShowFileList() && t.onToggleFileList();
        }), Fe.style.setProperty("display", "flex"), Fe.style.setProperty("align-items", "center"), Fe.style.setProperty("gap", "4px"), je(Fe, Ie(Bt, {
          get when() {
            return t.canShowFileList();
          },
          get children() {
            var $e = Hws();
            return $e.style.setProperty("color", "var(--cursor-icon-secondary)"), $e.style.setProperty("font-size", "14px"), $e.style.setProperty("flex-shrink", "0"), Wn(Le => {
              var qe = t.isFileListExpanded() ? "rotate(90deg)" : "rotate(0deg)",
                Ue = ni.asClassName(yt.chevronRight);
              return qe !== Le.e && ((Le.e = qe) != null ? $e.style.setProperty("transform", qe) : $e.style.removeProperty("transform")), Ue !== Le.t && Lr($e, Le.t = Ue), Le;
            }, {
              e: void 0,
              t: void 0
            }), $e;
          }
        }), we), je(we, Ie(o2, {
          fallback: [],
          get children() {
            return [Ie(Up, {
              get when() {
                return t.hasPendingEdits();
              },
              get children() {
                var $e = $7g(),
                  Le = $e.firstChild;
                return je($e, _, Le), je($e, () => _() === 1 ? "" : "s", null), $e;
              }
            }), Ie(Up, {
              get when() {
                return Kr(() => !!(Y() && K()))() && ce() > 0;
              },
              get children() {
                var $e = H7g(),
                  Le = $e.firstChild,
                  qe = Le.nextSibling,
                  Ue = qe.nextSibling;
                return je($e, ce, Le), je($e, () => ce() === 1 ? "" : "s", qe), $e;
              }
            }), Ie(Up, {
              get when() {
                return Kr(() => !!t.forceVisible?.())() && t.hasAnyFiles();
              },
              get children() {
                var $e = W7g(),
                  Le = $e.firstChild;
                return je($e, _, Le), je($e, () => _() === 1 ? "" : "s", null), $e;
              }
            }), Ie(Up, {
              get when() {
                return k();
              },
              get children() {
                var $e = G7g(),
                  Le = $e.firstChild;
                return je($e, Ie(oct, {
                  show: !0
                }), null), $e;
              }
            }), Ie(Up, {
              get when() {
                return w();
              },
              get children() {
                var $e = q7g(),
                  Le = $e.firstChild;
                return je($e, Ie(oct, {
                  show: !0
                }), null), $e;
              }
            }), Ie(Up, {
              get when() {
                return t.chatStatus() === "generating" && t.isBlockingUserDecision && !t.hasPendingQuestionnaire;
              },
              get children() {
                var $e = z7g(),
                  Le = $e.firstChild;
                return je($e, Ie(oct, {
                  show: !0
                }), null), $e;
              }
            }), Ie(Up, {
              get when() {
                return Kr(() => t.chatStatus() in Wws && t.chatStatus() !== "completed")() && !(t.hasPendingQuestionnaire && t.chatStatus() === "generating");
              },
              get children() {
                var $e = Hws();
                return je($e, () => Wws[t.chatStatus()].label, null), je($e, Ie(Bt, {
                  get when() {
                    return Wws[t.chatStatus()].loading;
                  },
                  get children() {
                    return Ie(oct, {
                      show: !0
                    });
                  }
                }), null), $e;
              }
            })];
          }
        })), Wn($e => {
          var Le = {
              ...XLi(t.canShowFileList())
            },
            qe = {
              color: "var(--cursor-icon-secondary)",
              ...QQt()
            };
          return $e.e = Ka(Me, Le, $e.e), $e.t = Ka(we, qe, $e.t), $e;
        }, {
          e: void 0,
          t: void 0
        }), Me;
      }
    }), Re), Re.style.setProperty("display", "flex"), Re.style.setProperty("align-items", "center"), Re.style.setProperty("justify-content", "flex-end"), Re.style.setProperty("margin", "0px"), Re.style.setProperty("padding", "4px"), Re.style.setProperty("gap", "4px"), Re.style.setProperty("flex-shrink", "0"), Re.style.setProperty("overflow", "visible"), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !!I())() && T();
      },
      get children() {
        return Ie(dl, {
          variant: "text",
          onClick: () => {
            const Me = T();
            if (Me) for (const Fe of t.pendingDecisionGroup) Me.rejectToolCall(Fe.toolCallId);
          },
          get style() {
            return QMe();
          },
          get hintText() {
            return Kr(() => j().width <= VGt)() ? N() + (H() ? " " + H() : "") : void 0;
          },
          get children() {
            return [Kr(() => N()), Kr(() => Kr(() => !!(j().width > VGt && H()))() ? " " + H() : "")];
          }
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !!I())() && T();
      },
      get children() {
        return Ie(dl, {
          variant: "secondary",
          class: "py-0",
          onClick: () => {
            const Me = T();
            if (Me) for (const Fe of t.pendingDecisionGroup) Me.acceptToolCall(Fe.toolCallId);
          },
          get style() {
            return QMe();
          },
          get hintText() {
            return Kr(() => j().width <= VGt)() ? `${M()} (${gbe("\u23CE")})` : void 0;
          },
          get children() {
            return [Kr(() => M()), Kr(() => Kr(() => j().width > VGt)() ? " " + gbe("\u23CE") : "")];
          }
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return !(I() && T()) && b() && !t.hasPendingQuestionnaire;
      },
      get children() {
        return Ie(dl, {
          variant: "text",
          onClick: Me => {
            const Fe = r().createdFromBackgroundAgent?.bcId;
            if (Fe) {
              Me.stopPropagation(), Me.preventDefault(), e.backgroundComposerService.archiveBackgroundComposer(Fe);
              return;
            }
            const we = e.composerDataService.resolveComposerIdToSelected(s());
            n.cancelCurrentStep(we), e.analyticsService.trackEvent("composer.cancel_chat", {
              composerId: s(),
              source: "composer_cancel_button"
            });
          },
          get style() {
            return QMe();
          },
          get keybinding() {
            return Kr(() => j().width > VGt)() ? $() : void 0;
          },
          children: "Stop"
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !!fe())() && (Q() || X() || te());
      },
      get children() {
        return Ie(Z_, {
          get codicon() {
            return yt.ellipsisTwo;
          },
          onClick: Me => {
            Me.stopPropagation();
            const Fe = Me.currentTarget;
            ge(ye(Fe));
          },
          hintText: "More actions",
          class: "[&>span]:!text-[14px]"
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !fe())() && Q();
      },
      get children() {
        return Ie(dl, {
          variant: "text",
          onClick: () => {
            (async () => {
              if (!pe()) {
                me(!0);
                return;
              }
              me(!1);
              const Me = s(),
                Fe = e.composerDataService.getComposerData(i());
              if (Y() && ue()) {
                await e.composerService.undoAllAppliedChanges(Me);
                return;
              }
              if (Fe?.applied && Fe?.appliedDiffs && Fe.appliedDiffs.length > 0) {
                await e.composerService.undoAllAppliedChanges(Me);
                return;
              }
              Y() || (t.onRejectAllOverrideClick ? t.onRejectAllOverrideClick() : n.rejectAll(Me));
            })();
          },
          get style() {
            return {
              ...QMe(),
              cursor: oe() ? "default" : void 0
            };
          },
          get disabled() {
            return oe();
          },
          keybinding: void 0,
          get hintText() {
            return Kr(() => !!pe())() ? "Click again to confirm undo" : Kr(() => !!ue())() ? le() : void 0;
          },
          get children() {
            return Kr(() => !!pe())() ? "Confirm" : t.rejectAllLabelOverride ?? (ue() ? "Undo Apply" : _() > 1 ? "Undo All" : "Undo");
          }
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !fe())() && X();
      },
      get children() {
        return Ie(dl, {
          get variant() {
            return t.shouldShowReviewChangesButton ? "text" : "secondary";
          },
          class: "py-0",
          onClick: () => {
            (async () => {
              const Me = s();
              await n.acceptAll(Me), await iat(e, "composer");
            })();
          },
          get style() {
            return {
              ...QMe(),
              cursor: se() ? "default" : void 0
            };
          },
          showLoadingSpinner: !1,
          get disabled() {
            return se();
          },
          hintText: "Accept all changes",
          keybinding: void 0,
          get children() {
            return _() > 1 ? "Keep All" : "Keep";
          }
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return Kr(() => !fe())() && te();
      },
      get children() {
        return Ie(dl, {
          variant: "text",
          class: "py-0",
          onClick: () => {
            (async () => {
              const Me = s();
              await e.composerService.applyWorktreeToCurrentBranch(Me);
            })();
          },
          get style() {
            return {
              ...QMe(),
              cursor: se() ? "default" : void 0
            };
          },
          get showLoadingSpinner() {
            return ae();
          },
          get disabled() {
            return se();
          },
          hintText: "Apply changes to the main working directory",
          keybinding: void 0,
          children: "Apply"
        });
      }
    }), null), je(Re, Ie(Bt, {
      get when() {
        return t.shouldShowReviewChangesButton;
      },
      get children() {
        return Ie(dl, {
          variant: "secondary",
          class: "py-0",
          onClick: z,
          get style() {
            return QMe();
          },
          hintText: W,
          get children() {
            return t.reviewButtonText ?? "Review";
          }
        });
      }
    }), null), je(Ce, Ie(Bt, {
      get when() {
        return be() !== null;
      },
      get children() {
        return Ie(RMe, {
          get position() {
            return be();
          },
          onClose: _e,
          get sections() {
            return Te();
          },
          width: Ee
        });
      }
    }), null), je(Ce, Ie(Bt, {
      get when() {
        return Kr(() => !!t.isFileListExpanded())() && t.canShowFileList();
      },
      get children() {
        return Ie(M40, {
          composerDataHandle: i,
          get groupedFiles() {
            return g();
          }
        });
      }
    }), null), Wn(Me => {
      var Fe = {
          ...t.styles
        },
        we = re() ? "space-between" : "flex-end";
      return Me.e = Ka(Ce, Fe, Me.e), we !== Me.t && ((Me.t = we) != null ? De.style.setProperty("justify-content", we) : De.style.removeProperty("justify-content")), Me;
    }, {
      e: void 0,
      t: void 0
    }), Ce;
  })();
}
var O4l,
  I7g,
  x7g,
  A7g,
  R7g,
  P7g,
  M7g,
  D7g,
  N7g,
  L7g,
  O7g,
  F7g,
  Hws,
  B7g,
  yNn,
  U7g,
  F4l,
  j7g,
  $7g,
  H7g,
  W7g,
  G7g,
  q7g,
  z7g,
  V7g,
  K7g,
  Y7g,
  QQt,
  XLi,
  Wws,
  j40 = L({
    "ComposerToolbar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ju(), qn(), gu(), ba(), og(), Lu(), vs(), Ri(), Rr(), na(), Sn(), S_(), Xk(), Mle(), YQt(), FHe(), jm(), Pw(), Vo(), W1(), BF(), rye(), hXt(), P_s(), KLl(), nye(), NBg(), f9e(), TP(), zo(), PRl(), Act(), Ble(), c5(), BT(), TQt(), zbe(), UO(), xv(), PMn(), k3g(), C3g(), Bie(), Vg(), Bg(), HF0(), BNi(), r6l(), gme(), GF0(), LC(), VF0(), w4l(), KI(), FBg(), BB(), XQt(), aOl(), r40(), _3n(), HBg(), qBg(), e7(), VBg(), l40(), p40(), m40(), D40(), gNn(), bks(), E7g(), O4l = Ct("<div class=composer-toolbar-queue-item-list>"), I7g = Ct("<div class=composer-toolbar-queue-item><div><div>"), x7g = Ct('<div class="composer-toolbar-queue-item-drop-indicator before">'), A7g = Ct('<div class="anysphere-icon-button flex !w-auto items-center cursor-pointer whitespace-nowrap select-none text-white ![color:var(--vscode-editor-foreground,white)]"><span></span><span aria-hidden=true>'), R7g = Ct("<div data-queue-action=edit>"), P7g = Ct("<div data-queue-action=send>"), M7g = Ct("<div data-queue-action=menu>"), D7g = Ct("<div><div data-queue-action=remove>"), N7g = Ct('<div class="composer-toolbar-queue-item-drop-indicator after">'), L7g = Ct("<div class=composer-toolbar-queue-item-wrapper><div><div></div><div>"), O7g = Ct('<svg class=composer-toolbar-background-job-cursor-icon viewBox="0 0 468 532"aria-hidden=true><path d=M444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39Z fill=none stroke=currentColor stroke-width=28 stroke-linejoin=round>'), F7g = Ct("<div class=composer-toolbar-background-job-item-list>"), Hws = Ct("<span>"), B7g = Ct('<div class="composer-toolbar-background-job-item composer-toolbar-background-job-item-clickable"><div class=composer-toolbar-background-job-item-icon></div><div><div class=composer-toolbar-background-job-item-text></div></div><div class=composer-toolbar-background-job-item-actions>'), yNn = Ct("<div>"), U7g = Ct("<div><div><div><div><span></span><div></div></div></div><div>"), F4l = Ct("<div><div><div class=composer-toolbar-section-header><div><span></span><div class=composer-toolbar-section-header-label>"), j7g = Ct("<div id=composer-toolbar-section>"), $7g = Ct("<span class=cursor-pointer> File"), H7g = Ct("<span> File<!> edited"), W7g = Ct("<span> File"), G7g = Ct("<span>Running Terminal Command"), q7g = Ct("<span>Waiting for Review"), z7g = Ct("<span>Waiting for Approval"), V7g = Ct("<div class=composer-toolbar-section-header><div><div class=composer-toolbar-section-header-label>"), K7g = Ct("<div><div><div>"), Y7g = tx(T7g), QQt = () => ({
        margin: "0",
        "font-size": "12px",
        "flex-shrink": 0,
        "white-space": "nowrap",
        "text-overflow": "ellipsis",
        overflow: "hidden",
        "flex-basis": 0,
        "flex-grow": 1
      }), XLi = (t = !1, e) => ({
        "text-wrap": "nowrap",
        "text-overflow": "ellipsis",
        overflow: "hidden",
        "flex-grow": 1,
        "flex-basis": 0,
        display: "inline-flex",
        "align-items": "center",
        "flex-wrap": "nowrap",
        gap: "4px",
        padding: "4px 8px",
        cursor: t ? "pointer" : "default",
        ...(e ? {
          "min-width": e
        } : {})
      }), Wws = {
        generating: {
          label: "Generating",
          loading: !0
        },
        applying: {
          label: "Applying",
          loading: !0
        },
        running: {
          label: "Running Capabilities",
          loading: !0
        },
        cancelled: {
          label: "Stopped",
          loading: !1
        },
        completed: {
          label: "Completed",
          loading: !1
        }
      };
    }
  });
function $40(t) {
  return t.startsWith("Get ") ? t : `Get ${t}`;
}
function H40(t, e) {
  return t.includedUsagePeriod === "weekly" ? t.includedUsageResetsAt : e ?? t.billingCycleEnd;
}
function W40(t, e = Date.now()) {
  if (t.includedUsagePeriod === "weekly") {
    const i = t.includedUsageResetsAt;
    return i ? `Weekly usage resets on ${B4l(i)} (${Q7g(i, e)})` : void 0;
  }
  const n = t.billingCycleEnd;
  return n ? `Usage limits reset on ${B4l(n)} (${Q7g(n, e)})` : void 0;
}
function G40(t) {
  switch (t) {
    case "pro":
    case "pro_plus":
    case "ultra":
      return !0;
    default:
      return !1;
  }
}
function q40(t, e) {
  if (t === null) return Q40(e);
  const {
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } = t;
  return t.dashboardAction !== void 0 ? {
    handOff: {
      kind: "dashboardAction",
      dashboardAction: t.dashboardAction
    },
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } : G40(t.tier) ? {
    handOff: {
      kind: "checkout",
      tier: t.tier
    },
    name: n,
    amount: i,
    price: r,
    description: s,
    includedUsagePeriod: o
  } : null;
}
function z40(t) {
  return t?.handOff.kind === "dashboardAction" ? t : null;
}
function Gws(t, e) {
  return t === void 0 ? {
    kind: "pending",
    label: H4l,
    description: W4l
  } : X7g(t, e);
}
async function qws(t, e) {
  const n = t.kind === "pending" ? await V40(e.usageDataService) : t;
  switch (n.kind) {
    case "unifiedPlanPicker":
      e.unifiedSkuBillingService.openUnifiedPlanPicker();
      return;
    case "unifiedHandOff":
      return e.unifiedSkuBillingService.runUpgradeHandOff(n.dashboardAction);
    case "stripePro":
      return e.startStripePro();
  }
}
async function V40(t) {
  const e = await t.ensurePlanInfo();
  return X7g(e?.isMerged ?? !1, t.nextUpgrade());
}
function X7g(t, e) {
  if (!t) return {
    kind: "stripePro"
  };
  const n = e?.dashboardAction;
  return e === null || n === void 0 ? {
    kind: "unifiedPlanPicker",
    label: H4l,
    description: W4l
  } : {
    kind: "unifiedHandOff",
    label: `Upgrade to ${e.name}`,
    description: e.description,
    dashboardAction: n
  };
}
function B4l(t) {
  return new Date(t).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  });
}
function Q7g(t, e = Date.now()) {
  const n = t - e;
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
function K40(t) {
  return new Date(t).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}
function oDe(t) {
  const e = Math.round(t);
  return Math.abs(t - e) < .01 ? e.toString() : t.toFixed(2);
}
function U4l(t) {
  const e = t ?? 0;
  return e > 0 && e < 1 ? 1 : Math.min(e, 100);
}
function Y40(t) {
  return t.showsUnifiedBilling === !0 ? "unified" : t.membershipType === Ur.EXPRESS ? "cursorModelsOnly" : t.usesSpilloverUsageDisplay ? "split" : "total";
}
function X40(t) {
  const {
    membershipType: e,
    subscriptionStatus: n,
    isEnterprise: i
  } = t;
  switch (e) {
    case Ur.ENTERPRISE:
      return {
        planName: i ? "Enterprise" : "Team",
        includedAmount: 0,
        price: ""
      };
    case Ur.ULTRA:
      return {
        planName: "Ultra",
        includedAmount: 400,
        price: ""
      };
    case Ur.PRO_PLUS:
      return {
        planName: n === "trialing" ? "Pro+ Trial" : "Pro+",
        includedAmount: 70,
        price: "$60/mo"
      };
    case Ur.PRO:
      return {
        planName: n === "trialing" ? "Pro Trial" : "Pro",
        includedAmount: 20,
        price: "$20/mo"
      };
    case Ur.PRO_STUDENT:
      return {
        planName: "Pro",
        includedAmount: 20,
        price: ""
      };
    case Ur.EXPRESS:
      return {
        planName: "Start",
        includedAmount: 0,
        price: ""
      };
    case Ur.FREE_TRIAL:
      return {
        planName: "Pro Trial",
        includedAmount: 20,
        price: ""
      };
    case Ur.FREE:
      return {
        planName: "Free",
        includedAmount: 0,
        price: ""
      };
    case Ur.PREMIUM:
      return {
        planName: "Premium",
        includedAmount: 0,
        price: ""
      };
    case Ur.PLUS:
      return {
        planName: "Plus",
        includedAmount: 0,
        price: ""
      };
    case Ur.SUPER:
      return {
        planName: "Super",
        includedAmount: 0,
        price: ""
      };
    case Ur.UNIFIED_ULTRA:
      return {
        planName: "Ultra",
        includedAmount: 0,
        price: ""
      };
    default:
      {
        const r = e;
        return {
          planName: "Free",
          includedAmount: 0,
          price: ""
        };
      }
  }
}
function Q40(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
    case Ur.PRO:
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
    case Ur.PRO_PLUS:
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
function j4l(t) {
  const {
    membershipType: e,
    subscriptionStatus: n
  } = t;
  return e === Ur.FREE || e === Ur.FREE_TRIAL || e === Ur.EXPRESS || GFe(e) ? !0 : (e === Ur.PRO || e === Ur.PRO_PLUS) && n === "trialing";
}
function Z40(t) {
  const {
    membershipType: e,
    subscriptionStatus: n,
    shouldGetTrialFromGates: i
  } = t;
  return GFe(e) ? null : e === Ur.FREE ? i ? {
    buttonText: "Free 7-day trial",
    tier: "pro",
    allowTrial: !0
  } : {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  } : e === Ur.FREE_TRIAL ? {
    buttonText: "Start Pro Now",
    tier: "pro",
    allowTrial: !0
  } : e === Ur.EXPRESS ? {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  } : e === Ur.PRO && n === "trialing" ? {
    buttonText: "Start Pro Now",
    tier: "pro",
    allowTrial: !0
  } : e === Ur.PRO_PLUS && n === "trialing" ? {
    buttonText: "Start Pro+ Now",
    tier: "pro_plus",
    allowTrial: !0
  } : {
    buttonText: "Upgrade to Pro now",
    tier: "pro",
    allowTrial: !1
  };
}
function J40(t) {
  return t === Ur.FREE_TRIAL ? {
    buttonText: "Start Pro Now",
    tier: "pro"
  } : t === Ur.PRO ? {
    buttonText: "Start Pro Now",
    tier: "pro"
  } : t === Ur.PRO_PLUS ? {
    buttonText: "Start Pro+ Now",
    tier: "pro_plus"
  } : {
    buttonText: "Start Plan Now",
    tier: "pro"
  };
}
function zws(t) {
  return t === null ? "disabled" : t >= SNn ? "unlimited" : "fixed";
}
function e90(t) {
  return t.noUsageBasedAllowed === !0 ? {
    hardLimit: null,
    inputValue: ""
  } : t.hardLimit >= SNn ? {
    hardLimit: SNn,
    inputValue: ""
  } : {
    hardLimit: t.hardLimit,
    inputValue: t.hardLimit.toString()
  };
}
function t90(t) {
  const {
      savedHardLimit: e,
      mode: n,
      inputValue: i
    } = t,
    r = zws(e);
  if (r !== n) return !0;
  if (r === "fixed" && n === "fixed") {
    const s = i.trim();
    if (s === "") return !0;
    const o = parseInt(s, 10);
    return isNaN(o) ? !0 : o !== e;
  }
  return !1;
}
function n90(t) {
  const {
    mode: e,
    inputValue: n
  } = t;
  if (e === "disabled") return {
    ok: !0,
    hardLimit: 0,
    noUsageBasedAllowed: !0
  };
  if (e === "unlimited") return {
    ok: !0,
    hardLimit: SNn,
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
function i90(t) {
  return zws(t) === "fixed" ? t : null;
}
var SNn,
  $4l,
  Z7g,
  H4l,
  W4l,
  WTe = L({
    "planUsage.js"() {
      "use strict";

      E(), Hm(), SNn = 2147483647, $4l = "Grok and Composer Usage", Z7g = "Non-Grok usage and usage beyond limits consumes additional usage.", H4l = "Upgrade your plan", W4l = "Choose a plan with more usage";
    }
  }),
  r90 = L({
    "ComposerUsageLimitBar.css"() {}
  });
function s90(t, e) {
  return t instanceof e.Element;
}
function o90({
  eventPath: t,
  targetWindow: e,
  usageTriggerElement: n
}) {
  const i = t.some(s => s90(s, e) && s.classList.contains("composer-usage-limit-popover")),
    r = t.includes(n);
  return !i && !r;
}
function G4l(t) {
  return t > 0 && t < 1 ? 1 : Math.round(Math.min(Math.max(t, 0), 100));
}
function a90(t) {
  const e = G4l(t.autoPercentUsed),
    n = G4l(t.apiPercentUsed);
  return `${t.autoTitle}: ${e}% used \xB7 ${t.apiTitle}: ${n}% used`;
}
function l90(t) {
  return t.isInSeparateUsageBarsGroup ? t.spilloverCurrentUsageMessage ? t.spilloverCurrentUsageMessage : t.isAutoModelSelected ? t.autoModelSelectedDisplayMessage ?? t.displayMessage : t.namedModelSelectedDisplayMessage ?? t.displayMessage : t.displayMessage;
}
function J7g({
  displayMode: t,
  hasExpiredPromoReminder: e,
  usageDisplayEnabled: n,
  planUsage: i,
  spendLimitUsage: r,
  isInSeparateUsageBarsGroup: s,
  isAutoModelSelected: o
}) {
  if (t === "never") return !1;
  if (e) return !0;
  if (n === !1) return !1;
  if (t === "always") return i !== null;
  if (!i) return !1;
  const a = i.displayThreshold ?? 50;
  return (e8g({
    isAutoModelSelected: o,
    isInSeparateUsageBarsGroup: s,
    planUsage: i,
    spendLimitUsage: r
  }) ?? 0) >= a;
}
function c90(t, e) {
  const n = e?.limit ?? 0,
    i = t.limit + n;
  if (i > 0) {
    const r = t.used + (n > 0 ? e?.used ?? 0 : 0);
    return Math.min(r / i * 100, 100);
  }
  return t.usedPercentage;
}
function e8g(t) {
  if (t.planUsage !== null) return t.isInSeparateUsageBarsGroup ? t.isAutoModelSelected ? t.planUsage.totalPercentUsed ?? 0 : t.planUsage.apiPercentUsed ?? 0 : c90(t.planUsage, t.spendLimitUsage);
}
var t8g = L({
  "composerUsageStatusBarUtils.js"() {
    "use strict";

    E();
  }
});
function u90(t) {
  let e = null;
  for (const n of t) n.showInClient !== !0 || n.source !== "promo_campaign" || (!e || n.expiresAtMs < e.expiresAtMs) && (e = n);
  return e;
}
function d90(t, e) {
  const n = t.allowedModelIds,
    i = t.allowedModelTags;
  if (n && n.length > 0) return aBe(n);
  const r = (t.allowedModelSelections ?? []).find(s => s.maxMode !== !0 && s.parameters.length === 0);
  if (r !== void 0) return aBe([r.modelId]);
  if (i && i.length > 0) {
    const s = e.filter(o => lws(o.name, o.clientDisplayName, i));
    return s.length === 0 ? null : aBe(s.map(o => o.name));
  }
  return null;
}
function h90(t) {
  return t ? {
    grantId: t.grantId,
    totalCents: BigInt(t.totalCents),
    promoModelId: t.promoModelId
  } : null;
}