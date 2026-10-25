function jGw(t) {
  const e = new Map(),
    n = (i, r) => {
      if (i.type === "leaf") {
        e.set(i.id, r);
        return;
      }
      const s = Math.min(Math.max(i.ratio, .05), .95);
      if (i.direction === "horizontal") {
        const o = r.width * s;
        n(i.children[0], {
          ...r,
          width: o
        }), n(i.children[1], {
          ...r,
          x: r.x + o,
          width: r.width - o
        });
      } else {
        const o = r.height * s;
        n(i.children[0], {
          ...r,
          height: o
        }), n(i.children[1], {
          ...r,
          y: r.y + o,
          height: r.height - o
        });
      }
    };
  return n(t, {
    x: 0,
    y: 0,
    width: 1,
    height: 1
  }), e;
}
function bFv(t) {
  return t.rect.width * t.rect.height;
}
function $Gw(t) {
  return t.visibleTabKinds.length === 0;
}
function HGw(t, e) {
  return t.visibleTabKinds.some(n => J9i(n) === e);
}
function WGw(t, e) {
  if (t.visibleTabKinds.length === 0) return !1;
  const n = new Set(t.visibleTabKinds.map(i => J9i(i)));
  return n.size === 1 && !n.has(e);
}
function GGw(t, e) {
  const n = bFv(e) - bFv(t);
  return Math.abs(n) > yFv ? n : Math.abs(t.rect.y - e.rect.y) > SFv ? t.rect.y - e.rect.y : t.rect.x - e.rect.x;
}
function y3s(t) {
  return [...t].sort(GGw)[0]?.id;
}
function qGw(t, e) {
  for (const n of kFv) {
    const i = n.apply(t, e);
    if (i !== void 0) return {
      paneId: i,
      ruleId: n.id
    };
  }
}
var yFv,
  SFv,
  kFv,
  zGw = L({
    "glass-editor-panel-auto-open-placement.js"() {
      "use strict";

      E(), l_(), yFv = .001, SFv = .01, kFv = [{
        id: "home-pane",
        apply: (t, e) => {
          const n = e.homePaneIdByKind.get(t);
          if (!(n === void 0 || !e.panes.some(i => i.id === n))) return n;
        }
      }, {
        id: "fill-empty-pane",
        apply: (t, e) => y3s(e.panes.filter($Gw))
      }, {
        id: "family-affinity",
        apply: (t, e) => {
          const n = J9i(t),
            i = e.panes.filter(s => HGw(s, n));
          if (i.length === 0) return;
          const r = e.recentPaneIdByFamily.get(n);
          return i.some(s => s.id === r) ? r : y3s(i);
        }
      }, {
        id: "largest-mixed-pane",
        apply: (t, e) => {
          const n = J9i(t);
          return y3s(e.panes.filter(i => !WGw(i, n)));
        }
      }, {
        id: "largest-pane",
        apply: (t, e) => y3s(e.panes)
      }];
    }
  });
function Ysc(t, e = []) {
  return t.type === "leaf" ? (e.push(t), e) : (Ysc(t.children[0], e), Ysc(t.children[1], e), e);
}
function Xsc(t, e) {
  if (t.type === "leaf") return e(t) ? t : void 0;
  const n = Xsc(t.children[0], e),
    i = Xsc(t.children[1], e);
  return n && i ? {
    ...t,
    children: [n, i]
  } : n ?? i;
}
function wFv(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  if (e.version !== 1 || e.focusedPaneId !== void 0 && typeof e.focusedPaneId != "string") return !1;
  if (e.homePaneIdByTabKind !== void 0) {
    const r = e.homePaneIdByTabKind;
    if (typeof r != "object" || r === null || Array.isArray(r) || !Object.values(r).every(s => typeof s == "string")) return !1;
  }
  const n = new Set(),
    i = r => {
      if (typeof r != "object" || r === null) return !1;
      const s = r;
      return typeof s.id != "string" || n.has(s.id) ? !1 : (n.add(s.id), s.type === "leaf" ? Array.isArray(s.tabIds) && s.tabIds.every(o => typeof o == "string") && (s.activeTabId === void 0 || typeof s.activeTabId == "string") : s.type === "branch" ? (s.direction === "horizontal" || s.direction === "vertical") && typeof s.ratio == "number" && Number.isFinite(s.ratio) && Array.isArray(s.children) && s.children.length === 2 && i(s.children[0]) && i(s.children[1]) : !1);
    };
  return i(e.root);
}
function Qsc(t) {
  return t.type === "leaf" ? {
    type: "leaf",
    id: t.id,
    data: {}
  } : {
    type: "branch",
    id: t.id,
    direction: t.direction,
    ratio: t.ratio,
    children: [Qsc(t.children[0]), Qsc(t.children[1])]
  };
}
function Zsc(t, e) {
  let n = t;
  for (; n.type === "branch";) {
    const [i, r] = n.children;
    n = zGe(i, e) ? i : r;
  }
  return n.id;
}
function VGw(t, e) {
  let n = t;
  for (; n.type === "branch";) {
    const [i, r] = n.children,
      s = n.direction === "horizontal" ? r : i,
      o = s === i ? r : i;
    n = zGe(s, e) ? s : o;
  }
  return n.id;
}
function CFv(t) {
  const e = [],
    n = i => {
      if (i.type === "branch") {
        n(i.children[0]), n(i.children[1]);
        return;
      }
      if (i.id === t.rootPaneId) return;
      const r = t.getGroup(i.id);
      r !== void 0 && (r.availableStableTabsCount > 0 || r.tabs.some(o => t.isTabVisible(o))) || e.push(i.id);
    };
  return n(t.root), e;
}
var eBi = L({
  "glass-editor-panel-panels-model.js"() {
    "use strict";

    E(), Rt();
  }
});
function KGw(t) {
  return t !== void 0 && t.length > 0 && t.every(e => e === Ot.Terminal);
}
function YGw(t) {
  return t?.some(e => e !== Ot.Terminal) === !0;
}
function XGw(t) {
  let e,
    n = -1;
  for (const i of t) {
    if (i.kind !== Ot.Terminal || !i.visible) continue;
    const r = i.lastActiveTime ?? 0;
    r > n && (n = r, e = i.id);
  }
  return e;
}
function QGw(t) {
  if (!t.tilingActive) return {
    kind: "default"
  };
  const {
    root: e,
    visibleTabKindsByPaneId: n
  } = t;
  if (e.type === "leaf") return YGw(n.get(e.id)) ? {
    kind: "split-down",
    sourcePaneId: e.id
  } : {
    kind: "default"
  };
  if (e.direction === "vertical" && e.children[1].type === "leaf") {
    const i = e.children[1].id;
    if (KGw(n.get(i))) return {
      kind: "bottom-dock",
      paneId: i
    };
  }
  return {
    kind: "default"
  };
}
function ZGw(t) {
  const {
    placement: e,
    mode: n,
    existingTerminalTabId: i
  } = t;
  switch (e.kind) {
    case "split-down":
      return i !== void 0 ? {
        kind: "split-existing-down",
        tabId: i,
        sourcePaneId: e.sourcePaneId
      } : {
        kind: "create-and-split-down",
        sourcePaneId: e.sourcePaneId
      };
    case "bottom-dock":
      return n === "create" || i === void 0 ? {
        kind: "create-in-pane",
        paneId: e.paneId
      } : {
        kind: "activate-tab",
        tabId: i
      };
    case "default":
      return n === "create" ? {
        kind: "create-default"
      } : {
        kind: "activate-default"
      };
    default:
      return e;
  }
}
var TFv = L({
  "glass-editor-panel-terminal-shortcut-placement.js"() {
    "use strict";

    E(), l_();
  }
});
function McR(t) {
  return t;
}
function Jsc(t, e, n, i) {
  if (t.type === "leaf") return !1;
  const [r, s] = t.children,
    o = r.id === e ? 0 : s.id === e ? 1 : -1,
    a = r.id === n ? 0 : s.id === n ? 1 : -1;
  if (o !== -1 && a !== -1) {
    const l = i === "left" || i === "right" ? "horizontal" : "vertical",
      c = i === "left" || i === "top" ? 0 : 1;
    return t.direction === l && o === c;
  }
  return Jsc(r, e, n, i) || Jsc(s, e, n, i);
}
var eoc,
  EFv = L({
    "glass-editor-panel-panes.js"() {
      "use strict";

      E(), Rt(), xBe(), l_(), zGw(), eBi(), TFv(), rx(), eoc = class {
        constructor(t) {
          this._deps = t, this._tilingActive = !1, this._pendingPaneClaims = new Map(), this._homePaneIdByKind = new Map(), this._recentPaneIdByFamily = new Map(), this._automaticOpenDepth = 0, this._homeRecordingSuppression = 0, this._suppressReactions = 0, this._visits = new z1i(), this._visitedTabId = null, this._returnDepth = 0, this._unsubscribes = [], this._rootGroupId = t.rootGroupId ?? Ds, this._paneGroupName = t.paneGroupName ?? $Rl, this.tilingManager = new fVr({
            root: {
              type: "leaf",
              id: this._rootGroupId,
              data: {}
            },
            config: {
              minPanelSize: iiv
            }
          }), this._unsubscribes.push(this._deps.manager.subscribe("tabClosed", e => {
            this._pendingPaneClaims.delete(e.tabId), e.isTransfer || (this._visits.delete(e.tabId), this._visitedTabId === e.tabId && (this._visitedTabId = null)), this._schedulePaneCollapseCheck(e.groupId);
          }), this._deps.manager.subscribe("stableTabUnregistered", e => {
            this._schedulePaneCollapseCheck(e.groupId);
          }), this._deps.manager.subscribe("tabTransferred", e => {
            this._suppressReactions === 0 && this._homeRecordingSuppression === 0 && this._automaticOpenDepth === 0 && this._tilingActive && e.sourceGroupId !== e.targetGroupId && this.tilingManager.getPanelData(e.targetGroupId) !== void 0 && this._recordHomePane(e.tabId, e.targetGroupId), this._schedulePaneCollapseCheck(e.sourceGroupId);
          }), this._deps.manager.subscribe("activeTabIdChanged", e => {
            this._suppressReactions === 0 && this._automaticOpenDepth === 0 && e.isScopeReselection !== !0 && this._tilingActive && e.tabId !== null && this.tilingManager.getPanelData(e.groupId) !== void 0 && (this.tilingManager.setFocusedPanel(e.groupId), this._recordRecentFamilyPane(e.groupId, e.tabId)), this._recordVisit();
          }), this.tilingManager.subscribeAll(e => {
            e.type === "panel-focused" && e.payload.panelId !== null && this._suppressReactions === 0 && this._automaticOpenDepth === 0 && this._recordActiveTabFamily(e.payload.panelId), e.type === "panel-focused" && this._recordVisit(), (e.type === "layout-changed" || e.type === "panel-focused") && this._deps.schedulePersist();
          }));
        }
        get isUserTabMove() {
          return this._suppressReactions === 0 && this._homeRecordingSuppression === 0 && this._automaticOpenDepth === 0;
        }
        dispose() {
          for (const t of this._unsubscribes.splice(0)) t();
        }
        get isTilingActive() {
          return this._tilingActive;
        }
        get isReorganizingTabs() {
          return this._suppressReactions > 0;
        }
        getActiveGroupId() {
          if (!this._tilingActive) return this._rootGroupId;
          const t = this.tilingManager.focusedPanelId;
          return t && this._deps.manager.getGroup(t) ? t : this._rootGroupId;
        }
        getLastFocusedConversationAgentId() {
          return this._lastFocusedConversationAgentId;
        }
        findPreviousVisitedTabId(t) {
          const e = [...this._deps.manager.groups.values()];
          return this._visits.findPreviousTab(e.flatMap(n => n.tabs), e.flatMap(n => [...n.stableTabs.values()]), {
            excludedTabIds: t.excludedTabIds,
            isTabEligible: n => e.some(i => i.hasTab(n.id) && i.isTabEligibleForActiveSelection(n) && t.isTabShown(n, i.id))
          });
        }
        returnToVisitedTab(t) {
          const e = this._deps.manager.findGroupIdForTab(t);
          if (e !== void 0) {
            this._returnDepth++;
            try {
              this._deps.manager.setActive({
                groupId: e,
                tabId: t
              }), this._tilingActive && this.tilingManager.getPanelData(e) !== void 0 && this.tilingManager.setFocusedPanel(e);
            } finally {
              this._returnDepth--;
            }
            this._visits.delete(t), this._visitedTabId = t;
          }
        }
        _recordVisit() {
          const t = this._deps.manager.getGroup(this.getActiveGroupId())?.activeTabId ?? null;
          t !== this._visitedTabId && (!this._deps.manager.isClosingTabs && !this._deps.manager.isTransferringTabs && this._suppressReactions === 0 && this._returnDepth === 0 && this._visits.record({
            previousTabId: this._visitedTabId,
            nextTabId: t
          }), this._visitedTabId = t);
        }
        getLeadingGroupId() {
          if (!this._tilingActive) return this._rootGroupId;
          const t = Zsc(this.tilingManager.root);
          return this._deps.manager.getGroup(t) ? t : this._rootGroupId;
        }
        getTerminalShortcutPlacement() {
          if (!this._tilingActive) return {
            kind: "default"
          };
          const t = new Map();
          for (const e of this.tilingManager.getPanelIds()) t.set(e, this._visibleTabKindsForPane(e));
          return QGw({
            tilingActive: !0,
            root: this.tilingManager.root,
            visibleTabKindsByPaneId: t
          });
        }
        isSoleReasonPaneRenders(t) {
          if (!this._tilingActive || this.tilingManager.getPanelIds().length < 2) return !1;
          const e = this._deps.manager.findGroupIdForTab(t);
          return e !== void 0 && !this._paneRendersStripRow(e, t);
        }
        getAgentChatOpenGroupId() {
          if (!this._tilingActive) return this.getLeadingGroupId();
          const t = this.tilingManager.getPanelIds().filter(n => this._deps.manager.getGroup(n) !== void 0 && !this._paneRendersStripRow(n));
          return t.find(n => this._deps.manager.getGroup(n)?.tabs.some(i => i.kind === Ot.AgentChat)) ?? t[0] ?? this.getLeadingGroupId();
        }
        resolveAutomaticOpenGroup(t) {
          if (!this._tilingActive) return {
            groupId: Ds,
            ruleId: "flat-layout"
          };
          const e = qGw(t, this.buildAutomaticOpenPlacementSnapshot());
          return e === void 0 || this._deps.manager.getGroup(e.paneId) === void 0 ? {
            groupId: this.getActiveGroupId(),
            ruleId: "active-group"
          } : {
            groupId: e.paneId,
            ruleId: e.ruleId
          };
        }
        runAsAutomaticOpen(t) {
          this._automaticOpenDepth++;
          try {
            return this._deps.manager.runAsAutomaticOpen(t);
          } finally {
            this._automaticOpenDepth--;
          }
        }
        buildAutomaticOpenPlacementSnapshot() {
          const t = jGw(this.tilingManager.root);
          return {
            panes: this.tilingManager.getPanelIds().map(n => ({
              id: n,
              rect: t.get(n) ?? {
                x: 0,
                y: 0,
                width: 1,
                height: 1
              },
              visibleTabKinds: this._visibleTabKindsForPane(n)
            })),
            homePaneIdByKind: this._homePaneIdByKind,
            recentPaneIdByFamily: this._recentPaneIdByFamily
          };
        }
        _visibleTabKindsForPane(t) {
          const e = this._deps.manager.getGroup(t);
          if (!e) return [];
          const n = [];
          for (const i of e.tabs) this._deps.isTabVisibleInActiveContext(i) && this._isEditorPanelTabKind(i.kind) && n.push(i.kind);
          for (const i of e.stableTabs.values()) i.registered && this._deps.isTabVisibleInActiveContext(i) && this._isEditorPanelTabKind(i.kind) && n.push(i.kind);
          return n;
        }
        getTabsInPaneOrder() {
          if (!this._tilingActive) return [...(this._deps.manager.getGroup(this._rootGroupId)?.tabs ?? [])];
          const t = [];
          for (const e of this.tilingManager.getPanelIds()) t.push(...(this._deps.manager.getGroup(e)?.tabs ?? []));
          return t;
        }
        getActiveTabsInPaneOrder() {
          const t = [];
          for (const e of this.tilingManager.getPanelIds()) {
            const n = this._deps.manager.getGroup(e),
              i = n?.activeTabId;
            if (!n || i === null || i === void 0) continue;
            const r = n.getTab(i);
            r && this._deps.isTabVisibleInActiveContext(r) && t.push(r);
          }
          return t;
        }
        buildPersistedPanels() {
          if (!this._tilingActive) return;
          const t = this.tilingManager.root;
          if (t.type === "leaf") return;
          const e = new Map();
          for (const [i, r] of this._pendingPaneClaims) {
            const s = e.get(r);
            s ? s.push(i) : e.set(r, [i]);
          }
          const n = i => {
            if (i.type === "leaf") {
              const r = this._deps.manager.getGroup(i.id),
                s = r?.tabs.map(a => a.id) ?? [],
                o = e.get(i.id) ?? [];
              return {
                type: "leaf",
                id: i.id,
                tabIds: [...s, ...o],
                activeTabId: r?.activeTabId ?? void 0
              };
            }
            return {
              type: "branch",
              id: i.id,
              direction: i.direction,
              ratio: i.ratio,
              children: [n(i.children[0]), n(i.children[1])]
            };
          };
          return {
            version: 1,
            root: n(t),
            focusedPaneId: this.tilingManager.focusedPanelId ?? void 0,
            ...(this._homePaneIdByKind.size > 0 ? {
              homePaneIdByTabKind: Object.fromEntries(this._homePaneIdByKind)
            } : {})
          };
        }
        initializeFromPersisted(t) {
          this._tilingActive || this._activate(t);
        }
        redistributeClaimedTabs() {
          !this._tilingActive || this._pendingPaneClaims.size === 0 || this.runWithoutHomeRecording(() => {
            for (const [t, e] of [...this._pendingPaneClaims]) {
              const n = this._deps.manager.findGroupIdForTab(t);
              n !== void 0 && (this._pendingPaneClaims.delete(t), !(n === e || this._deps.manager.getGroup(e) === void 0) && this._deps.manager.transferTab({
                sourceGroupId: n,
                targetGroupId: e,
                tabId: t
              }));
            }
          });
        }
        isSplitPaneWithTabNoop(t) {
          const {
              targetPaneId: e,
              zone: n,
              tabId: i
            } = t,
            r = this._deps.manager.findGroupIdForTab(i);
          if (r === void 0) return !1;
          const s = this._deps.manager.getGroup(r);
          if (r === e) return (s?.tabs.filter(c => this._deps.isTabVisibleInActiveContext(c)).length ?? 0) <= 1;
          if (!s || s.availableStableTabsCount > 0) return !1;
          const o = s.tabs.filter(l => this._deps.isTabVisibleInActiveContext(l));
          return o.length === 1 && o[0]?.id === i ? Jsc(this.tilingManager.root, r, e, n) : !1;
        }
        splitPaneWithTab(t) {
          if (!this._tilingActive) return;
          const {
              targetPaneId: e,
              zone: n,
              tabId: i
            } = t,
            r = this._deps.manager.findGroupIdForTab(i);
          if (r === void 0 || this.isSplitPaneWithTabNoop(t)) return;
          if ((this._deps.manager.getGroup(e)?.tabs.filter(c => this._deps.isTabVisibleInActiveContext(c)).length ?? 0) === 0) {
            this.transferTabToPane({
              paneId: e,
              tabId: i
            });
            return;
          }
          const o = n === "left" || n === "right" ? "horizontal" : "vertical",
            a = n === "left" || n === "top" ? "before" : "after",
            l = this._deps.splitSizing === "preserve-relative-areas" ? this.tilingManager.splitPreservingRelativeAreas(e, o, a, {}) : this.tilingManager.split(e, o, a, {});
          l !== null && (this._deps.manager.registerGroup({
            name: this._paneGroupName,
            groupId: l
          }), this._deps.manager.transferTab({
            sourceGroupId: r,
            targetGroupId: l,
            tabId: i
          }), this.tilingManager.setFocusedPanel(l), this._deps.schedulePersist());
        }
        transferTabToPane(t) {
          if (!this._tilingActive) return;
          const {
              paneId: e,
              tabId: n,
              activate: i
            } = t,
            r = this._deps.manager.findGroupIdForTab(n),
            s = this._deps.manager.getGroup(e);
          r === void 0 || r === e || s === void 0 || (this._deps.manager.transferTab({
            sourceGroupId: r,
            targetGroupId: e,
            tabId: n,
            targetIndex: s.tabs.length,
            activate: i
          }), this.tilingManager.setFocusedPanel(e));
        }
        canClosePane(t) {
          const {
            paneId: e
          } = t;
          if (!this._tilingActive || e === this._rootGroupId || this.tilingManager.getPanelData(e) === void 0 || this._deps.manager.getGroup(this._rootGroupId) === void 0) return !1;
          const n = this._deps.manager.getGroup(e);
          return n !== void 0 && n.stableTabs.size === 0 && !n.tabs.some(i => this._deps.isTabVisibleInActiveContext(i));
        }
        closePane(t) {
          return this.canClosePane(t) ? (this._collapsePaneIfEmpty(t.paneId), this._deps.manager.getGroup(t.paneId) === void 0) : !1;
        }
        runWithoutHomeRecording(t) {
          this._homeRecordingSuppression++;
          try {
            return t();
          } finally {
            this._homeRecordingSuppression--;
          }
        }
        _activate(t) {
          if (this._tilingActive = !0, this._homePaneIdByKind.clear(), this._recentPaneIdByFamily.clear(), this._lastFocusedConversationAgentId = void 0, !wFv(t) || t.root.type !== "branch") return;
          const e = this._deps.manager.getGroup(this._rootGroupId);
          if (!e) return;
          const n = new Set(e.tabs.map(s => s.id)),
            i = Xsc(t.root, s => s.id === this._rootGroupId || s.tabIds.some(o => n.has(o)));
          if (i === void 0) return;
          const r = Ysc(i);
          r.some(s => s.id === this._rootGroupId) && (this._seedHomePanesFromPersisted(t.homePaneIdByTabKind, new Set(r.map(s => s.id))), this._withSuppressedReactions(() => {
            this._deps.runWhileRestoring(() => {
              this.tilingManager.restoreLayout({
                root: Qsc(i),
                focusedPanelId: t.focusedPaneId
              });
              for (const o of r) if (o.id !== this._rootGroupId) {
                this._deps.manager.registerGroup({
                  name: this._paneGroupName,
                  groupId: o.id
                });
                for (const a of o.tabIds) n.has(a) ? this._deps.manager.transferTab({
                  sourceGroupId: this._rootGroupId,
                  targetGroupId: o.id,
                  tabId: a
                }) : this._pendingPaneClaims.set(a, o.id);
              }
              for (const o of r) {
                const a = this._deps.manager.getGroup(o.id);
                a && o.activeTabId && a.hasTab(o.activeTabId) && a.setActive({
                  tabId: o.activeTabId
                });
              }
            });
            const s = this.tilingManager.focusedPanelId;
            s !== null && this._recordActiveTabFamily(s), this._collapseRootPaneIfEmpty();
          }), this._deps.schedulePersist());
        }
        _paneRendersStripRow(t, e) {
          const n = this._deps.manager.getGroup(t);
          return n ? n.availableStableTabsCount > 0 || n.tabs.some(i => i.id !== e && this._deps.isTabVisibleInActiveContext(i)) : !1;
        }
        _schedulePaneCollapseCheck(t) {
          this._suppressReactions > 0 || !this._tilingActive || queueMicrotask(() => t === this._rootGroupId ? this._collapseRootPaneIfEmpty() : this._collapsePaneIfEmpty(t));
        }
        _collapseRootPaneIfEmpty() {
          if (!this._tilingActive) return;
          const t = this._deps.manager.getGroup(this._rootGroupId);
          if (!t || t.availableStableTabsCount > 0 || t.tabs.some(l => this._deps.isTabVisibleInActiveContext(l))) return;
          const e = this.tilingManager.getPanelIds().filter(l => {
            if (l === this._rootGroupId) return !1;
            const c = this._deps.manager.getGroup(l);
            return !c || c.availableStableTabsCount > 0 ? !1 : c.tabs.some(u => this._deps.isTabVisibleInActiveContext(u));
          });
          if (e.length === 0) return;
          const n = this.tilingManager.focusedPanelId,
            i = this.findPreviousVisitedTabId({
              excludedTabIds: new Set(),
              isTabShown: (l, c) => e.includes(c) && this._deps.isTabVisibleInActiveContext(l)
            }),
            r = i === void 0 ? void 0 : this._deps.manager.findGroupIdForTab(i),
            s = n !== null && e.includes(n) ? n : r ?? e[0],
            o = this._deps.manager.getGroup(s);
          if (!o) return;
          const a = o.activeTabId;
          this._withSuppressedReactions(() => {
            for (const c of [...o.tabs]) this._deps.manager.transferTab({
              sourceGroupId: s,
              targetGroupId: this._rootGroupId,
              tabId: c.id
            });
            this.tilingManager.close(this._rootGroupId);
            const l = c => c.type === "leaf" ? c.id === s ? {
              ...c,
              id: this._rootGroupId
            } : c : {
              ...c,
              children: [l(c.children[0]), l(c.children[1])]
            };
            this.tilingManager.restoreLayout({
              root: l(this.tilingManager.root),
              focusedPanelId: this._rootGroupId
            }), this._deps.manager.unregisterGroup(s), a !== null && this._deps.manager.setActive({
              groupId: this._rootGroupId,
              tabId: a
            });
          });
          for (const [l, c] of [...this._pendingPaneClaims]) c === s && this._pendingPaneClaims.delete(l);
          this._adoptRootPaneInPlacementMemory(s), this._deps.schedulePersist();
        }
        _collapsePaneIfEmpty(t) {
          if (!this._tilingActive || t === this._rootGroupId || this.tilingManager.getPanelData(t) === void 0 || this._paneRendersStripRow(t)) return;
          const e = this._deps.manager.getGroup(t),
            n = this.tilingManager.focusedPanelId === t;
          this._withSuppressedReactions(() => {
            for (const r of [...(e?.tabs ?? [])]) this._deps.manager.transferTab({
              sourceGroupId: t,
              targetGroupId: this._rootGroupId,
              tabId: r.id,
              activate: !1
            });
            for (const [r, s] of [...this._pendingPaneClaims]) s === t && this._pendingPaneClaims.delete(r);
            this._forgetPaneInPlacementMemory(t), this._deps.splitSizing === "preserve-relative-areas" ? this.tilingManager.closePreservingRelativeAreas(t) : this.tilingManager.close(t), this._deps.manager.unregisterGroup(t);
            const i = n ? this.findPreviousVisitedTabId({
              excludedTabIds: new Set(),
              isTabShown: (r, s) => this.tilingManager.getPanelData(s) !== void 0 && this._deps.isTabVisibleInActiveContext(r)
            }) : void 0;
            if (i !== void 0) this.returnToVisitedTab(i);else if (n) {
              const r = this.tilingManager.focusedPanelId;
              (r === null || !this._paneRendersStripRow(r)) && this.tilingManager.setFocusedPanel(this.tilingManager.getPanelIds().find(s => this._paneRendersStripRow(s)) ?? this._rootGroupId);
            }
          }), this._deps.schedulePersist();
        }
        _recordHomePane(t, e) {
          const n = this._deps.manager.getTab({
            groupId: e,
            tabId: t
          })?.kind;
          n === void 0 || !this._isEditorPanelTabKind(n) || (this._homePaneIdByKind.set(n, e), this._deps.schedulePersist());
        }
        _recordRecentFamilyPane(t, e) {
          const n = this._deps.manager.getTab({
              groupId: t,
              tabId: e
            }),
            i = n?.kind;
          if (i === void 0 || !this._isEditorPanelTabKind(i)) return;
          const r = J9i(i);
          if (this._recentPaneIdByFamily.set(r, t), i === Ot.AgentChat || i === Ot.SideChat) {
            const s = n !== void 0 && "agentId" in n.props && typeof n.props.agentId == "string" ? n.props.agentId.trim() : "";
            s && (this._lastFocusedConversationAgentId = s);
          }
        }
        _recordActiveTabFamily(t) {
          const e = this._deps.manager.getGroup(t)?.activeTabId;
          e && this._recordRecentFamilyPane(t, e);
        }
        _isEditorPanelTabKind(t) {
          return Object.values(Ot).includes(t);
        }
        _seedHomePanesFromPersisted(t, e) {
          if (t === void 0) return;
          const n = new Set(Object.values(Ot));
          for (const [i, r] of Object.entries(t)) n.has(i) && e.has(r) && this._homePaneIdByKind.set(i, r);
        }
        _forgetPaneInPlacementMemory(t) {
          for (const [e, n] of [...this._homePaneIdByKind]) n === t && this._homePaneIdByKind.delete(e);
          for (const [e, n] of [...this._recentPaneIdByFamily]) n === t && this._recentPaneIdByFamily.delete(e);
        }
        _adoptRootPaneInPlacementMemory(t) {
          const e = Ds;
          for (const [n, i] of [...this._homePaneIdByKind]) i === e ? this._homePaneIdByKind.delete(n) : i === t && this._homePaneIdByKind.set(n, e);
          for (const [n, i] of [...this._recentPaneIdByFamily]) i === e ? this._recentPaneIdByFamily.delete(n) : i === t && this._recentPaneIdByFamily.set(n, e);
        }
        _withSuppressedReactions(t) {
          this._suppressReactions++;
          let e;
          try {
            e = t();
          } finally {
            this._suppressReactions--;
          }
          return this._suppressReactions === 0 && this._deps.onDidReorganizeTabs?.(), e;
        }
      };
    }
  }),
  IFv,
  JGw = L({
    "glass-user-tab-manager.js"() {
      "use strict";

      E(), Rt(), IFv = class extends Kzr {
        constructor() {
          super(...arguments), this._automaticOpenDepth = 0, this._userOpenDepth = 0;
        }
        runAsAutomaticOpen(t) {
          this._automaticOpenDepth++;
          try {
            return t();
          } finally {
            this._automaticOpenDepth--;
          }
        }
        runAsUserOpen(t) {
          this._userOpenDepth++;
          try {
            return t();
          } finally {
            this._userOpenDepth--;
          }
        }
        push(t) {
          const e = this.getGroup(t.groupId),
            r = (t.tabId === void 0 || e?.hasTab(t.tabId) !== !0) && t.targetIndex === void 0 && this._automaticOpenDepth === 0 && (t.activate !== !1 || this._userOpenDepth > 0) ? e?.tabs.findIndex(o => o.id === e.activeTabId) ?? -1 : -1,
            s = r >= 0 ? r + 1 : t.targetIndex;
          return super.push({
            ...t,
            ...(s !== void 0 ? {
              targetIndex: s
            } : {})
          });
        }
      };
    }
  }),
  toc,
  xFv,
  AFv = L({
    "glass-editor-panel-tab-manager.js"() {
      "use strict";

      E(), JGw(), toc = class extends IFv {
        constructor() {
          super(...arguments), this._closeDepth = 0, this._transferDepth = 0;
        }
        get isClosingTabs() {
          return this._closeDepth > 0;
        }
        get isTransferringTabs() {
          return this._transferDepth > 0;
        }
        findGroupIdForTab(t) {
          for (const [e, n] of this.groups) if (n.hasTab(t)) return e;
        }
        getAllTabs() {
          const t = [];
          for (const e of this.groups.values()) t.push(...e.tabs);
          return t;
        }
        findAllTabsByKind(t, e) {
          const n = [];
          for (const i of this.groups.keys()) n.push(...this.findTabsByKind(i, t, e));
          return n;
        }
        _resolveTarget(t) {
          if (this.getGroup(t.groupId)?.hasTab(t.tabId)) return t;
          const e = this.findGroupIdForTab(t.tabId);
          return e === void 0 || e === t.groupId ? t : {
            ...t,
            groupId: e
          };
        }
        getTab({
          groupId: t,
          tabId: e
        }) {
          return super.getTab(this._resolveTarget({
            groupId: t,
            tabId: e
          }));
        }
        hasTab({
          groupId: t,
          tabId: e
        }) {
          return super.hasTab(this._resolveTarget({
            groupId: t,
            tabId: e
          }));
        }
        setActive(t) {
          return super.setActive(this._resolveTarget(t));
        }
        close(t) {
          this._whileClosing(() => super.close(this._resolveTarget(t)));
        }
        closeTabs({
          groupId: t,
          tabIds: e,
          force: n,
          nextActiveTabId: i,
          resolveNextActiveTabId: r
        }) {
          this._whileClosing(() => {
            const s = new Map();
            for (const o of e) {
              const a = this._resolveTarget({
                  groupId: t,
                  tabId: o
                }),
                l = s.get(a.groupId);
              l ? l.push(o) : s.set(a.groupId, [o]);
            }
            for (const [o, a] of s) {
              const l = r ? r({
                  groupId: o,
                  tabIds: a
                }) : i,
                c = l == null || (this.getGroup(o)?.hasTab(l) ?? !1);
              super.closeTabs({
                groupId: o,
                tabIds: a,
                force: n,
                nextActiveTabId: c ? l : void 0
              });
            }
          });
        }
        closeOthers(t) {
          this._whileClosing(() => super.closeOthers(this._resolveTarget(t)));
        }
        closeToRight(t) {
          this._whileClosing(() => super.closeToRight(this._resolveTarget(t)));
        }
        closeAll(t) {
          this._whileClosing(() => super.closeAll(t));
        }
        _whileClosing(t) {
          this._closeDepth++;
          try {
            t();
          } finally {
            this._closeDepth--;
          }
        }
        transferTab(t) {
          this._transferDepth++;
          try {
            super.transferTab(t);
          } finally {
            this._transferDepth--;
          }
        }
        push(t) {
          if (t.tabId !== void 0) {
            const {
              groupId: e
            } = this._resolveTarget({
              groupId: t.groupId,
              tabId: t.tabId
            });
            return super.push({
              ...t,
              groupId: e
            });
          }
          return super.push(t);
        }
        restore(t) {
          const {
            groupId: e
          } = this._resolveTarget({
            groupId: t.groupId,
            tabId: t.id
          });
          super.restore({
            ...t,
            groupId: e
          });
        }
        replace(t) {
          super.replace(this._resolveTarget(t));
        }
        setLabel(t) {
          super.setLabel(this._resolveTarget(t));
        }
        setIconUrl(t) {
          super.setIconUrl(this._resolveTarget(t));
        }
        setDirty(t) {
          super.setDirty(this._resolveTarget(t));
        }
        setPinned(t) {
          super.setPinned(this._resolveTarget(t));
        }
        moveTab(t) {
          super.moveTab(this._resolveTarget(t));
        }
        focusTab(t) {
          return super.focusTab(this._resolveTarget(t));
        }
        focusTabWhenReady(t) {
          return super.focusTabWhenReady(this._resolveTarget(t));
        }
        registerFocusHandler(t, e) {
          return super.registerFocusHandler(this._resolveTarget(t), e);
        }
        registerStableTab(t) {
          super.registerStableTab(this._resolveTarget(t));
        }
      }, xFv = class extends toc {};
    }
  });
function RFv() {
  return noc++, noc;
}
var noc,
  PFv = L({
    "recently-closed-sequence.js"() {
      "use strict";

      E(), noc = 0;
    }
  });
function MFv(t) {
  return Kl(t) || Eh(t);
}
function _dt(t) {
  const e = t.header;
  if (e === void 0) return wc(t.agentId) ? "cloud" : "local";
  if (e.source === "local" || e.source === "claude-code") return "local";
  const n = e.targetEnvironment;
  if (n === void 0) return wc(t.agentId) ? "cloud" : "local";
  if (n.type === "new" && n.environment.usePrivateWorker === !0 || n.type === "existing") return "local";
  const i = e.environment?.value;
  return _b(i) || e.source === "cloud" && !MFv(i) || e.source === "draft" && n.type === "new" ? "cloud" : e.source === "cloud" && MFv(i) ? "local" : wc(t.agentId) ? "cloud" : "local";
}
function eqw(t, e) {
  return _dt({
    agentId: t,
    header: e
  }) === "cloud" ? "cloud" : "agent";
}
function tqw(t) {
  return t.isSideChat ? "chat-bubble" : eqw(t.agentId, t.header);
}
function DFv(t, e) {
  const n = new Map();
  for (const i of t) i.subagentParentId === e && LAt(i) && !n.has(i.id) && n.set(i.id, i);
  return [...n.values()].sort((i, r) => i.createdAt - r.createdAt || i.id.localeCompare(r.id));
}
var bdt = L({
  "agent-conversation-tabs.js"() {
    "use strict";

    E(), mp(), Sd(), i1(), RR();
  }
});
function tBi(t, e, n) {
  return NFv(t, e, ["status"], n);
}