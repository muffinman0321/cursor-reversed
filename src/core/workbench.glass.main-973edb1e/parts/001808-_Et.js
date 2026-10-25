function _Et(t) {
  const e = new Map(),
    n = new Map();
  let i = !0,
    r = t.cacheRemoteBlobInMemory ?? !1;
  return {
    getBlob: async a => {
      const l = av(a),
        c = e.get(l);
      if (c !== void 0) return c;
      const u = n.get(l);
      if (u !== void 0) return u;
      const d = (async () => {
        const p = await t.getBlobFromCache(a);
        if (p !== void 0) return i && e.set(l, p), t.onBlobResolved?.(a, p, "cache"), p;
        const f = await t.getBlobFromRemote(a);
        if (r && e.set(l, f), t.onBlobResolved?.(a, f, "remote"), t.setBlobInCache !== void 0) try {
          Promise.resolve(t.setBlobInCache(a, f)).catch(() => {});
        } catch {}
        return f;
      })();
      n.set(l, d);
      const h = () => {
        n.get(l) === d && n.delete(l);
      };
      return d.then(h, h), d;
    },
    clear: () => {
      i = !1, r = !1, e.clear(), n.clear();
    }
  };
}
var nKt = L({
    "cacheFirstBlobStore.js"() {
      "use strict";

      E(), TE();
    }
  }),
  BSf,
  Azk = L({
    "cloudAgentBlobGetBatcher.js"() {
      "use strict";

      E(), BSf = class {
        constructor(t) {
          this._loadBlobBatch = t, this._pendingBlobGetRequests = new Map(), this._isBlobGetFlushScheduled = !1;
        }
        requestBlob(t, e) {
          return new Promise((n, i) => {
            let r = this._pendingBlobGetRequests.get(t);
            r || (r = new Map(), this._pendingBlobGetRequests.set(t, r));
            const s = r.get(e);
            s ? s.push({
              resolve: n,
              reject: i
            }) : r.set(e, [{
              resolve: n,
              reject: i
            }]), this._scheduleBlobGetFlush();
          });
        }
        dispose() {
          for (const t of this._pendingBlobGetRequests.values()) for (const e of t.values()) for (const n of e) n.reject(new Error("CloudAgentBlobGetBatcher disposed"));
          this._pendingBlobGetRequests.clear(), this._isBlobGetFlushScheduled = !1;
        }
        _scheduleBlobGetFlush() {
          this._isBlobGetFlushScheduled || (this._isBlobGetFlushScheduled = !0, queueMicrotask(() => {
            this._isBlobGetFlushScheduled = !1, this._flushPendingBlobGets();
          }));
        }
        async _flushPendingBlobGets() {
          if (this._pendingBlobGetRequests.size === 0) return;
          const t = this._pendingBlobGetRequests;
          this._pendingBlobGetRequests = new Map(), await Promise.all(Array.from(t.entries(), ([e, n]) => this._resolveBlobGetBatch(e, n))), this._pendingBlobGetRequests.size > 0 && this._scheduleBlobGetFlush();
        }
        async _resolveBlobGetBatch(t, e) {
          const n = Array.from(e.keys());
          try {
            const i = await this._loadBlobBatch(t, n);
            for (const [r, s] of e) {
              const o = i.get(r);
              for (const a of s) a.resolve(o);
            }
          } catch (i) {
            for (const r of e.values()) for (const s of r) s.reject(i);
          }
        }
      };
    }
  });
function Vls(t) {
  if (t !== void 0) {
    if (t instanceof Fte) return t;
    try {
      return Fte.fromJsonString(JSON.stringify(t), {
        ignoreUnknownFields: !0
      });
    } catch {
      return;
    }
  }
}
function Kls(t) {
  const e = Vls(t)?.params;
  return e?.case === "fixMergeConflictsParams" ? e.value.prUrl : void 0;
}
var Vdl = L({
  "selectedAgenticGitAction.js"() {
    "use strict";

    E(), fW();
  }
});
function USf(t, e) {
  const n = Array.from(e, i => i.toString(16).padStart(2, "0")).join("");
  return `${t}:${n}`;
}
function jSf(t) {
  return new Promise((e, n) => {
    const i = t === void 0 ? indexedDB.open(Kdl) : indexedDB.open(Kdl, t);
    i.onupgradeneeded = () => {
      const r = i.result;
      for (const s of Object.values(T4e)) r.objectStoreNames.contains(s) || r.createObjectStore(s);
    }, i.onsuccess = () => e(i.result), i.onerror = () => n(i.error);
  });
}
async function Rzk() {
  try {
    return await jSf($Sf);
  } catch (t) {
    if (!(t instanceof DOMException && t.name === "VersionError")) throw t;
    return jSf(void 0);
  }
}
function Pzk(t) {
  const e = Array.from(t.objectStoreNames);
  return e.length === 0 ? Promise.resolve() : new Promise((n, i) => {
    const r = t.transaction(e, "readwrite");
    for (const s of e) r.objectStore(s).clear();
    r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
  });
}
function Mzk(t) {
  if (t instanceof Uint8Array) return t;
  if (t instanceof ArrayBuffer) return new Uint8Array(t);
}
function Dzk(t) {
  const e = t.toBinary(),
    n = new Uint8Array(e.byteLength);
  return n.set(e), n.buffer;
}
function Nzk(t) {
  try {
    const e = typeof t == "string" ? JSON.parse(t) : t;
    if (typeof e != "object" || e === null) return;
    const {
        offsetKey: n,
        savedAt: i,
        stateJson: r
      } = e,
      s = Mzk(e.stateBinary);
    return typeof n != "string" || s === void 0 && typeof r != "string" || i !== void 0 && (typeof i != "number" || !Number.isFinite(i)) ? void 0 : {
      offsetKey: n,
      savedAt: i,
      stateJson: typeof r == "string" ? r : void 0,
      stateBinary: s
    };
  } catch {
    return;
  }
}
function Lzk(t) {
  try {
    const e = Nzk(t);
    return e === void 0 ? void 0 : {
      state: e.stateBinary !== void 0 ? mg.fromBinary(e.stateBinary) : mg.fromJsonString(e.stateJson, {
        ignoreUnknownFields: !0
      }),
      offsetKey: e.offsetKey,
      savedAt: e.savedAt
    };
  } catch {
    return;
  }
}
var Kdl,
  $Sf,
  T4e,
  HSf = L({
    "cloudAgentCacheDb.js"() {
      "use strict";

      E(), Su(), Kdl = "cloudAgentCache", $Sf = 6, T4e = {
        blobs: "blobs",
        states: "states",
        revisions: "revisions",
        prStates: "prStates",
        pendingKickoffPrompts: "pendingKickoffPrompts",
        pendingCreationQueueStates: "pendingCreationQueueStates",
        sideChatSyncStates: "sideChatSyncStates"
      };
    }
  }),
  WSf,
  Ozk = L({
    "cloudAgentCacheWriteQueue.js"() {
      "use strict";

      E(), Xn(), ta(), HSf(), WSf = class {
        constructor(t, e, n = () => {}) {
          this.commitWrites = t, this.clearStores = e, this.didCommitTranscriptWrites = n, this.pendingWrites = new Map(), this.pendingTranscriptAgentIds = new Set(), this.writeEpoch = 0, this.writeBarrier = Promise.resolve(), this.isWriteFlushScheduled = !1, this.isDisposed = !1, this.cacheRevisionSessionId = xi(), this.cacheRevisionCounter = 0;
        }
        get epoch() {
          return this.writeEpoch;
        }
        enqueueTranscriptWrite({
          agentId: t,
          storeName: e,
          key: n,
          value: i,
          createValue: r,
          epoch: s = this.writeEpoch
        }) {
          this.isDisposed || s !== this.writeEpoch || (this.setPendingWrite({
            storeName: e,
            key: n,
            value: i,
            createValue: r,
            isDelete: !1
          }), this.pendingTranscriptAgentIds.add(t), this.scheduleWriteFlush());
        }
        enqueueWrite({
          storeName: t,
          key: e,
          value: n,
          epoch: i = this.writeEpoch
        }) {
          this.isDisposed || i !== this.writeEpoch || (this.setPendingWrite({
            storeName: t,
            key: e,
            value: n,
            isDelete: !1
          }), this.scheduleWriteFlush());
        }
        enqueueDelete({
          storeName: t,
          key: e,
          epoch: n = this.writeEpoch
        }) {
          this.isDisposed || n !== this.writeEpoch || (this.setPendingWrite({
            storeName: t,
            key: e,
            isDelete: !0
          }), this.scheduleWriteFlush());
        }
        beginClear() {
          const t = this.writeBarrier;
          this.writeEpoch += 1, this.pendingWrites.clear(), this.pendingTranscriptAgentIds.clear();
          const e = this.activeWriteFlush,
            n = (async () => {
              await t, await e, await this.clearStores();
            })(),
            i = new df();
          return this.writeBarrier = n.then(() => i.p).catch(() => {}), {
            cacheCleared: n,
            complete: async r => {
              try {
                await n, await r();
              } finally {
                i.complete();
              }
            }
          };
        }
        async whenClearSettled() {
          for (;;) {
            const t = this.writeBarrier;
            if (await t, t === this.writeBarrier) return;
          }
        }
        pendingValue({
          storeName: t,
          key: e
        }) {
          const n = JSON.stringify([t, e]),
            i = this.committingWrites?.epoch === this.writeEpoch ? this.committingWrites.writes.get(n) : void 0,
            r = this.pendingWrites.get(n) ?? i;
          if (!(r === void 0 || r.createValue !== void 0)) return {
            value: r.isDelete ? void 0 : r.value
          };
        }
        async flushPendingWrites() {
          for (;;) {
            const t = this.writeBarrier;
            if (await t, t !== this.writeBarrier) continue;
            const e = this.activeWriteFlush;
            if (e !== void 0) {
              await e;
              continue;
            }
            const n = this.pendingWrites,
              i = [...n.values()],
              r = [...this.pendingTranscriptAgentIds];
            if (this.pendingWrites = new Map(), this.pendingTranscriptAgentIds.clear(), i.length === 0) return;
            const s = this.writeEpoch,
              o = (async () => {
                try {
                  const a = [];
                  let l = !1;
                  for (const c of i) {
                    if (c.createValue !== void 0) {
                      if (l && (await new Promise(u => setTimeout(u, 0)), this.isDisposed || s !== this.writeEpoch)) return;
                      l = !0;
                    }
                    a.push({
                      storeName: c.storeName,
                      key: c.key,
                      value: c.createValue !== void 0 ? c.createValue() : c.value,
                      isDelete: c.isDelete
                    });
                  }
                  if (this.isDisposed || s !== this.writeEpoch) return;
                  for (const c of r) a.push({
                    storeName: T4e.revisions,
                    key: c,
                    value: `${this.cacheRevisionSessionId}:${++this.cacheRevisionCounter}`,
                    isDelete: !1
                  });
                  if (await this.commitWrites(a), this.isDisposed || s !== this.writeEpoch || r.length === 0) return;
                  this.didCommitTranscriptWrites(r);
                } catch {}
              })();
            this.activeWriteFlush = o, this.committingWrites = {
              epoch: s,
              writes: n
            };
            try {
              await o;
            } finally {
              this.activeWriteFlush = void 0, this.committingWrites = void 0;
            }
          }
        }
        dispose() {
          this.isDisposed = !0, this.pendingWrites.clear(), this.committingWrites = void 0, this.pendingTranscriptAgentIds.clear();
        }
        setPendingWrite(t) {
          this.pendingWrites.set(JSON.stringify([t.storeName, t.key]), t);
        }
        scheduleWriteFlush() {
          this.isWriteFlushScheduled || (this.isWriteFlushScheduled = !0, queueMicrotask(() => {
            this.isWriteFlushScheduled = !1, this.flushPendingWrites();
          }));
        }
      };
    }
  });
function Ydl(t) {
  const e = t.indexOf("-"),
    n = e === -1 ? t : t.slice(0, e),
    i = e === -1 ? "0" : t.slice(e + 1);
  if (!(!/^\d+$/.test(n) || !/^\d+$/.test(i))) try {
    return [BigInt(n), BigInt(i)];
  } catch {
    return;
  }
}
function Yls(t) {
  const e = Ydl(t);
  if (e === void 0) return;
  const n = e[0];
  if (!(n > BigInt(Number.MAX_SAFE_INTEGER))) return Number(n);
}
function ole(t, e) {
  const n = Ydl(t),
    i = Ydl(e);
  return n && i ? n[0] !== i[0] ? n[0] < i[0] ? -1 : 1 : n[1] !== i[1] ? n[1] < i[1] ? -1 : 1 : 0 : t < e ? -1 : t > e ? 1 : 0;
}
var iKt = L({
  "conversationStreamOffsets.js"() {
    "use strict";

    E();
  }
});
function GSf(t) {
  const e = Vls(t.diffTabGitAction);
  return {
    ...t,
    diffTabGitAction: e
  };
}
function qSf(t) {
  return `${t}:${ZSf}`;
}
function Xls(t, e) {
  return `${t}:${ehl}:${e}:`;
}
function Fzk(t) {
  return `${t}:${ehl}:`;
}
function zSf(t, e) {
  return `${Xls(t, e)}${JSf}`;
}
function Bzk(t, e, n) {
  return `${Xls(t, e)}${thl}:${n.toString().padStart(ekf, "0")}`;
}
function Uzk(t, e) {
  return `${Xls(t, e)}${thl}:`;
}
function jzk(t) {
  if (typeof t != "object" || t === null) return;
  const e = t;
  if (!(typeof e.diffCount != "number" || !Number.isFinite(e.diffCount) || e.diffCount < 0)) return e;
}
function $zk(t) {
  if (!(typeof t != "object" || t === null)) return t;
}
var Kat,
  Xdl,
  Qdl,
  Yat,
  cRn,
  Qls,
  Uxi,
  VSf,
  jxi,
  KSf,
  YSf,
  Zdl,
  XSf,
  QSf,
  Jdl,
  ehl,
  ZSf,
  JSf,
  thl,
  ekf,
  bEt,
  tkf,
  rKt = L({
    "cloudAgentCacheService.js"() {
      "use strict";

      E(), TE(), Xn(), Ve(), Kg(), qt(), kt(), Un(), Su(), Azk(), Vdl(), bzt(), HSf(), Ozk(), iKt(), Ng(), Kat = T4e.blobs, Xdl = T4e.states, Qdl = "state-saved-at:", Yat = T4e.prStates, cRn = T4e.pendingKickoffPrompts, Qls = T4e.pendingCreationQueueStates, Uxi = T4e.sideChatSyncStates, VSf = 10080 * 60 * 1e3, jxi = 100, KSf = 5e3, YSf = Ge.object({
        text: Ge.string(),
        richText: Ge.string().optional(),
        messageId: Ge.string(),
        context: Ge.custom(t => typeof t == "object" && t !== null).optional(),
        isSimulatedMsg: Ge.boolean().optional(),
        simulatedMsgReason: Ge.nativeEnum(Ou).optional(),
        subagentSpawnTaskToolCallId: Ge.string().optional(),
        simulatedMessageMetadata: Ge.object({
          title: Ge.string().optional(),
          taskId: Ge.string().optional(),
          suppressUIDisplay: Ge.boolean().optional()
        }).optional()
      }), Zdl = Ge.object({
        id: Ge.string(),
        query: Ge.string(),
        richText: Ge.string().optional(),
        contextOverride: Ge.custom(t => typeof t == "object" && t !== null).optional(),
        modelConfigOverride: Ge.custom(t => typeof t == "object" && t !== null).optional(),
        modelOverride: Ge.string().optional(),
        maxModeOverride: Ge.boolean().optional(),
        unifiedModeOverride: Ge.string().optional(),
        checkoutToBranch: Ge.string().optional(),
        skipFocusAfterSubmission: Ge.boolean().optional(),
        isPlanExecution: Ge.boolean().optional(),
        simulatedMsgReason: Ge.number().optional(),
        sentByVoiceCall: Ge.boolean().optional(),
        diffTabGitAction: Ge.custom(t => typeof t == "object" && t !== null).optional(),
        simulatedMessageMetadata: Ge.custom(t => typeof t == "object" && t !== null).optional(),
        customModeSubmitState: Ge.union([Ge.object({
          kind: Ge.literal("custom"),
          activeCustomMode: Ge.custom(t => typeof t == "object" && t !== null)
        }), Ge.object({
          kind: Ge.literal("none"),
          exitedMode: Ge.custom(t => typeof t == "object" && t !== null),
          nextMode: Ge.nativeEnum(a2)
        })]).optional(),
        queuedAtMs: Ge.number().optional()
      }), XSf = Ge.object({
        isCreating: Ge.boolean(),
        queueSnapshot: Ge.array(Zdl),
        submitNowItems: Ge.array(Zdl)
      }), QSf = Ge.object({
        desiredArchived: Ge.boolean(),
        updatedAt: Ge.number().finite().nonnegative()
      }), Jdl = 20, ehl = "v", ZSf = "activeVersion", JSf = "meta", thl = "diff", ekf = 8, bEt = Qn("cloudAgentCacheService"), tkf = class extends at {
        constructor() {
          super(), this._onWillClearAll = this._register(new Ze()), this.onWillClearAll = this._onWillClearAll.event, this._onDidCommitTranscriptWrites = this._register(new Ze()), this.onDidCommitTranscriptWrites = this._onDidCommitTranscriptWrites.event, this._prStateVersionCounter = 0, this._prStateWriteGuard = new fPe(), this._lastStateSaveEnqueuedAt = new Map(), this._latestAcceptedOffsetKeys = new Map(), this._stateWriteGenerations = new Map(), this._disposed = !1, this._pendingThrottledStateSaves = new Map(), this._pendingThrottledStateSaveTimers = this._register(new ua()), this._stateSaveThrottleMs = KSf, this._writeQueue = new WSf(t => this._writeBatch(t), () => this._idbClearAllStores(), t => this._onDidCommitTranscriptWrites.fire(t)), this._blobGetBatcher = new BSf((t, e) => this._loadBlobBatch(t, e));
        }
        _getDb() {
          if (!this._dbPromise) {
            const t = Rzk().then(e => {
              const n = () => {
                this._dbPromise === t && (this._dbPromise = void 0);
              };
              return e.addEventListener("close", n), e.addEventListener("versionchange", () => {
                n(), e.close();
              }), e;
            });
            t.catch(() => {
              this._dbPromise === t && (this._dbPromise = void 0);
            }), this._dbPromise = t;
          }
          return this._dbPromise;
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
        async _idbDeleteMany(t, e) {
          if (e.length === 0) return;
          const n = await this._getDb();
          await new Promise((i, r) => {
            const s = n.transaction(t, "readwrite"),
              o = s.objectStore(t);
            for (const a of e) o.delete(a);
            s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
          });
        }
        _nextPrStateVersionId() {
          return this._prStateVersionCounter += 1, `${Date.now()}-${this._prStateVersionCounter}`;
        }
        _enqueueWrite(t, e, n, i = this._writeQueue.epoch) {
          this._writeQueue.enqueueWrite({
            storeName: t,
            key: e,
            value: n,
            epoch: i
          });
        }
        _enqueueDelete(t, e, n = this._writeQueue.epoch) {
          this._writeQueue.enqueueDelete({
            storeName: t,
            key: e,
            epoch: n
          });
        }
        async _writeBatch(t) {
          const e = await this._getDb(),
            n = new Set(t.map(i => i.storeName));
          await new Promise((i, r) => {
            const s = e.transaction(Array.from(n), "readwrite");
            for (const o of t) o.isDelete ? s.objectStore(o.storeName).delete(o.key) : s.objectStore(o.storeName).put(o.value, o.key);
            s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
          });
        }
        async _flushPendingWrites() {
          await this._writeQueue.flushPendingWrites();
        }
        async _idbClearAllStores() {
          const t = await this._getDb();
          await Pzk(t);
        }
        clearAll() {
          const t = this._writeQueue.beginClear();
          this._prStateWriteGuard.clear(), this._discardThrottledStateSaves(), this._stateWriteGenerations.clear();
          const e = [];
          let n = !0;
          return this._onWillClearAll.fire({
            cacheCleared: t.cacheCleared,
            waitUntil: i => {
              if (!n) throw new Error("Cloud cache clear participants must join synchronously");
              e.push(i);
            }
          }), n = !1, t.complete(async () => {
            await x_.settled(e);
          });
        }
        async getBlob(t, e) {
          const n = this._writeQueue.pendingValue({
            storeName: Kat,
            key: USf(t, e)
          });
          return n !== void 0 ? n.value instanceof ArrayBuffer ? new Uint8Array(n.value.slice(0)) : void 0 : this._blobGetBatcher.requestBlob(t, av(e));
        }
        async _loadBlobBatch(t, e) {
          const n = new Map();
          if (e.length === 0) return n;
          const i = await this._getDb(),
            r = `${t}:`,
            s = e.map(l => `${r}${l}`).sort(),
            o = s[0],
            a = s[s.length - 1];
          return new Promise((l, c) => {
            const h = i.transaction(Kat, "readonly").objectStore(Kat).openCursor(IDBKeyRange.bound(o, a, !1, !1));
            let p = 0;
            h.onsuccess = () => {
              const f = h.result;
              if (!f) {
                l(n);
                return;
              }
              const g = f.key;
              for (; p < s.length && s[p] < g;) p++;
              if (p >= s.length) {
                l(n);
                return;
              }
              const _ = s[p];
              if (g === _) {
                const b = _.slice(r.length),
                  y = f.value;
                if (n.set(b, new Uint8Array(y)), p++, p >= s.length) {
                  l(n);
                  return;
                }
                f.continue(s[p]);
                return;
              }
              f.continue(_);
            }, h.onerror = () => c(h.error);
          });
        }
        setBlob(t, e, n, i) {
          if (!this._isWriteFenceCurrent(t, i)) return;
          const r = USf(t, e);
          this._writeQueue.enqueueTranscriptWrite({
            agentId: t,
            storeName: Kat,
            key: r,
            value: n.buffer.slice(n.byteOffset, n.byteOffset + n.byteLength)
          });
        }
        async listBlobs(t) {
          const e = await this._getDb(),
            n = `${t}:`;
          return new Promise((i, r) => {
            const o = e.transaction(Kat, "readonly").objectStore(Kat),
              a = IDBKeyRange.bound(n, n + "\uFFFF", !1, !1),
              l = o.getAllKeys(a);
            l.onsuccess = () => {
              const c = l.result,
                u = [];
              for (const d of c) {
                const h = d.slice(n.length);
                if (h) try {
                  u.push(oie(h));
                } catch {}
              }
              i(u);
            }, l.onerror = () => r(l.error);
          });
        }
        async loadAllBlobs(t) {
          const e = await this._getDb(),
            n = `${t}:`,
            i = new Map();
          return new Promise((r, s) => {
            const a = e.transaction(Kat, "readonly").objectStore(Kat),
              l = IDBKeyRange.bound(n, n + "\uFFFF", !1, !1),
              c = a.openCursor(l);
            c.onsuccess = () => {
              const u = c.result;
              if (!u) {
                r(i);
                return;
              }
              const h = u.key.slice(n.length);
              if (h) {
                const p = u.value;
                i.set(h, new Uint8Array(p));
              }
              u.continue();
            }, c.onerror = () => s(c.error);
          });
        }
        beginWriteFence(t) {
          return {
            generation: this._stateWriteGenerations.get(t) ?? 0,
            epoch: this._writeQueue.epoch
          };
        }
        armStateOffsetWatermark({
          agentId: t,
          offsetKey: e,
          fence: n
        }) {
          if (!this._isWriteFenceCurrent(t, n)) return;
          const i = this._latestAcceptedOffsetKeys.get(t);
          (i === void 0 || ole(e, i) > 0) && this._latestAcceptedOffsetKeys.set(t, e);
        }
        _isWriteFenceCurrent(t, e) {
          return e === void 0 ? !0 : e.epoch === this._writeQueue.epoch && e.generation === (this._stateWriteGenerations.get(t) ?? 0);
        }
        saveState(t, e, n, i) {
          if (this._disposed || !this._isWriteFenceCurrent(t, i)) return;
          const r = this._latestAcceptedOffsetKeys.get(t);
          if (r !== void 0 && ole(n, r) < 0) return;
          this._latestAcceptedOffsetKeys.set(t, n), i === void 0 && this._stateWriteGenerations.set(t, (this._stateWriteGenerations.get(t) ?? 0) + 1);
          const s = Date.now(),
            o = this._lastStateSaveEnqueuedAt.get(t),
            a = this._pendingThrottledStateSaves.get(t);
          if (a === void 0 && (o === void 0 || s - o >= this._stateSaveThrottleMs)) {
            this._enqueueStateSave({
              agentId: t,
              state: e,
              offsetKey: n,
              savedAt: s,
              epoch: this._writeQueue.epoch
            });
            return;
          }
          if (a !== void 0) {
            a.state = e, a.offsetKey = n, a.savedAt = s, a.epoch = this._writeQueue.epoch;
            return;
          }
          const l = Math.max(0, this._stateSaveThrottleMs - (s - (o ?? s)));
          this._pendingThrottledStateSaveTimers.set(t, $l(() => {
            const c = this._pendingThrottledStateSaves.get(t);
            c !== void 0 && (this._pendingThrottledStateSaves.delete(t), this._pendingThrottledStateSaveTimers.deleteAndDispose(t), this._enqueueStateSave({
              agentId: t,
              state: c.state,
              offsetKey: c.offsetKey,
              savedAt: c.savedAt,
              epoch: c.epoch
            }));
          }, l)), this._pendingThrottledStateSaves.set(t, {
            state: e,
            offsetKey: n,
            savedAt: s,
            epoch: this._writeQueue.epoch
          });
        }
        _enqueueStateSave(t) {
          this._lastStateSaveEnqueuedAt.set(t.agentId, Date.now()), this._writeQueue.enqueueTranscriptWrite({
            agentId: t.agentId,
            storeName: Xdl,
            key: t.agentId,
            epoch: t.epoch,
            createValue: () => ({
              offsetKey: t.offsetKey,
              savedAt: t.savedAt,
              stateBinary: Dzk(HFe(t.state))
            })
          }), this._enqueueWrite(T4e.revisions, `${Qdl}${t.agentId}`, {
            savedAt: t.savedAt,
            offsetKey: t.offsetKey
          }, t.epoch);
        }
        _flushThrottledStateSaves() {
          for (const [t, e] of this._pendingThrottledStateSaves) this._pendingThrottledStateSaveTimers.deleteAndDispose(t), this._enqueueStateSave({
            agentId: t,
            state: e.state,
            offsetKey: e.offsetKey,
            savedAt: e.savedAt,
            epoch: e.epoch
          });
          this._pendingThrottledStateSaves.clear();
        }
        _discardThrottledStateSaves() {
          this._pendingThrottledStateSaveTimers.clearAndDisposeAll(), this._pendingThrottledStateSaves.clear(), this._latestAcceptedOffsetKeys.clear(), this._lastStateSaveEnqueuedAt.clear();
        }
        async loadState(t) {
          const e = this._pendingThrottledStateSaves.get(t);
          if (e !== void 0) return {
            state: e.state,
            offsetKey: e.offsetKey,
            savedAt: e.savedAt
          };
          const n = await this._idbGet(Xdl, t),
            i = this._pendingThrottledStateSaves.get(t);
          return i !== void 0 ? {
            state: i.state,
            offsetKey: i.offsetKey,
            savedAt: i.savedAt
          } : Lzk(n);
        }
        async _readStateFreshness(t) {
          const e = await this._idbGet(T4e.revisions, `${Qdl}${t}`);
          if (typeof e == "number" && Number.isFinite(e)) return {
            savedAt: e,
            offsetKey: void 0
          };
          if (typeof e == "object" && e !== null) {
            const {
              savedAt: n,
              offsetKey: i
            } = e;
            return {
              savedAt: typeof n == "number" && Number.isFinite(n) ? n : void 0,
              offsetKey: typeof i == "string" ? i : void 0
            };
          }
          return {
            savedAt: void 0,
            offsetKey: void 0
          };
        }
        async getStateSavedAt(t) {
          return (await this._readStateFreshness(t)).savedAt;
        }
        async getPersistedOffsetKey(t) {
          return await this._writeQueue.whenClearSettled(), (await this._readStateFreshness(t)).offsetKey;
        }
        async flushPendingWrites() {
          for (let t = 0; t < 2 && (this._flushThrottledStateSaves(), await Promise.resolve(), await this._flushPendingWrites(), this._pendingThrottledStateSaves.size !== 0); t++);
        }
        savePendingKickoffPrompt(t, e) {
          this._enqueueWrite(cRn, t, JSON.stringify(e));
        }
        async loadPendingKickoffPrompt(t) {
          const e = await this._idbGet(cRn, t);
          if (e) try {
            const n = YSf.safeParse(JSON.parse(e));
            return n.success ? n.data : void 0;
          } catch {
            return;
          }
        }
        deletePendingKickoffPrompt(t) {
          this._enqueueDelete(cRn, t);
        }
        async migratePendingKickoffPrompt(t, e) {
          if (t === e) return;
          const n = this._writeQueue.epoch,
            i = await this.loadPendingKickoffPrompt(t);
          !i || n !== this._writeQueue.epoch || (this._enqueueWrite(cRn, e, JSON.stringify(i), n), this._enqueueDelete(cRn, t, n));
        }
        savePendingCreationQueueState(t, e) {
          this._enqueueWrite(Qls, t, JSON.stringify(e));
        }
        async loadPendingCreationQueueState(t) {
          const e = await this._idbGet(Qls, t);
          if (e) try {
            const n = XSf.safeParse(JSON.parse(e));
            return n.success ? {
              isCreating: n.data.isCreating,
              queueSnapshot: n.data.queueSnapshot.map(GSf),
              submitNowItems: n.data.submitNowItems.map(GSf)
            } : void 0;
          } catch {
            return;
          }
        }
        deletePendingCreationQueueState(t) {
          this._enqueueDelete(Qls, t);
        }
        saveSideChatSyncState(t, e) {
          this._enqueueWrite(Uxi, t, JSON.stringify(e));
        }
        async loadSideChatSyncStates() {
          const t = await this._idbGetByPrefix(Uxi, ""),
            e = Date.now(),
            n = [],
            i = [];
          for (const r of t) try {
            const s = QSf.safeParse(JSON.parse(r.value));
            if (!s.success || e - s.data.updatedAt > VSf) {
              i.push(r.key);
              continue;
            }
            n.push({
              key: r.key,
              value: s.data
            });
          } catch {
            i.push(r.key);
          }
          n.sort((r, s) => s.value.updatedAt - r.value.updatedAt);
          for (const r of n.slice(jxi)) i.push(r.key);
          for (const r of i) this._enqueueDelete(Uxi, r);
          return new Map(n.slice(0, jxi).map(({
            key: r,
            value: s
          }) => [r, s]));
        }
        deleteSideChatSyncState(t) {
          this._enqueueDelete(Uxi, t);
        }
        savePrState(t, e) {
          this._savePrStateIncremental(t, e);
        }
        _isPrStateWriteCurrent(t, e) {
          return e === this._writeQueue.epoch && t.isCurrent();
        }
        async _savePrStateIncremental(t, e) {
          const n = this._writeQueue.epoch,
            i = this._prStateWriteGuard.bump(t);
          try {
            const r = qSf(t),
              s = this._nextPrStateVersionId(),
              {
                diffs: o,
                ...a
              } = e,
              l = {
                ...a,
                diffCount: o.length
              };
            if (!this._isPrStateWriteCurrent(i, n)) return;
            this._enqueueWrite(Yat, zSf(t, s), l, n), await this._flushPendingWrites();
            for (let h = 0; h < o.length; h += Jdl) {
              if (!this._isPrStateWriteCurrent(i, n)) return;
              const p = o.slice(h, h + Jdl);
              for (let f = 0; f < p.length; f++) this._enqueueWrite(Yat, Bzk(t, s, h + f), p[f], n);
              await this._flushPendingWrites(), await new Promise(f => setTimeout(f, 0));
            }
            if (!this._isPrStateWriteCurrent(i, n) || (this._enqueueWrite(Yat, r, s, n), await this._flushPendingWrites(), !this._isPrStateWriteCurrent(i, n))) return;
            const c = await this._idbGetByPrefix(Yat, Fzk(t));
            if (!this._isPrStateWriteCurrent(i, n)) return;
            const u = Xls(t, s),
              d = c.map(h => h.key).filter(h => !h.startsWith(u));
            await this._idbDeleteMany(Yat, d);
          } catch {}
        }
        async _loadChunkedPrState(t) {
          const e = await this._idbGet(Yat, qSf(t));
          if (!e) return;
          const n = await this._idbGet(Yat, zSf(t, e)),
            i = jzk(n);
          if (!i) return;
          const r = await this._idbGetByPrefix(Yat, Uzk(t, e));
          if (r.length < i.diffCount) return;
          const s = [];
          for (let l = 0; l < i.diffCount; l++) {
            const c = $zk(r[l].value);
            if (!c) return;
            s.push(c);
          }
          const {
            diffCount: o,
            ...a
          } = i;
          return {
            ...a,
            diffs: s
          };
        }
        async loadPrState(t) {
          try {
            return await this._loadChunkedPrState(t);
          } catch {
            return;
          }
        }
        dispose() {
          this._disposed = !0, super.dispose(), this._blobGetBatcher.dispose(), this._writeQueue.dispose(), this._prStateWriteGuard.clear(), this._discardThrottledStateSaves(), this._stateWriteGenerations.clear(), this._dbPromise?.then(t => t.close()).catch(() => {}), this._dbPromise = void 0;
        }
      }, Cn(bEt, tkf, 1);
    }
  });
function Hzk(t) {
  return t.length === 0 || t.every(e => e === 0);
}
function Wzk(t) {
  return t instanceof Error && t.message.startsWith("Metadata not found for bcId:");
}