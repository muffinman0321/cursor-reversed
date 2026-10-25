async function kt(t, n, s, o, i, a, c) {
      try {
        return "streamableHttp" === n.type ? await async function (t, r, n, s, o, i, a = !0) {
          const c = {
              identifier: s.getMcpPolicyTargetIdentifier?.(t) ?? t,
              serverUrl: r.serverUrl
            },
            u = (0, e.HZ)(c),
            {
              transportServerUrl: l,
              canonicalServerUrl: d
            } = (0, Pe.WV)(r.serverUrl),
            {
              authProvider: p,
              staticClientInfo: f
            } = await Et({
              identifier: t,
              serverInfo: r,
              host: s,
              authEventSink: o,
              canonicalServerUrl: d,
              transportServerUrl: l,
              suppressOAuth: u
            }),
            h = Xe({
              identifier: t,
              host: s,
              serverUrl: d
            }),
            m = vt(r.headers),
            g = (0, Ae.m)(l, r.headers),
            y = g.headers,
            _ = yt(g, gt(t, s, r)),
            v = function (t, r, n) {
              return (0, e.HZ)(t) ? async (s, o) => {
                const i = "string" == typeof s ? s : s.href;
                if (!(0, e.HZ)({
                  identifier: t.identifier,
                  serverUrl: i
                })) return n(s, o);
                const a = await r();
                if (!a?.trim()) throw new Error("Cursor access token is required for Origin MCP");
                const c = new Headers(o?.headers);
                return c.set("Authorization", `Bearer ${a}`), c.has(Oe) || c.set(Oe, globalThis.crypto.randomUUID()), n(s, {
                  ...o,
                  headers: c,
                  redirect: "manual"
                });
              } : n;
            }(c, () => s.executeCommand("mcp.cursorAccessToken", {
              serverIdentifier: t,
              serverUrl: r.serverUrl
            }), _ ?? s.fetch ?? globalThis.fetch.bind(globalThis));
          if (p && f && p.saveClientInformation) try {
            await p.saveClientInformation({
              ...f,
              redirect_uris: p.clientMetadata.redirect_uris,
              grant_types: ["authorization_code", "refresh_token"],
              response_types: ["code"]
            });
          } catch (e) {
            tt(t).warn(`Failed to persist static OAuth client information: ${e instanceof Error ? e.message : String(e)}`);
          }
          const w = new _e(new URL(l), {
            ...(p ? {
              authProvider: p
            } : {}),
            ...(i ? {
              sessionId: i.sessionId
            } : {}),
            requestInit: {
              headers: {
                "User-Agent": ut(s.getAppRoot()),
                ...(y ?? {})
              }
            },
            fetch: _t(Qe(s, "streamableHttp", h, v), m, l)
          });
          i?.protocolVersion && w.setProtocolVersion(i.protocolVersion);
          try {
            return await n.connect(w), (await bt({
              identifier: t,
              authProvider: p,
              staticClientInfo: f,
              transportServerUrl: l,
              transportType: "streamableHttp"
            })) ? {
              connectResult: await St(p, o.getConnectPhaseAuthRequiredEvidence(), l, w, "connect_unauthenticated_static_client")
            } : {
              connectResult: {
                ok: !0,
                client: n,
                transport: w,
                actualType: "streamableHttp"
              }
            };
          } catch (e) {
            if (i && e instanceof Error && e.message.includes("Server already initialized")) return tt(t).warn('Streamable HTTP reconnect hit "Server already initialized"; lifecycle will retry with a fresh initialize (no cached session id)', {
              transportType: "streamableHttp",
              sessionReuse: !0
            }), {
              connectResult: {
                ok: !1,
                error: e.message,
                isRetryable: !0,
                sessionReuseRequired: !0,
                reconnectSession: i
              }
            };
            if (i) {
              if (404 === (0, Ce.RI)(e instanceof Error ? e : new Error(String(e)))) return tt(t).warn("Streamable HTTP reconnect: HTTP 404 with Mcp-Session-Id — session invalid/expired per MCP spec; not falling back to SSE", {
                transportType: "streamableHttp"
              }), {
                connectResult: {
                  ok: !1,
                  error: e instanceof Error ? e.message : String(e),
                  isRetryable: !0
                }
              };
            }
            const c = o.getConnectPhaseAuthRequiredEvidence();
            if (c.hadAuthRequiredEvent && p) {
              if (Be(e, "streamableHttp", p)) {
                const r = e instanceof Error ? e : new Error(String(e));
                return tt(t).info("Connect failed after auth_required with retryable OAuth/transport error; returning retryable failure (streamableHttp)", {
                  transportType: "streamableHttp"
                }), {
                  connectResult: {
                    ok: !1,
                    error: r.message,
                    isRetryable: !0
                  }
                };
              }
              return tt(t).info("Connect failed after auth_required; returning needsAuth (streamableHttp)", {
                transportType: "streamableHttp"
              }), {
                connectResult: await St(p, c, l, w, "connect_auth_error")
              };
            }
            const d = wt(t, m, c, e, "streamableHttp");
            if (d) return d;
            if ((0, we.qw)(e) && p) return tt(t).error(`Auth-related error connecting to streamableHttp server: ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0, {
              transportType: "streamableHttp"
            }), {
              connectResult: await St(p, c, l, w, "connect_auth_error")
            };
            if (function (e) {
              if (!(e instanceof Error)) return !1;
              const t = e.message;
              return t.includes("Redirect URI is not valid") || t.includes("redirect_uri_mismatch") || t.includes("Invalid redirect URI");
            }(e) && p) return tt(t).error(`OAuth config error connecting to streamableHttp server: ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e : void 0, {
              transportType: "streamableHttp",
              retryable: !1
            }), {
              connectResult: await St(p, c, l, w, "oauth_config_error")
            };
            if ((0, Re.P)(e)) {
              if (!a || u) {
                const r = (0, Re.X)(e),
                  n = !r;
                return tt(t).warn(r ? "Streamable HTTP connect failed with ECONNREFUSED; skipping deprecated SSE fallback and surfacing non-retryable failure" : "Known streamable HTTP server returned a backwards-compatibility status; skipping deprecated SSE fallback and retrying streamable HTTP", {
                  transportType: "streamableHttp",
                  retryable: n
                }), {
                  connectResult: {
                    ok: !1,
                    error: e instanceof Error ? e.message : String(e),
                    isRetryable: n
                  }
                };
              }
              return tt(t).warn(`Error connecting to streamableHttp server, falling back to SSE: ${e instanceof Error ? e.message : String(e)}`, {
                transportType: "streamableHttp",
                fallback: "sse"
              }), async function (e, t, r, n, s, o, i, a, c, u, l, d, p) {
                if (l) {
                  tt(e).warn("Streamable HTTP reconnect using existing session ID failed; skipping SSE fallback", {
                    transportType: "streamableHttp",
                    sessionReuse: !0
                  });
                  return {
                    connectResult: {
                      ok: !1,
                      error: d instanceof Error ? d.message : "Existing streamable HTTP session reconnect failed",
                      isRetryable: !0
                    }
                  };
                }
                let f;
                const {
                  headers: h
                } = (0, Ae.m)(a, t.headers);
                try {
                  return f = new ae(new URL(a), {
                    ...(n ? {
                      authProvider: n
                    } : {}),
                    requestInit: {
                      headers: {
                        "User-Agent": ut(o.getAppRoot()),
                        ...(h ?? {})
                      }
                    },
                    fetch: _t(Qe(o, "sse", c, p), u, a)
                  }), await r.connect(f), (await bt({
                    identifier: e,
                    authProvider: n,
                    staticClientInfo: s,
                    transportServerUrl: a,
                    transportType: "sse"
                  })) ? {
                    connectResult: await St(n, i.getConnectPhaseAuthRequiredEvidence(), a, f, "connect_unauthenticated_static_client")
                  } : {
                    connectResult: {
                      ok: !0,
                      client: r,
                      transport: f,
                      actualType: "sse"
                    }
                  };
                } catch (t) {
                  const s = i.getConnectPhaseAuthRequiredEvidence();
                  if (s.hadAuthRequiredEvent && n) {
                    if (Be(t, "sse", n)) {
                      const r = t instanceof Error ? t : new Error(String(t));
                      return tt(e).info("SSE fallback failed after auth_required with retryable OAuth/transport error; returning retryable failure", {
                        transportType: "sse",
                        fallback: !0
                      }), {
                        connectResult: {
                          ok: !1,
                          error: r.message,
                          isRetryable: !0
                        }
                      };
                    }
                    return tt(e).info("SSE fallback failed after auth_required; returning needsAuth", {
                      transportType: "sse",
                      fallback: !0
                    }), {
                      connectResult: await St(n, s, a, f, "sse_fallback_auth_error")
                    };
                  }
                  const o = wt(e, u, s, t, "sse", !0);
                  if (o) return o;
                  if (f && (0, we.qw)(t) && n) return tt(e).warn("Auth-related error connecting to SSE server (fallback)"), {
                    connectResult: await St(n, s, a, f, "sse_fallback_auth_error")
                  };
                  r.close();
                  const c = t instanceof Error ? t : new Error(String(t)),
                    l = !(0, Re.X)(c) && ((0, we.FI)(c, "sse").retryable || xt(c));
                  return tt(e).error(`Error connecting to SSE server after fallback: ${c.message}`, c, {
                    transportType: "sse",
                    fallback: !0,
                    retryable: l
                  }), {
                    connectResult: {
                      ok: !1,
                      error: c.message,
                      isRetryable: l
                    }
                  };
                }
              }(t, r, n, p, f, s, o, l, h, m, i, e, _);
            }
            const g = e instanceof Error ? e : new Error(String(e)),
              y = (0, we.FI)(g, "streamableHttp").retryable || xt(e);
            return tt(t).warn(`Transient error connecting to streamableHttp server: ${g.message}`, {
              transportType: "streamableHttp",
              retryable: y
            }), {
              connectResult: {
                ok: !1,
                error: g.message,
                isRetryable: y
              }
            };
          }
        }(t, n, s, o, i, a, c?.allowDeprecatedSseFallback ?? !0) : "stdio" === n.type ? await async function (e, t, n, s) {
          const o = s.getWorkspaceFolders(),
            i = {
              WORKSPACE_FOLDER_PATHS: o?.map(e => e.uri.fsPath).join(",") ?? "",
              npm_config_yes: "true",
              NPM_CONFIG_YES: "true"
            },
            a = pt(t.command, o);
          let c, u;
          if (t.args && t.args.length > 0) c = a, u = t.args.map(e => pt(e, o));else {
            const e = a.split(" ");
            c = e[0], u = e.slice(1);
          }
          const l = s.getSpawnEnv();
          let d = m.homedir();
          if (t.cwd) d = pt(t.cwd, o);else if (t.projectPath) {
            const e = t.projectPath.split("-").slice(1).join("-"),
              r = o?.find(t => e && t.uri.fsPath.endsWith(e));
            r && (d = r.uri.fsPath);
          }
          const p = {
              ...l,
              ...i,
              ...t.env
            },
            f = await s.getMcpNetworkControlsConfig?.({
              command: [t.command, ...(t.args ?? [])].join(" ")
            });
          at(e, f);
          const h = (0, Pe.$H)(f);
          let g;
          if (void 0 !== h) {
            const {
                SandboxUnsupportedError: t,
                spawnInSandbox: n
              } = await Promise.resolve().then(r.bind(r, 5880)),
              s = await (0, xe.I)(h, d);
            tt(e).info(`MCP stdio sandbox spawn configured: mcpNetworkMode=${h.mcpNetworkMode ?? "unset"}, policyType=${s.type}`), g = (r, o, i) => {
              try {
                return n(r, o, i, s);
              } catch (r) {
                if (r instanceof t) throw new Ie.c(e, r);
                throw r;
              }
            };
          }
          const y = new he({
              cwd: d,
              command: c,
              args: u,
              env: p,
              stderr: "pipe",
              ...(g ? {
                spawn: g
              } : {})
            }),
            _ = st(y);
          let v = "";
          y.stderr?.on("data", t => {
            const r = t.toString();
            if (tt(e).error(`${r}`, void 0, void 0, {
              localOnly: !0
            }), v.length < 8192) {
              const e = 8192 - v.length;
              v += r.slice(0, e);
            }
          });
          try {
            return await n.connect(y), {
              connectResult: {
                ok: !0,
                client: n,
                transport: y,
                actualType: "stdio"
              }
            };
          } catch (n) {
            try {
              await _.waitForClose();
            } catch (t) {
              tt(e).debug(`Error waiting for failed stdio transport to exit: ${t instanceof Error ? t.message : String(t)}`);
            }
            if (n instanceof Ie.c) {
              const {
                  getLastSandboxFailureReason: t
                } = await Promise.resolve().then(r.bind(r, 5880)),
                s = it(t());
              return tt(e).error(`MCP stdio sandbox unavailable: ${n.message}${s ? `; sandboxFailureReasonClass=${s}` : ""}`, void 0, {
                event: "mcp_stdio_sandbox_unavailable",
                sandboxFailureReasonClass: s,
                mcpNetworkMode: h?.mcpNetworkMode
              }), {
                connectResult: {
                  ok: !1,
                  error: n.message,
                  isRetryable: !1
                }
              };
            }
            if (void 0 !== h) {
              const {
                  getLastSandboxFailureReason: t
                } = await Promise.resolve().then(r.bind(r, 5880)),
                s = it(t());
              tt(e).warn(`MCP stdio sandboxed connect failed: ${n.message}${s ? `; sandboxFailureReasonClass=${s}` : ""}`, {
                event: "mcp_stdio_sandbox_connect_failed",
                sandboxFailureReasonClass: s,
                stderrCaptured: v.length > 0,
                mcpNetworkMode: h.mcpNetworkMode
              });
            }
            const s = function (e, t) {
                return (0, ve.v)("stdioConnectFailuresAreNonRetryable", {
                  identifier: e,
                  serverInfo: t
                }) ?? !0;
              }(e, t),
              o = (0, Ce.AR)(n, v, s, c, u);
            return {
              connectResult: {
                ok: !1,
                error: n.message,
                isRetryable: o
              }
            };
          }
        }(t, n, s, o) : "sse" === n.type ? await async function (e, t, r, n, s) {
          const {
              transportServerUrl: o,
              canonicalServerUrl: i
            } = (0, Pe.WV)(t.serverUrl),
            {
              authProvider: a,
              staticClientInfo: c
            } = await Et({
              identifier: e,
              serverInfo: t,
              host: n,
              authEventSink: s,
              canonicalServerUrl: i,
              transportServerUrl: o
            }),
            u = Xe({
              identifier: e,
              host: n,
              serverUrl: i
            }),
            l = vt(t.headers),
            d = (0, Ae.m)(o, t.headers),
            p = d.headers,
            f = yt(d, gt(e, n, t)),
            h = new ae(new URL(o), {
              ...(a ? {
                authProvider: a
              } : {}),
              requestInit: {
                headers: {
                  "User-Agent": ut(n.getAppRoot()),
                  ...(p ?? {})
                }
              },
              fetch: _t(Qe(n, "sse", u, f), l, o)
            });
          try {
            return await r.connect(h), (await bt({
              identifier: e,
              authProvider: a,
              staticClientInfo: c,
              transportServerUrl: o,
              transportType: "sse"
            })) ? {
              connectResult: await St(a, s.getConnectPhaseAuthRequiredEvidence(), o, h, "connect_unauthenticated_static_client")
            } : {
              connectResult: {
                ok: !0,
                client: r,
                transport: h,
                actualType: "sse"
              }
            };
          } catch (t) {
            const n = s.getConnectPhaseAuthRequiredEvidence();
            if (n.hadAuthRequiredEvent && a) {
              if (Be(t, "sse", a)) {
                const r = t instanceof Error ? t : new Error(String(t));
                return tt(e).info("Connect failed after auth_required with retryable OAuth/transport error; returning retryable failure (sse)", {
                  transportType: "sse"
                }), {
                  connectResult: {
                    ok: !1,
                    error: r.message,
                    isRetryable: !0
                  }
                };
              }
              return {
                connectResult: await St(a, n, o, h, "connect_auth_error")
              };
            }
            const i = t instanceof Error ? t : new Error(String(t)),
              c = wt(e, l, n, i, "sse");
            return c || ((0, we.qw)(t) && a ? {
              connectResult: await St(a, n, o, h, "connect_auth_error")
            } : (r.close(), {
              connectResult: {
                ok: !1,
                error: i.message,
                isRetryable: (0, we.FI)(i, "sse").retryable || xt(i)
              }
            }));
          }
        }(t, n, s, o, i) : {
          connectResult: {
            ok: !1,
            error: `Unknown server type: ${n.type}`,
            isRetryable: !1
          }
        };
      } finally {
        i.markConnectPhaseComplete();
      }
    }
    async function Et(e) {
      if (e.suppressOAuth) return {};
      if (mt(e.serverInfo.headers)) return {};
      return (0, et.rl)()(e);
    }
    function xt(e) {
      if (e instanceof Error) {
        const t = (0, Ce.RI)(e);
        if (void 0 !== t) return t >= 500 && t < 600;
      }
      return !1;
    }
    async function Tt() {
      if (t.env.remoteName) return !1;
      try {
        return await t.cursor.getMcpSharedProcessRoutingEnabled();
      } catch {
        return !1;
      }
    }
    async function It(e) {
      return !(await Tt()) || (t = e.serverInfo, !("streamableHttp" !== t?.type || "string" != typeof t.serverUrl || !t.serverUrl.startsWith("mcp-provider://")));
      var t;
    }
    var Pt = r(1455);
    "function" == typeof SuppressedError && SuppressedError;
    Error;
    Error;
    "function" == typeof SuppressedError && SuppressedError;
    var Ot = r(7381),
      Ct = r(5521),
      At = r(7246),
      Rt = r(7888),
      $t = r(4287);
    const Nt = Ot.xI("ZodMiniType", (e, t) => {
        if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        Ct.W4.init(e, t), e.def = t, e.parse = (t, r) => $t.qg(e, t, r, {
          callee: e.parse
        }), e.safeParse = (t, r) => $t.xL(e, t, r), e.parseAsync = async (t, r) => $t.EJ(e, t, r, {
          callee: e.parseAsync
        }), e.safeParseAsync = async (t, r) => $t.bp(e, t, r), e.check = (...r) => e.clone({
          ...t,
          checks: [...(t.checks ?? []), ...r.map(e => "function" == typeof e ? {
            _zod: {
              check: e,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : e)]
        }), e.clone = (t, r) => At.o8(e, t, r), e.brand = () => e, e.register = (t, r) => (t.add(e, r), e);
      }),
      Mt = Ot.xI("ZodMiniString", (e, t) => {
        Ct.$v.init(e, t), Nt.init(e, t);
      });
    function Jt(e) {
      return Rt.Rl(Mt, e);
    }
    const jt = Ot.xI("ZodMiniNumber", (e, t) => {
      Ct.vz.init(e, t), Nt.init(e, t);
    });
    function Dt(e) {
      return Rt.F7(jt, e);
    }
    const Ft = Ot.xI("ZodMiniNever", (e, t) => {
      Ct.Um.init(e, t), Nt.init(e, t);
    });
    function qt(e) {
      return Rt.G8(Ft, e);
    }
    const Ut = Ot.xI("ZodMiniArray", (e, t) => {
      Ct.$p.init(e, t), Nt.init(e, t);
    });
    function Bt(e, t) {
      return new Ut({
        type: "array",
        element: e,
        ...At.A2(t)
      });
    }
    const zt = Ot.xI("ZodMiniObject", (e, t) => {
      Ct.L8.init(e, t), Nt.init(e, t), At.gJ(e, "shape", () => t.shape);
    });
    function Lt(e, t) {
      const r = {
        type: "object",
        get shape() {
          return At.Vy(this, "shape", {
            ...e
          }), this.shape;
        },
        ...At.A2(t)
      };
      return new zt(r);
    }
    const Vt = Ot.xI("ZodMiniUnion", (e, t) => {
      Ct.cu.init(e, t), Nt.init(e, t);
    });
    function Kt(e, t) {
      return new Vt({
        type: "union",
        options: e,
        ...At.A2(t)
      });
    }
    const Wt = Ot.xI("ZodMiniRecord", (e, t) => {
      Ct.h.init(e, t), Nt.init(e, t);
    });
    function Ht(e, t, r) {
      return new Wt({
        type: "record",
        keyType: e,
        valueType: t,
        ...At.A2(r)
      });
    }
    const Yt = Ot.xI("ZodMiniEnum", (e, t) => {
      Ct.VO.init(e, t), Nt.init(e, t);
    });
    function Zt(e, t) {
      const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
      return new Yt({
        type: "enum",
        entries: r,
        ...At.A2(t)
      });
    }
    const Gt = Ot.xI("ZodMiniLiteral", (e, t) => {
      Ct.nu.init(e, t), Nt.init(e, t);
    });
    function Xt(e, t) {
      return new Gt({
        type: "literal",
        values: Array.isArray(e) ? e : [e],
        ...At.A2(t)
      });
    }
    const Qt = Ot.xI("ZodMiniOptional", (e, t) => {
      Ct.ig.init(e, t), Nt.init(e, t);
    });
    function er(e) {
      return new Qt({
        type: "optional",
        innerType: e
      });
    }
    const tr = Ot.xI("ZodMiniCatch", (e, t) => {
      Ct.t$.init(e, t), Nt.init(e, t);
    });
    const rr = Lt({
        CLIENT_ID: Jt(),
        CLIENT_SECRET: er(Jt()),
        scopes: er(Bt(Jt()))
      }),
      nr = (sr = {
        caBundle: Jt().check(Rt.WN(), Rt.m9(1), Rt.Eb(131072))
      }, new zt({
        type: "object",
        get shape() {
          return At.Vy(this, "shape", {
            ...sr
          }), this.shape;
        },
        catchall: qt(),
        ...At.A2(or)
      }));
    var sr, or;
    var ir, ar;
    const cr = Kt([Lt({
      type: er(Xt("stdio")),
      command: Jt(),
      args: er(Bt(Jt())),
      env: er(Ht(Jt(), Jt())),
      envFile: er(Jt()),
      cwd: er(Jt()),
      enabledTools: er(Bt(Jt())),
      startupTimeoutSec: (ir = er(Dt().check(Rt.NC())), ar = void 0, new tr({
        type: "catch",
        innerType: ir,
        catchValue: "function" == typeof ar ? ar : () => ar
      }))
    }), Lt({
      type: er(Zt(["http", "sse"])),
      url: Jt(),
      headers: er(Ht(Jt(), Jt())),
      auth: er(rr),
      tls: er(nr),
      placement: er(Zt(["server", "client"])),
      enabledTools: er(Bt(Jt()))
    })]);
    Lt({
      mcpServers: Ht(Jt(), cr)
    });
    Error;
    var ur;
    !function (e) {
      e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
    }(ur || (ur = {}));
    new Array(20).fill(0).map((e, t) => " ".repeat(t));
    const lr = 200;
    new Array(lr).fill(0).map((e, t) => "\n" + " ".repeat(t)), new Array(lr).fill(0).map((e, t) => "\r" + " ".repeat(t)), new Array(lr).fill(0).map((e, t) => "\r\n" + " ".repeat(t)), new Array(lr).fill(0).map((e, t) => "\n" + "\t".repeat(t)), new Array(lr).fill(0).map((e, t) => "\r" + "\t".repeat(t)), new Array(lr).fill(0).map((e, t) => "\r\n" + "\t".repeat(t));
    var dr;
    !function (e) {
      e.DEFAULT = {
        allowTrailingComma: !1
      };
    }(dr || (dr = {}));
    var pr, fr;
    !function (e) {
      e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
    }(pr || (pr = {})), function (e) {
      e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
    }(fr || (fr = {}));
    var hr;
    !function (e) {
      e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
    }(hr || (hr = {}));
    var mr = r(7949),
      gr = r(753),
      yr = r(3002);
    const _r = (0, yr.cF)(Symbol("otel.span"), void 0),
      vr = (0, yr.cF)(Symbol("otel.root_span"), void 0),
      wr = (0, yr.cF)(Symbol("otel.root_start_ms"), void 0),
      br = (0, yr.cF)(Symbol("otel.suppress_child_spans"), !1),
      Sr = (0, yr.cF)(Symbol("otel.inheritable_span_attributes"), {});
    function kr(e, t) {
      const r = t.get(Sr);
      for (const t in r) {
        const n = r[t];
        "string" != typeof n && "number" != typeof n && "boolean" != typeof n || e.setAttribute(t, n);
      }
    }
    let Er;
    function xr(e) {
      return e.name || "anonymous-context";
    }
    function Tr(e, t) {
      return !!t && (e.get(br) || (r = xr(e), Er?.(r) ?? !1));
      var r;
    }
    function Ir(e = "context-tracer") {
      return gr.uP.getTracer(e);
    }
    function Pr(e, t) {
      const r = Ir(),
        n = e.get(_r);
      if (Tr(e, n)) return e;
      const s = xr(e);
      let o;
      if (n) {
        const e = gr.uP.setSpan(gr._O.active(), n);
        o = r.startSpan(s, t, e);
      } else o = r.startSpan(s, t);
      kr(o, e);
      const i = Date.now();
      let a = e.with(_r, o);
      return n || (a = a.with(vr, o).with(wr, i)), a;
    }
    function Or(e) {
      return e.get(_r);
    }
    function Cr(e) {
      try {
        const t = Or(e);
        if (!t) return;
        const r = t.spanContext(),
          n = e.get(br);
        return {
          traceId: r.traceId,
          spanId: r.spanId,
          traceFlags: n ? 0 : r.traceFlags,
          traceState: r.traceState?.toString()
        };
      } catch {
        return;
      }
    }
    Symbol.for("anysphere.context.activeOtelSpanAls");
    class Ar {
      constructor(e, t, r = !0) {
        this.ctx = e, this.span = t, this.shouldEnd = r;
      }
      [Symbol.dispose]() {
        this.shouldEnd && this.span.end();
      }
    }
    function Rr(e, t) {
      const r = Tr(e, Or(e)),
        n = Pr(e, t),
        s = Or(n);
      return new Ar(n, s, !r);
    }
    var $r = r(7357);
    async function Nr(e, t, r) {
      const {
          max: n = 4
        } = r ?? {},
        s = (0, $r.from)(e.map((e, t) => t)).pipe((0, $r.map)(r => (0, $r.defer)(() => (0, $r.from)(t(e[r])).pipe((0, $r.map)(e => ({
          idx: r,
          v: e
        }))))), (0, $r.mergeAll)(n), (0, $r.reduce)((e, t) => (e[t.idx] = t.v, e), []));
      return (0, $r.firstValueFrom)(s);
    }
    Error;
    r(1421);
    const Mr = (0, yr.cF)(Symbol("metricsBackend"), {
      record: () => {},
      increment: () => {},
      gauge: () => {},
      histogram: () => {}
    });
    function Jr(e) {
      return e.get(Mr);
    }
    function jr(e, t) {
      const r = {
        name: e,
        type: "counter",
        description: t?.description,
        labelNames: t?.labelNames
      };
      return {
        increment: (e, t, n) => {
          Jr(e).increment(e, r, t ?? 1, n);
        },
        record: (e, t, n) => {
          Jr(e).record(e, r, t, n);
        }
      };
    }
    function Dr(e, t) {
      const r = {
        name: e,
        type: "histogram",
        description: t?.description,
        labelNames: t?.labelNames
      };
      return {
        histogram: (e, t, n) => {
          Jr(e).histogram(e, r, t, n);
        },
        record: (e, t, n) => {
          Jr(e).record(e, r, t, n);
        }
      };
    }
    var Fr = r(9507);
    function qr(e, t, r) {
      return Object.defineProperty(e, t, {
        value: r,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }), r;
    }
    function Ur(e, t, r) {
      if ("#" !== r.charAt(0)) return {
        kind: "scalar",
        T: Number(r)
      };
      const n = t[Number(r.slice(1))];
      return "function" == typeof n ? {
        kind: "message",
        T: n
      } : {
        kind: "enum",
        T: e.getEnumType(n)
      };
    }
    class Br extends Fr.Message {
      static get typeName() {
        const e = this;
        return qr(e, "typeName", e.$p() + function (e) {
          const t = e[0],
            r = t.indexOf("|");
          return -1 === r ? t : t.slice(0, r);
        }(e.$()));
      }
      static get fields() {
        const e = this,
          t = e.$(),
          r = e.runtime;
        return qr(e, "fields", r.util.newFieldList(() => function (e, t) {
          const r = t[0].split("|"),
            n = t.slice(1),
            s = [];
          for (let t = 1; t < r.length; t++) {
            const o = r[t].split(" "),
              i = Number(o[0]),
              a = o[1];
            let c = o[2],
              u = o[3];
            const l = c.charAt(c.length - 1);
            "?" !== l && "*" !== l || (u = l, c = c.slice(0, -1));
            const d = c.indexOf(",");
            if (-1 !== d) {
              s.push({
                no: i,
                name: a,
                kind: "map",
                K: Number(c.slice(0, d)),
                V: Ur(e, n, c.slice(d + 1))
              });
              continue;
            }
            const p = Object.assign({
              no: i,
              name: a
            }, Ur(e, n, c));
            "?" === u ? p.opt = !0 : "*" === u ? p.repeated = !0 : void 0 !== u && (p.oneof = u), s.push(p);
          }
          return s;
        }(r, t)));
      }
    }
    function zr(e, t, r, n, s) {
      const o = r.slice(r.lastIndexOf(".") + 1);
      let i, a;
      if (1 === s) {
        const e = function (e) {
          return (e.charAt(0) + e.slice(1).replace(/[A-Z]/g, e => "_" + e)).toUpperCase() + "_";
        }(o);
        a = n.map(e => e[1]), i = a.map(t => e + t);
      } else i = n.map(e => e[1]), a = void 0 === s ? function (e, t) {
        const r = (e.charAt(0) + e.slice(1).replace(/[A-Z]/g, e => "_" + e)).toLowerCase() + "_",
          n = [];
        for (const e of t) {
          if (!e.toLowerCase().startsWith(r)) return t.slice();
          const s = e.slice(r.length);
          if ("" === s || /^[0-9]/.test(s)) return t.slice();
          n.push(s);
        }
        return n;
      }(o, i) : s;
      const c = {},
        u = [];
      for (let e = 0; e < n.length; e++) {
        const t = n[e][0];
        c[a[e]] = t, c[t] = a[e], u.push({
          no: t,
          name: i[e]
        });
      }
      return e.util.setEnumType(c, t + r, u), c;
    }
    class Lr extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }