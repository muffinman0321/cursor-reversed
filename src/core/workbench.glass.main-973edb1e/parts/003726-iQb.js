function iQb(t) {
  switch (t.kind) {
    case "agent":
      return "drop_agent";
    case "draft":
      return "drop_draft";
    case "new-agent":
      return "drop_new_agent";
    default:
      return t;
  }
}
function llu(t) {
  const e = t.getPanelIds();
  if (e.length !== 1) return;
  const n = t.getPanelData(e[0]);
  return n?.kind === "agent" ? n.agentId : void 0;
}
function rQb(t, e) {
  const n = t.getPanelIds();
  if (n.length !== 1) return;
  const i = n[0],
    r = t.getPanelData(i);
  r?.kind === "agent" && r.agentId === e || (t.setPanelData(i, {
    kind: "agent",
    agentId: e
  }), t.setFocusedPanel(i));
}
function yan(t, e) {
  const n = e(t);
  if (n === void 0) return !1;
  if (jf(n)) return !0;
  const i = n.subagentParentId;
  if (!(i !== void 0 && i.length > 0 && !y1(n))) return !1;
  const s = e(i);
  return s !== void 0 && jf(s);
}
function GEx({
  manager: t,
  targetPanelId: e,
  zone: n,
  getAgentHeader: i,
  stagedTileService: r,
  splitPanel: s
}) {
  const o = e && t.getPanelData(e) !== void 0 ? e : TNt(t);
  if (!o) return;
  const a = t.getPanelData(o);
  if (!a) return;
  if (n === "center" && a.kind === "empty") return t.setFocusedPanel(o), o;
  const l = cBb(a, i),
    c = Hnu(n),
    u = GEt(),
    d = s(t, o, c.direction, c.position, {
      kind: "empty",
      draftId: u
    });
  if (d) return l !== void 0 && r.loadOrCreateDraft(u, {
    targetEnvironment: l
  }), t.setFocusedPanel(d), d;
}
function qEx({
  manager: t,
  draftId: e,
  targetPanelId: n,
  zone: i,
  stagedTileService: r,
  splitPanel: s
}) {
  const o = t.getPanelData(n);
  if (i === "center" && o?.kind === "empty") return o.draftId !== e && r.disposeDraft(o.draftId), t.setPanelData(n, {
    kind: "empty",
    draftId: e
  }) ? n : void 0;
  const a = Hnu(i);
  return s(t, n, a.direction, a.position, {
    kind: "empty",
    draftId: e
  }) ?? void 0;
}
function zEx({
  selectedAgentId: t,
  onSelectAgent: e,
  storageService: n,
  alertDialogService: i,
  agentRepositoryService: r,
  stagedTileService: s
}) {
  const o = Qe(Zr),
    a = Qe(no),
    l = Qe(Jp),
    c = bk(() => {
      Pon(l) && MBb(l);
    }, [l]),
    u = ZDe(),
    d = jo(u),
    h = JS(),
    p = jo(t),
    f = jo(e),
    g = jo(i),
    _ = jo(r),
    b = jo(a),
    y = bk((pt, mt, bt, It, Et) => pt.splitPreservingRelativeAreas(mt, bt, It, Et), []),
    S = bk((pt, mt) => pt.closePreservingRelativeAreas(mt), []),
    k = BEx({
      storageService: n,
      getHeaderForDraftLeafMigration: pt => r.getAgentHeader(pt)
    });
  ban(() => {
    const pt = new Set();
    for (const [, mt] of k.getSnapshot().tilesetsById) _Bb(mt.layout, pt);
    s.sweepOrphans(pt);
  }, [s, k]);
  const w = elu(pt => k.subscribe(pt), () => k.getSnapshot(), () => k.getSnapshot()),
    T = zu(r.agents);
  ban(() => {
    for (const [pt, mt] of w.tilesetsById) {
      const bt = XXb(mt.layout, It => {
        const Et = r.getAgentHeader(It);
        return Et ? {
          source: Et.source
        } : void 0;
      });
      bt.migratedLeafCount > 0 && k.updateTilesetLayout(pt, bt.layout);
    }
  }, [T, r, w.tilesetsById, k]);
  const I = hno(() => NEx(w.tilesetsById), [w.tilesetsById]),
    A = jo(I),
    P = bk(pt => pt.getPanelIds().length, []),
    M = bk(({
      tilesetId: pt,
      creationTrigger: mt,
      creationSource: bt,
      entrypoint: It,
      keybinding: Et,
      manager: Tt,
      dragged: Gt
    }) => {
      o.trackEvent("agent_layout.tileset_created", {
        creationId: xi(),
        tilesetId: pt,
        creationTrigger: mt,
        creationSource: bt,
        draggedItemKind: Gt?.kind === "new-agent" ? "new_agent" : Gt?.kind,
        entrypoint: It,
        keybinding: Et,
        tilesetSize: P(Tt)
      });
    }, [o, P]),
    N = bk(({
      tilesetId: pt,
      manager: mt,
      action: bt,
      entrypoint: It,
      keybinding: Et,
      direction: Tt,
      dropZone: Gt,
      sourceTilesetId: jt
    }) => {
      o.trackEvent("agent_layout.tileset_mutated", {
        mutationId: xi(),
        tilesetId: pt,
        action: bt,
        entrypoint: It,
        keybinding: Et,
        tilesetSize: P(mt),
        direction: Tt,
        dropZone: Gt,
        sourceTilesetId: jt
      });
    }, [o, P]),
    O = bk(({
      tilesetId: pt,
      tilesetSize: mt,
      action: bt,
      entrypoint: It,
      keybinding: Et,
      direction: Tt,
      dropZone: Gt,
      sourceTilesetId: jt
    }) => {
      o.trackEvent("agent_layout.tileset_mutated", {
        mutationId: xi(),
        tilesetId: pt,
        action: bt,
        entrypoint: It,
        keybinding: Et,
        tilesetSize: mt,
        direction: Tt,
        dropZone: Gt,
        sourceTilesetId: jt
      });
    }, [o]),
    U = bk(pt => A.current.tilesetIdByAgentId.get(pt), [A]),
    j = bk(pt => {
      const mt = I.tilesetIdByAgentId.get(pt);
      return mt === void 0 ? tQb : I.agentIdsByTileset.get(mt) ?? tQb;
    }, [I]),
    $ = I.agentIdsInAnyTileset,
    H = I.draftIdsInAnyTileset,
    W = t !== void 0 && u && yan(t, pt => r.getAgentHeader(pt)),
    z = vOI({
      selectedAgentId: t,
      isProjectConversation: W
    }),
    [K, G] = SEx(null),
    Y = pno(null),
    Q = hno(() => K !== null || !z || t === void 0 ? null : Unu({
      initialAgentIds: [t],
      focusedAgentId: t
    }), [z, K]),
    X = jo(Q);
  Jau(() => {
    Q === null || t === void 0 || rQb(Q, t);
  }, [t, Q]);
  const ee = pno(void 0),
    te = pno(void 0),
    ie = bk(() => {
      Y.current?.dispose(), Y.current = null, ee.current = void 0, te.current = void 0, G(null);
    }, []),
    re = bk((pt, mt) => {
      const bt = new FLI(pt, mt, (It, Et) => {
        k.updateTilesetLayout(It, Et);
      });
      return Y.current = bt, G(bt), bt;
    }, [k]),
    se = bk(pt => {
      const mt = Y.current;
      if (mt && mt.tilesetId === pt) return mt;
      ie();
      let bt = k.getSnapshot().tilesetsById.get(pt);
      if (!bt) return;
      if (d.current) {
        const Et = new Set();
        vBb(bt.layout, Et);
        let Tt = !1;
        for (const Gt of Et) {
          if (!yan(Gt, Wt => _.current.getAgentHeader(Wt))) continue;
          const Ft = k.removeAgentFromTileset(pt, Gt);
          if (Tt ||= Ft !== void 0, Ft?.disbanded) return;
        }
        if (Tt) {
          const Gt = k.getSnapshot().tilesetsById.get(pt);
          if (!Gt) return;
          bt = Gt;
        }
      }
      const It = Unu({
        initialAgentIds: []
      });
      return It.restoreLayout(bt.layout), re(pt, It);
    }, [_, d, re, k, ie]),
    oe = bk(pt => {
      const bt = k.getSnapshot().tilesetsById.get(pt)?.editorPanelVisiblePreference;
      if (bt !== void 0) return bt;
      const It = h.getSnapshot().editorPanelVisible;
      return k.setTilesetEditorPanelVisibilityPreference(pt, It), It;
    }, [h, k]),
    le = bk((pt, mt) => {
      mt && !h.isEditorPanelIntendedVisibleForAgent(pt) || h.setEditorPanelVisibilityForAgent(pt, mt);
    }, [h]),
    ce = bk((pt, mt) => {
      if (pt === void 0) return;
      mt.cause === "navigation" && (te.current = pt), mt.tilesetId !== void 0 && le(pt, oe(mt.tilesetId));
      const bt = mt.cause === "navigation",
        It = mt.cause === "focus-sync";
      if (pt !== p.current) {
        f.current(pt, {
          resetSelectedSubagent: bt,
          promoteEmptyStateDraft: mt.promoteEmptyStateDraft,
          preservePendingNestedSelection: It,
          skipTilesetRouting: !0
        });
        return;
      }
      f.current(pt, {
        preserveEditorPanelVisibility: !0,
        resetSelectedSubagent: bt,
        preservePendingNestedSelection: It,
        promoteEmptyStateDraft: mt.promoteEmptyStateDraft,
        skipTilesetRouting: !0
      }), mt.tilesetId !== void 0 && h.syncEditorPanelVisibilityForAgent(pt);
    }, [le, oe, h, f, p]),
    ae = bk((pt, mt) => {
      const bt = se(pt);
      if (bt) {
        if (mt) {
          const It = CNt(bt.manager, mt);
          if (It === void 0) {
            ie(), k.setActiveTilesetId(void 0);
            return;
          }
          te.current = mt, bt.manager.focusedPanelId !== It && bt.manager.setFocusedPanel(It);
        }
        k.setActiveTilesetId(pt);
      }
    }, [se, k, ie]),
    de = bk(() => {
      ie(), k.setActiveTilesetId(void 0);
    }, [k, ie]),
    ue = bk((pt, mt) => {
      const bt = Y.current;
      if (!bt) return;
      const It = jnu(bt.manager, pt);
      if (It !== void 0) return bt.manager.focusedPanelId !== It && bt.manager.setFocusedPanel(It), k.setActiveTilesetId(bt.tilesetId), bt.tilesetId;
      const Et = bt.manager.focusedPanelId;
      if (!Et) return;
      const Tt = bt.manager.getPanelData(Et);
      if (Tt) {
        if (Tt.kind === "empty") {
          if (Tt.draftId !== pt && s.disposeDraft(Tt.draftId), !bt.manager.setPanelData(Et, {
            kind: "empty",
            draftId: pt
          })) return;
        } else if (Tt.kind === "agent") {
          if (_.current.getAgentHeader(Tt.agentId)?.isArchived.value !== !0 && mt?.replaceFocusedAgent !== !0 || !bt.manager.setPanelData(Et, {
            kind: "empty",
            draftId: pt
          })) return;
        } else return;
        return bt.manager.setFocusedPanel(Et), k.setActiveTilesetId(bt.tilesetId), k.updateTilesetLayout(bt.tilesetId, bt.manager.getLayout()), bt.tilesetId;
      }
    }, [_, s, k]),
    pe = bk(pt => {
      const mt = Et => {
          const Tt = Y.current;
          return Tt === null || Et(Tt.manager) === void 0 ? void 0 : Tt.tilesetId;
        },
        bt = _.current.getAgentHeader(pt);
      if (!bt) return !1;
      if (d.current && yan(pt, Et => _.current.getAgentHeader(Et))) return de(), !1;
      if (bt.source === "draft") {
        if (lN(bt.id)) return de(), !1;
        const Et = bt.id,
          Tt = A.current.tilesetIdByDraftId.get(Et) ?? mt(Ft => jnu(Ft, Et));
        if (Tt === void 0) return de(), !1;
        const Gt = se(Tt);
        if (!Gt) return !1;
        const jt = jnu(Gt.manager, Et);
        return jt === void 0 ? (de(), !1) : (te.current = bt.id, Gt.manager.focusedPanelId !== jt && Gt.manager.setFocusedPanel(jt), k.setActiveTilesetId(Tt), _.current.markDraftSeenInSidebar(bt.id), !0);
      }
      const It = U(pt) ?? mt(Et => CNt(Et, pt));
      return It === void 0 ? (de(), !1) : (ae(It, pt), !1);
    }, [ae, se, de, k, U, A]);
  ban(() => {
    const pt = h.onDidChange(mt => {
      const bt = k.getSnapshot(),
        It = bt.activeTilesetId;
      if (!It) return;
      const Et = bt.tilesetsById.get(It);
      Et && Et.editorPanelVisiblePreference !== mt.editorPanelVisible && k.setTilesetEditorPanelVisibilityPreference(It, mt.editorPanelVisible);
    });
    return () => pt.dispose();
  }, [h, A, k]);
  const me = bk(pt => {
      const mt = Y.current;
      if (!mt) return;
      const bt = CNt(mt.manager, pt);
      bt !== void 0 && (mt.manager.focusedPanelId !== bt && mt.manager.setFocusedPanel(bt), ce(pt, {
        cause: "focus-sync",
        tilesetId: mt.tilesetId
      }));
    }, [ce]),
    fe = bk((pt, mt) => {
      const bt = Y.current;
      if (!bt) return;
      const It = CNt(bt.manager, pt);
      It && (bt.manager.setPanelData(It, {
        kind: "agent",
        agentId: mt
      }), k.updateTilesetLayout(bt.tilesetId, bt.manager.getLayout()));
    }, [k]),
    be = bk(async pt => {
      const bt = _.current.getAgentHeader(pt)?.name.value.trim() || "this agent";
      return g.current.confirm({
        title: `Move ${bt}?`,
        description: "Agents can only belong to one group. Moving this agent will remove it from its current group.",
        primaryLabel: "Move",
        regretLabel: "Cancel"
      });
    }, [_, g]),
    ge = bk(pt => _.current.getAgentHeader(pt), [_]),
    _e = bk(() => {
      const pt = Y.current;
      if (pt) return $nu(pt.manager);
      const mt = p.current;
      if (mt === void 0) return [];
      const bt = _.current.getAgentHeader(mt);
      return !bt || bt.source === "draft" ? [] : [mt];
    }, [_, p]),
    Ee = bk(pt => {
      o.trackEvent("glass.projects.agent_add_blocked", {
        reason: "tiling_blocked",
        entrypoint: pt === "sidebar_alt_click" ? "sidebar_alt_click" : "tileset_drop"
      }), g.current.alert({
        title: "Can't group these chats",
        description: "Project chats split inside their project view and can't be grouped with other chats."
      });
    }, [g, o]),
    ye = bk((pt, mt) => {
      if (!d.current) return !1;
      if (pt.kind === "agent" && yan(pt.agentId, ge)) return !0;
      for (const It of mt) if (yan(It, ge)) return !0;
      return !1;
    }, [ge, d]),
    Te = bk(pt => {
      const mt = tlu(pt, ge);
      return !ye(mt, _e());
    }, [_e, ge, ye]),
    Ce = bk((pt, mt, bt) => {
      const It = A.current.tilesetIdByAgentId.get(pt);
      if (It === void 0 || It === mt) return;
      const Et = k.removeAgentFromTileset(It, pt);
      if (Et) {
        if (bt?.entrypoint) {
          const Tt = k.getSnapshot().tilesetsById.get(It);
          O({
            tilesetId: It,
            tilesetSize: Tt ? WEx(Tt.layout) : 1,
            action: "move_agent_out",
            entrypoint: bt.entrypoint
          });
        }
        Et.disbanded && Et.remainingAgentId !== void 0 && Et.editorPanelVisiblePreference !== void 0 && le(Et.remainingAgentId, Et.editorPanelVisiblePreference);
      }
    }, [le, A, k, O]),
    De = bk((pt, mt, bt) => GEx({
      manager: pt,
      targetPanelId: mt,
      zone: bt,
      getAgentHeader: It => _.current.getAgentHeader(It),
      stagedTileService: s,
      splitPanel: y
    }), [_, y, s]),
    Re = bk(pt => {
      c();
      const mt = MEx();
      return ie(), k.addTileset({
        id: mt,
        name: "Tileset",
        primaryWorkspaceKey: void 0,
        workspaceKeys: [],
        editorPanelVisiblePreference: h.getSnapshot().editorPanelVisible,
        layout: pt.getLayout()
      }), re(mt, pt), k.setActiveTilesetId(mt), mt;
    }, [c, h, re, k, ie]),
    Me = bk((pt, mt) => {
      const bt = [...new Set(pt)],
        It = Unu({
          initialAgentIds: bt,
          focusedAgentId: mt
        }),
        Et = Re(It);
      return ce(mt ?? xon(It), {
        cause: "navigation",
        tilesetId: Et
      }), Et;
    }, [Re, ce]),
    Fe = bk(pt => {
      if (d.current && yan(pt, ge)) return;
      const mt = X.current;
      if (mt !== null && (rQb(mt, pt), llu(mt) === pt)) return Re(mt);
      const bt = _.current.getAgentHeader(pt);
      if (!bt) return;
      if (bt.source !== "draft") return Me([pt], pt);
      const It = vJs.initialize({
        root: {
          type: "leaf",
          id: "panel-1",
          data: {
            kind: "empty",
            draftId: pt
          }
        },
        config: {
          minPanelSize: SIs
        }
      });
      return It.setFocusedPanel("panel-1"), Re(It);
    }, [_, Re, Me, ge, d, X]),
    we = bk((pt, mt, bt, It, Et) => {
      const Tt = vJs.initialize({
        root: {
          type: "branch",
          id: "branch-1",
          direction: bt,
          ratio: .5,
          children: [{
            type: "leaf",
            id: "panel-1",
            data: pt
          }, {
            type: "leaf",
            id: "panel-2",
            data: mt
          }]
        },
        config: {
          minPanelSize: SIs
        }
      });
      Tt.setFocusedPanel(It);
      const Gt = Re(Tt);
      if (Et !== void 0) {
        const jt = _.current.getAgentHeader(Et);
        jt && jt.source !== "draft" && ce(Et, {
          cause: "navigation",
          tilesetId: Gt,
          promoteEmptyStateDraft: !1
        });
      }
      return It;
    }, [Re, ce]),
    $e = bk((pt, mt, bt, It) => qEx({
      manager: pt,
      draftId: mt,
      targetPanelId: bt,
      zone: It,
      stagedTileService: s,
      splitPanel: y
    }), [y, s]),
    Le = bk(pt => _.current.getAgentHeader(pt)?.source === "draft", [_]),
    qe = bk(async (pt, mt, bt, It) => {
      const Et = It?.entrypoint ?? "tileset_drop_target",
        Tt = tlu(pt, wn => _.current.getAgentHeader(wn));
      if (Tt.kind === "unknown") return;
      const Gt = Y.current,
        jt = X.current,
        Ft = Gt != null ? $nu(Gt.manager) : jt !== null ? $nu(jt) : _e();
      if (ye(Tt, Ft)) {
        Ee(Et);
        return;
      }
      const Wt = p.current ?? (jt !== null ? llu(jt) : void 0);
      let nn = Gt,
        tn = !1;
      if (!nn) {
        if (Tt.kind === "agent" && U(Tt.agentId) !== void 0) {
          if (!(await be(Tt.agentId))) return;
          tn = !0;
        }
        if (Y.current !== null) return;
        const wn = p.current ?? (X.current !== null ? llu(X.current) : void 0);
        if (Wt === void 0 || wn !== Wt) return;
        Fe(Wt), nn = Y.current;
      }
      if (!nn) return;
      switch (Tt.kind) {
        case "new-agent":
          {
            De(nn.manager, mt, bt) !== void 0 && N({
              tilesetId: nn.tilesetId,
              manager: nn.manager,
              action: "drop_new_agent",
              entrypoint: Et,
              dropZone: bt
            });
            return;
          }
        case "draft":
          if (!$e(nn.manager, Tt.draftId, mt, bt)) return;
          N({
            tilesetId: nn.tilesetId,
            manager: nn.manager,
            action: "drop_draft",
            entrypoint: Et,
            dropZone: bt
          });
          return;
        case "agent":
          break;
      }
      const gn = nn.tilesetId,
        Tn = wn => {
          const fn = bt === "center" ? wn.manager.getPanelData(mt) : void 0;
          bBb({
            manager: wn.manager,
            agentId: Tt.agentId,
            targetPanelId: mt,
            zone: bt,
            isDraftId: Le,
            splitPanel: y
          }) && (fn?.kind === "empty" && s.disposeDraft(fn.draftId), ce(Tt.agentId, {
            cause: "navigation",
            tilesetId: gn
          }), N({
            tilesetId: gn,
            manager: wn.manager,
            action: iQb(Tt),
            entrypoint: Et,
            dropZone: bt,
            sourceTilesetId: In
          }));
        },
        In = U(Tt.agentId);
      if (In !== void 0 && In !== gn) {
        if (!tn && !(await be(Tt.agentId))) return;
        const wn = Y.current;
        if (!wn || wn.tilesetId !== gn) return;
        Ce(Tt.agentId, gn, {
          entrypoint: Et
        });
      }
      const en = Y.current;
      !en || en.tilesetId !== gn || Tn(en);
    }, [De, _, be, Fe, _e, Le, ye, $e, Ce, ce, p, Ee, y, s, X, N, U]),
    Ue = bk(async (pt, mt, bt) => {
      const It = bt?.entrypoint ?? "standalone_drop_target",
        Et = bt?.anchor ?? "selected",
        Tt = tlu(pt, In => _.current.getAgentHeader(In));
      if (Tt.kind === "unknown") return;
      const Gt = p.current;
      if (ye(Tt, _e())) {
        Ee(It);
        return;
      }
      if (!Gt) {
        if (Tt.kind === "new-agent") return;
        const {
            kept: In,
            added: en
          } = uBb(Tt.kind === "draft" ? {
            kind: "empty",
            draftId: Tt.draftId
          } : {
            kind: "agent",
            agentId: Tt.agentId
          }),
          [wn, fn] = mt === "left" || mt === "top" ? [en, In] : [In, en];
        we(wn, fn, mt === "left" || mt === "right" ? "horizontal" : "vertical", wn === en ? "panel-1" : "panel-2", Tt.kind === "agent" ? Tt.agentId : void 0);
        const Vn = Y.current;
        Vn && (M({
          tilesetId: Vn.tilesetId,
          creationTrigger: "drop",
          creationSource: "empty_state",
          entrypoint: It,
          manager: Vn.manager,
          dragged: Tt
        }), N({
          tilesetId: Vn.tilesetId,
          manager: Vn.manager,
          action: iQb(Tt),
          entrypoint: It,
          dropZone: mt
        }));
        return;
      }
      const jt = In => Et === "focused" ? TNt(In.manager) : CNt(In.manager, Gt) ?? TNt(In.manager),
        Ft = Tt.kind === "agent" ? U(Tt.agentId) ?? void 0 : void 0,
        Wt = (In, en, wn) => {
          switch (Tt.kind) {
            case "new-agent":
              {
                De(In.manager, wn, mt) !== void 0 && N({
                  tilesetId: en,
                  manager: In.manager,
                  action: "drop_new_agent",
                  entrypoint: It,
                  dropZone: mt
                });
                return;
              }
            case "draft":
              if (!wn || !$e(In.manager, Tt.draftId, wn, mt)) return;
              N({
                tilesetId: en,
                manager: In.manager,
                action: "drop_draft",
                entrypoint: It,
                dropZone: mt
              });
              return;
            case "agent":
              bBb({
                manager: In.manager,
                agentId: Tt.agentId,
                targetPanelId: wn,
                zone: mt,
                isDraftId: Le,
                splitPanel: y
              }) && (k.setActiveTilesetId(en), ce(Tt.agentId, {
                cause: "navigation",
                tilesetId: en
              }), N({
                tilesetId: en,
                manager: In.manager,
                action: "drop_agent",
                entrypoint: It,
                dropZone: mt,
                sourceTilesetId: Ft
              }));
              return;
            default:
              return;
          }
        },
        nn = Et === "focused" ? Y.current : void 0,
        tn = nn?.tilesetId ?? U(Gt);
      if (Tt.kind === "agent" && Ft !== void 0 && Ft !== tn) {
        if (!(await be(Tt.agentId))) return;
        Ce(Tt.agentId, tn, {
          entrypoint: It
        });
      }
      if (tn === void 0) {
        const In = Fe(Gt);
        if (!In) return;
        const en = Y.current;
        if (!en || en.tilesetId !== In) return;
        const wn = _.current.getAgentHeader(Gt);
        M({
          tilesetId: In,
          creationTrigger: "drop",
          creationSource: wn?.id === uh ? "empty_state" : "standalone_agent",
          entrypoint: It,
          manager: en.manager,
          dragged: Tt
        }), Wt(en, In, jt(en));
        return;
      }
      const gn = nn ?? se(tn);
      if (!gn) return;
      const Tn = jt(gn);
      Tn && Wt(gn, tn, Tn);
    }, [De, be, Fe, se, _e, Le, ye, $e, Ce, p, ce, Ee, y, k, U, M, N]),
    Pe = bk((pt, mt, bt, It) => {
      const Et = Y.current,
        Tt = Et?.manager;
      if (!Et || !Tt) return;
      const Gt = (Tt.getPanelData(pt) !== void 0 ? pt : void 0) ?? TNt(Tt);
      if (!Gt) return;
      const jt = bt ?? {
          kind: "empty",
          draftId: GEt()
        },
        Ft = cBb(Tt.getPanelData(Gt), nn => _.current.getAgentHeader(nn)),
        Wt = y(Tt, Gt, mt, "after", jt);
      return Wt && (Tt.setFocusedPanel(Wt), jt.kind === "empty" && (Ft && s.loadOrCreateDraft(jt.draftId, {
        targetEnvironment: Ft
      }), _ru(Wt, Tt, _.current)), It && N({
        tilesetId: Et.tilesetId,
        manager: Tt,
        action: "split",
        entrypoint: It.entrypoint,
        keybinding: It.keybinding,
        direction: mt
      })), Wt ?? void 0;
    }, [_, y, s, N]),
    Oe = bk((pt, mt, bt) => {
      const It = Y.current?.manager,
        Et = p.current,
        Tt = Pon(l),
        Gt = Et === void 0 || lN(Et);
      if (It && !(It !== void 0 && Tt && Gt)) {
        const Ft = TNt(It);
        return Ft ? (c(), Pe(Ft, pt, mt, bt)) : void 0;
      }
      if (Et) {
        const Ft = Fe(Et);
        if (!Ft) return;
        const Wt = Y.current?.manager;
        if (Wt) {
          if (bt) {
            const tn = _.current.getAgentHeader(Et);
            M({
              tilesetId: Ft,
              creationTrigger: "split",
              creationSource: tn?.id === uh ? "empty_state" : "standalone_agent",
              entrypoint: bt.entrypoint,
              keybinding: bt.keybinding,
              manager: Wt
            });
          }
          const nn = TNt(Wt);
          if (nn) return Pe(nn, pt, mt, bt);
        }
      } else {
        const {
          kept: Ft,
          added: Wt
        } = uBb(mt);
        mt === void 0 && Wt.kind === "empty" && s.loadOrCreateDraft(Wt.draftId, {
          targetEnvironment: _.current.getEmptyStateDraft().header.targetEnvironment
        });
        const nn = Wt.kind === "empty" ? Wt.draftId : void 0;
        we(Ft, Wt, pt, "panel-2", nn), bt && Y.current && (M({
          tilesetId: Y.current.tilesetId,
          creationTrigger: "split",
          creationSource: "empty_state",
          entrypoint: bt.entrypoint,
          keybinding: bt.keybinding,
          manager: Y.current.manager
        }), N({
          tilesetId: Y.current.tilesetId,
          manager: Y.current.manager,
          action: "split",
          entrypoint: bt.entrypoint,
          keybinding: bt.keybinding,
          direction: pt
        }));
        const tn = Y.current;
        return tn && _ru("panel-2", tn.manager, _.current), "panel-2";
      }
    }, [_, we, c, l, p, Fe, s, M, N, Pe]),
    Je = pno(void 0),
    it = bk(async pt => {
      if (_.current.getAgentHeader(pt)?.source === "draft") return !0;
      try {
        return (await _.current.getOrCreateTileDraft(pt)).dispose(), !0;
      } catch {
        return !1;
      }
    }, [_]),
    rt = bk(pt => _.current.getAgentHeader(pt)?.hasBeenInSidebar?.value === !0, [_]),
    Ke = bk(async pt => jEx(pt, _.current, s), [_, s]),
    nt = bk(async (pt, mt) => {
      const bt = pt.tilesetId;
      if (Je.current !== bt) {
        Je.current = bt;
        try {
          const It = [...new Set(mt.flatMap(Wt => Wt.data.kind === "empty" ? [Wt.data.draftId] : []))];
          if (It.length === 0 || !(await Promise.all(It.map(Wt => it(Wt)))).every(Boolean) || Y.current?.tilesetId !== bt) return;
          const Gt = nQb(pt.manager);
          if (!Gt || Gt.some(Wt => Wt.data.kind === "agent")) return;
          const jt = HEx(Gt, pt.manager.focusedPanelId);
          if (jt === void 0) return;
          const Ft = Gt.length === 1 && !rt(jt);
          if (ie(), k.removeTileset(bt), $Ex({
            draftIds: Gt.flatMap(Wt => Wt.data.kind === "empty" ? [Wt.data.draftId] : []),
            stagedTileService: s,
            promotedDraftId: jt
          }), Ft && (await Ke(jt))) {
            f.current(void 0, {
              promoteEmptyStateDraft: !1
            });
            return;
          }
          _.current.markDraftSeenInSidebar(jt), f.current(jt, {
            promoteEmptyStateDraft: !1,
            skipTilesetRouting: !0
          });
        } finally {
          Je.current === bt && (Je.current = void 0);
        }
      }
    }, [rt, it, f, Ke, s, k, ie]),
    ze = bk(pt => {
      if (Je.current === pt.tilesetId) return !0;
      const mt = pt.manager,
        bt = nQb(mt);
      if (!bt) return !1;
      const It = bt.length,
        Et = bt.filter(jt => jt.data.kind === "agent");
      if (!(It <= 1)) return !1;
      const Gt = pt.tilesetId;
      if (It === 1 && Et.length === 1) {
        const jt = oe(Gt);
        ie(), k.removeTileset(Gt);
        const Ft = Et[0]?.data;
        return !Ft || Ft.kind !== "agent" || (le(Ft.agentId, jt), f.current(Ft.agentId, {
          resetSelectedSubagent: !0,
          skipTilesetRouting: !0
        })), !0;
      }
      return nt(pt, bt), !0;
    }, [le, nt, oe, f, k, ie]),
    ct = bk((pt, mt) => {
      const bt = Y.current;
      if (!bt) return;
      const It = bt.manager.getPanelData(pt);
      S(bt.manager, pt) && (It?.kind === "empty" && s.disposeDraft(It.draftId), mt && N({
        tilesetId: bt.tilesetId,
        manager: bt.manager,
        action: "remove_tile",
        entrypoint: mt.entrypoint,
        keybinding: mt.keybinding
      }), !ze(bt) && ce(NLI(bt.manager), {
        cause: "focus-sync",
        tilesetId: bt.tilesetId
      }));
    }, [S, ze, ce, s, N]),
    ht = bk(pt => {
      const mt = Y.current;
      if (!mt || ze(mt)) return;
      const bt = TNt(mt.manager);
      bt !== void 0 && ct(bt, pt);
    }, [ct, ze]),
    xe = bk(pt => {
      const mt = Y.current?.manager;
      if (!mt) return;
      mt.setFocusedPanel(pt);
      const bt = mt.getPanelData(pt);
      bt?.kind === "agent" && ce(bt.agentId, {
        cause: "focus-sync",
        tilesetId: Y.current?.tilesetId
      });
    }, [ce]),
    lt = bk(pt => {
      const mt = Y.current?.manager;
      if (!mt) return;
      const bt = DLI(mt, pt);
      bt && xe(bt);
    }, [xe]),
    He = bk(() => {
      const pt = Y.current?.manager;
      if (!pt) return;
      const mt = fBb(pt);
      mt && xe(mt);
    }, [xe]),
    Ne = bk(() => {
      const pt = Y.current?.manager;
      if (!pt) return;
      const mt = gBb(pt);
      mt && xe(mt);
    }, [xe]);
  Jau(() => {
    const pt = w.activeTilesetId,
      mt = Y.current?.tilesetId;
    if (pt !== mt) {
      if (pt === void 0) {
        ie();
        return;
      }
      se(pt);
    }
  }, [se, w.activeTilesetId, ie]);
  const tt = elu(pt => {
      const mt = Y.current?.manager;
      return mt ? mt.subscribe("panel-focused", pt) : () => {};
    }, () => Y.current?.manager.focusedPanelId ?? null, () => null),
    ot = elu(pt => {
      const mt = Y.current?.manager;
      if (!mt) return () => {};
      const bt = mt.subscribe("panel-focused", pt),
        It = mt.subscribe("panel-data-changed", pt);
      return () => {
        bt(), It();
      };
    }, () => {
      const pt = Y.current?.manager;
      if (pt?.focusedPanelId) return lBb(pt, pt.focusedPanelId);
    }, () => {
      const pt = Y.current?.manager;
      if (pt?.focusedPanelId) return lBb(pt, pt.focusedPanelId);
    });
  ban(() => {
    const pt = Y.current?.manager;
    if (!pt) return;
    const mt = ({
      panelId: bt
    }) => {
      Fjb(bt, pt, _.current);
    };
    return mt({
      panelId: pt.focusedPanelId
    }), pt.subscribe("panel-focused", mt);
  }, [K]), du("exitTilesetRequested", de), du("restoreDraftIntoFocusedTileRequested", ({
    draftId: pt
  }) => {
    ue(pt, {
      replaceFocusedAgent: !0
    });
  }), Jau(() => {
    const pt = Y.current;
    if (!pt) {
      ee.current = void 0;
      return;
    }
    const mt = pt.manager.focusedPanelId;
    if (!mt) {
      ee.current = void 0;
      return;
    }
    const bt = {
        tilesetId: pt.tilesetId,
        panelId: mt
      },
      It = ee.current;
    ee.current = bt;
    const Et = pt.manager.getPanelData(mt);
    if (Et) {
      if (Et.kind === "agent") {
        const Tt = r.getAgentHeader(Et.agentId),
          Gt = Tt !== void 0 && Tt.isArchived.value !== !0,
          jt = te.current;
        if (jt !== void 0 && t === jt && Et.agentId === jt && (te.current = void 0), Gt && DEx({
          previousFocus: It,
          currentFocus: bt,
          selectedAgentId: t,
          focusedAgentId: Et.agentId,
          pendingNavigationAgentId: jt
        })) ce(Et.agentId, {
          cause: "focus-sync",
          tilesetId: pt.tilesetId,
          promoteEmptyStateDraft: !1
        });else if (Gt && t === Et.agentId) {
          const Ft = oe(pt.tilesetId);
          h.getSnapshot().editorPanelVisible !== Ft && le(Et.agentId, Ft);
        } else if (!Gt && t !== Et.agentId && eQb(It, bt)) {
          const Ft = xon(pt.manager, Wt => {
            const nn = r.getAgentHeader(Wt);
            return nn !== void 0 && nn.isArchived.value !== !0;
          });
          if (Ft !== void 0 && Ft !== t) {
            const Wt = CNt(pt.manager, Ft);
            Wt && pt.manager.setFocusedPanel(Wt), ce(Ft, {
              cause: "focus-sync",
              tilesetId: pt.tilesetId,
              promoteEmptyStateDraft: !1
            });
          }
        }
      } else if (Et.kind === "empty") {
        const Tt = te.current;
        Tt !== void 0 && t === Tt && Et.draftId === Tt && (te.current = void 0);
        const Gt = oe(pt.tilesetId);
        h.getSnapshot().editorPanelVisible !== Gt && (Gt && !h.isEditorPanelIntendedVisibleForAgent(Et.draftId) || h.setEditorPanelVisibility({
          source: "transient",
          visible: Gt
        }));
        const jt = r.getAgentHeader(Et.draftId);
        jt?.source === "draft" && !lN(jt.id) && !tTe(jt.id) ? (r.markDraftSeenInSidebar(jt.id), t !== jt.id && ce(jt.id, {
          cause: "navigation",
          promoteEmptyStateDraft: !1
        })) : t !== void 0 && f.current(void 0, {
          promoteEmptyStateDraft: !1,
          preserveEditorPanelVisibility: !0
        });
      }
    }
  }, [r, le, oe, ot, h, f, ce, t, K, tt]), ban(() => {
    if (K && !ze(K)) return K.manager.subscribeAll(pt => {
      switch (pt.type) {
        case "layout-changed":
        case "panel-data-changed":
          ze(K);
          break;
        default:
          break;
      }
    });
  }, [ze, K]), ban(() => {
    if (!K || !u) return;
    const pt = new Map(T.map(bt => [bt.id, bt])),
      mt = bt => pt.get(bt) ?? _.current.getAgentHeader(bt);
    for (const bt of [...K.manager.getPanelIds()]) {
      const It = K.manager.getPanelData(bt);
      It?.kind === "agent" && yan(It.agentId, mt) && S(K.manager, bt);
    }
  }, [T, _, S, u, K]), ban(() => () => {
    Y.current?.dispose();
  }, []);
  const gt = hno(() => w.activeTilesetId !== void 0 ? {
    kind: "tiled",
    tilesetId: w.activeTilesetId
  } : {
    kind: "standalone"
  }, [w.activeTilesetId]);
  return hno(() => ({
    mode: gt,
    manager: K?.manager ?? Q,
    tiledAgentIds: $,
    tiledDraftIds: H,
    tilesetIdForAgent: U,
    tilesetPeersOfAgent: j,
    navigateToAgent: pe,
    focusAgentTile: me,
    retargetAgent: fe,
    canAcceptDropAgent: Te,
    dropAgentOnPanel: qe,
    dropAgentOnSelectedAgent: Ue,
    splitTile: Pe,
    splitActiveTile: Oe,
    closeTile: ct,
    closeFocusedTile: ht,
    focusedStagedTileId: ot,
    focusAdjacentTile: lt,
    focusNextTile: He,
    focusPreviousTile: Ne,
    exitToStandalone: de
  }), [Te, ct, ht, qe, Ue, de, me, lt, He, Ne, ot, gt, pe, fe, K, Q, Oe, Pe, $, H, U, j]);
}
F0(), T1e(), E(), a3(), Yn();
import { useCallback as HJi } from "./react-runtime/react/esm-index-production.js";
function clu() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function VEx(t, e, n, i, r, s) {
  try {
    var o = clu();
    const {
        agentRepositoryService: a,
        logService: l,
        resolvedAgentReference: c
      } = n,
      u = o.u(a.getAgent(t)),
      d = o.u(a.getAgent(e));
    try {
      const h = u ?? (c?.header.id === t ? c : void 0),
        f = (r === "source" ? h : d ?? h)?.workspaceFactory.workspace.value;
      if (!f) {
        l.warn(`[GlassRoot] migration_tab_transition.${i}_unavailable oldAgentId=${t} newAgentId=${e}`);
        return;
      }
      return s(t9(f, dh), h, d);
    } catch (h) {
      l.error(`[GlassRoot] migration_tab_transition.${i}_failed oldAgentId=${t} newAgentId=${e}`, h);
      return;
    }
  } catch (a) {
    o.e = a;
  } finally {
    o.d();
  }
}