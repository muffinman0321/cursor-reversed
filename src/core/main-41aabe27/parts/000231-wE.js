function wE(e, t, n) {
  try {
    const r = new URL(e),
      s = r.hostname.toLowerCase(),
      i = $ke,
      a = new RegExp(`^${i}\\.s3([.-][a-z0-9-]+)?\\.amazonaws\\.com$`).test(s),
      o = /^s3([.-][a-z0-9-]+)?\.amazonaws\.com$/.test(s) && (r.pathname === `/${i}` || r.pathname.startsWith(`/${i}/`));
    if (r.protocol !== "https:" || r.username !== "" || r.password !== "") {
      n.warn(`TracingService: rejected debugging data upload URL from ${t} because it is not a plain HTTPS URL`);
      return;
    }
    if (!a && !o) {
      n.warn(`TracingService: rejected debugging data upload URL from ${t} because it is not for the trusted S3 bucket`);
      return;
    }
    return r;
  } catch (r) {
    n.warn(`TracingService: failed to parse debugging data upload URL from ${t}`, r);
    return;
  }
}
function Aat(e, t, n) {
  try {
    const r = b9.realpathSync(t),
      s = b9.realpathSync(e),
      i = Vke.relative(r, s);
    if (!(i !== "" && !i.startsWith("..") && !Vke.isAbsolute(i))) {
      n.warn("TracingService: rejected debugging data upload outside the trusted debugging-data directory");
      return;
    }
    if (!b9.statSync(s).isFile()) {
      n.warn("TracingService: rejected debugging data upload because the resolved path is not a file");
      return;
    }
    return s;
  } catch (r) {
    n.warn("TracingService: failed to validate debugging data upload path", r);
    return;
  }
}
var $ke,
  Mat = g({
    "debuggingDataUploadValidation.js"() {
      "use strict";

      p(), $ke = "cursor-user-debugging-data";
    }
  });
function jke(e) {
  return e.length <= I9 ? e : `${e.slice(0, I9)}\u2026`;
}
function R9(e, t, n) {
  if (e == null) return e;
  if (typeof e == "string") return jke(e);
  if (typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return `[BigInt ${e.toString()}]`;
  if (typeof e == "symbol") return `[Symbol ${String(e.description ?? "")}]`;
  if (typeof e == "function") return `[Function ${e.name || "anonymous"}]`;
  if (typeof e != "object") return String(e);
  if (e instanceof Date) return e.toISOString();
  if (e instanceof Error) return {
    name: e.name,
    message: jke(e.message)
  };
  if (n >= Kke) return "[Truncated]";
  if (t.has(e)) return "[Circular]";
  if (t.add(e), Array.isArray(e)) {
    const i = [];
    for (const a of e.slice(0, EE)) i.push(R9(a, t, n + 1));
    return e.length > EE && i.push(`[... ${e.length - EE} more items]`), i;
  }
  const r = {},
    s = Object.entries(e);
  for (const [i, a] of s.slice(0, bE)) r[i] = R9(a, t, n + 1);
  return s.length > bE && (r.__truncatedKeys = s.length - bE), r;
}
function Hke(e, t) {
  return C9(e, t, 0);
}
function C9(e, t, n) {
  if (n > t) return n;
  if (e === null) return n + 4;
  const r = typeof e;
  if (r === "string" || r === "number" || r === "boolean") return n + JSON.stringify(e).length;
  if (r !== "object") return n + 4;
  if (Array.isArray(e)) {
    n += 2;
    for (let i = 0; i < e.length; i++) if (i > 0 && (n += 1), n = C9(e[i], t, n), n > t) return n;
    return n;
  }
  n += 2;
  let s = !0;
  for (const [i, a] of Object.entries(e)) if (!(a === void 0 || typeof a == "function" || typeof a == "symbol") && (s || (n += 1), s = !1, n += JSON.stringify(i).length + 1, n = C9(a, t, n), n > t)) return n;
  return n;
}
function Pat(e) {
  let t = qke;
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    let s = e[r],
      i = Hke(s, t);
    if (i > t) {
      if (n.length > 0) break;
      if (s = {
        ...s,
        data: {
          __truncatedBytes: i
        }
      }, i = Hke(s, t), i > t) continue;
    }
    t -= i, n.push(s);
  }
  return n.reverse();
}
function Nat(e) {
  return e.slice(-Xu).map(n => {
    const r = {};
    for (const [s, i] of Object.entries(n)) r[s] = R9(i, new WeakSet(), 0);
    return r;
  });
}
function Dat(e, t) {
  const n = t?.coalesceMs ?? zke,
    r = t?.scheduler ?? Yke;
  let s = [],
    i,
    a = !1;
  const o = () => {
    if (i !== void 0 && (r.cancel(i), i = void 0), s.length === 0) return;
    const l = Pat(s.slice(-Xu));
    s = [], l.length !== 0 && e({
      breadcrumbs: l
    });
  };
  return {
    enqueueBreadcrumbs: l => {
      if (a || l.length === 0) return !1;
      const d = Nat(l);
      return d.length === 0 ? !1 : (s.length + d.length > Xu && o(), s = s.concat(d), s.length > Xu && (s = s.slice(-Xu)), i === void 0 && (i = r.schedule(o, n)), !0);
    },
    flush: o,
    dispose: () => {
      a || (a = !0, o());
    }
  };
}
var Xu,
  qke,
  Kke,
  EE,
  bE,
  I9,
  zke,
  Yke,
  Oat = g({
    "coalescedScopeUpdate.js"() {
      "use strict";

      p(), Xu = 50, qke = 256 * 1024, Kke = 4, EE = 20, bE = 20, I9 = 2e3, zke = 50, Yke = {
        schedule: (e, t) => setTimeout(e, t),
        cancel: e => clearTimeout(e)
      };
    }
  });
function Lat() {
  if (!M9) {
    M9 = !0;
    try {
      const e = Yt.asBrowserUri("vs/platform/tracing/browser/media/sentryReplayCompressionWorker.js").toString(!0),
        t = globalThis.trustedTypes?.createPolicy("sentryReplayWorker", {
          createScriptURL: n => n
        });
      A9 = t ? t.createScriptURL(e) : e;
    } catch {
      A9 = void 0;
    }
  }
  return A9;
}
async function Uat(e) {
  const t = e.getIntegrationByName("Replay");
  if (t) return t;
  try {
    const {
      replayIntegration: n,
      breadcrumbsIntegration: r
    } = await import("@sentry/browser");
    e.getIntegrationByName("Breadcrumbs") || OB(r({
      console: !0,
      dom: !1,
      fetch: !1,
      history: !1,
      xhr: !1
    }));
    const s = Lat();
    return OB(n({
      ...Jke,
      ...(s !== void 0 ? {
        workerUrl: s
      } : {})
    })), e.getIntegrationByName("Replay");
  } catch {
    return;
  }
}
function xat(e) {
  const {
    fromProcess: t,
    enabled: n,
    isInternalUser: r,
    replaysSessionSampleRate: s,
    previousReplaysSessionSampleRate: i
  } = e;
  if (t !== "renderer") return;
  const a = Kn();
  if (!a) return;
  const o = a.getOptions();
  o.replaysSessionSampleRate = s;
  const l = n && r;
  P9 = P9.then(() => Wat({
    client: a,
    previousSampleRate: i,
    newSampleRate: s,
    replayAllowed: l
  })).catch(() => {});
}
function Fat(e) {
  const {
    previousSampleRate: t,
    newSampleRate: n,
    isRecording: r,
    roll: s
  } = e;
  if (r) {
    const a = t <= 0 || n >= t ? 1 : n / t;
    return s < a ? "none" : "stop";
  }
  const i = t <= 0 ? n : t >= 1 ? 0 : Math.max(0, n - t) / (1 - t);
  return s < i ? "start" : "none";
}
async function Wat(e) {
  const {
    client: t,
    previousSampleRate: n,
    newSampleRate: r,
    replayAllowed: s
  } = e;
  if (!(s && r > 0)) {
    await t.getIntegrationByName("Replay")?.stop?.();
    return;
  }
  const a = await Uat(t);
  if (!a || n === r) return;
  const o = a.getReplayId?.() !== void 0,
    l = Fat({
      previousSampleRate: n,
      newSampleRate: r,
      isRecording: o,
      roll: Math.random()
    });
  l === "stop" ? await a.stop?.() : l === "start" && a.start?.();
}
var Jke,
  A9,
  M9,
  P9,
  Bat = g({
    "sessionReplay.js"() {
      "use strict";

      p(), $e(), ya(), Jke = {
        maskAllText: !1,
        maskAllInputs: !1,
        blockAllMedia: !1,
        useCompression: !0
      }, M9 = !1, P9 = Promise.resolve();
    }
  });
function Gat(e, t) {
  return t.onProcessConfigUpdate(n => {
    const r = On().replaysSessionSampleRate,
      s = n.isInternalUser === !0,
      a = n.enabled && s ? n.replaysSessionSampleRate : 0;
    On().enabled = n.enabled, On().allowCrashReportsWhenDisabled = n.allowCrashReportsWhenDisabled, On().loggerSampleRate = n.loggerSampleRate, On().profilesSampleRate = n.profilesSampleRate, On().jsonStringifySampleRate = n.jsonStringifySampleRate, On().replaysSessionSampleRate = a, On().isInternalUser = s, xat({
      fromProcess: e,
      enabled: n.enabled,
      isInternalUser: s,
      replaysSessionSampleRate: a,
      previousReplaysSessionSampleRate: r
    });
  });
}
function Vat(e, t, n, r = b7e(64)) {
  const s = {
      flush: a => (n?.flush(), r.drain(a)),
      send: a => (n?.flush(), r.add(() => t.sendEnvelope(e, a)).then(() => ({
        statusCode: 200
      }), o => {
        if (o instanceof dG) return {};
        throw o;
      }))
    },
    i = On().buffer;
  for (const a of i) s.send(a);
  return On().buffer = [], On().transport = s, Y.None;
}
function $at(e, t, n) {
  return e === "main" || n === void 0 || (fs().addScopeListener(r => {
    n.enqueueBreadcrumbs(r.getScopeData().breadcrumbs) && fs().clearBreadcrumbs();
  }), n.enqueueBreadcrumbs(fs().getScopeData().breadcrumbs) && (n.flush(), fs().clearBreadcrumbs())), Y.None;
}
function jat(e, t) {
  const n = new Te();
  n.add(Gat(e, t));
  const r = e === "main" ? void 0 : Dat(s => {
    t.sendScopeUpdate(e, s);
  });
  return r !== void 0 && n.add({
    dispose: () => r.dispose()
  }), n.add(Vat(e, t, r)), n.add($at(e, t, r)), n;
}
var Hat = g({
  "register.js"() {
    "use strict";

    p(), j(), Oat(), Xo(), ya(), Bat();
  }
});
function qat(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0 && e < Xke;
}
function Kat({
  exitReason: e,
  v8OomLocation: t,
  windowsSystemCommitRemainingBytes: n,
  platformIsWindows: r = ee
}) {
  if (e === "oom") return {
    crashType: "os",
    source: "exit_reason"
  };
  if (r && qat(n)) return {
    crashType: "os",
    source: "windows_commit_exhaustion"
  };
  if (typeof t == "string" && t.length > 0) return {
    crashType: "v8",
    source: "v8_oom_location"
  };
}
var Xke,
  zat = g({
    "fatalOomClassification.js"() {
      "use strict";

      p(), oe(), Xke = 1024 * 1024;
    }
  });
function Yat(e) {
  const t = Xat(e, Qke);
  if (t === void 0) return;
  const n = Qat(t, [7, 1, 2]);
  if (n !== void 0) return n * eSe;
}
function Jat(e) {
  for (const t of e) {
    if (t.attachmentType !== "event.minidump" || t.data === void 0) continue;
    const n = typeof t.data == "string" ? void 0 : t.data;
    if (n === void 0 || n.byteLength === 0) continue;
    const r = Yat(n);
    if (r !== void 0) return r;
  }
}
function Xat(e, t) {
  if (e.byteLength < tSe) return;
  const n = new DataView(e.buffer, e.byteOffset, e.byteLength);
  if (n.getUint32(0, !0) !== Zke) return;
  const r = n.getUint32(8, !0),
    s = n.getUint32(12, !0);
  if (!(r === 0 || s === 0)) for (let i = 0; i < r; i++) {
    const a = s + i * 12;
    if (a + 12 > e.byteLength) return;
    const o = n.getUint32(a, !0),
      l = n.getUint32(a + 4, !0),
      d = n.getUint32(a + 8, !0);
    if (o === t) return d + l > e.byteLength ? void 0 : e.subarray(d, d + l);
  }
}
function Qat(e, t) {
  let n = e;
  for (let r = 0; r < t.length; r++) {
    if (n === void 0) return;
    const s = t[r],
      i = r === t.length - 1,
      a = Zat(n, s);
    if (a === void 0) return;
    if (i) return a.wireType !== 0 ? void 0 : a.varint;
    if (a.wireType !== 2 || a.bytes === void 0) return;
    n = a.bytes;
  }
}
function Zat(e, t) {
  let n = 0;
  for (; n < e.byteLength;) {
    const r = N9(e, n);
    if (r === void 0) return;
    n = r.nextOffset;
    const s = r.value & 7,
      i = r.value >>> 3;
    if (s === 0) {
      const a = N9(e, n);
      if (a === void 0) return;
      if (n = a.nextOffset, i === t) return {
        wireType: s,
        varint: a.value
      };
      continue;
    }
    if (s === 2) {
      const a = N9(e, n);
      if (a === void 0) return;
      n = a.nextOffset;
      const o = n + a.value;
      if (o > e.byteLength) return;
      const l = e.subarray(n, o);
      if (n = o, i === t) return {
        wireType: s,
        bytes: l
      };
      continue;
    }
    if (s === 1) {
      n += 8;
      continue;
    }
    if (s === 5) {
      n += 4;
      continue;
    }
    return;
  }
}
function N9(e, t) {
  let n = 0,
    r = 0,
    s = t;
  for (; s < e.byteLength && r <= 28;) {
    const i = e[s++];
    if (n |= (i & 127) << r, (i & 128) === 0) return {
      value: n >>> 0,
      nextOffset: s
    };
    r += 7;
  }
}
var Qke,
  Zke,
  eSe,
  tSe,
  eot = g({
    "windowsCommitFromMinidump.js"() {
      "use strict";

      p(), Qke = 1265303554, Zke = 1347241037, eSe = 4096, tSe = 32;
    }
  });
function tot(e) {
  return e == null ? !1 : nSe.test(e);
}
var nSe,
  not = g({
    "syntheticSession.js"() {
      "use strict";

      p(), nSe = /^synthetic\+/i;
    }
  });
import { promises as D9 } from "fs";
import * as rot from "path";
async function sot(e, {
  nowMs: t,
  sessionStartMs: n,
  limits: r = rSe
}) {
  let s;
  try {
    s = await D9.readdir(e);
  } catch {
    return [];
  }
  const i = [];
  let a = 0;
  for (const d of s) {
    const u = rot.join(e, d);
    try {
      const m = await D9.lstat(u);
      m.isFile() && (a += m.size, i.push({
        filePath: u,
        size: m.size,
        mtimeMs: m.mtimeMs
      }));
    } catch {}
  }
  i.sort((d, u) => d.mtimeMs - u.mtimeMs);
  const o = Math.max(n, t - r.inUseWindowMs),
    l = [];
  for (const d of i) {
    const u = t - d.mtimeMs > r.maxAgeMs,
      m = a > r.maxTotalBytes && d.mtimeMs < o;
    if (!u && !m) break;
    try {
      await D9.unlink(d.filePath), l.push(d.filePath), a -= d.size;
    } catch (f) {
      f.code === "ENOENT" && (a -= d.size);
    }
  }
  return l;
}
var rSe,
  iot = g({
    "debuggingDataRetention.js"() {
      "use strict";

      p(), rSe = {
        maxAgeMs: 10080 * 60 * 1e3,
        maxTotalBytes: 5 * 1024 * 1024 * 1024,
        inUseWindowMs: 3600 * 1e3
      };
    }
  }),
  sSe,
  aot = g({
    "rateLimiter.js"() {
      "use strict";

      p(), sSe = class {
        constructor(e) {
          this.granularity = e, this.amounts = new Map(), this.lastBucketTimestamp = this.getCurrentBucket();
        }
        increment(e, t = 1) {
          const n = this.getCurrentBucket();
          n !== this.lastBucketTimestamp && (this.amounts.clear(), this.lastBucketTimestamp = n);
          const s = (this.amounts.get(e) ?? 0) + t;
          return this.amounts.set(e, s), s;
        }
        getCurrentBucket() {
          return Math.floor(Date.now() / this.granularity);
        }
      };
    }
  });
function oot(e) {
  if (e === !0) return "true";
  if (e === !1) return "false";
  if (e === void 0) return "implicit-false";
  {
    let t = e;
    return t = t, "true";
  }
}
var cot,
  iSe,
  O9,
  lot,
  aSe,
  dot,
  uot = g({
    "reactiveStorageTypes.js"() {
      "use strict";

      p(), cot = {
        symbol: Symbol.for("cursor.agentStreamMetadata"),
        defaultValue: void 0
      }, iSe = "x-ghost-mode", O9 = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(O9 || {}), lot = new Set(Object.values(O9)), aSe = ".cursor/worktrees", dot = `${aSe}/**`;
    }
  });
function mot(e) {
  return e.urlProtocol === "cursor-dev" ? "debug" : e.version.includes("nightly") || e.version.includes("-pre") ? "nightly" : "stable";
}
var pot = g({
  "clientTraceCommonAttributes.js"() {
    "use strict";

    p();
  }
});
function oSe(e, t, n, r) {
  const s = mot(t),
    i = yT(n),
    a = {
      ...e,
      channel: s,
      release_track: i,
      connection_type: "local",
      is_background_composer: "false",
      layout: e.layout ?? "unknown",
      "user.is_dev": e["user.is_dev"] ?? "false"
    };
  return Bm && (a.platform = Bm), tT && (a.arch = tT), r !== void 0 && (a[A$] = r), a;
}
var cSe = g({
  "mainCrashMetricTags.js"() {
    "use strict";

    p(), oe(), iM(), pp(), pot();
  }
});
import { randomUUID as hot } from "crypto";
import got from "fs";
var lSe,
  dSe,
  uSe,
  mSe,
  pSe,
  fot = g({
    "mainCrashMetricsUploader.js"() {
      "use strict";

      p(), uot(), cSe(), cSe(), lSe = "https://api3.cursor.sh", dSe = "/aiserver.v1.MetricsService/ReportIncrement", uSe = "/aiserver.v1.MetricsService/ReportDistribution", mSe = ["g", "g", "H", "r"].slice().reverse().join("") + "iuZiWjUfGNs8z4HHTLHuMD8CccAumgjzjpLmDsDX6c3Eaj7nvzCJMNoVAv3P", pSe = class {
        constructor(e, t, n, r, s, i, a = () => {}, o) {
          this.logService = e, this.productService = t, this.configurationService = n, this.getPrivacyMode = r, this.isEgressLocked = s, this.fetchImpl = i, this.getUserIsDev = a, this.telemetrySource = o;
        }
        uploadIncrement(e, t, n = 1) {
          const r = e === "application.crash" || e === "application.oom",
            s = oSe(r ? t : this._withUserIsDev(t), this.productService, this.configurationService, this.telemetrySource);
          r && this._writeSentinel(e, s), !this.isEgressLocked() && this._post(dSe, "reportIncrement", {
            metricsList: [{
              name: e,
              value: n,
              tags: s
            }]
          });
        }
        uploadDistribution(e, t, n) {
          if (this.isEgressLocked()) return;
          const r = oSe(this._withUserIsDev(t), this.productService, this.configurationService, this.telemetrySource);
          this._post(uSe, "reportDistribution", {
            metricsList: [{
              name: e,
              value: n,
              tags: r
            }]
          });
        }
        _withUserIsDev(e) {
          const t = this.getUserIsDev();
          return t === void 0 || e["user.is_dev"] !== void 0 ? e : {
            ...e,
            "user.is_dev": t
          };
        }
        _post(e, t, n) {
          const r = this.getPrivacyMode(),
            s = JSON.stringify(n);
          this.fetchImpl(`${lSe}${e}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${mSe}`,
              "Connect-Protocol-Version": "1",
              "x-request-id": hot(),
              "x-cursor-client-version": this.productService.version,
              "x-cursor-client-type": "ide",
              [iSe]: oot(r ?? void 0)
            },
            body: s
          }).then(async i => {
            if (i.ok) return;
            let a;
            try {
              a = await i.text();
            } catch {
              a = void 0;
            }
            this.logService.warn(`MainMetricsUploader: ${t} failed with status ${i.status}`, a?.slice(0, 500));
          }).catch(i => {
            this.logService.warn(`MainMetricsUploader: ${t} failed`, i);
          });
        }
        _writeSentinel(e, t) {
          const n = process.env.CURSOR_CRASH_METRICS_SENTINEL;
          if (n) try {
            got.appendFileSync(n, JSON.stringify({
              stat: e,
              tags: t,
              ts: Date.now()
            }) + `
`);
          } catch {}
        }
      };
    }
  });
import { app as Ff, webContents as L9, crashReporter as _ot } from "electron";
import Ee from "fs";
import Wf from "node-fetch";
import { tmpdir as vot } from "os";
import rn from "path";