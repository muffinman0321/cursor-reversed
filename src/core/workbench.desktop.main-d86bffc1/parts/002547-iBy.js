function iBy({
  dollarsInput: e,
  dollarsInputRef: t,
  onBlur: n,
  onChange: i,
  onFocus: r,
  onPrefixPointerDown: s
}) {
  const o = {
      className: "glass-78zum5 glass-1pha0wt glass-11twubx"
    },
    a = {
      className: "glass-3nfvp2 glass-1pha0wt glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-1wd3ewq"
    },
    c = {
      className: "glass-wz0xwf glass-1pha0wt glass-15bjb6t"
    },
    l = {
      className: "glass-175mniq glass-lshs6z glass-1sdyfia glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a"
    },
    u = {
      className: "glass-1lliihq glass-175mniq glass-h8yej3 glass-lzyvqe glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1k57tk5 glass-1t137rt glass-1wfwxd8 glass-1uczgqu glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-dpxx8g"
    },
    h = {
      className: "glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-1heor9g glass-1ed109x"
    },
    p = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj"
    },
    g = {
      ...u.style,
      fontWeight: "inherit"
    };
  return isa("div", {
    className: o.className,
    style: o.style,
    children: [isa("label", {
      className: a.className,
      style: a.style,
      children: [xSr("span", {
        "aria-hidden": !0,
        className: h.className,
        onPointerDown: s,
        style: h.style,
        children: "$"
      }), isa("span", {
        className: c.className,
        style: c.style,
        children: [xSr("span", {
          "aria-hidden": !0,
          className: l.className,
          style: l.style,
          children: e === "" ? "0" : e
        }), xSr("input", {
          "aria-label": "Selected on-demand monthly limit",
          className: u.className,
          inputMode: "numeric",
          onBlur: n,
          onChange: f => i(f.target.value),
          onFocus: r,
          pattern: "[0-9]*",
          ref: t,
          size: 1,
          style: g,
          type: "text",
          value: e
        })]
      })]
    }), xSr("span", {
      className: p.className,
      style: p.style,
      children: "per month"
    })]
  });
}
I(), mi();
import { jsx as rBy, jsxs as JYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sBy({
  recommendedDollars: e
}) {
  const t = {
    className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1om1abp glass-1qaq26d glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-1043rbw glass-f1vpex glass-7pqlpz glass-4b2ntj glass-1o7c7ov glass-dz8niu glass-1s1fvk8 glass-fjzax6 glass-14q22ui glass-1u05ky5 glass-1u6ievf"
  };
  return JYp("div", {
    className: t.className,
    style: t.style,
    children: [rBy(ki, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "lightbulb",
      size: "lg"
    }), JYp("span", {
      children: ["Based on your usage, raise your limit to $", e, " to avoid interruptions while you work."]
    })]
  });
}
I(), mi();
import { jsx as Njn, jsxs as rsa } from "./react-runtime/react/esm-jsx-runtime-production.js";
var eXp = {
    modalHeader: {
      kLKAdn: "glass-1avjwpx",
      kwRFfy: "glass-1bk0ktj",
      kZCmMZ: "glass-92arao",
      $$css: !0
    },
    modalContent: {
      kwRFfy: "glass-1bk0ktj",
      kGO01o: "glass-1psz5dr",
      kZCmMZ: "glass-92arao",
      $$css: !0
    }
  },
  tXp = {
    title: {
      kGuDYH: "glass-19d36u7",
      kLWn49: "glass-19v9tvf",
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
function oBy({
  title: e,
  description: t,
  onOpenChange: n,
  children: i
}) {
  const r = {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde"
  };
  return rsa(Ql, {
    "aria-label": e,
    onOpenChange: s => n(s),
    open: !0,
    size: "lg",
    children: [rsa(Ql.Header, {
      rootStyle: eXp.modalHeader,
      children: [rsa("div", {
        children: [Njn(Ql.Title, {
          rootStyle: tXp.title,
          children: e
        }), Njn(Ql.Description, {
          rootStyle: tXp.description,
          children: t
        })]
      }), Njn(Ql.Close, {})]
    }), Njn(Ql.Content, {
      rootStyle: eXp.modalContent,
      children: Njn("div", {
        className: r.className,
        style: r.style,
        children: i
      })
    })]
  });
}
I(), mi();
import { jsx as sat, jsxs as xen, Fragment as aBy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var nXp = 20;
function cBy({
  bestFitLeft: e,
  dollars: t,
  isMaxDollarsDragging: n,
  isSubmitting: i,
  maxCustomDollars: r,
  maxDollars: s,
  maxDollarsInput: o,
  maxDollarStep: a,
  minDollars: c,
  minMaxDollars: l,
  onBestFitClick: u,
  onMaxDollarsBlur: h,
  onMaxDollarsChange: p,
  onMaxDollarsDragPointerDown: g,
  onMaxDollarsDragPointerEnd: f,
  onMaxDollarsDragPointerMove: v,
  onMaxDollarsKeyDown: b,
  onSelectedDollarsChange: y,
  recommendedMarkerLabel: w,
  recommendedMarkerDollars: E,
  showRecommendation: x,
  valuePct: A
}) {
  const M = {
      className: "glass-1n2onr6"
    },
    D = {
      ...M.style,
      "--ui-odl-fill": `${A}%`,
      "--ui-odl-dot-pct": x && e !== void 0 ? e : "100%",
      "--ui-odl-dot-gap": x ? "8px" : "0px"
    },
    L = {
      className: "glass-jyslct glass-1lugfcp glass-1lliihq glass-h8yej3 glass-1a6rlst glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jbqb8w glass-1n2onr6 glass-1vjfegm glass-1ypdohk glass-tgyt42 glass-1hc1fzr glass-fqoyci glass-fga25u glass-br83dk glass-1j795lb glass-ibs45w glass-1hzk0bc glass-1tn80or glass-zmgyxb glass-we6nd5 glass-1d6lhn9 glass-opmvu9 glass-1ldm0xt glass-13glwnw glass-1x473zv glass-kptpen glass-17ttx7j glass-1uwm7r1 glass-1f7s19e glass-1mo0uuw glass-h93tfb glass-1rm6ogf glass-1wsjalm glass-rwf92m glass-doq9ga glass-1k1qc1q glass-hyosml glass-12a2ut5 glass-j0xi3v glass-1wzkvgk glass-dez9wt glass-1xtnzl8 glass-1y59nay glass-cw2ca2 glass-srrthg glass-1ohqjbj glass-gilqqq glass-1mb9wol glass-16h9n1o glass-1gi4m90 glass-jd6ey3 glass-10of84l glass-198yr8x glass-4rseb2 glass-1jvdl30 glass-6ox6xt glass-147nc1o glass-1bkxsts"
    },
    O = {
      className: "glass-10l6tqk glass-wa60dl glass-wbbb81 glass-1cb1t30 glass-59yu97 glass-47corl glass-104i4b3 glass-ayq9tf glass-j5toj7 glass-16ti9za"
    },
    F = {
      className: "glass-10l6tqk glass-wa60dl glass-wbbb81 glass-1cb1t30 glass-59yu97 glass-47corl glass-4kaekk glass-3m8u43 glass-1i4c3av"
    },
    H = {
      className: "glass-jyslct glass-1lugfcp glass-10l6tqk glass-wa60dl glass-htitgo glass-d5ft5l glass-1q8rfgd glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1i4c3av glass-mak4db glass-1stjrhe glass-1k57tk5 glass-784prv glass-aatb59 glass-pkz39j glass-1u8vi4w glass-11lhmoz glass-6eldvn glass-11lje7x glass-179i2mk glass-67bb7w glass-1ypdohk glass-tgyt42 glass-2vhj3c glass-7pq1vu glass-sagj69 glass-6tor67"
    },
    B = {
      ...H.style,
      left: e
    },
    G = {
      className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1fm9hdn"
    },
    j = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj"
    },
    q = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-zrgnep glass-78zum5 glass-6s0dn4 glass-1n2onr6 glass-1wd3ewq glass-493x5y glass-g31tg3 glass-b6dno7 glass-1uhho1l glass-178xt8z glass-13fuv20 glass-1aeic0j glass-fegzhi glass-1gse70k glass-s1s249 glass-32b0ac glass-141kqco glass-168fb5i glass-olz2dy glass-so031l glass-1q0q8m5 glass-17fyfba glass-4anaxw glass-2if0rf glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1cyceph glass-l3d71w glass-1e1y6u3 glass-i07v4r glass-1kj6vsg glass-5890eu glass-1ed109x glass-ts7igz glass-7pq1vu glass-sagj69 glass-6tor67"
    },
    z = {
      0: {
        className: "glass-10l6tqk glass-1pdr0v7 glass-qmqy1e glass-1ojtbga glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-1rlb8dw glass-ipogy4 glass-19aaqeu glass-7gh5u8 glass-7eptgl glass-87ps6o glass-1winvzj glass-5ve5x3"
      },
      1: {
        className: "glass-10l6tqk glass-1pdr0v7 glass-qmqy1e glass-1ojtbga glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-1pwdyn5 glass-1rlb8dw glass-ipogy4 glass-7eptgl glass-87ps6o glass-1winvzj glass-5ve5x3 glass-1wd3ewq"
      }
    }[!!n << 0],
    Y = {
      className: "glass-wz0xwf glass-121fd0e"
    },
    Z = {
      className: "glass-175mniq glass-lshs6z glass-1sdyfia"
    },
    X = {
      className: "glass-tilpmw glass-175mniq glass-h8yej3 glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1k57tk5 glass-1t137rt glass-1wfwxd8 glass-1uczgqu glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-1pd3egz glass-15bjb6t glass-4gjf66 glass-dpxx8g glass-quy46f glass-1usv16b glass-qn9uap glass-1vnlled glass-1d51z3f glass-cwdoar"
    };
  return xen(aBy, {
    children: [xen("div", {
      className: M.className,
      style: D,
      children: [sat("input", {
        "aria-label": "On-demand monthly limit",
        className: L.className,
        disabled: i,
        max: s,
        min: c,
        onChange: K => y(Number(K.target.value)),
        step: "any",
        style: L.style,
        type: "range",
        value: t
      }), sat("span", {
        "aria-hidden": !0,
        className: O.className,
        style: O.style
      }), sat("span", {
        "aria-hidden": !0,
        className: F.className,
        style: F.style
      }), x && E !== void 0 ? sat(Zh, {
        content: "Best fit",
        disabled: i,
        openDelay: 200,
        children: sat("button", {
          "aria-label": `Use recommended on-demand limit of $${w}`,
          className: H.className,
          disabled: i,
          onClick: u,
          style: B,
          type: "button"
        })
      }) : null]
    }), xen("div", {
      className: G.className,
      style: G.style,
      children: [xen("span", {
        className: j.className,
        style: j.style,
        children: ["$", c]
      }), xen("label", {
        className: q.className,
        style: q.style,
        children: [sat("span", {
          "aria-hidden": !0,
          className: z.className,
          "data-dragging": n ? "true" : void 0,
          onLostPointerCapture: f,
          onPointerCancel: f,
          onPointerDown: g,
          onPointerMove: v,
          onPointerUp: f,
          style: z.style,
          title: "Drag to adjust maximum",
          children: "$"
        }), xen("span", {
          className: Y.className,
          style: Y.style,
          children: [sat("span", {
            "aria-hidden": !0,
            className: Z.className,
            style: Z.style,
            children: o === "" ? "0" : o
          }), sat("input", {
            "aria-label": "Maximum on-demand monthly limit",
            className: X.className,
            inputMode: "numeric",
            max: r,
            min: l,
            onBlur: h,
            onChange: K => p(K.target.value),
            onKeyDown: b,
            size: 1,
            step: a,
            style: X.style,
            type: "number",
            value: o
          })]
        })]
      })]
    })]
  });
}
import { jsx as Ojn, jsxs as lBy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uBy = "Adjust your on-demand limit",
  dBy = "On-demand usage applies after your included usage is used up. Pay only for what you use.",
  hBy = "Set New Limit",
  iXp = 10,
  pBy = 1e4,
  ASr = 10,
  mBy = 50,
  ssa = [1, 5, 10, 50, 100],
  gBy = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  });
function RSr(e) {
  return Math.round(e / 100);
}
function aAt(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function Fjn(e) {
  return gBy.format(e);
}
function rXp(e) {
  const t = e.trim().replaceAll(",", "");
  if (t === "") return;
  const n = Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function fBy({
  maxCustomDollars: e,
  minDollars: t,
  recommendedDollars: n
}) {
  const i = n !== void 0 ? n + iXp : t;
  return aAt(Math.max(t + iXp, i), t, e);
}
function vBy(e) {
  const t = Math.max(1, e / mBy);
  return ssa.find(n => n >= t) ?? ssa[ssa.length - 1];
}
function _By({
  maxDollars: e,
  minDollars: t,
  recommendedDollars: n,
  stepDollars: i,
  valueDollars: r
}) {
  if (r <= t) return t;
  if (r >= e) return e;
  const s = aAt(t + Math.round((r - t) / i) * i, t, e);
  return n !== void 0 && n > t && n < e && Math.abs(r - n) <= Math.abs(r - s) ? n : s;
}
function sXp({
  open: e,
  onOpenChange: t,
  minCents: n,
  maxCents: i,
  recommendedCents: r,
  currentCents: s,
  onSetLimit: o,
  isSubmitting: a = !1,
  title: c = uBy,
  description: l = dBy,
  ctaLabel: u = hBy
}) {
  if (!e) return null;
  const h = RSr(n),
    p = Math.max(h, pBy),
    g = r !== void 0 ? RSr(r) : void 0,
    f = fBy({
      maxCustomDollars: p,
      minDollars: h,
      recommendedDollars: g
    }),
    v = aAt(RSr(i), f, p),
    y = aAt(RSr(s ?? r ?? n), h, v);
  return Ojn(bBy, {
    ctaLabel: u,
    description: l,
    initialDollars: y,
    initialMaxDollars: v,
    isSubmitting: a,
    maxCustomDollars: p,
    minDollars: h,
    minMaxDollars: f,
    onOpenChange: t,
    onSetLimit: o,
    recommendedDollars: g,
    title: c
  }, JSON.stringify([y, v]));
}
function bBy({
  ctaLabel: e,
  description: t,
  initialDollars: n,
  initialMaxDollars: i,
  isSubmitting: r,
  maxCustomDollars: s,
  minDollars: o,
  minMaxDollars: a,
  onOpenChange: c,
  onSetLimit: l,
  recommendedDollars: u,
  title: h
}) {
  const [p, g] = Ien(i),
    [f, v] = Ien(String(i)),
    [b, y] = Ien(n),
    [w, E] = Ien(Fjn(n)),
    [x, A] = Ien(!1),
    [M, D] = Ien(!1),
    L = ZYp(null),
    O = ZYp(void 0),
    F = u !== void 0 && u >= o && u <= p ? u : void 0,
    H = Math.max(1, p - o),
    B = vBy(H),
    G = (b - o) / H * 100,
    j = F !== void 0 ? (F - o) / H * 100 : void 0,
    q = F !== void 0 && b < F,
    z = j !== void 0 ? nXp / 2 - j * nXp / 100 : 0,
    Y = j !== void 0 ? `calc(${j}% ${z >= 0 ? "+" : "-"} ${Math.abs(z)}px)` : void 0;
  function Z(me) {
    const Ce = _By({
      maxDollars: p,
      minDollars: o,
      recommendedDollars: F,
      stepDollars: B,
      valueDollars: me
    });
    y(Ce), E(x ? String(Ce) : Fjn(Ce));
  }
  function X() {
    F !== void 0 && Z(F);
  }
  function K(me) {
    const Ce = me.replace(/\D/g, "");
    E(Ce);
    const ye = rXp(Ce);
    if (ye === void 0) return;
    const ke = aAt(Math.round(ye), o, s);
    ye > s && E(String(ke)), ke > p && (g(ke), v(String(ke))), y(ke);
  }
  function Q(me) {
    const Ce = aAt(Math.round(me / ASr) * ASr, a, s);
    g(Ce), v(String(Ce));
    const ye = aAt(b, o, Ce);
    y(ye), E(x ? String(ye) : Fjn(ye));
  }
  function te() {
    A(!0), E(String(b));
  }
  function ee(me) {
    me.button === 0 && (me.preventDefault(), L.current?.focus(), L.current?.select());
  }
  function ne() {
    A(!1), E(Fjn(b));
  }
  function oe() {
    const me = Number(f);
    Q(Number.isFinite(me) ? Math.round(me) : p);
  }
  function ce(me) {
    if (me.key === "Enter") {
      me.currentTarget.blur();
      return;
    }
    me.key === "Escape" && (v(String(p)), me.currentTarget.blur());
  }
  function le() {
    const me = rXp(f);
    return me === void 0 ? p : me;
  }
  function ue(me) {
    O.current?.pointerId === me && (O.current = void 0, D(!1));
  }
  function de(me) {
    if (me.button === 0) {
      me.preventDefault(), me.stopPropagation();
      try {
        me.currentTarget.setPointerCapture(me.pointerId);
      } catch {
        return;
      }
      O.current = {
        pointerId: me.pointerId,
        startValueDollars: le(),
        startX: me.clientX
      }, D(!0);
    }
  }
  function pe(me) {
    const Ce = O.current;
    if (Ce === void 0 || Ce.pointerId !== me.pointerId) return;
    if (me.buttons === 0) {
      ue(me.pointerId);
      return;
    }
    me.preventDefault();
    const ye = me.shiftKey ? 10 : me.altKey ? .1 : 1,
      ke = me.clientX - Ce.startX;
    Q(Ce.startValueDollars + ke * ASr * ye);
  }
  function fe(me) {
    ue(me.pointerId);
  }
  return lBy(oBy, {
    description: t,
    onOpenChange: c,
    title: h,
    children: [Ojn(iBy, {
      dollarsInput: w,
      dollarsInputRef: L,
      onBlur: ne,
      onChange: K,
      onFocus: te,
      onPrefixPointerDown: ee
    }), Ojn(cBy, {
      bestFitLeft: Y,
      dollars: b,
      isMaxDollarsDragging: M,
      isSubmitting: r,
      maxCustomDollars: s,
      maxDollarStep: ASr,
      maxDollars: p,
      maxDollarsInput: f,
      minDollars: o,
      minMaxDollars: a,
      onBestFitClick: X,
      onMaxDollarsBlur: oe,
      onMaxDollarsChange: v,
      onMaxDollarsDragPointerDown: de,
      onMaxDollarsDragPointerEnd: fe,
      onMaxDollarsDragPointerMove: pe,
      onMaxDollarsKeyDown: ce,
      onSelectedDollarsChange: Z,
      recommendedMarkerDollars: F,
      recommendedMarkerLabel: F !== void 0 ? Fjn(F) : void 0,
      showRecommendation: q,
      valuePct: G
    }), u !== void 0 ? Ojn(sBy, {
      recommendedDollars: u
    }) : null, Ojn(nBy, {
      ctaLabel: e,
      disabled: r,
      isSubmitting: r,
      onSetLimit: () => l(b * 100)
    })]
  });
}
I(), mi();
import { jsx as Bjn, jsxs as yBy } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oXp({
  iconName: e,
  title: t,
  description: n,
  ctaLabel: i,
  ctaVariant: r,
  ctaColor: s,
  onClick: o
}) {
  const a = {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-dt5ytf glass-11twubx glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1ua6jya"
    },
    c = {
      className: "glass-1huw0qw"
    },
    l = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-13ebx5f glass-1wd3ewq"
    },
    u = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1iyjqo2 glass-4b2ntj"
    },
    h = {
      className: "glass-78zum5 glass-dt5ytf glass-1e66mq1"
    };
  return yBy("section", {
    className: a.className,
    style: a.style,
    children: [Bjn(ki, {
      "aria-hidden": !0,
      className: c.className,
      color: "primary",
      name: e,
      size: "lg",
      style: c.style
    }), Bjn("h3", {
      className: l.className,
      style: l.style,
      children: t
    }), Bjn("p", {
      className: u.className,
      style: u.style,
      children: n
    }), Bjn("div", {
      className: h.className,
      style: h.style,
      children: Bjn(Sr, {
        tone: s,
        onClick: o,
        size: "lg",
        variant: r,
        children: i
      })
    })]
  });
}
import { jsx as FWe, jsxs as Ujn, Fragment as SBy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kBy = "Continue without interruption",
  wBy = "Adjust on-demand limit",
  CBy = "Get extra usage for busy days and longer work sessions.",
  TBy = "Adjust Limit",
  EBy = "Unlock higher monthly usage for heavier, everyday use.",
  $jn = {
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
function IBy(e) {
  return e.open ? FWe(xBy, {
    ...e
  }) : null;
}
function xBy({
  open: e,
  onOpenChange: t,
  title: n = kBy,
  subtitle: i,
  adjustTitle: r = wBy,
  adjustDescription: s = CBy,
  adjustCtaLabel: o = TBy,
  onAdjustLimitClick: a,
  onAdjustLimitShown: c,
  onDemandLimitModalProps: l,
  showAdjustLimit: u = !0,
  showUpgrade: h = !0,
  upgradeTitle: p,
  upgradeDescription: g = EBy,
  upgradeCtaLabel: f,
  onUpgrade: v
}) {
  const [b, y] = tBy(!1),
    w = XYp(!1),
    E = XYp(!1),
    {
      onOpenChange: x,
      ...A
    } = l,
    M = !u && h;
  YYp(() => {
    if (!e || h) {
      w.current = !1;
      return;
    }
    w.current || (w.current = !0, c?.("direct_no_upgrade"), x(!0));
  }, [e, h, c, x]), YYp(() => {
    if (!e || !M) {
      E.current = !1;
      return;
    }
    E.current || (E.current = !0, v());
  }, [e, M, v]);
  const D = eBy(F => {
    F || y(!1), t(F);
  }, [t]);
  function L(F) {
    y(F), x(F);
  }
  if (M) return null;
  if (!h) return FWe(sXp, {
    ...A,
    onOpenChange: F => {
      if (F) {
        w.current || (w.current = !0, c?.("direct_no_upgrade"), x(!0)), t(!0);
        return;
      }
      w.current = !1, x(!1), t(!1);
    },
    open: e
  });
  const O = {
    className: "glass-78zum5 glass-ehausa glass-1q0g3np glass-6hiuxl"
  };
  return Ujn(SBy, {
    children: [Ujn(Ql, {
      "aria-label": n,
      onOpenChange: D,
      open: e,
      size: "md",
      children: [Ujn(Ql.Header, {
        rootStyle: $jn.modalHeader,
        children: [Ujn("div", {
          children: [FWe(Ql.Title, {
            rootStyle: $jn.title,
            children: n
          }), i !== void 0 ? FWe(Ql.Description, {
            rootStyle: $jn.description,
            children: i
          }) : null]
        }), FWe(Ql.Close, {
          rootStyle: $jn.modalCloseButton
        })]
      }), FWe(Ql.Content, {
        rootStyle: $jn.modalContent,
        children: Ujn("div", {
          className: O.className,
          style: O.style,
          children: [FWe(oXp, {
            ctaLabel: o,
            ctaVariant: "outline",
            description: s,
            iconName: "sprint",
            onClick: () => {
              a?.(), c?.("adjust_card"), y(!0);
            },
            title: r
          }), h ? FWe(oXp, {
            ctaColor: "monochrome",
            ctaLabel: f ?? p ?? "Upgrade",
            ctaVariant: "primary",
            description: g,
            iconName: "arrow-block-up",
            onClick: v,
            title: p ?? "Upgrade your plan"
          }) : null]
        })
      })]
    }), FWe(sXp, {
      ...A,
      onOpenChange: L,
      open: b
    })]
  });
}
$u(), Zp(), qp();
import { useCallback as aXp, useEffect as osa, useMemo as ABy, useRef as Hjn, useState as MSr } from "./react-runtime/react/esm-index-production.js";
I(), $u();
function asa(e) {
  switch (e) {
    case yw.AUTO_SWITCH:
      return "auto_switch";
    case yw.SLOW_POOL:
      return "slow_pool";
    case yw.HARD_BLOCK:
      return "hard_block";
    case yw.WEEKLY_LIMIT:
      return "weekly_limit";
    default:
      return "unspecified";
  }
}
Wnt(), G$e();
import { jsx as xSe, Fragment as cXp, jsxs as DSr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var RBy = "Get More Usage",
  csa = {
    kind: "checkout",
    tier: "pro",
    title: "Upgrade to Pro",
    planName: "Pro"
  },
  lXp = {
    kind: "checkout",
    tier: "pro_plus",
    title: "Upgrade to Pro+",
    planName: "Pro+"
  },
  uXp = {
    kind: "checkout",
    tier: "ultra",
    title: "Upgrade to Ultra",
    planName: "Ultra"
  };
function MBy(e) {
  switch (e) {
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
function DBy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
      return csa;
    case Ji.PRO:
    case Ji.PRO_STUDENT:
      return lXp;
    case Ji.PRO_PLUS:
      return uXp;
    case Ji.EXPRESS:
      return csa;
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return;
    default:
      return;
  }
}
function lsa(e) {
  switch (e) {
    case Ji.PRO:
    case Ji.PRO_STUDENT:
    case Ji.PRO_PLUS:
    case Ji.ULTRA:
    case Ji.ENTERPRISE:
      return !0;
    case Ji.FREE:
    case Ji.FREE_TRIAL:
    case Ji.EXPRESS:
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return !1;
    default:
      return !1;
  }
}
function dXp(e, t) {
  return e?.kind === "dashboardAction" || lsa(t) ? e : DBy(t);
}
function PBy(e, t) {
  return e !== void 0 || !t;
}
function PSr(e) {
  if (e?.dashboardAction !== void 0) {
    const t = MBy(e.tier) ?? e.name;
    return {
      kind: "dashboardAction",
      dashboardAction: e.dashboardAction,
      title: `Upgrade to ${t}`,
      planName: t
    };
  }
  switch (e?.tier) {
    case "pro":
      return csa;
    case "pro_plus":
      return lXp;
    case "ultra":
      return uXp;
    default:
      return;
  }
}
function LBy(e, t) {
  return t ? e === void 0 ? "Adjust your limits to keep going." : `Adjust your limits to continue, or upgrade to ${e.planName}.` : e === void 0 ? "Upgrade to keep going." : `Upgrade to ${e.planName} to keep going.`;
}
function NBy(e) {
  return e === void 0 ? "Get more usage to continue" : "Get more usage to switch models";
}
function hXp(e) {
  return e === void 0 ? void 0 : Number(e);
}
function OBy(e) {
  if (e.resetAtMs === void 0) return;
  const t = new Date(Number(e.resetAtMs)).toLocaleDateString(void 0, {
      month: "long",
      day: "numeric"
    }),
    n = e.resetDaysRemaining;
  return n !== void 0 ? `Your usage resets on ${t} (${n} ${n === 1 ? "day" : "days"}).` : `Your usage resets on ${t}.`;
}
function FBy({
  analyticsService: e,
  status: t,
  surface: n,
  usageLimitPolicyStatusService: i
}) {
  if (!(t.dismissible !== !0 || t.stage === yw.HARD_BLOCK)) return () => {
    const r = asa(t.stage);
    e?.trackEvent("limit_hit_ui.dismissed", {
      stage: r,
      surface: n,
      bubbleKind: t.isModelSwitch === !0 ? "model_switch" : r
    }), t.stage === yw.AUTO_SWITCH && (i.dismissCurrentAutoSwitchStatus(), i.setAutoSwitchNotice(null));
  };
}
function pXp({
  status: e,
  surface: t,
  open: n,
  onOpenChange: i,
  cursorAuthenticationService: r,
  notificationService: s,
  usageLimitPolicyStatusService: o,
  analyticsService: a,
  reactiveStorageService: c,
  logService: l,
  onUpgradeOverride: u,
  unifiedSkuBilling: h,
  upgradeTarget: p,
  onLimitApplied: g
}) {
  const f = asa(e.stage),
    v = e.isModelSwitch === !0 ? "model_switch" : f,
    [b, y] = MSr(!1),
    w = Hjn(!1),
    E = Hjn(!1),
    x = Hjn(n),
    A = lsa(r.membershipType()),
    M = dXp(p, r.membershipType()),
    D = PBy(M, A),
    L = M === void 0 && VLe(r.membershipType()),
    O = L ? "Manage Plan" : M?.title ?? "Upgrade";
  osa(() => {
    const B = x.current;
    x.current = n, !B && n && (w.current = !1, E.current = !1, a.trackEvent("limit_hit_ui.get_more_usage_clicked", {
      stage: f,
      surface: t,
      bubbleKind: v
    }));
  }, [a, v, n, f, t]);
  const F = aXp(() => {
      if (a.trackEvent("limit_hit_ui.upgrade_clicked", {
        stage: f,
        surface: t,
        bubbleKind: v,
        tier: u === void 0 && M?.kind === "checkout" ? M.tier : void 0
      }), w.current = !0, i(!1), u !== void 0) {
        u();
        return;
      }
      if (L) {
        h.openBillingDashboard();
        return;
      }
      if (M === void 0) {
        s.notify({
          severity: Ws.Warning,
          message: l5o
        });
        return;
      }
      if (M.kind === "dashboardAction") {
        h.runUpgradeHandOff(M.dashboardAction);
        return;
      }
      r.pay(M.tier);
    }, [a, v, r, M, L, s, i, u, f, t, h]),
    H = aXp(async B => {
      y(!0);
      try {
        const G = r.membershipType() === Ji.ENTERPRISE ? c.applicationUserPersistentStorage.aiSettings.teamIds?.at(0) : void 0;
        await mH_(r, {
          kind: e.limitType,
          teamId: G,
          dollars: Math.round(B / 100)
        }), E.current = !0, a.trackEvent("limit_hit_ui.limit_set", {
          stage: f,
          surface: t,
          bubbleKind: v,
          limitCents: B
        }), s.notify({
          severity: Ws.Success,
          message: "On-demand limit saved."
        }), i(!1), await o.refetch(!0), o.setAutoSwitchNotice(null), g?.();
      } catch (G) {
        a.trackEvent("limit_hit_ui.limit_set_failed", {
          stage: f,
          surface: t,
          bubbleKind: v
        }), l?.error("[LimitHitExperience] setHardLimit failed", G), s.error("Could not update your spend limit.");
      } finally {
        y(!1);
      }
    }, [a, v, r, l, s, g, i, c, e.limitType, f, t, o]);
  return xSe(IBy, {
    onAdjustLimitClick: () => {
      a.trackEvent("limit_hit_ui.adjust_limit_clicked", {
        stage: f,
        surface: t,
        bubbleKind: v
      });
    },
    onAdjustLimitShown: B => {
      a.trackEvent("limit_hit_ui.adjust_limit_shown", {
        stage: f,
        surface: t,
        bubbleKind: v,
        source: B
      }), E.current = !1;
    },
    onDemandLimitModalProps: {
      currentCents: hXp(e.currentOnDemandLimitCents),
      isSubmitting: b,
      maxCents: Number(e.onDemandMaxCents ?? ABn),
      minCents: Number(e.onDemandMinCents ?? xBn),
      onOpenChange: B => {
        B || !E.current && !b && a.trackEvent("limit_hit_ui.adjust_limit_dismissed", {
          stage: f,
          surface: t,
          bubbleKind: v
        });
      },
      onSetLimit: B => void H(B),
      recommendedCents: hXp(e.recommendedOnDemandLimitCents)
    },
    onOpenChange: B => {
      !B && !w.current && a.trackEvent("limit_hit_ui.get_more_usage_dismissed", {
        stage: f,
        surface: t,
        bubbleKind: v
      }), i(B);
    },
    onUpgrade: F,
    open: n,
    showAdjustLimit: A,
    showUpgrade: D,
    subtitle: OBy(e),
    upgradeCtaLabel: O,
    upgradeTitle: O
  });
}
function BBy(e) {
  const [t, n] = MSr(!1),
    i = Hjn(!1),
    r = Hjn(!0);
  return osa(() => (r.current = !0, () => {
    r.current = !1;
  }), []), {
    run: ABy(() => {
      if (e !== void 0) return () => {
        if (i.current) return;
        const o = e();
        o instanceof Promise && (i.current = !0, n(!0), o.finally(() => {
          i.current = !1, r.current && n(!1);
        }));
      };
    }, [e]),
    busy: t
  };
}
function UBy() {
  return DSr(cXp, {
    children: [xSe(ki, {
      "aria-hidden": !0,
      modifier: "spin",
      name: "loading",
      size: "sm"
    }), "Upgrading\u2026"]
  });
}
function $By({
  status: e,
  surface: t,
  cursorAuthenticationService: n,
  notificationService: i,
  usageLimitPolicyStatusService: r,
  analyticsService: s,
  reactiveStorageService: o,
  logService: a,
  onUpgradeOverride: c,
  unifiedSkuBilling: l,
  upgradeTarget: u,
  onLimitApplied: h,
  onDismiss: p
}) {
  const g = asa(e.stage),
    f = e.isModelSwitch === !0 ? "model_switch" : g,
    [v, b] = MSr(!1),
    [y, w] = MSr(void 0),
    {
      run: E,
      busy: x
    } = BBy(c);
  osa(() => {
    s.trackEvent("limit_hit_ui.tray_shown", {
      stage: g,
      surface: t,
      bubbleKind: f
    });
  }, [s, g, t, f]);
  const A = e.stage ?? yw.UNSPECIFIED;
  if (y === A) return {
    notice: null,
    modal: null
  };
  const M = FBy({
      analyticsService: s,
      status: e,
      surface: t,
      usageLimitPolicyStatusService: r
    }),
    D = e.trayLabel ?? "Usage limit reached",
    L = e.ctaLabel ?? RBy,
    O = () => {
      b(!0);
    },
    F = M ? () => {
      M(), w(A), b(!1), p?.();
    } : void 0,
    H = M ? "gauge" : "exclamation-triangle";
  return {
    notice: DSr(Ah.Banner, {
      children: [xSe(Ah.BannerLeading, {
        children: xSe(ki, {
          "aria-hidden": !0,
          name: H,
          size: "lg"
        })
      }), DSr(Ah.BannerContent, {
        children: [xSe(Ah.BannerTitle, {
          children: D
        }), e.trayDescription ? xSe(Ah.BannerDescription, {
          children: e.trayDescription
        }) : null]
      }), xSe(Ah.BannerActions, {
        children: xSe(Sr, {
          disabled: x,
          onClick: j => {
            j.stopPropagation(), O();
          },
          variant: "primary",
          children: x ? xSe(UBy, {}) : L
        })
      }), F ? xSe(Ah.BannerCloseButton, {
        "aria-label": "Dismiss",
        onClick: F
      }) : null]
    }),
    modal: xSe(pXp, {
      analyticsService: s,
      cursorAuthenticationService: n,
      logService: a,
      notificationService: i,
      onLimitApplied: h,
      onOpenChange: b,
      onUpgradeOverride: E,
      open: v,
      unifiedSkuBilling: l,
      reactiveStorageService: o,
      status: e,
      surface: t,
      upgradeTarget: u,
      usageLimitPolicyStatusService: r
    })
  };
}
function HBy({
  status: e,
  surface: t,
  cursorAuthenticationService: n,
  notificationService: i,
  usageLimitPolicyStatusService: r,
  analyticsService: s,
  reactiveStorageService: o,
  logService: a,
  onUpgradeOverride: c,
  unifiedSkuBilling: l,
  upgradeTarget: u,
  onLimitApplied: h,
  onDismiss: p
}) {
  const {
    notice: g,
    modal: f
  } = $By({
    status: e,
    surface: t,
    cursorAuthenticationService: n,
    notificationService: i,
    usageLimitPolicyStatusService: r,
    analyticsService: s,
    reactiveStorageService: o,
    logService: a,
    onUpgradeOverride: c,
    unifiedSkuBilling: l,
    upgradeTarget: u,
    onLimitApplied: h,
    onDismiss: p
  });
  return DSr(cXp, {
    children: [xSe(Ah.Root, {
      children: g
    }), f]
  });
}
var mXp = VI(HBy);
function LSr(e) {
  return {
    runUpgradeHandOff: SH_({
      cursorAuthService: e.cursorAuthenticationService,
      notificationService: e.notificationService,
      openerService: e.openerService,
      cursorCredsService: e.cursorCredsService,
      uiOverlayService: e.uiOverlayService
    }),
    openBillingDashboard: () => {
      e.openerService.open(`${e.cursorCredsService.getSettingsUrl()}${$Un}`, {
        openExternal: !0
      });
    }
  };
}
function gXp() {
  const e = xr(),
    t = He(() => {
      const i = e.usageLimitPolicyStatusService.status();
      return i !== null && hQi(i.stage) ? i : null;
    }),
    n = He(() => PSr(e.usageDataService.nextUpgrade()));
  return il(() => {
    e.usageDataService.addConsumer(), e.usageDataService.refetch(!1), Rn(() => {
      e.usageDataService.removeConsumer();
    });
  }), _e(Dt, {
    get when() {
      return t();
    },
    children: i => _e(mXp, {
      get analyticsService() {
        return e.analyticsService;
      },
      get cursorAuthenticationService() {
        return e.cursorAuthenticationService;
      },
      get notificationService() {
        return e.notificationService;
      },
      get portalRoot() {
        return e.portalElement;
      },
      get reactiveStorageService() {
        return e.reactiveStorageService;
      },
      get unifiedSkuBilling() {
        return LSr(e);
      },
      get status() {
        return i();
      },
      surface: "classic",
      get upgradeTarget() {
        return n();
      },
      get usageLimitPolicyStatusService() {
        return e.usageLimitPolicyStatusService;
      }
    })
  });
}