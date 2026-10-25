function py0(t) {
  const e = t.unitMicros / 1e6;
  try {
    return new Intl.NumberFormat(void 0, {
      style: "currency",
      currency: t.currencyCode
    }).format(e);
  } catch {
    return `${e.toFixed(2)} ${t.currencyCode}`;
  }
}
function my0(t) {
  return t === void 0 ? Vzf : Math.min(t * 2, Kzf);
}
function fy0(t, e) {
  const n = {
    ...t,
    async topUp(i) {
      const r = await t.topUp(i);
      return e({
        kind: "outcome",
        outcome: r
      }), r;
    }
  };
  if (t.startInlineTopUp !== void 0) {
    const i = t.startInlineTopUp.bind(t);
    n.startInlineTopUp = async r => {
      const s = await i(r);
      return e({
        kind: "handoff",
        amount: r.amount,
        handoff: s
      }), s;
    };
  }
  return n;
}
function gy0(t, e, n = () => {}) {
  const i = {
    ...t,
    async getWallet() {
      const r = await t.getWallet(),
        s = r.history.map(o => {
          if (o.invoiceUrl === void 0) return o;
          const a = e(o.invoiceUrl);
          if (a === void 0) {
            n("invoice");
            const {
              invoiceUrl: l,
              ...c
            } = o;
            return c;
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
      const s = await t.topUp(r);
      if (s.kind !== "invoice") return s;
      const o = e(s.invoiceUrl);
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
  if (t.startInlineTopUp !== void 0) {
    const r = t.startInlineTopUp.bind(t);
    i.startInlineTopUp = async s => {
      const o = await r(s);
      if (o.kind !== "redirect") return o;
      const a = e(o.url);
      if (a === void 0) throw n("checkout"), new Error("The hosted checkout URL is not a plain https URL");
      return {
        ...o,
        url: a
      };
    };
  }
  return i;
}
function vy0(t) {
  if (!(t instanceof Ts)) return;
  const e = vL(t),
    n = e?.details?.additionalInfo ?? {},
    i = e?.details?.detail.trim() || void 0,
    r = s => i === void 0 ? {
      kind: "refused",
      code: s
    } : {
      kind: "refused",
      code: s,
      message: i
    };
  switch (t.code) {
    case tr.FailedPrecondition:
      return r(n[tVf] === "true" ? "PAYMENT_METHOD_REQUIRED" : "FAILED_PRECONDITION");
    case tr.NotFound:
      return r("FAILED_PRECONDITION");
    case tr.InvalidArgument:
      return r("INVALID_ARGUMENT");
    case tr.PermissionDenied:
      return r("PERMISSION_DENIED");
    case tr.Unauthenticated:
      return e?.error === ko.UNAUTHORIZED ? r("PERMISSION_DENIED") : void 0;
    case tr.Aborted:
      return n[nVf] === "true" ? r("UNAVAILABLE") : void 0;
    case tr.Unavailable:
    case tr.DeadlineExceeded:
    case tr.Unknown:
      return r("UNAVAILABLE");
    default:
      return;
  }
}
async function qzf(t) {
  try {
    return {
      kind: "ok",
      value: await t()
    };
  } catch (e) {
    const n = vy0(e);
    if (n === void 0) throw e;
    return n;
  }
}
function _y0(t, e) {
  return {
    async readSettings() {
      const n = await t(),
        [i, r] = await Promise.all([n.getUserPrepaidBilling({
          limit: 1
        }), n.getHardLimit({
          personalScope: !0
        })]);
      return e.cursorSettingsFromReads(i, r);
    },
    async setAdditionalUsageLimit(n) {
      const i = e.hardLimitWriteFromLimitCents(n);
      return i.kind === "refused" ? i : qzf(async () => (await (await t()).setHardLimit({
        personalScope: !0,
        ...i.fields
      }), n));
    },
    setAutoTopUpRule(n) {
      return qzf(async () => {
        const i = await t(),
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
function zzf(t, e) {
  const n = new Set();
  for (const i of t.history) i.kind === "purchase" && (e === void 0 || i.createdAt < e) && n.add(i.id);
  return n;
}
function by0(t, e) {
  let n,
    i = !1;
  for (const r of t.history) if (!(r.kind !== "purchase" || r.amount.unitMicros !== e.amount.unitMicros || e.knownIds.has(r.id) || e.claimedIds?.has(r.id) === !0 || e.createdAfter !== void 0 && r.createdAt > 0 && r.createdAt < e.createdAfter)) {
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
var KCl,
  Vzf,
  Kzf,
  Yzf,
  Xzf,
  Qzf,
  Zzf,
  Jzf,
  eVf,
  YCl,
  LG,
  tVf,
  nVf,
  svs,
  LV = L({
    "unifiedSkuBillingService.js"() {
      "use strict";

      E(), Gd(), Xn(), qt(), Ve(), Un(), kt(), Xi(), Gs(), kc(), Mu(), qu(), pG(), s_(), RJ(), CTe(), Rs(), bd(), Yy(), nMi(), Gzf(), KCl = "cursor.unifiedSkuBilling.openBuyCredits", Vzf = 2e4, Kzf = 5 * 6e4, Yzf = 2500, Xzf = 30 * 6e4, Qzf = 24, Zzf = 5, Jzf = "unifiedSkuBilling.previousAccountTopUp", eVf = 15e3, YCl = 10 * 6e4, LG = gl("unifiedSkuBillingService"), tVf = "prepaidAutoTopUpPaymentMethodRequired", nVf = "prepaidAutoTopUpCardCheckUnavailable", svs = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.cursorAuthenticationService = t, this.usageLimitPolicyStatusService = e, this.cursorCredsService = n, this.openerService = i, this.hostService = r, this.logService = s, this.notificationService = o, this.uiOverlayService = a, this._onDidPurchaseCredits = this._register(new Ze()), this.onDidPurchaseCredits = this._onDidPurchaseCredits.event, this._onDidChangeWeeklyUsageLimitClearing = this._register(new Ze()), this.onDidChangeWeeklyUsageLimitClearing = this._onDidChangeWeeklyUsageLimitClearing.event, this.weeklyUsageLimitClears = 0, this.weeklyUsageLimitClearEpoch = 0, this.retiredPrepaidClients = new Set(), this.loginEpoch = 0, this.bearerSource = new Wzf(() => this.cursorAuthenticationService.dashboardClient(), FHa.PREPAID_TOP_UP), this.buyCreditsOpeners = [], this.pendingTopUps = this._register(new Pt()), this.claimedPurchaseIds = new Set();
          let l = this.cursorAuthenticationService.getCurrentAuthId();
          const c = () => {
            const u = this.cursorAuthenticationService.getCurrentAuthId();
            u !== l && (l = u, this.disposePrepaidClient());
          };
          this.cursorAuthenticationService.addLoginChangedListener(c), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(c), this.disposePrepaidClient();
            }
          }), this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(() => this.retirePrepaidClient()));
        }
        getPrepaidClient() {
          if (this.prepaidClient === void 0) {
            const t = {},
              e = this.createPrepaidClient(this.loginEpoch, t);
            t.promise = e, this.prepaidClient = e, e.catch(n => {
              this.prepaidClient === e && (this.prepaidClient = void 0), n instanceof rvs || this.logService.warn(`[unifiedSkuBilling] the wallet client could not be set up: ${n instanceof Error ? n.message : String(n)}`);
            });
          }
          return this.prepaidClient;
        }
        async createPrepaidClient(t, e) {
          const n = await this.bearerSource.credential(),
            i = await import("./workbench.xai-commerce-prepaid.js"),
            r = () => this.loginEpoch === t ? this.bearerSource.token() : Promise.reject(new Error("The account changed; this wallet client is stale")),
            s = _y0(() => this.loginEpoch === t ? this.cursorAuthenticationService.dashboardClient() : Promise.reject(new Error("The account changed; this wallet client is stale")), i),
            o = gy0(await this.createPrepaidEdge(n, r, s), a => evs(a, {
              trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
            }), a => this.logService.warn(`[unifiedSkuBilling] refused a ${a} URL from the billing edge that is not plain https`));
          return i.createPrepaidClient({
            edge: fy0(o, a => {
              this.loginEpoch === t && e.promise !== void 0 ? this.handleTopUpReport(a, e.promise) : this.reportPreviousAccountTopUp(a);
            })
          });
        }
        reportPreviousAccountTopUp(t) {
          if (this._store.isDisposed) return;
          const e = py0(t.kind === "handoff" ? t.amount : t.outcome.amount),
            n = t.kind === "outcome" ? t.outcome.kind : "processing",
            i = n === "succeeded" ? {
              severity: ii.Info,
              message: "Credits added to your previous account",
              toastDescription: `The ${e} purchase you started before the account changed went through on that account.`
            } : n === "failed" ? {
              severity: ii.Warning,
              message: "Purchase didn't go through",
              toastDescription: `The ${e} purchase you started before the account changed was declined. Nothing was charged.`
            } : {
              severity: ii.Info,
              message: "Purchase still processing",
              toastDescription: `The ${e} purchase you started before the account changed is still processing on that account. Its billing settings will show the result.`
            };
          this.logService.info(`[unifiedSkuBilling] a ${e} top-up settled as ${n} after the account changed`), this.notificationService.notify({
            id: Jzf,
            ...i,
            toastDurationMs: eVf,
            closeNotificationOnToastDismiss: !0
          });
        }
        async createPrepaidEdge(t, e, n) {
          const {
            createXaiPrepaidEdge: i,
            withCursorOwnedSettings: r
          } = await import("./workbench.xai-commerce-prepaid.js");
          return r(i({
            baseUrl: t.edgeBaseUrl,
            getBearer: e
          }), n);
        }
        handleTopUpReport(t, e) {
          if (t.kind === "handoff") {
            this.followPendingPurchase(t.amount, e);
            return;
          }
          const {
            outcome: n
          } = t;
          switch (n.kind) {
            case "succeeded":
              this.creditsPurchased(n.amount);
              return;
            case "processing":
            case "invoice":
              if (n.kind === "invoice") {
                const i = evs(n.invoiceUrl, {
                  trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
                });
                i !== void 0 && this.openerService.open(i, {
                  openExternal: !0
                });
              }
              this.followPendingPurchase(n.amount, e);
              return;
            case "failed":
              e.then(i => i.invalidateWallet().then(() => i.fetchWallet())).catch(() => {});
              return;
          }
        }
        creditsPurchased(t) {
          (this.purchaseSurface ?? this.buyCreditsOpeners.at(-1))?.creditsPurchased?.(t), this._onDidPurchaseCredits.fire({
            amount: t
          }), this.clearWeeklyUsageLimit();
        }
        followPendingPurchase(t, e) {
          const n = this.loginEpoch,
            i = new Pt(),
            r = () => {
              this.pendingTopUps.delete(i);
            },
            s = Date.now(),
            o = s + Xzf;
          let a,
            l = !1,
            c = 0,
            u = 0;
          const d = async () => {
            if (this.loginEpoch !== n) {
              r();
              return;
            }
            if (!l) {
              if (Date.now() > o || c >= Qzf) {
                r();
                return;
              }
              l = !0, c += 1;
              try {
                const g = await e;
                await g.invalidateWallet();
                const _ = await g.fetchWallet();
                if (u = 0, this.loginEpoch !== n) {
                  r();
                  return;
                }
                a ??= zzf(_, s - YCl);
                const b = by0(_, {
                  amount: t,
                  knownIds: a,
                  createdAfter: s - YCl,
                  claimedIds: this.claimedPurchaseIds
                });
                switch (b.state) {
                  case "succeeded":
                    r(), this.claimedPurchaseIds.add(b.id), this.creditsPurchased(t);
                    return;
                  case "failed":
                    r(), this.claimedPurchaseIds.add(b.id);
                    return;
                  default:
                    return;
                }
              } catch {
                u += 1, u >= Zzf && r();
              } finally {
                l = !1;
              }
            }
          };
          e.then(g => {
            const _ = g.peekWallet();
            a === void 0 && _ !== void 0 && (a = zzf(_));
          }, () => {}), i.add(this.hostService.onDidChangeFocus(g => {
            g && d();
          }));
          const h = i.add(new ZE());
          let p;
          const f = () => {
            i.isDisposed || (p = my0(p), h.cancelAndSet(() => {
              this.hostService.hasFocus && d(), f();
            }, p));
          };
          h.cancelAndSet(() => {
            d(), f();
          }, Yzf), this.pendingTopUps.add(i);
        }
        get isWeeklyUsageLimitClearing() {
          return this.weeklyUsageLimitClears > 0;
        }
        async clearWeeklyUsageLimit() {
          const t = this.weeklyUsageLimitClearEpoch;
          this.setWeeklyUsageLimitClears(this.weeklyUsageLimitClears + 1);
          try {
            await this.usageLimitPolicyStatusService.refetch(!0), await this.usageLimitPolicyStatusService.refetch(!0);
          } finally {
            this.weeklyUsageLimitClearEpoch === t && this.setWeeklyUsageLimitClears(this.weeklyUsageLimitClears - 1);
          }
        }
        setWeeklyUsageLimitClears(t) {
          const e = this.isWeeklyUsageLimitClearing;
          this.weeklyUsageLimitClears = t, e !== this.isWeeklyUsageLimitClearing && this._onDidChangeWeeklyUsageLimitClearing.fire(this.isWeeklyUsageLimitClearing);
        }
        openBuyCredits(t) {
          const e = this.buyCreditsOpeners.at(-1);
          if (e !== void 0) {
            e.open({
              entrypoint: t?.entrypoint
            }) !== !1 && (this.purchaseSurface = e);
            return;
          }
          this.openBillingDashboard();
        }
        billingDashboardUrl() {
          return `${this.cursorCredsService.getSettingsUrl()}${tMi}`;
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
        runUpgradeHandOff(t) {
          return iXt({
            cursorAuthService: this.cursorAuthenticationService,
            notificationService: this.notificationService,
            openerService: this.openerService,
            cursorCredsService: this.cursorCredsService,
            uiOverlayService: this.uiOverlayService
          }, t);
        }
        openBillingEdgeUrl(t) {
          const e = evs(t, {
            trustedWebsiteUrl: this.cursorCredsService.getWebsiteUrl()
          });
          if (e === void 0) {
            this.logService.warn(`[unifiedSkuBilling] refused to open a billing edge link that is not plain https (${hy0(t)})`);
            return;
          }
          this.openerService.open(e, {
            openExternal: !0
          });
        }
        registerBuyCreditsOpener(t) {
          const e = () => {
            const r = this.buyCreditsOpeners.indexOf(t);
            r !== -1 && this.buyCreditsOpeners.splice(r, 1);
          };
          this.buyCreditsOpeners.push(t);
          let n = !1;
          const i = On(() => {
            n = !0, e(), this.purchaseSurface === t && (this.purchaseSurface = void 0);
          });
          return {
            dispose: () => i.dispose(),
            activate: () => {
              n || (e(), this.buyCreditsOpeners.push(t), this.purchaseSurface = t);
            }
          };
        }
        retirePrepaidClient() {
          const t = this.prepaidClient;
          t !== void 0 && (this.retiredPrepaidClients.add(t), this.prepaidClient = void 0), this.bearerSource.reset();
        }
        disposePrepaidClient() {
          const t = [...this.retiredPrepaidClients];
          this.prepaidClient !== void 0 && t.push(this.prepaidClient), this.retiredPrepaidClients.clear(), this.prepaidClient = void 0, this.loginEpoch += 1, this.bearerSource.reset(), this.pendingTopUps.clear(), this.claimedPurchaseIds.clear(), this.weeklyUsageLimitClearEpoch += 1, this.setWeeklyUsageLimitClears(0);
          for (const e of t) e.then(n => n.dispose(), () => {});
        }
      }, svs = Ae([F(0, ts), F(1, v$), F(2, Fv), F(3, oc), F(4, Ec), F(5, Ni), F(6, $r), F(7, Y_)], svs), Cn(LG, svs, 1, 1);
    }
  }),
  OG,
  iVf,
  rMn = L({
    "markdownEditorInput.js"() {
      "use strict";

      E(), BO(), vs(), Ve(), Sn(), Gl(), y_(), Pm(), qt(), fs(), OG = class extends MA {
        constructor(t, e, n, i) {
          super(), this._resource = t, this._textFileService = e, this._textModelService = n, this._fileService = i, this._onDidChangeDirty = this._register(new Ze()), this._onDidChangeContent = this._register(new Ze()), this._onDidSave = this._register(new Ze()), this._onWillSave = this._register(new Ze()), this._disposables = this._register(new Pt()), this._modelListeners = this._register(new Pt()), this.onWillSave = this._onWillSave.event, this.onDidChangeDirty = this._onDidChangeDirty.event, this.onDidChangeContent = this._onDidChangeContent.event, this.onDidSave = this._onDidSave.event, this._ensureModel().catch(() => {});
        }
        get typeId() {
          return OG.TypeID;
        }
        get editorId() {
          return OG.EditorID;
        }
        get resource() {
          return this._resource;
        }
        getName() {
          return Yu(this._resource.path);
        }
        getIcon() {
          return yt.markdown;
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
        hasCapability(t) {
          return !1;
        }
        getResource() {
          return this._resource;
        }
        async _ensureModel() {
          return this._model ? this._model : (this._modelResolve || (this._modelResolve = this._textModelService.createModelReference(this._resource).then(t => {
            if (this._store.isDisposed) {
              t.dispose();
              return;
            }
            this._modelRef = t;
            const e = t.object;
            if (!Wxn(e)) return;
            const n = e;
            return this._model = n, this._modelListeners.clear(), this._modelListeners.add(n.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._modelListeners.add(n.onDidChangeContent(() => this._onDidChangeContent.fire())), this._modelListeners.add(n.onDidSave(i => this._onDidSave.fire(i))), this._onDidChangeDirty.fire(), n;
          })), this._modelResolve);
        }
        setContent(t) {
          if (this.isReadonly()) return;
          const e = this._model?.textEditorModel;
          if (!e) {
            this._ensureModel().then(() => this.setContent(t)).catch(() => {});
            return;
          }
          e.getValue() !== t && e.pushEditOperations(null, [{
            range: e.getFullModelRange(),
            text: t
          }], () => null);
        }
        getContent() {
          return this._model?.textEditorModel?.getValue() ?? "";
        }
        async resolve() {
          return await this._ensureModel().catch(() => {}), null;
        }
        async save(t, e) {
          return this.isReadonly() ? void 0 : (this._onWillSave.fire(), (await this._textFileService.save(this._resource, e)) ? this : void 0);
        }
        async revert(t, e) {
          await this._textFileService.revert(this._resource, e);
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
              override: OG.EditorID
            }
          };
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof OG ? t.resource.toString() === this.resource.toString() : !1;
        }
        dispose() {
          this._modelListeners.dispose(), this._disposables.dispose(), this._modelRef?.dispose(), this._modelRef = void 0, this._model = void 0, super.dispose();
        }
      }, OG.TypeID = "workbench.input.markdown", OG.EditorID = "workbench.editor.markdown", OG = Ae([F(1, lv), F(2, zh), F(3, Vr)], OG), iVf = class extends at {
        constructor() {
          super();
        }
        canSerialize(t) {
          return t instanceof OG;
        }
        serialize(t) {
          if (t instanceof OG) return JSON.stringify(t.toJSON());
        }
        deserialize(t, e) {
          try {
            const n = JSON.parse(e);
            if (n.resource) {
              const i = st.parse(n.resource);
              return t.createInstance(OG, i);
            }
          } catch (n) {
            console.error("Error deserializing MarkdownEditorInput:", n);
          }
        }
      };
    }
  }),
  XCl,
  QCl,
  yVe,
  rVf,
  ovs = L({
    "mermaidEditorInput.js"() {
      "use strict";

      E(), vs(), Sn(), Ve(), rMn(), bi(), XCl = "workbench.input.mermaid", QCl = class Eso extends OG {
        get typeId() {
          return XCl;
        }
        get editorId() {
          return Eso.EditorID;
        }
        getIcon() {
          return yt.graph;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: Eso.EditorID
            }
          };
        }
        matches(e) {
          return super.matches(e) ? !0 : e instanceof Eso ? e.resource.toString() === this.resource.toString() : !1;
        }
      }, QCl.EditorID = "workbench.editor.mermaid", yVe = QCl, rVf = class extends at {
        canSerialize(t) {
          return t instanceof yVe;
        }
        serialize(t) {
          if (t instanceof yVe) return JSON.stringify(t.toJSON());
        }
        deserialize(t, e) {
          try {
            const n = JSON.parse(e);
            if (n.resource) return t.createInstance(yVe, st.parse(n.resource));
          } catch (n) {
            Sr(n);
          }
        }
      };
    }
  });
function yy0(t) {
  const e = t.path.toLowerCase();
  return e.endsWith(".md") && !e.endsWith(".plan.md");
}
function rXt(t) {
  const e = t.path.toLowerCase();
  return e.endsWith(".mmd") || e.endsWith(".mermaid");
}
function Sy0(t) {
  const e = t.path.replace(/\\/g, "/").split("/").filter(Boolean);
  return avs.find(n => e.includes(n));
}
function ky0(t, e, n) {
  for (const i of avs) {
    const r = js(e, i);
    if (t2(t, r)) return !0;
  }
  for (const i of n) for (const r of avs) {
    const s = js(i, r);
    if (t2(t, s)) return !0;
  }
  return n.length === 0 ? Sy0(t) !== void 0 : !1;
}
function sVf(t, e, n) {
  return yy0(t) && !ky0(t, e, n);
}
function wy0(t, e, n) {
  return rXt(t) ? !0 : sVf(t, e, n);
}
function ZCl(t) {
  return t.path.toLowerCase().endsWith(".md") && !hX(t);
}
function Cy0(t) {
  return ZCl(t) || rXt(t);
}
var avs,
  sXt = L({
    "markdownEditorEligibility.js"() {
      "use strict";

      E(), Rr(), BB(), avs = [".cursor", ".claude", ".codex"];
    }
  }),
  KD,
  oVf,
  iMi,
  aVf,
  lvs,
  rMi = L({
    "fileUriModePreferenceService.js"() {
      "use strict";

      E(), Xn(), qt(), Ve(), Sn(), fs(), Un(), kt(), er(), wu(), KD = {
        MARKDOWN_EDITOR: "markdownEditorModePreferences",
        CSV_TABLE: "csvTableModePreferences"
      }, oVf = {
        CSV_TABLE: "csvTableDefaultMode"
      }, iMi = Qn("fileUriModePreferenceService"), aVf = 8, lvs = class extends at {
        constructor(t, e) {
          super(), this._fileService = t, this._storageService = e, this._onDidModeChange = this._register(new Ze()), this.onDidModeChange = this._onDidModeChange.event, this._markdownPreferences = this._register(tp(this._storageService, KD.MARKDOWN_EDITOR)), this._csvTablePreferences = this._register(tp(this._storageService, KD.CSV_TABLE)), this._csvTableDefaultMode = this._register(tp(this._storageService, oVf.CSV_TABLE)), this._onDidCsvTableDefaultModeChange = this._register(new Ze()), this.onDidCsvTableDefaultModeChange = this._onDidCsvTableDefaultModeChange.event, this._cleanupLimiter = this._register(new Rx(aVf)), this._cleanupStalePreferences();
        }
        getMode(t, e, n) {
          const i = e.toString();
          switch (t) {
            case KD.MARKDOWN_EDITOR:
              {
                const r = this._getPreferences(t)[i];
                if (r !== void 0) return r;
                break;
              }
            case KD.CSV_TABLE:
              {
                const r = this._getPreferences(t)[i];
                if (r !== void 0) return r;
                const s = this._csvTableDefaultMode.get();
                if (s !== null) return s;
                break;
              }
          }
          return n?.defaultWhenUnset;
        }
        getStoredMode(t, e) {
          const n = e.toString();
          switch (t) {
            case KD.MARKDOWN_EDITOR:
              return this._getPreferences(KD.MARKDOWN_EDITOR)[n];
            case KD.CSV_TABLE:
              return this._getPreferences(KD.CSV_TABLE)[n];
          }
        }
        setMode(t, e, n) {
          const i = e.toString();
          switch (t) {
            case KD.MARKDOWN_EDITOR:
              {
                const r = this._getPreferences(t),
                  s = n;
                if (r[i] === s) return;
                this._setPreferences(t, {
                  ...r,
                  [i]: s
                });
                break;
              }
            case KD.CSV_TABLE:
              {
                const r = this._getPreferences(t),
                  s = n,
                  o = r[i] !== s;
                o && this._setPreferences(t, {
                  ...r,
                  [i]: s
                });
                const a = this._csvTableDefaultMode.get();
                if (a !== s && (this._csvTableDefaultMode.set(s, void 0), this._onDidCsvTableDefaultModeChange.fire(s)), !o && a === s) return;
                break;
              }
          }
          this._onDidModeChange.fire({
            key: t,
            uri: e,
            mode: n
          });
        }
        _getPreferences(t) {
          switch (t) {
            case KD.MARKDOWN_EDITOR:
              return this._markdownPreferences.get();
            case KD.CSV_TABLE:
              return this._csvTablePreferences.get();
          }
        }
        _setPreferences(t, e) {
          switch (t) {
            case KD.MARKDOWN_EDITOR:
              this._markdownPreferences.set(e, void 0);
              break;
            case KD.CSV_TABLE:
              this._csvTablePreferences.set(e, void 0);
              break;
          }
        }
        async _cleanupStalePreferences() {
          await this._cleanupStalePreferencesForKey(KD.MARKDOWN_EDITOR), await this._cleanupStalePreferencesForKey(KD.CSV_TABLE);
        }
        async _cleanupStalePreferencesForKey(t) {
          const e = t === KD.MARKDOWN_EDITOR ? this._getPreferences(KD.MARKDOWN_EDITOR) : this._getPreferences(KD.CSV_TABLE),
            n = Object.keys(e);
          if (n.length === 0) return;
          const i = await Promise.all(n.map(o => this._cleanupLimiter.queue(async () => {
              try {
                const a = st.parse(o);
                if (await this._fileService.exists(a)) return {
                  uriStr: o,
                  mode: e[o]
                };
              } catch {}
            }))),
            r = {};
          let s = !1;
          for (const [o, a] of n.entries()) {
            const l = i[o];
            l ? r[l.uriStr] = l.mode : s = !0;
          }
          s && (t === KD.MARKDOWN_EDITOR ? this._setPreferences(t, r) : this._setPreferences(t, r));
        }
      }, lvs = Ae([F(0, Vr), F(1, yi)], lvs), Cn(iMi, lvs, 1);
    }
  });
function lVf(t) {
  return rXt(t) ? D2.RICH : D2.RAW;
}