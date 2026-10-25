function y4({
  weight: e = "medium",
  ...t
}) {
  const {
      titleId: r,
      setTitleMounted: o
    } = ki(Zi),
    n = t.id === void 0;
  return Pc(() => {
    if (n) return o(!0), () => o(!1);
  }, [n, o]), Ct(Wo.Title, {
    ...t,
    id: t.id ?? (r || void 0),
    className: _e("text-headline2 text-primary", e === "regular" ? "font-normal" : "font-medium", t.className),
    children: t.children
  });
}
a(y4, "ModalTitle");
function S4(e) {
  const {
      descriptionId: t,
      setDescriptionMounted: r
    } = ki(Zi),
    o = e.id === void 0;
  return Pc(() => {
    if (o) return r(!0), () => r(!1);
  }, [o, r]), Ct(Wo.Description, {
    ...e,
    id: e.id ?? (t || void 0),
    className: _e("text-body text-secondary", e.className),
    children: e.children
  });
}
a(S4, "ModalDescription");
function wy(e) {
  return Ct(yy, {
    outerClassName: "grow",
    children: Ct("div", {
      ...e,
      children: e.children
    })
  });
}
a(wy, "ModalBody");
function C4(e) {
  return Ct(d4, {
    className: "-mx-(--x-modal-pad) -my-4 grow scroll-py-8 overscroll-none px-(--x-modal-pad) py-4",
    children: Ct(wy, {
      ...e
    })
  });
}
a(C4, "ModalScrollingBody");
function E4(e) {
  const t = vy("--x-modal-footer-h");
  return Ct(yy, {
    outerClassName: "sticky bottom-0 z-10",
    children: Ct("div", {
      "data-slot": "xds-modal-footer",
      ...e,
      ref: t,
      className: _e("flex flex-wrap items-center gap-x-3 gap-y-4", "isolate relative", "before:pointer-events-none before:absolute before:-inset-x-(--x-modal-pad) before:-top-12 before:-bottom-(--x-modal-pad) before:-z-10 before:bg-(--x-modal-bg) before:mask-[linear-gradient(to_top,black_20%,rgb(0_0_0/0.85)_40%,rgb(0_0_0/0.5)_65%,rgb(0_0_0/0.15)_85%,transparent)]", "before:opacity-0 before:transition-opacity before:duration-150 before:ease-out group-data-[scroll-fade=end]/xds-modal:before:opacity-100 group-data-[scroll-fade=both]/xds-modal:before:opacity-100", "max-sm:[&>[data-slot=xds-button]]:h-12 max-sm:[&>[data-slot=xds-button]]:flex-1 max-sm:[&>[data-slot=xds-button]]:text-headline2 max-sm:[&>[data-slot=xds-button]_svg:not([class*='size-'])]:size-6", e.className),
      children: e.children
    })
  });
}
a(E4, "ModalFooter");
function k4(e) {
  return Ct("p", {
    "data-slot": "xds-modal-footer-note",
    ...e,
    className: _e("text-subtext3 text-secondary w-full px-4 text-center first:mb-1 sm:px-0 sm:first:text-start sm:last:text-end [&_a]:text-inherit [&_a]:underline", e.className),
    children: e.children
  });
}
a(k4, "ModalFooterNote"), dt.Trigger = f4, dt.Header = g4, dt.Title = y4, dt.Body = wy, dt.ScrollingBody = C4, dt.Content = x4, dt.Description = S4, dt.Footer = E4, dt.FooterNote = k4, dt.Close = Wo.Close, dt.BackButton = b4, dt.CloseButton = w4;
function I4({
  backdropBlur: e,
  className: t,
  backdropRef: r
}) {
  const {
    dismissOnBackdropPress: o,
    requestClose: n
  } = ki(Zi);
  return Ct("div", {
    role: "presentation",
    ref: r,
    className: _e("bg-overlay-normal fixed inset-0 z-50", e && "backdrop-blur-xs", t),
    onClick: a(i => {
      o && n({
        ...We(Ee.outsidePress, i.nativeEvent),
        preventUnmountOnClose() {}
      });
    }, "onClick")
  });
}
a(I4, "InTreeModalBackdrop");
var Al = new Map();
function T4(e, t) {
  Pc(() => {
    const r = e.current;
    if (!r) return;
    const o = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    r.contains(document.activeElement) || r.focus({
      preventScroll: !0
    });
    const n = [];
    for (let i = r; i.parentElement && i !== document.body; i = i.parentElement) for (const c of i.parentElement.children) {
      if (c === i || c === t.current || c instanceof HTMLElement && c.dataset.xdsContainmentExclude !== void 0) continue;
      const s = Al.get(c);
      s === void 0 && c.hasAttribute("inert") || (Al.set(c, (s ?? 0) + 1), s === void 0 && c.setAttribute("inert", ""), n.push(c));
    }
    return () => {
      for (const i of n) {
        const c = Al.get(i) ?? 0;
        if (c > 1) {
          Al.set(i, c - 1);
          continue;
        }
        Al.delete(i), i.removeAttribute("inert");
      }
      o?.isConnected && !o.closest("[inert]") && o.focus({
        preventScroll: !0
      });
    };
  }, [e, t]);
}
a(T4, "useInTreeModalContainment");
function R4({
  children: e,
  className: t,
  popupProps: r,
  setPopupRef: o,
  backdropRef: n
}) {
  const {
      titleId: i,
      descriptionId: c,
      titleMounted: s,
      descriptionMounted: m
    } = ki(Zi),
    l = da(null),
    u = cs(l, o),
    {
      style: d,
      id: p,
      onKeyDown: h,
      ...f
    } = r,
    g = A4(d) ? void 0 : d,
    x = f["aria-labelledby"] ?? (s && !f["aria-label"] ? i : void 0),
    v = f["aria-describedby"] ?? (m ? c : void 0);
  return l4(), T4(l, n), Ct("div", {
    "data-slot": "xds-modal-surface",
    ...f,
    role: f.role ?? "dialog",
    "aria-modal": "true",
    "aria-labelledby": x,
    "aria-describedby": v,
    className: t,
    id: p,
    style: g,
    onKeyDown: h,
    ref: u,
    tabIndex: -1,
    children: e
  });
}
a(R4, "InTreeModalSurface");
function A4(e) {
  return ea(qi(), e);
}
a(A4, "isStyleResolver");
function P4(e) {
  return ea(qi(), e);
}
a(P4, "isCallbackRef");
function N4(e, t) {
  e != null && (P4(e) ? e(t) : e.current = t);
}
a(N4, "assignRef");
var vJ = Or("group/xds-modal fixed z-50 outline-hidden bg-modal shadow-lg transition-all duration-200", {
  variants: {
    size: {
      sm: ["flex flex-col gap-4 overflow-y-auto overscroll-none scrollbar-hide [--x-modal-pad:--spacing(6)] [--x-modal-bg:var(--x-bg-modal)] scroll-pt-[calc(var(--x-modal-header-h,0px)+var(--x-modal-pad)+--spacing(12))] scroll-pb-[calc(var(--x-modal-footer-h,0px)+var(--x-modal-pad)+--spacing(12))]", "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-full sm:max-w-[400px] sm:max-h-[min(85svh,640px)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:p-6"],
      md: ["flex flex-col gap-4 overflow-y-auto overscroll-none scrollbar-hide [--x-modal-pad:--spacing(6)] [--x-modal-bg:var(--x-bg-modal)] scroll-pt-[calc(var(--x-modal-header-h,0px)+var(--x-modal-pad)+--spacing(12))] scroll-pb-[calc(var(--x-modal-footer-h,0px)+var(--x-modal-pad)+--spacing(12))]", "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-full sm:max-w-[524px] sm:max-h-[min(85svh,640px)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:p-6"],
      lg: ["flex flex-col gap-4 overflow-y-auto overscroll-none scrollbar-hide [--x-modal-pad:--spacing(6)] [--x-modal-bg:var(--x-bg-modal)] scroll-pt-[calc(var(--x-modal-header-h,0px)+var(--x-modal-pad)+--spacing(12))] scroll-pb-[calc(var(--x-modal-footer-h,0px)+var(--x-modal-pad)+--spacing(12))]", "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-full sm:max-w-[880px] sm:max-h-[min(85svh,640px)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:p-6"],
      custom: ""
    },
    mobileSize: {
      sm: "max-sm:inset-x-4 max-sm:bottom-auto max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:max-w-[400px] max-sm:max-h-[calc(100svh-2rem)] max-sm:mx-auto max-sm:rounded-lg max-sm:p-6",
      md: "max-sm:inset-x-2 max-sm:bottom-2 max-sm:max-h-[85svh] max-sm:rounded-xl max-sm:p-6",
      lg: "max-sm:inset-0 max-sm:rounded-none max-sm:p-4 max-sm:[--x-modal-pad:--spacing(4)] max-sm:[--x-modal-bg:var(--x-bg-primary)] max-sm:bg-primary max-sm:shadow-none"
    },
    portal: {
      true: "",
      false: ""
    },
    padding: {
      md: "sm:p-6 [--x-modal-pad:--spacing(6)]",
      none: "p-0 sm:p-0 max-sm:p-0 [--x-modal-pad:0px] max-sm:[--x-modal-pad:0px]"
    },
    anchor: {
      center: "",
      top: ""
    }
  },
  compoundVariants: [{
    portal: !0,
    size: ["sm", "md", "lg"],
    class: ["sm:data-[starting-style]:-translate-x-1/2 sm:data-[starting-style]:-translate-y-1/2 sm:data-[starting-style]:scale-95 sm:data-[starting-style]:opacity-0", "sm:data-[ending-style]:-translate-x-1/2 sm:data-[ending-style]:-translate-y-1/2 sm:data-[ending-style]:scale-95 sm:data-[ending-style]:opacity-0"]
  }, {
    portal: !0,
    size: "custom",
    class: ["data-[starting-style]:scale-95 data-[starting-style]:opacity-0", "data-[ending-style]:scale-95 data-[ending-style]:opacity-0"]
  }, {
    portal: !0,
    mobileSize: "sm",
    class: "max-sm:data-[starting-style]:scale-95 max-sm:data-[starting-style]:opacity-0 max-sm:data-[ending-style]:scale-95 max-sm:data-[ending-style]:opacity-0"
  }, {
    portal: !0,
    mobileSize: "md",
    class: "max-sm:data-[starting-style]:translate-y-[calc(100%+8px)] max-sm:data-[ending-style]:translate-y-[calc(100%+8px)]"
  }, {
    portal: !0,
    mobileSize: "lg",
    class: "max-sm:data-[starting-style]:translate-y-full max-sm:data-[ending-style]:translate-y-full"
  }, {
    anchor: "top",
    size: ["sm", "md", "lg"],
    class: ["sm:top-[calc(50svh-min(42.5svh,320px))] sm:translate-y-0", "sm:data-[starting-style]:translate-y-0 sm:data-[ending-style]:translate-y-0"]
  }]
});
function M4(e) {
  const {
      enabled: t,
      threshold: r = 100
    } = e,
    o = da(null),
    n = da(null),
    i = da({
      startY: 0,
      dragging: !1
    });
  function c(l) {
    const u = o.current;
    if (!u) return;
    const d = l.touches[0];
    d && window.matchMedia(fJ.below).matches && (i.current = {
      startY: d.clientY,
      dragging: !0
    }, u.style.transition = "none");
  }
  a(c, "onTouchStart");
  function s(l) {
    const u = o.current,
      d = l.touches[0];
    if (!u || !d || !i.current.dragging) return;
    const p = Math.max(0, d.clientY - i.current.startY);
    u.style.transform = `translateY(${p}px)`;
  }
  a(s, "onTouchMove");
  function m(l) {
    const u = o.current,
      d = l.changedTouches[0];
    if (!u || !d || !i.current.dragging) return;
    i.current.dragging = !1;
    const p = d.clientY - i.current.startY;
    u.style.transition = "", p > r ? (u.style.transform = "translateY(100%)", n.current?.click()) : u.style.transform = "";
  }
  return a(m, "onTouchEnd"), t ? {
    popupRef: o,
    closeRef: n,
    dragHandleProps: {
      onTouchStart: c,
      onTouchMove: s,
      onTouchEnd: m
    }
  } : {
    popupRef: o,
    closeRef: n,
    dragHandleProps: {}
  };
}
a(M4, "useDraggableDismiss");
var bJ = 70;
function yy({
  outerClassName: e,
  outerRef: t,
  ...r
}) {
  const o = da(null),
    n = da(null);
  Pc(() => {
    if (!o.current || !n.current) return;
    let c = 0;
    const s = new ResizeObserver(m => {
      const l = m[0],
        u = l?.borderBoxSize[0]?.blockSize,
        d = n.current;
      if (!l || !d || u === void 0) return;
      const p = performance.now();
      d.style.transitionProperty = p - c < bJ ? "none" : "", c = p, d.style.height = `${u}px`;
    });
    return s.observe(o.current), () => s.disconnect();
  }, []);
  function i(c) {
    n.current = c, N4(t, c);
  }
  return a(i, "setOuterRef"), Ct("div", {
    ref: i,
    className: _e("h-auto transition-[height] duration-200 ease-out", e),
    children: Ct("div", {
      ref: o,
      ...r,
      children: r.children
    })
  });
}
a(yy, "AnimatedContent");
function _4(e) {
  return Ha(dt.Title, {
    weight: "regular",
    ...e
  });
}
a(_4, "DialogTitle");
function O4({
  className: e,
  children: t
}) {
  return Ha(dt.Footer, {
    className: _e("x-commerce-credits-footer", e),
    children: t
  });
}
a(O4, "DialogStepFooter");
function D4(e, t) {
  function r() {
    qk(e), t()?.focus({
      preventScroll: !0
    });
  }
  if (a(r, "swap"), !("startViewTransition" in document) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    r();
    return;
  }
  document.startViewTransition(r);
}
a(D4, "swapDialogStep");
var Sy = {
  Surface: $7,
  Header: dt.Header,
  Title: _4,
  Description: dt.Description,
  Body: dt.Body,
  Footer: dt.Footer,
  StepFooter: O4,
  swapStep: D4
};
function L4({
  children: e
}) {
  return Ha("div", {
    className: "x-commerce text-body flex flex-col gap-4",
    children: e
  });
}
a(L4, "PanelSurface");
function F4({
  children: e
}) {
  return Ha("div", {
    children: e
  });
}
a(F4, "PanelHeader");
function V4(e) {
  return Ha(ft, {
    as: "h2",
    size: "headline2",
    ...e
  });
}
a(V4, "PanelTitle");
function B4({
  className: e,
  children: t
}) {
  return Ha(ft, {
    as: "p",
    size: "body",
    color: "secondary",
    className: e,
    children: t
  });
}
a(B4, "PanelDescription");
function U4({
  className: e,
  children: t,
  ref: r
}) {
  return Ha("div", {
    ref: r,
    className: e,
    children: t
  });
}
a(U4, "PanelBody");
function Cy({
  className: e,
  children: t
}) {
  return Ha("div", {
    className: _e("flex flex-wrap items-center gap-3", e),
    children: t
  });
}
a(Cy, "PanelFooter");
function j4(e, t) {
  qk(e), t()?.focus();
}
a(j4, "swapPanelStep");
var $o = Y7({
  Surface: L4,
  Header: F4,
  Title: V4,
  Description: B4,
  Body: U4,
  Footer: Cy,
  StepFooter: Cy,
  swapStep: j4
});
xr(), db();
var H4 = new Map();
function ys(e) {
  const t = H4.get(e);
  if (t !== void 0) return t;
  let r = ".",
    o = ",";
  const n = new Intl.NumberFormat(e);
  for (const l of n.formatToParts(12345675e-1)) l.type === "decimal" && (r = l.value), l.type === "group" && (o = l.value);
  const i = new Intl.NumberFormat(e, {
      useGrouping: !1
    }).format(1234567890),
    c = n.formatToParts(1234567890).filter(l => l.type === "integer"),
    s = c.at(-1)?.value.length ?? 3,
    m = {
      decimal: r,
      group: o,
      digits: i === "1234567890" ? null : i,
      grouping: c.length > 1 && o !== "" ? {
        primary: s,
        secondary: c.at(-2)?.value.length ?? s,
        minDigits: n.formatToParts(1234).some(l => l.type === "group") ? 4 : 5
      } : null
    };
  return H4.set(e, m), m;
}
a(ys, "numeralsFor");
function Ey(e, t) {
  return e >= "0" && e <= "9" || t.digits !== null && t.digits.includes(e);
}
a(Ey, "isDigit");
function tf(e, t) {
  let r = "";
  for (const o of e) if (Ey(o, t)) r += o;else if (o !== t.group) return null;
  return r;
}
a(tf, "bareInteger");
function Ss(e, t) {
  const {
    grouping: r,
    group: o
  } = t;
  if (r === null) return e;
  const n = Array.from(e);
  if (n.length < r.minDigits) return e;
  const i = [n.splice(-r.primary).join("")];
  for (; n.length > r.secondary;) i.unshift(n.splice(-r.secondary).join(""));
  return n.length > 0 && i.unshift(n.join("")), i.join(o);
}
a(Ss, "groupDigits");
function rf(e, t) {
  const r = e.indexOf(t.decimal);
  return r === -1 ? {
    integer: e,
    rest: ""
  } : {
    integer: e.slice(0, r),
    rest: e.slice(r)
  };
}
a(rf, "splitDecimal");
function Cs(e, t) {
  return e.split(t.group).length - 1;
}
a(Cs, "countGroups");
function z4(e, t, r) {
  const o = ys(r);
  if (o.grouping === null) return e;
  const {
      integer: n,
      rest: i
    } = rf(e, o),
    c = tf(n, o);
  if (c === null) return e;
  const s = rf(t, o).integer,
    m = tf(s, o);
  return m === null || Ss(m, o) !== s || Cs(n, o) > Cs(s, o) || Cs(n, o) > 0 && !G4(m, c) ? e : Ss(c, o) + i;
}
a(z4, "groupMoneyInput");
function G4(e, t) {
  if (e === t) return !0;
  const [r, o] = e.length <= t.length ? [e, t] : [t, e];
  let n = 0;
  for (; n < r.length && r[n] === o[n];) n += 1;
  const i = o.length - r.length;
  return o.slice(n + i) === r.slice(n);
}
a(G4, "isContiguousDigitEdit");
function K4(e, t, r, o) {
  const n = ys(o),
    i = e[r];
  if (n.group === "" || i !== n.group || t !== e.slice(0, r) + e.slice(r + 1)) return null;
  const c = t[r];
  return c === void 0 || !Ey(c, n) ? null : {
    value: t.slice(0, r) + t.slice(r + 1),
    caret: r
  };
}
a(K4, "withoutDigitAfterDeletedGroupMark");
function W4(e, t, r, o) {
  const n = ys(o);
  let i = t - Cs(e.slice(0, t), n),
    c = 0;
  for (; c < r.length && i > 0;) r[c] !== n.group && (i -= 1), c += 1;
  return c;
}
a(W4, "groupedCaret");
var wJ = /[\s\u00A0\u202F\u2019']/g,
  ky = "\0",
  yJ = {
    decimal: ".",
    group: ",",
    digits: null,
    grouping: {
      primary: 3,
      secondary: 3,
      minDigits: 4
    }
  };
function of(e, t) {
  const {
    digits: r
  } = t;
  return r === null ? e : e.replace(/./gu, a(function (n) {
    const i = r.indexOf(n);
    return i === -1 ? n : String((i + 1) % 10);
  }, "toAscii"));
}
a(of, "asciiDigits");
function nf(e, t) {
  const r = ys(t),
    {
      decimal: o,
      group: n
    } = r,
    i = e.trim(),
    {
      integer: c,
      rest: s
    } = rf(i, r),
    m = tf(c, r);
  if (m !== null && Cs(c, r) > 0 && Ss(m, r) === c) return Ss(of(m, r), yJ) + $4(s, r);
  let l = of(i.replace(wJ, ky), r);
  return n !== "" && n !== o && (l = l.replaceAll(n, ky)), o !== "." && (l = l.replaceAll(o, ".")), l.replaceAll(ky, ",");
}
a(nf, "normalizeMoneyInput");
function $4(e, t) {
  const r = of(e, t);
  return t.decimal === "." ? r : r.replaceAll(t.decimal, ".");
}
a($4, "canonicalMarks");
function af(e, t) {
  const r = ys(t),
    [o = "", n] = e.split("."),
    i = Iy(/^[0-9]+$/.test(o) ? Ss(o, r) : o, r);
  return n === void 0 ? i : `${i}${r.decimal}${Iy(n, r)}`;
}
a(af, "localizeMoneyInput");
function Iy(e, t) {
  const {
    digits: r
  } = t;
  return r === null ? e : e.replace(/[0-9]/g, a(function (n) {
    const i = (n.charCodeAt(0) - 48 + 9) % 10;
    return r[i] ?? n;
  }, "toLocale"));
}
a(Iy, "localeDigits");
var Y4 = new Map();
function cf(e, t) {
  const r = `${e}|${t}`,
    o = Y4.get(r);
  if (o !== void 0) return o;
  const n = new Intl.NumberFormat(e, {
      style: "currency",
      currency: t
    }).formatToParts(0),
    i = n.findIndex(s => s.type === "currency"),
    c = {
      symbol: n[i]?.value ?? t,
      side: i < n.findIndex(s => s.type === "integer") ? "start" : "end"
    };
  return Y4.set(r, c), c;
}
a(cf, "currencyAffix");
var X4 = hW(null);
function q4({
  client: e,
  children: t
}) {
  const r = gW(() => ({
    client: e
  }), [e]);
  return vW(X4, {
    value: r,
    children: t
  });
}
a(q4, "PrepaidProvider");
function sf() {
  const e = xW(X4);
  if (!e) throw new Error("usePrepaid requires a <PrepaidProvider> ancestor");
  return e;
}
a(sf, "usePrepaid");
function Es() {
  const {
      client: e
    } = sf(),
    t = wW(() => e.observeWallet(), [e]);
  bW(() => () => t.dispose(), [t]);
  const r = yW(t.subscribe, t.getSnapshot, t.getSnapshot);
  return {
    status: r.status,
    wallet: r.data,
    isRevalidating: r.isRevalidating,
    error: r.error,
    refresh: t.refresh
  };
}
a(Es, "usePrepaidWallet"), xr(), xr();
var Z4 = /^[\p{Sc}\p{L}\s\u00A0]+(?=[\p{Nd}.,\u066B\u066C])/u,
  SJ = /(?<=[\p{Nd}.,\u066B\u066C])[\s\u00A0]*[\p{Sc}\p{L}][\p{Sc}\p{L}.]*[\s\u00A0]*$/u,
  CJ = /^[\d.,]+$/;
function Ty({
  value: e,
  onValueChange: t,
  onRefuse: r
}) {
  const {
    locale: o
  } = jt();
  return {
    ref: SW(a(function (i) {
      if (i == null) return;
      function c(s) {
        s.inputType !== "insertText" || s.data == null || CJ.test(nf(s.data, o)) || (s.preventDefault(), r());
      }
      return a(c, "refuseNonAmount"), i.addEventListener("beforeinput", c), a(function () {
        i.removeEventListener("beforeinput", c);
      }, "detach");
    }, "gateKeystrokes"), [o, r]),
    onChange(n) {
      const i = n.target,
        c = n.nativeEvent;
      let s = i.value,
        m = i.selectionStart ?? s.length;
      if (c instanceof InputEvent && c.inputType === "deleteContentForward" && i.selectionStart != null && i.selectionStart === i.selectionEnd) {
        const h = K4(e, s, i.selectionStart, o);
        h !== null && (s = h.value, m = h.caret);
      }
      const l = s.replace(Z4, "").replace(SJ, ""),
        u = z4(l, e, o);
      if (t(u), u === i.value) return;
      const d = s.length - s.replace(Z4, "").length,
        p = W4(l, Math.min(Math.max(0, m - d), l.length), u, o);
      queueMicrotask(() => {
        document.activeElement === i && i.setSelectionRange(p, p);
      });
    }
  };
}
a(Ty, "useMoneyInput"), xr(), Uo();
var EJ = [1, 4, 10, 20];
function Ry(e) {
  const t = [];
  for (const r of EJ) {
    const o = Math.min(e.minimum.unitMicros * r, e.maximum.unitMicros);
    t.at(-1)?.unitMicros !== o && t.push({
      currencyCode: e.minimum.currencyCode,
      unitMicros: o
    });
  }
  return t;
}
a(Ry, "topUpPresets");
function Q4(e) {
  return Ry(e)[1] ?? e.minimum;
}
a(Q4, "defaultTopUpAmount");
var kJ = /^[^\d.,+-]+/,
  IJ = /^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/,
  TJ = 1e6;
function Po(e, t) {
  const r = e.trim().replace(kJ, "");
  if (!IJ.test(r)) return null;
  const [o = "0", n = ""] = r.replaceAll(",", "").split(".");
  if (n.length > vs(t)) return null;
  const i = Number(o) * TJ + Number(n.padEnd(6, "0"));
  return Number.isSafeInteger(i) ? {
    currencyCode: t,
    unitMicros: i
  } : null;
}
a(Po, "parseMoneyInput");
function Qi(e) {
  const t = e.unitMicros / 1e6;
  return Number.isInteger(t) ? String(t) : t.toFixed(vs(e.currencyCode));
}
a(Qi, "moneyInputValue");
function Ay(e, t) {
  return e === null ? {
    code: "AMOUNT_FORMAT"
  } : e.unitMicros < t.minimum.unitMicros ? {
    code: "BELOW_MINIMUM",
    limit: t.minimum
  } : e.unitMicros > t.maximum.unitMicros ? {
    code: "ABOVE_MAXIMUM",
    limit: t.maximum
  } : null;
}
a(Ay, "amountIssue");
function J4(e, t) {
  const r = t.minimum.currencyCode,
    o = {};
  if (e.amount.trim() !== "") {
    const m = Ay(Po(e.amount, r), t);
    m !== null && (o.amount = m);
  }
  if (!e.autoTopUpEnabled) return o;
  const n = Po(e.threshold, r);
  n === null ? o.threshold = {
    code: "AMOUNT_FORMAT"
  } : n.unitMicros > t.maximum.unitMicros && (o.threshold = {
    code: "ABOVE_MAXIMUM",
    limit: t.maximum
  });
  const i = Po(e.autoTopUpAmount, r),
    c = Ay(i, t);
  if (c !== null && (o.autoTopUpAmount = c), !e.hasMonthlyCap) return o;
  const s = Po(e.monthlyCap, r);
  return s === null ? o.monthlyCap = {
    code: "AMOUNT_FORMAT"
  } : s.unitMicros > t.monthlyCapMaximum.unitMicros ? o.monthlyCap = {
    code: "ABOVE_MAXIMUM",
    limit: t.monthlyCapMaximum
  } : i !== null && s.unitMicros < i.unitMicros && (o.monthlyCap = {
    code: "CAP_BELOW_AMOUNT"
  }), o;
}
a(J4, "validateTopUpForm");
function eF(e, t, r) {
  const o = t === null ? "" : Qi(t);
  return e === null ? {
    amount: o,
    autoTopUpEnabled: !1,
    threshold: "",
    autoTopUpAmount: "",
    hasMonthlyCap: !1,
    monthlyCap: ""
  } : {
    amount: o,
    autoTopUpEnabled: e.enabled,
    threshold: Qi(e.threshold),
    autoTopUpAmount: Qi(e.amount),
    hasMonthlyCap: e.monthlyCap !== null,
    monthlyCap: e.monthlyCap === null ? "" : Qi(e.monthlyCap)
  };
}
a(eF, "topUpFormDefaults");
function tF(e, t) {
  return e.amount.trim() === "" ? null : Po(e.amount, t);
}
a(tF, "checkoutAmount");
function Py(e, t, r) {
  if (!e.autoTopUpEnabled) return t === null ? null : {
    ...t,
    enabled: !1
  };
  const o = {
    currencyCode: r,
    unitMicros: 0
  };
  return {
    enabled: !0,
    threshold: Po(e.threshold, r) ?? o,
    amount: Po(e.autoTopUpAmount, r) ?? o,
    monthlyCap: e.hasMonthlyCap ? Po(e.monthlyCap, r) : null
  };
}
a(Py, "autoTopUpRuleFromForm");
function rF(e) {
  return e === null || !e.enabled ? null : e.threshold.unitMicros >= e.amount.unitMicros ? {
    code: "THRESHOLD_NOT_BELOW_AMOUNT"
  } : null;
}
a(rF, "autoTopUpRuleSaveIssue");
function oF(e, t, r) {
  const o = J4(e, r);
  if (Object.keys(o).length > 0) return {
    kind: "invalid",
    issues: o
  };
  const n = r.minimum.currencyCode,
    i = Py(e, t, n),
    c = Rl(i, t) ? void 0 : i;
  if (c !== void 0) {
    const s = rF(c);
    if (s !== null) return {
      kind: "rule-issue",
      issue: s
    };
  }
  return {
    kind: "ready",
    submission: {
      rule: c,
      amount: tF(e, n)
    }
  };
}
a(oF, "planTopUpSubmission");
function nF(e, t) {
  return e === null || !e.enabled || e.amount.unitMicros <= 0 || t.balance.unitMicros >= e.threshold.unitMicros || t.availability.kind !== "available" || t.availability.topUpMethod !== "saved-payment-method" ? !1 : e.monthlyCap === null || t.autoTopUpSpentThisPeriod.unitMicros + e.amount.unitMicros <= e.monthlyCap.unitMicros;
}
a(nF, "isAutoTopUpDue");
function aF(e, t, r) {
  return !Rl(Py(e, t, r), t);
}
a(aF, "autoTopUpRuleChanged");
var iF = ["amount", "threshold", "autoTopUpAmount", "monthlyCap"];
function cF(e, t) {
  const r = {
    ...e
  };
  for (const o of iF) r[o] = af(e[o], t);
  return r;
}
a(cF, "localizeValues");
function sF(e, t) {
  const r = {
    ...e
  };
  for (const o of iF) r[o] = nf(e[o], t);
  return r;
}
a(sF, "canonicalValues");
function Ny(e, t) {
  return e === "auto-top-up" && t !== null && t.monthlyCap !== null ? {
    ...t,
    monthlyCap: null
  } : t;
}
a(Ny, "editableRule");
function mf(e, t, r, o) {
  const n = cF(eF(Ny(e, t), e === "add" ? Q4(r) : null, r), o);
  return e === "auto-top-up" ? {
    ...n,
    autoTopUpEnabled: !0
  } : n;
}
a(mf, "formFor");
var RJ = {
  minimum: {
    currencyCode: "USD",
    unitMicros: 0
  },
  maximum: {
    currencyCode: "USD",
    unitMicros: 0
  },
  monthlyCapMaximum: {
    currencyCode: "USD",
    unitMicros: 0
  }
};
function mF({
  view: e,
  returnUrl: t,
  onSettled: r,
  onSubmittingChange: o,
  holdDueTopUp: n = !1
}) {
  const {
      client: i
    } = sf(),
    {
      tracker: c,
      locale: s
    } = jt(),
    m = Es(),
    [l, u] = Vo(null),
    [d, p] = Vo(null),
    [h, f] = Vo(null),
    [g, x] = Vo({}),
    [v, w] = Vo(e === "auto-top-up"),
    [y, b] = Vo(!1),
    [C, I] = Vo(null),
    [E, S] = Vo(null),
    [T, k] = Vo("default"),
    [A, M] = Vo(null),
    [R, _] = Vo(i),
    [B, G] = Vo(e);
  R !== i && (_(i), G(e), u(null), p(null), f(null), x({}), w(e === "auto-top-up"), I(null), S(null), M(null), b(!1), k("default"));
  const j = R === i,
    L = Cx(i),
    K = Cx(null),
    V = Cx(o);
  Sx(() => {
    V.current = o;
  }), Sx(() => {
    L.current = i, K.current !== null && K.current !== i && (K.current = null, V.current?.(!1));
  }, [i]), Sx(() => () => {
    L.current = null, K.current !== null && (K.current = null, V.current?.(!1));
  }, []), j && l === null && m.wallet !== void 0 && u(m.wallet);
  const W = j ? m.wallet ?? l : null;
  j && d === null && W !== null && (p(mf(e, W.autoTopUp, W.limits, s)), f(W.autoTopUp)), j && B !== e && (G(e), d !== null && W !== null && p(mf(e, h, W.limits, s)), k("default"), x({}), w(e === "auto-top-up"), I(null), S(null), M(null));
  const ee = W?.limits ?? RJ,
    Z = ee.minimum.currencyCode,
    z = d ?? mf(e, null, ee, s),
    ne = sF(z, s),
    pe = Ny(e, h),
    me = aF(ne, pe, Z);
  function X(re) {
    p(oe => ({
      ...(oe ?? z),
      ...re
    }));
  }
  a(X, "update");
  const Le = CW(a(function (oe) {
    x(be => be[oe]?.code === "AMOUNT_FORMAT" ? be : {
      ...be,
      [oe]: {
        code: "AMOUNT_FORMAT"
      }
    });
  }, "refuseInput"), []);
  function we(re, oe) {
    x(be => {
      const Re = be[re];
      if (Re === void 0 || oe !== void 0 && Re.code !== oe) return be;
      const Se = {
        ...be
      };
      return delete Se[re], Se;
    });
  }
  a(we, "clearIssue");
  async function Pe() {
    if (W === null || y || W.availability.kind === "unavailable") return;
    I(null);
    const re = oF(ne, pe, W.limits);
    if (re.kind === "invalid") {
      x(re.issues);
      return;
    }
    if (re.kind === "rule-issue") {
      x({
        autoTopUpAmount: re.issue
      });
      return;
    }
    x({});
    const oe = re.submission;
    if (oe.rule === void 0 && oe.amount === null) return;
    const be = n && oe.amount === null ? oe.rule ?? null : null;
    if (be !== null && nF(be, W)) {
      M(be);
      return;
    }
    let Re = "charge";
    oe.amount === null && (Re = oe.rule?.enabled === !0 ? "save-rule" : "disable-rule"), await Te(oe, W, Re, T);
  }
  a(Pe, "submit");
  async function Q() {
    A === null || W === null || y || (await Te({
      rule: A,
      amount: A.amount
    }, W, "charge"));
  }
  a(Q, "confirmDueTopUp");
  async function he() {
    W === null || y || W.availability.kind === "unavailable" || h === null || !h.enabled || (I(null), x({}), await Te({
      rule: {
        ...h,
        enabled: !1
      },
      amount: null
    }, W, "disable-rule"));
  }
  a(he, "disable");
  async function Te(re, oe, be, Re) {
    const Se = {
      name: "top_up_submitted",
      currencyCode: Z,
      ruleChanged: re.rule !== void 0,
      action: be
    };
    re.amount !== null && (Se.amountMicros = re.amount.unitMicros, Re !== void 0 && (Se.amountSource = Re)), c.track(Se);
    const ue = i;
    K.current = ue, b(!0), o?.(!0);
    const Y = {};
    let ce;
    try {
      ce = await Ce(ue, re, oe, be, Y);
    } catch (J) {
      const $ = J instanceof st ? J : void 0;
      c.track({
        name: "top_up_failed",
        code: $?.code ?? "UNKNOWN",
        retriable: $?.retriable ?? !0,
        currencyCode: Z,
        amountMicros: re.amount?.unitMicros,
        action: be
      });
      let fe = Y.savedRule;
      if (fe === void 0 && re.rule !== void 0) {
        const P = ue.peekWallet()?.autoTopUp;
        P !== void 0 && Rl(P, re.rule) && (fe = ge(P));
      }
      ce = {
        savedRule: fe,
        failure: {
          kind: "error",
          code: $?.code,
          message: Error.isError(J) ? J.message : String(J),
          ruleSaved: fe !== void 0
        }
      };
    }
    L.current === ue && (K.current = null, M(null), ce.savedRule !== void 0 && f(ce.savedRule), ce.failure !== void 0 && I(ce.failure), ce.settled !== void 0 && (S(ce.settled), r?.(ce.settled)), b(!1), o?.(!1));
  }
  a(Te, "run");
  async function Ce(re, oe, be, Re, Se) {
    const {
      amount: ue
    } = oe;
    if (ue !== null && be.availability.kind === "available" && be.availability.topUpMethod === "inline-payment-method") {
      const ce = await re.submit({
        rule: oe.rule,
        amount: null
      });
      ce.kind === "rule-saved" && (Se.savedRule = ge(ce.rule));
      const J = await re.startInlineTopUp(ue, {
        returnUrl: t
      });
      return {
        savedRule: Se.savedRule,
        settled: {
          kind: "inline",
          amount: ue,
          handoff: J
        }
      };
    }
    const Y = await re.submit(oe);
    switch (Y.kind) {
      case "nothing":
        return {};
      case "rule-saved":
        return {
          savedRule: ge(Y.rule),
          settled: {
            kind: "rule-saved"
          }
        };
      case "top-up":
        {
          const ce = oe.rule === void 0 ? void 0 : ge(Y.rule),
            {
              outcome: J
            } = Y;
          return J.kind === "failed" ? (c.track({
            name: "top_up_failed",
            code: J.code,
            retriable: J.retriable,
            currencyCode: J.amount.currencyCode,
            amountMicros: J.amount.unitMicros,
            action: Re
          }), {
            savedRule: ce,
            failure: {
              kind: "declined",
              code: J.code,
              retriable: J.retriable,
              ruleSaved: ce !== void 0
            }
          }) : (c.track({
            name: "top_up_completed",
            outcome: J.kind,
            currencyCode: J.amount.currencyCode,
            amountMicros: J.amount.unitMicros
          }), {
            savedRule: ce,
            settled: {
              kind: "outcome",
              outcome: J
            }
          });
        }
      default:
        return Y;
    }
  }
  a(Ce, "perform");
  function ge(re) {
    return c.track({
      name: "auto_top_up_rule_saved",
      enabled: re?.enabled ?? !1,
      hasMonthlyCap: re?.monthlyCap != null
    }), re;
  }
  a(ge, "trackRuleSaved");
  const le = W === null ? m.status === "error" ? {
    status: "error",
    retry: a(() => {
      m.refresh();
    }, "retry")
  } : {
    status: "loading"
  } : {
    status: "ready",
    wallet: W
  };
  return {
    state: {
      baselineRule: h,
      buying: ne.amount.trim() !== "",
      canonicalValues: ne,
      dueTopUp: A,
      failure: C,
      issues: g,
      ruleChanged: me,
      ruleExpanded: v,
      settled: E,
      submitting: y,
      values: z,
      wallet: le
    },
    actions: {
      confirmDueTopUp: Q,
      disable: he,
      disableRule() {
        X({
          autoTopUpEnabled: !1
        });
      },
      dismissDueTopUp() {
        y || M(null);
      },
      enableRule() {
        X({
          autoTopUpEnabled: !0
        }), w(!0);
      },
      expandRule() {
        w(!0);
      },
      refuseInput: Le,
      setMonthlyCap(re) {
        X(re ? {
          hasMonthlyCap: !0,
          monthlyCap: ""
        } : {
          hasMonthlyCap: !1
        }), we("monthlyCap");
      },
      setPresetAmount(re) {
        X({
          amount: af(Qi(re), s)
        }), k("preset"), we("amount");
      },
      setValue(re, oe) {
        X({
          [re]: oe
        }), re === "amount" && k("custom"), we(re), re === "threshold" && we("autoTopUpAmount", "THRESHOLD_NOT_BELOW_AMOUNT");
      },
      submit: Pe
    }
  };
}
a(mF, "useTopUpForm"), fo();
var lF = EW(null);
function No() {
  const e = kW(lF);
  if (!e) throw new Error("Top-up parts require a <TopUpProvider> ancestor");
  return e;
}
a(No, "useTopUp");
function My({
  view: e,
  returnUrl: t,
  onSettled: r,
  onSubmittingChange: o,
  holdDueTopUp: n,
  children: i
}) {
  const {
      state: c,
      actions: s
    } = mF({
      view: e,
      returnUrl: t,
      onSettled: r,
      onSubmittingChange: o,
      holdDueTopUp: n
    }),
    {
      tracker: m
    } = jt();
  TW(() => {
    m.track({
      name: "top_up_view",
      view: e
    });
  }, [m, e]);
  const l = RW(),
    u = c.wallet.status === "ready" ? c.wallet.wallet.balance.currencyCode : "USD",
    d = AW(() => ({
      state: c,
      actions: s,
      meta: {
        view: e,
        currencyCode: u,
        fieldId: a(p => `${l}-${p}`, "fieldId")
      }
    }), [c, s, e, u, l]);
  return Nc(lF, {
    value: d,
    children: i
  });
}
a(My, "TopUpProvider");
function _y({
  field: e,
  className: t,
  render: r
}) {
  const {
      state: o,
      actions: n,
      meta: i
    } = No(),
    c = i.fieldId(e),
    s = o.issues[e] !== void 0,
    m = o.values[e],
    {
      refuseInput: l
    } = n,
    u = IW(a(function () {
      l(e);
    }, "refuse"), [e, l]),
    {
      ref: d,
      onChange: p
    } = Ty({
      value: m,
      onValueChange(f) {
        n.setValue(e, f);
      },
      onRefuse: u
    }),
    h = {
      id: c,
      name: e,
      value: m,
      inputMode: "decimal",
      autoComplete: "off",
      disabled: o.submitting,
      ref: d,
      onChange: p
    };
  return s && (h["aria-invalid"] = !0, h["aria-describedby"] = `${c}-issue`), r !== void 0 ? r(h) : Nc("input", {
    type: "text",
    className: t,
    ...h
  });
}
a(_y, "TopUpField");
function Oy({
  field: e,
  className: t
}) {
  const {
      state: r,
      meta: o
    } = No(),
    {
      locale: n
    } = jt(),
    {
      t: i
    } = mt(),
    c = r.issues[e];
  return c === void 0 ? null : Nc("p", {
    id: `${o.fieldId(e)}-issue`,
    className: t,
    role: "alert",
    children: dF(c, i, n, o.currencyCode)
  });
}
a(Oy, "TopUpFieldIssue");
function uF({
  children: e
}) {
  const {
      state: t,
      actions: r,
      meta: o
    } = No(),
    {
      locale: n
    } = jt();
  if (t.wallet.status !== "ready") return null;
  const i = Po(t.canonicalValues.amount, o.currencyCode);
  return Nc(PW, {
    children: Ry(t.wallet.wallet.limits).map(c => e({
      amount: c,
      label: mo(c, n, {
        trailingZeroDisplay: "stripIfInteger"
      }),
      selected: i !== null && i.unitMicros === c.unitMicros,
      disabled: t.submitting,
      select: a(() => {
        r.setPresetAmount(c);
      }, "select")
    }))
  });
}
a(uF, "TopUpPresets");
function Dy({
  className: e,
  render: t,
  checkoutLabel: r,
  saveLabel: o
}) {
  const {
      state: n
    } = No(),
    {
      t: i
    } = mt(),
    c = n.wallet.status !== "ready" || n.wallet.wallet.availability.kind === "unavailable" || n.submitting || !n.buying && !n.ruleChanged,
    s = n.buying ? r ?? i("Checkout") : o ?? i("Save");
  return t !== void 0 ? t({
    children: s,
    disabled: c,
    type: "submit"
  }) : Nc("button", {
    type: "submit",
    className: e,
    disabled: c,
    children: s
  });
}
a(Dy, "TopUpSubmit");
function Ly({
  className: e,
  children: t
}) {
  const {
    actions: r
  } = No();
  return Nc("form", {
    className: e,
    noValidate: !0,
    onSubmit: a(o => {
      o.preventDefault(), r.submit();
    }, "onSubmit"),
    children: t
  });
}
a(Ly, "TopUpForm");