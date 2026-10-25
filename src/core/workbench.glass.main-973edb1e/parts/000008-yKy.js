async function yKy(t, e) {
  if (t?.body) {
    const n = t.body,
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
        clearTimeout(o), a && (e(), s = !1);
      } catch {
        s = !1;
      } finally {
        clearTimeout(o);
      }
    }
    clearTimeout(r), i.releaseLock(), n.cancel().then(null, () => {});
  }
}
function SKy(t) {
  let e;
  try {
    e = t.clone();
  } catch {
    return;
  }
  yKy(e, () => {
    pke("fetch-body-resolved", {
      endTimestamp: R3() * 1e3,
      response: t
    });
  });
}
function nPo(t, e) {
  return !!t && typeof t == "object" && !!t[e];
}
function Pdd(t) {
  return typeof t == "string" ? t : t ? nPo(t, "url") ? t.url : t.toString ? t.toString() : "" : "";
}
function kKy(t) {
  if (t.length === 0) return {
    method: "GET",
    url: ""
  };
  if (t.length === 2) {
    const [n, i] = t;
    return {
      url: Pdd(n),
      method: nPo(i, "method") ? String(i.method).toUpperCase() : "GET"
    };
  }
  const e = t[0];
  return {
    url: Pdd(e),
    method: nPo(e, "method") ? String(e.method).toUpperCase() : "GET"
  };
}
function wKy(t) {
  const [e, n] = t;
  try {
    if (typeof n == "object" && n !== null && "headers" in n && n.headers) return new Headers(n.headers);
    if (Iod(e)) return new Headers(e.headers);
  } catch {}
}
var CKy = L({
  "fetch.js"() {
    "use strict";

    E(), Cj(), Ste(), Add(), gke(), m8(), eJn();
  }
});
function Mdd() {
  return typeof __SENTRY_BROWSER_BUNDLE__ < "u" && !!__SENTRY_BROWSER_BUNDLE__;
}
function iPo() {
  return "npm";
}
var Ddd = L({
  "env.js"() {
    "use strict";

    E();
  }
});
function Ndd() {
  return !Mdd() && Object.prototype.toString.call(typeof process < "u" ? process : 0) === "[object process]";
}
function rPo(t, e) {
  return t.require(e);
}
function TKy(t, e = module) {
  let n;
  try {
    n = rPo(e, t);
  } catch {}
  if (!n) try {
    const {
      cwd: i
    } = rPo(e, "process");
    n = rPo(e, `${i()}/node_modules/${t}`);
  } catch {}
  return n;
}
var Ldd = L({
  "node.js"() {
    "use strict";

    E(), Ddd();
  }
});
function zJn() {
  return typeof window < "u" && (!Ndd() || EKy());
}
function EKy() {
  return t_.process?.type === "renderer";
}
var IKy = L({
  "isBrowser.js"() {
    "use strict";

    E(), Ldd(), m8();
  }
});
function xKy(t, e, n) {
  const i = t[e];
  if (typeof i == "function") {
    try {
      t[e] = n;
    } catch {
      Object.defineProperty(t, e, {
        value: n,
        writable: !0,
        configurable: !0,
        enumerable: !0
      });
    }
    if (t.default === i) try {
      t.default = n;
    } catch {
      Object.defineProperty(t, "default", {
        value: n,
        writable: !0,
        configurable: !0,
        enumerable: !0
      });
    }
  }
}
var AKy = L({
  "exports.js"() {
    "use strict";

    E();
  }
});
function sPo(t, e = !1) {
  return !(e || t && !t.startsWith("/") && !t.match(/^[A-Z]:/) && !t.startsWith(".") && !t.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && t !== void 0 && !t.includes("node_modules/");
}
function Odd(t) {
  const e = /^\s*[-]{4,}$/,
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
      let a, l, c, u, d;
      if (o[1]) {
        c = o[1];
        let f = c.lastIndexOf(".");
        if (c[f - 1] === "." && f--, f > 0) {
          a = c.slice(0, f), l = c.slice(f + 1);
          const g = a.indexOf(".Module");
          g > 0 && (c = c.slice(g + 1), a = a.slice(0, g));
        }
        u = void 0;
      }
      l && (u = a, d = l), l === "<anonymous>" && (d = void 0, c = void 0), c === void 0 && (d = d || oz, c = u ? `${u}.${d}` : d);
      let h = o[2]?.startsWith("file://") ? o[2].slice(7) : o[2];
      const p = o[5] === "native";
      return h?.match(/\/[A-Z]:/) && (h = h.slice(1)), !h && o[5] && !p && (h = o[5]), {
        filename: h ? decodeURI(h) : void 0,
        module: t ? t(h) : void 0,
        function: c,
        lineno: Bdd(o[3]),
        colno: Bdd(o[4]),
        in_app: sPo(h || "", p)
      };
    }
    if (r.match(e)) return {
      filename: r
    };
  };
}
function Fdd(t) {
  return [90, Odd(t)];
}
function Bdd(t) {
  return parseInt(t || "", 10) || void 0;
}
var Udd = L({
  "node-stack-trace.js"() {
    "use strict";

    E(), l4t();
  }
});
function RKy(t, e, n, i) {
  const r = t();
  let s = !1,
    o = !0;
  return setInterval(() => {
    const a = r.getTimeMs();
    s === !1 && a > e + n && (s = !0, o && i()), a < e + n && (s = !1);
  }, 20), {
    poll: () => {
      r.reset();
    },
    enabled: a => {
      o = a;
    }
  };
}
function PKy(t, e, n) {
  const i = e ? e.replace(/^file:\/\//, "") : void 0,
    r = t.location.columnNumber ? t.location.columnNumber + 1 : void 0,
    s = t.location.lineNumber ? t.location.lineNumber + 1 : void 0;
  return {
    filename: i,
    module: n(i),
    function: t.functionName || oz,
    colno: r,
    lineno: s,
    in_app: i ? sPo(i) : void 0
  };
}
var MKy = L({
    "anr.js"() {
      "use strict";

      E(), Udd(), l4t();
    }
  }),
  jdd,
  DKy = L({
    "lru.js"() {
      "use strict";

      E(), jdd = class {
        constructor(t) {
          this._maxSize = t, this._cache = new Map();
        }
        get size() {
          return this._cache.size;
        }
        get(t) {
          const e = this._cache.get(t);
          if (e !== void 0) return this._cache.delete(t), this._cache.set(t, e), e;
        }
        set(t, e) {
          if (this._cache.size >= this._maxSize) {
            const n = this._cache.keys().next().value;
            this._cache.delete(n);
          }
          this._cache.set(t, e);
        }
        remove(t) {
          const e = this._cache.get(t);
          return e && this._cache.delete(t), e;
        }
        clear() {
          this._cache.clear();
        }
        keys() {
          return Array.from(this._cache.keys());
        }
        values() {
          const t = [];
          return this._cache.forEach(e => t.push(e)), t;
        }
      };
    }
  });
function $dd(t) {
  const n = t_[Symbol.for("@vercel/request-context")]?.get?.();
  n?.waitUntil && n.waitUntil(t);
}
var Hdd = L({
  "vercelWaitUntil.js"() {
    "use strict";

    E(), m8();
  }
});
async function cbr(t) {
  try {
    so.log("Flushing events..."), await yRo(t), so.log("Done flushing events");
  } catch (e) {
    so.log(`Error while flushing events:
`, e);
  }
}
async function NKy(t = {}) {
  const {
    timeout: e = 2e3
  } = t;
  if ("cloudflareWaitUntil" in t && typeof t?.cloudflareWaitUntil == "function") {
    t.cloudflareWaitUntil(cbr(e));
    return;
  }
  if ("cloudflareCtx" in t && typeof t.cloudflareCtx?.waitUntil == "function") {
    t.cloudflareCtx.waitUntil(cbr(e));
    return;
  }
  if (t_[Symbol.for("@vercel/request-context")]) {
    $dd(cbr(e));
    return;
  }
  if (typeof process > "u") return;
  (!!process.env.FUNCTIONS_WORKER_RUNTIME || !!process.env.LAMBDA_TASK_ROOT || !!process.env.K_SERVICE || !!process.env.CF_PAGES || !!process.env.VERCEL || !!process.env.NETLIFY) && (await cbr(e));
}
var LKy = L({
    "flushIfServerless.js"() {
      "use strict";

      E(), Ede(), JC(), Hdd(), m8();
    }
  }),
  vh = L({
    "index.js"() {
      "use strict";

      E(), rZ(), rW(), XAo(), Ede(), nR(), $od(), sJn(), Xxe(), Qvr(), rJn(), Aad(), CRo(), old(), zWy(), VWy(), KWy(), YWy(), ZWy(), sZ(), __r(), mRo(), lld(), Khn(), rGy(), p_r(), Sld(), kld(), kld(), iZ(), h4t(), fJn(), oGy(), QRo(), uGy(), dGy(), gGy(), l_r(), JRo(), vGy(), Nld(), Nld(), TGy(), xGy(), FGy(), jGy(), GGy(), zGy(), XGy(), iqy(), cqy(), dqy(), pqy(), gqy(), Acd(), bqy(), Eqy(), Aqy(), kzy(), wzy(), IJn(), Rzy(), Nzy(), PRo(), Bzy(), jzy(), lVy(), Fud(), EVy(), obr(), qVy(), udd(), rKy(), Y2o(), mKy(), Q2o(), h2o(), Fld(), fKy(), Aod(), AOe(), Edd(), m8(), L_r(), CKy(), kod(), wod(), eJn(), Cj(), IKy(), JC(), Qge(), Ldd(), _4t(), Ste(), mcd(), HRo(), s2o(), AKy(), l4t(), Udd(), qje(), Add(), kJn(), gke(), i_r(), Ddd(), Ske(), Xad(), VRo(), Vhn(), I_r(), jRo(), MKy(), DKy(), x_t(), Hdd(), LKy(), tAo(), Dad(), Mod();
    }
  }),
  H_t,
  VJn = L({
    "debug-build.js"() {
      "use strict";

      E(), H_t = !1;
    }
  }),
  Kk,
  Pse = L({
    "types.js"() {
      "use strict";

      E(), vh(), Kk = t_;
    }
  }),
  Wdd,
  hpn,
  KJn = L({
    "bindReporter.js"() {
      "use strict";

      E(), Wdd = (t, e) => t > e[1] ? "poor" : t > e[0] ? "needs-improvement" : "good", hpn = (t, e, n, i) => {
        let r, s;
        return o => {
          e.value >= 0 && (o || i) && (s = e.value - (r ?? 0), (s || r === void 0) && (r = e.value, e.delta = s, e.rating = Wdd(e.value, n), t(e)));
        };
      };
    }
  }),
  Gdd,
  OKy = L({
    "generateUniqueID.js"() {
      "use strict";

      E(), Gdd = () => `v5-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`;
    }
  }),
  ppn,
  ubr = L({
    "getNavigationEntry.js"() {
      "use strict";

      E(), Pse(), ppn = (t = !0) => {
        const e = Kk.performance?.getEntriesByType?.("navigation")[0];
        if (!t || e && e.responseStart > 0 && e.responseStart < performance.now()) return e;
      };
    }
  }),
  O4t,
  mpn = L({
    "getActivationStart.js"() {
      "use strict";

      E(), ubr(), O4t = () => ppn()?.activationStart ?? 0;
    }
  }),
  fpn,
  YJn = L({
    "initMetric.js"() {
      "use strict";

      E(), Pse(), OKy(), mpn(), ubr(), fpn = (t, e = -1) => {
        const n = ppn();
        let i = "navigate";
        return n && (Kk.document?.prerendering || O4t() > 0 ? i = "prerender" : Kk.document?.wasDiscarded ? i = "restore" : n.type && (i = n.type.replace(/_/g, "-"))), {
          name: t,
          value: e,
          rating: "good",
          delta: 0,
          entries: [],
          id: Gdd(),
          navigationType: i
        };
      };
    }
  });
function oPo(t, e) {
  return dbr.get(t) || dbr.set(t, new e()), dbr.get(t);
}
var dbr,
  aPo = L({
    "initUnique.js"() {
      "use strict";

      E(), dbr = new WeakMap();
    }
  }),
  qdd,
  FKy = L({
    "LayoutShiftManager.js"() {
      "use strict";

      E(), qdd = class {
        constructor() {
          this._sessionValue = 0, this._sessionEntries = [];
        }
        _processEntry(t) {
          if (t.hadRecentInput) return;
          const e = this._sessionEntries[0],
            n = this._sessionEntries[this._sessionEntries.length - 1];
          this._sessionValue && e && n && t.startTime - n.startTime < 1e3 && t.startTime - e.startTime < 5e3 ? (this._sessionValue += t.value, this._sessionEntries.push(t)) : (this._sessionValue = t.value, this._sessionEntries = [t]), this._onAfterProcessingUnexpectedShift?.(t);
        }
      };
    }
  }),
  F4t,
  gpn = L({
    "observe.js"() {
      "use strict";

      E(), F4t = (t, e, n = {}) => {
        try {
          if (PerformanceObserver.supportedEntryTypes.includes(t)) {
            const i = new PerformanceObserver(r => {
              Promise.resolve().then(() => {
                e(r.getEntries());
              });
            });
            return i.observe({
              type: t,
              buffered: !0,
              ...n
            }), i;
          }
        } catch {}
      };
    }
  }),
  hbr,
  lPo = L({
    "runOnce.js"() {
      "use strict";

      E(), hbr = t => {
        let e = !1;
        return () => {
          e || (t(), e = !0);
        };
      };
    }
  }),
  vpn,
  zdd,
  XJn,
  Vdd,
  Kdd,
  pbr,
  cPo = L({
    "getVisibilityWatcher.js"() {
      "use strict";

      E(), Pse(), mpn(), vpn = -1, zdd = () => Kk.document?.visibilityState === "hidden" && !Kk.document?.prerendering ? 0 : 1 / 0, XJn = t => {
        Kk.document.visibilityState === "hidden" && vpn > -1 && (vpn = t.type === "visibilitychange" ? t.timeStamp : 0, Kdd());
      }, Vdd = () => {
        addEventListener("visibilitychange", XJn, !0), addEventListener("prerenderingchange", XJn, !0);
      }, Kdd = () => {
        removeEventListener("visibilitychange", XJn, !0), removeEventListener("prerenderingchange", XJn, !0);
      }, pbr = () => {
        if (Kk.document && vpn < 0) {
          const t = O4t();
          vpn = (Kk.document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").filter(n => n.name === "hidden" && n.startTime > t)[0]?.startTime) ?? zdd(), Vdd();
        }
        return {
          get firstHiddenTime() {
            return vpn;
          }
        };
      };
    }
  }),
  QJn,
  mbr = L({
    "whenActivated.js"() {
      "use strict";

      E(), Pse(), QJn = t => {
        Kk.document?.prerendering ? addEventListener("prerenderingchange", () => t(), !0) : t();
      };
    }
  }),
  Ydd,
  Xdd,
  BKy = L({
    "onFCP.js"() {
      "use strict";

      E(), KJn(), mpn(), cPo(), YJn(), gpn(), mbr(), Ydd = [1800, 3e3], Xdd = (t, e = {}) => {
        QJn(() => {
          const n = pbr(),
            i = fpn("FCP");
          let r;
          const o = F4t("paint", a => {
            for (const l of a) l.name === "first-contentful-paint" && (o.disconnect(), l.startTime < n.firstHiddenTime && (i.value = Math.max(l.startTime - O4t(), 0), i.entries.push(l), r(!0)));
          });
          o && (r = hpn(t, i, Ydd, e.reportAllChanges));
        });
      };
    }
  }),
  Qdd,
  Zdd,
  UKy = L({
    "getCLS.js"() {
      "use strict";

      E(), Pse(), KJn(), YJn(), aPo(), FKy(), gpn(), lPo(), BKy(), Qdd = [.1, .25], Zdd = (t, e = {}) => {
        Xdd(hbr(() => {
          const n = fpn("CLS", 0);
          let i;
          const r = oPo(e, qdd),
            s = a => {
              for (const l of a) r._processEntry(l);
              r._sessionValue > n.value && (n.value = r._sessionValue, n.entries = r._sessionEntries, i());
            },
            o = F4t("layout-shift", s);
          o && (i = hpn(t, n, Qdd, e.reportAllChanges), Kk.document?.addEventListener("visibilitychange", () => {
            Kk.document?.visibilityState === "hidden" && (s(o.takeRecords()), i(!0));
          }), Kk?.setTimeout?.(i));
        }));
      };
    }
  }),
  uPo,
  fbr,
  ZJn,
  Jdd,
  dPo,
  hPo,
  ehd,
  thd = L({
    "interactionCountPolyfill.js"() {
      "use strict";

      E(), gpn(), uPo = 0, fbr = 1 / 0, ZJn = 0, Jdd = t => {
        t.forEach(e => {
          e.interactionId && (fbr = Math.min(fbr, e.interactionId), ZJn = Math.max(ZJn, e.interactionId), uPo = ZJn ? (ZJn - fbr) / 7 + 1 : 0);
        });
      }, hPo = () => dPo ? uPo : performance.interactionCount || 0, ehd = () => {
        "interactionCount" in performance || dPo || (dPo = F4t("event", Jdd, {
          type: "event",
          buffered: !0,
          durationThreshold: 0
        }));
      };
    }
  }),
  gbr,
  pPo,
  nhd,
  ihd,
  jKy = L({
    "InteractionManager.js"() {
      "use strict";

      E(), thd(), gbr = 10, pPo = 0, nhd = () => hPo() - pPo, ihd = class {
        constructor() {
          this._longestInteractionList = [], this._longestInteractionMap = new Map();
        }
        _resetInteractions() {
          pPo = hPo(), this._longestInteractionList.length = 0, this._longestInteractionMap.clear();
        }
        _estimateP98LongestInteraction() {
          const t = Math.min(this._longestInteractionList.length - 1, Math.floor(nhd() / 50));
          return this._longestInteractionList[t];
        }
        _processEntry(t) {
          if (this._onBeforeProcessingEntry?.(t), !(t.interactionId || t.entryType === "first-input")) return;
          const e = this._longestInteractionList.at(-1);
          let n = this._longestInteractionMap.get(t.interactionId);
          if (n || this._longestInteractionList.length < gbr || t.duration > e._latency) {
            if (n ? t.duration > n._latency ? (n.entries = [t], n._latency = t.duration) : t.duration === n._latency && t.startTime === n.entries[0].startTime && n.entries.push(t) : (n = {
              id: t.interactionId,
              entries: [t],
              _latency: t.duration
            }, this._longestInteractionMap.set(n.id, n), this._longestInteractionList.push(n)), this._longestInteractionList.sort((i, r) => r._latency - i._latency), this._longestInteractionList.length > gbr) {
              const i = this._longestInteractionList.splice(gbr);
              for (const r of i) this._longestInteractionMap.delete(r.id);
            }
            this._onAfterProcessingINPCandidate?.(n);
          }
        }
      };
    }
  }),
  mPo,
  rhd = L({
    "onHidden.js"() {
      "use strict";

      E(), Pse(), mPo = t => {
        const e = n => {
          (n.type === "pagehide" || Kk.document?.visibilityState === "hidden") && t(n);
        };
        Kk.document && (addEventListener("visibilitychange", e, !0), addEventListener("pagehide", e, !0));
      };
    }
  }),
  fPo,
  shd = L({
    "whenIdleOrHidden.js"() {
      "use strict";

      E(), Pse(), lPo(), fPo = t => {
        const e = "requestIdleCallback" in Kk ? 1e3 : 0,
          n = Kk.requestIdleCallback || Kk.setTimeout,
          i = Kk.cancelIdleCallback || Kk.clearTimeout;
        if (Kk.document?.visibilityState === "hidden") t();else {
          const r = hbr(t);
          let s = -1;
          const o = () => {
            i(s), removeEventListener("visibilitychange", o, {
              capture: !0
            }), removeEventListener("pagehide", o, {
              capture: !0
            }), r();
          };
          Kk.document && (addEventListener("visibilitychange", o, {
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
            timeout: e
          });
        }
      };
    }
  }),
  ohd,
  ahd,
  lhd,
  $Ky = L({
    "getINP.js"() {
      "use strict";

      E(), KJn(), YJn(), aPo(), jKy(), gpn(), rhd(), thd(), mbr(), shd(), ohd = [200, 500], ahd = 40, lhd = (t, e = {}) => {
        globalThis.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype && QJn(() => {
          ehd();
          const n = fpn("INP");
          let i;
          const r = oPo(e, ihd),
            s = a => {
              for (const l of a) r._processEntry(l);
              fPo(() => {
                const l = r._estimateP98LongestInteraction();
                l && l._latency !== n.value && (n.value = l._latency, n.entries = l.entries, i());
              });
            },
            o = F4t("event", s, {
              durationThreshold: e.durationThreshold ?? ahd
            });
          i = hpn(t, n, ohd, e.reportAllChanges), o && (o.observe({
            type: "first-input",
            buffered: !0
          }), mPo(() => {
            s(o.takeRecords()), i(!0);
          }));
        });
      };
    }
  }),
  chd,
  HKy = L({
    "LCPEntryManager.js"() {
      "use strict";

      E(), chd = class {
        _processEntry(t) {
          this._onBeforeProcessingEntry?.(t);
        }
      };
    }
  }),
  uhd,
  dhd,
  WKy = L({
    "getLCP.js"() {
      "use strict";

      E(), Pse(), KJn(), mpn(), cPo(), YJn(), aPo(), HKy(), gpn(), lPo(), mbr(), shd(), uhd = [2500, 4e3], dhd = (t, e = {}) => {
        QJn(() => {
          const n = pbr(),
            i = fpn("LCP");
          let r;
          const s = oPo(e, chd),
            o = l => {
              e.reportAllChanges || (l = l.slice(-1));
              for (const c of l) s._processEntry(c), c.startTime < n.firstHiddenTime && (i.value = Math.max(c.startTime - O4t(), 0), i.entries = [c], r());
            },
            a = F4t("largest-contentful-paint", o);
          if (a) {
            r = hpn(t, i, uhd, e.reportAllChanges);
            const l = hbr(() => {
              o(a.takeRecords()), a.disconnect(), r(!0);
            });
            for (const c of ["keydown", "click", "visibilitychange"]) Kk.document && addEventListener(c, () => fPo(l), {
              capture: !0,
              once: !0
            });
          }
        });
      };
    }
  }),
  hhd,
  vbr,
  phd,
  GKy = L({
    "onTTFB.js"() {
      "use strict";

      E(), Pse(), KJn(), mpn(), ubr(), YJn(), mbr(), hhd = [800, 1800], vbr = t => {
        Kk.document?.prerendering ? QJn(() => vbr(t)) : Kk.document?.readyState !== "complete" ? addEventListener("load", () => vbr(t), !0) : setTimeout(t);
      }, phd = (t, e = {}) => {
        const n = fpn("TTFB"),
          i = hpn(t, n, hhd, e.reportAllChanges);
        vbr(() => {
          const r = ppn();
          r && (n.value = Math.max(r.responseStart - O4t(), 0), n.entries = [r], i(!0));
        });
      };
    }
  });
function gPo(t, e = !1) {
  return _br("cls", t, zKy, vhd, e);
}
function vPo(t, e = !1) {
  return _br("lcp", t, VKy, _hd, e);
}
function qKy(t) {
  return _br("ttfb", t, KKy, bhd);
}
function mhd(t) {
  return _br("inp", t, YKy, yhd);
}
function W_t(t, e) {
  return fhd(t, e), eei[t] || (XKy(t), eei[t] = !0), ghd(t, e);
}
function JJn(t, e) {
  const n = _pn[t];
  if (n?.length) for (const i of n) try {
    i(e);
  } catch (r) {
    H_t && so.error(`Error while triggering instrumentation handler.
Type: ${t}
Name: ${xse(i)}
Error:`, r);
  }
}
function zKy() {
  return Zdd(t => {
    JJn("cls", {
      metric: t
    }), vhd = t;
  }, {
    reportAllChanges: !0
  });
}
function VKy() {
  return dhd(t => {
    JJn("lcp", {
      metric: t
    }), _hd = t;
  }, {
    reportAllChanges: !0
  });
}
function KKy() {
  return phd(t => {
    JJn("ttfb", {
      metric: t
    }), bhd = t;
  });
}
function YKy() {
  return lhd(t => {
    JJn("inp", {
      metric: t
    }), yhd = t;
  });
}
function _br(t, e, n, i, r = !1) {
  fhd(t, e);
  let s;
  return eei[t] || (s = n(), eei[t] = !0), i && e({
    metric: i
  }), ghd(t, e, r ? s : void 0);
}
function XKy(t) {
  const e = {};
  t === "event" && (e.durationThreshold = 0), F4t(t, n => {
    JJn(t, {
      entries: n
    });
  }, e);
}
function fhd(t, e) {
  _pn[t] = _pn[t] || [], _pn[t].push(e);
}
function ghd(t, e, n) {
  return () => {
    n && n();
    const i = _pn[t];
    if (!i) return;
    const r = i.indexOf(e);
    r !== -1 && i.splice(r, 1);
  };
}
function QKy(t) {
  return "duration" in t;
}
var _pn,
  eei,
  vhd,
  _hd,
  bhd,
  yhd,
  bpn = L({
    "instrument.js"() {
      "use strict";

      E(), vh(), VJn(), UKy(), $Ky(), WKy(), gpn(), GKy(), _pn = {}, eei = {};
    }
  });
function _Po(t) {
  return typeof t == "number" && isFinite(t);
}
function G_t(t, e, n, {
  ...i
}) {
  const r = zb(t).start_timestamp;
  return r && r > e && typeof t.updateStartTime == "function" && t.updateStartTime(e), b4t(t, () => {
    const s = POe({
      startTime: e,
      ...i
    });
    return s && s.end(n), s;
  });
}
function bPo(t) {
  const e = lh();
  if (!e) return;
  const {
      name: n,
      transaction: i,
      attributes: r,
      startTime: s
    } = t,
    {
      release: o,
      environment: a,
      sendDefaultPii: l
    } = e.getOptions(),
    u = e.getIntegrationByName("Replay")?.getReplayId(),
    d = qb(),
    h = d.getUser(),
    p = h !== void 0 ? h.email || h.id || h.ip_address : void 0;
  let f;
  try {
    f = d.getScopeData().contexts.profile.profile_id;
  } catch {}
  const g = {
    release: o,
    environment: a,
    user: p || void 0,
    profile_id: f || void 0,
    replay_id: u || void 0,
    transaction: i,
    "user_agent.original": Kk.navigator?.userAgent,
    "client.address": l ? "{{auto}}" : void 0,
    ...r
  };
  return POe({
    name: n,
    attributes: g,
    startTime: s,
    experimental: {
      standalone: !0
    }
  });
}
function tei() {
  return Kk.addEventListener && Kk.performance;
}
function Ej(t) {
  return t / 1e3;
}
function ZKy(t) {
  let e = "unknown",
    n = "unknown",
    i = "";
  for (const r of t) {
    if (r === "/") {
      [e, n] = t.split("/");
      break;
    }
    if (!isNaN(Number(r))) {
      e = i === "h" ? "http" : i, n = t.split(i)[1];
      break;
    }
    i += r;
  }
  return i === t && (e = i), {
    name: e,
    version: n
  };
}
function Shd(t) {
  try {
    return PerformanceObserver.supportedEntryTypes.includes(t);
  } catch {
    return !1;
  }
}
function khd(t, e) {
  let n,
    i = !1;
  function r(a) {
    !i && n && e(a, n), i = !0;
  }
  mPo(() => {
    r("pagehide");
  });
  const s = t.on("beforeStartNavigationSpan", (a, l) => {
      l?.isRedirect || (r("navigation"), s(), o());
    }),
    o = t.on("afterStartPageLoadSpan", a => {
      n = a.spanContext().spanId, o();
    });
}
var B4t = L({
  "utils.js"() {
    "use strict";

    E(), vh(), Pse(), rhd();
  }
});
function JKy(t) {
  let e = 0,
    n;
  if (!Shd("layout-shift")) return;
  const i = gPo(({
    metric: r
  }) => {
    const s = r.entries[r.entries.length - 1];
    s && (e = r.value, n = s);
  }, !0);
  khd(t, (r, s) => {
    eYy(e, n, s, r), i();
  });
}
function eYy(t, e, n, i) {
  H_t && so.log(`Sending CLS span (${t})`);
  const r = e ? Ej((az() || 0) + e.startTime) : R3(),
    s = qb().getScopeData().transactionName,
    o = e ? Rse(e.sources[0]?.node) : "Layout shift",
    a = {
      [YE]: "auto.http.browser.cls",
      [Ax]: "ui.webvital.cls",
      [P_t]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  e?.sources && e.sources.forEach((c, u) => {
    a[`cls.source.${u + 1}`] = Rse(c.node);
  });
  const l = bPo({
    name: o,
    transaction: s,
    attributes: a,
    startTime: r
  });
  l && (l.addEvent("cls", {
    [p4t]: "",
    [m4t]: t
  }), l.end(r));
}
var tYy = L({
  "cls.js"() {
    "use strict";

    E(), vh(), VJn(), bpn(), B4t();
  }
});
function nYy(t) {
  let e = 0,
    n;
  if (!Shd("largest-contentful-paint")) return;
  const i = vPo(({
    metric: r
  }) => {
    const s = r.entries[r.entries.length - 1];
    s && (e = r.value, n = s);
  }, !0);
  khd(t, (r, s) => {
    iYy(e, n, s, r), i();
  });
}
function iYy(t, e, n, i) {
  H_t && so.log(`Sending LCP span (${t})`);
  const r = Ej((az() || 0) + (e?.startTime || 0)),
    s = qb().getScopeData().transactionName,
    o = e ? Rse(e.element) : "Largest contentful paint",
    a = {
      [YE]: "auto.http.browser.lcp",
      [Ax]: "ui.webvital.lcp",
      [P_t]: 0,
      "sentry.pageload.span_id": n,
      "sentry.report_event": i
    };
  e && (e.element && (a["lcp.element"] = Rse(e.element)), e.id && (a["lcp.id"] = e.id), e.url && (a["lcp.url"] = e.url), e.loadTime != null && (a["lcp.loadTime"] = e.loadTime), e.renderTime != null && (a["lcp.renderTime"] = e.renderTime), e.size != null && (a["lcp.size"] = e.size));
  const l = bPo({
    name: o,
    transaction: s,
    attributes: a,
    startTime: r
  });
  l && (l.addEvent("lcp", {
    [p4t]: "millisecond",
    [m4t]: t
  }), l.end(r));
}
var rYy = L({
  "lcp.js"() {
    "use strict";

    E(), vh(), VJn(), bpn(), B4t();
  }
});
function nAe(t) {
  return t && ((az() || performance.timeOrigin) + t) / 1e3;
}
function yPo(t) {
  const e = {};
  if (t.nextHopProtocol != null) {
    const {
      name: n,
      version: i
    } = ZKy(t.nextHopProtocol);
    e["network.protocol.version"] = i, e["network.protocol.name"] = n;
  }
  return az() || tei()?.timeOrigin ? sYy({
    ...e,
    "http.request.redirect_start": nAe(t.redirectStart),
    "http.request.redirect_end": nAe(t.redirectEnd),
    "http.request.worker_start": nAe(t.workerStart),
    "http.request.fetch_start": nAe(t.fetchStart),
    "http.request.domain_lookup_start": nAe(t.domainLookupStart),
    "http.request.domain_lookup_end": nAe(t.domainLookupEnd),
    "http.request.connect_start": nAe(t.connectStart),
    "http.request.secure_connection_start": nAe(t.secureConnectionStart),
    "http.request.connection_end": nAe(t.connectEnd),
    "http.request.request_start": nAe(t.requestStart),
    "http.request.response_start": nAe(t.responseStart),
    "http.request.response_end": nAe(t.responseEnd),
    "http.request.time_to_first_byte": t.responseStart != null ? t.responseStart / 1e3 : void 0
  }) : e;
}
function sYy(t) {
  return Object.fromEntries(Object.entries(t).filter(([, e]) => e != null));
}
var whd = L({
  "resourceTiming.js"() {
    "use strict";

    E(), vh(), B4t();
  }
});
function Chd() {
  if (tei() && az()) {
    const e = oYy();
    return () => {
      e();
    };
  }
  return () => {};
}
function oYy() {
  return mhd(Ihd);
}
function Thd() {
  const t = Object.keys(ybr);
  zJn() && t.forEach(r => {
    Kk.addEventListener(r, e, {
      capture: !0,
      passive: !0
    });
  });
  function e(r) {
    const s = r.target;
    if (!s) return;
    const o = Rse(s),
      a = Math.round(r.timeStamp);
    if (U4t.set(a, o), U4t.size > 50) {
      const l = U4t.keys().next().value;
      l !== void 0 && U4t.delete(l);
    }
  }
  function n(r) {
    const s = Math.round(r.startTime);
    let o = U4t.get(s);
    if (!o) for (let a = -5; a <= 5; a++) {
      const l = U4t.get(s + a);
      if (l) {
        o = l;
        break;
      }
    }
    return o || "<unknown>";
  }
  const i = ({
    entries: r
  }) => {
    const s = HN(),
      o = s && $N(s);
    r.forEach(a => {
      if (!QKy(a)) return;
      const l = a.interactionId;
      if (l == null || nei.has(l)) return;
      const c = a.target ? Rse(a.target) : n(a);
      if (bbr.length > 10) {
        const u = bbr.shift();
        nei.delete(u);
      }
      bbr.push(l), nei.set(l, {
        span: o,
        elementName: c
      });
    });
  };
  W_t("event", i), W_t("first-input", i);
}
var bbr,
  nei,
  U4t,
  Ehd,
  ybr,
  Ihd,
  aYy = L({
    "inp.js"() {
      "use strict";

      E(), vh(), Pse(), bpn(), B4t(), bbr = [], nei = new Map(), U4t = new Map(), Ehd = 60, ybr = {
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
      }, Ihd = ({
        metric: t
      }) => {
        if (t.value == null) return;
        const e = Ej(t.value);
        if (e > Ehd) return;
        const n = t.entries.find(f => f.duration === t.value && ybr[f.name]);
        if (!n) return;
        const {
            interactionId: i
          } = n,
          r = ybr[n.name],
          s = Ej(az() + n.startTime),
          o = HN(),
          a = o ? $N(o) : void 0,
          l = i != null ? nei.get(i) : void 0,
          c = l?.span || a,
          u = c ? zb(c).description : qb().getScopeData().transactionName,
          d = l?.elementName || Rse(n.target),
          h = {
            [YE]: "auto.http.browser.inp",
            [Ax]: `ui.interaction.${r}`,
            [P_t]: n.duration
          },
          p = bPo({
            name: d,
            transaction: u,
            attributes: h,
            startTime: s
          });
        p && (p.addEvent("inp", {
          [p4t]: "millisecond",
          [m4t]: t.value
        }), p.end(s + e));
      };
    }
  });
function xhd({
  recordClsStandaloneSpans: t,
  recordLcpStandaloneSpans: e,
  client: n
}) {
  const i = tei();
  if (i && az()) {
    i.mark && Kk.performance.mark("sentry-tracing-init");
    const r = e ? nYy(n) : cYy(),
      s = uYy(),
      o = t ? JKy(n) : lYy();
    return () => {
      r?.(), s(), o?.();
    };
  }
  return () => {};
}
function Ahd() {
  W_t("longtask", ({
    entries: t
  }) => {
    const e = HN();
    if (!e) return;
    const {
      op: n,
      start_timestamp: i
    } = zb(e);
    for (const r of t) {
      const s = Ej(az() + r.startTime),
        o = Ej(r.duration);
      n === "navigation" && i && s < i || G_t(e, s, s + o, {
        name: "Main UI thread blocked",
        op: "ui.long-task",
        attributes: {
          [YE]: "auto.ui.browser.metrics"
        }
      });
    }
  });
}
function Rhd() {
  new PerformanceObserver(e => {
    const n = HN();
    if (n) for (const i of e.getEntries()) {
      if (!i.scripts[0]) continue;
      const r = Ej(az() + i.startTime),
        {
          start_timestamp: s,
          op: o
        } = zb(n);
      if (o === "navigation" && s && r < s) continue;
      const a = Ej(i.duration),
        l = {
          [YE]: "auto.ui.browser.metrics"
        },
        c = i.scripts[0],
        {
          invoker: u,
          invokerType: d,
          sourceURL: h,
          sourceFunctionName: p,
          sourceCharPosition: f
        } = c;
      l["browser.script.invoker"] = u, l["browser.script.invoker_type"] = d, h && (l["code.filepath"] = h), p && (l["code.function"] = p), f !== -1 && (l["browser.script.source_char_position"] = f), G_t(n, r, r + a, {
        name: "Main UI thread blocked",
        op: "ui.long-animation-frame",
        attributes: l
      });
    }
  }).observe({
    type: "long-animation-frame",
    buffered: !0
  });
}
function Phd() {
  W_t("event", ({
    entries: t
  }) => {
    const e = HN();
    if (e) {
      for (const n of t) if (n.name === "click") {
        const i = Ej(az() + n.startTime),
          r = Ej(n.duration),
          s = {
            name: Rse(n.target),
            op: `ui.interaction.${n.name}`,
            startTime: i,
            attributes: {
              [YE]: "auto.ui.browser.metrics"
            }
          },
          o = zvr(n.target);
        o && (s.attributes["ui.component_name"] = o), G_t(e, i, i + r, s);
      }
    }
  });
}
function lYy() {
  return gPo(({
    metric: t
  }) => {
    const e = t.entries[t.entries.length - 1];
    e && (iAe.cls = {
      value: t.value,
      unit: ""
    }, kbr = e);
  }, !0);
}
function cYy() {
  return vPo(({
    metric: t
  }) => {
    const e = t.entries[t.entries.length - 1];
    e && (iAe.lcp = {
      value: t.value,
      unit: "millisecond"
    }, ive = e);
  }, !0);
}
function uYy() {
  return qKy(({
    metric: t
  }) => {
    t.entries[t.entries.length - 1] && (iAe.ttfb = {
      value: t.value,
      unit: "millisecond"
    });
  });
}
function Mhd(t, e) {
  const n = tei(),
    i = az();
  if (!n?.getEntries || !i) return;
  const r = Ej(i),
    s = n.getEntries(),
    {
      op: o,
      start_timestamp: a
    } = zb(t);
  s.slice(SPo).forEach(l => {
    const c = Ej(l.startTime),
      u = Ej(Math.max(0, l.duration));
    if (!(o === "navigation" && a && r + c < a)) switch (l.entryType) {
      case "navigation":
        {
          mYy(t, l, r);
          break;
        }
      case "mark":
      case "paint":
      case "measure":
        {
          hYy(t, l, c, u, r, e.ignorePerformanceApiSpans);
          const d = pbr(),
            h = l.startTime < d.firstHiddenTime;
          l.name === "first-paint" && h && (iAe.fp = {
            value: l.startTime,
            unit: "millisecond"
          }), l.name === "first-contentful-paint" && h && (iAe.fcp = {
            value: l.startTime,
            unit: "millisecond"
          });
          break;
        }
      case "resource":
        {
          vYy(t, l, l.name, c, u, r, e.ignoreResourceSpans);
          break;
        }
    }
  }), SPo = Math.max(s.length - 1, 0), _Yy(t), o === "pageload" && (SYy(iAe), e.recordClsOnPageloadSpan || delete iAe.cls, e.recordLcpOnPageloadSpan || delete iAe.lcp, Object.entries(iAe).forEach(([l, c]) => {
    ZAo(l, c.value, c.unit);
  }), t.setAttribute("performance.timeOrigin", r), t.setAttribute("performance.activationStart", O4t()), bYy(t, e)), ive = void 0, kbr = void 0, iAe = {};
}
function dYy(t) {
  if (t?.entryType === "measure") try {
    return t.detail.devtools.track === "Components \u269B";
  } catch {
    return;
  }
}