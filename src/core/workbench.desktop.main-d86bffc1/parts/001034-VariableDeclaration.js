var RGl,
  _2i,
  B4e,
  MGl,
  b2i,
  uMs,
  dMs,
  hMs,
  DGl,
  y2i,
  Gse,
  S2i,
  PGl,
  LGl,
  o1e = W({
    "Dialog.stylex.js"() {
      "use strict";

      I(), cG(), RGl = {
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, _2i = {
        base: {
          kVAEAm: "ui-ixxii4",
          k87sOh: "ui-13vifvy",
          kt4wiu: "ui-tijo5x",
          krVfgx: "ui-1ey2m1c",
          kLqNvP: "ui-1o0tod",
          kY2c9j: "ui-1q7zipb",
          kWkggS: "ui-cpsgoo",
          kKVMdj: "ui-16q0fa0 ui-1aquc0h",
          k44tkh: "ui-4afe7t",
          kyAemX: "ui-lzhlbq",
          kWV6AL: "ui-10e4vud",
          $$css: !0
        },
        closing: {
          kKVMdj: "ui-1h31r3a ui-1aquc0h",
          kSiTet: "ui-g01cxk",
          $$css: !0
        },
        fullscreen: {
          kWkggS: "ui-679uo6",
          k6WDB: "ui-pivpjv ui-1nj9eaa",
          kKVMdj: "ui-1a5igra",
          k1ekBW: "ui-13b0p5u",
          $$css: !0
        }
      }, B4e = {
        base: {
          kVAEAm: "ui-ixxii4",
          k87sOh: "ui-wa60dl",
          kbCHJM: "ui-1nrll8i",
          kY2c9j: "ui-3vbryh",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          ks0D6T: "ui-w7nakj",
          kskxy: "ui-12ajvvl",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          ke9TFa: "ui-1lun4ml",
          k8ry5P: "ui-18b5jzi",
          kBCPoo: "ui-15nuqqu",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          k2ei4v: "ui-pilrb4",
          kVhnKS: "ui-1t7ytsu",
          kGJrpR: "ui-19smxde",
          kaIpWk: "ui-1pkpdue",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-1wd3ewq",
          k3XXqK: "ui-1t137rt",
          k3nNDw: "ui-chxttu",
          k3aq6I: "ui-1dorf5n",
          kKVMdj: "ui-oddupx ui-1aquc0h",
          k44tkh: "ui-4afe7t",
          kyAemX: "ui-lzhlbq",
          kWV6AL: "ui-10e4vud",
          $$css: !0
        },
        closing: {
          kKVMdj: "ui-1pkqeq7 ui-1aquc0h",
          kSiTet: "ui-g01cxk",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1m258z3",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-1l2rt3b",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-ht4xr3",
          $$css: !0
        },
        sizeXl: {
          kzqmXN: "ui-ewp6mh",
          $$css: !0
        },
        sizeXxl: {
          kzqmXN: "ui-11i3ho8",
          $$css: !0
        },
        fullscreen: {
          k87sOh: "ui-80663w",
          kbCHJM: "ui-1t8mvi6",
          kzqmXN: "ui-14atkfc",
          ks0D6T: "ui-1x1rfll",
          kskxy: "ui-7ab17h",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kWkggS: "ui-jbqb8w",
          kLZC3w: "ui-oe9jqj",
          kBCPoo: "ui-1vf9p6h",
          kL6WhQ: "ui-1ljce3w",
          kGJrpR: "ui-1ej2chf",
          kaIpWk: "ui-1043rbw",
          kKVMdj: "ui-1a5igra",
          k3nNDw: "ui-1jpgh95",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kLWn49: "ui-14ju556",
          kgyCeQ: "ui-lp1x4z",
          kdrBUz: "ui-7iibnf",
          kHBbk8: "ui-c8icb0",
          k1ekBW: "ui-13b0p5u",
          k3aq6I: "ui-1c071of",
          k9MlgS: "ui-1b4evyo",
          kBJ8X: "ui-172d7oh",
          khkr5k: "ui-1wlgkvo",
          kUp1g7: "ui-12srh1u",
          kenXb: "ui-8jwf0z",
          $$css: !0
        }
      }, MGl = {
        viewportCappedWidth: e => [RGl, {
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(`min(${e}px, 90vw)`)
        }]
      }, b2i = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-1t8xvyj",
          kwRFfy: "ui-16mtmbo",
          kGO01o: "ui-usxwy5",
          kZCmMZ: "ui-7ru5ko",
          $$css: !0
        },
        beforeContent: {
          kGO01o: "ui-18d9i69",
          $$css: !0
        },
        centered: {
          kjj79g: "ui-l56j7k",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, uMs = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        centered: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, dMs = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kOIVth: "ui-137clkk",
          $$css: !0
        },
        centered: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, hMs = {
        base: {
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-ehausa",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          $$css: !0
        },
        centered: {
          kjj79g: "ui-l56j7k",
          $$css: !0
        }
      }, DGl = {
        base: {
          kMwMTN: "ui-1wd3ewq",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        }
      }, y2i = {
        base: {
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-11wthnw",
          k63SB2: "ui-20ajya",
          kLWn49: "ui-1ja60sm",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        stepper: {
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      }, Gse = {
        root: {
          kzqmXN: "ui-h8yej3",
          kAzted: "ui-2lwn1j",
          kskxy: "ui-lbh9wg",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-5cdhqx",
          kH6xsr: "ui-3ct3a4",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kg3NbH: "ui-1px5tkr",
          $$css: !0
        },
        header: {
          kMwMTN: "ui-4b2ntj",
          kg3NbH: "ui-njsko4",
          k1K539: "ui-l018at",
          keoZOQ: "ui-1fjfqqj ui-3pnz3v",
          $$css: !0
        },
        rowItem: {
          k1K539: "ui-at24cr ui-h95wvw",
          $$css: !0
        },
        row: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kzqmXN: "ui-ihbwum",
          kZKoxP: "ui-170hpbr",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-22095l",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-1uioroh",
          k1K539: "ui-at24cr",
          keTefX: "ui-1cw70au",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1v8p93f",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kBCPoo: "ui-1o3jo1z",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-16stqrj",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kGJrpR: "ui-v5lvn5",
          kaIpWk: "ui-1043rbw",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1heor9g",
          k9WMMc: "ui-1yc453h",
          $$css: !0
        },
        rowMultiline: {
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-11ooeo3",
          kLKAdn: "ui-13ly8rp",
          kGO01o: "ui-1xlntvz",
          $$css: !0
        },
        rowInteractive: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1iuyybk ui-bc7umr ui-1oqui1x",
          $$css: !0
        },
        rowSelected: {
          kWkggS: "ui-59yu97 ui-1kj6vsg ui-1o6fdlz",
          $$css: !0
        },
        rowDisabled: {
          kkrTdU: "ui-1h6gzvc",
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        rowIcon: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        rowLabel: {
          kUk6DE: "ui-1cqoux5",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        rowLabelMultiline: {
          kORKVm: "ui-ryxfnj",
          k8aIck: "ui-sdcz8n",
          khDVqt: "ui-eaf4i8",
          $$css: !0
        },
        rowTrailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kmuXW: "ui-2lah0s",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, S2i = {
        base: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-t9g0qb",
          kwRFfy: "ui-16mtmbo",
          kGO01o: "ui-20eq2h",
          kZCmMZ: "ui-7ru5ko",
          kORKVm: "ui-1odjw0f",
          $$css: !0
        },
        afterHeader: {
          kLKAdn: "ui-1t8xvyj",
          $$css: !0
        },
        scrollable: {
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          $$css: !0
        }
      }, PGl = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-oyc9vk",
          kwRFfy: "ui-1fg0g13",
          kGO01o: "ui-2lprc",
          kZCmMZ: "ui-1tajz9i",
          kB7OPa: "ui-9f619",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          $$css: !0
        }
      }, LGl = {
        root: {
          kysU6D: "ui-jyslct",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-rge2pg",
          kt4wiu: "ui-1wr5tk2",
          kY2c9j: "ui-1vjfegm",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          k7Eaqz: "ui-cbmsab",
          kAzted: "ui-4jlmx6",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18oe1m7",
          kBCPoo: "ui-1273586",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          k2ei4v: "ui-14e42zd",
          kVhnKS: "ui-stzfhl",
          kGJrpR: "ui-1mi4oqr",
          kaIpWk: "ui-1i4c3av",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kWkggS: "ui-jbqb8w ui-oli092",
          kMwMTN: "ui-19aaqeu ui-1dsx48b",
          kkrTdU: "ui-1ypdohk",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kFalU9: "ui-ggy1nq",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          k3aq6I: "ui-1c071of",
          $$css: !0
        }
      };
    }
  }),
  NGl,
  OGl,
  KLf = W({
    "Dialog.types.js"() {
      "use strict";

      I(), NGl = 300, OGl = "cubic-bezier(0.165, 0.84, 0.44, 1)";
    }
  });
import { c as YLf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as XLf, useContext as ZLf, useId as QLf } from "./react-runtime/react/esm-index-production.js";
function k2i(e) {
  const t = ZLf(w2i);
  if (!t) throw new Error(`${e} must be used within Dialog`);
  return t;
}
function JLf() {
  const e = YLf(3),
    t = QLf(),
    n = `${t}-title`,
    i = `${t}-description`;
  let r;
  return e[0] !== n || e[1] !== i ? (r = {
    titleId: n,
    descriptionId: i
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
var w2i,
  a8t = W({
    "DialogContext.js"() {
      "use strict";

      I(), w2i = XLf(null);
    }
  });
import { jsx as FGl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tNf(e) {
  const t = eNf(13),
    {
      "aria-label": n,
      iconSize: i,
      rootStyle: r,
      onClick: s
    } = e,
    o = n === void 0 ? "Close" : n,
    a = i === void 0 ? 12 : i,
    {
      onOpenChange: c
    } = k2i("Dialog.Close");
  let l;
  t[0] !== s || t[1] !== c ? (l = () => {
    s?.(), c(!1);
  }, t[0] = s, t[1] = c, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] !== r ? (h = qr({
    rootClass: "ui-dialog-close",
    stylexStyles: [qLf(), r],
    className: "ui-icon-button"
  }), t[3] = r, t[4] = h) : h = t[4];
  const p = h;
  let g;
  t[5] !== a ? (g = FGl(ki, {
    "aria-hidden": "true",
    name: "close",
    size: a,
    variant: "outline"
  }), t[5] = a, t[6] = g) : g = t[6];
  let f;
  return t[7] !== o || t[8] !== p.className || t[9] !== p.style || t[10] !== u || t[11] !== g ? (f = FGl("button", {
    type: "button",
    "aria-label": o,
    className: p.className,
    "data-frame": "container",
    "data-size": "md",
    "data-rounded": "true",
    "data-variant": "ghost",
    onClick: u,
    style: p.style,
    children: g
  }), t[7] = o, t[8] = p.className, t[9] = p.style, t[10] = u, t[11] = g, t[12] = f) : f = t[12], f;
}
var nNf = W({
  "DialogClose.js"() {
    "use strict";

    I(), o1e(), a8t(), yh(), ip();
  }
});
import { jsx as iNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pMs(e) {
  const t = rNf(14),
    {
      children: n,
      rootStyle: i,
      className: r,
      style: s,
      scrollable: o
    } = e,
    {
      contentHasCompactTopPadding: a
    } = k2i("Dialog.Content"),
    c = o ?? s?.maxHeight !== void 0,
    l = c && "ui-dialog-content--scrollable";
  let u;
  t[0] !== r || t[1] !== l ? (u = ri("ui-dialog-content", l, r), t[0] = r, t[1] = l, t[2] = u) : u = t[2];
  let h;
  t[3] !== a || t[4] !== c ? (h = jLf({
    afterHeader: a,
    scrollable: c
  }), t[3] = a, t[4] = c, t[5] = h) : h = t[5];
  let p;
  t[6] !== i || t[7] !== h ? (p = [h, i], t[6] = i, t[7] = h, t[8] = p) : p = t[8];
  let g;
  return t[9] !== n || t[10] !== s || t[11] !== u || t[12] !== p ? (g = iNf($s, {
    as: "div",
    size: "md",
    weight: "regular",
    color: "primary",
    className: u,
    style: s,
    rootStyle: p,
    children: n
  }), t[9] = n, t[10] = s, t[11] = u, t[12] = p, t[13] = g) : g = t[13], g;
}
var BGl = W({
  "DialogContent.js"() {
    "use strict";

    I(), Tf(), mw(), o1e(), a8t();
  }
});
import { jsx as sNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aNf(e) {
  const t = oNf(16);
  let n, i, r, s, o;
  t[0] !== e ? ({
    as: o,
    children: n,
    style: s,
    rootStyle: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? "p" : o,
    {
      descriptionId: c
    } = k2i("Dialog.Description");
  let l;
  t[6] !== r || t[7] !== s ? (l = qr({
    rootClass: "ui-dialog-description",
    stylexStyles: [AGl({
      stepper: !1
    }), r],
    style: s
  }), t[6] = r, t[7] = s, t[8] = l) : l = t[8];
  const u = l;
  let h;
  return t[9] !== a || t[10] !== u.className || t[11] !== u.style || t[12] !== n || t[13] !== c || t[14] !== i ? (h = sNf(a, {
    id: c,
    ...i,
    className: u.className,
    style: u.style,
    children: n
  }), t[9] = a, t[10] = u.className, t[11] = u.style, t[12] = n, t[13] = c, t[14] = i, t[15] = h) : h = t[15], h;
}
var cNf = W({
  "DialogDescription.js"() {
    "use strict";

    I(), o1e(), a8t(), yh();
  }
});
import { jsx as lNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dNf(e) {
  const t = uNf(15);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    className: i,
    rootStyle: s,
    style: o,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  let a;
  t[6] !== i || t[7] !== s || t[8] !== o ? (a = qr({
    rootClass: "ui-dialog-footer",
    stylexStyles: [VLf(), s],
    className: i,
    style: o
  }), t[6] = i, t[7] = s, t[8] = o, t[9] = a) : a = t[9];
  const c = a;
  let l;
  return t[10] !== c.className || t[11] !== c.style || t[12] !== n || t[13] !== r ? (l = lNf("div", {
    className: c.className,
    style: c.style,
    ...r,
    children: n
  }), t[10] = c.className, t[11] = c.style, t[12] = n, t[13] = r, t[14] = l) : l = t[14], l;
}
var hNf = W({
  "DialogFooter.js"() {
    "use strict";

    I(), o1e(), yh();
  }
});
import { jsx as C2i, jsxs as mMs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as mNf, useId as gNf } from "./react-runtime/react/esm-index-production.js";
function gMs(e) {
  const t = pNf(36),
    {
      children: n,
      title: i,
      stepLabel: r,
      description: s,
      alignment: o,
      titleSize: a,
      titleWeight: c,
      descriptionColor: l,
      descriptionFontSize: u,
      rootStyle: h
    } = e,
    p = o === void 0 ? "start" : o,
    g = a === void 0 ? "lg" : a,
    f = c === void 0 ? "regular" : c,
    v = l === void 0 ? "tertiary" : l,
    b = u === void 0 ? "lg" : u,
    y = mNf(w2i),
    w = gNf(),
    E = y?.titleId ?? `${w}-title`,
    x = y?.descriptionId ?? `${w}-description`,
    A = !!i,
    M = !!r,
    D = !!s,
    L = A || M || D;
  let O;
  t[0] !== p || t[1] !== y?.headerBeforeContent || t[2] !== h ? (O = qr({
    rootClass: "ui-dialog-header",
    stylexStyles: [PLf({
      alignment: p,
      beforeContent: y?.headerBeforeContent ?? !1
    }), h]
  }), t[0] = p, t[1] = y?.headerBeforeContent, t[2] = h, t[3] = O) : O = t[3];
  const F = O;
  let H;
  t[4] !== p ? (H = qr({
    rootClass: "ui-dialog-header-lead",
    stylexStyles: IGl({
      alignment: p
    })
  }), t[4] = p, t[5] = H) : H = t[5];
  const B = H;
  let G;
  t[6] !== p ? (G = qr({
    rootClass: "ui-dialog-header-stepper-head",
    stylexStyles: LLf({
      alignment: p
    })
  }), t[6] = p, t[7] = G) : G = t[7];
  const j = G;
  let q;
  t[8] !== p ? (q = qr({
    rootClass: "ui-dialog-header-stepper",
    stylexStyles: NLf({
      alignment: p
    })
  }), t[8] = p, t[9] = q) : q = t[9];
  const z = q;
  let Y;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (Y = qr({
    rootClass: "ui-dialog-title",
    stylexStyles: xGl()
  }), t[10] = Y) : Y = t[10];
  const Z = Y;
  let X;
  t[11] !== v || t[12] !== b ? (X = qr({
    rootClass: "ui-dialog-description",
    stylexStyles: AGl({
      stepper: !0,
      color: v,
      fontSize: b
    }),
    className: "ui-dialog-header-stepper-description"
  }), t[11] = v, t[12] = b, t[13] = X) : X = t[13];
  const K = X;
  let Q;
  t[14] !== s || t[15] !== K || t[16] !== x || t[17] !== D || t[18] !== M || t[19] !== L || t[20] !== A || t[21] !== B || t[22] !== r || t[23] !== z || t[24] !== j || t[25] !== i || t[26] !== E || t[27] !== g || t[28] !== f ? (Q = L ? C2i("div", {
    className: B.className,
    style: B.style,
    children: mMs("div", {
      className: j.className,
      style: j.style,
      children: [A || M ? mMs("div", {
        className: z.className,
        style: z.style,
        role: M ? "status" : void 0,
        children: [A ? C2i($s, {
          as: "h2",
          className: Z.className,
          color: "primary",
          id: E,
          size: g,
          style: Z.style,
          weight: f,
          children: i
        }) : null, M ? C2i($s, {
          as: "span",
          color: "quaternary",
          size: "lg",
          weight: "regular",
          children: r
        }) : null]
      }) : null, D ? C2i("p", {
        className: K.className,
        id: x,
        style: K.style,
        children: s
      }) : null]
    })
  }) : null, t[14] = s, t[15] = K, t[16] = x, t[17] = D, t[18] = M, t[19] = L, t[20] = A, t[21] = B, t[22] = r, t[23] = z, t[24] = j, t[25] = i, t[26] = E, t[27] = g, t[28] = f, t[29] = Q) : Q = t[29];
  let te;
  return t[30] !== p || t[31] !== n || t[32] !== F.className || t[33] !== F.style || t[34] !== Q ? (te = mMs("div", {
    className: F.className,
    "data-alignment": p,
    style: F.style,
    children: [Q, n]
  }), t[30] = p, t[31] = n, t[32] = F.className, t[33] = F.style, t[34] = Q, t[35] = te) : te = t[35], te;
}
var UGl = W({
  "DialogHeader.js"() {
    "use strict";

    I(), mw(), o1e(), a8t(), yh();
  }
});
import { jsx as fNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _Nf(e) {
  const t = vNf(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = qr({
    rootClass: "ui-dialog-header-lead",
    stylexStyles: IGl({
      alignment: "start"
    })
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = fNf("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var bNf = W({
  "DialogHeaderLead.js"() {
    "use strict";

    I(), o1e(), yh();
  }
});
import { jsx as yNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as kNf, useContext as wNf } from "./react-runtime/react/esm-index-production.js";
function CNf(e) {
  const t = SNf(5),
    {
      selectable: n,
      children: i
    } = e;
  let r;
  t[0] !== n ? (r = {
    selectable: n
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = yNf(fMs.Provider, {
    value: r,
    children: i
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function TNf() {
  return wNf(fMs);
}
var fMs,
  $Gl = W({
    "DialogListContext.js"() {
      "use strict";

      I(), fMs = kNf({
        selectable: !1
      });
    }
  });
import { jsx as vMs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ENf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function INf(e) {
  const t = ENf(15),
    {
      children: n,
      rootStyle: i,
      selectable: r,
      "aria-label": s,
      "aria-labelledby": o
    } = e,
    a = r === void 0 ? !1 : r;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = Pn(FLf()), t[0] = c) : c = t[0];
  const l = c,
    u = a ? "listbox" : void 0;
  let h;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (h = OLf(), t[1] = h) : h = t[1];
  let p;
  t[2] !== i ? (p = [h, i], t[2] = i, t[3] = p) : p = t[3];
  let g;
  t[4] !== n ? (g = vMs("ul", {
    className: l.className,
    style: l.style,
    children: n
  }), t[4] = n, t[5] = g) : g = t[5];
  let f;
  t[6] !== s || t[7] !== o || t[8] !== u || t[9] !== p || t[10] !== g ? (f = vMs(n0, {
    "aria-label": s,
    "aria-labelledby": o,
    className: "ui-dialog-list",
    role: u,
    rootStyle: p,
    children: g
  }), t[6] = s, t[7] = o, t[8] = u, t[9] = p, t[10] = g, t[11] = f) : f = t[11];
  let v;
  return t[12] !== a || t[13] !== f ? (v = vMs(CNf, {
    selectable: a,
    children: f
  }), t[12] = a, t[13] = f, t[14] = v) : v = t[14], v;
}
var xNf = W({
  "DialogList.js"() {
    "use strict";

    I(), Ac(), o1e(), $Gl(), RM();
  }
});
import { jsx as ANf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function MNf(e) {
  const t = RNf(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = qr({
    rootClass: "ui-dialog-list-header",
    stylexStyles: BLf()
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = ANf("li", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var DNf = W({
  "DialogListHeader.js"() {
    "use strict";

    I(), o1e(), yh();
  }
});
import { jsx as Ybt, jsxs as PNf, Fragment as LNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ONf(e) {
  const t = NNf(33),
    {
      icon: n,
      label: i,
      trailing: r,
      selected: s,
      multiline: o,
      onClick: a,
      disabled: c
    } = e,
    l = s === void 0 ? !1 : s,
    u = o === void 0 ? !1 : o,
    {
      selectable: h
    } = TNf(),
    p = h && a !== void 0;
  let g;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Pn(ULf()), t[0] = g) : g = t[0];
  const f = g;
  let v;
  t[1] !== c || t[2] !== u || t[3] !== a || t[4] !== l ? (v = qr({
    rootClass: "ui-dialog-list-row",
    stylexStyles: $Lf({
      disabled: c === !0,
      interactive: a !== void 0,
      multiline: u,
      selected: l
    })
  }), t[1] = c, t[2] = u, t[3] = a, t[4] = l, t[5] = v) : v = t[5];
  const b = v;
  let y;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (y = Pn(HLf()), t[6] = y) : y = t[6];
  const w = y;
  let E;
  t[7] !== u ? (E = Pn(WLf({
    multiline: u
  })), t[7] = u, t[8] = E) : E = t[8];
  const x = E;
  let A;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (A = Pn(GLf()), t[9] = A) : A = t[9];
  const M = A;
  let D;
  t[10] !== n ? (D = n ? Ybt("div", {
    className: w.className,
    style: w.style,
    children: n
  }) : null, t[10] = n, t[11] = D) : D = t[11];
  let L;
  t[12] !== i || t[13] !== x.className || t[14] !== x.style ? (L = Ybt("div", {
    className: x.className,
    style: x.style,
    children: i
  }), t[12] = i, t[13] = x.className, t[14] = x.style, t[15] = L) : L = t[15];
  let O;
  t[16] !== r ? (O = r ? Ybt("div", {
    className: M.className,
    style: M.style,
    children: r
  }) : null, t[16] = r, t[17] = O) : O = t[17];
  let F;
  t[18] !== O || t[19] !== D || t[20] !== L ? (F = PNf(LNf, {
    children: [D, L, O]
  }), t[18] = O, t[19] = D, t[20] = L, t[21] = F) : F = t[21];
  const H = F;
  let B;
  t[22] !== c || t[23] !== p || t[24] !== a || t[25] !== b.className || t[26] !== b.style || t[27] !== H || t[28] !== l ? (B = a !== void 0 ? p ? Ybt("button", {
    "aria-selected": l,
    className: b.className,
    disabled: c,
    onClick: a,
    role: "option",
    style: b.style,
    type: "button",
    children: H
  }) : Ybt("button", {
    className: b.className,
    disabled: c,
    onClick: a,
    style: b.style,
    type: "button",
    children: H
  }) : Ybt("div", {
    className: b.className,
    style: b.style,
    children: H
  }), t[22] = c, t[23] = p, t[24] = a, t[25] = b.className, t[26] = b.style, t[27] = H, t[28] = l, t[29] = B) : B = t[29];
  const G = B,
    j = p ? "presentation" : void 0;
  let q;
  return t[30] !== G || t[31] !== j ? (q = Ybt("li", {
    className: f.className,
    role: j,
    style: f.style,
    children: G
  }), t[30] = G, t[31] = j, t[32] = q) : q = t[32], q;
}
var FNf = W({
  "DialogListRow.js"() {
    "use strict";

    I(), Ac(), o1e(), $Gl(), yh();
  }
});
import { jsx as BNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as UNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $Nf(e) {
  const t = UNf(16);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    color: o,
    rootStyle: r,
    style: s,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? "primary" : o,
    {
      titleId: c
    } = k2i("Dialog.Title");
  let l;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (l = xGl(), t[6] = l) : l = t[6];
  let u;
  t[7] !== r ? (u = [l, r], t[7] = r, t[8] = u) : u = t[8];
  let h;
  return t[9] !== n || t[10] !== a || t[11] !== i || t[12] !== s || t[13] !== u || t[14] !== c ? (h = BNf($s, {
    as: "h2",
    id: c,
    size: "lg",
    color: a,
    ...i,
    rootStyle: u,
    className: "ui-dialog-title",
    style: s,
    children: n
  }), t[9] = n, t[10] = a, t[11] = i, t[12] = s, t[13] = u, t[14] = c, t[15] = h) : h = t[15], h;
}
var HNf = W({
  "DialogTitle.js"() {
    "use strict";

    I(), mw(), o1e(), a8t();
  }
});
import { jsx as T2i, jsxs as WNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { Children as GNf, isValidElement as jNf, useState as bQe, useRef as Xbt, useLayoutEffect as _Ms, useEffect as Zbt, useCallback as bMs, useMemo as E2i } from "./react-runtime/react/esm-index-production.js";
function VNf() {
  if (typeof document > "u" || document.body === null) return !0;
  const e = getComputedStyle(document.documentElement),
    t = e.overflowX === "visible" && e.overflowY === "visible" ? getComputedStyle(document.body) : e;
  return !SMs(t.overflowX) || !SMs(t.overflowY);
}
function qNf(e) {
  const t = GNf.toArray(e).filter(jNf);
  let n = !1,
    i = !1;
  for (let r = 0; r < t.length; r += 1) t[r].type === pMs && (r === 0 && (i = !0), r > 0 && t[r - 1]?.type === gMs && (n = !0, i = !0));
  return {
    headerBeforeContent: n,
    contentHasCompactTopPadding: i
  };
}
function zNf(e) {
  return e === void 0 ? {
    top: 40,
    right: 40,
    bottom: 40,
    left: 40
  } : typeof e == "number" ? {
    top: e,
    right: e,
    bottom: e,
    left: e
  } : {
    top: e.top ?? 0,
    right: e.right ?? 0,
    bottom: e.bottom ?? 0,
    left: e.left ?? 0
  };
}
function HGl(e, t, n = 1024, i = window) {
  const r = i.innerWidth - t.left - t.right,
    s = n !== null ? Math.min(r, n) : r,
    o = i.innerHeight - t.top - t.bottom;
  let a = s,
    c = s / e;
  c > o && (c = o, a = o * e);
  const l = t.left + (r - a) / 2,
    u = t.top + (o - c) / 2;
  return {
    width: a,
    height: c,
    top: u,
    left: l
  };
}
function WGl(e, t, n) {
  return t <= 0 ? "none" : e.map(i => `${i} ${t}ms ${n}`).join(", ");
}
function KNf(e) {
  return e.button === 0 && !e.ctrlKey;
}
function GGl(e) {
  return e.querySelector(jGl) !== null;
}
function yMs(e, t) {
  return e?.ownerDocument ?? t?.ownerDocument ?? (typeof document > "u" ? null : document);
}