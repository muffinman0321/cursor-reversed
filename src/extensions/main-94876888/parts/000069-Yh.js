async function Yh(e, t, r, n, s, o) {
      const {
        status: i,
        statusDetail: a,
        statusRetryable: c
      } = Hh(n);
      if ("needsAuth" === i && !0 === o?.preserveOfferingsOnNeedsAuth) return {
        serverIdentifier: t,
        serverName: r.serverName,
        status: i,
        statusDetail: a,
        statusRetryable: c,
        tools: s?.tools ?? [],
        resources: s?.resources ?? [],
        prompts: s?.prompts ?? [],
        instructions: s?.instructions
      };
      const [u, l, d, p] = await async function (e, t, r, n, s) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const i = Lh(o, Rr(e.withName(t)), !1);
          i.span.setAttribute("mcp.lease.connection", (0, Ee.OV)());
          for (const [e, t] of Object.entries(r)) i.span.setAttribute(e, t);
          const a = Date.now();
          try {
            const e = await n(i.ctx),
              t = Date.now() - a;
            return i.span.setAttribute("mcp.op.duration_ms", String(t)), i.span.setAttribute("mcp.op.outcome", "success"), s?.(e, i.span, t), e;
          } catch (e) {
            const t = Date.now() - a;
            throw i.span.setAttribute("mcp.op.duration_ms", String(t)), i.span.setAttribute("mcp.op.outcome", "error"), i.span.setAttribute("mcp.op.error", e instanceof Error ? e.message.slice(0, 200) : String(e).slice(0, 200)), e;
          }
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          Vh(o);
        }
      }(e, `fetchServerSnapshot(${t})`, {
        "mcp.fetch.identifier": t,
        "mcp.fetch.status": i
      }, async e => Promise.allSettled([r.getTools(e), r.listResources(e), r.listPrompts(e), r.getInstructions(e)]), (e, t, r) => {
        Wh("mcp.snapshot.fetch_all_duration_ms", r), t.setAttribute("mcp.fetch.tools_ok", String("fulfilled" === e[0].status)), t.setAttribute("mcp.fetch.resources_ok", String("fulfilled" === e[1].status)), t.setAttribute("mcp.fetch.prompts_ok", String("fulfilled" === e[2].status)), t.setAttribute("mcp.fetch.instructions_ok", String("fulfilled" === e[3].status));
      });
      "rejected" === u.status && Wh("mcp.snapshot.fetch_tools_error", 1, "increment"), "rejected" === l.status && Wh("mcp.snapshot.fetch_resources_error", 1, "increment"), "rejected" === d.status && Wh("mcp.snapshot.fetch_prompts_error", 1, "increment"), "rejected" === p.status && Wh("mcp.snapshot.fetch_instructions_error", 1, "increment");
      const f = "fulfilled" === u.status ? u.value : s?.tools ?? [],
        h = "fulfilled" === l.status ? l.value.resources : s?.resources ?? [],
        m = "fulfilled" === d.status ? d.value : s?.prompts ?? [],
        g = "fulfilled" === p.status ? p.value : s?.instructions;
      return {
        serverIdentifier: t,
        serverName: r.serverName,
        status: i,
        statusDetail: a,
        statusRetryable: c,
        tools: f,
        resources: h,
        prompts: m,
        instructions: g
      };
    }
    async function Zh(e, t) {
      const r = [...new Set(t)].filter(t => void 0 !== e.get(t));
      0 !== r.length && (await Promise.all(r.map(t => e.update(t, void 0))));
    }
    function Gh(e) {
      return p.getLogger(e);
    }
    function Xh(e) {
      if (e) return (0, bn.createHash)("sha256").update(e).digest("hex").slice(0, 12);
    }
    function Qh(e) {
      return {
        ...(0, s.O3I)(e)
      };
    }
    async function em(e, t, r, n) {
      try {
        await n("mcp.oauthRefreshFailed", {
          identifier: e,
          path: t,
          errorName: r instanceof Error ? r.name : null != r ? typeof r : void 0,
          errorMessage: r instanceof Error ? r.message : r ? String(r) : void 0,
          isOAuthError: "object" == typeof r && null !== r && "errorCode" in r
        });
      } catch (t) {
        Gh(e).debug(`Failed to report OAuth refresh failure: ${t instanceof Error ? t.message : String(t)}`);
      }
    }
    async function tm(e, t, r) {
      try {
        await r("mcp.oauthStorageCleared", {
          identifier: e,
          reason: t
        });
      } catch (t) {
        Gh(e).debug(`Failed to report OAuth storage clear: ${t instanceof Error ? t.message : String(t)}`);
      }
    }
    function rm(e) {
      try {
        const t = kn.join(e, "product.json");
        return JSON.parse(Sn.readFileSync(t, "utf8")).urlProtocol || "cursor";
      } catch (e) {
        return p.warn(`Failed to read urlProtocol from product.json, using cursor as fallback: ${e instanceof Error ? e.message : String(e)}`), "cursor";
      }
    }
    const nm = yo.Lt;
    async function sm(e) {
      return async function (e) {
        if (!e) return Je;
        try {
          const t = await e("mcp_oauth_refresh_policy");
          return t && "object" == typeof t ? {
            classifyBeforeWipe: "boolean" == typeof t.classifyBeforeWipe && t.classifyBeforeWipe
          } : Je;
        } catch {
          return Je;
        }
      }(e.getDynamicConfigValue);
    }
    async function om(e) {
      const t = e.getDynamicConfigValue;
      if (t) try {
        return await t("mcp_oauth_sweep_config");
      } catch {
        return;
      }
    }
    const im = "mcp_oauth_loopback_redirect";
    async function am(e) {
      const t = e.getDynamicConfigValue;
      if (t) try {
        const e = await t(im);
        return e?.ipv4Hosts;
      } catch {
        return;
      }
    }
    async function cm(e, t) {
      const r = await om(e),
        n = "refresh" === t ? r?.refreshLockTtlMs : r?.registrationLockTtlMs;
      return "number" == typeof n && Number.isFinite(n) && n > 0 ? n : 1e4;
    }
    const um = no({
      clearedAtMs: eo(),
      expiresAtMs: eo(),
      normalizedServerUrl: Qs().optional(),
      serverOrigin: Qs().optional(),
      clientId: Qs().optional(),
      authHash: Qs().optional(),
      expiredTombstone: to().optional()
    });
    function lm(e, t) {
      return (0, s.tBH)(e, t);
    }
    function dm(e) {
      return {
        authUrl: (0, s.QDM)(e)
      };
    }
    function pm(e) {
      return {
        serverUrl: (0, s.q2e)(e)
      };
    }
    function fm(e) {
      try {
        const t = new URL(e);
        return {
          normalizedServerUrl: (0, s.Yl9)(e),
          serverOrigin: t.origin
        };
      } catch {
        return;
      }
    }
    no({
      client_id: Qs(),
      client_secret: Qs().optional(),
      redirect_uris: ro(Qs()).optional(),
      grant_types: ro(Qs()).optional(),
      response_types: ro(Qs()).optional(),
      token_endpoint_auth_method: Qs().optional(),
      client_name: Qs().optional(),
      logo_uri: Qs().optional()
    }).passthrough();
    const hm = no({
      redirect_uris: ro(Qs()).optional()
    });
    function mm() {
      return {
        workspaceId: t.cursor.workspaceId()
      };
    }
    function gm(e, t, r, n) {
      return function (e, t, r, n) {
        const s = {
          id: e,
          owner: t,
          ...(void 0 !== r ? {
            attemptId: r
          } : {}),
          ...(void 0 !== n?.surface ? {
            surface: n.surface
          } : {})
        };
        return (0, fo.$)(JSON.stringify(s));
      }(e, t, r, n);
    }
    const ym = "identifier:v1:",
      _m = "raw-identifier:v1:";
    function vm(e) {
      return Buffer.from(e, "utf8").toString("base64url");
    }
    function wm(e, t) {
      return Buffer.from(e.slice(t.length), "base64url").toString("utf8");
    }
    const bm = ({
        baseKey: e,
        identifier: t
      }) => {
        const r = function (e) {
          return e.startsWith(ym) || e.startsWith(_m) || e.startsWith("url:") || e.startsWith("oauth-attempt:");
        }(t) ? `${_m}${vm(t)}` : t;
        return (0, yo.S$)({
          baseKey: e,
          identifier: r
        });
      },
      Sm = ({
        baseKey: e,
        identifier: t
      }) => {
        const r = vm(t);
        return (0, yo.S$)({
          baseKey: e,
          identifier: `${ym}${r}`
        });
      },
      km = e => e.startsWith(ym) ? wm(e, ym) : e.startsWith(_m) ? wm(e, _m) : e,
      Em = e => e.startsWith(ym),
      xm = ({
        baseKey: e,
        serverUrl: t
      }) => (0, yo.vL)({
        baseKey: e,
        serverUrl: t
      });
    function Tm(e) {
      return (0, yo.ds)(e);
    }
    const Im = new Map();
    function Pm(e) {
      return xo(e);
    }
    function Om(e) {
      return {
        readAttempt: async t => Im.get(t) ?? e.oauthAttempts.readAttempt(t)
      };
    }
    function Cm(e) {
      return {
        ...Om(e),
        getSecret: t => e.secrets.get(t)
      };
    }
    function Am(e) {
      if (!e?.client_secret) return e;
      const {
        client_secret: t,
        ...r
      } = e;
      return r;
    }
    async function Rm(e, t) {
      const r = Im.has(t),
        n = await Io(Cm(e), t);
      return r && n && Im.set(t, n), n;
    }
    let $m, Nm;
    async function Mm(e, t) {
      const r = await e.oauthAttempts.sweepStaleAttempts(t);
      for (const e of r) Im.delete(e);
    }
    async function Jm(e, t) {
      const r = await async function (e) {
          const t = (await om(e))?.oauthAttemptTtlMs;
          return "number" == typeof t && Number.isFinite(t) && t > 0 ? t : 36e5;
        }(e),
        n = t?.maxAgeMs ?? r;
      if (void 0 !== t?.maxAgeMs) return void (await Mm(e, n));
      if (Nm) return void (await Nm);
      const s = Date.now();
      if (void 0 !== $m && s - $m < 36e5) return;
      $m = s;
      const o = Mm(e, n);
      Nm = o;
      try {
        await o;
      } catch (e) {
        throw $m = void 0, e;
      } finally {
        Nm === o && (Nm = void 0);
      }
    }
    async function jm(e, t, r) {
      const n = await async function (e, t, r) {
        const n = t.id;
        if (t.owner.workspaceId !== r.workspaceId) return {
          kind: "ignored",
          reason: "workspace_mismatch",
          identifier: n,
          attemptId: t.attemptId
        };
        if (!t.attemptId) return {
          kind: "ignored",
          reason: "legacy_callback_unsupported",
          identifier: n
        };
        const s = await Io(e, t.attemptId);
        return s ? s.identifier !== n || s.owner.workspaceId !== t.owner.workspaceId ? {
          kind: "ignored",
          reason: "attempt_identifier_mismatch",
          identifier: n,
          attemptId: t.attemptId
        } : s.serverUrl ? s.clientInformation ? {
          kind: "resolved",
          identifier: n,
          serverUrl: s.serverUrl,
          transportServerUrl: s.transportServerUrl ?? s.serverUrl,
          attemptState: s
        } : {
          kind: "error",
          reason: "missing_client_information",
          identifier: n,
          attemptId: t.attemptId,
          serverUrl: s.serverUrl,
          transportServerUrl: s.transportServerUrl ?? s.serverUrl
        } : {
          kind: "error",
          reason: "missing_server_url",
          identifier: n,
          attemptId: t.attemptId
        } : {
          kind: "ignored",
          reason: "stale_missing_attempt",
          identifier: n,
          attemptId: t.attemptId
        };
      }(Cm(e), t, r);
      return "ignored" === n.kind && "stale_missing_attempt" === n.reason && p.warn("OAuth callback ignored: no persisted attempt (stale or swept)", c({
        event: "oauth_callback_stale_missing_attempt",
        identifier: n.identifier,
        attemptId: t.attemptId
      })), n;
    }
    function Dm(e) {
      const t = e?.scopes;
      if (!Array.isArray(t)) return;
      const r = t.filter(e => "string" == typeof e && e.length > 0);
      return r.length ? r : void 0;
    }
    async function Fm(e) {
      return Dm(e.authConfig) ?? (await (e.useProperWellKnown ? async function (e) {
        try {
          const t = await vh(e, void 0, (e, t) => fetch(e, {
            ...t,
            signal: AbortSignal.timeout(5e3)
          }));
          if (!t) return;
          const r = t.scopes_supported;
          if (!Array.isArray(r) || !r.every(e => "string" == typeof e)) return;
          const n = r.filter(e => e.length > 0);
          return n.length ? n : void 0;
        } catch {
          return;
        }
      }(e.serverUrl) : async function (e) {
        try {
          const t = new URL("/.well-known/oauth-authorization-server", e),
            r = await fetch(t.toString(), {
              headers: {
                Accept: "application/json"
              },
              signal: AbortSignal.timeout(5e3)
            });
          if (!r.ok) return;
          const n = (await r.json()).scopes_supported;
          if (!Array.isArray(n) || !n.every(e => "string" == typeof e)) return;
          const s = n.filter(e => e.length > 0);
          return s.length ? s : void 0;
        } catch {
          return;
        }
      }(e.serverUrl)));
    }