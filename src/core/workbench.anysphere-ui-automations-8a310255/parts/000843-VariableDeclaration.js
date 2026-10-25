var Xbe = {
  itemPreview: {
    kzqmXN: "ui-1oysuqx",
    kskxy: "ui-uyqlj2",
    kORKVm: "ui-1odjw0f",
    kfzvcC: "ui-67bb7w",
    k5wCbM: "ui-1597r2g",
    k6w4Gs: "ui-xkn5u1",
    $$css: !0
  },
  itemPreviewMedium: {
    kzqmXN: "ui-ezivpi",
    ks0D6T: "ui-w39y5m",
    $$css: !0
  },
  itemPreviewWide: {
    kzqmXN: "ui-ezivpi",
    ks0D6T: "ui-19q3ofy",
    $$css: !0
  }
};
function fLr(r) {
  switch (r) {
    case "default":
      return Xbe.itemPreview;
    case "medium":
      return [Xbe.itemPreview, Xbe.itemPreviewMedium];
    case "wide":
      return [Xbe.itemPreview, Xbe.itemPreviewWide];
    default:
      return r;
  }
}
i(fLr, "menuItemPreviewSurfaceStyle");
var aZt = Fgi(null);
function PDe(r) {
  const e = jTe(10),
    {
      children: a,
      placement: s,
      controlledTargetId: l
    } = r,
    u = s === void 0 ? "right-start" : s,
    [p, m] = qgi(hLr);
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = i((A, $) => {
    m(I => {
      if (I.has(A) === $) return I;
      const M = new Set(I);
      return $ ? M.add(A) : M.delete(A), M;
    });
  }, "t2"), e[0] = b) : b = e[0];
  const g = b,
    _ = p.size > 0;
  let k;
  e[1] !== _ ? (k = {
    hasOpenSubmenu: _,
    setSubmenuOpen: g
  }, e[1] = _, e[2] = k) : k = e[2];
  const x = k;
  let C;
  e[3] !== a || e[4] !== l || e[5] !== u ? (C = Ppe(D$, {
    controlledTargetId: l,
    offset: 6,
    placement: u,
    sameAxisOnly: !0,
    children: a
  }), e[3] = a, e[4] = l, e[5] = u, e[6] = C) : C = e[6];
  let E;
  return e[7] !== x || e[8] !== C ? (E = Ppe(aZt.Provider, {
    value: x,
    children: C
  }), e[7] = x, e[8] = C, e[9] = E) : E = e[9], E;
}
i(PDe, "MenuItemPreviewLayer");
function hLr() {
  return new Set();
}
i(hLr, "_temp");
function oZt(r) {
  const e = jTe(5),
    a = zZn(aZt)?.setSubmenuOpen,
    s = Bgi();
  let l, u;
  e[0] !== r || e[1] !== a || e[2] !== s ? (l = i(() => {
    if (a !== void 0) return a(s, r), () => a(s, !1);
  }, "t0"), u = [a, r, s], e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (l = e[3], u = e[4]), zgi(l, u);
}
i(oZt, "useReportMenuSubmenuOpen");
function gLr(r) {
  const e = jTe(7),
    {
      content: a,
      surface: s
    } = r,
    l = s === void 0 ? "default" : s;
  let u;
  e[0] !== l ? (u = fLr(l), e[0] = l, e[1] = u) : u = e[1];
  let p;
  e[2] !== a ? (p = typeof a == "function" ? a() : a, e[2] = a, e[3] = p) : p = e[3];
  let m;
  return e[4] !== u || e[5] !== p ? (m = Ppe(D$.Popup, {
    surfaceStyle: u,
    children: p
  }), e[4] = u, e[5] = p, e[6] = m) : m = e[6], m;
}
i(gLr, "MenuItemPreviewPopup");
function VQ(r) {
  const e = jTe(31);
  let a, s, l, u, p, m, b, g;
  e[0] !== r ? ({
    children: a,
    content: s,
    disabled: u,
    openDelay: p,
    surface: m,
    targetId: b,
    ref: l,
    ...g
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8]);
  const _ = u === void 0 ? !1 : u,
    k = p === void 0 ? 0 : p,
    x = m === void 0 ? "default" : m,
    C = zZn(aZt);
  let E, A, $, I, R;
  if (e[9] !== a || e[10] !== l || e[11] !== g) {
    const B = Dgi.only(a);
    R = Kbe, E = "div", A = g, $ = l, I = Ogi(B) ? B : void 0, e[9] = a, e[10] = l, e[11] = g, e[12] = E, e[13] = A, e[14] = $, e[15] = I, e[16] = R;
  } else E = e[12], A = e[13], $ = e[14], I = e[15], R = e[16];
  let M;
  e[17] !== E || e[18] !== A || e[19] !== $ || e[20] !== I ? (M = {
    defaultTagName: E,
    props: A,
    ref: $,
    render: I
  }, e[17] = E, e[18] = A, e[19] = $, e[20] = I, e[21] = M) : M = e[21];
  const P = R(M);
  if (C === null) return P;
  let j;
  e[22] !== s || e[23] !== x ? (j = Ppe(gLr, {
    content: s,
    surface: x
  }), e[22] = s, e[23] = x, e[24] = j) : j = e[24];
  const L = _ || C.hasOpenSubmenu;
  let z;
  return e[25] !== k || e[26] !== j || e[27] !== L || e[28] !== b || e[29] !== P ? (z = Ppe(D$.Trigger, {
    closeDelay: zbe,
    content: j,
    contentKey: "menu-item-preview",
    disabled: L,
    openDelay: k,
    targetId: b,
    children: P
  }), e[25] = k, e[26] = j, e[27] = L, e[28] = b, e[29] = P, e[30] = z) : z = e[30], z;
}
i(VQ, "MenuItemPreviewTrigger");
function bLr(r) {
  const e = aEt(3),
    a = hbi(0);
  let s, l;
  return e[0] !== r ? (s = i(() => {
    const u = i(() => {
      a.current = Date.now() + r;
    }, "handleWindowFocus");
    return window.addEventListener("focus", u), () => {
      window.removeEventListener("focus", u);
    };
  }, "t0"), l = [r], e[0] = r, e[1] = s, e[2] = l) : (s = e[1], l = e[2]), fbi(s, l), a;
}
i(bLr, "useWindowRefocusGraceRef");
function sZt(r) {
  const e = aEt(7),
    s = bLr(r === void 0 ? 200 : r);
  let l;
  e[0] !== s ? (l = i(g => {
    const _ = g.target;
    return ((_ instanceof Node ? _.ownerDocument : document)?.hasFocus() ?? document.hasFocus()) && Date.now() >= s.current;
  }, "t1"), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  let p;
  e[2] !== s ? (p = i(g => g.hasFocus() && Date.now() >= s.current, "t2"), e[2] = s, e[3] = p) : p = e[3];
  const m = p;
  let b;
  return e[4] !== m || e[5] !== u ? (b = {
    allowOutsidePress: u,
    allowActivation: m
  }, e[4] = m, e[5] = u, e[6] = b) : b = e[6], b;
}
i(sZt, "useWindowRefocusGuards");
function yLr(r) {
  const e = aEt(2);
  let a;
  return e[0] !== r ? (a = i(s => {
    r(s.currentTarget.ownerDocument) || (s.preventDefault(), s.stopPropagation());
  }, "t0"), e[0] = r, e[1] = a) : a = e[1], a;
}
i(yLr, "useWindowRefocusMouseDownGuard");
function wLr(r, e) {
  r.reason = "item-press", r.event = e;
}
i(wLr, "assignItemPressEventDetails");
function _Lr(r, e) {
  const a = e?.isConnected === !1 ? e.ownerDocument.getElementById(e.id) : e;
  if (a === null || !("clientX" in r)) return !1;
  const {
      clientX: s,
      clientY: l
    } = r,
    u = a.getBoundingClientRect();
  return u.width > 0 && u.height > 0 && s >= u.left && s <= u.right && l >= u.top && l <= u.bottom;
}
i(_Lr, "isPressOnTrigger");
var BEi = i(() => {}, "noop");
function vLr(r) {
  const e = ubi(20),
    {
      componentName: a,
      controlledOpen: s,
      defaultOpen: l,
      closeOnSelect: u,
      returnFocusOnSelect: p,
      onOpenChange: m,
      clearHighlight: b
    } = r,
    g = b === void 0 ? BEi : b,
    [_, k] = k3(s, l, void 0, a),
    x = qM(null),
    C = qM(null),
    E = mbi(),
    A = qM(null),
    $ = qM(null),
    I = qM(null),
    R = qM(null),
    M = qM(null),
    {
      allowOutsidePress: P,
      allowActivation: j
    } = sZt(),
    L = qM(null);
  let z;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (z = i(() => {
    L.current?.close();
  }, "t2"), e[0] = z) : z = e[0];
  const B = z;
  let F;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (F = i(ne => {
    const ie = L.current;
    if (ie === null) return !1;
    I.current = ne;
    try {
      ie.close();
    } catch (W) {
      const oe = W;
      throw I.current = null, oe;
    }
    return I.current = null, !0;
  }, "t3"), e[1] = F) : F = e[1];
  const q = F;
  let H;
  e[2] !== P || e[3] !== m || e[4] !== k ? (H = i((ne, ie) => {
    const W = I.current;
    if (!ne && W !== null && ie.reason === "imperative-action" && wLr(ie, W), M.current = null, ne) x.current = null, C.current = ie.reason, A.current = null, $.current = null, ie.trigger instanceof HTMLElement && (R.current = ie.trigger);else {
      if (ie.reason === "outside-press" && ie.event instanceof Event && !P(ie.event)) {
        ie.cancel();
        return;
      }
      x.current = ie.reason === "outside-press" && _Lr(ie.event, R.current) ? "trigger-press" : ie.reason, ie.reason === "item-press" && A.current?.isConnected ? A.current.focus() : ie.reason === "item-press" && (M.current = R.current);
    }
    m?.(ne, ie), ie.isCanceled ? M.current = null : k(ne);
  }, "t4"), e[2] = P, e[3] = m, e[4] = k, e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] !== p ? (V = i(ne => {
    const ie = M.current;
    M.current = null, !(ne || p !== !0 || ie === null || !ie.isConnected) && ie.ownerDocument.activeElement !== ie && ie.focus({
      preventScroll: !0
    });
  }, "t5"), e[6] = p, e[7] = V) : V = e[7];
  const K = V;
  let X;
  e[8] !== j || e[9] !== P || e[10] !== g || e[11] !== u || e[12] !== E || e[13] !== _ || e[14] !== p ? (X = {
    closeOnSelect: u,
    defaultTriggerId: E,
    returnFocusOnSelect: p,
    isOpen: _,
    lastCloseReasonRef: x,
    lastOpenReasonRef: C,
    selectionFocusRef: A,
    selectionPopupRef: $,
    allowOutsidePress: P,
    allowActivation: j,
    close: B,
    closeFromItemPress: q,
    clearHighlight: g
  }, e[8] = j, e[9] = P, e[10] = g, e[11] = u, e[12] = E, e[13] = _, e[14] = p, e[15] = X) : X = e[15];
  const J = X;
  let te;
  return e[16] !== J || e[17] !== Z || e[18] !== K ? (te = {
    actionsRef: L,
    contextValue: J,
    handleOpenChange: Z,
    handleOpenChangeComplete: K
  }, e[16] = J, e[17] = Z, e[18] = K, e[19] = te) : te = e[19], te;
}
i(vLr, "useMenuRootController");
var kLr = dbi(null);
function F$(r, e) {
  const a = e === void 0 ? "Menu" : e,
    s = pbi(kLr);
  if (!s) throw new Error(`${a}.${r} must be used within ${a}`);
  return s;
}
i(F$, "useMenuRootInternalContext"), zo();
var qEi = {
    ks0D6T: "ui-13kvn80",
    $$css: !0
  },
  UEi = {
    ks0D6T: "ui-f68679",
    $$css: !0
  },
  GEi = {
    kskxy: "ui-1jols5v",
    $$css: !0
  },
  vc = {
    popupFrame: {
      kB7OPa: "ui-9f619",
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kHBbk8: "ui-c8icb0",
      kfSwDN: "ui-87ps6o",
      kY4cRS: "ui-lvsv26",
      $$css: !0
    },
    menuPopup: {
      k7Eaqz: "ui-1i9suas",
      ks0D6T: "ui-13kvn80",
      kskxy: "ui-1u4d8o5",
      kaIpWk: "ui-1828qc5",
      kMeerF: "ui-1k57tk5",
      k3XXqK: "ui-1t137rt",
      $$css: !0
    },
    menuPositionerRadius: {
      kaIpWk: "ui-1828qc5",
      $$css: !0
    },
    menuPopupHideWhenAnchorHidden: {
      kV4ckA: "ui-2f5yyy",
      kYLTpN: "ui-1hyz5x3",
      $$css: !0
    },
    anchorReset: {
      "--available-width": "ui-1wd9z7n",
      "--available-height": "ui-1px786n",
      "--anchor-width": "ui-4m06ot",
      "--anchor-height": "ui-1x9mm2a",
      "--transform-origin": "ui-pmnpdm",
      $$css: !0
    },
    menuPopupContent: {
      k1xSpc: "ui-jp7ctv",
      $$css: !0
    },
    menuPopupWidth: i(r => [qEi, {
      kzqmXN: r != null ? "ui-5lhr3w" : r,
      $$css: !0
    }, {
      "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "menuPopupWidth"),
    menuPopupDefaultWidth: {
      kzqmXN: "ui-ezivpi",
      k7Eaqz: "ui-lopysa",
      $$css: !0
    },
    menuPopupMinWidth: i(r => [{
      k7Eaqz: r != null ? "ui-kj4a21" : r,
      $$css: !0
    }, {
      "--x-minWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(r)
    }], "menuPopupMinWidth"),
    menuPopupMaxWidth: i(r => [UEi, {
      "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`min(${typeof r == "number" ? `${r}px` : r}, var(--available-width))`)
    }], "menuPopupMaxWidth"),
    menuPopupHug: {
      kzqmXN: "ui-ezivpi",
      $$css: !0
    },
    menuPopupMaxHeight: i(r => [GEi, {
      "--x-maxHeight": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`min(${typeof r == "number" ? `${r}px` : r}, var(--available-height, 100vh))`)
    }], "menuPopupMaxHeight"),
    list: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kAzted: "ui-2lwn1j",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-ryxfnj",
      $$css: !0
    },
    menuList: {
      kOIVth: "ui-x00bh8",
      kLKAdn: "ui-vxa9ti",
      kwRFfy: "ui-1oqqsvb",
      kGO01o: "ui-k1wcff",
      kZCmMZ: "ui-6wvkkf",
      $$css: !0
    },
    menuListWhenEmpty: {
      kLKAdn: "ui-vxa9ti ui-l6bsgv",
      kGO01o: "ui-k1wcff ui-1tsmoef",
      $$css: !0
    },
    menuFixedSlot: {
      kB7OPa: "ui-9f619",
      kmuXW: "ui-2lah0s",
      kLKAdn: "ui-vxa9ti",
      kwRFfy: "ui-1oqqsvb",
      kGO01o: "ui-k1wcff",
      kZCmMZ: "ui-6wvkkf",
      $$css: !0
    },
    menuHeader: {
      kt9PQ7: "ui-1mk49ma",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-b6scco",
      $$css: !0
    },
    menuFooter: {
      kEafiO: "ui-jpjugk",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-14av3n6",
      $$css: !0
    },
    group: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-x00bh8",
      $$css: !0
    },
    groupLabel: {
      kzQI83: "ui-1iyjqo2",
      k7Eaqz: "ui-euugli",
      $$css: !0
    },
    divider: {
      kB7OPa: "ui-9f619",
      kZKoxP: "ui-1ws4142",
      kAzted: "ui-66wokv",
      kWkggS: "ui-ry6dcj",
      kEafiO: "ui-972fbf",
      ke9TFa: "ui-10w94by",
      kt9PQ7: "ui-1qhh985",
      k2ei4v: "ui-14e42zd",
      kPef9Z: "ui-1ejq31n",
      k8ry5P: "ui-18oe1m7",
      kfdmCh: "ui-1sy0etr",
      kVhnKS: "ui-stzfhl",
      keoZOQ: "ui-1x0km78",
      k71WvV: "ui-k0f3xd",
      k1K539: "ui-1j5pw3q",
      keTefX: "ui-1a9zro7",
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-yri2b",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-1c1uobl",
      kfzvcC: "ui-47corl",
      $$css: !0
    },
    separatorLayout: {
      kSGwAc: "ui-kh2ocl",
      kmuXW: "ui-2lah0s",
      $$css: !0
    },
    row: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-1q0g3np",
      kGNEyG: "ui-6s0dn4",
      kMeerF: "ui-1k57tk5",
      k3XXqK: "ui-1t137rt",
      kkrTdU: "ui-1ypdohk ui-mh7c9n",
      kMwMTN: "ui-1wd3ewq ui-1kosevp",
      kWkggS: "ui-jbqb8w ui-1sbws7q",
      $$css: !0
    },
    rowFrame: {
      kB7OPa: "ui-9f619",
      kVAEAm: "ui-1n2onr6",
      kOIVth: "ui-xhr3t",
      kaIpWk: "ui-2u8bby",
      "--ui-popup-list-row-highlighted-opacity": "ui-5i412e ui-1nlrr02",
      kWkggS: "ui-jbqb8w ui-9wl9qz",
      $$css: !0
    },
    menuRowMinHeight: {
      kAzted: "ui-1ff271z ui-1yrgodw",
      $$css: !0
    },
    menuRowMetrics: {
      kLKAdn: "ui-1305i5w ui-c9dpsm",
      kwRFfy: "ui-o6jljq",
      kGO01o: "ui-1ioonqm ui-1t9sq64",
      kZCmMZ: "ui-1d8gtjo",
      $$css: !0
    },
    rowInsetHighlight: {
      kOEVvA: "ui-i4tjbf",
      k5uj8I: "ui-66jpid",
      kq4gsV: "ui-1kn4tos",
      k4ymXE: "ui-1h1qzfg",
      kF4oUt: "ui-15ommkv",
      kPsB8K: "ui-6o5ikd",
      keQWX6: "ui-vv2yia",
      kqNwI3: "ui-1yj7zuh",
      kSJm4H: "ui-1hezt85",
      kVBs6H: "ui-1isuopv",
      $$css: !0
    },
    menuRowPriority: {
      kMwMTN: "ui-acck0t ui-731v8i",
      kSiTet: "ui-1szrgyu",
      $$css: !0
    },
    menuRowLeading: {
      kmuXW: "ui-2lah0s",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      kMwMTN: "ui-1lhgsel ui-qj52dh",
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      k71WvV: "ui-1i7sqng",
      $$css: !0
    },
    menuRowLeadingBox: {
      kzqmXN: "ui-1sdg1an",
      kZKoxP: "ui-okyidv",
      $$css: !0
    },
    rowText: {
      kUk6DE: "ui-98rzlu",
      k7Eaqz: "ui-euugli",
      $$css: !0
    },
    rowSection: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    },
    rowSectionTrailing: {
      keTefX: "ui-kiyga0",
      $$css: !0
    },
    rowSectionDescription: {
      kSGwAc: "ui-qcrz7y",
      keoZOQ: "ui-1k5org8",
      $$css: !0
    },
    popupBackdrop: {
      kVAEAm: "ui-ixxii4",
      kpwlN0: "ui-10a8y8t",
      kWkggS: "ui-jbqb8w",
      kY4cRS: "ui-lvsv26",
      $$css: !0
    },
    popupBackdropZIndex: i(r => [{
      kY2c9j: r != null ? "ui-r3buco" : r,
      $$css: !0
    }, {
      "--x-zIndex": r ?? void 0
    }], "popupBackdropZIndex")
  },
  WEi = vc.list,
  HEi = vc.row,
  cZt = vc.popupFrame,
  VEi = vc.rowFrame,
  xLr = vc.rowInsetHighlight,
  ZEi = vc.rowText,
  KEi = vc.rowSection,
  lZt = vc.rowSectionTrailing,
  uZt = vc.rowSectionDescription,
  dZt = vc.group,
  jDe = vc.groupLabel,
  CLr = vc.divider,
  XEi = vc.separatorLayout,
  SLr = vc.menuPopup,
  LDe = vc.menuPositionerRadius,
  Ybe = vc.menuPopupHideWhenAnchorHidden,
  pZt = vc.popupBackdrop,
  mZt = vc.popupBackdropZIndex,
  ELr = [vc.menuPopupContent, vc.anchorReset],
  ALr = vc.menuPopupWidth,
  TLr = vc.menuPopupDefaultWidth,
  $Lr = vc.menuPopupMinWidth,
  ILr = vc.menuPopupMaxWidth,
  NLr = vc.menuPopupHug,
  RLr = vc.menuPopupMaxHeight,
  ZQ = [vc.list, vc.menuList],
  MLr = vc.menuListWhenEmpty,
  JEa = vc.menuFixedSlot,
  PLr = [vc.menuFixedSlot, vc.menuHeader],
  jLr = [vc.menuFixedSlot, vc.menuFooter],
  DDe = [vc.row, vc.rowFrame, vc.menuRowMinHeight, vc.menuRowMetrics],
  YEi = vc.menuRowPriority,
  LLr = [vc.menuRowLeading, vc.menuRowLeadingBox],
  DLr = vc.menuRowLeadingBox,
  JEi = vc.anchorReset;
g1(), K_();
var KQ = {
    rowTextWithDescription: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-137clkk",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      $$css: !0
    },
    rowDescription: {
      k1xSpc: "ui-1lliihq",
      ks0D6T: "ui-193iq5w",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      khDVqt: "ui-uxw1ft",
      kMwMTN: "ui-4b2ntj",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      $$css: !0
    },
    itemRight: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kmuXW: "ui-2lah0s",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      k7Eaqz: "ui-knug6d",
      kAzted: "ui-1nz2qy3",
      kOIVth: "ui-pkkfsy",
      kMwMTN: "ui-1lbmi28 ui-qj52dh",
      $$css: !0
    },
    itemRightSwitch: {
      keTefX: "ui-15vl8fz",
      $$css: !0
    },
    itemRightValue: {
      kmuXW: "ui-1kjn19k",
      k7Eaqz: "ui-1nfios",
      $$css: !0
    },
    contentKeepsLabelWidth: {
      kCS8Yb: "ui-dl72j9",
      $$css: !0
    }
  },
  XP = [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, DDe, xLr, YEi];
function fZt(r) {
  let e = !1;
  return {
    preventDefault: i(() => {
      e = !0;
    }, "preventDefault"),
    get defaultPrevented() {
      return e;
    },
    nativeEvent: r
  };
}
i(fZt, "createSelectEvent");
function HC(r) {
  const e = ZZn(25),
    {
      children: a,
      leading: s,
      trailing: l,
      description: u,
      labelId: p,
      descriptionId: m,
      trailingKind: b
    } = r,
    g = u != null;
  let _;
  e[0] !== g || e[1] !== s ? (_ = s != null ? FTe("span", {
    "data-component": "menu-item-left",
    ..._n(LLr, g && uZt),
    children: s
  }) : null, e[0] = g, e[1] = s, e[2] = _) : _ = e[2];
  let k;
  e[3] !== g || e[4] !== b ? (k = _n(ZEi, g && KQ.rowTextWithDescription, b === "value" && KQ.contentKeepsLabelWidth), e[3] = g, e[4] = b, e[5] = k) : k = e[5];
  let x;
  e[6] !== a || e[7] !== p ? (x = FTe("span", {
    "data-component": "menu-item-label",
    id: p,
    className: "ui-1lliihq ui-193iq5w ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1n2onr6 ui-1vjfegm ui-1ja60sm",
    children: a
  }), e[6] = a, e[7] = p, e[8] = x) : x = e[8];
  let C;
  e[9] !== u || e[10] !== m || e[11] !== g ? (C = g ? FTe("span", {
    "data-component": "menu-item-description",
    id: m,
    ..._n(KQ.rowDescription, Fy.root),
    children: u
  }) : null, e[9] = u, e[10] = m, e[11] = g, e[12] = C) : C = e[12];
  let E;
  e[13] !== k || e[14] !== x || e[15] !== C ? (E = KZn("div", {
    "data-component": "menu-item-content",
    ...k,
    children: [x, C]
  }), e[13] = k, e[14] = x, e[15] = C, e[16] = E) : E = e[16];
  let A;
  e[17] !== g || e[18] !== l || e[19] !== b ? (A = l != null ? FTe("span", {
    "aria-hidden": b === void 0 && typeof l == "string" ? !0 : void 0,
    "data-component": "menu-item-right",
    ..._n(KEi, lZt, KQ.itemRight, b === "switch" && KQ.itemRightSwitch, b === "value" && KQ.itemRightValue, g && uZt),
    children: l
  }) : null, e[17] = g, e[18] = l, e[19] = b, e[20] = A) : A = e[20];
  let $;
  return e[21] !== _ || e[22] !== E || e[23] !== A ? ($ = KZn(t3, {
    iconSize: "base",
    children: [_, E, A]
  }), e[21] = _, e[22] = E, e[23] = A, e[24] = $) : $ = e[24], $;
}
i(HC, "MenuRowLayoutParts");
function Jbe(r, e) {
  const a = ZZn(16);
  let s;
  a[0] !== e ? (s = e === void 0 ? {} : e, a[0] = e, a[1] = s) : s = a[1];
  const l = s,
    {
      onAuxClick: u,
      onAuxClickCapture: p,
      onMouseDown: m
    } = l,
    {
      allowActivation: b
    } = F$(r);
  let g;
  a[2] !== b || a[3] !== m ? (g = i($ => {
    if (!b($.currentTarget.ownerDocument)) {
      $.preventDefault(), $.stopPropagation();
      return;
    }
    m?.($);
  }, "t2"), a[2] = b, a[3] = m, a[4] = g) : g = a[4];
  const _ = g;
  let k;
  a[5] !== b || a[6] !== u ? (k = i($ => {
    if (!b($.currentTarget.ownerDocument)) {
      $.preventDefault(), $.stopPropagation();
      return;
    }
    u?.($);
  }, "t3"), a[5] = b, a[6] = u, a[7] = k) : k = a[7];
  const x = k;
  let C;
  a[8] !== b || a[9] !== p ? (C = i($ => {
    if (!b($.currentTarget.ownerDocument)) {
      $.preventDefault(), $.stopPropagation();
      return;
    }
    p?.($);
  }, "t4"), a[8] = b, a[9] = p, a[10] = C) : C = a[10];
  const E = C;
  let A;
  return a[11] !== b || a[12] !== x || a[13] !== E || a[14] !== _ ? (A = {
    allowActivation: b,
    handleAuxClick: x,
    handleAuxClickCapture: E,
    handleMouseDown: _
  }, a[11] = b, a[12] = x, a[13] = E, a[14] = _, a[15] = A) : A = a[15], A;
}
i(Jbe, "useMenuRowActivation");
function FLr(r, e, a, s, l) {
  if (l) {
    a.current = null, s.current = null;
    return;
  }
  a.current = HQ(r, e), s.current = Ljr(e);
}
i(FLr, "preserveSelectionFocus");
function hZt(r, e, a, s, l) {
  const u = eEt(14),
    {
      closeFromItemPress: p,
      closeOnSelect: m,
      selectionFocusRef: b,
      selectionPopupRef: g
    } = F$(r),
    _ = e ?? m ?? !0,
    {
      allowActivation: k,
      handleAuxClick: x,
      handleAuxClickCapture: C,
      handleMouseDown: E
    } = Jbe(r, s);
  let A;
  u[0] !== k || u[1] !== l || u[2] !== p || u[3] !== a || u[4] !== b || u[5] !== g || u[6] !== _ ? (A = i(R => {
    if (!k(R.currentTarget.ownerDocument)) {
      l && R.preventDefault(), R.preventBaseUIHandler();
      return;
    }
    const M = fZt(R.nativeEvent);
    a?.(M), FLr(R.currentTarget.ownerDocument, R.currentTarget, b, g, M.defaultPrevented), (M.defaultPrevented || _ && p(R.nativeEvent)) && R.preventBaseUIHandler();
  }, "t0"), u[0] = k, u[1] = l, u[2] = p, u[3] = a, u[4] = b, u[5] = g, u[6] = _, u[7] = A) : A = u[7];
  const $ = A;
  let I;
  return u[8] !== x || u[9] !== C || u[10] !== $ || u[11] !== E || u[12] !== _ ? (I = {
    shouldCloseOnSelect: _,
    handleClick: $,
    handleAuxClick: x,
    handleAuxClickCapture: C,
    handleMouseDown: E
  }, u[8] = x, u[9] = C, u[10] = $, u[11] = E, u[12] = _, u[13] = I) : I = u[13], I;
}
i(hZt, "useMenuActionClick");
var QEi = {
  root: {
    kMnn75: "ui-krqix3",
    kMwMTN: "ui-17rsmyw ui-n325kz ui-h89e8u ui-g97roj ui-1a03zuk ui-3pe7ry",
    $$css: !0
  }
};
function OLr(r) {
  const e = eEt(53);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P;
  e[0] !== r ? ({
    children: a,
    onSelect: k,
    closeOnSelect: s,
    leading: p,
    trailing: P,
    description: l,
    priority: E,
    label: u,
    disabled: A,
    radioChecked: x,
    tooltip: I,
    tooltipDisabled: $,
    tooltipOpenDelay: R,
    tooltipSurface: M,
    ref: C,
    onAuxClick: b,
    onAuxClickCapture: g,
    onMouseDown: _,
    ...m
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19]);
  const j = E === void 0 ? "primary" : E,
    L = A === void 0 ? !1 : A,
    z = $ === void 0 ? !1 : $;
  let B;
  e[20] !== b || e[21] !== g || e[22] !== _ ? (B = {
    onAuxClick: b,
    onAuxClickCapture: g,
    onMouseDown: _
  }, e[20] = b, e[21] = g, e[22] = _, e[23] = B) : B = e[23];
  const F = hZt("Item", s, k, B, !1);
  let q;
  e[24] !== a || e[25] !== l || e[26] !== p || e[27] !== P ? (q = UM(HC, {
    leading: p,
    trailing: P,
    description: l,
    children: a
  }), e[24] = a, e[25] = l, e[26] = p, e[27] = P, e[28] = q) : q = e[28];
  const H = q;
  let Z;
  e[29] !== x ? (Z = x === void 0 ? {} : {
    role: "menuitemradio",
    "aria-checked": x
  }, e[29] = x, e[30] = Z) : Z = e[30];
  const V = F.shouldCloseOnSelect,
    K = l != null || void 0,
    X = j === "tertiary" ? j : void 0,
    J = F.handleAuxClick,
    te = F.handleAuxClickCapture,
    ne = F.handleClick,
    ie = F.handleMouseDown;
  let W;
  e[31] !== H || e[32] !== I || e[33] !== z || e[34] !== R || e[35] !== M ? (W = I == null ? void 0 : UM(VQ, {
    content: I,
    disabled: z,
    openDelay: R,
    surface: M ?? "default",
    children: UM("div", {
      children: H
    })
  }), e[31] = H, e[32] = I, e[33] = z, e[34] = R, e[35] = M, e[36] = W) : W = e[36];
  let oe;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (oe = _n(XP), e[37] = oe) : oe = e[37];
  const le = I == null ? H : void 0;
  let Q;
  return e[38] !== F.handleAuxClick || e[39] !== F.handleAuxClickCapture || e[40] !== F.handleClick || e[41] !== F.handleMouseDown || e[42] !== F.shouldCloseOnSelect || e[43] !== L || e[44] !== u || e[45] !== m || e[46] !== C || e[47] !== W || e[48] !== le || e[49] !== Z || e[50] !== K || e[51] !== X ? (Q = UM(gh.Item, {
    ...m,
    ...Z,
    ref: C,
    closeOnClick: V,
    "data-component": "menu-row",
    "data-has-description": K,
    "data-priority": X,
    disabled: L,
    label: u,
    onAuxClick: J,
    onAuxClickCapture: te,
    onClick: ne,
    onMouseDown: ie,
    render: W,
    ...oe,
    children: le
  }), e[38] = F.handleAuxClick, e[39] = F.handleAuxClickCapture, e[40] = F.handleClick, e[41] = F.handleMouseDown, e[42] = F.shouldCloseOnSelect, e[43] = L, e[44] = u, e[45] = m, e[46] = C, e[47] = W, e[48] = le, e[49] = Z, e[50] = K, e[51] = X, e[52] = Q) : Q = e[52], Q;
}
i(OLr, "MenuItem");
function zLr(r) {
  const e = eEt(50);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M;
  e[0] !== r ? ({
    children: a,
    href: u,
    onSelect: x,
    closeOnSelect: s,
    leading: m,
    trailing: M,
    description: l,
    priority: E,
    label: p,
    tooltip: $,
    tooltipDisabled: A,
    tooltipOpenDelay: I,
    tooltipSurface: R,
    ref: C,
    onAuxClick: g,
    onAuxClickCapture: _,
    onMouseDown: k,
    ...b
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18]);
  const P = E === void 0 ? "primary" : E,
    j = A === void 0 ? !1 : A;
  let L;
  e[19] !== g || e[20] !== _ || e[21] !== k ? (L = {
    onAuxClick: g,
    onAuxClickCapture: _,
    onMouseDown: k
  }, e[19] = g, e[20] = _, e[21] = k, e[22] = L) : L = e[22];
  const z = hZt("LinkItem", s, x, L, !0);
  let B;
  e[23] !== a || e[24] !== l || e[25] !== m || e[26] !== M ? (B = UM(HC, {
    leading: m,
    trailing: M,
    description: l,
    children: a
  }), e[23] = a, e[24] = l, e[25] = m, e[26] = M, e[27] = B) : B = e[27];
  const F = B,
    q = z.shouldCloseOnSelect,
    H = l != null || void 0,
    Z = P === "tertiary" ? P : void 0,
    V = z.handleAuxClick,
    K = z.handleAuxClickCapture,
    X = z.handleClick,
    J = z.handleMouseDown;
  let te;
  e[28] !== u || e[29] !== F || e[30] !== $ || e[31] !== j || e[32] !== I || e[33] !== R ? (te = $ == null ? void 0 : UM(VQ, {
    content: $,
    disabled: j,
    openDelay: I,
    surface: R ?? "default",
    children: UM("a", {
      href: u,
      children: F
    })
  }), e[28] = u, e[29] = F, e[30] = $, e[31] = j, e[32] = I, e[33] = R, e[34] = te) : te = e[34];
  let ne;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (ne = _n(XP, QEi.root), e[35] = ne) : ne = e[35];
  const ie = $ == null ? F : void 0;
  let W;
  return e[36] !== z.handleAuxClick || e[37] !== z.handleAuxClickCapture || e[38] !== z.handleClick || e[39] !== z.handleMouseDown || e[40] !== z.shouldCloseOnSelect || e[41] !== u || e[42] !== p || e[43] !== b || e[44] !== C || e[45] !== te || e[46] !== ie || e[47] !== H || e[48] !== Z ? (W = UM(gh.LinkItem, {
    ...b,
    ref: C,
    closeOnClick: q,
    "data-component": "menu-row",
    "data-has-description": H,
    "data-priority": Z,
    href: u,
    label: p,
    onAuxClick: V,
    onAuxClickCapture: K,
    onClick: X,
    onMouseDown: J,
    render: te,
    ...ne,
    children: ie
  }), e[36] = z.handleAuxClick, e[37] = z.handleAuxClickCapture, e[38] = z.handleClick, e[39] = z.handleMouseDown, e[40] = z.shouldCloseOnSelect, e[41] = u, e[42] = p, e[43] = b, e[44] = C, e[45] = te, e[46] = ie, e[47] = H, e[48] = Z, e[49] = W) : W = e[49], W;
}
i(zLr, "MenuLinkItem"), e3(), zo(), s3(), K_(), zo(), BT();
var gZt = {
  root: {
    kzQI83: "ui-1iyjqo2",
    kmuXW: "ui-s83m0k",
    kCS8Yb: "ui-dl72j9",
    kAzted: "ui-2lwn1j",
    k7Eaqz: "ui-euugli",
    $$css: !0
  },
  rootHidden: {
    k1xSpc: "ui-1s85apg",
    $$css: !0
  },
  viewport: {
    kaPefq: "ui-1uzft2t",
    k9lH4S: "ui-pt7jon",
    $$css: !0
  }
};
function Qbe(r) {
  const e = _bi(6),
    {
      children: a,
      hidden: s,
      ref: l
    } = r,
    p = (s === void 0 ? !1 : s) && gZt.rootHidden;
  let m;
  e[0] !== p ? (m = [JEi, gZt.root, p], e[0] = p, e[1] = m) : m = e[1];
  let b;
  return e[2] !== a || e[3] !== l || e[4] !== m ? (b = vbi(z4, {
    ref: l,
    "data-component": "list-popup-scroll",
    maxHeight: "none",
    rootStyle: m,
    viewportStyle: gZt.viewport,
    children: a
  }), e[2] = a, e[3] = l, e[4] = m, e[5] = b) : b = e[5], b;
}
i(Qbe, "ListPopupScrollArea");
function BLr(r) {
  if (!r.ctrlKey || r.metaKey || r.altKey) return;
  const e = r.key.toLowerCase(),
    a = e === "n" || e === "j";
  if (!a && !(e === "p" || e === "k")) return;
  const l = r.currentTarget.ownerDocument.defaultView,
    u = r.target;
  l === null || !(u instanceof l.HTMLElement) || (r.preventDefault(), r.stopPropagation(), u.dispatchEvent(new l.KeyboardEvent("keydown", {
    key: a ? "ArrowDown" : "ArrowUp",
    bubbles: !0,
    cancelable: !0
  })));
}
i(BLr, "handleMenuPopupKeyDown");
var qLr = {
  popup: {
    kfzvcC: "ui-47corl ui-1o3s96y",
    $$css: !0
  },
  submenuPopup: {
    kfzvcC: "ui-67bb7w",
    kSiTet: "ui-1hc1fzr ui-1gqblgl",
    k1ekBW: "ui-19991ni",
    kAMwcw: "ui-6ekqhr ui-17o6js7",
    kIyJzY: "ui-1mq3mr6 ui-m5xfkk",
    $$css: !0
  }
};
function ULr(r) {
  if (!("tagName" in r)) return !1;
  const e = r;
  return e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable;
}
i(ULr, "isTextEntryTarget");
function GLr(r) {
  ULr(r.target) || (r.preventDefault(), r.stopPropagation());
}
i(GLr, "stopOpenMenuContextMenu");
var bZt = sEt(null),
  yZt = sEt(null),
  wZt = sEt(null);
function _Zt(r) {
  const e = jpe(4),
    {
      children: a
    } = r,
    s = cEt(yZt);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = _n(PLr), e[0] = l) : l = e[0];
  const u = s?.registerHeaderField ?? null;
  let p;
  return e[1] !== a || e[2] !== u ? (p = lC("div", {
    "data-component": "menu-header",
    ...l,
    children: lC(wZt, {
      value: u,
      children: a
    })
  }), e[1] = a, e[2] = u, e[3] = p) : p = e[3], p;
}
i(_Zt, "MenuPopupHeader");
function vZt(r) {
  const e = jpe(3),
    {
      children: a
    } = r,
    s = cEt(yZt)?.rowsMenuProps;
  let l;
  return e[0] !== a || e[1] !== s ? (l = lC("div", {
    "data-component": "menu-popup-rows",
    ...s,
    className: "ui-jp7ctv",
    children: a
  }), e[0] = a, e[1] = s, e[2] = l) : l = e[2], l;
}
i(vZt, "MenuPopupRows");
function WLr() {
  const r = jpe(3),
    e = cEt(wZt);
  let a, s;
  r[0] !== e ? (a = i(() => e?.(), "t0"), s = [e], r[0] = e, r[1] = a, r[2] = s) : (a = r[1], s = r[2]), bbi(a, s);
}
i(WLr, "useRegisterMenuHeaderField");
function kZt(r) {
  const e = jpe(44),
    {
      children: a,
      "aria-label": s,
      width: l,
      minWidth: u,
      maxWidth: p,
      maxHeight: m,
      surfaceStyle: b,
      finalFocus: g,
      onKeyDown: _,
      dir: k,
      "data-submenu": x,
      "data-component": C,
      id: E,
      role: A,
      ref: $
    } = r,
    I = C === void 0 ? "menu-popup" : C,
    {
      isOpen: R
    } = F$("Popup"),
    M = ybi(null),
    P = l !== void 0,
    j = !P && (u !== void 0 || p !== void 0);
  let L;
  e[0] !== s ? (L = s === void 0 ? {} : {
    "aria-label": s,
    "aria-labelledby": void 0
  }, e[0] = s, e[1] = L) : L = e[1];
  const z = L,
    [B, F] = wbi(0);
  let q;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (q = i(() => (F(VLr), () => F(HLr)), "t3"), e[2] = q) : q = e[2];
  const H = q,
    Z = B > 0 && (A === void 0 || A === "menu");
  let V;
  e[3] !== Z || e[4] !== A ? (V = Z ? {
    role: "dialog"
  } : A === void 0 ? {} : {
    role: A
  }, e[3] = Z, e[4] = A, e[5] = V) : V = e[5];
  const K = V;
  let X;
  e[6] !== s || e[7] !== Z ? (X = Z ? {
    role: "menu",
    ...(s === void 0 ? {} : {
      "aria-label": s
    })
  } : null, e[6] = s, e[7] = Z, e[8] = X) : X = e[8];
  let J;
  e[9] !== X ? (J = {
    registerHeaderField: H,
    rowsMenuProps: X
  }, e[9] = X, e[10] = J) : J = e[10];
  const te = J;
  let ne;
  e[11] !== E ? (ne = E === void 0 ? {} : {
    id: E
  }, e[11] = E, e[12] = ne) : ne = e[12];
  const ie = ne;
  let W;
  e[13] !== _ ? (W = i(ge => {
    _?.(ge), ge.defaultPrevented || BLr(ge);
  }, "t8"), e[13] = _, e[14] = W) : W = e[14];
  const oe = W;
  let le;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (le = lC("div", {
    ref: M
  }), e[15] = le) : le = e[15];
  const Q = R ? "Escape" : void 0;
  let ce;
  e[16] !== x || e[17] !== P || e[18] !== j || e[19] !== m || e[20] !== p || e[21] !== u || e[22] !== b || e[23] !== l ? (ce = _n(bDe, cZt, SLr, x === void 0 ? qLr.popup : qLr.submenuPopup, x === void 0 && GQ, l !== void 0 && ALr(l), j && NLr, !P && !j && TLr, u !== void 0 && $Lr(u), p !== void 0 && ILr(p), m !== void 0 && RLr(m), b), e[16] = x, e[17] = P, e[18] = j, e[19] = m, e[20] = p, e[21] = u, e[22] = b, e[23] = l, e[24] = ce) : ce = e[24];
  let de;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (de = _n(ELr), e[25] = de) : de = e[25];
  let pe;
  e[26] !== a ? (pe = lC(wZt, {
    value: null,
    children: a
  }), e[26] = a, e[27] = pe) : pe = e[27];
  let ye;
  e[28] !== te || e[29] !== pe ? (ye = lC("div", {
    "data-component": "menu-popup-content",
    ...de,
    children: lC(bZt, {
      value: M,
      children: lC(yZt, {
        value: te,
        children: pe
      })
    })
  }), e[28] = te, e[29] = pe, e[30] = ye) : ye = e[30];
  let ue;
  return e[31] !== z || e[32] !== I || e[33] !== x || e[34] !== k || e[35] !== g || e[36] !== oe || e[37] !== ie || e[38] !== $ || e[39] !== K || e[40] !== Q || e[41] !== ce || e[42] !== ye ? (ue = lC(gh.Popup, {
    ref: $,
    render: le,
    ...z,
    ...K,
    ...ie,
    "data-block-global-shortcuts": Q,
    "data-component": I,
    "data-submenu": x,
    dir: k,
    finalFocus: g,
    onContextMenu: GLr,
    onKeyDown: oe,
    ...ce,
    children: ye
  }), e[31] = z, e[32] = I, e[33] = x, e[34] = k, e[35] = g, e[36] = oe, e[37] = ie, e[38] = $, e[39] = K, e[40] = Q, e[41] = ce, e[42] = ye, e[43] = ue) : ue = e[43], ue;
}
i(kZt, "NewMenuPopupSurface");
function HLr(r) {
  return r - 1;
}
i(HLr, "_temp2");
function VLr(r) {
  return r + 1;
}
i(VLr, "_temp");
function xZt(r) {
  const e = jpe(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = _n(ZQ), e[0] = s) : s = e[0];
  let l;
  return e[1] !== a ? (l = lC(Qbe, {
    children: lC("div", {
      "data-component": "menu-list",
      ...s,
      children: a
    })
  }), e[1] = a, e[2] = l) : l = e[2], l;
}
i(xZt, "NewMenuPopupList");