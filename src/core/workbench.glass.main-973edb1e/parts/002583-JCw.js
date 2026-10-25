function JCw(t) {
  const e = as(),
    n = vt(() => e.backgroundComposerDataService.getBcDataInMainWindow(t.bcId)),
    i = vt(() => n()?.peekContentPrUrl),
    {
      showLargeHover: r,
      hideHover: s
    } = tct(),
    [o, a] = Yt(null),
    [l, c] = Yt(null),
    u = Hp(),
    d = ja(u, pQl),
    h = O => u.set(pQl, O);
  let p = !1;
  Zn(() => {
    p = !0;
  });
  const f = O => p || ws(() => O.bcId !== t.bcId || O.prUrl !== i()),
    g = async O => {
      if (!O) return;
      const U = ws(() => t.bcId),
        j = {
          bcId: U,
          prUrl: O
        };
      if (!f(j)) {
        h(!0);
        try {
          const $ = await e.aiService.backgroundComposerClient(),
            H = new fes({
              prUrl: O
            }),
            W = await $.getPullRequestMergeStatus(H);
          if (f(j)) return;
          a(W), e.backgroundComposerDataService.setData("backgroundComposers", z => z.bcId === U, "cachedPrStatus", {
            isDraft: W.isDraft,
            isMerged: W.isMerged,
            isClosed: W.isClosed,
            state: W.state,
            mergeableState: W.mergeableState
          });
        } catch ($) {
          console.error("Error fetching PR merge status:", $), f(j) || a(null);
        } finally {
          f(j) || h(!1);
        }
      }
    },
    _ = async O => {
      if (!O) return;
      const U = ws(() => t.bcId),
        j = {
          bcId: U,
          prUrl: O
        };
      if (!f(j)) try {
        const $ = await e.aiService.backgroundComposerClient(),
          H = new ges({
            prUrl: O
          }),
          W = await $.checkPullRequestMergeability(H);
        if (f(j)) return;
        c(W), e.backgroundComposerDataService.setData("backgroundComposers", z => z.bcId === U, "cachedPrMergeability", {
          canMerge: W.canMerge,
          error: W.error
        });
      } catch ($) {
        console.error("Error checking PR mergeability:", $), f(j) || c(null);
      }
    };
  tu(() => {
    const O = n(),
      U = O?.cachedPrStatus,
      j = O?.cachedPrMergeability;
    U && a({
      isDraft: U.isDraft ?? !1,
      isMerged: U.isMerged ?? !1,
      isClosed: U.isClosed ?? !1,
      state: U.state ?? "",
      mergeableState: U.mergeableState ?? ""
    }), j && c({
      canMerge: j.canMerge ?? !1,
      error: j.error ?? ""
    });
  }), jn(() => {
    const O = i();
    O ? (n()?.cachedPrStatus || (a(null), c(null)), g(O), _(O)) : (a(null), c(null), h(!1));
  });
  let b, y;
  const S = () => {
      b?.dispose(), b = void 0, y = void 0;
    },
    k = O => {
      if (b !== void 0 && y === O) return;
      S();
      const U = e.experimentService.checkFeatureGate("background_composer_list_focus_aware_poll", {
        disableExposureLog: !0
      }) ? KRs * T1v : KRs;
      y = O, b = new pX(async () => {
        await Promise.all([g(O), _(O)]);
      }, {
        focusedIntervalMs: KRs,
        unfocusedIntervalMs: U,
        maxIntervalMs: U,
        focus: e.hostService,
        context: e.window
      }), b.start({
        immediate: !1
      });
    };
  Zn(S), jn(() => {
    const O = o(),
      U = i();
    if (!U || !O) {
      S();
      return;
    }
    O.mergeableState === "unstable" ? k(U) : S();
  });
  const w = vt(() => {
      const O = o();
      if (!O || !O.isMerged && !O.isClosed && !O.isDraft && O.state !== "open") return null;
      if (O.isMerged) return (() => {
        var U = ARt();
        return Wn(() => Lr(U, `${ni.asClassName(yt.gitBranch)} text-purple-400 !text-[12px]`)), U;
      })();
      if (O.isClosed) return (() => {
        var U = ARt();
        return Wn(() => Lr(U, `${ni.asClassName(yt.gitPullRequestClosed)} text-[var(--cursor-text-red-primary)] !text-[12px]`)), U;
      })();
      if (O.isDraft) return (() => {
        var U = ARt();
        return Wn(() => Lr(U, `${ni.asClassName(yt.gitPullRequestDraft)} text-gray-400 !text-[12px]`)), U;
      })();
      if (O.state === "open") {
        if (O.mergeableState === "unstable") return w1v();
        const U = l();
        return O.mergeableState === "clean" && U?.canMerge ? (() => {
          var j = ARt();
          return Wn(() => Lr(j, `${ni.asClassName(yt.check)} text-[var(--vscode-testing-iconPassed)] !text-[12px]`)), j;
        })() : O.mergeableState === "clean" && !U ? null : O.mergeableState === "blocked" ? (() => {
          var j = ARt();
          return Wn(() => Lr(j, `${ni.asClassName(yt.error)} text-[var(--cursor-text-red-primary)] !text-[12px]`)), j;
        })() : (() => {
          var j = ARt();
          return Wn(() => Lr(j, `${ni.asClassName(yt.gitBranch)} text-[var(--vscode-testing-iconPassed)] !text-[12px]`)), j;
        })();
      }
      return null;
    }),
    T = vt(() => {
      const O = o(),
        U = l();
      return d() ? "Checking..." : O ? O.isMerged ? "Merged" : O.isClosed ? "Closed" : O.isDraft ? "Draft" : O.state === "open" ? O.mergeableState === "unstable" ? "Checks running" : O.mergeableState === "blocked" ? "Blocked" : O.mergeableState === "dirty" ? "Conflicts" : O.mergeableState === "clean" && U?.canMerge ? "Ready to merge" : "Open" : "" : "";
    }),
    I = vt(() => {
      const O = o();
      return O ? O.isMerged ? "text-purple-400" : O.isClosed ? "text-[var(--cursor-text-red-primary)]" : O.isDraft ? "text-gray-400" : O.state === "open" ? O.mergeableState === "unstable" ? "text-yellow-400" : O.mergeableState === "blocked" ? "text-[var(--cursor-text-red-primary)]" : O.mergeableState === "dirty" ? "text-orange-400" : (O.mergeableState === "clean", "text-[var(--vscode-testing-iconPassed)]") : "text-[var(--vscode-descriptionForeground)]" : "text-[var(--vscode-descriptionForeground)]";
    }),
    A = vt(() => {
      const O = o(),
        U = l();
      return d() ? "Checking pull request status..." : O ? O.isMerged ? "Pull request has been merged" : O.isClosed ? "Pull request has been closed without merging" : O.isDraft ? "Pull request is in draft state" : O.state === "open" ? O.mergeableState === "unstable" ? "Checks are currently running on this pull request" : O.mergeableState === "blocked" ? "Pull request is blocked by required checks or reviews" : O.mergeableState === "dirty" ? "Pull request has merge conflicts that need to be resolved" : O.mergeableState === "clean" && U?.canMerge ? "Pull request is ready to merge" : "Pull request is open and ready for review" : "Pull request status" : "Pull request status unavailable";
    }),
    P = vt(() => {
      const O = w(),
        U = T();
      return !!O || !t.isCompact && !!U;
    }),
    M = vt(() => {
      const U = n()?.status;
      return (U === Io.FINISHED || U === Io.RUNNING) && i();
    }),
    N = vt(() => M() && P());
  return Ie(Bt, {
    get when() {
      return M();
    },
    get children() {
      var O = C1v();
      return O.addEventListener("mouseleave", () => s()), O.addEventListener("mouseenter", U => r(U, A(), $u.BELOW)), O.style.setProperty("min-width", "12px"), O.style.setProperty("align-self", "center"), je(O, Ie(Bt, {
        get when() {
          return w();
        },
        get children() {
          return w();
        }
      }), null), je(O, Ie(Bt, {
        get when() {
          return !t.isCompact;
        },
        get children() {
          var U = ARt();
          return je(U, T), Wn(() => Lr(U, `${I()} !text-[12px]`)), U;
        }
      }), null), Wn(U => (U = N() ? "visible" : "hidden") != null ? O.style.setProperty("visibility", U) : O.style.removeProperty("visibility")), O;
    }
  });
}
var ARt,
  w1v,
  C1v,
  pQl,
  KRs,
  T1v,
  eTw = L({
    "PullRequestMergeStatusIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Hu(), x0(), Kg(), vs(), na(), Vo(), ZIt(), o_(), ARt = Ct("<span>"), w1v = Ct('<svg class="animate-spin h-3 w-3 text-yellow-400"xmlns=http://www.w3.org/2000/svg fill=none viewBox="0 0 24 24"><circle class=opacity-25 cx=12 cy=12 r=10 stroke=currentColor stroke-width=4></circle><path class=opacity-75 fill=currentColor d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">'), C1v = Ct('<div class="flex items-center gap-1">'), pQl = ys(!1), KRs = 5e3, T1v = 6;
    }
  });
function tTw(t) {
  const e = Hp();
  e.set(YRs, 0), e.set(XRs, !1);
  const n = ja(e, YRs),
    i = d => e.set(YRs, d),
    r = ja(e, XRs),
    s = d => e.set(XRs, d);
  let o;
  tu(() => {
    if (!o) return;
    const d = new ResizeObserver(h => {
      for (const p of h) i(p.contentRect.width);
    });
    d.observe(o), Zn(() => {
      d.disconnect();
    });
  });
  const a = vt(() => t.source === Ll.SLACK),
    l = vt(() => PU0(t.source)),
    c = vt(() => t.status === Io.RUNNING || t.status === Io.CREATING),
    u = vt(() => !!(t.diffStats && (t.diffStats.totalAdded > 0 || t.diffStats.totalRemoved > 0)));
  return (() => {
    var d = E1v(),
      h = o;
    return typeof h == "function" ? td(h, d) : o = d, je(d, Ie(t1v, {
      get title() {
        return t.title;
      },
      get titleVariant() {
        return t.titleVariant;
      },
      get titleRightContent() {
        return t.titleRightContent ?? Ie(QCw, {
          get bcId() {
            return t.bcId;
          },
          get foregroundComposerHandle() {
            return t.foregroundComposerHandle;
          },
          get isAgentRunning() {
            return c();
          },
          get isDiffStatsLoading() {
            return t.isDiffStatsLoading;
          },
          get hasChanges() {
            return u();
          },
          get hasStartedVm() {
            return t.hasStartedVm ?? !1;
          },
          get isArchived() {
            return t.isArchived ?? !1;
          },
          get chatWidth() {
            return n();
          }
        });
      },
      get timestamp() {
        return t.timestamp;
      },
      get branchName() {
        return t.branchName;
      },
      get baseBranch() {
        return t.baseBranch;
      },
      get prUrl() {
        return t.prUrl;
      },
      get diffStats() {
        return t.diffStats;
      },
      isBackgroundMode: !0,
      get modelRightContent() {
        return Kr(() => !!t.modelDetails)() ? Ie(V_s, {
          get modelDetails() {
            return t.modelDetails;
          },
          get baseModelId() {
            return t.baseModelId;
          },
          hideMaxBadge: !0
        }) : void 0;
      },
      get statusIndicator() {
        return Ie(JCw, {
          get bcId() {
            return t.bcId;
          },
          isCompact: !0
        });
      },
      get secondaryInlineRight() {
        return [Ie(Bt, {
          get when() {
            return a();
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return t.branchName;
              },
              get children() {
                return mQl();
              }
            }), Ie(f1v, {})];
          }
        }), Ie(Bt, {
          get when() {
            return l();
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return t.branchName;
              },
              get children() {
                return mQl();
              }
            }), Ie(v1v, {})];
          }
        })];
      },
      onMouseEnter: () => s(!0),
      onMouseLeave: () => s(!1),
      get hideTitleContainer() {
        return t.hideTitleContainer;
      },
      get hideMainRow() {
        return t.hideMainRow;
      },
      get titleFallbackContent() {
        return t.titleFallbackContent;
      },
      get optionsRight() {
        return (() => {
          var p = I1v();
          return je(p, Ie(Z_, {
            get codicon() {
              return yt.ellipsisTwo;
            },
            iconClass: "!text-[14px]",
            get onClick() {
              return t.onOpenContextMenu;
            }
          })), Wn(f => {
            var g = r() ? "1" : "0",
              _ = r() ? "auto" : "none";
            return g !== f.e && ((f.e = g) != null ? p.style.setProperty("opacity", g) : p.style.removeProperty("opacity")), _ !== f.t && ((f.t = _) != null ? p.style.setProperty("pointer-events", _) : p.style.removeProperty("pointer-events")), f;
          }, {
            e: void 0,
            t: void 0
          }), p;
        })();
      },
      get onCopyBranchName() {
        return t.onCopyBranchName;
      },
      get onCopyBaseBranchName() {
        return t.onCopyBaseBranchName;
      },
      get actionRow() {
        return Kr(() => !!t.devBannerText)() ? (() => {
          var p = x1v();
          return p.style.setProperty("font-size", "11px"), p.style.setProperty("opacity", "0.6"), je(p, () => t.devBannerText), p;
        })() : void 0;
      }
    })), d;
  })();
}
var E1v,
  mQl,
  I1v,
  x1v,
  YRs,
  XRs,
  nTw = L({
    "BackgroundComposerInstanceHeader.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), MCs(), Hu(), vs(), p1v(), BF(), o_(), $Cw(), HCw(), ZCw(), Xyv(), BMn(), eTw(), E1v = Ct("<div class=background-composer-instance-header-root>"), mQl = Ct("<span class=bc-instance-header-separator>\u2022"), I1v = Ct("<div>"), x1v = Ct("<span class=bc-instance-header-separator>"), YRs = ys(0), XRs = ys(!1);
    }
  });
function iTw(t) {
  const e = as(),
    n = () => e.contextKeyService.getContextKeyValue(Sm.key) ?? !1,
    i = () => vfn ? !0 : n(),
    r = vt(() => e.backgroundComposerDataService.getBcDataInMainWindow(t.bcId)),
    {
      diffStats: s,
      isLoading: o
    } = OCw({
      bcId: () => t.bcId
    }),
    [a, l] = Yt(!1);
  jn(() => {
    t.bcId, l(!1);
  });
  const c = gTd(() => {
      const g = e.composerDataService.scanAllComposersForBackgroundAgentId(t.bcId);
      if (g) return e.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: t.bcId,
        composerId: g
      });
    }, "not_loaded"),
    u = vt(() => {
      const g = c(),
        _ = r(),
        b = {
          agentName: _?.name?.trim() || "New Cloud Agent",
          branchName: _?.branchName?.trim() || "New Branch",
          baseBranch: _?.baseBranch,
          lastUpdatedAt: new Date(_?.updatedAt ?? _?.createdAt ?? Date.now()),
          source: _?.source
        };
      return g === "not_loaded" ? b : {
        agentName: g.agentName ?? b.agentName,
        branchName: g.branchName ?? b.branchName,
        baseBranch: g.baseBranch ?? b.baseBranch,
        lastUpdatedAt: g.originalRequestStartTime ?? b.lastUpdatedAt,
        source: g.initialSource ?? b.source
      };
    });
  jn(() => {
    const g = r(),
      _ = t.bcId;
    !a() && g && g.status === Io.FINISHED && g.hasStartedVm && !g.isArchived && !g.isKilled && !g.diffStats && !g.isComputingDiffs && (l(!0), e.backgroundComposerService.ensureDiffStatsForBc(_).catch(b => {
      console.warn(`Fetching diffStats failed for bcId=${_}:`, b);
    }));
  });
  const d = () => {
      const g = r()?.branchName;
      g && e.clipboardService.writeText(g);
    },
    h = () => {
      const g = r()?.baseBranch;
      g && e.clipboardService.writeText(g);
    },
    p = vt(() => {
      const g = r();
      if (!g) return [];
      const _ = [],
        b = y => e.analyticsService.trackEvent("feature_usage.ui_action_invoked", {
          feature: "cloud_agent_ide_actions",
          actionId: y
        });
      return _.push({
        id: "open-in-web",
        label: "Open in Web",
        tooltip: "Open in Web",
        run: () => {
          b("open-in-web");
          const S = e.cursorCredsService.getBackendUrl().includes("localhost") ? "http://localhost:4000" : "https://cursor.com";
          e.openerService.open(`${S}/agents/${t.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }), g.hasStartedVm && _.push({
        id: "display-machine",
        label: "Open Virtual Machine",
        tooltip: "Open Virtual Machine",
        run: async () => {
          b("display-machine"), e.backgroundComposerService.openVM(t.bcId);
        },
        class: "",
        enabled: !0
      }), _.push(new Qh()), g.isArchived ? _.push({
        id: "unarchive",
        label: A4o,
        tooltip: A4o,
        run: () => {
          e.backgroundComposerService.unarchiveBackgroundComposer(t.bcId);
        },
        class: "",
        enabled: !0
      }) : _.push({
        id: "archive",
        label: x4o,
        tooltip: x4o,
        run: () => {
          e.backgroundComposerService.archiveBackgroundComposer(t.bcId);
        },
        class: "",
        enabled: !0
      }), _.push({
        id: "rename",
        label: T4o,
        tooltip: T4o,
        run: async () => {
          const y = e.quickInputService.createInputBox();
          y.placeholder = "Enter new name", y.value = u().agentName, y.show();
          const S = async () => {
              try {
                const T = y.value.trim(),
                  I = u().agentName,
                  A = t.bcId;
                if (T && T !== I) {
                  e.backgroundComposerDataService.setData("backgroundComposers", M => M.bcId === A, "name", T);
                  const P = e.composerDataService.scanLoadedComposersForBackgroundAgentId(A);
                  P && e.composerDataService.setAllComposersData("allComposers", M => M.composerId === P, "name", T);
                  try {
                    await (await e.aiService.backgroundComposerClient()).renameBackgroundComposer({
                      bcId: A,
                      newName: T
                    }), await e.composerDataService.saveComposers();
                  } catch (M) {
                    console.error("Failed to rename background composer:", M), e.notificationService.error("Failed to rename Background Agent"), e.backgroundComposerDataService.setData("backgroundComposers", O => O.bcId === A, "name", I);
                    const N = e.composerDataService.scanLoadedComposersForBackgroundAgentId(A);
                    N && e.composerDataService.setAllComposersData("allComposers", O => O.composerId === N, "name", I);
                  }
                }
              } finally {
                y.hide();
              }
            },
            k = y.onDidAccept(S),
            w = y.onDidHide(() => {
              k.dispose(), w.dispose(), y.dispose();
            });
        },
        class: "",
        enabled: !0
      }), _.push(new Qh()), _.push({
        id: "copy-request-id",
        label: E4o,
        tooltip: E4o,
        class: "",
        run: () => {
          e.clipboardService.writeText(t.bcId);
        },
        enabled: !0
      }), g.branchName && _.push({
        id: "copy-branch-name",
        label: I4o,
        tooltip: I4o,
        class: "",
        run: () => {
          e.clipboardService.writeText(g.branchName);
        },
        enabled: !0
      }), g.baseBranch && _.push({
        id: "copy-base-branch-name",
        label: "Copy Base Branch Name",
        tooltip: `Copy ${g.baseBranch}`,
        class: "",
        run: () => {
          e.clipboardService.writeText(g.baseBranch);
        },
        enabled: !0
      }), _.push(new Qh()), g.hasStartedVm && _.push({
        id: "refresh-github-access-token",
        label: C4o,
        tooltip: C4o,
        run: async () => {
          const y = await e.aiService.backgroundComposerClient(),
            S = xi();
          console.log("[background-composer-context] refreshGithubAccessTokenInBackgroundComposer request id: ", S), await y.refreshGithubAccessTokenInBackgroundComposer({
            bcId: t.bcId
          }, {
            headers: bh(S)
          });
        },
        class: "",
        enabled: !0
      }), _.push(new Qh()), i() && _.push(new Qh(), {
        id: "open-prompt-quality",
        label: "Open Prompt Quality",
        tooltip: "Open Prompt Quality",
        run: () => {
          e.openerService.open(`http://go/pqc/${t.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }, {
        id: "open-datadog-logs",
        label: "Open Datadog Logs",
        tooltip: "Open Datadog Logs",
        run: () => {
          e.openerService.open(`http://go/bcidlogs/${t.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }, {
        id: "open-request-logs",
        label: "Open Request Logs",
        tooltip: "Open Request Logs",
        run: () => {
          e.openerService.open(`http://go/reqlogs/${t.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }), _;
    });
  return Ie(tTw, {
    get bcId() {
      return t.bcId;
    },
    get foregroundComposerHandle() {
      return t.foregroundComposerHandle;
    },
    get title() {
      return t.titleOverride ?? u().agentName;
    },
    get titleVariant() {
      return t.titleVariant;
    },
    get branchName() {
      return u().branchName;
    },
    get baseBranch() {
      return u().baseBranch;
    },
    get source() {
      return u().source;
    },
    get timestamp() {
      return u().lastUpdatedAt;
    },
    get status() {
      return r()?.status;
    },
    get hasStartedVm() {
      return r()?.hasStartedVm;
    },
    get isArchived() {
      return r()?.isArchived;
    },
    get diffStats() {
      return s();
    },
    get isDiffStatsLoading() {
      return o();
    },
    get prUrl() {
      return r()?.peekContentPrUrl;
    },
    get modelDetails() {
      return t.bgModelDetails() ?? (r()?.isLoaded ? r()?.modelDetails : void 0);
    },
    get baseModelId() {
      return r()?.selectedModel?.modelId;
    },
    get devBannerText() {
      return t.foregroundComposerHandle?.data.devBannerText;
    },
    onCopyBranchName: d,
    onCopyBaseBranchName: h,
    onOpenContextMenu: g => {
      g.stopPropagation(), g.preventDefault(), g.stopImmediatePropagation(), e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: g.clientX,
          y: g.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => p()
      });
    },
    get hideTitleContainer() {
      return t.hideTitleContainer;
    },
    get hideMainRow() {
      return t.hideMainRow;
    },
    get titleFallbackContent() {
      return t.titleFallbackContent;
    }
  });
}
var rTw = L({
  "BackgroundComposerInstanceHeaderForComposerPane.js"() {
    "use strict";

    E(), ut(), _i(), Hu(), gu(), ba(), ta(), A_(), Xk(), fT(), Vo(), FCw(), nTw();
  }
});
function sTw(t, e) {
  const n = new Set(t),
    i = [];
  for (const r of e) n.has(r) && i.push(r);
  return i;
}
function fQl({
  allValues: t,
  selectedValues: e
}) {
  const n = sTw(e, t),
    i = n.length === 0 || n.length === t.length,
    r = i ? t : n;
  return {
    isAllSelected: i,
    selectedValues: r,
    selectedValueSet: new Set(r)
  };
}
function A1v(t, e) {
  return t.isAllSelected || t.selectedValueSet.has(e);
}
function R1v({
  allValues: t,
  selectedValues: e,
  value: n
}) {
  const i = fQl({
      allValues: t,
      selectedValues: e
    }),
    r = i.selectedValues.filter(s => s !== n);
  return r.length === i.selectedValues.length && r.push(n), r.length === 0 || r.length === t.length ? [...t] : t.filter(s => r.includes(s));
}
function gQl({
  allValues: t,
  currentValues: e,
  nextValues: n
}) {
  const i = new Set(t),
    r = new Set();
  for (const s of e) i.has(s) || r.add(s);
  for (const s of n) r.add(s);
  return r;
}
var vQl = L({
  "filterGroup.js"() {
    "use strict";

    E();
  }
});
function QRs(t) {
  return t.createdFromBackgroundAgent?.bcId ? "cloud" : "local";
}
function _Ql(t) {
  return fQl({
    allValues: bQl,
    selectedValues: t
  });
}
function RRt(t, e) {
  return A1v(t, e);
}
function oTw(t, e) {
  return R1v({
    allValues: bQl,
    selectedValues: t,
    value: e
  });
}
var bQl,
  yQl,
  SQl = L({
    "agentEnvironmentFilter.js"() {
      "use strict";

      E(), vQl(), bQl = ["cloud", "local"], yQl = "agentSidebar.filter.environment";
    }
  });
function P1v(t) {
  return t === Ll.GRIND_WEB;
}
function aTw(t) {
  return t === Ll.AS_SUBAGENT_FROM_LOCAL || t === Ll.AS_SUBAGENT_FROM_CLOUD || t === Ll.AS_SIDE_CHAT_FROM_CLOUD;
}
var M1v = L({
  "backgroundComposerSourceUtils.js"() {
    "use strict";

    E(), Hu();
  }
});
function kQl(t) {
  return t.lastUpdatedAt ?? t.createdAt ?? 0;
}
function LFi(t) {
  return t.updatedAt ?? t.createdAt ?? 0;
}
function D1v(t, e) {
  const n = new Map();
  for (const i of t) {
    if (!i.agentSessionId) continue;
    const r = kQl(i),
      s = n.get(i.agentSessionId);
    (!s || r > s.timestamp) && n.set(i.agentSessionId, {
      winner: "local",
      timestamp: r
    });
  }
  for (const i of e) {
    if (!i.agentSessionId) continue;
    const r = LFi(i),
      s = n.get(i.agentSessionId);
    (!s || r > s.timestamp) && n.set(i.agentSessionId, {
      winner: "cloud",
      timestamp: r
    });
  }
  return n;
}
function lTw(t, e) {
  const n = D1v(e, t),
    i = new Map(),
    r = [];
  for (const o of t) if (o.agentSessionId) {
    const a = i.get(o.agentSessionId) || [];
    a.push(o), i.set(o.agentSessionId, a);
  } else r.push(o);
  const s = [];
  for (const [o, a] of i) if (n.get(o)?.winner !== "local") if (a.length === 1) s.push(a[0]);else {
    const c = a.sort((u, d) => {
      const h = LFi(u);
      return LFi(d) - h;
    });
    s.push(c[0]);
  }
  return [...s, ...r];
}
function wQl(t, e) {
  const n = t.data.backgroundComposers.filter(f => !f.isOwnedByDifferentTeamMember && f.status !== Io.EXPIRED && !P1v(f.source) && !aTw(f.source)),
    i = Date.now() - N1v,
    r = n.filter(f => {
      const g = f.createdAt > i,
        _ = f.status === Io.CREATING || f.status === Io.RUNNING;
      return !(g && _);
    }),
    s = e.getLoadedComposers(),
    o = new Set();
  for (const f of s) {
    const g = e.getComposerDataIfLoaded(f),
      _ = g?.createdFromBackgroundAgent?.bcId;
    _ && g?.createdFromBackgroundAgent?.shouldStreamMessages && o.add(_);
  }
  const a = e.allComposersData.allComposers || [];
  a[g4];
  const l = ws(() => [...a]);
  for (const f of l) {
    const g = f.createdFromBackgroundAgent?.bcId;
    g && f.createdFromBackgroundAgent?.shouldStreamMessages && o.add(g);
  }
  const c = new Map(),
    u = [];
  for (const f of r) if (f.promptGroupId && f.promptGroupId !== "") {
    const g = c.get(f.promptGroupId) || [];
    g.push(f), c.set(f.promptGroupId, g);
  } else o.has(f.bcId) || u.push(f);
  const d = [];
  for (const f of c.values()) if (!f.some(g => o.has(g.bcId))) if (f.length > 1) {
    const g = f.sort((_, b) => _.createdAt - b.createdAt);
    d.push(g[0]);
  } else d.push(f[0]);
  const h = [...d, ...u];
  return lTw(h, l).sort((f, g) => {
    const _ = LFi(f);
    return LFi(g) - _;
  });
}
function cTw(t, e) {
  const n = e.data.backgroundComposers,
    i = D1v(t, n),
    r = new Map(),
    s = [];
  for (const a of t) if (a.agentSessionId) {
    const l = r.get(a.agentSessionId) || [];
    l.push(a), r.set(a.agentSessionId, l);
  } else s.push(a);
  const o = [];
  for (const [a, l] of r) if (i.get(a)?.winner !== "cloud") if (l.length === 1) o.push(l[0]);else {
    const u = l.sort((d, h) => {
      const p = kQl(d);
      return kQl(h) - p;
    });
    o.push(u[0]);
  }
  return [...o, ...s];
}
var N1v,
  L1v = L({
    "backgroundComposerFiltering.js"() {
      "use strict";

      E(), _i(), Hu(), M1v(), N1v = 300;
    }
  });
function uTw(t) {
  return `Search through my recent agent transcripts to find conversations about: ${t}`;
}
var dTw = L({
  "agentLayoutPaneConstants.js"() {
    "use strict";

    E();
  }
});
import { useCallback as NDe, useEffect as O1v, useMemo as POn, useRef as F1v, useState as OFi } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZT, jsxs as MOn, Fragment as B1v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hTw(t, e) {
  const n = new Date(e),
    i = new Date(t);
  n.setHours(0, 0, 0, 0), i.setHours(0, 0, 0, 0);
  const r = Math.floor((n.getTime() - i.getTime()) / (1e3 * 60 * 60 * 24));
  return r <= 0 ? "Today" : r === 1 ? "Yesterday" : r < 7 ? "Previous 7 days" : "Older";
}
function U1v({
  onTogglePinned: t
}) {
  const [e, n] = OFi(!1),
    i = NDe(o => {
      o.preventDefault(), o.stopPropagation();
    }, []),
    r = NDe(() => {
      n(!0);
    }, []),
    s = NDe(() => {
      n(!1);
    }, []);
  return ZT("button", {
    "aria-label": "Unpin",
    className: "compact-agent-history-react-menu-left-pin-button",
    onClick: t,
    onMouseDown: i,
    onMouseEnter: r,
    onMouseLeave: s,
    title: "Unpin",
    type: "button",
    children: ZT("span", {
      className: ni.asClassName(e ? yt.close : yt.pinned)
    })
  });
}