iya = re([C(0, Mi), C(1, ei), C(2, ql), C(3, xa), C(4, RJt), C(5, zr), C(6, Ed), C(7, Vk), C(8, BR), C(9, Jd), C(10, nr), C(11, Ko), C(12, Xs), C(13, pi), C(14, ec), C(15, oP), C(16, oE), C(17, wt), C(18, _n), C(19, Wn), C(20, mL), C(21, Yo), C(22, yp), C(23, Ua)], iya), un(U8, iya, 1), xi.registerCommand("workbench.action.devGetConfiguredHookStepsForTesting", e => e.get(U8).getAllConfiguredHooks().map(n => n.step)), I(), Fo(), xo(), qn(), hi(), Uu(), ni(), Wi(), wi(), tr(), ul(), Ks(), Tu(), ms();
var YqS = "cursor.hooks.initializeUserHooks",
  XqS = class extends vt {
    constructor() {
      super({
        id: YqS,
        title: {
          value: "Initialize user level hooks",
          original: "Initialize user level hooks"
        },
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(pi),
        n = e.get(ql),
        i = e.get(Mi),
        r = e.get(xa),
        s = e.get(Wn),
        o = e.get(RJt);
      try {
        const a = await n.userHome(),
          c = r.extUri.joinPath(a, ".cursor"),
          l = r.extUri.joinPath(c, "hooks"),
          u = r.extUri.joinPath(c, "hooks.json"),
          h = r.extUri.joinPath(l, "beforePromptSubmit.sh");
        let p = !1;
        if ((await i.exists(l)) || (await i.createFolder(l), p = !0), !(await i.exists(h)) && (await i.writeFile(h, Ai.fromString(`#!/bin/sh
set -e
# Read JSON payload from stdin and log it
payload=$(cat)
echo "$(date -u +"%Y-%m-%dT%H:%M:%SZ") beforeSubmitPrompt" >> /tmp/agent.log
echo "$payload" >> /tmp/agent.log
# Return an empty JSON object (valid response)
echo "{}"
`)), !Ho)) try {
          const {
            sessionId: f
          } = await o.createSession({
            cwd: l.fsPath
          });
          let v = null,
            b = "";
          const y = o.onEvent(f, w => {
            w.type === "stderr" && (b += w.data), w.type === "exit" && (v = w.code);
          });
          try {
            await o.execute(f, `chmod +x ${h.fsPath}`, {
              interactive: !1
            }), await new Promise(w => {
              const E = () => v !== null ? w() : setTimeout(E, 10);
              E();
            }), v !== 0 && t.warn(`Created hook script but failed to chmod +x (exit ${v}): ${b}`);
          } finally {
            y.dispose();
            try {
              await o.disposeSession(f);
            } catch {}
          }
        } catch (f) {
          t.warn(`Created hook script but failed to chmod +x: ${String(f)}`);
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
          await i.writeFile(u, Ai.fromString(f));
        }
        if (p && l.scheme === ft.file) try {
          await s.executeCommand("revealFileInOS", l);
        } catch {}
        t.notify({
          severity: _i.Info,
          message: `User hooks initialized at ${u.fsPath}`
        }), await s.executeCommand(cR, "hooks");
      } catch (a) {
        t.notify({
          severity: _i.Error,
          message: `Failed to initialize user hooks: ${a?.message ?? String(a)}`
        });
      }
    }
  },
  PKn = class {
    constructor(e) {
      this.experimentService = e, Ye(XqS);
    }
  };
PKn.ID = "workbench.contrib.cursorHooksActions", PKn = re([C(0, zr)], PKn), ls(PKn.ID, PKn, ds.BlockStartup), I(), W2(), W2(), we(), Xn(), ms(), wo(), Tp();
var LKn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._pluginsProviderService = e, this._cursorAuthenticationService = t, this._logService = n, this._metricsService = i, this._claudeImportTriggered = !1, this._claudeImportInFlight = !1, this._cursorAuthenticationService.isAuthenticated() && this._maybeImportClaudeMarketplaces("boot");
    const r = s => {
      s && this._maybeImportClaudeMarketplaces("login");
    };
    this._cursorAuthenticationService.addLoginChangedListener(r), this._register(en(() => this._cursorAuthenticationService.removeLoginChangedListener(r)));
  }
  async _maybeImportClaudeMarketplaces(e) {
    if (this._claudeImportTriggered || this._claudeImportInFlight) return;
    this._claudeImportInFlight = !0;
    const t = {
      reason: e
    };
    let n,
      i = !1;
    try {
      this._claudeImportTriggered = !0, n = performance.now();
      const r = await this._pluginsProviderService.importClaudeMarketplaces();
      i = !0, this._metricsService.increment({
        stat: "marketplace.importClaudeMarketplaces.success",
        tags: t
      }), this._logService.info(`[CursorPluginsStartup] Claude marketplace import (${e}): discovered=${r.discovered}, registered=${r.registered}, failed=${r.failed}`);
    } catch (r) {
      n !== void 0 && this._metricsService.increment({
        stat: "marketplace.importClaudeMarketplaces.error",
        tags: t
      }), this._logService.warn("[CursorPluginsStartup] Claude marketplace import failed", r);
    } finally {
      n !== void 0 && this._metricsService.distribution({
        stat: "marketplace.importClaudeMarketplaces.duration",
        value: performance.now() - n,
        tags: {
          ...t,
          success: String(i)
        }
      }), this._claudeImportInFlight = !1;
    }
  }
};
LKn.ID = "workbench.contrib.cursorPluginsStartup", LKn = re([C(0, mL), C(1, Xs), C(2, Gn), C(3, yp)], LKn), ls(LKn.ID, LKn, ds.Eventually), I(), I(), Fo(), Qt(), Uu(), ni(), Wi(), nt(), tr(), ul(), di(), pT(), Xte(), I(), Ls();
function ZqS(e) {
  const t = {
      description: "",
      globs: "",
      alwaysApply: !1,
      attachToBackgroundAgents: !1,
      "metadata.environments": [],
      "metadata.disabledEnvironments": []
    },
    n = ry(e);
  let i = null,
    r = null;
  for (const s of n) {
    const o = s.trim();
    if (!o || o.startsWith("#")) continue;
    const a = s.match(/^\s+-\s+(.*)$/);
    if (a && r) {
      let p = a[1].trim();
      (p.startsWith('"') && p.endsWith('"') || p.startsWith("'") && p.endsWith("'")) && (p = p.slice(1, -1));
      const g = t[r];
      Array.isArray(g) && g.push(p);
      continue;
    }
    const c = s.startsWith("  ") || s.startsWith("	");
    if (i && c) {
      const p = o.indexOf(":");
      if (p === -1) continue;
      const g = o.slice(0, p).trim(),
        f = o.slice(p + 1).trim(),
        v = `${i}.${g}`;
      f === "" ? (v === "metadata.environments" || v === "metadata.disabledEnvironments") && (t[v] = [], r = v) : (v === "metadata.environments" || v === "metadata.disabledEnvironments") && (t[v] = f.split(",").map(b => b.trim()).filter(Boolean), r = null);
      continue;
    }
    i = null, r = null;
    const l = o.indexOf(":");
    if (l === -1) continue;
    const u = o.slice(0, l).trim(),
      h = o.slice(l + 1).trim();
    if (h === "" && u === "metadata") {
      i = u;
      continue;
    }
    u && h && (u === "alwaysApply" || u === "attachToBackgroundAgents" ? t[u] = h === "true" : (u === "description" || u === "globs") && (t[u] = h));
  }
  return t;
}
$i();
var QqS = class extends vt {
  constructor() {
    super({
      id: "cursor.rules.convertLegacyAgentAppliedRules",
      title: {
        value: "Convert Legacy Agent Applied Rules",
        original: "Convert Legacy Agent Applied Rules"
      },
      category: Kn.Cursor,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(pi),
      n = e.get(ei),
      i = e.get(Mi),
      r = e.get(xa),
      s = e.get(wt),
      o = e.get(AZ),
      a = e.get(hn),
      c = n.getWorkspace().folders;
    if (c.length === 0) {
      t.notify({
        severity: _i.Warning,
        message: "No workspace folders are open."
      });
      return;
    }
    let l = 0,
      u = 0,
      h,
      p = 0;
    const g = s.createInstance(rz);
    for (const f of c) {
      const v = ["**/.cursor/rules/**/*.mdc"],
        b = g.file([f], {
          _reason: "convertLegacyAgentAppliedRules",
          includePattern: v
        });
      b.numThreads = 1;
      const y = new Map();
      try {
        const E = (await o.fileSearch(b)).results;
        for (const x of E) {
          const A = x.resource;
          try {
            const L = (await i.readFile(A)).value.toString().split("---").filter(Boolean);
            if (L.length < 2) {
              u++;
              continue;
            }
            const O = L[0].trim(),
              F = L.slice(1).join("---").trim(),
              H = ZqS(O),
              B = (H.description ?? "").trim();
            if (!B) {
              u++;
              continue;
            }
            const G = !!(H.globs && H.globs.trim()),
              j = !!H.alwaysApply;
            if (G || j) {
              u++;
              continue;
            }
            if (!A.path.endsWith(".mdc")) {
              u++;
              continue;
            }
            const q = `${A.path.slice(0, -4)}.md`,
              z = Ae.from({
                scheme: A.scheme,
                authority: A.authority,
                path: q,
                query: A.query,
                fragment: A.fragment
              });
            await i.writeFile(z, Ai.fromString(F + (F.endsWith(`
`) ? "" : `
`)));
            try {
              await i.del(A, {
                recursive: !1,
                useTrash: !1,
                atomic: !1
              });
            } catch {}
            const Y = A.path.substring(f.uri.path.length),
              X = Y.indexOf("/.cursor/rules/");
            let K = "";
            if (X > -1) {
              const ne = Y.substring(0, X);
              K = ne.startsWith("/") ? ne.substring(1) : ne;
            }
            const Q = K ? r.extUri.joinPath(f.uri, K, ".cursor", "rules") : r.extUri.joinPath(f.uri, ".cursor", "rules"),
              te = Q.path,
              ee = y.get(te) ?? {
                dirUri: Q,
                entries: []
              };
            ee.entries.push({
              description: B,
              mdUri: z
            }), y.set(te, ee), l++;
          } catch {
            u++;
          }
        }
      } catch (w) {
        t.notify({
          severity: _i.Error,
          message: `Failed to search for legacy rules in '${f.name}': ${String(w)}`
        });
        continue;
      }
      if (y.size > 0) for (const {
        dirUri: w,
        entries: E
      } of y.values()) {
        try {
          (await i.exists(w)) || (await i.createFolder(w));
        } catch (D) {
          t.notify({
            severity: _i.Error,
            message: `Failed to ensure rules directory '${r.extUri.relativePath(f.uri, w) ?? w.path}' for '${f.name}': ${String(D)}`
          });
          continue;
        }
        const A = `---
alwaysApply: true
---
This file contains a list of helpful information and context that the agent can reference when working in this codebase. Each entry provides specific guidance or rules for different aspects of the project. You can read these files using the readFile tool if the users prompt seems related.

${E.sort((D, L) => D.description.localeCompare(L.description)).map(D => {
            const L = r.extUri.relativePath(w, D.mdUri),
              O = L && L.length > 0 ? `./${L}` : `./${D.mdUri.path.substring(f.uri.path.length).replace(/^\//, "")}`;
            return `- [${D.description}](${O})`;
          }).join(`
`)}
`,
          M = r.extUri.joinPath(w, "rules-index.mdc");
        try {
          await i.writeFile(M, Ai.fromString(A)), p++, h || (h = M);
        } catch (D) {
          const L = r.extUri.relativePath(f.uri, w) ?? w.path;
          t.notify({
            severity: _i.Error,
            message: `Failed to write rules-index.mdc for '${L}' in '${f.name}': ${String(D)}`
          });
        }
      }
    }
    if (t.notify({
      severity: _i.Info,
      message: `Converted ${l} rule(s). Skipped ${u}. Updated ${p} table(s) of contents across rules directories.`
    }), h) try {
      await a.openEditor({
        resource: h,
        options: {
          pinned: !0
        }
      });
    } catch {}
  }
};
Ye(QqS), I(), I(), gn(), Ct(), we(), Mn(), Na(), em(), ap(), wo(), sz(), EHh(), $1t();
var JqS = "[push_req_context]";
function ezS(e, t) {
  return e === t ? !0 : e === void 0 || t === void 0 ? !1 : e.relativeWorkspacePath === t.relativeWorkspacePath && e.repoName === t.repoName && e.repoOwner === t.repoOwner && e.isTracked === t.isTracked && e.isLocal === t.isLocal && e.numFiles === t.numFiles && e.orthogonalTransformSeed === t.orthogonalTransformSeed && e.pathEncryptionKey === t.pathEncryptionKey;
}
var rya = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.repositoryService = e, this.cursorAuthenticationService = t, this.reactiveStorageService = n, this.structuredLogService = r, this.telemetryService = s, this._onDidChangeCodebaseReference = this._register(new be()), this.onDidChangeCodebaseReference = this._onDidChangeCodebaseReference.event, this.refreshDelayer = this._register(new qO(50)), this.refreshGeneration = 0, this._firstRefreshBarrier = new L3(), this.firstRefreshStartedAt = performance.now(), this.hasLoggedFirstRefreshCompletion = !1, this.pushRequestContextEnabled = i.getPushRequestContextEnabled(), this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), this.cursorAuthenticationService.getAccessToken().then(o => {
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
        c = this.lastSeenAuthId !== void 0 && this.lastSeenAuthId !== a;
      this.lastSeenAuthId = a, c && (this.invalidate("accessToken"), this.scheduleRefresh("accessToken"));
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
  invalidate(e) {
    this.refreshGeneration += 1, this.setCodebaseReference(void 0);
  }
  scheduleRefresh(e) {
    const t = this.refreshGeneration;
    this.refreshDelayer.trigger(async () => {
      await this.refreshNow(t);
    });
  }
  async waitForFirstRefresh() {
    await this._firstRefreshBarrier.wait();
  }
  logFirstSuccessfulRefreshCompletion() {
    !this.pushRequestContextEnabled || this.hasLoggedFirstRefreshCompletion || (this.hasLoggedFirstRefreshCompletion = !0, this.structuredLogService.info("agent_exec", `${JqS} First request-context cache warm completed`, {
      vscodeSessionId: this.telemetryService.sessionId,
      cacheName: "codebaseReference",
      latencyMs: performance.now() - this.firstRefreshStartedAt,
      codebaseReferenceAvailable: this.currentCodebaseReference !== void 0
    }));
  }
  async refreshNow(e) {
    try {
      const t = await this.computeCodebaseReference();
      if (e !== this.refreshGeneration) return this.currentCodebaseReference;
      this.setCodebaseReference(t), this.logFirstSuccessfulRefreshCompletion();
    } catch {}
    return this._firstRefreshBarrier.open(), this.currentCodebaseReference;
  }
  async computeCodebaseReference() {
    const e = this.repositoryService.indexingProvider;
    if (!e) return;
    const [t, n] = await Promise.all([e.getRepoInfo(), e.getPathEncryptionKey()]);
    if (!(!t || !n)) return {
      relativeWorkspacePath: t.relativeWorkspacePath,
      repoName: t.repoName,
      repoOwner: t.repoOwner,
      isTracked: !1,
      isLocal: !0,
      numFiles: 0,
      orthogonalTransformSeed: t.orthogonalTransformSeed ?? 0,
      pathEncryptionKey: n
    };
  }
  setCodebaseReference(e) {
    ezS(this.currentCodebaseReference, e) || (this.currentCodebaseReference = e, this._onDidChangeCodebaseReference.fire(e));
  }
};
rya = re([C(0, hH), C(1, Xs), C(2, Co), C(3, Iit), C(4, Yh), C(5, jh)], rya), un(X2o, rya, 0), I(), ro(), hm(), dn(), LZi(), Vn(), DN(), ms(), jr(), vR(), Na(), wo(), jsr();
var tzS = 500,
  nzS = 10 * 6e4,
  izS = "cursor/glass.firstLaunchSplashShown";
function rzS(e) {
  const t = e.get(izS, -1);
  if (t === void 0) return !1;
  try {
    return JSON.parse(t) === !0;
  } catch {
    return !1;
  }
}
var NKn = class {
  constructor(e, t, n, i, r, s, o) {
    this.contextKeyService = e, this.environmentService = t, this.uiOverlayService = n, this.reactiveStorageService = i, this.cursorAuthenticationService = r, this.storageService = s, this.localModeDataImportService = o, Dc.localMode && (this.environmentService.skipOnboarding || this.maybeShowAfterOnboarding());
  }
  async maybeShowAfterOnboarding() {
    const e = Date.now() + nzS;
    for (; Date.now() < e && !this.isReadyToShowLocalAgentConfigurationModal();) await new Promise(i => rn.setTimeout(i, tzS));
    if (!this.isReadyToShowLocalAgentConfigurationModal()) return;
    const t = await this.localModeDataImportService.getAvailability();
    (!VF_({
      reactiveStorageService: this.reactiveStorageService,
      cursorAuthenticationService: this.cursorAuthenticationService
    }) || t.kind === "error") && this.uiOverlayService.showLocalAgentConfigurationModal();
  }
  isReadyToShowLocalAgentConfigurationModal() {
    return !(this.contextKeyService.getContextKeyValue(pqt) === !0 || !this.cursorAuthenticationService.isAuthenticated() || !this.cursorAuthenticationService.hasResolvedTeamMembership() || this.environmentService.isGlass === !0 && !rzS(this.storageService));
  }
};
NKn.ID = "workbench.contrib.localAgentConfiguration", NKn = re([C(0, Tn), C(1, nr), C(2, m1), C(3, Co), C(4, Xs), C(5, _n), C(6, PZi)], NKn), ls(NKn.ID, NKn, ds.AfterRestored), I(), I(), Mn(), O4n();
var szS = class {
  constructor() {
    this._agentSkills = [], this._hasAgentSkillsSnapshot = !1;
  }
  async updateAgentSkills(e) {
    this._agentSkills = e, this._hasAgentSkillsSnapshot = !0;
  }
  getAgentSkills() {
    return this._agentSkills;
  }
  hasAgentSkillsSnapshot() {
    return this._hasAgentSkillsSnapshot;
  }
};
un(nYt, szS, 1), I(), I(), gn(), we(), Mn(), em(), ap(), Z2o();
var I1r = "[push_req_context]",
  sya = class extends Ee {
    constructor(e, t) {
      super(), this.structuredLogService = e, this.telemetryService = t, this.hasLoggedFirstGitStatusAvailability = !1, this.hasLoggedFirstSnapshot = !1, this._firstRefreshBarrier = new L3();
    }
    notifyGrepProviderChanged(e) {
      this.beginNewSnapshotGeneration(), e || this._firstRefreshBarrier.open(), this.structuredLogService.info("agent_exec", `${I1r} Tracked state provider changed`, this.getLogMetadata({
        providerRegistered: e
      }));
    }
    resetTrackedStateSnapshot() {
      this.beginNewSnapshotGeneration(), this.structuredLogService.info("agent_exec", `${I1r} Tracked state snapshot reset`, this.getLogMetadata());
    }
    updateTrackedStateSnapshot(e) {
      this.cachedState = e ?? void 0, this.maybeLogFirstSnapshot(e), this._firstRefreshBarrier.open(), this.maybeLogFirstGitStatusAvailability(e);
    }
    async waitForFirstRefresh() {
      await this._firstRefreshBarrier.wait();
    }
    getTrackedState(e) {
      if (!this.cachedState) return;
      if (!e || e.length === 0) return this.cachedState;
      const t = {};
      for (const n of e) {
        const i = this.cachedState[n];
        i !== void 0 && (t[n] = i);
      }
      return t;
    }
    beginNewSnapshotGeneration() {
      this.cachedState = void 0, this.firstGitStatusWaitStartedAt = performance.now(), this.hasLoggedFirstGitStatusAvailability = !1, this.hasLoggedFirstSnapshot = !1, this._firstRefreshBarrier.open(), this._firstRefreshBarrier = new L3();
    }
    maybeLogFirstGitStatusAvailability(e) {
      if (this.hasLoggedFirstGitStatusAvailability || !e || this.firstGitStatusWaitStartedAt === void 0) return;
      const t = Object.values(e).filter(n => n.gitStatus !== void 0).length;
      t !== 0 && (this.hasLoggedFirstGitStatusAvailability = !0, this.structuredLogService.info("agent_exec", `${I1r} First tracked state gitStatus became available`, this.getLogMetadata({
        latencyMs: performance.now() - this.firstGitStatusWaitStartedAt,
        rootsWithGitStatus: t,
        returnedRootCount: Object.keys(e).length
      })));
    }
    maybeLogFirstSnapshot(e) {
      if (this.hasLoggedFirstSnapshot || this.firstGitStatusWaitStartedAt === void 0) return;
      this.hasLoggedFirstSnapshot = !0;
      const t = e ? Object.values(e).filter(n => n.gitStatus !== void 0).length : 0;
      this.structuredLogService.info("agent_exec", `${I1r} First tracked state snapshot received by workbench`, this.getLogMetadata({
        latencyMs: performance.now() - this.firstGitStatusWaitStartedAt,
        snapshotAvailable: e !== null,
        returnedRootCount: e ? Object.keys(e).length : 0,
        rootsWithGitStatus: t
      }));
    }
    getLogMetadata(e = {}) {
      return {
        vscodeSessionId: this.telemetryService.sessionId,
        cachedStatePresent: this.cachedState !== void 0,
        cachedRootCount: this.cachedState ? Object.keys(this.cachedState).length : 0,
        ...e
      };
    }
  };
sya = re([C(0, Yh), C(1, jh)], sya), un(ior, sya, 1), I(), Mn(), un(UHp, ixy, 1, 1), I(), Hr(), we(), hi(), Ir(), Qt(), Cc(), ut(), ni(), wi(), M8(), dn(), sf(), nt(), xu(), di(), DXt(), ms(), Id(), UA(), I(), zo(), Qt(), VD(), Gl(), El(), ut(), tc(), QS(), wi(), pr(), _h(), Cc(), ni(), ao(), nvt(), dn(), ob();
var MGe = class extends dr {
  constructor(e, t, n, i, r, s) {
    super(e, t), this.modelService = n, this.languageService = i, this.quickInputService = r, this.preferencesService = s;
  }
  async run() {
    const t = this.languageService.getSortedRegisteredLanguageNames().map(({
      languageName: n,
      languageId: i
    }) => {
      const r = k(8570, null, i);
      let s;
      const o = this.languageService.getExtensions(i);
      if (o.length) s = Ae.file(o[0]);else {
        const a = this.languageService.getFilenames(i);
        a.length && (s = Ae.file(a[0]));
      }
      return {
        label: n,
        iconClasses: w1(this.modelService, this.languageService, s),
        description: r
      };
    });
    await this.quickInputService.pick(t, {
      placeHolder: k(8571, null)
    }).then(n => {
      if (n) {
        const i = this.languageService.getLanguageIdByLanguageName(n.label);
        if (typeof i == "string") return this.preferencesService.openLanguageSpecificSettings(i);
      }
    });
  }
};
MGe.ID = "workbench.action.configureLanguageBasedSettings", MGe.LABEL = De(8572, "Configure Language Specific Settings..."), MGe = re([C(2, yc), C(3, gc), C(4, Vs), C(5, sg)], MGe), xi.registerCommand({
  id: "_getAllSettings",
  handler: () => yn.as(gu.Configuration).getConfigurationProperties()
}), xi.registerCommand("_getAllCommands", function (e, t) {
  const n = e.get(Yr),
    i = e.get(Tn),
    r = [];
  for (const s of YC.getEditorActions()) {
    const o = n.lookupKeybinding(s.id);
    t && !i.contextMatchesRules(s.precondition) || r.push({
      command: s.id,
      label: s.label,
      description: ekn(s.metadata?.description) ? s.metadata.description.value : s.metadata?.description,
      precondition: s.precondition?.serialize(),
      keybinding: o?.getLabel() ?? "Not set"
    });
  }
  for (const s of Fn.getMenuItems(Le.CommandPalette)) if ($Ce(s)) {
    if (t && !i.contextMatchesRules(s.when)) continue;
    const o = typeof s.command.title == "string" ? s.command.title : s.command.title.value,
      a = s.command.category ? typeof s.command.category == "string" ? s.command.category : s.command.category.value : void 0,
      c = a ? `${a}: ${o}` : o,
      l = ekn(s.command.metadata?.description) ? s.command.metadata.description.value : s.command.metadata?.description,
      u = n.lookupKeybinding(s.command.id);
    r.push({
      command: s.command.id,
      label: c,
      description: l,
      precondition: s.when?.serialize(),
      keybinding: u?.getLabel() ?? "Not set"
    });
  }
  for (const s of rs.getDefaultKeybindings()) {
    if (t && !i.contextMatchesRules(s.when ?? void 0)) continue;
    const o = n.lookupKeybinding(s.command ?? "");
    o && (r.some(a => a.command === s.command) || r.push({
      command: s.command ?? "",
      label: s.command ?? "",
      keybinding: o?.getLabel() ?? "Not set",
      precondition: s.when?.serialize()
    }));
  }
  return r;
}), I(), Lr(), we(), nt(), di(), I(), Jt(), zo(), gn(), Ct(), we(), lc(), Ui(), Ar(), ya(), rr(), zCe(), Av(), Ih(), ut(), Sn(), _h(), ka(), nt(), W_(), pr(), ul(), SC(), di(), OC(), jr(), QS(), py(), I(), gn(), Lr(), ut(), dn(), nt();
var xCm = vn("preferencesSearchService"),
  ACm = "settings.action.clearSearchResults",
  RCm = "settings.action.showContextMenu",
  ozS = "settings.action.suggestFilters",
  rFe = new Mt("inSettingsEditor", !1),
  MCm = new Mt("inSettingsJSONEditor", !1),
  OKn = new Mt("inSettingsSearch", !1),
  DCm = new Mt("settingsTocRowFocus", !1),
  oya = new Mt("settingRowFocus", !1),
  DB = new Mt("inKeybindings", !1),
  x1r = new Mt("inKeybindingsSearch", !1),
  sFe = new Mt("keybindingFocus", !1),
  FKn = new Mt("whenFocus", !1),
  azS = "keybindings.editor.searchKeybindings",
  PCm = "keybindings.editor.clearSearchResults",
  czS = "keybindings.editor.clearSearchHistory",
  LCm = "keybindings.editor.recordSearchKeys",
  NCm = "keybindings.editor.toggleSortByPrecedence",
  A1r = "keybindings.editor.defineKeybinding",
  OCm = "keybindings.editor.addKeybinding",
  FCm = "keybindings.editor.defineWhenExpression",
  lzS = "keybindings.editor.acceptWhenExpression",
  uzS = "keybindings.editor.rejectWhenExpression",
  BCm = "keybindings.editor.removeKeybinding",
  UCm = "keybindings.editor.resetKeybinding",
  $Cm = "keybindings.editor.copyKeybindingEntry",
  HCm = "keybindings.editor.copyCommandKeybindingEntry",
  WCm = "keybindings.editor.copyCommandTitle",
  GCm = "keybindings.editor.showConflicts",
  dzS = "keybindings.editor.focusKeybindings",
  hzS = "keybindings.editor.showDefaultKeybindings",
  pzS = "keybindings.editor.showUserKeybindings",
  mzS = "keybindings.editor.showExtensionKeybindings",
  fnn = "modified",
  R1r = "ext:",
  mce = "feature:",
  jCm = "id:",
  DGe = "lang:",
  gzS = "tag:",
  vnn = "hasPolicy",
  kRt = "workspaceTrust",
  aya = "requireTrustedWorkspace",
  VCm = !0,
  qCm = !0,
  zCm = 1e3,
  M1r;
async function fzS(e, t) {
  if (qCm && e.isEnabled()) {
    if (M1r) return M1r;
    if (t.extensionRecommendations && t.commonlyUsedSettings) {
      const n = {};
      Object.keys(t.extensionRecommendations).forEach(r => {
        const s = t.extensionRecommendations[r];
        s.onSettingsEditorOpen && (n[r] = s);
      });
      const i = {};
      for (const r in n) {
        const s = r,
          o = t.quality === "stable";
        try {
          const a = await op(e.getExtensions([{
            id: s,
            preRelease: !o
          }], ur.None), zCm);
          if (a?.length === 1) i[r] = a[0];else return;
        } catch {
          return;
        }
      }
      return M1r = {
        settingsEditorRecommendedExtensions: n,
        recommendedExtensionsGalleryInfo: i,
        commonlyUsed: t.commonlyUsedSettings
      }, M1r;
    }
  }
}
function BKn(e, t) {
  const n = e ?? Number.MAX_SAFE_INTEGER,
    i = t ?? Number.MAX_SAFE_INTEGER;
  return n < i ? -1 : n > i ? 1 : 0;
}
var KCm = k(8801, null),
  YCm = k(8802, null),
  D1r = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.editor = e, this.preferencesModel = t, this.preferencesService = n, this.configurationService = i, this.instantiationService = r, this.modelChangeDelayer = new bg(200), this.settingHighlighter = this._register(r.createInstance(uya, e)), this.editSettingActionRenderer = this._register(this.instantiationService.createInstance(lya, this.editor, this.preferencesModel, this.settingHighlighter)), this._register(this.editSettingActionRenderer.onUpdateSetting(({
        key: s,
        value: o,
        source: a
      }) => this.updatePreference(s, o, a))), this._register(this.editor.getModel().onDidChangeContent(() => this.modelChangeDelayer.trigger(() => this.onModelChanged()))), this.unsupportedSettingsRenderer = this._register(r.createInstance(dya, e, t));
    }
    render() {
      this.editSettingActionRenderer.render(this.preferencesModel.settingsGroups, this.associatedPreferencesModel), this.unsupportedSettingsRenderer.render();
    }
    updatePreference(e, t, n) {
      const i = n.overrideOf ? F3t(n.overrideOf.key) : null,
        r = this.preferencesModel.uri;
      this.configurationService.updateValue(e, t, {
        overrideIdentifiers: i,
        resource: r
      }, this.preferencesModel.configurationTarget).then(() => this.onSettingUpdated(n));
    }
    onModelChanged() {
      this.editor.hasModel() && this.render();
    }
    onSettingUpdated(e) {
      this.editor.focus(), e = this.getSetting(e), e && (this.editor.setSelection(e.valueRange), this.settingHighlighter.highlight(e, !0));
    }
    getSetting(e) {
      const {
        key: t,
        overrideOf: n
      } = e;
      if (n) {
        const i = this.getSetting(n);
        for (const r of i.overrides) if (r.key === t) return r;
        return;
      }
      return this.preferencesModel.getPreference(t);
    }
    focusPreference(e) {
      const t = this.getSetting(e);
      t ? (this.settingHighlighter.highlight(t, !0), this.editor.setPosition({
        lineNumber: t.keyRange.startLineNumber,
        column: t.keyRange.startColumn
      })) : this.settingHighlighter.clear(!0);
    }
    clearFocus(e) {
      this.settingHighlighter.clear(!0);
    }
    editPreference(e) {
      const t = this.getSetting(e);
      return !!(t && this.editSettingActionRenderer.activateOnSetting(t));
    }
  };
D1r = re([C(2, sg), C(3, qt), C(4, wt)], D1r);
var cya = class extends D1r {
  constructor(e, t, n, i, r) {
    super(e, t, n, i, r), this.workspaceConfigurationRenderer = this._register(r.createInstance(wRt, e, t));
  }
  render() {
    super.render(), this.workspaceConfigurationRenderer.render();
  }
};
cya = re([C(2, sg), C(3, qt), C(4, wt)], cya);