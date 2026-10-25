var wRn,
  CRn,
  Dpl,
  Npl,
  pCf,
  Pcs,
  rAi,
  Mcs,
  sAi = L({
    "cloudWorkspaceFileSearch.js"() {
      "use strict";

      E(), ho(), gE(), Kg(), bi(), qt(), vJ(), Ve(), Da(), Un(), kt(), jc(), Rs(), wRn = 2048, CRn = new WeakSet(), Dpl = class Rdy {
        constructor(e, n, i) {
          this._relativePaths = e, this._folders = i, this._items = n ?? rCf([], e, 0, e.length);
        }
        static async createAsync(e, n) {
          const i = [],
            r = new Set(),
            s = n?.yieldBudget ?? new _be(),
            o = e.length;
          for (let a = 0; a < o; a += wRn) {
            const l = Math.min(a + wRn, o),
              c = i.length;
            sCf(r, rCf(i, e, a, l), c), l < o && (await s.yieldIfExhausted());
          }
          return new Rdy(e, i, r);
        }
        get size() {
          return this._items.length;
        }
        hasSamePaths(e) {
          return dm(this._relativePaths, e);
        }
        listedFilePath(e) {
          this._files ??= new Set(this._items.map(i => i.relativePath));
          const n = iCf(e);
          return n !== void 0 && this._files.has(n) ? n : void 0;
        }
        hasFolder(e) {
          return this._folders ??= sCf(new Set(), this._items, 0), this._folders.has($Yk(e));
        }
        getInitialItems(e, n) {
          if (e <= 0 || CRn.has(this)) return [];
          const i = [];
          for (const r of this._items) if (!(n?.isAllowed && !n.isAllowed(r.relativePath)) && (i.push(Mpl(r)), i.length === e)) break;
          return i;
        }
        search(e, n, i) {
          if (n <= 0 || CRn.has(this)) return [];
          if (!e.normalized) return e.originalLowercase.trim().length > 0 ? [] : this.getInitialItems(n, i);
          const r = oCf(e);
          if (r.length === 0) return [];
          const s = this._lastScan && aCf(r, this._lastScan.terms) ? this._lastScan.unfilteredMatchPositions : void 0,
            o = [],
            a = [];
          return this._scan(r, s, 0, s?.length ?? this._items.length, o, a, n, i?.isAllowed), this._lastScan = {
            terms: r,
            unfilteredMatchPositions: o
          }, a.map(l => Mpl(l.item));
        }
        async searchAsync(e, n, i, r) {
          if (n <= 0 || r.isCancellationRequested || CRn.has(this)) return [];
          if (!e.normalized) return e.originalLowercase.trim().length > 0 ? [] : this.getInitialItems(n, i);
          const s = oCf(e);
          if (s.length === 0) return [];
          const o = this._lastScan && aCf(s, this._lastScan.terms) ? this._lastScan.unfilteredMatchPositions : void 0,
            a = [],
            l = [],
            c = i?.yieldBudget ?? new _be(),
            u = o?.length ?? this._items.length;
          for (let d = 0; d < u; d += wRn) if (this._scan(s, o, d, Math.min(d + wRn, u), a, l, n, i?.isAllowed), d + wRn < u && (await c.yieldIfExhausted()) && r.isCancellationRequested) return [];
          return r.isCancellationRequested || CRn.has(this) ? [] : (this._lastScan = {
            terms: s,
            unfilteredMatchPositions: a
          }, l.map(d => Mpl(d.item)));
        }
        _scan(e, n, i, r, s, o, a, l) {
          const c = this._items;
          for (let u = i; u < r; u++) {
            const d = n === void 0 ? u : n[u],
              h = c[d],
              p = HYk(h, e);
            if (p === void 0) continue;
            s.push(d);
            const f = {
              item: h,
              score: p
            };
            cCf(o, f, a) && (l && !l(h.relativePath) || GYk(o, f, a));
          }
        }
      }, Npl = 3e4, pCf = 4e5, Pcs = {
        index: void 0,
        fresh: !1,
        failed: !1
      }, rAi = gl("cloudWorkspaceFileSearchCache"), Mcs = class extends at {
        constructor(t, e) {
          super(), this._cursorAuthenticationService = t, this._aiService = e, this._maxPaths = pCf, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._entries = new Map(), this._lists = new WeakMap(), this._scope = this._currentScope();
          const n = () => this._syncScope();
          t.addLoginChangedListener(n), this._register(On(() => t.removeLoginChangedListener(n))), this._register(t.onDidChangeActiveTeamId(n));
        }
        getServed(t) {
          const e = this._currentScope() === this._scope ? this._entries.get(t) : void 0;
          if (e === void 0) return Pcs;
          let n = this._lists.get(e);
          return n === void 0 && (n = dCf(e), this._lists.set(e, n)), n;
        }
        load(t) {
          this._syncScope();
          const e = this._scope;
          return this._load(t, "query").then(n => {
            if (this._syncScope(), this._scope !== e) throw new Mc();
            return n;
          });
        }
        prewarm(t) {
          this._syncScope(), this._load(t, "prewarm").catch(() => {});
        }
        markStale(t) {
          this._syncScope();
          const e = this._entries.get(t);
          if (e !== void 0) {
            switch (e.kind) {
              case "failed":
                this._set(t, void 0);
                break;
              case "loading":
              case "refreshing":
                e.markedStaleInFlight = !0;
                break;
              case "ready":
              case "stale":
                this._set(t, {
                  kind: "stale",
                  agentId: t,
                  index: e.index
                });
                break;
              default:
                QL(e);
            }
            this._onDidChange.fire({
              kind: "stale",
              agentId: t
            });
          }
        }
        releaseAgent(t) {
          this._entries.delete(t) && this._onDidChange.fire({
            kind: "released",
            agentId: t
          });
        }
        _currentScope() {
          return JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId() ?? null, this._cursorAuthenticationService.getTeamId() ?? null]);
        }
        _syncScope() {
          const t = this._currentScope();
          if (t !== this._scope) {
            this._scope = t;
            for (const e of this._entries.values()) "index" in e && CRn.add(e.index);
            this._entries.clear(), this._onDidChange.fire({
              kind: "cleared"
            });
          }
        }
        async _listPaths(t) {
          return (await this._aiService.backgroundComposerSyncClient.listWorkspaceFiles({
            bcId: t
          })).relativePaths;
        }
        _set(t, e) {
          if (e === void 0) {
            this._entries.delete(t);
            return;
          }
          const n = this._entries.get(t),
            i = n && this._lists.get(n);
          i && hCf(i, dCf(e)) && this._lists.set(e, i), this._entries.set(t, e);
          let r = 0;
          for (const a of this._entries.values()) r += "index" in a ? a.index.size : 0;
          const s = [...this._entries.keys()].at(-1),
            o = [];
          for (const [a, l] of [...this._entries]) {
            if (r <= this._maxPaths) break;
            "index" in l && a !== s && a !== t && (this._entries.delete(a), r -= l.index.size, o.push(a));
          }
          for (const a of o) this._onDidChange.fire({
            kind: "dropped",
            agentId: a
          });
        }
        _load(t, e) {
          const n = this._entries.get(t);
          if (n === void 0) return this._startLoad(t, e);
          switch (this._entries.delete(t), this._entries.set(t, n), n.kind) {
            case "failed":
              return uCf(n, e) ? n.promise : this._startLoad(t, e);
            case "loading":
            case "refreshing":
              return n.markedStaleInFlight ? this._loadAfter(t, n, e) : (e === "query" && (n.requestedBy = "query"), n.promise);
            case "ready":
              return Promise.resolve(n.index);
            case "stale":
              return uCf(n, e) ? Promise.resolve(n.index) : this._startRefresh(t, n.index, e);
            default:
              return QL(n);
          }
        }
        _loadAfter(t, e, n) {
          return e.promise.then(i => this._entries.has(t) ? this._load(t, n) : i);
        }
        _startLoad(t, e) {
          const n = this._listPaths(t).then(r => Dpl.createAsync(r)).then(r => (this._settle(i, r), r)).catch(r => {
              throw this._entries.get(t) === i && (this._set(t, i.markedStaleInFlight ? void 0 : {
                kind: "failed",
                agentId: t,
                promise: n,
                retryAfter: Date.now() + Npl,
                requestedBy: i.requestedBy
              }), this._onDidChange.fire({
                kind: "failed",
                agentId: t
              })), r;
            }),
            i = {
              kind: "loading",
              agentId: t,
              promise: n,
              markedStaleInFlight: !1,
              requestedBy: e
            };
          return this._setInFlight(t, i), n;
        }
        _startRefresh(t, e, n) {
          const i = this._listPaths(t).then(s => e.hasSamePaths(s) ? e : Dpl.createAsync(s)).then(s => (this._settle(r, s), s), () => (this._entries.get(t) === r && (this._set(t, r.markedStaleInFlight ? {
              kind: "stale",
              agentId: t,
              index: e
            } : {
              kind: "stale",
              agentId: t,
              index: e,
              retryAfter: Date.now() + Npl,
              requestedBy: r.requestedBy
            }), this._onDidChange.fire({
              kind: "failed",
              agentId: t
            })), e)),
            r = {
              kind: "refreshing",
              agentId: t,
              index: e,
              promise: i,
              markedStaleInFlight: !1,
              requestedBy: n
            };
          return this._setInFlight(t, r), i;
        }
        _setInFlight(t, e) {
          const n = this.getServed(t);
          this._set(t, e), this.getServed(t) !== n && this._onDidChange.fire({
            kind: "retrying",
            agentId: t
          });
        }
        _settle(t, e) {
          if (this._entries.get(t.agentId) !== t) return;
          const n = this.getServed(t.agentId);
          this._set(t.agentId, t.markedStaleInFlight ? {
            kind: "stale",
            agentId: t.agentId,
            index: e
          } : {
            kind: "ready",
            agentId: t.agentId,
            index: e
          }), t.kind === "loading" || t.index !== e ? this._onDidChange.fire({
            kind: "landed",
            agentId: t.agentId
          }) : this.getServed(t.agentId) !== n && this._onDidChange.fire({
            kind: "confirmed",
            agentId: t.agentId
          });
        }
      }, Mcs = Ae([F(0, ts), F(1, Ql)], Mcs), Cn(rAi, Mcs, 1, 1);
    }
  }),
  vKt,
  NM,
  zCe,
  qx = L({
    "workspaceTrust.js"() {
      "use strict";

      E(), kt(), vKt = Qn("workspaceTrustEnablementService"), NM = Qn("workspaceTrustManagementService"), zCe = Qn("workspaceTrustRequestService");
    }
  });
function Dcs(t) {
  return Tjr(t) ?? {
    icon: "lightning",
    colorId: "default"
  };
}
function zYk(t) {
  return "badgeAppearance" in t && t.badgeAppearance !== void 0 ? Dcs(t.badgeAppearance) : Dcs({
    icon: "icon" in t ? t.icon : void 0,
    colorId: "color" in t ? t.color : void 0
  });
}
function VYk(t, e, n = {
  source: Yde.REPO_SKILL,
  sourcePath: t.fullPath
}) {
  const i = wEt(t.body ?? ""),
    r = wEt(t.frontmatter ?? ""),
    s = Object.keys(i.frontmatter).length > 0 ? i.frontmatter : r.frontmatter,
    o = uEk({
      frontmatter: s,
      body: i.body
    });
  if (o === void 0) return;
  const a = n.sourcePath ?? (t.fullPath || t.filename);
  return {
    id: IZa(a),
    label: e,
    fullPath: t.fullPath,
    badgeAppearance: Dcs(o.badgeAppearance),
    body: o.body,
    description: t.description,
    source: n.source,
    sourcePath: n.sourcePath,
    sourceHash: n.sourceHash,
    managedSkillId: n.managedSkillId,
    pluginId: n.pluginId,
    pluginSnapshotToken: n.pluginSnapshotToken
  };
}
function KYk(t) {
  return {
    id: t.id,
    label: t.label,
    fullPath: t.sourcePath ?? t.id,
    badgeAppearance: Dcs({
      icon: t.icon,
      colorId: t.color
    }),
    body: "",
    description: t.description,
    source: t.source,
    sourcePath: t.sourcePath,
    sourceHash: t.sourceHash,
    managedSkillId: t.managedSkillId,
    pluginId: t.pluginId
  };
}
function YYk(t, e) {
  return {
    cacheState: "cached-display",
    ...DZa(t),
    skillFilename: e,
    fullPath: t.fullPath,
    badgeAppearance: t.badgeAppearance,
    description: t.description
  };
}
function XYk(t) {
  return new NTr(DZa(t));
}
function QYk(t) {
  return {
    id: t.id,
    label: t.label,
    badgeAppearance: zYk(t),
    description: t.description,
    source: "custom"
  };
}
function ZYk(t, e) {
  return VYk(e, t.label, {
    source: t.source,
    sourcePath: t.sourcePath,
    sourceHash: t.sourceHash,
    managedSkillId: t.managedSkillId,
    pluginId: t.pluginId,
    pluginSnapshotToken: t.pluginSnapshotToken
  });
}
function JYk(t) {
  return uYm(t, {
    createSessionId: xi
  });
}
function eXk(t) {
  return hEk(t, {
    createSessionId: xi
  });
}
function mCf(t) {
  return hYm(t, {
    createSessionId: xi
  });
}
function fCf(t) {
  return pEk(t, {
    createSessionId: xi
  });
}
function tXk(t) {
  const e = t.current;
  if (e == null || !Nqe(e.mode, t.snapshot.mode)) return {
    submitted: fCf(t.snapshot),
    nextActiveCustomMode: void 0
  };
  const n = fCf(e);
  return {
    submitted: n,
    nextActiveCustomMode: n
  };
}
function gCf(t, e) {
  return Nqe(t, e);
}
function nXk(t, e) {
  return Nqe(t, e);
}
function iXk(t) {
  switch (t.source) {
    case Yde.MANAGED_SKILL:
      return "managed";
    case Yde.PLUGIN_SKILL:
      return "plugin";
    case Yde.REPO_SKILL:
      return "workspace";
    case Yde.AGENT_SKILL:
      return lYm(t.sourcePath ?? t.fullPath);
    case Yde.UNSPECIFIED:
      return "unknown";
  }
  return "unknown";
}
function rXk(t) {
  switch (t.slashSubject?.scope) {
    case "managed":
      return "managed";
    case "plugin":
      return "plugin";
    case "workspace":
      return "workspace";
    case "user":
      return "user";
    case "builtin":
      return "builtin";
    default:
      return lYm(t.sourceUri ?? (t.payload?.case === "cursor_skill" ? t.payload.filename : t.id));
  }
}
function sXk(t) {
  const e = {
    totalCount: 0,
    workspaceCount: 0,
    userCount: 0,
    builtinCount: 0,
    pluginCount: 0,
    managedCount: 0,
    unknownCount: 0
  };
  for (const n of t) if (!(n.payload?.case !== "cursor_skill" && n.type !== "skill")) switch (e.totalCount++, rXk(n)) {
    case "workspace":
      e.workspaceCount++;
      break;
    case "user":
      e.userCount++;
      break;
    case "builtin":
      e.builtinCount++;
      break;
    case "plugin":
      e.pluginCount++;
      break;
    case "managed":
      e.managedCount++;
      break;
    case "unknown":
      e.unknownCount++;
      break;
  }
  return e;
}
function vCf(t) {
  const e = mCf(t.activeCustomMode),
    n = {
      action: t.action,
      surface: "glass",
      customModeSessionId: e.customModeSessionId,
      customModeSource: iXk(e.mode),
      customModeIdentityIncluded: !1,
      entrypoint: t.entrypoint,
      turnsInMode: e.turnsInMode
    };
  return t.composerId !== void 0 && (n.composerId = t.composerId), t.conversationId !== void 0 && (n.conversationId = t.conversationId), t.requestId !== void 0 && (n.requestId = t.requestId), t.invocationID !== void 0 && (n.invocationID = t.invocationID), t.submitEntry !== void 0 && (n.submitEntry = t.submitEntry), t.submitSource !== void 0 && (n.submitSource = t.submitSource), n;
}
var TRn = L({
  "customModeUtils.js"() {
    "use strict";

    E(), Su(), Szt(), Rt(), ta(), gcs();
  }
});
function oAi(t) {
  const e = t.displayName?.trim();
  return e || t.name;
}
function _Cf(t) {
  switch (t) {
    case "team":
      return "Team";
    case "workspace":
      return "Workspace";
    case "plugin":
      return "Plugin";
    case "extension":
      return "Extension";
    case "user":
    case void 0:
      return "User";
    default:
      return t;
  }
}
function Ncs(t) {
  return `${_Cf(t)} MCP server`;
}
function Lpl(t) {
  const e = new Map();
  for (const n of t) {
    const i = oAi(n).toLowerCase();
    e.set(i, (e.get(i) ?? 0) + 1);
  }
  return new Set([...e.entries()].filter(([n, i]) => i > 1).map(([n]) => n));
}
function bCf(t) {
  return `${oAi(t).toLowerCase()}|${t.source ?? "user"}`;
}
function Opl(t) {
  const e = new Map();
  for (const n of t) {
    const i = bCf(n);
    e.set(i, (e.get(i) ?? 0) + 1);
  }
  return new Set([...e.entries()].filter(([n, i]) => i > 1).map(([n]) => n));
}
function yCf(t, e) {
  const n = oAi(t);
  return e.duplicateVisibleNames.has(n.toLowerCase()) ? (e.ambiguousVisibleSourceKeys ?? new Set()).has(bCf(t)) ? `${n} (${t.name})` : `${n} (${_Cf(t.source)})` : n;
}
function oXk(t, e) {
  if (e.length === 0 || t.name.toLowerCase().includes(e)) return !0;
  const n = t.displayName?.trim();
  return n !== void 0 && n.toLowerCase().includes(e);
}
function Fpl(t, e) {
  const n = t?.trim();
  if (n) return n;
  const i = e?.trim();
  return i ? `Connects Cursor to ${i} through MCP` : kCf;
}
function Bpl(t, e) {
  return wCf[t][e];
}
function aXk(t) {
  const e = lXk(t);
  return {
    detailLabel: cXk(t),
    mentionLabel: e.label,
    mentionTone: e.tone,
    compactLabel: t.status === "error" ? "Errored" : void 0,
    compactTone: t.status === "error" ? "error" : "tertiary",
    iconStatusDot: dXk(t),
    mentionChipStatusDot: hXk(t.status)
  };
}
function lXk(t) {
  if (t.connectProgress !== void 0) return {
    label: Bpl(t.connectProgress, "compact"),
    tone: "tertiary"
  };
  if (t.isEnabled === !1) return {
    label: t.isBlocked ? "Blocked" : "Disabled",
    tone: "tertiary"
  };
  switch (t.status) {
    case "connected":
    case "degraded":
      return {
        label: "Ready",
        tone: "tertiary"
      };
    case "needsAuth":
      return {
        label: "Needs authentication",
        tone: "warning"
      };
    case "error":
      return {
        label: "Error",
        tone: "error"
      };
    case "disconnected":
    case "initializing":
    case void 0:
      return {
        label: "Loading",
        tone: "tertiary"
      };
    case "disabled":
      return {
        label: "Disabled",
        tone: "tertiary"
      };
    default:
      return t.status;
  }
}
function cXk(t) {
  if (t.connectProgress !== void 0) return Bpl(t.connectProgress, "full");
  if (t.isEnabled === !1) return t.isBlocked ? t.blockedMessage ?? "Blocked by admin" : "Disabled";
  switch (t.status) {
    case "connected":
    case "degraded":
      return t.healthyLabelMode === "ready" ? "Ready" : uXk(t);
    case "needsAuth":
      return "Needs authentication";
    case "error":
      return t.error === SCf ? t.error : "Error - Show Output";
    case "disconnected":
    case "initializing":
    case void 0:
      return "Loading tools";
    case "disabled":
      return "Disabled";
    default:
      return t.status;
  }
}
function uXk(t) {
  const e = [];
  return (t.enabledToolCount ?? 0) > 0 && e.push(`${t.enabledToolCount} tools`), (t.promptCount ?? 0) > 0 && e.push(`${t.promptCount} prompts`), (t.resourceCount ?? 0) > 0 && e.push(`${t.resourceCount} resources`), e.length > 0 ? `${e.join(", ")} enabled` : "No tools, prompts, or resources";
}
function dXk(t) {
  return t.isConnected || t.status === "connected" || t.status === "degraded" ? "connected" : t.status === "error" ? "error" : void 0;
}
function hXk(t) {
  switch (t) {
    case "error":
      return "error";
    case "needsAuth":
    case "degraded":
    case "disconnected":
    case "initializing":
      return "warning";
    case "disabled":
      return "neutral";
    case "connected":
    case void 0:
      return;
    default:
      return t;
  }
}
var SCf,
  kCf,
  wCf,
  ERn = L({
    "mcpServerPresentation.js"() {
      "use strict";

      E(), SCf = "Server is not on the team network allowlist", kCf = "Provides tools and context through MCP", wCf = {
        connecting: {
          full: "Connecting...",
          compact: "Connecting"
        },
        checking: {
          full: "Checking server status...",
          compact: "Checking"
        },
        openingAuthorization: {
          full: "Opening authorization...",
          compact: "Opening"
        },
        waitingForCallback: {
          full: "Waiting for callback...",
          compact: "Waiting"
        },
        exchangingToken: {
          full: "Exchanging token...",
          compact: "Exchanging"
        }
      };
    }
  }),
  TEt,
  IRn = L({
    "canvasMentionProvider.js"() {
      "use strict";

      E(), kt(), TEt = Qn("canvasMentionProvider");
    }
  });
function CCf(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote || t.scheme === Mt.cursorPlan;
}
var Lcs,
  Ocs,
  Upl = L({
    "recentFilesTrackerService.js"() {
      "use strict";

      E(), lf(), Ve(), qt(), Yi(), kt(), Un(), wr(), Lcs = Qn("recentFilesTrackerService"), Ocs = class extends at {
        constructor(t, e) {
          super(), this._codeEditorService = t, this._workspaceContextService = e, this.editorListeners = this._register(new ua()), this.recentlyViewedFiles = [], this._onDidChangeRecentFiles = this._register(new Ze()), this.onDidChangeRecentFiles = this._onDidChangeRecentFiles.event;
          for (let n of this._codeEditorService.listCodeEditors()) this.registerEditorListenersToEditor(n), this.trackCurrentEditorModel(n);
          this._register(this._codeEditorService.onCodeEditorAdd(n => {
            this.registerEditorListenersToEditor(n), this.trackCurrentEditorModel(n);
          }));
        }
        trackCurrentEditorModel(t) {
          const e = t.getModel();
          !e || !CCf(e.uri) || this.registerFileView(e.uri);
        }
        registerEditorListenersToEditor(t) {
          const e = t.getId(),
            n = new Pt();
          n.add(t.onDidChangeModel(i => {
            const r = i.newModelUrl;
            r && CCf(r) && this.registerFileView(r);
          })), n.add(t.onDidDispose(() => {
            this.editorListeners.deleteAndDispose(e);
          })), this.editorListeners.set(e, n);
        }
        getRecentlyViewedFiles(t = 10, e = []) {
          if (t > 100) throw new Error("topK must be less than 100");
          return this.recentlyViewedFiles.filter(n => !e.includes(n.relativePath)).slice(-t).reverse();
        }
        registerFileView(t) {
          const e = this._workspaceContextService.asRelativePath(t);
          if (!e || e === "") return;
          let n = this.recentlyViewedFiles;
          const i = n[n.length - 1]?.relativePath;
          n.find(r => r.relativePath === e) && (n = n.filter(r => r.relativePath !== e)), n.push({
            uri: t,
            relativePath: e,
            weight: 1
          }), n = n.slice(0, 100), this.recentlyViewedFiles = n, i !== e && this._onDidChangeRecentFiles.fire();
        }
      }, Ocs = Ae([F(0, Xu), F(1, kr)], Ocs), Cn(Lcs, Ocs, 1);
    }
  }),
  pXk = L({
    "anythingQuickAccess.css"() {}
  });
async function TCf(t, e = new Set(), n = Qs.None) {
  const i = Fcs.all().filter(a => !e.has(a.extensionID.toLowerCase())),
    r = [],
    s = i.map(async a => {
      try {
        const l = await a.provideWorkspaceSymbols(t, n);
        if (!l) return;
        let c = 0;
        for (const u of l) {
          if (c++, c > 100) break;
          r.push(new ECf(u, a));
        }
      } catch (l) {
        aP(l);
      }
    });
  if (await Promise.all(s), n.isCancellationRequested) return [];
  function o(a, l) {
    let c = cZ(a.symbol.name, l.symbol.name);
    return c === 0 && (c = a.symbol.kind - l.symbol.kind), c === 0 && (c = cZ(a.symbol.location.uri.toString(), l.symbol.location.uri.toString())), c === 0 && (a.symbol.location.range && l.symbol.location.range ? zt.areIntersecting(a.symbol.location.range, l.symbol.location.range) || (c = zt.compareRangesUsingStarts(a.symbol.location.range, l.symbol.location.range)) : a.provider.resolveWorkspaceSymbol && !l.provider.resolveWorkspaceSymbol ? c = -1 : !a.provider.resolveWorkspaceSymbol && l.provider.resolveWorkspaceSymbol && (c = 1)), c === 0 && (c = cZ(a.symbol.containerName ?? "", l.symbol.containerName ?? "")), c;
  }
  return lei(r, o).map(a => a[0]).flat();
}
function mXk(t) {
  const e = t.get(mr),
    n = t.get(kr),
    i = t.get(Vr);
  return e.editors.map(s => $m.getOriginalUri(s, {
    supportSideBySide: Mm.PRIMARY
  })).filter(s => !!s && !n.isInsideWorkspace(s) && i.hasProvider(s)).filter(s => s && !s.path.includes("/.cursor/worktrees/"));
}
function fXk(t, e) {
  if (!t || e?.some(r => {
    const s = t.indexOf(r);
    return s === 0 || s > 0 && !jpl.test(t.substring(s + 1));
  })) return;
  let n;
  const i = jpl.exec(t);
  if (i) {
    const r = parseInt(i[1] ?? "", 10);
    if (ZR(r)) {
      n = {
        startLineNumber: r,
        startColumn: 1,
        endLineNumber: r,
        endColumn: 1
      };
      const s = parseInt(i[2] ?? "", 10);
      ZR(s) && (n = {
        startLineNumber: n.startLineNumber,
        startColumn: s,
        endLineNumber: n.endLineNumber,
        endColumn: s
      });
    } else i[1] === "" && (n = {
      startLineNumber: 1,
      startColumn: 1,
      endLineNumber: 1,
      endColumn: 1
    });
  }
  if (i && n) return {
    filter: t.substr(0, i.index),
    range: n
  };
}