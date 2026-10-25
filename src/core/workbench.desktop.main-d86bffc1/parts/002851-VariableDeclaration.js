var mKn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._authService = i, this._experimentService = r, this._storageService = s, this._productService = o, this._logService = a, this._lastAuthId = this._authService.getCurrentAuthId(), this._register(It.filter(e.onDidSendRequest, l => l.origin !== "wakeup")(() => {
      this._recordActivity({
        bypassThrottle: !0
      });
    })), this._register(It.filter(e.onDidSendRequestForWorkspace, l => l.origin !== "wakeup")(() => {
      this._recordActivity({
        bypassThrottle: !0
      });
    })), c.isGlass || (this._register(t.onWillOpenEditor(({
      groupId: l,
      editor: u
    }) => {
      !n.getGroup(l)?.contains(u) || !Cd.getOriginalUri(u, {
        supportSideBySide: Qd.PRIMARY
      }) || this._recordActivity({
        bypassThrottle: !1
      });
    })), this._register(t.onDidEditorsChange(({
      groupId: l,
      event: u
    }) => {
      if (!yZo(u) || !Cd.getOriginalUri(u.editor, {
        supportSideBySide: Qd.PRIMARY
      })) return;
      const p = n.getGroup(l);
      if (!p) return;
      const g = u.editor.hasCapability(4) ? "created_tab" : p.isPinned(u.editor) ? "new_tab" : "preview_tab";
      JWS(g) && this._recordActivity({
        bypassThrottle: !1
      });
    }))), this._authService.addLoginChangedListener(l => {
      l ? this._lastAuthId = this._authService.getCurrentAuthId() : (Ukm(this._storageService, this._lastAuthId), this._lastAuthId = void 0);
    }), this._register(this._authService.onDidChangeAccessToken(l => {
      const u = l ? this._authService.getAuthIdFromToken(l) : void 0;
      this._lastAuthId && this._lastAuthId !== u && Ukm(this._storageService, this._lastAuthId), this._lastAuthId = u;
    })), this._scheduleConfigSync(), this._register(this._experimentService.onDidChangeGates(l => {
      (!l.changedConfigs || l.changedConfigs.has(u_a)) && this._scheduleConfigSync();
    }));
  }
  _recordActivity(e) {
    const t = Date.now(),
      n = this._productService.version;
    n && KWS(this._storageService, {
      lastActivityTimestampMs: t,
      lastActivityClientVersion: n
    }, {
      authId: this._authService.getCurrentAuthId(),
      nowMs: t,
      bypassThrottle: e.bypassThrottle
    });
  }
  _scheduleConfigSync() {
    this._pendingConfigSync = (this._pendingConfigSync ?? Promise.resolve()).then(() => this._syncConfig()).catch(e => this._logService.warn("[FirstWindowLocalReactivation] Config sync failed", e));
  }
  async _syncConfig() {
    const e = this._experimentService.getDynamicConfig(u_a, {
        disableExposureLog: !0
      }),
      t = YWS(),
      n = typeof e.inactive_days == "number" && Number.isFinite(e.inactive_days) && e.inactive_days > 0 ? e.inactive_days : t.inactiveDays,
      i = ZWS(this._storageService) ?? t.minSupportedClientVersion;
    XWS(this._storageService, {
      localRoutingEnabled: typeof e.local_routing_enabled == "boolean" ? e.local_routing_enabled : t.localRoutingEnabled,
      userRoutingEnabled: typeof e.user_routing_enabled == "boolean" ? e.user_routing_enabled : t.userRoutingEnabled,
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
mKn.ID = "workbench.contrib.firstWindowLocalReactivation", mKn = re([C(0, Qy), C(1, hn), C(2, ys), C(3, Xs), C(4, zr), C(5, _n), C(6, Ko), C(7, Gn), C(8, nr)], mKn), ls(mKn.ID, mKn, ds.Eventually), I(), I(), brt(), RA(), $I(), ro(), Ct(), we(), Qt(), Pds(), TD(), bTt(), Wi(), Mn(), HVt(), di(), ea(), eh(), B0(), wo(), Ks(), Dg(), I(), we(), lc(), ga(), Qt(), I(), ga(), Qt(), lc(), dB(), Wi();
var h_a = /^[a-zA-Z]:[\\/]/,
  eGS = 2e3,
  $km = new ug(eGS),
  gKn = 2 * zT.MB;
function tGS(e) {
  const t = yM(e);
  return h_a.test(t) ? t.toLowerCase() : t;
}
function nGS(e, t, n) {
  if (h_a.test(t) || t.startsWith("/") || t.startsWith("\\")) return Ae.file(t);
  if (/^[a-zA-Z][\w+\-.]*:/.test(t) && !h_a.test(t)) try {
    const r = Ae.parse(t);
    if (r.scheme === "git" && r.query) try {
      const s = JSON.parse(r.query);
      if (typeof s.path == "string") return Ae.file(s.path);
    } catch {}
    if (r.scheme === "file" || r.scheme.startsWith("vscode-") || r.scheme === "vscode-remote") return r;
    if (r.scheme === "untitled" && r.path) return Ae.file(r.path);
  } catch {}
  try {
    return e.resolveRelativePath(t);
  } catch {
    try {
      return e.resolveRelativePath(n);
    } catch {
      return;
    }
  }
}
var Hkm = class {
  constructor(e, t) {
    this.workspaceContextService = e, this.gitOperationsService = t;
  }
  async gitFileName(e, t) {
    const i = (t ?? Rbe(this.workspaceContextService, e) ?? e).replace(/\\/g, "/"),
      r = nGS(this.workspaceContextService, e, i),
      s = r?.fsPath ? tGS(r.fsPath) : i,
      o = $km.get(s);
    if (o) return o;
    let a;
    return r?.fsPath ? a = await this.gitOperationsService.gitRelativePath(r.fsPath, i) : a = i, $km.set(s, a), a;
  }
};
brt();
var iGS = 200,
  rGS = 500,
  sGS = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.textFileService = e, this.fileService = t, this.workspaceContextService = n, this.gitUtils = i, this.formatDetection = r, this.callbacks = s, this.processedSignatures = new ug(iGS), this.contentWithStoredHashes = new ug(rGS), this._register(this.fileService.onDidFilesChange(o => this.onDidFilesChange(o)));
    }
    trackContentWithAiHashes(e, t) {
      const n = Ae.parse(e),
        i = this.workspaceContextService.asRelativePath(n, !1);
      if (i) {
        const r = i.replace(/\\/g, "/").replace(/^\//, "");
        this.contentWithStoredHashes.set(r, t);
      }
    }
    getCachedContent(e) {
      const t = Ae.parse(e),
        n = this.workspaceContextService.asRelativePath(t, !1);
      if (n) {
        const i = n.replace(/\\/g, "/").replace(/^\//, "");
        return this.contentWithStoredHashes.get(i);
      }
    }
    async onDidFilesChange(e) {
      const t = [],
        n = [];
      for (const i of e.rawUpdated) {
        if (!this.workspaceContextService.getWorkspaceFolder(i)) continue;
        const r = this.workspaceContextService.asRelativePath(i, !1);
        if (r) {
          const s = r.replace(/\\/g, "/").replace(/^\//, ""),
            o = this.contentWithStoredHashes.get(s);
          o !== void 0 && t.push({
            workspacePath: s,
            uri: i,
            ourContent: o
          });
        }
      }
      for (const i of e.rawDeleted) {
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
      } of t) await this.processTrackedFileChange(i, r, s);
    }
    async processTrackedFileChange(e, t, n) {
      try {
        try {
          if ((await this.fileService.stat(t)).size > gKn) {
            this.contentWithStoredHashes.delete(e);
            return;
          }
        } catch {}
        const i = await this.textFileService.read(t, {
          acceptTextOnly: !0
        }).catch(() => {});
        if (!i) {
          this.contentWithStoredHashes.delete(e);
          return;
        }
        const r = i.value;
        if (n === r) return;
        await this.processFormattedTransition(e, t, n, r);
      } catch (i) {
        console.error("[AiCodeTracking] Error processing tracked file change:", i);
      }
    }
    async processFormattedTransition(e, t, n, i) {
      try {
        const r = await this.gitUtils.gitFileName(t.fsPath),
          s = this.computeSignature(r, n, i);
        if (s && this.processedSignatures.has(s)) {
          this.contentWithStoredHashes.set(e, i);
          return;
        }
        const o = t.fsPath,
          a = fD(o).slice(1) || "txt",
          c = this.formatDetection.formatted(n, i, a);
        if (c.size === 0) {
          this.contentWithStoredHashes.delete(e), s && this.processedSignatures.set(s, Date.now());
          return;
        }
        const l = await this.formatDetection.augmentWithLineageTracking(c, n, i, r, a, !0, this.callbacks);
        this.contentWithStoredHashes.set(e, i), l > 0 ? this.processedSignatures.set(s, Date.now()) : s && this.processedSignatures.set(s, Date.now());
      } catch (r) {
        console.error("[AiCodeTracking] Error processing format transition:", r);
      }
    }
    computeSignature(e, t, n) {
      if (!e) return;
      const i = _pe.hash(t, 0),
        r = _pe.hash(n, 0);
      return `${e}:${i}:${r}`;
    }
  };
I(), brt();
var oGS = class {
  constructor(e) {
    this.diffComputer = e;
  }
  formatted(e, t, n) {
    const i = e.split(`
`),
      r = t.split(`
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
    return s$_(e, t, n, o);
  }
  async augmentWithLineageTracking(e, t, n, i, r, s, o) {
    return await o$_(e, t, n, i, r, s, o);
  }
};
qrr(), Ir();
function aGS(e) {
  if (!e) return;
  const t = new Date(e).getTime();
  return isNaN(t) ? void 0 : BigInt(t);
}
var cGS = 300 * 1e3,
  lGS = 25,
  uGS = 50,
  p_a = 600 * 1e3,
  dGS = "ai_code_tracking_use_commit_timestamp_for_tracking_start",
  hGS = "ai_code_tracking_git_operations_binding_fix",
  pGS = "ai_code_tracking_assume_all_commits_ai";
function mGS(e, t) {
  return [...new Set([...e, ...t])];
}
function gGS(e, t, n) {
  const i = Math.max(0, n),
    r = t === void 0 ? void 0 : t - i;
  return e === void 0 ? r : r === void 0 ? e : Math.max(e, r);
}