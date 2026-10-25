function Wn0(t) {
  return {
    modelId: t.experimentalModelId,
    displayName: t.experimentalModelDisplayName ?? t.experimentalModelId
  };
}
function hPf(t, e, n) {
  return !t || !e.modelId ? !1 : n !== !0;
}
function Gn0(t, e) {
  return t && !!e.modelId;
}
function pPf(t) {
  return t.suppressed === !0 ? {
    showToggle: !1,
    isEnabled: !1
  } : {
    showToggle: Gn0(t.gateEnabled, t.catalog),
    isEnabled: hPf(t.gateEnabled, t.catalog, t.optOut)
  };
}
function _vl(t, e, n, i) {
  t.setModelConfigForComposer(e, {
    useExperimentalModelOptOut: n ? !0 : void 0
  }, i);
}
function bRi(t) {
  if (!("useExperimentalModelOptOut" in t)) return t;
  const {
    useExperimentalModelOptOut: e,
    ...n
  } = t;
  return n;
}
function qn0(t, e) {
  if (!hPf(e.gateEnabled, e.catalog, t.useExperimentalModelOptOut) || !e.catalog.modelId) return t;
  const n = e.catalog.modelId;
  return {
    ...t,
    modelName: n,
    selectedModels: [{
      modelId: n,
      parameters: []
    }],
    maxMode: !1
  };
}
var a2n = L({
  "experimentalModelConfig.js"() {
    "use strict";

    E();
  }
});
function mPf(t) {
  const e = t.trim(),
    n = fPf.test(e) ? e : `https://${e}`;
  let i;
  try {
    i = new URL(n);
  } catch {
    return;
  }
  const r = i.hostname.toLowerCase();
  if (r !== "localhost" && r !== "127.0.0.1") return;
  const s = i.pathname.replace(/\.git\/?$/i, "").split("/").filter(Boolean),
    o = s.length === 3 && s[0]?.toLowerCase() === "git",
    a = s.length === 2 && s[0]?.toLowerCase() !== "git";
  if (o && s[1] && s[2]) return {
    owner: s[1],
    name: s[2]
  };
  if (a && s[0] && s[1]) return {
    owner: s[0],
    name: s[1]
  };
}
function FC(t) {
  const e = bvl.get(t);
  if (e !== void 0) return e;
  const n = zn0(t);
  return bvl.set(t, n), n;
}
function zn0(t) {
  const e = t.trim();
  if (e === "") return "";
  const n = mPf(e);
  if (n !== void 0) return `${n.owner}/${n.name}`;
  const i = wbt(e);
  if (i !== void 0) return i;
  try {
    return new URL(e).pathname.slice(1).replace(/\.git$/, "");
  } catch {
    return e.split("/").slice(-2).join("/").replace(/\.git$/, "") || e;
  }
}
function Vn0(t) {
  return wbt(t) === "undefined/undefined";
}
function RF(t, e) {
  if (Kl(t)) return Ta(t.uri);
  if (Eh(t)) {
    const n = e ? st.parse(e) : t.configPath,
      i = Ta(n);
    return i.endsWith(VOe) ? i.slice(0, -VOe.length) : i;
  }
  return "Home";
}
function _b(t) {
  if (!t) return !1;
  let e;
  return Kl(t) ? e = t.uri : Eh(t) && (e = t.configPath), !e || e.scheme !== Mt.vscodeRemote ? !1 : !!v2(e.authority);
}
function bds(t, e = Date.now()) {
  if (!t) return "";
  let n = e - t;
  n < 0 && (n = 0);
  const i = Math.floor(n / 1e3);
  if (i < 3600) return `${Math.max(1, Math.floor(i / 60))}m`;
  if (i < 86400) return `${Math.floor(i / 3600)}h`;
  const r = Math.floor(i / 86400);
  return r < 30 ? `${r}d` : r < 365 ? `${Math.floor(r / 30)}mo` : `${Math.floor(r / 365)}y`;
}
var fPf,
  bvl,
  i1 = L({
    "displayHelpers.js"() {
      "use strict";

      E(), _a(), mp(), hu(), Yi(), Rr(), Sn(), wr(), fPf = /^[a-z][a-z0-9+.-]*:\/\//i, bvl = new Mv(512);
    }
  }),
  yRi,
  yvl,
  gPf = L({
    "lazyLocalAgentEnvironment.js"() {
      "use strict";

      E(), Ve(), Ug(), Nfl(), zd(), yRi = class {
        constructor(t, e) {
          this.inner = t, this.activate = e;
        }
        get value() {
          return this.activate(), this.inner.value;
        }
        onChange(t) {
          return this.activate(), this.inner.onChange(t);
        }
      }, yvl = class extends at {
        constructor(t, e) {
          super(), this._workspaceFactory = t, this._options = e, this._slashMenuItems = new aa([]), this._mcpServers = new aa([]), this._defaultBranches = new aa([]), this._branchOptionsByRepo = new aa([]), this._delegateStore = this._register(new Pt()), this._activated = !1, this._warmRequested = !1;
          const n = () => this._activate();
          this.slashMenuItems = new yRi(this._slashMenuItems, n), this.mcpServers = new yRi(this._mcpServers, n), this.defaultBranches = new yRi(this._defaultBranches, n), this.branchOptionsByRepo = new yRi(this._branchOptionsByRepo, n), this._register(this._workspaceFactory.workspace.onChange(() => this._syncDelegate()));
        }
        _activate() {
          if (this._activated || this._store.isDisposed) return;
          this._activated = !0;
          const t = this._workspaceFactory.load(Oc.Customizations | Oc.Mcp | Oc.Git);
          this._workspaceLoad = t, t.catch(() => {}).finally(() => {
            this._workspaceLoad === t && (this._workspaceLoad = void 0);
          }), this._syncDelegate();
        }
        _syncDelegate() {
          if (this._store.isDisposed || !this._activated) return;
          const t = this._workspaceFactory.workspace.value;
          if (t === this._delegateWorkspace || (this._clearDelegate(), t === void 0)) return;
          const e = {
            object: t,
            dispose() {},
            [Symbol.dispose]() {}
          };
          let n;
          try {
            n = this._options?.createDelegate?.(e) ?? new GAi(e, {
              agentKind: this._options?.agentKind ?? "claude_code"
            });
          } catch (i) {
            this._options?.onDelegateCreationError?.(i);
            return;
          }
          this._delegate = n, this._delegateWorkspace = t, this._delegateStore.add(n), this._delegateStore.add(n.slashMenuItems.onChange(i => this._slashMenuItems.set(i))), this._delegateStore.add(n.mcpServers.onChange(i => this._mcpServers.set(i))), this._delegateStore.add(n.defaultBranches.onChange(i => this._defaultBranches.set(i))), this._delegateStore.add(n.branchOptionsByRepo.onChange(i => this._branchOptionsByRepo.set(i))), this._slashMenuItems.set(n.slashMenuItems.value), this._mcpServers.set(n.mcpServers.value), this._defaultBranches.set(n.defaultBranches.value), this._branchOptionsByRepo.set(n.branchOptionsByRepo.value), this._warmRequested && n.warmSlashMenuCache?.();
        }
        _clearDelegate() {
          this._delegate === void 0 && this._delegateWorkspace === void 0 || (this._delegateStore.clear(), this._delegate = void 0, this._delegateWorkspace = void 0, this._slashMenuItems.set([]), this._mcpServers.set([]), this._defaultBranches.set([]), this._branchOptionsByRepo.set([]));
        }
        dispose() {
          super.dispose(), this._clearDelegate(), this._workspaceLoad = void 0;
        }
        async _waitForPendingWorkspaceLoad() {
          if (this._delegate === void 0 && this._workspaceLoad !== void 0) {
            try {
              await this._workspaceLoad;
            } catch {
              return !1;
            }
            this._syncDelegate();
          }
          return this._delegate !== void 0;
        }
        applySelectionSideEffects(t, e) {
          this._delegate?.applySelectionSideEffects(t, e);
        }
        applySkillSelectionSideEffects(t, e) {
          this._delegate?.applySkillSelectionSideEffects(t, e);
        }
        toggleMcpServer(t, e) {
          this._delegate?.toggleMcpServer(t, e);
        }
        async connectMcpServer(t) {
          this._activate(), await this._waitForPendingWorkspaceLoad();
          const e = this._delegate;
          if (e?.connectMcpServer === void 0) throw new Error("Agent environment is not ready to connect MCP servers");
          return e.connectMcpServer(t);
        }
        async runMcpServerAttentionAction(t) {
          this._activate(), await this._waitForPendingWorkspaceLoad();
          const e = this._delegate;
          if (e?.runMcpServerAttentionAction === void 0) throw new Error("Agent environment is not ready to run MCP actions");
          await e.runMcpServerAttentionAction(t);
        }
        async getMentionItems(t, e, n) {
          return this._activate(), (await this._waitForPendingWorkspaceLoad()) ? this._delegate?.getMentionItems(t, e, n) ?? [] : [];
        }
        async resolvePastChatFirstPrompt(t) {
          if (this._activate(), !!(await this._waitForPendingWorkspaceLoad())) return this._delegate?.resolvePastChatFirstPrompt(t);
        }
        async resolvePastChatTranscript(t) {
          if (this._activate(), !!(await this._waitForPendingWorkspaceLoad())) return this._delegate?.resolvePastChatTranscript?.(t);
        }
        setBranchOptionsQuery(t, e) {
          this._delegate?.setBranchOptionsQuery?.(t, e);
        }
        notifyBranchPickerOpened(t) {
          this._delegate?.notifyBranchPickerOpened(t);
        }
        primeBranchPicker(t) {
          this._delegate?.primeBranchPicker?.(t);
        }
        async loadMoreBranchOptions(t) {
          await this._delegate?.loadMoreBranchOptions?.(t);
        }
        async refreshBranchOptions(t) {
          await this._delegate?.refreshBranchOptions?.(t);
        }
        recordBranchSelection(t, e) {
          this._delegate?.recordBranchSelection?.(t, e);
        }
        warmSlashMenuCache() {
          this._warmRequested = !0, this._activate(), this._delegate?.warmSlashMenuCache?.();
        }
      };
    }
  });
function Kn0(t) {
  return t.replace(/[\u0000-\u001f]/g, " ").trim();
}
var zKt,
  Svl,
  Yn0,
  vPf,
  Xn0,
  _Pf,
  Qn0,
  yds = L({
    "conversationSearchProcess.js"() {
      "use strict";

      E(), za(), zKt = {
        request: "vscode:createConversationSearchProcessConnection",
        response: "vscode:createConversationSearchProcessConnectionResult"
      }, Svl = {
        search: "conversationSearch.search"
      }, Yn0 = 256 * 1024, vPf = 1e4, Xn0 = 512 * 1024, _Pf = `
`, Qn0 = 600 * 1e3;
    }
  });
function Zn0(t, e) {
  const n = t?.trackedGitRepos;
  if (!(!n || n.length === 0)) return n.find(i => i.repoPath === e)?.repoUrl;
}
function Jn0(t) {
  if (!t || t.length === 0) return [];
  const e = [];
  for (const n of t) {
    const i = n1(n.branchName);
    i && e.push({
      branchName: i,
      lastInteractionAt: n.lastInteractionAt
    });
  }
  return e;
}
function ei0(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (i.branchName !== r.branchName || i.lastInteractionAt !== r.lastInteractionAt) return !1;
  }
  return !0;
}
function l2n(t, e) {
  const n = e?.trackedGitRepos ?? [],
    i = t ?? [],
    r = new Map(i.map(l => [l.repoPath, l])),
    s = new Set(),
    o = [],
    a = (l, c, u) => {
      if (s.has(l)) return;
      s.add(l);
      const d = Jn0(u);
      o.push({
        repoPath: l,
        repoUrl: new aa(c),
        activeBranchName: new aa(d[0]?.branchName),
        branches: new aa(d)
      });
    };
  for (const l of n) {
    const c = r.get(l.repoPath);
    a(l.repoPath, l.repoUrl, c?.branches);
  }
  for (const l of i) s.has(l.repoPath) || a(l.repoPath, Zn0(e, l.repoPath), l.branches);
  return o.length === 0 && e?.worktreeInfo?.cursorManagedWorktreeRepoUrl && a("", e.worktreeInfo.cursorManagedWorktreeRepoUrl, void 0), o;
}
function c2n(t, e) {
  const n = new Map((t ?? []).map(o => [o.repoPath, o])),
    i = [];
  let r = !1;
  for (const o of e) {
    const a = n.get(o.repoPath);
    a ? (a.repoUrl.value !== o.repoUrl.value && (a.repoUrl.set(o.repoUrl.value), r = !0), a.activeBranchName.value !== o.activeBranchName.value && a.activeBranchName.set(o.activeBranchName.value), ei0(a.branches.value, o.branches.value) || a.branches.set(o.branches.value), i.push(a)) : i.push(o);
  }
  return t !== void 0 && t.length === i.length && t.every((o, a) => o === i[a]) ? {
    rows: t,
    didReplaceList: !1,
    didUpdateRepoUrls: r
  } : {
    rows: i,
    didReplaceList: !0,
    didUpdateRepoUrls: r
  };
}
function Sds(t) {
  const e = n1(t.activeBranchName),
    n = e ? [{
      branchName: e,
      lastInteractionAt: t.activeBranchLastInteractionAt ?? 0
    }] : [],
    i = new Map();
  for (const s of t.branchesByRepo ?? []) {
    const o = s.repoUrl ? tf(s.repoUrl) : void 0,
      a = n1(s.branchName);
    !o || !a || i.has(o) || i.set(o, {
      branchName: a,
      lastInteractionAt: s.lastInteractionAt ?? t.activeBranchLastInteractionAt ?? 0
    });
  }
  return t.normalizedRepoUrls.filter(s => !Vn0(s)).map((s, o) => {
    const a = i.get(tf(s));
    return {
      repoPath: o === 0 ? t.workspaceRootPath : `${t.workspaceRootPath}#repo-${o}`,
      repoUrl: new aa(s),
      activeBranchName: new aa(a?.branchName ?? (o === 0 ? e : void 0)),
      branches: new aa(a ? [a] : o === 0 ? n : [])
    };
  });
}
function ti0(t, e) {
  if (t.some(i => i.repoUrl.value === e)) return [...t];
  if (t.length === 0) return [{
    repoPath: "",
    repoUrl: new aa(e),
    activeBranchName: new aa(void 0),
    branches: new aa([])
  }];
  const n = t[0];
  return [...t, {
    repoPath: n.repoPath,
    repoUrl: new aa(e),
    activeBranchName: new aa(n.activeBranchName.value),
    branches: new aa(n.branches.value)
  }];
}
function VKt(t, e) {
  return wvl(yPf, t, ii0).subscribe(e);
}
function ni0(t, e) {
  return wvl(SPf, t, ri0).subscribe(e);
}
function kvl(t, e) {
  return wvl(kPf, t, si0).subscribe(e);
}
function ii0(t) {
  return [t.repoUrl, t.activeBranchName, t.branches];
}
function ri0(t) {
  return [t.repoUrl, t.activeBranchName];
}
function si0(t) {
  return [t.repoUrl];
}
function wvl(t, e, n) {
  let i = t.get(e);
  return i || (i = new wPf(e, n), t.set(e, i)), i;
}
function SRi(t) {
  return bPf(t).join(", ");
}
function oi0(t) {
  return bPf(t).join(_Pf);
}
function bPf(t) {
  const e = new Set();
  for (const n of t) {
    const i = Kn0(n.activeBranchName.value ?? "");
    i && e.add(i);
  }
  return [...e];
}
var yPf,
  SPf,
  kPf,
  wPf,
  eme = L({
    "trackedGitRepoHeader.js"() {
      "use strict";

      E(), Ve(), yds(), S_(), i1(), $Et(), Ug(), yPf = new WeakMap(), SPf = new WeakMap(), kPf = new WeakMap(), wPf = class {
        constructor(t, e) {
          this.trackedGitRepos = t, this.selectRowReactives = e, this.callbacks = new Set(), this.subsByRow = nF(new ua()), this.listSub = nF(new ei()), this.teardownVersion = 0, this.emit = () => {
            for (const n of [...this.callbacks]) this.callbacks.has(n) && n.callback();
          };
        }
        subscribe(t) {
          const e = {
            callback: t
          };
          return this.callbacks.add(e), this.teardownVersion++, this.ensureAttached(), {
            dispose: () => {
              this.callbacks.delete(e) && this.scheduleTeardownIfUnused();
            }
          };
        }
        ensureAttached() {
          this.listSub.value || (this.listSub.value = this.trackedGitRepos.onChange(() => {
            this.reconcileRows(), this.emit();
          }), this.reconcileRows());
        }
        scheduleTeardownIfUnused() {
          if (this.callbacks.size > 0) return;
          const t = ++this.teardownVersion;
          queueMicrotask(() => {
            this.callbacks.size > 0 || this.teardownVersion !== t || (this.listSub.clear(), this.subsByRow.clearAndDisposeAll());
          });
        }
        subscribeRow(t) {
          this.subsByRow.set(t, bS(...this.selectRowReactives(t).map(e => e.onChange(this.emit))));
        }
        reconcileRows() {
          const t = new Set(this.trackedGitRepos.value);
          if (t.size === this.subsByRow.size) {
            let e = !0;
            for (const n of t) if (!this.subsByRow.has(n)) {
              e = !1;
              break;
            }
            if (e) return;
          }
          for (const e of t) this.subsByRow.has(e) || this.subscribeRow(e);
          for (const e of [...this.subsByRow.keys()]) t.has(e) || this.subsByRow.deleteAndDispose(e);
        }
      };
    }
  });
async function AG(t, e, n) {
  const i = t.workspace.value;
  if (i !== void 0) return i;
  if (n === void 0) return t.load(e);
  const r = await Xd(t.load(e), n);
  if (r === void 0) throw new Cvl(n);
  return r;
}
function kds(t) {
  return {
    get value() {
      return t.value?.object;
    },
    onChange(e) {
      return t.onChange(n => e(n?.object));
    }
  };
}
function ai0(t, e) {
  const n = t.value?.object;
  return n !== void 0 ? Promise.resolve(n) : new Promise((i, r) => {
    let s = !1,
      o;
    const a = t.onChange(l => {
      s || l === void 0 || (s = !0, clearTimeout(o), a.dispose(), i(l.object));
    });
    o = setTimeout(() => {
      s || (s = !0, a.dispose(), r(new Cvl(e)));
    }, e);
  });
}
var Cvl,
  Eie = L({
    "workspaceRefHelpers.js"() {
      "use strict";

      E(), Xn(), Cvl = class extends Error {
        constructor(t) {
          super(`Timed out resolving the agent workspace after ${t}ms`), this.timeoutMs = t, this.name = "WorkspaceResolutionTimeoutError";
        }
      };
    }
  }),
  tme,
  $ze = L({
    "agentWorkspaceResolutionConstants.js"() {
      "use strict";

      E(), tme = 3e4;
    }
  });
function lN(t) {
  return t === uh;
}
function wds(t) {
  return t.startsWith(TPf);
}
function CPf(t) {
  return t.startsWith(Cds) ? A9t(t.slice(Cds.length)) : !1;
}
function tTe(t) {
  return lN(t) || wds(t) || CPf(t);
}
function GEt() {
  return `${Cds}${crypto.randomUUID()}`;
}
function DQA(t) {
  return t;
}
function NQA(t) {
  return t;
}
function LQA(t) {
  return t;
}
var uh,
  TPf,
  Cds,
  oS = L({
    "draftIds.js"() {
      "use strict";

      E(), ta(), uh = "empty-state-draft", TPf = "tile-draft-", Cds = "draft-";
    }
  });
function u2n({
  text: t,
  richText: e,
  imageCount: n,
  videoCount: i
}) {
  const r = vQa(e)?.trim() || t?.trim() || "";
  if (r.length > 0) return r.split(`
`)[0] ?? r;
  if (n > 0 && i > 0) {
    const s = n === 1 ? "1 image" : `${n} images`,
      o = i === 1 ? "1 video" : `${i} videos`;
    return `${s}, ${o}`;
  }
  if (n === 1) return "Image";
  if (n > 1) return `${n} images`;
  if (i === 1) return "Video";
  if (i > 1) return `${i} videos`;
}
function EPf(t) {
  return t !== void 0 && u2n({
    text: t.text,
    richText: t.richText,
    imageCount: t.context?.selectedImages?.length ?? 0,
    videoCount: t.context?.selectedVideos?.length ?? 0
  }) !== void 0;
}
function IPf(t, e) {
  const n = e.text ?? "";
  t.setData("conversationMap", {}), t.setData("fullConversationHeadersOnly", []), t.setData("status", "none"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0), t.setData("text", n), t.setData("richText", e.richText ?? n), t.setData("context", SS(e.context)), t.setData("submitErrorDetails", e.errorDetails);
}
function Tvl(t) {
  const e = new Map();
  for (const n of t ?? []) {
    const i = cg(n);
    if (i.length === 0) continue;
    const r = tf(i) || i;
    e.has(r) || e.set(r, i);
  }
  return [...e.values()];
}
function li0(t, e, n) {
  const i = Tvl(t.repoUrls);
  return i.length > 0 ? i : Tvl(lle(n.getMetadata(e)));
}
function ci0(t) {
  const e = t.environment.repoUrls?.map(r => cg(r)).filter(r => r.length > 0) ?? [];
  if (e.length > 0) return [...new Set(e)];
  const n = t.environment.logicalEnvironmentRepoConfig?.repos.map(r => cg(r.repoUrl)).filter(r => r.length > 0) ?? [];
  if (n.length > 0) return [...new Set(n)];
  const i = cg(t.environment.id);
  return i ? [i] : [];
}
function Tds(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : wG;
}
async function ui0(t) {
  return `bc-${await oti(`coordinator-worker:${t.managerAgentId}:${t.creationId}`, cJy(kNo))}`;
}
function di0(t, e) {
  if (t.type !== e.type) return !1;
  if (t.type === "existing" && e.type === "existing") return t.environment.id === e.environment.id && t.displayName === e.displayName && Jh(t.repoUrls, e.repoUrls) && Jh(t.glassWorktreePicker, e.glassWorktreePicker);
  if (t.type === "new" && e.type === "new") {
    const {
        privateWorkspaceIdentifier: n,
        ...i
      } = t.environment,
      {
        privateWorkspaceIdentifier: r,
        ...s
      } = e.environment;
    return n?.id === r?.id && Jh(i, s);
  }
  return !1;
}
function hi0(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (i.repoPath !== r.repoPath || i.repoUrl.value !== r.repoUrl.value || i.activeBranchName.value !== r.activeBranchName.value || !Jh(i.branches.value, r.branches.value)) return !1;
  }
  return !0;
}
function pi0(t) {
  const e = st.from({
    scheme: "vscode-remote",
    authority: `background-composer+draft-${t}`,
    path: k8
  });
  return {
    id: `draft-${t}`,
    uri: e
  };
}
function mi0(t, e, n, i) {
  return r => {
    const s = t.instantiationService.invokeFunction(o => ({
      workspacesService: o.get(sN),
      cursorAuthenticationService: o.get(ts),
      productService: o.get(_c),
      aiService: o.get(Ql),
      workspaceFileSearchCache: o.get(rAi),
      storageService: o.get(yi),
      cacheStorageService: o.get(Sls),
      experimentService: o.get(Pr),
      cursorIgnoreService: o.get(NE),
      mcpWellKnownDetectionService: o.get(qCe),
      cursorCommandsService: o.get(TV),
      cloudMcpOAuthLoopbackService: o.get(k4e),
      pathService: o.get(yd),
      fileService: o.get(Vr),
      cloudCatalog: o.get(YAi)
    }));
    return new PKt(r, void 0, {
      workspacesService: s.workspacesService,
      workspaceMetadataService: e,
      workspaceCollectionService: n,
      cursorAuthenticationService: s.cursorAuthenticationService,
      productService: s.productService,
      backgroundComposerClient: s.aiService.backgroundComposerSyncClient,
      workspaceFileSearchCache: s.workspaceFileSearchCache,
      storageService: s.storageService,
      cacheStorageService: s.cacheStorageService,
      experimentService: s.experimentService,
      cursorIgnoreService: s.cursorIgnoreService,
      mcpWellKnownDetectionService: s.mcpWellKnownDetectionService,
      getAgentHeaders: i,
      cursorCommandsService: s.cursorCommandsService,
      cloudMcpOAuthLoopbackService: s.cloudMcpOAuthLoopbackService,
      getHostUserHomeUri: () => s.pathService.userHome({
        preferLocal: !0
      }),
      fileExists: o => s.fileService.exists(o),
      cloudCatalog: s.cloudCatalog
    });
  };
}