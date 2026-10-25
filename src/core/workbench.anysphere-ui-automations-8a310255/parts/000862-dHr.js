function dHr(r) {
  const {
      id: e,
      onOpenChangeComplete: a,
      defaultSelectedValue: s = null,
      selectedValue: l,
      onSelectedValueChange: u,
      defaultInputValue: p,
      inputValue: m,
      open: b,
      defaultOpen: g = !1,
      selectionMode: _,
      onItemHighlighted: k,
      name: x,
      form: C,
      disabled: E = !1,
      readOnly: A = !1,
      required: $ = !1,
      inputRef: I,
      grid: R = !1,
      items: M,
      filteredItems: P,
      filter: j,
      filterQuery: L,
      openOnInputClick: z = !0,
      autoHighlight: B = !1,
      keepHighlight: F = !1,
      highlightItemOnHover: q = !0,
      loopFocus: H = !0,
      itemToStringLabel: Z,
      itemToStringValue: V,
      isItemEqualToValue: K = aOe,
      virtualized: X = !1,
      inline: J = !1,
      fillInputOnItemPress: te = !0,
      modal: ne = !1,
      limit: ie = -1,
      autoComplete: W = "list",
      formAutoComplete: oe,
      locale: le,
      submitOnItemClick: Q = !1
    } = r,
    {
      clearErrors: ce
    } = g8(),
    {
      setDirty: de,
      validityData: pe,
      setFilled: ye,
      name: ue,
      disabled: ge,
      setTouched: we,
      setFocused: Ce,
      validationMode: Ae,
      validation: Se
    } = Bg(),
    je = Bd(),
    He = z$({
      id: e
    }),
    Ue = RRi({
      locale: le
    }),
    et = Array.isArray(M) ? null : M;
  if (et && typeof et.label != "function") throw new Error("Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems");
  const ut = et ? et.data : M,
    nt = et?.value,
    Ve = nt ? void 0 : ut,
    Ie = al.useMemo(() => {
      if (!P || !nt) return;
      const xi = gee(P),
        Ki = xi.map(nt);
      let Hs;
      return {
        values: Ki,
        findItem(Zc, Cd) {
          if (!Hs) {
            Hs = new Map();
            for (let Eu = 0; Eu < Ki.length; Eu += 1) Hs.has(Ki[Eu]) || Hs.set(Ki[Eu], xi[Eu]);
          }
          return cOe(Hs, Zc, Cd);
        }
      };
    }, [P, nt]),
    De = al.useMemo(() => et ? xi => et.label(xi, K, Ki => {
      const Hs = Ie?.findItem(Ki, K);
      return Hs != null ? et.itemLabel(Hs) : KC(Ki, Z);
    }) : Z, [et, Z, Ie, K]),
    Ze = al.useMemo(() => et ? Object.assign(xi => et.itemLabel(xi), {
      selected: i(xi => KC(xi, De), "selected")
    }) : Z, [et, De, Z]);
  function Ge(xi) {
    return KC(xi, De);
  }
  i(Ge, "stringifyValueLabel");
  const [at, Me] = al.useState(!1),
    [We, re] = al.useState(null),
    Je = al.useRef(We),
    rt = al.useRef([]),
    lt = al.useRef([]),
    Fe = al.useRef(null),
    ze = al.useRef(null),
    Re = al.useRef(null),
    vt = al.useRef(null),
    Rt = al.useRef(null),
    ht = al.useRef(!0),
    wt = al.useRef(!1),
    dn = al.useRef(null),
    Vt = al.useRef(null),
    bn = al.useRef(null),
    St = al.useRef(LJt),
    qt = al.useRef(null),
    fn = al.useRef([]),
    Rn = al.useRef(null),
    Hn = ge || E,
    Gt = ue ?? x,
    vn = _ === "multiple",
    On = _ === "single",
    Bn = m !== void 0 || p !== void 0,
    pr = ut !== void 0,
    on = P !== void 0;
  let zn;
  B === "always" ? zn = "always" : zn = B ? "input-change" : !1;
  const [gn, Ke] = c3({
      controlled: l,
      default: vn ? s ?? w0 : s,
      name: "Combobox",
      state: "selectedValue"
    }),
    $r = al.useMemo(() => j === null ? () => !0 : j !== void 0 ? j : PJt(Ue, Ze), [j, Ue, Ze]),
    Dr = Km(() => Bn ? p ?? "" : On ? Ge(gn) : "").current,
    [Hi, Vn] = c3({
      controlled: m,
      default: Dr,
      name: "Combobox",
      state: "inputValue"
    }),
    [mr, Ji] = c3({
      controlled: b,
      default: g,
      name: "Combobox",
      state: "open"
    }),
    Ca = oOe(ut),
    fa = !mr && We !== null ? We : String(Hi).trim(),
    po = On ? Ge(gn) : "",
    fs = On && !at && fa !== "" && po.length === fa.length && Ue.contains(po, fa),
    to = fs ? "" : L ?? fa,
    Dc = pr && on && fs && (!et || et.hasValue(gn, K)),
    Zo = al.useMemo(() => ut ? gee(ut) : w0, [ut]),
    bo = al.useMemo(() => {
      if (P && !Dc) return P;
      if (!ut) return w0;
      if (Ca) {
        const Ki = ut,
          Hs = [];
        let Zc = 0;
        for (const Cd of Ki) {
          if (ie > -1 && Zc >= ie) break;
          const Eu = ie > -1 ? ie - Zc : 1 / 0,
            Il = to === "" ? Cd.items.slice(0, Eu) : [];
          if (to !== "") for (const Pn of Cd.items) {
            if (Il.length >= Eu) break;
            $r(Pn, to, Ze) && Il.push(Pn);
          }
          if (Il.length > 0) {
            const Pn = {
              ...Cd,
              items: Il
            };
            Hs.push(Pn), Zc += Il.length;
          }
        }
        return Hs;
      }
      if (to === "") return ie > -1 ? Zo.slice(0, ie) : Zo;
      const xi = [];
      for (const Ki of Zo) {
        if (ie > -1 && xi.length >= ie) break;
        $r(Ki, to, Ze) && xi.push(Ki);
      }
      return xi;
    }, [P, Dc, ut, Ca, to, ie, $r, Ze, Zo]),
    yo = al.useMemo(() => {
      if (Ie && bo === P) return Ie.values;
      const xi = gee(bo);
      return nt ? xi.map(Ki => nt(Ki)) : xi;
    }, [bo, P, Ie, nt]),
    xn = Km(() => {
      let xi = null;
      return J && mr && pr && _ !== "none" && (xi = hee(yo, gn, K, vn)), new Eq({
        id: He,
        labelId: void 0,
        selectedValue: gn,
        open: mr,
        items: Ve,
        selectionMode: _,
        name: Gt,
        form: C,
        disabled: Hn,
        readOnly: A,
        required: $,
        grid: R,
        virtualized: X,
        openOnInputClick: z,
        itemToStringLabel: De,
        isItemEqualToValue: K,
        modal: ne,
        autoHighlight: zn,
        submitOnItemClick: Q,
        hasInputValue: Bn,
        mounted: !1,
        forceMounted: !1,
        transitionStatus: "idle",
        inline: J,
        activeIndex: null,
        selectedIndex: xi,
        popupProps: {},
        listProps: {},
        inputProps: {},
        triggerProps: {},
        itemProps: yl,
        positionerElement: null,
        listElement: null,
        popupId: void 0,
        triggerElement: null,
        inputElement: null,
        inputGroupElement: null,
        popupSide: null,
        openMethod: null,
        inputInsidePopup: !0,
        inputOwnsFormValue: _ === "none"
      }, {
        onOpenChangeComplete: ec,
        setOpen: ec,
        setInputValue: ec,
        setSelectedValue: ec,
        setIndices: ec,
        handleSelection: ec,
        forceMount: ec,
        requestSubmit: ec,
        listRef: rt,
        labelsRef: lt,
        popupRef: Fe,
        emptyRef: Rt,
        inputRef: ze,
        startDismissRef: Re,
        endDismissRef: vt,
        keyboardActiveRef: ht,
        chipsContainerRef: dn,
        clearRef: Vt,
        valuesRef: fn,
        pointerDownItemRef: Rn,
        selectionEventRef: bn
      }, NRi);
    }).current,
    ca = _ === "none" ? Hi : gn,
    pi = al.useMemo(() => _ === "none" ? ca : Array.isArray(gn) ? gn.map(xi => d6(xi, V)) : d6(gn, V), [ca, V, _, gn]),
    Pr = Hr(k),
    qa = Hr(a),
    Na = xn.useState("activeIndex"),
    Jo = xn.useState("selectedIndex"),
    xs = xn.useState("positionerElement"),
    Fc = xn.useState("listElement"),
    kc = xn.useState("triggerElement"),
    Ud = xn.useState("inputElement"),
    mc = xn.useState("inputGroupElement"),
    as = xn.useState("inline"),
    fc = xn.useState("inputInsidePopup"),
    af = xn.useState("inputOwnsFormValue"),
    Cr = On && !fc && Hi === po,
    so = rf(kc),
    {
      mounted: Ts,
      setMounted: hs,
      transitionStatus: r2
    } = xw(mr),
    {
      openMethod: od,
      triggerProps: Su
    } = $De(mr),
    of = Hr(() => pi);
  XQ(fc ? so : ze, He, ca, of, !Hn, x);
  const Tp = Hr(() => {
      ut ? lt.current = yo.map(Ge) : xn.set("forceMounted", !0);
    }),
    Kl = Hr((xi, Ki, Hs) => {
      if (Ki === -1) {
        if (St.current === LJt) return;
        St.current = LJt;
      } else St.current = {
        value: xi,
        index: Ki
      };
      Pr(xi, Xer(Hs, void 0, {
        index: Ki
      }));
    }),
    Xl = Hr(xi => {
      const Ki = {};
      xi.activeIndex !== void 0 && (Ki.activeIndex = xi.activeIndex), xi.selectedIndex !== void 0 && (Ki.selectedIndex = xi.selectedIndex), xn.update(Ki);
      const Hs = xi.activeIndex;
      if (Hs === void 0) return;
      const Zc = xi.type || fr.none;
      Hs === null ? Kl(void 0, -1, Zc) : Kl(fn.current[Hs], Hs, Zc);
    }),
    Xp = Hr((xi, Ki) => {
      if (r.onInputValueChange?.(xi, Ki), !Ki.isCanceled) {
        if (wt.current = Ki.reason === fr.inputClear, Ki.reason === fr.inputChange) {
          mr && We !== null && re(null);
          const Hs = Ki.event,
            Zc = Hs.inputType;
          if (Hs.type === "compositionend" || Zc != null && Zc !== "" && Zc !== "insertReplacementText") {
            const Eu = xi.trim() !== "";
            Eu && Me(!0), qt.current = {
              hasQuery: Eu
            };
            const Il = xn.state.listElement;
            if (!xn.state.virtualized && Il) {
              const Pn = Fe.current;
              for (const Er of RS(Il.firstElementChild ?? Il)) {
                if (!bc(Er) || (Pn ? !Fa(Pn, Er) : Er.getAttribute("role") === "dialog")) break;
                if (lHr(Er)) {
                  Er.scrollTop = 0;
                  break;
                }
              }
            }
            Eu && zn && xn.state.activeIndex == null && (mr || as) && xn.set("activeIndex", 0);
          }
        } else Ki.reason === fr.inputClear && xi === "" && xn.state.inputInsidePopup && (qt.current = {
          hasQuery: !1,
          selection: !0
        });
        Vn(xi);
      }
    }),
    $p = Hr(xi => {
      const Ki = !xi && fc && !as && Hi !== "" && (String(Hi).trim() === We || Hi === po);
      !xi && (Ki || Hi === "" || Cr) && Me(!1), re(null), Ki && Xp("", Yi(fr.inputClear));
    }),
    sd = Hr((xi, Ki) => {
      if (mr !== xi && (Ki.reason === fr.escapeKey && pr && yo.length === 0 && !Rt.current && Ki.allowPropagation(), r.onOpenChange?.(xi, Ki), !Ki.isCanceled && (xi && We !== null && $p(Ki.reason === fr.inputChange), !xi && at && (On ? (as || re(fa), fa === "" && Me(!1)) : vn && (as || re(fa), fc && Xl({
        activeIndex: null
      }), (!fc || as) && Xp("", Yi(fr.inputClear, Ki.event, void 0, {
        isItemPress: Ki.reason === fr.itemPress
      })))), Ji(xi), !xi && fc && (Ki.reason === fr.focusOut || Ki.reason === fr.outsidePress) && (we(!0), Ce(!1), Ae === "onBlur")))) {
        const Hs = _ === "none" ? Hi : gn;
        Se.commit(Hs);
      }
    }),
    sp = Hr((xi, Ki) => {
      if (u?.(xi, Ki), Ki.isCanceled) return;
      Ke(xi), (_ === "none" && Fe.current && te || On && !xn.state.inputInsidePopup) && Xp(Ge(xi), Yi(Ki.reason, Ki.event));
    }),
    Fb = Hr((xi, Ki) => {
      const Hs = Mf(xi),
        Zc = bn.current ?? xi;
      bn.current = null;
      const Cd = Yi(fr.itemPress, Zc),
        Eu = Hs?.closest("a")?.getAttribute("href");
      if (Eu) {
        Eu.startsWith("#") && sd(!1, Cd);
        return;
      }
      if (vn) {
        const Il = Array.isArray(gn) ? gn : [],
          Pn = V1e(Il, Ki, K),
          Er = Pn ? IJt(Il, Ki, K) : [...Il, Ki];
        if (sp(Er, Cd), Cd.isCanceled || !(ze.current ? ze.current.value.trim() !== "" : !1)) return;
        if (xn.state.inputInsidePopup) {
          Xp("", Yi(fr.inputClear, Cd.event, void 0, {
            isItemPress: !0
          }));
          const si = qt.current;
          si && !Pn && (si.toggledValue = Ki);
        } else sd(!1, Cd);
      } else {
        if (sp(Ki, Cd), Cd.isCanceled) return;
        sd(!1, Cd);
      }
    }),
    i2 = Hr(() => {
      const xi = Se.inputRef.current?.form ?? xn.state.inputElement?.form;
      xi && typeof xi.requestSubmit == "function" && xi.requestSubmit();
    }),
    M3 = Hr(() => {
      if (hs(!1), qa?.(!1), Me(!1), re(null), Xl(_ === "none" ? {
        activeIndex: null,
        selectedIndex: null
      } : {
        activeIndex: null
      }), vn && ze.current && ze.current.value !== "" && !wt.current && Xp("", Yi(fr.inputClear)), On) if (xn.state.inputInsidePopup) ze.current && ze.current.value !== "" && Xp("", Yi(fr.inputClear));else {
        const xi = Ge(gn);
        if (ze.current && ze.current.value !== xi) {
          const Ki = xi === "" ? fr.inputClear : fr.none;
          Xp(xi, Yi(Ki));
        }
      }
    }),
    bv = al.useMemo(() => as && xs ? {
      current: xs.closest('[role="dialog"]')
    } : Fe, [as, xs]);
  jb({
    enabled: !r.actionsRef,
    open: mr,
    ref: bv,
    onComplete() {
      mr || M3();
    }
  }), al.useImperativeHandle(r.actionsRef, () => ({
    unmount: M3
  }), [M3]), Lr(i(function () {
    const Ki = Je.current !== null && We === null;
    if (Je.current = We, mr && (!Ki || !pr) || (mr || (Rn.current = null), _ === "none")) return;
    const Hs = pr ? yo : fn.current;
    Xl({
      selectedIndex: hee(Hs, gn, K, vn)
    });
  }, "syncSelectedIndex"), [mr, We, gn, _, vn, pr, yo, K, Xl]), Lr(() => {
    ut && (fn.current = yo, rt.current.length = yo.length);
  }, [ut, yo]), Lr(() => {
    const xi = qt.current;
    if (xi) {
      const Pn = mr || as || xn.state.positionerElement?.hidden === !1;
      if (xi.hasQuery) zn && Pn && xn.set("activeIndex", 0), qt.current = null;else if (String(Hi).trim() === "" && (qt.current = null, Pn)) {
        const Er = xi.selection;
        zn === "always" && !Er && xn.state.selectionMode === "none" && xn.set("activeIndex", 0), queueMicrotask(() => {
          if (!xn.state.open && !xn.state.inline || ze.current && ze.current.value.trim() !== "") return;
          const Ir = xn.state.selectedValue,
            si = xn.state.selectionMode === "multiple";
          if (si && Array.isArray(Ir) ? Ir.length > 0 : xn.state.selectionMode !== "none" && Ir != null) {
            const es = pr || on ? yo : fn.current,
              Ro = uj(es, xi.toggledValue, xn.state.isItemEqualToValue);
            xn.set("activeIndex", Ro !== -1 ? Ro : hee(es, Ir, xn.state.isItemEqualToValue, si));
          } else Er ? xn.set("activeIndex", null) : zn === "always" && xn.set("activeIndex", 0);
        });
      }
    }
    if (!mr && !as) return;
    const Hs = pr || on ? yo : fn.current,
      Zc = xn.state.activeIndex;
    if (Zc == null) {
      if (zn === "always" && Hs.length > 0) {
        xn.set("activeIndex", 0);
        return;
      }
      Kl(void 0, -1, fr.none);
      return;
    }
    if (Zc >= Hs.length) {
      Kl(void 0, -1, fr.none), xn.set("activeIndex", null);
      return;
    }
    const Cd = Hs[Zc],
      Eu = St.current.value,
      Il = Eu !== uHr && A3(Cd, Eu, xn.state.isItemEqualToValue);
    (St.current.index !== Zc || !Il) && Kl(Cd, Zc, fr.none);
  }, [Na, zn, Kl, on, pr, yo, as, mr, xn, Hi]), Lr(() => {
    if (_ === "none") {
      ye(String(Hi) !== "");
      return;
    }
    ye(vn ? Array.isArray(gn) && gn.length > 0 : gn != null);
  }, [ye, _, Hi, gn, vn]), al.useEffect(() => {
    pr && zn && yo.length === 0 && Xl({
      activeIndex: null
    });
  }, [pr, zn, yo.length, Xl]);
  function m6() {
    mr && fa !== "" && fa !== String(Dr) && !Cr && Me(!0);
  }
  i(m6, "handleQueryChanged");
  function P3() {
    mr && We !== null && $p(!1);
  }
  i(P3, "handleOpenChanged");
  let Gd = !1;
  function Ug() {
    !Gd && Hi !== po && (Gd = !0, Xp(po, Yi(fr.none)));
  }
  i(Ug, "syncInputToSelectedLabel");
  function Yl() {
    _ !== "none" && (ce(Gt), de(TJt(gn, pe.initialValue, K)), Se.change(gn), On && !Bn && !fc && Ug());
  }
  i(Yl, "handleSelectedValueChanged");
  function j3() {
    On && !Bn && !fc && !at && Ug();
  }
  i(j3, "syncInputAfterItemsOrLabelChange");
  function yv() {
    _ === "none" && (ce(Gt), de(Hi !== pe.initialValue), Se.change(Hi));
  }
  i(yv, "handleInputValueChanged"), r6(fa, m6), r6(mr, P3), r6(gn, Yl), r6(po, j3), r6(ut, j3), r6(Hi, yv);
  const bm = MHt({
      open: as ? !0 : mr,
      onOpenChange: sd,
      elements: {
        reference: fc ? kc : Ud,
        floating: xs
      }
    }),
    $w = R ? "grid" : "listbox",
    Iw = mr || as,
    Nw = Iw ? "true" : "false",
    Rw = al.useMemo(() => {
      const xi = Ud?.tagName === "INPUT",
        Ki = Ud == null || xi,
        Hs = Ki || Iw,
        Zc = Ki ? {
          autoComplete: "off",
          spellCheck: "false",
          autoCorrect: "off",
          autoCapitalize: "none"
        } : {};
      return Hs && (Zc.role = "combobox", Zc["aria-expanded"] = Nw, Zc["aria-haspopup"] = $w, Zc["aria-controls"] = Iw ? Fc?.id : void 0, Zc["aria-autocomplete"] = A ? "none" : W), {
        reference: Zc,
        floating: {
          role: "presentation"
        }
      };
    }, [Ud, Iw, Nw, $w, Fc?.id, W, A]),
    wv = FQ(bm, {
      enabled: !Hn && z,
      event: "mousedown-only",
      toggle: !1,
      touchOpenDelay: fc ? 0 : 100,
      reason: fr.inputPress
    }),
    Ob = OQ(bm, {
      enabled: !Hn && !as,
      outsidePressEvent: {
        mouse: "sloppy",
        touch: "intentional"
      },
      bubbles: as ? !0 : void 0,
      outsidePress(xi) {
        const Ki = Mf(xi);
        return !Fa(kc, Ki) && !Fa(Vt.current, Ki) && !Fa(dn.current, Ki) && !Fa(mc, Ki);
      }
    }),
    Gg = lDe(bm, {
      enabled: !Hn,
      id: He,
      listRef: rt,
      activeIndex: Na,
      selectedIndex: Jo,
      virtual: !0,
      loopFocus: H,
      allowEscape: H && !zn,
      focusItemOnOpen: at || _ === "none" && !zn ? !1 : "auto",
      focusItemOnHover: q,
      resetOnPointerLeave: !F,
      orientation: R ? "horizontal" : void 0,
      rtl: je === "rtl",
      disabledIndices: w0,
      grid: R ? nHr : void 0,
      onNavigate(xi, Ki) {
        !Ki && !mr || r2 === "ending" || Xl(Ki ? {
          activeIndex: xi,
          type: ht.current ? fr.keyboard : fr.pointer
        } : {
          activeIndex: xi
        });
      }
    }),
    f6 = al.useMemo(() => Xh(Gg.reference, {
      onKeyDown(xi) {
        R && xn.state.activeIndex == null && (xi.key === "ArrowLeft" || xi.key === "ArrowRight") && xi.preventBaseUIHandler();
      }
    }, Ob.reference, wv.reference, Rw.reference), [Gg.reference, Ob.reference, wv.reference, Rw.reference, R, xn]),
    t7 = al.useMemo(() => Xh(Sbe, Ob.floating), [Ob.floating]),
    _v = al.useMemo(() => Xh(Gg.floating, Rw.floating), [Gg.floating, Rw.floating]),
    a2 = al.useMemo(() => {
      const xi = Gg.item;
      return xi ? {
        ...xi,
        onFocus: void 0
      } : yl;
    }, [Gg.item]);
  xn.useContextCallback("setOpen", sd), xn.useContextCallback("setInputValue", Xp), xn.useContextCallback("setSelectedValue", sp), xn.useContextCallback("setIndices", Xl), xn.useContextCallback("handleSelection", Fb), xn.useContextCallback("forceMount", Tp), xn.useContextCallback("requestSubmit", i2), xn.useContextCallback("onOpenChangeComplete", a), kJt(() => {
    xn.update({
      inline: J,
      popupProps: t7,
      listProps: _v,
      inputProps: f6,
      triggerProps: Su,
      itemProps: a2
    });
  });
  const n7 = {
    id: He,
    selectedValue: gn,
    open: mr,
    mounted: Ts,
    transitionStatus: r2,
    items: Ve,
    inline: J,
    popupProps: t7,
    listProps: _v,
    inputProps: f6,
    triggerProps: Su,
    itemProps: a2,
    openMethod: od,
    selectionMode: _,
    name: Gt,
    form: C,
    disabled: Hn,
    readOnly: A,
    required: $,
    grid: R,
    virtualized: X,
    openOnInputClick: z,
    itemToStringLabel: De,
    modal: ne,
    autoHighlight: zn,
    isItemEqualToValue: K,
    submitOnItemClick: Q,
    hasInputValue: Bn
  };
  Lr(() => {
    xn.update({
      ...n7,
      inputOwnsFormValue: _ === "none" && (J || !xn.state.inputInsidePopup)
    });
  }, [xn, ...Object.values(n7)]);
  const o2 = J_(I, Se.inputRef),
    r7 = al.useMemo(() => ({
      query: fa,
      hasItems: pr,
      filteredItems: bo,
      flatFilteredValues: yo
    }), [fa, pr, bo, yo]),
    Wg = al.useMemo(() => Array.isArray(ca) ? "" : d6(ca, V), [ca, V]),
    i7 = vn && Array.isArray(gn) && gn.length > 0,
    L3 = vn || _ === "none" && af ? void 0 : Gt,
    $1 = al.useMemo(() => !vn || !Array.isArray(gn) || !Gt ? null : gn.map(xi => {
      const Ki = d6(xi, V);
      return Xz("input", {
        type: "hidden",
        form: C,
        name: Gt,
        value: Ki,
        disabled: Hn
      }, Ki);
    }), [vn, gn, C, Gt, V, Hn]),
    Mw = L0i(al.Fragment, {
      children: [r.children, Xz("input", {
        ...Se.getValidationProps(Hn, {
          onFocus() {
            if (fc) {
              kc?.focus();
              return;
            }
            (ze.current || kc)?.focus();
          },
          onChange(xi) {
            if (xi.nativeEvent.defaultPrevented || Hn || A) return;
            const Ki = xi.currentTarget.value,
              Hs = Ki.toLowerCase(),
              Zc = Yi(fr.none, xi.nativeEvent),
              Cd = i(() => fn.current.findIndex(Il => d6(Il, V).toLowerCase() === Hs || Ge(Il).toLowerCase() === Hs), "findSerializedMatchIndex");
            function Eu() {
              if (vn) return;
              if (_ === "none") {
                Xp(Ki, Zc);
                return;
              }
              let Il = Cd();
              Il === -1 && (Il = fn.current.findIndex((Er, Ir) => {
                const si = lt.current[Ir];
                return si != null && si.toLowerCase() === Hs;
              }));
              const Pn = Il === -1 ? void 0 : fn.current[Il];
              Pn != null && sp?.(Pn, Zc);
            }
            i(Eu, "handleChange"), On && (Tp(), ut && Cd() === -1 && xn.set("forceMounted", !0)), queueMicrotask(Eu);
          }
        }),
        id: He && L3 == null ? `${He}-hidden-input` : void 0,
        form: C,
        name: L3,
        autoComplete: oe,
        disabled: Hn,
        required: $ && !i7,
        readOnly: A,
        value: Wg,
        ref: o2,
        style: L3 ? jQ : xq,
        tabIndex: -1,
        "aria-hidden": !0,
        suppressHydrationWarning: !0
      }), $1]
    });
  return Xz(xJt.Provider, {
    value: xn,
    children: Xz(CJt.Provider, {
      value: bm,
      children: Xz(EJt.Provider, {
        value: pr,
        children: Xz(SJt.Provider, {
          value: r7,
          children: Xz(AJt.Provider, {
            value: Hi,
            children: Mw
          })
        })
      })
    })
  });
}
i(dHr, "AriaCombobox");
function pHr(r) {
  const {
    multiple: e = !1,
    defaultValue: a,
    value: s,
    onValueChange: l,
    autoComplete: u,
    ...p
  } = r;
  return D0i(dHr, {
    ...p,
    selectionMode: e ? "multiple" : "single",
    selectedValue: s,
    defaultSelectedValue: a,
    onSelectedValueChange: l,
    formAutoComplete: u
  });
}
i(pHr, "ComboboxRoot"), UY(), zY(), Gi();
function DJt(r) {
  return r == null ? void 0 : `${r}-label`;
}
i(DJt, "getDefaultLabelId");
function FJt(r, e) {
  return r ?? e;
}
i(FJt, "resolveAriaLabelledBy");
var mHr = tXn.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    m = p;
  delete m.id;
  const b = Bg(),
    g = yh(),
    _ = g.useState("inputInsidePopup"),
    k = g.useState("triggerElement"),
    x = g.useState("inputElement"),
    C = g.useState("id"),
    E = DJt(C),
    A = k?.id ?? (_ ? C : void 0);
  tXn.useEffect(() => {
    if (!x || _) return;
    const I = MS.captureOwnerStack?.() || "";
    OS(`<Combobox.Label> labels <Combobox.Trigger> only. When <Combobox.Input> is the form control, use a native <label> or <Field.Label> instead.${I}`);
  }, [x, _]);
  const $ = UDe({
    id: E,
    fallbackControlId: A,
    setLabelId(I) {
      const R = typeof I == "function" ? I(g.state.labelId) : I;
      g.set("labelId", R);
    }
  });
  return Ui("div", e, {
    ref: a,
    state: b.state,
    props: [$, p],
    stateAttributesMapping: x3
  });
}, "ComboboxLabel"));
mHr.displayName = "ComboboxLabel";
function fHr(r) {
  const {
      children: e,
      placeholder: a
    } = r,
    s = yh(),
    l = s.useState("itemToStringLabel"),
    u = s.useState("selectedValue"),
    p = s.useState("items"),
    m = s.useState("selectionMode") === "multiple",
    b = s.useState("hasSelectedValue"),
    g = !b && a != null && e == null,
    _ = s.useState("hasNullItemLabel", g);
  let k = null;
  return typeof e == "function" ? k = e(u) : e != null ? k = e : !b && a != null && !_ ? k = a : m && Array.isArray(u) ? k = RJt(u, p, l) : k = sOe(u, p, l), O0i(F0i.Fragment, {
    children: k
  });
}
i(fHr, "ComboboxValue"), yc(), Xm(), Gi();
var iAa = MQ.popupOpen,
  aAa = MQ.pressed,
  MRi = "data-popup-side",
  PRi = "data-list-empty",
  OJt = {
    ...jLe,
    ...x3,
    popupSide: i(r => r ? {
      [MRi]: r
    } : null, "popupSide"),
    listEmpty: i(r => r ? {
      [PRi]: ""
    } : null, "listEmpty")
  },
  zJt = nXn.createContext(void 0);
zJt.displayName = "ComboboxChipsContext";
function BJt() {
  return nXn.useContext(zJt);
}
i(BJt, "useComboboxChipsContext");
var qJt = rXn.createContext(void 0);
qJt.displayName = "ComboboxPositionerContext";
function Z1e(r) {
  const e = rXn.useContext(qJt);
  if (e === void 0 && !r) throw new Error("Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component");
  return e;
}
i(Z1e, "useComboboxPositionerContext"), Hc(), tc(), tP(), _C(), Hc(), tc();
var UJt = z0i.forwardRef(i(function (e, a) {
  const s = yh(),
    {
      buttonRef: l,
      getButtonProps: u
    } = v0({
      native: !1
    }),
    p = J_(a, l);
  function m(g) {
    s.context.setOpen(!1, Yi(fr.closePress, g.nativeEvent, g.currentTarget));
  }
  i(m, "handleDismiss");
  const b = u({
    onClick: m
  });
  return B0i("span", {
    ref: p,
    ...b,
    "aria-label": "Dismiss",
    tabIndex: void 0,
    style: jQ
  });
}, "ComboboxInternalDismissButton"));
UJt.displayName = "ComboboxInternalDismissButton";
function lOe(r) {
  const e = r.useState("mounted"),
    a = r.useState("popupSide"),
    s = r.useState("positionerElement");
  return e && s ? a : null;
}
i(lOe, "usePopupSide");
function bee() {
  return Uq().filteredItems.length === 0;
}
i(bee, "useListEmpty");
function GJt(r) {
  return r === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
i(GJt, "getChipNavigationKeys");
function WJt(r, e) {
  const a = r >= e - 1 ? e - 2 : r;
  return a >= 0 ? a : void 0;
}
i(WJt, "getIndexAfterChipRemoval");
function HJt(r, e, a) {
  const s = r.context.listRef.current[e];
  s && (r.context.selectionEventRef.current = a, s.click(), r.context.selectionEventRef.current = null);
}
i(HJt, "clickHighlightedItem");
var hHr = YX.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      disabled: u = !1,
      id: p,
      style: m,
      ...b
    } = e,
    {
      state: g,
      disabled: _,
      setTouched: k,
      setFocused: x,
      validationMode: C,
      validation: E
    } = Bg(),
    {
      labelId: A
    } = Ky(),
    $ = BJt(),
    R = !!Z1e(!0),
    M = yh(),
    P = iOe(),
    j = Bd(),
    L = M.useState("required"),
    z = M.useState("disabled"),
    B = M.useState("readOnly"),
    F = M.useState("name"),
    q = M.useState("form"),
    H = M.useState("selectionMode"),
    Z = M.useState("autoHighlight"),
    V = M.useState("inputProps"),
    K = M.useState("triggerProps"),
    X = M.useState("open"),
    J = M.useState("mounted"),
    te = M.useState("selectedValue"),
    ne = M.useState("id"),
    ie = M.useState("inline"),
    W = M.useState("modal"),
    oe = !!Z,
    le = lOe(M),
    Q = _ || z || u,
    ce = bee(),
    de = R || ie,
    pe = !de || W,
    ye = um(p ?? (de ? void 0 : ne)),
    ue = R ? YLr : g,
    [ge, we] = YX.useState(null),
    Ce = YX.useRef(!1),
    Ae = YX.useRef(null),
    Se = YX.useRef(!1),
    je = H === "none" && !R,
    He = Hr(Ze => {
      const Ge = R || M.state.inline;
      Ge && !M.state.hasInputValue && M.context.setInputValue("", Yi(fr.none)), M.update({
        inputElement: Ze,
        inputInsidePopup: Ge,
        inputOwnsFormValue: je
      });
    }),
    Ue = R ? b : E.getValidationProps(Q, b);
  function et() {
    M.context.setIndices({
      activeIndex: null,
      selectedIndex: null,
      type: M.context.keyboardActiveRef.current ? fr.keyboard : fr.pointer
    });
  }
  i(et, "clearHighlight");
  function ut() {
    M.context.keyboardActiveRef.current = !1;
  }
  i(ut, "markPointerActive");
  const nt = {
    ...ue,
    open: X,
    disabled: Q,
    readOnly: B,
    popupSide: le,
    listEmpty: ce
  };
  function Ve(Ze) {
    if (!$) return;
    let Ge;
    const {
        highlightedChipIndex: at
      } = $,
      Me = $.chipsRef.current.length,
      [We, re] = GJt(j);
    return at !== void 0 ? (Ze.key === We ? (Ze.preventDefault(), at > 0 ? Ge = at - 1 : Ge = void 0) : Ze.key === re ? (Ze.preventDefault(), at < Me - 1 ? Ge = at + 1 : Ge = void 0) : (Ze.key === "Backspace" || Ze.key === "Delete") && (Ze.preventDefault(), Ge = WJt(at, te.length), et()), Ge) : (Ze.key === We && (Ze.currentTarget.selectionStart ?? 0) === 0 && te.length > 0 && (Ze.preventDefault(), Ge = Me > 0 ? Me - 1 : void 0), Ge);
  }
  i(Ve, "handleKeyDown");
  const Ie = Ui("input", e, {
      state: nt,
      ref: [a, M.context.inputRef, He],
      props: [V, K, {
        value: ge ?? P,
        "aria-readonly": B || void 0,
        "aria-required": L || void 0,
        "aria-labelledby": A,
        disabled: Q,
        readOnly: B,
        required: H === "none" ? L : void 0,
        form: q,
        ...(je && F && {
          name: F
        }),
        id: ye,
        onFocus() {
          if (x(!0), !ie || !Se.current) return;
          Se.current = !1;
          const Ze = Ae.current;
          Ze == null || !Object.hasOwn(M.context.valuesRef.current, Ze) || M.context.setIndices({
            activeIndex: Ze
          });
        },
        onBlur() {
          k(!0), x(!1);
          const Ze = M.state.activeIndex;
          if (ie && Ze !== null && Z !== "always" && (Ae.current = Ze, Se.current = !0, M.context.setIndices({
            activeIndex: null
          })), C === "onBlur") {
            const Ge = H === "none" ? P : te;
            E.commit(Ge);
          }
        },
        onCompositionStart(Ze) {
          tf.os.android || (Ce.current = !0, we(Ze.currentTarget.value));
        },
        onCompositionEnd(Ze) {
          Ce.current = !1;
          const Ge = Ze.currentTarget.value;
          we(null), M.context.setInputValue(Ge, Yi(fr.inputChange, Ze.nativeEvent));
        },
        onChange(Ze) {
          const Ge = Ze.nativeEvent,
            at = Ge.inputType,
            Me = !at || at === "insertReplacementText",
            We = Ce.current || !Me;
          function re(Fe) {
            B || Q || !Fe || !We || (M.context.setOpen(!0, Yi(fr.inputChange, Ge)), oe || et());
          }
          if (i(re, "maybeOpenOnInput"), Ce.current) {
            const Fe = Ze.currentTarget.value;
            we(Fe), Fe === "" && !M.state.openOnInputClick && !M.state.inputInsidePopup && M.context.setOpen(!1, Yi(fr.inputClear, Ge));
            const ze = Fe.trim(),
              Re = oe && ze !== "";
            re(ze), X && M.state.activeIndex !== null && !Re && et();
            return;
          }
          const Je = Yi(fr.inputChange, Ge);
          if (M.context.setInputValue(Ze.currentTarget.value, Je), Je.isCanceled) return;
          const rt = Ze.currentTarget.value === "",
            lt = Yi(fr.inputClear, Ge);
          rt && !M.state.inputInsidePopup && (H === "single" && M.context.setSelectedValue(null, lt), M.state.openOnInputClick || M.context.setOpen(!1, lt)), re(Ze.currentTarget.value.trim()), X && M.state.activeIndex !== null && !oe && et();
        },
        onKeyDown(Ze) {
          if (Ze.ctrlKey || Ze.shiftKey || Ze.altKey || Ze.metaKey) return;
          if (M.context.keyboardActiveRef.current = !0, Q || B) {
            B && Ze.key === "Enter" && X && M.state.activeIndex !== null && nf(Ze);
            return;
          }
          const Ge = Ze.currentTarget,
            at = Ge.scrollWidth - Ge.clientWidth,
            Me = j === "rtl";
          if (Ze.key === "Home") {
            nf(Ze);
            const Je = tf.engine.gecko && Me ? Ge.value.length : 0;
            Ge.setSelectionRange(Je, Je), Ge.scrollLeft = 0;
            return;
          }
          if (Ze.key === "End") {
            nf(Ze);
            const Je = tf.engine.gecko && Me ? 0 : Ge.value.length;
            Ge.setSelectionRange(Je, Je), Ge.scrollLeft = Me ? -at : at;
            return;
          }
          if (!J && Ze.key === "Escape") {
            const Je = H === "multiple" && Array.isArray(te) ? te.length === 0 : te === null,
              rt = Yi(fr.escapeKey, Ze.nativeEvent),
              lt = H === "multiple" ? [] : null;
            M.context.setInputValue("", rt), M.context.setSelectedValue(lt, rt), !Je && !M.state.inline && !rt.isPropagationAllowed && Ze.stopPropagation();
            return;
          }
          if ($ && Ze.key === "Backspace" && Ge.value === "" && $.highlightedChipIndex === void 0 && Array.isArray(te) && te.length > 0) {
            const Je = $.chipsRef.current.length,
              rt = Je > 0 ? Je - 1 : te.length - 1,
              lt = te.filter((Fe, ze) => ze !== rt);
            et(), M.context.setSelectedValue(lt, Yi(fr.none, Ze.nativeEvent));
            return;
          }
          const We = $?.highlightedChipIndex !== void 0,
            re = Ve(Ze);
          if ($?.setHighlightedChipIndex(re), re !== void 0 ? $?.chipsRef.current[re]?.focus() : We && M.context.inputRef.current?.focus(), Ze.which !== 229 && Ze.key === "Enter" && X) {
            const Je = M.state.activeIndex,
              rt = Ze.nativeEvent;
            if (Je === null) {
              if (ie) return;
              M.context.setOpen(!1, Yi(fr.none, rt));
              return;
            }
            nf(Ze), HJt(M, Je, rt);
          }
        },
        onPointerMove: ut,
        onPointerDown: ut
      }, Ue],
      stateAttributesMapping: OJt
    }),
    De = R ? iXn(BDe.Provider, {
      value: JLr,
      children: Ie
    }) : Ie;
  return q0i(YX.Fragment, {
    children: [X && pe && iXn(UJt, {
      ref: M.context.startDismissRef
    }), De]
  });
}, "ComboboxInput"));
hHr.displayName = "ComboboxInput", yc(), Gi(), ou(), Hc(), tc();
function VJt(r, e, a, s) {
  if (r.baseUIHandlerPrevented) return;
  const l = Mf(r.nativeEvent),
    u = Bo(l) ? l : null;
  u !== r.currentTarget && (s?.(u) || jWt(u)) || (r.preventDefault(), !a && (e.context.inputRef.current?.focus(), e.state.openOnInputClick && e.context.setOpen(!0, Yi(fr.inputPress, r.nativeEvent))));
}
i(VJt, "handleInputPress");
var gHr = U0i.forwardRef(i(function (e, a) {
  const {
      render: s,
      className: l,
      style: u,
      ...p
    } = e,
    {
      state: m
    } = Bg(),
    b = yh(),
    g = b.useState("open"),
    _ = b.useState("disabled"),
    k = b.useState("readOnly"),
    x = b.useState("hasSelectedValue"),
    C = b.useState("selectionMode"),
    E = lOe(b),
    A = _,
    $ = bee(),
    R = {
      ...m,
      open: g,
      disabled: A,
      readOnly: k,
      popupSide: E,
      listEmpty: $,
      placeholder: C === "none" ? !1 : !x
    },
    M = Hr(P => {
      b.set("inputGroupElement", P);
    });
  return Ui("div", e, {
    ref: [a, M],
    props: [{
      role: "group",
      onMouseDown(P) {
        VJt(P, b, A, j => Fa(b.context.chipsContainerRef.current, j));
      }
    }, p],
    state: R,
    stateAttributesMapping: OJt
  });
}, "ComboboxInputGroup"));
gHr.displayName = "ComboboxInputGroup", yc(), Gp(), Gi(), Hc(), tc();