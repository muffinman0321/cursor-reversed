function Yiw({
  children: t,
  className: e,
  defaultHeight: n = 0,
  listRef: i,
  onResize: r,
  onRowsRendered: s,
  overscanCount: o = 3,
  rowComponent: a,
  rowCount: l,
  rowHeight: c,
  rowProps: u,
  tagName: d = "div",
  style: h,
  ...p
}) {
  const f = ziw(u),
    g = ZZt(() => Oiw(a, Viw), [a]),
    [_, b] = HWl(null),
    y = Kiw(c),
    S = ZZt(() => y ? U => c.getRowHeight(U) ?? c.getAverageRowHeight() : c, [y, c]),
    {
      getCellBounds: k,
      getEstimatedSize: w,
      scrollToIndex: T,
      startIndexOverscan: I,
      startIndexVisible: A,
      stopIndexOverscan: P,
      stopIndexVisible: M
    } = qiw({
      containerElement: _,
      containerStyle: h,
      defaultContainerSize: n,
      direction: "vertical",
      itemCount: l,
      itemProps: f,
      itemSize: S,
      onResize: r,
      overscanCount: o
    });
  Fiw(i, () => ({
    get element() {
      return _;
    },
    scrollToRow({
      align: U = "auto",
      behavior: j = "auto",
      index: $
    }) {
      const H = T({
        align: U,
        containerScrollOffset: _?.scrollTop ?? 0,
        index: $
      });
      typeof _?.scrollTo == "function" && _.scrollTo({
        behavior: j,
        top: H
      });
    }
  }), [_, T]), KLn(() => {
    if (!_) return;
    const U = Array.from(_.children).filter((j, $) => {
      if (j.hasAttribute("aria-hidden")) return !1;
      const H = `${I + $}`;
      return j.setAttribute(Liv, H), !0;
    });
    if (y) return c.observeRowElements(U);
  }, [_, y, c, I, P]), Aiv(() => {
    I >= 0 && P >= 0 && s && s({
      startIndex: A,
      stopIndex: M
    }, {
      startIndex: I,
      stopIndex: P
    });
  }, [s, I, A, P, M]);
  const N = ZZt(() => {
      const U = [];
      if (l > 0) for (let j = I; j <= P; j++) {
        const $ = k(j);
        U.push(Piv(g, {
          ...f,
          ariaAttributes: {
            "aria-posinset": j + 1,
            "aria-setsize": l,
            role: "listitem"
          },
          key: j,
          index: j,
          style: {
            position: "absolute",
            left: 0,
            transform: `translateY(${$.scrollOffset}px)`,
            height: y ? void 0 : $.size,
            width: "100%"
          }
        }));
      }
      return U;
    }, [g, k, y, l, f, I, P]),
    O = Liw("div", {
      "aria-hidden": !0,
      style: {
        height: w(),
        width: "100%",
        zIndex: -1
      }
    });
  return Piv(d, {
    role: "list",
    ...p,
    className: e,
    ref: b,
    style: {
      position: "relative",
      maxHeight: "100%",
      flexGrow: 1,
      overflowY: "auto",
      ...h
    }
  }, N, t, O);
}
var KLn,
  JZt,
  Liv,
  Xiw = L({
    "react-window.js"() {
      E(), KLn = typeof window < "u" ? xiv : Aiv, JZt = null, Liv = "data-react-window-index";
    }
  });
import { jsx as CDe, jsxs as RIs, Fragment as Qiw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Oiv({
  ref: t,
  id: e,
  posInSet: n,
  setSize: i,
  selected: r,
  ariaChecked: s,
  ariaDisabled: o,
  hoverEnabled: a = !0,
  onSelect: l,
  onHover: c,
  leading: u,
  title: d,
  badge: h,
  description: p,
  trailing: f,
  element: g = "button",
  rowStyle: _,
  onContextMenu: b
}) {
  const y = kiv(),
    S = y === "visual-only",
    k = y === "accessible-only",
    w = typeof h == "string" ? CDe(EB, {
      size: "sm",
      variant: "accent",
      children: h
    }) : h,
    T = RIs(Qiw, {
      children: [u !== void 0 ? CDe("span", {
        "aria-hidden": !0,
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-9ridp9",
        children: u
      }) : null, RIs("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62",
        children: [RIs("span", {
          className: "glass-78zum5 glass-6s0dn4 glass-1jnr06f glass-s83m0k glass-euugli",
          children: [CDe("span", {
            className: "glass-s83m0k glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-j0v4q0",
            children: d
          }), w != null ? CDe("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-9ridp9",
            children: w
          }) : null]
        }), p != null ? CDe("span", {
          className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-4b2ntj",
          children: p
        }) : null]
      }), f != null && !(k && g === "div") ? CDe("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-1jnr06f glass-2lah0s glass-1e4uaio",
        children: f
      }) : null]
    }),
    A = {
      ...(S ? {} : {
        id: e,
        "aria-posinset": n,
        "aria-setsize": i,
        "aria-selected": r,
        "aria-checked": s,
        "aria-disabled": o
      }),
      "data-composer-tray-row": !0,
      "data-composer-tray-row-presentation": y === "default" ? void 0 : y,
      onMouseMove: c,
      onContextMenu: b,
      ...Ma(d5i.root, YLn.row, a && !r && YLn.rowHoverable, r && YLn.rowSelected, _)
    };
  return g === "div" ? CDe("div", {
    ref: t,
    role: S ? "presentation" : "option",
    tabIndex: S ? void 0 : -1,
    ...A,
    onClick: P => {
      wip(P) || l(P);
    },
    onKeyDown: P => {
      P.target === P.currentTarget && (P.key === "Enter" || P.key === " ") && (P.preventDefault(), l());
    },
    children: T
  }) : CDe("button", {
    ref: t,
    "aria-hidden": S ? !0 : void 0,
    role: S ? void 0 : "option",
    tabIndex: -1,
    type: "button",
    ...A,
    onClick: l,
    children: T
  });
}
function Ziw({
  children: t,
  flush: e = !1
}) {
  return RIs("div", {
    "data-composer-tray-row": !0,
    "data-composer-tray-status-row": !0,
    role: "status",
    ...Ma(d5i.root, YLn.row, YLn.statusRow),
    children: [e ? null : CDe("span", {
      "aria-hidden": !0,
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ncpac4 glass-1d74i34 glass-9ridp9"
    }), CDe("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-6ikm8r glass-10wlt62",
      children: CDe("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-1jnr06f glass-s83m0k glass-euugli",
        children: CDe("span", {
          className: "glass-s83m0k glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-j0v4q0",
          children: t
        })
      })
    })]
  });
}
var YLn,
  GWl = L({
    "ComposerAnchorTrayRow.react.js"() {
      "use strict";

      E(), nf(), Rt(), TIs(), h5i(), YLn = {
        row: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-ehausa",
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kZKoxP: "glass-170hpbr",
          kLKAdn: "glass-f6zju3",
          kGO01o: "glass-cnij5n",
          kE3dHu: "glass-yab65l",
          kpe85a: "glass-1yxiud8",
          kaIpWk: "glass-ur7f20",
          k9WMMc: "glass-dpxx8g",
          kfSwDN: "glass-87ps6o",
          kkrTdU: "glass-1ypdohk",
          kysU6D: "glass-jyslct",
          kWkggS: "glass-jbqb8w",
          kPef9Z: "glass-1ejq31n",
          kSWEuD: "glass-11pwa6s",
          kfdmCh: "glass-1sy0etr",
          k4WBpm: "glass-1b16gh4",
          kMwMTN: "glass-1heor9g",
          kMv6JI: "glass-jb2p0i",
          k3XXqK: "glass-1t137rt",
          kVAEAm: "glass-1n2onr6",
          "--tray-title-color": "glass-vame05",
          "--tray-icon-color": "glass-13yfhdr",
          $$css: !0
        },
        rowHoverable: {
          kWkggS: "glass-jbqb8w glass-a3uojx",
          "--tray-title-color": "glass-vame05 glass-1fspm5e",
          "--tray-icon-color": "glass-13yfhdr glass-1eze8vt",
          $$css: !0
        },
        rowSelected: {
          kWkggS: "glass-56ws3d",
          "--tray-title-color": "glass-hftchz",
          "--tray-icon-color": "glass-1r02dhh",
          $$css: !0
        },
        statusRow: {
          kkrTdU: "glass-t0e3qv",
          "--tray-title-color": "glass-1ssosha",
          $$css: !0
        }
      };
    }
  });
import { useCallback as Fiv, useId as Jiw, useImperativeHandle as erw, useRef as trw, useState as nrw } from "./react-runtime/react/esm-index-production.js";
import { jsx as XTe, jsxs as qWl, Fragment as irw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rrw({
  rowTop: t,
  rowBottom: e,
  scrollTop: n,
  scrollHeight: i,
  clientHeight: r
}) {
  const s = Math.max(0, i - r),
    o = c => Math.min(Math.max(c, 0), s);
  let a = o(e + MIs - r),
    l = o(t - MIs);
  return a > l && (a = o(e - r), l = o(t), a > l && (l = a)), Math.min(Math.max(n, a), l);
}
function srw({
  index: t,
  style: e,
  rows: n,
  renderRow: i,
  activeIndex: r
}) {
  const s = n[t],
    o = t === r,
    a = {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf"
    };
  return qWl("div", {
    className: a.className,
    "data-composer-tray-row-slot": !0,
    "data-composer-tray-visual-row": o ? !0 : void 0,
    style: {
      ...e,
      ...a.style
    },
    children: [s !== void 0 ? XTe("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-6ikm8r glass-10wlt62",
      children: XTe(IIs.Provider, {
        value: o ? "visual-only" : "default",
        children: i(s.item, t)
      })
    }) : null, s?.dividerAfter ? XTe("div", {
      className: "glass-2lah0s glass-f6zju3 glass-cnij5n glass-1lfpczk glass-17v7654",
      children: XTe(j5e, {
        "aria-hidden": "true",
        spacing: "none"
      })
    }) : null]
  });
}
function orw({
  index: t,
  rows: e,
  renderRow: n,
  rowHeight: i
}) {
  const r = e[t];
  let s = 0;
  for (let a = 0; a < t; a++) s += i(a);
  const o = {
    className: "glass-9f619 glass-78zum5 glass-dt5ytf"
  };
  return XTe("div", {
    className: o.className,
    "data-composer-tray-active-row": !0,
    "data-composer-tray-row-slot": !0,
    style: {
      position: "absolute",
      left: 0,
      transform: `translateY(${s}px)`,
      height: i(t),
      width: "100%",
      opacity: 0,
      pointerEvents: "none",
      ...o.style
    },
    children: XTe("div", {
      className: "glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-6ikm8r glass-10wlt62",
      children: XTe(IIs.Provider, {
        value: "accessible-only",
        children: n(r.item, t)
      })
    })
  });
}
function Biv({
  model: t,
  renderRow: e,
  handleRef: n,
  id: i,
  maxHeight: r = jiv,
  padTop: s = !0,
  statusText: o,
  statusFlush: a = !1,
  selectedIndex: l = null,
  "aria-label": c
}) {
  const u = Jiw(),
    d = i ?? u,
    h = trw(null),
    [p, f] = nrw(null),
    {
      rows: g,
      dividerCount: _
    } = t,
    b = o !== void 0,
    y = s ? m5i : 0,
    S = b ? 0 : m5i,
    {
      hasContentAbove: k,
      hasContentBelow: w,
      maskStyle: T
    } = DLr({
      scroller: p,
      fadeSizePx: MIs,
      contentKey: g
    }),
    I = Fiv(z => {
      h.current = z, f(z?.element ?? null);
    }, []),
    A = Fiv(z => {
      const K = g[z];
      return (z === g.length - 1 ? VWl : zWl) + (K?.dividerAfter ? KWl : 0);
    }, [g]),
    P = _ * KWl,
    M = g.length > 0 ? (g.length - 1) * zWl + VWl + P : 0,
    N = (s ? m5i : 0) + m5i,
    O = Math.max(0, r - N),
    U = M > O || k || w,
    j = Math.min(M, O) + y + S;
  if (erw(n, () => ({
    scrollToIndex: z => {
      if (z < 0 || z >= g.length) return;
      const K = h.current?.element;
      if (K == null) return;
      let G = y;
      for (let Q = 0; Q < z; Q++) G += A(Q);
      const Y = rrw({
        rowTop: G,
        rowBottom: G + PIs,
        scrollTop: K.scrollTop,
        scrollHeight: K.scrollHeight,
        clientHeight: K.clientHeight
      });
      Y !== K.scrollTop && typeof K.scrollTo == "function" && K.scrollTo({
        top: Y,
        behavior: "instant"
      });
    }
  }), [A, g.length, y]), g.length === 0 && o === void 0) return null;
  const $ = l !== null && Number.isInteger(l) && l >= 0 && l < g.length ? l : null,
    H = {
      rows: g,
      renderRow: e,
      activeIndex: $
    },
    W = Ma(eJt.scroller, U && eJt.scrollerWithScrollbar, s && eJt.scrollerPadTop, !b && eJt.scrollerPadBottom, T);
  return qWl("div", {
    "data-composer-tray-list": !0,
    ...{
      0: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3"
      },
      2: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-uve7l6"
      },
      1: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-1rgtt3y"
      },
      3: {
        className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-s83m0k glass-2lwn1j glass-h8yej3 glass-uve7l6 glass-1rgtt3y"
      }
    }[!!(g.length === 0 && s) << 1 | !!b << 0],
    children: [g.length > 0 ? qWl(irw, {
      children: [XTe(Yiw, {
        "aria-label": c,
        className: W.className,
        "data-fade-bottom": w ? !0 : void 0,
        "data-fade-top": k ? !0 : void 0,
        "data-native-scrollbar": "none",
        defaultHeight: j,
        id: d,
        listRef: I,
        overscanCount: 5,
        role: "listbox",
        rowComponent: srw,
        rowCount: g.length,
        rowHeight: A,
        rowProps: H,
        style: {
          ...W.style,
          maxHeight: j
        },
        children: $ !== null ? XTe(orw, {
          index: $,
          renderRow: e,
          rowHeight: A,
          rows: g
        }) : null
      }), XTe(kYr, {
        contentKey: g,
        scroller: p,
        style: [s && eJt.scrollbarInsetTop, !b && eJt.scrollbarInsetBottom]
      })]
    }) : XTe("div", {
      "aria-label": c,
      id: d,
      role: "listbox"
    }), o !== void 0 ? XTe("div", {
      ...{
        0: {},
        1: {
          className: "glass-4p5aij"
        }
      }[(g.length > 0) << 0],
      children: XTe(Ziw, {
        flush: a,
        children: o
      })
    }) : null]
  });
}
var PIs,
  Uiv,
  zWl,
  VWl,
  KWl,
  jiv,
  m5i,
  MIs,
  eJt,
  $iv = L({
    "ComposerAnchorTrayList.react.js"() {
      "use strict";

      E(), nf(), Xiw(), Rt(), h5i(), GWl(), PIs = 28, Uiv = 1, zWl = PIs + Uiv, VWl = PIs, KWl = 8, jiv = 280, m5i = 6, MIs = W0e, eJt = {
        scroller: {
          kmuXW: "glass-s83m0k",
          kZKoxP: "glass-5yr21d",
          kAzted: "glass-2lwn1j",
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-h8yej3",
          kXHlph: "glass-6ikm8r",
          k5wCbM: "glass-1rohswg",
          kAnDOJ: "glass-6ehuon",
          kOuLrU: "glass-fk6m8",
          $$css: !0
        },
        scrollerWithScrollbar: {
          kzqmXN: "glass-1re7f2s",
          $$css: !0
        },
        scrollbarInsetTop: {
          k87sOh: "glass-1jgjl8u",
          $$css: !0
        },
        scrollbarInsetBottom: {
          krVfgx: "glass-ktve25",
          $$css: !0
        },
        scrollerPadTop: {
          kLKAdn: "glass-uve7l6",
          $$css: !0
        },
        scrollerPadBottom: {
          kGO01o: "glass-1rgtt3y",
          $$css: !0
        }
      };
    }
  });
import * as arw from "./react-runtime/react/esm-index-production.js";
function EKe(t, e) {
  const n = arw.useRef(YWl);
  return n.current === YWl && (n.current = t(e)), n;
}
var YWl,
  Aut = L({
    "useRefWithInit.mjs"() {
      "use client";

      E(), YWl = {};
    }
  });
import * as lrw from "./react-runtime/react/esm-index-production.js";
function crw() {
  return NIs;
}
function urw(t) {
  DIs.push(t);
}
function Hiv(t) {
  const e = (n, i) => {
    const r = EKe(hrw).current;
    let s;
    try {
      NIs = r;
      for (const o of DIs) o.before(r);
      s = t(n, i);
      for (const o of DIs) o.after(r);
      r.didInitialize = !0;
    } finally {
      NIs = void 0;
    }
    return s;
  };
  return e.displayName = t.displayName || t.name, e;
}
function drw(t) {
  return lrw.forwardRef(Hiv(t));
}
function hrw() {
  return {
    didInitialize: !1
  };
}
var DIs,
  NIs,
  XWl = L({
    "fastHooks.mjs"() {
      E(), Aut(), DIs = [], NIs = void 0;
    }
  });
function Rut() {}
var Wiv,
  Jie,
  Nye = L({
    "empty.mjs"() {
      E(), Wiv = Object.freeze([]), Jie = Object.freeze({});
    }
  });
import * as prw from "./react-runtime/react/esm-index-production.js";
function QWl(t) {
  prw.useEffect(t, Wiv);
}
var ZWl = L({
  "useOnMount.mjs"() {
    "use client";

    E(), Nye();
  }
});
function XLn() {
  const t = EKe(IKe.create).current;
  return QWl(t.disposeEffect), t;
}
var QLn,
  IKe,
  Put = L({
    "useTimeout.mjs"() {
      "use client";

      E(), Aut(), ZWl(), QLn = 0, IKe = class Bhy {
        static create() {
          return new Bhy();
        }
        currentId = QLn;
        start(e, n) {
          this.clear(), this.currentId = setTimeout(() => {
            this.currentId = QLn, n();
          }, e);
        }
        isStarted() {
          return this.currentId !== QLn;
        }
        clear = () => {
          this.currentId !== QLn && (clearTimeout(this.currentId), this.currentId = QLn);
        };
        disposeEffect = () => this.clear;
      };
    }
  });
import * as mrw from "./react-runtime/react/esm-index-production.js";
var Giv,
  sw,
  QV = L({
    "useIsoLayoutEffect.mjs"() {
      "use client";

      E(), Giv = () => {}, sw = typeof document < "u" ? mrw.useLayoutEffect : Giv;
    }
  });
function frw() {
  if (typeof navigator > "u") return {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  };
  if (process.env.NODE_ENV !== "production") {
    const t = navigator.userAgentData;
    if (t && Array.isArray(t.brands)) return {
      userAgent: t.brands.map(({
        brand: e,
        version: n
      }) => `${e}/${n}`).join(" "),
      platform: t.platform ?? navigator.platform ?? "",
      maxTouchPoints: navigator.maxTouchPoints ?? 0
    };
  }
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
var qiv,
  ziv,
  Viv,
  f5i,
  tJt,
  JWl = L({
    "shared.mjs"() {
      E(), {
        userAgent: qiv,
        platform: ziv,
        maxTouchPoints: Viv
      } = frw(), f5i = qiv.toLowerCase(), tJt = ziv.toLowerCase();
    }
  }),
  Kiv = {};
fa(Kiv, {
  android: () => tGl,
  apple: () => iGl,
  ios: () => LIs,
  linux: () => Xiv,
  mac: () => nGl,
  windows: () => Yiv
});
var LIs,
  eGl,
  tGl,
  nGl,
  Yiv,
  Xiv,
  iGl,
  Qiv = L({
    "os.mjs"() {
      E(), JWl(), LIs = /^i(os$|p)/.test(tJt) || tJt === "macintel" && Viv > 1, eGl = "android", tGl = tJt === eGl || f5i.includes(eGl), nGl = !LIs && tJt.startsWith("mac"), Yiv = tJt.startsWith("win"), Xiv = !tGl && /^(linux|chrome os)/.test(tJt), iGl = nGl || LIs;
    }
  }),
  Ziv = {};
fa(Ziv, {
  blink: () => erv,
  gecko: () => Jiv,
  webkit: () => OIs
});
var OIs,
  Jiv,
  erv,
  grw = L({
    "engine.mjs"() {
      E(), JWl(), OIs = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), Jiv = !OIs && f5i.includes("firefox"), erv = !OIs && f5i.includes("chrom");
    }
  }),
  trv = {};
fa(trv, {
  voiceOver: () => nrv
});
var nrv,
  vrw = L({
    "screen-reader.mjs"() {
      E(), Qiv(), nrv = iGl;
    }
  }),
  irv = {};
fa(irv, {
  jsdom: () => rrv
});
var rrv,
  _rw = L({
    "env.mjs"() {
      E(), JWl(), rrv = /jsdom|happydom/.test(f5i);
    }
  }),
  srv = {};
fa(srv, {
  iOS: () => orv
});
var orv,
  brw = L({
    "media-query.mjs"() {
      E(), orv = "@supports (-webkit-touch-callout: none)";
    }
  }),
  TDe = {};
fa(TDe, {
  engine: () => Ziv,
  env: () => irv,
  mediaQuery: () => srv,
  os: () => Kiv,
  screenReader: () => trv
});
var yrw = L({
    "parts.mjs"() {
      E(), Qiv(), grw(), vrw(), _rw(), brw();
    }
  }),
  nJt = L({
    "index.mjs"() {
      E(), yrw();
    }
  });
function Srw(t) {
  t.preventDefault(), t.stopPropagation();
}
function krw(t) {
  return "nativeEvent" in t;
}
function arv(t) {
  return t.pointerType === "" && t.isTrusted ? !0 : TDe.os.android && t.pointerType ? t.type === "click" && t.buttons === 1 : t.detail === 0 && !t.pointerType;
}
function lrv(t) {
  return TDe.env.jsdom ? !1 : !TDe.os.android && t.width === 0 && t.height === 0 || TDe.os.android && t.width === 1 && t.height === 1 && t.pressure === 0 && t.detail === 0 && t.pointerType === "mouse" || t.width < 1 && t.height < 1 && t.pressure === 0 && t.detail === 0 && t.pointerType === "touch";
}
function ZLn(t, e) {
  const n = ["mouse", "pen"];
  return e || n.push("", void 0), n.includes(t);
}
function wrw(t) {
  const e = t.type;
  return e === "click" || e === "mousedown" || e === "keydown" || e === "keyup";
}
var JLn = L({
  "event.mjs"() {
    E(), nJt();
  }
});
function FIs() {
  return typeof window < "u";
}
function ere(t) {
  return rGl(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function XG(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function Mut(t) {
  var e;
  return (e = (rGl(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function rGl(t) {
  return FIs() ? t instanceof Node || t instanceof XG(t).Node : !1;
}
function JD(t) {
  return FIs() ? t instanceof Element || t instanceof XG(t).Element : !1;
}
function f7(t) {
  return FIs() ? t instanceof HTMLElement || t instanceof XG(t).HTMLElement : !1;
}
function eOn(t) {
  return !FIs() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof XG(t).ShadowRoot;
}
function g5i(t) {
  const {
    overflow: e,
    overflowX: n,
    overflowY: i,
    display: r
  } = Lye(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + i + n) && r !== "inline" && r !== "contents";
}
function Crw(t) {
  return /^(table|td|th)$/.test(ere(t));
}
function BIs(t) {
  try {
    if (t.matches(":popover-open")) return !0;
  } catch {}
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
function sGl(t) {
  const e = JD(t) ? Lye(t) : t;
  return fRt(e.transform) || fRt(e.translate) || fRt(e.scale) || fRt(e.rotate) || fRt(e.perspective) || !oGl() && (fRt(e.backdropFilter) || fRt(e.filter)) || urv.test(e.willChange || "") || drv.test(e.contain || "");
}
function Trw(t) {
  let e = mRt(t);
  for (; f7(e) && !pRt(e);) {
    if (sGl(e)) return e;
    if (BIs(e)) return null;
    e = mRt(e);
  }
  return null;
}
function oGl() {
  return lGl == null && (lGl = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), lGl;
}
function pRt(t) {
  return /^(html|body|#document)$/.test(ere(t));
}
function Lye(t) {
  return XG(t).getComputedStyle(t);
}
function UIs(t) {
  return JD(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function mRt(t) {
  if (ere(t) === "html") return t;
  const e = t.assignedSlot || t.parentNode || eOn(t) && t.host || Mut(t);
  return eOn(e) ? e.host : e;
}
function crv(t) {
  const e = mRt(t);
  return pRt(e) ? (t.ownerDocument || t).body : f7(e) && g5i(e) ? e : crv(e);
}
function v5i(t, e, n) {
  var i;
  e === void 0 && (e = []), n === void 0 && (n = !0);
  const r = crv(t),
    s = r === ((i = t.ownerDocument) == null ? void 0 : i.body),
    o = XG(r);
  if (s) {
    const a = aGl(o);
    return e.concat(o, o.visualViewport || [], g5i(r) ? r : [], a && n ? v5i(a) : []);
  } else return e.concat(r, v5i(r, [], n));
}
function aGl(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
var urv,
  drv,
  fRt,
  lGl,
  bU = L({
    "floating-ui.utils.dom.mjs"() {
      E(), urv = /transform|translate|scale|rotate|perspective|filter/, drv = /paint|layout|strict|content/, fRt = t => !!t && t !== "none";
    }
  });
function Dut(t) {
  let e = t.activeElement;
  for (; e?.shadowRoot?.activeElement != null;) e = e.shadowRoot.activeElement;
  return e;
}
function XT(t, e) {
  if (!t || !e) return !1;
  const n = e.getRootNode?.();
  if (t.contains(e)) return !0;
  if (n && eOn(n)) {
    let i = e;
    for (; i;) {
      if (t === i) return !0;
      i = i.parentNode || i.host;
    }
  }
  return !1;
}
function ABe(t) {
  return "composedPath" in t ? t.composedPath()[0] ?? t.target : t.target;
}
var Erw = L({
    "shadowDom.mjs"() {
      E(), bU();
    }
  }),
  jIs,
  cGl,
  hrv = L({
    "constants.mjs"() {
      E(), jIs = "data-base-ui-focusable", cGl = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
    }
  }),
  uGl,
  prv,
  mrv = L({
    "TransitionStatusDataAttributes.mjs"() {
      E(), uGl = "data-starting-style", prv = "data-ending-style";
    }
  }),
  frv,
  grv,
  vrv,
  Irw = L({
    "stateAttributesMapping.mjs"() {
      E(), mrv(), frv = {
        [uGl]: ""
      }, grv = {
        [prv]: ""
      }, vrv = {
        transitionStatus(t) {
          return t === "starting" ? frv : t === "ending" ? grv : null;
        }
      };
    }
  }),
  _rv,
  brv,
  yrv,
  xrw = L({
    "CommonPopupDataAttributes.mjs"() {
      E(), _rv = "data-open", brv = "data-closed", yrv = "data-anchor-hidden";
    }
  }),
  Srv = {};
fa(Srv, {
  popupOpen: () => $Is,
  pressed: () => dGl
});
var $Is,
  dGl,
  Arw = L({
    "CommonTriggerDataAttributes.mjs"() {
      E(), $Is = "data-popup-open", dGl = "data-pressed";
    }
  }),
  krv,
  wrv,
  Crv,
  Trv,
  Erv,
  Irv,
  xrv,
  HIs,
  hGl,
  tOn = L({
    "popupStateMapping.mjs"() {
      E(), Irw(), xrw(), Arw(), krv = {
        [$Is]: ""
      }, wrv = {
        [$Is]: "",
        [dGl]: ""
      }, Crv = {
        [_rv]: ""
      }, Trv = {
        [brv]: ""
      }, Erv = {
        [yrv]: ""
      }, Irv = {
        open(t) {
          return t ? krv : null;
        }
      }, xrv = {
        open(t) {
          return t ? wrv : null;
        }
      }, HIs = {
        open(t) {
          return t ? Crv : Trv;
        },
        anchorHidden(t) {
          return t ? Erv : null;
        }
      }, hGl = {
        ...HIs,
        ...vrv
      };
    }
  }),
  Rrw,
  pGl,
  Prw = L({
    "TooltipTriggerDataAttributes.mjs"() {
      E(), tOn(), Rrw = Srv.popupOpen, pGl = "data-trigger-disabled";
    }
  });
function Arv(t, e) {
  if (!JD(t)) return !1;
  const n = t;
  if (e.hasElement(n)) return !n.hasAttribute(pGl);
  for (const [, i] of e.entries()) if (XT(i, n)) return !i.hasAttribute(pGl);
  return !1;
}
function mGl(t, e) {
  if (e == null) return !1;
  if ("composedPath" in t) return t.composedPath().includes(e);
  const n = t;
  return n.target != null && e.contains(n.target);
}
function Mrw(t) {
  return t.matches("html,body");
}
function fGl(t) {
  return f7(t) && t.matches(cGl);
}
function Drw(t) {
  return t?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${cGl}`) != null;
}
function Rrv(t) {
  return t ? t.getAttribute("role") === "combobox" && fGl(t) : !1;
}
function Prv(t) {
  return t ? t.hasAttribute(jIs) ? t : t.querySelector(`[${jIs}]`) || t : null;
}
var Nut = L({
  "element.mjs"() {
    E(), bU(), nJt(), Erw(), hrv(), Prw();
  }
});
function Nrw(t, e) {
  return e != null && !ZLn(e) ? 0 : typeof t == "function" ? t() : t;
}
function gGl(t, e, n) {
  const i = Nrw(t, n);
  return typeof i == "number" ? i : i?.[e];
}
function Mrv(t) {
  return typeof t == "function" ? t() : t;
}
function Drv(t, e) {
  return e || t === "click" || t === "mousedown";
}
function Lrw(t) {
  return t?.includes("mouse") && t !== "mousedown";
}
var Nrv = L({
    "useHoverShared.mjs"() {
      E(), JLn(), Nut();
    }
  }),
  PR = {};
fa(PR, {
  cancelOpen: () => lsv,
  chipRemovePress: () => Grv,
  clearPress: () => Wrv,
  closePress: () => $rv,
  closeWatcher: () => tsv,
  decrementPress: () => Vrv,
  disabled: () => usv,
  drag: () => ssv,
  escapeKey: () => esv,
  focusOut: () => Jrv,
  imperativeAction: () => psv,
  incrementPress: () => zrv,
  initial: () => hsv,
  inputBlur: () => Xrv,
  inputChange: () => Krv,
  inputClear: () => Yrv,
  inputPaste: () => Qrv,
  inputPress: () => Zrv,
  itemPress: () => jrv,
  keyboard: () => isv,
  linkPress: () => Hrv,
  listNavigation: () => nsv,
  missing: () => dsv,
  none: () => Lrv,
  outsidePress: () => Urv,
  pointer: () => rsv,
  scrub: () => asv,
  siblingOpen: () => csv,
  swipe: () => msv,
  trackPress: () => qrv,
  triggerFocus: () => Brv,
  triggerHover: () => Frv,
  triggerPress: () => Orv,
  wheel: () => osv,
  windowResize: () => fsv
});
var Lrv,
  Orv,
  Frv,
  Brv,
  Urv,
  jrv,
  $rv,
  Hrv,
  Wrv,
  Grv,
  qrv,
  zrv,
  Vrv,
  Krv,
  Yrv,
  Xrv,
  Qrv,
  Zrv,
  Jrv,
  esv,
  tsv,
  nsv,
  isv,
  rsv,
  ssv,
  osv,
  asv,
  lsv,
  csv,
  usv,
  dsv,
  hsv,
  psv,
  msv,
  fsv,
  Orw = L({
    "reason-parts.mjs"() {
      E(), Lrv = "none", Orv = "trigger-press", Frv = "trigger-hover", Brv = "trigger-focus", Urv = "outside-press", jrv = "item-press", $rv = "close-press", Hrv = "link-press", Wrv = "clear-press", Grv = "chip-remove-press", qrv = "track-press", zrv = "increment-press", Vrv = "decrement-press", Krv = "input-change", Yrv = "input-clear", Xrv = "input-blur", Qrv = "input-paste", Zrv = "input-press", Jrv = "focus-out", esv = "escape-key", tsv = "close-watcher", nsv = "list-navigation", isv = "keyboard", rsv = "pointer", ssv = "drag", osv = "wheel", asv = "scrub", lsv = "cancel-open", csv = "sibling-open", usv = "disabled", dsv = "missing", hsv = "initial", psv = "imperative-action", msv = "swipe", fsv = "window-resize";
    }
  }),
  sce = L({
    "reasons.mjs"() {
      E(), Orw();
    }
  });
function QG(t, e, n, i) {
  let r = !1,
    s = !1;
  const o = i ?? Jie;
  return {
    reason: t,
    event: e ?? new Event("base-ui"),
    cancel() {
      r = !0;
    },
    allowPropagation() {
      s = !0;
    },
    get isCanceled() {
      return r;
    },
    get isPropagationAllowed() {
      return s;
    },
    trigger: n,
    ...o
  };
}
var RBe = L({
  "createBaseUIEventDetails.mjs"() {
    E(), Nye();
  }
});
function MR(t, e, n, i) {
  return t.addEventListener(e, n, i), () => {
    t.removeEventListener(e, n, i);
  };
}
var iJt = L({
  "addEventListener.mjs"() {
    E();
  }
});
function Lut(...t) {
  return () => {
    for (let e = 0; e < t.length; e += 1) {
      const n = t[e];
      n && n();
    }
  };
}
var _5i = L({
  "mergeCleanups.mjs"() {
    E();
  }
});
function WIs(t, e, n, i) {
  const r = EKe(gsv).current;
  return Brw(r, t, e, n, i) && vsv(r, [t, e, n, i]), r.callback;
}
function Frw(t) {
  const e = EKe(gsv).current;
  return Urw(e, t) && vsv(e, t), e.callback;
}
function gsv() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function Brw(t, e, n, i, r) {
  return t.refs[0] !== e || t.refs[1] !== n || t.refs[2] !== i || t.refs[3] !== r;
}
function Urw(t, e) {
  return t.refs.length !== e.length || t.refs.some((n, i) => n !== e[i]);
}
function vsv(t, e) {
  if (t.refs = e, e.every(n => n == null)) {
    t.callback = null;
    return;
  }
  t.callback = n => {
    if (t.cleanup && (t.cleanup(), t.cleanup = null), n != null) {
      const i = Array(e.length).fill(null);
      for (let r = 0; r < e.length; r += 1) {
        const s = e[r];
        if (s != null) switch (typeof s) {
          case "function":
            {
              const o = s(n);
              typeof o == "function" && (i[r] = o);
              break;
            }
          case "object":
            {
              s.current = n;
              break;
            }
          default:
        }
      }
      t.cleanup = () => {
        for (let r = 0; r < e.length; r += 1) {
          const s = e[r];
          if (s != null) switch (typeof s) {
            case "function":
              {
                const o = i[r];
                typeof o == "function" ? o() : s(null);
                break;
              }
            case "object":
              {
                s.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
var _sv = L({
  "useMergedRefs.mjs"() {
    E(), Aut();
  }
});
function Oye(t) {
  const e = EKe(jrw, t).current;
  return e.next = t, sw(e.effect), e;
}
function jrw(t) {
  const e = {
    current: t,
    next: t,
    effect: () => {
      e.current = e.next;
    }
  };
  return e;
}
var vGl = L({
  "useValueAsRef.mjs"() {
    "use client";

    E(), QV(), Aut();
  }
});
import * as $rw from "./react-runtime/react/esm-index-production.js";
var nOn,
  _Gl = L({
    "safeReact.mjs"() {
      E(), nOn = {
        ...$rw
      };
    }
  });
function lx(t) {
  const e = EKe(Hrw).current;
  return e.next = t, bsv(e.effect), e.trampoline;
}
function Hrw() {
  const t = {
    next: void 0,
    callback: Wrw,
    trampoline: (...e) => t.callback?.(...e),
    effect: () => {
      t.callback = t.next;
    }
  };
  return t;
}
function Wrw() {
  if (process.env.NODE_ENV !== "production") throw new Error("Base UI: Cannot call an event handler while rendering.");
}
var GIs,
  bsv,
  oce = L({
    "useStableCallback.mjs"() {
      "use client";

      E(), _Gl(), Aut(), GIs = nOn.useInsertionEffect, bsv = GIs && GIs !== nOn.useLayoutEffect ? GIs : t => t();
    }
  });
function b5i() {
  const t = EKe(xKe.create).current;
  return QWl(t.disposeEffect), t;
}
var y5i,
  bGl,
  ysv,
  S5i,
  xKe,
  Out = L({
    "useAnimationFrame.mjs"() {
      "use client";

      E(), Aut(), ZWl(), y5i = null, bGl = globalThis.requestAnimationFrame, ysv = class {
        callbacks = [];
        callbacksCount = 0;
        nextId = 1;
        startId = 1;
        isScheduled = !1;
        tick = t => {
          this.isScheduled = !1;
          const e = this.callbacks,
            n = this.callbacksCount;
          if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let i = 0; i < e.length; i += 1) e[i]?.(t);
        };
        request(t) {
          const e = this.nextId;
          this.nextId += 1, this.callbacks.push(t), this.callbacksCount += 1;
          const n = process.env.NODE_ENV !== "production" && bGl !== requestAnimationFrame && (bGl = requestAnimationFrame, !0);
          return (!this.isScheduled || n) && (requestAnimationFrame(this.tick), this.isScheduled = !0), e;
        }
        cancel(t) {
          const e = t - this.startId;
          e < 0 || e >= this.callbacks.length || this.callbacks[e] !== null && (this.callbacks[e] = null, this.callbacksCount -= 1);
        }
      }, S5i = new ysv(), xKe = class Uhy {
        static create() {
          return new Uhy();
        }
        static request(e) {
          return S5i.request(e);
        }
        static cancel(e) {
          return S5i.cancel(e);
        }
        currentId = y5i;
        request(e) {
          this.cancel(), this.currentId = S5i.request(() => {
            this.currentId = y5i, e();
          });
        }
        cancel = () => {
          this.currentId !== y5i && (S5i.cancel(this.currentId), this.currentId = y5i);
        };
        disposeEffect = () => this.cancel;
      };
    }
  });
function f5(t) {
  return t?.ownerDocument || document;
}
var QTe = L({
    "owner.mjs"() {
      E(), bU();
    }
  }),
  yGl,
  Ssv,
  Grw,
  qrw = L({
    "visuallyHidden.mjs"() {
      E(), yGl = {
        clipPath: "inset(50%)",
        overflow: "hidden",
        whiteSpace: "nowrap",
        border: 0,
        padding: 0,
        width: 1,
        height: 1,
        margin: -1
      }, Ssv = {
        ...yGl,
        position: "fixed",
        top: 0,
        left: 0
      }, Grw = {
        ...yGl,
        position: "absolute"
      };
    }
  });
import * as ksv from "./react-runtime/react/esm-index-production.js";
import { jsx as zrw } from "./react-runtime/react/esm-jsx-runtime-production.js";
var gRt,
  SGl = L({
    "FocusGuard.mjs"() {
      "use client";

      E(), QV(), nJt(), qrw(), gRt = ksv.forwardRef(function (e, n) {
        const [i, r] = ksv.useState();
        return sw(() => {
          TDe.screenReader.voiceOver && TDe.engine.webkit && r("button");
        }, []), zrw("span", {
          ...e,
          ref: n,
          style: Ssv,
          "aria-hidden": i ? void 0 : !0,
          ...{
            tabIndex: 0,
            role: i
          },
          "data-base-ui-focus-guard": ""
        });
      }), process.env.NODE_ENV !== "production" && (gRt.displayName = "FocusGuard");
    }
  });
function wsv(t, e, n) {
  return AKe(t, rJt(e, n));
}
function vRt(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function ZTe(t) {
  return t.split("-")[0];
}
function Fut(t) {
  return t.split("-")[1];
}
function kGl(t) {
  return t === "x" ? "y" : "x";
}