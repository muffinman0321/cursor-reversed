function bPS(e) {
  const t = Ug();
  t.set(rpa, 0), t.set(spa, !1);
  const n = $a(t, rpa),
    i = h => t.set(rpa, h),
    r = $a(t, spa),
    s = h => t.set(spa, h);
  let o;
  il(() => {
    if (!o) return;
    const h = new ResizeObserver(p => {
      for (const g of p) i(g.contentRect.width);
    });
    h.observe(o), Rn(() => {
      h.disconnect();
    });
  });
  const a = He(() => e.source === Rc.SLACK),
    c = He(() => EGy(e.source)),
    l = He(() => e.status === yo.RUNNING || e.status === yo.CREATING),
    u = He(() => !!(e.diffStats && (e.diffStats.totalAdded > 0 || e.diffStats.totalRemoved > 0)));
  return (() => {
    var h = fPS(),
      p = o;
    return typeof p == "function" ? ou(p, h) : o = h, Fe(h, _e(omm, {
      get title() {
        return e.title;
      },
      get titleVariant() {
        return e.titleVariant;
      },
      get titleRightContent() {
        return e.titleRightContent ?? _e(dPS, {
          get bcId() {
            return e.bcId;
          },
          get foregroundComposerHandle() {
            return e.foregroundComposerHandle;
          },
          get isAgentRunning() {
            return l();
          },
          get isDiffStatsLoading() {
            return e.isDiffStatsLoading;
          },
          get hasChanges() {
            return u();
          },
          get hasStartedVm() {
            return e.hasStartedVm ?? !1;
          },
          get isArchived() {
            return e.isArchived ?? !1;
          },
          get chatWidth() {
            return n();
          }
        });
      },
      get timestamp() {
        return e.timestamp;
      },
      get branchName() {
        return e.branchName;
      },
      get baseBranch() {
        return e.baseBranch;
      },
      get prUrl() {
        return e.prUrl;
      },
      get diffStats() {
        return e.diffStats;
      },
      isBackgroundMode: !0,
      get modelRightContent() {
        return Wr(() => !!e.modelDetails)() ? _e(o6o, {
          get modelDetails() {
            return e.modelDetails;
          },
          get baseModelId() {
            return e.baseModelId;
          },
          hideMaxBadge: !0
        }) : void 0;
      },
      get statusIndicator() {
        return _e(gPS, {
          get bcId() {
            return e.bcId;
          },
          isCompact: !0
        });
      },
      get secondaryInlineRight() {
        return [_e(Dt, {
          get when() {
            return a();
          },
          get children() {
            return [_e(Dt, {
              get when() {
                return e.branchName;
              },
              get children() {
                return cmm();
              }
            }), _e(ePS, {})];
          }
        }), _e(Dt, {
          get when() {
            return c();
          },
          get children() {
            return [_e(Dt, {
              get when() {
                return e.branchName;
              },
              get children() {
                return cmm();
              }
            }), _e(nPS, {})];
          }
        })];
      },
      onMouseEnter: () => s(!0),
      onMouseLeave: () => s(!1),
      get hideTitleContainer() {
        return e.hideTitleContainer;
      },
      get hideMainRow() {
        return e.hideMainRow;
      },
      get titleFallbackContent() {
        return e.titleFallbackContent;
      },
      get optionsRight() {
        return (() => {
          var g = vPS();
          return Fe(g, _e(bv, {
            get codicon() {
              return Oe.ellipsisTwo;
            },
            iconClass: "!text-[14px]",
            get onClick() {
              return e.onOpenContextMenu;
            }
          })), Dn(f => {
            var v = r() ? "1" : "0",
              b = r() ? "auto" : "none";
            return v !== f.e && ((f.e = v) != null ? g.style.setProperty("opacity", v) : g.style.removeProperty("opacity")), b !== f.t && ((f.t = b) != null ? g.style.setProperty("pointer-events", b) : g.style.removeProperty("pointer-events")), f;
          }, {
            e: void 0,
            t: void 0
          }), g;
        })();
      },
      get onCopyBranchName() {
        return e.onCopyBranchName;
      },
      get onCopyBaseBranchName() {
        return e.onCopyBaseBranchName;
      },
      get actionRow() {
        return Wr(() => !!e.devBannerText)() ? (() => {
          var g = _PS();
          return g.style.setProperty("font-size", "11px"), g.style.setProperty("opacity", "0.6"), Fe(g, () => e.devBannerText), g;
        })() : void 0;
      }
    })), h;
  })();
}
function yPS(e) {
  const t = xr(),
    n = () => t.contextKeyService.getContextKeyValue(sy.key) ?? !1,
    i = () => GBt ? !0 : n(),
    r = He(() => t.backgroundComposerDataService.getBcDataInMainWindow(e.bcId)),
    {
      diffStats: s,
      isLoading: o
    } = BDS({
      bcId: () => e.bcId
    }),
    [a, c] = $t(!1);
  sn(() => {
    e.bcId, c(!1);
  });
  const l = _nl(() => {
      const v = t.composerDataService.scanAllComposersForBackgroundAgentId(e.bcId);
      if (v) return t.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: e.bcId,
        composerId: v
      });
    }, "not_loaded"),
    u = He(() => {
      const v = l(),
        b = r(),
        y = {
          agentName: b?.name?.trim() || "New Cloud Agent",
          branchName: b?.branchName?.trim() || "New Branch",
          baseBranch: b?.baseBranch,
          lastUpdatedAt: new Date(b?.updatedAt ?? b?.createdAt ?? Date.now()),
          source: b?.source
        };
      return v === "not_loaded" ? y : {
        agentName: v.agentName ?? y.agentName,
        branchName: v.branchName ?? y.branchName,
        baseBranch: v.baseBranch ?? y.baseBranch,
        lastUpdatedAt: v.originalRequestStartTime ?? y.lastUpdatedAt,
        source: v.initialSource ?? y.source
      };
    });
  sn(() => {
    const v = r(),
      b = e.bcId;
    !a() && v && v.status === yo.FINISHED && v.hasStartedVm && !v.isArchived && !v.isKilled && !v.diffStats && !v.isComputingDiffs && (c(!0), t.backgroundComposerService.ensureDiffStatsForBc(b).catch(y => {
      console.warn(`Fetching diffStats failed for bcId=${b}:`, y);
    }));
  });
  const h = () => {
      const v = r()?.branchName;
      v && t.clipboardService.writeText(v);
    },
    p = () => {
      const v = r()?.baseBranch;
      v && t.clipboardService.writeText(v);
    },
    g = He(() => {
      const v = r();
      if (!v) return [];
      const b = [],
        y = w => t.analyticsService.trackEvent("feature_usage.ui_action_invoked", {
          feature: "cloud_agent_ide_actions",
          actionId: w
        });
      return b.push({
        id: "open-in-web",
        label: "Open in Web",
        tooltip: "Open in Web",
        run: () => {
          y("open-in-web");
          const E = t.cursorCredsService.getBackendUrl().includes("localhost") ? "http://localhost:4000" : "https://cursor.com";
          t.openerService.open(`${E}/agents/${e.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }), v.hasStartedVm && b.push({
        id: "display-machine",
        label: "Open Virtual Machine",
        tooltip: "Open Virtual Machine",
        run: async () => {
          y("display-machine"), t.backgroundComposerService.openVM(e.bcId);
        },
        class: "",
        enabled: !0
      }), b.push(new Jc()), v.isArchived ? b.push({
        id: "unarchive",
        label: Lis,
        tooltip: Lis,
        run: () => {
          t.backgroundComposerService.unarchiveBackgroundComposer(e.bcId);
        },
        class: "",
        enabled: !0
      }) : b.push({
        id: "archive",
        label: Pis,
        tooltip: Pis,
        run: () => {
          t.backgroundComposerService.archiveBackgroundComposer(e.bcId);
        },
        class: "",
        enabled: !0
      }), b.push({
        id: "rename",
        label: Ris,
        tooltip: Ris,
        run: async () => {
          const w = t.quickInputService.createInputBox();
          w.placeholder = "Enter new name", w.value = u().agentName, w.show();
          const E = async () => {
              try {
                const M = w.value.trim(),
                  D = u().agentName,
                  L = e.bcId;
                if (M && M !== D) {
                  t.backgroundComposerDataService.setData("backgroundComposers", F => F.bcId === L, "name", M);
                  const O = t.composerDataService.scanLoadedComposersForBackgroundAgentId(L);
                  O && t.composerDataService.setAllComposersData("allComposers", F => F.composerId === O, "name", M);
                  try {
                    await (await t.aiService.backgroundComposerClient()).renameBackgroundComposer({
                      bcId: L,
                      newName: M
                    }), await t.composerDataService.saveComposers();
                  } catch (F) {
                    console.error("Failed to rename background composer:", F), t.notificationService.error("Failed to rename Background Agent"), t.backgroundComposerDataService.setData("backgroundComposers", B => B.bcId === L, "name", D);
                    const H = t.composerDataService.scanLoadedComposersForBackgroundAgentId(L);
                    H && t.composerDataService.setAllComposersData("allComposers", B => B.composerId === H, "name", D);
                  }
                }
              } finally {
                w.hide();
              }
            },
            x = w.onDidAccept(E),
            A = w.onDidHide(() => {
              x.dispose(), A.dispose(), w.dispose();
            });
        },
        class: "",
        enabled: !0
      }), b.push(new Jc()), b.push({
        id: "copy-request-id",
        label: Mis,
        tooltip: Mis,
        class: "",
        run: () => {
          t.clipboardService.writeText(e.bcId);
        },
        enabled: !0
      }), v.branchName && b.push({
        id: "copy-branch-name",
        label: Dis,
        tooltip: Dis,
        class: "",
        run: () => {
          t.clipboardService.writeText(v.branchName);
        },
        enabled: !0
      }), v.baseBranch && b.push({
        id: "copy-base-branch-name",
        label: "Copy Base Branch Name",
        tooltip: `Copy ${v.baseBranch}`,
        class: "",
        run: () => {
          t.clipboardService.writeText(v.baseBranch);
        },
        enabled: !0
      }), b.push(new Jc()), v.hasStartedVm && b.push({
        id: "refresh-github-access-token",
        label: Ais,
        tooltip: Ais,
        run: async () => {
          const w = await t.aiService.backgroundComposerClient(),
            E = zn();
          console.log("[background-composer-context] refreshGithubAccessTokenInBackgroundComposer request id: ", E), await w.refreshGithubAccessTokenInBackgroundComposer({
            bcId: e.bcId
          }, {
            headers: od(E)
          });
        },
        class: "",
        enabled: !0
      }), b.push(new Jc()), i() && b.push(new Jc(), {
        id: "open-prompt-quality",
        label: "Open Prompt Quality",
        tooltip: "Open Prompt Quality",
        run: () => {
          t.openerService.open(`http://go/pqc/${e.bcId}`, {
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
          t.openerService.open(`http://go/bcidlogs/${e.bcId}`, {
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
          t.openerService.open(`http://go/reqlogs/${e.bcId}`, {
            openExternal: !0
          });
        },
        class: "",
        enabled: !0
      }), b;
    });
  return _e(bPS, {
    get bcId() {
      return e.bcId;
    },
    get foregroundComposerHandle() {
      return e.foregroundComposerHandle;
    },
    get title() {
      return e.titleOverride ?? u().agentName;
    },
    get titleVariant() {
      return e.titleVariant;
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
      return e.bgModelDetails() ?? (r()?.isLoaded ? r()?.modelDetails : void 0);
    },
    get baseModelId() {
      return r()?.selectedModel?.modelId;
    },
    get devBannerText() {
      return e.foregroundComposerHandle?.data.devBannerText;
    },
    onCopyBranchName: h,
    onCopyBaseBranchName: p,
    onOpenContextMenu: v => {
      v.stopPropagation(), v.preventDefault(), v.stopImmediatePropagation(), t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: v.clientX,
          y: v.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => g()
      });
    },
    get hideTitleContainer() {
      return e.hideTitleContainer;
    },
    get hideMainRow() {
      return e.hideMainRow;
    },
    get titleFallbackContent() {
      return e.titleFallbackContent;
    }
  });
}
$u(), qn(), Qt(), eo(), mm(), Yy(), FBn(), r7e(), Cw(), W2(), u7n(), $N(), I(), Ve(), ti(), Rp(), Nu(), Jt(), zo(), Si(), v0(), ho(), I(), I();
function SPS(e, t) {
  const n = new Set(e),
    i = [];
  for (const r of t) n.has(r) && i.push(r);
  return i;
}
function lmm({
  allValues: e,
  selectedValues: t
}) {
  const n = SPS(t, e),
    i = n.length === 0 || n.length === e.length,
    r = i ? e : n;
  return {
    isAllSelected: i,
    selectedValues: r,
    selectedValueSet: new Set(r)
  };
}
function kPS(e, t) {
  return e.isAllSelected || e.selectedValueSet.has(t);
}
function wPS({
  allValues: e,
  selectedValues: t,
  value: n
}) {
  const i = lmm({
      allValues: e,
      selectedValues: t
    }),
    r = i.selectedValues.filter(s => s !== n);
  return r.length === i.selectedValues.length && r.push(n), r.length === 0 || r.length === e.length ? [...e] : e.filter(s => r.includes(s));
}
var umm = ["cloud", "local"],
  dmm = "agentSidebar.filter.environment";
function HCr(e) {
  return e.createdFromBackgroundAgent?.bcId ? "cloud" : "local";
}
function opa(e) {
  return lmm({
    allValues: umm,
    selectedValues: e
  });
}
function Nat(e, t) {
  return kPS(e, t);
}
function CPS(e, t) {
  return wPS({
    allValues: umm,
    selectedValues: e,
    value: t
  });
}
I(), ti(), Rp(), I(), Rp();
function TPS(e) {
  return e === Rc.GRIND_WEB;
}
function EPS(e) {
  return e === Rc.AS_SUBAGENT_FROM_LOCAL || e === Rc.AS_SUBAGENT_FROM_CLOUD || e === Rc.AS_SIDE_CHAT_FROM_CLOUD;
}
var IPS = 300;
function apa(e) {
  return e.lastUpdatedAt ?? e.createdAt ?? 0;
}
function Aqn(e) {
  return e.updatedAt ?? e.createdAt ?? 0;
}
function hmm(e, t) {
  const n = new Map();
  for (const i of e) {
    if (!i.agentSessionId) continue;
    const r = apa(i),
      s = n.get(i.agentSessionId);
    (!s || r > s.timestamp) && n.set(i.agentSessionId, {
      winner: "local",
      timestamp: r
    });
  }
  for (const i of t) {
    if (!i.agentSessionId) continue;
    const r = Aqn(i),
      s = n.get(i.agentSessionId);
    (!s || r > s.timestamp) && n.set(i.agentSessionId, {
      winner: "cloud",
      timestamp: r
    });
  }
  return n;
}
function xPS(e, t) {
  const n = hmm(t, e),
    i = new Map(),
    r = [];
  for (const o of e) if (o.agentSessionId) {
    const a = i.get(o.agentSessionId) || [];
    a.push(o), i.set(o.agentSessionId, a);
  } else r.push(o);
  const s = [];
  for (const [o, a] of i) if (n.get(o)?.winner !== "local") if (a.length === 1) s.push(a[0]);else {
    const l = a.sort((u, h) => {
      const p = Aqn(u);
      return Aqn(h) - p;
    });
    s.push(l[0]);
  }
  return [...s, ...r];
}
function WCr(e, t) {
  const n = e.data.backgroundComposers.filter(f => !f.isOwnedByDifferentTeamMember && f.status !== yo.EXPIRED && !TPS(f.source) && !EPS(f.source)),
    i = Date.now() - IPS,
    r = n.filter(f => {
      const v = f.createdAt > i,
        b = f.status === yo.CREATING || f.status === yo.RUNNING;
      return !(v && b);
    }),
    s = t.getLoadedComposers(),
    o = new Set();
  for (const f of s) {
    const v = t.getComposerDataIfLoaded(f),
      b = v?.createdFromBackgroundAgent?.bcId;
    b && v?.createdFromBackgroundAgent?.shouldStreamMessages && o.add(b);
  }
  const a = t.allComposersData.allComposers || [];
  a[kue];
  const c = yr(() => [...a]);
  for (const f of c) {
    const v = f.createdFromBackgroundAgent?.bcId;
    v && f.createdFromBackgroundAgent?.shouldStreamMessages && o.add(v);
  }
  const l = new Map(),
    u = [];
  for (const f of r) if (f.promptGroupId && f.promptGroupId !== "") {
    const v = l.get(f.promptGroupId) || [];
    v.push(f), l.set(f.promptGroupId, v);
  } else o.has(f.bcId) || u.push(f);
  const h = [];
  for (const f of l.values()) if (!f.some(v => o.has(v.bcId))) if (f.length > 1) {
    const v = f.sort((b, y) => b.createdAt - y.createdAt);
    h.push(v[0]);
  } else h.push(f[0]);
  const p = [...h, ...u];
  return xPS(p, c).sort((f, v) => {
    const b = Aqn(f);
    return Aqn(v) - b;
  });
}
function pmm(e, t) {
  const n = t.data.backgroundComposers,
    i = hmm(e, n),
    r = new Map(),
    s = [];
  for (const a of e) if (a.agentSessionId) {
    const c = r.get(a.agentSessionId) || [];
    c.push(a), r.set(a.agentSessionId, c);
  } else s.push(a);
  const o = [];
  for (const [a, c] of r) if (i.get(a)?.winner !== "cloud") if (c.length === 1) o.push(c[0]);else {
    const u = c.sort((h, p) => {
      const g = apa(h);
      return apa(p) - g;
    });
    o.push(u[0]);
  }
  return [...o, ...s];
}
Aet(), I();
function APS(e) {
  return `Search through my recent agent transcripts to find conversations about: ${e}`;
}
I(), mi(), Si(), Ar();
import { useCallback as BSe, useEffect as mmm, useMemo as Itn, useRef as gmm, useState as Rqn } from "./react-runtime/react/esm-index-production.js";
import { jsx as iC, jsxs as xtn, Fragment as fmm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var GOe = 20,
  Atn = 20;
function RPS(e, t) {
  const n = new Date(t),
    i = new Date(e);
  n.setHours(0, 0, 0, 0), i.setHours(0, 0, 0, 0);
  const r = Math.floor((n.getTime() - i.getTime()) / (1e3 * 60 * 60 * 24));
  return r <= 0 ? "Today" : r === 1 ? "Yesterday" : r < 7 ? "Previous 7 days" : "Older";
}
function vmm({
  onTogglePinned: e
}) {
  const [t, n] = Rqn(!1),
    i = BSe(o => {
      o.preventDefault(), o.stopPropagation();
    }, []),
    r = BSe(() => {
      n(!0);
    }, []),
    s = BSe(() => {
      n(!1);
    }, []);
  return iC("button", {
    "aria-label": "Unpin",
    className: "compact-agent-history-react-menu-left-pin-button",
    onClick: e,
    onMouseDown: i,
    onMouseEnter: r,
    onMouseLeave: s,
    title: "Unpin",
    type: "button",
    children: iC("span", {
      className: Ft.asClassName(t ? Oe.close : Oe.pinned)
    })
  });
}
function MPS(e) {
  const {
      entries: t,
      archivedEntries: n,
      menuId: i,
      onArchiveEntry: r,
      onClose: s,
      onFindWithAgent: o,
      onOpenEntry: a,
      onRestoreEntry: c,
      onTogglePinnedEntry: l,
      onShowEntryActions: u
    } = e,
    {
      isOpen: h,
      setActiveIndex: p
    } = vl.useContext(),
    [g, f] = Rqn(() => Date.now()),
    [v, b] = Rqn(""),
    y = v.trim(),
    w = y.toLowerCase(),
    [E, x] = Rqn(!1),
    [A, M] = Rqn({
      query: w,
      visibleEntryCount: GOe,
      visibleArchivedEntryCount: GOe
    }),
    D = gmm(!1),
    L = gmm(null),
    O = A.query === w ? A.visibleEntryCount : GOe,
    F = A.query === w ? A.visibleArchivedEntryCount : GOe;
  mmm(() => {
    const me = window.setInterval(() => {
      f(Date.now());
    }, 6e4);
    return () => window.clearInterval(me);
  }, []), mmm(() => {
    const me = D.current;
    D.current = h, !me && h && queueMicrotask(() => {
      p(null), x(!1), M({
        query: w,
        visibleEntryCount: GOe,
        visibleArchivedEntryCount: GOe
      }), L.current?.focus();
    });
  }, [h, w, p]);
  const H = y.length > 0,
    B = Itn(() => w.length === 0 ? t : t.filter(me => me.searchText.includes(w)), [t, w]),
    G = Itn(() => w.length === 0 ? n : n.filter(me => me.searchText.includes(w)), [n, w]),
    j = G.length > 0 || w.length === 0,
    q = E,
    z = w.length > 0 && G.length > 0 ? `Archived (${G.length})` : "Archived",
    Y = Itn(() => B.slice(0, O), [B, O]),
    Z = Itn(() => G.slice(0, F), [G, F]),
    X = B.length > O,
    K = G.length > F,
    Q = B.length === 0 && G.length === 0 && !H,
    te = BSe(me => {
      b(me.currentTarget.value), p(null);
    }, [p]),
    ee = BSe(me => {
      me.stopPropagation();
    }, []),
    ne = BSe(me => {
      if (me.key === "Escape") {
        me.preventDefault(), me.stopPropagation(), s();
        return;
      }
      me.key === "ArrowDown" || me.key === "ArrowUp" || me.stopPropagation();
    }, [s]),
    oe = BSe(() => {
      H && o(y);
    }, [o, H, y]),
    ce = BSe(() => {
      x(me => !me);
    }, []),
    le = BSe(() => {
      M(me => ({
        query: w,
        visibleEntryCount: (me.query === w ? me.visibleEntryCount : GOe) + Atn,
        visibleArchivedEntryCount: me.query === w ? me.visibleArchivedEntryCount : GOe
      }));
    }, [w]),
    ue = BSe(() => {
      M(me => ({
        query: w,
        visibleEntryCount: me.query === w ? me.visibleEntryCount : GOe,
        visibleArchivedEntryCount: (me.query === w ? me.visibleArchivedEntryCount : GOe) + Atn
      }));
    }, [w]),
    de = BSe((me, Ce) => {
      const ye = [];
      let ke;
      for (const Re of me) {
        const Ne = RPS(Re.timestamp, g),
          Ke = Ce?.treatPinnedAsSeparateTopGroup && Re.isPinned,
          qe = Ce?.disableDateGrouping || Ke ? void 0 : Ne,
          je = Ce?.disableDateGrouping ? "__flat__" : Ke ? "__pinned__" : Ne,
          it = {
            ...Re,
            handleStateActionClick: Ge => {
              Ge.preventDefault(), Ge.stopPropagation(), Re.isArchived ? c(Re.id) : r(Re.id);
            },
            handlePinActionClick: Ge => {
              Ge.preventDefault(), Ge.stopPropagation(), l(Re.id);
            },
            handleActionsClick: Ge => {
              Ge.preventDefault(), Ge.stopPropagation(), u(Re.id, {
                x: Ge.clientX,
                y: Ge.clientY
              });
            },
            handleSelect: () => {
              a(Re.id), s();
            },
            key: `${je}:${Re.id}`
          };
        je !== ke ? (ye.push({
          entries: [it],
          groupKey: je,
          label: qe
        }), ke = je) : ye[ye.length - 1]?.entries.push(it);
      }
      return ye;
    }, [g, r, s, a, c, l, u]),
    pe = Itn(() => de(Y, {
      treatPinnedAsSeparateTopGroup: !0
    }), [de, Y]),
    fe = Itn(() => de(Z, {
      disableDateGrouping: !0
    }), [de, Z]);
  return xtn("div", {
    className: "compact-agent-history-react-menu-content",
    id: i,
    children: [iC("li", {
      className: "compact-agent-history-search-row",
      "data-component": "menu-search-row",
      role: "none",
      children: iC("input", {
        "aria-label": "Search agents",
        className: "compact-agent-history-search-input",
        onChange: te,
        onClick: ee,
        onKeyDown: ne,
        placeholder: "Search Agents...",
        ref: L,
        type: "text",
        value: v
      })
    }), Q ? iC(vl.EmptyState, {
      children: "No matching agents"
    }) : xtn(fmm, {
      children: [pe.map((me, Ce) => iC(vl.Section, {
        noDivider: Ce === 0,
        title: me.label,
        children: me.entries.map(ye => iC(vl.Item, {
          closeOnSelect: !1,
          label: ye.label,
          leading: ye.showSpinner ? iC("span", {
            className: "codicon codicon-loading codicon-modifier-spin"
          }) : ye.isPinned ? iC(vmm, {
            onTogglePinned: ye.handlePinActionClick
          }) : iC("span", {
            className: Ft.asClassName(ye.icon)
          }),
          onSelect: ye.handleSelect,
          trailing: xtn("div", {
            className: "compact-agent-history-react-menu-actions",
            children: [iC("button", {
              "aria-label": "More actions",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ye.handleActionsClick,
              title: "More actions",
              type: "button",
              children: iC("span", {
                className: Ft.asClassName(Oe.ellipsisTwo)
              })
            }), ye.canTogglePin && !ye.isPinned ? iC("button", {
              "aria-label": ye.isPinned ? "Unpin" : "Pin",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ye.handlePinActionClick,
              title: ye.isPinned ? "Unpin" : "Pin",
              type: "button",
              children: iC("span", {
                className: Ft.asClassName(Oe.pinned)
              })
            }) : null, iC("button", {
              "aria-label": ye.isArchived ? "Restore" : "Archive",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ye.handleStateActionClick,
              title: ye.isArchived ? "Restore" : "Archive",
              type: "button",
              children: iC("span", {
                className: Ft.asClassName(ye.isArchived ? Oe.refresh : Oe.archive)
              })
            })]
          }),
          children: iC("span", {
            className: "compact-agent-history-react-menu-label",
            "data-selected": ye.isSelected ? "true" : "false",
            children: ye.label
          })
        }, ye.key))
      }, me.groupKey)), X ? iC(vl.Section, {
        noDivider: pe.length === 0,
        children: iC(vl.Item, {
          closeOnSelect: !1,
          ignoreSearch: !0,
          label: `Show ${Math.min(B.length - O, Atn)} more`,
          onSelect: le,
          variant: "muted",
          children: `Show ${Math.min(B.length - O, Atn)} more`
        })
      }) : null]
    }), j ? xtn(vl.Section, {
      noDivider: pe.length === 0,
      children: [iC(vl.Item, {
        closeOnSelect: !1,
        ignoreSearch: !0,
        label: z,
        leading: iC("span", {
          className: Ft.asClassName(q ? Oe.chevronDown : Oe.chevronRight)
        }),
        onSelect: ce,
        variant: "muted",
        children: z
      }), q ? xtn(fmm, {
        children: [fe.map(me => iC(vl.Section, {
          noDivider: !0,
          title: me.label,
          children: me.entries.map(Ce => iC(vl.Item, {
            closeOnSelect: !1,
            label: Ce.label,
            leading: Ce.showSpinner ? iC("span", {
              className: "codicon codicon-loading codicon-modifier-spin"
            }) : Ce.isPinned ? iC(vmm, {
              onTogglePinned: Ce.handlePinActionClick
            }) : iC("span", {
              className: Ft.asClassName(Ce.icon)
            }),
            onSelect: Ce.handleSelect,
            trailing: xtn("div", {
              className: "compact-agent-history-react-menu-actions",
              children: [iC("button", {
                "aria-label": "More actions",
                className: "compact-agent-history-react-menu-action-button",
                onClick: Ce.handleActionsClick,
                title: "More actions",
                type: "button",
                children: iC("span", {
                  className: Ft.asClassName(Oe.ellipsisTwo)
                })
              }), Ce.canTogglePin && !Ce.isPinned ? iC("button", {
                "aria-label": Ce.isPinned ? "Unpin" : "Pin",
                className: "compact-agent-history-react-menu-action-button",
                onClick: Ce.handlePinActionClick,
                title: Ce.isPinned ? "Unpin" : "Pin",
                type: "button",
                children: iC("span", {
                  className: Ft.asClassName(Oe.pinned)
                })
              }) : null, iC("button", {
                "aria-label": "Restore",
                className: "compact-agent-history-react-menu-action-button",
                onClick: Ce.handleStateActionClick,
                title: "Restore",
                type: "button",
                children: iC("span", {
                  className: Ft.asClassName(Oe.refresh)
                })
              })]
            }),
            children: iC("span", {
              className: "compact-agent-history-react-menu-label",
              "data-selected": Ce.isSelected ? "true" : "false",
              children: Ce.label
            })
          }, Ce.key))
        }, `archived:${me.groupKey}`)), K ? iC(vl.Section, {
          noDivider: !0,
          children: iC(vl.Item, {
            closeOnSelect: !1,
            ignoreSearch: !0,
            label: `Show ${Math.min(G.length - F, Atn)} more`,
            onSelect: ue,
            variant: "muted",
            children: `Show ${Math.min(G.length - F, Atn)} more`
          })
        }) : null]
      }) : null]
    }) : null, H ? iC(vl.Section, {
      noDivider: B.length === 0 && !j,
      children: iC(vl.Item, {
        closeOnSelect: !1,
        ignoreSearch: !0,
        label: "Find with Agent",
        leading: iC("span", {
          className: Ft.asClassName(Oe.search)
        }),
        onSelect: oe,
        children: "Find with Agent"
      })
    }) : null]
  });
}
function DPS(e) {
  const {
      entries: t,
      archivedEntries: n,
      menuId: i,
      onArchiveEntry: r,
      onClose: s,
      onFindWithAgent: o,
      onOpenEntry: a,
      onRestoreEntry: c,
      onTogglePinnedEntry: l,
      onShowEntryActions: u,
      openPoint: h
    } = e,
    p = BSe(g => {
      g || s();
    }, [s]);
  return iC(nIu, {
    closeOnSelect: !1,
    onOpenChange: p,
    open: h,
    virtualFocus: !0,
    children: iC(vl.Content, {
      "aria-label": "Agent history",
      backdrop: !1,
      className: "ui-model-picker__menu composer-history-hover-menu",
      maxHeight: "min(48vh, 420px)",
      size: "sm",
      width: 252,
      children: iC(MPS, {
        archivedEntries: n,
        entries: t,
        menuId: i,
        onArchiveEntry: r,
        onClose: s,
        onFindWithAgent: o,
        onOpenEntry: a,
        onRestoreEntry: c,
        onShowEntryActions: u,
        onTogglePinnedEntry: l
      })
    })
  });
}