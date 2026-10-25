function AQn(r) {
  if (!(!r || typeof CSSAnimation > "u")) for (const e of r.getAnimations({
    subtree: !0
  })) e instanceof CSSAnimation && TQn.has(e.animationName) && (e.startTime = 0);
}
var TQn,
  nxi = Te({
    "spinnerSync.ts"() {
      "use strict";

      TQn = new Set(["ui-progress-spin", "cursor-icon-spin"]), i(AQn, "syncSpinnerToDocumentTimeline");
    }
  });
function t3(r) {
  const e = Wpi(22),
    {
      iconSize: a,
      iconButtonSize: s,
      iconButtonFrame: l,
      iconButtonVariant: u,
      iconButtonTone: p,
      iconButtonRootStyle: m,
      iconButtonIconStyle: b,
      iconButtonIconSize: g,
      buttonSize: _,
      buttonRootStyle: k,
      buttonVariant: x,
      buttonTone: C,
      buttonPrimaryTone: E,
      buttonIconSize: A,
      buttonRounded: $,
      buttonFullWidth: I,
      menuSize: R,
      disabled: M,
      children: P
    } = r,
    j = uVn(cIe),
    L = a ?? j?.iconSize,
    z = s ?? j?.iconButtonSize,
    B = l ?? j?.iconButtonFrame,
    F = u ?? j?.iconButtonVariant,
    q = p ?? j?.iconButtonTone,
    H = m ?? j?.iconButtonRootStyle,
    Z = b ?? j?.iconButtonIconStyle,
    V = g ?? j?.iconButtonIconSize,
    K = _ ?? j?.buttonSize,
    X = k ?? j?.buttonRootStyle,
    J = x ?? j?.buttonVariant,
    te = C ?? j?.buttonTone,
    ne = E ?? j?.buttonPrimaryTone,
    ie = A ?? j?.buttonIconSize,
    W = $ ?? j?.buttonRounded,
    oe = I ?? j?.buttonFullWidth,
    le = R ?? j?.menuSize,
    Q = M ?? j?.disabled;
  let ce;
  e[0] !== L || e[1] !== X || e[2] !== J || e[3] !== te || e[4] !== ne || e[5] !== ie || e[6] !== W || e[7] !== oe || e[8] !== le || e[9] !== Q || e[10] !== z || e[11] !== B || e[12] !== F || e[13] !== q || e[14] !== H || e[15] !== Z || e[16] !== V || e[17] !== K ? (ce = {
    iconSize: L,
    iconButtonSize: z,
    iconButtonFrame: B,
    iconButtonVariant: F,
    iconButtonTone: q,
    iconButtonRootStyle: H,
    iconButtonIconStyle: Z,
    iconButtonIconSize: V,
    buttonSize: K,
    buttonRootStyle: X,
    buttonVariant: J,
    buttonTone: te,
    buttonPrimaryTone: ne,
    buttonIconSize: ie,
    buttonRounded: W,
    buttonFullWidth: oe,
    menuSize: le,
    disabled: Q
  }, e[0] = L, e[1] = X, e[2] = J, e[3] = te, e[4] = ne, e[5] = ie, e[6] = W, e[7] = oe, e[8] = le, e[9] = Q, e[10] = z, e[11] = B, e[12] = F, e[13] = q, e[14] = H, e[15] = Z, e[16] = V, e[17] = K, e[18] = ce) : ce = e[18];
  const de = ce;
  let pe;
  return e[19] !== P || e[20] !== de ? (pe = Vpi(cIe.Provider, {
    value: de,
    children: P
  }), e[19] = P, e[20] = de, e[21] = pe) : pe = e[21], pe;
}
function rP() {
  return uVn(cIe);
}
var cIe,
  rxi = Te({
    "variant-enforcer.tsx"() {
      "use strict";

      cIe = Hpi(void 0), i(t3, "VariantEnforcer"), i(rP, "useVariantEnforcer");
    }
  }),
  K_ = Te({
    "index.ts"() {
      "use strict";

      rxi();
    }
  }),
  $Qn,
  ixi = Te({
    "icon.types.ts"() {
      "use strict";

      $Qn = "sm";
    }
  }),
  IQn,
  NQn,
  RQn,
  axi = Te({
    "mirrored-icons.ts"() {
      "use strict";

      nIe(), IQn = /(^|-)(left|right)(-|$)/, NQn = new Set(["history", "link-external", "list-bullets", "list-ordered", "quote", "redo", "return"]), RQn = new Set(kme.filter(r => IQn.test(r) || NQn.has(r)));
    }
  });
function MQn(r, e, a) {
  return [Vl.base, TTt(r), PQn(e), jQn(a)];
}
function lIe(r) {
  return typeof r == "string" && !r.startsWith("var(");
}
function TTt(r) {
  if (!lIe(r)) return Vl.noPresetSize;
  switch (r) {
    case "xs":
      return Vl.sizeXs;
    case "sm":
      return Vl.sizeSm;
    case "base":
      return Vl.sizeBase;
    case "lg":
      return Vl.sizeLg;
    case "xl":
      return Vl.sizeXl;
    case "2xl":
      return Vl.size2xl;
  }
}
function PQn(r) {
  switch (r) {
    case "primary":
      return Vl.colorPrimary;
    case "secondary":
      return Vl.colorSecondary;
    case "tertiary":
      return Vl.colorTertiary;
    case "quaternary":
      return Vl.colorQuaternary;
    case "git-added":
      return Vl.colorGitAdded;
    case "git-modified":
      return Vl.colorGitModified;
    case "git-removed":
      return Vl.colorGitRemoved;
    case "git-untracked":
      return Vl.colorGitUntracked;
    case "cyan":
      return Vl.colorCyan;
    case "blue":
      return Vl.colorBlue;
    case "red":
      return Vl.colorRed;
    case "green":
      return Vl.colorGreen;
    case "success":
      return Vl.colorSuccess;
    case "danger":
      return Vl.colorDanger;
    case "yellow":
      return Vl.colorYellow;
    case "magenta":
      return Vl.colorMagenta;
    case "orange":
      return Vl.colorOrange;
    case "purple":
      return Vl.colorPurple;
    case "accent":
      return Vl.colorAccent;
    case "brand":
      return Vl.colorBrand;
    case void 0:
      return Vl.noColor;
  }
}
function jQn(r) {
  switch (r) {
    case "spin":
      return Vl.modifierSpin;
    case "disabled":
      return Vl.modifierDisabled;
    case "hidden":
      return Vl.modifierHidden;
    case void 0:
      return Vl.noModifier;
  }
}
function LQn(r) {
  if (!(typeof r != "string" || r.length === 0)) return `"${r}"`;
}
function Mn(r) {
  const e = Zpi(13),
    {
      name: a,
      modifier: s,
      syncSpin: l,
      variant: u,
      size: p,
      color: m,
      capTrim: b,
      className: g,
      rootStyle: _,
      style: k,
      title: x,
      "aria-label": C,
      "aria-hidden": E,
      ref: A
    } = r,
    $ = l === void 0 ? !0 : l,
    I = u === void 0 ? "outline" : u,
    R = b === void 0 ? !1 : b,
    M = rP();
  let P;
  e[0] !== A || e[1] !== s || e[2] !== $ ? (P = i(J => {
    typeof A == "function" ? A(J) : A && (A.current = J), J && s === "spin" && $ && AQn(J);
  }, "t4"), e[0] = A, e[1] = s, e[2] = $, e[3] = P) : P = e[3];
  const j = P,
    L = p ?? M?.iconSize ?? $Qn,
    z = lIe(L),
    B = Bd() === "rtl" && RQn.has(a);
  eIe(a) || console.warn(`[Icon] "${a}" is not a valid CursorIconName. For VSCode legacy icons, use the Codicon component instead.`);
  const F = LQn(tIe(a, I)),
    q = {
      ...(F ? {
        "--cursor-icon-content": F
      } : {}),
      ...(z ? {} : {
        "--icon-size": typeof L == "number" ? `${L}px` : L
      }),
      ...k
    },
    H = Ne({
      rootClass: "ui-icon",
      stylexStyles: [MQn(L, m, s), B && SQn.root, R && Vl.capTrim, _],
      className: Wr("cursor-icon", g),
      style: q
    }),
    Z = z ? L : void 0,
    V = x ?? C,
    K = E ?? (C ? void 0 : !0);
  let X;
  return e[4] !== H.className || e[5] !== H.style || e[6] !== m || e[7] !== a || e[8] !== j || e[9] !== Z || e[10] !== V || e[11] !== K ? (X = Kpi("i", {
    ref: j,
    className: H.className,
    "data-icon-name": a,
    "data-size": Z,
    "data-color": m,
    style: H.style,
    title: V,
    "aria-hidden": K
  }), e[4] = H.className, e[5] = H.style, e[6] = m, e[7] = a, e[8] = j, e[9] = Z, e[10] = V, e[11] = K, e[12] = X) : X = e[12], X;
}
var Vl,
  DQn = Te({
    "icon.tsx"() {
      "use strict";

      e3(), CQn(), exi(), Li(), td(), nxi(), K_(), ixi(), axi(), Vl = {
        base: {
          kKX8nH: "ui-1j61x8r",
          k63SB2: "ui-etm3q0",
          kGuDYH: "ui-1tachi3",
          kMv6JI: "ui-1qt6sjn",
          kLWn49: "ui-o5v014",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kMwMTN: "ui-1heor9g",
          kzqmXN: "ui-1oai4fc",
          kZKoxP: "ui-higkf7",
          kXLuUW: "ui-xymvpz",
          kMnn75: "ui-krqix3",
          kJwUce: "ui-1403hyl",
          k9WMMc: "ui-2b8uid",
          kP9fke: "ui-6mezaz",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          kfSwDN: "ui-87ps6o",
          kO7zv1: "ui-1winvzj",
          "--icon-size": "ui-1u4itkb",
          "--icon-weight": "ui-1q5xvfy",
          keTefX: "ui-jb5y04",
          k71WvV: "ui-1bxnb1t",
          kQmYQc: "ui-1ehclkv",
          kgeoSG: "ui-1yj7g93",
          $$css: !0
        },
        noPresetSize: {
          $$css: !0
        },
        sizeXs: {
          "--icon-size": "ui-aiyo0p",
          $$css: !0
        },
        sizeSm: {
          "--icon-size": "ui-1u4itkb",
          $$css: !0
        },
        sizeBase: {
          "--icon-size": "ui-xfpx3u",
          $$css: !0
        },
        sizeLg: {
          "--icon-size": "ui-1qxde8p",
          $$css: !0
        },
        sizeXl: {
          "--icon-size": "ui-dyy2ci",
          $$css: !0
        },
        size2xl: {
          "--icon-size": "ui-7lg4th",
          $$css: !0
        },
        noColor: {
          $$css: !0
        },
        colorPrimary: {
          kMwMTN: "ui-1nqczng",
          $$css: !0
        },
        colorSecondary: {
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        colorQuaternary: {
          kMwMTN: "ui-1qh17o",
          $$css: !0
        },
        colorGitAdded: {
          kMwMTN: "ui-15wwr8d",
          $$css: !0
        },
        colorGitModified: {
          kMwMTN: "ui-eedwss",
          $$css: !0
        },
        colorGitRemoved: {
          kMwMTN: "ui-fowoju",
          $$css: !0
        },
        colorGitUntracked: {
          kMwMTN: "ui-1p7vtww",
          $$css: !0
        },
        colorCyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        },
        colorBlue: {
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        colorRed: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        colorGreen: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        colorSuccess: {
          kMwMTN: "ui-i75md2",
          $$css: !0
        },
        colorDanger: {
          kMwMTN: "ui-3pdtkl",
          $$css: !0
        },
        colorYellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        colorMagenta: {
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        colorOrange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        colorPurple: {
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        colorAccent: {
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        colorBrand: {
          kMwMTN: "ui-v3vxec",
          $$css: !0
        },
        noModifier: {
          $$css: !0
        },
        modifierSpin: {
          kKVMdj: "ui-138fvbv",
          k44tkh: "ui-lmf4m6",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        },
        modifierDisabled: {
          kSiTet: "ui-ti2d7y",
          $$css: !0
        },
        modifierHidden: {
          k33iCy: "ui-lshs6z",
          $$css: !0
        },
        capTrim: {
          kQypYc: "ui-13zi6q3",
          $$css: !0
        }
      }, i(MQn, "iconStyleForProps"), i(lIe, "isPresetIconSize"), i(TTt, "sizeStyleForProps"), i(PQn, "colorStyleForProps"), i(jQn, "modifierStyleForProps"), i(LQn, "cursorIconCssContent"), i(Mn, "Icon");
    }
  }),
  Aa = Te({
    "index.ts"() {
      "use strict";

      DQn();
    }
  });
function FQn(r) {
  return r !== void 0 && Object.hasOwn(NTt, r);
}
function OQn(r) {
  return r !== void 0 && UQn.has(r);
}
function $Tt(r) {
  if (r !== void 0) return FQn(r) ? NTt[r] : r;
}
var ITt,
  zQn,
  NTt,
  BQn,
  oxi,
  qQn,
  sxi,
  cxi,
  UQn,
  RTt,
  uIe = Te({
    "control-tone.ts"() {
      "use strict";

      ITt = ["secondary", "tertiary", "accent", "monochrome", "success", "warning", "danger"], zQn = ["accent", "monochrome", "success", "danger", "warning"], NTt = {
        plan: "warning",
        "git-added": "success",
        "git-modified": "warning",
        "git-removed": "danger"
      }, BQn = [...ITt, "plan", "git-added", "git-modified", "git-removed"], oxi = BQn.filter(r => r !== "tertiary"), qQn = ["accent", "success", "warning", "danger"], sxi = new Set(ITt), cxi = new Set(zQn), UQn = new Set(qQn), i(FQn, "isAliasControlTone"), i(OQn, "isSecondaryButtonTone"), i($Tt, "resolveControlTone"), RTt = "accent";
    }
  });
function GQn(r) {
  return ZQn.has(r);
}
function WQn(r) {
  return KQn.has(r);
}
function dIe(r, e) {
  const a = r === "secondary" && e !== void 0 && !OQn(e);
  return {
    applyControlTone: r !== "secondary" || a,
    applyFilledColors: GQn(r) && !a,
    applyNonFilledBackground: WQn(r) || a
  };
}
var HQn,
  VQn,
  ZQn,
  KQn,
  MTt = Te({
    "button-variant-membership.ts"() {
      "use strict";

      uIe(), HQn = ["primary", "secondary", "media"], VQn = ["outline", "ghost", "text"], ZQn = new Set(HQn), KQn = new Set(VQn), i(GQn, "isFilledButtonVariant"), i(WQn, "isNonFilledButtonVariant"), i(dIe, "resolveButtonToneRecipe");
    }
  }),
  O4,
  PTt = Te({
    "filled-button.stylex.ts"() {
      "use strict";

      O4 = {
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
function Ime(r) {
  return r !== void 0 && YQn.has(r);
}
var wB,
  XQn,
  YQn,
  jTt,
  LTt,
  DTt = Te({
    "non-filled-button.stylex.ts"() {
      "use strict";

      wB = {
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
      }, XQn = ["accent", "success", "warning", "danger"], YQn = new Set(XQn), i(Ime, "isColoredControlTone"), jTt = {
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
      }, LTt = {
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
  JQn,
  FTt,
  lxi = Te({
    "row-active-reveal.stylex.ts"() {
      "use strict";

      JQn = {
        rowActive: {
          k1xSpc: "ui-1s85apg ui-i8sxwt ui-14aajud ui-1gue9j1",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, FTt = JQn.rowActive;
    }
  }),
  OTt,
  Fy,
  hw,
  pIe,
  zTt,
  QQn,
  eer,
  wC,
  LY,
  g1 = Te({
    "typography.stylex.ts"() {
      "use strict";

      OTt = {
        root: {
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          kb6lSQ: "ui-t1j8c4",
          $$css: !0
        }
      }, Fy = {
        root: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kb6lSQ: "ui-14s4slr",
          $$css: !0
        }
      }, hw = {
        root: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-vu1jfw",
          $$css: !0
        }
      }, pIe = {
        root: {
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kb6lSQ: "ui-1bignsj",
          $$css: !0
        }
      }, zTt = {
        root: {
          kGuDYH: "ui-19d36u7",
          kLWn49: "ui-dod15v",
          kb6lSQ: "ui-k22nv0",
          $$css: !0
        }
      }, QQn = {
        root: {
          kGuDYH: "ui-wsyq91",
          kLWn49: "ui-19v9tvf",
          kb6lSQ: "ui-1h56xvc",
          $$css: !0
        }
      }, eer = {
        root: {
          kGuDYH: "ui-1i1m3gp",
          kLWn49: "ui-eqr9p9",
          kb6lSQ: "ui-qhv51x",
          $$css: !0
        }
      }, wC = {
        root: {
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        }
      }, LY = {
        root: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        }
      };
    }
  });
function ter({
  color: r,
  numeric: e,
  size: a,
  truncate: s,
  variant: l,
  weight: u
}) {
  return [rp.base, LY.root, ner[a], rer[u], l === "code" ? rp.variantCode : null, r ? ier[r] : null, e ? rp.numeric : null, s === "start" ? rp.truncateStart : null, s === "end" ? wC.root : null];
}
var rp,
  ner,
  rer,
  ier,
  uxi = Te({
    "text.stylex.ts"() {
      "use strict";

      g1(), rp = {
        base: {
          kMv6JI: "ui-1acoasx",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        sizeInherit: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          kb6lSQ: "ui-4gjf66",
          $$css: !0
        },
        variantCode: {
          kMv6JI: "ui-ul7cyv",
          $$css: !0
        },
        weightRegular: {
          k63SB2: "ui-20ajya",
          $$css: !0
        },
        weightMedium: {
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        },
        weightSemibold: {
          k63SB2: "ui-13ebx5f",
          $$css: !0
        },
        weightBold: {
          k63SB2: "ui-1v8v64w",
          $$css: !0
        },
        colorPrimary: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        colorSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        colorQuaternary: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        },
        colorActive: {
          kMwMTN: "ui-7qsbfx",
          $$css: !0
        },
        colorFocused: {
          kMwMTN: "ui-zlszhr",
          $$css: !0
        },
        colorRed: {
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        colorRedSecondary: {
          kMwMTN: "ui-o7cye4",
          $$css: !0
        },
        colorYellow: {
          kMwMTN: "ui-1izesbo",
          $$css: !0
        },
        colorYellowSecondary: {
          kMwMTN: "ui-14nh9a",
          $$css: !0
        },
        colorGreen: {
          kMwMTN: "ui-1w5rjie",
          $$css: !0
        },
        colorGreenSecondary: {
          kMwMTN: "ui-dki84f",
          $$css: !0
        },
        colorMagenta: {
          kMwMTN: "ui-xjecij",
          $$css: !0
        },
        colorMagentaSecondary: {
          kMwMTN: "ui-29qggb",
          $$css: !0
        },
        colorCyan: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        },
        colorCyanSecondary: {
          kMwMTN: "ui-l34bp",
          $$css: !0
        },
        colorOrange: {
          kMwMTN: "ui-11pqmr",
          $$css: !0
        },
        colorOrangeSecondary: {
          kMwMTN: "ui-11nfuof",
          $$css: !0
        },
        numeric: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        truncateStart: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          ksoyAI: "ui-zyj77d",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        }
      }, ner = {
        xs: OTt.root,
        sm: Fy.root,
        md: hw.root,
        lg: pIe.root,
        xl: zTt.root,
        "2xl": QQn.root,
        "3xl": eer.root,
        inherit: rp.sizeInherit
      }, rer = {
        regular: rp.weightRegular,
        medium: rp.weightMedium,
        semibold: rp.weightSemibold,
        bold: rp.weightBold
      }, ier = {
        primary: rp.colorPrimary,
        secondary: rp.colorSecondary,
        tertiary: rp.colorTertiary,
        quaternary: rp.colorQuaternary,
        active: rp.colorActive,
        focused: rp.colorFocused,
        red: rp.colorRed,
        "red-secondary": rp.colorRedSecondary,
        yellow: rp.colorYellow,
        "yellow-secondary": rp.colorYellowSecondary,
        green: rp.colorGreen,
        "green-secondary": rp.colorGreenSecondary,
        magenta: rp.colorMagenta,
        "magenta-secondary": rp.colorMagentaSecondary,
        cyan: rp.colorCyan,
        "cyan-secondary": rp.colorCyanSecondary,
        orange: rp.colorOrange,
        "orange-secondary": rp.colorOrangeSecondary
      }, i(ter, "textStyleForProps");
    }
  }),
  mIe = Te({
    "index.ts"() {
      "use strict";

      lxi(), uxi(), g1();
    }
  });
function xo(r) {
  const e = Xpi(47);
  let a, s, l, u, p, m, b, g, _, k, x, C, E;
  e[0] !== r ? ({
    as: _,
    variant: k,
    size: x,
    weight: C,
    color: l,
    truncate: E,
    numeric: u,
    children: a,
    rootStyle: b,
    className: s,
    style: g,
    ref: m,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13]);
  const A = _ === void 0 ? "span" : _,
    $ = k === void 0 ? "default" : k,
    I = x === void 0 ? "md" : x,
    R = C === void 0 ? "regular" : C,
    M = E === !0 ? "end" : E === !1 ? void 0 : E ?? void 0;
  let P, j, L, z;
  if (e[14] !== A || e[15] !== s || e[16] !== l || e[17] !== u || e[18] !== m || e[19] !== b || e[20] !== I || e[21] !== M || e[22] !== $ || e[23] !== R) {
    const {
      className: Z,
      style: V
    } = _n(ter({
      color: l,
      numeric: u,
      size: I,
      truncate: M,
      variant: $,
      weight: R
    }), b);
    j = V, P = A, L = m, z = Wr("ui-text", Z, s), e[14] = A, e[15] = s, e[16] = l, e[17] = u, e[18] = m, e[19] = b, e[20] = I, e[21] = M, e[22] = $, e[23] = R, e[24] = P, e[25] = j, e[26] = L, e[27] = z;
  } else P = e[24], j = e[25], L = e[26], z = e[27];
  let B;
  e[28] !== g || e[29] !== j ? (B = {
    ...j,
    ...g
  }, e[28] = g, e[29] = j, e[30] = B) : B = e[30];
  const F = u || void 0;
  let q;
  e[31] !== a || e[32] !== M ? (q = M === "start" ? Qpi(Ypi, {
    children: ["\u2066", a, "\u2069"]
  }) : a, e[31] = a, e[32] = M, e[33] = q) : q = e[33];
  let H;
  return e[34] !== P || e[35] !== l || e[36] !== p || e[37] !== I || e[38] !== L || e[39] !== z || e[40] !== B || e[41] !== F || e[42] !== q || e[43] !== M || e[44] !== $ || e[45] !== R ? (H = Jpi(P, {
    ref: L,
    className: z,
    style: B,
    "data-variant": $,
    "data-size": I,
    "data-weight": R,
    "data-color": l,
    "data-truncate": M,
    "data-numeric": F,
    ...p,
    children: q
  }), e[34] = P, e[35] = l, e[36] = p, e[37] = I, e[38] = L, e[39] = z, e[40] = B, e[41] = F, e[42] = q, e[43] = M, e[44] = $, e[45] = R, e[46] = H) : H = e[46], H;
}
var DY = Te({
  "Text.tsx"() {
    "use strict";

    zo(), mIe(), td(), i(xo, "Text");
  }
});
function fIe(r, e) {
  if (r && !e) return r;
  if (!r && e) return e;
  if (r || e) return {
    ...r,
    ...e
  };
}
var aer = Te({
  "mergeObjects.mjs"() {
    i(fIe, "mergeObjects");
  }
});
function Xh(r, e, a, s, l) {
  if (!a && !s && !l && !r) return Nme(e);
  let u = Nme(r);
  return e && (u = FY(u, e)), a && (u = FY(u, a)), s && (u = FY(u, s)), l && (u = FY(u, l)), u;
}
function oer(r) {
  if (r.length === 0) return gIe;
  if (r.length === 1) return Nme(r[0]);
  let e = Nme(r[0]);
  for (let a = 1; a < r.length; a += 1) e = FY(e, r[a]);
  return e;
}
function Nme(r) {
  return hIe(r) ? {
    ...qTt(r, gIe)
  } : ser(r);
}
function FY(r, e) {
  return hIe(e) ? qTt(e, r) : cer(r, e);
}
function ser(r) {
  const e = {
    ...r
  };
  for (const a in e) {
    const s = e[a];
    BTt(a, s) && (e[a] = UTt(s));
  }
  return e;
}
function cer(r, e) {
  if (!e) return r;
  for (const a in e) {
    const s = e[a];
    switch (a) {
      case "style":
        {
          r[a] = fIe(r.style, s);
          break;
        }
      case "className":
        {
          r[a] = GTt(r.className, s);
          break;
        }
      default:
        BTt(a, s) ? r[a] = ler(r[a], s) : r[a] = s;
    }
  }
  return r;
}
function BTt(r, e) {
  const a = r.charCodeAt(0),
    s = r.charCodeAt(1),
    l = r.charCodeAt(2);
  return a === 111 && s === 110 && l >= 65 && l <= 90 && (typeof e == "function" || typeof e > "u");
}
function hIe(r) {
  return typeof r == "function";
}
function qTt(r, e) {
  return hIe(r) ? r(e) : r ?? gIe;
}
function ler(r, e) {
  return e ? r ? (...a) => {
    const s = a[0];
    if (WTt(s)) {
      const u = s;
      Rme(u);
      const p = e(...a);
      return u.baseUIHandlerPrevented || r?.(...a), p;
    }
    const l = e(...a);
    return r?.(...a), l;
  } : UTt(e) : r;
}
function UTt(r) {
  return r && ((...e) => {
    const a = e[0];
    return WTt(a) && Rme(a), r(...e);
  });
}
function Rme(r) {
  return r.preventBaseUIHandler = () => {
    r.baseUIHandlerPrevented = !0;
  }, r;
}
function GTt(r, e) {
  return e ? r ? e + " " + r : e : r;
}
function WTt(r) {
  return r != null && typeof r == "object" && "nativeEvent" in r;
}
var gIe,
  dxi = Te({
    "mergeProps.mjs"() {
      aer(), gIe = {}, i(Xh, "mergeProps"), i(oer, "mergePropsN"), i(Nme, "createInitialMergedProps"), i(FY, "mergeInto"), i(ser, "copyInitialProps"), i(cer, "mutablyMergeInto"), i(BTt, "isEventHandler"), i(hIe, "isPropsGetter"), i(qTt, "resolvePropsGetter"), i(ler, "mergeEventHandlers"), i(UTt, "wrapEventHandler"), i(Rme, "makeEventPreventable"), i(GTt, "mergeClassNames"), i(WTt, "isSyntheticEvent");
    }
  }),
  X_ = Te({
    "index.mjs"() {
      dxi();
    }
  });
function Km(r, e) {
  const a = emi.useRef(HTt);
  return a.current === HTt && (a.current = r(e)), a;
}
var HTt,
  b1 = Te({
    "useRefWithInit.mjs"() {
      "use client";

      HTt = {}, i(Km, "useRefWithInit");
    }
  });
function ec() {}
var w0,
  yl,
  Ol = Te({
    "empty.mjs"() {
      i(ec, "NOOP"), w0 = Object.freeze([]), yl = Object.freeze({});
    }
  }),
  uer,
  Lr,
  Co = Te({
    "useIsoLayoutEffect.mjs"() {
      "use client";

      uer = i(() => {}, "noop"), Lr = typeof document < "u" ? tmi.useLayoutEffect : uer;
    }
  });
function Mme() {
  return typeof window < "u";
}
function Mg(r) {
  return Pme(r) ? (r.nodeName || "").toLowerCase() : "#document";
}
function nd(r) {
  var e;
  return (r == null || (e = r.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function NS(r) {
  var e;
  return (e = (Pme(r) ? r.ownerDocument : r.document) || window.document) == null ? void 0 : e.documentElement;
}
function Pme(r) {
  return Mme() ? r instanceof Node || r instanceof nd(r).Node : !1;
}
function Bo(r) {
  return Mme() ? r instanceof Element || r instanceof nd(r).Element : !1;
}
function bc(r) {
  return Mme() ? r instanceof HTMLElement || r instanceof nd(r).HTMLElement : !1;
}
function DT(r) {
  return !Mme() || typeof ShadowRoot > "u" ? !1 : r instanceof ShadowRoot || r instanceof nd(r).ShadowRoot;
}
function OY(r) {
  const {
    overflow: e,
    overflowX: a,
    overflowY: s,
    display: l
  } = _0(r);
  return /auto|scroll|overlay|hidden|clip/.test(e + s + a) && l !== "inline" && l !== "contents";
}
function der(r) {
  return /^(table|td|th)$/.test(Mg(r));
}
function jme(r) {
  try {
    if (r.matches(":popover-open")) return !0;
  } catch {}
  try {
    return r.matches(":modal");
  } catch {
    return !1;
  }
}
function bIe(r) {
  const e = Bo(r) ? _0(r) : r;
  return iP(e.transform) || iP(e.translate) || iP(e.scale) || iP(e.rotate) || iP(e.perspective) || !Lme() && (iP(e.backdropFilter) || iP(e.filter)) || mer.test(e.willChange || "") || fer.test(e.contain || "");
}
function per(r) {
  let e = n3(r);
  for (; bc(e) && !Y_(e);) {
    if (bIe(e)) return e;
    if (jme(e)) return null;
    e = n3(e);
  }
  return null;
}
function Lme() {
  return ZTt == null && (ZTt = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ZTt;
}
function Y_(r) {
  return /^(html|body|#document)$/.test(Mg(r));
}
function _0(r) {
  return nd(r).getComputedStyle(r);
}
function Dme(r) {
  return Bo(r) ? {
    scrollLeft: r.scrollLeft,
    scrollTop: r.scrollTop
  } : {
    scrollLeft: r.scrollX,
    scrollTop: r.scrollY
  };
}
function n3(r) {
  if (Mg(r) === "html") return r;
  const e = r.assignedSlot || r.parentNode || DT(r) && r.host || NS(r);
  return DT(e) ? e.host : e;
}
function VTt(r) {
  const e = n3(r);
  return Y_(e) ? (r.ownerDocument || r).body : bc(e) && OY(e) ? e : VTt(e);
}
function RS(r, e, a) {
  var s;
  e === void 0 && (e = []), a === void 0 && (a = !0);
  const l = VTt(r),
    u = l === ((s = r.ownerDocument) == null ? void 0 : s.body),
    p = nd(l);
  if (u) {
    const m = yIe(p);
    return e.concat(p, p.visualViewport || [], OY(l) ? l : [], m && a ? RS(m) : []);
  } else return e.concat(l, RS(l, [], a));
}
function yIe(r) {
  return r.parent && Object.getPrototypeOf(r.parent) ? r.frameElement : null;
}
var mer,
  fer,
  iP,
  ZTt,
  ou = Te({
    "floating-ui.utils.dom.mjs"() {
      i(Mme, "hasWindow"), i(Mg, "getNodeName"), i(nd, "getWindow"), i(NS, "getDocumentElement"), i(Pme, "isNode"), i(Bo, "isElement"), i(bc, "isHTMLElement"), i(DT, "isShadowRoot"), i(OY, "isOverflowElement"), i(der, "isTableElement"), i(jme, "isTopLayer"), mer = /transform|translate|scale|rotate|perspective|filter/, fer = /paint|layout|strict|content/, iP = i(r => !!r && r !== "none", "isNotNone"), i(bIe, "isContainingBlock"), i(per, "getContainingBlock"), i(Lme, "isWebKit"), i(Y_, "isLastTraversableNode"), i(_0, "getComputedStyle"), i(Dme, "getNodeScroll"), i(n3, "getParentNode"), i(VTt, "getNearestOverflowAncestor"), i(RS, "getOverflowAncestors"), i(yIe, "getFrameElement");
    }
  }),
  fr = {};
Qr(fr, {
  cancelOpen: () => qer,
  chipRemovePress: () => Cer,
  clearPress: () => xer,
  closePress: () => ver,
  closeWatcher: () => jer,
  decrementPress: () => Aer,
  disabled: () => Ger,
  drag: () => Oer,
  escapeKey: () => Per,
  focusOut: () => Mer,
  imperativeAction: () => Ver,
  incrementPress: () => Eer,
  initial: () => Her,
  inputBlur: () => Ier,
  inputChange: () => Ter,
  inputClear: () => $er,
  inputPaste: () => Ner,
  inputPress: () => Rer,
  itemPress: () => _er,
  keyboard: () => Der,
  linkPress: () => ker,
  listNavigation: () => Ler,
  missing: () => Wer,
  none: () => her,
  outsidePress: () => wer,
  pointer: () => Fer,
  scrub: () => Ber,
  siblingOpen: () => Uer,
  swipe: () => Zer,
  trackPress: () => Ser,
  triggerFocus: () => yer,
  triggerHover: () => ber,
  triggerPress: () => ger,
  wheel: () => zer,
  windowResize: () => Ker
});
var her,
  ger,
  ber,
  yer,
  wer,
  _er,
  ver,
  ker,
  xer,
  Cer,
  Ser,
  Eer,
  Aer,
  Ter,
  $er,
  Ier,
  Ner,
  Rer,
  Mer,
  Per,
  jer,
  Ler,
  Der,
  Fer,
  Oer,
  zer,
  Ber,
  qer,
  Uer,
  Ger,
  Wer,
  Her,
  Ver,
  Zer,
  Ker,
  pxi = Te({
    "reason-parts.mjs"() {
      her = "none", ger = "trigger-press", ber = "trigger-hover", yer = "trigger-focus", wer = "outside-press", _er = "item-press", ver = "close-press", ker = "link-press", xer = "clear-press", Cer = "chip-remove-press", Ser = "track-press", Eer = "increment-press", Aer = "decrement-press", Ter = "input-change", $er = "input-clear", Ier = "input-blur", Ner = "input-paste", Rer = "input-press", Mer = "focus-out", Per = "escape-key", jer = "close-watcher", Ler = "list-navigation", Der = "keyboard", Fer = "pointer", Oer = "drag", zer = "wheel", Ber = "scrub", qer = "cancel-open", Uer = "sibling-open", Ger = "disabled", Wer = "missing", Her = "initial", Ver = "imperative-action", Zer = "swipe", Ker = "window-resize";
    }
  }),
  tc = Te({
    "reasons.mjs"() {
      pxi();
    }
  });
function Yi(r, e, a, s) {
  let l = !1,
    u = !1;
  const p = s ?? yl;
  return {
    reason: r,
    event: e ?? new Event("base-ui"),
    cancel() {
      l = !0;
    },
    allowPropagation() {
      u = !0;
    },
    get isCanceled() {
      return l;
    },
    get isPropagationAllowed() {
      return u;
    },
    trigger: a,
    ...p
  };
}
function Xer(r, e, a) {
  const s = a ?? yl;
  return {
    reason: r,
    event: e ?? new Event("base-ui"),
    ...s
  };
}
var Hc = Te({
  "createBaseUIEventDetails.mjs"() {
    Ol(), i(Yi, "createChangeEventDetails"), i(Xer, "createGenericEventDetails");
  }
});
function J_(r, e, a, s) {
  const l = Km(KTt).current;
  return Jer(l, r, e, a, s) && XTt(l, [r, e, a, s]), l.callback;
}
function Yer(r) {
  const e = Km(KTt).current;
  return Qer(e, r) && XTt(e, r), e.callback;
}
function KTt() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function Jer(r, e, a, s, l) {
  return r.refs[0] !== e || r.refs[1] !== a || r.refs[2] !== s || r.refs[3] !== l;
}
function Qer(r, e) {
  return r.refs.length !== e.length || r.refs.some((a, s) => a !== e[s]);
}
function XTt(r, e) {
  if (r.refs = e, e.every(a => a == null)) {
    r.callback = null;
    return;
  }
  r.callback = a => {
    if (r.cleanup && (r.cleanup(), r.cleanup = null), a != null) {
      const s = Array(e.length).fill(null);
      for (let l = 0; l < e.length; l += 1) {
        const u = e[l];
        if (u != null) switch (typeof u) {
          case "function":
            {
              const p = u(a);
              typeof p == "function" && (s[l] = p);
              break;
            }
          case "object":
            {
              u.current = a;
              break;
            }
          default:
        }
      }
      r.cleanup = () => {
        for (let l = 0; l < e.length; l += 1) {
          const u = e[l];
          if (u != null) switch (typeof u) {
            case "function":
              {
                const p = s[l];
                typeof p == "function" ? p() : u(null);
                break;
              }
            case "object":
              {
                u.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
var _C = Te({
    "useMergedRefs.mjs"() {
      b1(), i(J_, "useMergedRefs"), i(Yer, "useMergedRefsN"), i(KTt, "createForkRef"), i(Jer, "didChange"), i(Qer, "didChangeN"), i(XTt, "update");
    }
  }),
  MS,
  zY = Te({
    "safeReact.mjs"() {
      MS = {
        ...nmi
      };
    }
  });
function Hr(r) {
  const e = Km(etr).current;
  return e.next = r, ntr(e.effect), e.trampoline;
}
function etr() {
  const r = {
    next: void 0,
    callback: ttr,
    trampoline: i((...e) => r.callback?.(...e), "trampoline"),
    effect: i(() => {
      r.callback = r.next;
    }, "effect")
  };
  return r;
}
function ttr() {
  throw new Error("Base UI: Cannot call an event handler while rendering.");
}