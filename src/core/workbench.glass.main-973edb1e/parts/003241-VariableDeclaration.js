var XGs,
  XGi,
  Eab,
  Iab,
  xab,
  QGi,
  _5c,
  Aab,
  Rab,
  Pab,
  Mab,
  mpt,
  b5c = L({
    "inAppAdController.js"() {
      "use strict";

      E(), Ns(), ba(), Ve(), qt(), ym(), Qke(), Vi(), kt(), Ja(), er(), zp(), wr(), zv(), Lk(), Ss(), Xi(), j1(), bs(), ao(), mI(), DoE(), OoE(), FoE(), d5c(), v5c(), uOl(), hab(), XGs = null, XGi = null, Eab = 6e5, Iab = 864e5, xab = "glass_local_review_first_bugbot_cta", QGi = "first_commit_review_cta", _5c = "bugbot_github_pr_cta", Aab = "glass_post_review_bugbot_cta", Rab = "connect_source_control_cta", Pab = "connect_github_source_control_cta", Mab = "connect_gitlab_source_control_cta", mpt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          if (super(), this.serverConfigService = t, this.instantiationService = e, this.contextKeyService = n, this.gitContextService = i, this.workspaceContextService = r, this.uriIdentityService = s, this.experimentService = o, this.reactiveStorageService = a, this.storageService = l, this.workbenchEnvironmentService = c, this.analyticsService = u, this.logService = d, this.backgroundComposerService = h, this._onAdReady = this._register(new Ze()), this.onAdReady = this._onAdReady.event, this._onAdDismissed = this._register(new Ze()), this.onAdDismissed = this._onAdDismissed.event, this._currentAd = null, this._isCurrentAdDevOverride = !1, this._commitReviewCtaRefreshState = {
            kind: "idle"
          }, Rl.localMode) return;
          this._register(t.onDidRefreshServerConfig(() => {
            this._maybeShowAd();
          })), this._register(QEt.onTriggerAd(() => {
            t.forceRefreshServerConfig({
              inAppAdTrigger: wyt.FIND_ISSUES
            }).then(() => void this._maybeShowAd(_5c));
          })), this._register(QEt.onPreviewAd(f => {
            this._showPreviewAd(f);
          })), this._register(QEt.onRequestUserInitiatedAd(f => {
            this._handleUserInitiatedAdRequest(f);
          })), this._register(i.onDidGitPush(() => {
            t.cachedServerConfig.bugbotConfig?.bugbotPlanEnabled === !1 && t.forceRefreshServerConfig({
              inAppAdTrigger: wyt.GIT_PUSH
            }).then(() => void this._maybeShowAd("bugbot_git_push_cta"));
          })), this.workbenchEnvironmentService.isGlass !== !0 && this._register(i.onDidGitCommit(f => {
            this._handleLocalCommit({
              commitRootFsPath: f,
              workspaceId: this.workspaceContextService.getWorkspace().id
            });
          }));
          const p = () => {
            const f = this._getPendingPostCommitReviewTarget(),
              g = this.serverConfigService.cachedServerConfig.currentInAppAd?.id;
            if (f !== void 0 && g !== void 0 && XEe(g)) {
              this._maybeShowAd(QGi, f);
              return;
            }
            this._maybeShowAd();
          };
          Ut.addEventListener("focus", p), this._register({
            dispose: () => Ut.removeEventListener("focus", p)
          }), queueMicrotask(() => {
            this._store.isDisposed || this._maybeShowAd();
          });
        }
        get currentAd() {
          return this._currentAd;
        }
        get isCurrentAdDevOverride() {
          return this._isCurrentAdDevOverride;
        }
        dismiss() {
          this._currentAd = null, this._isCurrentAdDevOverride = !1, this._onAdDismissed.fire(), lhs.setVisible(!1);
        }
        _getPendingPostCommitReviewTarget() {
          return this._pendingPostCommitReviewTarget !== void 0 && this._pendingPostCommitReviewTargetSetAt !== void 0 && Date.now() - this._pendingPostCommitReviewTargetSetAt > mpt._PENDING_POST_COMMIT_REVIEW_TARGET_TTL_MS && (this.logService.debug(`[InAppAd] pending post-commit review target expired: root=${this._pendingPostCommitReviewTarget.commitRootFsPath} workspaceId=${this._pendingPostCommitReviewTarget.workspaceId}`), this._pendingPostCommitReviewTarget = void 0, this._pendingPostCommitReviewTargetSetAt = void 0), this._pendingPostCommitReviewTarget;
        }
        async _handleUserInitiatedAdRequest(t) {
          const e = mpt._USER_INITIATED_AD_BY_TRIGGER.get(t);
          if (e === void 0) {
            this.logService.warn(`[InAppAd] no user-initiated ad registered for trigger=${t}`);
            return;
          }
          try {
            const n = await this.serverConfigService.forceRefreshServerConfig({
              inAppAdTrigger: t,
              rethrow: !0,
              skipCacheUpdate: !0
            });
            if (n === void 0 || n.id !== e.adId || n.analyticsVariant !== e.analyticsVariant) {
              this.logService.warn(`[InAppAd] user-initiated trigger=${t} did not return the expected ad: got=${n?.id} variant=${n?.analyticsVariant}`);
              return;
            }
            this._showUserInitiatedAd(n);
          } catch (n) {
            this.logService.error(`[InAppAd] failed to fetch user-initiated ad for trigger=${t}`, n);
          }
        }
        _showUserInitiatedAd(t) {
          const e = this.workbenchEnvironmentService.isGlass === !0 ? Qtt.GLASS : Qtt.EDITOR;
          wab(t, e) && this._showAd(t, !1, {
            persistShow: !1
          });
        }
        _showPreviewAd(t) {
          if (!XEe(t.id)) {
            this._showAd(t, !0);
            return;
          }
          const e = this._getPendingPostCommitReviewTarget() ?? this._getSingleWorkspaceReviewTarget();
          if (e === void 0) {
            this.logService.warn("[InAppAd] first commit review CTA preview requires a single open workspace folder");
            return;
          }
          const n = this.workspaceContextService.getWorkspace(),
            i = cOl({
              target: e,
              currentWorkspaceId: n.id,
              folders: n.folders,
              extUri: this.uriIdentityService.extUri
            });
          if (i.kind === "unresolved") {
            this.logService.warn(`[InAppAd] first commit review CTA preview target is invalid: ${i.reason}`);
            return;
          }
          const r = Tab(t, {
            commitRootFsPath: i.rootUri.fsPath,
            workspaceId: n.id
          });
          if (r === void 0) {
            this.logService.warn("[InAppAd] first commit review CTA preview is missing its review command button");
            return;
          }
          this._showAd(r, !0);
        }
        _getSingleWorkspaceReviewTarget() {
          const t = this.workspaceContextService.getWorkspace();
          if (t.folders.length === 1) return {
            commitRootFsPath: t.folders[0].uri.fsPath,
            workspaceId: t.id
          };
        }
        async _handleLocalCommit(t) {
          this.logService.debug(`[InAppAd] local commit detected: root=${t.commitRootFsPath} workspaceId=${t.workspaceId}`), this._pendingPostCommitReviewTarget = t, this._pendingPostCommitReviewTargetSetAt = Date.now();
          const e = this.experimentService.checkFeatureGate(xab, {
              disableExposureLog: !0
            }),
            n = this._commitReviewCtaRefreshState;
          if (n.kind === "in_flight") return;
          if (n.kind === "completed" && n.gateEnabled === e) {
            if (e) {
              const r = this._getPendingPostCommitReviewTarget() ?? t;
              await this._maybeShowAd(QGi, r);
            }
            return;
          }
          const i = {
            kind: "in_flight",
            gateEnabled: e
          };
          this._commitReviewCtaRefreshState = i;
          try {
            const r = await this.serverConfigService.forceRefreshServerConfig({
              inAppAdTrigger: wyt.COMMIT,
              rethrow: !0
            });
            this._commitReviewCtaRefreshState === i && (this._commitReviewCtaRefreshState = !e || r !== void 0 && XEe(r.id) ? {
              kind: "completed",
              gateEnabled: e
            } : {
              kind: "idle"
            });
            const s = this._getPendingPostCommitReviewTarget() ?? t;
            await this._maybeShowAd(QGi, s);
          } catch {
            this._commitReviewCtaRefreshState === i && (this._commitReviewCtaRefreshState = {
              kind: "idle"
            });
          }
        }
        dispose() {
          this._currentAd !== null && (this._currentAd = null, this._isCurrentAdDevOverride = !1, lhs.setVisible(!1)), super.dispose();
        }
        _isWithinQuietPeriod() {
          if (XGi === null) return !1;
          const t = this.experimentService.getDynamicConfigParam("in_app_ads_quiet_period_config", "quiet_period_ms", {
            disableExposureLog: !0
          }) ?? Eab;
          return t <= 0 ? !1 : Date.now() - XGi < t;
        }
        _isWithinFirstLaunchQuietPeriod() {
          const t = this.experimentService.getDynamicConfigParam("in_app_ads_quiet_period_config", "first_launch_quiet_period_ms", {
            disableExposureLog: !0
          }) ?? Iab;
          if (t <= 0) return !1;
          const e = this.storageService.get(B2r, -1);
          if (!e) return !1;
          const n = new Date(e).getTime();
          return Number.isNaN(n) ? !1 : Date.now() - n < t;
        }
        _showAd(t, e, n) {
          this._currentAd = t, this._isCurrentAdDevOverride = e, this._onAdReady.fire(t), lhs.setVisible(!0), (n?.persistShow ?? !e) && (XGi = Date.now(), LoE(this.instantiationService, t.id, t.analyticsVariant));
        }
        _getConnectSourceControlAdArgs(t) {
          for (const e of t.buttons) if (e.action?.case === "clientAction" && e.action.value.commandId === "cursor.connectSourceControlFromInAppAd") {
            const {
              remoteUrl: n,
              provider: i
            } = e.action.value.args ?? {};
            return {
              remoteUrl: n,
              provider: i
            };
          }
        }
        async _shouldShowConnectSourceControlAd(t) {
          const e = this.backgroundComposerService.getAvailableRemotes().preferred;
          if (e === void 0) return !1;
          const n = this._getConnectSourceControlAdArgs(t);
          if (n?.remoteUrl !== void 0) {
            const i = k8n(e.url),
              r = k8n(n.remoteUrl);
            if (i !== r) return !1;
          }
          if (n?.provider !== void 0) {
            const i = c5c(e.url),
              r = n.provider === "gitlab" ? WAe.GITLAB : WAe.GITHUB;
            if (i !== r) return !1;
          }
          if (this.experimentService.checkFeatureGate(u5c, {
            disableExposureLog: !0
          })) return (await this.serverConfigService.getScmConnectAdConnectionState(e.url)) === "not_connected";
          try {
            return !(await this.backgroundComposerService.hasGithubAccess({
              poll: !1,
              selectedRemote: e,
              skipCache: !0
            })).hasAccess;
          } catch {
            return !1;
          }
        }
        _trackReviewCtaSuppressed(t, e, n) {
          if (!XEe(t) && !w8n(t)) return;
          const i = this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor";
          this.logService.debug(`[InAppAd] review CTA suppressed: ad=${t} reason=${e} surface=${i} triggerInitiated=${n}`), this.analyticsService.trackEvent("in_app_ad.review_cta_suppressed", {
            adId: t,
            reason: e,
            surface: i,
            triggerInitiated: n
          });
        }
        _trackReviewCtaShown(t, e) {
          !XEe(t.id) && !w8n(t.id) || this.analyticsService.trackEvent("in_app_ad.review_cta_shown", {
            adId: t.id,
            variant: t.analyticsVariant,
            surface: this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor",
            triggerInitiated: e
          });
        }
        async _maybeShowAd(t, e) {
          const n = t !== void 0,
            r = this.serverConfigService.cachedServerConfig.currentInAppAd;
          if (!r) return;
          const s = PoE(this.contextKeyService, this.experimentService, r.id),
            o = e ?? this._getPendingPostCommitReviewTarget() ?? (s && XEe(r.id) ? this._getSingleWorkspaceReviewTarget() : void 0),
            a = n || XEe(r.id) && o !== void 0;
          if (!Ut.document.hasFocus()) {
            a && this._trackReviewCtaSuppressed(r.id, "no_focus", a);
            return;
          }
          if (!(t === void 0 || r.id === t || XEe(t) && XEe(r.id) || w8n(t) && w8n(r.id))) {
            this.logService.debug(`[InAppAd] trigger filter mismatch: wanted=${t} got=${r.id}`), t !== void 0 && (XEe(t) || w8n(t)) && this.analyticsService.trackEvent("in_app_ad.review_cta_trigger_mismatch", {
              wantedAdId: t,
              gotAdId: r.id,
              surface: this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor"
            });
            return;
          }
          const c = this.workbenchEnvironmentService.isGlass === !0 ? Qtt.GLASS : Qtt.EDITOR;
          if (!wab(r, c)) {
            this._trackReviewCtaSuppressed(r.id, "wrong_surface", a);
            return;
          }
          let u = r;
          if (XEe(r.id)) {
            const d = this.workspaceContextService.getWorkspace(),
              h = cOl({
                target: o,
                currentWorkspaceId: d.id,
                folders: d.folders,
                extUri: this.uriIdentityService.extUri
              });
            if (h.kind === "unresolved") {
              this._trackReviewCtaSuppressed(r.id, h.reason, a);
              return;
            }
            const p = Tab(r, {
              commitRootFsPath: h.rootUri.fsPath,
              workspaceId: d.id
            });
            if (p === void 0) {
              this.logService.warn("[InAppAd] first commit review CTA is missing its review command button"), this._trackReviewCtaSuppressed(r.id, "missing_bound_args", a);
              return;
            }
            u = p;
          }
          if (!s) {
            if (this.storageService.get(k$e, -1, "true") === "true") {
              this._trackReviewCtaSuppressed(r.id, "onboarding", a);
              return;
            }
            if (XGs === r.id) {
              this._trackReviewCtaSuppressed(r.id, "already_shown_in_session", a);
              return;
            }
            if (!n && this._isWithinFirstLaunchQuietPeriod()) {
              this._trackReviewCtaSuppressed(r.id, "first_launch_quiet_period", a);
              return;
            }
            if (!n && this._isWithinQuietPeriod()) {
              this._trackReviewCtaSuppressed(r.id, "quiet_period", a);
              return;
            }
            if (!MoE(r, this.storageService)) {
              this._trackReviewCtaSuppressed(r.id, "client_side_gate", a);
              return;
            }
            if (BoE(r.id) && !(await this._shouldShowConnectSourceControlAd(r))) {
              this.logService.debug("[InAppAd] connect source control CTA suppressed: already connected or no current remote");
              return;
            }
            if (XGs = r.id, await NoE(this.instantiationService, r.id)) {
              this._trackReviewCtaSuppressed(r.id, "already_seen", a);
              return;
            }
          }
          XEe(r.id) && (this._pendingPostCommitReviewTarget = void 0, this._pendingPostCommitReviewTargetSetAt = void 0), (XEe(u.id) || w8n(u.id)) && (this.logService.debug(`[InAppAd] showing review CTA: ad=${u.id} variant=${u.analyticsVariant} triggerInitiated=${a} postCommitTarget=${o !== void 0}`), s || this._trackReviewCtaShown(u, a)), this._showAd(u, s);
        }
      }, mpt._PENDING_POST_COMMIT_REVIEW_TARGET_TTL_MS = 300 * 1e3, mpt._USER_INITIATED_AD_BY_TRIGGER = new Map([[wyt.IOS_DOWNLOAD_MENU, {
        adId: uab,
        analyticsVariant: dab
      }]]), mpt = Ae([F(0, Fy), F(1, _n), F(2, Dr), F(3, ob), F(4, kr), F(5, rh), F(6, Pr), F(7, ia), F(8, yi), F(9, cs), F(10, Zr), F(11, Ni), F(12, XS)], mpt);
    }
  });
function QGs(t) {
  return !!t?.trim();
}
function Dab(t) {
  if (t in yt) return yt[t];
}
var Nab = L({
  "inAppAdSectionIcon.js"() {
    "use strict";

    E(), vs();
  }
});
function Lab(t, e) {
  if (!t) return;
  const n = t.backgroundGradient?.trim(),
    i = t.backgroundGradientLight?.trim(),
    r = t.backgroundGradientDark?.trim();
  return e ? r || n || i || void 0 : i || n || r || void 0;
}
function ZGs(t, e, n) {
  if (!t) return;
  const i = t.bannerUrl?.trim(),
    r = t.bannerUrlLight?.trim(),
    s = t.bannerUrlDark?.trim();
  let o;
  return e ? o = s || i || r || void 0 : o = r || i || s || void 0, !e && n?.adId === JGs && !r && i && (i.includes("glass-onboarding-preview") || i.includes("glass-modal-preview-dark")) && o === i ? Oab : o;
}
var JGs,
  Oab,
  Fab = L({
    "inAppAdTheme.js"() {
      "use strict";

      E(), JGs = "agentic_workspace_glass_modal", Oab = "https://cursor.com/glass-modal-preview-light.svg";
    }
  });
import { c as Bab } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as eqs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function joE(t) {
  const e = Bab(8),
    {
      src: n,
      height: i,
      alt: r
    } = t,
    s = r === void 0 ? "" : r;
  let o;
  e[0] !== i ? (o = {
    height: i
  }, e[0] = i, e[1] = o) : o = e[1];
  let a;
  e[2] !== s || e[3] !== n ? (a = eqs("img", {
    className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-l1xv1r",
    alt: s,
    draggable: !1,
    src: n
  }), e[2] = s, e[3] = n, e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== a ? (l = eqs("div", {
    className: "glass-h8yej3 glass-b3r6kr glass-1dcy8l4 glass-1upd4za glass-jppbhk glass-frllxf",
    style: o,
    children: a
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7], l;
}
function $oE(t) {
  const e = Bab(7),
    {
      onClick: n,
      onDarkBanner: i,
      style: r
    } = t,
    s = i === void 0 ? !1 : i;
  let o;
  e[0] !== s || e[1] !== r ? (o = Ma(y5c.close, s && y5c.closeOnDarkBanner, r), e[0] = s, e[1] = r, e[2] = o) : o = e[2];
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = eqs($t, {
    "aria-hidden": !0,
    name: "close"
  }), e[3] = a) : a = e[3];
  let l;
  return e[4] !== n || e[5] !== o ? (l = eqs("button", {
    ...o,
    "aria-label": "Close",
    onClick: n,
    type: "button",
    children: a
  }), e[4] = n, e[5] = o, e[6] = l) : l = e[6], l;
}
var y5c,
  HoE = L({
    "promo-card.react.js"() {
      "use strict";

      E(), Rt(), nf(), y5c = {
        close: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-rge2pg",
          kt4wiu: "glass-1wr5tk2",
          kY2c9j: "glass-htitgo",
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kmVPX3: "glass-1hbkpea",
          kEafiO: "glass-972fbf",
          kWqL5O: "glass-gfja2r",
          kt9PQ7: "glass-1qhh985",
          kZ1KPB: "glass-yj58a3",
          kPef9Z: "glass-1ejq31n",
          kSWEuD: "glass-11pwa6s",
          kfdmCh: "glass-1sy0etr",
          k4WBpm: "glass-1b16gh4",
          kLZC3w: "glass-1b4hy2t",
          k26BEO: "glass-1ws9gjp",
          kL6WhQ: "glass-1tnzt7h",
          kaZRDh: "glass-1pjslub",
          kaIpWk: "glass-16rqkct",
          kWkggS: "glass-331wxh glass-yasj0g",
          k6WDB: "glass-gv0goc",
          kMwMTN: "glass-1nqczng glass-wtkblp",
          kkrTdU: "glass-1ypdohk",
          kMeerF: "glass-1k57tk5 glass-4xl6zf",
          k3XXqK: "glass-1t137rt glass-9v5kkp",
          kjBf7l: "glass-14ytart glass-1725o6r",
          kInvED: "glass-1wfwxd8 glass-13iak60",
          k1ekBW: "glass-s2xxs2",
          kIyJzY: "glass-7pq1vu",
          kAMwcw: "glass-6ekqhr",
          $$css: !0
        },
        closeOnDarkBanner: {
          kWkggS: "glass-1q5ar9y glass-8n6t04",
          kMwMTN: "glass-fungia glass-1iih0q2",
          $$css: !0
        }
      };
    }
  }),
  Uab = {};
fa(Uab, {
  GlassInAppAdOverlay: () => WoE,
  useInAppAd: () => $ab
});
import { c as Crn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as tqs, useRef as nqs, useSyncExternalStore as jab } from "./react-runtime/react/esm-index-production.js";
import { jsx as jR, jsxs as E1e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $ab() {
  const t = Crn(13),
    e = Qe(_n),
    n = nqs(null);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = new Set(), t[0] = i) : i = t[0];
  const r = nqs(i);
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = y => (r.current.add(y), () => {
    r.current.delete(y);
  }), t[1] = s) : s = t[1];
  const o = s;
  let a, l;
  t[2] !== e ? (a = () => {
    const y = () => {
        for (const T of r.current) T();
      },
      S = e.createInstance(mpt);
    n.current = S;
    const k = S.onAdReady(y),
      w = S.onAdDismissed(y);
    return y(), () => {
      k.dispose(), w.dispose(), n.current === S && (n.current = null), S.dispose(), y();
    };
  }, l = [e], t[2] = e, t[3] = a, t[4] = l) : (a = t[3], l = t[4]), tqs(a, l);
  let c, u;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = () => n.current?.currentAd ?? null, u = () => n.current?.currentAd ?? null, t[5] = c, t[6] = u) : (c = t[5], u = t[6]);
  const d = jab(o, c, u);
  let h, p;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (h = () => n.current?.isCurrentAdDevOverride ?? !1, p = () => n.current?.isCurrentAdDevOverride ?? !1, t[7] = h, t[8] = p) : (h = t[7], p = t[8]);
  const f = jab(o, h, p);
  let g;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    n.current?.dismiss();
  }, t[9] = g) : g = t[9];
  const _ = g;
  let b;
  return t[10] !== d || t[11] !== f ? (b = {
    ad: d,
    isDevOverride: f,
    dismiss: _
  }, t[10] = d, t[11] = f, t[12] = b) : b = t[12], b;
}
function WoE() {
  const t = Crn(5),
    {
      ad: e,
      isDevOverride: n,
      dismiss: i
    } = $ab(),
    r = aK();
  if (!e) return null;
  let s;
  return t[0] !== e || t[1] !== i || t[2] !== n || t[3] !== r ? (s = jR(GoE, {
    ad: e,
    isDevOverride: n,
    motionReduced: r,
    onDismiss: i
  }), t[0] = e, t[1] = i, t[2] = n, t[3] = r, t[4] = s) : s = t[4], s;
}
function GoE(t) {
  const e = Crn(10),
    {
      ad: n,
      isDevOverride: i,
      motionReduced: r,
      onDismiss: s
    } = t;
  if (n.displayMode === iIr.MODAL) {
    let a;
    return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s ? (a = jR(XoE, {
      ad: n,
      isDevOverride: i,
      motionReduced: r,
      onDismiss: s
    }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = a) : a = e[4], a;
  }
  let o;
  return e[5] !== n || e[6] !== i || e[7] !== r || e[8] !== s ? (o = jR(eaE, {
    ad: n,
    isDevOverride: i,
    motionReduced: r,
    onDismiss: s
  }), e[5] = n, e[6] = i, e[7] = r, e[8] = s, e[9] = o) : o = e[9], o;
}
function Hab() {
  const t = Crn(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = jR("span", {
    className: "glass-10l6tqk glass-1q9wap3 glass-134kyd4 glass-1vjfegm glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-g7h5cd glass-exx8yu glass-1jg1sa glass-18d9i69 glass-1rplcre glass-k4zqy5 glass-1h428k6 glass-70xvah glass-1k6wstc glass-20ajya glass-spwq11 glass-uxw1ft glass-1iy03kw glass-47corl glass-105ttfm",
    children: "DEV OVERRIDE"
  }), t[0] = e) : e = t[0], e;
}
function qoE(t) {
  return URL.parse(t)?.pathname.endsWith(".svg") === !0;
}
function zoE(t) {
  const e = [];
  let n = 0,
    i = 0,
    r,
    s = !1;
  for (let o = 0; o < t.length; o += 1) {
    const a = t[o];
    if (s) {
      s = !1;
      continue;
    }
    if (a === "\\") {
      s = !0;
      continue;
    }
    if (r !== void 0) {
      a === r && (r = void 0);
      continue;
    }
    if (a === '"' || a === "'") {
      r = a;
      continue;
    }
    if (a === "(") {
      i += 1;
      continue;
    }
    if (a === ")") {
      i = Math.max(0, i - 1);
      continue;
    }
    a === "," && i === 0 && (e.push(t.slice(n, o).trim()), n = o + 1);
  }
  return e.push(t.slice(n).trim()), e.map(o => o === "initial" ? "none" : o).join(", ");
}
function VoE(t) {
  const e = document.createElement("div").style;
  if (e.background = t, e.background !== "") return {
    "--glass-in-app-ad-modal-background-color": e.backgroundColor || "transparent",
    "--glass-in-app-ad-modal-background-image": zoE(e.backgroundImage || "none")
  };
}
function KoE({
  url: t
}) {
  const e = nqs(null);
  return tqs(() => {
    const n = new AbortController();
    return e.current?.replaceChildren(), (async () => {
      try {
        const i = await fetch(t, {
          signal: n.signal
        });
        if (!i.ok) return;
        const r = await i.text();
        if (n.signal.aborted) return;
        const s = ioe.sanitize(r, {
            USE_PROFILES: {
              svg: !0,
              svgFilters: !0
            },
            RETURN_DOM: !0
          }),
          o = s instanceof SVGSVGElement ? s : s.querySelector("svg");
        if (!(o instanceof SVGSVGElement) || n.signal.aborted) return;
        o.setAttribute("width", "100%"), o.setAttribute("height", "auto"), o.style.display = "block", o.style.userSelect = "text", o.style.pointerEvents = "all", e.current?.replaceChildren(o);
      } catch {
        return;
      }
    })(), () => {
      n.abort();
    };
  }, [t]), jR("div", {
    className: "glass-r1yuqi glass-b3r6kr",
    ref: e
  });
}
function YoE(t) {
  const e = Crn(4),
    {
      url: n
    } = t;
  if (qoE(n)) {
    let r;
    return e[0] !== n ? (r = jR(KoE, {
      url: n
    }), e[0] = n, e[1] = r) : r = e[1], r;
  }
  let i;
  return e[2] !== n ? (i = jR("div", {
    className: "glass-r1yuqi glass-b3r6kr",
    children: jR("img", {
      className: "glass-1lliihq glass-h8yej3 glass-t7dq6l glass-19kjcj4 glass-87ps6o",
      src: n,
      alt: "",
      draggable: !1
    })
  }), e[2] = n, e[3] = i) : i = e[3], i;
}