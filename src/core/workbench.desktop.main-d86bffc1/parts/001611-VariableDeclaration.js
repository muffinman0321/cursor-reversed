var Fuh,
  cyo,
  lyo,
  Buh,
  Snt,
  Uuh = W({
    "rendererConversationRootWrite.js"() {
      "use strict";

      I(), iH(), eo(), Fuh = "renderer.composer.conversation_root_write", cyo = oyo, lyo = 64, Buh = class {
        constructor(e) {
          this.writerInstanceId = e, this.stateByComposerId = new Map();
        }
        record(e, t, n) {
          const i = this.state(e),
            r = n.fields.slice(0, syo);
          i.pending.push({
            sequence: i.nextSequence++,
            writer: {
              reason: t.reason,
              hostOwnedAtWrite: t.hostOwned,
              fields: r,
              fieldsOmitted: Math.max(0, n.fields.length - r.length)
            }
          }), i.pending.length > lyo && i.pending.splice(0, i.pending.length - lyo);
        }
        seedPersistedRoot(e, t) {
          const n = this.state(e);
          n.persistedRootBlobIdHex ??= t;
        }
        snapshot(e) {
          const t = this.state(e),
            n = t.nextSequence - 1,
            i = Math.max(0, n - t.acknowledgedThrough),
            r = t.pending.filter(s => s.sequence <= n).slice(-ryo).map(s => s.writer);
          return {
            throughWriterSequence: n,
            previousRendererRootBlobIdHex: t.persistedRootBlobIdHex,
            writers: r,
            writersOmitted: Math.max(0, i - r.length)
          };
        }
        createDiagnostic(e, t, n) {
          const i = e.writers.length === 0 && e.previousRendererRootBlobIdHex !== void 0 && e.previousRendererRootBlobIdHex !== t ? [rs_()] : e.writers;
          return {
            version: 1,
            ...(e.previousRendererRootBlobIdHex === void 0 ? {} : {
              previousRendererRootBlobIdHex: e.previousRendererRootBlobIdHex
            }),
            predecessorVerified: !1,
            rendererRootBlobIdHex: t,
            throughWriterSequence: e.throughWriterSequence,
            writers: i,
            writersOmitted: e.writersOmitted,
            writerInstanceId: this.writerInstanceId,
            writtenAtMs: n
          };
        }
        acknowledgePersisted(e, t, n) {
          const i = this.state(e);
          i.acknowledgedThrough = Math.max(i.acknowledgedThrough, t.throughWriterSequence), i.pending = i.pending.filter(r => r.sequence > i.acknowledgedThrough), i.persistedRootBlobIdHex = n;
        }
        forget(e) {
          this.stateByComposerId.delete(e);
        }
        state(e) {
          let t = this.stateByComposerId.get(e);
          return t === void 0 && (t = {
            nextSequence: 1,
            acknowledgedThrough: 0,
            persistedRootBlobIdHex: void 0,
            pending: []
          }, this.stateByComposerId.set(e, t)), t;
        }
      }, Snt = new Buh(zn());
    }
  });
function uyo(e, t) {
  return `${gyo}:${e}:${t}`;
}
function cs_(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && typeof e.toJSON != "function";
}
function $uh(e, t) {
  let n = "";
  const i = new Map();
  let r;
  for (const [s, o] of Object.entries(e)) {
    let a;
    if (s === t && cs_(o)) {
      const c = $uh(o);
      a = c.json, r = c.keyBytes;
    } else a = Ggo(o);
    a !== void 0 && (n += `${n ? "," : "{"}${JSON.stringify(s)}:${a}`, i.set(s, a.length));
  }
  return {
    json: n ? `${n}}` : "{}",
    keyBytes: i,
    nestedKeyBytes: r
  };
}
function Huh(e, t) {
  let n;
  for (const [i, r] of e) !t?.has(i) && (n === void 0 || r > n.bytes) && (n = {
    key: i,
    bytes: r
  });
  return n;
}
function ls_(e) {
  if (!(typeof e != "string" || e.length === 0)) try {
    return e.startsWith("~") ? iN(e.slice(1)).buffer : Hq(e);
  } catch {
    return;
  }
}
async function Wuh(e) {
  const t = ls_(e);
  return t === void 0 ? void 0 : av(await Poe(t));
}
async function us_(e, t, n) {
  await Promise.all(n.map(({
    uriStr: i,
    content: r
  }) => e.cursorDiskKVSet(uyo(t, i), r)));
}
async function ds_(e, t, n) {
  return e.cursorDiskKVGet(uyo(t, n));
}
async function hs_(e, t) {
  await e.cursorDiskKVClearPrefix(`${gyo}:${t}:`);
}
function ps_(e, t, n) {
  const i = `${e}:${n}`;
  if (vyo.has(i)) return;
  const r = xl(t),
    s = new Set();
  for (const a of r) {
    if (s.has(a.bubbleId)) break;
    s.add(a.bubbleId);
  }
  if (s.size === r.length) return;
  vyo.add(i);
  const o = new Error(`[composer] Invariant violation: duplicate bubbleIds in fullConversationHeadersOnly (composer=${e}, where=${n})`);
  Jm(o, {
    tags: {
      client_error_type: "composer_invariant_violation",
      invariant: "duplicate_message_headers",
      where: n,
      force_upload: "forced"
    }
  });
}
function ms_(e, t, n, i, r) {
  let s;
  const o = e.createInstance(BXi, r, a => s?.markDirty(a));
  return s = e.createInstance($3n, o, t, n, i), s;
}
function gs_(e) {
  const t = e[0];
  if (typeof t == "function") return {
    kind: "updated",
    rootFields: void 0,
    affectedBubbleIds: void 0
  };
  if (typeof t == "string") {
    if (t !== "conversationMap") return {
      kind: "updated",
      rootFields: [t],
      affectedBubbleIds: []
    };
    const n = e[1];
    return {
      kind: "updated",
      rootFields: [t],
      affectedBubbleIds: typeof n == "string" ? [n] : Array.isArray(n) ? n.every(i => typeof i == "string") ? [...n] : void 0 : typeof n == "object" && n !== null ? Object.keys(n) : void 0
    };
  }
  if (Array.isArray(t)) {
    const n = t.every(r => typeof r == "string") ? [...t] : void 0;
    if (n?.includes("conversationMap") !== !0) return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: n === void 0 ? void 0 : []
    };
    const i = e[1];
    return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: typeof i == "string" ? [i] : Array.isArray(i) && i.every(r => typeof r == "string") ? [...i] : void 0
    };
  }
  if (typeof t == "object" && t !== null) {
    const n = Object.keys(t);
    if (!("conversationMap" in t)) return {
      kind: "updated",
      rootFields: n,
      affectedBubbleIds: []
    };
    const i = t.conversationMap;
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
function Guh(e) {
  return e.kind !== "updated" ? e : {
    kind: "updated",
    rootFields: e.rootFields === void 0 ? void 0 : new Set(e.rootFields),
    affectedBubbleIds: e.affectedBubbleIds === void 0 ? void 0 : new Set(e.affectedBubbleIds)
  };
}
function fs_(e, t) {
  if (e === void 0 || t.kind === "added" || t.kind === "deleted") return Guh(t);
  if (e.kind === "added" || e.kind === "deleted") return e.kind === "added" ? e : Guh(t);
  if (t.rootFields === void 0) e.rootFields = void 0;else for (const n of t.rootFields) e.rootFields?.add(n);
  if (t.affectedBubbleIds === void 0) e.affectedBubbleIds = void 0;else for (const n of t.affectedBubbleIds) e.affectedBubbleIds?.add(n);
  return e;
}
function vs_(e) {
  return e.kind !== "updated" ? e : {
    kind: "updated",
    rootFields: e.rootFields === void 0 ? void 0 : [...e.rootFields],
    affectedBubbleIds: e.affectedBubbleIds === void 0 ? void 0 : [...e.affectedBubbleIds]
  };
}
function juh(e) {
  const [t, n] = DV({
      ids: [],
      byId: {}
    }),
    i = xl(t);
  function r(w) {
    return i.byId[w];
  }
  const s = new Map(),
    o = new Map(),
    a = new Map();
  let c = !1;
  function l() {
    c = !1;
    const w = [...a];
    a.clear();
    for (const [E, x] of w) {
      const A = o.get(E);
      if (A === void 0) continue;
      const M = vs_(x);
      for (const D of [...A]) if (A.has(D)) try {
        D.listener(M);
      } catch (L) {
        Vr(L);
      }
    }
  }
  function u(w, E) {
    o.has(w) && (a.set(w, fs_(a.get(w), E)), c || (c = !0, queueMicrotask(l)));
  }
  const [h, p] = $t(0);
  function g(w) {
    const E = w[0];
    return typeof E == "function" || E === "subagentComposerIds" || typeof E == "object" && E !== null && "subagentComposerIds" in E;
  }
  const f = new Map();
  function v(w) {
    const E = i.byId[w];
    return E === void 0 ? 0 : Object.keys(E.conversationMap).length;
  }
  function b(w) {
    f.get(w)?.[1](v(w));
  }
  function y(w) {
    const E = w[0];
    return typeof E == "function" || E === "conversationMap" || typeof E == "object" && E !== null && "conversationMap" in E;
  }
  return {
    __LOADED_COMPOSERS__: !0,
    store: t,
    getDataVersion(w) {
      return s.get(w);
    },
    subscribe(w, E) {
      let x = o.get(w);
      x === void 0 && (x = new Set(), o.set(w, x));
      const A = {
        listener: E
      };
      return x.add(A), en(() => {
        x.delete(A), x.size === 0 && (o.delete(w), a.delete(w));
      });
    },
    getSubagentStructureVersion() {
      return h();
    },
    getUntrackedSnapshot: r,
    add(w) {
      if (r(w.composerId) !== void 0) {
        const E = new Error(`[composer] Invariant violation: duplicate composer added: ${w.composerId}`);
        e?.error(E.message), Jm(E, {
          tags: {
            client_error_type: "composer_invariant_violation",
            force_upload: "forced"
          }
        });
        return;
      }
      bh(() => {
        n("ids", E => [...E, w.composerId]), n("byId", w.composerId, w), p(E => E + 1), b(w.composerId);
      }), s.set(w.composerId, 1), u(w.composerId, {
        kind: "added"
      });
    },
    update(w, ...E) {
      r(w) !== void 0 && (s.set(w, (s.get(w) ?? 0) + 1), bh(() => {
        n("byId", w, ...E), g(E) && p(x => x + 1), y(E) && b(w);
      }), o.has(w) && u(w, gs_(E)));
    },
    delete(w) {
      const E = r(w);
      return bh(() => {
        n("ids", x => x.filter(A => A !== w)), n("byId", w, void 0), p(x => x + 1), f.get(w)?.[1](0);
      }), s.delete(w), u(w, {
        kind: "deleted"
      }), E;
    },
    get ids() {
      return t.ids;
    },
    get byId() {
      return t.byId;
    },
    getById(w) {
      return yr(() => t.byId)[w];
    },
    getLoadedBubbleCount(w) {
      let E = f.get(w);
      return E === void 0 && (E = $t(v(w)), f.set(w, E)), E[0]();
    }
  };
}
function U3n(e, t) {
  return zFt({
    parentSpanContext: e,
    name: t
  });
}
function _s_(e, t) {
  return t === void 0 ? e : `${e.slice(0, -1)},"queueItems":${JSON.stringify(t)}}`;
}
function CcC(e) {
  return e;
}
function FXi(e) {
  return new edh(DV(e));
}