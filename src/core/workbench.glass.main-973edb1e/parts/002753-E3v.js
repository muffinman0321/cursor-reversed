function E3v() {
  const t = Bic(7),
    n = !!Qe(cs).isGlass,
    i = _l("desktop_bridge"),
    r = n ? "constrained" : "fluid";
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Uic(Cg, {
    children: [ddt(g9w, {}), Rl.localMode ? ddt(Ys.Root, {
      accessibleLabel: "Local agent runtime",
      children: ddt(T3v, {
        description: "Run Private Inference in a separate local process to isolate it from remote workspace activity. Reload Cursor after changing this setting.",
        id: "dedicated-local-agent-runtime",
        label: "Dedicated Agent Runtime",
        settingKey: "useDedicatedLocalAgentRuntimeHost"
      })
    }) : null]
  }), t[0] = s) : s = t[0];
  let o;
  t[1] !== i ? (o = i ? ddt(Cg, {
    title: "Desktop Bridge",
    children: ddt(Ys.Root, {
      accessibleLabel: "Desktop Bridge",
      children: ddt(T3v, {
        description: Uic(b9w, {
          children: ["Enable the ", ddt("code", {
            className: "glass-mpsg8l",
            children: "cursor desktop"
          }), " CLI command, which lists and sends messages to agent threads open in this desktop app. Restart Cursor after changing this setting."]
        }),
        label: "Allow CLI to access desktop agents",
        settingKey: "desktopBridgeUserEnabled"
      })
    })
  }) : null, t[1] = i, t[2] = o) : o = t[2];
  let a;
  return t[3] !== n || t[4] !== r || t[5] !== o ? (a = Uic(rK, {
    legacyScrollGutter: n,
    title: "Beta",
    width: r,
    children: [s, o]
  }), t[3] = n, t[4] = r, t[5] = o, t[6] = a) : a = t[6], a;
}
var I3v = L({
  "beta-config.react.js"() {
    "use strict";

    E(), Rt(), ym(), VJ(), wu(), _9w(), qye(), ao(), pN(), Nc(), er();
  }
});
function S9w() {
  const {
    isLoading: t,
    settings: e
  } = POf();
  return {
    browserFeaturesVerdict: t ? "loading" : e.browserFeaturesVerdict,
    isAdminControlled: e.isAdminControlled,
    playwrightProtection: e.playwrightProtection
  };
}
function k9w() {
  return zl(x3v, S9w);
}
var x3v,
  w9w = L({
    "use-autorun-browser-settings.react.js"() {
      "use strict";

      E(), x$(), p5(), x3v = Object.freeze({});
    }
  });
import { c as A3v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hdt, jsxs as C9w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R3v(t, e) {
  const n = A3v(6),
    i = ji(t, yi),
    r = qO(i, e);
  let s;
  n[0] !== e || n[1] !== i ? (s = c => {
    gg(i, e, c);
  }, n[0] = e, n[1] = i, n[2] = s) : s = n[2];
  const o = s,
    a = r ?? M3v[e];
  let l;
  return n[3] !== o || n[4] !== a ? (l = [a, o], n[3] = o, n[4] = a, n[5] = l) : l = n[5], l;
}
function T9w(t) {
  const e = A3v(38),
    {
      settingsWorkspace: n
    } = t,
    i = Qe(Zr),
    r = ji(n, cs),
    s = ji(n, Iw),
    o = Qe(ia),
    a = zl(o, E9w),
    l = r.isGlass === !0,
    {
      browserFeaturesVerdict: c,
      isAdminControlled: u,
      playwrightProtection: d
    } = k9w();
  let h;
  e[0] !== c || e[1] !== a ? (h = Mo0({
    verdict: c,
    storedMode: mze(a)
  }), e[0] = c, e[1] = a, e[2] = h) : h = e[2];
  const p = h,
    f = p.displayedMode;
  let g;
  e[3] !== o ? (g = W => {
    o.setApplicationUserPersistentStorage("browserChipManuallyDisabled", !1), o.setApplicationUserPersistentStorage("lastBrowserConnectionMode", W);
  }, e[3] = o, e[4] = g) : g = e[4];
  const _ = g;
  let b;
  e[5] !== i || e[6] !== f || e[7] !== s || e[8] !== _ ? (b = W => {
    if (W !== null) {
      if (W !== f) {
        if (W === "editor") try {
          i.trackEvent("browser.browserTabClick");
        } catch {}
        _(W);
      }
      s.refreshMcpProviderCaches();
    }
  }, e[5] = i, e[6] = f, e[7] = s, e[8] = _, e[9] = b) : b = e[9];
  const y = b;
  let S;
  e[10] !== u || e[11] !== o ? (S = W => {
    u || o.setApplicationUserPersistentStorage("composerState", z => ({
      ...z,
      playwrightProtection: W,
      userManuallyChangedPlaywrightProtection: !0
    }));
  }, e[10] = u, e[11] = o, e[12] = S) : S = e[12];
  const k = S,
    [w, T] = R3v(n, "autoOpenLocalhostUrls"),
    [I, A] = R3v(n, "glassOpenWebLinksInBrowser");
  let P;
  e[13] !== f || e[14] !== y || e[15] !== p.pickerDisabled ? (P = hdt(F1, {
    "aria-label": "Browser Mode",
    disabled: p.pickerDisabled,
    onValueChange: y,
    options: P3v,
    placement: "bottom-end",
    value: f
  }), e[13] = f, e[14] = y, e[15] = p.pickerDisabled, e[16] = P) : P = e[16];
  let M;
  e[17] !== P || e[18] !== p.statusText ? (M = hdt(Ys.Entry, {
    description: p.statusText,
    id: Xvl,
    label: Ume.automation,
    children: P
  }), e[17] = P, e[18] = p.statusText, e[19] = M) : M = e[19];
  const N = `${Ume.protectionDescription}${u ? " (controlled by admin)" : ""}`;
  let O;
  e[20] !== k || e[21] !== d ? (O = hdt(Tv, {
    checked: d,
    onCheckedChange: k
  }), e[20] = k, e[21] = d, e[22] = O) : O = e[22];
  let U;
  e[23] !== N || e[24] !== O ? (U = hdt(Ys.Entry, {
    description: N,
    id: Jvl,
    label: Ume.protection,
    children: O
  }), e[23] = N, e[24] = O, e[25] = U) : U = e[25];
  let j;
  e[26] !== w || e[27] !== T ? (j = hdt(Ys.Entry, {
    description: "Automatically open localhost links in the Browser Tab",
    label: Ume.showLocalhostLinks,
    children: hdt(Tv, {
      checked: w,
      onCheckedChange: T
    })
  }), e[26] = w, e[27] = T, e[28] = j) : j = e[28];
  let $;
  e[29] !== I || e[30] !== l || e[31] !== A ? ($ = l ? hdt(Ys.Entry, {
    description: "Automatically open http and https links in the Browser Tab",
    label: Ume.openWebLinks,
    children: hdt(Tv, {
      checked: I,
      onCheckedChange: A
    })
  }) : null, e[29] = I, e[30] = l, e[31] = A, e[32] = $) : $ = e[32];
  let H;
  return e[33] !== j || e[34] !== $ || e[35] !== M || e[36] !== U ? (H = hdt(Cg, {
    children: C9w(Ys.Root, {
      accessibleLabel: Ume.section,
      children: [M, U, j, $]
    })
  }), e[33] = j, e[34] = $, e[35] = M, e[36] = U, e[37] = H) : H = e[37], H;
}
function E9w(t) {
  return t.applicationUserPersistentStorage.lastBrowserConnectionMode;
}
var P3v,
  M3v,
  I9w = L({
    "browser-integration-section.react.js"() {
      "use strict";

      E(), Rt(), VJ(), Ja(), wu(), pOf(), JMv(), UO(), Ss(), DV(), I2(), w9w(), ao(), Nc(), p5(), er(), P3v = [{
        value: "none",
        label: "Off"
      }, {
        value: "editor",
        label: "Browser Tab"
      }], M3v = {
        autoOpenLocalhostUrls: !0,
        glassOpenWebLinksInBrowser: !1
      };
    }
  });
function _Ds(t) {
  return D3v[t] ?? t.toUpperCase();
}
function x9w(t) {
  return Object.values(t).some(e => e !== void 0);
}
function A9w(t) {
  return t === void 0 ? "Not run" : t === null ? "Running" : t === !0 ? "Success" : t === !1 ? "Failed" : t instanceof gen ? `Warning: ${t.message}` : t instanceof Error ? `Error: ${t.message}` : String(t);
}
function R9w(t, e) {
  const n = ["Cursor Network Diagnostic Results", ""],
    i = Object.entries(t).filter(([, s]) => s instanceof Error && !(s instanceof gen)),
    r = Object.entries(t).filter(([, s]) => s instanceof gen);
  i.length > 0 && n.push(`FAILED (${i.length}): ${i.map(([s]) => _Ds(s)).join(", ")}`), r.length > 0 && n.push(`WARNINGS (${r.length}): ${r.map(([s]) => _Ds(s)).join(", ")}`), (i.length > 0 || r.length > 0) && n.push("");
  for (const [s, o] of Object.entries(t)) {
    n.push(`${_Ds(s)}: ${A9w(o)}`);
    const a = e[s] ?? [];
    a.length > 0 && (n.push("Logs:"), n.push(...a.map(l => `  ${l}`))), n.push("");
  }
  return n.join(`
`).trim();
}
var gen,
  jic,
  D3v,
  bDs,
  N3v = L({
    "network-diagnostics.helpers.js"() {
      "use strict";

      E(), gen = class extends Error {
        constructor(t) {
          super(t), this.name = "Warning";
        }
      }, jic = [{
        domain: "api2.cursor.sh",
        purpose: "API requests"
      }, {
        domain: "api3.cursor.sh",
        purpose: "Cursor Tab"
      }, {
        domain: "api4.cursor.sh",
        purpose: "Cursor Tab (regional)"
      }, {
        domain: "*.api5.cursor.sh",
        purpose: "Agent requests"
      }, {
        domain: "repo42.cursor.sh",
        purpose: "Training telemetry"
      }, {
        domain: "*.authentication.cursor.sh",
        purpose: "Authentication"
      }, {
        domain: "authenticator.cursor.sh",
        purpose: "Authentication UI (login page)"
      }, {
        domain: "marketplace.cursorapi.com",
        purpose: "Extension marketplace"
      }, {
        domain: "cursor-cdn.com",
        purpose: "Marketplace CDN"
      }, {
        domain: "downloads.cursor.com",
        purpose: "Client updates"
      }], D3v = {
        dns: "DNS",
        http2: "HTTP/2",
        tls: "SSL",
        unary: "API",
        ping: "Ping",
        stream: "Chat",
        bidi: "Agent",
        marketplace: "Marketplace",
        auth: "Authentication",
        authUI: "Authentication UI",
        cursorTab: "Cursor Tab",
        agentEndpoint: "Agent Endpoint",
        downloads: "Downloads",
        cdn: "CDN"
      }, bDs = {
        http2: void 0,
        tls: void 0,
        unary: void 0,
        ping: void 0,
        stream: void 0,
        bidi: void 0,
        marketplace: void 0,
        auth: void 0,
        authUI: void 0,
        cursorTab: void 0,
        agentEndpoint: void 0,
        downloads: void 0,
        cdn: void 0
      };
    }
  });
function a2t(t) {
  return t instanceof Error ? t : new Error(String(t));
}
async function P9w(t) {
  const {
      everythingProviderService: e
    } = t.services,
    {
      log: n,
      setResult: i
    } = t.sink;
  i("dns", null);
  const r = await e.waitForOnlyLocalProvider(w9i);
  let s = !0;
  for (const o of ["nodejs", "system"]) for (let a = 0; a < 4; a++) {
    const l = await r.runCommand(uxn.DNSLookup, {
      source: o
    });
    if (a === 0 && l?.servers && (n("dns", `Host: ${l.host}`), n("dns", `Servers: ${l.servers}`)), l === void 0) s = new Error("No response"), n("dns", `Error: ${s}`);else if (l?.error) s = new Error(l.error), n("dns", `Error: ${s}`);else {
      const c = l.duration;
      n("dns", `Resolved to ${l.address} in ${c}ms`), c > 1500 && (s = new Error(`DNS lookup took ${c}ms`));
    }
  }
  n("dns", `Result: ${s}`), i("dns", s);
}
async function M9w(t) {
  const {
      everythingProviderService: e
    } = t.services,
    {
      log: n,
      setResult: i
    } = t.sink;
  i("http2", null);
  const r = await e.waitForOnlyLocalProvider(w9i),
    s = Date.now();
  n("http2", "Start");
  const o = await r.runCommand(uxn.Http2Ping, {});
  if (o?.error) {
    n("http2", `Host: ${o.host}`), n("http2", `Error: ${o.error}`), i("http2", new Error(o.error));
    return;
  }
  if (o) {
    n("http2", `Host: ${o.host}`), n("http2", `Protocol: ${o.protocol}`);
    const a = o.protocol === "h2" ? !0 : new Error(`Unexpected protocol: ${o.protocol}`);
    n("http2", `Result: ${a} in ${Date.now() - s}ms`), i("http2", a);
  } else i("http2", new Error("No response"));
}
async function D9w(t) {
  const {
      everythingProviderService: e
    } = t.services,
    {
      log: n,
      setResult: i
    } = t.sink;
  i("tls", null);
  const r = await e.waitForOnlyLocalProvider(w9i),
    s = Date.now();
  n("tls", "Start");
  const o = await r.runCommand(uxn.InspectTLSInfo, {});
  if (o === void 0) {
    i("tls", new Error("No response"));
    return;
  }
  if (o?.error) {
    n("tls", `Error: ${o.error} in ${Date.now() - s}ms`), i("tls", new Error(o.error));
    return;
  }
  n("tls", `URL: ${o.url}`), n("tls", `Status: ${o.status}`), n("tls", `IP: ${o.ip}`), n("tls", `Issuer: ${o.issuer}`), n("tls", `Name: ${o.name}`), n("tls", `AltName: ${o.altName}`), n("tls", `DNS Time: ${o.dns_time}ms`), n("tls", `Connect Time: ${o.connect_time}ms`), n("tls", `TLS Time: ${o.tls_time}ms`);
  const a = o.issuer.toString(),
    l = a.includes("Google Trust Services") || a.includes("Amazon RSA") ? !0 : new gen(`Encrypted traffic is being intercepted by unrecognized certificate: ${o.issuer}`);
  n("tls", `Result: ${l} in ${Date.now() - s}ms`), i("tls", l);
}
async function N9w(t, e) {
  const {
      configurationService: n,
      productService: i
    } = t.services,
    {
      log: r,
      setResult: s
    } = t.sink;
  try {
    let o = n.getValue(NDn);
    o || (o = i.extensionsGallery?.serviceUrl ?? L3v);
    const a = new URL(o);
    a.pathname = "/";
    const l = Date.now();
    r("marketplace", `Host: ${a.host}`);
    const c = await fetch(a.toString(), {
      signal: e
    });
    if (r("marketplace", `Response in ${Date.now() - l}ms`), r("marketplace", `Response: ${c.status} ${c.statusText}`), r("marketplace", `Response Type: ${c.type}`), r("marketplace", `Server: ${c.headers.get("server")}`), r("marketplace", `Result: ${c.ok ? "OK" : "ERROR"} in ${Date.now() - l}ms`), c.ok) {
      s("marketplace", !0);
      return;
    }
    s("marketplace", new Error(`Invalid response: HTTP ${c.status} ${c.statusText}${c.headers.has("server") ? ` via ${c.headers.get("server")}` : ""}${c.type === "cors" ? " during CORS" : ""}`));
  } catch (o) {
    r("marketplace", `Error: ${o}`), s("marketplace", a2t(o));
  }
}
async function L9w(t, e) {
  const {
      log: n,
      setResult: i
    } = t.sink,
    r = await t.services.aiService.healthClient();
  i("unary", null);
  try {
    n("unary", "Start");
    const o = (await r.unary({}, {
      signal: e
    })).payload === "ok" ? !0 : new Error("Invalid response");
    n("unary", `Result: ${o}`), i("unary", o);
  } catch (s) {
    n("unary", `Error: ${s}`), i("unary", a2t(s));
  }
}
async function O9w(t, e) {
  const {
      log: n,
      setResult: i
    } = t.sink,
    r = await t.services.aiService.healthClient();
  i("ping", null);
  try {
    let s = 0;
    const o = [];
    let a = Date.now();
    for (let u = 0; u < 5; u++) {
      n("ping", `Sending ping ${u + 1}`);
      const d = await r.ping({
        payload: "ping"
      }, {
        signal: e
      });
      d.payload === "ping" && s++;
      const h = Date.now() - a;
      n("ping", `Response: '${d.payload}' in ${h}ms`), o.push(h), a = Date.now();
    }
    const l = o[o.length - 1],
      c = s >= 5 ? l < 1e3 ? !0 : new Error(`Response took ${l}ms`) : new Error(`Incomplete response (${s}/${o.length} valid chunks)`);
    n("ping", `Result: ${c}`), i("ping", c);
  } catch (s) {
    n("ping", `Error: ${s}`), i("ping", a2t(s));
  }
}
async function F9w(t, e) {
  const {
      log: n,
      setResult: i
    } = t.sink,
    r = await t.services.aiService.healthClient();
  i("stream", null);
  try {
    const s = t.disableHttp2 ? "streamSSE" : "stream";
    n("stream", `Starting ${s}`);
    const o = await r[s]({
      payload: "foo"
    }, {
      signal: e
    });
    let a = 0;
    const l = [];
    let c = Date.now();
    for await (const d of o) {
      if (d.payload === "foo") a++;else throw new Error(`unexpected payload: ${JSON.stringify(d)}`);
      const h = Date.now() - c;
      n("stream", `Response: '${d.payload}' in ${h}ms`), l.push(h), c = Date.now();
    }
    const u = a < 5 ? new Error(`Incomplete response (${a}/${l.length} valid chunks)`) : l[0] > 2e3 ? new Error("Streaming responses are being buffered by a proxy in your network environment") : !0;
    n("stream", `Result: ${u}`), i("stream", u);
  } catch (s) {
    n("stream", `Error: ${s}`), i("stream", a2t(s));
  }
}
async function B9w(t, e) {
  const {
      log: n,
      setResult: i
    } = t.sink,
    r = await t.services.aiService.healthClient();
  i("bidi", null);
  try {
    n("bidi", "Starting stream");
    const s = new mPe(8e3),
      o = await r.streamBidi(s, {
        signal: e
      });
    let a = 0;
    const l = [];
    let c = Date.now();
    n("bidi", "Pushing first message"), s.push({
      payload: "foo"
    });
    for await (const d of o) {
      d.payload === "foo" && a++;
      const h = Date.now() - c;
      if (n("bidi", `Response: '${d.payload}' in ${h}ms`), l.push(h), c = Date.now(), a > 4) {
        s.end();
        break;
      }
      await new Promise(p => setTimeout(p, 500)), n("bidi", "Pushing next message"), s.push({
        payload: "foo"
      });
    }
    const u = a === 0 || l.length === 0 || a > 1 && a < 5 ? new Error(`Incomplete response (${a}/${l.length} valid chunks)`) : a === 1 || l[0] > 2e3 ? new Error(t.disableHttp2 ? "HTTP/1.1 SSE responses are being buffered by a proxy in your network environment" : "Bidirectional streaming is not supported by the http2 proxy in your network environment") : !0;
    n("bidi", `Result: ${u}`), i("bidi", u);
  } catch (s) {
    n("bidi", `Error: ${s}`), i("bidi", a2t(s));
  }
}
async function $ic(t, e, n, i) {
  const {
    log: r,
    setResult: s
  } = t.sink;
  s(e, null);
  try {
    const o = new URL(n),
      a = Date.now();
    r(e, `Host: ${o.host}`);
    const l = await fetch(o.toString(), {
        method: "GET",
        redirect: "follow",
        signal: i
      }),
      c = Date.now() - a;
    if (r(e, `Response: ${l.status} ${l.statusText} in ${c}ms`), l.status < 500) {
      s(e, !0);
      return;
    }
    s(e, new Error(`HTTP ${l.status} ${l.statusText}`));
  } catch (o) {
    r(e, `Error: ${o}`), s(e, a2t(o));
  }
}
async function Hic(t, e, n) {
  const {
      everythingProviderService: i
    } = t.services,
    {
      log: r,
      setResult: s
    } = t.sink;
  s(e, null);
  try {
    const o = await i.waitForOnlyLocalProvider(w9i);
    r(e, `DNS lookup: ${n}`);
    const a = await o.runCommand(uxn.DNSLookup, {
      source: "nodejs",
      hostname: n
    });
    if (a === void 0) {
      r(e, "Error: No response"), s(e, new Error("No response from DNS lookup"));
      return;
    }
    if (a.error) {
      r(e, `Error: ${a.error}`), s(e, new Error(a.error));
      return;
    }
    r(e, `Resolved ${n} to ${a.address} in ${a.duration}ms`), s(e, !0);
  } catch (o) {
    r(e, `Error: ${o}`), s(e, a2t(o));
  }
}
async function Vye(t, e, n) {
  const i = new AbortController();
  let r = !1,
    s = !1;
  const o = {
      log: (l, c) => {
        s || t.sink.log(l, c);
      },
      setResult: (l, c) => {
        s || (l === e && (r = c !== null), t.sink.setResult(l, c));
      }
    },
    a = l => {
      s || r || (o.log(e, `Error: ${l}`), o.setResult(e, a2t(l)));
    };
  try {
    if ((await Xd(n({
      ...t,
      sink: o
    }, i.signal).then(() => !0, c => (a(c), !0)), Wic)) === void 0 && (s = !0, i.abort(), !r)) {
      const c = Wic / 1e3;
      t.sink.log(e, `Result: no response after ${c}s`), t.sink.setResult(e, new Error(`No response after ${c}s`));
    }
  } catch (l) {
    a(l);
  }
}
async function U9w(t) {
  await Promise.allSettled([Vye(t, "dns", e => P9w(e)), t.disableHttp2 ? Promise.resolve() : Vye(t, "http2", e => M9w(e)), Vye(t, "tls", e => D9w(e)), Vye(t, "marketplace", N9w), Vye(t, "unary", L9w), Vye(t, "ping", O9w), Vye(t, "stream", F9w), Vye(t, "bidi", B9w), Vye(t, "auth", (e, n) => $ic(e, "auth", "https://prod.authentication.cursor.sh", n)), Vye(t, "authUI", e => Hic(e, "authUI", "authenticator.cursor.sh")), Vye(t, "cursorTab", e => Hic(e, "cursorTab", "api3.cursor.sh")), Vye(t, "agentEndpoint", e => Hic(e, "agentEndpoint", "agent.api5.cursor.sh")), Vye(t, "downloads", (e, n) => $ic(e, "downloads", "https://downloads.cursor.com", n)), Vye(t, "cdn", (e, n) => $ic(e, "cdn", "https://cursor-cdn.com", n))]);
}
var w9i,
  L3v,
  Wic,
  j9w = L({
    "network-diagnostics.runner.js"() {
      "use strict";

      E(), Kg(), Xn(), qxt(), Hm(), N3v(), w9i = 5e3, L3v = "https://marketplace.cursorapi.com", Wic = 6e4;
    }
  });
import { c as Gic } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as C9i } from "./react-runtime/react/esm-index-production.js";
import { jsx as kL, jsxs as tYe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $9w(t) {
  const e = Gic(5),
    {
      value: n
    } = t;
  if (n === null) {
    let r;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = kL($t, {
      color: "secondary",
      modifier: "spin",
      name: "loading"
    }), e[0] = r) : r = e[0], r;
  }
  if (n === !0) {
    let r;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = kL($t, {
      color: "green",
      name: "check"
    }), e[1] = r) : r = e[1], r;
  }
  if (n instanceof gen) {
    let r;
    return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = kL($t, {
      color: "yellow",
      name: "check"
    }), e[2] = r) : r = e[2], r;
  }
  if (n === !1 || n instanceof Error) {
    let r;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (r = kL($t, {
      color: "red",
      name: "x"
    }), e[3] = r) : r = e[3], r;
  }
  let i;
  return e[4] === Symbol.for("react.memo_cache_sentinel") ? (i = kL($t, {
    color: "tertiary",
    name: "circle",
    size: "xs"
  }), e[4] = i) : i = e[4], i;
}
function H9w(t) {
  const e = Gic(20),
    {
      checkKey: n,
      logs: i,
      showLogs: r,
      value: s
    } = t;
  let o;
  e[0] !== s ? (o = kL("span", {
    className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-lup9mm glass-l56j7k glass-1kky2od",
    children: kL($9w, {
      value: s
    })
  }), e[0] = s, e[1] = o) : o = e[1];
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-1wm8ruf glass-1yl5bsf glass-spwq11"
    },
    1: {
      className: "glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-4b2ntj"
    }
  }, e[2] = a) : a = e[2];
  const l = a[(s === void 0) << 0];
  let c;
  e[3] !== n ? (c = _Ds(n), e[3] = n, e[4] = c) : c = e[4];
  let u;
  e[5] !== l || e[6] !== c ? (u = kL("span", {
    ...l,
    children: c
  }), e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  let d;
  e[8] !== s ? (d = s instanceof gen ? kL("div", {
    className: "glass-1izesbo glass-1wm8ruf glass-spwq11",
    children: s.message
  }) : s instanceof Error ? kL("div", {
    className: "glass-1jh5svw glass-1wm8ruf glass-spwq11",
    children: s.message
  }) : null, e[8] = s, e[9] = d) : d = e[9];
  let h;
  e[10] !== i || e[11] !== r ? (h = r && i.length > 0 ? kL(Uf, {
    direction: "vertical",
    maxHeight: 200,
    rootStyle: B3v.diagnosticLogs,
    children: kL("div", {
      className: "glass-19aaqeu glass-1ed109x glass-mpsg8l glass-1wm8ruf glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-1hx0egp glass-126k92a glass-13faqbe",
      children: i.join(`
`)
    })
  }) : null, e[10] = i, e[11] = r, e[12] = h) : h = e[12];
  let p;
  e[13] !== u || e[14] !== d || e[15] !== h ? (p = tYe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-11twubx glass-euugli",
    children: [u, d, h]
  }), e[13] = u, e[14] = d, e[15] = h, e[16] = p) : p = e[16];
  let f;
  return e[17] !== o || e[18] !== p ? (f = tYe("div", {
    className: "glass-1cy8zhl glass-78zum5 glass-ehausa glass-1t8xvyj glass-14ndyrl glass-usxwy5 glass-1e7ydrk",
    children: [o, p]
  }), e[17] = o, e[18] = p, e[19] = f) : f = e[19], f;
}
function W9w(t) {
  const e = Gic(57),
    {
      settingsWorkspace: n
    } = t,
    i = ji(n, Ql),
    r = Qe(Wf),
    s = ji(n, fi),
    o = Qe(vX),
    a = Qe(_c),
    [l, c] = Eic(n, dxn, !1),
    [u, d] = Eic(n, rJa, !1),
    [h, p] = C9i(!1),
    [f, g] = C9i(!1),
    [_, b] = Yie(qic),
    [y, S] = Yie(qic),
    [k, w] = C9i(!1),
    [T, I] = C9i(bDs);
  let A;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = {}, e[0] = A) : A = e[0];
  const [P, M] = C9i(A);
  let N;
  e[1] !== T ? (N = x9w(T), e[1] = T, e[2] = N) : N = e[2];
  const O = N,
    U = l ? u ? "http1.0" : "http1.1" : "http2";
  let j;
  e[3] !== d || e[4] !== c ? (j = fe => {
    e: switch (fe) {
      case "http2":
        {
          c(!1), d(!1);
          break e;
        }
      case "http1.1":
        {
          c(!0), d(!1);
          break e;
        }
      case "http1.0":
        c(!0), d(!0);
    }
  }, e[3] = d, e[4] = c, e[5] = j) : j = e[5];
  const $ = j;
  let H;
  e[6] !== r || e[7] !== b ? (H = () => {
    r.writeText(jic.map(K9w).join(`
`)).then(b);
  }, e[6] = r, e[7] = b, e[8] = H) : H = e[8];
  const W = H;
  let z;
  e[9] !== r || e[10] !== P || e[11] !== T || e[12] !== S ? (z = () => {
    r.writeText(R9w(T, P)).then(S);
  }, e[9] = r, e[10] = P, e[11] = T, e[12] = S, e[13] = z) : z = e[13];
  const K = z;
  let G;
  e[14] !== i || e[15] !== s || e[16] !== l || e[17] !== o || e[18] !== a ? (G = () => {
    I({
      dns: void 0,
      ...(l ? F3v : bDs)
    }), M({}), w(!0), U9w({
      disableHttp2: l,
      services: {
        aiService: i,
        configurationService: s,
        everythingProviderService: o,
        productService: a
      },
      sink: {
        log: (fe, be) => {
          console.log(`NetworkDiagnostics[${fe}]: ${be}`);
          const ge = `[${new Date().toISOString()}] ${be}`;
          M(_e => ({
            ..._e,
            [fe]: [...(_e[fe] ?? []), ge]
          }));
        },
        setResult: (fe, be) => {
          I(ge => ({
            ...ge,
            [fe]: be
          }));
        }
      }
    }).catch(V9w).finally(() => {
      w(!1);
    });
  }, e[14] = i, e[15] = s, e[16] = l, e[17] = o, e[18] = a, e[19] = G) : G = e[19];
  const Y = G;
  let Q;
  e[20] !== $ || e[21] !== U ? (Q = kL(Ys.Root, {
    accessibleLabel: "Network protocol",
    children: kL(Ys.Entry, {
      description: "HTTP/2 is recommended for low-latency streaming. In some corporate proxy and VPN environments, the compatibility mode may need to be lowered.",
      label: "HTTP Compatibility Mode",
      children: kL(F1, {
        "aria-label": "HTTP Compatibility Mode",
        onValueChange: $,
        options: O3v,
        placement: "bottom-end",
        value: U
      })
    })
  }), e[20] = $, e[21] = U, e[22] = Q) : Q = e[22];
  const X = _ ? "Copied" : "Copy Domains";
  let ee;
  e[23] !== W || e[24] !== X ? (ee = kL(Fn, {
    onClick: W,
    size: "sm",
    variant: "ghost",
    children: X
  }), e[23] = W, e[24] = X, e[25] = ee) : ee = e[25];
  let te;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (te = () => p(z9w), e[26] = te) : te = e[26];
  const ie = h ? "Hide" : "Show";
  let re;
  e[27] !== ie ? (re = kL(Fn, {
    onClick: te,
    size: "sm",
    variant: "ghost",
    children: ie
  }), e[27] = ie, e[28] = re) : re = e[28];
  let se;
  e[29] !== re || e[30] !== ee ? (se = tYe(Ys.Entry, {
    description: "These domains must be accessible for Cursor to function. Add them to your firewall or proxy allowlist.",
    label: "Required Domains",
    children: [ee, re]
  }), e[29] = re, e[30] = ee, e[31] = se) : se = e[31];
  let oe;
  e[32] !== h ? (oe = h ? kL(Ys.Preview, {
    children: kL("div", {
      className: "glass-78zum5 glass-dt5ytf glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e",
      children: jic.map(q9w)
    })
  }) : null, e[32] = h, e[33] = oe) : oe = e[33];
  let le;
  e[34] !== se || e[35] !== oe ? (le = tYe(Ys.Root, {
    accessibleLabel: "Required domains",
    children: [se, oe]
  }), e[34] = se, e[35] = oe, e[36] = le) : le = e[36];
  const ce = k ? "Running Diagnostic" : "Run Diagnostic";
  let ae;
  e[37] !== k ? (ae = k ? kL($t, {
    color: "secondary",
    modifier: "spin",
    name: "loading"
  }) : null, e[37] = k, e[38] = ae) : ae = e[38];
  let de;
  e[39] !== Y || e[40] !== ce || e[41] !== ae ? (de = kL(Ys.Entry, {
    description: "Check network connectivity to all Cursor services",
    label: "Network Diagnostics",
    children: tYe(Fn, {
      onClick: Y,
      size: "sm",
      variant: "ghost",
      children: [ce, ae]
    })
  }), e[39] = Y, e[40] = ce, e[41] = ae, e[42] = de) : de = e[42];
  let ue;
  e[43] !== y || e[44] !== K || e[45] !== P || e[46] !== T || e[47] !== f || e[48] !== O ? (ue = O ? kL(Ys.Preview, {
    children: tYe("div", {
      className: "glass-1qjc9v5 glass-78zum5 glass-dt5ytf glass-1oot3zn glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e",
      children: [kL("div", {
        className: "glass-78zum5 glass-dt5ytf",
        children: Object.entries(T).map(fe => {
          const [be, ge] = fe;
          return kL(H9w, {
            checkKey: be,
            logs: P[be] ?? [],
            showLogs: f,
            value: ge
          }, be);
        })
      }), tYe("div", {
        className: "glass-kh2ocl glass-1aeic0j glass-13fuv20 glass-178xt8z glass-78zum5 glass-1a02dak glass-ehausa glass-13a6bvl glass-1t8xvyj glass-usxwy5",
        children: [kL(Cs, {
          content: y ? "Copied" : "Copy results",
          children: kL(s2e, {
            "aria-label": y ? "Copied" : "Copy results",
            icon: "copy",
            onPressedChange: fe => {
              fe && K();
            },
            pressed: y,
            pressedIcon: "check",
            size: "sm"
          })
        }), kL(Fn, {
          onClick: () => g(G9w),
          size: "sm",
          variant: "ghost",
          children: f ? "Hide Logs" : "Show Logs"
        })]
      })]
    })
  }) : null, e[43] = y, e[44] = K, e[45] = P, e[46] = T, e[47] = f, e[48] = O, e[49] = ue) : ue = e[49];
  let pe;
  e[50] !== de || e[51] !== ue ? (pe = tYe(Ys.Root, {
    accessibleLabel: "Network diagnostics",
    children: [de, ue]
  }), e[50] = de, e[51] = ue, e[52] = pe) : pe = e[52];
  let me;
  return e[53] !== le || e[54] !== pe || e[55] !== Q ? (me = tYe(Cg, {
    title: "Network",
    children: [Q, le, pe]
  }), e[53] = le, e[54] = pe, e[55] = Q, e[56] = me) : me = e[56], me;
}
function G9w(t) {
  return !t;
}
function q9w(t) {
  return tYe("div", {
    className: "glass-6s0dn4 glass-17fyfba glass-1q0q8m5 glass-so031l glass-1t1lzn6 glass-78zum5 glass-1oot3zn glass-uve7l6 glass-14ndyrl glass-1rgtt3y glass-1e7ydrk",
    children: [kL("span", {
      className: "glass-1wd3ewq glass-2lah0s glass-mpsg8l glass-1wm8ruf glass-1yl5bsf glass-spwq11 glass-d98ffb",
      children: t.domain
    }), kL("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: t.purpose
    })]
  }, t.domain);
}
function z9w(t) {
  return !t;
}
function V9w(t) {
  console.error("NetworkDiagnostics: run failed", t);
}
function K9w(t) {
  return t.domain;
}
var qic,
  O3v,
  Y9w,
  F3v,
  B3v,
  X9w = L({
    "network-settings-section.react.js"() {
      "use strict";

      E(), Rt(), Kae(), Hm(), jc(), N3v(), j9w(), au(), $De(), Nc(), NOi(), M_(), ur(), qic = 2e3, O3v = [{
        value: "http2",
        label: "HTTP/2"
      }, {
        value: "http1.1",
        label: "HTTP/1.1"
      }, {
        value: "http1.0",
        label: "HTTP/1.0"
      }], {
        http2: Y9w,
        ...F3v
      } = bDs, B3v = {
        diagnosticLogs: {
          kLZC3w: "glass-1aeic0j",
          kPef9Z: "glass-13fuv20",
          kEafiO: "glass-178xt8z",
          kBCPoo: "glass-5q6521",
          k8ry5P: "glass-18b5jzi",
          ke9TFa: "glass-1lun4ml",
          kL6WhQ: "glass-17fyfba",
          kfdmCh: "glass-1q0q8m5",
          kt9PQ7: "glass-so031l",
          kGJrpR: "glass-4n2izg",
          kVhnKS: "glass-1t7ytsu",
          k2ei4v: "glass-pilrb4",
          kaIpWk: "glass-1e1y6u3",
          keoZOQ: "glass-1om1abp",
          $$css: !0
        }
      };
    }
  });
import { c as Q9w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as U3v, jsxs as Z9w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function j3v(t) {
  const e = Q9w(2),
    {
      settingsWorkspace: n
    } = t;
  let i;
  return e[0] !== n ? (i = Z9w(rK, {
    title: u6n.browser,
    children: [U3v(T9w, {
      settingsWorkspace: n
    }), U3v(W9w, {
      settingsWorkspace: n
    })]
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var $3v = L({
    "browser-and-network-config.react.js"() {
      "use strict";

      E(), oEe(), I9w(), X9w(), qye();
    }
  }),
  H3v,
  J9w = L({
    "solidDevToolsStorageKey.js"() {
      "use strict";

      E(), H3v = "solid-devtools-enabled";
    }
  });
function eBw(t) {
  return t.cliOptOut === !0 ? !1 : t.cliOptIn === !0 ? !0 : t.smokeTestDriver === !0 ? !1 : t.argvOptIn !== void 0 ? t.argvOptIn : t.internalBuild && !t.isDevBuild;
}
function tBw(t) {
  if (t === void 0) return;
  const e = VT(t);
  if (typeof e != "object" || e === null || Array.isArray(e)) return;
  const n = e[zic];
  return typeof n == "boolean" ? n : void 0;
}
var zic,
  nBw = L({
    "reactDevToolsOptIn.js"() {
      "use strict";

      E(), PM(), zic = "enable-react-devtools";
    }
  }),
  Vic,
  yDs,
  W3v = L({
    "reactDevToolsService.js"() {
      "use strict";

      E(), za(), HTt(), Qc(), hb(), nBw(), fs(), Un(), kt(), Xi(), au(), bd(), Vic = gl("reactDevToolsService"), yDs = class {
        constructor(t, e, n, i, r) {
          this._environmentService = t, this._fileService = e, this._hostService = n, this._logService = i, this._productService = r, this._enabledOnLaunch = Sc(this, void 0), this.enabledOnLaunch = this._enabledOnLaunch, this._readArgvJson().then(s => {
            this._enabledOnLaunch.set(eBw({
              isDevBuild: !this._environmentService.isBuilt,
              internalBuild: this._productService.internalBuild === !0,
              cliOptIn: void 0,
              argvOptIn: tBw(s)
            }), void 0);
          }, s => {
            this._logService.error("[React DevTools] could not read argv.json", s);
          });
        }
        async setEnabledAndRestart(t) {
          const e = (await this._readArgvJson()) ?? "{}",
            n = Ape(e, [zic], t, {
              insertSpaces: !1,
              tabSize: 4,
              eol: `
`
            });
          await this._fileService.writeFile(this._environmentService.argvResource, Ar.fromString(UEi(e, n))), this._enabledOnLaunch.set(t, void 0), await this._hostService.restart();
        }
        async _readArgvJson() {
          try {
            return (await this._fileService.readFile(this._environmentService.argvResource)).value.toString();
          } catch (t) {
            if (t instanceof vA && t.fileOperationResult === 1) return;
            throw t;
          }
        }
      }, yDs = Ae([F(0, oy), F(1, Vr), F(2, Ec), F(3, Ni), F(4, _c)], yDs), Cn(Vic, yDs, 1, 1);
    }
  });
import { c as iBw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rBw } from "./react-runtime/react/esm-index-production.js";
function Kye(t, e) {
  const n = Qe(yi);
  return G3v(n, t, e);
}
function G3v(t, e, n) {
  const i = iBw(15);
  let r;
  i[0] !== e ? (r = rwi(e), i[0] = e, i[1] = r) : r = i[1];
  const s = r;
  let o;
  i[2] !== s || i[3] !== t ? (o = h => {
    const p = new Pt();
    for (const f of q3v) p.add(t.onDidChangeValue(f, s, p)(h));
    return () => p.dispose();
  }, i[2] = s, i[3] = t, i[4] = o) : o = i[4];
  let a;
  i[5] !== n || i[6] !== e || i[7] !== t ? (a = () => Lh(t, e, n), i[5] = n, i[6] = e, i[7] = t, i[8] = a) : a = i[8];
  const l = VO(o, a);
  let c;
  i[9] !== e || i[10] !== t ? (c = () => h => {
    gg(t, e, h);
  }, i[9] = e, i[10] = t, i[11] = c) : c = i[11];
  const [u] = rBw(c);
  let d;
  return i[12] !== u || i[13] !== l ? (d = [l, u], i[12] = u, i[13] = l, i[14] = d) : d = i[14], d;
}
var q3v,
  ven = L({
    "use-application-setting.react.js"() {
      "use strict";

      E(), Ve(), wu(), YG(), Nc(), er(), q3v = [-1, 0, 1];
    }
  });
function sBw() {
  return Rl.developmentTooling || Rl.enableEmbeddingsModelToggle || Rl.enableCPPControlTokenToggle;
}
function oBw(t) {
  switch (t) {
    case Xke.QUIET:
      return "quiet";
    case Xke.LOUD:
      return "loud";
    case Xke.OP:
      return "op";
    case Xke.UNSPECIFIED:
      return "unspecified";
  }
}
function aBw(t) {
  switch (t) {
    case "quiet":
      return Xke.QUIET;
    case "loud":
      return Xke.LOUD;
    case "op":
      return Xke.OP;
    case "unspecified":
    default:
      return Xke.UNSPECIFIED;
  }
}
function Kic(t) {
  switch (t) {
    case M6.VOYAGE_CODE_2:
      return "VoyageCode2";
    case M6.TEXT_EMBEDDINGS_LARGE_3:
      return "TextEmbeddingsLarge3";
    case M6.QWEN_1_5B_CUSTOM:
      return "Qwen1_5B_Custom";
    case M6.QWEN_1_5B_0618_CUSTOM:
      return "Qwen1_5B_0618_Custom";
    case M6.QWEN_1_5B_0618_FP8_MM_CUSTOM:
      return "Qwen1_5B_0618_FP8_MM_Custom";
    case M6.MOCK_CHUNKER_ERROR:
      return "MockChunkerError";
    case M6.UNSPECIFIED:
      return "unspecified";
    default:
      return t;
  }
}