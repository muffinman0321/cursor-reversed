function PKk(e) {
  const t = xr(),
    n = gk(e$m),
    i = gk(t$m),
    r = gk(n$m),
    s = gk(r$m),
    o = gk(s$m),
    a = He(() => t.composerDataService.selectedComposerId),
    c = () => o.isCollapsed(e.section().key),
    l = x => {
      o.setCollapsed(e.section().key, x);
    },
    u = He(() => o.getLimit(e.section().key)),
    h = He(() => e.section().items.slice(0, u())),
    p = He(() => e.section().items.length > u()),
    g = () => i.isInNavigationMode() ? i.highlightedMoreSectionKey() === e.section().key : !1,
    f = PY(() => n() ? a() : void 0),
    v = x => i.isInNavigationMode() ? i.highlightedComposerId() === x : !1,
    b = x => i.isInNavigationMode() ? i.highlightedBackgroundAgentId() === x : !1,
    y = x => {
      r.openLocalComposer(x);
    },
    w = x => {
      r.openBackgroundComposer(x);
    },
    E = async x => {
      if (J7m(x) && !(await X7m(t.prettyDialogService))) return;
      const A = t.agentLayoutService.getActiveComposer(),
        M = A?.type === "background" && A.id === x.bcId,
        D = s.getNextItemForId("backgroundAgent", x.bcId);
      t.agentLayoutService.archiveOrUnarchiveBackgroundComposer(x.bcId, !0, !1), M && (D ? t.agentLayoutService.openComposer({
        type: D.type,
        id: D.id
      }) : t.agentLayoutService.createNewComposer({
        source: "sidebar"
      }));
    };
  return _e(Dt, {
    get when() {
      return e.section().items.length > 0;
    },
    get children() {
      var x = wKk();
      return Fe(x, _e(IKk, {
        get title() {
          return e.section().label;
        },
        get isCollapsed() {
          return c();
        },
        onToggle: () => l(A => !A)
      }), null), Fe(x, _e(Dt, {
        get when() {
          return !c();
        },
        get children() {
          var A = kKk();
          return Fe(A, _e(uKk, {
            get items() {
              return h();
            },
            renderBackgroundAgent: M => _e(MKk, {
              get bc() {
                return M().bc;
              },
              get isPinned() {
                return e.section().key === "pinned";
              },
              get isHighlighted() {
                return b(M().bc.bcId);
              },
              get showUpdatedAt() {
                return e.showUpdatedAt;
              },
              onClick: () => w(M().bc.bcId),
              onArchive: () => void E(M().bc),
              onRestore: () => {
                t.agentLayoutService.archiveOrUnarchiveBackgroundComposer(M().bc.bcId, !1, !1);
              },
              onArchiveEarlier: () => s.handleArchiveEarlierThan(M().timestamp)
            }),
            renderComposer: M => _e(RKk, {
              get composer() {
                return M().composer;
              },
              get isDraft() {
                return M().composer.isDraft;
              },
              get isPinned() {
                return e.section().key === "pinned";
              },
              get isArchived() {
                return e.section().key === "archived";
              },
              get isSelected() {
                return f(M().composer.composerId);
              },
              get isHighlighted() {
                return v(M().composer.composerId);
              },
              get showUpdatedAt() {
                return e.showUpdatedAt;
              },
              get nextItem() {
                return s.getNextItemForId("composer", M().composer.composerId);
              },
              getNextItemForComposerId: D => s.getNextItemForId("composer", D),
              onClick: () => y(M().composer.composerId),
              onArchiveEarlier: () => s.handleArchiveEarlierThan(M().timestamp)
            })
          }), null), Fe(A, _e(Dt, {
            get when() {
              return p();
            },
            get children() {
              return _e(yDt, {
                name: "More",
                get icon() {
                  return _e(EKk, {
                    get icon() {
                      return Oe.ellipsis;
                    }
                  });
                },
                isTertiary: !0,
                get isHighlighted() {
                  return g();
                },
                onClick: () => o.expandMore(e.section().key)
              });
            }
          }), null), A;
        }
      }), null), x;
    }
  });
}
var Oon = To({}),
  LKk = To(null, (e, t, n, i) => {
    const r = e(Oon);
    Object.is(r[n], i) || t(Oon, {
      ...r,
      [n]: i
    });
  }),
  Bei = To([]),
  NKk = To(null, (e, t, n) => {
    const i = e(Bei);
    i.length === n.length && n.every((r, s) => i[s] === r) || t(Bei, n);
  });
function OKk(e) {
  const t = xr(),
    n = iNe.agentsPaneFocused.bindTo(t.contextKeyService);
  let i;
  sn(() => {
    const Ue = i;
    if (!Ue) {
      n.set(!1);
      return;
    }
    const mt = () => n.set(!0),
      at = Je => {
        const ht = Je.relatedTarget;
        (!ht || !Ue.contains(ht)) && n.set(!1);
      };
    Ue.addEventListener("focusin", mt, !0), Ue.addEventListener("focusout", at, !0), Rn(() => {
      Ue.removeEventListener("focusin", mt, !0), Ue.removeEventListener("focusout", at, !0), n.set(!1);
    });
  });
  const r = Ue => {
      const mt = Ue.target instanceof HTMLElement ? Ue.target : void 0;
      mt && (mt.tagName === "INPUT" || mt.tagName === "TEXTAREA" || mt.tagName === "SELECT" || mt.isContentEditable) || i?.focus();
    },
    [s, o] = $t(t.workbenchLayoutService.isAgentsSidebarOnLeft()),
    a = new Set([hqt]),
    c = t.contextKeyService.onDidChangeContext(Ue => {
      Ue.affectsSome(a) && o(t.workbenchLayoutService.isAgentsSidebarOnLeft());
    });
  Rn(() => c.dispose());
  const l = iI(bKt),
    u = iI(yKt),
    h = He(() => arr({
      legacyAutomationsEnabled: l(),
      rolloutEnabled: u()
    })),
    p = Pj_(lWk, h).value,
    g = He(() => h() && p()),
    f = Snp("automations_button_in_ide", "enabled", () => !g()).value,
    v = He(() => g() || f() === !0),
    [b, y] = $t(Date.now()),
    w = He(() => pzk(b())),
    [E, x] = $t(t.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar")),
    [A, M] = $t(void 0),
    [D, L] = $t(!1),
    O = new Map(Oei.map(({
      key: Ue
    }) => {
      const [mt, at] = ZSr(`agentSidebar.section.${Ue}.collapsed`, Ue === "archived");
      return [Ue, {
        collapsed: mt,
        setCollapsed: at
      }];
    })),
    F = Ug();
  F.set(Oon, Object.fromEntries(Oei.map(({
    key: Ue
  }) => [Ue, Non])));
  const [H, B] = $t(F.get(Oon));
  Rn(F.sub(Oon, () => B(F.get(Oon))));
  const G = Ue => H()[Ue],
    j = (Ue, mt) => F.set(LKk, Ue, mt),
    q = new Set(),
    z = {
      isCollapsed: Ue => O.get(Ue)?.collapsed() ?? !1,
      setCollapsed: (Ue, mt) => {
        const at = O.get(Ue);
        at && at.setCollapsed(mt);
      },
      getLimit: Ue => G(Ue) ?? Non,
      expandMore: Ue => {
        const mt = (G(Ue) ?? Non) + Non;
        if (!t.composerDataService.isGlassHeaderPaginationEnabled()) {
          j(Ue, mt), Ue === "archived" && t.composerDataService.loadMoreArchivedComposers(mt);
          return;
        }
        q.has(Ue) || (q.add(Ue), (async () => {
          ((Ue === "archived" ? await t.composerDataService.ensureAllComposerHeadersLoaded() : await t.composerDataService.loadMoreComposerHeaders($Ki + mt * Oei.length)) || Ue !== "archived" && (await t.composerDataService.ensureAllComposerHeadersLoaded())) && j(Ue, mt);
        })().finally(() => q.delete(Ue)));
      }
    },
    [Y] = jF(t.storageService, "pinnedComposers"),
    Z = DKk(t.storageService),
    [X, K] = $t(!1);
  t.composerDataService.whenInitialComposerDataLoaded().then(() => K(!0));
  const Q = He(() => {
    if (!t.composerDataService.isGlassHeaderPaginationEnabled() || !X()) return !1;
    const Ue = new Set(),
      mt = t.composerDataService.allComposersData.allComposers || [];
    mt[kue];
    for (const at of yr(() => [...mt])) Ue.add(at.composerId), Ue.add(xet(at));
    return Y().some(at => !Im(at) && !Ue.has(at));
  });
  let te = 0;
  sn(xv(Q, Ue => {
    const mt = ++te;
    Ue && (async () => {
      for (let at = 0; at < 3; at++) if (at > 0 && (await $l(250 * 2 ** (at - 1))), mt !== te || (await t.composerDataService.ensureAllComposerHeadersLoaded())) return;
    })();
  }));
  const [ee, ne] = ZSr(dmm, []),
    oe = Ue => {
      ne(mt => CPS(mt, Ue));
    },
    ce = (Ue, mt) => {
      if (Ue.isSpec || Ue.isEphemeral || Ue.isBestOfNSubcomposer || o7(Ue)) return !1;
      if (!mt?.allowUnnamed && !Ue.name && !Ue.isDraft) {
        try {
          const at = t.composerDataService.loadedComposers.getById(Ue.composerId);
          if (at && at.status === "generating") {
            const Je = at.fullConversationHeadersOnly.length;
            if (yr(() => at.fullConversationHeadersOnly.some(Ot => Ot.type === kr.HUMAN))) return !0;
          }
        } catch {}
        return !1;
      }
      return !0;
    },
    [le, ue] = $t(F.get(Bei));
  Rn(F.sub(Bei, () => ue(F.get(Bei))));
  const de = Ue => F.set(NKk, Ue);
  sn(() => {
    const Ue = t.backgroundComposerDataService.data.backgroundComposers,
      mt = Ue.length,
      at = Ue.map(Ht => Ht.status),
      Je = Ue.map(Ht => Ht.name),
      ht = Ue.map(Ht => Ht.isArchived),
      Ot = Ue.map(Ht => Ht.isOwnedByDifferentTeamMember),
      Tt = t.composerDataService.allComposersData.allComposers?.length ?? 0,
      Wt = Object.keys(t.composerDataService.loadedComposers.byId);
    yr(() => {
      const Ht = WCr(t.backgroundComposerDataService, t.composerDataService).filter(Pt => !Pt.isArchived).filter(Pt => !Pt.isOwnedByDifferentTeamMember);
      de(Ht);
    });
  });
  const pe = () => le(),
    fe = He(() => {
      const Ue = Y();
      w();
      const mt = Date.now(),
        at = opa(ee()),
        Je = new Map();
      for (const {
        key: Kt
      } of Oei) Je.set(Kt, []);
      const ht = t.composerDataService.allComposersData.allComposers || [];
      ht[kue];
      const Ot = yr(() => [...ht]),
        Tt = new Map();
      for (const Kt of Ot) Tt.set(Kt.composerId, Kt), Tt.set(xet(Kt), Kt);
      const Wt = new Set(),
        Ht = new Set();
      for (const Kt of Ot) {
        if (!ce(Kt) || !Nat(at, HCr(Kt))) continue;
        const gt = Kt.lastUpdatedAt ?? Kt.createdAt ?? 0,
          st = {
            kind: "composer",
            composer: Kt,
            timestamp: gt
          };
        Kt.isArchived ? Je.get("archived").push(st) : z$i(Ue, Kt) ? (Je.get("pinned").push(st), Ht.add(xet(Kt))) : Je.get(W7m({
          updatedAt: gt,
          now: mt
        })).push(st), Wt.add(Kt.composerId);
      }
      for (const Kt of Ue) {
        const gt = Tt.get(Kt);
        if (!gt || Wt.has(gt.composerId) || gt.isArchived || !ce(gt, {
          allowUnnamed: !0
        }) || !Nat(at, HCr(gt))) continue;
        const st = gt.lastUpdatedAt ?? gt.createdAt ?? 0;
        Je.get("pinned").push({
          kind: "composer",
          composer: gt,
          timestamp: st
        }), Wt.add(gt.composerId), Ht.add(xet(gt));
      }
      const Pt = Nat(at, "cloud") ? pe() : [];
      for (const Kt of Pt) {
        const gt = Kt.updatedAt ?? Kt.createdAt ?? 0;
        Ue.includes(Kt.bcId) && !Ht.has(Kt.bcId) ? Je.get("pinned").push({
          kind: "backgroundAgent",
          bc: Kt,
          timestamp: gt
        }) : Je.get(W7m({
          updatedAt: gt,
          now: mt
        })).push({
          kind: "backgroundAgent",
          bc: Kt,
          timestamp: gt
        });
      }
      return Oei.filter(Kt => Je.get(Kt.key).length > 0).map(Kt => ({
        key: Kt.key,
        label: Kt.label,
        items: Je.get(Kt.key).sort((gt, st) => st.timestamp - gt.timestamp)
      }));
    }),
    me = He(() => fe().flatMap(Ue => Ue.items)),
    Ce = He(() => {
      const Ue = [];
      for (const mt of fe()) {
        if (O.get(mt.key)?.collapsed()) continue;
        const at = G(mt.key) ?? Non,
          Je = mt.items.slice(0, at);
        for (const ht of Je) ht.kind === "composer" ? Ue.push({
          kind: "composer",
          composerId: ht.composer.composerId,
          timestamp: ht.timestamp
        }) : Ue.push({
          kind: "backgroundAgent",
          bcId: ht.bc.bcId,
          timestamp: ht.timestamp
        });
        mt.items.length > at && Ue.push({
          kind: "more",
          sectionKey: mt.key
        });
      }
      return Ue;
    }),
    Re = {
      handleArchiveEarlierThan: Ue => {
        const mt = Date.now(),
          at = new Set(Y()),
          Je = me().map(Tt => Tt.kind === "composer" ? {
            id: Tt.composer.composerId,
            kind: "local",
            pinKey: xet(Tt.composer),
            updatedAt: Tt.timestamp,
            isArchived: Tt.composer.isArchived === !0,
            linkedBackgroundComposerId: Tt.composer.createdFromBackgroundAgent?.bcId
          } : {
            id: Tt.bc.bcId,
            kind: "cloud",
            pinKey: Tt.bc.bcId,
            updatedAt: Tt.timestamp,
            isArchived: Tt.bc.isArchived === !0
          }),
          {
            localComposerIds: ht,
            backgroundComposerIds: Ot
          } = pKk({
            candidates: Je,
            beforeTimestamp: Ue,
            storedPinnedIds: at
          });
        bh(() => {
          for (const Tt of ht) t.composerService.cancelChat(Tt);
          ht.size > 0 && t.composerDataService.setAllComposersData("allComposers", Tt => ht.has(Tt.composerId), {
            isArchived: !0,
            lastUpdatedAt: mt
          });
        }), hKk({
          backgroundComposerIds: [...Ot],
          archiveBackgroundComposer: Tt => {
            t.backgroundComposerService.archiveBackgroundComposer(Tt);
          }
        });
      },
      getNextItemForId: (Ue, mt) => {
        const at = me(),
          Je = at.findIndex(Ot => Ue === "composer" ? Ot.kind === "composer" && Ot.composer.composerId === mt : Ot.kind === "backgroundAgent" && Ot.bc.bcId === mt);
        if (Je === -1) return;
        const ht = at[Je + 1] ?? at[Je - 1];
        if (ht) return ht.kind === "composer" ? {
          type: "local",
          id: ht.composer.composerId
        } : {
          type: "background",
          id: ht.bc.bcId
        };
      }
    },
    Ne = Ue => {
      rt.openLocalComposer(Ue);
    },
    Ke = Ue => {
      rt.openBackgroundComposer(Ue);
    },
    qe = Ue => {
      if (Ue.kind === "composer") Ne(Ue.composerId);else if (Ue.kind === "backgroundAgent") Ke(Ue.bcId);else if (Ue.kind === "more") z.expandMore(Ue.sectionKey);else {
        const mt = Ue;
      }
    },
    je = Ue => {
      const mt = Ce();
      if (mt.length === 0) return;
      let at = -1;
      const Je = A(),
        ht = t.composerDataService.selectedComposerId;
      Je ? at = mt.findIndex(Tt => Je.kind === "composer" && Tt.kind === "composer" ? Tt.composerId === Je.composerId : Je.kind === "backgroundAgent" && Tt.kind === "backgroundAgent" ? Tt.bcId === Je.bcId : Je.kind === "more" && Tt.kind === "more" ? Tt.sectionKey === Je.sectionKey : !1) : ht && (at = mt.findIndex(Tt => Tt.kind === "composer" && Tt.composerId === ht || Tt.kind === "backgroundAgent" && Tt.bcId === ht));
      let Ot;
      return at === -1 ? Ot = Ue === "down" ? 0 : mt.length - 1 : Ue === "down" ? Ot = Math.min(at + 1, mt.length - 1) : Ot = Math.max(at - 1, 0), mt[Ot];
    };
  sn(() => {
    const Ue = t.agentLayoutEventService.onDidNavigateAgents(mt => {
      L(!0);
      const at = je(mt.direction);
      at && M(at);
    });
    Rn(() => Ue.dispose());
  }), sn(() => {
    const Ue = t.agentLayoutEventService.onDidFinalizeNavigation(() => {
      const mt = A();
      mt && qe(mt), M(void 0), L(!1);
    });
    Rn(() => Ue.dispose());
  });
  const it = t.workbenchLayoutService.onDidChangePartVisibility(() => {
      x(t.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar"));
    }),
    Ge = setInterval(() => {
      y(Date.now());
    }, 6e4);
  Rn(() => {
    clearInterval(Ge), it.dispose();
  });
  const Xe = He(() => {
      const Ue = A();
      return Ue?.kind === "composer" ? Ue.composerId : void 0;
    }),
    Be = He(() => {
      const Ue = A();
      return Ue?.kind === "backgroundAgent" ? Ue.bcId : void 0;
    }),
    dt = He(() => {
      const Ue = A();
      return Ue?.kind === "more" ? Ue.sectionKey : void 0;
    }),
    et = {
      highlightedComposerId: Xe,
      highlightedBackgroundAgentId: Be,
      highlightedMoreSectionKey: dt,
      isInNavigationMode: D
    },
    [Qe, lt] = $t(0),
    xe = {
      lastShownTime: Qe,
      setLastShownTime: lt
    },
    rt = {
      openLocalComposer: async Ue => {
        const mt = t.composerViewsService.getEditorGroupForComposer(Ue);
        await t.agentLayoutService.openComposer({
          type: "local",
          id: Ue,
          openInNewTab: !0,
          transient: !0,
          targetGroup: mt
        });
      },
      openBackgroundComposer: async Ue => {
        await t.agentLayoutService.openComposer({
          type: "background",
          id: Ue
        });
      }
    };
  return _e(rFa.Provider, {
    value: b,
    get children() {
      return _e(n$m.Provider, {
        value: rt,
        get children() {
          return _e(r$m.Provider, {
            value: Re,
            get children() {
              return _e(s$m.Provider, {
                value: z,
                get children() {
                  return _e(j7m.Provider, {
                    value: xe,
                    get children() {
                      return _e(e$m.Provider, {
                        value: E,
                        get children() {
                          return _e(t$m.Provider, {
                            value: et,
                            get children() {
                              var Ue = TKk(),
                                mt = Ue.firstChild;
                              return Ue.addEventListener("mousedown", r), ou(at => {
                                i = at;
                              }, Ue), Fe(Ue, _e(aKk, {
                                get showHeaderLeadingControls() {
                                  return e.showHeaderLeadingControls;
                                },
                                agentsSidebarOnLeft: s,
                                automationsEntrypointEnabled: v,
                                automationsOpensEditorTab: g
                              }), mt), Fe(mt, _e(V8, {
                                scrollingDirection: "vertical",
                                style: {
                                  flex: "1 1 auto",
                                  "min-height": 0,
                                  width: "100%"
                                },
                                nonReactiveElementOptions: {
                                  horizontalScrollbarSize: 0,
                                  verticalScrollbarSize: 8
                                },
                                onlyShowScrollbarOnHover: !0,
                                get children() {
                                  var at = CKk();
                                  return Fe(at, _e(dKk, {
                                    get sections() {
                                      return fe();
                                    },
                                    renderSection: Je => _e(PKk, {
                                      section: Je,
                                      get showUpdatedAt() {
                                        return Z();
                                      }
                                    })
                                  })), at;
                                }
                              })), Fe(Ue, _e(Jzk, {
                                environmentFilterValues: ee,
                                onToggleEnvironmentValue: oe
                              }), null), Ue;
                            }
                          });
                        }
                      });
                    }
                  });
                }
              });
            }
          });
        }
      });
    }
  });
}
function FKk() {
  return _e(OKk, {
    showHeaderLeadingControls: () => !0
  });
}
var BKk = Et('<div class=unified-agents-sidebar role=complementary aria-label="Unified agents sidebar"><div class=unified-agents-sidebar-content>');
function UKk() {
  return (() => {
    var e = BKk(),
      t = e.firstChild;
    return Fe(t, _e(FKk, {})), e;
  })();
}
JG(), uz(), _0(), jr(), ep();
var Fon = class extends eat {
  constructor(e, t, n, i, r, s, o, a, c) {
    super("workbench.parts.unifiedsidebar", {
      hasTitle: !1
    }, e, t, n), this._storageService = t, this._instantiationService = i, this.appLayoutService = r, this._agentLayoutService = s, this._configurationService = o, this._workspaceContextService = a, this._environmentService = c, this._lastMainLayoutAt = 0, this._isVisible = !1, this._visibilityInitialized = !1, this.minimumWidth = Fon.minimumWidth, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.priority = S6e.Low;
    const l = Rh(this._storageService, "unifiedAppLayout");
    this._register(l), l.recomputeInitiallyAndOnChange(this._store, () => {
      this._updateUnifiedRender();
    }), this._register(this.layoutService.onDidChangePartVisibility(() => {
      this._isVisible = this.layoutService.isVisible("workbench.parts.unifiedsidebar"), this._visibilityInitialized = !0, this._isVisible && setTimeout(() => this._ensureConstrainedWidth(), 10);
    })), this._register(this.layoutService.onDidLayoutMainContainer(() => {
      this._lastMainLayoutAt = Date.now(), this._raf().then(() => this._ensureConstrainedWidth());
    })), this._register(this._configurationService.onDidChangeConfiguration(u => {
      u.affectsConfiguration("workbench.sideBar.location") && this.updateStyles();
    }));
  }
  get preferredWidth() {
    const e = this._storageService.get("workbench.unifiedSidebar.size", 1),
      t = e !== void 0 ? Number(e) : void 0;
    let n;
    if (typeof t == "number" && !Number.isNaN(t) && t > 0) n = Math.max(this.minimumWidth, t);else {
      const i = this.layoutService.mainContainerDimension.width;
      n = Math.min(Math.max(i * .25, 260), 400);
    }
    return n;
  }
  createContentArea(e) {
    this.element = e;
    const t = Ze(e, ze(".content"));
    return this._container = t, this._updateUnifiedRender(), t;
  }
  updateStyles() {
    super.updateStyles();
    const e = al(this.getContainer());
    e.style.backgroundColor = this.getColor(cj) || "";
    const t = this.getColor(C2e) || this.getColor(hc);
    if (!(ph(this._storageService, "unifiedAppLayout") === N3.Agent)) {
      e.style.borderLeftWidth = "", e.style.borderLeftStyle = "", e.style.borderLeftColor = "", e.style.borderRightWidth = "", e.style.borderRightStyle = "", e.style.borderRightColor = "";
      return;
    }
    this.layoutService.getSideBarPosition() === 1 ? (e.style.borderLeftWidth = "", e.style.borderLeftStyle = "", e.style.borderLeftColor = "", e.style.borderRightWidth = t ? "1px" : "", e.style.borderRightStyle = t ? "solid" : "", e.style.borderRightColor = t || "") : (e.style.borderRightWidth = "", e.style.borderRightStyle = "", e.style.borderRightColor = "", e.style.borderLeftWidth = t ? "1px" : "", e.style.borderLeftStyle = t ? "solid" : "", e.style.borderLeftColor = t || "");
  }
  layout(e, t, n, i) {
    if (super.layout(e, t, n, i), this._visibilityInitialized || (this._visibilityInitialized = !0, this._isVisible = this.layoutService.isVisible("workbench.parts.unifiedsidebar")), ph(this._storageService, "unifiedAppLayout") === N3.Agent && this._isVisible) {
      const o = Number(e);
      Number.isFinite(o) && o > 0 && (Date.now() - this._lastMainLayoutAt < 300 || (this._storageService.store("workbench.unifiedSidebar.size", String(o), 1, 1), this._lastStoredWidth = o));
    }
  }
  _updateUnifiedRender() {
    this._updateUnifiedRenderAsync();
  }
  async _updateUnifiedRenderAsync() {
    if (!this._container) return;
    if (this._environmentService.isGlass) {
      this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar");
      return;
    }
    this._disposable || (this._disposable = IS(() => UKk(), this._container, this._instantiationService));
    const n = ph(this._storageService, "unifiedAppLayout") === N3.Agent,
      i = this._workspaceContextService.getWorkbenchState() === 1;
    if (!this._agentLayoutService.isTogglingUnificationMode()) if (n) {
      if (i) return;
      if (this._storageService.get("workbench.unifiedSidebar.hidden", 1) === "true") {
        this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar");
        return;
      }
      this.layoutService.setPartHidden(!1, "workbench.parts.unifiedsidebar"), this.updateStyles(), await this._raf(), this._ensureConstrainedWidth();
      const o = this.layoutService;
      for (let a = 0; a < 2; a++) try {
        const c = this.layoutService;
        if (c.workbenchGrid && c.unifiedSidebarPartView) {
          const l = this.layoutService.getSize("workbench.parts.sidebar").width;
          c.workbenchGrid.setViewVisible(c.unifiedSidebarPartView, !1), c.workbenchGrid.setViewVisible(c.unifiedSidebarPartView, !0), this.layoutService.setSize("workbench.parts.sidebar", {
            width: l,
            height: this.layoutService.getSize("workbench.parts.sidebar").height
          }), this._ensureConstrainedWidth();
        }
        typeof o.adjustPartPositions == "function" && o.adjustPartPositions(o.getSideBarPosition(), o.getPanelAlignment(), o.getPanelPosition()), this.layoutService.handleContainerDidLayout?.(c.mainContainer, c._mainContainerDimension);
        break;
      } catch (c) {
        if (this._isSplitViewBusyError(c)) {
          await this._raf();
          continue;
        }
        break;
      }
      await this._raf(), this._ensureConstrainedWidth(), this.updateStyles();
    } else this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this._disposable && (this._disposable.dispose(), this._disposable = void 0), this._container && this._container.replaceChildren();
  }
  _isSplitViewBusyError(e) {
    return e instanceof Error && /Cant modify splitview/i.test(e.message);
  }
  async _raf() {
    await new Promise(e => {
      const t = rn;
      t && typeof t.requestAnimationFrame == "function" ? t.requestAnimationFrame(() => e()) : setTimeout(e, 0);
    });
  }
  _ensureConstrainedWidth() {
    const e = this._storageService.get("workbench.unifiedSidebar.size", 1),
      t = e !== void 0 ? Number(e) : void 0;
    let n;
    typeof t == "number" && !Number.isNaN(t) && t > 0 ? n = Math.max(this.minimumWidth, t) : n = this.minimumWidth;
    const i = this.layoutService.getSize("workbench.parts.unifiedsidebar");
    this.layoutService.isVisible("workbench.parts.unifiedsidebar") && Math.abs(i.width - n) > 1 && (this.layoutService.setSize("workbench.parts.unifiedsidebar", {
      width: n,
      height: i.height
    }), this._lastStoredWidth = n);
  }
  dispose() {
    this._disposable?.dispose(), super.dispose();
  }
  toJSON() {
    return {
      type: "workbench.parts.unifiedsidebar"
    };
  }
};
Fon.minimumWidth = 214, Fon = re([C(0, Gr), C(1, _n), C(2, Vc), C(3, wt), C(4, d9), C(5, LN), C(6, qt), C(7, ei), C(8, nr)], Fon), Ks();