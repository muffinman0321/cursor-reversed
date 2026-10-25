function pJ(e) {
    return `connectionToken:${e}`;
  }
  const kJ = 3e4,
    uJ = 864e5,
    gJ = 3e5;
  async function EJ(e, a, n, o, s, t) {
    await e.secrets.store(pJ(a), JSON.stringify({
      connectionToken: n,
      commit: o,
      cursorServerUrl: s,
      cursorServerUrlFetchedAtMs: t
    }));
  }
  async function vJ(e, a) {
    const n = await e.secrets.get(pJ(a));
    if (n) try {
      const e = JSON.parse(n);
      return "string" == typeof e.connectionToken && "string" == typeof e.commit ? {
        connectionToken: e.connectionToken,
        commit: e.commit,
        cursorServerUrl: e.cursorServerUrl,
        cursorServerUrlFetchedAtMs: "number" == typeof e.cursorServerUrlFetchedAtMs ? e.cursorServerUrlFetchedAtMs : void 0
      } : void 0;
    } catch {
      return;
    }
  }
  function NJ(e) {
    if (void 0 === e.cursorServerUrl || "number" != typeof e.cursorServerUrlFetchedAtMs) return !1;
    const a = void 0 !== e.cursorServerUrl.upgradePath ? gJ : uJ;
    return Date.now() - e.cursorServerUrlFetchedAtMs < a;
  }
  const fJ = new Map();
  function yJ(e, a) {
    const n = (fJ.get(e) ?? Promise.resolve()).then(a, a);
    return fJ.set(e, n), n.catch(() => {}).finally(() => {
      fJ.get(e) === n && fJ.delete(e);
    }), n;
  }
  async function SJ(e, a, n) {
    const o = await vJ(e, a);
    if (o && o.commit === n) return o;
    const s = globalThis.crypto.randomUUID();
    return await EJ(e, a, s, n), {
      connectionToken: s,
      commit: n
    };
  }
  function RJ(e, a, n, o, s = !0) {
    return yJ(n, async () => {
      const t = await SJ(e, n, o);
      if (s && NJ(t)) return t.cursorServerUrl;
      const r = performance.now();
      let i = !1;
      const m = await (async () => {
          try {
            const e = await a.getCursorServerUrl({
              bcId: n,
              commit: o,
              connectionToken: t.connectionToken
            }, {
              timeoutMs: kJ
            });
            return i = !0, e;
          } finally {
            try {
              _J.cursor.metricsDistribution({
                stat: "background-composer.getCursorServerUrl",
                value: performance.now() - r,
                tags: {
                  source: "shared_connection_token_provider",
                  success: String(i),
                  useCache: String(s)
                }
              });
            } catch {}
          }
        })(),
        l = {
          host: m.host,
          port: m.port,
          connectionToken: m.connectionToken,
          headers: m.headers.map(e => ({
            key: e.key,
            value: e.value
          })),
          ...(void 0 !== m.upgradePath && "" !== m.upgradePath ? {
            upgradePath: m.upgradePath
          } : {})
        },
        d = Date.now();
      return await async function (e, a, n, o) {
        const s = await vJ(e, a);
        s && (await EJ(e, a, s.connectionToken, s.commit, n, o));
      }(e, n, l, d), l;
    });
  }
  function IJ(e) {
    const a = _J.window.createOutputChannel("Cursor Resolver Helper");
    e.subscriptions.push(a);
    const n = "undefined" != typeof process && !!process.versions?.node;
    a.appendLine(`[cursor-resolver-helper] Running in ${n ? "Node.js" : "web-worker"} extension host`);
    const o = u(TJ, _J.cursor.connectTransport),
      s = {
        getOrCreateConnectionToken: (a, n) => function (e, a, n) {
          return yJ(a, () => SJ(e, a, n));
        }(e, a, n),
        getOrCreateCursorServerUrl: (a, n, s) => RJ(e, o, a, n, s),
        peekCursorServerUrl: (a, n) => async function (e, a, n) {
          const o = await vJ(e, a);
          return o?.commit === n && NJ(o) ? o.cursorServerUrl : void 0;
        }(e, a, n)
      };
    e.subscriptions.push(_J.cursor.registerConnectionTokenProvider(s)), a.appendLine("[cursor-resolver-helper] Registered connection token provider");
  }
  function OJ() {}
  const AJ = exports;
  for (var CJ in o) AJ[CJ] = o[CJ];
  o.__esModule && Object.defineProperty(AJ, "__esModule", {
    value: !0
  });