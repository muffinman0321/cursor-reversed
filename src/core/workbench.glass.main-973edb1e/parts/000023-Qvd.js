function Qvd(t) {
  const e = t.categories.filter(r => r.id !== "sqliteFree" && r.id !== "wal" && r.id !== "sqliteOverhead").reduce((r, s) => r + s.bytes, 0),
    n = Math.max(0, t.fileBytes - t.freeBytes),
    i = Math.max(0, n - e);
  return i <= 0 ? {
    ...t,
    categories: t.categories.filter(r => r.id !== "sqliteOverhead")
  } : D3o(t, {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: [{
      id: "sqliteOverhead",
      bytes: i,
      keyCount: 0
    }]
  });
}
function Nke(t) {
  let e = Number.isFinite(t) ? Math.max(0, t) : 0;
  const n = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  for (; e >= 1024 && i < n.length - 1;) e /= 1024, i++;
  const r = i === 0 || e >= 100 ? 0 : e >= 10 ? 1 : 2;
  return `${e.toFixed(r)} ${n[i]}`;
}
function QZy(t) {
  return t.fileBytes + t.walBytes;
}
function Zvd(t) {
  return [...t].sort((e, n) => {
    if (e.bytes !== n.bytes) return n.bytes - e.bytes;
    const i = N3o.get(e.id) ?? C9t.length,
      r = N3o.get(n.id) ?? C9t.length;
    return i - r;
  });
}
function ZZy(t) {
  return t.key === nti;
}
function JZy(t) {
  const e = Zvd(t.filter(r => r.bytes > 0));
  if (e.length <= T1r + 1) return e.map(Jvd);
  const n = e.slice(0, T1r),
    i = e.slice(T1r);
  return [...n.map(Jvd), {
    key: nti,
    bytes: i.reduce((r, s) => r + s.bytes, 0),
    categories: i
  }];
}
function Jvd(t) {
  return {
    key: t.id,
    bytes: t.bytes,
    categories: [t]
  };
}
function k9t(t, e) {
  for (const n of t.categories) if (n.id === e) return n.bytes;
  return 0;
}
function eJy(t, e) {
  for (const n of t.categories) if (n.id === e) return n.keyCount;
  return 0;
}
function tJy(t) {
  const e = k9t(t, "chats") + k9t(t, "messages") + k9t(t, "composerIndex"),
    n = eJy(t, "chats"),
    i = k9t(t, "agentBlobs") + k9t(t, "agentCheckpoints") + k9t(t, "agentArtifacts"),
    r = k9t(t, "sqliteFree") + t.walBytes;
  return [{
    id: "deleteOldChats",
    title: "Delete old chats",
    description: e > 0 || n > 0 ? `${Nke(e)} in conversations, messages, and the chat index. Remove chats older than a chosen age.` : "Clear conversations older than a chosen age. No chat payloads are stored in this database yet.",
    buttonLabel: "Review\u2026",
    commandId: "glass.deleteOldChats"
  }, {
    id: "gcAgentKvBlobs",
    title: "Garbage-collect agent blobs",
    description: i > 0 ? `${Nke(i)} in agent blobs, checkpoints, and artifacts. Collect unreferenced blobs and reclaim pages.` : "Walk live conversations and delete unreferenced agent KV blobs. Nothing to collect yet.",
    buttonLabel: "Clean Up",
    commandId: "glass.gcAgentKvBlobs"
  }, {
    id: "reclaimFreeSpace",
    title: "Reclaim unused database pages",
    description: r >= 1 * n_d ? `${Nke(r)} is free SQLite pages or WAL. Incremental vacuum and a WAL checkpoint return that space to the OS, and a rewrite is offered for what they can't.` : "Run incremental vacuum and checkpoint the WAL to return unused space to the OS. Little unused space is sitting around right now.",
    buttonLabel: "Reclaim",
    commandId: "glass.reclaimFreeSpace"
  }];
}
var tti,
  w9t,
  C9t,
  N3o,
  nJy,
  e_d,
  w1r,
  C1r,
  iJy,
  t_d,
  n_d,
  rJy,
  sJy,
  nti,
  T1r,
  Smn = L({
    "storageSizeBreakdown.js"() {
      "use strict";

      E(), tti = "composerConvHeaders:", w9t = {
        chats: {
          label: "Chat conversations",
          description: "Per-chat composerData payloads and optional composerConversationState sidecars"
        },
        messages: {
          label: "Chat messages",
          description: "Per-bubble message bodies (bubbleId:*)"
        },
        agentBlobs: {
          label: "Agent blobs",
          description: "Conversation-state blobs (agentKv:blob:*)"
        },
        agentCheckpoints: {
          label: "Agent checkpoints",
          description: "Turn and bubble checkpoints (agentKv:checkpoint:* / bubbleCheckpoint:*)"
        },
        agentArtifacts: {
          label: "Agent artifacts",
          description: "Persisted agent artifacts (agentKv:artifact:*)"
        },
        checkpoints: {
          label: "File checkpoints",
          description: "Composer file checkpoints (checkpointId:*)"
        },
        diffs: {
          label: "Code diffs",
          description: "Inline diffs, code-block diffs, and undo/redo snapshots"
        },
        cloudAgents: {
          label: "Cloud agents",
          description: "Cached cloud-agent details and metadata"
        },
        composerIndex: {
          label: "Chat index",
          description: "Composer header collection and composer.* ItemTable keys"
        },
        settings: {
          label: "Settings & state",
          description: "VS Code / Cursor ItemTable keys (window state, auth, UI)"
        },
        otherKv: {
          label: "Other KV data",
          description: "cursorDiskKV keys that do not match a known prefix"
        },
        wal: {
          label: "Write-ahead log",
          description: "SQLite WAL sidecar; checkpointed on close or vacuum"
        },
        sqliteOverhead: {
          label: "SQLite overhead",
          description: "B-tree, indexes, and page rounding not counted in value lengths"
        },
        sqliteFree: {
          label: "Reclaimable free space",
          description: "Freelist pages Reclaim can return to the OS"
        }
      }, C9t = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"], N3o = new Map(C9t.map((t, e) => [t, e])), nJy = C9t.filter(t => t !== "wal" && t !== "sqliteFree" && t !== "sqliteOverhead"), e_d = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"], w1r = ["chats", "messages", "agentBlobs", "otherKv"], C1r = ["settings", "composerIndex", ...e_d], iJy = [...C1r, ...w1r], t_d = 3600 * 1e3, n_d = 1024 * 1024, rJy = 512 * 1024 * 1024, sJy = 900 * 1e3, nti = "other", T1r = 5;
    }
  }),
  kmn,
  L3o,
  ntt,
  iti,
  O3o = L({
    "storage.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), uz(), Eo(), Smn(), kmn = (t => (t[t.STORAGE_DOES_NOT_EXIST = 0] = "STORAGE_DOES_NOT_EXIST", t[t.STORAGE_IN_MEMORY = 1] = "STORAGE_IN_MEMORY", t))(kmn || {}), L3o = class Dly extends at {
        constructor(e, n = Object.create(null)) {
          super(), this.database = e, this.options = n, this._onDidChangeStorage = this._register(new Lse()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new lW(Dly.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
        }
        registerListeners() {
          this._register(this.database.onDidChangeItemsExternal(e => this.onDidChangeItemsExternal(e)));
        }
        onDidChangeItemsExternal(e) {
          this._onDidChangeStorage.pause();
          try {
            e.changed?.forEach((n, i) => this.acceptExternal(i, n)), e.deleted?.forEach(n => this.acceptExternal(n, void 0));
          } finally {
            this._onDidChangeStorage.resume();
          }
        }
        acceptExternal(e, n) {
          if (this.state === 2 || this.hasUnacknowledgedWrite(e)) return;
          let i = !1;
          G0(n) ? i = this.cache.delete(e) : this.cache.get(e) !== n && (this.cache.set(e, n), i = !0), i && this._onDidChangeStorage.fire({
            key: e,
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
        collectionBulkInsert(e, n) {
          return this.database.collectionBulkInsert(e, n);
        }
        collectionUpsertIfPreferred(e, n) {
          return this.database.collectionUpsertIfPreferred(e, n);
        }
        collectionDeleteMany(e, n) {
          return this.database.collectionDeleteMany(e, n);
        }
        collectionQuery(e, n) {
          return this.database.collectionQuery(e, n);
        }
        cursorDiskKVGet(e, n) {
          return this.database.cursorDiskKVGet(e, n);
        }
        cursorDiskKVGetWithLogs(e) {
          return this.database.cursorDiskKVGetWithLogs(e);
        }
        cursorDiskKVGetBatch(e) {
          return this.database.cursorDiskKVGetBatch(e);
        }
        cursorDiskKVSet(e, n) {
          return this.database.cursorDiskKVSet(e, n);
        }
        cursorDiskKVSetIfAbsent(e, n) {
          return this.database.cursorDiskKVSetIfAbsent(e, n);
        }
        cursorDiskKVReplaceIfEquals(e, n, i) {
          return this.database.cursorDiskKVReplaceIfEquals(e, n, i);
        }
        cursorDiskKVSetBinary(e, n) {
          return this.database.cursorDiskKVSetBinary(e, n);
        }
        cursorDiskKVSetBinaryBatch(e) {
          return this.database.cursorDiskKVSetBinaryBatch(e);
        }
        cursorDiskKVSetBatch(e, n) {
          return this.database.cursorDiskKVSetBatch(e, n);
        }
        cursorDiskKVGetBinary(e) {
          return this.database.cursorDiskKVGetBinary(e);
        }
        cursorDiskKVDelete(e, n) {
          return this.database.cursorDiskKVDelete(e, n);
        }
        cursorDiskKVClearPrefix(e) {
          return this.database.cursorDiskKVClearPrefix(e);
        }
        cursorDiskKVGetPrefix(e) {
          return this.database.cursorDiskKVGetPrefix(e);
        }
        cursorDiskKVGetPrefixKeys(e) {
          return this.database.cursorDiskKVGetPrefixKeys(e);
        }
        cursorDiskKVGetPrefixBinary(e) {
          return this.database.cursorDiskKVGetPrefixBinary(e);
        }
        get(e, n) {
          const i = this.cache.get(e);
          return G0(i) ? n : i;
        }
        getBoolean(e, n) {
          const i = this.get(e);
          return G0(i) ? n : i === "true";
        }
        getNumber(e, n) {
          const i = this.get(e);
          return G0(i) ? n : parseFloat(i);
        }
        getObject(e, n) {
          const i = this.get(e);
          return G0(i) ? n : _bt(i);
        }
        async set(e, n, i = !1) {
          if (this.state === 2) return;
          if (G0(n)) return this.delete(e, i);
          const r = Sg(n) || Array.isArray(n) ? Kvd(n) : String(n);
          if (this.cache.get(e) !== r) return this.cache.set(e, r), this.pendingInserts.set(e, r), this.pendingDeletes.delete(e), this._onDidChangeStorage.fire({
            key: e,
            external: i
          }), this.doFlush();
        }
        async delete(e, n = !1) {
          if (!(this.state === 2 || !this.cache.delete(e))) return this.pendingDeletes.has(e) || this.pendingDeletes.add(e), this.pendingInserts.delete(e), this._onDidChangeStorage.fire({
            key: e,
            external: n
          }), this.doFlush();
        }
        async optimize(e) {
          if (this.state !== 2) return await this.flush(0), this.database.optimize(e);
        }
        async getStorageStats() {
          return this.database.getStorageStats?.();
        }
        async getVacuumState() {
          if (this.state !== 2) return this.database.getVacuumState?.();
        }
        async getStorageSizeBreakdown(e) {
          return this.database.getStorageSizeBreakdown?.(e);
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
        hasUnacknowledgedWrite(e) {
          return this.pendingInserts.has(e) || this.pendingDeletes.has(e) || this.unacknowledgedKeys.has(e);
        }
        markAcknowledged(e) {
          e.insert?.forEach((n, i) => this.unacknowledgedKeys.delete(i)), e.delete?.forEach(n => this.unacknowledgedKeys.delete(n));
        }
        async flushPending() {
          if (!this.hasPending) return;
          const e = {
            insert: this.pendingInserts,
            delete: this.pendingDeletes
          };
          return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), e.insert.forEach((n, i) => this.unacknowledgedKeys.add(i)), e.delete.forEach(n => this.unacknowledgedKeys.add(n)), this.database.updateItems(e, n => this.markAcknowledged(n)).finally(() => {
            if (this.markAcknowledged(e), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
          });
        }
        async flush(e) {
          if (!(this.state === 2 || this.pendingClose)) return this.doFlush(e);
        }
        async doFlush(e) {
          return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), e);
        }
        async whenFlushed() {
          if (this.hasPending) return new Promise(e => this.whenFlushedCallbacks.push(e));
        }
        isInMemory() {
          return this.options.hint === 1;
        }
      }, L3o.DEFAULT_FLUSH_DELAY = 100, ntt = L3o, iti = class {
        constructor() {
          this.onDidChangeItemsExternal = sn.None, this.items = new Map();
        }
        async getItems() {
          return this.items;
        }
        async collectionBulkInsert(t, e) {}
        async collectionUpsertIfPreferred(t, e) {
          return {
            applied: 0,
            rejected: []
          };
        }
        async collectionDeleteMany(t, e) {}
        async collectionQuery(t, e) {
          return [];
        }
        async cursorDiskKVGet(t, e) {
          e?.(`[storage] InMemoryStorageDatabase.cursorDiskKVGet: ${t} undefined`);
        }
        async cursorDiskKVGetWithLogs(t) {
          return {
            result: void 0,
            logs: [`[storage] InMemoryStorageDatabase.cursorDiskKVGetWithLogs: ${t} undefined`]
          };
        }
        async cursorDiskKVGetBatch(t) {
          return [];
        }
        async cursorDiskKVSet(t, e) {}
        async cursorDiskKVSetIfAbsent(t, e) {
          return !0;
        }
        async cursorDiskKVReplaceIfEquals(t, e, n) {
          return !1;
        }
        async cursorDiskKVSetBinary(t, e) {}
        async cursorDiskKVSetBinaryBatch(t) {}
        async cursorDiskKVSetBatch(t, e) {
          return e === void 0;
        }
        async cursorDiskKVGetBinary(t) {}
        async cursorDiskKVDelete(t) {}
        async cursorDiskKVClearPrefix(t) {}
        async cursorDiskKVGetPrefix(t) {
          return [];
        }
        async cursorDiskKVGetPrefixKeys(t) {
          return [];
        }
        async getStorageSizeBreakdown(t) {
          return k1r();
        }
        async cancelStorageSizeBreakdown() {}
        async cursorDiskKVGetPrefixBinary(t) {
          return [];
        }
        async updateItems(t) {
          t.insert?.forEach((e, n) => this.items.set(n, e)), t.delete?.forEach(e => this.items.delete(e));
        }
        async optimize(t) {}
        async close() {}
      };
    }
  }),
  i_d,
  r_d,
  wmn,
  s_d,
  F3o,
  bbt,
  rti,
  dz,
  cve = L({
    "ternarySearchTree.js"() {
      "use strict";

      E(), ho(), Da(), i_d = class {
        constructor() {
          this._value = "", this._pos = 0;
        }
        reset(t) {
          return this._value = t, this._pos = 0, this;
        }
        next() {
          return this._pos += 1, this;
        }
        hasNext() {
          return this._pos < this._value.length - 1;
        }
        cmp(t) {
          const e = t.charCodeAt(0),
            n = this._value.charCodeAt(this._pos);
          return e - n;
        }
        value() {
          return this._value[this._pos];
        }
      }, r_d = class {
        constructor(t = !0) {
          this._caseSensitive = t;
        }
        reset(t) {
          return this._value = t, this._from = 0, this._to = 0, this.next();
        }
        hasNext() {
          return this._to < this._value.length;
        }
        next() {
          this._from = this._to;
          let t = !0;
          for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
            if (t) this._from++;else break;
          } else t = !1;
          return this;
        }
        cmp(t) {
          return this._caseSensitive ? ryr(t, this._value, 0, t.length, this._from, this._to) : Q4t(t, this._value, 0, t.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, wmn = class {
        constructor(t = !0, e = !0) {
          this._splitOnBackslash = t, this._caseSensitive = e;
        }
        reset(t) {
          this._from = 0, this._to = 0, this._value = t, this._valueLen = t.length;
          for (let e = t.length - 1; e >= 0; e--, this._valueLen--) {
            const n = this._value.charCodeAt(e);
            if (!(n === 47 || this._splitOnBackslash && n === 92)) break;
          }
          return this.next();
        }
        hasNext() {
          return this._to < this._valueLen;
        }
        next() {
          this._from = this._to;
          let t = !0;
          for (; this._to < this._valueLen; this._to++) {
            const e = this._value.charCodeAt(this._to);
            if (e === 47 || this._splitOnBackslash && e === 92) {
              if (t) this._from++;else break;
            } else t = !1;
          }
          return this;
        }
        cmp(t) {
          return this._caseSensitive ? ryr(t, this._value, 0, t.length, this._from, this._to) : Q4t(t, this._value, 0, t.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, s_d = class {
        constructor(t, e) {
          this._ignorePathCasing = t, this._ignoreQueryAndFragment = e, this._states = [], this._stateIdx = 0;
        }
        reset(t) {
          return this._value = t, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new wmn(!1, !this._ignorePathCasing(t)), this._pathIterator.reset(t.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(t) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
        }
        next() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
        }
        hasNext() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
        }
        cmp(t) {
          if (this._states[this._stateIdx] === 1) return uAe(t, this._value.scheme);
          if (this._states[this._stateIdx] === 2) return uAe(t, this._value.authority);
          if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(t);
          if (this._states[this._stateIdx] === 4) return cZ(t, this._value.query);
          if (this._states[this._stateIdx] === 5) return cZ(t, this._value.fragment);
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
      }, F3o = class bgu {
        static wrap(e) {
          return e === void 0 ? bgu.Val : e;
        }
        static unwrap(e) {
          return e === bgu.Val ? void 0 : e;
        }
      }, F3o.Val = Symbol("undefined_placeholder"), bbt = F3o, rti = class {
        constructor() {
          this.height = 1;
        }
        isEmpty() {
          return !this.left && !this.mid && !this.right && this.value === void 0;
        }
        rotateLeft() {
          const t = this.right;
          return this.right = t.left, t.left = this, this.updateHeight(), t.updateHeight(), t;
        }
        rotateRight() {
          const t = this.left;
          return this.left = t.right, t.right = this, this.updateHeight(), t.updateHeight(), t;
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
      }, dz = class nnr {
        static forUris(e = () => !1, n = () => !1) {
          return new nnr(new s_d(e, n));
        }
        static forPaths(e = !1) {
          return new nnr(new wmn(void 0, !e));
        }
        static forStrings() {
          return new nnr(new i_d());
        }
        static forConfigKeys() {
          return new nnr(new r_d());
        }
        constructor(e) {
          this._iter = e;
        }
        clear() {
          this._root = void 0;
        }
        fill(e, n) {
          if (n) {
            const i = n.slice(0);
            FPo(i);
            for (const r of i) this.set(r, e);
          } else {
            const i = e.slice(0);
            FPo(i);
            for (const r of i) this.set(r[0], r[1]);
          }
        }
        set(e, n) {
          const i = this._iter.reset(e);
          let r;
          this._root || (this._root = new rti(), this._root.segment = i.value());
          const s = [];
          for (r = this._root;;) {
            const a = i.cmp(r.segment);
            if (a > 0) r.left || (r.left = new rti(), r.left.segment = i.value()), s.push([-1, r]), r = r.left;else if (a < 0) r.right || (r.right = new rti(), r.right.segment = i.value()), s.push([1, r]), r = r.right;else if (i.hasNext()) i.next(), r.mid || (r.mid = new rti(), r.mid.segment = i.value()), s.push([0, r]), r = r.mid;else break;
          }
          const o = bbt.unwrap(r.value);
          r.value = bbt.wrap(n), r.key = e;
          for (let a = s.length - 1; a >= 0; a--) {
            const l = s[a][1];
            l.updateHeight();
            const c = l.balanceFactor();
            if (c < -1 || c > 1) {
              const u = s[a][0],
                d = s[a + 1][0];
              if (u === 1 && d === 1) s[a][1] = l.rotateLeft();else if (u === -1 && d === -1) s[a][1] = l.rotateRight();else if (u === 1 && d === -1) l.right = s[a + 1][1] = s[a + 1][1].rotateRight(), s[a][1] = l.rotateLeft();else if (u === -1 && d === 1) l.left = s[a + 1][1] = s[a + 1][1].rotateLeft(), s[a][1] = l.rotateRight();else throw new Error();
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
        get(e) {
          return bbt.unwrap(this._getNode(e)?.value);
        }
        _getNode(e) {
          const n = this._iter.reset(e);
          let i = this._root;
          for (; i;) {
            const r = n.cmp(i.segment);
            if (r > 0) i = i.left;else if (r < 0) i = i.right;else if (n.hasNext()) n.next(), i = i.mid;else break;
          }
          return i;
        }
        has(e) {
          const n = this._getNode(e);
          return !(n?.value === void 0 && n?.mid === void 0);
        }
        delete(e) {
          return this._delete(e, !1);
        }
        deleteSuperstr(e) {
          return this._delete(e, !0);
        }
        _delete(e, n) {
          const i = this._iter.reset(e),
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
                  value: l,
                  segment: c
                } = o;
                this._delete(o.key, !1), s.key = a, s.value = l, s.segment = c;
              }
            } else {
              const o = s.left ?? s.right;
              if (r.length > 0) {
                const [a, l] = r[r.length - 1];
                switch (a) {
                  case -1:
                    l.left = o;
                    break;
                  case 0:
                    l.mid = o;
                    break;
                  case 1:
                    l.right = o;
                    break;
                }
              } else this._root = o;
            }
            for (let o = r.length - 1; o >= 0; o--) {
              const a = r[o][1];
              a.updateHeight();
              const l = a.balanceFactor();
              if (l > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), r[o][1] = a.rotateLeft()) : l < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), r[o][1] = a.rotateRight()), o > 0) switch (r[o - 1][0]) {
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
        _min(e) {
          for (; e.left;) e = e.left;
          return e;
        }
        findSubstr(e) {
          const n = this._iter.reset(e);
          let i = this._root,
            r;
          for (; i;) {
            const s = n.cmp(i.segment);
            if (s > 0) i = i.left;else if (s < 0) i = i.right;else if (n.hasNext()) n.next(), r = bbt.unwrap(i.value) || r, i = i.mid;else break;
          }
          return i && bbt.unwrap(i.value) || r;
        }
        findSuperstr(e) {
          return this._findSuperstrOrElement(e, !1);
        }
        _findSuperstrOrElement(e, n) {
          const i = this._iter.reset(e);
          let r = this._root;
          for (; r;) {
            const s = i.cmp(r.segment);
            if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (i.hasNext()) i.next(), r = r.mid;else return r.mid ? this._entries(r.mid) : n ? bbt.unwrap(r.value) : void 0;
          }
        }
        hasElementOrSubtree(e) {
          return this._findSuperstrOrElement(e, !0) !== void 0;
        }
        forEach(e) {
          for (const [n, i] of this) e(i, n);
        }
        *[Symbol.iterator]() {
          yield* this._entries(this._root);
        }
        _entries(e) {
          const n = [];
          return this._dfsEntries(e, n), n[Symbol.iterator]();
        }
        _dfsEntries(e, n) {
          e && (e.left && this._dfsEntries(e.left, n), e.value !== void 0 && n.push([e.key, bbt.unwrap(e.value)]), e.mid && this._dfsEntries(e.mid, n), e.right && this._dfsEntries(e.right, n));
        }
        _isBalanced() {
          const e = n => {
            if (!n) return !0;
            const i = n.balanceFactor();
            return i < -1 || i > 1 ? !1 : e(n.left) && e(n.right);
          };
          return e(this._root);
        }
      };
    }
  });
function Lke(t) {
  return !!(t.capabilities & 2);
}
function B3o(t) {
  return !!(t.capabilities & 262144) && typeof t.readdirWithMetadata == "function";
}
function U3o(t) {
  return !!(t.capabilities & 8);
}
function o_d(t) {
  return !!(t.capabilities & 131072);
}
function itt(t) {
  return !!(t.capabilities & 4);
}
function j3o(t) {
  return !!(t.capabilities & 16);
}
function $3o(t) {
  return Lke(t) ? !!(t.capabilities & 16384) : !1;
}
function a_d(t) {
  return Lke(t) ? !!(t.capabilities & 32768) : !1;
}
function oJy(t) {
  return !!(t.capabilities & 65536);
}
function aJy(t) {
  return !!(t.capabilities & 2048);
}
function cW(t, e) {
  return E1r.create(t, e);
}
function T9t(t) {
  return t || cW(D(2023, null), "Unknown");
}
function l_d(t, e) {
  return t.name = e ? `${e} (FileSystemError)` : "FileSystemError", t;
}
function yAe(t) {
  if (!t) return "Unknown";
  if (t instanceof E1r) return t.code;
  const e = /^(.+) \(FileSystemError\)$/.exec(t.name);
  if (!e) return "Unknown";
  switch (e[1]) {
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
function aM(t) {
  if (t instanceof vA) return t.fileOperationResult;
  if (Ra(t)) return 11;
  switch (yAe(t)) {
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
function c_d(t) {
  if (!(typeof t.size != "number" || typeof t.mtime != "number")) return t.mtime.toString(29) + t.size.toString(31);
}
async function u_d(t, e) {
  if (!e.hasProvider(st.from({
    scheme: t.scheme
  }))) return new Promise(n => {
    const i = e.onDidChangeFileSystemProviderRegistrations(r => {
      r.scheme === t.scheme && r.added && (i.dispose(), n());
    });
  });
}
function d_d(t) {
  const e = typeof t == "string" || t?.scheme === Mt.vscodeRemote;
  return typeof t != "string" && t?.scheme === Mt.file ? 1024 * _A.MB : e ? 10 * _A.MB : ih ? 50 * _A.MB : 1024 * _A.MB;
}