function PIp(t = {}) {
  const e = {
      usage: "search",
      sensitivity: "base",
      ignorePunctuation: !0,
      ...t
    },
    n = `${$0a(t.locale)}|${JSON.stringify(e)}`,
    i = A3a.get(n);
  if (i) return i;
  const r = new Intl.Collator(t.locale, e),
    s = {
      contains(o, a, l) {
        if (!a) return !0;
        const c = jit(o, l);
        for (let u = 0; u <= c.length - a.length; u += 1) if (r.compare(c.slice(u, u + a.length), a) === 0) return !0;
        return !1;
      },
      startsWith(o, a, l) {
        if (!a) return !0;
        const c = jit(o, l);
        return r.compare(c.slice(0, a.length), a) === 0;
      },
      endsWith(o, a, l) {
        if (!a) return !0;
        const c = jit(o, l),
          u = a.length;
        return c.length >= u && r.compare(c.slice(c.length - u), a) === 0;
      }
    };
  return A3a.set(n, s), s;
}
var A3a,
  J6S = L({
    "filter.js"() {
      E(), ztp(), tjt(), A3a = new Map();
    }
  });
import * as MIp from "./react-runtime/react/esm-index-production.js";
function e5S(t = {}) {
  const {
      multiple: e = !1,
      value: n,
      ...i
    } = t,
    r = PIp(i),
    s = MIp.useCallback((o, a, l) => e ? RIp(r, l)(o, a) : Z6S(r, l, n)(o, a), [r, n, e]);
  return MIp.useMemo(() => ({
    ...r,
    contains: s
  }), [s, r]);
}
var DIp,
  NIp = L({
    "useFilter.js"() {
      E(), ZWr(), J6S(), DIp = PIp;
    }
  });
function t5S(t, e = !1) {
  const {
    overflowY: n
  } = Roe(t);
  return n !== "auto" && n !== "scroll" ? !1 : e ? t.clientHeight > 0 : t.scrollHeight > t.clientHeight;
}
var n5S = L({
    "scrollable.js"() {
      E(), tC();
    }
  }),
  R3a,
  JWr,
  i5S = L({
    "constants.js"() {
      E(), R3a = Symbol("none"), JWr = {
        value: R3a,
        index: -1
      };
    }
  });
function r5S(t, e, n) {
  const i = t.get(e);
  if (i !== void 0 || n === Fhi) return i;
  for (const [r, s] of t) if (XRe(r, e, n)) return s;
}
var s5S = L({
  "itemCollection.js"() {
    E(), XSt();
  }
});
import * as oI from "./react-runtime/react/esm-index-production.js";
import { jsx as BWt, jsxs as o5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a5S(t) {
  const {
      id: e,
      onOpenChangeComplete: n,
      defaultSelectedValue: i = null,
      selectedValue: r,
      onSelectedValueChange: s,
      defaultInputValue: o,
      inputValue: a,
      open: l,
      defaultOpen: c = !1,
      selectionMode: u,
      onItemHighlighted: d,
      name: h,
      form: p,
      disabled: f = !1,
      readOnly: g = !1,
      required: _ = !1,
      inputRef: b,
      grid: y = !1,
      items: S,
      filteredItems: k,
      filter: w,
      filterQuery: T,
      openOnInputClick: I = !0,
      autoHighlight: A = !1,
      keepHighlight: P = !1,
      highlightItemOnHover: M = !0,
      loopFocus: N = !0,
      itemToStringLabel: O,
      itemToStringValue: U,
      isItemEqualToValue: j = Fhi,
      virtualized: $ = !1,
      inline: H = !1,
      fillInputOnItemPress: W = !0,
      modal: z = !1,
      limit: K = -1,
      autoComplete: G = "list",
      formAutoComplete: Y,
      locale: Q,
      submitOnItemClick: X = !1
    } = t,
    {
      clearErrors: ee
    } = c_e(),
    {
      setDirty: te,
      validityData: ie,
      setFilled: re,
      name: se,
      disabled: oe,
      setTouched: le,
      setFocused: ce,
      validationMode: ae,
      validation: de
    } = Qj(),
    ue = xD(),
    pe = Q6e({
      id: e
    }),
    me = DIp({
      locale: Q
    }),
    fe = Array.isArray(S) ? null : S;
  if (fe && typeof fe.label != "function") throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: the `items` prop received an object that is not a collection, so its items cannot be read. Pass an array of items, an array of groups with items, or the result of `createItems()`. See https://base-ui.com/react/components/combobox#createitems" : N1(100));
  const be = fe ? fe.data : S,
    ge = fe?.value,
    _e = ge ? void 0 : be,
    Ee = oI.useMemo(() => {
      if (!k || !ge) return;
      const Cr = hLr(k),
        Hr = Cr.map(ge);
      let Us;
      return {
        values: Hr,
        findItem(_o, Li) {
          if (!Us) {
            Us = new Map();
            for (let cr = 0; cr < Hr.length; cr += 1) Us.has(Hr[cr]) || Us.set(Hr[cr], Cr[cr]);
          }
          return r5S(Us, _o, Li);
        }
      };
    }, [k, ge]),
    ye = oI.useMemo(() => fe ? Cr => fe.label(Cr, j, Hr => {
      const Us = Ee?.findItem(Hr, j);
      return Us != null ? fe.itemLabel(Us) : jit(Hr, O);
    }) : O, [fe, O, Ee, j]),
    Te = oI.useMemo(() => fe ? Object.assign(Cr => fe.itemLabel(Cr), {
      selected: Cr => jit(Cr, ye)
    }) : O, [fe, ye, O]);
  function Ce(Cr) {
    return jit(Cr, ye);
  }
  const [De, Re] = oI.useState(!1),
    [Me, Fe] = oI.useState(null),
    we = oI.useRef(Me),
    $e = oI.useRef([]),
    Le = oI.useRef([]),
    qe = oI.useRef(null),
    Ue = oI.useRef(null),
    Pe = oI.useRef(null),
    Oe = oI.useRef(null),
    Je = oI.useRef(null),
    it = oI.useRef(!0),
    rt = oI.useRef(!1),
    Ke = oI.useRef(null),
    nt = oI.useRef(null),
    ze = oI.useRef(null),
    ct = oI.useRef(JWr),
    ht = oI.useRef(null),
    xe = oI.useRef([]),
    lt = oI.useRef(null),
    He = oe || f,
    Ne = se ?? h,
    tt = u === "multiple",
    ot = u === "single",
    gt = a !== void 0 || o !== void 0,
    pt = be !== void 0,
    mt = k !== void 0;
  let bt;
  A === "always" ? bt = "always" : bt = A ? "input-change" : !1;
  const [It, Et] = fne({
      controlled: r,
      default: tt ? i ?? Dz : i,
      name: "Combobox",
      state: "selectedValue"
    }),
    Tt = oI.useMemo(() => w === null ? () => !0 : w !== void 0 ? w : RIp(me, Te), [w, me, Te]),
    Gt = pB(() => gt ? o ?? "" : ot ? Ce(It) : "").current,
    [jt, Ft] = fne({
      controlled: a,
      default: Gt,
      name: "Combobox",
      state: "inputValue"
    }),
    [Wt, nn] = fne({
      controlled: l,
      default: c,
      name: "Combobox",
      state: "open"
    }),
    tn = Fla(be),
    gn = !Wt && Me !== null ? Me : String(jt).trim(),
    Tn = ot ? Ce(It) : "",
    In = ot && !De && gn !== "" && Tn.length === gn.length && me.contains(Tn, gn),
    en = In ? "" : T ?? gn,
    wn = pt && mt && In && (!fe || fe.hasValue(It, j)),
    fn = oI.useMemo(() => be ? hLr(be) : Dz, [be]),
    xn = oI.useMemo(() => {
      if (k && !wn) return k;
      if (!be) return Dz;
      if (tn) {
        const Hr = be,
          Us = [];
        let _o = 0;
        for (const Li of Hr) {
          if (K > -1 && _o >= K) break;
          const cr = K > -1 ? K - _o : 1 / 0,
            ar = en === "" ? Li.items.slice(0, cr) : [];
          if (en !== "") for (const Ki of Li.items) {
            if (ar.length >= cr) break;
            Tt(Ki, en, Te) && ar.push(Ki);
          }
          if (ar.length > 0) {
            const Ki = {
              ...Li,
              items: ar
            };
            Us.push(Ki), _o += ar.length;
          }
        }
        return Us;
      }
      if (en === "") return K > -1 ? fn.slice(0, K) : fn;
      const Cr = [];
      for (const Hr of fn) {
        if (K > -1 && Cr.length >= K) break;
        Tt(Hr, en, Te) && Cr.push(Hr);
      }
      return Cr;
    }, [k, wn, be, tn, en, K, Tt, Te, fn]),
    di = oI.useMemo(() => {
      if (Ee && xn === k) return Ee.values;
      const Cr = hLr(xn);
      return ge ? Cr.map(Hr => ge(Hr)) : Cr;
    }, [xn, k, Ee, ge]),
    Vn = pB(() => {
      let Cr = null;
      return H && Wt && pt && u !== "none" && (Cr = Ohi(di, It, j, tt)), new ZHe({
        id: pe,
        labelId: void 0,
        selectedValue: It,
        open: Wt,
        items: _e,
        selectionMode: u,
        name: Ne,
        form: p,
        disabled: He,
        readOnly: g,
        required: _,
        grid: y,
        virtualized: $,
        openOnInputClick: I,
        itemToStringLabel: ye,
        isItemEqualToValue: j,
        modal: z,
        autoHighlight: bt,
        submitOnItemClick: X,
        hasInputValue: gt,
        mounted: !1,
        forceMounted: !1,
        transitionStatus: "idle",
        inline: H,
        activeIndex: null,
        selectedIndex: Cr,
        popupProps: {},
        listProps: {},
        inputProps: {},
        triggerProps: {},
        itemProps: SA,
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
        onOpenChangeComplete: eC,
        setOpen: eC,
        setInputValue: eC,
        setSelectedValue: eC,
        setIndices: eC,
        handleSelection: eC,
        forceMount: eC,
        requestSubmit: eC,
        listRef: $e,
        labelsRef: Le,
        popupRef: qe,
        emptyRef: Je,
        inputRef: Ue,
        startDismissRef: Pe,
        endDismissRef: Oe,
        keyboardActiveRef: it,
        chipsContainerRef: Ke,
        clearRef: nt,
        valuesRef: xe,
        pointerDownItemRef: lt,
        selectionEventRef: ze
      }, xIp);
    }).current,
    Ti = u === "none" ? jt : It,
    hi = oI.useMemo(() => u === "none" ? Ti : Array.isArray(It) ? It.map(Cr => i5e(Cr, U)) : i5e(It, U), [Ti, U, u, It]),
    Ai = Uc(d),
    Ci = Uc(n),
    un = Vn.useState("activeIndex"),
    Ln = Vn.useState("selectedIndex"),
    Jn = Vn.useState("positionerElement"),
    Pi = Vn.useState("listElement"),
    Mi = Vn.useState("triggerElement"),
    $n = Vn.useState("inputElement"),
    Nn = Vn.useState("inputGroupElement"),
    Gn = Vn.useState("inline"),
    Ei = Vn.useState("inputInsidePopup"),
    Pn = Vn.useState("inputOwnsFormValue"),
    An = ot && !Ei && jt === Tn,
    zn = j6(Mi),
    {
      mounted: kn,
      setMounted: Di,
      transitionStatus: on
    } = VRe(Wt),
    {
      openMethod: Xt,
      triggerProps: vn
    } = Hla(Wt),
    Hn = Uc(() => hi);
  Bit(Ei ? zn : Ue, pe, Ti, Hn, !He, h);
  const Rn = Uc(() => {
      be ? Le.current = di.map(Ce) : Vn.set("forceMounted", !0);
    }),
    Bn = Uc((Cr, Hr, Us) => {
      if (Hr === -1) {
        if (ct.current === JWr) return;
        ct.current = JWr;
      } else ct.current = {
        value: Cr,
        index: Hr
      };
      Ai(Cr, Pit(Us, void 0, {
        index: Hr
      }));
    }),
    Hi = Uc(Cr => {
      const Hr = {};
      Cr.activeIndex !== void 0 && (Hr.activeIndex = Cr.activeIndex), Cr.selectedIndex !== void 0 && (Hr.selectedIndex = Cr.selectedIndex), Vn.update(Hr);
      const Us = Cr.activeIndex;
      if (Us === void 0) return;
      const _o = Cr.type || ZN;
      Us === null ? Bn(void 0, -1, _o) : Bn(xe.current[Us], Us, _o);
    }),
    vi = Uc((Cr, Hr) => {
      if (t.onInputValueChange?.(Cr, Hr), !Hr.isCanceled) {
        if (rt.current = Hr.reason === a_e, Hr.reason === VSt) {
          Wt && Me !== null && Fe(null);
          const Us = Hr.event,
            _o = Us.inputType;
          if (Us.type === "compositionend" || _o != null && _o !== "" && _o !== "insertReplacementText") {
            const cr = Cr.trim() !== "";
            cr && Re(!0), ht.current = {
              hasQuery: cr
            };
            const ar = Vn.state.listElement;
            if (!Vn.state.virtualized && ar) {
              const Ki = qe.current;
              for (const _s of $He(ar.firstElementChild ?? ar)) {
                if (!MC(_s) || (Ki ? !lg(Ki, _s) : _s.getAttribute("role") === "dialog")) break;
                if (t5S(_s)) {
                  _s.scrollTop = 0;
                  break;
                }
              }
            }
            cr && bt && Vn.state.activeIndex == null && (Wt || Gn) && Vn.set("activeIndex", 0);
          }
        } else Hr.reason === a_e && Cr === "" && Vn.state.inputInsidePopup && (ht.current = {
          hasQuery: !1,
          selection: !0
        });
        Ft(Cr);
      }
    }),
    nr = Uc(Cr => {
      const Hr = !Cr && Ei && !Gn && jt !== "" && (String(jt).trim() === Me || jt === Tn);
      !Cr && (Hr || jt === "" || An) && Re(!1), Fe(null), Hr && vi("", fp(a_e));
    }),
    $i = Uc((Cr, Hr) => {
      if (Wt !== Cr && (Hr.reason === KSt && pt && di.length === 0 && !Je.current && Hr.allowPropagation(), t.onOpenChange?.(Cr, Hr), !Hr.isCanceled && (Cr && Me !== null && nr(Hr.reason === VSt), !Cr && De && (ot ? (Gn || Fe(gn), gn === "" && Re(!1)) : tt && (Gn || Fe(gn), Ei && Hi({
        activeIndex: null
      }), (!Ei || Gn) && vi("", fp(a_e, Hr.event, void 0, {
        isItemPress: Hr.reason === nWe
      })))), nn(Cr), !Cr && Ei && (Hr.reason === iWe || Hr.reason === g1n) && (le(!0), ce(!1), ae === "onBlur")))) {
        const Us = u === "none" ? jt : It;
        de.commit(Us);
      }
    }),
    mi = Uc((Cr, Hr) => {
      if (s?.(Cr, Hr), Hr.isCanceled) return;
      Et(Cr), (u === "none" && qe.current && W || ot && !Vn.state.inputInsidePopup) && vi(Ce(Cr), fp(Hr.reason, Hr.event));
    }),
    _r = Uc((Cr, Hr) => {
      const Us = U6(Cr),
        _o = ze.current ?? Cr;
      ze.current = null;
      const Li = fp(nWe, _o),
        cr = Us?.closest("a")?.getAttribute("href");
      if (cr) {
        cr.startsWith("#") && $i(!1, Li);
        return;
      }
      if (tt) {
        const ar = Array.isArray(It) ? It : [],
          Ki = uLr(ar, Hr, j),
          _s = Ki ? GTh(ar, Hr, j) : [...ar, Hr];
        if (mi(_s, Li), Li.isCanceled || !(Ue.current ? Ue.current.value.trim() !== "" : !1)) return;
        if (Vn.state.inputInsidePopup) {
          vi("", fp(a_e, Li.event, void 0, {
            isItemPress: !0
          }));
          const Is = ht.current;
          Is && !Ki && (Is.toggledValue = Hr);
        } else $i(!1, Li);
      } else {
        if (mi(Hr, Li), Li.isCanceled) return;
        $i(!1, Li);
      }
    }),
    rs = Uc(() => {
      const Cr = de.inputRef.current?.form ?? Vn.state.inputElement?.form;
      Cr && typeof Cr.requestSubmit == "function" && Cr.requestSubmit();
    }),
    As = Uc(() => {
      if (Di(!1), Ci?.(!1), Re(!1), Fe(null), Hi(u === "none" ? {
        activeIndex: null,
        selectedIndex: null
      } : {
        activeIndex: null
      }), tt && Ue.current && Ue.current.value !== "" && !rt.current && vi("", fp(a_e)), ot) if (Vn.state.inputInsidePopup) Ue.current && Ue.current.value !== "" && vi("", fp(a_e));else {
        const Cr = Ce(It);
        Ue.current && Ue.current.value !== Cr && vi(Cr, fp(Cr === "" ? a_e : ZN));
      }
    }),
    Wr = oI.useMemo(() => Gn && Jn ? {
      current: Jn.closest('[role="dialog"]')
    } : qe, [Gn, Jn]);
  OZ({
    enabled: !t.actionsRef,
    open: Wt,
    ref: Wr,
    onComplete() {
      Wt || As();
    }
  }), oI.useImperativeHandle(t.actionsRef, () => ({
    unmount: As
  }), [As]), Ru(function () {
    const Hr = we.current !== null && Me === null;
    if (we.current = Me, Wt && (!Hr || !pt) || (Wt || (lt.current = null), u === "none")) return;
    const Us = pt ? di : xe.current;
    Hi({
      selectedIndex: Ohi(Us, It, j, tt)
    });
  }, [Wt, Me, It, u, tt, pt, di, j, Hi]), Ru(() => {
    be && (xe.current = di, $e.current.length = di.length);
  }, [be, di]), Ru(() => {
    const Cr = ht.current;
    if (Cr) {
      const Ki = Wt || Gn || Vn.state.positionerElement?.hidden === !1;
      if (Cr.hasQuery) bt && Ki && Vn.set("activeIndex", 0), ht.current = null;else if (String(jt).trim() === "" && (ht.current = null, Ki)) {
        const _s = Cr.selection;
        bt === "always" && !_s && Vn.state.selectionMode === "none" && Vn.set("activeIndex", 0), queueMicrotask(() => {
          if (!Vn.state.open && !Vn.state.inline || Ue.current && Ue.current.value.trim() !== "") return;
          const Hs = Vn.state.selectedValue,
            Is = Vn.state.selectionMode === "multiple";
          if (Is && Array.isArray(Hs) ? Hs.length > 0 : Vn.state.selectionMode !== "none" && Hs != null) {
            const xa = pt || mt ? di : xe.current,
              pa = I1n(xa, Cr.toggledValue, Vn.state.isItemEqualToValue);
            Vn.set("activeIndex", pa !== -1 ? pa : Ohi(xa, Hs, Vn.state.isItemEqualToValue, Is));
          } else _s ? Vn.set("activeIndex", null) : bt === "always" && Vn.set("activeIndex", 0);
        });
      }
    }
    if (!Wt && !Gn) return;
    const Us = pt || mt ? di : xe.current,
      _o = Vn.state.activeIndex;
    if (_o == null) {
      if (bt === "always" && Us.length > 0) {
        Vn.set("activeIndex", 0);
        return;
      }
      Bn(void 0, -1, ZN);
      return;
    }
    if (_o >= Us.length) {
      Bn(void 0, -1, ZN), Vn.set("activeIndex", null);
      return;
    }
    const Li = Us[_o],
      cr = ct.current.value,
      ar = cr !== R3a && XRe(Li, cr, Vn.state.isItemEqualToValue);
    (ct.current.index !== _o || !ar) && Bn(Li, _o, ZN);
  }, [un, bt, Bn, mt, pt, di, Gn, Wt, Vn, jt]), Ru(() => {
    if (u === "none") {
      re(String(jt) !== "");
      return;
    }
    re(tt ? Array.isArray(It) && It.length > 0 : It != null);
  }, [re, u, jt, It, tt]), oI.useEffect(() => {
    pt && bt && di.length === 0 && Hi({
      activeIndex: null
    });
  }, [pt, bt, di.length, Hi]);
  function Ji() {
    Wt && gn !== "" && gn !== String(Gt) && !An && Re(!0);
  }
  function gs() {
    Wt && Me !== null && nr(!1);
  }
  let zs = !1;
  function Jr() {
    !zs && jt !== Tn && (zs = !0, vi(Tn, fp(ZN)));
  }
  function mo() {
    u !== "none" && (ee(Ne), te(HTh(It, ie.initialValue, j)), de.change(It), ot && !gt && !Ei && Jr());
  }
  function ml() {
    ot && !gt && !Ei && !De && Jr();
  }
  function Pa() {
    u === "none" && (ee(Ne), te(jt !== ie.initialValue), de.change(jt));
  }
  The(gn, Ji), The(Wt, gs), The(It, mo), The(Tn, ml), The(be, ml), The(jt, Pa);
  const Or = ETh({
      open: Gn ? !0 : Wt,
      onOpenChange: $i,
      elements: {
        reference: Ei ? Mi : $n,
        floating: Jn
      }
    }),
    go = y ? "grid" : "listbox",
    $s = Wt || Gn,
    ha = $s ? "true" : "false",
    Jo = oI.useMemo(() => {
      const Cr = $n?.tagName === "INPUT",
        Hr = $n == null || Cr,
        Us = Hr || $s,
        _o = Hr ? {
          autoComplete: "off",
          spellCheck: "false",
          autoCorrect: "off",
          autoCapitalize: "none"
        } : {};
      return Us && (_o.role = "combobox", _o["aria-expanded"] = ha, _o["aria-haspopup"] = go, _o["aria-controls"] = $s ? Pi?.id : void 0, _o["aria-autocomplete"] = g ? "none" : G), {
        reference: _o,
        floating: {
          role: "presentation"
        }
      };
    }, [$n, $s, ha, go, Pi?.id, G, g]),
    Ol = YUt(Or, {
      enabled: !He && I,
      event: "mousedown-only",
      toggle: !1,
      touchOpenDelay: Ei ? 0 : 100,
      reason: Gaa
    }),
    Zs = QUt(Or, {
      enabled: !He && !Gn,
      outsidePressEvent: {
        mouse: "sloppy",
        touch: "intentional"
      },
      bubbles: Gn ? !0 : void 0,
      outsidePress(Cr) {
        const Hr = U6(Cr);
        return !lg(Mi, Hr) && !lg(nt.current, Hr) && !lg(Ke.current, Hr) && !lg(Nn, Hr);
      }
    }),
    io = Ala(Or, {
      enabled: !He,
      id: pe,
      listRef: $e,
      activeIndex: un,
      selectedIndex: Ln,
      virtual: !0,
      loopFocus: N,
      allowEscape: N && !bt,
      focusItemOnOpen: De || u === "none" && !bt ? !1 : "auto",
      focusItemOnHover: M,
      resetOnPointerLeave: !P,
      orientation: y ? "horizontal" : void 0,
      rtl: ue === "rtl",
      disabledIndices: Dz,
      grid: y ? K6S : void 0,
      onNavigate(Cr, Hr) {
        !Hr && !Wt || on === "ending" || Hi(Hr ? {
          activeIndex: Cr,
          type: it.current ? zUt : qaa
        } : {
          activeIndex: Cr
        });
      }
    }),
    Yo = oI.useMemo(() => zj(io.reference, {
      onKeyDown(Cr) {
        y && Vn.state.activeIndex == null && (Cr.key === "ArrowLeft" || Cr.key === "ArrowRight") && Cr.preventBaseUIHandler();
      }
    }, Zs.reference, Ol.reference, Jo.reference), [io.reference, Zs.reference, Ol.reference, Jo.reference, y, Vn]),
    nc = oI.useMemo(() => zj(YSt, Zs.floating), [Zs.floating]),
    wo = oI.useMemo(() => zj(io.floating, Jo.floating), [io.floating, Jo.floating]),
    bl = oI.useMemo(() => {
      const Cr = io.item;
      return Cr ? {
        ...Cr,
        onFocus: void 0
      } : SA;
    }, [io.item]);
  Vn.useContextCallback("setOpen", $i), Vn.useContextCallback("setInputValue", vi), Vn.useContextCallback("setSelectedValue", mi), Vn.useContextCallback("setIndices", Hi), Vn.useContextCallback("handleSelection", _r), Vn.useContextCallback("forceMount", Rn), Vn.useContextCallback("requestSubmit", rs), Vn.useContextCallback("onOpenChangeComplete", n), Pwh(() => {
    Vn.update({
      inline: H,
      popupProps: nc,
      listProps: wo,
      inputProps: Yo,
      triggerProps: vn,
      itemProps: bl
    });
  });
  const hl = {
    id: pe,
    selectedValue: It,
    open: Wt,
    mounted: kn,
    transitionStatus: on,
    items: _e,
    inline: H,
    popupProps: nc,
    listProps: wo,
    inputProps: Yo,
    triggerProps: vn,
    itemProps: bl,
    openMethod: Xt,
    selectionMode: u,
    name: Ne,
    form: p,
    disabled: He,
    readOnly: g,
    required: _,
    grid: y,
    virtualized: $,
    openOnInputClick: I,
    itemToStringLabel: ye,
    modal: z,
    autoHighlight: bt,
    isItemEqualToValue: j,
    submitOnItemClick: X,
    hasInputValue: gt
  };
  Ru(() => {
    Vn.update({
      ...hl,
      inputOwnsFormValue: u === "none" && (H || !Vn.state.inputInsidePopup)
    });
  }, [Vn, ...Object.values(hl)]);
  const Fi = Ioe(b, de.inputRef),
    Kn = oI.useMemo(() => ({
      query: gn,
      hasItems: pt,
      filteredItems: xn,
      flatFilteredValues: di
    }), [gn, pt, xn, di]),
    dr = oI.useMemo(() => Array.isArray(Ti) ? "" : i5e(Ti, U), [Ti, U]),
    Gr = tt && Array.isArray(It) && It.length > 0,
    es = tt || u === "none" && Pn ? void 0 : Ne,
    Si = oI.useMemo(() => !tt || !Array.isArray(It) || !Ne ? null : It.map(Cr => {
      const Hr = i5e(Cr, U);
      return BWt("input", {
        type: "hidden",
        form: p,
        name: Ne,
        value: Hr,
        disabled: He
      }, Hr);
    }), [tt, It, p, Ne, U, He]),
    Bs = o5S(oI.Fragment, {
      children: [t.children, BWt("input", {
        ...de.getValidationProps(He, {
          onFocus() {
            if (Ei) {
              Mi?.focus();
              return;
            }
            (Ue.current || Mi)?.focus();
          },
          onChange(Cr) {
            if (Cr.nativeEvent.defaultPrevented || He || g) return;
            const Hr = Cr.currentTarget.value,
              Us = Hr.toLowerCase(),
              _o = fp(ZN, Cr.nativeEvent),
              Li = () => xe.current.findIndex(ar => i5e(ar, U).toLowerCase() === Us || Ce(ar).toLowerCase() === Us);
            function cr() {
              if (tt) return;
              if (u === "none") {
                vi(Hr, _o);
                return;
              }
              let ar = Li();
              ar === -1 && (ar = xe.current.findIndex((_s, Hs) => {
                const Is = Le.current[Hs];
                return Is != null && Is.toLowerCase() === Us;
              }));
              const Ki = ar === -1 ? void 0 : xe.current[ar];
              Ki != null && mi?.(Ki, _o);
            }
            ot && (Rn(), be && Li() === -1 && Vn.set("forceMounted", !0)), queueMicrotask(cr);
          }
        }),
        id: pe && es == null ? `${pe}-hidden-input` : void 0,
        form: p,
        name: es,
        autoComplete: Y,
        disabled: He,
        required: _ && !Gr,
        readOnly: g,
        value: dr,
        ref: Fi,
        style: es ? zSt : J6e,
        tabIndex: -1,
        "aria-hidden": !0,
        suppressHydrationWarning: !0
      }), Si]
    });
  return BWt(VWr.Provider, {
    value: Vn,
    children: BWt(KWr.Provider, {
      value: Or,
      children: BWt(XWr.Provider, {
        value: pt,
        children: BWt(YWr.Provider, {
          value: Kn,
          children: BWt(QWr.Provider, {
            value: jt,
            children: Bs
          })
        })
      })
    })
  });
}
var l5S = L({
  "AriaCombobox.js"() {
    E(), Mk(), r_e(), Kv(), Mwh(), L1(), e_e(), e5e(), QHe(), $Y(), kE(), tC(), Y6S(), WS(), Cae(), Q6S(), FZ(), W8(), Uit(), u_e(), Z6e(), ZWr(), NIp(), KRe(), Bhi(), n5S(), lWe(), tjt(), XSt(), i5S(), Vj(), s5S(), Ait(), Kb(), fM(), ITh(), XUt(), ZUt(), Rla(), xoe(), Xj();
  }
});
import "./react-runtime/react/esm-index-production.js";
import { jsx as c5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
function P3a(t) {
  const {
    multiple: e = !1,
    defaultValue: n,
    value: i,
    onValueChange: r,
    autoComplete: s,
    ...o
  } = t;
  return c5S(a5S, {
    ...o,
    selectionMode: e ? "multiple" : "single",
    selectedValue: i,
    defaultSelectedValue: n,
    onSelectedValueChange: r,
    formAutoComplete: s
  });
}
var LIp = L({
    "ComboboxRoot.js"() {
      E(), l5S();
    }
  }),
  OIp,
  FIp,
  u5S = L({
    "ComboboxInputDataAttributes.js"() {
      E(), OIp = "data-popup-side", FIp = "data-list-empty";
    }
  }),
  eGr,
  M3a = L({
    "stateAttributesMapping.js"() {
      E(), OW(), BZ(), u5S(), eGr = {
        ...UUt,
        ...Uoe,
        popupSide: t => t ? {
          [OIp]: t
        } : null,
        listEmpty: t => t ? {
          [FIp]: ""
        } : null
      };
    }
  });
import * as BIp from "./react-runtime/react/esm-index-production.js";
function d5S() {
  return BIp.useContext(D3a);
}
var D3a,
  h5S = L({
    "ComboboxChipsContext.js"() {
      E(), D3a = BIp.createContext(void 0), process.env.NODE_ENV !== "production" && (D3a.displayName = "ComboboxChipsContext");
    }
  });
import * as UIp from "./react-runtime/react/esm-index-production.js";
function N3a(t) {
  const e = UIp.useContext(tGr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Combobox.Popup> and <Combobox.Arrow> must be used within the <Combobox.Positioner> component" : N1(21));
  return e;
}
var tGr,
  nGr = L({
    "ComboboxPositionerContext.js"() {
      E(), Mk(), tGr = UIp.createContext(void 0), process.env.NODE_ENV !== "production" && (tGr.displayName = "ComboboxPositionerContext");
    }
  });
import * as p5S from "./react-runtime/react/esm-index-production.js";
import { jsx as m5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iGr,
  jIp = L({
    "ComboboxInternalDismissButton.js"() {
      E(), e_e(), QHe(), WS(), Cae(), Lz(), Kb(), iGr = p5S.forwardRef(function (e, n) {
        const i = F_e(),
          {
            buttonRef: r,
            getButtonProps: s
          } = Nz({
            native: !1
          }),
          o = Ioe(n, r);
        function a(c) {
          i.context.setOpen(!1, fp(thi, c.nativeEvent, c.currentTarget));
        }
        const l = s({
          onClick: a
        });
        return m5S("span", {
          ref: o,
          ...l,
          "aria-label": "Dismiss",
          tabIndex: void 0,
          style: zSt
        });
      }), process.env.NODE_ENV !== "production" && (iGr.displayName = "ComboboxInternalDismissButton");
    }
  });
function L3a(t) {
  const e = t.useState("mounted"),
    n = t.useState("popupSide"),
    i = t.useState("positionerElement");
  return e && i ? n : null;
}
function syi() {
  return aCn().filteredItems.length === 0;
}
function f5S(t) {
  return t === "rtl" ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
}
function g5S(t, e) {
  const n = t >= e - 1 ? e - 2 : t;
  return n >= 0 ? n : void 0;
}
function $Ip(t, e, n) {
  const i = t.context.listRef.current[e];
  i && (t.context.selectionEventRef.current = n, i.click(), t.context.selectionEventRef.current = null);
}
var lCn = L({
  "parts.js"() {
    E(), Cae();
  }
});
import * as cCn from "./react-runtime/react/esm-index-production.js";
import { jsx as HIp, jsxs as v5S } from "./react-runtime/react/esm-jsx-runtime-production.js";