var D1,
  g4,
  qer,
  yNe,
  hit,
  zer,
  tP,
  vTh,
  SNe,
  nP,
  _Th,
  f1t,
  CEo,
  bTh,
  yTh,
  sE = W({
    "cursorCredsService.js"() {
      "use strict";

      I(), Mn(), nt(), Hr(), ni(), $Vt(), Na(), Ct(), M1(), we(), tc(), dn(), sf(), tr(), jr(), wEo(), D1 = Zu("cursorCredsService"), g4 = "https://staging.cursor.sh", qer = "https://repo42.cursor.sh", yNe = "https://dev-staging.cursor.sh", hit = "OzaBXLClY5CAGxNzUhQ2vlknpi07tGuE", zer = "dev.authentication.cursor.sh", tP = "https://localhost:", vTh = 8e3, SNe = "http://localhost:4000", nP = {
        PROD: "Prod",
        STAGING: "Staging",
        DEV_STAGING: "DevStaging(w/local-website)",
        STAGING_LOCAL_WEBSITE: "Staging(w/local-website)",
        LOCAL_EXCEPT_CPP_AND_EMBEDDINGS: "DefaultLocal(no cpp/embeddings)",
        STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS: "StagingLocal(cpp/embeddings on Staging)",
        LOCAL_EXCEPT_CPP: "Local(except cpp)",
        FULL_LOCAL: "FullLocal",
        LOCAL_EXCEPT_EMBEDDINGS: "Local(except embeddings)"
      }, _Th = new Set([nP.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS, nP.LOCAL_EXCEPT_CPP, nP.FULL_LOCAL, nP.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS, nP.LOCAL_EXCEPT_EMBEDDINGS]), f1t = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.reactiveStorageService = e, this.statusbarService = t, this.environmentService = n, this.contextKeyService = i, this._onDidRequestRelogin = this._register(new be()), this.onDidRequestRelogin = this._onDidRequestRelogin.event, this.prodGeoCppUrl = YXi, this.namingMap = {
            [nP.PROD]: () => this.switchToProdServer(),
            [nP.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS]: () => this.switchToLocalExceptCppAndEmbeddingsServer(),
            [nP.LOCAL_EXCEPT_CPP]: () => this.switchToLocalExceptCppServer(),
            [nP.FULL_LOCAL]: () => this.switchToFullLocalServer(),
            [nP.STAGING]: () => this.switchToStagingServer(),
            [nP.DEV_STAGING]: () => this.switchToDevStagingServer(),
            [nP.STAGING_LOCAL_WEBSITE]: () => this.switchToStagingServerLocalWebsite(),
            [nP.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS]: () => this.switchToLocalExceptCppAndEmbeddingsServerStagingProd(),
            [nP.LOCAL_EXCEPT_EMBEDDINGS]: () => this.switchToLocalExceptEmbeddingsServer()
          }, this.testBackendUrlOverride = this.environmentService.testBackendUrl, this.switchToProdServer();
          const r = kEo.bindTo(this.contextKeyService);
          this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.backendUrl],
            onChange: () => {
              r.set(SEo(this.getBackendUrl()));
            },
            runNowToo: !0
          })), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        isDevUserOrDevBuild() {
          const e = this.contextKeyService.getContextKeyValue(sy.key) ?? !1;
          return !this.environmentService.isBuilt || this.environmentService.isExtensionDevelopment || e;
        }
        getEffectiveCredentials() {
          const e = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds,
            t = e.localLoopInferenceUrl && e.credentialsDisplayName !== nP.PROD ? {
              ...e,
              localLoopInferenceUrl: ""
            } : e,
            n = this.testBackendUrlOverride;
          if (!n) return t;
          const i = this.getAgentBackendUrls(n);
          return {
            ...t,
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
          let e = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.credentialsDisplayName;
          if (!e) return;
          e = e.replace("(", " (").replace("  (", " (");
          const t = {
            text: `Server: ${e}`,
            tooltip: "Click to switch backend server",
            command: "cursor.selectBackend",
            color: "statusBarItemProminentForeground",
            name: "currentServer",
            ariaLabel: `Current Server: ${e}`
          };
          let n = this.serverStatusBarEntry ?? f1t.globalServerStatusBarEntry;
          n ? (n.update(t), this.serverStatusBarEntry = n, f1t.globalServerStatusBarEntry = n) : (n = this.statusbarService.addEntry(t, "status.currentServer", 1, 200), this.serverStatusBarEntry = n, f1t.globalServerStatusBarEntry = n);
        }
        getAuth0ClientId() {
          return this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.authClientId;
        }
        reloginIfNeeded(e) {
          const t = this.getAuth0ClientId();
          e !== t && this._onDidRequestRelogin.fire();
        }
        localBackendPort() {
          return vTh;
        }
        getBcProxyDevUrl() {
          const e = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
          return this.getBackendUrl().includes("localhost") || e === "dev" || e === "fullLocal" ? tP + this.localBackendPort() : S0t;
        }
        switchToProdServer() {
          const e = this.getAuth0ClientId(),
            t = this.getAgentBackendUrls(S0t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: G3n,
            backendUrl: S0t,
            authClientId: QXi,
            authDomain: JXi,
            repoBackendUrl: Dyo,
            telemBackendUrl: k0t,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: j3n,
            cmdkBackendUrl: Myo,
            originBackendUrl: Pyo,
            bcProxyUrl: S0t,
            agentBackendUrlNonPrivacy: t,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.PROD
          }), this.reloginIfNeeded(e), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppServer() {
          const e = this.localBackendPort(),
            t = tP + e,
            n = this.getAgentBackendUrls(t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: t,
            authClientId: hit,
            authDomain: tP + e,
            repoBackendUrl: tP + e,
            telemBackendUrl: k0t,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: j3n,
            cmdkBackendUrl: tP + e,
            originBackendUrl: tP + e,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.LOCAL_EXCEPT_CPP
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToFullLocalServer() {
          const e = this.localBackendPort(),
            t = tP + e,
            n = this.getAgentBackendUrls(t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: t,
            authClientId: hit,
            authDomain: tP + e,
            repoBackendUrl: tP + e,
            telemBackendUrl: tP + e,
            geoCppBackendUrl: tP + e,
            cppConfigBackendUrl: tP + e,
            cmdkBackendUrl: tP + e,
            originBackendUrl: tP + e,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.FULL_LOCAL
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppAndEmbeddingsServerStagingProd() {
          const e = this.localBackendPort(),
            t = tP + e,
            n = this.getAgentBackendUrls(t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: t,
            authClientId: hit,
            authDomain: tP + e,
            repoBackendUrl: qer,
            telemBackendUrl: g4,
            geoCppBackendUrl: g4,
            cppConfigBackendUrl: g4,
            cmdkBackendUrl: tP + e,
            originBackendUrl: tP + e,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.STAGING_LOCAL_EXCEPT_CPP_AND_EMBEDDINGS
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptCppAndEmbeddingsServer() {
          const e = this.localBackendPort(),
            t = tP + e,
            n = this.getAgentBackendUrls(t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: t,
            authClientId: hit,
            authDomain: tP + e,
            repoBackendUrl: qer,
            telemBackendUrl: k0t,
            geoCppBackendUrl: this.prodGeoCppUrl,
            cppConfigBackendUrl: j3n,
            cmdkBackendUrl: tP + e,
            originBackendUrl: tP + e,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.LOCAL_EXCEPT_CPP_AND_EMBEDDINGS
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToStagingServer() {
          const e = this.getAgentBackendUrls(g4);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: G3n,
            backendUrl: g4,
            authClientId: QXi,
            authDomain: JXi,
            repoBackendUrl: g4,
            telemBackendUrl: g4,
            geoCppBackendUrl: g4,
            cppConfigBackendUrl: g4,
            cmdkBackendUrl: g4,
            originBackendUrl: XXi,
            bcProxyUrl: g4,
            agentBackendUrlNonPrivacy: e,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.STAGING
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToDevStagingServer() {
          const e = this.getAgentBackendUrls(yNe);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: yNe,
            authClientId: hit,
            authDomain: zer,
            repoBackendUrl: yNe,
            telemBackendUrl: yNe,
            geoCppBackendUrl: yNe,
            cppConfigBackendUrl: yNe,
            cmdkBackendUrl: yNe,
            originBackendUrl: XXi,
            bcProxyUrl: yNe,
            agentBackendUrlNonPrivacy: e,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.DEV_STAGING
          });
        }
        switchToStagingServerLocalWebsite() {
          const e = this.getAgentBackendUrls(g4);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: g4,
            authClientId: hit,
            authDomain: zer,
            repoBackendUrl: g4,
            telemBackendUrl: g4,
            geoCppBackendUrl: g4,
            cppConfigBackendUrl: g4,
            cmdkBackendUrl: g4,
            originBackendUrl: XXi,
            bcProxyUrl: g4,
            agentBackendUrlNonPrivacy: e,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.STAGING_LOCAL_WEBSITE
          }), this.updateServerStatusBarOnlyRunsOnLocal();
        }
        switchToLocalExceptEmbeddingsServer() {
          const e = this.localBackendPort(),
            t = tP + e,
            n = this.getAgentBackendUrls(t);
          this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", {
            websiteUrl: SNe,
            backendUrl: t,
            authClientId: hit,
            authDomain: zer,
            repoBackendUrl: qer,
            telemBackendUrl: k0t,
            geoCppBackendUrl: tP + e,
            cppConfigBackendUrl: tP + e,
            cmdkBackendUrl: tP + e,
            originBackendUrl: tP + e,
            bcProxyUrl: this.getBcProxyDevUrl(),
            agentBackendUrlNonPrivacy: n,
            localLoopInferenceUrl: "",
            credentialsDisplayName: nP.LOCAL_EXCEPT_EMBEDDINGS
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
          authId: e,
          githubRepo: t,
          gheApplication: n,
          useBackgroundComposerEnv: i
        }) {
          let r = this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl;
          if (i === !0) {
            const o = this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
            this.getBackendUrl().includes("localhost") || o === "dev" || o === "fullLocal" ? r = SNe : r = G3n;
          }
          const s = n ? `&ghe_app=${encodeURIComponent(n)}` : "";
          return `${r}/api/auth/connect-github?auth_id=${encodeURIComponent(e)}&github_repo=${encodeURIComponent(t ?? "")}${s}&source=BACKGROUND_AGENT`;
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
        upgradeToPlanOrGetUrl(e, t, n) {
          let i = `${this.reactiveStorageService.applicationUserPersistentStorage.cursorCreds.websiteUrl}/api/auth/checkoutDeepControl?tier=${e}`;
          return t === !0 ? i += "&allowTrial=true" : t === !1 && (i += "&allowTrial=false"), n === !0 && (i += "&allowAutomaticPayment=true"), i;
        }
        setGeoCppBackendUrl(e) {
          (e === "" || !e.includes("cursor.sh")) && (e = YXi), this.prodGeoCppUrl = e, this.reactiveStorageService.setApplicationUserPersistentStorage("cursorCreds", t => t.credentialsDisplayName !== nP.LOCAL_EXCEPT_EMBEDDINGS && t.credentialsDisplayName !== nP.FULL_LOCAL ? {
            ...t,
            geoCppBackendUrl: e
          } : t);
        }
        getAgentBackendUrls(e) {
          return e.includes("localhost") || e.includes("lclhst.build") ? {
            default: e
          } : e.includes(g4) || e.includes(yNe) ? {
            default: e
          } : {
            default: V3n
          };
        }
      }, f1t = re([C(0, Co), C(1, CS), C(2, nr), C(3, Tn)], f1t), un(D1, f1t, 1, 1), CEo = (e => (e.Prod = "prod", e.Staging = "staging", e.DevStaging = "devStagingEverything", e.StagingLocalWebsite = "stagingLocalWebsite", e.LocalExceptCppAndEmbeddings = "local", e.LocalExceptCppAndEmbeddingsStaging = "localStaging", e.LocalExceptCPP = "fullLocal", e.LocalExceptEmbeddings = "localExceptEmbeddings", e.FullLocal = "fullLocalincludingcpp", e))(CEo || {}), bTh = {
        prod: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit1,
        staging: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit2,
        stagingLocalWebsite: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit3,
        local: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit4,
        fullLocal: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit5,
        fullLocalincludingcpp: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit6,
        localExceptEmbeddings: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit7,
        devStagingEverything: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit8,
        localStaging: Me.WinCtrl | Me.Shift | Me.Alt | ve.Digit9
      }, Tk_().map(Ye), yTh = class extends vt {
        constructor() {
          super({
            id: "cursor.selectBackend",
            title: {
              value: "Select Backend Server",
              original: "Select Backend Server"
            },
            f1: !0,
            precondition: he.or(wg, sy)
          });
        }
        async run(e) {
          const t = e.get(nr),
            n = e.get(Tn),
            i = e.get(pi),
            r = n.getContextKeyValue(sy.key) ?? !1;
          if (t.isBuilt && !t.isExtensionDevelopment && !r) {
            i.warn("Backend switching is not available in production builds.");
            return;
          }
          const s = e.get(Vs),
            o = e.get(D1),
            a = o.getCredentials().credentialsDisplayName,
            c = Object.entries(o.namingMap).filter(([, p]) => typeof p == "function").map(([p]) => ({
              label: p,
              description: p === a ? "Current" : void 0
            })),
            l = await s.pick(c, {
              placeHolder: "Select backend server to use",
              matchOnDescription: !0
            });
          if (!l) return;
          const u = l.label,
            h = o.namingMap[u];
          if (typeof h == "function") {
            const p = o.getAuth0ClientId();
            h(), o.reloginIfNeeded(p);
          }
        }
      }, Ye(yTh);
    }
  });
function Ek_(e) {
  return e !== void 0 && e.startsWith(TEo) && bQg(e.slice(TEo.length));
}
function STh(e) {
  if (!(e?.type !== kr.HUMAN || e.isSimulatedMsg !== !0 || e.simulatedMsgReason !== Jp.INTERACTION_RESPONSE)) return kQg(e.text) ? "connected" : "declined";
}
function Ik_(e, t) {
  return new Promise(n => {
    const i = () => {
        r.dispose(), n();
      },
      r = nl(() => {
        r.dispose(), t.removeEventListener("abort", i), n();
      }, e);
    t.addEventListener("abort", i, {
      once: !0
    });
  });
}
async function xk_(e) {
  const t = Date.now(),
    n = t + (e.timeoutMs ?? TTh);
  for (; !e.abortSignal.aborted;) {
    const i = await e.hasAccess();
    if (e.abortSignal.aborted) break;
    if (i) return "granted";
    const r = Date.now();
    if (r >= n) return "timeout";
    const s = r - t < CTh ? kTh : wTh;
    await Ik_(Math.min(s, n - r), e.abortSignal);
  }
  return "aborted";
}
var TEo,
  kTh,
  wTh,
  CTh,
  TTh,
  EEo,
  IEo = W({
    "cloudConnectScmInteraction.js"() {
      "use strict";

      I(), Sc(), Md(), Nu(), gn(), TEo = "Skipped: ", kTh = 2500, wTh = 1e4, CTh = 12e4, TTh = 6e5, EEo = "cursor.cloudConnectScm.startGithubConnect";
    }
  });
function ETh(e) {
  return Array.isArray(e) ? e : [e];
}
var Ker,
  xEo,
  Yer,
  ITh,
  xTh,
  ATh,
  RTh,
  MTh,
  DTh,
  Xer,
  AEo,
  REo,
  MEo,
  PTh,
  LTh,
  DEo,
  NTh,
  OTh,
  FTh,
  PEo,
  BTh,
  Zer,
  UTh,
  $Th,
  HTh,
  WTh,
  GTh,
  kNe,
  LEo,
  jTh,
  q5n,
  VTh,
  wNe,
  qTh = W({
    "ignore.js"() {
      "use strict";

      if (I(), lc(), qn(), Ker = "", xEo = " ", Yer = "\\", ITh = /^\s+$/, xTh = /(?:[^\\]|^)\\$/, ATh = /^\\!/, RTh = /^\\#/, MTh = /\r?\n/g, DTh = /^\.*\/|^\.+$/, Xer = "/", AEo = 5e4, REo = "node-ignore", typeof Symbol < "u" && (REo = Symbol.for("node-ignore")), MEo = REo, PTh = (e, t, n) => Object.defineProperty(e, t, {
        value: n
      }), LTh = /([0-z])-([0-z])/g, DEo = () => !1, NTh = e => e.replace(LTh, (t, n, i) => n.charCodeAt(0) <= i.charCodeAt(0) ? t : Ker), OTh = e => {
        const {
          length: t
        } = e;
        return e.slice(0, t - t % 2);
      }, FTh = [[/^\uFEFF/, () => Ker], [/\\?\s+$/, e => e.indexOf("\\") === 0 ? xEo : Ker], [/\\\s/g, () => xEo], [/[\\$.|*+(){^]/g, e => `\\${e}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
        return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
      }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (e, t, n) => t + 6 < n.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (e, t, n) => {
        const i = n.replace(/\\\*/g, "[^\\/]*");
        return t + i;
      }], [/\\\\\\(?=[$.|*+(){^])/g, () => Yer], [/\\\\/g, () => Yer], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (e, t, n, i, r) => t === Yer ? `\\[${n}${OTh(i)}${r}` : r === "]" && i.length % 2 === 0 ? `[${NTh(n)}${i}]` : "[]"], [/(?:[^*])$/, e => /\/$/.test(e) ? `${e}$` : `${e}(?=$|\\/$)`], [/(\^|\\\/)?\\\*$/, (e, t) => `${t ? `${t}[^/]+` : "[^/]*"}(?=$|\\/$)`]], PEo = Object.create(null), BTh = (e, t) => {
        let n = PEo[e];
        return n || (n = FTh.reduce((i, r) => i.replace(r[0], r[1].bind(e)), e), PEo[e] = n), t ? new RegExp(n, "i") : new RegExp(n);
      }, Zer = e => typeof e == "string", UTh = e => e && Zer(e) && !ITh.test(e) && !xTh.test(e) && e.indexOf("#") !== 0, $Th = e => e.split(MTh), HTh = class {
        constructor(e, t, n, i) {
          this.origin = e, this.pattern = t, this.negative = n, this.regex = i;
        }
      }, WTh = (e, t) => {
        const n = e;
        let i = !1;
        e.indexOf("!") === 0 && (i = !0, e = e.substr(1)), e = e.replace(ATh, "!").replace(RTh, "#");
        const r = BTh(e, t);
        return new HTh(n, e, i, r);
      }, GTh = (e, t) => {
        throw new t(e);
      }, kNe = (e, t, n) => Zer(e) ? e ? kNe.isNotRelative(e) ? n(`path should be a \`path.relative()\`d string, but got "${t}"`, RangeError) : !0 : n("path must not be empty", TypeError) : n(`path must be a string, but got \`${t}\``, TypeError), LEo = e => DTh.test(e), kNe.isNotRelative = LEo, kNe.convert = e => e, jTh = class {
        constructor({
          ignorecase: e = !0,
          ignoreCase: t = e,
          allowRelativePaths: n = !1
        } = {}) {
          PTh(this, MEo, !0), this._rules = [], this._ignoreCase = t, this._allowRelativePaths = n, this._initCache();
        }
        _initCache() {
          this._ignoreCache = new ug(AEo), this._testCache = new ug(AEo);
        }
        _addPattern(e) {
          if (e && e[MEo]) {
            this._rules = this._rules.concat(e._rules), this._added = !0;
            return;
          }
          if (UTh(e)) {
            const t = WTh(e, this._ignoreCase);
            this._added = !0, this._rules.push(t);
          }
        }
        add(e) {
          return this._added = !1, ETh(Zer(e) ? $Th(e) : e).forEach(this._addPattern, this), this._added && this._initCache(), this;
        }
        addPattern(e) {
          return this.add(e);
        }
        _testOne(e, t) {
          let n = !1,
            i = !1;
          return this._rules.forEach(r => {
            const {
              negative: s
            } = r;
            if (i === s && n !== i || s && !n && !i && !t) return;
            r.regex.test(e) && (n = !s, i = s);
          }), {
            ignored: n,
            unignored: i
          };
        }
        _test(e, t, n, i) {
          const r = e && kNe.convert(e);
          return kNe(r, e, this._allowRelativePaths ? DEo : GTh), this._t(r, t, n, i);
        }
        _t(e, t, n, i) {
          const r = t.get(e);
          if (r !== void 0) return r;
          if (i || (i = e.split(Xer)), i.pop(), !i.length) {
            const o = this._testOne(e, n);
            return t.set(e, o), o;
          }
          const s = this._t(i.join(Xer) + Xer, t, n, i);
          if (s.ignored) return t.set(e, s), s;
          {
            const o = this._testOne(e, n);
            return t.set(e, o), o;
          }
        }
        ignores(e) {
          return this._test(e, this._ignoreCache, !1).ignored;
        }
        createFilter() {
          return e => !this.ignores(e);
        }
        filter(e) {
          return ETh(e).filter(this.createFilter());
        }
        test(e) {
          return this._test(e, this._testCache, !0);
        }
      }, q5n = e => new jTh(e), VTh = e => kNe(e && kNe.convert(e), e, DEo), q5n.isPathValid = VTh, q5n.default = q5n, wNe = q5n, Ho) {
        const e = n => /^\\\\\?\\/.test(n) || /["<>|\u0000-\u001F]+/u.test(n) ? n : n.replace(/\\/g, "/");
        kNe.convert = e;
        const t = /^[a-z]:\//i;
        kNe.isNotRelative = n => t.test(n) || LEo(n);
      }
    }
  });
function z5n(e) {
  return e.split("/").some(t => t === "..");
}
function zTh({
  bcId: e,
  absolutePath: t,
  workspaceRootPath: n
}) {
  const i = su.isAbsolute(t) && z5n(t),
    r = i ? su.normalize(t) : t,
    s = Ak_(r, n);
  if (s === void 0) return i && n !== void 0 ? void 0 : NEo({
    bcId: e,
    absolutePath: r
  });
  if (e.length !== 0) return Ae.from({
    scheme: ft.cursorWorker,
    authority: e,
    path: `/${s}`
  });
}
function Ak_(e, t) {
  if (t === void 0 || !su.isAbsolute(t) || !su.isAbsolute(e) || z5n(e)) return;
  const n = su.relative(t, e);
  if (!(n.length === 0 || n === ".." || n.startsWith("../"))) return n;
}
function NEo({
  bcId: e,
  absolutePath: t
}) {
  if (!(e.length === 0 || !su.isAbsolute(t) || t === "/" || z5n(t))) return Ae.from({
    scheme: ft.cursorWorker,
    authority: e,
    path: t,
    query: FEo
  });
}
function KTh({
  bcId: e,
  relativePath: t,
  workingDirectory: n = ""
}) {
  if (e.length === 0 || su.isAbsolute(t) || /^~|\\|^[A-Za-z]:/u.test(t)) return;
  const i = su.join(n, t);
  if (!(su.isAbsolute(i) || i === "." || z5n(i))) return Ae.from({
    scheme: ft.cursorWorker,
    authority: e,
    path: `/${i}`
  });
}
function Rk_({
  rootPath: e,
  path: t
}) {
  const n = su.relative(e, t);
  return n.length > 0 && n !== ".." && !n.startsWith("../") && !su.isAbsolute(n);
}
function YTh({
  bcId: e,
  folders: t
}) {
  return t.filter(n => n.scheme === ft.vscodeRemote && aG(n.authority) === e);
}
function XTh({
  bcId: e,
  folders: t,
  containingPath: n
}) {
  return YTh({
    bcId: e,
    folders: t
  }).find(i => n === void 0 || Rk_({
    rootPath: i.path,
    path: n
  }));
}
function ZTh({
  bcId: e,
  uri: t
}) {
  return t.scheme === ft.cursorWorker && t.authority === e || t.scheme === ft.vscodeRemote && aG(t.authority) === e;
}
function K5n(e) {
  return e.scheme === ft.cursorWorker && e.query === FEo;
}
function OEo(e) {
  if (e.scheme !== ft.cursorWorker || e.authority.length === 0) return;
  const t = K5n(e) ? e.path : e.path.replace(/^\/+/, "");
  if (!(t.length === 0 || t === "/" || z5n(t))) return t;
}
var FEo,
  nzt = W({
    "cloudWorkerFileUri.js"() {
      "use strict";

      I(), A_(), hi(), ga(), Qt(), FEo = "absolute";
    }
  }),
  Qer,
  QTh = W({
    "searchExtTypes.js"() {
      "use strict";

      I(), Qer = (e => (e[e.Information = 1] = "Information", e[e.Warning = 2] = "Warning", e))(Qer || {});
    }
  });
function izt(e) {
  return !!e.rangeLocations && !!e.previewText;
}
function BEo(e) {
  return !!e.resource;
}
function Mk_(e) {
  return !!e.message;
}
function Dk_(e) {
  const t = e[0].startLineNumber;
  for (const n of e) if (n.startLineNumber !== t || n.endLineNumber !== t) return !1;
  return !0;
}
function Jer(e, t = !0) {
  const n = e && e.files && e.files.exclude,
    i = t && e && e.search && e.search.exclude;
  if (!n && !i) return {
    ...X5n
  };
  if (!n || !i) {
    const o = lu(n || i || Object.create(null));
    return $3(o, X5n);
  }
  let r = Object.create(null);
  return r = $3(r, lu(n)), r = $3(r, lu(i), !0), r = $3(r, X5n), r;
}
function Y5n(e, t) {
  return e.excludePattern && EF(e.excludePattern, t) ? !1 : e.includePattern || e.usingSearchPaths ? e.includePattern && EF(e.includePattern, t) ? !0 : e.usingSearchPaths ? !!e.folderQueries && e.folderQueries.some(n => {
    const i = n.folder.fsPath;
    if (tMe(t, i)) {
      const r = Z5e(i, t);
      return !n.includePattern || !!EF(n.includePattern, r);
    } else return !1;
  }) : !1 : !0;
}
function Pk_(e) {
  const t = e.message;
  if (Ia(e)) return new Z5n(t, 7);
  try {
    const n = JSON.parse(t);
    return new Z5n(n.message, n.code);
  } catch {
    return new Z5n(t, 6);
  }
}
function Lk_(e, t) {
  const n = {
    ...(e || {}),
    ...(t || {})
  };
  return Object.keys(n).filter(i => {
    const r = n[i];
    return typeof r == "boolean" && r;
  });
}
var etr,
  Yte,
  pit,
  UEo,
  v1t,
  X5n,
  $Eo,
  HEo,
  JTh,
  AZ,
  eEh,
  ttr,
  WEo,
  GEo,
  jEo,
  Z5n,
  pT = W({
    "search.js"() {
      "use strict";

      I(), br(), ZD(), bu(), wI(), Ls(), nt(), ga(), ii(), QTh(), gn(), etr = "workbench.view.search", Yte = "workbench.view.search", pit = "search-result", UEo = "search.exclude", v1t = 2e4, X5n = {}, $Eo = "\u27EA ", HEo = " characters skipped \u27EB", JTh = ($Eo.length + HEo.length + 5) * 2, AZ = vn("searchService"), eEh = class {
        constructor(e) {
          this.resource = e, this.results = [];
        }
      }, ttr = class {
        constructor(e, t, n, i) {
          this.rangeLocations = [], this.webviewIndex = i;
          const r = Array.isArray(t) ? t : [t];
          if (n && n.matchLines === 1 && Dk_(r)) {
            e = X4g(e, n.matchLines);
            let s = "",
              o = 0,
              a = 0;
            const c = Math.floor(n.charsPerLine / 5);
            for (const l of r) {
              const u = Math.max(l.startColumn - c, 0),
                h = l.startColumn + n.charsPerLine;
              if (u > a + c + JTh) {
                const p = $Eo + (u - a) + HEo;
                s += p + e.slice(u, h), o += u - (a + p.length);
              } else s += e.slice(a, h);
              a = h, this.rangeLocations.push({
                source: l,
                preview: new GEo(0, l.startColumn - o, l.endColumn - o)
              });
            }
            this.previewText = s;
          } else {
            const s = Array.isArray(t) ? t[0].startLineNumber : t.startLineNumber,
              o = y4g(t, a => ({
                preview: new WEo(a.startLineNumber - s, a.startColumn, a.endLineNumber - s, a.endColumn),
                source: a
              }));
            this.rangeLocations = Array.isArray(o) ? o : [o], this.previewText = e;
          }
        }
      }, WEo = class {
        constructor(e, t, n, i) {
          this.startLineNumber = e, this.startColumn = t, this.endLineNumber = n, this.endColumn = i;
        }
      }, GEo = class extends WEo {
        constructor(e, t, n) {
          super(e, t, e, n);
        }
      }, jEo = (e => (e[e.unknownEncoding = 1] = "unknownEncoding", e[e.regexParseError = 2] = "regexParseError", e[e.globParseError = 3] = "globParseError", e[e.invalidLiteral = 4] = "invalidLiteral", e[e.rgProcessError = 5] = "rgProcessError", e[e.other = 6] = "other", e[e.canceled = 7] = "canceled", e))(jEo || {}), Z5n = class extends Error {
        constructor(e, t) {
          super(e), this.code = t;
        }
      };
    }
  });
function Nk_(e) {
  return typeof e == "object" && "uri" in e && "pattern" in e;
}
function Ok_(e) {
  const t = e.match(/[\*\{\}\(\)\[\]\?]/);
  if (t) {
    const n = t.index,
      i = e.substr(0, n).match(/[/|\\][^/\\]*$/);
    if (i) {
      let r = e.substr(0, i.index);
      return r.match(/[/\\]/) || (r += "/"), {
        pathPortion: r,
        globPortion: e.substr((i.index || 0) + 1)
      };
    }
  }
  return {
    pathPortion: e
  };
}
function VEo(...e) {
  return e.length ? e.reduce((t, n) => (t[n] = !0, t), Object.create(null)) : void 0;
}
function Fk_(e) {
  return A0t(e, ",").map(t => t.trim()).filter(t => !!t.length);
}
function Bk_(e) {
  return [`**/${e}/**`, `**/${e}`].map(n => n.replace(/\*\*\/\*\*/g, "**"));
}
function ntr(e) {
  return e.replace(/\\/g, "/");
}
function qEo(e) {
  return ntr(e).replace(/^\.\//, "").replace(/\/+$/g, "");
}
function Uk_(e) {
  return e.replace(/([?*[\]])/g, "[$1]");
}
function $k_(e, t) {
  e = eg(e, r => r.toString());
  const n = [],
    i = t.getWorkspace();
  return e && e.forEach(r => {
    let s;
    if (t.getWorkbenchState() === 2) s = VO(i.folders[0].uri, r), s && s !== "." && (s = "./" + s);else {
      const o = t.getWorkspaceFolder(r);
      if (o) {
        const a = o.name;
        if (i.folders.filter(l => l.name === a).length === 1) {
          const l = VO(o.uri, r);
          l === "" ? s = `./${o.name}` : s = `./${o.name}/${l}`;
        } else s = r.fsPath;
      }
    }
    s && n.push(Uk_(s));
  }), n;
}