var Fv,
  kG,
  Tls,
  vze,
  gEt,
  Els,
  LO,
  u1f,
  _ze,
  OO,
  d1f,
  eKt,
  zul,
  h1f,
  p1f,
  s_ = L({
    "cursorCredsService.js"() {
      "use strict";

      E(), Un(), kt(), Oa(), ss(), Dxn(), Ja(), qt(), fL(), Ve(), Gu(), Vi(), A_(), Gs(), ao(), Cls(), Fv = gl("cursorCredsService"), kG = "https://staging.cursor.sh", Tls = "https://repo42.cursor.sh", vze = "https://dev-staging.cursor.sh", gEt = "OzaBXLClY5CAGxNzUhQ2vlknpi07tGuE", Els = "dev.authentication.cursor.sh", LO = "https://localhost:", u1f = 8e3, _ze = "http://localhost:4000", OO = {
        PROD: "Prod",
        STAGING: "Staging",
        DEV_STAGING: "DevStaging(w/local-website)",
        STAGING_LOCAL_WEBSITE: "Staging(w/local-website)",
        LOCAL_EXCEPT_CPP_AND_EMBEDDINGS: "DefaultLocal(no cpp/embeddings)",
        STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS: "StagingLocal(cpp/embeddings on Staging)",
        LOCAL_EXCEPT_CPP: "Local(except cpp)",
        FULL_LOCAL: "FullLocal",
        LOCAL_EXCEPT_EMBEDDINGS: "Local(except embeddings)"
      }, d1f = new Set([OO.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS, OO.LOCAL_EXCEPT_CPP, OO.FULL_LOCAL, OO.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS, OO.LOCAL_EXCEPT_EMBEDDINGS]), eKt = class extends at {
        constructor(t, e, n, i) {
          super(), this.reactiveStorageService = t, this.statusbarService = e, this.environmentService = n, this.contextKeyService = i, this._onDidRequestRelogin = this._register(new Ze()), this.onDidRequestRelogin = this._onDidRequestRelogin.event, this.prodGeoCppUrl = ars, this.namingMap = {
            [OO.PROD]: () => this.switchToProdServer(),
            [OO.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS]: () => this.switchToLocalExceptCppAndEmbeddingsServer(),
            [OO.LOCAL_EXCEPT_CPP]: () => this.switchToLocalExceptCppServer(),
            [OO.FULL_LOCAL]: () => this.switchToFullLocalServer(),
            [OO.STAGING]: () => this.switchToStagingServer(),
            [OO.DEV_STAGING]: () => this.switchToDevStagingServer(),
            [OO.STAGING_LOCAL_WEBSITE]: () => this.switchToStagingServerLocalWebsite(),
            [OO.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS]: () => this.switchToLocalExceptCppAndEmbeddingsServerStagingProd(),
            [OO.LOCAL_EXCEPT_EMBEDDINGS]: () => this.switchToLocalExceptEmbeddingsServer()
          }, this.testBackendUrlOverride = this.environmentService.testBackendUrl, this.switchToProdServer();
          const r = wls.bindTo(this.contextKeyService);
          this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.backendUrl],
            onChange: () => {
              r.set(qul(this.getBackendUrl()));
            },
            runNowToo: !0
          })), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        isDevUserOrDevBuild() {
          const t = this.contextKeyService.getContextKeyValue(Sm.key) ?? !1;
          return !this.environmentService.isBuilt || this.environmentService.isExtensionDevelopment || t;
        }
        getEffectiveCredentials() {
          const t = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds,
            e = t.localLoopInferenceUrl && t.credentialsDisplayName !== OO.PROD ? {
              ...t,
              localLoopInferenceUrl: ""
            } : t,
            n = this.testBackendUrlOverride;
          if (!n) return e;
          const i = this.getAgentBackendUrls(n);
          return {
            ...e,
            backendUrl: n,
            repoBackendUrl: n,
            telemBackendUrl: n,
            geoCppBackendUrl: n,
            cppConfigBackendUrl: n,
            cmdkBackendUrl: n,
            originBackendUrl: n,
            bcProxyUrl: n,
            agentBackendUrlNonPrivacy: i,
            localLoopInferenceUrl: ""
          };
        }
        switchToExistingServer() {
          this.testBackendUrlOverride;
        }
        updateServerStatusBarOnlyRunsOnLocal() {
          if (!this.isDevUserOrDevBuild()) return;
          let t = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.credentialsDisplayName;
          if (!t) return;
          t = t.replace("(", " (").replace("  (", " (");
          const e = {
            text: `Server: ${t}`,
            tooltip: "Click to switch backend server",
            command: "cursor.selectBackend",
            color: "statusBarItemProminentForeground",
            name: "currentServer",
            ariaLabel: `Current Server: ${t}`
          };
          let n = this.serverStatusBarEntry ?? eKt.globalServerStatusBarEntry;
          n ? (n.update(e), this.serverStatusBarEntry = n, eKt.globalServerStatusBarEntry = n) : (n = this.statusbarService.addEntry(e, "status.currentServer", 1, 200), this.serverStatusBarEntry = n, eKt.globalServerStatusBarEntry = n);
        }
        getAuth0ClientId() {
          return this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.authClientId;
        }
        reloginIfNeeded(t) {
          const e = this.getAuth0ClientId();
          t !== e && this._onDidRequestRelogin.fire();
        }
        localBackendPort() {
          return u1f;
        }
        getBcProxyDevUrl() {
          const t = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
          return this.getBackendUrl().includes("localhost") || t === "dev" || t === "fullLocal" ? LO + this.localBackendPort() : Kzt;
        }
        switchToProdServer() {
          const t = this.getAuth0ClientId(),
            e = this.getAgentBackendUrls(Kzt);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: dEi,
            backendUrl: Kzt,
            authClientId: urs,
            authDomain: drs,
            repoBackendUrl: Snl,
            telemBackendUrl: Yzt,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: hEi,
            cmdkBackendUrl: ynl,
            originBackendUrl: knl,
            bcProxyUrl: Kzt,
            agentBackendUrlNonPrivacy: e,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.PROD
          }), this.reloginIfNeeded(t), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppServer() {
          const t = this.localBackendPort(),
            e = LO + t,
            n = this.getAgentBackendUrls(e);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: e,
            authClientId: gEt,
            authDomain: LO + t,
            repoBackendUrl: LO + t,
            telemBackendUrl: Yzt,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: hEi,
            cmdkBackendUrl: LO + t,
            originBackendUrl: LO + t,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.LOCAL_EXCEPT_CPP
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToFullLocalServer() {
          const t = this.localBackendPort(),
            e = LO + t,
            n = this.getAgentBackendUrls(e);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: e,
            authClientId: gEt,
            authDomain: LO + t,
            repoBackendUrl: LO + t,
            telemBackendUrl: LO + t,
            geoCppBackendUrl: LO + t,
            cppConfigBackendUrl: LO + t,
            cmdkBackendUrl: LO + t,
            originBackendUrl: LO + t,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.FULL_LOCAL
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppAndEmbeddingsServerStagingProd() {
          const t = this.localBackendPort(),
            e = LO + t,
            n = this.getAgentBackendUrls(e);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: e,
            authClientId: gEt,
            authDomain: LO + t,
            repoBackendUrl: Tls,
            telemBackendUrl: kG,
            geoCppBackendUrl: kG,
            cppConfigBackendUrl: kG,
            cmdkBackendUrl: LO + t,
            originBackendUrl: LO + t,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppAndEmbeddingsServer() {
          const t = this.localBackendPort(),
            e = LO + t,
            n = this.getAgentBackendUrls(e);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: e,
            authClientId: gEt,
            authDomain: LO + t,
            repoBackendUrl: Tls,
            telemBackendUrl: Yzt,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: hEi,
            cmdkBackendUrl: LO + t,
            originBackendUrl: LO + t,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToStagingServer() {
          const t = this.getAgentBackendUrls(kG);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: dEi,
            backendUrl: kG,
            authClientId: urs,
            authDomain: drs,
            repoBackendUrl: kG,
            telemBackendUrl: kG,
            geoCppBackendUrl: kG,
            cppConfigBackendUrl: kG,
            cmdkBackendUrl: kG,
            originBackendUrl: lrs,
            bcProxyUrl: kG,
            agentBackendUrlNonPrivacy: t,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.STAGING
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToDevStagingServer() {
          const t = this.getAgentBackendUrls(vze);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: vze,
            authClientId: gEt,
            authDomain: Els,
            repoBackendUrl: vze,
            telemBackendUrl: vze,
            geoCppBackendUrl: vze,
            cppConfigBackendUrl: vze,
            cmdkBackendUrl: vze,
            originBackendUrl: lrs,
            bcProxyUrl: vze,
            agentBackendUrlNonPrivacy: t,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.DEV_STAGING
          });
        }
        switchToStagingServerLocalWebsite() {
          const t = this.getAgentBackendUrls(kG);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: kG,
            authClientId: gEt,
            authDomain: Els,
            repoBackendUrl: kG,
            telemBackendUrl: kG,
            geoCppBackendUrl: kG,
            cppConfigBackendUrl: kG,
            cmdkBackendUrl: kG,
            originBackendUrl: lrs,
            bcProxyUrl: kG,
            agentBackendUrlNonPrivacy: t,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.STAGING_LOCAL_WEBSITE
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptEmbeddingsServer() {
          const t = this.localBackendPort(),
            e = LO + t,
            n = this.getAgentBackendUrls(e);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: _ze,
            backendUrl: e,
            authClientId: gEt,
            authDomain: Els,
            repoBackendUrl: Tls,
            telemBackendUrl: Yzt,
            geoCppBackendUrl: LO + t,
            cppConfigBackendUrl: LO + t,
            cmdkBackendUrl: LO + t,
            originBackendUrl: LO + t,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: OO.LOCAL_EXCEPT_EMBEDDINGS
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        getCredentials() {
          return this.getEffectiveCredentials();
        }
        getLoginUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/loginDeepControl`;
        }
        getLogoutUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/api/auth/logout`;
        }
        getPricingUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/pricing`;
        }
        getSettingsUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/dashboard`;
        }
        getBackgroundAgentSettingsUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/dashboard?tab=cloud-agents`;
        }
        getIntegrationsUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/dashboard?tab=integrations`;
        }
        getMcpDashboardUrl() {
          return `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/dashboard/plugins`;
        }
        getConnectGithubUrl({
          authId: t,
          githubRepo: e,
          gheApplication: n,
          useBackgroundComposerEnv: i
        }) {
          let r = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl;
          if (i === !0) {
            const o = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
            this.getBackendUrl().includes("localhost") || o === "dev" || o === "fullLocal" ? r = _ze : r = dEi;
          }
          const s = n ? `&ghe_app=${encodeURIComponent(n)}` : "";
          return `${r}/api/auth/connect-github?auth_id=${encodeURIComponent(t)}&github_repo=${encodeURIComponent(e ?? "")}${s}&source=BACKGROUND_AGENT`;
        }
        getPollingEndpoint() {
          return `${this.getBackendUrl()}/auth/poll`;
        }
        getWebsiteUrl() {
          return this.getCredentials().websiteUrl;
        }
        getBackendUrl() {
          return this.getCredentials().backendUrl;
        }
        getRepoBackendUrl() {
          return this.getCredentials().repoBackendUrl;
        }
        getOriginBackendUrl() {
          return this.getCredentials().originBackendUrl;
        }
        getTelemBackendUrl() {
          return this.getCredentials().telemBackendUrl;
        }
        getGeoCppBackendUrl() {
          return this.getCredentials().geoCppBackendUrl;
        }
        getCppConfigBackendUrl() {
          return this.getCredentials().cppConfigBackendUrl;
        }
        upgradeToPlanOrGetUrl(t, e, n) {
          let i = `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/api/auth/checkoutDeepControl?tier=${t}`;
          return e === !0 ? i += "&allowTrial=true" : e === !1 && (i += "&allowTrial=false"), n === !0 && (i += "&allowAutomaticPayment=true"), i;
        }
        setGeoCppBackendUrl(t) {
          (t === "" || !t.includes("cursor.sh")) && (t = ars), this.prodGeoCppUrl = t, this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", e => e.credentialsDisplayName !== OO.LOCAL_EXCEPT_EMBEDDINGS && e.credentialsDisplayName !== OO.FULL_LOCAL ? {
            ...e,
            geoCppBackendUrl: t
          } : e);
        }
        getAgentBackendUrls(t) {
          return t.includes("localhost") || t.includes("lclhst.build") ? {
            default: t
          } : t.includes(kG) || t.includes(vze) ? {
            default: t
          } : {
            default: pEi
          };
        }
      }, eKt = Ae([F(0, ia), F(1, zD), F(2, cs), F(3, Dr)], eKt), Cn(Fv, eKt, 1, 1), zul = (t => (t.Prod = "prod", t.Staging = "staging", t.DevStaging = "devStagingEverything", t.StagingLocalWebsite = "stagingLocalWebsite", t.LocalExceptCppAndEmbeddings = "local", t.LocalExceptCppAndEmbeddingsStaging = "localStaging", t.LocalExceptCPP = "fullLocal", t.LocalExceptEmbeddings = "localExceptEmbeddings", t.FullLocal = "fullLocalincludingcpp", t))(zul || {}), h1f = {
        prod: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit1,
        staging: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit2,
        stagingLocalWebsite: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit3,
        local: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit4,
        fullLocal: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit5,
        fullLocalincludingcpp: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit6,
        localExceptEmbeddings: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit7,
        devStagingEverything: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit8,
        localStaging: dt.WinCtrl | dt.Shift | dt.Alt | Xe.Digit9
      }, Qqk().map(Ht), p1f = class extends ln {
        constructor() {
          super({
            id: "cursor.selectBackend",
            title: {
              value: "Select Backend Server",
              original: "Select Backend Server"
            },
            f1: !0,
            precondition: ft.or(ch, Sm)
          });
        }
        async run(t) {
          const e = t.get(cs),
            n = t.get(Dr),
            i = t.get($r),
            r = n.getContextKeyValue(Sm.key) ?? !1;
          if (e.isBuilt && !e.isExtensionDevelopment && !r) {
            i.warn("Backend switching is not available in production builds.");
            return;
          }
          const s = t.get(Pl),
            o = t.get(Fv),
            a = o.getCredentials().credentialsDisplayName,
            l = Object.entries(o.namingMap).filter(([, h]) => typeof h == "function").map(([h]) => ({
              label: h,
              description: h === a ? "Current" : void 0
            })),
            c = await s.pick(l, {
              placeHolder: "Select backend server to use",
              matchOnDescription: !0
            });
          if (!c) return;
          const u = c.label,
            d = o.namingMap[u];
          if (typeof d == "function") {
            const h = o.getAuth0ClientId();
            d(), o.reloginIfNeeded(h);
          }
        }
      }, Ht(p1f);
    }
  });
function Zqk(t) {
  return t !== void 0 && t.startsWith(Vul) && Et1(t.slice(Vul.length));
}
function m1f(t) {
  if (!(t?.type !== qr.HUMAN || t.isSimulatedMsg !== !0 || t.simulatedMsgReason !== Ou.INTERACTION_RESPONSE)) return At1(t.text) ? "connected" : "declined";
}
function Jqk(t, e) {
  return new Promise(n => {
    const i = () => {
        r.dispose(), n();
      },
      r = $l(() => {
        r.dispose(), e.removeEventListener("abort", i), n();
      }, t);
    e.addEventListener("abort", i, {
      once: !0
    });
  });
}
async function ezk(t) {
  const e = Date.now(),
    n = e + (t.timeoutMs ?? _1f);
  for (; !t.abortSignal.aborted;) {
    const i = await t.hasAccess();
    if (t.abortSignal.aborted) break;
    if (i) return "granted";
    const r = Date.now();
    if (r >= n) return "timeout";
    const s = r - e < v1f ? f1f : g1f;
    await Jqk(Math.min(s, n - r), t.abortSignal);
  }
  return "aborted";
}
var Vul,
  f1f,
  g1f,
  v1f,
  _1f,
  Ils,
  xls = L({
    "cloudConnectScmInteraction.js"() {
      "use strict";

      E(), _a(), Su(), ju(), Xn(), Vul = "Skipped: ", f1f = 2500, g1f = 1e4, v1f = 12e4, _1f = 6e5, Ils = "cursor.cloudConnectScm.startGithubConnect";
    }
  });
function b1f(t) {
  return Array.isArray(t) ? t : [t];
}
var Als,
  Kul,
  Rls,
  y1f,
  S1f,
  k1f,
  w1f,
  C1f,
  T1f,
  Pls,
  Yul,
  Xul,
  Qul,
  E1f,
  I1f,
  Zul,
  x1f,
  A1f,
  R1f,
  Jul,
  P1f,
  Mls,
  M1f,
  D1f,
  N1f,
  L1f,
  O1f,
  bze,
  edl,
  F1f,
  Ixi,
  B1f,
  yze,
  U1f = L({
    "ignore.js"() {
      "use strict";

      if (E(), hu(), Ri(), Als = "", Kul = " ", Rls = "\\", y1f = /^\s+$/, S1f = /(?:[^\\]|^)\\$/, k1f = /^\\!/, w1f = /^\\#/, C1f = /\r?\n/g, T1f = /^\.*\/|^\.+$/, Pls = "/", Yul = 5e4, Xul = "node-ignore", typeof Symbol < "u" && (Xul = Symbol.for("node-ignore")), Qul = Xul, E1f = (t, e, n) => Object.defineProperty(t, e, {
        value: n
      }), I1f = /([0-z])-([0-z])/g, Zul = () => !1, x1f = t => t.replace(I1f, (e, n, i) => n.charCodeAt(0) <= i.charCodeAt(0) ? e : Als), A1f = t => {
        const {
          length: e
        } = t;
        return t.slice(0, e - e % 2);
      }, R1f = [[/^\uFEFF/, () => Als], [/\\?\s+$/, t => t.indexOf("\\") === 0 ? Kul : Als], [/\\\s/g, () => Kul], [/[\\$.|*+(){^]/g, t => `\\${t}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
        return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
      }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (t, e, n) => e + 6 < n.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (t, e, n) => {
        const i = n.replace(/\\\*/g, "[^\\/]*");
        return e + i;
      }], [/\\\\\\(?=[$.|*+(){^])/g, () => Rls], [/\\\\/g, () => Rls], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (t, e, n, i, r) => e === Rls ? `\\[${n}${A1f(i)}${r}` : r === "]" && i.length % 2 === 0 ? `[${x1f(n)}${i}]` : "[]"], [/(?:[^*])$/, t => /\/$/.test(t) ? `${t}$` : `${t}(?=$|\\/$)`], [/(\^|\\\/)?\\\*$/, (t, e) => `${e ? `${e}[^/]+` : "[^/]*"}(?=$|\\/$)`]], Jul = Object.create(null), P1f = (t, e) => {
        let n = Jul[t];
        return n || (n = R1f.reduce((i, r) => i.replace(r[0], r[1].bind(t)), t), Jul[t] = n), e ? new RegExp(n, "i") : new RegExp(n);
      }, Mls = t => typeof t == "string", M1f = t => t && Mls(t) && !y1f.test(t) && !S1f.test(t) && t.indexOf("#") !== 0, D1f = t => t.split(C1f), N1f = class {
        constructor(t, e, n, i) {
          this.origin = t, this.pattern = e, this.negative = n, this.regex = i;
        }
      }, L1f = (t, e) => {
        const n = t;
        let i = !1;
        t.indexOf("!") === 0 && (i = !0, t = t.substr(1)), t = t.replace(k1f, "!").replace(w1f, "#");
        const r = P1f(t, e);
        return new N1f(n, t, i, r);
      }, O1f = (t, e) => {
        throw new e(t);
      }, bze = (t, e, n) => Mls(t) ? t ? bze.isNotRelative(t) ? n(`path should be a \`path.relative()\`d string, but got "${e}"`, RangeError) : !0 : n("path must not be empty", TypeError) : n(`path must be a string, but got \`${e}\``, TypeError), edl = t => T1f.test(t), bze.isNotRelative = edl, bze.convert = t => t, F1f = class {
        constructor({
          ignorecase: t = !0,
          ignoreCase: e = t,
          allowRelativePaths: n = !1
        } = {}) {
          E1f(this, Qul, !0), this._rules = [], this._ignoreCase = e, this._allowRelativePaths = n, this._initCache();
        }
        _initCache() {
          this._ignoreCache = new Mv(Yul), this._testCache = new Mv(Yul);
        }
        _addPattern(t) {
          if (t && t[Qul]) {
            this._rules = this._rules.concat(t._rules), this._added = !0;
            return;
          }
          if (M1f(t)) {
            const e = L1f(t, this._ignoreCase);
            this._added = !0, this._rules.push(e);
          }
        }
        add(t) {
          return this._added = !1, b1f(Mls(t) ? D1f(t) : t).forEach(this._addPattern, this), this._added && this._initCache(), this;
        }
        addPattern(t) {
          return this.add(t);
        }
        _testOne(t, e) {
          let n = !1,
            i = !1;
          return this._rules.forEach(r => {
            const {
              negative: s
            } = r;
            if (i === s && n !== i || s && !n && !i && !e) return;
            r.regex.test(t) && (n = !s, i = s);
          }), {
            ignored: n,
            unignored: i
          };
        }
        _test(t, e, n, i) {
          const r = t && bze.convert(t);
          return bze(r, t, this._allowRelativePaths ? Zul : O1f), this._t(r, e, n, i);
        }
        _t(t, e, n, i) {
          const r = e.get(t);
          if (r !== void 0) return r;
          if (i || (i = t.split(Pls)), i.pop(), !i.length) {
            const o = this._testOne(t, n);
            return e.set(t, o), o;
          }
          const s = this._t(i.join(Pls) + Pls, e, n, i);
          if (s.ignored) return e.set(t, s), s;
          {
            const o = this._testOne(t, n);
            return e.set(t, o), o;
          }
        }
        ignores(t) {
          return this._test(t, this._ignoreCache, !1).ignored;
        }
        createFilter() {
          return t => !this.ignores(t);
        }
        filter(t) {
          return b1f(t).filter(this.createFilter());
        }
        test(t) {
          return this._test(t, this._testCache, !0);
        }
      }, Ixi = t => new F1f(t), B1f = t => bze(t && bze.convert(t), t, Zul), Ixi.isPathValid = B1f, Ixi.default = Ixi, yze = Ixi, La) {
        const t = n => /^\\\\\?\\/.test(n) || /["<>|\u0000-\u001F]+/u.test(n) ? n : n.replace(/\\/g, "/");
        bze.convert = t;
        const e = /^[a-z]:\//i;
        bze.isNotRelative = n => e.test(n) || edl(n);
      }
    }
  });
function xxi(t) {
  return t.split("/").some(e => e === "..");
}
function j1f({
  bcId: t,
  absolutePath: e,
  workspaceRootPath: n
}) {
  const i = Cd.isAbsolute(e) && xxi(e),
    r = i ? Cd.normalize(e) : e,
    s = tzk(r, n);
  if (s === void 0) return i && n !== void 0 ? void 0 : Dls({
    bcId: t,
    absolutePath: r
  });
  if (t.length !== 0) return st.from({
    scheme: Mt.cursorWorker,
    authority: t,
    path: `/${s}`
  });
}
function tzk(t, e) {
  if (e === void 0 || !Cd.isAbsolute(e) || !Cd.isAbsolute(t) || xxi(t)) return;
  const n = Cd.relative(e, t);
  if (!(n.length === 0 || n === ".." || n.startsWith("../"))) return n;
}
function Dls({
  bcId: t,
  absolutePath: e
}) {
  if (!(t.length === 0 || !Cd.isAbsolute(e) || e === "/" || xxi(e))) return st.from({
    scheme: Mt.cursorWorker,
    authority: t,
    path: e,
    query: rdl
  });
}
function tdl({
  bcId: t,
  relativePath: e,
  workingDirectory: n = ""
}) {
  if (t.length === 0 || Cd.isAbsolute(e) || /^~|\\|^[A-Za-z]:/u.test(e)) return;
  const i = Cd.join(n, e);
  if (!(Cd.isAbsolute(i) || i === "." || xxi(i))) return st.from({
    scheme: Mt.cursorWorker,
    authority: t,
    path: `/${i}`
  });
}
function nzk({
  rootPath: t,
  path: e
}) {
  const n = Cd.relative(t, e);
  return n.length > 0 && n !== ".." && !n.startsWith("../") && !Cd.isAbsolute(n);
}
function ndl({
  bcId: t,
  folders: e
}) {
  return e.filter(n => n.scheme === Mt.vscodeRemote && pF(n.authority) === t);
}
function idl({
  bcId: t,
  folders: e,
  containingPath: n
}) {
  return ndl({
    bcId: t,
    folders: e
  }).find(i => n === void 0 || nzk({
    rootPath: i.path,
    path: n
  }));
}
function $1f({
  bcId: t,
  uri: e
}) {
  return e.scheme === Mt.cursorWorker && e.authority === t || e.scheme === Mt.vscodeRemote && pF(e.authority) === t;
}
function Axi(t) {
  return t.scheme === Mt.cursorWorker && t.query === rdl;
}
function Rxi(t) {
  if (t.scheme !== Mt.cursorWorker || t.authority.length === 0) return;
  const e = Axi(t) ? t.path : t.path.replace(/^\/+/, "");
  if (!(e.length === 0 || e === "/" || xxi(e))) return e;
}
function izk(t, e, n) {
  if (t.authority !== e) return !1;
  const i = Rxi(t);
  if (i === void 0) return !1;
  if (i === n) return !0;
  const [r, s] = Cd.isAbsolute(i) ? [i, n] : [n, i];
  return Cd.isAbsolute(r) && !Cd.isAbsolute(s) && r.endsWith(`/${s}`);
}
var rdl,
  tKt = L({
    "cloudWorkerFileUri.js"() {
      "use strict";

      E(), mp(), Yi(), Gl(), Sn(), rdl = "absolute";
    }
  }),
  rzk = L({
    "searchExtTypes.js"() {
      "use strict";

      E();
    }
  });
function sRn(t) {
  return !!t.rangeLocations && !!t.previewText;
}
function sdl(t) {
  return !!t.resource;
}
function szk(t) {
  return !!t.message;
}
function ozk(t) {
  const e = t[0].startLineNumber;
  for (const n of t) if (n.startLineNumber !== e || n.endLineNumber !== e) return !1;
  return !0;
}
function odl(t, e = !0) {
  const n = t && t.files && t.files.exclude,
    i = e && t && t.search && t.search.exclude;
  if (!n && !i) return {
    ...Lls
  };
  if (!n || !i) {
    const o = Zh(n || i || Object.create(null));
    return RY(o, Lls);
  }
  let r = Object.create(null);
  return r = RY(r, Zh(n)), r = RY(r, Zh(i), !0), r = RY(r, Lls), r;
}
function Nls(t, e) {
  return t.excludePattern && f$(t.excludePattern, e) ? !1 : t.includePattern || t.usingSearchPaths ? t.includePattern && f$(t.includePattern, e) ? !0 : t.usingSearchPaths ? !!t.folderQueries && t.folderQueries.some(n => {
    const i = n.folder.fsPath;
    if (d$e(e, i)) {
      const r = lAe(i, e);
      return !n.includePattern || !!f$(n.includePattern, r);
    } else return !1;
  }) : !1 : !0;
}
function azk(t) {
  const e = t.message;
  if (Ra(t)) return new Pxi(e, 7);
  try {
    const n = JSON.parse(e);
    return new Pxi(n.message, n.code);
  } catch {
    return new Pxi(e, 6);
  }
}
function lzk(t, e) {
  const n = {
    ...(t || {}),
    ...(e || {})
  };
  return Object.keys(n).filter(i => {
    const r = n[i];
    return typeof r == "boolean" && r;
  });
}
var Sze,
  adl,
  ldl,
  oRn,
  Lls,
  cdl,
  udl,
  H1f,
  WCe,
  W1f,
  Ols,
  ddl,
  hdl,
  pdl,
  Pxi,
  oN = L({
    "search.js"() {
      "use strict";

      E(), ho(), WB(), sp(), JR(), Da(), kt(), Gl(), bi(), rzk(), Xn(), Sze = "workbench.view.search", adl = "search-result", ldl = "search.exclude", oRn = 2e4, Lls = {}, cdl = "\u27EA ", udl = " characters skipped \u27EB", H1f = (cdl.length + udl.length + 5) * 2, WCe = Qn("searchService"), W1f = class {
        constructor(t) {
          this.resource = t, this.results = [];
        }
      }, Ols = class {
        constructor(t, e, n, i) {
          this.rangeLocations = [], this.webviewIndex = i;
          const r = Array.isArray(e) ? e : [e];
          if (n && n.matchLines === 1 && ozk(r)) {
            t = yXy(t, n.matchLines);
            let s = "",
              o = 0,
              a = 0;
            const l = Math.floor(n.charsPerLine / 5);
            for (const c of r) {
              const u = Math.max(c.startColumn - l, 0),
                d = c.startColumn + n.charsPerLine;
              if (u > a + l + H1f) {
                const h = cdl + (u - a) + udl;
                s += h + t.slice(u, d), o += u - (a + h.length);
              } else s += t.slice(a, d);
              a = d, this.rangeLocations.push({
                source: c,
                preview: new hdl(0, c.startColumn - o, c.endColumn - o)
              });
            }
            this.previewText = s;
          } else {
            const s = Array.isArray(e) ? e[0].startLineNumber : e.startLineNumber,
              o = QYy(e, a => ({
                preview: new ddl(a.startLineNumber - s, a.startColumn, a.endLineNumber - s, a.endColumn),
                source: a
              }));
            this.rangeLocations = Array.isArray(o) ? o : [o], this.previewText = t;
          }
        }
      }, ddl = class {
        constructor(t, e, n, i) {
          this.startLineNumber = t, this.startColumn = e, this.endLineNumber = n, this.endColumn = i;
        }
      }, hdl = class extends ddl {
        constructor(t, e, n) {
          super(t, e, t, n);
        }
      }, pdl = (t => (t[t.unknownEncoding = 1] = "unknownEncoding", t[t.regexParseError = 2] = "regexParseError", t[t.globParseError = 3] = "globParseError", t[t.invalidLiteral = 4] = "invalidLiteral", t[t.rgProcessError = 5] = "rgProcessError", t[t.other = 6] = "other", t[t.canceled = 7] = "canceled", t))(pdl || {}), Pxi = class extends Error {
        constructor(t, e) {
          super(t), this.code = e;
        }
      };
    }
  });
function czk(t) {
  return typeof t == "object" && "uri" in t && "pattern" in t;
}
function uzk(t) {
  const e = t.match(/[\*\{\}\(\)\[\]\?]/);
  if (e) {
    const n = e.index,
      i = t.substr(0, n).match(/[/|\\][^/\\]*$/);
    if (i) {
      let r = t.substr(0, i.index);
      return r.match(/[/\\]/) || (r += "/"), {
        pathPortion: r,
        globPortion: t.substr((i.index || 0) + 1)
      };
    }
  }
  return {
    pathPortion: t
  };
}
function mdl(...t) {
  return t.length ? t.reduce((e, n) => (e[n] = !0, e), Object.create(null)) : void 0;
}
function dzk(t) {
  return Prs(t, ",").map(e => e.trim()).filter(e => !!e.length);
}
function hzk(t) {
  return [`**/${t}/**`, `**/${t}`].map(n => n.replace(/\*\*\/\*\*/g, "**"));
}
function Fls(t) {
  return t.replace(/\\/g, "/");
}
function fdl(t) {
  return Fls(t).replace(/^\.\//, "").replace(/\/+$/g, "");
}
function pzk(t) {
  return t.replace(/([?*[\]])/g, "[$1]");
}
function mzk(t, e) {
  t = Tk(t, r => r.toString());
  const n = [],
    i = e.getWorkspace();
  return t && t.forEach(r => {
    let s;
    if (e.getWorkbenchState() === 2) s = hD(i.folders[0].uri, r), s && s !== "." && (s = "./" + s);else {
      const o = e.getWorkspaceFolder(r);
      if (o) {
        const a = o.name;
        if (i.folders.filter(c => c.name === a).length === 1) {
          const c = hD(o.uri, r);
          c === "" ? s = `./${o.name}` : s = `./${o.name}/${c}`;
        } else s = r.fsPath;
      }
    }
    s && n.push(pzk(s));
  }), n;
}