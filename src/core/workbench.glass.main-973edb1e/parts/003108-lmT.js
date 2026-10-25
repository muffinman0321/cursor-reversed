function lmT(t) {
  const e = uL_(15),
    {
      files: n,
      onFileClick: i,
      activeFilePath: r,
      viewState: s
    } = t;
  let o;
  e[0] !== n ? (o = new Map(n.map(umT)), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n ? (l = n.map(cmT), e[2] = n, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== a ? (u = g => {
    const {
        node: _,
        isDirectory: b
      } = g,
      y = b ? void 0 : a.get(_.path);
    return y === void 0 ? null : Y$i(rL_, {
      diff: _.diff,
      status: y.status
    });
  }, e[4] = a, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] !== a || e[7] !== s ? (h = g => {
    const {
        node: _,
        isDirectory: b
      } = g,
      y = b ? void 0 : a.get(_.path);
    if (y === void 0 || s === void 0) return null;
    const S = s.getStatus(y.diffKey),
      k = S === "viewed";
    return Y$i(iL_, {
      checked: k,
      indeterminate: S === "changed",
      label: k ? "Mark file as not viewed" : "Mark file as viewed",
      onCheckedChange: () => s.onToggleViewed(y.diffKey)
    });
  }, e[6] = a, e[7] = s, e[8] = h) : h = e[8];
  const p = h;
  let f;
  if (e[9] !== r || e[10] !== i || e[11] !== p || e[12] !== d || e[13] !== c) {
    const g = c.length > 0 ? Y$i(C$r, {
      activeFilePath: r,
      animateFolderToggles: m3e.animateFolderToggles,
      files: c,
      onFileClick: i,
      renderLeadingAccessory: p,
      renderTrailingAccessory: d,
      rowHeightPx: m3e.rowHeightPx,
      stylexStyles: hL_,
      tone: "muted"
    }) : Y$i("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-ehausa glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-1wm8ruf glass-4b2ntj glass-2b8uid",
      children: "No changed files"
    });
    f = Y$i("div", {
      "data-component": "pr-changed-files-tree",
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey",
      children: g
    }), e[9] = r, e[10] = i, e[11] = p, e[12] = d, e[13] = c, e[14] = f;
  } else f = e[14];
  return f;
}
function cmT(t) {
  return {
    path: t.path,
    diff: t.diff
  };
}
function umT(t) {
  return [t.path, t];
}
function dmT(t) {
  const e = uL_(2);
  let n;
  return e[0] !== t ? (n = amT(t), e[0] = t, e[1] = n) : n = e[1], n;
}
var dL_,
  hL_,
  hmT = L({
    "pr-changed-files-tree.react.js"() {
      "use strict";

      E(), Rt(), fnn(), cL_(), _Xe(), dL_ = {
        treeRoot: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          kZKoxP: "glass-5yr21d",
          $$css: !0
        }
      }, hL_ = {
        root: dL_.treeRoot
      };
    }
  });
import { createContext as pmT, useContext as mmT, useLayoutEffect as pL_, useState as fmT } from "./react-runtime/react/esm-index-production.js";
function gmT(t, e, n) {
  const [i] = fmT(() => {
    const r = new mL_(t, e);
    return r.detach(), nF(r);
  });
  return pL_(() => (i.attach(), () => i.detach()), [i]), pL_(() => {
    i.setView(n);
  }, [i, n]), i;
}
function G8s() {
  const t = mmT(oxc);
  if (!t) throw new Error("useLocalDiffListModelContext must be used within a LocalDiffListModelContext provider");
  return t;
}
var mL_,
  oxc,
  q8s = L({
    "local-diff-list-model.js"() {
      "use strict";

      E(), Rt(), Ve(), tPt(), tD_(), mL_ = class extends eIc {
        constructor(t, e) {
          super(e.getActiveVirtualizer()), this._diffService = t, this._virtualization = e, this._viewActive = !1, this._scope = "unstaged", this._comparisonMode = "scoped", this._listedFilePaths = [], this._source = {
            kind: "git",
            resolveFileScope: () => "unstaged"
          }, this._findDocumentSourcesByPath = new Map(), this._fetchGeneration = 0, this._serviceListeners = this._register(new Pt()), this._lifetimeAttached = !1;
        }
        attach() {
          this._lifetimeAttached || (this._serviceListeners.add(this._diffService.onDidChangeLoadingState(() => {
            this._onDiffDataMaybeChanged();
          })), this._serviceListeners.add(this._diffService.onDidRefreshScopeEntries(t => {
            this._viewConsumesRefreshedScope(t) && this._warmListedDiffMaterials(), this._onDiffDataMaybeChanged();
          })), this._serviceListeners.add(this._diffService.onDidChangeLargeDiffLoadOptIns(() => {
            !this._viewActive || !this._findEngine.isOpen || this._pushDocumentsToEngine();
          })), this.bindVirtualizerLifetime(), this._lifetimeAttached = !0);
        }
        detach() {
          this._serviceListeners.clear(), this.unbindVirtualizerLifetime(), this._lifetimeAttached = !1;
        }
        setView(t) {
          if (this._allChangesStatsByPath = t.allChangesStatsByPath, this._viewActive === t.active && this._scope === t.scope && this._comparisonMode === t.comparisonMode && this._subPath === t.subPath && this._isSameSource(t.source) && this._sameStringArray(this._listedFilePaths, t.filePaths)) return;
          const n = this._scope !== t.scope || this._comparisonMode !== t.comparisonMode || this._subPath !== t.subPath;
          this._viewActive = t.active, this._scope = t.scope, this._comparisonMode = t.comparisonMode, this._subPath = t.subPath, this._listedFilePaths = t.filePaths, this._source = t.source;
          const i = this._virtualization.getVirtualizer({
            scope: t.scope,
            subPath: t.subPath
          });
          this.setActiveVirtualizer(i), t.active && i.setFilePaths(t.filePaths), n && this._findEngine.clearAllReveals(), this.setRows(t.filePaths.map(r => ({
            id: r,
            key: `${t.scope}-${t.comparisonMode}-${t.subPath ?? ""}-${r}`
          }))), this._warmListedDiffMaterials(), this._refreshFileContents();
        }
        _onFindOpened() {
          this._refreshFileContents();
        }
        _onFindClosing() {
          this._fetchGeneration++;
        }
        clearPinnedRevealsForFile(t) {
          this._findEngine.reportPinnedReveals(t, []);
        }
        contextLinesForEntry(t) {
          return this._contextLinesForEntry(t);
        }
        listRevealOffsetPxForMatch(t) {
          return h9a({
            cardRoot: t.cardRoot,
            diffScrollRoot: t.diffScrollRoot,
            lineOneBased: t.lineOneBased,
            side: t.side,
            viewMode: t.viewMode,
            lineHeightPx: t.lineHeightPx,
            original: t.original,
            modified: t.modified,
            precomputedDiff: t.precomputedDiff,
            contextLines: this._contextLinesForEntry(t.displayEntry),
            expandableUnchanged: t.precomputedDiff ? Tkn(t.precomputedDiff) : !0,
            revealedRanges: this.getPinnedRevealsForFile(t.filePath)
          });
        }
        _viewConsumesRefreshedScope(t) {
          return t === this._scope || this._comparisonMode === "allChangesAgainstMergeBase" ? !0 : this._comparisonMode === "allChangesAgainstHead" && (t === "unstaged" || t === "staged");
        }
        _warmListedDiffMaterials() {
          if (!this._viewActive || this._source.kind !== "git" || this._listedFilePaths.length === 0) return;
          const t = this.activeVirtualizer,
            e = t.getTopVisibleFilePath(),
            n = e !== void 0 ? this._listedFilePaths.indexOf(e) : 0,
            i = n > 0 ? [...this._listedFilePaths.slice(n), ...this._listedFilePaths.slice(0, n)] : this._listedFilePaths;
          this._diffService.warmDiffMaterials(i.filter(r => t.getCardOpenState(r)).map(r => ({
            scope: this._scope,
            filePath: r,
            subPath: this._subPath,
            comparisonMode: this._comparisonMode,
            allChangesStats: qme(this._comparisonMode) ? this._allChangesStatsByPath?.get(r) : void 0
          })));
        }
        _onDiffDataMaybeChanged() {
          !this._viewActive || !this._findEngine.isOpen || this._refreshFileContents();
        }
        async _refreshFileContents() {
          if (!this._findEngine.isOpen || !this._viewActive || this._listedFilePaths.length === 0) return;
          const t = ++this._fetchGeneration;
          this._findEngine.setSearching(!0);
          const e = this._comparisonMode,
            n = new Map();
          for (const i of this._listedFilePaths) {
            if (t !== this._fetchGeneration) return;
            if (this._source.kind === "provided") {
              const o = this._source.fileChangesByPath?.get(i);
              o?.contents && n.set(i, {
                contents: o.contents,
                precomputedDiff: o.precomputedDiff
              });
              continue;
            }
            const r = this._source.resolveFileScope(i),
              s = this._diffService.getCachedDiffMaterial({
                scope: r,
                filePath: i,
                subPath: this._subPath,
                comparisonMode: e
              });
            if (s) {
              n.set(i, {
                contents: s.contents,
                precomputedDiff: s.diff
              });
              continue;
            }
            try {
              const o = await this._diffService.getDiffMaterial({
                scope: r,
                filePath: i,
                subPath: this._subPath,
                comparisonMode: e
              });
              if (t !== this._fetchGeneration) return;
              o && n.set(i, {
                contents: o.contents,
                precomputedDiff: o.diff
              });
            } catch {}
          }
          t === this._fetchGeneration && (this._findDocumentSourcesByPath = n, this._findEngine.setSearching(!1), this._pushDocumentsToEngine());
        }
        _pushDocumentsToEngine() {
          const t = this._comparisonMode,
            e = [],
            n = new Map();
          for (const i of this._listedFilePaths) {
            const r = this._findDocumentSourcesByPath.get(i);
            if (!r) continue;
            const s = this._source.kind === "provided" ? this._source.fileChangesByPath?.get(i) : void 0;
            if (this._source.kind === "provided" && s === void 0) continue;
            const o = this._source.kind === "git" ? this._source.resolveFileScope(i) : void 0,
              a = s?.entry ?? (o === void 0 ? void 0 : this._diffService.getFileEntry({
                scope: o,
                filePath: i,
                subPath: this._subPath
              })),
              l = s !== void 0 ? "exact" : o !== void 0 && this._diffService.classifyDiffRenderability({
                scope: o,
                filePath: i,
                subPath: this._subPath,
                comparisonMode: t
              }).kind === "deferred" ? "deferred" : "exact";
            e.push({
              diffKey: i,
              filePath: i,
              originalContent: r.contents.original,
              modifiedContent: r.contents.modified,
              precomputedDiff: r.precomputedDiff,
              contentsLineSpace: s !== void 0 ? "file" : "diffRows",
              findMode: l
            }), n.set(i, this._contextLinesForEntry(a));
          }
          this._findEngine.setDocuments(e, n);
        }
        _isSameSource(t) {
          const e = this._source;
          if (e.kind !== t.kind) return !1;
          switch (e.kind) {
            case "git":
              return !0;
            case "provided":
              return t.kind === "provided" ? e.fileChangesByPath === t.fileChangesByPath : !1;
            default:
              return e;
          }
        }
        _sameStringArray(t, e) {
          if (t.length !== e.length) return !1;
          for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
          return !0;
        }
        _contextLinesForEntry(t) {
          return t?.status === "added" || t?.status === "untracked" ? 999 : 3;
        }
      }, oxc = pmT(null);
    }
  });
function axc(t) {
  return Object.freeze({
    scope: t.scope,
    target: t.target,
    trackedFilePaths: Object.freeze([...t.trackedFilePaths]),
    untrackedFilePaths: Object.freeze([...t.untrackedFilePaths])
  });
}
function vmT({
  scope: t,
  target: e,
  precomputeRevert: n
}) {
  if (t !== "uncommitted") {
    const u = n({
      scope: t,
      target: e
    });
    return Object.freeze({
      promptOperation: u,
      executionOperations: Object.freeze([u])
    });
  }
  const i = n({
      scope: "staged",
      target: e
    }),
    r = n({
      scope: "unstaged",
      target: e
    }),
    s = new Set(i.trackedFilePaths),
    o = r.trackedFilePaths.filter(u => !s.has(u)),
    a = [...i.trackedFilePaths, ...o],
    l = axc({
      scope: "staged",
      target: e,
      trackedFilePaths: a,
      untrackedFilePaths: r.untrackedFilePaths
    }),
    c = [];
  return i.trackedFilePaths.length > 0 && c.push(axc({
    scope: "staged",
    target: e,
    trackedFilePaths: i.trackedFilePaths,
    untrackedFilePaths: []
  })), c.push(axc({
    scope: "unstaged",
    target: e,
    trackedFilePaths: o,
    untrackedFilePaths: r.untrackedFilePaths
  })), Object.freeze({
    promptOperation: l,
    executionOperations: Object.freeze(c)
  });
}
function _mT(t) {
  const e = t.plan.executionOperations.length - 1;
  return t.plan.executionOperations.map((n, i) => Object.freeze({
    operation: n,
    deleteUntracked: i === e ? t.deleteUntracked : !1
  }));
}
var bmT = L({
  "glass-diff-revert-plan.js"() {
    "use strict";

    E();
  }
});
import { useCallback as ymT, useRef as SmT, useState as kmT } from "./react-runtime/react/esm-index-production.js";
function wmT() {
  const t = SmT(new Set()),
    [e, n] = kmT(() => new Set()),
    i = ymT(async (r, s) => {
      const o = [...new Set(r)];
      if (!(o.length === 0 || o.some(a => t.current.has(a)))) {
        for (const a of o) t.current.add(a);
        n(new Set(t.current));
        try {
          await s();
        } finally {
          for (const a of o) t.current.delete(a);
          n(new Set(t.current));
        }
      }
    }, []);
  return {
    busyPaths: e,
    runWithBusy: i
  };
}
var CmT = L({
  "use-discard-busy.react.js"() {
    "use strict";

    E();
  }
});
import { c as TmT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as fL_ } from "./react-runtime/react/esm-index-production.js";
function EmT(t) {
  const e = TmT(24),
    {
      editorPanelFullscreen: n,
      panelAgentReference: i,
      tabPersistenceService: r
    } = t,
    s = Qe(oa),
    o = ZDe(),
    a = _l(Epc),
    l = gZv(i),
    c = KiT({
      glassProjectsEnabled: o,
      panelHeader: i.header,
      projectPaneConversationTargetId: l
    });
  let u;
  e[0] !== s.agents || e[1] !== r.manager || e[2] !== r.panes.tilingManager ? (u = I => {
    const A = r.manager.subscribeAll(I),
      P = r.panes.tilingManager.subscribeAll(I),
      M = s.agents.onChange(I);
    return () => {
      A(), P(), M.dispose();
    };
  }, e[0] = s.agents, e[1] = r.manager, e[2] = r.panes.tilingManager, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== s || e[5] !== n || e[6] !== o || e[7] !== i.composerDataHandle.composerId || e[8] !== i.header || e[9] !== a || e[10] !== r.panes ? (h = () => n ? qiT({
    lastFocusedConversationAgentId: r.panes.getLastFocusedConversationAgentId(),
    activeTabsInPaneOrder: r.panes.getActiveTabsInPaneOrder(),
    isCandidateEligible: I => {
      if (I === i.header.id) return !0;
      const A = s.getAgentHeader(I);
      return A !== void 0 && STc({
        glassProjectsEnabled: o,
        panelHeader: i.header,
        panelComposerId: i.composerDataHandle.composerId,
        subagentFollowupsEnabled: a,
        targetHeader: A
      });
    }
  }) : void 0, e[4] = s, e[5] = n, e[6] = o, e[7] = i.composerDataHandle.composerId, e[8] = i.header, e[9] = a, e[10] = r.panes, e[11] = h) : h = e[11];
  const p = h;
  let f;
  e[12] !== n || e[13] !== r.panes ? (f = () => n && GiT(r.panes.getActiveTabsInPaneOrder()), e[12] = n, e[13] = r.panes, e[14] = f) : f = e[14];
  const g = f,
    _ = fL_(d, p, p),
    b = fL_(d, g, g),
    y = ViT({
      editorPanelFullscreen: n,
      hasVisibleConversation: b,
      fullscreenCandidateId: _,
      projectCandidateId: c
    }),
    S = y === i.header.id ? void 0 : y,
    k = tq(S);
  if (y === void 0 || y === i.header.id || k.kind !== "ready") return i;
  const w = k.agentReference;
  if (_ !== void 0) {
    let I;
    return e[15] !== o || e[16] !== i || e[17] !== a || e[18] !== w ? (I = STc({
      glassProjectsEnabled: o,
      panelHeader: i.header,
      panelComposerId: i.composerDataHandle.composerId,
      subagentFollowupsEnabled: a,
      targetHeader: w.header
    }) ? w : i, e[15] = o, e[16] = i, e[17] = a, e[18] = w, e[19] = I) : I = e[19], I;
  }
  let T;
  return e[20] !== o || e[21] !== i || e[22] !== w ? (T = YiT({
    glassProjectsEnabled: o,
    tileHeader: w.header,
    projectHeader: i.header,
    projectComposerId: i.composerDataHandle.composerId
  }) ? w : i, e[20] = o, e[21] = i, e[22] = w, e[23] = T) : T = e[23], T;
}
function z8s() {
  const {
    messageTargetAgentReference: t,
    resolvedAgentReference: e
  } = _f();
  return t ?? e;
}
var X$i = L({
  "use-editor-panel-message-target.react.js"() {
    "use strict";

    E(), ul(), pu(), IL(), N6s(), Yn(), ZR_(), M6s(), mee(), Xg();
  }
});
import { c as gL_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as a6, useEffect as tin, useMemo as Lht, useRef as Q$i, useState as IBn } from "./react-runtime/react/esm-index-production.js";
function lxc(t) {
  return t.fileStageState === "staged" ? "staged" : t.fileStageState === "unstaged" ? "unstaged" : t.fileStageState === "partial" ? "uncommitted" : t.fallbackScope;
}
function ImT(t) {
  const e = t.getCurrentBranch(),
    n = t.getBaseBranch();
  return {
    currentBranch: e,
    baseBranch: n,
    isOnDefaultBranch: Ezv(e, n)
  };
}
function xmT(t, e) {
  return t.currentBranch === e.currentBranch && t.baseBranch === e.baseBranch && t.isOnDefaultBranch === e.isOnDefaultBranch;
}
function AmT(t) {
  const e = gL_(3);
  let n;
  e[0] !== t ? (n = () => ImT(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    isEqual: xmT
  }, e[2] = r) : r = e[2], Lp(t.onDidChangeBranchContext, i, r);
}
function vL_(t) {
  return t.activeRequestId === t.requestId && t.currentSubmodulePath === t.subPath;
}
function _L_(t) {
  return t.activeRequestId === t.requestId && t.currentSubmodulePath === t.requestedSubmodulePath;
}
function bL_(t) {
  return t.activeRequestId === t.requestId;
}
function RmT(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r === void 0 || r.additions !== i.additions || r.deletions !== i.deletions) return !1;
  }
  return !0;
}
function PmT(t) {
  const e = gL_(10);
  let n;
  e[0] !== t ? (n = {
    service: t,
    scope: "unstaged"
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = rFn(n);
  let r;
  e[2] !== t ? (r = {
    service: t,
    scope: "staged"
  }, e[2] = t, e[3] = r) : r = e[3];
  const s = rFn(r);
  let o;
  e[4] !== t ? (o = {
    service: t,
    scope: "committed"
  }, e[4] = t, e[5] = o) : o = e[5];
  const a = rFn(o);
  let l;
  return e[6] !== a || e[7] !== s || e[8] !== i ? (l = {
    activeScope: yL_,
    activeSnapshot: i,
    unstagedSnapshot: i,
    stagedSnapshot: s,
    committedSnapshot: a
  }, e[6] = a, e[7] = s, e[8] = i, e[9] = l) : l = e[9], l;
}