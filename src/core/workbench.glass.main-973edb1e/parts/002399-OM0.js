function OM0({
  bestFitLeft: t,
  dollars: e,
  isMaxDollarsDragging: n,
  isSubmitting: i,
  maxCustomDollars: r,
  maxDollars: s,
  maxDollarsInput: o,
  maxDollarStep: a,
  minDollars: l,
  minMaxDollars: c,
  onBestFitClick: u,
  onMaxDollarsBlur: d,
  onMaxDollarsChange: h,
  onMaxDollarsDragPointerDown: p,
  onMaxDollarsDragPointerEnd: f,
  onMaxDollarsDragPointerMove: g,
  onMaxDollarsKeyDown: _,
  onSelectedDollarsChange: b,
  recommendedMarkerLabel: y,
  recommendedMarkerDollars: S,
  showRecommendation: k,
  valuePct: w
}) {
  const T = {
      className: "glass-1n2onr6"
    },
    I = {
      ...T.style,
      "--ui-odl-fill": `${w}%`,
      "--ui-odl-dot-pct": k && t !== void 0 ? t : "100%",
      "--ui-odl-dot-gap": k ? "8px" : "0px"
    },
    A = {
      className: "glass-jyslct glass-1lugfcp glass-1lliihq glass-h8yej3 glass-1a6rlst glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jbqb8w glass-1n2onr6 glass-1vjfegm glass-1ypdohk glass-tgyt42 glass-1hc1fzr glass-fqoyci glass-fga25u glass-br83dk glass-1j795lb glass-ibs45w glass-1hzk0bc glass-1tn80or glass-zmgyxb glass-we6nd5 glass-1d6lhn9 glass-opmvu9 glass-1ldm0xt glass-13glwnw glass-1x473zv glass-kptpen glass-17ttx7j glass-1uwm7r1 glass-1f7s19e glass-1mo0uuw glass-h93tfb glass-1rm6ogf glass-1wsjalm glass-rwf92m glass-doq9ga glass-1k1qc1q glass-hyosml glass-12a2ut5 glass-j0xi3v glass-1wzkvgk glass-dez9wt glass-1xtnzl8 glass-1y59nay glass-cw2ca2 glass-srrthg glass-1ohqjbj glass-gilqqq glass-1mb9wol glass-16h9n1o glass-1gi4m90 glass-jd6ey3 glass-10of84l glass-198yr8x glass-4rseb2 glass-1jvdl30 glass-6ox6xt glass-147nc1o glass-1bkxsts"
    },
    P = {
      className: "glass-10l6tqk glass-wa60dl glass-wbbb81 glass-1cb1t30 glass-59yu97 glass-47corl glass-104i4b3 glass-ayq9tf glass-j5toj7 glass-16ti9za"
    },
    M = {
      className: "glass-10l6tqk glass-wa60dl glass-wbbb81 glass-1cb1t30 glass-59yu97 glass-47corl glass-4kaekk glass-3m8u43 glass-1i4c3av"
    },
    N = {
      className: "glass-jyslct glass-1lugfcp glass-10l6tqk glass-wa60dl glass-htitgo glass-d5ft5l glass-1q8rfgd glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1i4c3av glass-mak4db glass-1stjrhe glass-1k57tk5 glass-784prv glass-aatb59 glass-pkz39j glass-1u8vi4w glass-11lhmoz glass-6eldvn glass-11lje7x glass-179i2mk glass-67bb7w glass-1ypdohk glass-tgyt42 glass-2vhj3c glass-7pq1vu glass-sagj69 glass-6tor67"
    },
    O = {
      ...N.style,
      left: t
    },
    U = {
      className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1fm9hdn"
    },
    j = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj"
    },
    $ = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-zrgnep glass-78zum5 glass-6s0dn4 glass-1n2onr6 glass-1wd3ewq glass-493x5y glass-g31tg3 glass-b6dno7 glass-1uhho1l glass-178xt8z glass-13fuv20 glass-1aeic0j glass-fegzhi glass-1gse70k glass-s1s249 glass-32b0ac glass-141kqco glass-168fb5i glass-olz2dy glass-so031l glass-1q0q8m5 glass-17fyfba glass-4anaxw glass-2if0rf glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1cyceph glass-l3d71w glass-1e1y6u3 glass-i07v4r glass-1kj6vsg glass-5890eu glass-1ed109x glass-ts7igz glass-7pq1vu glass-sagj69 glass-6tor67"
    },
    H = {
      0: {
        className: "glass-10l6tqk glass-1pdr0v7 glass-qmqy1e glass-1ojtbga glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-1rlb8dw glass-ipogy4 glass-19aaqeu glass-7gh5u8 glass-7eptgl glass-87ps6o glass-1winvzj glass-5ve5x3"
      },
      1: {
        className: "glass-10l6tqk glass-1pdr0v7 glass-qmqy1e glass-1ojtbga glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-1rlb8dw glass-ipogy4 glass-7eptgl glass-87ps6o glass-1winvzj glass-5ve5x3 glass-1wd3ewq"
      }
    }[!!n << 0],
    W = {
      className: "glass-wz0xwf glass-121fd0e"
    },
    z = {
      className: "glass-175mniq glass-lshs6z glass-1sdyfia"
    },
    K = {
      className: "glass-tilpmw glass-175mniq glass-h8yej3 glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1k57tk5 glass-1t137rt glass-1wfwxd8 glass-1uczgqu glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-1pd3egz glass-15bjb6t glass-4gjf66 glass-dpxx8g glass-quy46f glass-1usv16b glass-qn9uap glass-1vnlled glass-1d51z3f glass-cwdoar"
    };
  return M3n(LM0, {
    children: [M3n("div", {
      className: T.className,
      style: I,
      children: [gAt("input", {
        "aria-label": "On-demand monthly limit",
        className: A.className,
        disabled: i,
        max: s,
        min: l,
        onChange: G => b(Number(G.target.value)),
        step: "any",
        style: A.style,
        type: "range",
        value: e
      }), gAt("span", {
        "aria-hidden": !0,
        className: P.className,
        style: P.style
      }), gAt("span", {
        "aria-hidden": !0,
        className: M.className,
        style: M.style
      }), k && S !== void 0 ? gAt(Cs, {
        content: "Best fit",
        disabled: i,
        openDelay: 200,
        children: gAt("button", {
          "aria-label": `Use recommended on-demand limit of $${y}`,
          className: N.className,
          disabled: i,
          onClick: u,
          style: O,
          type: "button"
        })
      }) : null]
    }), M3n("div", {
      className: U.className,
      style: U.style,
      children: [M3n("span", {
        className: j.className,
        style: j.style,
        children: ["$", l]
      }), M3n("label", {
        className: $.className,
        style: $.style,
        children: [gAt("span", {
          "aria-hidden": !0,
          className: H.className,
          "data-dragging": n ? "true" : void 0,
          onLostPointerCapture: f,
          onPointerCancel: f,
          onPointerDown: p,
          onPointerMove: g,
          onPointerUp: f,
          style: H.style,
          title: "Drag to adjust maximum",
          children: "$"
        }), M3n("span", {
          className: W.className,
          style: W.style,
          children: [gAt("span", {
            "aria-hidden": !0,
            className: z.className,
            style: z.style,
            children: o === "" ? "0" : o
          }), gAt("input", {
            "aria-label": "Maximum on-demand monthly limit",
            className: K.className,
            inputMode: "numeric",
            max: r,
            min: c,
            onBlur: d,
            onChange: G => h(G.target.value),
            onKeyDown: _,
            size: 1,
            step: a,
            style: K.style,
            type: "number",
            value: o
          })]
        })]
      })]
    })]
  });
}
var zOl,
  FM0 = L({
    "on-demand-spend-slider.react.js"() {
      "use strict";

      E(), Rt(), zOl = 20;
    }
  });
import { useRef as xDg, useState as D3n } from "./react-runtime/react/esm-index-production.js";
import { jsx as eLi, jsxs as BM0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $ks(t) {
  return Math.round(t / 100);
}
function FQt(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function tLi(t) {
  return ODg.format(t);
}
function ADg(t) {
  const e = t.trim().replaceAll(",", "");
  if (e === "") return;
  const n = Number(e);
  return Number.isFinite(n) ? n : void 0;
}
function UM0({
  maxCustomDollars: t,
  minDollars: e,
  recommendedDollars: n
}) {
  const i = n !== void 0 ? n + VOl : e;
  return FQt(Math.max(e + VOl, i), e, t);
}
function jM0(t) {
  const e = Math.max(1, t / LDg);
  return Hks.find(n => n >= e) ?? Hks[Hks.length - 1];
}
function $M0({
  maxDollars: t,
  minDollars: e,
  recommendedDollars: n,
  stepDollars: i,
  valueDollars: r
}) {
  if (r <= e) return e;
  if (r >= t) return t;
  const s = FQt(e + Math.round((r - e) / i) * i, e, t);
  return n !== void 0 && n > e && n < t && Math.abs(r - n) <= Math.abs(r - s) ? n : s;
}
function RDg({
  open: t,
  onOpenChange: e,
  minCents: n,
  maxCents: i,
  recommendedCents: r,
  currentCents: s,
  onSetLimit: o,
  isSubmitting: a = !1,
  title: l = PDg,
  description: c = MDg,
  ctaLabel: u = DDg
}) {
  if (!t) return null;
  const d = $ks(n),
    h = Math.max(d, NDg),
    p = r !== void 0 ? $ks(r) : void 0,
    f = UM0({
      maxCustomDollars: h,
      minDollars: d,
      recommendedDollars: p
    }),
    g = FQt($ks(i), f, h),
    b = FQt($ks(s ?? r ?? n), d, g);
  return eLi(HM0, {
    ctaLabel: u,
    description: c,
    initialDollars: b,
    initialMaxDollars: g,
    isSubmitting: a,
    maxCustomDollars: h,
    minDollars: d,
    minMaxDollars: f,
    onOpenChange: e,
    onSetLimit: o,
    recommendedDollars: p,
    title: l
  }, JSON.stringify([b, g]));
}
function HM0({
  ctaLabel: t,
  description: e,
  initialDollars: n,
  initialMaxDollars: i,
  isSubmitting: r,
  maxCustomDollars: s,
  minDollars: o,
  minMaxDollars: a,
  onOpenChange: l,
  onSetLimit: c,
  recommendedDollars: u,
  title: d
}) {
  const [h, p] = D3n(i),
    [f, g] = D3n(String(i)),
    [_, b] = D3n(n),
    [y, S] = D3n(tLi(n)),
    [k, w] = D3n(!1),
    [T, I] = D3n(!1),
    A = xDg(null),
    P = xDg(void 0),
    M = u !== void 0 && u >= o && u <= h ? u : void 0,
    N = Math.max(1, h - o),
    O = jM0(N),
    U = (_ - o) / N * 100,
    j = M !== void 0 ? (M - o) / N * 100 : void 0,
    $ = M !== void 0 && _ < M,
    H = j !== void 0 ? zOl / 2 - j * zOl / 100 : 0,
    W = j !== void 0 ? `calc(${j}% ${H >= 0 ? "+" : "-"} ${Math.abs(H)}px)` : void 0;
  function z(ae) {
    const de = $M0({
      maxDollars: h,
      minDollars: o,
      recommendedDollars: M,
      stepDollars: O,
      valueDollars: ae
    });
    b(de), S(k ? String(de) : tLi(de));
  }
  function K() {
    M !== void 0 && z(M);
  }
  function G(ae) {
    const de = ae.replace(/\D/g, "");
    S(de);
    const ue = ADg(de);
    if (ue === void 0) return;
    const pe = FQt(Math.round(ue), o, s);
    ue > s && S(String(pe)), pe > h && (p(pe), g(String(pe))), b(pe);
  }
  function Y(ae) {
    const de = FQt(Math.round(ae / nLi) * nLi, a, s);
    p(de), g(String(de));
    const ue = FQt(_, o, de);
    b(ue), S(k ? String(ue) : tLi(ue));
  }
  function Q() {
    w(!0), S(String(_));
  }
  function X(ae) {
    ae.button === 0 && (ae.preventDefault(), A.current?.focus(), A.current?.select());
  }
  function ee() {
    w(!1), S(tLi(_));
  }
  function te() {
    const ae = Number(f);
    Y(Number.isFinite(ae) ? Math.round(ae) : h);
  }
  function ie(ae) {
    if (ae.key === "Enter") {
      ae.currentTarget.blur();
      return;
    }
    ae.key === "Escape" && (g(String(h)), ae.currentTarget.blur());
  }
  function re() {
    const ae = ADg(f);
    return ae === void 0 ? h : ae;
  }
  function se(ae) {
    P.current?.pointerId === ae && (P.current = void 0, I(!1));
  }
  function oe(ae) {
    if (ae.button === 0) {
      ae.preventDefault(), ae.stopPropagation();
      try {
        ae.currentTarget.setPointerCapture(ae.pointerId);
      } catch {
        return;
      }
      P.current = {
        pointerId: ae.pointerId,
        startValueDollars: re(),
        startX: ae.clientX
      }, I(!0);
    }
  }
  function le(ae) {
    const de = P.current;
    if (de === void 0 || de.pointerId !== ae.pointerId) return;
    if (ae.buttons === 0) {
      se(ae.pointerId);
      return;
    }
    ae.preventDefault();
    const ue = ae.shiftKey ? 10 : ae.altKey ? .1 : 1,
      pe = ae.clientX - de.startX;
    Y(de.startValueDollars + pe * nLi * ue);
  }
  function ce(ae) {
    se(ae.pointerId);
  }
  return BM0(DM0, {
    description: e,
    onOpenChange: l,
    title: d,
    children: [eLi(xM0, {
      dollarsInput: y,
      dollarsInputRef: A,
      onBlur: ee,
      onChange: G,
      onFocus: Q,
      onPrefixPointerDown: X
    }), eLi(OM0, {
      bestFitLeft: W,
      dollars: _,
      isMaxDollarsDragging: T,
      isSubmitting: r,
      maxCustomDollars: s,
      maxDollarStep: nLi,
      maxDollars: h,
      maxDollarsInput: f,
      minDollars: o,
      minMaxDollars: a,
      onBestFitClick: K,
      onMaxDollarsBlur: te,
      onMaxDollarsChange: g,
      onMaxDollarsDragPointerDown: oe,
      onMaxDollarsDragPointerEnd: ce,
      onMaxDollarsDragPointerMove: le,
      onMaxDollarsKeyDown: ie,
      onSelectedDollarsChange: z,
      recommendedMarkerDollars: M,
      recommendedMarkerLabel: M !== void 0 ? tLi(M) : void 0,
      showRecommendation: $,
      valuePct: U
    }), u !== void 0 ? eLi(PM0, {
      recommendedDollars: u
    }) : null, eLi(EM0, {
      ctaLabel: t,
      disabled: r,
      isSubmitting: r,
      onSetLimit: () => c(_ * 100)
    })]
  });
}
var PDg,
  MDg,
  DDg,
  VOl,
  NDg,
  nLi,
  LDg,
  Hks,
  ODg,
  WM0 = L({
    "on-demand-limit-modal.react.js"() {
      "use strict";

      E(), IM0(), AM0(), MM0(), NM0(), FM0(), PDg = "Adjust your on-demand limit", MDg = "On-demand usage applies after your included usage is used up. Pay only for what you use.", DDg = "Set New Limit", VOl = 10, NDg = 1e4, nLi = 10, LDg = 50, Hks = [1, 5, 10, 50, 100], ODg = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 0
      });
    }
  });
import { jsx as iLi, jsxs as GM0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FDg({
  iconName: t,
  title: e,
  description: n,
  ctaLabel: i,
  ctaVariant: r,
  ctaColor: s,
  onClick: o
}) {
  const a = {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-dt5ytf glass-11twubx glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1ua6jya"
    },
    l = {
      className: "glass-1huw0qw"
    },
    c = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-13ebx5f glass-1wd3ewq"
    },
    u = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1iyjqo2 glass-4b2ntj"
    },
    d = {
      className: "glass-78zum5 glass-dt5ytf glass-1e66mq1"
    };
  return GM0("section", {
    className: a.className,
    style: a.style,
    children: [iLi($t, {
      "aria-hidden": !0,
      className: l.className,
      color: "primary",
      name: t,
      size: "lg",
      style: l.style
    }), iLi("h3", {
      className: c.className,
      style: c.style,
      children: e
    }), iLi("p", {
      className: u.className,
      style: u.style,
      children: n
    }), iLi("div", {
      className: d.className,
      style: d.style,
      children: iLi(Fn, {
        tone: s,
        onClick: o,
        size: "lg",
        variant: r,
        children: i
      })
    })]
  });
}
var qM0 = L({
  "get-more-usage-card.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { useCallback as zM0, useEffect as BDg, useRef as UDg, useState as VM0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as qct, jsxs as rLi, Fragment as KM0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YM0(t) {
  return t.open ? qct(XM0, {
    ...t
  }) : null;
}
function XM0({
  open: t,
  onOpenChange: e,
  title: n = jDg,
  subtitle: i,
  adjustTitle: r = $Dg,
  adjustDescription: s = HDg,
  adjustCtaLabel: o = WDg,
  onAdjustLimitClick: a,
  onAdjustLimitShown: l,
  onDemandLimitModalProps: c,
  showAdjustLimit: u = !0,
  showUpgrade: d = !0,
  upgradeTitle: h,
  upgradeDescription: p = GDg,
  upgradeCtaLabel: f,
  onUpgrade: g
}) {
  const [_, b] = VM0(!1),
    y = UDg(!1),
    S = UDg(!1),
    {
      onOpenChange: k,
      ...w
    } = c,
    T = !u && d;
  BDg(() => {
    if (!t || d) {
      y.current = !1;
      return;
    }
    y.current || (y.current = !0, l?.("direct_no_upgrade"), k(!0));
  }, [t, d, l, k]), BDg(() => {
    if (!t || !T) {
      S.current = !1;
      return;
    }
    S.current || (S.current = !0, g());
  }, [t, T, g]);
  const I = zM0(M => {
    M || b(!1), e(M);
  }, [e]);
  function A(M) {
    b(M), k(M);
  }
  if (T) return null;
  if (!d) return qct(RDg, {
    ...w,
    onOpenChange: M => {
      if (M) {
        y.current || (y.current = !0, l?.("direct_no_upgrade"), k(!0)), e(!0);
        return;
      }
      y.current = !1, k(!1), e(!1);
    },
    open: t
  });
  const P = {
    className: "glass-78zum5 glass-ehausa glass-1q0g3np glass-6hiuxl"
  };
  return rLi(KM0, {
    children: [rLi(xr, {
      "aria-label": n,
      onOpenChange: I,
      open: t,
      size: "md",
      children: [rLi(xr.Header, {
        rootStyle: N3n.modalHeader,
        children: [rLi("div", {
          children: [qct(xr.Title, {
            rootStyle: N3n.title,
            children: n
          }), i !== void 0 ? qct(xr.Description, {
            rootStyle: N3n.description,
            children: i
          }) : null]
        }), qct(xr.Close, {
          rootStyle: N3n.modalCloseButton
        })]
      }), qct(xr.Content, {
        rootStyle: N3n.modalContent,
        children: rLi("div", {
          className: P.className,
          style: P.style,
          children: [qct(FDg, {
            ctaLabel: o,
            ctaVariant: "outline",
            description: s,
            iconName: "sprint",
            onClick: () => {
              a?.(), l?.("adjust_card"), b(!0);
            },
            title: r
          }), d ? qct(FDg, {
            ctaColor: "monochrome",
            ctaLabel: f ?? h ?? "Upgrade",
            ctaVariant: "primary",
            description: p,
            iconName: "arrow-block-up",
            onClick: g,
            title: h ?? "Upgrade your plan"
          }) : null]
        })
      })]
    }), qct(RDg, {
      ...w,
      onOpenChange: A,
      open: _
    })]
  });
}
var jDg,
  $Dg,
  HDg,
  WDg,
  GDg,
  N3n,
  QM0 = L({
    "get-more-usage-modal.react.js"() {
      "use strict";

      E(), Rt(), WM0(), qM0(), jDg = "Continue without interruption", $Dg = "Adjust on-demand limit", HDg = "Get extra usage for busy days and longer work sessions.", WDg = "Adjust Limit", GDg = "Unlock higher monthly usage for heavier, everyday use.", N3n = {
        modalHeader: {
          kLKAdn: "glass-1fcjpnv",
          kwRFfy: "glass-1bk0ktj",
          kZCmMZ: "glass-92arao",
          $$css: !0
        },
        modalContent: {
          kwRFfy: "glass-1bk0ktj",
          kGO01o: "glass-1psz5dr",
          kZCmMZ: "glass-92arao",
          $$css: !0
        },
        modalCloseButton: {
          kzqmXN: "glass-w4jnvo",
          kZKoxP: "glass-1qx5ct2",
          k7Eaqz: "glass-t4ypqs",
          kAzted: "glass-isnujt",
          $$css: !0
        },
        title: {
          kGuDYH: "glass-19d36u7",
          kLWn49: "glass-dod15v",
          kb6lSQ: "glass-10b1f50",
          k63SB2: "glass-kjxd12",
          k1K539: "glass-jpr12u",
          $$css: !0
        },
        description: {
          k1K539: "glass-1e56ztr",
          $$css: !0
        }
      };
    }
  });
function Wks(t) {
  switch (t) {
    case Nk.AUTO_SWITCH:
      return "auto_switch";
    case Nk.SLOW_POOL:
      return "slow_pool";
    case Nk.HARD_BLOCK:
      return "hard_block";
    case Nk.WEEKLY_LIMIT:
      return "weekly_limit";
    default:
      return "unspecified";
  }
}
var qDg = L({
  "limitHitStageLabel.js"() {
    "use strict";

    E(), Mu();
  }
});
import { useCallback as zDg, useEffect as KOl, useMemo as ZM0, useRef as sLi, useState as Gks } from "./react-runtime/react/esm-index-production.js";
import { jsx as JMe, Fragment as VDg, jsxs as qks } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JM0(t) {
  switch (t) {
    case "premium":
      return "Premium";
    case "plus":
      return "Plus";
    case "super":
      return "Super";
    case "unified_ultra":
      return "Ultra";
    default:
      return;
  }
}
function eD0(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
      return Yks;
    case Ur.PRO:
    case Ur.PRO_STUDENT:
      return ZOl;
    case Ur.PRO_PLUS:
      return JOl;
    case Ur.EXPRESS:
      return Yks;
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return;
    default:
      return;
  }
}
function oLi(t) {
  switch (t) {
    case Ur.PRO:
    case Ur.PRO_STUDENT:
    case Ur.PRO_PLUS:
    case Ur.ULTRA:
    case Ur.ENTERPRISE:
      return !0;
    case Ur.FREE:
    case Ur.FREE_TRIAL:
    case Ur.EXPRESS:
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return !1;
    default:
      return !1;
  }
}
function zks(t, e) {
  return t?.kind === "dashboardAction" || oLi(e) ? t : eD0(e);
}
function tD0(t, e) {
  return t !== void 0 || !e;
}
function BQt(t) {
  if (t?.dashboardAction !== void 0) {
    const e = JM0(t.tier) ?? t.name;
    return {
      kind: "dashboardAction",
      dashboardAction: t.dashboardAction,
      title: `Upgrade to ${e}`,
      planName: e
    };
  }
  switch (t?.tier) {
    case "pro":
      return Yks;
    case "pro_plus":
      return ZOl;
    case "ultra":
      return JOl;
    default:
      return;
  }
}
function YOl(t, e) {
  return e ? t === void 0 ? "Adjust your limits to keep going." : `Adjust your limits to continue, or upgrade to ${t.planName}.` : t === void 0 ? "Upgrade to keep going." : `Upgrade to ${t.planName} to keep going.`;
}
function XOl(t) {
  return t === void 0 ? "Get more usage to continue" : "Get more usage to switch models";
}
function KDg(t) {
  return t === void 0 ? void 0 : Number(t);
}
function nD0(t) {
  if (t.resetAtMs === void 0) return;
  const e = new Date(Number(t.resetAtMs)).toLocaleDateString(void 0, {
      month: "long",
      day: "numeric"
    }),
    n = t.resetDaysRemaining;
  return n !== void 0 ? `Your usage resets on ${e} (${n} ${n === 1 ? "day" : "days"}).` : `Your usage resets on ${e}.`;
}
function YDg({
  analyticsService: t,
  status: e,
  surface: n,
  usageLimitPolicyStatusService: i
}) {
  if (!(e.dismissible !== !0 || e.stage === Nk.HARD_BLOCK)) return () => {
    const r = Wks(e.stage);
    t?.trackEvent("limit_hit_ui.dismissed", {
      stage: r,
      surface: n,
      bubbleKind: e.isModelSwitch === !0 ? "model_switch" : r
    }), e.stage === Nk.AUTO_SWITCH && (i.dismissCurrentAutoSwitchStatus(), i.setAutoSwitchNotice(null));
  };
}
function Vks({
  status: t,
  surface: e,
  open: n,
  onOpenChange: i,
  cursorAuthenticationService: r,
  notificationService: s,
  usageLimitPolicyStatusService: o,
  analyticsService: a,
  reactiveStorageService: l,
  logService: c,
  onUpgradeOverride: u,
  unifiedSkuBilling: d,
  upgradeTarget: h,
  onLimitApplied: p
}) {
  const f = Wks(t.stage),
    g = t.isModelSwitch === !0 ? "model_switch" : f,
    [_, b] = Gks(!1),
    y = sLi(!1),
    S = sLi(!1),
    k = sLi(n),
    w = oLi(r.membershipType()),
    T = zks(h, r.membershipType()),
    I = tD0(T, w),
    A = T === void 0 && GFe(r.membershipType()),
    P = A ? "Manage Plan" : T?.title ?? "Upgrade";
  KOl(() => {
    const O = k.current;
    k.current = n, !O && n && (y.current = !1, S.current = !1, a.trackEvent("limit_hit_ui.get_more_usage_clicked", {
      stage: f,
      surface: e,
      bubbleKind: g
    }));
  }, [a, g, n, f, e]);
  const M = zDg(() => {
      if (a.trackEvent("limit_hit_ui.upgrade_clicked", {
        stage: f,
        surface: e,
        bubbleKind: g,
        tier: u === void 0 && T?.kind === "checkout" ? T.tier : void 0
      }), y.current = !0, i(!1), u !== void 0) {
        u();
        return;
      }
      if (A) {
        d.openBillingDashboard();
        return;
      }
      if (T === void 0) {
        s.notify({
          severity: Wa.Warning,
          message: qCl
        });
        return;
      }
      if (T.kind === "dashboardAction") {
        d.runUpgradeHandOff(T.dashboardAction);
        return;
      }
      r.pay(T.tier);
    }, [a, g, r, T, A, s, i, u, f, e, d]),
    N = zDg(async O => {
      b(!0);
      try {
        const U = r.membershipType() === Ur.ENTERPRISE ? l.applicationUserPersistentStorage.aiSettings.teamIds?.at(0) : void 0;
        await Kb0(r, {
          kind: t.limitType,
          teamId: U,
          dollars: Math.round(O / 100)
        }), S.current = !0, a.trackEvent("limit_hit_ui.limit_set", {
          stage: f,
          surface: e,
          bubbleKind: g,
          limitCents: O
        }), s.notify({
          severity: Wa.Success,
          message: "On-demand limit saved."
        }), i(!1), await o.refetch(!0), o.setAutoSwitchNotice(null), p?.();
      } catch (U) {
        a.trackEvent("limit_hit_ui.limit_set_failed", {
          stage: f,
          surface: e,
          bubbleKind: g
        }), c?.error("[LimitHitExperience] setHardLimit failed", U), s.error("Could not update your spend limit.");
      } finally {
        b(!1);
      }
    }, [a, g, r, c, s, p, i, l, t.limitType, f, e, o]);
  return JMe(YM0, {
    onAdjustLimitClick: () => {
      a.trackEvent("limit_hit_ui.adjust_limit_clicked", {
        stage: f,
        surface: e,
        bubbleKind: g
      });
    },
    onAdjustLimitShown: O => {
      a.trackEvent("limit_hit_ui.adjust_limit_shown", {
        stage: f,
        surface: e,
        bubbleKind: g,
        source: O
      }), S.current = !1;
    },
    onDemandLimitModalProps: {
      currentCents: KDg(t.currentOnDemandLimitCents),
      isSubmitting: _,
      maxCents: Number(t.onDemandMaxCents ?? ZEi),
      minCents: Number(t.onDemandMinCents ?? QEi),
      onOpenChange: O => {
        O || !S.current && !_ && a.trackEvent("limit_hit_ui.adjust_limit_dismissed", {
          stage: f,
          surface: e,
          bubbleKind: g
        });
      },
      onSetLimit: O => void N(O),
      recommendedCents: KDg(t.recommendedOnDemandLimitCents)
    },
    onOpenChange: O => {
      !O && !y.current && a.trackEvent("limit_hit_ui.get_more_usage_dismissed", {
        stage: f,
        surface: e,
        bubbleKind: g
      }), i(O);
    },
    onUpgrade: M,
    open: n,
    showAdjustLimit: w,
    showUpgrade: I,
    subtitle: nD0(t),
    upgradeCtaLabel: P,
    upgradeTitle: P
  });
}
function QOl(t) {
  const [e, n] = Gks(!1),
    i = sLi(!1),
    r = sLi(!0);
  return KOl(() => (r.current = !0, () => {
    r.current = !1;
  }), []), {
    run: ZM0(() => {
      if (t !== void 0) return () => {
        if (i.current) return;
        const o = t();
        o instanceof Promise && (i.current = !0, n(!0), o.finally(() => {
          i.current = !1, r.current && n(!1);
        }));
      };
    }, [t]),
    busy: e
  };
}
function Kks() {
  return qks(VDg, {
    children: [JMe($t, {
      "aria-hidden": !0,
      modifier: "spin",
      name: "loading",
      size: "sm"
    }), "Upgrading\u2026"]
  });
}
function XDg({
  status: t,
  surface: e,
  cursorAuthenticationService: n,
  notificationService: i,
  usageLimitPolicyStatusService: r,
  analyticsService: s,
  reactiveStorageService: o,
  logService: a,
  onUpgradeOverride: l,
  unifiedSkuBilling: c,
  upgradeTarget: u,
  onLimitApplied: d,
  onDismiss: h
}) {
  const p = Wks(t.stage),
    f = t.isModelSwitch === !0 ? "model_switch" : p,
    [g, _] = Gks(!1),
    [b, y] = Gks(void 0),
    {
      run: S,
      busy: k
    } = QOl(l);
  KOl(() => {
    s.trackEvent("limit_hit_ui.tray_shown", {
      stage: p,
      surface: e,
      bubbleKind: f
    });
  }, [s, p, e, f]);
  const w = t.stage ?? Nk.UNSPECIFIED;
  if (b === w) return {
    notice: null,
    modal: null
  };
  const T = YDg({
      analyticsService: s,
      status: t,
      surface: e,
      usageLimitPolicyStatusService: r
    }),
    I = t.trayLabel ?? "Usage limit reached",
    A = t.ctaLabel ?? QDg,
    P = () => {
      _(!0);
    },
    M = T ? () => {
      T(), y(w), _(!1), h?.();
    } : void 0,
    N = T ? "gauge" : "exclamation-triangle";
  return {
    notice: qks(gi.Banner, {
      children: [JMe(gi.BannerLeading, {
        children: JMe($t, {
          "aria-hidden": !0,
          name: N,
          size: "lg"
        })
      }), qks(gi.BannerContent, {
        children: [JMe(gi.BannerTitle, {
          children: I
        }), t.trayDescription ? JMe(gi.BannerDescription, {
          children: t.trayDescription
        }) : null]
      }), JMe(gi.BannerActions, {
        children: JMe(Fn, {
          disabled: k,
          onClick: j => {
            j.stopPropagation(), P();
          },
          variant: "primary",
          children: k ? JMe(Kks, {}) : A
        })
      }), M ? JMe(gi.BannerCloseButton, {
        "aria-label": "Dismiss",
        onClick: M
      }) : null]
    }),
    modal: JMe(Vks, {
      analyticsService: s,
      cursorAuthenticationService: n,
      logService: a,
      notificationService: i,
      onLimitApplied: d,
      onOpenChange: _,
      onUpgradeOverride: S,
      open: g,
      unifiedSkuBilling: c,
      reactiveStorageService: o,
      status: t,
      surface: e,
      upgradeTarget: u,
      usageLimitPolicyStatusService: r
    })
  };
}
function iD0({
  status: t,
  surface: e,
  cursorAuthenticationService: n,
  notificationService: i,
  usageLimitPolicyStatusService: r,
  analyticsService: s,
  reactiveStorageService: o,
  logService: a,
  onUpgradeOverride: l,
  unifiedSkuBilling: c,
  upgradeTarget: u,
  onLimitApplied: d,
  onDismiss: h
}) {
  const {
    notice: p,
    modal: f
  } = XDg({
    status: t,
    surface: e,
    cursorAuthenticationService: n,
    notificationService: i,
    usageLimitPolicyStatusService: r,
    analyticsService: s,
    reactiveStorageService: o,
    logService: a,
    onUpgradeOverride: l,
    unifiedSkuBilling: c,
    upgradeTarget: u,
    onLimitApplied: d,
    onDismiss: h
  });
  return qks(VDg, {
    children: [JMe(gi.Root, {
      children: p
    }), f]
  });
}
var QDg,
  Yks,
  ZOl,
  JOl,
  zct = L({
    "LimitHitExperience.react.js"() {
      "use strict";

      E(), Rt(), QM0(), Mu(), rb(), Hm(), qDg(), pG(), CTe(), QDg = "Get More Usage", Yks = {
        kind: "checkout",
        tier: "pro",
        title: "Upgrade to Pro",
        planName: "Pro"
      }, ZOl = {
        kind: "checkout",
        tier: "pro_plus",
        title: "Upgrade to Pro+",
        planName: "Pro+"
      }, JOl = {
        kind: "checkout",
        tier: "ultra",
        title: "Upgrade to Ultra",
        planName: "Ultra"
      };
    }
  });
function Xks(t) {
  return {
    runUpgradeHandOff: Zb0({
      cursorAuthService: t.cursorAuthenticationService,
      notificationService: t.notificationService,
      openerService: t.openerService,
      cursorCredsService: t.cursorCredsService,
      uiOverlayService: t.uiOverlayService
    }),
    openBillingDashboard: () => {
      t.openerService.open(`${t.cursorCredsService.getSettingsUrl()}${tMi}`, {
        openExternal: !0
      });
    }
  };
}
function ZDg() {
  const t = as(),
    e = vt(() => {
      const i = t.usageLimitPolicyStatusService.status();
      return i !== null && kss(i.stage) ? i : null;
    }),
    n = vt(() => BQt(t.usageDataService.nextUpgrade()));
  return tu(() => {
    t.usageDataService.addConsumer(), t.usageDataService.refetch(!1), Zn(() => {
      t.usageDataService.removeConsumer();
    });
  }), Ie(Bt, {
    get when() {
      return e();
    },
    children: i => Ie(e6l, {
      get analyticsService() {
        return t.analyticsService;
      },
      get cursorAuthenticationService() {
        return t.cursorAuthenticationService;
      },
      get notificationService() {
        return t.notificationService;
      },
      get portalRoot() {
        return t.portalElement;
      },
      get reactiveStorageService() {
        return t.reactiveStorageService;
      },
      get unifiedSkuBilling() {
        return Xks(t);
      },
      get status() {
        return i();
      },
      surface: "classic",
      get upgradeTarget() {
        return n();
      },
      get usageLimitPolicyStatusService() {
        return t.usageLimitPolicyStatusService;
      }
    })
  });
}
function JDg(t) {
  const e = as(),
    n = vt(() => BQt(e.usageDataService.nextUpgrade()));
  return tu(() => {
    e.usageDataService.addConsumer(), e.usageDataService.refetch(!1), Zn(() => {
      e.usageDataService.removeConsumer();
    });
  }), Ie(e6l, {
    get analyticsService() {
      return e.analyticsService;
    },
    get cursorAuthenticationService() {
      return e.cursorAuthenticationService;
    },
    get notificationService() {
      return e.notificationService;
    },
    get onLimitApplied() {
      return t.onLimitApplied;
    },
    get onUpgradeOverride() {
      return t.onUpgradeOverride;
    },
    get portalRoot() {
      return e.portalElement;
    },
    get reactiveStorageService() {
      return e.reactiveStorageService;
    },
    get unifiedSkuBilling() {
      return Xks(e);
    },
    get status() {
      return t.status;
    },
    surface: "classic",
    get upgradeTarget() {
      return n();
    },
    get usageLimitPolicyStatusService() {
      return e.usageLimitPolicyStatusService;
    }
  });
}
var e6l,
  Qks = L({
    "LimitHitBubbleClassic.js"() {
      "use strict";

      E(), ut(), _i(), Ebe(), Pw(), Vo(), nMi(), CTe(), zct(), e6l = tx(iD0);
    }
  });
function e3g(t) {
  const {
    composerKey: e,
    entry: n
  } = t;
  if (!(!t.enabled || e === void 0 || n === void 0 || n.dismissed)) return {
    composerKey: e,
    entry: n,
    action: Ns0(t.copy, t.isInstalled)
  };
}
function t6l(t, e) {
  return {
    surface: t,
    job: e.entry.job,
    showNumber: e.entry.showNumber,
    cta: e.action.kind
  };
}
function t3g(t, e) {
  const n = e3g(e);
  return n === void 0 ? null : {
    title: Ls0(e.copy),
    description: n.entry.description,
    action: n.action,
    onAction: () => {
      t.analyticsService.trackEvent("grok_bot_contextual_banner.clicked", t6l(e.surface, n)), t.openerService.open(st.parse(n.action.url), {
        openExternal: !0
      }), t3f(n.composerKey);
    },
    onDismiss: () => {
      t.analyticsService.trackEvent("grok_bot_contextual_banner.dismissed", t6l(e.surface, n)), t3f(n.composerKey);
    }
  };
}
function n3g(t, e) {
  const {
    composerKey: n,
    entry: i
  } = e;
  if (n === void 0 || i === void 0 || i.shownLogged) return;
  const r = e3g(e);
  r !== void 0 && Fs0(n) && t.analyticsService.trackEvent("grok_bot_contextual_banner.shown", t6l(e.surface, r));
}
var i3g = L({
    "grokBotContextualBannerPresenter.js"() {
      "use strict";

      E(), Sn(), vhs(), bhs();
    }
  }),
  r3g,
  aLi,
  n6l = L({
    "grokBotInstallation.js"() {
      "use strict";

      E(), r3g = ["Grok Bot", "Grok Bot Lab"], aLi = "grokBotInstalled";
    }
  });
import { jsx as rKe, jsxs as s3g, Fragment as rD0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function o3g({
  title: t,
  description: e,
  action: n,
  onAction: i,
  onDismiss: r
}) {
  return s3g(rD0, {
    children: [rKe(gi.BannerLeading, {
      children: rKe(VVr, {
        "aria-hidden": !0,
        size: a3g
      })
    }), s3g(gi.BannerContent, {
      children: [rKe(gi.BannerTitle, {
        children: t
      }), rKe(gi.BannerDescription, {
        children: e
      })]
    }), rKe(gi.BannerActions, {
      children: rKe(Fn, {
        onClick: s => {
          s.stopPropagation(), i();
        },
        variant: "primary",
        children: n.label
      })
    }), rKe(gi.BannerCloseButton, {
      "aria-label": "Dismiss",
      onClick: r
    })]
  });
}
function sD0(t) {
  return rKe(gi.Root, {
    children: rKe(gi.Banner, {
      children: rKe(o3g, {
        ...t
      })
    })
  });
}
var a3g,
  l3g = L({
    "GrokBotContextualBanner.react.js"() {
      "use strict";

      E(), Rt(), a3g = 16;
    }
  });