function ZXT(t, e) {
  if (Kl(t)) {
    const n = t.uri;
    return {
      key: EKt({
        id: t.id,
        folders: [{
          uri: n,
          name: _8(n),
          index: 0,
          toResource: i => js(n, i)
        }]
      }),
      cwd: n
    };
  }
  return Eh(t) ? {
    key: EKt({
      id: t.id,
      folders: [],
      configuration: t.configPath
    }),
    cwd: e
  } : {
    key: t.id,
    cwd: e
  };
}
var JXT = L({
  "glass-terminal-workspace-target.js"() {
    "use strict";

    E(), Rr(), Sd(), A2();
  }
});
function eQT(t) {
  if (!(t.browserTabs.length === 0 && t.fileTabs.length === 0 && t.planTabs.length === 0 && t.canvasTabs.length === 0 && t.browserSession === void 0 && t.rememberedAppTabIds === void 0)) return {
    version: 1,
    agentId: t.agentId,
    ...(t.browserTabs.length > 0 ? {
      browserTabs: [...t.browserTabs]
    } : {}),
    ...(t.fileTabs.length > 0 ? {
      fileTabs: [...t.fileTabs]
    } : {}),
    ...(t.planTabs.length > 0 ? {
      planTabs: [...t.planTabs]
    } : {}),
    ...(t.canvasTabs.length > 0 ? {
      canvasTabs: [...t.canvasTabs]
    } : {}),
    ...(t.tabOrder && t.tabOrder.length > 0 ? {
      tabOrder: [...t.tabOrder]
    } : {}),
    ...(t.browserSession ? {
      browserSession: t.browserSession
    } : {}),
    ...(t.rememberedAppTabIds ? {
      rememberedAppTabIds: {
        ...t.rememberedAppTabIds
      }
    } : {})
  };
}
function tQT(t) {
  const e = new Map(t.existingSessions.map(n => [n.agentId, {
    ...n,
    tabs: n.tabs.map(i => ({
      ...i
    }))
  }]));
  for (const n of t.loadedAgentIds) {
    const i = t.getAgentState(n)?.browserSession;
    if (!i || i.tabs.length === 0) {
      e.delete(n);
      continue;
    }
    e.set(n, {
      agentId: n,
      lastActiveTime: i.lastActiveTime,
      tabs: i.tabs.map(r => ({
        ...r
      }))
    });
  }
  return Array.from(e.values()).sort((n, i) => i.lastActiveTime - n.lastActiveTime);
}
var nQT = L({
  "agent-persisted-model.js"() {
    "use strict";

    E();
  }
});
function uQ_(t) {
  if (t !== void 0) try {
    return JSON.parse(t);
  } catch {
    return;
  }
}
var dQ_ = L({
  "tab-persistence-storage.js"() {
    "use strict";

    E();
  }
});
function iQT(t, e, n) {
  return uQ_(t.get(hog(e, n), qo.APPLICATION));
}
function rQT(t, e, n, i) {
  const r = hog(e, n);
  if (i === void 0) {
    t.remove(r, qo.APPLICATION);
    return;
  }
  t.store(r, JSON.stringify(i), qo.APPLICATION, qg.USER);
}
var sQT = L({
  "agent-persisted-storage.js"() {
    "use strict";

    E(), F_(), fu(), dQ_();
  }
});
function oQT(t) {
  return {
    version: 1,
    stableTabs: [...t.stableTabs],
    workspaceTabs: [...t.workspaceTabs],
    activeTarget: t.activeTarget,
    browserSessions: t.browserSessions.map(e => ({
      ...e,
      tabs: [...e.tabs]
    })),
    dismissedPullRequestTabUrls: t.dismissedPullRequestTabUrls && t.dismissedPullRequestTabUrls.length > 0 ? [...t.dismissedPullRequestTabUrls] : void 0,
    dismissedSideChatAgentIds: t.dismissedSideChatAgentIds && t.dismissedSideChatAgentIds.length > 0 ? [...t.dismissedSideChatAgentIds] : void 0,
    rememberedAgentTerminalSelections: t.rememberedAgentTerminalSelections && Object.keys(t.rememberedAgentTerminalSelections).length > 0 ? t.rememberedAgentTerminalSelections : void 0,
    dismissedSeededTabIds: t.dismissedSeededTabIds && t.dismissedSeededTabIds.length > 0 ? [...t.dismissedSeededTabIds] : void 0,
    panels: t.panels
  };
}
var aQT = L({
  "workspace-persisted-model.js"() {
    "use strict";

    E();
  }
});
function lQT(t, e) {
  return uQ_(t.get(dog(e), qo.APPLICATION));
}
function cQT(t, e, n) {
  t.store(dog(e), JSON.stringify(n), qo.APPLICATION, qg.USER);
}
var uQT = L({
  "workspace-persisted-storage.js"() {
    "use strict";

    E(), F_(), fu(), dQ_();
  }
});
function hQ_(t, e) {
  const n = t?.url?.trim();
  return n && n !== "about:blank" ? n : e || "";
}
function pQ_(t, e) {
  const n = t?.findState.get(),
    i = n?.query ? n : void 0;
  return {
    findQuery: i?.query ?? e?.findQuery,
    findVisible: i?.visible ?? e?.findVisible,
    findActiveMatchOrdinal: i?.activeMatchOrdinal ?? e?.findActiveMatchOrdinal,
    responsiveDesignMode: t ? t.responsiveDesignMode.get() : e?.responsiveDesignMode
  };
}
function dQT(t) {
  const e = t.agentId === "__glass_workspace_browser__" ? void 0 : t.agentId;
  return {
    ...t,
    agentId: e
  };
}
function cWs(t) {
  if (t.kind === Ot.Diff) {
    const {
      presentationRequest: e,
      ...n
    } = t.props;
    return {
      ...t,
      props: n
    };
  }
  if (t.kind === Ot.AgentChanges) {
    const {
      presentationRequest: e,
      ...n
    } = t.props;
    return {
      ...t,
      props: n
    };
  }
  return t;
}
function hQT(t) {
  if (t.kind === Ot.Terminal) {
    const {
      terminalId: e,
      ...n
    } = t.props;
    return {
      ...t,
      groupId: Ds,
      props: n
    };
  }
  return cWs({
    ...t,
    groupId: Ds
  });
}
var fNc,
  mQ_,
  pQT = L({
    "tab-persistence-backend.js"() {
      "use strict";

      E(), zo(), z5n(), l_(), JJt(), DX(), nQT(), sQT(), rx(), aQT(), uQT(), fNc = 20, mQ_ = class {
        constructor(t, e, n) {
          this._storageService = t, this._workspaceId = e, this._runtime = n, this._persistedBrowserSessions = [], this._agentPersistedStateById = new Map(), this._loadedAgentTabStateIds = new Set(), this._dirtyAgentTabStateIds = new Set();
        }
        getPersistedBrowserSessions() {
          return this._persistedBrowserSessions;
        }
        getPersistedPanels() {
          return this._persistedPanels;
        }
        restore() {
          this._runtime.runWhileRestoring(() => {
            const t = new Map(),
              e = this._readWorkspaceState();
            if (this._persistedPanels = e?.panels, !e) {
              this._pendingAgentScopedActiveTarget = void 0, this._persistedBrowserSessions = [], this._runtime.setDismissedPullRequestTabUrls([]), this._runtime.setDismissedSideChatAgentIds([]), this._runtime.setRememberedAgentTerminalSelections(void 0), this._runtime.setDismissedSeededTabIds([]), this._runtime.ensureActiveTab();
              return;
            }
            this._runtime.setDismissedPullRequestTabUrls(e.dismissedPullRequestTabUrls ?? []), this._runtime.setDismissedSideChatAgentIds(e.dismissedSideChatAgentIds ?? []), this._runtime.setRememberedAgentTerminalSelections(e.rememberedAgentTerminalSelections), this._runtime.setDismissedSeededTabIds(e.dismissedSeededTabIds ?? []), this._persistedBrowserSessions = (e.browserSessions ?? []).map(dQT);
            for (const n of e.stableTabs ?? []) this._runtime.shouldSkipStableTabRestore(n.id) || this._runtime.manager.restoreStableTab(cWs(n));
            for (const n of e.workspaceTabs ?? []) {
              const i = cWs(n);
              if (!this._runtime.shouldSkipWorkspaceTabRestore(i)) {
                if (i.kind === Ot.Browser) {
                  if (this._runtime.manager.hasTab({
                    groupId: Ds,
                    tabId: i.id
                  })) continue;
                  const {
                    iconUrl: r,
                    ...s
                  } = i;
                  this._runtime.manager.restore(s);
                  continue;
                }
                this._restoreWorkspaceTab(i, t);
              }
            }
            if (e.activeTarget?.scope === "workspace") {
              if (e.activeTarget.tabId && this._runtime.manager.hasTab({
                groupId: Ds,
                tabId: e.activeTarget.tabId
              })) {
                this._runtime.manager.setActive({
                  groupId: Ds,
                  tabId: e.activeTarget.tabId
                });
                return;
              }
              if (this._restoreMissingActivePullRequestTab(e.activeTarget.tabId, t) || e.activeTarget.tabId && this._isDismissedPullRequestTabUrl(dN(aEe(e.activeTarget.tabId)))) return;
              this._runtime.ensureActiveTab();
              return;
            }
            if (e.activeTarget?.scope === "agentApp") {
              this._pendingAgentScopedActiveTarget = e.activeTarget;
              return;
            }
            this._runtime.ensureActiveTab();
          });
        }
        flush(t) {
          const e = Array.from(t.stableTabs.values()).filter(o => o.registered).map(o => cWs({
              ...o,
              groupId: Ds
            })),
            n = t.tabs.filter(o => this._runtime.isPersistableWorkspaceTab(o)).filter(o => !this._isDismissedPersistablePullRequestTab(o)).map(hQT),
            i = this._buildPersistedBrowserSessions(t);
          this._persistedBrowserSessions = i, this._persistedPanels = t.panels, cQT(this._storageService, this._workspaceId, oQT({
            stableTabs: e,
            workspaceTabs: n,
            activeTarget: this._buildPersistedActiveTarget(t),
            browserSessions: i,
            dismissedPullRequestTabUrls: this._runtime.getDismissedPullRequestTabUrls(),
            dismissedSideChatAgentIds: this._runtime.getDismissedSideChatAgentIds(),
            rememberedAgentTerminalSelections: this._runtime.getRememberedAgentTerminalSelections(),
            dismissedSeededTabIds: this._runtime.getDismissedSeededTabIds(),
            panels: t.panels
          }));
          const r = new Set([...this._loadedAgentTabStateIds, ...this._dirtyAgentTabStateIds]);
          for (const o of t.tabs) if (o.kind === Ot.Browser) {
            const a = $le(o.props);
            a && r.add(a);
          } else (o.kind === Ot.File || o.kind === Ot.Plan || o.kind === Ot.Canvas) && o.props.ownerAgentId && r.add(o.props.ownerAgentId);
          const s = t.activeTabId;
          if (s) {
            const o = this._runtime.manager.getTab({
              groupId: Ds,
              tabId: s
            });
            if (o?.kind === Ot.Plan) {
              const a = o.props.ownerAgentId ?? this._runtime.getCurrentAgentId();
              a && r.add(a);
            }
          }
          for (const o of r) this._writeAgentState(o, this._buildAgentPersistedState(o, t));
          this._dirtyAgentTabStateIds.clear();
        }
        ensureAgentTabStateLoaded(t) {
          if (this._loadedAgentTabStateIds.has(t)) return;
          const e = this._readAgentState(t);
          this._loadedAgentTabStateIds.add(t), this._dirtyAgentTabStateIds.add(t), this._syncPersistedBrowserSessionsFromLoadedAgentState(), e && this._hydrateAgentPersistedState(t, e), this._activatePendingAgentScopedTargetIfReady(t);
        }
        ensureAgentTabStatesLoaded(t) {
          for (const e of new Set(t)) this.ensureAgentTabStateLoaded(e);
        }
        cancelPendingAgentScopedActiveTarget() {
          this._pendingAgentScopedActiveTarget = void 0;
        }
        _readWorkspaceState() {
          return lQT(this._storageService, this._workspaceId);
        }
        _readAgentState(t) {
          const e = this._agentPersistedStateById.get(t);
          if (e !== void 0) return e;
          const n = iQT(this._storageService, this._workspaceId, t);
          return n !== void 0 && this._agentPersistedStateById.set(t, n), n;
        }
        _writeAgentState(t, e) {
          e === void 0 ? this._agentPersistedStateById.delete(t) : this._agentPersistedStateById.set(t, e), rQT(this._storageService, this._workspaceId, t, e);
        }
        _restoreWorkspaceTab(t, e) {
          if (t.kind === Ot.Pr) {
            const n = this._normalizeRestoredPullRequestTab(t),
              i = this._pullRequestIdentityUrlFromWorkspaceTab(n);
            if (this._isDismissedPullRequestTabUrl(i)) return;
            const r = this._restoredPullRequestTabIdentity(i, n.id, n.props.ownerAgentId);
            if (r !== void 0) {
              if (e.has(r)) return;
              e.set(r, n.id);
            }
            this._runtime.manager.restore(n);
            return;
          }
          if (t.id === GMe && t.kind === Ot.Context && t.label === "Context") {
            this._runtime.manager.restore({
              ...t,
              label: "Project"
            });
            return;
          }
          this._runtime.manager.restore(t);
        }
        _pullRequestIdentityUrlFromWorkspaceTab(t) {
          const e = typeof t.props.prUrl == "string" ? t.props.prUrl : void 0;
          return dN(e ?? aEe(t.id));
        }
        _isDismissedPullRequestTabUrl(t) {
          return this._runtime.isDismissedPullRequestTabUrl(t);
        }
        _restoredPullRequestTabIdentity(t, e, n) {
          const i = Wye(t);
          return i === void 0 ? void 0 : `${n ?? mtc(e) ?? this._runtime.getCurrentAgentId() ?? ""}\0${i}`;
        }
        _isDismissedPersistablePullRequestTab(t) {
          if (t.kind !== Ot.Pr) return !1;
          const e = typeof t.props.prUrl == "string" ? t.props.prUrl : void 0;
          return this._isDismissedPullRequestTabUrl(e ?? aEe(t.id));
        }
        _normalizeRestoredPullRequestTab(t) {
          const e = dN(typeof t.props.prUrl == "string" ? t.props.prUrl : aEe(t.id)),
            n = t.props.ownerAgentId ?? mtc(t.id) ?? this._runtime.getCurrentAgentId(),
            i = sV(e),
            {
              subview: r,
              ...s
            } = t.props;
          return {
            ...t,
            ...(t.label || !i ? {} : {
              label: `PR #${i}`
            }),
            props: {
              ...s,
              ...(e ? {
                prUrl: e
              } : {}),
              ...(n ? {
                ownerAgentId: n
              } : {})
            }
          };
        }
        _restoreMissingActivePullRequestTab(t, e) {
          if (!t) return !1;
          const n = dN(aEe(t));
          if (!n || this._isDismissedPullRequestTabUrl(n)) return !1;
          const i = sV(n),
            r = mtc(t) ?? this._runtime.getCurrentAgentId(),
            s = this._restoredPullRequestTabIdentity(n, t, void 0),
            o = s === void 0 ? void 0 : e.get(s);
          return o !== void 0 && o !== t ? (this._runtime.manager.setActive({
            groupId: Ds,
            tabId: o
          }), !0) : (s !== void 0 && e.set(s, t), this._runtime.manager.restore({
            groupId: Ds,
            id: t,
            kind: Ot.Pr,
            label: i ? `PR #${i}` : "Pull Request",
            props: {
              prUrl: n,
              ...(r ? {
                ownerAgentId: r
              } : {})
            }
          }), this._runtime.manager.setActive({
            groupId: Ds,
            tabId: t
          }), !0);
        }
        _hydrateAgentPersistedState(t, e) {
          this._runtime.runWhileRestoring(() => {
            const n = new Map((e.browserSession?.tabs ?? []).map(u => [u.browserId, u.url])),
              i = new Map((e.browserTabs ?? []).map(u => [u.id, u])),
              r = new Map((e.fileTabs ?? []).map(u => [u.id, u])),
              s = new Map((e.planTabs ?? []).map(u => [u.id, u])),
              o = new Map((e.canvasTabs ?? []).map(u => [u.id, u])),
              a = e.tabOrder && e.tabOrder.length > 0 ? e.tabOrder : [...(e.fileTabs ?? []).map(u => u.id), ...(e.planTabs ?? []).map(u => u.id), ...(e.canvasTabs ?? []).map(u => u.id), ...(e.browserTabs ?? []).map(u => u.id)],
              l = new Set(),
              c = u => {
                if (l.has(u)) return;
                if (this._runtime.manager.hasTab({
                  groupId: Ds,
                  tabId: u
                })) {
                  l.add(u);
                  return;
                }
                const d = i.get(u);
                if (d) {
                  const {
                      iconUrl: g,
                      ..._
                    } = d,
                    b = n.get(_.props.browserId),
                    y = typeof b == "string" && b.trim().length > 0 && b !== "about:blank" ? b.trim() : void 0,
                    S = typeof _.props.initialUrl == "string" ? _.props.initialUrl.trim() : "",
                    k = S.length > 0 && S !== "about:blank" ? S : void 0,
                    w = y ?? k;
                  this._runtime.manager.restore({
                    ..._,
                    props: {
                      ..._.props,
                      ownerAgentId: _.props.ownerAgentId ?? t,
                      ...(w ? {
                        initialUrl: w
                      } : {})
                    }
                  }), l.add(u);
                  return;
                }
                const h = r.get(u);
                if (h) {
                  const g = {
                    ...h,
                    props: h.props.ownerAgentId === void 0 ? {
                      ...h.props,
                      ownerAgentId: t
                    } : h.props
                  };
                  this._runtime.manager.restore(g), this._runtime.validateRestoredFileTab(g), l.add(u);
                  return;
                }
                const p = s.get(u);
                if (p) {
                  this._runtime.manager.restore({
                    ...p,
                    props: p.props.ownerAgentId === void 0 ? {
                      ...p.props,
                      ownerAgentId: t
                    } : p.props
                  }), l.add(u);
                  return;
                }
                const f = o.get(u);
                f && (this._runtime.manager.restore({
                  ...f,
                  props: f.props.ownerAgentId === void 0 ? {
                    ...f.props,
                    ownerAgentId: t
                  } : f.props
                }), l.add(u));
              };
            for (const u of a) c(u);
            for (const u of i.keys()) c(u);
            for (const u of r.keys()) c(u);
            for (const u of s.keys()) c(u);
            for (const u of o.keys()) c(u);
          }), this._runtime.setAgentScopedAppTabIds(t, e.rememberedAppTabIds ? {
            ...e.rememberedAppTabIds
          } : void 0);
        }
        _activatePendingAgentScopedTargetIfReady(t) {
          if (this._pendingAgentScopedActiveTarget?.scope !== "agentApp" || this._pendingAgentScopedActiveTarget.agentId !== t) return;
          const e = this._pendingAgentScopedActiveTarget.kind;
          this._runtime.runWhileRestoring(() => this._runtime.activateAgentScopedTabKind(e, t)), this._pendingAgentScopedActiveTarget = void 0;
        }
        _syncPersistedBrowserSessionsFromLoadedAgentState() {
          this._persistedBrowserSessions = tQT({
            existingSessions: this._persistedBrowserSessions,
            loadedAgentIds: this._loadedAgentTabStateIds,
            getAgentState: t => this._agentPersistedStateById.get(t)
          }).slice(0, fNc);
        }
        _buildPersistedActiveTarget(t) {
          const e = this._pendingAgentScopedActiveTarget?.scope === "agentApp" ? this._pendingAgentScopedActiveTarget : void 0,
            n = t.activeTabId ?? null;
          if (!n) return e ?? {
            scope: "workspace",
            tabId: null
          };
          const i = this._runtime.manager.getTab({
            groupId: Ds,
            tabId: n
          });
          if (!i) return e ?? {
            scope: "workspace",
            tabId: null
          };
          if (this._pendingAgentScopedActiveTarget = void 0, i.kind === Ot.Browser || i.kind === Ot.File || i.kind === Ot.Canvas) {
            const r = i.kind === Ot.Browser ? $le(i.props) : i.props.ownerAgentId;
            if (r) return {
              scope: "agentApp",
              agentId: r,
              kind: i.kind
            };
          }
          if (i.kind === Ot.Plan) {
            const r = i.props.ownerAgentId ?? this._runtime.getCurrentAgentId();
            if (r) return {
              scope: "agentApp",
              agentId: r,
              kind: Ot.Plan
            };
          }
          return i.kind === Ot.Pr && i.props.preview === !0 ? {
            scope: "workspace",
            tabId: null
          } : {
            scope: "workspace",
            tabId: n
          };
        }
        _buildPersistedBrowserSessions(t) {
          const e = new Map();
          for (const i of this._persistedBrowserSessions) for (const r of i.tabs) e.set(URl(i.agentId, r.browserId), r);
          const n = new Map();
          for (const i of t.tabs) {
            if (i.kind !== Ot.Browser || i.props.persistencePolicy === "afterActivation" || i.props.transient === !0 || this._runtime.isPreviewTab(i)) continue;
            const r = $le(i.props);
            let s;
            if (r !== void 0) s = r;else if (this._runtime.isWorkspaceBrowserTab(i)) s = void 0;else continue;
            const o = s === void 0 ? i.props.ownerAgentId : void 0,
              a = e.get(URl(s, i.props.browserId)) ?? (o === void 0 ? void 0 : e.get(URl(o, i.props.browserId))),
              l = this._runtime.browserViewStore.getView(i.props.browserId),
              c = l?.getTabState(),
              u = hQ_(c, a?.url);
            if (!u || u === "about:blank") continue;
            const d = c?.pageTitle?.trim() || i.label || a?.title || u,
              h = c?.favicon?.trim() || i.iconUrl || a?.faviconUrl || Ken(u),
              p = Math.max(i.lastActiveTime ?? 0, a?.lastActiveTime ?? 0),
              f = {
                browserId: i.props.browserId,
                faviconUrl: h || void 0,
                lastActiveTime: p,
                title: d,
                url: u,
                ...pQ_(l, a)
              },
              g = n.get(s);
            if (g) {
              g.tabs.push(f), g.lastActiveTime = Math.max(g.lastActiveTime, p);
              continue;
            }
            n.set(s, {
              lastActiveTime: p,
              tabs: [f]
            });
          }
          return Array.from(n.entries()).map(([i, r]) => ({
            agentId: i,
            lastActiveTime: r.lastActiveTime,
            tabs: r.tabs
          })).sort((i, r) => r.lastActiveTime - i.lastActiveTime).slice(0, fNc);
        }
        _buildAgentPersistedBrowserSession(t, e) {
          const n = this._agentPersistedStateById.get(t)?.browserSession,
            i = new Map();
          for (const o of n?.tabs ?? []) i.set(o.browserId, o);
          const r = [];
          let s = 0;
          for (const o of e.tabs) {
            if (o.kind !== Ot.Browser || $le(o.props) !== t || o.props.persistencePolicy === "afterActivation" || o.props.transient === !0 || this._runtime.isPreviewTab(o)) continue;
            const a = i.get(o.props.browserId),
              l = this._runtime.browserViewStore.getView(o.props.browserId),
              c = l?.getTabState(),
              u = hQ_(c, a?.url);
            if (!u || u === "about:blank") continue;
            const d = Math.max(o.lastActiveTime ?? 0, a?.lastActiveTime ?? 0);
            s = Math.max(s, d), r.push({
              browserId: o.props.browserId,
              faviconUrl: c?.favicon?.trim() || o.iconUrl || a?.faviconUrl || Ken(u) || void 0,
              lastActiveTime: d,
              title: c?.pageTitle?.trim() || o.label || a?.title || u,
              url: u,
              ...pQ_(l, a)
            });
          }
          if (r.length !== 0) return {
            lastActiveTime: s,
            tabs: r
          };
        }
        _buildAgentPersistedState(t, e) {
          const n = [],
            i = [],
            r = [],
            s = [],
            o = [];
          for (const l of e.tabs) switch (l.kind) {
            case Ot.Browser:
              {
                if (!this._runtime.isPersistableOwnedBrowserTabForAgent(l, t)) break;
                const {
                  iconUrl: c,
                  ...u
                } = l;
                n.push({
                  ...u,
                  groupId: Ds
                }), o.push(l.id);
                break;
              }
            case Ot.File:
              {
                if (!this._runtime.isPersistableOwnedFileTabForAgent(l, t)) break;
                i.push({
                  ...l,
                  groupId: Ds
                }), o.push(l.id);
                break;
              }
            case Ot.Plan:
              {
                if (!this._runtime.isPersistableOwnedPlanTabForAgent(l, t)) break;
                r.push({
                  ...l,
                  groupId: Ds
                }), o.push(l.id);
                break;
              }
            case Ot.Canvas:
              {
                if (!this._runtime.isPersistableOwnedCanvasTabForAgent(l, t)) break;
                s.push({
                  ...l,
                  groupId: Ds
                }), o.push(l.id);
                break;
              }
            default:
              break;
          }
          const a = this._rememberedAppTabIdsForFlush(t);
          return eQT({
            agentId: t,
            browserTabs: n,
            fileTabs: i,
            planTabs: r,
            canvasTabs: s,
            tabOrder: o,
            browserSession: this._buildAgentPersistedBrowserSession(t, e),
            rememberedAppTabIds: a
          });
        }
        _rememberedAppTabIdsForFlush(t) {
          const e = this._runtime.getAgentScopedAppTabIds(t),
            n = e?.[Ot.File],
            i = e?.[Ot.Plan],
            r = e?.[Ot.Canvas];
          if (!(n === void 0 && i === void 0 && r === void 0)) return {
            ...(n !== void 0 ? {
              [Ot.File]: n
            } : {}),
            ...(i !== void 0 ? {
              [Ot.Plan]: i
            } : {}),
            ...(r !== void 0 ? {
              [Ot.Canvas]: r
            } : {})
          };
        }
      };
    }
  });
function fQ_(t) {
  return Kog.has(t);
}
function gQ_(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function vQ_(t) {
  return yQ_.includes(t.id) && (t.id === bNc || t.props.glassSurfaceKind === "launcher_peek" || t.props.launcher === !0);
}