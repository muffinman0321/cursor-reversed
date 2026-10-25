async function V9g(e, t) {
  if (e?.body) {
    const n = e.body,
      i = n.getReader(),
      r = setTimeout(() => {
        n.cancel().then(null, () => {});
      }, 90 * 1e3);
    let s = !0;
    for (; s;) {
      let o;
      try {
        o = setTimeout(() => {
          n.cancel().then(null, () => {});
        }, 5e3);
        const {
          done: a
        } = await i.read();
        clearTimeout(o), a && (t(), s = !1);
      } catch {
        s = !1;
      } finally {
        clearTimeout(o);
      }
    }
    clearTimeout(r), i.releaseLock(), n.cancel().then(null, () => {});
  }
}
function q9g(e) {
  let t;
  try {
    t = e.clone();
  } catch {
    return;
  }
  V9g(t, () => {
    Wle("fetch-body-resolved", {
      endTimestamp: rR() * 1e3,
      response: e
    });
  });
}
function hes(e, t) {
  return !!e && typeof e == "object" && !!e[t];
}
function U5c(e) {
  return typeof e == "string" ? e : e ? hes(e, "url") ? e.url : e.toString ? e.toString() : "" : "";
}
function z9g(e) {
  if (e.length === 0) return {
    method: "GET",
    url: ""
  };
  if (e.length === 2) {
    const [n, i] = e;
    return {
      url: U5c(n),
      method: hes(i, "method") ? String(i.method).toUpperCase() : "GET"
    };
  }
  const t = e[0];
  return {
    url: U5c(t),
    method: hes(t, "method") ? String(t.method).toUpperCase() : "GET"
  };
}
function K9g(e) {
  const [t, n] = e;
  try {
    if (typeof n == "object" && n !== null && "headers" in n && n.headers) return new Headers(n.headers);
    if (N2c(t)) return new Headers(t.headers);
  } catch {}
}
var Y9g = W({
  "fetch.js"() {
    "use strict";

    I(), g5(), pV(), F5c(), Vle(), M3(), Cfn();
  }
});
function $5c() {
  return typeof __SENTRY_BROWSER_BUNDLE__ < "u" && !!__SENTRY_BROWSER_BUNDLE__;
}
function pes() {
  return "npm";
}
var H5c = W({
  "env.js"() {
    "use strict";

    I();
  }
});
function W5c() {
  return !$5c() && Object.prototype.toString.call(typeof process < "u" ? process : 0) === "[object process]";
}
function mes(e, t) {
  return e.require(t);
}
function X9g(e, t = module) {
  let n;
  try {
    n = mes(t, e);
  } catch {}
  if (!n) try {
    const {
      cwd: i
    } = mes(t, "process");
    n = mes(t, `${i()}/node_modules/${e}`);
  } catch {}
  return n;
}
var G5c = W({
  "node.js"() {
    "use strict";

    I(), H5c();
  }
});
function fvn() {
  return typeof window < "u" && (!W5c() || Z9g());
}
function Z9g() {
  return Og.process?.type === "renderer";
}
var Q9g = W({
  "isBrowser.js"() {
    "use strict";

    I(), G5c(), M3();
  }
});
function J9g(e, t, n) {
  const i = e[t];
  if (typeof i == "function") {
    try {
      e[t] = n;
    } catch {
      Object.defineProperty(e, t, {
        value: n,
        writable: !0,
        configurable: !0,
        enumerable: !0
      });
    }
    if (e.default === i) try {
      e.default = n;
    } catch {
      Object.defineProperty(e, "default", {
        value: n,
        writable: !0,
        configurable: !0,
        enumerable: !0
      });
    }
  }
}
var e6g = W({
  "exports.js"() {
    "use strict";

    I();
  }
});
function ges(e, t = !1) {
  return !(t || e && !e.startsWith("/") && !e.match(/^[A-Z]:/) && !e.startsWith(".") && !e.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && e !== void 0 && !e.includes("node_modules/");
}
function j5c(e) {
  const t = /^\s*[-]{4,}$/,
    n = /at (?:async )?(?:(.+?)\s+\()?(?:(.+):(\d+):(\d+)?|([^)]+))\)?/,
    i = /at (?:async )?(.+?) \(data:(.*?),/;
  return r => {
    const s = r.match(i);
    if (s) return {
      filename: `<data:${s[2]}>`,
      function: s[1]
    };
    const o = r.match(n);
    if (o) {
      let a, c, l, u, h;
      if (o[1]) {
        l = o[1];
        let f = l.lastIndexOf(".");
        if (l[f - 1] === "." && f--, f > 0) {
          a = l.slice(0, f), c = l.slice(f + 1);
          const v = a.indexOf(".Module");
          v > 0 && (l = l.slice(v + 1), a = a.slice(0, v));
        }
        u = void 0;
      }
      c && (u = a, h = c), c === "<anonymous>" && (h = void 0, l = void 0), l === void 0 && (h = h || kU, l = u ? `${u}.${h}` : h);
      let p = o[2]?.startsWith("file://") ? o[2].slice(7) : o[2];
      const g = o[5] === "native";
      return p?.match(/\/[A-Z]:/) && (p = p.slice(1)), !p && o[5] && !g && (p = o[5]), {
        filename: p ? decodeURI(p) : void 0,
        module: e ? e(p) : void 0,
        function: l,
        lineno: q5c(o[3]),
        colno: q5c(o[4]),
        in_app: ges(p || "", g)
      };
    }
    if (r.match(t)) return {
      filename: r
    };
  };
}
function V5c(e) {
  return [90, j5c(e)];
}
function q5c(e) {
  return parseInt(e || "", 10) || void 0;
}
var z5c = W({
  "node-stack-trace.js"() {
    "use strict";

    I(), hmt();
  }
});
function t6g(e, t, n, i) {
  const r = e();
  let s = !1,
    o = !0;
  return setInterval(() => {
    const a = r.getTimeMs();
    s === !1 && a > t + n && (s = !0, o && i()), a < t + n && (s = !1);
  }, 20), {
    poll: () => {
      r.reset();
    },
    enabled: a => {
      o = a;
    }
  };
}
function n6g(e, t, n) {
  const i = t ? t.replace(/^file:\/\//, "") : void 0,
    r = e.location.columnNumber ? e.location.columnNumber + 1 : void 0,
    s = e.location.lineNumber ? e.location.lineNumber + 1 : void 0;
  return {
    filename: i,
    module: n(i),
    function: e.functionName || kU,
    colno: r,
    lineno: s,
    in_app: i ? ges(i) : void 0
  };
}
var i6g = W({
    "anr.js"() {
      "use strict";

      I(), z5c(), hmt();
    }
  }),
  K5c,
  r6g = W({
    "lru.js"() {
      "use strict";

      I(), K5c = class {
        constructor(e) {
          this._maxSize = e, this._cache = new Map();
        }
        get size() {
          return this._cache.size;
        }
        get(e) {
          const t = this._cache.get(e);
          if (t !== void 0) return this._cache.delete(e), this._cache.set(e, t), t;
        }
        set(e, t) {
          if (this._cache.size >= this._maxSize) {
            const n = this._cache.keys().next().value;
            this._cache.delete(n);
          }
          this._cache.set(e, t);
        }
        remove(e) {
          const t = this._cache.get(e);
          return t && this._cache.delete(e), t;
        }
        clear() {
          this._cache.clear();
        }
        keys() {
          return Array.from(this._cache.keys());
        }
        values() {
          const e = [];
          return this._cache.forEach(t => e.push(t)), e;
        }
      };
    }
  });
function Y5c(e) {
  const n = Og[Symbol.for("@vercel/request-context")]?.get?.();
  n?.waitUntil && n.waitUntil(e);
}
var X5c = W({
  "vercelWaitUntil.js"() {
    "use strict";

    I(), M3();
  }
});
async function Cbi(e) {
  try {
    Jr.log("Flushing events..."), await RQr(e), Jr.log("Done flushing events");
  } catch (t) {
    Jr.log(`Error while flushing events:
`, t);
  }
}
async function s6g(e = {}) {
  const {
    timeout: t = 2e3
  } = e;
  if ("cloudflareWaitUntil" in e && typeof e?.cloudflareWaitUntil == "function") {
    e.cloudflareWaitUntil(Cbi(t));
    return;
  }
  if ("cloudflareCtx" in e && typeof e.cloudflareCtx?.waitUntil == "function") {
    e.cloudflareCtx.waitUntil(Cbi(t));
    return;
  }
  if (Og[Symbol.for("@vercel/request-context")]) {
    Y5c(Cbi(t));
    return;
  }
  if (typeof process > "u") return;
  (!!process.env.FUNCTIONS_WORKER_RUNTIME || !!process.env.LAMBDA_TASK_ROOT || !!process.env.K_SERVICE || !!process.env.CF_PAGES || !!process.env.VERCEL || !!process.env.NETLIFY) && (await Cbi(t));
}
var o6g = W({
    "flushIfServerless.js"() {
      "use strict";

      I(), QJ(), tw(), X5c(), M3();
    }
  }),
  Xu = W({
    "index.js"() {
      "use strict";

      I(), AW(), g6(), oQr(), QJ(), UT(), Y2c(), Afn(), wfe(), h_i(), xfn(), FOc(), LQr(), mFc(), vFg(), _Fg(), bFg(), yFg(), wFg(), RW(), P_i(), CQr(), fFc(), FOt(), AFg(), x_i(), AFc(), RFc(), RFc(), xW(), fmt(), Ufn(), MFg(), aJr(), NFg(), OFg(), HFg(), w_i(), lJr(), WFg(), WFc(), WFc(), XFg(), JFg(), c3g(), d3g(), g3g(), v3g(), S3g(), x3g(), L3g(), O3g(), B3g(), H3g(), F3c(), j3g(), Z3g(), eBg(), zBg(), KBg(), Zfn(), t5g(), s5g(), HQr(), l5g(), d5g(), P5g(), VBc(), Z5g(), Sbi(), f9g(), _5c(), A9g(), ses(), U9g(), aes(), kJr(), VFc(), $9g(), F2c(), ECe(), L5c(), M3(), X_i(), Y9g(), R2c(), M2c(), Cfn(), g5(), Q9g(), tw(), Mre(), G5c(), kmt(), pV(), k3c(), QQr(), gJr(), e6g(), hmt(), z5c(), BRe(), F5c(), qfn(), Vle(), __i(), H5c(), Xle(), rFc(), iJr(), OOt(), W_i(), XQr(), i6g(), r6g(), _Ke(), X5c(), o6g(), dZr(), HOc(), $2c();
    }
  }),
  DKe,
  vvn = W({
    "debug-build.js"() {
      "use strict";

      I(), DKe = !1;
    }
  }),
  yy,
  lY = W({
    "types.js"() {
      "use strict";

      I(), Xu(), yy = Og;
    }
  }),
  Z5c,
  tFt,
  _vn = W({
    "bindReporter.js"() {
      "use strict";

      I(), Z5c = (e, t) => e > t[1] ? "poor" : e > t[0] ? "needs-improvement" : "good", tFt = (e, t, n, i) => {
        let r, s;
        return o => {
          t.value >= 0 && (o || i) && (s = t.value - (r ?? 0), (s || r === void 0) && (r = t.value, t.delta = s, t.rating = Z5c(t.value, n), e(t)));
        };
      };
    }
  }),
  Q5c,
  a6g = W({
    "generateUniqueID.js"() {
      "use strict";

      I(), Q5c = () => `v5-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`;
    }
  }),
  nFt,
  Tbi = W({
    "getNavigationEntry.js"() {
      "use strict";

      I(), lY(), nFt = (e = !0) => {
        const t = yy.performance?.getEntriesByType?.("navigation")[0];
        if (!e || t && t.responseStart > 0 && t.responseStart < performance.now()) return t;
      };
    }
  }),
  $mt,
  iFt = W({
    "getActivationStart.js"() {
      "use strict";

      I(), Tbi(), $mt = () => nFt()?.activationStart ?? 0;
    }
  }),
  rFt,
  bvn = W({
    "initMetric.js"() {
      "use strict";

      I(), lY(), a6g(), iFt(), Tbi(), rFt = (e, t = -1) => {
        const n = nFt();
        let i = "navigate";
        return n && (yy.document?.prerendering || $mt() > 0 ? i = "prerender" : yy.document?.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), {
          name: e,
          value: t,
          rating: "good",
          delta: 0,
          entries: [],
          id: Q5c(),
          navigationType: i
        };
      };
    }
  });
function fes(e, t) {
  return Ebi.get(e) || Ebi.set(e, new t()), Ebi.get(e);
}
var Ebi,
  ves = W({
    "initUnique.js"() {
      "use strict";

      I(), Ebi = new WeakMap();
    }
  }),
  J5c,
  c6g = W({
    "LayoutShiftManager.js"() {
      "use strict";

      I(), J5c = class {
        constructor() {
          this._sessionValue = 0, this._sessionEntries = [];
        }
        _processEntry(e) {
          if (e.hadRecentInput) return;
          const t = this._sessionEntries[0],
            n = this._sessionEntries[this._sessionEntries.length - 1];
          this._sessionValue && t && n && e.startTime - n.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (this._sessionValue += e.value, this._sessionEntries.push(e)) : (this._sessionValue = e.value, this._sessionEntries = [e]), this._onAfterProcessingUnexpectedShift?.(e);
        }
      };
    }
  }),
  Hmt,
  sFt = W({
    "observe.js"() {
      "use strict";

      I(), Hmt = (e, t, n = {}) => {
        try {
          if (PerformanceObserver.supportedEntryTypes.includes(e)) {
            const i = new PerformanceObserver(r => {
              Promise.resolve().then(() => {
                t(r.getEntries());
              });
            });
            return i.observe({
              type: e,
              buffered: !0,
              ...n
            }), i;
          }
        } catch {}
      };
    }
  }),
  Ibi,
  _es = W({
    "runOnce.js"() {
      "use strict";

      I(), Ibi = e => {
        let t = !1;
        return () => {
          t || (e(), t = !0);
        };
      };
    }
  }),
  oFt,
  e9c,
  yvn,
  t9c,
  n9c,
  xbi,
  bes = W({
    "getVisibilityWatcher.js"() {
      "use strict";

      I(), lY(), iFt(), oFt = -1, e9c = () => yy.document?.visibilityState === "hidden" && !yy.document?.prerendering ? 0 : 1 / 0, yvn = e => {
        yy.document.visibilityState === "hidden" && oFt > -1 && (oFt = e.type === "visibilitychange" ? e.timeStamp : 0, n9c());
      }, t9c = () => {
        addEventListener("visibilitychange", yvn, !0), addEventListener("prerenderingchange", yvn, !0);
      }, n9c = () => {
        removeEventListener("visibilitychange", yvn, !0), removeEventListener("prerenderingchange", yvn, !0);
      }, xbi = () => {
        if (yy.document && oFt < 0) {
          const e = $mt();
          oFt = (yy.document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").filter(n => n.name === "hidden" && n.startTime > e)[0]?.startTime) ?? e9c(), t9c();
        }
        return {
          get firstHiddenTime() {
            return oFt;
          }
        };
      };
    }
  }),
  Svn,
  Abi = W({
    "whenActivated.js"() {
      "use strict";

      I(), lY(), Svn = e => {
        yy.document?.prerendering ? addEventListener("prerenderingchange", () => e(), !0) : e();
      };
    }
  }),
  i9c,
  r9c,
  l6g = W({
    "onFCP.js"() {
      "use strict";

      I(), _vn(), iFt(), bes(), bvn(), sFt(), Abi(), i9c = [1800, 3e3], r9c = (e, t = {}) => {
        Svn(() => {
          const n = xbi(),
            i = rFt("FCP");
          let r;
          const o = Hmt("paint", a => {
            for (const c of a) c.name === "first-contentful-paint" && (o.disconnect(), c.startTime < n.firstHiddenTime && (i.value = Math.max(c.startTime - $mt(), 0), i.entries.push(c), r(!0)));
          });
          o && (r = tFt(e, i, i9c, t.reportAllChanges));
        });
      };
    }
  }),
  s9c,
  o9c,
  u6g = W({
    "getCLS.js"() {
      "use strict";

      I(), lY(), _vn(), bvn(), ves(), c6g(), sFt(), _es(), l6g(), s9c = [.1, .25], o9c = (e, t = {}) => {
        r9c(Ibi(() => {
          const n = rFt("CLS", 0);
          let i;
          const r = fes(t, J5c),
            s = a => {
              for (const c of a) r._processEntry(c);
              r._sessionValue > n.value && (n.value = r._sessionValue, n.entries = r._sessionEntries, i());
            },
            o = Hmt("layout-shift", s);
          o && (i = tFt(e, n, s9c, t.reportAllChanges), yy.document?.addEventListener("visibilitychange", () => {
            yy.document?.visibilityState === "hidden" && (s(o.takeRecords()), i(!0));
          }), yy?.setTimeout?.(i));
        }));
      };
    }
  }),
  yes,
  Rbi,
  kvn,
  a9c,
  Ses,
  kes,
  c9c,
  l9c = W({
    "interactionCountPolyfill.js"() {
      "use strict";

      I(), sFt(), yes = 0, Rbi = 1 / 0, kvn = 0, a9c = e => {
        e.forEach(t => {
          t.interactionId && (Rbi = Math.min(Rbi, t.interactionId), kvn = Math.max(kvn, t.interactionId), yes = kvn ? (kvn - Rbi) / 7 + 1 : 0);
        });
      }, kes = () => Ses ? yes : performance.interactionCount || 0, c9c = () => {
        "interactionCount" in performance || Ses || (Ses = Hmt("event", a9c, {
          type: "event",
          buffered: !0,
          durationThreshold: 0
        }));
      };
    }
  }),
  Mbi,
  wes,
  u9c,
  d9c,
  d6g = W({
    "InteractionManager.js"() {
      "use strict";

      I(), l9c(), Mbi = 10, wes = 0, u9c = () => kes() - wes, d9c = class {
        constructor() {
          this._longestInteractionList = [], this._longestInteractionMap = new Map();
        }
        _resetInteractions() {
          wes = kes(), this._longestInteractionList.length = 0, this._longestInteractionMap.clear();
        }
        _estimateP98LongestInteraction() {
          const e = Math.min(this._longestInteractionList.length - 1, Math.floor(u9c() / 50));
          return this._longestInteractionList[e];
        }
        _processEntry(e) {
          if (this._onBeforeProcessingEntry?.(e), !(e.interactionId || e.entryType === "first-input")) return;
          const t = this._longestInteractionList.at(-1);
          let n = this._longestInteractionMap.get(e.interactionId);
          if (n || this._longestInteractionList.length < Mbi || e.duration > t._latency) {
            if (n ? e.duration > n._latency ? (n.entries = [e], n._latency = e.duration) : e.duration === n._latency && e.startTime === n.entries[0].startTime && n.entries.push(e) : (n = {
              id: e.interactionId,
              entries: [e],
              _latency: e.duration
            }, this._longestInteractionMap.set(n.id, n), this._longestInteractionList.push(n)), this._longestInteractionList.sort((i, r) => r._latency - i._latency), this._longestInteractionList.length > Mbi) {
              const i = this._longestInteractionList.splice(Mbi);
              for (const r of i) this._longestInteractionMap.delete(r.id);
            }
            this._onAfterProcessingINPCandidate?.(n);
          }
        }
      };
    }
  }),
  Ces,
  h9c = W({
    "onHidden.js"() {
      "use strict";

      I(), lY(), Ces = e => {
        const t = n => {
          (n.type === "pagehide" || yy.document?.visibilityState === "hidden") && e(n);
        };
        yy.document && (addEventListener("visibilitychange", t, !0), addEventListener("pagehide", t, !0));
      };
    }
  }),
  Tes,
  p9c = W({
    "whenIdleOrHidden.js"() {
      "use strict";

      I(), lY(), _es(), Tes = e => {
        const t = "requestIdleCallback" in yy ? 1e3 : 0,
          n = yy.requestIdleCallback || yy.setTimeout,
          i = yy.cancelIdleCallback || yy.clearTimeout;
        if (yy.document?.visibilityState === "hidden") e();else {
          const r = Ibi(e);
          let s = -1;
          const o = () => {
            i(s), removeEventListener("visibilitychange", o, {
              capture: !0
            }), removeEventListener("pagehide", o, {
              capture: !0
            }), r();
          };
          yy.document && (addEventListener("visibilitychange", o, {
            once: !0,
            capture: !0
          }), addEventListener("pagehide", o, {
            once: !0,
            capture: !0
          })), s = n(() => {
            removeEventListener("visibilitychange", o, {
              capture: !0
            }), removeEventListener("pagehide", o, {
              capture: !0
            }), r();
          }, {
            timeout: t
          });
        }
      };
    }
  }),
  m9c,
  g9c,
  f9c,
  h6g = W({
    "getINP.js"() {
      "use strict";

      I(), _vn(), bvn(), ves(), d6g(), sFt(), h9c(), l9c(), Abi(), p9c(), m9c = [200, 500], g9c = 40, f9c = (e, t = {}) => {
        globalThis.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype && Svn(() => {
          c9c();
          const n = rFt("INP");
          let i;
          const r = fes(t, d9c),
            s = a => {
              for (const c of a) r._processEntry(c);
              Tes(() => {
                const c = r._estimateP98LongestInteraction();
                c && c._latency !== n.value && (n.value = c._latency, n.entries = c.entries, i());
              });
            },
            o = Hmt("event", s, {
              durationThreshold: t.durationThreshold ?? g9c
            });
          i = tFt(e, n, m9c, t.reportAllChanges), o && (o.observe({
            type: "first-input",
            buffered: !0
          }), Ces(() => {
            s(o.takeRecords()), i(!0);
          }));
        });
      };
    }
  }),
  v9c,
  p6g = W({
    "LCPEntryManager.js"() {
      "use strict";

      I(), v9c = class {
        _processEntry(e) {
          this._onBeforeProcessingEntry?.(e);
        }
      };
    }
  }),
  _9c,
  b9c,
  m6g = W({
    "getLCP.js"() {
      "use strict";

      I(), lY(), _vn(), iFt(), bes(), bvn(), ves(), p6g(), sFt(), _es(), Abi(), p9c(), _9c = [2500, 4e3], b9c = (e, t = {}) => {
        Svn(() => {
          const n = xbi(),
            i = rFt("LCP");
          let r;
          const s = fes(t, v9c),
            o = c => {
              t.reportAllChanges || (c = c.slice(-1));
              for (const l of c) s._processEntry(l), l.startTime < n.firstHiddenTime && (i.value = Math.max(l.startTime - $mt(), 0), i.entries = [l], r());
            },
            a = Hmt("largest-contentful-paint", o);
          if (a) {
            r = tFt(e, i, _9c, t.reportAllChanges);
            const c = Ibi(() => {
              o(a.takeRecords()), a.disconnect(), r(!0);
            });
            for (const l of ["keydown", "click", "visibilitychange"]) yy.document && addEventListener(l, () => Tes(c), {
              capture: !0,
              once: !0
            });
          }
        });
      };
    }
  }),
  y9c,
  Dbi,
  S9c,
  g6g = W({
    "onTTFB.js"() {
      "use strict";

      I(), lY(), _vn(), iFt(), Tbi(), bvn(), Abi(), y9c = [800, 1800], Dbi = e => {
        yy.document?.prerendering ? Svn(() => Dbi(e)) : yy.document?.readyState !== "complete" ? addEventListener("load", () => Dbi(e), !0) : setTimeout(e);
      }, S9c = (e, t = {}) => {
        const n = rFt("TTFB"),
          i = tFt(e, n, y9c, t.reportAllChanges);
        Dbi(() => {
          const r = nFt();
          r && (n.value = Math.max(r.responseStart - $mt(), 0), n.entries = [r], i(!0));
        });
      };
    }
  });
function Ees(e, t = !1) {
  return Pbi("cls", e, v6g, T9c, t);
}
function Ies(e, t = !1) {
  return Pbi("lcp", e, _6g, E9c, t);
}
function f6g(e) {
  return Pbi("ttfb", e, b6g, I9c);
}
function k9c(e) {
  return Pbi("inp", e, y6g, x9c);
}
function PKe(e, t) {
  return w9c(e, t), Cvn[e] || (S6g(e), Cvn[e] = !0), C9c(e, t);
}
function wvn(e, t) {
  const n = aFt[e];
  if (n?.length) for (const i of n) try {
    i(t);
  } catch (r) {
    DKe && Jr.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${oY(i)}
Error:`, r);
  }
}
function v6g() {
  return o9c(e => {
    wvn("cls", {
      metric: e
    }), T9c = e;
  }, {
    reportAllChanges: !0
  });
}
function _6g() {
  return b9c(e => {
    wvn("lcp", {
      metric: e
    }), E9c = e;
  }, {
    reportAllChanges: !0
  });
}
function b6g() {
  return S9c(e => {
    wvn("ttfb", {
      metric: e
    }), I9c = e;
  });
}
function y6g() {
  return f9c(e => {
    wvn("inp", {
      metric: e
    }), x9c = e;
  });
}
function Pbi(e, t, n, i, r = !1) {
  w9c(e, t);
  let s;
  return Cvn[e] || (s = n(), Cvn[e] = !0), i && t({
    metric: i
  }), C9c(e, t, r ? s : void 0);
}
function S6g(e) {
  const t = {};
  e === "event" && (t.durationThreshold = 0), Hmt(e, n => {
    wvn(e, {
      entries: n
    });
  }, t);
}
function w9c(e, t) {
  aFt[e] = aFt[e] || [], aFt[e].push(t);
}
function C9c(e, t, n) {
  return () => {
    n && n();
    const i = aFt[e];
    if (!i) return;
    const r = i.indexOf(t);
    r !== -1 && i.splice(r, 1);
  };
}
function k6g(e) {
  return "duration" in e;
}
var aFt,
  Cvn,
  T9c,
  E9c,
  I9c,
  x9c,
  cFt = W({
    "instrument.js"() {
      "use strict";

      I(), Xu(), vvn(), u6g(), h6g(), m6g(), sFt(), g6g(), aFt = {}, Cvn = {};
    }
  });
function xes(e) {
  return typeof e == "number" && isFinite(e);
}
function LKe(e, t, n, {
  ...i
}) {
  const r = nv(e).start_timestamp;
  return r && r > t && typeof e.updateStartTime == "function" && e.updateStartTime(t), wmt(e, () => {
    const s = xCe({
      startTime: t,
      ...i
    });
    return s && s.end(n), s;
  });
}
function Aes(e) {
  const t = Gu();
  if (!t) return;
  const {
      name: n,
      transaction: i,
      attributes: r,
      startTime: s
    } = e,
    {
      release: o,
      environment: a,
      sendDefaultPii: c
    } = t.getOptions(),
    u = t.getIntegrationByName("Replay")?.getReplayId(),
    h = tv(),
    p = h.getUser(),
    g = p !== void 0 ? p.email || p.id || p.ip_address : void 0;
  let f;
  try {
    f = h.getScopeData().contexts.profile.profile_id;
  } catch {}
  const v = {
    release: o,
    environment: a,
    user: g || void 0,
    profile_id: f || void 0,
    replay_id: u || void 0,
    transaction: i,
    "user_agent.original": yy.navigator?.userAgent,
    "client.address": c ? "{{auto}}" : void 0,
    ...r
  };
  return xCe({
    name: n,
    attributes: v,
    startTime: s,
    experimental: {
      standalone: !0
    }
  });
}
function Tvn() {
  return yy.addEventListener && yy.performance;
}
function _5(e) {
  return e / 1e3;
}
function w6g(e) {
  let t = "unknown",
    n = "unknown",
    i = "";
  for (const r of e) {
    if (r === "/") {
      [t, n] = e.split("/");
      break;
    }
    if (!isNaN(Number(r))) {
      t = i === "h" ? "http" : i, n = e.split(i)[1];
      break;
    }
    i += r;
  }
  return i === e && (t = i), {
    name: t,
    version: n
  };
}
function A9c(e) {
  try {
    return PerformanceObserver.supportedEntryTypes.includes(e);
  } catch {
    return !1;
  }
}
function R9c(e, t) {
  let n,
    i = !1;
  function r(a) {
    !i && n && t(a, n), i = !0;
  }
  Ces(() => {
    r("pagehide");
  });
  const s = e.on("beforeStartNavigationSpan", (a, c) => {
      c?.isRedirect || (r("navigation"), s(), o());
    }),
    o = e.on("afterStartPageLoadSpan", a => {
      n = a.spanContext().spanId, o();
    });
}
var Wmt = W({
  "utils.js"() {
    "use strict";

    I(), Xu(), lY(), h9c();
  }
});
function C6g(e) {
  let t = 0,
    n;
  if (!A9c("layout-shift")) return;
  const i = Ees(({
    metric: r
  }) => {
    const s = r.entries[r.entries.length - 1];
    s && (t = r.value, n = s);
  }, !0);
  R9c(e, (r, s) => {
    T6g(t, n, s, r), i();
  });
}
function T6g(e, t, n, i) {
  DKe && Jr.log(`Sending CLS span (${e})`);
  const r = t ? _5((wU() || 0) + t.startTime) : rR(),
    s = tv().getScopeData().transactionName,
    o = t ? cY(t.sources[0]?.node) : "Layout shift",
    a = {
      [VC]: "auto.http.browser.cls",
      [r1]: "ui.webvital.cls",
      [SKe]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  t?.sources && t.sources.forEach((l, u) => {
    a[`cls.source.${u + 1}`] = cY(l.node);
  });
  const c = Aes({
    name: o,
    transaction: s,
    attributes: a,
    startTime: r
  });
  c && (c.addEvent("cls", {
    [vmt]: "",
    [_mt]: e
  }), c.end(r));
}
var E6g = W({
  "cls.js"() {
    "use strict";

    I(), Xu(), vvn(), cFt(), Wmt();
  }
});
function I6g(e) {
  let t = 0,
    n;
  if (!A9c("largest-contentful-paint")) return;
  const i = Ies(({
    metric: r
  }) => {
    const s = r.entries[r.entries.length - 1];
    s && (t = r.value, n = s);
  }, !0);
  R9c(e, (r, s) => {
    x6g(t, n, s, r), i();
  });
}
function x6g(e, t, n, i) {
  DKe && Jr.log(`Sending LCP span (${e})`);
  const r = _5((wU() || 0) + (t?.startTime || 0)),
    s = tv().getScopeData().transactionName,
    o = t ? cY(t.element) : "Largest contentful paint",
    a = {
      [VC]: "auto.http.browser.lcp",
      [r1]: "ui.webvital.lcp",
      [SKe]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  t && (t.element && (a["lcp.element"] = cY(t.element)), t.id && (a["lcp.id"] = t.id), t.url && (a["lcp.url"] = t.url), t.loadTime != null && (a["lcp.loadTime"] = t.loadTime), t.renderTime != null && (a["lcp.renderTime"] = t.renderTime), t.size != null && (a["lcp.size"] = t.size));
  const c = Aes({
    name: o,
    transaction: s,
    attributes: a,
    startTime: r
  });
  c && (c.addEvent("lcp", {
    [vmt]: "millisecond",
    [_mt]: e
  }), c.end(r));
}
var A6g = W({
  "lcp.js"() {
    "use strict";

    I(), Xu(), vvn(), cFt(), Wmt();
  }
});
function Afe(e) {
  return e && ((wU() || performance.timeOrigin) + e) / 1e3;
}
function Res(e) {
  const t = {};
  if (e.nextHopProtocol != null) {
    const {
      name: n,
      version: i
    } = w6g(e.nextHopProtocol);
    t["network.protocol.version"] = i, t["network.protocol.name"] = n;
  }
  return wU() || Tvn()?.timeOrigin ? R6g({
    ...t,
    "http.request.redirect_start": Afe(e.redirectStart),
    "http.request.redirect_end": Afe(e.redirectEnd),
    "http.request.worker_start": Afe(e.workerStart),
    "http.request.fetch_start": Afe(e.fetchStart),
    "http.request.domain_lookup_start": Afe(e.domainLookupStart),
    "http.request.domain_lookup_end": Afe(e.domainLookupEnd),
    "http.request.connect_start": Afe(e.connectStart),
    "http.request.secure_connection_start": Afe(e.secureConnectionStart),
    "http.request.connection_end": Afe(e.connectEnd),
    "http.request.request_start": Afe(e.requestStart),
    "http.request.response_start": Afe(e.responseStart),
    "http.request.response_end": Afe(e.responseEnd),
    "http.request.time_to_first_byte": e.responseStart != null ? e.responseStart / 1e3 : void 0
  }) : t;
}
function R6g(e) {
  return Object.fromEntries(Object.entries(e).filter(([, t]) => t != null));
}
var M9c = W({
  "resourceTiming.js"() {
    "use strict";

    I(), Xu(), Wmt();
  }
});
function D9c() {
  if (Tvn() && wU()) {
    const t = M6g();
    return () => {
      t();
    };
  }
  return () => {};
}
function M6g() {
  return k9c(N9c);
}
function P9c() {
  const e = Object.keys(Nbi);
  fvn() && e.forEach(r => {
    yy.addEventListener(r, t, {
      capture: !0,
      passive: !0
    });
  });
  function t(r) {
    const s = r.target;
    if (!s) return;
    const o = cY(s),
      a = Math.round(r.timeStamp);
    if (Gmt.set(a, o), Gmt.size > 50) {
      const c = Gmt.keys().next().value;
      c !== void 0 && Gmt.delete(c);
    }
  }
  function n(r) {
    const s = Math.round(r.startTime);
    let o = Gmt.get(s);
    if (!o) for (let a = -5; a <= 5; a++) {
      const c = Gmt.get(s + a);
      if (c) {
        o = c;
        break;
      }
    }
    return o || "<unknown>";
  }
  const i = ({
    entries: r
  }) => {
    const s = bM(),
      o = s && _M(s);
    r.forEach(a => {
      if (!k6g(a)) return;
      const c = a.interactionId;
      if (c == null || Evn.has(c)) return;
      const l = a.target ? cY(a.target) : n(a);
      if (Lbi.length > 10) {
        const u = Lbi.shift();
        Evn.delete(u);
      }
      Lbi.push(c), Evn.set(c, {
        span: o,
        elementName: l
      });
    });
  };
  PKe("event", i), PKe("first-input", i);
}
var Lbi,
  Evn,
  Gmt,
  L9c,
  Nbi,
  N9c,
  D6g = W({
    "inp.js"() {
      "use strict";

      I(), Xu(), lY(), cFt(), Wmt(), Lbi = [], Evn = new Map(), Gmt = new Map(), L9c = 60, Nbi = {
        click: "click",
        pointerdown: "click",
        pointerup: "click",
        mousedown: "click",
        mouseup: "click",
        touchstart: "click",
        touchend: "click",
        mouseover: "hover",
        mouseout: "hover",
        mouseenter: "hover",
        mouseleave: "hover",
        pointerover: "hover",
        pointerout: "hover",
        pointerenter: "hover",
        pointerleave: "hover",
        dragstart: "drag",
        dragend: "drag",
        drag: "drag",
        dragenter: "drag",
        dragleave: "drag",
        dragover: "drag",
        drop: "drag",
        keydown: "press",
        keyup: "press",
        keypress: "press",
        input: "press"
      }, N9c = ({
        metric: e
      }) => {
        if (e.value == null) return;
        const t = _5(e.value);
        if (t > L9c) return;
        const n = e.entries.find(f => f.duration === e.value && Nbi[f.name]);
        if (!n) return;
        const {
            interactionId: i
          } = n,
          r = Nbi[n.name],
          s = _5(wU() + n.startTime),
          o = bM(),
          a = o ? _M(o) : void 0,
          c = i != null ? Evn.get(i) : void 0,
          l = c?.span || a,
          u = l ? nv(l).description : tv().getScopeData().transactionName,
          h = c?.elementName || cY(n.target),
          p = {
            [VC]: "auto.http.browser.inp",
            [r1]: `ui.interaction.${r}`,
            [SKe]: n.duration
          },
          g = Aes({
            name: h,
            transaction: u,
            attributes: p,
            startTime: s
          });
        g && (g.addEvent("inp", {
          [vmt]: "millisecond",
          [_mt]: e.value
        }), g.end(s + t));
      };
    }
  });
function O9c({
  recordClsStandaloneSpans: e,
  recordLcpStandaloneSpans: t,
  client: n
}) {
  const i = Tvn();
  if (i && wU()) {
    i.mark && yy.performance.mark("sentry-tracing-init");
    const r = t ? I6g(n) : L6g(),
      s = N6g(),
      o = e ? C6g(n) : P6g();
    return () => {
      r?.(), s(), o?.();
    };
  }
  return () => {};
}
function F9c() {
  PKe("longtask", ({
    entries: e
  }) => {
    const t = bM();
    if (!t) return;
    const {
      op: n,
      start_timestamp: i
    } = nv(t);
    for (const r of e) {
      const s = _5(wU() + r.startTime),
        o = _5(r.duration);
      n === "navigation" && i && s < i || LKe(t, s, s + o, {
        name: "Main UI thread blocked",
        op: "ui.long-task",
        attributes: {
          [VC]: "auto.ui.browser.metrics"
        }
      });
    }
  });
}
function B9c() {
  new PerformanceObserver(t => {
    const n = bM();
    if (n) for (const i of t.getEntries()) {
      if (!i.scripts[0]) continue;
      const r = _5(wU() + i.startTime),
        {
          start_timestamp: s,
          op: o
        } = nv(n);
      if (o === "navigation" && s && r < s) continue;
      const a = _5(i.duration),
        c = {
          [VC]: "auto.ui.browser.metrics"
        },
        l = i.scripts[0],
        {
          invoker: u,
          invokerType: h,
          sourceURL: p,
          sourceFunctionName: g,
          sourceCharPosition: f
        } = l;
      c["browser.script.invoker"] = u, c["browser.script.invoker_type"] = h, p && (c["code.filepath"] = p), g && (c["code.function"] = g), f !== -1 && (c["browser.script.source_char_position"] = f), LKe(n, r, r + a, {
        name: "Main UI thread blocked",
        op: "ui.long-animation-frame",
        attributes: c
      });
    }
  }).observe({
    type: "long-animation-frame",
    buffered: !0
  });
}
function U9c() {
  PKe("event", ({
    entries: e
  }) => {
    const t = bM();
    if (t) {
      for (const n of e) if (n.name === "click") {
        const i = _5(wU() + n.startTime),
          r = _5(n.duration),
          s = {
            name: cY(n.target),
            op: `ui.interaction.${n.name}`,
            startTime: i,
            attributes: {
              [VC]: "auto.ui.browser.metrics"
            }
          },
          o = a_i(n.target);
        o && (s.attributes["ui.component_name"] = o), LKe(t, i, i + r, s);
      }
    }
  });
}
function P6g() {
  return Ees(({
    metric: e
  }) => {
    const t = e.entries[e.entries.length - 1];
    t && (Rfe.cls = {
      value: e.value,
      unit: ""
    }, Fbi = t);
  }, !0);
}
function L6g() {
  return Ies(({
    metric: e
  }) => {
    const t = e.entries[e.entries.length - 1];
    t && (Rfe.lcp = {
      value: e.value,
      unit: "millisecond"
    }, Fre = t);
  }, !0);
}
function N6g() {
  return f6g(({
    metric: e
  }) => {
    e.entries[e.entries.length - 1] && (Rfe.ttfb = {
      value: e.value,
      unit: "millisecond"
    });
  });
}
function $9c(e, t) {
  const n = Tvn(),
    i = wU();
  if (!n?.getEntries || !i) return;
  const r = _5(i),
    s = n.getEntries(),
    {
      op: o,
      start_timestamp: a
    } = nv(e);
  s.slice(Mes).forEach(c => {
    const l = _5(c.startTime),
      u = _5(Math.max(0, c.duration));
    if (!(o === "navigation" && a && r + l < a)) switch (c.entryType) {
      case "navigation":
        {
          U6g(e, c, r);
          break;
        }
      case "mark":
      case "paint":
      case "measure":
        {
          F6g(e, c, l, u, r, t.ignorePerformanceApiSpans);
          const h = xbi(),
            p = c.startTime < h.firstHiddenTime;
          c.name === "first-paint" && p && (Rfe.fp = {
            value: c.startTime,
            unit: "millisecond"
          }), c.name === "first-contentful-paint" && p && (Rfe.fcp = {
            value: c.startTime,
            unit: "millisecond"
          });
          break;
        }
      case "resource":
        {
          W6g(e, c, c.name, l, u, r, t.ignoreResourceSpans);
          break;
        }
    }
  }), Mes = Math.max(s.length - 1, 0), G6g(e), o === "pageload" && (q6g(Rfe), t.recordClsOnPageloadSpan || delete Rfe.cls, t.recordLcpOnPageloadSpan || delete Rfe.lcp, Object.entries(Rfe).forEach(([c, l]) => {
    cQr(c, l.value, l.unit);
  }), e.setAttribute("performance.timeOrigin", r), e.setAttribute("performance.activationStart", $mt()), j6g(e, t)), Fre = void 0, Fbi = void 0, Rfe = {};
}
function O6g(e) {
  if (e?.entryType === "measure") try {
    return e.detail.devtools.track === "Components \u269B";
  } catch {
    return;
  }
}