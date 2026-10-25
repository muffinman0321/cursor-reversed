function ase(e) {
  return e === "hcDark" || e === "hcLight";
}
function mee(e) {
  return e === "dark" || e === "hcDark";
}
var ef,
  lN,
  yC = W({
    "theme.js"() {
      "use strict";

      I(), ef = (e => (e.DARK = "dark", e.LIGHT = "light", e.HIGH_CONTRAST_DARK = "hcDark", e.HIGH_CONTRAST_LIGHT = "hcLight", e))(ef || {}), lN = (e => (e.VS = "vs", e.VS_DARK = "vs-dark", e.HC_BLACK = "hc-black", e.HC_LIGHT = "hc-light", e))(lN || {});
    }
  });
function jS(e) {
  return {
    id: e
  };
}
function Gbn(e) {
  switch (e) {
    case ef.DARK:
      return lN.VS_DARK;
    case ef.HIGH_CONTRAST_DARK:
      return lN.HC_BLACK;
    case ef.HIGH_CONTRAST_LIGHT:
      return lN.HC_LIGHT;
    default:
      return lN.VS;
  }
}
function yx(e) {
  return gos.onColorThemeChange(e);
}
var Gr,
  pos,
  ewi,
  mos,
  fjc,
  gos,
  GW,
  us = W({
    "themeService.js"() {
      "use strict";

      I(), Si(), Ct(), we(), nt(), pr(), yC(), Gr = vn("themeService"), pos = Oe.file, ewi = Oe.folder, mos = {
        ThemingContribution: "base.contributions.theming"
      }, fjc = class extends Ee {
        constructor() {
          super(), this.themingParticipants = [], this.themingParticipants = [], this.onThemingParticipantAddedEmitter = this._register(new be());
        }
        onColorThemeChange(e) {
          return this.themingParticipants.push(e), this.onThemingParticipantAddedEmitter.fire(e), en(() => {
            const t = this.themingParticipants.indexOf(e);
            this.themingParticipants.splice(t, 1);
          });
        }
        get onThemingParticipantAdded() {
          return this.onThemingParticipantAddedEmitter.event;
        }
        getThemingParticipants() {
          return this.themingParticipants;
        }
      }, gos = new fjc(), yn.add(mos.ThemingContribution, gos), GW = class extends Ee {
        constructor(e) {
          super(), this.themeService = e, this.theme = e.getColorTheme(), this._register(this.themeService.onDidColorThemeChange(t => this.onThemeChange(t)));
        }
        onThemeChange(e) {
          this.theme = e, this.updateStyles();
        }
        updateStyles() {}
        getColor(e, t) {
          let n = this.theme.getColor(e);
          return n && t && (n = t(n, this.theme)), n ? n.toString() : null;
        }
      };
    }
  });
function fos(e) {
  const t = [];
  typeof e == "number" && t.push("code/timeOrigin", e);
  function n(s, o) {
    t.push(s, o?.startTime ?? Date.now());
  }
  function i() {
    const s = [];
    for (let o = 0; o < t.length; o += 2) s.push({
      name: t[o],
      startTime: t[o + 1]
    });
    return s;
  }
  function r(s) {
    for (let o = t.length - 2; o >= 0; o -= 2) t[o] === s && t.splice(o, 2);
  }
  return {
    mark: n,
    getMarks: i,
    clearMarks: r
  };
}
function xHg() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return fos();
    {
      const e = new Map();
      return {
        mark(t, n) {
          if (!e.has(t)) {
            const [i] = performance.getEntriesByName(t, "mark");
            i && e.set(t, i.startTime);
          }
          e.has(t) && performance.clearMarks(t), performance.mark(t, n);
        },
        clearMarks(t) {
          e.delete(t), performance.clearMarks(t);
        },
        getMarks() {
          let t = performance.timeOrigin;
          typeof t != "number" && (t = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const n = [];
          for (const [r, s] of e) n.push({
            name: r,
            startTime: s
          });
          for (const r of performance.getEntriesByType("mark")) n.push({
            name: r.name,
            startTime: r.startTime
          });
          n.sort((r, s) => r.startTime - s.startTime);
          const i = [{
            name: "code/timeOrigin",
            startTime: Math.round(t)
          }];
          for (const r of n) i.push({
            name: r.name,
            startTime: Math.round(t + r.startTime)
          });
          return i;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return fos(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), fos();
}
function AHg(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = xHg()), e.MonacoPerformanceMarks;
}
function vjc(e) {
  _os = e;
}
function vos(e, t, n, i) {
  if (_os && !(typeof performance != "object" || typeof performance.measure != "function")) try {
    if (i?.track) {
      const r = performance.measure;
      r(e, {
        start: t,
        end: n,
        detail: {
          devtools: {
            dataType: "track-entry",
            track: i.track,
            ...(i.trackGroup ? {
              trackGroup: i.trackGroup
            } : {}),
            ...(i.color ? {
              color: i.color
            } : {})
          }
        }
      });
    } else performance.measure(e, t, n);
  } catch {}
}
var twi,
  Vl,
  jbn,
  nwi,
  _jc,
  _os,
  Sx = W({
    "performance.js"() {
      "use strict";

      I(), twi = AHg(globalThis), Vl = twi.mark, jbn = twi.getMarks, nwi = twi.clearMarks, _jc = "Cursor startup", _os = !1;
    }
  });
function bjc(e) {
  return JSON.stringify(e, RHg);
}
function CY(e) {
  let t = JSON.parse(e);
  return t = d$(t), t;
}
function RHg(e, t) {
  return t instanceof RegExp ? {
    $mid: 2,
    source: t.source,
    flags: t.flags
  } : t;
}
function d$(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return Ae.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let n = 0; n < e.length; ++n) {
    const i = e[n];
    if (i !== null && typeof i == "object") {
      const r = d$(i, t + 1);
      r !== i && (e[n] = r);
    }
  } else {
    if (e instanceof Ai || e instanceof Uint8Array) return e;
    for (const n in e) if (yjc.call(e, n)) {
      const i = e[n];
      if (i !== null && typeof i == "object") {
        const r = d$(i, t + 1);
        r !== i && (e[n] = r);
      }
    }
  }
  return e;
}
var yjc,
  f2 = W({
    "marshalling.js"() {
      "use strict";

      I(), Fo(), Qt(), yjc = Object.prototype.hasOwnProperty;
    }
  });
function MHg() {
  return {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: []
  };
}
function iwi(e) {
  let t = Number.isFinite(e) ? Math.max(0, e) : 0;
  const n = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  for (; t >= 1024 && i < n.length - 1;) t /= 1024, i++;
  const r = i === 0 || t >= 100 ? 0 : t >= 10 ? 1 : 2;
  return `${t.toFixed(r)} ${n[i]}`;
}
var Vbn,
  bos,
  DHg,
  PHg,
  Sjc,
  kjc,
  wjc,
  LHg,
  NHg,
  OHg,
  FHg,
  BHg,
  rwi = W({
    "storageSizeBreakdown.js"() {
      "use strict";

      I(), Vbn = "composerConvHeaders:", bos = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"], DHg = new Map(bos.map((e, t) => [e, t])), PHg = bos.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"), Sjc = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"], kjc = ["chats", "messages", "agentBlobs", "otherKv"], wjc = ["settings", "composerIndex", ...Sjc], LHg = [...wjc, ...kjc], NHg = 3600 * 1e3, OHg = 1024 * 1024, FHg = 512 * 1024 * 1024, BHg = 900 * 1e3;
    }
  }),
  lBt,
  yos,
  O9e,
  qbn,
  Sos = W({
    "storage.js"() {
      "use strict";

      I(), gn(), Ct(), we(), f2(), Ir(), rwi(), lBt = (e => (e[e.STORAGE_DOES_NOT_EXIST = 0] = "STORAGE_DOES_NOT_EXIST", e[e.STORAGE_IN_MEMORY = 1] = "STORAGE_IN_MEMORY", e))(lBt || {}), yos = class DKm extends Ee {
        constructor(t, n = Object.create(null)) {
          super(), this.database = t, this.options = n, this._onDidChangeStorage = this._register(new _V()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new qO(DKm.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
        }
        registerListeners() {
          this._register(this.database.onDidChangeItemsExternal(t => this.onDidChangeItemsExternal(t)));
        }
        onDidChangeItemsExternal(t) {
          this._onDidChangeStorage.pause();
          try {
            t.changed?.forEach((n, i) => this.acceptExternal(i, n)), t.deleted?.forEach(n => this.acceptExternal(n, void 0));
          } finally {
            this._onDidChangeStorage.resume();
          }
        }
        acceptExternal(t, n) {
          if (this.state === 2 || this.hasUnacknowledgedWrite(t)) return;
          let i = !1;
          wf(n) ? i = this.cache.delete(t) : this.cache.get(t) !== n && (this.cache.set(t, n), i = !0), i && this._onDidChangeStorage.fire({
            key: t,
            external: !0
          });
        }
        get items() {
          return this.cache;
        }
        get size() {
          return this.cache.size;
        }
        async init() {
          this.state === 0 && (this.state = 1, this.options.hint !== 0 && (this.cache = await this.database.getItems()));
        }
        collectionBulkInsert(t, n) {
          return this.database.collectionBulkInsert(t, n);
        }
        collectionUpsertIfPreferred(t, n) {
          return this.database.collectionUpsertIfPreferred(t, n);
        }
        collectionDeleteMany(t, n) {
          return this.database.collectionDeleteMany(t, n);
        }
        collectionQuery(t, n) {
          return this.database.collectionQuery(t, n);
        }
        cursorDiskKVGet(t, n) {
          return this.database.cursorDiskKVGet(t, n);
        }
        cursorDiskKVGetWithLogs(t) {
          return this.database.cursorDiskKVGetWithLogs(t);
        }
        cursorDiskKVGetBatch(t) {
          return this.database.cursorDiskKVGetBatch(t);
        }
        cursorDiskKVSet(t, n) {
          return this.database.cursorDiskKVSet(t, n);
        }
        cursorDiskKVSetIfAbsent(t, n) {
          return this.database.cursorDiskKVSetIfAbsent(t, n);
        }
        cursorDiskKVReplaceIfEquals(t, n, i) {
          return this.database.cursorDiskKVReplaceIfEquals(t, n, i);
        }
        cursorDiskKVSetBinary(t, n) {
          return this.database.cursorDiskKVSetBinary(t, n);
        }
        cursorDiskKVSetBinaryBatch(t) {
          return this.database.cursorDiskKVSetBinaryBatch(t);
        }
        cursorDiskKVSetBatch(t, n) {
          return this.database.cursorDiskKVSetBatch(t, n);
        }
        cursorDiskKVGetBinary(t) {
          return this.database.cursorDiskKVGetBinary(t);
        }
        cursorDiskKVDelete(t, n) {
          return this.database.cursorDiskKVDelete(t, n);
        }
        cursorDiskKVClearPrefix(t) {
          return this.database.cursorDiskKVClearPrefix(t);
        }
        cursorDiskKVGetPrefix(t) {
          return this.database.cursorDiskKVGetPrefix(t);
        }
        cursorDiskKVGetPrefixKeys(t) {
          return this.database.cursorDiskKVGetPrefixKeys(t);
        }
        cursorDiskKVGetPrefixBinary(t) {
          return this.database.cursorDiskKVGetPrefixBinary(t);
        }
        get(t, n) {
          const i = this.cache.get(t);
          return wf(i) ? n : i;
        }
        getBoolean(t, n) {
          const i = this.get(t);
          return wf(i) ? n : i === "true";
        }
        getNumber(t, n) {
          const i = this.get(t);
          return wf(i) ? n : parseFloat(i);
        }
        getObject(t, n) {
          const i = this.get(t);
          return wf(i) ? n : CY(i);
        }
        async set(t, n, i = !1) {
          if (this.state === 2) return;
          if (wf(n)) return this.delete(t, i);
          const r = up(n) || Array.isArray(n) ? bjc(n) : String(n);
          if (this.cache.get(t) !== r) return this.cache.set(t, r), this.pendingInserts.set(t, r), this.pendingDeletes.delete(t), this._onDidChangeStorage.fire({
            key: t,
            external: i
          }), this.doFlush();
        }
        async delete(t, n = !1) {
          if (!(this.state === 2 || !this.cache.delete(t))) return this.pendingDeletes.has(t) || this.pendingDeletes.add(t), this.pendingInserts.delete(t), this._onDidChangeStorage.fire({
            key: t,
            external: n
          }), this.doFlush();
        }
        async optimize(t) {
          if (this.state !== 2) return await this.flush(0), this.database.optimize(t);
        }
        async getStorageStats() {
          return this.database.getStorageStats?.();
        }
        async getVacuumState() {
          if (this.state !== 2) return this.database.getVacuumState?.();
        }
        async getStorageSizeBreakdown(t) {
          return this.database.getStorageSizeBreakdown?.(t);
        }
        async cancelStorageSizeBreakdown() {
          await this.database.cancelStorageSizeBreakdown?.();
        }
        async close() {
          return this.pendingClose || (this.pendingClose = this.doClose()), this.pendingClose;
        }
        async doClose() {
          this.state = 2;
          try {
            await this.doFlush(0);
          } catch {}
          await this.database.close(() => this.cache), this.cache = new Map(), this.pendingInserts = new Map(), this.pendingDeletes = new Set();
        }
        get hasPending() {
          return this.pendingInserts.size > 0 || this.pendingDeletes.size > 0;
        }
        hasUnacknowledgedWrite(t) {
          return this.pendingInserts.has(t) || this.pendingDeletes.has(t) || this.unacknowledgedKeys.has(t);
        }
        markAcknowledged(t) {
          t.insert?.forEach((n, i) => this.unacknowledgedKeys.delete(i)), t.delete?.forEach(n => this.unacknowledgedKeys.delete(n));
        }
        async flushPending() {
          if (!this.hasPending) return;
          const t = {
            insert: this.pendingInserts,
            delete: this.pendingDeletes
          };
          return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), t.insert.forEach((n, i) => this.unacknowledgedKeys.add(i)), t.delete.forEach(n => this.unacknowledgedKeys.add(n)), this.database.updateItems(t, n => this.markAcknowledged(n)).finally(() => {
            if (this.markAcknowledged(t), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
          });
        }
        async flush(t) {
          if (!(this.state === 2 || this.pendingClose)) return this.doFlush(t);
        }
        async doFlush(t) {
          return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), t);
        }
        async whenFlushed() {
          if (this.hasPending) return new Promise(t => this.whenFlushedCallbacks.push(t));
        }
        isInMemory() {
          return this.options.hint === 1;
        }
      }, yos.DEFAULT_FLUSH_DELAY = 100, O9e = yos, qbn = class {
        constructor() {
          this.onDidChangeItemsExternal = It.None, this.items = new Map();
        }
        async getItems() {
          return this.items;
        }
        async collectionBulkInsert(e, t) {}
        async collectionUpsertIfPreferred(e, t) {
          return {
            applied: 0,
            rejected: []
          };
        }
        async collectionDeleteMany(e, t) {}
        async collectionQuery(e, t) {
          return [];
        }
        async cursorDiskKVGet(e, t) {
          t?.(`[storage] InMemoryStorageDatabase.cursorDiskKVGet: ${e} undefined`);
        }
        async cursorDiskKVGetWithLogs(e) {
          return {
            result: void 0,
            logs: [`[storage] InMemoryStorageDatabase.cursorDiskKVGetWithLogs: ${e} undefined`]
          };
        }
        async cursorDiskKVGetBatch(e) {
          return [];
        }
        async cursorDiskKVSet(e, t) {}
        async cursorDiskKVSetIfAbsent(e, t) {
          return !0;
        }
        async cursorDiskKVReplaceIfEquals(e, t, n) {
          return !1;
        }
        async cursorDiskKVSetBinary(e, t) {}
        async cursorDiskKVSetBinaryBatch(e) {}
        async cursorDiskKVSetBatch(e, t) {
          return t === void 0;
        }
        async cursorDiskKVGetBinary(e) {}
        async cursorDiskKVDelete(e) {}
        async cursorDiskKVClearPrefix(e) {}
        async cursorDiskKVGetPrefix(e) {
          return [];
        }
        async cursorDiskKVGetPrefixKeys(e) {
          return [];
        }
        async getStorageSizeBreakdown(e) {
          return MHg();
        }
        async cancelStorageSizeBreakdown() {}
        async cursorDiskKVGetPrefixBinary(e) {
          return [];
        }
        async updateItems(e) {
          e.insert?.forEach((t, n) => this.items.set(n, t)), e.delete?.forEach(t => this.items.delete(t));
        }
        async optimize(e) {}
        async close() {}
      };
    }
  }),
  rv,
  cse,
  tf = W({
    "environment.js"() {
      "use strict";

      I(), nt(), rv = vn("environmentService"), cse = rv;
    }
  }),
  Cjc,
  Tjc,
  uBt,
  Ejc,
  kos,
  IYe,
  zbn,
  I6,
  gee = W({
    "ternarySearchTree.js"() {
      "use strict";

      I(), br(), Ls(), Cjc = class {
        constructor() {
          this._value = "", this._pos = 0;
        }
        reset(e) {
          return this._value = e, this._pos = 0, this;
        }
        next() {
          return this._pos += 1, this;
        }
        hasNext() {
          return this._pos < this._value.length - 1;
        }
        cmp(e) {
          const t = e.charCodeAt(0),
            n = this._value.charCodeAt(this._pos);
          return t - n;
        }
        value() {
          return this._value[this._pos];
        }
      }, Tjc = class {
        constructor(e = !0) {
          this._caseSensitive = e;
        }
        reset(e) {
          return this._value = e, this._from = 0, this._to = 0, this.next();
        }
        hasNext() {
          return this._to < this._value.length;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
            if (e) this._from++;else break;
          } else e = !1;
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? byi(e, this._value, 0, e.length, this._from, this._to) : Jmt(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, uBt = class {
        constructor(e = !0, t = !0) {
          this._splitOnBackslash = e, this._caseSensitive = t;
        }
        reset(e) {
          this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
          for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
            const n = this._value.charCodeAt(t);
            if (!(n === 47 || this._splitOnBackslash && n === 92)) break;
          }
          return this.next();
        }
        hasNext() {
          return this._to < this._valueLen;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._valueLen; this._to++) {
            const t = this._value.charCodeAt(this._to);
            if (t === 47 || this._splitOnBackslash && t === 92) {
              if (e) this._from++;else break;
            } else e = !1;
          }
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? byi(e, this._value, 0, e.length, this._from, this._to) : Jmt(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, Ejc = class {
        constructor(e, t) {
          this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
        }
        reset(e) {
          return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new uBt(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
        }
        next() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
        }
        hasNext() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
        }
        cmp(e) {
          if (this._states[this._stateIdx] === 1) return Ufe(e, this._value.scheme);
          if (this._states[this._stateIdx] === 2) return Ufe(e, this._value.authority);
          if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
          if (this._states[this._stateIdx] === 4) return k5(e, this._value.query);
          if (this._states[this._stateIdx] === 5) return k5(e, this._value.fragment);
          throw new Error();
        }
        value() {
          if (this._states[this._stateIdx] === 1) return this._value.scheme;
          if (this._states[this._stateIdx] === 2) return this._value.authority;
          if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
          if (this._states[this._stateIdx] === 4) return this._value.query;
          if (this._states[this._stateIdx] === 5) return this._value.fragment;
          throw new Error();
        }
      }, kos = class U4a {
        static wrap(t) {
          return t === void 0 ? U4a.Val : t;
        }
        static unwrap(t) {
          return t === U4a.Val ? void 0 : t;
        }
      }, kos.Val = Symbol("undefined_placeholder"), IYe = kos, zbn = class {
        constructor() {
          this.height = 1;
        }
        isEmpty() {
          return !this.left && !this.mid && !this.right && this.value === void 0;
        }
        rotateLeft() {
          const e = this.right;
          return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
        }
        rotateRight() {
          const e = this.left;
          return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
        }
        updateHeight() {
          this.height = 1 + Math.max(this.heightLeft, this.heightRight);
        }
        balanceFactor() {
          return this.heightRight - this.heightLeft;
        }
        get heightLeft() {
          return this.left?.height ?? 0;
        }
        get heightRight() {
          return this.right?.height ?? 0;
        }
      }, I6 = class Gni {
        static forUris(t = () => !1, n = () => !1) {
          return new Gni(new Ejc(t, n));
        }
        static forPaths(t = !1) {
          return new Gni(new uBt(void 0, !t));
        }
        static forStrings() {
          return new Gni(new Cjc());
        }
        static forConfigKeys() {
          return new Gni(new Tjc());
        }
        constructor(t) {
          this._iter = t;
        }
        clear() {
          this._root = void 0;
        }
        fill(t, n) {
          if (n) {
            const i = n.slice(0);
            Fvn(i);
            for (const r of i) this.set(r, t);
          } else {
            const i = t.slice(0);
            Fvn(i);
            for (const r of i) this.set(r[0], r[1]);
          }
        }
        set(t, n) {
          const i = this._iter.reset(t);
          let r;
          this._root || (this._root = new zbn(), this._root.segment = i.value());
          const s = [];
          for (r = this._root;;) {
            const a = i.cmp(r.segment);
            if (a > 0) r.left || (r.left = new zbn(), r.left.segment = i.value()), s.push([-1, r]), r = r.left;else if (a < 0) r.right || (r.right = new zbn(), r.right.segment = i.value()), s.push([1, r]), r = r.right;else if (i.hasNext()) i.next(), r.mid || (r.mid = new zbn(), r.mid.segment = i.value()), s.push([0, r]), r = r.mid;else break;
          }
          const o = IYe.unwrap(r.value);
          r.value = IYe.wrap(n), r.key = t;
          for (let a = s.length - 1; a >= 0; a--) {
            const c = s[a][1];
            c.updateHeight();
            const l = c.balanceFactor();
            if (l < -1 || l > 1) {
              const u = s[a][0],
                h = s[a + 1][0];
              if (u === 1 && h === 1) s[a][1] = c.rotateLeft();else if (u === -1 && h === -1) s[a][1] = c.rotateRight();else if (u === 1 && h === -1) c.right = s[a + 1][1] = s[a + 1][1].rotateRight(), s[a][1] = c.rotateLeft();else if (u === -1 && h === 1) c.left = s[a + 1][1] = s[a + 1][1].rotateLeft(), s[a][1] = c.rotateRight();else throw new Error();
              if (a > 0) switch (s[a - 1][0]) {
                case -1:
                  s[a - 1][1].left = s[a][1];
                  break;
                case 1:
                  s[a - 1][1].right = s[a][1];
                  break;
                case 0:
                  s[a - 1][1].mid = s[a][1];
                  break;
              } else this._root = s[0][1];
            }
          }
          return o;
        }
        get(t) {
          return IYe.unwrap(this._getNode(t)?.value);
        }
        _getNode(t) {
          const n = this._iter.reset(t);
          let i = this._root;
          for (; i;) {
            const r = n.cmp(i.segment);
            if (r > 0) i = i.left;else if (r < 0) i = i.right;else if (n.hasNext()) n.next(), i = i.mid;else break;
          }
          return i;
        }
        has(t) {
          const n = this._getNode(t);
          return !(n?.value === void 0 && n?.mid === void 0);
        }
        delete(t) {
          return this._delete(t, !1);
        }
        deleteSuperstr(t) {
          return this._delete(t, !0);
        }
        _delete(t, n) {
          const i = this._iter.reset(t),
            r = [];
          let s = this._root;
          for (; s;) {
            const o = i.cmp(s.segment);
            if (o > 0) r.push([-1, s]), s = s.left;else if (o < 0) r.push([1, s]), s = s.right;else if (i.hasNext()) i.next(), r.push([0, s]), s = s.mid;else break;
          }
          if (s) {
            if (n ? (s.left = void 0, s.mid = void 0, s.right = void 0, s.height = 1) : (s.key = void 0, s.value = void 0), !s.mid && !s.value) if (s.left && s.right) {
              const o = this._min(s.right);
              if (o.key) {
                const {
                  key: a,
                  value: c,
                  segment: l
                } = o;
                this._delete(o.key, !1), s.key = a, s.value = c, s.segment = l;
              }
            } else {
              const o = s.left ?? s.right;
              if (r.length > 0) {
                const [a, c] = r[r.length - 1];
                switch (a) {
                  case -1:
                    c.left = o;
                    break;
                  case 0:
                    c.mid = o;
                    break;
                  case 1:
                    c.right = o;
                    break;
                }
              } else this._root = o;
            }
            for (let o = r.length - 1; o >= 0; o--) {
              const a = r[o][1];
              a.updateHeight();
              const c = a.balanceFactor();
              if (c > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), r[o][1] = a.rotateLeft()) : c < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), r[o][1] = a.rotateRight()), o > 0) switch (r[o - 1][0]) {
                case -1:
                  r[o - 1][1].left = r[o][1];
                  break;
                case 1:
                  r[o - 1][1].right = r[o][1];
                  break;
                case 0:
                  r[o - 1][1].mid = r[o][1];
                  break;
              } else this._root = r[0][1];
            }
          }
        }
        _min(t) {
          for (; t.left;) t = t.left;
          return t;
        }
        findSubstr(t) {
          const n = this._iter.reset(t);
          let i = this._root,
            r;
          for (; i;) {
            const s = n.cmp(i.segment);
            if (s > 0) i = i.left;else if (s < 0) i = i.right;else if (n.hasNext()) n.next(), r = IYe.unwrap(i.value) || r, i = i.mid;else break;
          }
          return i && IYe.unwrap(i.value) || r;
        }
        findSuperstr(t) {
          return this._findSuperstrOrElement(t, !1);
        }
        _findSuperstrOrElement(t, n) {
          const i = this._iter.reset(t);
          let r = this._root;
          for (; r;) {
            const s = i.cmp(r.segment);
            if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (i.hasNext()) i.next(), r = r.mid;else return r.mid ? this._entries(r.mid) : n ? IYe.unwrap(r.value) : void 0;
          }
        }
        hasElementOrSubtree(t) {
          return this._findSuperstrOrElement(t, !0) !== void 0;
        }
        forEach(t) {
          for (const [n, i] of this) t(i, n);
        }
        *[Symbol.iterator]() {
          yield* this._entries(this._root);
        }
        _entries(t) {
          const n = [];
          return this._dfsEntries(t, n), n[Symbol.iterator]();
        }
        _dfsEntries(t, n) {
          t && (t.left && this._dfsEntries(t.left, n), t.value !== void 0 && n.push([t.key, IYe.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, n), t.right && this._dfsEntries(t.right, n));
        }
        _isBalanced() {
          const t = n => {
            if (!n) return !0;
            const i = n.balanceFactor();
            return i < -1 || i > 1 ? !1 : t(n.left) && t(n.right);
          };
          return t(this._root);
        }
      };
    }
  });
function _ue(e) {
  return !!(e.capabilities & 2);
}
function wos(e) {
  return !!(e.capabilities & 262144) && typeof e.readdirWithMetadata == "function";
}
function Cos(e) {
  return !!(e.capabilities & 8);
}
function Ijc(e) {
  return !!(e.capabilities & 131072);
}
function F9e(e) {
  return !!(e.capabilities & 4);
}
function Tos(e) {
  return !!(e.capabilities & 16);
}
function Eos(e) {
  return _ue(e) ? !!(e.capabilities & 16384) : !1;
}
function xjc(e) {
  return _ue(e) ? !!(e.capabilities & 32768) : !1;
}
function UHg(e) {
  return !!(e.capabilities & 65536);
}
function $Hg(e) {
  return !!(e.capabilities & 2048);
}
function WP(e, t) {
  return swi.create(e, t);
}
function aft(e) {
  return e || WP(k(2023, null), "Unknown");
}
function Ajc(e, t) {
  return e.name = t ? `${t} (FileSystemError)` : "FileSystemError", e;
}
function xYe(e) {
  if (!e) return "Unknown";
  if (e instanceof swi) return e.code;
  const t = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!t) return "Unknown";
  switch (t[1]) {
    case "EntryExists":
      return "EntryExists";
    case "EntryIsADirectory":
      return "EntryIsADirectory";
    case "EntryNotADirectory":
      return "EntryNotADirectory";
    case "EntryNotFound":
      return "EntryNotFound";
    case "EntryTooLarge":
      return "EntryTooLarge";
    case "EntryWriteLocked":
      return "EntryWriteLocked";
    case "NoPermissions":
      return "NoPermissions";
    case "Unavailable":
      return "Unavailable";
  }
  return "Unknown";
}
function ZO(e) {
  if (e instanceof qT) return e.fileOperationResult;
  if (Ia(e)) return 11;
  switch (xYe(e)) {
    case "EntryNotFound":
      return 1;
    case "EntryIsADirectory":
      return 0;
    case "EntryNotADirectory":
      return 9;
    case "EntryWriteLocked":
      return 5;
    case "NoPermissions":
      return 6;
    case "EntryExists":
      return 4;
    case "EntryTooLarge":
      return 7;
    default:
      return 10;
  }
}
function Rjc(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
async function Mjc(e, t) {
  if (!t.hasProvider(Ae.from({
    scheme: e.scheme
  }))) return new Promise(n => {
    const i = t.onDidChangeFileSystemProviderRegistrations(r => {
      r.scheme === e.scheme && r.added && (i.dispose(), n());
    });
  });
}
function Djc(e) {
  const t = typeof e == "string" || e?.scheme === ft.vscodeRemote;
  return typeof e != "string" && e?.scheme === ft.file ? 1024 * zT.MB : t ? 10 * zT.MB : Fl ? 50 * zT.MB : 1024 * zT.MB;
}