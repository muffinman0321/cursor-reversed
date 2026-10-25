function p90(t) {
  const e = Number(t.totalCents) / 100;
  if (!Number.isFinite(e)) return null;
  const n = e === Math.floor(e) ? `$${Math.floor(e)}` : `$${e.toFixed(2)}`;
  return t.promoModelDisplayName ? `${n} free ${t.promoModelDisplayName} credits expired` : `${n} free credits expired`;
}
var n8g,
  i8g = L({
    "promoExpirationReminder.js"() {
      "use strict";

      E(), cws(), n8g = "cursor.creditGrantPrimaryDismissedPromos";
    }
  });
import { useEffect as QLi, useMemo as r8g, useRef as m90, useState as f90 } from "./react-runtime/react/esm-index-production.js";
function g90({
  activeGrants: t,
  availableModels: e,
  currentComposerModelId: n,
  composerMessageCount: i,
  storageService: r,
  usageLimitPolicyStatusService: s,
  composerLogService: o
}) {
  const [a, l] = KJ({
      storageService: r,
      key: n8g,
      scope: 0,
      target: 0,
      defaultValue: null
    }),
    [c, u] = f90(null);
  QLi(() => {
    let f = !1;
    try {
      s.addConsumer(), f = !0;
    } catch (g) {
      cKe(o, "failed to register usage-limit consumer", g);
    }
    return () => {
      if (f) try {
        s.removeConsumer();
      } catch (g) {
        cKe(o, "failed to remove usage-limit consumer", g);
      }
    };
  }, [s]);
  const d = r8g(() => {
    try {
      return u90(t);
    } catch (f) {
      return cKe(o, "failed to resolve active promo grant", f), null;
    }
  }, [t]);
  QLi(() => {
    try {
      if (!d) return;
      const f = Number(d.expiresAtMs);
      if (!Number.isFinite(f) || f <= 0) return;
      if (a?.grantId === d.grantId) {
        f > Date.now() && l(null);
        return;
      }
      if (!a && c === d.grantId) return;
      const g = Ut.setTimeout(() => {
        try {
          const _ = d90(d, e);
          if (n === null || _ !== null && n !== _) return;
          const b = {
            grantId: d.grantId,
            totalCents: d.totalCents.toString(),
            promoModelId: _
          };
          l(y => y?.grantId === b.grantId && y.totalCents === b.totalCents && y.promoModelId === b.promoModelId ? y : b);
        } catch (_) {
          cKe(o, "failed to apply promo expiration reminder", _);
        }
      }, Math.max(0, f - Date.now()));
      return () => Ut.clearTimeout(g);
    } catch (f) {
      cKe(o, "failed to schedule promo expiration reminder", f);
      return;
    }
  }, [e, n, c, a, l, d]), QLi(() => {
    if (c) try {
      (!d || d.grantId !== c) && u(null);
    } catch (f) {
      cKe(o, "failed to clear dismissed promo reminder guard", f);
    }
  }, [c, d]), QLi(() => {
    if (a) try {
      if (n === null) return;
      a.promoModelId !== null && n !== a.promoModelId && l(null);
    } catch (f) {
      cKe(o, "failed to clear promo reminder on model mismatch", f);
    }
  }, [n, a, l]);
  const h = r8g(() => {
      try {
        return h90(a);
      } catch (f) {
        return cKe(o, "failed to compute promo reminder payload", f), null;
      }
    }, [a]),
    p = m90(void 0);
  return QLi(() => {
    try {
      const f = p.current;
      p.current = i, f !== void 0 && i > f && h !== null && (u(h.grantId), l(null));
    } catch (f) {
      cKe(o, "failed to clear promo reminder after user message", f);
    }
  }, [i, h, l]), h;
}
var cKe,
  v90 = L({
    "usePromoExpirationReminder.react.js"() {
      "use strict";

      E(), Ns(), $Te(), i8g(), cKe = (t, e, n) => {
        t?.warn(`[usePromoExpirationReminder] ${e}`, n);
      };
    }
  });
import { useCallback as _90, useEffect as s8g, useLayoutEffect as b90, useMemo as Vws, useRef as o8g, useState as q4l } from "./react-runtime/react/esm-index-production.js";
import { createPortal as y90 } from "./react-runtime/react-dom/esm-index-production.js";
import { jsxs as zV, jsx as uBe, Fragment as a8g } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S90(t) {
  return new Date(t).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function k90({
  expiredReminder: t,
  expiredPromoModelDisplayName: e,
  hideUsageDollarAmounts: n,
  planUsage: i,
  spendLimitUsage: r
}) {
  const [s, o] = q4l(!1),
    [a, l] = q4l({
      x: 0,
      y: 0
    }),
    c = o8g(void 0);
  s8g(() => () => Ut.clearTimeout(c.current), []);
  const u = b => {
      Ut.clearTimeout(c.current);
      const y = b.currentTarget.getBoundingClientRect();
      l({
        x: y.left + y.width / 2,
        y: y.bottom + 8
      }), c.current = Ut.setTimeout(() => o(!0), 300);
    },
    d = () => {
      Ut.clearTimeout(c.current), o(!1);
    },
    h = i && n ? i.totalPercentUsed ?? i.usedPercentage ?? 0 : void 0,
    p = i && !n && i.limit > 0 ? Math.min(i.used / i.limit * 100, 100) : void 0,
    f = i !== null && i.used < i.limit,
    g = r && typeof r.limit == "number" && r.limit > 0 ? Math.min(r.percentage, 100) : void 0,
    _ = g !== void 0 && g < 100;
  return zV(a8g, {
    children: [zV("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "4px 0px",
        minWidth: "236px",
        fontSize: "12px",
        fontWeight: "400"
      },
      children: [t ? zV("div", {
        style: {
          color: "var(--cursor-text-secondary)"
        },
        children: ["You will now be charged for usage on", " ", e ?? "this model", "."]
      }) : null, i && h !== void 0 ? zV("div", {
        style: {
          color: "var(--cursor-text-secondary)"
        },
        children: ["Included usage: ", Math.round(h), "%"]
      }) : null, i && p !== void 0 ? zV("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        },
        children: [zV("div", {
          children: [zV("span", {
            style: {
              color: "var(--cursor-text-secondary)"
            },
            children: ["$", oDe(i.used)]
          }), zV("span", {
            style: {
              color: "var(--cursor-text-tertiary)"
            },
            children: [" ", "/ $", i.limit, " included usage"]
          })]
        }), zV("div", {
          style: {
            width: "100%",
            height: "4px",
            display: "flex",
            gap: "3px",
            overflow: "hidden"
          },
          children: [p > 0 ? uBe("div", {
            style: {
              height: "100%",
              width: `calc(${p}% - ${f ? 3 : 0}px)`,
              background: "var(--vscode-progressBar-background)",
              borderRadius: "1px",
              transition: "width 0.2s ease",
              minWidth: "2px"
            }
          }) : null, f ? uBe("div", {
            style: {
              height: "100%",
              flex: 1,
              background: "var(--cursor-bg-secondary)",
              borderRadius: "1px"
            }
          }) : null]
        })]
      }) : null, r && g !== void 0 ? zV("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        },
        children: [zV("div", {
          children: [zV("span", {
            style: {
              color: "var(--cursor-text-secondary)"
            },
            children: ["$", oDe(r.used)]
          }), zV("span", {
            style: {
              color: "var(--cursor-text-tertiary)"
            },
            children: [" ", "/ $", r.limit, " on-demand usage"]
          })]
        }), zV("div", {
          style: {
            width: "100%",
            height: "4px",
            display: "flex",
            gap: "3px",
            overflow: "hidden"
          },
          children: [g > 0 ? uBe("div", {
            style: {
              height: "100%",
              width: `calc(${g}% - ${_ ? 3 : 0}px)`,
              background: "var(--vscode-progressBar-background)",
              borderRadius: "1px",
              transition: "width 0.2s ease",
              minWidth: "2px"
            }
          }) : null, _ ? uBe("div", {
            style: {
              height: "100%",
              flex: 1,
              background: "var(--cursor-bg-secondary)",
              borderRadius: "1px"
            }
          }) : null]
        })]
      }) : null, i?.bonus ? zV("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "4px"
        },
        children: [zV("span", {
          style: {
            color: "var(--cursor-text-green-primary)"
          },
          children: ["+$", oDe(i.bonus), " free usage"]
        }), zV("span", {
          style: {
            color: "var(--cursor-text-tertiary)"
          },
          children: [" ", "on us", " "]
        }), i.bonusTooltip ? uBe("span", {
          className: ni.asClassName(yt.question),
          onMouseEnter: u,
          onMouseLeave: d,
          style: {
            cursor: "pointer",
            fontSize: "17px",
            lineHeight: "1",
            color: "var(--cursor-text-tertiary)"
          }
        }) : null]
      }) : null, i?.billingCycleEnd ? zV("div", {
        style: {
          color: "var(--cursor-text-tertiary)"
        },
        children: ["Resets ", S90(i.billingCycleEnd)]
      }) : null]
    }), s && i?.bonusTooltip ? uBe("div", {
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
function w90({
  composerDataHandle: t,
  services: e,
  autoBucketModels: n
}) {
  const i = e.reactiveStorageService.applicationUserPersistentStorage;
  let r = !1;
  try {
    r = kTi({
      hasAutoSpillover: i.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: i.hasTieredSelfServeTeamSpillover,
      membershipType: i.membershipType ?? e.cursorAuthenticationService.membershipType()
    });
  } catch (l) {
    e.composerLogService?.error("Error checking if user has separate usage bars feature enabled", l);
  }
  let s = null;
  try {
    s = e.modelConfigService.getModelConfig("composer").modelName;
  } catch (l) {
    e.composerLogService?.error("Error checking if Auto model is selected", l);
  }
  const o = t?.data.modelConfig?.modelName,
    a = o && o.length > 0 ? o : s;
  return {
    isInSeparateUsageBarsGroup: r,
    hideUsageDollarAmounts: i.hasTieredSelfServeTeamSpillover === !0,
    isAutoModelSelected: s !== null && n.includes(s),
    currentComposerModelId: a,
    availableModels: e.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: "composer"
    }),
    activeGrants: e.usageLimitPolicyStatusService.activeGrants() ?? [],
    composerMessageCount: t?.data.fullConversationHeadersOnly.length ?? 0
  };
}
function l8g({
  displayMessage: t,
  autoModelSelectedDisplayMessage: e,
  namedModelSelectedDisplayMessage: n,
  autoBucketModels: i,
  planUsage: r,
  spendLimitUsage: s,
  displayMode: o = "auto",
  rootStyle: a,
  variant: l = "default",
  usageDisplayEnabled: c,
  composerDataHandle: u,
  onGlassCardOpen: d,
  autoTitle: h,
  apiTitle: p,
  services: f
}) {
  const g = Vws(() => ({
      composerDataHandle: u,
      services: f,
      autoBucketModels: i
    }), [i, u, f]),
    _ = zl(g, w90),
    b = g90({
      activeGrants: _.activeGrants,
      availableModels: _.availableModels,
      currentComposerModelId: _.currentComposerModelId,
      composerMessageCount: _.composerMessageCount,
      storageService: f.storageService,
      usageLimitPolicyStatusService: f.usageLimitPolicyStatusService,
      composerLogService: f.composerLogService
    }),
    y = Vws(() => {
      try {
        return b?.promoModelId ? _.availableModels.find(j => j.name === b.promoModelId)?.clientDisplayName ?? b.promoModelId : null;
      } catch (U) {
        return f.composerLogService?.warn("[ComposerUsageStatusBar] failed to resolve promo model display name", U), null;
      }
    }, [b, _.availableModels, f.composerLogService]),
    S = Vws(() => !_.isInSeparateUsageBarsGroup || !r || r.autoPercentUsed === void 0 && r.apiPercentUsed === void 0 ? null : a90({
      autoTitle: yNo(h),
      apiTitle: SNo(p),
      autoPercentUsed: r.autoPercentUsed ?? 0,
      apiPercentUsed: r.apiPercentUsed ?? 0
    }), [p, h, r, _.isInSeparateUsageBarsGroup]),
    k = l90({
      isInSeparateUsageBarsGroup: _.isInSeparateUsageBarsGroup,
      isAutoModelSelected: _.isAutoModelSelected,
      displayMessage: t,
      autoModelSelectedDisplayMessage: e,
      namedModelSelectedDisplayMessage: n,
      spilloverCurrentUsageMessage: S
    }),
    w = Vws(() => {
      try {
        return b ? p90({
          totalCents: b.totalCents,
          promoModelDisplayName: y
        }) : null;
      } catch (U) {
        return f.composerLogService?.warn("[ComposerUsageStatusBar] failed to format promo expiration message", U), null;
      }
    }, [y, b, f.composerLogService]),
    I = J7g({
      displayMode: o,
      hasExpiredPromoReminder: b !== null,
      usageDisplayEnabled: c,
      planUsage: r,
      spendLimitUsage: s,
      isInSeparateUsageBarsGroup: _.isInSeparateUsageBarsGroup,
      isAutoModelSelected: _.isAutoModelSelected
    }) && (k !== null || w !== null),
    [A, P] = q4l(null),
    M = o8g(null),
    N = _90(() => {
      M.current?.dispose(), M.current = null, f.hoverService.hideHover(), P(null);
    }, [f.hoverService]);
  b90(() => {
    if (A) return M.current = f.hoverService.showInstantHover({
      target: A.target,
      appearance: {
        compact: !0,
        showPointer: !1
      },
      content: A.container,
      position: {
        hoverPosition: $u.ABOVE
      },
      persistence: {
        sticky: !0,
        hideOnHover: !1,
        hideOnKeyDown: !1
      },
      additionalClasses: ["composer-thinking-hover-tooltip", "composer-usage-limit-popover", "no-max-width"]
    }) ?? null, () => {
      M.current?.dispose(), M.current = null, f.hoverService.hideHover();
    };
  }, [A, f.hoverService]), s8g(() => {
    if (!A) return;
    const U = A.target.ownerDocument.defaultView ?? Ut,
      j = $ => {
        o90({
          eventPath: $.composedPath(),
          targetWindow: U,
          usageTriggerElement: A.target
        }) && N();
      };
    return U.addEventListener("click", j, !0), () => U.removeEventListener("click", j, !0);
  }, [N, A]);
  const O = U => {
    if (l === "glass" && d) {
      d();
      return;
    }
    if (_.isInSeparateUsageBarsGroup) {
      f.uiOverlayService.setSettingsOpenData({
        openTab: "plan-usage"
      }), f.aiSettingsService.openPopup();
      return;
    }
    if (!r && !s && !b) return;
    const j = U.currentTarget.ownerDocument.createElement("div");
    j.style.width = "fit-content", P({
      container: j,
      target: U.currentTarget
    });
  };
  return zV(a8g, {
    children: [I ? uBe("div", {
      style: {
        ...(l === "glass" ? {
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
      children: zV("span", {
        className: "transition-colors duration-100 hover:text-[var(--cursor-text-primary)]",
        onClick: O,
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: l === "glass" ? "0px" : "4px 0px",
          cursor: "pointer",
          fontSize: l === "glass" ? "12px" : "11px",
          lineHeight: l === "glass" ? "150%" : "16px",
          fontWeight: "400",
          zIndex: 10
        },
        children: [l !== "glass" ? uBe("span", {
          "aria-hidden": "true",
          className: "cursor-icon ui-icon",
          style: c8g
        }) : null, uBe("span", {
          children: w ?? k
        }), l === "glass" ? uBe("span", {
          "aria-hidden": "true",
          className: ni.asClassName(yt.chevronRight),
          style: {
            flexShrink: 0,
            fontSize: "18px",
            lineHeight: "1"
          }
        }) : null]
      })
    }) : null, A ? y90(uBe(k90, {
      expiredPromoModelDisplayName: y,
      expiredReminder: b,
      hideUsageDollarAmounts: _.hideUsageDollarAmounts,
      planUsage: r,
      spendLimitUsage: s
    }), A.container) : null]
  });
}
var c8g,
  u8g = L({
    "ComposerUsageStatusBar.react.js"() {
      "use strict";

      E(), _a(), Rt(), x0(), Ns(), vs(), na(), Hm(), WTe(), p5(), r90(), t8g(), i8g(), v90(), c8g = {
        "--cursor-icon-content": `"${ane("gauge")}"`,
        "--icon-size": "14px"
      };
    }
  });
import C90 from "./react-runtime/react/esm-index-production.js";
import { flushSync as d8g } from "./react-runtime/react-dom/esm-index-production.js";
import T90 from "./react-runtime/react-dom/esm-client-production.js";
function E90(t) {
  if (!t) return;
  const e = {};
  for (const [n, i] of Object.entries(t)) {
    const r = n.startsWith("--") ? n : n.replace(/-([a-z])/g, (s, o) => o.toUpperCase());
    e[r] = i;
  }
  return e;
}
function YJA(t) {}
function h8g(t) {
  try {
    d8g(() => {
      t.unmount();
    });
  } catch (e) {
    try {
      t.unmount();
    } catch (n) {
      queueMicrotask(() => {
        try {
          t.unmount();
        } catch (i) {}
      });
    }
  }
}
function p8g(t) {
  const e = as(),
    n = AMi("auto_spillover_ui_config", "autoTitle"),
    i = AMi("auto_spillover_ui_config", "apiTitle"),
    r = {
      aiSettingsService: e.aiSettingsService,
      cursorAuthenticationService: e.cursorAuthenticationService,
      hoverService: e.hoverService,
      modelConfigService: e.modelConfigService,
      reactiveStorageService: e.reactiveStorageService,
      storageService: e.storageService,
      uiOverlayService: e.uiOverlayService,
      usageLimitPolicyStatusService: e.usageLimitPolicyStatusService,
      composerLogService: e.composerLogService
    },
    s = vt(() => E90(t.style));
  let o, a;
  const l = c => {
    if (o === void 0) return;
    const u = o;
    d8g(() => {
      u.render(C90.createElement(l8g, c));
    });
  };
  return jn(q_(() => [t.displayMessage, t.autoModelSelectedDisplayMessage, t.namedModelSelectedDisplayMessage, t.autoBucketModels, t.planUsage, t.spendLimitUsage, t.displayMode, t.usageDisplayEnabled, t.composerDataHandle?.(), s(), n(), i()], ([c, u, d, h, p, f, g, _, b, y, S, k]) => {
    l({
      apiTitle: k,
      autoBucketModels: h,
      autoModelSelectedDisplayMessage: u,
      autoTitle: S,
      composerDataHandle: b,
      displayMessage: c,
      displayMode: g,
      namedModelSelectedDisplayMessage: d,
      planUsage: p,
      rootStyle: y,
      services: r,
      spendLimitUsage: f,
      usageDisplayEnabled: _
    });
  }, {
    defer: !0
  })), Zn(() => {
    if (a = void 0, o === void 0) return;
    const c = o;
    o = void 0, h8g(c);
  }), (() => {
    var c = m8g();
    return td(u => {
      if (u !== void 0 && !(a === u && o !== void 0)) {
        if (o !== void 0) {
          const d = o;
          o = void 0, h8g(d);
        }
        a = u, o = T90.createRoot(u), l({
          apiTitle: i(),
          autoBucketModels: t.autoBucketModels,
          autoModelSelectedDisplayMessage: t.autoModelSelectedDisplayMessage,
          autoTitle: n(),
          composerDataHandle: t.composerDataHandle?.(),
          displayMessage: t.displayMessage,
          displayMode: t.displayMode,
          namedModelSelectedDisplayMessage: t.namedModelSelectedDisplayMessage,
          planUsage: t.planUsage,
          rootStyle: s(),
          services: r,
          spendLimitUsage: t.spendLimitUsage,
          usageDisplayEnabled: t.usageDisplayEnabled
        });
      }
    }, c), c.style.setProperty("display", "contents"), c;
  })();
}
var m8g,
  f8g = L({
    "ComposerUsageStatusBar.js"() {
      "use strict";

      E(), ut(), ut(), _i(), c5(), gMn(), Vo(), u8g(), m8g = Ct("<div data-composer-react-lifecycle-host=usage-status-bar>"), fMi();
    }
  });
function g8g(t) {
  return t.kind === "undirected" ? 0 : t.direction;
}
var z4l,
  v8g,
  V4l = L({
    "geometry.ts"() {
      "use strict";

      E(), z4l = {
        kind: "undirected"
      }, v8g = 9007199254740991;
    }
  });
function K4l(t, e) {
  return Math.min(Math.max(e, 0), Math.max(0, t));
}
function I90(t) {
  return {
    ...{
      rowIndex: t.rowIndex,
      stableIdentity: t.row.stableIdentity,
      rowKey: t.row.rowKey,
      bubbleId: t.row.bubbleIds[0],
      collapseStableKey: t.row.collapseStableKey,
      edgeOffset: t.edgeOffset,
      viewportOffsetPx: t.viewportOffsetPx
    },
    mode: "read",
    edge: "top"
  };
}
function x90(t) {
  let e = 0,
    n = t.measurements.length - 1,
    i = -1;
  for (; e <= n;) {
    const o = Math.floor((e + n) / 2),
      a = t.measurements[o];
    if (a === void 0) return;
    a.end > t.scrollOffset + AR ? (i = o, n = o - 1) : e = o + 1;
  }
  if (i < 0) return;
  const r = t.measurements[i],
    s = r === void 0 ? void 0 : t.rows[r.index];
  if (!(r === void 0 || s === void 0)) return I90({
    row: s,
    rowIndex: r.index,
    edgeOffset: r.start,
    viewportOffsetPx: r.start - t.scrollOffset
  });
}
function Kws(t) {
  const e = t.isRowIndexUsable ?? (() => !0),
    n = c => c.stableIdentity === t.anchor.stableIdentity || c.collapseStableKey === t.anchor.collapseStableKey || c.rowKey === t.anchor.rowKey || t.anchor.bubbleId !== void 0 && c.bubbleIds.includes(t.anchor.bubbleId),
    i = t.rows[t.anchor.rowIndex];
  if (i !== void 0 && n(i) && e(t.anchor.rowIndex)) return t.anchor.rowIndex;
  const r = c => {
      for (let u = 0; u < t.rows.length; u++) {
        const d = t.rows[u];
        if (!(d === void 0 || !c(d) || !e(u))) return u;
      }
    },
    s = r(c => c.stableIdentity === t.anchor.stableIdentity);
  if (s !== void 0) return s;
  const o = r(c => c.collapseStableKey === t.anchor.collapseStableKey);
  if (o !== void 0) return o;
  const a = r(c => c.rowKey === t.anchor.rowKey);
  if (a !== void 0) return a;
  const l = t.anchor.bubbleId;
  if (l !== void 0) return r(c => c.bubbleIds.includes(l));
}
function A90(t) {
  if (t.anchor === void 0) return {
    kind: "skip",
    reason: "no-anchor"
  };
  if (!t.initReady) return {
    kind: "skip",
    reason: "not-ready"
  };
  if (t.pinnedFollowing) return {
    kind: "skip",
    reason: "pinned-following"
  };
  if (t.anchor.mode === "bottom") return {
    kind: "rebase",
    anchorDisposition: "rebase-read"
  };
  if (t.anchor.mode === "read" && t.isStreaming) return {
    kind: "skip",
    reason: "streaming-hold"
  };
  const e = t.anchor.mode === "preserve-once" ? "rebase-read" : "retain";
  if (t.resolvedOffset === void 0) return {
    kind: "rebase",
    anchorDisposition: e
  };
  let n;
  switch (t.anchor.mode) {
    case "read":
      n = K4l(t.liveScrollTop + t.resolvedOffset - t.anchor.edgeOffset, t.maxScrollTop);
      break;
    case "preserve-once":
      n = K4l(t.resolvedOffset - t.anchor.viewportOffsetPx, t.maxScrollTop);
      break;
  }
  const i = n - t.liveScrollTop;
  if (Math.abs(i) < AR) return {
    kind: "noop",
    anchorDisposition: e
  };
  if (t.anchor.mode === "read" && t.isUserScrolling && t.userScrollDir > 0 && i < 0) {
    const r = Math.max(t.structuralDeltaPx?.() ?? 0, i);
    if (Math.abs(r) < AR) return {
      kind: "skip",
      reason: "user-scrolling"
    };
    const s = K4l(t.liveScrollTop + r, t.maxScrollTop);
    return {
      kind: "adjust",
      targetScrollTop: s,
      deltaPx: s - t.liveScrollTop,
      anchorDisposition: e
    };
  }
  return {
    kind: "adjust",
    targetScrollTop: n,
    deltaPx: i,
    anchorDisposition: e
  };
}
var AR,
  EAt = L({
    "viewport-anchor.ts"() {
      "use strict";

      E(), AR = 1;
    }
  });
function R90(t) {
  return t < 0 ? -1 : t > 0 ? 1 : 0;
}
function _8g(t) {
  return t.isUserPointerDown || t.msSinceUserScrollInput <= t.userInputWindowMs;
}
function P90(t, e) {
  const n = g8g(t.userInput);
  return _8g(t) && (n === 0 || e === 0 || n === e);
}
function M90(t) {
  if (!t.isScrolling) return {
    kind: "settled"
  };
  if (t.isProgrammaticScrollActive) return {
    kind: "programmatic"
  };
  const e = R90(t.clampedOffset - t.lastObservedScrollOffset);
  return P90(t, e) ? {
    kind: "reader",
    direction: e
  } : t.viewportHeight !== t.lastObservedViewportHeight ? {
    kind: "geometry-change",
    of: "viewport"
  } : Math.abs(t.totalHeight - t.lastObservedTotalHeight) > t.nearBottomThresholdPx ? {
    kind: "geometry-change",
    of: "content"
  } : {
    kind: "foreign",
    direction: e
  };
}
function b8g(t) {
  const e = t.totalHeight - t.clampedOffset - t.viewportHeight,
    n = e <= t.nearBottomThresholdPx,
    i = M90(t),
    r = n && t.totalHeight - t.viewportHeight < t.lastObservedTotalHeight - t.lastObservedViewportHeight,
    s = i.kind === "reader" ? i.direction === -1 && !r : i.kind === "foreign" && i.direction === -1 && !n;
  if (t.isReady && s) return {
    atBottom: n,
    attribution: i,
    event: {
      kind: "release-requested",
      reason: i.kind === "reader" ? "attributed-scroll-away" : "unattributed-scroll-away"
    }
  };
  const o = t.userInput.kind === "scroll" && t.userInput.direction === -1 && t.msSinceUserScrollInput <= t.userInputWindowMs && t.clampedOffset < AR && e >= AR;
  if (t.isReady && o) return {
    atBottom: n,
    attribution: i,
    event: {
      kind: "release-requested",
      reason: "scroll-away-at-top-edge"
    }
  };
  const a = t.totalHeight < t.lastObservedTotalHeight,
    c = t.lastObservedTotalHeight - t.lastObservedScrollOffset - t.lastObservedViewportHeight <= t.nearBottomThresholdPx,
    u = t.allowAutomaticRelatch && a && c,
    d = t.allowAutomaticRelatch && i.kind === "settled" && !_8g(t) && !(a && !c),
    h = t.allowScrollRangeClosedRelatch && t.totalHeight - t.viewportHeight <= t.nearBottomThresholdPx && t.lastObservedTotalHeight - t.lastObservedViewportHeight > t.nearBottomThresholdPx;
  let p;
  return i.kind === "reader" && i.direction === 1 ? p = "attributed-scroll-to-bottom" : i.kind === "foreign" && i.direction === 1 ? p = "unattributed-scroll-to-bottom" : u ? p = "content-shrink-at-bottom" : d ? p = "idle-at-bottom" : h && (p = "scroll-range-closed"), t.isReady && n && p !== void 0 ? {
    atBottom: n,
    attribution: i,
    event: {
      kind: "pin-requested",
      reason: p
    }
  } : {
    atBottom: n,
    attribution: i,
    event: {
      kind: "neutral",
      reason: t.isReady ? i.kind === "programmatic" ? "programmatic-scroll" : n ? "near-bottom" : "unqualified-observation" : "not-ready"
    }
  };
}
function y8g(t, e) {
  switch (e.kind) {
    case "release-requested":
      return t.kind === "pinned" ? {
        state: {
          kind: "released"
        },
        reason: {
          kind: "released",
          reason: e.reason
        }
      } : {
        state: t,
        reason: {
          kind: "retained",
          reason: "already-released"
        }
      };
    case "pin-requested":
      return t.kind === "released" ? {
        state: {
          kind: "pinned"
        },
        reason: {
          kind: "pinned",
          reason: e.reason
        }
      } : {
        state: t,
        reason: {
          kind: "retained",
          reason: "already-pinned"
        }
      };
    case "neutral":
      return {
        state: t,
        reason: {
          kind: "retained",
          reason: e.reason
        }
      };
    default:
      {
        const n = e;
        throw new TypeError(`unknown bottom pin event ${JSON.stringify(n)}`);
      }
  }
}
var S8g = L({
  "bottom-pin.ts"() {
    "use strict";

    E(), V4l(), EAt();
  }
});
function Wie(t) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError(`committedPx requires a finite non-negative number, got ${t}`);
  return Math.round(t);
}
function Yws(t) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError(`estimatePx requires a finite non-negative number, got ${t}`);
  return t;
}
function Xws(t) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError(`driftPx requires a finite non-negative number, got ${t}`);
  return t;
}
function Jle(t) {
  if (t.length === 0) throw new RangeError("rowId requires a non-empty string");
  return t;
}
function ZLi(t) {
  if (t.length === 0) throw new RangeError("partId requires a non-empty string");
  return t;
}
function JLi(t) {
  return L90(t, "revisionId");
}
function k8g(t) {
  if (t.length === 0) throw new RangeError("typographyEpoch requires a non-empty string");
  return t;
}
function D90(t) {
  return Zws(t, "CommitId");
}
function w8g(t) {
  return Zws(t, "MeasurementOrder");
}
function N90(t) {
  return Zws(t, "NavigationId");
}
function Y4l(t) {
  return Zws(t, "RevisionId");
}
function Qws(t, e) {
  return t + e;
}
function L90(t, e) {
  if (!Number.isSafeInteger(t) || t < 0) throw new RangeError(`${e} requires a non-negative safe integer, got ${t}`);
  return t;
}
function Zws(t, e) {
  if (!Number.isSafeInteger(t) || t < 0 || t >= Number.MAX_SAFE_INTEGER) throw new RangeError(`${e} cannot advance from ${t}`);
  return t + 1;
}
var C8g,
  T8g,
  E8g,
  kNn,
  aDe = L({
    "brands.ts"() {
      "use strict";

      E(), C8g = 0, T8g = 0, E8g = 0, kNn = 0;
    }
  });
function I8g(t) {
  return JSON.stringify([t.schemaVersion, t.contentWidthPx, t.typography, t.zoomFactor, t.dprBucket]);
}
function O90(t) {
  let e = 3735928559,
    n = 1103547991;
  for (let i = 0; i < t.length; i++) {
    const r = t.charCodeAt(i);
    e = Math.imul(e ^ r, 2654435761), n = Math.imul(n ^ r, 1597334677);
  }
  return e = Math.imul(e ^ e >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(e ^ e >>> 13, 3266489909), (n >>> 0).toString(36) + "-" + (e >>> 0).toString(36);
}
function F90(t) {
  return `${t.schemaVersion}:${t.contentWidthPx}:${t.zoomFactor}:${t.dprBucket}:${O90(I8g(t))}`;
}
function Jws(t) {
  return {
    ...t,
    id: F90(t)
  };
}
function B90(t, e) {
  return Jws({
    contentWidthPx: e,
    typography: t.typography,
    zoomFactor: t.zoomFactor,
    dprBucket: t.dprBucket,
    schemaVersion: t.schemaVersion
  });
}
var X4l = L({
  "environment.ts"() {
    "use strict";

    E();
  }
});
function eCs({
  prev: t,
  next: e
}) {
  const n = Math.min(t.length, e.length);
  let i = 0;
  for (; i < n && t[i] === e[i];) i++;
  let r = 0;
  for (; r < n - i && t[t.length - 1 - r] === e[e.length - 1 - r];) r++;
  return {
    at: i,
    removedCount: t.length - i - r,
    insertedCount: e.length - i - r
  };
}
function tCs(t) {
  const e = new Map();
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    if (i !== void 0) {
      if (e.has(i.rowId)) throw A8g(i.rowId, n);
      e.set(i.rowId, n);
    }
  }
  return {
    derivation: {
      kind: "fresh"
    },
    depth: 0,
    indexOf: n => e.get(n)
  };
}
function U90(t, e) {
  return x8g(t, eCs(e), e);
}
function x8g(t, e, {
  prev: n,
  next: i
}) {
  if (j90(e, n, i)) return t.derivation.kind === "shared" ? t : {
    ...t,
    derivation: {
      kind: "shared"
    }
  };
  if (t.depth >= R8g || e.insertedCount * 4 > i.length) return tCs(i);
  const {
      at: r,
      removedCount: s,
      insertedCount: o
    } = e,
    a = new Map();
  for (let c = r; c < r + o; c++) {
    const u = i[c];
    if (u === void 0) continue;
    const d = t.indexOf(u.rowId);
    if (a.has(u.rowId) || d !== void 0 && (d < r || d >= r + s)) throw A8g(u.rowId, c);
    a.set(u.rowId, c);
  }
  const l = o - s;
  return {
    derivation: {
      kind: "spliced",
      at: r,
      removedCount: s,
      insertedCount: o
    },
    depth: t.depth + 1,
    indexOf: c => {
      const u = a.get(c);
      if (u !== void 0) return u;
      const d = t.indexOf(c);
      return d === void 0 || d < r ? d : d < r + s ? void 0 : d + l;
    }
  };
}
function j90(t, e, n) {
  if (t.removedCount !== t.insertedCount) return !1;
  for (let i = t.at; i < t.at + t.insertedCount; i++) if (e[i]?.rowId !== n[i]?.rowId) return !1;
  return !0;
}
function A8g(t, e) {
  return new RangeError(`duplicate rowId "${t}" at index ${e}`);
}
var R8g,
  Q4l = L({
    "row-positions.ts"() {
      "use strict";

      E(), R8g = 32;
    }
  });
function wNn(t, e = kNn, n) {
  const i = nCs.get(t);
  if (i !== void 0 && i.gapPx === e) return i.index;
  const r = $90(t, n),
    s = H90(t, e, r);
  return nCs.set(t, {
    gapPx: e,
    index: s,
    positions: r
  }), s;
}
function $90(t, e) {
  if (e === void 0) return tCs(t);
  const n = nCs.get(e.derivedFrom);
  return n === void 0 ? tCs(t) : U90(n.positions, {
    prev: e.derivedFrom,
    next: t
  });
}
function H90(t, e, n) {
  const i = new Array(t.length);
  let r = 0;
  for (let l = 0; l < t.length; l++) {
    const c = t[l];
    c !== void 0 && (i[l] = r, r += c.heightPx + (l < t.length - 1 ? c.gapAfterPx ?? e : 0));
  }
  const s = Wie(r),
    o = l => {
      const c = n.indexOf(l);
      return c !== void 0 && t[c]?.rowId === l ? c : void 0;
    },
    a = l => {
      if (t.length === 0 || l < 0) return t.length === 0 ? -1 : 0;
      let c = 0,
        u = t.length - 1;
      for (; c < u;) {
        const d = c + u + 1 >> 1;
        (i[d] ?? 0) <= l ? c = d : u = d - 1;
      }
      return c;
    };
  return {
    rowCount: t.length,
    totalSizePx: s,
    derivation: n.derivation,
    indexOf: o,
    offsetOf: l => {
      const c = o(l);
      return c === void 0 ? void 0 : Wie(i[c] ?? 0);
    },
    offsetAt: l => {
      const c = i[l];
      if (c === void 0) throw new RangeError(`row index ${l} out of bounds (count ${t.length})`);
      return Wie(c);
    },
    heightAt: l => {
      const c = t[l];
      if (c === void 0) throw new RangeError(`row index ${l} out of bounds (count ${t.length})`);
      return c.heightPx;
    },
    indexAtOffset: a
  };
}
var nCs,
  Z4l = L({
    "layout-index.ts"() {
      "use strict";

      E(), aDe(), Q4l(), nCs = new WeakMap();
    }
  });
function P8g(t) {
  const e = W90(t.part.policy);
  if (e !== void 0 && t.measurementOrder <= e) return {
    kind: "rejected",
    reason: "stale-order",
    part: t.part,
    latestMeasurementOrder: e
  };
  const n = Wie(t.measuredPx),
    i = t.measuredPx - t.part.committedPx,
    r = G90(t.part.policy, t.measurementOrder),
    s = {
      ...t.part,
      policy: r
    };
  if (Math.abs(i) <= t.tolerancePx) return {
    kind: "ignored",
    reason: "within-tolerance",
    part: {
      ...t.part,
      policy: q90(r, t.provisional)
    }
  };
  if (i < 0 && t.shrinkPolicy.kind === "blocked-placeholder") return {
    kind: "ignored",
    reason: "placeholder-shrink",
    part: s
  };
  switch (t.part.policy.kind) {
    case "settled-uncorrected":
      return {
        kind: "applied",
        part: {
          ...t.part,
          committedPx: n,
          policy: t.provisional ? r : {
            kind: "settled-corrected",
            measurementOrder: t.measurementOrder,
            lateGrowth: t.part.policy.lateGrowth
          }
        }
      };
    case "settled-corrected":
      {
        const o = t.part.policy.lateGrowth;
        return o === "admit" && i > 0 || o === "follow" ? {
          kind: "applied",
          part: {
            ...t.part,
            committedPx: n,
            policy: {
              kind: "settled-corrected",
              measurementOrder: t.measurementOrder,
              lateGrowth: o
            }
          }
        } : {
          kind: "rejected",
          reason: "settled-oscillation",
          part: s,
          latestMeasurementOrder: t.measurementOrder
        };
      }
    case "monotonic-streaming":
      return t.part.policy.hasAdmittedSample && i < 0 ? {
        kind: "ignored",
        reason: "streaming-shrink",
        part: s
      } : {
        kind: "applied",
        part: {
          ...t.part,
          policy: t.provisional ? {
            kind: "monotonic-streaming",
            observation: iCs(t.measurementOrder),
            hasAdmittedSample: t.part.policy.hasAdmittedSample,
            awaitsConfirmation: !0
          } : {
            kind: "monotonic-streaming",
            observation: iCs(t.measurementOrder),
            hasAdmittedSample: !0
          },
          committedPx: n
        }
      };
    default:
      {
        const o = t.part.policy;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(o)}`);
      }
  }
}