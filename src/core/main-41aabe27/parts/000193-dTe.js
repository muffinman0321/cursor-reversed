function dTe(e, t) {
  const n = encodeURIComponent(t);
  return `${e}:${n}`;
}
function Vrt(e) {
  return e ? {
    timestampKey: dTe(Y2, e),
    versionKey: dTe(J2, e)
  } : {
    timestampKey: Y2,
    versionKey: J2
  };
}
function Q1(e) {
  if (e) try {
    const t = XF(e).sub;
    return typeof t == "string" && t.length > 0 ? t : void 0;
  } catch {
    return;
  }
}
function $rt(e, t) {
  const n = typeof e.lastActivityTimestampMs == "number" ? e.lastActivityTimestampMs : typeof e.lastActivityTimestampMs == "string" ? Number(e.lastActivityTimestampMs) : NaN,
    r = typeof e.lastActivityClientVersion == "string" ? e.lastActivityClientVersion.trim() : "";
  if (!(!Number.isFinite(n) || n <= 0) && !(n > t + _Te) && r.length !== 0) return {
    lastActivityTimestampMs: n,
    lastActivityClientVersion: r
  };
}
function jrt(e, t) {
  const {
      timestampKey: n,
      versionKey: r
    } = Vrt(t.authId),
    s = e.get(n, -1),
    i = e.get(r, -1);
  return s === void 0 && i === void 0 ? "absent" : s === void 0 || i === void 0 ? "invalid" : $rt({
    lastActivityTimestampMs: s,
    lastActivityClientVersion: i
  }, t.nowMs) ?? "invalid";
}
function Hrt() {
  const e = z2[hTe].fallbackValues;
  return {
    localRoutingEnabled: e.local_routing_enabled,
    userRoutingEnabled: e.user_routing_enabled,
    inactiveDays: e.inactive_days,
    minSupportedClientVersion: gTe
  };
}
function qrt(e) {
  if (e) try {
    const t = JSON.parse(e),
      n = typeof t.inactiveDays == "number" && Number.isFinite(t.inactiveDays) && t.inactiveDays > 0 ? t.inactiveDays : void 0,
      r = typeof t.minSupportedClientVersion == "string" && t.minSupportedClientVersion.trim().length > 0 ? t.minSupportedClientVersion.trim() : void 0;
    return n === void 0 || r === void 0 ? void 0 : {
      localRoutingEnabled: t.localRoutingEnabled !== !1,
      userRoutingEnabled: t.userRoutingEnabled === !0,
      inactiveDays: n,
      minSupportedClientVersion: r
    };
  } catch {
    return;
  }
}
function Krt(e) {
  const t = qrt(e.get(pTe, -1));
  if (t) return t;
  const n = Hrt(),
    r = zrt(e);
  return {
    ...n,
    minSupportedClientVersion: r ?? n.minSupportedClientVersion
  };
}
function zrt(e) {
  const t = e.get(mTe, -1);
  if (t) return X2?.raw !== t && (X2 = {
    raw: t,
    value: Yrt(t)
  }), X2.value;
}
function Yrt(e) {
  try {
    const t = JSON.parse(e),
      n = t.clientVersionStatus?.minSupportedClientVersion?.trim();
    return n || t.client_version_status?.min_supported_client_version?.trim() || void 0;
  } catch {
    return;
  }
}
function uTe(e, t) {
  try {
    return Qve(e || "0.0.0", t);
  } catch {
    return !1;
  }
}
function Jrt(e) {
  if (!e.localRoutingEnabled || e.activity === "invalid" || e.activity === "absent") return;
  const {
      lastActivityTimestampMs: t,
      lastActivityClientVersion: n
    } = e.activity,
    r = e.minSupportedClientVersion,
    s = e.currentClientVersion;
  if (n.length > 0 && s.length > 0 && uTe(s, r) && !uTe(n, r)) return "reactivated_stale_upgrade";
  if (e.nowMs - t > e.inactiveDays * fTe) return "reactivated_inactive";
}
var mTe,
  Y2,
  J2,
  pTe,
  hTe,
  gTe,
  Xrt,
  fTe,
  _Te,
  X2,
  vTe = g({
    "firstWindowLocalReactivation.js"() {
      "use strict";

      p(), at(), H2(), Grt(), mTe = "cursorai/serverConfig", Y2 = "cursor/localLastActivityTimestampMs", J2 = "cursor/localLastActivityClientVersion", pTe = "cursor/localFirstWindowReactivationConfig", hTe = "glass_reactivated_user_routing_config", gTe = "1.5.0", Xrt = 1800 * 1e3, fTe = 1440 * 60 * 1e3, _Te = 300 * 1e3;
    }
  });
function Qrt(e) {
  return e.lastNormalWindowWasOpenOnShutdown !== void 0 ? !e.lastNormalWindowWasOpenOnShutdown : !e.hasStoredNormalWindowState;
}
function Zrt(e) {
  const {
    currentGlass: t,
    decision: n,
    state: r
  } = e;
  return n ? Jw(n) ? e.hasExplicitFirstWindowIntent ? t : !0 : Qrt(r) ? !0 : t : t;
}
function est(e) {
  return async t => {
    const n = await e(t.url, {
      method: t.method,
      headers: t.header,
      signal: t.signal,
      body: t.body ? await tst(t.body) : void 0
    });
    return {
      status: n.status,
      header: n.headers,
      body: nst(n),
      trailer: new Headers()
    };
  };
}
async function tst(e) {
  const t = [];
  let n = 0;
  for await (const i of e) t.push(i), n += i.byteLength;
  if (n === 0) return;
  const r = new Uint8Array(n);
  let s = 0;
  for (const i of t) r.set(i, s), s += i.byteLength;
  return r.buffer;
}
async function* nst(e) {
  const t = new Uint8Array(await e.arrayBuffer());
  t.byteLength > 0 && (yield t);
}
var Q2,
  TTe,
  Z2,
  Z1,
  kTe = g({
    "firstWindowStartupMainService.js"() {
      "use strict";

      p(), ne(), te(), ht(), _w(), Znt(), zve(), Ou(), vTe(), Q2 = Q("firstWindowStartupMainService"), TTe = "https://api2.cursor.sh", Z2 = "00000000", Z1 = class {
        constructor(e, t, n) {
          this.options = e, this.productService = t, this.logService = n, this.initialWindowWasConsidered = !1;
        }
        start(e) {
          return this.startPromise || (this.startPromise = this.doStart(e)), this.startPromise;
        }
        getInitialStartupDecision() {
          return this.initialStartupDecision;
        }
        async resolveInitialWindowDecision(e) {
          if (!this.shouldConsiderInitialWindow(e)) return;
          this.initialWindowWasConsidered = !0;
          const t = (await e.readOpenAgentsWindowOnStartupPreference?.()) ?? "default";
          if (t === "lastUsedWindows") return;
          let n;
          if (t === "agentWindow") n = {
            reason: "open_agents_window_on_startup_enabled"
          };else if (!e.state.hasStoredNormalWindowState) n = {
            reason: "fresh_startup"
          };else {
            const r = Date.now();
            let s;
            try {
              s = Yw(await e.readStoredAccessToken?.(), r);
            } catch (a) {
              this.logService.warn("[FirstWindowStartupMainService] Failed to read stored access token", a);
            }
            let i;
            try {
              const a = await e.readApplicationStorage?.();
              if (a) {
                const o = Krt(a);
                if (o.localRoutingEnabled) {
                  const l = o.userRoutingEnabled ? Q1(s) : void 0,
                    d = jrt(a, {
                      authId: l,
                      nowMs: r
                    });
                  typeof d != "string" && (i = {
                    reason: Jrt({
                      activity: d,
                      nowMs: r,
                      inactiveDays: o.inactiveDays,
                      currentClientVersion: this.productService.version,
                      minSupportedClientVersion: o.minSupportedClientVersion,
                      localRoutingEnabled: o.localRoutingEnabled
                    }) ?? "default"
                  });
                }
              }
            } catch (a) {
              this.logService.warn("[FirstWindowStartupMainService] Local reactivation decision failed", a);
            }
            n = i ?? (await this.start(s));
          }
          return this.initialStartupDecision = n, n;
        }
        async doStart(e) {
          try {
            return (await this.fetchBackendDecision(e)) ?? {
              reason: "decision_unavailable"
            };
          } catch (t) {
            return this.logService.warn("[FirstWindowStartupMainService] Backend first-window decision failed", t), {
              reason: "decision_error"
            };
          }
        }
        shouldConsiderInitialWindow(e) {
          return e.initialStartup && !this.initialWindowWasConsidered && e.openWindowCount === 0 && !e.hasExplicitFirstWindowIntent;
        }
        async fetchBackendDecision(e) {
          try {
            const t = this.options.fetchFn ?? globalThis.fetch.bind(globalThis),
              n = DP(Yve, qP({
                httpClient: est(t),
                baseUrl: this.getBackendEndpoint(),
                useBinaryFormat: !1,
                interceptors: [],
                acceptCompression: [],
                sendCompression: null,
                compressMinBytes: Number.MAX_SAFE_INTEGER,
                readMaxBytes: Number.MAX_SAFE_INTEGER,
                writeMaxBytes: Number.MAX_SAFE_INTEGER
              })),
              r = Date.now() + sge,
              s = async a => {
                const o = r - Date.now();
                if (!(o <= 0)) return n.getFirstWindowStatsigDecision(new j2({
                  operatingSystem: this.getClientOS()
                }), {
                  headers: this.createDecisionHeaders(a),
                  timeoutMs: o
                });
              };
            let i;
            try {
              i = await s(e);
            } catch (a) {
              if (e && a instanceof Et && a.code === Ve.Unauthenticated) i = await s(void 0);else throw a;
            }
            return i ? {
              reason: i.reason || "backend_decision"
            } : void 0;
          } catch (t) {
            if (t instanceof Et && t.code === Ve.DeadlineExceeded) {
              this.logService.warn("[FirstWindowStartupMainService] GetFirstWindowStatsigDecision timed out");
              return;
            }
            if (t instanceof Et) {
              this.logService.warn(`[FirstWindowStartupMainService] GetFirstWindowStatsigDecision failed with ${t.code}`);
              return;
            }
            throw t;
          }
        }
        getBackendEndpoint() {
          const e = this.options.args["test-backend-url"];
          return typeof e == "string" && e.length > 0 ? e : TTe;
        }
        createDecisionHeaders(e) {
          const t = {
            "Content-Type": "application/json",
            "x-cursor-client-type": "ide",
            "x-cursor-client-version": this.productService.version
          };
          return t["x-cursor-checksum"] = this.createMachineIdChecksumHeader(), e && (t.Authorization = `Bearer ${e}`), t;
        }
        createMachineIdChecksumHeader() {
          return this.options.macMachineId === void 0 ? `${Z2}${this.options.machineId}` : `${Z2}${this.options.machineId}/${this.options.macMachineId}`;
        }
        getClientOS() {
          switch (process.platform) {
            case "win32":
              return fl.CLIENT_OS_WINDOWS;
            case "darwin":
              return fl.CLIENT_OS_MACOS;
            case "linux":
              return fl.CLIENT_OS_LINUX;
            default:
              return fl.CLIENT_OS_UNSPECIFIED;
          }
        }
      }, Z1 = W([w(1, Qe), w(2, Z)], Z1);
    }
  });
function _(e, t) {
  if (Ln(t)) {
    const n = e9[t];
    if (n === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
    t = n;
  }
  return e9[e] = t, {
    id: e
  };
}