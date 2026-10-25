var VRs,
  Hyv,
  Wyv,
  Gyv,
  qyv,
  zyv,
  Vyv,
  NFi,
  uQl,
  dQl,
  Kyv,
  Yyv,
  LCw = L({
    "BackgroundComposerFollowUpInputBox.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Hu(), vs(), Gl(), na(), ta(), IM(), BT(), D0(), Su(), fW(), qu(), v4l(), RPg(), Vg(), bzt(), Bg(), LC(), Vo(), OIl(), CVe(), UOl(), W1(), $Mn(), ITe(), hXt(), m9e(), XD(), MCw(), zRs(), DCw(), VRs = Ct("<div>"), Hyv = Ct("<span>"), Wyv = Ct("<div class=composer-file-list-item><div><span>"), Gyv = Ct("<div><span></span><div class=py-0> File"), qyv = Ct('<div class="flex gap-1">'), zyv = Ct("<div class=bg-composer-followup-input-box-toolbar><div>"), Vyv = Ct("<div><span></span><div><span> file"), NFi = () => ({
        display: "flex",
        "align-items": "center",
        gap: "4px",
        cursor: "pointer",
        height: "18.5px",
        "flex-shrink": 0
      }), uQl = () => ({
        margin: "0",
        "font-size": "12px",
        "flex-shrink": 0,
        "white-space": "nowrap",
        "text-overflow": "ellipsis",
        overflow: "hidden",
        "flex-basis": 0,
        "flex-grow": 1
      }), dQl = (t = !1, e) => ({
        "text-wrap": "nowrap",
        "text-overflow": "ellipsis",
        overflow: "hidden",
        "flex-grow": 1,
        "flex-basis": 0,
        display: "inline-flex",
        "align-items": "center",
        "flex-wrap": "nowrap",
        gap: "6px",
        padding: "4px 8px",
        cursor: t ? "pointer" : "default",
        ...(e ? {
          "min-width": e
        } : {})
      }), Kyv = t => {
        const e = as(),
          [n, i] = Yt(),
          r = JIt(n),
          [s, o] = Yt(!1),
          a = async () => {
            const $ = t.bcId;
            e.backgroundComposerDataService.setData("backgroundComposers", H => H.bcId === $, "isApplyingChangesLocally", !0);
            try {
              await e.commandService.executeCommand(DFi.ID, {
                bcId: $
              });
            } catch (H) {
              console.error("Apply changes command failed:", H);
            } finally {
              e.backgroundComposerDataService.setData("backgroundComposers", H => H.bcId === $, "isApplyingChangesLocally", !1);
            }
          },
          [l, c] = Yt(void 0),
          [u, d] = Yt(void 0);
        jn(() => {
          const $ = t.bcId;
          let H = !1;
          (async () => {
            try {
              const z = await e.backgroundComposerCachedDetailsStorageService.getCachedDetails($);
              if (H) return;
              z?.detailedDiff && c(z.detailedDiff), z?.bc?.baseBranch && d(e.backgroundComposerService.getCanonicalBaseBranch(z.bc.baseBranch));
            } catch {}
          })(), Zn(() => {
            H = !0;
          });
        });
        const h = vt(() => l()),
          p = vt(() => e.backgroundComposerService.bcIdForThisWindow() === t.bcId),
          f = vt(() => {
            const $ = e.backgroundComposerDataService;
            return $.bcIdForThisWindow() === t.bcId ? $.data.backgroundComposers.find(W => W.bcId === t.bcId) : $.getBcDataInMainWindow(t.bcId);
          }),
          g = vt(() => f()?.isApplyingChangesLocally ?? !1),
          [_, b] = Yt(Io.UNSPECIFIED);
        jn(() => {
          const $ = t.composerStatus();
          if ($ === _()) return;
          const H = t.bcId;
          let W = !1;
          (async () => {
            try {
              if ($ !== Io.FINISHED) return;
              await e.backgroundComposerService.ensureDiffStatsForBc(H, !0);
            } catch (z) {
              console.warn("[BackgroundComposerToolBar] Failed to get background composer changes hash", z);
            } finally {
              W || b($);
            }
          })(), Zn(() => {
            W = !0;
          });
        });
        const y = vt(() => p() ? e.backgroundComposerDataService.doesInWindowBCHaveDiffsReactive() : !!h() && (h()?.diff?.diffs?.length ?? 0) > 0),
          S = vt(() => p() ? e.backgroundComposerDataService.data.inWindowBackgroundComposerLoadingStatus !== "done" : !1),
          k = vt(() => {
            const $ = h();
            if (!$) return f()?.cachedFileCount ?? 0;
            let H = $.diff?.diffs.length || 0;
            return ($.submoduleDiffs || []).forEach(W => {
              H += W.diff?.diffs.length || 0;
            }), H;
          }),
          w = vt(() => k() > 0),
          T = vt(() => e.composerDataService.scanLoadedComposersForBackgroundAgentId(t.bcId)),
          I = vt(() => {
            const $ = T();
            if (!$) return !1;
            const H = e.composerDataService.getComposerDataIfLoaded($);
            return !!(H?.applied && H?.appliedDiffs && H.appliedDiffs.length > 0);
          }),
          A = vt(() => {
            const $ = T();
            return $ ? e.composerDataService.getComposerDataIfLoaded($)?.isApplyingWorktree === !0 : !1;
          }),
          P = vt(() => {
            const $ = T();
            return $ ? e.composerDataService.getComposerDataIfLoaded($)?.isUndoingWorktree === !0 : !1;
          }),
          M = Z4(pot),
          N = vt(() => t.composerStatus() === Io.RUNNING && !t.isPaused()),
          O = vt(() => k() > 0),
          U = async () => {
            const $ = e.composerDataService.scanLoadedComposersForBackgroundAgentId(t.bcId);
            if (!$) {
              e.notificationService.error("No associated composer found for this background agent");
              return;
            }
            e.analyticsService.trackEvent("review_changes.opened", {
              entrypoint: "background_composer_followup",
              composer_id: $
            }), await e.reviewChangesService.openOrUpdateReviewChangesEditor($, {
              fromBackgroundAgent: {
                bcId: t.bcId
              }
            });
          },
          j = vt(() => {
            if (t.composerStatus() === Io.CREATING) return !1;
            if (!p()) {
              const z = t.composerStatus(),
                K = y() && z !== Io.RUNNING && z !== Io.CREATING;
              return w() || O() || K;
            }
            const $ = t.composerStatus(),
              H = w() || S() || $ === Io.CREATING || $ === Io.RUNNING,
              W = t.isPaused() || $ !== Io.FINISHED && !t.isPaused();
            return H || W;
          });
        return Ie(Bt, {
          get when() {
            return j();
          },
          get children() {
            var $ = zyv(),
              H = $.firstChild;
            return td(i, $), $.style.setProperty("display", "flex"), $.style.setProperty("flex-direction", "column"), $.style.setProperty("width", "calc(100% - 18px)"), $.style.setProperty("margin", "0px auto"), $.style.setProperty("padding", "0px 4px 0px 0px"), $.style.setProperty("background", "var(--vscode-input-background)"), $.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), $.style.setProperty("border-bottom", "none"), $.style.setProperty("border-top-left-radius", "8px"), $.style.setProperty("border-top-right-radius", "8px"), $.style.setProperty("box-sizing", "border-box"), H.style.setProperty("display", "flex"), H.style.setProperty("justify-content", "space-between"), H.style.setProperty("align-items", "center"), `${uot + 2}px` != null ? H.style.setProperty("height", `${uot + 2}px`) : H.style.removeProperty("height"), je(H, Ie(Bt, {
              get when() {
                return O();
              },
              get fallback() {
                return Ie(Bt, {
                  get when() {
                    return w();
                  },
                  get children() {
                    var W = Vyv(),
                      z = W.firstChild,
                      K = z.nextSibling,
                      G = K.firstChild,
                      Y = G.firstChild;
                    return W.addEventListener("click", () => {
                      o(!s());
                    }), z.style.setProperty("color", "var(--vscode-foreground)"), z.style.setProperty("opacity", "0.6"), z.style.setProperty("font-size", "12px"), z.style.setProperty("flex-shrink", "0"), je(G, k, Y), je(G, () => k() === 1 ? "" : "s", null), Wn(Q => {
                      var X = {
                          ...dQl(!0, "120px")
                        },
                        ee = s() ? "rotate(90deg)" : "rotate(0deg)",
                        te = ni.asClassName(yt.chevronRight),
                        ie = {
                          color: "var(--vscode-input-placeholderForeground)",
                          ...uQl()
                        };
                      return Q.e = Ka(W, X, Q.e), ee !== Q.t && ((Q.t = ee) != null ? z.style.setProperty("transform", ee) : z.style.removeProperty("transform")), te !== Q.a && Lr(z, Q.a = te), Q.o = Ka(K, ie, Q.o), Q;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0,
                      o: void 0
                    }), W;
                  }
                });
              },
              get children() {
                var W = Gyv(),
                  z = W.firstChild,
                  K = z.nextSibling,
                  G = K.firstChild;
                return z.style.setProperty("color", "var(--vscode-foreground)"), z.style.setProperty("opacity", "0.6"), z.style.setProperty("font-size", "12px"), z.style.setProperty("flex-shrink", "0"), z.style.setProperty("transition", "transform 0.1s"), K.addEventListener("click", U), je(K, k, G), je(K, () => k() > 1 ? "s" : "", null), Wn(Y => {
                  var Q = {
                      ...dQl(!1, "120px"),
                      cursor: "pointer"
                    },
                    X = ni.asClassName(yt.arrowUpRight),
                    ee = {
                      ...uQl(),
                      color: "var(--vscode-input-placeholderForeground)"
                    };
                  return Y.e = Ka(W, Q, Y.e), X !== Y.t && Lr(z, Y.t = X), Y.a = Ka(K, ee, Y.a), Y;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), W;
              }
            }), null), je(H, Ie(LIl, {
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
                return [Ie(Bt, {
                  get when() {
                    return Kr(() => !!(!p() && y() && t.composerStatus() !== Io.RUNNING))() && t.composerStatus() !== Io.CREATING;
                  },
                  get children() {
                    var W = qyv();
                    return je(W, Ie(Bt, {
                      get when() {
                        return I();
                      },
                      get children() {
                        return Ie(dl, {
                          variant: "text",
                          onMouseDown: z => {
                            z.preventDefault();
                            const K = T();
                            K && e.composerService.undoAllAppliedChanges(K);
                          },
                          get style() {
                            return NFi();
                          },
                          class: "py-0 mr-1",
                          get leftContent() {
                            return Kr(() => !!P())() ? Ie(xTe, {
                              onPrimaryButton: !1
                            }) : void 0;
                          },
                          get disabled() {
                            return A() || P() || g();
                          },
                          children: "Undo Apply"
                        });
                      }
                    }), null), je(W, Ie(dl, {
                      variant: "secondary",
                      onMouseDown: z => {
                        z.preventDefault(), a();
                      },
                      get style() {
                        return NFi();
                      },
                      class: "py-0",
                      get leftContent() {
                        return Kr(() => !!g())() ? Ie(xTe, {
                          onPrimaryButton: !1
                        }) : void 0;
                      },
                      get disabled() {
                        return A() || P() || g();
                      },
                      get keybinding() {
                        return Kr(() => (r()?.width ?? 0) > VGt)() ? gbe("\u23CE") : void 0;
                      },
                      get children() {
                        return I() ? "Reapply" : "Apply";
                      }
                    }), null), W;
                  }
                }), Ie(Bt, {
                  get when() {
                    return p();
                  },
                  get children() {
                    return Ie(Bt, {
                      get when() {
                        return Kr(() => t.composerStatus() !== Io.FINISHED)() && t.isPaused() === !1;
                      },
                      get fallback() {
                        return Ie(Bt, {
                          get when() {
                            return t.isPaused();
                          },
                          get children() {
                            return Ie(dl, {
                              variant: "text",
                              get onClick() {
                                return t.onTogglePause;
                              },
                              get style() {
                                return NFi();
                              },
                              children: "Resume"
                            });
                          }
                        });
                      },
                      get children() {
                        return Ie(dl, {
                          variant: "text",
                          get onClick() {
                            return t.onTogglePause;
                          },
                          get style() {
                            return NFi();
                          },
                          get keybinding() {
                            return Kr(() => !!N())() ? M() : void 0;
                          },
                          get children() {
                            return N() ? "Stop" : "Pause";
                          }
                        });
                      }
                    });
                  }
                })];
              }
            }), null), je($, Ie(Bt, {
              get when() {
                return Kr(() => !!w())() && h();
              },
              children: W => Ie(NCw, {
                get detailedDiff() {
                  return W() ?? h();
                },
                get bcId() {
                  return t.bcId;
                },
                startingCommit: void 0,
                get baseBranch() {
                  return u();
                },
                get isFileListExpanded() {
                  return s();
                }
              })
            }), null), $;
          }
        });
      }, Yyv = t => {
        const e = as(),
          n = e.backgroundComposerDataService.getBackgroundComposerFollowUpInputDataHandle(),
          [i, r] = Yt(n),
          s = vt(() => e.composerDataService.scanLoadedComposersForBackgroundAgentId(t.bcId));
        jn(() => {
          const y = s();
          if (!y) {
            console.warn("[debug] BackgroundComposerFollowUpInputBox: no composerId found for bcId, using fallback handle. Some operations such as CMD-L may be broken.", t.bcId), r(n);
            return;
          }
          let S = !1;
          (async () => {
            const k = await e.composerDataService.getComposerHandleById(y);
            S || (k ? r(k) : (console.warn("[debug] BackgroundComposerFollowUpInputBox: no handle found for composerId. Some operations such as CMD-L may be broken.", y), r(n)));
          })(), Zn(() => {
            S = !0;
          });
        });
        const o = `bg-composer-followup-${xi()}`,
          a = e.backgroundComposerDataService.data.backgroundComposerFollowUpInputBoxDelegate,
          l = $yv(),
          [c, u] = Yt(""),
          [d, h] = Yt(!1);
        tu(() => {
          a.focus();
        }), jn(() => {
          t.forceTextTrigger() > 0 && (u(Math.random().toString()), a.focus());
        });
        const p = BOl(d),
          f = async (y = !1) => {
            const S = i(),
              k = t.isPaused();
            if (!S || (S.data.text ?? "").trim() === "" || (S.data.richText ?? "").trim() === "") return;
            const w = S.data.text,
              T = S.data.richText,
              I = SS(S.data.context),
              A = xi();
            S.setData("text", ""), S.setData("richText", ""), S.setData("context", Ly()), u(Math.random().toString());
            try {
              e.backgroundComposerDataService.setData("backgroundComposers", M => M.bcId === t.bcId, "status", Io.RUNNING);
            } catch (M) {
              console.warn("[backgroundComposer] failed to set status to RUNNING optimistically", M);
            }
            await (async () => {
              try {
                t.onPreSubmit?.({
                  message: {
                    text: w,
                    richText: T,
                    context: I,
                    bubbleId: A
                  }
                }), e.composerViewsService.triggerScrollToBottom(S), e.backgroundComposerService.optimisticFollowUpSubmitted({
                  bcId: t.bcId,
                  text: w,
                  richText: T,
                  context: I,
                  bubbleId: A
                });
                const M = await e.aiService.backgroundComposerClient(),
                  N = {
                    ...Q_(),
                    text: w,
                    richText: T,
                    context: SS(I),
                    conversationState: HFe(S.data.conversationState),
                    externalLinks: I.externalLinks ?? [],
                    documentationSelections: I.selectedDocs ?? [],
                    bubbleId: A
                  };
                if (N.bcId = t.bcId, await e.composerDataService.appendComposerBubbles(S, [N]), e.composerStorageService.state.value?.shouldSimulateBackgroundFollowUpError) throw new Error("Simulated background follow-up error from dev tools");
                let O;
                try {
                  O = await e.backgroundComposerService.buildConversationActionFromComposer(S, A);
                } catch (U) {
                  console.error("[backgroundComposer] failed to build conversationAction for follow-up; using minimal fallback action", U);
                  const j = new Qk({
                    text: w,
                    messageId: A,
                    selectedContext: new Xse({})
                  });
                  O = new FI({
                    action: {
                      case: "userMessageAction",
                      value: new h6e({
                        userMessage: j,
                        sendToInteractionListener: !0
                      })
                    }
                  });
                }
                await M.addAsyncFollowupBackgroundComposer({
                  bcId: t.bcId,
                  synchronous: !y,
                  followupConversationAction: O,
                  modelDetails: t.modelDetails,
                  followupSource: Ll.EDITOR
                }), k && t.onFollowupAcceptedWhilePaused(), t.isAttached() || t.onReconnect();
              } catch (M) {
                S.setData("text", w), S.setData("richText", T), S.setData("context", I), u(Math.random().toString());
                try {
                  e.backgroundComposerService.optimisticFollowUpFailed({
                    bcId: t.bcId,
                    bubbleId: A,
                    errorMessage: M instanceof Error ? M.message : String(M)
                  });
                } catch {}
                try {
                  e.backgroundComposerDataService.setData("backgroundComposers", N => N.bcId === t.bcId, "status", Io.FINISHED);
                } catch (N) {
                  console.warn("[backgroundComposer] failed to revert status after follow-up error", N);
                }
                throw t.onSubmitError?.(M), M;
              }
            })();
          },
          g = () => {
            e.window.document.getElementById(o)?.click();
          };
        jn(() => {
          const y = e.backgroundComposerService.onTriggerFollowUpInputModelToggle(() => {
            g();
          });
          Zn(() => {
            y.dispose();
          });
        });
        const _ = vt(() => t.composerStatus() === Io.CREATING),
          b = vt(() => t.composerStatus() === Io.RUNNING && !t.isPaused());
        return (() => {
          var y = VRs();
          return je(y, Ie(Kyv, {
            get isAttached() {
              return t.isAttached;
            },
            get isPaused() {
              return t.isPaused;
            },
            get composerStatus() {
              return t.composerStatus;
            },
            get bcId() {
              return t.bcId;
            },
            get onReconnect() {
              return t.onReconnect;
            },
            get onTogglePause() {
              return t.onTogglePause;
            }
          }), null), je(y, Ie(vBg, {
            get supports() {
              return l();
            },
            get style() {
              return {
                margin: "0px",
                "backdrop-filter": "none",
                "-webkit-backdrop-filter": "none",
                border: p()
              };
            },
            get bottomContainerStyle() {
              return t.bottomContainerStyle;
            },
            get forceText() {
              return c();
            },
            class: "bg-composer-follow-up-input-box",
            placeholder: "Ask follow-ups to the Cloud Agent...",
            get composerDataHandle() {
              return i();
            },
            get resolvedBcId() {
              return t.bcId;
            },
            nonReactiveInputBoxDelegate: a,
            location: "editor",
            suppressDefaultSubmit: !0,
            onSubmit: () => f(!1),
            get hidePills() {
              return t.hidePills;
            },
            role: "bottom",
            setIsInputFocused: S => {
              h(S), S && t.composerStatus() !== Io.RUNNING && t.composerStatus() !== Io.CREATING && e.backgroundComposerService.wakePodForFollowupComposition(t.bcId);
            },
            onCommandEnter: () => (f(!0), !0),
            extraCommandListeners: [{
              command: RCt,
              callback: S => i().data.text?.trim() === "" && !(e.backgroundComposerService.bcIdForThisWindow() === t.bcId) && t.composerStatus() !== Io.RUNNING && t.composerStatus() !== Io.CREATING && e.backgroundComposerDataService.getBcDataInMainWindow(t.bcId)?.diffChangesHash !== void 0 ? (S.preventDefault(), e.commandService.executeCommand(DFi.ID, {
                bcId: t.bcId
              }).catch(I => {
                e.notificationService.error(`Failed to apply changes locally: ${I?.message ?? String(I)}`);
              }), !0) : !1
            }],
            get minHeight() {
              return t.minHeight;
            },
            get maxHeight() {
              return t.maxHeight;
            },
            customBottomBar: ({
              contextUsageRing: S
            }) => Ie(kyv, {
              hasText: () => !!i().data.text,
              isInputFocused: () => d(),
              handleSubmit: f,
              inputBoxDelegate: a,
              uniqueModelDropdownId: o,
              get composerDataHandle() {
                return i();
              },
              get submitButtonClass() {
                return t.submitButtonClass;
              },
              get modelDetails() {
                return t.modelDetails;
              },
              onModelChange: (k, w) => {
                t.setModelDetails(new Ff({
                  modelName: k,
                  maxMode: w
                }));
              },
              get bcId() {
                return t.bcId;
              },
              isCreating: _,
              isGenerating: b,
              get onStop() {
                return t.onTogglePause;
              },
              contextUsageRing: S
            })
          }), null), Wn(S => {
            var k = {
                width: "100%",
                "box-sizing": "border-box",
                margin: "0 auto",
                ...t.style
              },
              w = t.class;
            return S.e = Ka(y, k, S.e), w !== S.t && Lr(y, S.t = w), S;
          }, {
            e: void 0,
            t: void 0
          }), y;
        })();
      };
    }
  });
function OCw(t) {
  const e = as(),
    n = vt(() => {
      const r = e.backgroundComposerDataService.data.backgroundComposers.find(s => s.bcId === t.bcId());
      if (r?.diffStats) return r.diffStats;
      if (t.fallbackDiffStats) return t.fallbackDiffStats();
    }),
    i = vt(() => e.backgroundComposerDataService.data.backgroundComposers.find(s => s.bcId === t.bcId())?.isComputingDiffs || !1);
  return {
    diffStats: n,
    isLoading: i
  };
}
var FCw = L({
    "useBackgroundComposerDiffStats.js"() {
      "use strict";

      E(), _i(), Vo();
    }
  }),
  Xyv = L({
    "BackgroundComposerInstanceHeader.css"() {}
  });
function BCw(t) {
  const [e, n] = Yt(0),
    i = a => {
      const c = Date.now() - a,
        u = Math.floor(c / 1e3),
        d = Math.floor(u / 60),
        h = Math.floor(d / 60),
        p = Math.floor(h / 24);
      if (u < 60) return u === 0 ? "now" : `${u}s`;
      if (d < 60) return d === 1 ? "1m" : `${d}m`;
      if (h < 24) return h === 1 ? "1h" : `${h}h`;
      if (p === 1) return "1d";
      if (p < 7) return `${p}d`;
      if (p < 30) {
        const f = Math.floor(p / 7);
        return f === 1 ? "1w" : `${f}w`;
      }
      if (p < 365) {
        const f = Math.floor(p / 30);
        return f === 1 ? "1mo" : `${f}mo`;
      }
      return new Date(a).toLocaleDateString();
    },
    r = () => t.formatTime || i,
    s = () => {
      if (t.updateInterval !== void 0) return t.updateInterval;
      const l = Date.now() - t.timestamp,
        c = Math.floor(l / (1e3 * 60)),
        u = Math.floor(c / 60),
        d = Math.floor(u / 24);
      return c < 1 ? 10 * 1e3 : u < 1 ? 60 * 1e3 : d < 1 ? 300 * 1e3 : d < 7 ? 3600 * 1e3 : 1440 * 60 * 1e3;
    };
  jn(() => {
    const a = s(),
      l = setInterval(() => {
        n(c => c + 1);
      }, a);
    Zn(() => clearInterval(l));
  });
  const o = () => (e(), r()(t.timestamp));
  return (() => {
    var a = Qyv();
    return je(a, o), Wn(l => {
      var c = t.class,
        u = t.title || new Date(t.timestamp).toLocaleString();
      return c !== l.e && Lr(a, l.e = c), u !== l.t && So(a, "title", l.t = u), l;
    }, {
      e: void 0,
      t: void 0
    }), a;
  })();
}
var Qyv,
  UCw = L({
    "autoUpdatingTimestamp.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), Qyv = Ct("<span>");
    }
  }),
  jCw = L({
    "ComposerProjectBadge.css"() {}
  });
function Zyv(t) {
  return Ie(Bt, {
    get when() {
      return t.projectName;
    },
    get children() {
      var e = Jyv(),
        n = e.firstChild;
      return e.addEventListener("click", () => t.onClick?.()), je(n, () => t.projectName), Wn(i => {
        var r = !!t.onClick,
          s = t.onClick ? `Open project: ${t.projectName}` : t.projectName;
        return r !== i.e && e.classList.toggle("composer-project-badge--clickable", i.e = r), s !== i.t && So(e, "title", i.t = s), i;
      }, {
        e: void 0,
        t: void 0
      }), e;
    }
  });
}
var Jyv,
  e1v = L({
    "ComposerProjectBadge.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), jCw(), Jyv = Ct("<button class=composer-project-badge type=button><span class=composer-project-badge-text>");
    }
  });
function t1v(t) {
  const [e, n] = Yt(!1),
    [i, r] = Yt(!1),
    [s, o] = Yt(!1),
    [a, l] = Yt(!1),
    c = vt(() => t.hideTitleContainer === !0),
    {
      showHover: u,
      hideHover: d
    } = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    h = vt(() => !!(t.timestamp || t.statusIndicator || t.branchName || t.baseBranch || t.modelRightContent || t.secondaryInlineRight || t.optionsRight)),
    p = () => {
      t.onCopyBranchName?.(), n(!0), setTimeout(() => n(!1), 1e3);
    },
    f = () => {
      t.onCopyBaseBranchName?.(), r(!0), setTimeout(() => r(!1), 1e3);
    };
  return (() => {
    var g = h1v(),
      _ = g.firstChild,
      b = _.firstChild;
    return g.addEventListener("mouseleave", y => t.onMouseLeave?.(y)), g.addEventListener("mouseenter", y => t.onMouseEnter?.(y)), g.style.setProperty("max-width", "var(--composer-max-width, 840px)"), g.style.setProperty("margin", "0px auto"), je(b, Ie(Bt, {
      get when() {
        return t.projectName;
      },
      get children() {
        return Ie(Zyv, {
          get projectName() {
            return t.projectName;
          },
          get onClick() {
            return t.onProjectClick;
          }
        });
      }
    }), null), je(b, Ie(Bt, {
      get when() {
        return !t.hideMainRow;
      },
      get children() {
        return [Ie(Bt, {
          get when() {
            return Kr(() => !!c())() && !!t.titleFallbackContent;
          },
          get children() {
            var y = n1v();
            return je(y, () => t.titleFallbackContent), y;
          }
        }), Ie(Bt, {
          get when() {
            return (!c() || t.titleRightContent) && !t.hideTitleRow;
          },
          get children() {
            var y = r1v();
            return je(y, Ie(Bt, {
              get when() {
                return !c();
              },
              get children() {
                var S = i1v(),
                  k = S.firstChild,
                  w = k.firstChild;
                return je(w, () => t.title), Wn(() => w.classList.toggle("bc-instance-header-title--inline-agent-tabs", t.titleVariant === "inline-tabs")), S;
              }
            }), null), je(y, () => t.titleRightContent, null), Wn(() => y.classList.toggle("has-title-right-content", !!t.titleRightContent)), y;
          }
        })];
      }
    }), null), je(b, Ie(Bt, {
      get when() {
        return h() || t.isSecondaryRowLoading;
      },
      get children() {
        var y = u1v();
        return je(y, Ie(Bt, {
          get when() {
            return !t.isSecondaryRowLoading;
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return t.timestamp;
              },
              get children() {
                return Ie(BCw, {
                  class: "bc-instance-header-timestamp",
                  get timestamp() {
                    return t.timestamp.getTime();
                  },
                  formatTime: S => _ns(S, !1)
                });
              }
            }), Ie(Bt, {
              get when() {
                return t.timestamp && (!!t.prUrl || !!t.branchName);
              },
              get children() {
                return s1v();
              }
            }), Ie(Bt, {
              get when() {
                return t.statusIndicator;
              },
              get children() {
                return t.statusIndicator;
              }
            }), Ie(Bt, {
              get when() {
                return t.branchName;
              },
              get children() {
                var S = o1v(),
                  k = S.firstChild,
                  w = k.firstChild,
                  T = w.nextSibling,
                  I = T.firstChild;
                return k.addEventListener("mouseleave", () => {
                  o(!1), d();
                }), k.addEventListener("mouseenter", A => {
                  o(!0);
                  const P = (t.isWorktreeMode, "Click to copy branch name");
                  u(A, P);
                }), k.addEventListener("click", p), je(k, Ie(Bt, {
                  get when() {
                    return t.isWorktreeMode;
                  },
                  get children() {
                    var A = hQl();
                    return Wn(() => Lr(A, `${ni.asClassName(yt.gitBranch)} !text-[12px] shrink-0`)), A;
                  }
                }), w), je(k, Ie(Bt, {
                  get when() {
                    return t.isBackgroundMode;
                  },
                  get children() {
                    var A = hQl();
                    return Wn(() => Lr(A, `${ni.asClassName(yt.cloudTwo)} !text-[14px] shrink-0`)), A;
                  }
                }), w), je(w, () => t.branchName), Wn(A => {
                  var P = `block transition-all duration-100 overflow-hidden text-ellipsis whitespace-nowrap ${s() ? "pr-5" : ""}`,
                    M = `absolute top-0 right-0 bottom-0 px-0.5 flex items-center justify-center transition-opacity duration-100 ${s() ? "opacity-100" : "opacity-0"}`,
                    N = `${ni.asClassName(e() ? yt.check : yt.copyTwo)} !text-[12px]`;
                  return P !== A.e && Lr(w, A.e = P), M !== A.t && Lr(T, A.t = M), N !== A.a && Lr(I, A.a = N), A;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), S;
              }
            }), Ie(Bt, {
              get when() {
                return t.baseBranch;
              },
              get children() {
                var S = a1v(),
                  k = S.firstChild,
                  w = k.nextSibling,
                  T = w.firstChild,
                  I = T.nextSibling,
                  A = I.firstChild;
                return w.addEventListener("mouseleave", () => l(!1)), w.addEventListener("mouseenter", () => l(!0)), w.addEventListener("click", f), je(T, () => t.baseBranch), Wn(P => {
                  var M = `block truncate transition-all duration-100 min-w-0 ${a() ? "pr-4" : ""}`,
                    N = `absolute top-0 right-0 bottom-0 pr-0.5 flex items-center justify-center transition-opacity duration-100 ${a() ? "opacity-100" : "opacity-0"}`,
                    O = `${ni.asClassName(i() ? yt.check : yt.copyTwo)} !text-[10px]`;
                  return M !== P.e && Lr(T, P.e = M), N !== P.t && Lr(I, P.t = N), O !== P.a && Lr(A, P.a = O), P;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), S;
              }
            }), Ie(Bt, {
              get when() {
                return t.modelRightContent;
              },
              get children() {
                var S = l1v(),
                  k = S.firstChild;
                return je(S, () => t.modelRightContent, null), S;
              }
            }), Kr(() => t.secondaryInlineRight), Ie(Bt, {
              get when() {
                return t.optionsRight;
              },
              get children() {
                var S = c1v();
                return je(S, () => t.optionsRight), S;
              }
            })];
          }
        })), Wn(S => {
          var k = !!t.isSecondaryRowLoading,
            w = !t.isSecondaryRowLoading;
          return k !== S.e && y.classList.toggle("pr-header-secondary-row--loading", S.e = k), w !== S.t && y.classList.toggle("pr-header-secondary-row--loaded", S.t = w), S;
        }, {
          e: void 0,
          t: void 0
        }), y;
      }
    }), null), je(g, Ie(Bt, {
      get when() {
        return t.actionRow;
      },
      get children() {
        var y = d1v();
        return je(y, () => t.actionRow), y;
      }
    }), null), g;
  })();
}