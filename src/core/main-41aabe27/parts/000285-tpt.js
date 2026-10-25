function tpt(e) {
  const t = e.windows.filter(s => s.isVisible && s.isGlass);
  if (t.length === 0) return e.mainProcessCloudRefreshEnabled ? {
    kind: "main"
  } : {
    kind: "none"
  };
  const r = t.find(s => s.isLastActive) ?? t[0];
  return e.reason === "engagement" || e.reason === "poll" && r.rendererHasFocus ? {
    kind: "none"
  } : {
    kind: "renderer",
    windowId: r.id
  };
}
function npt(e) {
  const t = Math.min(Math.max(e.consecutiveFailures, 0), lUe),
    n = t === 0 ? e.baseIntervalMs : Math.min(Math.floor(e.baseIntervalMs * Math.pow(cUe, t)), dUe);
  return Math.max(n, e.retryAfterMs ?? 0);
}
function rpt(e, t) {
  const n = e?.trim();
  if (!n) return hx;
  const r = Number(n);
  if (Number.isFinite(r)) return Math.max(0, r * 1e3);
  const s = Date.parse(n);
  return Number.isNaN(s) ? hx : Math.max(0, s - t);
}
function spt(e, t) {
  return e !== void 0 && e.length > 0 && t !== void 0 && t.length > 0;
}
function Ba(e) {
  return e.startsWith("glass:");
}
function ub(e, t) {
  const n = Ba(e.contribution.producerId) ? 0 : 1,
    r = Ba(t.contribution.producerId) ? 0 : 1,
    s = e.ownerWindowId === void 0 ? 1 : 0,
    i = t.ownerWindowId === void 0 ? 1 : 0;
  return n - r || s - i || t.contribution.revision - e.contribution.revision || e.contribution.producerId.localeCompare(t.contribution.producerId) || (e.ownerWindowId ?? Number.MAX_SAFE_INTEGER) - (t.ownerWindowId ?? Number.MAX_SAFE_INTEGER);
}
function mx(e) {
  return [...e].sort(ub)[0];
}
function ipt(e) {
  const t = {
      "needs-attention": 3,
      unread: 2,
      running: 1,
      seen: 0
    },
    n = {
      local: 3,
      "claude-code": 2,
      cloud: 1
    },
    r = (m, f) => m.item.agentUpdatedAt - f.item.agentUpdatedAt || t[m.item.statusIcon] - t[f.item.statusIcon] || n[m.item.source] - n[f.item.source] || (m.record.ownerWindowId === void 0 ? 0 : 1) - (f.record.ownerWindowId === void 0 ? 0 : 1) || (Ba(m.record.contribution.producerId) ? 1 : 0) - (Ba(f.record.contribution.producerId) ? 1 : 0) || m.record.contribution.revision - f.record.contribution.revision || -ub(m.record, f.record) || f.item.name.localeCompare(m.item.name) || f.sectionLabel.localeCompare(m.sectionLabel) || f.sectionId.localeCompare(m.sectionId),
    s = (m, f) => ub(m.record, f.record) || m.sectionIndex - f.sectionIndex || m.sectionId.localeCompare(f.sectionId),
    i = new Map();
  for (const m of e) m.contribution.sections.forEach((f, v) => {
    f.items.forEach((T, S) => {
      const k = {
          item: T,
          sectionId: f.id,
          sectionLabel: f.label,
          sectionIndex: v,
          itemIndex: S,
          record: m
        },
        y = i.get(T.composerId);
      (!y || r(k, y) > 0) && i.set(T.composerId, k);
    });
  });
  const a = new Map(),
    o = new Map(),
    l = new Map(),
    d = new Map();
  for (const m of i.values()) {
    const f = a.get(m.sectionId);
    f ? (f.items.push(m), s(m, f.order) < 0 && (f.order = m, f.label = m.sectionLabel)) : a.set(m.sectionId, {
      label: m.sectionLabel,
      items: [m],
      order: m
    }), l.set(m.item.composerId, {
      id: m.record.contribution.profileId,
      name: m.record.contribution.profileName
    }), d.set(m.item.composerId, Ba(m.record.contribution.producerId));
  }
  const u = new Map();
  for (const m of i.values()) m.record.ownerWindowId !== void 0 && (o.set(m.item.composerId, m.record.ownerWindowId), u.set(m.item.composerId, Ba(m.record.contribution.producerId)));
  for (const m of e) {
    if (m.ownerWindowId === void 0) continue;
    const f = Ba(m.contribution.producerId);
    for (const v of m.contribution.sections) for (const T of v.items) i.has(T.composerId) && (o.has(T.composerId) || (o.set(T.composerId, m.ownerWindowId), u.set(T.composerId, f)));
  }
  for (const m of e) if (m.ownerWindowId !== void 0 && Ba(m.contribution.producerId)) for (const f of m.contribution.sections) for (const v of f.items) !i.has(v.composerId) || u.get(v.composerId) || i.get(v.composerId)?.record.ownerWindowId !== void 0 || (o.set(v.composerId, m.ownerWindowId), u.set(v.composerId, !0));
  return {
    sections: [...a.entries()].sort(([, m], [, f]) => s(m.order, f.order)).map(([m, f]) => ({
      id: m,
      label: f.label,
      items: f.items.sort((v, T) => ub(v.record, T.record) || v.sectionIndex - T.sectionIndex || v.itemIndex - T.itemIndex || T.item.agentUpdatedAt - v.item.agentUpdatedAt || v.item.composerId.localeCompare(T.item.composerId)).map(v => v.item)
    })),
    ownerWindowByComposerId: o,
    profileByComposerId: l,
    preferGlassByComposerId: d
  };
}
function apt(e, t) {
  return e.map(n => ({
    ...n,
    items: n.items.map(r => {
      const s = t.get(r.composerId);
      return !s || s.hasNotification === r.hasNotification ? r : {
        ...r,
        hasNotification: s.hasNotification,
        statusIcon: r.statusIcon === "seen" || r.statusIcon === "unread" ? s.hasNotification ? "unread" : "seen" : r.statusIcon
      };
    })
  }));
}
function opt(e, t, n) {
  const r = [...new Set(e.flatMap(a => a.items.map(o => o.composerId)))],
    s = r.filter(a => n.get(a)?.hasNotification === !0),
    i = new Set(s.slice(0, t));
  for (const a of r) {
    if (i.size >= t) break;
    i.add(a);
  }
  return {
    sections: e.flatMap(a => {
      const o = a.items.filter(l => i.has(l.composerId));
      return o.length > 0 ? [{
        ...a,
        items: o
      }] : [];
    }),
    overflowUnreadComposerIds: s.slice(t)
  };
}
function cpt(e) {
  const t = new Map(),
    n = new Map();
  for (const r of [...e].reverse()) {
    const s = r.ownerWindowId !== void 0;
    for (const i of r.contribution.notificationStates) {
      const a = t.get(i.composerId),
        o = n.get(i.composerId) === !0;
      if (!a) {
        t.set(i.composerId, i), n.set(i.composerId, s);
        continue;
      }
      if (s !== o) {
        (i.notificationRevision > a.notificationRevision || i.notificationRevision === a.notificationRevision && (i.agentUpdatedAt > a.agentUpdatedAt || i.agentUpdatedAt === a.agentUpdatedAt && Number(i.hasNotification) > Number(a.hasNotification) || i.agentUpdatedAt === a.agentUpdatedAt && i.hasNotification === a.hasNotification && s)) && (t.set(i.composerId, i), n.set(i.composerId, s));
        continue;
      }
      (i.notificationRevision > a.notificationRevision || i.notificationRevision === a.notificationRevision && (i.agentUpdatedAt > a.agentUpdatedAt || i.agentUpdatedAt === a.agentUpdatedAt && !i.hasNotification)) && t.set(i.composerId, i);
    }
  }
  return t;
}
function mb(e) {
  const t = new Map(),
    n = {
      allowedSources: new Set(),
      hiddenSources: new Set(),
      allowUnprojectedDiscovery: !1
    };
  t.set(void 0, n);
  const r = e.filter(i => i.ownerWindowId !== void 0),
    s = r.length > 0 ? r : [];
  for (const {
    contribution: i
  } of s) for (const a of i.cloudDiscoveryScopes) {
    let o = t.get(a.teamId);
    o || (o = {
      allowedSources: new Set(),
      hiddenSources: new Set(),
      allowUnprojectedDiscovery: !1
    }, t.set(a.teamId, o));
    for (const l of a.allowedCloudSourceCategories) o.allowedSources.add(l), n.allowedSources.add(l);
    for (const l of a.includeHiddenSources) o.hiddenSources.add(l), n.hiddenSources.add(l);
    o.allowUnprojectedDiscovery ||= a.allowUnprojectedDiscovery, n.allowUnprojectedDiscovery ||= a.allowUnprojectedDiscovery;
  }
  return [...t].filter(([, i]) => i.allowedSources.size > 0 || i.allowUnprojectedDiscovery).map(([i, a]) => ({
    teamId: i,
    allowedCloudSourceCategories: [...a.allowedSources].sort(),
    includeHiddenSources: [...a.hiddenSources].sort((o, l) => o - l),
    allowUnprojectedDiscovery: a.allowUnprojectedDiscovery
  }));
}
function rUe(e, t) {
  const n = e.name.trim(),
    r = e.status === "running",
    s = t !== void 0 && t.statusIcon !== "running" && t.statusIcon !== "unread" && !t.hasNotification && e.updatedAtMs <= t.agentUpdatedAt,
    i = !r && e.isUnread && !s && e.source !== _e.AUTOMATIONS,
    a = r ? "running" : e.status === "error" ? "needs-attention" : i ? "unread" : "seen";
  return {
    composerId: e.composerId,
    name: n.length > 0 ? n : e.composerId,
    source: "cloud",
    repositoryUrls: e.repositoryUrls,
    agentUpdatedAt: e.updatedAtMs,
    statusIcon: a,
    toolTip: r ? "Running" : e.status === "error" ? "Needs attention" : void 0,
    hasNotification: i
  };
}
function sUe(e, t, n) {
  const r = t?.hasNotification === e.hasNotification ? t.notificationRevision : t ? Math.max(n, e.agentUpdatedAt, t.notificationRevision + 1) : e.agentUpdatedAt;
  return {
    composerId: e.composerId,
    hasNotification: e.hasNotification,
    agentUpdatedAt: e.agentUpdatedAt,
    notificationRevision: r
  };
}
function iUe(e) {
  return e.trim().toLowerCase().replace(/^git@([^:]+):/, "https://$1/").replace(/^ssh:\/\/git@/, "https://").replace(/\.git$/, "").replace(/\/$/, "");
}
function lpt(e) {
  const t = new Map(e.composers.map(i => {
      const a = e.readAtByComposerId.get(i.composerId);
      return [i.composerId, a !== void 0 && i.isUnread && i.updatedAtMs > 0 && i.updatedAtMs <= a ? {
        ...i,
        isUnread: !1
      } : i];
    })),
    n = new Set(),
    r = e.sections.flatMap(i => {
      const a = i.items.flatMap(o => {
        if (o.source !== "cloud") return n.add(o.composerId), [o];
        if (e.missingComposerIds.has(o.composerId)) return e.notificationByComposerId.delete(o.composerId), [];
        const l = t.get(o.composerId);
        if (!l) return n.add(o.composerId), [o];
        if (l.isArchived) return e.notificationByComposerId.delete(o.composerId), [];
        if (l.name.trim().length === 0) return n.add(o.composerId), [o];
        const d = l.updatedAtMs >= o.agentUpdatedAt ? rUe(l, o) : o;
        return n.add(d.composerId), d !== o && e.notificationByComposerId.set(d.composerId, sUe(d, e.notificationByComposerId.get(d.composerId), e.nowMs)), [d];
      });
      return a.length > 0 ? [{
        ...i,
        items: a
      }] : [];
    }),
    s = e.allowUnprojectedAdditions ? [...t.values()].filter(i => !i.isArchived && i.name.trim().length > 0 && i.isEligibleForDiscovery && e.admittedComposerIds.has(i.composerId) && !n.has(i.composerId) && !e.missingComposerIds.has(i.composerId)).sort((i, a) => a.updatedAtMs - i.updatedAtMs).map(i => rUe(i)) : [];
  if (s.length > 0) {
    const i = new Map();
    for (const l of r) for (const d of l.items) if (d.source === "cloud") for (const u of d.repositoryUrls ?? []) {
      const m = iUe(u);
      m.length > 0 && !i.has(m) && i.set(m, l.id);
    }
    const a = new Map(),
      o = [];
    for (const l of s) {
      e.notificationByComposerId.set(l.composerId, sUe(l, e.notificationByComposerId.get(l.composerId), e.nowMs));
      const d = l.repositoryUrls?.map(iUe).map(u => i.get(u)).find(u => u !== void 0);
      if (d === void 0) o.push(l);else {
        const u = a.get(d) ?? [];
        u.push(l), a.set(d, u);
      }
    }
    for (let l = 0; l < r.length; l++) {
      const d = r[l],
        u = a.get(d.id);
      u && (r[l] = {
        ...d,
        items: [...u, ...d.items]
      });
    }
    o.length > 0 && r.push({
      id: "cloud:discovered",
      label: "Cloud agents",
      items: o
    });
  }
  return r;
}
function dpt(e) {
  const t = e.cloudComposers ?? [],
    n = mx(e.records),
    r = e.admittedCloudComposerIds ?? new Set(t.filter(f => f.isEligibleForDiscovery && f.status === "running").map(f => f.composerId)),
    s = ipt(e.records),
    i = cpt(e.records),
    a = !e.records.some(f => f.ownerWindowId !== void 0 && f.contribution.allowUnprojectedAdditions === !1),
    o = lpt({
      sections: s.sections,
      notificationByComposerId: i,
      composers: t,
      missingComposerIds: e.missingCloudComposerIds ?? new Set(),
      admittedComposerIds: r,
      readAtByComposerId: e.cloudReadAtByComposerId ?? new Map(),
      nowMs: e.nowMs ?? Date.now(),
      allowUnprojectedAdditions: a
    }),
    l = apt(o, i),
    d = n?.contribution.refresh ?? pUe,
    {
      sections: u,
      overflowUnreadComposerIds: m
    } = opt(l, d.menuCap, i);
  return {
    view: {
      newComposerActionLabel: n?.contribution.newComposerActionLabel ?? "New Agent",
      sections: u,
      overflowUnreadComposerIds: m,
      notificationStates: [...i.values()],
      hasRunningAgents: l.some(f => f.items.some(v => v.statusIcon === "running")),
      refresh: d
    },
    ownerWindowByComposerId: s.ownerWindowByComposerId,
    profileByComposerId: s.profileByComposerId,
    preferGlassByComposerId: s.preferGlassByComposerId
  };
}
function px(e) {
  if (!e) return 0;
  const t = new Set(e.notificationStates.filter(n => n.hasNotification).map(n => n.composerId));
  return e.overflowUnreadComposerIds.filter(n => t.has(n)).length;
}
function aUe(e) {
  return v1e(e).length + px(e);
}
function oUe(e) {
  return `${e} more unread`;
}
var cUe,
  lUe,
  dUe,
  hx,
  uUe,
  mUe,
  pUe,
  pb = g({
    "trayMenuState.js"() {
      "use strict";

      p(), dm(), T1e(), cUe = 2, lUe = 5, dUe = 3e5, hx = 6e4, uUe = class {
        constructor() {
          this.state = {
            kind: "pending"
          };
        }
        updateIdentity(e) {
          const t = e === null ? {
              kind: "rejecting"
            } : {
              kind: "accepting",
              identity: e
            },
            n = this.state.kind !== t.kind || this.state.kind === "accepting" && t.kind === "accepting" && this.state.identity !== t.identity;
          return this.state = t, n;
        }
        accepts(e) {
          return this.state.kind === "accepting" && this.state.identity === e;
        }
        isPending() {
          return this.state.kind === "pending";
        }
      }, mUe = class {
        constructor() {
          this.liveByWindow = new Map(), this.retainedByProducer = new Map();
        }
        update(e, t) {
          const n = this.liveByWindow.get(e);
          if (n && t.revision < n.revision) return;
          n && n.producerId !== t.producerId && ![...this.liveByWindow.entries()].some(([s, i]) => s !== e && i.producerId === n.producerId) && this.retain(n);
          const r = this.retainedByProducer.get(t.producerId);
          (!r || t.revision >= r.revision) && this.retainedByProducer.delete(t.producerId), this.liveByWindow.delete(e), this.liveByWindow.set(e, t);
        }
        removeWindow(e) {
          const t = this.liveByWindow.get(e);
          return !t || !this.liveByWindow.delete(e) ? !1 : (this.retain(t), !0);
        }
        retain(e) {
          const t = this.retainedByProducer.get(e.producerId);
          (!t || e.revision >= t.revision) && this.retainedByProducer.set(e.producerId, e);
        }
        clearNotifications() {
          let e = !1;
          const t = n => {
            for (const [r, s] of n) {
              const i = s.notificationStates.some(o => o.hasNotification),
                a = s.sections.some(o => o.items.some(l => l.hasNotification || l.statusIcon === "unread"));
              !i && !a || (n.set(r, {
                ...s,
                revision: s.revision + 1,
                sections: s.sections.map(o => ({
                  ...o,
                  items: o.items.map(l => l.hasNotification || l.statusIcon === "unread" ? {
                    ...l,
                    hasNotification: !1,
                    statusIcon: l.statusIcon === "unread" ? "seen" : l.statusIcon
                  } : l)
                })),
                notificationStates: s.notificationStates.map(o => o.hasNotification ? {
                  ...o,
                  hasNotification: !1
                } : o)
              }), e = !0);
            }
          };
          return t(this.liveByWindow), t(this.retainedByProducer), e;
        }
        reconcileWindows(e) {
          let t = !1;
          for (const n of [...this.liveByWindow.keys()]) e.has(n) || (t = this.removeWindow(n) || t);
          return t;
        }
        hasWindow(e) {
          return this.liveByWindow.has(e);
        }
        records() {
          const e = new Set([...this.liveByWindow.values()].map(t => t.producerId));
          return [...[...this.retainedByProducer.values()].filter(t => !e.has(t.producerId)).map(t => ({
            contribution: t
          })), ...[...this.liveByWindow.entries()].map(([t, n]) => ({
            contribution: n,
            ownerWindowId: t
          }))];
        }
        clear() {
          this.liveByWindow.clear(), this.retainedByProducer.clear();
        }
      }, pUe = {
        activeIntervalMs: 15e3,
        idleIntervalMs: 6e4,
        emptyIntervalMs: 3e5,
        engagementThrottleMs: 5e3,
        menuCap: 25,
        enablePoll: !0,
        enableEngagement: !0,
        enablePower: !0
      };
    }
  });
import { app as hUe } from "electron";
function gUe(e) {
  return e.scheme === $.file ? ms(e) : void 0;
}
async function upt(e, t) {
  const n = [];
  for (const s of e.workspaces) {
    if (n.length === fUe) break;
    const i = gUe(yS(s) ? s.workspace.configPath : s.folderUri);
    i !== void 0 && (await ae.exists(i)) && n.push(i);
  }
  const r = [];
  for (const s of e.files) {
    if (n.length + r.length === _Ue) break;
    const i = gUe(s.fileUri);
    i === void 0 || GO.includes(Oi(s.fileUri)) || n.includes(i) || (await ae.exists(i)) && r.push(i);
  }
  t() && (r.reverse().forEach(s => hUe.addRecentDocument(s)), n.reverse().forEach(s => hUe.addRecentDocument(s)));
}
var fUe,
  _Ue,
  mpt = g({
    "dockRecentDocuments.js"() {
      "use strict";

      p(), $e(), Ft(), fn(), ES(), Wu(), fUe = 7, _Ue = 10;
    }
  });
import { app as Cl, Menu as ppt } from "electron";
var vUe,
  TUe,
  kUe,
  hpt = g({
    "dockMenuMain.js"() {
      "use strict";

      p(), le(), Ta(), j(), ss(), Le(), pb(), mpt(), vUe = 100, TUe = 800, kUe = class extends Y {
        constructor(e, t, n) {
          super(), this.windowsMainService = e, this.workspacesHistoryMainService = t, this.openAgent = n, this.unreadAgents = [], this.overflowUnreadCount = 0, this.renderedOverflowUnreadCount = 0, this.rebuildScheduler = this._register(new Br(() => this.rebuild(), vUe)), this.recentDocumentsUpdater = this._register(new va(TUe));
          const r = () => this.rebuildScheduler.schedule();
          Cl.on("browser-window-focus", r), Cl.on("browser-window-blur", r), this._register(ge(() => {
            Cl.off("browser-window-focus", r), Cl.off("browser-window-blur", r);
          })), this._register(this.windowsMainService.onDidChangeWindowsCount(() => this.rebuildScheduler.schedule())), this._register(this.workspacesHistoryMainService.onDidChangeRecentlyOpened(() => this.updateRecentDocuments())), this.rebuildScheduler.schedule();
        }
        setUnreadAgents(e, t) {
          this.unreadAgents = e, this.overflowUnreadCount = t, this.rebuildScheduler.schedule();
        }
        rebuild() {
          if (!Cl.dock) return;
          const e = this.windowsMainService.isLastActiveWindowGlass(),
            t = e ? this.unreadAgents : [],
            n = t.length > 0 ? this.overflowUnreadCount : 0,
            r = e !== this.glassLast;
          !r && $s(t, this.renderedRows) && n === this.renderedOverflowUnreadCount || (this.glassLast = e, this.renderedRows = t, this.renderedOverflowUnreadCount = n, Cl.dock.setMenu(this.createMenu(t, n)), r && this.updateRecentDocuments());
        }
        createMenu(e, t) {
          const n = [{
            label: J3(E(2589, null), !0),
            click: () => this.windowsMainService.openEmptyWindow({
              context: 1
            })
          }];
          return e.length > 0 && (n.push({
            type: "separator"
          }), n.push({
            label: "Unread",
            enabled: !1
          }), e.forEach((r, s) => {
            n.push({
              label: r.name || `Agent ${s + 1}`,
              click: () => this.openAgent(r)
            });
          }), t > 0 && n.push({
            label: oUe(t),
            enabled: !1
          })), ppt.buildFromTemplate(n);
        }
        updateRecentDocuments() {
          this.recentDocumentsUpdater.trigger(() => this.syncRecentDocuments());
        }
        async syncRecentDocuments() {
          const e = () => this.glassLast === !1;
          if (Cl.clearRecentDocuments(), !e()) return;
          const t = await this.workspacesHistoryMainService.getRecentlyOpened();
          await upt(t, e);
        }
      };
    }
  });
import { app as gpt, nativeImage as gx, nativeTheme as fpt } from "electron";
import { existsSync as SUe, readFileSync as _pt } from "fs";
function vpt(e) {
  wUe = e, um = void 0;
}
function yUe() {
  return fpt.shouldUseDarkColors ? "dark" : "light";
}
function Tpt() {
  return wUe ?? L(gpt.getAppPath(), "resources");
}
function hb(e) {
  const t = L(Tpt(), "tray-status"),
    n = L(t, e.replace(/\.png$/, "@2x.png"));
  if (SUe(n)) return gx.createFromBuffer(_pt(n), {
    width: 32,
    height: 32,
    scaleFactor: 2
  });
  const r = L(t, e);
  return SUe(r) ? gx.createFromPath(r) : gx.createEmpty();
}
function kpt() {
  return hb("spacer.png");
}
function Spt() {
  const e = yUe();
  return {
    key: e,
    icons: {
      "needs-attention": hb(`${e}-attention.png`),
      unread: hb(`${e}-unread.png`),
      running: hb(`${e}-running.png`),
      seen: kpt()
    }
  };
}
function ypt() {
  const e = yUe();
  return (!um || um.key !== e) && (um = Spt()), um;
}
function wpt(e) {
  return ypt().icons[e];
}
function Ept() {
  um = void 0;
}
var um,
  wUe,
  bpt = g({
    "trayStatusIcons.js"() {
      "use strict";

      p(), be();
    }
  });
function EUe(e) {
  switch (e) {
    case _e.EDITOR:
    case _e.GLASS:
    case _e.CLOUD_META_AGENT:
    case _e.MAIN_BOT:
    case _e.AS_SUBAGENT_FROM_LOCAL:
      return "desktop";
    case _e.SAND_CODING_SUBAGENT:
    case _e.GROK_BOT:
      return "sand";
    case _e.AS_SUBAGENT_FROM_CLOUD:
    case _e.AS_SIDE_CHAT_FROM_CLOUD:
      return "internal";
    case _e.ENVIRONMENT_SETUP_WEB:
    case _e.ENVIRONMENT_SETUP_GLASS:
    case _e.ENVIRONMENT_SETUP_ONBOARDING_AUTO:
      return "setup";
    case _e.GRIND_WEB:
    case _e.WEBSITE:
    case _e.CLOUD_ONBOARDING_WEB:
    case _e.CHANGE_MONITOR_ONBOARDING_WEB:
    case _e.UNSPECIFIED:
    case void 0:
    case _e.GRAPHITE_CHAT_WEB:
    case _e.GRAPHITE_FULL_SELF_DRIVING:
    case _e.FULL_SELF_DRIVING:
    case _e.TEAMS:
    case _e.JIRA:
      return "web";
    case _e.IOS_APP:
      return "mobile";
    case _e.AUTOMATIONS:
      return "automations";
    case _e.API:
      return "api";
    case _e.SDK:
      return "sdk";
    case _e.CLI:
      return "cli";
    case _e.SLACK:
      return "slack";
    case _e.LINEAR:
      return "linear";
    case _e.GITHUB:
    case _e.GITLAB:
    case _e.BITBUCKET:
    case _e.ORIGIN:
      return "scm";
    case _e.BUGBOT_AUTOFIX:
    case _e.GITHUB_CI_AUTOFIX:
      return "bugbot_autofix";
    case _e.QABOT_FRONTEND:
      return "qabot_frontend";
    case _e.LOCAL:
      return "local";
    default:
      {
        const t = e;
        return "web";
      }
  }
}