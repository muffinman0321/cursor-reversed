function tBg(e, t, n) {
  return function (...i) {
    try {
      return nBg.call(this, e, t, n, i);
    } catch (r) {
      return np && Jr.warn("MCP handler wrapping failed:", r), e.apply(this, i);
    }
  };
}
function nBg(e, t, n, i) {
  try {
    const r = e.apply(this, i);
    return r && typeof r == "object" && typeof r.then == "function" ? Promise.resolve(r).catch(s => {
      throw H3c(s, t, n), s;
    }) : r;
  } catch (r) {
    throw H3c(r, t, n), r;
  }
}
function H3c(e, t, n) {
  try {
    const i = {};
    t === "tool" ? (i.tool_name = n, e.name === "ProtocolValidationError" || e.message.includes("validation") || e.message.includes("protocol") ? Pmt(e, "validation", i) : e.name === "ServerTimeoutError" || e.message.includes("timed out") || e.message.includes("timeout") ? Pmt(e, "timeout", i) : Pmt(e, "tool_execution", i)) : t === "resource" ? (i.resource_uri = n, Pmt(e, "resource_execution", i)) : t === "prompt" && (i.prompt_name = n, Pmt(e, "prompt_execution", i));
  } catch {}
}
function iBg(e) {
  EJr(e, "tool");
}
function rBg(e) {
  EJr(e, "resource");
}
function sBg(e) {
  EJr(e, "prompt");
}
function oBg(e) {
  iBg(e), rBg(e), sBg(e);
}
var aBg = W({
    "handlers.js"() {
      "use strict";

      I(), EE(), tw(), pV(), $3c();
    }
  }),
  IJr,
  W3c,
  G3c,
  j3c,
  V3c,
  q3c,
  z3c,
  K3c,
  Y3c,
  XOt,
  X3c,
  Z3c,
  Q3c,
  J3c,
  eBc,
  xJr,
  tBc,
  nBc,
  iBc,
  rvn,
  rBc,
  sBc,
  oBc,
  obi,
  aBc,
  cBc,
  AJr,
  RJr,
  MJr,
  lBc,
  uBc,
  dBc,
  DJr,
  hBc,
  ZOt = W({
    "attributes.js"() {
      "use strict";

      I(), IJr = "mcp.method.name", W3c = "mcp.request.id", G3c = "mcp.session.id", j3c = "mcp.transport", V3c = "mcp.server.name", q3c = "mcp.server.title", z3c = "mcp.server.version", K3c = "mcp.protocol.version", Y3c = "mcp.tool.name", XOt = "mcp.resource.uri", X3c = "mcp.prompt.name", Z3c = "mcp.tool.result.is_error", Q3c = "mcp.tool.result.content_count", J3c = "mcp.tool.result.content", eBc = "mcp.tool.result", xJr = "mcp.prompt.result.description", tBc = "mcp.prompt.result.message_count", nBc = "mcp.prompt.result.message_content", iBc = "mcp.prompt.result", rvn = "mcp.request.argument", rBc = "mcp.logging.level", sBc = "mcp.logging.logger", oBc = "mcp.logging.data_type", obi = "mcp.logging.message", aBc = "network.transport", cBc = "network.protocol.version", AJr = "client.address", RJr = "client.port", MJr = "mcp.server", lBc = "mcp.notification.client_to_server", uBc = "mcp.notification.server_to_client", dBc = "auto.function.mcp_server", DJr = "auto.mcp.notification", hBc = "route";
    }
  });
function cBg(e) {
  return !!(pBc.has(e) || e.startsWith(`${rvn}.`) || (e.startsWith(`${eBc}.`) || e.startsWith(`${iBc}.`)) && !e.endsWith("_count") && !e.endsWith("_error") && !e.endsWith(".is_error"));
}
function abi(e, t) {
  return t ? e : Object.entries(e).reduce((n, [i, r]) => (cBg(i) || (n[i] = r), n), {});
}
var pBc,
  mBc = W({
    "piiFiltering.js"() {
      "use strict";

      I(), ZOt(), pBc = new Set([AJr, RJr, obi, xJr, nBc, XOt, J3c]);
    }
  });
function lBg(e) {
  return typeof e == "object" && e !== null && "jsonrpc" in e && e.jsonrpc === "2.0" && "method" in e && "id" in e;
}
function gBc(e) {
  return typeof e == "object" && e !== null && "jsonrpc" in e && e.jsonrpc === "2.0" && "method" in e && !("id" in e);
}
function uBg(e) {
  return typeof e == "object" && e !== null && "jsonrpc" in e && e.jsonrpc === "2.0" && "id" in e && ("result" in e || "error" in e);
}
function dBg(e) {
  return typeof e == "object" && e !== null && "resource" in e && "tool" in e && "prompt" in e && "connect" in e ? !0 : (np && Jr.warn("Did not patch MCP server. Interface is incompatible."), !1);
}
function jRe(e) {
  return e != null && typeof e == "object";
}
var cbi = W({
  "validation.js"() {
    "use strict";

    I(), EE(), tw();
  }
});
function hBg(e) {
  const t = {
    [Q3c]: e.length
  };
  for (const [n, i] of e.entries()) {
    if (!jRe(i)) continue;
    const r = e.length === 1 ? "mcp.tool.result" : `mcp.tool.result.${n}`,
      s = (a, c) => {
        typeof c == "string" && (t[`${r}.${a}`] = c);
      };
    s("content_type", i.type), s("mime_type", i.mimeType), s("uri", i.uri), s("name", i.name), typeof i.text == "string" && (t[`${r}.content`] = i.text), typeof i.data == "string" && (t[`${r}.data_size`] = i.data.length);
    const o = i.resource;
    jRe(o) && (s("resource_uri", o.uri), s("resource_mime_type", o.mimeType));
  }
  return t;
}
function pBg(e) {
  if (!jRe(e)) return {};
  const t = Array.isArray(e.content) ? hBg(e.content) : {};
  return typeof e.isError == "boolean" && (t[Z3c] = e.isError), t;
}
function mBg(e) {
  const t = {};
  if (!jRe(e)) return t;
  if (typeof e.description == "string" && (t[xJr] = e.description), Array.isArray(e.messages)) {
    t[tBc] = e.messages.length;
    const n = e.messages;
    for (const [i, r] of n.entries()) {
      if (!jRe(r)) continue;
      const s = n.length === 1 ? "mcp.prompt.result" : `mcp.prompt.result.${i}`;
      if (((a, c) => {
        if (typeof c == "string") {
          const l = n.length === 1 ? `${s}.message_${a}` : `${s}.${a}`;
          t[l] = c;
        }
      })("role", r.role), jRe(r.content)) {
        const a = r.content;
        if (typeof a.text == "string") {
          const c = n.length === 1 ? `${s}.message_content` : `${s}.content`;
          t[c] = a.text;
        }
      }
    }
  }
  return t;
}
var gBg = W({
  "resultExtraction.js"() {
    "use strict";

    I(), ZOt(), cbi();
  }
});
function fBc(e) {
  let t = lbi.get(e);
  return t || (t = new Map(), lbi.set(e, t)), t;
}
function fBg(e, t, n, i) {
  fBc(e).set(t, {
    span: n,
    method: i,
    startTime: Date.now()
  });
}
function vBg(e, t, n) {
  const i = fBc(e),
    r = i.get(t);
  if (r) {
    const {
      span: s,
      method: o
    } = r;
    if (o === "tools/call") {
      const a = pBg(n),
        l = !!Gu()?.getOptions().sendDefaultPii,
        u = abi(a, l);
      s.setAttributes(u);
    } else if (o === "prompts/get") {
      const a = mBg(n),
        l = !!Gu()?.getOptions().sendDefaultPii,
        u = abi(a, l);
      s.setAttributes(u);
    }
    s.end(), i.delete(t);
  }
}
function _Bg(e) {
  const t = lbi.get(e);
  if (t) {
    for (const [, n] of t) n.span.setStatus({
      code: A0,
      message: "cancelled"
    }), n.span.end();
    t.clear();
  }
}
var lbi,
  bBg = W({
    "correlation.js"() {
      "use strict";

      I(), UT(), AW(), mBc(), gBg(), lbi = new WeakMap();
    }
  });
function yBg(e, t) {
  e.sessionId && AKe.set(e, t);
}
function SBg(e, t) {
  if (e.sessionId) {
    const n = AKe.get(e) || {};
    AKe.set(e, {
      ...n,
      ...t
    });
  }
}
function kBg(e) {
  return AKe.get(e)?.clientInfo;
}
function wBg(e) {
  return AKe.get(e)?.protocolVersion;
}
function CBg(e) {
  return AKe.get(e);
}
function TBg(e) {
  AKe.delete(e);
}
var AKe,
  vBc = W({
    "sessionManagement.js"() {
      "use strict";

      I(), AKe = new WeakMap();
    }
  });
function _Bc(e) {
  const t = {};
  return jRe(e) && (typeof e.name == "string" && (t.name = e.name), typeof e.title == "string" && (t.title = e.title), typeof e.version == "string" && (t.version = e.version)), t;
}
function EBg(e) {
  const t = {};
  return jRe(e.params) && (typeof e.params.protocolVersion == "string" && (t.protocolVersion = e.params.protocolVersion), e.params.clientInfo && (t.clientInfo = _Bc(e.params.clientInfo))), t;
}
function IBg(e) {
  const t = {};
  return jRe(e) && (typeof e.protocolVersion == "string" && (t.protocolVersion = e.protocolVersion), e.serverInfo && (t.serverInfo = _Bc(e.serverInfo))), t;
}
function xBg(e) {
  const t = kBg(e),
    n = {};
  return t?.name && (n["mcp.client.name"] = t.name), t?.title && (n["mcp.client.title"] = t.title), t?.version && (n["mcp.client.version"] = t.version), n;
}
function ABg(e) {
  const t = CBg(e)?.serverInfo,
    n = {};
  return t?.name && (n[V3c] = t.name), t?.title && (n[q3c] = t.title), t?.version && (n[z3c] = t.version), n;
}
function RBg(e) {
  return {
    address: e?.requestInfo?.remoteAddress || e?.clientAddress || e?.request?.ip || e?.request?.connection?.remoteAddress,
    port: e?.requestInfo?.remotePort || e?.clientPort || e?.request?.connection?.remotePort
  };
}
function MBg(e) {
  if (!e?.constructor) return {
    mcpTransport: "unknown",
    networkTransport: "unknown"
  };
  const t = typeof e.constructor?.name == "string" ? e.constructor.name : "unknown";
  let n = "unknown";
  const i = t.toLowerCase();
  return i.includes("stdio") ? n = "pipe" : (i.includes("http") || i.includes("sse")) && (n = "tcp"), {
    mcpTransport: t,
    networkTransport: n
  };
}
function bBc(e, t) {
  const n = e && "sessionId" in e ? e.sessionId : void 0,
    i = t ? RBg(t) : {},
    {
      mcpTransport: r,
      networkTransport: s
    } = MBg(e),
    o = xBg(e),
    a = ABg(e),
    c = wBg(e);
  return {
    ...(n && {
      [G3c]: n
    }),
    ...(i.address && {
      [AJr]: i.address
    }),
    ...(i.port && {
      [RJr]: i.port
    }),
    [j3c]: r,
    [aBc]: s,
    [cBc]: "2.0",
    ...(c && {
      [K3c]: c
    }),
    ...o,
    ...a
  };
}
var yBc = W({
  "sessionExtraction.js"() {
    "use strict";

    I(), ZOt(), vBc(), cbi();
  }
});
function PJr(e, t) {
  const n = LJr[e];
  if (!n) return {
    attributes: {}
  };
  const i = n.targetField && typeof t?.[n.targetField] == "string" ? t[n.targetField] : void 0;
  return {
    target: i,
    attributes: i && n.targetAttribute ? {
      [n.targetAttribute]: i
    } : {}
  };
}
function DBg(e, t) {
  const n = {},
    i = LJr[e];
  if (!i) return n;
  if (i.captureArguments && i.argumentsField && t?.[i.argumentsField]) {
    const r = t[i.argumentsField];
    if (typeof r == "object" && r !== null) for (const [s, o] of Object.entries(r)) n[`${rvn}.${s.toLowerCase()}`] = JSON.stringify(o);
  }
  return i.captureUri && t?.uri && (n[`${rvn}.uri`] = JSON.stringify(t.uri)), i.captureName && t?.name && (n[`${rvn}.name`] = JSON.stringify(t.name)), n;
}
var LJr,
  SBc = W({
    "methodConfig.js"() {
      "use strict";

      I(), ZOt(), LJr = {
        "tools/call": {
          targetField: "name",
          targetAttribute: Y3c,
          captureArguments: !0,
          argumentsField: "arguments"
        },
        "resources/read": {
          targetField: "uri",
          targetAttribute: XOt,
          captureUri: !0
        },
        "resources/subscribe": {
          targetField: "uri",
          targetAttribute: XOt
        },
        "resources/unsubscribe": {
          targetField: "uri",
          targetAttribute: XOt
        },
        "prompts/get": {
          targetField: "name",
          targetAttribute: X3c,
          captureName: !0,
          captureArguments: !0,
          argumentsField: "arguments"
        }
      };
    }
  });
function PBg(e, t) {
  const n = {};
  switch (e) {
    case "notifications/cancelled":
      t?.requestId && (n["mcp.cancelled.request_id"] = String(t.requestId)), t?.reason && (n["mcp.cancelled.reason"] = String(t.reason));
      break;
    case "notifications/message":
      t?.level && (n[rBc] = String(t.level)), t?.logger && (n[sBc] = String(t.logger)), t?.data !== void 0 && (n[oBc] = typeof t.data, typeof t.data == "string" ? n[obi] = t.data : n[obi] = JSON.stringify(t.data));
      break;
    case "notifications/progress":
      t?.progressToken && (n["mcp.progress.token"] = String(t.progressToken)), typeof t?.progress == "number" && (n["mcp.progress.current"] = t.progress), typeof t?.total == "number" && (n["mcp.progress.total"] = t.total, typeof t?.progress == "number" && (n["mcp.progress.percentage"] = t.progress / t.total * 100)), t?.message && (n["mcp.progress.message"] = String(t.message));
      break;
    case "notifications/resources/updated":
      if (t?.uri) {
        n[XOt] = String(t.uri);
        const i = VOt(String(t.uri));
        i && !jOt(i) && (n["mcp.resource.protocol"] = i.protocol.replace(":", ""));
      }
      break;
    case "notifications/initialized":
      n["mcp.lifecycle.phase"] = "initialization_complete", n["mcp.protocol.ready"] = 1;
      break;
  }
  return n;
}
function kBc(e, t, n) {
  if (e === "request") {
    const i = t,
      r = PJr(i.method, n || {});
    return {
      ...(i.id !== void 0 && {
        [W3c]: String(i.id)
      }),
      ...r.attributes,
      ...DBg(i.method, n || {})
    };
  }
  return PBg(t.method, n || {});
}
var LBg = W({
  "attributeExtraction.js"() {
    "use strict";

    I(), W_i(), ZOt(), SBc(), yBc();
  }
});
function wBc(e, t) {
  return t ? `${e} ${t}` : e;
}
function CBc(e) {
  let t, n;
  switch (e) {
    case "request":
      t = MJr, n = dBc;
      break;
    case "notification-incoming":
      t = lBc, n = DJr;
      break;
    case "notification-outgoing":
      t = uBc, n = DJr;
      break;
  }
  return {
    [r1]: t,
    [VC]: n,
    [JL]: hBc
  };
}
function TBc(e) {
  const {
      type: t,
      message: n,
      transport: i,
      extra: r,
      callback: s
    } = e,
    {
      method: o
    } = n,
    a = n.params;
  let c;
  if (t === "request") {
    const g = PJr(o, a || {});
    c = wBc(o, g.target);
  } else c = o;
  const l = {
      ...bBc(i, r),
      [IJr]: o,
      ...kBc(t, n, a),
      ...CBc(t)
    },
    h = !!Gu()?.getOptions().sendDefaultPii,
    p = abi(l, h);
  return B5e({
    name: c,
    forceTransaction: !0,
    attributes: p
  }, s);
}
function NBg(e, t, n, i) {
  return TBc({
    type: "notification-incoming",
    message: e,
    transport: t,
    extra: n,
    callback: i
  });
}
function OBg(e, t, n) {
  return TBc({
    type: "notification-outgoing",
    message: e,
    transport: t,
    callback: n
  });
}
function FBg(e, t, n) {
  const {
      method: i
    } = e,
    r = e.params,
    s = PJr(i, r || {}),
    o = wBc(i, s.target),
    a = {
      ...bBc(t, n),
      [IJr]: i,
      ...kBc("request", e, r),
      ...CBc("request")
    },
    l = !!Gu()?.getOptions().sendDefaultPii,
    u = abi(a, l);
  return {
    name: o,
    op: MJr,
    forceTransaction: !0,
    attributes: u
  };
}
var BBg = W({
  "spans.js"() {
    "use strict";

    I(), UT(), g6(), AW(), LBg(), ZOt(), SBc(), mBc();
  }
});
function UBg(e) {
  e.onmessage && dA(e, "onmessage", t => function (n, i) {
    if (lBg(n)) {
      if (n.method === "initialize") try {
        const s = EBg(n);
        yBg(this, s);
      } catch {}
      const r = fx().clone();
      return LOt(r, () => {
        const s = FBg(n, this, i),
          o = xCe(s);
        return fBg(this, n.id, o, n.method), wmt(o, () => t.call(this, n, i));
      });
    }
    return gBc(n) ? NBg(n, this, i, () => t.call(this, n, i)) : t.call(this, n, i);
  });
}
function $Bg(e) {
  e.send && dA(e, "send", t => async function (...n) {
    const [i] = n;
    if (gBc(i)) return OBg(i, this, () => t.call(this, ...n));
    if (uBg(i) && i.id !== null && i.id !== void 0) {
      if (i.error && GBg(i.error), jRe(i.result) && (i.result.protocolVersion || i.result.serverInfo)) try {
        const r = IBg(i.result);
        SBg(this, r);
      } catch {}
      vBg(this, i.id, i.result);
    }
    return t.call(this, ...n);
  });
}
function HBg(e) {
  e.onclose && dA(e, "onclose", t => function (...n) {
    return _Bg(this), TBg(this), t.call(this, ...n);
  });
}
function WBg(e) {
  e.onerror && dA(e, "onerror", t => function (n) {
    return jBg(n), t.call(this, n);
  });
}
function GBg(e) {
  try {
    if (e && typeof e == "object" && "code" in e && "message" in e) {
      const t = e;
      if (t.code === -32603 || t.code >= -32099 && t.code <= -32e3) {
        const i = new Error(t.message);
        i.name = `JsonRpcError_${t.code}`, Pmt(i, "protocol");
      }
    }
  } catch {}
}
function jBg(e) {
  try {
    Pmt(e, "transport");
  } catch {}
}
var VBg = W({
  "transport.js"() {
    "use strict";

    I(), UT(), AW(), pV(), bBg(), $3c(), yBc(), vBc(), BBg(), cbi();
  }
});
function qBg(e) {
  if (NJr.has(e) || !dBg(e)) return e;
  const t = e;
  return dA(t, "connect", n => async function (i, ...r) {
    const s = await n.call(this, i, ...r);
    return UBg(i), $Bg(i), HBg(i), WBg(i), s;
  }), oBg(t), NJr.add(e), e;
}
var NJr,
  zBg = W({
    "index.js"() {
      "use strict";

      I(), pV(), aBg(), VBg(), cbi(), NJr = new WeakSet();
    }
  });
function ubi(e, t = {}, n = tv()) {
  const {
      message: i,
      name: r,
      email: s,
      url: o,
      source: a,
      associatedEventId: c,
      tags: l
    } = e,
    u = {
      contexts: {
        feedback: {
          contact_email: s,
          name: r,
          message: i,
          url: o,
          source: a,
          associated_event_id: c
        }
      },
      type: "feedback",
      level: "info",
      tags: l
    },
    h = n?.getClient() || Gu();
  return h && h.emit("beforeSendFeedback", u, t), n.captureEvent(u, t);
}
var KBg = W({
    "feedback.js"() {
      "use strict";

      I(), UT();
    }
  }),
  OJr = {};
rc(OJr, {
  debug: () => XBg,
  error: () => JBg,
  fatal: () => e5g,
  fmt: () => V_i,
  info: () => ZBg,
  trace: () => YBg,
  warn: () => QBg
});
function QOt(e, t, n, i, r) {
  WOt({
    level: e,
    message: t,
    attributes: n,
    severityNumber: r
  }, i);
}
function YBg(e, t, {
  scope: n
} = {}) {
  QOt("trace", e, t, n);
}
function XBg(e, t, {
  scope: n
} = {}) {
  QOt("debug", e, t, n);
}
function ZBg(e, t, {
  scope: n
} = {}) {
  QOt("info", e, t, n);
}
function QBg(e, t, {
  scope: n
} = {}) {
  QOt("warn", e, t, n);
}
function JBg(e, t, {
  scope: n
} = {}) {
  QOt("error", e, t, n);
}
function e5g(e, t, {
  scope: n
} = {}) {
  QOt("fatal", e, t, n);
}
var t5g = W({
  "public-api.js"() {
    "use strict";

    I(), Zfn(), AFc();
  }
});
function FJr(e, t, n) {
  return "util" in Og && typeof Og.util.format == "function" ? Og.util.format(...e) : n5g(e, t, n);
}
function n5g(e, t, n) {
  return e.map(i => Gle(i) ? String(i) : JSON.stringify(gV(i, t, n))).join(" ");
}
function i5g(e) {
  return /%[sdifocO]/.test(e);
}
function r5g(e, t) {
  const n = {},
    i = new Array(t.length).fill("{}").join(" ");
  return n["sentry.message.template"] = `${e} ${i}`, t.forEach((r, s) => {
    n[`sentry.message.parameter.${s}`] = r;
  }), n;
}
var EBc = W({
    "utils.js"() {
      "use strict";

      I(), g5(), kmt(), M3();
    }
  }),
  IBc,
  BJr,
  xBc,
  dbi,
  s5g = W({
    "console-integration.js"() {
      "use strict";

      I(), UT(), EE(), X_i(), RW(), g6(), tw(), Zfn(), EBc(), IBc = "ConsoleLogs", BJr = {
        [VC]: "auto.log.console"
      }, xBc = (e = {}) => {
        const t = e.levels || EOt;
        return {
          name: IBc,
          setup(n) {
            const {
              enableLogs: i,
              normalizeDepth: r = 3,
              normalizeMaxBreadth: s = 1e3
            } = n.getOptions();
            if (!i) {
              np && Jr.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
              return;
            }
            KOt(({
              args: o,
              level: a
            }) => {
              if (Gu() !== n || !t.includes(a)) return;
              const c = o[0],
                l = o.slice(1);
              if (a === "assert") {
                if (!c) {
                  const g = l.length > 0 ? `Assertion failed: ${FJr(l, r, s)}` : "Assertion failed";
                  WOt({
                    level: "error",
                    message: g,
                    attributes: BJr
                  });
                }
                return;
              }
              const u = a === "log",
                h = o.length > 1 && typeof o[0] == "string" && !i5g(o[0]),
                p = {
                  ...BJr,
                  ...(h ? r5g(c, l) : {})
                };
              WOt({
                level: u ? "info" : a,
                message: FJr(o, r, s),
                severityNumber: u ? 10 : void 0,
                attributes: p
              });
            });
          }
        };
      }, dbi = xBc;
    }
  }),
  hbi = {};
rc(hbi, {
  count: () => o5g,
  distribution: () => c5g,
  gauge: () => a5g
});
function UJr(e, t, n, i) {
  eFc({
    type: e,
    name: t,
    value: n,
    unit: i?.unit,
    attributes: i?.attributes
  }, {
    scope: i?.scope
  });
}
function o5g(e, t = 1, n) {
  UJr("counter", e, t, n);
}
function a5g(e, t, n) {
  UJr("gauge", e, t, n);
}
function c5g(e, t, n) {
  UJr("distribution", e, t, n);
}
var l5g = W({
  "public-api.js"() {
    "use strict";

    I(), HQr();
  }
});
function $Jr(e = {}) {
  const t = new Set(e.levels ?? ABc),
    n = e.client;
  return {
    log(i) {
      const {
          type: r,
          level: s,
          message: o,
          args: a,
          tag: c,
          date: l,
          ...u
        } = i,
        h = n || Gu();
      if (!h) return;
      const p = u5g(r, s);
      if (!t.has(p)) return;
      const {
          normalizeDepth: g = 3,
          normalizeMaxBreadth: f = 1e3
        } = h.getOptions(),
        v = [];
      o && v.push(o), a && a.length > 0 && v.push(FJr(a, g, f));
      const b = v.join(" ");
      u["sentry.origin"] = "auto.log.consola", c && (u["consola.tag"] = c), r && (u["consola.type"] = r), s != null && typeof s == "number" && (u["consola.level"] = s), WOt({
        level: p,
        message: b,
        attributes: u
      });
    }
  };
}
function u5g(e, t) {
  if (e === "verbose") return "debug";
  if (e === "silent") return "trace";
  if (e) {
    const n = RBc[e];
    if (n) return n;
  }
  if (typeof t == "number") {
    const n = MBc[t];
    if (n) return n;
  }
  return "info";
}
var ABc,
  RBc,
  MBc,
  d5g = W({
    "consola.js"() {
      "use strict";

      I(), UT(), Zfn(), EBc(), ABc = ["trace", "debug", "info", "warn", "error", "fatal"], RBc = {
        silent: "trace",
        fatal: "fatal",
        error: "error",
        warn: "warn",
        log: "info",
        info: "info",
        success: "info",
        fail: "error",
        ready: "info",
        start: "info",
        box: "info",
        debug: "debug",
        trace: "trace",
        verbose: "debug",
        critical: "fatal",
        notice: "info"
      }, MBc = {
        0: "fatal",
        1: "warn",
        2: "info",
        3: "info",
        4: "debug",
        5: "trace"
      };
    }
  }),
  DBc,
  svn,
  JJ,
  pbi,
  ovn,
  mbi,
  avn,
  gbi,
  cvn,
  HJr,
  RKe,
  Lmt,
  Nmt,
  PBc,
  W5e,
  G5e,
  Omt,
  Fmt,
  VRe,
  Ife,
  fbi,
  lvn,
  qRe,
  LBc,
  NBc,
  WJr,
  JOt,
  OBc,
  FBc,
  BBc,
  UBc,
  $Bc,
  GJr,
  jJr,
  xfe = W({
    "gen-ai-attributes.js"() {
      "use strict";

      I(), DBc = "gen_ai.prompt", svn = "gen_ai.system", JJ = "gen_ai.request.model", pbi = "gen_ai.request.stream", ovn = "gen_ai.request.temperature", mbi = "gen_ai.request.max_tokens", avn = "gen_ai.request.frequency_penalty", gbi = "gen_ai.request.presence_penalty", cvn = "gen_ai.request.top_p", HJr = "gen_ai.request.top_k", RKe = "gen_ai.response.finish_reasons", Lmt = "gen_ai.response.model", Nmt = "gen_ai.response.id", PBc = "gen_ai.response.stop_reason", W5e = "gen_ai.usage.input_tokens", G5e = "gen_ai.usage.output_tokens", Omt = "gen_ai.usage.total_tokens", Fmt = "gen_ai.operation.name", VRe = "gen_ai.request.messages", Ife = "gen_ai.response.text", fbi = "gen_ai.request.available_tools", lvn = "gen_ai.response.streaming", qRe = "gen_ai.response.tool_calls", LBc = "gen_ai.usage.cache_creation_input_tokens", NBc = "gen_ai.usage.cache_read_input_tokens", WJr = "gen_ai.usage.input_tokens.cache_write", JOt = "gen_ai.usage.input_tokens.cached", OBc = "openai.response.id", FBc = "openai.response.model", BBc = "openai.response.timestamp", UBc = "openai.usage.completion_tokens", $Bc = "openai.usage.prompt_tokens", GJr = {
        CHAT: "chat",
        RESPONSES: "responses"
      }, jJr = "anthropic.response.timestamp";
    }
  });
function VJr(e, t) {
  if (uvn(e) <= t) return e;
  let n = 0,
    i = e.length,
    r = "";
  for (; n <= i;) {
    const s = Math.floor((n + i) / 2),
      o = e.slice(0, s);
    uvn(o) <= t ? (r = o, n = s + 1) : i = s - 1;
  }
  return r;
}
function h5g(e) {
  return typeof e == "string" ? e : e.text;
}
function HBc(e, t) {
  return typeof e == "string" ? t : {
    ...e,
    text: t
  };
}
function p5g(e) {
  return e !== null && typeof e == "object" && "content" in e && typeof e.content == "string";
}
function m5g(e) {
  return e !== null && typeof e == "object" && "parts" in e && Array.isArray(e.parts) && e.parts.length > 0;
}
function g5g(e, t) {
  const n = {
      ...e,
      content: ""
    },
    i = dvn(n),
    r = t - i;
  if (r <= 0) return [];
  const s = VJr(e.content, r);
  return [{
    ...e,
    content: s
  }];
}
function f5g(e, t) {
  const {
      parts: n
    } = e,
    i = n.map(a => HBc(a, "")),
    r = dvn({
      ...e,
      parts: i
    });
  let s = t - r;
  if (s <= 0) return [];
  const o = [];
  for (const a of n) {
    const c = h5g(a),
      l = uvn(c);
    if (l <= s) o.push(a), s -= l;else if (o.length === 0) {
      const u = VJr(c, s);
      u && o.push(HBc(a, u));
      break;
    } else break;
  }
  return o.length > 0 ? [{
    ...e,
    parts: o
  }] : [];
}
function v5g(e, t) {
  return !e || typeof e != "object" ? [] : p5g(e) ? g5g(e, t) : m5g(e) ? f5g(e, t) : [];
}
function _5g(e, t) {
  if (!Array.isArray(e) || e.length === 0 || dvn(e) <= t) return e;
  const i = e.map(dvn);
  let r = 0,
    s = e.length;
  for (let o = e.length - 1; o >= 0; o--) {
    const a = i[o];
    if (a && r + a > t) break;
    a && (r += a), s = o;
  }
  if (s === e.length) {
    const o = e[e.length - 1];
    return v5g(o, t);
  }
  return e.slice(s);
}
function b5g(e) {
  return _5g(e, qJr);
}
function y5g(e) {
  return VJr(e, qJr);
}
var qJr,
  uvn,
  dvn,
  S5g = W({
    "messageTruncation.js"() {
      "use strict";

      I(), qJr = 2e4, uvn = e => new TextEncoder().encode(e).length, dvn = e => uvn(JSON.stringify(e));
    }
  });
function hvn(e) {
  return e.includes("messages") ? "messages" : e.includes("completions") ? "completions" : e.includes("models") ? "models" : e.includes("chat") ? "chat" : e.split(".").pop() || "unknown";
}
function vbi(e) {
  return `gen_ai.${hvn(e)}`;
}
function WBc(e, t) {
  return e ? `${e}.${t}` : t;
}
function zJr(e, t, n, i, r) {
  if (t !== void 0 && e.setAttributes({
    [W5e]: t
  }), n !== void 0 && e.setAttributes({
    [G5e]: n
  }), t !== void 0 || n !== void 0 || i !== void 0 || r !== void 0) {
    const s = (t ?? 0) + (n ?? 0) + (i ?? 0) + (r ?? 0);
    e.setAttributes({
      [Omt]: s
    });
  }
}
function MKe(e) {
  if (typeof e == "string") return y5g(e);
  if (Array.isArray(e)) {
    const t = b5g(e);
    return JSON.stringify(t);
  }
  return JSON.stringify(e);
}
var pvn = W({
    "utils.js"() {
      "use strict";

      I(), xfe(), S5g();
    }
  }),
  _bi,
  GBc = W({
    "constants.js"() {
      "use strict";

      I(), _bi = new Map();
    }
  });
function k5g(e, t) {
  const n = e.parent_span_id;
  if (!n) return;
  const i = e.data[W5e],
    r = e.data[G5e];
  if (typeof i == "number" || typeof r == "number") {
    const s = t.get(n) || {
      inputTokens: 0,
      outputTokens: 0
    };
    typeof i == "number" && (s.inputTokens += i), typeof r == "number" && (s.outputTokens += r), t.set(n, s);
  }
}
function jBc(e, t) {
  const n = t.get(e.span_id);
  !n || !e.data || (n.inputTokens > 0 && (e.data[W5e] = n.inputTokens), n.outputTokens > 0 && (e.data[G5e] = n.outputTokens), (n.inputTokens > 0 || n.outputTokens > 0) && (e.data["gen_ai.usage.total_tokens"] = n.inputTokens + n.outputTokens));
}
function w5g(e) {
  return _bi.get(e);
}
function C5g(e) {
  _bi.delete(e);
}
var VBc = W({
    "utils.js"() {
      "use strict";

      I(), xfe(), GBc();
    }
  }),
  KJr,
  qBc,
  zBc,
  KBc,
  YBc,
  XBc,
  ZBc,
  zRe,
  QBc,
  JBc,
  e5c,
  t5c,
  n5c,
  i5c,
  YJr,
  bbi,
  ybi,
  XJr,
  ZJr,
  r5c,
  s5c,
  T5g = W({
    "vercel-ai-attributes.js"() {
      "use strict";

      I(), KJr = "ai.prompt", qBc = "ai.schema", zBc = "ai.response.object", KBc = "ai.response.text", YBc = "ai.response.toolCalls", XBc = "ai.prompt.messages", ZBc = "ai.prompt.tools", zRe = "ai.model.id", QBc = "ai.model.provider", JBc = "ai.response.providerMetadata", e5c = "ai.usage.cachedInputTokens", t5c = "ai.telemetry.functionId", n5c = "ai.usage.completionTokens", i5c = "ai.usage.promptTokens", YJr = "gen_ai.response.model", bbi = "gen_ai.usage.input_tokens", ybi = "gen_ai.usage.output_tokens", XJr = "ai.toolCall.name", ZJr = "ai.toolCall.id", r5c = "ai.toolCall.args", s5c = "ai.toolCall.result";
    }
  });
function o5c(e, t) {
  e.setAttribute(VC, t);
}
function E5g(e) {
  const {
    data: t,
    description: n
  } = nv(e);
  if (!n) return;
  if (t[XJr] && t[ZJr] && n === "ai.toolCall") {
    A5g(e, t);
    return;
  }
  const i = t[zRe],
    r = t[QBc];
  typeof i != "string" || typeof r != "string" || !i || !r || R5g(e, n, t);
}
function I5g(e) {
  if (e.type === "transaction" && e.spans) {
    const t = new Map();
    for (const i of e.spans) x5g(i), k5g(i, t);
    for (const i of e.spans) i.op === "gen_ai.invoke_agent" && jBc(i, t);
    const n = e.contexts?.trace;
    n && n.op === "gen_ai.invoke_agent" && jBc(n, t);
  }
  return e;
}
function x5g(e) {
  const {
    data: t,
    origin: n
  } = e;
  if (n === "auto.vercelai.otel") {
    Lre(t, n5c, ybi), Lre(t, i5c, bbi), Lre(t, e5c, JOt), typeof t[ybi] == "number" && typeof t[bbi] == "number" && (t["gen_ai.usage.total_tokens"] = t[ybi] + t[bbi]), Lre(t, XBc, "gen_ai.request.messages"), Lre(t, KBc, "gen_ai.response.text"), Lre(t, YBc, "gen_ai.response.tool_calls"), Lre(t, zBc, "gen_ai.response.object"), Lre(t, ZBc, "gen_ai.request.available_tools"), Lre(t, r5c, "gen_ai.tool.input"), Lre(t, s5c, "gen_ai.tool.output"), Lre(t, qBc, "gen_ai.request.schema"), D5g(t);
    for (const i of Object.keys(t)) i.startsWith("ai.") && Lre(t, i, `vercel.${i}`);
  }
}
function Lre(e, t, n) {
  e[t] != null && (e[n] = e[t], delete e[t]);
}
function A5g(e, t) {
  o5c(e, "auto.vercelai.otel"), e.setAttribute(r1, "gen_ai.execute_tool"), Lre(t, XJr, "gen_ai.tool.name"), Lre(t, ZJr, "gen_ai.tool.call.id");
  const n = t["gen_ai.tool.call.id"];
  typeof n == "string" && _bi.set(n, e), t["gen_ai.tool.type"] || e.setAttribute("gen_ai.tool.type", "function");
  const i = t["gen_ai.tool.name"];
  i && e.updateName(`execute_tool ${i}`);
}
function R5g(e, t, n) {
  o5c(e, "auto.vercelai.otel");
  const i = t.replace("ai.", "");
  e.setAttribute("ai.pipeline.name", i), e.updateName(i);
  const r = n[t5c];
  if (r && typeof r == "string" && (e.updateName(`${i} ${r}`), e.setAttribute("gen_ai.function_id", r)), n[KJr]) {
    const s = MKe(n[KJr]);
    e.setAttribute("gen_ai.prompt", s);
  }
  if (n[zRe] && !n[YJr] && e.setAttribute(YJr, n[zRe]), e.setAttribute("ai.streaming", t.includes("stream")), t === "ai.generateText") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.generateText.doGenerate") {
    e.setAttribute(r1, "gen_ai.generate_text"), e.updateName(`generate_text ${n[zRe]}`);
    return;
  }
  if (t === "ai.streamText") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.streamText.doStream") {
    e.setAttribute(r1, "gen_ai.stream_text"), e.updateName(`stream_text ${n[zRe]}`);
    return;
  }
  if (t === "ai.generateObject") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.generateObject.doGenerate") {
    e.setAttribute(r1, "gen_ai.generate_object"), e.updateName(`generate_object ${n[zRe]}`);
    return;
  }
  if (t === "ai.streamObject") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.streamObject.doStream") {
    e.setAttribute(r1, "gen_ai.stream_object"), e.updateName(`stream_object ${n[zRe]}`);
    return;
  }
  if (t === "ai.embed") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.embed.doEmbed") {
    e.setAttribute(r1, "gen_ai.embed"), e.updateName(`embed ${n[zRe]}`);
    return;
  }
  if (t === "ai.embedMany") {
    e.setAttribute(r1, "gen_ai.invoke_agent");
    return;
  }
  if (t === "ai.embedMany.doEmbed") {
    e.setAttribute(r1, "gen_ai.embed_many"), e.updateName(`embed_many ${n[zRe]}`);
    return;
  }
  if (t.startsWith("ai.stream")) {
    e.setAttribute(r1, "ai.run");
    return;
  }
}
function M5g(e) {
  e.on("spanStart", E5g), e.addEventProcessor(Object.assign(I5g, {
    id: "VercelAiEventProcessor"
  }));
}
function D5g(e) {
  const t = e[JBc];
  if (t) try {
    const n = JSON.parse(t);
    if (n.openai && (ACe(e, JOt, n.openai.cachedPromptTokens), ACe(e, "gen_ai.usage.output_tokens.reasoning", n.openai.reasoningTokens), ACe(e, "gen_ai.usage.output_tokens.prediction_accepted", n.openai.acceptedPredictionTokens), ACe(e, "gen_ai.usage.output_tokens.prediction_rejected", n.openai.rejectedPredictionTokens), ACe(e, "gen_ai.conversation.id", n.openai.responseId)), n.anthropic) {
      const i = n.anthropic.usage?.cache_read_input_tokens ?? n.anthropic.cacheReadInputTokens;
      ACe(e, JOt, i);
      const r = n.anthropic.usage?.cache_creation_input_tokens ?? n.anthropic.cacheCreationInputTokens;
      ACe(e, WJr, r);
    }
    n.bedrock?.usage && (ACe(e, JOt, n.bedrock.usage.cacheReadInputTokens), ACe(e, WJr, n.bedrock.usage.cacheWriteInputTokens)), n.deepseek && (ACe(e, JOt, n.deepseek.promptCacheHitTokens), ACe(e, "gen_ai.usage.input_tokens.cache_miss", n.deepseek.promptCacheMissTokens));
  } catch {}
}
function ACe(e, t, n) {
  n != null && (e[t] = n);
}
var P5g = W({
    "index.js"() {
      "use strict";

      I(), g6(), xfe(), pvn(), xW(), GBc(), VBc(), T5g();
    }
  }),
  QJr,
  a5c,
  c5c,
  l5c,
  Sbi = W({
    "constants.js"() {
      "use strict";

      I(), QJr = "OpenAI", a5c = ["responses.create", "chat.completions.create"], c5c = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"], l5c = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...c5c];
    }
  });
function JJr(e) {
  return e.includes("chat.completions") ? GJr.CHAT : e.includes("responses") ? GJr.RESPONSES : e.split(".").pop() || "unknown";
}
function u5c(e) {
  return `gen_ai.${JJr(e)}`;
}
function L5g(e) {
  return a5c.includes(e);
}
function N5g(e, t) {
  return e ? `${e}.${t}` : t;
}
function O5g(e) {
  return e !== null && typeof e == "object" && "object" in e && e.object === "chat.completion";
}
function F5g(e) {
  return e !== null && typeof e == "object" && "object" in e && e.object === "response";
}
function B5g(e) {
  return e !== null && typeof e == "object" && "type" in e && typeof e.type == "string" && e.type.startsWith("response.");
}
function U5g(e) {
  return e !== null && typeof e == "object" && "object" in e && e.object === "chat.completion.chunk";
}
function ees(e, t, n, i) {
  t !== void 0 && e.setAttributes({
    [$Bc]: t,
    [W5e]: t
  }), n !== void 0 && e.setAttributes({
    [UBc]: n,
    [G5e]: n
  }), i !== void 0 && e.setAttributes({
    [Omt]: i
  });
}
function tes(e, t, n, i) {
  e.setAttributes({
    [OBc]: t,
    [Nmt]: t
  }), e.setAttributes({
    [FBc]: n,
    [Lmt]: n
  }), e.setAttributes({
    [BBc]: new Date(i * 1e3).toISOString()
  });
}
var d5c = W({
  "utils.js"() {
    "use strict";

    I(), xfe(), Sbi();
  }
});
function $5g(e, t) {
  for (const n of e) {
    const i = n.index;
    if (!(i === void 0 || !n.function)) if (!(i in t.chatCompletionToolCalls)) t.chatCompletionToolCalls[i] = {
      ...n,
      function: {
        name: n.function.name,
        arguments: n.function.arguments || ""
      }
    };else {
      const r = t.chatCompletionToolCalls[i];
      n.function.arguments && r?.function && (r.function.arguments += n.function.arguments);
    }
  }
}
function H5g(e, t, n) {
  t.responseId = e.id ?? t.responseId, t.responseModel = e.model ?? t.responseModel, t.responseTimestamp = e.created ?? t.responseTimestamp, e.usage && (t.promptTokens = e.usage.prompt_tokens, t.completionTokens = e.usage.completion_tokens, t.totalTokens = e.usage.total_tokens);
  for (const i of e.choices ?? []) n && (i.delta?.content && t.responseTexts.push(i.delta.content), i.delta?.tool_calls && $5g(i.delta.tool_calls, t)), i.finish_reason && t.finishReasons.push(i.finish_reason);
}