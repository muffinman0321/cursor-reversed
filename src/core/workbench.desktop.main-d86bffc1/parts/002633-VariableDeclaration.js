var ODS = e => {
    const t = xr(),
      [n, i] = $t(),
      r = $rt(n),
      [s, o] = $t(!1),
      a = async () => {
        const q = e.bcId;
        t.backgroundComposerDataService.setData("backgroundComposers", z => z.bcId === q, "isApplyingChangesLocally", !0);
        try {
          await t.commandService.executeCommand(UCr.ID, {
            bcId: q
          });
        } catch (z) {
          console.error("Apply changes command failed:", z);
        } finally {
          t.backgroundComposerDataService.setData("backgroundComposers", z => z.bcId === q, "isApplyingChangesLocally", !1);
        }
      },
      [c, l] = $t(void 0),
      [u, h] = $t(void 0);
    sn(() => {
      const q = e.bcId;
      let z = !1;
      (async () => {
        try {
          const Z = await t.backgroundComposerCachedDetailsStorageService.getCachedDetails(q);
          if (z) return;
          Z?.detailedDiff && l(Z.detailedDiff), Z?.bc?.baseBranch && h(t.backgroundComposerService.getCanonicalBaseBranch(Z.bc.baseBranch));
        } catch {}
      })(), Rn(() => {
        z = !0;
      });
    });
    const p = He(() => c()),
      g = He(() => t.backgroundComposerService.bcIdForThisWindow() === e.bcId),
      f = He(() => {
        const q = t.backgroundComposerDataService;
        return q.bcIdForThisWindow() === e.bcId ? q.data.backgroundComposers.find(Y => Y.bcId === e.bcId) : q.getBcDataInMainWindow(e.bcId);
      }),
      v = He(() => f()?.isApplyingChangesLocally ?? !1),
      [b, y] = $t(yo.UNSPECIFIED);
    sn(() => {
      const q = e.composerStatus();
      if (q === b()) return;
      const z = e.bcId;
      let Y = !1;
      (async () => {
        try {
          if (q !== yo.FINISHED) return;
          await t.backgroundComposerService.ensureDiffStatsForBc(z, !0);
        } catch (Z) {
          console.warn("[BackgroundComposerToolBar] Failed to get background composer changes hash", Z);
        } finally {
          Y || y(q);
        }
      })(), Rn(() => {
        Y = !0;
      });
    });
    const w = He(() => g() ? t.backgroundComposerDataService.doesInWindowBCHaveDiffsReactive() : !!p() && (p()?.diff?.diffs?.length ?? 0) > 0),
      E = He(() => g() ? t.backgroundComposerDataService.data.inWindowBackgroundComposerLoadingStatus !== "done" : !1),
      x = He(() => {
        const q = p();
        if (!q) return f()?.cachedFileCount ?? 0;
        let z = q.diff?.diffs.length || 0;
        return (q.submoduleDiffs || []).forEach(Y => {
          z += Y.diff?.diffs.length || 0;
        }), z;
      }),
      A = He(() => x() > 0),
      M = He(() => t.composerDataService.scanLoadedComposersForBackgroundAgentId(e.bcId)),
      D = He(() => {
        const q = M();
        if (!q) return !1;
        const z = t.composerDataService.getComposerDataIfLoaded(q);
        return !!(z?.applied && z?.appliedDiffs && z.appliedDiffs.length > 0);
      }),
      L = He(() => {
        const q = M();
        return q ? t.composerDataService.getComposerDataIfLoaded(q)?.isApplyingWorktree === !0 : !1;
      }),
      O = He(() => {
        const q = M();
        return q ? t.composerDataService.getComposerDataIfLoaded(q)?.isUndoingWorktree === !0 : !1;
      }),
      F = UN(r8e),
      H = He(() => e.composerStatus() === yo.RUNNING && !e.isPaused()),
      B = He(() => x() > 0),
      G = async () => {
        const q = t.composerDataService.scanLoadedComposersForBackgroundAgentId(e.bcId);
        if (!q) {
          t.notificationService.error("No associated composer found for this background agent");
          return;
        }
        t.analyticsService.trackEvent("review_changes.opened", {
          entrypoint: "background_composer_followup",
          composer_id: q
        }), await t.reviewChangesService.openOrUpdateReviewChangesEditor(q, {
          fromBackgroundAgent: {
            bcId: e.bcId
          }
        });
      },
      j = He(() => {
        if (e.composerStatus() === yo.CREATING) return !1;
        if (!g()) {
          const Z = e.composerStatus(),
            X = w() && Z !== yo.RUNNING && Z !== yo.CREATING;
          return A() || B() || X;
        }
        const q = e.composerStatus(),
          z = A() || E() || q === yo.CREATING || q === yo.RUNNING,
          Y = e.isPaused() || q !== yo.FINISHED && !e.isPaused();
        return z || Y;
      });
    return _e(Dt, {
      get when() {
        return j();
      },
      get children() {
        var q = PDS(),
          z = q.firstChild;
        return ou(i, q), q.style.setProperty("display", "flex"), q.style.setProperty("flex-direction", "column"), q.style.setProperty("width", "calc(100% - 18px)"), q.style.setProperty("margin", "0px auto"), q.style.setProperty("padding", "0px 4px 0px 0px"), q.style.setProperty("background", "var(--vscode-input-background)"), q.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), q.style.setProperty("border-bottom", "none"), q.style.setProperty("border-top-left-radius", "8px"), q.style.setProperty("border-top-right-radius", "8px"), q.style.setProperty("box-sizing", "border-box"), z.style.setProperty("display", "flex"), z.style.setProperty("justify-content", "space-between"), z.style.setProperty("align-items", "center"), `${n8e + 2}px` != null ? z.style.setProperty("height", `${n8e + 2}px`) : z.style.removeProperty("height"), Fe(z, _e(Dt, {
          get when() {
            return B();
          },
          get fallback() {
            return _e(Dt, {
              get when() {
                return A();
              },
              get children() {
                var Y = LDS(),
                  Z = Y.firstChild,
                  X = Z.nextSibling,
                  K = X.firstChild,
                  Q = K.firstChild;
                return Y.addEventListener("click", () => {
                  o(!s());
                }), Z.style.setProperty("color", "var(--vscode-foreground)"), Z.style.setProperty("opacity", "0.6"), Z.style.setProperty("font-size", "12px"), Z.style.setProperty("flex-shrink", "0"), Fe(K, x, Q), Fe(K, () => x() === 1 ? "" : "s", null), Dn(te => {
                  var ee = {
                      ...imm(!0, "120px")
                    },
                    ne = s() ? "rotate(90deg)" : "rotate(0deg)",
                    oe = Ft.asClassName(Oe.chevronRight),
                    ce = {
                      color: "var(--vscode-input-placeholderForeground)",
                      ...nmm()
                    };
                  return te.e = Oa(Y, ee, te.e), ne !== te.t && ((te.t = ne) != null ? Z.style.setProperty("transform", ne) : Z.style.removeProperty("transform")), oe !== te.a && Ki(Z, te.a = oe), te.o = Oa(X, ce, te.o), te;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                }), Y;
              }
            });
          },
          get children() {
            var Y = MDS(),
              Z = Y.firstChild,
              X = Z.nextSibling,
              K = X.firstChild;
            return Z.style.setProperty("color", "var(--vscode-foreground)"), Z.style.setProperty("opacity", "0.6"), Z.style.setProperty("font-size", "12px"), Z.style.setProperty("flex-shrink", "0"), Z.style.setProperty("transition", "transform 0.1s"), X.addEventListener("click", G), Fe(X, x, K), Fe(X, () => x() > 1 ? "s" : "", null), Dn(Q => {
              var te = {
                  ...imm(!1, "120px"),
                  cursor: "pointer"
                },
                ee = Ft.asClassName(Oe.arrowUpRight),
                ne = {
                  ...nmm(),
                  color: "var(--vscode-input-placeholderForeground)"
                };
              return Q.e = Oa(Y, te, Q.e), ee !== Q.t && Ki(Z, Q.t = ee), Q.a = Oa(X, ne, Q.a), Q;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), Y;
          }
        }), null), Fe(z, _e(oYo, {
          noTransition: !0,
          style: {
            display: "flex",
            "align-items": "center",
            "justify-content": "flex-end",
            margin: "0px",
            padding: "0"
          },
          forceGap: 4,
          get children() {
            return [_e(Dt, {
              get when() {
                return Wr(() => !!(!g() && w() && e.composerStatus() !== yo.RUNNING))() && e.composerStatus() !== yo.CREATING;
              },
              get children() {
                var Y = DDS();
                return Fe(Y, _e(Dt, {
                  get when() {
                    return D();
                  },
                  get children() {
                    return _e(Od, {
                      variant: "text",
                      onMouseDown: Z => {
                        Z.preventDefault();
                        const X = M();
                        X && t.composerService.undoAllAppliedChanges(X);
                      },
                      get style() {
                        return $Cr();
                      },
                      class: "py-0 mr-1",
                      get leftContent() {
                        return Wr(() => !!O())() ? _e(Mye, {
                          onPrimaryButton: !1
                        }) : void 0;
                      },
                      get disabled() {
                        return L() || O() || v();
                      },
                      children: "Undo Apply"
                    });
                  }
                }), null), Fe(Y, _e(Od, {
                  variant: "secondary",
                  onMouseDown: Z => {
                    Z.preventDefault(), a();
                  },
                  get style() {
                    return $Cr();
                  },
                  class: "py-0",
                  get leftContent() {
                    return Wr(() => !!v())() ? _e(Mye, {
                      onPrimaryButton: !1
                    }) : void 0;
                  },
                  get disabled() {
                    return L() || O() || v();
                  },
                  get keybinding() {
                    return Wr(() => (r()?.width ?? 0) > jkt)() ? Noe("\u23CE") : void 0;
                  },
                  get children() {
                    return D() ? "Reapply" : "Apply";
                  }
                }), null), Y;
              }
            }), _e(Dt, {
              get when() {
                return g();
              },
              get children() {
                return _e(Dt, {
                  get when() {
                    return Wr(() => e.composerStatus() !== yo.FINISHED)() && e.isPaused() === !1;
                  },
                  get fallback() {
                    return _e(Dt, {
                      get when() {
                        return e.isPaused();
                      },
                      get children() {
                        return _e(Od, {
                          variant: "text",
                          get onClick() {
                            return e.onTogglePause;
                          },
                          get style() {
                            return $Cr();
                          },
                          children: "Resume"
                        });
                      }
                    });
                  },
                  get children() {
                    return _e(Od, {
                      variant: "text",
                      get onClick() {
                        return e.onTogglePause;
                      },
                      get style() {
                        return $Cr();
                      },
                      get keybinding() {
                        return Wr(() => !!H())() ? F() : void 0;
                      },
                      get children() {
                        return H() ? "Stop" : "Pause";
                      }
                    });
                  }
                });
              }
            })];
          }
        }), null), Fe(q, _e(Dt, {
          get when() {
            return Wr(() => !!A())() && p();
          },
          children: Y => _e(NDS, {
            get detailedDiff() {
              return Y() ?? p();
            },
            get bcId() {
              return e.bcId;
            },
            startingCommit: void 0,
            get baseBranch() {
              return u();
            },
            get isFileListExpanded() {
              return s();
            }
          })
        }), null), q;
      }
    });
  },
  FDS = e => {
    const t = xr(),
      n = t.backgroundComposerDataService.getBackgroundComposerFollowUpInputDataHandle(),
      [i, r] = $t(n),
      s = He(() => t.composerDataService.scanLoadedComposersForBackgroundAgentId(e.bcId));
    sn(() => {
      const w = s();
      if (!w) {
        console.warn("[debug] BackgroundComposerFollowUpInputBox: no composerId found for bcId, using fallback handle. Some operations such as CMD-L may be broken.", e.bcId), r(n);
        return;
      }
      let E = !1;
      (async () => {
        const x = await t.composerDataService.getComposerHandleById(w);
        E || (x ? r(x) : (console.warn("[debug] BackgroundComposerFollowUpInputBox: no handle found for composerId. Some operations such as CMD-L may be broken.", w), r(n)));
      })(), Rn(() => {
        E = !0;
      });
    });
    const o = `bg-composer-followup-${zn()}`,
      a = t.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate,
      c = xDS(),
      [l, u] = $t(""),
      [h, p] = $t(!1);
    il(() => {
      a.focus();
    }), sn(() => {
      e.forceTextTrigger() > 0 && (u(Math.random().toString()), a.focus());
    });
    const g = tsa(h),
      f = async (w = !1) => {
        const E = i(),
          x = e.isPaused();
        if (!E || (E.data.text ?? "").trim() === "" || (E.data.richText ?? "").trim() === "") return;
        const A = E.data.text,
          M = E.data.richText,
          D = PI(E.data.context),
          L = zn();
        E.setData("text", ""), E.setData("richText", ""), E.setData("context", zS()), u(Math.random().toString());
        try {
          t.backgroundComposerDataService.setData("backgroundComposers", F => F.bcId === e.bcId, "status", yo.RUNNING);
        } catch (F) {
          console.warn("[backgroundComposer] failed to set status to RUNNING optimistically", F);
        }
        await (async () => {
          try {
            e.onPreSubmit?.({
              message: {
                text: A,
                richText: M,
                context: D,
                bubbleId: L
              }
            }), t.composerViewsService.triggerScrollToBottom(E), t.backgroundComposerService.optimisticFollowUpSubmitted({
              bcId: e.bcId,
              text: A,
              richText: M,
              context: D,
              bubbleId: L
            });
            const F = await t.aiService.backgroundComposerClient(),
              H = {
                ...Ef(),
                text: A,
                richText: M,
                context: PI(D),
                conversationState: TTe(E.data.conversationState),
                externalLinks: D.externalLinks ?? [],
                documentationSelections: D.selectedDocs ?? [],
                bubbleId: L
              };
            if (H.bcId = e.bcId, await t.composerDataService.appendComposerBubbles(E, [H]), t.composerStorageService.state.value?.shouldSimulateBackgroundFollowUpError) throw new Error("Simulated background follow-up error from dev tools");
            let B;
            try {
              B = await t.backgroundComposerService.buildConversationActionFromComposer(E, L);
            } catch (G) {
              console.error("[backgroundComposer] failed to build conversationAction for follow-up; using minimal fallback action", G);
              const j = new o0({
                text: A,
                messageId: L,
                selectedContext: new Ste({})
              });
              B = new T1({
                action: {
                  case: "userMessageAction",
                  value: new CLe({
                    userMessage: j,
                    sendToInteractionListener: !0
                  })
                }
              });
            }
            await F.addAsyncFollowupBackgroundComposer({
              bcId: e.bcId,
              synchronous: !w,
              followupConversationAction: B,
              modelDetails: e.modelDetails,
              followupSource: Rc.EDITOR
            }), x && e.onFollowupAcceptedWhilePaused(), e.isAttached() || e.onReconnect();
          } catch (F) {
            E.setData("text", A), E.setData("richText", M), E.setData("context", D), u(Math.random().toString());
            try {
              t.backgroundComposerService.optimisticFollowUpFailed({
                bcId: e.bcId,
                bubbleId: L,
                errorMessage: F instanceof Error ? F.message : String(F)
              });
            } catch {}
            try {
              t.backgroundComposerDataService.setData("backgroundComposers", H => H.bcId === e.bcId, "status", yo.FINISHED);
            } catch (H) {
              console.warn("[backgroundComposer] failed to revert status after follow-up error", H);
            }
            throw e.onSubmitError?.(F), F;
          }
        })();
      },
      v = () => {
        t.window.document.getElementById(o)?.click();
      };
    sn(() => {
      const w = t.backgroundComposerService.onTriggerFollowUpInputModelToggle(() => {
        v();
      });
      Rn(() => {
        w.dispose();
      });
    });
    const b = He(() => e.composerStatus() === yo.CREATING),
      y = He(() => e.composerStatus() === yo.RUNNING && !e.isPaused());
    return (() => {
      var w = npa();
      return Fe(w, _e(ODS, {
        get isAttached() {
          return e.isAttached;
        },
        get isPaused() {
          return e.isPaused;
        },
        get composerStatus() {
          return e.composerStatus;
        },
        get bcId() {
          return e.bcId;
        },
        get onReconnect() {
          return e.onReconnect;
        },
        get onTogglePause() {
          return e.onTogglePause;
        }
      }), null), Fe(w, _e(bQp, {
        get supports() {
          return c();
        },
        get style() {
          return {
            margin: "0px",
            "backdrop-filter": "none",
            "-webkit-backdrop-filter": "none",
            border: g()
          };
        },
        get bottomContainerStyle() {
          return e.bottomContainerStyle;
        },
        get forceText() {
          return l();
        },
        class: "bg-composer-follow-up-input-box",
        placeholder: "Ask follow-ups to the Cloud Agent...",
        get composerDataHandle() {
          return i();
        },
        get resolvedBcId() {
          return e.bcId;
        },
        nonReactiveInputBoxDelegate: a,
        location: "editor",
        suppressDefaultSubmit: !0,
        onSubmit: () => f(!1),
        get hidePills() {
          return e.hidePills;
        },
        role: "bottom",
        setIsInputFocused: E => {
          p(E), E && e.composerStatus() !== yo.RUNNING && e.composerStatus() !== yo.CREATING && t.backgroundComposerService.wakePodForFollowupComposition(e.bcId);
        },
        onCommandEnter: () => (f(!0), !0),
        extraCommandListeners: [{
          command: _8e,
          callback: E => i().data.text?.trim() === "" && !(t.backgroundComposerService.bcIdForThisWindow() === e.bcId) && e.composerStatus() !== yo.RUNNING && e.composerStatus() !== yo.CREATING && t.backgroundComposerDataService.getBcDataInMainWindow(e.bcId)?.diffChangesHash !== void 0 ? (E.preventDefault(), t.commandService.executeCommand(UCr.ID, {
            bcId: e.bcId
          }).catch(D => {
            t.notificationService.error(`Failed to apply changes locally: ${D?.message ?? String(D)}`);
          }), !0) : !1
        }],
        get minHeight() {
          return e.minHeight;
        },
        get maxHeight() {
          return e.maxHeight;
        },
        customBottomBar: ({
          contextUsageRing: E
        }) => _e(hDS, {
          hasText: () => !!i().data.text,
          isInputFocused: () => h(),
          handleSubmit: f,
          inputBoxDelegate: a,
          uniqueModelDropdownId: o,
          get composerDataHandle() {
            return i();
          },
          get submitButtonClass() {
            return e.submitButtonClass;
          },
          get modelDetails() {
            return e.modelDetails;
          },
          onModelChange: (x, A) => {
            e.setModelDetails(new Cf({
              modelName: x,
              maxMode: A
            }));
          },
          get bcId() {
            return e.bcId;
          },
          isCreating: b,
          isGenerating: y,
          get onStop() {
            return e.onTogglePause;
          },
          contextUsageRing: E
        })
      }), null), Dn(E => {
        var x = {
            width: "100%",
            "box-sizing": "border-box",
            margin: "0 auto",
            ...e.style
          },
          A = e.class;
        return E.e = Oa(w, x, E.e), A !== E.t && Ki(w, E.t = A), E;
      }, {
        e: void 0,
        t: void 0
      }), w;
    })();
  };
I(), Ve(), ti(), Rp(), zo(), xo(), eo(), sf(), Yy(), Cw(), ho(), I(), ti(), ho();
function BDS(e) {
  const t = xr(),
    n = He(() => {
      const r = t.backgroundComposerDataService.data.backgroundComposers.find(s => s.bcId === e.bcId());
      if (r?.diffStats) return r.diffStats;
      if (e.fallbackDiffStats) return e.fallbackDiffStats();
    }),
    i = He(() => t.backgroundComposerDataService.data.backgroundComposers.find(s => s.bcId === e.bcId())?.isComputingDiffs || !1);
  return {
    diffStats: n,
    isLoading: i
  };
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Rp(), Si(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var UDS = Et("<span>");
function $DS(e) {
  const [t, n] = $t(0),
    i = a => {
      const l = Date.now() - a,
        u = Math.floor(l / 1e3),
        h = Math.floor(u / 60),
        p = Math.floor(h / 60),
        g = Math.floor(p / 24);
      if (u < 60) return u === 0 ? "now" : `${u}s`;
      if (h < 60) return h === 1 ? "1m" : `${h}m`;
      if (p < 24) return p === 1 ? "1h" : `${p}h`;
      if (g === 1) return "1d";
      if (g < 7) return `${g}d`;
      if (g < 30) {
        const f = Math.floor(g / 7);
        return f === 1 ? "1w" : `${f}w`;
      }
      if (g < 365) {
        const f = Math.floor(g / 30);
        return f === 1 ? "1mo" : `${f}mo`;
      }
      return new Date(a).toLocaleDateString();
    },
    r = () => e.formatTime || i,
    s = () => {
      if (e.updateInterval !== void 0) return e.updateInterval;
      const c = Date.now() - e.timestamp,
        l = Math.floor(c / (1e3 * 60)),
        u = Math.floor(l / 60),
        h = Math.floor(u / 24);
      return l < 1 ? 10 * 1e3 : u < 1 ? 60 * 1e3 : h < 1 ? 300 * 1e3 : h < 7 ? 3600 * 1e3 : 1440 * 60 * 1e3;
    };
  sn(() => {
    const a = s(),
      c = setInterval(() => {
        n(l => l + 1);
      }, a);
    Rn(() => clearInterval(c));
  });
  const o = () => (t(), r()(e.timestamp));
  return (() => {
    var a = UDS();
    return Fe(a, o), Dn(c => {
      var l = e.class,
        u = e.title || new Date(e.timestamp).toLocaleString();
      return l !== c.e && Ki(a, c.e = l), u !== c.t && Bs(a, "title", c.t = u), c;
    }, {
      e: void 0,
      t: void 0
    }), a;
  })();
}
Cae(), CC(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var HDS = Et("<button class=composer-project-badge type=button><span class=composer-project-badge-text>");
function rmm(e) {
  return _e(Dt, {
    get when() {
      return e.projectName;
    },
    get children() {
      var t = HDS(),
        n = t.firstChild;
      return t.addEventListener("click", () => e.onClick?.()), Fe(n, () => e.projectName), Dn(i => {
        var r = !!e.onClick,
          s = e.onClick ? `Open project: ${e.projectName}` : e.projectName;
        return r !== i.e && t.classList.toggle("composer-project-badge--clickable", i.e = r), s !== i.t && Bs(t, "title", i.t = s), i;
      }, {
        e: void 0,
        t: void 0
      }), t;
    }
  });
}
var WDS = Et("<div class=bc-inline-agent-tabs-slot>"),
  GDS = Et("<div class=bc-instance-header-title-and-subtitle-group><div class=bc-instance-header-title-container><div class=bc-instance-header-title>"),
  jDS = Et("<div class=bc-instance-header-row-main>"),
  VDS = Et("<span class=bc-instance-header-separator>\xB7"),
  smm = Et("<span>"),
  qDS = Et('<span class=bc-instance-header-branch-name><div class="relative overflow-hidden cursor-pointer gap-1 flex items-center"><span></span><span><span>'),
  zDS = Et('<span class="text-[var(--vscode-descriptionForeground)] inline-flex items-center gap-1 min-w-0 flex-shrink bc-into-non-default-base-branch"><span class="text-[var(--vscode-descriptionForeground)] opacity-70 shrink-0">into</span><span class="relative overflow-hidden cursor-pointer flex items-center min-w-0 flex-1"><span></span><span><span>'),
  KDS = Et("<span class=bc-instance-header-model-container><span class=text-[var(--cursor-text-tertiary)]>\xB7"),
  YDS = Et("<div class=bc-instance-header-options>"),
  XDS = Et('<div class="bc-instance-header-row-secondary pr-header-secondary-row">'),
  ZDS = Et("<div>"),
  QDS = Et("<div class=bc-instance-header><div class=bc-instance-header-top><div class=bc-instance-header-content>");
function omm(e) {
  const [t, n] = $t(!1),
    [i, r] = $t(!1),
    [s, o] = $t(!1),
    [a, c] = $t(!1),
    l = He(() => e.hideTitleContainer === !0),
    {
      showHover: u,
      hideHover: h
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    p = He(() => !!(e.timestamp || e.statusIndicator || e.branchName || e.baseBranch || e.modelRightContent || e.secondaryInlineRight || e.optionsRight)),
    g = () => {
      e.onCopyBranchName?.(), n(!0), setTimeout(() => n(!1), 1e3);
    },
    f = () => {
      e.onCopyBaseBranchName?.(), r(!0), setTimeout(() => r(!1), 1e3);
    };
  return (() => {
    var v = QDS(),
      b = v.firstChild,
      y = b.firstChild;
    return v.addEventListener("mouseleave", w => e.onMouseLeave?.(w)), v.addEventListener("mouseenter", w => e.onMouseEnter?.(w)), v.style.setProperty("max-width", "var(--composer-max-width, 840px)"), v.style.setProperty("margin", "0px auto"), Fe(y, _e(Dt, {
      get when() {
        return e.projectName;
      },
      get children() {
        return _e(rmm, {
          get projectName() {
            return e.projectName;
          },
          get onClick() {
            return e.onProjectClick;
          }
        });
      }
    }), null), Fe(y, _e(Dt, {
      get when() {
        return !e.hideMainRow;
      },
      get children() {
        return [_e(Dt, {
          get when() {
            return Wr(() => !!l())() && !!e.titleFallbackContent;
          },
          get children() {
            var w = WDS();
            return Fe(w, () => e.titleFallbackContent), w;
          }
        }), _e(Dt, {
          get when() {
            return (!l() || e.titleRightContent) && !e.hideTitleRow;
          },
          get children() {
            var w = jDS();
            return Fe(w, _e(Dt, {
              get when() {
                return !l();
              },
              get children() {
                var E = GDS(),
                  x = E.firstChild,
                  A = x.firstChild;
                return Fe(A, () => e.title), Dn(() => A.classList.toggle("bc-instance-header-title--inline-agent-tabs", e.titleVariant === "inline-tabs")), E;
              }
            }), null), Fe(w, () => e.titleRightContent, null), Dn(() => w.classList.toggle("has-title-right-content", !!e.titleRightContent)), w;
          }
        })];
      }
    }), null), Fe(y, _e(Dt, {
      get when() {
        return p() || e.isSecondaryRowLoading;
      },
      get children() {
        var w = XDS();
        return Fe(w, _e(Dt, {
          get when() {
            return !e.isSecondaryRowLoading;
          },
          get children() {
            return [_e(Dt, {
              get when() {
                return e.timestamp;
              },
              get children() {
                return _e($DS, {
                  class: "bc-instance-header-timestamp",
                  get timestamp() {
                    return e.timestamp.getTime();
                  },
                  formatTime: E => LKi(E, !1)
                });
              }
            }), _e(Dt, {
              get when() {
                return e.timestamp && (!!e.prUrl || !!e.branchName);
              },
              get children() {
                return VDS();
              }
            }), _e(Dt, {
              get when() {
                return e.statusIndicator;
              },
              get children() {
                return e.statusIndicator;
              }
            }), _e(Dt, {
              get when() {
                return e.branchName;
              },
              get children() {
                var E = qDS(),
                  x = E.firstChild,
                  A = x.firstChild,
                  M = A.nextSibling,
                  D = M.firstChild;
                return x.addEventListener("mouseleave", () => {
                  o(!1), h();
                }), x.addEventListener("mouseenter", L => {
                  o(!0);
                  const O = (e.isWorktreeMode, "Click to copy branch name");
                  u(L, O);
                }), x.addEventListener("click", g), Fe(x, _e(Dt, {
                  get when() {
                    return e.isWorktreeMode;
                  },
                  get children() {
                    var L = smm();
                    return Dn(() => Ki(L, `${Ft.asClassName(Oe.gitBranch)} !text-[12px] shrink-0`)), L;
                  }
                }), A), Fe(x, _e(Dt, {
                  get when() {
                    return e.isBackgroundMode;
                  },
                  get children() {
                    var L = smm();
                    return Dn(() => Ki(L, `${Ft.asClassName(Oe.cloudTwo)} !text-[14px] shrink-0`)), L;
                  }
                }), A), Fe(A, () => e.branchName), Dn(L => {
                  var O = `block transition-all duration-100 overflow-hidden text-ellipsis whitespace-nowrap ${s() ? "pr-5" : ""}`,
                    F = `absolute top-0 right-0 bottom-0 px-0.5 flex items-center justify-center transition-opacity duration-100 ${s() ? "opacity-100" : "opacity-0"}`,
                    H = `${Ft.asClassName(t() ? Oe.check : Oe.copyTwo)} !text-[12px]`;
                  return O !== L.e && Ki(A, L.e = O), F !== L.t && Ki(M, L.t = F), H !== L.a && Ki(D, L.a = H), L;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), E;
              }
            }), _e(Dt, {
              get when() {
                return e.baseBranch;
              },
              get children() {
                var E = zDS(),
                  x = E.firstChild,
                  A = x.nextSibling,
                  M = A.firstChild,
                  D = M.nextSibling,
                  L = D.firstChild;
                return A.addEventListener("mouseleave", () => c(!1)), A.addEventListener("mouseenter", () => c(!0)), A.addEventListener("click", f), Fe(M, () => e.baseBranch), Dn(O => {
                  var F = `block truncate transition-all duration-100 min-w-0 ${a() ? "pr-4" : ""}`,
                    H = `absolute top-0 right-0 bottom-0 pr-0.5 flex items-center justify-center transition-opacity duration-100 ${a() ? "opacity-100" : "opacity-0"}`,
                    B = `${Ft.asClassName(i() ? Oe.check : Oe.copyTwo)} !text-[10px]`;
                  return F !== O.e && Ki(M, O.e = F), H !== O.t && Ki(D, O.t = H), B !== O.a && Ki(L, O.a = B), O;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), E;
              }
            }), _e(Dt, {
              get when() {
                return e.modelRightContent;
              },
              get children() {
                var E = KDS(),
                  x = E.firstChild;
                return Fe(E, () => e.modelRightContent, null), E;
              }
            }), Wr(() => e.secondaryInlineRight), _e(Dt, {
              get when() {
                return e.optionsRight;
              },
              get children() {
                var E = YDS();
                return Fe(E, () => e.optionsRight), E;
              }
            })];
          }
        })), Dn(E => {
          var x = !!e.isSecondaryRowLoading,
            A = !e.isSecondaryRowLoading;
          return x !== E.e && w.classList.toggle("pr-header-secondary-row--loading", E.e = x), A !== E.t && w.classList.toggle("pr-header-secondary-row--loaded", E.t = A), E;
        }, {
          e: void 0,
          t: void 0
        }), w;
      }
    }), null), Fe(v, _e(Dt, {
      get when() {
        return e.actionRow;
      },
      get children() {
        var w = ZDS();
        return Fe(w, () => e.actionRow), w;
      }
    }), null), v;
  })();
}
bL(), b_(), I(), Ve(), Ve(), Rb(), wXt();
var JDS = Et('<div class="flex items-center justify-center w-4 h-4"><svg width=13 height=12 viewBox="0 0 13 12"xmlns=http://www.w3.org/2000/svg fill=currentColor><g><path d="M3.39658 7.58287C3.39658 8.2767 2.8298 8.84348 2.13597 8.84348C1.44215 8.84348 0.875366 8.2767 0.875366 7.58287C0.875366 6.88905 1.44215 6.32227 2.13597 6.32227H3.39658V7.58287Z"fill=currentColor></path><path d="M4.03146 7.58287C4.03146 6.88905 4.59825 6.32227 5.29207 6.32227C5.9859 6.32227 6.55268 6.88905 6.55268 7.58287V10.7393C6.55268 11.4331 5.9859 11.9999 5.29207 11.9999C4.59825 11.9999 4.03146 11.4331 4.03146 10.7393V7.58287Z"fill=currentColor></path><path d="M5.29207 2.52122C4.59825 2.52122 4.03146 1.95443 4.03146 1.26061C4.03146 0.566785 4.59825 0 5.29207 0C5.9859 0 6.55268 0.566785 6.55268 1.26061V2.52122H5.29207Z"fill=currentColor></path><path d="M5.29238 3.15611C5.98621 3.15611 6.55299 3.7229 6.55299 4.41672C6.55299 5.11054 5.98621 5.67733 5.29238 5.67733H2.13597C1.44215 5.67733 0.875366 5.11054 0.875366 4.41672C0.875366 3.7229 1.44215 3.15611 2.13597 3.15611H5.29238Z"fill=currentColor></path><path d="M10.3542 4.41672C10.3542 3.7229 10.9209 3.15611 11.6148 3.15611C12.3086 3.15611 12.8754 3.7229 12.8754 4.41672C12.8754 5.11054 12.3086 5.67733 11.6148 5.67733H10.3542V4.41672Z"fill=currentColor></path><path d="M9.71885 4.41702C9.71885 5.11084 9.15206 5.67762 8.45824 5.67762C7.76442 5.67762 7.19763 5.11084 7.19763 4.41702V1.26061C7.19763 0.566785 7.76442 0 8.45824 0C9.15206 0 9.71885 0.566785 9.71885 1.26061V4.41702Z"fill=currentColor></path><path d="M8.45824 9.47879C9.15206 9.47879 9.71885 10.0456 9.71885 10.7394C9.71885 11.4332 9.15206 12 8.45824 12C7.76442 12 7.19763 11.4332 7.19763 10.7394V9.47879H8.45824Z"fill=currentColor></path><path d="M8.45824 8.84348C7.76442 8.84348 7.19763 8.2767 7.19763 7.58287C7.19763 6.88905 7.76442 6.32227 8.45824 6.32227H11.6146C12.3085 6.32227 12.8753 6.88905 12.8753 7.58287C12.8753 8.2767 12.3085 8.84348 11.6146 8.84348H8.45824Z"fill=currentColor>'),
  ePS = e => {
    const {
      showLargeHover: t,
      hideHover: n
    } = fEt();
    return (() => {
      var i = JDS();
      return i.addEventListener("mouseleave", () => n()), i.addEventListener("mouseenter", r => t(r, "From Slack", Al.BELOW)), Dn(r => (r = e.fill ?? "var(--cursor-text-secondary)") != null ? i.style.setProperty("color", r) : i.style.removeProperty("color")), i;
    })();
  };
I(), Ve(), Ve(), Rb(), wXt();