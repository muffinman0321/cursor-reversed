import { useState as HfS, useRef as WfS, useEffect as GfS } from "./react-runtime/react/esm-index-production.js";
function qfS(t) {
  const e = [];
  for (const n of t) switch (n.type) {
    case "thinking":
      e.push(`[Thinking]
${n.thinking}`);
      break;
    case "assistant-message":
      e.push(n.message);
      break;
    case "tool-call":
      {
        const {
          action: i,
          details: r
        } = c8r(n.toolCallVm);
        e.push(r ? `[${i}] ${r}` : `[${i}]`);
        break;
      }
  }
  return e.join(`

`);
}
function zfS(t) {
  const e = $fS(12),
    {
      steps: n
    } = t,
    {
      copyToClipboard: i
    } = VI(),
    [r, s] = HfS(!1),
    o = WfS(null);
  let a, l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => () => {
    o.current && clearTimeout(o.current);
  }, l = [], e[0] = a, e[1] = l) : (a = e[0], l = e[1]), GfS(a, l);
  let c;
  e[2] !== i || e[3] !== n ? (c = () => {
    i && (i(qfS(n)), s(!0), o.current && clearTimeout(o.current), o.current = setTimeout(() => {
      s(!1), o.current = null;
    }, 2e3));
  }, e[2] = i, e[3] = n, e[4] = c) : c = e[4];
  const u = c;
  if (!i) return null;
  let d;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = N0n(mn.Trigger, {
    children: N0n(co, {
      icon: "ellipsis",
      size: "sm",
      variant: "ghost",
      "aria-label": "More actions"
    })
  }), e[5] = d) : d = e[5];
  const h = r ? "check" : "copy";
  let p;
  e[6] !== h ? (p = N0n($t, {
    name: h
  }), e[6] = h, e[7] = p) : p = e[7];
  const f = r ? "Copied!" : "Copy Message";
  let g;
  return e[8] !== u || e[9] !== p || e[10] !== f ? (g = N0n("div", {
    className: "ui-78zum5 ui-13a6bvl ui-1iorvi4 ui-1xpa7k ui-18d9i69 ui-1uhho1l",
    children: jfS(mn, {
      children: [d, N0n(mn.Content, {
        "aria-label": "Turn actions",
        children: N0n(mn.Item, {
          leading: p,
          onSelect: u,
          children: f
        })
      })]
    })
  }), e[8] = u, e[9] = p, e[10] = f, e[11] = g) : g = e[11], g;
}
var Xdp,
  VfS = L({
    "TurnActions.js"() {
      "use strict";

      E(), yO(), i0n(), n$(), nL(), xd(), Xdp = 0;
    }
  });
function xUr(t) {
  const e = t?.trim();
  if (!e || !e.startsWith(AUr)) return;
  const n = e.slice(AUr.length).trim();
  return n.length > 0 ? n : void 0;
}
var AUr,
  Qdp = L({
    "task-followup-utils.js"() {
      "use strict";

      E(), AUr = "Follow up task ";
    }
  });
function Zdp(t) {
  return Object.keys(t).filter(e => t[e] !== void 0);
}
function RUr(t, e) {
  if (t === e) return !0;
  if (t === null || e === null) return !1;
  if (typeof t != "object" || typeof e != "object") return Object.is(t, e);
  const n = Array.isArray(t);
  if (n !== Array.isArray(e)) return !1;
  if (n) {
    const a = t,
      l = e;
    if (a.length !== l.length) return !1;
    for (let c = 0; c < a.length; c++) if (!RUr(a[c], l[c])) return !1;
    return !0;
  }
  const i = t,
    r = e,
    s = Zdp(i),
    o = new Set(Zdp(r));
  if (s.length !== o.size) return !1;
  for (const a of s) if (!o.has(a) || !RUr(i[a], r[a])) return !1;
  return !0;
}
var Jdp,
  ehp = L({
    "tool-call-view-model.js"() {
      "use strict";

      E(), Jdp = ["askQuestionToolCall", "awaitToolCall", "computerUseToolCall", "connectScmToolCall", "createPlanToolCall", "deleteToolCall", "editToolCall", "generateImageToolCall", "getMcpToolsToolCall", "globToolCall", "grepToolCall", "lsToolCall", "mcpAuthToolCall", "mcpToolCall", "readLintsToolCall", "readMcpResourceToolCall", "readTodosToolCall", "readToolCall", "reflectToolCall", "replaceEnvToolCall", "semSearchToolCall", "setupVmEnvironmentToolCall", "shellToolCall", "switchModeToolCall", "taskToolCall", "updateTodosToolCall", "webFetchToolCall", "webSearchToolCall"];
    }
  });
import { jsx as P0t, jsxs as PUr, Fragment as KfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as YfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as XfS } from "./react-runtime/react/esm-index-production.js";
function thp() {
  return MUr.actions;
}
function nhp() {
  return MUr.action;
}
function ihp() {
  return MUr.actionLabel;
}
function QfS(t) {
  const e = YfS(17),
    {
      actions: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t,
    [s, o] = XfS(!1);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = yn(thp()), e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = yn(nhp()), e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = yn(ihp()), e[2] = d) : d = e[2];
  const h = d,
    p = `Ran ${n.length} browser action${n.length === 1 ? "" : "s"}`;
  let f;
  e[3] !== n.length ? (f = n.length > 0 ? () => o(!0) : void 0, e[3] = n.length, e[4] = f) : f = e[4];
  let g;
  e[5] !== p || e[6] !== f ? (g = P0t(DC, {
    action: p,
    loading: !1,
    onClick: f
  }), e[5] = p, e[6] = f, e[7] = g) : g = e[7];
  let _;
  e[8] !== p || e[9] !== n || e[10] !== s || e[11] !== i || e[12] !== r ? (_ = n.length > 0 && PUr(xr, {
    open: s,
    onOpenChange: o,
    size: "lg",
    children: [PUr(xr.Header, {
      children: [P0t(xr.Title, {
        children: p
      }), P0t(xr.Close, {})]
    }), P0t(xr.Content, {
      children: P0t(Uf, {
        maxHeight: 500,
        children: P0t("div", {
          className: l.className,
          style: l.style,
          children: n.map((y, S) => {
            const k = `${y.action}-${S}`;
            return PUr("div", {
              className: u.className,
              style: u.style,
              children: [P0t("div", {
                className: h.className,
                style: h.style,
                children: y.action
              }), P0t(kUr, {
                screenshotDataUri: y.screenshotDataUri,
                textContent: y.textContent,
                consoleOutput: y.consoleOutput,
                logFilePath: y.logFilePath,
                onFileClick: i,
                onFileContextMenu: r
              })]
            }, k);
          })
        })
      })
    })]
  }), e[8] = p, e[9] = n, e[10] = s, e[11] = i, e[12] = r, e[13] = _) : _ = e[13];
  let b;
  return e[14] !== g || e[15] !== _ ? (b = PUr(KfS, {
    children: [g, _]
  }), e[14] = g, e[15] = _, e[16] = b) : b = e[16], b;
}
var MUr,
  ZfS = L({
    "BrowserScriptToolCallView.js"() {
      "use strict";

      E(), Za(), gae(), mIa(), HZ(), y2(), MUr = {
        actions: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1oot3zn",
          $$css: !0
        },
        action: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        actionLabel: {
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        }
      };
    }
  });
import { jsx as VZ, jsxs as x_e, Fragment as JfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DUr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as l_i } from "./react-runtime/react/esm-index-production.js";
function rhp(t) {
  const e = DUr(11),
    {
      cursorPosition: n,
      renderedWidth: i,
      naturalWidth: r,
      renderedHeight: s,
      naturalHeight: o
    } = t,
    a = n.x / r * 100,
    l = n.y / o * 100,
    c = i / r,
    u = s / o,
    d = (c + u) / 2,
    h = Math.max(24, 32 * d);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-10l6tqk ui-47corl ui-ewr88n"
  }, e[0] = p) : p = e[0];
  const f = p;
  let g;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-10l6tqk ui-u96u03 ui-13vifvy ui-16rqkct ui-dh2fpr ui-1y0btm7 ui-1rwoj0y ui-11lhmoz ui-1isz15 ui-1m9vv7p ui-a3vuyk ui-a4qsjk"
  }, e[1] = g) : g = e[1];
  const _ = g,
    b = `${a}%`,
    y = `${l}%`;
  let S;
  e[2] !== b || e[3] !== y ? (S = {
    ...f.style,
    left: b,
    top: y
  }, e[2] = b, e[3] = y, e[4] = S) : S = e[4];
  let k;
  e[5] !== n.type || e[6] !== h ? (k = n.type === "click" && VZ("div", {
    className: _.className,
    style: {
      ..._.style,
      width: h,
      height: h
    }
  }), e[5] = n.type, e[6] = h, e[7] = k) : k = e[7];
  let w;
  return e[8] !== S || e[9] !== k ? (w = x_e("div", {
    className: f.className,
    style: S,
    children: [ohp, k]
  }), e[8] = S, e[9] = k, e[10] = w) : w = e[10], w;
}
function egS(t) {
  const e = DUr(11),
    {
      screenshotDataUri: n,
      cursorPosition: i
    } = t,
    [r, s] = l_i(null),
    [o, a] = l_i(null);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = g => {
    if (!g) return;
    const _ = new ResizeObserver(b => {
      for (const y of b) {
        const {
          width: S,
          height: k
        } = y.contentRect;
        a({
          w: S,
          h: k
        });
      }
    });
    return _.observe(g), () => _.disconnect();
  }, e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = g => {
    const _ = g.currentTarget;
    s({
      w: _.naturalWidth,
      h: _.naturalHeight
    }), a({
      w: _.clientWidth,
      h: _.clientHeight
    });
  }, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== n ? (h = VZ("img", {
    ref: c,
    src: n,
    alt: "Computer use screenshot",
    className: "ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1lliihq ui-1e1y6u3",
    onLoad: d
  }), e[2] = n, e[3] = h) : h = e[3];
  let p;
  e[4] !== i || e[5] !== r || e[6] !== o ? (p = i && r && o && VZ(rhp, {
    cursorPosition: i,
    renderedWidth: o.w,
    naturalWidth: r.w,
    renderedHeight: o.h,
    naturalHeight: r.h
  }), e[4] = i, e[5] = r, e[6] = o, e[7] = p) : p = e[7];
  let f;
  return e[8] !== h || e[9] !== p ? (f = x_e("div", {
    "data-computer-use-screenshot": "",
    className: "ui-1n2onr6 ui-2lah0s ui-1lliihq ui-upz64d ui-1mm9u0k ui-pgsqhg ui-h2ylfo ui-11fneen ui-1mds6oj ui-1e1y6u3 ui-b3r6kr ui-i07v4r",
    children: [h, p]
  }), e[8] = h, e[9] = p, e[10] = f) : f = e[10], f;
}
function tgS(t) {
  const e = DUr(19),
    {
      screenshotDataUri: n,
      cursorPosition: i,
      isOpen: r,
      onOpenChange: s,
      children: o
    } = t,
    [a, l] = l_i(null),
    [c, u] = l_i(null);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = w => {
    if (!w) return;
    const T = new ResizeObserver(I => {
      for (const A of I) {
        const {
          width: P,
          height: M
        } = A.contentRect;
        u({
          w: P,
          h: M
        });
      }
    });
    return T.observe(w), () => T.disconnect();
  }, e[0] = d) : d = e[0];
  const h = d;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = w => {
    const T = w.currentTarget;
    l({
      w: T.naturalWidth,
      h: T.naturalHeight
    }), u({
      w: T.clientWidth,
      h: T.clientHeight
    });
  }, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = x_e(xr.Header, {
    children: [VZ(xr.Title, {
      children: "Screenshot"
    }), VZ(xr.Close, {})]
  }), e[2] = g) : g = e[2];
  let _;
  e[3] !== n ? (_ = VZ("img", {
    ref: h,
    src: n,
    alt: "Computer use screenshot (full)",
    className: "ui-193iq5w ui-t7dq6l ui-1lliihq",
    onLoad: f
  }), e[3] = n, e[4] = _) : _ = e[4];
  let b;
  e[5] !== i || e[6] !== a || e[7] !== c ? (b = i && a && c && VZ(rhp, {
    cursorPosition: i,
    renderedWidth: c.w,
    naturalWidth: a.w,
    renderedHeight: c.h,
    naturalHeight: a.h
  }), e[5] = i, e[6] = a, e[7] = c, e[8] = b) : b = e[8];
  let y;
  e[9] !== _ || e[10] !== b ? (y = x_e("div", {
    className: "ui-1n2onr6 ui-1rg5ohu",
    children: [_, b]
  }), e[9] = _, e[10] = b, e[11] = y) : y = e[11];
  let S;
  e[12] !== o || e[13] !== y ? (S = VZ(xr.Content, {
    children: x_e("div", {
      className: "ui-78zum5 ui-dt5ytf ui-167g77z ui-t970qd ui-13e3tqs",
      children: [o, y]
    })
  }), e[12] = o, e[13] = y, e[14] = S) : S = e[14];
  let k;
  return e[15] !== r || e[16] !== s || e[17] !== S ? (k = x_e(xr, {
    open: r,
    onOpenChange: s,
    size: "xl",
    children: [g, S]
  }), e[15] = r, e[16] = s, e[17] = S, e[18] = k) : k = e[18], k;
}
function shp(t) {
  const e = DUr(37),
    {
      action: n,
      details: i,
      loading: r,
      screenshotDataUri: s,
      error: o,
      actions: a,
      durationMs: l,
      cursorPosition: c
    } = t,
    [u, d] = l_i(!1),
    h = s != null && s !== "",
    p = o ?? i,
    f = h && r !== !0,
    g = h ? "row" : "stack";
  let _;
  e[0] !== f ? (_ = f ? () => d(!0) : void 0, e[0] = f, e[1] = _) : _ = e[1];
  const b = f ? n : void 0;
  let y;
  e[2] !== c || e[3] !== h || e[4] !== s ? (y = h ? VZ(Bd.Media, {
    rootStyle: NUr.mediaPad,
    children: VZ(egS, {
      screenshotDataUri: s,
      cursorPosition: c
    })
  }) : null, e[2] = c, e[3] = h, e[4] = s, e[5] = y) : y = e[5];
  const S = h ? NUr.headerInRow : void 0,
    k = r === !0;
  let w;
  e[6] !== n || e[7] !== k ? (w = VZ(Bd.HeaderTitle, {
    shimmer: k,
    tone: "primary",
    truncate: !0,
    children: n
  }), e[6] = n, e[7] = k, e[8] = w) : w = e[8];
  let T;
  e[9] !== p ? (T = p ? VZ(Bd.HeaderDescription, {
    children: p
  }) : null, e[9] = p, e[10] = T) : T = e[10];
  let I;
  e[11] !== w || e[12] !== T ? (I = x_e(Bd.HeaderContent, {
    children: [w, T]
  }), e[11] = w, e[12] = T, e[13] = I) : I = e[13];
  let A;
  e[14] !== f ? (A = f ? VZ(Bd.HeaderTrailing, {
    children: VZ("span", {
      className: "ui-9f619 ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1th6cxs ui-exx8yu ui-1jkygx ui-18d9i69 ui-1o7kk3e ui-jb2p0i ui-11wthnw ui-k50ysn ui-o5v014 ui-1wd3ewq ui-i07v4r ui-1kj6vsg ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1i4c3av ui-1ypdohk ui-s2xxs2 ui-g3p6pi ui-1bt1wk1",
      "aria-hidden": "true",
      children: "Open"
    })
  }) : null, e[14] = f, e[15] = A) : A = e[15];
  let P;
  e[16] !== A || e[17] !== S || e[18] !== I ? (P = x_e(Bd.Header, {
    variant: "flat",
    rootStyle: S,
    children: [I, A]
  }), e[16] = A, e[17] = S, e[18] = I, e[19] = P) : P = e[19];
  let M;
  e[20] !== g || e[21] !== P || e[22] !== _ || e[23] !== b || e[24] !== y ? (M = x_e(Bd.Root, {
    dataTestId: "computer-use-card",
    layout: g,
    outdent: !1,
    rootStyle: NUr.cardLayout,
    onClick: _,
    ariaLabel: b,
    children: [y, P]
  }), e[20] = g, e[21] = P, e[22] = _, e[23] = b, e[24] = y, e[25] = M) : M = e[25];
  let N;
  e[26] !== a || e[27] !== c || e[28] !== l || e[29] !== o || e[30] !== h || e[31] !== u || e[32] !== s ? (N = h ? x_e(tgS, {
    screenshotDataUri: s,
    cursorPosition: c,
    isOpen: u,
    onOpenChange: d,
    children: [o ? VZ("div", {
      className: "ui-hwpfco ui-1bcdmom ui-1jh5svw ui-126k92a ui-13faqbe",
      children: o
    }) : null, a !== void 0 && a.length > 1 ? VZ("div", {
      className: "ui-78zum5 ui-dt5ytf ui-195vfkc",
      children: a.map(ngS)
    }) : null, l !== void 0 ? x_e("div", {
      className: "ui-1j6dyjg ui-4b2ntj",
      children: ["Completed in ", l, "ms"]
    }) : null]
  }) : null, e[26] = a, e[27] = c, e[28] = l, e[29] = o, e[30] = h, e[31] = u, e[32] = s, e[33] = N) : N = e[33];
  let O;
  return e[34] !== M || e[35] !== N ? (O = x_e(JfS, {
    children: [M, N]
  }), e[34] = M, e[35] = N, e[36] = O) : O = e[36], O;
}
function ngS(t, e) {
  const n = `${t.description}-${e}`;
  return x_e("div", {
    className: "ui-hwpfco ui-1bcdmom ui-19aaqeu",
    children: [x_e("span", {
      className: "ui-4b2ntj",
      children: [e + 1, "."]
    }), " ", t.description]
  }, n);
}
var NUr,
  ohp,
  igS = L({
    "ComputerUseToolCallView.js"() {
      "use strict";

      E(), HZ(), fwe(), NUr = {
        cardLayout: {
          kMv6JI: "ui-111yc6f",
          kaIpWk: "ui-1pkpdue",
          k1C7PZ: "ui-vptqrk",
          khm7nJ: "ui-ub5gp9",
          $$css: !0
        },
        mediaPad: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kIxVMA: "ui-1ia1hqs",
          ksF3WI: "ui-1a2w583",
          kqGeR4: "ui-frllxf",
          kYm2EN: "ui-jppbhk",
          kVQacm: "ui-1rea2x4",
          $$css: !0
        },
        headerInRow: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-14atkfc",
          kGNEyG: "ui-6s0dn4",
          kSGwAc: "ui-kh2ocl",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        }
      }, ohp = VZ("svg", {
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
        className: "ui-1kky2od ui-lup9mm ui-1lliihq",
        role: "img",
        "aria-label": "Cursor position",
        children: VZ("path", {
          d: "M2.002 9.63c-.023.411.207.794.581.966l7.504 3.442 3.442 7.503c.164.356.52.583.909.583l.057-.002a1 1 0 0 0 .894-.686l5.595-17.032c.117-.358.023-.753-.243-1.02s-.66-.358-1.02-.243L2.688 8.736a1 1 0 0 0-.686.894z",
          fill: "#fb9240",
          fillOpacity: "1"
        })
      });
    }
  });
import { jsx as rgS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sgS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ogS(t) {
  const e = sgS(2),
    {
      error: n
    } = t,
    i = n || "An error occurred.";
  let r;
  return e[0] !== i ? (r = rgS("div", {
    className: "ui-hwpfco ui-1bcdmom ui-4b2ntj ui-126k92a ui-13faqbe",
    children: i
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
var agS = L({
  "ErrorToolCallView.js"() {
    "use strict";

    E();
  }
});
import { useState as lgS, useEffect as cgS } from "./react-runtime/react/esm-index-production.js";
function ugS(t) {
  const {
      resolveGenerateImageFileUrl: e
    } = VI(),
    n = tlp(t.imageData),
    i = t.filePath?.trim() || void 0,
    [r, s] = lgS(() => n ? {
      status: "ready",
      src: n
    } : i ? {
      status: "loading"
    } : {
      status: "idle"
    });
  return cgS(() => {
    if (n) {
      s({
        status: "ready",
        src: n
      });
      return;
    }
    if (!i || !e) {
      s({
        status: "idle"
      });
      return;
    }
    const o = new AbortController();
    let a;
    return s({
      status: "loading"
    }), (async () => {
      try {
        const l = await e(i, o.signal);
        if (o.signal.aborted) return;
        if (!l?.url) {
          s({
            status: "error"
          });
          return;
        }
        s({
          status: "ready",
          src: l.url
        }), l.onDidChange && (a = l.onDidChange(c => {
          o.signal.aborted || s({
            status: "ready",
            src: c
          });
        }));
      } catch {
        o.signal.aborted || s({
          status: "error"
        });
      }
    })(), () => {
      o.abort(), a?.();
    };
  }, [n, i, e]), n ? {
    status: "ready",
    src: n
  } : r;
}
var dgS = L({
  "use-generate-image-src.js"() {
    "use strict";

    E(), yO(), nlp();
  }
});
import { jsx as c_i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hgS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ahp(t) {
  const e = hgS(32),
    {
      loading: n,
      hasError: i,
      defaultExpanded: r,
      vm: s
    } = t,
    o = r === void 0 ? !1 : r;
  let a;
  e[0] !== s.prompt ? (a = s.prompt?.trim() ?? "", e[0] = s.prompt, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== s.filePath || e[3] !== s.imageData ? (c = {
    imageData: s.imageData,
    filePath: s.filePath
  }, e[2] = s.filePath, e[3] = s.imageData, e[4] = c) : c = e[4];
  const d = ugS(c);
  let h;
  e[5] !== i || e[6] !== n || e[7] !== s ? (h = mwe({
    vm: s,
    loading: n,
    hasError: i
  }), e[5] = i, e[6] = n, e[7] = s, e[8] = h) : h = e[8];
  const p = h,
    f = d.status === "ready" ? d.src : void 0,
    g = !!f && !n && !i,
    [_, b] = $he(o && g);
  let y;
  e[9] !== g || e[10] !== _ || e[11] !== b ? (y = () => {
    g && b(!_);
  }, e[9] = g, e[10] = _, e[11] = b, e[12] = y) : y = e[12];
  const S = y,
    k = n || d.status === "loading";
  let w;
  e[13] !== p.action || e[14] !== p.details || e[15] !== k ? (w = c_i(DC, {
    action: p.action,
    details: p.details,
    loading: k
  }), e[13] = p.action, e[14] = p.details, e[15] = k, e[16] = w) : w = e[16];
  const T = w;
  let I;
  e[17] !== T || e[18] !== l ? (I = l ? c_i(Cs, {
    content: c_i("span", {
      className: "ui-126k92a ui-j0a0fe",
      children: l
    }),
    maxWidth: 360,
    placement: "top",
    children: T
  }) : T, e[17] = T, e[18] = l, e[19] = I) : I = e[19];
  const A = I,
    P = n || d.status === "loading",
    M = _ && g,
    N = g ? S : void 0;
  let O;
  e[20] !== g || e[21] !== l || e[22] !== f ? (O = g && f ? c_i("img", {
    className: "ui-1lliihq ui-h8yej3 ui-1rq5m6k ui-t7dq6l ui-19kjcj4",
    src: f,
    alt: l || "Generated image"
  }) : null, e[20] = g, e[21] = l, e[22] = f, e[23] = O) : O = e[23];
  let U;
  return e[24] !== g || e[25] !== A || e[26] !== b || e[27] !== M || e[28] !== N || e[29] !== O || e[30] !== P ? (U = c_i(o0n, {
    header: A,
    loading: P,
    expandable: g,
    expanded: M,
    onExpandChange: b,
    onHeaderClick: N,
    children: O
  }), e[24] = g, e[25] = A, e[26] = b, e[27] = M, e[28] = N, e[29] = O, e[30] = P, e[31] = U) : U = e[31], U;
}
var lhp = L({
  "GenerateImageToolCallView.js"() {
    "use strict";

    E(), $vi(), gae(), E_e(), w2e(), dgS(), tL();
  }
});
import { jsx as u_i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pgS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as chp, useEffect as mgS } from "./react-runtime/react/esm-index-production.js";
function fgS(t, e, n, i, r) {
  return `M${t + r} ${e}H${n - r}A${r} ${r} 0 0 1 ${n} ${e + r}V${i - r}A${r} ${r} 0 0 1 ${n - r} ${i}H${t + r}A${r} ${r} 0 0 1 ${t} ${i - r}V${e + r}A${r} ${r} 0 0 1 ${t + r} ${e}Z`;
}
function ggS() {
  const t = LUr - FHt - L0n,
    e = LUr + L0n,
    n = -L0n,
    i = FHt + L0n,
    r = fgS(t, n, e, i, wIa + L0n);
  return {
    clipPath: `path(evenodd, "${`M0 0H${FHt}V${FHt}H0Z`} ${r}")`
  };
}
function vgS(t) {
  const e = pgS(14),
    {
      server: n,
      index: i,
      total: r,
      animate: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-t45xpk ui-1aquc0h ui-llfotl ui-rmiu4m ui-1u6ievf"
    }
  }, e[0] = o) : o = e[0];
  const a = o[!!s << 0],
    l = i === 0 ? 0 : `-${LUr}px`,
    c = r - i;
  let u;
  e[1] !== i ? (u = i === 0 ? void 0 : ggS(), e[1] = i, e[2] = u) : u = e[2];
  let d;
  e[3] !== a.style || e[4] !== l || e[5] !== c || e[6] !== u ? (d = {
    ...a.style,
    marginLeft: l,
    zIndex: c,
    ...u
  }, e[3] = a.style, e[4] = l, e[5] = c, e[6] = u, e[7] = d) : d = e[7];
  let h;
  e[8] !== n.id ? (h = u_i(gdp, {
    size: FHt,
    radius: wIa,
    children: u_i(mdp, {
      serverId: n.id,
      glyphSize: dhp,
      faviconSize: uhp
    })
  }), e[8] = n.id, e[9] = h) : h = e[9];
  let p;
  return e[10] !== a.className || e[11] !== d || e[12] !== h ? (p = u_i("span", {
    className: a.className,
    style: d,
    children: h
  }), e[10] = a.className, e[11] = d, e[12] = h, e[13] = p) : p = e[13], p;
}
function _gS({
  servers: t
}) {
  const e = t.slice(0, kIa),
    n = chp(new Set()),
    i = chp(!1),
    r = n.current,
    s = i.current;
  if (mgS(() => {
    for (const a of t.slice(0, kIa)) n.current.add(a.id);
    i.current = !0;
  }, [t]), e.length === 0) return null;
  const o = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-xymvpz ui-1uqg51p ui-7y29xt"
  };
  return u_i("span", {
    className: o.className,
    style: o.style,
    "aria-hidden": !0,
    "data-mcp-server-icon-stack": !0,
    children: e.map((a, l) => u_i(vgS, {
      server: a,
      index: l,
      total: e.length,
      animate: s && !r.has(a.id)
    }, a.id))
  });
}
var kIa,
  FHt,
  wIa,
  uhp,
  dhp,
  LUr,
  L0n,
  bgS = L({
    "McpServerIconStack.js"() {
      "use strict";

      E(), fdp(), vdp(), kIa = 3, FHt = 16, wIa = oIa, uhp = FHt - 2, dhp = 10, LUr = 5, L0n = 1;
    }
  });
import { jsx as M0t, jsxs as O0n, Fragment as CIa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ygS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as SgS, useId as kgS, useRef as TIa, useState as wgS, useLayoutEffect as CgS } from "./react-runtime/react/esm-index-production.js";
function TgS(t) {
  if (!t || t.additions === 0 && t.deletions === 0) return;
  const e = [];
  return t.additions > 0 && e.push(`+${t.additions}`), t.deletions > 0 && e.push(`-${t.deletions}`), e.join(" ");
}
function EgS({
  parts: t,
  fallbackDetails: e,
  pendingText: n,
  fileChangeStats: i
}) {
  const r = t ? t.map(a => a.text).join(", ") : e,
    s = n ? r ? `${r}, ${n}` : n : r,
    o = TgS(i);
  return o ? s ? `${s} ${o}` : o : s;
}
function IgS(t, e) {
  const n = e.length > 0 ? M0t(_gS, {
      servers: e
    }) : null,
    i = new Map();
  return t.map((r, s) => {
    const o = i.get(r.kind) ?? 0;
    return i.set(r.kind, o + 1), O0n(SgS, {
      children: [s > 0 ? ", " : "", r.kind === "mcpTools" ? n : null, r.kind === "file" && r.compactText !== void 0 ? O0n(CIa, {
        children: [M0t("span", {
          className: "ui-t0psk2",
          "data-summary-variant": "expanded",
          children: r.text
        }), M0t("span", {
          className: "ui-1s85apg",
          "data-summary-variant": "compact",
          children: r.compactText
        })]
      }) : r.text]
    }, `${r.kind}:${o}`);
  });
}
function xgS({
  line: t,
  header: e,
  chromeDetails: n,
  summaryDetails: i,
  chevron: r
}) {
  const s = e.getBoundingClientRect(),
    o = n.getBoundingClientRect(),
    a = t.getBoundingClientRect(),
    l = i.getBoundingClientRect(),
    c = r.getBoundingClientRect(),
    u = t.lastElementChild,
    d = l.left - a.left + (u && u !== i ? u.getBoundingClientRect().right - l.right : 0),
    h = o.left - s.left,
    p = c.right - o.right;
  return i.scrollWidth + d + h + p + hhp;
}
function AgS(t) {
  const e = ygS(53),
    {
      action: n,
      parts: i,
      fallbackDetails: r,
      pendingText: s,
      mcpServers: o,
      fileChangeStats: a,
      chromeRefs: l,
      chromeReadyVersion: c
    } = t,
    u = kgS(),
    d = TIa(null),
    h = TIa(null),
    p = TIa(null),
    [f, g] = wgS(void 0);
  let _;
  e[0] !== r || e[1] !== a || e[2] !== i || e[3] !== s ? (_ = EgS({
    parts: i,
    fallbackDetails: r,
    pendingText: s,
    fileChangeStats: a
  }), e[0] = r, e[1] = a, e[2] = i, e[3] = s, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] !== i ? (y = i?.some(PgS), e[5] = i, e[6] = y) : y = e[6];
  const S = y === !0;
  let k;
  e[7] !== n || e[8] !== a || e[9] !== S || e[10] !== o || e[11] !== i || e[12] !== s ? (k = S ? JSON.stringify({
    action: n,
    parts: i,
    pendingText: s,
    fileChangeStats: a,
    mcpServerIds: o.map(RgS)
  }) : void 0, e[7] = n, e[8] = a, e[9] = S, e[10] = o, e[11] = i, e[12] = s, e[13] = k) : k = e[13];
  const w = k,
    T = w === void 0 ? void 0 : f;
  let I, A;
  if (e[14] !== c || e[15] !== l || e[16] !== w || e[17] !== u ? (I = () => {
    if (w === void 0 || c === 0) return;
    const ae = d.current,
      de = h.current,
      ue = l.header.current,
      pe = l.details.current,
      me = p.current,
      fe = l.chevron.current;
    if (!ae || !de || !ue || !pe || !me || !fe) return;
    ae.removeAttribute("data-activity-group-summary-id");
    const be = xgS({
      line: de,
      header: ue,
      chromeDetails: pe,
      summaryDetails: me,
      chevron: fe
    });
    ae.setAttribute("data-activity-group-summary-id", u), g(be);
  }, A = [c, l, w, u], e[14] = c, e[15] = l, e[16] = w, e[17] = u, e[18] = I, e[19] = A) : (I = e[18], A = e[19]), CgS(I, A), !b) return;
  const P = T === void 0 ? void 0 : `[data-activity-group-summary-id="${u}"] [data-summary-variant="expanded"] { display: none; }
[data-activity-group-summary-id="${u}"] [data-summary-variant="compact"] { display: inline; }
@container (min-width: ${T}px) {
  [data-activity-group-summary-id="${u}"] [data-summary-variant="expanded"] { display: inline; }
  [data-activity-group-summary-id="${u}"] [data-summary-variant="compact"] { display: none; }
}`;
  let M;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    className: "ui-1lliihq ui-193iq5w ui-euugli ui-6ikm8r ui-10wlt62"
  }, e[20] = M) : M = e[20];
  const N = M;
  let O;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    className: "ui-1pha0wt ui-78zum5 ui-euugli ui-6ikm8r ui-10wlt62"
  }, e[21] = O) : O = e[21];
  const U = O;
  let j;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    className: "ui-1lliihq ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8"
  }, e[22] = j) : j = e[22];
  const $ = j;
  let H;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (H = {
    className: "ui-3nfvp2 ui-2lah0s"
  }, e[23] = H) : H = e[23];
  const W = H;
  let z;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (z = {
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-1qty7v1 ui-jlip5"
  }, e[24] = z) : z = e[24];
  const K = z;
  let G;
  e[25] !== r || e[26] !== o || e[27] !== i ? (G = i ? IgS(i, o) : r, e[25] = r, e[26] = o, e[27] = i, e[28] = G) : G = e[28];
  const Y = G;
  let Q;
  e[29] !== Y || e[30] !== s ? (Q = s ? O0n(CIa, {
    children: [Y, Y ? `, ${s}` : s]
  }) : Y, e[29] = Y, e[30] = s, e[31] = Q) : Q = e[31];
  const X = Q,
    ee = a !== void 0 && (a.additions > 0 || a.deletions > 0);
  let te;
  e[32] !== P || e[33] !== u ? (te = P ? M0t("style", {
    "data-activity-group-summary-style": u,
    children: P
  }) : null, e[32] = P, e[33] = u, e[34] = te) : te = e[34];
  let ie;
  e[35] !== b ? (ie = M0t("span", {
    className: K.className,
    style: K.style,
    "data-activity-group-summary-accessible": !0,
    children: b
  }), e[35] = b, e[36] = ie) : ie = e[36];
  let re;
  e[37] !== X ? (re = M0t("span", {
    ref: p,
    className: $.className,
    style: $.style,
    "data-activity-group-summary-details": !0,
    children: X
  }), e[37] = X, e[38] = re) : re = e[38];
  let se;
  e[39] !== a || e[40] !== ee ? (se = ee ? M0t("span", {
    className: W.className,
    style: W.style,
    "data-activity-group-summary-file-change-stats": !0,
    children: M0t(Vap, {
      additions: a.additions,
      deletions: a.deletions
    })
  }) : null, e[39] = a, e[40] = ee, e[41] = se) : se = e[41];
  let oe;
  e[42] !== re || e[43] !== se ? (oe = O0n("span", {
    ref: h,
    className: U.className,
    style: U.style,
    "aria-hidden": !0,
    "data-activity-group-summary-line": !0,
    children: [re, se]
  }), e[42] = re, e[43] = se, e[44] = oe) : oe = e[44];
  let le;
  e[45] !== T || e[46] !== u || e[47] !== ie || e[48] !== oe ? (le = O0n("span", {
    ref: d,
    className: N.className,
    style: N.style,
    "data-activity-group-summary": !0,
    "data-activity-group-summary-id": u,
    "data-expanded-min-width": T,
    children: [ie, oe]
  }), e[45] = T, e[46] = u, e[47] = ie, e[48] = oe, e[49] = le) : le = e[49];
  let ce;
  return e[50] !== te || e[51] !== le ? (ce = O0n(CIa, {
    children: [te, le]
  }), e[50] = te, e[51] = le, e[52] = ce) : ce = e[52], ce;
}
function RgS(t) {
  return t.id;
}
function PgS(t) {
  return t.kind === "file" && t.compactText !== void 0;
}
var hhp,
  php,
  mhp,
  MgS = L({
    "AgentTranscriptActivityGroupSummary.js"() {
      "use strict";

      E(), bgS(), elp(), hhp = .5, php = {
        headerContainer: {
          k9g6sI: "ui-12h1iku",
          $$css: !0
        }
      }, mhp = php.headerContainer;
    }
  });
import { jsx as d_i, jsxs as DgS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fhp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ghp(t) {
  const e = fhp(12),
    n = t.awaitCountdown,
    i = n?.vm.blockUntilMs,
    r = t.loading === !0 && n !== void 0 && i !== void 0 && i > 0,
    s = vIa(r),
    o = _Ia(r, n?.startedAtMs);
  if (t.updatesInPlace === !0) {
    const c = t.detail ? `${t.action} ${t.detail}` : t.action;
    let u;
    return e[0] !== c ? (u = {
      statusText: c,
      updatesInPlace: !0
    }, e[0] = c, e[1] = u) : u = e[1], u;
  }
  if (r && n) {
    let c;
    e[2] !== n.vm || e[3] !== s || e[4] !== o || e[5] !== t.action || e[6] !== t.detail ? (c = Fvi({
      vm: n.vm,
      loading: !0,
      nowMs: s,
      startedAtMs: o
    }) ?? (t.detail ? `${t.action} ${t.detail}` : t.action), e[2] = n.vm, e[3] = s, e[4] = o, e[5] = t.action, e[6] = t.detail, e[7] = c) : c = e[7];
    let u;
    return e[8] !== c ? (u = {
      statusText: c,
      updatesInPlace: !0
    }, e[8] = c, e[9] = u) : u = e[9], u;
  }
  const a = t.detail ? `${t.action} ${t.detail}` : t.action;
  let l;
  return e[10] !== a ? (l = {
    statusText: a,
    updatesInPlace: !1
  }, e[10] = a, e[11] = l) : l = e[11], l;
}