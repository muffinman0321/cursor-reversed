yVc = Ae([F(0, Vr), F(1, kr), F(2, yd), F(3, rh), F(4, k3t), F(5, Pr), F(6, Cp), F(7, KT), F(8, SR), F(9, Fh), F(10, cs), F(11, _c), F(12, ts), F(13, $r), F(14, Ec), F(15, LE), F(16, NM), F(17, _n), F(18, yi), F(19, sr), F(20, Gx), F(21, Zr), F(22, Mh), F(23, nd)], yVc), Cn(PV, yVc, 1), us.registerCommand("workbench.action.devGetConfiguredHookStepsForTesting", t => t.get(PV).getAllConfiguredHooks().map(n => n.step)), E(), za(), ba(), Ri(), Yi(), Wm(), ss(), fs(), ds(), Gs(), zp(), bs(), sh(), sa();
var ghI = "cursor.hooks.initializeUserHooks",
  vhI = class extends ln {
    constructor() {
      super({
        id: ghI,
        title: {
          value: "Initialize user level hooks",
          original: "Initialize user level hooks"
        },
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get($r),
        n = t.get(yd),
        i = t.get(Vr),
        r = t.get(rh),
        s = t.get(sr),
        o = t.get(k3t);
      try {
        const a = await n.userHome(),
          l = r.extUri.joinPath(a, ".cursor"),
          c = r.extUri.joinPath(l, "hooks"),
          u = r.extUri.joinPath(l, "hooks.json"),
          d = r.extUri.joinPath(c, "beforePromptSubmit.sh");
        let h = !1;
        if ((await i.exists(c)) || (await i.createFolder(c), h = !0), !(await i.exists(d)) && (await i.writeFile(d, Ar.fromString(`#!/bin/sh
set -e
# Read JSON payload from stdin and log it
payload=$(cat)
echo "$(date -u +"%Y-%m-%dT%H:%M:%SZ") beforeSubmitPrompt" >> /tmp/agent.log
echo "$payload" >> /tmp/agent.log
# Return an empty JSON object (valid response)
echo "{}"
`)), !La)) try {
          const {
            sessionId: f
          } = await o.createSession({
            cwd: c.fsPath
          });
          let g = null,
            _ = "";
          const b = o.onEvent(f, y => {
            y.type === "stderr" && (_ += y.data), y.type === "exit" && (g = y.code);
          });
          try {
            await o.execute(f, `chmod +x ${d.fsPath}`, {
              interactive: !1
            }), await new Promise(y => {
              const S = () => g !== null ? y() : setTimeout(S, 10);
              S();
            }), g !== 0 && e.warn(`Created hook script but failed to chmod +x (exit ${g}): ${_}`);
          } finally {
            b.dispose();
            try {
              await o.disposeSession(f);
            } catch {}
          }
        } catch (f) {
          e.warn(`Created hook script but failed to chmod +x: ${String(f)}`);
        }
        if (!(await i.exists(u))) {
          const f = JSON.stringify({
            version: 1,
            hooks: {
              beforeSubmitPrompt: [{
                command: "./hooks/beforePromptSubmit.sh"
              }]
            }
          }, null, 2) + `
`;
          await i.writeFile(u, Ar.fromString(f));
        }
        if (h && c.scheme === Mt.file) try {
          await s.executeCommand("revealFileInOS", c);
        } catch {}
        e.notify({
          severity: ii.Info,
          message: `User hooks initialized at ${u.fsPath}`
        }), await s.executeCommand(hP, "hooks");
      } catch (a) {
        e.notify({
          severity: ii.Error,
          message: `Failed to initialize user hooks: ${a?.message ?? String(a)}`
        });
      }
    }
  },
  nYi = class {
    constructor(t) {
      this.experimentService = t, Ht(vhI);
    }
  };
nYi.ID = "workbench.contrib.cursorHooksActions", nYi = Ae([F(0, Pr)], nYi), Wo(nYi.ID, nYi, Ho.BlockStartup), E(), yR(), yR(), Ve(), Xi(), sa(), Rs(), rp();
var iYi = class extends at {
  constructor(t, e, n, i) {
    super(), this._pluginsProviderService = t, this._cursorAuthenticationService = e, this._logService = n, this._metricsService = i, this._claudeImportTriggered = !1, this._claudeImportInFlight = !1, this._cursorAuthenticationService.isAuthenticated() && this._maybeImportClaudeMarketplaces("boot");
    const r = s => {
      s && this._maybeImportClaudeMarketplaces("login");
    };
    this._cursorAuthenticationService.addLoginChangedListener(r), this._register(On(() => this._cursorAuthenticationService.removeLoginChangedListener(r)));
  }
  async _maybeImportClaudeMarketplaces(t) {
    if (this._claudeImportTriggered || this._claudeImportInFlight) return;
    this._claudeImportInFlight = !0;
    const e = {
      reason: t
    };
    let n,
      i = !1;
    try {
      this._claudeImportTriggered = !0, n = performance.now();
      const r = await this._pluginsProviderService.importClaudeMarketplaces();
      i = !0, this._metricsService.increment({
        stat: "marketplace.importClaudeMarketplaces.success",
        tags: e
      }), this._logService.info(`[CursorPluginsStartup] Claude marketplace import (${t}): discovered=${r.discovered}, registered=${r.registered}, failed=${r.failed}`);
    } catch (r) {
      n !== void 0 && this._metricsService.increment({
        stat: "marketplace.importClaudeMarketplaces.error",
        tags: e
      }), this._logService.warn("[CursorPluginsStartup] Claude marketplace import failed", r);
    } finally {
      n !== void 0 && this._metricsService.distribution({
        stat: "marketplace.importClaudeMarketplaces.duration",
        value: performance.now() - n,
        tags: {
          ...e,
          success: String(i)
        }
      }), this._claudeImportInFlight = !1;
    }
  }
};
iYi.ID = "workbench.contrib.cursorPluginsStartup", iYi = Ae([F(0, Gx), F(1, ts), F(2, Ni), F(3, Mh)], iYi), Wo(iYi.ID, iYi, Ho.Eventually), E(), E(), za(), Sn(), Wm(), ss(), fs(), kt(), Gs(), zp(), wr(), oN(), w4e(), E(), Da();
function _hI(t) {
  const e = {
      description: "",
      globs: "",
      alwaysApply: !1,
      attachToBackgroundAgents: !1,
      "metadata.environments": [],
      "metadata.disabledEnvironments": []
    },
    n = C0(t);
  let i = null,
    r = null;
  for (const s of n) {
    const o = s.trim();
    if (!o || o.startsWith("#")) continue;
    const a = s.match(/^\s+-\s+(.*)$/);
    if (a && r) {
      let h = a[1].trim();
      (h.startsWith('"') && h.endsWith('"') || h.startsWith("'") && h.endsWith("'")) && (h = h.slice(1, -1));
      const p = e[r];
      Array.isArray(p) && p.push(h);
      continue;
    }
    const l = s.startsWith("  ") || s.startsWith("	");
    if (i && l) {
      const h = o.indexOf(":");
      if (h === -1) continue;
      const p = o.slice(0, h).trim(),
        f = o.slice(h + 1).trim(),
        g = `${i}.${p}`;
      f === "" ? (g === "metadata.environments" || g === "metadata.disabledEnvironments") && (e[g] = [], r = g) : (g === "metadata.environments" || g === "metadata.disabledEnvironments") && (e[g] = f.split(",").map(_ => _.trim()).filter(Boolean), r = null);
      continue;
    }
    i = null, r = null;
    const c = o.indexOf(":");
    if (c === -1) continue;
    const u = o.slice(0, c).trim(),
      d = o.slice(c + 1).trim();
    if (d === "" && u === "metadata") {
      i = u;
      continue;
    }
    u && d && (u === "alwaysApply" || u === "attachToBackgroundAgents" ? e[u] = d === "true" : (u === "description" || u === "globs") && (e[u] = d));
  }
  return e;
}
$o();
var bhI = class extends ln {
  constructor() {
    super({
      id: "cursor.rules.convertLegacyAgentAppliedRules",
      title: {
        value: "Convert Legacy Agent Applied Rules",
        original: "Convert Legacy Agent Applied Rules"
      },
      category: Zi.Cursor,
      f1: !0
    });
  }
  async run(t) {
    const e = t.get($r),
      n = t.get(kr),
      i = t.get(Vr),
      r = t.get(rh),
      s = t.get(_n),
      o = t.get(WCe),
      a = t.get(mr),
      l = n.getWorkspace().folders;
    if (l.length === 0) {
      e.notify({
        severity: ii.Warning,
        message: "No workspace folders are open."
      });
      return;
    }
    let c = 0,
      u = 0,
      d,
      h = 0;
    const p = s.createInstance(GCe);
    for (const f of l) {
      const g = ["**/.cursor/rules/**/*.mdc"],
        _ = p.file([f], {
          _reason: "convertLegacyAgentAppliedRules",
          includePattern: g
        });
      _.numThreads = 1;
      const b = new Map();
      try {
        const S = (await o.fileSearch(_)).results;
        for (const k of S) {
          const w = k.resource;
          try {
            const A = (await i.readFile(w)).value.toString().split("---").filter(Boolean);
            if (A.length < 2) {
              u++;
              continue;
            }
            const P = A[0].trim(),
              M = A.slice(1).join("---").trim(),
              N = _hI(P),
              O = (N.description ?? "").trim();
            if (!O) {
              u++;
              continue;
            }
            const U = !!(N.globs && N.globs.trim()),
              j = !!N.alwaysApply;
            if (U || j) {
              u++;
              continue;
            }
            if (!w.path.endsWith(".mdc")) {
              u++;
              continue;
            }
            const $ = `${w.path.slice(0, -4)}.md`,
              H = st.from({
                scheme: w.scheme,
                authority: w.authority,
                path: $,
                query: w.query,
                fragment: w.fragment
              });
            await i.writeFile(H, Ar.fromString(M + (M.endsWith(`
`) ? "" : `
`)));
            try {
              await i.del(w, {
                recursive: !1,
                useTrash: !1,
                atomic: !1
              });
            } catch {}
            const W = w.path.substring(f.uri.path.length),
              K = W.indexOf("/.cursor/rules/");
            let G = "";
            if (K > -1) {
              const ee = W.substring(0, K);
              G = ee.startsWith("/") ? ee.substring(1) : ee;
            }
            const Y = G ? r.extUri.joinPath(f.uri, G, ".cursor", "rules") : r.extUri.joinPath(f.uri, ".cursor", "rules"),
              Q = Y.path,
              X = b.get(Q) ?? {
                dirUri: Y,
                entries: []
              };
            X.entries.push({
              description: O,
              mdUri: H
            }), b.set(Q, X), c++;
          } catch {
            u++;
          }
        }
      } catch (y) {
        e.notify({
          severity: ii.Error,
          message: `Failed to search for legacy rules in '${f.name}': ${String(y)}`
        });
        continue;
      }
      if (b.size > 0) for (const {
        dirUri: y,
        entries: S
      } of b.values()) {
        try {
          (await i.exists(y)) || (await i.createFolder(y));
        } catch (I) {
          e.notify({
            severity: ii.Error,
            message: `Failed to ensure rules directory '${r.extUri.relativePath(f.uri, y) ?? y.path}' for '${f.name}': ${String(I)}`
          });
          continue;
        }
        const w = `---
alwaysApply: true
---
This file contains a list of helpful information and context that the agent can reference when working in this codebase. Each entry provides specific guidance or rules for different aspects of the project. You can read these files using the readFile tool if the users prompt seems related.

${S.sort((I, A) => I.description.localeCompare(A.description)).map(I => {
            const A = r.extUri.relativePath(y, I.mdUri),
              P = A && A.length > 0 ? `./${A}` : `./${I.mdUri.path.substring(f.uri.path.length).replace(/^\//, "")}`;
            return `- [${I.description}](${P})`;
          }).join(`
`)}
`,
          T = r.extUri.joinPath(y, "rules-index.mdc");
        try {
          await i.writeFile(T, Ar.fromString(w)), h++, d || (d = T);
        } catch (I) {
          const A = r.extUri.relativePath(f.uri, y) ?? y.path;
          e.notify({
            severity: ii.Error,
            message: `Failed to write rules-index.mdc for '${A}' in '${f.name}': ${String(I)}`
          });
        }
      }
    }
    if (e.notify({
      severity: ii.Info,
      message: `Converted ${c} rule(s). Skipped ${u}. Updated ${h} table(s) of contents across rules directories.`
    }), d) try {
      await a.openEditor({
        resource: d,
        options: {
          pinned: !0
        }
      });
    } catch {}
  }
};
Ht(bhI), E(), E(), Xn(), qt(), Ve(), Un(), Ja(), jm(), zv(), Rs(), Gpe(), n9f(), xKt();
var yhI = "[push_req_context]";
function ShI(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.relativeWorkspacePath === e.relativeWorkspacePath && t.repoName === e.repoName && t.repoOwner === e.repoOwner && t.isTracked === e.isTracked && t.isLocal === e.isLocal && t.numFiles === e.numFiles && t.orthogonalTransformSeed === e.orthogonalTransformSeed && t.pathEncryptionKey === e.pathEncryptionKey;
}
var SVc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.repositoryService = t, this.cursorAuthenticationService = e, this.reactiveStorageService = n, this.structuredLogService = r, this.telemetryService = s, this._onDidChangeCodebaseReference = this._register(new Ze()), this.onDidChangeCodebaseReference = this._onDidChangeCodebaseReference.event, this.refreshDelayer = this._register(new lW(50)), this.refreshGeneration = 0, this._firstRefreshBarrier = new b8(), this.firstRefreshStartedAt = performance.now(), this.hasLoggedFirstRefreshCompletion = !1, this.pushRequestContextEnabled = i.getPushRequestContextEnabled(), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this.cursorAuthenticationService.getAccessToken().then(o => {
      this.lastSeenAuthId = o ? this.cursorAuthenticationService.getAuthIdFromToken(o) : void 0;
    }).catch(() => {}), this.scheduleRefresh("startup"), this._register(this.repositoryService.onDidChangeIndexingProvider(() => {
      this.invalidate("indexingProvider"), this.scheduleRefresh("indexingProvider");
    })), this._register(this.repositoryService.onDidChangeIndexingStatus(() => {
      this.currentCodebaseReference === void 0 && this.repositoryService.isIndexedRepository() && this.scheduleRefresh("indexingStatus");
    })), this._register(this.repositoryService.onDidRequestRepoIndex(() => {
      this.invalidate("repoIndexRequest"), this.scheduleRefresh("repoIndexRequest");
    })), this._register(this.repositoryService.onDidRequestRepoInterrupt(() => {
      this.invalidate("repoInterrupt"), this.scheduleRefresh("repoInterrupt");
    })), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(o => {
      const a = o ? this.cursorAuthenticationService.getAuthIdFromToken(o) : void 0,
        l = this.lastSeenAuthId !== void 0 && this.lastSeenAuthId !== a;
      this.lastSeenAuthId = a, l && (this.invalidate("accessToken"), this.scheduleRefresh("accessToken"));
    })), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.backendUrl, () => this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.repoBackendUrl, () => this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.authClientId],
      onChange: () => {
        this.invalidate("cursorCreds"), this.scheduleRefresh("cursorCreds");
      }
    });
  }
  getCodebaseReference() {
    return this.currentCodebaseReference;
  }
  isFirstRefreshComplete() {
    return this._firstRefreshBarrier.isOpen();
  }
  async refresh() {
    return this.refreshNow(this.refreshGeneration);
  }
  invalidate(t) {
    this.refreshGeneration += 1, this.setCodebaseReference(void 0);
  }
  scheduleRefresh(t) {
    const e = this.refreshGeneration;
    this.refreshDelayer.trigger(async () => {
      await this.refreshNow(e);
    });
  }
  async waitForFirstRefresh() {
    await this._firstRefreshBarrier.wait();
  }
  logFirstSuccessfulRefreshCompletion() {
    !this.pushRequestContextEnabled || this.hasLoggedFirstRefreshCompletion || (this.hasLoggedFirstRefreshCompletion = !0, this.structuredLogService.info("agent_exec", `${yhI} First request-context cache warm completed`, {
      vscodeSessionId: this.telemetryService.sessionId,
      cacheName: "codebaseReference",
      latencyMs: performance.now() - this.firstRefreshStartedAt,
      codebaseReferenceAvailable: this.currentCodebaseReference !== void 0
    }));
  }
  async refreshNow(t) {
    try {
      const e = await this.computeCodebaseReference();
      if (t !== this.refreshGeneration) return this.currentCodebaseReference;
      this.setCodebaseReference(e), this.logFirstSuccessfulRefreshCompletion();
    } catch {}
    return this._firstRefreshBarrier.open(), this.currentCodebaseReference;
  }
  async computeCodebaseReference() {
    const t = this.repositoryService.indexingProvider;
    if (!t) return;
    const [e, n] = await Promise.all([t.getRepoInfo(), t.getPathEncryptionKey()]);
    if (!(!e || !n)) return {
      relativeWorkspacePath: e.relativeWorkspacePath,
      repoName: e.repoName,
      repoOwner: e.repoOwner,
      isTracked: !1,
      isLocal: !0,
      numFiles: 0,
      orthogonalTransformSeed: e.orthogonalTransformSeed ?? 0,
      pathEncryptionKey: n
    };
  }
  setCodebaseReference(t) {
    ShI(this.currentCodebaseReference, t) || (this.currentCodebaseReference = t, this._onDidChangeCodebaseReference.fire(t));
  }
};
SVc = Ae([F(0, bie), F(1, ts), F(2, ia), F(3, PEt), F(4, qh), F(5, Ov)], SVc), Cn(oSl, SVc, 0), E(), Ns(), ym(), Vi(), DEi(), er(), j4(), sa(), ao(), Yy(), Ja(), Rs(), Kps();
var khI = 500,
  whI = 10 * 6e4,
  ChI = "cursor/glass.firstLaunchSplashShown";
function ThI(t) {
  const e = t.get(ChI, -1);
  if (e === void 0) return !1;
  try {
    return JSON.parse(e) === !0;
  } catch {
    return !1;
  }
}
var rYi = class {
  constructor(t, e, n, i, r, s, o) {
    this.contextKeyService = t, this.environmentService = e, this.uiOverlayService = n, this.reactiveStorageService = i, this.cursorAuthenticationService = r, this.storageService = s, this.localModeDataImportService = o, Rl.localMode && (this.environmentService.skipOnboarding || this.maybeShowAfterOnboarding());
  }
  async maybeShowAfterOnboarding() {
    const t = Date.now() + whI;
    for (; Date.now() < t && !this.isReadyToShowLocalAgentConfigurationModal();) await new Promise(i => Ut.setTimeout(i, khI));
    if (!this.isReadyToShowLocalAgentConfigurationModal()) return;
    const e = await this.localModeDataImportService.getAvailability();
    (!Jc0({
      reactiveStorageService: this.reactiveStorageService,
      cursorAuthenticationService: this.cursorAuthenticationService
    }) || e.kind === "error") && this.uiOverlayService.showLocalAgentConfigurationModal();
  }
  isReadyToShowLocalAgentConfigurationModal() {
    return !(this.contextKeyService.getContextKeyValue(iAn) === !0 || !this.cursorAuthenticationService.isAuthenticated() || !this.cursorAuthenticationService.hasResolvedTeamMembership() || this.environmentService.isGlass === !0 && !ThI(this.storageService));
  }
};
rYi.ID = "workbench.contrib.localAgentConfiguration", rYi = Ae([F(0, Dr), F(1, cs), F(2, Y_), F(3, ia), F(4, ts), F(5, yi), F(6, MEi)], rYi), Wo(rYi.ID, rYi, Ho.AfterRestored), E(), E(), Un(), L2i();
var EhI = class {
  constructor() {
    this._agentSkills = [], this._hasAgentSkillsSnapshot = !1;
  }
  async updateAgentSkills(t) {
    this._agentSkills = t, this._hasAgentSkillsSnapshot = !0;
  }
  getAgentSkills() {
    return this._agentSkills;
  }
  hasAgentSkillsSnapshot() {
    return this._hasAgentSkillsSnapshot;
  }
};
Cn(aPn, EhI, 1), E(), E(), Xn(), Ve(), Un(), jm(), zv(), aSl();
var NXs = "[push_req_context]",
  kVc = class extends at {
    constructor(t, e) {
      super(), this.structuredLogService = t, this.telemetryService = e, this.hasLoggedFirstGitStatusAvailability = !1, this.hasLoggedFirstSnapshot = !1, this._firstRefreshBarrier = new b8();
    }
    notifyGrepProviderChanged(t) {
      this.beginNewSnapshotGeneration(), t || this._firstRefreshBarrier.open(), this.structuredLogService.info("agent_exec", `${NXs} Tracked state provider changed`, this.getLogMetadata({
        providerRegistered: t
      }));
    }
    resetTrackedStateSnapshot() {
      this.beginNewSnapshotGeneration(), this.structuredLogService.info("agent_exec", `${NXs} Tracked state snapshot reset`, this.getLogMetadata());
    }
    updateTrackedStateSnapshot(t) {
      this.cachedState = t ?? void 0, this.maybeLogFirstSnapshot(t), this._firstRefreshBarrier.open(), this.maybeLogFirstGitStatusAvailability(t);
    }
    async waitForFirstRefresh() {
      await this._firstRefreshBarrier.wait();
    }
    getTrackedState(t) {
      if (!this.cachedState) return;
      if (!t || t.length === 0) return this.cachedState;
      const e = {};
      for (const n of t) {
        const i = this.cachedState[n];
        i !== void 0 && (e[n] = i);
      }
      return e;
    }
    beginNewSnapshotGeneration() {
      this.cachedState = void 0, this.firstGitStatusWaitStartedAt = performance.now(), this.hasLoggedFirstGitStatusAvailability = !1, this.hasLoggedFirstSnapshot = !1, this._firstRefreshBarrier.open(), this._firstRefreshBarrier = new b8();
    }
    maybeLogFirstGitStatusAvailability(t) {
      if (this.hasLoggedFirstGitStatusAvailability || !t || this.firstGitStatusWaitStartedAt === void 0) return;
      const e = Object.values(t).filter(n => n.gitStatus !== void 0).length;
      e !== 0 && (this.hasLoggedFirstGitStatusAvailability = !0, this.structuredLogService.info("agent_exec", `${NXs} First tracked state gitStatus became available`, this.getLogMetadata({
        latencyMs: performance.now() - this.firstGitStatusWaitStartedAt,
        rootsWithGitStatus: e,
        returnedRootCount: Object.keys(t).length
      })));
    }
    maybeLogFirstSnapshot(t) {
      if (this.hasLoggedFirstSnapshot || this.firstGitStatusWaitStartedAt === void 0) return;
      this.hasLoggedFirstSnapshot = !0;
      const e = t ? Object.values(t).filter(n => n.gitStatus !== void 0).length : 0;
      this.structuredLogService.info("agent_exec", `${NXs} First tracked state snapshot received by workbench`, this.getLogMetadata({
        latencyMs: performance.now() - this.firstGitStatusWaitStartedAt,
        snapshotAvailable: t !== null,
        returnedRootCount: t ? Object.keys(t).length : 0,
        rootsWithGitStatus: e
      }));
    }
    getLogMetadata(t = {}) {
      return {
        vscodeSessionId: this.telemetryService.sessionId,
        cachedStatePresent: this.cachedState !== void 0,
        cachedRootCount: this.cachedState ? Object.keys(this.cachedState).length : 0,
        ...t
      };
    }
  };
kVc = Ae([F(0, qh), F(1, Ov)], kVc), Cn(lms, kVc, 1), E(), Sn(), Un(), O_(), Ale(), Bh(), Sxv(), eee(), ire();
var wVc = class {
  constructor(t, e, n) {
    this._projectService = t, this._glassWorkspacesService = e, this._workspaceMetadataService = n;
  }
  async listWorkspaces() {
    const {
        workspaceProjects: t
      } = yxv({
        recentProjects: this._projectService.projects.value,
        recentlyOpenedWorkspaceProjects: this._glassWorkspacesService.recentlyOpenedWorkspaceProjects.value,
        sidebarProjects: this._glassWorkspacesService.sidebarProjects.value,
        removalMarkers: this._glassWorkspacesService.removedProjects.value,
        targetScope: "all",
        workspaceProjectFilter: void 0
      }),
      e = [];
    for (const n of PDw(t)) {
      const i = this._toCatalogEntry(n);
      i !== void 0 && e.push(i);
    }
    return e;
  }
  _toCatalogEntry(t) {
    const e = Ecs(this._workspaceMetadataService, t.workspaceIdentifier, !1);
    if (!(e === void 0 || e.length === 0) && YWf(this._workspaceMetadataService, e) !== void 0) return {
      workspacePaths: e,
      ...(t.sourceRepoRootPath === void 0 ? {} : {
        worktreeMainPath: iR(e7l(t.sourceRepoRootPath, void 0), !0, !1)
      }),
      ...(t.displayPath === void 0 ? {} : {
        displayPath: t.displayPath
      })
    };
  }
};
wVc = Ae([F(0, Qbe), F(1, LP), F(2, tg)], wVc), Cn(aSb, wVc, 1, 1), E(), Oa(), Ve(), Yi(), Eo(), Sn(), Fd(), Lt(), ss(), ds(), yX(), Vi(), A_(), kt(), Xf(), wr(), tDi(), sa(), ug(), fU(), E(), gu(), Sn(), NB(), Ep(), Vp(), Lt(), Gu(), jM(), ds(), To(), Jf(), Fd(), ss(), nu(), T8t(), Vi(), NT();
var imt = class extends rl {
  constructor(t, e, n, i, r, s) {
    super(t, e), this.modelService = n, this.languageService = i, this.quickInputService = r, this.preferencesService = s;
  }
  async run() {
    const e = this.languageService.getSortedRegisteredLanguageNames().map(({
      languageName: n,
      languageId: i
    }) => {
      const r = D(8570, null, i);
      let s;
      const o = this.languageService.getExtensions(i);
      if (o.length) s = st.file(o[0]);else {
        const a = this.languageService.getFilenames(i);
        a.length && (s = st.file(a[0]));
      }
      return {
        label: n,
        iconClasses: gR(this.modelService, this.languageService, s),
        description: r
      };
    });
    await this.quickInputService.pick(e, {
      placeHolder: D(8571, null)
    }).then(n => {
      if (n) {
        const i = this.languageService.getLanguageIdByLanguageName(n.label);
        if (typeof i == "string") return this.preferencesService.openLanguageSpecificSettings(i);
      }
    });
  }
};
imt.ID = "workbench.action.configureLanguageBasedSettings", imt.LABEL = xt(8572, "Configure Language Specific Settings..."), imt = Ae([F(2, ld), F(3, Dh), F(4, Pl), F(5, xy)], imt), us.registerCommand({
  id: "_getAllSettings",
  handler: () => Ui.as(_p.Configuration).getConfigurationProperties()
}), us.registerCommand("_getAllCommands", function (t, e) {
  const n = t.get(Nl),
    i = t.get(Dr),
    r = [];
  for (const s of wW.getEditorActions()) {
    const o = n.lookupKeybinding(s.id);
    e && !i.contextMatchesRules(s.precondition) || r.push({
      command: s.id,
      label: s.label,
      description: $ci(s.metadata?.description) ? s.metadata.description.value : s.metadata?.description,
      precondition: s.precondition?.serialize(),
      keybinding: o?.getLabel() ?? "Not set"
    });
  }
  for (const s of Gi.getMenuItems(Nt.CommandPalette)) if (lnt(s)) {
    if (e && !i.contextMatchesRules(s.when)) continue;
    const o = typeof s.command.title == "string" ? s.command.title : s.command.title.value,
      a = s.command.category ? typeof s.command.category == "string" ? s.command.category : s.command.category.value : void 0,
      l = a ? `${a}: ${o}` : o,
      c = $ci(s.command.metadata?.description) ? s.command.metadata.description.value : s.command.metadata?.description,
      u = n.lookupKeybinding(s.command.id);
    r.push({
      command: s.command.id,
      label: l,
      description: c,
      precondition: s.when?.serialize(),
      keybinding: u?.getLabel() ?? "Not set"
    });
  }
  for (const s of Ga.getDefaultKeybindings()) {
    if (e && !i.contextMatchesRules(s.when ?? void 0)) continue;
    const o = n.lookupKeybinding(s.command ?? "");
    o && (r.some(a => a.command === s.command) || r.push({
      command: s.command ?? "",
      label: s.command ?? "",
      keybinding: o?.getLabel() ?? "Not set",
      precondition: s.when?.serialize()
    }));
  }
  return r;
}), E(), fo(), Ve(), kt(), wr(), E(), qn(), gu(), Xn(), qt(), Ve(), hu(), Rr(), na(), qc(), Js(), n1t(), AC(), Bf(), Lt(), ur(), Jf(), wg(), kt(), oT(), To(), zp(), s2(), wr(), qx(), b6l(), q3g(), ao(), jM(), Rw();
var LXs = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.editor = t, this.preferencesModel = e, this.preferencesService = n, this.configurationService = i, this.instantiationService = r, this.modelChangeDelayer = new OI(200), this.settingHighlighter = this._register(r.createInstance(EVc, t)), this.editSettingActionRenderer = this._register(this.instantiationService.createInstance(TVc, this.editor, this.preferencesModel, this.settingHighlighter)), this._register(this.editSettingActionRenderer.onUpdateSetting(({
      key: s,
      value: o,
      source: a
    }) => this.updatePreference(s, o, a))), this._register(this.editor.getModel().onDidChangeContent(() => this.modelChangeDelayer.trigger(() => this.onModelChanged()))), this.unsupportedSettingsRenderer = this._register(r.createInstance(IVc, t, e));
  }
  render() {
    this.editSettingActionRenderer.render(this.preferencesModel.settingsGroups, this.associatedPreferencesModel), this.unsupportedSettingsRenderer.render();
  }
  updatePreference(t, e, n) {
    const i = n.overrideOf ? Pfn(n.overrideOf.key) : null,
      r = this.preferencesModel.uri;
    this.configurationService.updateValue(t, e, {
      overrideIdentifiers: i,
      resource: r
    }, this.preferencesModel.configurationTarget).then(() => this.onSettingUpdated(n));
  }
  onModelChanged() {
    this.editor.hasModel() && this.render();
  }
  onSettingUpdated(t) {
    this.editor.focus(), t = this.getSetting(t), t && (this.editor.setSelection(t.valueRange), this.settingHighlighter.highlight(t, !0));
  }
  getSetting(t) {
    const {
      key: e,
      overrideOf: n
    } = t;
    if (n) {
      const i = this.getSetting(n);
      for (const r of i.overrides) if (r.key === e) return r;
      return;
    }
    return this.preferencesModel.getPreference(e);
  }
  focusPreference(t) {
    const e = this.getSetting(t);
    e ? (this.settingHighlighter.highlight(e, !0), this.editor.setPosition({
      lineNumber: e.keyRange.startLineNumber,
      column: e.keyRange.startColumn
    })) : this.settingHighlighter.clear(!0);
  }
  clearFocus(t) {
    this.settingHighlighter.clear(!0);
  }
  editPreference(t) {
    const e = this.getSetting(t);
    return !!(e && this.editSettingActionRenderer.activateOnSetting(e));
  }
};
LXs = Ae([F(2, xy), F(3, fi), F(4, _n)], LXs);
var CVc = class extends LXs {
  constructor(t, e, n, i, r) {
    super(t, e, n, i, r), this.workspaceConfigurationRenderer = this._register(r.createInstance(Ksn, t, e));
  }
  render() {
    super.render(), this.workspaceConfigurationRenderer.render();
  }
};
CVc = Ae([F(2, xy), F(3, fi), F(4, _n)], CVc);