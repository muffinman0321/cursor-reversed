function JWe({
  id: t,
  data: e,
  disabled: n = !1,
  dragImageOffset: i,
  hideNativeDragImage: r = !1,
  onDragStart: s,
  onDragEnd: o
}) {
  const a = WiS(),
    l = KiS(),
    c = z$t(null),
    u = z$t({
      onDragStart: s,
      onDragEnd: o
    });
  u.current = {
    onDragStart: s,
    onDragEnd: o
  };
  const d = z$t(e);
  d.current = e;
  const h = z$t(i);
  h.current = i;
  const p = z$t(r);
  p.current = r, dwa(() => {
    r && Anp();
  }, [r]);
  const f = z$t(a);
  f.current = a;
  const g = a?.activeDragId === t,
    _ = z$t(g);
  return _.current = g, dwa(() => {
    const y = c.current;
    if (y) return v7r(y, gvi, !n && g), () => {
      v7r(y, gvi, !1);
    };
  }, [n, g]), dwa(() => {
    const y = c.current;
    if (!y) return;
    if (n) {
      y.removeAttribute("aria-grabbed");
      return;
    }
    const S = g ? "true" : "false";
    y.getAttribute("aria-grabbed") !== S && y.setAttribute("aria-grabbed", S);
  }, [n, g]), {
    ref: YiS(y => {
      if (c.current = y, !y) return;
      v7r(y, gvi, !n && _.current);
      const S = !n;
      if (y.draggable !== S && (y.draggable = S), n) return;
      ZiS();
      const k = Q3.getInstance(),
        w = I => {
          if (u0t) {
            u0t = !1, I.preventDefault(), I.stopPropagation();
            return;
          }
          const A = d.current;
          k.setData(A);
          const P = y.ownerDocument,
            M = () => {
              P.removeEventListener("dragend", M, !0), P.removeEventListener("drop", M, !0), P.removeEventListener("mousemove", M, !0), setTimeout(() => {
                k.getData() === A && (k.clearData(), u0t = !1, f.current?.setDragging(null, null));
              }, 0);
            };
          if (P.addEventListener("dragend", M, !0), P.addEventListener("drop", M, !0), P.addEventListener("mousemove", M, !0), I.dataTransfer) {
            const N = l === "copy-with-plain-text";
            I.dataTransfer.effectAllowed = N ? "copyMove" : "move", I.dataTransfer.setData(Pnp, A.type), N && I.dataTransfer.setData("text/plain", A.type);
            const O = h.current;
            p.current ? I.dataTransfer.setDragImage(Anp(), 0, 0) : O && I.dataTransfer.setDragImage(y, O.x, O.y);
          }
          f.current?.setDragging(t, A, {
            x: I.clientX,
            y: I.clientY
          }), u.current.onDragStart?.(I);
        },
        T = I => {
          k.clearData(), u0t = !1, f.current?.setDragging(null, null), u.current.onDragEnd?.(I);
        };
      return y.addEventListener("dragstart", w), y.addEventListener("dragend", T), () => {
        y.removeEventListener("dragstart", w), y.removeEventListener("dragend", T), v7r(y, gvi, !1);
      };
    }, [t, n, l]),
    isDragging: g
  };
}
var Rnp,
  Pnp,
  gvi,
  hwa,
  u0t,
  pwa,
  _7r,
  d0t = L({
    "use-draggable.js"() {
      "use strict";

      E(), m7r(), Enp(), c0t(), Rnp = {
        base: {
          kfzvcC: "ui-47corl",
          kfSwDN: "ui-87ps6o",
          ku685b: "ui-f9oxam ui-ynhoh1",
          k3nNDw: "ui-1al4vs7",
          $$css: !0
        }
      }, Pnp = "application/x-cursor-draggable", gvi = QiS("ui-i9pz9s"), hwa = "data-no-drag", u0t = !1, pwa = !1, _7r = null;
    }
  });
import { jsxs as v2e, jsx as Z3 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mwa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as JiS } from "./react-runtime/react/esm-index-production.js";
function Mnp(t, e) {
  return e === void 0 ? t : v2e(vl, {
    onOpenChange: R0h,
    children: [Z3(vl.Trigger, {
      children: t
    }), Z3(vl.Content, {
      "aria-label": e.ariaLabel ?? "Card actions",
      children: e.content
    })]
  });
}
function b7r(t) {
  const e = mwa(146),
    {
      board: n,
      card: i,
      contextMenu: r,
      sectionGroupValue: s,
      sectionToneKind: o,
      dependencyState: a,
      layout: l,
      draggable: c,
      onActivate: u,
      onLinkClick: d,
      presentation: h,
      selectionValue: p
    } = t,
    f = c === void 0 ? !1 : c;
  let g;
  e[0] !== n || e[1] !== a ? (g = R21(n, a), e[0] = n, e[1] = a, e[2] = g) : g = e[2];
  const _ = g,
    b = a?.status === "blocked",
    y = b ? "default" : o ?? "default";
  let S;
  e[3] !== n.config.id || e[4] !== i.id ? (S = {
    boardId: n.config.id,
    cardId: i.id
  }, e[3] = n.config.id, e[4] = i.id, e[5] = S) : S = e[5];
  const k = S,
    w = N0h(k);
  let T;
  e[6] !== i.title ? (T = k21(i.title), e[6] = i.title, e[7] = T) : T = e[7];
  const I = T,
    A = h?.titleFormat === "plain-text" ? i.title : I.displayText || "Project card";
  let P;
  e[8] !== i.title || e[9] !== l || e[10] !== I ? (P = l === "kanban" ? I : {
    allowHtml: !1,
    markdown: i.title
  }, e[8] = i.title, e[9] = l, e[10] = I, e[11] = P) : P = e[11];
  const M = P;
  let N;
  e[12] !== i || e[13] !== u ? (N = () => {
    Y6e(), u?.(i);
  }, e[12] = i, e[13] = u, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== O || e[16] !== u || e[17] !== k ? (U = nt => {
    if (nt.defaultPrevented) return;
    const ze = s1n(nt.target);
    if (ze !== null && (!nt.currentTarget.contains(ze) || ze.closest("a, button"))) return;
    const ct = nt.currentTarget.ownerDocument.defaultView?.getSelection();
    if (ct !== null && ct?.isCollapsed === !1) return;
    const ht = nt.shiftKey || (VY() ? nt.metaKey : nt.ctrlKey);
    if (u !== void 0 && !ht) {
      O();
      return;
    }
    I0h(k, {
      additive: ht,
      document: nt.currentTarget.ownerDocument
    });
  }, e[15] = O, e[16] = u, e[17] = k, e[18] = U) : U = e[18];
  const j = U;
  let $;
  e[19] !== O || e[20] !== u ? ($ = nt => {
    u === void 0 || nt.target !== nt.currentTarget || nt.key !== "Enter" && nt.key !== " " || (nt.preventDefault(), O());
  }, e[19] = O, e[20] = u, e[21] = $) : $ = e[21];
  const H = $;
  let W;
  e[22] !== k ? (W = nt => {
    const ze = s1n(nt.target);
    if (ze !== null && !nt.currentTarget.contains(ze)) {
      nt.preventDefault(), nt.stopPropagation();
      return;
    }
    A0h(k, {
      document: nt.currentTarget.ownerDocument
    });
  }, e[22] = k, e[23] = W) : W = e[23];
  let z;
  e[24] !== w ? (z = w ? {
    [LUt]: "true"
  } : {}, e[24] = w, e[25] = z) : z = e[25];
  let K;
  e[26] !== A || e[27] !== u ? (K = u === void 0 ? {} : {
    "aria-label": A,
    role: "button",
    tabIndex: 0
  }, e[26] = A, e[27] = u, e[28] = K) : K = e[28];
  let G;
  e[29] !== n.config.id || e[30] !== i.title || e[31] !== j || e[32] !== H || e[33] !== p || e[34] !== z || e[35] !== K || e[36] !== W ? (G = {
    onClick: j,
    onContextMenu: W,
    onKeyDown: H,
    onPointerEnter: M0h,
    onPointerLeave: P0h,
    [Eit]: n.config.id,
    [qdi]: p,
    [o1n]: i.title,
    ...z,
    ...K
  }, e[29] = n.config.id, e[30] = i.title, e[31] = j, e[32] = H, e[33] = p, e[34] = z, e[35] = K, e[36] = W, e[37] = G) : G = e[37];
  const Y = G,
    Q = o === "yellow",
    X = l !== "list" && i.title.length > Lnp,
    ee = JiS(),
    te = `project-task-card-${i.id}-${ee}`;
  let ie;
  e[38] !== n.config.id || e[39] !== i.id || e[40] !== s ? (ie = new aha({
    boardId: n.config.id,
    cardId: i.id,
    fromGroupValue: s
  }), e[38] = n.config.id, e[39] = i.id, e[40] = s, e[41] = ie) : ie = e[41];
  const re = !f;
  let se;
  e[42] !== te || e[43] !== ie || e[44] !== re ? (se = {
    id: te,
    data: ie,
    disabled: re
  }, e[42] = te, e[43] = ie, e[44] = re, e[45] = se) : se = e[45];
  const {
    ref: oe,
    isDragging: le
  } = JWe(se);
  let ce;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    0: {
      className: "ui-euugli ui-lyipyv ui-kz0k9k ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-eaf4i8 ui-j0a0fe ui-1plvlek ui-ryxfnj"
    },
    2: {
      className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-kz0k9k ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-uxw1ft"
    },
    1: {
      className: "ui-euugli ui-lyipyv ui-kz0k9k ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-eaf4i8 ui-j0a0fe ui-104kibb ui-1ua5tub ui-1h7i4cw ui-1l13ptj ui-6ikm8r ui-10wlt62"
    },
    3: {
      className: "ui-euugli ui-lyipyv ui-kz0k9k ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-uxw1ft ui-104kibb ui-1ua5tub ui-1h7i4cw ui-1l13ptj ui-6ikm8r ui-10wlt62"
    }
  }, e[46] = ce) : ce = e[46];
  const ae = ce[(l === "list") << 1 | !!X << 0];
  let de;
  e[47] !== i.title || e[48] !== l || e[49] !== d || e[50] !== h?.titleFormat || e[51] !== M ? (de = h?.titleFormat === "plain-text" ? i.title : Z3(hT, {
    size: "md",
    singleLine: l === "list",
    allowHtml: M.allowHtml,
    customComponents: l === "kanban" ? aJh : void 0,
    onLinkClick: d,
    stylexStyles: T_e.markdownTitle,
    className: "ui-euugli",
    children: M.markdown
  }), e[47] = i.title, e[48] = l, e[49] = d, e[50] = h?.titleFormat, e[51] = M, e[52] = de) : de = e[52];
  let ue;
  e[53] !== ae || e[54] !== de ? (ue = Z3(Jt, {
    as: "div",
    size: "md",
    weight: "regular",
    ...ae,
    children: de
  }), e[53] = ae, e[54] = de, e[55] = ue) : ue = e[55];
  const pe = ue;
  let me;
  e[56] !== l || e[57] !== h ? (me = h?.secondaryLabel === void 0 ? null : Z3(Jt, {
    as: "span",
    size: l === "list" ? "sm" : "inherit",
    weight: "regular",
    color: "tertiary",
    "data-project-card-secondary-label": !0,
    className: "ui-2lah0s",
    children: h.secondaryLabel
  }), e[56] = l, e[57] = h, e[58] = me) : me = e[58];
  let fe;
  e[59] !== me || e[60] !== pe ? (fe = v2e("div", {
    "data-project-card-title-typography": !0,
    className: "ui-78zum5 ui-euugli ui-12lumcd ui-1pha0wt ui-11twubx ui-4xmdv1 ui-1vwwtox ui-1pd3egz",
    children: [pe, me]
  }), e[59] = me, e[60] = pe, e[61] = fe) : fe = e[61];
  const be = fe;
  let ge;
  e[62] !== i.title || e[63] !== l || e[64] !== h ? (ge = l === "kanban" && h?.inlineHeading ? v2e("span", {
    "data-project-card-inline-heading": !0,
    "data-project-card-title-typography": !0,
    className: "ui-t0psk2 ui-euugli ui-4xmdv1 ui-1vwwtox ui-1pd3egz ui-eaf4i8 ui-j0a0fe",
    children: [Z3("span", {
      "data-project-card-inline-title": !0,
      className: "ui-1qlqyl8 ui-15bjb6t ui-1pd3egz",
      children: i.title
    }), h.secondaryLabel === void 0 ? null : Z3("span", {
      "data-project-card-secondary-label": !0,
      className: "ui-2lah0s ui-4b2ntj ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-7cu23a",
      children: h.secondaryLabel
    })]
  }) : null, e[62] = i.title, e[63] = l, e[64] = h, e[65] = ge) : ge = e[65];
  const _e = ge;
  let Ee;
  e[66] !== i.subtitle || e[67] !== l || e[68] !== d ? (Ee = i.subtitle?.trim() ? Z3(Jt, {
    as: "div",
    size: "sm",
    color: "secondary",
    "data-project-card-subtitle": !0,
    ...{
      0: {
        className: "ui-euugli ui-lyipyv ui-ue2tf0 ui-eaf4i8 ui-j0a0fe ui-1plvlek ui-ryxfnj"
      },
      1: {
        className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-ue2tf0 ui-uxw1ft"
      }
    }[(l === "list") << 0],
    children: Z3(hT, {
      size: "sm",
      singleLine: l === "list",
      onLinkClick: d,
      className: "ui-euugli",
      children: i.subtitle
    })
  }) : null, e[66] = i.subtitle, e[67] = l, e[68] = d, e[69] = Ee) : Ee = e[69];
  const ye = Ee;
  let Te;
  e[70] !== _ || e[71] !== l ? (Te = _ === null ? null : l === "list" ? Z3(Cs, {
    content: _.tooltip,
    "aria-label": _.tooltip,
    children: Z3(Jt, {
      as: "span",
      size: "md",
      weight: "regular",
      className: "ui-78zum5 ui-dt5ytf ui-137clkk ui-4b2ntj ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: _.inlineLabel
    })
  }) : Z3("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-11twubx",
    children: Z3(Cs, {
      content: _.tooltip,
      "aria-label": _.tooltip,
      children: v2e("span", {
        className: "ui-3nfvp2 ui-193iq5w ui-euugli ui-6s0dn4 ui-137clkk ui-4b2ntj",
        children: [Z3($t, {
          name: "issue",
          size: "xs",
          color: "tertiary",
          "aria-hidden": !0
        }), Z3(Jt, {
          as: "span",
          size: "xs",
          weight: "regular",
          className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj",
          children: _.inlineLabel
        })]
      })
    })
  }), e[70] = _, e[71] = l, e[72] = Te) : Te = e[72];
  const Ce = Te;
  let De;
  e[73] !== n || e[74] !== i ? (De = Z3(Dnp, {
    board: n,
    card: i
  }), e[73] = n, e[74] = i, e[75] = De) : De = e[75];
  const Re = De;
  if (l === "list") {
    let nt;
    e[76] === Symbol.for("react.memo_cache_sentinel") ? (nt = {
      0: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk"
      },
      8: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi"
      },
      4: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-ti2d7y"
      },
      12: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-ti2d7y"
      },
      2: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle"
      },
      10: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle"
      },
      6: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-ti2d7y ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle"
      },
      14: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-ti2d7y ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle"
      },
      1: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-i07v4r"
      },
      9: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-i07v4r"
      },
      5: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-ti2d7y ui-i07v4r"
      },
      13: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-ti2d7y ui-i07v4r"
      },
      3: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle ui-i07v4r"
      },
      11: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle ui-i07v4r"
      },
      7: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1ypdohk ui-ti2d7y ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle ui-i07v4r"
      },
      15: {
        className: "ui--default-marker ui-dpxx8g ui-1wd3ewq ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-euugli ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-14atkfc ui-phwom3 ui-12lumcd ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1m7fhj7 ui-1gnnqk1 ui-1k57tk5 ui-1jm3nie ui-ch2mbi ui-ti2d7y ui-15d6f4y ui-n0zavr ui-1a8f8e8 ui-w1lrle ui-i07v4r"
      }
    }, e[76] = nt) : nt = e[76];
    const ze = nt[!!f << 3 | !!le << 2 | !!Q << 1 | !!w << 0];
    let ct;
    e[77] !== b || e[78] !== h || e[79] !== o || e[80] !== y ? (ct = Z3("div", {
      className: "ui-78zum5 ui-y1keyj ui-2lwn1j ui-2lah0s ui-6s0dn4 ui-l56j7k ui-jbqb8w",
      children: h?.icon === void 0 ? Z3(Vit, {
        tone: y,
        rootStyle: T_e.statusGlyph,
        children: Z3($t, {
          name: b ? "issue" : o === "green" ? "git-pull-request" : "circle-dashed",
          size: "base",
          "aria-hidden": !0
        })
      }) : Z3($t, {
        name: h.icon,
        color: h.iconColor,
        size: "base",
        "aria-hidden": !0,
        rootStyle: T_e.statusGlyph
      })
    }), e[77] = b, e[78] = h, e[79] = o, e[80] = y, e[81] = ct) : ct = e[81];
    let ht;
    e[82] === Symbol.for("react.memo_cache_sentinel") ? (ht = {
      0: {
        className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-exx8yu ui-17v7654 ui-18d9i69 ui-1iusha1"
      },
      1: {
        className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-exx8yu ui-18d9i69 ui-1iusha1 ui-1xpa7k"
      }
    }, e[82] = ht) : ht = e[82];
    const xe = ht[(h?.trailing !== void 0) << 0];
    let lt;
    e[83] !== Ce || e[84] !== ye || e[85] !== be ? (lt = v2e("div", {
      className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft ui-l56j7k ui-1mkiy5m",
      children: [be, ye, Ce]
    }), e[83] = Ce, e[84] = ye, e[85] = be, e[86] = lt) : lt = e[86];
    let He;
    e[87] !== n || e[88] !== i ? (He = Z3(Dnp, {
      board: n,
      card: i,
      compact: !0
    }), e[87] = n, e[88] = i, e[89] = He) : He = e[89];
    let Ne;
    e[90] !== h ? (Ne = h?.trailing === void 0 ? null : Z3("div", {
      className: "ui-3nfvp2 ui-2lah0s ui-g01cxk ui-dshd86 ui-1euobrs ui-47corl ui-2sr9lm ui-pul3m5 ui-19991ni ui-7pq1vu ui-6ekqhr ui-6s0dn4",
      "data-project-item-trailing-slot": !0,
      children: h.trailing
    }), e[90] = h, e[91] = Ne) : Ne = e[91];
    let tt;
    e[92] !== xe || e[93] !== lt || e[94] !== He || e[95] !== Ne ? (tt = v2e("div", {
      ...xe,
      children: [lt, He, Ne]
    }), e[92] = xe, e[93] = lt, e[94] = He, e[95] = Ne, e[96] = tt) : tt = e[96];
    let ot;
    e[97] !== i.id || e[98] !== oe || e[99] !== Y || e[100] !== ze || e[101] !== ct || e[102] !== tt ? (ot = v2e("article", {
      ref: oe,
      "data-project-card-id": i.id,
      "data-project-card-layout": "list",
      "data-project-card-focus-treatment": "background",
      "data-project-card-selection-treatment": "background",
      ...Y,
      ...ze,
      children: [ct, tt]
    }), e[97] = i.id, e[98] = oe, e[99] = Y, e[100] = ze, e[101] = ct, e[102] = tt, e[103] = ot) : ot = e[103];
    let gt;
    return e[104] !== r || e[105] !== ot ? (gt = Mnp(ot, r), e[104] = r, e[105] = ot, e[106] = gt) : gt = e[106], gt;
  }
  const Me = i.id,
    Fe = l === "kanban" ? "background" : "outline",
    we = l === "kanban" ? "background" : "outline";
  let $e;
  e[107] !== f || e[108] !== le || e[109] !== w || e[110] !== l || e[111] !== Q ? ($e = yn(Nnp, T_e.root, T_e.shell, l === "grid" ? T_e.gridRoot : T_e.kanbanRoot, f ? T_e.draggable : T_e.selectable, le && T_e.dragging, Q && T_e.attentionBorder, w && (l === "kanban" ? T_e.kanbanSelected : T_e.selected)), e[107] = f, e[108] = le, e[109] = w, e[110] = l, e[111] = Q, e[112] = $e) : $e = e[112];
  let Le;
  e[113] === Symbol.for("react.memo_cache_sentinel") ? (Le = {
    0: {
      className: "ui-1n2onr6 ui-1lliihq ui-euugli ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e"
    },
    1: {
      className: "ui-1n2onr6 ui-euugli ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e ui-78zum5 ui-1cy8zhl ui-11twubx"
    }
  }, e[113] = Le) : Le = e[113];
  const qe = Le[(h?.trailing !== void 0) << 0];
  let Ue;
  e[114] !== _e || e[115] !== h || e[116] !== be ? (Ue = _e ?? v2e("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-ehausa",
    children: [h?.icon === void 0 ? null : Z3($t, {
      name: h.icon,
      color: h.iconColor,
      size: "base",
      "aria-hidden": !0
    }), be]
  }), e[114] = _e, e[115] = h, e[116] = be, e[117] = Ue) : Ue = e[117];
  let Pe;
  e[118] !== Ce || e[119] !== Re || e[120] !== ye || e[121] !== Ue ? (Pe = v2e("div", {
    className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-dt5ytf ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
    children: [Ue, ye, Ce, Re]
  }), e[118] = Ce, e[119] = Re, e[120] = ye, e[121] = Ue, e[122] = Pe) : Pe = e[122];
  let Oe;
  e[123] !== h ? (Oe = h?.trailing === void 0 ? null : Z3("div", {
    className: "ui-3nfvp2 ui-2lah0s ui-1cy8zhl ui-g01cxk ui-dshd86 ui-1euobrs ui-47corl ui-2sr9lm ui-pul3m5 ui-19991ni ui-7pq1vu ui-6ekqhr",
    "data-project-item-trailing-slot": !0,
    children: h.trailing
  }), e[123] = h, e[124] = Oe) : Oe = e[124];
  let Je;
  e[125] !== qe || e[126] !== Pe || e[127] !== Oe ? (Je = v2e("div", {
    ...qe,
    children: [Pe, Oe]
  }), e[125] = qe, e[126] = Pe, e[127] = Oe, e[128] = Je) : Je = e[128];
  let it;
  e[129] !== i || e[130] !== l || e[131] !== d ? (it = l === "grid" ? Z3(erS, {
    card: i,
    onLinkClick: d
  }) : null, e[129] = i, e[130] = l, e[131] = d, e[132] = it) : it = e[132];
  let rt;
  e[133] !== i.id || e[134] !== oe || e[135] !== l || e[136] !== Y || e[137] !== Fe || e[138] !== we || e[139] !== $e || e[140] !== Je || e[141] !== it ? (rt = v2e("article", {
    ref: oe,
    "data-project-card-id": Me,
    "data-project-card-layout": l,
    "data-project-card-focus-treatment": Fe,
    "data-project-card-selection-treatment": we,
    ...Y,
    ...$e,
    children: [Je, it]
  }), e[133] = i.id, e[134] = oe, e[135] = l, e[136] = Y, e[137] = Fe, e[138] = we, e[139] = $e, e[140] = Je, e[141] = it, e[142] = rt) : rt = e[142];
  let Ke;
  return e[143] !== r || e[144] !== rt ? (Ke = Mnp(rt, r), e[143] = r, e[144] = rt, e[145] = Ke) : Ke = e[145], Ke;
}
function Dnp(t) {
  const e = mwa(13),
    {
      board: n,
      card: i,
      compact: r
    } = t,
    s = r === void 0 ? !1 : r;
  let o, a, l;
  if (e[0] !== n || e[1] !== i || e[2] !== s) {
    l = Symbol.for("react.early_return_sentinel");
    e: {
      const u = D21(n, i);
      if (u.length === 0) {
        l = null;
        break e;
      }
      let d;
      e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = {
        0: {
          className: "ui-78zum5 ui-euugli ui-1a02dak ui-11twubx ui-1om1abp"
        },
        1: {
          className: "ui-78zum5 ui-11twubx ui-kz0k9k ui-euugli ui-1a02dak ui-8gbvx8 ui-18vtn5a ui-6ikm8r ui-10wlt62 ui-13a6bvl ui-dj266r"
        }
      }, e[6] = d) : d = e[6], o = d[!!s << 0];
      let h;
      e[7] !== i || e[8] !== s ? (h = p => {
        const {
            definition: f,
            value: g
          } = p,
          _ = N2h(f, g);
        return _ === null || _.length === 0 ? null : v2e("span", {
          "data-project-card-property": f.id,
          ...{
            0: {
              className: "ui-3nfvp2 ui-193iq5w ui-1a02dak ui-6s0dn4 ui-11twubx ui-4b2ntj ui-eaf4i8"
            },
            1: {
              className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-4b2ntj ui-18qnofl ui-s83m0k ui-euugli ui-ozqiw3 ui-6ikm8r ui-10wlt62 ui-uxw1ft"
            }
          }[!!s << 0],
          children: [Z3(Jt, {
            as: "span",
            size: "xs",
            "data-sr-only": !0,
            className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-uxw1ft",
            children: `${f.name}: `
          }), Z3(Jt, {
            as: "span",
            size: "xs",
            "data-project-card-property-value": !0,
            ...{
              0: {},
              1: {
                className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft"
              }
            }[!!s << 0],
            children: _
          })]
        }, `${i.id}-${f.id}`);
      }, e[7] = i, e[8] = s, e[9] = h) : h = e[9], a = u.map(h);
    }
    e[0] = n, e[1] = i, e[2] = s, e[3] = o, e[4] = a, e[5] = l;
  } else o = e[3], a = e[4], l = e[5];
  if (l !== Symbol.for("react.early_return_sentinel")) return l;
  let c;
  return e[10] !== o || e[11] !== a ? (c = Z3("span", {
    ...o,
    children: a
  }), e[10] = o, e[11] = a, e[12] = c) : c = e[12], c;
}
function erS(t) {
  const e = mwa(5),
    {
      card: n,
      onLinkClick: i
    } = t;
  let r;
  e[0] !== n ? (r = A2h(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  if (s === null) return null;
  let o;
  return e[2] !== s || e[3] !== i ? (o = Z3("div", {
    className: "ui-1edz59j ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-178xt8z ui-13fuv20 ui-1aeic0j ui-4b2ntj",
    children: Z3(hT, {
      size: "sm",
      onLinkClick: i,
      children: s
    })
  }), e[2] = s, e[3] = i, e[4] = o) : o = e[4], o;
}
var Nnp,
  Lnp,
  T_e,
  fwa = L({
    "KanbanCard.js"() {
      "use strict";

      E(), Za(), JRe(), Wpi(), _ha(), oaa(), Kit(), Hpi(), TJ1(), k2h(), fvi(), d0t(), zz(), Ob(), tL(), xd(), Nnp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Lnp = 512, T_e = {
        root: {
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          k9WMMc: "ui-dpxx8g",
          kMwMTN: "ui-1wd3ewq",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        shell: {
          kVAEAm: "ui-1n2onr6",
          k7Eaqz: "ui-euugli",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1aeic0j",
          k26BEO: "ui-141kqco",
          kL6WhQ: "ui-17fyfba",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1q4ynmn",
          kWkggS: "ui-f1vpex",
          kGVxlE: "ui-1gnnqk1 ui-mp3vqe",
          k1ekBW: "ui-1okb17s",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        draggable: {
          kkrTdU: "ui-1jm3nie ui-ch2mbi",
          $$css: !0
        },
        dragging: {
          kSiTet: "ui-ti2d7y",
          $$css: !0
        },
        selectable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        selected: {
          kMeerF: "ui-1de99jn",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-1ac0jsk",
          kInvED: "ui-1y3gkto",
          $$css: !0
        },
        kanbanRoot: {
          kWkggS: "ui-f1vpex ui-qjnua1 ui-10co6l2",
          kMeerF: "ui-1k57tk5",
          $$css: !0
        },
        kanbanSelected: {
          kWkggS: "ui-i07v4r ui-1iuyybk ui-bc7umr",
          kGVxlE: "ui-1gnnqk1 ui-1wtrbu5 ui-1xk3k8f",
          kMeerF: "ui-1k57tk5",
          $$css: !0
        },
        attentionBorder: {
          kLZC3w: "ui-15d6f4y",
          k26BEO: "ui-n0zavr",
          kL6WhQ: "ui-1a8f8e8",
          kaZRDh: "ui-w1lrle",
          $$css: !0
        },
        gridRoot: {
          k1xSpc: "ui-78zum5",
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-2lwn1j",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        markdownTitle: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          k63SB2: "ui-1pd3egz",
          $$css: !0
        },
        statusGlyph: {
          k1xSpc: "ui-3nfvp2",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        }
      };
    }
  });
import { jsxs as trS, jsx as V$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Onp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as nrS } from "./react-runtime/react/esm-index-production.js";
function irS(t) {
  const e = Onp(13),
    {
      groupPropertyId: n,
      groupValue: i,
      groupLabel: r,
      activeEditor: s,
      onCreateTask: o,
      onNewTaskEditorOpen: a,
      onNewTaskEditorClose: l,
      onNewTaskDraftChange: c
    } = t;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-h8yej3 ui-1e4uaio ui-1n2onr6 ui-euugli ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-1gnnqk1 ui-1okb17s ui-g3p6pi ui-6tor67 ui-cq4si4"
    },
    1: {
      className: "ui-h8yej3 ui-1e4uaio ui-1n2onr6 ui-euugli ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-1gnnqk1 ui-1okb17s ui-g3p6pi ui-6tor67 ui-jbqb8w ui-1sjiwpj ui-l7u3ym"
    }
  }, e[0] = u) : u = e[0];
  const d = u[(s === void 0) << 0];
  let h;
  e[1] !== s || e[2] !== r || e[3] !== n || e[4] !== i || e[5] !== o || e[6] !== c || e[7] !== l || e[8] !== a ? (h = s === void 0 ? trS("button", {
    type: "button",
    onClick: a,
    className: "ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-pkkfsy ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e ui-c342km ui-jbqb8w ui-1heor9g ui-1ypdohk ui-dpxx8g",
    children: [V$t("span", {
      className: "ui-3nfvp2 ui-ncpac4 ui-1d74i34 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1lbmi28",
      children: V$t($t, {
        name: "plus",
        size: "xs",
        "aria-hidden": !0
      })
    }), V$t(Jt, {
      size: "md",
      children: "New Task"
    })]
  }) : V$t(rrS, {
    groupPropertyId: n,
    groupValue: i,
    groupLabel: r,
    draft: s.draft,
    onDraftChange: c,
    onCreateTask: o,
    onClose: l
  }, s.key), e[1] = s, e[2] = r, e[3] = n, e[4] = i, e[5] = o, e[6] = c, e[7] = l, e[8] = a, e[9] = h) : h = e[9];
  let p;
  return e[10] !== d || e[11] !== h ? (p = V$t("div", {
    ...d,
    children: h
  }), e[10] = d, e[11] = h, e[12] = p) : p = e[12], p;
}
function rrS(t) {
  const e = Onp(19),
    {
      groupPropertyId: n,
      groupValue: i,
      groupLabel: r,
      draft: s,
      onDraftChange: o,
      onCreateTask: a,
      onClose: l
    } = t,
    c = nrS(!1);
  let u;
  e[0] !== s || e[1] !== n || e[2] !== i || e[3] !== a ? (u = () => {
    const S = s.trim();
    return S ? a({
      title: S,
      properties: {
        [n]: i
      }
    }) ? "accepted" : "rejected" : "empty";
  }, e[0] = s, e[1] = n, e[2] = i, e[3] = a, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] !== d || e[6] !== l ? (h = S => {
    if (S.key === "Enter") {
      S.preventDefault(), d() === "accepted" && (c.current = !0, l());
      return;
    }
    S.key === "Escape" && (S.preventDefault(), c.current = !0, l());
  }, e[5] = d, e[6] = l, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== d || e[9] !== l ? (f = S => {
    c.current || d() !== "rejected" && l();
  }, e[8] = d, e[9] = l, e[10] = f) : f = e[10];
  const g = f,
    _ = `New task in ${r}`;
  let b;
  e[11] !== o ? (b = S => o(S.target.value), e[11] = o, e[12] = b) : b = e[12];
  let y;
  return e[13] !== s || e[14] !== g || e[15] !== p || e[16] !== _ || e[17] !== b ? (y = V$t("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-6ikm8r ui-10wlt62 ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e",
    children: V$t("input", {
      autoFocus: !0,
      "aria-label": _,
      type: "text",
      value: s,
      placeholder: "Task title",
      onBlur: g,
      onChange: b,
      onKeyDown: p,
      className: "ui-h8yej3 ui-euugli ui-rar8zy ui-9f619 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-c342km ui-1t137rt ui-jbqb8w ui-1heor9g ui-jb2p0i ui-11wthnw ui-1ja60sm ui-1bh5w5"
    })
  }), e[13] = s, e[14] = g, e[15] = p, e[16] = _, e[17] = b, e[18] = y) : y = e[18], y;
}
var srS = L({
  "NewTaskSlot.js"() {
    "use strict";

    E(), xd(), Ob();
  }
});
import { useRef as Frt, useState as Fnp, useCallback as gwa, useEffect as Bnp } from "./react-runtime/react/esm-index-production.js";
function vwa(t, e) {
  if (!e?.length || !t.dataTransfer) return !1;
  for (const n of t.dataTransfer.types) for (const i of e) if (n.toLowerCase() === i.toLowerCase()) return !0;
  return !1;
}
function orS(t, e) {
  const n = t.relatedTarget;
  if (n !== null && e.contains(n)) return !1;
  const i = e.defaultView;
  return i ? t.clientX <= 0 || t.clientY <= 0 || t.clientX >= i.innerWidth || t.clientY >= i.innerHeight : !0;
}