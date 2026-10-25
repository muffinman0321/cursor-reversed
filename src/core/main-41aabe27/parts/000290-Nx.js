async function Nx(e) {
  for (let t = 0; t < 5; t++) try {
    const n = JSON.parse(await At.readFile(e, "utf8"));
    return h_(n) && typeof n.pid == "number" && Number.isSafeInteger(n.pid) && n.pid > 0 && typeof n.token == "string" && G0(n.token) ? {
      pid: n.pid,
      token: n.token
    } : void 0;
  } catch {
    await new Promise(n => setTimeout(n, 20));
  }
}
async function Oht(e, t) {
  const n = L(e, "User"),
    r = L(e, Vo),
    s = L(e, _m),
    i = await ae.exists(n),
    a = await ae.exists(s);
  if (!i && a) try {
    await ae.rename(s, n);
  } catch (o) {
    throw new vm(`Could not restore the original User directory after an interrupted import: ${Al(o)}`);
  } else i && a && (await Ga(s, t));
  (await ae.exists(Eb(e))) || (await Ga(r, t));
}
async function gxe(e, t) {
  const n = await fxe(e),
    r = await fxe(t);
  if (n === r) throw new Error("Source and target Cursor user-data paths must be different");
}
async function fxe(e) {
  let t;
  try {
    t = await At.realpath(e);
  } catch {
    t = xn(ln(e));
  }
  return process.platform === "win32" ? t.toLowerCase() : t;
}
function g_(e) {
  try {
    return process.kill(e, 0), !0;
  } catch (t) {
    return !f_(t, "ESRCH");
  }
}
async function Lht(e, t) {
  const n = Date.now() + t;
  for (; g_(e);) {
    if (Date.now() >= n) return !1;
    await new Promise(r => setTimeout(r, 100));
  }
  return !0;
}
function fm(e) {
  return f_(e, "ENOENT");
}
function f_(e, t) {
  return typeof e == "object" && e !== null && "code" in e && e.code === t;
}
function Al(e) {
  return e instanceof Error ? e.message : String(e);
}
var _xe,
  __,
  Vo,
  _m,
  bb,
  Dx,
  vxe,
  Txe,
  Ox,
  Lx,
  Ux,
  xx,
  kxe,
  Sxe,
  yxe,
  wxe,
  Exe,
  bxe,
  Rxe,
  Cxe,
  vm,
  Ixe,
  Axe,
  Mxe = g({
    "localModeDataImport.js"() {
      "use strict";

      p(), be(), no(), Bn(), fn(), Wl(), wk(), nxe(), _xe = "pending-local-mode-data-import.json", __ = "local-mode-data-import-result.json", Vo = "User.local-mode-import-staging", _m = "User.local-mode-import-rollback", bb = "User.local-mode-import-backup-", Dx = "User.local-mode-import-cleanup-", vxe = "local-mode-data-import.lock", Txe = "code.lock", Ox = "state.vscdb", Lx = "secret://cursorAuth/openAIKey", Ux = "cursorAuth/openAIKey", xx = "composerData:", kxe = "composerData;", Sxe = "task-", yxe = 15e3, wxe = 5 * 6e4, Exe = 5e3, bxe = 5e3, Rxe = 720 * 60 * 6e4, Cxe = 1, vm = class extends Error {}, Ixe = 1, Axe = 2;
    }
  }),
  Rb,
  Uht = g({
    "localModeDataImportMainService.js"() {
      "use strict";

      p(), Wl(), ze(), dd(), Vt(), te(), Mxe(), Rb = class {
        constructor(e, t, n, r) {
          this.environmentMainService = e, this.encryptionMainService = t, this.lifecycleMainService = n, this.logService = r;
        }
        async getAvailability() {
          if (!ti.localMode) return {
            kind: "unavailable"
          };
          this.previousImportErrorPromise ??= yht(this.environmentMainService.userDataPath);
          const e = await this.previousImportErrorPromise;
          return e !== void 0 ? {
            kind: "error",
            message: e,
            replacedChatCount: await this.countReplacedChats()
          } : (await Mx()) ? {
            kind: "available",
            replacedChatCount: await this.countReplacedChats()
          } : {
            kind: "unavailable"
          };
        }
        async countReplacedChats() {
          try {
            return await kht(this.environmentMainService.userDataPath);
          } catch (e) {
            this.logService.warn(`[local-mode-data-import] failed to count replaced chats: ${e instanceof Error ? e.message : String(e)}`);
            return;
          }
        }
        async stageImport(e) {
          if (!ti.localMode) return {
            kind: "error",
            message: "Cursor data import is only available in local mode"
          };
          const t = p_();
          if (!(await Mx(t))) return {
            kind: "source-missing"
          };
          if (await rxe(t)) return {
            kind: "source-running"
          };
          try {
            const n = e.baseUrl.trim(),
              r = e.apiKey.trim();
            if (!n || !r) return {
              kind: "error",
              message: "Base URL and API Key are required."
            };
            const s = await this.encryptionMainService.encrypt(r);
            return {
              kind: "staged",
              relaunchToken: await Sht(this.environmentMainService.userDataPath, {
                baseUrl: n,
                encryptedApiKey: s,
                defaultAgentRunMode: e.defaultAgentRunMode
              }, this.logService)
            };
          } catch (n) {
            return {
              kind: "error",
              message: n instanceof Error ? n.message : String(n)
            };
          }
        }
        async relaunchPreparedImport(e) {
          if (!ti.localMode) throw new Error("Cursor data import is only available in local mode");
          await this.lifecycleMainService.relaunch({
            addArgs: [`--local-mode-data-import-token=${e}`]
          });
        }
      }, Rb = W([w(0, je), w(1, gc), w(2, ft), w(3, Z)], Rb);
    }
  });
function xht(e, t) {
  const n = ln(e),
    r = ln(t);
  if (n === r) return !0;
  const s = r.endsWith(Fn) ? r : `${r}${Fn}`;
  return n.startsWith(s);
}
var Fht = g({
  "worktreePathContainment.js"() {
    "use strict";

    p(), be();
  }
});
async function Wht(e, t, n) {
  let r;
  try {
    r = ln(await t.realpath(e));
  } catch (i) {
    if (Ght(i)) return 0;
    r = ln(e);
  }
  try {
    const i = await t.stat(r);
    if (!i.isDirectory) return i.size;
  } catch (i) {
    return n(r, i), 0;
  }
  return Fx(r, new Set([r]), r, t, n);
}
async function Fx(e, t, n, r, s) {
  let i = 0,
    a;
  try {
    a = await r.readDirectory(e);
  } catch (o) {
    return s(e, o), 0;
  }
  for (const o of a) {
    if (o.name === ".git") continue;
    const l = L(e, o.name);
    if (o.isSymbolicLink) {
      i += await Bht(l, t, n, r, s);
      continue;
    }
    if (!t.has(l)) if (t.add(l), o.isDirectory) i += await Fx(l, t, n, r, s);else try {
      i += (await r.stat(l)).size;
    } catch (d) {
      s(l, d);
    }
  }
  return i;
}
async function Bht(e, t, n, r, s) {
  let i;
  try {
    i = ln(await r.realpath(e));
  } catch (a) {
    return s(e, a), 0;
  }
  if (!xht(i, n) || t.has(i)) return 0;
  t.add(i);
  try {
    const a = await r.stat(i);
    return a.isDirectory ? Fx(i, t, n, r, s) : a.size;
  } catch (a) {
    return s(i, a), 0;
  }
}
function Ght(e) {
  return typeof e == "object" && e !== null && "code" in e && e.code === "ENOENT";
}
var Vht = g({
  "worktreeSizeWalk.js"() {
    "use strict";

    p(), be(), Fht();
  }
});
import { promises as Wx } from "fs";
var Pxe,
  Cb,
  $ht = g({
    "worktreeCleanupMainService.js"() {
      "use strict";

      p(), te(), Vht(), Pxe = {
        realpath: async e => Wx.realpath(e),
        stat: async e => {
          const t = await Wx.stat(e);
          return {
            isDirectory: t.isDirectory(),
            size: t.size
          };
        },
        readDirectory: async e => (await Wx.readdir(e, {
          withFileTypes: !0
        })).map(n => ({
          name: n.name,
          isSymbolicLink: n.isSymbolicLink(),
          isDirectory: n.isDirectory()
        }))
      }, Cb = class {
        constructor(e) {
          this.logService = e, this.nextLeaseId = 1;
        }
        async getWorktreeSizeBytes(e) {
          let t = !1;
          return Wht(e, Pxe, (r, s) => {
            t || this.isFileNotFoundError(s) || (t = !0, this.logService.warn(`[WorktreeCleanupMainService] Unexpected error calculating size for ${r}:`, s));
          });
        }
        async tryAcquireCleanupLeaseForOwner(e, t) {
          if (this.activeLease) {
            this.logService.info(`[WorktreeCleanupMainService] Rejecting cleanup lease for owner=${e} reason="${t}" because owner=${this.activeLease.owner} leaseId=${this.activeLease.leaseId} is active`);
            return;
          }
          const n = this.nextLeaseId++;
          return this.activeLease = {
            leaseId: n,
            owner: e,
            reason: t,
            startTime: Date.now()
          }, this.logService.info(`[WorktreeCleanupMainService] Granted cleanup lease id=${n} owner=${e} reason="${t}"`), n;
        }
        async releaseCleanupLease(e) {
          if (!this.activeLease) {
            this.logService.warn(`[WorktreeCleanupMainService] Attempted to release unknown cleanup lease id=${e}`);
            return;
          }
          if (this.activeLease.leaseId !== e) {
            this.logService.warn(`[WorktreeCleanupMainService] Attempted to release cleanup lease id=${e} but active lease id=${this.activeLease.leaseId} belongs to owner=${this.activeLease.owner}`);
            return;
          }
          this.logRelease(this.activeLease, "released"), this.activeLease = void 0;
        }
        async releaseCleanupLeasesForOwner(e, t) {
          !this.activeLease || this.activeLease.owner !== e || (this.logRelease(this.activeLease, t), this.activeLease = void 0);
        }
        logRelease(e, t) {
          const n = Date.now() - e.startTime;
          this.logService.info(`[WorktreeCleanupMainService] Releasing cleanup lease id=${e.leaseId} owner=${e.owner} reason="${e.reason}" releaseReason="${t}" heldForMs=${n}`);
        }
        isFileNotFoundError(e) {
          return typeof e == "object" && e !== null && "code" in e && e.code === "ENOENT";
        }
      }, Cb = W([w(0, Z)], Cb);
    }
  }),
  Bx,
  jht = g({
    "worktreeCleanupMainService.js"() {
      "use strict";

      p(), ne(), Bx = Q("worktreeCleanupMainService");
    }
  });
function Nxe(e) {
  return e === "none" || e === "folder" || e === "multi-root";
}
function Gx(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Dxe(e) {
  if (!Gx(e)) return xxe;
  const t = Array.isArray(e.selectedModels) ? e.selectedModels.flatMap(r => {
    if (!Gx(r) || typeof r.modelId != "string") return [];
    const s = Array.isArray(r.parameters) ? r.parameters.flatMap(i => Gx(i) && typeof i.id == "string" && typeof i.value == "string" ? [{
      id: i.id,
      value: i.value
    }] : []) : [];
    return [{
      modelId: r.modelId,
      parameters: s
    }];
  }) : [];
  return {
    modelName: t.length > 0 ? t.map(r => r.modelId).join(",") : typeof e.modelName == "string" && e.modelName.length > 0 ? e.modelName : "default",
    maxMode: typeof e.maxMode == "boolean" ? e.maxMode : !1,
    useExperimentalModelOptOut: typeof e.useExperimentalModelOptOut == "boolean" ? e.useExperimentalModelOptOut : void 0,
    selectedModels: t.length > 0 ? t : e.selectedModels === null ? null : void 0
  };
}
function Oxe(e) {
  if (e.status === "skipped") return;
  const t = e.status === "completed" ? "succeeded" : e.status === "failed" || e.status === "interrupted" ? "failed" : e.status === "canceled" ? "other" : "active";
  return {
    runId: e.id,
    at: e.claimedAt,
    outcome: t
  };
}
var Ib,
  Vx,
  Lxe,
  Uxe,
  v_,
  $x,
  Ab,
  xxe,
  jx,
  Hx = g({
    "localScheduledTasks.js"() {
      "use strict";

      p(), ne(), Ib = 2, Vx = 20, Lxe = 80, Uxe = 1e4, v_ = 2 * 6e4, $x = 10080 * 6e4, Ab = $x / 6e4, xxe = {
        modelName: "default",
        maxMode: !1,
        selectedModels: [{
          modelId: "default",
          parameters: []
        }]
      }, jx = Q("localScheduledTasksMainService");
    }
  });
function qx(e) {
  return e.trim().replace(/\s+/g, " ");
}
function Kx(e, t, n) {
  const r = new Set();
  for (const s of e.split(",")) {
    if (s.length === 0) return;
    const i = s.split("/");
    if (i.length > 2) return;
    const a = i[0] ?? "";
    if (a.length === 0 || i.length === 2 && (i[1]?.length ?? 0) === 0) return;
    const o = i.length === 2 ? Number(i[1]) : 1;
    if (!Number.isInteger(o) || o <= 0) return;
    let l, d;
    if (a === "*") l = t, d = n;else if (a.includes("-")) {
      const u = a.split("-");
      if (u.length !== 2 || (u[0]?.length ?? 0) === 0 || (u[1]?.length ?? 0) === 0) return;
      l = Number(u[0]), d = Number(u[1]);
    } else l = Number(a), d = i.length === 2 ? n : l;
    if (!Number.isInteger(l) || !Number.isInteger(d) || l < t || d > n || l > d) return;
    for (let u = l; u <= d; u += o) r.add(u);
  }
  return r.size > 0 ? r : void 0;
}
function zx(e) {
  const t = qx(e).split(" ");
  if (t.length !== 5) return;
  const [n, r, s, i, a] = t;
  if (s !== "*" || i !== "*") return;
  const o = Kx(n, 0, 59),
    l = Kx(r, 0, 23),
    d = Kx(a, 0, 7);
  if (!(!o || !l || !d)) return {
    minute: o,
    hour: l,
    dayOfWeek: new Set([...d].map(u => u === 7 ? 0 : u))
  };
}
function Yx(e) {
  const t = Xx.get(e);
  if (t !== void 0) return t ?? void 0;
  let n;
  try {
    n = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short"
    });
  } catch {
    n = null;
  }
  return Xx.set(e, n), n ?? void 0;
}
function Fxe(e, t) {
  const n = {};
  for (const r of t.formatToParts(new Date(e))) r.type !== "literal" && (n[r.type] = r.value);
  return {
    year: Number(n.year),
    minute: Number(n.minute),
    hour: Number(n.hour) % 24,
    month: Number(n.month),
    dayOfMonth: Number(n.day),
    dayOfWeek: Gxe[n.weekday ?? ""] ?? 0
  };
}
function Hht(e, t) {
  return e.minute.has(t.minute) && e.hour.has(t.hour) && e.dayOfWeek.has(t.dayOfWeek);
}
function Jx(e) {
  return zx(e) !== void 0;
}
function Wxe(e) {
  return e.trim().length > 0 && Yx(e) !== void 0;
}
function qht(e, t, n) {
  const r = zx(e),
    s = Yx(n);
  if (!r || !s || !Number.isFinite(t)) return;
  let i = Math.floor(t / T_) * T_ + T_;
  for (let a = 0; a < Bxe; a++) {
    if (Hht(r, Fxe(i, s))) return i;
    i += T_;
  }
}
function Kht(e, t) {
  const n = Yx(t);
  if (!n) return;
  const r = Fxe(e, n);
  return [String(r.year).padStart(4, "0"), String(r.month).padStart(2, "0"), String(r.dayOfMonth).padStart(2, "0"), String(r.hour).padStart(2, "0"), String(r.minute).padStart(2, "0")].join("-");
}
function zht(e) {
  const t = zx(e);
  return t !== void 0 && t.minute.size === 1 && t.hour.size === 1;
}
var T_,
  Bxe,
  Gxe,
  Xx,
  Vxe = g({
    "localSchedule.js"() {
      "use strict";

      p(), T_ = 6e4, Bxe = 360 * 60, Gxe = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
      }, Xx = new Map();
    }
  });
function Mb(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Yht(e) {
  return e.length === 0 ? "none" : "folder";
}
function Jht(e, t) {
  switch (e) {
    case "none":
      return t.length === 0;
    case "folder":
    case "multi-root":
      return t.length > 0;
    default:
      {
        const n = e;
        throw new Error(`Unsupported workspace kind: ${n}`);
      }
  }
}
function Xht(e) {
  return e === "claimed" || e === "starting" || e === "running" || e === "needs_attention" || e === "completed" || e === "failed" || e === "canceled" || e === "interrupted" || e === "skipped";
}
function Qht(e) {
  if (!(!Mb(e) || typeof e.runId != "string" || typeof e.at != "number" || e.outcome !== "active" && e.outcome !== "succeeded" && e.outcome !== "failed" && e.outcome !== "other")) return {
    runId: e.runId,
    at: e.at,
    outcome: e.outcome
  };
}
function Zht(e, t) {
  if (!Mb(e) || typeof e.id != "string" || typeof e.taskId != "string" || e.workspaceUri !== void 0 && typeof e.workspaceUri != "string" || e.executionMode !== void 0 && e.executionMode !== "local" || typeof e.scheduledFor != "number" || e.trigger !== "schedule" && e.trigger !== "manual" || !Xht(e.status) || typeof e.claimedAt != "number") return;
  const n = {
    id: e.id,
    taskId: e.taskId,
    workspaceUri: typeof e.workspaceUri == "string" ? e.workspaceUri : t.workspaceUri,
    executionMode: e.executionMode === "local" ? e.executionMode : t.executionMode,
    scheduledFor: e.scheduledFor,
    trigger: e.trigger,
    status: e.status,
    claimedAt: e.claimedAt,
    startedAt: typeof e.startedAt == "number" ? e.startedAt : void 0,
    completedAt: typeof e.completedAt == "number" ? e.completedAt : void 0,
    agentId: typeof e.agentId == "string" ? e.agentId : void 0,
    resolvedModel: typeof e.resolvedModel == "string" ? e.resolvedModel : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    skipReason: e.skipReason === "missed" || e.skipReason === "overlap" || e.skipReason === "duplicate_wall_clock" ? e.skipReason : void 0,
    missedRunAcknowledgedAt: typeof e.missedRunAcknowledgedAt == "number" ? e.missedRunAcknowledgedAt : void 0,
    claimToken: typeof e.claimToken == "string" ? e.claimToken : void 0,
    claimOwner: typeof e.claimOwner == "string" ? e.claimOwner : void 0
  };
  return (n.status === "claimed" || n.status === "starting" || n.status === "running" || n.status === "needs_attention") && (!n.claimToken || !n.claimOwner) ? {
    ...n,
    status: "interrupted",
    completedAt: n.completedAt ?? n.claimedAt,
    error: "The persisted run state was incomplete",
    claimToken: void 0,
    claimOwner: void 0
  } : n;
}
function egt(e) {
  const t = qx(e);
  if (Jx(t)) return t;
  const n = t.split(" ");
  if (n.length !== 5) return;
  const r = n.map(s => s.split(",").filter(i => i.length > 0).join(",")).join(" ");
  return r !== t && Jx(r) ? r : void 0;
}
function tgt(e, t) {
  if (!Mb(e) || typeof e.id != "string" || typeof e.revision != "number" || typeof e.ownerAuthId != "string" || typeof e.name != "string" || typeof e.prompt != "string" || typeof e.enabled != "boolean" || typeof e.workspaceId != "string" || typeof e.workspaceUri != "string" || typeof e.workspaceLabel != "string" || e.executionMode !== "local" || typeof e.schedule != "string" || typeof e.timeZone != "string" || typeof e.createdAt != "number" || typeof e.updatedAt != "number" || !Array.isArray(e.runs) || !Wxe(e.timeZone)) return;
  const n = egt(e.schedule);
  if (n === void 0) return;
  const r = e.runTarget === "same-chat" ? "same-chat" : "new-chat",
    s = t === 1 ? Yht(e.workspaceUri) : Nxe(e.workspaceKind) ? e.workspaceKind : void 0;
  if (s === void 0 || !Jht(s, e.workspaceUri) || s === "none" && e.workspaceId !== kd.id) return;
  const i = [];
  for (const o of e.runs.slice(0, Vx)) {
    const l = Zht(o, {
      workspaceUri: e.workspaceUri,
      executionMode: e.executionMode
    });
    if (l === void 0) return;
    i.push(l);
  }
  const a = [];
  if (e.runStats !== void 0) {
    if (!Array.isArray(e.runStats)) return;
    for (const o of e.runStats.slice(-Ab)) {
      const l = Qht(o);
      if (l === void 0) return;
      a.push(l);
    }
  }
  for (const o of i) {
    const l = Oxe(o);
    if (l !== void 0) {
      const d = a.findIndex(u => u.runId === l.runId);
      d >= 0 ? a[d] = l : a.push(l);
    }
  }
  return {
    id: e.id,
    revision: e.revision,
    ownerAuthId: e.ownerAuthId,
    name: e.name,
    prompt: e.prompt,
    enabled: e.enabled,
    workspaceId: e.workspaceId,
    workspaceKind: s,
    workspaceUri: e.workspaceUri,
    workspaceLabel: e.workspaceLabel,
    executionMode: e.executionMode,
    runTarget: r,
    continuationAgentId: r === "same-chat" && typeof e.continuationAgentId == "string" ? e.continuationAgentId : void 0,
    modelConfig: Dxe(e.modelConfig),
    schedule: n,
    timeZone: e.timeZone,
    nextRunAt: typeof e.nextRunAt == "number" ? e.nextRunAt : void 0,
    lastScheduledWallClockKey: typeof e.lastScheduledWallClockKey == "string" ? e.lastScheduledWallClockKey : void 0,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt,
    runs: i,
    runStats: a.sort((o, l) => o.at - l.at).slice(-Ab)
  };
}
function ngt(e) {
  if (!Mb(e) || !Array.isArray(e.tasks)) return;
  const t = e.schemaVersion;
  if (t !== 1 && t !== Ib) return;
  const n = [];
  for (const r of e.tasks) {
    const s = tgt(r, t);
    if (s === void 0) return;
    n.push(s);
  }
  return {
    schemaVersion: Ib,
    tasks: n
  };
}
function Tm(e) {
  const {
    lastScheduledWallClockKey: t,
    runs: n,
    ...r
  } = e;
  return {
    ...r,
    runs: n.map(Qx)
  };
}
function Qx(e) {
  const {
    claimToken: t,
    claimOwner: n,
    missedRunAcknowledgedAt: r,
    ...s
  } = e;
  return s;
}