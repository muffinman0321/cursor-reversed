const Um = new Map();
    const Bm = require("node:http"),
      zm = ["html,body{margin:0;min-height:100%;}", 'body{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0c0c0d;color:#f4f4f5;}', ".page{display:flex;min-height:100vh;flex:1;align-items:center;justify-content:center;}", ".content{text-align:center;}", ".message{font-size:1.125rem;line-height:1.75rem;margin:0;font-weight:400;}", ".hint{margin:0.5rem 0 0;font-size:1rem;line-height:1.5rem;color:#a1a1aa;}", ".return-link{display:inline-block;margin-top:1rem;font-size:1rem;line-height:1.5rem;color:#f4f4f5;text-decoration:underline;text-underline-offset:4px;}"].join("");
    function Lm(e) {
      return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function Vm(e) {
      const t = e.returnUrl;
      return ["<!doctype html>", '<html lang="en">', "<head>", '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${Lm(e.title ?? "Cursor Agent - Turn your ideas into code")}</title>`, "<style>", zm, "</style>", "</head>", "<body>", '<main class="page">', '<div class="content">', `<p class="message">${Lm(e.message)}</p>`, `<p class="hint">${Lm(e.hint)}</p>`, void 0 !== t ? `<a class="return-link" href="${Lm(t)}">${Lm(e.returnLabel ?? "Return to Cursor")}</a>` : "", "</div>", "</main>", !0 === e.autoRedirect && void 0 !== t ? `<script>setTimeout(function(){ window.location.href = ${r = t, JSON.stringify(r).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029")}; }, 500);<\/script>` : "", "</body>", "</html>"].join("");
      var r;
    }
    function Km(e) {
      return Vm({
        message: "Authorization complete!",
        hint: "You can close this tab and return to Cursor.",
        returnUrl: e,
        autoRedirect: void 0 !== e
      });
    }
    function Wm(e) {
      return Vm({
        message: "OAuth callback failed.",
        hint: "Return to Cursor and try connecting again.",
        returnUrl: e
      });
    }
    const Hm = 12e4,
      Ym = "/cancel",
      Zm = "cancelled",
      Gm = "/claim",
      Xm = "unclaimed",
      Qm = "OAuth login superseded by a newer attempt",
      eg = "text/html; charset=utf-8";
    function tg(e, t) {
      const r = (n = t.search).startsWith("?") ? n.slice(1) : n;
      var n;
      return {
        method: e,
        url: t,
        query: r,
        param: e => po({
          query: r,
          key: e
        })
      };
    }
    const rg = {
      info: () => {},
      warn: () => {}
    };
    function ng(e) {
      return e instanceof Error ? e.message : String(e);
    }
    function sg(e) {
      return e instanceof Error ? e : new Error(String(e));
    }
    function og(e) {
      return "EADDRINUSE" === e.code || e.message.includes("EADDRINUSE") || e.message.includes("already in use");
    }
    function ig(e, t) {
      const r = e.includes(":") ? `[${e}]` : e;
      return new URL(`http://${r}:${t}${Ym}`);
    }
    async function ag(e) {
      try {
        const t = await fetch(ig(e.host, e.port), {
          method: "POST",
          signal: AbortSignal.timeout(500)
        });
        return t.ok && (await t.text()) === Zm;
      } catch {
        return !1;
      }
    }
    function cg(e) {
      return void 0 === e ? Gm : `${Gm}?${new URLSearchParams({
        state: e
      }).toString()}`;
    }
    const ug = async ({
      host: e,
      port: t,
      state: r
    }) => {
      try {
        const n = await fetch(new URL(cg(r), ig(e, t)), {
          signal: AbortSignal.timeout(500)
        });
        return {
          ok: n.ok,
          body: await n.text()
        };
      } catch {
        return;
      }
    };
    function lg(e, t) {
      const r = po({
        query: e,
        key: "state"
      });
      if (r !== t) return;
      const n = po({
        query: e,
        key: "error"
      });
      if (void 0 !== n) return {
        ok: !1,
        error: n,
        errorDescription: po({
          query: e,
          key: "error_description"
        }),
        state: r,
        query: e
      };
      const s = po({
        query: e,
        key: "code"
      });
      return void 0 !== s && s.length > 0 ? {
        ok: !0,
        code: s,
        state: r,
        query: e
      } : void 0;
    }
    async function dg(e) {
      await new Promise(t => {
        const r = setTimeout(t, e);
        r.unref?.();
      });
    }
    async function pg(e) {
      await new Promise(t => setTimeout(t, e));
    }
    const fg = new URL(e.tl).hostname,
      hg = "127.0.0.1";
    function mg(e) {
      return e === hg ? [hg] : e.includes(":") ? [e.replace(/^\[|\]$/g, "")] : [hg, "::1"];
    }
    function gg(e) {
      if ("http:" !== e.protocol || !function (e) {
        return e === fg || e === hg || "[::1]" === e || "::1" === e;
      }(e.hostname)) throw new Error("MCP OAuth redirect_uri must be a loopback HTTP URL.");
      const t = Number.parseInt(e.port, 10);
      if (!Number.isInteger(t) || t <= 0) throw new Error("MCP OAuth redirect_uri must include a port.");
      return {
        port: t
      };
    }
    const yg = {
      hosts: e => mg(e.hostname),
      cancel: ag,
      claim: ug,
      bind: async ({
        redirectUrl: e,
        host: t,
        onRequest: r
      }) => {
        const {
            port: n
          } = gg(e),
          s = (0, Bm.createServer)({
            maxHeaderSize: 65536
          }, (t, n) => {
            let s;
            try {
              s = new URL(t.url ?? "/", e.origin);
            } catch {
              return void n.writeHead(400, {
                "Content-Type": eg
              }).end("Bad request.");
            }
            r(tg(t.method ?? "GET", s)).then(e => {
              const t = Buffer.from(e.body, "utf8");
              let r = !1;
              const s = () => {
                r || (r = !0, setImmediate(() => e.onFlushed?.()));
              };
              n.destroyed ? s() : (n.once("finish", s), n.once("close", s), n.writeHead(e.statusCode, {
                "Content-Type": eg,
                "Content-Length": String(t.byteLength),
                Connection: "close"
              }), n.end(t));
            });
          });
        try {
          await new Promise((e, r) => {
            const o = e => r(e);
            s.once("error", o), s.listen(n, t, () => {
              s.off("error", o), e();
            });
          });
        } catch (e) {
          throw s.close(), e;
        }
        return s.unref(), {
          close: () => new Promise(e => {
            s.close(() => e()), s.closeAllConnections?.();
          }),
          destroy: () => new Promise(e => {
            s.close(() => e()), s.closeAllConnections?.();
          })
        };
      }
    };
    class _g {
      constructor(e) {
        this.origins = new Map(), this.live = new Map(), this.closing = new Map(), this.bind = e?.bind ?? yg, this.requestCancel = this.bind.cancel ?? ag, this.requestClaim = this.bind.claim ?? ug, this.log = e?.log ?? rg;
      }
      async acquire(e, t, r, n = !0) {
        gg(e);
        const s = e.origin,
          o = {
            handler: t,
            onPreempt: r
          };
        for (;;) {
          const t = this.closing.get(s);
          if (null != t) {
            await t;
            continue;
          }
          let r = this.origins.get(s);
          if (null == r) {
            r = this.bindOrigin(e, n), this.origins.set(s, r);
            const t = r;
            t.catch(() => {
              this.origins.get(s) === t && this.origins.delete(s);
            });
          }
          const i = await r;
          if (i.dead) throw new Error(Qm);
          if (this.origins.get(s) !== r || this.closing.has(s)) continue;
          i.registrations.add(o);
          let a = !1;
          return async () => {
            if (a) return;
            if (a = !0, i.registrations.delete(o), i.registrations.size > 0) return;
            if (await Promise.allSettled([...i.inFlight]), i.registrations.size > 0) return;
            if (this.origins.get(s) !== r) {
              const e = this.closing.get(s);
              return void (null != e && (await e));
            }
            this.origins.delete(s), this.forgetLive(s, i);
            const e = this.closeServers(i, "close");
            this.closing.set(s, e);
            try {
              await e;
            } finally {
              this.closing.get(s) === e && this.closing.delete(s);
            }
          };
        }
      }
      async bindMissing(e, t = !0) {
        const r = this.live.get(e.origin);
        if (null == r || r.dead) return "incomplete";
        const n = await this.bindHosts(r, t);
        if (!r.dead && r.servers.size === r.hosts.length) return "complete";
        if (!n.some(og)) return "incomplete";
        const s = mg(e.hostname).includes("::1") ? "::1" : hg;
        return !r.dead && r.servers.has(s) ? "reachable" : "occupied";
      }
      async foreignHolderSpeaksClaim(e) {
        const {
            port: t
          } = gg(e),
          r = this.unboundHosts(e);
        return r.length > 0 && async function (e) {
          const t = e.claim ?? ug;
          for (const r of e.hosts) {
            const n = await t({
              host: r,
              port: e.port
            });
            if (n?.body === Xm) return !0;
          }
          return !1;
        }({
          hosts: r,
          port: t,
          claim: this.requestClaim
        });
      }
      async pollForeignClaim(e, t) {
        const {
            port: r
          } = gg(e),
          n = this.unboundHosts(e);
        return 0 === n.length ? void 0 : async function (e) {
          const t = e.claim ?? ug;
          for (const r of e.hosts) {
            const n = await t({
                host: r,
                port: e.port,
                state: e.state
              }),
              s = !0 === n?.ok ? lg(n.body, e.state) : void 0;
            if (void 0 !== s) return s;
          }
        }({
          hosts: n,
          port: r,
          state: t,
          claim: this.requestClaim
        });
      }
      takeParkedCallback(e, t) {
        const r = this.live.get(e.origin);
        if (null == r || r.dead) return;
        const n = this.takeForeignCallback(r, t);
        return void 0 === n ? void 0 : lg(n, t);
      }
      unboundHosts(e) {
        const t = this.live.get(e.origin);
        return null == t || t.dead ? this.bind.hosts(e) : t.hosts.filter(e => !t.servers.has(e));
      }
      async dispose() {
        const e = [...this.live.values()];
        this.live.clear();
        const t = [...this.origins.values()];
        this.origins.clear();
        for (const t of e) this.killRegistrations(t), await this.closeServers(t, "destroy");
        for (const e of t) try {
          const t = await e;
          this.killRegistrations(t), await this.closeServers(t, "destroy");
        } catch {}
        const r = [...this.closing.values()];
        this.closing.clear(), await Promise.allSettled(r);
      }
      async closeServers(e, t) {
        const r = [...e.servers.values()];
        e.servers.clear(), await Promise.all(r.map(e => "close" === t ? e.close() : e.destroy()));
      }
      async bindOrigin(e, t) {
        const r = e.origin,
          n = {
            redirectUrl: e,
            hosts: this.bind.hosts(e),
            servers: new Map(),
            registrations: new Set(),
            inFlight: new Set(),
            foreignCallbacks: new Map(),
            dead: !1
          };
        this.live.set(r, n);
        try {
          const e = await this.bindHosts(n, t);
          if (n.dead) throw new Error(Qm);
          if (0 === n.servers.size) throw this.forgetLive(r, n), e[0] ?? new Error(`MCP OAuth loopback could not bind ${r}.`);
          return this.log.info({
            kind: "listening",
            detail: r
          }), n;
        } catch (e) {
          throw n.dead || (this.forgetLive(r, n), await this.closeServers(n, "destroy")), e;
        }
      }
      async bindOneHost(e, t, r) {
        if (e.dead) return !1;
        const n = await this.bind.bind({
          redirectUrl: e.redirectUrl,
          host: t,
          onRequest: e => this.dispatch(r, e)
        });
        return e.servers.set(t, n), !e.dead && this.live.get(r) === e || (e.servers.delete(t), await n.destroy(), !1);
      }
      async bindHosts(e, t = !0) {
        const r = e.redirectUrl.origin,
          {
            port: n
          } = gg(e.redirectUrl),
          s = [];
        for (const o of e.hosts) if (!e.servers.has(o)) try {
          if (!(await this.bindOneHost(e, o, r))) break;
        } catch (i) {
          const a = sg(i);
          if (t && og(a) && (await this.requestCancel({
            host: o,
            port: n
          }), await this.retryBindAfterCancel(e, o, r))) continue;
          s.push(a);
        }
        return s;
      }
      async retryBindAfterCancel(e, t, r) {
        for (let n = 0; n < 10; n++) try {
          return await this.bindOneHost(e, t, r);
        } catch {
          if (9 === n) return !1;
          await pg(50);
        }
        return !1;
      }
      async dispatch(e, t) {
        const r = this.live.get(e);
        if (null == r || r.dead) return {
          statusCode: 404,
          body: "Not found."
        };
        const n = this.route(r, t);
        r.inFlight.add(n);
        try {
          return await n;
        } finally {
          r.inFlight.delete(n);
        }
      }
      async route(e, t) {
        if ("POST" === t.method && t.url.pathname === Ym) return {
          statusCode: 200,
          body: Zm,
          onFlushed: () => this.preemptOrigin(e)
        };
        if ("GET" === t.method && t.url.pathname === Gm) {
          const r = this.takeForeignCallback(e, t.param("state"));
          return void 0 === r ? {
            statusCode: 404,
            body: Xm
          } : {
            statusCode: 200,
            body: r
          };
        }
        for (const r of [...e.registrations]) try {
          const e = await r.handler(t);
          if (void 0 !== e) return e;
        } catch (e) {
          this.log.warn({
            kind: "handler-failed",
            detail: ng(e)
          });
        }
        const r = this.parkUnclaimedCallback(e, t);
        return void 0 !== r ? r : {
          statusCode: 404,
          body: "Not found."
        };
      }
      parkUnclaimedCallback(e, t) {
        const r = function (e, t) {
          if ("GET" !== t.method || t.url.pathname !== e.pathname) return;
          if (t.query.length > 16384) return;
          if (void 0 === t.param("code") && void 0 === t.param("error")) return;
          const r = t.param("state");
          return void 0 !== r && r.length > 0 && r.length <= 4096 ? r : void 0;
        }(e.redirectUrl, t);
        if (void 0 === r) return;
        const n = Date.now();
        for (const [t, r] of e.foreignCallbacks) n - r.at > Hm && e.foreignCallbacks.delete(t);
        if (!e.foreignCallbacks.has(r) && e.foreignCallbacks.size >= 32) {
          const t = e.foreignCallbacks.keys().next().value;
          void 0 !== t && e.foreignCallbacks.delete(t);
        }
        return e.foreignCallbacks.set(r, {
          query: t.query,
          at: n
        }), {
          statusCode: 200,
          body: Vm({
            message: "Authorization received.",
            hint: "Go back to the app that asked you to sign in. You can close this tab."
          })
        };
      }
      takeForeignCallback(e, t) {
        if (void 0 === t || 0 === t.length) return;
        const r = e.foreignCallbacks.get(t);
        return void 0 === r || (e.foreignCallbacks.delete(t), Date.now() - r.at > Hm) ? void 0 : r.query;
      }
      forgetLive(e, t) {
        this.live.get(e) === t && this.live.delete(e);
      }
      killRegistrations(e) {
        if (e.dead) return;
        e.dead = !0, e.foreignCallbacks.clear();
        const t = [...e.registrations];
        e.registrations.clear();
        for (const e of t) e.onPreempt?.();
      }
      preemptOrigin(e) {
        if (e.dead) return;
        const t = e.redirectUrl.origin;
        if (this.killRegistrations(e), this.forgetLive(t, e), this.origins.has(t) && this.origins.delete(t), this.closing.has(t)) return void this.closeServers(e, "destroy");
        const r = this.closeServers(e, "destroy");
        this.closing.set(t, r), r.finally(() => {
          this.closing.get(t) === r && this.closing.delete(t);
        }), this.log.info({
          kind: "callback-aborted",
          detail: Qm
        });
      }
    }
    let vg;
    async function wg(e, t) {
      if (void 0 === t.release) {
        let r;
        try {
          r = await e.registry.acquire(e.redirectUrl, e.handler, e.onPreempt, !1);
        } catch {
          return;
        }
        if (t.finished) return void (await r());
        t.release = r;
      }
      "complete" === (await e.registry.bindMissing(e.redirectUrl, !1)) && (t.handoff = !1);
    }
    async function bg(t) {
      const {
          log: r,
          registry: n,
          redirectUrl: s,
          successPage: o,
          errorPage: i,
          timeoutMs: a
        } = function (t) {
          return {
            log: t.log ?? rg,
            registry: t.registry ?? (vg ??= new _g(), vg),
            redirectUrl: t.redirectUrl ?? e.tl,
            successPage: t.pages?.success ?? (() => Km()),
            errorPage: t.pages?.error ?? (() => Wm()),
            timeoutMs: t.timeoutMs ?? Hm
          };
        }(t),
        c = new URL(s);
      let u;
      const l = new Promise(e => {
          u = e;
        }),
        d = {
          registry: n,
          redirectUrl: c,
          handler: async e => {
            if (e.url.pathname !== c.pathname || "GET" !== e.method) return;
            const n = e.param("state");
            if (!t.claims(n)) return;
            const s = e.param("error"),
              a = e.param("code"),
              l = void 0 !== s ? new Error(s) : void 0 === a ? new Error("No authorization code provided") : void 0;
            return void 0 !== l ? (r.warn({
              kind: "callback-failed",
              detail: l.message
            }), {
              statusCode: 400,
              body: i(),
              onFlushed: () => u({
                error: l
              })
            }) : {
              statusCode: 200,
              body: o(),
              onFlushed: () => {
                r.info({
                  kind: "callback-delivered",
                  detail: c.origin
                }), u({
                  result: {
                    code: a,
                    state: n,
                    query: e.query
                  }
                });
              }
            };
          },
          onPreempt: () => {
            u({
              error: new Error(Qm)
            }), r.info({
              kind: "callback-aborted",
              detail: Qm
            });
          }
        },
        p = await async function (e) {
          const {
              registry: t,
              redirectUrl: r
            } = e,
            n = {
              release: void 0,
              handoff: !1,
              finished: !1
            };
          try {
            n.release = await t.acquire(r, e.handler, e.onPreempt);
          } catch (e) {
            if (!(e instanceof Error && og(e) && (await t.foreignHolderSpeaksClaim(r)))) throw e;
            return n.handoff = !0, n;
          }
          const s = await t.bindMissing(r);
          return n.handoff = "complete" !== s && (await t.foreignHolderSpeaksClaim(r)), n;
        }(d),
        f = setTimeout(() => {
          u({
            error: new Error(`Timed out waiting for the OAuth callback on ${c.href}`)
          });
        }, a);
      let h;
      f.unref?.();
      const m = e => !(p.finished || void 0 === e || !t.claims(e.state)) && (u(function (e, t, r) {
          return e.ok ? (r.info({
            kind: "callback-delivered",
            detail: t
          }), {
            result: {
              code: e.code,
              state: e.state,
              query: e.query
            }
          }) : (r.warn({
            kind: "callback-failed",
            detail: e.error
          }), {
            error: new Error(e.error)
          });
        }(e, c.origin, r)), !0),
        g = e => {
          p.finished || void 0 !== h || 0 === e.length || (h = e, m(n.takeParkedCallback(c, e)));
        };
      p.handoff && async function (e, t, r) {
        for (; t.handoff && !t.finished;) {
          if (await wg(e, t), t.finished || (await r())) return;
          await dg(200);
        }
      }(d, p, async () => void 0 !== h && (!!m(n.takeParkedCallback(c, h)) || m(await n.pollForeignClaim(c, h)))), void 0 !== t.state && g(t.state);
      const y = async () => {
          p.finished || (p.finished = !0, clearTimeout(f), await p.release?.());
        },
        _ = l.then(async e => {
          if (await y(), void 0 !== e.error) throw e.error;
          return e.result;
        });
      return _.catch(() => {}), {
        redirectUrl: s,
        delivered: _,
        watchForeignClaim: g,
        cancel: async e => {
          u({
            error: new Error(e ?? "OAuth login cancelled")
          }), void 0 !== e && r.info({
            kind: "callback-aborted",
            detail: e
          }), await y();
        }
      };
    }
    let Sg, kg;
    const Eg = new Set();
    const xg = {
      info: ({
        kind: e,
        detail: t
      }) => p.info(`MCP OAuth loopback ${e}: ${t}`),
      warn: ({
        kind: e,
        detail: t
      }) => p.warn(`MCP OAuth loopback ${e}: ${t}`)
    };
    async function Tg(t) {
      return kg ??= new _g({
        bind: Rg,
        log: xg
      }), async function (e) {
        const t = e.log ?? rg,
          r = e.returnToCursorUrl;
        let n,
          s,
          o = !1;
        try {
          s = await bg({
            claims: e => o && e === n,
            redirectUrl: e.redirectUrl,
            registry: e.registry,
            pages: {
              success: () => Km(r),
              error: () => Wm(r)
            },
            log: t
          });
        } catch (e) {
          return void t.warn({
            kind: "unavailable",
            detail: ng(e)
          });
        }
        let i = !1;
        return s.delivered.then(async r => {
          i = !0;
          try {
            await e.onDelivered(r);
          } catch (e) {
            t.warn({
              kind: "callback-failed",
              detail: ng(e)
            });
          }
          e.onDispose?.();
        }).catch(() => {
          i || (i = !0, e.onDispose?.());
        }), {
          redirectUrl: s.redirectUrl,
          setExpectedState: e => {
            n = e, o = !0, s.watchForeignClaim(e);
          },
          dispose: () => {
            i || (i = !0, s.cancel().finally(() => e.onDispose?.()));
          }
        };
      }({
        ...t,
        redirectUrl: e.tl,
        registry: kg,
        log: xg,
        onDelivered: async ({
          query: e
        }) => {
          await Sg?.(e);
        }
      });
    }
    function Ig(e) {
      switch (e) {
        case 200:
        default:
          return "OK";
        case 400:
          return "Bad Request";
        case 404:
          return "Not Found";
        case 405:
          return "Method Not Allowed";
        case 431:
          return "Request Header Fields Too Large";
        case 500:
          return "Internal Server Error";
        case 503:
          return "Service Unavailable";
      }
    }
    function Pg(e, t, r, n) {
      const s = new TextEncoder().encode(r.body),
        o = new TextEncoder().encode([`HTTP/1.1 ${r.statusCode} ${Ig(r.statusCode)}`, "Content-Type: text/html; charset=utf-8", `Content-Length: ${s.byteLength}`, "Connection: close", "", ""].join("\r\n")),
        i = new Uint8Array(o.byteLength + s.byteLength);
      i.set(o, 0), i.set(s, o.byteLength), n.arm(t, r.onFlushed), e.write(t, i), e.closeConnection(t);
    }
    function Og(e, t) {
      const r = e.indexOf("\r\n\r\n");
      if (r < 0) return;
      const n = e.slice(0, r),
        s = e.slice(r + 4),
        o = Number(n.split(" ")[1]),
        i = /content-length:\s*(\d+)/i.exec(n);
      if (null === i) return t ? {
        status: o,
        body: s
      } : void 0;
      const a = Number(i[1]);
      return s.length < a ? void 0 : {
        status: o,
        body: s.slice(0, a)
      };
    }
    function Cg(e) {
      return Number.isInteger(e) && e >= 200 && e < 300;
    }
    async function Ag(e) {
      const r = t.cursor?.createTcpConnection;
      if ("function" != typeof r) return;
      const n = [`${e.method} ${e.target} HTTP/1.1`, "Host: " + (s = e.host, o = e.port, `${s.includes(":") ? `[${s}]` : s}:${o}`), "Connection: close", "Content-Length: 0", "", ""].join("\r\n");
      var s, o;
      return await new Promise(t => {
        let s,
          o,
          i,
          a = !1,
          c = "";
        const u = e => {
            a || (a = !0, clearTimeout(l), o?.dispose(), i?.dispose(), s?.close(), t(e));
          },
          l = setTimeout(() => u(void 0), 500);
        (async () => {
          try {
            s = await r({
              host: e.host,
              port: e.port
            });
          } catch {
            return void u(void 0);
          }
          a ? s.close() : (o = s.onDidReceiveData(e => {
            c += new TextDecoder().decode(e);
            const t = Og(c, !1);
            void 0 !== t && u(t);
          }), i = s.onDidClose(() => {
            u(Og(c, !0));
          }), s.send(new TextEncoder().encode(n)));
        })();
      });
    }
    const Rg = {
      hosts: e => [e.hostname],
      cancel: async function (e) {
        const t = await Ag({
          ...e,
          method: "POST",
          target: Ym
        });
        return void 0 !== t && Cg(t.status) && t.body === Zm;
      },
      claim: async ({
        host: e,
        port: t,
        state: r
      }) => {
        const n = await Ag({
          host: e,
          port: t,
          method: "GET",
          target: cg(r)
        });
        return void 0 === n ? void 0 : {
          ok: Cg(n.status),
          body: n.body
        };
      },
      bind: async ({
        redirectUrl: e,
        host: r,
        onRequest: n
      }) => {
        if ("function" != typeof t.cursor?.createTcpServer) throw new Error("createTcpServer API missing");
        const s = Number(e.port),
          o = await t.cursor.createTcpServer(r, s);
        if (o.localPort !== s) throw o.close(), Object.assign(new Error(`EADDRINUSE: requested port ${s}, got ${o.localPort}`), {
          code: "EADDRINUSE"
        });
        const i = new Map(),
          a = function () {
            const e = new Map(),
              t = new Set(),
              r = e => {
                setTimeout(e, 0);
              };
            return {
              arm: (n, s) => {
                void 0 !== s && (t.delete(n) ? r(s) : e.set(n, s));
              },
              settle: n => {
                const s = e.get(n);
                void 0 !== s ? (e.delete(n), r(s)) : t.add(n);
              },
              release: () => {
                const n = [...e.values()];
                e.clear(), t.clear();
                for (const e of n) r(e);
              }
            };
          }(),
          c = o.onDidReceiveData(({
            connectionId: t,
            data: r
          }) => {
            const s = i.get(t),
              c = (s?.byteLength ?? 0) + r.byteLength;
            if (c > 16384) return i.delete(t), void Pg(o, t, {
              statusCode: 431,
              body: "Request header too large."
            }, a);
            const u = (s?.text ?? "") + new TextDecoder().decode(r);
            if (i.set(t, {
              text: u,
              byteLength: c
            }), !u.includes("\r\n\r\n")) return;
            i.delete(t);
            const l = (t => {
              const r = t.split(/\r?\n/, 1)[0] ?? "",
                [n, s] = r.split(" ");
              if (n && s) try {
                return tg(n, new URL(s, e.origin));
              } catch {
                return;
              }
            })(u);
            void 0 !== l ? n(l).then(e => {
              Pg(o, t, e, a);
            }) : Pg(o, t, {
              statusCode: 400,
              body: "Bad request."
            }, a);
          }),
          u = o.onDidCloseConnection(({
            connectionId: e
          }) => {
            i.delete(e), a.settle(e);
          }),
          l = async e => {
            c.dispose(), u.dispose(), i.clear(), a.release(), o.close(e);
          };
        return {
          close: () => l(),
          destroy: () => l(0)
        };
      }
    };
    function $g(e) {
      return p.getLogger(e);
    }
    const Ng = async ({
        identifier: t,
        serverInfo: r,
        host: n,
        authEventSink: o,
        canonicalServerUrl: i,
        transportServerUrl: a
      }) => {
        const c = (0, s.qFm)("auth" in r ? r.auth?.CLIENT_ID : void 0),
          u = c ? {
            client_id: c,
            ...("auth" in r && r.auth?.CLIENT_SECRET ? {
              client_secret: r.auth.CLIENT_SECRET
            } : {})
          } : void 0,
          l = await n.checkFeatureGate("proper_well_known_for_mcp_scopes"),
          d = await Fm({
            serverUrl: a,
            authConfig: "auth" in r ? r.auth : void 0,
            useProperWellKnown: l
          }),
          p = {
            config: await n.getDynamicConfigValue("mcp_oauth_loopback_redirect"),
            serverUrl: i,
            restMcpProviderMetadata: await (0, s.Ezk)(i)
          },
          f = ht(p),
          h = function (e) {
            return Eg.delete(e);
          }(t),
          m = f ? t => Tg({
            returnToCursorUrl: `${rm(n.getAppRoot())}://${e.jQ}${e.aG}`,
            onDispose: t
          }) : void 0,
          g = (y = {
            ...p,
            hostedCallbackGate: await n.checkFeatureGate("mcp_oauth_hosted_loopback_callback")
          }).hostedCallbackGate && !ft(y) && ht(y);
        var y;
        const _ = (await Tt()) ? "serverIdentifier" : "canonicalServerUrl",
          v = new qm({
            oauthContext: n.getOAuthContext(),
            appRoot: n.getAppRoot(),
            executeCommand: (e, ...t) => n.executeCommand(e, ...t),
            mcpSharedOAuth: n.mcpSharedOAuth,
            storageScope: _,
            serverUrl: i,
            transportServerUrl: a,
            identifier: t,
            callbackOwner: mm(),
            needsAuthCallback: e => {
              $g(t).info("OAuth provider needs auth callback during connection"), o.emit({
                target: "auth",
                kind: "auth_required",
                authorizationUrl: e.href
              });
            },
            onTokensSaved: () => {
              $g(t).info("OAuth tokens saved"), o.emit({
                target: "auth",
                kind: "tokens_saved"
              });
            },
            staticClientInformation: u,
            scopes: d,
            rawAuthConfig: "auth" in r && r.auth ? r.auth : void 0,
            createRedirectHandle: m,
            armLoopbackOnRedirect: h,
            hostedCallback: g
          });
        return function (e, t) {
          const r = Um.get(e);
          r && r !== t && r.cancelAuthorizationFlow(), Um.set(e, t);
        }(t, v), {
          authProvider: v,
          staticClientInfo: u
        };
      },
      Mg = {
        emit(e, r, n, s) {
          "distribution" === n ? t.cursor.metricsDistribution({
            stat: e,
            value: r,
            tags: [...s]
          }) : t.cursor.metricsIncrement({
            stat: e,
            value: r,
            tags: [...s]
          });
        }
      },
      Jg = {
        addBreadcrumb(e) {
          t.tracing.addBreadcrumb(e);
        },
        captureException(e) {
          t.tracing.captureException(e);
        }
      };
    let jg = !1;
    const Dg = {};
    function Fg(e, t) {
      if (e in Dg) throw new Error(`Action ${e} already registered`);
      Dg[e] = t;
    }
    function qg(e, t, r, n = Math.random) {
      const s = t * 2 ** e,
        o = Math.min(s, r);
      return n() * o;
    }
    var Ug = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      Bg = e => {
        throw TypeError(e);
      },
      zg = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && Bg("Object expected"), r && (n = t[Ug("asyncDispose")]), void 0 === n && (n = t[Ug("dispose")], r && (s = n)), "function" != typeof n && Bg("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      };
    const Lg = t.env.remoteName ?? "local";
    async function Vg(e, t, r, n = []) {
      var o,
        i,
        a,
        c,
        u,
        l,
        d = [];
      try {
        const o = zg(d, Rr((r ?? (0, yr.q6)()).withName(e)));
        o.span.setAttribute("mcp.lease.connection", Lg);
        const i = Date.now();
        try {
          const r = await t(),
            a = Date.now() - i;
          return o.span.setAttribute("mcp.op.duration_ms", String(a)), o.span.setAttribute("mcp.op.outcome", "success"), (0, s.FMv)("mcp.ipc.duration_ms", a, "distribution", [`name:${e}`, "outcome:success", ...n]), (0, s.FMv)("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:success", ...n]), r;
        } catch (t) {
          const r = Date.now() - i;
          throw o.span.setAttribute("mcp.op.duration_ms", String(r)), o.span.setAttribute("mcp.op.outcome", "error"), (0, s.FMv)("mcp.ipc.duration_ms", r, "distribution", [`name:${e}`, "outcome:error", ...n]), (0, s.FMv)("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:error", ...n]), t;
        }
      } catch (e) {
        var p = e,
          f = !0;
      } finally {
        o = d, i = p, a = f, c = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
          return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
        }, u = e => i = a ? new c(e, i, "An error was suppressed during disposal") : (a = !0, e), (l = e => {
          for (; e = o.pop();) try {
            var t = e[1] && e[1].call(e[2]);
            if (e[0]) return Promise.resolve(t).then(l, e => (u(e), l()));
          } catch (e) {
            u(e);
          }
          if (a) throw i;
        })();
      }
    }
    var Kg = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      Wg = e => {
        throw TypeError(e);
      },
      Hg = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && Wg("Object expected"), r && (n = t[Kg("asyncDispose")]), void 0 === n && (n = t[Kg("dispose")], r && (s = n)), "function" != typeof n && Wg("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      };
    const Yg = p.getLogger("canonical-cache");