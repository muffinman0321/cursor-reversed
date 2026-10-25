function guw({
  anchoredTraysEnabled: t,
  editor: e,
  mentionExpandedSections: n,
  mentionPosition: i,
  mentionQuery: r,
  mentionSuggestions: s,
  onMentionMenuTelemetry: o,
  setMentionExpandedSections: a,
  setMentionPosition: l,
  setMentionQuery: c
}) {
  const {
      items: u,
      loading: d = !1,
      pendingStatusText: h,
      onQueryChange: p,
      refresh: f,
      onSelect: g,
      renderPastChatTooltip: _,
      renderPastChatIcon: b,
      resolve: y,
      resolveMentionTooltip: S,
      resolvePastChatChipIcon: k,
      resolvePastChatSelection: w,
      showPastChatMentions: T = !0
    } = s ?? {},
    I = s !== void 0 && (u !== void 0 || p !== void 0),
    A = _ !== void 0,
    [P, M] = _zl("all"),
    N = Oxs("all"),
    O = jo(i),
    U = jo(r),
    j = jo(n),
    $ = jo(t),
    H = jo(p),
    W = jo(g),
    z = jo(_),
    K = jo(S),
    G = jo(k),
    Y = jo(w),
    Q = Oxs(dzl()),
    [X, ee] = _zl({
      kind: "top"
    }),
    te = Uye((Ke, nt) => {
      const ze = duw(Ke, nt);
      j.current = ze, a(ze);
    }, [j, a]),
    ie = Uye((Ke, nt, ze) => {
      H.current?.(Ke, suw(nt, ze));
    }, [H]),
    re = Oxs(void 0),
    se = Uye(Ke => {
      const nt = O.current;
      if (!e || e.isDestroyed || nt === null) return;
      re.current?.notifySelect({
        id: Ke.id,
        type: Ke.type
      });
      const {
        from: ze
      } = e.state.selection;
      if (Ke.insertAsSlashCommand) aGt(e, Ke.insertAsSlashCommand, nt, ze);else {
        const ct = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          ht = Ke.payload?.case === "pastChatSelection" ? G.current?.(Ke) : void 0;
        LGe(e, {
          uuid: ct,
          type: Ke.type,
          label: Ke.label,
          rawText: Ke.rawText,
          plainText: Ke.plainText,
          ...(ht === void 0 ? {} : {
            chipIcon: ht
          }),
          secondaryText: Ke.secondaryText,
          payload: Ke.payload
        }, nt, ze), Ke.payload?.case === "pastChatSelection" && Y.current?.(Ke).then(xe => {
          xe && huw(e, ct, xe);
        }, () => {});
      }
      W.current?.(Ke);
    }, [e, O, W, G, Y]),
    oe = Uye(Ke => {
      N.current = Ke, M(Ke), ee({
        kind: "top"
      });
      const nt = U.current,
        ze = Ke !== "all" && nt.length > 0;
      ie(ze ? "" : nt, Ke, {
        isForced: !0
      });
      const ct = e,
        ht = O.current;
      if (ze && ct && ht !== null) {
        const xe = ht + 1,
          lt = ct.state.selection.from;
        lt > xe && ct.chain().deleteRange({
          from: xe,
          to: lt
        }).run(), U.current = "", c(""), te(Ke, "");
      } else te(Ke, ze ? "" : nt);
      ct?.commands.focus();
    }, [te, e, O, U, ie, c]),
    le = Uye(Ke => {
      $.current && N.current === Ke || oe(Ke);
    }, [$, oe]),
    ce = Uye(() => N.current === "all" ? !1 : (oe("all"), !0), [oe]),
    ae = Uye(() => {
      const Ke = O.current !== null;
      N.current = "all", U.current = "", O.current = null, j.current = new Set(), M("all"), c(""), l(null), a(j.current), Ke && ie("", "all");
    }, [j, O, U, ie, a, l, c]),
    de = uuw(r),
    [ue, pe] = _zl(f?.id);
  f?.id !== ue && (pe(f?.id), f !== void 0 && !f.keepRows && ee({
    kind: "top"
  }));
  const me = X.kind === "row" && X.query === de ? X.order : void 0,
    fe = jo(de),
    be = Oxs(f?.id),
    ge = f !== void 0 && !f.keepRows && f.id !== be.current,
    _e = H5i(() => i === null ? [] : luw(ge ? [] : u ?? [], de, P, {
      onMentionSelect: se,
      onCategorySelect: le
    }, y, A ? z : void 0, {
      showPastChatMentions: T,
      anchoredTrayMode: t,
      renderPastChatIcon: b,
      rowCache: Q.current,
      heldOrder: me
    }, K), [t, de, ge, se, A, le, me, u, y, i, P, b, z, K, T]),
    Ee = Ycw({
      onEvent: o,
      isOpen: i !== null,
      query: r,
      mode: P,
      anchoredTrayMode: t,
      sections: _e,
      expandedSections: n
    });
  zcv(() => {
    re.current = Ee;
  }, [Ee]);
  const ye = H5i(() => {
      if (!t) return null;
      const Ke = _e.map(nt => nt.items);
      return me === void 0 ? GLn(Ke) : Pnw(Ke, me);
    }, [t, me, _e]),
    Te = muw(X, de, ye);
  Te !== X && ee(Te);
  const Ce = fuw(X, ye),
    De = X.via !== "pointer",
    Re = jo(Ce),
    Me = ye?.rows.some(Ke => Ke.item.id !== vzl) === !0,
    Fe = t && P !== "all" && r.trim().length === 0 && !Me ? `No ${Ocv(P)} Found` : t && r.trim().length > 0 ? h : void 0,
    we = H5i(() => ye === null ? {
      kind: "floating",
      sections: _e,
      expandedSections: n,
      isSearching: r.length > 0,
      setExpandedSections: a
    } : {
      kind: "anchored",
      model: ye
    }, [ye, n, r, _e, a]),
    $e = jo(we);
  zcv(() => {
    f === void 0 || f.id === be.current || (be.current = f.id, O.current !== null && ie(U.current, N.current, {
      isForced: !0,
      refresh: {
        keepRows: f.keepRows
      }
    }));
  }, [O, U, ie, f]);
  const Le = Uye((Ke, nt) => {
      const ze = $e.current;
      ee(ct => {
        if (ct.kind === "top" && Ke === 0) return ct.via === "pointer" == (nt === "pointer") ? ct : nt === "pointer" ? {
          kind: "top",
          via: nt
        } : {
          kind: "top"
        };
        const ht = ze.kind === "anchored" ? ze.model.rows.map(He => He.item.id) : [],
          xe = fe.current,
          lt = ct.kind === "row" && ct.query === xe && puw(ct.order, ht);
        return lt && ct.index === Ke && ct.via === nt ? ct : {
          kind: "row",
          index: Ke,
          via: nt,
          order: lt ? ct.order : ht,
          query: xe
        };
      });
    }, [fe, $e]),
    qe = Uye(Ke => Le(Ke, "keyboard"), [Le]),
    Ue = Uye(Ke => {
      Ke !== null && Le(Ke, "pointer");
    }, [Le]),
    Pe = Uye((Ke, nt) => {
      Q.current = dzl(), N.current = "all", U.current = Ke, O.current = nt, M("all"), c(Ke), l(nt), ee({
        kind: "top"
      }), te("all", Ke), ie(Ke, "all");
    }, [te, O, U, ie, l, c]),
    Oe = Uye((Ke, nt, ze) => {
      U.current = Ke, O.current = nt, c(Ke), l(nt), ze && (ee({
        kind: "top"
      }), te(N.current, Ke), ie(Ke, N.current));
    }, [te, O, U, ie, l, c]),
    Je = Uye((Ke, nt, ze) => Ke.key === "Escape" ? ze.onEscapeBeforeDismiss() ? (Ke.preventDefault(), Ke.stopPropagation(), !0) : !1 : szl({
      event: Ke,
      editor: nt,
      selectedIndex: Re.current,
      menu: $e.current,
      shouldConsumeTabForIndent: ze.shouldConsumeTabForIndent,
      setSelectedIndex: qe
    }), [Re, qe, $e]),
    it = Uye(Ke => {
      Ee?.markPointerSelection(), Ke.onSelect(), Ee?.resetPointerSelection();
    }, [Ee]),
    rt = H5i(() => ({
      onSuggestionStart: Pe,
      onSuggestionUpdate: Oe,
      handleSuggestionKeyDown: Je,
      returnToRoot: ce
    }), [Je, Pe, Oe, ce]);
  return H5i(() => ({
    enabled: I,
    sections: _e,
    anchoredModel: ye,
    anchoredStatusText: Fe,
    selectedIndex: Ce,
    isKeyboardNav: De,
    loading: d,
    mentionChipResolve: y,
    pluginBindings: rt,
    resetSession: ae,
    selectMentionItemFromPointer: it,
    selectRowFromPointer: Ue
  }), [ye, Fe, I, De, d, y, rt, ae, _e, Ce, it, Ue]);
}
var Vcv,
  vuw = L({
    "useComposerMentionTrayController.js"() {
      "use strict";

      E(), Rt(), qLn(), Xcw(), cuw(), wcv(), Ncv(), Vcv = "mentionNode";
    }
  });
function Kcv(t) {
  const e = t.trim();
  return (e.split("/").filter(Boolean).pop() ?? e).replace(/\.(md|mdc|markdown|txt)$/i, "").toLowerCase();
}
function _uw(t) {
  switch (t.type) {
    case "command":
      return t.slashSubject?.scope === "legacy" ? "mode" : "command";
    case "skill":
    case "subagent":
    case "mode":
      return t.type;
    case "action":
      return "mode";
    case "heading":
    case "divider":
    case "mention":
      return;
    default:
      return t.type;
  }
}
function Ycv(t) {
  const e = ize(t.query),
    n = Aos(t.sections, t.expandedSections, {
      isSearching: e.length > 0
    }),
    i = [],
    r = new Set(),
    s = new Map();
  let o = 0;
  for (const l of n) {
    if (l.kind !== "item") continue;
    const c = _uw(l.item);
    if (c !== void 0 && r.add(c), l.item.slashSubject !== void 0) {
      const u = Qot(l.item.slashSubject);
      s.has(u) || s.set(u, o);
    }
    o < Qcv && i.push({
      key: Kcv(l.item.canonicalName ?? l.item.name),
      type: l.item.type,
      rank: o
    }), o++;
  }
  return {
    itemCount: t.sections.reduce((l, c) => l + c.items.length, 0),
    visibleItemCount: o,
    visibleItems: i,
    availableSources: r,
    rankBySubjectKey: s,
    queryLength: e.length
  };
}
function buw() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
var Xcv,
  Qcv,
  Zcv,
  Jcv = L({
    "slashMenuTelemetry.js"() {
      "use strict";

      E(), zo(), lp(), Ccv(), Xcv = "recency-type-alpha-v1", Qcv = 20, Zcv = class {
        constructor(t, e) {
          this.emit = t, this.session = null, this.accessTracker = new ozl(n => this.emitSafely(n), e);
        }
        handleOpenChange(t, e) {
          try {
            this.handleOpenChangeUnsafe(t, e);
          } catch {
            this.abortSession();
          }
        }
        update(t) {
          try {
            this.updateUnsafe(t);
          } catch {
            this.abortSession();
          }
        }
        notifySelect(t, e, n) {
          try {
            this.notifySelectUnsafe(t, e, n);
          } catch {
            this.abortSession();
          }
        }
        dispose() {
          try {
            this.endSession();
          } catch {
            this.abortSession();
          }
        }
        handleOpenChangeUnsafe(t, e) {
          if (!t) {
            this.endSession();
            return;
          }
          if (this.session !== null) return;
          const n = Ycv(e);
          this.session = {
            sessionId: buw(),
            rankerVersion: e.rankerVersion,
            queryChangeCount: 0,
            lastRawQuery: e.query,
            lastRanked: n,
            openedEmitted: !1
          }, this.accessTracker.begin(), this.accessTracker.observeSources(n.availableSources, n.visibleItemCount > 0), this.maybeEmitOpened();
        }
        updateUnsafe(t) {
          const e = this.session;
          e !== null && (t.query !== e.lastRawQuery && (e.lastRawQuery = t.query, e.queryChangeCount++), e.lastRanked = Ycv(t), this.accessTracker.observeSources(e.lastRanked.availableSources, e.lastRanked.visibleItemCount > 0), this.maybeEmitOpened());
        }
        notifySelectUnsafe(t, e, n) {
          const i = this.session;
          if (i === null || this.accessTracker.isSelected) return;
          if (this.updateUnsafe(n), !i.openedEmitted) {
            this.accessTracker.select();
            return;
          }
          this.accessTracker.select();
          const r = i.lastRanked,
            s = t.slashSubject === void 0 ? void 0 : Qot(t.slashSubject),
            o = s === void 0 ? -1 : r.rankBySubjectKey.get(s),
            a = t.slashSubject === void 0 ? {
              syncEligible: !1
            } : Wqm(t.slashSubject);
          this.emitSafely({
            kind: "selected",
            sessionId: i.sessionId,
            rankerVersion: i.rankerVersion,
            itemId: t.id,
            itemKey: Kcv(t.name),
            itemType: t.type ?? "command",
            sectionTitle: t.sectionTitle,
            rank: o ?? -1,
            queryLength: r.queryLength,
            queryChangeCount: i.queryChangeCount,
            timeToSelectMs: this.accessTracker.elapsedMs(),
            selectionMethod: e,
            itemCount: r.itemCount,
            visibleItemCount: r.visibleItemCount,
            visibleItemsJson: JSON.stringify(r.visibleItems),
            ...a
          });
        }
        maybeEmitOpened() {
          const t = this.session;
          if (t === null || t.openedEmitted) return;
          const e = t.lastRanked;
          e.visibleItemCount !== 0 && (t.openedEmitted = !0, this.emitSafely({
            kind: "opened",
            sessionId: t.sessionId,
            rankerVersion: t.rankerVersion,
            itemCount: e.itemCount,
            visibleItemCount: e.visibleItemCount,
            visibleItemsJson: JSON.stringify(e.visibleItems)
          }));
        }
        endSession() {
          const t = this.session;
          if (this.session = null, t === null) return;
          const e = this.accessTracker.elapsedMs();
          if (t.openedEmitted && !this.accessTracker.isSelected) {
            const n = t.lastRanked,
              i = JSON.stringify([...this.accessTracker.availableSources]);
            this.emitSafely({
              kind: "abandoned",
              sessionId: t.sessionId,
              rankerVersion: t.rankerVersion,
              queryLength: n.queryLength,
              queryChangeCount: t.queryChangeCount,
              openDurationMs: e,
              itemCount: n.itemCount,
              visibleItemCount: n.visibleItemCount,
              visibleItemsJson: JSON.stringify(n.visibleItems),
              availableSourcesJson: i
            });
          }
          this.accessTracker.end();
        }
        abortSession() {
          this.session = null, this.accessTracker.abort();
        }
        emitSafely(t) {
          try {
            this.emit(t);
          } catch {}
        }
      };
    }
  });
import { useCallback as bzl, useEffect as yzl, useMemo as yuw, useRef as euv } from "./react-runtime/react/esm-index-production.js";
function Suw(t) {
  const {
      onEvent: e,
      isOpen: n,
      query: i,
      sections: r,
      expandedSections: s,
      rankerVersion: o
    } = t,
    a = jo(e),
    l = euv(null);
  l.current === null && e !== void 0 && (l.current = new Zcv(g => {
    a.current?.(g);
  }));
  const c = l.current,
    u = jo({
      sections: r,
      expandedSections: s,
      query: i,
      rankerVersion: o
    }),
    d = euv(!1);
  yzl(() => {
    c?.handleOpenChange(n, u.current);
  }, [n, u, c]), yzl(() => {
    n && c?.update({
      sections: r,
      expandedSections: s,
      query: i,
      rankerVersion: o
    });
  }, [s, n, i, o, r, c]), yzl(() => () => {
    l.current?.dispose();
  }, []);
  const h = bzl(g => {
      const _ = d.current ? "click" : "keyboard";
      d.current = !1, c?.notifySelect(g, _, u.current);
    }, [u, c]),
    p = bzl(() => {
      d.current = !0;
    }, []),
    f = bzl(() => {
      d.current = !1;
    }, []);
  return yuw(() => {
    if (c !== null) return {
      notifySelect: h,
      markPointerSelection: p,
      resetPointerSelection: f
    };
  }, [p, h, f, c]);
}
var kuw = L({
  "useSlashMenuTelemetry.js"() {
    "use strict";

    E(), Rt(), Jcv();
  }
});
function tuv(t) {
  return /^[a-z]/i.test(t) ? 0 : 1;
}
function wuw(t) {
  return t.type === "mode" || t.sectionTitle === "Modes" || t.sectionTitle === "Models" || t.sectionTitle === "Open" || t.trayCategory === "shortcut";
}
function Cuw(t, e) {
  if (t.slashSubject === void 0 || e === void 0) return !1;
  const n = e.evidenceBySubjectKey.get(Qot(t.slashSubject));
  return (n?.local?.counters.selected ?? 0) > 0 && n?.local?.lastAt.selectedAtMs !== void 0 || n?.legacyMruRank !== void 0 && Number.isInteger(n.legacyMruRank) && n.legacyMruRank >= 0;
}
function Szl({
  first: t,
  second: e
}) {
  const n = tuv(t.name) - tuv(e.name);
  if (n !== 0) return n;
  const i = wzl.compare(t.name, e.name);
  return i !== 0 ? i : wzl.compare(t.id, e.id);
}
function nuv(t, e) {
  if (t.slashSubject === void 0) return;
  const n = Qot(t.slashSubject),
    i = e.evidenceBySubjectKey.get(n),
    r = t.legacyMruRank === void 0 ? i ?? {} : {
      ...i,
      legacyMruRank: t.legacyMruRank
    };
  return {
    item: t,
    subjectKey: n,
    subjectKind: t.slashSubject.kind,
    syncEligibility: t.slashSubject.syncEligibility,
    isPinned: t.isPinned === !0,
    evidence: r
  };
}
function kzl(t, e) {
  return e === void 0 ? [...t] : t.map(n => {
    const i = nuv(n, e);
    return i === void 0 || !H0k(i, e.rankingTimestampMs) ? n : {
      ...n,
      isTeamTrending: !0
    };
  });
}
function Tuw(t, e) {
  if (e === void 0) return {
    rankedItems: [],
    allItems: [...t].sort((a, l) => Szl({
      first: a,
      second: l
    }))
  };
  const n = t.flatMap(a => {
      const l = nuv(a, e);
      return l === void 0 ? [] : [l];
    }),
    r = Y0k({
      candidates: n,
      evidenceRevision: e.evidenceRevision,
      nowMs: e.rankingTimestampMs,
      compareFallback: ({
        first: a,
        second: l
      }) => Szl({
        first: a.item,
        second: l.item
      })
    }).ordered.filter(a => a.reason !== "static_fallback").slice(0, iuv).map(a => a.item),
    s = new Set(r),
    o = t.filter(a => !s.has(a)).sort((a, l) => Szl({
      first: a,
      second: l
    }));
  return {
    rankedItems: r,
    allItems: o
  };
}
function Euw(t, e, n) {
  if (ize(e).length > 0) {
    const a = kzl(Los(t, e, n), n);
    return a.length > 0 ? [{
      id: "anchored-tray",
      title: "",
      items: a
    }] : [];
  }
  const r = t.filter(a => !wuw(a) || Cuw(a, n)),
    {
      rankedItems: s,
      allItems: o
    } = Tuw(r, n);
  return [...(s.length > 0 ? [{
    id: "anchored-tray-ranked",
    title: "",
    items: kzl(s, n)
  }] : []), ...(o.length > 0 ? [{
    id: "anchored-tray-all",
    title: "",
    items: kzl(o, n)
  }] : [])];
}
var wzl,
  iuv,
  Iuw = L({
    "buildAnchoredSlashTraySections.js"() {
      "use strict";

      E(), zo(), lp(), wzl = new Intl.Collator(void 0, {
        sensitivity: "base",
        numeric: !0
      }), iuv = 7;
    }
  });
function xuw(t) {
  return t != null && ruv.has(t);
}
function Auw(t, e, n, i, r, s, o) {
  if (!t.length) return [];
  const a = ize(e).length > 0,
    l = t.flatMap(u => {
      if (r?.has(u.id)) return [];
      const d = u.type ?? "command";
      if (!xuw(d)) return [];
      const h = Pos(u),
        p = hol({
          scope: h,
          slashSubject: u.slashSubject,
          pluginAttribution: u.pluginAttribution
        });
      return [{
        id: u.id,
        name: u.displayName ?? u.name,
        canonicalName: u.name,
        searchAliases: u.displayName && u.displayName !== u.name ? [u.name, ...(u.searchAliases ?? [])] : u.searchAliases,
        searchKeywords: p ? u.searchKeywords : void 0,
        description: u.description,
        omitDescriptionFromSearch: u.omitDescriptionFromSearch,
        type: d,
        scope: h,
        trayCategory: u.trayCategory,
        slashSubject: u.slashSubject,
        pluginAttribution: u.pluginAttribution,
        sectionTitle: u.sectionTitle,
        iconAppearance: u.badgeAppearance,
        lastUsedTime: u.lastUsedTime,
        legacyMruRank: u.legacyMruRank,
        tooltip: u.tooltip,
        tooltipPath: u.tooltipPath,
        tooltipTitle: u.tooltipTitle,
        authorshipLabel: u.authorshipLabel,
        leadingIcon: u.leadingIcon,
        trailingText: u.trailingText,
        trayRowActions: u.trayRowActions,
        isPinned: d === "skill" ? s?.pinnedSkillIds?.has(u.id) : void 0,
        onTogglePin: d === "skill" && s?.onToggleSkillPin ? () => s.onToggleSkillPin?.(u.id) : void 0,
        onSelect: () => {
          n(u, "once");
        },
        onStickySelect: d === "skill" && o?.canStickyAdmitSkills === !0 ? () => {
          n(u, "sticky");
        } : void 0,
        selectionConsumesTypedQuery: u.onAction != null
      }];
    });
  if (o?.anchoredTrayMode) return Euw(l, e, o.rankingContext);
  const c = a ? Los(l, e) : xpf(l);
  return c.length === 0 ? [] : a ? [{
    title: "Results",
    items: c
  }] : Apf(c, {
    variant: i
  });
}
var ruv,
  Ruw = L({
    "buildSlashMenuSections.js"() {
      "use strict";

      E(), lp(), Iuw(), ruv = new Set(["skill", "command", "mode", "subagent", "action"]);
    }
  });
import { useCallback as suv, useDeferredValue as Puw, useLayoutEffect as Czl, useMemo as Fxs, useRef as Tzl } from "./react-runtime/react/esm-index-production.js";
function ouv(t) {
  return t.slashSubject === void 0 ? `fallback:${t.type ?? ""}:${t.id}` : `subject:${Qot(t.slashSubject)}:${t.id}`;
}
function Muw({
  previousModel: t,
  canonicalModel: e
}) {
  const n = new Map(e.rows.map(r => [ouv(r.item), r.item])),
    i = t.rows.flatMap(r => {
      const s = ouv(r.item),
        o = n.get(s);
      return o === void 0 ? [] : (n.delete(s), [{
        item: o,
        dividerAfter: r.dividerAfter
      }]);
    });
  return i.push(...Array.from(n.values(), r => ({
    item: r,
    dividerAfter: !1
  }))), {
    rows: i,
    itemCount: i.length,
    dividerCount: i.reduce((r, s) => r + (s.dividerAfter ? 1 : 0), 0)
  };
}
function Duw(t) {
  const e = new Set();
  return t?.state.doc.descendants(n => {
    n.type.name === "commandNode" && n.attrs.id && e.add(n.attrs.id);
  }), e;
}
function Nuw(t, e) {
  const n = Tzl({
      session: null,
      rankingContext: void 0
    }),
    i = n.current;
  let r = e;
  return t !== null && (i.session === t ? r = i.rankingContext : e !== void 0 && (r = {
    ...e,
    rankingTimestampMs: t.startedAtMs
  })), Czl(() => {
    n.current = {
      session: t,
      rankingContext: r
    };
  }, [t, r]), r;
}
function Luw({
  anchoredTraysEnabled: t,
  closeSlashMenu: e,
  editor: n,
  onSlashMenuTelemetry: i,
  onSlashCommandSelect: r,
  onStickySkillAdmit: s,
  onToggleSlashMenuSkillPin: o,
  pinnedSkillIds: a,
  slashCommands: l,
  slashExpandedSections: c,
  slashMenuOpen: u,
  slashMenuVariant: d,
  slashPosition: h,
  slashQuery: p,
  slashRankingContext: f,
  slashSession: g
}) {
  const _ = Nuw(g, f),
    b = Tzl(void 0),
    y = u$(($, H, W = "once") => {
      switch ($) {
        case "slash":
          {
            if (!n || n.isDestroyed || h === null) return;
            const {
              from: z
            } = n.state.selection;
            if (b.current?.notifySelect(H), W === "sticky" && H.type === "skill" && s) {
              n.chain().focus().deleteRange({
                from: h,
                to: z
              }).run(), e(), s(H), r?.(H, {
                stickiness: "sticky"
              });
              return;
            }
            if (H.onAction) {
              n.chain().focus().deleteRange({
                from: h,
                to: z
              }).run();
              const K = p;
              e(), r?.(H), H.onAction(K);
              return;
            }
            aGt(n, H, h, z), e(), r?.(H);
            return;
          }
        case "plus":
          {
            if (W === "sticky" && H.type === "skill" && s) {
              s(H), r?.(H, {
                stickiness: "sticky"
              });
              return;
            }
            if (H.onAction) {
              r?.(H), H.onAction();
              return;
            }
            if (!n || n.isDestroyed) return;
            aGt(n, H), n.commands.focus("end"), r?.(H);
            return;
          }
        default:
          return $;
      }
    }),
    S = u$($ => {
      o?.($);
    }),
    k = s !== void 0,
    w = o === void 0 ? void 0 : S,
    T = suv(($, H) => l === void 0 || l.length === 0 ? [] : Auw(l, $, (W, z) => {
      y(H.origin, W, z);
    }, d, Duw(n), {
      pinnedSkillIds: a,
      onToggleSkillPin: w
    }, {
      anchoredTrayMode: H.anchoredTrayMode,
      rankingContext: _,
      canStickyAdmitSkills: k
    }), [k, n, y, w, a, _, l, d]),
    I = Puw(p),
    A = u || h !== null,
    P = Fxs(() => A ? T(I, {
      anchoredTrayMode: t,
      origin: "slash"
    }) : auv, [t, T, I, A]),
    M = Fxs(() => t ? GLn(P.map($ => $.items)) : null, [t, P]),
    N = Tzl(null),
    O = Fxs(() => {
      const $ = N.current;
      return M === null || !A || $ === null || $.deferredQuery !== I || $.session !== g ? M : Muw({
        previousModel: $.model,
        canonicalModel: M
      });
    }, [M, I, g, A]);
  Czl(() => {
    N.current = A && O !== null ? {
      deferredQuery: I,
      model: O,
      session: g
    } : null;
  }, [O, I, g, A]);
  const U = Suw({
    onEvent: i,
    isOpen: u,
    query: p,
    sections: P,
    expandedSections: c,
    rankerVersion: t ? rQa : Xcv
  });
  Czl(() => {
    b.current = U;
  }, [U]);
  const j = suv($ => {
    U?.markPointerSelection(), $.onSelect(), U?.resetPointerSelection();
  }, [U]);
  return Fxs(() => ({
    enabled: l !== void 0,
    sections: P,
    anchoredModel: O,
    buildSections: T,
    selectSlashItemFromPointer: j
  }), [O, T, P, j, l]);
}
var auv,
  Ouw = L({
    "useComposerSlashTrayController.js"() {
      "use strict";

      E(), zo(), qLn(), Rt(), kuw(), Ruw(), Jcv(), auv = [];
    }
  });
import { useCallback as W5i, useLayoutEffect as Fuw, useMemo as cOn, useRef as luv, useState as Ezl } from "./react-runtime/react/esm-index-production.js";
import { jsx as Buw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Izl() {
  const [t, e] = Ezl(!1);
  return cOn(() => ({
    open: t,
    setOpen: e
  }), [t]);
}
function xzl(t) {
  const {
      editor: e,
      suggestionChrome: n,
      slashCommands: i,
      slashRankingContext: r,
      slashMenuVariant: s = "default",
      onSlashMenuTelemetry: o,
      onSlashCommandSelect: a,
      onSlashSessionStart: l,
      onStickySkillAdmit: c,
      pinnedSkillIds: u,
      onToggleSlashMenuSkillPin: d,
      mentionSuggestions: h,
      onMentionMenuTelemetry: p,
      hashMenu: f,
      shouldConsumeTabForIndent: g = !1,
      blockingFollowupTrayActive: _ = !1,
      renderPlusTray: b
    } = t,
    y = n.kind,
    S = n.kind === "anchored" ? n.config : void 0,
    k = y === "anchored",
    w = fGt(),
    T = fGt(),
    I = fGt(),
    A = Izl(),
    P = Izl(),
    M = Izl(),
    [N, O] = Ezl(!1);
  _ && N && O(!1);
  const [U, j] = Ezl(null),
    $ = luv(null),
    H = jo(g),
    W = W5i(() => {
      A.setOpen(!1), w.reset();
    }, [A, w]),
    z = W5i(() => {
      $.current = null, M.setOpen(!1), I.reset();
    }, [M, I]),
    K = W5i(() => O(!1), []),
    G = Luw({
      anchoredTraysEnabled: k,
      closeSlashMenu: W,
      editor: e,
      onSlashMenuTelemetry: o,
      onSlashCommandSelect: a,
      onStickySkillAdmit: c,
      onToggleSlashMenuSkillPin: d,
      pinnedSkillIds: u,
      slashCommands: i,
      slashExpandedSections: w.expandedSections,
      slashMenuOpen: A.open,
      slashMenuVariant: s,
      slashPosition: w.position,
      slashQuery: w.query,
      slashRankingContext: r,
      slashSession: U
    }),
    Y = guw({
      anchoredTraysEnabled: k,
      editor: e,
      mentionExpandedSections: T.expandedSections,
      mentionPosition: T.position,
      mentionQuery: T.query,
      mentionSuggestions: h,
      onMentionMenuTelemetry: p,
      setMentionExpandedSections: T.setExpandedSections,
      setMentionPosition: T.setPosition,
      setMentionQuery: T.setQuery
    }),
    Q = W5i(() => {
      Y.resetSession(), P.setOpen(!1), T.reset();
    }, [Y, P, T]),
    X = Lnw({
      anchoredTraysEnabled: k,
      closeHashMenu: z,
      editor: e,
      hashMenu: f,
      hashPosition: I.position,
      hashQuery: I.query
    }),
    ee = jo(() => {
      W(), j(null), Q(), z(), K();
    }),
    te = luv(y);
  Fuw(() => {
    te.current !== y && (te.current = y, ee.current());
  }, [y, ee]);
  const ie = jo(G.anchoredModel),
    re = jo(X.anchoredModel),
    se = jo(G.sections),
    oe = jo(Y.pluginBindings),
    le = jo(e),
    ce = jo(k),
    ae = jo(y),
    de = jo(w),
    ue = cOn(() => i === void 0 ? void 0 : {
      isOpen: A.open && (k ? (G.anchoredModel?.itemCount ?? 0) > 0 : G.sections.length > 0),
      onSessionChange: ge => {
        if (ge === null) {
          A.setOpen(!1), j(null);
          return;
        }
        A.open || (j({
          startedAtMs: Date.now()
        }), l?.()), A.setOpen(!0), w.setQuery(ge.query), w.setPosition(ge.anchorPosition), ge.queryChanged && w.setSelectedIndexFromKeyboard(0), P.setOpen(!1), M.setOpen(!1), O(!1);
      },
      onKeyDown: (ge, _e) => {
        if (ge.key === "Escape") return !1;
        const Ee = de.current;
        return szl({
          event: ge,
          editor: le.current,
          selectedIndex: _e.session.selectedIndex,
          menu: ce.current ? {
            kind: "anchored",
            model: ie.current ?? Rzl
          } : {
            kind: "floating",
            sections: se.current,
            expandedSections: Ee.expandedSections,
            isSearching: _e.session.query.trim().length > 0,
            setExpandedSections: Ee.setExpandedSections
          },
          shouldConsumeTabForIndent: H.current,
          setSelectedIndex: ye => _e.onSelectedIndexChange(ye, "keyboard")
        });
      },
      editorA11y: ge => A.open && G.anchoredModel !== null ? {
        expanded: !0,
        listboxId: ge.listboxId,
        activeDescendantId: ge.selectedIndex !== null && ge.selectedIndex >= 0 && ge.selectedIndex < G.anchoredModel.itemCount ? tTn(ge.listboxId, ge.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: ge => Azl({
        kind: "slash",
        anchoredMode: k,
        anchor: ge.anchor,
        controls: ge,
        model: G.anchoredModel,
        selectedIndex: ge.session.selectedIndex,
        isKeyboardNav: ge.session.isKeyboardNav,
        onPointerSelectedIndexChange: _e => ge.onSelectedIndexChange(_e, "pointer"),
        ariaLabel: "Slash commands",
        onItemSelect: _e => {
          G.selectSlashItemFromPointer(_e), W();
        },
        onDismiss: () => {
          W();
        },
        onOpenPluginDetails: S?.onOpenPluginDetails
      })
    }, [k, ce, S?.onOpenPluginDetails, W, le, M, P, l, H, i, G, ie, A, se, w, de]),
    pe = cOn(() => h === void 0 ? void 0 : {
      isOpen: P.open && ((Y.anchoredModel?.itemCount ?? 0) > 0 || Y.anchoredStatusText !== void 0 || !k && Y.sections.length > 0),
      onSessionChange: ge => {
        const _e = oe.current;
        if (ge === null) {
          Y.resetSession(), P.setOpen(!1);
          return;
        }
        const Ee = P.open;
        P.setOpen(!0), T.setQuery(ge.query), T.setPosition(ge.anchorPosition), A.setOpen(!1), M.setOpen(!1), O(!1), Ee ? _e.onSuggestionUpdate(ge.query, ge.anchorPosition, ge.queryChanged) : _e.onSuggestionStart(ge.query, ge.anchorPosition);
      },
      onKeyDown: ge => {
        const _e = oe.current;
        return ge.key === "Escape" ? _e.handleSuggestionKeyDown(ge, le.current, {
          shouldConsumeTabForIndent: H.current,
          onEscapeBeforeDismiss: () => ce.current && _e.returnToRoot()
        }) : _e.handleSuggestionKeyDown(ge, le.current, {
          shouldConsumeTabForIndent: H.current,
          onEscapeBeforeDismiss: () => !1
        });
      },
      editorA11y: ge => P.open && Y.anchoredModel !== null ? {
        expanded: !0,
        listboxId: ge.listboxId,
        activeDescendantId: Y.selectedIndex < Y.anchoredModel.itemCount ? tTn(ge.listboxId, Y.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: ge => Azl({
        kind: "mention",
        anchoredMode: k,
        anchor: ge.anchor,
        controls: ge,
        model: Y.anchoredModel,
        statusText: Y.anchoredStatusText,
        resetScrollKey: Y.sections[0]?.id,
        selectedIndex: Y.selectedIndex,
        isKeyboardNav: Y.isKeyboardNav,
        onPointerSelectedIndexChange: Y.selectRowFromPointer,
        ariaLabel: "Mentions",
        onItemSelect: _e => {
          Y.selectMentionItemFromPointer(_e), _e.type !== "action" && Q();
        },
        onDismiss: () => {
          Q();
        },
        onOpenPluginDetails: void 0
      })
    }, [k, ce, Q, le, M, oe, Y, P, T, h, H, A]),
    me = cOn(() => f === void 0 || !k ? void 0 : {
      isOpen: M.open && ((X.anchoredModel?.itemCount ?? 0) > 0 || X.anchoredStatusText !== void 0),
      onSessionChange: ge => {
        if (ge === null) {
          $.current = null, M.setOpen(!1);
          return;
        }
        const _e = f.source;
        _e !== void 0 && $.current !== _e.scopeKey && ($.current = _e.scopeKey, _e.onRequestItems()), ge.queryChanged && _e?.onQueryChange?.(ge.query), M.setOpen(!0), I.setQuery(ge.query), I.setPosition(ge.anchorPosition), ge.queryChanged && I.setSelectedIndexFromKeyboard(0), A.setOpen(!1), P.setOpen(!1), O(!1);
      },
      onKeyDown: (ge, _e) => ge.key === "Escape" ? !1 : szl({
        event: ge,
        editor: le.current,
        selectedIndex: _e.session.selectedIndex,
        menu: {
          kind: "anchored",
          model: re.current ?? Rzl
        },
        shouldConsumeTabForIndent: H.current,
        setSelectedIndex: Ee => _e.onSelectedIndexChange(Ee, "keyboard")
      }),
      editorA11y: ge => M.open && X.anchoredModel !== null ? {
        expanded: !0,
        listboxId: ge.listboxId,
        activeDescendantId: ge.selectedIndex !== null && ge.selectedIndex >= 0 && ge.selectedIndex < X.anchoredModel.itemCount ? tTn(ge.listboxId, ge.selectedIndex) : void 0
      } : {
        expanded: !1
      },
      renderTray: ge => Azl({
        kind: "hash",
        anchoredMode: !0,
        anchor: ge.anchor,
        controls: ge,
        model: X.anchoredModel,
        statusText: X.anchoredStatusText,
        selectedIndex: ge.session.selectedIndex,
        isKeyboardNav: ge.session.isKeyboardNav,
        onPointerSelectedIndexChange: _e => ge.onSelectedIndexChange(_e, "pointer"),
        ariaLabel: "Pull requests",
        onItemSelect: _e => {
          _e.onSelect();
        },
        onDismiss: () => {
          z();
        },
        onOpenPluginDetails: void 0
      })
    }, [k, z, le, X, f, re, M, I, P, H, A]),
    fe = cOn(() => b === void 0 ? void 0 : {
      isOpen: N,
      renderTray: ge => b(ge.anchor, () => {
        K(), ge.onDismiss();
      }, G.buildSections)
    }, [K, N, b, G.buildSections]);
  return {
    suggestionSlots: cOn(() => {
      switch (y) {
        case "anchored":
          return {
            anchorRef: S?.anchorRef,
            surfaceStyle: S?.surfaceStyle,
            ...(ue !== void 0 ? {
              slash: ue
            } : {}),
            ...(pe !== void 0 ? {
              mention: pe
            } : {}),
            ...(me !== void 0 ? {
              hash: me
            } : {}),
            ...(fe !== void 0 ? {
              plus: fe
            } : {})
          };
        case "none":
          return {};
        default:
          return y;
      }
    }, [S?.anchorRef, S?.surfaceStyle, y, me, pe, fe, ue]),
    plusOpen: y === "none" ? !1 : N,
    togglePlus: W5i(() => {
      ae.current !== "none" && O(ge => !ge);
    }, [ae])
  };
}
function Azl({
  anchoredMode: t,
  anchor: e,
  controls: n,
  model: i,
  statusText: r,
  resetScrollKey: s,
  selectedIndex: o,
  isKeyboardNav: a,
  onPointerSelectedIndexChange: l,
  ariaLabel: c,
  onItemSelect: u,
  onDismiss: d,
  onOpenPluginDetails: h
}) {
  return !t || i === null ? null : Buw(mcv, {
    ariaLabel: c,
    isKeyboardNav: a,
    listboxId: n.session.listboxId,
    model: i,
    onDismiss: d,
    onItemSelect: u,
    onOpenPluginDetails: h,
    onSelectedIndexChange: l,
    resetScrollKey: s,
    selectedIndex: o,
    shell: e,
    statusText: r
  });
}
var Rzl,
  Pzl = L({
    "useComposerPromptInputTrays.react.js"() {
      "use strict";

      E(), Rt(), fcv(), wcv(), Nnv(), vuw(), Ouw(), Rzl = {
        rows: [],
        itemCount: 0,
        dividerCount: 0
      };
    }
  });
import { useCallback as Mzl } from "./react-runtime/react/esm-index-production.js";
function Dzl(t) {
  return duv.has(n2(t).toLowerCase());
}
function Hut(t, e) {
  return cfs(t) || (e ? Dzl(e) : !1);
}
function Bxs(t, e) {
  return t.type.startsWith("video/") || nRl(t) === "video" || (e ? Uxs.has(n2(e).toLowerCase()) : !1);
}
function Uuw(t, e) {
  const n = n2(t).toLowerCase();
  return Dzl(t) || (e.includeVideoAttachments ?? !0) && Uxs.has(n);
}
function Nzl(t, e, n = {}) {
  return Hut(t, e) || n.includeConversionImageAttachments === !0 && Rlt(t) && lfs(t) ? !0 : Bxs(t, e) ? n.includeVideoAttachments ?? !0 : e ? Uuw(e, n) : !1;
}
function uOn(t, e, n = {}) {
  return Bxs(t, e) ? n.includeVideoAttachments ?? !0 : Nzl(t, e, {
    includeConversionImageAttachments: n.includeConversionImageAttachments ?? !0,
    includeVideoAttachments: n.includeVideoAttachments
  }) || (n.includeDocumentAttachments ?? !0) && Ays(t);
}