function XZv(t) {
  const e = cbC(223),
    n = o_C(t.browserId),
    {
      annotateChrome: i,
      hidden: r,
      browserId: s,
      elementPickedRef: o,
      selectionResyncedRef: a,
      restoreSelectionRef: l,
      selectionRestoredRef: c,
      phaseRef: u,
      isPageLoading: d,
      hasLoadError: h,
      elementHoveredRef: p,
      managerRef: f,
      onExit: g,
      promptContext: _,
      textEditRef: b,
      frameBox: y,
      rulerInset: S
    } = t,
    k = r === void 0 ? !1 : r,
    {
      workspace: w
    } = _f(),
    T = Qe(fC);
  let I;
  e[0] !== y ? (I = () => y, e[0] = y, e[1] = I) : I = e[1];
  const A = $M(I),
    P = $M(() => S) ?? 0,
    [M, N] = EFn(void 0),
    O = M?.width,
    U = M?.height;
  let j;
  e[2] !== U || e[3] !== O ? (j = O === void 0 || U === void 0 ? null : {
    left: 0,
    top: 0,
    width: O,
    height: U
  }, e[2] = U, e[3] = O, e[4] = j) : j = e[4];
  const $ = j;
  let H;
  e[5] !== n || e[6] !== $ || e[7] !== w ? (H = {
    workspace: w,
    agentReference: n,
    previewBounds: $
  }, e[5] = n, e[6] = $, e[7] = w, e[8] = H) : H = e[8];
  const {
      draft: W,
      pins: z
    } = j_C(t, H),
    {
      phase: K,
      isDrawing: G,
      annotationHue: Y,
      frozenFrameDataUrl: Q,
      frozenPreviewCropBounds: X,
      inputAnchor: ee,
      pickedElements: te,
      queuesAnnotations: ie,
      canvasRef: re,
      handlePointerDown: se,
      handlePointerMove: oe,
      handlePointerUp: le,
      handlePointerCancel: ce,
      handlePointerLeave: ae,
      handleWheel: de,
      handleElementPicked: ue,
      handleSelectionResynced: pe,
      handlePageReloaded: me,
      handleSelectionRestored: fe,
      flushDraftToChat: be,
      handleElementHovered: ge,
      navigateSelection: _e,
      traverseHover: Ee,
      submit: ye,
      addToChat: Te,
      completeSubmitExitTransition: Ce,
      cancel: De,
      removePickedElement: Re,
      showCommentInput: Me,
      isElementPickPending: Fe,
      setPickerHoverSuppressed: we,
      setHasTypedDraft: $e,
      cssHandoffRef: Le,
      setUserImageFiles: qe,
      regionDraft: Ue,
      captureRegionDraftThumbnail: Pe,
      moveRegionDraft: Oe,
      settleRegionDraft: Je,
      setRegionDraftMarkup: it,
      reframeRegion: rt,
      textEdit: Ke
    } = W,
    {
      isTextEditing: nt,
      revertTextEdit: ze,
      handleTextEditReply: ct
    } = Ke,
    ht = ElC(Ue, K === "commenting", Pe),
    [xe, lt] = EFn(null);
  let He, Ne;
  e[9] !== p || e[10] !== o || e[11] !== ge || e[12] !== ue || e[13] !== me || e[14] !== fe || e[15] !== pe || e[16] !== ct || e[17] !== l || e[18] !== c || e[19] !== a || e[20] !== b ? (He = () => {
    const ar = [IFn(o, Ki => {
      const {
        element: _s,
        textEditable: Hs,
        ...Is
      } = Ki;
      Is.appendToOverlay !== !0 && lt(Hs === !0 ? _s.uniqueId : null), ue(_s, Is);
    }), IFn(a, pe), IFn(p, ge), IFn(l, me), IFn(c, fe), IFn(b, ct)];
    return () => {
      for (const Ki of ar) Ki();
    };
  }, Ne = [p, o, ge, ue, me, fe, pe, ct, l, c, a, b], e[9] = p, e[10] = o, e[11] = ge, e[12] = ue, e[13] = me, e[14] = fe, e[15] = pe, e[16] = ct, e[17] = l, e[18] = c, e[19] = a, e[20] = b, e[21] = He, e[22] = Ne) : (He = e[21], Ne = e[22]), Opc(He, Ne);
  const tt = Fpc(null),
    ot = Fpc(null),
    [gt, pt] = EFn(!1),
    [mt, bt] = EFn(!1);
  let It, Et;
  e[23] !== s ? (It = () => {
    const ar = () => {
      IrC(s) && bt(!0);
    };
    ar();
    const Ki = Hcc(_s => {
      _s === s && ar();
    });
    return () => Ki.dispose();
  }, Et = [s], e[23] = s, e[24] = It, e[25] = Et) : (It = e[24], Et = e[25]), Opc(It, Et);
  const Tt = !mt && !gt;
  let Gt, jt;
  e[26] !== Tt || e[27] !== f ? (jt = () => {
    const ar = f.current;
    ar && EU(ar, {
      type: "set-show-hint",
      value: Tt
    }).catch(pbC);
  }, Gt = [Tt, f], e[26] = Tt, e[27] = f, e[28] = Gt, e[29] = jt) : (Gt = e[28], jt = e[29]), o8i(jt, Gt);
  const Ft = i !== void 0;
  let Wt, nn;
  e[30] !== Ft || e[31] !== d || e[32] !== f ? (Wt = () => {
    const ar = f.current;
    !ar || !Ft || d === !0 || EU(ar, {
      type: "set-annotating",
      value: !0
    }).catch(hbC);
  }, nn = [Ft, d, f], e[30] = Ft, e[31] = d, e[32] = f, e[33] = Wt, e[34] = nn) : (Wt = e[33], nn = e[34]), o8i(Wt, nn);
  let tn, gn;
  e[35] !== Ft || e[36] !== f ? (tn = () => {
    const ar = f.current;
    if (!(!ar || !Ft)) return () => {
      EU(ar, {
        type: "set-annotating",
        value: !1
      }).catch(dbC);
    };
  }, gn = [Ft, f], e[35] = Ft, e[36] = f, e[37] = tn, e[38] = gn) : (tn = e[37], gn = e[38]), o8i(tn, gn);
  const {
      annotations: Tn,
      anchorStore: In,
      openAnnotationId: en,
      openAnnotation: wn,
      scrollToAnnotation: fn
    } = z,
    xn = en !== null,
    di = K === "idle" || K === "commenting" && Ue === null;
  let Vn;
  e[39] !== wn ? (Vn = () => wn(null), e[39] = wn, e[40] = Vn) : Vn = e[40];
  const Ti = Vn,
    hi = Ue !== null && K === "commenting",
    Ai = K !== "idle";
  let Ci;
  e[41] !== Tn || e[42] !== en ? (Ci = Tn.find(ar => ar.id === en)?.kind === "region" ? en : null, e[41] = Tn, e[42] = en, e[43] = Ci) : Ci = e[43];
  let un;
  e[44] !== hi || e[45] !== Ai || e[46] !== Ci ? (un = bsC({
    regionDraftOpen: hi,
    otherDraftOpen: Ai,
    openRegionId: Ci
  }), e[44] = hi, e[45] = Ai, e[46] = Ci, e[47] = un) : un = e[47];
  const Ln = un;
  let Jn;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Jn = {
    target: null,
    tool: "move"
  }, e[48] = Jn) : Jn = e[48];
  const [Pi, Mi] = EFn(Jn),
    $n = Ln !== null && Pi.target === Ln ? Pi.tool : "move",
    Nn = $n !== "move";
  let Gn;
  e[49] !== Ln ? (Gn = ar => Mi({
    target: Ln,
    tool: ar
  }), e[49] = Ln, e[50] = Gn) : Gn = e[50];
  const Ei = Gn,
    [Pn, An] = EFn(null);
  Pn !== null && Pn !== Ln && An(null);
  const zn = Ln !== null && Pn === Ln;
  let kn;
  e[51] !== Ln ? (kn = () => {
    Ln !== null && An(Ln);
  }, e[51] = Ln, e[52] = kn) : kn = e[52];
  const Di = kn;
  let on;
  e[53] !== Ln || e[54] !== Ue ? (on = Ln === "draft" && Ue?.framed ? `draft@${(Ue.rect.left * Ue.markupScale).toFixed(2)},${(Ue.rect.top * Ue.markupScale).toFixed(2)}` : null, e[53] = Ln, e[54] = Ue, e[55] = on) : on = e[55];
  const Xt = Ue?.markup.length ?? 0;
  let vn;
  e[56] !== Nn || e[57] !== zn || e[58] !== on || e[59] !== Xt ? (vn = {
    cropKey: on,
    markCount: Xt,
    toolHeld: Nn,
    noteOwnsUndo: zn
  }, e[56] = Nn, e[57] = zn, e[58] = on, e[59] = Xt, e[60] = vn) : vn = e[60];
  const Hn = Gqv(vn);
  let Rn;
  e[61] !== Ei ? (Rn = () => Ei("move"), e[61] = Ei, e[62] = Rn) : Rn = e[62];
  const Bn = Rn,
    Hi = d === !0 || h === !0,
    vi = nt && !Hi,
    nr = Fpc(!1);
  let $i, mi;
  e[63] !== De || e[64] !== be || e[65] !== h || e[66] !== Hi || e[67] !== K ? ($i = () => {
    if (K === "drawing" && Hi) {
      De();
      return;
    }
    if (h !== !0) {
      nr.current = !1;
      return;
    }
    K !== "commenting" || nr.current || (nr.current = !0, be());
  }, mi = [De, h, Hi, K, be], e[63] = De, e[64] = be, e[65] = h, e[66] = Hi, e[67] = K, e[68] = $i, e[69] = mi) : ($i = e[68], mi = e[69]), o8i($i, mi);
  let _r;
  e[70] !== Te || e[71] !== Hi ? (_r = ar => {
    Te(ar, {
      pageSuspended: Hi
    });
  }, e[70] = Te, e[71] = Hi, e[72] = _r) : _r = e[72];
  const rs = _r;
  RvC(u, K);
  const As = !k,
    Wr = K !== "idle";
  let Ji;
  e[73] !== De ? (Ji = () => (ot.current ?? De)(), e[73] = De, e[74] = Ji) : Ji = e[74];
  let gs;
  e[75] !== Ti || e[76] !== Bn || e[77] !== Ft || e[78] !== xn || e[79] !== vi || e[80] !== Nn || e[81] !== g || e[82] !== ze || e[83] !== As || e[84] !== Wr || e[85] !== Ji ? (gs = {
    enabled: As,
    rootRef: tt,
    markupToolHeld: Nn,
    textEditing: vi,
    editorOpen: xn,
    draftOpen: Wr,
    annotateChromeOn: Ft,
    onPutDownMarkupTool: Bn,
    onRevertTextEdit: ze,
    onCloseEditor: Ti,
    onCancelDraft: Ji,
    onExit: g
  }, e[75] = Ti, e[76] = Bn, e[77] = Ft, e[78] = xn, e[79] = vi, e[80] = Nn, e[81] = g, e[82] = ze, e[83] = As, e[84] = Wr, e[85] = Ji, e[86] = gs) : gs = e[86], V_C(gs);
  const zs = !k && !Nn;
  let Jr;
  e[87] !== zs || e[88] !== Ee ? (Jr = {
    enabled: zs,
    rootRef: tt,
    traverseHover: Ee
  }, e[87] = zs, e[88] = Ee, e[89] = Jr) : Jr = e[89], Z_C(Jr);
  const mo = (Me || xn) && !k;
  let ml, Pa;
  e[90] !== mo || e[91] !== T ? (ml = () => {
    if (mo) return T.setContext(YXt.key, !0), () => T.deleteContext(YXt.key);
  }, Pa = [T, mo], e[90] = mo, e[91] = T, e[92] = ml, e[93] = Pa) : (ml = e[92], Pa = e[93]), o8i(ml, Pa);
  let Or, go;
  e[94] === Symbol.for("react.memo_cache_sentinel") ? (Or = () => {
    const ar = tt.current;
    if (!ar) {
      N(void 0);
      return;
    }
    const Ki = () => {
      N(ar.getBoundingClientRect());
    };
    Ki();
    const _s = new ResizeObserver(Ki);
    return _s.observe(ar), Ut.addEventListener("resize", Ki), () => {
      _s.disconnect(), Ut.removeEventListener("resize", Ki);
    };
  }, go = [], e[94] = Or, e[95] = go) : (Or = e[94], go = e[95]), Opc(Or, go);
  let $s;
  e[96] !== Q || e[97] !== X || e[98] !== M ? ($s = Q && X && M ? {
    shell: {
      left: X.x - a8i,
      top: X.y - a8i,
      width: X.width + a8i * 2,
      height: X.height + a8i * 2
    },
    image: {
      backgroundImage: `url(${Q})`,
      backgroundPosition: `${-X.x}px ${-X.y}px`,
      backgroundSize: `${M.width}px ${M.height}px`
    }
  } : null, e[96] = Q, e[97] = X, e[98] = M, e[99] = $s) : $s = e[99];
  const ha = $s;
  let Jo;
  e[100] !== oe || e[101] !== mt ? (Jo = ar => {
    mt && bt(!1), oe(ar);
  }, e[100] = oe, e[101] = mt, e[102] = Jo) : Jo = e[102];
  const Ol = Jo;
  let Zs;
  e[103] !== se ? (Zs = ar => {
    pt(!0), bt(!1), se(ar);
  }, e[103] = se, e[104] = Zs) : Zs = e[104];
  const io = Zs;
  let Yo;
  e[105] !== Y || e[106] !== A ? (Yo = EvC(Y, A), e[105] = Y, e[106] = A, e[107] = Yo) : Yo = e[107];
  const nc = Yo;
  let wo;
  e[108] !== Ft || e[109] !== U || e[110] !== O || e[111] !== we ? (wo = Ft && O !== void 0 && U !== void 0 ? {
    width: O,
    height: U,
    onHoverSuppressedChange: we
  } : void 0, e[108] = Ft, e[109] = U, e[110] = O, e[111] = we, e[112] = wo) : wo = e[112];
  const bl = Ln !== null ? "undo redo" : void 0,
    hl = G ? "true" : void 0,
    Fi = Hn.owner,
    Kn = Hi ? "true" : void 0;
  let dr;
  e[113] !== Ft || e[114] !== Hi || e[115] !== vi || e[116] !== K ? (dr = Ma(vtn.root, Ft && (K === "commenting" ? vtn.annotatingNote : vtn.annotating), Hi && vtn.suspended, vi && vtn.textEditing, K === "exiting" && vtn.exiting), e[113] = Ft, e[114] = Hi, e[115] = vi, e[116] = K, e[117] = dr) : dr = e[117];
  let Gr;
  e[118] !== ha || e[119] !== G ? (Gr = G && ha && c7e("div", {
    "aria-hidden": "true",
    className: "glass-10l6tqk glass-9f619 glass-1i3ajwb glass-1m7fhj7 glass-c342km glass-ng3xce glass-1r7ld26 glass-1k673ts glass-17k3tpy glass-47corl glass-87ps6o glass-y1kmf0 glass-b3r6kr",
    style: ha.shell,
    children: c7e("div", {
      className: "glass-h8yej3 glass-5yr21d glass-1sxf85j glass-iy17q3",
      style: ha.image
    })
  }), e[118] = ha, e[119] = G, e[120] = Gr) : Gr = e[120];
  let es;
  e[121] !== re ? (es = c7e("canvas", {
    ref: re,
    className: "glass-10l6tqk glass-10a8y8t glass-47corl glass-1so62im"
  }), e[121] = re, e[122] = es) : es = e[122];
  let Si;
  e[123] !== Hn || e[124] !== $n || e[125] !== Oe || e[126] !== K || e[127] !== $ || e[128] !== Ue || e[129] !== it || e[130] !== Je ? (Si = Ue && $ && c7e(Hqv, {
    bounds: $,
    interactive: K === "commenting",
    marquee: K === "drawing",
    markup: Ue.markup,
    markupScale: Ue.markupScale,
    history: Hn,
    markupTool: $n,
    onChange: Oe,
    onChangeEnd: Je,
    onMarkupChange: it,
    rect: Ue.rect
  }), e[123] = Hn, e[124] = $n, e[125] = Oe, e[126] = K, e[127] = $, e[128] = Ue, e[129] = it, e[130] = Je, e[131] = Si) : Si = e[131];
  let Bs;
  e[132] !== In || e[133] !== Tn || e[134] !== n || e[135] !== Ft || e[136] !== f || e[137] !== Ln || e[138] !== $n || e[139] !== zn || e[140] !== wn || e[141] !== en || e[142] !== K || e[143] !== di || e[144] !== rt || e[145] !== Ue?.rect || e[146] !== M || e[147] !== P || e[148] !== fn ? (Bs = Ft && M && c7e(vlC, {
    agentId: n.header.id,
    anchorStore: In,
    annotations: Tn,
    draftCropRect: K === "commenting" ? Ue?.rect ?? null : null,
    inert: !di,
    managerRef: f,
    markupTool: Ln !== null && Ln === en ? $n : null,
    noteOwnsUndo: zn,
    onOpenAnnotationChange: wn,
    onReframeRegion: rt,
    onScrollToAnnotation: fn,
    openAnnotationId: en,
    rulerInset: P,
    viewportHeight: M.height,
    viewportWidth: M.width
  }), e[132] = In, e[133] = Tn, e[134] = n, e[135] = Ft, e[136] = f, e[137] = Ln, e[138] = $n, e[139] = zn, e[140] = wn, e[141] = en, e[142] = K, e[143] = di, e[144] = rt, e[145] = Ue?.rect, e[146] = M, e[147] = P, e[148] = fn, e[149] = Bs) : Bs = e[149];
  let Cr;
  e[150] !== mt || e[151] !== Ft ? (Cr = mt && !Ft && G6s(YZv, {
    children: [c7e("div", {
      "aria-hidden": "true",
      className: "glass-10l6tqk glass-10a8y8t glass-47corl glass-1vjfegm glass-1lczwx0 glass-g01cxk glass-tr4ncn glass-vt8pjk glass-1aquc0h glass-s4xyr0 glass-4hg4is glass-10e4vud"
    }), G6s("div", {
      "aria-hidden": "true",
      className: "glass-10l6tqk glass-1nrll8i glass-17vddxs glass-zkaem6 glass-3nfvp2 glass-6s0dn4 glass-pkkfsy glass-1xxv2pm glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1m7fhj7 glass-fungia glass-uxw1ft glass-47corl glass-87ps6o glass-uuh30 glass-v9idom glass-7pqlpz",
      children: [c7e($t, {
        "aria-hidden": !0,
        className: "glass-2lah0s",
        name: "window-pointer-arrow",
        size: "sm"
      }), c7e(Jt, {
        size: "lg",
        truncate: !0,
        weight: "medium",
        children: "Click to select, drag to draw"
      })]
    })]
  }), e[150] = mt, e[151] = Ft, e[152] = Cr) : Cr = e[152];
  let Hr;
  e[153] !== X || e[154] !== ee || e[155] !== G || e[156] !== Me ? (Hr = Me && G && !X && ee && c7e("div", {
    "aria-hidden": "true",
    className: "glass-10l6tqk glass-1xc55vz glass-dk7pt glass-16rqkct glass-e30hjk glass-11lhmoz glass-47corl glass-1q66b0b",
    style: {
      left: ee.point.x,
      top: ee.point.y
    }
  }), e[153] = X, e[154] = ee, e[155] = G, e[156] = Me, e[157] = Hr) : Hr = e[157];
  let Us;
  e[158] !== De || e[159] !== Le || e[160] !== n || e[161] !== rs || e[162] !== ee || e[163] !== Fe || e[164] !== Hi || e[165] !== f || e[166] !== _e || e[167] !== K || e[168] !== te || e[169] !== _ || e[170] !== ie || e[171] !== Ue || e[172] !== ht || e[173] !== Re || e[174] !== M || e[175] !== $e || e[176] !== we || e[177] !== qe || e[178] !== Me || e[179] !== ye ? (Us = Me && ee && c7e(CvC, {
    agentReference: n,
    anchor: ee,
    bounds: M,
    isSubmitBlocked: Fe || Hi,
    isSubmitting: K !== "commenting",
    managerRef: f,
    onAddToChat: rs,
    cssHandoffRef: Le,
    onCancel: De,
    escapeRef: ot,
    onChipRemoved: Re,
    onNavigate: _e,
    onPickerHoverSuppressedChange: we,
    onSubmit: ye,
    onTypedDraftChange: $e,
    onUserImageFilesChange: qe,
    pickedElements: te,
    promptContext: _,
    queuesAnnotations: ie,
    regionToken: Ue ? {
      crop: ht,
      label: zGv({
        width: Ue.rect.width * Ue.markupScale,
        height: Ue.rect.height * Ue.markupScale
      })
    } : void 0
  }, ie ? "queued" : "send-now"), e[158] = De, e[159] = Le, e[160] = n, e[161] = rs, e[162] = ee, e[163] = Fe, e[164] = Hi, e[165] = f, e[166] = _e, e[167] = K, e[168] = te, e[169] = _, e[170] = ie, e[171] = Ue, e[172] = ht, e[173] = Re, e[174] = M, e[175] = $e, e[176] = we, e[177] = qe, e[178] = Me, e[179] = ye, e[180] = Us) : Us = e[180];
  let _o;
  e[181] !== Ce || e[182] !== Hn.owner || e[183] !== ce || e[184] !== ae || e[185] !== le || e[186] !== Di || e[187] !== io || e[188] !== Ol || e[189] !== de || e[190] !== nc || e[191] !== K || e[192] !== wo || e[193] !== bl || e[194] !== hl || e[195] !== Kn || e[196] !== dr || e[197] !== Gr || e[198] !== es || e[199] !== Si || e[200] !== Bs || e[201] !== Cr || e[202] !== Hr || e[203] !== Us ? (_o = G6s(abC, {
    cssDock: wo,
    "data-chrome-owns-history": bl,
    "data-drawing": hl,
    "data-editor-owns-history": Fi,
    "data-phase": K,
    "data-suspended": Kn,
    ...dr,
    onInput: Di,
    onPointerDown: io,
    onPointerLeave: ae,
    onPointerMove: Ol,
    onExitComplete: Ce,
    onPointerUp: le,
    onPointerCancel: ce,
    onLostPointerCapture: ce,
    onWheel: de,
    phase: K,
    rootRef: tt,
    style: nc,
    children: [Gr, es, Si, Bs, Cr, Hr, Us]
  }), e[181] = Ce, e[182] = Hn.owner, e[183] = ce, e[184] = ae, e[185] = le, e[186] = Di, e[187] = io, e[188] = Ol, e[189] = de, e[190] = nc, e[191] = K, e[192] = wo, e[193] = bl, e[194] = hl, e[195] = Kn, e[196] = dr, e[197] = Gr, e[198] = es, e[199] = Si, e[200] = Bs, e[201] = Cr, e[202] = Hr, e[203] = Us, e[204] = _o) : _o = e[204];
  let Li;
  e[205] !== i || e[206] !== Ei || e[207] !== xn || e[208] !== G || e[209] !== vi || e[210] !== Ln || e[211] !== $n || e[212] !== Nn || e[213] !== g || e[214] !== K || e[215] !== te || e[216] !== Ue || e[217] !== Me || e[218] !== xe ? (Li = i?.hintRowSlot && ubC(c7e(MsC, {
    markupTool: Ln === null ? null : $n,
    onExit: g,
    onMarkupToolChange: Ei,
    phase: VrC({
      textEditing: vi,
      commentOpen: Me,
      textSelected: te.length === 1 && te[0]?.uniqueId === xe,
      strokeDraft: G,
      annotationOpen: xn,
      region: Ue === null ? "none" : K === "drawing" ? "drawing" : "framed",
      markupToolHeld: Nn
    })
  }), i.hintRowSlot), e[205] = i, e[206] = Ei, e[207] = xn, e[208] = G, e[209] = vi, e[210] = Ln, e[211] = $n, e[212] = Nn, e[213] = g, e[214] = K, e[215] = te, e[216] = Ue, e[217] = Me, e[218] = xe, e[219] = Li) : Li = e[219];
  let cr;
  return e[220] !== _o || e[221] !== Li ? (cr = G6s(YZv, {
    children: [_o, Li]
  }), e[220] = _o, e[221] = Li, e[222] = cr) : cr = e[222], cr;
}
function dbC() {}
function hbC() {}
function pbC() {}
var a8i,
  QZv = L({
    "browser-design-mode-overlay.react.js"() {
      "use strict";

      E(), Rt(), nf(), Ns(), h7(), Av(), Yn(), ax(), Sdt(), W5n(), wlC(), UWv(), tWv(), Wqv(), K5n(), zen(), IlC(), qqv(), TvC(), IvC(), Xg(), zQv(), $_C(), K_C(), J_C(), O6s(), lbC(), a8i = 2;
    }
  });
async function ZZv(t) {
  return (await t(["rev-parse", "--git-path", eJv])).trim();
}
function JZv(t, e) {
  const i = (l8i.get(t) ?? Promise.resolve()).catch(() => {}).then(e);
  l8i.set(t, i);
  const r = () => {
    l8i.get(t) === i && l8i.delete(t);
  };
  return i.then(r, r), i;
}
async function mbC(t) {
  const e = await ZZv(t),
    n = {
      GIT_INDEX_FILE: e
    };
  return JZv(e, async () => {
    const i = (await t(["rev-parse", "HEAD"])).trim();
    await t(["read-tree", "-i", "-m", `--index-output=${e}`, i]), await t(["add", "-A"], n);
    const r = (await t(["write-tree"], n)).trim(),
      s = (await t(["rev-parse", `${i}^{tree}`])).trim();
    return r === s ? void 0 : {
      baseCommit: i,
      tree: r
    };
  });
}
async function fbC(t, e) {
  if ((await t(["rev-parse", "HEAD"])).trim() !== e.baseCommit) return;
  const i = await ZZv(t),
    r = `${i}
${e.tree}`,
    s = q6s.get(r);
  if (s) return s;
  const o = {
      GIT_INDEX_FILE: i
    },
    a = JZv(i, async () => {
      q6s.delete(r), await t(["read-tree", "-i", "-m", e.tree], o), await t(["add", "-A"], o);
      const l = await t(["diff", "--cached", "--numstat", "-z", "--no-renames", e.tree], o);
      return gbC(l);
    });
  return q6s.set(r, a), a;
}
function gbC(t) {
  let e = 0,
    n = 0,
    i = 0;
  for (const r of t.split("\0")) {
    if (r === "") continue;
    const [s, o] = r.split("	", 2);
    e++, n += Number.parseInt(s, 10) || 0, i += Number.parseInt(o, 10) || 0;
  }
  return {
    fileCount: e,
    additions: n,
    deletions: i
  };
}
var eJv,
  l8i,
  q6s,
  tJv = L({
    "carriedWorktreeChanges.js"() {
      "use strict";

      E(), eJv = "cursor-carried-changes.index", l8i = new Map(), q6s = new Map();
    }
  });
function vbC(t) {
  return t.hasAgentReviewDiff && ((t.fileCount ?? 0) > 0 || (t.added ?? 0) > 0 || (t.removed ?? 0) > 0);
}
function _bC(t) {
  return t.editorPanelVisible ? t.activeEditorTabKind === Ot.Diff || t.activeEditorTabKind === Ot.Pr : !1;
}
function bbC(t) {
  return t.hasReviewDiff && !t.isReviewSurfaceOpen && !t.isCloudAgentOnBaseBranch;
}
function z6s(t) {
  if (!t) return;
  const e = typeof t.added == "number" && t.added > 0 ? t.added : void 0,
    n = typeof t.removed == "number" && t.removed > 0 ? t.removed : void 0;
  if (!(e === void 0 && n === void 0)) return {
    added: e,
    removed: n
  };
}
function ybC(t) {
  if (t.prDiffs && t.prDiffs.length > 0) {
    let e = 0,
      n = 0;
    for (const i of t.prDiffs) e += i.additions, n += i.deletions;
    return z6s({
      added: e,
      removed: n
    });
  }
  return z6s(t.fallback);
}
var Bpc = L({
  "review-pill-utils.js"() {
    "use strict";

    E(), l_();
  }
});
import { c as nJv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iJv(t, e) {
  const n = nJv(6);
  let i;
  n[0] !== e || n[1] !== t ? (i = a => t ? OOs(t, e, a) : SbC, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== e || n[4] !== t ? (s = () => t ? Kdc(t.getSnapshot(e)) : !1, n[3] = e, n[4] = t, n[5] = s) : s = n[5], VO(r, s, Object.is);
}
function SbC() {}
function rJv(t) {
  const e = nJv(4);
  let n;
  e[0] !== t ? (n = o => {
    if (!t) return kbC;
    const a = OOs(t, "unstaged", o),
      l = OOs(t, "staged", o);
    return () => {
      a(), l();
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = () => t ? Kdc(t.getSnapshot("unstaged")) || Kdc(t.getSnapshot("staged")) : !1, e[2] = t, e[3] = r) : r = e[3], VO(i, r, Object.is);
}
function kbC() {}
var Upc = L({
  "use-diff-scope-emptiness.react.js"() {
    "use strict";

    E(), YG(), eQ();
  }
});
import { c as jpc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as wbC, useState as CbC, useSyncExternalStore as TbC } from "./react-runtime/react/esm-index-production.js";
function EbC(t) {
  const e = jpc(4);
  let n;
  e[0] !== t ? (n = o => {
    if (!t) return IbC;
    const a = t.onChange(() => o());
    return () => a.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t?.value ? (r = () => {
    const o = t?.value;
    if (o?.type === "resolved" && o.value?.diffs && o.value.diffs.length > 0) return o.value.diffs;
  }, e[2] = t?.value, e[3] = r) : r = e[3], TbC(i, r);
}
function IbC() {}
function xbC(t) {
  const e = jpc(7),
    {
      gitContextService: n,
      worktreePath: i,
      carried: r,
      refreshKey: s
    } = t,
    o = r?.baseCommit,
    a = r?.tree,
    [l, c] = CbC(void 0);
  let u, d;
  return e[0] !== o || e[1] !== n || e[2] !== s || e[3] !== a || e[4] !== i ? (u = () => {
    if (!n || i === void 0 || !o || !a) return;
    let h = !1;
    const p = s;
    return fbC((f, g) => n.executeGitCommand(i, [...f], {
      env: g,
      caller: "useAgentReviewState.changesSinceCarried"
    }), {
      baseCommit: o,
      tree: a
    }).then(f => {
      h || c({
        baseCommit: o,
        tree: a,
        forRefreshKey: p,
        result: f ? {
          kind: "measured",
          stats: f
        } : $pc
      });
    }, () => {
      h || c({
        baseCommit: o,
        tree: a,
        forRefreshKey: p,
        result: $pc
      });
    }), () => {
      h = !0;
    };
  }, d = [n, i, o, a, s], e[0] = o, e[1] = n, e[2] = s, e[3] = a, e[4] = i, e[5] = u, e[6] = d) : (u = e[5], d = e[6]), wbC(u, d), !n || i === void 0 || !o || !a ? sJv : l?.baseCommit !== o || l.tree !== a ? oJv : l.result;
}
function AbC(t) {
  const e = jpc(23),
    n = zl(t, PbC),
    i = s6(t, Oc.Git),
    r = $y(i, iq),
    s = t?.header.source === "cloud",
    o = !s && n,
    a = Vdc(o ? r : void 0),
    l = Gm(t?.header.location),
    c = l?.type === "worktree" ? l : void 0,
    u = $y(i, ob),
    d = o ? u : void 0,
    h = c?.worktreePath,
    p = c?.carriedChanges;
  let f;
  e[0] !== d || e[1] !== h || e[2] !== p || e[3] !== a ? (f = {
    gitContextService: d,
    worktreePath: h,
    carried: p,
    refreshKey: a
  }, e[0] = d, e[1] = h, e[2] = p, e[3] = a, e[4] = f) : f = e[4];
  const g = xbC(f),
    _ = EbC(s ? t?.pullRequestState : void 0),
    b = zl(t, RbC);
  let y;
  e[5] !== n || e[6] !== s || e[7] !== a?.additions || e[8] !== a?.deletions || e[9] !== a?.fileCount ? (y = s ? n : vbC({
    hasAgentReviewDiff: n,
    fileCount: a?.fileCount,
    added: a?.additions,
    removed: a?.deletions
  }), e[5] = n, e[6] = s, e[7] = a?.additions, e[8] = a?.deletions, e[9] = a?.fileCount, e[10] = y) : y = e[10];
  const S = y;
  let k;
  e: {
    if (s) {
      let A;
      e[11] !== b || e[12] !== _ ? (A = ybC({
        prDiffs: _,
        fallback: b
      }), e[11] = b, e[12] = _, e[13] = A) : A = e[13], k = A;
      break e;
    }
    if (g.kind === "pending") {
      k = void 0;
      break e;
    }
    if (g.kind === "measured") {
      let A;
      e[14] !== g.stats.additions || e[15] !== g.stats.deletions ? (A = z6s({
        added: g.stats.additions,
        removed: g.stats.deletions
      }), e[14] = g.stats.additions, e[15] = g.stats.deletions, e[16] = A) : A = e[16], k = A;
      break e;
    }
    if (!a) {
      k = void 0;
      break e;
    }
    let I;
    e[17] !== a.additions || e[18] !== a.deletions ? (I = z6s({
      added: a.additions,
      removed: a.deletions
    }), e[17] = a.additions, e[18] = a.deletions, e[19] = I) : I = e[19], k = I;
  }
  const w = k;
  let T;
  return e[20] !== S || e[21] !== w ? (T = {
    hasReviewDiff: S,
    reviewPillCounts: w
  }, e[20] = S, e[21] = w, e[22] = T) : T = e[22], T;
}
function RbC(t) {
  if (!t || t.header.source !== "cloud") return;
  const e = mUf({
    diffStats: t.backgroundComposerData?.diffStats,
    composerLines: t.composerDataHandle.data
  });
  return {
    added: e.added,
    removed: e.removed
  };
}
function PbC(t) {
  return t?.hasDiff() ?? !1;
}
function MbC(t) {
  const e = zl(t, DbC),
    n = s6(t, Oc.Git),
    i = $y(n, iq),
    r = t?.header.source === "cloud",
    s = rJv(!r && e ? i : void 0);
  return r ? e : e && s;
}
function DbC(t) {
  return t?.hasDiff() ?? !1;
}
var sJv,
  oJv,
  $pc,
  aJv = L({
    "use-agent-review-state.react.js"() {
      "use strict";

      E(), tJv(), fUf(), j1(), zd(), Bpc(), eQ(), JX(), Upc(), o6(), kd(), Yn(), zf(), sJv = {
        kind: "none"
      }, oJv = {
        kind: "pending"
      }, $pc = {
        kind: "unavailable"
      };
    }
  });
function c8i(t) {
  const e = t?.trim();
  if (!(!e || e === "HEAD")) return e;
}
function xFn(t) {
  return c8i(t);
}
function V6s(t, e) {
  const n = xFn(t);
  return n !== void 0 && n === xFn(e);
}
function Hpc(t) {
  return c8i(t)?.toLowerCase();
}
function Wpc(t, e) {
  const n = Hpc(t);
  return n !== void 0 && n === Hpc(e);
}
var K6s = L({
  "agent-status-branch-name.js"() {
    "use strict";

    E();
  }
});
import { useCallback as Y6s, useMemo as lJv, useRef as NbC, useState as LbC } from "./react-runtime/react/esm-index-production.js";
function cJv(t, e) {
  return e?.isSideChat === !0 ? !1 : t === "local";
}
function Gpc({
  agentSource: t,
  trackedRepoCount: e,
  workspaceIdentifier: n,
  isSideChat: i
}) {
  return cJv(t, {
    isSideChat: i
  }) && e === 1 && Kl(n);
}
function ObC(t) {
  return t.subagentParentId !== void 0 && t.subagentTypeName === tI;
}
function FbC({
  agentReference: t,
  currentBranch: e,
  diffService: n,
  moveToCloudOffer: i
}) {
  const r = t?.header !== void 0 && ObC(t.header),
    s = cJv(t?.header.source, {
      isSideChat: r
    }),
    o = s ? t?.header.trackedGitRepos ?? qpc : qpc,
    a = zu(o),
    l = zu(s ? t?.agentEnvironment.branchOptionsByRepo ?? zpc : zpc),
    [c, u] = LbC(!1),
    d = NbC(!1),
    h = a.length === 1 ? a[0] : void 0,
    p = Gpc({
      agentSource: t?.header.source,
      trackedRepoCount: a.length,
      workspaceIdentifier: t?.workspaceIdentifier,
      isSideChat: r
    }),
    f = zu(h?.activeBranchName ?? uJv),
    g = zu(h?.branches ?? dJv),
    _ = h?.repoPath,
    b = l.find(U => U.repoPath === _)?.branchOptions,
    y = lJv(() => {
      const U = new Map(),
        j = $ => {
          const H = c8i($),
            W = xFn(H);
          H !== void 0 && W !== void 0 && !U.has(W) && U.set(W, H);
        };
      j(f);
      for (const $ of g) j($.branchName);
      return U;
    }, [f, g]),
    S = xFn(e),
    k = lJv(() => [...y.values()].map(U => ({
      branchName: U
    })), [y]),
    w = S !== void 0 && y.size > 0 && !y.has(S),
    T = Y6s(U => {
      !U || !p || !_ || t?.agentEnvironment.notifyBranchPickerOpened(_);
    }, [t, p, _]),
    I = Y6s(() => {
      p && _ && t?.agentEnvironment.primeBranchPicker?.(_);
    }, [t, p, _]),
    A = Y6s(U => {
      !p || !_ || t?.agentEnvironment.setBranchOptionsQuery?.(_, U);
    }, [t, p, _]),
    P = Y6s(() => !p || !_ ? Promise.resolve() : t?.agentEnvironment.loadMoreBranchOptions?.(_) ?? Promise.resolve(), [t, p, _]),
    M = async (U, j, $) => {
      if (!d.current) {
        d.current = !0, u(!0);
        try {
          const H = await U();
          return j(H) && n?.refreshAllQuiet(), H;
        } catch {
          return $;
        } finally {
          d.current = !1, u(!1);
        }
      }
    };
  return {
    agentBranches: k,
    branchOptions: b,
    isPickerEligible: p,
    isCurrentBranchUnassociated: w,
    isOperationInProgress: c,
    onOpenChange: T,
    primeBranchPicker: I,
    setSearchQuery: A,
    loadMoreBranches: P,
    checkoutBranch: async U => {
      const j = c8i(U),
        $ = t?.branchActions?.checkoutBranch;
      return d.current ? Vpc : V6s(j, e) ? {
        status: "checkedOut"
      } : !p || !j || !_ || !$ ? Kpc : (await M(() => $({
        repoPath: _,
        branchName: j
      }, {
        moveToCloud: i
      }), W => W.status === "checkedOut", Kpc)) ?? Vpc;
    },
    createBranch: async U => {
      const j = c8i(U),
        $ = t?.branchActions?.createAndCheckoutBranch;
      return j ? _ ? !p || !$ ? Ypc : (await M(() => $({
        repoPath: _,
        branchName: j
      }), W => W.status === "created", Ypc)) ?? hJv : {
        status: "notRepository"
      } : {
        status: "invalidName"
      };
    }
  };
}
var qpc,
  zpc,
  uJv,
  dJv,
  Vpc,
  Kpc,
  hJv,
  Ypc,
  Xpc = L({
    "use-agent-status-branch-picker.react.js"() {
      "use strict";

      E(), _a(), Sd(), K6s(), kd(), qpc = {
        value: [],
        onChange: () => ({
          dispose: () => {}
        })
      }, zpc = {
        value: [],
        onChange: () => ({
          dispose: () => {}
        })
      }, uJv = {
        value: void 0,
        onChange: () => ({
          dispose: () => {}
        })
      }, dJv = {
        value: [],
        onChange: () => ({
          dispose: () => {}
        })
      }, Vpc = {
        status: "busy"
      }, Kpc = {
        status: "failed"
      }, hJv = {
        status: "busy"
      }, Ypc = {
        status: "failed"
      };
    }
  });
import { c as BbC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UbC(t) {
  const e = t?.branchActions?.branchMismatchRequest ?? mJv;
  return pJv(e);
}
function pJv(t) {
  const e = BbC(30),
    n = zu(t),
    i = n?.phase ?? "decision";
  let r;
  e[0] !== n ? (r = () => {
    n?.resolve({
      kind: "checkout",
      branchName: n.agentBranch
    });
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n ? (o = () => {
    n?.resolve({
      kind: "continue"
    });
  }, e[2] = n, e[3] = o) : o = e[3];
  const a = o;
  let l;
  e[4] !== n ? (l = () => {
    n?.resolve({
      kind: "dont-ask-again"
    });
  }, e[4] = n, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== n ? (u = () => {
    n?.dismiss();
  }, e[6] = n, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== n ? (h = () => {
    n?.resolve({
      kind: "move-to-cloud"
    });
  }, e[8] = n, e[9] = h) : h = e[9];
  const p = h;
  let f;
  e[10] !== n ? (f = N => {
    n?.conflictResolve?.(N);
  }, e[10] = n, e[11] = f) : f = e[11];
  const g = f,
    _ = n !== null && i !== "checking-out",
    b = n !== null && i === "checking-out" ? n.checkingOutOperation ?? "checkout" : null,
    y = n?.currentBranch ?? "",
    S = n?.agentBranch ?? "",
    k = n?.agentBranchExistsLocally ?? !0,
    w = n?.copy?.title,
    T = n?.copy?.description,
    I = n?.copy?.repoLabel,
    A = n?.respectDontAskAgain !== !1,
    P = n?.moveToCloud ?? fJv;
  let M;
  return e[12] !== s || e[13] !== g || e[14] !== d || e[15] !== c || e[16] !== p || e[17] !== a || e[18] !== i || e[19] !== k || e[20] !== w || e[21] !== T || e[22] !== I || e[23] !== A || e[24] !== P || e[25] !== _ || e[26] !== b || e[27] !== y || e[28] !== S ? (M = {
    visible: _,
    phase: i,
    checkoutInProgressOperation: b,
    currentBranch: y,
    agentBranch: S,
    agentBranchExistsLocally: k,
    title: w,
    description: T,
    repoLabel: I,
    showDontAskAgain: A,
    moveToCloud: P,
    onCheckout: s,
    onUseCurrentBranch: a,
    onDontAskAgain: c,
    onDismiss: d,
    onMoveToCloud: p,
    onConflictResolve: g
  }, e[12] = s, e[13] = g, e[14] = d, e[15] = c, e[16] = p, e[17] = a, e[18] = i, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A, e[24] = P, e[25] = _, e[26] = b, e[27] = y, e[28] = S, e[29] = M) : M = e[29], M;
}
var mJv,
  fJv,
  gJv = L({
    "use-branch-mismatch-tray.react.js"() {
      "use strict";

      E(), kd(), mJv = {
        value: null,
        onChange: () => ({
          dispose: () => {}
        })
      }, fJv = {
        kind: "ineligible"
      };
    }
  });
import { c as jbC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as Qpc, useState as $bC, useSyncExternalStore as HbC } from "./react-runtime/react/esm-index-production.js";
function WbC(t) {
  return t ? {
    worktreePath: vJv(t.data.agentLocation) ?? t.data.gitWorktree?.worktreePath,
    isCreatingWorktree: t.data.isCreatingWorktree === !0,
    localWorktreeSetupStatus: t.data.localWorktreeSetupState?.status
  } : {
    worktreePath: void 0,
    isCreatingWorktree: !1,
    localWorktreeSetupStatus: void 0
  };
}
function vJv(t) {
  return t?.type === "worktree" ? t.worktreePath : void 0;
}
function GbC({
  agentLocation: t,
  composerState: e
}) {
  return vJv(t) ?? e.worktreePath;
}
function qbC(t) {
  const e = jbC(6);
  let n;
  e[0] !== t ? (n = s => {
    const o = t?.onChange(s);
    return () => o?.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i;
  e[2] !== t?.value ? (i = () => t?.value, e[2] = t?.value, e[3] = i) : i = e[3];
  let r;
  return e[4] !== t?.value ? (r = () => t?.value, e[4] = t?.value, e[5] = r) : r = e[5], HbC(n, i, r);
}
function zbC({
  composerState: t,
  cursorManagedRoot: e,
  worktreePathsState: n
}) {
  const i = t.worktreePath;
  if (!i || t.isCreatingWorktree || t.localWorktreeSetupStatus === "setting-up" || t.localWorktreeSetupStatus === "running-script") return btn;
  const r = o9(i);
  return R0v({
    normalizedPath: r,
    normalizedRoot: e
  }) ? n.recentlyRemovedPaths.has(r) ? {
    isMissing: !0,
    missingWorktreePath: i
  } : !n.initialized || n.paths.has(r) ? btn : {
    isMissing: !0,
    missingWorktreePath: i
  } : btn;
}