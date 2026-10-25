var Fp,
  hs,
  yWe,
  qC,
  _W,
  wk = g({
    "storage.js"() {
      "use strict";

      p(), le(), re(), j(), ua(), tt(), uW(), ne(), Ws(), Fp = "__$__isNewStorageMarker", hs = "__$__targetStorageMarker", yWe = Q("storageService"), qC = class j5e extends Y {
        constructor(t = {
          flushInterval: j5e.DEFAULT_FLUSH_INTERVAL
        }) {
          super(), this._onDidChangeValue = this._register(new mT()), this._onDidChangeTarget = this._register(new mT()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new N()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new Ot()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new Br(() => this.doFlushWhenIdle(), t.flushInterval));
        }
        get vscodeService() {
          return this;
        }
        onDidChangeValue(t, n, r) {
          return O.filter(this._onDidChangeValue.event, s => s.scope === t && (n === void 0 || s.key === n), r);
        }
        doFlushWhenIdle() {
          this.runFlushWhenIdle.value = b0(() => {
            this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
          });
        }
        shouldFlushWhenIdle() {
          return !0;
        }
        stopFlushWhenIdle() {
          wr([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
        }
        initialize() {
          return this.initializationPromise || (this.initializationPromise = (async () => {
            Pt("code/willInitStorage");
            try {
              await this.doInitialize();
            } finally {
              Pt("code/didInitStorage");
            }
            this.flushWhenIdleScheduler.schedule();
          })()), this.initializationPromise;
        }
        emitDidChangeValue(t, n) {
          const {
            key: r,
            external: s
          } = n;
          if (r === hs) {
            switch (t) {
              case -1:
                this._applicationKeyTargets = void 0;
                break;
              case 0:
                this._profileKeyTargets = void 0;
                break;
              case 1:
                this._workspaceKeyTargets = void 0;
                break;
            }
            this._onDidChangeTarget.fire({
              scope: t
            });
          } else this._onDidChangeValue.fire({
            scope: t,
            key: r,
            target: this.getKeyTargets(t)[r],
            external: s
          });
        }
        emitWillSaveState(t) {
          this._onWillSaveState.fire({
            reason: t
          });
        }
        get(t, n, r) {
          return this.getStorage(n)?.get(t, r) ?? r;
        }
        getBoolean(t, n, r) {
          return this.getStorage(n)?.getBoolean(t, r) ?? r;
        }
        getNumber(t, n, r) {
          return this.getStorage(n)?.getNumber(t, r) ?? r;
        }
        getObject(t, n, r) {
          return this.getStorage(n)?.getObject(t, r) ?? r;
        }
        storeAll(t, n) {
          this.withPausedEmitters(() => {
            for (const r of t) this.store(r.key, r.value, r.scope, r.target, n);
          });
        }
        store(t, n, r, s, i = !1) {
          if (yr(n)) {
            this.remove(t, r, i);
            return;
          }
          this.withPausedEmitters(() => {
            this.updateKeyTarget(t, r, s), this.getStorage(r)?.set(t, n, i);
          });
        }
        remove(t, n, r = !1) {
          this.withPausedEmitters(() => {
            this.updateKeyTarget(t, n, void 0), this.getStorage(n)?.delete(t, r);
          });
        }
        withPausedEmitters(t) {
          this._onDidChangeValue.pause(), this._onDidChangeTarget.pause();
          try {
            t();
          } finally {
            this._onDidChangeValue.resume(), this._onDidChangeTarget.resume();
          }
        }
        keys(t, n) {
          const r = [],
            s = this.getKeyTargets(t);
          for (const i of Object.keys(s)) s[i] === n && r.push(i);
          return r;
        }
        updateKeyTarget(t, n, r, s = !1) {
          const i = this.getKeyTargets(n);
          typeof r == "number" ? i[t] !== r && (i[t] = r, this.getStorage(n)?.set(hs, JSON.stringify(i), s)) : typeof i[t] == "number" && (delete i[t], this.getStorage(n)?.set(hs, JSON.stringify(i), s));
        }
        get workspaceKeyTargets() {
          return this._workspaceKeyTargets || (this._workspaceKeyTargets = this.loadKeyTargets(1)), this._workspaceKeyTargets;
        }
        get profileKeyTargets() {
          return this._profileKeyTargets || (this._profileKeyTargets = this.loadKeyTargets(0)), this._profileKeyTargets;
        }
        get applicationKeyTargets() {
          return this._applicationKeyTargets || (this._applicationKeyTargets = this.loadKeyTargets(-1)), this._applicationKeyTargets;
        }
        getKeyTargets(t) {
          switch (t) {
            case -1:
              return this.applicationKeyTargets;
            case 0:
              return this.profileKeyTargets;
            default:
              return this.workspaceKeyTargets;
          }
        }
        loadKeyTargets(t) {
          const n = this.getStorage(t);
          return n ? jC(n) : Object.create(null);
        }
        isNew(t) {
          return this.getBoolean(Fp, t) === !0;
        }
        async collectionBulkInsert(t, n) {
          return this.getStorage(-1)?.collectionBulkInsert(t, n);
        }
        async collectionUpsertIfPreferred(t, n) {
          return this.getStorage(-1)?.collectionUpsertIfPreferred(t, n) ?? {
            applied: 0,
            rejected: n.map(r => r.pk)
          };
        }
        async collectionDeleteMany(t, n) {
          return this.getStorage(-1)?.collectionDeleteMany(t, n);
        }
        async collectionQuery(t, n) {
          return this.getStorage(-1)?.collectionQuery(t, n) ?? [];
        }
        async cursorDiskKVGet(t, n) {
          return this.getStorage(-1)?.cursorDiskKVGet(t, n);
        }
        async cursorDiskKVGetWithLogs(t) {
          return (await this.getStorage(-1)?.cursorDiskKVGetWithLogs(t)) ?? {
            result: void 0,
            logs: [`[storage] StorageService.cursorDiskKVGetWithLogs: ${t} undefined storage`]
          };
        }
        async cursorDiskKVGetBatch(t) {
          return (await this.getStorage(-1)?.cursorDiskKVGetBatch(t)) ?? [];
        }
        async cursorDiskKVSet(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSet(t, n);
        }
        async cursorDiskKVSetIfAbsent(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(t, n) ?? !1;
        }
        async cursorDiskKVReplaceIfEquals(t, n, r) {
          return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(t, n, r) ?? !1;
        }
        async cursorDiskKVSetBinary(t, n) {
          return this.getStorage(-1)?.cursorDiskKVSetBinary(t, n);
        }
        async cursorDiskKVSetBinaryBatch(t) {
          return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(t);
        }
        async cursorDiskKVSetBatch(t, n) {
          return (await this.getStorage(-1)?.cursorDiskKVSetBatch(t, n)) ?? !1;
        }
        async cursorDiskKVGetBinary(t) {
          return this.getStorage(-1)?.cursorDiskKVGetBinary(t);
        }
        async cursorDiskKVDelete(t, n) {
          return this.getStorage(-1)?.cursorDiskKVDelete(t, n);
        }
        async cursorDiskKVClearPrefix(t) {
          return this.getStorage(-1)?.cursorDiskKVClearPrefix(t);
        }
        async cursorDiskKVGetPrefix(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefix(t) ?? [];
        }
        async cursorDiskKVGetPrefixKeys(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefixKeys(t) ?? [];
        }
        async cursorDiskKVGetPrefixBinary(t) {
          return this.getStorage(-1)?.cursorDiskKVGetPrefixBinary(t) ?? [];
        }
        cursorDiskKVOnShouldSave(t) {
          return this.onDiskShouldSaveCallbacks.push(t), {
            dispose: () => {
              this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(n => n !== t);
            }
          };
        }
        async flushStorage(t) {
          await this.getStorage(t)?.flush(0);
        }
        async flush(t = 0) {
          this._onWillSaveState.fire({
            reason: t
          });
          const n = this.getStorage(-1),
            r = this.getStorage(0),
            s = this.getStorage(1);
          switch (t) {
            case 0:
              for (const i of this.onDiskShouldSaveCallbacks) try {
                i(t).catch(console.error);
              } catch {}
              await Zn.settled([n?.whenFlushed() ?? Promise.resolve(), r?.whenFlushed() ?? Promise.resolve(), s?.whenFlushed() ?? Promise.resolve()]);
              break;
            case 1:
              for (const i of this.onDiskShouldSaveCallbacks) try {
                await i(t);
              } catch (a) {
                console.error(a);
              }
              await Zn.settled([n?.flush(0) ?? Promise.resolve(), r?.flush(0) ?? Promise.resolve(), s?.flush(0) ?? Promise.resolve()]);
              break;
          }
        }
        async log() {
          const t = this.getStorage(-1)?.items ?? new Map(),
            n = this.getStorage(0)?.items ?? new Map(),
            r = this.getStorage(1)?.items ?? new Map();
          return SWe(t, n, r, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
        }
        async optimize(t, n) {
          return await this.flush(), this.getStorage(t)?.optimize(n);
        }
        async getStorageStats(t) {
          return this.getStorage(t)?.getStorageStats();
        }
        async getVacuumState(t) {
          return this.getStorage(t)?.getVacuumState();
        }
        async getStorageSizeBreakdown(t, n) {
          return this.getStorage(t)?.getStorageSizeBreakdown(n);
        }
        async cancelStorageSizeBreakdown(t) {
          await this.getStorage(t)?.cancelStorageSizeBreakdown();
        }
        async switch(t, n) {
          return this.emitWillSaveState(0), kWe(t) ? this.switchToProfile(t, n) : this.switchToWorkspace(t, n);
        }
        canSwitchProfile(t, n) {
          return !(t.id === n.id || HC(n) && HC(t));
        }
        switchData(t, n, r) {
          this.withPausedEmitters(() => {
            const s = new Set();
            for (const [i, a] of t) s.add(i), n.get(i) !== a && this.emitDidChangeValue(r, {
              key: i,
              external: !0
            });
            for (const [i] of n.items) s.has(i) || this.emitDidChangeValue(r, {
              key: i,
              external: !0
            });
          });
        }
      }, qC.DEFAULT_FLUSH_INTERVAL = 60 * 1e3, _W = qC;
    }
  });
function vW(e) {
  return e.lastUpdatedAt ?? e.createdAt ?? 0;
}
function TW(e) {
  return e.isArchived === !0;
}
function kW(e) {
  return e.isArchived === !1;
}
function SW(e, t) {
  const n = TW(e),
    r = TW(t);
  if (r && !n && !kW(e)) return !1;
  if (n && !r && !kW(t)) return !0;
  const s = vW(e),
    i = vW(t);
  return s !== i ? s > i : n !== r ? n : !0;
}
var yW = g({
  "stickyArchiveRowMerge.js"() {
    "use strict";

    p();
  }
});
import { fork as wWe } from "child_process";
function EWe(e, t) {
  let n,
    r = !1,
    s = !1,
    i;
  const a = () => {
    s = !0, i !== void 0 && (clearTimeout(i), i = void 0), n && !n.killed && n.kill();
  };
  return {
    promise: new Promise((l, d) => {
      try {
        const m = Yt.asFileUri("bootstrap-fork").fsPath,
          f = {
            ...process.env,
            VSCODE_ESM_ENTRYPOINT: "vs/base/parts/storage/node/storageSizeScanMain",
            VSCODE_STORAGE_SIZE_SCAN_PATH: e,
            VSCODE_PIPE_LOGGING: "true",
            VSCODE_VERBOSE_LOGGING: "false",
            VSCODE_PROCESS_TITLE: t ? `storage-size-scan:${t}` : "storage-size-scan"
          };
        t && (f.VSCODE_STORAGE_SIZE_SCAN_CATEGORY = t), n = wWe(m, ["--type=storageSizeScan"], {
          env: f,
          stdio: ["ignore", "ignore", "ignore", "ipc"]
        });
      } catch (m) {
        return d(m);
      }
      i = setTimeout(() => {
        u(new Error(`Storage size scan timed out after ${BC}ms`)), n && !n.killed && n.kill();
      }, BC);
      const u = (m, f) => {
        if (!r) {
          if (r = !0, i !== void 0 && (clearTimeout(i), i = void 0), m) {
            d(s ? new ct() : m);
            return;
          }
          l(f);
        }
      };
      n.on("message", m => {
        if (!(!m || typeof m != "object")) {
          if ("ok" in m && m.ok === !0 && "breakdown" in m) {
            u(void 0, m.breakdown);
            return;
          }
          "ok" in m && m.ok === !1 && "error" in m && u(new Error(String(m.error)));
        }
      }), n.on("error", m => u(m)), n.on("exit", (m, f) => {
        if (!r) {
          if (s) {
            u(new ct());
            return;
          }
          u(new Error(`Storage size scan exited (code=${m}, signal=${f})`));
        }
      });
    }),
    kill: a
  };
}
var bWe = g({
  "storageSizeScanChild.js"() {
    "use strict";

    p(), Ge(), $e(), Op();
  }
});
function RWe(e) {
  return {
    get: (t, n = []) => new Promise((r, s) => {
      e.get(t, n, (i, a) => {
        if (i) return s(i);
        r(a);
      });
    }),
    exec: t => new Promise((n, r) => {
      e.exec(t, s => {
        if (s) return r(s);
        n();
      });
    }),
    close: () => new Promise(t => {
      e.close(() => t());
    })
  };
}
async function CWe(e, t) {
  const n = nW("key", t);
  if (!n) return {
    id: t,
    bytes: 0,
    keyCount: 0
  };
  const r = await e.get(`SELECT COUNT(*) AS keyCount, COALESCE(SUM(${tW()}), 0) AS bytes FROM cursorDiskKV WHERE ${n}`);
  return {
    id: t,
    bytes: Number(r?.bytes ?? 0),
    keyCount: Number(r?.keyCount ?? 0)
  };
}
async function IWe(e, t = Dp) {
  const n = [];
  for (const r of t) {
    const s = await CWe(e, r);
    (s.bytes > 0 || s.keyCount > 0) && n.push(s);
  }
  return n;
}
var AWe = g({
  "storageSizeScanRunner.js"() {
    "use strict";

    p(), Op();
  }
});
import * as Bi from "fs";
import { tmpdir as wW } from "os";
function MWe() {
  const e = [];
  for (const [t, n] of Object.entries(Ek)) {
    const r = n.columns.map(s => `${s.name} ${s.type}`).join(", ");
    e.push(`CREATE TABLE IF NOT EXISTS ${t} (${n.pkColumn} TEXT PRIMARY KEY, ${r}, value TEXT);`), n.indexes.forEach((s, i) => {
      e.push(`CREATE INDEX IF NOT EXISTS idx_${t}_${i} ON ${t} (${s.join(", ")});`);
    });
  }
  return e;
}
function EW(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e);
}
function bW(e) {
  return `"${e.replaceAll('"', '""')}"`;
}
async function RW(e) {
  const t = await Bi.promises.statfs(e);
  return t.bavail * t.bsize;
}
async function PWe(e) {
  try {
    return (await Bi.promises.stat(e)).isDirectory() ? (await Bi.promises.access(e, Bi.constants.W_OK | Bi.constants.X_OK), !0) : !1;
  } catch {
    return !1;
  }
}
async function NWe(e = process.env) {
  if (ee) return wW();
  for (const t of [e.SQLITE_TMPDIR, e.TMPDIR, "/var/tmp", "/usr/tmp", "/tmp", "."]) if (t && (await PWe(t))) return t;
  return wW();
}