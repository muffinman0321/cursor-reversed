function Mav(e) {
  const t = xav(52),
    {
      context: n
    } = e,
    {
      getTurnActions: i
    } = HE(),
    r = Blu(),
    [s, o] = Aav(!1);
  let a, c;
  t[0] !== n || t[1] !== i ? (a = i?.(n), c = a?.moreSections.filter(Fav) ?? [], t[0] = n, t[1] = i, t[2] = a, t[3] = c) : (a = t[2], c = t[3]);
  const l = c,
    u = a !== void 0 && a.timestampTitle !== void 0 && (a.timestampMs !== void 0 || a.timestampLabel !== void 0);
  let h;
  if (t[4] !== a || t[5] !== l) {
    if (h = [], a?.copyMessage) {
      const B = a.copyMessage;
      let G;
      t[7] !== B || t[8] !== l ? (G = bq(Klu, {
        moreSections: l,
        onCopyMessage: B
      }), t[7] = B, t[8] = l, t[9] = G) : G = t[9];
      let j;
      t[10] === Symbol.for("react.memo_cache_sentinel") ? (j = bq(ki, {
        name: "copy"
      }), t[10] = j) : j = t[10];
      let q;
      t[11] !== B ? (q = bq(Pi.Item, {
        leading: j,
        onSelect: B,
        children: "Copy Message"
      }), t[11] = B, t[12] = q) : q = t[12];
      let z;
      t[13] !== G || t[14] !== q ? (z = {
        id: "copy",
        inline: G,
        menuItems: q
      }, t[13] = G, t[14] = q, t[15] = z) : z = t[15], h.push(z);
    }
    if (a?.replyToMessage) {
      const B = a.replyToMessage;
      let G;
      t[16] !== B ? (G = bq(Ylu, {
        icon: "arrow-u-up-left",
        onReply: B,
        size: "sm"
      }), t[16] = B, t[17] = G) : G = t[17];
      let j;
      t[18] === Symbol.for("react.memo_cache_sentinel") ? (j = bq(ki, {
        name: "arrow-u-up-left"
      }), t[18] = j) : j = t[18];
      let q;
      t[19] !== B ? (q = bq(Pi.Item, {
        leading: j,
        onSelect: B,
        children: "Reply"
      }), t[19] = B, t[20] = q) : q = t[20];
      let z;
      t[21] !== G || t[22] !== q ? (z = {
        id: "reply",
        inline: G,
        menuItems: q
      }, t[21] = G, t[22] = q, t[23] = z) : z = t[23], h.push(z);
    }
    t[4] = a, t[5] = l, t[6] = h;
  } else h = t[6];
  const p = a?.forkChat !== void 0 || r !== void 0 || l.length > 0 || u;
  let g;
  t[24] !== h ? (g = h.map(Oav), t[24] = h, t[25] = g) : g = t[25];
  const f = g.join("|");
  let v;
  t[26] !== p || t[27] !== f ? (v = {
    itemsKey: f,
    triggerWidth: Jlu,
    alwaysReserveTrigger: p
  }, t[26] = p, t[27] = f, t[28] = v) : v = t[28];
  const {
    containerRef: b,
    visibleCount: y
  } = Zov(v);
  if (h.length === 0 && !p) return null;
  let w;
  t[29] !== h || t[30] !== y ? (w = h.slice(0, y), t[29] = h, t[30] = y, t[31] = w) : w = t[31];
  const E = w;
  let x;
  t[32] !== E.length || t[33] !== h ? (x = h.slice(E.length), t[32] = E.length, t[33] = h, t[34] = x) : x = t[34];
  const A = x;
  let M;
  t[35] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-eq5yr9 ui-193iq5w ui-b3r6kr ui-x9f8cm"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli ui-eq5yr9 ui-193iq5w ui-b3r6kr ui-1hc1fzr"
    }
  }, t[35] = M) : M = t[35];
  const D = M[!!s << 0];
  let L;
  t[36] !== E ? (L = E.map(Nav), t[36] = E, t[37] = L) : L = t[37];
  let O;
  t[38] !== a || t[39] !== r || t[40] !== A || t[41] !== p || t[42] !== u || t[43] !== l ? (O = A.length > 0 || p ? qBi(Pi, {
    onOpenChange: o,
    children: [bq(Pi.Trigger, {
      children: bq(rp, {
        "aria-label": "More message actions",
        tone: "tertiary",
        icon: "ellipsis",
        size: "sm"
      })
    }), qBi(Pi.Content, {
      "aria-label": "Message actions",
      width: "max-content",
      children: [qBi(Pi.Section, {
        title: u ? a?.timestampTitle : void 0,
        children: [A.map(Lav), a?.forkChat ? bq(Pi.Item, {
          leading: bq(ki, {
            name: "split"
          }),
          onSelect: a.forkChat,
          children: "Fork Chat"
        }) : null, r !== void 0 ? bq(zlu, {
          feedback: r
        }) : null]
      }), l.map(Dav)]
    })]
  }) : null, t[38] = a, t[39] = r, t[40] = A, t[41] = p, t[42] = u, t[43] = l, t[44] = O) : O = t[44];
  let F;
  t[45] !== O || t[46] !== L ? (F = qBi(N4t, {
    delay: xAn,
    children: [L, O]
  }), t[45] = O, t[46] = L, t[47] = F) : F = t[47];
  let H;
  return t[48] !== b || t[49] !== F || t[50] !== D ? (H = bq("div", {
    ref: b,
    ...D,
    "data-sent-message-actions": "",
    children: F
  }), t[48] = b, t[49] = F, t[50] = D, t[51] = H) : H = t[51], H;
}
function Dav(e) {
  return bq(Pi.Section, {
    title: e.title,
    children: e.items.map(Pav)
  }, e.id);
}
function Pav(e) {
  return bq(Pi.Item, {
    disabled: e.disabled,
    leading: e.icon ? bq(ki, {
      name: e.icon
    }) : void 0,
    onSelect: e.onSelect,
    children: e.label
  }, e.id);
}
function Lav(e) {
  return bq(Rav, {
    children: e.menuItems
  }, e.id);
}
function Nav(e) {
  return bq("div", {
    "data-measure": "",
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-137clkk",
    children: e.inline
  }, e.id);
}
function Oav(e) {
  return e.id;
}
function Fav(e) {
  return e.items.length > 0;
}
var Jlu,
  Bav = W({
    "AgentTranscriptSentMessageActions.js"() {
      "use strict";

      I(), Qov(), yN(), F3s(), A3s(), ip(), $$(), pF(), O4t(), Jlu = 20;
    }
  });
import { jsx as euu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Uav } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tuu(e) {
  const t = Uav(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 24 : i,
    o = r === void 0 ? "Cursor" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = euu("path", {
    fill: "currentColor",
    d: "M48.0226 13.2547L25.6601 0.311786C24.942 -0.103929 24.0559 -0.103929 23.3378 0.311786L0.976347 13.2547C0.372691 13.6041 0 14.2503 0 14.9502V41.0498C0 41.7496 0.372691 42.3958 0.976347 42.7453L23.3389 55.6882C24.057 56.1039 24.943 56.1039 25.6611 55.6882L48.0237 42.7453C48.6273 42.3958 49 41.7496 49 41.0498V14.9502C49 14.2503 48.6273 13.6041 48.0237 13.2547H48.0226ZM46.6179 15.9964L25.0302 53.4802C24.8842 53.7328 24.4989 53.6296 24.4989 53.337V28.793C24.4989 28.3026 24.2375 27.849 23.8134 27.6027L2.61094 15.3312C2.35898 15.1849 2.46186 14.7987 2.75372 14.7987H45.9292C46.5423 14.7987 46.9255 15.4649 46.619 15.9974L46.6179 15.9964Z"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = euu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 49 56",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var nuu = W({
  "CursorIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as iuu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $av } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Hav(e) {
  const t = $av(13);
  let n, i, r, s;
  t[0] !== e ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Linear" : r,
    l = (s === void 0 ? "monochrome" : s) === "brand",
    u = l ? void 0 : "currentColor",
    h = l ? "#5E6AD2" : void 0;
  let p;
  t[5] !== h ? (p = iuu("path", {
    d: "M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z",
    fill: h
  }), t[5] = h, t[6] = p) : p = t[6];
  let g;
  return t[7] !== n || t[8] !== o || t[9] !== u || t[10] !== p || t[11] !== a ? (g = iuu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: o,
    height: o,
    fill: u,
    role: "img",
    "aria-label": a,
    ...n,
    children: p
  }), t[7] = n, t[8] = o, t[9] = u, t[10] = p, t[11] = a, t[12] = g) : g = t[12], g;
}
var Wav = W({
  "LinearIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as zBi, jsxs as Gav } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jav } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Vav(e) {
  const t = jav(22);
  let n, i, r, s;
  t[0] !== e ? ({
    size: i,
    title: r,
    variant: s,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = i === void 0 ? 24 : i,
    a = r === void 0 ? "Slack" : r,
    l = (s === void 0 ? "monochrome" : s) === "brand",
    u = l ? void 0 : "currentColor",
    h = l ? "#E01E5A" : void 0;
  let p;
  t[5] !== h ? (p = zBi("path", {
    d: "M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z",
    fill: h
  }), t[5] = h, t[6] = p) : p = t[6];
  const g = l ? "#36C5F0" : void 0;
  let f;
  t[7] !== g ? (f = zBi("path", {
    d: "M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z",
    fill: g
  }), t[7] = g, t[8] = f) : f = t[8];
  const v = l ? "#2EB67D" : void 0;
  let b;
  t[9] !== v ? (b = zBi("path", {
    d: "M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z",
    fill: v
  }), t[9] = v, t[10] = b) : b = t[10];
  const y = l ? "#ECB22E" : void 0;
  let w;
  t[11] !== y ? (w = zBi("path", {
    d: "M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z",
    fill: y
  }), t[11] = y, t[12] = w) : w = t[12];
  let E;
  return t[13] !== n || t[14] !== o || t[15] !== b || t[16] !== w || t[17] !== u || t[18] !== p || t[19] !== f || t[20] !== a ? (E = Gav("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 127 127",
    width: o,
    height: o,
    fill: u,
    role: "img",
    "aria-label": a,
    ...n,
    children: [p, f, b, w]
  }), t[13] = n, t[14] = o, t[15] = b, t[16] = w, t[17] = u, t[18] = p, t[19] = f, t[20] = a, t[21] = E) : E = t[21], E;
}
var qav = W({
  "SlackIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as zav } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Kav } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Yav({
  pill: e,
  size: t,
  variant: n
}) {
  return [H_e.base, t === "sm" ? H_e.sizeSm : H_e.sizeMd, e ? [H_e.pill, t === "sm" ? H_e.pillSizeSm : H_e.pillSizeMd] : null, B3s(n)];
}
function B3s(e) {
  switch (e) {
    case "accent":
      return H_e.variantAccent;
    case "neutral":
      return H_e.variantNeutral;
    case "success":
      return H_e.variantSuccess;
    case "warn":
      return H_e.variantWarn;
    case "danger":
      return H_e.variantDanger;
  }
}
function E7t(e) {
  const t = Kav(24);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    children: n,
    variant: o,
    size: a,
    pill: c,
    as: l,
    className: i,
    style: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = o === void 0 ? "neutral" : o,
    h = a === void 0 ? "md" : a,
    p = c === void 0 ? !1 : c,
    g = l === void 0 ? "span" : l;
  let f;
  t[9] !== i || t[10] !== p || t[11] !== h || t[12] !== s || t[13] !== u ? (f = qr({
    rootClass: "ui-status-badge",
    stylexStyles: Yav({
      pill: p,
      size: h,
      variant: u
    }),
    className: i,
    style: s
  }), t[9] = i, t[10] = p, t[11] = h, t[12] = s, t[13] = u, t[14] = f) : f = t[14];
  const v = f,
    b = p || void 0;
  let y;
  return t[15] !== g || t[16] !== n || t[17] !== r || t[18] !== v.className || t[19] !== v.style || t[20] !== h || t[21] !== b || t[22] !== u ? (y = zav(g, {
    className: v.className,
    style: v.style,
    "data-variant": u,
    "data-size": h,
    "data-pill": b,
    ...r,
    children: n
  }), t[15] = g, t[16] = n, t[17] = r, t[18] = v.className, t[19] = v.style, t[20] = h, t[21] = b, t[22] = u, t[23] = y) : y = t[23], y;
}
var H_e,
  KBi = W({
    "Badge.js"() {
      "use strict";

      I(), yh(), H_e = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          khDVqt: "ui-uxw1ft",
          kMv6JI: "ui-1acoasx",
          krdFHd: "ui-1bi1pm6",
          kfmiAY: "ui-4ao1vk",
          kT0f0o: "ui-cwn6ta",
          kVL7Gh: "ui-42qtjs",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        sizeSm: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1hcev8z",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-149t747",
          $$css: !0
        },
        sizeMd: {
          kLKAdn: "ui-493x5y",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-b6dno7",
          kZCmMZ: "ui-tw3t59",
          $$css: !0
        },
        pill: {
          krdFHd: "ui-inloh",
          kfmiAY: "ui-zbf5sq",
          kT0f0o: "ui-jpqjuy",
          kVL7Gh: "ui-mzb00y",
          $$css: !0
        },
        pillSizeSm: {
          kLKAdn: "ui-493x5y",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-b6dno7",
          kZCmMZ: "ui-22095l",
          $$css: !0
        },
        pillSizeMd: {
          kLKAdn: "ui-5pb957",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-1mmyrcj",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        },
        variantAccent: {
          kMwMTN: "ui-kbann2",
          kWkggS: "ui-gsjhps",
          $$css: !0
        },
        variantNeutral: {
          kMwMTN: "ui-19aaqeu",
          kWkggS: "ui-i07v4r",
          $$css: !0
        },
        variantSuccess: {
          kMwMTN: "ui-1w5rjie",
          kWkggS: "ui-18wk26n",
          $$css: !0
        },
        variantWarn: {
          kMwMTN: "ui-1izesbo",
          kWkggS: "ui-t9f1jb",
          $$css: !0
        },
        variantDanger: {
          kMwMTN: "ui-1jh5svw",
          kWkggS: "ui-qhj6il",
          $$css: !0
        }
      };
    }
  });
import { jsx as UD, jsxs as U3s, Fragment as Xav } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as I7t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Zav } from "./react-runtime/react/esm-index-production.js";
function ruu(e) {
  const t = /^(\S+)\[bot\](?:\s+(.*))?$/iu.exec(e);
  if (t !== null) return {
    displayName: t[1],
    rest: t[2] ?? ""
  };
}
function Qav(e) {
  const t = I7t(11),
    {
      headline: n
    } = e;
  let i;
  t[0] !== n ? (i = ruu(n), t[0] = n, t[1] = i) : i = t[1];
  const r = i;
  if (r === void 0) return n;
  let s;
  t[2] !== r.displayName ? (s = UD("span", {
    children: r.displayName
  }), t[2] = r.displayName, t[3] = s) : s = t[3];
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = UD("span", {
    "data-testid": "subscription-event-bot-mark",
    ...Pn(B3s("neutral"), YBi.botMark),
    children: "Bot"
  }), t[4] = o) : o = t[4];
  let a;
  t[5] !== r.rest ? (a = r.rest !== "" ? UD("span", {
    children: r.rest
  }) : null, t[5] = r.rest, t[6] = a) : a = t[6];
  let c;
  return t[7] !== s || t[8] !== o || t[9] !== a ? (c = U3s("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli ui-193iq5w",
    children: [s, o, a]
  }), t[7] = s, t[8] = o, t[9] = a, t[10] = c) : c = t[10], c;
}
function Jav(e) {
  const t = ruu(e);
  return t === void 0 ? `Open ${e}` : t.rest !== "" ? `Open ${t.displayName} Bot ${t.rest}` : `Open ${t.displayName} Bot`;
}
function ecv(e) {
  const t = /^#\d+\s+([a-z][a-z_ ]*)$/u.exec(e)?.[1]?.replace(/_/gu, " ");
  if (t !== void 0) switch (t) {
    case "opened":
    case "reopened":
    case "ready for review":
      return {
        name: "git-pull-request",
        color: "git-added"
      };
    case "merged":
      return {
        name: "git-merge",
        color: "purple"
      };
    case "closed":
      return {
        name: "git-pull-request-closed",
        color: "git-removed"
      };
    default:
      return;
  }
  const n = /^review\s*\(([^)]+)\)/iu.exec(e)?.[1]?.trim().toLowerCase();
  if (n === "approve" || n === "approved") return {
    name: "check-circle",
    color: "success"
  };
  if (n === "request_changes" || n === "changes_requested") return {
    name: "x-circle",
    color: "red"
  };
  if (/\b(?:commented on|reviewed)\s+#\d+/iu.test(e) || /^(?:review(?:\s+comment)?|comment)\b/iu.test(e)) return {
    name: "comment-discussion"
  };
  if (/^ci failure\b/iu.test(e)) return {
    name: "x-circle",
    color: "red"
  };
}
function suu(e) {
  const t = I7t(5),
    {
      source: n
    } = e;
  switch (n) {
    case "github":
      {
        let i;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = UD(ki, {
          "aria-hidden": !0,
          color: "tertiary",
          name: "github",
          size: "sm"
        }), t[0] = i) : i = t[0], i;
      }
    case "origin":
      {
        let i;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = UD(tuu, {
          "aria-hidden": !0,
          size: "0.75rem",
          title: "",
          className: "ui-1lbmi28"
        }), t[1] = i) : i = t[1], i;
      }
    case "linear":
      {
        let i;
        return t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = UD(Hav, {
          "aria-hidden": !0,
          size: "0.75rem",
          variant: "brand"
        }), t[2] = i) : i = t[2], i;
      }
    case "slack":
      {
        let i;
        return t[3] === Symbol.for("react.memo_cache_sentinel") ? (i = UD(Vav, {
          "aria-hidden": !0,
          size: "0.75rem",
          variant: "brand"
        }), t[3] = i) : i = t[3], i;
      }
    case "subscription":
    case void 0:
      {
        let i;
        return t[4] === Symbol.for("react.memo_cache_sentinel") ? (i = UD(ki, {
          "aria-hidden": !0,
          color: "tertiary",
          name: "bell",
          size: "sm"
        }), t[4] = i) : i = t[4], i;
      }
    default:
      return n;
  }
}
function tcv(e) {
  const t = I7t(7),
    {
      source: n,
      headline: i
    } = e;
  if (n === "github" || n === "origin") {
    let s;
    t[0] !== i ? (s = ecv(i), t[0] = i, t[1] = s) : s = t[1];
    const o = s;
    if (o !== void 0) {
      const a = o.color ?? "tertiary";
      let c;
      return t[2] !== o.name || t[3] !== a ? (c = UD(ki, {
        "aria-hidden": !0,
        color: a,
        name: o.name,
        size: "sm"
      }), t[2] = o.name, t[3] = a, t[4] = c) : c = t[4], c;
    }
  }
  let r;
  return t[5] !== n ? (r = UD(suu, {
    source: n
  }), t[5] = n, t[6] = r) : r = t[6], r;
}
function ouu(e) {
  const t = I7t(29),
    {
      event: n
    } = e;
  let i;
  t[0] !== n.headline ? (i = n.headline.trim() || "Subscription event", t[0] = n.headline, t[1] = i) : i = t[1];
  const r = i;
  let s;
  t[2] !== n.detail ? (s = n.detail?.trim() || void 0, t[2] = n.detail, t[3] = s) : s = t[3];
  const o = s,
    a = n.onOpen !== void 0;
  let c;
  t[4] !== n.source || t[5] !== r ? (c = UD("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s ui-8nignz",
    children: UD(tcv, {
      headline: r,
      source: n.source
    })
  }), t[4] = n.source, t[5] = r, t[6] = c) : c = t[6];
  let l;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-2lah0s ui-4b2ntj ui-20ajya"
    },
    2: {
      className: "ui-2lah0s ui-4b2ntj ui-20ajya ui-1f1oiij"
    },
    1: {
      className: "ui-4b2ntj ui-20ajya ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv"
    },
    3: {
      className: "ui-4b2ntj ui-20ajya ui-1f1oiij ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv"
    }
  }, t[7] = l) : l = t[7];
  const u = l[(o !== void 0) << 1 | (o === void 0) << 0];
  let h;
  t[8] !== r ? (h = UD(Qav, {
    headline: r
  }), t[8] = r, t[9] = h) : h = t[9];
  let p;
  t[10] !== u || t[11] !== h ? (p = UD("span", {
    ...u,
    children: h
  }), t[10] = u, t[11] = h, t[12] = p) : p = t[12];
  let g;
  t[13] !== o ? (g = o !== void 0 ? UD("span", {
    className: "ui-1lliihq ui-s83m0k ui-euugli ui-1e4uaio ui-6ikm8r ui-10wlt62 ui-lyipyv",
    children: o
  }) : null, t[13] = o, t[14] = g) : g = t[14];
  let f;
  t[15] !== c || t[16] !== p || t[17] !== g ? (f = U3s(Xav, {
    children: [c, p, g]
  }), t[15] = c, t[16] = p, t[17] = g, t[18] = f) : f = t[18];
  const v = f;
  if (a) {
    const y = n.onOpen,
      w = n.onContextMenu;
    let E;
    t[19] !== r ? (E = Jav(r), t[19] = r, t[20] = E) : E = t[20];
    let x;
    return t[21] !== v || t[22] !== n.onContextMenu || t[23] !== n.onOpen || t[24] !== E ? (x = UD("button", {
      type: "button",
      onClick: y,
      onContextMenu: w,
      "aria-label": E,
      "data-testid": "subscription-event",
      className: "ui-78zum5 ui-6s0dn4 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8 ui-hwpfco ui-1bcdmom ui-1hx0egp ui-jyslct ui-jbqb8w ui-ng3xce ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-jb2p0i ui-1pd3egz ui-1heor9g ui-dpxx8g ui-1ypdohk",
      children: v
    }), t[21] = v, t[22] = n.onContextMenu, t[23] = n.onOpen, t[24] = E, t[25] = x) : x = t[25], x;
  }
  let b;
  return t[26] !== v || t[27] !== n.onContextMenu ? (b = UD("div", {
    "data-testid": "subscription-event",
    onContextMenu: n.onContextMenu,
    className: "ui-78zum5 ui-6s0dn4 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8 ui-hwpfco ui-1bcdmom ui-1hx0egp",
    children: v
  }), t[26] = v, t[27] = n.onContextMenu, t[28] = b) : b = t[28], b;
}
function ncv(e) {
  const t = I7t(13),
    {
      events: n
    } = e;
  let i;
  t[0] !== n ? (i = new Set(n.map(rcv)), t[0] = n, t[1] = i) : i = t[1];
  let r;
  t[2] !== i ? (r = [...i], t[2] = i, t[3] = r) : r = t[3];
  const s = r;
  let o;
  t[4] !== s ? (o = UD("span", {
    className: "ui-3nfvp2 ui-1q0g3np ui-6s0dn4 ui-2lah0s ui-11twubx",
    "aria-hidden": !0,
    children: s.map(icv)
  }), t[4] = s, t[5] = o) : o = t[5];
  let a;
  t[6] !== n ? (a = scv(n), t[6] = n, t[7] = a) : a = t[7];
  let c;
  t[8] !== a ? (c = UD("span", {
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv",
    children: a
  }), t[8] = a, t[9] = c) : c = t[9];
  let l;
  return t[10] !== o || t[11] !== c ? (l = U3s("span", {
    className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-euugli ui-1ns6icm",
    children: [o, c]
  }), t[10] = o, t[11] = c, t[12] = l) : l = t[12], l;
}
function icv(e) {
  return UD("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s",
    children: UD(suu, {
      source: e
    })
  }, e ?? "unknown");
}
function rcv(e) {
  return e.source;
}
function scv(e) {
  if (new Set(e.map(n => n.source)).size === 1) switch (e[0].source) {
    case "github":
      return `${e.length} GitHub events`;
    case "linear":
      return `${e.length} Linear events`;
    case "origin":
      return `${e.length} Origin events`;
    case "slack":
      return `${e.length} Slack events`;
    case "subscription":
    case void 0:
      break;
  }
  return `${e.length} events`;
}
function auu(e) {
  const t = I7t(17),
    {
      events: n
    } = e,
    {
      onBeforeTranscriptDisclosureChange: i
    } = HE(),
    [r, s] = Zav(!1);
  if (n.length === 0) return null;
  if (n.length === 1) {
    let g;
    return t[0] !== n[0] ? (g = UD(ouu, {
      event: n[0]
    }), t[0] = n[0], t[1] = g) : g = t[1], g;
  }
  let o;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(C1e.root, YBi.instantCollapse), t[2] = o) : o = t[2];
  let a;
  t[3] !== n ? (a = UD(ncv, {
    events: n
  }), t[3] = n, t[4] = a) : a = t[4];
  let c;
  t[5] !== i ? (c = g => {
    i?.(), s(g);
  }, t[5] = i, t[6] = c) : c = t[6];
  let l;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (l = Pn(C1e.content, YBi.tightStack), t[7] = l) : l = t[7];
  let u;
  t[8] !== n ? (u = n.map(ocv), t[8] = n, t[9] = u) : u = t[9];
  let h;
  t[10] !== u ? (h = UD("div", {
    ...l,
    children: u
  }), t[10] = u, t[11] = h) : h = t[11];
  let p;
  return t[12] !== r || t[13] !== a || t[14] !== c || t[15] !== h ? (p = UD("div", {
    "data-testid": "subscription-events-group",
    ...o,
    children: UD("div", {
      className: "ui-step-group-header",
      children: UD(Qee, {
        action: "Received",
        className: "ui-step-group-collapsible",
        details: a,
        expandable: !0,
        open: r,
        onOpenChange: c,
        tabularNums: !0,
        tone: "muted",
        children: h
      })
    })
  }), t[12] = r, t[13] = a, t[14] = c, t[15] = h, t[16] = p) : p = t[16], p;
}
function ocv(e, t) {
  return UD(ouu, {
    event: e
  }, t);
}
var YBi,
  cuu = W({
    "AgentTranscriptSubscriptionEvents.js"() {
      "use strict";

      I(), Ac(), nuu(), Wav(), qav(), LFs(), yN(), KBi(), ip(), P_e(), YBi = {
        tightStack: {
          kOIVth: "ui-lwqa1o",
          $$css: !0
        },
        botMark: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jg1sa",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1rplcre",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          khDVqt: "ui-uxw1ft",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        instantCollapse: {
          kaUvHv: "ui-14tz7v1",
          knUCKd: "ui-f45s7j",
          $$css: !0
        }
      };
    }
  });
import { jsx as luu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as acv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ccv(e, t) {
  return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function lcv(e, t = {}) {
  const n = new Date(e),
    i = new Date(t.nowMs ?? Date.now()),
    r = t.locale,
    s = new Intl.DateTimeFormat(r, {
      hour: "numeric",
      minute: "2-digit"
    }).format(n);
  return ccv(n, i) ? `Today ${s}` : new Intl.DateTimeFormat(r, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(n);
}
function ucv(e) {
  const t = acv(4),
    {
      row: n
    } = e;
  let i;
  t[0] !== n.timestampMs ? (i = lcv(n.timestampMs), t[0] = n.timestampMs, t[1] = i) : i = t[1];
  let r;
  return t[2] !== i ? (r = luu("div", {
    className: "ui-euugli ui-j9xw9b ui-9f619 ui-y3jwiz ui-2b8uid",
    children: luu($s, {
      as: "span",
      color: "quaternary",
      size: "md",
      children: i
    })
  }), t[2] = i, t[3] = r) : r = t[3], r;
}
var uuu,
  duu = W({
    "AgentTranscriptTimeBoundary.js"() {
      "use strict";

      I(), mw(), uuu = 26;
    }
  });
import { jsx as $3s, jsxs as huu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dcv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hcv() {
  const e = dcv(2);
  let t;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = $3s("span", {
    "aria-hidden": "true",
    className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-jm9jq1 ui-124gn8i"
  }), e[0] = t) : t = e[0];
  let n;
  return e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = huu("div", {
    "data-component": "project-unread-divider",
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-euugli ui-e0p6wg ui-9f619 ui-f6zju3 ui-1xlntvz ui-87ps6o ui-kbann2",
    children: [t, huu($s, {
      as: "span",
      rootStyle: muu.label,
      size: "sm",
      children: ["New", $3s("span", {
        className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-b3r6kr ui-zpqnlu ui-uxw1ft",
        children: " messages below"
      })]
    }), $3s("span", {
      "aria-hidden": "true",
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-jm9jq1 ui-124gn8i"
    })]
  }), e[1] = n) : n = e[1], n;
}
var puu,
  muu,
  guu = W({
    "AgentTranscriptUnreadDivider.js"() {
      "use strict";

      I(), mw(), puu = 28, muu = {
        label: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      };
    }
  });
import { jsx as SN, jsxs as uUe, Fragment as H3s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wJe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as AAn, useRef as fuu, Fragment as pcv, useLayoutEffect as mcv, useEffect as vuu } from "./react-runtime/react/esm-index-production.js";
function gcv(e) {
  const t = wJe(65),
    {
      row: n,
      renderRow: i,
      open: r,
      onOpenChange: s,
      loading: o,
      childrenVirtualized: a,
      hasRenderableChildren: c
    } = e,
    l = a === void 0 ? !1 : a,
    u = r !== void 0,
    [h, p] = AAn(void 0),
    [g, f] = AAn(!1),
    v = fuu(0),
    b = HE(),
    y = u ? r : h ?? n.defaultOpen === !0,
    w = u ? o === !0 : g;
  let E;
  t[0] !== b || t[1] !== u || t[2] !== s || t[3] !== n.sourceIds ? (E = ce => {
    if (b.onBeforeTranscriptDisclosureChange?.(), u) {
      s?.(ce);
      return;
    }
    v.current = v.current + 1;
    const le = v.current;
    if (!ce) {
      p(!1), f(!1);
      return;
    }
    const ue = b.onWorkGroupOpen?.(n.sourceIds);
    if (!ue) {
      p(!0);
      return;
    }
    f(!0), ue.then(() => {
      v.current === le && (b.onBeforeTranscriptDisclosureChange?.(), f(!1), p(!0));
    }, () => {
      v.current === le && f(!1);
    });
  }, t[0] = b, t[1] = u, t[2] = s, t[3] = n.sourceIds, t[4] = E) : E = t[4];
  const x = E;
  let A;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (A = qr({
    rootClass: "agent-transcript-work-group",
    stylexStyles: C1e.root
  }), t[5] = A) : A = t[5];
  const M = A;
  let D;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (D = qr({
    rootClass: "agent-transcript-work-group-content",
    stylexStyles: C1e.content
  }), t[6] = D) : D = t[6];
  const L = D;
  let O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te;
  if (t[7] !== l || t[8] !== x || t[9] !== c || t[10] !== y || t[11] !== w || t[12] !== i || t[13] !== n) {
    const ce = n.rows.filter(fcv),
      le = l ? n.rows.length > 0 && (!y || c !== !1) : ce.length > 0,
      ue = n.runningTaskCount !== void 0 && n.runningTaskCount > 0,
      de = n.presentation === "project",
      pe = de && n.state.kind === "active" && "tailStatus" in n ? n.tailStatus : void 0;
    let fe;
    t[28] !== pe || t[29] !== ue || t[30] !== de || t[31] !== n.progressStatus || t[32] !== n.projectInitialization || t[33] !== n.runningTaskCount || t[34] !== n.runningTaskStatus || t[35] !== n.state.durationMs ? (fe = de ? SN(vcv, {
      count: ue ? n.runningTaskCount : void 0,
      progressStatus: n.progressStatus,
      tailStatus: pe,
      runningTaskStatus: n.runningTaskStatus,
      settledVerb: pe !== void 0 || ue ? void 0 : n.projectInitialization === !0 ? "Initialized project" : "Worked",
      duration: _uu(n.state.durationMs)
    }) : void 0, t[28] = pe, t[29] = ue, t[30] = de, t[31] = n.progressStatus, t[32] = n.projectInitialization, t[33] = n.runningTaskCount, t[34] = n.runningTaskStatus, t[35] = n.state.durationMs, t[36] = fe) : fe = t[36];
    const me = fe,
      Ce = n.state.kind === "completed" && y && n.state.routedModelLabel !== void 0 && n.state.routedModelLabel.length > 0 ? n.state.routedModelLabel : void 0;
    let ye;
    t[37] !== n.state.durationMs || t[38] !== n.state.kind ? (ye = n.state.kind === "completed" ? Tcv(n.state.durationMs) : void 0, t[37] = n.state.durationMs, t[38] = n.state.kind, t[39] = ye) : ye = t[39];
    const ke = ye;
    let Re;
    t[40] !== ke || t[41] !== ue || t[42] !== Ce || t[43] !== n.runningTaskStatus || t[44] !== n.state.kind ? (Re = n.state.kind === "completed" && ue ? n.runningTaskStatus : n.state.kind === "completed" ? Ce === void 0 ? ke : uUe(H3s, {
      children: [ke === void 0 ? "" : `${ke} \xB7 `, uUe("span", {
        className: "ui-j8fevo",
        children: ["Routed to ", Ce]
      })]
    }) : void 0, t[40] = ke, t[41] = ue, t[42] = Ce, t[43] = n.runningTaskStatus, t[44] = n.state.kind, t[45] = Re) : Re = t[45];
    const Ne = Re,
      Ke = n.state.kind === "active" ? ue ? `${n.runningTaskCount} Working` : "Working" : ue ? `${n.runningTaskCount} working` : "Worked",
      qe = de ? null : Ke,
      je = de ? me : Ne;
    z = M.className, Y = M.style, q = "ui-step-group-header", O = Qee, Z = qe, X = "ui-step-group-collapsible agent-transcript-work-group-collapsible", K = je, Q = le, te = w, F = y, H = x, B = !0, G = "tertiary", j = y && !l ? SN("div", {
      className: L.className,
      style: L.style,
      children: ce.map(it => SN(pcv, {
        children: i(it)
      }, it.rowId))
    }) : null, t[7] = l, t[8] = x, t[9] = c, t[10] = y, t[11] = w, t[12] = i, t[13] = n, t[14] = O, t[15] = F, t[16] = H, t[17] = B, t[18] = G, t[19] = j, t[20] = q, t[21] = z, t[22] = Y, t[23] = Z, t[24] = X, t[25] = K, t[26] = Q, t[27] = te;
  } else O = t[14], F = t[15], H = t[16], B = t[17], G = t[18], j = t[19], q = t[20], z = t[21], Y = t[22], Z = t[23], X = t[24], K = t[25], Q = t[26], te = t[27];
  let ee;
  t[46] !== O || t[47] !== F || t[48] !== H || t[49] !== B || t[50] !== G || t[51] !== j || t[52] !== Z || t[53] !== X || t[54] !== K || t[55] !== Q || t[56] !== te ? (ee = SN(O, {
    action: Z,
    className: X,
    details: K,
    expandable: Q,
    loading: te,
    open: F,
    onOpenChange: H,
    tabularNums: B,
    tone: G,
    children: j
  }), t[46] = O, t[47] = F, t[48] = H, t[49] = B, t[50] = G, t[51] = j, t[52] = Z, t[53] = X, t[54] = K, t[55] = Q, t[56] = te, t[57] = ee) : ee = t[57];
  let ne;
  t[58] !== q || t[59] !== ee ? (ne = SN("div", {
    className: q,
    children: ee
  }), t[58] = q, t[59] = ee, t[60] = ne) : ne = t[60];
  let oe;
  return t[61] !== z || t[62] !== Y || t[63] !== ne ? (oe = SN("div", {
    className: z,
    style: Y,
    children: ne
  }), t[61] = z, t[62] = Y, t[63] = ne, t[64] = oe) : oe = t[64], oe;
}
function fcv(e) {
  return e.kind !== "activityGroup" || hAn(e);
}