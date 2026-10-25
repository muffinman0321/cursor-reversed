function Qnv(e) {
  const t = gau(19),
    {
      attachment: n,
      onOpen: i
    } = e,
    [r, s] = Znv(void 0),
    o = n.src === r ? void 0 : n.src,
    a = n.kind === "image" ? "Attached image" : "Attached video";
  let c;
  t[0] !== n.kind || t[1] !== o ? (c = o !== void 0 && (n.kind === "image" ? yPe("img", {
    alt: "",
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1e1y6u3",
    src: o,
    onError: () => s(o)
  }) : yPe("video", {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1e1y6u3",
    muted: !0,
    playsInline: !0,
    preload: "metadata",
    src: o,
    onError: () => s(o)
  })), t[0] = n.kind, t[1] = o, t[2] = c) : c = t[2];
  let l;
  t[3] !== n.kind ? (l = n.kind === "video" && yPe("span", {
    "aria-hidden": !0,
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1kky2od ui-lup9mm ui-16rqkct ui-1y30pys ui-3mhq3d ui-rfammt ui-11lhmoz ui-47corl",
    children: yPe("svg", {
      className: "ui-2lah0s ui-1ox8vmk ui-5m6it2",
      fill: "currentColor",
      viewBox: "0 0 24 24",
      children: yPe("path", {
        d: "M8 5v14l11-7z"
      })
    })
  }), t[3] = n.kind, t[4] = l) : l = t[4];
  let u;
  t[5] !== c || t[6] !== l ? (u = Ynv(Xnv, {
    children: [c, l]
  }), t[5] = c, t[6] = l, t[7] = u) : u = t[7];
  const h = u;
  if (i === void 0) {
    let f;
    return t[8] !== n.kind || t[9] !== a || t[10] !== h ? (f = yPe("div", {
      className: "ui-1n2onr6 ui-2lah0s ui-1td3qas ui-10w6t97 ui-1717udv ui-c342km ui-1e1y6u3 ui-b3r6kr ui-11ya8jg",
      "data-agent-transcript-human-attachment": n.kind,
      role: "img",
      "aria-label": a,
      children: h
    }), t[8] = n.kind, t[9] = a, t[10] = h, t[11] = f) : f = t[11], f;
  }
  let p;
  t[12] !== i ? (p = f => {
    f.stopPropagation(), i();
  }, t[12] = i, t[13] = p) : p = t[13];
  let g;
  return t[14] !== n.kind || t[15] !== a || t[16] !== h || t[17] !== p ? (g = yPe("button", {
    type: "button",
    className: "ui-1n2onr6 ui-2lah0s ui-1td3qas ui-10w6t97 ui-1717udv ui-c342km ui-1e1y6u3 ui-b3r6kr ui-11ya8jg ui-1ypdohk",
    "data-agent-transcript-human-attachment": n.kind,
    "aria-label": a,
    onClick: p,
    children: h
  }), t[14] = n.kind, t[15] = a, t[16] = h, t[17] = p, t[18] = g) : g = t[18], g;
}
var vau = W({
  "AgentTranscriptHumanAttachmentStrip.js"() {
    "use strict";

    I();
  }
});
import { jsx as _au, jsxs as Jnv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eiv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bau(e) {
  const t = eiv(8),
    {
      sender: n
    } = e,
    i = n.kind === "agent" ? "arrows-left-right" : n.kind === "voice" ? "waveform" : "person";
  let r;
  t[0] !== i ? (r = _au(ki, {
    "aria-hidden": !0,
    name: i,
    size: "sm"
  }), t[0] = i, t[1] = r) : r = t[1];
  let s;
  t[2] !== n.label ? (s = _au("span", {
    className: "ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: n.label
  }), t[2] = n.label, t[3] = s) : s = t[3];
  let o;
  return t[4] !== n.kind || t[5] !== r || t[6] !== s ? (o = Jnv("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-r9ek0c ui-12gk1gc ui-4b2ntj ui-1wm8ruf ui-spwq11 ui-k50ysn",
    "data-transcript-adjunct": "senderAttribution",
    "data-agent-transcript-human-sender": n.kind,
    children: [r, s]
  }), t[4] = n.kind, t[5] = r, t[6] = s, t[7] = o) : o = t[7], o;
}
var yau = W({
  "AgentTranscriptHumanSenderLabel.js"() {
    "use strict";

    I(), ip();
  }
});
import { jsx as Ax, jsxs as Qse, Fragment as EFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SPe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as IFs, useLayoutEffect as Sau, useEffect as tiv, useId as kau, useState as wau } from "./react-runtime/react/esm-index-production.js";
function niv(e, t) {
  const n = SPe(5),
    i = IFs(null);
  let r;
  n[0] !== e || n[1] !== t ? (r = () => {
    const a = e.current,
      c = t.current;
    if (c === null || i.current?.anchor === a || (i.current?.observer?.disconnect(), i.current = null, a === null)) return;
    const l = (p, g) => {
      c.style.setProperty(Eau, `${p}px`), c.style.setProperty(Tau, `${g}px`);
    };
    l(a.offsetWidth, a.offsetHeight);
    const u = a.ownerDocument.defaultView,
      h = u?.ResizeObserver === void 0 ? void 0 : new u.ResizeObserver(p => {
        const [g] = p,
          [f] = g.borderBoxSize;
        l(f.inlineSize, f.blockSize);
      });
    h?.observe(a), i.current = {
      anchor: a,
      observer: h
    };
  }, n[0] = e, n[1] = t, n[2] = r) : r = n[2], Sau(r);
  let s, o;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (s = () => () => {
    i.current?.observer?.disconnect(), i.current = null;
  }, o = [], n[3] = s, n[4] = o) : (s = n[3], o = n[4]), tiv(s, o);
}
function iiv(e) {
  const t = SPe(7),
    {
      status: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Ax("circle", {
    cx: "6",
    cy: "6",
    fill: "none",
    r: "5.5",
    stroke: "currentColor",
    strokeWidth: "1"
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y"
    },
    1: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-1hc1fzr"
    }
  }, t[1] = s) : s = t[1];
  const o = s[(n === "in_progress") << 0];
  let a;
  t[2] !== n ? (a = n === "in_progress" ? Qse(EFs, {
    children: [Ax("circle", {
      cx: "6",
      cy: "6",
      fill: "currentColor",
      r: "6"
    }), Qse("g", {
      fill: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1",
      className: "ui-5fwjr6",
      children: [Ax("path", {
        d: "M4 6H8"
      }), Ax("path", {
        d: "M6.2 4.2L8 6L6.2 7.8"
      })]
    })]
  }) : n === "completed" ? Qse(EFs, {
    children: [r, Ax("path", {
      d: "M3.75 6.25L5.25 7.75L8.25 4.25",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1"
    })]
  }) : r, t[2] = n, t[3] = a) : a = t[3];
  let c;
  return t[4] !== o || t[5] !== a ? (c = Ax("svg", {
    "aria-hidden": "true",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    ...o,
    children: a
  }), t[4] = o, t[5] = a, t[6] = c) : c = t[6], c;
}
function riv(e) {
  const t = SPe(12),
    {
      progress: n
    } = e,
    i = kau();
  let r;
  t[0] !== i ? (r = i.replaceAll(":", ""), t[0] = i, t[1] = r) : r = t[1];
  const s = `todo-tray-pie-${r}`,
    o = Math.min(1, Math.max(0, n)) * 100,
    a = (o / 100 * 360 - 90) * Math.PI / 180,
    c = _q + WX * Math.cos(a),
    l = _q + WX * Math.sin(a),
    u = `M ${_q} ${_q} L ${_q} ${_q - WX}`,
    h = o === 100 ? `${u} A ${WX} ${WX} 0 1 1 ${_q} ${_q + WX} A ${WX} ${WX} 0 1 1 ${_q} ${_q - WX} Z` : o > 0 ? `${u} A ${WX} ${WX} 0 ${o > 50 ? 1 : 0} 1 ${c} ${l} Z` : void 0;
  let p;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = Ax("circle", {
    cx: _q,
    cy: _q,
    r: WX - g7t / 2 + .04
  }), t[2] = p) : p = t[2];
  let g;
  t[3] !== s ? (g = Ax("defs", {
    children: Ax("clipPath", {
      id: s,
      children: p
    })
  }), t[3] = s, t[4] = g) : g = t[4];
  let f;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = Ax("circle", {
    cx: _q,
    cy: _q,
    fill: "transparent",
    r: WX,
    stroke: "currentColor",
    strokeWidth: g7t
  }), t[5] = f) : f = t[5];
  let v;
  t[6] !== s || t[7] !== h ? (v = h === void 0 ? null : Ax("path", {
    clipPath: `url(#${s})`,
    d: h,
    fill: "currentColor"
  }), t[6] = s, t[7] = h, t[8] = v) : v = t[8];
  let b;
  return t[9] !== g || t[10] !== v ? (b = Qse("svg", {
    "aria-hidden": "true",
    height: kPe,
    viewBox: `0 0 ${kPe} ${kPe}`,
    width: kPe,
    className: "ui-1lliihq ui-2lah0s ui-19aaqeu",
    children: [g, f, v]
  }), t[9] = g, t[10] = v, t[11] = b) : b = t[11], b;
}
function siv() {
  const e = SPe(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = Qse("svg", {
    "aria-hidden": "true",
    height: kPe,
    viewBox: `0 0 ${kPe} ${kPe}`,
    width: kPe,
    className: "ui-1lliihq ui-2lah0s ui-1wd3ewq",
    children: [Ax("circle", {
      cx: _q,
      cy: _q,
      fill: "none",
      r: WX,
      stroke: "currentColor",
      strokeWidth: g7t
    }), Ax("path", {
      d: "M4.25 6.75L5.75 8.25L8.75 4.75",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: g7t
    })]
  }), e[0] = t) : t = e[0], t;
}
function oiv(e) {
  const t = SPe(4),
    {
      expanded: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y ui-1bndym7 ui-wcsmn1 ui-1v7m9t8 ui-z4gly6 ui-tyu5a ui-w8ag78 ui-n0cd8s ui-10e4vud"
    },
    1: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y ui-1bndym7 ui-wcsmn1 ui-1v7m9t8 ui-z4gly6 ui-tyu5a ui-w8ag78 ui-n0cd8s ui-10e4vud ui-1iffjtl"
    }
  }, t[0] = i) : i = t[0];
  const r = i[!!n << 0];
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Ax("path", {
    d: "M6 4.5L10 8L6 11.5",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "1.25"
  }), t[1] = s) : s = t[1];
  let o;
  return t[2] !== r ? (o = Ax("svg", {
    "aria-hidden": "true",
    height: "16",
    viewBox: "0 0 16 16",
    width: "16",
    ...r,
    children: s
  }), t[2] = r, t[3] = o) : o = t[3], o;
}
function aiv(e) {
  const t = SPe(5),
    {
      summary: n,
      showChevron: i,
      expanded: r
    } = e;
  if (i) {
    let o;
    return t[0] !== r ? (o = Ax(oiv, {
      expanded: r
    }), t[0] = r, t[1] = o) : o = t[1], o;
  }
  if (n.allCompleted) {
    let o;
    return t[2] === Symbol.for("react.memo_cache_sentinel") ? (o = Ax(siv, {}), t[2] = o) : o = t[2], o;
  }
  let s;
  return t[3] !== n.progress ? (s = Ax(riv, {
    progress: n.progress
  }), t[3] = n.progress, t[4] = s) : s = t[4], s;
}
function civ(e) {
  const t = SPe(9),
    {
      todo: n
    } = e;
  let i;
  t[0] !== n.status ? (i = Ax("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od ui-lup9mm",
    children: Ax(iiv, {
      status: n.status
    })
  }), t[0] = n.status, t[1] = i) : i = t[1];
  let r;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x"
    },
    1: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x ui-byyjgo ui-5lhwog"
    }
  }, t[2] = r) : r = t[2];
  const s = r[(n.status === "completed") << 0];
  let o;
  t[3] !== s || t[4] !== n.content ? (o = Ax("span", {
    ...s,
    children: n.content
  }), t[3] = s, t[4] = n.content, t[5] = o) : o = t[5];
  let a;
  return t[6] !== i || t[7] !== o ? (a = Qse("li", {
    "data-agent-transcript-human-todo-tray-item": "",
    className: "ui-78zum5 ui-1cy8zhl ui-17d4w8g",
    children: [i, o]
  }), t[6] = i, t[7] = o, t[8] = a) : a = t[8], a;
}
function liv(e) {
  const t = SPe(5),
    {
      summary: n
    } = e;
  let i, r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Ax("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od ui-lup9mm ui-1wd3ewq ui-if65rj ui-o5v014 ui-ti2d7y",
    children: "+"
  }), r = {
    0: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x"
    },
    1: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x ui-byyjgo ui-5lhwog"
    }
  }, t[0] = i, t[1] = r) : (i = t[0], r = t[1]);
  const s = r[!!n.allCompleted << 0];
  let o;
  return t[2] !== n.remainingCount || t[3] !== s ? (o = Qse("li", {
    "data-agent-transcript-human-todo-tray-item": "",
    className: "ui-78zum5 ui-1cy8zhl ui-17d4w8g",
    children: [i, Qse("span", {
      ...s,
      children: [n.remainingCount, " more"]
    })]
  }), t[2] = n.remainingCount, t[3] = s, t[4] = o) : o = t[4], o;
}
function uiv(e) {
  const t = SPe(15),
    {
      id: n,
      revealRef: i,
      motion: r,
      filled: s,
      summary: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-rvj5dj ui-1tu4anv"
    },
    2: {
      className: "ui-rvj5dj ui-1tu4anv ui-6pf86u ui-2564zg ui-1u6ievf ui-9p7jju ui-1aquc0h"
    },
    1: {
      className: "ui-rvj5dj ui-ykr0s4 ui-2564zg ui-1u6ievf ui-ihq33y ui-ibt37v ui-1aquc0h"
    },
    3: {
      className: "ui-rvj5dj ui-ykr0s4 ui-2564zg ui-1u6ievf ui-ihq33y ui-ibt37v ui-1aquc0h"
    }
  }, t[0] = a) : a = t[0];
  const c = a[(r === "opening") << 1 | (r === "closing") << 0];
  let l;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4"
    },
    4: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2"
    },
    2: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-6pf86u ui-2564zg ui-1u6ievf ui-xq9m5j ui-1aquc0h"
    },
    6: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-6pf86u ui-2564zg ui-1u6ievf ui-xq9m5j ui-1aquc0h"
    },
    1: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    5: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    3: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    7: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    }
  }, t[1] = l) : l = t[1];
  const u = l[!!s << 2 | (r === "opening") << 1 | (r === "closing") << 0];
  let h;
  t[2] !== o.displayTodos ? (h = o.displayTodos.map(div), t[2] = o.displayTodos, t[3] = h) : h = t[3];
  let p;
  t[4] !== o ? (p = o.remainingCount > 0 && Ax(liv, {
    summary: o
  }), t[4] = o, t[5] = p) : p = t[5];
  let g;
  t[6] !== u || t[7] !== h || t[8] !== p ? (g = Ax("div", {
    className: "ui-2lwn1j ui-6ikm8r ui-10wlt62",
    children: Qse("ul", {
      ...u,
      children: [h, p]
    })
  }), t[6] = u, t[7] = h, t[8] = p, t[9] = g) : g = t[9];
  let f;
  return t[10] !== n || t[11] !== i || t[12] !== c || t[13] !== g ? (f = Ax("div", {
    ref: i,
    id: n,
    ...c,
    children: g
  }), t[10] = n, t[11] = i, t[12] = c, t[13] = g, t[14] = f) : f = t[14], f;
}
function div(e) {
  return Ax(civ, {
    todo: e
  }, e.id);
}
function hiv(e) {
  return e.inProgressTodo !== void 0 ? e.inProgressTodo.content : e.completedCount > 0 ? `${e.completedCount} of ${e.totalCount} To-dos Completed` : `${e.totalCount} To-dos`;
}
function piv(e) {
  const t = SPe(55),
    {
      summary: n,
      anchorRef: i,
      hug: r,
      filled: s,
      connectedBelow: o,
      defaultExpanded: a
    } = e,
    c = r === void 0 ? !1 : r,
    l = s === void 0 ? !1 : s,
    u = o === void 0 ? !1 : o,
    h = a === void 0 ? !1 : a,
    [p, g] = Kse(h),
    [f, v] = wau("none"),
    [b, y] = wau(!1),
    w = IFs(null),
    E = IFs(null),
    x = kau();
  let A;
  t[0] !== x ? (A = x.replaceAll(":", ""), t[0] = x, t[1] = A) : A = t[1];
  const M = `todo-tray-${A}`;
  niv(i, w);
  let D, L;
  t[2] !== f ? (D = () => {
    const fe = E.current;
    if (f === "none" || fe === null) return;
    if (typeof fe.getAnimations != "function" || fe.getAnimations().length === 0) {
      v("none");
      return;
    }
    const me = Ce => {
      Ce.target === fe && v("none");
    };
    return fe.addEventListener("animationend", me), fe.addEventListener("animationcancel", me), () => {
      fe.removeEventListener("animationend", me), fe.removeEventListener("animationcancel", me);
    };
  }, L = [f], t[2] = f, t[3] = D, t[4] = L) : (D = t[3], L = t[4]), Sau(D, L);
  let O;
  t[5] !== p || t[6] !== g ? (O = () => {
    v(p ? "closing" : "opening"), g(!p);
  }, t[5] = p, t[6] = g, t[7] = O) : O = t[7];
  const F = O;
  let H;
  t[8] !== F ? (H = fe => {
    fe.stopPropagation(), F();
  }, t[8] = F, t[9] = H) : H = t[9];
  const B = H;
  let G;
  t[10] !== F ? (G = fe => {
    (fe.key === "Enter" || fe.key === " ") && (fe.preventDefault(), fe.stopPropagation(), F());
  }, t[10] = F, t[11] = G) : G = t[11];
  const j = G;
  let q;
  t[12] !== n ? (q = hiv(n), t[12] = n, t[13] = q) : q = t[13];
  const z = q;
  let Y;
  if (t[14] !== u || t[15] !== l || t[16] !== c) {
    let fe;
    t[18] !== u || t[19] !== l ? (fe = l && [gAn.rootFilled, u && gAn.rootFilledConnectedBelow], t[18] = u, t[19] = l, t[20] = fe) : fe = t[20], Y = Pn(gAn.root, (c || l) && gAn.rootMatchAnchor, fe), t[14] = u, t[15] = l, t[16] = c, t[17] = Y;
  } else Y = t[17];
  let Z, X;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ax("div", {
    "aria-hidden": "true",
    className: "ui-2lah0s ui-82m0pu"
  }), X = {
    0: {
      className: "ui-1rq5m6k ui-mgb6t1 ui-6ikm8r ui-10wlt62"
    },
    1: {
      className: "ui-1rq5m6k ui-6ikm8r ui-10wlt62 ui-at24cr ui-kkg908 ui-aeniw3 ui-1i5b6a2"
    }
  }, t[21] = Z, t[22] = X) : (Z = t[21], X = t[22]);
  const K = X[!!l << 0],
    Q = `To-do summary: ${z}`;
  let te, ee;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (te = () => y(!0), ee = () => y(!1), t[23] = te, t[24] = ee) : (te = t[23], ee = t[24]);
  const ne = b || p;
  let oe;
  t[25] !== p || t[26] !== n || t[27] !== ne ? (oe = Ax("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od",
    children: Ax(aiv, {
      expanded: p,
      showChevron: ne,
      summary: n
    })
  }), t[25] = p, t[26] = n, t[27] = ne, t[28] = oe) : oe = t[28];
  let ce;
  t[29] !== z || t[30] !== n.completedCount || t[31] !== n.inProgressTodo || t[32] !== n.totalCount ? (ce = n.inProgressTodo === void 0 ? Ax("span", {
    className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-uxw1ft ui-101abm8 ui-ryxfnj ui-lyipyv ui-68av9p ui-sdc18k",
    children: z
  }) : Qse(EFs, {
    children: [Ax("span", {
      className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-uxw1ft ui-101abm8 ui-ryxfnj ui-lyipyv ui-68av9p ui-chnxy8",
      children: z
    }), Qse("span", {
      className: "ui-2lah0s ui-1wd3ewq ui-chnxy8 ui-1ks1olk ui-uxw1ft ui-68av9p",
      children: [n.completedCount + 1, "/", n.totalCount]
    })]
  }), t[29] = z, t[30] = n.completedCount, t[31] = n.inProgressTodo, t[32] = n.totalCount, t[33] = ce) : ce = t[33];
  let le;
  t[34] !== M || t[35] !== p || t[36] !== B || t[37] !== j || t[38] !== Q || t[39] !== oe || t[40] !== ce ? (le = Qse("div", {
    "aria-controls": M,
    "aria-expanded": p,
    "aria-label": Q,
    role: "button",
    tabIndex: 0,
    onClick: B,
    onKeyDown: j,
    onMouseEnter: te,
    onMouseLeave: ee,
    className: "ui-78zum5 ui-6s0dn4 ui-17d4w8g ui-14tg6i9 ui-sdc18k ui-1ypdohk ui-1hc1fzr ui-18uuni6 ui-19991ni ui-1g2r6go ui-z4gly6 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-xolfoi",
    children: [oe, ce]
  }), t[34] = M, t[35] = p, t[36] = B, t[37] = j, t[38] = Q, t[39] = oe, t[40] = ce, t[41] = le) : le = t[41];
  let ue;
  t[42] !== M || t[43] !== p || t[44] !== l || t[45] !== f || t[46] !== n ? (ue = (p || f === "closing") && Ax(uiv, {
    filled: l,
    id: M,
    motion: f,
    revealRef: E,
    summary: n
  }), t[42] = M, t[43] = p, t[44] = l, t[45] = f, t[46] = n, t[47] = ue) : ue = t[47];
  let de;
  t[48] !== K || t[49] !== le || t[50] !== ue ? (de = Qse("div", {
    ...K,
    children: [le, ue]
  }), t[48] = K, t[49] = le, t[50] = ue, t[51] = de) : de = t[51];
  let pe;
  return t[52] !== Y || t[53] !== de ? (pe = Qse("div", {
    ref: w,
    "data-agent-transcript-human-todo-tray": "",
    ...Y,
    children: [Z, de]
  }), t[52] = Y, t[53] = de, t[54] = pe) : pe = t[54], pe;
}
var Cau,
  Tau,
  Eau,
  gAn,
  WX,
  g7t,
  kPe,
  _q,
  miv = W({
    "AgentTranscriptHumanTodoTray.js"() {
      "use strict";

      I(), Ac(), M_e(), Cau = 200, Tau = "--agent-transcript-human-todo-tray-anchor-height", Eau = "--agent-transcript-human-todo-tray-anchor-width", gAn = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-t7fyls",
          "--agent-transcript-human-todo-tray-inset": "ui-id8qmw",
          keoZOQ: "ui-7y04aq",
          km5ZXQ: "ui-ctay5b",
          koQZXg: "ui-kqp6mf",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-y13l1i",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-163pfp",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-6iuazf",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-13747pv ui-s3j1zr",
          "--agent-transcript-human-todo-tray-surface": "ui-h2hcg7 ui-5ukx5b",
          kWkggS: "ui-1i5b6a2",
          k1ekBW: "ui-ts7igz",
          kIyJzY: "ui-1g2r6go",
          kAMwcw: "ui-z4gly6",
          $$css: !0
        },
        rootMatchAnchor: {
          "--agent-transcript-human-todo-tray-inset": "ui-1d2wrrb",
          "--agent-transcript-human-todo-tray-surface": "ui-llyd9i",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-1ott7oa",
          koQZXg: "ui-8x9d4c",
          kpe85a: "ui-1jkygx",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        rootFilled: {
          "--agent-transcript-human-todo-tray-start-corner": "ui-ai11ua",
          "--agent-transcript-human-todo-tray-end-corner": "ui-v8ukgf",
          kIxVMA: "ui-17dj63q",
          ksF3WI: "ui-174bj4h",
          kqGeR4: "ui-1apfvch",
          kYm2EN: "ui-pbxe51",
          kWkggS: "ui-jbqb8w",
          kKwaWg: "ui-z0kx2w",
          kgSjnq: "ui-by4w8v",
          k1YJky: "ui-culzci",
          kz484i: "ui-iy17q3",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kpe85a: "ui-1xpa7k",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        rootFilledConnectedBelow: {
          "--agent-transcript-human-todo-tray-end-corner": "ui-vigr4c",
          $$css: !0
        }
      }, WX = 5.5, g7t = 1, kPe = WX * 2 + g7t * 2, _q = kPe / 2;
    }
  });
import { jsx as Jse, jsxs as f7t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Iau(e, t) {
  e.stopPropagation(), t?.();
}
function giv(e, t, n) {
  switch (e) {
    case "pending":
      return `Connect with ${t}`;
    case "authenticating":
      return `Authenticating ${t}...`;
    case "authenticated":
      return n ? `${t} is already authenticated` : `${t} is authenticated`;
    case "skipped":
      return `Skipped authentication for ${t}`;
    default:
      return e;
  }
}
function fiv(e) {
  const t = xFs(13),
    {
      errorMessage: n
    } = e,
    [i, r] = Kse(!1),
    s = s2s("mcpAuthToolCall")?.error ?? "MCP authentication";
  let o;
  t[0] !== r ? (o = () => r(viv), t[0] = r, t[1] = o) : o = t[1];
  let a, c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = Jse($s, {
    as: "span",
    color: "secondary",
    size: "md",
    children: s
  }), c = Jse($s, {
    as: "span",
    color: "tertiary",
    size: "md",
    truncate: !0,
    children: Rau
  }), t[2] = a, t[3] = c) : (a = t[2], c = t[3]);
  let l;
  t[4] !== i || t[5] !== o ? (l = f7t("button", {
    "aria-expanded": i,
    "data-component": "mcp-auth-error",
    onClick: o,
    type: "button",
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-h8yej3 ui-1ghz6dp ui-1717udv ui-c342km ui-ng3xce ui-jbqb8w ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-lyipyv ui-87ps6o ui-1ypdohk ui-dpxx8g ui-jb2p0i ui-11wthnw ui-1vwwtox ui-19aaqeu",
    children: [a, c]
  }), t[4] = i, t[5] = o, t[6] = l) : l = t[6];
  let u;
  t[7] !== n || t[8] !== i ? (u = i ? Jse($s, {
    as: "div",
    color: "tertiary",
    "data-component": "mcp-auth-error-details",
    rootStyle: Mau.errorDetails,
    size: "md",
    children: n
  }) : null, t[7] = n, t[8] = i, t[9] = u) : u = t[9];
  let h;
  return t[10] !== l || t[11] !== u ? (h = f7t("div", {
    className: "ui-198po50",
    children: [l, u]
  }), t[10] = l, t[11] = u, t[12] = h) : h = t[12], h;
}
function viv(e) {
  return !e;
}
function _iv(e) {
  const t = xFs(3),
    {
      serverId: n,
      iconSrc: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = Jse(Qu.HeaderIcon, {
    color: "secondary",
    children: Jse(W3i, {
      serverId: n,
      src: i
    })
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function biv(e) {
  const t = xFs(36),
    {
      state: n,
      serverLabel: i,
      alreadyAuthenticated: r,
      serverIdentifier: s,
      iconSrc: o,
      showTimeout: a,
      timeoutStartedAtMs: c,
      timeoutMs: l,
      signInError: u,
      onSkip: h,
      onAuthenticate: p
    } = e,
    g = r === void 0 ? !1 : r,
    f = a === void 0 ? !1 : a,
    v = l === void 0 ? xau : l,
    b = n === "pending",
    y = n === "authenticating",
    w = (b || y) && p !== void 0,
    E = b && u !== void 0,
    x = !w;
  let A;
  t[0] !== o || t[1] !== s ? (A = Jse(Qu.HeaderLeading, {
    children: Jse(_iv, {
      iconSrc: o,
      serverId: s
    })
  }), t[0] = o, t[1] = s, t[2] = A) : A = t[2];
  let M;
  t[3] !== g || t[4] !== i || t[5] !== n ? (M = giv(n, i, g), t[3] = g, t[4] = i, t[5] = n, t[6] = M) : M = t[6];
  let D;
  t[7] !== M ? (D = Jse(Qu.HeaderTitle, {
    children: M
  }), t[7] = M, t[8] = D) : D = t[8];
  let L;
  t[9] !== y || t[10] !== E || t[11] !== b || t[12] !== u ? (L = b || y ? Jse(Qu.HeaderDescription, {
    lineClamp: 2,
    children: E ? `Couldn't start sign-in: ${u}` : Aau
  }) : null, t[9] = y, t[10] = E, t[11] = b, t[12] = u, t[13] = L) : L = t[13];
  let O;
  t[14] !== D || t[15] !== L ? (O = f7t(Qu.HeaderContent, {
    children: [D, L]
  }), t[14] = D, t[15] = L, t[16] = O) : O = t[16];
  let F;
  t[17] !== x || t[18] !== A || t[19] !== O ? (F = f7t(Qu.Header, {
    variant: "flat",
    paddingBottom: x,
    children: [A, O]
  }), t[17] = x, t[18] = A, t[19] = O, t[20] = F) : F = t[20];
  let H;
  t[21] !== y || t[22] !== E || t[23] !== p || t[24] !== h || t[25] !== w ? (H = w ? Jse(Qu.Footer, {
    secondaryAction: h ? Jse(Sr, {
      onClick: j => Iau(j, h),
      children: "Skip"
    }) : void 0,
    primaryAction: Jse(Sr, {
      variant: "primary",
      onClick: j => Iau(j, p),
      children: y ? f7t("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [Jse(xx, {
          variant: "ring",
          indeterminate: !0,
          size: "sm"
        }), "Authenticating..."]
      }) : E ? "Sign in again" : "Authenticate"
    })
  }) : null, t[21] = y, t[22] = E, t[23] = p, t[24] = h, t[25] = w, t[26] = H) : H = t[26];
  let B;
  t[27] !== b || t[28] !== f || t[29] !== v || t[30] !== c ? (B = f ? Jse(Qu.Timeout, {
    durationMs: v,
    fill: b ? "visible" : "hidden",
    startedAtMs: c
  }) : null, t[27] = b, t[28] = f, t[29] = v, t[30] = c, t[31] = B) : B = t[31];
  let G;
  return t[32] !== F || t[33] !== H || t[34] !== B ? (G = f7t(Qu.Root, {
    children: [F, H, B]
  }), t[32] = F, t[33] = H, t[34] = B, t[35] = G) : G = t[35], G;
}
var xau,
  Aau,
  Rau,
  Mau,
  yiv = W({
    "AgentTranscriptMcpAuthCard.js"() {
      "use strict";

      I(), mw(), G3i(), j8t(), M_e(), Ade(), pw(), uAn(), xau = 3e4, Aau = "Enables the agent to use custom tools and third-party integrations.", Rau = "attempted", Mau = {
        errorDetails: {
          kLKAdn: "ui-f6zju3",
          khDVqt: "ui-126k92a",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
function uSt(e) {
  return e && typeof e == "object" ? e : {};
}
function Siv(e, t) {
  const n = t && t.length === e.length ? t : void 0;
  return e.map((i, r) => ({
    key: String(i),
    value: i,
    label: n?.[r] ?? String(i)
  }));
}
function kiv(e) {
  const t = [];
  for (const n of e) {
    if (!n || typeof n != "object" || !Object.hasOwn(n, "const")) continue;
    const {
      const: i,
      title: r
    } = n;
    t.push({
      key: String(i),
      value: i,
      label: typeof r == "string" && r.length > 0 ? r : String(i)
    });
  }
  return t;
}
function Dau(e) {
  const t = uSt(e);
  if (Array.isArray(t.enum)) return Siv(t.enum, t.enumNames);
  for (const n of [t.oneOf, t.anyOf]) if (Array.isArray(n)) {
    const i = kiv(n);
    if (i.length > 0) return i;
  }
}
function v7t(e) {
  if (e.type === "boolean") return {
    kind: "boolean"
  };
  if (e.type === "array") {
    const n = Dau(e.items);
    return n ? {
      kind: "multiSelect",
      options: n
    } : {
      kind: "text"
    };
  }
  const t = Dau(e);
  return t ? {
    kind: "singleSelect",
    options: t
  } : e.type === "number" || e.type === "integer" ? {
    kind: "number"
  } : {
    kind: "text"
  };
}
function yBi(e, t) {
  if (e !== void 0) return Object.hasOwn(e, t) ? e[t] : void 0;
}
function Pau() {
  return Object.create(null);
}
function Lau(e) {
  return e === void 0 ? !0 : typeof e == "string" ? e.trim() === "" : e.length === 0;
}
function Nau(e) {
  return typeof e == "string" ? [e] : e;
}
function Oau(e, t) {
  const n = e.find(i => i.key === t);
  return n !== void 0 ? n.value : t;
}
function wiv(e, t, n) {
  const i = t.default,
    r = i != null;
  switch (e.kind) {
    case "singleSelect":
      return ((r ? e.options.find(o => o.key === String(i)) : void 0) ?? (n ? e.options[0] : void 0))?.key;
    case "multiSelect":
      {
        const s = Array.isArray(i) ? i : [];
        return e.options.filter(o => s.some(a => String(a) === o.key)).map(o => o.key);
      }
    case "boolean":
      return r ? String(i) : "false";
    case "number":
    case "text":
      return r ? String(i) : void 0;
  }
}
function Civ(e) {
  const t = e?.properties ?? {},
    n = e?.required ?? [],
    i = Pau();
  for (const [r, s] of Object.entries(t)) {
    const o = uSt(s),
      a = wiv(v7t(o), o, n.includes(r));
    a !== void 0 && (i[r] = a);
  }
  return {
    ...i
  };
}
function Fau(e) {
  const t = e?.properties ?? {},
    n = new Set();
  for (const i of Object.values(t)) {
    const r = uSt(i);
    v7t(r).kind === "singleSelect" ? n.add("enum") : r.type && n.add(r.type);
  }
  return Array.from(n);
}
function Tiv(e, t, n) {
  if (e.kind === "multiSelect") {
    const r = Nau(n);
    return r.length > 0 ? r.map(s => Oau(e.options, s)) : void 0;
  }
  const i = typeof n == "string" ? n : "";
  if (i.trim() === "") switch (e.kind) {
    case "boolean":
      return !1;
    case "singleSelect":
      return;
    case "number":
    case "text":
      return i;
  }
  switch (e.kind) {
    case "singleSelect":
      return Oau(e.options, i);
    case "boolean":
      return i === "true";
    case "number":
      {
        const r = Number(i);
        return Number.isNaN(r) ? i : t.type === "integer" ? Math.floor(r) : r;
      }
    case "text":
      return i;
  }
}
function Eiv(e, t) {
  const n = Pau(),
    i = t?.properties ?? {};
  for (const [r, s] of Object.entries(e)) {
    const o = yBi(i, r);
    if (!o) {
      n[r] = s;
      continue;
    }
    const a = uSt(o),
      c = Tiv(v7t(a), a, s);
    c !== void 0 && (n[r] = c);
  }
  return {
    ...n
  };
}
function Iiv(e, t) {
  const n = t?.properties ?? {},
    i = t?.required ?? [];
  for (const r of i) {
    const s = uSt(yBi(n, r));
    if (v7t(s).kind !== "boolean" && Lau(yBi(e, r))) return `${r} is required`;
  }
  for (const [r, s] of Object.entries(e)) {
    if (Lau(s)) continue;
    const o = yBi(n, r);
    if (o === void 0) continue;
    const a = xiv(r, s, uSt(o));
    if (a !== void 0) return a;
  }
}
function Bau(e) {
  return `${e} ${e === 1 ? "option" : "options"}`;
}
function xiv(e, t, n) {
  const i = v7t(n);
  switch (i.kind) {
    case "singleSelect":
      return typeof t != "string" || !i.options.some(r => r.key === t) ? `${e} must be one of: ${i.options.map(r => r.label).join(", ")}` : void 0;
    case "multiSelect":
      {
        const r = Nau(t);
        if (!r.every(a => i.options.some(c => c.key === a))) return `${e} must only include: ${i.options.map(a => a.label).join(", ")}`;
        const {
          minItems: s,
          maxItems: o
        } = n;
        return typeof s == "number" && r.length < s ? `Select at least ${Bau(s)} for ${e}` : typeof o == "number" && r.length > o ? `Select at most ${Bau(o)} for ${e}` : void 0;
      }
    case "boolean":
      return;
    case "text":
      return typeof t != "string" ? void 0 : n.format === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? `Please enter a valid email address for ${e}` : void 0;
    case "number":
      {
        const r = typeof t == "string" ? Number(t) : Number.NaN;
        return Number.isNaN(r) ? `Please enter a valid ${n.type} for ${e}` : n.type === "integer" && !Number.isInteger(r) ? `Please enter a valid integer for ${e}` : n.minimum !== void 0 && r < n.minimum ? `${e} must be at least ${n.minimum}` : n.maximum !== void 0 && r > n.maximum ? `${e} must be at most ${n.maximum}` : void 0;
      }
  }
}
var Uau = W({
  "mcp-elicitation-schema.js"() {
    "use strict";

    I();
  }
});
import { jsx as AFs, jsxs as Aiv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Riv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tte(e) {
  const t = Riv(26);
  let n, i, r, s, o, a, c, l, u;
  t[0] !== e ? ({
    className: n,
    variant: l,
    size: u,
    ref: a,
    disabled: i,
    startIcon: c,
    endIcon: r,
    inputGroupRootStyle: s,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9]);
  const h = l === void 0 ? "default" : l,
    p = u === void 0 ? "lg" : u;
  let g;
  t[10] !== c ? (g = c != null && AFs(m_.Icon, {
    name: c
  }), t[10] = c, t[11] = g) : g = t[11];
  let f;
  t[12] !== o || t[13] !== a ? (f = AFs(m_.Input, {
    ref: a,
    ...o
  }), t[12] = o, t[13] = a, t[14] = f) : f = t[14];
  let v;
  t[15] !== r ? (v = r != null && AFs(m_.Icon, {
    name: r
  }), t[15] = r, t[16] = v) : v = t[16];
  let b;
  return t[17] !== n || t[18] !== i || t[19] !== s || t[20] !== p || t[21] !== g || t[22] !== f || t[23] !== v || t[24] !== h ? (b = Aiv(m_.Root, {
    className: n,
    rootStyle: s,
    variant: h,
    size: p,
    disabled: i,
    children: [g, f, v]
  }), t[17] = n, t[18] = i, t[19] = s, t[20] = p, t[21] = g, t[22] = f, t[23] = v, t[24] = h, t[25] = b) : b = t[25], b;
}
var dJe = W({
  "Input.js"() {
    "use strict";

    I(), Sde();
  }
});
import * as dSt from "./react-runtime/react/esm-index-production.js";