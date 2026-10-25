function pTw(t) {
  const {
      entries: e,
      archivedEntries: n,
      menuId: i,
      onArchiveEntry: r,
      onClose: s,
      onFindWithAgent: o,
      onOpenEntry: a,
      onRestoreEntry: l,
      onTogglePinnedEntry: c,
      onShowEntryActions: u
    } = t,
    {
      isOpen: d,
      setActiveIndex: h
    } = Cl.useContext(),
    [p, f] = OFi(() => Date.now()),
    [g, _] = OFi(""),
    b = g.trim(),
    y = b.toLowerCase(),
    [S, k] = OFi(!1),
    [w, T] = OFi({
      query: y,
      visibleEntryCount: OBe,
      visibleArchivedEntryCount: OBe
    }),
    I = F1v(!1),
    A = F1v(null),
    P = w.query === y ? w.visibleEntryCount : OBe,
    M = w.query === y ? w.visibleArchivedEntryCount : OBe;
  O1v(() => {
    const ae = window.setInterval(() => {
      f(Date.now());
    }, 6e4);
    return () => window.clearInterval(ae);
  }, []), O1v(() => {
    const ae = I.current;
    I.current = d, !ae && d && queueMicrotask(() => {
      h(null), k(!1), T({
        query: y,
        visibleEntryCount: OBe,
        visibleArchivedEntryCount: OBe
      }), A.current?.focus();
    });
  }, [d, y, h]);
  const N = b.length > 0,
    O = POn(() => y.length === 0 ? e : e.filter(ae => ae.searchText.includes(y)), [e, y]),
    U = POn(() => y.length === 0 ? n : n.filter(ae => ae.searchText.includes(y)), [n, y]),
    j = U.length > 0 || y.length === 0,
    $ = S,
    H = y.length > 0 && U.length > 0 ? `Archived (${U.length})` : "Archived",
    W = POn(() => O.slice(0, P), [O, P]),
    z = POn(() => U.slice(0, M), [U, M]),
    K = O.length > P,
    G = U.length > M,
    Y = O.length === 0 && U.length === 0 && !N,
    Q = NDe(ae => {
      _(ae.currentTarget.value), h(null);
    }, [h]),
    X = NDe(ae => {
      ae.stopPropagation();
    }, []),
    ee = NDe(ae => {
      if (ae.key === "Escape") {
        ae.preventDefault(), ae.stopPropagation(), s();
        return;
      }
      ae.key === "ArrowDown" || ae.key === "ArrowUp" || ae.stopPropagation();
    }, [s]),
    te = NDe(() => {
      N && o(b);
    }, [o, N, b]),
    ie = NDe(() => {
      k(ae => !ae);
    }, []),
    re = NDe(() => {
      T(ae => ({
        query: y,
        visibleEntryCount: (ae.query === y ? ae.visibleEntryCount : OBe) + MJt,
        visibleArchivedEntryCount: ae.query === y ? ae.visibleArchivedEntryCount : OBe
      }));
    }, [y]),
    se = NDe(() => {
      T(ae => ({
        query: y,
        visibleEntryCount: ae.query === y ? ae.visibleEntryCount : OBe,
        visibleArchivedEntryCount: (ae.query === y ? ae.visibleArchivedEntryCount : OBe) + MJt
      }));
    }, [y]),
    oe = NDe((ae, de) => {
      const ue = [];
      let pe;
      for (const me of ae) {
        const fe = hTw(me.timestamp, p),
          be = de?.treatPinnedAsSeparateTopGroup && me.isPinned,
          ge = de?.disableDateGrouping || be ? void 0 : fe,
          _e = de?.disableDateGrouping ? "__flat__" : be ? "__pinned__" : fe,
          Ee = {
            ...me,
            handleStateActionClick: ye => {
              ye.preventDefault(), ye.stopPropagation(), me.isArchived ? l(me.id) : r(me.id);
            },
            handlePinActionClick: ye => {
              ye.preventDefault(), ye.stopPropagation(), c(me.id);
            },
            handleActionsClick: ye => {
              ye.preventDefault(), ye.stopPropagation(), u(me.id, {
                x: ye.clientX,
                y: ye.clientY
              });
            },
            handleSelect: () => {
              a(me.id), s();
            },
            key: `${_e}:${me.id}`
          };
        _e !== pe ? (ue.push({
          entries: [Ee],
          groupKey: _e,
          label: ge
        }), pe = _e) : ue[ue.length - 1]?.entries.push(Ee);
      }
      return ue;
    }, [p, r, s, a, l, c, u]),
    le = POn(() => oe(W, {
      treatPinnedAsSeparateTopGroup: !0
    }), [oe, W]),
    ce = POn(() => oe(z, {
      disableDateGrouping: !0
    }), [oe, z]);
  return MOn("div", {
    className: "compact-agent-history-react-menu-content",
    id: i,
    children: [ZT("li", {
      className: "compact-agent-history-search-row",
      "data-component": "menu-search-row",
      role: "none",
      children: ZT("input", {
        "aria-label": "Search agents",
        className: "compact-agent-history-search-input",
        onChange: Q,
        onClick: X,
        onKeyDown: ee,
        placeholder: "Search Agents...",
        ref: A,
        type: "text",
        value: g
      })
    }), Y ? ZT(Cl.EmptyState, {
      children: "No matching agents"
    }) : MOn(B1v, {
      children: [le.map((ae, de) => ZT(Cl.Section, {
        noDivider: de === 0,
        title: ae.label,
        children: ae.entries.map(ue => ZT(Cl.Item, {
          closeOnSelect: !1,
          label: ue.label,
          leading: ue.showSpinner ? ZT("span", {
            className: "codicon codicon-loading codicon-modifier-spin"
          }) : ue.isPinned ? ZT(U1v, {
            onTogglePinned: ue.handlePinActionClick
          }) : ZT("span", {
            className: ni.asClassName(ue.icon)
          }),
          onSelect: ue.handleSelect,
          trailing: MOn("div", {
            className: "compact-agent-history-react-menu-actions",
            children: [ZT("button", {
              "aria-label": "More actions",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ue.handleActionsClick,
              title: "More actions",
              type: "button",
              children: ZT("span", {
                className: ni.asClassName(yt.ellipsisTwo)
              })
            }), ue.canTogglePin && !ue.isPinned ? ZT("button", {
              "aria-label": ue.isPinned ? "Unpin" : "Pin",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ue.handlePinActionClick,
              title: ue.isPinned ? "Unpin" : "Pin",
              type: "button",
              children: ZT("span", {
                className: ni.asClassName(yt.pinned)
              })
            }) : null, ZT("button", {
              "aria-label": ue.isArchived ? "Restore" : "Archive",
              className: "compact-agent-history-react-menu-action-button",
              onClick: ue.handleStateActionClick,
              title: ue.isArchived ? "Restore" : "Archive",
              type: "button",
              children: ZT("span", {
                className: ni.asClassName(ue.isArchived ? yt.refresh : yt.archive)
              })
            })]
          }),
          children: ZT("span", {
            className: "compact-agent-history-react-menu-label",
            "data-selected": ue.isSelected ? "true" : "false",
            children: ue.label
          })
        }, ue.key))
      }, ae.groupKey)), K ? ZT(Cl.Section, {
        noDivider: le.length === 0,
        children: ZT(Cl.Item, {
          closeOnSelect: !1,
          ignoreSearch: !0,
          label: `Show ${Math.min(O.length - P, MJt)} more`,
          onSelect: re,
          variant: "muted",
          children: `Show ${Math.min(O.length - P, MJt)} more`
        })
      }) : null]
    }), j ? MOn(Cl.Section, {
      noDivider: le.length === 0,
      children: [ZT(Cl.Item, {
        closeOnSelect: !1,
        ignoreSearch: !0,
        label: H,
        leading: ZT("span", {
          className: ni.asClassName($ ? yt.chevronDown : yt.chevronRight)
        }),
        onSelect: ie,
        variant: "muted",
        children: H
      }), $ ? MOn(B1v, {
        children: [ce.map(ae => ZT(Cl.Section, {
          noDivider: !0,
          title: ae.label,
          children: ae.entries.map(de => ZT(Cl.Item, {
            closeOnSelect: !1,
            label: de.label,
            leading: de.showSpinner ? ZT("span", {
              className: "codicon codicon-loading codicon-modifier-spin"
            }) : de.isPinned ? ZT(U1v, {
              onTogglePinned: de.handlePinActionClick
            }) : ZT("span", {
              className: ni.asClassName(de.icon)
            }),
            onSelect: de.handleSelect,
            trailing: MOn("div", {
              className: "compact-agent-history-react-menu-actions",
              children: [ZT("button", {
                "aria-label": "More actions",
                className: "compact-agent-history-react-menu-action-button",
                onClick: de.handleActionsClick,
                title: "More actions",
                type: "button",
                children: ZT("span", {
                  className: ni.asClassName(yt.ellipsisTwo)
                })
              }), de.canTogglePin && !de.isPinned ? ZT("button", {
                "aria-label": de.isPinned ? "Unpin" : "Pin",
                className: "compact-agent-history-react-menu-action-button",
                onClick: de.handlePinActionClick,
                title: de.isPinned ? "Unpin" : "Pin",
                type: "button",
                children: ZT("span", {
                  className: ni.asClassName(yt.pinned)
                })
              }) : null, ZT("button", {
                "aria-label": "Restore",
                className: "compact-agent-history-react-menu-action-button",
                onClick: de.handleStateActionClick,
                title: "Restore",
                type: "button",
                children: ZT("span", {
                  className: ni.asClassName(yt.refresh)
                })
              })]
            }),
            children: ZT("span", {
              className: "compact-agent-history-react-menu-label",
              "data-selected": de.isSelected ? "true" : "false",
              children: de.label
            })
          }, de.key))
        }, `archived:${ae.groupKey}`)), G ? ZT(Cl.Section, {
          noDivider: !0,
          children: ZT(Cl.Item, {
            closeOnSelect: !1,
            ignoreSearch: !0,
            label: `Show ${Math.min(U.length - M, MJt)} more`,
            onSelect: se,
            variant: "muted",
            children: `Show ${Math.min(U.length - M, MJt)} more`
          })
        }) : null]
      }) : null]
    }) : null, N ? ZT(Cl.Section, {
      noDivider: O.length === 0 && !j,
      children: ZT(Cl.Item, {
        closeOnSelect: !1,
        ignoreSearch: !0,
        label: "Find with Agent",
        leading: ZT("span", {
          className: ni.asClassName(yt.search)
        }),
        onSelect: te,
        children: "Find with Agent"
      })
    }) : null]
  });
}
function mTw(t) {
  const {
      entries: e,
      archivedEntries: n,
      menuId: i,
      onArchiveEntry: r,
      onClose: s,
      onFindWithAgent: o,
      onOpenEntry: a,
      onRestoreEntry: l,
      onTogglePinnedEntry: c,
      onShowEntryActions: u,
      openPoint: d
    } = t,
    h = NDe(p => {
      p || s();
    }, [s]);
  return ZT(T9a, {
    closeOnSelect: !1,
    onOpenChange: h,
    open: d,
    virtualFocus: !0,
    children: ZT(Cl.Content, {
      "aria-label": "Agent history",
      backdrop: !1,
      className: "ui-model-picker__menu composer-history-hover-menu",
      maxHeight: "min(48vh, 420px)",
      size: "sm",
      width: 252,
      children: ZT(pTw, {
        archivedEntries: n,
        entries: e,
        menuId: i,
        onArchiveEntry: r,
        onClose: s,
        onFindWithAgent: o,
        onOpenEntry: a,
        onRestoreEntry: l,
        onShowEntryActions: u,
        onTogglePinnedEntry: c
      })
    })
  });
}
var OBe,
  MJt,
  fTw = L({
    "CompactAgentHistoryHoverMenu.react.js"() {
      "use strict";

      E(), Rt(), vs(), na(), OBe = 20, MJt = 20;
    }
  }),
  gTw = L({
    "CompactAgentHistoryHoverPane.css"() {}
  });
function vTw(t) {
  const e = as(),
    n = vt(() => e.composerDataService.selectedComposerId),
    i = vt(() => {
      const U = t.sourceComposerId;
      return U ? e.composerViewsService.getEditorGroupForComposer(U) : void 0;
    }),
    [r] = c7(e.storageService, "pinnedComposers"),
    [s] = lBe(yQl, []),
    o = vt(() => _Ql(s())),
    a = U => {
      try {
        const j = e.composerDataService.loadedComposers.byId[U];
        return !j || j.status !== "generating" ? !1 : j.fullConversationHeadersOnly.some($ => $.type === qr.HUMAN);
      } catch {
        return !1;
      }
    },
    l = vt(() => {
      const U = e.composerDataService.allComposersData.allComposers || [],
        j = o(),
        $ = U.filter(H => !H.isSpec && !H.isProject && !H.isEphemeral).filter(H => !H.isArchived).filter(H => !qV(H) && !H.isBestOfNSubcomposer).filter(H => RRt(j, QRs(H))).filter(H => H.name || H.isDraft || a(H.composerId));
      return cTw($, e.backgroundComposerDataService).sort((H, W) => (W.lastUpdatedAt ?? W.createdAt ?? 0) - (H.lastUpdatedAt ?? H.createdAt ?? 0));
    }),
    c = vt(() => {
      const U = e.composerDataService.allComposersData.allComposers || [],
        j = o();
      return U.filter(H => !H.isSpec && !H.isProject && !H.isEphemeral).filter(H => H.isArchived).filter(H => !qV(H) && !H.isBestOfNSubcomposer).filter(H => RRt(j, QRs(H))).filter(H => H.name || H.isDraft || a(H.composerId)).sort((H, W) => (W.lastUpdatedAt ?? W.createdAt ?? 0) - (H.lastUpdatedAt ?? H.createdAt ?? 0));
    }),
    u = vt(() => RRt(o(), "cloud") ? wQl(e.backgroundComposerDataService, e.composerDataService).filter(U => !U.isArchived) : []),
    d = vt(() => RRt(o(), "cloud") ? wQl(e.backgroundComposerDataService, e.composerDataService).filter(U => U.isArchived) : []),
    h = vt(() => {
      const U = r(),
        j = l().map(W => ({
          kind: "composer",
          composer: W,
          timestamp: W.lastUpdatedAt ?? W.createdAt ?? 0
        })),
        $ = u().map(W => ({
          kind: "background",
          backgroundComposer: W,
          timestamp: W.updatedAt ?? W.createdAt ?? 0
        })),
        H = W => W.kind === "composer" && VYr(U, W.composer) ? 0 : 1;
      return [...j, ...$].sort((W, z) => {
        const K = H(W) - H(z);
        return K !== 0 ? K : z.timestamp - W.timestamp;
      });
    }),
    p = vt(() => {
      const U = c().map($ => ({
          kind: "composer",
          composer: $,
          timestamp: $.lastUpdatedAt ?? $.createdAt ?? 0
        })),
        j = d().map($ => ({
          kind: "background",
          backgroundComposer: $,
          timestamp: $.updatedAt ?? $.createdAt ?? 0
        }));
      return [...U, ...j].sort(($, H) => H.timestamp - $.timestamp);
    }),
    f = U => {
      if (U.kind === "composer") {
        if (U.composer.isDraft) {
          const j = U.composer.subtitle?.trim() ?? "";
          return j.length > 0 ? `Draft: ${j}` : "Draft";
        }
        return U.composer.name || "New Agent";
      }
      return U.backgroundComposer.name || "Cloud Agent";
    },
    g = U => U.kind === "composer" ? e.composerDataService.loadedComposers.byId[U.composer.composerId]?.status === "generating" : U.backgroundComposer.status === Io.RUNNING || U.backgroundComposer.status === Io.CREATING,
    _ = U => g(U) ? {
      spinner: !0
    } : U.kind === "background" ? {
      spinner: !1,
      codicon: yt.cloudTwo
    } : U.composer.createdFromBackgroundAgent?.bcId ? {
      spinner: !1,
      codicon: yt.cloudTwo
    } : U.composer.isWorktree ? {
      spinner: !1,
      codicon: yt.gitBranch
    } : {
      spinner: !1,
      codicon: U2g({
        isBlocked: !1,
        isGenerating: !1,
        isDraft: (U.kind === "composer" && U.composer.isDraft) ?? !1,
        isArchived: !1
      })
    },
    b = (U, j) => {
      if (U.kind === "composer") return j === U.composer.composerId;
      const $ = e.agentLayoutService.getActiveComposer();
      return $?.type === "background" && $.id === U.backgroundComposer.bcId;
    },
    y = async U => {
      if (U.kind === "composer") {
        await e.agentLayoutService.openComposer({
          type: "local",
          id: U.composer.composerId,
          openInNewTab: !0,
          transient: !0,
          targetGroup: i()
        });
        return;
      }
      await e.agentLayoutService.openComposer({
        type: "background",
        id: U.backgroundComposer.bcId
      });
    },
    S = async U => {
      const j = Date.now();
      if (U.kind === "composer") {
        const W = U.composer.composerId;
        e.composerService.cancelChat(W), e.composerDataService.setAllComposersData("allComposers", z => z.composerId === W, {
          isArchived: !0,
          lastUpdatedAt: j
        });
        return;
      }
      const $ = e.agentLayoutService.getActiveComposer(),
        H = $?.type === "background" && $.id === U.backgroundComposer.bcId;
      await e.agentLayoutService.archiveOrUnarchiveBackgroundComposer(U.backgroundComposer.bcId, !0, H);
    },
    k = async U => {
      const j = Date.now();
      if (U.kind === "composer") {
        e.composerDataService.setAllComposersData("allComposers", $ => $.composerId === U.composer.composerId, {
          isArchived: !1,
          lastUpdatedAt: j
        });
        return;
      }
      await e.agentLayoutService.archiveOrUnarchiveBackgroundComposer(U.backgroundComposer.bcId, !1, !1);
    },
    w = async U => {
      const j = e.quickInputService.createInputBox();
      j.placeholder = "Enter new name", j.value = U.name || "Cloud Agent", j.show();
      const $ = async () => {
          try {
            const z = j.value.trim();
            z && (await e.backgroundComposerService.renameBackgroundComposer(U.bcId, z));
          } finally {
            j.hide();
          }
        },
        H = j.onDidAccept($),
        W = j.onDidHide(() => {
          H.dispose(), W.dispose(), j.dispose();
        });
    },
    T = U => {
      if (U.kind === "composer") {
        const j = ROn(e, U.composer, {
          targetGroup: i()
        }).filter($ => $.id !== "duplicate-composer" && $.id !== "mark-as-unread");
        return U.composer.isArchived ? [{
          id: "restore-composer",
          label: "Restore",
          enabled: !0,
          class: "",
          tooltip: "Restore chat",
          run: async () => {
            await k(U);
          }
        }, new Qh(), ...j] : j;
      }
      return [{
        id: "rename-background-composer",
        label: "Rename",
        enabled: !0,
        class: "",
        tooltip: "Rename cloud agent",
        run: async () => {
          await w(U.backgroundComposer);
        }
      }, new Qh(), {
        id: U.backgroundComposer.isArchived ? "restore-background-composer" : "archive-background-composer",
        label: U.backgroundComposer.isArchived ? "Restore" : "Archive",
        enabled: !0,
        class: "",
        tooltip: U.backgroundComposer.isArchived ? "Restore cloud agent" : "Archive cloud agent",
        run: async () => {
          U.backgroundComposer.isArchived ? await k(U) : await S(U);
        }
      }];
    },
    I = U => U.kind === "composer" ? `local:${U.composer.composerId}` : `background:${U.backgroundComposer.bcId}`,
    A = vt(() => {
      const U = new Map();
      for (const j of h()) U.set(I(j), j);
      for (const j of p()) U.set(I(j), j);
      return U;
    }),
    P = (U, j) => {
      const $ = A().get(U);
      if (!$) return;
      const H = T($);
      H.length !== 0 && e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: j.x,
          y: j.y + 4,
          width: 0,
          height: 0
        }),
        getActions: () => H,
        domForShadowRoot: bE().body
      });
    },
    M = U => {
      const j = U.trim();
      j.length !== 0 && (e.analyticsService.trackEvent("unified_sidebar.find_with_agent_clicked"), t.closeHistoryMenu(), e.composerService.createComposer({
        partialState: {
          text: uTw(j),
          unifiedMode: "agent"
        },
        autoSubmit: !0
      }));
    },
    N = vt(() => {
      const U = r(),
        j = n();
      return h().map($ => {
        const H = _($),
          W = f($),
          z = $.kind === "composer" ? $.composer.subtitle ?? "" : "",
          K = $.kind === "composer" && VYr(U, $.composer);
        return {
          id: I($),
          label: W,
          searchText: `${W} ${z}`.toLowerCase(),
          timestamp: $.timestamp,
          isArchived: !1,
          canTogglePin: $.kind === "composer" && !qV($.composer) && !$.composer.isBestOfNSubcomposer,
          isPinned: K,
          isSelected: b($, j),
          showSpinner: H.spinner,
          icon: K ? yt.pinned : H.codicon ?? yt.check
        };
      });
    }),
    O = vt(() => {
      const U = n();
      return p().map(j => {
        const $ = _(j),
          H = f(j),
          W = j.kind === "composer" ? j.composer.subtitle ?? "" : "";
        return {
          id: I(j),
          label: H,
          searchText: `${H} ${W}`.toLowerCase(),
          timestamp: j.timestamp,
          isArchived: !0,
          canTogglePin: !1,
          isPinned: !1,
          isSelected: b(j, U),
          showSpinner: $.spinner,
          icon: $.codicon ?? yt.check
        };
      });
    });
  return Ie(FV, {
    reactComponent: mTw,
    get reactProps() {
      return {
        openPoint: t.position,
        menuId: t.menuId,
        entries: N(),
        archivedEntries: O(),
        onClose: t.closeHistoryMenu,
        onFindWithAgent: M,
        onOpenEntry: U => {
          const j = A().get(U);
          j && y(j);
        },
        onArchiveEntry: U => {
          const j = A().get(U);
          j && S(j);
        },
        onRestoreEntry: U => {
          const j = A().get(U);
          j && k(j);
        },
        onTogglePinnedEntry: U => {
          const j = A().get(U);
          if (j?.kind !== "composer") return;
          ROn(e, j.composer, {
            targetGroup: i()
          }).find(H => H.id === "pin-composer" || H.id === "unpin-composer")?.run();
        },
        onShowEntryActions: P
      };
    },
    get portalRoot() {
      return e.portalElement;
    }
  });
}
var _Tw = L({
  "CompactAgentHistoryHoverPane.js"() {
    "use strict";

    E(), ut(), _i(), Hu(), ju(), qn(), gu(), vs(), Ble(), Pw(), Vo(), lNn(), SQl(), tDe(), gLl(), L1v(), TFe(), dTw(), fTw(), gTw(), IRs();
  }
});
function j1v(t) {
  const e = as();
  return () => {
    const n = t.composerDataHandle().data,
      i = t.tabComposerId?.() ?? n.composerId,
      r = !!n?.gitWorktree?.worktreePath,
      s = Vzt.getValue(e.contextKeyService) ?? !1,
      o = e.contextKeyService.getContextKeyValue(Sm.key) ?? !1,
      a = vfn ? !0 : o,
      l = d => e.commandService.executeCommand(d, i),
      c = d => e.commandService.executeCommand(d),
      u = d => e.analyticsService.trackEvent("feature_usage.ui_action_invoked", {
        feature: "worktrees",
        actionId: d
      });
    return [...(r ? [Cf({
      id: "composer.copyWorktreePath",
      label: "Copy worktree path",
      enabled: !0,
      run: async () => {
        u("composer.copyWorktreePath");
        const d = n.gitWorktree.worktreePath;
        await e.clipboardService.writeText(d);
      }
    }), Cf({
      id: "composer.openTerminalInWorktree",
      label: "Open terminal in worktree",
      enabled: !0,
      run: () => c("composer.openTerminalInWorktree")
    }), Cf({
      id: "composer.openNewWindowInWorktree",
      label: "Open new window in worktree",
      enabled: !0,
      run: () => {
        u("composer.openNewWindowInWorktree");
        const d = n.gitWorktree.worktreePath;
        return e.hostService.openWindow([{
          folderUri: st.file(d)
        }], {
          forceNewWindow: !0
        });
      }
    }), new Qh()] : []), Cf({
      id: aEn,
      label: "Export Transcript",
      enabled: !0,
      run: () => l(aEn)
    }), ...(s ? [Cf({
      id: ZGt,
      label: "Share Transcript",
      enabled: !0,
      run: () => l(ZGt)
    })] : []), Cf({
      id: lEn,
      label: "Copy Request ID",
      enabled: !0,
      run: () => e.commandService.executeCommand(lEn, {
        kind: "composerId",
        composerId: i
      })
    }), Cf({
      id: zki,
      label: "Give Feedback",
      enabled: !0,
      run: () => l(zki)
    }), ...(a ? [new Qh(), Cf({
      id: "composer.openPromptQuality",
      label: "Open in Prompt Quality",
      enabled: !0,
      run: () => l("composer.openPromptQuality")
    }), Cf({
      id: "composer.openInDatadog",
      label: "Open in Datadog",
      enabled: !0,
      run: () => {
        const d = n.latestChatGenerationUUID;
        if (d) {
          const h = `http://go/logs/${d}`;
          e.openerService.open(h, {
            openExternal: !0
          });
        }
      }
    }), Cf({
      id: vEn,
      label: "Export Chat (Developer)",
      enabled: !0,
      run: () => l(vEn)
    })] : [])];
  };
}
var $1v = L({
  "useComposerContextMenuActions.js"() {
    "use strict";

    E(), _i(), gu(), Sn(), A_(), MTt(), Vo(), Bg();
  }
});
function bTw(t, e) {
  const i = as().composerDataService,
    r = Hp();
  r.set(ZRs, null);
  const s = ja(r, ZRs),
    o = a => {
      r.set(ZRs, a);
    };
  return jn(() => {
    const a = e?.();
    if (a) {
      o(a.data.hasLoaded ? a : null);
      return;
    }
    const l = t(),
      c = i.getHandleIfLoadedReactive(l);
    if (c && c.data.hasLoaded) {
      o(c);
      return;
    }
    i.getComposerHandleById(l).then(u => {
      t() === l && (u && u.data.hasLoaded ? o(u) : o(null));
    });
  }), s;
}
var ZRs,
  yTw = L({
    "useForceModeComposerHandle.js"() {
      "use strict";

      E(), Fm(), _i(), Vo(), o_(), ZRs = ys(null);
    }
  });
function H1v(t) {
  return G1v.has(t);
}
function W1v(t) {
  const e = t.filter(n => H1v(n.clientSideTool));
  return e.length > 0 ? e[e.length - 1] : void 0;
}
var G1v,
  q1v = L({
    "pendingToolKeybindingAllowlist.js"() {
      "use strict";

      E(), Lu(), G1v = new Set([St.RUN_TERMINAL_COMMAND_V2, St.MCP, St.CALL_MCP_TOOL, St.WEB_FETCH, St.WEB_SEARCH, St.EDIT_FILE_V2, St.DELETE_FILE]);
    }
  });
function STw(t) {
  return {
    composerDataService: t.get(no),
    composerModesService: t.get(hk),
    experimentService: t.get(Pr),
    toolCallHumanReviewService: t.get(TX)
  };
}
function z1v(t) {
  return t === St.CALL_MCP_TOOL ? St.MCP : t;
}
function kTw(t, e, n, i) {
  switch (z1v(i)) {
    case St.RUN_TERMINAL_COMMAND_V2:
      return t.getTerminalReviewModelForBubble(e, n)?.getHumanReviewData()?.candidatesForAllowlist ?? [];
    case St.MCP:
    case St.CALL_MCP_TOOL:
      return t.getMCPReviewModelForBubble(e, n)?.getHumanReviewData()?.candidatesForAllowlist ?? [];
    case St.EDIT_FILE_V2:
    case St.WEB_FETCH:
      return [];
    default:
      return [];
  }
}
function wTw(t, e, n, i) {
  const r = z1v(i),
    s = aXl(r);
  if (!s) return !1;
  if (!s.usesReviewModel) return !0;
  switch (r) {
    case St.RUN_TERMINAL_COMMAND_V2:
      return t.getTerminalReviewModelForBubble(e, n)?.getHumanReviewData()?.status === fv.REQUESTED;
    case St.MCP:
    case St.CALL_MCP_TOOL:
      return t.getMCPReviewModelForBubble(e, n)?.getHumanReviewData()?.status === fv.REQUESTED;
    case St.EDIT_FILE_V2:
      return t.getEditReviewModelForBubble(e, n)?.getHumanReviewData()?.status === fv.REQUESTED;
    case St.WEB_FETCH:
      return t.getWebFetchReviewModelForBubble(e, n)?.getHumanReviewData()?.status === fv.REQUESTED;
    default:
      return !1;
  }
}
function V1v({
  composerDataService: t,
  composerModesService: e,
  experimentService: n,
  toolCallHumanReviewService: i
}, r) {
  const s = {
    pendingActive: !1,
    allowlistActive: !1
  };
  try {
    const o = t.getComposerData(r);
    if (!o || o.editingBubbleId !== void 0 || !qIn(o)) return s;
    const a = t.getComposerCapability(r, lo.TOOL_FORMER);
    if (!a) return s;
    const l = a.getPendingUserDecisionGroup()();
    if (!t.getIsBlockingUserDecision(r)) return s;
    const c = W1v(l);
    if (!c) return s;
    const u = a.getBubbleIdByToolCallId(c.toolCallId);
    if (!u || !wTw(i, r, u, c.clientSideTool)) return s;
    const d = e.getComposerAutoRun(r.composerId),
      h = e.getComposerFullAutoRun(r.composerId),
      p = n.checkFeatureGate("allowlist_in_ask_every_time_mode", {
        disableExposureLog: !1
      });
    return {
      pendingActive: !0,
      allowlistActive: kTw(i, r, u, c.clientSideTool).length > 0 && !h && (!d && p || d && !h)
    };
  } catch {
    return s;
  }
}
function CTw(t, e) {
  const n = rrf.bindTo(e),
    i = srf.bindTo(e),
    r = t.invokeFunction(STw),
    {
      composerDataService: s
    } = r,
    o = Mx(a => (jn(() => {
      const l = s.resolveComposerIdToSelected(s.selectedComposerId),
        c = s.getHandleIfLoadedReactive(l);
      if (!c) {
        n.set(!1), i.set(!1);
        return;
      }
      const u = V1v(r, c);
      n.set(u.pendingActive), i.set(u.allowlistActive);
    }), a));
  return On(() => {
    o(), n.reset(), i.reset();
  });
}
var K1v = L({
  "shellToolKeybindingContext.js"() {
    "use strict";

    E(), Ve(), _i(), og(), Lu(), bs(), F4(), Hl(), ME(), hRs(), q1v(), Pie(), KI();
  }
});
function Y1v(t) {
  const {
      showHover: e,
      hideHover: n
    } = OF(500),
    i = vt(() => {
      const g = t.title;
      return g && g.startsWith("[WORKTREE] ") ? g.substring(11) : g;
    }),
    [r, s] = Yt(""),
    [o, a] = Yt(!1),
    [l, c] = Yt(void 0),
    [u, d] = Yt(!1),
    h = new Set(),
    p = vt(() => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1);
  tu(() => {
    d(!0);
    const g = i();
    c(g), g && s(g);
  }), jn(() => {
    if (!u()) return;
    const g = i() || "",
      _ = ws(() => l());
    if (h.forEach(b => clearTimeout(b)), h.clear(), g) {
      if ((!_ || _ === "") && g !== "" && !p()) {
        a(!0), s("");
        let b = 0;
        const y = () => {
            if (b < g.length) {
              s(g.substring(0, b + 1)), b++;
              const w = setTimeout(y, HXp);
              h.add(w);
            } else a(!1);
          },
          S = setTimeout(() => {
            y();
          }, 150);
        h.add(S);
      } else s(g), a(!1);
      c(g);
    } else s(""), a(!1), c("");
  }), Zn(() => {
    h.forEach(g => clearTimeout(g)), h.clear();
  });
  const f = () => !!i();
  return (() => {
    var g = J1v(),
      _ = g.firstChild;
    return je(g, Ie(Bt, {
      get when() {
        return t.projectName || t.isSpec;
      },
      get children() {
        return Ie(Zyv, {
          get projectName() {
            return t.projectName || (t.isSpec ? "Project" : void 0);
          },
          get onClick() {
            return t.onProjectClick;
          }
        });
      }
    }), _), je(_, Ie(Bt, {
      get when() {
        return t.isBackgroundMode;
      },
      get children() {
        var b = X1v();
        return Wn(() => Lr(b, `${ni.asClassName(yt.cloudTwo)} composer-animated-title__cloud`)), b;
      }
    }), null), je(_, Ie(Bt, {
      get when() {
        return t.isLoading;
      },
      get children() {
        return Q1v();
      }
    }), null), je(_, Ie(Bt, {
      get when() {
        return !t.isLoading;
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return f();
          },
          get fallback() {
            return (() => {
              var b = eSv();
              return je(b, () => t.fallback || "New Agent"), b;
            })();
          },
          get children() {
            var b = Z1v();
            return b.addEventListener("mouseleave", () => n()), b.addEventListener("mouseenter", y => {
              const S = y.currentTarget,
                k = i();
              k && S.scrollWidth > S.clientWidth && e({
                content: k,
                target: S
              });
            }), je(b, () => r() || "\xA0"), Wn(() => Lr(b, `composer-animated-title__text ${o() ? "composer-animated-title__text--animating" : ""}`)), b;
          }
        });
      }
    }), null), g;
  })();
}
var X1v,
  Q1v,
  Z1v,
  J1v,
  eSv,
  tSv = L({
    "AnimatedComposerTitle.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), FF(), Bg(), e1v(), X1v = Ct('<span title="Cloud Agent">'), Q1v = Ct('<span class="composer-animated-title__text composer-animated-title__text--loading make-shine">Loading Chat'), Z1v = Ct("<span>"), J1v = Ct("<div class=composer-animated-title-container><div class=composer-animated-title__row>"), eSv = Ct('<span class="composer-animated-title__text composer-animated-title__text--fallback">');
    }
  });
function TTw(t, e = CQl) {
  let n = TQl.get(t);
  n || (n = new Map(), TQl.set(t, n));
  let i = n.get(e.all);
  if (!i) {
    const s = t.defaultView?.CSSStyleSheet;
    if (!s) return;
    const o = new s();
    o.replaceSync(rSv(e)), i = {
      sheet: o,
      refCount: 0
    }, n.set(e.all, i);
  }
  const r = i;
  return r.refCount === 0 && !t.adoptedStyleSheets.includes(r.sheet) && (t.adoptedStyleSheets = [...t.adoptedStyleSheets, r.sheet]), r.refCount += 1, () => {
    r.refCount -= 1, r.refCount === 0 && (t.adoptedStyleSheets = t.adoptedStyleSheets.filter(s => s !== r.sheet));
  };
}
var nSv,
  iSv,
  CQl,
  rSv,
  TQl,
  ETw = L({
    "composerFindHighlightSheet.js"() {
      "use strict";

      E(), nSv = "composer-find-all", iSv = "composer-find-current", CQl = {
        all: nSv,
        current: iSv
      }, rSv = t => `
:root::highlight(${t.all}) {
	background-color: var(--cursor-bg-search-match);
}
:root::highlight(${t.current}) {
	background-color: var(--cursor-bg-search-match-current);
}
`, TQl = new WeakMap();
    }
  });
function ITw(t, e) {
  return t.scopeId === e.scopeId && t.bubbleId === e.bubbleId && t.target === e.target && t.ordinalInTarget === e.ordinalInTarget;
}
function xTw(t) {
  const e = [],
    n = new Map();
  for (const i of [...t].sort((r, s) => r.stableOrder - s.stableOrder)) {
    let r = n.get(i.rowKey);
    r === void 0 && (r = {
      rowKey: i.rowKey,
      units: []
    }, n.set(i.rowKey, r), e.push(r)), r.units.push(i);
  }
  return e;
}
function ATw(t) {
  const e = t.getScopes().flatMap((a, l) => {
      const c = a.placement();
      return c === void 0 ? [] : [{
        scope: a,
        placement: c,
        rows: xTw(a.getUnits()),
        registrationOrder: l
      }];
    }),
    n = new Map(),
    i = [];
  for (const a of e) {
    if (a.placement.kind === "root") {
      i.push(a);
      continue;
    }
    let l = n.get(a.placement.parentScopeId);
    l === void 0 && (l = new Map(), n.set(a.placement.parentScopeId, l));
    let c = l.get(a.placement.ownerRowKey);
    c === void 0 && (c = [], l.set(a.placement.ownerRowKey, c)), c.push({
      plan: a,
      ordinal: a.placement.ordinalInOwner
    });
  }
  i.sort((a, l) => a.registrationOrder - l.registrationOrder);
  for (const a of n.values()) for (const l of a.values()) l.sort((c, u) => c.ordinal - u.ordinal || c.plan.registrationOrder - u.plan.registrationOrder);
  const r = [],
    s = new Set(),
    o = a => {
      if (!s.has(a.scope.scopeId)) {
        s.add(a.scope.scopeId);
        for (const l of a.rows) {
          for (const u of l.units) for (const d of u.bubbleIds) r.push({
            scope: a.scope,
            unit: {
              ...u,
              bubbleIds: [d]
            },
            bubbleId: d
          });
          const c = n.get(a.scope.scopeId)?.get(l.rowKey) ?? [];
          for (const u of c) o(u.plan);
        }
      }
    };
  for (const a of i) o(a);
  return r;
}