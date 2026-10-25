var Rif,
  Ktl,
  Ytl,
  Pif,
  xTt,
  Mif = L({
    "rendererConversationRootWrite.js"() {
      "use strict";

      E(), dV(), ta(), Rif = "renderer.composer.conversation_root_write", Ktl = ztl, Ytl = 64, Pif = class {
        constructor(t) {
          this.writerInstanceId = t, this.stateByComposerId = new Map();
        }
        record(t, e, n) {
          const i = this.state(t),
            r = n.fields.slice(0, qtl);
          i.pending.push({
            sequence: i.nextSequence++,
            writer: {
              reason: e.reason,
              hostOwnedAtWrite: e.hostOwned,
              fields: r,
              fieldsOmitted: Math.max(0, n.fields.length - r.length)
            }
          }), i.pending.length > Ytl && i.pending.splice(0, i.pending.length - Ytl);
        }
        seedPersistedRoot(t, e) {
          const n = this.state(t);
          n.persistedRootBlobIdHex ??= e;
        }
        snapshot(t) {
          const e = this.state(t),
            n = e.nextSequence - 1,
            i = Math.max(0, n - e.acknowledgedThrough),
            r = e.pending.filter(s => s.sequence <= n).slice(-Gtl).map(s => s.writer);
          return {
            throughWriterSequence: n,
            previousRendererRootBlobIdHex: e.persistedRootBlobIdHex,
            writers: r,
            writersOmitted: Math.max(0, i - r.length)
          };
        }
        createDiagnostic(t, e, n) {
          const i = t.writers.length === 0 && t.previousRendererRootBlobIdHex !== void 0 && t.previousRendererRootBlobIdHex !== e ? [qDk()] : t.writers;
          return {
            version: 1,
            ...(t.previousRendererRootBlobIdHex === void 0 ? {} : {
              previousRendererRootBlobIdHex: t.previousRendererRootBlobIdHex
            }),
            predecessorVerified: !1,
            rendererRootBlobIdHex: e,
            throughWriterSequence: t.throughWriterSequence,
            writers: i,
            writersOmitted: t.writersOmitted,
            writerInstanceId: this.writerInstanceId,
            writtenAtMs: n
          };
        }
        acknowledgePersisted(t, e, n) {
          const i = this.state(t);
          i.acknowledgedThrough = Math.max(i.acknowledgedThrough, e.throughWriterSequence), i.pending = i.pending.filter(r => r.sequence > i.acknowledgedThrough), i.persistedRootBlobIdHex = n;
        }
        forget(t) {
          this.stateByComposerId.delete(t);
        }
        state(t) {
          let e = this.stateByComposerId.get(t);
          return e === void 0 && (e = {
            nextSequence: 1,
            acknowledgedThrough: 0,
            persistedRootBlobIdHex: void 0,
            pending: []
          }, this.stateByComposerId.set(t, e)), e;
        }
      }, xTt = new Pif(xi());
    }
  });
function Xtl(t, e) {
  return `${tnl}:${t}:${e}`;
}
function YDk(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t) && typeof t.toJSON != "function";
}
function Dif(t, e) {
  let n = "";
  const i = new Map();
  let r;
  for (const [s, o] of Object.entries(t)) {
    let a;
    if (s === e && YDk(o)) {
      const l = Dif(o);
      a = l.json, r = l.keyBytes;
    } else a = KZa(o);
    a !== void 0 && (n += `${n ? "," : "{"}${JSON.stringify(s)}:${a}`, i.set(s, a.length));
  }
  return {
    json: n ? `${n}}` : "{}",
    keyBytes: i,
    nestedKeyBytes: r
  };
}
function Nif(t, e) {
  let n;
  for (const [i, r] of t) !e?.has(i) && (n === void 0 || r > n.bytes) && (n = {
    key: i,
    bytes: r
  });
  return n;
}
function XDk(t) {
  if (!(typeof t != "string" || t.length === 0)) try {
    return t.startsWith("~") ? P3(t.slice(1)).buffer : oie(t);
  } catch {
    return;
  }
}
async function Lif(t) {
  const e = XDk(t);
  return e === void 0 ? void 0 : av(await Spe(e));
}
async function QDk(t, e, n) {
  await Promise.all(n.map(({
    uriStr: i,
    content: r
  }) => t.cursorDiskKVSet(Xtl(e, i), r)));
}
async function ZDk(t, e, n) {
  return t.cursorDiskKVGet(Xtl(e, n));
}
async function JDk(t, e) {
  await t.cursorDiskKVClearPrefix(`${tnl}:${e}:`);
}
function e3k(t, e, n) {
  const i = `${t}:${n}`;
  if (inl.has(i)) return;
  const r = Jc(e),
    s = new Set();
  for (const a of r) {
    if (s.has(a.bubbleId)) break;
    s.add(a.bubbleId);
  }
  if (s.size === r.length) return;
  inl.add(i);
  const o = new Error(`[composer] Invariant violation: duplicate bubbleIds in fullConversationHeadersOnly (composer=${t}, where=${n})`);
  mv(o, {
    tags: {
      client_error_type: "composer_invariant_violation",
      invariant: "duplicate_message_headers",
      where: n,
      force_upload: "forced"
    }
  });
}
function t3k(t, e, n, i, r) {
  let s;
  const o = t.createInstance(zis, r, a => s?.markDirty(a));
  return s = t.createInstance(lEi, o, e, n, i), s;
}
function n3k(t) {
  const e = t[0];
  if (typeof e == "function") return {
    kind: "updated",
    rootFields: void 0,
    affectedBubbleIds: void 0
  };
  if (typeof e == "string") {
    if (e !== "conversationMap") return {
      kind: "updated",
      rootFields: [e],
      affectedBubbleIds: []
    };
    const n = t[1];
    return {
      kind: "updated",
      rootFields: [e],
      affectedBubbleIds: typeof n == "string" ? [n] : Array.isArray(n) ? n.every(i => typeof i == "string") ? [...n] : void 0 : typeof n == "object" && n !== null ? Object.keys(n) : void 0
    };
  }
  if (Array.isArray(e)) {
    const n = e.every(r => typeof r == "string") ? [...e] : void 0;
    if (n?.includes("conversationMap") !== !0) return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: n === void 0 ? void 0 : []
    };
    const i = t[1];
    return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: typeof i == "string" ? [i] : Array.isArray(i) && i.every(r => typeof r == "string") ? [...i] : void 0
    };
  }
  if (typeof e == "object" && e !== null) {
    const n = Object.keys(e);
    if (!("conversationMap" in e)) return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: []
    };
    const i = e.conversationMap;
    return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: typeof i == "object" && i !== null && !Array.isArray(i) ? Object.keys(i) : void 0
    };
  }
  return {
    kind: "updated",
    rootFields: void 0,
    affectedBubbleIds: void 0
  };
}
function Oif(t) {
  return t.kind !== "updated" ? t : {
    kind: "updated",
    rootFields: t.rootFields === void 0 ? void 0 : new Set(t.rootFields),
    affectedBubbleIds: t.affectedBubbleIds === void 0 ? void 0 : new Set(t.affectedBubbleIds)
  };
}
function i3k(t, e) {
  if (t === void 0 || e.kind === "added" || e.kind === "deleted") return Oif(e);
  if (t.kind === "added" || t.kind === "deleted") return t.kind === "added" ? t : Oif(e);
  if (e.rootFields === void 0) t.rootFields = void 0;else for (const n of e.rootFields) t.rootFields?.add(n);
  if (e.affectedBubbleIds === void 0) t.affectedBubbleIds = void 0;else for (const n of e.affectedBubbleIds) t.affectedBubbleIds?.add(n);
  return t;
}
function r3k(t) {
  return t.kind !== "updated" ? t : {
    kind: "updated",
    rootFields: t.rootFields === void 0 ? void 0 : [...t.rootFields],
    affectedBubbleIds: t.affectedBubbleIds === void 0 ? void 0 : [...t.affectedBubbleIds]
  };
}
function Fif(t) {
  const [e, n] = m0e({
      ids: [],
      byId: {}
    }),
    i = Jc(e);
  function r(y) {
    return i.byId[y];
  }
  const s = new Map(),
    o = new Map(),
    a = new Map();
  let l = !1;
  function c() {
    l = !1;
    const y = [...a];
    a.clear();
    for (const [S, k] of y) {
      const w = o.get(S);
      if (w === void 0) continue;
      const T = r3k(k);
      for (const I of [...w]) if (w.has(I)) try {
        I.listener(T);
      } catch (A) {
        Sr(A);
      }
    }
  }
  function u(y, S) {
    o.has(y) && (a.set(y, i3k(a.get(y), S)), l || (l = !0, queueMicrotask(c)));
  }
  const [d, h] = Yt(0);
  function p(y) {
    const S = y[0];
    return typeof S == "function" || S === "subagentComposerIds" || typeof S == "object" && S !== null && "subagentComposerIds" in S;
  }
  const f = new Map();
  function g(y) {
    const S = i.byId[y];
    return S === void 0 ? 0 : Object.keys(S.conversationMap).length;
  }
  function _(y) {
    f.get(y)?.[1](g(y));
  }
  function b(y) {
    const S = y[0];
    return typeof S == "function" || S === "conversationMap" || typeof S == "object" && S !== null && "conversationMap" in S;
  }
  return {
    __LOADED_COMPOSERS__: !0,
    store: e,
    getDataVersion(y) {
      return s.get(y);
    },
    subscribe(y, S) {
      let k = o.get(y);
      k === void 0 && (k = new Set(), o.set(y, k));
      const w = {
        listener: S
      };
      return k.add(w), On(() => {
        k.delete(w), k.size === 0 && (o.delete(y), a.delete(y));
      });
    },
    getSubagentStructureVersion() {
      return d();
    },
    getUntrackedSnapshot: r,
    add(y) {
      if (r(y.composerId) !== void 0) {
        const S = new Error(`[composer] Invariant violation: duplicate composer added: ${y.composerId}`);
        t?.error(S.message), mv(S, {
          tags: {
            client_error_type: "composer_invariant_violation",
            force_upload: "forced"
          }
        });
        return;
      }
      Am(() => {
        n("ids", S => [...S, y.composerId]), n("byId", y.composerId, y), h(S => S + 1), _(y.composerId);
      }), s.set(y.composerId, 1), u(y.composerId, {
        kind: "added"
      });
    },
    update(y, ...S) {
      r(y) !== void 0 && (s.set(y, (s.get(y) ?? 0) + 1), Am(() => {
        n("byId", y, ...S), p(S) && h(k => k + 1), b(S) && _(y);
      }), o.has(y) && u(y, n3k(S)));
    },
    delete(y) {
      const S = r(y);
      return Am(() => {
        n("ids", k => k.filter(w => w !== y)), n("byId", y, void 0), h(k => k + 1), f.get(y)?.[1](0);
      }), s.delete(y), u(y, {
        kind: "deleted"
      }), S;
    },
    get ids() {
      return e.ids;
    },
    get byId() {
      return e.byId;
    },
    getById(y) {
      return ws(() => e.byId)[y];
    },
    getLoadedBubbleCount(y) {
      let S = f.get(y);
      return S === void 0 && (S = Yt(g(y)), f.set(y, S)), S[0]();
    }
  };
}
function aEi(t, e) {
  return s9t({
    parentSpanContext: t,
    name: e
  });
}
function s3k(t, e) {
  return e === void 0 ? t : `${t.slice(0, -1)},"queueItems":${JSON.stringify(e)}}`;
}
function MKA(t) {
  return t;
}
function Gzt(t) {
  return new Vif(m0e(t));
}