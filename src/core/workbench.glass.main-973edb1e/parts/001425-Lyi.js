function Lyi(t) {
  const e = ZUS(13),
    {
      children: n,
      inset: i,
      surface: r
    } = t,
    s = i === void 0 ? KMp : i,
    o = r === void 0 ? "card" : r,
    a = JUS(null),
    [l, c] = ejS(.3);
  let u, d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    const b = a.current;
    if (b === null) return;
    const y = () => {
        b.clientWidth > 0 && c(b.clientWidth / VMp);
      },
      S = new ResizeObserver(y);
    return S.observe(b), y(), () => S.disconnect();
  }, d = [], e[0] = u, e[1] = d) : (u = e[0], d = e[1]), tjS(u, d);
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-6ikm8r ui-10wlt62 ui-cq4si4"
    },
    1: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-6ikm8r ui-10wlt62 ui-jbqb8w"
    }
  }, e[2] = h) : h = e[2];
  const p = h[(o === "transparent") << 0];
  let f;
  e[3] !== s || e[4] !== l ? (f = yn(YMp.page(l, s)), e[3] = s, e[4] = l, e[5] = f) : f = e[5];
  let g;
  e[6] !== n || e[7] !== f ? (g = qMp("div", {
    ...f,
    children: n
  }), e[6] = n, e[7] = f, e[8] = g) : g = e[8];
  let _;
  return e[9] !== o || e[10] !== p || e[11] !== g ? (_ = qMp("div", {
    ref: a,
    "data-component": "scaled-preview",
    "data-surface": o,
    ...p,
    children: g
  }), e[9] = o, e[10] = p, e[11] = g, e[12] = _) : _ = e[12], _;
}
var zMp,
  VMp,
  KMp,
  YMp,
  PLa = L({
    "ScaledPreview.js"() {
      "use strict";

      E(), Za(), zMp = {
        kzqmXN: "ui-1m258z3",
        k3aq6I: "ui-sqj5wx",
        k3nNDw: "ui-1al4vs7",
        kfzvcC: "ui-47corl",
        kMwMTN: "ui-1wd3ewq",
        k9WMMc: "ui-dpxx8g",
        $$css: !0
      }, VMp = 320, KMp = {
        block: 12,
        inline: 24
      }, YMp = {
        page: (t, e) => [zMp, {
          kLKAdn: e.block != null ? "ui-1jm3axb" : e.block,
          kpe85a: e.inline != null ? "ui-wsd3xy" : e.inline,
          kGO01o: e.block != null ? "ui-jqpyvm" : e.block,
          kE3dHu: e.inline != null ? "ui-13e46o5" : e.inline,
          $$css: !0
        }, {
          "--x-transform": `scale(${t})` != null ? `scale(${t})` : void 0,
          "--x-paddingTop": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e.block),
          "--x-paddingRight": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e.inline),
          "--x-paddingBottom": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e.block),
          "--x-paddingLeft": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e.inline)
        }]
      };
    }
  });
import { jsx as XMp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as njS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ijS(t) {
  const e = njS(5),
    {
      mermaid: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    block: 16,
    inline: 18
  }, e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = ["```mermaid", n, "```"], e[1] = n, e[2] = r) : r = e[2];
  const s = r.join(`
`);
  let o;
  return e[3] !== s ? (o = XMp(Lyi, {
    inset: i,
    children: XMp(hT, {
      size: "sm",
      gfm: !0,
      allowMermaid: !0,
      children: s
    })
  }), e[3] = s, e[4] = o) : o = e[4], o;
}
var rjS = L({
  "MermaidThumbnail.js"() {
    "use strict";

    E(), PLa(), zz();
  }
});
import { jsx as DGe, jsxs as MLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ojS(t) {
  return t.replace(/\.[^.]+$/, "");
}
function ajS(t) {
  const e = sjS(11),
    {
      item: n
    } = t;
  let i;
  e[0] !== n.title ? (i = ojS(n.title), e[0] = n.title, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = DGe("span", {
    className: "ui-1n2onr6 ui-1w1dqhi ui-h8yej3 ui-2lah0s ui-c9gmzx"
  }), e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = DGe("span", {
    className: "ui-1lliihq ui-1i1m3gp ui-19v9tvf ui-4hqft8 ui-87ps6o",
    "aria-hidden": !0,
    children: "\u{1F4C4}"
  }), e[3] = o) : o = e[3];
  let a;
  e[4] !== r ? (a = DGe("span", {
    className: "ui-1om1abp ui-6ikm8r ui-10wlt62 ui-1wd3ewq ui-fifm61 ui-1u7k74 ui-1xlr1w8 ui-lyipyv ui-uxw1ft",
    children: r
  }), e[4] = r, e[5] = a) : a = e[5];
  let l;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = DGe("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-1ed6fcf ui-r9ek0c ui-4b2ntj ui-yyubip ui-1u7k74",
    children: DGe($t, {
      name: "logo-notion",
      size: 6,
      "aria-hidden": !0
    })
  }), e[6] = l) : l = e[6];
  let c;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (c = DGe("span", {
    className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1om1abp",
    children: [100, 92, 78].map(cjS)
  }), e[7] = c) : c = e[7];
  let u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = DGe("span", {
    className: "ui-78zum5 ui-dt5ytf ui-1ok221b ui-6ikm8r ui-10wlt62 ui-1e1y6u3 ui-flfp0o",
    children: JMp.map(ljS)
  }), e[8] = u) : u = e[8];
  let d;
  return e[9] !== a ? (d = MLa("span", {
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-78zum5 ui-dt5ytf ui-6ikm8r ui-10wlt62 ui-f1vpex ui-1wd3ewq ui-dpxx8g",
    children: [s, MLa("span", {
      className: "ui-1n2onr6 ui-78zum5 ui-12lumcd ui-dt5ytf ui-4arcmf ui-exx8yu ui-cicffo ui-1xlntvz ui-1lqa7cf",
      children: [o, a, l, c, u]
    })]
  }), e[9] = a, e[10] = d) : d = e[10], d;
}
function ljS(t, e) {
  const [n, i] = t;
  return MLa("span", {
    ...{
      0: {
        className: "ui-rvj5dj ui-ju1xpo ui-6s0dn4 ui-11twubx ui-1nn3v0j ui-g31tg3 ui-1120s5i ui-43mhey ui-178xt8z ui-13fuv20 ui-1aeic0j ui-19aaqeu ui-yyubip ui-1u7k74"
      },
      1: {
        className: "ui-rvj5dj ui-ju1xpo ui-6s0dn4 ui-11twubx ui-1nn3v0j ui-g31tg3 ui-1120s5i ui-43mhey ui-13fuv20 ui-1aeic0j ui-19aaqeu ui-yyubip ui-1u7k74 ui-972fbf"
      }
    }[(e === 0) << 0],
    children: [DGe("span", {
      children: n
    }), DGe("span", {
      ...{
        0: {
          className: "ui-1i4c3av ui-4p5aij ui-g31tg3 ui-1j85h84 ui-43mhey ui-1buh4up ui-p6nzhx ui-1e1qvfe ui-o5v014 ui-k50ysn ui-uxw1ft"
        },
        2: {
          className: "ui-1i4c3av ui-4p5aij ui-g31tg3 ui-1j85h84 ui-43mhey ui-1e1qvfe ui-o5v014 ui-k50ysn ui-uxw1ft ui-1xvwvse ui-1hn9r2r"
        },
        1: {
          className: "ui-1i4c3av ui-4p5aij ui-g31tg3 ui-1j85h84 ui-43mhey ui-1e1qvfe ui-o5v014 ui-k50ysn ui-uxw1ft ui-flfp0o ui-4b2ntj"
        },
        3: {
          className: "ui-1i4c3av ui-4p5aij ui-g31tg3 ui-1j85h84 ui-43mhey ui-1e1qvfe ui-o5v014 ui-k50ysn ui-uxw1ft ui-flfp0o ui-4b2ntj"
        }
      }[(i === "Draft") << 1 | (i === "Blocked") << 0],
      children: i
    })]
  }, n);
}
function cjS(t) {
  return DGe("span", {
    ...yn(ZMp.notionBar(t))
  }, t);
}
var QMp,
  ZMp,
  JMp,
  ujS = L({
    "NotionPageThumbnail.js"() {
      "use strict";

      E(), Za(), xd(), QMp = {
        kzqmXN: "ui-5lhr3w",
        kZKoxP: "ui-36qwtl",
        kaIpWk: "ui-1i4c3av",
        kWkggS: "ui-1qmjd7y",
        $$css: !0
      }, ZMp = {
        notionBar: t => [QMp, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}%`)
        }]
      }, JMp = [["Section one", "Ready"], ["Section two", "Draft"], ["Section three", "Blocked"]];
    }
  });
import { jsx as DLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as djS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hjS() {
  const t = djS(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = DLa("span", {
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-78zum5 ui-6s0dn4 ui-l56j7k ui-cq4si4",
    children: DLa("span", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1mh7f6w",
      children: DLa($t, {
        name: "book",
        size: 40,
        "aria-hidden": !0
      })
    })
  }), t[0] = e) : e = t[0], e;
}
var pjS = L({
  "RepoThumbnail.js"() {
    "use strict";

    E(), xd();
  }
});
import { jsx as eDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tDp(t) {
  const e = mjS(6),
    {
      inset: n,
      markdown: i,
      surface: r
    } = t;
  let s;
  e[0] !== i ? (s = eDp(hT, {
    size: "sm",
    gfm: !0,
    children: i
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  return e[2] !== n || e[3] !== r || e[4] !== s ? (o = eDp(Lyi, {
    inset: n,
    surface: r,
    children: s
  }), e[2] = n, e[3] = r, e[4] = s, e[5] = o) : o = e[5], o;
}
var nDp = L({
  "MarkdownPreview.js"() {
    "use strict";

    E(), zz(), PLa();
  }
});
import { jsx as rGt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gjS(t) {
  const e = fjS(14),
    {
      item: n,
      icon: i
    } = t;
  if (n.kind === "repo") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = rGt(hjS, {}), e[0] = c) : c = e[0], c;
  }
  if (n.kind === "notion") {
    let c;
    return e[1] !== n ? (c = rGt(ajS, {
      item: n
    }), e[1] = n, e[2] = c) : c = e[2], c;
  }
  if (n.kind === "figma") {
    let c;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = rGt(zUS, {}), e[3] = c) : c = e[3], c;
  }
  let r;
  e[4] !== n ? (r = GUS(n), e[4] = n, e[5] = r) : r = e[5];
  const s = r;
  if (s) {
    let c;
    return e[6] !== s ? (c = rGt(ijS, {
      mermaid: s
    }), e[6] = s, e[7] = c) : c = e[7], c;
  }
  let o;
  e[8] !== n ? (o = $Mp(n), e[8] = n, e[9] = o) : o = e[9];
  const a = o;
  if (a) {
    let c;
    return e[10] !== a ? (c = rGt(tDp, {
      markdown: a
    }), e[10] = a, e[11] = c) : c = e[11], c;
  }
  let l;
  return e[12] !== i ? (l = rGt("span", {
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-78zum5 ui-6s0dn4 ui-l56j7k",
    children: rGt($t, {
      name: i,
      size: 40,
      "aria-hidden": !0
    })
  }), e[12] = i, e[13] = l) : l = e[13], l;
}
var vjS = L({
  "GalleryThumbnail.js"() {
    "use strict";

    E(), qUS(), QUS(), rjS(), ujS(), pjS(), nDp(), xd();
  }
});
import { jsx as Zz, jsxs as Oyi, Fragment as NLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _qr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _jS(t) {
  const e = _qr(22),
    {
      item: n,
      viewMode: i,
      onLinkClick: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = i === "list" ? Zz(SjS, {
    item: n
  }) : i === "icon" ? Zz(yjS, {
    item: n
  }) : Zz(bjS, {
    item: n
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n.href ? (a = Qoe(n.href), e[3] = n.href, e[4] = a) : a = e[4];
  const l = a;
  if (l) {
    let d;
    e[5] !== r || e[6] !== l ? (d = g => {
      r?.(l, g) && g.preventDefault();
    }, e[5] = r, e[6] = l, e[7] = d) : d = e[7];
    const h = d;
    let p;
    e[8] !== i ? (p = i === "list" ? {
      className: "ui-rvj5dj ui-h8yej3 ui-1rz828m ui-6s0dn4 ui-jtu30w ui-1oot3zn ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-972fbf ui-gfja2r ui-so031l ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1q0q8m5 ui-1b16gh4 ui-17fyfba ui-jbqb8w ui-qjnua1 ui-1wd3ewq ui-dpxx8g ui-krqix3 ui-1ypdohk"
    } : i === "icon" ? {
      className: "ui-78zum5 ui-h8yej3 ui-2aouup ui-dt5ytf ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-c342km ui-ng3xce ui-1043rbw ui-jbqb8w ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-2b8uid ui-krqix3 ui-1ypdohk"
    } : {
      className: "ui-krqix3 ui-78zum5 ui-h8yej3 ui-1e4dklr ui-dt5ytf ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-c342km ui-ng3xce ui-1043rbw ui-jbqb8w ui-1wd3ewq ui-t0e3qv ui-2b8uid"
    }, e[8] = i, e[9] = p) : p = e[9];
    let f;
    return e[10] !== o || e[11] !== h || e[12] !== l || e[13] !== p ? (f = Zz("a", {
      href: l,
      target: "_blank",
      rel: "noopener noreferrer",
      onClick: h,
      ...p,
      children: o
    }), e[10] = o, e[11] = h, e[12] = l, e[13] = p, e[14] = f) : f = e[14], f;
  }
  if (i === "list") {
    let d;
    return e[15] !== o ? (d = Zz("div", {
      className: "ui-rvj5dj ui-h8yej3 ui-1rz828m ui-6s0dn4 ui-jtu30w ui-1oot3zn ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-972fbf ui-gfja2r ui-so031l ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1q0q8m5 ui-1b16gh4 ui-17fyfba ui-jbqb8w ui-qjnua1 ui-1wd3ewq ui-t0e3qv ui-dpxx8g ui-krqix3",
      children: o
    }), e[15] = o, e[16] = d) : d = e[16], d;
  }
  let c;
  e[17] !== i ? (c = i === "icon" ? {
    className: "ui-78zum5 ui-h8yej3 ui-2aouup ui-dt5ytf ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-c342km ui-ng3xce ui-1043rbw ui-jbqb8w ui-1wd3ewq ui-t0e3qv ui-6ikm8r ui-10wlt62 ui-2b8uid ui-krqix3"
  } : {
    className: "ui-krqix3 ui-78zum5 ui-h8yej3 ui-1e4dklr ui-dt5ytf ui-6s0dn4 ui-pkkfsy ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey ui-c342km ui-ng3xce ui-1043rbw ui-jbqb8w ui-1wd3ewq ui-t0e3qv ui-2b8uid"
  }, e[17] = i, e[18] = c) : c = e[18];
  let u;
  return e[19] !== o || e[20] !== c ? (u = Zz("article", {
    ...c,
    children: o
  }), e[19] = o, e[20] = c, e[21] = u) : u = e[21], u;
}
function bjS(t) {
  const e = _qr(19),
    {
      item: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "ui-1n2onr6 ui-6ikm8r ui-10wlt62 ui-2lah0s ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-cq4si4 ui-1mh7f6w ui-h8yej3 ui-1lne3s1 ui-1043rbw"
    },
    1: {
      className: "ui-1n2onr6 ui-6ikm8r ui-10wlt62 ui-2lah0s ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-cq4si4 ui-1mh7f6w ui-h8yej3 ui-1043rbw ui-pi5jss"
    }
  }, e[0] = i) : i = e[0];
  const r = i[(n.kind === "figma") << 0];
  let s;
  e[1] !== n ? (s = LLa(n), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== n || e[4] !== s ? (o = Zz(gjS, {
    item: n,
    icon: s
  }), e[3] = n, e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== n ? (a = wjS(n), e[6] = n, e[7] = a) : a = e[7];
  let l;
  e[8] !== a ? (l = Zz(Jt, {
    size: "xs",
    weight: "medium",
    className: "ui-10l6tqk ui-8hg36d ui-8v6s6i ui-1e1y6u3 ui-4p5aij ui-1tlft3r ui-1j85h84 ui-tw3t59 ui-3dhcaw ui-19aaqeu ui-tvhhri",
    children: a
  }), e[8] = a, e[9] = l) : l = e[9];
  let c;
  e[10] !== r || e[11] !== o || e[12] !== l ? (c = Oyi("span", {
    ...r,
    children: [o, l]
  }), e[10] = r, e[11] = o, e[12] = l, e[13] = c) : c = e[13];
  let u;
  e[14] !== n.title ? (u = Zz("span", {
    className: "ui-78zum5 ui-h8yej3 ui-euugli ui-dt5ytf ui-195vfkc ui-exx8yu ui-17v7654 ui-18d9i69 ui-1lfpczk",
    children: Zz(Jt, {
      as: "span",
      size: "md",
      weight: "regular",
      className: "ui-1lliihq ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-2b8uid",
      children: n.title
    })
  }), e[14] = n.title, e[15] = u) : u = e[15];
  let d;
  return e[16] !== c || e[17] !== u ? (d = Oyi(NLa, {
    children: [c, u]
  }), e[16] = c, e[17] = u, e[18] = d) : d = e[18], d;
}
function yjS(t) {
  const e = _qr(9),
    {
      item: n
    } = t;
  let i;
  e[0] !== n ? (i = LLa(n), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = Zz("span", {
    className: "ui-1n2onr6 ui-6ikm8r ui-10wlt62 ui-2lah0s ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1mh7f6w ui-78zum5 ui-1fu8urw ui-1peatla ui-6s0dn4 ui-l56j7k ui-c342km ui-ng3xce ui-1m7fhj7 ui-flfp0o",
    children: Zz($t, {
      name: i,
      size: 40,
      "aria-hidden": !0
    })
  }), e[2] = i, e[3] = r) : r = e[3];
  let s;
  e[4] !== n.title ? (s = Zz("span", {
    className: "ui-78zum5 ui-h8yej3 ui-euugli ui-dt5ytf ui-195vfkc",
    children: Zz(Jt, {
      as: "span",
      size: "md",
      weight: "regular",
      className: "ui-1lliihq ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: n.title
    })
  }), e[4] = n.title, e[5] = s) : s = e[5];
  let o;
  return e[6] !== r || e[7] !== s ? (o = Oyi(NLa, {
    children: [r, s]
  }), e[6] = r, e[7] = s, e[8] = o) : o = e[8], o;
}
function SjS(t) {
  const e = _qr(21),
    {
      item: n
    } = t;
  let i;
  e[0] !== n ? (i = LLa(n), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = Zz("span", {
    className: "ui-1n2onr6 ui-6ikm8r ui-10wlt62 ui-2lah0s ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1mh7f6w ui-78zum5 ui-1xp8n7a ui-mix8c7 ui-6s0dn4 ui-l56j7k ui-c342km ui-ng3xce ui-2u8bby ui-jbqb8w",
    children: Zz($t, {
      name: i,
      size: "base",
      "aria-hidden": !0
    })
  }), e[2] = i, e[3] = r) : r = e[3];
  let s;
  e[4] !== n.title ? (s = Zz("span", {
    className: "ui-78zum5 ui-h8yej3 ui-euugli ui-dt5ytf ui-195vfkc",
    children: Zz(Jt, {
      as: "span",
      size: "md",
      weight: "regular",
      className: "ui-1lliihq ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: n.title
    })
  }), e[4] = n.title, e[5] = s) : s = e[5];
  let o;
  e[6] !== r || e[7] !== s ? (o = Oyi("span", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-ehausa ui-v0g687",
    children: [r, s]
  }), e[6] = r, e[7] = s, e[8] = o) : o = e[8];
  let a;
  e[9] !== n ? (a = kjS(n), e[9] = n, e[10] = a) : a = e[10];
  let l;
  e[11] !== a ? (l = Zz(Jt, {
    as: "span",
    size: "md",
    weight: "regular",
    className: "ui-1lliihq ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-19aaqeu",
    children: a
  }), e[11] = a, e[12] = l) : l = e[12];
  let c;
  e[13] !== n ? (c = CjS(n), e[13] = n, e[14] = c) : c = e[14];
  let u;
  e[15] !== c ? (u = Zz(Jt, {
    as: "span",
    size: "md",
    weight: "regular",
    numeric: !0,
    className: "ui-1lliihq ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1e4uaio",
    children: c
  }), e[15] = c, e[16] = u) : u = e[16];
  let d;
  return e[17] !== o || e[18] !== l || e[19] !== u ? (d = Oyi(NLa, {
    children: [o, l, u]
  }), e[17] = o, e[18] = l, e[19] = u, e[20] = d) : d = e[20], d;
}
function LLa(t) {
  return kwt[t.kind].icon;
}
function kjS(t) {
  return kwt[t.kind].kindLabel;
}
function wjS(t) {
  return kwt[t.kind].badgeLabel;
}
function CjS(t) {
  return t.subtitle ?? "-";
}
var TjS = L({
  "ContextCard.js"() {
    "use strict";

    E(), jMp(), vjS(), Mkt(), Ob(), xd();
  }
});
import { jsx as iDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as EjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function IjS(t) {
  const e = EjS(6),
    {
      mode: n,
      onModeChange: i
    } = t;
  let r;
  e[0] !== i ? (r = a => {
    a !== null && i(a);
  }, e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = rDp.map(xjS), e[2] = s) : s = e[2];
  let o;
  return e[3] !== n || e[4] !== r ? (o = iDp(F1, {
    value: n,
    onValueChange: r,
    variant: "ghost",
    size: "md",
    menuSize: "md",
    contentWidth: 160,
    placement: "bottom-end",
    "aria-label": "Context view",
    options: s
  }), e[3] = n, e[4] = r, e[5] = o) : o = e[5], o;
}
function xjS(t) {
  return {
    value: t.id,
    label: t.label,
    leading: iDp($t, {
      name: t.iconName,
      size: "base",
      "aria-hidden": !0
    })
  };
}
var rDp,
  AjS = L({
    "ContextViewModeMenu.js"() {
      "use strict";

      E(), xjt(), xd(), rDp = [{
        id: "gallery",
        label: "Gallery",
        iconName: "grid"
      }, {
        id: "icon",
        label: "Icons",
        iconName: "folder"
      }, {
        id: "list",
        label: "List",
        iconName: "list-bullets"
      }];
    }
  });
import { jsx as Vne, jsxs as sGt, Fragment as RjS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as sDp } from "./react-runtime/react/esm-index-production.js";
function PjS(t) {
  const e = OLa(18),
    {
      items: n,
      onLinkClick: i
    } = t,
    [r, s] = sDp("gallery");
  let o;
  e[0] !== n ? (o = LjS(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o,
    [l, c] = sDp(MjS);
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = b => {
    c(y => {
      const S = new Set(y);
      return S.has(b) ? S.delete(b) : S.add(b), S;
    });
  }, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== r ? (h = Vne("div", {
    className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-13a6bvl ui-ehausa",
    children: Vne(IjS, {
      mode: r,
      onModeChange: s
    })
  }), e[3] = r, e[4] = h) : h = e[4];
  let p;
  e[5] !== r ? (p = r === "list" ? Vne(DjS, {}) : null, e[5] = r, e[6] = p) : p = e[6];
  let f;
  e[7] !== l || e[8] !== a || e[9] !== i || e[10] !== r ? (f = a.length === 0 ? Vne(Jt, {
    as: "div",
    size: "md",
    className: "ui-13ly8rp ui-196pc8s ui-1xlntvz ui-22095l ui-1e4uaio",
    children: "No context has been added yet."
  }) : a.map(b => {
    const y = l.has(b.id);
    return Vne(NjS, {
      group: b,
      viewMode: r,
      collapsed: y,
      onLinkClick: i,
      onToggle: () => d(b.id)
    }, b.id);
  }), e[7] = l, e[8] = a, e[9] = i, e[10] = r, e[11] = f) : f = e[11];
  let g;
  e[12] !== p || e[13] !== f ? (g = sGt("div", {
    className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-1oot3zn ui-6ikm8r ui-1odjw0f ui-13ly8rp ui-1xpa7k ui-1xlntvz ui-1uhho1l ui-1rohswg",
    children: [p, f]
  }), e[12] = p, e[13] = f, e[14] = g) : g = e[14];
  let _;
  return e[15] !== h || e[16] !== g ? (_ = sGt("div", {
    className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-1oot3zn ui-6ikm8r ui-10wlt62",
    "data-project-surface": "context",
    children: [h, g]
  }), e[15] = h, e[16] = g, e[17] = _) : _ = e[17], _;
}
function MjS() {
  return new Set();
}
function DjS() {
  const t = OLa(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = sGt("div", {
    className: "ui-rvj5dj ui-6s0dn4 ui-jtu30w ui-1oot3zn ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-so031l ui-1q0q8m5 ui-17fyfba ui-4b2ntj ui-tvhhri ui-1vyo3qp",
    children: [Vne(Jt, {
      size: "sm",
      children: "Name"
    }), Vne(Jt, {
      size: "sm",
      children: "Kind"
    }), Vne(Jt, {
      size: "sm",
      children: "Description"
    })]
  }), t[0] = e) : e = t[0], e;
}
function NjS(t) {
  const e = OLa(33),
    {
      group: n,
      viewMode: i,
      collapsed: r,
      onLinkClick: s,
      onToggle: o
    } = t,
    a = !r,
    l = `${r ? "Expand" : "Collapse"} ${n.label}`;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-78zum5 ui-eq5yr9 ui-6s0dn4 ui-pkkfsy ui-493x5y ui-1yxiud8 ui-b6dno7 ui-yab65l ui-c342km ui-ng3xce ui-1043rbw ui-jbqb8w ui-qjnua1 ui-1wd3ewq ui-1ypdohk ui-dpxx8g"
    },
    1: {
      className: "ui-rvj5dj ui-h8yej3 ui-6s0dn4 ui-jtu30w ui-1oot3zn ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-c342km ui-so031l ui-1q0q8m5 ui-17fyfba ui-2u8bby ui-jbqb8w ui-qjnua1 ui-1wd3ewq ui-1ypdohk ui-dpxx8g"
    }
  }, e[0] = c) : c = e[0];
  const u = c[(i === "list") << 0];
  let d;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "ui-4b2ntj ui-11xpdln ui-gdialr ui-6ekqhr"
    },
    1: {
      className: "ui-4b2ntj ui-11xpdln ui-gdialr ui-6ekqhr ui-9tu13d"
    }
  }, e[1] = d) : d = e[1];
  const h = d[!!r << 0];
  let p;
  e[2] !== h ? (p = Vne($t, {
    name: "chevron-down",
    size: "xs",
    "aria-hidden": !0,
    ...h
  }), e[2] = h, e[3] = p) : p = e[3];
  let f;
  e[4] !== n.iconName ? (f = Vne($t, {
    name: n.iconName,
    size: "base",
    "aria-hidden": !0,
    className: "ui-1mh7f6w"
  }), e[4] = n.iconName, e[5] = f) : f = e[5];
  let g;
  e[6] !== n.label ? (g = Vne(Jt, {
    as: "span",
    size: "md",
    weight: "medium",
    children: n.label
  }), e[6] = n.label, e[7] = g) : g = e[7];
  let _;
  e[8] !== n.items.length ? (_ = Vne(Jt, {
    size: "sm",
    weight: "regular",
    numeric: !0,
    className: "ui-1e4uaio",
    children: n.items.length
  }), e[8] = n.items.length, e[9] = _) : _ = e[9];
  let b;
  e[10] !== _ || e[11] !== p || e[12] !== f || e[13] !== g ? (b = sGt("span", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-pkkfsy",
    children: [p, f, g, _]
  }), e[10] = _, e[11] = p, e[12] = f, e[13] = g, e[14] = b) : b = e[14];
  let y;
  e[15] !== i ? (y = i === "list" ? sGt(RjS, {
    children: [Vne("span", {
      "aria-hidden": !0
    }), Vne("span", {
      "aria-hidden": !0
    })]
  }) : null, e[15] = i, e[16] = y) : y = e[16];
  let S;
  e[17] !== o || e[18] !== a || e[19] !== b || e[20] !== y || e[21] !== l || e[22] !== u ? (S = sGt("button", {
    type: "button",
    "aria-expanded": a,
    "aria-label": l,
    onClick: o,
    ...u,
    children: [b, y]
  }), e[17] = o, e[18] = a, e[19] = b, e[20] = y, e[21] = l, e[22] = u, e[23] = S) : S = e[23];
  let k;
  e[24] !== r || e[25] !== n.items || e[26] !== s || e[27] !== i ? (k = r ? null : Vne("ul", {
    ...{
      0: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4"
      },
      8: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4"
      },
      4: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-11qjcnl ui-pqajaz ui-j1vagl ui-bldk9i"
      },
      12: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-11qjcnl ui-pqajaz ui-j1vagl ui-bldk9i"
      },
      2: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-1r9gxpu ui-j1vagl ui-bldk9i"
      },
      10: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-1r9gxpu ui-j1vagl ui-bldk9i"
      },
      6: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-pqajaz ui-1r9gxpu ui-j1vagl ui-bldk9i"
      },
      14: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-pqajaz ui-1r9gxpu ui-j1vagl ui-bldk9i"
      },
      1: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-f6zju3"
      },
      9: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-f6zju3"
      },
      5: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-11qjcnl ui-pqajaz ui-j1vagl ui-bldk9i ui-f6zju3"
      },
      13: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-11qjcnl ui-pqajaz ui-j1vagl ui-bldk9i ui-f6zju3"
      },
      3: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-1r9gxpu ui-j1vagl ui-bldk9i ui-f6zju3"
      },
      11: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-1r9gxpu ui-j1vagl ui-bldk9i ui-f6zju3"
      },
      7: {
        className: "ui-rvj5dj ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1yxiud8 ui-cnij5n ui-yab65l ui-3ct3a4 ui-pqajaz ui-1r9gxpu ui-j1vagl ui-bldk9i ui-f6zju3"
      },
      15: {
        className: "ui-78zum5 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-dt5ytf ui-xhr3t ui-3ct3a4 ui-pqajaz ui-1r9gxpu ui-j1vagl ui-bldk9i ui-f6zju3"
      }
    }[(i === "list") << 3 | (i === "gallery") << 2 | (i === "icon") << 1 | (i === "icon") << 0],
    children: n.items.map(T => Vne("li", {
      ...{
        0: {},
        2: {
          className: "ui-78zum5 ui-5yr21d ui-uk3077 ui-l56j7k"
        },
        1: {
          className: "ui-78zum5 ui-l56j7k"
        },
        3: {
          className: "ui-5yr21d ui-uk3077 ui-78zum5 ui-l56j7k"
        }
      }[(i === "gallery") << 1 | (i === "icon") << 0],
      children: Vne(_jS, {
        item: T,
        viewMode: i,
        onLinkClick: s
      })
    }, T.id))
  }), e[24] = r, e[25] = n.items, e[26] = s, e[27] = i, e[28] = k) : k = e[28];
  let w;
  return e[29] !== n.label || e[30] !== S || e[31] !== k ? (w = sGt("section", {
    className: "ui-78zum5 ui-dt5ytf ui-xhr3t",
    "aria-label": n.label,
    children: [S, k]
  }), e[29] = n.label, e[30] = S, e[31] = k, e[32] = w) : w = e[32], w;
}
function LjS(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.kind,
      r = e.get(i) ?? [];
    r.push(n), e.set(i, r);
  }
  return Array.from(e.entries()).sort(([n], [i]) => HUS(n, i)).map(([n, i]) => ({
    id: n,
    label: kwt[n].groupLabel,
    iconName: kwt[n].icon,
    items: i
  }));
}
var OjS = L({
  "ContextTab.js"() {
    "use strict";

    E(), TjS(), AjS(), jMp(), Ob(), xd();
  }
});
import { jsx as oDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aDp(t) {
  const e = FjS(12),
    {
      status: n,
      size: i,
      iconSet: r
    } = t,
    s = r === void 0 ? "badge" : r;
  let o;
  e[0] !== n ? (o = yn(lDp[n]), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== s || e[3] !== n ? (a = BjS(n, s), e[2] = s, e[3] = n, e[4] = a) : a = e[4];
  const l = n === "working" ? "spin" : void 0;
  let c;
  e[5] !== i || e[6] !== a || e[7] !== l ? (c = oDp($t, {
    name: a,
    size: i,
    modifier: l,
    "aria-hidden": !0
  }), e[5] = i, e[6] = a, e[7] = l, e[8] = c) : c = e[8];
  let u;
  return e[9] !== o || e[10] !== c ? (u = oDp("span", {
    ...o,
    children: c
  }), e[9] = o, e[10] = c, e[11] = u) : u = e[11], u;
}
function BjS(t, e) {
  return t === "done" ? e === "checklist" ? "check" : "check-circle" : t === "attention" ? "exclamation-circle" : "loading";
}
var lDp,
  cDp = L({
    "ProjectAgentStatusGlyph.js"() {
      "use strict";

      E(), Za(), xd(), lDp = {
        working: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        done: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        attention: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        }
      };
    }
  });
function uDp(t) {
  const e = t.roleId;
  return e !== void 0 ? {
    roleId: e,
    tone: hDp[e],
    label: dDp[e]
  } : {
    tone: "default",
    label: t.role?.trim() || t.name.trim() || "Agent"
  };
}
var dDp,
  hDp,
  pDp = L({
    "projectAgentRole.js"() {
      "use strict";

      E(), dDp = {
        explorer: "Explorer",
        designer: "Designer",
        reviewer: "Reviewer",
        debugger: "Debugger"
      }, hDp = {
        explorer: "blue",
        designer: "magenta",
        reviewer: "orange",
        debugger: "green"
      };
    }
  });
import { jsx as Fyi, jsxs as bqr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as UjS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jjS(t) {
  const e = UjS(42),
    {
      agent: n
    } = t;
  let i, r, s, o, a, l, c, u, d, h;
  e[0] !== n ? (s = uDp(n), e[11] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui--default-marker ui-78zum5 ui-9f619 ui-1wxaq2x ui-6s0dn4 ui-1oot3zn ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-so031l ui-1q0q8m5 ui-17fyfba ui-1m7fhj7"
  }, e[11] = h) : h = e[11], d = "ui-1n2onr6 ui-78zum5 ui-2lah0s", r = Vit, a = s.tone, l = "surface", c = "agent-role-tone", u = fDp.avatarShell, i = $t, o = $jS(s.roleId), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h) : (i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10]);
  let p;
  e[12] !== i || e[13] !== o ? (p = Fyi(i, {
    name: o,
    size: "lg",
    "aria-hidden": !0
  }), e[12] = i, e[13] = o, e[14] = p) : p = e[14];
  let f;
  e[15] !== r || e[16] !== a || e[17] !== l || e[18] !== c || e[19] !== u || e[20] !== p ? (f = Fyi(r, {
    tone: a,
    variant: l,
    marker: c,
    rootStyle: u,
    children: p
  }), e[15] = r, e[16] = a, e[17] = l, e[18] = c, e[19] = u, e[20] = p, e[21] = f) : f = e[21];
  let g;
  e[22] !== n.status ? (g = Fyi("span", {
    className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-78zum5 ui-1kky2od ui-lup9mm ui-6s0dn4 ui-l56j7k ui-1i4c3av ui-3dhcaw ui-191g0ku",
    children: Fyi(aDp, {
      status: n.status,
      size: "sm"
    })
  }), e[22] = n.status, e[23] = g) : g = e[23];
  let _;
  e[24] !== g || e[25] !== d || e[26] !== f ? (_ = bqr("span", {
    className: d,
    children: [f, g]
  }), e[24] = g, e[25] = d, e[26] = f, e[27] = _) : _ = e[27];
  let b;
  e[28] !== n.name ? (b = Fyi(Jt, {
    as: "span",
    size: "md",
    weight: "medium",
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1wd3ewq",
    children: n.name
  }), e[28] = n.name, e[29] = b) : b = e[29];
  const y = n.role ?? s.label;
  let S;
  e[30] !== n.status ? (S = HjS(n.status), e[30] = n.status, e[31] = S) : S = e[31];
  let k;
  e[32] !== y || e[33] !== S ? (k = bqr(Jt, {
    as: "span",
    size: "md",
    weight: "regular",
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj",
    children: [y, " \xB7 ", S]
  }), e[32] = y, e[33] = S, e[34] = k) : k = e[34];
  let w;
  e[35] !== b || e[36] !== k ? (w = bqr("span", {
    className: "ui-78zum5 ui-euugli ui-12lumcd ui-dt5ytf ui-195vfkc",
    children: [b, k]
  }), e[35] = b, e[36] = k, e[37] = w) : w = e[37];
  let T;
  return e[38] !== _ || e[39] !== w || e[40] !== h ? (T = bqr("li", {
    ...h,
    children: [_, w]
  }), e[38] = _, e[39] = w, e[40] = h, e[41] = T) : T = e[41], T;
}
function $jS(t) {
  return t ? mDp[t] : "agent";
}
function HjS(t) {
  switch (t) {
    case "working":
      return "Working";
    case "done":
      return "Done";
    case "attention":
      return "Needs attention";
  }
}
var mDp,
  fDp,
  WjS = L({
    "CustomizeAgentRow.js"() {
      "use strict";

      E(), cDp(), Kit(), pDp(), xd(), Ob(), mDp = {
        explorer: "compass",
        designer: "brush",
        reviewer: "check-circle",
        debugger: "bug"
      }, fDp = {
        avatarShell: {
          k1xSpc: "ui-3nfvp2",
          kzqmXN: "ui-gd8bvy",
          kZKoxP: "ui-1fgtraw",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kaIpWk: "ui-1i4c3av",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kGVxlE: "ui-cxb6k5",
          $$css: !0
        }
      };
    }
  });
import { jsx as RCn, jsxs as gDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GjS } from "./react-runtime/react/esm-compiler-runtime-production.js";