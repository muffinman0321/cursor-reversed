function XTr() {
  return d8.root;
}
function YTr() {
  return d8.loading;
}
function JTr() {
  return d8.error;
}
function QTr() {
  return d8.errorHeader;
}
function e$r() {
  return d8.errorIcon;
}
function t$r() {
  return d8.errorDetails;
}
function n$r() {
  return d8.errorDetailsSummary;
}
function r$r() {
  return d8.errorSource;
}
function i$r() {
  return d8.content;
}
function a$r(r) {
  const e = r.split(`
`);
  if (e.length === 0) return r;
  let a = 0;
  for (; a < e.length && e[a].trim() === "";) a++;
  if (a >= e.length || e[a].trim() !== "---") return r;
  let s = -1;
  for (let p = a + 1; p < e.length; p++) if (e[p].trim() === "---") {
    s = p;
    break;
  }
  if (s === -1) return r;
  const l = e.slice(s + 1),
    u = l.findIndex(p => p.trim() !== "");
  return u === -1 ? "" : l.slice(u).join(`
`);
}
function o$r(r) {
  const e = r.trim();
  if (e === "" || URL.canParse(e)) return !1;
  let a;
  try {
    a = new URL(e, vGt);
  } catch {
    return !1;
  }
  return a.origin === w$r;
}
function s$r(r) {
  const e = new Map();
  return {
    content: r.replace(b$r, (s, l, u) => {
      const p = y$r.exec(u.trim())?.[1];
      return p !== void 0 && o$r(p) && e.set(l, p.trim()), "";
    }),
    links: e
  };
}
function c$r(r, e) {
  if (e.size !== 0) for (const a of r.querySelectorAll("g.node[data-id]")) {
    const s = e.get(a.getAttribute("data-id") ?? "");
    if (s === void 0) continue;
    const l = document.createElementNS(_$r, "a");
    l.setAttribute("href", s), l.setAttribute("class", "ui-mermaid-diagram__node-link"), l.replaceChildren(...a.childNodes), a.replaceChildren(l);
  }
}
function l$r(r) {
  for (const e of r.querySelectorAll("g.node")) {
    let a = !1;
    for (const s of e.querySelectorAll("text")) if (s.getAttribute("fill")?.startsWith("var(") !== !0) {
      a = !0;
      break;
    }
    a || e.setAttribute("data-fade-fill", "");
  }
}
function u$r(r) {
  if (!r) return r;
  let e = a$r(r);
  e = e.replace(/(-+>(?:\|[^|]*\|)?)\s{2,}([A-Za-z0-9_]+)/g, "$1 $2");
  const a = i(s => /^(https?:)?\/\//i.test(s), "isRemoteUrl");
  return e = e.replace(/<img[^>]*\ssrc\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (s, l, u) => {
    const p = l || u;
    return p && a(p) ? "" : s;
  }), e = e.replace(/<(?:image|use|feimage)[^>]*\s(?:href|xlink:href)\s*=\s*(?:['"]([^'"]*)['"]|([^\s>"']+))[^>]*>/gi, (s, l, u) => {
    const p = l || u;
    return p && a(p) ? "" : s;
  }), e = e.replace(/\ssrcset\s*=\s*['"]([^'"]*)['"]/gi, (s, l) => /(https?:)?\/\//i.test(l) ? "" : s), e = e.replace(/\sstyle=['"]([^'"]*)['"](?=\s|>|$)/gi, (s, l) => ` style="${l.replace(/url\(\s*['"]?(https?:)?\/\/[^)]*\)/gi, "")}"`), e = e.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, s => /url\(\s*['"]?(https?:)?\/\//i.test(s) ? "" : s), e;
}
async function d$r() {
  return lLe || (lLe = (await Promise.resolve().then(() => (ASi(), JSr))).renderMermaidSVG), lLe;
}
function p$r() {
  uLe !== null || typeof MutationObserver > "u" || typeof document > "u" || (uLe = new MutationObserver(() => {
    tbe = null;
  }), uLe.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["style", "class"]
  }));
}
function m$r() {
  if (tbe !== null) return tbe;
  if (typeof document > "u") return "system-ui, sans-serif";
  const r = getComputedStyle(document.documentElement).getPropertyValue("--cursor-font-family-sans").trim(),
    e = r || "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  return r && (tbe = e, p$r()), e;
}
function f$r(r) {
  const e = Number(r.dataset.xychartColors);
  if (!(!Number.isSafeInteger(e) || e < 0)) for (let a = 0; a <= e; a++) r.style.setProperty(`--xychart-color-${a}`, kGt[a % kGt.length]);
}
function h$r(r) {
  r.style.setProperty("--bg", "var(--cursor-bg-editor)"), r.style.setProperty("--fg", "var(--cursor-text-primary)"), r.style.setProperty("--line", "var(--cursor-icon-tertiary)"), r.style.setProperty("--accent", "var(--cursor-text-cyan-primary)"), r.style.setProperty("--muted", "var(--cursor-text-secondary)"), r.style.setProperty("--surface", "var(--cursor-bg-tertiary)"), r.style.setProperty("--border", "var(--cursor-icon-tertiary)"), f$r(r);
}
function _Gt({
  content: r,
  showErrorDetails: e = !0,
  isStreaming: a = !1,
  onRenderStateChange: s,
  onNodeLinkClick: l
}) {
  const u = IVn(null),
    p = IVn(0),
    m = u$r(r),
    [b, g] = L8t(!0),
    [_, k] = L8t(null),
    [x, C] = L8t(!1),
    E = Ne({
      rootClass: "ui-mermaid-diagram",
      stylexStyles: XTr()
    }),
    A = _n(YTr()),
    $ = Ne({
      rootClass: "ui-mermaid-diagram__error",
      stylexStyles: JTr()
    }),
    I = Ne({
      rootClass: "ui-mermaid-diagram__error-header",
      stylexStyles: QTr()
    }),
    R = _n(e$r()),
    M = _n(t$r()),
    P = _n(n$r()),
    j = _n(r$r()),
    L = Ne({
      rootClass: "ui-mermaid-diagram__content",
      stylexStyles: i$r(),
      style: {
        display: b || _ ? "none" : void 0
      }
    }),
    z = $Vn(async () => {
      const F = ++p.current,
        q = i(() => p.current === F, "isCurrentRender");
      if (!r?.trim() || r.trim().length < 10) {
        const Z = "Diagram content is too short or empty";
        g(!1), k(Z), s?.({
          status: "error",
          error: Z
        });
        return;
      }
      const H = u.current;
      g(!0), k(null), s?.({
        status: "loading"
      });
      try {
        const Z = await d$r();
        if (!q()) return;
        const {
            content: V,
            links: K
          } = s$r(m),
          X = Z(V, {
            transparent: !0,
            font: m$r()
          });
        if (!q()) return;
        if (H) {
          H.dataset.renderer = "beautiful-mermaid";
          const J = document.createElement("template");
          uTt(J, X), H.replaceChildren(J.content);
          const te = H.querySelector("svg");
          te && (h$r(te), c$r(te, K), l$r(te));
        }
        g(!1), k(null), s?.({
          status: "ready"
        });
      } catch (Z) {
        if (!q()) return;
        console.error("[MermaidDiagram] Render error:", Z);
        const V = Z instanceof Error ? Z.message : String(Z);
        k(V), g(!1), s?.({
          status: "error",
          error: V
        });
      }
    }, [r, s, m]);
  Wfi(() => {
    if (a) {
      p.current++;
      return;
    }
    return z(), () => {
      p.current++;
    };
  }, [z, a]);
  const B = $Vn(F => {
    const {
      target: q
    } = F;
    if (!(q instanceof Element)) return;
    const H = q.closest(g$r);
    if (H === null || !F.currentTarget.contains(H)) return;
    const Z = H.getAttribute("href");
    Z === null || Z === "" || (F.preventDefault(), l && (F.stopPropagation(), l(Z)));
  }, [l]);
  return vTe("div", {
    className: E.className,
    contentEditable: !1,
    style: E.style,
    children: [b && NX("div", {
      className: A.className,
      style: A.style,
      children: "Rendering diagram..."
    }), _ && vTe("div", {
      className: $.className,
      style: $.style,
      children: [vTe("div", {
        className: I.className,
        style: I.style,
        children: [NX("span", {
          className: R.className,
          style: R.style,
          children: "\u26A0\uFE0F"
        }), NX("span", {
          children: "Mermaid Syntax Error"
        })]
      }), e && vTe("details", {
        className: M.className,
        open: x,
        style: M.style,
        onToggle: F => C(F.target.open),
        children: [NX("summary", {
          className: P.className,
          style: P.style,
          children: "View diagram source"
        }), NX("pre", {
          className: j.className,
          style: j.style,
          children: m
        })]
      })]
    }), NX("div", {
      ref: u,
      className: L.className,
      contentEditable: !1,
      style: L.style,
      onClickCapture: B
    })]
  });
}
var d8,
  g$r,
  b$r,
  y$r,
  vGt,
  w$r,
  _$r,
  lLe,
  tbe,
  uLe,
  kGt,
  TSi = Te({
    "MermaidDiagram.tsx"() {
      "use strict";

      zo(), Li(), d8 = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          knGrYV: "ui-zx44go",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        loading: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-1avjwpx",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-ab0n8b",
          kE3dHu: "ui-193t4r6",
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-11wthnw",
          kKX8nH: "ui-1k4tb9n",
          $$css: !0
        },
        error: {
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-1o7kk3e",
          kWkggS: "ui-1xnwcy6",
          kaIpWk: "ui-1043rbw",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        errorHeader: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kMwMTN: "ui-1jh5svw",
          k63SB2: "ui-1yl5bsf",
          kGuDYH: "ui-fc7y3v",
          $$css: !0
        },
        errorIcon: {
          kGuDYH: "ui-fc7y3v",
          $$css: !0
        },
        errorDetails: {
          keoZOQ: "ui-1om1abp",
          $$css: !0
        },
        errorDetailsSummary: {
          kkrTdU: "ui-1ypdohk",
          kMwMTN: "ui-1d0l12",
          kGuDYH: "ui-11wthnw",
          kfSwDN: "ui-87ps6o",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          $$css: !0
        },
        errorSource: {
          keoZOQ: "ui-1e66mq1",
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-usxwy5",
          kE3dHu: "ui-1o7kk3e",
          kWkggS: "ui-59yu97",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1e1y6u3",
          khDVqt: "ui-126k92a",
          kMv6JI: "ui-1dxl8qv",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-1evy7pa",
          kXHlph: "ui-w2csxc",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-l56j7k",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1uhho1l",
          kGz5aQ: "ui-1l2wm4q",
          kKiNUR: "ui-ngyayp",
          kTn8FI: "ui-fwpr6d",
          k9YE0c: "ui-ulwhhz",
          konh6h: "ui-60gtn5",
          kPEr7q: "ui-n4ses",
          kTUM2a: "ui-16q83f0",
          $$css: !0
        }
      }, i(XTr, "mermaidDiagramStyleForProps"), i(YTr, "mermaidDiagramLoadingStyleForProps"), i(JTr, "mermaidDiagramErrorStyleForProps"), i(QTr, "mermaidDiagramErrorHeaderStyleForProps"), i(e$r, "mermaidDiagramErrorIconStyleForProps"), i(t$r, "mermaidDiagramErrorDetailsStyleForProps"), i(n$r, "mermaidDiagramErrorDetailsSummaryStyleForProps"), i(r$r, "mermaidDiagramErrorSourceStyleForProps"), i(i$r, "mermaidDiagramContentStyleForProps"), g$r = "a.ui-mermaid-diagram__node-link", i(a$r, "stripFrontmatter"), b$r = /^[ \t]*click[ \t]+(\S+)[ \t]+([^\n]*)$/gm, y$r = /^(?:href[ \t]+)?"([^"]*)"/, vGt = "https://mermaid-node-link.invalid/", w$r = new URL(vGt).origin, i(o$r, "isSafeNodeLinkTarget"), i(s$r, "extractMermaidNodeLinks"), _$r = "http://www.w3.org/2000/svg", i(c$r, "applyNodeLinks"), i(l$r, "markFadeableNodes"), i(u$r, "sanitizeMermaidContent"), lLe = null, i(d$r, "getBeautifulMermaidRender"), tbe = null, uLe = null, i(p$r, "ensureFontCacheInvalidation"), i(m$r, "resolveFont"), kGt = ["var(--cursor-text-cyan-primary)", "var(--cursor-text-magenta-primary)", "var(--cursor-text-green-primary)", "var(--cursor-text-yellow-primary)", "var(--cursor-text-blue-primary)", "var(--cursor-text-purple-primary)", "var(--cursor-text-orange-primary)", "var(--cursor-text-red-primary)"], i(f$r, "applyXYChartPalette"), i(h$r, "applyDesignSystemTheme"), i(_Gt, "MermaidDiagram");
    }
  }),
  v$r = {};
Qr(v$r, {
  MermaidCodeBlock: () => k$r
});
function k$r(r) {
  const e = Hfi(49),
    {
      content: a,
      isStreaming: s,
      copyText: l,
      onRenderStateChange: u,
      fit: p
    } = r,
    m = s === void 0 ? !1 : s,
    b = p === void 0 ? "scroll" : p,
    [g, _] = NVn(!1),
    [k, x] = NVn(!1),
    C = Zfi(void 0);
  let E;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (E = _n(SSr()), e[0] = E) : E = e[0];
  const A = E;
  let $;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
    rootClass: "ui-code-block",
    stylexStyles: FPe()
  }), e[1] = $) : $ = e[1];
  const I = $;
  let R;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (R = Ne({
    rootClass: "ui-code-block-content",
    stylexStyles: OPe()
  }), e[2] = R) : R = e[2];
  const M = R;
  let P;
  e[3] !== b ? (P = Ne({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: [zPe(), xGt.copyOverlayGap, b === "contain" ? xGt.copyOverlayPinned : null]
  }), e[3] = b, e[4] = P) : P = e[4];
  const j = P;
  let L;
  e[5] !== g ? (L = Ne({
    rootClass: "ui-code-block-copy",
    stylexStyles: BPe(g)
  }), e[5] = g, e[6] = L) : L = e[6];
  const z = L;
  let B, F;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (B = i(() => () => clearTimeout(C.current), "t8"), F = [], e[7] = B, e[8] = F) : (B = e[7], F = e[8]), Vfi(B, F);
  let q;
  e[9] !== a || e[10] !== l ? (q = i(() => {
    clearTimeout(C.current), _(!0), l?.(a), C.current = setTimeout(() => _(!1), 2e3);
  }, "t10"), e[9] = a, e[10] = l, e[11] = q) : q = e[11];
  const H = q;
  let Z;
  e[12] !== u ? (Z = i(ye => {
    switch (ye.status) {
      case "loading":
        {
          u?.({
            contentType: "mermaid",
            state: "attempt"
          });
          return;
        }
      case "ready":
        {
          u?.({
            contentType: "mermaid",
            state: "success"
          });
          return;
        }
      case "error":
        {
          u?.({
            contentType: "mermaid",
            state: "error"
          });
          return;
        }
      default:
        return;
    }
  }, "t11"), e[12] = u, e[13] = Z) : Z = e[13];
  const V = Z;
  let K;
  e[14] !== a || e[15] !== V || e[16] !== m ? (K = _T(_Gt, {
    content: a,
    isStreaming: m,
    onRenderStateChange: V
  }), e[14] = a, e[15] = V, e[16] = m, e[17] = K) : K = e[17];
  const X = K;
  let J;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (J = _T($b, {
    "aria-label": "Expand diagram",
    icon: "arrows-expand-simple",
    onClick: () => x(!0),
    rootStyle: uge(),
    size: "sm",
    variant: "outline"
  }), e[18] = J) : J = e[18];
  let te;
  e[19] !== g || e[20] !== z || e[21] !== l || e[22] !== H ? (te = l && _T("div", {
    className: z.className,
    "data-copied": g || void 0,
    style: z.style,
    children: _T(kMe, {
      "aria-label": g ? "Copied" : "Copy code",
      tone: g ? "success" : void 0,
      icon: "copy",
      onPressedChange: ye => {
        ye && H();
      },
      pressed: g,
      pressedIcon: "check",
      rootStyle: uge(),
      size: "sm",
      variant: "outline"
    })
  }), e[19] = g, e[20] = z, e[21] = l, e[22] = H, e[23] = te) : te = e[23];
  let ne;
  e[24] !== j.className || e[25] !== j.style || e[26] !== te ? (ne = D8t("div", {
    className: j.className,
    style: j.style,
    children: [J, te]
  }), e[24] = j.className, e[25] = j.style, e[26] = te, e[27] = ne) : ne = e[27];
  let ie;
  e[28] !== X || e[29] !== b ? (ie = b === "contain" ? X : _T(z4, {
    contentStyle: Tzt(),
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: X
  }), e[28] = X, e[29] = b, e[30] = ie) : ie = e[30];
  let W;
  e[31] !== ne || e[32] !== ie ? (W = D8t("div", {
    className: M.className,
    style: M.style,
    children: [ne, ie]
  }), e[31] = ne, e[32] = ie, e[33] = W) : W = e[33];
  let oe;
  e[34] !== b || e[35] !== W ? (oe = _T("div", {
    className: I.className,
    "data-fit": b,
    style: I.style,
    children: W
  }), e[34] = b, e[35] = W, e[36] = oe) : oe = e[36];
  let le;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (le = i(() => x(!1), "t19"), e[37] = le) : le = e[37];
  let Q;
  e[38] !== a ? (Q = _T(_Gt, {
    content: a,
    isStreaming: !1
  }), e[38] = a, e[39] = Q) : Q = e[39];
  let ce;
  e[40] !== k || e[41] !== Q ? (ce = _T($Sr, {
    isActive: k,
    onClose: le,
    children: Q
  }), e[40] = k, e[41] = Q, e[42] = ce) : ce = e[42];
  let de;
  e[43] !== k || e[44] !== ce ? (de = _T(rd, {
    open: k,
    onOpenChange: x,
    "aria-label": "Mermaid Diagram",
    className: A.className,
    style: A.style,
    children: ce
  }), e[43] = k, e[44] = ce, e[45] = de) : de = e[45];
  let pe;
  return e[46] !== oe || e[47] !== de ? (pe = D8t(Kfi, {
    children: [oe, de]
  }), e[46] = oe, e[47] = de, e[48] = pe) : pe = e[48], pe;
}
var xGt,
  $Si = Te({
    "MermaidCodeBlock.tsx"() {
      "use strict";

      zo(), Li(), ZCr(), Kar(), OIe(), wSi(), ISr(), TSi(), BT(), dDt(), xGt = {
        copyOverlayGap: {
          kOIVth: "ui-1jnr06f",
          $$css: !0
        },
        copyOverlayPinned: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      }, i(k$r, "MermaidCodeBlock");
    }
  }),
  CGt,
  x$r,
  ISi = Te({
    "base.js"() {
      CGt = class {
        diff(e, a, s = {}) {
          let l;
          typeof s == "function" ? (l = s, s = {}) : "callback" in s && (l = s.callback);
          const u = this.castInput(e, s),
            p = this.castInput(a, s),
            m = this.removeEmpty(this.tokenize(u, s)),
            b = this.removeEmpty(this.tokenize(p, s));
          return this.diffWithOptionsObj(m, b, s, l);
        }
        diffWithOptionsObj(e, a, s, l) {
          var u;
          const p = i(R => {
              if (R = this.postProcess(R, s), l) {
                setTimeout(function () {
                  l(R);
                }, 0);
                return;
              } else return R;
            }, "done"),
            m = a.length,
            b = e.length;
          let g = 1,
            _ = m + b;
          s.maxEditLength != null && (_ = Math.min(_, s.maxEditLength));
          const k = (u = s.timeout) !== null && u !== void 0 ? u : 1 / 0,
            x = Date.now() + k,
            C = [{
              oldPos: -1,
              lastComponent: void 0
            }];
          let E = this.extractCommon(C[0], a, e, 0, s);
          if (C[0].oldPos + 1 >= b && E + 1 >= m) return p(this.buildValues(C[0].lastComponent, a, e));
          let A = -1 / 0,
            $ = 1 / 0;
          const I = i(() => {
            for (let R = Math.max(A, -g); R <= Math.min($, g); R += 2) {
              let M;
              const P = C[R - 1],
                j = C[R + 1];
              P && (C[R - 1] = void 0);
              let L = !1;
              if (j) {
                const B = j.oldPos - R;
                L = j && 0 <= B && B < m;
              }
              const z = P && P.oldPos + 1 < b;
              if (!L && !z) {
                C[R] = void 0;
                continue;
              }
              if (!z || L && P.oldPos < j.oldPos ? M = this.addToPath(j, !0, !1, 0, s) : M = this.addToPath(P, !1, !0, 1, s), E = this.extractCommon(M, a, e, R, s), M.oldPos + 1 >= b && E + 1 >= m) return p(this.buildValues(M.lastComponent, a, e)) || !0;
              C[R] = M, M.oldPos + 1 >= b && ($ = Math.min($, R - 1)), E + 1 >= m && (A = Math.max(A, R + 1));
            }
            g++;
          }, "execEditLength");
          if (l) i(function R() {
            setTimeout(function () {
              if (g > _ || Date.now() > x) return l(void 0);
              I() || R();
            }, 0);
          }, "exec")();else for (; g <= _ && Date.now() <= x;) {
            const R = I();
            if (R) return R;
          }
        }
        addToPath(e, a, s, l, u) {
          const p = e.lastComponent;
          return p && !u.oneChangePerToken && p.added === a && p.removed === s ? {
            oldPos: e.oldPos + l,
            lastComponent: {
              count: p.count + 1,
              added: a,
              removed: s,
              previousComponent: p.previousComponent
            }
          } : {
            oldPos: e.oldPos + l,
            lastComponent: {
              count: 1,
              added: a,
              removed: s,
              previousComponent: p
            }
          };
        }
        extractCommon(e, a, s, l, u) {
          const p = a.length,
            m = s.length;
          let b = e.oldPos,
            g = b - l,
            _ = 0;
          for (; g + 1 < p && b + 1 < m && this.equals(s[b + 1], a[g + 1], u);) g++, b++, _++, u.oneChangePerToken && (e.lastComponent = {
            count: 1,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          });
          return _ && !u.oneChangePerToken && (e.lastComponent = {
            count: _,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          }), e.oldPos = b, g;
        }
        equals(e, a, s) {
          return s.comparator ? s.comparator(e, a) : e === a || !!s.ignoreCase && e.toLowerCase() === a.toLowerCase();
        }
        removeEmpty(e) {
          const a = [];
          for (let s = 0; s < e.length; s++) e[s] && a.push(e[s]);
          return a;
        }
        castInput(e, a) {
          return e;
        }
        tokenize(e, a) {
          return Array.from(e);
        }
        join(e) {
          return e.join("");
        }
        postProcess(e, a) {
          return e;
        }
        get useLongestToken() {
          return !1;
        }
        buildValues(e, a, s) {
          const l = [];
          let u;
          for (; e;) l.push(e), u = e.previousComponent, delete e.previousComponent, e = u;
          l.reverse();
          const p = l.length;
          let m = 0,
            b = 0,
            g = 0;
          for (; m < p; m++) {
            const _ = l[m];
            if (_.removed) _.value = this.join(s.slice(g, g + _.count)), g += _.count;else {
              if (!_.added && this.useLongestToken) {
                let k = a.slice(b, b + _.count);
                k = k.map(function (x, C) {
                  const E = s[g + C];
                  return E.length > x.length ? E : x;
                }), _.value = this.join(k);
              } else _.value = this.join(a.slice(b, b + _.count));
              b += _.count, _.added || (g += _.count);
            }
          }
          return l;
        }
      }, i(CGt, "Diff"), x$r = CGt;
    }
  });
function dLe(r, e, a) {
  return E$r.diff(r, e, a);
}
function C$r(r, e) {
  e.stripTrailingCr && (r = r.replace(/\r\n/g, `
`));
  const a = [],
    s = r.split(/(\n|\r\n)/);
  s[s.length - 1] || s.pop();
  for (let l = 0; l < s.length; l++) {
    const u = s[l];
    l % 2 && !e.newlineIsToken ? a[a.length - 1] += u : a.push(u);
  }
  return a;
}
var SGt,
  S$r,
  E$r,
  NSi = Te({
    "line.js"() {
      ISi(), SGt = class extends x$r {
        constructor() {
          super(...arguments), this.tokenize = C$r;
        }
        equals(e, a, s) {
          return s.ignoreWhitespace ? ((!s.newlineIsToken || !e.includes(`
`)) && (e = e.trim()), (!s.newlineIsToken || !a.includes(`
`)) && (a = a.trim())) : s.ignoreNewlineAtEof && !s.newlineIsToken && (e.endsWith(`
`) && (e = e.slice(0, -1)), a.endsWith(`
`) && (a = a.slice(0, -1))), super.equals(e, a, s);
        }
      }, i(SGt, "LineDiff"), S$r = SGt, E$r = new S$r(), i(dLe, "diffLines"), i(C$r, "tokenize");
    }
  }),
  RSi = Te({
    "index.js"() {
      NSi();
    }
  });
function nbe(r) {
  if (r === "") return [];
  const e = r.split(/\r\n|\r|\n/);
  return e[e.length - 1] === "" && e.pop(), e;
}
function EGt(r) {
  return r.includes("\r") ? r.replace(/\r\n?/g, `
`) : r;
}
function A$r(r, e) {
  let a = 0;
  const s = Math.min(r.length, e.length);
  for (; a < s && r[a] === e[a];) a++;
  let l = 0;
  for (; l < s - a && r[r.length - 1 - l] === e[e.length - 1 - l];) l++;
  const u = [],
    p = [],
    m = a + 1,
    b = r.length - l + 1,
    g = a + 1,
    _ = e.length - l + 1;
  return b > m && u.push({
    startColumn: m,
    endColumn: b
  }), _ > g && p.push({
    startColumn: g,
    endColumn: _
  }), {
    oldChanges: u,
    newChanges: p
  };
}
function T$r(r, e, a) {
  const {
      computeInlineChanges: s = !0,
      ignoreWhitespace: l = !1,
      timeoutMs: u
    } = a,
    p = EGt(r),
    m = EGt(e),
    b = nbe(p),
    g = nbe(m);
  if (b.length === 0 && g.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  if (b.length === 0) return {
    lines: g.map((A, $) => ({
      type: "added",
      content: A,
      originalLineNumber: void 0,
      modifiedLineNumber: $ + 1
    })),
    hasChanges: !0
  };
  if (g.length === 0) return {
    lines: b.map((A, $) => ({
      type: "removed",
      content: A,
      originalLineNumber: $ + 1,
      modifiedLineNumber: void 0
    })),
    hasChanges: !0
  };
  const _ = u === void 0 ? l ? dLe(p, m, {
    ignoreWhitespace: !0
  }) : dLe(p, m) : dLe(p, m, {
    ignoreWhitespace: l,
    timeout: Math.max(0, u)
  });
  if (_ === void 0) return;
  const k = [];
  let x = !1,
    C = 1,
    E = 1;
  for (let A = 0; A < _.length; A++) {
    const $ = _[A],
      I = nbe($.value);
    if (!$.added && !$.removed) {
      for (const R of I) k.push({
        type: "unchanged",
        content: R,
        originalLineNumber: C++,
        modifiedLineNumber: E++,
        originalTokenLineNumber: C - 1,
        modifiedTokenLineNumber: E - 1
      });
      continue;
    }
    if ($.removed) {
      x = !0;
      const R = _[A + 1];
      if (s && I.length === 1 && R?.added) {
        const M = nbe(R.value);
        if (M.length === 1) {
          const {
            oldChanges: P,
            newChanges: j
          } = A$r(I[0], M[0]);
          k.push({
            type: "removed",
            content: I[0],
            originalLineNumber: C++,
            modifiedLineNumber: void 0,
            originalTokenLineNumber: C - 1,
            inlineChanges: P.length > 0 ? P : void 0
          }), k.push({
            type: "added",
            content: M[0],
            originalLineNumber: void 0,
            modifiedLineNumber: E++,
            modifiedTokenLineNumber: E - 1,
            inlineChanges: j.length > 0 ? j : void 0
          }), A++;
          continue;
        }
      }
      for (const M of I) k.push({
        type: "removed",
        content: M,
        originalLineNumber: C++,
        modifiedLineNumber: void 0,
        originalTokenLineNumber: C - 1
      });
      continue;
    }
    x = !0;
    for (const R of I) k.push({
      type: "added",
      content: R,
      originalLineNumber: void 0,
      modifiedLineNumber: E++,
      modifiedTokenLineNumber: E - 1
    });
  }
  return {
    lines: k,
    hasChanges: x
  };
}
function $$r(r, e, a = {}) {
  return T$r(r, e, a);
}
function I$r(r) {
  if (r.length === 0) return {
    lines: [],
    hasChanges: !1
  };
  const e = [];
  let a = !1,
    s = 0;
  for (; s < r.length;) {
    const l = r[s];
    if (l.type !== "removed") {
      l.type === "added" && (a = !0), e.push(l), s++;
      continue;
    }
    let u = s;
    for (; u < r.length && r[u].type === "removed";) u++;
    let p = u;
    for (; p < r.length && r[p].type === "added";) p++;
    const m = r.slice(s, u),
      b = r.slice(u, p),
      g = Math.min(m.length, b.length),
      _ = [],
      k = [],
      x = i(() => {
        for (const E of _) e.push(E);
        for (const E of k) e.push(E);
        _.length = 0, k.length = 0;
      }, "flushPending"),
      C = Math.max(m.length, b.length);
    for (let E = 0; E < C; E++) {
      const A = E < m.length ? m[E] : void 0,
        $ = E < b.length ? b[E] : void 0;
      if (E < g && A !== void 0 && $ !== void 0 && A.content.trim() === $.content.trim()) {
        x(), e.push({
          type: "unchanged",
          content: $.content,
          originalLineNumber: A.originalLineNumber,
          modifiedLineNumber: $.modifiedLineNumber,
          originalTokenLineNumber: A.originalTokenLineNumber ?? A.originalLineNumber,
          modifiedTokenLineNumber: $.modifiedTokenLineNumber ?? $.modifiedLineNumber
        });
        continue;
      }
      A !== void 0 && (a = !0, _.push(A)), $ !== void 0 && (a = !0, k.push($));
    }
    x(), s = p;
  }
  return {
    lines: e,
    hasChanges: a
  };
}
function N$r(r) {
  const e = [];
  let a = 0;
  for (; a < r.length;) {
    const s = r[a];
    if (ad(s)) {
      e.push(s), a++;
      continue;
    }
    const l = s;
    if (l.type === "unchanged") {
      e.push({
        type: "pair",
        left: l,
        right: l
      }), a++;
      continue;
    }
    const u = [];
    for (; a < r.length && !ad(r[a]) && r[a].type === "removed";) u.push(r[a]), a++;
    const p = [];
    for (; a < r.length && !ad(r[a]) && r[a].type === "added";) p.push(r[a]), a++;
    const m = Math.max(u.length, p.length);
    for (let b = 0; b < m; b++) e.push({
      type: "pair",
      left: b < u.length ? u[b] : null,
      right: b < p.length ? p[b] : null
    });
  }
  return e;
}
function AGt(r) {
  const e = r.map(l => l.item),
    a = N$r(e),
    s = new Map();
  for (const l of r) ad(l.item) && s.set(l.item, l.key);
  return a.map((l, u) => {
    if (ad(l)) return {
      key: s.get(l) ?? `collapsed-${l.originalStartLine}-${l.modifiedStartLine}-${l.lineCount}`,
      item: l
    };
    const p = l,
      m = p.left?.originalLineNumber ?? "x",
      b = p.right?.modifiedLineNumber ?? "x";
    return {
      key: `split-${u}-${m}-${b}`,
      item: p
    };
  });
}
function ad(r) {
  return r.type === "collapsed";
}
function R$r(r, e = 3) {
  if (r.length === 0) return [];
  const a = [],
    s = new Uint8Array(r.length);
  let l = -1;
  for (let m = 0; m < r.length; m++) r[m].type !== "unchanged" && (l = m), l !== -1 && m - l <= e && !r[m].isSyntheticUnchanged && (s[m] = 1);
  let u = -1;
  for (let m = r.length - 1; m >= 0; m--) r[m].type !== "unchanged" && (u = m), u !== -1 && u - m <= e && !r[m].isSyntheticUnchanged && (s[m] = 1);
  let p = 0;
  for (; p < r.length;) if (s[p]) a.push(r[p]), p++;else {
    const m = p;
    for (; p < r.length && !s[p];) p++;
    const b = p,
      g = b - m;
    if (g > 0) {
      const _ = r[m];
      a.push({
        type: "collapsed",
        lineCount: g,
        originalStartLine: _.originalLineNumber ?? 1,
        modifiedStartLine: _.modifiedLineNumber ?? 1,
        linesStartIndex: m,
        linesEndIndex: b
      });
    }
  }
  return a;
}