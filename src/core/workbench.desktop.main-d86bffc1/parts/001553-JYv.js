function JYv(e, t, n, i, r, s, o, a = !1, c, l, u, h = !1, p) {
  const g = fS(n.getWorkspace()),
    f = e.get(s, 1);
  let y = {
    allComposers: [],
    selectedComposerIds: [],
    lastFocusedComposerIds: [],
    hasMigratedComposerData: !1,
    hasMigratedMultipleComposers: !0
  };
  const w = [];
  if (f) try {
    let O = JSON.parse(f);
    if (O) {
      Array.isArray(O.allComposers) || (O = {
        ...O,
        allComposers: []
      });
      const [F, H] = jYv(O, {
        workspaceContextService: n,
        storageService: e,
        reactiveStorageService: t,
        composerDataHandleManager: r,
        modelConfigService: i,
        isGlass: o,
        logService: c
      });
      w.push(H), y = F;
    } else throw new Error("[composer] No stored composers data found");
  } catch (O) {
    c?.error("[composer] Error parsing stored composers data:", O);
  }
  y.allComposers = Qjt(y.allComposers), y.selectedComposerIds.length === 0 && y.allComposers[0] && (y.selectedComposerIds = [y.allComposers[0].composerId]), y.lastFocusedComposerIds.length === 0 && y.selectedComposerIds[0] && (y.lastFocusedComposerIds = [y.selectedComposerIds[0]]), a || QYv(y);
  const [E, x] = DV(y),
    A = (...O) => (l && l(), x(...O)),
    M = () => {
      const O = zn(),
        F = Q5({
          modelName: i.getModelConfig("composer").modelName,
          maxMode: i.getModelConfig("composer").maxMode
        }, O);
      o && (F.isEphemeral = !0), r.pushComposer(F), A("allComposers", [xhe(F)]), A("selectedComposerIds", [O]), A("lastFocusedComposerIds", [O]);
      const H = r.persistLoadedComposer(F, void 0, void 0, {
        trigger: "composer_create"
      });
      return {
        composer: F,
        persisted: H
      };
    },
    D = () => (E.allComposers.length > 0 && Jm(new Error("resetComposers called - wiping all composers"), {
      tags: {
        client_error_type: "resetComposers_called"
      },
      extra: {
        existingComposerCount: E.allComposers.length,
        existingSelectedCount: E.selectedComposerIds.length
      }
    }), M().composer),
    L = (async () => {
      const O = performance.now();
      try {
        const F = p ? await p() : !0;
        try {
          const Z = await e.collectionQuery(eH, o ? {
              orderByDesc: "recency",
              limit: zgo
            } : {
              where: {
                workspaceId: g.id
              },
              orderByDesc: "recency",
              limit: zgo
            }),
            X = Qjt(STe(Z));
          if (X.length > 0 && (o ? x("allComposers", Qjt(X, E.allComposers)) : E.allComposers.length === 0 && x("allComposers", X)), u) {
            let K = 0;
            for (const Q of Z) K += Q.length;
            u("composer.headers.first_window.rows", Z.length), u("composer.headers.first_window.bytes", K), u("composer.headers.first_window.ms", Math.round(performance.now() - O));
          }
        } catch {}
        const H = o && h;
        let B = await e.collectionQuery(eH, H ? {
            orderByDesc: "recency",
            limit: $Ki
          } : o ? void 0 : {
            where: {
              workspaceId: g.id
            }
          }),
          G = [];
        if (H && B.length >= $Ki) {
          const Z = new Set(STe(B).map(K => K.composerId)),
            X = [...new Set([...E.selectedComposerIds, ...E.lastFocusedComposerIds])].filter(K => !Z.has(K) && r.getHandleIfLoaded(K) === void 0);
          if (X.length > 0) try {
            const K = await Promise.all(X.map(Q => e.collectionQuery(eH, {
              where: {
                composerId: Q
              }
            })));
            B = [...B, ...K.flat()];
          } catch (K) {
            c?.error("[composer-header-table] selected header fetch failed", K);
          }
          try {
            G = await e.collectionQuery(eH, {
              where: {
                isArchived: 1
              },
              orderByDesc: "recency",
              limit: BJd
            });
          } catch {}
        }
        const j = B.length;
        let q = 0;
        for (const Z of B) q += Z.length;
        let z,
          Y = Qjt(STe(B), STe(G));
        if (o || (Y = pgo(Y, g)), Y.length > 0) {
          const Z = new Set(Y.map(ee => ee.composerId)),
            X = new Map();
          for (const ee of E.allComposers) !Z.has(ee.composerId) && ee.isEphemeral !== !0 && r.getHandleIfLoaded(ee.composerId) !== void 0 && X.set(ee.composerId, ee);
          for (const ee of new Set([...E.selectedComposerIds, ...E.lastFocusedComposerIds])) {
            if (Z.has(ee) || X.has(ee)) continue;
            const ne = r.getHandleIfLoaded(ee);
            ne && ne.data.isEphemeral !== !0 && X.set(ee, xhe(ne.data));
          }
          const K = [...X.values()],
            Q = K.length > 0 ? Qjt(Y, K) : Y;
          x("allComposers", Q);
          const te = ee => Z.has(ee) || X.has(ee);
          x("selectedComposerIds", ee => {
            const ne = ee.filter(te);
            return ne.length > 0 ? ne : [Q[0].composerId];
          }), x("lastFocusedComposerIds", ee => {
            const ne = ee.filter(te);
            return ne.length > 0 ? ne : [Q[0].composerId];
          }), z ??= performance.now();
        } else E.allComposers.length === 0 && F && (await M().persisted);
        u && (u("composer.headers.full_load.rows", j), u("composer.headers.full_load.bytes", q), u("composer.headers.full_load.ms", Math.round((z ?? performance.now()) - O)));
      } catch (F) {
        c?.error("[composer-header-table] createComposerData hydrate failed", F);
      }
    })();
  return w.push(L), [E, A, D, Promise.allSettled(w).then(() => {})];
}
function eXv(e) {
  const t = Wgo(e),
    n = {};
  for (const [i, r] of Object.entries(e.conversationMap)) {
    const s = {
      type: r.type,
      text: r.text,
      thinking: r.thinking,
      toolFormerData: r.toolFormerData,
      capabilityType: r.capabilityType
    };
    n[i] = {
      ...Ef(),
      ...HCt(s)
    };
  }
  return {
    ...t,
    conversationMap: n
  };
}
function HCt(e) {
  if (e instanceof ig) return "~" + vx(Ai.wrap(e.toBinary()));
  if (e instanceof Cg) {
    if (e instanceof KUe && e.result.case === "success") {
      const t = e.clone();
      return t.result.case === "success" && (t.result.value.imageData = ""), t.toJsonString();
    }
    return e.toJsonString();
  } else {
    if (Array.isArray(e)) return e.map(t => HCt(t));
    if (e !== null && typeof e == "object") {
      if ("toolFormerData" in e && e.toolFormerData && e.toolFormerData.tool === ct.TASK_V2 && e.toolFormerData.additionalData && "composerData" in e.toolFormerData.additionalData && e.toolFormerData.additionalData.composerData && typeof e.toolFormerData.additionalData.composerData == "object") {
        const {
            additionalData: n,
            ...i
          } = e.toolFormerData,
          {
            composerData: r,
            ...s
          } = n,
          {
            _capabilities: o,
            ...a
          } = r,
          c = eXv(a),
          l = {};
        for (const u in e) u in e && (u === "toolFormerData" ? l[u] = {
          ...HCt(i),
          additionalData: {
            ...HCt(s),
            composerData: c
          }
        } : l[u] = HCt(e[u]));
        return l;
      }
      const t = {};
      for (const n in e) n in e && (t[n] = HCt(e[n]));
      return t;
    }
  }
  return e;
}
function jgo(e) {
  return !e.images || e.images.length === 0 ? e : {
    ...e,
    images: e.images.map(({
      data: t,
      ...n
    }) => n)
  };
}
function OJd(e) {
  return jgo({
    ...e,
    toolResults: e.toolResults?.map(t => jgo(t)),
    notepads: e.notepads?.map(t => jgo(t))
  });
}
function Vgo(e, t) {
  if (!("toolFormerData" in e) || e.toolFormerData === void 0 || e.toolFormerData.tool === void 0) return OJd({
    ...e
  });
  let n = fQd(e.toolFormerData, {
    logService: t
  });
  if (n.tool === ct.TASK_V2 && "additionalData" in n && n.additionalData && "composerData" in n.additionalData && n.additionalData.composerData && "subagentComposerId" in n.additionalData && n.additionalData.subagentComposerId) {
    const i = n.additionalData,
      {
        composerData: r,
        ...s
      } = i;
    n = {
      ...n,
      additionalData: s
    };
  }
  return OJd({
    ...e,
    toolFormerData: n
  });
}
var FJd,
  qgo,
  zgo,
  $Ki,
  BJd,
  HKi,
  ent = W({
    "composerDataCreation.js"() {
      "use strict";

      I(), E1(), zy(), yi(), Md(), met(), Nu(), qm(), uu(), Su(), Fo(), Qt(), eo(), Lk(), di(), QXe(), lL(), iT(), SKi(), If(), ggo(), cB(), FCt(), yJd(), Tg(), CC(), FJd = !1, qgo = new Set(), zgo = 50, $Ki = 200, BJd = 20, HKi = e => JSON.stringify(HCt(e), (t, n) => typeof n == "bigint" ? (Efe("BigInt encountered during JSON.stringify in stringifyMessage", {
        level: "warning",
        tags: {
          client_error_type: "bigint_serialization"
        },
        extra: {
          key: t,
          value: n.toString()
        }
      }), Number(n)) : n);
    }
  });
function tXv(e) {
  return e.length === 2 && (e[0] === "text" || e[0] === "richText");
}
function nXv(e) {
  if (e === void 0) return;
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  const n = GJd.safeParse(t);
  return n.success ? n.data : void 0;
}
function UJd(e) {
  const {
    activeCustomMode: t,
    committedCustomMode: n,
    pendingExitedCustomMode: i
  } = e;
  if (!(t == null && n == null && i == null)) return {
    ...(t != null ? {
      activeCustomMode: lu(t)
    } : {}),
    ...(n != null ? {
      committedCustomMode: lu(n)
    } : {}),
    ...(i != null ? {
      pendingExitedCustomMode: lu(i)
    } : {})
  };
}
function $Jd(e) {
  return e === void 0 ? void 0 : {
    text: e.text,
    richText: e.richText,
    ...UJd(e)
  };
}
function iXv(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.text === t.text && e.richText === t.richText && Wd(e.activeCustomMode, t.activeCustomMode) && Wd(e.committedCustomMode, t.committedCustomMode) && Wd(e.pendingExitedCustomMode, t.pendingExitedCustomMode);
}
var HJd,
  WKi,
  WJd,
  GJd,
  Kgo,
  jJd = W({
    "composerDraftRecord.js"() {
      "use strict";

      I(), PM(), bu(), HJd = "composerDraft:", WKi = Pe.object({
        id: Pe.string(),
        label: Pe.string(),
        skillFilename: Pe.string().optional()
      }), WJd = Pe.object({
        lifecycle: Pe.enum(["entered", "active"]),
        mode: WKi.extend({
          fullPath: Pe.string(),
          skillFilename: Pe.string(),
          badgeAppearance: Pe.object({
            icon: Pe.string(),
            colorId: Pe.string()
          })
        })
      }), GJd = Pe.object({
        text: Pe.string(),
        richText: Pe.string().optional(),
        activeCustomMode: Pe.custom(e => WJd.safeParse(e).success).optional().catch(void 0),
        committedCustomMode: Pe.custom(e => WKi.safeParse(e).success).optional().catch(void 0),
        pendingExitedCustomMode: Pe.custom(e => WKi.safeParse(e).success).optional().catch(void 0)
      }), Kgo = class {
        constructor(e, t, n = {}) {
          this.storageService = e, this.keyPrefix = t, this._written = new Map(), this._epoch = 0, this._queue = Promise.resolve(), this._keepCustomModeState = n.keepCustomModeState === !0;
        }
        _enqueue(e) {
          const t = this._queue.then(e, e);
          return this._queue = t.then(() => {}, () => {}), t;
        }
        async read(e) {
          await this._queue;
          const t = this._epoch,
            n = await this.storageService.cursorDiskKVGet(this.keyPrefix + e);
          if (t !== this._epoch) return;
          if (this._written.has(e)) return $Jd(this._written.get(e));
          const i = nXv(n);
          return (n === void 0 || i !== void 0) && this._written.set(e, i), $Jd(i);
        }
        write(e, t) {
          const n = this._epoch,
            i = this._keepCustomModeState ? UJd(t) : void 0,
            r = t.text === "" && i === void 0 ? void 0 : {
              text: t.text,
              richText: t.richText,
              ...i
            };
          return this._enqueue(async () => {
            n !== this._epoch || this._written.has(e) && iXv(this._written.get(e), r) || (await this.storageService.cursorDiskKVSet(this.keyPrefix + e, r === void 0 ? void 0 : JSON.stringify(r)), this._written.set(e, r));
          });
        }
        forget(e) {
          this._written.delete(e);
        }
        delete(e) {
          return this._enqueue(async () => {
            this._written.delete(e), await this.storageService.cursorDiskKVSet(this.keyPrefix + e, void 0);
          });
        }
        clear() {
          return this._enqueue(async () => {
            this._epoch++, this._written.clear(), await this.storageService.cursorDiskKVClearPrefix(this.keyPrefix);
          });
        }
      };
    }
  });
function VJd(e, t) {
  return e === "fullConversationHeadersOnly" || TXd(t).includes(e);
}
function qJd(e, t) {
  const [n, i] = e;
  return n === "fullConversationHeadersOnly" ? typeof i == "number" ? {
    index: i
  } : EXd(i) ? {
    index: i.headerIndex
  } : "all" : typeof n == "function" ? "all" : typeof n == "string" ? VJd(n, t) ? "all" : "none" : typeof n == "object" && n !== null && Object.keys(n).some(r => VJd(r, t)) ? "all" : "none";
}
function zJd(e, t, n) {
  return t.kind === "inline" ? t.leftoverKeys : Array.from({
    length: Math.max(0, t.chunkCount - n)
  }, (i, r) => Fmo(e, n + r));
}
function rXv(e) {
  const {
      composerId: t,
      headers: n,
      keep: i,
      dirty: r,
      durable: s
    } = e,
    o = Hmo;
  if (e.layout === "inline") return {
    rootField: void 0,
    writes: [],
    deletes: zJd(t, s, 0).map(f => [f, void 0]),
    expectedGeneration: void 0,
    nextDurable: {
      kind: "inline",
      leftoverKeys: []
    },
    chunkBytesWritten: 0
  };
  const a = {
      ...Xqv({
        headers: n,
        chunkSize: o,
        keep: i
      }),
      generation: e.generation
    },
    c = new Set();
  let l;
  if (r === "all" || s.kind !== "chunked" || !s.aligned || s.generation === void 0) for (let f = 0; f < a.chunkCount; f++) c.add(f);else {
    l = s.generation;
    for (let f = s.chunkCount; f < a.chunkCount; f++) c.add(f);
    for (const f of r) f < n.length && c.add(Math.floor(f / o));
  }
  const u = Array.from({
      length: a.chunkCount
    }, (f, v) => s.kind === "chunked" ? s.bytesByChunk[v] : void 0),
    h = [];
  let p = 0;
  for (const f of [...c].sort((v, b) => v - b)) {
    const v = Yqv({
      headers: n,
      chunkIndex: f,
      chunkSize: o,
      keep: i
    });
    h.push([Fmo(t, f), v]), u[f] = v.length, p += v.length;
  }
  const g = new Set(h.map(([f]) => f));
  return {
    rootField: a,
    writes: h,
    deletes: zJd(t, s, a.chunkCount).filter(f => !g.has(f)).map(f => [f, void 0]),
    expectedGeneration: l,
    nextDurable: {
      kind: "chunked",
      chunkCount: a.chunkCount,
      bytesByChunk: u,
      aligned: !0,
      generation: e.generation
    },
    chunkBytesWritten: p
  };
}
var KJd,
  sXv = W({
    "composerHeaderLogState.js"() {
      "use strict";

      I(), Gmo(), If(), KJd = class {
        constructor() {
          this._dirty = new Set();
        }
        record(e) {
          if (!(e === "none" || this._dirty === "all")) {
            if (e === "all") {
              this._dirty = "all";
              return;
            }
            this._dirty.add(e.index);
          }
        }
        freeze() {
          const e = this._uncommitted,
            t = this._dirty;
          return this._dirty = new Set(), e === void 0 ? this._uncommitted = t : e === "all" || t === "all" ? this._uncommitted = "all" : this._uncommitted = new Set([...e, ...t]), this._uncommitted;
        }
        commit(e) {
          this._uncommitted === e && (this._uncommitted = void 0);
        }
      };
    }
  });
function GFn(e, t, ...n) {
  YJd && e.debug(t, ...n);
}
var YJd,
  WCt,
  jLe,
  o7e,
  sVt = W({
    "composerCheckpointStorageService.js"() {
      "use strict";

      I(), nt(), gn(), we(), Mn(), If(), Vn(), eo(), fv(), c0(), YJd = !1, WCt = vn("composerCheckpointStorageService"), jLe = "checkpointId", o7e = class extends Ee {
        constructor(e, t) {
          super(), this._storageService = e, this._composerLogService = t, this._updateSequencer = new rMe(), this._queuedUpdates = new Map();
        }
        async storeCheckpoint(e, t) {
          if (!e) throw new Error("[composer] composerId is undefined");
          const n = zn();
          return GFn(this._composerLogService, "[composer] storing checkpoint", `${jLe}:${e.slice(0, 4)}:${n.slice(0, 4)}`), this._storageService.cursorDiskKVSet(`${jLe}:${e}:${n}`, JSON.stringify(t)), n;
        }
        async updateCheckpoint(e, t, n) {
          if (!t || !e) throw new Error("[composer] checkpointId or composerId is undefined" + JSON.stringify({
            checkpointId: t,
            composerId: e
          }));
          GFn(this._composerLogService, "[composer] updating checkpoint", `${jLe}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const i = `${jLe}:${e}:${t}`;
          let r = this._queuedUpdates.get(i);
          if (!r) {
            const s = [],
              o = this._updateSequencer.queue(i, async () => {
                let a;
                try {
                  a = await this.retrieveCheckpoint(e, t);
                } finally {
                  this._queuedUpdates.delete(i);
                }
                if (a) {
                  for (const c of s) c(a);
                  await this._storageService.cursorDiskKVSet(i, JSON.stringify(a)).catch(c => {
                    this._composerLogService.error("[composer] Failed to persist checkpoint", t, c);
                  });
                } else this._composerLogService.error("[composer] No checkpoint found for id", t);
              });
            r = {
              updaters: s,
              done: o
            }, this._queuedUpdates.set(i, r);
          }
          r.updaters.push(n), await r.done;
        }
        async retrieveCheckpoint(e, t) {
          if (!t || !e) throw new Error("[composer] checkpointId or composerId is undefined" + JSON.stringify({
            checkpointId: t,
            composerId: e
          }));
          GFn(this._composerLogService, "[composer] retrieving checkpoint", `${jLe}:${e.slice(0, 4)}:${t.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${jLe}:${e}:${t}`);
          if (!n) return;
          let i = aKi(JSON.parse(n));
          return i && (i = aKi(i)), GFn(this._composerLogService, "[composer] retrieved checkpoint", {
            checkpoint: i
          }), i;
        }
        async copyComposerCheckpoints(e) {
          const {
            srcComposerId: t,
            destComposerId: n
          } = e;
          if (!t || !n) throw new Error("[composer] srcComposerId or destComposerId is undefined");
          if (t === n) return;
          const i = `${jLe}:${t}:`,
            r = await this._storageService.cursorDiskKVGetPrefix(i);
          await Promise.all(r.map(([s, o]) => this._storageService.cursorDiskKVSet(`${jLe}:${n}:${s.slice(i.length)}`, o)));
        }
        async clearComposerCheckpoints(e) {
          if (!e) throw new Error("[composer] composerId is undefined");
          return GFn(this._composerLogService, "[composer] clearing all checkpoints for composer", e), this._storageService.cursorDiskKVClearPrefix(`${jLe}:${e}:`).catch(t => {
            this._composerLogService.error(`[composer] Error clearing checkpoints for composer ${e}:`, t);
          });
        }
      }, re([Zs("ComposerCheckpointStorageService.storeCheckpoint")], o7e.prototype, "storeCheckpoint", null), re([Zs("ComposerCheckpointStorageService.updateCheckpoint")], o7e.prototype, "updateCheckpoint", null), re([Zs("ComposerCheckpointStorageService.retrieveCheckpoint")], o7e.prototype, "retrieveCheckpoint", null), re([Zs("ComposerCheckpointStorageService.copyComposerCheckpoints")], o7e.prototype, "copyComposerCheckpoints", null), re([Zs("ComposerCheckpointStorageService.clearComposerCheckpoints")], o7e.prototype, "clearComposerCheckpoints", null), o7e = re([C(0, _n), C(1, gb)], o7e), un(WCt, o7e, 1);
    }
  });
function XJd(e) {
  return GCt.includes(e);
}
function oXv(e) {
  const t = e?.trim();
  if (t) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: t
    }).format(new Date(0)), t;
  } catch {
    return;
  }
}
function GKi(e) {
  if (e === !0) return "true";
  if (e === !1) return "false";
  if (e === void 0) return "implicit-false";
  {
    let t = e;
    return t = t, "true";
  }
}
function aXv(e) {
  let t = 165;
  for (let n = 0; n < e.length; n++) e[n] = (e[n] ^ t) + n % 256, t = e[n];
  return e;
}
function cXv({
  req: e,
  machineId: t,
  macMachineId: n,
  base64Fn: i,
  cursorVersion: r,
  cursorCommit: s,
  privacyMode: o,
  eligibleForSnippetLearning: a,
  backupRequestId: c,
  clientKey: l,
  sessionId: u,
  configVersion: h,
  isAnysphereUser: p,
  clientType: g,
  clientLayout: f,
  clientOs: v,
  clientArch: b,
  clientOsVersion: y,
  clientDeviceMemory: w,
  localCliMode: E
}) {
  try {
    const x = Math.floor(Date.now() / 1e6),
      A = new Uint8Array([x >> 40 & 255, x >> 32 & 255, x >> 24 & 255, x >> 16 & 255, x >> 8 & 255, x & 255]),
      M = aXv(A),
      D = i(M);
    e.header.set("x-cursor-checksum", n === void 0 ? `${D}${t}` : `${D}${t}/${n}`);
  } catch {}
  e.header.set(qKi, r), s !== void 0 && s.length > 0 && e.header.set(neh, s), e.header.set("x-cursor-client-type", g ?? "ide"), f !== void 0 && e.header.set("x-cursor-client-layout", f), v !== void 0 && e.header.set("x-cursor-client-os", v), b !== void 0 && e.header.set("x-cursor-client-arch", b), y !== void 0 && e.header.set("x-cursor-client-os-version", y), w !== void 0 && /^\d{1,16}$/.test(w) && e.header.set("x-cursor-client-device-memory", w), e.header.set("x-cursor-client-device-type", "desktop"), E && e.header.set("local-client-mode", "true"), p && e.header.set("x-cursor-canary", "true"), h !== void 0 && h !== "" && e.header.set("x-cursor-config-version", h), u !== void 0 && e.header.set(teh, u), e.header.set(VKi, a && o === !1 ? "true" : "false"), e.header.set(jKi, GKi(o)), l !== void 0 && e.header.set(eeh, l);
  try {
    const x = oXv(Intl.DateTimeFormat().resolvedOptions().timeZone);
    x !== void 0 && e.header.set("x-cursor-timezone", x);
  } catch {}
  try {
    c && (e.header.has("x-request-id") || e.header.set("x-request-id", c), e.header.has("x-amzn-trace-id") || e.header.set("x-amzn-trace-id", `Root=${c}`));
  } catch {}
}
function lXv(e) {
  return typeof e == "string" && ieh.has(e);
}
function ZJd(e) {
  return lXv(e) ? e : "free";
}
function VLe(e) {
  return reh.has(e);
}
function wcC(e) {}
function Ygo(e) {
  switch (e) {
    case "ultra":
    case "pro":
    case "pro_plus":
    case "enterprise":
    case "free_trial":
    case "pro_student":
    case "express":
    case "premium":
    case "plus":
    case "super":
    case "unified_ultra":
      return !0;
    case "free":
      return !1;
    default:
      return !1;
  }
}
function Xgo(e) {
  return e.hasTieredSelfServeTeamSpillover === !0 ? !0 : e.hasAutoSpillover === !0 && e.membershipType !== "enterprise";
}
function uXv(e, t, n) {
  return e === void 0 || e.isOn === !1 ? !1 : !(t === !1 || n === !1 && !e.shouldLetUserEnableCppEvenIfNotPro);
}
function dXv(e, t, n) {
  if (t !== void 0) {
    const i = [".env", ".env.local", ".env.development", ".env.production", ".env.test", ".env.testing", ".env.development.local", ".env.production.local", ".env.test.local", ".env.testing.local"];
    if (t.languageId === "plaintext" && i.some(r => t.fsPath.endsWith(r)) || QJd(t.languageId, n)) return !1;
  }
  return e === !0;
}
function QJd(e, t) {
  return !!(Array.isArray(t) && t.includes(e));
}
var GCt,
  JJd,
  Ite,
  hXv,
  Zgo,
  eeh,
  jKi,
  VKi,
  teh,
  qKi,
  neh,
  jCt,
  zKi,
  Qgo,
  kbe,
  Jgo,
  oVt,
  efo,
  KKi,
  aVt,
  cVt,
  HI,
  TC,
  Ji,
  ieh,
  reh,
  a7e,
  lVt,
  tfo,
  seh,
  oeh,
  jFn,
  tnt,
  pXv,
  qp = W({
    "reactiveStorageTypes.js"() {
      "use strict";

      I(), GCt = ["cmd-k", "background-composer", "composer", "composer-ensemble", "plan-execution", "spec", "deep-search", "quick-agent"], JJd = ["explore"], Ite = (e => (e.TO_MAIN_FROM_BRANCH = "to_main_from_branch", e.TO_HEAD = "to_head", e))(Ite || {}), hXv = {
        symbol: Symbol.for("cursor.agentStreamMetadata"),
        defaultValue: void 0
      }, Zgo = (e => (e.id = "local", e))(Zgo || {}), eeh = "x-client-key", jKi = "x-ghost-mode", VKi = "x-new-onboarding-completed", teh = "x-session-id", qKi = "x-cursor-client-version", neh = "x-cursor-client-commit", jCt = "x-cursor-client-type", zKi = "x-cursor-team-id", Qgo = (e => (e.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", e))(Qgo || {}), kbe = (e => (e.Ack = "editHistoryDiffFormatter.ack", e.GetModelValueInRanges = "editHistoryDiffFormatter.getModelValueInRanges", e.GetModelValue = "editHistoryDiffFormatter.getModelValue", e.FormatDiffHistory = "editHistoryDiffFormatter.formatDiffHistory", e.InitModel = "editHistoryDiffFormatter.initModel", e.CompileGlobalDiffTrajectories = "editHistoryDiffFormatter.compileGlobalDiffTrajectories", e.IsRevertingToRecentModel = "editHistoryDiffFormatter.isRevertingToRecentModel", e.IsSuggestingRecentlyRejectedEdit = "editHistoryDiffFormatter.isSuggestingRecentlyRejectedEdit", e.RecordRejectedEdit = "editHistoryDiffFormatter.recordRejectedEdit", e.ProcessModelChangeLoop = "editHistoryDiffFormatter.processModelChangeLoop", e.SetEnableCppWhitespaceDiffHistoryMode = "editHistoryDiffFormatter.setEnableCppWhitespaceDiffHistoryMode", e.SetEnableCppIncludeUnchangedLines = "editHistoryDiffFormatter.setEnableCppIncludeUnchangedLines", e))(kbe || {}), Jgo = (e => (e.GetExtHostInfo = "extHostInfo.getExtHostInfo", e))(Jgo || {}), oVt = (e => (e.GetFileSyncUpdates = "fileSync.getFileSyncUpdates", e.ShouldRelyOnFileSyncForFile = "fileSync.shouldRelyOnFileSyncForFile", e.GetFileSyncEncryptionHeader = "fileSync.getFileSyncEncryptionHeader", e.ResetSequentialSuccessfulSync = "fileSync.resetSequentialSuccessfulSync", e.TriggerFileSync = "fileSync.triggerFileSync", e))(oVt || {}), efo = (e => (e.UploadToSignedUrl = "attachedMedia.uploadToSignedUrl", e))(efo || {}), KKi = (e => (e.GetCurrentIndexAndRecentCommits = "git.getCurrentIndexAndRecentCommits", e))(KKi || {}), aVt = (e => (e.ComputeLocalContext = "bugbotLocal.computeLocalContext", e.ComputeChangedFiles = "bugbotLocal.computeChangedFiles", e))(aVt || {}), cVt = (e => (e.DNSLookup = "connectDebug.dnsLookup", e.InspectTLSInfo = "connectDebug.inspectTLSInfo", e.Http2Ping = "connectDebug.http2Ping", e))(cVt || {}), HI = (e => (e.CallTool = "mcp.callTool", e.CreateClient = "mcp.createClient", e.DeleteClient = "mcp.deleteClient", e.ReloadClient = "mcp.reloadClient", e.ListOfferings = "mcp.listOfferings", e.ListToolsRaw = "mcp.listToolsRaw", e.LogoutServer = "mcp.logoutServer", e.CancelOAuthAuthorization = "mcp.cancelOAuthAuthorization", e.ClearAllTokens = "mcp.clearAllTokens", e.GetInstructions = "mcp.getInstructions", e.GetPrompt = "mcp.getPrompt", e.ReadResource = "mcp.readResource", e))(HI || {}), TC = (e => (e.Unknown = "unknown", e.LineChange = "line_change", e.Typing = "typing", e.OptionHold = "option_hold", e.LinterErrors = "lint_errors", e.ParameterHints = "parameter_hints", e.CursorPrediction = "cursor_prediction", e.ManualTrigger = "manual_trigger", e.EditorChange = "editor_change", e.LspSuggestions = "lsp_suggestions", e))(TC || {}), Ji = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(Ji || {}), ieh = new Set(Object.values(Ji)), reh = new Set(["premium", "plus", "super", "unified_ultra"]), a7e = "cursor.cpp.disabledLanguages", lVt = "cursor.general.disableHttp2", tfo = "cursor.general.disableHttp1SSE", seh = "cursor.general.gitGraphIndexing", oeh = "cursor.action.startTrackingRequest", jFn = "not a real key", tnt = ".cursor/worktrees", pXv = `${tnt}/**`;
    }
  });
function ITe(e) {
  const t = [];
  return t.push(...e.slice(0, VFn).map(n => typeof n == "string" ? n : _o(n))), e.length > VFn && (e.length - VFn === 1 ? t.push(k(1853, null)) : t.push(k(1854, null, e.length - VFn))), t.push(""), t.join(`
`);
}