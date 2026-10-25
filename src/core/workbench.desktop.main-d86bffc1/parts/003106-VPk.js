function VPk(e) {
  const t = qi(zs),
    n = qi(m1),
    i = UPk(null),
    [r, s] = kJn(""),
    [o, a] = kJn(),
    [c, l] = kJn(-1),
    [u, h] = kJn(e.currentTab);
  u !== e.currentTab && (h(e.currentTab), l(-1));
  const p = WFe(r) === "",
    g = BPk(() => p ? [] : wPk(e.searchRows, r), [p, e.searchRows, r]),
    f = TPk(o, g);
  i9m(x => {
    x.add(n.focusSettingsSearchRequest.event(() => {
      i.current?.focus();
    }));
  }, [n]);
  const v = x => {
      const A = WFe(x) === "";
      WFe(x) !== WFe(r) && a(void 0), s(x), l(-1), A !== p && e.onSearchActiveChange(!A);
    },
    b = x => {
      e.onActivateTab(x), l(-1);
    },
    y = x => {
      v(""), e.onSelectSearchResult(x);
    },
    w = x => {
      if (x.key === "Escape") {
        x.preventDefault(), i.current?.blur(), e.onEscape();
        return;
      }
      if (p) {
        const A = e.navModel.visibleTabs,
          M = A.length;
        x.key === "ArrowDown" ? (x.preventDefault(), l(D => D + 1 >= M ? 0 : D + 1)) : x.key === "ArrowUp" ? (x.preventDefault(), l(D => D - 1 < 0 ? M - 1 : D - 1)) : x.key === "Enter" && (x.preventDefault(), c >= 0 && c < M && b(A[c]));
        return;
      }
      g.length !== 0 && (x.key === "ArrowDown" ? (x.preventDefault(), a(e9m(f, g, 1))) : x.key === "ArrowUp" ? (x.preventDefault(), a(e9m(f, g, -1))) : x.key === "Enter" && (x.preventDefault(), y(EPk(f, g) ?? g[0])));
    },
    E = x => ({
      onMouseEnter: A => e.onItemHover(A.currentTarget, x),
      onMouseLeave: () => e.onItemHoverEnd()
    });
  return qsn(s9m, {
    children: [e.isCompactSidebar ? null : L9("div", {
      className: "cursor-settings-sidebar-search",
      children: L9("input", {
        className: "cursor-settings-sidebar-search-input",
        onBlur: () => l(-1),
        onChange: x => v(x.currentTarget.value),
        onKeyDown: w,
        placeholder: e.searchPlaceholder,
        ref: i,
        style: {
          width: "100%",
          padding: "6px",
          boxSizing: "border-box",
          fontSize: "12px",
          fontFamily: "inherit",
          border: "1px solid var(--cursor-stroke-tertiary)",
          background: "var(--cursor-bg-quaternary)",
          color: "var(--cursor-text-primary)",
          borderRadius: "6px"
        },
        type: "text",
        value: r
      })
    }), L9("div", {
      className: "cursor-settings-sidebar-cells",
      children: p ? e.navModel.visibleTabs.map((x, A) => {
        const M = x === e.currentTab,
          D = M || A === c,
          L = e.navModel.tabTitles[x],
          O = e.navModel.tabNotificationCount(x);
        return qsn(NPk, {
          children: [qsn("div", {
            className: "cursor-settings-sidebar-cell cursor-settings-sidebar-nav-cell",
            onClick: () => b(x),
            style: {
              backgroundColor: D ? "var(--cursor-bg-quaternary)" : "transparent",
              color: D ? M ? "var(--cursor-text-primary)" : "var(--cursor-text-secondary)" : void 0
            },
            ...E(L),
            children: [L9("i", {
              className: "cursor-icon ui-icon",
              style: wJn(Lhm[x], D ? M ? "var(--cursor-icon-primary)" : "var(--cursor-icon-secondary)" : "var(--cursor-icon-tertiary)")
            }), L9("span", {
              className: "cursor-settings-sidebar-cell-label",
              title: L,
              children: L
            }), pya(x) || HKn(x) ? L9("i", {
              className: "cursor-icon ui-icon cursor-settings-sidebar-link-external",
              style: wJn("arrow-right-up", "var(--cursor-icon-quaternary)")
            }) : null, O ? L9("span", {
              className: "cursor-settings-sidebar-cell-notification-badge",
              children: O
            }) : null]
          }), e.navModel.tabsWithDividers.has(x) ? L9("div", {
            className: "w-full my-2",
            children: L9("hr", {
              className: "cursor-settings-sidebar-divider"
            })
          }) : null]
        }, x);
      }) : L9(qPk, {
        onSelect: x => {
          a(x.entry.id), y(x);
        },
        results: g,
        selectedId: f,
        tabTitles: e.navModel.tabTitles,
        targetWindow: e.targetWindow
      })
    }), p ? qsn(s9m, {
      children: [L9("hr", {
        className: "cursor-settings-sidebar-divider"
      }), L9("div", {
        className: "cursor-settings-sidebar-footer",
        children: e.navModel.visibleFooterItems.map(x => {
          const A = DzS[x];
          return qsn("div", {
            className: "cursor-settings-sidebar-cell cursor-settings-sidebar-footer-cell",
            onClick: () => {
              t.open(PzS[x], {
                openExternal: !0
              });
            },
            ...E(A),
            children: [L9("i", {
              className: "cursor-icon ui-icon",
              style: wJn(AIS[x], "var(--cursor-icon-tertiary)")
            }), L9("span", {
              className: "cursor-settings-sidebar-cell-label",
              title: A,
              children: A
            }), L9("i", {
              className: "cursor-icon ui-icon cursor-settings-sidebar-link-external",
              style: wJn("arrow-right-up", "var(--cursor-icon-quaternary)")
            })]
          }, x);
        })
      })]
    }) : null]
  });
}
function qPk({
  targetWindow: e,
  results: t,
  selectedId: n,
  tabTitles: i,
  onSelect: r
}) {
  const [s] = kJn(() => new jPk(e)),
    o = OPk(l => {
      if (l !== null) return s.attach(l), () => s.dispose();
    }, [s]),
    a = t.map(l => l.entry.id).join("\0");
  FPk(() => {
    n !== void 0 && a.length > 0 && s.reveal(o9m(n));
  }, [a, s, n]);
  const c = t.length === 0 ? L9("div", {
    style: {
      padding: "4px 8px",
      fontSize: "12px",
      color: "var(--vscode-descriptionForeground)",
      textAlign: "center"
    },
    children: "No results found."
  }) : L9("div", {
    className: "flex flex-col gap-0.5",
    children: t.map(l => {
      const u = l.entry.id === n,
        h = l.entry.destination;
      return qsn("div", {
        className: "cursor-settings-sidebar-cell",
        id: o9m(l.entry.id),
        onClick: () => r(l),
        style: {
          backgroundColor: u ? "var(--vscode-list-activeSelectionBackground)" : "transparent",
          color: u ? "var(--vscode-list-activeSelectionForeground)" : void 0
        },
        children: [h.kind === "tab" ? L9("i", {
          className: "cursor-icon ui-icon",
          style: wJn(Lhm[h.tab], u ? "inherit" : "var(--cursor-icon-tertiary)")
        }) : null, L9("span", {
          className: "cursor-settings-sidebar-cell-label",
          style: {
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          children: l.entry.label
        }), h.kind === "tab" ? null : L9("span", {
          style: {
            fontSize: "10px",
            color: "var(--vscode-descriptionForeground)",
            marginLeft: "auto",
            flexShrink: 0
          },
          children: i[h.tab]
        })]
      }, l.entry.id);
    })
  });
  return L9("div", {
    className: "h-[min(560px,70vh)]",
    children: L9("div", {
      className: "scrollable-div-container",
      ref: o,
      style: {
        height: "100%"
      },
      children: $Pk(c, s.content)
    })
  });
}
I(), mi(), P2e(), ea(), vB(), wo();
import { useRef as zPk, useState as cLa } from "./react-runtime/react/esm-index-production.js";
I(), $u();
function KPk(e) {
  return /\S+@\S+\.\S+/.test(e);
}
function YPk(e) {
  return e.split(",").map(t => t.trim()).filter(t => t.length > 0 && KPk(t));
}
async function XPk(e) {
  try {
    const n = await (await e.dashboardClient()).createP2PReferralLink(new dco());
    return {
      urlPath: n.urlPath,
      error: n.urlPath.length === 0
    };
  } catch {
    return {
      urlPath: "",
      error: !0
    };
  }
}
function ZPk(e, t) {
  if (t.length === 0) return "";
  try {
    return new URL(t, e.getWebsiteUrl()).toString();
  } catch {
    return "";
  }
}
function QPk(e) {
  try {
    return new URL("referrals", `${e.getSettingsUrl()}/`).toString();
  } catch {
    return `${e.getSettingsUrl()}/referrals`;
  }
}
var a9m = "We couldn't send those invites. Try again in a moment.";
async function JPk(e, t) {
  let n;
  try {
    n = await (await e.dashboardClient()).sendP2PReferralInvites(new pco({
      emails: t
    }));
  } catch (s) {
    const o = s instanceof Error ? s.message : "";
    return {
      kind: "failure",
      sentCount: 0,
      failedCount: t.length,
      errorMessage: o.length > 0 ? o : a9m,
      raw: void 0
    };
  }
  const i = n.sentEmails.length,
    r = n.failures.length;
  return r === 0 ? {
    kind: "success",
    sentCount: i,
    raw: n
  } : i > 0 ? {
    kind: "partial",
    sentCount: i,
    failedCount: r,
    raw: n
  } : {
    kind: "failure",
    sentCount: 0,
    failedCount: r,
    errorMessage: a9m,
    raw: n
  };
}
function eLk(e) {
  return e.isSending ? "Sending\u2026" : e.emailCount > 1 ? `Send ${e.emailCount} invites` : "Send invite";
}
function c9m(e) {
  return e.kind === "success" ? e.sentCount === 1 ? "Invite sent." : `${e.sentCount} invites sent.` : e.kind === "partial" ? `Sent ${e.sentCount}; ${e.failedCount} couldn't be sent.` : e.errorMessage;
}
v5o(), _5o(), Ec(), I(), mi(), Lp(), lo();
import { useRef as tLk, useState as GAr } from "./react-runtime/react/esm-index-production.js";
import { createPortal as nLk } from "./react-runtime/react-dom/esm-index-production.js";
ea(), sE(), wo(), v5o(), Ec();
import { jsx as KQ, jsxs as clt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var l9m = {
    flex: 1,
    padding: "6px 8px",
    backgroundColor: "var(--vscode-input-background)",
    color: "var(--vscode-input-foreground)",
    border: "1px solid var(--vscode-input-border)",
    borderRadius: "4px",
    fontSize: "12px"
  },
  lLa = {
    fontSize: "11px",
    color: "var(--cursor-text-secondary)"
  },
  u9m = {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  d9m = {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  h9m = {
    fontSize: "11px",
    color: "var(--vscode-errorForeground)"
  };
function iLk({
  status: e,
  link: t,
  onRetryLink: n,
  onClose: i
}) {
  const r = qi(Yo),
    s = qi(Xs),
    o = qi(Fu),
    a = qi(D1),
    c = qi(zs),
    l = U6(),
    u = tLk(!1),
    [h, p] = GAr(""),
    [g, f] = GAr(null),
    [v, b] = GAr(null),
    [y, w] = GAr(!1),
    [E, x] = vAt(2e3),
    A = e.remainingCap === 0 && e.successfulReferrals > 0,
    M = YPk(h),
    D = y || A || M.length === 0,
    L = ZPk(a, t.urlPath),
    O = () => {
      c.open(QPk(a), {
        openExternal: !0
      }), i();
    },
    F = async () => {
      if (L.length === 0) {
        t.error && n();
        return;
      }
      try {
        await o.writeText(L), x(), r.trackEvent("p2p_referral.link_copied", {
          source: tlr
        });
      } catch {}
    },
    H = async () => {
      if (M.length === 0) {
        f("Add at least one email.");
        return;
      }
      w(!0), f(null), b(null);
      const K = await JPk(s, M);
      r.trackEvent("p2p_referral.invites_sent", {
        source: tlr,
        sent_count: K.sentCount,
        failure_count: K.kind === "success" ? 0 : K.failedCount
      }), K.kind === "failure" ? f(c9m(K)) : (b(c9m(K)), K.kind === "success" && p("")), w(!1);
    },
    B = K => {
      p(K.currentTarget.value), g !== null && f(null);
    },
    G = K => {
      K.key === "Enter" && !D && (K.preventDefault(), H());
    },
    j = K => {
      u.current = K.target === K.currentTarget;
    },
    q = K => {
      K.target === K.currentTarget && u.current && i();
    },
    z = K => {
      u.current = !1, K.stopPropagation();
    },
    Y = t.isGenerating ? "Generating link\u2026" : t.error ? "Couldn't generate link" : "",
    Z = t.error && L.length === 0 ? "Retry" : E ? "Copied" : "Copy",
    X = KQ("div", {
      onClick: q,
      onMouseDown: j,
      style: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2551
      },
      children: KQ("div", {
        onClick: K => K.stopPropagation(),
        onMouseDown: z,
        style: {
          backgroundColor: "var(--vscode-editor-background)",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          width: "min(560px, calc(100vw - 48px))",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          zIndex: 2552,
          border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
          boxSizing: "border-box"
        },
        children: clt("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
            boxSizing: "border-box"
          },
          children: [clt("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "4px"
            },
            children: [KQ("h3", {
              style: {
                margin: 0,
                fontSize: "14px"
              },
              children: "Refer friends, earn usage credits"
            }), clt("div", {
              style: {
                fontSize: "12px",
                color: "var(--cursor-text-secondary)"
              },
              children: [e.description, " ", KQ("button", {
                onClick: O,
                style: {
                  padding: 0,
                  border: "none",
                  background: "transparent",
                  color: "var(--vscode-textLink-foreground)",
                  cursor: "pointer",
                  fontSize: "inherit",
                  fontFamily: "inherit",
                  textDecoration: "underline",
                  textUnderlineOffset: "2px"
                },
                type: "button",
                children: "View referral history"
              }), "."]
            })]
          }), A ? clt("div", {
            style: {
              border: "1px solid var(--cursor-stroke-tertiary)",
              borderRadius: "6px",
              padding: "8px 10px",
              backgroundColor: "var(--cursor-bg-quaternary)",
              fontSize: "12px",
              color: "var(--cursor-text-secondary)"
            },
            children: ["You've hit the referral cap for", " ", e.capWindowLabel || "this referral period", ". New invites will unlock once the cap resets."]
          }) : null, clt("div", {
            style: u9m,
            children: [KQ("div", {
              style: lLa,
              children: "Invite by email"
            }), clt("div", {
              style: d9m,
              children: [KQ("input", {
                disabled: y || A,
                onChange: B,
                onKeyDown: G,
                placeholder: "Add emails, separated by commas",
                style: l9m,
                type: "text",
                value: h
              }), KQ(uLa, {
                disabled: D,
                onClick: () => void H(),
                type: "primary",
                children: eLk({
                  isSending: y,
                  emailCount: M.length
                })
              })]
            }), g !== null ? KQ("div", {
              style: h9m,
              children: g
            }) : null, v !== null ? KQ("div", {
              style: lLa,
              children: v
            }) : null]
          }), clt("div", {
            style: u9m,
            children: [KQ("div", {
              style: lLa,
              children: "Referral link"
            }), clt("div", {
              style: d9m,
              children: [KQ("input", {
                onFocus: K => K.currentTarget.select(),
                placeholder: Y,
                readOnly: !0,
                style: l9m,
                type: "text",
                value: L
              }), KQ(uLa, {
                disabled: L.length === 0 && !t.error,
                onClick: () => void F(),
                type: "secondary",
                children: Z
              })]
            }), t.error && L.length === 0 ? KQ("div", {
              style: h9m,
              children: "We couldn't generate your referral link. Try again."
            }) : null]
          }), KQ("div", {
            style: {
              display: "flex",
              justifyContent: "flex-end",
              gap: "8px"
            },
            children: KQ(uLa, {
              onClick: i,
              type: "secondary",
              children: "Done"
            })
          })]
        })
      })
    });
  return l === null ? X : nLk(X, l);
}
function uLa({
  type: e,
  disabled: t = !1,
  onClick: n,
  children: i
}) {
  return KQ("div", {
    className: `cursor-button cursor-button-${e} cursor-button-${e}-clickable${t ? " disabled" : ""}`,
    onClick: () => {
      t || n();
    },
    style: {
      userSelect: "none",
      flexShrink: 0
    },
    children: i
  });
}
import { jsx as zsn, Fragment as p9m, jsxs as dLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m9m(e, {
  size: t,
  color: n
}) {
  return {
    "--cursor-icon-content": `"${Aee(e)}"`,
    "--icon-size": t,
    color: n
  };
}
function rLk({
  isCompactSidebar: e
}) {
  const t = qi(nlr),
    n = qi(oP),
    i = Lpe(() => t.status);
  return Lpe(() => n.dismissedP2PReferralCta) || i === void 0 || !i.isEligible ? null : zsn(sLk, {
    isCompactSidebar: e,
    status: i
  });
}
function sLk({
  isCompactSidebar: e,
  status: t
}) {
  const n = qi(Yo),
    i = qi(oP),
    r = qi(Xs),
    [s, o] = cLa(!1),
    [a, c] = cLa(!1),
    [l, u] = cLa({
      urlPath: "",
      error: !1,
      isGenerating: !1
    }),
    h = zPk(0),
    p = oW_(t.rewardLabel),
    g = w => {
      u(E => ({
        ...E,
        error: !1,
        isGenerating: !0
      })), XPk(r).then(E => {
        (w === void 0 || w === h.current) && u({
          urlPath: E.urlPath,
          error: E.error,
          isGenerating: !1
        });
      });
    },
    f = () => {
      if (a) return;
      n.trackEvent("p2p_referral.cta_pill_clicked", {
        source: f5o
      }), n.trackEvent("p2p_referral.modal_opened", {
        source: tlr
      });
      const w = ++h.current;
      c(!0), u({
        urlPath: t.urlPath,
        error: !1,
        isGenerating: !1
      }), t.urlPath.length === 0 && g(w);
    },
    v = () => {
      h.current++, c(!1);
    },
    b = w => {
      w.stopPropagation(), n.trackEvent("p2p_referral.cta_pill_dismissed", {
        source: f5o
      }), i.dismissedP2PReferralCta.set(!0, void 0);
    };
  return dLa(p9m, {
    children: [dLa("div", {
      className: "cursor-settings-sidebar-cell cursor-settings-referral-cta-cell",
      onClick: f,
      onKeyDown: w => {
        (w.key === "Enter" || w.key === " ") && (w.preventDefault(), f());
      },
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      role: "button",
      tabIndex: 0,
      title: p,
      children: [zsn("i", {
        className: "cursor-icon ui-icon",
        style: m9m("gift", {
          size: "12px",
          color: "var(--cursor-icon-secondary)"
        })
      }), e ? null : dLa(p9m, {
        children: [zsn("span", {
          className: "cursor-settings-sidebar-cell-label",
          children: p
        }), zsn("button", {
          "aria-label": "Dismiss",
          className: "cursor-settings-referral-cta-dismiss",
          onClick: b,
          style: {
            display: s ? "flex" : "none"
          },
          type: "button",
          children: zsn("i", {
            className: "cursor-icon ui-icon",
            style: m9m("x", {
              size: "10px",
              color: "var(--cursor-icon-tertiary)"
            })
          })
        })]
      })]
    }), a ? zsn(iLk, {
      link: l,
      onClose: v,
      onRetryLink: () => g(void 0),
      status: t
    }) : null]
  });
}
I();
import { useState as oLk } from "./react-runtime/react/esm-index-production.js";
j$e(), _$e(), ZYt(), ea(), wo(), vR(), Ec();
import { jsx as hLa, jsxs as aLk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cLk({
  isCompactSidebar: e
}) {
  const t = qi(Yo),
    n = qi(Xs),
    i = qi(m1),
    r = qi(_2e),
    s = qi(pye),
    [o, a] = oLk(!1),
    {
      isMerged: c,
      nextUpgrade: l
    } = FH(s, f => ({
      isMerged: f.planInfo()?.isMerged,
      nextUpgrade: f.nextUpgrade()
    })),
    u = _oa(c, l),
    h = u.kind === "stripePro" ? "Upgrade to Pro" : u.label,
    p = async () => {
      if (!o) {
        t.trackEvent("settings_sidebar.upgrade_pro_clicked", {}), a(!0);
        try {
          await boa(u, {
            usageDataService: s,
            unifiedSkuBillingService: r,
            startStripePro: () => oEt("pro", {
              cursorAuthenticationService: n,
              uiOverlayService: i
            }, f => n.pay(f, !1))
          });
        } finally {
          a(!1);
        }
      }
    };
  return aLk("div", {
    className: "cursor-settings-sidebar-cell cursor-settings-upgrade-cta-cell",
    onClick: () => void p(),
    onKeyDown: f => {
      (f.key === "Enter" || f.key === " ") && (f.preventDefault(), p());
    },
    role: "button",
    tabIndex: 0,
    title: h,
    children: [hLa("svg", {
      "aria-hidden": "true",
      className: "cursor-settings-upgrade-cta-icon",
      fill: "none",
      height: 13,
      viewBox: "0 0 10 11",
      width: 12,
      xmlns: "http://www.w3.org/2000/svg",
      children: hLa("path", {
        d: "M4.17998 0.146894C4.35109 0.0491165 4.53443 0.00022769 4.72998 0.00022769C4.92554 0.00022769 5.10887 0.0491165 5.27998 0.146894L8.90998 2.23689C9.08109 2.35912 9.21554 2.50578 9.31331 2.67689C9.41109 2.84801 9.45998 3.03134 9.45998 3.22689V7.40689C9.45998 7.60245 9.41109 7.78578 9.31331 7.95689C9.21554 8.12801 9.08109 8.27467 8.90998 8.39689L5.27998 10.4869C5.10887 10.5847 4.92554 10.6336 4.72998 10.6336C4.53443 10.6336 4.35109 10.5847 4.17998 10.4869L0.549981 8.39689C0.378869 8.27467 0.244425 8.12801 0.146647 7.95689C0.0488694 7.78578 -1.9528e-05 7.60245 -1.9528e-05 7.40689V3.22689C-1.9528e-05 3.03134 0.0488694 2.84801 0.146647 2.67689C0.244425 2.50578 0.378869 2.35912 0.549981 2.23689L4.17998 0.146894ZM1.46665 3.04356C1.36887 3.04356 1.28331 3.06801 1.20998 3.11689C1.16109 3.16578 1.12442 3.23912 1.09998 3.33689C1.07554 3.41023 1.07554 3.49578 1.09998 3.59356C1.12442 3.66689 1.18554 3.71578 1.28331 3.74023L4.36331 5.53689V9.09356C4.36331 9.19134 4.38776 9.27689 4.43665 9.35023C4.48554 9.39912 4.54665 9.43578 4.61998 9.46023C4.71776 9.48467 4.80331 9.48467 4.87665 9.46023C4.94998 9.41134 5.01109 9.35023 5.05998 9.27689L8.32331 3.63023C8.39665 3.48356 8.39665 3.34912 8.32331 3.22689C8.24998 3.10467 8.13998 3.04356 7.99331 3.04356H1.46665Z",
        fill: "currentColor"
      })
    }), e ? null : hLa("span", {
      className: "cursor-settings-sidebar-cell-label",
      children: h
    })]
  });
}
I(), mi(), qC(), us(), yC(), N_(), $i(), Ec(), Ty();
import { useCallback as g9m, useSyncExternalStore as lLk } from "./react-runtime/react/esm-index-production.js";
I();
import { c as f9m } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
import { jsx as pLa, jsxs as v9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Cce({
  title: e,
  description: t,
  children: n,
  banner: i,
  width: r = "constrained",
  legacyScrollGutter: s = !1
}) {
  return v9m("div", {
    ...{
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-h8yej3 glass-1443d3o glass-euugli"
      },
      2: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-h8yej3 glass-euugli glass-1x1rfll"
      },
      1: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-1443d3o glass-euugli glass-1htix5v glass-h56yct"
      },
      3: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-euugli glass-1x1rfll glass-1htix5v glass-h56yct"
      }
    }[(r === "fluid") << 1 | !!s << 0],
    "data-component": "glass-settings-tab",
    children: [i, v9m("header", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l",
      children: [pLa("h1", {
        className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1wd3ewq glass-19d36u7 glass-1yl5bsf glass-dod15v",
        children: e
      }), t !== void 0 ? pLa("p", {
        className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-4z9k3i glass-20ajya glass-d4r4e8",
        children: t
      }) : null]
    }), pLa("div", {
      className: "glass-78zum5 glass-dt5ytf glass-3qzy4x glass-h8yej3",
      children: n
    })]
  });
}
I(), ea(), Ec();
import { useCallback as uLk } from "./react-runtime/react/esm-index-production.js";
function mLa(e) {
  const t = Ou(e, Yo);
  return uLk((n, i, r) => {
    t.trackEvent("ide_settings.setting_changed", {
      settingId: n,
      section: i,
      value: String(r)
    });
  }, [t]);
}
I(), mi();
import { c as gLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _9m } from "./react-runtime/react/esm-index-production.js";
sd(), Xrr(), g9(), V2(), kTt(), I(), mi();
import { c as Dje } from "./react-runtime/react/esm-compiler-runtime-production.js";
Na(), sd(), Xrr(), g9(), V2(), I(), mi(), Na(), g9(), V2();
import { c as dLk } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), mi(), jr(), Ec();
import { c as hLk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as jAr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eM(e) {
  const t = hLk(12),
    {
      checked: n,
      onCheckedChange: i,
      disabled: r,
      disabledReason: s
    } = e,
    o = r === void 0 ? !1 : r,
    c = qi(nr).isGlass ? "md" : "regular";
  let l;
  t[0] !== n || t[1] !== o || t[2] !== i || t[3] !== c ? (l = jAr(hb, {
    checked: n,
    disabled: o,
    onCheckedChange: i,
    size: c
  }), t[0] = n, t[1] = o, t[2] = i, t[3] = c, t[4] = l) : l = t[4];
  const u = l;
  if (!o || s === void 0) return u;
  let h;
  t[5] !== s ? (h = jAr(cy, {
    title: s
  }), t[5] = s, t[6] = h) : h = t[6];
  let p;
  t[7] !== u ? (p = jAr("span", {
    className: "glass-3nfvp2",
    children: u
  }), t[7] = u, t[8] = p) : p = t[8];
  let g;
  return t[9] !== h || t[10] !== p ? (g = jAr(Zh, {
    content: h,
    placement: "top",
    children: p
  }), t[9] = h, t[10] = p, t[11] = g) : g = t[11], g;
}
Ec();
import { jsx as VAr, Fragment as pLk, jsxs as mLk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function b9m(e) {
  const t = dLk(25),
    {
      autoRun: n
    } = e,
    i = qi(Co);
  if (n.isRunEverythingMode) return null;
  const r = n.settings.isAdminControlled,
    s = r ? " (controlled by admin)" : "";
  let o;
  t[0] !== n.settings ? (o = cNo(n.settings), t[0] = n.settings, t[1] = o) : o = t[1];
  const a = !o,
    c = `Prevent Agent from deleting files automatically${s}`,
    l = n.settings.deleteFileProtection ?? !1;
  let u;
  t[2] !== r || t[3] !== i ? (u = E => {
    r || i.setApplicationUserPersistentStorage("composerState", x => ({
      ...x,
      yoloDeleteFileDisabled: E
    }));
  }, t[2] = r, t[3] = i, t[4] = u) : u = t[4];
  let h;
  t[5] !== r || t[6] !== l || t[7] !== u ? (h = VAr(eM, {
    checked: l,
    disabled: r,
    onCheckedChange: u
  }), t[5] = r, t[6] = l, t[7] = u, t[8] = h) : h = t[8];
  let p;
  t[9] !== c || t[10] !== h ? (p = VAr(to.Entry, {
    description: c,
    id: x3h,
    label: "File-Deletion Protection",
    children: h
  }), t[9] = c, t[10] = h, t[11] = p) : p = t[11];
  const g = `Prevent Agent from creating or modifying files outside of the workspace automatically${a ? " (controlled by admin)" : ""}`,
    f = n.settings.outsideWorkspaceProtection ?? !0;
  let v;
  t[12] !== a || t[13] !== i ? (v = E => {
    a || i.setApplicationUserPersistentStorage("composerState", x => ({
      ...x,
      yoloOutsideWorkspaceDisabled: E
    }));
  }, t[12] = a, t[13] = i, t[14] = v) : v = t[14];
  let b;
  t[15] !== a || t[16] !== f || t[17] !== v ? (b = VAr(eM, {
    checked: f,
    disabled: a,
    onCheckedChange: v
  }), t[15] = a, t[16] = f, t[17] = v, t[18] = b) : b = t[18];
  let y;
  t[19] !== b || t[20] !== g ? (y = VAr(to.Entry, {
    description: g,
    id: zDo,
    label: "External-File Protection",
    children: b
  }), t[19] = b, t[20] = g, t[21] = y) : y = t[21];
  let w;
  return t[22] !== y || t[23] !== p ? (w = mLk(pLk, {
    children: [p, y]
  }), t[22] = y, t[23] = p, t[24] = w) : w = t[24], w;
}
I(), g9(), YKt();
function gLk(e) {
  const t = e === Fm.SMART_AUTO || e === Fm.SMART_AUTO_WITH_SANDBOX;
  return {
    isInAllowlistMode: e === Fm.YOLO || e === Fm.YOLO_WITH_SANDBOX || t,
    isInAutoMode: t,
    isRunEverythingMode: e === Fm.FULL_YOLO
  };
}
function fLk({
  isInAutoMode: e,
  isRunEverythingMode: t
}) {
  return !e && !t;
}
function vLk(e) {
  switch (e) {
    case .85:
      return "Small";
    case 1:
      return "Default";
    case 1.15:
      return "Large";
    case 1.3:
      return "Extra Large";
    default:
      return e;
  }
}
var _Lk = [{
    value: "queue",
    label: "Send After Current Message"
  }, {
    value: "stop-and-send",
    label: "Send Right Away"
  }],
  bLk = [{
    value: "auto",
    label: "Auto"
  }, {
    value: "always",
    label: "Always"
  }, {
    value: "never",
    label: "Never"
  }],
  yLk = [{
    value: "user_config_only",
    label: "sandbox.json Only"
  }, {
    value: "user_config_with_defaults",
    label: "sandbox.json + Defaults"
  }, {
    value: "allow_all",
    label: "Allow All"
  }],
  SLk = [{
    value: "system",
    label: "System"
  }, {
    value: "workspace",
    label: "Workspace"
  }];
function kLk(e) {
  return e === "system" || e === "workspace";
}
function wLk(e) {
  return [...new Set(e.map(t => t.trim()).filter(Boolean))];
}
function fLa(e, t) {
  switch (e) {
    case "dashboard":
      return "admin dashboard";
    case "adminRemotePermissionsFile":
    case "adminLocalPermissionsFile":
    case "adminPermissionsFile":
      return "admin-configured file";
    case "userPermissionsFile":
      return `~/${t ?? ".cursor"}/permissions.json`;
    case "repoSandboxJson":
      return ".cursor/sandbox.json";
    case "userSandboxJson":
      return `~/${t ?? ".cursor"}/sandbox.json`;
    case "ide":
      return "local IDE settings";
  }
}
function qAr(e, t) {
  return e === "ide" ? "" : ` \u2014 current setting is from ${fLa(e, t)}`;
}
var CLk = "Choose how Agents run tools like command execution, MCP, and file writes.",
  y9m = "https://cursor.com/docs/agent/security/run-modes";
function TLk(e, t) {
  switch (e) {
    case Fm.ASK_EVERY_TIME:
      return "Ask Every Time";
    case Fm.YOLO:
      return "Allowlist";
    case Fm.YOLO_WITH_SANDBOX:
      return "Allowlist (with Sandbox)";
    case Fm.SMART_AUTO:
      return "Auto-Review";
    case Fm.SMART_AUTO_WITH_SANDBOX:
      return "Auto-Review (with Sandbox)";
    case Fm.FULL_YOLO:
      return t ? "Run Everything (Unsandboxed)" : "Run Everything";
    default:
      return "Ask Every Time";
  }
}
function ELk(e) {
  switch (e) {
    case Fm.ASK_EVERY_TIME:
      return "Agent will ask for approval before running tools.";
    case Fm.YOLO:
      return "Commands that are allowlisted will run automatically.";
    case Fm.YOLO_WITH_SANDBOX:
      return "Many commands will run automatically inside the sandbox, and you can also allowlist other actions.";
    case Fm.SMART_AUTO:
      return "A classifier will run for each action and decide whether it's safe to execute this command. Allowlists are still respected.";
    case Fm.SMART_AUTO_WITH_SANDBOX:
      return "Many commands will run automatically inside the sandbox, and a classifier will run for the actions that cannot run in the sandbox. Allowlists are still respected.";
    case Fm.FULL_YOLO:
      return "All commands will run without approval, classification or sandboxing.";
    default:
      return "";
  }
}
function ILk(e) {
  return e === Fm.ASK_EVERY_TIME || e === Fm.YOLO || e === Fm.YOLO_WITH_SANDBOX || e === Fm.SMART_AUTO || e === Fm.SMART_AUTO_WITH_SANDBOX || e === Fm.FULL_YOLO;
}
var xLk = ["cd", "pwd", "ls", "cat", "head", "tail", "dirname", "basename", "which", "file", "stat", "du", "df", "grep", "wc", "sort", "uniq", "cut", "rg", "echo", "printf", "date", "sleep", "whoami", "id", "uname", "printenv", "git status", "git diff", "git log", "git show", "docker ps", "docker images", "docker logs", "docker inspect", "docker compose ps", "docker compose logs", "docker compose config"];
function ALk(e) {
  const t = e.trim();
  if (!t) return {
    valid: !1,
    error: "Entry cannot be empty"
  };
  if ((t.match(/:/g) || []).length !== 1) return {
    valid: !1,
    error: "Entry must specify both a server and a tool separated by a colon (format: server:tool, server:*, *:tool, or *:*)"
  };
  const i = t.indexOf(nrt),
    r = t.substring(0, i),
    s = t.substring(i + 1);
  if (!r || !s) return {
    valid: !1,
    error: "Both server and tool parts must be non-empty"
  };
  if (r !== Wx) {
    const o = ppe(r);
    if (!o.valid) return {
      valid: !1,
      error: `Server name: ${o.error}`
    };
  }
  if (s !== Wx) {
    const o = ppe(s);
    if (!o.valid) return {
      valid: !1,
      error: `Tool name: ${o.error}`
    };
  }
  return {
    valid: !0
  };
}
function RLk(e) {
  const t = new Set(),
    n = [];
  for (const i of e) {
    const r = ALk(i);
    if (!r.valid) {
      n.push(`"${i}": ${r.error}`);
      continue;
    }
    const s = jO_(i);
    s && t.add(s);
  }
  return {
    tools: [...t],
    errors: n
  };
}
var MLk = /^(\*\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/;
function DLk(e) {
  const t = new Set(),
    n = [];
  for (const i of e) {
    const r = i.trim().toLowerCase();
    if (r) {
      if (r === "*" || MLk.test(r)) {
        t.add(r);
        continue;
      }
      n.push(`"${i}": Invalid domain format`);
    }
  }
  return {
    domains: [...t],
    errors: n
  };
}
I(), mi();
import { useState as vLa } from "./react-runtime/react/esm-index-production.js";
I();
import { useState as PLk } from "./react-runtime/react/esm-index-production.js";
function S9m(e) {
  const {
      persistedValue: t,
      isFocused: n,
      onReseed: i
    } = e,
    [r, s] = PLk(t);
  r !== t && (s(t), n || i(t));
}
import { jsx as CJn, jsxs as k9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LLk(e) {
  return e.replaceAll(`\r
`, `
`).split(`
`).map(t => t.trim()).filter(t => t.length > 0);
}
function NLk({
  ariaLabel: e,
  elementName: t,
  elements: n,
  onCommit: i,
  placeholder: r,
  disabled: s = !1
}) {
  const o = n.join(`
`),
    [a, c] = vLa(o),
    [l, u] = vLa(!1);
  S9m({
    persistedValue: o,
    isFocused: l,
    onReseed: c
  });
  const h = () => {
    u(!1);
    const p = i(LLk(a));
    c(p.join(`
`));
  };
  return CJn(m_.Root, {
    disabled: s,
    layout: "textarea",
    size: "lg",
    children: CJn(m_.Textarea, {
      "aria-label": e,
      autoResize: !0,
      maxRows: 8,
      minRows: 4,
      onBlur: h,
      onChange: p => c(p.currentTarget.value),
      onFocus: () => u(!0),
      placeholder: r ?? `Add ${t}...`,
      spellCheck: !1,
      value: a
    })
  });
}
function OLk({
  existing: e,
  candidates: t
}) {
  const n = [];
  for (const i of t) {
    const r = i.trim();
    r.length > 0 && !e.includes(r) && !n.includes(r) && n.push(r);
  }
  return n;
}