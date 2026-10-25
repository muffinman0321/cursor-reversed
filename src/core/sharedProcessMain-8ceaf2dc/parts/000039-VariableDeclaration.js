var Cx = class {
    async readImage(e, t) {
      if (!t.isCancellationRequested) try {
        const i = await fetch(e.toString(!0), {
            headers: {
              Accept: "image/*",
              "User-Agent": "Mozilla/5.0"
            }
          }),
          r = i.headers.get("content-type");
        return !i.ok || !r?.startsWith("image/") || !/(webp|jpg|jpeg|gif|png|bmp)$/i.test(r) ? void 0 : F.wrap(await i.bytes());
      } catch (i) {
        console.log(i);
        return;
      }
    }
  },
  Lx = class extends $ {
    constructor(e) {
      super(), this.configuration = e, this.server = this._register(new Zw(this)), this.lifecycleService = void 0, this.onDidWindowConnectRaw = this._register(new D()), this.registerListeners();
    }
    registerListeners() {
      let e = !1;
      const t = () => {
        if (!e) {
          e = !0;
          try {
            process.crashReporter && typeof process.crashReporter.addExtraParameter == "function" && process.crashReporter.addExtraParameter("exiting", "true");
          } catch {}
          this.lifecycleService?.fireOnWillShutdown(), this.dispose();
        }
      };
      process.once("exit", t), e2(process.parentPort, eh.exit, t);
    }
    async init() {
      const e = await this.initServices();
      e.invokeFunction(t => {
        const i = t.get(se),
          r = t.get(Pm);
        i.trace("sharedProcess configuration", JSON.stringify(this.configuration)), this.initChannels(t), this.registerErrorHandler(i), this._register(WI("shared", r));
      }), this._register(Ja(e.createInstance(Vc, this.configuration.codeCachePath), e.createInstance(Bc), e.createInstance(Qc), e.createInstance(Xc), e.createInstance(jc), e.createInstance(Gu), e.createInstance(Bu), e.createInstance(Xh)));
    }
    async initServices() {
      const e = new V1(),
        t = {
          _serviceBrand: void 0,
          ...Ai
        };
      e.set(be, t);
      const i = new Yf(Pe => Pe === "main"),
        r = new xS(this.server, i);
      e.set(Eo, r);
      const s = this.configuration.policiesData ? new C9(this.configuration.policiesData, r.getChannel("policy")) : new Sg();
      e.set(wg, s);
      const n = new i7(this.configuration.args, t);
      e.set(vt, n);
      const o = new lb(void 0, this.configuration.logLevel, n.logsHome, this.configuration.loggers.map(Pe => ({
        ...Pe,
        resource: P.revive(Pe.resource)
      })), r.getChannel("logger"));
      e.set(mo, o);
      const a = {
          id: "shared",
          name: y(177, null)
        },
        c = o.createLogger("sharedprocess", {
          name: y(178, null),
          group: a
        }),
        l = this._register(new ex(c)),
        h = this._register(new B2(l.getLevel())),
        d = this._register(new vm(l, [h]));
      e.set(se, d), this.lifecycleService = this._register(new qu(d)), e.set(_m, this.lifecycleService);
      const f = this._register(new pn(d));
      e.set(ze, f);
      const p = this._register(new tb(d));
      f.registerProvider(ne.file, p);
      const m = new ua(f);
      e.set(Tt, m);
      const v = this._register(new L9(this.configuration.profiles.all, P.revive(this.configuration.profiles.home).with({
        scheme: n.userRoamingDataHome.scheme
      }), r.getChannel("userDataProfiles")));
      e.set(Bt, v);
      const w = this._register(new b9(ne.file, this._register(new x9(r.getChannel(I9), {
        pathCaseSensitive: Ze
      })), ne.vscodeUserData, v, m, d));
      f.registerProvider(ne.vscodeUserData, w);
      const S = this._register(new fE(v.defaultProfile.settingsResource, f, s, d));
      e.set(ut, S);
      const x = new B9(void 0, {
        defaultProfile: v.defaultProfile,
        currentProfile: v.defaultProfile
      }, r, n);
      e.set(di, x), this._register(pe(() => x.flush())), await Promise.all([S.initialize(), x.initialize()]);
      const k = this._register(o.createLogger("network-shared", {
          name: y(179, null),
          group: a
        })),
        W = new Kh(S, n, this._register(new vm(k)));
      e.set(Br, W), e.set(Qp, new Ie(ml, void 0, !1)), e.set(um, new Ie(D9, void 0, !1));
      const R = new Xu(-1, r);
      e.set(Jc, R), e.set(Dg, new Ie(Tl, void 0, !0));
      const O = this._register(new yb(R)),
        U = new Yf(Pe => O.getActiveClientId().then(ae => Pe === ae));
      e.set(A1, new V9(this.server.getChannel("extensionRecommendationNotification", U)));
      let X;
      const L = [],
        ee = VE(t, S);
      if (Fg(t, n)) {
        const Pe = new na("", !1, o, n, t);
        L.push(Pe), X = new is({
          appenders: L,
          commonProperties: CE(h_(), u_(), process.arch, t.commit, t.version, this.configuration.machineId, this.configuration.macMachineId, this.configuration.sqmId, this.configuration.devDeviceId, ee),
          sendErrorTelemetry: !0,
          piiPaths: BE(n)
        }, S, t);
      } else {
        X = FE;
        const Pe = UE;
        L.push(Pe);
      }
      this.server.registerChannel("telemetryAppender", new hb(L)), e.set(Vt, X);
      const xe = new yu(S, X, o, n, t);
      e.set(Rg, xe), e.set(Xi, new Ie(ju, void 0, !0)), e.set(ia, new Ie(Vu, void 0, !0)), e.set(o1, new Ie(cn, void 0, !0)), e.set(hr, new Ie(Yh, void 0, !0)), e.set(au, new Ie(lu, void 0, !0)), e.set(rn, new Qh(this.server, t)), e.set(qi, new Ie(ql, void 0, !0)), e.set(Ep, new Ie(Qu, void 0, !1)), e.set(zc, new Ie(vu, void 0, !1)), e.set(Eg, new Ie(kl, void 0, !1)), e.set(Sp, new Ie(Ol, void 0, !1)), e.set(q1, new Ie(Ot)), e.set(mb, new Ie(Su, void 0, !0)), e.set(oa, new Ie(Eb, void 0, !1));
      const H = new Fb();
      return e.set(ca, H), H.register(0, H9), e.set(z1, new Ie(Uu)), e.set(om, new Ie(_n)), e.set(dm, new Ie(Ku)), e.set(wv, new Ie(Cx)), e.set(Pm, Dt.toService(r.getChannel("tracing"))), new nb(e);
    }
    initChannels(e) {
      const t = new r6(e.get(Bs), () => null);
      this.server.registerChannel("extensions", t);
      const i = Dt.fromService(e.get(zc), this._store);
      this.server.registerChannel("languagePacks", i);
      const r = Dt.fromService(e.get(Eg), this._store);
      this.server.registerChannel("diagnostics", r);
      const s = new s6(e.get(Ep));
      this.server.registerChannel("extensionTipsService", s);
      const n = Dt.fromService(e.get(Qp), this._store);
      this.server.registerChannel("checksum", n);
      const o = Dt.fromService(e.get(um), this._store);
      this.server.registerChannel("v8InspectProfiling", o);
      const a = Dt.fromService(e.get(Rg), this._store);
      this.server.registerChannel("customEndpointTelemetry", a);
      const c = Dt.fromService(e.get(om), this._store);
      this.server.registerChannel(v9, c);
      const l = Dt.fromService(e.get(dm), this._store);
      this.server.registerChannel("remoteTunnel", l);
      const h = Dt.fromService(e.get(wv), this._store);
      this.server.registerChannel("sharedWebContentExtractor", h), A4(e, this.server);
    }
    registerErrorHandler(e) {
      process.on("uncaughtException", t => $e(t)), process.on("unhandledRejection", t => $e(t)), g_(t => {
        const i = _i(t, !0);
        i && e.error(`[uncaught exception in sharedProcess]: ${i}`);
      });
    }
    handledClientConnection(e) {
      if (e.data !== r7.response) return !1;
      const t = e.ports.at(0);
      return t ? (this.onDidWindowConnectRaw.fire(t), !0) : !1;
    }
  };
async function Sv(e) {
  try {
    const t = new Lx(e);
    process.parentPort.postMessage(eh.ipcReady), await t.init(), process.parentPort.postMessage(eh.initDone);
  } catch (t) {
    process.parentPort.postMessage({
      error: t.toString()
    });
  }
}
var Ox = setTimeout(() => {
  process.parentPort.postMessage({
    warning: "[SharedProcess] did not receive configuration within 30s..."
  });
}, 3e4);
process.parentPort.once("message", e => {
  clearTimeout(Ox), Sv(e.data);
});
export { Sv as main };