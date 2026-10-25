function HMI(t) {
  const e = as(),
    n = "",
    i = xC(e.uiOverlayService.feedbackState),
    r = vt(() => i().type ?? Z$e.LOW),
    s = vt(() => i().description ?? ""),
    o = vt(() => i().screenshots),
    a = Hp(),
    l = ja(a, D4b),
    c = A => a.set(D4b, A),
    u = ja(a, N4b),
    d = A => a.set(N4b, A),
    [h, p] = Yt(!1),
    [f, g] = Yt(!1);
  let _;
  const b = A => {
      const P = i();
      e.uiOverlayService.setFeedbackState({
        ...P,
        screenshots: [...P.screenshots, A]
      });
    },
    y = async () => {
      if (f()) return;
      if (s() === "") {
        c(!0);
        return;
      }
      const A = [],
        P = [];
      for (const N of o()) {
        const O = new FileReader();
        O.readAsDataURL(N);
        const U = new Promise((j, $) => {
          O.onloadend = () => {
            A.push(O.result), j();
          }, O.onerror = () => {
            $(O.error);
          };
        });
        P.push(U);
      }
      await Promise.all(P);
      const M = r();
      p(!1), g(!0);
      try {
        await t.onSubmit(M, s(), n, A), e.uiOverlayService.setFeedbackState({
          description: void 0,
          type: void 0,
          screenshots: []
        }), d(!0);
      } catch {
        p(!0);
      } finally {
        g(!1);
      }
    },
    S = A => {
      e.uiOverlayService.setFeedbackState({
        ...i(),
        type: A
      }), _?.focus();
    },
    k = A => {
      A.key === "Escape" && (A.preventDefault(), A.stopPropagation(), t.closePane());
    };
  tu(() => {
    const A = setTimeout(() => _?.focus(), 20);
    window.addEventListener("keydown", k, !0), Zn(() => {
      clearTimeout(A), window.removeEventListener("keydown", k, !0);
    });
  });
  const w = A => {
      (vr ? A.metaKey : A.ctrlKey) && A.key === "Enter" && (A.preventDefault(), A.stopPropagation(), u() ? t.closePane() : f() || y().catch(console.error));
    },
    T = A => {
      const P = A.clipboardData?.items;
      if (P) {
        for (const M of P) if (M.type.startsWith("image/")) {
          const N = M.getAsFile();
          N && b(N);
          break;
        }
      }
    },
    I = [{
      type: Z$e.IDEA,
      title: "Idea",
      description: "Feature request"
    }, {
      type: Z$e.LOW,
      title: "Bug",
      description: "Something is off"
    }, {
      type: Z$e.URGENT,
      title: "Urgent",
      description: "Can't use Cursor"
    }];
  return (() => {
    var A = OMI(),
      P = A.firstChild,
      M = P.firstChild,
      N = M.firstChild,
      O = N.nextSibling;
    return A.addEventListener("keydown", w), A.addEventListener("click", U => {
      t.closePane(), U.stopPropagation();
    }), P.addEventListener("click", U => {
      U.stopPropagation();
    }), O.addEventListener("click", () => t.closePane()), je(P, Ie(Bt, {
      get when() {
        return !u();
      },
      get fallback() {
        return [FMI(), (() => {
          var U = P4b(),
            j = U.firstChild;
          return j.style.setProperty("flex", "1"), je(U, Ie(dl, {
            variant: "primary",
            onClick: () => t.closePane(),
            children: "Done"
          }), null), U;
        })()];
      },
      get children() {
        return [(() => {
          var U = DMI(),
            j = U.firstChild,
            $ = j.nextSibling,
            H = $.nextSibling,
            W = H.firstChild;
          return je(j, Ie(Nu, {
            each: I,
            children: z => (() => {
              var K = BMI(),
                G = K.firstChild,
                Y = G.nextSibling;
              return K.addEventListener("click", () => S(z.type)), je(G, () => z.title), je(Y, () => z.description), Wn(() => Lr(K, `feedback-type-button ${r() === z.type ? "selected" : ""}`)), K;
            })()
          })), $.addEventListener("paste", T), $.addEventListener("keydown", w), $.addEventListener("input", z => {
            c(!1), p(!1), e.uiOverlayService.setFeedbackState({
              ...i(),
              description: z.currentTarget.value
            });
          }), td(z => {
            _ = z;
          }, $), je(W, Ie(Nu, {
            get each() {
              return o();
            },
            children: (z, K) => {
              const G = URL.createObjectURL(z);
              return Zn(() => URL.revokeObjectURL(G)), (() => {
                var Y = UMI(),
                  Q = Y.firstChild,
                  X = Q.nextSibling;
                return So(Q, "src", G), X.addEventListener("click", () => {
                  e.uiOverlayService.setFeedbackState({
                    ...i(),
                    screenshots: o().filter((ee, te) => te !== K())
                  });
                }), Wn(() => Lr(X, ["feedback-screenshot-remove", ni.asClassName(M4b)].join(" "))), Y;
              })();
            }
          }), null), je(W, Ie(WMI, {
            onImageDrop: b
          }), null), Wn(() => So($, "placeholder", r() === Z$e.IDEA ? "Describe your idea..." : "Describe the issue...")), Wn(() => $.value = s()), U;
        })(), (() => {
          var U = P4b(),
            j = U.firstChild;
          return j.style.setProperty("flex", "1"), je(j, Ie(Bt, {
            get when() {
              return l();
            },
            get children() {
              return NMI();
            }
          }), null), je(j, Ie(Bt, {
            get when() {
              return h();
            },
            get children() {
              return LMI();
            }
          }), null), je(U, Ie(dl, {
            variant: "secondary",
            onClick: () => t.closePane(),
            children: "Cancel"
          }), null), je(U, Ie(dl, {
            variant: "primary",
            get disabled() {
              return f();
            },
            onClick: () => y().catch(console.error),
            keybinding: vr ? "\u2318\u23CE" : "Ctrl+\u23CE",
            get children() {
              return f() ? "Sending..." : "Send";
            }
          }), null), U;
        })()];
      }
    }), null), Wn(() => Lr(O, ["feedback-pane-close", ni.asClassName(M4b)].join(" "))), A;
  })();
}
var WMI = t => {
  let e, n;
  const i = l => {
      l.preventDefault(), l.stopPropagation();
    },
    r = l => {
      l.preventDefault(), l.stopPropagation(), e?.classList.add("drag-over");
    },
    s = l => {
      l.preventDefault(), l.stopPropagation(), e?.classList.remove("drag-over");
    },
    o = l => {
      l.preventDefault(), l.stopPropagation(), e?.classList.remove("drag-over");
      const c = l.dataTransfer?.files;
      if (c && c.length > 0) {
        const u = c[0];
        u.type.startsWith("image/") && t.onImageDrop(u);
      }
    },
    a = l => {
      const c = l.target.files;
      if (c && c.length > 0) {
        const u = c[0];
        u.type.startsWith("image/") && t.onImageDrop(u);
      }
    };
  return [(() => {
    var l = jMI();
    return l.addEventListener("click", c => {
      c.stopPropagation(), n?.click();
    }), l.addEventListener("drop", o), l.addEventListener("dragleave", s), l.addEventListener("dragenter", r), l.addEventListener("dragover", i), td(c => {
      e = c;
    }, l), l;
  })(), (() => {
    var l = $MI();
    return l.addEventListener("change", a), td(c => {
      n = c;
    }, l), l.style.setProperty("display", "none"), l;
  })()];
};
function GMI(t, e, n, i, r) {
  const s = xi(),
    o = (a, l, c, u) => {
      const d = {
        bugId: s,
        bug: l,
        priority: a,
        protoURL: "",
        contactEmail: c,
        screenshots: u
      };
      return n.executeCommand("cursor.publicLogCapture", "submitted.feedbackpane"), n.executeCommand(Mni, d).then(() => {
        r?.();
      });
    };
  return mC(() => Ie(HMI, {
    closePane: () => {
      i.activeEditorPane?.focus(), r?.();
    },
    onSubmit: (...a) => (i.activeEditorPane?.focus(), o(...a))
  }), t, e);
}
sa(), ds(), $o();
var Ctu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.layoutService = t, this.instantiationService = e, this.commandService = n, this.aiFeedbackOpenService = i, this.editorService = r, this.aiFeedbackOpenService.addPopupListener(this.renderPopup.bind(this)), this.aiFeedbackOpenService.addClosePopupListener(this.dispose.bind(this));
  }
  renderPopup(t, e, n) {
    const i = GMI(t.activeContainer, e, n, this.editorService, () => i.dispose());
  }
};
Ctu = Ae([F(0, WI), F(1, _n), F(2, sr), F(3, sKi), F(4, mr)], Ctu), Ui.as(gf.Workbench).registerWorkbenchContribution(Ctu, 3), E(), ba(), Oa(), Lt(), ss();
var L4b = class tbu extends ln {
  constructor() {
    super({
      id: Dni,
      title: {
        value: tbu.LABEL,
        original: tbu.LABEL,
        mnemonicTitle: D(5306, null)
      },
      f1: !0,
      menu: {
        id: Nt.MenubarHelpMenu,
        group: "3_feedback",
        order: 3
      },
      keybinding: {
        primary: Xl(wf, dt.CtrlCmd | Xe.KeyG),
        mac: {
          primary: Xl(ag, dt.CtrlCmd | Xe.KeyG)
        },
        weight: 200
      }
    });
  }
  run(e, ...n) {
    e.get(sKi).openPopup();
  }
};
L4b.LABEL = "Report Issue";
var qMI = L4b;
Ht(qMI);
var O4b = class nbu extends ln {
  constructor() {
    super({
      id: "cursor.giveFeedback",
      title: {
        value: nbu.LABEL,
        original: nbu.LABEL,
        mnemonicTitle: D(5307, null)
      },
      f1: !0,
      menu: {
        id: Nt.MenubarHelpMenu,
        group: "3_feedback",
        order: 4
      }
    });
  }
  run(e, ...n) {
    e.get(sKi).openPopup();
  }
};
O4b.LABEL = "Give Feedback";
var zMI = O4b;
Ht(zMI), E(), E(), Ve(), To(), E(), ut(), nx(), M6v();
function VMI(t, e, n, i) {
  return mC(() => Ie(v6v, {
    error: t,
    closePopup: () => {
      i?.();
    }
  }), e, n);
}
sa(), RJ(), Lds();
var Ttu = class extends at {
  constructor(t) {
    super(), this.aiErrorService = t, this._errorsPopup = this._register(new ei()), this.aiErrorService.addErrorPopupHandler(this.renderPopup.bind(this));
  }
  renderPopup(t, e, n) {
    if (t instanceof T$) {
      const i = VMI(t, e.activeContainer, n, () => i.dispose());
      this._errorsPopup.value = i;
    }
  }
  dispose() {
    this.aiErrorService.removeErrorPopupHandler(this.renderPopup.bind(this)), this._errorsPopup.clear(), super.dispose();
  }
};
Ttu = Ae([F(0, ZKt)], Ttu), Ui.as(gf.Workbench).registerWorkbenchContribution(Ttu, 3), E(), E(), kt(), EPe(), Un(), kc(), ta(), Ri(), er(), za(), s_(), Xi(), zv(), Ja(), Ve(), Mu(), ao(), By(), fT(), ss(), qt(), Ns(), ym(), au(), Hm(), Gd(), cC(), Xzt(), uat(), _i(), ba(), g_(), fs(), bi(), Sn(), sh(), wr(), qu(), Bg(), Gs(), aI(), jB(), j1(), ur(), Xk(), Yy(), _L(), Rs(), l5i(), GXt(), cMe(), wu(), aN(), To(), rp(), E(), NEt();
var KMI = 6e4,
  YMI = 6e4,
  XMI = class {
    constructor(t, e = KMI, n = Date.now, i) {
      this.deps = t, this.hasFetchedThisSession = !1, this.latestFetchAttempt = 0, this.cachedRequest = new MEt({
        cacheTtlMs: e,
        timeoutMs: YMI,
        _testing: {
          now: n,
          createTimeoutSignal: i
        }
      });
    }
    async fetch(t) {
      if (!this.deps.isAuthenticated()) {
        this.hasFetchedThisSession && this.clear();
        return;
      }
      try {
        await this.cachedRequest.get(async e => {
          const n = ++this.latestFetchAttempt,
            i = await this.deps.fetchPricingInfo(e);
          e.aborted || n !== this.latestFetchAttempt || (this.deps.storePricingInfo(i), this.hasFetchedThisSession = !0);
        }, {
          forceRefresh: t?.onlyIfStale !== !0
        });
      } catch (e) {
        this.deps.logError("Error fetching user pricing info:", e);
      }
    }
    clear() {
      this.latestFetchAttempt++, this.deps.clearStore(), this.hasFetchedThisSession = !1, this.cachedRequest.invalidate();
    }
  };
bd(), uI(), Kg(), Xn(), pf(), NEt(), Wfl(), E(), za();
function QMI(t) {
  return t.hasBilling && t.seats > 0;
}
function Etu(t) {
  return (t ?? "").split(",").map(Number).filter(e => e !== 0 && !isNaN(e));
}
function ZMI(t) {
  if (!(t.hasAllowedTeamPolicy || t.hasWorkspaceTeamEnforcement)) return {
    action: "enforce",
    deferralStartedAt: void 0
  };
  if (t.hasRefreshedMembership) return {
    action: "enforce",
    deferralStartedAt: void 0
  };
  const n = t.hasCachedTeamMembership ?? !1,
    i = t.consecutiveMembershipFailures ?? 0,
    r = t.maxMembershipFailures ?? 0;
  if (n && i < r) return {
    action: "defer",
    deferralStartedAt: void 0
  };
  const s = t.deferralStartedAt ?? t.now;
  return t.now - s < t.maxDeferralMs ? {
    action: "defer",
    deferralStartedAt: s
  } : {
    action: "enforce",
    deferralStartedAt: s
  };
}
function JMI(t) {
  const e = t.newUsageEligibleTeamIds.length === 0,
    n = t.existingTeamIds.length > 0;
  if (!e || !n) return {
    action: "accept",
    consecutiveEmptyResults: 0
  };
  const i = t.consecutiveEmptyResults + 1;
  return i >= t.maxEmptyResults ? {
    action: "accept",
    consecutiveEmptyResults: 0
  } : {
    action: "holdLastKnownGood",
    consecutiveEmptyResults: i
  };
}
function eDI(t) {
  return !(t.previousAuthId !== void 0 && t.previousAuthId === t.newAuthId);
}
var tDI = "x-cursor-mdm-signin-policy",
  nDI = "v1.",
  F4b = "sign_in_policy_violation",
  B4b = "Sign-in on this device is restricted by your organization's device policy. Sign in with an allowed account to continue.";
function Itu(t) {
  return (t ?? "").split(",").map(e => e.trim()).filter(e => e.length > 0);
}
function iDI(t) {
  return Itu(t).filter(e => /^\d+$/.test(e)).map(e => BigInt(e).toString()).filter(e => e !== "0");
}
function rDI(t) {
  let e = t.trim().toLowerCase();
  if (e.startsWith("@") && (e = e.slice(1)), !(e.length === 0 || e.includes("@") || /\s/.test(e))) return e;
}
function sDI(t) {
  const e = t.lastIndexOf("@");
  if (!(e === -1 || e === t.length - 1)) return t.slice(e + 1).trim().toLowerCase();
}
function oDI(t) {
  const e = t.enforced === !0,
    n = [...new Set(iDI(t.allowedOrganizationIdsCsv))],
    i = [...Etu(t.allowedTeamIdsCsv), ...Etu(t.legacyAllowedTeamIdPolicyCsv)],
    r = [...new Set(Itu(t.allowedLoginEmailsCsv).map(c => c.toLowerCase()).filter(c => c.includes("@")))],
    s = [...new Set(Itu(t.allowedLoginDomainsCsv).map(rDI).filter(c => c !== void 0))],
    o = n.length > 0 || i.length > 0 || r.length > 0 || s.length > 0,
    a = !e && !o,
    l = [...new Set([...i, ...(a ? Etu(t.legacyAllowedTeamIdMergedCsv) : [])])];
  if (!(!e && n.length === 0 && l.length === 0 && r.length === 0 && s.length === 0)) return {
    enforced: e,
    allowedOrganizationIds: n,
    allowedTeamIds: l,
    allowedLoginEmails: r,
    allowedLoginDomains: s
  };
}
function aDI(t) {
  return t.allowedOrganizationIds.length > 0 || t.allowedTeamIds.length > 0 || t.allowedLoginEmails.length > 0 || t.allowedLoginDomains.length > 0;
}
function lDI(t) {
  const e = JSON.stringify({
    enforced: t.enforced,
    allowedOrganizationIds: t.allowedOrganizationIds,
    allowedTeamIds: t.allowedTeamIds.map(String),
    allowedLoginEmails: t.allowedLoginEmails,
    allowedLoginDomains: t.allowedLoginDomains
  });
  return nDI + e2(Ar.fromString(e), !1, !0);
}
function cDI(t) {
  const {
    policy: e
  } = t;
  if (!aDI(e)) return "deny";
  const n = t.userEmail?.trim().toLowerCase();
  if (n !== void 0 && n.length > 0) {
    if (e.allowedLoginEmails.includes(n)) return "allow";
    const i = sDI(n);
    if (i !== void 0 && e.allowedLoginDomains.includes(i)) return "allow";
  }
  if (t.userTeamIds?.some(i => e.allowedTeamIds.includes(i))) return "allow";
  if (e.allowedOrganizationIds.length > 0) {
    if (t.userOrganizationIds === void 0) return "indeterminate";
    if (t.userOrganizationIds.some(i => e.allowedOrganizationIds.includes(i))) return "allow";
  }
  return (n === void 0 || n.length === 0) && (e.allowedLoginEmails.length > 0 || e.allowedLoginDomains.length > 0) ? "indeterminate" : "deny";
}
function uDI(t) {
  const {
    persistedTeamId: e,
    existingTeamIds: n,
    newTeamIds: i
  } = t;
  if (e !== void 0 && i.includes(e)) return e;
  const r = n?.[0];
  return r !== void 0 && i.includes(r) ? r : i[0];
}
E();
var dDI = /[*?[\]{}!]/;
function hDI(t) {
  try {
    const e = t.match(/^git@[^:]+:([^/]+)\/([^/]+?)(\.git)?$/);
    if (e) return U4b(e[2]);
    const n = t.match(/^https?:\/\/[^/]+\/[^/]+\/([^/]+?)(\.git)?$/);
    return n ? U4b(n[1]) : void 0;
  } catch {
    return;
  }
}
function U4b(t) {
  if (!dDI.test(t)) return t;
}
function pDI(t, e) {
  e = e.trim();
  let n = "";
  return e.startsWith("!") && (e = e.slice(1), n += "!"), n += `**/${t}/` + e, n;
}
E(), _a(), Xn(), fo(), Ve(), Gd(), aI(), NEt(), pf(), Rs();
var mDI = 0,
  fDI = 1e4,
  gDI = 300 * 1e3,
  vDI = 8,
  _DI = 256,
  bDI = 3,
  yDI = 1e3,
  SDI = 8e3,
  kDI = 3e4,
  wDI = {
    privacyModeForced: !0,
    privacyMode: uu.UNSPECIFIED
  },
  j4b = {
    privacyModeForced: !0,
    privacyMode: uu.NO_STORAGE
  },
  CDI = class extends at {
    constructor(t, e) {
      super(), this.deps = t, this.limiter = this._register(new Rx(vDI)), this.generation = new Al(), this.random = e?.random ?? Math.random, this.requests = this._register(new DEt({
        cacheTtlMs: mDI,
        timeoutMs: fDI,
        defaultBackoffMs: gDI,
        maxEntries: _DI,
        _testing: {
          createTimeoutSignal: e?.createTimeoutSignal
        }
      })), this._register(On(() => this.generation.dispose(!0)));
    }
    async poll(t) {
      const {
        teamIds: e
      } = t;
      if (e === void 0 || e.length === 0) return {
        ...j4b
      };
      const n = this.generation.token,
        i = await this.readTeams(e, n);
      if (n.isCancellationRequested) return {
        ...j4b
      };
      const r = IDI(t);
      if (i.kind === "fetched") return this.lastKnownGood = {
        queryKey: r,
        mode: i.mode
      }, this.countPoll({
        outcome: i.retried ? "fetched_after_retry" : "fetched"
      }), {
        ...i.mode
      };
      const s = this.lastKnownGood?.queryKey === r ? this.lastKnownGood.mode : void 0;
      return this.deps.logService.warn(`[TeamPrivacyMode] Every team privacy read failed (${i.reasons.join(", ")}); ${s ? "keeping the last fetched mode" : "using the fail-closed default"} until the next poll`), this.countPoll({
        outcome: s ? "fell_back_to_last_known_good" : "fell_back_to_default",
        reason: i.reasons[0]
      }), {
        ...(s ?? wDI)
      };
    }
    invalidate() {
      this.generation.dispose(!0), this.generation = new Al(), this.lastKnownGood = void 0, this.requests.invalidateAll({
        abortInFlight: !0
      });
    }
    countPoll(t) {
      this.deps.metricsService.increment({
        stat: "cursor_team_privacy_mode.poll",
        value: 1,
        tags: {
          ...t
        }
      });
    }
    async readTeams(t, e) {
      const n = await Promise.allSettled(t.map(r => this.readTeamWithRetry(r, e))),
        i = n.filter(r => r.status === "fulfilled");
      return i.length === 0 ? {
        kind: "failed",
        reasons: n.filter(r => r.status === "rejected").map(r => EDI(r.reason))
      } : {
        kind: "fetched",
        mode: xDI(i.map(({
          value: r
        }) => r.mode)),
        retried: i.some(({
          value: r
        }) => r.attempts > 1)
      };
    }
    async readTeamWithRetry(t, e) {
      for (let n = 0;; n++) try {
        return {
          mode: await this.requests.get(t, r => this.limiter.queue(async () => (r.throwIfAborted(), this.deps.fetchTeamPrivacyMode(t, r))), {
            cache: n === 0
          }),
          attempts: n + 1
        };
      } catch (i) {
        const r = TDI(i, n, this.random);
        if (r === void 0 || e.isCancellationRequested) throw i;
        await pd(r, e);
      }
    }
  };
function TDI(t, e, n) {
  if (e + 1 >= bDI || Tat(t) || xP(t)) return;
  const i = Jqe(t) ?? 0;
  if (i > kDI) return;
  const r = g$e(e, yDI, SDI, n);
  return Math.max(r, i);
}
function EDI(t) {
  return t instanceof Ts ? tr[t.code] : t instanceof Error ? t.name : "unknown";
}
function IDI({
  authId: t,
  teamIds: e
}) {
  return `${t ?? ""}:${[...(e ?? [])].sort((n, i) => n - i).join(",")}`;
}
function xDI(t) {
  const e = {
    privacyModeForced: !0,
    privacyMode: uu.UNSPECIFIED
  };
  for (const n of t) n.privacyMode !== uu.UNSPECIFIED && (e.privacyMode === uu.UNSPECIFIED || NTi[n.privacyMode] < NTi[e.privacyMode]) && (e.privacyMode = n.privacyMode, e.privacyModeForced = n.privacyModeForced);
  return (e.privacyMode === uu.NO_STORAGE || e.privacyMode === uu.NO_TRAINING || e.privacyMode === uu.UNSPECIFIED) && (e.privacyModeForced = !0), e;
}
I9i(), E(), Ve();
var ADI = "cursorAuth/openAIKey",
  RDI = "cursorAuth/claudeKey",
  PDI = "cursorAuth/googleKey",
  won = {
    openAI: ADI,
    claude: RDI,
    google: PDI
  },
  MDI = class extends at {
    constructor(t, e, n, i) {
      super(), this.storageService = t, this.secretStorageService = e, this.logService = n, this.onDidHydrateKey = i, this.keysWrittenAfterConstruction = new Set(), this.openAIKeyValue = this.getLegacyPlaintextValue("openAI"), this.claudeKeyValue = this.getLegacyPlaintextValue("claude"), this.googleKeyValue = this.getLegacyPlaintextValue("google"), this._register(this.secretStorageService.onDidChangeSecret(r => {
        const s = this.getProviderKeyName(r);
        s !== void 0 && this.refreshKeyFromSecretStorage(s);
      })), this.hydrationPromise = this.hydrateFromSecretStorage();
    }
    openAIKey() {
      return this.openAIKeyValue;
    }
    claudeKey() {
      return this.claudeKeyValue;
    }
    googleKey() {
      return this.googleKeyValue;
    }
    storeOpenAIKey(t) {
      this.storeKey("openAI", t).catch(() => {});
    }
    storeOpenAIKeyAndWait(t) {
      return this.storeKey("openAI", t);
    }
    storeClaudeKey(t) {
      this.storeKey("claude", t).catch(() => {});
    }
    storeGoogleKey(t) {
      this.storeKey("google", t).catch(() => {});
    }
    whenHydrated() {
      return this.hydrationPromise;
    }
    getLegacyPlaintextValue(t) {
      return this.storageService.get(won[t], -1);
    }
    getProviderKeyName(t) {
      for (const e of Object.keys(won)) if (won[e] === t) return e;
    }
    async storeKey(t, e) {
      this.keysWrittenAfterConstruction.add(t), this.setCachedValue(t, e);
      try {
        await this.secretStorageService.set(won[t], e), this.syncLegacyPlaintextFallback(t, e);
      } catch (n) {
        throw this.logService.error(n), n;
      }
    }
    async hydrateFromSecretStorage() {
      await this.hydrateKey("openAI"), await this.hydrateKey("claude"), await this.hydrateKey("google");
    }
    async hydrateKey(t) {
      const e = won[t];
      try {
        const n = await this.secretStorageService.get(e),
          i = this.getLegacyPlaintextValue(t);
        if (n !== void 0) {
          this.keysWrittenAfterConstruction.has(t) || (this.setCachedValue(t, n), this.onDidHydrateKey(t, n)), i !== void 0 && this.syncLegacyPlaintextFallback(t, i);
          return;
        }
        i !== void 0 && (this.keysWrittenAfterConstruction.has(t) || (this.setCachedValue(t, i), await this.secretStorageService.set(e, i)), this.syncLegacyPlaintextFallback(t, i));
      } catch (n) {
        this.logService.error(n);
      }
    }
    syncLegacyPlaintextFallback(t, e) {
      const n = won[t];
      if (this.secretStorageService.type === "persisted") {
        this.storageService.remove(n, -1);
        return;
      }
      this.storageService.store(n, e, -1, 1);
    }
    async refreshKeyFromSecretStorage(t) {
      try {
        const e = await this.secretStorageService.get(won[t]);
        if (this.getCachedValue(t) === e) return;
        this.setCachedValue(t, e), this.onDidHydrateKey(t, e);
      } catch (e) {
        this.logService.error(e);
      }
    }
    getCachedValue(t) {
      switch (t) {
        case "openAI":
          return this.openAIKeyValue;
        case "claude":
          return this.claudeKeyValue;
        case "google":
          return this.googleKeyValue;
        default:
          return t;
      }
    }
    setCachedValue(t, e) {
      switch (t) {
        case "openAI":
          this.openAIKeyValue = e;
          return;
        case "claude":
          this.claudeKeyValue = e;
          return;
        case "google":
          this.googleKeyValue = e;
          return;
        default:
          return t;
      }
    }
  };
E(), za();
var $4b = 1272 * 60 * 60 * 1e3;
function H4b(t) {
  try {
    return Wpn(t).sub;
  } catch {
    return;
  }
}
E(), kt();
var DDI = "xaiIdentity",
  W4b = Qn("xaiIdentityService");
E();
var G4b = "cursorAuth.xaiIdentity.enabled",
  NDI = "XaiIdentityEnabled",
  oVR = {
    [NDI]: {
      type: "boolean",
      defaultValue: !1
    }
  };
E(), Ve(), Gs();
var xtu = "xai-identity-session",
  LDI = 3e4,
  ODI = class extends at {
    constructor(t, e, n, i) {
      super(), this.identityService = t, this.host = e, this.notificationService = n, this.logService = i, this.id = "xaiIdentity", this.refreshMarginMs = LDI, this.revoking = !1, this._register(t.onDidChangeState(r => this.onDidChangeState(r))), t.getState().then(r => {
        this._store.isDisposed || this.onDidChangeState(r);
      });
    }
    async login(t) {
      if (t !== "login" && t !== "signup") {
        this.logService.info(`[xaiIdentity] ignored a Cursor ${t} sign-in`);
        return;
      }
      const e = await this.identityService.login();
      if (!this._store.isDisposed) {
        if (!e.ok) {
          e.error.code !== "cancelled" && this.showError(e.error.message);
          return;
        }
        await this.adoptSession(e.account.email);
      }
    }
    async refreshAccessToken(t) {
      const e = this.state ?? (await this.identityService.getState());
      e.kind === "signedIn" && (await this.adoptSession(e.account.email));
    }
    async revokeSession(t) {
      if (!(this.state !== void 0 && this.state.kind !== "signedIn" && this.state.kind !== "signingIn")) {
        this.revoking = !0;
        try {
          await this.identityService.logout();
        } finally {
          this.revoking = !1;
        }
      }
    }
    getAuthIdFromToken(t) {
      return H4b(t);
    }
    async adoptSession(t) {
      const e = await this.identityService.getAccessToken();
      e === void 0 || this._store.isDisposed || (!this.host.hasStoredXaiSession() || e !== this.host.storedAccessToken()) && this.host.storeXaiSession({
        accessToken: e,
        email: t
      });
    }
    onDidChangeState(t) {
      switch (this.state = t, t.kind) {
        case "signedIn":
          this.clearError(), this.adoptSession(t.account.email);
          return;
        case "signingIn":
          this.clearError();
          return;
        default:
          if (this.revoking || !this.host.hasStoredXaiSession()) return;
          t.kind === "signedOut" && t.lastError && this.showError(t.lastError.message), this.host.endLocalSession();
      }
    }
    showError(t) {
      this.clearError(), this.error = this.notificationService.notify({
        severity: ii.Error,
        message: t,
        sticky: !0
      });
    }
    clearError() {
      this.error?.close(), this.error = void 0;
    }
  },
  FDI = 15 * 1e3,
  Atu = 300 * 1e3,
  BDI = {
    focusedIntervalMs: 300 * 1e3,
    unfocusedIntervalMs: 900 * 1e3,
    maxIntervalMs: 1800 * 1e3
  },
  UDI = 14400 * 1e3,
  jDI = 5 * 6e4;
function $DI(t) {
  return Ra(t) || t instanceof vA && t.message.endsWith("(Canceled: Canceled)");
}
var q4b = 3e4,
  Rtu = "cursorAuth/unifiedV2MembershipRefreshPending",
  z4b = 6e4,
  HDI = z4b,
  WDI = 15e3,
  GDI = "stripe-profile:refresh-on-401",
  qDI = "stripe-profile:no-refresh-on-401";
function zDI(t) {
  const e = t.getCredentials().credentialsDisplayName;
  return c1f(e) || t.switchToLocalExceptCppAndEmbeddingsServer(), t.getBackendUrl();
}