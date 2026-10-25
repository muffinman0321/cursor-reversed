var APe,
  Muf,
  Duf,
  Nuf,
  Luf,
  lsl,
  Ouf,
  Fuf,
  Buf,
  Uuf,
  juf,
  $uf,
  R5k = L({
    "schemas.js"() {
      E(), yAn(), vIi(), ruf(), w5k(), puf(), APe = GD("ZodMiniType", (t, e) => {
        if (!t._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        Pbe.init(t, e), t.def = e, t.parse = (n, i) => luf(t, n, i, {
          callee: t.parse
        }), t.safeParse = (n, i) => ssl(t, n, i), t.parseAsync = async (n, i) => uuf(t, n, i, {
          callee: t.parseAsync
        }), t.safeParseAsync = async (n, i) => osl(t, n, i), t.check = (...n) => t.clone({
          ...e,
          checks: [...(e.checks ?? []), ...n.map(i => typeof i == "function" ? {
            _zod: {
              check: i,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : i)]
        }), t.clone = (n, i) => a5k(t, n, i), t.brand = () => t, t.register = (n, i) => (n.add(t, i), t);
      }), Muf = GD("ZodMiniString", (t, e) => {
        yuf.init(t, e), APe.init(t, e);
      }), Duf = GD("ZodMiniNumber", (t, e) => {
        Suf.init(t, e), APe.init(t, e);
      }), Nuf = GD("ZodMiniNever", (t, e) => {
        kuf.init(t, e), APe.init(t, e);
      }), Luf = GD("ZodMiniArray", (t, e) => {
        wuf.init(t, e), APe.init(t, e);
      }), lsl = GD("ZodMiniObject", (t, e) => {
        Cuf.init(t, e), APe.init(t, e), tze(t, "shape", () => e.shape);
      }), Ouf = GD("ZodMiniUnion", (t, e) => {
        Tuf.init(t, e), APe.init(t, e);
      }), Fuf = GD("ZodMiniRecord", (t, e) => {
        Euf.init(t, e), APe.init(t, e);
      }), Buf = GD("ZodMiniEnum", (t, e) => {
        Iuf.init(t, e), APe.init(t, e);
      }), Uuf = GD("ZodMiniLiteral", (t, e) => {
        xuf.init(t, e), APe.init(t, e);
      }), juf = GD("ZodMiniOptional", (t, e) => {
        Auf.init(t, e), APe.init(t, e);
      }), $uf = GD("ZodMiniCatch", (t, e) => {
        Ruf.init(t, e), APe.init(t, e);
      });
    }
  });
function P5k(t) {
  if (t === void 0) return;
  const e = t.CLIENT_ID.trim(),
    n = t.CLIENT_SECRET?.trim() ?? "";
  if (e === "" && n === "") return;
  const i = {
    ...t,
    CLIENT_ID: e,
    CLIENT_SECRET: n
  };
  return n === "" && delete i.CLIENT_SECRET, i;
}
function M5k(t) {
  return Object.fromEntries(Object.entries(t).map(([e, n]) => [e.trim(), n.trim()]).filter(([e, n]) => e !== "" && n !== ""));
}
function D5k(t, e) {
  if ("command" in e) {
    if (e.command.trim() === "") return new yIi("no_transport", "Command is required.");
  } else {
    if (e.url.trim() === "") return new yIi("no_transport", "URL is required.");
    if (e.auth !== void 0 && e.auth.CLIENT_ID.trim() === "" && (e.auth.CLIENT_SECRET?.trim() ?? "") !== "") return new yIi("client_id_required", "Client ID is required when a client secret is set.");
  }
  return t.trim() === "" ? new yIi("blank_name", "Server name is required and must be a non-empty string.") : void 0;
}
var Huf,
  Wuf,
  Guf,
  quf,
  zuf,
  Vuf,
  yIi,
  N5k = L({
    "index.js"() {
      "use strict";

      E(), R5k(), ruf(), Huf = 128 * 1024, Wuf = tos({
        CLIENT_ID: Qae(),
        CLIENT_SECRET: Npe(Qae()),
        scopes: Npe(eos(Qae()))
      }), Guf = E5k({
        caBundle: Qae().check(_5k(), g5k(1), f5k(Huf))
      }), quf = tos({
        type: Npe(x5k("stdio")),
        command: Qae(),
        args: Npe(eos(Qae())),
        env: Npe(asl(Qae(), Qae())),
        envFile: Npe(Qae()),
        cwd: Npe(Qae()),
        enabledTools: Npe(eos(Qae())),
        startupTimeoutSec: A5k(Npe(C5k().check(m5k())), void 0)
      }), zuf = tos({
        type: Npe(Puf(["http", "sse"])),
        url: Qae(),
        headers: Npe(asl(Qae(), Qae())),
        auth: Npe(Wuf),
        tls: Npe(Guf),
        placement: Npe(Puf(["server", "client"])),
        enabledTools: Npe(eos(Qae()))
      }), Vuf = I5k([quf, zuf]), tos({
        mcpServers: asl(Qae(), Vuf)
      }), yIi = class extends Error {
        constructor(t, e) {
          super(e), this.name = "McpConfigError", this.problem = t;
        }
      };
    }
  });
function L5k(t) {
  const e = new URL(ios);
  return e.port = String(t), e.toString();
}
function O5k(t) {
  try {
    const e = new URL(t);
    if (e.protocol !== "http:") return !1;
    const n = e.hostname;
    return n === "localhost" || n === "127.0.0.1" || n === "[::1]";
  } catch {
    return !1;
  }
}
function F5k(t) {
  const e = t.redirectUrl ?? ios;
  if (!O5k(e)) return e;
  const n = new URL(e);
  return n.hostname = rdf, n.toString();
}
var SIi,
  csl,
  usl,
  QTt,
  nos,
  Kuf,
  Yuf,
  Xuf,
  dsl,
  Quf,
  Zuf,
  Juf,
  ios,
  edf,
  tdf,
  hsl,
  ndf,
  idf,
  rdf,
  B5k = L({
    "mcp.js"() {
      "use strict";

      E(), SIi = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", csl = "https://grok.com/connectors-oauth-exchange-code/", usl = "https://x.com/i/connectors/oauth_callback", QTt = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, nos = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [csl, usl]
      }, Kuf = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, Yuf = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, Xuf = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, new Set(Object.values(Yuf)), new Set(Object.values(Xuf)), dsl = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, Quf = new Map([["gmailmcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ...QTt,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", nos], ["mcp.money-staging.x.com", nos], ["mcp.money.x.com", nos], ["connectors-gateway.grok.gcp.mouseion.dev", dsl], ["connectors-gateway.grok.com", dsl], ["mcp.hubspot.com", Kuf], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), Zuf = "https://gtm-api.corp.anysphere.co", new URL(Zuf), new Set([...Quf].filter(([, t]) => t.provider === "google-workspace").map(([t]) => t)), Juf = "grokbot://mcp/oauth/callback", ios = "http://localhost:8787/callback", edf = "gb", tdf = "gw", hsl = "gd", ndf = "xa", idf = [18787, 28787, 31787], new Map([[edf, Juf], [tdf, csl], [hsl, ios], [ndf, usl], ...idf.map(t => [`${hsl}${t}`, L5k(t)])]), rdf = "127.0.0.1", F5k({});
    }
  });
import { jsxs as xat, jsx as dI, Fragment as ros } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as psl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as sdf, useState as sos, useEffectEvent as U5k, useEffect as odf, useCallback as kIi, useId as adf } from "./react-runtime/react/esm-index-production.js";
function msl() {
  return {
    root: cdf.base,
    json: mdf.base,
    error: fdf.base,
    footer: gdf.base,
    footerActions: vdf.base,
    entry: ddf.base,
    entryInputPair: hdf.base,
    entryInput: pdf.base
  };
}
function j5k(t) {
  return {
    field: [fsl.base, t.layout === "row" ? fsl.row : null],
    label: [gsl.base, t.layout === "row" ? gsl.row : null],
    control: udf.base
  };
}
function wIi({
  value: t,
  onChange: e,
  existingNames: n = [],
  normalizeName: i,
  initialDraft: r,
  actions: s,
  alert: o,
  disabled: a = !1,
  autoFocus: l = !1,
  identityReadOnly: c = !1,
  remoteOnly: u = !1
}) {
  const d = sdf(t),
    h = sdf(t?.name),
    [p, f] = sos(() => aos(t, r)),
    [g, _] = sos(null),
    [b, y] = sos(!1),
    [S, k] = sos(""),
    w = U5k(G => aos(G, r));
  odf(() => {
    t !== d.current && (d.current = t, h.current = t?.name, f(w(t)), _(null), y(!1), k(""));
  }, [t]);
  const T = kIi(G => {
    RPp(G, d.current) || (d.current = G, e(G));
  }, [e]);
  odf(() => {
    if (b) return;
    const G = ydf(p, n, h.current, i);
    _(G.error), T(G.value);
  }, [p, n, T, b, i]);
  const I = kIi(G => {
      f(G);
    }, []),
    A = kIi(G => {
      const Y = G.target.value;
      if (k(Y), Y.trim() === "") {
        _(null), T(null);
        return;
      }
      try {
        const Q = YGr(Y);
        if (u && Q.type === "STDIO") {
          _(ysl), T(null);
          return;
        }
        if (i !== void 0 && i(Q.name) === "") {
          _("Name must contain at least one letter or number."), T(null);
          return;
        }
        if (XGr(Q.name, n, h.current, i)) {
          _(`A server named "${Q.name}" already exists.`), T(null);
          return;
        }
        const X = bsl(Q);
        if (X !== void 0) {
          _(X.message), T(null);
          return;
        }
        _(null), T(Q);
      } catch (Q) {
        _(Q instanceof Error ? Q.message : String(Q)), T(null);
      }
    }, [T, n, i, u]),
    P = kIi(() => {
      k(eLa(los(p))), _(null), y(!0);
    }, [p]),
    M = kIi(() => {
      if (S.trim() !== "" && S !== eLa(los(p))) try {
        const G = YGr(S);
        if (u && G.type === "STDIO") {
          _(ysl);
          return;
        }
        f(aos(G));
      } catch (G) {
        _(G instanceof Error ? G.message : String(G));
        return;
      }
      _(null), y(!1);
    }, [p, S, u]),
    N = adf(),
    O = adf(),
    U = msl(),
    j = Cc(U.root),
    $ = {
      className: pi("ui-mcp-server-form", j.className),
      style: j.style
    },
    H = Cc(U.json),
    W = Cc(U.error),
    z = Cc(U.footer),
    K = Cc(U.footerActions);
  return xat("div", {
    className: $.className,
    style: $.style,
    children: [b ? dI(Fu, {
      layout: "textarea",
      size: "lg",
      children: dI(Fu.Textarea, {
        "aria-label": "MCP server JSON",
        className: H.className,
        style: H.style,
        value: S,
        rows: 14,
        autoResize: !1,
        disabled: a,
        onChange: A,
        spellCheck: !1,
        placeholder: u ? '{ "example": { "url": "https://example.com/mcp" } }' : '{ "example": { "command": "node server.js" } }'
      })
    }) : xat(ros, {
      children: [!c && xat(ros, {
        children: [dI(ZTt, {
          htmlFor: N,
          label: "Name",
          layout: "row",
          children: dI(Fu, {
            size: "lg",
            children: dI(Fu.Input, {
              autoFocus: l,
              disabled: a,
              id: N,
              value: p.name,
              onChange: G => I(Y => ({
                ...Y,
                name: G.target.value
              })),
              placeholder: "Name",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), u ? null : dI(ZTt, {
          labelId: O,
          label: "Type",
          layout: "row",
          children: xat(X2e, {
            "aria-labelledby": O,
            disabled: a,
            fullWidth: !0,
            size: "lg",
            value: p.type,
            onValueChange: G => I(Y => ({
              ...Y,
              type: G
            })),
            children: [dI(X2e.Item, {
              value: "HTTP",
              children: "Remote HTTPS"
            }), dI(X2e.Item, {
              value: "STDIO",
              children: "Command"
            })]
          })
        })]
      }), p.type === "STDIO" ? xat(ros, {
        children: [dI(ZTt, {
          label: "Command",
          layout: "row",
          children: dI(Fu, {
            size: "lg",
            children: dI(Fu.Input, {
              disabled: a || c,
              value: p.command,
              onChange: G => I(Y => ({
                ...Y,
                command: G.target.value
              })),
              placeholder: "npx",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), dI($5k, {
          disabled: a,
          label: "Arguments",
          placeholder: "Argument",
          entries: p.args,
          onChange: G => I(Y => ({
            ...Y,
            args: G
          }))
        }), dI(ldf, {
          disabled: a,
          label: "Secrets",
          entries: p.env,
          onChange: G => I(Y => ({
            ...Y,
            env: G
          }))
        })]
      }) : xat(ros, {
        children: [dI(ZTt, {
          label: "Server URL",
          layout: "row",
          children: dI(Fu, {
            size: "lg",
            children: dI(Fu.Input, {
              disabled: a || c,
              type: "url",
              value: p.url,
              onChange: G => I(Y => ({
                ...Y,
                url: G.target.value
              })),
              placeholder: "https://example.com/mcp",
              spellCheck: !1,
              autoComplete: "off"
            })
          })
        }), dI(ldf, {
          disabled: a,
          label: "HTTP headers",
          entries: p.headers,
          onChange: G => I(Y => ({
            ...Y,
            headers: G
          }))
        }), dI(ZTt, {
          label: "Client ID",
          layout: "row",
          children: dI(Fu, {
            size: "lg",
            children: dI(Fu.Input, {
              disabled: a,
              value: p.authClientId,
              onChange: G => I(Y => ({
                ...Y,
                authClientId: G.target.value
              })),
              placeholder: "OAuth Client ID (optional)",
              autoComplete: "off"
            })
          })
        }), dI(ZTt, {
          label: "Client Secret",
          layout: "row",
          children: dI(Fu, {
            size: "lg",
            children: dI(Fu.Input, {
              disabled: a,
              value: p.authClientSecret,
              onChange: G => I(Y => ({
                ...Y,
                authClientSecret: p.authClientSecret === SIi ? G.target.value.replaceAll("\u2022", "") : G.target.value
              })),
              onFocus: G => {
                p.authClientSecret === SIi && G.currentTarget.select();
              },
              placeholder: "OAuth Client Secret (optional)",
              autoComplete: "off"
            })
          })
        })]
      })]
    }), g !== null && dI("div", {
      className: W.className,
      role: "alert",
      style: W.style,
      children: g
    }), o, xat("div", {
      className: z.className,
      style: z.style,
      children: [dI(Fn, {
        disabled: a,
        type: "button",
        variant: "ghost",
        size: "lg",
        onClick: b ? M : P,
        children: b ? "Edit Form" : "Edit JSON"
      }), dI("div", {
        className: K.className,
        style: K.style,
        children: s
      })]
    })]
  });
}
function ZTt(t) {
  const e = psl(22),
    {
      htmlFor: n,
      labelId: i,
      label: r,
      layout: s,
      children: o
    } = t,
    a = s === void 0 ? "stack" : s;
  let l, c, u;
  if (e[0] !== a) {
    const _ = j5k({
      layout: a
    });
    l = Cc(_.field), c = Cc(_.label), u = Cc(_.control), e[0] = a, e[1] = l, e[2] = c, e[3] = u;
  } else l = e[1], c = e[2], u = e[3];
  const d = u;
  let h;
  e[4] !== r ? (h = dI(Jt, {
    size: "md",
    color: "secondary",
    children: r
  }), e[4] = r, e[5] = h) : h = e[5];
  let p;
  e[6] !== n || e[7] !== c.className || e[8] !== c.style || e[9] !== i || e[10] !== h ? (p = dI("label", {
    className: c.className,
    htmlFor: n,
    id: i,
    style: c.style,
    children: h
  }), e[6] = n, e[7] = c.className, e[8] = c.style, e[9] = i, e[10] = h, e[11] = p) : p = e[11];
  let f;
  e[12] !== o || e[13] !== d.className || e[14] !== d.style ? (f = dI("div", {
    className: d.className,
    style: d.style,
    children: o
  }), e[12] = o, e[13] = d.className, e[14] = d.style, e[15] = f) : f = e[15];
  let g;
  return e[16] !== l.className || e[17] !== l.style || e[18] !== a || e[19] !== p || e[20] !== f ? (g = xat("div", {
    className: l.className,
    "data-layout": a,
    style: l.style,
    children: [p, f]
  }), e[16] = l.className, e[17] = l.style, e[18] = a, e[19] = p, e[20] = f, e[21] = g) : g = e[21], g;
}
function $5k(t) {
  const e = psl(24),
    {
      disabled: n,
      label: i,
      placeholder: r,
      entries: s,
      onChange: o
    } = t;
  let a;
  e[0] !== s ? (a = s.length > 0 ? s : [TIi()], e[0] = s, e[1] = a) : a = e[1];
  const l = a;
  let c, u;
  if (e[2] === Symbol.for("react.memo_cache_sentinel")) {
    const y = msl();
    c = Cc(y.entry), u = Cc(y.entryInputPair), e[2] = c, e[3] = u;
  } else c = e[2], u = e[3];
  const d = u;
  let h;
  e[4] !== o || e[5] !== l ? (h = (y, S) => {
    const k = l.findIndex(A => A.id === y),
      w = k === l.length - 1,
      T = l.map(A => A.id === y ? {
        ...A,
        value: S
      } : A),
      I = T[k];
    I !== void 0 && (w && I.value !== "" ? o([...T, TIi()]) : o(T));
  }, e[4] = o, e[5] = l, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== s || e[8] !== o ? (f = y => {
    const S = s.findIndex(w => w.id === y);
    if (S === -1 || S === s.length - 1) return;
    s[S].value.trim() === "" && o(s.filter(w => w.id !== y));
  }, e[7] = s, e[8] = o, e[9] = f) : f = e[9];
  const g = f;
  let _;
  if (e[10] !== n || e[11] !== g || e[12] !== p || e[13] !== r || e[14] !== l) {
    let y;
    e[16] !== n || e[17] !== g || e[18] !== p || e[19] !== r ? (y = S => dI("div", {
      className: c.className,
      style: c.style,
      children: dI(Fu, {
        size: "lg",
        className: d.className,
        children: dI(Fu.Input, {
          disabled: n,
          value: S.value,
          onChange: k => p(S.id, k.target.value),
          onBlur: () => g(S.id),
          placeholder: r,
          spellCheck: !1,
          autoComplete: "off"
        })
      })
    }, S.id), e[16] = n, e[17] = g, e[18] = p, e[19] = r, e[20] = y) : y = e[20], _ = l.map(y), e[10] = n, e[11] = g, e[12] = p, e[13] = r, e[14] = l, e[15] = _;
  } else _ = e[15];
  let b;
  return e[21] !== i || e[22] !== _ ? (b = dI(ZTt, {
    label: i,
    children: _
  }), e[21] = i, e[22] = _, e[23] = b) : b = e[23], b;
}
function ldf(t) {
  const e = psl(23),
    {
      disabled: n,
      label: i,
      entries: r,
      onChange: s
    } = t;
  let o;
  e[0] !== r ? (o = r.length > 0 ? r : [SAn()], e[0] = r, e[1] = o) : o = e[1];
  const a = o;
  let l, c, u;
  if (e[2] === Symbol.for("react.memo_cache_sentinel")) {
    const y = msl();
    l = Cc(y.entry), c = Cc(y.entryInputPair), u = Cc(y.entryInput), e[2] = l, e[3] = c, e[4] = u;
  } else l = e[2], c = e[3], u = e[4];
  const d = u;
  let h;
  e[5] !== s || e[6] !== a ? (h = (y, S, k) => {
    const w = a.findIndex(M => M.id === y),
      T = w === a.length - 1,
      I = a.map(M => M.id === y ? {
        ...M,
        [S]: k
      } : M),
      A = I[w];
    if (A === void 0) return;
    const P = A.key !== "" || A.value !== "";
    s(T && P ? [...I, SAn()] : I);
  }, e[5] = s, e[6] = a, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== r || e[9] !== s ? (f = y => {
    const S = r.findIndex(w => w.id === y);
    if (S === -1 || S === r.length - 1) return;
    const k = r[S];
    k.key.trim() === "" && k.value.trim() === "" && s(r.filter(w => w.id !== y));
  }, e[8] = r, e[9] = s, e[10] = f) : f = e[10];
  const g = f;
  let _;
  if (e[11] !== n || e[12] !== g || e[13] !== p || e[14] !== a) {
    let y;
    e[16] !== n || e[17] !== g || e[18] !== p ? (y = S => dI("div", {
      className: l.className,
      style: l.style,
      children: xat("div", {
        className: c.className,
        style: c.style,
        children: [dI(Fu, {
          size: "lg",
          className: d.className,
          children: dI(Fu.Input, {
            disabled: n,
            value: S.key,
            onChange: k => p(S.id, "key", k.target.value),
            onBlur: () => g(S.id),
            placeholder: "Key",
            spellCheck: !1,
            autoComplete: "off"
          })
        }), dI(Fu, {
          size: "lg",
          className: d.className,
          children: dI(Fu.Input, {
            disabled: n,
            value: S.value,
            onChange: k => p(S.id, "value", S.value === SIi ? k.target.value.replaceAll("\u2022", "") : k.target.value),
            onFocus: k => {
              S.value === SIi && k.currentTarget.select();
            },
            onBlur: () => g(S.id),
            placeholder: "Value",
            autoComplete: "off"
          })
        })]
      })
    }, S.id), e[16] = n, e[17] = g, e[18] = p, e[19] = y) : y = e[19], _ = a.map(y), e[11] = n, e[12] = g, e[13] = p, e[14] = a, e[15] = _;
  } else _ = e[15];
  let b;
  return e[20] !== i || e[21] !== _ ? (b = dI(ZTt, {
    label: i,
    children: _
  }), e[20] = i, e[21] = _, e[22] = b) : b = e[22], b;
}
var cdf,
  fsl,
  gsl,
  udf,
  ddf,
  hdf,
  pdf,
  mdf,
  fdf,
  gdf,
  vdf,
  CIi,
  TIi,
  SAn,
  oos,
  CVt,
  vsl,
  _sl,
  _df,
  aos,
  bdf,
  los,
  bsl,
  ydf,
  ysl,
  Sdf = L({
    "McpServerConfigForm.js"() {
      "use strict";

      E(), N5k(), Rt(), H4(), B5k(), cdf = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1oot3zn",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, fsl = {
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
      }, gsl = {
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
      }, udf = {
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
      }, ddf = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-1qjc9v5",
          kOIVth: "cursor-ui-137clkk",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, hdf = {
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
      }, pdf = {
        base: {
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1r8uery",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        }
      }, mdf = {
        base: {
          kMv6JI: "cursor-ui-xwulf8",
          khDVqt: "cursor-ui-1sdyfia",
          $$css: !0
        }
      }, fdf = {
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
      }, gdf = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-ehausa",
          keoZOQ: "cursor-ui-1om1abp",
          $$css: !0
        }
      }, vdf = {
        base: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-ehausa",
          koQZXg: "cursor-ui-8x9d4c",
          $$css: !0
        }
      }, CIi = () => typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `mcp-${Math.random().toString(36).slice(2, 10)}`, TIi = () => ({
        id: CIi(),
        value: ""
      }), SAn = () => ({
        id: CIi(),
        key: "",
        value: ""
      }), oos = (t = 1) => Array.from({
        length: t
      }, () => TIi()), CVt = (t = 1) => Array.from({
        length: t
      }, () => SAn()), vsl = t => Object.entries(t).sort(([e], [n]) => e.localeCompare(n)).map(([e, n]) => ({
        id: CIi(),
        key: e,
        value: n
      })), _sl = t => {
        const e = {};
        for (const n of t) {
          const i = n.key.trim();
          i !== "" && (e[i] = n.value);
        }
        return e;
      }, _df = t => t.map(e => e.value.trim()).filter(e => e.length > 0), aos = (t, e) => t === null ? {
        name: e?.name ?? "",
        type: e?.type ?? "HTTP",
        command: "",
        args: oos(),
        env: CVt(),
        url: e?.url ?? "",
        headers: CVt(),
        authClientId: "",
        authClientSecret: "",
        authRest: {}
      } : t.type === "STDIO" ? {
        name: t.name,
        type: "STDIO",
        command: t.command,
        args: t.args.length > 0 ? [...t.args.map(n => ({
          id: CIi(),
          value: n
        })), TIi()] : oos(),
        env: Object.keys(t.env).length > 0 ? [...vsl(t.env), SAn()] : CVt(),
        url: "",
        headers: CVt(),
        authClientId: "",
        authClientSecret: "",
        authRest: {}
      } : {
        name: t.name,
        type: "HTTP",
        command: "",
        args: oos(),
        env: CVt(),
        url: t.url,
        headers: Object.keys(t.headers).length > 0 ? [...vsl(t.headers), SAn()] : CVt(),
        ...bdf(t.auth)
      }, bdf = t => {
        const {
          CLIENT_ID: e = "",
          CLIENT_SECRET: n = "",
          ...i
        } = t ?? {};
        return {
          authClientId: e,
          authClientSecret: n,
          authRest: i
        };
      }, los = t => t.type === "STDIO" ? {
        name: t.name.trim(),
        type: "STDIO",
        command: t.command.trim(),
        args: _df(t.args),
        env: _sl(t.env)
      } : {
        name: t.name.trim(),
        type: "HTTP",
        url: t.url.trim(),
        headers: M5k(_sl(t.headers)),
        auth: P5k({
          ...t.authRest,
          CLIENT_ID: t.authClientId,
          CLIENT_SECRET: t.authClientSecret
        })
      }, bsl = t => D5k(t.name, PGe(t)), ydf = (t, e, n, i) => {
        const r = los(t);
        if (r.name === "") return {
          value: null,
          error: null
        };
        if (i !== void 0 && i(r.name) === "") return {
          value: null,
          error: "Name must contain at least one letter or number."
        };
        if (XGr(r.name, e, n, i)) return {
          value: null,
          error: `A server named "${r.name}" already exists.`
        };
        const s = bsl(r);
        return s === void 0 ? {
          value: r,
          error: null
        } : {
          value: null,
          error: s.problem === "no_transport" ? null : s.message
        };
      }, ysl = "Only remote servers with a URL can be added here.";
    }
  });
import { jsxs as sS, jsx as eu, Fragment as EIi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zae } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as nze, useEffect as kAn, useRef as H5k } from "./react-runtime/react/esm-index-production.js";
function kdf(t) {
  return `${Math.max(xdf, [...t].length + Adf)}ch`;
}
function W5k({
  hasLogo: t,
  isPluginManaged: e
}) {
  return {
    icon: [Aat.headerIcon, t ? Aat.headerIconLogo : null, t && e ? Aat.headerIconPluginLogo : null],
    image: [Aat.headerIconImage, e ? Aat.headerIconImagePlugin : null]
  };
}
function G5k(t) {
  const e = Zae(2),
    {
      source: n
    } = t,
    i = n.kind === "team" ? "organization" : n.kind === "project" || n.kind === "workspace" ? "root-folder" : n.kind === "plugin" || n.kind === "extension" ? "extensions" : "account";
  let r;
  return e[0] !== i ? (r = eu(Ane, {
    name: i,
    color: "secondary",
    "aria-hidden": !0
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function q5k(t) {
  return t.trim().charAt(0).toUpperCase() || "?";
}
function z5k(t, e, n) {
  let i;
  try {
    const r = new URL(t);
    if (r.hostname !== "www.google.com" || r.pathname !== "/s2/favicons") return !1;
    const s = r.searchParams.get("sz"),
      o = s === null ? Number.NaN : Number(s);
    i = Number.isFinite(o) ? o : void 0;
  } catch {
    return !1;
  }
  return i === void 0 || i < Rdf ? !1 : e <= Ssl && n <= Ssl;
}
function V5k(t) {
  const e = Zae(5),
    {
      name: n,
      iconDataUri: i,
      isPluginManaged: r
    } = t,
    s = i === void 0 ? "icon-data-uri:undefined" : `icon-data-uri:string:${i}`;
  let o;
  return e[0] !== i || e[1] !== r || e[2] !== n || e[3] !== s ? (o = eu(K5k, {
    name: n,
    iconDataUri: i,
    isPluginManaged: r
  }, s), e[0] = i, e[1] = r, e[2] = n, e[3] = s, e[4] = o) : o = e[4], o;
}
function K5k(t) {
  const e = Zae(17),
    {
      name: n,
      iconDataUri: i,
      isPluginManaged: r
    } = t,
    [s, o] = nze(!1),
    a = i !== void 0 && i !== "" && !s;
  let l, c, u;
  if (e[0] !== a || e[1] !== r) {
    const g = W5k({
        hasLogo: a,
        isPluginManaged: !!r
      }),
      _ = Cc(g.icon);
    l = {
      className: pi("ui-mcp-server-actions-menu__header-icon", _.className, pi(a && "ui-mcp-server-actions-menu__header-icon--logo", a && r && "ui-mcp-server-actions-menu__header-icon--plugin-logo")),
      style: _.style
    }, c = Cc(g.image), u = pi("ui-mcp-server-actions-menu__header-icon-image", c.className, pi(r && "ui-mcp-server-actions-menu__header-icon-image--plugin")), e[0] = a, e[1] = r, e[2] = l, e[3] = c, e[4] = u;
  } else l = e[2], c = e[3], u = e[4];
  let d;
  e[5] !== c.style || e[6] !== u ? (d = {
    className: u,
    style: c.style
  }, e[5] = c.style, e[6] = u, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] !== a || e[9] !== i || e[10] !== h || e[11] !== n ? (p = a && i !== void 0 ? eu("img", {
    src: i,
    alt: "",
    className: h.className,
    style: h.style,
    onError: () => o(!0),
    onLoad: g => {
      z5k(i, g.currentTarget.naturalWidth, g.currentTarget.naturalHeight) && o(!0);
    }
  }, i) : eu(Jt, {
    size: "sm",
    weight: "medium",
    color: "secondary",
    children: q5k(n)
  }), e[8] = a, e[9] = i, e[10] = h, e[11] = n, e[12] = p) : p = e[12];
  let f;
  return e[13] !== l.className || e[14] !== l.style || e[15] !== p ? (f = eu("div", {
    className: l.className,
    style: l.style,
    children: p
  }), e[13] = l.className, e[14] = l.style, e[15] = p, e[16] = f) : f = e[16], f;
}
function TVt() {
  const t = Zae(3);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = {
    className: "cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e"
  }, t[0] = e) : e = t[0];
  const n = e;
  let i;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-jm9jq1 cursor-ui-13qktax cursor-ui-byyjgo"
  }, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = eu("div", {
    className: n.className,
    style: n.style,
    children: eu("div", {
      className: r.className,
      style: r.style
    })
  }), t[2] = s) : s = t[2], s;
}
function Y5k(t) {
  const e = t.sources.length,
    n = e === 1 ? "1 source" : `Across ${e} sources`;
  return t.statusType === "needsAuth" ? `${n} \xB7 Authentication required` : n;
}