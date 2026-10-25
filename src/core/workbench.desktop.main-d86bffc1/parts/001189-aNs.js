function aNs(e) {
  const t = oNs(146),
    {
      board: n,
      card: i,
      contextMenu: r,
      sectionGroupValue: s,
      sectionToneKind: o,
      dependencyState: a,
      layout: c,
      draggable: l,
      onActivate: u,
      onLinkClick: h,
      presentation: p,
      selectionValue: g
    } = e,
    f = l === void 0 ? !1 : l;
  let v;
  t[0] !== n || t[1] !== a ? (v = _mf(n, a), t[0] = n, t[1] = a, t[2] = v) : v = t[2];
  const b = v,
    y = a?.status === "blocked",
    w = y ? "default" : o ?? "default";
  let E;
  t[3] !== n.config.id || t[4] !== i.id ? (E = {
    boardId: n.config.id,
    cardId: i.id
  }, t[3] = n.config.id, t[4] = i.id, t[5] = E) : E = t[5];
  const x = E,
    A = Eof(x);
  let M;
  t[6] !== i.title ? (M = lmf(i.title), t[6] = i.title, t[7] = M) : M = t[7];
  const D = M,
    L = p?.titleFormat === "plain-text" ? i.title : D.displayText || "Project card";
  let O;
  t[8] !== i.title || t[9] !== c || t[10] !== D ? (O = c === "kanban" ? D : {
    allowHtml: !1,
    markdown: i.title
  }, t[8] = i.title, t[9] = c, t[10] = D, t[11] = O) : O = t[11];
  const F = O;
  let H;
  t[12] !== i || t[13] !== u ? (H = () => {
    __t(), u?.(i);
  }, t[12] = i, t[13] = u, t[14] = H) : H = t[14];
  const B = H;
  let G;
  t[15] !== B || t[16] !== u || t[17] !== x ? (G = Pt => {
    if (Pt.defaultPrevented) return;
    const Kt = g0n(Pt.target);
    if (Kt !== null && (!Pt.currentTarget.contains(Kt) || Kt.closest("a, button"))) return;
    const gt = Pt.currentTarget.ownerDocument.defaultView?.getSelection();
    if (gt !== null && gt?.isCollapsed === !1) return;
    const st = Pt.shiftKey || (uX() ? Pt.metaKey : Pt.ctrlKey);
    if (u !== void 0 && !st) {
      B();
      return;
    }
    bof(x, {
      additive: st,
      document: Pt.currentTarget.ownerDocument
    });
  }, t[15] = B, t[16] = u, t[17] = x, t[18] = G) : G = t[18];
  const j = G;
  let q;
  t[19] !== B || t[20] !== u ? (q = Pt => {
    u === void 0 || Pt.target !== Pt.currentTarget || Pt.key !== "Enter" && Pt.key !== " " || (Pt.preventDefault(), B());
  }, t[19] = B, t[20] = u, t[21] = q) : q = t[21];
  const z = q;
  let Y;
  t[22] !== x ? (Y = Pt => {
    const Kt = g0n(Pt.target);
    if (Kt !== null && !Pt.currentTarget.contains(Kt)) {
      Pt.preventDefault(), Pt.stopPropagation();
      return;
    }
    Sof(x, {
      document: Pt.currentTarget.ownerDocument
    });
  }, t[22] = x, t[23] = Y) : Y = t[23];
  let Z;
  t[24] !== A ? (Z = A ? {
    [Zbs]: "true"
  } : {}, t[24] = A, t[25] = Z) : Z = t[25];
  let X;
  t[26] !== L || t[27] !== u ? (X = u === void 0 ? {} : {
    "aria-label": L,
    role: "button",
    tabIndex: 0
  }, t[26] = L, t[27] = u, t[28] = X) : X = t[28];
  let K;
  t[29] !== n.config.id || t[30] !== i.title || t[31] !== j || t[32] !== z || t[33] !== g || t[34] !== Z || t[35] !== X || t[36] !== Y ? (K = {
    onClick: j,
    onContextMenu: Y,
    onKeyDown: z,
    onPointerEnter: Cof,
    onPointerLeave: wof,
    [Xbl]: n.config.id,
    [Zbl]: g,
    [Ybl]: i.title,
    ...Z,
    ...X
  }, t[29] = n.config.id, t[30] = i.title, t[31] = j, t[32] = z, t[33] = g, t[34] = Z, t[35] = X, t[36] = Y, t[37] = K) : K = t[37];
  const Q = K,
    te = o === "yellow",
    ee = c !== "list" && i.title.length > JZl,
    ne = X7f(),
    oe = `project-task-card-${i.id}-${ne}`;
  let ce;
  t[38] !== n.config.id || t[39] !== i.id || t[40] !== s ? (ce = new NCs({
    boardId: n.config.id,
    cardId: i.id,
    fromGroupValue: s
  }), t[38] = n.config.id, t[39] = i.id, t[40] = s, t[41] = ce) : ce = t[41];
  const le = !f;
  let ue;
  t[42] !== oe || t[43] !== ce || t[44] !== le ? (ue = {
    id: oe,
    data: ce,
    disabled: le
  }, t[42] = oe, t[43] = ce, t[44] = le, t[45] = ue) : ue = t[45];
  const {
    ref: de,
    isDragging: pe
  } = iNs(ue);
  let fe;
  t[46] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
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
  }, t[46] = fe) : fe = t[46];
  const me = fe[(c === "list") << 1 | !!ee << 0];
  let Ce;
  t[47] !== i.title || t[48] !== c || t[49] !== h || t[50] !== p?.titleFormat || t[51] !== F ? (Ce = p?.titleFormat === "plain-text" ? i.title : xR(nB, {
    size: "md",
    singleLine: c === "list",
    allowHtml: F.allowHtml,
    customComponents: c === "kanban" ? AKl : void 0,
    onLinkClick: h,
    stylexStyles: zse.markdownTitle,
    className: "ui-euugli",
    children: F.markdown
  }), t[47] = i.title, t[48] = c, t[49] = h, t[50] = p?.titleFormat, t[51] = F, t[52] = Ce) : Ce = t[52];
  let ye;
  t[53] !== me || t[54] !== Ce ? (ye = xR($s, {
    as: "div",
    size: "md",
    weight: "regular",
    ...me,
    children: Ce
  }), t[53] = me, t[54] = Ce, t[55] = ye) : ye = t[55];
  const ke = ye;
  let Re;
  t[56] !== c || t[57] !== p ? (Re = p?.secondaryLabel === void 0 ? null : xR($s, {
    as: "span",
    size: c === "list" ? "sm" : "inherit",
    weight: "regular",
    color: "tertiary",
    "data-project-card-secondary-label": !0,
    className: "ui-2lah0s",
    children: p.secondaryLabel
  }), t[56] = c, t[57] = p, t[58] = Re) : Re = t[58];
  let Ne;
  t[59] !== Re || t[60] !== ke ? (Ne = I_e("div", {
    "data-project-card-title-typography": !0,
    className: "ui-78zum5 ui-euugli ui-12lumcd ui-1pha0wt ui-11twubx ui-4xmdv1 ui-1vwwtox ui-1pd3egz",
    children: [ke, Re]
  }), t[59] = Re, t[60] = ke, t[61] = Ne) : Ne = t[61];
  const Ke = Ne;
  let qe;
  t[62] !== i.title || t[63] !== c || t[64] !== p ? (qe = c === "kanban" && p?.inlineHeading ? I_e("span", {
    "data-project-card-inline-heading": !0,
    "data-project-card-title-typography": !0,
    className: "ui-t0psk2 ui-euugli ui-4xmdv1 ui-1vwwtox ui-1pd3egz ui-eaf4i8 ui-j0a0fe",
    children: [xR("span", {
      "data-project-card-inline-title": !0,
      className: "ui-1qlqyl8 ui-15bjb6t ui-1pd3egz",
      children: i.title
    }), p.secondaryLabel === void 0 ? null : xR("span", {
      "data-project-card-secondary-label": !0,
      className: "ui-2lah0s ui-4b2ntj ui-1qlqyl8 ui-15bjb6t ui-1pd3egz ui-7cu23a",
      children: p.secondaryLabel
    })]
  }) : null, t[62] = i.title, t[63] = c, t[64] = p, t[65] = qe) : qe = t[65];
  const je = qe;
  let it;
  t[66] !== i.subtitle || t[67] !== c || t[68] !== h ? (it = i.subtitle?.trim() ? xR($s, {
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
    }[(c === "list") << 0],
    children: xR(nB, {
      size: "sm",
      singleLine: c === "list",
      onLinkClick: h,
      className: "ui-euugli",
      children: i.subtitle
    })
  }) : null, t[66] = i.subtitle, t[67] = c, t[68] = h, t[69] = it) : it = t[69];
  const Ge = it;
  let Xe;
  t[70] !== b || t[71] !== c ? (Xe = b === null ? null : c === "list" ? xR(Zh, {
    content: b.tooltip,
    "aria-label": b.tooltip,
    children: xR($s, {
      as: "span",
      size: "md",
      weight: "regular",
      className: "ui-78zum5 ui-dt5ytf ui-137clkk ui-4b2ntj ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: b.inlineLabel
    })
  }) : xR("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-11twubx",
    children: xR(Zh, {
      content: b.tooltip,
      "aria-label": b.tooltip,
      children: I_e("span", {
        className: "ui-3nfvp2 ui-193iq5w ui-euugli ui-6s0dn4 ui-137clkk ui-4b2ntj",
        children: [xR(ki, {
          name: "issue",
          size: "xs",
          color: "tertiary",
          "aria-hidden": !0
        }), xR($s, {
          as: "span",
          size: "xs",
          weight: "regular",
          className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj",
          children: b.inlineLabel
        })]
      })
    })
  }), t[70] = b, t[71] = c, t[72] = Xe) : Xe = t[72];
  const Be = Xe;
  let dt;
  t[73] !== n || t[74] !== i ? (dt = xR(ZZl, {
    board: n,
    card: i
  }), t[73] = n, t[74] = i, t[75] = dt) : dt = t[75];
  const et = dt;
  if (c === "list") {
    let Pt;
    t[76] === Symbol.for("react.memo_cache_sentinel") ? (Pt = {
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
    }, t[76] = Pt) : Pt = t[76];
    const Kt = Pt[!!f << 3 | !!pe << 2 | !!te << 1 | !!A << 0];
    let gt;
    t[77] !== y || t[78] !== p || t[79] !== o || t[80] !== w ? (gt = xR("div", {
      className: "ui-78zum5 ui-y1keyj ui-2lwn1j ui-2lah0s ui-6s0dn4 ui-l56j7k ui-jbqb8w",
      children: p?.icon === void 0 ? xR(iTn, {
        tone: w,
        rootStyle: zse.statusGlyph,
        children: xR(ki, {
          name: y ? "issue" : o === "green" ? "git-pull-request" : "circle-dashed",
          size: "base",
          "aria-hidden": !0
        })
      }) : xR(ki, {
        name: p.icon,
        color: p.iconColor,
        size: "base",
        "aria-hidden": !0,
        rootStyle: zse.statusGlyph
      })
    }), t[77] = y, t[78] = p, t[79] = o, t[80] = w, t[81] = gt) : gt = t[81];
    let st;
    t[82] === Symbol.for("react.memo_cache_sentinel") ? (st = {
      0: {
        className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-exx8yu ui-17v7654 ui-18d9i69 ui-1iusha1"
      },
      1: {
        className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-exx8yu ui-18d9i69 ui-1iusha1 ui-1xpa7k"
      }
    }, t[82] = st) : st = t[82];
    const tt = st[(p?.trailing !== void 0) << 0];
    let St;
    t[83] !== Be || t[84] !== Ge || t[85] !== Ke ? (St = I_e("div", {
      className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft ui-l56j7k ui-1mkiy5m",
      children: [Ke, Ge, Be]
    }), t[83] = Be, t[84] = Ge, t[85] = Ke, t[86] = St) : St = t[86];
    let kt;
    t[87] !== n || t[88] !== i ? (kt = xR(ZZl, {
      board: n,
      card: i,
      compact: !0
    }), t[87] = n, t[88] = i, t[89] = kt) : kt = t[89];
    let bt;
    t[90] !== p ? (bt = p?.trailing === void 0 ? null : xR("div", {
      className: "ui-3nfvp2 ui-2lah0s ui-g01cxk ui-dshd86 ui-1euobrs ui-47corl ui-2sr9lm ui-pul3m5 ui-19991ni ui-7pq1vu ui-6ekqhr ui-6s0dn4",
      "data-project-item-trailing-slot": !0,
      children: p.trailing
    }), t[90] = p, t[91] = bt) : bt = t[91];
    let Bt;
    t[92] !== tt || t[93] !== St || t[94] !== kt || t[95] !== bt ? (Bt = I_e("div", {
      ...tt,
      children: [St, kt, bt]
    }), t[92] = tt, t[93] = St, t[94] = kt, t[95] = bt, t[96] = Bt) : Bt = t[96];
    let Xt;
    t[97] !== i.id || t[98] !== de || t[99] !== Q || t[100] !== Kt || t[101] !== gt || t[102] !== Bt ? (Xt = I_e("article", {
      ref: de,
      "data-project-card-id": i.id,
      "data-project-card-layout": "list",
      "data-project-card-focus-treatment": "background",
      "data-project-card-selection-treatment": "background",
      ...Q,
      ...Kt,
      children: [gt, Bt]
    }), t[97] = i.id, t[98] = de, t[99] = Q, t[100] = Kt, t[101] = gt, t[102] = Bt, t[103] = Xt) : Xt = t[103];
    let tn;
    return t[104] !== r || t[105] !== Xt ? (tn = XZl(Xt, r), t[104] = r, t[105] = Xt, t[106] = tn) : tn = t[106], tn;
  }
  const Qe = i.id,
    lt = c === "kanban" ? "background" : "outline",
    xe = c === "kanban" ? "background" : "outline";
  let rt;
  t[107] !== f || t[108] !== pe || t[109] !== A || t[110] !== c || t[111] !== te ? (rt = Pn(QZl, zse.root, zse.shell, c === "grid" ? zse.gridRoot : zse.kanbanRoot, f ? zse.draggable : zse.selectable, pe && zse.dragging, te && zse.attentionBorder, A && (c === "kanban" ? zse.kanbanSelected : zse.selected)), t[107] = f, t[108] = pe, t[109] = A, t[110] = c, t[111] = te, t[112] = rt) : rt = t[112];
  let Ue;
  t[113] === Symbol.for("react.memo_cache_sentinel") ? (Ue = {
    0: {
      className: "ui-1n2onr6 ui-1lliihq ui-euugli ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e"
    },
    1: {
      className: "ui-1n2onr6 ui-euugli ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e ui-78zum5 ui-1cy8zhl ui-11twubx"
    }
  }, t[113] = Ue) : Ue = t[113];
  const mt = Ue[(p?.trailing !== void 0) << 0];
  let at;
  t[114] !== je || t[115] !== p || t[116] !== Ke ? (at = je ?? I_e("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-ehausa",
    children: [p?.icon === void 0 ? null : xR(ki, {
      name: p.icon,
      color: p.iconColor,
      size: "base",
      "aria-hidden": !0
    }), Ke]
  }), t[114] = je, t[115] = p, t[116] = Ke, t[117] = at) : at = t[117];
  let Je;
  t[118] !== Be || t[119] !== et || t[120] !== Ge || t[121] !== at ? (Je = I_e("div", {
    className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-dt5ytf ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
    children: [at, Ge, Be, et]
  }), t[118] = Be, t[119] = et, t[120] = Ge, t[121] = at, t[122] = Je) : Je = t[122];
  let ht;
  t[123] !== p ? (ht = p?.trailing === void 0 ? null : xR("div", {
    className: "ui-3nfvp2 ui-2lah0s ui-1cy8zhl ui-g01cxk ui-dshd86 ui-1euobrs ui-47corl ui-2sr9lm ui-pul3m5 ui-19991ni ui-7pq1vu ui-6ekqhr",
    "data-project-item-trailing-slot": !0,
    children: p.trailing
  }), t[123] = p, t[124] = ht) : ht = t[124];
  let Ot;
  t[125] !== mt || t[126] !== Je || t[127] !== ht ? (Ot = I_e("div", {
    ...mt,
    children: [Je, ht]
  }), t[125] = mt, t[126] = Je, t[127] = ht, t[128] = Ot) : Ot = t[128];
  let Tt;
  t[129] !== i || t[130] !== c || t[131] !== h ? (Tt = c === "grid" ? xR(Z7f, {
    card: i,
    onLinkClick: h
  }) : null, t[129] = i, t[130] = c, t[131] = h, t[132] = Tt) : Tt = t[132];
  let Wt;
  t[133] !== i.id || t[134] !== de || t[135] !== c || t[136] !== Q || t[137] !== lt || t[138] !== xe || t[139] !== rt || t[140] !== Ot || t[141] !== Tt ? (Wt = I_e("article", {
    ref: de,
    "data-project-card-id": Qe,
    "data-project-card-layout": c,
    "data-project-card-focus-treatment": lt,
    "data-project-card-selection-treatment": xe,
    ...Q,
    ...rt,
    children: [Ot, Tt]
  }), t[133] = i.id, t[134] = de, t[135] = c, t[136] = Q, t[137] = lt, t[138] = xe, t[139] = rt, t[140] = Ot, t[141] = Tt, t[142] = Wt) : Wt = t[142];
  let Ht;
  return t[143] !== r || t[144] !== Wt ? (Ht = XZl(Wt, r), t[143] = r, t[144] = Wt, t[145] = Ht) : Ht = t[145], Ht;
}
function ZZl(e) {
  const t = oNs(13),
    {
      board: n,
      card: i,
      compact: r
    } = e,
    s = r === void 0 ? !1 : r;
  let o, a, c;
  if (t[0] !== n || t[1] !== i || t[2] !== s) {
    c = Symbol.for("react.early_return_sentinel");
    e: {
      const u = Dmf(n, i);
      if (u.length === 0) {
        c = null;
        break e;
      }
      let h;
      t[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {
        0: {
          className: "ui-78zum5 ui-euugli ui-1a02dak ui-11twubx ui-1om1abp"
        },
        1: {
          className: "ui-78zum5 ui-11twubx ui-kz0k9k ui-euugli ui-1a02dak ui-8gbvx8 ui-18vtn5a ui-6ikm8r ui-10wlt62 ui-13a6bvl ui-dj266r"
        }
      }, t[6] = h) : h = t[6], o = h[!!s << 0];
      let p;
      t[7] !== i || t[8] !== s ? (p = g => {
        const {
            definition: f,
            value: v
          } = g,
          b = Emf(f, v);
        return b === null || b.length === 0 ? null : I_e("span", {
          "data-project-card-property": f.id,
          ...{
            0: {
              className: "ui-3nfvp2 ui-193iq5w ui-1a02dak ui-6s0dn4 ui-11twubx ui-4b2ntj ui-eaf4i8"
            },
            1: {
              className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-4b2ntj ui-18qnofl ui-s83m0k ui-euugli ui-ozqiw3 ui-6ikm8r ui-10wlt62 ui-uxw1ft"
            }
          }[!!s << 0],
          children: [xR($s, {
            as: "span",
            size: "xs",
            "data-sr-only": !0,
            className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-uxw1ft",
            children: `${f.name}: `
          }), xR($s, {
            as: "span",
            size: "xs",
            "data-project-card-property-value": !0,
            ...{
              0: {},
              1: {
                className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft"
              }
            }[!!s << 0],
            children: b
          })]
        }, `${i.id}-${f.id}`);
      }, t[7] = i, t[8] = s, t[9] = p) : p = t[9], a = u.map(p);
    }
    t[0] = n, t[1] = i, t[2] = s, t[3] = o, t[4] = a, t[5] = c;
  } else o = t[3], a = t[4], c = t[5];
  if (c !== Symbol.for("react.early_return_sentinel")) return c;
  let l;
  return t[10] !== o || t[11] !== a ? (l = xR("span", {
    ...o,
    children: a
  }), t[10] = o, t[11] = a, t[12] = l) : l = t[12], l;
}
function Z7f(e) {
  const t = oNs(5),
    {
      card: n,
      onLinkClick: i
    } = e;
  let r;
  t[0] !== n ? (r = bmf(n), t[0] = n, t[1] = r) : r = t[1];
  const s = r;
  if (s === null) return null;
  let o;
  return t[2] !== s || t[3] !== i ? (o = xR("div", {
    className: "ui-1edz59j ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-178xt8z ui-13fuv20 ui-1aeic0j ui-4b2ntj",
    children: xR(nB, {
      size: "sm",
      onLinkClick: i,
      children: s
    })
  }), t[2] = s, t[3] = i, t[4] = o) : o = t[4], o;
}
var QZl,
  JZl,
  zse,
  eQl = W({
    "KanbanCard.js"() {
      "use strict";

      I(), Ac(), ODe(), HCs(), GCs(), Qbs(), hDi(), UCs(), y6f(), nIl(), QLs(), sNs(), xX(), mw(), C2(), ip(), QZl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, JZl = 512, zse = {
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
import { jsxs as Q7f, jsx as wyt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as tQl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as J7f } from "./react-runtime/react/esm-index-production.js";
function e$f(e) {
  const t = tQl(13),
    {
      groupPropertyId: n,
      groupValue: i,
      groupLabel: r,
      activeEditor: s,
      onCreateTask: o,
      onNewTaskEditorOpen: a,
      onNewTaskEditorClose: c,
      onNewTaskDraftChange: l
    } = e;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-h8yej3 ui-1e4uaio ui-1n2onr6 ui-euugli ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-1gnnqk1 ui-1okb17s ui-g3p6pi ui-6tor67 ui-cq4si4"
    },
    1: {
      className: "ui-h8yej3 ui-1e4uaio ui-1n2onr6 ui-euugli ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-1gnnqk1 ui-1okb17s ui-g3p6pi ui-6tor67 ui-jbqb8w ui-1sjiwpj ui-l7u3ym"
    }
  }, t[0] = u) : u = t[0];
  const h = u[(s === void 0) << 0];
  let p;
  t[1] !== s || t[2] !== r || t[3] !== n || t[4] !== i || t[5] !== o || t[6] !== l || t[7] !== c || t[8] !== a ? (p = s === void 0 ? Q7f("button", {
    type: "button",
    onClick: a,
    className: "ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-pkkfsy ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e ui-c342km ui-jbqb8w ui-1heor9g ui-1ypdohk ui-dpxx8g",
    children: [wyt("span", {
      className: "ui-3nfvp2 ui-ncpac4 ui-1d74i34 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1lbmi28",
      children: wyt(ki, {
        name: "plus",
        size: "xs",
        "aria-hidden": !0
      })
    }), wyt($s, {
      size: "md",
      children: "New Task"
    })]
  }) : wyt(t$f, {
    groupPropertyId: n,
    groupValue: i,
    groupLabel: r,
    draft: s.draft,
    onDraftChange: l,
    onCreateTask: o,
    onClose: c
  }, s.key), t[1] = s, t[2] = r, t[3] = n, t[4] = i, t[5] = o, t[6] = l, t[7] = c, t[8] = a, t[9] = p) : p = t[9];
  let g;
  return t[10] !== h || t[11] !== p ? (g = wyt("div", {
    ...h,
    children: p
  }), t[10] = h, t[11] = p, t[12] = g) : g = t[12], g;
}
function t$f(e) {
  const t = tQl(19),
    {
      groupPropertyId: n,
      groupValue: i,
      groupLabel: r,
      draft: s,
      onDraftChange: o,
      onCreateTask: a,
      onClose: c
    } = e,
    l = J7f(!1);
  let u;
  t[0] !== s || t[1] !== n || t[2] !== i || t[3] !== a ? (u = () => {
    const E = s.trim();
    return E ? a({
      title: E,
      properties: {
        [n]: i
      }
    }) ? "accepted" : "rejected" : "empty";
  }, t[0] = s, t[1] = n, t[2] = i, t[3] = a, t[4] = u) : u = t[4];
  const h = u;
  let p;
  t[5] !== h || t[6] !== c ? (p = E => {
    if (E.key === "Enter") {
      E.preventDefault(), h() === "accepted" && (l.current = !0, c());
      return;
    }
    E.key === "Escape" && (E.preventDefault(), l.current = !0, c());
  }, t[5] = h, t[6] = c, t[7] = p) : p = t[7];
  const g = p;
  let f;
  t[8] !== h || t[9] !== c ? (f = E => {
    l.current || h() !== "rejected" && c();
  }, t[8] = h, t[9] = c, t[10] = f) : f = t[10];
  const v = f,
    b = `New task in ${r}`;
  let y;
  t[11] !== o ? (y = E => o(E.target.value), t[11] = o, t[12] = y) : y = t[12];
  let w;
  return t[13] !== s || t[14] !== v || t[15] !== g || t[16] !== b || t[17] !== y ? (w = wyt("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-6ikm8r ui-10wlt62 ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e",
    children: wyt("input", {
      autoFocus: !0,
      "aria-label": b,
      type: "text",
      value: s,
      placeholder: "Task title",
      onBlur: v,
      onChange: y,
      onKeyDown: g,
      className: "ui-h8yej3 ui-euugli ui-rar8zy ui-9f619 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-c342km ui-1t137rt ui-jbqb8w ui-1heor9g ui-jb2p0i ui-11wthnw ui-1ja60sm ui-1bh5w5"
    })
  }), t[13] = s, t[14] = v, t[15] = g, t[16] = b, t[17] = y, t[18] = w) : w = t[18], w;
}
var n$f = W({
  "NewTaskSlot.js"() {
    "use strict";

    I(), ip(), mw();
  }
});
import { useRef as X4e, useState as nQl, useCallback as cNs, useEffect as iQl } from "./react-runtime/react/esm-index-production.js";
function lNs(e, t) {
  if (!t?.length || !e.dataTransfer) return !1;
  for (const n of e.dataTransfer.types) for (const i of t) if (n.toLowerCase() === i.toLowerCase()) return !0;
  return !1;
}
function i$f(e, t) {
  const n = e.relatedTarget;
  if (n !== null && t.contains(n)) return !1;
  const i = t.defaultView;
  return i ? e.clientX <= 0 || e.clientY <= 0 || e.clientX >= i.innerWidth || e.clientY >= i.innerHeight : !0;
}
function rQl(e) {
  const {
      accept: t,
      disabled: n = !1,
      acceptData: i,
      acceptNativeTypes: r,
      onDragEnter: s,
      onDragOver: o,
      onDragLeave: a,
      onDrop: c
    } = e,
    l = X4e(null),
    u = X4e(null),
    h = X4e(0),
    p = X4e(null),
    [g, f] = nQl(!1),
    [v, b] = nQl(!1),
    y = X4e(g);
  y.current = g;
  const w = cNs(() => {
      h.current = 0, f(!1), b(!1);
    }, []),
    E = cNs(() => {
      p.current !== null && (cancelAnimationFrame(p.current), p.current = null);
    }, []);
  iQl(() => {
    if (!g) return;
    const O = u.current?.ownerDocument ?? document,
      F = () => {
        E(), w();
      };
    return O.addEventListener("mousemove", F, !0), () => {
      O.removeEventListener("mousemove", F, !0);
    };
  }, [g, E, w]);
  const x = X4e({
    onDragEnter: s,
    onDragOver: o,
    onDragLeave: a,
    onDrop: c
  });
  x.current = {
    onDragEnter: s,
    onDragOver: o,
    onDragLeave: a,
    onDrop: c
  };
  const A = X4e(r);
  A.current = r;
  const M = X4e(Array.isArray(t) ? t : [t]);
  M.current = Array.isArray(t) ? t : [t];
  const D = X4e(i);
  D.current = i;
  const L = cNs(O => {
    if (u.current = O, l.current && (l.current(), l.current = null), h.current = 0, O !== null && (f(!1), b(!1)), !O || n) return;
    const F = wde.getInstance(),
      H = () => {
        if (n) return null;
        const Q = F.getValidatedData(M.current);
        return Q && (D.current?.(Q) ?? !0) ? Q : null;
      },
      B = Q => {
        if (h.current++, h.current === 1) {
          f(!0);
          const te = H();
          b(te !== null || !n && lNs(Q, A.current)), x.current.onDragEnter?.(Q, te);
        }
      },
      G = Q => {
        h.current = Math.max(0, h.current - 1), h.current === 0 && (E(), w(), x.current.onDragLeave?.(Q));
      },
      j = Q => {
        const te = H(),
          ee = te !== null,
          ne = !ee && !n && lNs(Q, A.current);
        (ee || ne) && (Q.preventDefault(), Q.dataTransfer && (Q.dataTransfer.dropEffect = ee ? "move" : "copy"), h.current === 0 && (h.current = 1, f(!0), b(!0), x.current.onDragEnter?.(Q, te)), x.current.onDragOver && p.current === null && (p.current = requestAnimationFrame(() => {
          p.current = null, x.current.onDragOver?.(Q, te);
        })));
      },
      q = Q => {
        Q.preventDefault(), E(), w();
        const te = H();
        if (te) {
          const {
            onDrop: ee
          } = x.current;
          ee && (ee(Q, te), Q.stopPropagation());
        } else if (lNs(Q, A.current)) {
          const {
            onDrop: ee
          } = x.current;
          ee && (ee(Q, null), Q.stopPropagation());
        }
      };
    O.addEventListener("dragenter", B), O.addEventListener("dragleave", G), O.addEventListener("dragover", j), O.addEventListener("drop", q);
    const z = O.ownerDocument,
      Y = () => {
        (h.current !== 0 || y.current) && (E(), w());
      },
      Z = () => Y(),
      X = () => Y(),
      K = Q => {
        i$f(Q, z) && Y();
      };
    z.addEventListener("drop", Z, !0), z.addEventListener("dragend", X, !0), z.addEventListener("dragleave", K, !0), l.current = () => {
      O.removeEventListener("dragenter", B), O.removeEventListener("dragleave", G), O.removeEventListener("dragover", j), O.removeEventListener("drop", q), z.removeEventListener("drop", Z, !0), z.removeEventListener("dragend", X, !0), z.removeEventListener("dragleave", K, !0), p.current !== null && (cancelAnimationFrame(p.current), p.current = null);
    };
  }, [n, w, E]);
  return iQl(() => () => {
    l.current && (l.current(), l.current = null);
  }, []), {
    ref: L,
    isOver: g,
    canDrop: v,
    isDropBlocked: g && !v
  };
}