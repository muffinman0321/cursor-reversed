function tqv(t) {
  const e = JLs(105),
    {
      element: n,
      snapshot: i,
      committed: r,
      managerRef: s,
      handoffRef: o,
      onStagedChange: a,
      isShown: l,
      onBack: c,
      onSubmit: u,
      submitAction: d,
      onSendImmediatelyChange: h,
      onRectChange: p
    } = t,
    f = r === void 0 ? sqv : r,
    g = naC(ZLs),
    _ = OGv(),
    b = _ ? "Anchor inspector to element" : "Pin inspector to corner",
    [y, S] = z2t(""),
    [k, w] = z2t(!1),
    T = Pdt(null),
    [I, A] = z2t(null),
    P = Pdt({
      scrubbing: !1,
      editingRows: new Set()
    }),
    M = Pdt(null),
    [N, O] = z2t(null),
    U = Pdt(null),
    j = Pdt(null),
    $ = Pdt(null),
    H = function (Ai) {
      !Ai || Ai.width === 0 && Ai.height === 0 || ($.current ? $.current.rect = Ai : p?.(Ai));
    },
    {
      edits: W,
      baseline: z,
      canReset: K,
      isDirty: G,
      isPropertyEdited: Y,
      edit: Q,
      disable: X,
      enable: ee,
      resetProperty: te,
      resetAll: ie,
      submitIfDirty: re
    } = QoC({
      uid: n.uniqueId,
      snapshot: i,
      committed: f,
      managerRef: s,
      handoffRef: o,
      onStagedChange: a,
      onPreviewRect: H,
      onSubmit: u
    });
  let se, oe;
  e[0] !== k ? (se = () => {
    const hi = U.current,
      Ai = hi?.ownerDocument.defaultView;
    if (!k || !hi || !Ai) return;
    const Ci = un => {
      (!(un.target instanceof Node) || !hi.contains(un.target)) && w(!1);
    };
    return Ai.addEventListener("focusin", Ci, !0), () => Ai.removeEventListener("focusin", Ci, !0);
  }, oe = [k], e[0] = k, e[1] = se, e[2] = oe) : (se = e[1], oe = e[2]), ZGv(se, oe);
  let le;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (le = hi => {
    U.current = hi, hi?.focus();
    const Ai = j.current;
    if (!hi || !Ai) return;
    j.current = null;
    const Ci = new ResizeObserver(() => {
      Ci.disconnect(), NGv(hi, Ai);
    });
    Ci.observe(hi);
  }, e[3] = le) : le = e[3];
  const ce = le;
  let ae;
  e[4] !== re ? (ae = function (Ai) {
    const Ci = Ai.target;
    Ai.key !== "Enter" || Ai.shiftKey || Ai.altKey || Ai.metaKey || Ai.ctrlKey || Ai.nativeEvent.isComposing || !Vc(Ci) || !Ai.currentTarget.contains(Ci) || Ci.closest("button, [data-design-css-filter]") !== null || (Ai.preventDefault(), Ai.stopPropagation(), nqv(Ci) ? Ai.currentTarget.focus() : re());
  }, e[4] = re, e[5] = ae) : ae = e[5];
  const de = ae;
  let ue;
  e[6] !== re ? (ue = function (Ai) {
    const Ci = vr ? Ai.metaKey && !Ai.ctrlKey : Ai.ctrlKey && !Ai.metaKey;
    Ai.key !== "Enter" || !Ci || Ai.shiftKey || Ai.altKey || Ai.nativeEvent.isComposing || (Ai.preventDefault(), re());
  }, e[6] = re, e[7] = ue) : ue = e[7];
  const pe = ue,
    me = function (Ai) {
      const Ci = P.current,
        un = Ci.scrubbing || Ci.editingRows.size > 0;
      Ai(Ci);
      const Ln = Ci.scrubbing || Ci.editingRows.size > 0;
      !un && Ln ? A(G) : un && !Ln && A(null);
    };
  let fe;
  e[8] !== y ? (fe = function (Ai) {
    Ai ? y || O(M.current?.getBoundingClientRect().height ?? null) : O(null), S(Ai);
  }, e[8] = y, e[9] = fe) : fe = e[9];
  const be = fe,
    ge = function () {
      const Ai = $.current?.rect;
      $.current = null, me(aaC), Ai && p?.(Ai);
    },
    _e = (hi, Ai) => ({
      onPointerDown: Ci => {
        Ci.button !== 0 || Ci.currentTarget === Ci.currentTarget.ownerDocument.activeElement || (Ci.currentTarget.setPointerCapture(Ci.pointerId), $.current = {
          property: hi,
          valueAt: Ai,
          x: Ci.clientX,
          moved: !1
        }, me(oaC));
      },
      onPointerMove: Ci => {
        const un = $.current;
        if (!un) return;
        if ((Ci.buttons & 1) === 0) {
          ge();
          return;
        }
        if (!un.moved) {
          if (Math.abs(Ci.clientX - un.x) < FZt) return;
          un.moved = !0, un.x = Ci.clientX, U.current?.focus();
          return;
        }
        const Ln = Math.round(Ci.clientX - un.x) * (Ci.shiftKey ? 10 : 1),
          Jn = un.valueAt(Ln);
        Jn !== null && Q(un.property, Jn);
      },
      onPointerUp: ge,
      onPointerCancel: ge
    });
  if (!l) return null;
  const Ee = I ?? G,
    ye = aqv[d],
    Te = {
      ...z
    };
  for (const [hi, Ai] of W) Ai && (Te[hi] = Ai);
  const Ce = y.trim().toLowerCase(),
    De = _uc.filter(hi => hoC(hi, {
      rendersText: i.rendersText,
      values: Te
    }) && hi.name.includes(Ce));
  let Re;
  e[10] !== _ ? (Re = Ma(gee.surface, hx.card, !_ && hx.cardAnchored), e[10] = _, e[11] = Re) : Re = e[11];
  const Me = "CSS properties",
    Fe = k ? "Enter" : void 0;
  let we, $e;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (we = hi => {
    hi.currentTarget.contains(hi.relatedTarget) || w(!1);
  }, $e = () => w(!0), e[12] = we, e[13] = $e) : (we = e[12], $e = e[13]);
  const Le = "group",
    qe = -1,
    Ue = _ ? "" : void 0;
  let Pe;
  e[14] !== _ ? (Pe = Ma(gee.bar, hx.barEnd, _ && hx.handle), e[14] = _, e[15] = Pe) : Pe = e[15];
  let Oe;
  e[16] !== be || e[17] !== c ? (Oe = Lw(co, {
    "aria-label": "Back to annotation",
    icon: "arrow-left",
    iconSize: 14,
    onClick: () => {
      be(""), c();
    }
  }), e[16] = be, e[17] = c, e[18] = Oe) : Oe = e[18];
  let Je;
  e[19] !== n ? (Je = Lw(Ruc, {
    elements: [n]
  }), e[19] = n, e[20] = Je) : Je = e[20];
  let it;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (it = Lw("span", {
    className: "glass-1iyjqo2"
  }), e[21] = it) : it = e[21];
  let rt;
  e[22] !== K || e[23] !== _ || e[24] !== b || e[25] !== ie || e[26] !== g ? (rt = (K || g) && VBe("div", {
    ...Ma(gee.actions),
    children: [K && Lw(Cs, {
      content: Lw(to, {
        title: "Reset all CSS edits"
      }),
      children: Lw(co, {
        "aria-label": "Reset all CSS edits",
        icon: "arrow-cw",
        iconSize: 12,
        onClick: () => {
          ie(), U.current?.focus();
        }
      })
    }), g && Lw(Cs, {
      content: Lw(to, {
        title: b
      }),
      children: Lw(D_e, {
        "aria-label": b,
        icon: "pin",
        onPressedChange: hi => {
          O(null), j.current = U.current?.getBoundingClientRect() ?? null, Jen.update({
            docked: hi
          });
        },
        pressed: _,
        tone: "tertiary"
      })
    })]
  }), e[22] = K, e[23] = _, e[24] = b, e[25] = ie, e[26] = g, e[27] = rt) : rt = e[27];
  let Ke;
  e[28] !== Ue || e[29] !== Pe || e[30] !== Oe || e[31] !== Je || e[32] !== rt ? (Ke = VBe("div", {
    "data-design-css-dock-handle": Ue,
    ...Pe,
    children: [Oe, Je, it, rt]
  }), e[28] = Ue, e[29] = Pe, e[30] = Oe, e[31] = Je, e[32] = rt, e[33] = Ke) : Ke = e[33];
  let nt;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (nt = Lw("div", {
    ...Ma(gee.divider)
  }), e[34] = nt) : nt = e[34];
  const ze = saC,
    ct = "glass-78zum5 glass-dt5ytf glass-2lwn1j";
  let ht;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (ht = Ma(gee.bar, hx.barEnd), e[35] = ht) : ht = e[35];
  const xe = y ? "" : void 0;
  let lt;
  e[36] !== be ? (lt = hi => be(hi.target.value), e[36] = be, e[37] = lt) : lt = e[37];
  let He;
  e[38] !== be || e[39] !== y ? (He = hi => {
    hi.key === "Escape" && y && (hi.preventDefault(), hi.stopPropagation(), be(""));
  }, e[38] = be, e[39] = y, e[40] = He) : He = e[40];
  let Ne;
  e[41] !== y || e[42] !== xe || e[43] !== lt || e[44] !== He ? (Ne = Lw(ww, {
    ref: T,
    "aria-label": "Filter properties",
    "data-design-css-filter": "",
    "data-design-owns-escape": xe,
    inputGroupRootStyle: hx.filterGroup,
    onChange: lt,
    onKeyDown: He,
    placeholder: "Filter properties",
    rootStyle: hx.filterInput,
    startIcon: "magnifying-glass",
    value: y,
    variant: "unfilled"
  }), e[41] = y, e[42] = xe, e[43] = lt, e[44] = He, e[45] = Ne) : Ne = e[45];
  let tt;
  e[46] !== be || e[47] !== y ? (tt = y && Lw(co, {
    "aria-label": "Clear filter",
    icon: "x",
    iconSize: 10,
    onClick: () => {
      be(""), T.current?.focus();
    },
    size: "xs",
    variant: "text"
  }), e[46] = be, e[47] = y, e[48] = tt) : tt = e[48];
  let ot;
  e[49] !== Ne || e[50] !== tt ? (ot = VBe("div", {
    ...ht,
    children: [Ne, tt]
  }), e[49] = Ne, e[50] = tt, e[51] = ot) : ot = e[51];
  let gt;
  e[52] === Symbol.for("react.memo_cache_sentinel") ? (gt = Lw("div", {
    ...Ma(gee.divider)
  }), e[52] = gt) : gt = e[52];
  let pt;
  e[53] !== N ? (pt = Ma(gee.rows, hx.rows, N !== null && hx.rowsHeld(N)), e[53] = N, e[54] = pt) : pt = e[54];
  const mt = De.length === 0 && Lw("div", {
      ...Ma(gee.bar, hx.empty),
      children: "No matching properties"
    }),
    bt = De.map((hi, Ai) => {
      const {
        name: Ci
      } = hi;
      return VBe(taC, {
        children: [Ai > 0 && De[Ai - 1].group !== hi.group && Lw("div", {
          "aria-hidden": !0,
          ...Ma(gee.divider, gee.insetDivider)
        }), Lw(laC, {
          isAuthored: i.authored.includes(Ci) || f.has(Ci),
          isDisabled: W.get(Ci) === null,
          isEdited: Y(Ci),
          onEdit: un => Q(Ci, un),
          onEnabledChange: un => un ? ee(Ci) : X(Ci),
          onHoldFooter: un => me(Ln => {
            un ? Ln.editingRows.add(Ci) : Ln.editingRows.delete(Ci);
          }),
          onReset: () => te(Ci),
          property: hi,
          scrubber: _e,
          value: W.get(Ci) ?? z[Ci],
          variables: i.variables
        })]
      }, Ci);
    });
  let It;
  e[55] !== pt || e[56] !== mt || e[57] !== bt ? (It = VBe("div", {
    ref: M,
    ...pt,
    children: [mt, bt]
  }), e[55] = pt, e[56] = mt, e[57] = bt, e[58] = It) : It = e[58];
  let Et;
  e[59] !== ze || e[60] !== ot || e[61] !== gt || e[62] !== It ? (Et = VBe("div", {
    onPointerDown: ze,
    className: ct,
    children: [ot, gt, It]
  }), e[59] = ze, e[60] = ot, e[61] = gt, e[62] = It, e[63] = Et) : Et = e[63];
  const Tt = !Ee;
  let Gt;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Gt = {
    0: {
      className: "glass-rvj5dj glass-2lah0s glass-ihq33y glass-g01cxk glass-1erjwpq glass-1bqoo3p glass-12w9bfk glass-4ognrn"
    },
    1: {
      className: "glass-rvj5dj glass-2lah0s glass-1erjwpq glass-1bqoo3p glass-12w9bfk glass-4ognrn glass-1tu4anv glass-1hc1fzr"
    }
  }, e[64] = Gt) : Gt = e[64];
  const jt = Gt[!!Ee << 0];
  let Ft, Wt;
  e[65] === Symbol.for("react.memo_cache_sentinel") ? (Ft = Lw("div", {
    ...Ma(gee.divider)
  }), Wt = Ma(gee.bar, hx.barEnd), e[65] = Ft, e[66] = Wt) : (Ft = e[65], Wt = e[66]);
  const nn = d === "send-note";
  let tn;
  e[67] !== h || e[68] !== nn ? (tn = Lw(Suc, {
    onSendImmediatelyChange: h,
    sendImmediately: nn
  }), e[67] = h, e[68] = nn, e[69] = tn) : tn = e[69];
  let gn;
  e[70] === Symbol.for("react.memo_cache_sentinel") ? (gn = Lw("span", {
    className: "glass-1iyjqo2"
  }), e[70] = gn) : gn = e[70];
  let Tn;
  e[71] !== ye ? (Tn = Lw(to, {
    shortcut: "Enter",
    title: ye
  }), e[71] = ye, e[72] = Tn) : Tn = e[72];
  let In;
  e[73] !== d ? (In = Lw(vnv, {
    action: d
  }), e[73] = d, e[74] = In) : In = e[74];
  let en;
  e[75] !== re || e[76] !== ye || e[77] !== In ? (en = Lw(co, {
    "aria-label": ye,
    icon: In,
    onClick: re,
    rounded: !0,
    tone: "monochrome",
    variant: "primary"
  }), e[75] = re, e[76] = ye, e[77] = In, e[78] = en) : en = e[78];
  let wn;
  e[79] !== Tn || e[80] !== en ? (wn = Lw(Cs, {
    content: Tn,
    children: en
  }), e[79] = Tn, e[80] = en, e[81] = wn) : wn = e[81];
  let fn;
  e[82] !== tn || e[83] !== wn ? (fn = VBe("div", {
    className: "glass-2lwn1j glass-b3r6kr",
    children: [Ft, VBe("div", {
      ...Wt,
      children: [tn, gn, wn]
    })]
  }), e[82] = tn, e[83] = wn, e[84] = fn) : fn = e[84];
  let xn;
  e[85] !== Tt || e[86] !== jt || e[87] !== fn ? (xn = Lw("div", {
    inert: Tt,
    ...jt,
    children: fn
  }), e[85] = Tt, e[86] = jt, e[87] = fn, e[88] = xn) : xn = e[88];
  let di;
  e[89] !== ce || e[90] !== pe || e[91] !== de || e[92] !== Fe || e[93] !== we || e[94] !== $e || e[95] !== Ke || e[96] !== nt || e[97] !== Et || e[98] !== xn || e[99] !== Re ? (di = VBe("div", {
    ...Re,
    "aria-label": Me,
    "data-block-global-shortcuts": Fe,
    onBlur: we,
    onFocus: $e,
    onKeyDown: pe,
    onKeyDownCapture: de,
    ref: ce,
    role: Le,
    tabIndex: qe,
    children: [Ke, nt, Et, xn]
  }), e[89] = ce, e[90] = pe, e[91] = de, e[92] = Fe, e[93] = we, e[94] = $e, e[95] = Ke, e[96] = nt, e[97] = Et, e[98] = xn, e[99] = Re, e[100] = di) : di = e[100];
  const Vn = di;
  let Ti;
  return e[101] !== Vn || e[102] !== _ || e[103] !== g ? (Ti = _ && g ? Lw(qoC, {
    surface: g,
    children: Vn
  }) : Vn, e[101] = Vn, e[102] = _, e[103] = g, e[104] = Ti) : Ti = e[104], Ti;
}
function saC(t) {
  return t.stopPropagation();
}
function oaC(t) {
  t.scrubbing = !0;
}
function aaC(t) {
  t.scrubbing = !1;
}
function laC(t) {
  const e = JLs(139),
    {
      property: n,
      value: i,
      isEdited: r,
      isDisabled: s,
      isAuthored: o,
      scrubber: a,
      onEdit: l,
      onEnabledChange: c,
      onHoldFooter: u,
      onReset: d,
      variables: h
    } = t,
    {
      name: p,
      box: f
    } = n,
    g = poC(n, h),
    [_, b] = z2t(null),
    [y, S] = z2t(!1),
    [k, w] = z2t(!1),
    T = Pdt(!1),
    I = Pdt(null);
  let A;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = function () {
    const qe = I.current;
    qe?.view.clearTimeout(qe.id), I.current = null;
  }, e[0] = A) : A = e[0];
  const P = A;
  let M;
  e[1] !== u ? (M = function (qe) {
    T.current !== qe && (T.current = qe, u(qe));
  }, e[1] = u, e[2] = M) : M = e[2];
  const N = M;
  let O;
  e[3] !== N ? (O = () => {
    P(), N(!1);
  }, e[3] = N, e[4] = O) : O = e[4];
  const U = iaC(O);
  let j;
  e[5] !== U ? (j = () => () => U(), e[5] = U, e[6] = j) : j = e[6];
  let $;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? ($ = [], e[7] = $) : $ = e[7], ZGv(j, $);
  let H;
  e[8] !== l ? (H = function (qe) {
    S(!0), l(qe);
  }, e[8] = l, e[9] = H) : H = e[9];
  const W = H;
  let z, K;
  e[10] !== o || e[11] !== s || e[12] !== r ? (z = raC({
    isDisabled: s,
    isEdited: r,
    isAuthored: o
  }), K = JGv(z), e[10] = o, e[11] = s, e[12] = r, e[13] = z, e[14] = K) : (z = e[13], K = e[14]);
  const G = K,
    Y = !r && !o;
  let Q;
  e[15] !== y || e[16] !== Y || e[17] !== n || e[18] !== i ? (Q = !y && Y && doC(n, i), e[15] = y, e[16] = Y, e[17] = n, e[18] = i, e[19] = Q) : Q = e[19];
  const X = Q,
    ee = X ? "" : i;
  let te;
  e[20] !== n ? (te = aGv(n), e[20] = n, e[21] = te) : te = e[21];
  const ie = te;
  let re, se, oe, le, ce, ae, de;
  if (e[22] !== f || e[23] !== W || e[24] !== _ || e[25] !== G || e[26] !== ie || e[27] !== X || e[28] !== s || e[29] !== p || e[30] !== n || e[31] !== a || e[32] !== ee || e[33] !== z || e[34] !== i || e[35] !== h) {
    const Le = ie ? moC(i, h) : "",
      qe = X ? "" : Le,
      Ue = ie && _ === null ? _Si(Le) : null,
      Pe = Ue !== null && X ? _Si(q2e(Le)) : Ue;
    let Oe;
    e[43] !== s || e[44] !== n || e[45] !== i ? (Oe = !s && t7i(i, 0, n) !== null, e[43] = s, e[44] = n, e[45] = i, e[46] = Oe) : Oe = e[46], re = Oe;
    let Je;
    e[47] !== re || e[48] !== p || e[49] !== n || e[50] !== a || e[51] !== i ? (Je = re ? a(p, Ke => t7i(i, Ke, n)) : void 0, e[47] = re, e[48] = p, e[49] = n, e[50] = a, e[51] = i, e[52] = Je) : Je = e[52], ce = Je, de = z === "edited" ? hx.edited : !G && hx.muted;
    let it, rt;
    if (e[53] !== f || e[54] !== _ || e[55] !== X || e[56] !== s || e[57] !== i ? (it = f && !s && !X ? CoC(i) : null, rt = it && (_ ?? ToC(it)), e[53] = f, e[54] = _, e[55] = X, e[56] = s, e[57] = i, e[58] = it, e[59] = rt) : (it = e[58], rt = e[59]), ae = rt, oe = ae === 4 && hx.firstLine, le = ae === 4 && hx.firstLineButton, it && ae !== null && ae > 1) {
      let Ke;
      e[60] !== ae ? (Ke = ct => b(ct ? ae : null), e[60] = ae, e[61] = Ke) : Ke = e[61];
      const nt = ae === 2 ? 2 : 4;
      let ze;
      e[62] !== W || e[63] !== n || e[64] !== a || e[65] !== it || e[66] !== Ke || e[67] !== nt || e[68] !== de ? (ze = Lw(haC, {
        onEdit: W,
        onHoldChange: Ke,
        property: n,
        scrubber: a,
        shape: nt,
        sides: it,
        tone: de
      }), e[62] = W, e[63] = n, e[64] = a, e[65] = it, e[66] = Ke, e[67] = nt, e[68] = de, e[69] = ze) : ze = e[69], se = ze;
    } else if (Pe !== null) {
      let Ke;
      e[70] !== de ? (Ke = [hx.chipText, de], e[70] = de, e[71] = Ke) : Ke = e[71], se = Lw("div", {
        "data-design-css-field": "",
        className: "glass-2lah0s glass-ygnafs",
        children: Lw(PTn.PadInput, {
          "aria-label": p,
          disabled: s,
          format: Pe,
          inputGroupRootStyle: hx.chip,
          onChange: W,
          placeholder: Muc,
          rootStyle: Ke,
          size: "md",
          value: qe,
          variant: "default"
        })
      });
    } else {
      const Ke = ie && Lw(Fu.Span, {
        children: Lw("span", {
          "aria-hidden": !0,
          ...Ma(hx.swatch, hx.swatchFill(qe))
        })
      });
      let nt;
      e[72] === Symbol.for("react.memo_cache_sentinel") ? (nt = () => b(null), e[72] = nt) : nt = e[72];
      let ze;
      e[73] !== W ? (ze = tt => W(tt.target.value), e[73] = W, e[74] = ze) : ze = e[74];
      let ct;
      e[75] === Symbol.for("react.memo_cache_sentinel") ? (ct = () => b(1), e[75] = ct) : ct = e[75];
      let ht;
      e[76] !== W || e[77] !== n || e[78] !== ee || e[79] !== i ? (ht = tt => {
        const ot = eqv(tt, SoC(i) ? i : ee, n);
        ot !== null && W(ot);
      }, e[76] = W, e[77] = n, e[78] = ee, e[79] = i, e[80] = ht) : ht = e[80];
      const xe = re && hx.fieldScrubbable;
      let lt;
      e[81] !== xe || e[82] !== de ? (lt = [hx.chipText, de, xe], e[81] = xe, e[82] = de, e[83] = lt) : lt = e[83];
      let He;
      e[84] !== p || e[85] !== ce || e[86] !== ee || e[87] !== ze || e[88] !== ht || e[89] !== lt ? (He = Lw(Fu.Input, {
        "aria-label": p,
        onBlur: nt,
        onChange: ze,
        onFocus: ct,
        onKeyDown: ht,
        ...ce,
        placeholder: Muc,
        rootStyle: lt,
        value: ee
      }), e[84] = p, e[85] = ce, e[86] = ee, e[87] = ze, e[88] = ht, e[89] = lt, e[90] = He) : He = e[90];
      let Ne;
      e[91] !== s || e[92] !== Ke || e[93] !== He ? (Ne = VBe(Fu.Root, {
        disabled: s,
        rootStyle: hx.chip,
        size: "md",
        variant: "default",
        children: [Ke, He]
      }), e[91] = s, e[92] = Ke, e[93] = He, e[94] = Ne) : Ne = e[94], se = Ne;
    }
    e[22] = f, e[23] = W, e[24] = _, e[25] = G, e[26] = ie, e[27] = X, e[28] = s, e[29] = p, e[30] = n, e[31] = a, e[32] = ee, e[33] = z, e[34] = i, e[35] = h, e[36] = re, e[37] = se, e[38] = oe, e[39] = le, e[40] = ce, e[41] = ae, e[42] = de;
  } else re = e[36], se = e[37], oe = e[38], le = e[39], ce = e[40], ae = e[41], de = e[42];
  let ue;
  e[95] !== ae || e[96] !== z ? (ue = Ma(gee.row, hx.row, ae === 4 && hx.rowTwoLine, z === "edited" && hx.rowEdited), e[95] = ae, e[96] = z, e[97] = ue) : ue = e[97];
  let pe, me;
  e[98] !== N ? (pe = Le => {
    const qe = Le.relatedTarget;
    Le.currentTarget.contains(qe) || S(!1), P();
    const Ue = Qr(Le.currentTarget);
    I.current = {
      view: Ue,
      id: Ue.setTimeout(() => N(!1))
    };
  }, me = Le => {
    const {
      currentTarget: qe,
      target: Ue,
      relatedTarget: Pe
    } = Le;
    P();
    const Oe = Vc(Ue) && (!qe.contains(Ue) || nqv(Ue));
    !Oe && Vc(Ue) && Ue.closest("[data-design-css-presets]") !== null && Puc(qe, Pe) || N(Oe);
  }, e[98] = N, e[99] = pe, e[100] = me) : (pe = e[99], me = e[100]);
  let fe, be;
  e[101] === Symbol.for("react.memo_cache_sentinel") ? (fe = Le => {
    Puc(Le.currentTarget, Le.relatedTarget) || w(!1);
  }, be = Le => w(Puc(Le.currentTarget, Le.target)), e[101] = fe, e[102] = be) : (fe = e[101], be = e[102]);
  const ge = ae === 4;
  let _e;
  e[103] !== k || e[104] !== Y || e[105] !== p || e[106] !== c || e[107] !== z || e[108] !== ge ? (_e = Lw(daC, {
    disabled: Y,
    isRowHovered: k,
    isFirstLine: ge,
    name: p,
    onEnabledChange: c,
    status: z
  }), e[103] = k, e[104] = Y, e[105] = p, e[106] = c, e[107] = z, e[108] = ge, e[109] = _e) : _e = e[109];
  let Ee;
  e[110] !== re || e[111] !== oe || e[112] !== de ? (Ee = Ma(hx.name, de, re && hx.scrubbable, oe), e[110] = re, e[111] = oe, e[112] = de, e[113] = Ee) : Ee = e[113];
  let ye;
  e[114] !== p || e[115] !== ce || e[116] !== Ee ? (ye = Lw("span", {
    ...Ee,
    title: p,
    ...ce,
    children: p
  }), e[114] = p, e[115] = ce, e[116] = Ee, e[117] = ye) : ye = e[117];
  const Te = `Reset ${p}`,
    Ce = !r;
  let De;
  e[118] !== d ? (De = () => {
    S(!1), d();
  }, e[118] = d, e[119] = De) : De = e[119];
  const Re = !r && hx.hidden;
  let Me;
  e[120] !== le || e[121] !== Re ? (Me = [hx.reset, Re, le], e[120] = le, e[121] = Re, e[122] = Me) : Me = e[122];
  let Fe;
  e[123] !== Te || e[124] !== Ce || e[125] !== De || e[126] !== Me ? (Fe = Lw(co, {
    "aria-label": Te,
    disabled: Ce,
    icon: "arrow-cw",
    iconSize: 12,
    onClick: De,
    rootStyle: Me,
    size: "xs",
    variant: "text"
  }), e[123] = Te, e[124] = Ce, e[125] = De, e[126] = Me, e[127] = Fe) : Fe = e[127];
  const we = g.length > 0 ? Lw(F1, {
    "aria-label": `${p} presets`,
    contentWidth: g.some(uaC) ? void 0 : iqv,
    disabled: s,
    onValueChange: Le => {
      Le !== null && W(Le);
    },
    options: g.map(caC),
    placement: "bottom-end",
    renderTrigger: Le => Lw(co, {
      ...Le,
      "data-design-css-presets": "",
      icon: "chevron-down",
      iconSize: 10,
      rootStyle: [hx.chevron, k && !s && hx.chevronRowHovered, le],
      size: "xs",
      variant: "text"
    }),
    value: g.some(Le => Le.value === ee) ? ee : null
  }) : Lw("span", {
    className: "glass-2lah0s glass-w4jnvo glass-165d6jo"
  });
  let $e;
  return e[128] !== se || e[129] !== ue || e[130] !== pe || e[131] !== me || e[132] !== fe || e[133] !== be || e[134] !== _e || e[135] !== ye || e[136] !== Fe || e[137] !== we ? ($e = VBe("div", {
    ...ue,
    onBlur: pe,
    onFocus: me,
    onPointerOut: fe,
    onPointerOver: be,
    children: [_e, ye, Fe, se, we]
  }), e[128] = se, e[129] = ue, e[130] = pe, e[131] = me, e[132] = fe, e[133] = be, e[134] = _e, e[135] = ye, e[136] = Fe, e[137] = we, e[138] = $e) : $e = e[138], $e;
}
function caC(t) {
  return {
    value: t.value,
    label: t.label,
    leading: t.swatch === void 0 ? void 0 : Lw("span", {
      "aria-hidden": !0,
      ...Ma(hx.swatch, hx.swatchFill(t.swatch))
    }),
    trailing: t.detail === void 0 ? void 0 : Lw("span", {
      className: "glass-4b2ntj glass-mpsg8l",
      children: t.detail
    })
  };
}
function uaC(t) {
  return t.kind === "variable";
}
function nqv(t) {
  return t.closest("input, [data-design-css-field]") !== null;
}
function Puc(t, e) {
  return (Vc(e) || Oyt(e)) && t.contains(e);
}
function daC(t) {
  const e = JLs(17),
    {
      name: n,
      status: i,
      disabled: r,
      isRowHovered: s,
      isFirstLine: o,
      onEnabledChange: a
    } = t;
  let l;
  e[0] !== i ? (l = JGv(i), e[0] = i, e[1] = l) : l = e[1];
  const c = l,
    u = oqv[i];
  let d;
  e[2] !== u ? (d = Lw(to, {
    title: u
  }), e[2] = u, e[3] = d) : d = e[3];
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "glass-78zum5 glass-2fvf9"
    },
    1: {
      className: "glass-78zum5 glass-2fvf9 glass-7r5mf7"
    }
  }, e[4] = h) : h = e[4];
  const p = h[!!o << 0],
    f = `Apply ${n}`,
    g = c && (i === "edited" || s) ? "primary" : "neutral";
  let _;
  e[5] !== c || e[6] !== r || e[7] !== a || e[8] !== f || e[9] !== g ? (_ = Lw(X3, {
    "aria-label": f,
    checked: c,
    disabled: r,
    onCheckedChange: a,
    variant: g
  }), e[5] = c, e[6] = r, e[7] = a, e[8] = f, e[9] = g, e[10] = _) : _ = e[10];
  let b;
  e[11] !== p || e[12] !== _ ? (b = Lw("span", {
    ...p,
    children: _
  }), e[11] = p, e[12] = _, e[13] = b) : b = e[13];
  let y;
  return e[14] !== d || e[15] !== b ? (y = Lw(Cs, {
    content: d,
    placement: "left",
    children: b
  }), e[14] = d, e[15] = b, e[16] = y) : y = e[16], y;
}
function haC(t) {
  const e = JLs(33),
    {
      property: n,
      sides: i,
      shape: r,
      tone: s,
      scrubber: o,
      onEdit: a,
      onHoldChange: l
    } = t;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    focused: !1,
    scrubbing: !1
  }, e[0] = c) : c = e[0];
  const u = Pdt(c),
    [d, h] = z2t(null);
  let p;
  e[1] !== l ? (p = function (P) {
    u.current = {
      ...u.current,
      ...P
    }, l(u.current.focused || u.current.scrubbing);
  }, e[1] = l, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] !== i ? (g = function (P, M) {
    const N = [...i];
    for (const O of P) N[O] = M;
    return EoC(N);
  }, e[3] = i, e[4] = g) : g = e[4];
  const _ = g;
  let b, y, S, k;
  e[5] !== f ? (b = A => {
    h(null);
    const P = A.relatedTarget;
    P instanceof Node && A.currentTarget.contains(P) || f({
      focused: !1
    });
  }, y = () => f({
    focused: !0
  }), S = () => f({
    scrubbing: !0
  }), k = () => f({
    scrubbing: !1
  }), e[5] = f, e[6] = b, e[7] = y, e[8] = S, e[9] = k) : (b = e[6], y = e[7], S = e[8], k = e[9]);
  const w = lqv[r];
  let T;
  if (e[10] !== d || e[11] !== a || e[12] !== n || e[13] !== o || e[14] !== i || e[15] !== w || e[16] !== s || e[17] !== _) {
    let A;
    e[19] !== d || e[20] !== a || e[21] !== n || e[22] !== o || e[23] !== i || e[24] !== s || e[25] !== _ ? (A = P => {
      const {
          label: M,
          sides: N
        } = P,
        O = i[N[0]],
        U = d?.label === M ? d.text : O,
        j = t7i(O, 0, n) !== null,
        $ = j ? o(n.name, H => {
          const W = t7i(O, H, n);
          return W === null ? null : _(N, W);
        }) : void 0;
      return Lw(ww, {
        "aria-label": `${n.name} ${M}`,
        inputGroupRootStyle: [hx.chip, hx.sideField],
        onChange: H => {
          const W = H.target.value;
          h({
            label: M,
            text: W
          }), rqv.test(W) && a(_(N, W));
        },
        onKeyDown: H => {
          const W = eqv(H, U, n);
          W !== null && (h(null), a(_(N, W)));
        },
        ...$,
        rootStyle: [hx.chipText, s, j && hx.fieldScrubbable],
        size: "md",
        title: `${M}: ${O}`,
        value: U,
        variant: "default"
      }, M);
    }, e[19] = d, e[20] = a, e[21] = n, e[22] = o, e[23] = i, e[24] = s, e[25] = _, e[26] = A) : A = e[26], T = w.map(A), e[10] = d, e[11] = a, e[12] = n, e[13] = o, e[14] = i, e[15] = w, e[16] = s, e[17] = _, e[18] = T;
  } else T = e[18];
  let I;
  return e[27] !== b || e[28] !== y || e[29] !== S || e[30] !== k || e[31] !== T ? (I = Lw("div", {
    onBlur: b,
    onFocus: y,
    onGotPointerCapture: S,
    onLostPointerCapture: k,
    className: "glass-2lah0s glass-rvj5dj glass-1o61qjw glass-1jnr06f glass-ygnafs",
    children: T
  }), e[27] = b, e[28] = y, e[29] = S, e[30] = k, e[31] = T, e[32] = I) : I = e[32], I;
}
var iqv,
  rqv,
  Muc,
  hx,
  sqv,
  oqv,
  aqv,
  lqv,
  cqv = L({
    "design-css-inspector.react.js"() {
      "use strict";

      E(), ice(), Rt(), nf(), qn(), Ri(), Rdt(), xdt(), r7i(), bnv(), Euc(), K5n(), eaC(), iqv = 120, rqv = /^[^\s()]+$/, Muc = "\u2013", hx = {
        card: {
          kI3sdo: "glass-1a2a7pz",
          $$css: !0
        },
        handle: {
          kkrTdU: "glass-1jm3nie",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        barEnd: {
          kwRFfy: "glass-196pc8s",
          $$css: !0
        },
        filterInput: {
          kzQI83: "glass-1iyjqo2",
          $$css: !0
        },
        filterGroup: {
          kOIVth: "glass-pkkfsy",
          $$css: !0
        },
        rows: {
          kAzted: "glass-2lwn1j",
          kORKVm: "glass-1odjw0f",
          $$css: !0
        },
        cardAnchored: {
          kskxy: "glass-1phlbz0",
          $$css: !0
        },
        rowsHeld: t => [{
          kCS8Yb: t != null ? "glass-1mz2wy7" : t,
          $$css: !0
        }, {
          "--x-flexBasis": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        empty: {
          kMwMTN: "glass-4b2ntj",
          kGuDYH: "glass-11wthnw",
          $$css: !0
        },
        row: {
          kOIVth: "glass-1jnr06f",
          kwRFfy: "glass-14vy60q",
          kWkggS: "glass-jbqb8w",
          $$css: !0
        },
        rowTwoLine: {
          kGNEyG: "glass-1cy8zhl",
          kZKoxP: "glass-t7dq6l",
          k8WAf4: "glass-f4egzd",
          $$css: !0
        },
        firstLine: {
          keoZOQ: "glass-7r5mf7",
          $$css: !0
        },
        firstLineButton: {
          keoZOQ: "glass-vijh9v",
          $$css: !0
        },
        rowEdited: {
          kWkggS: "glass-1ciwos8",
          $$css: !0
        },
        name: {
          kzQI83: "glass-1iyjqo2",
          k7Eaqz: "glass-euugli",
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          kMwMTN: "glass-19aaqeu",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-uy8w9f",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        edited: {
          kMwMTN: "glass-1wd3ewq",
          $$css: !0
        },
        muted: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        scrubbable: {
          kkrTdU: "glass-7eptgl",
          $$css: !0
        },
        fieldScrubbable: {
          kkrTdU: "glass-7eptgl glass-1dgv3om",
          $$css: !0
        },
        hidden: {
          k33iCy: "glass-lshs6z",
          $$css: !0
        },
        reset: {
          kzqmXN: "glass-w4jnvo",
          kZKoxP: "glass-1qx5ct2",
          kaIpWk: "glass-1e1y6u3",
          kMwMTN: "glass-1lbmi28 glass-v1b3dp",
          $$css: !0
        },
        chip: {
          kmuXW: "glass-2lah0s",
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-ygnafs",
          kZKoxP: "glass-17rw0jw",
          "--ui-input-group-padding-block": "glass-1we15r7",
          kZCmMZ: "glass-25sj25",
          kwRFfy: "glass-1icxu4v",
          kaIpWk: "glass-1043rbw",
          kSiTet: "glass-1hc1fzr",
          "--ui-input-group-stroke-rest": "glass-ja7v4d glass-1go7kgy",
          $$css: !0
        },
        sideField: {
          kzqmXN: "glass-14atkfc",
          k7Eaqz: "glass-euugli",
          kZCmMZ: "glass-135b78x",
          kwRFfy: "glass-11lfxj5",
          $$css: !0
        },
        chipText: {
          kMwMTN: "glass-19aaqeu",
          kMv6JI: "glass-mpsg8l",
          kGuDYH: "glass-y5h43f",
          kLWn49: "glass-121n80s",
          kcqcaj: "glass-ss6m8b",
          k9WMMc: "glass-1hr2gdg",
          kg5iWk: "glass-lyipyv",
          k8Qsv1: "glass-ltfok3",
          $$css: !0
        },
        swatch: {
          k1xSpc: "glass-1lliihq",
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-2s4hoy",
          kZKoxP: "glass-px1j5t",
          k71WvV: "glass-13hu3r4",
          kMzoRj: "glass-mkeg23",
          ksu8eU: "glass-1y0btm7",
          kVAM5u: "glass-13747pv",
          kaIpWk: "glass-1bl94mz",
          $$css: !0
        },
        swatchFill: t => [{
          kWkggS: t != null ? "glass-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }],
        chevron: {
          kzqmXN: "glass-w4jnvo",
          kZKoxP: "glass-1qx5ct2",
          keTefX: "glass-165d6jo",
          kMwMTN: "glass-1qh17o",
          $$css: !0
        },
        chevronRowHovered: {
          kMwMTN: "glass-1mh7f6w",
          $$css: !0
        }
      }, sqv = new Map(), oqv = {
        disabled: "Turned off in this note",
        edited: "Edited in this note",
        authored: "Set by the page's CSS or this note",
        computed: "Computed, not set by the page"
      }, aqv = {
        "add-to-stack": "Add CSS edits to stack",
        "save-note": "Save CSS edits",
        "send-note": "Send CSS edits"
      }, lqv = {
        2: [{
          label: "vertical",
          sides: [0, 2]
        }, {
          label: "horizontal",
          sides: [1, 3]
        }],
        4: [{
          label: "top",
          sides: [0]
        }, {
          label: "right",
          sides: [1]
        }, {
          label: "bottom",
          sides: [2]
        }, {
          label: "left",
          sides: [3]
        }]
      };
    }
  });
import { c as uqv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as paC, useContext as maC, useRef as eOs, useState as dqv } from "./react-runtime/react/esm-index-production.js";
import { jsx as VDe, jsxs as Duc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hqv(t) {
  return t.kind === "element" && t.elements.length === 1 ? t.elements[0] : void 0;
}