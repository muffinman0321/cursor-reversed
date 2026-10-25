var Z4e,
  Hb,
  w_,
  S4,
  _ft = g({
    "tunnelService.js"() {
      "use strict";

      p(), GV(), $T(), le(), j(), oe(), ot(), te(), ht(), pft(), P4e(), s2(), zA(), at(), Z4e = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.defaultTunnelHost = t, this.suggestedLocalPort = s, this.privacy = KA.Private, this._socketsDispose = new Map(), this._options = e, this._server = hft.createServer(), this._barrier = new ed(), this._listeningListener = () => this._barrier.open(), this._server.on("listening", this._listeningListener), this._connectionListener = i => this._onConnection(i), this._server.on("connection", this._connectionListener), this._errorListener = () => {}, this._server.on("error", this._errorListener), this.tunnelRemotePort = r, this.tunnelRemoteHost = n;
        }
        async dispose() {
          super.dispose(), this._server.removeListener("listening", this._listeningListener), this._server.removeListener("connection", this._connectionListener), this._server.removeListener("error", this._errorListener), this._server.close(), Array.from(this._socketsDispose.values()).forEach(t => {
            t();
          });
        }
        async waitForReady() {
          const e = this.suggestedLocalPort ?? this.tunnelRemotePort,
            t = Hd(this.defaultTunnelHost) ? "0.0.0.0" : "127.0.0.1";
          let n = await jje(e, 2, 1e3, t),
            r = null;
          return this._server.listen(n, this.defaultTunnelHost), await this._barrier.wait(), r = this._server.address(), r || (n = 0, this._server.listen(n, this.defaultTunnelHost), await this._barrier.wait(), r = this._server.address()), this.tunnelLocalPort = r.port, this.localAddress = `${this.tunnelRemoteHost === "127.0.0.1" ? "127.0.0.1" : "localhost"}:${r.port}`, this;
        }
        async _onConnection(e) {
          e.pause();
          const t = WS(this.tunnelRemoteHost) || Hd(this.tunnelRemoteHost) ? "localhost" : this.tunnelRemoteHost;
          let n;
          try {
            n = await oft(this._options, t, this.tunnelRemotePort);
          } catch {
            e.destroy();
            return;
          }
          const r = n.getSocket(),
            s = n.readEntireBuffer();
          n.dispose(), s.byteLength > 0 && e.write(s.buffer), e.on("end", () => {
            e.localAddress && this._socketsDispose.delete(e.localAddress), r.end();
          }), e.on("close", () => r.end()), e.on("error", () => {
            e.localAddress && this._socketsDispose.delete(e.localAddress), r instanceof Sp ? r.socket.destroy() : r.end();
          }), r instanceof Sp ? this._mirrorNodeSocket(e, r) : this._mirrorGenericSocket(e, r), e.localAddress && this._socketsDispose.set(e.localAddress, () => {
            e.end(), r.end();
          });
        }
        _mirrorGenericSocket(e, t) {
          t.onClose(() => {
            e.destroy();
          }), t.onEnd(() => {
            e.end();
          }), t.onData(n => {
            e.write(n.buffer);
          }), e.on("data", n => {
            t.write(ie.wrap(n));
          }), e.on("error", () => {}), e.on("close", () => {}), e.resume();
        }
        _mirrorNodeSocket(e, t) {
          const n = t.socket;
          n.on("end", () => e.end()), n.on("close", () => e.end()), n.on("error", () => {
            e.destroy();
          }), n.pipe(e), e.pipe(n);
        }
      }, Hb = class extends VS {
        constructor(e, t, n, r, s) {
          super(t, s), this.remoteSocketFactoryService = e, this.signService = n, this.productService = r;
        }
        isPortPrivileged(e) {
          return kHe(e, this.defaultTunnelHost, ds, gft.release());
        }
        retainOrCreateTunnel(e, t, n, r, s, i, a, o) {
          const l = this.getTunnelFromMap(t, n);
          if (l) return ++l.refcount, l.value;
          if (vHe(e)) return this.createWithProvider(e, t, n, s, i, a, o);
          {
            this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel without provider ${t}:${n} on local port ${s}.`);
            const d = {
                commit: this.productService.commit,
                quality: this.productService.quality,
                addressProvider: e,
                remoteSocketFactoryService: this.remoteSocketFactoryService,
                signService: this.signService,
                logService: this.logService,
                ipcLogger: null
              },
              u = fft(d, r, t, n, s);
            return this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created without provider."), this.addTunnelToMap(t, n, u), u;
          }
        }
      }, Hb = W([w(0, Vb), w(1, Z), w(2, Gu), w(3, Qe), w(4, lt)], Hb), w_ = class extends Hb {
        constructor(e, t, n, r, s) {
          super(e, t, n, r, s);
        }
      }, w_ = W([w(0, Vb), w(1, Z), w(2, Gu), w(3, Qe), w(4, lt)], w_), S4 = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.remoteSocketFactoryService = e, this.logService = t, this.productService = n, this.signService = r, this.configurationService = s, this._tunnelServices = new Map();
        }
        async openTunnel(e, t, n, r, s, i, a, o, l) {
          if (this.logService.trace(`ForwardedPorts: (SharedTunnelService) openTunnel request for ${n}:${r} on local port ${i}.`), !this._tunnelServices.has(e)) {
            const d = new w_(this.remoteSocketFactoryService, this.logService, this.signService, this.productService, this.configurationService);
            this._register(d), this._tunnelServices.set(e, d), d.onTunnelClosed(async () => {
              (await d.tunnels).length === 0 && (d.dispose(), this._tunnelServices.delete(e));
            });
          }
          return this._tunnelServices.get(e).openTunnel(t, n, r, s, i, a, o, l);
        }
      }, S4 = W([w(0, Vb), w(1, Z), w(2, Qe), w(3, Gu), w(4, lt)], S4);
    }
  });
import { parse as e5e } from "url";
function vft(e, t) {
  return e.protocol === "http:" ? t.HTTP_PROXY || t.http_proxy || null : e.protocol === "https:" && (t.HTTPS_PROXY || t.https_proxy || t.HTTP_PROXY || t.http_proxy) || null;
}
async function Tft(e, t, n = {}) {
  const r = e5e(e),
    s = n.proxyUrl || vft(r, t);
  if (!s) return null;
  const i = e5e(s);
  if (!/^https?:$/.test(i.protocol || "")) return null;
  const a = {
    host: i.hostname || "",
    port: (i.port ? +i.port : 0) || (i.protocol === "https" ? 443 : 80),
    auth: i.auth,
    rejectUnauthorized: rF(n.strictSSL) ? n.strictSSL : !0
  };
  if (r.protocol === "http:") {
    const {
      default: o
    } = await import("http-proxy-agent");
    return new o.HttpProxyAgent(s, a);
  } else {
    const {
      default: o
    } = await import("https-proxy-agent");
    return new o.HttpsProxyAgent(s, a);
  }
}
var kft = g({
  "proxy.js"() {
    "use strict";

    p(), tt();
  }
});
import * as Sft from "tls";
import { parse as t5e } from "url";
import { createGunzip as yft } from "zlib";
async function wft(e, t, n, r) {
  const s = await import("kerberos"),
    i = s.default || s,
    a = new URL(e),
    o = t || (process.platform === "win32" ? `HTTP/${a.hostname}` : `HTTP@${a.hostname}`);
  return n.debug(`${r} Kerberos authentication lookup`, `proxyURL:${a}`, `spn:${o}`), (await i.initializeClient(o)).step("");
}
async function Eft(e) {
  return (t5e(e.url).protocol === "https:" ? await import("https") : await import("http")).request;
}
async function y4(e, t) {
  return Zn.withAsyncBody(async (n, r) => {
    const s = t5e(e.url),
      i = e.getRawRequest ? e.getRawRequest(e) : await Eft(e),
      a = {
        hostname: s.hostname,
        port: s.port ? parseInt(s.port) : s.protocol === "https:" ? 443 : 80,
        protocol: s.protocol,
        path: s.path,
        method: e.type || "GET",
        headers: e.headers,
        agent: e.agent,
        rejectUnauthorized: rF(e.strictSSL) ? e.strictSSL : !0
      };
    e.user && e.password && (a.auth = e.user + ":" + e.password), e.disableCache && (a.cache = "no-store"), e.isChromiumNetwork && e.followRedirects === 0 && (a.redirect = "error");
    const o = i(a, l => {
      const d = aT(e.followRedirects) ? e.followRedirects : 3;
      if (l.statusCode && l.statusCode >= 300 && l.statusCode < 400 && d > 0 && l.headers.location) l.statusCode === 303 ? y4({
        ...e,
        url: l.headers.location,
        type: "GET",
        followRedirects: d - 1
      }, t).then(n, r) : y4({
        ...e,
        url: l.headers.location,
        followRedirects: d - 1
      }, t).then(n, r);else {
        let u = l;
        if (!e.isChromiumNetwork && l.headers["content-encoding"] === "gzip") {
          const m = yft();
          l.on("error", f => m.destroy(f)), u = l.pipe(m);
        }
        n({
          res: l,
          stream: O3e(u)
        });
      }
    });
    if (o.on("error", r), e.timeout) if (e.isChromiumNetwork) {
      const l = setTimeout(() => {
        o.abort(), r(new Error(`Request timeout after ${e.timeout}ms`));
      }, e.timeout);
      o.on("response", () => clearTimeout(l)), o.on("error", () => clearTimeout(l)), o.on("abort", () => clearTimeout(l));
    } else o.setTimeout(e.timeout);
    e.isChromiumNetwork && o.removeHeader("Content-Length"), e.data && typeof e.data == "string" && o.write(e.data), o.end(), t.onCancellationRequested(() => {
      o.abort(), r(new ct());
    });
  });
}
var qb,
  bft = g({
    "requestService.js"() {
      "use strict";

      p(), le(), at(), Ge(), tt(), ot(), Gr(), Ch(), te(), ks(), kft(), qb = class extends i$ {
        constructor(e, t, n, r) {
          super(r), this.machine = e, this.configurationService = t, this.environmentService = n, this.configure(), this._register(t.onDidChangeConfiguration(s => {
            s.affectsConfiguration("http") && this.configure();
          }));
        }
        configure() {
          this.proxyUrl = this.getConfigValue("http.proxy"), this.strictSSL = !!this.getConfigValue("http.proxyStrictSSL"), this.authorization = this.getConfigValue("http.proxyAuthorization");
        }
        async request(e, t) {
          const {
            proxyUrl: n,
            strictSSL: r
          } = this;
          let s;
          try {
            s = await Rh(this.configurationService, this.logService, this.environmentService.args, process.env);
          } catch (o) {
            this.shellEnvErrorLogged || (this.shellEnvErrorLogged = !0, this.logService.error("resolving shell environment failed", Ie(o)));
          }
          const i = {
              ...process.env,
              ...s
            },
            a = e.agent ? e.agent : await Tft(e.url || "", i, {
              proxyUrl: n,
              strictSSL: r
            });
          return e.agent = a, e.strictSSL = r, this.authorization && (e.headers = {
            ...(e.headers || {}),
            "Proxy-Authorization": this.authorization
          }), this.logAndRequest(e, () => y4(e, t));
        }
        async resolveProxy(e) {}
        async lookupAuthorization(e) {}
        async lookupKerberosAuthorization(e) {
          try {
            const t = this.getConfigValue("http.proxyKerberosServicePrincipal");
            return "Negotiate " + (await wft(e, t, this.logService, "RequestService#lookupKerberosAuthorization"));
          } catch (t) {
            this.logService.debug("RequestService#lookupKerberosAuthorization Kerberos authentication failed", t);
            return;
          }
        }
        loadCertificates() {
          return this.certificatesPromise ??= this.doLoadCertificates(), this.certificatesPromise;
        }
        async doLoadCertificates() {
          const e = await import("@vscode/proxy-agent"),
            t = await e.loadSystemCertificates({
              log: this.logService,
              loadSystemCertificatesFromNode: () => !1
            });
          if (typeof Sft.getCACertificates != "function") return t;
          try {
            const n = await e.loadSystemCertificates({
              log: this.logService,
              loadSystemCertificatesFromNode: () => !0
            });
            return Array.from(new Set([...t, ...n]));
          } catch (n) {
            return this.logService.warn(`RequestService#loadCertificates failed to read Node system certificates: ${Ie(n)}`), t;
          }
        }
        getConfigValue(e) {
          if (this.machine === "remote") return this.configurationService.getValue(e);
          const t = this.configurationService.inspect(e);
          return t.userLocalValue || t.defaultValue;
        }
      }, qb = W([w(1, lt), w(2, Ds), w(3, Z)], qb);
    }
  });
import { net as Rft } from "electron";
function Cft(e) {
  return Rft.request;
}
var Kb,
  Ift = g({
    "requestService.js"() {
      "use strict";

      p(), bft(), ot(), Gr(), te(), Kb = class extends qb {
        constructor(e, t, n) {
          super("local", e, t, n);
        }
        request(e, t) {
          return super.request({
            ...(e || {}),
            getRawRequest: Cft,
            isChromiumNetwork: !0
          }, t);
        }
      }, Kb = W([w(0, lt), w(1, Ds), w(2, Z)], Kb);
    }
  }),
  w4,
  n5e,
  Aft = g({
    "abstractSignService.js"() {
      "use strict";

      p(), w4 = class rFe {
        constructor() {
          this.validators = new Map();
        }
        async createNewMessage(t) {
          try {
            const n = await this.getValidator();
            if (n) {
              const r = String(rFe._nextId++);
              return this.validators.set(r, n), {
                id: r,
                data: n.createNewMessage(t)
              };
            }
          } catch {}
          return {
            id: "",
            data: t
          };
        }
        async validate(t, n) {
          if (!t.id) return !0;
          const r = this.validators.get(t.id);
          if (!r) return !1;
          this.validators.delete(t.id);
          try {
            return r.validate(n) === "ok";
          } catch {
            return !1;
          } finally {
            r.dispose?.();
          }
        }
        async sign(t) {
          try {
            return await this.signValue(t);
          } catch {}
          return t;
        }
      }, w4._nextId = 1, n5e = w4;
    }
  }),
  r5e,
  Mft = g({
    "signService.js"() {
      "use strict";

      p(), Aft(), r5e = class extends n5e {
        getValidator() {
          return this.vsda().then(e => new e.validator());
        }
        signValue(e) {
          return this.vsda().then(t => new t.signer().sign(e));
        }
        async vsda() {
          const e = "vsda",
            {
              default: t
            } = await import(e);
          return t;
        }
      };
    }
  }),
  E_,
  Pft = g({
    "nativePolicyService.js"() {
      "use strict";

      p(), Js(), le(), j(), te(), E_ = class extends XO {
        constructor(e, t) {
          super(), this.logService = e, this.productName = t, this.throttler = new y0(), this.watcher = this._register(new Ot());
        }
        async _updatePolicyDefinitions(e) {
          this.logService.trace(`NativePolicyService#_updatePolicyDefinitions - Found ${Object.keys(e).length} policy definitions`);
          const {
            createWatcher: t
          } = await import("@anysphere/policy-watcher");
          await this.throttler.queue(() => new Promise((n, r) => {
            try {
              this.watcher.value = t(this.productName, e, s => {
                this._onDidPolicyChange(s), n();
              });
            } catch (s) {
              this.logService.error("NativePolicyService#_updatePolicyDefinitions - Error creating watcher:", s), r(s);
            }
          }));
        }
        _onDidPolicyChange(e) {
          this.logService.trace(`NativePolicyService#_onDidPolicyChange - Updated policy values: ${JSON.stringify(e)}`);
          for (const t in e) {
            const n = e[t];
            n === void 0 ? this.policies.delete(t) : this.policies.set(t, n);
          }
          this._onDidChange.fire(Object.keys(e));
        }
      }, E_ = W([w(0, Z)], E_);
    }
  });
function Nft(e, t) {
  const n = [];
  for (const r of new Set(ec.concat(e.keys(), t.keys()))) e.get(r) !== t.get(r) && n.push(r);
  return n;
}
var zb,
  Dft = g({
    "filePolicyService.js"() {
      "use strict";

      p(), le(), re(), oT(), tt(), Wt(), te(), Js(), zb = class extends XO {
        constructor(e, t, n) {
          super(), this.file = e, this.fileService = t, this.logService = n, this.throttledDelayer = this._register(new va(500));
          const r = O.filter(t.onDidFilesChange, s => s.affects(e));
          this._register(t.watch(e)), this._register(r(() => this.throttledDelayer.trigger(() => this.refresh())));
        }
        async _updatePolicyDefinitions() {
          await this.refresh();
        }
        async read() {
          const e = new Map();
          try {
            const t = await this.fileService.readFile(this.file),
              n = JSON.parse(t.value.toString());
            if (!Un(n)) throw new Error("Policy file isn't a JSON object");
            for (const r of Object.keys(n)) this.policyDefinitions[r] && e.set(r, n[r]);
          } catch (t) {
            t.fileOperationResult !== 1 && this.logService.error("[FilePolicyService] Failed to read policies", t);
          }
          return e;
        }
        async refresh() {
          const e = await this.read(),
            t = Nft(this.policies, e);
          this.policies = e, t.length > 0 && this._onDidChange.fire(t);
        }
      }, zb = W([w(1, dn), w(2, Z)], zb);
    }
  }),
  s5e,
  Yb,
  Em,
  i5e,
  Oft = g({
    "skipList.js"() {
      "use strict";

      p(), Yb = class {
        constructor(e, t, n) {
          this.level = e, this.key = t, this.value = n, this.forward = [];
        }
      }, Em = void 0, i5e = class Nm {
        constructor(t, n = 2 ** 16) {
          this.comparator = t, this[s5e] = "SkipList", this._level = 0, this._size = 0, this._maxLevel = Math.max(1, Math.log2(n) | 0), this._header = new Yb(this._maxLevel, Em, Em);
        }
        get size() {
          return this._size;
        }
        clear() {
          this._header = new Yb(this._maxLevel, Em, Em), this._size = 0;
        }
        has(t) {
          return !!Nm._search(this, t, this.comparator);
        }
        get(t) {
          return Nm._search(this, t, this.comparator)?.value;
        }
        set(t, n) {
          return Nm._insert(this, t, n, this.comparator) && (this._size += 1), this;
        }
        delete(t) {
          const n = Nm._delete(this, t, this.comparator);
          return n && (this._size -= 1), n;
        }
        forEach(t, n) {
          let r = this._header.forward[0];
          for (; r;) t.call(n, r.value, r.key, this), r = r.forward[0];
        }
        [(s5e = Symbol.toStringTag, Symbol.iterator)]() {
          return this.entries();
        }
        *entries() {
          let t = this._header.forward[0];
          for (; t;) yield [t.key, t.value], t = t.forward[0];
        }
        *keys() {
          let t = this._header.forward[0];
          for (; t;) yield t.key, t = t.forward[0];
        }
        *values() {
          let t = this._header.forward[0];
          for (; t;) yield t.value, t = t.forward[0];
        }
        toString() {
          let t = "[SkipList]:",
            n = this._header.forward[0];
          for (; n;) t += `node(${n.key}, ${n.value}, lvl:${n.level})`, n = n.forward[0];
          return t;
        }
        static _search(t, n, r) {
          let s = t._header;
          for (let i = t._level - 1; i >= 0; i--) for (; s.forward[i] && r(s.forward[i].key, n) < 0;) s = s.forward[i];
          if (s = s.forward[0], s && r(s.key, n) === 0) return s;
        }
        static _insert(t, n, r, s) {
          const i = [];
          let a = t._header;
          for (let o = t._level - 1; o >= 0; o--) {
            for (; a.forward[o] && s(a.forward[o].key, n) < 0;) a = a.forward[o];
            i[o] = a;
          }
          if (a = a.forward[0], a && s(a.key, n) === 0) return a.value = r, !1;
          {
            const o = Nm._randomLevel(t);
            if (o > t._level) {
              for (let l = t._level; l < o; l++) i[l] = t._header;
              t._level = o;
            }
            a = new Yb(o, n, r);
            for (let l = 0; l < o; l++) a.forward[l] = i[l].forward[l], i[l].forward[l] = a;
            return !0;
          }
        }
        static _randomLevel(t, n = .5) {
          let r = 1;
          for (; Math.random() < n && r < t._maxLevel;) r += 1;
          return r;
        }
        static _delete(t, n, r) {
          const s = [];
          let i = t._header;
          for (let a = t._level - 1; a >= 0; a--) {
            for (; i.forward[a] && r(i.forward[a].key, n) < 0;) i = i.forward[a];
            s[a] = i;
          }
          if (i = i.forward[0], !i || r(i.key, n) !== 0) return !1;
          for (let a = 0; a < t._level && s[a].forward[a] === i; a++) s[a].forward[a] = i.forward[a];
          for (; t._level > 0 && t._header.forward[t._level - 1] === Em;) t._level -= 1;
          return !0;
        }
      };
    }
  }),
  E4,
  b4,
  b_,
  Lft = g({
    "uriIdentityService.js"() {
      "use strict";

      p(), Wi(), pye(), Wt(), Ft(), Oft(), re(), j(), E4 = class z4 {
        constructor(t) {
          this.uri = t, this.time = z4._clock++;
        }
        touch() {
          return this.time = z4._clock++, this;
        }
      }, E4._clock = 0, b4 = E4, b_ = class {
        constructor(e) {
          this._fileService = e, this._dispooables = new Te(), this._limit = 2 ** 16, this._comparisonKeys = new WeakMap();
          const t = new Map(),
            n = r => {
              let s = t.get(r.scheme);
              return s === void 0 && (s = e.hasProvider(r) && !this._fileService.hasCapability(r, 1024), t.set(r.scheme, s)), s;
            };
          this._dispooables.add(O.any(e.onDidChangeFileSystemProviderRegistrations, e.onDidChangeFileSystemProviderCapabilities)(r => {
            t.delete(r.scheme), this._comparisonKeys = new WeakMap();
          })), this.extUri = new fp(n), this._canonicalUris = new i5e((r, s) => {
            if (r === s) return 0;
            const i = this._getComparisonKey(r),
              a = this._getComparisonKey(s);
            return i < a ? -1 : i > a ? 1 : 0;
          }, this._limit);
        }
        _getComparisonKey(e) {
          let t = this._comparisonKeys.get(e);
          return t === void 0 && (t = this.extUri.getComparisonKey(e, !0), this._comparisonKeys.set(e, t)), t;
        }
        dispose() {
          this._dispooables.dispose(), this._canonicalUris.clear();
        }
        asCanonicalUri(e) {
          this._fileService.hasProvider(e) && (e = T0(e));
          const t = this._canonicalUris.get(e);
          return t ? t.touch().uri.with({
            fragment: e.fragment
          }) : (this._canonicalUris.set(e, new b4(e)), this._checkTrim(), e);
        }
        _checkTrim() {
          if (this._canonicalUris.size < this._limit) return;
          const e = [...this._canonicalUris.entries()].sort((n, r) => n[1].time < r[1].time ? 1 : n[1].time > r[1].time ? -1 : 0);
          b4._clock = 0, this._canonicalUris.clear();
          const t = this._limit * .5;
          for (let n = 0; n < t; n++) this._canonicalUris.set(e[n][0], e[n][1].touch());
        }
      }, b_ = W([w(0, dn)], b_), dye($r, b_, 1);
    }
  }),
  a5e,
  Uft = g({
    "logService.js"() {
      "use strict";

      p(), j(), te(), a5e = class extends Y {
        get vscodeService() {
          return this;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        constructor(e, t = []) {
          super(), this.logger = new y8([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(n => this.setLevel(n)));
        }
        get onDidChangeLogLevel() {
          return this.logger.onDidChangeLogLevel;
        }
        setLevel(e) {
          this.logger.setLevel(e);
        }
        getLevel() {
          return this.logger.getLevel();
        }
        trace(e, ...t) {
          this.logger.trace(e, ...t);
        }
        debug(e, ...t) {
          this.logger.debug(e, ...t);
        }
        info(e, ...t) {
          this.logger.info(e, ...t);
        }
        warn(e, ...t) {
          this.logger.warn(e, ...t);
        }
        error(e, ...t) {
          this.logger.error(e, ...t);
        }
        flush() {
          this.logger.flush();
        }
      };
    }
  }),
  o5e,
  xft = g({
    "fileUserDataProvider.js"() {
      "use strict";

      p(), re(), j(), Wt(), _c(), mr(), o5e = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.fileSystemScheme = e, this.fileSystemProvider = t, this.userDataScheme = n, this.userDataProfilesService = r, this.uriIdentityService = s, this.logService = i, this.capabilities = gC(this.fileSystemProvider) ? this.fileSystemProvider.capabilities : this.fileSystemProvider.capabilities & -262145, this.onDidChangeCapabilities = this.fileSystemProvider.onDidChangeCapabilities, this._onDidChangeFile = this._register(new N()), this.onDidChangeFile = this._onDidChangeFile.event, this.watchResources = Sa.forUris(() => !(this.capabilities & 1024)), this.atomicReadWriteResources = new AR(a => this.uriIdentityService.extUri.getComparisonKey(this.toFileSystemResource(a))), this.updateAtomicReadWritesResources(), this._register(r.onDidChangeProfiles(() => this.updateAtomicReadWritesResources())), this._register(this.fileSystemProvider.onDidChangeFile(a => this.handleFileChanges(a)));
        }
        updateAtomicReadWritesResources() {
          this.atomicReadWriteResources.clear();
          for (const e of this.userDataProfilesService.profiles) this.atomicReadWriteResources.add(e.settingsResource), this.atomicReadWriteResources.add(e.keybindingsResource), this.atomicReadWriteResources.add(e.tasksResource), this.atomicReadWriteResources.add(e.extensionsResource);
        }
        open(e, t) {
          return this.fileSystemProvider.open(this.toFileSystemResource(e), t);
        }
        close(e) {
          return this.fileSystemProvider.close(e);
        }
        read(e, t, n, r, s) {
          return this.fileSystemProvider.read(e, t, n, r, s);
        }
        write(e, t, n, r, s) {
          return this.fileSystemProvider.write(e, t, n, r, s);
        }
        watch(e, t) {
          this.watchResources.set(e, e);
          const n = this.fileSystemProvider.watch(this.toFileSystemResource(e), t);
          return ge(() => {
            this.watchResources.delete(e), n.dispose();
          });
        }
        stat(e) {
          return this.fileSystemProvider.stat(this.toFileSystemResource(e));
        }
        mkdir(e) {
          return this.fileSystemProvider.mkdir(this.toFileSystemResource(e));
        }
        rename(e, t, n) {
          return this.fileSystemProvider.rename(this.toFileSystemResource(e), this.toFileSystemResource(t), n);
        }
        readFile(e, t) {
          return this.fileSystemProvider.readFile(this.toFileSystemResource(e), t);
        }
        readFileStream(e, t, n) {
          return this.fileSystemProvider.readFileStream(this.toFileSystemResource(e), t, n);
        }
        readdir(e) {
          return this.fileSystemProvider.readdir(this.toFileSystemResource(e));
        }
        readdirWithMetadata(e) {
          if (gC(this.fileSystemProvider)) return this.fileSystemProvider.readdirWithMetadata(this.toFileSystemResource(e));
          throw new Error("readdirWithMetadata not supported");
        }
        enforceAtomicReadFile(e) {
          return this.atomicReadWriteResources.has(e);
        }
        writeFile(e, t, n) {
          return this.fileSystemProvider.writeFile(this.toFileSystemResource(e), t, n);
        }
        enforceAtomicWriteFile(e) {
          return this.atomicReadWriteResources.has(e) ? {
            postfix: ".vsctmp"
          } : !1;
        }
        delete(e, t) {
          return this.fileSystemProvider.delete(this.toFileSystemResource(e), t);
        }
        copy(e, t, n) {
          if (fC(this.fileSystemProvider)) return this.fileSystemProvider.copy(this.toFileSystemResource(e), this.toFileSystemResource(t), n);
          throw new Error("copy not supported");
        }
        cloneFile(e, t) {
          if (A8(this.fileSystemProvider)) return this.fileSystemProvider.cloneFile(this.toFileSystemResource(e), this.toFileSystemResource(t));
          throw new Error("clone not supported");
        }
        handleFileChanges(e) {
          const t = [];
          for (const n of e) {
            if (n.resource.scheme !== this.fileSystemScheme) continue;
            const r = this.toUserDataResource(n.resource);
            this.watchResources.findSubstr(r) && t.push({
              resource: r,
              type: n.type,
              cId: n.cId
            });
          }
          t.length && (this.logService.debug("User data changed"), this._onDidChangeFile.fire(t));
        }
        toFileSystemResource(e) {
          return e.with({
            scheme: this.fileSystemScheme
          });
        }
        toUserDataResource(e) {
          return e.with({
            scheme: this.userDataScheme
          });
        }
      };
    }
  }),
  c5e,
  Fft = g({
    "logger.js"() {
      "use strict";

      p(), Xo(), F_e(), c5e = class {
        constructor(e) {
          this.baseLogger = e, this.onDidChangeLogLevel = this.baseLogger.onDidChangeLogLevel;
        }
        get isDisposed() {
          return this.baseLogger.isDisposed;
        }
        getLevel() {
          return this.baseLogger.getLevel();
        }
        setLevel(e) {
          this.baseLogger.setLevel(e);
        }
        trace(e, ...t) {
          this.baseLogger.trace(e, ...t);
        }
        debug(e, ...t) {
          this.baseLogger.debug(e, ...t);
        }
        info(e, ...t) {
          this.baseLogger.info(e, ...t);
        }
        warn(e, ...t) {
          this.baseLogger.warn(e, ...t);
        }
        error(e, ...t) {
          if (this.baseLogger.error(e, ...t), !(On().enabled && Math.random() >= On().loggerSampleRate)) {
            if (e instanceof Error) {
              N_e(e);
              return;
            }
            for (const n of t) if (n instanceof Error) {
              N_e(n);
              return;
            }
          }
        }
        flush() {
          this.baseLogger.flush();
        }
        dispose() {
          this.baseLogger.dispose();
        }
      };
    }
  }),
  Wft = {};
import { app as l5e, dialog as d5e } from "electron";
import { unlinkSync as Bft, promises as u5e } from "fs";