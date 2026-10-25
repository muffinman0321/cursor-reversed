function RMS(e) {
  const t = xr(),
    [n, i] = $t(!1),
    [r, s] = $t(""),
    o = Bk(t.composerStorageService.state),
    a = He(() => {
      const ce = e.composer.subagentInfo;
      if (!ce || e.composer.isSpec) return;
      const ue = t.composerDataService.allComposersData.allComposers.find(de => de.composerId === ce.parentComposerId && de.isSpec === !0);
      return ue ? {
        name: ue.name || SYs
      } : void 0;
    }),
    c = He(() => !!e.composer.createdFromBackgroundAgent?.bcId),
    l = He(() => e.composer.isWorktree),
    u = He(() => o()?.shouldDebugUnreadInSideBar ?? !1),
    h = He(() => t.composerDataService.getHandleIfLoaded(e.composer.composerId)),
    p = He(() => {
      const ce = e.composer.numSubComposers;
      return ce && ce > 0 ? ce + 1 : 1;
    }),
    g = He(() => {
      try {
        if (c()) return [];
        const ce = h();
        return ce ? t.composerCodeBlockService.getAllInlineDiffs(ce) : [];
      } catch {
        return [];
      }
    }),
    f = He(() => e.composer.createdFromBackgroundAgent?.bcId),
    v = He(() => {
      const ce = f();
      if (ce) return t.backgroundComposerDataService.data.backgroundComposers.find(le => le.bcId === ce);
    }),
    b = He(() => f() ? v()?.name?.trim() ?? sNe : e.composer.name || "New Agent"),
    y = He(() => {
      if (e.filesChanged !== void 0) return e.filesChanged;
      if (c()) {
        const ce = v();
        return ce?.diffStats ? ce.diffStats.totalFiles ?? 0 : ce?.cachedFileCount !== void 0 ? ce.cachedFileCount : 0;
      }
      return e.composer.filesChangedCount ?? 0;
    }),
    w = He(() => {
      if (c()) {
        const le = v()?.diffStats;
        return {
          added: le?.totalAdded ?? 0,
          removed: le?.totalRemoved ?? 0
        };
      }
      const ce = g();
      return yr(() => {
        let le = 0,
          ue = 0;
        for (const de of ce) for (const pe of de.changes ?? []) le += pe.addedRange.endLineNumberExclusive - pe.addedRange.startLineNumber, ue += pe.removedLinesOriginalRange.endLineNumberExclusive - pe.removedLinesOriginalRange.startLineNumber;
        if (le === 0 && ue === 0) {
          try {
            const de = t.composerDataService.getComposerDataIfLoaded(e.composer.composerId);
            de && (le = de.totalLinesAdded ?? 0, ue = de.totalLinesRemoved ?? 0);
          } catch {}
          le === 0 && ue === 0 && (le = e.composer.totalLinesAdded ?? 0, ue = e.composer.totalLinesRemoved ?? 0);
        }
        return {
          added: le,
          removed: ue
        };
      });
    }),
    E = He(() => {
      if (e.isCompact) return !1;
      const ce = w();
      return ce.added > 0 || ce.removed > 0;
    }),
    x = He(() => {
      if (c()) return y() === 0;
      const ce = g(),
        le = h();
      if (!le) return !0;
      const ue = le.data.composerId;
      return ce.filter(pe => pe.composerMetadata?.composerId === ue && pe.changes && pe.changes.length > 0).length === 0;
    }),
    A = He(() => {
      try {
        const ce = h();
        return ce ? t.composerDataService.getIsBlockingUserDecision(ce) : !1;
      } catch {
        return !1;
      }
    }),
    M = He(() => {
      const ce = !!e.composer.hasUnreadMessages,
        le = u(),
        ue = A();
      return ce || le ? !0 : ue;
    }),
    D = SA.getInstance(),
    L = new We(),
    O = ce => {
      L.clear(), L.add(new BW(ce, {
        onDragStart: le => {
          D.setData([new ame(e.composer.composerId)], ame.prototype), le.dataTransfer && (le.dataTransfer.effectAllowed = "copyMove", zft(le, ce, b()));
        },
        onDragEnd: () => {
          D.clearData(ame.prototype);
        }
      }));
    };
  Rn(() => {
    L.dispose();
  });
  const [F, H] = $t(!1);
  sn(() => {
    const ce = e.composer.createdAt;
    if (!ce) {
      H(!1);
      return;
    }
    const ue = (Date.now() - ce) / 1e3;
    if (ue < 3) {
      H(!0);
      const de = setTimeout(() => {
        H(!1);
      }, (3 - ue) * 1e3);
      Rn(() => clearTimeout(de));
    } else H(!1);
  });
  const B = () => {
      const ce = e.composer.composerId,
        le = e.nextComposer?.composerId,
        ue = e.isSelected,
        de = Date.now(),
        pe = t.composerDataService.getComposerDataIfLoaded(ce);
      t.composerService.cancelChat(ce);
      const fe = pe?.subComposerIds || [];
      for (const Ce of fe) try {
        t.composerService.cancelChat(Ce);
      } catch (ye) {
        console.info(`[composer] Error stopping subcomposer ${Ce} before archiving (continuing):`, ye);
      }
      Nha(t.storageService, e.composer);
      const me = () => {
        t.composerService.closeComposer(ce, {
          skipOpenComposer: !1
        });
      };
      t.composerDataService.setAllComposersData("allComposers", Ce => Ce.composerId === ce, {
        isArchived: !0,
        lastUpdatedAt: de
      }), ue && (le ? t.agentLayoutService.openComposer({
        type: "local",
        id: le
      }).finally(me) : t.agentLayoutService.createNewComposer().finally(me));
    },
    G = () => {
      const ce = e.composer.composerId,
        le = Date.now();
      t.composerDataService.setAllComposersData("allComposers", ue => ue.composerId === ce, {
        isArchived: !1,
        lastUpdatedAt: le
      });
    };
  sn(() => {
    n() || s(b());
  });
  const j = async () => {
      const ce = r().trim(),
        le = e.composer.name;
      if (ce && ce !== le) try {
        await t.composerService.renameComposer(e.composer.composerId, ce);
      } catch (ue) {
        console.error("Failed to rename composer:", ue), t.notificationService.error("Failed to rename composer");
      }
      i(!1);
    },
    q = () => {
      i(!1);
    },
    z = He(() => o().shouldShowBackgroundComposerStatus ?? !1),
    Y = He(() => {
      const ce = v();
      if (!ce) return "";
      switch (ce.status) {
        case yo.CREATING:
          return "CREATING";
        case yo.RUNNING:
          return "RUNNING";
        case yo.ERROR:
          return "ERROR";
        case yo.FINISHED:
          return "FINISHED";
        default:
          return "";
      }
    }),
    Z = He(() => {
      const ce = v();
      if (!ce) return "var(--vscode-descriptionForeground)";
      switch (ce.status) {
        case yo.CREATING:
          return "var(--vscode-charts-yellow)";
        case yo.RUNNING:
          return "var(--vscode-charts-green)";
        case yo.ERROR:
          return "var(--vscode-charts-red)";
        case yo.FINISHED:
          return "var(--vscode-descriptionForeground)";
        default:
          return "var(--vscode-descriptionForeground)";
      }
    }),
    X = He(() => {
      const ce = a();
      return ce ? `Project: ${ce.name}` : void 0;
    }),
    K = He(() => e.showAsPlan ? "Plan attached" : void 0),
    Q = He(() => {
      try {
        const ce = v()?.status;
        if (ce === yo.RUNNING || ce === yo.CREATING) return !0;
        if (ce) return !1;
        const le = t.composerDataService.getComposerDataIfLoaded(e.composer.composerId);
        if (le?.status === "generating") return !0;
        const ue = le?.subComposerIds || [];
        for (const de of ue) try {
          if (t.composerDataService.getComposerDataIfLoaded(de)?.status === "generating") return !0;
        } catch {}
        return !1;
      } catch {
        return !1;
      }
    }),
    te = He(() => {
      const ce = p();
      if (!(ce <= 1)) try {
        const le = t.composerDataService.getComposerDataIfLoaded(e.composer.composerId),
          ue = le?.subComposerIds || [];
        let de = 0;
        (le?.status === "completed" || le?.status === "aborted") && de++;
        for (const pe of ue) try {
          const fe = t.composerDataService.getComposerDataIfLoaded(pe);
          (fe?.status === "completed" || fe?.status === "aborted") && de++;
        } catch {
          de++;
        }
        return de;
      } catch {
        return ce;
      }
    }),
    ee = tCS({
      composerHandle: () => h(),
      isGenerating: Q
    }),
    ne = gMS({
      backgroundComposerData: v,
      bcId: f
    }),
    oe = He(() => {
      try {
        const ce = h();
        if (!ce) return;
        const ue = ce.data.fullConversationHeadersOnly.length;
        return yr(() => {
          const de = t.composerDataService.getLastHumanBubble(ce);
          if (!de?.createdAt) return;
          const pe = new Date(de.createdAt).getTime();
          return isNaN(pe) ? void 0 : pe;
        });
      } catch (ce) {
        console.error("Failed to get last user prompt timestamp:", ce);
        return;
      }
    });
  return _e(AMS, {
    get id() {
      return `agent-fc-${e.composer.composerId}`;
    },
    get name() {
      return b();
    },
    get subtitle() {
      return e.showAsPlan && e.composer.authoredPlan ? e.composer.authoredPlan.overview : e.composer.subtitle;
    },
    get isSelected() {
      return e.isSelected;
    },
    get isHighlighted() {
      return e.isHighlighted;
    },
    get isInNavigationMode() {
      return e.isInNavigationMode;
    },
    get isCompact() {
      return e.isCompact;
    },
    get isBranchView() {
      return e.isBranchView;
    },
    get isExpanded() {
      return e.isExpanded;
    },
    get isArchived() {
      return e.composer.isArchived;
    },
    get isUnread() {
      return M();
    },
    get isNewlyCreated() {
      return F();
    },
    get isDraft() {
      return e.isDraft;
    },
    get isInBackgroundSection() {
      return e.isInBackgroundSection;
    },
    get visualizeLoaded() {
      return e.visualizeLoaded;
    },
    get isLoaded() {
      return e.isLoaded;
    },
    get showCloudIcon() {
      return c();
    },
    get showWorktreeIcon() {
      return l();
    },
    get showPlanIcon() {
      return K();
    },
    get showSubcomposerIcon() {
      return X();
    },
    get modelCount() {
      return p();
    },
    get showDiffStats() {
      return E();
    },
    get addedLines() {
      return w().added;
    },
    get removedLines() {
      return w().removed;
    },
    get diffVariant() {
      return x() ? "accepted" : void 0;
    },
    get showStatusBadge() {
      return z();
    },
    get statusBadgeText() {
      return Y();
    },
    get statusBadgeColor() {
      return Z();
    },
    get timestamp() {
      return e.composer.createdAt;
    },
    get lastUserPromptTimestamp() {
      return oe();
    },
    get finishedAt() {
      return v()?.updatedAt ?? e.composer.lastUpdatedAt;
    },
    get isGenerating() {
      return Q();
    },
    get filesChangedCount() {
      return y();
    },
    get currentAction() {
      return ee();
    },
    get modelsCompleted() {
      return te();
    },
    get modelsTotal() {
      return p();
    },
    get isRenaming() {
      return n();
    },
    get renameValue() {
      return r();
    },
    onRenameValueChange: s,
    onStartRename: () => {
      s(b()), i(!0);
    },
    onFinishRename: j,
    onCancelRename: q,
    get onClick() {
      return e.onClick;
    },
    get onContextMenu() {
      return e.onContextMenu;
    },
    get onAuxClick() {
      return e.onAuxClick;
    },
    get onMouseEnter() {
      return e.onMouseEnter;
    },
    get onMouseLeave() {
      return e.onMouseLeave;
    },
    onMoreActions: ce => {
      const le = Ttn(t, e.composer);
      t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ce.clientX,
          y: ce.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => le,
        domForShadowRoot: _C().body
      });
    },
    onArchive: B,
    onRestore: G,
    onDelete: () => FCr(t, e.composer),
    dragRef: O,
    get emptyState() {
      return ne();
    },
    get searchNameMatches() {
      return e.searchNameMatches;
    },
    get searchSubtitleMatches() {
      return e.searchSubtitleMatches;
    }
  });
}
v0(), I(), Ve(), Ve(), Ve(), ti();
var MMS = Et("<p class=empty-state-description>"),
  DMS = Et("<div class=empty-state-wrapper><div class=empty-state-container><div class=empty-state-content><p class=empty-state-title>");
function PMS(e) {
  return (() => {
    var t = DMS(),
      n = t.firstChild,
      i = n.firstChild,
      r = i.firstChild;
    return Fe(r, () => e.title), Fe(i, _e(Dt, {
      get when() {
        return e.description !== void 0;
      },
      get children() {
        var s = MMS();
        return Fe(s, () => e.description), s;
      }
    }), null), Fe(n, _e(Dt, {
      get when() {
        return e.actionElement;
      },
      get children() {
        return e.actionElement;
      }
    }), null), Fe(n, _e(Dt, {
      get when() {
        return !e.actionElement && e.actionTitle;
      },
      get children() {
        return _e(S0, {
          get title() {
            return e.actionTitle;
          },
          type: "tertiary",
          size: "small",
          onClick: () => e.action?.()
        });
      }
    }), null), t;
  })();
}
ho(), Jw(), b_(), SH(), Tg(), CC();
var LMS = Et("<div class=composer-plan-expanded><div class=composer-create-plan-markdown></div><div class=composer-plan-collapse-button-container>"),
  NMS = Et("<div class=composer-plan-agents-list>"),
  OMS = Et("<div class=composer-plan-content><div class=composer-plan-markdown-container>"),
  FMS = Et("<div class=composer-plan-container>"),
  BMS = Et("<div class=composer-plan-placeholder><div class=composer-plan-placeholder-content><i></i><p class=composer-plan-placeholder-text>No project details yet."),
  UMS = Et("<div class=composer-create-plan-markdown>"),
  $MS = Et("<div class=composer-plan-expand-button-container>"),
  HMS = Et("<div class=composer-plan-collapsed>"),
  WMS = Et("<div class=composer-plan-empty-state>"),
  GMS = Et("<div><h3 class=title></h3><div>"),
  Ipm = VI(fIe),
  xpm = () => new Set(["Archived"]),
  BCr = To(xpm()),
  Oha = To(!1),
  Apm = To(!1);
function jMS(e) {
  const t = xr(),
    {
      currentComposer: n
    } = $Ie(() => e.composerDataHandle()),
    i = Ug();
  i.set(BCr, xpm());
  const r = $a(i, BCr),
    s = A => i.set(BCr, A(i.get(BCr))),
    o = A => {
      s(M => {
        const D = new Set(M);
        return D.has(A) ? D.delete(A) : D.add(A), D;
      });
    },
    a = o8n();
  let c;
  Rn(() => {
    a.dispose();
  });
  const l = async () => {
      const A = await t.composerService.createComposer({
        unifiedMode: "agent",
        autoSubmit: !1
      });
      A?.composerId && (await t.composerService.openComposer(A.composerId));
    },
    u = He(() => (n().subComposerIds || []).map(M => {
      const D = t.composerDataService.allComposersData.allComposers.find(H => H.composerId === M);
      if (!D) return null;
      const L = D.name || _Ys,
        O = L === "Subagent" || L === _Ys,
        F = xJd(D, t.composerDataService);
      return O && !F ? null : {
        composer: D,
        timestamp: D.lastUpdatedAt ?? D.createdAt ?? 0
      };
    }).filter(M => M !== null)),
    h = Bk(t.inlineDiffService.inlineDiffs),
    p = He(() => $Yv(t.composerDataService)),
    g = He(() => {
      const A = u(),
        M = new Map(),
        D = [],
        L = [],
        O = [],
        F = h(),
        H = p();
      A.forEach(({
        composer: q,
        timestamp: z
      }) => {
        const Y = {
          composerId: q.composerId,
          timestamp: z
        };
        if (q.isArchived) {
          O.push(Y);
          return;
        }
        if (UYv(q, t.composerDataService, F, H)) {
          D.push(Y);
          return;
        }
        if (xJd(q, t.composerDataService)) {
          L.push(Y);
          return;
        }
        const Z = BYv(z);
        M.has(Z) || M.set(Z, []), M.get(Z).push(Y);
      });
      const B = (q, z) => z.timestamp - q.timestamp,
        G = [],
        j = ["Today", "Yesterday", "This week", "Older"];
      if (D.length > 0) {
        const q = "Awaiting Review";
        G.push({
          type: "header",
          category: q
        }), r().has(q) || D.sort(B).forEach(z => {
          G.push({
            type: "item",
            composerId: z.composerId
          });
        });
      }
      if (L.length > 0) {
        const q = "In progress";
        G.push({
          type: "header",
          category: q
        }), r().has(q) || L.sort(B).forEach(z => {
          G.push({
            type: "item",
            composerId: z.composerId
          });
        });
      }
      return j.forEach(q => {
        const z = M.get(q);
        z && z.length > 0 && (G.push({
          type: "header",
          category: q
        }), r().has(q) || z.sort(B).forEach(Y => {
          G.push({
            type: "item",
            composerId: Y.composerId
          });
        }));
      }), O.length > 0 && (G.push({
        type: "header",
        category: "Archived"
      }), r().has("Archived") || O.sort(B).forEach(q => {
        G.push({
          type: "item",
          composerId: q.composerId
        });
      })), G;
    }),
    f = He(() => u().length > 0),
    v = He(() => {
      const A = new Map();
      for (const M of t.composerDataService.allComposersData.allComposers) A.has(M.composerId) || A.set(M.composerId, M);
      return A;
    }),
    b = $a(i, Oha),
    y = A => i.set(Oha, A(i.get(Oha))),
    w = $a(i, Apm),
    E = A => i.set(Apm, A),
    x = () => {
      y(A => !A);
    };
  return TNp(a, () => c, () => {
    const A = t.composerDataService.selectedComposerId;
    return A && (n().subComposerIds || []).includes(A) ? `agent-fc-${A}` : "";
  }, () => [t.composerDataService.selectedComposerId, u().length], {
    paddingToEdge: 32,
    shouldRunInNextTick: !0
  }), (() => {
    var A = FMS();
    return ou(M => c = M, A), Fe(A, _e(V8, {
      scrollingDirection: "vertical",
      style: {
        height: "100%"
      },
      scrollable: a,
      get children() {
        var M = OMS(),
          D = M.firstChild;
        return Fe(D, _e(Dt, {
          get when() {
            return e.plan().content.trim();
          },
          get fallback() {
            return _e(Dt, {
              get when() {
                return f();
              },
              get children() {
                var L = BMS(),
                  O = L.firstChild,
                  F = O.firstChild;
                return Dn(() => Ki(F, Ft.asClassName(Oe.fileSymlinkFile))), L;
              }
            });
          },
          get children() {
            return _e(Dt, {
              get when() {
                return b();
              },
              get fallback() {
                return (() => {
                  var L = HMS();
                  return Fe(L, _e(WKp, {
                    maxHeight: 400,
                    fadePercent: 15,
                    onOverflowChange: E,
                    get children() {
                      var O = UMS();
                      return Fe(O, _e(Ipm, {
                        get rawText() {
                          return e.plan().content;
                        },
                        finished: !0
                      })), O;
                    }
                  }), null), Fe(L, _e(Dt, {
                    get when() {
                      return w();
                    },
                    get children() {
                      var O = $MS();
                      return Fe(O, _e(Od, {
                        variant: "text",
                        onClick: x,
                        children: "Show More"
                      })), O;
                    }
                  }), null), L;
                })();
              },
              get children() {
                var L = LMS(),
                  O = L.firstChild,
                  F = O.nextSibling;
                return Fe(O, _e(Ipm, {
                  get rawText() {
                    return e.plan().content;
                  },
                  finished: !0
                })), Fe(F, _e(Od, {
                  variant: "text",
                  onClick: x,
                  children: "Show Less"
                })), L;
              }
            });
          }
        })), Fe(M, _e(Dt, {
          get when() {
            return f();
          },
          get fallback() {
            return (() => {
              var L = WMS();
              return Fe(L, _e(PMS, {
                title: "No agents yet",
                description: "Create an agent to start working on tasks",
                actionTitle: "New Agent",
                action: l
              })), L;
            })();
          },
          get children() {
            var L = NMS();
            return Fe(L, _e(Nm, {
              get each() {
                return g();
              },
              children: (O, F) => {
                const H = () => O.type === "item" ? O.composerId : "",
                  B = () => {
                    const j = H();
                    if (j) return v().get(j);
                  },
                  G = () => t.composerDataService.selectedComposerId === H();
                return _e(Dt, {
                  get when() {
                    return O.type === "header";
                  },
                  get fallback() {
                    return _e(Dt, {
                      get when() {
                        return B();
                      },
                      get children() {
                        return _e(RMS, {
                          get composer() {
                            return B();
                          },
                          get isSelected() {
                            return G();
                          },
                          isHighlighted: !1,
                          nextComposer: void 0,
                          onClick: j => {
                            j.preventDefault(), j.stopPropagation(), t.composerService.openComposer(H());
                          },
                          onContextMenu: j => {
                            j.preventDefault(), j.stopPropagation();
                            const q = B();
                            if (!q) return;
                            const z = Ttn(t, q);
                            t.contextMenuService.showContextMenu({
                              getAnchor: () => ({
                                x: j.clientX,
                                y: j.clientY + 4,
                                width: 0,
                                height: 0
                              }),
                              getActions: () => z,
                              domForShadowRoot: _C().body
                            });
                          },
                          onClose: j => {
                            j.preventDefault(), j.stopPropagation();
                            const q = B();
                            q && FCr(t, q);
                          }
                        });
                      }
                    });
                  },
                  get children() {
                    var j = GMS(),
                      q = j.firstChild,
                      z = q.nextSibling;
                    return j.addEventListener("click", () => {
                      const Y = O.category;
                      o(Y);
                    }), q.style.setProperty("text-transform", "uppercase"), q.style.setProperty("margin", "0"), q.style.setProperty("white-space", "nowrap"), q.style.setProperty("text-overflow", "ellipsis"), q.style.setProperty("overflow", "hidden"), q.style.setProperty("font-size", "11px"), q.style.setProperty("min-width", "3ch"), Fe(q, () => O.category), z.style.setProperty("margin", "0 2px"), Dn(Y => {
                      var Z = `date-group-header pl-[6px] pane-header cursor-pointer flex items-center h-[22px] text-[11px] -mb-[4px] text-[var(--vscode-sideBarSectionHeader-foreground)] font-bold overflow-hidden box-border ${F() > 0 && g()[F() - 1]?.type !== "header" ? "mt-[16px]" : ""}`,
                        X = `twisties-container-in-view-pane-header twisty-container  !text-[12px] ${r().has(O.category) ? Ft.asClassName(Oe.chevronRight) : Ft.asClassName(Oe.chevronDown)}`;
                      return Z !== Y.e && Ki(j, Y.e = Z), X !== Y.t && Ki(z, Y.t = X), Y;
                    }, {
                      e: void 0,
                      t: void 0
                    }), j;
                  }
                });
              }
            })), L;
          }
        }), null), M;
      }
    })), A;
  })();
}
I(), Ve(), Ve(), Ve(), ti(), Rb(), gn(), Si(), I(), ro(), Si(), xo(), Hr(), ut(), Uu(), ni(), dn(), sf(), wi(), Xn(), sd(), Vn(), di(), Id(), ea(), Gc(), $i(), jr(), Ks(), ep(), Ty(), T8(), rl(), EC(), WI(), p$e(), DN(), JG();
var VMS = 350,
  Rpm = 0,
  Mpm = "workbench.agentLayoutControl.visibilityState";
function qMS(e) {
  if (e) try {
    const t = JSON.parse(e);
    return typeof t.auxBarVisible != "boolean" || typeof t.unifiedSidebarVisible != "boolean" ? void 0 : {
      auxBarVisible: t.auxBarVisible,
      unifiedSidebarVisible: t.unifiedSidebarVisible
    };
  } catch {
    return;
  }
}
var Dpm = class _eg extends vt {
  constructor() {
    super({
      id: _eg.ID,
      title: {
        value: "Swap Agent Sidebar Location",
        original: "Swap Agent Sidebar Location"
      },
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyE,
        weight: 600,
        when: he.and(he.notEquals(Ry.key, "empty"), he.equals("isGlass", !1))
      },
      precondition: he.and(he.notEquals(Ry.key, "empty"), he.equals("isGlass", !1))
    });
  }
  async run(t) {
    const n = t.get(_n),
      i = t.get(ei),
      r = t.get(LN),
      s = t.get(Vc);
    if (t.get(nr).isGlass || i.getWorkbenchState() === 1) return;
    const c = Date.now();
    if (c - Rpm < VMS) return;
    Rpm = c;
    const l = Rh(n, "unifiedAppLayout");
    try {
      if (l.get() !== N3.Agent) {
        const g = s.getSize("workbench.parts.panel").height;
        r.markTogglingStart(!0), l.set(N3.Agent, void 0), await r.enableUnificationMode({
          panelHeight: g
        });
      }
      const h = (n.get($v.SIDEBAR_LOCATION, 1) ?? n.get($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1) ?? "left") !== "left",
        p = h ? "left" : "right";
      await r.setUnifiedSidebarLocation(p), s.setPartHidden(!h, "workbench.parts.unifiedsidebar"), s.setPartHidden(h, "workbench.parts.sidebar"), s.setPartHidden(!1, "workbench.parts.auxiliarybar"), s.setPartHidden(!1, "workbench.parts.editor", rn), s.setPartHidden(!0, "workbench.parts.panel"), n.store("workbench.unifiedSidebar.hidden", h ? "false" : "true", 1, 1);
    } finally {
      l.dispose();
    }
  }
};
Dpm.ID = XRy;
var zMS = Dpm;
Ye(zMS);
var Ppm = class beg extends vt {
  constructor() {
    super({
      id: beg.ID,
      title: {
        value: "[Dev] Agent Layout: Toggle Debug Tabs",
        original: "[Dev] Agent Layout: Toggle Debug Tabs"
      },
      category: Kn.Developer,
      f1: !0,
      precondition: wg
    });
  }
  async run(t) {
    const n = t.get(LN),
      i = n.showDebugTabs.get();
    n.showDebugTabs.set(!i, void 0);
  }
};
Ppm.ID = "cursor.dev.toggleDebugTabs";
var KMS = Ppm;
Ye(KMS);
var Lpm = class yeg extends vt {
  constructor() {
    super({
      id: yeg.ID,
      title: {
        value: "Open Agent Changes",
        original: "Open Agent Changes"
      },
      icon: Oe.diff,
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyR,
        weight: 500,
        when: b0t
      }
    });
  }
  async run(t, n) {
    const i = t.get(uye),
      r = t.get(Qs),
      s = t.get(Yo),
      o = n?.composerId ?? r.selectedComposerId;
    if (!o) return;
    const c = r.getComposerDataIfLoaded(o)?.createdFromBackgroundAgent?.bcId,
      l = c !== void 0;
    s.trackEvent("review_changes.opened", {
      entrypoint: "action",
      composer_id: o ?? void 0
    }), await i.openOrUpdateReviewChangesEditor(o, l ? {
      fromBackgroundAgent: {
        bcId: c
      }
    } : void 0);
  }
};
Lpm.ID = "cursor.openAgentChangesEditor";
var YMS = Lpm;
Ye(YMS);
var Npm = class Seg extends vt {
  constructor() {
    super({
      id: Seg.ID,
      title: {
        value: "Close Agent Changes",
        original: "Close Agent Changes"
      }
    });
  }
  async run(t) {
    const n = t.get(hn),
      i = t.get(ys),
      r = t.get(Gn);
    for (const s of i.groups) for (const o of s.editors) if (o instanceof z4) {
      if (o.options?.gitMode || o.options?.fromBugbot) {
        o.options?.fromBugbot && vj(r, "CloseReviewChangesAction.skipFromBugbot", {
          composerId: o.composerId,
          name: o.getName(),
          groupId: s.id
        });
        continue;
      }
      vj(r, "CloseReviewChangesAction.close", {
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
};
Npm.ID = "cursor.closeAgentChangesEditor";
var Opm = Npm;
Ye(Opm);
var Fpm = "cursor.openBranchMenu",
  Bpm = class keg extends vt {
    constructor() {
      super({
        id: keg.ID,
        title: {
          value: "Open Branch Menu",
          original: "Open Branch Menu"
        },
        f1: !0,
        keybinding: {
          primary: Me.CtrlCmd | ve.Quote,
          weight: 600,
          when: he.has("composerFocused")
        }
      });
    }
    async run(t) {
      const n = t.get(Qs),
        i = t.get(Hh),
        r = t.get(Qy),
        s = n.selectedComposerId;
      !s || !n.getComposerDataIfLoaded(s) || !i.isComposerConversationEmpty(s) || r.fireDidRequestOpenBranchMenu({
        composerId: s
      });
    }
  };
Bpm.ID = Fpm;
var XMS = Bpm;
Ye(XMS);
var Fha = class k8a extends vt {
  constructor() {
    super({
      id: k8a.ID,
      title: k8a.LABEL,
      toggled: {
        condition: kBn,
        title: k(4777, null)
      },
      category: Kn.View,
      f1: !1,
      precondition: _T.toNegated(),
      metadata: {
        description: k(4778, null)
      }
    });
  }
  async run(t, n) {
    const i = t.get(Vc),
      r = t.get(_n),
      s = t.get(Tn),
      o = t.get(Yo),
      a = t.get(nr),
      c = t.get(Wn);
    if (a.isGlass) {
      await c.executeCommand("glass.togglePanel");
      return;
    }
    if (s.getContextKeyValue(_T.key) === !0) return;
    const h = i.isVisible("workbench.parts.unifiedsidebar");
    let p;
    h ? (i.setPartHidden(!0, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "true", 1, 1), p = !1) : (i.setPartHidden(!1, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "false", 1, 1), p = !0);
    const g = n?.triggered_by ?? "command_palette";
    o.trackEvent("unified_sidebar.toggle", {
      is_visible: p,
      triggered_by: g
    });
  }
};
Fha.ID = yOe, Fha.LABEL = De(4781, "Toggle Agents Side Bar");
var Bha = Fha;
Ye(Bha);
var Uha = class w8a extends vt {
  constructor() {
    super({
      id: w8a.ID,
      title: w8a.LABEL,
      toggled: {
        condition: wBn,
        title: k(4779, null)
      },
      category: Kn.View,
      f1: !1,
      precondition: _T.toNegated(),
      metadata: {
        description: k(4780, null)
      }
    });
  }
  async run(t, n) {
    const i = t.get(Vc),
      r = t.get(_n),
      s = t.get(Tn),
      o = t.get(Yo),
      a = t.get(nr),
      c = t.get(Wn),
      l = t.get(zr),
      u = t.get(Hh),
      h = t.get(Fne),
      p = t.get(Qs),
      g = t.get(v_);
    if (a.isGlass) {
      await c.executeCommand("glass.togglePanel");
      return;
    }
    if (s.getContextKeyValue(_T.key) === !0) return;
    const v = aI(r, l),
      b = i.isVisible("workbench.parts.auxiliarybar"),
      y = i.isVisible("workbench.parts.unifiedsidebar"),
      w = b || y;
    let E;
    if (w) r.store(Mpm, JSON.stringify({
      auxBarVisible: b,
      unifiedSidebarVisible: y
    }), 1, 1), v && b ? await h.hideChatEditorGroup() : i.setPartHidden(!0, "workbench.parts.auxiliarybar"), i.setPartHidden(!0, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", "true", 1, 1), E = !1;else {
      const A = qMS(r.get(Mpm, 1)),
        M = r.get("workbench.unifiedSidebar.hidden", 1) !== "true";
      let D = A?.auxBarVisible ?? !0,
        L = A?.unifiedSidebarVisible ?? M;
      !D && !L && (D = !0), D && (v ? await h.ensureChatVisibleOrCreate() : p.selectedComposerIds.filter(F => g.getComposerLocation(F) === "pane").length === 0 && (await u.createComposer({
        view: "pane",
        unifiedMode: "agent",
        openInNewTab: !0,
        skipClose: !0
      }))), (!v || !D) && i.setPartHidden(!D, "workbench.parts.auxiliarybar"), i.setPartHidden(!L, "workbench.parts.unifiedsidebar"), r.store("workbench.unifiedSidebar.hidden", L ? "false" : "true", 1, 1), E = D || L;
    }
    const x = n?.triggered_by ?? "command_palette";
    o.trackEvent("unified_sidebar.toggle", {
      is_visible: E,
      triggered_by: x
    });
  }
};
Uha.ID = Dna, Uha.LABEL = De(4782, "Toggle Agents");
var $ha = Uha;
Ye($ha);
var Upm = class weg extends vt {
  constructor() {
    super({
      id: weg.ID,
      title: Bha.LABEL,
      f1: !1,
      keybinding: {
        weight: 600,
        primary: Me.CtrlCmd | Me.Alt | ve.KeyU,
        when: he.and(_T.toNegated())
      },
      precondition: he.and(_T.toNegated())
    });
  }
  async run(t) {
    await t.get(Wn).executeCommand(Bha.ID, {
      triggered_by: "keyboard"
    });
  }
};
Upm.ID = fyr;
var ZMS = Upm;
Ye(ZMS);
var $pm = class Ceg extends vt {
  constructor() {
    super({
      id: Ceg.ID,
      title: $ha.LABEL,
      f1: !1,
      keybinding: {
        weight: 600,
        primary: Me.CtrlCmd | Me.Alt | ve.KeyJ,
        when: he.and(_T.toNegated(), he.equals("isGlass", !1))
      },
      precondition: he.and(_T.toNegated(), he.equals("isGlass", !1))
    });
  }
  async run(t) {
    await t.get(Wn).executeCommand($ha.ID, {
      triggered_by: "keyboard"
    });
  }
};
$pm.ID = ejp;
var QMS = $pm;
Ye(QMS), ho(), Jw(), wae(), kB(), Sae(), qjt(), I(), ii();
var JMS = "Cursor: Apply local changes for cloud agent";
function zAt(e) {
  return e.startsWith("origin/") ? e.slice(7) : e;
}
function Hpm(e, t) {
  const i = `${t?.remoteName ?? "origin"}/`,
    r = e?.filter(o => !o.startsWith(i)) ?? [],
    s = e?.filter(o => o.startsWith(i)).map(o => o.slice(i.length)) ?? [];
  return {
    localBranchNames: r,
    remoteBranchNames: s
  };
}
async function eDS(e, t) {
  try {
    return (await e.executeGitCommand(t.cwd, ["ls-remote", "--heads", t.remoteName, t.branchName], {
      caller: "cloud_agent_remote_branch_existence_check"
    })).trim() === "" ? "missing" : "exists";
  } catch {
    return "unknown";
  }
}
async function Wpm(e, t) {
  const n = await e.getAllBranchNames({
      sortBy: "committerdate",
      includeRemotes: !0
    }),
    i = t.remoteName ?? "origin",
    r = zAt(t.branchName),
    s = r.startsWith(`${i}/`) ? r.slice(i.length + 1) : r,
    {
      remoteBranchNames: o
    } = Hpm(n, {
      remoteName: i
    });
  if (!o.includes(s)) return !0;
  const c = await eDS(e, {
    cwd: t.cwd,
    remoteName: i,
    branchName: s
  });
  switch (c) {
    case "missing":
      return !0;
    case "exists":
      return !1;
    case "unknown":
      return !1;
    default:
      return c;
  }
}