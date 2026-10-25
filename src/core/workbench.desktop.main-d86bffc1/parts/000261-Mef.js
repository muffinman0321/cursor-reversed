function Mef(e) {
  const {
      focusableWhenDisabled: t,
      disabled: n,
      composite: i = !1,
      tabIndex: r = 0,
      isNativeButton: s
    } = e,
    o = i && t !== !1,
    a = i && t === !1;
  return {
    props: Ref.useMemo(() => {
      const l = {
        onKeyDown(u) {
          n && t && u.key !== "Tab" && u.preventDefault();
        }
      };
      return i || (l.tabIndex = r, !s && n && (l.tabIndex = t ? r : -1)), (s && (t || o) || !s && n) && (l["aria-disabled"] = n), s && (!t || a) && (l.disabled = n), l;
    }, [i, n, t, o, a, s, r])
  };
}
var Def = W({
  "useFocusableWhenDisabled.js"() {
    I();
  }
});
function $k(e) {
  return e?.ownerDocument || document;
}
var O6 = W({
  "owner.js"() {
    I();
  }
});
function l6t(e, t, {
  detail: n = 0
} = {}) {
  e.dispatchEvent(new (kA(e).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: n,
    shiftKey: t.shiftKey,
    ctrlKey: t.ctrlKey,
    altKey: t.altKey,
    metaKey: t.metaKey
  }));
}
var aIi = W({
  "dispatchClickWithModifiers.js"() {
    I(), Uw();
  }
});
import * as cIi from "./react-runtime/react/esm-index-production.js";
function D$(e = {}) {
  const {
      disabled: t = !1,
      focusableWhenDisabled: n,
      tabIndex: i = 0,
      native: r = !0,
      composite: s
    } = e,
    o = cIi.useRef(null),
    a = sIi(!0),
    c = s ?? a !== void 0,
    {
      props: l
    } = Mef({
      focusableWhenDisabled: n,
      disabled: t,
      composite: c,
      tabIndex: i,
      isNativeButton: r
    });
  process.env.NODE_ENV !== "production" && cIi.useEffect(() => {
    if (!o.current) return;
    const g = lIi(o.current);
    if (r) {
      if (!g) {
        const f = hDe.captureOwnerStack?.() || "";
        tZe(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${f}`);
      }
    } else if (g) {
      const f = hDe.captureOwnerStack?.() || "";
      tZe(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${f}`);
    }
  }, [r]);
  const u = cIi.useCallback(() => {
    const g = o.current;
    lIi(g) && c && t && l.disabled === void 0 && g.disabled && (g.disabled = !1);
  }, [t, l.disabled, c]);
  Bl(u, [u]);
  const h = cIi.useCallback((g = {}) => {
      const {
        onClick: f,
        onMouseDown: v,
        onKeyUp: b,
        onKeyDown: y,
        onPointerDown: w,
        ...E
      } = g;
      return QU({
        onClick(x) {
          if (t) {
            x.preventDefault();
            return;
          }
          f?.(x);
        },
        onMouseDown(x) {
          t || v?.(x);
        },
        onKeyDown(x) {
          if (t || (VEi(x), y?.(x), x.baseUIHandlerPrevented)) return;
          const A = x.target === x.currentTarget,
            M = x.currentTarget,
            D = lIi(M),
            L = !r && Pef(M),
            O = A && (r ? D : !L),
            F = x.key === "Enter",
            H = x.key === " ",
            B = M.getAttribute("role"),
            G = B?.startsWith("menuitem") || B === "option" || B === "gridcell";
          if (A && c && H) {
            if (x.defaultPrevented && G) return;
            x.preventDefault(), (!r || D) && (x.preventBaseUIHandler(), l6t(M, x));
            return;
          }
          if (!O || r || !H && !F) {
            A && L && H && x.preventDefault();
            return;
          }
          x.defaultPrevented || (x.preventDefault(), F && (x.preventBaseUIHandler(), l6t(M, x)));
        },
        onKeyUp(x) {
          if (!t) {
            if (VEi(x), b?.(x), x.target === x.currentTarget && r && c && lIi(x.currentTarget) && x.key === " ") {
              x.preventDefault();
              return;
            }
            x.baseUIHandlerPrevented || x.target === x.currentTarget && !r && !c && !x.defaultPrevented && x.key === " " && (x.preventBaseUIHandler(), l6t(x.currentTarget, x));
          }
        },
        onPointerDown(x) {
          if (t) {
            x.preventDefault();
            return;
          }
          w?.(x);
        }
      }, r ? {
        type: "button"
      } : {
        role: "button"
      }, l, E);
    }, [t, l, c, r]),
    p = Dl(g => {
      o.current = g, u();
    });
  return {
    getButtonProps: h,
    buttonRef: p
  };
}
function lIi(e) {
  return Uk(e) && e.tagName === "BUTTON";
}
function Pef(e) {
  return Uk(e) && e.tagName === "A" && !!e.href;
}
var P$ = W({
  "useButton.js"() {
    I(), Uw(), ay(), rIi(), c6t(), of(), oCn(), Def(), aIi(), Ase();
  }
});
import * as Lef from "./react-runtime/react/esm-index-production.js";
var u6t,
  uIi = W({
    "Button.js"() {
      I(), P$(), mp(), u6t = Lef.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            disabled: s = !1,
            focusableWhenDisabled: o = !1,
            nativeButton: a = !0,
            style: c,
            ...l
          } = t,
          {
            getButtonProps: u,
            buttonRef: h
          } = D$({
            disabled: s,
            focusableWhenDisabled: o,
            native: a
          });
        return pp("button", t, {
          state: {
            disabled: s
          },
          ref: [n, h],
          props: [l, u]
        });
      }), process.env.NODE_ENV !== "production" && (u6t.displayName = "Button");
    }
  });
function Nef(e) {
  return e !== void 0 && Object.hasOwn(pfs, e);
}
function Oef(e) {
  return e !== void 0 && lhl.has(e);
}
function Fef(e) {
  return e !== void 0 && uhl.has(e);
}
function aCn(e) {
  if (e !== void 0) return Nef(e) ? pfs[e] : e;
}
var hfs,
  ohl,
  pfs,
  ahl,
  Bef,
  chl,
  Uef,
  lhl,
  uhl,
  cCn,
  lCn = W({
    "control-tone.js"() {
      "use strict";

      I(), hfs = ["secondary", "tertiary", "accent", "monochrome", "success", "warning", "danger"], ohl = ["accent", "monochrome", "success", "danger", "warning"], pfs = {
        plan: "warning",
        "git-added": "success",
        "git-modified": "warning",
        "git-removed": "danger"
      }, ahl = [...hfs, "plan", "git-added", "git-modified", "git-removed"], Bef = ahl.filter(e => e !== "tertiary"), chl = ["accent", "success", "warning", "danger"], Uef = new Set(hfs), lhl = new Set(ohl), uhl = new Set(chl), cCn = "accent";
    }
  });
function $ef(e) {
  return phl.has(e);
}
function Hef(e) {
  return mhl.has(e);
}
function mfs(e, t) {
  const n = e === "secondary" && t !== void 0 && !Fef(t);
  return {
    applyControlTone: e !== "secondary" || n,
    applyFilledColors: $ef(e) && !n,
    applyNonFilledBackground: Hef(e) || n
  };
}
var dhl,
  hhl,
  phl,
  mhl,
  gfs = W({
    "button-variant-membership.js"() {
      "use strict";

      I(), lCn(), dhl = ["primary", "secondary", "media"], hhl = ["outline", "ghost", "text"], phl = new Set(dhl), mhl = new Set(hhl);
    }
  }),
  dIi,
  ffs,
  ghl,
  vfs = W({
    "control-tone.stylex.js"() {
      "use strict";

      I(), dIi = {
        foreground: {
          "--ui-button-fg": "ui-1h31wig ui-qalphj ui-alrmhx ui-1e1xjh9 ui-1eont2s ui-qygd40 ui-1ucl2ju ui-111ni6s ui-3id928 ui-wqjwyh ui-v6bjuk ui-17og37h ui-1mruliz ui-10ch5e ui-1xnt5ni ui-bcxwum",
          "--ui-button-fg-hover": "ui-ve8a38 ui-572mpw ui-vp5bk3 ui-16shgaf ui-mjj3su ui-1v3oqsu ui-2ngaw7 ui-28dmf3",
          $$css: !0
        }
      }, ffs = {
        secondary: {
          "--ui-button-fg": "ui-1j8p2m6",
          "--ui-button-fg-hover": "ui-e6ovir",
          $$css: !0
        },
        tertiary: {
          "--ui-button-fg": "ui-1fwx157",
          "--ui-button-fg-hover": "ui-111fdx3",
          $$css: !0
        },
        accent: {
          "--ui-button-fg": "ui-1f79f0m",
          "--ui-button-fg-hover": "ui-1sd9hjt",
          $$css: !0
        },
        monochrome: {
          "--ui-button-fg": "ui-4zyimg",
          "--ui-button-fg-hover": "ui-l1tqj1",
          $$css: !0
        },
        success: {
          "--ui-button-fg": "ui-1091cms",
          "--ui-button-fg-hover": "ui-qejad5",
          $$css: !0
        },
        warning: {
          "--ui-button-fg": "ui-90x234",
          "--ui-button-fg-hover": "ui-v3sia6",
          $$css: !0
        },
        danger: {
          "--ui-button-fg": "ui-1jtauhq",
          "--ui-button-fg-hover": "ui-1iqdewe",
          $$css: !0
        }
      }, ghl = {
        secondary: {
          "--ui-button-fg": "ui-zinbld",
          "--ui-button-fg-hover": "ui-l1tqj1",
          $$css: !0
        },
        tertiary: {
          "--ui-button-fg": "ui-1mn641q",
          "--ui-button-fg-hover": "ui-17wn194",
          $$css: !0
        }
      };
    }
  }),
  jve,
  _fs = W({
    "filled-button.stylex.js"() {
      "use strict";

      I(), jve = {
        appearance: {
          "--ui-button-bg-disabled": "ui-t2ps8i ui-1siydi6 ui-9mchb4 ui-b3sabi",
          "--ui-button-fg-disabled": "ui-lxpv47 ui-1wzq4de",
          kWkggS: "ui-elcf9h ui-g74ub2 ui-4vc931 ui-1twq3x9 ui-mzrycd",
          kMwMTN: "ui-gl2jp8 ui-qfdz8i ui-zik83n ui-7mi40u",
          kKMj4B: "ui-e1kniv ui-fq1cfh",
          kSiTet: "ui-1x77wit",
          k1ekBW: "ui-fvdr79",
          kIyJzY: "ui-2krxs4 ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        press: {
          k3aq6I: "ui-3oybdh ui-e60hhf ui-1v3nhsv",
          k3nNDw: "ui-1g0ag68",
          $$css: !0
        },
        engaged: {
          kWkggS: "ui-1x1890e ui-mzrycd",
          kMwMTN: "ui-8ech78 ui-7mi40u",
          $$css: !0
        },
        media: {
          kSiTet: "ui-1szrgyu",
          k6WDB: "ui-1hvsj6t",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-1aml6k",
          $$css: !0
        },
        colors: {
          "--ui-button-bg": "ui-afdq1a ui-125v35v ui-1olvpfz ui-oa62de ui-1chhnie ui-302ab4 ui-18o3eha ui-1qs2zoo ui-1g9fn2x ui-10rfvjz ui-18ab9qp",
          "--ui-button-bg-hover": "ui-13v2mu8 ui-yt64w ui-e9ir63 ui-onvtd7 ui-1k8s92z ui-1kvkcw9 ui-43o616 ui-cs87t5 ui-197nqx8 ui-uudzfn ui-uontnf",
          "--ui-button-bg-active": "ui-1f1zgjn ui-1nsurhp ui-11xudch ui-1f8rfv1 ui-ggai1r",
          "--ui-button-fg": "ui-18rr0f6 ui-cdmvwo ui-1oum4wa ui-1yrx47c ui-1s3xcaz ui-2424zi ui-rwu1v7 ui-9sccad ui-hcepst ui-wvzk2y ui-gftpnt ui-pzfz8q",
          "--ui-button-fg-hover": "ui-ve8a38 ui-lidx4s ui-f1csfx ui-10swf5o ui-2fu0p3",
          "--ui-button-label-shadow": "ui-107xv6h ui-1fgkyrd ui-uxtdke ui-1lpoe4m ui-1mh6czn",
          $$css: !0
        }
      };
    }
  });
function hIi(e) {
  return e !== void 0 && vhl.has(e);
}
var Fvt,
  fhl,
  vhl,
  bfs,
  yfs,
  Sfs = W({
    "non-filled-button.stylex.js"() {
      "use strict";

      I(), Fvt = {
        background: {
          "--ui-button-bg": "ui-1gwrc9l ui-302ab4 ui-1luhpj5 ui-14iu9ww",
          "--ui-button-bg-hover": "ui-s16ggv ui-1kvkcw9 ui-hqa6pe ui-e032zu",
          $$css: !0
        },
        outline: {
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-13747pv ui-wm9d6",
          $$css: !0
        }
      }, fhl = ["accent", "success", "warning", "danger"], vhl = new Set(fhl), bfs = {
        accent: {
          "--ui-button-bg-hover": "ui-2qxk4j",
          $$css: !0
        },
        success: {
          "--ui-button-bg-hover": "ui-11h7f69",
          $$css: !0
        },
        warning: {
          "--ui-button-bg-hover": "ui-1donwlf",
          $$css: !0
        },
        danger: {
          "--ui-button-bg-hover": "ui-x6ealz",
          $$css: !0
        }
      }, yfs = {
        accent: {
          kVAM5u: "ui-5r2jki ui-wm9d6",
          $$css: !0
        },
        success: {
          kVAM5u: "ui-1gvt79p ui-wm9d6",
          $$css: !0
        },
        warning: {
          kVAM5u: "ui-1cucnr7 ui-wm9d6",
          $$css: !0
        },
        danger: {
          kVAM5u: "ui-105evjg ui-wm9d6",
          $$css: !0
        }
      };
    }
  }),
  kfs,
  _hl = W({
    "control-icon-size.js"() {
      "use strict";

      I(), kfs = {
        sm: "sm",
        md: "sm",
        lg: "base",
        xl: "lg"
      };
    }
  });
function Wef(e) {
  const t = e.currentTarget;
  e.key === " " && t instanceof HTMLAnchorElement && t.href !== "" && e.preventBaseUIHandler();
}
function pIi(e) {
  return t => {
    e?.(t), Wef(t);
  };
}
var bhl = W({
    "link-space-key.js"() {
      "use strict";

      I();
    }
  }),
  wfs,
  yhl,
  Shl,
  Vve,
  khl = W({
    "button-layout.stylex.js"() {
      "use strict";

      I(), cG(), wfs = {
        content: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kOIVth: "ui-pkkfsy",
          k63SB2: "ui-20ajya",
          khDVqt: "ui-uxw1ft",
          kfSwDN: "ui-87ps6o",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        },
        pill: {
          kaIpWk: "ui-1i4c3av",
          kOIVth: "ui-11twubx",
          $$css: !0
        }
      }, yhl = {
        sm: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        },
        md: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-22095l",
          $$css: !0
        },
        lg: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1fg0g13",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1tajz9i",
          $$css: !0
        },
        xl: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-t1q3vd",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-8fiw5y",
          $$css: !0
        }
      }, Shl = {
        sm: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-22095l",
          $$css: !0
        },
        md: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1fg0g13",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1tajz9i",
          $$css: !0
        },
        lg: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-t1q3vd",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-8fiw5y",
          $$css: !0
        },
        xl: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1n9uuka",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-cssynl",
          $$css: !0
        }
      }, Vve = {
        content: wfs.content,
        pill: wfs.pill,
        size: yhl,
        pillSize: Shl,
        typography: {
          sm: qY.root,
          md: qY.root,
          lg: qY.root,
          xl: ZEi.root
        }
      };
    }
  }),
  uCn,
  mIi = W({
    "native-pressable.stylex.js"() {
      "use strict";

      I(), uCn = {
        root: {
          kFalU9: "ui-ggy1nq",
          kSiTet: "ui-1szrgyu",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          $$css: !0
        }
      };
    }
  }),
  whl,
  gIi,
  Cfs = W({
    "button-root-base.stylex.js"() {
      "use strict";

      I(), mIi(), whl = {
        root: {
          kB7OPa: "ui-9f619",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-9r1u3d",
          kkrTdU: "ui-1ypdohk ui-1j1ks5o",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-67bb7w ui-7gqb9v",
          $$css: !0
        }
      }, gIi = {
        root: [whl.root, uCn.root]
      };
    }
  }),
  T0e,
  fIi = W({
    "control-radius.stylex.js"() {
      "use strict";

      I(), T0e = {
        sm: {
          kaIpWk: "ui-1e1y6u3",
          $$css: !0
        },
        md: {
          kaIpWk: "ui-1043rbw",
          $$css: !0
        },
        lg: {
          kaIpWk: "ui-1m7fhj7",
          $$css: !0
        },
        xl: {
          kaIpWk: "ui-1q4ynmn",
          $$css: !0
        }
      };
    }
  }),
  qve,
  dCn = W({
    "control-size.stylex.js"() {
      "use strict";

      I(), qve = {
        sm: {
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        md: {
          kZKoxP: "ui-1e94bgo",
          $$css: !0
        },
        lg: {
          kZKoxP: "ui-170hpbr",
          $$css: !0
        },
        xl: {
          kZKoxP: "ui-t8t6p",
          $$css: !0
        }
      };
    }
  }),
  d6t,
  Tfs,
  zve,
  Gef = W({
    "Button.stylex.js"() {
      "use strict";

      I(), khl(), Cfs(), fIi(), dCn(), cG(), d6t = {
        markdownHover: {
          "--ui-md-state-color": "ui-1w18epr",
          $$css: !0
        },
        primaryWeight: {
          k63SB2: "ui-20ajya ui-1uv0z76",
          $$css: !0
        },
        alignLeft: {
          kjj79g: "ui-1nhvcw1",
          $$css: !0
        },
        fullWidth: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        frameContent: {
          kZCmMZ: "ui-1c1uobl",
          kwRFfy: "ui-yri2b",
          $$css: !0
        }
      }, Tfs = {
        labelGroup: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        kbs: {
          kmuXW: "ui-2lah0s",
          kMv6JI: "ui-y1aii3",
          k63SB2: "ui-20ajya",
          kSiTet: "ui-byyjgo ui-s6mkfk",
          k33iCy: "ui-1go34h7",
          $$css: !0
        }
      }, zve = {
        root: [gIi.root, Vve.content, d6t.markdownHover, d6t.primaryWeight],
        fontSmoothing: a6t.root,
        align: {
          center: null,
          left: d6t.alignLeft
        },
        fullWidth: d6t.fullWidth,
        frame: {
          container: null,
          content: d6t.frameContent
        },
        shape: {
          rounded: null,
          pill: Vve.pill
        },
        size: {
          sm: [qve.sm, T0e.sm, Vve.size.sm],
          md: [qve.md, T0e.md, Vve.size.md],
          lg: [qve.lg, T0e.lg, Vve.size.lg],
          xl: [qve.xl, T0e.xl, Vve.size.xl]
        },
        pillSize: Vve.pillSize,
        typography: Vve.typography,
        labelGroup: Tfs.labelGroup,
        kbs: [zV.root, Tfs.kbs]
      };
    }
  });
function Chl({
  rounded: e,
  variant: t,
  enforcedRounded: n
}) {
  return e !== void 0 ? e : t === "text" ? !1 : n === !0;
}
var Efs,
  Thl,
  Ehl = W({
    "Button.types.js"() {
      "use strict";

      I(), Efs = "md", Thl = "secondary";
    }
  });
import { jsx as vIi, jsxs as Ihl, Fragment as jef } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vef } from "./react-runtime/react/esm-compiler-runtime-production.js";
function xhl(e, t) {
  if (e == null) return null;
  const n = typeof e == "string" ? {
    name: e
  } : e;
  return vIi(ki, {
    "aria-hidden": "true",
    modifier: n.modifier,
    name: n.name,
    size: t,
    variant: n.variant
  });
}
function Sr(e) {
  const t = Vef(130);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D;
  t[0] !== e ? ({
    variant: D,
    tone: A,
    size: w,
    rounded: y,
    frame: x,
    align: n,
    fullWidth: u,
    disabled: l,
    children: a,
    leadingIcon: p,
    trailingIcon: M,
    kbs: h,
    pressed: v,
    className: c,
    style: E,
    rootStyle: b,
    "aria-expanded": r,
    "aria-pressed": s,
    "aria-busy": i,
    onKeyDown: g,
    onKeyUp: f,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22]);
  const L = x === void 0 ? "container" : x,
    O = uDe(),
    F = D ?? O?.buttonVariant ?? Thl,
    H = w ?? O?.buttonSize ?? Efs;
  let B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le;
  if (t[23] !== n || t[24] !== i || t[25] !== r || t[26] !== s || t[27] !== o || t[28] !== a || t[29] !== c || t[30] !== l || t[31] !== O?.buttonFullWidth || t[32] !== O?.buttonIconSize || t[33] !== O?.buttonPrimaryTone || t[34] !== O?.buttonRootStyle || t[35] !== O?.buttonRounded || t[36] !== O?.buttonTone || t[37] !== O?.disabled || t[38] !== L || t[39] !== u || t[40] !== h || t[41] !== p || t[42] !== g || t[43] !== f || t[44] !== v || t[45] !== b || t[46] !== y || t[47] !== H || t[48] !== A || t[49] !== M || t[50] !== F) {
    K = Chl({
      enforcedRounded: O?.buttonRounded,
      rounded: y,
      variant: F
    }), z = u ?? O?.buttonFullWidth ?? !1, j = l ?? O?.disabled;
    const Ke = A ?? (F === "primary" ? O?.buttonPrimaryTone ?? O?.buttonTone : F === "ghost" ? O?.buttonTone : void 0);
    q = aCn(Ke ?? (F === "primary" ? cCn : void 0)), Y = O?.buttonIconSize ?? kfs[H], Z = o["data-pressed"];
    const qe = mfs(F, q);
    X = Pn(zve.root, zve.fontSmoothing, jve.appearance, qe.applyControlTone && dIi.foreground, qe.applyControlTone && q !== void 0 && ffs[q], qe.applyFilledColors && jve.colors, qe.applyNonFilledBackground && Fvt.background, (F === "outline" || F === "ghost") && hIi(q) && bfs[q], F === "outline" && Fvt.outline, F === "outline" && hIi(q) && yfs[q], F === "media" && jve.media, v === !0 && jve.engaged, zve.size[H], zve.typography[H], zve.align[n ?? "center"], z && zve.fullWidth, K && zve.shape.pill, K && zve.pillSize[H], zve.frame[L], O?.buttonRootStyle, b, Ahl);
    let je;
    t[67] !== Y || t[68] !== p ? (je = xhl(p, Y), t[67] = Y, t[68] = p, t[69] = je) : je = t[69];
    const it = je;
    let Ge;
    t[70] !== Y || t[71] !== M ? (Ge = xhl(M, Y), t[70] = Y, t[71] = M, t[72] = Ge) : Ge = t[72];
    const Xe = Ge;
    if (G = a, h != null) {
      let Be, dt, et, Qe, lt, xe, rt;
      if (t[73] !== a || t[74] !== it || t[75] !== Xe) {
        const at = Pn(zve.labelGroup);
        Be = Pn(zve.kbs), et = ri("ui-button__label-group", at.className), Qe = at.style, lt = it, xe = a, rt = Xe, dt = ri("ui-button__kbs", Be.className), t[73] = a, t[74] = it, t[75] = Xe, t[76] = Be, t[77] = dt, t[78] = et, t[79] = Qe, t[80] = lt, t[81] = xe, t[82] = rt;
      } else Be = t[76], dt = t[77], et = t[78], Qe = t[79], lt = t[80], xe = t[81], rt = t[82];
      let Ue;
      t[83] !== h || t[84] !== Be.style || t[85] !== dt ? (Ue = vIi("span", {
        className: dt,
        style: Be.style,
        children: h
      }), t[83] = h, t[84] = Be.style, t[85] = dt, t[86] = Ue) : Ue = t[86];
      let mt;
      t[87] !== et || t[88] !== Qe || t[89] !== lt || t[90] !== xe || t[91] !== rt || t[92] !== Ue ? (mt = Ihl("span", {
        className: et,
        style: Qe,
        children: [lt, xe, rt, Ue]
      }), t[87] = et, t[88] = Qe, t[89] = lt, t[90] = xe, t[91] = rt, t[92] = Ue, t[93] = mt) : mt = t[93], G = mt;
    } else if (it != null || Xe != null) {
      let Be;
      t[94] !== a || t[95] !== it || t[96] !== Xe ? (Be = Ihl(jef, {
        children: [it, a, Xe]
      }), t[94] = a, t[95] = it, t[96] = Xe, t[97] = Be) : Be = t[97], G = Be;
    }
    B = u6t, Q = o, t[98] !== g ? (te = pIi(g), t[98] = g, t[99] = te) : te = t[99], t[100] !== f ? (ee = pIi(f), t[100] = f, t[101] = ee) : ee = t[101], ne = i, oe = r, ce = r === void 0 && v !== void 0 ? v : s, le = ri("ui-button", X.className, c), t[23] = n, t[24] = i, t[25] = r, t[26] = s, t[27] = o, t[28] = a, t[29] = c, t[30] = l, t[31] = O?.buttonFullWidth, t[32] = O?.buttonIconSize, t[33] = O?.buttonPrimaryTone, t[34] = O?.buttonRootStyle, t[35] = O?.buttonRounded, t[36] = O?.buttonTone, t[37] = O?.disabled, t[38] = L, t[39] = u, t[40] = h, t[41] = p, t[42] = g, t[43] = f, t[44] = v, t[45] = b, t[46] = y, t[47] = H, t[48] = A, t[49] = M, t[50] = F, t[51] = B, t[52] = G, t[53] = j, t[54] = q, t[55] = z, t[56] = Y, t[57] = Z, t[58] = X, t[59] = K, t[60] = Q, t[61] = te, t[62] = ee, t[63] = ne, t[64] = oe, t[65] = ce, t[66] = le;
  } else B = t[51], G = t[52], j = t[53], q = t[54], z = t[55], Y = t[56], Z = t[57], X = t[58], K = t[59], Q = t[60], te = t[61], ee = t[62], ne = t[63], oe = t[64], ce = t[65], le = t[66];
  let ue;
  t[102] !== X.style || t[103] !== E ? (ue = {
    ...X.style,
    ...E
  }, t[102] = X.style, t[103] = E, t[104] = ue) : ue = t[104];
  const de = K || void 0,
    pe = L !== "container" ? L : void 0,
    fe = n === "left" ? n : void 0,
    me = z || void 0,
    Ce = v !== void 0 ? String(v) : Z,
    ye = i === !0 || i === "true" ? "" : void 0,
    ke = L === "container" ? "" : void 0;
  let Re;
  t[105] !== G || t[106] !== Y ? (Re = vIi(LI, {
    iconSize: Y,
    children: G
  }), t[105] = G, t[106] = Y, t[107] = Re) : Re = t[107];
  let Ne;
  return t[108] !== B || t[109] !== j || t[110] !== q || t[111] !== H || t[112] !== de || t[113] !== pe || t[114] !== fe || t[115] !== me || t[116] !== Ce || t[117] !== ye || t[118] !== ke || t[119] !== Re || t[120] !== Q || t[121] !== te || t[122] !== ee || t[123] !== ne || t[124] !== oe || t[125] !== ce || t[126] !== le || t[127] !== ue || t[128] !== F ? (Ne = vIi(B, {
    ...Q,
    onKeyDown: te,
    onKeyUp: ee,
    "aria-busy": ne,
    "aria-expanded": oe,
    "aria-pressed": ce,
    className: le,
    style: ue,
    "data-variant": F,
    "data-size": H,
    "data-rounded": de,
    "data-frame": pe,
    "data-tone": q,
    "data-align": fe,
    "data-full-width": me,
    "data-pressed": Ce,
    "data-busy": ye,
    "data-padded-label": ke,
    disabled: j,
    children: Re
  }), t[108] = B, t[109] = j, t[110] = q, t[111] = H, t[112] = de, t[113] = pe, t[114] = fe, t[115] = me, t[116] = Ce, t[117] = ye, t[118] = ke, t[119] = Re, t[120] = Q, t[121] = te, t[122] = ee, t[123] = ne, t[124] = oe, t[125] = ce, t[126] = le, t[127] = ue, t[128] = F, t[129] = Ne) : Ne = t[129], Ne;
}
var Ahl,
  pw = W({
    "Button.js"() {
      "use strict";

      I(), Ac(), gfs(), vfs(), _fs(), Sfs(), Tf(), _hl(), lCn(), bhl(), Gef(), Ehl(), ip(), xM(), uIi(), Ahl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      };
    }
  });
import { jsx as KV, Fragment as Ifs, jsxs as Bvt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xfs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _Ii, useEffect as Rhl, useRef as qef } from "./react-runtime/react/esm-index-production.js";
function Mhl(e) {
  const t = xfs(9),
    {
      desktop: n,
      mobile: i
    } = e;
  if (i === void 0) {
    let a;
    return t[0] !== n ? (a = KV(Ifs, {
      children: n
    }), t[0] = n, t[1] = a) : a = t[1], a;
  }
  let r;
  t[2] !== n ? (r = KV("span", {
    className: "ui-1s85apg ui-1a9x84j",
    children: n
  }), t[2] = n, t[3] = r) : r = t[3];
  let s;
  t[4] !== i ? (s = KV("span", {
    className: "ui-t0psk2 ui-a41o0o",
    children: i
  }), t[4] = i, t[5] = s) : s = t[5];
  let o;
  return t[6] !== r || t[7] !== s ? (o = Bvt(Ifs, {
    children: [r, s]
  }), t[6] = r, t[7] = s, t[8] = o) : o = t[8], o;
}
function Afs(e, t) {
  return t === void 0 ? e : new URL(e, t).toString();
}
function zef() {
  const e = xfs(2),
    [t, n] = _Ii(Kef);
  let i, r;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    if (typeof window.matchMedia != "function") return;
    const s = window.matchMedia("(prefers-reduced-motion: reduce)"),
      o = () => n(s.matches);
    return s.addEventListener("change", o), () => s.removeEventListener("change", o);
  }, r = [], e[0] = i, e[1] = r) : (i = e[0], r = e[1]), Rhl(i, r), t;
}
function Kef() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Yef(e) {
  const t = xfs(49),
    {
      contentOverlay: n,
      cta: i,
      ctaHref: r,
      ctaLabel: s,
      isCtaLoading: o,
      mediaBaseUrl: a,
      onGetStarted: c
    } = e,
    l = s === void 0 ? "Get Started" : s,
    u = o === void 0 ? !1 : o,
    [h, p] = _Ii(0),
    [g, f] = _Ii(null),
    [v, b] = _Ii(Zef);
  let y;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (y = [], t[0] = y) : y = t[0];
  const w = qef(y),
    E = zef(),
    x = h6t[h] ?? h6t[0];
  let A;
  t[1] !== h ? (A = oe => {
    oe !== h && (f(h), p(oe));
  }, t[1] = h, t[2] = A) : A = t[2];
  const M = A;
  let D, L;
  t[3] !== h || t[4] !== g || t[5] !== E ? (D = () => {
    if (!E) {
      for (const [oe, ce] of w.current.entries()) if (ce !== null) if (oe === h) {
        ce.currentTime = 0;
        const le = ce.play();
        le !== void 0 && le.catch(Xef);
      } else ce.pause(), oe !== g && (ce.currentTime = 0);
    }
  }, L = [h, g, E], t[3] = h, t[4] = g, t[5] = E, t[6] = D, t[7] = L) : (D = t[6], L = t[7]), Rhl(D, L);
  let O;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (O = KV(ki, {
    name: "arrow-right",
    size: 14,
    "aria-hidden": !0
  }), t[8] = O) : O = t[8];
  let F;
  t[9] !== l ? (F = Bvt(Ifs, {
    children: [l, O]
  }), t[9] = l, t[10] = F) : F = t[10];
  const H = F;
  let B;
  t[11] !== x.poster || t[12] !== a ? (B = Afs(x.poster, a), t[11] = x.poster, t[12] = a, t[13] = B) : B = t[13];
  const G = E ? `${x.title} demo` : "",
    j = E ? void 0 : !0;
  let q;
  t[14] !== G || t[15] !== j || t[16] !== B ? (q = KV("img", {
    src: B,
    alt: G,
    "aria-hidden": j,
    className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv"
  }), t[14] = G, t[15] = j, t[16] = B, t[17] = q) : q = t[17];
  let z;
  t[18] !== h || t[19] !== a || t[20] !== g || t[21] !== v || t[22] !== E || t[23] !== M ? (z = E ? null : h6t.map((oe, ce) => {
    const le = ce === h,
      ue = le && v.has(oe.id) || ce === g;
    return KV("video", {
      ref: de => {
        w.current[ce] = de;
      },
      src: Afs(oe.src, a),
      poster: Afs(oe.poster, a),
      muted: !0,
      playsInline: !0,
      preload: "auto",
      onCanPlay: () => b(de => de.has(oe.id) ? de : new Set(de).add(oe.id)),
      onEnded: () => {
        ce === h && M((ce + 1) % h6t.length);
      },
      "aria-label": `${oe.title} demo`,
      "aria-hidden": le ? void 0 : !0,
      ...{
        0: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-g01cxk"
        },
        4: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-1hc1fzr"
        },
        2: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-g01cxk ui-htitgo"
        },
        6: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-1hc1fzr ui-htitgo"
        },
        1: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-g01cxk ui-1vjfegm"
        },
        5: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-1hc1fzr ui-1vjfegm"
        },
        3: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-g01cxk ui-1vjfegm"
        },
        7: {
          className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv ui-19991ni ui-ofcydl ui-wji4o3 ui-1hc1fzr ui-1vjfegm"
        }
      }[!!ue << 2 | !!le << 1 | (ce === g) << 0]
    }, oe.id);
  }), t[18] = h, t[19] = a, t[20] = g, t[21] = v, t[22] = E, t[23] = M, t[24] = z) : z = t[24];
  let Y;
  t[25] !== q || t[26] !== z ? (Y = Bvt("div", {
    className: "ui-1n2onr6 ui-h8yej3 ui-16wnqx6 ui-wdu8hf ui-t7dq6l ui-cvffhe ui-2lwn1j ui-b3r6kr ui-59yu97 ui-so031l ui-u1s6oc ui-1q0q8m5 ui-17fyfba ui-gfja2r ui-31icev ui-32b0ac ui-141kqco",
    children: [q, z]
  }), t[25] = q, t[26] = z, t[27] = Y) : Y = t[27];
  let Z;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (Z = KV("h3", {
    ...Pn(cfs.root, SIi.title),
    children: "Ship better code, faster"
  }), t[28] = Z) : Z = t[28];
  let X;
  t[29] !== h || t[30] !== M ? (X = h6t.map((oe, ce) => {
    const le = ce === h;
    return Bvt("button", {
      type: "button",
      "aria-pressed": le,
      onClick: () => M(ce),
      ...{
        0: {
          className: "ui-jyslct ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-1oot3zn ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-13ly8rp ui-1yxiud8 ui-1969ofx ui-1xlntvz ui-yab65l ui-1im4jc4 ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-qd5s71 ui-9kvfbb"
        },
        1: {
          className: "ui-jyslct ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-1oot3zn ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-13ly8rp ui-1yxiud8 ui-1969ofx ui-1xlntvz ui-yab65l ui-1im4jc4 ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-qd5s71 ui-9kvfbb ui-flfp0o"
        }
      }[!!le << 0],
      children: [KV(Xdl, {
        icon: oe.icon,
        size: "md",
        accentColor: Wve["--cursor-icon-green-primary"],
        backgroundColor: Wve["--cursor-bg-green-secondary"]
      }), Bvt("span", {
        className: "ui-euugli",
        children: [KV("span", {
          className: "ui-1lliihq ui-1wd3ewq ui-11wthnw ui-20ajya ui-1ja60sm ui-uxw1ft ui-r549rw ui-b3r6kr ui-liy1x8 ui-lyipyv ui-xsx2zk",
          children: KV(Mhl, {
            desktop: oe.title,
            mobile: oe.mobileTitle
          })
        }), KV("span", {
          className: "ui-1lliihq ui-4b2ntj ui-11wthnw ui-1ja60sm ui-uxw1ft ui-r549rw ui-b3r6kr ui-liy1x8 ui-lyipyv ui-xsx2zk",
          children: KV(Mhl, {
            desktop: oe.description,
            mobile: oe.mobileDescription
          })
        })]
      })]
    }, oe.id);
  }), t[29] = h, t[30] = M, t[31] = X) : X = t[31];
  let K;
  t[32] !== X ? (K = KV("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-11twubx",
    children: X
  }), t[32] = X, t[33] = K) : K = t[33];
  let Q;
  t[34] !== i || t[35] !== H || t[36] !== r || t[37] !== u || t[38] !== c ? (Q = i !== void 0 ? i : r !== void 0 ? KV(Sr, {
    tone: "monochrome",
    nativeButton: !1,
    render: KV("a", {
      href: r
    }),
    rootStyle: SIi.ctaFullWidth,
    rounded: !0,
    size: "lg",
    variant: "primary",
    children: H
  }) : KV(Sr, {
    tone: "monochrome",
    disabled: u,
    onClick: c,
    rootStyle: SIi.ctaFullWidth,
    rounded: !0,
    size: "lg",
    variant: "primary",
    children: H
  }), t[34] = i, t[35] = H, t[36] = r, t[37] = u, t[38] = c, t[39] = Q) : Q = t[39];
  let te;
  t[40] !== Q ? (te = KV("div", {
    className: "ui-yab65l ui-1yxiud8",
    children: Q
  }), t[40] = Q, t[41] = te) : te = t[41];
  let ee;
  t[42] !== n || t[43] !== K || t[44] !== te ? (ee = Bvt("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-l56j7k ui-1jlwbde ui-kqs7zo ui-1buc1yo ui-1jkygx ui-191n10a ui-1l37tef ui-1o7kk3e ui-1sc4d5s",
    children: [n, Z, K, te]
  }), t[42] = n, t[43] = K, t[44] = te, t[45] = ee) : ee = t[45];
  let ne;
  return t[46] !== Y || t[47] !== ee ? (ne = Bvt("div", {
    "data-component": "managed-agents-get-started-banner",
    className: "ui-rvj5dj ui-h8yej3 ui-b3r6kr ui-1pkpdue ui-f1vpex ui-cxb6k5 ui-1mkdm3x ui-1um9e8z",
    children: [Y, ee]
  }), t[46] = Y, t[47] = ee, t[48] = ne) : ne = t[48], ne;
}
function Xef() {}
function Zef() {
  return new Set();
}