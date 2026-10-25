function p$1() {
  if (w_a) return pfi;
  w_a = !0;
  try {
    const t = globalThis.trustedTypes;
    t?.createPolicy && (pfi = t.createPolicy("shikiWorkerFactory", {
      createScriptURL: e => e
    }));
  } catch {
    pfi = null;
  }
  return pfi;
}
function m$1() {
  if (hfi !== null) return hfi;
  if (!s$t || s$t === k_a) return null;
  try {
    const t = new Blob([s$t], {
      type: "application/javascript"
    });
    return hfi = URL.createObjectURL(t), hfi;
  } catch (t) {
    return console.error("[@anysphere/ui] Failed to create Shiki worker blob URL:", t), null;
  }
}
function zHh() {
  const t = m$1();
  return t ? () => {
    try {
      const e = p$1(),
        n = e ? e.createScriptURL(t) : t;
      return new Worker(n, {
        type: "module"
      });
    } catch (e) {
      throw new Error(`[@anysphere/ui] Failed to create Shiki worker: ${e instanceof Error ? e.message : String(e)}`);
    }
  } : null;
}
function dfi() {
  return !!s$t && s$t !== k_a;
}
function VHh() {
  return C_a === void 0 && (C_a = zHh()), C_a;
}
var k_a,
  hfi,
  pfi,
  w_a,
  C_a,
  T_a = L({
    "shiki-worker-factory.js"() {
      "use strict";

      E(), qHh(), k_a = "__SHIKI_WORKER_CODE_PLACEHOLDER__", hfi = null, pfi = null, w_a = !1;
    }
  });
function VFr(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function f$1(t) {
  return `<span>${VFr(t)}</span>`;
}
function g$1(t) {
  const e = t.match(/<code[^>]*>([\s\S]*)<\/code>/);
  if (!e) return t;
  const n = e[1],
    i = n.match(/<span class="line"[^>]*>/);
  if (!i) return n;
  const r = i.index + i[0].length,
    s = n.lastIndexOf("</span>");
  return s === -1 || s <= r ? n : n.slice(r, s);
}
var KHh = L({
  "html-utils.js"() {
    "use strict";

    E();
  }
});
function YHh(t) {
  return dfi() ? t.length > JHh ? {
    kind: "unsupported",
    reason: "code-over-limit"
  } : eWh : {
    kind: "unsupported",
    reason: "worker-unavailable"
  };
}
function o$t() {
  return a$t || (a$t = new E_a()), a$t;
}
function v$1() {
  a$t && (a$t.dispose(), a$t = null);
}
var XHh,
  QHh,
  Ohe,
  ZHh,
  JHh,
  eWh,
  tWh,
  E_a,
  a$t,
  KFr = L({
    "shiki-worker-pool.js"() {
      "use strict";

      E(), srt(), KHh(), Yjt(), T_a(), XHh = Object.defineProperty, QHh = (t, e, n) => e in t ? XHh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, Ohe = (t, e, n) => QHh(t, typeof e != "symbol" ? e + "" : e, n), ZHh = 1e4, JHh = 3e4, eWh = {
        kind: "supported"
      }, tWh = class {
        constructor(t, e) {
          Ohe(this, "worker"), Ohe(this, "pending", new Map()), Ohe(this, "grammars", new Set()), Ohe(this, "tokenizedLanguages", new Set()), Ohe(this, "_busy", !1), Ohe(this, "_disposed", !1), Ohe(this, "deadline", null), Ohe(this, "onIdle"), Ohe(this, "onError"), this.worker = t, this.onIdle = e.onIdle, this.onError = e.onError, this.worker.onmessage = n => {
            this.handleMessage(n.data);
          }, this.worker.onerror = n => {
            console.error("Shiki worker error:", n), this.rejectAll(new Error("Worker error")), this.onError(this);
          };
        }
        get busy() {
          return this._busy;
        }
        hasTokenized(t) {
          return this.tokenizedLanguages.has(t);
        }
        dispatch({
          request: t,
          ...e
        }) {
          this._busy = !0, this.pending.set(t.id, e), this.mirrorLoadedGrammars(), this.worker.postMessage(t), this.deadline = setTimeout(() => {
            this.deadline = null, this.rejectAll(new Error("Shiki worker unresponsive")), this.onError(this);
          }, ZHh);
        }
        mirrorLoadedGrammars() {
          for (const t of R71()) {
            if (this.grammars.has(t)) continue;
            const e = tFr(t);
            if (e === void 0) continue;
            this.grammars.add(t);
            const n = {
              type: "loadGrammar",
              grammar: e
            };
            this.worker.postMessage(n);
          }
        }
        dispose() {
          this._disposed || (this._disposed = !0, this.rejectAll(new Error("Worker disposed")), this.worker.terminate());
        }
        rejectAll(t) {
          this.clearDeadline();
          for (const [, e] of this.pending) e.reject(t);
          this.pending.clear(), this._busy = !1;
        }
        clearDeadline() {
          this.deadline !== null && (clearTimeout(this.deadline), this.deadline = null);
        }
        handleMessage(t) {
          if (!this._disposed) switch (t.type) {
            case "tokenized":
              this.resolvePending(t.id, t.html);
              break;
            case "tokenizedLines":
              this.resolvePending(t.id, t.htmlLines);
              break;
            case "tokenizedStructured":
              this.resolvePending(t.id, t.tokens);
              break;
            case "error":
              {
                const e = this.pending.get(t.id);
                e && (e.reject(new Error(t.message)), this.pending.delete(t.id)), this.markIdle();
                break;
              }
          }
        }
        resolvePending(t, e) {
          const n = this.pending.get(t);
          n && (this.tokenizedLanguages.add(n.language), n.resolve(e), this.pending.delete(t)), this.markIdle();
        }
        markIdle() {
          this.clearDeadline(), this._busy = !1, this.onIdle();
        }
      }, E_a = class {
        constructor(t = {}) {
          Ohe(this, "workers", []), Ohe(this, "requestQueue", []), Ohe(this, "requestIdCounter", 0), Ohe(this, "maxWorkers"), Ohe(this, "disposed", !1), this.maxWorkers = t.maxWorkers ?? Math.min(navigator.hardwareConcurrency ?? 4, 2), this.initFirstWorker();
        }
        initFirstWorker() {
          if (!dfi()) return;
          const t = this.createManagedWorker();
          t && this.workers.push(t);
        }
        createManagedWorker() {
          const t = VHh();
          if (!t) return null;
          const e = t();
          return new tWh(e, {
            onIdle: () => this.processQueue(),
            onError: n => this.handleManagedWorkerError(n)
          });
        }
        handleManagedWorkerError(t) {
          const e = this.workers.indexOf(t);
          e !== -1 && this.workers.splice(e, 1), t.dispose(), this.processQueue();
        }
        workerFor(t) {
          const e = this.workers.filter(i => i.hasTokenized(t));
          if (e.length > 0) return e.find(i => !i.busy) ?? null;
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
          const t = [];
          for (const e of this.requestQueue) {
            const n = this.workerFor(e.language);
            n ? n.dispatch(e) : t.push(e);
          }
          this.requestQueue = t;
        }
        get available() {
          return dfi();
        }
        get workerCount() {
          return this.workers.length;
        }
        async enqueue(t, e) {
          if (await Kjt(t), this.disposed) throw new Error("Pool disposed");
          return new Promise((n, i) => {
            this.requestQueue.push({
              request: e(++this.requestIdCounter),
              language: lrt(t) ?? t,
              resolve: r => n(r),
              reject: i
            }), this.processQueue();
          });
        }
        async tokenize(t, e) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(e, n => ({
            type: "tokenize",
            id: n,
            code: t,
            lang: e
          })) : VFr(t);
        }
        async tokenizeLines(t, e) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(e, n => ({
            type: "tokenizeLines",
            id: n,
            lines: t,
            lang: e
          })) : t.map(VFr);
        }
        async tokenizeStructured(t, e) {
          if (this.disposed) throw new Error("Pool disposed");
          return YHh(t).kind === "unsupported" ? rrt(t) : this.enqueue(e, n => ({
            type: "tokenizeStructured",
            id: n,
            code: t,
            lang: e
          }));
        }
        dispose() {
          this.disposed = !0;
          for (const {
            reject: t
          } of this.requestQueue) t(new Error("Pool disposed"));
          this.requestQueue = [];
          for (const t of this.workers) t.dispose();
          this.workers = [];
        }
      }, a$t = null;
    }
  }),
  nWh,
  iWh,
  _$1 = L({
    "shiki-code-tokenizer.js"() {
      "use strict";

      E(), Yjt(), y_a(), qFr(), GHh(), T_a(), KFr(), nWh = {
        support: YHh,
        tokenize: (t, e) => o$t().tokenizeStructured(t, e)
      }, iWh = {
        languageStatus(t) {
          const e = lrt(t);
          return e === void 0 ? "no-grammar" : tFr(e) === void 0 ? "unloaded" : "loaded";
        },
        loadLanguage: Kjt,
        onDidLoadLanguage: OUh,
        tokenizeSync: i$t,
        createIncrementalTokenizer: t => new zFr(t),
        warmup: {
          isWarm: o$1,
          warm: a$1
        },
        get offThread() {
          return dfi() ? nWh : void 0;
        },
        cache: {
          read: HHh,
          write: d$1
        }
      };
    }
  });
import { jsx as b$1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rWh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as y$1, useContext as S$1, useSyncExternalStore as k$1 } from "./react-runtime/react/esm-index-production.js";
function sWh(t) {
  const e = rWh(3),
    {
      tokenizer: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = b$1(x_a, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function I_a() {
  return S$1(x_a);
}
function oWh(t, e, n) {
  const i = rWh(16),
    r = n === void 0 ? !0 : n;
  let s;
  i[0] !== r || i[1] !== e || i[2] !== t ? (s = p => {
    if (!r) return w$1;
    const f = t.onDidLoadLanguage(p);
    return t.loadLanguage(e), f;
  }, i[0] = r, i[1] = e, i[2] = t, i[3] = s) : s = i[3];
  const o = s;
  let a;
  i[4] !== r || i[5] !== e || i[6] !== t ? (a = () => r && t.languageStatus(e) !== "unloaded", i[4] = r, i[5] = e, i[6] = t, i[7] = a) : a = i[7];
  const l = a;
  let c;
  i[8] !== r || i[9] !== e || i[10] !== t ? (c = () => r && t.languageStatus(e) === "no-grammar", i[8] = r, i[9] = e, i[10] = t, i[11] = c) : c = i[11];
  const d = k$1(o, l, c);
  let h;
  return i[12] !== e || i[13] !== d || i[14] !== t ? (h = d ? p => t.tokenizeSync(p, e) : rrt, i[12] = e, i[13] = d, i[14] = t, i[15] = h) : h = i[15], h;
}
function w$1() {}
var x_a,
  A_a = L({
    "CodeTokenizerProvider.js"() {
      "use strict";

      E(), _$1(), srt(), x_a = y$1(iWh);
    }
  });
function C$1({
  tokenization: t,
  sync: e,
  asyncDebounceMs: n,
  offThreadOnly: i = !1
}) {
  const r = t ?? (e === !1 ? {
    kind: "worker",
    debounceMs: n ?? 0,
    onRefusal: "plain"
  } : hrt);
  return !i || r.kind === "worker" ? r : r.kind === "inline-when-warm" ? {
    ...r,
    scheduleWarmup: null
  } : {
    kind: "inline-when-warm",
    scheduleWarmup: null
  };
}
function YFr(t, e) {
  return t !== null && t.code === e.code && t.language === e.language;
}
function T$1({
  requested: t,
  support: e,
  rejected: n,
  coldRequest: i,
  tokenizerWarm: r,
  cached: s,
  request: o
}) {
  if (t.kind === "inline") return hrt;
  if (t.kind === "inline-when-warm") {
    const a = t.scheduleWarmup === null;
    return s !== void 0 ? {
      kind: "cached",
      tokens: s
    } : P_a(n, o) ? hrt : YFr(i, o) ? R_a : e.kind === "unsupported" || r && !a ? hrt : R_a;
  }
  return e.kind === "unsupported" && e.reason === "worker-unavailable" ? hrt : t.onRefusal === "plain" ? t : e.kind === "unsupported" || P_a(n, o) ? hrt : t;
}
var hrt,
  R_a,
  P_a,
  E$1 = L({
    "default-code-tokenization.js"() {
      "use strict";

      E(), hrt = {
        kind: "inline"
      }, R_a = {
        kind: "worker",
        debounceMs: 0,
        onRefusal: "inline"
      }, P_a = YFr;
    }
  });
function aWh(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function I$1({
  lineCount: t,
  linePitchPx: e,
  blockTopPx: n,
  viewportTopPx: i,
  viewportBottomPx: r
}) {
  if (!(e > 0) || t <= 0) return {
    start: 0,
    end: Math.max(t, 0)
  };
  const s = Math.floor((i - n) / e),
    o = Math.ceil((r - n) / e),
    a = cWh,
    l = aWh(Math.floor((s - M_a) / a) * a, 0, t),
    c = aWh(Math.ceil((o + M_a) / a) * a, 0, t);
  return l < c ? {
    start: l,
    end: c
  } : mfi;
}
function x$1(t, e) {
  return t.start === e.start && t.end === e.end;
}
var lWh,
  M_a,
  cWh,
  mfi,
  uWh = L({
    "line-window.js"() {
      "use strict";

      E(), lWh = 100, M_a = 8, cWh = 8, mfi = {
        start: 0,
        end: 0
      };
    }
  });
import { flushSync as A$1 } from "./react-runtime/react-dom/esm-index-production.js";
function R$1(t) {
  if (typeof document < "u" && document.visibilityState === "hidden" || typeof requestAnimationFrame != "function") {
    const i = setTimeout(t, 0);
    return () => clearTimeout(i);
  }
  const n = requestAnimationFrame(() => t());
  return () => cancelAnimationFrame(n);
}
function D_a(t) {
  let e = !1,
    n = () => {};
  const i = () => {
    n = R$1(() => {
      e || t() && i();
    });
  };
  return i(), () => {
    e = !0, n();
  };
}
function P$1(t) {
  let e = dWh;
  const n = [];
  for (; prt.length > 0;) {
    const r = prt[0];
    if (n.length > 0 && r.lines > e) break;
    prt.shift(), e -= r.lines, n.push(r);
  }
  A$1(() => {
    for (const r of n) r.apply();
  });
  const i = prt.length > 0;
  return i || (t.drained = !0, Rkt === t && (Rkt = null)), i;
}
function M$1(t) {
  const e = {
    cancel: () => {},
    drained: !1
  };
  Rkt = e;
  const n = t(() => P$1(e));
  e.drained || (e.cancel = n);
}
function D$1(t, e = D_a) {
  return prt.push(t), Rkt === null && M$1(e), () => {
    const n = prt.indexOf(t);
    n < 0 || (prt.splice(n, 1), prt.length === 0 && Rkt !== null && (Rkt.cancel(), Rkt = null));
  };
}
var dWh,
  prt,
  Rkt,
  N$1 = L({
    "token-apply-queue.js"() {
      "use strict";

      E(), dWh = 400, prt = [], Rkt = null;
    }
  });
import { c as L$1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as O$1, useLayoutEffect as F$1 } from "./react-runtime/react/esm-index-production.js";
import { flushSync as B$1 } from "./react-runtime/react-dom/esm-index-production.js";
function U$1(t) {
  const e = L$1(11),
    {
      contentRef: n,
      viewport: i,
      lineCount: r,
      enabled: s
    } = t,
    [o, a] = O$1(mfi);
  let l, c;
  if (e[0] !== n || e[1] !== s || e[2] !== r || e[3] !== i ? (l = () => {
    if (!s || i == null) return;
    const p = n.current;
    if (p == null) return;
    const f = () => {
        const y = p.getBoundingClientRect(),
          S = i.getBoundingClientRect();
        return I$1({
          lineCount: r,
          linePitchPx: y.height / r,
          blockTopPx: y.top,
          viewportTopPx: S.top,
          viewportBottomPx: S.bottom
        });
      },
      g = y => {
        a(S => x$1(S, y) ? S : y);
      };
    g(f());
    const _ = () => {
      B$1(() => g(f()));
    };
    i.addEventListener("scroll", _, {
      passive: !0
    });
    const b = typeof ResizeObserver == "function" ? new ResizeObserver(_) : null;
    b?.observe(i);
    for (const y of i.children) b?.observe(y);
    return () => {
      i.removeEventListener("scroll", _), b?.disconnect();
    };
  }, c = [n, s, i, r], e[0] = n, e[1] = s, e[2] = r, e[3] = i, e[4] = l, e[5] = c) : (l = e[4], c = e[5]), F$1(l, c), !s) {
    let p;
    return e[6] !== r ? (p = {
      start: 0,
      end: r
    }, e[6] = r, e[7] = p) : p = e[7], p;
  }
  if (i == null) return mfi;
  const u = Math.min(o.start, r),
    d = Math.min(o.end, r);
  let h;
  return e[8] !== d || e[9] !== u ? (h = u < d ? {
    start: u,
    end: d
  } : mfi, e[8] = d, e[9] = u, e[10] = h) : h = e[10], h;
}
var j$1 = L({
    "use-line-window.js"() {
      "use strict";

      E(), uWh();
    }
  }),
  N_a = {};
fa(N_a, {
  DefaultCode: () => B_a,
  defaultCodeContentStyleForProps: () => mWh,
  defaultCodeIndentGuideStyleForProps: () => _Wh,
  defaultCodeLineContentStyleForProps: () => vWh,
  defaultCodeLineNumberStyleForProps: () => gWh,
  defaultCodeLineStyleForProps: () => fWh,
  defaultCodeRootStyleForProps: () => pWh
});
import { jsx as l$t, jsxs as L_a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hWh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as $$1, useRef as ffi, useState as gfi, useEffect as c$t } from "./react-runtime/react/esm-index-production.js";
function pWh() {
  return yWh.base;
}
function mWh(t) {
  return [U_a.base, t ? U_a.wordWrap : null];
}
function fWh(t) {
  return [j_a.base, t ? j_a.highlighted : null];
}
function gWh(t) {
  return [$_a.base, t ? $_a.highlighted : null];
}
function vWh(t) {
  return [H_a.base, t ? H_a.wordWrap : null];
}
function _Wh() {
  return SWh.base;
}
function H$1(t, e) {
  return t.offThread?.support(e) ?? kWh;
}
function W$1(t, e) {
  if (t.length === 0) return 0;
  const n = t[0];
  if (!n.content) return 0;
  let i = 0;
  for (const r of n.content) if (r === " ") i++;else if (r === "	") i += e;else break;
  return Math.floor(i / e);
}
function G$1(t) {
  return t.every(e => !e.content.trim());
}
function O_a({
  start: t,
  end: e
}) {
  const n = [];
  for (let i = t; i < e; i++) n.push(i + 1);
  return n;
}
function F_a({
  prefixTokenizer: t,
  language: e,
  code: n,
  targetLineCount: i
}) {
  const r = performance.now() + CWh;
  let s = t.tokenizedLineCount(e, n);
  for (; s < i;) {
    t.tokenizeLines(e, n, [i], {
      budgetChars: TWh
    });
    const o = t.tokenizedLineCount(e, n);
    if (o === s) return !1;
    if (s = o, performance.now() >= r) break;
  }
  return s < i;
}
function bWh({
  prefixTokenizer: t,
  language: e,
  code: n,
  start: i,
  end: r
}) {
  return t.tokenizeLines(e, n, O_a({
    start: i,
    end: r
  }), {
    budgetChars: 0
  });
}
function B_a(t) {
  const e = hWh(165),
    {
      code: n,
      language: i,
      startLine: r,
      showLineNumbers: s,
      showIndentGuides: o,
      highlightLines: a,
      tabSize: l,
      className: c,
      style: u,
      tokens: d,
      sync: h,
      asyncDebounceMs: p,
      tokenization: f,
      wordWrap: g,
      loading: _,
      viewport: b,
      tokenizeAhead: y
    } = t,
    S = i === void 0 ? "plaintext" : i,
    k = r === void 0 ? 1 : r,
    w = s === void 0 ? !1 : s,
    T = o === void 0 ? !0 : o,
    I = l === void 0 ? 4 : l,
    A = g === void 0 ? !1 : g,
    P = _ === void 0 ? !1 : _,
    M = y === void 0 ? !1 : y,
    N = I_a(),
    O = ffi(null);
  let U;
  e[0] !== N ? (U = N.createIncrementalTokenizer({
    maxCachedTexts: 1
  }), e[0] = N, e[1] = U) : U = e[1];
  const j = U,
    [$, H] = gfi(null),
    W = N.offThread?.exclusive === !0,
    z = C$1({
      tokenization: f,
      sync: h,
      asyncDebounceMs: p,
      offThreadOnly: W
    }),
    K = z.kind === "inline-when-warm",
    G = z.kind === "inline-when-warm" ? z.scheduleWarmup : void 0,
    Y = z.kind === "inline-when-warm" ? z.scheduleApply : void 0,
    Q = ffi(G),
    X = ffi(Y);
  c$t(() => {
    Q.current = G, X.current = Y;
  }, [G, Y]);
  const ee = ffi(null),
    te = ffi(null);
  let ie, re;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (ie = () => () => {
    ee.current?.(), ee.current = null, te.current?.dequeue(), te.current = null;
  }, re = [], e[2] = ie, e[3] = re) : (ie = e[2], re = e[3]), c$t(ie, re);
  const [se, oe] = gfi(null),
    le = {
      code: n,
      language: S
    },
    ce = T$1({
      requested: z,
      support: H$1(N, n),
      rejected: $,
      coldRequest: se,
      tokenizerWarm: N.warmup?.isWarm(S) ?? !0,
      cached: K ? N.cache?.read(n, S) : void 0,
      request: le
    });
  K && ce.kind === "worker" && !YFr(se, le) && oe(le);
  const ae = !d && !P && ce.kind === "inline",
    de = oWh(N, S, ae);
  let ue;
  e[4] !== n ? (ue = rrt(n), e[4] = n, e[5] = ue) : ue = e[5];
  const pe = ue,
    me = b !== void 0 && !A && (d ?? pe).length >= lWh;
  let fe;
  e[6] !== n || e[7] !== me || e[8] !== de || e[9] !== ae ? (fe = ae && !me ? de(n) : null, e[6] = n, e[7] = me, e[8] = de, e[9] = ae, e[10] = fe) : fe = e[10];
  const be = fe,
    ge = ce.kind === "cached" ? ce.tokens : null;
  let _e, Ee;
  e[11] !== K || e[12] !== n || e[13] !== S || e[14] !== W || e[15] !== be || e[16] !== N ? (_e = () => {
    K && !W && be !== null && N.languageStatus(S) !== "unloaded" && N.cache?.write(n, S, be);
  }, Ee = [K, W, be, n, S, N], e[11] = K, e[12] = n, e[13] = S, e[14] = W, e[15] = be, e[16] = N, e[17] = _e, e[18] = Ee) : (_e = e[17], Ee = e[18]), c$t(_e, Ee);
  const [ye, Te] = gfi(pe),
    [Ce, De] = gfi(pe);
  pe !== Ce && (De(pe), P ? Te(pe) : ce.kind === "worker" ? Te(hi => pe.map((Ai, Ci) => {
    if (Ci >= hi.length) return Ai;
    const un = hi[Ci].map(K$1).join(""),
      Ln = Ai[0]?.content ?? "";
    return un === Ln ? hi[Ci] : un.length > 0 && Ln.startsWith(un) ? [...hi[Ci], {
      content: Ln.slice(un.length),
      col: un.length
    }] : Ai;
  })) : Te(pe));
  const Re = ce.kind === "worker" ? ce.debounceMs : null,
    Me = ce.kind === "worker" && ce.onRefusal === "inline";
  let Fe;
  e[19] !== K || e[20] !== n || e[21] !== Re || e[22] !== d || e[23] !== S || e[24] !== P || e[25] !== Me || e[26] !== X || e[27] !== Q || e[28] !== N.cache || e[29] !== N.offThread || e[30] !== N.warmup ? (Fe = () => {
    const hi = te.current;
    hi !== null && !YFr(hi.request, {
      code: n,
      language: S
    }) && (hi.dequeue(), te.current = null);
    const Ai = N.offThread;
    if (P || d || Re === null || Ai === void 0) return;
    let Ci = !1;
    const un = () => {
      Ai.tokenize(n, S).then(Ln => {
        if (K && N.cache?.write(n, S, Ln), Ci) return;
        if (!K) {
          Te(Ln);
          return;
        }
        ee.current?.(), ee.current = N.warmup?.warm(n, S, Q.current) ?? wWh;
        const Jn = {
          request: {
            code: n,
            language: S
          },
          dequeue: V$1
        };
        te.current?.dequeue(), te.current = Jn, Jn.dequeue = D$1({
          lines: Ln.length,
          apply: () => {
            te.current === Jn && (te.current = null, Te(Ln));
          }
        }, X.current);
      }).catch(() => {
        !Ci && Me && H({
          code: n,
          language: S
        });
      });
    };
    if (Re > 0) {
      const Ln = setTimeout(un, Re);
      return () => {
        Ci = !0, clearTimeout(Ln);
      };
    }
    return un(), () => {
      Ci = !0;
    };
  }, e[19] = K, e[20] = n, e[21] = Re, e[22] = d, e[23] = S, e[24] = P, e[25] = Me, e[26] = X, e[27] = Q, e[28] = N.cache, e[29] = N.offThread, e[30] = N.warmup, e[31] = Fe) : Fe = e[31];
  let we;
  e[32] !== K || e[33] !== n || e[34] !== Re || e[35] !== d || e[36] !== S || e[37] !== P || e[38] !== Me || e[39] !== N ? (we = [P, n, S, N, d, Re, Me, K], e[32] = K, e[33] = n, e[34] = Re, e[35] = d, e[36] = S, e[37] = P, e[38] = Me, e[39] = N, e[40] = we) : we = e[40], c$t(Fe, we);
  const $e = d ?? ge ?? be ?? ye;
  let Le;
  e[41] !== a ? (Le = new Set(a), e[41] = a, e[42] = Le) : Le = e[42];
  const qe = Le,
    Ue = d ?? pe;
  let Pe;
  e: {
    if (!T) {
      Pe = null;
      break e;
    }
    let hi;
    if (e[43] !== Ue || e[44] !== I) {
      let Ai;
      e[46] !== I ? (Ai = Jn => W$1(Jn, I), e[46] = I, e[47] = Ai) : Ai = e[47];
      const Ci = Ue.map(Ai);
      let un;
      e[48] !== Ue ? (un = Ue.map(z$1), e[48] = Ue, e[49] = un) : un = e[49];
      const Ln = un;
      hi = Ue.map((Jn, Pi) => {
        let Mi;
        if (!Ln[Pi]) Mi = Ci[Pi];else {
          let $n = 0;
          for (let Gn = Pi + 1; Gn < Ue.length; Gn++) if (!Ln[Gn]) {
            $n = Ci[Gn];
            break;
          }
          let Nn = 0;
          for (let Gn = Pi - 1; Gn >= 0; Gn--) if (!Ln[Gn]) {
            Nn = Ci[Gn];
            break;
          }
          Mi = Math.min(Nn, $n);
        }
        return Mi > 0 ? Array.from({
          length: Mi
        }, q$1) : W_a;
      }), e[43] = Ue, e[44] = I, e[45] = hi;
    } else hi = e[45];
    Pe = hi;
  }
  const Oe = Pe,
    Je = $e.length;
  let it;
  e[50] !== me || e[51] !== Je || e[52] !== b ? (it = {
    contentRef: O,
    viewport: b,
    lineCount: Je,
    enabled: me
  }, e[50] = me, e[51] = Je, e[52] = b, e[53] = it) : it = e[53];
  const rt = U$1(it),
    nt = me && ae && de !== rrt,
    {
      start: ze,
      end: ct
    } = rt;
  let ht;
  e: {
    if (!nt) {
      ht = null;
      break e;
    }
    if (!K) {
      let Ln;
      e[54] !== n || e[55] !== S || e[56] !== j || e[57] !== ct || e[58] !== ze ? (Ln = j.tokenizeLines(S, n, O_a({
        start: ze,
        end: ct
      })), e[54] = n, e[55] = S, e[56] = j, e[57] = ct, e[58] = ze, e[59] = Ln) : Ln = e[59];
      let Jn;
      e[60] !== Ln ? (Jn = {
        tokens: Ln,
        prefixBehind: !1
      }, e[60] = Ln, e[61] = Jn) : Jn = e[61], ht = Jn;
      break e;
    }
    let hi;
    e[62] !== n || e[63] !== S || e[64] !== j || e[65] !== ct ? (hi = F_a({
      prefixTokenizer: j,
      language: S,
      code: n,
      targetLineCount: ct
    }), e[62] = n, e[63] = S, e[64] = j, e[65] = ct, e[66] = hi) : hi = e[66];
    const Ai = hi;
    let Ci;
    e[67] !== n || e[68] !== S || e[69] !== j || e[70] !== ct || e[71] !== ze ? (Ci = bWh({
      prefixTokenizer: j,
      language: S,
      code: n,
      start: ze,
      end: ct
    }), e[67] = n, e[68] = S, e[69] = j, e[70] = ct, e[71] = ze, e[72] = Ci) : Ci = e[72];
    let un;
    e[73] !== Ai || e[74] !== Ci ? (un = {
      tokens: Ci,
      prefixBehind: Ai
    }, e[73] = Ai, e[74] = Ci, e[75] = un) : un = e[75], ht = un;
  }
  const xe = ht,
    [lt, He] = gfi(null),
    Ne = xe !== null && lt?.rendered === xe ? lt.tokens : null,
    tt = Ne ?? xe?.tokens ?? null,
    ot = xe?.prefixBehind === !0 && Ne === null;
  let gt;
  e[76] !== n || e[77] !== S || e[78] !== ot || e[79] !== j || e[80] !== xe || e[81] !== X || e[82] !== ct || e[83] !== ze ? (gt = () => xe === null || !ot ? void 0 : (X.current ?? D_a)(() => F_a({
    prefixTokenizer: j,
    language: S,
    code: n,
    targetLineCount: ct
  }) ? !0 : (He({
    rendered: xe,
    tokens: bWh({
      prefixTokenizer: j,
      language: S,
      code: n,
      start: ze,
      end: ct
    })
  }), !1)), e[76] = n, e[77] = S, e[78] = ot, e[79] = j, e[80] = xe, e[81] = X, e[82] = ct, e[83] = ze, e[84] = gt) : gt = e[84];
  let pt;
  e[85] !== n || e[86] !== S || e[87] !== ot || e[88] !== j || e[89] !== xe || e[90] !== ct || e[91] !== ze ? (pt = [ot, xe, j, S, n, ze, ct], e[85] = n, e[86] = S, e[87] = ot, e[88] = j, e[89] = xe, e[90] = ct, e[91] = ze, e[92] = pt) : pt = e[92], c$t(gt, pt);
  let mt;
  e[93] !== n || e[94] !== S || e[95] !== Je || e[96] !== j || e[97] !== X || e[98] !== M || e[99] !== nt ? (mt = () => !M || !nt ? void 0 : (X.current ?? D_a)(() => F_a({
    prefixTokenizer: j,
    language: S,
    code: n,
    targetLineCount: Je
  })), e[93] = n, e[94] = S, e[95] = Je, e[96] = j, e[97] = X, e[98] = M, e[99] = nt, e[100] = mt) : mt = e[100];
  let bt;
  e[101] !== n || e[102] !== S || e[103] !== Je || e[104] !== j || e[105] !== M || e[106] !== nt ? (bt = [M, nt, j, S, n, Je], e[101] = n, e[102] = S, e[103] = Je, e[104] = j, e[105] = M, e[106] = nt, e[107] = bt) : bt = e[107], c$t(mt, bt);
  let It;
  e[108] !== K || e[109] !== n || e[110] !== S || e[111] !== Je || e[112] !== j || e[113] !== N.cache || e[114] !== tt ? (It = () => {
    if (!K || tt === null || j.tokenizedLineCount(S, n) < Je) return;
    const hi = j.tokenizeLines(S, n, O_a({
      start: 0,
      end: Je
    }));
    N.cache?.write(n, S, Array.from({
      length: Je
    }, (Ai, Ci) => hi.get(Ci + 1) ?? []));
  }, e[108] = K, e[109] = n, e[110] = S, e[111] = Je, e[112] = j, e[113] = N.cache, e[114] = tt, e[115] = It) : It = e[115];
  let Et;
  e[116] !== K || e[117] !== n || e[118] !== S || e[119] !== Je || e[120] !== j || e[121] !== N || e[122] !== tt ? (Et = [K, tt, j, S, n, Je, N], e[116] = K, e[117] = n, e[118] = S, e[119] = Je, e[120] = j, e[121] = N, e[122] = tt, e[123] = Et) : Et = e[123], c$t(It, Et);
  let Tt;
  e: {
    if (!me) {
      Tt = 0;
      break e;
    }
    let hi = 0;
    if (e[124] !== Ue || e[125] !== hi) {
      for (const Ai of Ue) {
        const Ci = Ai[0]?.content.length ?? 0;
        Ci > hi && (hi = Ci);
      }
      e[124] = Ue, e[125] = hi, e[126] = hi;
    } else hi = e[126];
    Tt = hi;
  }
  const Gt = Tt,
    jt = cia["--cursor-line-height-base"],
    Ft = `calc(${Je} * ${jt})`;
  let Wt;
  e[127] !== c || e[128] !== Ft || e[129] !== u || e[130] !== I ? (Wt = yr({
    rootClass: "ui-default-code",
    stylexStyles: pWh(),
    className: c,
    style: {
      "--ui-default-code-tab-size": String(I),
      minHeight: Ft,
      ...u
    }
  }), e[127] = c, e[128] = Ft, e[129] = u, e[130] = I, e[131] = Wt) : Wt = e[131];
  const nn = Wt;
  let tn;
  e[132] !== A ? (tn = yn(mWh(A)), e[132] = A, e[133] = tn) : tn = e[133];
  const gn = tn,
    Tn = `var(--ui-default-code-line-inset, ${pyn["--cursor-spacing-2-5"]}) + ${pyn["--cursor-spacing-2-5"]}`,
    In = w ? ` + 28px + ${pyn["--cursor-spacing-3"]}` : "";
  let en;
  e[134] !== gn.style || e[135] !== me || e[136] !== In || e[137] !== Gt ? (en = me ? {
    ...gn.style,
    minWidth: `calc(${Gt}ch + ${Tn}${In})`
  } : gn.style, e[134] = gn.style, e[135] = me, e[136] = In, e[137] = Gt, e[138] = en) : en = e[138];
  const wn = en;
  let fn;
  if (e[139] !== qe || e[140] !== Oe || e[141] !== rt.end || e[142] !== rt.start || e[143] !== w || e[144] !== k || e[145] !== I || e[146] !== $e || e[147] !== tt || e[148] !== A) {
    fn = [];
    for (let hi = rt.start; hi < rt.end; hi++) {
      const Ai = k + hi;
      fn.push(l$t(EWh, {
        tokens: tt?.get(hi + 1) ?? $e[hi],
        lineNumber: Ai,
        showLineNumbers: w,
        isHighlighted: qe.has(Ai),
        guides: Oe?.[hi] ?? W_a,
        tabSize: I,
        wordWrap: A
      }, Ai));
    }
    e[139] = qe, e[140] = Oe, e[141] = rt.end, e[142] = rt.start, e[143] = w, e[144] = k, e[145] = I, e[146] = $e, e[147] = tt, e[148] = A, e[149] = fn;
  } else fn = e[149];
  let xn;
  e[150] !== rt.start ? (xn = rt.start > 0 ? l$t("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${rt.start} * ${jt})`
    }
  }) : null, e[150] = rt.start, e[151] = xn) : xn = e[151];
  let di;
  e[152] !== Je || e[153] !== rt.end ? (di = rt.end < Je ? l$t("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${Je - rt.end} * ${jt})`
    }
  }) : null, e[152] = Je, e[153] = rt.end, e[154] = di) : di = e[154];
  let Vn;
  e[155] !== gn.className || e[156] !== wn || e[157] !== fn || e[158] !== xn || e[159] !== di ? (Vn = L_a("div", {
    ref: O,
    className: gn.className,
    style: wn,
    children: [xn, fn, di]
  }), e[155] = gn.className, e[156] = wn, e[157] = fn, e[158] = xn, e[159] = di, e[160] = Vn) : Vn = e[160];
  let Ti;
  return e[161] !== nn.className || e[162] !== nn.style || e[163] !== Vn ? (Ti = l$t("div", {
    className: nn.className,
    style: nn.style,
    children: Vn
  }), e[161] = nn.className, e[162] = nn.style, e[163] = Vn, e[164] = Ti) : Ti = e[164], Ti;
}
function q$1(t, e) {
  return e;
}
function z$1(t) {
  return G$1(t);
}
function V$1() {}
function K$1(t) {
  return t.content;
}
function Y$1(t) {
  return l$t("span", {
    className: t.className,
    style: {
      color: t.color,
      ...x5r(t.fontStyle)
    },
    children: t.content
  }, t.col);
}