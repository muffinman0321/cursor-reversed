function vit(e) {
  const t = new Map(),
    n = new Map();
  let i = !0,
    r = e.cacheRemoteBlobInMemory ?? !1;
  return {
    getBlob: async a => {
      const c = av(a),
        l = t.get(c);
      if (l !== void 0) return l;
      const u = n.get(c);
      if (u !== void 0) return u;
      const h = (async () => {
        const g = await e.getBlobFromCache(a);
        if (g !== void 0) return i && t.set(c, g), e.onBlobResolved?.(a, g, "cache"), g;
        const f = await e.getBlobFromRemote(a);
        if (r && t.set(c, f), e.onBlobResolved?.(a, f, "remote"), e.setBlobInCache !== void 0) try {
          Promise.resolve(e.setBlobInCache(a, f)).catch(() => {});
        } catch {}
        return f;
      })();
      n.set(c, h);
      const p = () => {
        n.get(c) === h && n.delete(c);
      };
      return h.then(p, p), h;
    },
    clear: () => {
      i = !1, r = !1, t.clear(), n.clear();
    }
  };
}
var _1t = W({
    "cacheFirstBlobStore.js"() {
      "use strict";

      I(), E1();
    }
  }),
  jEh,
  Jk_ = W({
    "cloudAgentBlobGetBatcher.js"() {
      "use strict";

      I(), jEh = class {
        constructor(e) {
          this._loadBlobBatch = e, this._pendingBlobGetRequests = new Map(), this._isBlobGetFlushScheduled = !1;
        }
        requestBlob(e, t) {
          return new Promise((n, i) => {
            let r = this._pendingBlobGetRequests.get(e);
            r || (r = new Map(), this._pendingBlobGetRequests.set(e, r));
            const s = r.get(t);
            s ? s.push({
              resolve: n,
              reject: i
            }) : r.set(t, [{
              resolve: n,
              reject: i
            }]), this._scheduleBlobGetFlush();
          });
        }
        dispose() {
          for (const e of this._pendingBlobGetRequests.values()) for (const t of e.values()) for (const n of t) n.reject(new Error("CloudAgentBlobGetBatcher disposed"));
          this._pendingBlobGetRequests.clear(), this._isBlobGetFlushScheduled = !1;
        }
        _scheduleBlobGetFlush() {
          this._isBlobGetFlushScheduled || (this._isBlobGetFlushScheduled = !0, queueMicrotask(() => {
            this._isBlobGetFlushScheduled = !1, this._flushPendingBlobGets();
          }));
        }
        async _flushPendingBlobGets() {
          if (this._pendingBlobGetRequests.size === 0) return;
          const e = this._pendingBlobGetRequests;
          this._pendingBlobGetRequests = new Map(), await Promise.all(Array.from(e.entries(), ([t, n]) => this._resolveBlobGetBatch(t, n))), this._pendingBlobGetRequests.size > 0 && this._scheduleBlobGetFlush();
        }
        async _resolveBlobGetBatch(e, t) {
          const n = Array.from(t.keys());
          try {
            const i = await this._loadBlobBatch(e, n);
            for (const [r, s] of t) {
              const o = i.get(r);
              for (const a of s) a.resolve(o);
            }
          } catch (i) {
            for (const r of t.values()) for (const s of r) s.reject(i);
          }
        }
      };
    }
  });
function mtr(e) {
  if (e !== void 0) {
    if (e instanceof t2n) return e;
    try {
      return t2n.fromJsonString(JSON.stringify(e), {
        ignoreUnknownFields: !0
      });
    } catch {
      return;
    }
  }
}
function IIo(e) {
  const t = mtr(e)?.params;
  return t?.case === "fixMergeConflictsParams" ? t.value.prUrl : void 0;
}
var VEh = W({
  "selectedAgenticGitAction.js"() {
    "use strict";

    I(), PG();
  }
});
function qEh(e, t) {
  const n = Array.from(t, i => i.toString(16).padStart(2, "0")).join("");
  return `${e}:${n}`;
}
function zEh(e) {
  return new Promise((t, n) => {
    const i = e === void 0 ? indexedDB.open(xIo) : indexedDB.open(xIo, e);
    i.onupgradeneeded = () => {
      const r = i.result;
      for (const s of Object.values(nEe)) r.objectStoreNames.contains(s) || r.createObjectStore(s);
    }, i.onsuccess = () => t(i.result), i.onerror = () => n(i.error);
  });
}
async function ew_() {
  try {
    return await zEh(KEh);
  } catch (e) {
    if (!(e instanceof DOMException && e.name === "VersionError")) throw e;
    return zEh(void 0);
  }
}
function tw_(e) {
  const t = Array.from(e.objectStoreNames);
  return t.length === 0 ? Promise.resolve() : new Promise((n, i) => {
    const r = e.transaction(t, "readwrite");
    for (const s of t) r.objectStore(s).clear();
    r.oncomplete = () => n(), r.onerror = () => i(r.error), r.onabort = () => i(r.error);
  });
}
function nw_(e) {
  if (e instanceof Uint8Array) return e;
  if (e instanceof ArrayBuffer) return new Uint8Array(e);
}
function iw_(e) {
  const t = e.toBinary(),
    n = new Uint8Array(t.byteLength);
  return n.set(t), n.buffer;
}
function rw_(e) {
  try {
    const t = typeof e == "string" ? JSON.parse(e) : e;
    if (typeof t != "object" || t === null) return;
    const {
        offsetKey: n,
        savedAt: i,
        stateJson: r
      } = t,
      s = nw_(t.stateBinary);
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
function sw_(e) {
  try {
    const t = rw_(e);
    return t === void 0 ? void 0 : {
      state: t.stateBinary !== void 0 ? ig.fromBinary(t.stateBinary) : ig.fromJsonString(t.stateJson, {
        ignoreUnknownFields: !0
      }),
      offsetKey: t.offsetKey,
      savedAt: t.savedAt
    };
  } catch {
    return;
  }
}
var xIo,
  KEh,
  nEe,
  YEh = W({
    "cloudAgentCacheDb.js"() {
      "use strict";

      I(), Md(), xIo = "cloudAgentCache", KEh = 6, nEe = {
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
  XEh,
  ow_ = W({
    "cloudAgentCacheWriteQueue.js"() {
      "use strict";

      I(), gn(), eo(), YEh(), XEh = class {
        constructor(e, t, n = () => {}) {
          this.commitWrites = e, this.clearStores = t, this.didCommitTranscriptWrites = n, this.pendingWrites = new Map(), this.pendingTranscriptAgentIds = new Set(), this.writeEpoch = 0, this.writeBarrier = Promise.resolve(), this.isWriteFlushScheduled = !1, this.isDisposed = !1, this.cacheRevisionSessionId = zn(), this.cacheRevisionCounter = 0;
        }
        get epoch() {
          return this.writeEpoch;
        }
        enqueueTranscriptWrite({
          agentId: e,
          storeName: t,
          key: n,
          value: i,
          createValue: r,
          epoch: s = this.writeEpoch
        }) {
          this.isDisposed || s !== this.writeEpoch || (this.setPendingWrite({
            storeName: t,
            key: n,
            value: i,
            createValue: r,
            isDelete: !1
          }), this.pendingTranscriptAgentIds.add(e), this.scheduleWriteFlush());
        }
        enqueueWrite({
          storeName: e,
          key: t,
          value: n,
          epoch: i = this.writeEpoch
        }) {
          this.isDisposed || i !== this.writeEpoch || (this.setPendingWrite({
            storeName: e,
            key: t,
            value: n,
            isDelete: !1
          }), this.scheduleWriteFlush());
        }
        enqueueDelete({
          storeName: e,
          key: t,
          epoch: n = this.writeEpoch
        }) {
          this.isDisposed || n !== this.writeEpoch || (this.setPendingWrite({
            storeName: e,
            key: t,
            isDelete: !0
          }), this.scheduleWriteFlush());
        }
        beginClear() {
          const e = this.writeBarrier;
          this.writeEpoch += 1, this.pendingWrites.clear(), this.pendingTranscriptAgentIds.clear();
          const t = this.activeWriteFlush,
            n = (async () => {
              await e, await t, await this.clearStores();
            })(),
            i = new $p();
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
            const e = this.writeBarrier;
            if (await e, e === this.writeBarrier) return;
          }
        }
        pendingValue({
          storeName: e,
          key: t
        }) {
          const n = JSON.stringify([e, t]),
            i = this.committingWrites?.epoch === this.writeEpoch ? this.committingWrites.writes.get(n) : void 0,
            r = this.pendingWrites.get(n) ?? i;
          if (!(r === void 0 || r.createValue !== void 0)) return {
            value: r.isDelete ? void 0 : r.value
          };
        }
        async flushPendingWrites() {
          for (;;) {
            const e = this.writeBarrier;
            if (await e, e !== this.writeBarrier) continue;
            const t = this.activeWriteFlush;
            if (t !== void 0) {
              await t;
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
                  let c = !1;
                  for (const l of i) {
                    if (l.createValue !== void 0) {
                      if (c && (await new Promise(u => setTimeout(u, 0)), this.isDisposed || s !== this.writeEpoch)) return;
                      c = !0;
                    }
                    a.push({
                      storeName: l.storeName,
                      key: l.key,
                      value: l.createValue !== void 0 ? l.createValue() : l.value,
                      isDelete: l.isDelete
                    });
                  }
                  if (this.isDisposed || s !== this.writeEpoch) return;
                  for (const l of r) a.push({
                    storeName: nEe.revisions,
                    key: l,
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
        setPendingWrite(e) {
          this.pendingWrites.set(JSON.stringify([e.storeName, e.key]), e);
        }
        scheduleWriteFlush() {
          this.isWriteFlushScheduled || (this.isWriteFlushScheduled = !0, queueMicrotask(() => {
            this.isWriteFlushScheduled = !1, this.flushPendingWrites();
          }));
        }
      };
    }
  });
function AIo(e) {
  const t = e.indexOf("-"),
    n = t === -1 ? e : e.slice(0, t),
    i = t === -1 ? "0" : e.slice(t + 1);
  if (!(!/^\d+$/.test(n) || !/^\d+$/.test(i))) try {
    return [BigInt(n), BigInt(i)];
  } catch {
    return;
  }
}
function gtr(e) {
  const t = AIo(e);
  if (t === void 0) return;
  const n = t[0];
  if (!(n > BigInt(Number.MAX_SAFE_INTEGER))) return Number(n);
}
function MZ(e, t) {
  const n = AIo(e),
    i = AIo(t);
  return n && i ? n[0] !== i[0] ? n[0] < i[0] ? -1 : 1 : n[1] !== i[1] ? n[1] < i[1] ? -1 : 1 : 0 : e < t ? -1 : e > t ? 1 : 0;
}
var b1t = W({
  "conversationStreamOffsets.js"() {
    "use strict";

    I();
  }
});
function ZEh(e) {
  const t = mtr(e.diffTabGitAction);
  return {
    ...e,
    diffTabGitAction: t
  };
}
function QEh(e) {
  return `${e}:${sIh}`;
}
function ftr(e, t) {
  return `${e}:${LIo}:${t}:`;
}
function aw_(e) {
  return `${e}:${LIo}:`;
}
function JEh(e, t) {
  return `${ftr(e, t)}${oIh}`;
}
function cw_(e, t, n) {
  return `${ftr(e, t)}${NIo}:${n.toString().padStart(aIh, "0")}`;
}
function lw_(e, t) {
  return `${ftr(e, t)}${NIo}:`;
}
function uw_(e) {
  if (typeof e != "object" || e === null) return;
  const t = e;
  if (!(typeof t.diffCount != "number" || !Number.isFinite(t.diffCount) || t.diffCount < 0)) return t;
}
function dw_(e) {
  if (!(typeof e != "object" || e === null)) return e;
}
var X7e,
  RIo,
  MIo,
  Z7e,
  ozt,
  vtr,
  i9n,
  eIh,
  r9n,
  tIh,
  nIh,
  DIo,
  iIh,
  rIh,
  PIo,
  LIo,
  sIh,
  oIh,
  NIo,
  aIh,
  y1t,
  cIh,
  azt = W({
    "cloudAgentCacheService.js"() {
      "use strict";

      I(), E1(), gn(), we(), Ov(), Ct(), nt(), Mn(), Md(), Jk_(), VEh(), FCt(), YEh(), ow_(), b1t(), PM(), X7e = nEe.blobs, RIo = nEe.states, MIo = "state-saved-at:", Z7e = nEe.prStates, ozt = nEe.pendingKickoffPrompts, vtr = nEe.pendingCreationQueueStates, i9n = nEe.sideChatSyncStates, eIh = 10080 * 60 * 1e3, r9n = 100, tIh = 5e3, nIh = Pe.object({
        text: Pe.string(),
        richText: Pe.string().optional(),
        messageId: Pe.string(),
        context: Pe.custom(e => typeof e == "object" && e !== null).optional(),
        isSimulatedMsg: Pe.boolean().optional(),
        simulatedMsgReason: Pe.nativeEnum(Jp).optional(),
        subagentSpawnTaskToolCallId: Pe.string().optional(),
        simulatedMessageMetadata: Pe.object({
          title: Pe.string().optional(),
          taskId: Pe.string().optional(),
          suppressUIDisplay: Pe.boolean().optional()
        }).optional()
      }), DIo = Pe.object({
        id: Pe.string(),
        query: Pe.string(),
        richText: Pe.string().optional(),
        contextOverride: Pe.custom(e => typeof e == "object" && e !== null).optional(),
        modelConfigOverride: Pe.custom(e => typeof e == "object" && e !== null).optional(),
        modelOverride: Pe.string().optional(),
        maxModeOverride: Pe.boolean().optional(),
        unifiedModeOverride: Pe.string().optional(),
        checkoutToBranch: Pe.string().optional(),
        skipFocusAfterSubmission: Pe.boolean().optional(),
        isPlanExecution: Pe.boolean().optional(),
        simulatedMsgReason: Pe.number().optional(),
        sentByVoiceCall: Pe.boolean().optional(),
        diffTabGitAction: Pe.custom(e => typeof e == "object" && e !== null).optional(),
        simulatedMessageMetadata: Pe.custom(e => typeof e == "object" && e !== null).optional(),
        customModeSubmitState: Pe.union([Pe.object({
          kind: Pe.literal("custom"),
          activeCustomMode: Pe.custom(e => typeof e == "object" && e !== null)
        }), Pe.object({
          kind: Pe.literal("none"),
          exitedMode: Pe.custom(e => typeof e == "object" && e !== null),
          nextMode: Pe.nativeEnum(GE)
        })]).optional(),
        queuedAtMs: Pe.number().optional()
      }), iIh = Pe.object({
        isCreating: Pe.boolean(),
        queueSnapshot: Pe.array(DIo),
        submitNowItems: Pe.array(DIo)
      }), rIh = Pe.object({
        desiredArchived: Pe.boolean(),
        updatedAt: Pe.number().finite().nonnegative()
      }), PIo = 20, LIo = "v", sIh = "activeVersion", oIh = "meta", NIo = "diff", aIh = 8, y1t = vn("cloudAgentCacheService"), cIh = class extends Ee {
        constructor() {
          super(), this._onWillClearAll = this._register(new be()), this.onWillClearAll = this._onWillClearAll.event, this._onDidCommitTranscriptWrites = this._register(new be()), this.onDidCommitTranscriptWrites = this._onDidCommitTranscriptWrites.event, this._prStateVersionCounter = 0, this._prStateWriteGuard = new RTe(), this._lastStateSaveEnqueuedAt = new Map(), this._latestAcceptedOffsetKeys = new Map(), this._stateWriteGenerations = new Map(), this._disposed = !1, this._pendingThrottledStateSaves = new Map(), this._pendingThrottledStateSaveTimers = this._register(new fo()), this._stateSaveThrottleMs = tIh, this._writeQueue = new XEh(e => this._writeBatch(e), () => this._idbClearAllStores(), e => this._onDidCommitTranscriptWrites.fire(e)), this._blobGetBatcher = new jEh((e, t) => this._loadBlobBatch(e, t));
        }
        _getDb() {
          if (!this._dbPromise) {
            const e = ew_().then(t => {
              const n = () => {
                this._dbPromise === e && (this._dbPromise = void 0);
              };
              return t.addEventListener("close", n), t.addEventListener("versionchange", () => {
                n(), t.close();
              }), t;
            });
            e.catch(() => {
              this._dbPromise === e && (this._dbPromise = void 0);
            }), this._dbPromise = e;
          }
          return this._dbPromise;
        }
        async _idbGet(e, t) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const a = n.transaction(e, "readonly").objectStore(e).get(t);
            a.onsuccess = () => i(a.result), a.onerror = () => r(a.error);
          });
        }
        async _idbGetByPrefix(e, t) {
          const n = await this._getDb();
          return new Promise((i, r) => {
            const s = n.transaction(e, "readonly"),
              o = s.objectStore(e),
              a = IDBKeyRange.bound(t, `${t}\uFFFF`, !1, !1),
              c = o.openCursor(a),
              l = [];
            c.onsuccess = () => {
              const u = c.result;
              if (!u) {
                i(l);
                return;
              }
              l.push({
                key: u.key,
                value: u.value
              }), u.continue();
            }, c.onerror = () => r(c.error), s.onabort = () => r(s.error);
          });
        }
        async _idbDeleteMany(e, t) {
          if (t.length === 0) return;
          const n = await this._getDb();
          await new Promise((i, r) => {
            const s = n.transaction(e, "readwrite"),
              o = s.objectStore(e);
            for (const a of t) o.delete(a);
            s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
          });
        }
        _nextPrStateVersionId() {
          return this._prStateVersionCounter += 1, `${Date.now()}-${this._prStateVersionCounter}`;
        }
        _enqueueWrite(e, t, n, i = this._writeQueue.epoch) {
          this._writeQueue.enqueueWrite({
            storeName: e,
            key: t,
            value: n,
            epoch: i
          });
        }
        _enqueueDelete(e, t, n = this._writeQueue.epoch) {
          this._writeQueue.enqueueDelete({
            storeName: e,
            key: t,
            epoch: n
          });
        }
        async _writeBatch(e) {
          const t = await this._getDb(),
            n = new Set(e.map(i => i.storeName));
          await new Promise((i, r) => {
            const s = t.transaction(Array.from(n), "readwrite");
            for (const o of e) o.isDelete ? s.objectStore(o.storeName).delete(o.key) : s.objectStore(o.storeName).put(o.value, o.key);
            s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
          });
        }
        async _flushPendingWrites() {
          await this._writeQueue.flushPendingWrites();
        }
        async _idbClearAllStores() {
          const e = await this._getDb();
          await tw_(e);
        }
        clearAll() {
          const e = this._writeQueue.beginClear();
          this._prStateWriteGuard.clear(), this._discardThrottledStateSaves(), this._stateWriteGenerations.clear();
          const t = [];
          let n = !0;
          return this._onWillClearAll.fire({
            cacheCleared: e.cacheCleared,
            waitUntil: i => {
              if (!n) throw new Error("Cloud cache clear participants must join synchronously");
              t.push(i);
            }
          }), n = !1, e.complete(async () => {
            await Lm.settled(t);
          });
        }
        async getBlob(e, t) {
          const n = this._writeQueue.pendingValue({
            storeName: X7e,
            key: qEh(e, t)
          });
          return n !== void 0 ? n.value instanceof ArrayBuffer ? new Uint8Array(n.value.slice(0)) : void 0 : this._blobGetBatcher.requestBlob(e, av(t));
        }
        async _loadBlobBatch(e, t) {
          const n = new Map();
          if (t.length === 0) return n;
          const i = await this._getDb(),
            r = `${e}:`,
            s = t.map(c => `${r}${c}`).sort(),
            o = s[0],
            a = s[s.length - 1];
          return new Promise((c, l) => {
            const p = i.transaction(X7e, "readonly").objectStore(X7e).openCursor(IDBKeyRange.bound(o, a, !1, !1));
            let g = 0;
            p.onsuccess = () => {
              const f = p.result;
              if (!f) {
                c(n);
                return;
              }
              const v = f.key;
              for (; g < s.length && s[g] < v;) g++;
              if (g >= s.length) {
                c(n);
                return;
              }
              const b = s[g];
              if (v === b) {
                const y = b.slice(r.length),
                  w = f.value;
                if (n.set(y, new Uint8Array(w)), g++, g >= s.length) {
                  c(n);
                  return;
                }
                f.continue(s[g]);
                return;
              }
              f.continue(b);
            }, p.onerror = () => l(p.error);
          });
        }
        setBlob(e, t, n, i) {
          if (!this._isWriteFenceCurrent(e, i)) return;
          const r = qEh(e, t);
          this._writeQueue.enqueueTranscriptWrite({
            agentId: e,
            storeName: X7e,
            key: r,
            value: n.buffer.slice(n.byteOffset, n.byteOffset + n.byteLength)
          });
        }
        async listBlobs(e) {
          const t = await this._getDb(),
            n = `${e}:`;
          return new Promise((i, r) => {
            const o = t.transaction(X7e, "readonly").objectStore(X7e),
              a = IDBKeyRange.bound(n, n + "\uFFFF", !1, !1),
              c = o.getAllKeys(a);
            c.onsuccess = () => {
              const l = c.result,
                u = [];
              for (const h of l) {
                const p = h.slice(n.length);
                if (p) try {
                  u.push(Hq(p));
                } catch {}
              }
              i(u);
            }, c.onerror = () => r(c.error);
          });
        }
        async loadAllBlobs(e) {
          const t = await this._getDb(),
            n = `${e}:`,
            i = new Map();
          return new Promise((r, s) => {
            const a = t.transaction(X7e, "readonly").objectStore(X7e),
              c = IDBKeyRange.bound(n, n + "\uFFFF", !1, !1),
              l = a.openCursor(c);
            l.onsuccess = () => {
              const u = l.result;
              if (!u) {
                r(i);
                return;
              }
              const p = u.key.slice(n.length);
              if (p) {
                const g = u.value;
                i.set(p, new Uint8Array(g));
              }
              u.continue();
            }, l.onerror = () => s(l.error);
          });
        }
        beginWriteFence(e) {
          return {
            generation: this._stateWriteGenerations.get(e) ?? 0,
            epoch: this._writeQueue.epoch
          };
        }
        armStateOffsetWatermark({
          agentId: e,
          offsetKey: t,
          fence: n
        }) {
          if (!this._isWriteFenceCurrent(e, n)) return;
          const i = this._latestAcceptedOffsetKeys.get(e);
          (i === void 0 || MZ(t, i) > 0) && this._latestAcceptedOffsetKeys.set(e, t);
        }
        _isWriteFenceCurrent(e, t) {
          return t === void 0 ? !0 : t.epoch === this._writeQueue.epoch && t.generation === (this._stateWriteGenerations.get(e) ?? 0);
        }
        saveState(e, t, n, i) {
          if (this._disposed || !this._isWriteFenceCurrent(e, i)) return;
          const r = this._latestAcceptedOffsetKeys.get(e);
          if (r !== void 0 && MZ(n, r) < 0) return;
          this._latestAcceptedOffsetKeys.set(e, n), i === void 0 && this._stateWriteGenerations.set(e, (this._stateWriteGenerations.get(e) ?? 0) + 1);
          const s = Date.now(),
            o = this._lastStateSaveEnqueuedAt.get(e),
            a = this._pendingThrottledStateSaves.get(e);
          if (a === void 0 && (o === void 0 || s - o >= this._stateSaveThrottleMs)) {
            this._enqueueStateSave({
              agentId: e,
              state: t,
              offsetKey: n,
              savedAt: s,
              epoch: this._writeQueue.epoch
            });
            return;
          }
          if (a !== void 0) {
            a.state = t, a.offsetKey = n, a.savedAt = s, a.epoch = this._writeQueue.epoch;
            return;
          }
          const c = Math.max(0, this._stateSaveThrottleMs - (s - (o ?? s)));
          this._pendingThrottledStateSaveTimers.set(e, nl(() => {
            const l = this._pendingThrottledStateSaves.get(e);
            l !== void 0 && (this._pendingThrottledStateSaves.delete(e), this._pendingThrottledStateSaveTimers.deleteAndDispose(e), this._enqueueStateSave({
              agentId: e,
              state: l.state,
              offsetKey: l.offsetKey,
              savedAt: l.savedAt,
              epoch: l.epoch
            }));
          }, c)), this._pendingThrottledStateSaves.set(e, {
            state: t,
            offsetKey: n,
            savedAt: s,
            epoch: this._writeQueue.epoch
          });
        }
        _enqueueStateSave(e) {
          this._lastStateSaveEnqueuedAt.set(e.agentId, Date.now()), this._writeQueue.enqueueTranscriptWrite({
            agentId: e.agentId,
            storeName: RIo,
            key: e.agentId,
            epoch: e.epoch,
            createValue: () => ({
              offsetKey: e.offsetKey,
              savedAt: e.savedAt,
              stateBinary: iw_(TTe(e.state))
            })
          }), this._enqueueWrite(nEe.revisions, `${MIo}${e.agentId}`, {
            savedAt: e.savedAt,
            offsetKey: e.offsetKey
          }, e.epoch);
        }
        _flushThrottledStateSaves() {
          for (const [e, t] of this._pendingThrottledStateSaves) this._pendingThrottledStateSaveTimers.deleteAndDispose(e), this._enqueueStateSave({
            agentId: e,
            state: t.state,
            offsetKey: t.offsetKey,
            savedAt: t.savedAt,
            epoch: t.epoch
          });
          this._pendingThrottledStateSaves.clear();
        }
        _discardThrottledStateSaves() {
          this._pendingThrottledStateSaveTimers.clearAndDisposeAll(), this._pendingThrottledStateSaves.clear(), this._latestAcceptedOffsetKeys.clear(), this._lastStateSaveEnqueuedAt.clear();
        }
        async loadState(e) {
          const t = this._pendingThrottledStateSaves.get(e);
          if (t !== void 0) return {
            state: t.state,
            offsetKey: t.offsetKey,
            savedAt: t.savedAt
          };
          const n = await this._idbGet(RIo, e),
            i = this._pendingThrottledStateSaves.get(e);
          return i !== void 0 ? {
            state: i.state,
            offsetKey: i.offsetKey,
            savedAt: i.savedAt
          } : sw_(n);
        }
        async _readStateFreshness(e) {
          const t = await this._idbGet(nEe.revisions, `${MIo}${e}`);
          if (typeof t == "number" && Number.isFinite(t)) return {
            savedAt: t,
            offsetKey: void 0
          };
          if (typeof t == "object" && t !== null) {
            const {
              savedAt: n,
              offsetKey: i
            } = t;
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
        async getStateSavedAt(e) {
          return (await this._readStateFreshness(e)).savedAt;
        }
        async getPersistedOffsetKey(e) {
          return await this._writeQueue.whenClearSettled(), (await this._readStateFreshness(e)).offsetKey;
        }
        async flushPendingWrites() {
          for (let e = 0; e < 2 && (this._flushThrottledStateSaves(), await Promise.resolve(), await this._flushPendingWrites(), this._pendingThrottledStateSaves.size !== 0); e++);
        }
        savePendingKickoffPrompt(e, t) {
          this._enqueueWrite(ozt, e, JSON.stringify(t));
        }
        async loadPendingKickoffPrompt(e) {
          const t = await this._idbGet(ozt, e);
          if (t) try {
            const n = nIh.safeParse(JSON.parse(t));
            return n.success ? n.data : void 0;
          } catch {
            return;
          }
        }
        deletePendingKickoffPrompt(e) {
          this._enqueueDelete(ozt, e);
        }
        async migratePendingKickoffPrompt(e, t) {
          if (e === t) return;
          const n = this._writeQueue.epoch,
            i = await this.loadPendingKickoffPrompt(e);
          !i || n !== this._writeQueue.epoch || (this._enqueueWrite(ozt, t, JSON.stringify(i), n), this._enqueueDelete(ozt, e, n));
        }
        savePendingCreationQueueState(e, t) {
          this._enqueueWrite(vtr, e, JSON.stringify(t));
        }
        async loadPendingCreationQueueState(e) {
          const t = await this._idbGet(vtr, e);
          if (t) try {
            const n = iIh.safeParse(JSON.parse(t));
            return n.success ? {
              isCreating: n.data.isCreating,
              queueSnapshot: n.data.queueSnapshot.map(ZEh),
              submitNowItems: n.data.submitNowItems.map(ZEh)
            } : void 0;
          } catch {
            return;
          }
        }
        deletePendingCreationQueueState(e) {
          this._enqueueDelete(vtr, e);
        }
        saveSideChatSyncState(e, t) {
          this._enqueueWrite(i9n, e, JSON.stringify(t));
        }
        async loadSideChatSyncStates() {
          const e = await this._idbGetByPrefix(i9n, ""),
            t = Date.now(),
            n = [],
            i = [];
          for (const r of e) try {
            const s = rIh.safeParse(JSON.parse(r.value));
            if (!s.success || t - s.data.updatedAt > eIh) {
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
          for (const r of n.slice(r9n)) i.push(r.key);
          for (const r of i) this._enqueueDelete(i9n, r);
          return new Map(n.slice(0, r9n).map(({
            key: r,
            value: s
          }) => [r, s]));
        }
        deleteSideChatSyncState(e) {
          this._enqueueDelete(i9n, e);
        }
        savePrState(e, t) {
          this._savePrStateIncremental(e, t);
        }
        _isPrStateWriteCurrent(e, t) {
          return t === this._writeQueue.epoch && e.isCurrent();
        }
        async _savePrStateIncremental(e, t) {
          const n = this._writeQueue.epoch,
            i = this._prStateWriteGuard.bump(e);
          try {
            const r = QEh(e),
              s = this._nextPrStateVersionId(),
              {
                diffs: o,
                ...a
              } = t,
              c = {
                ...a,
                diffCount: o.length
              };
            if (!this._isPrStateWriteCurrent(i, n)) return;
            this._enqueueWrite(Z7e, JEh(e, s), c, n), await this._flushPendingWrites();
            for (let p = 0; p < o.length; p += PIo) {
              if (!this._isPrStateWriteCurrent(i, n)) return;
              const g = o.slice(p, p + PIo);
              for (let f = 0; f < g.length; f++) this._enqueueWrite(Z7e, cw_(e, s, p + f), g[f], n);
              await this._flushPendingWrites(), await new Promise(f => setTimeout(f, 0));
            }
            if (!this._isPrStateWriteCurrent(i, n) || (this._enqueueWrite(Z7e, r, s, n), await this._flushPendingWrites(), !this._isPrStateWriteCurrent(i, n))) return;
            const l = await this._idbGetByPrefix(Z7e, aw_(e));
            if (!this._isPrStateWriteCurrent(i, n)) return;
            const u = ftr(e, s),
              h = l.map(p => p.key).filter(p => !p.startsWith(u));
            await this._idbDeleteMany(Z7e, h);
          } catch {}
        }
        async _loadChunkedPrState(e) {
          const t = await this._idbGet(Z7e, QEh(e));
          if (!t) return;
          const n = await this._idbGet(Z7e, JEh(e, t)),
            i = uw_(n);
          if (!i) return;
          const r = await this._idbGetByPrefix(Z7e, lw_(e, t));
          if (r.length < i.diffCount) return;
          const s = [];
          for (let c = 0; c < i.diffCount; c++) {
            const l = dw_(r[c].value);
            if (!l) return;
            s.push(l);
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
        async loadPrState(e) {
          try {
            return await this._loadChunkedPrState(e);
          } catch {
            return;
          }
        }
        dispose() {
          this._disposed = !0, super.dispose(), this._blobGetBatcher.dispose(), this._writeQueue.dispose(), this._prStateWriteGuard.clear(), this._discardThrottledStateSaves(), this._stateWriteGenerations.clear(), this._dbPromise?.then(e => e.close()).catch(() => {}), this._dbPromise = void 0;
        }
      }, un(y1t, cIh, 1);
    }
  });
function hw_(e) {
  return e.length === 0 || e.every(t => t === 0);
}
function pw_(e) {
  return e instanceof Error && e.message.startsWith("Metadata not found for bcId:");
}