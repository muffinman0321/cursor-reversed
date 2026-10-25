function nIk(t, e, n, i, r, s, o, a = !1, l, c, u, d = !1, h) {
  const p = _w(n.getWorkspace()),
    f = t.get(s, 1);
  let b = {
    allComposers: [],
    selectedComposerIds: [],
    lastFocusedComposerIds: [],
    hasMigratedComposerData: !1,
    hasMigratedMultipleComposers: !0
  };
  const y = [];
  if (f) try {
    let P = JSON.parse(f);
    if (P) {
      Array.isArray(P.allComposers) || (P = {
        ...P,
        allComposers: []
      });
      const [M, N] = VEk(P, {
        workspaceContextService: n,
        storageService: t,
        reactiveStorageService: e,
        composerDataHandleManager: r,
        modelConfigService: i,
        isGlass: o,
        logService: l
      });
      y.push(N), b = M;
    } else throw new Error("[composer] No stored composers data found");
  } catch (P) {
    l?.error("[composer] Error parsing stored composers data:", P);
  }
  b.allComposers = exn(b.allComposers), b.selectedComposerIds.length === 0 && b.allComposers[0] && (b.selectedComposerIds = [b.allComposers[0].composerId]), b.lastFocusedComposerIds.length === 0 && b.selectedComposerIds[0] && (b.lastFocusedComposerIds = [b.selectedComposerIds[0]]), a || tIk(b);
  const [S, k] = m0e(b),
    w = (...P) => (c && c(), k(...P)),
    T = () => {
      const P = xi(),
        M = wF({
          modelName: i.getModelConfig("composer").modelName,
          maxMode: i.getModelConfig("composer").maxMode
        }, P);
      o && (M.isEphemeral = !0), r.pushComposer(M), w("allComposers", [_Ce(M)]), w("selectedComposerIds", [P]), w("lastFocusedComposerIds", [P]);
      const N = r.persistLoadedComposer(M, void 0, void 0, {
        trigger: "composer_create"
      });
      return {
        composer: M,
        persisted: N
      };
    },
    I = () => (S.allComposers.length > 0 && mv(new Error("resetComposers called - wiping all composers"), {
      tags: {
        client_error_type: "resetComposers_called"
      },
      extra: {
        existingComposerCount: S.allComposers.length,
        existingSelectedCount: S.selectedComposerIds.length
      }
    }), T().composer),
    A = (async () => {
      const P = performance.now();
      try {
        const M = h ? await h() : !0;
        try {
          const z = await t.collectionQuery(m$, o ? {
              orderByDesc: "recency",
              limit: ZZa
            } : {
              where: {
                workspaceId: p.id
              },
              orderByDesc: "recency",
              limit: ZZa
            }),
            K = exn(pbe(z));
          if (K.length > 0 && (o ? k("allComposers", exn(K, S.allComposers)) : S.allComposers.length === 0 && k("allComposers", K)), u) {
            let G = 0;
            for (const Y of z) G += Y.length;
            u("composer.headers.first_window.rows", z.length), u("composer.headers.first_window.bytes", G), u("composer.headers.first_window.ms", Math.round(performance.now() - P));
          }
        } catch {}
        const N = o && d;
        let O = await t.collectionQuery(m$, N ? {
            orderByDesc: "recency",
            limit: Cns
          } : o ? void 0 : {
            where: {
              workspaceId: p.id
            }
          }),
          U = [];
        if (N && O.length >= Cns) {
          const z = new Set(pbe(O).map(G => G.composerId)),
            K = [...new Set([...S.selectedComposerIds, ...S.lastFocusedComposerIds])].filter(G => !z.has(G) && r.getHandleIfLoaded(G) === void 0);
          if (K.length > 0) try {
            const G = await Promise.all(K.map(Y => t.collectionQuery(m$, {
              where: {
                composerId: Y
              }
            })));
            O = [...O, ...G.flat()];
          } catch (G) {
            l?.error("[composer-header-table] selected header fetch failed", G);
          }
          try {
            U = await t.collectionQuery(m$, {
              where: {
                isArchived: 1
              },
              orderByDesc: "recency",
              limit: yXm
            });
          } catch {}
        }
        const j = O.length;
        let $ = 0;
        for (const z of O) $ += z.length;
        let H,
          W = exn(pbe(O), pbe(U));
        if (o || (W = SZa(W, p)), W.length > 0) {
          const z = new Set(W.map(X => X.composerId)),
            K = new Map();
          for (const X of S.allComposers) !z.has(X.composerId) && X.isEphemeral !== !0 && r.getHandleIfLoaded(X.composerId) !== void 0 && K.set(X.composerId, X);
          for (const X of new Set([...S.selectedComposerIds, ...S.lastFocusedComposerIds])) {
            if (z.has(X) || K.has(X)) continue;
            const ee = r.getHandleIfLoaded(X);
            ee && ee.data.isEphemeral !== !0 && K.set(X, _Ce(ee.data));
          }
          const G = [...K.values()],
            Y = G.length > 0 ? exn(W, G) : W;
          k("allComposers", Y);
          const Q = X => z.has(X) || K.has(X);
          k("selectedComposerIds", X => {
            const ee = X.filter(Q);
            return ee.length > 0 ? ee : [Y[0].composerId];
          }), k("lastFocusedComposerIds", X => {
            const ee = X.filter(Q);
            return ee.length > 0 ? ee : [Y[0].composerId];
          }), H ??= performance.now();
        } else S.allComposers.length === 0 && M && (await T().persisted);
        u && (u("composer.headers.full_load.rows", j), u("composer.headers.full_load.bytes", $), u("composer.headers.full_load.ms", Math.round((H ?? performance.now()) - P)));
      } catch (M) {
        l?.error("[composer-header-table] createComposerData hydrate failed", M);
      }
    })();
  return y.push(A), [S, w, I, Promise.allSettled(y).then(() => {})];
}
function iIk(t) {
  const e = VZa(t),
    n = {};
  for (const [i, r] of Object.entries(t.conversationMap)) {
    const s = {
      type: r.type,
      text: r.text,
      thinking: r.thinking,
      toolFormerData: r.toolFormerData,
      capabilityType: r.capabilityType
    };
    n[i] = {
      ...Q_(),
      ...Tzt(s)
    };
  }
  return {
    ...e,
    conversationMap: n
  };
}
function Tzt(t) {
  if (t instanceof mg) return "~" + e2(Ar.wrap(t.toBinary()));
  if (t instanceof Rm) {
    if (t instanceof Itt && t.result.case === "success") {
      const e = t.clone();
      return e.result.case === "success" && (e.result.value.imageData = ""), e.toJsonString();
    }
    return t.toJsonString();
  } else {
    if (Array.isArray(t)) return t.map(e => Tzt(e));
    if (t !== null && typeof t == "object") {
      if ("toolFormerData" in t && t.toolFormerData && t.toolFormerData.tool === St.TASK_V2 && t.toolFormerData.additionalData && "composerData" in t.toolFormerData.additionalData && t.toolFormerData.additionalData.composerData && typeof t.toolFormerData.additionalData.composerData == "object") {
        const {
            additionalData: n,
            ...i
          } = t.toolFormerData,
          {
            composerData: r,
            ...s
          } = n,
          {
            _capabilities: o,
            ...a
          } = r,
          l = iIk(a),
          c = {};
        for (const u in t) u in t && (u === "toolFormerData" ? c[u] = {
          ...Tzt(i),
          additionalData: {
            ...Tzt(s),
            composerData: l
          }
        } : c[u] = Tzt(t[u]));
        return c;
      }
      const e = {};
      for (const n in t) n in t && (e[n] = Tzt(t[n]));
      return e;
    }
  }
  return t;
}
function YZa(t) {
  return !t.images || t.images.length === 0 ? t : {
    ...t,
    images: t.images.map(({
      data: e,
      ...n
    }) => n)
  };
}
function _Xm(t) {
  return YZa({
    ...t,
    toolResults: t.toolResults?.map(e => YZa(e)),
    notepads: t.notepads?.map(e => YZa(e))
  });
}
function XZa(t, e) {
  if (!("toolFormerData" in t) || t.toolFormerData === void 0 || t.toolFormerData.tool === void 0) return _Xm({
    ...t
  });
  let n = VKm(t.toolFormerData, {
    logService: e
  });
  if (n.tool === St.TASK_V2 && "additionalData" in n && n.additionalData && "composerData" in n.additionalData && n.additionalData.composerData && "subagentComposerId" in n.additionalData && n.additionalData.subagentComposerId) {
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
  return _Xm({
    ...t,
    toolFormerData: n
  });
}
var bXm,
  QZa,
  ZZa,
  Cns,
  yXm,
  Tns,
  mTt = L({
    "composerDataCreation.js"() {
      "use strict";

      E(), TE(), D1(), hr(), Su(), qbt(), ju(), og(), Lu(), qu(), za(), Sn(), ta(), Zw(), wr(), FHe(), IM(), BT(), rns(), Vg(), dTi(), FB(), bzt(), ZYm(), Bg(), LC(), bXm = !1, QZa = new Set(), ZZa = 50, Cns = 200, yXm = 20, Tns = t => JSON.stringify(Tzt(t), (e, n) => typeof n == "bigint" ? (Jxe("BigInt encountered during JSON.stringify in stringifyMessage", {
        level: "warning",
        tags: {
          client_error_type: "bigint_serialization"
        },
        extra: {
          key: e,
          value: n.toString()
        }
      }), Number(n)) : n);
    }
  });
function rIk(t) {
  return t.length === 2 && (t[0] === "text" || t[0] === "richText");
}
function sIk(t) {
  if (t === void 0) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  const n = TXm.safeParse(e);
  return n.success ? n.data : void 0;
}
function SXm(t) {
  const {
    activeCustomMode: e,
    committedCustomMode: n,
    pendingExitedCustomMode: i
  } = t;
  if (!(e == null && n == null && i == null)) return {
    ...(e != null ? {
      activeCustomMode: Zh(e)
    } : {}),
    ...(n != null ? {
      committedCustomMode: Zh(n)
    } : {}),
    ...(i != null ? {
      pendingExitedCustomMode: Zh(i)
    } : {})
  };
}
function kXm(t) {
  return t === void 0 ? void 0 : {
    text: t.text,
    richText: t.richText,
    ...SXm(t)
  };
}
function oIk(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.text === e.text && t.richText === e.richText && Jh(t.activeCustomMode, e.activeCustomMode) && Jh(t.committedCustomMode, e.committedCustomMode) && Jh(t.pendingExitedCustomMode, e.pendingExitedCustomMode);
}
var wXm,
  Ens,
  CXm,
  TXm,
  JZa,
  EXm = L({
    "composerDraftRecord.js"() {
      "use strict";

      E(), Ng(), sp(), wXm = "composerDraft:", Ens = Ge.object({
        id: Ge.string(),
        label: Ge.string(),
        skillFilename: Ge.string().optional()
      }), CXm = Ge.object({
        lifecycle: Ge.enum(["entered", "active"]),
        mode: Ens.extend({
          fullPath: Ge.string(),
          skillFilename: Ge.string(),
          badgeAppearance: Ge.object({
            icon: Ge.string(),
            colorId: Ge.string()
          })
        })
      }), TXm = Ge.object({
        text: Ge.string(),
        richText: Ge.string().optional(),
        activeCustomMode: Ge.custom(t => CXm.safeParse(t).success).optional().catch(void 0),
        committedCustomMode: Ge.custom(t => Ens.safeParse(t).success).optional().catch(void 0),
        pendingExitedCustomMode: Ge.custom(t => Ens.safeParse(t).success).optional().catch(void 0)
      }), JZa = class {
        constructor(t, e, n = {}) {
          this.storageService = t, this.keyPrefix = e, this._written = new Map(), this._epoch = 0, this._queue = Promise.resolve(), this._keepCustomModeState = n.keepCustomModeState === !0;
        }
        _enqueue(t) {
          const e = this._queue.then(t, t);
          return this._queue = e.then(() => {}, () => {}), e;
        }
        async read(t) {
          await this._queue;
          const e = this._epoch,
            n = await this.storageService.cursorDiskKVGet(this.keyPrefix + t);
          if (e !== this._epoch) return;
          if (this._written.has(t)) return kXm(this._written.get(t));
          const i = sIk(n);
          return (n === void 0 || i !== void 0) && this._written.set(t, i), kXm(i);
        }
        write(t, e) {
          const n = this._epoch,
            i = this._keepCustomModeState ? SXm(e) : void 0,
            r = e.text === "" && i === void 0 ? void 0 : {
              text: e.text,
              richText: e.richText,
              ...i
            };
          return this._enqueue(async () => {
            n !== this._epoch || this._written.has(t) && oIk(this._written.get(t), r) || (await this.storageService.cursorDiskKVSet(this.keyPrefix + t, r === void 0 ? void 0 : JSON.stringify(r)), this._written.set(t, r));
          });
        }
        forget(t) {
          this._written.delete(t);
        }
        delete(t) {
          return this._enqueue(async () => {
            this._written.delete(t), await this.storageService.cursorDiskKVSet(this.keyPrefix + t, void 0);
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
function IXm(t, e) {
  return t === "fullConversationHeadersOnly" || rVm(e).includes(t);
}
function xXm(t, e) {
  const [n, i] = t;
  return n === "fullConversationHeadersOnly" ? typeof i == "number" ? {
    index: i
  } : sVm(i) ? {
    index: i.headerIndex
  } : "all" : typeof n == "function" ? "all" : typeof n == "string" ? IXm(n, e) ? "all" : "none" : typeof n == "object" && n !== null && Object.keys(n).some(r => IXm(r, e)) ? "all" : "none";
}
function AXm(t, e, n) {
  return e.kind === "inline" ? e.leftoverKeys : Array.from({
    length: Math.max(0, e.chunkCount - n)
  }, (i, r) => qQa(t, n + r));
}
function aIk(t) {
  const {
      composerId: e,
      headers: n,
      keep: i,
      dirty: r,
      durable: s
    } = t,
    o = YQa;
  if (t.layout === "inline") return {
    rootField: void 0,
    writes: [],
    deletes: AXm(e, s, 0).map(f => [f, void 0]),
    expectedGeneration: void 0,
    nextDurable: {
      kind: "inline",
      leftoverKeys: []
    },
    chunkBytesWritten: 0
  };
  const a = {
      ...Qwk({
        headers: n,
        chunkSize: o,
        keep: i
      }),
      generation: t.generation
    },
    l = new Set();
  let c;
  if (r === "all" || s.kind !== "chunked" || !s.aligned || s.generation === void 0) for (let f = 0; f < a.chunkCount; f++) l.add(f);else {
    c = s.generation;
    for (let f = s.chunkCount; f < a.chunkCount; f++) l.add(f);
    for (const f of r) f < n.length && l.add(Math.floor(f / o));
  }
  const u = Array.from({
      length: a.chunkCount
    }, (f, g) => s.kind === "chunked" ? s.bytesByChunk[g] : void 0),
    d = [];
  let h = 0;
  for (const f of [...l].sort((g, _) => g - _)) {
    const g = Xwk({
      headers: n,
      chunkIndex: f,
      chunkSize: o,
      keep: i
    });
    d.push([qQa(e, f), g]), u[f] = g.length, h += g.length;
  }
  const p = new Set(d.map(([f]) => f));
  return {
    rootField: a,
    writes: d,
    deletes: AXm(e, s, a.chunkCount).filter(f => !p.has(f)).map(f => [f, void 0]),
    expectedGeneration: c,
    nextDurable: {
      kind: "chunked",
      chunkCount: a.chunkCount,
      bytesByChunk: u,
      aligned: !0,
      generation: t.generation
    },
    chunkBytesWritten: h
  };
}
var RXm,
  lIk = L({
    "composerHeaderLogState.js"() {
      "use strict";

      E(), QQa(), Vg(), RXm = class {
        constructor() {
          this._dirty = new Set();
        }
        record(t) {
          if (!(t === "none" || this._dirty === "all")) {
            if (t === "all") {
              this._dirty = "all";
              return;
            }
            this._dirty.add(t.index);
          }
        }
        freeze() {
          const t = this._uncommitted,
            e = this._dirty;
          return this._dirty = new Set(), t === void 0 ? this._uncommitted = e : t === "all" || e === "all" ? this._uncommitted = "all" : this._uncommitted = new Set([...t, ...e]), this._uncommitted;
        }
        commit(t) {
          this._uncommitted === t && (this._uncommitted = void 0);
        }
      };
    }
  });
function STi(t, e, ...n) {
  PXm && t.debug(e, ...n);
}
var PXm,
  Ezt,
  Bqe,
  rat,
  axn = L({
    "composerCheckpointStorageService.js"() {
      "use strict";

      E(), kt(), Xn(), Ve(), Un(), Vg(), er(), ta(), g_(), cI(), PXm = !1, Ezt = Qn("composerCheckpointStorageService"), Bqe = "checkpointId", rat = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._composerLogService = e, this._updateSequencer = new HOe(), this._queuedUpdates = new Map();
        }
        async storeCheckpoint(t, e) {
          if (!t) throw new Error("[composer] composerId is undefined");
          const n = xi();
          return STi(this._composerLogService, "[composer] storing checkpoint", `${Bqe}:${t.slice(0, 4)}:${n.slice(0, 4)}`), this._storageService.cursorDiskKVSet(`${Bqe}:${t}:${n}`, JSON.stringify(e)), n;
        }
        async updateCheckpoint(t, e, n) {
          if (!e || !t) throw new Error("[composer] checkpointId or composerId is undefined" + JSON.stringify({
            checkpointId: e,
            composerId: t
          }));
          STi(this._composerLogService, "[composer] updating checkpoint", `${Bqe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const i = `${Bqe}:${t}:${e}`;
          let r = this._queuedUpdates.get(i);
          if (!r) {
            const s = [],
              o = this._updateSequencer.queue(i, async () => {
                let a;
                try {
                  a = await this.retrieveCheckpoint(t, e);
                } finally {
                  this._queuedUpdates.delete(i);
                }
                if (a) {
                  for (const l of s) l(a);
                  await this._storageService.cursorDiskKVSet(i, JSON.stringify(a)).catch(l => {
                    this._composerLogService.error("[composer] Failed to persist checkpoint", e, l);
                  });
                } else this._composerLogService.error("[composer] No checkpoint found for id", e);
              });
            r = {
              updaters: s,
              done: o
            }, this._queuedUpdates.set(i, r);
          }
          r.updaters.push(n), await r.done;
        }
        async retrieveCheckpoint(t, e) {
          if (!e || !t) throw new Error("[composer] checkpointId or composerId is undefined" + JSON.stringify({
            checkpointId: e,
            composerId: t
          }));
          STi(this._composerLogService, "[composer] retrieving checkpoint", `${Bqe}:${t.slice(0, 4)}:${e.slice(0, 4)}`);
          const n = await this._storageService.cursorDiskKVGet(`${Bqe}:${t}:${e}`);
          if (!n) return;
          let i = Wts(JSON.parse(n));
          return i && (i = Wts(i)), STi(this._composerLogService, "[composer] retrieved checkpoint", {
            checkpoint: i
          }), i;
        }
        async copyComposerCheckpoints(t) {
          const {
            srcComposerId: e,
            destComposerId: n
          } = t;
          if (!e || !n) throw new Error("[composer] srcComposerId or destComposerId is undefined");
          if (e === n) return;
          const i = `${Bqe}:${e}:`,
            r = await this._storageService.cursorDiskKVGetPrefix(i);
          await Promise.all(r.map(([s, o]) => this._storageService.cursorDiskKVSet(`${Bqe}:${n}:${s.slice(i.length)}`, o)));
        }
        async clearComposerCheckpoints(t) {
          if (!t) throw new Error("[composer] composerId is undefined");
          return STi(this._composerLogService, "[composer] clearing all checkpoints for composer", t), this._storageService.cursorDiskKVClearPrefix(`${Bqe}:${t}:`).catch(e => {
            this._composerLogService.error(`[composer] Error clearing checkpoints for composer ${t}:`, e);
          });
        }
      }, Ae([la("ComposerCheckpointStorageService.storeCheckpoint")], rat.prototype, "storeCheckpoint", null), Ae([la("ComposerCheckpointStorageService.updateCheckpoint")], rat.prototype, "updateCheckpoint", null), Ae([la("ComposerCheckpointStorageService.retrieveCheckpoint")], rat.prototype, "retrieveCheckpoint", null), Ae([la("ComposerCheckpointStorageService.copyComposerCheckpoints")], rat.prototype, "copyComposerCheckpoints", null), Ae([la("ComposerCheckpointStorageService.clearComposerCheckpoints")], rat.prototype, "clearComposerCheckpoints", null), rat = Ae([F(0, yi), F(1, ES)], rat), Cn(Ezt, rat, 1);
    }
  });
function MXm(t) {
  return Izt.includes(t);
}
function cIk(t) {
  const e = t?.trim();
  if (e) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: e
    }).format(new Date(0)), e;
  } catch {
    return;
  }
}
function Ins(t) {
  if (t === !0) return "true";
  if (t === !1) return "false";
  if (t === void 0) return "implicit-false";
  {
    let e = t;
    return e = e, "true";
  }
}
function uIk(t) {
  let e = 165;
  for (let n = 0; n < t.length; n++) t[n] = (t[n] ^ e) + n % 256, e = t[n];
  return t;
}
function dIk({
  req: t,
  machineId: e,
  macMachineId: n,
  base64Fn: i,
  cursorVersion: r,
  cursorCommit: s,
  privacyMode: o,
  eligibleForSnippetLearning: a,
  backupRequestId: l,
  clientKey: c,
  sessionId: u,
  configVersion: d,
  isAnysphereUser: h,
  clientType: p,
  clientLayout: f,
  clientOs: g,
  clientArch: _,
  clientOsVersion: b,
  clientDeviceMemory: y,
  localCliMode: S
}) {
  try {
    const k = Math.floor(Date.now() / 1e6),
      w = new Uint8Array([k >> 40 & 255, k >> 32 & 255, k >> 24 & 255, k >> 16 & 255, k >> 8 & 255, k & 255]),
      T = uIk(w),
      I = i(T);
    t.header.set("x-cursor-checksum", n === void 0 ? `${I}${e}` : `${I}${e}/${n}`);
  } catch {}
  t.header.set(Pns, r), s !== void 0 && s.length > 0 && t.header.set(BXm, s), t.header.set("x-cursor-client-type", p ?? "ide"), f !== void 0 && t.header.set("x-cursor-client-layout", f), g !== void 0 && t.header.set("x-cursor-client-os", g), _ !== void 0 && t.header.set("x-cursor-client-arch", _), b !== void 0 && t.header.set("x-cursor-client-os-version", b), y !== void 0 && /^\d{1,16}$/.test(y) && t.header.set("x-cursor-client-device-memory", y), t.header.set("x-cursor-client-device-type", "desktop"), S && t.header.set("local-client-mode", "true"), h && t.header.set("x-cursor-canary", "true"), d !== void 0 && d !== "" && t.header.set("x-cursor-config-version", d), u !== void 0 && t.header.set(FXm, u), t.header.set(Rns, a && o === !1 ? "true" : "false"), t.header.set(Ans, Ins(o)), c !== void 0 && t.header.set(OXm, c);
  try {
    const k = cIk(Intl.DateTimeFormat().resolvedOptions().timeZone);
    k !== void 0 && t.header.set("x-cursor-timezone", k);
  } catch {}
  try {
    l && (t.header.has("x-request-id") || t.header.set("x-request-id", l), t.header.has("x-amzn-trace-id") || t.header.set("x-amzn-trace-id", `Root=${l}`));
  } catch {}
}
function hIk(t) {
  return typeof t == "string" && UXm.has(t);
}
function DXm(t) {
  return hIk(t) ? t : "free";
}
function GFe(t) {
  return jXm.has(t);
}
function PKA(t) {}
function xns(t) {
  switch (t) {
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
function pIk(t) {
  switch (t) {
    case "pro":
    case "pro_student":
    case "pro_plus":
    case "ultra":
    case "enterprise":
    case "express":
    case "premium":
    case "super":
    case "unified_ultra":
      return !0;
    case "free":
    case "free_trial":
    case "plus":
      return !1;
    default:
      return !1;
  }
}
function mIk(t) {
  switch (t) {
    case "pro":
    case "pro_student":
    case "pro_plus":
    case "ultra":
    case "express":
    case "premium":
    case "super":
    case "unified_ultra":
      return !0;
    case "free":
    case "free_trial":
    case "enterprise":
    case "plus":
      return !1;
    default:
      return !1;
  }
}
function kTi(t) {
  return t.hasTieredSelfServeTeamSpillover === !0 ? !0 : t.hasAutoSpillover === !0 && t.membershipType !== "enterprise";
}
function fIk(t, e, n) {
  return t === void 0 || t.isOn === !1 ? !1 : !(e === !1 || n === !1 && !t.shouldLetUserEnableCppEvenIfNotPro);
}
function gIk(t, e, n) {
  if (e !== void 0) {
    const i = [".env", ".env.local", ".env.development", ".env.production", ".env.test", ".env.testing", ".env.development.local", ".env.production.local", ".env.test.local", ".env.testing.local"];
    if (e.languageId === "plaintext" && i.some(r => e.fsPath.endsWith(r)) || NXm(e.languageId, n)) return !1;
  }
  return t === !0;
}
function NXm(t, e) {
  return !!(Array.isArray(e) && e.includes(t));
}
var Izt,
  LXm,
  kpe,
  vIk,
  eJa,
  OXm,
  Ans,
  Rns,
  FXm,
  Pns,
  BXm,
  xzt,
  Mns,
  tJa,
  pPe,
  nJa,
  lxn,
  iJa,
  Dns,
  cxn,
  uxn,
  CP,
  YI,
  Ur,
  UXm,
  jXm,
  sat,
  dxn,
  rJa,
  $Xm,
  HXm,
  wTi,
  fTt,
  _Ik,
  Hm = L({
    "reactiveStorageTypes.js"() {
      "use strict";

      E(), Izt = ["cmd-k", "background-composer", "composer", "composer-ensemble", "plan-execution", "spec", "deep-search", "quick-agent"], LXm = ["explore"], kpe = (t => (t.TO_MAIN_FROM_BRANCH = "to_main_from_branch", t.TO_HEAD = "to_head", t))(kpe || {}), vIk = {
        symbol: Symbol.for("cursor.agentStreamMetadata"),
        defaultValue: void 0
      }, eJa = (t => (t.id = "local", t))(eJa || {}), OXm = "x-client-key", Ans = "x-ghost-mode", Rns = "x-new-onboarding-completed", FXm = "x-session-id", Pns = "x-cursor-client-version", BXm = "x-cursor-client-commit", xzt = "x-cursor-client-type", Mns = "x-cursor-team-id", tJa = (t => (t.GetCachedServerConfig = "aiServerConfigService.getCachedServerConfig", t))(tJa || {}), pPe = (t => (t.Ack = "editHistoryDiffFormatter.ack", t.GetModelValueInRanges = "editHistoryDiffFormatter.getModelValueInRanges", t.GetModelValue = "editHistoryDiffFormatter.getModelValue", t.FormatDiffHistory = "editHistoryDiffFormatter.formatDiffHistory", t.InitModel = "editHistoryDiffFormatter.initModel", t.CompileGlobalDiffTrajectories = "editHistoryDiffFormatter.compileGlobalDiffTrajectories", t.IsRevertingToRecentModel = "editHistoryDiffFormatter.isRevertingToRecentModel", t.IsSuggestingRecentlyRejectedEdit = "editHistoryDiffFormatter.isSuggestingRecentlyRejectedEdit", t.RecordRejectedEdit = "editHistoryDiffFormatter.recordRejectedEdit", t.ProcessModelChangeLoop = "editHistoryDiffFormatter.processModelChangeLoop", t.SetEnableCppWhitespaceDiffHistoryMode = "editHistoryDiffFormatter.setEnableCppWhitespaceDiffHistoryMode", t.SetEnableCppIncludeUnchangedLines = "editHistoryDiffFormatter.setEnableCppIncludeUnchangedLines", t))(pPe || {}), nJa = (t => (t.GetExtHostInfo = "extHostInfo.getExtHostInfo", t))(nJa || {}), lxn = (t => (t.GetFileSyncUpdates = "fileSync.getFileSyncUpdates", t.ShouldRelyOnFileSyncForFile = "fileSync.shouldRelyOnFileSyncForFile", t.GetFileSyncEncryptionHeader = "fileSync.getFileSyncEncryptionHeader", t.ResetSequentialSuccessfulSync = "fileSync.resetSequentialSuccessfulSync", t.TriggerFileSync = "fileSync.triggerFileSync", t))(lxn || {}), iJa = (t => (t.UploadToSignedUrl = "attachedMedia.uploadToSignedUrl", t))(iJa || {}), Dns = (t => (t.GetCurrentIndexAndRecentCommits = "git.getCurrentIndexAndRecentCommits", t))(Dns || {}), cxn = (t => (t.ComputeLocalContext = "bugbotLocal.computeLocalContext", t.ComputeChangedFiles = "bugbotLocal.computeChangedFiles", t))(cxn || {}), uxn = (t => (t.DNSLookup = "connectDebug.dnsLookup", t.InspectTLSInfo = "connectDebug.inspectTLSInfo", t.Http2Ping = "connectDebug.http2Ping", t))(uxn || {}), CP = (t => (t.CallTool = "mcp.callTool", t.CreateClient = "mcp.createClient", t.DeleteClient = "mcp.deleteClient", t.ReloadClient = "mcp.reloadClient", t.ListOfferings = "mcp.listOfferings", t.ListToolsRaw = "mcp.listToolsRaw", t.LogoutServer = "mcp.logoutServer", t.CancelOAuthAuthorization = "mcp.cancelOAuthAuthorization", t.ClearAllTokens = "mcp.clearAllTokens", t.GetInstructions = "mcp.getInstructions", t.GetPrompt = "mcp.getPrompt", t.ReadResource = "mcp.readResource", t))(CP || {}), YI = (t => (t.Unknown = "unknown", t.LineChange = "line_change", t.Typing = "typing", t.OptionHold = "option_hold", t.LinterErrors = "lint_errors", t.ParameterHints = "parameter_hints", t.CursorPrediction = "cursor_prediction", t.ManualTrigger = "manual_trigger", t.EditorChange = "editor_change", t.LspSuggestions = "lsp_suggestions", t))(YI || {}), Ur = (t => (t.FREE = "free", t.PRO = "pro", t.PRO_PLUS = "pro_plus", t.ENTERPRISE = "enterprise", t.FREE_TRIAL = "free_trial", t.ULTRA = "ultra", t.PRO_STUDENT = "pro_student", t.EXPRESS = "express", t.PREMIUM = "premium", t.PLUS = "plus", t.SUPER = "super", t.UNIFIED_ULTRA = "unified_ultra", t))(Ur || {}), UXm = new Set(Object.values(Ur)), jXm = new Set(["premium", "plus", "super", "unified_ultra"]), sat = "cursor.cpp.disabledLanguages", dxn = "cursor.general.disableHttp2", rJa = "cursor.general.disableHttp1SSE", $Xm = "cursor.general.gitGraphIndexing", HXm = "cursor.action.startTrackingRequest", wTi = "not a real key", fTt = ".cursor/worktrees", _Ik = `${fTt}/**`;
    }
  });
function oat(t) {
  const e = [];
  return e.push(...t.slice(0, CTi).map(n => typeof n == "string" ? n : Ta(n))), t.length > CTi && (t.length - CTi === 1 ? e.push(D(1853, null)) : e.push(D(1854, null, t.length - CTi))), e.push(""), e.join(`
`);
}