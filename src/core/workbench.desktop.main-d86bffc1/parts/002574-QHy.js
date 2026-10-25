function QHy({
  expiredReminder: e,
  expiredPromoModelDisplayName: t,
  hideUsageDollarAmounts: n,
  planUsage: i,
  spendLimitUsage: r
}) {
  const [s, o] = voa(!1),
    [a, c] = voa({
      x: 0,
      y: 0
    }),
    l = FQp(void 0);
  OQp(() => () => rn.clearTimeout(l.current), []);
  const u = y => {
      rn.clearTimeout(l.current);
      const w = y.currentTarget.getBoundingClientRect();
      c({
        x: w.left + w.width / 2,
        y: w.bottom + 8
      }), l.current = rn.setTimeout(() => o(!0), 300);
    },
    h = () => {
      rn.clearTimeout(l.current), o(!1);
    },
    p = i && n ? i.totalPercentUsed ?? i.usedPercentage ?? 0 : void 0,
    g = i && !n && i.limit > 0 ? Math.min(i.used / i.limit * 100, 100) : void 0,
    f = i !== null && i.used < i.limit,
    v = r && typeof r.limit == "number" && r.limit > 0 ? Math.min(r.percentage, 100) : void 0,
    b = v !== void 0 && v < 100;
  return l7(VQp, {
    children: [l7("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "4px 0px",
        minWidth: "236px",
        fontSize: "12px",
        fontWeight: "400"
      },
      children: [e ? l7("div", {
        style: {
          color: "var(--cursor-text-secondary)"
        },
        children: ["You will now be charged for usage on", " ", t ?? "this model", "."]
      }) : null, i && p !== void 0 ? l7("div", {
        style: {
          color: "var(--cursor-text-secondary)"
        },
        children: ["Included usage: ", Math.round(p), "%"]
      }) : null, i && g !== void 0 ? l7("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        },
        children: [l7("div", {
          children: [l7("span", {
            style: {
              color: "var(--cursor-text-secondary)"
            },
            children: ["$", uAt(i.used)]
          }), l7("span", {
            style: {
              color: "var(--cursor-text-tertiary)"
            },
            children: [" ", "/ $", i.limit, " included usage"]
          })]
        }), l7("div", {
          style: {
            width: "100%",
            height: "4px",
            display: "flex",
            gap: "3px",
            overflow: "hidden"
          },
          children: [g > 0 ? qIe("div", {
            style: {
              height: "100%",
              width: `calc(${g}% - ${f ? 3 : 0}px)`,
              background: "var(--vscode-progressBar-background)",
              borderRadius: "1px",
              transition: "width 0.2s ease",
              minWidth: "2px"
            }
          }) : null, f ? qIe("div", {
            style: {
              height: "100%",
              flex: 1,
              background: "var(--cursor-bg-secondary)",
              borderRadius: "1px"
            }
          }) : null]
        })]
      }) : null, r && v !== void 0 ? l7("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        },
        children: [l7("div", {
          children: [l7("span", {
            style: {
              color: "var(--cursor-text-secondary)"
            },
            children: ["$", uAt(r.used)]
          }), l7("span", {
            style: {
              color: "var(--cursor-text-tertiary)"
            },
            children: [" ", "/ $", r.limit, " on-demand usage"]
          })]
        }), l7("div", {
          style: {
            width: "100%",
            height: "4px",
            display: "flex",
            gap: "3px",
            overflow: "hidden"
          },
          children: [v > 0 ? qIe("div", {
            style: {
              height: "100%",
              width: `calc(${v}% - ${b ? 3 : 0}px)`,
              background: "var(--vscode-progressBar-background)",
              borderRadius: "1px",
              transition: "width 0.2s ease",
              minWidth: "2px"
            }
          }) : null, b ? qIe("div", {
            style: {
              height: "100%",
              flex: 1,
              background: "var(--cursor-bg-secondary)",
              borderRadius: "1px"
            }
          }) : null]
        })]
      }) : null, i?.bonus ? l7("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "4px"
        },
        children: [l7("span", {
          style: {
            color: "var(--cursor-text-green-primary)"
          },
          children: ["+$", uAt(i.bonus), " free usage"]
        }), l7("span", {
          style: {
            color: "var(--cursor-text-tertiary)"
          },
          children: [" ", "on us", " "]
        }), i.bonusTooltip ? qIe("span", {
          className: Ft.asClassName(Oe.question),
          onMouseEnter: u,
          onMouseLeave: h,
          style: {
            cursor: "pointer",
            fontSize: "17px",
            lineHeight: "1",
            color: "var(--cursor-text-tertiary)"
          }
        }) : null]
      }) : null, i?.billingCycleEnd ? l7("div", {
        style: {
          color: "var(--cursor-text-tertiary)"
        },
        children: ["Resets ", ZHy(i.billingCycleEnd)]
      }) : null]
    }), s && i?.bonusTooltip ? qIe("div", {
      className: "composer-usage-limit-tooltip",
      style: {
        left: `${a.x}px`,
        top: `${a.y}px`,
        transform: "translate(-50%, 0%)"
      },
      children: i.bonusTooltip
    }) : null]
  });
}
function JHy({
  composerDataHandle: e,
  services: t,
  autoBucketModels: n
}) {
  const i = t.reactiveStorageService.applicationUserPersistentStorage;
  let r = !1;
  try {
    r = Xgo({
      hasAutoSpillover: i.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: i.hasTieredSelfServeTeamSpillover,
      membershipType: i.membershipType ?? t.cursorAuthenticationService.membershipType()
    });
  } catch (c) {
    t.composerLogService?.error("Error checking if user has separate usage bars feature enabled", c);
  }
  let s = null;
  try {
    s = t.modelConfigService.getModelConfig("composer").modelName;
  } catch (c) {
    t.composerLogService?.error("Error checking if Auto model is selected", c);
  }
  const o = e?.data.modelConfig?.modelName,
    a = o && o.length > 0 ? o : s;
  return {
    isInSeparateUsageBarsGroup: r,
    hideUsageDollarAmounts: i.hasTieredSelfServeTeamSpillover === !0,
    isAutoModelSelected: s !== null && n.includes(s),
    currentComposerModelId: a,
    availableModels: t.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: "composer"
    }),
    activeGrants: t.usageLimitPolicyStatusService.activeGrants() ?? [],
    composerMessageCount: e?.data.fullConversationHeadersOnly.length ?? 0
  };
}
function eWy({
  displayMessage: e,
  autoModelSelectedDisplayMessage: t,
  namedModelSelectedDisplayMessage: n,
  autoBucketModels: i,
  planUsage: r,
  spendLimitUsage: s,
  displayMode: o = "auto",
  rootStyle: a,
  variant: c = "default",
  usageDisplayEnabled: l,
  composerDataHandle: u,
  onGlassCardOpen: h,
  autoTitle: p,
  apiTitle: g,
  services: f
}) {
  const v = okr(() => ({
      composerDataHandle: u,
      services: f,
      autoBucketModels: i
    }), [i, u, f]),
    b = FH(v, JHy),
    y = YHy({
      activeGrants: b.activeGrants,
      availableModels: b.availableModels,
      currentComposerModelId: b.currentComposerModelId,
      composerMessageCount: b.composerMessageCount,
      storageService: f.storageService,
      usageLimitPolicyStatusService: f.usageLimitPolicyStatusService,
      composerLogService: f.composerLogService
    }),
    w = okr(() => {
      try {
        return y?.promoModelId ? b.availableModels.find(j => j.name === y.promoModelId)?.clientDisplayName ?? y.promoModelId : null;
      } catch (G) {
        return f.composerLogService?.warn("[ComposerUsageStatusBar] failed to resolve promo model display name", G), null;
      }
    }, [y, b.availableModels, f.composerLogService]),
    E = okr(() => !b.isInSeparateUsageBarsGroup || !r || r.autoPercentUsed === void 0 && r.apiPercentUsed === void 0 ? null : FHy({
      autoTitle: Ccl(p),
      apiTitle: Tcl(g),
      autoPercentUsed: r.autoPercentUsed ?? 0,
      apiPercentUsed: r.apiPercentUsed ?? 0
    }), [g, p, r, b.isInSeparateUsageBarsGroup]),
    x = BHy({
      isInSeparateUsageBarsGroup: b.isInSeparateUsageBarsGroup,
      isAutoModelSelected: b.isAutoModelSelected,
      displayMessage: e,
      autoModelSelectedDisplayMessage: t,
      namedModelSelectedDisplayMessage: n,
      spilloverCurrentUsageMessage: E
    }),
    A = okr(() => {
      try {
        return y ? qHy({
          totalCents: y.totalCents,
          promoModelDisplayName: w
        }) : null;
      } catch (G) {
        return f.composerLogService?.warn("[ComposerUsageStatusBar] failed to format promo expiration message", G), null;
      }
    }, [w, y, f.composerLogService]),
    D = UHy({
      displayMode: o,
      hasExpiredPromoReminder: y !== null,
      usageDisplayEnabled: l,
      planUsage: r,
      spendLimitUsage: s,
      isInSeparateUsageBarsGroup: b.isInSeparateUsageBarsGroup,
      isAutoModelSelected: b.isAutoModelSelected
    }) && (x !== null || A !== null),
    [L, O] = voa(null),
    F = FQp(null),
    H = mHy(() => {
      F.current?.dispose(), F.current = null, f.hoverService.hideHover(), O(null);
    }, [f.hoverService]);
  gHy(() => {
    if (L) return F.current = f.hoverService.showInstantHover({
      target: L.target,
      appearance: {
        compact: !0,
        showPointer: !1
      },
      content: L.container,
      position: {
        hoverPosition: Al.ABOVE
      },
      persistence: {
        sticky: !0,
        hideOnHover: !1,
        hideOnKeyDown: !1
      },
      additionalClasses: ["composer-thinking-hover-tooltip", "composer-usage-limit-popover", "no-max-width"]
    }) ?? null, () => {
      F.current?.dispose(), F.current = null, f.hoverService.hideHover();
    };
  }, [L, f.hoverService]), OQp(() => {
    if (!L) return;
    const G = L.target.ownerDocument.defaultView ?? rn,
      j = q => {
        OHy({
          eventPath: q.composedPath(),
          targetWindow: G,
          usageTriggerElement: L.target
        }) && H();
      };
    return G.addEventListener("click", j, !0), () => G.removeEventListener("click", j, !0);
  }, [H, L]);
  const B = G => {
    if (c === "glass" && h) {
      h();
      return;
    }
    if (b.isInSeparateUsageBarsGroup) {
      f.uiOverlayService.setSettingsOpenData({
        openTab: "plan-usage"
      }), f.aiSettingsService.openPopup();
      return;
    }
    if (!r && !s && !y) return;
    const j = G.currentTarget.ownerDocument.createElement("div");
    j.style.width = "fit-content", O({
      container: j,
      target: G.currentTarget
    });
  };
  return l7(VQp, {
    children: [D ? qIe("div", {
      style: {
        ...(c === "glass" ? {
          padding: "0px",
          marginTop: "6px",
          marginLeft: "0px",
          marginBottom: "0px"
        } : {
          padding: "0px 16px",
          marginTop: "-8px",
          marginBottom: "5px"
        }),
        flexShrink: 0,
        width: "100%",
        boxSizing: "border-box",
        color: "var(--cursor-text-tertiary)",
        ...a
      },
      children: l7("span", {
        className: "transition-colors duration-100 hover:text-[var(--cursor-text-primary)]",
        onClick: B,
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: c === "glass" ? "0px" : "4px 0px",
          cursor: "pointer",
          fontSize: c === "glass" ? "12px" : "11px",
          lineHeight: c === "glass" ? "150%" : "16px",
          fontWeight: "400",
          zIndex: 10
        },
        children: [c !== "glass" ? qIe("span", {
          "aria-hidden": "true",
          className: "cursor-icon ui-icon",
          style: XHy
        }) : null, qIe("span", {
          children: A ?? x
        }), c === "glass" ? qIe("span", {
          "aria-hidden": "true",
          className: Ft.asClassName(Oe.chevronRight),
          style: {
            flexShrink: 0,
            fontSize: "18px",
            lineHeight: "1"
          }
        }) : null]
      })
    }) : null, L ? fHy(qIe(QHy, {
      expiredPromoModelDisplayName: w,
      expiredReminder: y,
      hideUsageDollarAmounts: b.hideUsageDollarAmounts,
      planUsage: r,
      spendLimitUsage: s
    }), L.container) : null]
  });
}
var tWy = Et("<div data-composer-react-lifecycle-host=usage-status-bar>");
hXt();
function nWy(e) {
  if (!e) return;
  const t = {};
  for (const [n, i] of Object.entries(e)) {
    const r = n.startsWith("--") ? n : n.replace(/-([a-z])/g, (s, o) => o.toUpperCase());
    t[r] = i;
  }
  return t;
}
function QbC(e) {}
function qQp(e) {
  try {
    NQp(() => {
      e.unmount();
    });
  } catch (t) {
    try {
      e.unmount();
    } catch (n) {
      queueMicrotask(() => {
        try {
          e.unmount();
        } catch (i) {}
      });
    }
  }
}
function iWy(e) {
  const t = xr(),
    n = m8n("auto_spillover_ui_config", "autoTitle"),
    i = m8n("auto_spillover_ui_config", "apiTitle"),
    r = {
      aiSettingsService: t.aiSettingsService,
      cursorAuthenticationService: t.cursorAuthenticationService,
      hoverService: t.hoverService,
      modelConfigService: t.modelConfigService,
      reactiveStorageService: t.reactiveStorageService,
      storageService: t.storageService,
      uiOverlayService: t.uiOverlayService,
      usageLimitPolicyStatusService: t.usageLimitPolicyStatusService,
      composerLogService: t.composerLogService
    },
    s = He(() => nWy(e.style));
  let o, a;
  const c = l => {
    if (o === void 0) return;
    const u = o;
    NQp(() => {
      u.render(hHy.createElement(eWy, l));
    });
  };
  return sn(xv(() => [e.displayMessage, e.autoModelSelectedDisplayMessage, e.namedModelSelectedDisplayMessage, e.autoBucketModels, e.planUsage, e.spendLimitUsage, e.displayMode, e.usageDisplayEnabled, e.composerDataHandle?.(), s(), n(), i()], ([l, u, h, p, g, f, v, b, y, w, E, x]) => {
    c({
      apiTitle: x,
      autoBucketModels: p,
      autoModelSelectedDisplayMessage: u,
      autoTitle: E,
      composerDataHandle: y,
      displayMessage: l,
      displayMode: v,
      namedModelSelectedDisplayMessage: h,
      planUsage: g,
      rootStyle: w,
      services: r,
      spendLimitUsage: f,
      usageDisplayEnabled: b
    });
  }, {
    defer: !0
  })), Rn(() => {
    if (a = void 0, o === void 0) return;
    const l = o;
    o = void 0, qQp(l);
  }), (() => {
    var l = tWy();
    return ou(u => {
      if (u !== void 0 && !(a === u && o !== void 0)) {
        if (o !== void 0) {
          const h = o;
          o = void 0, qQp(h);
        }
        a = u, o = pHy.createRoot(u), c({
          apiTitle: i(),
          autoBucketModels: e.autoBucketModels,
          autoModelSelectedDisplayMessage: e.autoModelSelectedDisplayMessage,
          autoTitle: n(),
          composerDataHandle: e.composerDataHandle?.(),
          displayMessage: e.displayMessage,
          displayMode: e.displayMode,
          namedModelSelectedDisplayMessage: e.namedModelSelectedDisplayMessage,
          planUsage: e.planUsage,
          rootStyle: s(),
          services: r,
          spendLimitUsage: e.spendLimitUsage,
          usageDisplayEnabled: e.usageDisplayEnabled
        });
      }
    }, l), l.style.setProperty("display", "contents"), l;
  })();
}
I(), Ve(), Ve(), ti(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), I(), v0(), I(), uP();
import { useLayoutEffect as zQp } from "./react-runtime/react/esm-index-production.js";
I(), I(), Jt(), JZ(), we();
import { useCallback as Wne, useLayoutEffect as woa, useMemo as rWy, useRef as ckr, useState as iVn, useSyncExternalStore as KQp } from "./react-runtime/react/esm-index-production.js";
I(), I(), cgp(), Gye(), V7o(), $7o(), z7o(), bgp(), K7o(), QEt(), Ugp(), Egp(), Hgp(), fst(), Ggp(), jgp(), y$o(), mi();
import { memo as YQp, useCallback as zIe, useContext as sWy, useEffect as dAt, useImperativeHandle as oWy, useLayoutEffect as Len, useMemo as cme, useRef as lkr, useState as Nen, useSyncExternalStore as XQp } from "./react-runtime/react/esm-index-production.js";
I(), mi(), Il(), qn(), gH();
import { Fragment as aWy, useCallback as ZQp, useEffect as cWy, useMemo as lWy, useRef as uWy, useState as Coa } from "./react-runtime/react/esm-index-production.js";
I(), Sc(), Il(), qn();
function dWy(e, t) {
  if (fEi(e)) return KXg(e, {
    pathDelimiter: t?.pathDelimiter ?? (Ho ? "\\" : "/"),
    selfAgentId: t?.selfAgentId,
    resolveAgentName: t?.resolveAgentName,
    fallbackAgentLabel: "Agent"
  });
}
function hWy(e, t, n) {
  const i = dWy(e, n);
  return i === void 0 ? t : {
    ...t,
    displayText: i
  };
}
function pWy(e = {}) {
  const t = e.pathDelimiter ?? (Ho ? "\\" : "/"),
    n = e.resolveAgentName,
    i = e.getSelfAgentId;
  return r => {
    const s = iFn(r),
      o = {
        clickable: kpo(s)
      };
    return fEi(s) ? hWy(s, o, {
      pathDelimiter: t,
      selfAgentId: i?.(),
      resolveAgentName: n
    }) : o;
  };
}
I(), a_(), mi(), hIh(), hi(), Ls(), Qt();
import { useState as mWy } from "./react-runtime/react/esm-index-production.js";
I(), mi(), Mrt();
import { useCallback as ukr, useState as gWy, useSyncExternalStore as fWy } from "./react-runtime/react/esm-index-production.js";
I(), Ct(), we(), nt(), Mn(), fm(), $u(), Bv(), wo(), Ks(), Xhr(), eUn();
var QQp = 25,
  vWy = 300 * 1e3,
  _Wy = 300 * 1e3,
  bWy = 900 * 1e3,
  JQp = 3600 * 1e3,
  Toa = 60 * 1e3,
  yWy = 30 * 1e3,
  eJp = 60 * 1e3,
  tJp = 5 * 1e3,
  nJp = {
    kind: "loading"
  },
  dkr = Zu("linearIssueSummaryStore"),
  Eoa = class extends Ee {
    constructor(e, t) {
      super(), this._cursorAuthenticationService = e, this._experimentService = t, this._entries = new Map(), this._inFlight = new Set(), this._batcher = this._register(new HTt(xHe, n => this._fetch(n))), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
    }
    _now() {
      return Date.now();
    }
    getSummary(e) {
      return this._entries.get(xHe(e))?.state ?? nJp;
    }
    request(e) {
      const t = xHe(e);
      if (this._inFlight.has(t)) return;
      const n = this._entries.get(t);
      if (!(n !== void 0 && n.freshUntilMs > this._now())) {
        if (!this._experimentService.checkFeatureGate("glass_preview_linear_tickets", {
          disableExposureLog: !0
        })) {
          this._set(t, {
            kind: "unavailable",
            reason: "disabled"
          }, JQp);
          return;
        }
        this._inFlight.add(t), this._batcher.schedule(e);
      }
    }
    async _fetch(e) {
      const t = new Map();
      for (const i of e) {
        const r = t.get(i.workspaceUrlKey);
        r === void 0 ? t.set(i.workspaceUrlKey, [i]) : r.push(i);
      }
      const n = [];
      for (const i of t.values()) for (let r = 0; r < i.length; r += QQp) n.push(i.slice(r, r + QQp));
      await Promise.all(n.map(i => this._fetchChunk(i)));
    }
    async _fetchChunk(e) {
      const t = e[0]?.workspaceUrlKey;
      if (t !== void 0) try {
        const i = await (await this._cursorAuthenticationService.dashboardClient()).batchGetLinearIssueSummaries(new Flo({
          workspaceUrlKey: t,
          identifiers: e.map(r => r.identifier)
        }));
        if (this._store.isDisposed) return;
        this._applyResponse(e, i);
      } catch (n) {
        if (this._store.isDisposed) return;
        this._applyFailure(e, n);
      } finally {
        for (const n of e) this._inFlight.delete(xHe(n));
      }
    }
    _applyResponse(e, t) {
      const n = new Set();
      for (const a of t.issues) {
        const c = e.find(l => l.identifier === a.identifier);
        c !== void 0 && (n.add(c.identifier), this._set(xHe(c), {
          kind: "known",
          summary: kWy(a)
        }, vWy));
      }
      for (const a of t.missingIdentifiers) {
        const c = e.find(l => l.identifier === a);
        c !== void 0 && (n.add(a), this._set(xHe(c), {
          kind: "unavailable",
          reason: "missing"
        }, _Wy));
      }
      const i = e.filter(a => !n.has(a.identifier));
      if (i.length === 0) return;
      const r = t.retryAfterMs === void 0 ? void 0 : Number(t.retryAfterMs),
        [s, o] = SWy(t.unavailableReason, r);
      for (const a of i) this._set(xHe(a), {
        kind: "unavailable",
        reason: s
      }, o);
    }
    _applyFailure(e, t) {
      let n = "error",
        i = Toa;
      t instanceof Wo && (t.code === ps.Unimplemented ? (n = "disabled", i = JQp) : t.code === ps.ResourceExhausted && (n = "rate_limited", i = Math.max(tJp, M7e(t, this._now()) ?? eJp)));
      for (const r of e) this._set(xHe(r), {
        kind: "unavailable",
        reason: n
      }, i);
    }
    _set(e, t, n) {
      this._entries.set(e, {
        state: t,
        freshUntilMs: this._now() + n
      }), this._onDidChange.fire(e);
    }
  };
Eoa = re([C(0, Xs), C(1, zr)], Eoa);
function SWy(e, t) {
  const n = i => Math.max(tJp, t ?? i);
  switch (e) {
    case eCt.NOT_CONNECTED:
    case eCt.WORKSPACE_MISMATCH:
      return ["not_available", bWy];
    case eCt.BUDGET_RESERVED:
      return ["budget_reserved", n(yWy)];
    case eCt.RATE_LIMITED:
      return ["rate_limited", n(eJp)];
    case eCt.UNSPECIFIED:
    case void 0:
      return ["error", Toa];
    default:
      return ["error", Toa];
  }
}
function kWy(e) {
  return {
    identifier: e.identifier,
    title: e.title,
    url: e.url,
    stateName: e.stateName,
    stateType: e.stateType,
    stateColor: e.stateColor,
    assigneeName: e.assigneeName,
    assigneeAvatarUrl: e.assigneeAvatarUrl,
    projectName: e.projectName,
    teamName: e.teamName,
    priority: e.priority,
    priorityLabel: e.priorityLabel,
    updatedAtMs: e.updatedAt === void 0 ? void 0 : Number(e.updatedAt)
  };
}
un(dkr, Eoa, 1, 1), Xhr(), fB(), Ec();
import { jsx as Vz, Fragment as wWy, jsxs as Oen } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iJp = {
  stateDot: {
    kzqmXN: "glass-1xc55vz",
    kZKoxP: "glass-dk7pt",
    kmuXW: "glass-2lah0s",
    kaIpWk: "glass-1i4c3av",
    kWkggS: "glass-xa9ouo",
    $$css: !0
  },
  stateDotColor: e => [{
    kWkggS: e != null ? "glass-l8spv7" : e,
    $$css: !0
  }, {
    "--x-backgroundColor": e ?? void 0
  }]
};
function CWy(e) {
  const t = b0(dkr),
    n = xHe(e),
    i = ukr(s => {
      if (!t) return () => {};
      const o = t.onDidChange(a => {
        a === n && s();
      });
      return () => o.dispose();
    }, [n, t]),
    r = ukr(() => t?.getSummary(e) ?? nJp, [e, t]);
  return fWy(i, r, r);
}
function TWy({
  color: e
}) {
  return Vz("span", {
    "aria-hidden": !0,
    ...tce(iJp.stateDot, e !== void 0 && iJp.stateDotColor(e))
  });
}
function EWy({
  identity: e,
  nowMs: t,
  summary: n
}) {
  const i = n.title.trim(),
    r = n.assigneeName?.trim(),
    s = n.stateName?.trim(),
    o = n.projectName?.trim() || n.teamName?.trim(),
    a = n.updatedAtMs !== void 0 && Number.isFinite(n.updatedAtMs) ? `Updated ${yDo(n.updatedAtMs, t)} ago` : void 0;
  return Oen("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-w5ewwj",
    "data-linear-issue": e.identifier,
    children: [Oen("span", {
      className: "glass-t0psk2 glass-euugli glass-j0a0fe glass-spwq11",
      children: [Vz($s, {
        color: "primary",
        size: "sm",
        weight: "medium",
        children: i || e.identifier
      }), i ? Oen(wWy, {
        children: [" ", Vz("span", {
          className: "glass-t0psk2 glass-uxw1ft",
          children: Vz($s, {
            color: "secondary",
            size: "sm",
            children: e.identifier
          })
        })]
      }) : null]
    }), Oen("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-vptqrk glass-nz9w4z glass-euugli",
      children: [s ? Oen("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-uxw1ft",
        "data-linear-state": n.stateType,
        children: [Vz(TWy, {
          color: n.stateColor
        }), Vz($s, {
          color: "secondary",
          size: "sm",
          children: s
        })]
      }) : null, r ? Oen("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-uxw1ft",
        children: [Vz(IEu, {
          alt: "",
          fallback: r.slice(0, 1).toUpperCase(),
          size: "xs",
          src: n.assigneeAvatarUrl
        }), Vz($s, {
          color: "secondary",
          size: "sm",
          truncate: !0,
          children: r
        })]
      }) : null, o ? Vz($s, {
        color: "secondary",
        size: "sm",
        truncate: !0,
        children: o
      }) : null, a ? Vz($s, {
        color: "tertiary",
        size: "sm",
        children: a
      }) : null]
    })]
  });
}
function IWy({
  identity: e,
  summary: t
}) {
  return Vz(F5o, {
    children: Vz(xWy, {
      identity: e,
      summary: t
    })
  });
}
function xWy({
  identity: e,
  summary: t
}) {
  const n = _lr();
  return Vz(EWy, {
    identity: e,
    nowMs: n,
    summary: t
  });
}
function AWy({
  children: e,
  identity: t
}) {
  const n = b0(dkr),
    [i, r] = gWy(!1),
    s = CWy(t),
    o = s.kind === "known" ? s.summary : void 0,
    a = ukr(() => {
      n?.request(t);
    }, [t, n]),
    c = ukr((l, u) => {
      r(l), l && o === void 0 && u.cancel();
    }, [o]);
  return Vz("span", {
    className: "glass-jp7ctv",
    onFocus: a,
    onPointerOver: a,
    children: Vz(NDe, {
      content: o ? Vz(IWy, {
        identity: t,
        summary: o
      }) : null,
      onOpenChange: c,
      open: i && o !== void 0,
      placement: "bottom-start",
      children: e
    })
  });
}
function RWy({
  children: e,
  identity: t
}) {
  return b0(dkr) === void 0 ? e : Vz(AWy, {
    identity: t,
    children: e
  });
}
I(), a_(), mi();
import { useCallback as Ioa, useContext as MWy, useState as DWy, useSyncExternalStore as PWy } from "./react-runtime/react/esm-index-production.js";
I(), mi(), Zhr();
import { jsx as rJp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var LWy = 13;
function xoa({
  iconConfig: e,
  iconStyle: t,
  slotStyle: n
}) {
  const i = e.color === "purple" || e.color === "git-added" || e.color === "git-removed";
  return rJp("span", {
    ...{
      0: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1q5geii glass-l56j7k glass-ek66a6"
      },
      1: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1q5geii glass-l56j7k glass-ek66a6 glass-61iblb"
      }
    }[!!i << 0],
    "aria-label": `PR ${e.label}`,
    "data-sidebar-status-subdued": i || void 0,
    role: "img",
    style: n,
    children: rJp(ki, {
      color: e.color,
      name: e.name,
      size: LWy,
      style: t
    })
  });
}
Mrt(), I();
import { createContext as NWy } from "./react-runtime/react/esm-index-production.js";
var Aoa = NWy(!0);
I(), mg(), tUn();
import { c as OWy } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), mg();
var FWy = 3e4,
  hAt = new PZt({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0
      }
    }
  });
I(), N2();
function sJp(e) {
  return Sw(e);
}
function BWy(e) {
  return [...new Set(e.map(t => t.replace(/^\/+/, "").trim()).filter(Boolean))].sort();
}
var ice = {
  all: ["pr"],
  byUrl: e => [...ice.all, sJp(e)],
  metadata: e => [...ice.byUrl(e), "metadata"],
  stack: e => [...ice.byUrl(e), "stack"],
  checks: e => [...ice.byUrl(e), "checks"],
  commits: e => [...ice.byUrl(e), "commits"],
  timeline: e => [...ice.byUrl(e), "timeline"],
  discussions: e => [...ice.byUrl(e), "discussions"],
  fileContext: ({
    prUrl: e,
    baseSha: t,
    headSha: n,
    originalPath: i,
    modifiedPath: r,
    maxBytes: s
  }) => [...ice.byUrl(e), "fileContext", t, n, i, r, s],
  codeowners: (e, t) => [...ice.byUrl(e), "codeowners", BWy(t)],
  ghCliAvailability: () => [...ice.all, "ghCliAvailability"],
  trayStacks: e => [...ice.all, "trayStacks", UWy(e)]
};
function UWy(e) {
  return [...new Set(e.map(sJp).filter(t => t !== ""))].sort();
}
I();
function $Wy(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function HWy(e) {
  return (t, n) => {
    if (!(t === void 0 || n === void 0 || !$Wy(n.queryKey, e))) return t;
  };
}
Ec();
function WWy(e) {
  const t = OWy(20),
    {
      prUrl: n,
      enabled: i
    } = e,
    r = qi(bYt);
  let s, o, a, c, l, u, h, p;
  if (t[0] !== i || t[1] !== r || t[2] !== n) {
    s = n?.trim(), o = i && !!s;
    const w = s ? ice.metadata(s) : ice.metadata("");
    p = yb, a = w, c = async () => (await r.getPullRequestLifecycle(s ?? "")) ?? null, l = o, u = FWy, h = HWy(w), t[0] = i, t[1] = r, t[2] = n, t[3] = s, t[4] = o, t[5] = a, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p;
  } else s = t[3], o = t[4], a = t[5], c = t[6], l = t[7], u = t[8], h = t[9], p = t[10];
  let g;
  t[11] !== a || t[12] !== c || t[13] !== l || t[14] !== u || t[15] !== h ? (g = {
    queryKey: a,
    queryFn: c,
    enabled: l,
    staleTime: u,
    placeholderData: h
  }, t[11] = a, t[12] = c, t[13] = l, t[14] = u, t[15] = h, t[16] = g) : g = t[16];
  const f = p(g, hAt),
    v = s ? f.data ?? void 0 : void 0,
    b = o && f.isPending && f.errorUpdateCount === 0;
  let y;
  return t[17] !== v || t[18] !== b ? (y = {
    state: v,
    isLoading: b
  }, t[17] = v, t[18] = b, t[19] = y) : y = t[19], y;
}
Ec(), L2e(), Zhr(), N2(), WTt(), yye(), fB();
import { jsx as BH, jsxs as pAt, Fragment as GWy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var jWy = {
    open: "Open",
    draft: "Draft",
    merged: "Merged",
    closed: "Closed"
  },
  VWy = {
    height: 16,
    paddingRight: 3,
    paddingLeft: 3,
    borderRadius: "var(--cursor-radius-sm)",
    lineHeight: "16px"
  },
  qWy = {
    repository: {
      k7Eaqz: "glass-euugli",
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-dl72j9",
      $$css: !0
    }
  };
function oJp(e, {
  poll: t = !0
} = {}) {
  const n = b0(x$e),
    i = MWy(Aoa) && t,
    r = Sw(e),
    s = Ioa(a => {
      if (!n) return () => {};
      const c = i ? n.subscribe(e) : void 0,
        l = n.onDidChangeLifecycle(u => {
          u === r && a();
        });
      return () => {
        l.dispose(), c?.dispose();
      };
    }, [i, r, e, n]),
    o = Ioa(() => n?.getLifecycle(e) ?? JOo, [e, n]);
  return PWy(s, o, o);
}
function zWy({
  prLink: e
}) {
  const t = oJp(e.canonicalUrl),
    n = k$o(t);
  return n ? BH(xoa, {
    iconConfig: n,
    iconStyle: vX,
    slotStyle: bAs
  }) : BH(Ykh, {
    provider: e.provider
  });
}
function KWy(e, t) {
  return e.provider === "github" ? `https://github.com/${encodeURIComponent(t)}.png?size=40` : void 0;
}
function YWy({
  avatarUrl: e,
  login: t
}) {
  return BH(Zh, {
    content: BH(cy, {
      title: t
    }),
    placement: "top",
    children: BH("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-1i4c3av glass-1k57tk5 glass-4xl6zf glass-aatb59 glass-1uczgqu glass-1725o6r glass-1y3gkto",
      "aria-label": t,
      role: "img",
      children: BH(IEu, {
        alt: "",
        fallback: t.slice(0, 1).toUpperCase(),
        size: "xs",
        src: e
      })
    })
  });
}
function XWy({
  fallbackTitle: e,
  lifecycle: t,
  metadata: n,
  nowMs: i,
  prLink: r
}) {
  const s = t.kind === "known" || t.kind === "stale" ? t.title?.trim() : void 0,
    o = n?.title?.trim() || s || e?.trim();
  if (!o) return null;
  const a = k$o(t),
    c = uYt(t),
    l = n?.authorLogin?.trim(),
    u = l ? KWy(r, l) : void 0,
    h = n?.createdAt ? Date.parse(n.createdAt) : Number.NaN,
    p = Number.isFinite(h) ? `Opened ${yDo(h, i)} ago` : void 0;
  return pAt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1jkqq1h",
    children: [pAt("span", {
      className: "glass-t0psk2 glass-euugli glass-j0a0fe glass-spwq11",
      children: [BH($s, {
        color: "primary",
        size: "sm",
        weight: "medium",
        children: o
      }), " ", BH("span", {
        className: "glass-t0psk2 glass-uxw1ft",
        children: pAt($s, {
          color: "secondary",
          size: "sm",
          children: ["#", r.prNumber]
        })
      }), a && c ? pAt(GWy, {
        children: [" ", BH("span", {
          className: "glass-t0psk2 glass-uxw1ft glass-xymvpz",
          children: BH(Ode, {
            color: seb(c),
            "data-pr-status": c,
            leadingContent: BH(xoa, {
              iconConfig: a,
              iconStyle: vX,
              slotStyle: bAs
            }),
            size: "sm",
            style: VWy,
            variant: "filled",
            children: jWy[c]
          })
        })]
      }) : null]
    }), p && l ? pAt("div", {
      className: "glass-78zum5 glass-ozqiw3 glass-6s0dn4 glass-11twubx glass-euugli",
      children: [pAt("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-11twubx glass-uxw1ft",
        children: [pAt($s, {
          color: "secondary",
          size: "sm",
          children: [p, " by"]
        }), BH(YWy, {
          avatarUrl: u,
          login: l
        }), BH($s, {
          color: "secondary",
          size: "sm",
          children: "on"
        })]
      }), BH($s, {
        color: "secondary",
        rootStyle: qWy.repository,
        size: "sm",
        truncate: !0,
        children: r.repo
      })]
    }) : null]
  });
}
function ZWy({
  lifecycle: e,
  metadata: t,
  prLink: n
}) {
  const i = _lr();
  return BH(XWy, {
    lifecycle: e,
    metadata: t,
    nowMs: i,
    prLink: n
  });
}
function QWy({
  children: e,
  prLink: t
}) {
  const [n, i] = DWy(!1),
    r = oJp(t.canonicalUrl),
    s = WWy({
      prUrl: t.canonicalUrl,
      enabled: !1
    }),
    o = r.kind === "known" || r.kind === "stale" ? r.title?.trim() : void 0,
    a = s.state?.title?.trim() || o,
    c = Ioa((l, u) => {
      i(l), l && !a && u.cancel();
    }, [a]);
  return BH(NDe, {
    content: a ? BH(F5o, {
      children: BH(ZWy, {
        lifecycle: r,
        metadata: s.state,
        prLink: t
      })
    }) : null,
    onOpenChange: c,
    open: n && !!a,
    placement: "bottom-start",
    children: e
  });
}
function JWy({
  children: e,
  prLink: t
}) {
  return XUo() === void 0 ? e : BH(QWy, {
    prLink: t,
    children: e
  });
}
gH(), Xhr(), I(), hi(), Qt(), S2();
function Roa(e) {
  return Vue(e) || Rul(e);
}
function eGy(e) {
  if (e.startsWith("//")) return !1;
  const t = jV(e);
  if (PEi(t)) return Roa(t);
  try {
    const n = Ae.parse(e, !0);
    return n.scheme && n.scheme !== ft.file && n.scheme !== ft.vscodeRemote ? !1 : Roa(n.scheme ? n.fsPath : e);
  } catch {
    return Roa(e);
  }
}
I(), mi();
import { createContext as tGy, useContext as nGy } from "./react-runtime/react/esm-index-production.js";
import { jsx as aJp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iGy() {
  return aJp(ki, {
    "aria-hidden": !0,
    name: "list-checks",
    style: vX
  });
}
var rGy = tGy(() => aJp(iGy, {}));
function sGy(e) {
  return nGy(rGy)(e);
}
I(), mi(), lit(), fB(), Mrt();
import { useCallback as cJp, useMemo as lJp } from "./react-runtime/react/esm-index-production.js";
I();
import { c as uJp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as dJp } from "./react-runtime/react/esm-index-production.js";
function rVn(e) {
  const t = uJp(4);
  let n;
  t[0] !== e ? (n = o => {
    const a = e.onChange(() => {
      o();
    });
    return () => a.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e.value ? (r = () => e.value, t[2] = e.value, t[3] = r) : r = t[3];
  const s = r;
  return dJp(i, s, s);
}
function lme(e) {
  const t = uJp(4);
  let n;
  t[0] !== e ? (n = o => {
    const a = e?.onChange(o);
    return () => a?.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e?.value ? (r = () => e?.value, t[2] = e?.value, t[3] = r) : r = t[3];
  const s = r;
  return dJp(i, s, s);
}
mne(), Ec(), kZ(), gH(), N_(), I(), mi(), ii(), wSn(), Qt();
import { createContext as hJp, useCallback as oGy, useContext as pJp, useEffect as aGy, useMemo as mJp, useState as gJp } from "./react-runtime/react/esm-index-production.js";
I(), we();
import { c as cGy } from "./react-runtime/react/esm-compiler-runtime-production.js";