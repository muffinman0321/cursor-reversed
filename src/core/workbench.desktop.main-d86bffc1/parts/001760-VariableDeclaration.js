var Czt,
  Tzt,
  oAo,
  aAo,
  _Rh,
  qtr,
  cAo,
  ztr,
  Ktr = W({
    "cloudWorkspaceFileSearch.js"() {
      "use strict";

      I(), br(), qC(), Ov(), ii(), Ct(), Ube(), we(), Ls(), Mn(), nt(), eh(), wo(), Czt = 2048, Tzt = new WeakSet(), oAo = class nZm {
        constructor(t, n, i) {
          this._relativePaths = t, this._folders = i, this._items = n ?? lRh([], t, 0, t.length);
        }
        static async createAsync(t, n) {
          const i = [],
            r = new Set(),
            s = n?.yieldBudget ?? new wbe(),
            o = t.length;
          for (let a = 0; a < o; a += Czt) {
            const c = Math.min(a + Czt, o),
              l = i.length;
            uRh(r, lRh(i, t, a, c), l), c < o && (await s.yieldIfExhausted());
          }
          return new nZm(t, i, r);
        }
        get size() {
          return this._items.length;
        }
        hasSamePaths(t) {
          return nh(this._relativePaths, t);
        }
        listedFilePath(t) {
          this._files ??= new Set(this._items.map(i => i.relativePath));
          const n = cRh(t);
          return n !== void 0 && this._files.has(n) ? n : void 0;
        }
        hasFolder(t) {
          return this._folders ??= uRh(new Set(), this._items, 0), this._folders.has(y1_(t));
        }
        getInitialItems(t, n) {
          if (t <= 0 || Tzt.has(this)) return [];
          const i = [];
          for (const r of this._items) if (!(n?.isAllowed && !n.isAllowed(r.relativePath)) && (i.push(sAo(r)), i.length === t)) break;
          return i;
        }
        search(t, n, i) {
          if (n <= 0 || Tzt.has(this)) return [];
          if (!t.normalized) return t.originalLowercase.trim().length > 0 ? [] : this.getInitialItems(n, i);
          const r = dRh(t);
          if (r.length === 0) return [];
          const s = this._lastScan && hRh(r, this._lastScan.terms) ? this._lastScan.unfilteredMatchPositions : void 0,
            o = [],
            a = [];
          return this._scan(r, s, 0, s?.length ?? this._items.length, o, a, n, i?.isAllowed), this._lastScan = {
            terms: r,
            unfilteredMatchPositions: o
          }, a.map(c => sAo(c.item));
        }
        async searchAsync(t, n, i, r) {
          if (n <= 0 || r.isCancellationRequested || Tzt.has(this)) return [];
          if (!t.normalized) return t.originalLowercase.trim().length > 0 ? [] : this.getInitialItems(n, i);
          const s = dRh(t);
          if (s.length === 0) return [];
          const o = this._lastScan && hRh(s, this._lastScan.terms) ? this._lastScan.unfilteredMatchPositions : void 0,
            a = [],
            c = [],
            l = i?.yieldBudget ?? new wbe(),
            u = o?.length ?? this._items.length;
          for (let h = 0; h < u; h += Czt) if (this._scan(s, o, h, Math.min(h + Czt, u), a, c, n, i?.isAllowed), h + Czt < u && (await l.yieldIfExhausted()) && r.isCancellationRequested) return [];
          return r.isCancellationRequested || Tzt.has(this) ? [] : (this._lastScan = {
            terms: s,
            unfilteredMatchPositions: a
          }, c.map(h => sAo(h.item)));
        }
        _scan(t, n, i, r, s, o, a, c) {
          const l = this._items;
          for (let u = i; u < r; u++) {
            const h = n === void 0 ? u : n[u],
              p = l[h],
              g = S1_(p, t);
            if (g === void 0) continue;
            s.push(h);
            const f = {
              item: p,
              score: g
            };
            mRh(o, f, a) && (c && !c(p.relativePath) || w1_(o, f, a));
          }
        }
      }, aAo = 3e4, _Rh = 4e5, qtr = {
        index: void 0,
        fresh: !1,
        failed: !1
      }, cAo = Zu("cloudWorkspaceFileSearchCache"), ztr = class extends Ee {
        constructor(e, t) {
          super(), this._cursorAuthenticationService = e, this._aiService = t, this._maxPaths = _Rh, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._entries = new Map(), this._lists = new WeakMap(), this._scope = this._currentScope();
          const n = () => this._syncScope();
          e.addLoginChangedListener(n), this._register(en(() => e.removeLoginChangedListener(n))), this._register(e.onDidChangeActiveTeamId(n));
        }
        getServed(e) {
          const t = this._currentScope() === this._scope ? this._entries.get(e) : void 0;
          if (t === void 0) return qtr;
          let n = this._lists.get(t);
          return n === void 0 && (n = fRh(t), this._lists.set(t, n)), n;
        }
        load(e) {
          this._syncScope();
          const t = this._scope;
          return this._load(e, "query").then(n => {
            if (this._syncScope(), this._scope !== t) throw new Ml();
            return n;
          });
        }
        prewarm(e) {
          this._syncScope(), this._load(e, "prewarm").catch(() => {});
        }
        markStale(e) {
          this._syncScope();
          const t = this._entries.get(e);
          if (t !== void 0) {
            switch (t.kind) {
              case "failed":
                this._set(e, void 0);
                break;
              case "loading":
              case "refreshing":
                t.markedStaleInFlight = !0;
                break;
              case "ready":
              case "stale":
                this._set(e, {
                  kind: "stale",
                  agentId: e,
                  index: t.index
                });
                break;
              default:
                eN(t);
            }
            this._onDidChange.fire({
              kind: "stale",
              agentId: e
            });
          }
        }
        releaseAgent(e) {
          this._entries.delete(e) && this._onDidChange.fire({
            kind: "released",
            agentId: e
          });
        }
        _currentScope() {
          return JSON.stringify([this._cursorAuthenticationService.getCurrentAuthId() ?? null, this._cursorAuthenticationService.getTeamId() ?? null]);
        }
        _syncScope() {
          const e = this._currentScope();
          if (e !== this._scope) {
            this._scope = e;
            for (const t of this._entries.values()) "index" in t && Tzt.add(t.index);
            this._entries.clear(), this._onDidChange.fire({
              kind: "cleared"
            });
          }
        }
        async _listPaths(e) {
          return (await this._aiService.backgroundComposerSyncClient.listWorkspaceFiles({
            bcId: e
          })).relativePaths;
        }
        _set(e, t) {
          if (t === void 0) {
            this._entries.delete(e);
            return;
          }
          const n = this._entries.get(e),
            i = n && this._lists.get(n);
          i && vRh(i, fRh(t)) && this._lists.set(t, i), this._entries.set(e, t);
          let r = 0;
          for (const a of this._entries.values()) r += "index" in a ? a.index.size : 0;
          const s = [...this._entries.keys()].at(-1),
            o = [];
          for (const [a, c] of [...this._entries]) {
            if (r <= this._maxPaths) break;
            "index" in c && a !== s && a !== e && (this._entries.delete(a), r -= c.index.size, o.push(a));
          }
          for (const a of o) this._onDidChange.fire({
            kind: "dropped",
            agentId: a
          });
        }
        _load(e, t) {
          const n = this._entries.get(e);
          if (n === void 0) return this._startLoad(e, t);
          switch (this._entries.delete(e), this._entries.set(e, n), n.kind) {
            case "failed":
              return gRh(n, t) ? n.promise : this._startLoad(e, t);
            case "loading":
            case "refreshing":
              return n.markedStaleInFlight ? this._loadAfter(e, n, t) : (t === "query" && (n.requestedBy = "query"), n.promise);
            case "ready":
              return Promise.resolve(n.index);
            case "stale":
              return gRh(n, t) ? Promise.resolve(n.index) : this._startRefresh(e, n.index, t);
            default:
              return eN(n);
          }
        }
        _loadAfter(e, t, n) {
          return t.promise.then(i => this._entries.has(e) ? this._load(e, n) : i);
        }
        _startLoad(e, t) {
          const n = this._listPaths(e).then(r => oAo.createAsync(r)).then(r => (this._settle(i, r), r)).catch(r => {
              throw this._entries.get(e) === i && (this._set(e, i.markedStaleInFlight ? void 0 : {
                kind: "failed",
                agentId: e,
                promise: n,
                retryAfter: Date.now() + aAo,
                requestedBy: i.requestedBy
              }), this._onDidChange.fire({
                kind: "failed",
                agentId: e
              })), r;
            }),
            i = {
              kind: "loading",
              agentId: e,
              promise: n,
              markedStaleInFlight: !1,
              requestedBy: t
            };
          return this._setInFlight(e, i), n;
        }
        _startRefresh(e, t, n) {
          const i = this._listPaths(e).then(s => t.hasSamePaths(s) ? t : oAo.createAsync(s)).then(s => (this._settle(r, s), s), () => (this._entries.get(e) === r && (this._set(e, r.markedStaleInFlight ? {
              kind: "stale",
              agentId: e,
              index: t
            } : {
              kind: "stale",
              agentId: e,
              index: t,
              retryAfter: Date.now() + aAo,
              requestedBy: r.requestedBy
            }), this._onDidChange.fire({
              kind: "failed",
              agentId: e
            })), t)),
            r = {
              kind: "refreshing",
              agentId: e,
              index: t,
              promise: i,
              markedStaleInFlight: !1,
              requestedBy: n
            };
          return this._setInFlight(e, r), i;
        }
        _setInFlight(e, t) {
          const n = this.getServed(e);
          this._set(e, t), this.getServed(e) !== n && this._onDidChange.fire({
            kind: "retrying",
            agentId: e
          });
        }
        _settle(e, t) {
          if (this._entries.get(e.agentId) !== e) return;
          const n = this.getServed(e.agentId);
          this._set(e.agentId, e.markedStaleInFlight ? {
            kind: "stale",
            agentId: e.agentId,
            index: t
          } : {
            kind: "ready",
            agentId: e.agentId,
            index: t
          }), e.kind === "loading" || e.index !== t ? this._onDidChange.fire({
            kind: "landed",
            agentId: e.agentId
          }) : this.getServed(e.agentId) !== n && this._onDidChange.fire({
            kind: "confirmed",
            agentId: e.agentId
          });
        }
      }, ztr = re([C(0, Xs), C(1, ju)], ztr), un(cAo, ztr, 1, 1);
    }
  }),
  wit,
  oE,
  cz,
  OC = W({
    "workspaceTrust.js"() {
      "use strict";

      I(), nt(), wit = vn("workspaceTrustEnablementService"), oE = vn("workspaceTrustManagementService"), cz = vn("workspaceTrustRequestService");
    }
  });
function bRh(e) {
  return h3s(e) ?? {
    icon: "lightning",
    colorId: "default"
  };
}
function T1_(e, t, n = {
  source: oTe.REPO_SKILL,
  sourcePath: e.fullPath
}) {
  const i = _zt(e.body ?? ""),
    r = _zt(e.frontmatter ?? ""),
    s = Object.keys(i.frontmatter).length > 0 ? i.frontmatter : r.frontmatter,
    o = uYv({
      frontmatter: s,
      body: i.body
    });
  if (o === void 0) return;
  const a = n.sourcePath ?? (e.fullPath || e.filename);
  return {
    id: cYv(a),
    label: t,
    fullPath: e.fullPath,
    badgeAppearance: bRh(o.badgeAppearance),
    body: o.body,
    description: e.description,
    source: n.source,
    sourcePath: n.sourcePath,
    sourceHash: n.sourceHash,
    managedSkillId: n.managedSkillId,
    pluginId: n.pluginId,
    pluginSnapshotToken: n.pluginSnapshotToken
  };
}
function E1_(e) {
  return {
    id: e.id,
    label: e.label,
    fullPath: e.sourcePath ?? e.id,
    badgeAppearance: bRh({
      icon: e.icon,
      colorId: e.color
    }),
    body: "",
    description: e.description,
    source: e.source,
    sourcePath: e.sourcePath,
    sourceHash: e.sourceHash,
    managedSkillId: e.managedSkillId,
    pluginId: e.pluginId
  };
}
function I1_(e, t) {
  return {
    cacheState: "cached-display",
    ...Igo(e),
    skillFilename: t,
    fullPath: e.fullPath,
    badgeAppearance: e.badgeAppearance,
    description: e.description
  };
}
function x1_(e) {
  return new DGi(Igo(e));
}
function A1_(e, t) {
  return T1_(t, e.label, {
    source: e.source,
    sourcePath: e.sourcePath,
    sourceHash: e.sourceHash,
    managedSkillId: e.managedSkillId,
    pluginId: e.pluginId,
    pluginSnapshotToken: e.pluginSnapshotToken
  });
}
function R1_(e) {
  return PQd(e, {
    createSessionId: zn
  });
}
function yRh(e) {
  return hYv(e, {
    createSessionId: zn
  });
}
function M1_(e) {
  const t = e.current;
  if (t == null || !i7e(t.mode, e.snapshot.mode)) return {
    submitted: yRh(e.snapshot),
    nextActiveCustomMode: void 0
  };
  const n = yRh(t);
  return {
    submitted: n,
    nextActiveCustomMode: n
  };
}
function D1_(e, t) {
  return i7e(e, t);
}
function P1_(e) {
  switch (e.source) {
    case oTe.MANAGED_SKILL:
      return "managed";
    case oTe.PLUGIN_SKILL:
      return "plugin";
    case oTe.REPO_SKILL:
      return "workspace";
    case oTe.AGENT_SKILL:
      return RQd(e.sourcePath ?? e.fullPath);
    case oTe.UNSPECIFIED:
      return "unknown";
  }
  return "unknown";
}
function L1_(e) {
  switch (e.slashSubject?.scope) {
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
      return RQd(e.sourceUri ?? (e.payload?.case === "cursor_skill" ? e.payload.filename : e.id));
  }
}
function N1_(e) {
  const t = {
    totalCount: 0,
    workspaceCount: 0,
    userCount: 0,
    builtinCount: 0,
    pluginCount: 0,
    managedCount: 0,
    unknownCount: 0
  };
  for (const n of e) if (!(n.payload?.case !== "cursor_skill" && n.type !== "skill")) switch (t.totalCount++, L1_(n)) {
    case "workspace":
      t.workspaceCount++;
      break;
    case "user":
      t.userCount++;
      break;
    case "builtin":
      t.builtinCount++;
      break;
    case "plugin":
      t.pluginCount++;
      break;
    case "managed":
      t.managedCount++;
      break;
    case "unknown":
      t.unknownCount++;
      break;
  }
  return t;
}
function O1_(e) {
  const t = R1_(e.activeCustomMode),
    n = {
      action: e.action,
      surface: "glass",
      customModeSessionId: t.customModeSessionId,
      customModeSource: P1_(t.mode),
      customModeIdentityIncluded: !1,
      entrypoint: e.entrypoint,
      turnsInMode: t.turnsInMode
    };
  return e.composerId !== void 0 && (n.composerId = e.composerId), e.conversationId !== void 0 && (n.conversationId = e.conversationId), e.requestId !== void 0 && (n.requestId = e.requestId), e.invocationID !== void 0 && (n.invocationID = e.invocationID), e.submitEntry !== void 0 && (n.submitEntry = e.submitEntry), e.submitSource !== void 0 && (n.submitSource = e.submitSource), n;
}
var Ytr = W({
  "customModeUtils.js"() {
    "use strict";

    I(), Md(), BFn(), mi(), eo(), jxo();
  }
});
function w9n(e) {
  const t = e.displayName?.trim();
  return t || e.name;
}
function SRh(e) {
  switch (e) {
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
      return e;
  }
}
function lAo(e) {
  return `${SRh(e)} MCP server`;
}
function uAo(e) {
  const t = new Map();
  for (const n of e) {
    const i = w9n(n).toLowerCase();
    t.set(i, (t.get(i) ?? 0) + 1);
  }
  return new Set([...t.entries()].filter(([n, i]) => i > 1).map(([n]) => n));
}
function kRh(e) {
  return `${w9n(e).toLowerCase()}|${e.source ?? "user"}`;
}
function dAo(e) {
  const t = new Map();
  for (const n of e) {
    const i = kRh(n);
    t.set(i, (t.get(i) ?? 0) + 1);
  }
  return new Set([...t.entries()].filter(([n, i]) => i > 1).map(([n]) => n));
}
function wRh(e, t) {
  const n = w9n(e);
  return t.duplicateVisibleNames.has(n.toLowerCase()) ? (t.ambiguousVisibleSourceKeys ?? new Set()).has(kRh(e)) ? `${n} (${e.name})` : `${n} (${SRh(e.source)})` : n;
}
function F1_(e, t) {
  if (t.length === 0 || e.name.toLowerCase().includes(t)) return !0;
  const n = e.displayName?.trim();
  return n !== void 0 && n.toLowerCase().includes(t);
}
function CRh(e, t) {
  const n = e?.trim();
  if (n) return n;
  const i = t?.trim();
  return i ? `Connects Cursor to ${i} through MCP` : ERh;
}
function hAo(e, t) {
  return IRh[e][t];
}
function B1_(e) {
  const t = U1_(e);
  return {
    detailLabel: $1_(e),
    mentionLabel: t.label,
    mentionTone: t.tone,
    compactLabel: e.status === "error" ? "Errored" : void 0,
    compactTone: e.status === "error" ? "error" : "tertiary",
    iconStatusDot: W1_(e),
    mentionChipStatusDot: G1_(e.status)
  };
}
function U1_(e) {
  if (e.connectProgress !== void 0) return {
    label: hAo(e.connectProgress, "compact"),
    tone: "tertiary"
  };
  if (e.isEnabled === !1) return {
    label: e.isBlocked ? "Blocked" : "Disabled",
    tone: "tertiary"
  };
  switch (e.status) {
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
      return e.status;
  }
}
function $1_(e) {
  if (e.connectProgress !== void 0) return hAo(e.connectProgress, "full");
  if (e.isEnabled === !1) return e.isBlocked ? e.blockedMessage ?? "Blocked by admin" : "Disabled";
  switch (e.status) {
    case "connected":
    case "degraded":
      return e.healthyLabelMode === "ready" ? "Ready" : H1_(e);
    case "needsAuth":
      return "Needs authentication";
    case "error":
      return e.error === TRh ? e.error : "Error - Show Output";
    case "disconnected":
    case "initializing":
    case void 0:
      return "Loading tools";
    case "disabled":
      return "Disabled";
    default:
      return e.status;
  }
}
function H1_(e) {
  const t = [];
  return (e.enabledToolCount ?? 0) > 0 && t.push(`${e.enabledToolCount} tools`), (e.promptCount ?? 0) > 0 && t.push(`${e.promptCount} prompts`), (e.resourceCount ?? 0) > 0 && t.push(`${e.resourceCount} resources`), t.length > 0 ? `${t.join(", ")} enabled` : "No tools, prompts, or resources";
}
function W1_(e) {
  return e.isConnected || e.status === "connected" || e.status === "degraded" ? "connected" : e.status === "error" ? "error" : void 0;
}
function G1_(e) {
  switch (e) {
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
      return e;
  }
}
var TRh,
  ERh,
  IRh,
  C9n = W({
    "mcpServerPresentation.js"() {
      "use strict";

      I(), TRh = "Server is not on the team network allowlist", ERh = "Provides tools and context through MCP", IRh = {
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
  A1t,
  T9n = W({
    "canvasMentionProvider.js"() {
      "use strict";

      I(), nt(), A1t = vn("canvasMentionProvider");
    }
  });
function xRh(e) {
  return e.scheme === ft.file || e.scheme === ft.vscodeRemote || e.scheme === ft.cursorPlan;
}
var Xtr,
  Ztr,
  pAo = W({
    "recentFilesTrackerService.js"() {
      "use strict";

      I(), kd(), we(), Ct(), hi(), nt(), Mn(), di(), Xtr = vn("recentFilesTrackerService"), Ztr = class extends Ee {
        constructor(e, t) {
          super(), this._codeEditorService = e, this._workspaceContextService = t, this.editorListeners = this._register(new fo()), this.recentlyViewedFiles = [], this._onDidChangeRecentFiles = this._register(new be()), this.onDidChangeRecentFiles = this._onDidChangeRecentFiles.event;
          for (let n of this._codeEditorService.listCodeEditors()) this.registerEditorListenersToEditor(n), this.trackCurrentEditorModel(n);
          this._register(this._codeEditorService.onCodeEditorAdd(n => {
            this.registerEditorListenersToEditor(n), this.trackCurrentEditorModel(n);
          }));
        }
        trackCurrentEditorModel(e) {
          const t = e.getModel();
          !t || !xRh(t.uri) || this.registerFileView(t.uri);
        }
        registerEditorListenersToEditor(e) {
          const t = e.getId(),
            n = new We();
          n.add(e.onDidChangeModel(i => {
            const r = i.newModelUrl;
            r && xRh(r) && this.registerFileView(r);
          })), n.add(e.onDidDispose(() => {
            this.editorListeners.deleteAndDispose(t);
          })), this.editorListeners.set(t, n);
        }
        getRecentlyViewedFiles(e = 10, t = []) {
          if (e > 100) throw new Error("topK must be less than 100");
          return this.recentlyViewedFiles.filter(n => !t.includes(n.relativePath)).slice(-e).reverse();
        }
        registerFileView(e) {
          const t = this._workspaceContextService.asRelativePath(e);
          if (!t || t === "") return;
          let n = this.recentlyViewedFiles;
          const i = n[n.length - 1]?.relativePath;
          n.find(r => r.relativePath === t) && (n = n.filter(r => r.relativePath !== t)), n.push({
            uri: e,
            relativePath: t,
            weight: 1
          }), n = n.slice(0, 100), this.recentlyViewedFiles = n, i !== t && this._onDidChangeRecentFiles.fire();
        }
      }, Ztr = re([C(0, ic), C(1, ei)], Ztr), un(Xtr, Ztr, 1);
    }
  }),
  j1_ = W({
    "anythingQuickAccess.css"() {}
  });
async function ARh(e, t = new Set(), n = ur.None) {
  const i = Jtr.all().filter(a => !t.has(a.extensionID.toLowerCase())),
    r = [],
    s = i.map(async a => {
      try {
        const c = await a.provideWorkspaceSymbols(e, n);
        if (!c) return;
        let l = 0;
        for (const u of c) {
          if (l++, l > 100) break;
          r.push(new RRh(u, a));
        }
      } catch (c) {
        s1(c);
      }
    });
  if (await Promise.all(s), n.isCancellationRequested) return [];
  function o(a, c) {
    let l = k5(a.symbol.name, c.symbol.name);
    return l === 0 && (l = a.symbol.kind - c.symbol.kind), l === 0 && (l = k5(a.symbol.location.uri.toString(), c.symbol.location.uri.toString())), l === 0 && (a.symbol.location.range && c.symbol.location.range ? _t.areIntersecting(a.symbol.location.range, c.symbol.location.range) || (l = _t.compareRangesUsingStarts(a.symbol.location.range, c.symbol.location.range)) : a.provider.resolveWorkspaceSymbol && !c.provider.resolveWorkspaceSymbol ? l = -1 : !a.provider.resolveWorkspaceSymbol && c.provider.resolveWorkspaceSymbol && (l = 1)), l === 0 && (l = k5(a.symbol.containerName ?? "", c.symbol.containerName ?? "")), l;
  }
  return $re(r, o).map(a => a[0]).flat();
}
function Qtr(e) {
  const t = e.get(hn),
    n = e.get(ei),
    i = e.get(Mi);
  return t.editors.map(s => Cd.getOriginalUri(s, {
    supportSideBySide: Qd.PRIMARY
  })).filter(s => !!s && !n.isInsideWorkspace(s) && i.hasProvider(s)).filter(s => s && !s.path.includes("/.cursor/worktrees/"));
}
function V1_(e, t) {
  if (!e || t?.some(r => {
    const s = e.indexOf(r);
    return s === 0 || s > 0 && !mAo.test(e.substring(s + 1));
  })) return;
  let n;
  const i = mAo.exec(e);
  if (i) {
    const r = parseInt(i[1] ?? "", 10);
    if (R0(r)) {
      n = {
        startLineNumber: r,
        startColumn: 1,
        endLineNumber: r,
        endColumn: 1
      };
      const s = parseInt(i[2] ?? "", 10);
      R0(s) && (n = {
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
    filter: e.substr(0, i.index),
    range: n
  };
}