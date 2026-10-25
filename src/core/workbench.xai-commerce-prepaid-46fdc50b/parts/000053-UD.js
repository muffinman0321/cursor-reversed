function UD(e) {
  const {
      id: t,
      onOpenChangeComplete: r,
      defaultSelectedValue: o = null,
      selectedValue: n,
      onSelectedValueChange: i,
      defaultInputValue: c,
      inputValue: s,
      open: m,
      defaultOpen: l = !1,
      selectionMode: u,
      onItemHighlighted: d,
      name: p,
      form: h,
      disabled: f = !1,
      readOnly: g = !1,
      required: x = !1,
      inputRef: v,
      grid: w = !1,
      items: y,
      filteredItems: b,
      filter: C,
      filterQuery: I,
      openOnInputClick: E = !0,
      autoHighlight: S = !1,
      keepHighlight: T = !1,
      highlightItemOnHover: k = !0,
      loopFocus: A = !0,
      itemToStringLabel: M,
      itemToStringValue: R,
      isItemEqualToValue: _ = wl,
      virtualized: B = !1,
      inline: G = !1,
      fillInputOnItemPress: j = !0,
      modal: L = !1,
      limit: K = -1,
      autoComplete: V = "list",
      formAutoComplete: W,
      locale: ee,
      submitOnItemClick: Z = !1
    } = e,
    {
      clearErrors: z
    } = Pp(),
    {
      setDirty: ne,
      validityData: pe,
      setFilled: me,
      name: X,
      disabled: Le,
      setTouched: we,
      setFocused: Pe,
      validationMode: Q,
      validation: he
    } = Go(),
    Te = xs(),
    Ce = ps({
      id: t
    }),
    ge = LD({
      locale: ee
    }),
    le = Array.isArray(y) ? null : y;
  if (le && typeof le.label != "function") throw new Error(zt(100));
  const re = le ? le.data : y,
    oe = le?.value,
    be = oe ? void 0 : re,
    Re = xt.useMemo(() => {
      if (!b || !oe) return;
      const ve = hs(b),
        Ae = ve.map(oe);
      let at;
      return {
        values: Ae,
        findItem(It, mr) {
          if (!at) {
            at = new Map();
            for (let lr = 0; lr < Ae.length; lr += 1) at.has(Ae[lr]) || at.set(Ae[lr], ve[lr]);
          }
          return Bp(at, It, mr);
        }
      };
    }, [b, oe]),
    Se = xt.useMemo(() => le ? ve => le.label(ve, _, Ae => {
      const at = Re?.findItem(Ae, _);
      return at != null ? le.itemLabel(at) : bn(Ae, M);
    }) : M, [le, M, Re, _]),
    ue = xt.useMemo(() => le ? Object.assign(ve => le.itemLabel(ve), {
      selected: a(ve => bn(ve, Se), "selected")
    }) : M, [le, Se, M]);
  function Y(ve) {
    return bn(ve, Se);
  }
  a(Y, "stringifyValueLabel");
  const [ce, J] = xt.useState(!1),
    [$, fe] = xt.useState(null),
    P = xt.useRef($),
    O = xt.useRef([]),
    H = xt.useRef([]),
    te = xt.useRef(null),
    F = xt.useRef(null),
    ae = xt.useRef(null),
    ke = xt.useRef(null),
    Ge = xt.useRef(null),
    Ue = xt.useRef(!0),
    Ne = xt.useRef(!1),
    wt = xt.useRef(null),
    Je = xt.useRef(null),
    $e = xt.useRef(null),
    De = xt.useRef(Vp),
    ze = xt.useRef(null),
    U = xt.useRef([]),
    se = xt.useRef(null),
    ie = Le || f,
    xe = X ?? p,
    Ie = u === "multiple",
    Me = u === "single",
    Tt = s !== void 0 || c !== void 0,
    yt = re !== void 0,
    Ye = b !== void 0;
  let Ze;
  S === "always" ? Ze = "always" : Ze = S ? "input-change" : !1;
  const [nt, Jr] = ji({
      controlled: n,
      default: Ie ? o ?? zn : o,
      name: "Combobox",
      state: "selectedValue"
    }),
    Mr = xt.useMemo(() => C === null ? () => !0 : C !== void 0 ? C : uw(ge, ue), [C, ge, ue]),
    eo = Dr(() => Tt ? c ?? "" : Me ? Y(nt) : "").current,
    [or, Oo] = ji({
      controlled: s,
      default: eo,
      name: "Combobox",
      state: "inputValue"
    }),
    [Nt, Tn] = ji({
      controlled: m,
      default: l,
      name: "Combobox",
      state: "open"
    }),
    hc = Rp(re),
    cr = !Nt && $ !== null ? $ : String(or).trim(),
    Rn = Me ? Y(nt) : "",
    xc = Me && !ce && cr !== "" && Rn.length === cr.length && ge.contains(Rn, cr),
    Jo = xc ? "" : I ?? cr,
    en = yt && Ye && xc && (!le || le.hasValue(nt, _)),
    Fa = xt.useMemo(() => re ? hs(re) : zn, [re]),
    An = xt.useMemo(() => {
      if (b && !en) return b;
      if (!re) return zn;
      if (hc) {
        const Ae = re,
          at = [];
        let It = 0;
        for (const mr of Ae) {
          if (K > -1 && It >= K) break;
          const lr = K > -1 ? K - It : 1 / 0,
            er = Jo === "" ? mr.items.slice(0, lr) : [];
          if (Jo !== "") for (const Kr of mr.items) {
            if (er.length >= lr) break;
            Mr(Kr, Jo, ue) && er.push(Kr);
          }
          if (er.length > 0) {
            const Kr = {
              ...mr,
              items: er
            };
            at.push(Kr), It += er.length;
          }
        }
        return at;
      }
      if (Jo === "") return K > -1 ? Fa.slice(0, K) : Fa;
      const ve = [];
      for (const Ae of Fa) {
        if (K > -1 && ve.length >= K) break;
        Mr(Ae, Jo, ue) && ve.push(Ae);
      }
      return ve;
    }, [b, en, re, hc, Jo, K, Mr, ue, Fa]),
    pr = xt.useMemo(() => {
      if (Re && An === b) return Re.values;
      const ve = hs(An);
      return oe ? ve.map(Ae => oe(Ae)) : ve;
    }, [An, b, Re, oe]),
    Ve = Dr(() => {
      let ve = null;
      return G && Nt && yt && u !== "none" && (ve = fs(pr, nt, _, Ie)), new as({
        id: Ce,
        labelId: void 0,
        selectedValue: nt,
        open: Nt,
        items: be,
        selectionMode: u,
        name: xe,
        form: h,
        disabled: ie,
        readOnly: g,
        required: x,
        grid: w,
        virtualized: B,
        openOnInputClick: E,
        itemToStringLabel: Se,
        isItemEqualToValue: _,
        modal: L,
        autoHighlight: Ze,
        submitOnItemClick: Z,
        hasInputValue: Tt,
        mounted: !1,
        forceMounted: !1,
        transitionStatus: "idle",
        inline: G,
        activeIndex: null,
        selectedIndex: ve,
        popupProps: {},
        listProps: {},
        inputProps: {},
        triggerProps: {},
        itemProps: Wt,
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
        onOpenChangeComplete: At,
        setOpen: At,
        setInputValue: At,
        setSelectedValue: At,
        setIndices: At,
        handleSelection: At,
        forceMount: At,
        requestSubmit: At,
        listRef: O,
        labelsRef: H,
        popupRef: te,
        emptyRef: Ge,
        inputRef: F,
        startDismissRef: ae,
        endDismissRef: ke,
        keyboardActiveRef: Ue,
        chipsContainerRef: wt,
        clearRef: Je,
        valuesRef: U,
        pointerDownItemRef: se,
        selectionEventRef: $e
      }, _D);
    }).current,
    Hr = u === "none" ? or : nt,
    gc = xt.useMemo(() => u === "none" ? Hr : Array.isArray(nt) ? nt.map(ve => Ko(ve, R)) : Ko(nt, R), [Hr, R, u, nt]),
    vo = Fe(d),
    gi = Fe(r),
    rm = Ve.useState("activeIndex"),
    Va = Ve.useState("selectedIndex"),
    vi = Ve.useState("positionerElement"),
    bi = Ve.useState("listElement"),
    Pn = Ve.useState("triggerElement"),
    Nn = Ve.useState("inputElement"),
    sx = Ve.useState("inputGroupElement"),
    zr = Ve.useState("inline"),
    bo = Ve.useState("inputInsidePopup"),
    om = Ve.useState("inputOwnsFormValue"),
    mx = Me && !bo && or === Rn,
    q = Vr(Pn),
    {
      mounted: de,
      setMounted: ye,
      transitionStatus: Ke
    } = ka(Nt),
    {
      openMethod: ut,
      triggerProps: rt
    } = rb(Nt),
    Et = Fe(() => gc);
  Ip(bo ? q : F, Ce, Hr, Et, !ie, p);
  const Zt = Fe(() => {
      re ? H.current = pr.map(Y) : Ve.set("forceMounted", !0);
    }),
    St = Fe((ve, Ae, at) => {
      if (Ae === -1) {
        if (De.current === Vp) return;
        De.current = Vp;
      } else De.current = {
        value: ve,
        index: Ae
      };
      vo(ve, zN(at, void 0, {
        index: Ae
      }));
    }),
    He = Fe(ve => {
      const Ae = {};
      ve.activeIndex !== void 0 && (Ae.activeIndex = ve.activeIndex), ve.selectedIndex !== void 0 && (Ae.selectedIndex = ve.selectedIndex), Ve.update(Ae);
      const at = ve.activeIndex;
      if (at === void 0) return;
      const It = ve.type || Ee.none;
      at === null ? St(void 0, -1, It) : St(U.current[at], at, It);
    }),
    Xe = Fe((ve, Ae) => {
      if (e.onInputValueChange?.(ve, Ae), !Ae.isCanceled) {
        if (Ne.current = Ae.reason === Ee.inputClear, Ae.reason === Ee.inputChange) {
          Nt && $ !== null && fe(null);
          const at = Ae.event,
            It = at.inputType;
          if (at.type === "compositionend" || It != null && It !== "" && It !== "insertReplacementText") {
            const lr = ve.trim() !== "";
            lr && J(!0), ze.current = {
              hasQuery: lr
            };
            const er = Ve.state.listElement;
            if (!Ve.state.virtualized && er) {
              const Kr = te.current;
              for (const an of _i(er.firstElementChild ?? er)) {
                if (!Ht(an) || (Kr ? !tt(Kr, an) : an.getAttribute("role") === "dialog")) break;
                if (VD(an)) {
                  an.scrollTop = 0;
                  break;
                }
              }
            }
            lr && Ze && Ve.state.activeIndex == null && (Nt || zr) && Ve.set("activeIndex", 0);
          }
        } else Ae.reason === Ee.inputClear && ve === "" && Ve.state.inputInsidePopup && (ze.current = {
          hasQuery: !1,
          selection: !0
        });
        Oo(ve);
      }
    }),
    kt = Fe(ve => {
      const Ae = !ve && bo && !zr && or !== "" && (String(or).trim() === $ || or === Rn);
      !ve && (Ae || or === "" || mx) && J(!1), fe(null), Ae && Xe("", We(Ee.inputClear));
    }),
    Kt = Fe((ve, Ae) => {
      if (Nt !== ve && (Ae.reason === Ee.escapeKey && yt && pr.length === 0 && !Ge.current && Ae.allowPropagation(), e.onOpenChange?.(ve, Ae), !Ae.isCanceled && (ve && $ !== null && kt(Ae.reason === Ee.inputChange), !ve && ce && (Me ? (zr || fe(cr), cr === "" && J(!1)) : Ie && (zr || fe(cr), bo && He({
        activeIndex: null
      }), (!bo || zr) && Xe("", We(Ee.inputClear, Ae.event, void 0, {
        isItemPress: Ae.reason === Ee.itemPress
      })))), Tn(ve), !ve && bo && (Ae.reason === Ee.focusOut || Ae.reason === Ee.outsidePress) && (we(!0), Pe(!1), Q === "onBlur")))) {
        const at = u === "none" ? or : nt;
        he.commit(at);
      }
    }),
    sr = Fe((ve, Ae) => {
      if (i?.(ve, Ae), Ae.isCanceled) return;
      Jr(ve), (u === "none" && te.current && j || Me && !Ve.state.inputInsidePopup) && Xe(Y(ve), We(Ae.reason, Ae.event));
    }),
    fr = Fe((ve, Ae) => {
      const at = Fr(ve),
        It = $e.current ?? ve;
      $e.current = null;
      const mr = We(Ee.itemPress, It),
        lr = at?.closest("a")?.getAttribute("href");
      if (lr) {
        lr.startsWith("#") && Kt(!1, mr);
        return;
      }
      if (Ie) {
        const er = Array.isArray(nt) ? nt : [],
          Kr = bl(er, Ae, _),
          an = Kr ? Lb(er, Ae, _) : [...er, Ae];
        if (sr(an, mr), mr.isCanceled || !(F.current ? F.current.value.trim() !== "" : !1)) return;
        if (Ve.state.inputInsidePopup) {
          Xe("", We(Ee.inputClear, mr.event, void 0, {
            isItemPress: !0
          }));
          const ja = ze.current;
          ja && !Kr && (ja.toggledValue = Ae);
        } else Kt(!1, mr);
      } else {
        if (sr(Ae, mr), mr.isCanceled) return;
        Kt(!1, mr);
      }
    }),
    Mn = Fe(() => {
      const ve = he.inputRef.current?.form ?? Ve.state.inputElement?.form;
      ve && typeof ve.requestSubmit == "function" && ve.requestSubmit();
    }),
    lo = Fe(() => {
      if (ye(!1), gi?.(!1), J(!1), fe(null), He(u === "none" ? {
        activeIndex: null,
        selectedIndex: null
      } : {
        activeIndex: null
      }), Ie && F.current && F.current.value !== "" && !Ne.current && Xe("", We(Ee.inputClear)), Me) if (Ve.state.inputInsidePopup) F.current && F.current.value !== "" && Xe("", We(Ee.inputClear));else {
        const ve = Y(nt);
        if (F.current && F.current.value !== ve) {
          const Ae = ve === "" ? Ee.inputClear : Ee.none;
          Xe(ve, We(Ae));
        }
      }
    }),
    Ba = xt.useMemo(() => zr && vi ? {
      current: vi.closest('[role="dialog"]')
    } : te, [zr, vi]);
  Ho({
    enabled: !e.actionsRef,
    open: Nt,
    ref: Ba,
    onComplete() {
      Nt || lo();
    }
  }), xt.useImperativeHandle(e.actionsRef, () => ({
    unmount: lo
  }), [lo]), Oe(a(function () {
    const Ae = P.current !== null && $ === null;
    if (P.current = $, Nt && (!Ae || !yt) || (Nt || (se.current = null), u === "none")) return;
    const at = yt ? pr : U.current;
    He({
      selectedIndex: fs(at, nt, _, Ie)
    });
  }, "syncSelectedIndex"), [Nt, $, nt, u, Ie, yt, pr, _, He]), Oe(() => {
    re && (U.current = pr, O.current.length = pr.length);
  }, [re, pr]), Oe(() => {
    const ve = ze.current;
    if (ve) {
      const Kr = Nt || zr || Ve.state.positionerElement?.hidden === !1;
      if (ve.hasQuery) Ze && Kr && Ve.set("activeIndex", 0), ze.current = null;else if (String(or).trim() === "" && (ze.current = null, Kr)) {
        const an = ve.selection;
        Ze === "always" && !an && Ve.state.selectionMode === "none" && Ve.set("activeIndex", 0), queueMicrotask(() => {
          if (!Ve.state.open && !Ve.state.inline || F.current && F.current.value.trim() !== "") return;
          const yi = Ve.state.selectedValue,
            ja = Ve.state.selectionMode === "multiple";
          if (ja && Array.isArray(yi) ? yi.length > 0 : Ve.state.selectionMode !== "none" && yi != null) {
            const ek = yt || Ye ? pr : U.current,
              tk = ni(ek, ve.toggledValue, Ve.state.isItemEqualToValue);
            Ve.set("activeIndex", tk !== -1 ? tk : fs(ek, yi, Ve.state.isItemEqualToValue, ja));
          } else an ? Ve.set("activeIndex", null) : Ze === "always" && Ve.set("activeIndex", 0);
        });
      }
    }
    if (!Nt && !zr) return;
    const at = yt || Ye ? pr : U.current,
      It = Ve.state.activeIndex;
    if (It == null) {
      if (Ze === "always" && at.length > 0) {
        Ve.set("activeIndex", 0);
        return;
      }
      St(void 0, -1, Ee.none);
      return;
    }
    if (It >= at.length) {
      St(void 0, -1, Ee.none), Ve.set("activeIndex", null);
      return;
    }
    const mr = at[It],
      lr = De.current.value,
      er = lr !== hw && Ro(mr, lr, Ve.state.isItemEqualToValue);
    (De.current.index !== It || !er) && St(mr, It, Ee.none);
  }, [rm, Ze, St, Ye, yt, pr, zr, Nt, Ve, or]), Oe(() => {
    if (u === "none") {
      me(String(or) !== "");
      return;
    }
    me(Ie ? Array.isArray(nt) && nt.length > 0 : nt != null);
  }, [me, u, or, nt, Ie]), xt.useEffect(() => {
    yt && Ze && pr.length === 0 && He({
      activeIndex: null
    });
  }, [yt, Ze, pr.length, He]);
  function vc() {
    Nt && cr !== "" && cr !== String(eo) && !mx && J(!0);
  }
  a(vc, "handleQueryChanged");
  function bc() {
    Nt && $ !== null && kt(!1);
  }
  a(bc, "handleOpenChanged");
  let Ua = !1;
  function wi() {
    !Ua && or !== Rn && (Ua = !0, Xe(Rn, We(Ee.none)));
  }
  a(wi, "syncInputToSelectedLabel");
  function nm() {
    u !== "none" && (z(xe), ne(Ob(nt, pe.initialValue, _)), he.change(nt), Me && !Tt && !bo && wi());
  }
  a(nm, "handleSelectedValueChanged");
  function Gr() {
    Me && !Tt && !bo && !ce && wi();
  }
  a(Gr, "syncInputAfterItemsOrLabelChange");
  function to() {
    u === "none" && (z(xe), ne(or !== pe.initialValue), he.change(or));
  }
  a(to, "handleInputValueChanged"), qn(cr, vc), qn(Nt, bc), qn(nt, nm), qn(Rn, Gr), qn(re, Gr), qn(or, to);
  const _n = Gv({
      open: zr ? !0 : Nt,
      onOpenChange: Kt,
      elements: {
        reference: bo ? Pn : Nn,
        floating: vi
      }
    }),
    am = w ? "grid" : "listbox",
    Do = Nt || zr,
    wc = Do ? "true" : "false",
    ro = xt.useMemo(() => {
      const ve = Nn?.tagName === "INPUT",
        Ae = Nn == null || ve,
        at = Ae || Do,
        It = Ae ? {
          autoComplete: "off",
          spellCheck: "false",
          autoCorrect: "off",
          autoCapitalize: "none"
        } : {};
      return at && (It.role = "combobox", It["aria-expanded"] = wc, It["aria-haspopup"] = am, It["aria-controls"] = Do ? bi?.id : void 0, It["aria-autocomplete"] = g ? "none" : V), {
        reference: It,
        floating: {
          role: "presentation"
        }
      };
    }, [Nn, Do, wc, am, bi?.id, V, g]),
    tn = cl(_n, {
      enabled: !ie && E,
      event: "mousedown-only",
      toggle: !1,
      touchOpenDelay: bo ? 0 : 100,
      reason: Ee.inputPress
    }),
    rn = mp(_n, {
      enabled: !ie && !zr,
      outsidePressEvent: {
        mouse: "sloppy",
        touch: "intentional"
      },
      bubbles: zr ? !0 : void 0,
      outsidePress(ve) {
        const Ae = Fr(ve);
        return !tt(Pn, Ae) && !tt(Je.current, Ae) && !tt(wt.current, Ae) && !tt(sx, Ae);
      }
    }),
    ma = Wv(_n, {
      enabled: !ie,
      id: Ce,
      listRef: O,
      activeIndex: rm,
      selectedIndex: Va,
      virtual: !0,
      loopFocus: A,
      allowEscape: A && !Ze,
      focusItemOnOpen: ce || u === "none" && !Ze ? !1 : "auto",
      focusItemOnHover: k,
      resetOnPointerLeave: !T,
      orientation: w ? "horizontal" : void 0,
      rtl: Te === "rtl",
      disabledIndices: zn,
      grid: w ? ND : void 0,
      onNavigate(ve, Ae) {
        !Ae && !Nt || Ke === "ending" || He(Ae ? {
          activeIndex: ve,
          type: Ue.current ? Ee.keyboard : Ee.pointer
        } : {
          activeIndex: ve
        });
      }
    }),
    wo = xt.useMemo(() => un(ma.reference, {
      onKeyDown(ve) {
        w && Ve.state.activeIndex == null && (ve.key === "ArrowLeft" || ve.key === "ArrowRight") && ve.preventBaseUIHandler();
      }
    }, rn.reference, tn.reference, ro.reference), [ma.reference, rn.reference, tn.reference, ro.reference, w, Ve]),
    yc = xt.useMemo(() => un(xp, rn.floating), [rn.floating]),
    Sc = xt.useMemo(() => un(ma.floating, ro.floating), [ma.floating, ro.floating]),
    Cc = xt.useMemo(() => {
      const ve = ma.item;
      return ve ? {
        ...ve,
        onFocus: void 0
      } : Wt;
    }, [ma.item]);
  Ve.useContextCallback("setOpen", Kt), Ve.useContextCallback("setInputValue", Xe), Ve.useContextCallback("setSelectedValue", sr), Ve.useContextCallback("setIndices", He), Ve.useContextCallback("handleSelection", fr), Ve.useContextCallback("forceMount", Zt), Ve.useContextCallback("requestSubmit", Mn), Ve.useContextCallback("onOpenChangeComplete", r), Rb(() => {
    Ve.update({
      inline: G,
      popupProps: yc,
      listProps: Sc,
      inputProps: wo,
      triggerProps: rt,
      itemProps: Cc
    });
  });
  const oo = {
    id: Ce,
    selectedValue: nt,
    open: Nt,
    mounted: de,
    transitionStatus: Ke,
    items: be,
    inline: G,
    popupProps: yc,
    listProps: Sc,
    inputProps: wo,
    triggerProps: rt,
    itemProps: Cc,
    openMethod: ut,
    selectionMode: u,
    name: xe,
    form: h,
    disabled: ie,
    readOnly: g,
    required: x,
    grid: w,
    virtualized: B,
    openOnInputClick: E,
    itemToStringLabel: Se,
    modal: L,
    autoHighlight: Ze,
    isItemEqualToValue: _,
    submitOnItemClick: Z,
    hasInputValue: Tt
  };
  Oe(() => {
    Ve.update({
      ...oo,
      inputOwnsFormValue: u === "none" && (G || !Ve.state.inputInsidePopup)
    });
  }, [Ve, ...Object.values(oo)]);
  const Ec = xa(v, he.inputRef),
    im = xt.useMemo(() => ({
      query: cr,
      hasItems: yt,
      filteredItems: An,
      flatFilteredValues: pr
    }), [cr, yt, An, pr]),
    cm = xt.useMemo(() => Array.isArray(Hr) ? "" : Ko(Hr, R), [Hr, R]),
    _t = Ie && Array.isArray(nt) && nt.length > 0,
    no = Ie || u === "none" && om ? void 0 : xe,
    on = xt.useMemo(() => !Ie || !Array.isArray(nt) || !xe ? null : nt.map(ve => {
      const Ae = Ko(ve, R);
      return Ei("input", {
        type: "hidden",
        form: h,
        name: xe,
        value: Ae,
        disabled: ie
      }, Ae);
    }), [Ie, nt, h, xe, R, ie]),
    nn = x7(xt.Fragment, {
      children: [e.children, Ei("input", {
        ...he.getValidationProps(ie, {
          onFocus() {
            if (bo) {
              Pn?.focus();
              return;
            }
            (F.current || Pn)?.focus();
          },
          onChange(ve) {
            if (ve.nativeEvent.defaultPrevented || ie || g) return;
            const Ae = ve.currentTarget.value,
              at = Ae.toLowerCase(),
              It = We(Ee.none, ve.nativeEvent),
              mr = a(() => U.current.findIndex(er => Ko(er, R).toLowerCase() === at || Y(er).toLowerCase() === at), "findSerializedMatchIndex");
            function lr() {
              if (Ie) return;
              if (u === "none") {
                Xe(Ae, It);
                return;
              }
              let er = mr();
              er === -1 && (er = U.current.findIndex((an, yi) => {
                const ja = H.current[yi];
                return ja != null && ja.toLowerCase() === at;
              }));
              const Kr = er === -1 ? void 0 : U.current[er];
              Kr != null && sr?.(Kr, It);
            }
            a(lr, "handleChange"), Me && (Zt(), re && mr() === -1 && Ve.set("forceMounted", !0)), queueMicrotask(lr);
          }
        }),
        id: Ce && no == null ? `${Ce}-hidden-input` : void 0,
        form: h,
        name: no,
        autoComplete: W,
        disabled: ie,
        required: x && !_t,
        readOnly: g,
        value: cm,
        ref: Ec,
        style: no ? Ym : $m,
        tabIndex: -1,
        "aria-hidden": !0,
        suppressHydrationWarning: !0
      }), on]
    });
  return Ei(aw.Provider, {
    value: Ve,
    children: Ei(iw.Provider, {
      value: _n,
      children: Ei(sw.Provider, {
        value: yt,
        children: Ei(cw.Provider, {
          value: im,
          children: Ei(mw.Provider, {
            value: or,
            children: nn
          })
        })
      })
    })
  });
}
var qZ = N({
  "AriaCombobox.mjs"() {
    "use client";

    ur(), Ab(), bt(), KO(), $t(), Gc(), qc(), Xm(), Co(), pl(), yr(), dr(), zo(), GZ(), xn(), Xt(), Yt(), rr(), KZ(), gn(), vn(), _b(), Bb(), vl(), Fp(), FD(), ri(), ob(), YZ(), Sp(), ls(), oi(), Wc(), Ta(), Ia(), XZ(), Sl(), BD(), a(UD, "AriaCombobox");
  }
});
function jD(e) {
  const {
    multiple: t = !1,
    defaultValue: r,
    value: o,
    onValueChange: n,
    autoComplete: i,
    ...c
  } = e;
  return g7(UD, {
    ...c,
    selectionMode: t ? "multiple" : "single",
    selectedValue: o,
    defaultSelectedValue: r,
    onSelectedValueChange: n,
    formAutoComplete: i
  });
}
var ZZ = N({
    "ComboboxRoot.mjs"() {
      "use client";

      qZ(), a(jD, "ComboboxRoot");
    }
  }),
  HD,
  QZ = N({
    "ComboboxLabel.mjs"() {
      "use client";

      ot(), vn(), Hi(), oD(), Np(), rr(), HD = v7.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            style: i,
            ...c
          } = t,
          s = c;
        delete s.id;
        const m = Go(),
          l = nr(),
          u = l.useState("inputInsidePopup"),
          d = l.useState("triggerElement"),
          p = l.useState("inputElement"),
          h = l.useState("id"),
          f = jb(h),
          g = d?.id ?? (u ? h : void 0),
          x = Ub({
            id: f,
            fallbackControlId: g,
            setLabelId(v) {
              const w = typeof v == "function" ? v(l.state.labelId) : v;
              l.set("labelId", w);
            }
          });
        return et("div", t, {
          ref: r,
          state: m.state,
          props: [x, c],
          stateAttributesMapping: us
        });
      }, "ComboboxLabel"));
    }
  });
function zD(e) {
  const {
      children: t,
      placeholder: r
    } = e,
    o = nr(),
    n = o.useState("itemToStringLabel"),
    i = o.useState("selectedValue"),
    c = o.useState("items"),
    s = o.useState("selectionMode") === "multiple",
    m = o.useState("hasSelectedValue"),
    l = !m && r != null && t == null,
    u = o.useState("hasNullItemLabel", l);
  let d = null;
  return typeof t == "function" ? d = t(i) : t != null ? d = t : !m && r != null && !u ? d = r : s && Array.isArray(i) ? d = Vb(i, c, n) : d = Ap(i, c, n), w7(b7.Fragment, {
    children: d
  });
}
var JZ = N({
    "ComboboxValue.mjs"() {
      "use client";

      rr(), Ta(), a(zD, "ComboboxValue");
    }
  }),
  eQ,
  tQ,
  GD,
  KD,
  rQ = N({
    "ComboboxInputDataAttributes.mjs"() {
      Lr(), eQ = Om.popupOpen, tQ = Om.pressed, GD = "data-popup-side", KD = "data-list-empty";
    }
  }),
  Up,
  xw = N({
    "stateAttributesMapping.mjs"() {
      Lr(), Hi(), rQ(), Up = {
        ...C0,
        ...us,
        popupSide: a(e => e ? {
          [GD]: e
        } : null, "popupSide"),
        listEmpty: a(e => e ? {
          [KD]: ""
        } : null, "listEmpty")
      };
    }
  });
function gw() {
  return Ak.useContext(vw);
}
var vw,
  bw = N({
    "ComboboxChipsContext.mjs"() {
      "use client";

      vw = Ak.createContext(void 0), a(gw, "useComboboxChipsContext");
    }
  });
function El(e) {
  const t = Pk.useContext(ww);
  if (t === void 0 && !e) throw new Error(zt(21));
  return t;
}
var ww,
  kl = N({
    "ComboboxPositionerContext.mjs"() {
      "use client";

      ur(), ww = Pk.createContext(void 0), a(El, "useComboboxPositionerContext");
    }
  }),
  yw,
  WD = N({
    "ComboboxInternalDismissButton.mjs"() {
      "use client";

      Gc(), Xm(), qa(), Xt(), Yt(), rr(), yw = y7.forwardRef(a(function (t, r) {
        const o = nr(),
          {
            buttonRef: n,
            getButtonProps: i
          } = pn({
            native: !1
          }),
          c = xa(r, n);
        function s(l) {
          o.context.setOpen(!1, We(Ee.closePress, l.nativeEvent, l.currentTarget));
        }
        a(s, "handleDismiss");
        const m = i({
          onClick: s
        });
        return S7("span", {
          ref: c,
          ...m,
          "aria-label": "Dismiss",
          tabIndex: void 0,
          style: Ym
        });
      }, "ComboboxInternalDismissButton"));
    }
  });
function jp(e) {
  const t = e.useState("mounted"),
    r = e.useState("popupSide"),
    o = e.useState("positionerElement");
  return t && o ? r : null;
}
function gs() {
  return Gi().filteredItems.length === 0;
}
function Sw(e) {
  return e === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function Cw(e, t) {
  const r = e >= t - 1 ? t - 2 : e;
  return r >= 0 ? r : void 0;
}
function Ew(e, t, r) {
  const o = e.context.listRef.current[t];
  o && (e.context.selectionEventRef.current = r, o.click(), e.context.selectionEventRef.current = null);
}
var Ki = N({
    "parts.mjs"() {
      "use client";

      rr(), a(jp, "usePopupSide"), a(gs, "useListEmpty"), a(Sw, "getChipNavigationKeys"), a(Cw, "getIndexAfterChipRemoval"), a(Ew, "clickHighlightedItem");
    }
  }),
  $D,
  oQ = N({
    "ComboboxInput.mjs"() {
      "use client";

      $t(), hn(), Kn(), ot(), rr(), xw(), vn(), Hi(), ds(), bw(), xn(), kl(), Xt(), Yt(), Sl(), WD(), Ki(), $D = Ac.forwardRef(a(function (t, r) {
        const {
            render: o,
            className: n,
            disabled: i = !1,
            id: c,
            style: s,
            ...m
          } = t,
          {
            state: l,
            disabled: u,
            setTouched: d,
            setFocused: p,
            validationMode: h,
            validation: f
          } = Go(),
          {
            labelId: g
          } = zi(),
          x = gw(),
          w = !!El(!0),
          y = nr(),
          b = Lp(),
          C = xs(),
          I = y.useState("required"),
          E = y.useState("disabled"),
          S = y.useState("readOnly"),
          T = y.useState("name"),
          k = y.useState("form"),
          A = y.useState("selectionMode"),
          M = y.useState("autoHighlight"),
          R = y.useState("inputProps"),
          _ = y.useState("triggerProps"),
          B = y.useState("open"),
          G = y.useState("mounted"),
          j = y.useState("selectedValue"),
          L = y.useState("id"),
          K = y.useState("inline"),
          V = y.useState("modal"),
          W = !!M,
          ee = jp(y),
          Z = u || E || i,
          z = gs(),
          ne = w || K,
          pe = !ne || V,
          me = fn(c ?? (ne ? void 0 : L)),
          X = w ? Pb : l,
          [Le, we] = Ac.useState(null),
          Pe = Ac.useRef(!1),
          Q = Ac.useRef(null),
          he = Ac.useRef(!1),
          Te = A === "none" && !w,
          Ce = Fe(ue => {
            const Y = w || y.state.inline;
            Y && !y.state.hasInputValue && y.context.setInputValue("", We(Ee.none)), y.update({
              inputElement: ue,
              inputInsidePopup: Y,
              inputOwnsFormValue: Te
            });
          }),
          ge = w ? m : f.getValidationProps(Z, m);
        function le() {
          y.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type: y.context.keyboardActiveRef.current ? Ee.keyboard : Ee.pointer
          });
        }
        a(le, "clearHighlight");
        function re() {
          y.context.keyboardActiveRef.current = !1;
        }
        a(re, "markPointerActive");
        const oe = {
          ...X,
          open: B,
          disabled: Z,
          readOnly: S,
          popupSide: ee,
          listEmpty: z
        };
        function be(ue) {
          if (!x) return;
          let Y;
          const {
              highlightedChipIndex: ce
            } = x,
            J = x.chipsRef.current.length,
            [$, fe] = Sw(C);
          return ce !== void 0 ? (ue.key === $ ? (ue.preventDefault(), ce > 0 ? Y = ce - 1 : Y = void 0) : ue.key === fe ? (ue.preventDefault(), ce < J - 1 ? Y = ce + 1 : Y = void 0) : (ue.key === "Backspace" || ue.key === "Delete") && (ue.preventDefault(), Y = Cw(ce, j.length), le()), Y) : (ue.key === $ && (ue.currentTarget.selectionStart ?? 0) === 0 && j.length > 0 && (ue.preventDefault(), Y = J > 0 ? J - 1 : void 0), Y);
        }
        a(be, "handleKeyDown");
        const Re = et("input", t, {
            state: oe,
            ref: [r, y.context.inputRef, Ce],
            props: [R, _, {
              value: Le ?? b,
              "aria-readonly": S || void 0,
              "aria-required": I || void 0,
              "aria-labelledby": g,
              disabled: Z,
              readOnly: S,
              required: A === "none" ? I : void 0,
              form: k,
              ...(Te && T && {
                name: T
              }),
              id: me,
              onFocus() {
                if (p(!0), !K || !he.current) return;
                he.current = !1;
                const ue = Q.current;
                ue == null || !Object.hasOwn(y.context.valuesRef.current, ue) || y.context.setIndices({
                  activeIndex: ue
                });
              },
              onBlur() {
                d(!0), p(!1);
                const ue = y.state.activeIndex;
                if (K && ue !== null && M !== "always" && (Q.current = ue, he.current = !0, y.context.setIndices({
                  activeIndex: null
                })), h === "onBlur") {
                  const Y = A === "none" ? b : j;
                  f.commit(Y);
                }
              },
              onCompositionStart(ue) {
                Sr.os.android || (Pe.current = !0, we(ue.currentTarget.value));
              },
              onCompositionEnd(ue) {
                Pe.current = !1;
                const Y = ue.currentTarget.value;
                we(null), y.context.setInputValue(Y, We(Ee.inputChange, ue.nativeEvent));
              },
              onChange(ue) {
                const Y = ue.nativeEvent,
                  ce = Y.inputType,
                  J = !ce || ce === "insertReplacementText",
                  $ = Pe.current || !J;
                function fe(te) {
                  S || Z || !te || !$ || (y.context.setOpen(!0, We(Ee.inputChange, Y)), W || le());
                }
                if (a(fe, "maybeOpenOnInput"), Pe.current) {
                  const te = ue.currentTarget.value;
                  we(te), te === "" && !y.state.openOnInputClick && !y.state.inputInsidePopup && y.context.setOpen(!1, We(Ee.inputClear, Y));
                  const F = te.trim(),
                    ae = W && F !== "";
                  fe(F), B && y.state.activeIndex !== null && !ae && le();
                  return;
                }
                const P = We(Ee.inputChange, Y);
                if (y.context.setInputValue(ue.currentTarget.value, P), P.isCanceled) return;
                const O = ue.currentTarget.value === "",
                  H = We(Ee.inputClear, Y);
                O && !y.state.inputInsidePopup && (A === "single" && y.context.setSelectedValue(null, H), y.state.openOnInputClick || y.context.setOpen(!1, H)), fe(ue.currentTarget.value.trim()), B && y.state.activeIndex !== null && !W && le();
              },
              onKeyDown(ue) {
                if (ue.ctrlKey || ue.shiftKey || ue.altKey || ue.metaKey) return;
                if (y.context.keyboardActiveRef.current = !0, Z || S) {
                  S && ue.key === "Enter" && B && y.state.activeIndex !== null && Jt(ue);
                  return;
                }
                const Y = ue.currentTarget,
                  ce = Y.scrollWidth - Y.clientWidth,
                  J = C === "rtl";
                if (ue.key === "Home") {
                  Jt(ue);
                  const P = Sr.engine.gecko && J ? Y.value.length : 0;
                  Y.setSelectionRange(P, P), Y.scrollLeft = 0;
                  return;
                }
                if (ue.key === "End") {
                  Jt(ue);
                  const P = Sr.engine.gecko && J ? 0 : Y.value.length;
                  Y.setSelectionRange(P, P), Y.scrollLeft = J ? -ce : ce;
                  return;
                }
                if (!G && ue.key === "Escape") {
                  const P = A === "multiple" && Array.isArray(j) ? j.length === 0 : j === null,
                    O = We(Ee.escapeKey, ue.nativeEvent),
                    H = A === "multiple" ? [] : null;
                  y.context.setInputValue("", O), y.context.setSelectedValue(H, O), !P && !y.state.inline && !O.isPropagationAllowed && ue.stopPropagation();
                  return;
                }
                if (x && ue.key === "Backspace" && Y.value === "" && x.highlightedChipIndex === void 0 && Array.isArray(j) && j.length > 0) {
                  const P = x.chipsRef.current.length,
                    O = P > 0 ? P - 1 : j.length - 1,
                    H = j.filter((te, F) => F !== O);
                  le(), y.context.setSelectedValue(H, We(Ee.none, ue.nativeEvent));
                  return;
                }
                const $ = x?.highlightedChipIndex !== void 0,
                  fe = be(ue);
                if (x?.setHighlightedChipIndex(fe), fe !== void 0 ? x?.chipsRef.current[fe]?.focus() : $ && y.context.inputRef.current?.focus(), ue.which !== 229 && ue.key === "Enter" && B) {
                  const P = y.state.activeIndex,
                    O = ue.nativeEvent;
                  if (P === null) {
                    if (K) return;
                    y.context.setOpen(!1, We(Ee.none, O));
                    return;
                  }
                  Jt(ue), Ew(y, P, O);
                }
              },
              onPointerMove: re,
              onPointerDown: re
            }, ge],
            stateAttributesMapping: Up
          }),
          Se = w ? Nk(Mb.Provider, {
            value: Nb,
            children: Re
          }) : Re;
        return C7(Ac.Fragment, {
          children: [B && pe && Nk(yw, {
            ref: y.context.startDismissRef
          }), Se]
        });
      }, "ComboboxInput"));
    }
  });
function kw(e, t, r, o) {
  if (e.baseUIHandlerPrevented) return;
  const n = Fr(e.nativeEvent),
    i = tr(n) ? n : null;
  i !== e.currentTarget && (o?.(i) || d5(i)) || (e.preventDefault(), !r && (t.context.inputRef.current?.focus(), t.state.openOnInputClick && t.context.setOpen(!0, We(Ee.inputPress, e.nativeEvent))));
}