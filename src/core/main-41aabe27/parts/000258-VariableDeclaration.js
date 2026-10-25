var Xwe,
  Qwe,
  Zwe,
  e1e,
  GL,
  t1e,
  n1e,
  r1e,
  s1e,
  i1e,
  a1e,
  o1e,
  c1e,
  l1e,
  amt = g({
    "cursorStartupHttp.js"() {
      "use strict";

      p(), le(), at(), re(), j(), Xwe = "cursorStartupHttp", Qwe = "fetch", Zwe = "open", e1e = "close", GL = ["https://api2.cursor.sh", "https://api.origin.cursor.com"], t1e = ["https://staging.cursor.sh", "https://dev-staging.cursor.sh", "https://api.origin-staging.cursor.com"], n1e = new Set(["localhost", "127.0.0.1", "lclhst.build"]), r1e = new Set(["authorization", "content-type", "connect-protocol-version", "connect-timeout-ms", "connect-accept-encoding", "connect-content-encoding", "user-agent", "traceparent", "x-request-id", "x-amzn-trace-id", "x-ghost-mode", "x-new-onboarding-completed", "x-session-id", "x-client-key", "x-dev-experiment-overrides", "local-client-mode"]), s1e = "x-cursor-", i1e = new Set(["application/proto", "application/connect+proto"]), a1e = /^\/(aiserver|origin)\.v1\.[A-Z][A-Za-z0-9]*\/[A-Z][A-Za-z0-9]*$/, o1e = {
        maxRequestBodyBytes: 4 * 1024 * 1024,
        maxResponseBytes: 32 * 1024 * 1024,
        headTimeoutMs: 3e4,
        maxLifetimeMs: 5 * 6e4,
        maxInFlight: 64,
        sessionMaxMs: 12e4
      }, c1e = new Set(["content-encoding", "content-length", "set-cookie", "set-cookie2"]), l1e = class {
        constructor(e) {
          this.options = e, this.sessions = new Map(), this.limits = {
            ...o1e,
            ...e.limits
          };
        }
        async call(e, t) {
          switch (t) {
            case Zwe:
              return this.open(e);
            case e1e:
              if (typeof e == "string") {
                const n = this.sessions.get(e);
                n !== void 0 && this.closeSession(n);
              }
              return;
          }
          throw new Error(`Call not found: ${t}`);
        }
        open(e) {
          if (typeof e != "string" || !this.options.isTrustedCaller(e)) throw new Error("caller not allowed");
          if (!this.options.isEnabled()) throw new Error("startup HTTP is disabled");
          this.forgetCaller(e);
          const t = {
            closed: !1,
            inFlight: new Set(),
            timers: new Te()
          };
          return this.sessions.set(e, t), t.timers.add(Wn(() => this.closeSession(t), this.limits.sessionMaxMs)), this.options.originPolicy();
        }
        closeSession(e) {
          e.closed || (e.closed = !0);
        }
        forgetCaller(e) {
          if (typeof e != "string") return;
          const t = this.sessions.get(e);
          t !== void 0 && (this.sessions.delete(e), t.closed = !0, imt(t), t.timers.dispose());
        }
        dispose() {
          for (const e of [...this.sessions.keys()]) this.forgetCaller(e);
        }
        refusal(e) {
          if (typeof e != "string" || !this.options.isTrustedCaller(e)) return "caller not allowed";
          const t = this.sessions.get(e);
          if (t === void 0) return "no open session";
          if (t.closed) return "session closed";
          if (t.inFlight.size >= this.limits.maxInFlight) return "too many requests in flight";
        }
        start(e, t, n, r) {
          const s = this.refusal(e);
          if (s !== void 0) {
            r({
              type: "error",
              message: s,
              aborted: !1,
              refused: !0
            });
            return;
          }
          const i = this.sessions.get(e);
          i.inFlight.add(n), this.run(t, n, r).finally(() => i.inFlight.delete(n));
        }
        listen(e, t, n) {
          if (t !== Qwe) throw new Error(`Event not found: ${t}`);
          const r = Qut(n),
            s = new AbortController(),
            i = new N({
              onDidAddFirstListener: () => {
                queueMicrotask(() => this.start(e, r, s, a => i.fire(Zut(a))));
              },
              onDidRemoveLastListener: () => {
                s.abort(), i.dispose();
              }
            });
          return i.event;
        }
        async run(e, t, n) {
          const r = t.signal;
          if (r.aborted) return;
          const s = smt(e, this.options.originPolicy(), this.limits);
          if (s !== void 0) {
            n({
              type: "error",
              message: s,
              aborted: !1,
              refused: !0
            });
            return;
          }
          const i = new Te();
          r.addEventListener("abort", () => i.dispose(), {
            once: !0
          });
          let a;
          const o = d => {
              a ??= d, t.abort();
            },
            l = i.add(Wn(() => o("timed out waiting for the response"), this.limits.headTimeoutMs));
          i.add(Wn(() => o("request exceeded its maximum lifetime"), this.limits.maxLifetimeMs));
          try {
            const d = new Headers(e.headers);
            d.set("Accept-Encoding", "identity");
            const u = await this.options.fetch(e.url, {
              method: "POST",
              headers: d,
              body: e.body ? new Uint8Array(e.body.buffer) : void 0,
              signal: r,
              redirect: "error",
              credentials: "omit",
              cache: "no-store"
            });
            i.delete(l);
            const m = [];
            if (u.headers.forEach((f, v) => {
              c1e.has(v.toLowerCase()) || m.push([v, f]);
            }), n({
              type: "head",
              status: u.status,
              headers: m
            }), u.body) {
              const f = u.body.getReader();
              let v = 0;
              for (;;) {
                const {
                  done: T,
                  value: S
                } = await f.read();
                if (T) break;
                if (v += S.byteLength, v > this.limits.maxResponseBytes) throw o("response too large"), await f.cancel(), new Error("response too large");
                n({
                  type: "chunk",
                  data: ie.wrap(S)
                });
              }
            }
            n({
              type: "end"
            });
          } catch (d) {
            n({
              type: "error",
              message: a ?? (d instanceof Error ? d.message : String(d)),
              aborted: r.aborted && a === void 0
            });
          } finally {
            i.dispose();
          }
        }
      };
    }
  });
function omt(e) {
  return e.getValue($E) !== !1;
}
function cmt({
  settingEnabled: e,
  gateEnabled: t
}) {
  return e && t;
}
var $E,
  d1e,
  lmt = g({
    "startupConnectTransportSetting.js"() {
      "use strict";

      p(), Le(), _a(), ci(), $E = "cursor.experimental.startupConnectTransport", d1e = "cursor.startupConnectTransport.gate", hr.as(Qr.Configuration).registerConfiguration({
        id: "cursorStartupConnectTransport",
        properties: {
          [$E]: {
            type: "boolean",
            default: !0,
            scope: 1,
            included: !1,
            tags: ["experimental"],
            description: E(1845, null)
          }
        }
      });
    }
  });
function u1e(e) {
  return cmt({
    settingEnabled: omt(e.configurationService),
    gateEnabled: e.applicationStorageMainService.getBoolean(d1e, -1) === !0
  });
}
function dmt(e, t, n) {
  const r = new Te(),
    s = t.environmentMainService.args["test-backend-url"],
    i = r.add(new l1e({
      fetch: n,
      originPolicy: () => emt({
        isBuilt: t.environmentMainService.isBuilt,
        testBackendUrl: typeof s == "string" ? s : void 0
      }),
      isTrustedCaller: d => rmt(d, u => t.windowsMainService.getWindowById(u)),
      isEnabled: () => o && u1e(t)
    }));
  r.add(e.onDidRemoveConnection(d => i.forgetCaller(d.ctx)));
  let a = !1,
    o = !1;
  const l = () => {
    !a && o && !r.isDisposed && u1e(t) && (a = !0, e.registerChannel(Xwe, i));
  };
  return t.applicationStorageMainService.whenReady.then(() => {
    o = !0, l();
  }), r.add(t.configurationService.onDidChangeConfiguration(d => {
    d.affectsConfiguration($E) && l();
  })), r;
}
var umt = g({
  "cursorStartupHttpMain.js"() {
    "use strict";

    p(), j(), amt(), lmt();
  }
});
import mmt from "v8";
var jE,
  pmt = g({
    "performanceTelemetryService.js"() {
      "use strict";

      p(), j(), ze(), te(), ht(), gt(), jE = class extends Y {
        constructor(e, t, n, r) {
          super(), this.environmentService = e, this.logService = t, this.productService = n, this.windowsService = r;
        }
        async getHeapSpaceStatistics() {
          return mmt.getHeapSpaceStatistics().map(n => ({
            space_name: n.space_name,
            space_size: n.space_size,
            space_used_size: n.space_used_size,
            space_available_size: n.space_available_size,
            physical_space_size: n.physical_space_size
          }));
        }
      }, jE = W([w(0, je), w(1, Z), w(2, Qe), w(3, dt)], jE);
    }
  });
function hmt(e, t, n, r) {
  try {
    const s = e.get(je),
      i = e.get(Z),
      a = e.get(Qe),
      o = e.get(dt),
      l = new jE(s, i, a, o),
      d = Oe.fromService(l, r);
    t.registerChannel("performanceTelemetry", d);
  } catch (s) {
    console.error("Failed to initialize performance telemetry service:", s);
  }
}
var gmt = g({
  "initializeMain.js"() {
    "use strict";

    p(), es(), ze(), te(), ht(), gt(), pmt();
  }
});
function fmt(e, t, n, r) {
  if (t === void 0 || t === "") return !1;
  for (const [i, a] of e) n - a >= r && e.delete(i);
  const s = e.get(t);
  return s !== void 0 && n - s < r;
}
function _mt(e, t, n) {
  t === void 0 || t === "" || e.set(t, n);
}
var Qf,
  m1e,
  VL = g({
    "systemNotification.js"() {
      "use strict";

      p(), ne(), Qf = Q("systemNotificationService"), m1e = 1e4;
    }
  });
import { app as vmt, Notification as $L } from "electron";
var jL,
  HL,
  qL,
  KL,
  Zf,
  HE,
  p1e,
  e_,
  h1e,
  qE,
  Tmt = g({
    "systemNotificationService.js"() {
      "use strict";

      p(), j(), te(), oe(), VL(), qi(), ht(), Bn(), jL = "system-notification", HL = "token", qL = "actionIndex", KL = 3600 * 1e3, Zf = new Map(), HE = e => {
        const t = Zf.get(e);
        t && (clearTimeout(t.timeoutId), Zf.delete(e));
      }, p1e = e => {
        const t = St(),
          n = Date.now() + KL,
          r = setTimeout(() => {
            HE(t);
          }, KL),
          s = {
            options: e,
            expiresAt: n,
            timeoutId: r
          };
        return Zf.set(t, s), t;
      }, e_ = async (e, t, n, r, s) => {
        const i = n.windowId;
        let a;
        if (r === "action" && s !== void 0 ? n.actionCommands && n.actionCommands[s] && (a = n.actionCommands[s]) : r === "click" && n.clickAction && (a = n.clickAction), a) try {
          await e.runActionInWindow(void 0, {
            windowId: i,
            actionId: a.commandId,
            args: a.args ?? {}
          });
        } catch (o) {
          t.error(`Failed to execute notification action '${a.commandId}' for window ${i}:`, o);
        }
        try {
          await e.focusWindow(i, {
            force: !0,
            webContents: !0
          });
        } catch (o) {
          t.warn(`Failed to focus window ${i} from notification ${r}:`, o);
        }
      }, h1e = async (e, t, n, r) => {
        if (e.scheme !== t.urlProtocol || e.authority !== jL) return !1;
        const s = new URLSearchParams(e.query),
          i = s.get(HL),
          a = s.get(qL);
        if (!i || a === null) return r.trace("System notification action url ignored (missing token or action index)."), !0;
        const o = Number.parseInt(a, 10);
        if (!Number.isInteger(o) || o < 0) return r.trace("System notification action url ignored (invalid action index)."), !0;
        const l = Zf.get(i);
        if (!l) return r.trace("System notification action url ignored (unknown token)."), !0;
        const d = Date.now();
        return l.expiresAt <= d ? (HE(i), r.trace("System notification action url ignored (token expired)."), !0) : (HE(i), await e_(n, r, l.options, "action", o), !0);
      }, qE = class extends Y {
        constructor(e, t, n) {
          super(), this.logService = e, this.nativeHostMainService = t, this.productService = n, this.activeNotifications = new Set(), this.activeNotificationsByDedupeKey = new Map(), this.recentDedupeKeys = new Map();
        }
        convertActions(e) {
          if (!(!e || !q)) return e.map(t => ({
            type: t.type,
            text: t.text
          }));
        }
        isSupported() {
          return $L.isSupported();
        }
        hasPermission() {
          return !!this.isSupported();
        }
        async requestPermission() {
          if (!this.isSupported()) return this.logService.warn("System notifications are not supported on this platform"), !1;
          if (q && !this.hasPermission()) try {
            return new $L({
              title: "Cursor Notifications",
              body: "Cursor would like to send you notifications.",
              silent: !0
            }).close(), this.hasPermission();
          } catch (e) {
            return this.logService.error("Failed to request notification permission:", e), !1;
          }
          return this.hasPermission();
        }
        async showNotification(e) {
          if (!this.isSupported()) return this.logService.warn("System notifications are not supported on this platform"), !1;
          if (!this.hasPermission()) return this.logService.warn("No permission to show system notifications"), !1;
          const t = e.dedupeKey,
            n = Date.now();
          if (fmt(this.recentDedupeKeys, t, n, e.dedupeWindowMs ?? m1e)) return this.logService.trace("System notification suppressed by dedupe key:", t), !1;
          try {
            const r = {
              title: e.title,
              body: e.body,
              silent: e.silent,
              icon: e.icon,
              urgency: e.urgency,
              timeoutType: e.timeoutType,
              subtitle: e.subtitle,
              hasReply: e.hasReply
            };
            q && e.replyPlaceholder && (r.replyPlaceholder = e.replyPlaceholder);
            const s = this.convertActions(e.actions);
            if (s && s.length > 0 && (r.actions = s, e.closeButtonText && (r.closeButtonText = e.closeButtonText)), ee && !e.toastXml && e.actions && e.actions.length > 0) {
              const a = p1e(e),
                o = this.buildWindowsToastXml(e, a);
              r.toastXml = o;
            }
            ee && e.toastXml && (r.toastXml = e.toastXml);
            const i = new $L(r);
            if (this.activeNotifications.add(i), t !== void 0 && t !== "") {
              let a = this.activeNotificationsByDedupeKey.get(t);
              a === void 0 && (a = new Set(), this.activeNotificationsByDedupeKey.set(t, a)), a.add(i);
            }
            return i.once("close", () => {
              if (this.activeNotifications.delete(i), t !== void 0 && t !== "") {
                const a = this.activeNotificationsByDedupeKey.get(t);
                a?.delete(i), a !== void 0 && a.size === 0 && this.activeNotificationsByDedupeKey.delete(t);
              }
            }), i.on("click", () => e_(this.nativeHostMainService, this.logService, e, "click")), i.on("action", (a, o) => e_(this.nativeHostMainService, this.logService, e, "action", o)), i.on("reply", () => e_(this.nativeHostMainService, this.logService, e, "reply")), i.show(), _mt(this.recentDedupeKeys, t, n), this.logService.trace("System notification shown:", e.title), !0;
          } catch (r) {
            return this.logService.error("Failed to show system notification:", r), !1;
          }
        }
        buildWindowsActionUrl(e, t) {
          const n = new URLSearchParams({
            [HL]: e,
            [qL]: String(t)
          });
          return `${this.productService.urlProtocol}://${jL}?${n.toString()}`;
        }
        buildWindowsToastXml(e, t) {
          const n = [];
          n.push(this.escapeXml(e.title)), e.subtitle && n.push(this.escapeXml(e.subtitle)), e.body && n.push(this.escapeXml(e.body));
          const r = n.map(u => `<text>${u}</text>`).join(""),
            s = e.icon ? `<image placement="appLogoOverride" src="${this.escapeXml(e.icon)}" />` : "",
            a = (e.actions ?? []).map((u, m) => {
              const f = this.buildWindowsActionUrl(t, m);
              return `<action content="${this.escapeXml(u.text)}" activationType="protocol" arguments="${this.escapeXml(f)}" />`;
            }).join(""),
            o = a.length > 0 ? `<actions>${a}</actions>` : "",
            l = this.buildWindowsAudioXml(e);
          return `<toast${e.timeoutType === "never" ? ' duration="long"' : ""}><visual><binding template="ToastGeneric">${r}${s}</binding></visual>${o}${l}</toast>`;
        }
        buildWindowsAudioXml(e) {
          return e.silent ? '<audio silent="true" />' : "";
        }
        escapeXml(e) {
          return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
        }
        async setBadgeCount(e) {
          try {
            vmt.setBadgeCount(Math.max(0, Math.floor(e)));
          } catch (t) {
            this.logService.error("Failed to set badge count:", t);
          }
        }
        async closeNotification(e) {
          const t = this.activeNotificationsByDedupeKey.get(e);
          if (t !== void 0) {
            this.recentDedupeKeys.delete(e);
            for (const n of Array.from(t)) try {
              n.close();
            } catch (r) {
              this.logService.error("Failed to close system notification:", r);
            }
          }
        }
      }, qE = W([w(0, Z), w(1, Ss), w(2, Qe)], qE);
    }
  }),
  g1e,
  kmt = g({
    "systemNotificationIpc.js"() {
      "use strict";

      p(), g1e = class {
        constructor(e) {
          this.service = e;
        }
        listen(e, t) {
          throw new Error(`Event not found: ${t}`);
        }
        async call(e, t, n) {
          switch (t) {
            case "isSupported":
              return this.service.isSupported();
            case "hasPermission":
              return this.service.hasPermission();
            case "requestPermission":
              return this.service.requestPermission();
            case "showNotification":
              return this.service.showNotification(n);
            case "setBadgeCount":
              return this.service.setBadgeCount(n);
            case "closeNotification":
              return this.service.closeNotification(n);
          }
          throw new Error(`Method not found: ${t}`);
        }
      };
    }
  });
function Smt(e, t) {
  if (!(e.height <= 0)) return t.some(n => {
    const r = n.workArea.y - n.bounds.y;
    return r <= 0 ? e.height !== _1e : e.y === n.bounds.y && e.height === r;
  });
}
function ymt(e) {
  const t = Smt(e.bounds, e.displays);
  return t === void 0 ? {
    kind: "report",
    visibility: "unknown"
  } : t ? {
    kind: "report",
    visibility: "visible"
  } : e.legacyVisibleDefault === "0" && !e.recreateAttempted ? {
    kind: "recreate"
  } : {
    kind: "report",
    visibility: "blocked"
  };
}
var f1e,
  zL,
  _1e,
  wmt = g({
    "trayMenuBarVisibility.js"() {
      "use strict";

      p(), f1e = "x-apple.systempreferences:com.apple.ControlCenter-Settings.extension", zL = "NSStatusItem VisibleCC Item-0", _1e = 22;
    }
  });
function v1e(e) {
  if (!e) return [];
  const t = new Set(e.notificationStates.filter(r => r.hasNotification).map(r => r.composerId)),
    n = new Map();
  for (const r of e.sections.flatMap(s => s.items)) t.has(r.composerId) && !n.has(r.composerId) && n.set(r.composerId, {
    composerId: r.composerId,
    name: r.name,
    source: r.source
  });
  return [...n.values()];
}