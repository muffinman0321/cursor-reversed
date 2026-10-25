function _lE({
  workspace: t
}) {
  const e = Qe(Y_),
    n = Qe(Sb),
    i = ji(t, Lc),
    r = YO(e.manageSharingModal),
    s = r !== void 0,
    o = vlE(),
    [a, l] = WDt(r),
    [c, u] = WDt(r?.access ?? "private"),
    [d, h] = WDt(r?.shareUrl),
    [p, f] = WDt(r?.title ?? "Public link"),
    [g, _] = WDt(r?.accessDescription ?? ""),
    [b, y] = WDt(!1),
    [S, k] = WDt(null),
    [w, T, I] = Yie(2e3),
    [A, P] = WDt(!1);
  r !== a && (l(r), r !== void 0 && (u(r.access), h(r.shareUrl), f(r.title), _(r.accessDescription), y(!1), k(null), P(!1), I()));
  const M = q5c(() => {
      b || e.closeManageSharingModal();
    }, [b, e]),
    N = q5c(async z => {
      try {
        await n.writeText(z), T();
      } catch (K) {
        const G = K instanceof Error ? K.name : typeof K;
        i.warn(`[ManageSharingDialog] Failed to copy share URL (${G})`);
      }
    }, [n, i, T]),
    O = q5c((z, K) => {
      const G = z.detail !== 0;
      N(K), G && z.currentTarget.blur();
    }, [N]),
    U = async z => {
      if (!r || b || z === c) return;
      const K = r,
        G = c,
        Y = d,
        Q = g,
        X = p,
        ee = () => e.manageSharingModal.value === K;
      y(!0), k(null), u(z), h(void 0);
      try {
        const te = await K.onChangeAccess(z);
        if (!ee()) return;
        h(te.shareUrl), _(te.description), f(te.title), u(te.access), te.shareUrl ? await N(te.shareUrl) : I();
      } catch (te) {
        if (!ee()) return;
        u(G), h(Y), _(Q), f(X), k(z === "private" ? "Failed to unshare transcript. Try again later." : d0v(te));
        const ie = te instanceof Error ? te.name : typeof te;
        i.error(`[ManageSharingDialog] Failed to change sharing access (${ie})`);
      } finally {
        ee() && y(!1);
      }
    },
    j = c !== "private",
    $ = j && d !== void 0,
    H = b && j && d === void 0,
    W = r?.control !== "dropdown" && !$ && !H;
  return GDt(xr, {
    "aria-label": r ? kZl(r.agentName) : "Share transcript",
    backdropStylexStyles: x8n.dialogBackdrop,
    onOpenChange: z => {
      z || M();
    },
    open: s,
    rootStylexStyles: x8n.dialogRoot,
    size: "md",
    children: [WU(xr.Header, {
      rootStyle: x8n.dialogHeader,
      title: WU("span", {
        className: "glass-1lliihq glass-euugli glass-193iq5w glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
        title: r ? `Share "${r.agentName.trim() || "Untitled Chat"}"` : void 0,
        children: r ? kZl(r.agentName) : "Share transcript"
      }),
      titleWeight: "semibold",
      children: b ? null : WU(xr.Close, {})
    }), WU(xr.Content, {
      children: GDt("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-h8yej3 glass-euugli glass-9f619",
        children: [GDt("div", {
          className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-ehausa glass-h8yej3 glass-euugli",
          children: [GDt("div", {
            className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1iyjqo2 glass-s83m0k glass-euugli",
            children: [WU(Jt, {
              color: "primary",
              id: o,
              size: "md",
              weight: "medium",
              children: p
            }), g ? WU(Jt, {
              color: "secondary",
              size: "sm",
              children: g
            }) : null]
          }), WU("div", {
            className: "glass-2lah0s",
            children: r?.control === "dropdown" ? GDt(mn, {
              onOpenChange: z => {
                P(z);
              },
              open: A,
              children: [WU(mn.Trigger, {
                disabled: b || !r,
                children: WU(gne, {
                  "aria-labelledby": o,
                  disabled: b || !r,
                  open: A,
                  size: "md",
                  variant: "outline",
                  children: z5c.find(z => z.value === c)?.label ?? "Private"
                })
              }), WU(mn.Content, {
                "aria-label": "Sharing access",
                backdrop: !1,
                minWidth: 260,
                offset: 8,
                placement: "bottom-end",
                width: 280,
                children: z5c.map(z => {
                  const K = r.optionDescriptions?.[z.value] ?? z.fallbackDescription;
                  return WU(mn.Item, {
                    disabled: b,
                    onSelect: () => {
                      U(z.value);
                    },
                    trailing: z.value === c ? WU($t, {
                      "aria-hidden": !0,
                      name: "check",
                      size: "sm"
                    }) : void 0,
                    children: GDt("span", {
                      className: "glass-78zum5 glass-euugli glass-dt5ytf glass-137clkk",
                      children: [WU("span", {
                        className: "glass-11wthnw glass-1ja60sm glass-1yl5bsf glass-1wd3ewq",
                        children: z.label
                      }), WU("span", {
                        className: "glass-1wm8ruf glass-spwq11 glass-19aaqeu glass-eaf4i8",
                        children: K
                      })]
                    })
                  }, z.value);
                })
              })]
            }) : WU(Tv, {
              "aria-labelledby": o,
              checked: j,
              disabled: b || !r,
              onCheckedChange: z => {
                U(z ? r?.switchOnAccess ?? "public" : "private");
              },
              size: "md",
              variant: "green"
            })
          })]
        }), $ ? WU("div", {
          className: "glass--default-marker glass-h8yej3 glass-euugli",
          "data-component": "share-link-field",
          "data-share-link-field": !0,
          children: GDt(Fu.Root, {
            size: "lg",
            children: [WU(Fu.Input, {
              "aria-label": "Share link",
              readOnly: !0,
              value: d
            }), GDt(Fu.Button, {
              disabled: b,
              onClick: z => {
                O(z, d);
              },
              rootStyle: [x8n.copyButton, w && x8n.copyButtonVisible],
              variant: "secondary",
              children: [w ? WU($t, {
                "aria-hidden": !0,
                name: "check",
                size: "xs"
              }) : null, w ? "Copied" : "Copy"]
            })]
          })
        }) : H ? WU(Jt, {
          color: "secondary",
          size: "md",
          children: "Creating link\u2026"
        }) : W ? WU(Jt, {
          color: "secondary",
          size: "md",
          children: "Enable to get a shareable link"
        }) : null, S ? WU(Jt, {
          color: "red",
          size: "sm",
          children: S
        }) : null]
      })
    }), WU(xr.Footer, {
      children: WU(Fn, {
        disabled: b,
        onClick: M,
        variant: "primary",
        children: "Done"
      })
    })]
  });
}
var z5c,
  x8n,
  blE = L({
    "manage-sharing-dialog.react.js"() {
      "use strict";

      E(), Rt(), qOn(), p0v(), Yy(), T1e(), Yn(), _Be(), S1(), Cu(), z5c = [{
        value: "private",
        label: "Private",
        fallbackDescription: "Only you can view this transcript."
      }, {
        value: "team",
        label: "Team-only",
        fallbackDescription: "Anyone on your team can view this transcript."
      }, {
        value: "public",
        label: "Public",
        fallbackDescription: "Anyone with the link can view this transcript."
      }], x8n = {
        dialogBackdrop: {
          kY2c9j: "glass-ots6le",
          $$css: !0
        },
        dialogRoot: {
          kY2c9j: "glass-1wgdfok",
          $$css: !0
        },
        dialogHeader: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        copyButton: {
          kSiTet: "glass-g01cxk glass-16ah0xd glass-25t5g8",
          kfzvcC: "glass-47corl glass-p4ci0i glass-m29t2d",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-7pq1vu glass-sagj69",
          kAMwcw: "glass-6ekqhr",
          $$css: !0
        },
        copyButtonVisible: {
          kSiTet: "glass-1hc1fzr",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        }
      };
    }
  });
function ylE(t) {
  switch (t) {
    case "pro":
      return "Pro";
    case "pro_plus":
      return "Pro+";
    case "ultra":
      return "Ultra";
    default:
      return "Pro";
  }
}
function SlE(t) {
  switch (t) {
    case "pro":
      return "20";
    case "pro_plus":
      return "60";
    case "ultra":
      return "200";
    default:
      return "";
  }
}
function klE(t) {
  switch (t) {
    case "pro":
      return "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
    case "pro_plus":
      return "Get 3x more usage than Pro, unlock higher limits on Agent, and more.";
    case "ultra":
      return "Get maximum value with 20x usage limits and early access to advanced features.";
    default:
      return "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
  }
}
function wlE(t, e) {
  return t !== Ur.FREE && t !== Ur.FREE_TRIAL && e !== "trialing";
}
var ClE = L({
    "upgradeTierPresentation.js"() {
      "use strict";

      E(), Hm();
    }
  }),
  Ulb = {};
fa(Ulb, {
  GlassUpgradeConfirmationModal: () => ElE
});
import { useCallback as V5c, useState as TlE } from "./react-runtime/react/esm-index-production.js";
import { jsx as A8n, jsxs as iqi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ElE({
  workspace: t
}) {
  const e = Qe(Y_),
    n = Qe(ts),
    i = ji(t, eb),
    r = ji(t, Lc),
    s = YO(e.upgradeConfirmationModal),
    o = s !== void 0,
    a = s?.tier,
    l = s?.server,
    [c, u] = TlE(!1),
    {
      membershipType: d,
      subscriptionStatus: h
    } = c2t(),
    p = a ? ylE(a) : "",
    f = a ? SlE(a) : "",
    g = a ? klE(a) : "",
    _ = wlE(d, h),
    b = V5c(I => {
      e.closeUpgradeConfirmationModal(I);
    }, [e]),
    y = V5c(() => {
      c || b(!1);
    }, [b, c]),
    S = V5c(async () => {
      if (!c) {
        if (l !== void 0) {
          b(!0);
          return;
        }
        if (a) {
          u(!0);
          try {
            const I = await n.tryImmediateUpgrade(a);
            I.invoiceUrl && i.open(I.invoiceUrl, {
              openExternal: !0
            }), b(!0);
          } catch (I) {
            r.error("[GlassUpgradeConfirmationModal] Immediate upgrade failed:", I), b(!1);
          } finally {
            u(!1);
          }
        }
      }
    }, [b, n, c, r, i, l, a]);
  if (!o || !a && l === void 0) return null;
  const k = l?.title ?? `Confirm Upgrade to ${p}`,
    w = l?.message ?? (_ ? `You will be charged $${f}/month, and receive a prorated refund for the remaining days in your current plan.` : `Your saved payment method will be charged $${f}/month.`),
    T = l?.confirmLabel ?? `Upgrade to ${p}`;
  return iqi(xr, {
    "aria-label": k,
    backdropStylexStyles: K5c.dialogBackdrop,
    onOpenChange: I => !I && y(),
    open: o,
    rootStylexStyles: K5c.dialogRoot,
    size: "md",
    children: [iqi(xr.Header, {
      children: [iqi("div", {
        children: [A8n(xr.Title, {
          children: k
        }), l === void 0 ? A8n(xr.Description, {
          children: g
        }) : null]
      }), A8n(xr.Close, {})]
    }), iqi(xr.Content, {
      className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy",
      children: [A8n("p", {
        className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-1wm8ruf glass-37zpob glass-14s4slr",
        "data-component": "glass-upgrade-confirmation-charge-note",
        children: w
      }), iqi("div", {
        className: "glass-78zum5 glass-13a6bvl glass-1oot3zn",
        "data-component": "glass-upgrade-confirmation-actions",
        children: [A8n(Fn, {
          disabled: c,
          onClick: y,
          variant: "secondary",
          children: "Cancel"
        }), A8n(Fn, {
          disabled: c,
          onClick: () => void S(),
          variant: "primary",
          children: c ? "Upgrading\u2026" : T
        })]
      })]
    })]
  });
}
var K5c,
  IlE = L({
    "glass-upgrade-confirmation-modal.react.js"() {
      "use strict";

      E(), Rt(), ClE(), Rs(), Yy(), yen(), T1e(), Yn(), Cu(), Bb(), K5c = {
        dialogBackdrop: {
          kY2c9j: "glass-ots6le",
          $$css: !0
        },
        dialogRoot: {
          kY2c9j: "glass-1wgdfok",
          $$css: !0
        }
      };
    }
  }),
  jlb,
  Y5c,
  $lb,
  xlE = L({
    "remote-control-qr.js"() {
      "use strict";

      E(), jlb = "https://apps.apple.com/app/cursor/id6767085653", Y5c = 29, $lb = "M0 0h7v1H0zM8 0h3v1H8zM12 0h1v1H12zM14 0h2v1H14zM17 0h3v1H17zM22 0h7v1H22zM0 1h1v1H0zM6 1h1v1H6zM8 1h1v1H8zM10 1h1v1H10zM14 1h1v1H14zM18 1h1v1H18zM22 1h1v1H22zM28 1h1v1H28zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM10 2h1v1H10zM12 2h2v1H12zM18 2h3v1H18zM22 2h1v1H22zM24 2h3v1H24zM28 2h1v1H28zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h3v1H8zM13 3h1v1H13zM15 3h1v1H15zM17 3h1v1H17zM19 3h1v1H19zM22 3h1v1H22zM24 3h3v1H24zM28 3h1v1H28zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM9 4h1v1H9zM12 4h6v1H12zM19 4h1v1H19zM22 4h1v1H22zM24 4h3v1H24zM28 4h1v1H28zM0 5h1v1H0zM6 5h1v1H6zM19 5h2v1H19zM22 5h1v1H22zM28 5h1v1H28zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h7v1H22zM8 7h2v1H8zM11 7h4v1H11zM17 7h3v1H17zM0 8h1v1H0zM2 8h2v1H2zM5 8h3v1H5zM9 8h1v1H9zM11 8h2v1H11zM15 8h4v1H15zM22 8h1v1H22zM25 8h1v1H25zM27 8h2v1H27zM1 9h1v1H1zM3 9h2v1H3zM9 9h4v1H9zM16 9h1v1H16zM19 9h4v1H19zM24 9h1v1H24zM28 9h1v1H28zM1 10h1v1H1zM4 10h1v1H4zM6 10h1v1H6zM9 10h1v1H9zM16 10h2v1H16zM21 10h2v1H21zM24 10h1v1H24zM26 10h2v1H26zM0 11h6v1H0zM10 11h2v1H10zM15 11h1v1H15zM28 11h1v1H28zM0 12h1v1H0zM2 12h2v1H2zM6 12h1v1H6zM8 12h2v1H8zM11 12h3v1H11zM17 12h1v1H17zM23 12h1v1H23zM25 12h2v1H25zM0 13h1v1H0zM2 13h1v1H2zM5 13h1v1H5zM7 13h4v1H7zM15 13h1v1H15zM17 13h3v1H17zM22 13h1v1H22zM26 13h3v1H26zM0 14h4v1H0zM6 14h3v1H6zM10 14h2v1H10zM13 14h1v1H13zM16 14h1v1H16zM19 14h1v1H19zM22 14h1v1H22zM26 14h3v1H26zM2 15h1v1H2zM5 15h1v1H5zM7 15h1v1H7zM9 15h1v1H9zM14 15h1v1H14zM18 15h3v1H18zM24 15h1v1H24zM27 15h1v1H27zM0 16h3v1H0zM6 16h1v1H6zM8 16h2v1H8zM11 16h1v1H11zM13 16h2v1H13zM16 16h1v1H16zM19 16h3v1H19zM24 16h2v1H24zM27 16h1v1H27zM2 17h4v1H2zM8 17h1v1H8zM12 17h2v1H12zM15 17h1v1H15zM17 17h1v1H17zM21 17h1v1H21zM23 17h1v1H23zM25 17h3v1H25zM0 18h1v1H0zM2 18h2v1H2zM5 18h2v1H5zM8 18h4v1H8zM13 18h1v1H13zM15 18h3v1H15zM20 18h2v1H20zM24 18h1v1H24zM26 18h1v1H26zM3 19h2v1H3zM8 19h1v1H8zM10 19h1v1H10zM15 19h4v1H15zM23 19h1v1H23zM26 19h1v1H26zM1 20h2v1H1zM6 20h1v1H6zM8 20h2v1H8zM13 20h14v1H13zM8 21h1v1H8zM11 21h1v1H11zM14 21h1v1H14zM16 21h1v1H16zM18 21h1v1H18zM20 21h1v1H20zM24 21h5v1H24zM0 22h7v1H0zM8 22h4v1H8zM13 22h2v1H13zM16 22h1v1H16zM19 22h2v1H19zM22 22h1v1H22zM24 22h2v1H24zM27 22h1v1H27zM0 23h1v1H0zM6 23h1v1H6zM8 23h1v1H8zM12 23h5v1H12zM18 23h1v1H18zM20 23h1v1H20zM24 23h2v1H24zM28 23h1v1H28zM0 24h1v1H0zM2 24h3v1H2zM6 24h1v1H6zM10 24h3v1H10zM15 24h3v1H15zM20 24h5v1H20zM26 24h1v1H26zM0 25h1v1H0zM2 25h3v1H2zM6 25h1v1H6zM8 25h2v1H8zM11 25h1v1H11zM14 25h5v1H14zM20 25h2v1H20zM24 25h2v1H24zM28 25h1v1H28zM0 26h1v1H0zM2 26h3v1H2zM6 26h1v1H6zM8 26h4v1H8zM13 26h2v1H13zM16 26h1v1H16zM18 26h1v1H18zM20 26h2v1H20zM23 26h1v1H23zM26 26h1v1H26zM28 26h1v1H28zM0 27h1v1H0zM6 27h1v1H6zM11 27h3v1H11zM20 27h2v1H20zM23 27h3v1H23zM27 27h1v1H27zM0 28h7v1H0zM8 28h2v1H8zM11 28h1v1H11zM13 28h2v1H13zM16 28h1v1H16zM18 28h3v1H18zM23 28h1v1H23zM27 28h1v1H27z";
    }
  }),
  Hlb = {};
fa(Hlb, {
  GlassSteerFromPhoneModal: () => PlE
});
import { c as Wlb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as AlE } from "./react-runtime/react/esm-index-production.js";
import { jsx as fpt, jsxs as Glb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RlE(t) {
  const e = Wlb(3),
    {
      url: n
    } = t,
    [i, r] = AlE(!1);
  if (i) return null;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = () => r(!0), e[0] = s) : s = e[0];
  let o;
  return e[1] !== n ? (o = fpt("img", {
    className: "glass-1lliihq glass-h8yej3 glass-1wkxgih glass-l1xv1r glass-1xmow02",
    alt: "",
    draggable: !1,
    onError: s,
    src: n
  }), e[1] = n, e[2] = o) : o = e[2], o;
}
function PlE(t) {
  const e = Wlb(9),
    n = Qe(Y_),
    i = YO(n.steerFromCloudModal),
    r = ure();
  let s;
  e[0] !== n ? (s = h => {
    h || n.closeSteerFromCloudModal();
  }, e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  if (!i) return null;
  const a = r === "dark" ? qlb : zlb;
  let l;
  e[2] !== a ? (l = fpt(RlE, {
    url: a
  }, a), e[2] = a, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = fpt(xr.Header, {
    title: X5c,
    titleWeight: "semibold",
    children: fpt(xr.Close, {})
  }), e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = fpt(xr.Content, {
    children: Glb("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-2b8uid glass-1oot3zn glass-usxwy5",
      "data-component": "steer-from-phone-modal",
      children: [fpt("div", {
        className: "glass-83z2og glass-1m7fhj7 glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1fcjpnv glass-1psz5dr glass-gz2kjz glass-jniwn5 glass-14ju556",
        children: fpt("svg", {
          "aria-label": `QR code linking to ${jlb}`,
          height: "145",
          role: "img",
          shapeRendering: "crispEdges",
          viewBox: `0 0 ${Y5c} ${Y5c}`,
          width: "145",
          children: fpt("path", {
            d: $lb,
            fill: "#000000"
          })
        })
      }), fpt(Jt, {
        as: "p",
        color: "secondary",
        size: "sm",
        className: "glass-azqhv0 glass-1w2vvpw",
        children: Vlb
      })]
    })
  }), e[5] = u) : u = e[5];
  let d;
  return e[6] !== o || e[7] !== l ? (d = Glb(xr, {
    "aria-label": X5c,
    onOpenChange: o,
    open: !0,
    rootStylexStyles: Klb.dialog,
    size: "sm",
    children: [l, c, u]
  }), e[6] = o, e[7] = l, e[8] = d) : d = e[8], d;
}
var qlb,
  zlb,
  X5c,
  Vlb,
  Klb,
  MlE = L({
    "glass-steer-from-phone-modal.react.js"() {
      "use strict";

      E(), Rt(), Yy(), xlE(), X$(), T1e(), Yn(), qlb = "https://cursor.com/mobile-launch-in-app-ad-modal-dark.png", zlb = "https://cursor.com/mobile-launch-in-app-ad-modal-light.png", X5c = "Connect Cursor to Your Phone", Vlb = "Scan to download Cursor for iOS and steer your agents from anywhere", Klb = {
        dialog: {
          kVQacm: "glass-b3r6kr",
          $$css: !0
        }
      };
    }
  }),
  Ylb = {};
fa(Ylb, {
  PrivateInferenceDownloadDialog: () => NlE
});
import { c as DlE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as rqi, jsxs as dqs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function NlE() {
  const t = DlE(16),
    e = Qe(Y_),
    n = YO(e.privateInferenceDownloadPrompt);
  let i;
  t[0] !== e ? (i = d => {
    e.closePrivateInferenceDownloadPrompt(d);
  }, t[0] = e, t[1] = i) : i = t[1];
  const r = i;
  let s;
  t[2] !== r ? (s = d => !d && r("continueUpdate"), t[2] = r, t[3] = s) : s = t[3];
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = dqs(xr.Header, {
    children: [dqs("div", {
      children: [rqi(xr.Title, {
        children: "Cursor Private Inference is available"
      }), rqi(xr.Description, {
        children: "Download Cursor Private Inference to use your organization\u2019s private inference deployment."
      })]
    }), rqi(xr.Close, {})]
  }), t[4] = o) : o = t[4];
  let a;
  t[5] !== r ? (a = rqi(Fn, {
    onClick: () => r("continueUpdate"),
    variant: "secondary",
    children: "Continue Update"
  }), t[5] = r, t[6] = a) : a = t[6];
  let l;
  t[7] !== r ? (l = rqi(Fn, {
    onClick: () => r("download"),
    variant: "primary",
    children: "Download Cursor Private Inference"
  }), t[7] = r, t[8] = l) : l = t[8];
  let c;
  t[9] !== a || t[10] !== l ? (c = dqs(xr.Footer, {
    children: [a, l]
  }), t[9] = a, t[10] = l, t[11] = c) : c = t[11];
  let u;
  return t[12] !== n || t[13] !== s || t[14] !== c ? (u = dqs(xr, {
    "aria-label": "Cursor Private Inference is available",
    onOpenChange: s,
    open: n,
    size: "lg",
    children: [o, c]
  }), t[12] = n, t[13] = s, t[14] = c, t[15] = u) : u = t[15], u;
}
var LlE = L({
    "private-inference-download-dialog.react.js"() {
      "use strict";

      E(), Rt(), Yy(), T1e(), Yn();
    }
  }),
  Xlb = {};
fa(Xlb, {
  RunningExtensionsRoot: () => ecE
});
import { c as hqs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as OlE, useMemo as FlE, useRef as Qlb, useState as BlE } from "./react-runtime/react/esm-index-production.js";
import { jsx as my, Fragment as Q5c, jsxs as Cre } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UlE(t) {
  const e = t.runningLocation;
  if (e) {
    if (e instanceof t2t) return {
      label: e.affinity > 0 ? `Renderer Worker ${e.affinity + 1}` : "Renderer Worker",
      description: "Runs in a local web-worker extension host inside this renderer process."
    };
    switch (e.kind) {
      case 1:
        return {
          label: e.affinity > 0 ? `Ext Host Process ${e.affinity + 1}` : "Ext Host Process",
          description: "Runs in a separate local OS process for extension-host work."
        };
      case 3:
        return {
          label: "Remote Host",
          description: "Runs in the remote extension host for this workspace."
        };
      default:
        {
          const n = e;
          return {
            label: String(n),
            description: String(n)
          };
        }
    }
  }
}
function jlE(t) {
  return ecb.has(t.id.toLowerCase());
}
function Z5c(t) {
  return t === "disabled-workspace" || t === "disabled-globally" || t === "disabled-workspace-pending-reload" || t === "disabled-globally-pending-reload";
}
function Zlb(t) {
  return t === "running" || t === "disabled-workspace-pending-reload" || t === "disabled-globally-pending-reload";
}
function $lE(t, e) {
  const n = t?.activationStarted === !0;
  if (e) {
    if (e.enablementState === 10) return n ? "disabled-workspace-pending-reload" : "disabled-workspace";
    if (e.enablementState === 9) return n ? "disabled-globally-pending-reload" : "disabled-globally";
  }
  return n ? "running" : "inactive";
}
function HlE(t, e, n) {
  const i = new Map();
  for (const l of t.extensions) !l.main && !l.browser || i.set(l.identifier.value.toLowerCase(), l);
  const r = t.getExtensionsStatus(),
    s = new Set(n.map(l => l.toLowerCase())),
    o = new Set(s);
  for (const [l, c] of i) r[c.identifier.value]?.activationStarted && o.add(l);
  for (const l of s) {
    const c = e.get(l);
    (c?.enablementState === 9 || c?.enablementState === 10) && o.add(l);
  }
  const a = [];
  for (const l of o) {
    const c = i.get(l),
      u = c ? r[c.identifier.value] : void 0,
      d = e.get(l),
      h = $lE(u, d),
      p = u?.activationTimes,
      f = p !== void 0 ? p.codeLoadingTime + p.activateCallTime : void 0,
      g = u ? UlE(u) : void 0,
      _ = c?.identifier.value ?? d?.identifier.id ?? l,
      b = c?.displayName ?? d?.displayName ?? _,
      y = c?.version ?? d?.version;
    a.push({
      id: _,
      name: b,
      version: y,
      state: h,
      codeLoadingTime: p?.codeLoadingTime,
      activateCallTime: p?.activateCallTime,
      activateResolvedTime: p?.activateResolvedTime,
      activationTime: f,
      isStartup: p?.activationReason.startup ?? !1,
      activationEvent: p?.activationReason.activationEvent,
      runningLocationLabel: g?.label,
      runningLocationDescription: g?.description,
      isRemoteHost: u?.runningLocation?.kind === 3,
      errorCount: u?.runtimeErrorsTotalCount ?? 0,
      isGlassEligible: s.has(l),
      marketplaceInfo: d
    });
  }
  return a.sort((l, c) => {
    if (l.errorCount !== c.errorCount) return c.errorCount - l.errorCount;
    const u = J5c[l.state] - J5c[c.state];
    return u !== 0 ? u : l.state === "running" ? (c.activationTime ?? 0) - (l.activationTime ?? 0) : l.name.localeCompare(c.name);
  }), a;
}
function WlE(t) {
  if (t.activationTime !== void 0) return t.isStartup ? "Startup" : t.activationEvent === "onStartupFinished" ? "Deferred" : t.activationEvent === "api" ? "API" : t.activationEvent?.startsWith("onResolveRemoteAuthority:") ? "Remote Resolver" : t.activationEvent ?? "On demand";
}
function GlE(t) {
  if (t.activationTime === void 0) return;
  const e = [`Activation: ${t.activationTime}ms`];
  return t.codeLoadingTime !== void 0 && e.push(`Code load: ${t.codeLoadingTime}ms`), t.activateCallTime !== void 0 && e.push(`activate(): ${t.activateCallTime}ms`), t.activateResolvedTime !== void 0 && e.push(`Resolved: ${t.activateResolvedTime}ms`), t.activationEvent !== void 0 && e.push(`Event: ${t.activationEvent}`), e;
}
function qlE(t) {
  const e = hqs(4),
    {
      details: n
    } = t;
  let i;
  e[0] !== n ? (i = n.map(zlE), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = my(to, {
    children: my("div", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-12ro6kh glass-jlip5 glass-kyw5k8",
      children: i
    })
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function zlE(t) {
  return my(Jt, {
    color: "primary",
    size: "xs",
    children: t
  }, t);
}
function VlE(t) {
  const e = hqs(2),
    {
      text: n
    } = t;
  let i;
  return e[0] !== n ? (i = my(to, {
    children: my("div", {
      className: "glass-12ro6kh glass-jlip5 glass-kyw5k8",
      children: my(Jt, {
        color: "primary",
        size: "xs",
        children: n
      })
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function KlE(t) {
  switch (t.state) {
    case "running":
      return;
    case "disabled-workspace-pending-reload":
      return {
        label: "Disabled (Reload Required)",
        tooltip: "Disabled for this workspace only. It is still running until you reload this window.",
        color: "secondary"
      };
    case "disabled-globally-pending-reload":
      return {
        label: "Disabled (Reload Required)",
        tooltip: "Disabled globally for this user. It is still running until you reload this window.",
        color: "secondary"
      };
    case "disabled-workspace":
      return {
        label: "Disabled (Workspace)",
        tooltip: "Disabled for this workspace only. Reload after re-enabling to load.",
        color: "secondary"
      };
    case "disabled-globally":
      return {
        label: "Disabled",
        tooltip: "Disabled globally for this user. Reload after re-enabling to load.",
        color: "secondary"
      };
    case "inactive":
      return {
        label: t.isGlassEligible ? "Not Loaded" : "Unknown",
        tooltip: t.isGlassEligible ? "Allowed in this Glass workspace but not currently running. It likely has not been triggered for activation yet." : "Not expected to run in this Glass workspace.",
        color: "secondary"
      };
  }
}
function YlE(t) {
  if (!t.marketplaceInfo) return {
    canChange: !1,
    showDisable: !1,
    showEnable: !1
  };
  const e = Z5c(t.state);
  return {
    canChange: !0,
    showDisable: !e,
    showEnable: e
  };
}
function Jlb(t) {
  const e = hqs(84),
    {
      row: n,
      handle: i
    } = t,
    r = n.activationTime !== void 0 ? `Activation ${n.activationTime}ms` : void 0;
  let s;
  e[0] !== n ? (s = WlE(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = GlE(n), e[2] = n, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== n ? (c = KlE(n), e[4] = n, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== n ? (d = YlE(n), e[6] = n, e[7] = d) : d = e[7];
  const {
    showDisable: h,
    showEnable: p
  } = d;
  let f;
  e[8] !== i.clipboardService || e[9] !== i.notificationService || e[10] !== n.id ? (f = () => {
    (async () => {
      try {
        await i.clipboardService.writeText(n.id), i.notificationService.notify({
          severity: ii.Info,
          message: `Copied extension id "${n.id}" to clipboard.`,
          id: lm.copyExtensionId
        });
      } catch (de) {
        const ue = de;
        i.notificationService.notify({
          severity: ii.Error,
          message: `Failed to copy extension id: ${ue instanceof Error ? ue.message : String(ue)}`,
          id: lm.copyExtensionIdFailed
        });
      }
    })();
  }, e[8] = i.clipboardService, e[9] = i.notificationService, e[10] = n.id, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] !== i.displayName || e[13] !== i.extensionsWorkbenchService || e[14] !== i.hostService || e[15] !== i.notificationService || e[16] !== n.marketplaceInfo || e[17] !== n.name ? (_ = de => {
    const ue = n.marketplaceInfo;
    if (!ue) {
      i.notificationService.warn(`Cannot change enablement of "${n.name}": no marketplace info was resolved for this extension.`);
      return;
    }
    const pe = de === 9 || de === 10 ? "Disabled" : "Enabled",
      me = de === 10 || de === 12 ? "for this workspace" : "globally";
    (async () => {
      try {
        await i.extensionsWorkbenchService.setEnablement(ue, de), i.notificationService.notify({
          severity: ii.Info,
          message: `${pe} "${n.name}" ${me} in "${i.displayName}". Reload to apply.`,
          actions: {
            primary: [{
              id: "reloadWindow",
              label: "Reload Window",
              tooltip: "",
              class: "",
              enabled: !0,
              run: () => i.hostService.reload()
            }]
          }
        });
      } catch (fe) {
        const be = fe;
        i.notificationService.error(`Failed to ${pe.toLowerCase().slice(0, -1)} "${n.name}": ${be instanceof Error ? be.message : String(be)}`);
      }
    })();
  }, e[12] = i.displayName, e[13] = i.extensionsWorkbenchService, e[14] = i.hostService, e[15] = i.notificationService, e[16] = n.marketplaceInfo, e[17] = n.name, e[18] = _) : _ = e[18];
  const b = _;
  let y;
  e[19] !== b ? (y = () => b(10), e[19] = b, e[20] = y) : y = e[20];
  const S = y;
  let k;
  e[21] !== b ? (k = () => b(9), e[21] = b, e[22] = k) : k = e[22];
  const w = k;
  let T;
  e[23] !== b ? (T = () => b(12), e[23] = b, e[24] = T) : T = e[24];
  const I = T;
  let A;
  e[25] !== b ? (A = () => b(11), e[25] = b, e[26] = A) : A = e[26];
  const P = A;
  let M;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "glass-6s0dn4 glass-jbqb8w glass-1332ssg glass-78zum5 glass-ehausa glass-uve7l6 glass-g31tg3 glass-1rgtt3y glass-43mhey"
    },
    1: {
      className: "glass-6s0dn4 glass-jbqb8w glass-1332ssg glass-78zum5 glass-ehausa glass-uve7l6 glass-g31tg3 glass-1rgtt3y glass-43mhey glass-197sbye"
    }
  }, e[27] = M) : M = e[27];
  const N = M[!Zlb(n.state) << 0];
  let O;
  e[28] !== n.name ? (O = my("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-pkkfsy",
    children: my(Jt, {
      className: "glass-euugli",
      size: "xs",
      truncate: !0,
      weight: "medium",
      children: n.name
    })
  }), e[28] = n.name, e[29] = O) : O = e[29];
  const U = n.name === n.id ? n.version : n.version ?? n.id;
  let j;
  e[30] !== U ? (j = my(Jt, {
    className: "glass-euugli",
    color: "tertiary",
    size: "xs",
    truncate: !0,
    children: U
  }), e[30] = U, e[31] = j) : j = e[31];
  let $;
  e[32] !== r || e[33] !== l ? ($ = r && Cre(Q5c, {
    children: [my(Jt, {
      color: "quaternary",
      size: "xs",
      children: "\xB7"
    }), my(Cs, {
      content: l ? my(qlE, {
        details: l
      }) : null,
      disabled: l === void 0,
      offset: 6,
      children: my(Jt, {
        className: "glass-ss6m8b",
        color: "tertiary",
        size: "xs",
        children: r
      })
    })]
  }), e[32] = r, e[33] = l, e[34] = $) : $ = e[34];
  let H;
  e[35] !== o || e[36] !== n.activationEvent ? (H = o && Cre(Q5c, {
    children: [my(Jt, {
      color: "quaternary",
      size: "xs",
      children: "\xB7"
    }), my(Cs, {
      content: my(VlE, {
        text: n.activationEvent ?? ""
      }),
      disabled: n.activationEvent === void 0,
      offset: 6,
      children: my(Jt, {
        className: "glass-euugli",
        color: "tertiary",
        size: "xs",
        truncate: !0,
        children: o
      })
    })]
  }), e[35] = o, e[36] = n.activationEvent, e[37] = H) : H = e[37];
  let W;
  e[38] !== j || e[39] !== $ || e[40] !== H ? (W = Cre("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-pkkfsy",
    children: [j, $, H]
  }), e[38] = j, e[39] = $, e[40] = H, e[41] = W) : W = e[41];
  let z;
  e[42] !== O || e[43] !== W ? (z = Cre("div", {
    className: "glass-78zum5 glass-1t1x2f9 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-137clkk glass-euugli",
    children: [O, W]
  }), e[42] = O, e[43] = W, e[44] = z) : z = e[44];
  let K;
  e[45] !== n.errorCount ? (K = n.errorCount > 0 && Cre(DD, {
    color: "red",
    icon: "alert",
    size: "sm",
    variant: "filled",
    children: [n.errorCount, " error", n.errorCount !== 1 ? "s" : ""]
  }), e[45] = n.errorCount, e[46] = K) : K = e[46];
  let G;
  e[47] !== u ? (G = u && my(Cs, {
    content: u.tooltip,
    offset: 6,
    width: tcb,
    children: my("span", {
      className: "glass-3nfvp2",
      children: my(DD, {
        color: u.color,
        size: "sm",
        variant: "ghost",
        children: u.label
      })
    })
  }), e[47] = u, e[48] = G) : G = e[48];
  let Y;
  e[49] !== n.isRemoteHost || e[50] !== n.runningLocationDescription || e[51] !== n.runningLocationLabel || e[52] !== n.state ? (Y = Zlb(n.state) && n.runningLocationLabel && my(Cs, {
    content: n.runningLocationDescription ?? "",
    disabled: n.runningLocationDescription === void 0,
    offset: 6,
    width: ncb,
    children: my("span", {
      className: "glass-3nfvp2",
      children: my(DD, {
        color: n.isRemoteHost ? "cyan" : "secondary",
        size: "sm",
        variant: "filled",
        children: n.runningLocationLabel
      })
    })
  }), e[49] = n.isRemoteHost, e[50] = n.runningLocationDescription, e[51] = n.runningLocationLabel, e[52] = n.state, e[53] = Y) : Y = e[53];
  const Q = `Actions for ${n.name}`;
  let X;
  e[54] !== Q ? (X = my(mn.Trigger, {
    children: my(co, {
      "aria-label": Q,
      icon: "ellipsis",
      size: "sm",
      variant: "ghost"
    })
  }), e[54] = Q, e[55] = X) : X = e[55];
  const ee = `Actions for ${n.name}`;
  let te;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (te = my($t, {
    name: "copy"
  }), e[56] = te) : te = e[56];
  let ie;
  e[57] !== g ? (ie = my(mn.Section, {
    children: my(mn.Item, {
      leading: te,
      onSelect: g,
      children: "Copy ID"
    })
  }), e[57] = g, e[58] = ie) : ie = e[58];
  let re;
  e[59] !== w || e[60] !== S || e[61] !== h ? (re = h && Cre(mn.Section, {
    children: [my(mn.Item, {
      leading: my($t, {
        name: "close"
      }),
      onSelect: S,
      children: "Disable (Workspace)"
    }), my(mn.Item, {
      leading: my($t, {
        name: "close"
      }),
      onSelect: w,
      children: "Disable"
    })]
  }), e[59] = w, e[60] = S, e[61] = h, e[62] = re) : re = e[62];
  let se;
  e[63] !== P || e[64] !== I || e[65] !== p ? (se = p && Cre(mn.Section, {
    children: [my(mn.Item, {
      leading: my($t, {
        name: "check"
      }),
      onSelect: I,
      children: "Enable (Workspace)"
    }), my(mn.Item, {
      leading: my($t, {
        name: "check"
      }),
      onSelect: P,
      children: "Enable"
    })]
  }), e[63] = P, e[64] = I, e[65] = p, e[66] = se) : se = e[66];
  let oe;
  e[67] !== ee || e[68] !== ie || e[69] !== re || e[70] !== se ? (oe = Cre(mn.Content, {
    "aria-label": ee,
    children: [ie, re, se]
  }), e[67] = ee, e[68] = ie, e[69] = re, e[70] = se, e[71] = oe) : oe = e[71];
  let le;
  e[72] !== X || e[73] !== oe ? (le = Cre(mn, {
    children: [X, oe]
  }), e[72] = X, e[73] = oe, e[74] = le) : le = e[74];
  let ce;
  e[75] !== K || e[76] !== G || e[77] !== Y || e[78] !== le ? (ce = Cre("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-pkkfsy",
    children: [K, G, Y, le]
  }), e[75] = K, e[76] = G, e[77] = Y, e[78] = le, e[79] = ce) : ce = e[79];
  let ae;
  return e[80] !== N || e[81] !== z || e[82] !== ce ? (ae = Cre("div", {
    ...N,
    children: [z, ce]
  }), e[80] = N, e[81] = z, e[82] = ce, e[83] = ae) : ae = e[83], ae;
}