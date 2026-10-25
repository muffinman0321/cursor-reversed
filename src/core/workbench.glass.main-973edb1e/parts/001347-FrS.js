function FrS(t) {
  const e = yvi(16),
    {
      children: n,
      count: i,
      title: r,
      titleTone: s,
      tone: o
    } = t,
    a = s === void 0 ? "default" : s,
    l = LrS(),
    c = a === "neutral" ? "secondary" : void 0;
  let u;
  e[0] !== r || e[1] !== o ? (u = o === void 0 ? r : eGe(Vit, {
    tone: o,
    children: r
  }), e[0] = r, e[1] = o, e[2] = u) : u = e[2];
  let d;
  e[3] !== i ? (d = i === void 0 || i === 0 ? null : Iwa(NrS, {
    children: [" ", eGe(Jt, {
      size: "sm",
      weight: "regular",
      color: "quaternary",
      numeric: !0,
      children: i
    })]
  }), e[3] = i, e[4] = d) : d = e[4];
  let h;
  e[5] !== l || e[6] !== c || e[7] !== u || e[8] !== d ? (h = eGe("header", {
    className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n",
    children: Iwa(Jt, {
      as: "div",
      id: l,
      role: "heading",
      "aria-level": 2,
      color: c,
      size: "sm",
      weight: "regular",
      className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
      children: [u, d]
    })
  }), e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h) : h = e[9];
  let p;
  e[10] !== n ? (p = eGe("div", {
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-5cdhqx",
    "data-project-list-rows": !0,
    children: n
  }), e[10] = n, e[11] = p) : p = e[11];
  let f;
  return e[12] !== l || e[13] !== h || e[14] !== p ? (f = Iwa("section", {
    className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-137clkk",
    "aria-labelledby": l,
    "data-project-list-section": !0,
    children: [h, p]
  }), e[12] = l, e[13] = h, e[14] = p, e[15] = f) : f = e[15], f;
}
function BrS(t) {
  const e = yvi(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = eGe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-2lah0s",
    "data-project-list-row": !0,
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function UrS(t) {
  const e = yvi(6);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = eGe("div", {
    "data-project-list-content-inset": !0,
    ...i,
    className: "ui-1qhopif ui-78zum5 ui-h8yej3 ui-euugli ui-9f619 ui-dt5ytf ui-t9g0qb ui-1lg90n0 ui-20eq2h ui-1h3bj18",
    children: n
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function jrS(t) {
  const e = yvi(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = eGe(Jt, {
    as: "div",
    color: "tertiary",
    "data-project-list-empty": !0,
    "data-project-list-empty-presentation": "centered-padded",
    rootStyle: Ykn.empty,
    size: "md",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var Ykn,
  Xkn,
  nip = L({
    "ProjectList.js"() {
      "use strict";

      E(), Kit(), y2(), Ob(), Ykn = {
        gutter: {
          k71WvV: "ui-8ky9kg",
          keTefX: "ui-2imrbv",
          $$css: !0
        },
        sectionStack: {
          kOIVth: "ui-1qhopif",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-1w8q5y7",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-9s6atj",
          $$css: !0
        },
        contentFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-13botnq",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1sudrl5",
          $$css: !0
        },
        empty: {
          kzqmXN: "ui-h8yej3",
          k9WMMc: "ui-2b8uid",
          kLKAdn: "ui-1t8xvyj",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-usxwy5",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        }
      }, Xkn = Object.assign(OrS, {
        ContentInset: UrS,
        Empty: jrS,
        Row: BrS,
        Section: FrS
      });
    }
  });
import { jsx as iip } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $rS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function j5e(t) {
  const e = $rS(34);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    as: s,
    orientation: o,
    spacing: a,
    className: i,
    "aria-hidden": n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = s === void 0 ? "hr" : s,
    c = o === void 0 ? "horizontal" : o,
    u = a === void 0 ? "default" : a;
  let d, h, p, f, g, _, b, y, S;
  e[7] !== l || e[8] !== n || e[9] !== i || e[10] !== c || e[11] !== r || e[12] !== u ? (h = yn(xwa.base, xwa[c], rip[u]), d = EBr, f = r, e[22] !== l ? (g = iip(l, {}), e[22] = l, e[23] = g) : g = e[23], _ = c, b = n ? void 0 : "separator", y = n, S = u, p = pi("ui-divider", h.className, i), e[7] = l, e[8] = n, e[9] = i, e[10] = c, e[11] = r, e[12] = u, e[13] = d, e[14] = h, e[15] = p, e[16] = f, e[17] = g, e[18] = _, e[19] = b, e[20] = y, e[21] = S) : (d = e[13], h = e[14], p = e[15], f = e[16], g = e[17], _ = e[18], b = e[19], y = e[20], S = e[21]);
  let k;
  return e[24] !== d || e[25] !== h.style || e[26] !== p || e[27] !== f || e[28] !== g || e[29] !== _ || e[30] !== b || e[31] !== y || e[32] !== S ? (k = iip(d, {
    ...f,
    render: g,
    orientation: _,
    role: b,
    "aria-hidden": y,
    "data-spacing": S,
    className: p,
    style: h.style
  }), e[24] = d, e[25] = h.style, e[26] = p, e[27] = f, e[28] = g, e[29] = _, e[30] = b, e[31] = y, e[32] = S, e[33] = k) : k = e[33], k;
}
var xwa,
  rip,
  Awa = L({
    "Divider.js"() {
      "use strict";

      E(), Za(), rv(), XJh(), xwa = {
        base: {
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kWkggS: "ui-1m4ooaa",
          kmuXW: "ui-2lah0s",
          kH6xsr: "ui-3ct3a4",
          $$css: !0
        },
        horizontal: {
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-jm9jq1",
          keoZOQ: "ui-15509da",
          k1K539: "ui-1kglw5y",
          keTefX: "ui-1lziwak",
          k71WvV: "ui-14z9mp",
          $$css: !0
        },
        vertical: {
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-t7dq6l",
          kSGwAc: "ui-kh2ocl",
          keTefX: "ui-beuacx",
          k71WvV: "ui-m4jaby",
          keoZOQ: "ui-dj266r",
          k1K539: "ui-at24cr",
          $$css: !0
        }
      }, rip = {
        default: {
          "--ui-divider-spacing": "ui-gfifvj",
          $$css: !0
        },
        none: {
          "--ui-divider-spacing": "ui-11r272b",
          $$css: !0
        }
      };
    }
  });
function m0t(t, e) {
  switch (t) {
    case "ArrowLeft":
      return e === "rtl" ? "end" : "start";
    case "ArrowRight":
      return e === "rtl" ? "start" : "end";
    default:
      return null;
  }
}
function HrS(t, e) {
  return e === "rtl" ? -t : t;
}
var Y$t = L({
  "inline-direction.js"() {
    "use strict";

    E();
  }
});
function WrS({
  surface: t = "default"
} = {}) {
  return [aip, Rwa.root, t === "embedded" ? Rwa.embedded : null];
}
function GrS() {
  return uip.root;
}
function qrS() {
  return Svi.root;
}
function zrS(t = null) {
  return t === null ? Svi.viewport : [Svi.viewport, Svi.viewportScrollPadding(`${t.topPx}px`, `${t.bottomPx}px`)];
}
function VrS() {
  return dip.root;
}
function KrS() {
  return cip.root;
}
function YrS() {
  return pip.root;
}
function XrS() {
  return mip.root;
}
function sip() {
  return gip.root;
}
function oip() {
  return _ip.root;
}
function QrS() {
  return vip.root;
}