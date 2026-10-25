function nen({
  open: r,
  onClose: e,
  children: a,
  className: s,
  rootStyle: l,
  align: u = "right",
  minWidth: p,
  width: m,
  offsetX: b,
  offsetY: g,
  backdrop: _ = !0,
  style: k,
  origin: x,
  triggerRef: C,
  contentRef: E,
  hintText: A,
  disableKeyboardNavigation: $ = !1,
  noPadding: I = !1,
  placement: R = "bottom"
}) {
  const M = a3(),
    [P, j] = rY(!1),
    [L, z] = rY(!1),
    {
      zIndex: B
    } = o3("popover", L),
    F = B ?? EMi,
    [q, H] = rY({
      top: 0
    }),
    [Z, V] = rY(!1),
    [K, X] = rY(0),
    J = JEt(null),
    te = JEt(Symbol("menu-instance")),
    ne = JEt(null),
    [ie, W] = rY(0),
    oe = qXn(ue => {
      if (J.current = ue, !!E) {
        if (typeof E == "function") {
          E(ue);
          return;
        }
        E.current = ue;
      }
    }, [E]);
  nY(() => {
    if (r) return xOe.push(te.current), () => {
      const ue = xOe.lastIndexOf(te.current);
      ue !== -1 && xOe.splice(ue, 1);
    };
  }, [r]), nY(() => {
    if (r) {
      z(!0), X(0);
      const ue = setTimeout(() => j(!0), 5);
      return () => clearTimeout(ue);
    } else {
      j(!1), W(0);
      const ue = setTimeout(() => z(!1), 50);
      return () => clearTimeout(ue);
    }
  }, [r]), nY(() => {
    if (!r) return;
    const ue = i(ge => {
      ge.key === "Escape" && xOe.at(-1) === te.current && (ge.preventDefault(), ge.stopPropagation(), typeof ge.stopImmediatePropagation == "function" && ge.stopImmediatePropagation(), e());
    }, "handleKeyDown");
    return document.addEventListener("keydown", ue, {
      capture: !0
    }), () => document.removeEventListener("keydown", ue, {
      capture: !0
    });
  }, [r, e]), nY(() => {
    if (!L || !J.current) return;
    const ue = new ResizeObserver(ge => {
      for (const we of ge) {
        const Ce = we.target.offsetHeight;
        W(Ce);
      }
    });
    return ue.observe(J.current), W(J.current.offsetHeight), () => ue.disconnect();
  }, [L]), nY(() => {
    if (!r || !J.current || $) return;
    const ue = i(ge => {
      if (!J.current) return;
      const we = Array.from(J.current.querySelectorAll("button:not([disabled])"));
      if (we.length !== 0) if (ge.key === "ArrowDown") {
        ge.preventDefault();
        const Ce = (K + 1) % we.length;
        X(Ce), we[Ce]?.focus();
      } else if (ge.key === "ArrowUp") {
        ge.preventDefault();
        const Ce = (K - 1 + we.length) % we.length;
        X(Ce), we[Ce]?.focus();
      } else (ge.key === "Enter" || ge.key === " ") && (ge.preventDefault(), we[K]?.click());
    }, "handleKeyDown_0");
    return document.addEventListener("keydown", ue), () => document.removeEventListener("keydown", ue);
  }, [r, K, $]);
  const le = qXn(() => {
    if (!r || !C?.current) return;
    const ue = C.current.getBoundingClientRect(),
      ge = g ?? 8,
      we = Math.abs(ge),
      Ce = 8,
      Ae = ie || J.current?.offsetHeight || 0,
      Se = J.current?.offsetWidth || m || 0;
    if (R === "right-start") {
      const Ve = b ?? 4,
        Ie = window.innerWidth - ue.right - Ve,
        De = ue.left - Ve,
        Ze = Se > 0 && Ie < Se && De > Ie;
      let Ge = ue.top + (g ?? 0);
      if (Ae > 0) {
        const at = window.innerHeight - Ae - Ce;
        at > Ce && (Ge = Math.min(Ge, at)), Ge = Math.max(Ce, Ge);
      }
      V(!1), H({
        top: Ge,
        left: Ze ? Math.max(Ce, ue.left - Ve - Se) : ue.right + Ve,
        right: void 0
      });
      return;
    }
    const je = window.innerHeight - ue.bottom,
      He = ue.top;
    let Ue = !1;
    Ae > 0 && (Ue = je < Ae + we && He > je), V(Ue);
    const et = ue.left + ue.width / 2;
    let ut;
    if (u === "left" ? ut = ue.left + (b ?? 0) : u === "center" && (ut = et - Se / 2 + (b ?? 0)), ut !== void 0) {
      ut = Math.max(Ce, ut);
      const Ve = window.innerWidth - Se - Ce;
      Ve > Ce && (ut = Math.min(ut, Ve));
    }
    const nt = {
      top: Ue ? ue.top - Ae - we : ue.bottom + ge,
      left: ut,
      right: u === "right" ? window.innerWidth - ue.right + (b ?? 0) : void 0
    };
    H(nt);
  }, [r, u, b, g, R, C, ie, m]);
  if (nY(() => {
    if (!r) return;
    le();
    const ue = i(() => {
      ne.current !== null && cancelAnimationFrame(ne.current), ne.current = requestAnimationFrame(() => {
        ne.current = null, le();
      });
    }, "schedulePositionUpdate");
    return window.addEventListener("scroll", ue, !0), window.addEventListener("resize", ue), () => {
      window.removeEventListener("scroll", ue, !0), window.removeEventListener("resize", ue), ne.current !== null && (cancelAnimationFrame(ne.current), ne.current = null);
    };
  }, [r, le]), !L) return null;
  const Q = Ne({
      rootClass: "ui-automations-picker-menu",
      stylexStyles: [vMi.base, l],
      className: r0e("automations-picker-menu", s)
    }).className,
    de = P ? {
      opacity: 1,
      transform: "none"
    } : {
      opacity: 0,
      transform: `scale(0.95) translateY(${Z ? "4px" : "-4px"})`
    },
    pe = x ? x === "top-right" ? "top right" : "top left" : Z ? u === "right" ? "bottom right" : u === "center" ? "bottom center" : "bottom left" : u === "right" ? "top right" : u === "center" ? "top center" : "top left",
    ye = GXn(p2i, {
      children: [_ && eAt("button", {
        type: "button",
        tabIndex: -1,
        "aria-label": "Close menu",
        className: Ne({
          rootClass: "ui-automations-picker-menu-backdrop",
          stylexStyles: kMi.base,
          className: "automations-picker-menu-backdrop"
        }).className,
        style: {
          zIndex: F - 1
        },
        onMouseDown: e
      }), eAt("div", {
        ref: oe,
        className: Q,
        style: {
          minWidth: m ? void 0 : p,
          width: m,
          zIndex: F,
          top: q.top,
          left: q.left,
          right: q.right,
          transformOrigin: pe,
          transition: "opacity 0.05s ease-out, transform 0.05s ease-out",
          ...de,
          ...k
        },
        onClick: ue => ue.stopPropagation(),
        children: GXn("div", {
          className: I ? Ne({
            rootClass: "ui-automations-picker-menu-content--no-padding",
            stylexStyles: SMi.base,
            className: "automations-picker-menu-content--no-padding"
          }).className : Ne({
            rootClass: "ui-automations-picker-menu-content",
            stylexStyles: xMi.base,
            className: "automations-picker-menu-content"
          }).className,
          children: [A && eAt("div", {
            className: Ne({
              rootClass: "ui-automations-picker-menu-hint",
              stylexStyles: CMi.base,
              className: "automations-picker-menu-hint"
            }).className,
            children: A
          }), a]
        })
      })]
    });
  return l2i(ye, M ?? document.body);
}
i(nen, "Menu");
var AMi = {
    base: {
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-16em4ew",
      $$css: !0
    }
  },
  ren = f2i(i(function (e, a) {
    const s = m2i(23);
    let l, u, p, m, b, g, _, k;
    s[0] !== e ? ({
      label: p,
      isOpen: u,
      largeFonts: g,
      tone: k,
      disabled: _,
      className: l,
      style: b,
      ...m
    } = e, s[0] = e, s[1] = l, s[2] = u, s[3] = p, s[4] = m, s[5] = b, s[6] = g, s[7] = _, s[8] = k) : (l = s[1], u = s[2], p = s[3], m = s[4], b = s[5], g = s[6], _ = s[7], k = s[8]);
    const x = g === void 0 ? !1 : g,
      C = _ === void 0 ? !1 : _;
    let E;
    s[9] === Symbol.for("react.memo_cache_sentinel") ? (E = {
      0: {
        className: "ui-jlip5 ui-kyw5k8 ui-6ikm8r ui-10wlt62 ui-lyipyv ui-y5h43f"
      },
      1: {
        className: "ui-jlip5 ui-kyw5k8 ui-6ikm8r ui-10wlt62 ui-lyipyv ui-11wthnw"
      }
    }, s[9] = E) : E = s[9];
    const A = E[!!x << 0];
    let $;
    s[10] !== p || s[11] !== x || s[12] !== A ? ($ = p$e("div", {
      className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-pkkfsy ui-ao9pex",
      children: p$e("div", {
        className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-11twubx",
        children: p$e("span", {
          ...A,
          "data-large-fonts": x,
          children: p
        })
      })
    }), s[10] = p, s[11] = x, s[12] = A, s[13] = $) : $ = s[13];
    let I;
    return s[14] !== l || s[15] !== C || s[16] !== u || s[17] !== m || s[18] !== a || s[19] !== b || s[20] !== $ || s[21] !== k ? (I = p$e($a, {
      ...m,
      ref: a,
      type: "button",
      variant: "text",
      tone: k,
      size: "md",
      align: "left",
      frame: "content",
      rounded: !0,
      pressed: u,
      "aria-expanded": u,
      disabled: C,
      className: l,
      rootStyle: AMi.base,
      style: b,
      trailingIcon: "chevron-down",
      children: $
    }), s[14] = l, s[15] = C, s[16] = u, s[17] = m, s[18] = a, s[19] = b, s[20] = $, s[21] = k, s[22] = I) : I = s[22], I;
  }, "MobileDropdownTrigger"));
function ien(r) {
  return d1e(r?.repoNodeId);
}
i(ien, "isOriginCloudAgentRepository"), B4();
var uKr = "Multi-repo environments currently require repositories from the same SCM provider.";
function aen(r) {
  return `You can select up to ${r} repositories.`;
}
i(aen, "getMultiRepoSelectionLimitMessage");
function dKr({
  selectedCount: r,
  maxMultiRepoSelectionCount: e
}) {
  return e !== void 0 && r >= e;
}
i(dKr, "isAtMultiRepoSelectionLimit");
function COe({
  selectedCount: r,
  maxMultiRepoSelectionCount: e
}) {
  return e !== void 0 && r >= e ? aen(e) : void 0;
}
i(COe, "getMultiRepoSelectionLimitReason");
function pKr(r, e) {
  return e !== void 0 && r.length > e ? r.slice(0, e) : r;
}
i(pKr, "clampToMultiRepoSelectionLimit");
var TMi = "origin::",
  $Mi = "origin.cursor.com";
function S8(r) {
  return r.repoNodeId?.startsWith(TMi) === !0;
}
i(S8, "isOriginCloudAgentRepository");
function mKr(r) {
  return (r.owner?.trim() ?? "") === "" ? void 0 : $Mi;
}
i(mKr, "getOriginCloudAgentProviderKey");
function fKr(r) {
  return r.htmlUrl || `https://github.com/${r.owner}/${r.name}`;
}
i(fKr, "buildRepositoryUrl");
function SOe(r) {
  const e = r.trim();
  return new URL(e.includes("://") ? e : `https://${e}`);
}
i(SOe, "parseRepoUrl");
function Qy(r) {
  const e = r.htmlUrl?.trim();
  if (e === void 0 || e === "") return `${r.owner}/${r.name}`.toLowerCase();
  const a = IB(e),
    s = a === void 0 ? e : `https://${a.hostname}${eNt(a)}.git`;
  try {
    const l = SOe(s);
    return `${l.protocol}//${l.host}${l.pathname}`.replace(/\/+$/, "").toLowerCase();
  } catch {
    return `${r.owner}/${r.name}`.toLowerCase();
  }
}
i(Qy, "getRepositorySelectionKey");
function oen(r) {
  const e = r.trim().replace(/\/+$/, "");
  if (e !== "" && (e.startsWith("http://") || e.startsWith("https://"))) try {
    const a = SOe(e);
    return (IB(a.href)?.owner ?? a.pathname.split("/").filter(Boolean)[0] ?? "").trim().toLowerCase().length === 0 ? void 0 : a.hostname.toLowerCase();
  } catch {
    return;
  }
}
i(oen, "getRepositoryProviderKeyFromStored");
function _ee(r) {
  if (S8(r)) return mKr(r);
  const e = r.htmlUrl?.trim();
  if (!(e === void 0 || e === "")) try {
    const a = SOe(e);
    return (IB(a.href) !== void 0 ? r.owner : a.pathname.split("/").filter(Boolean)[0] || r.owner).trim().toLowerCase().length === 0 ? void 0 : a.hostname.toLowerCase();
  } catch {
    return;
  }
}
i(_ee, "getRepositoryProviderKey");
function sen(r, e) {
  const a = _ee(r),
    s = _ee(e);
  return a !== void 0 && a === s;
}
i(sen, "areRepositoriesMultiRepoCompatible");
function cen(r, e, a) {
  if (r.length === 0) return;
  const s = Qy(e);
  if (r.some(p => Qy(p) === s)) return;
  const u = COe({
    selectedCount: r.length,
    maxMultiRepoSelectionCount: a
  });
  return u !== void 0 ? u : sen(r[0], e) ? void 0 : uKr;
}
i(cen, "getMultiRepoSelectionDisabledReason");
function EOe(r, e, a = Yy) {
  if (r === void 0 || r.length === 0) return e;
  const [s] = r;
  if (s === void 0) return e;
  const l = a(s);
  return r.length === 1 ? l : `${l} +${r.length - 1}`;
}
i(EOe, "getRepositorySelectionSummary");
var AOe = 272,
  hKr = 320;
w1();
var len = class uU {
  constructor() {
    this.data = null, this.listeners = new Set();
  }
  static getInstance() {
    return uU.instance || (uU.instance = new uU()), uU.instance;
  }
  static subscribe(e) {
    return uU.getInstance().subscribeToChanges(e);
  }
  static isDragActive() {
    return uU.getInstance().hasData();
  }
  notifyListeners() {
    for (const e of this.listeners) e();
  }
  subscribeToChanges(e) {
    return this.listeners.add(e), () => {
      this.listeners.delete(e);
    };
  }
  setData(e) {
    this.data !== e && (this.data = e, this.notifyListeners());
  }
  getData() {
    return this.data;
  }
  getValidatedData(e) {
    if (!this.data) return null;
    for (const a of e) if (this.data instanceof a) {
      const s = a.schema.safeParse(this.data.payload);
      return s.success ? this.data : (console.warn(`DragTransfer: Payload validation failed for type "${this.data.type}"`, s.error), null);
    }
    return null;
  }
  hasAnyClass(e) {
    return this.data ? e.some(a => this.data instanceof a) : !1;
  }
  clearData() {
    this.data !== null && (this.data = null, this.notifyListeners());
  }
  hasData() {
    return this.data !== null;
  }
};
i(len, "DragTransfer"), len.instance = null;
var E8 = len,
  gKr = {
    instant: 50,
    fast: 100,
    normal: 150,
    slow: 200,
    slower: 300
  },
  IMi = {
    default: "ease",
    in: "ease-in",
    out: "ease-out",
    inOut: "ease-in-out",
    inStrong: "cubic-bezier(0.895, 0.03, 0.685, 0.22)",
    outStrong: "cubic-bezier(0.165, 0.84, 0.44, 1)",
    outCubic: "cubic-bezier(0.215, 0.61, 0.355, 1)",
    outQuint: "cubic-bezier(0.16, 1, 0.3, 1)",
    inOutStrong: "cubic-bezier(0.77, 0, 0.175, 1)"
  },
  NMi = .98,
  RMi = 2,
  bKr = {
    open: gKr.fast,
    close: gKr.fast
  },
  MMi = IMi.outQuint;
function uen(r) {
  const [e, a] = r.split("-");
  switch (e) {
    case "top":
    case "right":
    case "bottom":
    case "left":
      return {
        side: e,
        alignment: a === "start" || a === "end" ? a : void 0
      };
    default:
      throw new Error(`Unsupported floating placement: ${r}`);
  }
}
i(uen, "parsePlacement");
function yKr(r) {
  const {
    side: e,
    alignment: a
  } = uen(r);
  switch (e) {
    case "top":
      return `${den(a)} bottom`;
    case "right":
      return `left ${pen(a)}`;
    case "bottom":
      return `${den(a)} top`;
    case "left":
      return `right ${pen(a)}`;
  }
}
i(yKr, "getFloatingTransformOrigin");
function wKr(r, e = {}) {
  const {
      side: a
    } = uen(r),
    s = e.offset ?? RMi,
    l = e.scale ?? NMi;
  switch (a) {
    case "top":
      return `translate3d(0, ${s}px, 0) scale(${l})`;
    case "right":
      return `translate3d(-${s}px, 0, 0) scale(${l})`;
    case "bottom":
      return `translate3d(0, -${s}px, 0) scale(${l})`;
    case "left":
      return `translate3d(${s}px, 0, 0) scale(${l})`;
  }
}
i(wKr, "getFloatingClosedTransform");
function _Kr(r, e) {
  return {
    opacity: 0,
    transform: wKr(r, e)
  };
}
i(_Kr, "getFloatingAnchorInitialStyles");
function vKr(r) {
  return {
    transformOrigin: yKr(r),
    transitionTimingFunction: MMi
  };
}
i(vKr, "getFloatingAnchorCommonStyles");
function kKr({
  closeDuration: r = bKr.close,
  transform: e
} = {}) {
  return {
    duration: {
      open: bKr.open,
      close: r
    },
    initial: i(({
      placement: a
    }) => _Kr(a, e), "initial"),
    common: i(({
      placement: a
    }) => vKr(a), "common")
  };
}
i(kKr, "getFloatingAnchorTransitionOptions");
function den(r) {
  switch (r) {
    case "start":
      return "left";
    case "end":
      return "right";
    case void 0:
      return "center";
  }
}
i(den, "getHorizontalOrigin");
function pen(r) {
  switch (r) {
    case "start":
      return "top";
    case "end":
      return "bottom";
    case void 0:
      return "center";
  }
}
i(pen, "getVerticalOrigin");
var vee = "data-ui-menu-item-region",
  xKr = v2i("body");
function A8(r) {
  const e = _2i(3),
    {
      value: a,
      children: s
    } = r;
  let l;
  return e[0] !== s || e[1] !== a ? (l = x2i(xKr.Provider, {
    value: a,
    children: s
  }), e[0] = s, e[1] = a, e[2] = l) : l = e[2], l;
}
i(A8, "MenuListRegionProvider");
function kee() {
  return k2i(xKr);
}
i(kee, "useMenuListRegion");
var PMi = '[role="menuitem"]',
  CKr = ["pointermove", "mousemove"];
function men(r) {
  if (r.key === "ArrowDown" || r.key === "ArrowUp" || r.key === "ArrowLeft" || r.key === "ArrowRight" || r.key === "Home" || r.key === "End") return !0;
  if (!r.ctrlKey || r.metaKey) return !1;
  const e = r.key.toLowerCase();
  return e === "n" || e === "p" || e === "j" || e === "k";
}
i(men, "isListNavigationKey");
function fen(r, e) {
  if (!(r === void 0 || e === null || e < 0)) return `${r}-item-${e}`;
}
i(fen, "menuItemDomId");
function xee(r, e) {
  const a = fen(r, e);
  return a === void 0 ? {} : {
    id: a
  };
}
i(xee, "menuRowIdProps");
function hen(r) {
  const {
    "aria-activedescendant": e,
    ...a
  } = r;
  return a;
}
i(hen, "omitAriaActiveDescendant");
function SKr(r, e) {
  if (e == null) return null;
  const a = r.current[e];
  return a instanceof HTMLElement ? a : null;
}
i(SKr, "getActiveMenuItem");
function EKr(r, e) {
  const a = r.current;
  for (let s = 0; s < a.length; s++) if (a[s]?.getAttribute(vee) === e) return s;
  return null;
}
i(EKr, "getFirstMenuListItemIndexForRegion");
function gen(r, e, a) {
  queueMicrotask(() => {
    const s = EKr(r, e);
    a(s ?? null);
  });
}
i(gen, "scheduleActiveIndexToFirstRegionItem");
function ben(r, e) {
  if (!(r instanceof Element)) return null;
  const a = r.closest(PMi);
  if (!a) return null;
  const s = e.current.indexOf(a);
  return s >= 0 ? s : null;
}
i(ben, "getMenuItemIndexFromEventTarget");
function AKr(r, e) {
  if (!r) return () => {};
  for (const a of CKr) r.addEventListener(a, e, {
    passive: !0
  });
  return () => {
    for (const a of CKr) r.removeEventListener(a, e);
  };
}
i(AKr, "addPassivePointerMoveListeners");
function TKr({
  event: r,
  direction: e,
  activeIndex: a,
  listRef: s,
  restoreFocus: l
}) {
  const u = SKr(s, a);
  if (!u) return !1;
  r.preventDefault(), r.stopPropagation();
  const p = document.activeElement === r.currentTarget;
  return u.focus(), u.dispatchEvent(new KeyboardEvent("keydown", {
    key: e,
    bubbles: !0,
    cancelable: !0
  })), p && document.activeElement === u && l?.(), !0;
}
i(TKr, "handoffArrowKeyFromInputToMenuItem");
function yen(r, e) {
  const a = WXn(3);
  let s;
  return a[0] !== r || a[1] !== e ? (s = i(l => {
    const u = r(l);
    if (e) return u;
    const {
      onPointerLeave: p,
      ...m
    } = u;
    return m;
  }, "t0"), a[0] = r, a[1] = e, a[2] = s) : s = a[2], s;
}
i(yen, "useItemPropsWhileOpen");
function wen() {
  const r = WXn(5),
    [e, a] = w2i(!0);
  let s;
  r[0] === Symbol.for("react.memo_cache_sentinel") ? (s = i(() => {
    a(!1);
  }, "t0"), r[0] = s) : s = r[0];
  const l = s;
  let u;
  r[1] === Symbol.for("react.memo_cache_sentinel") ? (u = i(() => {
    a(!0);
  }, "t1"), r[1] = u) : u = r[1];
  const p = u;
  let m;
  r[2] === Symbol.for("react.memo_cache_sentinel") ? (m = i(() => {
    a(!0);
  }, "t2"), r[2] = m) : m = r[2];
  const b = m;
  let g;
  return r[3] !== e ? (g = {
    focusItemOnHoverEnabled: e,
    markKeyboardNavigation: l,
    markPointerNavigation: p,
    resetFocusItemOnHover: b
  }, r[3] = e, r[4] = g) : g = r[4], g;
}
i(wen, "useFocusItemOnHoverToggle");
var jMi = 360,
  $Kr = "--ui-menu-available-width",
  _en = "--ui-menu-available-height",
  LMi = new Set(["none", "auto", "initial", "inherit", "unset", "revert", "revert-layer", "min-content", "max-content", "fit-content", "stretch"]);
function ven(r) {
  const e = `var(${_en}, 100vh)`;
  return r == null || IKr(r) ? e : `min(${Hq(r)}, ${e})`;
}
i(ven, "menuScrollableMaxHeight");
function IKr(r) {
  return typeof r == "string" && LMi.has(r.trim().toLowerCase());
}
i(IKr, "isNoCapMaxHeight");
var DMi = "320px";
function Hq(r) {
  return typeof r == "number" ? `${r}px` : r;
}
i(Hq, "toCssDim");
function TOe(r) {
  return `min(${r}, var(${$Kr}, 100vw))`;
}
i(TOe, "clampToAvailable");
function $Oe(r) {
  const {
      width: e,
      minWidth: a,
      maxWidth: s,
      clampToAvailableWidth: l = !1
    } = r,
    p = e === void 0 && (a !== void 0 || s !== void 0) ? "max-content" : Hq(e ?? "200px");
  return l ? {
    width: p === "max-content" ? p : TOe(p),
    ...(a != null && {
      minWidth: TOe(Hq(a))
    }),
    maxWidth: TOe(s != null ? Hq(s) : DMi)
  } : {
    width: p,
    ...(a != null && {
      minWidth: Hq(a)
    }),
    ...(s != null && {
      maxWidth: Hq(s)
    })
  };
}
i($Oe, "menuSurfaceDimensionStyle");
var FMi = 50;
function IOe({
  isOpen: r,
  isPositioned: e
}) {
  return r && !e ? {
    opacity: 0
  } : void 0;
}
i(IOe, "hiddenUntilPositionedStyle");
function NKr(r, e) {
  const a = HXn(4);
  let s, l;
  a[0] !== r || a[1] !== e ? (s = i(() => {
    if (!r) return;
    const u = e.current;
    if (!(u instanceof HTMLElement)) return;
    const p = u.closest('[role="menu"]');
    if (p != null) return p.style.pointerEvents = "none", u.style.pointerEvents = "auto", () => {
      p.style.pointerEvents = "", u.style.pointerEvents = "";
    };
  }, "t0"), l = [r, e], a[0] = r, a[1] = e, a[2] = s, a[3] = l) : (s = a[2], l = a[3]), S2i(s, l);
}
i(NKr, "useScopedSubmenuPointerGuard");
function RKr() {
  return {
    name: "bottomAnchor",
    fn({
      y: r,
      placement: e,
      rects: a,
      elements: s
    }) {
      if (!e.startsWith("top")) return {};
      const l = s.floating.offsetParent,
        u = l === document.body && window.getComputedStyle(l).position === "static";
      return {
        data: {
          bottom: (!l || l === document.documentElement || u ? document.documentElement.clientHeight || window.innerHeight : l.clientHeight) - r - a.floating.height
        }
      };
    }
  };
}
i(RKr, "bottomAnchor");
function a0e(r) {
  const e = HXn(4),
    a = r === void 0 ? 200 : r,
    s = E2i(0);
  let l, u;
  e[0] !== a ? (l = i(() => {
    const m = i(() => {
      s.current = Date.now() + a;
    }, "handleWindowFocus");
    return window.addEventListener("focus", m), () => {
      window.removeEventListener("focus", m);
    };
  }, "t1"), u = [a], e[0] = a, e[1] = l, e[2] = u) : (l = e[1], u = e[2]), C2i(l, u);
  let p;
  return e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = i(m => {
    const b = m.target,
      g = b instanceof Node ? b.ownerDocument : document,
      _ = Date.now(),
      k = g?.hasFocus() ?? document.hasFocus(),
      x = _ >= s.current;
    return k && x;
  }, "t3"), e[3] = p) : p = e[3], p;
}
i(a0e, "useOutsidePressWindowRefocusGuard");
var OMi = {
    open: 0,
    close: 0
  },
  zMi = {
    opacity: 1,
    transform: "none"
  },
  ken = g2i(null);
function dj(r) {
  const e = b2i(ken);
  if (!e) throw new Error(`${r} must be used within LegacyMenu`);
  return e;
}
i(dj, "useMenuPartContext");
function xen() {
  return dj("LegacyMenu.useContext");
}
i(xen, "useMenuContext");
function MKr(r) {
  const e = h2i(100),
    {
      children: a,
      open: s,
      defaultOpen: l,
      onOpenChange: u,
      activeIndex: p,
      onActiveIndexChange: m,
      placement: b,
      offset: g,
      flip: _,
      closeOnSelect: k,
      instantClose: x,
      instantTransitions: C,
      returnFocusOnSelect: E,
      returnFocus: A,
      focusItemOnOpen: $,
      virtualFocus: I,
      shouldKeepOpenDuringDrag: R,
      lockPositionWhileOpen: M,
      dismissOnReferenceScroll: P,
      enableClick: j,
      strategy: L,
      shouldDismissOutsidePress: z
    } = r,
    B = l === void 0 ? !1 : l,
    F = b === void 0 ? "bottom-start" : b,
    q = g === void 0 ? 4 : g,
    H = _ === void 0 ? !0 : _,
    Z = x === void 0 ? !1 : x,
    V = C === void 0 ? !1 : C,
    K = E === void 0 ? !0 : E,
    X = $ === void 0 ? !1 : $,
    J = I === void 0 ? !1 : I,
    te = R === void 0 ? !1 : R,
    ne = M === void 0 ? !1 : M,
    ie = P === void 0 ? !1 : P,
    W = j === void 0 ? !0 : j,
    oe = nNe(),
    [le, Q] = k3(s, B, u, "LegacyMenu.Root (open)"),
    [ce, de] = tAt(""),
    pe = Jpe(null),
    [ye, ue] = tAt(!1),
    [ge, we] = tAt(!1),
    [Ce, Ae] = k3(p, null, m, "LegacyMenu.Root (activeIndex)"),
    {
      focusItemOnHoverEnabled: Se,
      markKeyboardNavigation: je,
      markPointerNavigation: He,
      resetFocusItemOnHover: Ue
    } = wen();
  let et;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (et = [], e[0] = et) : et = e[0];
  const ut = Jpe(et);
  let nt;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (nt = [], e[1] = nt) : nt = e[1];
  const Ve = Jpe(nt),
    Ie = Jpe(null);
  let De;
  e[2] !== Ue || e[3] !== Ae || e[4] !== Q ? (De = i(xs => {
    Q(xs), xs ? (de(""), Ie.current = null) : Ae(null), Ue();
  }, "t16"), e[2] = Ue, e[3] = Ae, e[4] = Q, e[5] = De) : De = e[5];
  const Ze = De,
    Ge = Jpe(!1);
  let at, Me;
  e[6] !== le || e[7] !== Ue ? (at = i(() => {
    const xs = Ge.current;
    Ge.current = le, !xs && le && de(""), xs !== le && Ue();
  }, "t17"), Me = [le, Ue], e[6] = le, e[7] = Ue, e[8] = at, e[9] = Me) : (at = e[8], Me = e[9]), y2i(at, Me);
  let We;
  e[10] !== q ? (We = TIe(q), e[10] = q, e[11] = We) : We = e[11];
  let re;
  e[12] !== H ? (re = H ? [IIe()] : [], e[12] = H, e[13] = re) : re = e[13];
  let Je, rt, lt;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (Je = $Ie(), rt = NIe({
    padding: 8,
    apply(xs) {
      const {
        availableHeight: Fc,
        elements: kc
      } = xs;
      kc.floating.style.setProperty(_en, `${Math.max(0, Math.floor(Fc))}px`);
    }
  }), lt = RKr(), e[14] = Je, e[15] = rt, e[16] = lt) : (Je = e[14], rt = e[15], lt = e[16]);
  let Fe;
  e[17] !== We || e[18] !== re ? (Fe = [We, ...re, Je, rt, lt], e[17] = We, e[18] = re, e[19] = Fe) : Fe = e[19];
  const ze = ne ? void 0 : zme;
  let Re;
  e[20] !== Ze || e[21] !== le || e[22] !== oe || e[23] !== F || e[24] !== L || e[25] !== Fe || e[26] !== ze ? (Re = {
    nodeId: oe,
    open: le,
    onOpenChange: Ze,
    placement: F,
    strategy: L,
    middleware: Fe,
    whileElementsMounted: ze,
    transform: !1
  }, e[20] = Ze, e[21] = le, e[22] = oe, e[23] = F, e[24] = L, e[25] = Fe, e[26] = ze, e[27] = Re) : Re = e[27];
  const {
    refs: vt,
    floatingStyles: Rt,
    middlewareData: ht,
    context: wt,
    update: dn
  } = pfe(Re);
  let Vt, bn;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Vt = {
    open: 75
  }, bn = EIt({
    blockPointerEvents: !0,
    requireIntent: !1
  }), e[28] = Vt, e[29] = bn) : (Vt = e[28], bn = e[29]);
  let St;
  e[30] !== ge ? (St = {
    enabled: ge,
    delay: Vt,
    handleClose: bn
  }, e[30] = ge, e[31] = St) : St = e[31];
  const qt = uIt(wt, St),
    fn = W && !ge;
  let Rn;
  e[32] !== fn ? (Rn = {
    enabled: fn
  }, e[32] = fn, e[33] = Rn) : Rn = e[33];
  const Hn = cNe(wt, Rn),
    Gt = a0e();
  let vn;
  e[34] !== Gt || e[35] !== z || e[36] !== te ? (vn = i(xs => z !== void 0 && !z(xs) || te && E8.getInstance().hasData() ? !1 : Gt(xs), "t32"), e[34] = Gt, e[35] = z, e[36] = te, e[37] = vn) : vn = e[37];
  const On = vn;
  let Bn;
  e[38] !== ie || e[39] !== On ? (Bn = {
    ancestorScroll: ie,
    outsidePressEvent: "click",
    outsidePress: On
  }, e[38] = ie, e[39] = On, e[40] = Bn) : Bn = e[40];
  const pr = lNe(wt, Bn);
  let on;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (on = {
    role: "menu"
  }, e[41] = on) : on = e[41];
  const zn = mNe(wt, on),
    gn = J || ye;
  let Ke;
  e[42] !== Ce || e[43] !== Se || e[44] !== X || e[45] !== Ae || e[46] !== gn ? (Ke = {
    listRef: ut,
    activeIndex: Ce,
    onNavigate: Ae,
    loop: !1,
    virtual: gn,
    focusItemOnOpen: X,
    focusItemOnHover: Se
  }, e[42] = Ce, e[43] = Se, e[44] = X, e[45] = Ae, e[46] = gn, e[47] = Ke) : Ke = e[47];
  const $r = _It(wt, Ke),
    Dr = ye ? void 0 : Ae,
    Hi = !ye;
  let Vn;
  e[48] !== Ce || e[49] !== Dr || e[50] !== Hi ? (Vn = {
    listRef: Ve,
    activeIndex: Ce,
    onMatch: Dr,
    enabled: Hi
  }, e[48] = Ce, e[49] = Dr, e[50] = Hi, e[51] = Vn) : Vn = e[51];
  const mr = xIt(wt, Vn);
  let Ji;
  e[52] !== Hn || e[53] !== pr || e[54] !== qt || e[55] !== $r || e[56] !== zn || e[57] !== mr ? (Ji = [qt, Hn, pr, zn, $r, mr], e[52] = Hn, e[53] = pr, e[54] = qt, e[55] = $r, e[56] = zn, e[57] = mr, e[58] = Ji) : Ji = e[58];
  const {
      getReferenceProps: Ca,
      getFloatingProps: fa,
      getItemProps: po
    } = dNe(Ji),
    fs = yen(po, le);
  let to;
  e[59] !== Ca || e[60] !== le || e[61] !== vt.setReference ? (to = i(xs => ({
    ...hen(Ca(xs)),
    ref: vt.setReference,
    "aria-haspopup": "menu",
    "aria-expanded": le
  }), "t41"), e[59] = Ca, e[60] = le, e[61] = vt.setReference, e[62] = to) : to = e[62];
  const Dc = to;
  let Zo;
  e[63] !== Z || e[64] !== V ? (Zo = V ? {
    duration: OMi,
    initial: zMi
  } : kKr(Z ? {
    closeDuration: 0
  } : void 0), e[63] = Z, e[64] = V, e[65] = Zo) : Zo = e[65];
  const bo = Zo,
    {
      isMounted: yo,
      styles: xn
    } = kIt(wt, bo),
    ca = ye ? oe : void 0,
    pi = xn;
  let Pr;
  e[66] !== Ce || e[67] !== k || e[68] !== wt || e[69] !== Rt || e[70] !== fa || e[71] !== fs || e[72] !== Ca || e[73] !== Dc || e[74] !== ge || e[75] !== ye || e[76] !== yo || e[77] !== le || e[78] !== je || e[79] !== He || e[80] !== ht || e[81] !== oe || e[82] !== vt || e[83] !== A || e[84] !== K || e[85] !== ce || e[86] !== Ae || e[87] !== Q || e[88] !== On || e[89] !== ca || e[90] !== pi || e[91] !== dn || e[92] !== J ? (Pr = {
    isOpen: le,
    isMounted: yo,
    setIsOpen: Q,
    activeIndex: Ce,
    setActiveIndex: Ae,
    markKeyboardNavigation: je,
    markPointerNavigation: He,
    virtualFocus: J,
    searchValue: ce,
    setSearchValue: de,
    hasSearchInput: ye,
    setHasSearchInput: ue,
    enableHover: ge,
    setHasHoverTrigger: we,
    closeOnSelect: k,
    returnFocusOnSelect: K,
    returnFocus: A,
    nodeId: oe,
    activeDescendantIdPrefix: ca,
    listRef: ut,
    labelsRef: Ve,
    searchInputRef: pe,
    refs: vt,
    floatingStyles: Rt,
    middlewareData: ht,
    transitionStyles: pi,
    context: wt,
    updateFloating: dn,
    getReferenceProps: Ca,
    getFloatingProps: fa,
    getItemProps: fs,
    getTriggerProps: Dc,
    dismissCauseRef: Ie,
    shouldAllowPointerInteraction: On
  }, e[66] = Ce, e[67] = k, e[68] = wt, e[69] = Rt, e[70] = fa, e[71] = fs, e[72] = Ca, e[73] = Dc, e[74] = ge, e[75] = ye, e[76] = yo, e[77] = le, e[78] = je, e[79] = He, e[80] = ht, e[81] = oe, e[82] = vt, e[83] = A, e[84] = K, e[85] = ce, e[86] = Ae, e[87] = Q, e[88] = On, e[89] = ca, e[90] = pi, e[91] = dn, e[92] = J, e[93] = Pr) : Pr = e[93];
  const qa = Pr;
  let Na;
  e[94] !== a || e[95] !== qa ? (Na = VXn(ken.Provider, {
    value: qa,
    children: a
  }), e[94] = a, e[95] = qa, e[96] = Na) : Na = e[96];
  let Jo;
  return e[97] !== oe || e[98] !== Na ? (Jo = VXn(rNe, {
    id: oe,
    children: Na
  }), e[97] = oe, e[98] = Na, e[99] = Jo) : Jo = e[99], Jo;
}
i(MKr, "MenuProvider"), w1(), e3();
function V$(r, e) {
  switch (r) {
    case "ArrowLeft":
      return e === "rtl" ? "end" : "start";
    case "ArrowRight":
      return e === "rtl" ? "start" : "end";
    default:
      return null;
  }
}
i(V$, "inlineArrowKey"), e3(), w1();
var BMi = i(r => r !== null && typeof r == "object" && !Array.isArray(r), "isPlainPayload"),
  qMi = {
    _zod: {
      output: {}
    },
    safeParse: i(r => BMi(r) ? {
      success: !0
    } : {
      success: !1,
      error: new TypeError("drag payload must be an object")
    }, "safeParse")
  };
function Cen(r, e = () => qMi) {
  var a;
  let s = null;
  const l = i(() => (s === null && (s = e()), s), "getSchema");
  return a = class {
    constructor(p) {
      this.type = r, this.payload = p;
    }
    static get schema() {
      return l();
    }
  }, i(a, "DragDataClass"), a.type = r, a;
}
i(Cen, "createDragDataSchema");
var UMi = z2i(null);
function PKr() {
  return B2i(UMi);
}
i(PKr, "useGlobalDragStateInternal");
var GMi = q2i("copy-with-plain-text");
function jKr() {
  return U2i(GMi);
}
i(jKr, "useDragDataTransferPolicy");
var WMi = "application/x-cursor-draggable",
  NOe = DKr("ui-i9pz9s"),
  HMi = "data-no-drag",
  Vq = !1,
  LKr = !1,
  Sen = null;
function Een() {
  return Sen ?? (Sen = Object.assign(new Image(1, 1), {
    src: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
  })), Sen;
}
i(Een, "getEmptyDragImage");
function DKr(r) {
  return r?.split(/\s+/).filter(Boolean) ?? [];
}
i(DKr, "splitClassName");
function o0e(r, e, a) {
  for (const s of e) r.classList.toggle(s, a);
}
i(o0e, "setClassNames");
function FKr() {
  if (LKr || typeof document > "u") return;
  LKr = !0, document.addEventListener("pointerdown", e => {
    if (e.button !== 0 || !(e.target instanceof Element)) {
      Vq = !1;
      return;
    }
    Vq = e.target.closest(`[${HMi}]`) !== null;
  }, {
    capture: !0
  });
  const r = i(() => {
    Vq = !1;
  }, "clear");
  document.addEventListener("pointerup", r, {
    capture: !0
  }), document.addEventListener("pointercancel", r, {
    capture: !0
  });
}
i(FKr, "ensureNoDragListeners");
function OKr({
  id: r,
  data: e,
  disabled: a = !1,
  dragImageOffset: s,
  hideNativeDragImage: l = !1,
  onDragStart: u,
  onDragEnd: p
}) {
  const m = PKr(),
    b = jKr(),
    g = eB(null),
    _ = eB({
      onDragStart: u,
      onDragEnd: p
    });
  _.current = {
    onDragStart: u,
    onDragEnd: p
  };
  const k = eB(e);
  k.current = e;
  const x = eB(s);
  x.current = s;
  const C = eB(l);
  C.current = l, rAt(() => {
    l && Een();
  }, [l]);
  const E = eB(m);
  E.current = m;
  const A = m?.activeDragId === r,
    $ = eB(A);
  return $.current = A, rAt(() => {
    const R = g.current;
    if (R) return o0e(R, NOe, !a && A), () => {
      o0e(R, NOe, !1);
    };
  }, [a, A]), rAt(() => {
    const R = g.current;
    if (!R) return;
    if (a) {
      R.removeAttribute("aria-grabbed");
      return;
    }
    const M = A ? "true" : "false";
    R.getAttribute("aria-grabbed") !== M && R.setAttribute("aria-grabbed", M);
  }, [a, A]), {
    ref: O2i(R => {
      if (g.current = R, !R) return;
      o0e(R, NOe, !a && $.current);
      const M = !a;
      if (R.draggable !== M && (R.draggable = M), a) return;
      FKr();
      const P = E8.getInstance(),
        j = i(z => {
          if (Vq) {
            Vq = !1, z.preventDefault(), z.stopPropagation();
            return;
          }
          const B = k.current;
          P.setData(B);
          const F = R.ownerDocument,
            q = i(() => {
              F.removeEventListener("dragend", q, !0), F.removeEventListener("drop", q, !0), F.removeEventListener("mousemove", q, !0), setTimeout(() => {
                P.getData() === B && (P.clearData(), Vq = !1, E.current?.setDragging(null, null));
              }, 0);
            }, "clearAfterDragFinished");
          if (F.addEventListener("dragend", q, !0), F.addEventListener("drop", q, !0), F.addEventListener("mousemove", q, !0), z.dataTransfer) {
            const H = b === "copy-with-plain-text";
            z.dataTransfer.effectAllowed = H ? "copyMove" : "move", z.dataTransfer.setData(WMi, B.type), H && z.dataTransfer.setData("text/plain", B.type);
            const Z = x.current;
            C.current ? z.dataTransfer.setDragImage(Een(), 0, 0) : Z && z.dataTransfer.setDragImage(R, Z.x, Z.y);
          }
          E.current?.setDragging(r, B, {
            x: z.clientX,
            y: z.clientY
          }), _.current.onDragStart?.(z);
        }, "handleDragStart"),
        L = i(z => {
          P.clearData(), Vq = !1, E.current?.setDragging(null, null), _.current.onDragEnd?.(z);
        }, "handleDragEnd");
      return R.addEventListener("dragstart", j), R.addEventListener("dragend", L), () => {
        R.removeEventListener("dragstart", j), R.removeEventListener("dragend", L), o0e(R, NOe, !1);
      };
    }, [r, a, b]),
    isDragging: A
  };
}
i(OKr, "useDraggable"), g1();