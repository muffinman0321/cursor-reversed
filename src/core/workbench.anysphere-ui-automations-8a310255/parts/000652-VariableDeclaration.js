var P5r,
  nzt,
  j5r,
  X9i = Te({
    "shiki-incremental-tokenizer.ts"() {
      "use strict";

      bDt(), N5r(), i(R5r, "splitIntoLines"), i(M5r, "chunkEndIndex"), i(tzt, "stateKey"), P5r = 8, nzt = class {
        constructor(e) {
          this.cache = new Map(), this.maxCachedTexts = Math.max(1, e?.maxCachedTexts ?? P5r), this.tokenizeChunk = e?.tokenizeChunk ?? $5r;
        }
        tokenizeLines(e, a, s, l) {
          const u = new Map();
          if (s.length === 0) return u;
          const p = this.getState(e, a);
          let m = 0;
          for (const b of s) b > m && (m = b);
          this.advanceTo(e, p, m, l?.budgetChars);
          for (const b of s) {
            const g = b - 1;
            if (g < 0) continue;
            const _ = p.tokensByLine[g];
            u.set(b, _ ?? [{
              content: p.lines[g] ?? "",
              col: 0
            }]);
          }
          return u;
        }
        advanceTo(e, a, s, l) {
          const u = Math.min(s, a.lines.length);
          let p = l ?? Number.POSITIVE_INFINITY,
            m = !1;
          for (; a.nextLineIndex < u && p > 0;) {
            const b = M5r(a, u, Math.min(p, SMe)),
              g = a.lines.slice(a.nextLineIndex, b).join(`
`);
            if (m && g.length > p) return;
            const _ = this.tokenizeChunk(g, e, a.grammarState);
            if (_ === void 0) return;
            p -= g.length, m = !0;
            const {
              tokens: k,
              grammarState: x
            } = _;
            for (let C = 0; C < k.length; C++) a.tokensByLine[a.nextLineIndex + C] = k[C];
            if (x !== void 0 && (a.grammarState = x), k.length === 0) break;
            a.nextLineIndex += k.length;
          }
        }
        tokenizedLineCount(e, a) {
          const s = this.latestState(e, a);
          return s !== void 0 ? s.nextLineIndex : this.cache.get(tzt(e, a))?.nextLineIndex ?? 0;
        }
        latestState(e, a) {
          const s = this.latest;
          return s !== void 0 && s.text === a && s.language === e ? s.state : void 0;
        }
        getState(e, a) {
          const s = this.latestState(e, a);
          if (s !== void 0) return s;
          const l = tzt(e, a),
            u = this.cache.get(l);
          if (u) return this.cache.delete(l), this.cache.set(l, u), this.latest = {
            language: e,
            text: a,
            state: u
          }, u;
          const p = R5r(a),
            m = {
              lines: p,
              tokensByLine: new Array(p.length),
              grammarState: void 0,
              nextLineIndex: 0
            };
          for (this.cache.set(l, m), this.latest = {
            language: e,
            text: a,
            state: m
          }; this.cache.size > this.maxCachedTexts;) {
            const b = this.cache.keys().next().value;
            if (b === void 0) break;
            this.cache.delete(b);
          }
          return m;
        }
      }, i(nzt, "IncrementalShikiTokenizer"), j5r = nzt;
    }
  });
function rzt(r, e) {
  return `${pDt.name}\0${o$(e) ?? e}\0${r}`;
}
function L5r(r, e) {
  const a = rzt(r, e),
    s = e8.get(a);
  if (s !== void 0) return e8.delete(a), e8.set(a, s), s.tokens;
}
function D5r(r, e, a) {
  const s = r.length;
  if (s > izt) return;
  const l = rzt(r, e),
    u = e8.get(l);
  for (u !== void 0 && (e8.delete(l), ige -= u.chars), e8.set(l, {
    tokens: a,
    chars: s
  }), ige += s; e8.size > F5r || ige > izt;) {
    const p = e8.entries().next().value;
    if (p === void 0) break;
    e8.delete(p[0]), ige -= p[1].chars;
  }
}
var F5r,
  izt,
  e8,
  ige,
  Y9i = Te({
    "shiki-token-cache.ts"() {
      "use strict";

      O2r(), zMe(), F5r = 256, izt = 512 * 1024, e8 = new Map(), ige = 0, i(rzt, "keyFor"), i(L5r, "readCachedTokens"), i(D5r, "cacheTokens");
    }
  });
function O5r() {
  if (azt) return sge;
  azt = !0;
  try {
    const r = globalThis.trustedTypes;
    r?.createPolicy && (sge = r.createPolicy("shikiWorkerFactory", {
      createScriptURL: i(e => e, "createScriptURL")
    }));
  } catch {
    sge = null;
  }
  return sge;
}
function z5r() {
  if (oge !== null) return oge;
  if (!uQ || uQ === RPe) return null;
  try {
    const r = new Blob([uQ], {
      type: "application/javascript"
    });
    return oge = URL.createObjectURL(r), oge;
  } catch (r) {
    return console.error("[@anysphere/ui] Failed to create Shiki worker blob URL:", r), null;
  }
}
function B5r() {
  const r = z5r();
  return r ? () => {
    try {
      const e = O5r(),
        a = e ? e.createScriptURL(r) : r;
      return new Worker(a, {
        type: "module"
      });
    } catch (e) {
      throw new Error(`[@anysphere/ui] Failed to create Shiki worker: ${e instanceof Error ? e.message : String(e)}`);
    }
  } : null;
}
function age() {
  return !!uQ && uQ !== RPe;
}
function q5r() {
  return ozt === void 0 && (ozt = B5r()), ozt;
}
var RPe,
  uQ,
  oge,
  sge,
  azt,
  ozt,
  U5r = Te({
    "shiki-worker-factory.ts"() {
      "use strict";

      RPe = "__SHIKI_WORKER_CODE_PLACEHOLDER__", uQ = RPe, oge = null, sge = null, azt = !1, i(O5r, "getTrustedTypesPolicy"), i(z5r, "getWorkerBlobUrl"), i(B5r, "createShikiWorkerFactory"), i(age, "isShikiWorkerAvailable"), i(q5r, "getDefaultShikiWorkerFactory");
    }
  });
function szt(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
var J9i = Te({
  "html-utils.ts"() {
    "use strict";

    i(szt, "escapeHtml");
  }
});
function czt(r) {
  return age() ? r.length > H5r ? {
    kind: "unsupported",
    reason: "code-over-limit"
  } : V5r : {
    kind: "unsupported",
    reason: "worker-unavailable"
  };
}
function G5r() {
  return MPe || (MPe = new K5r()), MPe;
}
var W5r,
  H5r,
  V5r,
  lzt,
  Z5r,
  uzt,
  K5r,
  MPe,
  Q9i = Te({
    "shiki-worker-pool.ts"() {
      "use strict";

      VB(), J9i(), zMe(), U5r(), W5r = 1e4, H5r = 3e4, V5r = {
        kind: "supported"
      }, i(czt, "structuredWorkerSupport"), lzt = class {
        constructor(e, a) {
          this.pending = new Map(), this.grammars = new Set(), this.tokenizedLanguages = new Set(), this._busy = !1, this._disposed = !1, this.deadline = null, this.worker = e, this.onIdle = a.onIdle, this.onError = a.onError, this.worker.onmessage = s => {
            this.handleMessage(s.data);
          }, this.worker.onerror = s => {
            console.error("Shiki worker error:", s), this.rejectAll(new Error("Worker error")), this.onError(this);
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
          ...a
        }) {
          this._busy = !0, this.pending.set(e.id, a), this.mirrorLoadedGrammars(), this.worker.postMessage(e), this.deadline = setTimeout(() => {
            this.deadline = null, this.rejectAll(new Error("Shiki worker unresponsive")), this.onError(this);
          }, W5r);
        }
        mirrorLoadedGrammars() {
          for (const e of Qkr()) {
            if (this.grammars.has(e)) continue;
            const a = FMe(e);
            if (a === void 0) continue;
            this.grammars.add(e);
            const s = {
              type: "loadGrammar",
              grammar: a
            };
            this.worker.postMessage(s);
          }
        }
        dispose() {
          this._disposed || (this._disposed = !0, this.rejectAll(new Error("Worker disposed")), this.worker.terminate());
        }
        rejectAll(e) {
          this.clearDeadline();
          for (const [, a] of this.pending) a.reject(e);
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
                const a = this.pending.get(e.id);
                a && (a.reject(new Error(e.message)), this.pending.delete(e.id)), this.markIdle();
                break;
              }
          }
        }
        resolvePending(e, a) {
          const s = this.pending.get(e);
          s && (this.tokenizedLanguages.add(s.language), s.resolve(a), this.pending.delete(e)), this.markIdle();
        }
        markIdle() {
          this.clearDeadline(), this._busy = !1, this.onIdle();
        }
      }, i(lzt, "ShikiManagedWorker"), Z5r = lzt, uzt = class {
        constructor(e = {}) {
          this.workers = [], this.requestQueue = [], this.requestIdCounter = 0, this.disposed = !1, this.maxWorkers = e.maxWorkers ?? Math.min(navigator.hardwareConcurrency ?? 4, 2), this.initFirstWorker();
        }
        initFirstWorker() {
          if (!age()) return;
          const e = this.createManagedWorker();
          e && this.workers.push(e);
        }
        createManagedWorker() {
          const e = q5r();
          if (!e) return null;
          const a = e();
          return new Z5r(a, {
            onIdle: i(() => this.processQueue(), "onIdle"),
            onError: i(s => this.handleManagedWorkerError(s), "onError")
          });
        }
        handleManagedWorkerError(e) {
          const a = this.workers.indexOf(e);
          a !== -1 && this.workers.splice(a, 1), e.dispose(), this.processQueue();
        }
        workerFor(e) {
          const a = this.workers.filter(l => l.hasTokenized(e));
          if (a.length > 0) return a.find(l => !l.busy) ?? null;
          const s = this.workers.find(l => !l.busy);
          if (s) return s;
          if (this.workers.length < this.maxWorkers) {
            const l = this.createManagedWorker();
            if (l) return this.workers.push(l), l;
          }
          return null;
        }
        processQueue() {
          if (this.disposed) return;
          const e = [];
          for (const a of this.requestQueue) {
            const s = this.workerFor(a.language);
            s ? s.dispatch(a) : e.push(a);
          }
          this.requestQueue = e;
        }
        get available() {
          return age();
        }
        get workerCount() {
          return this.workers.length;
        }
        async enqueue(e, a) {
          if (await OMe(e), this.disposed) throw new Error("Pool disposed");
          return new Promise((s, l) => {
            this.requestQueue.push({
              request: a(++this.requestIdCounter),
              language: o$(e) ?? e,
              resolve: i(u => s(u), "resolve"),
              reject: l
            }), this.processQueue();
          });
        }
        async tokenize(e, a) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(a, s => ({
            type: "tokenize",
            id: s,
            code: e,
            lang: a
          })) : szt(e);
        }
        async tokenizeLines(e, a) {
          if (this.disposed) throw new Error("Pool disposed");
          return this.available ? this.enqueue(a, s => ({
            type: "tokenizeLines",
            id: s,
            lines: e,
            lang: a
          })) : e.map(szt);
        }
        async tokenizeStructured(e, a) {
          if (this.disposed) throw new Error("Pool disposed");
          return czt(e).kind === "unsupported" ? xP(e) : this.enqueue(a, s => ({
            type: "tokenizeStructured",
            id: s,
            code: e,
            lang: a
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
      }, i(uzt, "ShikiWorkerPool"), K5r = uzt, MPe = null, i(G5r, "getDefaultShikiWorkerPool");
    }
  }),
  X5r,
  Y5r,
  eSi = Te({
    "shiki-code-tokenizer.ts"() {
      "use strict";

      zMe(), X9i(), N5r(), Y9i(), U5r(), Q9i(), X5r = {
        support: czt,
        tokenize: i((r, e) => G5r().tokenizeStructured(r, e), "tokenize")
      }, Y5r = {
        languageStatus(r) {
          const e = o$(r);
          return e === void 0 ? "no-grammar" : FMe(e) === void 0 ? "unloaded" : "loaded";
        },
        loadLanguage: OMe,
        onDidLoadLanguage: e3r,
        tokenizeSync: ezt,
        createIncrementalTokenizer: i(r => new j5r(r), "createIncrementalTokenizer"),
        warmup: {
          isWarm: A5r,
          warm: T5r
        },
        get offThread() {
          return age() ? X5r : void 0;
        },
        cache: {
          read: L5r,
          write: D5r
        }
      };
    }
  });
function PPe() {
  return Ifi(Q5r);
}
function dzt(r, e, a) {
  const s = Tfi(16),
    l = a === void 0 ? !0 : a;
  let u;
  s[0] !== l || s[1] !== e || s[2] !== r ? (u = i(C => {
    if (!l) return J5r;
    const E = r.onDidLoadLanguage(C);
    return r.loadLanguage(e), E;
  }, "t1"), s[0] = l, s[1] = e, s[2] = r, s[3] = u) : u = s[3];
  const p = u;
  let m;
  s[4] !== l || s[5] !== e || s[6] !== r ? (m = i(() => l && r.languageStatus(e) !== "unloaded", "t2"), s[4] = l, s[5] = e, s[6] = r, s[7] = m) : m = s[7];
  const b = m;
  let g;
  s[8] !== l || s[9] !== e || s[10] !== r ? (g = i(() => l && r.languageStatus(e) === "no-grammar", "t3"), s[8] = l, s[9] = e, s[10] = r, s[11] = g) : g = s[11];
  const k = Nfi(p, b, g);
  let x;
  return s[12] !== e || s[13] !== k || s[14] !== r ? (x = k ? C => r.tokenizeSync(C, e) : xP, s[12] = e, s[13] = k, s[14] = r, s[15] = x) : x = s[15], x;
}
function J5r() {}
var Q5r,
  eCr = Te({
    "CodeTokenizerProvider.tsx"() {
      "use strict";

      eSi(), VB(), Q5r = $fi(Y5r), i(PPe, "useCodeTokenizer"), i(dzt, "useSyncCodeTokenize"), i(J5r, "_temp");
    }
  });
function tCr({
  tokenization: r,
  sync: e,
  asyncDebounceMs: a,
  offThreadOnly: s = !1
}) {
  const l = r ?? (e === !1 ? {
    kind: "worker",
    debounceMs: a ?? 0,
    onRefusal: "plain"
  } : u$);
  return !s || l.kind === "worker" ? l : l.kind === "inline-when-warm" ? {
    ...l,
    scheduleWarmup: null
  } : {
    kind: "inline-when-warm",
    scheduleWarmup: null
  };
}
function cge(r, e) {
  return r !== null && r.code === e.code && r.language === e.language;
}
function nCr({
  requested: r,
  support: e,
  rejected: a,
  coldRequest: s,
  tokenizerWarm: l,
  cached: u,
  request: p
}) {
  if (r.kind === "inline") return u$;
  if (r.kind === "inline-when-warm") {
    const m = r.scheduleWarmup === null;
    return u !== void 0 ? {
      kind: "cached",
      tokens: u
    } : mzt(a, p) ? u$ : cge(s, p) ? pzt : e.kind === "unsupported" || l && !m ? u$ : pzt;
  }
  return e.kind === "unsupported" && e.reason === "worker-unavailable" ? u$ : r.onRefusal === "plain" ? r : e.kind === "unsupported" || mzt(a, p) ? u$ : r;
}
var u$,
  pzt,
  mzt,
  tSi = Te({
    "default-code-tokenization.ts"() {
      "use strict";

      u$ = {
        kind: "inline"
      }, pzt = {
        kind: "worker",
        debounceMs: 0,
        onRefusal: "inline"
      }, i(tCr, "requestedDefaultCodeTokenization"), i(cge, "sameRequest"), mzt = cge, i(nCr, "resolveDefaultCodeTokenSource");
    }
  });
function fzt(r, e, a) {
  return Math.min(Math.max(r, e), a);
}
function rCr({
  lineCount: r,
  linePitchPx: e,
  blockTopPx: a,
  viewportTopPx: s,
  viewportBottomPx: l
}) {
  if (!(e > 0) || r <= 0) return {
    start: 0,
    end: Math.max(r, 0)
  };
  const u = Math.floor((s - a) / e),
    p = Math.ceil((l - a) / e),
    m = oCr,
    b = fzt(Math.floor((u - hzt) / m) * m, 0, r),
    g = fzt(Math.ceil((p + hzt) / m) * m, 0, r);
  return b < g ? {
    start: b,
    end: g
  } : lge;
}
function iCr(r, e) {
  return r.start === e.start && r.end === e.end;
}
var aCr,
  hzt,
  oCr,
  lge,
  sCr = Te({
    "line-window.ts"() {
      "use strict";

      aCr = 100, hzt = 8, oCr = 8, lge = {
        start: 0,
        end: 0
      }, i(fzt, "clamp"), i(rCr, "lineWindowFor"), i(iCr, "sameLineWindow");
    }
  });
function cCr(r) {
  if (typeof document < "u" && document.visibilityState === "hidden" || typeof requestAnimationFrame != "function") {
    const s = setTimeout(r, 0);
    return () => clearTimeout(s);
  }
  const a = requestAnimationFrame(() => r());
  return () => cancelAnimationFrame(a);
}
function jPe(r) {
  let e = !1,
    a = i(() => {}, "cancelFrame");
  const s = i(() => {
    a = cCr(() => {
      e || r() && s();
    });
  }, "frame");
  return s(), () => {
    e = !0, a();
  };
}
function lCr(r) {
  let e = pCr;
  const a = [];
  for (; d$.length > 0;) {
    const l = d$[0];
    if (a.length > 0 && l.lines > e) break;
    d$.shift(), e -= l.lines, a.push(l);
  }
  Rfi(() => {
    for (const l of a) l.apply();
  });
  const s = d$.length > 0;
  return s || (r.drained = !0, MP === r && (MP = null)), s;
}
function uCr(r) {
  const e = {
    cancel: i(() => {}, "cancel"),
    drained: !1
  };
  MP = e;
  const a = r(() => lCr(e));
  e.drained || (e.cancel = a);
}
function dCr(r, e = jPe) {
  return d$.push(r), MP === null && uCr(e), () => {
    const a = d$.indexOf(r);
    a < 0 || (d$.splice(a, 1), d$.length === 0 && MP !== null && (MP.cancel(), MP = null));
  };
}
var pCr,
  d$,
  MP,
  nSi = Te({
    "token-apply-queue.ts"() {
      "use strict";

      pCr = 400, d$ = [], MP = null, i(cCr, "requestFrame"), i(jPe, "scheduleFrameSteps"), i(lCr, "applyOneFrame"), i(uCr, "startLoop"), i(dCr, "enqueueTokenApply");
    }
  });
function mCr(r) {
  const e = Mfi(11),
    {
      contentRef: a,
      viewport: s,
      lineCount: l,
      enabled: u
    } = r,
    [p, m] = jfi(lge);
  let b, g;
  if (e[0] !== a || e[1] !== u || e[2] !== l || e[3] !== s ? (b = i(() => {
    if (!u || s == null) return;
    const C = a.current;
    if (C == null) return;
    const E = i(() => {
        const R = C.getBoundingClientRect(),
          M = s.getBoundingClientRect();
        return rCr({
          lineCount: l,
          linePitchPx: R.height / l,
          blockTopPx: R.top,
          viewportTopPx: M.top,
          viewportBottomPx: M.bottom
        });
      }, "measure"),
      A = i(R => {
        m(M => iCr(M, R) ? M : R);
      }, "apply");
    A(E());
    const $ = i(() => {
      Lfi(() => A(E()));
    }, "onViewportChange");
    s.addEventListener("scroll", $, {
      passive: !0
    });
    const I = typeof ResizeObserver == "function" ? new ResizeObserver($) : null;
    I?.observe(s);
    for (const R of s.children) I?.observe(R);
    return () => {
      s.removeEventListener("scroll", $), I?.disconnect();
    };
  }, "t1"), g = [a, u, s, l], e[0] = a, e[1] = u, e[2] = l, e[3] = s, e[4] = b, e[5] = g) : (b = e[4], g = e[5]), Pfi(b, g), !u) {
    let C;
    return e[6] !== l ? (C = {
      start: 0,
      end: l
    }, e[6] = l, e[7] = C) : C = e[7], C;
  }
  if (s == null) return lge;
  const _ = Math.min(p.start, l),
    k = Math.min(p.end, l);
  let x;
  return e[8] !== k || e[9] !== _ ? (x = _ < k ? {
    start: _,
    end: k
  } : lge, e[8] = k, e[9] = _, e[10] = x) : x = e[10], x;
}
var rSi = Te({
    "use-line-window.ts"() {
      "use strict";

      sCr(), i(mCr, "useLineWindow");
    }
  }),
  fCr = {};
Qr(fCr, {
  DefaultCode: () => yCr,
  defaultCodeContentStyleForProps: () => bzt,
  defaultCodeIndentGuideStyleForProps: () => vzt,
  defaultCodeLineContentStyleForProps: () => _zt,
  defaultCodeLineNumberStyleForProps: () => wzt,
  defaultCodeLineStyleForProps: () => yzt,
  defaultCodeRootStyleForProps: () => gzt
});
function gzt() {
  return CCr.base;
}
function bzt(r) {
  return [xzt.base, r ? xzt.wordWrap : null];
}
function yzt(r) {
  return [Czt.base, r ? Czt.highlighted : null];
}
function wzt(r) {
  return [Szt.base, r ? Szt.highlighted : null];
}
function _zt(r) {
  return [Ezt.base, r ? Ezt.wordWrap : null];
}
function vzt() {
  return SCr.base;
}
function hCr(r, e) {
  return r.offThread?.support(e) ?? ECr;
}
function gCr(r, e) {
  if (r.length === 0) return 0;
  const a = r[0];
  if (!a.content) return 0;
  let s = 0;
  for (const l of a.content) if (l === " ") s++;else if (l === "	") s += e;else break;
  return Math.floor(s / e);
}
function bCr(r) {
  return r.every(e => !e.content.trim());
}
function LPe({
  start: r,
  end: e
}) {
  const a = [];
  for (let s = r; s < e; s++) a.push(s + 1);
  return a;
}
function DPe({
  prefixTokenizer: r,
  language: e,
  code: a,
  targetLineCount: s
}) {
  const l = performance.now() + TCr;
  let u = r.tokenizedLineCount(e, a);
  for (; u < s;) {
    r.tokenizeLines(e, a, [s], {
      budgetChars: $Cr
    });
    const p = r.tokenizedLineCount(e, a);
    if (p === u) return !1;
    if (u = p, performance.now() >= l) break;
  }
  return u < s;
}
function kzt({
  prefixTokenizer: r,
  language: e,
  code: a,
  start: s,
  end: l
}) {
  return r.tokenizeLines(e, a, LPe({
    start: s,
    end: l
  }), {
    budgetChars: 0
  });
}
function yCr(r) {
  const e = SVn(165),
    {
      code: a,
      language: s,
      startLine: l,
      showLineNumbers: u,
      showIndentGuides: p,
      highlightLines: m,
      tabSize: b,
      className: g,
      style: _,
      tokens: k,
      sync: x,
      asyncDebounceMs: C,
      tokenization: E,
      wordWrap: A,
      loading: $,
      viewport: I,
      tokenizeAhead: R
    } = r,
    M = s === void 0 ? "plaintext" : s,
    P = l === void 0 ? 1 : l,
    j = u === void 0 ? !1 : u,
    L = p === void 0 ? !0 : p,
    z = b === void 0 ? 4 : b,
    B = A === void 0 ? !1 : A,
    F = $ === void 0 ? !1 : $,
    q = R === void 0 ? !1 : R,
    H = PPe(),
    Z = kpe(null);
  let V;
  e[0] !== H ? (V = H.createIncrementalTokenizer({
    maxCachedTexts: 1
  }), e[0] = H, e[1] = V) : V = e[1];
  const K = V,
    [X, J] = xpe(null),
    te = H.offThread?.exclusive === !0,
    ne = tCr({
      tokenization: E,
      sync: x,
      asyncDebounceMs: C,
      offThreadOnly: te
    }),
    ie = ne.kind === "inline-when-warm",
    W = ne.kind === "inline-when-warm" ? ne.scheduleWarmup : void 0,
    oe = ne.kind === "inline-when-warm" ? ne.scheduleApply : void 0,
    le = kpe(W),
    Q = kpe(oe);
  $z(() => {
    le.current = W, Q.current = oe;
  }, [W, oe]);
  const ce = kpe(null),
    de = kpe(null);
  let pe, ye;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (pe = i(() => () => {
    ce.current?.(), ce.current = null, de.current?.dequeue(), de.current = null;
  }, "t10"), ye = [], e[2] = pe, e[3] = ye) : (pe = e[2], ye = e[3]), $z(pe, ye);
  const [ue, ge] = xpe(null),
    we = {
      code: a,
      language: M
    },
    Ce = nCr({
      requested: ne,
      support: hCr(H, a),
      rejected: X,
      coldRequest: ue,
      tokenizerWarm: H.warmup?.isWarm(M) ?? !0,
      cached: ie ? H.cache?.read(a, M) : void 0,
      request: we
    });
  ie && Ce.kind === "worker" && !cge(ue, we) && ge(we);
  const Ae = !k && !F && Ce.kind === "inline",
    Se = dzt(H, M, Ae);
  let je;
  e[4] !== a ? (je = xP(a), e[4] = a, e[5] = je) : je = e[5];
  const He = je,
    Ue = I !== void 0 && !B && (k ?? He).length >= aCr;
  let et;
  e[6] !== a || e[7] !== Ue || e[8] !== Se || e[9] !== Ae ? (et = Ae && !Ue ? Se(a) : null, e[6] = a, e[7] = Ue, e[8] = Se, e[9] = Ae, e[10] = et) : et = e[10];
  const ut = et,
    nt = Ce.kind === "cached" ? Ce.tokens : null;
  let Ve, Ie;
  e[11] !== ie || e[12] !== a || e[13] !== M || e[14] !== te || e[15] !== ut || e[16] !== H ? (Ve = i(() => {
    ie && !te && ut !== null && H.languageStatus(M) !== "unloaded" && H.cache?.write(a, M, ut);
  }, "t14"), Ie = [ie, te, ut, a, M, H], e[11] = ie, e[12] = a, e[13] = M, e[14] = te, e[15] = ut, e[16] = H, e[17] = Ve, e[18] = Ie) : (Ve = e[17], Ie = e[18]), $z(Ve, Ie);
  const [De, Ze] = xpe(He),
    [Ge, at] = xpe(He);
  He !== Ge && (at(He), F ? Ze(He) : Ce.kind === "worker" ? Ze(pi => He.map((Pr, qa) => {
    if (qa >= pi.length) return Pr;
    const Na = pi[qa].map(kCr).join(""),
      Jo = Pr[0]?.content ?? "";
    return Na === Jo ? pi[qa] : Na.length > 0 && Jo.startsWith(Na) ? [...pi[qa], {
      content: Jo.slice(Na.length),
      col: Na.length
    }] : Pr;
  })) : Ze(He));
  const Me = Ce.kind === "worker" ? Ce.debounceMs : null,
    We = Ce.kind === "worker" && Ce.onRefusal === "inline";
  let re;
  e[19] !== ie || e[20] !== a || e[21] !== Me || e[22] !== k || e[23] !== M || e[24] !== F || e[25] !== We || e[26] !== Q || e[27] !== le || e[28] !== H.cache || e[29] !== H.offThread || e[30] !== H.warmup ? (re = i(() => {
    const pi = de.current;
    pi !== null && !cge(pi.request, {
      code: a,
      language: M
    }) && (pi.dequeue(), de.current = null);
    const Pr = H.offThread;
    if (F || k || Me === null || Pr === void 0) return;
    let qa = !1;
    const Na = i(() => {
      Pr.tokenize(a, M).then(Jo => {
        if (ie && H.cache?.write(a, M, Jo), qa) return;
        if (!ie) {
          Ze(Jo);
          return;
        }
        ce.current?.(), ce.current = H.warmup?.warm(a, M, le.current) ?? ACr;
        const xs = {
          request: {
            code: a,
            language: M
          },
          dequeue: vCr
        };
        de.current?.dequeue(), de.current = xs, xs.dequeue = dCr({
          lines: Jo.length,
          apply: i(() => {
            de.current === xs && (de.current = null, Ze(Jo));
          }, "apply")
        }, Q.current);
      }).catch(() => {
        !qa && We && J({
          code: a,
          language: M
        });
      });
    }, "run");
    if (Me > 0) {
      const Jo = setTimeout(Na, Me);
      return () => {
        qa = !0, clearTimeout(Jo);
      };
    }
    return Na(), () => {
      qa = !0;
    };
  }, "t16"), e[19] = ie, e[20] = a, e[21] = Me, e[22] = k, e[23] = M, e[24] = F, e[25] = We, e[26] = Q, e[27] = le, e[28] = H.cache, e[29] = H.offThread, e[30] = H.warmup, e[31] = re) : re = e[31];
  let Je;
  e[32] !== ie || e[33] !== a || e[34] !== Me || e[35] !== k || e[36] !== M || e[37] !== F || e[38] !== We || e[39] !== H ? (Je = [F, a, M, H, k, Me, We, ie], e[32] = ie, e[33] = a, e[34] = Me, e[35] = k, e[36] = M, e[37] = F, e[38] = We, e[39] = H, e[40] = Je) : Je = e[40], $z(re, Je);
  const rt = k ?? nt ?? ut ?? De;
  let lt;
  e[41] !== m ? (lt = new Set(m), e[41] = m, e[42] = lt) : lt = e[42];
  const Fe = lt,
    ze = k ?? He;
  let Re;
  e: {
    if (!L) {
      Re = null;
      break e;
    }
    let pi;
    if (e[43] !== ze || e[44] !== z) {
      let Pr;
      e[46] !== z ? (Pr = i(xs => gCr(xs, z), "t21"), e[46] = z, e[47] = Pr) : Pr = e[47];
      const qa = ze.map(Pr);
      let Na;
      e[48] !== ze ? (Na = ze.map(_Cr), e[48] = ze, e[49] = Na) : Na = e[49];
      const Jo = Na;
      pi = ze.map((xs, Fc) => {
        let kc;
        if (!Jo[Fc]) kc = qa[Fc];else {
          let Ud = 0;
          for (let as = Fc + 1; as < ze.length; as++) if (!Jo[as]) {
            Ud = qa[as];
            break;
          }
          let mc = 0;
          for (let as = Fc - 1; as >= 0; as--) if (!Jo[as]) {
            mc = qa[as];
            break;
          }
          kc = Math.min(mc, Ud);
        }
        return kc > 0 ? Array.from({
          length: kc
        }, wCr) : Azt;
      }), e[43] = ze, e[44] = z, e[45] = pi;
    } else pi = e[45];
    Re = pi;
  }
  const vt = Re,
    Rt = rt.length;
  let ht;
  e[50] !== Ue || e[51] !== Rt || e[52] !== I ? (ht = {
    contentRef: Z,
    viewport: I,
    lineCount: Rt,
    enabled: Ue
  }, e[50] = Ue, e[51] = Rt, e[52] = I, e[53] = ht) : ht = e[53];
  const wt = mCr(ht),
    Vt = Ue && Ae && Se !== xP,
    {
      start: bn,
      end: St
    } = wt;
  let qt;
  e: {
    if (!Vt) {
      qt = null;
      break e;
    }
    if (!ie) {
      let Jo;
      e[54] !== a || e[55] !== M || e[56] !== K || e[57] !== St || e[58] !== bn ? (Jo = K.tokenizeLines(M, a, LPe({
        start: bn,
        end: St
      })), e[54] = a, e[55] = M, e[56] = K, e[57] = St, e[58] = bn, e[59] = Jo) : Jo = e[59];
      let xs;
      e[60] !== Jo ? (xs = {
        tokens: Jo,
        prefixBehind: !1
      }, e[60] = Jo, e[61] = xs) : xs = e[61], qt = xs;
      break e;
    }
    let pi;
    e[62] !== a || e[63] !== M || e[64] !== K || e[65] !== St ? (pi = DPe({
      prefixTokenizer: K,
      language: M,
      code: a,
      targetLineCount: St
    }), e[62] = a, e[63] = M, e[64] = K, e[65] = St, e[66] = pi) : pi = e[66];
    const Pr = pi;
    let qa;
    e[67] !== a || e[68] !== M || e[69] !== K || e[70] !== St || e[71] !== bn ? (qa = kzt({
      prefixTokenizer: K,
      language: M,
      code: a,
      start: bn,
      end: St
    }), e[67] = a, e[68] = M, e[69] = K, e[70] = St, e[71] = bn, e[72] = qa) : qa = e[72];
    let Na;
    e[73] !== Pr || e[74] !== qa ? (Na = {
      tokens: qa,
      prefixBehind: Pr
    }, e[73] = Pr, e[74] = qa, e[75] = Na) : Na = e[75], qt = Na;
  }
  const fn = qt,
    [Rn, Hn] = xpe(null),
    Gt = fn !== null && Rn?.rendered === fn ? Rn.tokens : null,
    vn = Gt ?? fn?.tokens ?? null,
    On = fn?.prefixBehind === !0 && Gt === null;
  let Bn;
  e[76] !== a || e[77] !== M || e[78] !== On || e[79] !== K || e[80] !== fn || e[81] !== Q || e[82] !== St || e[83] !== bn ? (Bn = i(() => fn === null || !On ? void 0 : (Q.current ?? jPe)(() => DPe({
    prefixTokenizer: K,
    language: M,
    code: a,
    targetLineCount: St
  }) ? !0 : (Hn({
    rendered: fn,
    tokens: kzt({
      prefixTokenizer: K,
      language: M,
      code: a,
      start: bn,
      end: St
    })
  }), !1)), "t22"), e[76] = a, e[77] = M, e[78] = On, e[79] = K, e[80] = fn, e[81] = Q, e[82] = St, e[83] = bn, e[84] = Bn) : Bn = e[84];
  let pr;
  e[85] !== a || e[86] !== M || e[87] !== On || e[88] !== K || e[89] !== fn || e[90] !== St || e[91] !== bn ? (pr = [On, fn, K, M, a, bn, St], e[85] = a, e[86] = M, e[87] = On, e[88] = K, e[89] = fn, e[90] = St, e[91] = bn, e[92] = pr) : pr = e[92], $z(Bn, pr);
  let on;
  e[93] !== a || e[94] !== M || e[95] !== Rt || e[96] !== K || e[97] !== Q || e[98] !== q || e[99] !== Vt ? (on = i(() => !q || !Vt ? void 0 : (Q.current ?? jPe)(() => DPe({
    prefixTokenizer: K,
    language: M,
    code: a,
    targetLineCount: Rt
  })), "t24"), e[93] = a, e[94] = M, e[95] = Rt, e[96] = K, e[97] = Q, e[98] = q, e[99] = Vt, e[100] = on) : on = e[100];
  let zn;
  e[101] !== a || e[102] !== M || e[103] !== Rt || e[104] !== K || e[105] !== q || e[106] !== Vt ? (zn = [q, Vt, K, M, a, Rt], e[101] = a, e[102] = M, e[103] = Rt, e[104] = K, e[105] = q, e[106] = Vt, e[107] = zn) : zn = e[107], $z(on, zn);
  let gn;
  e[108] !== ie || e[109] !== a || e[110] !== M || e[111] !== Rt || e[112] !== K || e[113] !== H.cache || e[114] !== vn ? (gn = i(() => {
    if (!ie || vn === null || K.tokenizedLineCount(M, a) < Rt) return;
    const pi = K.tokenizeLines(M, a, LPe({
      start: 0,
      end: Rt
    }));
    H.cache?.write(a, M, Array.from({
      length: Rt
    }, (Pr, qa) => pi.get(qa + 1) ?? []));
  }, "t26"), e[108] = ie, e[109] = a, e[110] = M, e[111] = Rt, e[112] = K, e[113] = H.cache, e[114] = vn, e[115] = gn) : gn = e[115];
  let Ke;
  e[116] !== ie || e[117] !== a || e[118] !== M || e[119] !== Rt || e[120] !== K || e[121] !== H || e[122] !== vn ? (Ke = [ie, vn, K, M, a, Rt, H], e[116] = ie, e[117] = a, e[118] = M, e[119] = Rt, e[120] = K, e[121] = H, e[122] = vn, e[123] = Ke) : Ke = e[123], $z(gn, Ke);
  let $r;
  e: {
    if (!Ue) {
      $r = 0;
      break e;
    }
    let pi = 0;
    if (e[124] !== ze || e[125] !== pi) {
      for (const Pr of ze) {
        const qa = Pr[0]?.content.length ?? 0;
        qa > pi && (pi = qa);
      }
      e[124] = ze, e[125] = pi, e[126] = pi;
    } else pi = e[126];
    $r = pi;
  }
  const Dr = $r,
    Hi = ATt["--cursor-line-height-base"],
    Vn = `calc(${Rt} * ${Hi})`;
  let mr;
  e[127] !== g || e[128] !== Vn || e[129] !== _ || e[130] !== z ? (mr = Ne({
    rootClass: "ui-default-code",
    stylexStyles: gzt(),
    className: g,
    style: {
      "--ui-default-code-tab-size": String(z),
      minHeight: Vn,
      ..._
    }
  }), e[127] = g, e[128] = Vn, e[129] = _, e[130] = z, e[131] = mr) : mr = e[131];
  const Ji = mr;
  let Ca;
  e[132] !== B ? (Ca = _n(bzt(B)), e[132] = B, e[133] = Ca) : Ca = e[133];
  const fa = Ca,
    po = `var(--ui-default-code-line-inset, ${Tme["--cursor-spacing-2-5"]}) + ${Tme["--cursor-spacing-2-5"]}`,
    fs = j ? ` + 28px + ${Tme["--cursor-spacing-3"]}` : "";
  let to;
  e[134] !== fa.style || e[135] !== Ue || e[136] !== fs || e[137] !== Dr ? (to = Ue ? {
    ...fa.style,
    minWidth: `calc(${Dr}ch + ${po}${fs})`
  } : fa.style, e[134] = fa.style, e[135] = Ue, e[136] = fs, e[137] = Dr, e[138] = to) : to = e[138];
  const Dc = to;
  let Zo;
  if (e[139] !== Fe || e[140] !== vt || e[141] !== wt.end || e[142] !== wt.start || e[143] !== j || e[144] !== P || e[145] !== z || e[146] !== rt || e[147] !== vn || e[148] !== B) {
    Zo = [];
    for (let pi = wt.start; pi < wt.end; pi++) {
      const Pr = P + pi;
      Zo.push(Iz(ICr, {
        tokens: vn?.get(pi + 1) ?? rt[pi],
        lineNumber: Pr,
        showLineNumbers: j,
        isHighlighted: Fe.has(Pr),
        guides: vt?.[pi] ?? Azt,
        tabSize: z,
        wordWrap: B
      }, Pr));
    }
    e[139] = Fe, e[140] = vt, e[141] = wt.end, e[142] = wt.start, e[143] = j, e[144] = P, e[145] = z, e[146] = rt, e[147] = vn, e[148] = B, e[149] = Zo;
  } else Zo = e[149];
  let bo;
  e[150] !== wt.start ? (bo = wt.start > 0 ? Iz("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${wt.start} * ${Hi})`
    }
  }) : null, e[150] = wt.start, e[151] = bo) : bo = e[151];
  let yo;
  e[152] !== Rt || e[153] !== wt.end ? (yo = wt.end < Rt ? Iz("div", {
    "aria-hidden": "true",
    style: {
      height: `calc(${Rt - wt.end} * ${Hi})`
    }
  }) : null, e[152] = Rt, e[153] = wt.end, e[154] = yo) : yo = e[154];
  let xn;
  e[155] !== fa.className || e[156] !== Dc || e[157] !== Zo || e[158] !== bo || e[159] !== yo ? (xn = R8t("div", {
    ref: Z,
    className: fa.className,
    style: Dc,
    children: [bo, Zo, yo]
  }), e[155] = fa.className, e[156] = Dc, e[157] = Zo, e[158] = bo, e[159] = yo, e[160] = xn) : xn = e[160];
  let ca;
  return e[161] !== Ji.className || e[162] !== Ji.style || e[163] !== xn ? (ca = Iz("div", {
    className: Ji.className,
    style: Ji.style,
    children: xn
  }), e[161] = Ji.className, e[162] = Ji.style, e[163] = xn, e[164] = ca) : ca = e[164], ca;
}
function wCr(r, e) {
  return e;
}
function _Cr(r) {
  return bCr(r);
}
function vCr() {}
function kCr(r) {
  return r.content;
}
function xCr(r) {
  return Iz("span", {
    className: r.className,
    style: {
      color: r.color,
      ...gMe(r.fontStyle)
    },
    children: r.content
  }, r.col);
}