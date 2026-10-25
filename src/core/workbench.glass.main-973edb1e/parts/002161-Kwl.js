Kwl,
  pgs,
  mgs,
  sqf = L({
    "networkAccessNotificationService.js"() {
      "use strict";

      E(), Ve(), kt(), Un(), tat(), Xi(), Kwl = Qn("networkAccessNotificationService"), pgs = 300 * 1e3, mgs = class extends at {
        constructor(t, e) {
          super(), this.composerNotificationService = t, this.logService = e, this.composerSuggestionShown = new Map();
        }
        suggestNetworkAccess(t) {
          if (this.lastDismissalTime) {
            const e = Date.now() - this.lastDismissalTime;
            if (e < pgs) {
              const n = Math.ceil((pgs - e) / 6e4);
              this.logService.trace(`[NetworkAccessNotification] In cooldown period, ${n} minutes remaining`);
              return;
            }
            this.lastDismissalTime = void 0;
          }
          if (this.composerSuggestionShown.has(t)) {
            this.logService.trace(`[NetworkAccessNotification] Already shown suggestion for composer ${t}`);
            return;
          }
          this.composerSuggestionShown.set(t, !0), this.composerNotificationService.showNotification({
            type: GT.NetworkAccess,
            composerId: t
          }), this.logService.trace(`[NetworkAccessNotification] Showing network access suggestion for composer ${t}`);
        }
        dismissSuggestion() {
          this.lastDismissalTime = Date.now(), this.logService.trace(`[NetworkAccessNotification] Dismissed, cooldown active for ${pgs / 6e4} minutes`);
          const t = this.composerNotificationService.getCurrentNotification();
          t && t.type === GT.NetworkAccess && this.composerNotificationService.dismissNotification();
        }
        clearSuggestion() {
          this.composerNotificationService.clearNotification(GT.NetworkAccess);
        }
        hasShownSuggestion(t) {
          return this.composerSuggestionShown.has(t);
        }
      }, mgs = Ae([F(0, pTt), F(1, Ni)], mgs), Cn(Kwl, mgs, 1);
    }
  }),
  fgs,
  Ywl = L({
    "cmdKService.js"() {
      "use strict";

      E(), kt(), fgs = Qn("cmdKService");
    }
  }),
  zYt,
  Xwl = L({
    "cmdKService2.js"() {
      "use strict";

      E(), kt(), zYt = Qn("cmdKService2");
    }
  }),
  UPn,
  Qwl,
  FPi = L({
    "aiContext.js"() {
      "use strict";

      E(), kt(), _W(), qu(), ta(), UPn = Qn("aiContextSessionService"), Qwl = () => ({
        case: "cmd-k",
        defaultIntents: [{
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "cmdKCurrentFile",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "cmdKQueryEtc",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "lints",
            value: {
              scope: {
                case: "cmdkScope",
                value: {}
              },
              filterToSeverities: [D$e.ERROR]
            }
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "recentLocations",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "visibleTabs",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "diffHistory",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "pastCmdkMessagesInDiffSessions",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "chatHistory",
            value: {}
          }
        }, {
          uuid: xi(),
          type: rO.AUTOMATIC,
          intent: {
            case: "terminalHistory",
            value: {
              useActiveInstanceAsFallback: !0
            }
          }
        }]
      });
    }
  }),
  Zbe,
  n9e = L({
    "decorations.js"() {
      "use strict";

      E(), kt(), Zbe = Qn("IFileDecorationsService");
    }
  }),
  BPi,
  ggs,
  vgs = L({
    "effortFirstModelPickerAssignmentService.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), Xi(), Xk(), Rs(), CF(), bs(), BPi = gl("effortFirstModelPickerAssignmentService"), ggs = class extends at {
        constructor(t, e, n, i) {
          super(), this._authenticationService = t, this._experimentRefreshService = e, this._experimentService = n, this._logService = i, this.variant = this._register(new Pb("control")), this._assignmentsByIdentity = new Map(), this._requestRevision = 0;
          const r = () => {
            this._refreshAssignmentForCurrentIdentity();
          };
          this._authenticationService.addLoginChangedListener(r), this._register({
            dispose: () => this._authenticationService.removeLoginChangedListener(r)
          }), this._register(this._experimentRefreshService.onDidRefreshStatsigIdentity(r)), r();
        }
        async _refreshAssignmentForCurrentIdentity() {
          const t = this._authenticationService.getCurrentAuthId() ?? void 0;
          if (t === void 0 || t.length === 0) {
            this._requestedIdentity = void 0, this._requestRevision++, this._resetActiveIdentity();
            return;
          }
          const e = this._requestedIdentity !== t;
          e && (this._requestedIdentity = t, this._requestRevision++, this._resetActiveIdentity());
          const n = this._requestRevision;
          if (this._experimentRefreshService.isInitializedForIdentity(t) || this._experimentService.hasHydratedLayerParamForIdentity(t, "model_picker_experiments", "effort_first_variant")) {
            this._assignIdentity(t);
            return;
          }
          e && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete(), !(n !== this._requestRevision || this._requestedIdentity !== t || this._authenticationService.getCurrentAuthId() !== t) && this._experimentRefreshService.isInitializedForIdentity(t) && this._assignIdentity(t));
        }
        _assignIdentity(t) {
          const e = this._assignmentsByIdentity.get(t);
          if (e !== void 0) {
            this._setVariant(e);
            return;
          }
          try {
            const n = this._experimentService.getLayerParam("model_picker_experiments", "effort_first_variant", {
              disableExposureLog: !1
            });
            this._pinVariant(t, n);
          } catch (n) {
            this._pinVariant(t, "control"), this._logService.error("[EffortFirstModelPickerAssignmentService] Failed to assign effort-first model picker:", n);
          }
        }
        _pinVariant(t, e) {
          this._assignmentsByIdentity.set(t, e), this._setVariant(e);
        }
        _setVariant(t) {
          this.variant.nonReactive() !== t && this.variant.change(t);
        }
        _resetActiveIdentity() {
          this._setVariant("control");
        }
      }, ggs = Ae([F(0, ts), F(1, AO), F(2, Pr), F(3, Ni)], ggs), Cn(BPi, ggs, 0, 1);
    }
  }),
  oqf,
  i9e,
  UPi,
  NG,
  mU,
  I_0,
  FA = L({
    "extensionManagement.js"() {
      "use strict";

      E(), kt(), By(), Yi(), oqf = hL, i9e = Qn("extensionManagementServerService"), UPi = Gp.asBrowserUri("vs/workbench/services/extensionManagement/common/media/defaultIcon.png").toString(!0), NG = oqf, mU = Qn("extensionEnablementService"), I_0 = Qn("IWebExtensionsScannerService");
    }
  })