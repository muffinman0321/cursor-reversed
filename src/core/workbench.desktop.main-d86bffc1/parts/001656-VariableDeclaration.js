var Gbe,
  Mvh,
  Dvh,
  Pvh,
  Lvh,
  ywo,
  Nvh,
  Ovh,
  Fvh,
  Bvh,
  Uvh,
  $vh,
  pd_ = W({
    "schemas.js"() {
      I(), Iqt(), zBn(), ivh(), od_(), hvh(), Gbe = PA("ZodMiniType", (e, t) => {
        if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        qoe.init(e, t), e.def = t, e.parse = (n, i) => avh(e, n, i, {
          callee: e.parse
        }), e.safeParse = (n, i) => vwo(e, n, i), e.parseAsync = async (n, i) => lvh(e, n, i, {
          callee: e.parseAsync
        }), e.safeParseAsync = async (n, i) => _wo(e, n, i), e.check = (...n) => e.clone({
          ...t,
          checks: [...(t.checks ?? []), ...n.map(i => typeof i == "function" ? {
            _zod: {
              check: i,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : i)]
        }), e.clone = (n, i) => ju_(e, n, i), e.brand = () => e, e.register = (n, i) => (n.add(e, i), e);
      }), Mvh = PA("ZodMiniString", (e, t) => {
        bvh.init(e, t), Gbe.init(e, t);
      }), Dvh = PA("ZodMiniNumber", (e, t) => {
        yvh.init(e, t), Gbe.init(e, t);
      }), Pvh = PA("ZodMiniNever", (e, t) => {
        Svh.init(e, t), Gbe.init(e, t);
      }), Lvh = PA("ZodMiniArray", (e, t) => {
        kvh.init(e, t), Gbe.init(e, t);
      }), ywo = PA("ZodMiniObject", (e, t) => {
        wvh.init(e, t), Gbe.init(e, t), aNe(e, "shape", () => t.shape);
      }), Nvh = PA("ZodMiniUnion", (e, t) => {
        Cvh.init(e, t), Gbe.init(e, t);
      }), Ovh = PA("ZodMiniRecord", (e, t) => {
        Tvh.init(e, t), Gbe.init(e, t);
      }), Fvh = PA("ZodMiniEnum", (e, t) => {
        Evh.init(e, t), Gbe.init(e, t);
      }), Bvh = PA("ZodMiniLiteral", (e, t) => {
        Ivh.init(e, t), Gbe.init(e, t);
      }), Uvh = PA("ZodMiniOptional", (e, t) => {
        xvh.init(e, t), Gbe.init(e, t);
      }), $vh = PA("ZodMiniCatch", (e, t) => {
        Avh.init(e, t), Gbe.init(e, t);
      });
    }
  });
function md_(e) {
  if (e === void 0) return;
  const t = e.CLIENT_ID.trim(),
    n = e.CLIENT_SECRET?.trim() ?? "";
  if (t === "" && n === "") return;
  const i = {
    ...e,
    CLIENT_ID: t,
    CLIENT_SECRET: n
  };
  return n === "" && delete i.CLIENT_SECRET, i;
}
function gd_(e) {
  return Object.fromEntries(Object.entries(e).map(([t, n]) => [t.trim(), n.trim()]).filter(([t, n]) => t !== "" && n !== ""));
}
function fd_(e, t) {
  if ("command" in t) {
    if (t.command.trim() === "") return new XBn("no_transport", "Command is required.");
  } else {
    if (t.url.trim() === "") return new XBn("no_transport", "URL is required.");
    if (t.auth !== void 0 && t.auth.CLIENT_ID.trim() === "" && (t.auth.CLIENT_SECRET?.trim() ?? "") !== "") return new XBn("client_id_required", "Client ID is required when a client secret is set.");
  }
  return e.trim() === "" ? new XBn("blank_name", "Server name is required and must be a non-empty string.") : void 0;
}
var Hvh,
  Wvh,
  Gvh,
  jvh,
  Vvh,
  qvh,
  XBn,
  vd_ = W({
    "index.js"() {
      "use strict";

      I(), pd_(), ivh(), Hvh = 128 * 1024, Wvh = jQi({
        CLIENT_ID: CZ(),
        CLIENT_SECRET: $te(CZ()),
        scopes: $te(GQi(CZ()))
      }), Gvh = ld_({
        caBundle: CZ().check(td_(), Ju_(1), Qu_(Hvh))
      }), jvh = jQi({
        type: $te(dd_("stdio")),
        command: CZ(),
        args: $te(GQi(CZ())),
        env: $te(bwo(CZ(), CZ())),
        envFile: $te(CZ()),
        cwd: $te(CZ()),
        enabledTools: $te(GQi(CZ())),
        startupTimeoutSec: hd_($te(ad_().check(Zu_())), void 0)
      }), Vvh = jQi({
        type: $te(Rvh(["http", "sse"])),
        url: CZ(),
        headers: $te(bwo(CZ(), CZ())),
        auth: $te(Wvh),
        tls: $te(Gvh),
        placement: $te(Rvh(["server", "client"])),
        enabledTools: $te(GQi(CZ()))
      }), qvh = ud_([jvh, Vvh]), jQi({
        mcpServers: bwo(CZ(), qvh)
      }), XBn = class extends Error {
        constructor(e, t) {
          super(t), this.name = "McpConfigError", this.problem = e;
        }
      };
    }
  });
function _d_(e) {
  const t = new URL(qQi);
  return t.port = String(e), t.toString();
}
function bd_(e) {
  try {
    const t = new URL(e);
    if (t.protocol !== "http:") return !1;
    const n = t.hostname;
    return n === "localhost" || n === "127.0.0.1" || n === "[::1]";
  } catch {
    return !1;
  }
}
function yd_(e) {
  const t = e.redirectUrl ?? qQi;
  if (!bd_(t)) return t;
  const n = new URL(t);
  return n.hostname = i_h, n.toString();
}
var ZBn,
  Swo,
  kwo,
  Ynt,
  VQi,
  zvh,
  Kvh,
  Yvh,
  wwo,
  Xvh,
  Zvh,
  Qvh,
  qQi,
  Jvh,
  e_h,
  Cwo,
  t_h,
  n_h,
  i_h,
  Sd_ = W({
    "mcp.js"() {
      "use strict";

      I(), ZBn = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", Swo = "https://grok.com/connectors-oauth-exchange-code/", kwo = "https://x.com/i/connectors/oauth_callback", Ynt = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, VQi = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [Swo, kwo]
      }, zvh = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, Kvh = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, Yvh = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, new Set(Object.values(Kvh)), new Set(Object.values(Yvh)), wwo = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, Xvh = new Map([["gmailmcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ...Ynt,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", VQi], ["mcp.money-staging.x.com", VQi], ["mcp.money.x.com", VQi], ["connectors-gateway.grok.gcp.mouseion.dev", wwo], ["connectors-gateway.grok.com", wwo], ["mcp.hubspot.com", zvh], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), Zvh = "https://gtm-api.corp.anysphere.co", new URL(Zvh), new Set([...Xvh].filter(([, e]) => e.provider === "google-workspace").map(([e]) => e)), Qvh = "grokbot://mcp/oauth/callback", qQi = "http://localhost:8787/callback", Jvh = "gb", e_h = "gw", Cwo = "gd", t_h = "xa", n_h = [18787, 28787, 31787], new Map([[Jvh, Qvh], [e_h, Swo], [Cwo, qQi], [t_h, kwo], ...n_h.map(e => [`${Cwo}${e}`, _d_(e)])]), i_h = "127.0.0.1", yd_({});
    }
  });
import { jsxs as D7e, jsx as u0, Fragment as zQi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Two } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as r_h, useState as KQi, useEffectEvent as kd_, useEffect as s_h, useCallback as QBn, useId as o_h } from "./react-runtime/react/esm-index-production.js";
function Ewo() {
  return {
    root: c_h.base,
    json: p_h.base,
    error: m_h.base,
    footer: g_h.base,
    footerActions: f_h.base,
    entry: u_h.base,
    entryInputPair: d_h.base,
    entryInput: h_h.base
  };
}
function wd_(e) {
  return {
    field: [Iwo.base, e.layout === "row" ? Iwo.row : null],
    label: [xwo.base, e.layout === "row" ? xwo.row : null],
    control: l_h.base
  };
}
function JBn({
  value: e,
  onChange: t,
  existingNames: n = [],
  normalizeName: i,
  initialDraft: r,
  actions: s,
  alert: o,
  disabled: a = !1,
  autoFocus: c = !1,
  identityReadOnly: l = !1,
  remoteOnly: u = !1
}) {
  const h = r_h(e),
    p = r_h(e?.name),
    [g, f] = KQi(() => XQi(e, r)),
    [v, b] = KQi(null),
    [y, w] = KQi(!1),
    [E, x] = KQi(""),
    A = kd_(K => XQi(K, r));
  s_h(() => {
    e !== h.current && (h.current = e, p.current = e?.name, f(A(e)), b(null), w(!1), x(""));
  }, [e]);
  const M = QBn(K => {
    z0v(K, h.current) || (h.current = K, t(K));
  }, [t]);
  s_h(() => {
    if (y) return;
    const K = b_h(g, n, p.current, i);
    b(K.error), M(K.value);
  }, [g, n, M, y, i]);
  const D = QBn(K => {
      f(K);
    }, []),
    L = QBn(K => {
      const Q = K.target.value;
      if (x(Q), Q.trim() === "") {
        b(null), M(null);
        return;
      }
      try {
        const te = V6s(Q);
        if (u && te.type === "STDIO") {
          b(Dwo), M(null);
          return;
        }
        if (i !== void 0 && i(te.name) === "") {
          b("Name must contain at least one letter or number."), M(null);
          return;
        }
        if (q6s(te.name, n, p.current, i)) {
          b(`A server named "${te.name}" already exists.`), M(null);
          return;
        }
        const ee = Mwo(te);
        if (ee !== void 0) {
          b(ee.message), M(null);
          return;
        }
        b(null), M(te);
      } catch (te) {
        b(te instanceof Error ? te.message : String(te)), M(null);
      }
    }, [M, n, i, u]),
    O = QBn(() => {
      x(Ryu(ZQi(g))), b(null), w(!0);
    }, [g]),
    F = QBn(() => {
      if (E.trim() !== "" && E !== Ryu(ZQi(g))) try {
        const K = V6s(E);
        if (u && K.type === "STDIO") {
          b(Dwo);
          return;
        }
        f(XQi(K));
      } catch (K) {
        b(K instanceof Error ? K.message : String(K));
        return;
      }
      b(null), w(!1);
    }, [g, E, u]),
    H = o_h(),
    B = o_h(),
    G = Ewo(),
    j = dc(G.root),
    q = {
      className: ri("ui-mcp-server-form", j.className),
      style: j.style
    },
    z = dc(G.json),
    Y = dc(G.error),
    Z = dc(G.footer),
    X = dc(G.footerActions);
  return D7e("div", {
    className: q.className,
    style: q.style,
    children: [y ? u0(m_, {
      layout: "textarea",
      size: "lg",
      children: u0(m_.Textarea, {
        "aria-label": "MCP server JSON",
        className: z.className,
        style: z.style,
        value: E,
        rows: 14,
        autoResize: !1,
        disabled: a,
        onChange: L,
        spellCheck: !1,
        placeholder: u ? '{ "example": { "url": "https://example.com/mcp" } }' : '{ "example": { "command": "node server.js" } }'
      })
    }) : D7e(zQi, {
      children: [!l && D7e(zQi, {
        children: [u0(Xnt, {
          htmlFor: H,
          label: "Name",
          layout: "row",
          children: u0(m_, {
            size: "lg",
            children: u0(m_.Input, {
              autoFocus: c,
              disabled: a,
              id: H,
              value: g.name,
              onChange: K => D(Q => ({
                ...Q,
                name: K.target.value
              })),
              placeholder: "Name",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), u ? null : u0(Xnt, {
          labelId: B,
          label: "Type",
          layout: "row",
          children: D7e(FUi, {
            "aria-labelledby": B,
            disabled: a,
            fullWidth: !0,
            size: "lg",
            value: g.type,
            onValueChange: K => D(Q => ({
              ...Q,
              type: K
            })),
            children: [u0(FUi.Item, {
              value: "HTTP",
              children: "Remote HTTPS"
            }), u0(FUi.Item, {
              value: "STDIO",
              children: "Command"
            })]
          })
        })]
      }), g.type === "STDIO" ? D7e(zQi, {
        children: [u0(Xnt, {
          label: "Command",
          layout: "row",
          children: u0(m_, {
            size: "lg",
            children: u0(m_.Input, {
              disabled: a || l,
              value: g.command,
              onChange: K => D(Q => ({
                ...Q,
                command: K.target.value
              })),
              placeholder: "npx",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), u0(Cd_, {
          disabled: a,
          label: "Arguments",
          placeholder: "Argument",
          entries: g.args,
          onChange: K => D(Q => ({
            ...Q,
            args: K
          }))
        }), u0(a_h, {
          disabled: a,
          label: "Secrets",
          entries: g.env,
          onChange: K => D(Q => ({
            ...Q,
            env: K
          }))
        })]
      }) : D7e(zQi, {
        children: [u0(Xnt, {
          label: "Server URL",
          layout: "row",
          children: u0(m_, {
            size: "lg",
            children: u0(m_.Input, {
              disabled: a || l,
              type: "url",
              value: g.url,
              onChange: K => D(Q => ({
                ...Q,
                url: K.target.value
              })),
              placeholder: "https://example.com/mcp",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), u0(a_h, {
          disabled: a,
          label: "HTTP headers",
          entries: g.headers,
          onChange: K => D(Q => ({
            ...Q,
            headers: K
          }))
        }), u0(Xnt, {
          label: "Client ID",
          layout: "row",
          children: u0(m_, {
            size: "lg",
            children: u0(m_.Input, {
              disabled: a,
              value: g.authClientId,
              onChange: K => D(Q => ({
                ...Q,
                authClientId: K.target.value
              })),
              placeholder: "OAuth Client ID (optional)",
              autoComplete: "off"
            })
          })
        }), u0(Xnt, {
          label: "Client Secret",
          layout: "row",
          children: u0(m_, {
            size: "lg",
            children: u0(m_.Input, {
              disabled: a,
              value: g.authClientSecret,
              onChange: K => D(Q => ({
                ...Q,
                authClientSecret: g.authClientSecret === ZBn ? K.target.value.replaceAll("\u2022", "") : K.target.value
              })),
              onFocus: K => {
                g.authClientSecret === ZBn && K.currentTarget.select();
              },
              placeholder: "OAuth Client Secret (optional)",
              autoComplete: "off"
            })
          })
        })]
      })]
    }), v !== null && u0("div", {
      className: Y.className,
      role: "alert",
      style: Y.style,
      children: v
    }), o, D7e("div", {
      className: Z.className,
      style: Z.style,
      children: [u0(Sr, {
        disabled: a,
        type: "button",
        variant: "ghost",
        size: "lg",
        onClick: y ? F : O,
        children: y ? "Edit Form" : "Edit JSON"
      }), u0("div", {
        className: X.className,
        style: X.style,
        children: s
      })]
    })]
  });
}
function Xnt(e) {
  const t = Two(22),
    {
      htmlFor: n,
      labelId: i,
      label: r,
      layout: s,
      children: o
    } = e,
    a = s === void 0 ? "stack" : s;
  let c, l, u;
  if (t[0] !== a) {
    const b = wd_({
      layout: a
    });
    c = dc(b.field), l = dc(b.label), u = dc(b.control), t[0] = a, t[1] = c, t[2] = l, t[3] = u;
  } else c = t[1], l = t[2], u = t[3];
  const h = u;
  let p;
  t[4] !== r ? (p = u0($s, {
    size: "md",
    color: "secondary",
    children: r
  }), t[4] = r, t[5] = p) : p = t[5];
  let g;
  t[6] !== n || t[7] !== l.className || t[8] !== l.style || t[9] !== i || t[10] !== p ? (g = u0("label", {
    className: l.className,
    htmlFor: n,
    id: i,
    style: l.style,
    children: p
  }), t[6] = n, t[7] = l.className, t[8] = l.style, t[9] = i, t[10] = p, t[11] = g) : g = t[11];
  let f;
  t[12] !== o || t[13] !== h.className || t[14] !== h.style ? (f = u0("div", {
    className: h.className,
    style: h.style,
    children: o
  }), t[12] = o, t[13] = h.className, t[14] = h.style, t[15] = f) : f = t[15];
  let v;
  return t[16] !== c.className || t[17] !== c.style || t[18] !== a || t[19] !== g || t[20] !== f ? (v = D7e("div", {
    className: c.className,
    "data-layout": a,
    style: c.style,
    children: [g, f]
  }), t[16] = c.className, t[17] = c.style, t[18] = a, t[19] = g, t[20] = f, t[21] = v) : v = t[21], v;
}
function Cd_(e) {
  const t = Two(24),
    {
      disabled: n,
      label: i,
      placeholder: r,
      entries: s,
      onChange: o
    } = e;
  let a;
  t[0] !== s ? (a = s.length > 0 ? s : [t5n()], t[0] = s, t[1] = a) : a = t[1];
  const c = a;
  let l, u;
  if (t[2] === Symbol.for("react.memo_cache_sentinel")) {
    const w = Ewo();
    l = dc(w.entry), u = dc(w.entryInputPair), t[2] = l, t[3] = u;
  } else l = t[2], u = t[3];
  const h = u;
  let p;
  t[4] !== o || t[5] !== c ? (p = (w, E) => {
    const x = c.findIndex(L => L.id === w),
      A = x === c.length - 1,
      M = c.map(L => L.id === w ? {
        ...L,
        value: E
      } : L),
      D = M[x];
    D !== void 0 && (A && D.value !== "" ? o([...M, t5n()]) : o(M));
  }, t[4] = o, t[5] = c, t[6] = p) : p = t[6];
  const g = p;
  let f;
  t[7] !== s || t[8] !== o ? (f = w => {
    const E = s.findIndex(A => A.id === w);
    if (E === -1 || E === s.length - 1) return;
    s[E].value.trim() === "" && o(s.filter(A => A.id !== w));
  }, t[7] = s, t[8] = o, t[9] = f) : f = t[9];
  const v = f;
  let b;
  if (t[10] !== n || t[11] !== v || t[12] !== g || t[13] !== r || t[14] !== c) {
    let w;
    t[16] !== n || t[17] !== v || t[18] !== g || t[19] !== r ? (w = E => u0("div", {
      className: l.className,
      style: l.style,
      children: u0(m_, {
        size: "lg",
        className: h.className,
        children: u0(m_.Input, {
          disabled: n,
          value: E.value,
          onChange: x => g(E.id, x.target.value),
          onBlur: () => v(E.id),
          placeholder: r,
          spellCheck: !1,
          autoComplete: "off"
        })
      })
    }, E.id), t[16] = n, t[17] = v, t[18] = g, t[19] = r, t[20] = w) : w = t[20], b = c.map(w), t[10] = n, t[11] = v, t[12] = g, t[13] = r, t[14] = c, t[15] = b;
  } else b = t[15];
  let y;
  return t[21] !== i || t[22] !== b ? (y = u0(Xnt, {
    label: i,
    children: b
  }), t[21] = i, t[22] = b, t[23] = y) : y = t[23], y;
}
function a_h(e) {
  const t = Two(23),
    {
      disabled: n,
      label: i,
      entries: r,
      onChange: s
    } = e;
  let o;
  t[0] !== r ? (o = r.length > 0 ? r : [xqt()], t[0] = r, t[1] = o) : o = t[1];
  const a = o;
  let c, l, u;
  if (t[2] === Symbol.for("react.memo_cache_sentinel")) {
    const w = Ewo();
    c = dc(w.entry), l = dc(w.entryInputPair), u = dc(w.entryInput), t[2] = c, t[3] = l, t[4] = u;
  } else c = t[2], l = t[3], u = t[4];
  const h = u;
  let p;
  t[5] !== s || t[6] !== a ? (p = (w, E, x) => {
    const A = a.findIndex(F => F.id === w),
      M = A === a.length - 1,
      D = a.map(F => F.id === w ? {
        ...F,
        [E]: x
      } : F),
      L = D[A];
    if (L === void 0) return;
    const O = L.key !== "" || L.value !== "";
    s(M && O ? [...D, xqt()] : D);
  }, t[5] = s, t[6] = a, t[7] = p) : p = t[7];
  const g = p;
  let f;
  t[8] !== r || t[9] !== s ? (f = w => {
    const E = r.findIndex(A => A.id === w);
    if (E === -1 || E === r.length - 1) return;
    const x = r[E];
    x.key.trim() === "" && x.value.trim() === "" && s(r.filter(A => A.id !== w));
  }, t[8] = r, t[9] = s, t[10] = f) : f = t[10];
  const v = f;
  let b;
  if (t[11] !== n || t[12] !== v || t[13] !== g || t[14] !== a) {
    let w;
    t[16] !== n || t[17] !== v || t[18] !== g ? (w = E => u0("div", {
      className: c.className,
      style: c.style,
      children: D7e("div", {
        className: l.className,
        style: l.style,
        children: [u0(m_, {
          size: "lg",
          className: h.className,
          children: u0(m_.Input, {
            disabled: n,
            value: E.key,
            onChange: x => g(E.id, "key", x.target.value),
            onBlur: () => v(E.id),
            placeholder: "Key",
            spellCheck: !1,
            autoComplete: "off"
          })
        }), u0(m_, {
          size: "lg",
          className: h.className,
          children: u0(m_.Input, {
            disabled: n,
            value: E.value,
            onChange: x => g(E.id, "value", E.value === ZBn ? x.target.value.replaceAll("\u2022", "") : x.target.value),
            onFocus: x => {
              E.value === ZBn && x.currentTarget.select();
            },
            onBlur: () => v(E.id),
            placeholder: "Value",
            autoComplete: "off"
          })
        })]
      })
    }, E.id), t[16] = n, t[17] = v, t[18] = g, t[19] = w) : w = t[19], b = a.map(w), t[11] = n, t[12] = v, t[13] = g, t[14] = a, t[15] = b;
  } else b = t[15];
  let y;
  return t[20] !== i || t[21] !== b ? (y = u0(Xnt, {
    label: i,
    children: b
  }), t[20] = i, t[21] = b, t[22] = y) : y = t[22], y;
}
var c_h,
  Iwo,
  xwo,
  l_h,
  u_h,
  d_h,
  h_h,
  p_h,
  m_h,
  g_h,
  f_h,
  e5n,
  t5n,
  xqt,
  YQi,
  V0t,
  Awo,
  Rwo,
  v_h,
  XQi,
  __h,
  ZQi,
  Mwo,
  b_h,
  Dwo,
  y_h = W({
    "McpServerConfigForm.js"() {
      "use strict";

      I(), vd_(), mi(), mB(), Sd_(), c_h = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1oot3zn",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, Iwo = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-1cy8zhl",
          kOIVth: "cursor-ui-1oot3zn",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        },
        row: {
          kGNEyG: "cursor-ui-6s0dn4",
          $$css: !0
        }
      }, xwo = {
        base: {
          kzQI83: "cursor-ui-1c4vz4f",
          kmuXW: "cursor-ui-2lah0s",
          kCS8Yb: "cursor-ui-dl72j9",
          kzqmXN: "cursor-ui-ygnafs",
          kLKAdn: "cursor-ui-493x5y",
          kMwMTN: "cursor-ui-19aaqeu",
          kfSwDN: "cursor-ui-87ps6o",
          $$css: !0
        },
        row: {
          kLKAdn: "cursor-ui-exx8yu",
          $$css: !0
        }
      }, l_h = {
        base: {
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-dl72j9",
          k7Eaqz: "cursor-ui-euugli",
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-pkkfsy",
          $$css: !0
        }
      }, u_h = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-1qjc9v5",
          kOIVth: "cursor-ui-137clkk",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, d_h = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-dl72j9",
          kGNEyG: "cursor-ui-1qjc9v5",
          k7Eaqz: "cursor-ui-euugli",
          kOIVth: "cursor-ui-11twubx",
          $$css: !0
        }
      }, h_h = {
        base: {
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1r8uery",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, p_h = {
        base: {
          kMv6JI: "cursor-ui-xwulf8",
          khDVqt: "cursor-ui-1sdyfia",
          $$css: !0
        }
      }, m_h = {
        base: {
          kGuDYH: "cursor-ui-11wthnw",
          kLWn49: "cursor-ui-1ja60sm",
          kb6lSQ: "cursor-ui-vu1jfw",
          k1xSpc: "cursor-ui-78zum5",
          kLKAdn: "cursor-ui-uve7l6",
          kpe85a: "cursor-ui-1yxiud8",
          kGO01o: "cursor-ui-1rgtt3y",
          kE3dHu: "cursor-ui-yab65l",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-1ys92yt",
          k26BEO: "cursor-ui-3oy5ia",
          kL6WhQ: "cursor-ui-f4c8ic",
          kaZRDh: "cursor-ui-14wxl4x",
          kaIpWk: "cursor-ui-1043rbw",
          kWkggS: "cursor-ui-1xnwcy6",
          kMwMTN: "cursor-ui-1jh5svw",
          $$css: !0
        }
      }, g_h = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-ehausa",
          keoZOQ: "cursor-ui-1om1abp",
          $$css: !0
        }
      }, f_h = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-ehausa",
          koQZXg: "cursor-ui-8x9d4c",
          $$css: !0
        }
      }, e5n = () => typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `mcp-${Math.random().toString(36).slice(2, 10)}`, t5n = () => ({
        id: e5n(),
        value: ""
      }), xqt = () => ({
        id: e5n(),
        key: "",
        value: ""
      }), YQi = (e = 1) => Array.from({
        length: e
      }, () => t5n()), V0t = (e = 1) => Array.from({
        length: e
      }, () => xqt()), Awo = e => Object.entries(e).sort(([t], [n]) => t.localeCompare(n)).map(([t, n]) => ({
        id: e5n(),
        key: t,
        value: n
      })), Rwo = e => {
        const t = {};
        for (const n of e) {
          const i = n.key.trim();
          i !== "" && (t[i] = n.value);
        }
        return t;
      }, v_h = e => e.map(t => t.value.trim()).filter(t => t.length > 0), XQi = (e, t) => e === null ? {
        name: t?.name ?? "",
        type: t?.type ?? "HTTP",
        command: "",
        args: YQi(),
        env: V0t(),
        url: t?.url ?? "",
        headers: V0t(),
        authClientId: "",
        authClientSecret: "",
        authRest: {}
      } : e.type === "STDIO" ? {
        name: e.name,
        type: "STDIO",
        command: e.command,
        args: e.args.length > 0 ? [...e.args.map(n => ({
          id: e5n(),
          value: n
        })), t5n()] : YQi(),
        env: Object.keys(e.env).length > 0 ? [...Awo(e.env), xqt()] : V0t(),
        url: "",
        headers: V0t(),
        authClientId: "",
        authClientSecret: "",
        authRest: {}
      } : {
        name: e.name,
        type: "HTTP",
        command: "",
        args: YQi(),
        env: V0t(),
        url: e.url,
        headers: Object.keys(e.headers).length > 0 ? [...Awo(e.headers), xqt()] : V0t(),
        ...__h(e.auth)
      }, __h = e => {
        const {
          CLIENT_ID: t = "",
          CLIENT_SECRET: n = "",
          ...i
        } = e ?? {};
        return {
          authClientId: t,
          authClientSecret: n,
          authRest: i
        };
      }, ZQi = e => e.type === "STDIO" ? {
        name: e.name.trim(),
        type: "STDIO",
        command: e.command.trim(),
        args: v_h(e.args),
        env: Rwo(e.env)
      } : {
        name: e.name.trim(),
        type: "HTTP",
        url: e.url.trim(),
        headers: gd_(Rwo(e.headers)),
        auth: md_({
          ...e.authRest,
          CLIENT_ID: e.authClientId,
          CLIENT_SECRET: e.authClientSecret
        })
      }, Mwo = e => fd_(e.name, CUe(e)), b_h = (e, t, n, i) => {
        const r = ZQi(e);
        if (r.name === "") return {
          value: null,
          error: null
        };
        if (i !== void 0 && i(r.name) === "") return {
          value: null,
          error: "Name must contain at least one letter or number."
        };
        if (q6s(r.name, t, n, i)) return {
          value: null,
          error: `A server named "${r.name}" already exists.`
        };
        const s = Mwo(r);
        return s === void 0 ? {
          value: r,
          error: null
        } : {
          value: null,
          error: s.problem === "no_transport" ? null : s.message
        };
      }, Dwo = "Only remote servers with a URL can be added here.";
    }
  });
import { jsxs as K_, jsx as Qc, Fragment as n5n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TZ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as cNe, useEffect as Aqt, useRef as Td_ } from "./react-runtime/react/esm-index-production.js";
function S_h(e) {
  return `${Math.max(I_h, [...e].length + x_h)}ch`;
}
function Ed_({
  hasLogo: e,
  isPluginManaged: t
}) {
  return {
    icon: [P7e.headerIcon, e ? P7e.headerIconLogo : null, e && t ? P7e.headerIconPluginLogo : null],
    image: [P7e.headerIconImage, t ? P7e.headerIconImagePlugin : null]
  };
}
function Id_(e) {
  const t = TZ(2),
    {
      source: n
    } = e,
    i = n.kind === "team" ? "organization" : n.kind === "project" || n.kind === "workspace" ? "root-folder" : n.kind === "plugin" || n.kind === "extension" ? "extensions" : "account";
  let r;
  return t[0] !== i ? (r = Qc(RX, {
    name: i,
    color: "secondary",
    "aria-hidden": !0
  }), t[0] = i, t[1] = r) : r = t[1], r;
}
function xd_(e) {
  return e.trim().charAt(0).toUpperCase() || "?";
}
function Ad_(e, t, n) {
  let i;
  try {
    const r = new URL(e);
    if (r.hostname !== "www.google.com" || r.pathname !== "/s2/favicons") return !1;
    const s = r.searchParams.get("sz"),
      o = s === null ? Number.NaN : Number(s);
    i = Number.isFinite(o) ? o : void 0;
  } catch {
    return !1;
  }
  return i === void 0 || i < A_h ? !1 : t <= Pwo && n <= Pwo;
}
function Rd_(e) {
  const t = TZ(5),
    {
      name: n,
      iconDataUri: i,
      isPluginManaged: r
    } = e,
    s = i === void 0 ? "icon-data-uri:undefined" : `icon-data-uri:string:${i}`;
  let o;
  return t[0] !== i || t[1] !== r || t[2] !== n || t[3] !== s ? (o = Qc(Md_, {
    name: n,
    iconDataUri: i,
    isPluginManaged: r
  }, s), t[0] = i, t[1] = r, t[2] = n, t[3] = s, t[4] = o) : o = t[4], o;
}
function Md_(e) {
  const t = TZ(17),
    {
      name: n,
      iconDataUri: i,
      isPluginManaged: r
    } = e,
    [s, o] = cNe(!1),
    a = i !== void 0 && i !== "" && !s;
  let c, l, u;
  if (t[0] !== a || t[1] !== r) {
    const v = Ed_({
        hasLogo: a,
        isPluginManaged: !!r
      }),
      b = dc(v.icon);
    c = {
      className: ri("ui-mcp-server-actions-menu__header-icon", b.className, ri(a && "ui-mcp-server-actions-menu__header-icon--logo", a && r && "ui-mcp-server-actions-menu__header-icon--plugin-logo")),
      style: b.style
    }, l = dc(v.image), u = ri("ui-mcp-server-actions-menu__header-icon-image", l.className, ri(r && "ui-mcp-server-actions-menu__header-icon-image--plugin")), t[0] = a, t[1] = r, t[2] = c, t[3] = l, t[4] = u;
  } else c = t[2], l = t[3], u = t[4];
  let h;
  t[5] !== l.style || t[6] !== u ? (h = {
    className: u,
    style: l.style
  }, t[5] = l.style, t[6] = u, t[7] = h) : h = t[7];
  const p = h;
  let g;
  t[8] !== a || t[9] !== i || t[10] !== p || t[11] !== n ? (g = a && i !== void 0 ? Qc("img", {
    src: i,
    alt: "",
    className: p.className,
    style: p.style,
    onError: () => o(!0),
    onLoad: v => {
      Ad_(i, v.currentTarget.naturalWidth, v.currentTarget.naturalHeight) && o(!0);
    }
  }, i) : Qc($s, {
    size: "sm",
    weight: "medium",
    color: "secondary",
    children: xd_(n)
  }), t[8] = a, t[9] = i, t[10] = p, t[11] = n, t[12] = g) : g = t[12];
  let f;
  return t[13] !== c.className || t[14] !== c.style || t[15] !== g ? (f = Qc("div", {
    className: c.className,
    style: c.style,
    children: g
  }), t[13] = c.className, t[14] = c.style, t[15] = g, t[16] = f) : f = t[16], f;
}
function q0t() {
  const e = TZ(3);
  let t;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {
    className: "cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e"
  }, e[0] = t) : t = e[0];
  const n = t;
  let i;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-jm9jq1 cursor-ui-13qktax cursor-ui-byyjgo"
  }, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = Qc("div", {
    className: n.className,
    style: n.style,
    children: Qc("div", {
      className: r.className,
      style: r.style
    })
  }), e[2] = s) : s = e[2], s;
}
function Dd_(e) {
  const t = e.sources.length,
    n = t === 1 ? "1 source" : `Across ${t} sources`;
  return e.statusType === "needsAuth" ? `${n} \xB7 Authentication required` : n;
}