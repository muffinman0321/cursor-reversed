function Aax(t) {
  return t.fileTreeSidebarExpanded && t.fileTreeSidebarExpandedExplicitlySet ? t : xDn(t, !0);
}
function Rax(t) {
  return t?.data.subagentInfo?.parentComposerId?.trim() || void 0;
}
function Pax(t) {
  return t.activeBranchName ? [{
    repoPath: t.repoPath,
    repoUrl: t.repoUrl,
    branchName: t.activeBranchName
  }] : [];
}
function Max(t) {
  return {
    editorPanelDisallowed: t.editorPanelDisallowed,
    editorPanelVisible: t.editorPanelVisible
  };
}
function Dax() {
  hOI();
}
E(), xh(), Rs();
import { c as Cqb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Nax } from "./react-runtime/react/esm-index-production.js";
Nc(), nBe(), fk();
import { jsx as Lax, jsxs as Oax } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fax() {
  const t = Cqb(7),
    {
      workspace: e
    } = ox(),
    n = Qe(ts),
    i = o0(),
    r = g9(e),
    s = ENt(),
    o = rHn();
  let a, l;
  return t[0] !== n || t[1] !== s.available || t[2] !== r || t[3] !== o || t[4] !== i ? (a = () => {
    const c = () => {
        if (!s.available || !n.isAuthenticated() || !o) return;
        const h = n.getTeamId();
        i.prefetchQuery({
          queryKey: rd.list(h),
          queryFn: p => {
            const {
              signal: f
            } = p;
            return yUb({
              getClient: r,
              teamId: h,
              signal: f
            });
          },
          staleTime: 1e4
        }), i.prefetchQuery({
          queryKey: Xtn.list(void 0),
          queryFn: p => {
            const {
              signal: f
            } = p;
            return kUb({
              getClient: r,
              signal: f
            });
          },
          staleTime: 3e5
        });
      },
      u = () => {
        dax(), c();
      };
    c(), n.addLoginChangedListener(u);
    const d = n.onDidChangeTeamIds(u);
    return () => {
      n.removeLoginChangedListener(u), d.dispose();
    };
  }, l = [n, s.available, r, i, o], t[0] = n, t[1] = s.available, t[2] = r, t[3] = o, t[4] = i, t[5] = a, t[6] = l) : (a = t[5], l = t[6]), Nax(a, l), null;
}
function Tqb(t) {
  const e = Cqb(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Lax(Fax, {}), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = Oax(kCs, {
    client: rto,
    children: [i, n]
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
E();
import { c as Eqb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Suspense as Bax, useLayoutEffect as Uax } from "./react-runtime/react/esm-index-production.js";
import { jsx as jax, jsxs as $ax } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Hax(t) {
  const e = Eqb(3),
    {
      onVisibleChange: n
    } = t;
  let i, r;
  return e[0] !== n ? (i = () => (n(!0), () => n(!1)), r = [n], e[0] = n, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), Uax(i, r), null;
}
function Zsu(t, e) {
  return t && e;
}
function Jsu(t) {
  const e = Eqb(5),
    {
      active: n,
      onVisibleChange: i,
      children: r
    } = t;
  if (!n) return null;
  let s;
  e[0] !== i ? (s = jax(Hax, {
    onVisibleChange: i
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  return e[2] !== r || e[3] !== s ? (o = $ax(Bax, {
    fallback: null,
    children: [r, s]
  }), e[2] = r, e[3] = s, e[4] = o) : o = e[4], o;
}
bTl(), E(), Rt(), Sn(), KVe(), bs(), Bm(), kDe(), pu(), Uk(), Yn(), S1(), Dp(), _I(), Iin();
import { Suspense as Wax, useCallback as OHn, useLayoutEffect as Gax, useRef as qax, useState as eou } from "./react-runtime/react/esm-index-production.js";
E(), Rt();
import { c as Iqb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as xqb } from "./react-runtime/react/esm-index-production.js";
E();
function Aqb(t) {
  return t <= 0 ? "---" : `${(t / 1024 ** 3).toFixed(2)}GB`;
}
function tou(t) {
  if (t <= 0) return "---";
  if (t < 1e3) return `${t}ms`;
  const e = t / 1e3;
  return Number.isInteger(e) ? `${e}s` : `${e.toFixed(1)}s`;
}
function zax(t, e = !1) {
  return t <= 0 && !e ? "---" : String(t);
}
function Vax(t) {
  return t <= 0 ? "---" : `${t}%`;
}
function Kax(t) {
  if (t.interactionCount === 0) return "Reset INP \xB7 no interactions yet";
  const e = t.interactionCount.toLocaleString("en-US"),
    n = t.interactionCount === 1 ? "interaction" : "interactions";
  return `Reset INP \xB7 last ${`${tou(t.lastInteractionMs)} (${t.lastInteractionName})`} \xB7 ${e} ${n}`;
}
function Yax(t) {
  return t <= 0 ? "---" : t.toLocaleString("en-US");
}
function Xax(t, e) {
  return e ? `${t} (${e})` : t;
}
E(), Rt();
import { c as Qax } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Zax, useEffect as Rqb, useRef as Pqb } from "./react-runtime/react/esm-index-production.js";
E();
function Jax(t) {
  return t <= 0 ? "unknown" : t >= 55 ? "good" : t >= 30 ? "poor" : "bad";
}
function elx(t) {
  switch (t) {
    case "good":
      return "green";
    case "poor":
      return "yellow";
    case "bad":
      return "red";
    default:
      return "primary";
  }
}
E();
var nan = 44,
  FHn = 12,
  Mqb = .03,
  tlx = nan / Mqb;
function nlx() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ilx(t) {
  if (t <= 0) return 120;
  const e = 120 / Math.log(100);
  return 120 - Math.min(120, Math.max(0, e * Math.log(t / 10)));
}
function Dqb(t, e, n) {
  const i = window.devicePixelRatio || 1;
  t.width = Math.round(e * i), t.height = Math.round(n * i), t.style.width = `${e}px`, t.style.height = `${n}px`;
  const r = t.getContext("2d");
  if (r == null) throw new Error("2d canvas context unavailable");
  return r.scale(i, i), {
    ctx: r,
    dpr: i
  };
}
function nou(t) {
  const e = FHn / 2,
    n = FHn / 2 - 1.5;
  return e - Math.sin(t / nan * 2 * Math.PI) * n;
}
function Nqb(t, e, n, i) {
  t.strokeStyle = `hsl(${ilx(i)}, 80%, 55%)`, t.beginPath(), t.moveTo(e, nou(e));
  for (let r = Math.floor(e) + 1; r < n; r++) t.lineTo(r, nou(r));
  t.lineTo(n, nou(n)), t.stroke();
}
function rlx(t) {
  const {
    ctx: e
  } = Dqb(t, nan, FHn);
  e.clearRect(0, 0, nan, FHn), e.lineWidth = 1.5, e.lineCap = "round", Nqb(e, 0, nan, 16);
}
function slx(t) {
  const e = nan,
    n = FHn,
    {
      ctx: i
    } = Dqb(t, e, n);
  return {
    paint(r) {
      if (i.clearRect(0, 0, e, n), r.length < 2) return;
      i.lineWidth = 1.5, i.lineCap = "round";
      const s = r[r.length - 1],
        o = a => e - (s - a) * Mqb;
      for (let a = r.length - 1; a > 0; a--) {
        const l = o(r[a]);
        if (l <= 0) break;
        const c = Math.max(0, o(r[a - 1]));
        Nqb(i, c, l, r[a] - r[a - 1]);
      }
    },
    dispose() {
      i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height);
    }
  };
}
E(), _i(), E();
var olx = 200,
  alx = 500,
  iou = {
    inpMs: 0,
    lastInteractionMs: 0,
    lastInteractionName: "",
    interactionCount: 0
  },
  Lqb = 10,
  llx = 50,
  clx = class {
    constructor() {
      this.windowStartedAt = 0, this.minInteractionId = 1, this.interactionCount = 0, this.maxInteractionId = 0, this.longest = [], this.summary = iou, this.summaryIsStale = !1;
    }
    reset(t) {
      this.windowStartedAt = t, this.minInteractionId = this.maxInteractionId + 1, this.interactionCount = 0, this.longest = [], this.last = void 0, this.summary = iou, this.summaryIsStale = !1;
    }
    record(t) {
      for (const e of t) this.recordEntry(e);
    }
    getSummary() {
      if (!this.summaryIsStale) return this.summary;
      const t = Math.min(this.longest.length - 1, Math.floor(this.interactionCount / llx));
      return this.summary = {
        inpMs: this.longest[t]?.latencyMs ?? 0,
        lastInteractionMs: this.last?.latencyMs ?? 0,
        lastInteractionName: this.last?.name ?? "",
        interactionCount: this.interactionCount
      }, this.summaryIsStale = !1, this.summary;
    }
    recordEntry(t) {
      if (t.interactionId <= 0 || t.interactionId < this.minInteractionId) return;
      if (t.startTime < this.windowStartedAt) {
        this.minInteractionId = t.interactionId + 1;
        return;
      }
      const e = Math.round(t.duration);
      t.interactionId > this.maxInteractionId ? (this.maxInteractionId = t.interactionId, this.interactionCount += 1, this.last = {
        id: t.interactionId,
        latencyMs: e,
        name: t.name
      }) : this.last?.id === t.interactionId && e > this.last.latencyMs && (this.last.latencyMs = e, this.last.name = t.name), this.summaryIsStale = !0;
      const n = this.longest.find(i => i.id === t.interactionId);
      if (n !== void 0) {
        if (e <= n.latencyMs) return;
        n.latencyMs = e, n.name = t.name;
      } else {
        const i = this.longest[this.longest.length - 1];
        if (this.longest.length >= Lqb && i !== void 0 && e <= i.latencyMs) return;
        this.longest.push({
          id: t.interactionId,
          latencyMs: e,
          name: t.name
        });
      }
      this.longest.sort((i, r) => r.latencyMs - i.latencyMs), this.longest.length = Math.min(this.longest.length, Lqb);
    }
  },
  Oqb = 50,
  Fqb = 500,
  ulx = 16,
  dlx = 2e3,
  hlx = 256,
  plx = {
    le33Count: 0,
    from33To100Count: 0,
    from100To250Count: 0,
    gt250Count: 0
  },
  Bqb = {
    appVersion: "",
    processRssBytes: 0,
    heapUsedBytes: 0,
    solidObserverCount: 0,
    fps: 0,
    jankPercent: 0,
    maxFrameDelayMs: 0,
    frameDelayHistogram: plx,
    interactionLatency: iou,
    sampleSequence: 0
  };
function Uqb() {
  return performance.memory?.usedJSHeapSize ?? 0;
}
function jqb() {
  return typeof b$e == "function" ? b$e() : 0;
}
function mlx(t) {
  const e = t.residentSet > 0 ? t.residentSet : t.private;
  return e > 0 ? e * 1024 : 0;
}
async function rou() {
  try {
    const t = await YF.getProcessMemoryInfo();
    return mlx(t);
  } catch {
    return 0;
  }
}
function flx(t) {
  const e = t.elapsedMs / 1e3;
  return {
    fps: t.frames > 0 ? Math.round(t.frames / e) : 0,
    jankPercent: t.frames > 0 ? Math.round(t.jankFrames / t.frames * 100) : 0,
    maxFrameDelayMs: t.maxFrameDelayMs > 0 ? Math.round(t.maxFrameDelayMs) : 0
  };
}
var glx = class {
    constructor(t) {
      this.capacity = t, this.count = 0, this.nextIndex = 0, this.times = new Float64Array(t);
    }
    record(t) {
      this.times[this.nextIndex] = t, this.nextIndex = (this.nextIndex + 1) % this.capacity, this.count = Math.min(this.count + 1, this.capacity);
    }
    clear() {
      this.count = 0;
    }
    recent(t) {
      const e = [];
      if (this.count === 0) return e;
      const n = this.at(1);
      for (let i = 1; i <= this.count; i++) {
        const r = this.at(i);
        if (e.push(r), n - r >= t) break;
      }
      return e.reverse();
    }
    at(t) {
      return this.times[(this.nextIndex - t + this.capacity) % this.capacity];
    }
  },
  vlx = class {
    constructor() {
      this.listeners = new Set(), this.snapshot = {
        ...Bqb
      }, this.refCount = 0, this.frameHandle = 0, this.frameLoopId = 0, this.memoryRequestId = 0, this.processMemoryRefCount = 0, this.processMemoryRequestedAt = null, this.frameTimes = new glx(hlx), this.interactionTracker = new clx(), this.interactionLatencyRefCount = 0, this.frames = 0, this.jankFrames = 0, this.maxFrameDelayMs = 0, this.frameDelayLe33 = 0, this.frameDelay33To100 = 0, this.frameDelay100To250 = 0, this.frameDelayGt250 = 0, this.previousFrameTime = null, this.sampleStartedAt = null, this.subscribe = t => (this.listeners.add(t), () => {
        this.listeners.delete(t);
      }), this.getSnapshot = () => this.snapshot, this.getRecentFrameTimes = t => this.frameTimes.recent(t), this.resetInteractionLatency = () => {
        this.interactionTracker.reset(performance.now()), this.snapshot = {
          ...this.snapshot,
          interactionLatency: this.interactionTracker.getSummary()
        }, this.emit();
      };
    }
    setAppVersion(t) {
      this.snapshot.appVersion !== t && (this.snapshot = {
        ...this.snapshot,
        appVersion: t
      }, this.emit());
    }
    acquire() {
      this.refCount += 1, this.refCount === 1 && this.start();
    }
    release() {
      this.refCount = Math.max(0, this.refCount - 1), this.refCount === 0 && this.stop();
    }
    acquireInteractionLatency() {
      this.interactionLatencyRefCount += 1, this.interactionLatencyRefCount === 1 && this.startEventObserver();
    }
    releaseInteractionLatency() {
      this.interactionLatencyRefCount = Math.max(0, this.interactionLatencyRefCount - 1), this.interactionLatencyRefCount === 0 && (this.eventObserver?.disconnect(), this.eventObserver = void 0);
    }
    acquireProcessMemory() {
      this.processMemoryRefCount += 1, this.processMemoryRefCount === 1 && this.refCount > 0 && this.pollMemory();
    }
    releaseProcessMemory() {
      this.processMemoryRefCount = Math.max(0, this.processMemoryRefCount - 1), this.processMemoryRefCount === 0 && (this.memoryRequestId += 1, this.processMemoryRequestedAt = null, this.snapshot.processRssBytes !== 0 && (this.snapshot = {
        ...this.snapshot,
        processRssBytes: 0
      }, this.emit()));
    }
    start() {
      const t = this.snapshot.appVersion;
      this.resetFrameWindow(), this.snapshot = {
        ...Bqb,
        appVersion: t,
        heapUsedBytes: Uqb(),
        solidObserverCount: jqb()
      }, this.frameLoopId += 1, this.emit(), this.processMemoryRefCount > 0 && this.pollMemory(), this.scheduleFrame(this.frameLoopId);
    }
    stop() {
      this.frameHandle !== 0 && (window.cancelAnimationFrame(this.frameHandle), this.frameHandle = 0), this.frameLoopId += 1, this.memoryRequestId += 1, this.processMemoryRequestedAt = null, this.resetFrameWindow();
    }
    startEventObserver() {
      if (this.resetInteractionLatency(), !PerformanceObserver.supportedEntryTypes.includes("event")) return;
      const t = new PerformanceObserver(n => {
          this.interactionTracker.record(n.getEntries().filter(i => i instanceof PerformanceEventTiming));
        }),
        e = {
          type: "event",
          durationThreshold: ulx
        };
      t.observe(e), this.eventObserver = t;
    }
    resetFrameWindow() {
      this.frames = 0, this.jankFrames = 0, this.maxFrameDelayMs = 0, this.frameDelayLe33 = 0, this.frameDelay33To100 = 0, this.frameDelay100To250 = 0, this.frameDelayGt250 = 0, this.previousFrameTime = null, this.sampleStartedAt = null, this.frameTimes.clear();
    }
    scheduleFrame(t) {
      this.frameHandle = window.requestAnimationFrame(e => this.onFrame(e, t));
    }
    onFrame(t, e) {
      if (e !== this.frameLoopId || this.refCount === 0) return;
      const n = this.sampleStartedAt ?? t;
      this.sampleStartedAt = n;
      const i = this.previousFrameTime;
      if (i != null) {
        const r = t - i;
        this.frames += 1, this.maxFrameDelayMs = Math.max(this.maxFrameDelayMs, r), r > Oqb && (this.jankFrames += 1), r <= 33 ? this.frameDelayLe33 += 1 : r <= 100 ? this.frameDelay33To100 += 1 : r <= 250 ? this.frameDelay100To250 += 1 : this.frameDelayGt250 += 1;
      }
      if (this.previousFrameTime = t, this.frameTimes.record(t), t - n >= Fqb) {
        const r = flx({
            frames: this.frames,
            jankFrames: this.jankFrames,
            maxFrameDelayMs: this.maxFrameDelayMs,
            elapsedMs: t - n
          }),
          s = {
            le33Count: this.frameDelayLe33,
            from33To100Count: this.frameDelay33To100,
            from100To250Count: this.frameDelay100To250,
            gt250Count: this.frameDelayGt250
          };
        this.frames = 0, this.jankFrames = 0, this.maxFrameDelayMs = 0, this.frameDelayLe33 = 0, this.frameDelay33To100 = 0, this.frameDelay100To250 = 0, this.frameDelayGt250 = 0, this.sampleStartedAt = t, this.snapshot = {
          ...this.snapshot,
          ...r,
          frameDelayHistogram: s,
          interactionLatency: this.interactionTracker.getSummary(),
          heapUsedBytes: Uqb(),
          solidObserverCount: jqb(),
          sampleSequence: this.snapshot.sampleSequence + 1
        }, this.emit(), this.processMemoryRefCount > 0 && (this.processMemoryRequestedAt === null || t - this.processMemoryRequestedAt >= dlx) && this.pollMemory();
      }
      e === this.frameLoopId && this.refCount > 0 ? this.scheduleFrame(e) : this.frameHandle = 0;
    }
    async pollMemory() {
      const t = ++this.memoryRequestId;
      this.processMemoryRequestedAt = performance.now();
      const e = await rou();
      t !== this.memoryRequestId || this.refCount === 0 || this.processMemoryRefCount === 0 || (this.snapshot = {
        ...this.snapshot,
        processRssBytes: e
      }, this.emit());
    }
    emit() {
      for (const t of this.listeners) t();
    }
  },
  yQ = new vlx();
import { jsx as sou, jsxs as _lx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var blx = Zax(function (e) {
  const n = Qax(8),
    {
      measuredFps: i
    } = e,
    r = Pqb(null),
    s = Pqb(null);
  let o, a;
  n[0] !== i ? (o = () => {
    const p = r.current;
    p != null && (p.textContent = zax(i, i > 0), p.dataset.color = elx(Jax(i)));
  }, a = [i], n[0] = i, n[1] = o, n[2] = a) : (o = n[1], a = n[2]), Rqb(o, a);
  let l, c;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
    const p = s.current;
    if (p == null) return;
    if (nlx()) {
      rlx(p);
      return;
    }
    const f = slx(p);
    let g = -1;
    const _ = () => {
      const {
        sampleSequence: y
      } = yQ.getSnapshot();
      y !== g && (g = y, f.paint(yQ.getRecentFrameTimes(tlx)));
    };
    _();
    const b = yQ.subscribe(_);
    return () => {
      b(), f.dispose();
    };
  }, c = [], n[3] = l, n[4] = c) : (l = n[3], c = n[4]), Rqb(l, c);
  let u, d;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (u = sou("canvas", {
    ref: s,
    "data-component": "glass-dev-performance-fps-wave",
    width: nan,
    height: FHn,
    "aria-hidden": !0,
    className: "glass-1lliihq"
  }), d = sou(Jt, {
    as: "span",
    size: "xs",
    color: "tertiary",
    weight: "medium",
    children: "FPS"
  }), n[5] = u, n[6] = d) : (u = n[5], d = n[6]);
  let h;
  return n[7] === Symbol.for("react.memo_cache_sentinel") ? (h = _lx("div", {
    "data-component": "glass-dev-performance-toolbar-metric-item",
    className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-uxw1ft",
    children: [u, d, sou("span", {
      ref: r,
      "data-component": "glass-dev-performance-fps-value",
      "data-color": "primary",
      style: {
        minWidth: "3ch"
      },
      className: "glass-1rg5ohu glass-dpxx8g glass-mpsg8l glass-fifm61 glass-1d3mw78 glass-ss6m8b glass-1wd3ewq glass-1vvre4o glass-v4guwj glass-1vqubvu",
      children: "---"
    })]
  }), n[7] = h) : h = n[7], h;
});
import { jsx as BHn, Fragment as ylx, jsxs as $qb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Slx = {
    metricValue: {
      k1xSpc: "glass-1rg5ohu",
      k9WMMc: "glass-dpxx8g",
      $$css: !0
    }
  },
  klx = xqb(function (e) {
    const n = Iqb(18),
      {
        metrics: i
      } = e,
      r = i.maxFrameDelayMs >= Oqb,
      s = i.jankPercent >= 10;
    let o;
    n[0] !== i.maxFrameDelayMs ? (o = tou(i.maxFrameDelayMs), n[0] = i.maxFrameDelayMs, n[1] = o) : o = n[1];
    const a = r ? "warning" : "default";
    let l;
    n[2] !== r || n[3] !== i.sampleSequence || n[4] !== o || n[5] !== a ? (l = BHn(Hqb, {
      label: "Delay",
      value: o,
      width: "5ch",
      tone: a,
      flash: r,
      flashKey: i.sampleSequence
    }), n[2] = r, n[3] = i.sampleSequence, n[4] = o, n[5] = a, n[6] = l) : l = n[6];
    let c;
    n[7] !== i.fps ? (c = BHn(blx, {
      measuredFps: i.fps
    }), n[7] = i.fps, n[8] = c) : c = n[8];
    let u;
    n[9] !== i.jankPercent ? (u = Vax(i.jankPercent), n[9] = i.jankPercent, n[10] = u) : u = n[10];
    const d = s ? "warning" : "default";
    let h;
    n[11] !== u || n[12] !== d ? (h = BHn(Hqb, {
      label: "Jank",
      value: u,
      width: "4ch",
      tone: d
    }), n[11] = u, n[12] = d, n[13] = h) : h = n[13];
    let p;
    return n[14] !== l || n[15] !== c || n[16] !== h ? (p = $qb(ylx, {
      children: [l, c, h]
    }), n[14] = l, n[15] = c, n[16] = h, n[17] = p) : p = n[17], p;
  }),
  Hqb = xqb(function (e) {
    const n = Iqb(21),
      {
        flash: i,
        flashKey: r,
        label: s,
        value: o,
        width: a,
        tone: l
      } = e,
      c = i === void 0 ? !1 : i,
      u = l === void 0 ? "default" : l,
      d = c ? `${s}-${r ?? "flash"}` : s,
      h = c ? "true" : "false";
    let p;
    n[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-uxw1ft"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-uxw1ft glass-j58e1g glass-1aquc0h glass-of6966 glass-1u6grsq glass-a3vuyk glass-1uea3p4 glass-1uzojwf glass-1v7wizp glass-1s0aqod glass-1ir97tl glass-oj058f"
      }
    }, n[0] = p) : p = n[0];
    const f = p[!!c << 0],
      g = u === "warning";
    let _;
    n[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
      0: {
        className: "glass-1c4vz4f glass-2lah0s glass-1tmtfzp glass-fo62xy glass-170jfvy glass-1szi7b0 glass-1w8hd2q glass-1jyzfkr glass-12z1xqx glass-16kho9k glass-lshs6z"
      },
      1: {
        className: "glass-1c4vz4f glass-2lah0s glass-1tmtfzp glass-fo62xy glass-170jfvy glass-1szi7b0 glass-1w8hd2q glass-1jyzfkr glass-12z1xqx glass-16kho9k glass-npuxes"
      }
    }, n[1] = _) : _ = n[1];
    const b = _[(u === "warning") << 0];
    let y;
    n[2] !== g || n[3] !== b ? (y = BHn("span", {
      "data-component": "glass-dev-performance-warning-tick",
      "data-visible": g,
      "aria-hidden": !0,
      ...b
    }), n[2] = g, n[3] = b, n[4] = y) : y = n[4];
    let S;
    n[5] !== s ? (S = BHn(Jt, {
      as: "span",
      size: "xs",
      color: "tertiary",
      weight: "medium",
      children: s
    }), n[5] = s, n[6] = S) : S = n[6];
    const k = u === "warning" ? "red" : "primary";
    let w;
    n[7] !== a ? (w = {
      width: a,
      minWidth: a
    }, n[7] = a, n[8] = w) : w = n[8];
    let T;
    n[9] !== k || n[10] !== w || n[11] !== o ? (T = BHn(Jt, {
      as: "span",
      rootStyle: Slx.metricValue,
      size: "sm",
      variant: "code",
      numeric: !0,
      color: k,
      style: w,
      children: o
    }), n[9] = k, n[10] = w, n[11] = o, n[12] = T) : T = n[12];
    let I;
    return n[13] !== d || n[14] !== S || n[15] !== T || n[16] !== h || n[17] !== f || n[18] !== y || n[19] !== u ? (I = $qb("div", {
      "data-component": "glass-dev-performance-toolbar-metric-item",
      "data-flash": h,
      "data-tone": u,
      ...f,
      children: [y, S, T]
    }, d), n[13] = d, n[14] = S, n[15] = T, n[16] = h, n[17] = f, n[18] = y, n[19] = u, n[20] = I) : I = n[20], I;
  });
E();
import { c as wlx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Clx, useEffect as Tlx } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Eof(), wu(), pu(), Yn(), fu(), FL_();
import { c as ian } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as iJi, useEffect as Elx } from "./react-runtime/react/esm-index-production.js";
import { jsx as pNe, jsxs as Wqb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ilx = {
    metricValue: {
      k1xSpc: "glass-1rg5ohu",
      k9WMMc: "glass-dpxx8g",
      $$css: !0
    }
  },
  xlx = iJi(function (e) {
    const n = ian(15),
      {
        appNameShort: i,
        appVersion: r,
        cdpPort: s,
        devLabel: o,
        releaseChannel: a,
        copyText: l
      } = e,
      c = `${i} ${r}${a ? ` (${a})` : ""}`;
    let u;
    n[0] !== c || n[1] !== s ? (u = s !== void 0 ? `${c} \xB7 ${Tof(s)}` : c, n[0] = c, n[1] = s, n[2] = u) : u = n[2];
    const d = u;
    let h;
    n[3] !== r || n[4] !== a ? (h = Xax(r, a), n[3] = r, n[4] = a, n[5] = h) : h = n[5];
    const p = h;
    let f;
    n[6] !== l || n[7] !== p || n[8] !== d ? (f = l ? pNe(yKr, {
      className: "glass-lvsv26",
      compact: !0,
      copyDescription: "version",
      copyText: l,
      copyValue: p,
      label: d,
      presentation: "pill",
      typography: "code-xs"
    }) : pNe(Jt, {
      as: "span",
      size: "xs",
      color: "tertiary",
      variant: "code",
      children: d
    }), n[6] = l, n[7] = p, n[8] = d, n[9] = f) : f = n[9];
    let g;
    n[10] !== o ? (g = o ? pNe("span", {
      "data-component": "glass-dev-label",
      title: o,
      className: "glass-1rg5ohu glass-1910umr glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
      children: pNe(Jt, {
        as: "span",
        color: "secondary",
        size: "xs",
        variant: "code",
        children: ` \xB7 ${o}`
      })
    }) : null, n[10] = o, n[11] = g) : g = n[11];
    let _;
    return n[12] !== f || n[13] !== g ? (_ = Wqb("div", {
      "data-component": "glass-dev-performance-toolbar-leading",
      className: "glass-78zum5 glass-1db6m0 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-6s0dn4 glass-euugli glass-uxw1ft",
      children: [f, g]
    }), n[12] = f, n[13] = g, n[14] = _) : _ = n[14], _;
  }),
  Alx = iJi(function (e) {
    const n = ian(5),
      {
        metrics: i
      } = e;
    let r;
    n[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [], n[0] = r) : r = n[0], Elx(Llx, r);
    let s;
    n[1] !== i.processRssBytes ? (s = Aqb(i.processRssBytes), n[1] = i.processRssBytes, n[2] = s) : s = n[2];
    let o;
    return n[3] !== s ? (o = pNe(UHn, {
      label: "Mem",
      value: s,
      width: "6ch"
    }), n[3] = s, n[4] = o) : o = n[4], o;
  }),
  Rlx = iJi(function (e) {
    const n = ian(4),
      {
        metrics: i
      } = e;
    let r;
    n[0] !== i.heapUsedBytes ? (r = Aqb(i.heapUsedBytes), n[0] = i.heapUsedBytes, n[1] = r) : r = n[1];
    let s;
    return n[2] !== r ? (s = pNe(UHn, {
      label: "Heap",
      value: r,
      width: "6ch"
    }), n[2] = r, n[3] = s) : s = n[3], s;
  }),
  Plx = iJi(function (e) {
    const n = ian(6),
      {
        metrics: i,
        onClick: r
      } = e;
    let s;
    n[0] !== i.solidObserverCount ? (s = Yax(i.solidObserverCount), n[0] = i.solidObserverCount, n[1] = s) : s = n[1];
    const o = r ? "Open Observatory" : void 0;
    let a;
    return n[2] !== r || n[3] !== s || n[4] !== o ? (a = pNe(UHn, {
      label: "Obs",
      value: s,
      width: "7ch",
      onClick: r,
      tooltip: o
    }), n[2] = r, n[3] = s, n[4] = o, n[5] = a) : a = n[5], a;
  });
function Mlx() {
  const t = ian(1);
  if (!_l("glass_git_diff_meter")) return null;
  let n;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = pNe(Dlx, {}), t[0] = n) : n = t[0], n;
}
function Dlx() {
  const t = ian(6),
    e = vxc(),
    n = Qe(Vu);
  let i;
  t[0] !== n ? (i = () => {
    gg(n, "diffMeterPanelOpen", !Lh(n, "diffMeterPanelOpen"));
  }, t[0] = n, t[1] = i) : i = t[1];
  const r = i,
    s = String(e.inFlightCount),
    o = e.inFlightCount > 0 ? "cyan" : "primary";
  let a;
  return t[2] !== r || t[3] !== s || t[4] !== o ? (a = pNe(UHn, {
    label: "Git",
    onClick: r,
    value: s,
    valueColor: o,
    width: "3ch"
  }), t[2] = r, t[3] = s, t[4] = o, t[5] = a) : a = t[5], a;
}
var UHn = iJi(function (e) {
  const n = ian(20),
    {
      label: i,
      value: r,
      width: s,
      valueColor: o,
      onClick: a,
      tooltip: l
    } = e,
    c = o === void 0 ? "primary" : o,
    u = a ? "button" : "div",
    d = a ? !0 : void 0,
    h = a ? "button" : void 0;
  let p;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-uxw1ft"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-uxw1ft glass-jbqb8w glass-18o3ruo glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-1xh6y1q glass-1aazh3f glass-15bjb6t glass-4gjf66 glass-1ypdohk"
    }
  }, n[0] = p) : p = n[0];
  const f = p[!!a << 0];
  let g;
  n[1] !== i ? (g = pNe(Jt, {
    as: "span",
    size: "xs",
    color: "tertiary",
    weight: "medium",
    children: i
  }), n[1] = i, n[2] = g) : g = n[2];
  let _;
  n[3] !== s ? (_ = {
    minWidth: s
  }, n[3] = s, n[4] = _) : _ = n[4];
  let b;
  n[5] !== _ || n[6] !== r || n[7] !== c ? (b = pNe(Jt, {
    as: "span",
    rootStyle: Ilx.metricValue,
    size: "sm",
    variant: "code",
    numeric: !0,
    color: c,
    style: _,
    children: r
  }), n[5] = _, n[6] = r, n[7] = c, n[8] = b) : b = n[8];
  let y;
  n[9] !== u || n[10] !== a || n[11] !== d || n[12] !== h || n[13] !== f || n[14] !== g || n[15] !== b ? (y = Wqb(u, {
    "data-component": "glass-dev-performance-toolbar-metric-item",
    "data-clickable": d,
    onClick: a,
    type: h,
    ...f,
    children: [g, b]
  }), n[9] = u, n[10] = a, n[11] = d, n[12] = h, n[13] = f, n[14] = g, n[15] = b, n[16] = y) : y = n[16];
  const S = y;
  let k;
  return n[17] !== S || n[18] !== l ? (k = l ? pNe(Cs, {
    content: l,
    children: S
  }) : S, n[17] = S, n[18] = l, n[19] = k) : k = n[19], k;
});
function Nlx() {
  return yQ.releaseProcessMemory();
}
function Llx() {
  return yQ.acquireProcessMemory(), Nlx;
}
import { jsx as Olx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Flx(t) {
  return t > alx ? "red" : t > olx ? "yellow" : "primary";
}
var Blx = Clx(function (e) {
  const n = wlx(11),
    {
      interactionLatency: i
    } = e;
  let r;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [], n[0] = r) : r = n[0], Tlx(jlx, r);
  let s;
  n[1] !== i.inpMs ? (s = tou(i.inpMs), n[1] = i.inpMs, n[2] = s) : s = n[2];
  let o;
  n[3] !== i.inpMs ? (o = Flx(i.inpMs), n[3] = i.inpMs, n[4] = o) : o = n[4];
  let a;
  n[5] !== i ? (a = Kax(i), n[5] = i, n[6] = a) : a = n[6];
  let l;
  return n[7] !== s || n[8] !== o || n[9] !== a ? (l = Olx(UHn, {
    label: "INP",
    value: s,
    valueColor: o,
    width: "5ch",
    onClick: yQ.resetInteractionLatency,
    tooltip: a
  }), n[7] = s, n[8] = o, n[9] = a, n[10] = l) : l = n[10], l;
});
function Ulx() {
  return yQ.releaseInteractionLatency();
}
function jlx() {
  return yQ.acquireInteractionLatency(), Ulx;
}
E(), Rt();
import { c as $lx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Hlx, useRef as Wlx } from "./react-runtime/react/esm-index-production.js";
E();
var Glx = [{
  label: "Mem",
  definition: "Renderer process RAM. Uses private bytes on macOS when Electron does not report RSS."
}, {
  label: "Delay",
  definition: "Longest gap between frames in the last 500 ms. Flashes red at 50 ms or higher."
}, {
  label: "FPS",
  definition: "Renderer frames per second over the last 500 ms. The wave stutters and flashes red when frames stall."
}, {
  label: "Jank",
  definition: "Share of frames slower than 50 ms. Turns red at 10% or higher."
}, {
  label: "INP",
  definition: "Interaction to Next Paint: time from a click, tap, or key press to the next frame, for the slowest interaction since the bar opened (one outlier skipped per 50). Yellow above 200 ms, red above 500 ms. Click to reset."
}, {
  label: "Heap",
  definition: "JavaScript heap used by this renderer."
}, {
  label: "Obs",
  definition: "Live SolidJS observer subscriptions (signal-to-computation edges). Sustained growth while idle usually means a subscription leak."
}, {
  label: "WB",
  definition: "Live workbenches / workbench containers still retained 45 s after close (memory-leak signal). Click to open Workspace Diagnostics with per-workbench detail. Off by default; enable with \u201CDeveloper: Toggle Workbench Lifecycle Metric\u201D."
}];
import { jsx as Gmt, jsxs as oou } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Gqb = {
  rowLabel: {
    kLKAdn: "glass-4p5aij",
    $$css: !0
  },
  rowDefinition: {
    kLWn49: "glass-37zpob",
    $$css: !0
  }
};
function qlx(t, e) {
  return t instanceof e;
}
function zlx(t) {
  const e = $lx(13),
    {
      onRequestClose: n,
      triggerRef: i
    } = t,
    r = Wlx(null);
  let s, o;
  e[0] !== n || e[1] !== i ? (s = () => {
    const f = r.current?.ownerDocument ?? i.current?.ownerDocument;
    if (f == null) return;
    const g = f.defaultView?.Node ?? Node,
      _ = b => {
        const y = b.target;
        qlx(y, g) && (r.current?.contains(y) || i.current?.contains(y) || n());
      };
    return f.addEventListener("pointerdown", _), () => f.removeEventListener("pointerdown", _);
  }, o = [n, i], e[0] = n, e[1] = i, e[2] = s, e[3] = o) : (s = e[2], o = e[3]), Hlx(s, o);
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = Gmt(Jt, {
    as: "span",
    size: "sm",
    weight: "medium",
    color: "primary",
    children: "Metrics"
  }), e[4] = a) : a = e[4];
  let l;
  e[5] !== n ? (l = oou("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-oyc9vk glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: [a, Gmt(co, {
      icon: "x",
      size: "sm",
      variant: "ghost",
      frame: "content",
      "aria-label": "Close metrics help",
      onClick: n
    })]
  }), e[5] = n, e[6] = l) : l = e[6];
  let c;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (c = Gmt(j5e, {
    spacing: "none"
  }), e[7] = c) : c = e[7];
  let u, d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = Gmt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1dbef6d glass-1ghz6dp glass-15wvsb0",
    role: "list",
    children: Glx.map(Vlx)
  }), d = Gmt(j5e, {
    spacing: "none"
  }), e[8] = u, e[9] = d) : (u = e[8], d = e[9]);
  let h;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (h = Gmt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-15wvsb0",
    children: Gmt(Jt, {
      as: "span",
      size: "xs",
      color: "tertiary",
      children: "--- means no sample yet."
    })
  }), e[10] = h) : h = e[10];
  let p;
  return e[11] !== l ? (p = oou("div", {
    className: "glass-10l6tqk glass-3m8u43 glass-197v2o8 glass-fa8aoj glass-78zum5 glass-dt5ytf glass-9f619 glass-dzyupr glass-b3r6kr glass-f1vpex glass-178xt8z glass-13fuv20 glass-2kampu glass-s1s249 glass-32b0ac glass-hnkhp4 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-e0pwq glass-19ypqd9 glass-1l09f48 glass-1m7fhj7 glass-14cu5b6 glass-1wd3ewq glass-1acoasx glass-11wthnw glass-1ja60sm glass-vu1jfw glass-vmahel glass-lh3980 glass-lvsv26",
    ref: r,
    "data-component": "glass-dev-performance-toolbar-metrics-popover",
    role: "dialog",
    "aria-label": "Performance metrics",
    children: [l, c, u, d, h]
  }), e[11] = l, e[12] = p) : p = e[12], p;
}
function Vlx(t) {
  return oou("div", {
    "data-component": "glass-dev-performance-toolbar-metrics-row",
    role: "listitem",
    className: "glass-rvj5dj glass-4q7lpv glass-4r3nzd glass-7a106z",
    children: [Gmt(Jt, {
      as: "span",
      size: "xs",
      weight: "medium",
      color: "primary",
      rootStyle: Gqb.rowLabel,
      children: t.label
    }), Gmt(Jt, {
      as: "span",
      size: "xs",
      color: "secondary",
      rootStyle: Gqb.rowDefinition,
      children: t.definition
    })]
  }, t.label);
}
E();
import { useSyncExternalStore as Klx } from "./react-runtime/react/esm-index-production.js";
var aou = !1,
  lou = new Set();
function Ylx(t) {
  return lou.add(t), () => {
    lou.delete(t);
  };
}
function qqb() {
  return aou;
}
function zqb(t) {
  if (aou !== t) {
    aou = t;
    for (const e of lou) e();
  }
}
function Xlx() {
  return Klx(Ylx, qqb, qqb);
}
E(), ux(), zd(), WA(), TJt(), uee(), Yn(), Vl_(), fK();
import { c as Vqb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Qlx } from "./react-runtime/react/esm-index-production.js";
import { jsx as Kqb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Zlx = 2e3;
function Yqb(t) {
  return {
    live: t.getDiagnostics().totalCount,
    retained: c_c(t)?.retainedAfterClose.length ?? 0
  };
}
function Jlx() {
  const t = Vqb(1);
  if (!(_7("showWorkbenchLifecycleMetric") ?? !1)) return null;
  let n;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = Kqb(ecx, {}), t[0] = n) : n = t[0], n;
}