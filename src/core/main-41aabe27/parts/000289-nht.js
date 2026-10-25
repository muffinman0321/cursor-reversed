function nht(e) {
  let t = 0,
    n = 0;
  for (const r of e) r.config?.glass === !0 ? n++ : t++;
  return {
    mainWindowCount: e.length,
    editorWindowCount: t,
    glassWindowCount: n
  };
}
function rht(e, t) {
  if (e.length === 0) return t;
  let n = e[0].id;
  for (let r = 1; r < e.length; r++) {
    const s = e[r].id;
    s < n && (n = s);
  }
  return n;
}
var sht = g({
    "openWindowCounts.js"() {
      "use strict";

      p();
    }
  }),
  yx,
  WUe,
  BUe = g({
    "openWindowCountsMainService.js"() {
      "use strict";

      p(), ne(), yx = Q("openWindowCountsMainService"), WUe = "vscode:openWindowCountsAnalytics";
    }
  }),
  yb,
  iht = g({
    "openWindowCountsMainService.js"() {
      "use strict";

      p(), Nt(), j(), gt(), sht(), BUe(), yb = class extends Y {
        constructor(e) {
          super(), this.windowsMainService = e;
          const t = n => {
            this._register(n.onDidClose(() => this.onMainWindowDidClose(n)));
          };
          for (const n of this.windowsMainService.getWindows()) t(n);
          this._register(this.windowsMainService.onDidOpenWindow(n => {
            t(n);
          })), this._register(this.windowsMainService.onDidChangeWindowsCount(n => {
            if (n.newCount === 0) {
              const r = this.pendingZeroCountReporterWindowId ?? 0;
              this.pendingZeroCountReporterWindowId = void 0, this.emitSnapshot({
                mainWindowCount: 0,
                editorWindowCount: 0,
                glassWindowCount: 0
              }, r);
              return;
            }
            this.recordIfChanged();
          }));
        }
        onMainWindowDidClose(e) {
          this.pendingZeroCountReporterWindowId = e.id;
        }
        recordIfChanged() {
          const e = this.windowsMainService.getWindows();
          if (e.length === 0) return;
          const t = nht(e),
            n = rht(e, e[0].id);
          this.emitSnapshot(t, n);
        }
        emitSnapshot(e, t) {
          if (this.countsEqual(this.lastRecorded, e)) return;
          this.lastRecorded = e;
          const n = {
            nativeWindowId: t,
            mainWindowCount: e.mainWindowCount,
            editorWindowCount: e.editorWindowCount,
            glassWindowCount: e.glassWindowCount
          };
          this.relayToRenderer(n);
        }
        relayToRenderer(e) {
          try {
            const t = this.windowsMainService.getFocusedWindow() ?? this.windowsMainService.getLastActiveWindow();
            t && t.sendWhenReady(WUe, Ae.None, e);
          } catch {}
        }
        countsEqual(e, t) {
          return e !== void 0 && e.mainWindowCount === t.mainWindowCount && e.editorWindowCount === t.editorWindowCount && e.glassWindowCount === t.glassWindowCount;
        }
      }, yb = W([w(0, dt)], yb);
    }
  });
function aht(e, t, n, r) {
  for (const [i, a] of [...e]) r(a) || e.delete(i);
  const s = [];
  for (const i of t) {
    const a = e.get(i);
    a !== void 0 && a !== n || (e.set(i, n), s.push(i));
  }
  return s;
}
function oht(e, t, n) {
  for (const r of t) e.get(r) === n && e.delete(r);
}
var cht = g({
  "autoContinueAgentClaims.js"() {
    "use strict";

    p();
  }
});
function GUe(e, t, n) {
  if (n <= 0) return [];
  if (t.size === 0 || e.length <= n) return e.slice(0, n);
  const r = new Set();
  for (const s of e) {
    if (r.size >= n) break;
    t.has(s.composerId) && r.add(s.composerId);
  }
  for (const s of e) {
    if (r.size >= n) break;
    r.add(s.composerId);
  }
  return e.filter(s => r.has(s.composerId));
}
var lht = g({
    "localAgentStorageLimits.js"() {
      "use strict";

      p();
    }
  }),
  VUe = g({
    "repoUtils.js"() {
      "use strict";

      p();
    }
  });
function dht(e) {
  return e.createdFromBackgroundAgent !== void 0 && e.createdFromBackgroundAgent.shouldStreamMessages !== !1;
}
var uht = g({
  "localAgentRepository.js"() {
    "use strict";

    p(), Cn(), VUe(), VUe();
  }
});
import * as pm from "fs";
import { z as He } from "zod";
function $Ue(e) {
  if (!e || typeof e != "object") return;
  const t = e,
    n = Up(t.environment);
  switch (t.type) {
    case "local":
      return n ? {
        type: "local",
        environment: n,
        ...(t.status ? {
          status: t.status
        } : {})
      } : void 0;
    case "worktree":
      {
        if (!n || typeof t.worktreePath != "string") return;
        const r = Up(t.sourceEnvironment);
        return {
          type: "worktree",
          environment: n,
          worktreePath: t.worktreePath,
          ownership: t.ownership ?? "unknown",
          ...(t.worktreeId ? {
            worktreeId: t.worktreeId
          } : {}),
          ...(t.sourceRepoRootPath ? {
            sourceRepoRootPath: t.sourceRepoRootPath
          } : {}),
          ...(r ? {
            sourceEnvironment: r
          } : {}),
          ...(t.retentionPolicy ? {
            retentionPolicy: t.retentionPolicy
          } : {}),
          ...(t.status ? {
            status: t.status
          } : {}),
          ...(typeof t.carriedChanges?.baseCommit == "string" && typeof t.carriedChanges.tree == "string" ? {
            carriedChanges: {
              baseCommit: t.carriedChanges.baseCommit,
              tree: t.carriedChanges.tree
            }
          } : {})
        };
      }
    case "cloud":
      return {
        type: "cloud",
        ...(n ? {
          environment: n
        } : {}),
        ...(t.status ? {
          status: t.status
        } : {})
      };
    default:
      return;
  }
}
function mht(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const r = n;
    if (typeof r.id != "string" || typeof r.timestamp != "number") continue;
    const s = $Ue(r.location);
    !s || !r.destination || !r.reason || t.push({
      ...r,
      id: r.id,
      timestamp: r.timestamp,
      destination: r.destination,
      location: s,
      reason: r.reason
    });
  }
  return t;
}
function pht(e) {
  if (!e || typeof e != "object") return;
  const t = He.array(XUe).safeParse(e.trackedGitRepos);
  if (!(!t.success || t.data.length === 0)) return t.data.map(n => ({
    repoPath: n.repoPath,
    branches: n.branches.map(r => ({
      branchName: r.branchName,
      lastInteractionAt: r.lastInteractionAt ?? 0
    }))
  }));
}
function hht(e) {
  if (e === void 0) return [];
  const t = JSON.parse(e);
  if (typeof t != "object" || t === null) return [];
  const {
      allComposers: n,
      selectedComposerIds: r,
      lastFocusedComposerIds: s,
      selectedComposerId: i
    } = t,
    a = [],
    o = l => {
      typeof l == "string" && l.length > 0 && a.push(l);
    };
  if (Array.isArray(n)) for (const l of n) o(l?.composerId);
  for (const l of [r, s]) Array.isArray(l) && l.forEach(o);
  return o(i), a;
}
function jUe(e) {
  const t = e?.code;
  return t === "ENOENT" || t === "ENOTDIR";
}
function ght(e) {
  const t = new Map();
  for (const n of e) {
    const r = t.get(n.composerId);
    (!r || SW(n, r)) && t.set(n.composerId, n);
  }
  return Array.from(t.values());
}
function fht(e) {
  try {
    return Buffer.from(e).toString("hex");
  } catch {
    return Array.from(e, t => t.toString(16).padStart(2, "0")).join("");
  }
}
function _ht(e) {
  const t = e.trim().toLowerCase();
  if (t.length % 2 !== 0) throw new Error("Invalid hex string length");
  const n = new Uint8Array(t.length / 2);
  for (let r = 0; r < t.length; r += 2) n[r / 2] = parseInt(t.slice(r, r + 2), 16);
  return n;
}
var HUe,
  qUe,
  KUe,
  zUe,
  YUe,
  JUe,
  XUe,
  wx,
  QUe,
  Ex,
  bx,
  ZUe,
  exe,
  txe,
  wb,
  vht = g({
    "localAgentStorageMainService.js"() {
      "use strict";

      p(), j(), le(), yW(), no(), te(), ze(), cht(), lht(), gt(), uht(), Cn(), be(), Se(), HUe = He.object({
        folder: He.string().optional(),
        workspace: He.string().optional()
      }), qUe = He.object({
        allComposers: He.array(He.unknown()).optional()
      }), KUe = He.object({
        bcId: He.string(),
        shouldStreamMessages: He.boolean().optional()
      }).passthrough(), zUe = He.object({
        source: He.literal("local-scheduled-task"),
        taskId: He.string().optional(),
        taskName: He.string().optional()
      }).passthrough(), YUe = He.object({
        composerId: He.string(),
        name: He.string(),
        createdAt: He.number().optional(),
        lastUpdatedAt: He.number().optional(),
        unfinishedRunAt: He.number().optional(),
        conversationCheckpointLastUpdatedAt: He.number().optional(),
        subtitle: He.string().optional(),
        hasUnreadMessages: He.boolean().optional(),
        hasBlockingPendingActions: He.boolean().optional(),
        hasPendingPlan: He.boolean().optional(),
        workspaceIdentifier: He.unknown().optional(),
        agentLocation: He.unknown().optional(),
        agentLocationHistory: He.array(He.unknown()).optional(),
        agentProjectId: He.string().optional(),
        isArchived: He.boolean().optional(),
        isDraft: He.boolean().optional(),
        isEphemeral: He.boolean().optional(),
        createdFromBackgroundAgent: KUe.optional(),
        createdFromLocalScheduledTask: zUe.optional(),
        subagentInfo: He.object({
          parentComposerId: He.string().optional(),
          subagentTypeName: He.string().optional()
        }).passthrough().optional(),
        projectIcon: He.string().optional()
      }).refine(e => !e.isDraft && !e.isEphemeral && !dht(e), {
        message: "excluded by local agent scan rules"
      }), JUe = He.object({
        branchName: He.string(),
        lastInteractionAt: He.number().optional()
      }), XUe = He.object({
        repoPath: He.string(),
        branches: He.array(JUe)
      }), wx = 50, QUe = 2, Ex = 8, bx = "composer.composerData", ZUe = "composerData:", exe = "agentKv:blob:", txe = 3e3, wb = class extends Y {
        constructor(e, t, n) {
          super(), this.logService = e, this.environmentMainService = t, this.windowsMainService = n, this.autoContinueClaimedByWindow = new Map(), this.globalDbPromise = this.openGlobalDatabase();
        }
        dispose() {
          this.globalDbPromise.then(e => {
            e && this.closeDatabase(e);
          }), super.dispose();
        }
        async scanAgents(e) {
          return this.scanRecentWorkspaces(e);
        }
        async claimAgentsForAutoContinue(e, t) {
          return aht(this.autoContinueClaimedByWindow, e, t, n => this.windowsMainService.getWindowById(n) !== void 0);
        }
        async releaseAgentsForAutoContinue(e, t) {
          oht(this.autoContinueClaimedByWindow, e, t);
        }
        async listChatIdsInWorkspaceLists() {
          const e = this.getWorkspaceStorageHome();
          let t;
          try {
            t = await pm.promises.readdir(e, {
              withFileTypes: !0
            });
          } catch (o) {
            if (jUe(o)) return [];
            throw o;
          }
          const n = [];
          for (const o of t) {
            if (!o.isDirectory() && !o.isSymbolicLink()) continue;
            const l = L(e, o.name, "state.vscdb");
            try {
              await pm.promises.stat(l);
            } catch (d) {
              if (jUe(d)) continue;
              throw d;
            }
            n.push(l);
          }
          if (n.length === 0) return [];
          const s = (await import("@vscode/sqlite3")).default.Database,
            i = new Set(),
            a = new Qa(Ex);
          try {
            await Promise.all(n.map(o => a.queue(async () => {
              for (const l of hht(await this.readWorkspaceComposerList(s, o))) i.add(l);
            })));
          } finally {
            a.dispose();
          }
          return [...i];
        }
        async getComposerData(e) {
          const t = await this.globalDbPromise;
          if (t) try {
            const n = await new Promise(r => {
              t.get("SELECT value FROM cursorDiskKV WHERE key = ?", [`${ZUe}${e}`], (s, i) => {
                r(s ? void 0 : i);
              });
            });
            return n ? typeof n.value == "string" ? n.value : n.value.toString("utf-8") : void 0;
          } catch (n) {
            this.logService.warn("[LocalAgentStorage] Failed to load composer data", n);
            return;
          }
        }
        async getBlob(e) {
          const t = await this.globalDbPromise;
          if (t) try {
            const n = fht(e),
              r = await new Promise(i => {
                t.get("SELECT value FROM cursorDiskKV WHERE key = ?", [`${exe}${n}`], (a, o) => {
                  i(a ? void 0 : o);
                });
              });
            if (!r) return;
            const s = typeof r.value == "string" ? Buffer.from(r.value, "utf-8") : r.value;
            return this.decodeBlobValue(s);
          } catch (n) {
            this.logService.warn("[LocalAgentStorage] Failed to load blob", n);
            return;
          }
        }
        async scanRecentWorkspaces(e) {
          const t = this.getWorkspaceStorageHome();
          let n;
          try {
            n = await pm.promises.readdir(t, {
              withFileTypes: !0
            });
          } catch (b) {
            return this.logService.error("[LocalAgentStorage] Failed to read workspace storage directory", b), [];
          }
          const r = n.filter(b => b.isDirectory()).map(b => b.name),
            i = (await import("@vscode/sqlite3")).default.Database,
            a = Date.now() - QUe * 24 * 60 * 60 * 1e3,
            o = [];
          let l = 0,
            d = 0;
          const u = this.scanGlobalComposerHeaders(),
            m = new Qa(Ex);
          try {
            const b = await Promise.all(r.map(I => m.queue(async () => {
              try {
                const B = L(t, I),
                  x = L(B, "state.vscdb");
                let X;
                try {
                  X = await pm.promises.stat(x);
                } catch {
                  return [];
                }
                if (X.mtimeMs < a) return d++, [];
                const G = L(B, "workspace.json"),
                  z = await this.readWorkspaceIdentifier(G, I);
                return l++, await this.readComposerDataFromDb(i, x, z);
              } catch (B) {
                return this.logService.warn(`[LocalAgentStorage] Error scanning workspace ${I}`, B), [];
              }
            })));
            for (const I of b) o.push(...I);
          } finally {
            m.dispose();
          }
          const f = await u;
          o.push(...f);
          const v = ght(o);
          this.logService.info(`[LocalAgentStorage] Scanned ${l} recent databases (skipped ${d} old), found ${o.length} agent headers, deduped to ${v.length}`);
          const T = (b, I) => (I.lastUpdatedAt ?? I.createdAt ?? 0) - (b.lastUpdatedAt ?? b.createdAt ?? 0),
            S = new Set(e?.prioritizeAgentIds ?? []),
            k = GUe(v.filter(b => !b.isArchived).sort(T), S, wx),
            y = GUe(v.filter(b => b.isArchived).sort(T), S, wx);
          return [...k, ...y];
        }
        getWorkspaceStorageHome() {
          return L(this.environmentMainService.userDataPath, "User", "workspaceStorage");
        }
        getGlobalStoragePath() {
          return L(this.environmentMainService.userDataPath, "User", "globalStorage", "state.vscdb");
        }
        async readWorkspaceIdentifier(e, t) {
          try {
            const n = await pm.promises.readFile(e, "utf-8");
            let r;
            try {
              r = JSON.parse(n);
            } catch {
              return {
                id: t
              };
            }
            const s = HUe.safeParse(r);
            if (!s.success) return {
              id: t
            };
            const i = s.data,
              a = i.folder,
              o = i.workspace,
              l = a || o;
            if (!l) return {
              id: t
            };
            const d = F.parse(l);
            return a ? {
              id: t,
              uri: d
            } : {
              id: t,
              configPath: d
            };
          } catch {
            return {
              id: t
            };
          }
        }
        async readComposerDataFromDb(e, t, n) {
          const r = await new Promise(s => {
            const i = new e(t, 1, a => {
              s(a ? null : i);
            });
          });
          if (!r) return [];
          try {
            await this.setBusyTimeout(r);
            const s = await new Promise(a => {
              r.get("SELECT value FROM ItemTable WHERE key = ?", [bx], (o, l) => {
                a(o ? void 0 : l);
              });
            });
            if (!s) return [];
            const i = typeof s.value == "string" ? s.value : s.value.toString("utf-8");
            return this.readComposerHeadersFromBlob(i, n);
          } finally {
            await this.closeDatabase(r);
          }
        }
        async readWorkspaceComposerList(e, t) {
          const n = await new Promise((r, s) => {
            const i = new e(t, 1, a => {
              a ? s(a) : r(i);
            });
          });
          try {
            if (await this.setBusyTimeout(n), !(await new Promise((i, a) => {
              n.get("SELECT 1 AS present FROM sqlite_master WHERE type = 'table' AND name = 'ItemTable'", [], (o, l) => o ? a(o) : i(l !== void 0));
            }))) return;
            const s = await new Promise((i, a) => {
              n.get("SELECT value FROM ItemTable WHERE key = ?", [bx], (o, l) => o ? a(o) : i(l));
            });
            return s ? typeof s.value == "string" ? s.value : s.value.toString("utf-8") : void 0;
          } finally {
            await this.closeDatabase(n);
          }
        }
        async scanGlobalComposerHeaders() {
          const e = await this.globalDbPromise;
          if (!e) return [];
          if (await this.isHeaderTableCanonical(e)) try {
            const t = await this.scanGlobalComposerHeadersFromTable(e);
            if (t !== void 0) return t;
          } catch (t) {
            this.logService.warn("[LocalAgentStorage] Failed to load global composer headers from table; falling back to blob", t);
          }
          try {
            const t = await new Promise(r => {
              e.get("SELECT value FROM ItemTable WHERE key = ?", [L6], (s, i) => {
                r(s ? void 0 : i);
              });
            });
            if (!t) return [];
            const n = typeof t.value == "string" ? t.value : t.value.toString("utf-8");
            return this.readComposerHeadersFromBlob(n, kd);
          } catch (t) {
            return this.logService.warn("[LocalAgentStorage] Failed to load global composer headers", t), [];
          }
        }
        async scanGlobalComposerHeadersFromTable(e) {
          const t = await new Promise((r, s) => {
            e.all("SELECT value FROM composerHeaders", [], (i, a) => {
              i ? s(i) : r(a);
            });
          });
          if (!t) return;
          const n = [];
          for (const r of t) {
            const s = typeof r.value == "string" ? r.value : r.value.toString("utf-8");
            let i;
            try {
              i = JSON.parse(s);
            } catch {
              continue;
            }
            const a = this.scannableHeaderRowToAgent(i, kd);
            a && n.push(a);
          }
          return n;
        }
        async isHeaderTableCanonical(e) {
          try {
            const t = await new Promise(n => {
              e.get("SELECT value FROM cursorDiskKV WHERE key = ?", [U6], (r, s) => {
                n(r ? void 0 : s);
              });
            });
            if (t) return (typeof t.value == "string" ? t.value : t.value.toString("utf-8")) === "1";
          } catch {}
          return !1;
        }
        readComposerHeadersFromBlob(e, t) {
          let n;
          try {
            n = JSON.parse(e);
          } catch {
            return [];
          }
          const r = qUe.safeParse(n);
          if (!r.success) return [];
          const s = r.data.allComposers ?? [],
            i = [];
          for (const a of s) {
            const o = this.scannableHeaderRowToAgent(a, t);
            o && i.push(o);
          }
          return i;
        }
        scannableHeaderRowToAgent(e, t) {
          const n = YUe.safeParse(e);
          if (!n.success) return;
          const r = n.data,
            s = Up(r.workspaceIdentifier) ?? t,
            i = $Ue(r.agentLocation),
            a = mht(r.agentLocationHistory);
          return {
            composerId: r.composerId,
            name: r.name,
            createdAt: r.createdAt,
            lastUpdatedAt: r.lastUpdatedAt,
            unfinishedRunAt: r.unfinishedRunAt,
            conversationCheckpointLastUpdatedAt: r.conversationCheckpointLastUpdatedAt,
            workspaceIdentifier: s,
            subtitle: r.subtitle,
            trackedGitRepos: pht(e),
            hasUnreadMessages: r.hasUnreadMessages,
            hasBlockingPendingActions: r.hasBlockingPendingActions,
            hasPendingPlan: r.hasPendingPlan,
            isArchived: r.isArchived,
            subagentParentComposerId: r.subagentInfo?.parentComposerId,
            subagentTypeName: r.subagentInfo?.subagentTypeName,
            createdFromLocalScheduledTask: r.createdFromLocalScheduledTask,
            projectIcon: r.projectIcon,
            projectId: r.agentProjectId,
            agentLocation: i,
            agentLocationHistory: a
          };
        }
        async openGlobalDatabase() {
          const e = this.getGlobalStoragePath();
          if (!pm.existsSync(e)) return null;
          const n = (await import("@vscode/sqlite3")).default.Database,
            r = await new Promise(s => {
              const i = new n(e, 1, a => {
                s(a ? null : i);
              });
            });
          return r && (await this.setBusyTimeout(r)), r;
        }
        async closeDatabase(e) {
          await new Promise(t => {
            e.close(() => t());
          });
        }
        async setBusyTimeout(e) {
          await new Promise(t => {
            e.run(`PRAGMA busy_timeout = ${txe}`, () => t());
          });
        }
        decodeBlobValue(e) {
          if (e.length === 1 && e[0] === 0) return new Uint8Array(0);
          const t = e.toString("utf-8");
          if (/^[0-9a-fA-F]+$/.test(t)) try {
            const n = _ht(t);
            return n.length === 1 && n[0] === 0 ? new Uint8Array(0) : n;
          } catch {
            return;
          }
          return new Uint8Array(e);
        }
      }, wb = W([w(0, Z), w(1, je), w(2, dt)], wb);
    }
  }),
  Rx,
  Tht = g({
    "localAgentStorage.js"() {
      "use strict";

      p(), ne(), Rx = Q("localAgentStorageService");
    }
  }),
  Cx,
  Ix,
  nxe = g({
    "localModeDataImport.js"() {
      "use strict";

      p(), ne(), Cx = "cursor/localModeDataImport.completed", Ix = Q("localModeDataImportService");
    }
  });
import { promises as At } from "fs";
import { homedir as Ax } from "os";
function p_() {
  switch (process.platform) {
    case "win32":
      {
        const e = process.env.APPDATA;
        return e ? L(e, "Cursor") : L(process.env.USERPROFILE ?? Ax(), "AppData", "Roaming", "Cursor");
      }
    case "darwin":
      return L(Ax(), "Library", "Application Support", "Cursor");
    case "linux":
      return L(process.env.XDG_CONFIG_HOME ?? L(Ax(), ".config"), "Cursor");
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}
function Eb(e) {
  return L(e, _xe);
}
async function Mx(e = p_()) {
  try {
    return (await At.stat(L(e, "User"))).isDirectory();
  } catch {
    return !1;
  }
}
async function rxe(e = p_()) {
  let t;
  try {
    t = await At.readFile(L(e, Txe), "utf8");
  } catch {
    return !1;
  }
  const n = Number.parseInt(t.trim(), 10);
  return !Number.isSafeInteger(n) || n <= 0 ? !1 : g_(n);
}
async function kht(e, t = p_()) {
  const n = sxe(e);
  if (!(await ae.exists(n))) return 0;
  const r = await ixe(n);
  if (r === void 0) return;
  if (r.size === 0) return 0;
  const s = sxe(t),
    i = (await ae.exists(s)) ? await ixe(s) : new Set();
  if (i === void 0) return;
  let a = 0;
  for (const o of r) i.has(o) || a++;
  return a;
}
function sxe(e) {
  return L(e, "User", "globalStorage", Ox);
}
async function ixe(e) {
  if (!(await ae.exists(e))) return;
  let t;
  try {
    t = await cxe(e, !0);
  } catch {
    return;
  }
  try {
    const n = await lxe(t, "SELECT key FROM cursorDiskKV WHERE key >= ? AND key < ?", [xx, kxe]),
      r = new Set();
    for (const s of n) {
      const i = s.key.slice(xx.length);
      i.length > 0 && !i.startsWith(Sxe) && r.add(i);
    }
    return r;
  } catch {
    return;
  } finally {
    await dxe(t).catch(() => {});
  }
}
async function Sht(e, t, n) {
  if (!ti.localMode) throw new Error("Cursor data import is only available in local mode");
  const r = p_();
  await gxe(r, e);
  const s = St(),
    i = {
      version: 1,
      requestedByPid: process.pid,
      relaunchToken: s
    },
    a = await hxe(e);
  try {
    await At.rm(Eb(e), {
      force: !0
    }), await Eht(r, e, t, n), await mxe(Eb(e), i), await At.rm(L(e, __), {
      force: !0
    });
  } catch (o) {
    throw await Ga(L(e, Vo), n), o;
  } finally {
    await a();
  }
  return s;
}
async function yht(e) {
  const t = L(e, __);
  try {
    return Mht(JSON.parse(await At.readFile(t, "utf8"))).message;
  } catch {
    return;
  } finally {
    await At.rm(t, {
      force: !0
    }).catch(() => {});
  }
}
async function wht(e, t, n) {
  if (!ti.localMode) return;
  const r = Eb(e);
  Pht(e, n), Cht(e, n);
  const s = L(e, "User"),
    i = L(e, _m),
    a = await ae.exists(r),
    o = await ae.exists(s),
    l = await ae.exists(i);
  if (!a && (o || !l)) return;
  const d = await hxe(e);
  try {
    await Oht(e, n);
    let u;
    try {
      u = Aht(JSON.parse(await At.readFile(r, "utf8")));
    } catch (m) {
      if (fm(m)) return;
      await Px(e, r, m, n);
      return;
    }
    if (t !== u.relaunchToken && g_(u.requestedByPid)) {
      n.warn("[local-mode-data-import] another launch is waiting for the requesting process to relaunch");
      return;
    }
    if (t !== u.relaunchToken) {
      await At.rm(r, {
        force: !0
      }), await Ga(L(e, Vo), n), n.warn("[local-mode-data-import] discarded an import marker without its one-time relaunch token");
      return;
    }
    if (!(await Lht(u.requestedByPid, yxe))) {
      const m = new Error(`Requesting process ${u.requestedByPid} did not exit before import`);
      await Px(e, r, m, n);
      return;
    }
    try {
      await bht(e, n), await At.rm(r, {
        force: !0
      }), await At.rm(L(e, __), {
        force: !0
      }), n.info("[local-mode-data-import] imported Cursor user data");
    } catch (m) {
      if (await Px(e, r, m, n), m instanceof vm) throw m;
    }
  } finally {
    await d();
  }
}
async function Eht(e, t, n, r) {
  if (await gxe(e, t), !(await Mx(e))) throw new Error("No Cursor user data was found to import");
  if (await rxe(e)) throw new Error("Quit existing Cursor, then select Save again");
  const s = L(e, "User"),
    i = L(t, Vo),
    a = L(t, _m),
    o = L(i, "globalStorage", Ox),
    l = {
      hasOpenAIBaseUrl: !0,
      openAIBaseUrl: n.baseUrl,
      hasUseOpenAIKey: !0,
      useOpenAIKey: !0,
      defaultAgentRunMode: n.defaultAgentRunMode,
      encryptedKey: n.encryptedApiKey,
      legacyKey: void 0
    };
  await Ga(i, r), await Ga(a, r), await ae.copy(s, i, {
    preserveSymlinks: !0
  }), await Iht(o, l), await At.rm(`${o}.backup`, {
    force: !0
  }), r.info(`[local-mode-data-import] prepared ${i} from ${s}`);
}
async function bht(e, t) {
  const n = L(e, "User"),
    r = L(e, Vo),
    s = L(e, _m);
  if (!(await ae.exists(r))) throw new Error("Prepared Cursor user data is missing");
  let i = !1;
  try {
    (await ae.exists(n)) && (await ae.rename(n, s), i = !0), await ae.rename(r, n);
  } catch (a) {
    if (i && !(await ae.exists(n))) try {
      await ae.rename(s, n);
    } catch (o) {
      throw new vm(`Import failed and the original User directory could not be restored: ${Al(o)}`);
    }
    throw a;
  }
  await Rht(e, s, t), t.info(`[local-mode-data-import] activated prepared user data at ${n}`);
}
async function Rht(e, t, n) {
  if (!(await ae.exists(t))) return;
  const r = L(e, `${bb}${Date.now()}`);
  try {
    await ae.rename(t, r);
  } catch (s) {
    n.warn(`[local-mode-data-import] failed to retain ${r}: ${Al(s)}`), await Ga(t, n);
    return;
  }
  n.info(`[local-mode-data-import] kept pre-import user data at ${r}`);
}
function Cht(e, t) {
  At.readdir(e, {
    withFileTypes: !0
  }).then(async n => {
    const r = n.filter(s => s.isDirectory() && s.name.startsWith(bb)).map(s => ({
      name: s.name,
      createdAt: Number.parseInt(s.name.slice(bb.length), 10)
    })).sort((s, i) => i.createdAt - s.createdAt);
    for (const [s, i] of r.entries()) {
      const a = !Number.isSafeInteger(i.createdAt) || Date.now() - i.createdAt >= Rxe;
      s < Cxe && !a || (await Ga(L(e, i.name), t));
    }
  }).catch(n => {
    t.warn(`[local-mode-data-import] failed to prune retained backups: ${Al(n)}`);
  });
}
async function Iht(e, t) {
  if (!(await ae.exists(e))) throw new Error("Imported Cursor global storage database is missing");
  const n = await cxe(e);
  try {
    const r = await lxe(n, "SELECT key, value FROM ItemTable WHERE key IN (?, ?)", [cd, hs]),
      s = new Map(r.map(o => [o.key, o.value])),
      i = uxe(s.get(cd), cd) ?? {};
    if (t.hasOpenAIBaseUrl ? i.openAIBaseUrl = t.openAIBaseUrl : delete i.openAIBaseUrl, t.hasUseOpenAIKey ? i.useOpenAIKey = t.useOpenAIKey : delete i.useOpenAIKey, t.defaultAgentRunMode === "allowlist_without_sandbox") {
      const o = h_(i.composerState) ? i.composerState : {},
        d = (Array.isArray(o.modes4) ? o.modes4 : []).find(u => typeof u == "object" && u !== null && u.id === "agent");
      d !== void 0 && (d.autoRun = !0, d.fullAutoRun = !1, d.smartModeAutoRun = !1), i.composerState = o;
    }
    const a = uxe(s.get(hs), hs) ?? {};
    a[cd] = 0, axe(a, Lx, t.encryptedKey !== void 0), axe(a, Ux, t.legacyKey !== void 0), t.defaultAgentRunMode === "allowlist_without_sandbox" && (a["cursor/sandboxAutoRunSettingEnabled"] = 0, a["cursor/localAgentTeamDefaultRunModeApplied"] = 0), a[Cx] = 1, await gm(n, "BEGIN IMMEDIATE", []);
    try {
      await hm(n, cd, JSON.stringify(i)), await oxe(n, Lx, t.encryptedKey), await oxe(n, Ux, t.legacyKey), t.defaultAgentRunMode === "allowlist_without_sandbox" && (await hm(n, "cursor/sandboxAutoRunSettingEnabled", "false"), await hm(n, "cursor/localAgentTeamDefaultRunModeApplied", "true")), await hm(n, Cx, "true"), await hm(n, hs, JSON.stringify(a)), await gm(n, "COMMIT", []);
    } catch (o) {
      throw await gm(n, "ROLLBACK", []), o;
    }
  } finally {
    await dxe(n);
  }
}
function axe(e, t, n) {
  n ? e[t] = 1 : delete e[t];
}
async function oxe(e, t, n) {
  if (n === void 0) {
    await gm(e, "DELETE FROM ItemTable WHERE key = ?", [t]);
    return;
  }
  await hm(e, t, n);
}
async function hm(e, t, n) {
  await gm(e, "INSERT INTO ItemTable (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", [t, n]);
}
async function cxe(e, t = !1) {
  const r = (await import("@vscode/sqlite3")).default.Database,
    s = t ? Ixe : Axe,
    i = await new Promise((a, o) => {
      const l = new r(e, s, d => {
        d ? o(d) : a(l);
      });
    });
  return await gm(i, `PRAGMA busy_timeout = ${bxe}`, []), i;
}
async function lxe(e, t, n) {
  return new Promise((r, s) => {
    e.all(t, n, (i, a) => i ? s(i) : r(a));
  });
}
async function gm(e, t, n) {
  return new Promise((r, s) => {
    e.run(t, n, i => i ? s(i) : r());
  });
}
async function dxe(e) {
  return new Promise((t, n) => {
    e.close(r => r ? n(r) : t());
  });
}
function uxe(e, t) {
  if (e === void 0) return;
  const n = JSON.parse(typeof e == "string" ? e : e.toString("utf8"));
  if (!h_(n)) throw new Error(`Storage value ${t} is not a JSON object`);
  return n;
}
function h_(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Aht(e) {
  if (!h_(e) || e.version !== 1 || typeof e.requestedByPid != "number" || !Number.isSafeInteger(e.requestedByPid) || typeof e.relaunchToken != "string" || !G0(e.relaunchToken)) throw new Error("Invalid pending local-mode data import marker");
  return {
    version: 1,
    requestedByPid: e.requestedByPid,
    relaunchToken: e.relaunchToken
  };
}
function Mht(e) {
  if (!h_(e) || e.version !== 1 || e.kind !== "error" || typeof e.message != "string") throw new Error("Invalid local-mode data import result");
  return {
    version: 1,
    kind: "error",
    message: e.message
  };
}
async function mxe(e, t) {
  await At.mkdir(it(e), {
    recursive: !0
  });
  const n = `${e}.${process.pid}.${St()}.tmp`;
  await At.writeFile(n, JSON.stringify(t), {
    encoding: "utf8",
    mode: 384
  }), await At.rm(e, {
    force: !0
  }), await At.rename(n, e);
}
async function Px(e, t, n, r) {
  const s = Al(n);
  r.error(`[local-mode-data-import] ${s}`);
  const i = {
    version: 1,
    kind: "error",
    message: s
  };
  await mxe(L(e, __), i), await At.rm(t, {
    force: !0
  }), await Ga(L(e, Vo), r);
}
async function Ga(e, t) {
  if (!(await ae.exists(e))) return;
  const n = L(it(e), `${Dx}${St()}`);
  try {
    await ae.rename(e, n);
  } catch (r) {
    if (fm(r)) return;
    throw r;
  }
  pxe(n, t);
}
function pxe(e, t) {
  ae.rm(e).catch(n => {
    t.warn(`[local-mode-data-import] failed to remove ${e}: ${Al(n)}`);
  });
}
function Pht(e, t) {
  At.readdir(e, {
    withFileTypes: !0
  }).then(n => {
    const r = [Dx, `${Vo}.cleanup-`, `${_m}.cleanup-`];
    for (const s of n) s.isDirectory() && r.some(i => s.name.startsWith(i)) && pxe(L(e, s.name), t);
  }).catch(n => {
    t.warn(`[local-mode-data-import] failed to scan detached cleanup directories: ${Al(n)}`);
  });
}
async function hxe(e) {
  await At.mkdir(e, {
    recursive: !0
  });
  const t = L(e, vxe),
    n = L(t, "pid"),
    r = Date.now() + wxe,
    s = St();
  for (;;) {
    let i = !1;
    try {
      await At.mkdir(t), i = !0;
    } catch (o) {
      if (!f_(o, "EEXIST")) throw o;
    }
    if (i) {
      try {
        await At.writeFile(n, JSON.stringify({
          pid: process.pid,
          token: s
        }), {
          encoding: "utf8",
          mode: 384
        });
      } catch (o) {
        throw await At.rm(t, {
          recursive: !0,
          force: !0
        }), o;
      }
      return async () => {
        (await Nx(n))?.token === s && (await At.rm(t, {
          recursive: !0,
          force: !0
        }));
      };
    }
    const a = await Nx(n);
    if (a === void 0) {
      if ((await Dht(t)) >= Exe) {
        await Nht(t);
        continue;
      }
      if (Date.now() >= r) throw new vm("Timed out waiting for another local-mode data import");
      await new Promise(o => setTimeout(o, 100));
      continue;
    }
    if (g_(a.pid)) {
      if (Date.now() >= r) throw new vm(`Timed out waiting for local-mode data import process ${a.pid}`);
      await new Promise(o => setTimeout(o, 100));
      continue;
    }
    try {
      await At.unlink(n);
    } catch (o) {
      if (!fm(o)) throw o;
      continue;
    }
    try {
      await At.rmdir(t);
    } catch (o) {
      if (!fm(o) && !f_(o, "ENOTEMPTY")) throw o;
    }
  }
}
async function Nht(e) {
  const t = L(e, "cleanup");
  let n;
  try {
    n = await At.open(t, "wx", 384), await n.writeFile(JSON.stringify({
      pid: process.pid,
      token: St()
    }), "utf8"), await n.close(), n = void 0, await At.rm(e, {
      recursive: !0,
      force: !0
    });
  } catch (r) {
    if (await n?.close(), f_(r, "EEXIST")) {
      const s = await Nx(t);
      if (s !== void 0 && !g_(s.pid)) try {
        await At.unlink(t);
      } catch (i) {
        if (!fm(i)) throw i;
      }
      return;
    }
    if (fm(r)) return;
    throw r;
  }
}
async function Dht(e) {
  try {
    return Date.now() - (await At.stat(e)).mtimeMs;
  } catch {
    return Number.POSITIVE_INFINITY;
  }
}