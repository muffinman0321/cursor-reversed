function g2o(t, e) {
  cD(t, e, n => function (i, ...r) {
    const s = r[r.length - 1];
    if (typeof s != "function") return n.call(this, i, ...r);
    const o = Rqy(s, e, i);
    return n.call(this, i, ...r.slice(0, -1), o);
  });
}
function Rqy(t, e, n) {
  return function (...i) {
    try {
      return Pqy.call(this, t, e, n, i);
    } catch (r) {
      return of && so.warn("MCP handler wrapping failed:", r), t.apply(this, i);
    }
  };
}
function Pqy(t, e, n, i) {
  try {
    const r = t.apply(this, i);
    return r && typeof r == "object" && typeof r.then == "function" ? Promise.resolve(r).catch(s => {
      throw Dcd(s, e, n), s;
    }) : r;
  } catch (r) {
    throw Dcd(r, e, n), r;
  }
}
function Dcd(t, e, n) {
  try {
    const i = {};
    e === "tool" ? (i.tool_name = n, t.name === "ProtocolValidationError" || t.message.includes("validation") || t.message.includes("protocol") ? A4t(t, "validation", i) : t.name === "ServerTimeoutError" || t.message.includes("timed out") || t.message.includes("timeout") ? A4t(t, "timeout", i) : A4t(t, "tool_execution", i)) : e === "resource" ? (i.resource_uri = n, A4t(t, "resource_execution", i)) : e === "prompt" && (i.prompt_name = n, A4t(t, "prompt_execution", i));
  } catch {}
}
function Mqy(t) {
  g2o(t, "tool");
}
function Dqy(t) {
  g2o(t, "resource");
}
function Nqy(t) {
  g2o(t, "prompt");
}
function Lqy(t) {
  Mqy(t), Dqy(t), Nqy(t);
}
var Oqy = L({
    "handlers.js"() {
      "use strict";

      E(), QR(), JC(), Ste(), Mcd();
    }
  }),
  v2o,
  Ncd,
  Lcd,
  Ocd,
  Fcd,
  Bcd,
  Ucd,
  jcd,
  $cd,
  apn,
  Hcd,
  Wcd,
  Gcd,
  qcd,
  zcd,
  _2o,
  Vcd,
  Kcd,
  Ycd,
  NJn,
  Xcd,
  Qcd,
  Zcd,
  q_r,
  Jcd,
  eud,
  b2o,
  y2o,
  S2o,
  tud,
  nud,
  iud,
  k2o,
  rud,
  lpn = L({
    "attributes.js"() {
      "use strict";

      E(), v2o = "mcp.method.name", Ncd = "mcp.request.id", Lcd = "mcp.session.id", Ocd = "mcp.transport", Fcd = "mcp.server.name", Bcd = "mcp.server.title", Ucd = "mcp.server.version", jcd = "mcp.protocol.version", $cd = "mcp.tool.name", apn = "mcp.resource.uri", Hcd = "mcp.prompt.name", Wcd = "mcp.tool.result.is_error", Gcd = "mcp.tool.result.content_count", qcd = "mcp.tool.result.content", zcd = "mcp.tool.result", _2o = "mcp.prompt.result.description", Vcd = "mcp.prompt.result.message_count", Kcd = "mcp.prompt.result.message_content", Ycd = "mcp.prompt.result", NJn = "mcp.request.argument", Xcd = "mcp.logging.level", Qcd = "mcp.logging.logger", Zcd = "mcp.logging.data_type", q_r = "mcp.logging.message", Jcd = "network.transport", eud = "network.protocol.version", b2o = "client.address", y2o = "client.port", S2o = "mcp.server", tud = "mcp.notification.client_to_server", nud = "mcp.notification.server_to_client", iud = "auto.function.mcp_server", k2o = "auto.mcp.notification", rud = "route";
    }
  });
function Fqy(t) {
  return !!(sud.has(t) || t.startsWith(`${NJn}.`) || (t.startsWith(`${zcd}.`) || t.startsWith(`${Ycd}.`)) && !t.endsWith("_count") && !t.endsWith("_error") && !t.endsWith(".is_error"));
}
function z_r(t, e) {
  return e ? t : Object.entries(t).reduce((n, [i, r]) => (Fqy(i) || (n[i] = r), n), {});
}
var sud,
  oud = L({
    "piiFiltering.js"() {
      "use strict";

      E(), lpn(), sud = new Set([b2o, y2o, q_r, _2o, Kcd, apn, qcd]);
    }
  });
function Bqy(t) {
  return typeof t == "object" && t !== null && "jsonrpc" in t && t.jsonrpc === "2.0" && "method" in t && "id" in t;
}
function aud(t) {
  return typeof t == "object" && t !== null && "jsonrpc" in t && t.jsonrpc === "2.0" && "method" in t && !("id" in t);
}
function Uqy(t) {
  return typeof t == "object" && t !== null && "jsonrpc" in t && t.jsonrpc === "2.0" && "id" in t && ("result" in t || "error" in t);
}
function jqy(t) {
  return typeof t == "object" && t !== null && "resource" in t && "tool" in t && "prompt" in t && "connect" in t ? !0 : (of && so.warn("Did not patch MCP server. Interface is incompatible."), !1);
}
function Qje(t) {
  return t != null && typeof t == "object";
}
var V_r = L({
  "validation.js"() {
    "use strict";

    E(), QR(), JC();
  }
});
function $qy(t) {
  const e = {
    [Gcd]: t.length
  };
  for (const [n, i] of t.entries()) {
    if (!Qje(i)) continue;
    const r = t.length === 1 ? "mcp.tool.result" : `mcp.tool.result.${n}`,
      s = (a, l) => {
        typeof l == "string" && (e[`${r}.${a}`] = l);
      };
    s("content_type", i.type), s("mime_type", i.mimeType), s("uri", i.uri), s("name", i.name), typeof i.text == "string" && (e[`${r}.content`] = i.text), typeof i.data == "string" && (e[`${r}.data_size`] = i.data.length);
    const o = i.resource;
    Qje(o) && (s("resource_uri", o.uri), s("resource_mime_type", o.mimeType));
  }
  return e;
}
function Hqy(t) {
  if (!Qje(t)) return {};
  const e = Array.isArray(t.content) ? $qy(t.content) : {};
  return typeof t.isError == "boolean" && (e[Wcd] = t.isError), e;
}
function Wqy(t) {
  const e = {};
  if (!Qje(t)) return e;
  if (typeof t.description == "string" && (e[_2o] = t.description), Array.isArray(t.messages)) {
    e[Vcd] = t.messages.length;
    const n = t.messages;
    for (const [i, r] of n.entries()) {
      if (!Qje(r)) continue;
      const s = n.length === 1 ? "mcp.prompt.result" : `mcp.prompt.result.${i}`;
      if (((a, l) => {
        if (typeof l == "string") {
          const c = n.length === 1 ? `${s}.message_${a}` : `${s}.${a}`;
          e[c] = l;
        }
      })("role", r.role), Qje(r.content)) {
        const a = r.content;
        if (typeof a.text == "string") {
          const l = n.length === 1 ? `${s}.message_content` : `${s}.content`;
          e[l] = a.text;
        }
      }
    }
  }
  return e;
}
var Gqy = L({
  "resultExtraction.js"() {
    "use strict";

    E(), lpn(), V_r();
  }
});
function lud(t) {
  let e = K_r.get(t);
  return e || (e = new Map(), K_r.set(t, e)), e;
}
function qqy(t, e, n, i) {
  lud(t).set(e, {
    span: n,
    method: i,
    startTime: Date.now()
  });
}
function zqy(t, e, n) {
  const i = lud(t),
    r = i.get(e);
  if (r) {
    const {
      span: s,
      method: o
    } = r;
    if (o === "tools/call") {
      const a = Hqy(n),
        c = !!lh()?.getOptions().sendDefaultPii,
        u = z_r(a, c);
      s.setAttributes(u);
    } else if (o === "prompts/get") {
      const a = Wqy(n),
        c = !!lh()?.getOptions().sendDefaultPii,
        u = z_r(a, c);
      s.setAttributes(u);
    }
    s.end(), i.delete(e);
  }
}
function Vqy(t) {
  const e = K_r.get(t);
  if (e) {
    for (const [, n] of e) n.span.setStatus({
      code: DI,
      message: "cancelled"
    }), n.span.end();
    e.clear();
  }
}
var K_r,
  Kqy = L({
    "correlation.js"() {
      "use strict";

      E(), nR(), rZ(), oud(), Gqy(), K_r = new WeakMap();
    }
  });
function Yqy(t, e) {
  t.sessionId && U_t.set(t, e);
}
function Xqy(t, e) {
  if (t.sessionId) {
    const n = U_t.get(t) || {};
    U_t.set(t, {
      ...n,
      ...e
    });
  }
}
function Qqy(t) {
  return U_t.get(t)?.clientInfo;
}
function Zqy(t) {
  return U_t.get(t)?.protocolVersion;
}
function Jqy(t) {
  return U_t.get(t);
}
function ezy(t) {
  U_t.delete(t);
}
var U_t,
  cud = L({
    "sessionManagement.js"() {
      "use strict";

      E(), U_t = new WeakMap();
    }
  });
function uud(t) {
  const e = {};
  return Qje(t) && (typeof t.name == "string" && (e.name = t.name), typeof t.title == "string" && (e.title = t.title), typeof t.version == "string" && (e.version = t.version)), e;
}
function tzy(t) {
  const e = {};
  return Qje(t.params) && (typeof t.params.protocolVersion == "string" && (e.protocolVersion = t.params.protocolVersion), t.params.clientInfo && (e.clientInfo = uud(t.params.clientInfo))), e;
}
function nzy(t) {
  const e = {};
  return Qje(t) && (typeof t.protocolVersion == "string" && (e.protocolVersion = t.protocolVersion), t.serverInfo && (e.serverInfo = uud(t.serverInfo))), e;
}
function izy(t) {
  const e = Qqy(t),
    n = {};
  return e?.name && (n["mcp.client.name"] = e.name), e?.title && (n["mcp.client.title"] = e.title), e?.version && (n["mcp.client.version"] = e.version), n;
}
function rzy(t) {
  const e = Jqy(t)?.serverInfo,
    n = {};
  return e?.name && (n[Fcd] = e.name), e?.title && (n[Bcd] = e.title), e?.version && (n[Ucd] = e.version), n;
}
function szy(t) {
  return {
    address: t?.requestInfo?.remoteAddress || t?.clientAddress || t?.request?.ip || t?.request?.connection?.remoteAddress,
    port: t?.requestInfo?.remotePort || t?.clientPort || t?.request?.connection?.remotePort
  };
}
function ozy(t) {
  if (!t?.constructor) return {
    mcpTransport: "unknown",
    networkTransport: "unknown"
  };
  const e = typeof t.constructor?.name == "string" ? t.constructor.name : "unknown";
  let n = "unknown";
  const i = e.toLowerCase();
  return i.includes("stdio") ? n = "pipe" : (i.includes("http") || i.includes("sse")) && (n = "tcp"), {
    mcpTransport: e,
    networkTransport: n
  };
}
function dud(t, e) {
  const n = t && "sessionId" in t ? t.sessionId : void 0,
    i = e ? szy(e) : {},
    {
      mcpTransport: r,
      networkTransport: s
    } = ozy(t),
    o = izy(t),
    a = rzy(t),
    l = Zqy(t);
  return {
    ...(n && {
      [Lcd]: n
    }),
    ...(i.address && {
      [b2o]: i.address
    }),
    ...(i.port && {
      [y2o]: i.port
    }),
    [Ocd]: r,
    [Jcd]: s,
    [eud]: "2.0",
    ...(l && {
      [jcd]: l
    }),
    ...o,
    ...a
  };
}
var hud = L({
  "sessionExtraction.js"() {
    "use strict";

    E(), lpn(), cud(), V_r();
  }
});
function w2o(t, e) {
  const n = C2o[t];
  if (!n) return {
    attributes: {}
  };
  const i = n.targetField && typeof e?.[n.targetField] == "string" ? e[n.targetField] : void 0;
  return {
    target: i,
    attributes: i && n.targetAttribute ? {
      [n.targetAttribute]: i
    } : {}
  };
}
function azy(t, e) {
  const n = {},
    i = C2o[t];
  if (!i) return n;
  if (i.captureArguments && i.argumentsField && e?.[i.argumentsField]) {
    const r = e[i.argumentsField];
    if (typeof r == "object" && r !== null) for (const [s, o] of Object.entries(r)) n[`${NJn}.${s.toLowerCase()}`] = JSON.stringify(o);
  }
  return i.captureUri && e?.uri && (n[`${NJn}.uri`] = JSON.stringify(e.uri)), i.captureName && e?.name && (n[`${NJn}.name`] = JSON.stringify(e.name)), n;
}
var C2o,
  pud = L({
    "methodConfig.js"() {
      "use strict";

      E(), lpn(), C2o = {
        "tools/call": {
          targetField: "name",
          targetAttribute: $cd,
          captureArguments: !0,
          argumentsField: "arguments"
        },
        "resources/read": {
          targetField: "uri",
          targetAttribute: apn,
          captureUri: !0
        },
        "resources/subscribe": {
          targetField: "uri",
          targetAttribute: apn
        },
        "resources/unsubscribe": {
          targetField: "uri",
          targetAttribute: apn
        },
        "prompts/get": {
          targetField: "name",
          targetAttribute: Hcd,
          captureName: !0,
          captureArguments: !0,
          argumentsField: "arguments"
        }
      };
    }
  });
function lzy(t, e) {
  const n = {};
  switch (t) {
    case "notifications/cancelled":
      e?.requestId && (n["mcp.cancelled.request_id"] = String(e.requestId)), e?.reason && (n["mcp.cancelled.reason"] = String(e.reason));
      break;
    case "notifications/message":
      e?.level && (n[Xcd] = String(e.level)), e?.logger && (n[Qcd] = String(e.logger)), e?.data !== void 0 && (n[Zcd] = typeof e.data, typeof e.data == "string" ? n[q_r] = e.data : n[q_r] = JSON.stringify(e.data));
      break;
    case "notifications/progress":
      e?.progressToken && (n["mcp.progress.token"] = String(e.progressToken)), typeof e?.progress == "number" && (n["mcp.progress.current"] = e.progress), typeof e?.total == "number" && (n["mcp.progress.total"] = e.total, typeof e?.progress == "number" && (n["mcp.progress.percentage"] = e.progress / e.total * 100)), e?.message && (n["mcp.progress.message"] = String(e.message));
      break;
    case "notifications/resources/updated":
      if (e?.uri) {
        n[apn] = String(e.uri);
        const i = npn(String(e.uri));
        i && !tpn(i) && (n["mcp.resource.protocol"] = i.protocol.replace(":", ""));
      }
      break;
    case "notifications/initialized":
      n["mcp.lifecycle.phase"] = "initialization_complete", n["mcp.protocol.ready"] = 1;
      break;
  }
  return n;
}
function mud(t, e, n) {
  if (t === "request") {
    const i = e,
      r = w2o(i.method, n || {});
    return {
      ...(i.id !== void 0 && {
        [Ncd]: String(i.id)
      }),
      ...r.attributes,
      ...azy(i.method, n || {})
    };
  }
  return lzy(e.method, n || {});
}
var czy = L({
  "attributeExtraction.js"() {
    "use strict";

    E(), I_r(), lpn(), pud(), hud();
  }
});
function fud(t, e) {
  return e ? `${t} ${e}` : t;
}
function gud(t) {
  let e, n;
  switch (t) {
    case "request":
      e = S2o, n = iud;
      break;
    case "notification-incoming":
      e = tud, n = k2o;
      break;
    case "notification-outgoing":
      e = nud, n = k2o;
      break;
  }
  return {
    [Ax]: e,
    [YE]: n,
    [tF]: rud
  };
}
function vud(t) {
  const {
      type: e,
      message: n,
      transport: i,
      extra: r,
      callback: s
    } = t,
    {
      method: o
    } = n,
    a = n.params;
  let l;
  if (e === "request") {
    const p = w2o(o, a || {});
    l = fud(o, p.target);
  } else l = o;
  const c = {
      ...dud(i, r),
      [v2o]: o,
      ...mud(e, n, a),
      ...gud(e)
    },
    d = !!lh()?.getOptions().sendDefaultPii,
    h = z_r(c, d);
  return Uet({
    name: l,
    forceTransaction: !0,
    attributes: h
  }, s);
}
function uzy(t, e, n, i) {
  return vud({
    type: "notification-incoming",
    message: t,
    transport: e,
    extra: n,
    callback: i
  });
}
function dzy(t, e, n) {
  return vud({
    type: "notification-outgoing",
    message: t,
    transport: e,
    callback: n
  });
}
function hzy(t, e, n) {
  const {
      method: i
    } = t,
    r = t.params,
    s = w2o(i, r || {}),
    o = fud(i, s.target),
    a = {
      ...dud(e, n),
      [v2o]: i,
      ...mud("request", t, r),
      ...gud("request")
    },
    c = !!lh()?.getOptions().sendDefaultPii,
    u = z_r(a, c);
  return {
    name: o,
    op: S2o,
    forceTransaction: !0,
    attributes: u
  };
}
var pzy = L({
  "spans.js"() {
    "use strict";

    E(), nR(), rW(), rZ(), czy(), lpn(), pud(), oud();
  }
});
function mzy(t) {
  t.onmessage && cD(t, "onmessage", e => function (n, i) {
    if (Bqy(n)) {
      if (n.method === "initialize") try {
        const s = tzy(n);
        Yqy(this, s);
      } catch {}
      const r = sM().clone();
      return qhn(r, () => {
        const s = hzy(n, this, i),
          o = POe(s);
        return qqy(this, n.id, o, n.method), b4t(o, () => e.call(this, n, i));
      });
    }
    return aud(n) ? uzy(n, this, i, () => e.call(this, n, i)) : e.call(this, n, i);
  });
}
function fzy(t) {
  t.send && cD(t, "send", e => async function (...n) {
    const [i] = n;
    if (aud(i)) return dzy(i, this, () => e.call(this, ...n));
    if (Uqy(i) && i.id !== null && i.id !== void 0) {
      if (i.error && _zy(i.error), Qje(i.result) && (i.result.protocolVersion || i.result.serverInfo)) try {
        const r = nzy(i.result);
        Xqy(this, r);
      } catch {}
      zqy(this, i.id, i.result);
    }
    return e.call(this, ...n);
  });
}
function gzy(t) {
  t.onclose && cD(t, "onclose", e => function (...n) {
    return Vqy(this), ezy(this), e.call(this, ...n);
  });
}
function vzy(t) {
  t.onerror && cD(t, "onerror", e => function (n) {
    return bzy(n), e.call(this, n);
  });
}
function _zy(t) {
  try {
    if (t && typeof t == "object" && "code" in t && "message" in t) {
      const e = t;
      if (e.code === -32603 || e.code >= -32099 && e.code <= -32e3) {
        const i = new Error(e.message);
        i.name = `JsonRpcError_${e.code}`, A4t(i, "protocol");
      }
    }
  } catch {}
}
function bzy(t) {
  try {
    A4t(t, "transport");
  } catch {}
}
var yzy = L({
  "transport.js"() {
    "use strict";

    E(), nR(), rZ(), Ste(), Kqy(), Mcd(), hud(), cud(), pzy(), V_r();
  }
});
function Szy(t) {
  if (T2o.has(t) || !jqy(t)) return t;
  const e = t;
  return cD(e, "connect", n => async function (i, ...r) {
    const s = await n.call(this, i, ...r);
    return mzy(i), fzy(i), gzy(i), vzy(i), s;
  }), Lqy(e), T2o.add(t), t;
}
var T2o,
  kzy = L({
    "index.js"() {
      "use strict";

      E(), Ste(), Oqy(), yzy(), V_r(), T2o = new WeakSet();
    }
  });
function Y_r(t, e = {}, n = qb()) {
  const {
      message: i,
      name: r,
      email: s,
      url: o,
      source: a,
      associatedEventId: l,
      tags: c
    } = t,
    u = {
      contexts: {
        feedback: {
          contact_email: s,
          name: r,
          message: i,
          url: o,
          source: a,
          associated_event_id: l
        }
      },
      type: "feedback",
      level: "info",
      tags: c
    },
    d = n?.getClient() || lh();
  return d && d.emit("beforeSendFeedback", u, e), n.captureEvent(u, e);
}
var wzy = L({
    "feedback.js"() {
      "use strict";

      E(), nR();
    }
  }),
  E2o = {};
fa(E2o, {
  debug: () => Tzy,
  error: () => xzy,
  fatal: () => Azy,
  fmt: () => R_r,
  info: () => Ezy,
  trace: () => Czy,
  warn: () => Izy
});
function cpn(t, e, n, i, r) {
  Jhn({
    level: t,
    message: e,
    attributes: n,
    severityNumber: r
  }, i);
}
function Czy(t, e, {
  scope: n
} = {}) {
  cpn("trace", t, e, n);
}
function Tzy(t, e, {
  scope: n
} = {}) {
  cpn("debug", t, e, n);
}
function Ezy(t, e, {
  scope: n
} = {}) {
  cpn("info", t, e, n);
}
function Izy(t, e, {
  scope: n
} = {}) {
  cpn("warn", t, e, n);
}
function xzy(t, e, {
  scope: n
} = {}) {
  cpn("error", t, e, n);
}
function Azy(t, e, {
  scope: n
} = {}) {
  cpn("fatal", t, e, n);
}
var Rzy = L({
  "public-api.js"() {
    "use strict";

    E(), IJn(), Sld();
  }
});
function I2o(t, e, n) {
  return "util" in t_ && typeof t_.util.format == "function" ? t_.util.format(...t) : Pzy(t, e, n);
}
function Pzy(t, e, n) {
  return t.map(i => mke(i) ? String(i) : JSON.stringify(wte(i, e, n))).join(" ");
}
function Mzy(t) {
  return /%[sdifocO]/.test(t);
}
function Dzy(t, e) {
  const n = {},
    i = new Array(e.length).fill("{}").join(" ");
  return n["sentry.message.template"] = `${t} ${i}`, e.forEach((r, s) => {
    n[`sentry.message.parameter.${s}`] = r;
  }), n;
}
var _ud = L({
    "utils.js"() {
      "use strict";

      E(), Cj(), _4t(), m8();
    }
  }),
  bud,
  x2o,
  yud,
  X_r,
  Nzy = L({
    "console-integration.js"() {
      "use strict";

      E(), nR(), QR(), L_r(), sZ(), rW(), JC(), IJn(), _ud(), bud = "ConsoleLogs", x2o = {
        [YE]: "auto.log.console"
      }, yud = (t = {}) => {
        const e = t.levels || Fhn;
        return {
          name: bud,
          setup(n) {
            const {
              enableLogs: i,
              normalizeDepth: r = 3,
              normalizeMaxBreadth: s = 1e3
            } = n.getOptions();
            if (!i) {
              of && so.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
              return;
            }
            spn(({
              args: o,
              level: a
            }) => {
              if (lh() !== n || !e.includes(a)) return;
              const l = o[0],
                c = o.slice(1);
              if (a === "assert") {
                if (!l) {
                  const p = c.length > 0 ? `Assertion failed: ${I2o(c, r, s)}` : "Assertion failed";
                  Jhn({
                    level: "error",
                    message: p,
                    attributes: x2o
                  });
                }
                return;
              }
              const u = a === "log",
                d = o.length > 1 && typeof o[0] == "string" && !Mzy(o[0]),
                h = {
                  ...x2o,
                  ...(d ? Dzy(l, c) : {})
                };
              Jhn({
                level: u ? "info" : a,
                message: I2o(o, r, s),
                severityNumber: u ? 10 : void 0,
                attributes: h
              });
            });
          }
        };
      }, X_r = yud;
    }
  }),
  Q_r = {};
fa(Q_r, {
  count: () => Lzy,
  distribution: () => Fzy,
  gauge: () => Ozy
});
function A2o(t, e, n, i) {
  zad({
    type: t,
    name: e,
    value: n,
    unit: i?.unit,
    attributes: i?.attributes
  }, {
    scope: i?.scope
  });
}
function Lzy(t, e = 1, n) {
  A2o("counter", t, e, n);
}
function Ozy(t, e, n) {
  A2o("gauge", t, e, n);
}
function Fzy(t, e, n) {
  A2o("distribution", t, e, n);
}
var Bzy = L({
  "public-api.js"() {
    "use strict";

    E(), PRo();
  }
});
function R2o(t = {}) {
  const e = new Set(t.levels ?? Sud),
    n = t.client;
  return {
    log(i) {
      const {
          type: r,
          level: s,
          message: o,
          args: a,
          tag: l,
          date: c,
          ...u
        } = i,
        d = n || lh();
      if (!d) return;
      const h = Uzy(r, s);
      if (!e.has(h)) return;
      const {
          normalizeDepth: p = 3,
          normalizeMaxBreadth: f = 1e3
        } = d.getOptions(),
        g = [];
      o && g.push(o), a && a.length > 0 && g.push(I2o(a, p, f));
      const _ = g.join(" ");
      u["sentry.origin"] = "auto.log.consola", l && (u["consola.tag"] = l), r && (u["consola.type"] = r), s != null && typeof s == "number" && (u["consola.level"] = s), Jhn({
        level: h,
        message: _,
        attributes: u
      });
    }
  };
}
function Uzy(t, e) {
  if (t === "verbose") return "debug";
  if (t === "silent") return "trace";
  if (t) {
    const n = kud[t];
    if (n) return n;
  }
  if (typeof e == "number") {
    const n = wud[e];
    if (n) return n;
  }
  return "info";
}
var Sud,
  kud,
  wud,
  jzy = L({
    "consola.js"() {
      "use strict";

      E(), nR(), IJn(), _ud(), Sud = ["trace", "debug", "info", "warn", "error", "fatal"], kud = {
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
      }, wud = {
        0: "fatal",
        1: "warn",
        2: "info",
        3: "info",
        4: "debug",
        5: "trace"
      };
    }
  }),
  Cud,
  LJn,
  Ide,
  Z_r,
  OJn,
  J_r,
  FJn,
  ebr,
  BJn,
  P2o,
  j_t,
  R4t,
  P4t,
  Tud,
  Wet,
  Get,
  M4t,
  D4t,
  Zje,
  eAe,
  tbr,
  UJn,
  Jje,
  Eud,
  Iud,
  M2o,
  upn,
  xud,
  Aud,
  Rud,
  Pud,
  Mud,
  D2o,
  N2o,
  tAe = L({
    "gen-ai-attributes.js"() {
      "use strict";

      E(), Cud = "gen_ai.prompt", LJn = "gen_ai.system", Ide = "gen_ai.request.model", Z_r = "gen_ai.request.stream", OJn = "gen_ai.request.temperature", J_r = "gen_ai.request.max_tokens", FJn = "gen_ai.request.frequency_penalty", ebr = "gen_ai.request.presence_penalty", BJn = "gen_ai.request.top_p", P2o = "gen_ai.request.top_k", j_t = "gen_ai.response.finish_reasons", R4t = "gen_ai.response.model", P4t = "gen_ai.response.id", Tud = "gen_ai.response.stop_reason", Wet = "gen_ai.usage.input_tokens", Get = "gen_ai.usage.output_tokens", M4t = "gen_ai.usage.total_tokens", D4t = "gen_ai.operation.name", Zje = "gen_ai.request.messages", eAe = "gen_ai.response.text", tbr = "gen_ai.request.available_tools", UJn = "gen_ai.response.streaming", Jje = "gen_ai.response.tool_calls", Eud = "gen_ai.usage.cache_creation_input_tokens", Iud = "gen_ai.usage.cache_read_input_tokens", M2o = "gen_ai.usage.input_tokens.cache_write", upn = "gen_ai.usage.input_tokens.cached", xud = "openai.response.id", Aud = "openai.response.model", Rud = "openai.response.timestamp", Pud = "openai.usage.completion_tokens", Mud = "openai.usage.prompt_tokens", D2o = {
        CHAT: "chat",
        RESPONSES: "responses"
      }, N2o = "anthropic.response.timestamp";
    }
  });
function L2o(t, e) {
  if (jJn(t) <= e) return t;
  let n = 0,
    i = t.length,
    r = "";
  for (; n <= i;) {
    const s = Math.floor((n + i) / 2),
      o = t.slice(0, s);
    jJn(o) <= e ? (r = o, n = s + 1) : i = s - 1;
  }
  return r;
}
function $zy(t) {
  return typeof t == "string" ? t : t.text;
}
function Dud(t, e) {
  return typeof t == "string" ? e : {
    ...t,
    text: e
  };
}
function Hzy(t) {
  return t !== null && typeof t == "object" && "content" in t && typeof t.content == "string";
}
function Wzy(t) {
  return t !== null && typeof t == "object" && "parts" in t && Array.isArray(t.parts) && t.parts.length > 0;
}
function Gzy(t, e) {
  const n = {
      ...t,
      content: ""
    },
    i = $Jn(n),
    r = e - i;
  if (r <= 0) return [];
  const s = L2o(t.content, r);
  return [{
    ...t,
    content: s
  }];
}
function qzy(t, e) {
  const {
      parts: n
    } = t,
    i = n.map(a => Dud(a, "")),
    r = $Jn({
      ...t,
      parts: i
    });
  let s = e - r;
  if (s <= 0) return [];
  const o = [];
  for (const a of n) {
    const l = $zy(a),
      c = jJn(l);
    if (c <= s) o.push(a), s -= c;else if (o.length === 0) {
      const u = L2o(l, s);
      u && o.push(Dud(a, u));
      break;
    } else break;
  }
  return o.length > 0 ? [{
    ...t,
    parts: o
  }] : [];
}
function zzy(t, e) {
  return !t || typeof t != "object" ? [] : Hzy(t) ? Gzy(t, e) : Wzy(t) ? qzy(t, e) : [];
}
function Vzy(t, e) {
  if (!Array.isArray(t) || t.length === 0 || $Jn(t) <= e) return t;
  const i = t.map($Jn);
  let r = 0,
    s = t.length;
  for (let o = t.length - 1; o >= 0; o--) {
    const a = i[o];
    if (a && r + a > e) break;
    a && (r += a), s = o;
  }
  if (s === t.length) {
    const o = t[t.length - 1];
    return zzy(o, e);
  }
  return t.slice(s);
}
function Kzy(t) {
  return Vzy(t, O2o);
}
function Yzy(t) {
  return L2o(t, O2o);
}
var O2o,
  jJn,
  $Jn,
  Xzy = L({
    "messageTruncation.js"() {
      "use strict";

      E(), O2o = 2e4, jJn = t => new TextEncoder().encode(t).length, $Jn = t => jJn(JSON.stringify(t));
    }
  });
function HJn(t) {
  return t.includes("messages") ? "messages" : t.includes("completions") ? "completions" : t.includes("models") ? "models" : t.includes("chat") ? "chat" : t.split(".").pop() || "unknown";
}
function nbr(t) {
  return `gen_ai.${HJn(t)}`;
}
function Nud(t, e) {
  return t ? `${t}.${e}` : e;
}
function F2o(t, e, n, i, r) {
  if (e !== void 0 && t.setAttributes({
    [Wet]: e
  }), n !== void 0 && t.setAttributes({
    [Get]: n
  }), e !== void 0 || n !== void 0 || i !== void 0 || r !== void 0) {
    const s = (e ?? 0) + (n ?? 0) + (i ?? 0) + (r ?? 0);
    t.setAttributes({
      [M4t]: s
    });
  }
}
function $_t(t) {
  if (typeof t == "string") return Yzy(t);
  if (Array.isArray(t)) {
    const e = Kzy(t);
    return JSON.stringify(e);
  }
  return JSON.stringify(t);
}
var WJn = L({
    "utils.js"() {
      "use strict";

      E(), tAe(), Xzy();
    }
  }),
  ibr,
  Lud = L({
    "constants.js"() {
      "use strict";

      E(), ibr = new Map();
    }
  });
function Qzy(t, e) {
  const n = t.parent_span_id;
  if (!n) return;
  const i = t.data[Wet],
    r = t.data[Get];
  if (typeof i == "number" || typeof r == "number") {
    const s = e.get(n) || {
      inputTokens: 0,
      outputTokens: 0
    };
    typeof i == "number" && (s.inputTokens += i), typeof r == "number" && (s.outputTokens += r), e.set(n, s);
  }
}
function Oud(t, e) {
  const n = e.get(t.span_id);
  !n || !t.data || (n.inputTokens > 0 && (t.data[Wet] = n.inputTokens), n.outputTokens > 0 && (t.data[Get] = n.outputTokens), (n.inputTokens > 0 || n.outputTokens > 0) && (t.data["gen_ai.usage.total_tokens"] = n.inputTokens + n.outputTokens));
}
function Zzy(t) {
  return ibr.get(t);
}
function Jzy(t) {
  ibr.delete(t);
}
var Fud = L({
    "utils.js"() {
      "use strict";

      E(), tAe(), Lud();
    }
  }),
  B2o,
  Bud,
  Uud,
  jud,
  $ud,
  Hud,
  Wud,
  e$e,
  Gud,
  qud,
  zud,
  Vud,
  Kud,
  Yud,
  U2o,
  rbr,
  sbr,
  j2o,
  $2o,
  Xud,
  Qud,
  eVy = L({
    "vercel-ai-attributes.js"() {
      "use strict";

      E(), B2o = "ai.prompt", Bud = "ai.schema", Uud = "ai.response.object", jud = "ai.response.text", $ud = "ai.response.toolCalls", Hud = "ai.prompt.messages", Wud = "ai.prompt.tools", e$e = "ai.model.id", Gud = "ai.model.provider", qud = "ai.response.providerMetadata", zud = "ai.usage.cachedInputTokens", Vud = "ai.telemetry.functionId", Kud = "ai.usage.completionTokens", Yud = "ai.usage.promptTokens", U2o = "gen_ai.response.model", rbr = "gen_ai.usage.input_tokens", sbr = "gen_ai.usage.output_tokens", j2o = "ai.toolCall.name", $2o = "ai.toolCall.id", Xud = "ai.toolCall.args", Qud = "ai.toolCall.result";
    }
  });
function Zud(t, e) {
  t.setAttribute(YE, e);
}
function tVy(t) {
  const {
    data: e,
    description: n
  } = zb(t);
  if (!n) return;
  if (e[j2o] && e[$2o] && n === "ai.toolCall") {
    rVy(t, e);
    return;
  }
  const i = e[e$e],
    r = e[Gud];
  typeof i != "string" || typeof r != "string" || !i || !r || sVy(t, n, e);
}
function nVy(t) {
  if (t.type === "transaction" && t.spans) {
    const e = new Map();
    for (const i of t.spans) iVy(i), Qzy(i, e);
    for (const i of t.spans) i.op === "gen_ai.invoke_agent" && Oud(i, e);
    const n = t.contexts?.trace;
    n && n.op === "gen_ai.invoke_agent" && Oud(n, e);
  }
  return t;
}
function iVy(t) {
  const {
    data: e,
    origin: n
  } = t;
  if (n === "auto.vercelai.otel") {
    eve(e, Kud, sbr), eve(e, Yud, rbr), eve(e, zud, upn), typeof e[sbr] == "number" && typeof e[rbr] == "number" && (e["gen_ai.usage.total_tokens"] = e[sbr] + e[rbr]), eve(e, Hud, "gen_ai.request.messages"), eve(e, jud, "gen_ai.response.text"), eve(e, $ud, "gen_ai.response.tool_calls"), eve(e, Uud, "gen_ai.response.object"), eve(e, Wud, "gen_ai.request.available_tools"), eve(e, Xud, "gen_ai.tool.input"), eve(e, Qud, "gen_ai.tool.output"), eve(e, Bud, "gen_ai.request.schema"), aVy(e);
    for (const i of Object.keys(e)) i.startsWith("ai.") && eve(e, i, `vercel.${i}`);
  }
}
function eve(t, e, n) {
  t[e] != null && (t[n] = t[e], delete t[e]);
}
function rVy(t, e) {
  Zud(t, "auto.vercelai.otel"), t.setAttribute(Ax, "gen_ai.execute_tool"), eve(e, j2o, "gen_ai.tool.name"), eve(e, $2o, "gen_ai.tool.call.id");
  const n = e["gen_ai.tool.call.id"];
  typeof n == "string" && ibr.set(n, t), e["gen_ai.tool.type"] || t.setAttribute("gen_ai.tool.type", "function");
  const i = e["gen_ai.tool.name"];
  i && t.updateName(`execute_tool ${i}`);
}
function sVy(t, e, n) {
  Zud(t, "auto.vercelai.otel");
  const i = e.replace("ai.", "");
  t.setAttribute("ai.pipeline.name", i), t.updateName(i);
  const r = n[Vud];
  if (r && typeof r == "string" && (t.updateName(`${i} ${r}`), t.setAttribute("gen_ai.function_id", r)), n[B2o]) {
    const s = $_t(n[B2o]);
    t.setAttribute("gen_ai.prompt", s);
  }
  if (n[e$e] && !n[U2o] && t.setAttribute(U2o, n[e$e]), t.setAttribute("ai.streaming", e.includes("stream")), e === "ai.generateText") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.generateText.doGenerate") {
    t.setAttribute(Ax, "gen_ai.generate_text"), t.updateName(`generate_text ${n[e$e]}`);
    return;
  }
  if (e === "ai.streamText") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.streamText.doStream") {
    t.setAttribute(Ax, "gen_ai.stream_text"), t.updateName(`stream_text ${n[e$e]}`);
    return;
  }
  if (e === "ai.generateObject") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.generateObject.doGenerate") {
    t.setAttribute(Ax, "gen_ai.generate_object"), t.updateName(`generate_object ${n[e$e]}`);
    return;
  }
  if (e === "ai.streamObject") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.streamObject.doStream") {
    t.setAttribute(Ax, "gen_ai.stream_object"), t.updateName(`stream_object ${n[e$e]}`);
    return;
  }
  if (e === "ai.embed") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.embed.doEmbed") {
    t.setAttribute(Ax, "gen_ai.embed"), t.updateName(`embed ${n[e$e]}`);
    return;
  }
  if (e === "ai.embedMany") {
    t.setAttribute(Ax, "gen_ai.invoke_agent");
    return;
  }
  if (e === "ai.embedMany.doEmbed") {
    t.setAttribute(Ax, "gen_ai.embed_many"), t.updateName(`embed_many ${n[e$e]}`);
    return;
  }
  if (e.startsWith("ai.stream")) {
    t.setAttribute(Ax, "ai.run");
    return;
  }
}
function oVy(t) {
  t.on("spanStart", tVy), t.addEventProcessor(Object.assign(nVy, {
    id: "VercelAiEventProcessor"
  }));
}
function aVy(t) {
  const e = t[qud];
  if (e) try {
    const n = JSON.parse(e);
    if (n.openai && (MOe(t, upn, n.openai.cachedPromptTokens), MOe(t, "gen_ai.usage.output_tokens.reasoning", n.openai.reasoningTokens), MOe(t, "gen_ai.usage.output_tokens.prediction_accepted", n.openai.acceptedPredictionTokens), MOe(t, "gen_ai.usage.output_tokens.prediction_rejected", n.openai.rejectedPredictionTokens), MOe(t, "gen_ai.conversation.id", n.openai.responseId)), n.anthropic) {
      const i = n.anthropic.usage?.cache_read_input_tokens ?? n.anthropic.cacheReadInputTokens;
      MOe(t, upn, i);
      const r = n.anthropic.usage?.cache_creation_input_tokens ?? n.anthropic.cacheCreationInputTokens;
      MOe(t, M2o, r);
    }
    n.bedrock?.usage && (MOe(t, upn, n.bedrock.usage.cacheReadInputTokens), MOe(t, M2o, n.bedrock.usage.cacheWriteInputTokens)), n.deepseek && (MOe(t, upn, n.deepseek.promptCacheHitTokens), MOe(t, "gen_ai.usage.input_tokens.cache_miss", n.deepseek.promptCacheMissTokens));
  } catch {}
}
function MOe(t, e, n) {
  n != null && (t[e] = n);
}
var lVy = L({
    "index.js"() {
      "use strict";

      E(), rW(), tAe(), WJn(), iZ(), Lud(), Fud(), eVy();
    }
  }),
  H2o,
  Jud,
  edd,
  tdd,
  obr = L({
    "constants.js"() {
      "use strict";

      E(), H2o = "OpenAI", Jud = ["responses.create", "chat.completions.create"], edd = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"], tdd = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...edd];
    }
  });
function W2o(t) {
  return t.includes("chat.completions") ? D2o.CHAT : t.includes("responses") ? D2o.RESPONSES : t.split(".").pop() || "unknown";
}
function ndd(t) {
  return `gen_ai.${W2o(t)}`;
}
function cVy(t) {
  return Jud.includes(t);
}
function uVy(t, e) {
  return t ? `${t}.${e}` : e;
}
function dVy(t) {
  return t !== null && typeof t == "object" && "object" in t && t.object === "chat.completion";
}
function hVy(t) {
  return t !== null && typeof t == "object" && "object" in t && t.object === "response";
}
function pVy(t) {
  return t !== null && typeof t == "object" && "type" in t && typeof t.type == "string" && t.type.startsWith("response.");
}
function mVy(t) {
  return t !== null && typeof t == "object" && "object" in t && t.object === "chat.completion.chunk";
}
function G2o(t, e, n, i) {
  e !== void 0 && t.setAttributes({
    [Mud]: e,
    [Wet]: e
  }), n !== void 0 && t.setAttributes({
    [Pud]: n,
    [Get]: n
  }), i !== void 0 && t.setAttributes({
    [M4t]: i
  });
}
function q2o(t, e, n, i) {
  t.setAttributes({
    [xud]: e,
    [P4t]: e
  }), t.setAttributes({
    [Aud]: n,
    [R4t]: n
  }), t.setAttributes({
    [Rud]: new Date(i * 1e3).toISOString()
  });
}
var idd = L({
  "utils.js"() {
    "use strict";

    E(), tAe(), obr();
  }
});
function fVy(t, e) {
  for (const n of t) {
    const i = n.index;
    if (!(i === void 0 || !n.function)) if (!(i in e.chatCompletionToolCalls)) e.chatCompletionToolCalls[i] = {
      ...n,
      function: {
        name: n.function.name,
        arguments: n.function.arguments || ""
      }
    };else {
      const r = e.chatCompletionToolCalls[i];
      n.function.arguments && r?.function && (r.function.arguments += n.function.arguments);
    }
  }
}
function gVy(t, e, n) {
  e.responseId = t.id ?? e.responseId, e.responseModel = t.model ?? e.responseModel, e.responseTimestamp = t.created ?? e.responseTimestamp, t.usage && (e.promptTokens = t.usage.prompt_tokens, e.completionTokens = t.usage.completion_tokens, e.totalTokens = t.usage.total_tokens);
  for (const i of t.choices ?? []) n && (i.delta?.content && e.responseTexts.push(i.delta.content), i.delta?.tool_calls && fVy(i.delta.tool_calls, e)), i.finish_reason && e.finishReasons.push(i.finish_reason);
}