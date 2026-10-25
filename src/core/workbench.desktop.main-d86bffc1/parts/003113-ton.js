function ton() {
  const e = A3k(15),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = f => (t.addSubscriptionChangedListener(f), t.addSubscriptionStatusChangedListener(f), t.addLoginChangedListener(f), () => {
    t.removeSubscriptionChangedListener(f), t.removeSubscriptionStatusChangedListener(f), t.removeLoginChangedListener(f);
  }), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r, s;
  e[2] !== t ? (r = () => t.membershipType(), s = () => t.membershipType(), e[2] = t, e[3] = r, e[4] = s) : (r = e[3], s = e[4]);
  const o = XLa(i, r, s);
  let a, c;
  e[5] !== t ? (a = () => t.subscriptionStatus(), c = () => t.subscriptionStatus(), e[5] = t, e[6] = a, e[7] = c) : (a = e[6], c = e[7]);
  const l = XLa(i, a, c);
  let u, h;
  e[8] !== t ? (u = () => t.getCurrentAuthId(), h = () => t.getCurrentAuthId(), e[8] = t, e[9] = u, e[10] = h) : (u = e[9], h = e[10]);
  const p = XLa(i, u, h);
  let g;
  return e[11] !== p || e[12] !== o || e[13] !== l ? (g = {
    authId: p,
    membershipType: o,
    subscriptionStatus: l
  }, e[11] = p, e[12] = o, e[13] = l, e[14] = g) : g = e[14], g;
}
Ec();
var aRr = {
  hardLimit: e => ["glass", "plan-usage", "hard-limit", e ?? ""],
  stripeProfile: (e, t, n) => ["glass", "plan-usage", "stripe-profile", e ?? "", t, n ?? ""]
};
function R3k(e, t, n) {
  const i = eon(10),
    r = qi(pye),
    s = dE();
  let o, a;
  i[0] !== r ? (o = () => (r.addConsumer(), r.hasCachedData() ? r.refetch(!1) : r.refetch(!0), () => {
    r.removeConsumer();
  }), a = [r], i[0] = r, i[1] = o, i[2] = a) : (o = i[1], a = i[2]), YLa(o, a);
  const c = x3k(null);
  let l, u;
  return i[3] !== e || i[4] !== t || i[5] !== s || i[6] !== n || i[7] !== r ? (l = () => {
    const h = `${e ?? ""}\0${t}\0${n ?? ""}`,
      p = c.current;
    c.current = h, !(p === null || p === h) && (r.refetch(!0), s.invalidateQueries({
      queryKey: aRr.hardLimit(e)
    }));
  }, u = [e, t, s, n, r], i[3] = e, i[4] = t, i[5] = s, i[6] = n, i[7] = r, i[8] = l, i[9] = u) : (l = i[8], u = i[9]), YLa(l, u), FH(r, M3k);
}
function M3k(e) {
  return {
    planUsage: e.planUsage(),
    spendLimitUsage: e.spendLimitUsage(),
    planInfo: e.planInfo(),
    nextUpgrade: e.nextUpgrade(),
    isLoadingUsageData: e.isLoading()
  };
}
function D3k(e) {
  const t = eon(2),
    n = qi(Co);
  let i;
  return t[0] !== e ? (i = r => {
    const s = r.applicationUserPersistentStorage;
    return {
      isEnterprise: s.isEnterprise === !0,
      hideUsageDollarAmounts: s.hasTieredSelfServeTeamSpillover === !0,
      usesSpilloverUsageDisplay: Xgo({
        hasAutoSpillover: s.hasAutoSpillover,
        hasTieredSelfServeTeamSpillover: s.hasTieredSelfServeTeamSpillover,
        membershipType: s.membershipType ?? e
      }),
      teamId: s.aiSettings.teamIds?.[0],
      dashboardUserId: s.dashboardUserId
    };
  }, t[0] = e, t[1] = i) : i = t[1], FH(n, i);
}
var P3k = {
    hardLimit: null,
    inputValue: "",
    cannotEnableOnDemand: !1
  },
  L3k = "Failed to save on-demand limit";
function N3k(e) {
  const t = Wo.from(e);
  for (const i of t.findDetails(Mb)) {
    const r = i.details?.detail?.trim();
    if (r) return r;
  }
  for (const i of t.details) {
    if (!("debug" in i) || i.debug === void 0) continue;
    const r = i.debug;
    if (typeof r != "object" || r === null || Array.isArray(r)) continue;
    const s = r.details;
    if (typeof s != "object" || s === null || Array.isArray(s)) continue;
    const o = s.detail;
    if (typeof o == "string" && o.trim() !== "") return o.trim();
  }
  const n = t.rawMessage.trim();
  return n !== "" && n !== "Error" ? n : L3k;
}
function O3k(e) {
  const t = eon(8),
    n = qi(Xs);
  let i;
  t[0] !== e ? (i = aRr.hardLimit(e), t[0] = e, t[1] = i) : i = t[1];
  const r = e !== void 0;
  let s;
  t[2] !== n ? (s = async a => {
    const {
        signal: c
      } = a,
      u = await (await n.dashboardClient()).getHardLimit(new Kao({}), {
        signal: c
      });
    return {
      ...MHy(u),
      cannotEnableOnDemand: koa({
        membershipType: n.membershipType(),
        subscriptionStatus: n.subscriptionStatus()
      })
    };
  }, t[2] = n, t[3] = s) : s = t[3];
  let o;
  return t[4] !== i || t[5] !== r || t[6] !== s ? (o = {
    queryKey: i,
    enabled: r,
    queryFn: s,
    gcTime: 0
  }, t[4] = i, t[5] = r, t[6] = s, t[7] = o) : o = t[7], yb(o);
}
function F3k(e) {
  const t = eon(10),
    n = qi(Xs),
    i = qi(pye),
    r = dE();
  let s;
  t[0] !== n || t[1] !== e ? (s = async c => {
    const {
        mode: l,
        inputValue: u
      } = c,
      h = e,
      p = PHy({
        mode: l,
        inputValue: u
      });
    if (!p.ok) return {
      ok: !1,
      errorMessage: p.errorMessage
    };
    const g = await n.dashboardClient();
    if (n.getCurrentAuthId() !== h) return {
      ok: !1,
      accountChanged: !0
    };
    if (await g.setHardLimit(new Yao({
      hardLimit: p.hardLimit,
      noUsageBasedAllowed: p.noUsageBasedAllowed
    })), n.getCurrentAuthId() !== h) return {
      ok: !1,
      accountChanged: !0
    };
    const f = l === "disabled" ? {
      hardLimit: null,
      inputValue: ""
    } : l === "unlimited" ? {
      hardLimit: p.hardLimit,
      inputValue: ""
    } : {
      hardLimit: p.hardLimit,
      inputValue: p.hardLimit.toString()
    };
    return {
      ok: !0,
      authId: h,
      state: {
        ...f,
        cannotEnableOnDemand: koa({
          membershipType: n.membershipType(),
          subscriptionStatus: n.subscriptionStatus()
        })
      }
    };
  }, t[0] = n, t[1] = e, t[2] = s) : s = t[2];
  let o;
  t[3] !== n || t[4] !== r || t[5] !== i ? (o = c => {
    !c.ok || n.getCurrentAuthId() !== c.authId || (r.setQueryData(aRr.hardLimit(c.authId), c.state), i.refetch(!0));
  }, t[3] = n, t[4] = r, t[5] = i, t[6] = o) : o = t[6];
  let a;
  return t[7] !== s || t[8] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, t[7] = s, t[8] = o, t[9] = a) : a = t[9], WN(a);
}
function B3k(e, t, n) {
  const i = eon(10),
    r = qi(Xs);
  let s;
  i[0] !== e || i[1] !== t || i[2] !== n ? (s = aRr.stripeProfile(e, t, n), i[0] = e, i[1] = t, i[2] = n, i[3] = s) : s = i[3];
  const o = e !== void 0;
  let a;
  i[4] !== r ? (a = async () => (await r.getStripeProfile()) ?? null, i[4] = r, i[5] = a) : a = i[5];
  let c;
  return i[6] !== s || i[7] !== o || i[8] !== a ? (c = {
    queryKey: s,
    enabled: o,
    queryFn: a,
    gcTime: 0
  }, i[6] = s, i[7] = o, i[8] = a, i[9] = c) : c = i[9], yb(c);
}
function y6m() {
  const e = eon(4),
    t = qi(pye),
    {
      authId: n
    } = ton();
  let i, r;
  return e[0] !== n || e[1] !== t ? (i = () => {
    n !== void 0 && t.prefetch();
  }, r = [n, t], e[0] = n, e[1] = t, e[2] = i, e[3] = r) : (i = e[2], r = e[3]), YLa(i, r), FH(t, U3k);
}
function U3k(e) {
  return {
    isMerged: e.planInfo()?.isMerged,
    nextUpgrade: e.nextUpgrade()
  };
}
function $3k() {
  return ton();
}
import { jsx as Fj, jsxs as Qme, Fragment as S6m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var H3k = 1e3,
  k6m = {
    privacySectionBody: {
      kOIVth: "glass-ehausa",
      $$css: !0
    },
    privacyCardBody: {
      kB7OPa: "glass-9f619",
      kpe85a: "glass-14ndyrl",
      kE3dHu: "glass-1e7ydrk",
      $$css: !0
    }
  };
function ZLa(e, t) {
  return Qme("div", {
    children: [Fj("div", {
      className: "glass-fifm61",
      children: e
    }), Fj("div", {
      className: "glass-1k6wstc glass-byyjgo",
      children: t
    })]
  });
}
function W3k(e) {
  const t = E3k(11);
  let n;
  t[0] !== e ? (n = () => ({
    privacyMode: e.granularPrivacyModeRawEnum(),
    hoursLeftInGracePeriod: e.hoursRemainingInNewPrivacyModeGracePeriod()
  }), t[0] = e, t[1] = n) : n = t[1];
  const i = n,
    [r, s] = oRr(i);
  let o;
  t[2] !== i ? (o = () => {
    s(h => {
      const p = i();
      return h.privacyMode === p.privacyMode && h.hoursLeftInGracePeriod === p.hoursLeftInGracePeriod ? h : p;
    });
  }, t[2] = i, t[3] = o) : o = t[3];
  const a = o;
  let c, l;
  t[4] !== e || t[5] !== a ? (c = () => {
    const h = e.onDidPotentiallyChangePrivacyMode(a);
    return () => h.dispose();
  }, l = [e, a], t[4] = e, t[5] = a, t[6] = c, t[7] = l) : (c = t[6], l = t[7]), KLa(c, l), Slm(a, H3k);
  let u;
  return t[8] !== a || t[9] !== r ? (u = {
    snapshot: r,
    refreshSnapshot: a
  }, t[8] = a, t[9] = r, t[10] = u) : u = t[10], u;
}
function G3k({
  membershipType: e
}) {
  const t = qi(Xs),
    n = qi(Wn),
    i = qi(D1),
    r = qi(yp),
    s = qi(zs),
    o = qi(m0),
    a = qi(Co),
    c = qi(_n),
    l = qi(jh),
    {
      isMerged: u
    } = y6m(),
    h = zLa(() => {
      s.open(`${i.getWebsiteUrl()}/v2?settings=privacy`, {
        openExternal: !0
      });
    }, [i, s]),
    p = e === Ji.ENTERPRISE,
    {
      snapshot: {
        privacyMode: g,
        hoursLeftInGracePeriod: f
      },
      refreshSnapshot: v
    } = W3k(t),
    [b, y] = oRr(!0),
    [w, E] = oRr(!1),
    x = I3k(!1),
    A = PL(a, Z => Z.goneThroughCodeSnippetOnboarding),
    M = PL(a, Z => Z.goneThroughCodeSnippetChangeManagement);
  KLa(() => {
    let Z = !1;
    return t.refreshPrivacyMode().finally(() => {
      Z || (v(), y(!1));
    }), () => {
      Z = !0;
    };
  }, [t, v]);
  const [D, L] = oRr(p);
  D !== p && (L(p), p || E(!1)), KLa(() => {
    if (!p) return;
    const Z = new AbortController();
    return (async () => {
      try {
        const X = await t.getTeams({
          signal: Z.signal
        });
        if (Z.signal.aborted) return;
        E(X.some(K => K.role === cL.OWNER || K.role === cL.FREE_OWNER));
      } catch (X) {
        !Z.signal.aborted && !$2(X) && E(!1);
      }
    })(), () => Z.abort(RCe("Privacy settings disposed"));
  }, [t, p]);
  const O = b6m(() => {
      if (f > 0) return !0;
      switch (g) {
        case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
        case bl.USAGE_DATA_TRAINING_ALLOWED:
          return !0;
        default:
          return !1;
      }
    }, [f, g]),
    F = (A || M || g === bl.USAGE_CODEBASE_TRAINING_ALLOWED) && g !== bl.USAGE_DATA_TRAINING_ALLOWED,
    H = t.partnerDataShare(),
    B = zLa(Z => {
      const X = A,
        K = M,
        Q = t.eligibleForSnippetLearning(),
        te = c.get(cHi, -1),
        ee = c.get(lHi, -1),
        ne = {
          goneThroughNewOnboarding: X.toString(),
          goneThroughNewChangeManagement: K.toString(),
          isEligibleForSnippetLearning: Q.toString()
        };
      l.publicLogCapture("settings.privacy_mode.changed", {
        oldMode: t.configuredPrivacyModeForSettings_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING(),
        newMode: Z,
        ...ne
      }), r.increment({
        stat: Z === "enabled" ? "settings.privacy_mode.enabled" : "settings.privacy_mode.disabled",
        tags: ne
      }), t.setServerRecordedPrivacyMode({
        privacyModeEnabled: Z === "enabled",
        newOnboardingDone: X,
        newChangeManagementDone: K,
        eligibleForSnippetLearning: Q,
        timestampOfOnboarding: te !== void 0 ? new Date(te).getTime() : void 0,
        timestampOfChangeManagement: ee !== void 0 ? new Date(ee).getTime() : void 0
      });
    }, [t, r, M, A, c, l]),
    G = zLa(Z => {
      p || b || x.current || (x.current = !0, y(!0), (async () => {
        try {
          if (g === bl.NO_STORAGE && Z !== bl.NO_STORAGE && (await o.openDialog({
            title: "Switch Privacy Mode?",
            message: [{
              type: "callout",
              style: "background: transparent; padding: 0;",
              message: "You won\u2019t be able to switch back to Privacy Mode (Legacy).",
              icon: Ft.fromId("warning"),
              iconColor: "var(--vscode-editorWarning-foreground)"
            }],
            primaryButton: {
              id: "confirm",
              label: "Switch"
            },
            cancelButton: {
              id: "cancel",
              label: "Cancel"
            }
          })) !== "confirm") return;
          const X = zn();
          if (!(await t.updateUserPrivacyMode({
            privacyMode: Z,
            requestId: X
          }))) {
            o.openDialog({
              title: "Failed to update privacy settings",
              message: `Please try again. Request ID: ${X}`,
              primaryButton: {
                label: "OK",
                id: "ok"
              }
            });
            return;
          }
          v(), B(Z === bl.NO_STORAGE || Z === bl.NO_TRAINING ? "enabled" : "disabled");
        } finally {
          x.current = !1, y(!1);
        }
      })());
    }, [t, p, b, B, o, g, v]),
    j = b6m(() => {
      const Z = [{
        value: F ? "USAGE_CODEBASE_TRAINING_ALLOWED" : "USAGE_DATA_TRAINING_ALLOWED",
        label: ZLa("Share Data", Qme(S6m, {
          children: ["Improve Cursor for everyone", H ? ". Prompts and limited telemetry may also be shared with model providers when you explicitly select their models" : null]
        }))
      }, {
        value: "NO_TRAINING",
        label: ZLa("Privacy Mode", "No training. Code may be stored for Background Agent and other features.")
      }];
      return g === bl.NO_STORAGE && Z.push({
        value: "NO_STORAGE",
        label: ZLa("Privacy Mode (Legacy)", "No training and no storage. Background Agent and other features that require code storage will be disabled.")
      }), Z;
    }, [g, H, F]),
    q = O ? F ? "USAGE_CODEBASE_TRAINING_ALLOWED" : "USAGE_DATA_TRAINING_ALLOWED" : j3k(g),
    z = O ? Qme("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [Fj(ki, {
        "aria-hidden": !0,
        name: "check",
        size: "sm"
      }), "Data Sharing Enabled"]
    }) : Qme("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [Fj(ki, {
        "aria-hidden": !0,
        name: "lock",
        size: "sm"
      }), g === bl.NO_TRAINING ? "Privacy Mode" : "Privacy Mode (Legacy)"]
    }),
    Y = O ? g === bl.USAGE_DATA_TRAINING_ALLOWED ? Qme("span", {
      children: ["Your prompts, edits and other usage data will be stored and trained on by Cursor to improve the product.", H ? " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : null]
    }) : Qme("span", {
      children: ["Your codebase, prompts, edits and other usage data will be stored and trained on by Cursor to improve the product.", H ? " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : null]
    }) : g === bl.NO_TRAINING ? Fj("span", {
      children: "Your code data will not be trained on or used to improve the product. Code may be stored to provide features such as Background Agent."
    }) : Fj("span", {
      children: "Your code data will not be trained on or used to improve the product. We will not store your code."
    });
  return Qme(Vv, {
    bodyBackground: "none",
    bodyStyle: k6m.privacySectionBody,
    title: "Privacy",
    trailing: u === !0 && !p ? Qme("span", {
      className: "glass-1lliihq glass-wvdmqh glass-1wm8ruf glass-spwq11 glass-4b2ntj",
      children: ["You can also manage Privacy Mode in the", " ", Fj("span", {
        className: "glass-1ypdohk glass-l1v4ol",
        onClick: h,
        onKeyDown: Z => {
          (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), h());
        },
        role: "button",
        tabIndex: 0,
        children: "Unify dashboard"
      })]
    }) : void 0,
    children: [Fj(Vv, {
      bodyStyle: k6m.privacyCardBody,
      children: Qme(to.Root, {
        accessibleLabel: "Privacy",
        children: [Fj(to.Entry, {
          description: Y,
          label: z,
          labelAccessory: b ? Fj(xx, {
            "aria-label": "Updating privacy settings",
            indeterminate: !0,
            size: "sm",
            variant: "ring"
          }) : null,
          searchAliases: ["privacy", "privacy mode", "data sharing", "training"],
          children: p ? null : Fj(_1, {
            "aria-label": "Privacy Mode",
            disabled: b,
            contentWidth: 280,
            renderTrigger: (Z, X) => Fj(T1n, {
              ...Z,
              disabled: b,
              open: X.open,
              placeholder: "Configure",
              size: "md",
              children: null
            }),
            onValueChange: Z => {
              if (Z !== null) switch (Z) {
                case "NO_STORAGE":
                  G(bl.NO_STORAGE);
                  break;
                case "NO_TRAINING":
                  G(bl.NO_TRAINING);
                  break;
                case "USAGE_CODEBASE_TRAINING_ALLOWED":
                  G(bl.USAGE_CODEBASE_TRAINING_ALLOWED);
                  break;
                case "USAGE_DATA_TRAINING_ALLOWED":
                  G(bl.USAGE_DATA_TRAINING_ALLOWED);
                  break;
              }
            },
            options: j,
            placement: "bottom-end",
            value: q
          })
        }), g === bl.NO_STORAGE ? Fj(to.Preview, {
          children: Qme("div", {
            className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-19aaqeu glass-fifm61",
            children: [Fj("span", {
              children: "Privacy Mode (Legacy) is enabled. Background Agent and some features not available."
            }), p ? null : Fj("span", {
              className: "glass-1ypdohk glass-l1v4ol",
              onClick: () => G(bl.NO_TRAINING),
              onKeyDown: Z => {
                (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), G(bl.NO_TRAINING));
              },
              role: "button",
              tabIndex: 0,
              children: "Switch to Privacy Mode"
            })]
          })
        }) : null]
      })
    }), p ? Qme("p", {
      className: "glass-dj266r glass-at24cr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-1wm8ruf glass-19ji09o glass-4b2ntj",
      children: ["Data Sharing is controlled by ", w ? "the" : "your", " team admin.", " ", Fj("span", {
        className: "glass-1ypdohk glass-l1v4ol",
        onClick: () => {
          const Z = i.getCredentials().websiteUrl;
          s.open(w ? `${i.getSettingsUrl()}?tab=settings&openPrivacy=true` : `${Z}/privacy`, {
            openExternal: !0
          });
        },
        role: "button",
        tabIndex: 0,
        children: w ? "Configure here." : "Learn more about Data Sharing."
      })]
    }) : null, f > 0 && !p ? Qme("p", {
      className: "glass-dj266r glass-at24cr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-1wm8ruf glass-19ji09o glass-4b2ntj",
      children: [Fj("strong", {
        className: "glass-1izesbo glass-1s688f",
        children: "Data Sharing is paused for your first day of usage."
      }), " ", "Sharing will activate in ", f, " hour", f === 1 ? "" : "s", ".", tth ? Qme(S6m, {
        children: [" ", Fj("span", {
          className: "glass-1ypdohk glass-l1v4ol",
          onClick: () => {
            n.executeCommand("cursorAuth.skipPrivacyModeGracePeriod");
          },
          role: "button",
          tabIndex: 0,
          children: "Share Now"
        })]
      }) : null]
    }) : null]
  });
}
function j3k(e) {
  switch (e) {
    case bl.NO_TRAINING:
      return "NO_TRAINING";
    case bl.USAGE_DATA_TRAINING_ALLOWED:
      return "USAGE_DATA_TRAINING_ALLOWED";
    case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
      return "USAGE_CODEBASE_TRAINING_ALLOWED";
    default:
      return "NO_STORAGE";
  }
}
jr(), Ec(), Lp(), tr(), Vn();
import { jsx as oC, Fragment as V3k, jsxs as zFe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var q3k = [{
  value: "default",
  label: "Default"
}, {
  value: "agentWindow",
  label: "Agent Window"
}, {
  value: "lastUsedWindows",
  label: "Last Used Windows"
}];
function z3k(e) {
  const t = Xsn(3),
    [n, i] = c6m("unknown");
  let r, s;
  return t[0] !== e ? (r = o => {
    if (e === void 0) return;
    let a = !1;
    o.add(e.onDidChangeMenuBarVisibility(c => {
      a = !0, i(c);
    })), e.getMenuBarVisibility().then(c => {
      !o.isDisposed && !a && i(c);
    });
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), i9m(r, s), n;
}
function K3k(e) {
  const t = Xsn(4);
  let n;
  t[0] !== e ? (n = () => e.isAuthenticated(), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = s => (e.addLoginChangedListener(s), () => e.removeLoginChangedListener(s)), t[2] = e, t[3] = r) : r = t[3], l6m(r, i, i);
}
function Y3k(e) {
  const t = Xsn(25);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  const {
      banner: i
    } = n,
    r = qi(Xs),
    s = qi(nr),
    o = K3k(r),
    {
      membershipType: a
    } = ton(),
    c = s.isGlass === !0;
  let l;
  t[2] !== a || t[3] !== o ? (l = o ? oC(Z3k, {
    membershipType: a
  }) : oC(X3k, {}), t[2] = a, t[3] = o, t[4] = l) : l = t[4];
  let u;
  t[5] !== c ? (u = c ? null : zFe(V3k, {
    children: [oC(f3k, {}), oC(i3k, {})]
  }), t[5] = c, t[6] = u) : u = t[6];
  let h, p;
  t[7] !== c ? (h = oC(Q3k, {
    isGlass: c
  }), p = oC(eBk, {
    isGlass: c
  }), t[7] = c, t[8] = h, t[9] = p) : (h = t[8], p = t[9]);
  let g;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (g = oC(DFk, {}), t[10] = g) : g = t[10];
  let f;
  t[11] !== a || t[12] !== o ? (f = o ? oC(G3k, {
    membershipType: a
  }) : null, t[11] = a, t[12] = o, t[13] = f) : f = t[13];
  let v;
  t[14] !== r || t[15] !== o ? (v = o ? oC("div", {
    className: "glass-78zum5 glass-1q0g3np glass-167g77z glass-6s0dn4 glass-1nhvcw1 glass-exx8yu glass-y13l1i glass-18d9i69 glass-163pfp",
    children: oC(Sr, {
      onClick: () => void r.logout(),
      size: "md",
      variant: "outline",
      children: "Log Out"
    })
  }) : null, t[14] = r, t[15] = o, t[16] = v) : v = t[16];
  let b;
  return t[17] !== i || t[18] !== l || t[19] !== u || t[20] !== h || t[21] !== p || t[22] !== f || t[23] !== v ? (b = zFe(Cce, {
    banner: i,
    title: "General",
    children: [l, u, h, p, g, f, v]
  }), t[17] = i, t[18] = l, t[19] = u, t[20] = h, t[21] = p, t[22] = f, t[23] = v, t[24] = b) : b = t[24], b;
}
function X3k() {
  const e = qi(Xs),
    t = qi(Fu),
    n = qi(Jo),
    i = qi(D1),
    r = qi(pi),
    [s, o] = c6m(void 0),
    a = i.getCredentials()?.credentialsDisplayName?.toLowerCase().includes("local") === !0,
    c = mFk(l => {
      l.preventDefault();
      const {
        clientX: u,
        clientY: h
      } = l;
      (async () => {
        const p = await e.loginLink();
        if (!p) return;
        const g = new dr("copySignInLink", "Copy sign in link", void 0, !0, async () => {
          try {
            await t.writeText(p), r.info("Sign in link copied to clipboard");
          } catch (f) {
            console.error("Failed to copy to clipboard:", f), r.error("Failed to copy link to clipboard");
          }
        });
        n.showContextMenu({
          getAnchor: () => ({
            x: u,
            y: h
          }),
          getActions: () => [g]
        });
      })();
    }, [e, t, n, r]);
  return oC(Vv, {
    children: zFe(to.Root, {
      accessibleLabel: "Account",
      children: [oC(to.Entry, {
        description: "Sign in to get started with Cursor's AI features",
        label: "Sign In",
        searchAliases: ["sign in", "login", "account"],
        children: oC("div", {
          onContextMenu: c,
          children: oC(Sr, {
            onClick: () => void e.login(),
            size: "sm",
            variant: "primary",
            children: "Sign In"
          })
        })
      }), a ? WLa.map(l => oC(to.Entry, {
        description: l.settingsDescription,
        label: l.settingsLabel,
        children: zFe(Sr, {
          disabled: s === l.mode,
          onClick: () => {
            o(l.mode), (async () => {
              try {
                await e.login(l.mode);
              } finally {
                o(void 0);
              }
            })();
          },
          size: "sm",
          variant: "outline",
          children: [l.settingsButtonTitle, s === l.mode ? oC(ki, {
            "aria-hidden": !0,
            name: "loading"
          }) : null]
        })
      }, l.mode)) : null]
    })
  });
}
function Z3k(e) {
  const t = Xsn(26),
    {
      membershipType: n
    } = e,
    i = qi(kw),
    r = qi(Yo),
    s = qi(Xs),
    o = qi(m1),
    a = qi(_2e),
    c = y6m();
  let l;
  t[0] !== s || t[1] !== c.isMerged || t[2] !== a ? (l = () => {
    if (c.isMerged) {
      a.openUnifiedDashboard();
      return;
    }
    s.settings();
  }, t[0] = s, t[1] = c.isMerged, t[2] = a, t[3] = l) : l = t[3];
  const u = l;
  let h;
  t[4] !== i ? (h = A => {
    const M = i.onDidChange(A);
    return () => M.dispose();
  }, t[4] = i, t[5] = h) : h = t[5];
  let p, g;
  t[6] !== i ? (p = () => i.getCached().viewerCanInviteMembers ?? !0, g = () => i.getCached().viewerCanInviteMembers ?? !0, t[6] = i, t[7] = p, t[8] = g) : (p = t[7], g = t[8]);
  const f = l6m(h, p, g);
  let v;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (v = ["account", "billing", "subscription"], t[9] = v) : v = t[9];
  let b;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (b = oC(ki, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "link-external"
  }), t[10] = b) : b = t[10];
  let y;
  t[11] !== u ? (y = oC(to.Entry, {
    description: "Manage your account and billing",
    label: "Cursor Account",
    searchAliases: v,
    children: zFe(Sr, {
      "aria-label": "Open Cursor Account",
      onClick: u,
      size: "md",
      variant: "outline",
      children: ["Open", b]
    })
  }), t[11] = u, t[12] = y) : y = t[12];
  let w;
  t[13] !== n || t[14] !== c.isMerged || t[15] !== c.nextUpgrade ? (w = n === Ji.FREE ? oC(AFk, {
    isMerged: c.isMerged,
    nextUpgrade: c.nextUpgrade
  }) : null, t[13] = n, t[14] = c.isMerged, t[15] = c.nextUpgrade, t[16] = w) : w = t[16];
  let E;
  t[17] !== r || t[18] !== f || t[19] !== n || t[20] !== o ? (E = n === Ji.ENTERPRISE && f ? oC(to.Entry, {
    description: "Accelerate development, shared knowledge, and context across your team",
    label: "Invite Team Members",
    searchAliases: ["invite", "team", "members"],
    children: zFe(Sr, {
      "aria-label": "Invite Team Members",
      onClick: () => {
        r.trackEvent("ide_settings.invite_teammates_clicked", {
          source: "general_tab",
          experiment_enabled: !1
        }), o.showInviteModal();
      },
      size: "md",
      variant: "primary",
      children: [oC(ki, {
        "aria-hidden": !0,
        name: "link"
      }), "Invite"]
    })
  }) : null, t[17] = r, t[18] = f, t[19] = n, t[20] = o, t[21] = E) : E = t[21];
  let x;
  return t[22] !== y || t[23] !== w || t[24] !== E ? (x = oC(Vv, {
    children: zFe(to.Root, {
      accessibleLabel: "Account",
      children: [y, w, E]
    })
  }), t[22] = y, t[23] = w, t[24] = E, t[25] = x) : x = t[25], x;
}
function Q3k(e) {
  const t = Xsn(20),
    {
      isGlass: n
    } = e,
    i = qi(Yo),
    r = qi(_n),
    [s, o] = zH(Uis, !0),
    a = f6m(-1, $La, J3k),
    c = _j(r, "glassAutoContinueInterruptedAgents", !0) === !0;
  let l;
  t[0] !== i || t[1] !== n || t[2] !== o || t[3] !== s ? (l = n ? oC(to.Entry, {
    description: "Show rotating tips on the empty screen",
    label: "Tips",
    searchAliases: ["tips", "rotating tips", "new chat", "empty screen"],
    children: oC(hb, {
      checked: s,
      onCheckedChange: v => {
        o(v), i.trackEvent("ide_settings.setting_changed", {
          settingId: "glass_empty_state_tips",
          section: "agents",
          value: String(v)
        });
      }
    })
  }) : null, t[0] = i, t[1] = n, t[2] = o, t[3] = s, t[4] = l) : l = t[4];
  let u;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (u = ["startup", "agents window", "launch", "open agents window on startup"], t[5] = u) : u = t[5];
  let h;
  t[6] !== i || t[7] !== r ? (h = v => {
    v !== null && (u6m(r, v), i.trackEvent("ide_settings.setting_changed", {
      settingId: "open_agents_window_on_startup",
      section: "agents",
      value: v
    }));
  }, t[6] = i, t[7] = r, t[8] = h) : h = t[8];
  let p;
  t[9] !== a || t[10] !== h ? (p = oC(to.Entry, {
    description: "Controls which windows Cursor restores on startup",
    label: "Window Restoration",
    searchAliases: u,
    children: oC(_1, {
      "aria-label": "Window Restoration",
      onValueChange: h,
      options: q3k,
      placement: "bottom-end",
      value: a
    })
  }), t[9] = a, t[10] = h, t[11] = p) : p = t[11];
  let g;
  t[12] !== c || t[13] !== n || t[14] !== r ? (g = n ? oC(to.Entry, {
    description: "Automatically resume working on agents and their subagents after a reload or restart",
    id: WDo,
    label: "Continue Interrupted Agents",
    searchAliases: ["automatically resume", "continue agents", "continue working", "relaunch agents", "reload", "resume interrupted agents", "resume working", "subagents"],
    children: oC(hb, {
      checked: c,
      onCheckedChange: v => {
        Lv(r, "glassAutoContinueInterruptedAgents", v);
      }
    })
  }) : null, t[12] = c, t[13] = n, t[14] = r, t[15] = g) : g = t[15];
  let f;
  return t[16] !== l || t[17] !== p || t[18] !== g ? (f = oC(Vv, {
    title: "Startup",
    children: zFe(to.Root, {
      accessibleLabel: "Startup",
      children: [l, p, g]
    })
  }), t[16] = l, t[17] = p, t[18] = g, t[19] = f) : f = t[19], f;
}
function J3k(e) {
  return vFk(e);
}
function eBk(e) {
  const t = Xsn(38),
    {
      isGlass: n
    } = e,
    i = qi(Co),
    r = qi(P0t),
    [s, o] = zH(Tis, !1),
    a = PL(i, iBk),
    c = PL(i, nBk),
    l = b0(nRr),
    u = z3k(l);
  let h;
  t[0] !== l ? (h = () => {
    l?.openMenuBarSettings();
  }, t[0] = l, t[1] = h) : h = t[1];
  const p = h,
    g = Di && c && u === "blocked",
    [f, v] = Ece("cloudAgentApprovalNotificationsWhileFocused");
  let b;
  t[2] !== i || t[3] !== r ? (b = q => {
    i.setApplicationUserPersistentStorage("systemNotificationsEnabled", q), !(!q || !r.isSupported() || r.hasPermission()) && r.requestPermission().catch(tBk);
  }, t[2] = i, t[3] = r, t[4] = b) : b = t[4];
  const y = b;
  let w;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (w = ["notifications", "system notifications"], t[5] = w) : w = t[5];
  let E;
  t[6] !== y || t[7] !== a ? (E = oC(to.Entry, {
    description: "Show system notifications when Agent completes or needs attention",
    label: "System Notifications",
    searchAliases: w,
    children: oC(hb, {
      checked: a,
      onCheckedChange: y
    })
  }), t[6] = y, t[7] = a, t[8] = E) : E = t[8];
  let x;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (x = ["approval", "cloud agent", "notifications"], t[9] = x) : x = t[9];
  const A = !a;
  let M;
  t[10] !== f || t[11] !== v || t[12] !== A ? (M = oC(to.Entry, {
    description: "Also show the approval banner while Cursor is focused; the request card in the agent conversation always shows",
    label: "Cloud Agent Approval Banners While Focused",
    searchAliases: x,
    children: oC(hb, {
      checked: f,
      disabled: A,
      onCheckedChange: v
    })
  }), t[10] = f, t[11] = v, t[12] = A, t[13] = M) : M = t[13];
  let D;
  t[14] !== s || t[15] !== n || t[16] !== o ? (D = n ? oC(to.Entry, {
    description: "Show notifications for less urgent issues",
    label: "Warning Notifications",
    searchAliases: ["warning", "toast", "notifications"],
    children: oC(hb, {
      checked: s,
      onCheckedChange: o
    })
  }) : null, t[14] = s, t[15] = n, t[16] = o, t[17] = D) : D = t[17];
  let L;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (L = ["menu bar", "system tray", "tray icon"], t[18] = L) : L = t[18];
  let O;
  t[19] !== p || t[20] !== g ? (O = g ? zFe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-1l7klhg glass-1cirpnj",
    children: [oC("span", {
      className: "glass-98rzlu glass-euugli glass-fifm61 glass-19aaqeu",
      children: "Cursor is turned off in System Settings > Menu Bar > Allow in the Menu Bar"
    }), oC(Sr, {
      onClick: p,
      size: "md",
      variant: "outline",
      children: "Open Settings"
    })]
  }) : void 0, t[19] = p, t[20] = g, t[21] = O) : O = t[21];
  let F;
  t[22] !== i ? (F = q => {
    i.setApplicationUserPersistentStorage("systemTrayEnabled", q);
  }, t[22] = i, t[23] = F) : F = t[23];
  let H;
  t[24] !== c || t[25] !== F ? (H = oC(hb, {
    checked: c,
    onCheckedChange: F
  }), t[24] = c, t[25] = F, t[26] = H) : H = t[26];
  let B;
  t[27] !== O || t[28] !== H ? (B = oC(to.Entry, {
    description: Di ? "Show Cursor in menu bar" : "Show Cursor in system tray",
    label: Di ? "Menu Bar Icon" : "System Tray Icon",
    searchAliases: L,
    supplemental: O,
    children: H
  }), t[27] = O, t[28] = H, t[29] = B) : B = t[29];
  let G;
  t[30] !== n ? (G = oC(CFk, {
    isGlass: n
  }), t[30] = n, t[31] = G) : G = t[31];
  let j;
  return t[32] !== B || t[33] !== G || t[34] !== E || t[35] !== M || t[36] !== D ? (j = oC(Vv, {
    title: "Notifications",
    children: zFe(to.Root, {
      accessibleLabel: "Notifications",
      children: [E, M, D, B, G]
    })
  }), t[32] = B, t[33] = G, t[34] = E, t[35] = M, t[36] = D, t[37] = j) : j = t[37], j;
}
function tBk(e) {
  console.error("Failed to request notification permission", e);
}
function nBk(e) {
  return e.systemTrayEnabled ?? !0;
}
function iBk(e) {
  return e.systemNotificationsEnabled ?? !1;
}
I(), mi(), V2(), ea(), eh(), I1();
import { c as PJn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as rBk, useEffect as sBk, useRef as w6m, useSyncExternalStore as oBk } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { c as aBk } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
var cBk = "Open pull request links inside Cursor or in the default browser";
function lBk(e) {
  return e ? "Choose Origin (cursor.com/codebase) or GitHub for GitHub pull request links on web and desktop" : "Choose Origin (cursor.com/codebase), GitHub, or Graphite for pull request links on web and desktop";
}
function uBk({
  signedIn: e,
  hasTeam: t,
  canOpenOriginReview: n
}) {
  const i = [];
  return t && i.push({
    id: "team_default",
    label: "Team Default"
  }), i.push({
    id: "reviewCursor",
    label: "Origin"
  }), i.push({
    id: "github",
    label: "GitHub"
  }), n || i.push({
    id: "graphite",
    label: "Graphite"
  }), {
    showSection: e,
    showPrLinkDestination: e,
    destinationItems: i,
    providerDescription: lBk(n)
  };
}
function dBk(e) {
  switch (e) {
    case "reviewCursor":
      return "reviewCursor";
    case "graphite":
      return "graphite";
    case "github":
      return "github";
    default:
      return null;
  }
}
function hBk(e, t) {
  if (e === "graphite" && t.canOpenGithubPrLinksInReviewCursor) return "Origin";
  switch (e) {
    case "github":
      return "GitHub";
    case "graphite":
      return "Graphite";
    case "reviewCursor":
      return "Origin";
    default:
      return t.hasTeam ? "Team Default" : t.canOpenGithubPrLinksInReviewCursor ? "Origin" : "GitHub";
  }
}
function pBk(e, t) {
  return e === "graphite" && t.canOpenGithubPrLinksInReviewCursor ? "reviewCursor" : e === null ? t.hasTeam ? "team_default" : t.canOpenGithubPrLinksInReviewCursor ? "reviewCursor" : "github" : e;
}
I(), Il(), Il();
function mBk({
  canConfigure: e,
  queryReady: t,
  hasTeam: n
}) {
  return {
    showRow: e && t,
    options: [...vGv({
      includeTeamDefault: n
    })],
    description: Wzd
  };
}
function gBk(e, t) {
  const n = _Gv(e, {
    includeTeamDefault: t.hasTeam,
    forcedOrigin: t.forcedOrigin
  });
  return {
    dropdownId: n.id,
    label: n.label,
    lockedReason: t.forcedOrigin ? "dogfood-origin" : void 0,
    disabled: t.forcedOrigin || t.controlsDisabled
  };
}
I(), Il(), mg(), $u(), Bv(), wo();
import { c as fBk } from "./react-runtime/react/esm-compiler-runtime-production.js";
uP(), dpr(), lTp(), Ec();
function C6m(e) {
  for (const [t, n] of e) Pst.setQueryData(t, n);
}