function $Ps({
  commandBridgeService: t,
  view: e,
  recordNavigation: n,
  waitForNavigationHandled: i = !1
}) {
  const r = {
    view: e,
    recordNavigation: n,
    targetPanel: "cloud"
  };
  let s;
  const o = i ? new Promise(a => {
    s = a;
  }) : Promise.resolve(!0);
  return t.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "automations",
      automationsNavigation: r,
      ...(s ? {
        onAutomationsNavigationHandled: s
      } : {})
    }
  }), o;
}
function HDw({
  commandBridgeService: t,
  draft: e,
  waitForNavigationHandled: n = !1
}) {
  const i = {
    view: {
      kind: "local-list"
    },
    recordNavigation: !1,
    localScheduledTaskDraft: e
  };
  let r;
  const s = n ? new Promise(o => {
    r = o;
  }) : Promise.resolve(!0);
  return t.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "automations",
      automationsNavigation: i,
      ...(r ? {
        onAutomationsNavigationHandled: r
      } : {})
    }
  }), s;
}
var atc,
  Wxv = L({
    "agentWindowAutomationsNavigation.js"() {
      "use strict";

      E(), atc = 64e3;
    }
  }),
  SU,
  HPs,
  JG = L({
    "glass-workspaces-management-service.js"() {
      "use strict";

      E(), Un(), kt(), HD(), HD(), SU = Qn("glassWorkspacesManagementService"), HPs = class {
        constructor(t) {
          this._workspacesService = t;
        }
        get vscodeService() {
          return this._workspacesService;
        }
        getWorkspaceIdentifier(t) {
          return this._workspacesService.getWorkspaceIdentifier(t);
        }
        getSingleFolderWorkspaceIdentifier(t) {
          return this._workspacesService.getSingleFolderWorkspaceIdentifier(t);
        }
        get onDidChangeRecentlyOpened() {
          return this._workspacesService.onDidChangeRecentlyOpened;
        }
        addRecentlyOpened(t) {
          return this._workspacesService.addRecentlyOpened(t);
        }
        removeRecentlyOpened(t) {
          return this._workspacesService.removeRecentlyOpened(t);
        }
        getRecentlyOpened() {
          return this._workspacesService.getRecentlyOpened();
        }
      }, HPs = Ae([F(0, sN)], HPs), Cn(SU, HPs, 1);
    }
  }),
  Gxv,
  qxv,
  D4i,
  GRt,
  zxv,
  ltc,
  Vxv,
  ctc,
  Kxv,
  Yxv = L({
    "PullRequestCacheService.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), Gxv = "pullRequestCache", qxv = 1, D4i = "metadata", GRt = "files", zxv = ":meta", ltc = ":diff:", Vxv = 8, ctc = Qn("pullRequestCacheService"), Kxv = class extends at {
        constructor() {
          super(...arguments), this._pendingWrites = [], this._isWriteFlushScheduled = !1;
        }
        _getDb() {
          return this._dbPromise || (this._dbPromise = new Promise((t, e) => {
            const n = indexedDB.open(Gxv, qxv);
            n.onupgradeneeded = () => {
              const i = n.result;
              i.objectStoreNames.contains(D4i) || i.createObjectStore(D4i), i.objectStoreNames.contains(GRt) || i.createObjectStore(GRt);
            }, n.onsuccess = () => t(n.result), n.onerror = () => e(n.error);
          })), this._dbPromise;
        }
        async _idbGet(t, e) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const a = n.transaction(t, "readonly").objectStore(t).get(e);
            a.onsuccess = () => i(a.result), a.onerror = () => r(a.error);
          });
        }
        async _idbGetByPrefix(t, e) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const s = n.transaction(t, "readonly"),
              o = s.objectStore(t),
              a = IDBKeyRange.bound(e, `${e}\uFFFF`, !1, !1),
              l = o.openCursor(a),
              c = [];
            l.onsuccess = () => {
              const u = l.result;
              if (!u) {
                i(c);
                return;
              }
              c.push({
                key: u.key,
                value: u.value
              }), u.continue();
            }, l.onerror = () => r(l.error), s.onabort = () => r(s.error);
          });
        }
        _enqueueWrite(t, e, n) {
          this._pendingWrites.push({
            storeName: t,
            key: e,
            value: n
          }), this._isWriteFlushScheduled || (this._isWriteFlushScheduled = !0, queueMicrotask(() => {
            this._isWriteFlushScheduled = !1, this._flushPendingWrites();
          }));
        }
        async _flushPendingWrites() {
          if (this._pendingWrites.length === 0) return;
          const t = this._pendingWrites;
          this._pendingWrites = [];
          try {
            const e = await this._getDb(),
              n = new Set(t.map(i => i.storeName));
            await new Promise((i, r) => {
              const s = e.transaction(Array.from(n), "readwrite");
              for (const o of t) s.objectStore(o.storeName).put(o.value, o.key);
              s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
            });
          } catch {}
        }
        _readCachedValue(t) {
          if (t != null) {
            if (typeof t == "string") try {
              return JSON.parse(t);
            } catch {
              return;
            }
            if (typeof t == "object") return t;
          }
        }
        _isPullRequestFilesMeta(t) {
          if (typeof t != "object" || t === null) return !1;
          const e = t;
          return typeof e.baseSha == "string" && typeof e.headSha == "string" && typeof e.fileCount == "number" && Number.isInteger(e.fileCount) && e.fileCount >= 0;
        }
        _isPullRequestChangedFile(t) {
          return typeof t == "object" && t !== null;
        }
        _makeFilesMetaStorageKey(t) {
          return `${t}${zxv}`;
        }
        _makeFilesDiffStorageKey(t, e) {
          return `${t}${ltc}${e.toString().padStart(Vxv, "0")}`;
        }
        _makeFilesDiffPrefix(t) {
          return `${t}${ltc}`;
        }
        async loadPullRequestMetadata(t) {
          const e = await this._idbGet(D4i, t);
          return this._readCachedValue(e);
        }
        savePullRequestMetadata(t, e) {
          this._enqueueWrite(D4i, t, e);
        }
        async loadPullRequestFiles(t) {
          const e = await this._idbGet(GRt, this._makeFilesMetaStorageKey(t)),
            n = this._readCachedValue(e);
          if (this._isPullRequestFilesMeta(n)) {
            const r = await this._idbGetByPrefix(GRt, this._makeFilesDiffPrefix(t));
            if (r.length < n.fileCount) return;
            const s = [];
            for (let o = 0; o < n.fileCount; o++) {
              const a = this._readCachedValue(r[o]?.value);
              if (!this._isPullRequestChangedFile(a)) return;
              s.push(a);
            }
            return {
              baseSha: n.baseSha,
              headSha: n.headSha,
              files: s
            };
          }
          const i = await this._idbGet(GRt, t);
          return this._readCachedValue(i);
        }
        savePullRequestFiles(t, e) {
          const n = {
            baseSha: e.baseSha,
            headSha: e.headSha,
            fileCount: e.files.length
          };
          this._enqueueWrite(GRt, this._makeFilesMetaStorageKey(t), n);
          for (let i = 0; i < e.files.length; i++) this._enqueueWrite(GRt, this._makeFilesDiffStorageKey(t, i), e.files[i]);
        }
        dispose() {
          super.dispose(), this._pendingWrites = [], this._dbPromise?.then(t => t.close()).catch(() => {}), this._dbPromise = void 0;
        }
      }, Cn(ctc, Kxv, 1);
    }
  });
function WPs(t) {
  const e = t.detailsUrl?.trim();
  if (e && e.length > 0) return `url:${e}`;
  if (t.provider === "github_actions_job") {
    const n = t.providerCheckId?.trim();
    if (n && n.length > 0) return `gha:${n}`;
  }
  return `name:${t.name}`;
}
function utc(t) {
  const e = [WPs(t)],
    n = t.detailsUrl?.trim();
  if (n && n.length > 0 && e.push(`url:${n}`), t.provider === "github_actions_job") {
    const i = t.providerCheckId?.trim();
    i && i.length > 0 && e.push(`gha:${i}`);
  }
  return e.push(`name:${t.name}`), [...new Set(e)];
}
function dtc(t, e) {
  for (const n of utc(e)) {
    const i = t.get(n);
    if (i !== void 0) return i;
  }
}
var Xxv,
  htc = L({
    "pullRequestRerunFailures.js"() {
      "use strict";

      E(), qt(), Xxv = class {
        constructor() {
          this.failuresByPrUrl = new Map(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        getFailureMessage(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = this.failuresByPrUrl.get(n);
          return i === void 0 ? void 0 : dtc(i, e);
        }
        getFailures(t) {
          const e = t.trim();
          if (!e) return new Map();
          const n = this.failuresByPrUrl.get(e);
          return n === void 0 ? new Map() : new Map(n);
        }
        clear(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = this.failuresByPrUrl.get(n);
          if (i === void 0) return;
          let r = !1;
          for (const s of utc(e)) i.delete(s) && (r = !0);
          r && (i.size === 0 && this.failuresByPrUrl.delete(n), this._onDidChange.fire(n));
        }
        record(t, e, n) {
          const i = t.trim();
          if (!i) return;
          let r = this.failuresByPrUrl.get(i);
          r === void 0 && (r = new Map(), this.failuresByPrUrl.set(i, r));
          for (const s of utc(e)) r.set(s, n);
          this._onDidChange.fire(i);
        }
      };
    }
  });
function Qxv(t) {
  return t.status === "error" && t.fallback === void 0 || t.status === "resolved" && t.value === void 0;
}
function N4i(t) {
  return t !== void 0 && t.files.length > 0;
}
function L4i(t, e) {
  const n = t.value;
  n.status === "resolved" && e.status === "resolved" && Skl(n.value, e.value) || t.set(e);
}
function WDw(t) {
  if (t.provider !== "github_actions_job") return;
  const e = t.providerCheckId?.trim();
  if (e && /^\d+$/.test(e)) return {
    jobId: e
  };
}
function GDw(t) {
  return (t.stderr || t.stdout || "").trim().split(`
`)[0]?.trim() ?? "";
}
function qDw(t) {
  try {
    const e = JSON.parse(t.trim());
    return typeof e == "object" && e !== null && !Array.isArray(e) ? e : void 0;
  } catch {
    return;
  }
}
function zDw(t) {
  const e = typeof t.status == "string" ? t.status : void 0,
    n = typeof t.conclusion == "string" ? t.conclusion : void 0,
    i = typeof t.html_url == "string" ? t.html_url : void 0,
    r = typeof t.run_id == "number" ? t.run_id : void 0;
  let s;
  return e === "completed" && n === "failure" ? s = "GitHub only allows rerunning failed jobs from the latest workflow run attempt. This job may belong to an older attempt." : e === "completed" && n && n !== "failure" ? s = `This job finished with conclusion "${n}" \u2014 GitHub only reruns jobs that failed.` : e && e !== "completed" ? s = `This job is still "${e}" \u2014 wait for it to finish before rerunning.` : s = "GitHub did not allow rerunning this job.", {
    reason: s,
    htmlUrl: i,
    runId: r
  };
}
function VDw(t, e, n) {
  if (e) {
    const r = [e.reason];
    return e.htmlUrl && r.push(`Open in browser: ${e.htmlUrl}`), r.join(`
`);
  }
  const i = [];
  return /^job \d+ cannot be rerun$/i.test(t) ? i.push("GitHub did not allow rerunning this job.") : t.length > 0 ? i.push(t) : i.push("GitHub did not allow rerunning this check."), n && i.push(`Open in browser: ${n}`), i.join(`
`);
}