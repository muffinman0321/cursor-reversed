function iyv(e) {
  const {
      id: t,
      onOpenChangeComplete: n,
      defaultSelectedValue: i = null,
      selectedValue: r,
      onSelectedValueChange: s,
      defaultInputValue: o,
      inputValue: a,
      open: c,
      defaultOpen: l = !1,
      selectionMode: u,
      onItemHighlighted: h,
      name: p,
      form: g,
      disabled: f = !1,
      readOnly: v = !1,
      required: b = !1,
      inputRef: y,
      grid: w = !1,
      items: E,
      filteredItems: x,
      filter: A,
      filterQuery: M,
      openOnInputClick: D = !0,
      autoHighlight: L = !1,
      keepHighlight: O = !1,
      highlightItemOnHover: F = !0,
      loopFocus: H = !0,
      itemToStringLabel: B,
      itemToStringValue: G,
      isItemEqualToValue: j = a1n,
      virtualized: q = !1,
      inline: z = !1,
      fillInputOnItemPress: Y = !0,
      modal: Z = !1,
      limit: X = -1,
      autoComplete: K = "list",
      formAutoComplete: Q,
      locale: te,
      submitOnItemClick: ee = !1
    } = e,
    {
      clearErrors: ne
    } = u_e(),
    {
      setDirty: oe,
      validityData: ce,
      setFilled: le,
      name: ue,
      disabled: de,
      setTouched: pe,
      setFocused: fe,
      validationMode: me,
      validation: Ce
    } = nq(),
    ye = IM(),
    ke = K6e({
      id: t
    }),
    Re = lfu({
      locale: te
    }),
    Ne = Array.isArray(E) ? null : E;
  if (Ne && typeof Ne.label != "function") throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems" : G_(100));
  const Ke = Ne ? Ne.data : E,
    qe = Ne?.value,
    je = qe ? void 0 : Ke,
    it = s0.useMemo(() => {
      if (!x || !qe) return;
      const Ns = ARi(x),
        go = Ns.map(qe);
      let va;
      return {
        values: go,
        findItem(Ic, qh) {
          if (!va) {
            va = new Map();
            for (let Nl = 0; Nl < go.length; Nl += 1) va.has(go[Nl]) || va.set(go[Nl], Ns[Nl]);
          }
          return eyv(va, Ic, qh);
        }
      };
    }, [x, qe]),
    Ge = s0.useMemo(() => Ne ? Ns => Ne.label(Ns, j, go => {
      const va = it?.findItem(go, j);
      return va != null ? Ne.itemLabel(va) : LZe(go, B);
    }) : B, [Ne, B, it, j]),
    Xe = s0.useMemo(() => Ne ? Object.assign(Ns => Ne.itemLabel(Ns), {
      selected: Ns => LZe(Ns, Ge)
    }) : B, [Ne, Ge, B]);
  function Be(Ns) {
    return LZe(Ns, Ge);
  }
  const [dt, et] = s0.useState(!1),
    [Qe, lt] = s0.useState(null),
    xe = s0.useRef(Qe),
    rt = s0.useRef([]),
    Ue = s0.useRef([]),
    mt = s0.useRef(null),
    at = s0.useRef(null),
    Je = s0.useRef(null),
    ht = s0.useRef(null),
    Ot = s0.useRef(null),
    Tt = s0.useRef(!0),
    Wt = s0.useRef(!1),
    Ht = s0.useRef(null),
    Pt = s0.useRef(null),
    Kt = s0.useRef(null),
    gt = s0.useRef(k9i),
    st = s0.useRef(null),
    tt = s0.useRef([]),
    St = s0.useRef(null),
    kt = de || f,
    bt = ue ?? p,
    Bt = u === "multiple",
    Xt = u === "single",
    tn = a !== void 0 || o !== void 0,
    ln = Ke !== void 0,
    an = x !== void 0;
  let pn;
  L === "always" ? pn = "always" : pn = L ? "input-change" : !1;
  const [In, Nn] = Nee({
      controlled: r,
      default: Bt ? i ?? ZU : i,
      name: "Combobox",
      state: "selectedValue"
    }),
    Ln = s0.useMemo(() => A === null ? () => !0 : A !== void 0 ? A : zbv(Re, Xe), [A, Re, Xe]),
    Ni = oF(() => tn ? o ?? "" : Xt ? Be(In) : "").current,
    [Hi, Qn] = Nee({
      controlled: a,
      default: Ni,
      name: "Combobox",
      state: "inputValue"
    }),
    [Bn, Ti] = Nee({
      controlled: c,
      default: l,
      name: "Combobox",
      state: "open"
    }),
    cr = TSs(Ke),
    _r = !Bn && Qe !== null ? Qe : String(Hi).trim(),
    Qr = Xt ? Be(In) : "",
    Dr = Xt && !dt && _r !== "" && Qr.length === _r.length && Re.contains(Qr, _r),
    si = Dr ? "" : M ?? _r,
    Pr = ln && an && Dr && (!Ne || Ne.hasValue(In, j)),
    Tr = s0.useMemo(() => Ke ? ARi(Ke) : ZU, [Ke]),
    wr = s0.useMemo(() => {
      if (x && !Pr) return x;
      if (!Ke) return ZU;
      if (cr) {
        const go = Ke,
          va = [];
        let Ic = 0;
        for (const qh of go) {
          if (X > -1 && Ic >= X) break;
          const Nl = X > -1 ? X - Ic : 1 / 0,
            ml = si === "" ? qh.items.slice(0, Nl) : [];
          if (si !== "") for (const au of qh.items) {
            if (ml.length >= Nl) break;
            Ln(au, si, Xe) && ml.push(au);
          }
          if (ml.length > 0) {
            const au = {
              ...qh,
              items: ml
            };
            va.push(au), Ic += ml.length;
          }
        }
        return va;
      }
      if (si === "") return X > -1 ? Tr.slice(0, X) : Tr;
      const Ns = [];
      for (const go of Tr) {
        if (X > -1 && Ns.length >= X) break;
        Ln(go, si, Xe) && Ns.push(go);
      }
      return Ns;
    }, [x, Pr, Ke, cr, si, X, Ln, Xe, Tr]),
    gs = s0.useMemo(() => {
      if (it && wr === x) return it.values;
      const Ns = ARi(wr);
      return qe ? Ns.map(go => qe(go)) : Ns;
    }, [wr, x, it, qe]),
    Er = oF(() => {
      let Ns = null;
      return z && Bn && ln && u !== "none" && (Ns = o1n(gs, In, j, Bt)), new kDe({
        id: ke,
        labelId: void 0,
        selectedValue: In,
        open: Bn,
        items: je,
        selectionMode: u,
        name: bt,
        form: g,
        disabled: kt,
        readOnly: v,
        required: b,
        grid: w,
        virtualized: q,
        openOnInputClick: D,
        itemToStringLabel: Ge,
        isItemEqualToValue: j,
        modal: Z,
        autoHighlight: pn,
        submitOnItemClick: ee,
        hasInputValue: tn,
        mounted: !1,
        forceMounted: !1,
        transitionStatus: "idle",
        inline: z,
        activeIndex: null,
        selectedIndex: Ns,
        popupProps: {},
        listProps: {},
        inputProps: {},
        triggerProps: {},
        itemProps: BE,
        positionerElement: null,
        listElement: null,
        popupId: void 0,
        triggerElement: null,
        inputElement: null,
        inputGroupElement: null,
        popupSide: null,
        openMethod: null,
        inputInsidePopup: !0,
        inputOwnsFormValue: u === "none"
      }, {
        onOpenChangeComplete: Bw,
        setOpen: Bw,
        setInputValue: Bw,
        setSelectedValue: Bw,
        setIndices: Bw,
        handleSelection: Bw,
        forceMount: Bw,
        requestSubmit: Bw,
        listRef: rt,
        labelsRef: Ue,
        popupRef: mt,
        emptyRef: Ot,
        inputRef: at,
        startDismissRef: Je,
        endDismissRef: ht,
        keyboardActiveRef: Tt,
        chipsContainerRef: Ht,
        clearRef: Pt,
        valuesRef: tt,
        pointerDownItemRef: St,
        selectionEventRef: Kt
      }, afu);
    }).current,
    so = u === "none" ? Hi : In,
    ss = s0.useMemo(() => u === "none" ? so : Array.isArray(In) ? In.map(Ns => N0e(Ns, G)) : N0e(In, G), [so, G, u, In]),
    ra = Dl(h),
    Vo = Dl(n),
    li = Er.useState("activeIndex"),
    gr = Er.useState("selectedIndex"),
    es = Er.useState("positionerElement"),
    Ra = Er.useState("listElement"),
    _c = Er.useState("triggerElement"),
    ji = Er.useState("inputElement"),
    hr = Er.useState("inputGroupElement"),
    Gi = Er.useState("inline"),
    bs = Er.useState("inputInsidePopup"),
    qo = Er.useState("inputOwnsFormValue"),
    Fa = Xt && !bs && Hi === Qr,
    ta = vN(_c),
    {
      mounted: Ss,
      setMounted: la,
      transitionStatus: xn
    } = o_e(Bn),
    {
      openMethod: An,
      triggerProps: Jn
    } = RSs(Bn),
    or = Dl(() => ss);
  U_t(bs ? ta : at, ke, so, or, !kt, p);
  const $n = Dl(() => {
      Ke ? Ue.current = gs.map(Be) : Er.set("forceMounted", !0);
    }),
    vi = Dl((Ns, go, va) => {
      if (go === -1) {
        if (gt.current === k9i) return;
        gt.current = k9i;
      } else gt.current = {
        value: Ns,
        index: go
      };
      ra(Ns, R_t(va, void 0, {
        index: go
      }));
    }),
    no = Dl(Ns => {
      const go = {};
      Ns.activeIndex !== void 0 && (go.activeIndex = Ns.activeIndex), Ns.selectedIndex !== void 0 && (go.selectedIndex = Ns.selectedIndex), Er.update(go);
      const va = Ns.activeIndex;
      if (va === void 0) return;
      const Ic = Ns.type || nL;
      va === null ? vi(void 0, -1, Ic) : vi(tt.current[va], va, Ic);
    }),
    oo = Dl((Ns, go) => {
      if (e.onInputValueChange?.(Ns, go), !go.isCanceled) {
        if (Wt.current = go.reason === Pse, go.reason === A_t) {
          Bn && Qe !== null && lt(null);
          const va = go.event,
            Ic = va.inputType;
          if (va.type === "compositionend" || Ic != null && Ic !== "" && Ic !== "insertReplacementText") {
            const Nl = Ns.trim() !== "";
            Nl && et(!0), st.current = {
              hasQuery: Nl
            };
            const ml = Er.state.listElement;
            if (!Er.state.virtualized && ml) {
              const au = mt.current;
              for (const Hl of dDe(ml.firstElementChild ?? ml)) {
                if (!Uk(Hl) || (au ? !Gm(au, Hl) : Hl.getAttribute("role") === "dialog")) break;
                if (Zbv(Hl)) {
                  Hl.scrollTop = 0;
                  break;
                }
              }
            }
            Nl && pn && Er.state.activeIndex == null && (Bn || Gi) && Er.set("activeIndex", 0);
          }
        } else go.reason === Pse && Ns === "" && Er.state.inputInsidePopup && (st.current = {
          hasQuery: !1,
          selection: !0
        });
        Qn(Ns);
      }
    }),
    jo = Dl(Ns => {
      const go = !Ns && bs && !Gi && Hi !== "" && (String(Hi).trim() === Qe || Hi === Qr);
      !Ns && (go || Hi === "" || Fa) && et(!1), lt(null), go && oo("", ih(Pse));
    }),
    qs = Dl((Ns, go) => {
      if (Bn !== Ns && (go.reason === RZe && ln && gs.length === 0 && !Ot.current && go.allowPropagation(), e.onOpenChange?.(Ns, go), !go.isCanceled && (Ns && Qe !== null && jo(go.reason === A_t), !Ns && dt && (Xt ? (Gi || lt(_r), _r === "" && et(!1)) : Bt && (Gi || lt(_r), bs && no({
        activeIndex: null
      }), (!bs || Gi) && oo("", ih(Pse, go.event, void 0, {
        isItemPress: go.reason === TDe
      })))), Ti(Ns), !Ns && bs && (go.reason === EDe || go.reason === s4t) && (pe(!0), fe(!1), me === "onBlur")))) {
        const va = u === "none" ? Hi : In;
        Ce.commit(va);
      }
    }),
    Ba = Dl((Ns, go) => {
      if (s?.(Ns, go), go.isCanceled) return;
      Nn(Ns), (u === "none" && mt.current && Y || Xt && !Er.state.inputInsidePopup) && oo(Be(Ns), ih(go.reason, go.event));
    }),
    Fc = Dl((Ns, go) => {
      const va = cF(Ns),
        Ic = Kt.current ?? Ns;
      Kt.current = null;
      const qh = ih(TDe, Ic),
        Nl = va?.closest("a")?.getAttribute("href");
      if (Nl) {
        Nl.startsWith("#") && qs(!1, qh);
        return;
      }
      if (Bt) {
        const ml = Array.isArray(In) ? In : [],
          au = xRi(ml, go, j),
          Hl = au ? swl(ml, go, j) : [...ml, go];
        if (Ba(Hl, qh), qh.isCanceled || !(at.current ? at.current.value.trim() !== "" : !1)) return;
        if (Er.state.inputInsidePopup) {
          oo("", ih(Pse, qh.event, void 0, {
            isItemPress: !0
          }));
          const cp = st.current;
          cp && !au && (cp.toggledValue = go);
        } else qs(!1, qh);
      } else {
        if (Ba(go, qh), qh.isCanceled) return;
        qs(!1, qh);
      }
    }),
    iu = Dl(() => {
      const Ns = Ce.inputRef.current?.form ?? Er.state.inputElement?.form;
      Ns && typeof Ns.requestSubmit == "function" && Ns.requestSubmit();
    }),
    gh = Dl(() => {
      if (la(!1), Vo?.(!1), et(!1), lt(null), no(u === "none" ? {
        activeIndex: null,
        selectedIndex: null
      } : {
        activeIndex: null
      }), Bt && at.current && at.current.value !== "" && !Wt.current && oo("", ih(Pse)), Xt) if (Er.state.inputInsidePopup) at.current && at.current.value !== "" && oo("", ih(Pse));else {
        const Ns = Be(In);
        at.current && at.current.value !== Ns && oo(Ns, ih(Ns === "" ? Pse : nL));
      }
    }),
    Kp = s0.useMemo(() => Gi && es ? {
      current: es.closest('[role="dialog"]')
    } : mt, [Gi, es]);
  hG({
    enabled: !e.actionsRef,
    open: Bn,
    ref: Kp,
    onComplete() {
      Bn || gh();
    }
  }), s0.useImperativeHandle(e.actionsRef, () => ({
    unmount: gh
  }), [gh]), Bl(function () {
    const go = xe.current !== null && Qe === null;
    if (xe.current = Qe, Bn && (!go || !ln) || (Bn || (St.current = null), u === "none")) return;
    const va = ln ? gs : tt.current;
    no({
      selectedIndex: o1n(va, In, j, Bt)
    });
  }, [Bn, Qe, In, u, Bt, ln, gs, j, no]), Bl(() => {
    Ke && (tt.current = gs, rt.current.length = gs.length);
  }, [Ke, gs]), Bl(() => {
    const Ns = st.current;
    if (Ns) {
      const au = Bn || Gi || Er.state.positionerElement?.hidden === !1;
      if (Ns.hasQuery) pn && au && Er.set("activeIndex", 0), st.current = null;else if (String(Hi).trim() === "" && (st.current = null, au)) {
        const Hl = Ns.selection;
        pn === "always" && !Hl && Er.state.selectionMode === "none" && Er.set("activeIndex", 0), queueMicrotask(() => {
          if (!Er.state.open && !Er.state.inline || at.current && at.current.value.trim() !== "") return;
          const Vu = Er.state.selectedValue,
            cp = Er.state.selectionMode === "multiple";
          if (cp && Array.isArray(Vu) ? Vu.length > 0 : Er.state.selectionMode !== "none" && Vu != null) {
            const Bp = ln || an ? gs : tt.current,
              Sv = g4t(Bp, Ns.toggledValue, Er.state.isItemEqualToValue);
            Er.set("activeIndex", Sv !== -1 ? Sv : o1n(Bp, Vu, Er.state.isItemEqualToValue, cp));
          } else Hl ? Er.set("activeIndex", null) : pn === "always" && Er.set("activeIndex", 0);
        });
      }
    }
    if (!Bn && !Gi) return;
    const va = ln || an ? gs : tt.current,
      Ic = Er.state.activeIndex;
    if (Ic == null) {
      if (pn === "always" && va.length > 0) {
        Er.set("activeIndex", 0);
        return;
      }
      vi(void 0, -1, nL);
      return;
    }
    if (Ic >= va.length) {
      vi(void 0, -1, nL), Er.set("activeIndex", null);
      return;
    }
    const qh = va[Ic],
      Nl = gt.current.value,
      ml = Nl !== E9s && l_e(qh, Nl, Er.state.isItemEqualToValue);
    (gt.current.index !== Ic || !ml) && vi(qh, Ic, nL);
  }, [li, pn, vi, an, ln, gs, Gi, Bn, Er, Hi]), Bl(() => {
    if (u === "none") {
      le(String(Hi) !== "");
      return;
    }
    le(Bt ? Array.isArray(In) && In.length > 0 : In != null);
  }, [le, u, Hi, In, Bt]), s0.useEffect(() => {
    ln && pn && gs.length === 0 && no({
      activeIndex: null
    });
  }, [ln, pn, gs.length, no]);
  function na() {
    Bn && _r !== "" && _r !== String(Ni) && !Fa && et(!0);
  }
  function Zc() {
    Bn && Qe !== null && jo(!1);
  }
  let pl = !1;
  function ia() {
    !pl && Hi !== Qr && (pl = !0, oo(Qr, ih(nL)));
  }
  function Ll() {
    u !== "none" && (ne(bt), oe(iwl(In, ce.initialValue, j)), Ce.change(In), Xt && !tn && !bs && ia());
  }
  function om() {
    Xt && !tn && !bs && !dt && ia();
  }
  function am() {
    u === "none" && (ne(bt), oe(Hi !== ce.initialValue), Ce.change(Hi));
  }
  nde(_r, na), nde(Bn, Zc), nde(In, Ll), nde(Qr, om), nde(Ke, om), nde(Hi, am);
  const Ro = Ukl({
      open: Gi ? !0 : Bn,
      onOpenChange: qs,
      elements: {
        reference: bs ? _c : ji,
        floating: es
      }
    }),
    zl = w ? "grid" : "listbox",
    th = Bn || Gi,
    Mh = th ? "true" : "false",
    sh = s0.useMemo(() => {
      const Ns = ji?.tagName === "INPUT",
        go = ji == null || Ns,
        va = go || th,
        Ic = go ? {
          autoComplete: "off",
          spellCheck: "false",
          autoCorrect: "off",
          autoCapitalize: "none"
        } : {};
      return va && (Ic.role = "combobox", Ic["aria-expanded"] = Mh, Ic["aria-haspopup"] = zl, Ic["aria-controls"] = th ? Ra?.id : void 0, Ic["aria-autocomplete"] = v ? "none" : K), {
        reference: Ic,
        floating: {
          role: "presentation"
        }
      };
    }, [ji, th, Mh, zl, Ra?.id, K, v]),
    Xv = P_t(Ro, {
      enabled: !kt && D,
      event: "mousedown-only",
      toggle: !1,
      touchOpenDelay: bs ? 0 : 100,
      reason: pSl
    }),
    Ha = N_t(Ro, {
      enabled: !kt && !Gi,
      outsidePressEvent: {
        mouse: "sloppy",
        touch: "intentional"
      },
      bubbles: Gi ? !0 : void 0,
      outsidePress(Ns) {
        const go = cF(Ns);
        return !Gm(_c, go) && !Gm(Pt.current, go) && !Gm(Ht.current, go) && !Gm(hr, go);
      }
    }),
    ch = vSs(Ro, {
      enabled: !kt,
      id: ke,
      listRef: rt,
      activeIndex: li,
      selectedIndex: gr,
      virtual: !0,
      loopFocus: H,
      allowEscape: H && !pn,
      focusItemOnOpen: dt || u === "none" && !pn ? !1 : "auto",
      focusItemOnHover: F,
      resetOnPointerLeave: !O,
      orientation: w ? "horizontal" : void 0,
      rtl: ye === "rtl",
      disabledIndices: ZU,
      grid: w ? Gbv : void 0,
      onNavigate(Ns, go) {
        !go && !Bn || xn === "ending" || no(go ? {
          activeIndex: Ns,
          type: Tt.current ? a4t : Pys
        } : {
          activeIndex: Ns
        });
      }
    }),
    tp = s0.useMemo(() => QU(ch.reference, {
      onKeyDown(Ns) {
        w && Er.state.activeIndex == null && (Ns.key === "ArrowLeft" || Ns.key === "ArrowRight") && Ns.preventBaseUIHandler();
      }
    }, Ha.reference, Xv.reference, sh.reference), [ch.reference, Ha.reference, Xv.reference, sh.reference, w, Er]),
    J_ = s0.useMemo(() => QU(DZe, Ha.floating), [Ha.floating]),
    sk = s0.useMemo(() => QU(ch.floating, sh.floating), [ch.floating, sh.floating]),
    ex = s0.useMemo(() => {
      const Ns = ch.item;
      return Ns ? {
        ...Ns,
        onFocus: void 0
      } : BE;
    }, [ch.item]);
  Er.useContextCallback("setOpen", qs), Er.useContextCallback("setInputValue", oo), Er.useContextCallback("setSelectedValue", Ba), Er.useContextCallback("setIndices", no), Er.useContextCallback("handleSelection", Fc), Er.useContextCallback("forceMount", $n), Er.useContextCallback("requestSubmit", iu), Er.useContextCallback("onOpenChangeComplete", n), jyl(() => {
    Er.update({
      inline: z,
      popupProps: J_,
      listProps: sk,
      inputProps: tp,
      triggerProps: Jn,
      itemProps: ex
    });
  });
  const Gg = {
    id: ke,
    selectedValue: In,
    open: Bn,
    mounted: Ss,
    transitionStatus: xn,
    items: je,
    inline: z,
    popupProps: J_,
    listProps: sk,
    inputProps: tp,
    triggerProps: Jn,
    itemProps: ex,
    openMethod: An,
    selectionMode: u,
    name: bt,
    form: g,
    disabled: kt,
    readOnly: v,
    required: b,
    grid: w,
    virtualized: q,
    openOnInputClick: D,
    itemToStringLabel: Ge,
    modal: Z,
    autoHighlight: pn,
    isItemEqualToValue: j,
    submitOnItemClick: ee,
    hasInputValue: tn
  };
  Bl(() => {
    Er.update({
      ...Gg,
      inputOwnsFormValue: u === "none" && (z || !Er.state.inputInsidePopup)
    });
  }, [Er, ...Object.values(Gg)]);
  const ir = xse(y, Ce.inputRef),
    Hn = s0.useMemo(() => ({
      query: _r,
      hasItems: ln,
      filteredItems: wr,
      flatFilteredValues: gs
    }), [_r, ln, wr, gs]),
    Br = s0.useMemo(() => Array.isArray(so) ? "" : N0e(so, G), [so, G]),
    Ys = Bt && Array.isArray(In) && In.length > 0,
    Xo = Bt || u === "none" && qo ? void 0 : bt,
    as = s0.useMemo(() => !Bt || !Array.isArray(In) || !bt ? null : In.map(Ns => {
      const go = N0e(Ns, G);
      return FSt("input", {
        type: "hidden",
        form: g,
        name: bt,
        value: go,
        disabled: kt
      }, go);
    }), [Bt, In, g, bt, G, kt]),
    Kl = nyv(s0.Fragment, {
      children: [e.children, FSt("input", {
        ...Ce.getValidationProps(kt, {
          onFocus() {
            if (bs) {
              _c?.focus();
              return;
            }
            (at.current || _c)?.focus();
          },
          onChange(Ns) {
            if (Ns.nativeEvent.defaultPrevented || kt || v) return;
            const go = Ns.currentTarget.value,
              va = go.toLowerCase(),
              Ic = ih(nL, Ns.nativeEvent),
              qh = () => tt.current.findIndex(ml => N0e(ml, G).toLowerCase() === va || Be(ml).toLowerCase() === va);
            function Nl() {
              if (Bt) return;
              if (u === "none") {
                oo(go, Ic);
                return;
              }
              let ml = qh();
              ml === -1 && (ml = tt.current.findIndex((Hl, Vu) => {
                const cp = Ue.current[Vu];
                return cp != null && cp.toLowerCase() === va;
              }));
              const au = ml === -1 ? void 0 : tt.current[ml];
              au != null && Ba?.(au, Ic);
            }
            Xt && ($n(), Ke && qh() === -1 && Er.set("forceMounted", !0)), queueMicrotask(Nl);
          }
        }),
        id: ke && Xo == null ? `${ke}-hidden-input` : void 0,
        form: g,
        name: Xo,
        autoComplete: Q,
        disabled: kt,
        required: b && !Ys,
        readOnly: v,
        value: Br,
        ref: ir,
        style: Xo ? T_t : xZe,
        tabIndex: -1,
        "aria-hidden": !0,
        suppressHydrationWarning: !0
      }), as]
    });
  return FSt(v9i.Provider, {
    value: Er,
    children: FSt(_9i.Provider, {
      value: Ro,
      children: FSt(y9i.Provider, {
        value: ln,
        children: FSt(b9i.Provider, {
          value: Hn,
          children: FSt(S9i.Provider, {
            value: Hi,
            children: Kl
          })
        })
      })
    })
  });
}
var ryv = W({
  "AriaCombobox.js"() {
    I(), Ey(), n_e(), of(), Vyl(), ay(), Hve(), SDe(), AZe(), R$(), e0(), Uw(), jbv(), Zy(), nte(), qbv(), pG(), mG(), $_t(), d_e(), Y6e(), C9s(), Xbv(), a_e(), c1n(), Qbv(), NZe(), f4t(), PZe(), Jbv(), JU(), tyv(), Q6e(), i_(), fN(), $kl(), L_t(), O_t(), _Ss(), Ase(), W5();
  }
});
import "./react-runtime/react/esm-index-production.js";
import { jsx as syv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ufu(e) {
  const {
    multiple: t = !1,
    defaultValue: n,
    value: i,
    onValueChange: r,
    autoComplete: s,
    ...o
  } = e;
  return syv(iyv, {
    ...o,
    selectionMode: t ? "multiple" : "single",
    selectedValue: i,
    defaultSelectedValue: n,
    onSelectedValueChange: r,
    formAutoComplete: s
  });
}
var oyv = W({
    "ComboboxRoot.js"() {
      I(), ryv();
    }
  }),
  dfu,
  hfu,
  ayv = W({
    "ComboboxInputDataAttributes.js"() {
      I(), dfu = "data-popup-side", hfu = "data-list-empty";
    }
  }),
  I9s,
  pfu = W({
    "stateAttributesMapping.js"() {
      I(), F6(), rX(), ayv(), I9s = {
        ...k_t,
        ...Nse,
        popupSide: e => e ? {
          [dfu]: e
        } : null,
        listEmpty: e => e ? {
          [hfu]: ""
        } : null
      };
    }
  });
import * as mfu from "./react-runtime/react/esm-index-production.js";
function cyv() {
  return mfu.useContext(x9s);
}
var x9s,
  lyv = W({
    "ComboboxChipsContext.js"() {
      I(), x9s = mfu.createContext(void 0), process.env.NODE_ENV !== "production" && (x9s.displayName = "ComboboxChipsContext");
    }
  });
import * as gfu from "./react-runtime/react/esm-index-production.js";
function A9s(e) {
  const t = gfu.useContext(w9i);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component" : G_(21));
  return t;
}
var w9i,
  C9i = W({
    "ComboboxPositionerContext.js"() {
      I(), Ey(), w9i = gfu.createContext(void 0), process.env.NODE_ENV !== "production" && (w9i.displayName = "ComboboxPositionerContext");
    }
  });
import * as uyv from "./react-runtime/react/esm-index-production.js";
import { jsx as dyv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var T9i,
  ffu = W({
    "ComboboxInternalDismissButton.js"() {
      I(), Hve(), AZe(), Zy(), nte(), P$(), i_(), T9i = uyv.forwardRef(function (t, n) {
        const i = Gde(),
          {
            buttonRef: r,
            getButtonProps: s
          } = D$({
            native: !1
          }),
          o = xse(n, r);
        function a(l) {
          i.context.setOpen(!1, ih(E0n, l.nativeEvent, l.currentTarget));
        }
        const c = s({
          onClick: a
        });
        return dyv("span", {
          ref: o,
          ...c,
          "aria-label": "Dismiss",
          tabIndex: void 0,
          style: T_t
        });
      }), process.env.NODE_ENV !== "production" && (T9i.displayName = "ComboboxInternalDismissButton");
    }
  });
function vfu(e) {
  const t = e.useState("mounted"),
    n = e.useState("popupSide"),
    i = e.useState("positionerElement");
  return t && i ? n : null;
}
function E9i() {
  return o$t().filteredItems.length === 0;
}
function hyv(e) {
  return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function pyv(e, t) {
  const n = e >= t - 1 ? t - 2 : e;
  return n >= 0 ? n : void 0;
}
function _fu(e, t, n) {
  const i = e.context.listRef.current[t];
  i && (e.context.selectionEventRef.current = n, i.click(), e.context.selectionEventRef.current = null);
}
var lRn = W({
  "parts.js"() {
    I(), nte();
  }
});
import * as a$t from "./react-runtime/react/esm-index-production.js";
import { jsx as bfu, jsxs as myv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var R9s,
  gyv = W({
    "ComboboxInput.js"() {
      I(), ay(), TR(), mp(), nte(), pfu(), mG(), rX(), QY(), lyv(), C9i(), Zy(), JU(), ffu(), lRn(), i_(), eX(), _Ze(), X6e(), R9s = a$t.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            disabled: s = !1,
            id: o,
            style: a,
            ...c
          } = t,
          {
            state: l,
            disabled: u,
            setTouched: h,
            setFocused: p,
            validationMode: g,
            validation: f
          } = nq(),
          {
            labelId: v
          } = ZY(),
          b = cyv(),
          w = !!A9s(!0),
          E = Gde(),
          x = ofu(),
          A = IM(),
          M = E.useState("required"),
          D = E.useState("disabled"),
          L = E.useState("readOnly"),
          O = E.useState("name"),
          F = E.useState("form"),
          H = E.useState("selectionMode"),
          B = E.useState("autoHighlight"),
          G = E.useState("inputProps"),
          j = E.useState("triggerProps"),
          q = E.useState("open"),
          z = E.useState("mounted"),
          Y = E.useState("selectedValue"),
          Z = E.useState("id"),
          X = E.useState("inline"),
          K = E.useState("modal"),
          Q = !!B,
          te = vfu(E),
          ee = u || D || s,
          ne = E9i(),
          oe = w || X,
          ce = !oe || K,
          le = CR(o ?? (oe ? void 0 : Z)),
          ue = w ? kSs : l,
          [de, pe] = a$t.useState(null),
          fe = a$t.useRef(!1),
          me = a$t.useRef(null),
          Ce = a$t.useRef(!1),
          ye = H === "none" && !w,
          ke = Dl(Xe => {
            const Be = w || E.state.inline;
            Be && !E.state.hasInputValue && E.context.setInputValue("", ih(nL)), E.update({
              inputElement: Xe,
              inputInsidePopup: Be,
              inputOwnsFormValue: ye
            });
          }),
          Re = w ? c : f.getValidationProps(ee, c);
        function Ne() {
          E.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type: E.context.keyboardActiveRef.current ? a4t : Pys
          });
        }
        function Ke() {
          E.context.keyboardActiveRef.current = !1;
        }
        const qe = {
          ...ue,
          open: q,
          disabled: ee,
          readOnly: L,
          popupSide: te,
          listEmpty: ne
        };
        function je(Xe) {
          if (!b) return;
          let Be;
          const {
              highlightedChipIndex: dt
            } = b,
            et = b.chipsRef.current.length,
            [Qe, lt] = hyv(A);
          return dt !== void 0 ? (Xe.key === Qe ? (Xe.preventDefault(), dt > 0 ? Be = dt - 1 : Be = void 0) : Xe.key === lt ? (Xe.preventDefault(), dt < et - 1 ? Be = dt + 1 : Be = void 0) : (Xe.key === "Backspace" || Xe.key === "Delete") && (Xe.preventDefault(), Be = pyv(dt, Y.length), Ne()), Be) : (Xe.key === Qe && (Xe.currentTarget.selectionStart ?? 0) === 0 && Y.length > 0 && (Xe.preventDefault(), Be = et > 0 ? et - 1 : void 0), Be);
        }
        const it = pp("input", t, {
            state: qe,
            ref: [n, E.context.inputRef, ke],
            props: [G, j, {
              value: de ?? x,
              "aria-readonly": L || void 0,
              "aria-required": M || void 0,
              "aria-labelledby": v,
              disabled: ee,
              readOnly: L,
              required: H === "none" ? M : void 0,
              form: F,
              ...(ye && O && {
                name: O
              }),
              id: le,
              onFocus() {
                if (p(!0), !X || !Ce.current) return;
                Ce.current = !1;
                const Xe = me.current;
                Xe == null || !Object.hasOwn(E.context.valuesRef.current, Xe) || E.context.setIndices({
                  activeIndex: Xe
                });
              },
              onBlur() {
                h(!0), p(!1);
                const Xe = E.state.activeIndex;
                if (X && Xe !== null && B !== "always" && (me.current = Xe, Ce.current = !0, E.context.setIndices({
                  activeIndex: null
                })), g === "onBlur") {
                  const Be = H === "none" ? x : Y;
                  f.commit(Be);
                }
              },
              onCompositionStart(Xe) {
                X6t || (fe.current = !0, pe(Xe.currentTarget.value));
              },
              onCompositionEnd(Xe) {
                fe.current = !1;
                const Be = Xe.currentTarget.value;
                pe(null), E.context.setInputValue(Be, ih(A_t, Xe.nativeEvent));
              },
              onChange(Xe) {
                const Be = Xe.nativeEvent,
                  dt = Be.inputType,
                  et = !dt || dt === "insertReplacementText",
                  Qe = fe.current || !et;
                function lt(mt) {
                  L || ee || !mt || !Qe || (E.context.setOpen(!0, ih(A_t, Be)), Q || Ne());
                }
                if (fe.current) {
                  const mt = Xe.currentTarget.value;
                  pe(mt), mt === "" && !E.state.openOnInputClick && !E.state.inputInsidePopup && E.context.setOpen(!1, ih(Pse, Be));
                  const at = mt.trim(),
                    Je = Q && at !== "";
                  lt(at), q && E.state.activeIndex !== null && !Je && Ne();
                  return;
                }
                const xe = ih(A_t, Be);
                if (E.context.setInputValue(Xe.currentTarget.value, xe), xe.isCanceled) return;
                const rt = Xe.currentTarget.value === "",
                  Ue = ih(Pse, Be);
                rt && !E.state.inputInsidePopup && (H === "single" && E.context.setSelectedValue(null, Ue), E.state.openOnInputClick || E.context.setOpen(!1, Ue)), lt(Xe.currentTarget.value.trim()), q && E.state.activeIndex !== null && !Q && Ne();
              },
              onKeyDown(Xe) {
                if (Xe.ctrlKey || Xe.shiftKey || Xe.altKey || Xe.metaKey) return;
                if (E.context.keyboardActiveRef.current = !0, ee || L) {
                  L && Xe.key === "Enter" && q && E.state.activeIndex !== null && t8(Xe);
                  return;
                }
                const Be = Xe.currentTarget,
                  dt = Be.scrollWidth - Be.clientWidth,
                  et = A === "rtl";
                if (Xe.key === "Home") {
                  t8(Xe);
                  const xe = sys && et ? Be.value.length : 0;
                  Be.setSelectionRange(xe, xe), Be.scrollLeft = 0;
                  return;
                }
                if (Xe.key === "End") {
                  t8(Xe);
                  const xe = sys && et ? 0 : Be.value.length;
                  Be.setSelectionRange(xe, xe), Be.scrollLeft = et ? -dt : dt;
                  return;
                }
                if (!z && Xe.key === "Escape") {
                  const xe = H === "multiple" && Array.isArray(Y) ? Y.length === 0 : Y === null,
                    rt = ih(RZe, Xe.nativeEvent),
                    Ue = H === "multiple" ? [] : null;
                  E.context.setInputValue("", rt), E.context.setSelectedValue(Ue, rt), !xe && !E.state.inline && !rt.isPropagationAllowed && Xe.stopPropagation();
                  return;
                }
                if (b && Xe.key === "Backspace" && Be.value === "" && b.highlightedChipIndex === void 0 && Array.isArray(Y) && Y.length > 0) {
                  const xe = b.chipsRef.current.length,
                    rt = xe > 0 ? xe - 1 : Y.length - 1,
                    Ue = Y.filter((mt, at) => at !== rt);
                  Ne(), E.context.setSelectedValue(Ue, ih(nL, Xe.nativeEvent));
                  return;
                }
                const Qe = b?.highlightedChipIndex !== void 0,
                  lt = je(Xe);
                if (b?.setHighlightedChipIndex(lt), lt !== void 0 ? b?.chipsRef.current[lt]?.focus() : Qe && E.context.inputRef.current?.focus(), Xe.which !== 229 && Xe.key === "Enter" && q) {
                  const xe = E.state.activeIndex,
                    rt = Xe.nativeEvent;
                  if (xe === null) {
                    if (X) return;
                    E.context.setOpen(!1, ih(nL, rt));
                    return;
                  }
                  t8(Xe), _fu(E, xe, rt);
                }
              },
              onPointerMove: Ke,
              onPointerDown: Ke
            }, Re],
            stateAttributesMapping: I9s
          }),
          Ge = w ? bfu(s1n.Provider, {
            value: wSs,
            children: it
          }) : it;
        return myv(a$t.Fragment, {
          children: [q && ce && bfu(T9i, {
            ref: E.context.startDismissRef
          }), Ge]
        });
      }), process.env.NODE_ENV !== "production" && (R9s.displayName = "ComboboxInput");
    }
  });
import * as yfu from "./react-runtime/react/esm-index-production.js";