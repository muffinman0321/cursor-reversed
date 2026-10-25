function Oni(r, e) {
  return e === "" ? !0 : [r.name, r.targetLabel, r.automationLabel, r.description, I0e(r)].filter(s => s !== void 0 && s !== "").join(" ").toLowerCase().includes(e.toLowerCase());
}
i(Oni, "matchesSearch");
function I0e(r) {
  return r.schedule.enabled ? Rze(r.schedule.cron) : "Not scheduled";
}
i(I0e, "customerEvalListScheduleLabel");
function Xnn(r) {
  return !r.defaultPrevented && r.button === 0 && !r.metaKey && !r.altKey && !r.ctrlKey && !r.shiftKey && r.currentTarget.target !== "_blank";
}
i(Xnn, "shouldHandleLocalLinkClick");
function Jq(r) {
  const e = k$e(7),
    {
      children: a,
      cellClassName: s,
      cellStyle: l,
      title: u
    } = r;
  let p;
  e[0] !== s || e[1] !== l ? (p = Ne({
    rootClass: "ui-automations-list-table__cell",
    stylexStyles: [UKt(), l],
    className: `automations-list-table__cell ${s}`
  }), e[0] = s, e[1] = l, e[2] = p) : p = e[2];
  let m;
  return e[3] !== a || e[4] !== p.className || e[5] !== u ? (m = Ou("div", {
    className: p.className,
    title: u,
    children: a
  }), e[3] = a, e[4] = p.className, e[5] = u, e[6] = m) : m = e[6], m;
}
i(Jq, "ListCell");
function zni(r) {
  const e = k$e(4),
    {
      item: a
    } = r,
    s = a.schedule.enabled ? "Active" : "Inactive";
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Ne({
    rootClass: "ui-automations-list-table__status",
    stylexStyles: WKt(),
    className: "automations-list-table__status"
  }), e[0] = l) : l = e[0];
  const u = l.className;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
    rootClass: "ui-automations-list-table__status-label",
    stylexStyles: HKt(),
    className: "automations-list-table__status-label"
  }), e[1] = p) : p = e[1];
  let m;
  return e[2] !== s ? (m = Ou("div", {
    className: u,
    children: Ou("span", {
      className: p.className,
      children: s
    })
  }), e[2] = s, e[3] = m) : m = e[3], m;
}
i(zni, "CustomerEvalScheduleStatus");
function Bni(r) {
  const e = k$e(12),
    {
      href: a,
      label: s,
      onNavigate: l,
      children: u
    } = r;
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
    rootClass: "ui-automations-list-table__row-link",
    stylexStyles: pFe(),
    className: "automations-list-table__row-link"
  }), e[0] = p) : p = e[0];
  const m = p.className;
  if (a !== void 0) {
    let g;
    e[1] !== l ? (g = i(k => {
      l === void 0 || !Xnn(k) || (k.preventDefault(), l());
    }, "t2"), e[1] = l, e[2] = g) : g = e[2];
    let _;
    return e[3] !== u || e[4] !== a || e[5] !== s || e[6] !== g ? (_ = Ou("a", {
      "aria-label": s,
      className: m,
      "data-automations-list-row-link": "",
      href: a,
      onClick: g,
      children: u
    }), e[3] = u, e[4] = a, e[5] = s, e[6] = g, e[7] = _) : _ = e[7], _;
  }
  let b;
  return e[8] !== u || e[9] !== s || e[10] !== l ? (b = Ou("button", {
    "aria-label": s,
    className: m,
    "data-automations-list-row-link": "",
    onClick: l,
    type: "button",
    children: u
  }), e[8] = u, e[9] = s, e[10] = l, e[11] = b) : b = e[11], b;
}
i(Bni, "RowLink");
function Ynn(r) {
  const e = k$e(68),
    {
      items: a,
      isLoading: s,
      searchQuery: l,
      emptyTitle: u,
      emptyMessage: p,
      emptyCreateHref: m,
      emptyCreateLabel: b,
      onCreate: g,
      onSelectItem: _,
      getItemHref: k,
      renderRowActions: x
    } = r,
    C = s === void 0 ? !1 : s,
    E = l === void 0 ? "" : l,
    A = u === void 0 ? "No Evals Yet" : u,
    $ = p === void 0 ? "Create an eval to judge automation runs." : p,
    I = b === void 0 ? "New Eval" : b;
  let R;
  if (e[0] !== a || e[1] !== E) {
    let ge;
    e[3] !== E ? (ge = i(we => Oni(we, E.trim()), "t7"), e[3] = E, e[4] = ge) : ge = e[4], R = a.filter(ge), e[0] = a, e[1] = E, e[2] = R;
  } else R = e[2];
  const M = R,
    P = !C && M.length === 0;
  let j;
  e[5] !== P || e[6] !== a.length || e[7] !== E ? (j = P && a.length > 0 && E.trim() !== "", e[5] = P, e[6] = a.length, e[7] = E, e[8] = j) : j = e[8];
  const L = j;
  if (P) {
    let ge;
    e[9] === Symbol.for("react.memo_cache_sentinel") ? (ge = Ne({
      rootClass: "ui-automations-list-table__empty-button",
      stylexStyles: uFe(),
      className: "automations-list-table__empty-button"
    }), e[9] = ge) : ge = e[9];
    const we = ge.className;
    let Ce;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (Ce = Ne({
      rootClass: "ui-automations-list-table__empty",
      stylexStyles: VKt(),
      className: "automations-list-table__empty"
    }), e[10] = Ce) : Ce = e[10];
    const Ae = Ce.className;
    let Se;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (Se = Ne({
      rootClass: "ui-automations-list-table__empty-title",
      stylexStyles: KKt(),
      className: "automations-list-table__empty-title"
    }), e[11] = Se) : Se = e[11];
    const je = L ? "No Results Found" : A;
    let He;
    e[12] !== Se.className || e[13] !== je ? (He = Ou("div", {
      className: Se.className,
      children: je
    }), e[12] = Se.className, e[13] = je, e[14] = He) : He = e[14];
    let Ue;
    e[15] !== we || e[16] !== m || e[17] !== I || e[18] !== $ || e[19] !== L || e[20] !== g ? (Ue = L ? null : hY(evi, {
      children: [Ou("div", {
        className: Ne({
          rootClass: "ui-automations-list-table__empty-description",
          stylexStyles: ZKt(),
          className: "automations-list-table__empty-description"
        }).className,
        children: $
      }), m !== void 0 ? Ou($a, {
        className: we,
        nativeButton: !1,
        render: Ou("a", {
          href: m,
          onClick: ut => {
            g !== void 0 && Xnn(ut) && (ut.preventDefault(), g());
          }
        }),
        rounded: !0,
        size: "md",
        variant: "outline",
        children: I
      }) : g !== void 0 ? Ou($a, {
        className: we,
        onClick: g,
        rounded: !0,
        size: "md",
        variant: "outline",
        children: I
      }) : null]
    }), e[15] = we, e[16] = m, e[17] = I, e[18] = $, e[19] = L, e[20] = g, e[21] = Ue) : Ue = e[21];
    let et;
    return e[22] !== He || e[23] !== Ue || e[24] !== Ce.className ? (et = hY("div", {
      className: Ae,
      children: [He, Ue]
    }), e[22] = He, e[23] = Ue, e[24] = Ce.className, e[25] = et) : et = e[25], et;
  }
  let z;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (z = Ne({
    rootClass: "ui-automations-list",
    stylexStyles: BKt(),
    className: "automations-list"
  }), e[26] = z) : z = e[26];
  const B = z.className;
  let F;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (F = Ne({
    rootClass: "ui-automations-list-table",
    stylexStyles: iFe(),
    className: "automations-list-table"
  }), e[27] = F) : F = e[27];
  const q = F.className;
  let H;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (H = Ne({
    rootClass: "ui-automations-list-table__header-row",
    stylexStyles: XKt(),
    className: "automations-list-table__header-row"
  }), e[28] = H) : H = e[28];
  const Z = H.className;
  let V;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (V = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), aFe()],
    className: "automations-list-table__header automations-list-table__cell--name"
  }), e[29] = V) : V = e[29];
  let K;
  e[30] !== V.className ? (K = Ou("div", {
    className: V.className,
    children: "Name"
  }), e[30] = V.className, e[31] = K) : K = e[31];
  let X;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (X = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), tee()],
    className: "automations-list-table__header automations-list-table__cell--author"
  }), e[32] = X) : X = e[32];
  let J;
  e[33] !== X.className ? (J = Ou("div", {
    className: X.className,
    children: "Target"
  }), e[33] = X.className, e[34] = J) : J = e[34];
  let te;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (te = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), ree()],
    className: "automations-list-table__header automations-list-table__cell--tools"
  }), e[35] = te) : te = e[35];
  let ne;
  e[36] !== te.className ? (ne = Ou("div", {
    className: te.className,
    children: "Schedule"
  }), e[36] = te.className, e[37] = ne) : ne = e[37];
  let ie;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (ie = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), nee()],
    className: "automations-list-table__header automations-list-table__cell--status"
  }), e[38] = ie) : ie = e[38];
  let W;
  e[39] !== ie.className ? (W = Ou("div", {
    className: ie.className,
    children: "Status"
  }), e[39] = ie.className, e[40] = W) : W = e[40];
  let oe;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (oe = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), eee()],
    className: "automations-list-table__header automations-list-table__cell--actions"
  }), e[41] = oe) : oe = e[41];
  let le;
  e[42] !== oe.className ? (le = Ou("div", {
    className: oe.className
  }), e[42] = oe.className, e[43] = le) : le = e[43];
  let Q;
  e[44] !== H.className || e[45] !== K || e[46] !== J || e[47] !== ne || e[48] !== W || e[49] !== le ? (Q = hY("div", {
    className: Z,
    children: [K, J, ne, W, le]
  }), e[44] = H.className, e[45] = K, e[46] = J, e[47] = ne, e[48] = W, e[49] = le, e[50] = Q) : Q = e[50];
  let ce;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (ce = Ne({
    rootClass: "ui-automations-list-table__rows",
    stylexStyles: mFe(),
    className: "automations-list-table__rows"
  }), e[51] = ce) : ce = e[51];
  let de;
  e[52] !== k || e[53] !== C || e[54] !== _ || e[55] !== x || e[56] !== M ? (de = C ? Ou("div", {
    className: Wr(Ne({
      rootClass: "ui-automations-list-table__row",
      stylexStyles: f1e(),
      className: "automations-list-table__row"
    }).className, "ui--default-marker"),
    "data-automations-list-row": "",
    children: Ou(Jq, {
      cellClassName: "automations-list-table__cell--name automations-list-table__cell--primary",
      cellStyle: [aFe(), sFe()],
      children: Ou(xo, {
        color: "tertiary",
        size: "md",
        children: "Loading evals"
      })
    })
  }) : M.map(ge => {
    const we = k?.(ge.id),
      Ce = x?.(ge) ?? (_ !== void 0 ? [{
        label: "Open",
        onSelect: i(() => _(ge.id), "onSelect")
      }] : []);
    return hY("div", {
      className: Wr(Ne({
        rootClass: "ui-automations-list-table__row",
        stylexStyles: [f1e(), JKt()],
        className: "automations-list-table__row automations-list-table__row--linked"
      }).className, "ui--default-marker"),
      "data-automations-list-row": "",
      children: [Ou("div", {
        className: Ne({
          rootClass: "ui-automations-list-table__row-divider",
          stylexStyles: dFe(),
          className: "automations-list-table__row-divider"
        }).className,
        "data-automations-list-row-divider": ""
      }), hY(Bni, {
        href: we,
        label: `Open eval ${ge.name || "Untitled"}`,
        onNavigate: _ !== void 0 ? () => _(ge.id) : void 0,
        children: [Ou(Jq, {
          cellClassName: "automations-list-table__cell--name automations-list-table__cell--primary",
          cellStyle: [aFe(), sFe()],
          children: Ou("span", {
            className: Ne({
              rootClass: "ui-automations-list-table__name-text",
              stylexStyles: YKt(),
              className: "automations-list-table__name-text"
            }).className,
            children: ge.name || "Untitled"
          })
        }), Ou(Jq, {
          cellClassName: "automations-list-table__cell--author",
          cellStyle: tee(),
          title: ge.targetLabel,
          children: Ou("span", {
            className: Ne({
              rootClass: "ui-automations-list-table__truncate",
              stylexStyles: hFe(),
              className: "automations-list-table__truncate"
            }).className,
            children: ge.targetLabel ?? ""
          })
        }), Ou(Jq, {
          cellClassName: "automations-list-table__cell--tools",
          cellStyle: ree(),
          title: ge.schedule.enabled ? `${I0e(ge)} (${ge.schedule.cron} UTC)` : I0e(ge),
          children: Ou("span", {
            className: Ne({
              rootClass: "ui-automations-list-table__truncate",
              stylexStyles: hFe(),
              className: "automations-list-table__truncate"
            }).className,
            children: I0e(ge)
          })
        })]
      }), Ou(Jq, {
        cellClassName: "automations-list-table__cell--status",
        cellStyle: nee(),
        children: Ou(zni, {
          item: ge
        })
      }), Ou(Jq, {
        cellClassName: "automations-list-table__cell--actions automations-list-table__cell--right",
        cellStyle: [eee(), cFe()],
        children: Ce.length > 0 ? Ou("span", {
          className: Ne({
            rootClass: "ui-automations-list-table__actions",
            stylexStyles: qKt(),
            className: "automations-list-table__actions"
          }).className,
          children: Ou(s1e, {
            items: Ce
          })
        }) : null
      })]
    }, ge.id);
  }), e[52] = k, e[53] = C, e[54] = _, e[55] = x, e[56] = M, e[57] = de) : de = e[57];
  let pe;
  e[58] !== ce.className || e[59] !== de ? (pe = Ou("div", {
    className: ce.className,
    children: de
  }), e[58] = ce.className, e[59] = de, e[60] = pe) : pe = e[60];
  let ye;
  e[61] !== F.className || e[62] !== Q || e[63] !== pe ? (ye = hY("div", {
    className: q,
    children: [Q, pe]
  }), e[61] = F.className, e[62] = Q, e[63] = pe, e[64] = ye) : ye = e[64];
  let ue;
  return e[65] !== ye || e[66] !== z.className ? (ue = Ou("div", {
    className: B,
    children: ye
  }), e[65] = ye, e[66] = z.className, e[67] = ue) : ue = e[67], ue;
}
i(Ynn, "CustomerEvalsList"), Li();
var N0e = {
  bodyList: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-v9sppr",
    $$css: !0
  },
  toolbarSection: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1oot3zn",
    $$css: !0
  },
  toolbar: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-1oot3zn",
    kE3dHu: "ui-yab65l",
    kpe85a: "ui-1yxiud8",
    $$css: !0
  },
  filterTabs: {
    k1xSpc: "ui-78zum5",
    kwnvtZ: "ui-1a02dak",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-5cdhqx",
    $$css: !0
  },
  toolbarActions: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-ehausa",
    $$css: !0
  }
};
function qni(r) {
  const e = tvi(47),
    {
      overview: a,
      tabs: s,
      searchQuery: l,
      onSearchQueryChange: u,
      onSearchSubmit: p,
      searchLeading: m,
      searchPlaceholder: b,
      toolbarActions: g,
      errorMessage: _,
      items: k,
      isLoading: x,
      emptyTitle: C,
      emptyMessage: E,
      emptyCreateHref: A,
      emptyCreateLabel: $,
      onCreate: I,
      onSelectItem: R,
      getItemHref: M,
      renderRowActions: P
    } = r,
    j = b === void 0 ? "Search..." : b,
    L = C === void 0 ? "No Evals Yet" : C,
    z = E === void 0 ? "Create an eval to judge automation runs." : E,
    B = $ === void 0 ? "New Eval" : $;
  let F;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (F = Ne({
    rootClass: "ui-customer-evals-tabbed-list",
    stylexStyles: N0e.bodyList,
    className: "customer-evals-tabbed-list"
  }), e[0] = F) : F = e[0];
  const q = F.className;
  let H;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (H = Ne({
    rootClass: "ui-customer-evals-tabbed-list__toolbar-section",
    stylexStyles: N0e.toolbarSection,
    className: "customer-evals-tabbed-list__toolbar-section"
  }), e[1] = H) : H = e[1];
  const Z = H.className;
  let V;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (V = Ne({
    rootClass: "ui-customer-evals-tabbed-list__toolbar",
    stylexStyles: N0e.toolbar,
    className: "customer-evals-tabbed-list__toolbar"
  }), e[2] = V) : V = e[2];
  const K = V.className;
  let X;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (X = Ne({
    rootClass: "ui-customer-evals-tabbed-list__filter-tabs",
    stylexStyles: N0e.filterTabs,
    className: "customer-evals-tabbed-list__filter-tabs"
  }), e[3] = X) : X = e[3];
  const J = X.className,
    te = s.value,
    ne = s.onChange,
    ie = s.ariaLabel ?? "Automation filters";
  let W;
  e[4] !== s.options ? (W = s.options.map(Uni), e[4] = s.options, e[5] = W) : W = e[5];
  let oe;
  e[6] !== ie || e[7] !== W ? (oe = rB(n6.List, {
    "aria-label": ie,
    wrap: !0,
    children: W
  }), e[6] = ie, e[7] = W, e[8] = oe) : oe = e[8];
  let le;
  e[9] !== oe || e[10] !== s.onChange || e[11] !== s.value ? (le = rB("div", {
    className: J,
    children: rB(n6.Root, {
      value: te,
      onValueChange: ne,
      size: "lg",
      children: oe
    })
  }), e[9] = oe, e[10] = s.onChange, e[11] = s.value, e[12] = le) : le = e[12];
  let Q;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (Q = Ne({
    rootClass: "ui-customer-evals-tabbed-list__toolbar-actions",
    stylexStyles: N0e.toolbarActions,
    className: "customer-evals-tabbed-list__toolbar-actions"
  }), e[13] = Q) : Q = e[13];
  let ce;
  e[14] !== u || e[15] !== p || e[16] !== j || e[17] !== l ? (ce = rB(bFe, {
    expandable: !1,
    onSearchChange: u,
    onSearchSubmit: p,
    placeholder: j,
    searchQuery: l
  }), e[14] = u, e[15] = p, e[16] = j, e[17] = l, e[18] = ce) : ce = e[18];
  let de;
  e[19] !== m || e[20] !== ce || e[21] !== g ? (de = x$e("div", {
    className: Q.className,
    children: [m, ce, g]
  }), e[19] = m, e[20] = ce, e[21] = g, e[22] = de) : de = e[22];
  let pe;
  e[23] !== le || e[24] !== de ? (pe = x$e("div", {
    className: K,
    children: [le, de]
  }), e[23] = le, e[24] = de, e[25] = pe) : pe = e[25];
  let ye;
  e[26] !== A || e[27] !== B || e[28] !== z || e[29] !== L || e[30] !== M || e[31] !== x || e[32] !== k || e[33] !== I || e[34] !== R || e[35] !== P || e[36] !== l ? (ye = rB(Ynn, {
    emptyCreateHref: A,
    emptyCreateLabel: B,
    emptyMessage: z,
    emptyTitle: L,
    getItemHref: M,
    isLoading: x,
    items: k,
    onCreate: I,
    onSelectItem: R,
    renderRowActions: P,
    searchQuery: l
  }), e[26] = A, e[27] = B, e[28] = z, e[29] = L, e[30] = M, e[31] = x, e[32] = k, e[33] = I, e[34] = R, e[35] = P, e[36] = l, e[37] = ye) : ye = e[37];
  let ue;
  e[38] !== _ ? (ue = _ != null ? rB(xo, {
    color: "red",
    size: "sm",
    children: _
  }) : null, e[38] = _, e[39] = ue) : ue = e[39];
  let ge;
  e[40] !== pe || e[41] !== ye || e[42] !== ue ? (ge = x$e("div", {
    className: Z,
    children: [pe, ye, ue]
  }), e[40] = pe, e[41] = ye, e[42] = ue, e[43] = ge) : ge = e[43];
  let we;
  return e[44] !== a || e[45] !== ge ? (we = x$e("div", {
    className: q,
    children: [a, ge]
  }), e[44] = a, e[45] = ge, e[46] = we) : we = e[46], we;
}
i(qni, "CustomerEvalsTabbedList");
function Uni(r) {
  return rB(n6.Item, {
    secondaryLabel: r.secondaryLabel,
    value: r.value,
    children: r.label
  }, r.value);
}
i(Uni, "_temp"), aIe(), oIe(), sIe(), yB(), Aa(), Li();
var dDi = {
  base: {
    kmuXW: "ui-2lah0s",
    $$css: !0
  }
};
function Gee() {
  return dDi.base;
}
i(Gee, "automationsShrink0StyleForProps");
var pDi = {
  backgroundColor: "var(--cursor-bg-elevated, var(--bg-elevated))",
  color: "var(--cursor-text-primary, var(--text-primary))",
  padding: "6px 8px",
  borderRadius: "8px",
  fontSize: "12px",
  opacity: 1,
  boxShadow: "var(--cursor-box-shadow-base)"
};
function R0e(r) {
  const e = nvi(17),
    {
      status: a,
      variant: s
    } = r,
    l = s === void 0 ? "circle" : s;
  switch (a) {
    case "success":
      {
        const u = l === "plain" ? "check" : "check-circle";
        let p;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
          rootClass: "ui-automations-shrink-0",
          stylexStyles: Gee(),
          className: "automations-shrink-0"
        }), e[0] = p) : p = e[0];
        let m;
        return e[1] !== u || e[2] !== p.className ? (m = ame(Mn, {
          name: u,
          size: "base",
          color: "green",
          className: p.className
        }), e[1] = u, e[2] = p.className, e[3] = m) : m = e[3], m;
      }
    case "error":
      {
        const u = l === "plain" ? "x" : "exclamation-circle";
        let p;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
          rootClass: "ui-automations-shrink-0",
          stylexStyles: Gee(),
          className: "automations-shrink-0"
        }), e[4] = p) : p = e[4];
        let m;
        return e[5] !== u || e[6] !== p.className ? (m = ame(Mn, {
          name: u,
          size: "base",
          color: "red",
          className: p.className
        }), e[5] = u, e[6] = p.className, e[7] = m) : m = e[7], m;
      }
    case "pending":
      {
        let u;
        e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
          rootClass: "ui-automations-shrink-0",
          stylexStyles: Gee(),
          className: "automations-shrink-0"
        }), e[8] = u) : u = e[8];
        let p;
        return e[9] !== u.className ? (p = ame(Mn, {
          name: "clock",
          size: "base",
          color: "yellow",
          className: u.className
        }), e[9] = u.className, e[10] = p) : p = e[10], p;
      }
    case "skipped":
      {
        let u;
        e[11] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
          rootClass: "ui-automations-shrink-0",
          stylexStyles: Gee(),
          className: "automations-shrink-0"
        }), e[11] = u) : u = e[11];
        let p;
        return e[12] !== u.className ? (p = ame(Mn, {
          name: "chevrons-right-dotted-left",
          size: "base",
          color: "tertiary",
          className: u.className
        }), e[12] = u.className, e[13] = p) : p = e[13], p;
      }
    default:
      {
        let u;
        e[14] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
          rootClass: "ui-automations-shrink-0",
          stylexStyles: Gee(),
          className: "automations-shrink-0"
        }), e[14] = u) : u = e[14];
        let p;
        return e[15] !== u.className ? (p = ame(Mn, {
          name: "clock",
          size: "base",
          color: "tertiary",
          className: u.className
        }), e[15] = u.className, e[16] = p) : p = e[16], p;
      }
  }
}
i(R0e, "ActionStatusIcon"), jY(), yB(), Aa(), Li();
var mDi = new Set(["github", "gitlab", "bitbucket", "origin"]);
function Gni(r) {
  return wYt(r);
}
i(Gni, "isGitTrigger");
function Wni({
  triggers: r,
  workflowGitRepo: e,
  workflowMultiRepos: a = [],
  environment: s,
  hasUnresolvedEnvironmentSelection: l = !1,
  repoUrlToScmProvider: u,
  originRequestReviewersEnabled: p = !1
}) {
  const m = new Set();
  let b = !1,
    g = l;
  for (const R of r) {
    if (!Gni(R)) continue;
    g = !0;
    const M = Ltn(R);
    if (M.length === 0) {
      R.scmProviderHint !== void 0 ? m.add(R.scmProviderHint) : b = !0;
      continue;
    }
    for (const P of M) {
      const j = rze(P, u) ?? ftn(P) ?? R.scmProviderHint;
      j !== void 0 ? m.add(j) : b = !0;
    }
  }
  if (e !== void 0) {
    g = !0;
    const R = b0e(e, u);
    R === void 0 ? b = !0 : m.add(R);
  }
  for (const R of a) {
    g = !0;
    const M = b0e(R, u);
    M === void 0 ? b = !0 : m.add(M);
  }
  const _ = Wq(s);
  _.length > 0 && (g = !0);
  for (const R of _) {
    const M = wee(R),
      j = rze(M, u) ?? b0e(R, u);
    j === void 0 ? b = !0 : m.add(j);
  }
  const k = [...m],
    x = !b && k.length === 1 ? k[0] : void 0,
    C = b || k.length !== 1,
    E = !b && k.length > 0 && k.every(R => mDi.has(R)),
    A = x === "github" || x === "origin",
    $ = x === "github" || x === "origin" && p,
    I = k.length === 0 && !b && !l;
  return {
    providers: k,
    primaryProvider: x,
    isAmbiguous: C,
    hasRepositoryContext: g,
    requestLabel: x === "gitlab" ? "Merge Request" : x === void 0 ? "Pull or Merge Request" : "Pull Request",
    supportsComment: E,
    supportsApproval: A,
    supportsReviewers: $,
    needsRepositorySelection: I
  };
}
i(Wni, "getWorkflowScmContext"), Aa(), Li();
var Hni = {
  base: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  },
  disabledLabel: {
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function Jnn(r) {
  return [Hni.base, r?.disabled === !0 && Hni.disabledLabel];
}
i(Jnn, "automationsMcpSubmenuTruncateStyleForProps");
var fDi = "User MCP servers are unavailable when the automation runs as a service account",
  hDi = new Intl.Collator(void 0, {
    sensitivity: "base"
  });
function Qnn(r) {
  return [...r].sort((e, a) => hDi.compare(e.name, a.name));
}
i(Qnn, "sortMcpServersByName");
function ern(r) {
  const e = rvi(41),
    {
      availableServers: a,
      isLoading: s,
      onAddServer: l,
      onNewConnection: u,
      addedServers: p,
      userServersDisabled: m
    } = r,
    b = m === void 0 ? !1 : m;
  let g;
  e: {
    if (p === void 0 || p.length === 0) {
      let Z;
      e[0] !== a ? (Z = Qnn(a), e[0] = a, e[1] = Z) : Z = e[1], g = Z;
      break e;
    }
    let F, q;
    if (e[2] !== p) {
      F = new Set(), q = new Set();
      for (const Z of p) Z.id !== void 0 && F.add(Z.id), q.add(Z.name);
      e[2] = p, e[3] = F, e[4] = q;
    } else F = e[3], q = e[4];
    let H;
    if (e[5] !== a || e[6] !== F || e[7] !== q) {
      let Z;
      e[9] !== F || e[10] !== q ? (Z = i(V => !F.has(V.id) && !q.has(V.name), "t4"), e[9] = F, e[10] = q, e[11] = Z) : Z = e[11], H = Qnn(a.filter(Z)), e[5] = a, e[6] = F, e[7] = q, e[8] = H;
    } else H = e[8];
    g = H;
  }
  const _ = g;
  let k;
  e[12] !== _ ? (k = _.filter(Zni), e[12] = _, e[13] = k) : k = e[13];
  const x = k;
  let C;
  e[14] !== _ ? (C = _.filter(Vni), e[14] = _, e[15] = C) : C = e[15];
  const E = C,
    A = !s && _.length === 0 && a.length > 0,
    $ = !s && _.length === 0 && a.length === 0;
  let I;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (I = fC(Mn, {
    name: "add",
    size: "sm",
    color: "tertiary"
  }), e[16] = I) : I = e[16];
  let R;
  e[17] !== u ? (R = fC(ln.Item, {
    leading: I,
    onSelect: () => u(),
    children: "New Connection"
  }), e[17] = u, e[18] = R) : R = e[18];
  let M;
  e[19] !== s ? (M = s && fC(ln.LoadingState, {
    children: "Loading servers..."
  }), e[19] = s, e[20] = M) : M = e[20];
  let P;
  e[21] !== s || e[22] !== l || e[23] !== x ? (P = !s && x.length > 0 && fC(ln.Section, {
    title: "Team",
    children: x.map(F => fC(ln.Item, {
      onSelect: () => l(F),
      children: fC("span", {
        className: Ne({
          rootClass: "ui-automations-mcp-submenu__truncate",
          stylexStyles: Jnn(),
          className: "automations-mcp-submenu__truncate"
        }).className,
        children: F.name
      })
    }, F.id))
  }), e[21] = s, e[22] = l, e[23] = x, e[24] = P) : P = e[24];
  let j;
  e[25] !== s || e[26] !== l || e[27] !== E || e[28] !== b ? (j = !s && E.length > 0 && fC(ln.Section, {
    title: "User",
    children: E.map(F => fC(ln.Item, {
      disabled: b,
      tooltip: b ? fDi : void 0,
      tooltipOpenDelay: 200,
      onSelect: () => l(F),
      children: fC("span", {
        className: Ne({
          rootClass: "ui-automations-mcp-submenu__truncate",
          stylexStyles: Jnn({
            disabled: b
          }),
          className: "automations-mcp-submenu__truncate"
        }).className,
        children: F.name
      })
    }, F.id))
  }), e[25] = s, e[26] = l, e[27] = E, e[28] = b, e[29] = j) : j = e[29];
  let L;
  e[30] !== A ? (L = A && fC(ln.EmptyState, {
    children: "All MCP servers added"
  }), e[30] = A, e[31] = L) : L = e[31];
  let z;
  e[32] !== $ ? (z = $ && fC(ln.EmptyState, {
    children: "No MCP servers configured"
  }), e[32] = $, e[33] = z) : z = e[33];
  let B;
  return e[34] !== L || e[35] !== z || e[36] !== R || e[37] !== M || e[38] !== P || e[39] !== j ? (B = avi(ivi, {
    children: [R, M, P, j, L, z]
  }), e[34] = L, e[35] = z, e[36] = R, e[37] = M, e[38] = P, e[39] = j, e[40] = B) : B = e[40], B;
}
i(ern, "McpServerSubmenu");
function Vni(r) {
  return !r.isTeamServer;
}
i(Vni, "_temp2");
function Zni(r) {
  return r.isTeamServer;
}
i(Zni, "_temp"), jY(), yB(), Aa();
function trn(r) {
  const e = ovi(11),
    {
      slug: a,
      className: s
    } = r;
  let l;
  e[0] !== s ? (l = s ?? h0e(), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  switch (a) {
    case "gitPr":
    case "prComment":
    case "requestReviewers":
      {
        let p;
        return e[2] !== u ? (p = ome(Mn, {
          name: "github",
          size: "base",
          className: u
        }), e[2] = u, e[3] = p) : p = e[3], p;
      }
    case "slack":
    case "readSlack":
      {
        let p;
        return e[4] !== u ? (p = ome(nP, {
          className: u
        }), e[4] = u, e[5] = p) : p = e[5], p;
      }
    case "microsoftTeams":
    case "readMicrosoftTeams":
      {
        let p;
        return e[6] !== u ? (p = ome(bB, {
          className: u
        }), e[6] = u, e[7] = p) : p = e[7], p;
      }
    case "mcp":
      {
        let p;
        return e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = ome(Mn, {
          name: "logo-mcp",
          size: QOe,
          className: f0e()
        }), e[8] = p) : p = e[8], p;
      }
    default:
      {
        let p;
        return e[9] !== u ? (p = ome(Mn, {
          name: "server",
          size: "base",
          className: u
        }), e[9] = u, e[10] = p) : p = e[10], p;
      }
  }
}
i(trn, "SuggestionIcon");
var gDi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1oot3zn",
    $$css: !0
  }
};
function Kni() {
  return gDi.base;
}
i(Kni, "automationsActionsStackStyleForProps");
var bDi = {
  base: {
    kzqmXN: "ui-6jxa94",
    kZKoxP: "ui-1v9usgg",
    kmuXW: "ui-2lah0s",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kaIpWk: "ui-120w5o1",
    $$css: !0
  }
};
function Xni() {
  return bDi.base;
}
i(Xni, "automationsPluginIconStyleForProps");
var yDi = {
  base: {
    kzqmXN: "ui-h8yej3",
    kZKoxP: "ui-5yr21d",
    kVIFPx: "ui-19kjcj4",
    $$css: !0
  }
};
function Yni() {
  return yDi.base;
}
i(Yni, "automationsPluginIconImageStyleForProps");
var wDi = {
  base: {
    kWkggS: "ui-1tii2go",
    k44tkh: "ui-1xixsfh",
    kyAemX: "ui-4hg4is",
    ko0y90: "ui-a4qsjk",
    kGzVvX: "ui-1d7984b",
    $$css: !0
  }
};
function Jni() {
  return wDi.base;
}
i(Jni, "automationsTriggerRowSuggestedMcpStyleForProps");
var _Di = {
  base: {
    kLKAdn: "ui-f6zju3",
    kpe85a: "ui-g31tg3",
    kGO01o: "ui-cnij5n",
    kE3dHu: "ui-43mhey",
    kVAEAm: "ui-jptgi7",
    kgeoSG: "ui-18seey7",
    kEoFBp: "ui-1hmns74",
    k96MEf: "ui-1y3wzot",
    k75S9Q: "ui-fwd2i3",
    kLBHJ3: "ui-mha93p",
    kgzTxl: "ui-y80zi5",
    kLkRvE: "ui-rbyuox",
    km8f2m: "ui-kk1bqk",
    $$css: !0
  }
};
function Qq() {
  return _Di.base;
}
i(Qq, "automationsSectionCardRowStyleForProps");
var nrn = {
  base: {
    kWkggS: "ui-f1vpex",
    kaIpWk: "ui-1pkpdue",
    kGVxlE: "ui-cxb6k5",
    $$css: !0
  },
  rows: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    $$css: !0
  },
  suggested: {
    kGVxlE: "ui-1r5sbyo",
    $$css: !0
  }
};
function rrn() {
  return nrn.base;
}
i(rrn, "automationsSectionCardStyleForProps");
function irn() {
  return nrn.rows;
}
i(irn, "automationsSectionCardRowsStyleForProps");
function Qni() {
  return nrn.suggested;
}
i(Qni, "automationsSectionCardSuggestedStyleForProps");
var eri = new Set(["slack", "microsoftTeams", "mcp", "prComment"]);
function arn(r, e, a) {
  return r === "prComment" ? bYt({
    allowApprove: e !== void 0 && a
  }) : C1e(r);
}
i(arn, "createSuggestionActionState");
var vDi = "Requires connection",
  kDi = "Select a repository",
  xDi = "Select a repository or environment above to use this tool";
function Wee(r, e) {
  return r === "gitPr" ? `Open ${e.requestLabel}` : r === "prComment" ? `Comment on ${e.requestLabel}` : A1[r].label;
}
i(Wee, "getSourceControlActionLabel");
function orn(r, e) {
  return r === "gitPr" ? `Allows the agent to open a ${e.requestLabel.toLowerCase()} with its changes` : r === "prComment" ? `Allows the agent to comment on the triggering ${e.requestLabel.toLowerCase()}` : A1[r].description;
}
i(orn, "getSourceControlActionDescription");
function tri(r, e) {
  return r === "github" || r === "gitlab" ? e[r] : !0;
}
i(tri, "isProviderConnected");
function nri(r) {
  return r === "github" || r === "gitlab" ? r : void 0;
}
i(nri, "getSourceControlConnectKind");
function M0e({
  actionType: r,
  hasSlack: e,
  hasMicrosoftTeams: a,
  scmContext: s,
  scmConnections: l
}) {
  switch (A1[r].group) {
    case "slack":
      return e ? null : {
        kind: "auth",
        message: "Slack connection required",
        connectKind: "slack"
      };
    case "microsoftTeams":
      return a ? null : {
        kind: "auth",
        message: "Microsoft Teams connection required",
        connectKind: "microsoftTeams"
      };
    case "sourceControl":
      if ((r === "prComment" || r === "requestReviewers") && s.needsRepositorySelection) return {
        kind: "needsRepository",
        message: xDi
      };
      if (r === "prComment" && !s.supportsComment) return {
        kind: "unsupported",
        message: `${s.requestLabel} comments are not supported by this automation tool`
      };
      if (r === "requestReviewers" && !s.supportsReviewers) return {
        kind: "unsupported",
        message: "Requesting reviewers is not available for this workflow"
      };
      for (const p of s.providers) if (!(p !== "github" && p !== "gitlab") && !tri(p, l)) return {
        kind: "auth",
        message: `${Fq[p]} connection required`,
        connectKind: nri(p)
      };
      return null;
    case "custom":
      return null;
    default:
      return null;
  }
}
i(M0e, "getToolRequirement");
function srn(r) {
  return r?.kind !== "auth" ? null : r.connectKind ?? null;
}
i(srn, "getToolRequirementConnectKind");
function Lze(r) {
  if (r !== null) return Ma("span", {
    className: "ui-15b1poz ui-11wthnw ui-1ja60sm",
    children: r.kind === "auth" ? vDi : r.kind === "needsRepository" ? kDi : "Unavailable"
  });
}
i(Lze, "getToolRequirementLabelSuffix");
function rri(r) {
  switch (r) {
    case "prComment":
      return "comment-discussion";
    case "requestReviewers":
      return "people";
    default:
      return "git-pull-request";
  }
}
i(rri, "getSourceControlActionIconName");