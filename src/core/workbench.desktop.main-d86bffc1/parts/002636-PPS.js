function PPS(e) {
  const t = xr(),
    n = He(() => t.composerDataService.selectedComposerId),
    i = He(() => {
      const G = e.sourceComposerId;
      return G ? t.composerViewsService.getEditorGroupForComposer(G) : void 0;
    }),
    [r] = jF(t.storageService, "pinnedComposers"),
    [s] = ZSr(dmm, []),
    o = He(() => opa(s())),
    a = G => {
      try {
        const j = t.composerDataService.loadedComposers.byId[G];
        return !j || j.status !== "generating" ? !1 : j.fullConversationHeadersOnly.some(q => q.type === kr.HUMAN);
      } catch {
        return !1;
      }
    },
    c = He(() => {
      const G = t.composerDataService.allComposersData.allComposers || [],
        j = o(),
        q = G.filter(z => !z.isSpec && !z.isProject && !z.isEphemeral).filter(z => !z.isArchived).filter(z => !o7(z) && !z.isBestOfNSubcomposer).filter(z => Nat(j, HCr(z))).filter(z => z.name || z.isDraft || a(z.composerId));
      return pmm(q, t.backgroundComposerDataService).sort((z, Y) => (Y.lastUpdatedAt ?? Y.createdAt ?? 0) - (z.lastUpdatedAt ?? z.createdAt ?? 0));
    }),
    l = He(() => {
      const G = t.composerDataService.allComposersData.allComposers || [],
        j = o();
      return G.filter(z => !z.isSpec && !z.isProject && !z.isEphemeral).filter(z => z.isArchived).filter(z => !o7(z) && !z.isBestOfNSubcomposer).filter(z => Nat(j, HCr(z))).filter(z => z.name || z.isDraft || a(z.composerId)).sort((z, Y) => (Y.lastUpdatedAt ?? Y.createdAt ?? 0) - (z.lastUpdatedAt ?? z.createdAt ?? 0));
    }),
    u = He(() => Nat(o(), "cloud") ? WCr(t.backgroundComposerDataService, t.composerDataService).filter(G => !G.isArchived) : []),
    h = He(() => Nat(o(), "cloud") ? WCr(t.backgroundComposerDataService, t.composerDataService).filter(G => G.isArchived) : []),
    p = He(() => {
      const G = r(),
        j = c().map(Y => ({
          kind: "composer",
          composer: Y,
          timestamp: Y.lastUpdatedAt ?? Y.createdAt ?? 0
        })),
        q = u().map(Y => ({
          kind: "background",
          backgroundComposer: Y,
          timestamp: Y.updatedAt ?? Y.createdAt ?? 0
        })),
        z = Y => Y.kind === "composer" && z$i(G, Y.composer) ? 0 : 1;
      return [...j, ...q].sort((Y, Z) => {
        const X = z(Y) - z(Z);
        return X !== 0 ? X : Z.timestamp - Y.timestamp;
      });
    }),
    g = He(() => {
      const G = l().map(q => ({
          kind: "composer",
          composer: q,
          timestamp: q.lastUpdatedAt ?? q.createdAt ?? 0
        })),
        j = h().map(q => ({
          kind: "background",
          backgroundComposer: q,
          timestamp: q.updatedAt ?? q.createdAt ?? 0
        }));
      return [...G, ...j].sort((q, z) => z.timestamp - q.timestamp);
    }),
    f = G => {
      if (G.kind === "composer") {
        if (G.composer.isDraft) {
          const j = G.composer.subtitle?.trim() ?? "";
          return j.length > 0 ? `Draft: ${j}` : "Draft";
        }
        return G.composer.name || "New Agent";
      }
      return G.backgroundComposer.name || "Cloud Agent";
    },
    v = G => G.kind === "composer" ? t.composerDataService.loadedComposers.byId[G.composer.composerId]?.status === "generating" : G.backgroundComposer.status === yo.RUNNING || G.backgroundComposer.status === yo.CREATING,
    b = G => v(G) ? {
      spinner: !0
    } : G.kind === "background" ? {
      spinner: !1,
      codicon: Oe.cloudTwo
    } : G.composer.createdFromBackgroundAgent?.bcId ? {
      spinner: !1,
      codicon: Oe.cloudTwo
    } : G.composer.isWorktree ? {
      spinner: !1,
      codicon: Oe.gitBranch
    } : {
      spinner: !1,
      codicon: cSr({
        isBlocked: !1,
        isGenerating: !1,
        isDraft: (G.kind === "composer" && G.composer.isDraft) ?? !1,
        isArchived: !1
      })
    },
    y = (G, j) => {
      if (G.kind === "composer") return j === G.composer.composerId;
      const q = t.agentLayoutService.getActiveComposer();
      return q?.type === "background" && q.id === G.backgroundComposer.bcId;
    },
    w = async G => {
      if (G.kind === "composer") {
        await t.agentLayoutService.openComposer({
          type: "local",
          id: G.composer.composerId,
          openInNewTab: !0,
          transient: !0,
          targetGroup: i()
        });
        return;
      }
      await t.agentLayoutService.openComposer({
        type: "background",
        id: G.backgroundComposer.bcId
      });
    },
    E = async G => {
      const j = Date.now();
      if (G.kind === "composer") {
        const Y = G.composer.composerId;
        t.composerService.cancelChat(Y), t.composerDataService.setAllComposersData("allComposers", Z => Z.composerId === Y, {
          isArchived: !0,
          lastUpdatedAt: j
        });
        return;
      }
      const q = t.agentLayoutService.getActiveComposer(),
        z = q?.type === "background" && q.id === G.backgroundComposer.bcId;
      await t.agentLayoutService.archiveOrUnarchiveBackgroundComposer(G.backgroundComposer.bcId, !0, z);
    },
    x = async G => {
      const j = Date.now();
      if (G.kind === "composer") {
        t.composerDataService.setAllComposersData("allComposers", q => q.composerId === G.composer.composerId, {
          isArchived: !1,
          lastUpdatedAt: j
        });
        return;
      }
      await t.agentLayoutService.archiveOrUnarchiveBackgroundComposer(G.backgroundComposer.bcId, !1, !1);
    },
    A = async G => {
      const j = t.quickInputService.createInputBox();
      j.placeholder = "Enter new name", j.value = G.name || "Cloud Agent", j.show();
      const q = async () => {
          try {
            const Z = j.value.trim();
            Z && (await t.backgroundComposerService.renameBackgroundComposer(G.bcId, Z));
          } finally {
            j.hide();
          }
        },
        z = j.onDidAccept(q),
        Y = j.onDidHide(() => {
          z.dispose(), Y.dispose(), j.dispose();
        });
    },
    M = G => {
      if (G.kind === "composer") {
        const j = Ttn(t, G.composer, {
          targetGroup: i()
        }).filter(q => q.id !== "duplicate-composer" && q.id !== "mark-as-unread");
        return G.composer.isArchived ? [{
          id: "restore-composer",
          label: "Restore",
          enabled: !0,
          class: "",
          tooltip: "Restore chat",
          run: async () => {
            await x(G);
          }
        }, new Jc(), ...j] : j;
      }
      return [{
        id: "rename-background-composer",
        label: "Rename",
        enabled: !0,
        class: "",
        tooltip: "Rename cloud agent",
        run: async () => {
          await A(G.backgroundComposer);
        }
      }, new Jc(), {
        id: G.backgroundComposer.isArchived ? "restore-background-composer" : "archive-background-composer",
        label: G.backgroundComposer.isArchived ? "Restore" : "Archive",
        enabled: !0,
        class: "",
        tooltip: G.backgroundComposer.isArchived ? "Restore cloud agent" : "Archive cloud agent",
        run: async () => {
          G.backgroundComposer.isArchived ? await x(G) : await E(G);
        }
      }];
    },
    D = G => G.kind === "composer" ? `local:${G.composer.composerId}` : `background:${G.backgroundComposer.bcId}`,
    L = He(() => {
      const G = new Map();
      for (const j of p()) G.set(D(j), j);
      for (const j of g()) G.set(D(j), j);
      return G;
    }),
    O = (G, j) => {
      const q = L().get(G);
      if (!q) return;
      const z = M(q);
      z.length !== 0 && t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: j.x,
          y: j.y + 4,
          width: 0,
          height: 0
        }),
        getActions: () => z,
        domForShadowRoot: _C().body
      });
    },
    F = G => {
      const j = G.trim();
      j.length !== 0 && (t.analyticsService.trackEvent("unified_sidebar.find_with_agent_clicked"), e.closeHistoryMenu(), t.composerService.createComposer({
        partialState: {
          text: APS(j),
          unifiedMode: "agent"
        },
        autoSubmit: !0
      }));
    },
    H = He(() => {
      const G = r(),
        j = n();
      return p().map(q => {
        const z = b(q),
          Y = f(q),
          Z = q.kind === "composer" ? q.composer.subtitle ?? "" : "",
          X = q.kind === "composer" && z$i(G, q.composer);
        return {
          id: D(q),
          label: Y,
          searchText: `${Y} ${Z}`.toLowerCase(),
          timestamp: q.timestamp,
          isArchived: !1,
          canTogglePin: q.kind === "composer" && !o7(q.composer) && !q.composer.isBestOfNSubcomposer,
          isPinned: X,
          isSelected: y(q, j),
          showSpinner: z.spinner,
          icon: X ? Oe.pinned : z.codicon ?? Oe.check
        };
      });
    }),
    B = He(() => {
      const G = n();
      return g().map(j => {
        const q = b(j),
          z = f(j),
          Y = j.kind === "composer" ? j.composer.subtitle ?? "" : "";
        return {
          id: D(j),
          label: z,
          searchText: `${z} ${Y}`.toLowerCase(),
          timestamp: j.timestamp,
          isArchived: !0,
          canTogglePin: !1,
          isPinned: !1,
          isSelected: y(j, G),
          showSpinner: q.spinner,
          icon: q.codicon ?? Oe.check
        };
      });
    });
  return _e(aj, {
    reactComponent: DPS,
    get reactProps() {
      return {
        openPoint: e.position,
        menuId: e.menuId,
        entries: H(),
        archivedEntries: B(),
        onClose: e.closeHistoryMenu,
        onFindWithAgent: F,
        onOpenEntry: G => {
          const j = L().get(G);
          j && w(j);
        },
        onArchiveEntry: G => {
          const j = L().get(G);
          j && E(j);
        },
        onRestoreEntry: G => {
          const j = L().get(G);
          j && x(j);
        },
        onTogglePinnedEntry: G => {
          const j = L().get(G);
          if (j?.kind !== "composer") return;
          Ttn(t, j.composer, {
            targetGroup: i()
          }).find(z => z.id === "pin-composer" || z.id === "unpin-composer")?.run();
        },
        onShowEntryActions: O
      };
    },
    get portalRoot() {
      return t.portalElement;
    }
  });
}
DN(), _Ee(), Jw(), bL(), Sae(), T8(), I(), ti(), zo(), Qt(), sf(), ho(), Tg();
function _mm(e) {
  const t = xr();
  return () => {
    const n = e.composerDataHandle().data,
      i = e.tabComposerId?.() ?? n.composerId,
      r = !!n?.gitWorktree?.worktreePath,
      s = MQt.getValue(t.contextKeyService) ?? !1,
      o = t.contextKeyService.getContextKeyValue(sy.key) ?? !1,
      a = GBt ? !0 : o,
      c = h => t.commandService.executeCommand(h, i),
      l = h => t.commandService.executeCommand(h),
      u = h => t.analyticsService.trackEvent("feature_usage.ui_action_invoked", {
        feature: "worktrees",
        actionId: h
      });
    return [...(r ? [uh({
      id: "composer.copyWorktreePath",
      label: "Copy worktree path",
      enabled: !0,
      run: async () => {
        u("composer.copyWorktreePath");
        const h = n.gitWorktree.worktreePath;
        await t.clipboardService.writeText(h);
      }
    }), uh({
      id: "composer.openTerminalInWorktree",
      label: "Open terminal in worktree",
      enabled: !0,
      run: () => l("composer.openTerminalInWorktree")
    }), uh({
      id: "composer.openNewWindowInWorktree",
      label: "Open new window in worktree",
      enabled: !0,
      run: () => {
        u("composer.openNewWindowInWorktree");
        const h = n.gitWorktree.worktreePath;
        return t.hostService.openWindow([{
          folderUri: Ae.file(h)
        }], {
          forceNewWindow: !0
        });
      }
    }), new Jc()] : []), uh({
      id: mWt,
      label: "Export Transcript",
      enabled: !0,
      run: () => c(mWt)
    }), ...(s ? [uh({
      id: gWt,
      label: "Share Transcript",
      enabled: !0,
      run: () => c(gWt)
    })] : []), uh({
      id: fWt,
      label: "Copy Request ID",
      enabled: !0,
      run: () => t.commandService.executeCommand(fWt, {
        kind: "composerId",
        composerId: i
      })
    }), uh({
      id: cLn,
      label: "Give Feedback",
      enabled: !0,
      run: () => c(cLn)
    }), ...(a ? [new Jc(), uh({
      id: "composer.openPromptQuality",
      label: "Open in Prompt Quality",
      enabled: !0,
      run: () => c("composer.openPromptQuality")
    }), uh({
      id: "composer.openInDatadog",
      label: "Open in Datadog",
      enabled: !0,
      run: () => {
        const h = n.latestChatGenerationUUID;
        if (h) {
          const p = `http://go/logs/${h}`;
          t.openerService.open(p, {
            openExternal: !0
          });
        }
      }
    }), uh({
      id: TWt,
      label: "Export Chat (Developer)",
      enabled: !0,
      run: () => c(TWt)
    })] : [])];
  };
}
I(), Hf(), ti(), ho(), b_();
var cpa = To(null);
function LPS(e, t) {
  const i = xr().composerDataService,
    r = Ug();
  r.set(cpa, null);
  const s = $a(r, cpa),
    o = a => {
      r.set(cpa, a);
    };
  return sn(() => {
    const a = t?.();
    if (a) {
      o(a.data.hasLoaded ? a : null);
      return;
    }
    const c = e(),
      l = i.getHandleIfLoadedReactive(c);
    if (l && l.data.hasLoaded) {
      o(l);
      return;
    }
    i.getComposerHandleById(c).then(u => {
      e() === c && (u && u.data.hasLoaded ? o(u) : o(null));
    });
  }), s;
}
I(), we(), ti(), qm(), uu(), Ks(), T8(), rl(), DA(), I(), uu();
var NPS = new Set([ct.RUN_TERMINAL_COMMAND_V2, ct.MCP, ct.CALL_MCP_TOOL, ct.WEB_FETCH, ct.WEB_SEARCH, ct.EDIT_FILE_V2, ct.DELETE_FILE]);
function bmm(e) {
  return NPS.has(e);
}
function ymm(e) {
  const t = e.filter(n => bmm(n.clientSideTool));
  return t.length > 0 ? t[t.length - 1] : void 0;
}
one(), SF();
function OPS(e) {
  return {
    composerDataService: e.get(Qs),
    composerModesService: e.get(PC),
    experimentService: e.get(zr),
    toolCallHumanReviewService: e.get(yz)
  };
}
function Smm(e) {
  return e === ct.CALL_MCP_TOOL ? ct.MCP : e;
}
function FPS(e, t, n, i) {
  switch (Smm(i)) {
    case ct.RUN_TERMINAL_COMMAND_V2:
      return e.getTerminalReviewModelForBubble(t, n)?.getHumanReviewData()?.candidatesForAllowlist ?? [];
    case ct.MCP:
    case ct.CALL_MCP_TOOL:
      return e.getMCPReviewModelForBubble(t, n)?.getHumanReviewData()?.candidatesForAllowlist ?? [];
    case ct.EDIT_FILE_V2:
    case ct.WEB_FETCH:
      return [];
    default:
      return [];
  }
}
function BPS(e, t, n, i) {
  const r = Smm(i),
    s = yha(r);
  if (!s) return !1;
  if (!s.usesReviewModel) return !0;
  switch (r) {
    case ct.RUN_TERMINAL_COMMAND_V2:
      return e.getTerminalReviewModelForBubble(t, n)?.getHumanReviewData()?.status === pg.REQUESTED;
    case ct.MCP:
    case ct.CALL_MCP_TOOL:
      return e.getMCPReviewModelForBubble(t, n)?.getHumanReviewData()?.status === pg.REQUESTED;
    case ct.EDIT_FILE_V2:
      return e.getEditReviewModelForBubble(t, n)?.getHumanReviewData()?.status === pg.REQUESTED;
    case ct.WEB_FETCH:
      return e.getWebFetchReviewModelForBubble(t, n)?.getHumanReviewData()?.status === pg.REQUESTED;
    default:
      return !1;
  }
}
function UPS({
  composerDataService: e,
  composerModesService: t,
  experimentService: n,
  toolCallHumanReviewService: i
}, r) {
  const s = {
    pendingActive: !1,
    allowlistActive: !1
  };
  try {
    const o = e.getComposerData(r);
    if (!o || o.editingBubbleId !== void 0 || !Gjt(o)) return s;
    const a = e.getComposerCapability(r, fs.TOOL_FORMER);
    if (!a) return s;
    const c = a.getPendingUserDecisionGroup()();
    if (!e.getIsBlockingUserDecision(r)) return s;
    const l = ymm(c);
    if (!l) return s;
    const u = a.getBubbleIdByToolCallId(l.toolCallId);
    if (!u || !BPS(i, r, u, l.clientSideTool)) return s;
    const h = t.getComposerAutoRun(r.composerId),
      p = t.getComposerFullAutoRun(r.composerId),
      g = n.checkFeatureGate("allowlist_in_ask_every_time_mode", {
        disableExposureLog: !1
      });
    return {
      pendingActive: !0,
      allowlistActive: FPS(i, r, u, l.clientSideTool).length > 0 && !p && (!h && g || h && !p)
    };
  } catch {
    return s;
  }
}
function $PS(e, t) {
  const n = pdh.bindTo(t),
    i = mdh.bindTo(t),
    r = e.invokeFunction(OPS),
    {
      composerDataService: s
    } = r,
    o = kD(a => (sn(() => {
      const c = s.resolveComposerIdToSelected(s.selectedComposerId),
        l = s.getHandleIfLoadedReactive(c);
      if (!l) {
        n.set(!1), i.set(!1);
        return;
      }
      const u = UPS(r, l);
      n.set(u.pendingActive), i.set(u.allowlistActive);
    }), a));
  return en(() => {
    o(), n.reset(), i.reset();
  });
}
one(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), kB(), Tg();
var HPS = Et('<span title="Cloud Agent">'),
  WPS = Et('<span class="composer-animated-title__text composer-animated-title__text--loading make-shine">Loading Chat'),
  GPS = Et("<span>"),
  jPS = Et("<div class=composer-animated-title-container><div class=composer-animated-title__row>"),
  VPS = Et('<span class="composer-animated-title__text composer-animated-title__text--fallback">');
function kmm(e) {
  const {
      showHover: t,
      hideHover: n
    } = SB(500),
    i = He(() => {
      const v = e.title;
      return v && v.startsWith("[WORKTREE] ") ? v.substring(11) : v;
    }),
    [r, s] = $t(""),
    [o, a] = $t(!1),
    [c, l] = $t(void 0),
    [u, h] = $t(!1),
    p = new Set(),
    g = He(() => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1);
  il(() => {
    h(!0);
    const v = i();
    l(v), v && s(v);
  }), sn(() => {
    if (!u()) return;
    const v = i() || "",
      b = yr(() => c());
    if (p.forEach(y => clearTimeout(y)), p.clear(), v) {
      if ((!b || b === "") && v !== "" && !g()) {
        a(!0), s("");
        let y = 0;
        const w = () => {
            if (y < v.length) {
              s(v.substring(0, y + 1)), y++;
              const A = setTimeout(w, uBu);
              p.add(A);
            } else a(!1);
          },
          E = setTimeout(() => {
            w();
          }, 150);
        p.add(E);
      } else s(v), a(!1);
      l(v);
    } else s(""), a(!1), l("");
  }), Rn(() => {
    p.forEach(v => clearTimeout(v)), p.clear();
  });
  const f = () => !!i();
  return (() => {
    var v = jPS(),
      b = v.firstChild;
    return Fe(v, _e(Dt, {
      get when() {
        return e.projectName || e.isSpec;
      },
      get children() {
        return _e(rmm, {
          get projectName() {
            return e.projectName || (e.isSpec ? "Project" : void 0);
          },
          get onClick() {
            return e.onProjectClick;
          }
        });
      }
    }), b), Fe(b, _e(Dt, {
      get when() {
        return e.isBackgroundMode;
      },
      get children() {
        var y = HPS();
        return Dn(() => Ki(y, `${Ft.asClassName(Oe.cloudTwo)} composer-animated-title__cloud`)), y;
      }
    }), null), Fe(b, _e(Dt, {
      get when() {
        return e.isLoading;
      },
      get children() {
        return WPS();
      }
    }), null), Fe(b, _e(Dt, {
      get when() {
        return !e.isLoading;
      },
      get children() {
        return _e(Dt, {
          get when() {
            return f();
          },
          get fallback() {
            return (() => {
              var y = VPS();
              return Fe(y, () => e.fallback || "New Agent"), y;
            })();
          },
          get children() {
            var y = GPS();
            return y.addEventListener("mouseleave", () => n()), y.addEventListener("mouseenter", w => {
              const E = w.currentTarget,
                x = i();
              x && E.scrollWidth > E.clientWidth && t({
                content: x,
                target: E
              });
            }), Fe(y, () => r() || "\xA0"), Dn(() => Ki(y, `composer-animated-title__text ${o() ? "composer-animated-title__text--animating" : ""}`)), y;
          }
        });
      }
    }), null), v;
  })();
}
I(), ti(), we(), ho(), I(), Jt(), Ct(), we(), xXt(), I();
var qPS = "composer-find-all",
  zPS = "composer-find-current",
  wmm = {
    all: qPS,
    current: zPS
  },
  KPS = e => `
:root::highlight(${e.all}) {
	background-color: var(--cursor-bg-search-match);
}
:root::highlight(${e.current}) {
	background-color: var(--cursor-bg-search-match-current);
}
`,
  Cmm = new WeakMap();
function YPS(e, t = wmm) {
  let n = Cmm.get(e);
  n || (n = new Map(), Cmm.set(e, n));
  let i = n.get(t.all);
  if (!i) {
    const s = e.defaultView?.CSSStyleSheet;
    if (!s) return;
    const o = new s();
    o.replaceSync(KPS(t)), i = {
      sheet: o,
      refCount: 0
    }, n.set(t.all, i);
  }
  const r = i;
  return r.refCount === 0 && !e.adoptedStyleSheets.includes(r.sheet) && (e.adoptedStyleSheets = [...e.adoptedStyleSheets, r.sheet]), r.refCount += 1, () => {
    r.refCount -= 1, r.refCount === 0 && (e.adoptedStyleSheets = e.adoptedStyleSheets.filter(s => s !== r.sheet));
  };
}
I(), Lr(), gn(), ii(), Ct(), we(), xXt();
var XPS = 75;
function ZPS(e, t) {
  return e.scopeId === t.scopeId && e.bubbleId === t.bubbleId && e.target === t.target && e.ordinalInTarget === t.ordinalInTarget;
}
function QPS(e) {
  const t = [],
    n = new Map();
  for (const i of [...e].sort((r, s) => r.stableOrder - s.stableOrder)) {
    let r = n.get(i.rowKey);
    r === void 0 && (r = {
      rowKey: i.rowKey,
      units: []
    }, n.set(i.rowKey, r), t.push(r)), r.units.push(i);
  }
  return t;
}
function JPS(e) {
  const t = e.getScopes().flatMap((a, c) => {
      const l = a.placement();
      return l === void 0 ? [] : [{
        scope: a,
        placement: l,
        rows: QPS(a.getUnits()),
        registrationOrder: c
      }];
    }),
    n = new Map(),
    i = [];
  for (const a of t) {
    if (a.placement.kind === "root") {
      i.push(a);
      continue;
    }
    let c = n.get(a.placement.parentScopeId);
    c === void 0 && (c = new Map(), n.set(a.placement.parentScopeId, c));
    let l = c.get(a.placement.ownerRowKey);
    l === void 0 && (l = [], c.set(a.placement.ownerRowKey, l)), l.push({
      plan: a,
      ordinal: a.placement.ordinalInOwner
    });
  }
  i.sort((a, c) => a.registrationOrder - c.registrationOrder);
  for (const a of n.values()) for (const c of a.values()) c.sort((l, u) => l.ordinal - u.ordinal || l.plan.registrationOrder - u.plan.registrationOrder);
  const r = [],
    s = new Set(),
    o = a => {
      if (!s.has(a.scope.scopeId)) {
        s.add(a.scope.scopeId);
        for (const c of a.rows) {
          for (const u of c.units) for (const h of u.bubbleIds) r.push({
            scope: a.scope,
            unit: {
              ...u,
              bubbleIds: [h]
            },
            bubbleId: h
          });
          const l = n.get(a.scope.scopeId)?.get(c.rowKey) ?? [];
          for (const u of l) o(u.plan);
        }
      }
    };
  for (const a of i) o(a);
  return r;
}
async function eLS(e, t, n) {
  const i = JPS(e),
    r = [];
  let s = 0;
  for (; s < i.length;) {
    if (n.isCancellationRequested) return {
      matches: [],
      truncated: !1,
      cancelled: !0
    };
    const o = i[s].scope,
      a = [];
    for (; s < i.length && i[s].scope === o && a.length < cOb;) a.push(i[s]), s++;
    const c = await o.peekTextSegments(a.map(u => u.unit), n);
    if (n.isCancellationRequested) return {
      matches: [],
      truncated: !1,
      cancelled: !0
    };
    const l = new Map();
    for (const u of c) {
      let h = l.get(u.rowKey);
      h === void 0 && (h = new Map(), l.set(u.rowKey, h));
      let p = h.get(u.bubbleId);
      p === void 0 && (p = [], h.set(u.bubbleId, p)), p.push(u);
    }
    for (const u of a) {
      const h = l.get(u.unit.rowKey)?.get(u.bubbleId);
      if (h === void 0) continue;
      const p = new Map();
      for (const g of h) {
        const f = p.get(g.target) ?? 0,
          v = WQt - r.length,
          b = _8n(g.text, t.value, t.options, v);
        for (const y of b) r.push({
          scopeId: o.scopeId,
          composerId: o.composerId,
          rowKey: u.unit.rowKey,
          bubbleId: u.bubbleId,
          expansion: u.unit.expansion,
          target: g.target,
          start: y.start,
          end: y.end,
          ordinalInTarget: f + y.matchIndex,
          globalOrdinal: r.length,
          matchText: y.matchText
        });
        if (p.set(g.target, f + b.length), r.length >= WQt) return {
          matches: r,
          truncated: !0,
          cancelled: !1
        };
      }
    }
  }
  return {
    matches: r,
    truncated: !1,
    cancelled: !1
  };
}
function tLS(e) {
  const t = new We(),
    n = t.add(new be()),
    i = t.add(new be()),
    r = t.add(new be()),
    s = t.add(new be()),
    o = t.add(new bg(XPS));
  let a = 0,
    c = 0,
    l,
    u,
    h,
    p,
    g,
    f = !1;
  const v = () => {
      p?.cancel(), p?.dispose(), p = void 0;
    },
    b = () => {
      g?.cancel(), g?.dispose(), g = void 0;
    },
    y = L => {
      l = L, e.registry.setSearchActive(L !== void 0);
    },
    w = L => !f && c === L,
    E = (L, O) => {
      const F = L.matches[O];
      if (F === void 0) return !1;
      const H = e.registry.getScope(F.scopeId);
      if (H === void 0) return !1;
      b(), c++;
      const B = c,
        G = new So();
      return g = G, H.reveal(F, G.token, L.query).then(j => {
        !j.ok || G.token.isCancellationRequested || !w(B) || r.fire({
          generation: a,
          navigationToken: B,
          query: L.query,
          match: F,
          reveal: j
        });
      }).catch(Vr), !0;
    },
    x = (L, O) => {
      if (f) return;
      if (L.value.length === 0) {
        D();
        return;
      }
      a++, O || c++, v(), O || (b(), u = void 0, h = void 0);
      const F = {
        value: L.value,
        options: {
          isRegex: L.options.isRegex,
          isCaseSensitive: L.options.isCaseSensitive,
          isWholeWord: L.options.isWholeWord
        }
      };
      y(F);
      const H = a;
      O && u !== void 0 && (u = {
        ...u,
        generation: H,
        query: F
      }), n.fire(), o.trigger(async () => {
        if (f || a !== H) return;
        const B = new So();
        p = B;
        try {
          const G = await eLS(e.registry, F, B.token);
          if (G.cancelled || B.token.isCancellationRequested || f || a !== H) return;
          const j = h,
            q = j === void 0 ? -1 : G.matches.findIndex(Z => ZPS(Z, j)),
            z = G.matches.length === 0 ? -1 : q >= 0 ? q : 0,
            Y = {
              generation: H,
              query: F,
              matches: G.matches,
              currentIndex: z,
              truncated: G.truncated
            };
          u = Y, h = Y.matches[z], i.fire(Y), O && z < 0 ? b() : z >= 0 && (!O || q < 0) && E(Y, z);
        } finally {
          p === B && (p = void 0), B.dispose();
        }
      }).catch(Vr);
    },
    A = L => {
      x(L, !1);
    },
    M = L => {
      const O = u;
      if (O === void 0 || O.matches.length === 0) return;
      const F = L === "previous" ? O.currentIndex <= 0 ? O.matches.length - 1 : O.currentIndex - 1 : O.currentIndex >= O.matches.length - 1 ? 0 : O.currentIndex + 1,
        H = {
          ...O,
          currentIndex: F
        },
        B = H.matches[F];
      B === void 0 || e.registry.getScope(B.scopeId) === void 0 || (u = H, h = B, i.fire(H), E(H, F));
    },
    D = () => {
      f || (a++, c++, v(), b(), o.cancel(), y(void 0), u = void 0, h = void 0, s.fire());
    };
  return t.add(e.registry.onDidChangeScopes(() => {
    l !== void 0 && x(l, !0);
  })), {
    onDidStartSearch: n.event,
    onDidChangeSnapshot: i.event,
    onDidRevealMatch: r.event,
    onDidStopFind: s.event,
    startSearch: A,
    navigate: M,
    stop: D,
    async getResultCount() {
      const L = u;
      if (!(L === void 0 || L.matches.length === 0)) return {
        resultIndex: Math.max(L.currentIndex, 0),
        resultCount: L.matches.length
      };
    },
    getSnapshot() {
      return u;
    },
    dispose() {
      f || (v(), b(), y(void 0), f = !0, t.dispose());
    }
  };
}
var nLS = Object.freeze({
    visible: !1,
    focusRequest: 0,
    query: "",
    options: Object.freeze({
      isRegex: !1,
      isCaseSensitive: !1,
      isWholeWord: !1
    }),
    resultIndex: -1,
    resultCount: 0,
    truncated: !1,
    resultPending: !1
  }),
  iLS = ".composer-messages-container, .composer-messages, .conversation-container, [data-composer-messages]",
  rLS = `.composer-messages-standalone-sidecar-host, [${dOb}]`;
function sLS(e) {
  const t = e.ownerDocument?.defaultView;
  return t != null && e instanceof t.Element;
}
var Tmm = new Set(["auto", "scroll"]);
function oLS(e, t) {
  const n = Ii(e);
  for (let i = e.parentElement; i !== null; i = i.parentElement) {
    const r = n.getComputedStyle(i),
      s = Tmm.has(r.overflowY) && i.scrollHeight > i.clientHeight,
      o = Tmm.has(r.overflowX) && i.scrollWidth > i.clientWidth;
    if (!s && !o) continue;
    const a = t.getBoundingClientRect(),
      c = a.height > 0 ? a : e.getBoundingClientRect(),
      l = i.getBoundingClientRect();
    s && (i.scrollTop += c.top - l.top - (i.clientHeight - c.height) / 2), o && (i.scrollLeft += c.left - l.left - (i.clientWidth - c.width) / 2);
  }
}
function aLS(e, t) {
  const n = sLS(t.startContainer) ? t.startContainer : t.startContainer.parentElement,
    i = n?.closest(".virtualized-composer-messages-scroll-container");
  if (!i) {
    n && oLS(n, t);
    return;
  }
  if (!e.contains(i)) return;
  const r = i.getBoundingClientRect(),
    s = t.getBoundingClientRect(),
    o = s.height > 0 ? s : n?.getBoundingClientRect();
  if (!o) return;
  const c = o.top - r.top + i.scrollTop - i.clientHeight / 2 + o.height / 2,
    l = Math.max(0, i.scrollHeight - i.clientHeight),
    u = Math.max(0, Math.min(c, l));
  if (xQy(i, u)) return i;
}
function cLS(e, t) {
  return e.scopeId === t.scopeId && e.bubbleId === t.bubbleId && e.target === t.target && e.ordinalInTarget === t.ordinalInTarget;
}