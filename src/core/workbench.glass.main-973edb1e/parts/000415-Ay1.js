function Ay1(t) {
  const {
      focusableWhenDisabled: e,
      disabled: n,
      composite: i = !1,
      tabIndex: r = 0,
      isNativeButton: s
    } = t,
    o = i && e !== !1,
    a = i && e === !1;
  return {
    props: xy1.useMemo(() => {
      const c = {
        onKeyDown(u) {
          n && e && u.key !== "Tab" && u.preventDefault();
        }
      };
      return i || (c.tabIndex = r, !s && n && (c.tabIndex = e ? r : -1)), (s && (e || o) || !s && n) && (c["aria-disabled"] = n), s && (!e || a) && (c.disabled = n), c;
    }, [i, n, e, o, a, s, r])
  };
}
var Ry1 = L({
  "useFocusableWhenDisabled.js"() {
    E();
  }
});
function e0(t) {
  return t?.ownerDocument || document;
}
var H8 = L({
  "owner.js"() {
    E();
  }
});
function tUt(t, e, {
  detail: n = 0
} = {}) {
  t.dispatchEvent(new (_P(t).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: n,
    shiftKey: e.shiftKey,
    ctrlKey: e.ctrlKey,
    altKey: e.altKey,
    metaKey: e.metaKey
  }));
}
var jui = L({
  "dispatchClickWithModifiers.js"() {
    E(), tC();
  }
});
import * as $Mr from "./react-runtime/react/esm-index-production.js";
function Nz(t = {}) {
  const {
      disabled: e = !1,
      focusableWhenDisabled: n,
      tabIndex: i = 0,
      native: r = !0,
      composite: s
    } = t,
    o = $Mr.useRef(null),
    a = UMr(!0),
    l = s ?? a !== void 0,
    {
      props: c
    } = Ay1({
      focusableWhenDisabled: n,
      disabled: e,
      composite: l,
      tabIndex: i,
      isNativeButton: r
    });
  process.env.NODE_ENV !== "production" && $Mr.useEffect(() => {
    if (!o.current) return;
    const p = HMr(o.current);
    if (r) {
      if (!p) {
        const f = HHe.captureOwnerStack?.() || "";
        gSt(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${f}`);
      }
    } else if (p) {
      const f = HHe.captureOwnerStack?.() || "";
      gSt(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${f}`);
    }
  }, [r]);
  const u = $Mr.useCallback(() => {
    const p = o.current;
    HMr(p) && l && e && c.disabled === void 0 && p.disabled && (p.disabled = !1);
  }, [e, c.disabled, l]);
  Ru(u, [u]);
  const d = $Mr.useCallback((p = {}) => {
      const {
        onClick: f,
        onMouseDown: g,
        onKeyUp: _,
        onKeyDown: b,
        onPointerDown: y,
        ...S
      } = p;
      return zj({
        onClick(k) {
          if (e) {
            k.preventDefault();
            return;
          }
          f?.(k);
        },
        onMouseDown(k) {
          e || g?.(k);
        },
        onKeyDown(k) {
          if (e || (wMr(k), b?.(k), k.baseUIHandlerPrevented)) return;
          const w = k.target === k.currentTarget,
            T = k.currentTarget,
            I = HMr(T),
            A = !r && Py1(T),
            P = w && (r ? I : !A),
            M = k.key === "Enter",
            N = k.key === " ",
            O = T.getAttribute("role"),
            U = O?.startsWith("menuitem") || O === "option" || O === "gridcell";
          if (w && l && N) {
            if (k.defaultPrevented && U) return;
            k.preventDefault(), (!r || I) && (k.preventBaseUIHandler(), tUt(T, k));
            return;
          }
          if (!P || r || !N && !M) {
            w && A && N && k.preventDefault();
            return;
          }
          k.defaultPrevented || (k.preventDefault(), M && (k.preventBaseUIHandler(), tUt(T, k)));
        },
        onKeyUp(k) {
          if (!e) {
            if (wMr(k), _?.(k), k.target === k.currentTarget && r && l && HMr(k.currentTarget) && k.key === " ") {
              k.preventDefault();
              return;
            }
            k.baseUIHandlerPrevented || k.target === k.currentTarget && !r && !l && !k.defaultPrevented && k.key === " " && (k.preventBaseUIHandler(), tUt(k.currentTarget, k));
          }
        },
        onPointerDown(k) {
          if (e) {
            k.preventDefault();
            return;
          }
          y?.(k);
        }
      }, r ? {
        type: "button"
      } : {
        role: "button"
      }, c, S);
    }, [e, c, l, r]),
    h = Uc(p => {
      o.current = p, u();
    });
  return {
    getButtonProps: d,
    buttonRef: h
  };
}
function HMr(t) {
  return MC(t) && t.tagName === "BUTTON";
}
function Py1(t) {
  return MC(t) && t.tagName === "A" && !!t.href;
}
var Lz = L({
  "useButton.js"() {
    E(), tC(), L1(), BMr(), fyn(), Kv(), Uui(), Ry1(), jui(), xoe();
  }
});
import * as My1 from "./react-runtime/react/esm-index-production.js";
var gyn,
  WMr = L({
    "Button.js"() {
      E(), Lz(), Nm(), gyn = My1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            disabled: s = !1,
            focusableWhenDisabled: o = !1,
            nativeButton: a = !0,
            style: l,
            ...c
          } = e,
          {
            getButtonProps: u,
            buttonRef: d
          } = Nz({
            disabled: s,
            focusableWhenDisabled: o,
            native: a
          });
        return Dm("button", e, {
          state: {
            disabled: s
          },
          ref: [n, d],
          props: [c, u]
        });
      }), process.env.NODE_ENV !== "production" && (gyn.displayName = "Button");
    }
  });
function Igh(t) {
  return t !== void 0 && Object.hasOwn(wia, t);
}
function xgh(t) {
  return Dy1(t) && t !== "tertiary";
}
function Dy1(t) {
  return t !== void 0 && (Mgh.has(t) || Igh(t));
}
function Sia(t) {
  return t !== void 0 && Dgh.has(t);
}
function Ny1(t) {
  return t !== void 0 && Ngh.has(t);
}
function $ui(t) {
  if (t !== void 0) return Igh(t) ? wia[t] : t;
}
var kia,
  Agh,
  wia,
  Rgh,
  Ly1,
  Pgh,
  Mgh,
  Dgh,
  Ngh,
  Hui,
  vyn = L({
    "control-tone.js"() {
      "use strict";

      E(), kia = ["secondary", "tertiary", "accent", "monochrome", "success", "warning", "danger"], Agh = ["accent", "monochrome", "success", "danger", "warning"], wia = {
        plan: "warning",
        "git-added": "success",
        "git-modified": "warning",
        "git-removed": "danger"
      }, Rgh = [...kia, "plan", "git-added", "git-modified", "git-removed"], Ly1 = Rgh.filter(t => t !== "tertiary"), Pgh = ["accent", "success", "warning", "danger"], Mgh = new Set(kia), Dgh = new Set(Agh), Ngh = new Set(Pgh), Hui = "accent";
    }
  });
function Oy1(t) {
  return Fgh.has(t);
}
function Fy1(t) {
  return Bgh.has(t);
}
function Cia(t, e) {
  const n = t === "secondary" && e !== void 0 && !Ny1(e);
  return {
    applyControlTone: t !== "secondary" || n,
    applyFilledColors: Oy1(t) && !n,
    applyNonFilledBackground: Fy1(t) || n
  };
}
var Lgh,
  Ogh,
  Fgh,
  Bgh,
  Tia = L({
    "button-variant-membership.js"() {
      "use strict";

      E(), vyn(), Lgh = ["primary", "secondary", "media"], Ogh = ["outline", "ghost", "text"], Fgh = new Set(Lgh), Bgh = new Set(Ogh);
    }
  }),
  GMr,
  Eia,
  Ugh,
  Iia = L({
    "control-tone.stylex.js"() {
      "use strict";

      E(), GMr = {
        foreground: {
          "--ui-button-fg": "ui-1h31wig ui-qalphj ui-alrmhx ui-1e1xjh9 ui-1eont2s ui-qygd40 ui-1ucl2ju ui-111ni6s ui-3id928 ui-wqjwyh ui-v6bjuk ui-17og37h ui-1mruliz ui-10ch5e ui-1xnt5ni ui-bcxwum",
          "--ui-button-fg-hover": "ui-ve8a38 ui-572mpw ui-vp5bk3 ui-16shgaf ui-mjj3su ui-1v3oqsu ui-2ngaw7 ui-28dmf3",
          $$css: !0
        }
      }, Eia = {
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
      }, Ugh = {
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
  MRe,
  xia = L({
    "filled-button.stylex.js"() {
      "use strict";

      E(), MRe = {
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
function qMr(t) {
  return t !== void 0 && $gh.has(t);
}
var nUt,
  jgh,
  $gh,
  Aia,
  Ria,
  Pia = L({
    "non-filled-button.stylex.js"() {
      "use strict";

      E(), nUt = {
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
      }, jgh = ["accent", "success", "warning", "danger"], $gh = new Set(jgh), Aia = {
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
      }, Ria = {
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
  Mia,
  Hgh = L({
    "control-icon-size.js"() {
      "use strict";

      E(), Mia = {
        sm: "sm",
        md: "sm",
        lg: "base",
        xl: "lg"
      };
    }
  });
function By1(t) {
  const e = t.currentTarget;
  t.key === " " && e instanceof HTMLAnchorElement && e.href !== "" && t.preventBaseUIHandler();
}
function zMr(t) {
  return e => {
    t?.(e), By1(e);
  };
}
var Wgh = L({
    "link-space-key.js"() {
      "use strict";

      E();
    }
  }),
  Dia,
  Ggh,
  qgh,
  DRe,
  zgh = L({
    "button-layout.stylex.js"() {
      "use strict";

      E(), $8(), Dia = {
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
      }, Ggh = {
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
      }, qgh = {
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
      }, DRe = {
        content: Dia.content,
        pill: Dia.pill,
        size: Ggh,
        pillSize: qgh,
        typography: {
          sm: LW.root,
          md: LW.root,
          lg: LW.root,
          xl: RMr.root
        }
      };
    }
  }),
  Wui,
  VMr = L({
    "native-pressable.stylex.js"() {
      "use strict";

      E(), Wui = {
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
  Vgh,
  KMr,
  Nia = L({
    "button-root-base.stylex.js"() {
      "use strict";

      E(), VMr(), Vgh = {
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
      }, KMr = {
        root: [Vgh.root, Wui.root]
      };
    }
  }),
  H6e,
  YMr = L({
    "control-radius.stylex.js"() {
      "use strict";

      E(), H6e = {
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
  NRe,
  Gui = L({
    "control-size.stylex.js"() {
      "use strict";

      E(), NRe = {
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
  _yn,
  Lia,
  LRe,
  Uy1 = L({
    "Button.stylex.js"() {
      "use strict";

      E(), zgh(), Nia(), YMr(), Gui(), $8(), _yn = {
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
      }, Lia = {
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
      }, LRe = {
        root: [KMr.root, DRe.content, _yn.markdownHover, _yn.primaryWeight],
        fontSmoothing: cit.root,
        align: {
          center: null,
          left: _yn.alignLeft
        },
        fullWidth: _yn.fullWidth,
        frame: {
          container: null,
          content: _yn.frameContent
        },
        shape: {
          rounded: null,
          pill: DRe.pill
        },
        size: {
          sm: [NRe.sm, H6e.sm, DRe.size.sm],
          md: [NRe.md, H6e.md, DRe.size.md],
          lg: [NRe.lg, H6e.lg, DRe.size.lg],
          xl: [NRe.xl, H6e.xl, DRe.size.xl]
        },
        pillSize: DRe.pillSize,
        typography: DRe.typography,
        labelGroup: Lia.labelGroup,
        kbs: [j8.root, Lia.kbs]
      };
    }
  });
function Kgh({
  rounded: t,
  variant: e,
  enforcedRounded: n
}) {
  return t !== void 0 ? t : e === "text" ? !1 : n === !0;
}
var XMr,
  Ygh,
  Oia = L({
    "Button.types.js"() {
      "use strict";

      E(), XMr = "md", Ygh = "secondary";
    }
  });
import { jsx as QMr, jsxs as Xgh, Fragment as jy1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $y1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qgh(t, e) {
  if (t == null) return null;
  const n = typeof t == "string" ? {
    name: t
  } : t;
  return QMr($t, {
    "aria-hidden": "true",
    modifier: n.modifier,
    name: n.name,
    size: e,
    variant: n.variant
  });
}
function Fn(t) {
  const e = $y1(130);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I;
  e[0] !== t ? ({
    variant: I,
    tone: w,
    size: y,
    rounded: b,
    frame: k,
    align: n,
    fullWidth: u,
    disabled: c,
    children: a,
    leadingIcon: h,
    trailingIcon: T,
    kbs: d,
    pressed: g,
    className: l,
    style: S,
    rootStyle: _,
    "aria-expanded": r,
    "aria-pressed": s,
    "aria-busy": i,
    onKeyDown: p,
    onKeyUp: f,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22]);
  const A = k === void 0 ? "container" : k,
    P = $6e(),
    M = I ?? P?.buttonVariant ?? Ygh,
    N = y ?? P?.buttonSize ?? XMr;
  let O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re;
  if (e[23] !== n || e[24] !== i || e[25] !== r || e[26] !== s || e[27] !== o || e[28] !== a || e[29] !== l || e[30] !== c || e[31] !== P?.buttonFullWidth || e[32] !== P?.buttonIconSize || e[33] !== P?.buttonPrimaryTone || e[34] !== P?.buttonRootStyle || e[35] !== P?.buttonRounded || e[36] !== P?.buttonTone || e[37] !== P?.disabled || e[38] !== A || e[39] !== u || e[40] !== d || e[41] !== h || e[42] !== p || e[43] !== f || e[44] !== g || e[45] !== _ || e[46] !== b || e[47] !== N || e[48] !== w || e[49] !== T || e[50] !== M) {
    G = Kgh({
      enforcedRounded: P?.buttonRounded,
      rounded: b,
      variant: M
    }), H = u ?? P?.buttonFullWidth ?? !1, j = c ?? P?.disabled;
    const be = w ?? (M === "primary" ? P?.buttonPrimaryTone ?? P?.buttonTone : M === "ghost" ? P?.buttonTone : void 0);
    $ = $ui(be ?? (M === "primary" ? Hui : void 0)), W = P?.buttonIconSize ?? Mia[N], z = o["data-pressed"];
    const ge = Cia(M, $);
    K = yn(LRe.root, LRe.fontSmoothing, MRe.appearance, ge.applyControlTone && GMr.foreground, ge.applyControlTone && $ !== void 0 && Eia[$], ge.applyFilledColors && MRe.colors, ge.applyNonFilledBackground && nUt.background, (M === "outline" || M === "ghost") && qMr($) && Aia[$], M === "outline" && nUt.outline, M === "outline" && qMr($) && Ria[$], M === "media" && MRe.media, g === !0 && MRe.engaged, LRe.size[N], LRe.typography[N], LRe.align[n ?? "center"], H && LRe.fullWidth, G && LRe.shape.pill, G && LRe.pillSize[N], LRe.frame[A], P?.buttonRootStyle, _, Zgh);
    let _e;
    e[67] !== W || e[68] !== h ? (_e = Qgh(h, W), e[67] = W, e[68] = h, e[69] = _e) : _e = e[69];
    const Ee = _e;
    let ye;
    e[70] !== W || e[71] !== T ? (ye = Qgh(T, W), e[70] = W, e[71] = T, e[72] = ye) : ye = e[72];
    const Te = ye;
    if (U = a, d != null) {
      let Ce, De, Re, Me, Fe, we, $e;
      if (e[73] !== a || e[74] !== Ee || e[75] !== Te) {
        const Ue = yn(LRe.labelGroup);
        Ce = yn(LRe.kbs), Re = pi("ui-button__label-group", Ue.className), Me = Ue.style, Fe = Ee, we = a, $e = Te, De = pi("ui-button__kbs", Ce.className), e[73] = a, e[74] = Ee, e[75] = Te, e[76] = Ce, e[77] = De, e[78] = Re, e[79] = Me, e[80] = Fe, e[81] = we, e[82] = $e;
      } else Ce = e[76], De = e[77], Re = e[78], Me = e[79], Fe = e[80], we = e[81], $e = e[82];
      let Le;
      e[83] !== d || e[84] !== Ce.style || e[85] !== De ? (Le = QMr("span", {
        className: De,
        style: Ce.style,
        children: d
      }), e[83] = d, e[84] = Ce.style, e[85] = De, e[86] = Le) : Le = e[86];
      let qe;
      e[87] !== Re || e[88] !== Me || e[89] !== Fe || e[90] !== we || e[91] !== $e || e[92] !== Le ? (qe = Xgh("span", {
        className: Re,
        style: Me,
        children: [Fe, we, $e, Le]
      }), e[87] = Re, e[88] = Me, e[89] = Fe, e[90] = we, e[91] = $e, e[92] = Le, e[93] = qe) : qe = e[93], U = qe;
    } else if (Ee != null || Te != null) {
      let Ce;
      e[94] !== a || e[95] !== Ee || e[96] !== Te ? (Ce = Xgh(jy1, {
        children: [Ee, a, Te]
      }), e[94] = a, e[95] = Ee, e[96] = Te, e[97] = Ce) : Ce = e[97], U = Ce;
    }
    O = gyn, Y = o, e[98] !== p ? (Q = zMr(p), e[98] = p, e[99] = Q) : Q = e[99], e[100] !== f ? (X = zMr(f), e[100] = f, e[101] = X) : X = e[101], ee = i, te = r, ie = r === void 0 && g !== void 0 ? g : s, re = pi("ui-button", K.className, l), e[23] = n, e[24] = i, e[25] = r, e[26] = s, e[27] = o, e[28] = a, e[29] = l, e[30] = c, e[31] = P?.buttonFullWidth, e[32] = P?.buttonIconSize, e[33] = P?.buttonPrimaryTone, e[34] = P?.buttonRootStyle, e[35] = P?.buttonRounded, e[36] = P?.buttonTone, e[37] = P?.disabled, e[38] = A, e[39] = u, e[40] = d, e[41] = h, e[42] = p, e[43] = f, e[44] = g, e[45] = _, e[46] = b, e[47] = N, e[48] = w, e[49] = T, e[50] = M, e[51] = O, e[52] = U, e[53] = j, e[54] = $, e[55] = H, e[56] = W, e[57] = z, e[58] = K, e[59] = G, e[60] = Y, e[61] = Q, e[62] = X, e[63] = ee, e[64] = te, e[65] = ie, e[66] = re;
  } else O = e[51], U = e[52], j = e[53], $ = e[54], H = e[55], W = e[56], z = e[57], K = e[58], G = e[59], Y = e[60], Q = e[61], X = e[62], ee = e[63], te = e[64], ie = e[65], re = e[66];
  let se;
  e[102] !== K.style || e[103] !== S ? (se = {
    ...K.style,
    ...S
  }, e[102] = K.style, e[103] = S, e[104] = se) : se = e[104];
  const oe = G || void 0,
    le = A !== "container" ? A : void 0,
    ce = n === "left" ? n : void 0,
    ae = H || void 0,
    de = g !== void 0 ? String(g) : z,
    ue = i === !0 || i === "true" ? "" : void 0,
    pe = A === "container" ? "" : void 0;
  let me;
  e[105] !== U || e[106] !== W ? (me = QMr(yw, {
    iconSize: W,
    children: U
  }), e[105] = U, e[106] = W, e[107] = me) : me = e[107];
  let fe;
  return e[108] !== O || e[109] !== j || e[110] !== $ || e[111] !== N || e[112] !== oe || e[113] !== le || e[114] !== ce || e[115] !== ae || e[116] !== de || e[117] !== ue || e[118] !== pe || e[119] !== me || e[120] !== Y || e[121] !== Q || e[122] !== X || e[123] !== ee || e[124] !== te || e[125] !== ie || e[126] !== re || e[127] !== se || e[128] !== M ? (fe = QMr(O, {
    ...Y,
    onKeyDown: Q,
    onKeyUp: X,
    "aria-busy": ee,
    "aria-expanded": te,
    "aria-pressed": ie,
    className: re,
    style: se,
    "data-variant": M,
    "data-size": N,
    "data-rounded": oe,
    "data-frame": le,
    "data-tone": $,
    "data-align": ce,
    "data-full-width": ae,
    "data-pressed": de,
    "data-busy": ue,
    "data-padded-label": pe,
    disabled: j,
    children: me
  }), e[108] = O, e[109] = j, e[110] = $, e[111] = N, e[112] = oe, e[113] = le, e[114] = ce, e[115] = ae, e[116] = de, e[117] = ue, e[118] = pe, e[119] = me, e[120] = Y, e[121] = Q, e[122] = X, e[123] = ee, e[124] = te, e[125] = ie, e[126] = re, e[127] = se, e[128] = M, e[129] = fe) : fe = e[129], fe;
}
var Zgh,
  Sw = L({
    "Button.js"() {
      "use strict";

      E(), Za(), Tia(), Iia(), xia(), Pia(), rv(), Hgh(), vyn(), Wgh(), Uy1(), Oia(), xd(), uR(), WMr(), Zgh = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      };
    }
  });
import { jsx as lne, Fragment as Fia, jsxs as iUt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bia } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ZMr, useEffect as Jgh, useRef as Hy1 } from "./react-runtime/react/esm-index-production.js";
function evh(t) {
  const e = Bia(9),
    {
      desktop: n,
      mobile: i
    } = t;
  if (i === void 0) {
    let a;
    return e[0] !== n ? (a = lne(Fia, {
      children: n
    }), e[0] = n, e[1] = a) : a = e[1], a;
  }
  let r;
  e[2] !== n ? (r = lne("span", {
    className: "ui-1s85apg ui-1a9x84j",
    children: n
  }), e[2] = n, e[3] = r) : r = e[3];
  let s;
  e[4] !== i ? (s = lne("span", {
    className: "ui-t0psk2 ui-a41o0o",
    children: i
  }), e[4] = i, e[5] = s) : s = e[5];
  let o;
  return e[6] !== r || e[7] !== s ? (o = iUt(Fia, {
    children: [r, s]
  }), e[6] = r, e[7] = s, e[8] = o) : o = e[8], o;
}
function Uia(t, e) {
  return e === void 0 ? t : new URL(t, e).toString();
}
function Wy1() {
  const t = Bia(2),
    [e, n] = ZMr(Gy1);
  let i, r;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
    if (typeof window.matchMedia != "function") return;
    const s = window.matchMedia("(prefers-reduced-motion: reduce)"),
      o = () => n(s.matches);
    return s.addEventListener("change", o), () => s.removeEventListener("change", o);
  }, r = [], t[0] = i, t[1] = r) : (i = t[0], r = t[1]), Jgh(i, r), e;
}
function Gy1() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function tvh(t) {
  const e = Bia(49),
    {
      contentOverlay: n,
      cta: i,
      ctaHref: r,
      ctaLabel: s,
      isCtaLoading: o,
      mediaBaseUrl: a,
      onGetStarted: l
    } = t,
    c = s === void 0 ? "Get Started" : s,
    u = o === void 0 ? !1 : o,
    [d, h] = ZMr(0),
    [p, f] = ZMr(null),
    [g, _] = ZMr(zy1);
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = [], e[0] = b) : b = e[0];
  const y = Hy1(b),
    S = Wy1(),
    k = byn[d] ?? byn[0];
  let w;
  e[1] !== d ? (w = te => {
    te !== d && (f(d), h(te));
  }, e[1] = d, e[2] = w) : w = e[2];
  const T = w;
  let I, A;
  e[3] !== d || e[4] !== p || e[5] !== S ? (I = () => {
    if (!S) {
      for (const [te, ie] of y.current.entries()) if (ie !== null) if (te === d) {
        ie.currentTime = 0;
        const re = ie.play();
        re !== void 0 && re.catch(qy1);
      } else ie.pause(), te !== p && (ie.currentTime = 0);
    }
  }, A = [d, p, S], e[3] = d, e[4] = p, e[5] = S, e[6] = I, e[7] = A) : (I = e[6], A = e[7]), Jgh(I, A);
  let P;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (P = lne($t, {
    name: "arrow-right",
    size: 14,
    "aria-hidden": !0
  }), e[8] = P) : P = e[8];
  let M;
  e[9] !== c ? (M = iUt(Fia, {
    children: [c, P]
  }), e[9] = c, e[10] = M) : M = e[10];
  const N = M;
  let O;
  e[11] !== k.poster || e[12] !== a ? (O = Uia(k.poster, a), e[11] = k.poster, e[12] = a, e[13] = O) : O = e[13];
  const U = S ? `${k.title} demo` : "",
    j = S ? void 0 : !0;
  let $;
  e[14] !== U || e[15] !== j || e[16] !== O ? ($ = lne("img", {
    src: O,
    alt: U,
    "aria-hidden": j,
    className: "ui-10l6tqk ui-10a8y8t ui-h8yej3 ui-5yr21d ui-dj266r ui-penygq ui-l1xv1r ui-1ustvz4 ui-1c071of ui-1l7qgb0 ui-yyilfv"
  }), e[14] = U, e[15] = j, e[16] = O, e[17] = $) : $ = e[17];
  let H;
  e[18] !== d || e[19] !== a || e[20] !== p || e[21] !== g || e[22] !== S || e[23] !== T ? (H = S ? null : byn.map((te, ie) => {
    const re = ie === d,
      se = re && g.has(te.id) || ie === p;
    return lne("video", {
      ref: oe => {
        y.current[ie] = oe;
      },
      src: Uia(te.src, a),
      poster: Uia(te.poster, a),
      muted: !0,
      playsInline: !0,
      preload: "auto",
      onCanPlay: () => _(oe => oe.has(te.id) ? oe : new Set(oe).add(te.id)),
      onEnded: () => {
        ie === d && T((ie + 1) % byn.length);
      },
      "aria-label": `${te.title} demo`,
      "aria-hidden": re ? void 0 : !0,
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
      }[!!se << 2 | !!re << 1 | (ie === p) << 0]
    }, te.id);
  }), e[18] = d, e[19] = a, e[20] = p, e[21] = g, e[22] = S, e[23] = T, e[24] = H) : H = e[24];
  let W;
  e[25] !== $ || e[26] !== H ? (W = iUt("div", {
    className: "ui-1n2onr6 ui-h8yej3 ui-16wnqx6 ui-wdu8hf ui-t7dq6l ui-cvffhe ui-2lwn1j ui-b3r6kr ui-59yu97 ui-so031l ui-u1s6oc ui-1q0q8m5 ui-17fyfba ui-gfja2r ui-31icev ui-32b0ac ui-141kqco",
    children: [$, H]
  }), e[25] = $, e[26] = H, e[27] = W) : W = e[27];
  let z;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (z = lne("h3", {
    ...yn(via.root, tDr.title),
    children: "Ship better code, faster"
  }), e[28] = z) : z = e[28];
  let K;
  e[29] !== d || e[30] !== T ? (K = byn.map((te, ie) => {
    const re = ie === d;
    return iUt("button", {
      type: "button",
      "aria-pressed": re,
      onClick: () => T(ie),
      ...{
        0: {
          className: "ui-jyslct ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-1oot3zn ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-13ly8rp ui-1yxiud8 ui-1969ofx ui-1xlntvz ui-yab65l ui-1im4jc4 ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-qd5s71 ui-9kvfbb"
        },
        1: {
          className: "ui-jyslct ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-1oot3zn ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-13ly8rp ui-1yxiud8 ui-1969ofx ui-1xlntvz ui-yab65l ui-1im4jc4 ui-1heor9g ui-1ypdohk ui-ln7xf2 ui-dpxx8g ui-qd5s71 ui-9kvfbb ui-flfp0o"
        }
      }[!!re << 0],
      children: [lne(vgh, {
        icon: te.icon,
        size: "md",
        accentColor: Aoe["--cursor-icon-green-primary"],
        backgroundColor: Aoe["--cursor-bg-green-secondary"]
      }), iUt("span", {
        className: "ui-euugli",
        children: [lne("span", {
          className: "ui-1lliihq ui-1wd3ewq ui-11wthnw ui-20ajya ui-1ja60sm ui-uxw1ft ui-r549rw ui-b3r6kr ui-liy1x8 ui-lyipyv ui-xsx2zk",
          children: lne(evh, {
            desktop: te.title,
            mobile: te.mobileTitle
          })
        }), lne("span", {
          className: "ui-1lliihq ui-4b2ntj ui-11wthnw ui-1ja60sm ui-uxw1ft ui-r549rw ui-b3r6kr ui-liy1x8 ui-lyipyv ui-xsx2zk",
          children: lne(evh, {
            desktop: te.description,
            mobile: te.mobileDescription
          })
        })]
      })]
    }, te.id);
  }), e[29] = d, e[30] = T, e[31] = K) : K = e[31];
  let G;
  e[32] !== K ? (G = lne("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-11twubx",
    children: K
  }), e[32] = K, e[33] = G) : G = e[33];
  let Y;
  e[34] !== i || e[35] !== N || e[36] !== r || e[37] !== u || e[38] !== l ? (Y = i !== void 0 ? i : r !== void 0 ? lne(Fn, {
    tone: "monochrome",
    nativeButton: !1,
    render: lne("a", {
      href: r
    }),
    rootStyle: tDr.ctaFullWidth,
    rounded: !0,
    size: "lg",
    variant: "primary",
    children: N
  }) : lne(Fn, {
    tone: "monochrome",
    disabled: u,
    onClick: l,
    rootStyle: tDr.ctaFullWidth,
    rounded: !0,
    size: "lg",
    variant: "primary",
    children: N
  }), e[34] = i, e[35] = N, e[36] = r, e[37] = u, e[38] = l, e[39] = Y) : Y = e[39];
  let Q;
  e[40] !== Y ? (Q = lne("div", {
    className: "ui-yab65l ui-1yxiud8",
    children: Y
  }), e[40] = Y, e[41] = Q) : Q = e[41];
  let X;
  e[42] !== n || e[43] !== G || e[44] !== Q ? (X = iUt("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-l56j7k ui-1jlwbde ui-kqs7zo ui-1buc1yo ui-1jkygx ui-191n10a ui-1l37tef ui-1o7kk3e ui-1sc4d5s",
    children: [n, z, G, Q]
  }), e[42] = n, e[43] = G, e[44] = Q, e[45] = X) : X = e[45];
  let ee;
  return e[46] !== W || e[47] !== X ? (ee = iUt("div", {
    "data-component": "managed-agents-get-started-banner",
    className: "ui-rvj5dj ui-h8yej3 ui-b3r6kr ui-1pkpdue ui-f1vpex ui-cxb6k5 ui-1mkdm3x ui-1um9e8z",
    children: [W, X]
  }), e[46] = W, e[47] = X, e[48] = ee) : ee = e[48], ee;
}
function qy1() {}
function zy1() {
  return new Set();
}