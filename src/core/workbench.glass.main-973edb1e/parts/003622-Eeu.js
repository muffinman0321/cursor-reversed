async function Eeu(t) {
  try {
    const n = await (await t.dashboardClient()).createP2PReferralLink(new uGa());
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
function $5b(t, e) {
  if (e.length === 0) return "";
  try {
    return new URL(e, t.getWebsiteUrl()).toString();
  } catch {
    return "";
  }
}
function H5b(t) {
  try {
    return new URL("referrals", `${t.getSettingsUrl()}/`).toString();
  } catch {
    return `${t.getSettingsUrl()}/referrals`;
  }
}
var W5b = "We couldn't send those invites. Try again in a moment.";
async function G5b(t, e) {
  let n;
  try {
    n = await (await t.dashboardClient()).sendP2PReferralInvites(new hGa({
      emails: e
    }));
  } catch (s) {
    const o = s instanceof Error ? s.message : "";
    return {
      kind: "failure",
      sentCount: 0,
      failedCount: e.length,
      errorMessage: o.length > 0 ? o : W5b,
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
    errorMessage: W5b,
    raw: n
  };
}
function q5b(t) {
  return t.isSending ? "Sending\u2026" : t.emailCount > 1 ? `Send ${t.emailCount} invites` : "Send invite";
}
function NZs(t) {
  return t.kind === "success" ? t.sentCount === 1 ? "Invite sent." : `${t.sentCount} invites sent.` : t.kind === "partial" ? `Sent ${t.sentCount}; ${t.failedCount} couldn't be sent.` : t.errorMessage;
}
lMi(), mvs(), Nc(), E(), Rt(), M_(), kc(), NOi(), Ss(), s_(), Rs();
import { useRef as uxI, useState as LZs } from "./react-runtime/react/esm-index-production.js";
import { createPortal as dxI } from "./react-runtime/react-dom/esm-index-production.js";
lMi(), Nc(), QEl();
import { jsx as due, jsxs as mNt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var z5b = {
    flex: 1,
    padding: "6px 8px",
    backgroundColor: "var(--vscode-input-background)",
    color: "var(--vscode-input-foreground)",
    border: "1px solid var(--vscode-input-border)",
    borderRadius: "4px",
    fontSize: "12px"
  },
  Ieu = {
    fontSize: "11px",
    color: "var(--cursor-text-secondary)"
  },
  V5b = {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  K5b = {
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  Y5b = {
    fontSize: "11px",
    color: "var(--vscode-errorForeground)"
  };
function hxI({
  status: t,
  link: e,
  onRetryLink: n,
  onClose: i
}) {
  const r = Qe(Zr),
    s = Qe(ts),
    o = Qe(Wf),
    a = Qe(Fv),
    l = Qe(oc),
    c = eL(),
    u = uxI(!1),
    [d, h] = LZs(""),
    [p, f] = LZs(null),
    [g, _] = LZs(null),
    [b, y] = LZs(!1),
    [S, k] = Yie(2e3),
    w = t.remainingCap === 0 && t.successfulReferrals > 0,
    T = j5b(d),
    I = b || w || T.length === 0,
    A = $5b(a, e.urlPath),
    P = () => {
      l.open(H5b(a), {
        openExternal: !0
      }), i();
    },
    M = async () => {
      if (A.length === 0) {
        e.error && n();
        return;
      }
      try {
        await o.writeText(A), k(), r.trackEvent("p2p_referral.link_copied", {
          source: dvs
        });
      } catch {}
    },
    N = async () => {
      if (T.length === 0) {
        f("Add at least one email.");
        return;
      }
      y(!0), f(null), _(null);
      const G = await G5b(s, T);
      r.trackEvent("p2p_referral.invites_sent", {
        source: dvs,
        sent_count: G.sentCount,
        failure_count: G.kind === "success" ? 0 : G.failedCount
      }), G.kind === "failure" ? f(NZs(G)) : (_(NZs(G)), G.kind === "success" && h("")), y(!1);
    },
    O = G => {
      h(G.currentTarget.value), p !== null && f(null);
    },
    U = G => {
      G.key === "Enter" && !I && (G.preventDefault(), N());
    },
    j = G => {
      u.current = G.target === G.currentTarget;
    },
    $ = G => {
      G.target === G.currentTarget && u.current && i();
    },
    H = G => {
      u.current = !1, G.stopPropagation();
    },
    W = e.isGenerating ? "Generating link\u2026" : e.error ? "Couldn't generate link" : "",
    z = e.error && A.length === 0 ? "Retry" : S ? "Copied" : "Copy",
    K = due("div", {
      onClick: $,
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
      children: due("div", {
        onClick: G => G.stopPropagation(),
        onMouseDown: H,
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
        children: mNt("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
            boxSizing: "border-box"
          },
          children: [mNt("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "4px"
            },
            children: [due("h3", {
              style: {
                margin: 0,
                fontSize: "14px"
              },
              children: "Refer friends, earn usage credits"
            }), mNt("div", {
              style: {
                fontSize: "12px",
                color: "var(--cursor-text-secondary)"
              },
              children: [t.description, " ", due("button", {
                onClick: P,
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
          }), w ? mNt("div", {
            style: {
              border: "1px solid var(--cursor-stroke-tertiary)",
              borderRadius: "6px",
              padding: "8px 10px",
              backgroundColor: "var(--cursor-bg-quaternary)",
              fontSize: "12px",
              color: "var(--cursor-text-secondary)"
            },
            children: ["You've hit the referral cap for", " ", t.capWindowLabel || "this referral period", ". New invites will unlock once the cap resets."]
          }) : null, mNt("div", {
            style: V5b,
            children: [due("div", {
              style: Ieu,
              children: "Invite by email"
            }), mNt("div", {
              style: K5b,
              children: [due("input", {
                disabled: b || w,
                onChange: O,
                onKeyDown: U,
                placeholder: "Add emails, separated by commas",
                style: z5b,
                type: "text",
                value: d
              }), due(xeu, {
                disabled: I,
                onClick: () => void N(),
                type: "primary",
                children: q5b({
                  isSending: b,
                  emailCount: T.length
                })
              })]
            }), p !== null ? due("div", {
              style: Y5b,
              children: p
            }) : null, g !== null ? due("div", {
              style: Ieu,
              children: g
            }) : null]
          }), mNt("div", {
            style: V5b,
            children: [due("div", {
              style: Ieu,
              children: "Referral link"
            }), mNt("div", {
              style: K5b,
              children: [due("input", {
                onFocus: G => G.currentTarget.select(),
                placeholder: W,
                readOnly: !0,
                style: z5b,
                type: "text",
                value: A
              }), due(xeu, {
                disabled: A.length === 0 && !e.error,
                onClick: () => void M(),
                type: "secondary",
                children: z
              })]
            }), e.error && A.length === 0 ? due("div", {
              style: Y5b,
              children: "We couldn't generate your referral link. Try again."
            }) : null]
          }), due("div", {
            style: {
              display: "flex",
              justifyContent: "flex-end",
              gap: "8px"
            },
            children: due(xeu, {
              onClick: i,
              type: "secondary",
              children: "Done"
            })
          })]
        })
      })
    });
  return c === null ? K : dxI(K, c);
}
function xeu({
  type: t,
  disabled: e = !1,
  onClick: n,
  children: i
}) {
  return due("div", {
    className: `cursor-button cursor-button-${t} cursor-button-${t}-clickable${e ? " disabled" : ""}`,
    onClick: () => {
      e || n();
    },
    style: {
      userSelect: "none",
      flexShrink: 0
    },
    children: i
  });
}
import { jsx as N$n, Fragment as X5b, jsxs as Aeu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Q5b(t, {
  size: e,
  color: n
}) {
  return {
    "--cursor-icon-content": `"${ane(t)}"`,
    "--icon-size": e,
    color: n
  };
}
function pxI({
  isCompactSidebar: t
}) {
  const e = Qe(cMi),
    n = Qe(LE),
    i = $M(() => e.status);
  return $M(() => n.dismissedP2PReferralCta) || i === void 0 || !i.isEligible ? null : N$n(mxI, {
    isCompactSidebar: t,
    status: i
  });
}
function mxI({
  isCompactSidebar: t,
  status: e
}) {
  const n = Qe(Zr),
    i = Qe(LE),
    r = Qe(ts),
    [s, o] = Teu(!1),
    [a, l] = Teu(!1),
    [c, u] = Teu({
      urlPath: "",
      error: !1,
      isGenerating: !1
    }),
    d = lxI(0),
    h = uVf(e.rewardLabel),
    p = y => {
      u(S => ({
        ...S,
        error: !1,
        isGenerating: !0
      })), Eeu(r).then(S => {
        (y === void 0 || y === d.current) && u({
          urlPath: S.urlPath,
          error: S.error,
          isGenerating: !1
        });
      });
    },
    f = () => {
      if (a) return;
      n.trackEvent("p2p_referral.cta_pill_clicked", {
        source: JCl
      }), n.trackEvent("p2p_referral.modal_opened", {
        source: dvs
      });
      const y = ++d.current;
      l(!0), u({
        urlPath: e.urlPath,
        error: !1,
        isGenerating: !1
      }), e.urlPath.length === 0 && p(y);
    },
    g = () => {
      d.current++, l(!1);
    },
    _ = y => {
      y.stopPropagation(), n.trackEvent("p2p_referral.cta_pill_dismissed", {
        source: JCl
      }), i.dismissedP2PReferralCta.set(!0, void 0);
    };
  return Aeu(X5b, {
    children: [Aeu("div", {
      className: "cursor-settings-sidebar-cell cursor-settings-referral-cta-cell",
      onClick: f,
      onKeyDown: y => {
        (y.key === "Enter" || y.key === " ") && (y.preventDefault(), f());
      },
      onMouseEnter: () => o(!0),
      onMouseLeave: () => o(!1),
      role: "button",
      tabIndex: 0,
      title: h,
      children: [N$n("i", {
        className: "cursor-icon ui-icon",
        style: Q5b("gift", {
          size: "12px",
          color: "var(--cursor-icon-secondary)"
        })
      }), t ? null : Aeu(X5b, {
        children: [N$n("span", {
          className: "cursor-settings-sidebar-cell-label",
          children: h
        }), N$n("button", {
          "aria-label": "Dismiss",
          className: "cursor-settings-referral-cta-dismiss",
          onClick: _,
          style: {
            display: s ? "flex" : "none"
          },
          type: "button",
          children: N$n("i", {
            className: "cursor-icon ui-icon",
            style: Q5b("x", {
              size: "10px",
              color: "var(--cursor-icon-tertiary)"
            })
          })
        })]
      })]
    }), a ? N$n(hxI, {
      link: c,
      onClose: g,
      onRetryLink: () => p(void 0),
      status: e
    }) : null]
  });
}
E(), WTe(), p5(), LV(), xie(), nMn(), Ss(), Rs(), Yy(), Nc();
import { useState as fxI } from "./react-runtime/react/esm-index-production.js";
import { jsx as Reu, jsxs as gxI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vxI({
  isCompactSidebar: t
}) {
  const e = Qe(Zr),
    n = Qe(ts),
    i = Qe(Y_),
    r = Qe(LG),
    s = Qe(RV),
    [o, a] = fxI(!1),
    {
      isMerged: l,
      nextUpgrade: c
    } = zl(s, f => ({
      isMerged: f.planInfo()?.isMerged,
      nextUpgrade: f.nextUpgrade()
    })),
    u = Gws(l, c),
    d = u.kind === "stripePro" ? "Upgrade to Pro" : u.label,
    h = async () => {
      if (!o) {
        e.trackEvent("settings_sidebar.upgrade_pro_clicked", {}), a(!0);
        try {
          await qws(u, {
            usageDataService: s,
            unifiedSkuBillingService: r,
            startStripePro: () => nXt("pro", {
              cursorAuthenticationService: n,
              uiOverlayService: i
            }, f => n.pay(f, !1))
          });
        } finally {
          a(!1);
        }
      }
    };
  return gxI("div", {
    className: "cursor-settings-sidebar-cell cursor-settings-upgrade-cta-cell",
    onClick: () => void h(),
    onKeyDown: f => {
      (f.key === "Enter" || f.key === " ") && (f.preventDefault(), h());
    },
    role: "button",
    tabIndex: 0,
    title: d,
    children: [Reu("svg", {
      "aria-hidden": "true",
      className: "cursor-settings-upgrade-cta-icon",
      fill: "none",
      height: 13,
      viewBox: "0 0 10 11",
      width: 12,
      xmlns: "http://www.w3.org/2000/svg",
      children: Reu("path", {
        d: "M4.17998 0.146894C4.35109 0.0491165 4.53443 0.00022769 4.72998 0.00022769C4.92554 0.00022769 5.10887 0.0491165 5.27998 0.146894L8.90998 2.23689C9.08109 2.35912 9.21554 2.50578 9.31331 2.67689C9.41109 2.84801 9.45998 3.03134 9.45998 3.22689V7.40689C9.45998 7.60245 9.41109 7.78578 9.31331 7.95689C9.21554 8.12801 9.08109 8.27467 8.90998 8.39689L5.27998 10.4869C5.10887 10.5847 4.92554 10.6336 4.72998 10.6336C4.53443 10.6336 4.35109 10.5847 4.17998 10.4869L0.549981 8.39689C0.378869 8.27467 0.244425 8.12801 0.146647 7.95689C0.0488694 7.78578 -1.9528e-05 7.60245 -1.9528e-05 7.40689V3.22689C-1.9528e-05 3.03134 0.0488694 2.84801 0.146647 2.67689C0.244425 2.50578 0.378869 2.35912 0.549981 2.23689L4.17998 0.146894ZM1.46665 3.04356C1.36887 3.04356 1.28331 3.06801 1.20998 3.11689C1.16109 3.16578 1.12442 3.23912 1.09998 3.33689C1.07554 3.41023 1.07554 3.49578 1.09998 3.59356C1.12442 3.66689 1.18554 3.71578 1.28331 3.74023L4.36331 5.53689V9.09356C4.36331 9.19134 4.38776 9.27689 4.43665 9.35023C4.48554 9.39912 4.54665 9.43578 4.61998 9.46023C4.71776 9.48467 4.80331 9.48467 4.87665 9.46023C4.94998 9.41134 5.01109 9.35023 5.05998 9.27689L8.32331 3.63023C8.39665 3.48356 8.39665 3.34912 8.32331 3.22689C8.24998 3.10467 8.13998 3.04356 7.99331 3.04356H1.46665Z",
        fill: "currentColor"
      })
    }), t ? null : Reu("span", {
      className: "cursor-settings-sidebar-cell-label",
      children: d
    })]
  });
}
E(), Rt(), gE(), jl(), SE(), ul(), $o(), Nc(), g1(), h3v(), b3v(), I3v(), $3v(), eNv(), BNv(), gLv(), RLv(), iOv(), UOv(), zOv();
import { useCallback as Z5b, useSyncExternalStore as _xI } from "./react-runtime/react/esm-index-production.js";
import { jsx as hue } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bxI({
  tab: t,
  workspace: e,
  portalElement: n
}) {
  switch (t) {
    case "general":
      return hue(ONv, {});
    case "plan-usage":
      return hue(yxI, {
        workspace: e
      });
    case "chat":
      return hue(mF, {
        root: n,
        children: hue(c3v, {
          settingsWorkspace: e
        })
      });
    case "browser":
      return hue(j3v, {
        settingsWorkspace: e
      });
    case "indexing":
      return hue(ELv, {
        settingsWorkspace: e
      });
    case "models":
      return hue(mF, {
        root: n,
        children: hue(tOv, {
          settingsWorkspace: e
        })
      });
    case "voice":
      return hue(mF, {
        root: n,
        children: hue(HOv, {
          settingsWorkspace: e
        })
      });
    case "git-prs":
      return hue(SxI, {});
    case "beta":
      return hue(E3v, {});
    case "developer":
      return hue(J3v, {});
    case "background-composer":
      return hue(f3v, {
        workspace: e
      });
    default:
      return QL(t);
  }
}
function yxI({
  workspace: t
}) {
  const e = ji(t, Ul),
    n = _xI(Z5b(i => {
      const r = e.onDidColorThemeChange(i);
      return () => r.dispose();
    }, [e]), () => {
      const {
        type: i
      } = e.getColorTheme();
      return i === Lg.DARK || i === Lg.HIGH_CONTRAST_DARK;
    });
  return hue(LOv, {
    hostThemeType: n ? "dark" : "light"
  });
}
function SxI() {
  const t = jh(oa),
    e = Qe(mr),
    n = Qe(ep),
    i = Z5b(r => {
      const s = e.getEditors(0).filter(({
        editor: o
      }) => o.typeId === "workbench.editor.aisettings.input");
      (async () => {
        for (const o of s) await e.closeEditor(o);
        await n.openComposer(r);
      })();
    }, [n, e]);
  return hue(mLv, {
    agentRepositoryService: t,
    openLinkedAgent: i
  });
}
E(), s6v();
import { useLayoutEffect as kxI, useState as wxI } from "./react-runtime/react/esm-index-production.js";
function CxI(t, e, n) {
  if (e.kind === "deepLink") return ZOv({
    document: t.ownerDocument,
    idToScrollTo: e.idToScrollTo,
    skipScrollToId: e.skipScrollToId,
    highlightStyle: e.highlightStyle,
    window: n
  });
  const {
    destination: i
  } = e;
  if (i.kind === "element") {
    const r = t.ownerDocument.getElementById(i.id);
    return r === null ? !1 : (osc(r, 60), r.closest(".cursor-settings-cell")?.focus(), !0);
  }
  return JOv({
    scrollContainer: t,
    labelFullText: i.fullText,
    window: n
  });
}
function TxI(t, e, n) {
  const [i, r] = wxI(() => n.idToScrollTo ? {
    kind: "deepLink",
    idToScrollTo: n.idToScrollTo,
    skipScrollToId: n.skipScrollToId ?? !1,
    highlightStyle: n.highlightStyle ?? "background"
  } : void 0);
  return kxI(() => {
    const s = t.current;
    if (!(i === void 0 || s === null)) return G$w(s, e, () => CxI(s, i, e));
  }, [t, i, e]), r;
}
import { jsx as Ife, jsxs as L$n } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ExI = 710;
function IxI(t) {
  const {
      targetWindow: e
    } = t,
    {
      workspace: n
    } = ox(),
    i = Qe(sr),
    r = Qe(LE),
    s = ZII(),
    o = QII(YFo),
    a = HII(N5b(z => {
      const K = t.account.onDidChange(z);
      return () => K.dispose();
    }, [t.account]), () => t.account.snapshot),
    l = YII(),
    {
      navModel: c,
      searchRows: u
    } = XII(a, l),
    d = $M(() => r.dismissedGeneralCustomizeBanner) ?? !1,
    {
      containerRef: h
    } = t,
    [p, f] = PZs(t.defaultPane ?? ttc),
    g = UPs(p, c.visibleTabs);
  g !== p && f(g);
  const [_, b] = PZs(!1),
    [y, S] = PZs(!1),
    k = y && !_,
    {
      contextKeyService: w
    } = t,
    [T] = PZs(() => aYi.bindTo(w));
  jII(() => () => T.set(!1), [T]);
  const I = $II(null),
    A = N5b(z => {
      h.current = z;
      const K = (X, ee) => {
        S(X <= ExI), I.current?.style.setProperty("--cursor-settings-pane-viewport-height", `${ee}px`);
      };
      K(z.getBoundingClientRect().width, z.clientHeight);
      const G = new e.ResizeObserver(X => {
        const ee = X[0]?.contentRect;
        ee && K(ee.width, ee.height);
      });
      G.observe(z);
      const Y = () => T.set(!0),
        Q = () => T.set(!1);
      return z.addEventListener("focusin", Y), z.addEventListener("focusout", Q), () => {
        h.current = null, G.disconnect(), z.removeEventListener("focusin", Y), z.removeEventListener("focusout", Q);
      };
    }, [h, T, e]),
    P = TxI(h, e, t),
    M = z => {
      t.onTabChange?.(z), P(void 0), z !== p && (f(z), h.current !== null && (h.current.scrollTop = 0));
    },
    N = z => {
      const K = jPs.get(z);
      if (K !== void 0) {
        t.closeSettings(), i.executeCommand(K);
        return;
      }
      if (P4i(z)) {
        t.closeSettings(), i.executeCommand(RRi);
        return;
      }
      M(z);
    },
    O = z => {
      const K = z.entry.destination;
      if (K.kind === "tab") {
        N(K.tab);
        return;
      }
      if (K.kind === "command") {
        t.closeSettings(), i.executeCommand(K.commandId);
        return;
      }
      M(K.tab), P({
        kind: "search",
        destination: K
      });
    },
    U = (z, K) => {
      const G = z.querySelector(".cursor-settings-sidebar-cell-label");
      (k || G !== null && G.scrollWidth > G.clientWidth) && s.show(z, K);
    },
    j = kWl({
      membershipType: a.membershipType,
      subscriptionStatus: a.subscriptionStatus,
      isEnterpriseTeam: l.isEnterprise ?? !1,
      teamName: a.teamName
    }),
    $ = a.signedIn && a.email !== "" && a.signUpType !== cie.UNKNOWN,
    H = a.signedIn && a.membershipType === Ur.FREE,
    W = QMv({
      activeTab: g,
      dismissedGeneralCustomizeBanner: d
    });
  return Ife("div", {
    className: "cursor-settings-pane-outer-wrapper outline-hidden!",
    ref: A,
    tabIndex: -1,
    children: L$n("div", {
      className: `cursor-settings-layout-main ${k ? "cursor-settings-layout-main-compact-sidebar" : ""}`,
      children: [L$n("div", {
        className: `cursor-settings-sidebar ${k ? "cursor-settings-sidebar-compact" : ""}`,
        ref: I,
        children: [$ ? L$n("div", {
          className: "cursor-settings-sidebar-header",
          onMouseEnter: z => {
            if (!k) return;
            const K = [a.displayEmail, j].filter(Boolean).join(`
`);
            K !== "" && s.show(z.currentTarget, K);
          },
          onMouseLeave: s.hide,
          children: [Ife("div", {
            className: "cursor-settings-sidebar-avatar",
            children: Ife("p", {
              className: "cursor-settings-sidebar-avatar-initial",
              children: a.email.substring(0, 1)
            })
          }), L$n("div", {
            className: "cursor-settings-sidebar-header-content",
            children: [Ife("p", {
              className: "cursor-settings-sidebar-header-email",
              children: a.displayEmail
            }), j ? Ife("p", {
              className: "cursor-settings-sidebar-header-plan",
              children: j
            }) : null]
          })]
        }) : null, L$n("div", {
          className: "cursor-settings-sidebar-content",
          children: [Ife(oxI, {
            currentTab: g,
            isCompactSidebar: k,
            navModel: c,
            onActivateTab: N,
            onEscape: () => h.current?.focus(),
            onItemHover: U,
            onItemHoverEnd: s.hide,
            onSearchActiveChange: b,
            onSelectSearchResult: O,
            searchPlaceholder: o === void 0 ? "Search settings" : `Search settings ${o}`,
            searchRows: u,
            targetWindow: e
          }), _ ? null : Ife("div", {
            className: "cursor-settings-sidebar-cta-stack",
            children: H ? Ife(vxI, {
              isCompactSidebar: k
            }) : Ife(mF, {
              root: t.portalElement,
              children: Ife(pxI, {
                isCompactSidebar: k
              })
            })
          })]
        })]
      }), Ife("div", {
        className: "cursor-settings-pane-content",
        children: Ife("div", {
          className: `cursor-settings-pane-content-scroll ${k ? "cursor-settings-pane-content-scroll-compact" : ""}`,
          children: L$n("div", {
            className: `cursor-settings-pane-content-inner ${k ? "cursor-settings-pane-content-inner-compact" : ""} ${W ? "cursor-settings-pane-content-inner-banner" : ""}`,
            children: [W ? Ife(qII, {}) : null, wxv(g) ? Ife(UJ, {
              boundaryName: `SettingsTabBody:${g}`,
              children: Ife(bxI, {
                portalElement: t.portalElement,
                tab: g,
                workspace: n
              })
            }, g) : null]
          })
        })
      })]
    })
  });
}
function xxI({
  element: t,
  instantiationService: e,
  onClose: n,
  props: i
}) {
  const r = Qr(t),
    s = e.createInstance(weu),
    o = UII(),
    a = A10(IxI, {
      ...i,
      closeSettings: () => n?.(),
      account: s,
      containerRef: o,
      contextKeyService: e.invokeFunction(c => c.get(Dr)),
      portalElement: pV.get(r) ?? r.document.body,
      targetWindow: r
    }, t, e),
    l = bS(a, s);
  return {
    focus: () => (o.current ?? t).focus(),
    dispose: () => l.dispose()
  };
}
oEe(), Yy();
var AxI = "workbench.editor.aisettings",
  RxI = Xa("settings-editor-label-icon", yt.settings, "Icon of the settings editor label."),
  J5b = class Doo extends MA {
    get typeId() {
      return Doo.ID;
    }
    get resource() {
      return st.from({
        scheme: Mt.aiSettings,
        path: "cursor/aisettings"
      });
    }
    constructor(e, n, i, r, s) {
      super(), this.openTab = e, this.idToScrollTo = n, this.selectedPluginId = i, this.skipScrollToId = r, this.highlightStyle = s;
    }
    matches(e) {
      return super.matches(e) ? !0 : e instanceof Doo;
    }
    getName() {
      return "Cursor Settings";
    }
    getIcon() {
      return RxI;
    }
    toJSON() {
      return {
        openTab: this.openTab,
        idToScrollTo: this.idToScrollTo,
        selectedPluginId: this.selectedPluginId,
        skipScrollToId: this.skipScrollToId,
        highlightStyle: this.highlightStyle
      };
    }
    static fromJSON(e) {
      return new Doo(e.openTab, e.idToScrollTo, e.selectedPluginId, e.skipScrollToId, e.highlightStyle);
    }
  };
J5b.ID = "workbench.editor.aisettings.input";
var fQi = J5b,
  O$n = class extends xX {
    constructor(t, e, n, i, r, s) {
      super(O$n.ID, t, e, n), this._instantiationService = i, this.reactiveStorageService = r, this.uiOverlayService = s, this._pane = this._register(new ei());
    }
    createEditor(t) {
      t.classList.add("aichat-pane"), this.aichatContainer = gr(t, wi(`.${rEd}`)), this.aichatContainer.tabIndex = 0, this.aichatContainer.style.outline = "none", this.aichatContainer.setAttribute("role", "document"), this.aichatContainer.style.width = "100%", this.aichatContainer.style.height = "100%", this.aichatContainer.style.backgroundColor = this.themeService.getColorTheme().getColor(_bs)?.toString() ?? "", this._register(this.themeService.onDidColorThemeChange(e => {
        this.aichatContainer && (this.aichatContainer.style.backgroundColor = this.themeService.getColorTheme().getColor(_bs)?.toString() ?? "");
      }));
    }
    render(t) {
      if (this.aichatContainer === void 0) return;
      const e = {
        ...jDw({
          openTab: t.openTab,
          idToScrollTo: t.idToScrollTo,
          skipScrollToId: t.skipScrollToId,
          highlightStyle: t.highlightStyle
        }),
        onTabChange: n => {
          t.openTab = n, t.idToScrollTo = void 0;
        }
      };
      this._pane.value = xxI({
        element: this.aichatContainer,
        instantiationService: this._instantiationService,
        props: e
      }), t.idToScrollTo = void 0, this.uiOverlayService.setSettingsOpenData(void 0);
    }
    layout(t, e) {}
    async setInput(t, e, n, i) {
      await super.setInput(t, e, n, i), this.updateInputFromStorage(t), this.render(t);
    }
    clearInput() {
      this._pane.clear();
    }
    setEditorVisible(t) {
      const e = this.input;
      this.updateInputFromStorage(e), t && e && this.render(e);
    }
    updateInputFromStorage(t) {
      if (!t) return;
      const e = this.uiOverlayService.settingsOpenData.value;
      e && (t.openTab = e.openTab, t.idToScrollTo = e.idToScrollTo, t.skipScrollToId = e.skipScrollToId, t.highlightStyle = e.highlightStyle);
    }
    focus() {
      super.focus();
      const t = this.uiOverlayService.settingsOpenData.value;
      if (t) {
        const e = this.input;
        e.openTab = t.openTab, e.idToScrollTo = t.idToScrollTo, e.skipScrollToId = t.skipScrollToId, e.highlightStyle = t.highlightStyle, this.render(e);
      }
      this._pane.value ? this._pane.value.focus() : this.aichatContainer?.focus();
    }
  };
O$n.ID = AxI, O$n = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, ia), F(5, Y_)], O$n);
var Peu = class {
  constructor(t) {
    this.instantiationService = t;
  }
  canSerialize(t) {
    return t instanceof fQi;
  }
  serialize(t) {
    return JSON.stringify(t.toJSON());
  }
  deserialize(t, e) {
    const n = JSON.parse(e);
    return fQi.fromJSON(n);
  }
};
Peu = Ae([F(0, _n)], Peu);
var Meu = class extends at {
  constructor(t, e, n) {
    super(), this.aiSettingsService = t, this.editorService = e, this.editorGroupsService = n, this.aiSettingsService.addPopupListener(this.renderPopup.bind(this)), this.aiSettingsService.addClosePopupListener(this.dispose.bind(this));
  }
  renderPopup(t, e, n, i) {
    let r = this.editorGroupsService.activeGroup,
      s = this.editorGroupsService.findGroup({
        location: 1
      });
    s || (s = this.editorGroupsService.addGroup(this.editorGroupsService.activeGroup, 3)), r = s, this.editorService.openEditor(new fQi(n, i), {
      pinned: !0
    }, r);
  }
};
Meu = Ae([F(0, LE), F(1, mr), F(2, wa)], Meu), Ui.as(gf.Workbench).registerWorkbenchContribution(Meu, 3), E(), Un(), kt(), sa(), Ja(), Rs(), x$(), er(), ur(), bs(), Jy();
var eFb = gl("autorunSettingsRefreshService"),
  Deu = class {
    constructor(t, e, n, i, r, s) {
      xOf(t, e, n, i, r, s);
    }
  };
Deu = Ae([F(0, ia), F(1, ts), F(2, yi), F(3, fi), F(4, Pr), F(5, fb)], Deu), Cn(eFb, Deu, 0, 1);
var gQi = class {
  constructor(t) {}
};
gQi.ID = "workbench.contrib.autorunSettings", gQi = Ae([F(0, eFb)], gQi), Wo(gQi.ID, gQi, Ho.AfterRestored), E(), Gd(), Ve(), Gs(), Mu(), sa(), Xi(), M0(), Rs(), KPe();
function tFb(t) {
  const e = new URLSearchParams(t.query),
    n = e.get("state")?.trim();
  if (!n) return;
  const i = Ycs(n);
  return i || (e.get("source") === "cloud" ? n : void 0);
}
function PxI(t) {
  const n = new URLSearchParams(t.query).get("code");
  if (!n) return;
  const i = t.query.match(/(?:^|&)code=([^&]*)/);
  return i ? i[1] : n;
}
function MxI(t) {
  if (!am.equals(t.authority, FVs) || t.path !== "/oauth/callback" || fUn(t) !== void 0) return !1;
  const e = new URLSearchParams(t.query);
  return !!(tFb(t) && e.get("code"));
}
function DxI(t) {
  if (t instanceof Ts) switch (t.code) {
    case tr.NotFound:
      return "OAuth state not found or expired. Please try connecting again.";
    case tr.InvalidArgument:
      return t.rawMessage || t.message || "Invalid MCP authentication response.";
    case tr.PermissionDenied:
      return "You are not authorized to complete this MCP authentication flow.";
    case tr.DeadlineExceeded:
      return "MCP authentication timed out. Please try again.";
  }
  return t instanceof Error ? t.message : "Failed to complete the MCP authentication flow.";
}
var OZs = class extends at {
  constructor(t, e, n) {
    super(), this.cursorAuthenticationService = t, this.notificationService = e, this.logService = n, this._register(Czi.registerHandler({
      canHandleURL: i => MxI(i),
      handleURL: async i => (await this.handleCloudMcpOAuthCallback(i), !0)
    }));
  }
  async handleCloudMcpOAuthCallback(t) {
    const e = tFb(t),
      n = PxI(t);
    if (!e || !n) {
      this.notificationService.error("Missing OAuth callback parameters for cloud MCP authentication.");
      return;
    }
    if (FTf(e)) {
      bAi({
        stateId: e,
        error: Xcs
      }), this.notificationService.info(Xcs);
      return;
    }
    LTf(e);
    try {
      await (await this.cursorAuthenticationService.dashboardClient()).completeMcpOAuth(new RZr({
        stateId: e,
        authorizationCode: n
      })), OTf(e), this.notificationService.info("MCP authorization complete.");
    } catch (i) {
      const r = DxI(i);
      this.logService.error("[CloudMcpOAuthCallbackContribution] Failed to complete cloud MCP OAuth callback", i), bAi({
        stateId: e,
        error: r
      }), this.notificationService.error(r);
    }
  }
};
OZs = Ae([F(0, ts), F(1, $r), F(2, Ni)], OZs), Wo("workbench.cloudMcpOAuthCallback", OZs, Ho.BlockRestore, {
  disableInGlass: !0
}), cd(), Q4(), US(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(O$n, O$n.ID, "Cursor Settings"), [new qp(fQi)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(fQi.ID, Peu), E(), Oa(), To(), Q4(), cd(), US(), Ve(), E(), Xn(), vs(), Ve(), v_(), Sn(), kt(), er(), jl(), BJ(), BO(), E(), lp(), Rt(), xh(), qn(), ho(), Cbe(), ba(), qt(), dEe(), KO(), ul(), gv(), d6v(), psc();
import { useEffect as FZs, useMemo as wq, useState as fNt, useSyncExternalStore as nFb } from "./react-runtime/react/esm-index-production.js";
import NxI from "./react-runtime/react-dom/esm-client-production.js";
E(), lDs(), pDs(), psc(), Nc(), vme();
import { c as LxI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as iFb } from "./react-runtime/react/esm-index-production.js";
import { jsx as rFb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OxI(t, e) {
  return t.kind !== e.kind ? !1 : t.kind === "progress" && e.kind === "progress" ? t.direction === e.direction && t.doneCount === e.doneCount && t.totalCount === e.totalCount : !0;
}
var FxI = {
  isEqual: OxI
};
function BxI() {
  const t = LxI(31),
    e = Qe(UDe);
  let n;
  t[0] !== e ? (n = () => e.bannerState(), t[0] = e, t[1] = n) : n = t[1];
  const i = n,
    r = Lp(e.onDidChange, i, FxI);
  let s, o;
  t[2] !== e ? (s = () => {
    e.refresh();
  }, o = [e], t[2] = e, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), iFb(s, o);
  let a, l;
  t[5] !== e || t[6] !== r.kind ? (a = () => {
    r.kind === "offer" && e.reportBannerShown();
  }, l = [e, r.kind], t[5] = e, t[6] = r.kind, t[7] = a, t[8] = l) : (a = t[7], l = t[8]), iFb(a, l);
  let c;
  t[9] !== e ? (c = () => {
    e.start("TO_STORE", "banner");
  }, t[9] = e, t[10] = c) : c = t[10];
  const u = c;
  let d;
  t[11] !== e ? (d = () => {
    e.dismissBanner();
  }, t[11] = e, t[12] = d) : d = t[12];
  const h = d;
  let p;
  t[13] !== e ? (p = () => {
    e.cancel();
  }, t[13] = e, t[14] = p) : p = t[14];
  const f = p;
  if (r.kind === "hidden") return null;
  if (r.kind === "progress") {
    if (!r.startedFromBanner) return null;
    let b;
    t[15] !== r.direction ? (b = zye.progressTitle(r.direction), t[15] = r.direction, t[16] = b) : b = t[16];
    const y = b;
    let S;
    t[17] !== f ? (S = {
      label: zye.progressCancel,
      onClick: f,
      trailingArrow: !1
    }, t[17] = f, t[18] = S) : S = t[18];
    let k;
    t[19] !== r.doneCount || t[20] !== r.totalCount ? (k = zye.progressDescription(r.doneCount, r.totalCount), t[19] = r.doneCount, t[20] = r.totalCount, t[21] = k) : k = t[21];
    let w;
    return t[22] !== k || t[23] !== S || t[24] !== y ? (w = rFb(KDs, {
      action: S,
      ariaLabel: y,
      description: k,
      title: y
    }), t[22] = k, t[23] = S, t[24] = y, t[25] = w) : w = t[25], w;
  }
  let g;
  t[26] !== u ? (g = {
    label: zye.offerAction,
    onClick: u
  }, t[26] = u, t[27] = g) : g = t[27];
  let _;
  return t[28] !== h || t[29] !== g ? (_ = rFb(KDs, {
    action: g,
    ariaLabel: zye.ariaLabel,
    description: zye.offerDescription,
    dismissLabel: zye.offerDismiss,
    onDismiss: h,
    title: zye.offerTitle
  }), t[28] = h, t[29] = g, t[30] = _) : _ = t[30], _;
}
lXt(), fNn(), E(), _a(), Ri();
var sFb = "https://cursor.com/download/bot?download=1";
function oFb(t, {
  backendUrl: e,
  platform: n = aAe,
  arch: i = oAe
}) {
  const r = vt1({
    os: n,
    arch: i
  });
  return r === void 0 ? sFb : gt1({
    platform: r,
    attribution: t,
    origin: e
  }) ?? sFb;
}
Ozl(), Fnc(), E(), E6n();