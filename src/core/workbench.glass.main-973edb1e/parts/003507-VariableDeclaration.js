var BKi = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._authService = i, this._experimentService = r, this._storageService = s, this._productService = o, this._logService = a, this._lastAuthId = this._authService.getCurrentAuthId(), this._register(sn.filter(t.onDidSendRequest, c => c.origin !== "wakeup")(() => {
      this._recordActivity({
        bypassThrottle: !0
      });
    })), this._register(sn.filter(t.onDidSendRequestForWorkspace, c => c.origin !== "wakeup")(() => {
      this._recordActivity({
        bypassThrottle: !0
      });
    })), l.isGlass || (this._register(e.onWillOpenEditor(({
      groupId: c,
      editor: u
    }) => {
      !n.getGroup(c)?.contains(u) || !$m.getOriginalUri(u, {
        supportSideBySide: Mm.PRIMARY
      }) || this._recordActivity({
        bypassThrottle: !1
      });
    })), this._register(e.onDidEditorsChange(({
      groupId: c,
      event: u
    }) => {
      if (!t7c(u) || !$m.getOriginalUri(u.editor, {
        supportSideBySide: Mm.PRIMARY
      })) return;
      const h = n.getGroup(c);
      if (!h) return;
      const p = u.editor.hasCapability(4) ? "created_tab" : h.isPinned(u.editor) ? "new_tab" : "preview_tab";
      xlI(p) && this._recordActivity({
        bypassThrottle: !1
      });
    }))), this._authService.addLoginChangedListener(c => {
      c ? this._lastAuthId = this._authService.getCurrentAuthId() : (S2b(this._storageService, this._lastAuthId), this._lastAuthId = void 0);
    }), this._register(this._authService.onDidChangeAccessToken(c => {
      const u = c ? this._authService.getAuthIdFromToken(c) : void 0;
      this._lastAuthId && this._lastAuthId !== u && S2b(this._storageService, this._lastAuthId), this._lastAuthId = u;
    })), this._scheduleConfigSync(), this._register(this._experimentService.onDidChangeGates(c => {
      (!c.changedConfigs || c.changedConfigs.has(Aqc)) && this._scheduleConfigSync();
    }));
  }
  _recordActivity(t) {
    const e = Date.now(),
      n = this._productService.version;
    n && wlI(this._storageService, {
      lastActivityTimestampMs: e,
      lastActivityClientVersion: n
    }, {
      authId: this._authService.getCurrentAuthId(),
      nowMs: e,
      bypassThrottle: t.bypassThrottle
    });
  }
  _scheduleConfigSync() {
    this._pendingConfigSync = (this._pendingConfigSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(t => this._logService.warn("[FirstWindowLocalReactivation] Config sync failed", t));
  }
  async _syncConfig() {
    const t = this._experimentService.getDynamicConfig(Aqc, {
        disableExposureLog: !0
      }),
      e = ClI(),
      n = typeof t.inactive_days == "number" && Number.isFinite(t.inactive_days) && t.inactive_days > 0 ? t.inactive_days : e.inactiveDays,
      i = ElI(this._storageService) ?? e.minSupportedClientVersion;
    TlI(this._storageService, {
      localRoutingEnabled: typeof t.local_routing_enabled == "boolean" ? t.local_routing_enabled : e.localRoutingEnabled,
      userRoutingEnabled: typeof t.user_routing_enabled == "boolean" ? t.user_routing_enabled : e.userRoutingEnabled,
      inactiveDays: n,
      minSupportedClientVersion: i
    });
    try {
      await this._storageService.flushStorage(-1);
    } catch (r) {
      this._logService.warn("[FirstWindowLocalReactivation] Failed to flush storage", r);
    }
  }
};
BKi.ID = "workbench.contrib.firstWindowLocalReactivation", BKi = Ae([F(0, Xb), F(1, mr), F(2, wa), F(3, ts), F(4, Pr), F(5, yi), F(6, _c), F(7, Ni), F(8, cs)], BKi), Wo(BKi.ID, BKi, Ho.Eventually), E(), E(), Glt(), cM(), aI(), Ns(), qt(), Ve(), Sn(), sea(), PW(), mYt(), fs(), Un(), Nxn(), wr(), Ss(), jc(), j1(), Rs(), bs(), y_(), E(), Ve(), hu(), Gl(), Sn(), E(), Gl(), Sn(), hu(), $B(), fs();
var Pqc = /^[a-zA-Z]:[\\/]/,
  AlI = 2e3,
  k2b = new Mv(AlI),
  UKi = 2 * _A.MB;
function RlI(t) {
  const e = qN(t);
  return Pqc.test(e) ? e.toLowerCase() : e;
}
function PlI(t, e, n) {
  if (Pqc.test(e) || e.startsWith("/") || e.startsWith("\\")) return st.file(e);
  if (/^[a-zA-Z][\w+\-.]*:/.test(e) && !Pqc.test(e)) try {
    const r = st.parse(e);
    if (r.scheme === "git" && r.query) try {
      const s = JSON.parse(r.query);
      if (typeof s.path == "string") return st.file(s.path);
    } catch {}
    if (r.scheme === "file" || r.scheme.startsWith("vscode-") || r.scheme === "vscode-remote") return r;
    if (r.scheme === "untitled" && r.path) return st.file(r.path);
  } catch {}
  try {
    return t.resolveRelativePath(e);
  } catch {
    try {
      return t.resolveRelativePath(n);
    } catch {
      return;
    }
  }
}
var w2b = class {
  constructor(t, e) {
    this.workspaceContextService = t, this.gitOperationsService = e;
  }
  async gitFileName(t, e) {
    const i = (e ?? ZFe(this.workspaceContextService, t) ?? t).replace(/\\/g, "/"),
      r = PlI(this.workspaceContextService, t, i),
      s = r?.fsPath ? RlI(r.fsPath) : i,
      o = k2b.get(s);
    if (o) return o;
    let a;
    return r?.fsPath ? a = await this.gitOperationsService.gitRelativePath(r.fsPath, i) : a = i, k2b.set(s, a), a;
  }
};
Glt();
var MlI = 200,
  DlI = 500,
  NlI = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.textFileService = t, this.fileService = e, this.workspaceContextService = n, this.gitUtils = i, this.formatDetection = r, this.callbacks = s, this.processedSignatures = new Mv(MlI), this.contentWithStoredHashes = new Mv(DlI), this._register(this.fileService.onDidFilesChange(o => this.onDidFilesChange(o)));
    }
    trackContentWithAiHashes(t, e) {
      const n = st.parse(t),
        i = this.workspaceContextService.asRelativePath(n, !1);
      if (i) {
        const r = i.replace(/\\/g, "/").replace(/^\//, "");
        this.contentWithStoredHashes.set(r, e);
      }
    }
    getCachedContent(t) {
      const e = st.parse(t),
        n = this.workspaceContextService.asRelativePath(e, !1);
      if (n) {
        const i = n.replace(/\\/g, "/").replace(/^\//, "");
        return this.contentWithStoredHashes.get(i);
      }
    }
    async onDidFilesChange(t) {
      const e = [],
        n = [];
      for (const i of t.rawUpdated) {
        if (!this.workspaceContextService.getWorkspaceFolder(i)) continue;
        const r = this.workspaceContextService.asRelativePath(i, !1);
        if (r) {
          const s = r.replace(/\\/g, "/").replace(/^\//, ""),
            o = this.contentWithStoredHashes.get(s);
          o !== void 0 && e.push({
            workspacePath: s,
            uri: i,
            ourContent: o
          });
        }
      }
      for (const i of t.rawDeleted) {
        if (!this.workspaceContextService.getWorkspaceFolder(i)) continue;
        const r = this.workspaceContextService.asRelativePath(i, !1);
        if (r) {
          const s = r.replace(/\\/g, "/").replace(/^\//, "");
          this.contentWithStoredHashes.has(s) && n.push(s);
        }
      }
      for (const i of n) this.contentWithStoredHashes.delete(i);
      for (const {
        workspacePath: i,
        uri: r,
        ourContent: s
      } of e) await this.processTrackedFileChange(i, r, s);
    }
    async processTrackedFileChange(t, e, n) {
      try {
        try {
          if ((await this.fileService.stat(e)).size > UKi) {
            this.contentWithStoredHashes.delete(t);
            return;
          }
        } catch {}
        const i = await this.textFileService.read(e, {
          acceptTextOnly: !0
        }).catch(() => {});
        if (!i) {
          this.contentWithStoredHashes.delete(t);
          return;
        }
        const r = i.value;
        if (n === r) return;
        await this.processFormattedTransition(t, e, n, r);
      } catch (i) {
        console.error("[AiCodeTracking] Error processing tracked file change:", i);
      }
    }
    async processFormattedTransition(t, e, n, i) {
      try {
        const r = await this.gitUtils.gitFileName(e.fsPath),
          s = this.computeSignature(r, n, i);
        if (s && this.processedSignatures.has(s)) {
          this.contentWithStoredHashes.set(t, i);
          return;
        }
        const o = e.fsPath,
          a = ZL(o).slice(1) || "txt",
          l = this.formatDetection.formatted(n, i, a);
        if (l.size === 0) {
          this.contentWithStoredHashes.delete(t), s && this.processedSignatures.set(s, Date.now());
          return;
        }
        const c = await this.formatDetection.augmentWithLineageTracking(l, n, i, r, a, !0, this.callbacks);
        this.contentWithStoredHashes.set(t, i), c > 0 ? this.processedSignatures.set(s, Date.now()) : s && this.processedSignatures.set(s, Date.now());
      } catch (r) {
        console.error("[AiCodeTracking] Error processing format transition:", r);
      }
    }
    computeSignature(t, e, n) {
      if (!t) return;
      const i = mTe.hash(e, 0),
        r = mTe.hash(n, 0);
      return `${t}:${i}:${r}`;
    }
  };
E(), Glt();
var LlI = class {
  constructor(t) {
    this.diffComputer = t;
  }
  formatted(t, e, n) {
    const i = t.split(`
`),
      r = e.split(`
`),
      o = this.diffComputer.computeDiff(i, r, {
        ignoreTrimWhitespace: !1,
        computeMoves: !1,
        maxComputationTimeMs: 500
      }).changes.map(a => ({
        original: {
          startLineNumber: a.original.startLineNumber,
          endLineNumberExclusive: a.original.endLineNumberExclusive
        },
        modified: {
          startLineNumber: a.modified.startLineNumber,
          endLineNumberExclusive: a.modified.endLineNumberExclusive
        }
      }));
    return U_0(t, e, n, o);
  }
  async augmentWithLineageTracking(t, e, n, i, r, s, o) {
    return await j_0(t, e, n, i, r, s, o);
  }
};
Vhs(), Eo();
function OlI(t) {
  if (!t) return;
  const e = new Date(t).getTime();
  return isNaN(e) ? void 0 : BigInt(e);
}
var FlI = 300 * 1e3,
  BlI = 25,
  UlI = 50,
  Mqc = 600 * 1e3,
  jlI = "ai_code_tracking_use_commit_timestamp_for_tracking_start",
  $lI = "ai_code_tracking_git_operations_binding_fix",
  HlI = "ai_code_tracking_assume_all_commits_ai";
function WlI(t, e) {
  return [...new Set([...t, ...e])];
}
function GlI(t, e, n) {
  const i = Math.max(0, n),
    r = e === void 0 ? void 0 : e - i;
  return t === void 0 ? r : r === void 0 ? t : Math.max(t, r);
}