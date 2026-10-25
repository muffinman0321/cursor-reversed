function RLx(t) {
  const e = as(),
    n = dVt.agentsPaneFocused.bindTo(e.contextKeyService);
  let i;
  jn(() => {
    const Le = i;
    if (!Le) {
      n.set(!1);
      return;
    }
    const qe = () => n.set(!0),
      Ue = Pe => {
        const Oe = Pe.relatedTarget;
        (!Oe || !Le.contains(Oe)) && n.set(!1);
      };
    Le.addEventListener("focusin", qe, !0), Le.addEventListener("focusout", Ue, !0), Zn(() => {
      Le.removeEventListener("focusin", qe, !0), Le.removeEventListener("focusout", Ue, !0), n.set(!1);
    });
  });
  const r = Le => {
      const qe = Le.target instanceof HTMLElement ? Le.target : void 0;
      qe && (qe.tagName === "INPUT" || qe.tagName === "TEXTAREA" || qe.tagName === "SELECT" || qe.isContentEditable) || i?.focus();
    },
    [s, o] = Yt(e.workbenchLayoutService.isAgentsSidebarOnLeft()),
    a = new Set([nAn]),
    l = e.contextKeyService.onDidChangeContext(Le => {
      Le.affectsSome(a) && o(e.workbenchLayoutService.isAgentsSidebarOnLeft());
    });
  Zn(() => l.dispose());
  const c = N2(blt),
    u = N2(ylt),
    d = vt(() => iYt({
      legacyAutomationsEnabled: c(),
      rolloutEnabled: u()
    })),
    h = DS0(iNx, d).value,
    p = vt(() => d() && h()),
    f = SXf("automations_button_in_ide", "enabled", () => !p()).value,
    g = vt(() => p() || f() === !0),
    [_, b] = Yt(Date.now()),
    y = vt(() => lNx(_())),
    [S, k] = Yt(e.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar")),
    [w, T] = Yt(void 0),
    [I, A] = Yt(!1),
    P = new Map(cer.map(({
      key: Le
    }) => {
      const [qe, Ue] = lBe(`agentSidebar.section.${Le}.collapsed`, Le === "archived");
      return [Le, {
        collapsed: qe,
        setCollapsed: Ue
      }];
    })),
    M = Hp();
  M.set(SWn, Object.fromEntries(cer.map(({
    key: Le
  }) => [Le, yWn])));
  const [N, O] = Yt(M.get(SWn));
  Zn(M.sub(SWn, () => O(M.get(SWn))));
  const U = Le => N()[Le],
    j = (Le, qe) => M.set(xLx, Le, qe),
    $ = new Set(),
    H = {
      isCollapsed: Le => P.get(Le)?.collapsed() ?? !1,
      setCollapsed: (Le, qe) => {
        const Ue = P.get(Le);
        Ue && Ue.setCollapsed(qe);
      },
      getLimit: Le => U(Le) ?? yWn,
      expandMore: Le => {
        const qe = (U(Le) ?? yWn) + yWn;
        if (!e.composerDataService.isGlassHeaderPaginationEnabled()) {
          j(Le, qe), Le === "archived" && e.composerDataService.loadMoreArchivedComposers(qe);
          return;
        }
        $.has(Le) || ($.add(Le), (async () => {
          ((Le === "archived" ? await e.composerDataService.ensureAllComposerHeadersLoaded() : await e.composerDataService.loadMoreComposerHeaders(Cns + qe * cer.length)) || Le !== "archived" && (await e.composerDataService.ensureAllComposerHeadersLoaded())) && j(Le, qe);
        })().finally(() => $.delete(Le)));
      }
    },
    [W] = c7(e.storageService, "pinnedComposers"),
    z = ELx(e.storageService),
    [K, G] = Yt(!1);
  e.composerDataService.whenInitialComposerDataLoaded().then(() => G(!0));
  const Y = vt(() => {
    if (!e.composerDataService.isGlassHeaderPaginationEnabled() || !K()) return !1;
    const Le = new Set(),
      qe = e.composerDataService.allComposersData.allComposers || [];
    qe[g4];
    for (const Ue of ws(() => [...qe])) Le.add(Ue.composerId), Le.add(aCt(Ue));
    return W().some(Ue => !wc(Ue) && !Le.has(Ue));
  });
  let Q = 0;
  jn(q_(Y, Le => {
    const qe = ++Q;
    Le && (async () => {
      for (let Ue = 0; Ue < 3; Ue++) if (Ue > 0 && (await pd(250 * 2 ** (Ue - 1))), qe !== Q || (await e.composerDataService.ensureAllComposerHeadersLoaded())) return;
    })();
  }));
  const [X, ee] = lBe(yQl, []),
    te = Le => {
      ee(qe => oTw(qe, Le));
    },
    ie = (Le, qe) => {
      if (Le.isSpec || Le.isEphemeral || Le.isBestOfNSubcomposer || qV(Le)) return !1;
      if (!qe?.allowUnnamed && !Le.name && !Le.isDraft) {
        try {
          const Ue = e.composerDataService.loadedComposers.getById(Le.composerId);
          if (Ue && Ue.status === "generating") {
            const Pe = Ue.fullConversationHeadersOnly.length;
            if (ws(() => Ue.fullConversationHeadersOnly.some(Je => Je.type === qr.HUMAN))) return !0;
          }
        } catch {}
        return !1;
      }
      return !0;
    },
    [re, se] = Yt(M.get(der));
  Zn(M.sub(der, () => se(M.get(der))));
  const oe = Le => M.set(ALx, Le);
  jn(() => {
    const Le = e.backgroundComposerDataService.data.backgroundComposers,
      qe = Le.length,
      Ue = Le.map(Ke => Ke.status),
      Pe = Le.map(Ke => Ke.name),
      Oe = Le.map(Ke => Ke.isArchived),
      Je = Le.map(Ke => Ke.isOwnedByDifferentTeamMember),
      it = e.composerDataService.allComposersData.allComposers?.length ?? 0,
      rt = Object.keys(e.composerDataService.loadedComposers.byId);
    ws(() => {
      const Ke = wQl(e.backgroundComposerDataService, e.composerDataService).filter(nt => !nt.isArchived).filter(nt => !nt.isOwnedByDifferentTeamMember);
      oe(Ke);
    });
  });
  const le = () => re(),
    ce = vt(() => {
      const Le = W();
      y();
      const qe = Date.now(),
        Ue = _Ql(X()),
        Pe = new Map();
      for (const {
        key: ze
      } of cer) Pe.set(ze, []);
      const Oe = e.composerDataService.allComposersData.allComposers || [];
      Oe[g4];
      const Je = ws(() => [...Oe]),
        it = new Map();
      for (const ze of Je) it.set(ze.composerId, ze), it.set(aCt(ze), ze);
      const rt = new Set(),
        Ke = new Set();
      for (const ze of Je) {
        if (!ie(ze) || !RRt(Ue, QRs(ze))) continue;
        const ct = ze.lastUpdatedAt ?? ze.createdAt ?? 0,
          ht = {
            kind: "composer",
            composer: ze,
            timestamp: ct
          };
        ze.isArchived ? Pe.get("archived").push(ht) : VYr(Le, ze) ? (Pe.get("pinned").push(ht), Ke.add(aCt(ze))) : Pe.get(Rey({
          updatedAt: ct,
          now: qe
        })).push(ht), rt.add(ze.composerId);
      }
      for (const ze of Le) {
        const ct = it.get(ze);
        if (!ct || rt.has(ct.composerId) || ct.isArchived || !ie(ct, {
          allowUnnamed: !0
        }) || !RRt(Ue, QRs(ct))) continue;
        const ht = ct.lastUpdatedAt ?? ct.createdAt ?? 0;
        Pe.get("pinned").push({
          kind: "composer",
          composer: ct,
          timestamp: ht
        }), rt.add(ct.composerId), Ke.add(aCt(ct));
      }
      const nt = RRt(Ue, "cloud") ? le() : [];
      for (const ze of nt) {
        const ct = ze.updatedAt ?? ze.createdAt ?? 0;
        Le.includes(ze.bcId) && !Ke.has(ze.bcId) ? Pe.get("pinned").push({
          kind: "backgroundAgent",
          bc: ze,
          timestamp: ct
        }) : Pe.get(Rey({
          updatedAt: ct,
          now: qe
        })).push({
          kind: "backgroundAgent",
          bc: ze,
          timestamp: ct
        });
      }
      return cer.filter(ze => Pe.get(ze.key).length > 0).map(ze => ({
        key: ze.key,
        label: ze.label,
        items: Pe.get(ze.key).sort((ct, ht) => ht.timestamp - ct.timestamp)
      }));
    }),
    ae = vt(() => ce().flatMap(Le => Le.items)),
    de = vt(() => {
      const Le = [];
      for (const qe of ce()) {
        if (P.get(qe.key)?.collapsed()) continue;
        const Ue = U(qe.key) ?? yWn,
          Pe = qe.items.slice(0, Ue);
        for (const Oe of Pe) Oe.kind === "composer" ? Le.push({
          kind: "composer",
          composerId: Oe.composer.composerId,
          timestamp: Oe.timestamp
        }) : Le.push({
          kind: "backgroundAgent",
          bcId: Oe.bc.bcId,
          timestamp: Oe.timestamp
        });
        qe.items.length > Ue && Le.push({
          kind: "more",
          sectionKey: qe.key
        });
      }
      return Le;
    }),
    me = {
      handleArchiveEarlierThan: Le => {
        const qe = Date.now(),
          Ue = new Set(W()),
          Pe = ae().map(it => it.kind === "composer" ? {
            id: it.composer.composerId,
            kind: "local",
            pinKey: aCt(it.composer),
            updatedAt: it.timestamp,
            isArchived: it.composer.isArchived === !0,
            linkedBackgroundComposerId: it.composer.createdFromBackgroundAgent?.bcId
          } : {
            id: it.bc.bcId,
            kind: "cloud",
            pinKey: it.bc.bcId,
            updatedAt: it.timestamp,
            isArchived: it.bc.isArchived === !0
          }),
          {
            localComposerIds: Oe,
            backgroundComposerIds: Je
          } = aLx({
            candidates: Pe,
            beforeTimestamp: Le,
            storedPinnedIds: Ue
          });
        Am(() => {
          for (const it of Oe) e.composerService.cancelChat(it);
          Oe.size > 0 && e.composerDataService.setAllComposersData("allComposers", it => Oe.has(it.composerId), {
            isArchived: !0,
            lastUpdatedAt: qe
          });
        }), oLx({
          backgroundComposerIds: [...Je],
          archiveBackgroundComposer: it => {
            e.backgroundComposerService.archiveBackgroundComposer(it);
          }
        });
      },
      getNextItemForId: (Le, qe) => {
        const Ue = ae(),
          Pe = Ue.findIndex(Je => Le === "composer" ? Je.kind === "composer" && Je.composer.composerId === qe : Je.kind === "backgroundAgent" && Je.bc.bcId === qe);
        if (Pe === -1) return;
        const Oe = Ue[Pe + 1] ?? Ue[Pe - 1];
        if (Oe) return Oe.kind === "composer" ? {
          type: "local",
          id: Oe.composer.composerId
        } : {
          type: "background",
          id: Oe.bc.bcId
        };
      }
    },
    fe = Le => {
      $e.openLocalComposer(Le);
    },
    be = Le => {
      $e.openBackgroundComposer(Le);
    },
    ge = Le => {
      if (Le.kind === "composer") fe(Le.composerId);else if (Le.kind === "backgroundAgent") be(Le.bcId);else if (Le.kind === "more") H.expandMore(Le.sectionKey);else {
        const qe = Le;
      }
    },
    _e = Le => {
      const qe = de();
      if (qe.length === 0) return;
      let Ue = -1;
      const Pe = w(),
        Oe = e.composerDataService.selectedComposerId;
      Pe ? Ue = qe.findIndex(it => Pe.kind === "composer" && it.kind === "composer" ? it.composerId === Pe.composerId : Pe.kind === "backgroundAgent" && it.kind === "backgroundAgent" ? it.bcId === Pe.bcId : Pe.kind === "more" && it.kind === "more" ? it.sectionKey === Pe.sectionKey : !1) : Oe && (Ue = qe.findIndex(it => it.kind === "composer" && it.composerId === Oe || it.kind === "backgroundAgent" && it.bcId === Oe));
      let Je;
      return Ue === -1 ? Je = Le === "down" ? 0 : qe.length - 1 : Le === "down" ? Je = Math.min(Ue + 1, qe.length - 1) : Je = Math.max(Ue - 1, 0), qe[Je];
    };
  jn(() => {
    const Le = e.agentLayoutEventService.onDidNavigateAgents(qe => {
      A(!0);
      const Ue = _e(qe.direction);
      Ue && T(Ue);
    });
    Zn(() => Le.dispose());
  }), jn(() => {
    const Le = e.agentLayoutEventService.onDidFinalizeNavigation(() => {
      const qe = w();
      qe && ge(qe), T(void 0), A(!1);
    });
    Zn(() => Le.dispose());
  });
  const Ee = e.workbenchLayoutService.onDidChangePartVisibility(() => {
      k(e.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar"));
    }),
    ye = setInterval(() => {
      b(Date.now());
    }, 6e4);
  Zn(() => {
    clearInterval(ye), Ee.dispose();
  });
  const Te = vt(() => {
      const Le = w();
      return Le?.kind === "composer" ? Le.composerId : void 0;
    }),
    Ce = vt(() => {
      const Le = w();
      return Le?.kind === "backgroundAgent" ? Le.bcId : void 0;
    }),
    De = vt(() => {
      const Le = w();
      return Le?.kind === "more" ? Le.sectionKey : void 0;
    }),
    Re = {
      highlightedComposerId: Te,
      highlightedBackgroundAgentId: Ce,
      highlightedMoreSectionKey: De,
      isInNavigationMode: I
    },
    [Me, Fe] = Yt(0),
    we = {
      lastShownTime: Me,
      setLastShownTime: Fe
    },
    $e = {
      openLocalComposer: async Le => {
        const qe = e.composerViewsService.getEditorGroupForComposer(Le);
        await e.agentLayoutService.openComposer({
          type: "local",
          id: Le,
          openInNewTab: !0,
          transient: !0,
          targetGroup: qe
        });
      },
      openBackgroundComposer: async Le => {
        await e.agentLayoutService.openComposer({
          type: "background",
          id: Le
        });
      }
    };
  return Ie(puu.Provider, {
    value: _,
    get children() {
      return Ie(Wey.Provider, {
        value: $e,
        get children() {
          return Ie(qey.Provider, {
            value: me,
            get children() {
              return Ie(zey.Provider, {
                value: H,
                get children() {
                  return Ie(Pey.Provider, {
                    value: we,
                    get children() {
                      return Ie($ey.Provider, {
                        value: S,
                        get children() {
                          return Ie(Hey.Provider, {
                            value: Re,
                            get children() {
                              var Le = bLx(),
                                qe = Le.firstChild;
                              return Le.addEventListener("mousedown", r), td(Ue => {
                                i = Ue;
                              }, Le), je(Le, Ie(tLx, {
                                get showHeaderLeadingControls() {
                                  return t.showHeaderLeadingControls;
                                },
                                agentsSidebarOnLeft: s,
                                automationsEntrypointEnabled: g,
                                automationsOpensEditorTab: p
                              }), qe), je(qe, Ie(gI, {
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
                                  var Ue = _Lx();
                                  return je(Ue, Ie(sLx, {
                                    get sections() {
                                      return ce();
                                    },
                                    renderSection: Pe => Ie(ILx, {
                                      section: Pe,
                                      get showUpdatedAt() {
                                        return z();
                                      }
                                    })
                                  })), Ue;
                                }
                              })), je(Le, Ie(zNx, {
                                environmentFilterValues: X,
                                onToggleEnvironmentValue: te
                              }), null), Le;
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
function PLx() {
  return Ie(RLx, {
    showHeaderLeadingControls: () => !0
  });
}
var MLx = Ct('<div class=unified-agents-sidebar role=complementary aria-label="Unified agents sidebar"><div class=unified-agents-sidebar-content>');
function DLx() {
  return (() => {
    var t = MLx(),
      e = t.firstChild;
    return je(e, Ie(PLx, {})), t;
  })();
}
nme(), ple(), nx(), ao(), Iv();
var kWn = class extends DUn {
  constructor(t, e, n, i, r, s, o, a, l) {
    super("workbench.parts.unifiedsidebar", {
      hasTitle: !1
    }, t, e, n), this._storageService = e, this._instantiationService = i, this.appLayoutService = r, this._agentLayoutService = s, this._configurationService = o, this._workspaceContextService = a, this._environmentService = l, this._lastMainLayoutAt = 0, this._isVisible = !1, this._visibilityInitialized = !1, this.minimumWidth = kWn.minimumWidth, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.priority = U8t.Low;
    const c = tp(this._storageService, "unifiedAppLayout");
    this._register(c), c.recomputeInitiallyAndOnChange(this._store, () => {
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
    const t = this._storageService.get("workbench.unifiedSidebar.size", 1),
      e = t !== void 0 ? Number(t) : void 0;
    let n;
    if (typeof e == "number" && !Number.isNaN(e) && e > 0) n = Math.max(this.minimumWidth, e);else {
      const i = this.layoutService.mainContainerDimension.width;
      n = Math.min(Math.max(i * .25, 260), 400);
    }
    return n;
  }
  createContentArea(t) {
    this.element = t;
    const e = gr(t, wi(".content"));
    return this._container = e, this._updateUnifiedRender(), e;
  }
  updateStyles() {
    super.updateStyles();
    const t = Pd(this.getContainer());
    t.style.backgroundColor = this.getColor(NMe) || "";
    const e = this.getColor(dxt) || this.getColor(Id);
    if (!(Lh(this._storageService, "unifiedAppLayout") === Mj.Agent)) {
      t.style.borderLeftWidth = "", t.style.borderLeftStyle = "", t.style.borderLeftColor = "", t.style.borderRightWidth = "", t.style.borderRightStyle = "", t.style.borderRightColor = "";
      return;
    }
    this.layoutService.getSideBarPosition() === 1 ? (t.style.borderLeftWidth = "", t.style.borderLeftStyle = "", t.style.borderLeftColor = "", t.style.borderRightWidth = e ? "1px" : "", t.style.borderRightStyle = e ? "solid" : "", t.style.borderRightColor = e || "") : (t.style.borderRightWidth = "", t.style.borderRightStyle = "", t.style.borderRightColor = "", t.style.borderLeftWidth = e ? "1px" : "", t.style.borderLeftStyle = e ? "solid" : "", t.style.borderLeftColor = e || "");
  }
  layout(t, e, n, i) {
    if (super.layout(t, e, n, i), this._visibilityInitialized || (this._visibilityInitialized = !0, this._isVisible = this.layoutService.isVisible("workbench.parts.unifiedsidebar")), Lh(this._storageService, "unifiedAppLayout") === Mj.Agent && this._isVisible) {
      const o = Number(t);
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
    this._disposable || (this._disposable = mC(() => DLx(), this._container, this._instantiationService));
    const n = Lh(this._storageService, "unifiedAppLayout") === Mj.Agent,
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
        const l = this.layoutService;
        if (l.workbenchGrid && l.unifiedSidebarPartView) {
          const c = this.layoutService.getSize("workbench.parts.sidebar").width;
          l.workbenchGrid.setViewVisible(l.unifiedSidebarPartView, !1), l.workbenchGrid.setViewVisible(l.unifiedSidebarPartView, !0), this.layoutService.setSize("workbench.parts.sidebar", {
            width: c,
            height: this.layoutService.getSize("workbench.parts.sidebar").height
          }), this._ensureConstrainedWidth();
        }
        typeof o.adjustPartPositions == "function" && o.adjustPartPositions(o.getSideBarPosition(), o.getPanelAlignment(), o.getPanelPosition()), this.layoutService.handleContainerDidLayout?.(l.mainContainer, l._mainContainerDimension);
        break;
      } catch (l) {
        if (this._isSplitViewBusyError(l)) {
          await this._raf();
          continue;
        }
        break;
      }
      await this._raf(), this._ensureConstrainedWidth(), this.updateStyles();
    } else this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this._disposable && (this._disposable.dispose(), this._disposable = void 0), this._container && this._container.replaceChildren();
  }
  _isSplitViewBusyError(t) {
    return t instanceof Error && /Cant modify splitview/i.test(t.message);
  }
  async _raf() {
    await new Promise(t => {
      const e = Ut;
      e && typeof e.requestAnimationFrame == "function" ? e.requestAnimationFrame(() => t()) : setTimeout(t, 0);
    });
  }
  _ensureConstrainedWidth() {
    const t = this._storageService.get("workbench.unifiedSidebar.size", 1),
      e = t !== void 0 ? Number(t) : void 0;
    let n;
    typeof e == "number" && !Number.isNaN(e) && e > 0 ? n = Math.max(this.minimumWidth, e) : n = this.minimumWidth;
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
kWn.minimumWidth = 214, kWn = Ae([F(0, Ul), F(1, yi), F(2, Td), F(3, _n), F(4, EG), F(5, E$), F(6, fi), F(7, kr), F(8, cs)], kWn), _L(), bs(), K9e();