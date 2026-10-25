function KH_(e, t, n = () => {}) {
  const i = {
    ...e,
    async getWallet() {
      const r = await e.getWallet(),
        s = r.history.map(o => {
          if (o.invoiceUrl === void 0) return o;
          const a = t(o.invoiceUrl);
          if (a === void 0) {
            n("invoice");
            const {
              invoiceUrl: c,
              ...l
            } = o;
            return l;
          }
          return {
            ...o,
            invoiceUrl: a
          };
        });
      return {
        ...r,
        history: s
      };
    },
    async topUp(r) {
      const s = await e.topUp(r);
      if (s.kind !== "invoice") return s;
      const o = t(s.invoiceUrl);
      return o === void 0 ? (n("invoice"), {
        kind: "processing",
        amount: s.amount,
        reference: "invoice"
      }) : {
        ...s,
        invoiceUrl: o
      };
    }
  };
  if (e.startInlineTopUp !== void 0) {
    const r = e.startInlineTopUp.bind(e);
    i.startInlineTopUp = async s => {
      const o = await r(s);
      if (o.kind !== "redirect") return o;
      const a = t(o.url);
      if (a === void 0) throw n("checkout"), new Error("The hosted checkout URL is not a plain https URL");
      return {
        ...o,
        url: a
      };
    };
  }
  return i;
}
function YH_(e) {
  if (!(e instanceof Wo)) return;
  const t = sP(e),
    n = t?.details?.additionalInfo ?? {},
    i = t?.details?.detail.trim() || void 0,
    r = s => i === void 0 ? {
      kind: "refused",
      code: s
    } : {
      kind: "refused",
      code: s,
      message: i
    };
  switch (e.code) {
    case ps.FailedPrecondition:
      return r(n[KQh] === "true" ? "PAYMENT_METHOD_REQUIRED" : "FAILED_PRECONDITION");
    case ps.NotFound:
      return r("FAILED_PRECONDITION");
    case ps.InvalidArgument:
      return r("INVALID_ARGUMENT");
    case ps.PermissionDenied:
      return r("PERMISSION_DENIED");
    case ps.Unauthenticated:
      return t?.error === uo.UNAUTHORIZED ? r("PERMISSION_DENIED") : void 0;
    case ps.Aborted:
      return n[YQh] === "true" ? r("UNAVAILABLE") : void 0;
    case ps.Unavailable:
    case ps.DeadlineExceeded:
    case ps.Unknown:
      return r("UNAVAILABLE");
    default:
      return;
  }
}
async function FQh(e) {
  try {
    return {
      kind: "ok",
      value: await e()
    };
  } catch (t) {
    const n = YH_(t);
    if (n === void 0) throw t;
    return n;
  }
}
function XH_(e, t) {
  return {
    async readSettings() {
      const n = await e(),
        [i, r] = await Promise.all([n.getUserPrepaidBilling({
          limit: 1
        }), n.getHardLimit({
          personalScope: !0
        })]);
      return t.cursorSettingsFromReads(i, r);
    },
    async setAdditionalUsageLimit(n) {
      const i = t.hardLimitWriteFromLimitCents(n);
      return i.kind === "refused" ? i : FQh(async () => (await (await e()).setHardLimit({
        personalScope: !0,
        ...i.fields
      }), n));
    },
    setAutoTopUpRule(n) {
      return FQh(async () => {
        const i = await e(),
          {
            rule: r
          } = await i.setUserPrepaidAutoTopUp({
            rule: n === null ? void 0 : {
              enabled: n.enabled,
              thresholdCents: BigInt(n.thresholdCents),
              topUpAmountCents: BigInt(n.topUpAmountCents)
            }
          });
        return r === void 0 ? null : {
          enabled: r.enabled,
          thresholdCents: Number(r.thresholdCents),
          topUpAmountCents: Number(r.topUpAmountCents)
        };
      });
    }
  };
}
function BQh(e, t) {
  const n = new Set();
  for (const i of e.history) i.kind === "purchase" && (t === void 0 || i.createdAt < t) && n.add(i.id);
  return n;
}
function ZH_(e, t) {
  let n,
    i = !1;
  for (const r of e.history) if (!(r.kind !== "purchase" || r.amount.unitMicros !== t.amount.unitMicros || t.knownIds.has(r.id) || t.claimedIds?.has(r.id) === !0 || t.createdAfter !== void 0 && r.createdAt > 0 && r.createdAt < t.createdAfter)) {
    if (r.status === "succeeded") return {
      state: "succeeded",
      id: r.id
    };
    r.status === "pending" ? i = !0 : r.status === "failed" && (n ??= r.id);
  }
  return n !== void 0 && !i ? {
    state: "failed",
    id: n
  } : {
    state: "pending"
  };
}
var UQh,
  $Qh,
  HQh,
  WQh,
  GQh,
  jQh,
  VQh,
  qQh,
  zQh,
  h5o,
  _2e,
  KQh,
  YQh,
  Kcr,
  j$e = W({
    "unifiedSkuBillingService.js"() {
      "use strict";

      I(), fm(), gn(), Ct(), we(), Mn(), nt(), Xn(), tr(), lo(), $u(), Su(), Wnt(), sE(), fz(), G$e(), wo(), Ul(), vR(), zcr(), GH_(), UQh = "cursor.unifiedSkuBilling.openBuyCredits", $Qh = 2e4, HQh = 5 * 6e4, WQh = 2500, GQh = 30 * 6e4, jQh = 24, VQh = 5, qQh = "unifiedSkuBilling.previousAccountTopUp", zQh = 15e3, h5o = 10 * 6e4, _2e = Zu("unifiedSkuBillingService"), KQh = "prepaidAutoTopUpPaymentMethodRequired", YQh = "prepaidAutoTopUpCardCheckUnavailable", Kcr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this.cursorAuthenticationService = e, this.usageLimitPolicyStatusService = t, this.cursorCredsService = n, this.openerService = i, this.hostService = r, this.logService = s, this.notificationService = o, this.uiOverlayService = a, this._onDidPurchaseCredits = this._register(new be()), this.onDidPurchaseCredits = this._onDidPurchaseCredits.event, this._onDidChangeWeeklyUsageLimitClearing = this._register(new be()), this.onDidChangeWeeklyUsageLimitClearing = this._onDidChangeWeeklyUsageLimitClearing.event, this.weeklyUsageLimitClears = 0, this.weeklyUsageLimitClearEpoch = 0, this.retiredPrepaidClients = new Set(), this.loginEpoch = 0, this.bearerSource = new OQh(() => this.cursorAuthenticationService.dashboardClient(), joo.PREPAID_TOP_UP), this.buyCreditsOpeners = [], this.pendingTopUps = this._register(new We()), this.claimedPurchaseIds = new Set();
          let c = this.cursorAuthenticationService.getCurrentAuthId();
          const l = () => {
            const u = this.cursorAuthenticationService.getCurrentAuthId();
            u !== c && (c = u, this.disposePrepaidClient());
          };
          this.cursorAuthenticationService.addLoginChangedListener(l), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(l), this.disposePrepaidClient();
            }
          }), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this.retirePrepaidClient()));
        }
        getPrepaidClient() {
          if (this.prepaidClient === void 0) {
            const e = {},
              t = this.createPrepaidClient(this.loginEpoch, e);
            e.promise = t, this.prepaidClient = t, t.catch(n => {
              this.prepaidClient === t && (this.prepaidClient = void 0), n instanceof d5o || this.logService.warn(`[unifiedSkuBilling] the wallet client could not be set up: ${n instanceof Error ? n.message : String(n)}`);
            });
          }
          return this.prepaidClient;
        }
        async createPrepaidClient(e, t) {
          const n = await this.bearerSource.credential(),
            i = await import("./workbench.xai-commerce-prepaid.js"),
            r = () => this.loginEpoch === e ? this.bearerSource.token() : Promise.reject(new Error("The account changed; this wallet client is stale")),
            s = XH_(() => this.loginEpoch === e ? this.cursorAuthenticationService.dashboardClient() : Promise.reject(new Error("The account changed; this wallet client is stale")), i),
            o = KH_(await this.createPrepaidEdge(n, r, s), a => Vcr(a, {
              trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
            }), a => this.logService.warn(`[unifiedSkuBilling] refused a ${a} URL from the billing edge that is not plain https`));
          return i.createPrepaidClient({
            edge: zH_(o, a => {
              this.loginEpoch === e && t.promise !== void 0 ? this.handleTopUpReport(a, t.promise) : this.reportPreviousAccountTopUp(a);
            })
          });
        }
        reportPreviousAccountTopUp(e) {
          if (this._store.isDisposed) return;
          const t = VH_(e.kind === "handoff" ? e.amount : e.outcome.amount),
            n = e.kind === "outcome" ? e.outcome.kind : "processing",
            i = n === "succeeded" ? {
              severity: _i.Info,
              message: "Credits added to your previous account",
              toastDescription: `The ${t} purchase you started before the account changed went through on that account.`
            } : n === "failed" ? {
              severity: _i.Warning,
              message: "Purchase didn't go through",
              toastDescription: `The ${t} purchase you started before the account changed was declined. Nothing was charged.`
            } : {
              severity: _i.Info,
              message: "Purchase still processing",
              toastDescription: `The ${t} purchase you started before the account changed is still processing on that account. Its billing settings will show the result.`
            };
          this.logService.info(`[unifiedSkuBilling] a ${t} top-up settled as ${n} after the account changed`), this.notificationService.notify({
            id: qQh,
            ...i,
            toastDurationMs: zQh,
            closeNotificationOnToastDismiss: !0
          });
        }
        async createPrepaidEdge(e, t, n) {
          const {
            createXaiPrepaidEdge: i,
            withCursorOwnedSettings: r
          } = await import("./workbench.xai-commerce-prepaid.js");
          return r(i({
            baseUrl: e.edgeBaseUrl,
            getBearer: t
          }), n);
        }
        handleTopUpReport(e, t) {
          if (e.kind === "handoff") {
            this.followPendingPurchase(e.amount, t);
            return;
          }
          const {
            outcome: n
          } = e;
          switch (n.kind) {
            case "succeeded":
              this.creditsPurchased(n.amount);
              return;
            case "processing":
            case "invoice":
              if (n.kind === "invoice") {
                const i = Vcr(n.invoiceUrl, {
                  trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
                });
                i !== void 0 && this.openerService.open(i, {
                  openExternal: !0
                });
              }
              this.followPendingPurchase(n.amount, t);
              return;
            case "failed":
              t.then(i => i.invalidateWallet().then(() => i.fetchWallet())).catch(() => {});
              return;
          }
        }
        creditsPurchased(e) {
          (this.purchaseSurface ?? this.buyCreditsOpeners.at(-1))?.creditsPurchased?.(e), this._onDidPurchaseCredits.fire({
            amount: e
          }), this.clearWeeklyUsageLimit();
        }
        followPendingPurchase(e, t) {
          const n = this.loginEpoch,
            i = new We(),
            r = () => {
              this.pendingTopUps.delete(i);
            },
            s = Date.now(),
            o = s + GQh;
          let a,
            c = !1,
            l = 0,
            u = 0;
          const h = async () => {
            if (this.loginEpoch !== n) {
              r();
              return;
            }
            if (!c) {
              if (Date.now() > o || l >= jQh) {
                r();
                return;
              }
              c = !0, l += 1;
              try {
                const v = await t;
                await v.invalidateWallet();
                const b = await v.fetchWallet();
                if (u = 0, this.loginEpoch !== n) {
                  r();
                  return;
                }
                a ??= BQh(b, s - h5o);
                const y = ZH_(b, {
                  amount: e,
                  knownIds: a,
                  createdAfter: s - h5o,
                  claimedIds: this.claimedPurchaseIds
                });
                switch (y.state) {
                  case "succeeded":
                    r(), this.claimedPurchaseIds.add(y.id), this.creditsPurchased(e);
                    return;
                  case "failed":
                    r(), this.claimedPurchaseIds.add(y.id);
                    return;
                  default:
                    return;
                }
              } catch {
                u += 1, u >= VQh && r();
              } finally {
                c = !1;
              }
            }
          };
          t.then(v => {
            const b = v.peekWallet();
            a === void 0 && b !== void 0 && (a = BQh(b));
          }, () => {}), i.add(this.hostService.onDidChangeFocus(v => {
            v && h();
          }));
          const p = i.add(new IE());
          let g;
          const f = () => {
            i.isDisposed || (g = qH_(g), p.cancelAndSet(() => {
              this.hostService.hasFocus && h(), f();
            }, g));
          };
          p.cancelAndSet(() => {
            h(), f();
          }, WQh), this.pendingTopUps.add(i);
        }
        get isWeeklyUsageLimitClearing() {
          return this.weeklyUsageLimitClears > 0;
        }
        async clearWeeklyUsageLimit() {
          const e = this.weeklyUsageLimitClearEpoch;
          this.setWeeklyUsageLimitClears(this.weeklyUsageLimitClears + 1);
          try {
            await this.usageLimitPolicyStatusService.refetch(!0), await this.usageLimitPolicyStatusService.refetch(!0);
          } finally {
            this.weeklyUsageLimitClearEpoch === e && this.setWeeklyUsageLimitClears(this.weeklyUsageLimitClears - 1);
          }
        }
        setWeeklyUsageLimitClears(e) {
          const t = this.isWeeklyUsageLimitClearing;
          this.weeklyUsageLimitClears = e, t !== this.isWeeklyUsageLimitClearing && this._onDidChangeWeeklyUsageLimitClearing.fire(this.isWeeklyUsageLimitClearing);
        }
        openBuyCredits(e) {
          const t = this.buyCreditsOpeners.at(-1);
          if (t !== void 0) {
            t.open({
              entrypoint: e?.entrypoint
            }) !== !1 && (this.purchaseSurface = t);
            return;
          }
          this.openBillingDashboard();
        }
        billingDashboardUrl() {
          return `${this.cursorCredsService.getSettingsUrl()}${$Un}`;
        }
        openBillingDashboard() {
          this.openerService.open(this.billingDashboardUrl(), {
            openExternal: !0
          });
        }
        openUnifiedDashboard() {
          this.openerService.open(`${this.cursorCredsService.getWebsiteUrl()}/v2`, {
            openExternal: !0
          });
        }
        openUnifiedPlanPicker() {
          this.openerService.open(`${this.cursorCredsService.getWebsiteUrl()}/v2/billing?openUpgrade=true`, {
            openExternal: !0
          });
        }
        runUpgradeHandOff(e) {
          return aEt({
            cursorAuthService: this.cursorAuthenticationService,
            notificationService: this.notificationService,
            openerService: this.openerService,
            cursorCredsService: this.cursorCredsService,
            uiOverlayService: this.uiOverlayService
          }, e);
        }
        openBillingEdgeUrl(e) {
          const t = Vcr(e, {
            trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
          });
          if (t === void 0) {
            this.logService.warn(`[unifiedSkuBilling] refused to open a billing edge link that is not plain https (${jH_(e)})`);
            return;
          }
          this.openerService.open(t, {
            openExternal: !0
          });
        }
        registerBuyCreditsOpener(e) {
          const t = () => {
            const r = this.buyCreditsOpeners.indexOf(e);
            r !== -1 && this.buyCreditsOpeners.splice(r, 1);
          };
          this.buyCreditsOpeners.push(e);
          let n = !1;
          const i = en(() => {
            n = !0, t(), this.purchaseSurface === e && (this.purchaseSurface = void 0);
          });
          return {
            dispose: () => i.dispose(),
            activate: () => {
              n || (t(), this.buyCreditsOpeners.push(e), this.purchaseSurface = e);
            }
          };
        }
        retirePrepaidClient() {
          const e = this.prepaidClient;
          e !== void 0 && (this.retiredPrepaidClients.add(e), this.prepaidClient = void 0), this.bearerSource.reset();
        }
        disposePrepaidClient() {
          const e = [...this.retiredPrepaidClients];
          this.prepaidClient !== void 0 && e.push(this.prepaidClient), this.retiredPrepaidClients.clear(), this.prepaidClient = void 0, this.loginEpoch += 1, this.bearerSource.reset(), this.pendingTopUps.clear(), this.claimedPurchaseIds.clear(), this.weeklyUsageLimitClearEpoch += 1, this.setWeeklyUsageLimitClears(0);
          for (const t of e) t.then(n => n.dispose(), () => {});
        }
      }, Kcr = re([C(0, Xs), C(1, U0t), C(2, D1), C(3, zs), C(4, ec), C(5, Gn), C(6, pi), C(7, m1)], Kcr), un(_2e, Kcr, 1, 1);
    }
  }),
  G8,
  XQh,
  HUn = W({
    "markdownEditorInput.js"() {
      "use strict";

      I(), Bx(), Si(), we(), Qt(), ga(), Dg(), jl(), Ct(), Wi(), G8 = class extends p0 {
        constructor(e, t, n, i) {
          super(), this._resource = e, this._textFileService = t, this._textModelService = n, this._fileService = i, this._onDidChangeDirty = this._register(new be()), this._onDidChangeContent = this._register(new be()), this._onDidSave = this._register(new be()), this._onWillSave = this._register(new be()), this._disposables = this._register(new We()), this._modelListeners = this._register(new We()), this.onWillSave = this._onWillSave.event, this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeContent = this._onDidChangeContent.event, this.onDidSave = this._onDidSave.event, this._ensureModel().catch(() => {});
        }
        get typeId() {
          return G8.TypeID;
        }
        get editorId() {
          return G8.EditorID;
        }
        get resource() {
          return this._resource;
        }
        getName() {
          return du(this._resource.path);
        }
        getIcon() {
          return Oe.markdown;
        }
        isDirty() {
          return this._textFileService.isDirty(this._resource);
        }
        isModified() {
          return this.isDirty();
        }
        isReadonly() {
          return !!this._model?.isReadonly() || this._fileService.hasCapability(this._resource, 2048);
        }
        isSaving() {
          return !1;
        }
        hasCapability(e) {
          return !1;
        }
        getResource() {
          return this._resource;
        }
        async _ensureModel() {
          return this._model ? this._model : (this._modelResolve || (this._modelResolve = this._textModelService.createModelReference(this._resource).then(e => {
            if (this._store.isDisposed) {
              e.dispose();
              return;
            }
            this._modelRef = e;
            const t = e.object;
            if (!zhh(t)) return;
            const n = t;
            return this._model = n, this._modelListeners.clear(), this._modelListeners.add(n.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._modelListeners.add(n.onDidChangeContent(() => this._onDidChangeContent.fire())), this._modelListeners.add(n.onDidSave(i => this._onDidSave.fire(i))), this._onDidChangeDirty.fire(), n;
          })), this._modelResolve);
        }
        setContent(e) {
          if (this.isReadonly()) return;
          const t = this._model?.textEditorModel;
          if (!t) {
            this._ensureModel().then(() => this.setContent(e)).catch(() => {});
            return;
          }
          t.getValue() !== e && t.pushEditOperations(null, [{
            range: t.getFullModelRange(),
            text: e
          }], () => null);
        }
        getContent() {
          return this._model?.textEditorModel?.getValue() ?? "";
        }
        async resolve() {
          return await this._ensureModel().catch(() => {}), null;
        }
        async save(e, t) {
          return this.isReadonly() ? void 0 : (this._onWillSave.fire(), (await this._textFileService.save(this._resource, t)) ? this : void 0);
        }
        async revert(e, t) {
          await this._textFileService.revert(this._resource, t);
        }
        toJSON() {
          return {
            resource: this._resource.toString()
          };
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: G8.EditorID
            }
          };
        }
        matches(e) {
          return super.matches(e) ? !0 : e instanceof G8 ? e.resource.toString() === this.resource.toString() : !1;
        }
        dispose() {
          this._modelListeners.dispose(), this._disposables.dispose(), this._modelRef?.dispose(), this._modelRef = void 0, this._model = void 0, super.dispose();
        }
      }, G8.TypeID = "workbench.input.markdown", G8.EditorID = "workbench.editor.markdown", G8 = re([C(1, tm), C(2, wc), C(3, Mi)], G8), XQh = class extends Ee {
        constructor() {
          super();
        }
        canSerialize(e) {
          return e instanceof G8;
        }
        serialize(e) {
          if (e instanceof G8) return JSON.stringify(e.toJSON());
        }
        deserialize(e, t) {
          try {
            const n = JSON.parse(t);
            if (n.resource) {
              const i = Ae.parse(n.resource);
              return e.createInstance(G8, i);
            }
          } catch (n) {
            console.error("Error deserializing MarkdownEditorInput:", n);
          }
        }
      };
    }
  }),
  p5o,
  m5o,
  b2e,
  ZQh,
  Ycr = W({
    "mermaidEditorInput.js"() {
      "use strict";

      I(), Si(), Qt(), we(), HUn(), ii(), p5o = "workbench.input.mermaid", m5o = class RPr extends G8 {
        get typeId() {
          return p5o;
        }
        get editorId() {
          return RPr.EditorID;
        }
        getIcon() {
          return Oe.graph;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: RPr.EditorID
            }
          };
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof RPr ? t.resource.toString() === this.resource.toString() : !1;
        }
      }, m5o.EditorID = "workbench.editor.mermaid", b2e = m5o, ZQh = class extends Ee {
        canSerialize(e) {
          return e instanceof b2e;
        }
        serialize(e) {
          if (e instanceof b2e) return JSON.stringify(e.toJSON());
        }
        deserialize(e, t) {
          try {
            const n = JSON.parse(t);
            if (n.resource) return e.createInstance(b2e, Ae.parse(n.resource));
          } catch (n) {
            Vr(n);
          }
        }
      };
    }
  });
function QH_(e) {
  const t = e.path.toLowerCase();
  return t.endsWith(".md") && !t.endsWith(".plan.md");
}
function WUn(e) {
  const t = e.path.toLowerCase();
  return t.endsWith(".mmd") || t.endsWith(".mermaid");
}
function JH_(e) {
  const t = e.path.replace(/\\/g, "/").split("/").filter(Boolean);
  return Xcr.find(n => t.includes(n));
}
function eW_(e, t, n) {
  for (const i of Xcr) {
    const r = Zr(t, i);
    if (P3(e, r)) return !0;
  }
  for (const i of n) for (const r of Xcr) {
    const s = Zr(i, r);
    if (P3(e, s)) return !0;
  }
  return n.length === 0 ? JH_(e) !== void 0 : !1;
}
function QQh(e, t, n) {
  return QH_(e) && !eW_(e, t, n);
}
function tW_(e, t, n) {
  return WUn(e) ? !0 : QQh(e, t, n);
}
var Xcr,
  Zcr = W({
    "markdownEditorEligibility.js"() {
      "use strict";

      I(), Ui(), wF(), Xcr = [".cursor", ".claude", ".codex"];
    }
  }),
  FF,
  JQh,
  g5o,
  eJh,
  Qcr,
  tJh = W({
    "fileUriModePreferenceService.js"() {
      "use strict";

      I(), gn(), Ct(), we(), Qt(), Wi(), Mn(), nt(), Vn(), sd(), FF = {
        MARKDOWN_EDITOR: "markdownEditorModePreferences",
        CSV_TABLE: "csvTableModePreferences"
      }, JQh = {
        CSV_TABLE: "csvTableDefaultMode"
      }, g5o = vn("fileUriModePreferenceService"), eJh = 8, Qcr = class extends Ee {
        constructor(e, t) {
          super(), this._fileService = e, this._storageService = t, this._onDidModeChange = this._register(new be()), this.onDidModeChange = this._onDidModeChange.event, this._markdownPreferences = this._register(Rh(this._storageService, FF.MARKDOWN_EDITOR)), this._csvTablePreferences = this._register(Rh(this._storageService, FF.CSV_TABLE)), this._csvTableDefaultMode = this._register(Rh(this._storageService, JQh.CSV_TABLE)), this._onDidCsvTableDefaultModeChange = this._register(new be()), this.onDidCsvTableDefaultModeChange = this._onDidCsvTableDefaultModeChange.event, this._cleanupLimiter = this._register(new pA(eJh)), this._cleanupStalePreferences();
        }
        getMode(e, t, n) {
          const i = t.toString();
          switch (e) {
            case FF.MARKDOWN_EDITOR:
              {
                const r = this._getPreferences(e)[i];
                if (r !== void 0) return r;
                break;
              }
            case FF.CSV_TABLE:
              {
                const r = this._getPreferences(e)[i];
                if (r !== void 0) return r;
                const s = this._csvTableDefaultMode.get();
                if (s !== null) return s;
                break;
              }
          }
          return n?.defaultWhenUnset;
        }
        getStoredMode(e, t) {
          const n = t.toString();
          switch (e) {
            case FF.MARKDOWN_EDITOR:
              return this._getPreferences(FF.MARKDOWN_EDITOR)[n];
            case FF.CSV_TABLE:
              return this._getPreferences(FF.CSV_TABLE)[n];
          }
        }
        setMode(e, t, n) {
          const i = t.toString();
          switch (e) {
            case FF.MARKDOWN_EDITOR:
              {
                const r = this._getPreferences(e),
                  s = n;
                if (r[i] === s) return;
                this._setPreferences(e, {
                  ...r,
                  [i]: s
                });
                break;
              }
            case FF.CSV_TABLE:
              {
                const r = this._getPreferences(e),
                  s = n,
                  o = r[i] !== s;
                o && this._setPreferences(e, {
                  ...r,
                  [i]: s
                });
                const a = this._csvTableDefaultMode.get();
                if (a !== s && (this._csvTableDefaultMode.set(s, void 0), this._onDidCsvTableDefaultModeChange.fire(s)), !o && a === s) return;
                break;
              }
          }
          this._onDidModeChange.fire({
            key: e,
            uri: t,
            mode: n
          });
        }
        _getPreferences(e) {
          switch (e) {
            case FF.MARKDOWN_EDITOR:
              return this._markdownPreferences.get();
            case FF.CSV_TABLE:
              return this._csvTablePreferences.get();
          }
        }
        _setPreferences(e, t) {
          switch (e) {
            case FF.MARKDOWN_EDITOR:
              this._markdownPreferences.set(t, void 0);
              break;
            case FF.CSV_TABLE:
              this._csvTablePreferences.set(t, void 0);
              break;
          }
        }
        async _cleanupStalePreferences() {
          await this._cleanupStalePreferencesForKey(FF.MARKDOWN_EDITOR), await this._cleanupStalePreferencesForKey(FF.CSV_TABLE);
        }
        async _cleanupStalePreferencesForKey(e) {
          const t = e === FF.MARKDOWN_EDITOR ? this._getPreferences(FF.MARKDOWN_EDITOR) : this._getPreferences(FF.CSV_TABLE),
            n = Object.keys(t);
          if (n.length === 0) return;
          const i = await Promise.all(n.map(o => this._cleanupLimiter.queue(async () => {
              try {
                const a = Ae.parse(o);
                if (await this._fileService.exists(a)) return {
                  uriStr: o,
                  mode: t[o]
                };
              } catch {}
            }))),
            r = {};
          let s = !1;
          for (const [o, a] of n.entries()) {
            const c = i[o];
            c ? r[c.uriStr] = c.mode : s = !0;
          }
          s && (e === FF.MARKDOWN_EDITOR ? this._setPreferences(e, r) : this._setPreferences(e, r));
        }
      }, Qcr = re([C(0, Mi), C(1, _n)], Qcr), un(g5o, Qcr, 1);
    }
  });
function nJh(e) {
  return WUn(e) ? Ez.RICH : Ez.RAW;
}