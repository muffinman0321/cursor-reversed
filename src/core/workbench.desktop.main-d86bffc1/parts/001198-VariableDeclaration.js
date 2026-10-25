var p2s,
  qjf = W({
    "TranscriptCardHeaderDescription.js"() {
      "use strict";

      I(), mw(), XQe(), p2s = {
        root: {
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        clamp2: {
          k1xSpc: "ui-104kibb",
          kJFfOR: "ui-1h7i4cw",
          kgKLqz: "ui-1ua5tub",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        }
      };
    }
  });
import { jsx as Yeu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zjf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Kjf(e) {
  return [Pxn.button, e ? Pxn.buttonOpen : null];
}
function Yjf(e) {
  const t = zjf(13),
    {
      expanded: n,
      onClick: i,
      label: r
    } = e;
  $yt("TranscriptCard.HeaderExpand");
  let s;
  t[0] !== n ? (s = Pn(Kjf(n)), t[0] = n, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== i ? (a = p => {
    p.stopPropagation(), i(), p.detail > 0 && p.currentTarget.blur();
  }, t[2] = i, t[3] = a) : a = t[3];
  const c = a,
    l = n ? Pxn.chevronOpen : null;
  let u;
  t[4] !== l ? (u = Yeu(ki, {
    "aria-hidden": !0,
    name: "chevron-right",
    rootStyle: [Pxn.chevron, l],
    size: 10
  }), t[4] = l, t[5] = u) : u = t[5];
  let h;
  return t[6] !== o.className || t[7] !== o.style || t[8] !== n || t[9] !== c || t[10] !== r || t[11] !== u ? (h = Yeu("button", {
    type: "button",
    "aria-expanded": n,
    "aria-label": r,
    className: o.className,
    "data-component": "transcript-card-header-expand",
    style: o.style,
    onClick: c,
    children: u
  }), t[6] = o.className, t[7] = o.style, t[8] = n, t[9] = c, t[10] = r, t[11] = u, t[12] = h) : h = t[12], h;
}
var Pxn,
  Xjf = W({
    "TranscriptCardHeaderExpand.js"() {
      "use strict";

      I(), Ac(), XQe(), ip(), Pxn = {
        button: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMwMTN: "ui-1lbmi28",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          kSiTet: "ui-g01cxk ui-1o7uuvo ui-25t5g8 ui-15aqy90",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        buttonOpen: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        chevron: {
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        chevronOpen: {
          k3aq6I: "ui-1iffjtl",
          $$css: !0
        }
      };
    }
  });
import { jsx as Zjf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Qjf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jjf(e) {
  const t = Qjf(7),
    {
      children: n,
      color: i
    } = e,
    r = i === void 0 ? "tertiary" : i;
  $yt("TranscriptCard.HeaderIcon");
  let s;
  t[0] !== r ? (s = Pn(e3i.root, r === "primary" ? e3i.primary : r === "secondary" ? e3i.secondary : null), t[0] = r, t[1] = s) : s = t[1];
  const o = s;
  let a;
  return t[2] !== o.className || t[3] !== o.style || t[4] !== n || t[5] !== r ? (a = Zjf("span", {
    className: o.className,
    "data-component": "transcript-card-header-icon",
    "data-color": r,
    style: o.style,
    children: n
  }), t[2] = o.className, t[3] = o.style, t[4] = n, t[5] = r, t[6] = a) : a = t[6], a;
}
var e3i,
  eVf = W({
    "TranscriptCardHeaderIcon.js"() {
      "use strict";

      I(), Ac(), XQe(), e3i = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        primary: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        }
      };
    }
  });
import { jsx as tVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iVf(e) {
  const t = nVf(3),
    {
      children: n
    } = e;
  $yt("TranscriptCard.HeaderLeading");
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-pkkfsy ui-4jlmx6"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = tVf("div", {
    className: r.className,
    "data-component": "transcript-card-header-leading",
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var rVf = W({
  "TranscriptCardHeaderLeading.js"() {
    "use strict";

    I(), XQe();
  }
});
import { jsx as Xeu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oVf(e) {
  const t = sVf(16),
    {
      children: n,
      tone: i,
      truncate: r,
      title: s
    } = e,
    o = i === void 0 ? "secondary" : i,
    a = r === void 0 ? !0 : r;
  $yt("TranscriptCard.HeaderTitle");
  const c = e.shimmer === !0,
    l = s ?? (a && typeof n == "string" ? n : void 0),
    u = o === "primary" ? "primary" : "secondary",
    h = c || void 0,
    p = a || void 0,
    g = a ? t3i.truncateClamp : null;
  let f;
  t[0] !== g ? (f = [t3i.root, t3i.railLineHeight, g], t[0] = g, t[1] = f) : f = t[1];
  const v = o === "primary" ? "medium" : "regular";
  let b;
  t[2] !== n || t[3] !== e.children || t[4] !== e.shimmer || t[5] !== o ? (b = e.shimmer === !0 ? Xeu(Oyt, {
    color: o,
    children: e.children
  }) : n, t[2] = n, t[3] = e.children, t[4] = e.shimmer, t[5] = o, t[6] = b) : b = t[6];
  let y;
  return t[7] !== l || t[8] !== u || t[9] !== h || t[10] !== p || t[11] !== f || t[12] !== v || t[13] !== b || t[14] !== o ? (y = Xeu($s, {
    as: "span",
    color: u,
    "data-component": "transcript-card-header-title",
    "data-shimmer": h,
    "data-tone": o,
    "data-truncate": p,
    rootStyle: f,
    size: "md",
    title: l,
    weight: v,
    children: b
  }), t[7] = l, t[8] = u, t[9] = h, t[10] = p, t[11] = f, t[12] = v, t[13] = b, t[14] = o, t[15] = y) : y = t[15], y;
}
var t3i,
  aVf = W({
    "TranscriptCardHeaderTitle.js"() {
      "use strict";

      I(), mw(), zQe(), XQe(), t3i = {
        root: {
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        },
        railLineHeight: {
          kLWn49: "ui-1ejo4ks",
          $$css: !0
        },
        truncateClamp: {
          k1xSpc: "ui-104kibb",
          kgKLqz: "ui-1ua5tub",
          kJFfOR: "ui-h0615m",
          kdZRtv: "ui-1qxw02l",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
import { jsx as cVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uVf(e) {
  const t = lVf(3),
    {
      children: n
    } = e;
  $yt("TranscriptCard.HeaderTrailing");
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-2lah0s ui-pkkfsy ui-1a6rlst"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = cVf("div", {
    className: r.className,
    "data-component": "transcript-card-header-trailing",
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var dVf = W({
  "TranscriptCardHeaderTrailing.js"() {
    "use strict";

    I(), XQe();
  }
});
import { jsx as hVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mVf(e) {
  const t = pVf(7),
    {
      children: n,
      rootStyle: i
    } = e,
    {
      layout: r
    } = Uyt("TranscriptCard.Media");
  let s;
  t[0] !== r || t[1] !== i ? (s = Pn(m2s.media, r === "row" ? m2s.mediaRow : null, i), t[0] = r, t[1] = i, t[2] = s) : s = t[2];
  const o = s;
  let a;
  return t[3] !== o.className || t[4] !== o.style || t[5] !== n ? (a = hVf("div", {
    className: o.className,
    "data-component": "transcript-card-media",
    style: o.style,
    children: n
  }), t[3] = o.className, t[4] = o.style, t[5] = n, t[6] = a) : a = t[6], a;
}
var m2s,
  gVf = W({
    "TranscriptCardMedia.js"() {
      "use strict";

      I(), Ac(), YQe(), m2s = {
        media: {
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kVQacm: "ui-b3r6kr",
          kSGwAc: "ui-kh2ocl",
          $$css: !0
        },
        mediaRow: {
          kIxVMA: "ui-1dcy8l4",
          kqGeR4: "ui-3n1r3t ui-1x2oorf",
          ksF3WI: "ui-1a2w583 ui-d123z",
          kYm2EN: "ui-jppbhk",
          $$css: !0
        }
      };
    }
  });
import { jsx as Zeu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vVf({
  interactive: e = !1,
  connectedAbove: t = !1,
  connectedBelow: n = !1,
  hug: i = !1,
  filled: r = !1
} = {}) {
  return qr({
    rootClass: "ui-agent-transcript-human-bubble",
    stylexStyles: [r ? SWf({
      connectedAbove: t,
      connectedBelow: n,
      interactive: e
    }) : [gq.bubble, gq.bubbleRadius, e && gq.bubbleInteractive, t && gq.bubbleConnectedAbove, n && gq.bubbleConnectedBelow], gq.bubbleLayout, i && gq.bubbleHug]
  });
}
function Qeu({
  interactive: e = !1,
  connectedAbove: t = !1,
  connectedBelow: n = !1,
  hug: i = !1
} = {}) {
  return [gq.bubble, gq.bubbleRadius, e && gq.bubbleInteractive, t && gq.bubbleConnectedAbove, n && gq.bubbleConnectedBelow, i && gq.bubbleHug];
}
function _Vf({
  connectedAbove: e = !1,
  connectedBelow: t = !1
} = {}) {
  return [gq.bubbleRadius, e && gq.bubbleConnectedAbove, t && gq.bubbleConnectedBelow];
}
function bVf(e) {
  const t = fVf(9),
    {
      children: n,
      interactive: i,
      connectedAbove: r,
      connectedBelow: s,
      hug: o
    } = e,
    a = i === void 0 ? !1 : i,
    c = r === void 0 ? !1 : r,
    l = s === void 0 ? !1 : s,
    u = o === void 0 ? !1 : o,
    h = c ? "" : void 0,
    p = l ? "" : void 0,
    g = u ? "" : void 0;
  let f;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4"
    },
    8: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7"
    },
    4: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-y7i79c"
    },
    12: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c"
    },
    2: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-1talola"
    },
    10: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-1talola"
    },
    6: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-y7i79c ui-1talola"
    },
    14: {
      className: "ui-1n2onr6 ui-9f619 ui-t7fyls ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-h8yej3 ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-1talola"
    },
    1: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    9: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    5: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-y7i79c ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    13: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    3: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    11: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    7: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-qz0629 ui-1l23nh7 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-y7i79c ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    },
    15: {
      className: "ui-1n2onr6 ui-9f619 ui-uozvy8 ui-13fuv20 ui-byklpi ui-32b0ac ui-vvgp0w ui-1q0q8m5 ui-14p79jd ui-19ypqd9 ui-14n70vg ui-1qu05p9 ui-gv0goc ui-1hx0egp ui-6iuazf ui-78zum5 ui-dt5ytf ui-pvyfi4 ui-qz0629 ui-1g5a2ak ui-1l23nh7 ui-y7i79c ui-1talola ui-eq5yr9 ui-euugli ui-193iq5w ui-8x9d4c"
    }
  }, t[0] = f) : f = t[0];
  const v = f[!!a << 3 | !!c << 2 | !!l << 1 | !!u << 0];
  let b;
  t[1] !== n ? (b = Zeu("div", {
    className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-9f619 ui-h8yej3 ui-13ly8rp ui-1xlntvz ui-1o7kk3e ui-1jkygx ui-n99oxs ui-1bcdmom",
    children: n
  }), t[1] = n, t[2] = b) : b = t[2];
  let y;
  return t[3] !== b || t[4] !== h || t[5] !== p || t[6] !== g || t[7] !== v ? (y = Zeu("div", {
    "data-agent-transcript-human-bubble": "",
    "data-connected-above": h,
    "data-connected-below": p,
    "data-hug": g,
    ...v,
    children: b
  }), t[3] = b, t[4] = h, t[5] = p, t[6] = g, t[7] = v, t[8] = y) : y = t[8], y;
}
var gq,
  n3i = W({
    "AgentTranscriptHumanBubble.js"() {
      "use strict";

      I(), kWf(), yh(), gq = {
        bubble: {
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-t7fyls",
          kEafiO: "ui-uozvy8",
          kPef9Z: "ui-13fuv20",
          kWqL5O: "ui-byklpi",
          kSWEuD: "ui-32b0ac",
          kt9PQ7: "ui-vvgp0w",
          kfdmCh: "ui-1q0q8m5",
          kZ1KPB: "ui-14p79jd",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-qz0629 ui-1l23nh7",
          kWkggS: "ui-14n70vg",
          kGVxlE: "ui-1qu05p9",
          k6WDB: "ui-gv0goc",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        bubbleLayout: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-h8yej3",
          kSGwAc: "ui-pvyfi4",
          $$css: !0
        },
        bubbleInteractive: {
          kVAM5u: "ui-qz0629 ui-1g5a2ak ui-1l23nh7",
          $$css: !0
        },
        bubbleRadius: {
          kaIpWk: "ui-6iuazf",
          $$css: !0
        },
        bubbleConnectedAbove: {
          ksF3WI: "ui-y7i79c",
          $$css: !0
        },
        bubbleConnectedBelow: {
          kYm2EN: "ui-1talola",
          $$css: !0
        },
        bubbleHug: {
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-pkkfsy",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-13ly8rp",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kpe85a: "ui-1jkygx",
          kGuDYH: "ui-n99oxs",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        }
      };
    }
  });
import { jsx as g2s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SVf(e) {
  const t = yVf(30),
    {
      children: n,
      outdent: i,
      layout: r,
      width: s,
      surface: o,
      rootStyle: a,
      onClick: c,
      ariaLabel: l,
      title: u,
      dataTestId: h,
      dataAttributes: p
    } = e,
    g = i === void 0 ? !0 : i,
    f = r === void 0 ? "stack" : r,
    v = s === void 0 ? "fill" : s,
    b = o === void 0 ? "card" : o;
  let y;
  t[0] !== f ? (y = {
    layout: f
  }, t[0] = f, t[1] = y) : y = t[1];
  const w = y,
    E = c !== void 0,
    x = b === "bubble",
    A = x && g && v === "fill";
  let M;
  t[2] !== A || t[3] !== x || t[4] !== E || t[5] !== f || t[6] !== g || t[7] !== a || t[8] !== v ? (M = Pn(tUe.root, x ? Qeu() : null, g ? tUe.rootOutdent : null, f === "row" ? tUe.rootRow : tUe.rootStack, v === "hug" ? tUe.rootHug : tUe.rootFill, A ? tUe.rootFillOutdent : null, E ? tUe.rootButton : null, a), t[2] = A, t[3] = x, t[4] = E, t[5] = f, t[6] = g, t[7] = a, t[8] = v, t[9] = M) : M = t[9];
  const D = M;
  let L;
  if (t[10] !== p) {
    if (L = {}, p) for (const [G, j] of Object.entries(p)) j !== void 0 && (L[G] = j);
    t[10] = p, t[11] = L;
  } else L = t[11];
  let O;
  t[12] !== D.className || t[13] !== D.style || t[14] !== h || t[15] !== L || t[16] !== f || t[17] !== b || t[18] !== u || t[19] !== v ? (O = {
    className: D.className,
    "data-component": "transcript-card-root",
    "data-layout": f,
    "data-width": v,
    "data-surface": b,
    "data-testid": h,
    style: D.style,
    title: u,
    ...L
  }, t[12] = D.className, t[13] = D.style, t[14] = h, t[15] = L, t[16] = f, t[17] = b, t[18] = u, t[19] = v, t[20] = O) : O = t[20];
  const F = O;
  let H;
  t[21] !== l || t[22] !== n || t[23] !== E || t[24] !== c || t[25] !== F ? (H = E ? g2s("button", {
    type: "button",
    "aria-label": l,
    onClick: c,
    ...F,
    children: n
  }) : g2s("div", {
    ...F,
    children: n
  }), t[21] = l, t[22] = n, t[23] = E, t[24] = c, t[25] = F, t[26] = H) : H = t[26];
  let B;
  return t[27] !== w || t[28] !== H ? (B = g2s(l2s.Provider, {
    value: w,
    children: H
  }), t[27] = w, t[28] = H, t[29] = B) : B = t[29], B;
}
var tUe,
  kVf = W({
    "TranscriptCardRoot.js"() {
      "use strict";

      I(), Ac(), n3i(), YQe(), tUe = {
        root: {
          kWkggS: "ui-m93sqd",
          kaIpWk: "ui-1pkpdue",
          kVQacm: "ui-b3r6kr",
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          kZKoxP: "ui-g7h5cd",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-1rbfygt",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        },
        rootOutdent: {
          kUOVxO: "ui-aw8jom",
          $$css: !0
        },
        rootStack: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1qjc9v5",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rootRow: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kwnvtZ: "ui-ozqiw3 ui-sqi3y8",
          k7Eaqz: "ui-euugli",
          k9g6sI: "ui-12h1iku",
          $$css: !0
        },
        rootFill: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        rootFillOutdent: {
          kzqmXN: "ui-1ytpl1m",
          $$css: !0
        },
        rootHug: {
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        rootButton: {
          kysU6D: "ui-jyslct",
          kkrTdU: "ui-1ypdohk",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kqGvvJ: "ui-10im51j",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1hl8ikr",
          kWkggS: "ui-m93sqd ui-1iuyybk ui-1rbbimo",
          $$css: !0
        }
      };
    }
  });
import { jsx as f2s, jsxs as wVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function TVf(e) {
  const t = CVf(33);
  let n, i, r, s, o, a, c, l, u, h;
  t[0] !== e ? ({
    leading: o,
    children: r,
    trailing: h,
    onClick: a,
    onContextMenu: c,
    ariaLabel: i,
    ariaExpanded: n,
    rootStyle: u,
    ref: l,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10]), Uyt("TranscriptCard.Row");
  const p = a !== void 0,
    g = p || void 0,
    f = p ? void 0 : -1;
  let v;
  t[11] !== p || t[12] !== u ? (v = Pn(v2s.root, p ? v2s.interactive : null, u), t[11] = p, t[12] = u, t[13] = v) : v = t[13];
  let b;
  t[14] !== o ? (b = o != null ? f2s("span", {
    "data-component": "transcript-card-row-leading",
    className: "ui-9f619 ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-16bvwqk ui-1a6rlst",
    children: o
  }) : null, t[14] = o, t[15] = b) : b = t[15];
  let y;
  t[16] !== r ? (y = f2s("span", {
    "data-component": "transcript-card-row-content",
    className: "ui-1iyjqo2 ui-s83m0k ui-1t1x2f9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
    children: r
  }), t[16] = r, t[17] = y) : y = t[17];
  let w;
  t[18] !== h ? (w = h != null ? f2s("span", {
    "data-component": "transcript-card-row-trailing",
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s",
    children: h
  }) : null, t[18] = h, t[19] = w) : w = t[19];
  let E;
  return t[20] !== n || t[21] !== i || t[22] !== s || t[23] !== a || t[24] !== c || t[25] !== l || t[26] !== g || t[27] !== f || t[28] !== v || t[29] !== b || t[30] !== y || t[31] !== w ? (E = wVf("button", {
    ...s,
    ref: l,
    type: "button",
    "aria-label": i,
    "aria-expanded": n,
    "data-component": "transcript-card-row",
    "data-clickable": g,
    tabIndex: f,
    onClick: a,
    onContextMenu: c,
    ...v,
    children: [b, y, w]
  }), t[20] = n, t[21] = i, t[22] = s, t[23] = a, t[24] = c, t[25] = l, t[26] = g, t[27] = f, t[28] = v, t[29] = b, t[30] = y, t[31] = w, t[32] = E) : E = t[32], E;
}
var v2s,
  EVf = W({
    "TranscriptCardRow.js"() {
      "use strict";

      I(), Ac(), YQe(), v2s = {
        root: {
          kysU6D: "ui-jyslct",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1nhvcw1",
          kOIVth: "ui-11twubx",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-1lfpczk",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-19aaqeu",
          kkrTdU: "ui-t0e3qv",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          k9WMMc: "ui-dpxx8g",
          kFalU9: "ui-ggy1nq",
          $$css: !0
        },
        interactive: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1g40iwv",
          $$css: !0
        }
      };
    }
  });
import { jsx as IVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function AVf(e) {
  const t = xVf(5),
    {
      children: n,
      rootStyle: i
    } = e;
  Uyt("TranscriptCard.Rows");
  let r;
  t[0] !== i ? (r = Pn(Jeu.root, i), t[0] = i, t[1] = r) : r = t[1];
  let s;
  return t[2] !== n || t[3] !== r ? (s = IVf("div", {
    "data-component": "transcript-card-rows",
    ...r,
    children: n
  }), t[2] = n, t[3] = r, t[4] = s) : s = t[4], s;
}
var Jeu,
  RVf = W({
    "TranscriptCardRows.js"() {
      "use strict";

      I(), Ac(), YQe(), Jeu = {
        root: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-1lfpczk",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        }
      };
    }
  });
import { jsx as etu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DVf(e) {
  const t = MVf(11),
    {
      startedAtMs: n,
      durationMs: i,
      fill: r,
      fillColor: s
    } = e,
    o = r === void 0 ? "visible" : r;
  Uyt("TranscriptCard.Timeout");
  const a = n === void 0 ? 0 : Math.min(i, Math.max(0, Date.now() - n));
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-10l6tqk ui-1ey2m1c ui-u96u03 ui-3m8u43 ui-36qwtl ui-99zy06 ui-b3r6kr ui-47corl"
  }, t[0] = c) : c = t[0];
  const l = c,
    u = `${-a}ms`,
    h = `${i}ms`,
    p = s ?? "var(--cursor-bg-accent)";
  let g;
  t[1] !== u || t[2] !== h || t[3] !== p ? (g = {
    ...l.style,
    "--ui-transcript-timeout-delay": u,
    "--ui-transcript-timeout-duration": h,
    "--ui-transcript-timeout-fill": p
  }, t[1] = u, t[2] = h, t[3] = p, t[4] = g) : g = t[4];
  let f;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-5yr21d ui-h8yej3 ui-am0erz ui-19w6rv ui-j03kij ui-12n081g ui-1swf7pw ui-1esw782 ui-1u6ievf"
    },
    1: {
      className: "ui-5yr21d ui-h8yej3 ui-am0erz ui-19w6rv ui-12n081g ui-1swf7pw ui-1esw782 ui-1u6ievf ui-g01cxk ui-1a5igra"
    }
  }, t[5] = f) : f = t[5];
  const v = f[(o === "hidden") << 0];
  let b;
  t[6] !== v ? (b = etu("div", {
    ...v
  }), t[6] = v, t[7] = b) : b = t[7];
  let y;
  return t[8] !== g || t[9] !== b ? (y = etu("div", {
    "aria-hidden": !0,
    className: l.className,
    "data-component": "transcript-card-timeout",
    style: g,
    children: b
  }), t[8] = g, t[9] = b, t[10] = y) : y = t[10], y;
}
var PVf = W({
    "TranscriptCardTimeout.js"() {
      "use strict";

      I(), YQe();
    }
  }),
  Qu,
  Ade = W({
    "TranscriptCard.js"() {
      "use strict";

      I(), xjf(), Djf(), Bjf(), Wjf(), qjf(), Xjf(), eVf(), rVf(), aVf(), dVf(), gVf(), kVf(), EVf(), RVf(), PVf(), Qu = {
        Root: SVf,
        Media: mVf,
        Content: Ijf,
        Rows: AVf,
        Row: TVf,
        Footer: Mjf,
        Header: Fjf,
        HeaderLeading: iVf,
        HeaderContent: Hjf,
        HeaderTrailing: uVf,
        HeaderIcon: Jjf,
        HeaderTitle: oVf,
        HeaderDescription: Vjf,
        HeaderExpand: Yjf,
        Timeout: DVf
      };
    }
  });
import { jsx as V8t, jsxs as LVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ttu, useRef as ntu, useEffect as itu } from "./react-runtime/react/esm-index-production.js";
function OVf() {
  return z8t.body;
}
function FVf() {
  return z8t.streamingFade;
}
function BVf() {
  return [b2s, z8t.expandButton];
}
function UVf(e) {
  return [z8t.expandIcon, e ? z8t.expandIconVisible : null];
}
function $Vf(e) {
  const t = e.querySelector(".ui-scroll-area__viewport");
  return t ? t.scrollHeight > t.clientHeight + _2s : e.scrollHeight > e.clientHeight + _2s;
}
function q8t(e) {
  const t = NVf(63),
    {
      header: n,
      headerTitle: i,
      children: r,
      loading: s,
      expanded: o,
      expandable: a,
      defaultExpanded: c,
      collapsedHeight: l,
      onHeaderClick: u,
      onExpandChange: h,
      headerVariant: p,
      headerDivider: g,
      rootStyle: f,
      headerStyle: v
    } = e,
    b = s === void 0 ? !1 : s,
    y = c === void 0 ? !1 : c,
    w = l === void 0 ? rtu : l,
    E = p === void 0 ? "default" : p,
    [x, A] = Kse(y),
    M = o ?? x,
    [D, L] = ttu(!1),
    [O, F] = ttu(!1),
    H = ntu(null),
    B = ntu(!1),
    G = r != null && r !== !1,
    j = a ?? D,
    q = g ?? (G && E === "default");
  let z;
  t[0] !== w || t[1] !== M || t[2] !== b ? (z = qr({
    rootClass: "ui-tool-call-card__body",
    stylexStyles: OVf(),
    style: !b && !M ? {
      maxHeight: w,
      overflow: "hidden"
    } : void 0
  }), t[0] = w, t[1] = M, t[2] = b, t[3] = z) : z = t[3];
  const Y = z;
  let Z;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (Z = Pn(FVf()), t[4] = Z) : Z = t[4];
  const X = Z;
  let K;
  t[5] !== M ? (K = qr({
    rootClass: "ui-tool-call-card__expand-button",
    stylexStyles: BVf(),
    className: M ? "ui-tool-call-card__expand-button--expanded" : "ui-tool-call-card__expand-button--collapsed"
  }), t[5] = M, t[6] = K) : K = t[6];
  const Q = K;
  let te;
  t[7] !== M ? (te = Pn(UVf(M)), t[7] = M, t[8] = te) : te = t[8];
  const ee = te;
  let ne;
  t[9] !== G || t[10] !== b ? (ne = () => {
    if (!b || !G) {
      F(!1);
      return;
    }
    const Re = H.current;
    if (!Re) return;
    const Ne = () => {
      const it = $Vf(Re);
      F(Ge => Ge === it ? Ge : it);
    };
    let Ke;
    const qe = () => {
        Ke === void 0 && (Ke = requestAnimationFrame(() => {
          Ke = void 0, Ne();
        }));
      },
      je = new ResizeObserver(qe);
    je.observe(Re);
    for (const it of Array.from(Re.querySelectorAll(".ui-scroll-area__viewport"))) je.observe(it);
    return qe(), () => {
      Ke !== void 0 && cancelAnimationFrame(Ke), je.disconnect();
    };
  }, t[9] = G, t[10] = b, t[11] = ne) : ne = t[11];
  let oe;
  t[12] !== w || t[13] !== G || t[14] !== b ? (oe = [w, G, b], t[12] = w, t[13] = G, t[14] = b, t[15] = oe) : oe = t[15], itu(ne, oe);
  let ce;
  t[16] !== a || t[17] !== M || t[18] !== G || t[19] !== b ? (ce = () => {
    if (a !== void 0) {
      B.current = !1, L(!1);
      return;
    }
    if (b || !G || M) return;
    const Re = H.current;
    if (!Re) return;
    let Ne;
    const Ke = () => {
        Ne === void 0 && (Ne = requestAnimationFrame(() => {
          Ne = void 0;
          const je = Re.scrollHeight > Re.clientHeight;
          je !== B.current && (B.current = je, L(je));
        }));
      },
      qe = new ResizeObserver(Ke);
    return qe.observe(Re), Ke(), () => {
      Ne !== void 0 && cancelAnimationFrame(Ne), qe.disconnect();
    };
  }, t[16] = a, t[17] = M, t[18] = G, t[19] = b, t[20] = ce) : ce = t[20];
  let le;
  t[21] !== w || t[22] !== a || t[23] !== M || t[24] !== G || t[25] !== b ? (le = [w, b, G, M, a], t[21] = w, t[22] = a, t[23] = M, t[24] = G, t[25] = b, t[26] = le) : le = t[26], itu(ce, le);
  let ue;
  t[27] !== o || t[28] !== M || t[29] !== h || t[30] !== A ? (ue = () => {
    const Re = !M;
    o === void 0 && A(Re), h?.(Re);
  }, t[27] = o, t[28] = M, t[29] = h, t[30] = A, t[31] = ue) : ue = t[31];
  const de = ue;
  let pe;
  t[32] !== f ? (pe = [b2s, f], t[32] = f, t[33] = pe) : pe = t[33];
  let fe;
  t[34] !== n || t[35] !== v || t[36] !== i || t[37] !== E || t[38] !== u || t[39] !== q ? (fe = V8t(Qu.Header, {
    variant: E,
    withDivider: q,
    title: i,
    onClick: u,
    rootStyle: v,
    children: n
  }), t[34] = n, t[35] = v, t[36] = i, t[37] = E, t[38] = u, t[39] = q, t[40] = fe) : fe = t[40];
  let me;
  t[41] !== Y || t[42] !== r || t[43] !== G ? (me = G ? V8t("div", {
    ref: H,
    className: Y.className,
    style: Y.style,
    children: r
  }) : null, t[41] = Y, t[42] = r, t[43] = G, t[44] = me) : me = t[44];
  let Ce;
  t[45] !== G || t[46] !== b || t[47] !== O ? (Ce = b && G && O ? V8t("div", {
    className: X.className,
    style: X.style
  }) : null, t[45] = G, t[46] = b, t[47] = O, t[48] = Ce) : Ce = t[48];
  let ye;
  t[49] !== Q || t[50] !== ee || t[51] !== j || t[52] !== M || t[53] !== G || t[54] !== b || t[55] !== de ? (ye = !b && G && j ? V8t("button", {
    type: "button",
    className: Q.className,
    style: Q.style,
    "data-tool-call-card-marker": "button",
    onClick: de,
    children: V8t("span", {
      className: ee.className,
      style: ee.style,
      children: V8t(ki, {
        name: M ? "chevron-up" : "chevron-down",
        size: "sm"
      })
    })
  }) : null, t[49] = Q, t[50] = ee, t[51] = j, t[52] = M, t[53] = G, t[54] = b, t[55] = de, t[56] = ye) : ye = t[56];
  let ke;
  return t[57] !== pe || t[58] !== fe || t[59] !== me || t[60] !== Ce || t[61] !== ye ? (ke = LVf(Qu.Root, {
    rootStyle: pe,
    children: [fe, me, Ce, ye]
  }), t[57] = pe, t[58] = fe, t[59] = me, t[60] = Ce, t[61] = ye, t[62] = ke) : ke = t[62], ke;
}