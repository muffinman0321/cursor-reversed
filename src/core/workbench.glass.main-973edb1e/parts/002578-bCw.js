function bCw(t) {
  const e = as(),
    [n, i] = Yt(!1),
    [r, s] = Yt(""),
    o = xC(e.composerStorageService.state),
    a = vt(() => {
      const ie = t.composer.subagentInfo;
      if (!ie || t.composer.isSpec) return;
      const se = e.composerDataService.allComposersData.allComposers.find(oe => oe.composerId === ie.parentComposerId && oe.isSpec === !0);
      return se ? {
        name: se.name || Hki
      } : void 0;
    }),
    l = vt(() => !!t.composer.createdFromBackgroundAgent?.bcId),
    c = vt(() => t.composer.isWorktree),
    u = vt(() => o()?.shouldDebugUnreadInSideBar ?? !1),
    d = vt(() => e.composerDataService.getHandleIfLoaded(t.composer.composerId)),
    h = vt(() => {
      const ie = t.composer.numSubComposers;
      return ie && ie > 0 ? ie + 1 : 1;
    }),
    p = vt(() => {
      try {
        if (l()) return [];
        const ie = d();
        return ie ? e.composerCodeBlockService.getAllInlineDiffs(ie) : [];
      } catch {
        return [];
      }
    }),
    f = vt(() => t.composer.createdFromBackgroundAgent?.bcId),
    g = vt(() => {
      const ie = f();
      if (ie) return e.backgroundComposerDataService.data.backgroundComposers.find(re => re.bcId === ie);
    }),
    _ = vt(() => f() ? g()?.name?.trim() ?? Xqe : t.composer.name || "New Agent"),
    b = vt(() => {
      if (t.filesChanged !== void 0) return t.filesChanged;
      if (l()) {
        const ie = g();
        return ie?.diffStats ? ie.diffStats.totalFiles ?? 0 : ie?.cachedFileCount !== void 0 ? ie.cachedFileCount : 0;
      }
      return t.composer.filesChangedCount ?? 0;
    }),
    y = vt(() => {
      if (l()) {
        const re = g()?.diffStats;
        return {
          added: re?.totalAdded ?? 0,
          removed: re?.totalRemoved ?? 0
        };
      }
      const ie = p();
      return ws(() => {
        let re = 0,
          se = 0;
        for (const oe of ie) for (const le of oe.changes ?? []) re += le.addedRange.endLineNumberExclusive - le.addedRange.startLineNumber, se += le.removedLinesOriginalRange.endLineNumberExclusive - le.removedLinesOriginalRange.startLineNumber;
        if (re === 0 && se === 0) {
          try {
            const oe = e.composerDataService.getComposerDataIfLoaded(t.composer.composerId);
            oe && (re = oe.totalLinesAdded ?? 0, se = oe.totalLinesRemoved ?? 0);
          } catch {}
          re === 0 && se === 0 && (re = t.composer.totalLinesAdded ?? 0, se = t.composer.totalLinesRemoved ?? 0);
        }
        return {
          added: re,
          removed: se
        };
      });
    }),
    S = vt(() => {
      if (t.isCompact) return !1;
      const ie = y();
      return ie.added > 0 || ie.removed > 0;
    }),
    k = vt(() => {
      if (l()) return b() === 0;
      const ie = p(),
        re = d();
      if (!re) return !0;
      const se = re.data.composerId;
      return ie.filter(le => le.composerMetadata?.composerId === se && le.changes && le.changes.length > 0).length === 0;
    }),
    w = vt(() => {
      try {
        const ie = d();
        return ie ? e.composerDataService.getIsBlockingUserDecision(ie) : !1;
      } catch {
        return !1;
      }
    }),
    T = vt(() => {
      const ie = !!t.composer.hasUnreadMessages,
        re = u(),
        se = w();
      return ie || re ? !0 : se;
    }),
    I = TD.getInstance(),
    A = new Pt(),
    P = ie => {
      A.clear(), A.add(new loe(ie, {
        onDragStart: re => {
          I.setData([new wye(t.composer.composerId)], wye.prototype), re.dataTransfer && (re.dataTransfer.effectAllowed = "copyMove", bbn(re, ie, _()));
        },
        onDragEnd: () => {
          I.clearData(wye.prototype);
        }
      }));
    };
  Zn(() => {
    A.dispose();
  });
  const [M, N] = Yt(!1);
  jn(() => {
    const ie = t.composer.createdAt;
    if (!ie) {
      N(!1);
      return;
    }
    const se = (Date.now() - ie) / 1e3;
    if (se < 3) {
      N(!0);
      const oe = setTimeout(() => {
        N(!1);
      }, (3 - se) * 1e3);
      Zn(() => clearTimeout(oe));
    } else N(!1);
  });
  const O = () => {
      const ie = t.composer.composerId,
        re = t.nextComposer?.composerId,
        se = t.isSelected,
        oe = Date.now(),
        le = e.composerDataService.getComposerDataIfLoaded(ie);
      e.composerService.cancelChat(ie);
      const ce = le?.subComposerIds || [];
      for (const de of ce) try {
        e.composerService.cancelChat(de);
      } catch (ue) {
        console.info(`[composer] Error stopping subcomposer ${de} before archiving (continuing):`, ue);
      }
      MXl(e.storageService, t.composer);
      const ae = () => {
        e.composerService.closeComposer(ie, {
          skipOpenComposer: !1
        });
      };
      e.composerDataService.setAllComposersData("allComposers", de => de.composerId === ie, {
        isArchived: !0,
        lastUpdatedAt: oe
      }), se && (re ? e.agentLayoutService.openComposer({
        type: "local",
        id: re
      }).finally(ae) : e.agentLayoutService.createNewComposer().finally(ae));
    },
    U = () => {
      const ie = t.composer.composerId,
        re = Date.now();
      e.composerDataService.setAllComposersData("allComposers", se => se.composerId === ie, {
        isArchived: !1,
        lastUpdatedAt: re
      });
    };
  jn(() => {
    n() || s(_());
  });
  const j = async () => {
      const ie = r().trim(),
        re = t.composer.name;
      if (ie && ie !== re) try {
        await e.composerService.renameComposer(t.composer.composerId, ie);
      } catch (se) {
        console.error("Failed to rename composer:", se), e.notificationService.error("Failed to rename composer");
      }
      i(!1);
    },
    $ = () => {
      i(!1);
    },
    H = vt(() => o().shouldShowBackgroundComposerStatus ?? !1),
    W = vt(() => {
      const ie = g();
      if (!ie) return "";
      switch (ie.status) {
        case Io.CREATING:
          return "CREATING";
        case Io.RUNNING:
          return "RUNNING";
        case Io.ERROR:
          return "ERROR";
        case Io.FINISHED:
          return "FINISHED";
        default:
          return "";
      }
    }),
    z = vt(() => {
      const ie = g();
      if (!ie) return "var(--vscode-descriptionForeground)";
      switch (ie.status) {
        case Io.CREATING:
          return "var(--vscode-charts-yellow)";
        case Io.RUNNING:
          return "var(--vscode-charts-green)";
        case Io.ERROR:
          return "var(--vscode-charts-red)";
        case Io.FINISHED:
          return "var(--vscode-descriptionForeground)";
        default:
          return "var(--vscode-descriptionForeground)";
      }
    }),
    K = vt(() => {
      const ie = a();
      return ie ? `Project: ${ie.name}` : void 0;
    }),
    G = vt(() => t.showAsPlan ? "Plan attached" : void 0),
    Y = vt(() => {
      try {
        const ie = g()?.status;
        if (ie === Io.RUNNING || ie === Io.CREATING) return !0;
        if (ie) return !1;
        const re = e.composerDataService.getComposerDataIfLoaded(t.composer.composerId);
        if (re?.status === "generating") return !0;
        const se = re?.subComposerIds || [];
        for (const oe of se) try {
          if (e.composerDataService.getComposerDataIfLoaded(oe)?.status === "generating") return !0;
        } catch {}
        return !1;
      } catch {
        return !1;
      }
    }),
    Q = vt(() => {
      const ie = h();
      if (!(ie <= 1)) try {
        const re = e.composerDataService.getComposerDataIfLoaded(t.composer.composerId),
          se = re?.subComposerIds || [];
        let oe = 0;
        (re?.status === "completed" || re?.status === "aborted") && oe++;
        for (const le of se) try {
          const ce = e.composerDataService.getComposerDataIfLoaded(le);
          (ce?.status === "completed" || ce?.status === "aborted") && oe++;
        } catch {
          oe++;
        }
        return oe;
      } catch {
        return ie;
      }
    }),
    X = cvw({
      composerHandle: () => d(),
      isGenerating: Y
    }),
    ee = gCw({
      backgroundComposerData: g,
      bcId: f
    }),
    te = vt(() => {
      try {
        const ie = d();
        if (!ie) return;
        const se = ie.data.fullConversationHeadersOnly.length;
        return ws(() => {
          const oe = e.composerDataService.getLastHumanBubble(ie);
          if (!oe?.createdAt) return;
          const le = new Date(oe.createdAt).getTime();
          return isNaN(le) ? void 0 : le;
        });
      } catch (ie) {
        console.error("Failed to get last user prompt timestamp:", ie);
        return;
      }
    });
  return Ie($Ke, {
    get id() {
      return `agent-fc-${t.composer.composerId}`;
    },
    get name() {
      return _();
    },
    get subtitle() {
      return t.showAsPlan && t.composer.authoredPlan ? t.composer.authoredPlan.overview : t.composer.subtitle;
    },
    get isSelected() {
      return t.isSelected;
    },
    get isHighlighted() {
      return t.isHighlighted;
    },
    get isInNavigationMode() {
      return t.isInNavigationMode;
    },
    get isCompact() {
      return t.isCompact;
    },
    get isBranchView() {
      return t.isBranchView;
    },
    get isExpanded() {
      return t.isExpanded;
    },
    get isArchived() {
      return t.composer.isArchived;
    },
    get isUnread() {
      return T();
    },
    get isNewlyCreated() {
      return M();
    },
    get isDraft() {
      return t.isDraft;
    },
    get isInBackgroundSection() {
      return t.isInBackgroundSection;
    },
    get visualizeLoaded() {
      return t.visualizeLoaded;
    },
    get isLoaded() {
      return t.isLoaded;
    },
    get showCloudIcon() {
      return l();
    },
    get showWorktreeIcon() {
      return c();
    },
    get showPlanIcon() {
      return G();
    },
    get showSubcomposerIcon() {
      return K();
    },
    get modelCount() {
      return h();
    },
    get showDiffStats() {
      return S();
    },
    get addedLines() {
      return y().added;
    },
    get removedLines() {
      return y().removed;
    },
    get diffVariant() {
      return k() ? "accepted" : void 0;
    },
    get showStatusBadge() {
      return H();
    },
    get statusBadgeText() {
      return W();
    },
    get statusBadgeColor() {
      return z();
    },
    get timestamp() {
      return t.composer.createdAt;
    },
    get lastUserPromptTimestamp() {
      return te();
    },
    get finishedAt() {
      return g()?.updatedAt ?? t.composer.lastUpdatedAt;
    },
    get isGenerating() {
      return Y();
    },
    get filesChangedCount() {
      return b();
    },
    get currentAction() {
      return X();
    },
    get modelsCompleted() {
      return Q();
    },
    get modelsTotal() {
      return h();
    },
    get isRenaming() {
      return n();
    },
    get renameValue() {
      return r();
    },
    onRenameValueChange: s,
    onStartRename: () => {
      s(_()), i(!0);
    },
    onFinishRename: j,
    onCancelRename: $,
    get onClick() {
      return t.onClick;
    },
    get onContextMenu() {
      return t.onContextMenu;
    },
    get onAuxClick() {
      return t.onAuxClick;
    },
    get onMouseEnter() {
      return t.onMouseEnter;
    },
    get onMouseLeave() {
      return t.onMouseLeave;
    },
    onMoreActions: ie => {
      const re = ROn(e, t.composer);
      e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ie.clientX,
          y: ie.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => re,
        domForShadowRoot: bE().body
      });
    },
    onArchive: O,
    onRestore: U,
    onDelete: () => ERs(e, t.composer),
    dragRef: P,
    get emptyState() {
      return ee();
    },
    get searchNameMatches() {
      return t.searchNameMatches;
    },
    get searchSubtitleMatches() {
      return t.searchSubtitleMatches;
    }
  });
}
var yCw = L({
    "AgentForegroundComposerTab.js"() {
      "use strict";

      E(), ut(), _i(), qn(), ybn(), Ve(), dO(), d3n(), Bg(), Hu(), Vo(), Xk(), Qqe(), vCw(), CAs(), Gbv(), IRs();
    }
  }),
  SCw = L({
    "emptyState.css"() {}
  });
function kCw(t) {
  return (() => {
    var e = zbv(),
      n = e.firstChild,
      i = n.firstChild,
      r = i.firstChild;
    return je(r, () => t.title), je(i, Ie(Bt, {
      get when() {
        return t.description !== void 0;
      },
      get children() {
        var s = qbv();
        return je(s, () => t.description), s;
      }
    }), null), je(n, Ie(Bt, {
      get when() {
        return t.actionElement;
      },
      get children() {
        return t.actionElement;
      }
    }), null), je(n, Ie(Bt, {
      get when() {
        return !t.actionElement && t.actionTitle;
      },
      get children() {
        return Ie(Xp, {
          get title() {
            return t.actionTitle;
          },
          type: "tertiary",
          size: "small",
          onClick: () => t.action?.()
        });
      }
    }), null), e;
  })();
}
var qbv,
  zbv,
  wCw = L({
    "emptyState.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), u5(), SCw(), qbv = Ct("<p class=empty-state-description>"), zbv = Ct("<div class=empty-state-wrapper><div class=empty-state-container><div class=empty-state-content><p class=empty-state-title>");
    }
  }),
  CCw = L({
    "ComposerPlan.css"() {}
  });
function TCw(t) {
  const e = as(),
    {
      currentComposer: n
    } = Q9e(() => t.composerDataHandle()),
    i = Hp();
  i.set(MFi, NXl());
  const r = ja(i, MFi),
    s = w => i.set(MFi, w(i.get(MFi))),
    o = w => {
      s(T => {
        const I = new Set(T);
        return I.has(w) ? I.delete(w) : I.add(w), I;
      });
    },
    a = kVe();
  let l;
  Zn(() => {
    a.dispose();
  });
  const c = async () => {
      const w = await e.composerService.createComposer({
        unifiedMode: "agent",
        autoSubmit: !1
      });
      w?.composerId && (await e.composerService.openComposer(w.composerId));
    },
    u = vt(() => (n().subComposerIds || []).map(T => {
      const I = e.composerDataService.allComposersData.allComposers.find(N => N.composerId === T);
      if (!I) return null;
      const A = I.name || Y7a,
        P = A === "Subagent" || A === Y7a,
        M = aXm(I, e.composerDataService);
      return P && !M ? null : {
        composer: I,
        timestamp: I.lastUpdatedAt ?? I.createdAt ?? 0
      };
    }).filter(T => T !== null)),
    d = xC(e.inlineDiffService.inlineDiffs),
    h = vt(() => jEk(e.composerDataService)),
    p = vt(() => {
      const w = u(),
        T = new Map(),
        I = [],
        A = [],
        P = [],
        M = d(),
        N = h();
      w.forEach(({
        composer: $,
        timestamp: H
      }) => {
        const W = {
          composerId: $.composerId,
          timestamp: H
        };
        if ($.isArchived) {
          P.push(W);
          return;
        }
        if (UEk($, e.composerDataService, M, N)) {
          I.push(W);
          return;
        }
        if (aXm($, e.composerDataService)) {
          A.push(W);
          return;
        }
        const z = BEk(H);
        T.has(z) || T.set(z, []), T.get(z).push(W);
      });
      const O = ($, H) => H.timestamp - $.timestamp,
        U = [],
        j = ["Today", "Yesterday", "This week", "Older"];
      if (I.length > 0) {
        const $ = "Awaiting Review";
        U.push({
          type: "header",
          category: $
        }), r().has($) || I.sort(O).forEach(H => {
          U.push({
            type: "item",
            composerId: H.composerId
          });
        });
      }
      if (A.length > 0) {
        const $ = "In progress";
        U.push({
          type: "header",
          category: $
        }), r().has($) || A.sort(O).forEach(H => {
          U.push({
            type: "item",
            composerId: H.composerId
          });
        });
      }
      return j.forEach($ => {
        const H = T.get($);
        H && H.length > 0 && (U.push({
          type: "header",
          category: $
        }), r().has($) || H.sort(O).forEach(W => {
          U.push({
            type: "item",
            composerId: W.composerId
          });
        }));
      }), P.length > 0 && (U.push({
        type: "header",
        category: "Archived"
      }), r().has("Archived") || P.sort(O).forEach($ => {
        U.push({
          type: "item",
          composerId: $.composerId
        });
      })), U;
    }),
    f = vt(() => u().length > 0),
    g = vt(() => {
      const w = new Map();
      for (const T of e.composerDataService.allComposersData.allComposers) w.has(T.composerId) || w.set(T.composerId, T);
      return w;
    }),
    _ = ja(i, xRs),
    b = w => i.set(xRs, w(i.get(xRs))),
    y = ja(i, LXl),
    S = w => i.set(LXl, w),
    k = () => {
      b(w => !w);
    };
  return xQf(a, () => l, () => {
    const w = e.composerDataService.selectedComposerId;
    return w && (n().subComposerIds || []).includes(w) ? `agent-fc-${w}` : "";
  }, () => [e.composerDataService.selectedComposerId, u().length], {
    paddingToEdge: 32,
    shouldRunInNextTick: !0
  }), (() => {
    var w = Xbv();
    return td(T => l = T, w), je(w, Ie(gI, {
      scrollingDirection: "vertical",
      style: {
        height: "100%"
      },
      scrollable: a,
      get children() {
        var T = Ybv(),
          I = T.firstChild;
        return je(I, Ie(Bt, {
          get when() {
            return t.plan().content.trim();
          },
          get fallback() {
            return Ie(Bt, {
              get when() {
                return f();
              },
              get children() {
                var A = Qbv(),
                  P = A.firstChild,
                  M = P.firstChild;
                return Wn(() => Lr(M, ni.asClassName(yt.fileSymlinkFile))), A;
              }
            });
          },
          get children() {
            return Ie(Bt, {
              get when() {
                return _();
              },
              get fallback() {
                return (() => {
                  var A = eyv();
                  return je(A, Ie(WLl, {
                    maxHeight: 400,
                    fadePercent: 15,
                    onOverflowChange: S,
                    get children() {
                      var P = Zbv();
                      return je(P, Ie(DXl, {
                        get rawText() {
                          return t.plan().content;
                        },
                        finished: !0
                      })), P;
                    }
                  }), null), je(A, Ie(Bt, {
                    get when() {
                      return y();
                    },
                    get children() {
                      var P = Jbv();
                      return je(P, Ie(dl, {
                        variant: "text",
                        onClick: k,
                        children: "Show More"
                      })), P;
                    }
                  }), null), A;
                })();
              },
              get children() {
                var A = Vbv(),
                  P = A.firstChild,
                  M = P.nextSibling;
                return je(P, Ie(DXl, {
                  get rawText() {
                    return t.plan().content;
                  },
                  finished: !0
                })), je(M, Ie(dl, {
                  variant: "text",
                  onClick: k,
                  children: "Show Less"
                })), A;
              }
            });
          }
        })), je(T, Ie(Bt, {
          get when() {
            return f();
          },
          get fallback() {
            return (() => {
              var A = tyv();
              return je(A, Ie(kCw, {
                title: "No agents yet",
                description: "Create an agent to start working on tasks",
                actionTitle: "New Agent",
                action: c
              })), A;
            })();
          },
          get children() {
            var A = Kbv();
            return je(A, Ie(Nu, {
              get each() {
                return p();
              },
              children: (P, M) => {
                const N = () => P.type === "item" ? P.composerId : "",
                  O = () => {
                    const j = N();
                    if (j) return g().get(j);
                  },
                  U = () => e.composerDataService.selectedComposerId === N();
                return Ie(Bt, {
                  get when() {
                    return P.type === "header";
                  },
                  get fallback() {
                    return Ie(Bt, {
                      get when() {
                        return O();
                      },
                      get children() {
                        return Ie(bCw, {
                          get composer() {
                            return O();
                          },
                          get isSelected() {
                            return U();
                          },
                          isHighlighted: !1,
                          nextComposer: void 0,
                          onClick: j => {
                            j.preventDefault(), j.stopPropagation(), e.composerService.openComposer(N());
                          },
                          onContextMenu: j => {
                            j.preventDefault(), j.stopPropagation();
                            const $ = O();
                            if (!$) return;
                            const H = ROn(e, $);
                            e.contextMenuService.showContextMenu({
                              getAnchor: () => ({
                                x: j.clientX,
                                y: j.clientY + 4,
                                width: 0,
                                height: 0
                              }),
                              getActions: () => H,
                              domForShadowRoot: bE().body
                            });
                          },
                          onClose: j => {
                            j.preventDefault(), j.stopPropagation();
                            const $ = O();
                            $ && ERs(e, $);
                          }
                        });
                      }
                    });
                  },
                  get children() {
                    var j = nyv(),
                      $ = j.firstChild,
                      H = $.nextSibling;
                    return j.addEventListener("click", () => {
                      const W = P.category;
                      o(W);
                    }), $.style.setProperty("text-transform", "uppercase"), $.style.setProperty("margin", "0"), $.style.setProperty("white-space", "nowrap"), $.style.setProperty("text-overflow", "ellipsis"), $.style.setProperty("overflow", "hidden"), $.style.setProperty("font-size", "11px"), $.style.setProperty("min-width", "3ch"), je($, () => P.category), H.style.setProperty("margin", "0 2px"), Wn(W => {
                      var z = `date-group-header pl-[6px] pane-header cursor-pointer flex items-center h-[22px] text-[11px] -mb-[4px] text-[var(--vscode-sideBarSectionHeader-foreground)] font-bold overflow-hidden box-border ${M() > 0 && p()[M() - 1]?.type !== "header" ? "mt-[16px]" : ""}`,
                        K = `twisties-container-in-view-pane-header twisty-container  !text-[12px] ${r().has(P.category) ? ni.asClassName(yt.chevronRight) : ni.asClassName(yt.chevronDown)}`;
                      return z !== W.e && Lr(j, W.e = z), K !== W.t && Lr(H, W.t = K), W;
                    }, {
                      e: void 0,
                      t: void 0
                    }), j;
                  }
                });
              }
            })), A;
          }
        }), null), T;
      }
    })), w;
  })();
}
var Vbv,
  Kbv,
  Ybv,
  Xbv,
  Qbv,
  Zbv,
  Jbv,
  eyv,
  tyv,
  nyv,
  DXl,
  NXl,
  MFi,
  xRs,
  LXl,
  ECw = L({
    "ComposerPlan.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qn(), vs(), na(), Xk(), yCw(), IRs(), Pw(), g9e(), wCw(), Vo(), W1(), o_(), KLl(), XD(), Bg(), AQf(), gme(), LC(), CCw(), Vbv = Ct("<div class=composer-plan-expanded><div class=composer-create-plan-markdown></div><div class=composer-plan-collapse-button-container>"), Kbv = Ct("<div class=composer-plan-agents-list>"), Ybv = Ct("<div class=composer-plan-content><div class=composer-plan-markdown-container>"), Xbv = Ct("<div class=composer-plan-container>"), Qbv = Ct("<div class=composer-plan-placeholder><div class=composer-plan-placeholder-content><i></i><p class=composer-plan-placeholder-text>No project details yet."), Zbv = Ct("<div class=composer-create-plan-markdown>"), Jbv = Ct("<div class=composer-plan-expand-button-container>"), eyv = Ct("<div class=composer-plan-collapsed>"), tyv = Ct("<div class=composer-plan-empty-state>"), nyv = Ct("<div><h3 class=title></h3><div>"), DXl = tx(PMe), NXl = () => new Set(["Archived"]), MFi = ys(NXl()), xRs = ys(!1), LXl = ys(!1);
    }
  });
function ICw(t) {
  if (t) try {
    const e = JSON.parse(t);
    return typeof e.auxBarVisible != "boolean" || typeof e.unifiedSidebarVisible != "boolean" ? void 0 : {
      auxBarVisible: e.auxBarVisible,
      unifiedSidebarVisible: e.unifiedSidebarVisible
    };
  } catch {
    return;
  }
}
var iyv,
  OXl,
  FXl,
  BXl,
  ryv,
  UXl,
  syv,
  jXl,
  oyv,
  $Xl,
  HXl,
  WXl,
  GXl,
  ayv,
  ARs,
  RRs,
  PRs,
  MRs,
  qXl,
  lyv,
  zXl,
  cyv,
  VXl = L({
    "appLayoutActions.js"() {
      "use strict";

      E(), Ns(), vs(), ba(), Oa(), Lt(), Wm(), ss(), Vi(), A_(), ds(), Xi(), wu(), er(), wr(), ug(), Ss(), S3n(), Nd(), $o(), ao(), bs(), Iv(), _L(), g1(), K9e(), F4(), Hl(), iS(), C2(), mFi(), flt(), j4(), pNi(), nme(), l3n(), iyv = 350, OXl = 0, FXl = "workbench.agentLayoutControl.visibilityState", BXl = class Hhy extends ln {
        constructor() {
          super({
            id: Hhy.ID,
            title: {
              value: "Swap Agent Sidebar Location",
              original: "Swap Agent Sidebar Location"
            },
            f1: !0,
            keybinding: {
              primary: dt.CtrlCmd | Xe.KeyE,
              weight: 600,
              when: ft.and(ft.notEquals(Y4.key, "empty"), ft.equals("isGlass", !1))
            },
            precondition: ft.and(ft.notEquals(Y4.key, "empty"), ft.equals("isGlass", !1))
          });
        }
        async run(e) {
          const n = e.get(yi),
            i = e.get(kr),
            r = e.get(E$),
            s = e.get(Td);
          if (e.get(cs).isGlass || i.getWorkbenchState() === 1) return;
          const l = Date.now();
          if (l - OXl < iyv) return;
          OXl = l;
          const c = tp(n, "unifiedAppLayout");
          try {
            if (c.get() !== Mj.Agent) {
              const p = s.getSize("workbench.parts.panel").height;
              r.markTogglingStart(!0), c.set(Mj.Agent, void 0), await r.enableUnificationMode({
                panelHeight: p
              });
            }
            const d = (n.get(cS.SIDEBAR_LOCATION, 1) ?? n.get(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1) ?? "left") !== "left",
              h = d ? "left" : "right";
            await r.setUnifiedSidebarLocation(h), s.setPartHidden(!d, "workbench.parts.unifiedsidebar"), s.setPartHidden(d, "workbench.parts.sidebar"), s.setPartHidden(!1, "workbench.parts.auxiliarybar"), s.setPartHidden(!1, "workbench.parts.editor", Ut), s.setPartHidden(!0, "workbench.parts.panel"), n.store("workbench.unifiedSidebar.hidden", d ? "false" : "true", 1, 1);
          } finally {
            c.dispose();
          }
        }
      }, BXl.ID = RRg, ryv = BXl, Ht(ryv), UXl = class Why extends ln {
        constructor() {
          super({
            id: Why.ID,
            title: {
              value: "[Dev] Agent Layout: Toggle Debug Tabs",
              original: "[Dev] Agent Layout: Toggle Debug Tabs"
            },
            category: Zi.Developer,
            f1: !0,
            precondition: ch
          });
        }
        async run(e) {
          const n = e.get(E$),
            i = n.showDebugTabs.get();
          n.showDebugTabs.set(!i, void 0);
        }
      }, UXl.ID = "cursor.dev.toggleDebugTabs", syv = UXl, Ht(syv), jXl = class Ghy extends ln {
        constructor() {
          super({
            id: Ghy.ID,
            title: {
              value: "Open Agent Changes",
              original: "Open Agent Changes"
            },
            icon: yt.diff,
            f1: !0,
            keybinding: {
              primary: dt.CtrlCmd | dt.Shift | Xe.KeyR,
              weight: 500,
              when: RTt
            }
          });
        }
        async run(e, n) {
          const i = e.get(rMe),
            r = e.get(no),
            s = e.get(Zr),
            o = n?.composerId ?? r.selectedComposerId;
          if (!o) return;
          const l = r.getComposerDataIfLoaded(o)?.createdFromBackgroundAgent?.bcId,
            c = l !== void 0;
          s.trackEvent("review_changes.opened", {
            entrypoint: "action",
            composer_id: o ?? void 0
          }), await i.openOrUpdateReviewChangesEditor(o, c ? {
            fromBackgroundAgent: {
              bcId: l
            }
          } : void 0);
        }
      }, jXl.ID = "cursor.openAgentChangesEditor", oyv = jXl, Ht(oyv), $Xl = class qhy extends ln {
        constructor() {
          super({
            id: qhy.ID,
            title: {
              value: "Close Agent Changes",
              original: "Close Agent Changes"
            }
          });
        }
        async run(e) {
          const n = e.get(mr),
            i = e.get(wa),
            r = e.get(Ni);
          for (const s of i.groups) for (const o of s.editors) if (o instanceof ZV) {
            if (o.options?.gitMode || o.options?.fromBugbot) {
              o.options?.fromBugbot && zJ(r, "CloseReviewChangesAction.skipFromBugbot", {
                composerId: o.composerId,
                name: o.getName(),
                groupId: s.id
              });
              continue;
            }
            zJ(r, "CloseReviewChangesAction.close", {
              fromBugbot: !1,
              composerId: o.composerId,
              name: o.getName(),
              groupId: s.id
            }), await n.closeEditor({
              editor: o,
              groupId: s.id
            });
            return;
          }
        }
      }, $Xl.ID = "cursor.closeAgentChangesEditor", HXl = $Xl, Ht(HXl), WXl = "cursor.openBranchMenu", GXl = class zhy extends ln {
        constructor() {
          super({
            id: zhy.ID,
            title: {
              value: "Open Branch Menu",
              original: "Open Branch Menu"
            },
            f1: !0,
            keybinding: {
              primary: dt.CtrlCmd | Xe.Quote,
              weight: 600,
              when: ft.has("composerFocused")
            }
          });
        }
        async run(e) {
          const n = e.get(no),
            i = e.get(ep),
            r = e.get(Xb),
            s = n.selectedComposerId;
          !s || !n.getComposerDataIfLoaded(s) || !i.isComposerConversationEmpty(s) || r.fireDidRequestOpenBranchMenu({
            composerId: s
          });
        }
      }, GXl.ID = WXl, ayv = GXl, Ht(ayv), ARs = class Fvu extends ln {
        constructor() {
          super({
            id: Fvu.ID,
            title: Fvu.LABEL,
            toggled: {
              condition: zEi,
              title: D(4777, null)
            },
            category: Zi.View,
            f1: !1,
            precondition: FE.toNegated(),
            metadata: {
              description: D(4778, null)
            }
          });
        }
        async run(e, n) {
          const i = e.get(Td),
            r = e.get(yi),
            s = e.get(Dr),
            o = e.get(Zr),
            a = e.get(cs),
            l = e.get(sr);
          if (a.isGlass) {
            await l.executeCommand("glass.togglePanel");
            return;
          }
          if (s.getContextKeyValue(FE.key) === !0) return;
          const d = i.isVisible("workbench.parts.unifiedsidebar");
          let h;
          d ? (i.setPartHidden(!0, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "true", 1, 1), h = !1) : (i.setPartHidden(!1, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "false", 1, 1), h = !0);
          const p = n?.triggered_by ?? "command_palette";
          o.trackEvent("unified_sidebar.toggle", {
            is_visible: h,
            triggered_by: p
          });
        }
      }, ARs.ID = V9e, ARs.LABEL = xt(4781, "Toggle Agents Side Bar"), RRs = ARs, Ht(RRs), PRs = class Bvu extends ln {
        constructor() {
          super({
            id: Bvu.ID,
            title: Bvu.LABEL,
            toggled: {
              condition: VEi,
              title: D(4779, null)
            },
            category: Zi.View,
            f1: !1,
            precondition: FE.toNegated(),
            metadata: {
              description: D(4780, null)
            }
          });
        }
        async run(e, n) {
          const i = e.get(Td),
            r = e.get(yi),
            s = e.get(Dr),
            o = e.get(Zr),
            a = e.get(cs),
            l = e.get(sr),
            c = e.get(Pr),
            u = e.get(ep),
            d = e.get(zle),
            h = e.get(no),
            p = e.get(Uy);
          if (a.isGlass) {
            await l.executeCommand("glass.togglePanel");
            return;
          }
          if (s.getContextKeyValue(FE.key) === !0) return;
          const g = NP(r, c),
            _ = i.isVisible("workbench.parts.auxiliarybar"),
            b = i.isVisible("workbench.parts.unifiedsidebar"),
            y = _ || b;
          let S;
          if (y) r.store(FXl, JSON.stringify({
            auxBarVisible: _,
            unifiedSidebarVisible: b
          }), 1, 1), g && _ ? await d.hideChatEditorGroup() : i.setPartHidden(!0, "workbench.parts.auxiliarybar"), i.setPartHidden(!0, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "true", 1, 1), S = !1;else {
            const w = ICw(r.get(FXl, 1)),
              T = r.get("workbench.unifiedSidebar.hidden", 1) !== "true";
            let I = w?.auxBarVisible ?? !0,
              A = w?.unifiedSidebarVisible ?? T;
            !I && !A && (I = !0), I && (g ? await d.ensureChatVisibleOrCreate() : h.selectedComposerIds.filter(M => p.getComposerLocation(M) === "pane").length === 0 && (await u.createComposer({
              view: "pane",
              unifiedMode: "agent",
              openInNewTab: !0,
              skipClose: !0
            }))), (!g || !I) && i.setPartHidden(!I, "workbench.parts.auxiliarybar"), i.setPartHidden(!A, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", A ? "false" : "true", 1, 1), S = I || A;
          }
          const k = n?.triggered_by ?? "command_palette";
          o.trackEvent("unified_sidebar.toggle", {
            is_visible: S,
            triggered_by: k
          });
        }
      }, PRs.ID = XSs, PRs.LABEL = xt(4782, "Toggle Agents"), MRs = PRs, Ht(MRs), qXl = class Vhy extends ln {
        constructor() {
          super({
            id: Vhy.ID,
            title: RRs.LABEL,
            f1: !1,
            keybinding: {
              weight: 600,
              primary: dt.CtrlCmd | dt.Alt | Xe.KeyU,
              when: ft.and(FE.toNegated())
            },
            precondition: ft.and(FE.toNegated())
          });
        }
        async run(e) {
          await e.get(sr).executeCommand(RRs.ID, {
            triggered_by: "keyboard"
          });
        }
      }, qXl.ID = hNi, lyv = qXl, Ht(lyv), zXl = class Khy extends ln {
        constructor() {
          super({
            id: Khy.ID,
            title: MRs.LABEL,
            f1: !1,
            keybinding: {
              weight: 600,
              primary: dt.CtrlCmd | dt.Alt | Xe.KeyJ,
              when: ft.and(FE.toNegated(), ft.equals("isGlass", !1))
            },
            precondition: ft.and(FE.toNegated(), ft.equals("isGlass", !1))
          });
        }
        async run(e) {
          await e.get(sr).executeCommand(MRs.ID, {
            triggered_by: "keyboard"
          });
        }
      }, zXl.ID = fNl, cyv = zXl, Ht(cyv);
    }
  });
function RJt(t) {
  return t.startsWith("origin/") ? t.slice(7) : t;
}