function kRf() {
  if (Nxs) return AEn;
  Nxs = !0;
  try {
    const e = globalThis.trustedTypes;
    e?.createPolicy && (AEn = e.createPolicy("shikiWorkerFactory", {
      createScriptURL: t => t
    }));
  } catch {
    AEn = null;
  }
  return AEn;
}
function wRf() {
  if (xEn !== null) return xEn;
  if (!QUt || QUt === Lxs) return null;
  try {
    const e = new Blob([QUt], {
      type: "application/javascript"
    });
    return xEn = URL.createObjectURL(e), xEn;
  } catch (e) {
    return console.error("[@anysphere/ui] Failed to create Shiki worker blob URL:", e), null;
  }
}
function CRf() {
  const e = wRf();
  return e ? () => {
    try {
      const t = kRf(),
        n = t ? t.createScriptURL(e) : e;
      return new Worker(n, {
        type: "module"
      });
    } catch (t) {
      throw new Error(`[@anysphere/ui] Failed to create Shiki worker: ${t instanceof Error ? t.message : String(t)}`);
    }
  } : null;
}
function aNi() {
  return !!QUt && QUt !== Lxs;
}
function TRf() {
  return Oxs === void 0 && (Oxs = CRf()), Oxs;
}
var Lxs,
  xEn,
  AEn,
  Nxs,
  Oxs,
  C8l = W({
    "shiki-worker-factory.js"() {
      "use strict";

      I(), w8l(), Lxs = "__SHIKI_WORKER_CODE_PLACEHOLDER__", xEn = null, AEn = null, Nxs = !1;
    }
  });
function T8l(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
var ERf = W({
  "html-utils.js"() {
    "use strict";

    I();
  }
});
function E8l(e) {
  return aNi() ? e.length > R8l ? {
    kind: "unsupported",
    reason: "code-over-limit"
  } : M8l : {
    kind: "unsupported",
    reason: "worker-unavailable"
  };
}
function IRf() {
  return cNi || (cNi = new P8l()), cNi;
}
var I8l,
  x8l,
  Kee,
  A8l,
  R8l,
  M8l,
  D8l,
  P8l,
  cNi,
  xRf = W({
    "shiki-worker-pool.js"() {
      "use strict";

      I(), Cbt(), ERf(), vLi(), C8l(), I8l = Object.defineProperty, x8l = (e, t, n) => t in e ? I8l(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Kee = (e, t, n) => x8l(e, typeof t != "symbol" ? t + "" : t, n), A8l = 1e4, R8l = 3e4, M8l = {
        kind: "supported"
      }, D8l = class {
        constructor(e, t) {
          Kee(this, "worker"), Kee(this, "pending", new Map()), Kee(this, "grammars", new Set()), Kee(this, "tokenizedLanguages", new Set()), Kee(this, "_busy", !1), Kee(this, "_disposed", !1), Kee(this, "deadline", null), Kee(this, "onIdle"), Kee(this, "onError"), this.worker = e, this.onIdle = t.onIdle, this.onError = t.onError, this.worker.onmessage = n => {
            this.handleMessage(n.data);
          }, this.worker.onerror = n => {
            console.error("Shiki worker error:", n), this.rejectAll(new Error("Worker error")), this.onError(this);
          };
        }
        get busy() {
          return this._busy;
        }
        hasTokenized(e) {
          return this.tokenizedLanguages.has(e);
        }
        dispatch({
          request: e,
          ...t
        }) {
          this._busy = !0, this.pending.set(e.id, t), this.mirrorLoadedGrammars(), this.worker.postMessage(e), this.deadline = setTimeout(() => {
            this.deadline = null, this.rejectAll(new Error("Shiki worker unresponsive")), this.onError(this);
          }, A8l);
        }
        mirrorLoadedGrammars() {
          for (const e of OEf()) {
            if (this.grammars.has(e)) continue;
            const t = OIs(e);
            if (t === void 0) continue;
            this.grammars.add(e);
            const n = {
              type: "loadGrammar",
              grammar: t
            };
            this.worker.postMessage(n);
          }
        }
        dispose() {
          this._disposed || (this._disposed = !0, this.rejectAll(new Error("Worker disposed")), this.worker.terminate());
        }
        rejectAll(e) {
          this.clearDeadline();
          for (const [, t] of this.pending) t.reject(e);
          this.pending.clear(), this._busy = !1;
        }
        clearDeadline() {
          this.deadline !== null && (clearTimeout(this.deadline), this.deadline = null);
        }
        handleMessage(e) {
          if (!this._disposed) switch (e.type) {
            case "tokenized":
              this.resolvePending(e.id, e.html);
              break;
            case "tokenizedLines":
              this.resolvePending(e.id, e.htmlLines);
              break;
            case "tokenizedStructured":
              this.resolvePending(e.id, e.tokens);
              break;
            case "error":
              {
                const t = this.pending.get(e.id);
                t && (t.reject(new Error(e.message)), this.pending.delete(e.id)), this.markIdle();
                break;
              }
          }
        }
        resolvePending(e, t) {
          const n = this.pending.get(e);
          n && (this.tokenizedLanguages.add(n.language), n.resolve(t), this.pending.delete(e)), this.markIdle();
        }
        markIdle() {
          this.clearDeadline(), this._busy = !1, this.onIdle();
        }
      }, P8l = class {
        constructor(e = {}) {
          Kee(this, "workers", []), Kee(this, "requestQueue", []), Kee(this, "requestIdCounter", 0), Kee(this, "maxWorkers"), Kee(this, "disposed", !1), this.maxWorkers = e.maxWorkers ?? Math.min(navigator.hardwareConcurrency ?? 4, 2), this.initFirstWorker();
        }
        initFirstWorker() {
          if (!aNi()) return;
          const e = this.createManagedWorker();
          e && this.workers.push(e);
        }
        createManagedWorker() {
          const e = TRf();
          if (!e) return null;
          const t = e();
          return new D8l(t, {
            onIdle: () => this.processQueue(),
            onError: n => this.handleManagedWorkerError(n)
          });
        }
        handleManagedWorkerError(e) {
          const t = this.workers.indexOf(e);
          t !== -1 && this.workers.splice(t, 1), e.dispose(), this.processQueue();
        }
        workerFor(e) {
          const t = this.workers.filter(i => i.hasTokenized(e));
          if (t.length > 0) return t.find(i => !i.busy) ?? null;
          const n = this.workers.find(i => !i.busy);
          if (n) return n;
          if (this.workers.length < this.maxWorkers) {
            const i = this.createManagedWorker();
            if (i) return this.workers.push(i), i;
          }
          return null;
        }
        processQueue() {
          if (this.disposed) return;
          const e = [];
          for (const t of this.requestQueue) {
            const n = this.workerFor(t.language);
            n ? n.dispatch(t) : e.push(t);
          }
          this.requestQueue = e;
        }
        get available() {
          return aNi();
        }
        get workerCount() {
          return this.workers.length;
        }
        async enqueue(e, t) {
          if (await FIs(e), this.disposed) throw new Error("Pool disposed");
          return new Promise((n, i) => {
            this.requestQueue.push({
              request: t(++this.requestIdCounter),
              language: aQe(e) ?? e,
              resolve: r => n(r),
              reject: i
            }), this.processQueue();
          });
        }
        async tokenize(e, t) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(t, n => ({
            type: "tokenize",
            id: n,
            code: e,
            lang: t
          })) : T8l(e);
        }
        async tokenizeLines(e, t) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(t, n => ({
            type: "tokenizeLines",
            id: n,
            lines: e,
            lang: t
          })) : e.map(T8l);
        }
        async tokenizeStructured(e, t) {
          if (this.disposed) throw new Error("Pool disposed");
          return E8l(e).kind === "unsupported" ? wbt(e) : this.enqueue(t, n => ({
            type: "tokenizeStructured",
            id: n,
            code: e,
            lang: t
          }));
        }
        dispose() {
          this.disposed = !0;
          for (const {
            reject: e
          } of this.requestQueue) e(new Error("Pool disposed"));
          this.requestQueue = [];
          for (const e of this.workers) e.dispose();
          this.workers = [];
        }
      }, cNi = null;
    }
  }),
  L8l,
  N8l,
  ARf = W({
    "shiki-code-tokenizer.js"() {
      "use strict";

      I(), vLi(), _Rf(), g8l(), SRf(), C8l(), xRf(), L8l = {
        support: E8l,
        tokenize: (e, t) => IRf().tokenizeStructured(e, t)
      }, N8l = {
        languageStatus(e) {
          const t = aQe(e);
          return t === void 0 ? "no-grammar" : OIs(t) === void 0 ? "unloaded" : "loaded";
        },
        loadLanguage: FIs,
        onDidLoadLanguage: FEf,
        tokenizeSync: p8l,
        createIncrementalTokenizer: e => new y8l(e),
        warmup: {
          isWarm: pRf,
          warm: mRf
        },
        get offThread() {
          return aNi() ? L8l : void 0;
        },
        cache: {
          read: bRf,
          write: yRf
        }
      };
    }
  });
import { jsx as RRf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as O8l } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as MRf, useContext as DRf, useSyncExternalStore as PRf } from "./react-runtime/react/esm-index-production.js";
function LRf(e) {
  const t = O8l(3),
    {
      tokenizer: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = RRf(Bxs, {
    value: n,
    children: i
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function Fxs() {
  return DRf(Bxs);
}
function F8l(e, t, n) {
  const i = O8l(16),
    r = n === void 0 ? !0 : n;
  let s;
  i[0] !== r || i[1] !== t || i[2] !== e ? (s = g => {
    if (!r) return NRf;
    const f = e.onDidLoadLanguage(g);
    return e.loadLanguage(t), f;
  }, i[0] = r, i[1] = t, i[2] = e, i[3] = s) : s = i[3];
  const o = s;
  let a;
  i[4] !== r || i[5] !== t || i[6] !== e ? (a = () => r && e.languageStatus(t) !== "unloaded", i[4] = r, i[5] = t, i[6] = e, i[7] = a) : a = i[7];
  const c = a;
  let l;
  i[8] !== r || i[9] !== t || i[10] !== e ? (l = () => r && e.languageStatus(t) === "no-grammar", i[8] = r, i[9] = t, i[10] = e, i[11] = l) : l = i[11];
  const h = PRf(o, c, l);
  let p;
  return i[12] !== t || i[13] !== h || i[14] !== e ? (p = h ? g => e.tokenizeSync(g, t) : wbt, i[12] = t, i[13] = h, i[14] = e, i[15] = p) : p = i[15], p;
}
function NRf() {}
var Bxs,
  Uxs = W({
    "CodeTokenizerProvider.js"() {
      "use strict";

      I(), ARf(), Cbt(), Bxs = MRf(N8l);
    }
  });
function ORf({
  tokenization: e,
  sync: t,
  asyncDebounceMs: n,
  offThreadOnly: i = !1
}) {
  const r = e ?? (t === !1 ? {
    kind: "worker",
    debounceMs: n ?? 0,
    onRefusal: "plain"
  } : x4e);
  return !i || r.kind === "worker" ? r : r.kind === "inline-when-warm" ? {
    ...r,
    scheduleWarmup: null
  } : {
    kind: "inline-when-warm",
    scheduleWarmup: null
  };
}
function lNi(e, t) {
  return e !== null && e.code === t.code && e.language === t.language;
}
function FRf({
  requested: e,
  support: t,
  rejected: n,
  coldRequest: i,
  tokenizerWarm: r,
  cached: s,
  request: o
}) {
  if (e.kind === "inline") return x4e;
  if (e.kind === "inline-when-warm") {
    const a = e.scheduleWarmup === null;
    return s !== void 0 ? {
      kind: "cached",
      tokens: s
    } : Hxs(n, o) ? x4e : lNi(i, o) ? $xs : t.kind === "unsupported" || r && !a ? x4e : $xs;
  }
  return t.kind === "unsupported" && t.reason === "worker-unavailable" ? x4e : e.onRefusal === "plain" ? e : t.kind === "unsupported" || Hxs(n, o) ? x4e : e;
}
var x4e,
  $xs,
  Hxs,
  BRf = W({
    "default-code-tokenization.js"() {
      "use strict";

      I(), x4e = {
        kind: "inline"
      }, $xs = {
        kind: "worker",
        debounceMs: 0,
        onRefusal: "inline"
      }, Hxs = lNi;
    }
  });
function B8l(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function URf({
  lineCount: e,
  linePitchPx: t,
  blockTopPx: n,
  viewportTopPx: i,
  viewportBottomPx: r
}) {
  if (!(t > 0) || e <= 0) return {
    start: 0,
    end: Math.max(e, 0)
  };
  const s = Math.floor((i - n) / t),
    o = Math.ceil((r - n) / t),
    a = $8l,
    c = B8l(Math.floor((s - Wxs) / a) * a, 0, e),
    l = B8l(Math.ceil((o + Wxs) / a) * a, 0, e);
  return c < l ? {
    start: c,
    end: l
  } : REn;
}
function $Rf(e, t) {
  return e.start === t.start && e.end === t.end;
}
var U8l,
  Wxs,
  $8l,
  REn,
  H8l = W({
    "line-window.js"() {
      "use strict";

      I(), U8l = 100, Wxs = 8, $8l = 8, REn = {
        start: 0,
        end: 0
      };
    }
  });
import { flushSync as HRf } from "./react-runtime/react-dom/esm-index-production.js";
function WRf(e) {
  if (typeof document < "u" && document.visibilityState === "hidden" || typeof requestAnimationFrame != "function") {
    const i = setTimeout(e, 0);
    return () => clearTimeout(i);
  }
  const n = requestAnimationFrame(() => e());
  return () => cancelAnimationFrame(n);
}
function Gxs(e) {
  let t = !1,
    n = () => {};
  const i = () => {
    n = WRf(() => {
      t || e() && i();
    });
  };
  return i(), () => {
    t = !0, n();
  };
}
function GRf(e) {
  let t = W8l;
  const n = [];
  for (; A4e.length > 0;) {
    const r = A4e[0];
    if (n.length > 0 && r.lines > t) break;
    A4e.shift(), t -= r.lines, n.push(r);
  }
  HRf(() => {
    for (const r of n) r.apply();
  });
  const i = A4e.length > 0;
  return i || (e.drained = !0, mQe === e && (mQe = null)), i;
}
function jRf(e) {
  const t = {
    cancel: () => {},
    drained: !1
  };
  mQe = t;
  const n = e(() => GRf(t));
  t.drained || (t.cancel = n);
}
function VRf(e, t = Gxs) {
  return A4e.push(e), mQe === null && jRf(t), () => {
    const n = A4e.indexOf(e);
    n < 0 || (A4e.splice(n, 1), A4e.length === 0 && mQe !== null && (mQe.cancel(), mQe = null));
  };
}
var W8l,
  A4e,
  mQe,
  qRf = W({
    "token-apply-queue.js"() {
      "use strict";

      I(), W8l = 400, A4e = [], mQe = null;
    }
  });
import { c as zRf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as KRf, useLayoutEffect as YRf } from "./react-runtime/react/esm-index-production.js";
import { flushSync as XRf } from "./react-runtime/react-dom/esm-index-production.js";
function ZRf(e) {
  const t = zRf(11),
    {
      contentRef: n,
      viewport: i,
      lineCount: r,
      enabled: s
    } = e,
    [o, a] = KRf(REn);
  let c, l;
  if (t[0] !== n || t[1] !== s || t[2] !== r || t[3] !== i ? (c = () => {
    if (!s || i == null) return;
    const g = n.current;
    if (g == null) return;
    const f = () => {
        const w = g.getBoundingClientRect(),
          E = i.getBoundingClientRect();
        return URf({
          lineCount: r,
          linePitchPx: w.height / r,
          blockTopPx: w.top,
          viewportTopPx: E.top,
          viewportBottomPx: E.bottom
        });
      },
      v = w => {
        a(E => $Rf(E, w) ? E : w);
      };
    v(f());
    const b = () => {
      XRf(() => v(f()));
    };
    i.addEventListener("scroll", b, {
      passive: !0
    });
    const y = typeof ResizeObserver == "function" ? new ResizeObserver(b) : null;
    y?.observe(i);
    for (const w of i.children) y?.observe(w);
    return () => {
      i.removeEventListener("scroll", b), y?.disconnect();
    };
  }, l = [n, s, i, r], t[0] = n, t[1] = s, t[2] = r, t[3] = i, t[4] = c, t[5] = l) : (c = t[4], l = t[5]), YRf(c, l), !s) {
    let g;
    return t[6] !== r ? (g = {
      start: 0,
      end: r
    }, t[6] = r, t[7] = g) : g = t[7], g;
  }
  if (i == null) return REn;
  const u = Math.min(o.start, r),
    h = Math.min(o.end, r);
  let p;
  return t[8] !== h || t[9] !== u ? (p = u < h ? {
    start: u,
    end: h
  } : REn, t[8] = h, t[9] = u, t[10] = p) : p = t[10], p;
}
var QRf = W({
    "use-line-window.js"() {
      "use strict";

      I(), H8l();
    }
  }),
  jxs = {};
rc(jxs, {
  DefaultCode: () => iMf,
  defaultCodeContentStyleForProps: () => V8l,
  defaultCodeIndentGuideStyleForProps: () => Y8l,
  defaultCodeLineContentStyleForProps: () => K8l,
  defaultCodeLineNumberStyleForProps: () => z8l,
  defaultCodeLineStyleForProps: () => q8l,
  defaultCodeRootStyleForProps: () => j8l
});
import { jsx as Nbt, jsxs as Vxs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as G8l } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as JRf, useRef as MEn, useState as DEn, useEffect as Obt } from "./react-runtime/react/esm-index-production.js";
function j8l() {
  return Z8l.base;
}
function V8l(e) {
  return [Kxs.base, e ? Kxs.wordWrap : null];
}
function q8l(e) {
  return [Yxs.base, e ? Yxs.highlighted : null];
}
function z8l(e) {
  return [Xxs.base, e ? Xxs.highlighted : null];
}
function K8l(e) {
  return [Zxs.base, e ? Zxs.wordWrap : null];
}
function Y8l() {
  return Q8l.base;
}
function eMf(e, t) {
  return e.offThread?.support(t) ?? J8l;
}
function tMf(e, t) {
  if (e.length === 0) return 0;
  const n = e[0];
  if (!n.content) return 0;
  let i = 0;
  for (const r of n.content) if (r === " ") i++;else if (r === "	") i += t;else break;
  return Math.floor(i / t);
}
function nMf(e) {
  return e.every(t => !t.content.trim());
}
function qxs({
  start: e,
  end: t
}) {
  const n = [];
  for (let i = e; i < t; i++) n.push(i + 1);
  return n;
}
function zxs({
  prefixTokenizer: e,
  language: t,
  code: n,
  targetLineCount: i
}) {
  const r = performance.now() + t7l;
  let s = e.tokenizedLineCount(t, n);
  for (; s < i;) {
    e.tokenizeLines(t, n, [i], {
      budgetChars: n7l
    });
    const o = e.tokenizedLineCount(t, n);
    if (o === s) return !1;
    if (s = o, performance.now() >= r) break;
  }
  return s < i;
}
function X8l({
  prefixTokenizer: e,
  language: t,
  code: n,
  start: i,
  end: r
}) {
  return e.tokenizeLines(t, n, qxs({
    start: i,
    end: r
  }), {
    budgetChars: 0
  });
}
function iMf(e) {
  const t = G8l(165),
    {
      code: n,
      language: i,
      startLine: r,
      showLineNumbers: s,
      showIndentGuides: o,
      highlightLines: a,
      tabSize: c,
      className: l,
      style: u,
      tokens: h,
      sync: p,
      asyncDebounceMs: g,
      tokenization: f,
      wordWrap: v,
      loading: b,
      viewport: y,
      tokenizeAhead: w
    } = e,
    E = i === void 0 ? "plaintext" : i,
    x = r === void 0 ? 1 : r,
    A = s === void 0 ? !1 : s,
    M = o === void 0 ? !0 : o,
    D = c === void 0 ? 4 : c,
    L = v === void 0 ? !1 : v,
    O = b === void 0 ? !1 : b,
    F = w === void 0 ? !1 : w,
    H = Fxs(),
    B = MEn(null);
  let G;
  t[0] !== H ? (G = H.createIncrementalTokenizer({
    maxCachedTexts: 1
  }), t[0] = H, t[1] = G) : G = t[1];
  const j = G,
    [q, z] = DEn(null),
    Y = H.offThread?.exclusive === !0,
    Z = ORf({
      tokenization: f,
      sync: p,
      asyncDebounceMs: g,
      offThreadOnly: Y
    }),
    X = Z.kind === "inline-when-warm",
    K = Z.kind === "inline-when-warm" ? Z.scheduleWarmup : void 0,
    Q = Z.kind === "inline-when-warm" ? Z.scheduleApply : void 0,
    te = MEn(K),
    ee = MEn(Q);
  Obt(() => {
    te.current = K, ee.current = Q;
  }, [K, Q]);
  const ne = MEn(null),
    oe = MEn(null);
  let ce, le;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (ce = () => () => {
    ne.current?.(), ne.current = null, oe.current?.dequeue(), oe.current = null;
  }, le = [], t[2] = ce, t[3] = le) : (ce = t[2], le = t[3]), Obt(ce, le);
  const [ue, de] = DEn(null),
    pe = {
      code: n,
      language: E
    },
    fe = FRf({
      requested: Z,
      support: eMf(H, n),
      rejected: q,
      coldRequest: ue,
      tokenizerWarm: H.warmup?.isWarm(E) ?? !0,
      cached: X ? H.cache?.read(n, E) : void 0,
      request: pe
    });
  X && fe.kind === "worker" && !lNi(ue, pe) && de(pe);
  const me = !h && !O && fe.kind === "inline",
    Ce = F8l(H, E, me);
  let ye;
  t[4] !== n ? (ye = wbt(n), t[4] = n, t[5] = ye) : ye = t[5];
  const ke = ye,
    Re = y !== void 0 && !L && (h ?? ke).length >= U8l;
  let Ne;
  t[6] !== n || t[7] !== Re || t[8] !== Ce || t[9] !== me ? (Ne = me && !Re ? Ce(n) : null, t[6] = n, t[7] = Re, t[8] = Ce, t[9] = me, t[10] = Ne) : Ne = t[10];
  const Ke = Ne,
    qe = fe.kind === "cached" ? fe.tokens : null;
  let je, it;
  t[11] !== X || t[12] !== n || t[13] !== E || t[14] !== Y || t[15] !== Ke || t[16] !== H ? (je = () => {
    X && !Y && Ke !== null && H.languageStatus(E) !== "unloaded" && H.cache?.write(n, E, Ke);
  }, it = [X, Y, Ke, n, E, H], t[11] = X, t[12] = n, t[13] = E, t[14] = Y, t[15] = Ke, t[16] = H, t[17] = je, t[18] = it) : (je = t[17], it = t[18]), Obt(je, it);
  const [Ge, Xe] = DEn(ke),
    [Be, dt] = DEn(ke);
  ke !== Be && (dt(ke), O ? Xe(ke) : fe.kind === "worker" ? Xe(ss => ke.map((ra, Vo) => {
    if (Vo >= ss.length) return ra;
    const li = ss[Vo].map(aMf).join(""),
      gr = ra[0]?.content ?? "";
    return li === gr ? ss[Vo] : li.length > 0 && gr.startsWith(li) ? [...ss[Vo], {
      content: gr.slice(li.length),
      col: li.length
    }] : ra;
  })) : Xe(ke));
  const et = fe.kind === "worker" ? fe.debounceMs : null,
    Qe = fe.kind === "worker" && fe.onRefusal === "inline";
  let lt;
  t[19] !== X || t[20] !== n || t[21] !== et || t[22] !== h || t[23] !== E || t[24] !== O || t[25] !== Qe || t[26] !== ee || t[27] !== te || t[28] !== H.cache || t[29] !== H.offThread || t[30] !== H.warmup ? (lt = () => {
    const ss = oe.current;
    ss !== null && !lNi(ss.request, {
      code: n,
      language: E
    }) && (ss.dequeue(), oe.current = null);
    const ra = H.offThread;
    if (O || h || et === null || ra === void 0) return;
    let Vo = !1;
    const li = () => {
      ra.tokenize(n, E).then(gr => {
        if (X && H.cache?.write(n, E, gr), Vo) return;
        if (!X) {
          Xe(gr);
          return;
        }
        ne.current?.(), ne.current = H.warmup?.warm(n, E, te.current) ?? e7l;
        const es = {
          request: {
            code: n,
            language: E
          },
          dequeue: oMf
        };
        oe.current?.dequeue(), oe.current = es, es.dequeue = VRf({
          lines: gr.length,
          apply: () => {
            oe.current === es && (oe.current = null, Xe(gr));
          }
        }, ee.current);
      }).catch(() => {
        !Vo && Qe && z({
          code: n,
          language: E
        });
      });
    };
    if (et > 0) {
      const gr = setTimeout(li, et);
      return () => {
        Vo = !0, clearTimeout(gr);
      };
    }
    return li(), () => {
      Vo = !0;
    };
  }, t[19] = X, t[20] = n, t[21] = et, t[22] = h, t[23] = E, t[24] = O, t[25] = Qe, t[26] = ee, t[27] = te, t[28] = H.cache, t[29] = H.offThread, t[30] = H.warmup, t[31] = lt) : lt = t[31];
  let xe;
  t[32] !== X || t[33] !== n || t[34] !== et || t[35] !== h || t[36] !== E || t[37] !== O || t[38] !== Qe || t[39] !== H ? (xe = [O, n, E, H, h, et, Qe, X], t[32] = X, t[33] = n, t[34] = et, t[35] = h, t[36] = E, t[37] = O, t[38] = Qe, t[39] = H, t[40] = xe) : xe = t[40], Obt(lt, xe);
  const rt = h ?? qe ?? Ke ?? Ge;
  let Ue;
  t[41] !== a ? (Ue = new Set(a), t[41] = a, t[42] = Ue) : Ue = t[42];
  const mt = Ue,
    at = h ?? ke;
  let Je;
  e: {
    if (!M) {
      Je = null;
      break e;
    }
    let ss;
    if (t[43] !== at || t[44] !== D) {
      let ra;
      t[46] !== D ? (ra = es => tMf(es, D), t[46] = D, t[47] = ra) : ra = t[47];
      const Vo = at.map(ra);
      let li;
      t[48] !== at ? (li = at.map(sMf), t[48] = at, t[49] = li) : li = t[49];
      const gr = li;
      ss = at.map((es, Ra) => {
        let _c;
        if (!gr[Ra]) _c = Vo[Ra];else {
          let ji = 0;
          for (let Gi = Ra + 1; Gi < at.length; Gi++) if (!gr[Gi]) {
            ji = Vo[Gi];
            break;
          }
          let hr = 0;
          for (let Gi = Ra - 1; Gi >= 0; Gi--) if (!gr[Gi]) {
            hr = Vo[Gi];
            break;
          }
          _c = Math.min(hr, ji);
        }
        return _c > 0 ? Array.from({
          length: _c
        }, rMf) : Qxs;
      }), t[43] = at, t[44] = D, t[45] = ss;
    } else ss = t[45];
    Je = ss;
  }
  const ht = Je,
    Ot = rt.length;
  let Tt;
  t[50] !== Re || t[51] !== Ot || t[52] !== y ? (Tt = {
    contentRef: B,
    viewport: y,
    lineCount: Ot,
    enabled: Re
  }, t[50] = Re, t[51] = Ot, t[52] = y, t[53] = Tt) : Tt = t[53];
  const Wt = ZRf(Tt),
    Pt = Re && me && Ce !== wbt,
    {
      start: Kt,
      end: gt
    } = Wt;
  let st;
  e: {
    if (!Pt) {
      st = null;
      break e;
    }
    if (!X) {
      let gr;
      t[54] !== n || t[55] !== E || t[56] !== j || t[57] !== gt || t[58] !== Kt ? (gr = j.tokenizeLines(E, n, qxs({
        start: Kt,
        end: gt
      })), t[54] = n, t[55] = E, t[56] = j, t[57] = gt, t[58] = Kt, t[59] = gr) : gr = t[59];
      let es;
      t[60] !== gr ? (es = {
        tokens: gr,
        prefixBehind: !1
      }, t[60] = gr, t[61] = es) : es = t[61], st = es;
      break e;
    }
    let ss;
    t[62] !== n || t[63] !== E || t[64] !== j || t[65] !== gt ? (ss = zxs({
      prefixTokenizer: j,
      language: E,
      code: n,
      targetLineCount: gt
    }), t[62] = n, t[63] = E, t[64] = j, t[65] = gt, t[66] = ss) : ss = t[66];
    const ra = ss;
    let Vo;
    t[67] !== n || t[68] !== E || t[69] !== j || t[70] !== gt || t[71] !== Kt ? (Vo = X8l({
      prefixTokenizer: j,
      language: E,
      code: n,
      start: Kt,
      end: gt
    }), t[67] = n, t[68] = E, t[69] = j, t[70] = gt, t[71] = Kt, t[72] = Vo) : Vo = t[72];
    let li;
    t[73] !== ra || t[74] !== Vo ? (li = {
      tokens: Vo,
      prefixBehind: ra
    }, t[73] = ra, t[74] = Vo, t[75] = li) : li = t[75], st = li;
  }
  const tt = st,
    [St, kt] = DEn(null),
    bt = tt !== null && St?.rendered === tt ? St.tokens : null,
    Bt = bt ?? tt?.tokens ?? null,
    Xt = tt?.prefixBehind === !0 && bt === null;
  let tn;
  t[76] !== n || t[77] !== E || t[78] !== Xt || t[79] !== j || t[80] !== tt || t[81] !== ee || t[82] !== gt || t[83] !== Kt ? (tn = () => tt === null || !Xt ? void 0 : (ee.current ?? Gxs)(() => zxs({
    prefixTokenizer: j,
    language: E,
    code: n,
    targetLineCount: gt
  }) ? !0 : (kt({
    rendered: tt,
    tokens: X8l({
      prefixTokenizer: j,
      language: E,
      code: n,
      start: Kt,
      end: gt
    })
  }), !1)), t[76] = n, t[77] = E, t[78] = Xt, t[79] = j, t[80] = tt, t[81] = ee, t[82] = gt, t[83] = Kt, t[84] = tn) : tn = t[84];
  let ln;
  t[85] !== n || t[86] !== E || t[87] !== Xt || t[88] !== j || t[89] !== tt || t[90] !== gt || t[91] !== Kt ? (ln = [Xt, tt, j, E, n, Kt, gt], t[85] = n, t[86] = E, t[87] = Xt, t[88] = j, t[89] = tt, t[90] = gt, t[91] = Kt, t[92] = ln) : ln = t[92], Obt(tn, ln);
  let an;
  t[93] !== n || t[94] !== E || t[95] !== Ot || t[96] !== j || t[97] !== ee || t[98] !== F || t[99] !== Pt ? (an = () => !F || !Pt ? void 0 : (ee.current ?? Gxs)(() => zxs({
    prefixTokenizer: j,
    language: E,
    code: n,
    targetLineCount: Ot
  })), t[93] = n, t[94] = E, t[95] = Ot, t[96] = j, t[97] = ee, t[98] = F, t[99] = Pt, t[100] = an) : an = t[100];
  let pn;
  t[101] !== n || t[102] !== E || t[103] !== Ot || t[104] !== j || t[105] !== F || t[106] !== Pt ? (pn = [F, Pt, j, E, n, Ot], t[101] = n, t[102] = E, t[103] = Ot, t[104] = j, t[105] = F, t[106] = Pt, t[107] = pn) : pn = t[107], Obt(an, pn);
  let In;
  t[108] !== X || t[109] !== n || t[110] !== E || t[111] !== Ot || t[112] !== j || t[113] !== H.cache || t[114] !== Bt ? (In = () => {
    if (!X || Bt === null || j.tokenizedLineCount(E, n) < Ot) return;
    const ss = j.tokenizeLines(E, n, qxs({
      start: 0,
      end: Ot
    }));
    H.cache?.write(n, E, Array.from({
      length: Ot
    }, (ra, Vo) => ss.get(Vo + 1) ?? []));
  }, t[108] = X, t[109] = n, t[110] = E, t[111] = Ot, t[112] = j, t[113] = H.cache, t[114] = Bt, t[115] = In) : In = t[115];
  let Nn;
  t[116] !== X || t[117] !== n || t[118] !== E || t[119] !== Ot || t[120] !== j || t[121] !== H || t[122] !== Bt ? (Nn = [X, Bt, j, E, n, Ot, H], t[116] = X, t[117] = n, t[118] = E, t[119] = Ot, t[120] = j, t[121] = H, t[122] = Bt, t[123] = Nn) : Nn = t[123], Obt(In, Nn);
  let Ln;
  e: {
    if (!Re) {
      Ln = 0;
      break e;
    }
    let ss = 0;
    if (t[124] !== at || t[125] !== ss) {
      for (const ra of at) {
        const Vo = ra[0]?.content.length ?? 0;
        Vo > ss && (ss = Vo);
      }
      t[124] = at, t[125] = ss, t[126] = ss;
    } else ss = t[126];
    Ln = ss;
  }
  const Ni = Ln,
    Hi = efs["--cursor-line-height-base"],
    Qn = `calc(${Ot} * ${Hi})`;
  let Bn;
  t[127] !== l || t[128] !== Qn || t[129] !== u || t[130] !== D ? (Bn = qr({
    rootClass: "ui-default-code",
    stylexStyles: j8l(),
    className: l,
    style: {
      "--ui-default-code-tab-size": String(D),
      minHeight: Qn,
      ...u
    }
  }), t[127] = l, t[128] = Qn, t[129] = u, t[130] = D, t[131] = Bn) : Bn = t[131];
  const Ti = Bn;
  let cr;
  t[132] !== L ? (cr = Pn(V8l(L)), t[132] = L, t[133] = cr) : cr = t[133];
  const _r = cr,
    Qr = `var(--ui-default-code-line-inset, ${s6t["--cursor-spacing-2-5"]}) + ${s6t["--cursor-spacing-2-5"]}`,
    Dr = A ? ` + 28px + ${s6t["--cursor-spacing-3"]}` : "";
  let si;
  t[134] !== _r.style || t[135] !== Re || t[136] !== Dr || t[137] !== Ni ? (si = Re ? {
    ..._r.style,
    minWidth: `calc(${Ni}ch + ${Qr}${Dr})`
  } : _r.style, t[134] = _r.style, t[135] = Re, t[136] = Dr, t[137] = Ni, t[138] = si) : si = t[138];
  const Pr = si;
  let Tr;
  if (t[139] !== mt || t[140] !== ht || t[141] !== Wt.end || t[142] !== Wt.start || t[143] !== A || t[144] !== x || t[145] !== D || t[146] !== rt || t[147] !== Bt || t[148] !== L) {
    Tr = [];
    for (let ss = Wt.start; ss < Wt.end; ss++) {
      const ra = x + ss;
      Tr.push(Nbt(i7l, {
        tokens: Bt?.get(ss + 1) ?? rt[ss],
        lineNumber: ra,
        showLineNumbers: A,
        isHighlighted: mt.has(ra),
        guides: ht?.[ss] ?? Qxs,
        tabSize: D,
        wordWrap: L
      }, ra));
    }
    t[139] = mt, t[140] = ht, t[141] = Wt.end, t[142] = Wt.start, t[143] = A, t[144] = x, t[145] = D, t[146] = rt, t[147] = Bt, t[148] = L, t[149] = Tr;
  } else Tr = t[149];
  let wr;
  t[150] !== Wt.start ? (wr = Wt.start > 0 ? Nbt("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${Wt.start} * ${Hi})`
    }
  }) : null, t[150] = Wt.start, t[151] = wr) : wr = t[151];
  let gs;
  t[152] !== Ot || t[153] !== Wt.end ? (gs = Wt.end < Ot ? Nbt("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${Ot - Wt.end} * ${Hi})`
    }
  }) : null, t[152] = Ot, t[153] = Wt.end, t[154] = gs) : gs = t[154];
  let Er;
  t[155] !== _r.className || t[156] !== Pr || t[157] !== Tr || t[158] !== wr || t[159] !== gs ? (Er = Vxs("div", {
    ref: B,
    className: _r.className,
    style: Pr,
    children: [wr, Tr, gs]
  }), t[155] = _r.className, t[156] = Pr, t[157] = Tr, t[158] = wr, t[159] = gs, t[160] = Er) : Er = t[160];
  let so;
  return t[161] !== Ti.className || t[162] !== Ti.style || t[163] !== Er ? (so = Nbt("div", {
    className: Ti.className,
    style: Ti.style,
    children: Er
  }), t[161] = Ti.className, t[162] = Ti.style, t[163] = Er, t[164] = so) : so = t[164], so;
}
function rMf(e, t) {
  return t;
}
function sMf(e) {
  return nMf(e);
}
function oMf() {}
function aMf(e) {
  return e.content;
}
function cMf(e) {
  return Nbt("span", {
    className: e.className,
    style: {
      color: e.color,
      ...jEs(e.fontStyle)
    },
    children: e.content
  }, e.col);
}