fBo,
  rcr,
  scr,
  sZh = W({
    "networkAccessNotificationService.js"() {
      "use strict";

      I(), we(), nt(), Mn(), r7e(), Xn(), fBo = vn("networkAccessNotificationService"), rcr = 300 * 1e3, scr = class extends Ee {
        constructor(e, t) {
          super(), this.composerNotificationService = e, this.logService = t, this.composerSuggestionShown = new Map();
        }
        suggestNetworkAccess(e) {
          if (this.lastDismissalTime) {
            const t = Date.now() - this.lastDismissalTime;
            if (t < rcr) {
              const n = Math.ceil((rcr - t) / 6e4);
              this.logService.trace(`[NetworkAccessNotification] In cooldown period, ${n} minutes remaining`);
              return;
            }
            this.lastDismissalTime = void 0;
          }
          if (this.composerSuggestionShown.has(e)) {
            this.logService.trace(`[NetworkAccessNotification] Already shown suggestion for composer ${e}`);
            return;
          }
          this.composerSuggestionShown.set(e, !0), this.composerNotificationService.showNotification({
            type: jw.NetworkAccess,
            composerId: e
          }), this.logService.trace(`[NetworkAccessNotification] Showing network access suggestion for composer ${e}`);
        }
        dismissSuggestion() {
          this.lastDismissalTime = Date.now(), this.logService.trace(`[NetworkAccessNotification] Dismissed, cooldown active for ${rcr / 6e4} minutes`);
          const e = this.composerNotificationService.getCurrentNotification();
          e && e.type === jw.NetworkAccess && this.composerNotificationService.dismissNotification();
        }
        clearSuggestion() {
          this.composerNotificationService.clearNotification(jw.NetworkAccess);
        }
        hasShownSuggestion(e) {
          return this.composerSuggestionShown.has(e);
        }
      }, scr = re([C(0, Qtt), C(1, Gn)], scr), un(fBo, scr, 1);
    }
  }),
  ocr,
  vBo = W({
    "cmdKService.js"() {
      "use strict";

      I(), nt(), ocr = vn("cmdKService");
    }
  }),
  frt,
  acr = W({
    "cmdKService2.js"() {
      "use strict";

      I(), nt(), frt = vn("cmdKService2");
    }
  }),
  XTt,
  oZh,
  _Bo,
  OYt = W({
    "aiContext.js"() {
      "use strict";

      I(), nt(), i4(), Su(), eo(), XTt = vn("aiContextSessionService"), oZh = () => ({
        case: "terminal-cmd-k",
        defaultIntents: [{
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "terminalCmdKDefaults",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "recentLocations",
            value: {}
          }
        }]
      }), _Bo = () => ({
        case: "cmd-k",
        defaultIntents: [{
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "cmdKCurrentFile",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "cmdKQueryEtc",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "lints",
            value: {
              scope: {
                case: "cmdkScope",
                value: {}
              },
              filterToSeverities: [iDe.ERROR]
            }
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "recentLocations",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "visibleTabs",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "diffHistory",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "pastCmdkMessagesInDiffSessions",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
          intent: {
            case: "chatHistory",
            value: {}
          }
        }, {
          uuid: zn(),
          type: LR.AUTOMATIC,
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
  _ae,
  OEe = W({
    "decorations.js"() {
      "use strict";

      I(), nt(), _ae = vn("IFileDecorationsService");
    }
  }),
  TUn,
  ccr,
  lcr = W({
    "effortFirstModelPickerAssignmentService.js"() {
      "use strict";

      I(), we(), Mn(), nt(), Xn(), Yy(), wo(), tH(), Ks(), TUn = Zu("effortFirstModelPickerAssignmentService"), ccr = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._authenticationService = e, this._experimentRefreshService = t, this._experimentService = n, this._logService = i, this.variant = this._register(new vv("control")), this._assignmentsByIdentity = new Map(), this._requestRevision = 0;
          const r = () => {
            this._refreshAssignmentForCurrentIdentity();
          };
          this._authenticationService.addLoginChangedListener(r), this._register({
            dispose: () => this._authenticationService.removeLoginChangedListener(r)
          }), this._register(this._experimentRefreshService.onDidRefreshStatsigIdentity(r)), r();
        }
        async _refreshAssignmentForCurrentIdentity() {
          const e = this._authenticationService.getCurrentAuthId() ?? void 0;
          if (e === void 0 || e.length === 0) {
            this._requestedIdentity = void 0, this._requestRevision++, this._resetActiveIdentity();
            return;
          }
          const t = this._requestedIdentity !== e;
          t && (this._requestedIdentity = e, this._requestRevision++, this._resetActiveIdentity());
          const n = this._requestRevision;
          if (this._experimentRefreshService.isInitializedForIdentity(e) || this._experimentService.hasHydratedLayerParamForIdentity(e, "model_picker_experiments", "effort_first_variant")) {
            this._assignIdentity(e);
            return;
          }
          t && (await this._experimentRefreshService.whenStartupRefreshComplete(), await this._experimentRefreshService.whenAuthChangeRefreshComplete(), !(n !== this._requestRevision || this._requestedIdentity !== e || this._authenticationService.getCurrentAuthId() !== e) && this._experimentRefreshService.isInitializedForIdentity(e) && this._assignIdentity(e));
        }
        _assignIdentity(e) {
          const t = this._assignmentsByIdentity.get(e);
          if (t !== void 0) {
            this._setVariant(t);
            return;
          }
          try {
            const n = this._experimentService.getLayerParam("model_picker_experiments", "effort_first_variant", {
              disableExposureLog: !1
            });
            this._pinVariant(e, n);
          } catch (n) {
            this._pinVariant(e, "control"), this._logService.error("[EffortFirstModelPickerAssignmentService] Failed to assign effort-first model picker:", n);
          }
        }
        _pinVariant(e, t) {
          this._assignmentsByIdentity.set(e, t), this._setVariant(t);
        }
        _setVariant(e) {
          this.variant.nonReactive() !== e && this.variant.change(e);
        }
        _resetActiveIdentity() {
          this._setVariant("control");
        }
      }, ccr = re([C(0, Xs), C(1, w8), C(2, zr), C(3, Gn)], ccr), un(TUn, ccr, 0, 1);
    }
  }),
  aZh,
  qM,
  EUn,
  aP,
  qk,
  Z7_,
  ES = W({
    "extensionManagement.js"() {
      "use strict";

      I(), nt(), Bg(), hi(), aZh = KE, qM = vn("extensionManagementServerService"), EUn = $d.asBrowserUri("vs/workbench/services/extensionManagement/common/media/defaultIcon.png").toString(!0), aP = aZh, qk = vn("extensionEnablementService"), Z7_ = vn("IWebExtensionsScannerService");
    }
  })