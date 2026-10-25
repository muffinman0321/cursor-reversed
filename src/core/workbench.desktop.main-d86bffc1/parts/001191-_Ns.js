function _Ns(e) {
  const t = W$f(34);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    as: s,
    orientation: o,
    spacing: a,
    className: i,
    "aria-hidden": n,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = s === void 0 ? "hr" : s,
    l = o === void 0 ? "horizontal" : o,
    u = a === void 0 ? "default" : a;
  let h, p, g, f, v, b, y, w, E;
  t[7] !== c || t[8] !== n || t[9] !== i || t[10] !== l || t[11] !== r || t[12] !== u ? (p = Pn(bNs.base, bNs[l], CQl[u]), h = POi, f = r, t[22] !== c ? (v = wQl(c, {}), t[22] = c, t[23] = v) : v = t[23], b = l, y = n ? void 0 : "separator", w = n, E = u, g = ri("ui-divider", p.className, i), t[7] = c, t[8] = n, t[9] = i, t[10] = l, t[11] = r, t[12] = u, t[13] = h, t[14] = p, t[15] = g, t[16] = f, t[17] = v, t[18] = b, t[19] = y, t[20] = w, t[21] = E) : (h = t[13], p = t[14], g = t[15], f = t[16], v = t[17], b = t[18], y = t[19], w = t[20], E = t[21]);
  let x;
  return t[24] !== h || t[25] !== p.style || t[26] !== g || t[27] !== f || t[28] !== v || t[29] !== b || t[30] !== y || t[31] !== w || t[32] !== E ? (x = wQl(h, {
    ...f,
    render: v,
    orientation: b,
    role: y,
    "aria-hidden": w,
    "data-spacing": E,
    className: g,
    style: p.style
  }), t[24] = h, t[25] = p.style, t[26] = g, t[27] = f, t[28] = v, t[29] = b, t[30] = y, t[31] = w, t[32] = E, t[33] = x) : x = t[33], x;
}
var bNs,
  CQl,
  yNs = W({
    "Divider.js"() {
      "use strict";

      I(), Ac(), Tf(), _Yl(), bNs = {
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
      }, CQl = {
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
function GQe(e, t) {
  switch (e) {
    case "ArrowLeft":
      return t === "rtl" ? "end" : "start";
    case "ArrowRight":
      return t === "rtl" ? "start" : "end";
    default:
      return null;
  }
}
function G$f(e, t) {
  return t === "rtl" ? -e : e;
}
var Tyt = W({
  "inline-direction.js"() {
    "use strict";

    I();
  }
});
function j$f({
  surface: e = "default"
} = {}) {
  return [EQl, SNs.root, e === "embedded" ? SNs.embedded : null];
}
function V$f() {
  return AQl.root;
}
function q$f() {
  return Exn.root;
}
function z$f(e = null) {
  return e === null ? Exn.viewport : [Exn.viewport, Exn.viewportScrollPadding(`${e.topPx}px`, `${e.bottomPx}px`)];
}
function K$f() {
  return RQl.root;
}
function Y$f() {
  return xQl.root;
}
function X$f() {
  return DQl.root;
}
function Z$f() {
  return PQl.root;
}
function TQl() {
  return NQl.root;
}
function Q$f() {
  return FQl.root;
}
function J$f() {
  return OQl.root;
}
var CFi,
  EQl,
  IQl,
  TFi,
  AR,
  SNs,
  jQe,
  Eyt,
  xQl,
  Iyt,
  AQl,
  EFi,
  Exn,
  RQl,
  xyt,
  IFi,
  MQl,
  DQl,
  PQl,
  Ayt,
  VQe,
  eHf,
  LQl,
  A_e,
  NQl,
  OQl,
  Ryt,
  FQl,
  BQl,
  UQl,
  $Ql,
  kNs,
  Cde,
  Myt,
  HQl,
  qQe,
  Dyt,
  Zee,
  RR,
  WQl = W({
    "Sidebar.stylex.js"() {
      "use strict";

      I(), CFi = "var(--ui-sidebar-action-icon-size, var(--cursor-spacing-3-25))", EQl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, IQl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, TFi = {
        text: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-3nfvp2",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1psdjfh",
          kwRFfy: "ui-1czcfko",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        title: {
          kB7OPa: "ui-pxznwl",
          kzQI83: "ui-1ikap7u",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-1t8xbu",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        inlineSubtitle: {
          kB7OPa: "ui-pxznwl",
          kzQI83: "ui-gyuaek",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-1t8xbu",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kSiTet: "ui-197sbye",
          $$css: !0
        }
      }, AR = {
        root: {
          kB7OPa: "ui-pxznwl",
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-rwwbop",
          kjj79g: "ui-1nhvcw1",
          kGNEyG: "ui-6s0dn4 ui-1c9koc",
          kOIVth: "ui-1psdjfh",
          kLKAdn: "ui-1lmzoqf",
          kpe85a: "ui-1ut042w",
          kGO01o: "ui-rxz9lm",
          kE3dHu: "ui-fa7pw",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-1m7fhj7",
          kWkggS: "ui-jbqb8w",
          "--ui-sidebar-row-fill": "ui-1fbvnh0 ui-1grbih3 ui-1kmj1h1 ui-1g53q2u ui-cc0x11 ui-da3rl ui-1kv53jb ui-hu3rvh ui-18ow6xe",
          "--ui-sidebar-row-ring": "ui-3uc5ca ui-1lp5z5y",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1y3wzot",
          kLBHJ3: "ui-b0dqd5",
          k5Ofw7: "ui-hq5o37",
          k75S9Q: "ui-hlgyad",
          kPB484: "ui-1oz84xu",
          km8f2m: "ui-kk1bqk",
          kxmVGU: "ui-2hztxu",
          kLkRvE: "ui-4p2mvu",
          ktNmms: "ui-ju5xc4",
          kkrTdU: "ui-1ypdohk ui-lq6v ui-awcn4a",
          kfzvcC: "ui-67bb7w ui-5e4b02",
          kGuDYH: "ui-1q7xuug",
          k9WMMc: "ui-dpxx8g",
          "--ui-sidebar-menu-button-text-color": "ui-1p1tlvq ui-ucmcg0 ui-d5a4lu ui-1derumx",
          "--ui-sidebar-menu-button-icon-color": "ui-1fox58b ui-5x9u34 ui-p71jkd ui-1jai8n3",
          kMwMTN: "ui-e4jd3t",
          k1ekBW: "ui-13b0p5u",
          kKVMdj: "ui-1a5igra",
          k3aq6I: "ui-1c071of ui-vimg57",
          k3XXqK: "ui-1t137rt ui-hlp2gg ui-i5y0ii",
          kGVxlE: "ui-1gnnqk1 ui-r9r2s9 ui-1xk3k8f",
          kSiTet: "ui-1hc1fzr ui-17erz03",
          $$css: !0
        },
        trigger: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1h91t0o",
          kOIVth: "ui-1psdjfh",
          kSGwAc: "ui-kh2ocl",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          keoZOQ: "ui-14heq0",
          k1K539: "ui-1vidsky",
          kLKAdn: "ui-1lmzoqf",
          kGO01o: "ui-rxz9lm",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          k3XXqK: "ui-1t137rt ui-hlp2gg ui-i5y0ii",
          kGVxlE: "ui-1gnnqk1 ui-r9r2s9 ui-1xk3k8f",
          $$css: !0
        },
        interactionStatic: {
          "--ui-sidebar-row-fill": "ui-1fbvnh0",
          "--ui-sidebar-menu-button-text-color": "ui-1p1tlvq ui-ucmcg0 ui-d5a4lu ui-1derumx ui-1cbd2cg ui-btgl5u",
          $$css: !0
        },
        tilesetHighlight: {
          "--ui-sidebar-row-fill": "ui-ly2x9x ui-1grbih3 ui-1kmj1h1 ui-6u2nut ui-n56rj9 ui-da3rl ui-1kv53jb ui-hu3rvh ui-18ow6xe",
          $$css: !0
        },
        iconWrapper: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1h43c06",
          kZKoxP: "ui-1e9857e",
          keoZOQ: "ui-dj266r",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          kMwMTN: "ui-1bxx7pu",
          $$css: !0
        },
        iconPlaceholder: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-1lliihq",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1h43c06",
          kZKoxP: "ui-1e9857e",
          $$css: !0
        },
        icon: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          k1ekBW: "ui-13b0p5u",
          "--icon-size": "ui-6a8aep",
          keoZOQ: "ui-dj266r ui-13wgd4i",
          $$css: !0
        },
        iconElement: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kGuDYH: "ui-q476sv",
          kLWn49: "ui-14ju556",
          $$css: !0
        },
        statusIcon: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        },
        content: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5 ui-plba2r",
          kXwgrk: "ui-dt5ytf",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        contentStaticCompact: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        },
        label: {
          k9WMMc: "ui-1yc453h",
          k1xSpc: "ui-1lliihq ui-plba2r",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kLWn49: "ui-1ja60sm",
          k1ekBW: "ui-13b0p5u",
          kB7OPa: "ui-9f619",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kN2L0X: "ui-ebhuq6",
          kHjlTd: "ui-1h4wwuj",
          kTgw9: "ui-1lldw8n",
          $$css: !0
        },
        labelText: {
          kGuDYH: "ui-1q7xuug",
          $$css: !0
        },
        loadingText: {
          kB7OPa: "ui-pxznwl",
          kVAEAm: "ui-1n2onr6",
          kMwMTN: "ui-19co3pv",
          kfSwDN: "ui-87ps6o",
          kQmYQc: "ui-1ehclkv",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k75S9Q: "ui-1wlytlt",
          k96MEf: "ui-1knuo7r",
          kcTAPf: "ui-kjykve",
          kgzTxl: "ui-1nso5l1",
          kPB484: "ui-1tlwk5x",
          kLkRvE: "ui-33nkpq",
          $$css: !0
        },
        loadingLabel: {
          kOlAkY: "ui-1xwfa7x",
          $$css: !0
        },
        loadingDescription: {
          kOlAkY: "ui-pxez2c",
          $$css: !0
        },
        descriptionRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        description: {
          k9WMMc: "ui-1yc453h",
          kLWn49: "ui-1ja60sm",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kN2L0X: "ui-ebhuq6",
          kHjlTd: "ui-1h4wwuj",
          kTgw9: "ui-1lldw8n",
          k1ekBW: "ui-13b0p5u",
          $$css: !0
        },
        descriptionWithAdornment: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-14atkfc",
          $$css: !0
        },
        descriptionAdornment: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-v5sl7z",
          $$css: !0
        },
        end: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5 ui-plba2r",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kZKoxP: "ui-1e9857e",
          kmuXW: "ui-2lah0s",
          keTefX: "ui-vc5jky",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          kSGwAc: "ui-1oa3qoh ui-1u45k0",
          $$css: !0
        },
        endCollection: {
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          $$css: !0
        },
        paginatedEnd: {
          kpe85a: "ui-1xpa7k",
          $$css: !0
        },
        endIcon: {
          kB7OPa: "ui-pxznwl",
          "--icon-size": "ui-a35da1",
          kMwMTN: "ui-scuw3h",
          kSiTet: "ui-1hc1fzr ui-5m48cg ui-rzqc54",
          $$css: !0
        },
        endRest: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-jp7ctv ui-1djjqeo",
          $$css: !0
        },
        actions: {
          kB7OPa: "ui-1afcbsf",
          k1xSpc: "ui-78zum5 ui-1owx8gf",
          kVAEAm: "ui-10l6tqk ui-16yrpgt",
          kt4wiu: "ui-tijo5x",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kOIVth: "ui-11twubx",
          kCygrm: "ui-b5mbof ui-8jpqtp",
          kpMQ02: "ui-1oqq3xq",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-43mhey",
          keoZOQ: "ui-id0cuv",
          km5ZXQ: "ui-1w1bjr4",
          k1K539: "ui-1oysqdc",
          koQZXg: "ui-52qpts",
          kSiTet: "ui-g01cxk ui-3orwod ui-2soi1h",
          k33iCy: "ui-lshs6z ui-1lrwmjn ui-25wzaz",
          kfzvcC: "ui-47corl ui-1irjmig",
          $$css: !0
        },
        actionsControl: {
          kVAEAm: "ui-1n2onr6",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          kfzvcC: "ui-67bb7w ui-7gqb9v ui-1h5qpo7",
          k33iCy: "ui-iodxq",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1yf6ymi",
          kLBHJ3: "ui-m9hx9l",
          k5Ofw7: "ui-qzdnjc",
          k75S9Q: "ui-107lylq",
          $$css: !0
        },
        actionsCollection: {
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-1e94bgo",
          kAzted: "ui-t6xkjb",
          kskxy: "ui-12gelk6",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          $$css: !0
        },
        actionsItem: {
          kB7OPa: "ui-pxznwl",
          kfzvcC: "ui-67bb7w",
          $$css: !0
        }
      }, SNs = {
        root: {
          "--_sidebar-width": "ui-1cla1tg",
          "--_sidebar-width-collapsed": "ui-18gukql",
          "--ui-sidebar-accessory-box": "ui-1r2r7tk",
          "--ui-sidebar-leading-icon-size": "ui-1akotjr",
          "--ui-sidebar-trailing-icon-size": "ui-1vla5ib",
          "--ui-sidebar-action-box": "ui-hzt0dp",
          "--ui-sidebar-action-icon-size": "ui-11v4w8u",
          "--ui-sidebar-inset": "ui-p3uyly",
          "--ui-sidebar-row-nest-inset": "ui-1jg1nrr",
          "--ui-sidebar-drop-target-color": "ui-2pt9n4",
          "--ui-sidebar-row-fg": "ui-ibl2gz",
          "--ui-sidebar-row-fg-emphasis": "ui-zsl1mv",
          "--ui-sidebar-row-fg-muted": "ui-tip2cw",
          "--ui-sidebar-row-icon": "ui-10tgfj7",
          "--ui-sidebar-row-icon-emphasis": "ui-cpzk69",
          "--ui-sidebar-row-icon-muted": "ui-ya3s6u",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kmuXW: "ui-2lah0s",
          kZKoxP: "ui-5yr21d",
          kzqmXN: "ui-scjat9 ui-1b74jn4",
          kWkggS: "ui-qju7qh",
          ke9TFa: "ui-1lun4ml ui-1ru65rx",
          k8ry5P: "ui-18b5jzi ui-142pwda",
          kBCPoo: "ui-5q6521 ui-17blhfn",
          k2ei4v: "ui-14e42zd ui-18yq7um",
          kVhnKS: "ui-stzfhl ui-1p24sbi",
          kGJrpR: "ui-1mi4oqr ui-1fooyq5",
          kVAEAm: "ui-1uhb9sk ui-1ye9j7b",
          k1ekBW: "ui-xrbq2n ui-1q5y0s4",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-9lcvmn",
          $$css: !0
        },
        embedded: {
          kWkggS: "ui-jbqb8w",
          kBCPoo: "ui-1o3jo1z",
          kGJrpR: "ui-v5lvn5",
          $$css: !0
        }
      }, jQe = {
        icon: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        draft: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        inProgress: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        progressTrack: {
          kSiTet: "ui-12tttym",
          $$css: !0
        },
        progressFill: {
          kSiTet: "ui-yd83as",
          $$css: !0
        },
        needsAttention: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        done: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        }
      }, Eyt = {
        root: {
          "--ui-sidebar-top-bar-horizontal-padding": "ui-1w0vk0i",
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kZKoxP: "ui-19ip0d3",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1ex26u",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1w6r387",
          $$css: !0
        },
        icons: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-cgtm4r",
          $$css: !0
        },
        iconsFill: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          $$css: !0
        },
        iconsLeftWithTrafficLights: {
          keTefX: "ui-1lziwak",
          $$css: !0
        },
        iconsRight: {
          keTefX: "ui-vc5jky",
          $$css: !0
        },
        trafficLightsSpacer: {
          kB7OPa: "ui-pxznwl",
          kzqmXN: "ui-w53nng",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, xQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-13ly8rp",
          kwRFfy: "ui-k9espv",
          kGO01o: "ui-1xlntvz",
          kZCmMZ: "ui-m8xwu7",
          $$css: !0
        }
      }, Iyt = {
        root: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-t1q3vd",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-8fiw5y",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        trafficLights: {
          kXwgrk: "ui-1q0g3np",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        regionActions: {
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-e4h383",
          kwRFfy: "ui-k9espv",
          kGO01o: "ui-s0kpd",
          kZCmMZ: "ui-m8xwu7",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-16stqrj ui-b8zt6x",
          $$css: !0
        },
        regionActionsNoScrolledDivider: {
          kL6WhQ: "ui-16stqrj",
          $$css: !0
        },
        icons: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        content: {
          kB7OPa: "ui-pxznwl",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      }, AQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-e4h383",
          kwRFfy: "ui-k9espv",
          kGO01o: "ui-s0kpd",
          kZCmMZ: "ui-m8xwu7",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-16stqrj ui-b8zt6x",
          $$css: !0
        }
      }, EFi = {
        root: {
          kB7OPa: "ui-pxznwl",
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          krVfgx: "ui-1ey2m1c",
          kzqmXN: "ui-jwey39",
          kkrTdU: "ui-icojor",
          kWkggS: "ui-jbqb8w",
          kY2c9j: "ui-1n327nk",
          kWgvks: "ui-1u29bwd",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          k3foIR: "ui-1m1drc7",
          k8Iv0R: "ui-1xrz1ek",
          kkgrvl: "ui-10trgul",
          ks3ayO: "ui-yhc2n1 ui-3kvmaz",
          kGK3vK: "ui-177bam",
          $$css: !0
        },
        sideLeft: {
          kt4wiu: "ui-3jqbo8",
          kH8aOt: "ui-1unh1gc",
          $$css: !0
        },
        sideRight: {
          kLqNvP: "ui-8i1ji6",
          kc1e00: "ui-1iygr5g",
          $$css: !0
        }
      }, Exn = {
        root: {
          kB7OPa: "ui-pxznwl",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          kAzted: "ui-2lwn1j",
          k3XXqK: "ui-1t137rt ui-hlp2gg ui-i5y0ii",
          $$css: !0
        },
        viewport: {
          kB7OPa: "ui-pxznwl",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-k9espv",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-m8xwu7",
          $$css: !0
        },
        viewportScrollPadding: (e, t) => [{
          kaPefq: e != null ? "ui-vgfjn3" : e,
          k9lH4S: t != null ? "ui-q8lx3x" : t,
          $$css: !0
        }, {
          "--x-scrollPaddingTop": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e),
          "--x-scrollPaddingBottom": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t)
        }]
      }, RQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          khm7nJ: "ui-11s4w99",
          $$css: !0
        }
      }, xyt = {
        root: Iyt.root,
        trafficLights: Iyt.trafficLights,
        regionActions: Iyt.regionActions,
        regionActionsNoScrolledDivider: Iyt.regionActionsNoScrolledDivider,
        icons: Iyt.icons,
        content: Iyt.content
      }, IFi = {
        root: EFi.root,
        sideLeft: EFi.sideLeft,
        sideRight: EFi.sideRight
      }, MQl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, DQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-wrq7xb",
          k7Eaqz: "ui-euugli",
          kaIpWk: "ui-1m7fhj7",
          kMeerF: "ui-1k57tk5 ui-p08swy",
          k3XXqK: "ui-1t137rt ui-gumkl",
          kjBf7l: "ui-8r3k6q",
          kInvED: "ui-1wfwxd8 ui-ak544s",
          $$css: !0
        }
      }, PQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-2lwn1j",
          kGO01o: "ui-1qtt51g",
          $$css: !0
        }
      }, Ayt = {
        content: {
          kB7OPa: "ui-pxznwl",
          kXwgrk: "ui-1q0g3np",
          $$css: !0
        },
        label: {
          kB7OPa: "ui-pxznwl",
          kSiTet: "ui-1hc1fzr",
          k33iCy: "ui-npuxes",
          $$css: !0
        },
        icon: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          "--icon-size": "ui-6a8aep",
          $$css: !0
        },
        iconWrapper: {
          k1xSpc: "ui-rvj5dj",
          kgQiWS: "ui-1ku5rj1",
          "--ui-sidebar-fold-reveal": "ui-p6r82k ui-11sbhuf ui-1nboklu",
          $$css: !0
        },
        iconSwapHidden: {
          kJuA4N: "ui-175mniq",
          kSiTet: "ui-1plyqt6",
          $$css: !0
        },
        leadingFoldIcon: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          "--icon-size": "ui-6a8aep",
          kJuA4N: "ui-175mniq",
          kSiTet: "ui-nix1g5",
          k3aq6I: "ui-9tu13d ui-18vm6j1",
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-a1l3pf",
          $$css: !0
        }
      }, VQe = {
        root: Eyt.root,
        icons: Eyt.icons,
        iconsFill: Eyt.iconsFill,
        iconsLeftWithTrafficLights: Eyt.iconsLeftWithTrafficLights,
        iconsRight: Eyt.iconsRight,
        trafficLightsSpacer: Eyt.trafficLightsSpacer
      }, eHf = {
        icon: jQe.icon,
        draft: jQe.draft,
        inProgress: jQe.inProgress,
        progressTrack: jQe.progressTrack,
        progressFill: jQe.progressFill,
        needsAttention: jQe.needsAttention,
        done: jQe.done
      }, LQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-wrq7xb",
          kaIpWk: "ui-1m7fhj7",
          kMeerF: "ui-1k57tk5 ui-p08swy",
          k3XXqK: "ui-1t137rt ui-gumkl",
          kjBf7l: "ui-8r3k6q",
          kInvED: "ui-1wfwxd8 ui-ak544s",
          $$css: !0
        }
      }, A_e = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5 ui-1ovv39d",
          kXwgrk: "ui-dt5ytf",
          kjj79g: "ui-l56j7k",
          kVAEAm: "ui-1n2onr6",
          kOIVth: "ui-137clkk",
          kLKAdn: "ui-1r7hsth",
          kwRFfy: "ui-7or55j",
          kGO01o: "ui-v83nkq ui-qq7hz6",
          kZCmMZ: "ui-16uwt0m",
          kaIpWk: "ui-1e1y6u3",
          kfSwDN: "ui-87ps6o",
          kAzted: "ui-1e2fo0g ui-2y3gdz",
          kkrTdU: "ui-t0e3qv ui-t28msr",
          $$css: !0
        },
        trigger: {
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          kaIpWk: "ui-1e1y6u3",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-14ytart ui-mv0j1j",
          kInvED: "ui-1wfwxd8 ui-1bqaal",
          $$css: !0
        },
        main: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1psdjfh",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        mainCollection: {
          kGNEyG: "ui-6s0dn4",
          kAzted: "ui-4jlmx6",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          $$css: !0
        },
        text: {
          kB7OPa: "ui-pxznwl",
          kZCmMZ: "ui-1c1uobl",
          kfzvcC: "ui-aeeiqk",
          $$css: !0
        },
        textSize: {
          kGuDYH: "ui-mx7h43",
          kLWn49: "ui-dgwhil",
          $$css: !0
        },
        subline: {
          kB7OPa: "ui-pxznwl",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kGuDYH: "ui-1k6wstc",
          kLWn49: "ui-132q4wb",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-4b2ntj",
          kSiTet: "ui-197sbye",
          kfzvcC: "ui-aeeiqk",
          $$css: !0
        },
        chevron: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          "--icon-size": "ui-1llsu7x",
          k1xSpc: "ui-1s85apg ui-gzuj9",
          k3aq6I: "ui-7p49u4 ui-111saq9",
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-a1l3pf",
          $$css: !0
        },
        actions: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-5cdhqx",
          k7Eaqz: "ui-xm1jab",
          kAzted: "ui-1gispj9",
          keTefX: "ui-vc5jky",
          kmuXW: "ui-2lah0s",
          kVAEAm: "ui-1n2onr6",
          kSiTet: "ui-g01cxk ui-1pu48du ui-1nikwbc ui-l74yd5 ui-icuoxk ui-1ek5uma ui-d7u97p",
          $$css: !0
        },
        actionsCollection: {
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-1e94bgo",
          kAzted: "ui-t6xkjb",
          kskxy: "ui-12gelk6",
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          $$css: !0
        },
        actionButton: {
          kzqmXN: "ui-pxtc9w",
          kZKoxP: "ui-mbbc8j",
          $$css: !0
        }
      }, NQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          k7Eaqz: "ui-euugli",
          kGO01o: "ui-1qtt51g",
          $$css: !0
        }
      }, OQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          keoZOQ: "ui-1e66mq1",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-1vnbkiq",
          keTefX: "ui-1lziwak",
          $$css: !0
        }
      }, Ryt = {
        root: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-3nfvp2",
          k7Eaqz: "ui-euugli ui-fkjtpe",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          ks0D6T: "ui-193iq5w ui-cblw0 ui-1wldgny",
          kmuXW: "ui-2lah0s ui-ofdsnj ui-fr2qd2",
          kXwgrk: "ui-1q0g3np ui-1a29it8 ui-15g7y82",
          kXLuUW: "ui-11njtxf ui-1n6y68x",
          kAzted: "ui-2lwn1j ui-qefqfd",
          kjj79g: "ui-1nhvcw1 ui-1yxk56k",
          $$css: !0
        },
        iconWrap: {
          kB7OPa: "ui-pxznwl",
          k1xSpc: "ui-3nfvp2",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        icon: {
          kB7OPa: "ui-pxznwl",
          kmuXW: "ui-2lah0s",
          "--icon-size": "ui-a35da1",
          kXLuUW: "ui-xymvpz",
          $$css: !0
        },
        label: {
          kB7OPa: "ui-pxznwl",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-o5v014",
          kSiTet: "ui-197sbye",
          $$css: !0
        },
        inlineInMenuButton: {
          keTefX: "ui-17wpum1",
          $$css: !0
        },
        trailingInMenuButton: {
          kSiTet: "ui-1hc1fzr ui-auzn1t",
          kfzvcC: "ui-1gz5vtc",
          $$css: !0
        }
      }, FQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          kH6xsr: "ui-3ct3a4",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-wrq7xb",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, BQl = {
        root: {
          kB7OPa: "ui-pxznwl",
          kH6xsr: "ui-3ct3a4",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, UQl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, $Ql = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, kNs = {
        root: LQl.root,
        marker: UQl
      }, Cde = {
        root: A_e.root,
        trigger: A_e.trigger,
        main: A_e.main,
        mainCollection: A_e.mainCollection,
        text: A_e.text,
        textSize: A_e.textSize,
        subline: A_e.subline,
        chevron: A_e.chevron,
        actions: A_e.actions,
        actionsCollection: A_e.actionsCollection,
        actionButton: A_e.actionButton,
        marker: $Ql
      }, Myt = {
        root: Ryt.root,
        iconWrap: Ryt.iconWrap,
        icon: Ryt.icon,
        label: Ryt.label,
        inlineInMenuButton: Ryt.inlineInMenuButton,
        trailingInMenuButton: Ryt.trailingInMenuButton
      }, HQl = {
        root: BQl.root
      }, qQe = {
        content: Ayt.content,
        label: Ayt.label,
        iconWrapper: Ayt.iconWrapper,
        icon: Ayt.icon,
        iconSwapHidden: Ayt.iconSwapHidden,
        leadingFoldIcon: Ayt.leadingFoldIcon,
        marker: MQl
      }, Dyt = {
        text: TFi.text,
        title: TFi.title,
        inlineSubtitle: TFi.inlineSubtitle
      }, Zee = {
        marker: IQl,
        root: AR.root,
        interactionStatic: AR.interactionStatic,
        tilesetHighlight: AR.tilesetHighlight,
        trigger: AR.trigger,
        iconWrapper: AR.iconWrapper,
        iconPlaceholder: AR.iconPlaceholder,
        icon: AR.icon,
        iconElement: AR.iconElement,
        statusIcon: AR.statusIcon,
        content: AR.content,
        contentStaticCompact: AR.contentStaticCompact,
        label: AR.label,
        labelText: AR.labelText,
        loadingText: AR.loadingText,
        loadingLabel: AR.loadingLabel,
        loadingDescription: AR.loadingDescription,
        descriptionRow: AR.descriptionRow,
        description: AR.description,
        descriptionWithAdornment: AR.descriptionWithAdornment,
        descriptionAdornment: AR.descriptionAdornment,
        end: AR.end,
        endCollection: AR.endCollection,
        paginatedEnd: AR.paginatedEnd,
        actions: AR.actions,
        actionsControl: AR.actionsControl,
        actionsCollection: AR.actionsCollection
      }, RR = {
        ...Zee,
        endIcon: AR.endIcon,
        endRest: AR.endRest,
        actionsItem: AR.actionsItem
      };
    }
  });
import { jsx as tHf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nHf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iHf(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function rHf(e) {
  if (e === void 0) return;
  const t = {
    ...e
  };
  for (const n of Object.keys(jQl)) Reflect.deleteProperty(t, n);
  return t;
}
function GQl(e) {
  const t = nHf(29);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    children: n,
    className: i,
    collapsedHeight: c,
    expanded: s,
    ref: o,
    style: a,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  const l = c === void 0 ? 0 : c;
  let u, h, p, g, f;
  if (t[8] !== i || t[9] !== l || t[10] !== r || t[11] !== s || t[12] !== o || t[13] !== a) {
    const E = iHf(l),
      x = E !== "0px",
      A = Pn(B8t.root, s ? B8t.expanded : [B8t.collapsed, x ? B8t.collapsedCustomHeight : B8t.collapsedZeroHeight]),
      M = rHf(a);
    u = M !== void 0 || A.style !== void 0 || x ? {
      ...M,
      ...A.style,
      ...(x ? {
        "--ui-sidebar-collapse-height": E
      } : void 0)
    } : void 0, h = r, p = o, g = !s, f = ri(A.className, i), t[8] = i, t[9] = l, t[10] = r, t[11] = s, t[12] = o, t[13] = a, t[14] = u, t[15] = h, t[16] = p, t[17] = g, t[18] = f;
  } else u = t[14], h = t[15], p = t[16], g = t[17], f = t[18];
  const v = !s || void 0,
    b = s || void 0,
    y = s ? void 0 : !0;
  let w;
  return t[19] !== n || t[20] !== u || t[21] !== h || t[22] !== p || t[23] !== g || t[24] !== f || t[25] !== v || t[26] !== b || t[27] !== y ? (w = tHf("div", {
    ...h,
    ref: p,
    "aria-hidden": g,
    className: f,
    "data-collapsed": v,
    "data-expanded": b,
    "data-sidebar-collapse-clip": "",
    inert: y,
    style: u,
    children: n
  }), t[19] = n, t[20] = u, t[21] = h, t[22] = p, t[23] = g, t[24] = f, t[25] = v, t[26] = b, t[27] = y, t[28] = w) : w = t[28], w;
}