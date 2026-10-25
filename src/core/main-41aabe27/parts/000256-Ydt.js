function Ydt({
  maxBytes: e,
  requestIdleTimeoutMs: t
}) {
  return t + e * 1e3 / ML;
}
function Jdt(e, t) {
  return async (n, {
    maxBytes: r,
    requestIdleTimeoutMs: s = vwe
  }) => {
    if (n.protocol === "file:") return hwe(n, {
      maxBytes: r
    });
    const i = new Te(),
      a = i.add(new pr(t)),
      o = i.add(new dc()),
      l = i.add(new dc());
    let d;
    const u = T => {
        d ??= new Error(`${n.href}: ${T}`), a.cancel();
      },
      m = () => o.cancelAndSet(() => u(`no data for ${s / 1e3}s`), s),
      f = Ydt({
        maxBytes: r,
        requestIdleTimeoutMs: s
      });
    let v = 0;
    try {
      m(), l.cancelAndSet(() => u(`${v} of at most ${r} bytes in ${Math.round(f / 1e3)}s, under ${ML / 1024} KiB/s`), f);
      const T = await W3(e.request({
        type: "GET",
        url: n.href,
        followRedirects: 0,
        disableCache: !0
      }, a.token), a.token);
      if (m(), !$d(T)) throw new Error(`HTTP ${T.res.statusCode}`);
      const S = Number(T.res.headers["content-length"]);
      if (S > r) throw new Error(`content-length ${S}, more than the ${r} bytes accepted`);
      return await W3(new Promise((k, y) => {
        const b = [];
        np(T.stream, {
          onData: I => {
            if (v += I.byteLength, v > r) {
              u(`more than the ${r} bytes accepted`);
              return;
            }
            b.push(I), m();
          },
          onError: y,
          onEnd: () => k(ie.concat(b).buffer)
        }, a.token);
      }), a.token);
    } catch (T) {
      throw a.cancel(), d ?? new Error(`${n.href}: ${T instanceof Error ? T.message : String(T)}`);
    } finally {
      i.dispose();
    }
  };
}
var vwe,
  ML,
  Xdt = g({
    "agentHostUpdaterFetch.js"() {
      "use strict";

      p(), le(), at(), Nt(), j(), Kl(), ks(), _we(), vwe = 30 * 1e3, ML = 8 * 1024;
    }
  });
import Qdt from "electron";
function Zdt(e, t, n) {
  if (!(e.kind === "refused" || e.kind === "kill_switch" || e.kind === "unavailable" && e.reason !== "poll")) return;
  const r = ewe(e);
  return {
    ...r,
    ...(e.previousModuleVersion === void 0 ? {} : {
      previous_module_version: r.module_channel === "other" ? "other" : e.previousModuleVersion
    }),
    ...Fdt(e),
    ...(e.logLine === void 0 || !n ? {} : {
      log_line: Wdt(e.logLine, t)
    })
  };
}
function eut(e, t, n = process.env) {
  const r = e.get(Z),
    s = e.get(lt),
    i = s.getValue(hp),
    a = s.getValue("update.mode");
  if (!o6e({
    updateMode: i,
    clientUpdateMode: a
  })) {
    const y = i === "none" ? `${hp}=none` : `${hp}=default follows update.mode=none`;
    r.info(`${im} not started: ${y}; the agent host stays packed into this client`);
    return;
  }
  const o = e.get(je),
    l = e.get(Qe),
    d = bdt(s, l, r),
    u = Rdt({
      env: n,
      isBuilt: o.isBuilt,
      userDataPath: o.userDataPath,
      releaseTrack: d,
      productCdnUrl: l.agentHarnessCdnUrl
    });
  if (u.kind === "off") {
    r[u.level](`${im} not started: ${u.reason}`);
    return;
  }
  r.info(`${im} following channel ${u.channel} (${u.channelFrom === "env" ? `from ${xE}` : `by release track ${d}`})`);
  const m = new pr();
  t.add(ge(() => m.dispose(!0)));
  const f = e.get(Ef),
    v = e.get(dt),
    T = o.args[Zd] === !0,
    S = nKe({
      isBuilt: o.isBuilt,
      devKeySwitch: T,
      version: l.version
    });
  T && o.isBuilt && r.warn(S.keys.includes(RM) ? `${im} trusting the dev signing key (--${Zd}): a module a local CDN signs is staged; relaunch without it to trust only release keys` : `${im} ignoring --${Zd}: version ${l.version} is not a pre-release, so this build trusts release keys only; the switch works on a dogfood build`);
  const k = t.add(new fwe({
    rootDir: u.rootDir,
    baseUrl: u.baseUrl,
    pointerUrl: u.pointerUrl,
    channel: u.channel,
    pollIntervalMs: u.pollIntervalMs,
    initialDelayMs: u.initialDelayMs,
    enabledOverride: u.enabledOverride,
    fetch: Jdt(e.get(mi), m.token),
    isOnline: () => Qdt.net.isOnline(),
    log: r,
    onRetry: y => void f.incrementMainMetric("agent_host.updater.retry", {
      ...xdt(y),
      remote: "false"
    }),
    onApplyDelay: y => void f.distributionMainMetric("agent_host.updater.apply_delay_ms", y.delayMs, {
      ...Mdt(y),
      remote: "false"
    }),
    onStage: y => {
      const b = {
        ...Pdt(y),
        remote: "false"
      };
      f.distributionMainMetric("agent_host.updater.stage_ms", y.durationMs, b), y.fetch !== void 0 && (f.distributionMainMetric("agent_host.updater.fetch_ms", y.fetch.durationMs, b), f.distributionMainMetric("agent_host.updater.fetch_bytes", y.fetch.bytes, b));
    },
    onPollError: y => Ts(twe(y, u.rootDir), {
      captureContext: {
        tags: {
          client_error_type: "agent_host_updater_poll",
          "event.process": "main",
          module_channel: Ih(u.channel)
        }
      }
    }),
    onOutcome: y => {
      f.incrementMainMetric("agent_host.updater.outcome", {
        ...ewe(y),
        remote: "false"
      }), f.getIsLegacyPrivacyMode().then(b => {
        const I = Zdt(y, u.rootDir, b === !1);
        I !== void 0 && v.sendToFocused("vscode:agentHostUpdaterFailure", I);
      });
    },
    onHeartbeat: y => void f.incrementMainMetric("agent_host.updater.heartbeat", {
      ...Udt(y),
      remote: "false"
    }),
    signatures: S,
    onSignature: ({
      generation: y,
      status: b,
      sequence: I
    }) => void f.incrementMainMetric("agent_host.updater.signature", {
      ...Ndt({
        channel: u.channel,
        generation: y,
        sequence: I,
        status: b,
        enforced: S.enforce
      }),
      remote: "false"
    }),
    onSidecar: ({
      record: y
    }) => void f.incrementMainMetric("agent_host.updater.sidecar", {
      record: y,
      result: "rejected",
      remote: "false"
    })
  }));
  t.add(e.get(s1).onDidResume(() => k.pollSoon("resumed from sleep"))), k.start();
}
var im,
  tut = g({
    "initializeMain.js"() {
      "use strict";

      p(), Nt(), j(), ot(), ze(), te(), Ige(), ht(), ks(), ya(), F1(), gt(), Ah(), E3(), IM(), _we(), Zye(), cwe(), Xdt(), im = "[AgentHostUpdater]";
    }
  });
function nut(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function PL(e) {
  return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255;
}
function Twe(e) {
  return typeof e == "number" && Number.isSafeInteger(e);
}
function rut(e) {
  return `#${e.map(t => t.toString(16).padStart(2, "0")).join("")}`;
}
function kwe(e, t) {
  return e / Math.max(1, t);
}
function Swe({
  width: e,
  height: t
}, n, r) {
  const s = kwe(n, r.scaleFactor);
  return {
    x: 0,
    y: 0,
    width: Math.round(e * s),
    height: Math.round(t * s)
  };
}
function sut({
  width: e,
  height: t
}) {
  for (const n of [2, 1]) {
    const r = e * n,
      s = t * n;
    if (r <= oa.maxPhysicalSide && s <= oa.maxPhysicalSide && r * s <= oa.maxPhysicalPixels) return n;
  }
}
function iut(e) {
  if (!nut(e) || typeof e.html != "string" || !Twe(e.width) || !Twe(e.height) || e.width < 1 || e.height < 1 || e.width > oa.maxCssWidth || e.height > oa.maxCssHeight || !Array.isArray(e.backgroundRgb) || e.backgroundRgb.length !== 3 || !PL(e.backgroundRgb[0]) || !PL(e.backgroundRgb[1]) || !PL(e.backgroundRgb[2])) return {
    kind: "error",
    code: "invalid-input"
  };
  if (e.html.length > oa.maxHtmlBytes || new TextEncoder().encode(e.html).byteLength > oa.maxHtmlBytes) return {
    kind: "error",
    code: "too-large"
  };
  const t = e.width,
    n = e.height,
    r = sut({
      width: t,
      height: n
    });
  return r === void 0 ? {
    kind: "error",
    code: "too-large"
  } : {
    kind: "valid",
    request: {
      html: e.html,
      width: t,
      height: n,
      backgroundRgb: [e.backgroundRgb[0], e.backgroundRgb[1], e.backgroundRgb[2]]
    },
    scale: r
  };
}
function aut(e) {
  try {
    return new URL(e).protocol === "data:";
  } catch {
    return !1;
  }
}
function out(e, t, n) {
  const r = kwe(t, n.scaleFactor),
    s = Swe(e, t, n);
  return {
    x: n.x,
    y: n.y,
    width: s.width,
    height: s.height,
    useContentSize: !0,
    enableLargerThanScreen: !0,
    show: !1,
    frame: !1,
    resizable: !1,
    skipTaskbar: !0,
    transparent: !1,
    backgroundColor: rut(e.backgroundRgb),
    webPreferences: {
      partition: NL,
      offscreen: !1,
      zoomFactor: r,
      sandbox: !0,
      nodeIntegration: !1,
      contextIsolation: !0,
      javascript: !1,
      webSecurity: !0,
      webgl: !1,
      plugins: !1,
      spellcheck: !1,
      webviewTag: !1,
      imageAnimationPolicy: "noAnimation"
    }
  };
}
var oa,
  ywe,
  NL,
  wwe = g({
    "staticHtmlPngCapture.js"() {
      "use strict";

      p(), oa = Object.freeze({
        maxHtmlBytes: 4 * 1024 * 1024,
        maxCssWidth: 4096,
        maxCssHeight: 16384,
        maxPhysicalSide: 8192,
        maxPhysicalPixels: 16e6,
        maxPngBytes: 20 * 1024 * 1024,
        timeoutMs: 1e4
      }), ywe = "visualizationPngExport", NL = "visualization-static-png";
    }
  });
import { nativeImage as cut } from "electron";
function lut(e, t) {
  return e.toPNG({
    scaleFactor: t
  });
}
function dut(e, t, n) {
  const r = lut(e, t),
    s = cut.createFromBuffer(r),
    i = s.getSize();
  if (!(i.width < n.width || i.height < n.height || i.width > n.width + 1 || i.height > n.height + 1)) return i.width === n.width && i.height === n.height ? r : s.crop({
    x: 0,
    y: 0,
    ...n
  }).toPNG({
    scaleFactor: 1
  });
}
var uut = g({
    "staticHtmlPngCaptureEncoding.js"() {
      "use strict";

      p();
    }
  }),
  Ewe = {};
Y4(Ewe, {
  StaticHtmlPngCapture: () => Rwe
});
import { BrowserWindow as mut, screen as put, session as hut } from "electron";
function gut(e) {
  if (e.byteLength < 24 || !bwe.every((n, r) => e[r] === n)) return;
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength);
  return {
    width: t.getUint32(16),
    height: t.getUint32(20)
  };
}
function fut(e, t) {
  const n = gut(e);
  return n?.width === t.width && n.height === t.height;
}
var bwe,
  Rwe,
  _ut = g({
    "staticHtmlPngCapture.js"() {
      "use strict";

      p(), le(), at(), j(), wwe(), uut(), bwe = [137, 80, 78, 71, 13, 10, 26, 10], Rwe = class extends Y {
        constructor() {
          super(), this.blockedActiveCapture = !1, this.captureInFlight = !1, this.captureSession = hut.fromPartition(NL), this.captureSession.setPermissionCheckHandler(() => !1), this.captureSession.setPermissionRequestHandler((t, n, r) => r(!1)), this.captureSession.webRequest.onBeforeRequest((t, n) => {
            if (aut(t.url)) {
              n({});
              return;
            }
            t.webContentsId === this.activeWebContentsId && (this.blockedActiveCapture = !0), n({
              cancel: !0
            });
          });
          const e = (t, n, r) => {
            r.id === this.activeWebContentsId && (this.blockedActiveCapture = !0), t.preventDefault(), n.cancel();
          };
          this.captureSession.on("will-download", e), this._register(ge(() => {
            this.captureSession.removeListener("will-download", e), this.captureSession.webRequest.onBeforeRequest(null), this.captureSession.setPermissionCheckHandler(null), this.captureSession.setPermissionRequestHandler(null);
          }));
        }
        async capture(e) {
          if (this.captureInFlight) return {
            kind: "error",
            code: "busy"
          };
          const t = iut(e);
          if (t.kind === "error") return t;
          const {
            request: n,
            scale: r
          } = t;
          this.captureInFlight = !0, this.blockedActiveCapture = !1;
          const s = {
            width: n.width * r,
            height: n.height * r
          };
          let i, a;
          try {
            const m = put.getPrimaryDisplay();
            i = Swe(n, r, m);
            const f = out(n, r, {
              scaleFactor: m.scaleFactor,
              x: m.bounds.x,
              y: m.bounds.y
            });
            a = new mut(f);
          } catch {
            return this.captureInFlight = !1, {
              kind: "error",
              code: "capture-failed"
            };
          }
          const o = a.webContents;
          this.activeWebContentsId = o.id;
          const l = new br(),
            d = m => {
              this.blockedActiveCapture = !0, m.preventDefault();
            },
            u = () => {
              l.complete("renderer-failed");
            };
          o.once("render-process-gone", u), o.on("will-navigate", d), o.on("will-frame-navigate", d), o.on("will-redirect", d), o.setWindowOpenHandler(() => (this.blockedActiveCapture = !0, {
            action: "deny"
          }));
          try {
            return (await S0((async () => {
              await a.loadURL(`data:text/html;charset=utf-8;base64,${Buffer.from(n.html, "utf8").toString("base64")}`);
              const v = await Promise.race([a.capturePage(i, {
                stayHidden: !0
              }), l.p]);
              if (v === "renderer-failed") return {
                kind: "error",
                code: "capture-failed"
              };
              if (this.blockedActiveCapture) return {
                kind: "error",
                code: "unsupported-content"
              };
              const T = dut(v, r, s);
              return T === void 0 || T.byteLength > oa.maxPngBytes || !fut(T, s) ? {
                kind: "error",
                code: "capture-failed"
              } : {
                pngBytes: ie.wrap(T),
                ...s
              };
            })(), oa.timeoutMs)) ?? {
              kind: "error",
              code: "timeout"
            };
          } catch {
            return {
              kind: "error",
              code: this.blockedActiveCapture ? "unsupported-content" : "capture-failed"
            };
          } finally {
            o.removeListener("render-process-gone", u), o.removeListener("will-navigate", d), o.removeListener("will-frame-navigate", d), o.removeListener("will-redirect", d), this.activeWebContentsId = void 0, this.captureInFlight = !1, a.isDestroyed() || a.destroy();
          }
        }
      };
    }
  });
function vut(e, t) {
  e.registerChannel(ywe, new Iwe(t));
}
var Cwe,
  Iwe,
  Tut = g({
    "visualizationPngExportMainChannel.js"() {
      "use strict";

      p(), re(), wwe(), Cwe = class {
        constructor(e) {
          this.capture = e;
        }
        async call(e, t, n) {
          if (t !== "capture") throw new Error(`Unknown visualization PNG export command: ${t}`);
          const r = await this.capture.capture(n);
          return "kind" in r ? r : [r.pngBytes, r.width, r.height];
        }
        listen() {
          return O.None;
        }
      }, Iwe = class {
        constructor(e) {
          this.disposables = e;
        }
        call(e, t, n) {
          return this.implementation ??= Promise.resolve().then(() => (_ut(), Ewe)).then(({
            StaticHtmlPngCapture: r
          }) => new Cwe(this.disposables.add(new r()))).catch(r => {
            throw this.implementation = void 0, r;
          }), this.implementation.then(r => r.call(e, t, n));
        }
        listen() {
          return O.None;
        }
      };
    }
  }),
  DL,
  Awe,
  kut = g({
    "nativeMcpDiscoveryHelper.js"() {
      "use strict";

      p(), ne(), DL = Q("INativeMcpDiscoveryHelperService"), Awe = "NativeMcpDiscoveryHelper";
    }
  });
import { homedir as Sut } from "os";
var Mwe,
  yut = g({
    "nativeMcpDiscoveryHelperService.js"() {
      "use strict";

      p(), oe(), Se(), Mwe = class {
        constructor() {}
        load() {
          return Promise.resolve({
            platform: Zo,
            homedir: F.file(Sut()),
            winAppData: this.uriFromEnvVariable("APPDATA"),
            xdgHome: this.uriFromEnvVariable("XDG_CONFIG_HOME")
          });
        }
        uriFromEnvVariable(e) {
          const t = process.env[e];
          if (t) return F.file(t);
        }
      };
    }
  }),
  OL,
  wut,
  Eut = g({
    "webContentExtractor.js"() {
      "use strict";

      p(), ne(), OL = Q("IWebContentExtractorService"), wut = Q("ISharedWebContentExtractorService");
    }
  });
function but(e) {
  if (!e.length) return "";
  const t = new Map(),
    n = new Set(),
    r = [];
  for (const d of e) t.set(d.nodeId, d), (!d.parentId || !e.some(u => u.nodeId === d.parentId)) && r.push(d);
  function s(d) {
    const u = ["navigation", "banner", "complementary", "toolbar", "menu", "menuitem", "tab", "tablist"],
      m = ["Skip to main content", "Toggle navigation", "Previous", "Next", "Copy", "Direct link to", "On this page", "Edit this page", "Search", "Command+K"],
      f = i(d),
      v = d.role?.value?.toString().toLowerCase() || "";
    return u.includes(v) || m.some(T => f.includes(T)) || f.startsWith("Direct link to") || f.startsWith("\xAB ") || f.endsWith(" \xBB") || /^#\s*$/.test(f) || f === "\u200B";
  }
  function i(d) {
    const u = [];
    return d.name?.value && u.push(String(d.name.value)), d.value?.value && d.value.value !== d.name?.value && u.push(String(d.value.value)), d.description?.value && d.description.value !== d.name?.value && d.description.value !== d.value?.value && u.push(String(d.description.value)), u.join(" ").trim();
  }
  function a(d) {
    return d.role?.value === "code" || (d.properties || []).some(u => u.name === "code-block" || u.name === "pre");
  }
  function o(d, u = 0, m = {
    inCodeBlock: !1,
    codeText: []
  }) {
    if (!d || d.ignored || n.has(d.nodeId)) return [];
    if (s(d)) return [];
    n.add(d.nodeId);
    const f = [],
      v = i(d),
      T = a(d),
      S = T ? {
        inCodeBlock: !0,
        codeText: []
      } : m;
    if (v) {
      const k = "  ".repeat(u);
      T || S.inCodeBlock ? S.codeText.push(v.trim()) : f.push(k + v);
    }
    if (d.childIds) for (const k of d.childIds) {
      const y = t.get(k);
      if (y) {
        const b = o(y, u + 1, S);
        f.push(...b);
      }
    }
    if (T && S.codeText.length > 0) {
      const k = "  ".repeat(u);
      f.push(k + S.codeText.join(" "));
    }
    return f;
  }
  const l = [];
  for (const d of r) {
    const u = o(d);
    u.length > 0 && l.push(...u);
  }
  for (const d of e) if (!n.has(d.nodeId)) {
    const u = o(d);
    u.length > 0 && l.push(...u);
  }
  return l.filter((d, u, m) => d.trim() || u > 0 && m[u - 1].trim()).join(`
`).trim();
}
var Rut = g({
  "cdpAccessibilityDomain.js"() {
    "use strict";

    p();
  }
});
import { BrowserWindow as Cut } from "electron";
var Pwe,
  Iut = g({
    "webContentExtractorService.js"() {
      "use strict";

      p(), Rut(), le(), mr(), Pwe = class {
        constructor() {
          this._limiter = new Qa(3), this._webContentsCache = new Xn(), this._cacheDuration = 1440 * 60 * 1e3;
        }
        isExpired(e) {
          return Date.now() - e.timestamp > this._cacheDuration;
        }
        extract(e) {
          return e.length === 0 ? Promise.resolve([]) : Promise.all(e.map(t => this._limiter.queue(() => this.doExtract(t))));
        }
        async doExtract(e) {
          const t = this._webContentsCache.get(e);
          if (t) if (this.isExpired(t)) this._webContentsCache.delete(e);else return t.content;
          const n = new Cut({
            width: 800,
            height: 600,
            show: !1,
            webPreferences: {
              javascript: !1,
              offscreen: !0,
              sandbox: !0,
              webgl: !1
            }
          });
          try {
            await n.loadURL(e.toString(!0)), n.webContents.debugger.attach("1.1");
            const r = await n.webContents.debugger.sendCommand("Accessibility.getFullAXTree"),
              s = but(r.nodes);
            return this._webContentsCache.set(e, {
              content: s,
              timestamp: Date.now()
            }), s;
          } catch (r) {
            console.log(r);
          } finally {
            n.destroy();
          }
          return "";
        }
      };
    }
  }),
  LL,
  UL,
  Nwe,
  Aut = g({
    "errorTelemetry.js"() {
      "use strict";

      p(), $n(), Ge(), j(), ss(), Wt(), (e => {
        function t(n, r) {
          return n.callstack < r.callstack ? -1 : n.callstack > r.callstack ? 1 : 0;
        }
        e.compare = t;
      })(LL || (LL = {})), UL = class tFe {
        constructor(t, n = tFe.ERROR_FLUSH_TIMEOUT) {
          this._flushHandle = -1, this._buffer = [], this._disposables = new Te(), this._telemetryService = t, this._flushDelay = n;
          const r = Gm.addListener(s => this._onErrorEvent(s));
          this._disposables.add(ge(r)), this.installErrorListeners();
        }
        dispose() {
          clearTimeout(this._flushHandle), this._flushBuffer(), this._disposables.dispose();
        }
        installErrorListeners() {}
        _onErrorEvent(t) {
          if (!t || t.code || (t.detail && t.detail.stack && (t = t.detail), bi.isErrorNoTelemetry(t) || t instanceof fr || typeof t?.message == "string" && t.message.includes("Unable to read file"))) return;
          const n = Array.isArray(t.stack) ? t.stack.join(`
`) : t.stack,
            r = t.message ? t.message : JVe(t);
          n && this._enqueue({
            msg: r,
            callstack: n
          });
        }
        _enqueue(t) {
          const n = xFe(this._buffer, t, LL.compare);
          n < 0 ? (t.count = 1, this._buffer.splice(~n, 0, t)) : (this._buffer[n].count || (this._buffer[n].count = 0), this._buffer[n].count += 1), this._flushHandle === -1 && (this._flushHandle = setTimeout(() => {
            this._flushBuffer(), this._flushHandle = -1;
          }, this._flushDelay));
        }
        _flushBuffer() {
          for (const t of this._buffer) this._telemetryService.publicLogError2("UnhandledError", t);
          this._buffer.length = 0;
        }
      }, UL.ERROR_FLUSH_TIMEOUT = 5 * 1e3, Nwe = UL;
    }
  }),
  BE,
  Mut = g({
    "errorTelemetry.js"() {
      "use strict";

      p(), Ge(), Aut(), rs(), BE = class extends Nwe {
        constructor(e, t) {
          super(t), this.logService = e;
        }
        installErrorListeners() {
          F5(e => this.onUnexpectedError(e)), process.on("uncaughtException", e => {
            LFe(e) || En(e);
          }), process.on("unhandledRejection", e => En(e));
        }
        onUnexpectedError(e) {
          this.logService.error(`[uncaught exception in main]: ${e}`, e);
        }
      }, BE = W([w(1, $i)], BE);
    }
  });
function Put(e) {
  const t = e.max ?? Lwe,
    n = [...e.existing, ...e.incoming];
  return n.length > t ? n.slice(n.length - t) : n;
}
function Nut(e, t) {
  return e.pressureLevel !== void 0 ? e.pressureLevel >= 2 : e.availPct < t.lowMemoryAvailablePct || e.availGb < t.lowMemoryAvailableAbsGb;
}
function Dut(e, t) {
  return e >= t.cpuHighPct;
}
function Out(e) {
  const t = /^cpu\s+(.+)$/m.exec(e)?.[1].trim().split(/\s+/).map(Number);
  if (!t || t.length < 6 || t.some(o => !Number.isFinite(o))) return;
  const [n, r, s, i,, a] = t;
  return {
    idle: i,
    total: n + r + s + i + a
  };
}
function Dwe(e, t) {
  return t <= 0 ? 1 : Math.max(1, Math.ceil(e / t));
}
function Lut(e, t, n) {
  const r = t ? e.consecutiveLowSamples + 1 : 0,
    s = t ? 0 : e.consecutiveHealthySamples + 1;
  if (e.episodeActive) {
    const a = s < n;
    return {
      state: {
        episodeActive: a,
        consecutiveLowSamples: r,
        consecutiveHealthySamples: s
      },
      emitReport: a,
      isEpisodeStart: !1
    };
  }
  const i = r >= n;
  return {
    state: {
      episodeActive: i,
      consecutiveLowSamples: r,
      consecutiveHealthySamples: s
    },
    emitReport: i,
    isEpisodeStart: i
  };
}
var xL,
  Owe,
  Lwe,
  GE,
  Uwe = g({
    "cursorProclist.js"() {
      "use strict";

      p(), ne(), Tge(), xL = Q("cursorProclistService"), Owe = "cursorProclist", Lwe = 288, GE = {
        episodeActive: !1,
        consecutiveLowSamples: 0,
        consecutiveHealthySamples: 0
      };
    }
  });
function Uut(e) {
  return e.name.startsWith("extensionHost") && !e.processTitle.includes("(user)");
}
function xut(e, t) {
  const n = new Map();
  for (const i of e) {
    let a = n.get(i.ppid);
    a || (a = [], n.set(i.ppid, a)), a.push(i);
  }
  const r = new Map(),
    s = [];
  for (const i of t) s.push(...(n.get(i) ?? []));
  for (; s.length > 0;) {
    const i = s.pop();
    if (r.has(i.pid) || xwe.test(i.name)) continue;
    r.set(i.pid, i);
    const a = n.get(i.pid);
    a && s.push(...a);
  }
  return r;
}
var xwe,
  Fut = g({
    "agentProcessClassification.js"() {
      "use strict";

      p(), xwe = /(cursor|electron)[^/\\]* helper|^(cursor( dev| nightly| lab)?|code( - insiders)?|electron)(\.exe)?$|(^|[/\\])(cursor( dev| nightly| lab)?|code( - insiders)?|electron)\.app[/\\]contents[/\\]|[/\\]\.build[/\\]electron[/\\]/i;
    }
  });
function Wut(e) {
  if (e.includes("Cursor Helper") || e.includes("Cursor Dev Helper")) return e.slice(0, FL);
  const n = Gut(e).split(/[\\/]/).filter(s => s.length > 0);
  return (n.length > 0 ? n[n.length - 1] : "").slice(0, FL);
}
function But(e) {
  return e.includes("Cursor Helper") || e.includes("Cursor Dev Helper") ? e : e.split(" ", 1)[0] ?? "";
}
function Gut(e) {
  const t = e.trim();
  if (t.length === 0) return "";
  if (t.startsWith('"')) {
    const r = t.indexOf('"', 1);
    if (r > 0) return t.slice(1, r);
  }
  if (/^[a-zA-Z]:[\\/]/.test(t) || t.startsWith("\\\\")) {
    const r = /^.*?\.(?:exe|com|bat|cmd)(?=$|\s)/i.exec(t);
    if (r) return r[0];
  }
  return t.split(/\s+/, 1)[0] ?? "";
}
function Vut(e, t = Fwe) {
  const n = new Set();
  let r = 0,
    s = 0,
    i = 0,
    a = !1;
  const o = d => {
    n.add(d.pid), r++;
    const u = Number.isFinite(d.load) ? d.load : 0;
    s += u, u > i && (i = u);
    const m = {
      pid: d.pid,
      ppid: d.ppid,
      name: Wut(d.name),
      cpuPct: u,
      mem: Number.isFinite(d.mem) ? d.mem : 0
    };
    if (d.children && d.children.length > 0) {
      const f = [];
      for (const v of d.children) if (!n.has(v.pid)) {
        if (r >= t) {
          a = !0;
          break;
        }
        f.push(o(v));
      }
      f.length > 0 && (m.children = f);
    }
    return m;
  };
  return {
    root: o(e),
    totalCpuPct: s,
    maxProcessCpuPct: i,
    truncated: a
  };
}
var Fwe,
  FL,
  $ut = g({
    "processTreeSanitizer.js"() {
      "use strict";

      p(), Fwe = 1024, FL = 64;
    }
  }),
  Wwe,
  jut = g({
    "networkBandwidthSource.js"() {
      "use strict";

      p(), Wwe = class {
        async sampleCumulativeBytes() {
          return new Map();
        }
        dispose() {}
      };
    }
  });
import { execFile as Hut } from "child_process";
var Bwe,
  Gwe,
  Vwe,
  $we,
  qut = g({
    "nettopNetworkBandwidthSource.js"() {
      "use strict";

      p(), Bwe = "/usr/bin/nettop", Gwe = 12e3, Vwe = 8 * 1024 * 1024, $we = class {
        constructor(e) {
          this.logService = e, this.warnedFailure = !1;
        }
        async sampleCumulativeBytes(e) {
          if (process.platform !== "darwin") return new Map();
          let t;
          try {
            t = await this.runNettop();
          } catch (n) {
            return this.warnedFailure || (this.warnedFailure = !0, this.logService.warn("[NettopNetworkBandwidthSource] nettop unavailable; network bandwidth will be omitted:", n)), new Map();
          }
          return this.parse(t);
        }
        dispose() {}
        runNettop() {
          return new Promise((e, t) => {
            Hut(Bwe, ["-P", "-x", "-L", "1", "-J", "bytes_in,bytes_out,re-tx"], {
              timeout: Gwe,
              maxBuffer: Vwe,
              encoding: "utf8"
            }, (n, r) => {
              if (n) {
                t(n);
                return;
              }
              e(r);
            });
          });
        }
        parse(e) {
          const t = new Map(),
            n = e.split(`
`).filter(o => o.trim().length > 0);
          if (n.length < 2) return t;
          const r = n[0].split(",").map(o => o.trim()),
            s = r.indexOf("bytes_in"),
            i = r.indexOf("bytes_out"),
            a = r.indexOf("re-tx");
          if (s === -1 || i === -1) return t;
          for (let o = 1; o < n.length; o++) {
            const l = n[o].split(","),
              d = this.extractPid(l);
            if (d === void 0) continue;
            const u = this.parseNumber(l[s]),
              m = this.parseNumber(l[i]),
              f = a === -1 ? 0 : this.parseNumber(l[a]);
            if (u === void 0 || m === void 0) continue;
            const v = t.get(d);
            t.set(d, {
              rxBytes: (v?.rxBytes ?? 0) + u,
              txBytes: (v?.txBytes ?? 0) + m,
              reTxBytes: (v?.reTxBytes ?? 0) + (f ?? 0)
            });
          }
          return t;
        }
        extractPid(e) {
          for (const t of e) {
            const n = /\.(\d+)$/.exec(t.trim());
            if (n) {
              const r = Number(n[1]);
              if (Number.isInteger(r) && r > 0) return r;
            }
          }
        }
        parseNumber(e) {
          if (e === void 0) return;
          const t = Number(e.trim());
          return Number.isFinite(t) ? t : void 0;
        }
      };
    }
  });
import { createRequire as Kut } from "node:module";
import { execFile as jwe } from "child_process";
import { promises as VE, readFileSync as Hwe } from "fs";
import { freemem as zut, totalmem as Yut, cpus as qwe } from "os";