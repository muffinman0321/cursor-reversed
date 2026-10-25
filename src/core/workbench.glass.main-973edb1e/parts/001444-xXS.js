function xXS(t) {
  const e = rTn(11),
    {
      copyLink: n,
      tint: i
    } = t,
    [r, s] = sTn(!1),
    o = Jhe(null),
    a = Jhe(!0);
  let l, c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => (a.current = !0, () => {
    a.current = !1, o.current !== null && (clearTimeout(o.current), o.current = null);
  }), c = [], e[0] = l, e[1] = c) : (l = e[0], c = e[1]), $zr(l, c);
  let u;
  e[2] !== n ? (u = k => {
    k.stopPropagation(), (async () => {
      try {
        if (await n.onCopy(), !a.current) return;
        s(!0), o.current !== null && clearTimeout(o.current), o.current = setTimeout(() => {
          o.current = null, s(!1);
        }, 1500);
      } catch {
        if (!a.current) return;
        s(!1);
      }
    })();
  }, e[2] = n, e[3] = u) : u = e[3];
  const d = u,
    h = RXS,
    p = AXS;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(zYS()), e[4] = f) : f = e[4];
  const g = f,
    _ = n.ariaLabel ?? "Copy link",
    b = r || void 0,
    y = i || void 0;
  let S;
  return e[5] !== r || e[6] !== d || e[7] !== _ || e[8] !== b || e[9] !== y ? (S = CE("div", {
    className: g.className,
    style: g.style,
    "data-no-drag": !0,
    onPointerDown: h,
    onMouseDown: p,
    children: CE(s2e, {
      "aria-label": _,
      "data-copy-confirmed": b,
      "data-tint": y,
      icon: "link",
      onClick: d,
      pressed: r,
      pressedIcon: "check",
      rounded: !0,
      size: "sm",
      variant: "text",
      tabIndex: -1
    })
  }), e[5] = r, e[6] = d, e[7] = _, e[8] = b, e[9] = y, e[10] = S) : S = e[10], S;
}
function AXS(t) {
  t.preventDefault();
}
function RXS(t) {
  t.stopPropagation();
}
function l5a({
  tab: t,
  groupId: e,
  label: n,
  icon: i,
  IconRenderer: r,
  isActive: s,
  isTabStop: o = s,
  canClose: a,
  hasTabsToRight: l,
  actions: c,
  presentation: u,
  selectionEmphasis: d = "strong",
  tabWidth: h = "equal",
  stylexStyles: p,
  stable: f,
  showLabel: g,
  isFirstWithoutStable: _,
  reorder: b,
  controlsPanel: y = !0,
  ref: S,
  onClick: k,
  onKeyDown: w,
  onMouseEnter: T,
  onMouseLeave: I,
  onPointerDown: A,
  ...P
}) {
  const M = iTn(),
    [N, O] = sTn(!1),
    U = u?.readOnly === !0,
    j = u?.labelEdit,
    $ = u?.copyLink,
    {
      isEditing: H,
      draftValue: W,
      setDraftValue: z,
      widthPx: K,
      inputRef: G,
      measureRef: Y,
      idleLabelRef: Q,
      handleKeyDown: X,
      handleBlur: ee,
      handleInputPointerDown: te,
      handleContextMenuOpenChange: ie,
      handleRenameSelect: re,
      showRenameItem: se
    } = EXS(j, f),
    oe = !f && !H && !b && !!$,
    le = !f && !H && !b && a,
    ce = oTn(() => new nG({
      tabId: t.id,
      groupId: e,
      kind: t.kind,
      props: t.props
    }), [t.id, e, t.kind, t.props]),
    ae = typeof n == "string" ? n : t.label ?? "",
    de = `${ae}${t.labelSecondary ?? ""}`,
    ue = rHt(ae),
    pe = Jhe(!1),
    me = Jhe(null),
    fe = tU(() => {
      if (s || u?.onActivate?.(), c.activate(t.id), u?.focusOnActivation) {
        const gn = c.getFocusTarget(t.id);
        gn && c.focusWhenReady(gn);
      }
    }, [c, s, u?.focusOnActivation, u?.onActivate, t.id]),
    [be, ge] = sTn(null),
    _e = tU(gn => {
      pe.current = !0, O(!1);
      const Tn = dXS(gn);
      ge(Tn), gXS(ce, Tn.width), c.announceDragStart(de);
    }, [c, ce, de]),
    Ee = tU(gn => {
      ge(null), be !== null && Math.hypot(gn.clientX - be.clientX, gn.clientY - be.clientY) < oFp && fe();
    }, [fe, be]),
    {
      ref: ye,
      isDragging: Te
    } = JWe({
      id: `tab-${t.id}`,
      data: ce,
      hideNativeDragImage: !0,
      onDragStart: _e,
      onDragEnd: Ee,
      disabled: f || U || H || t.pinned === !0
    }),
    Ce = H6([ye, me, S]),
    De = tU(gn => {
      gn.button === 0 && (u?.focusOnActivation && (f || H) && gn.preventDefault(), pe.current = !1);
    }, [H, u?.focusOnActivation, f]),
    Re = tU(gn => {
      if (!(gn.button !== 0 || H)) {
        if (pe.current) {
          pe.current = !1;
          return;
        }
        fe();
      }
    }, [fe, H]),
    Me = tU(() => O(!0), []),
    Fe = tU(() => O(!1), []),
    we = tU(gn => {
      const Tn = me.current?.closest("[role='tablist']") ?? null,
        In = !!(me.current && document.activeElement && me.current.contains(document.activeElement));
      u?.onCloseIntent?.({
        action: "close",
        source: gn
      }), u?.onClose ? u.onClose() : c.close(t.id), In && DXS(Tn);
    }, [c, u, t.id]),
    $e = tU(gn => {
      if (!(H || gn.target !== gn.currentTarget)) {
        if (gn.key === "Delete") {
          if (!a || f) return;
          gn.preventDefault(), we("keyboard_shortcut");
          return;
        }
        gn.key !== "Enter" && gn.key !== " " || (gn.preventDefault(), fe());
      }
    }, [fe, a, we, H, f]),
    Le = tU(gn => {
      gn.stopPropagation(), we("close_button");
    }, [we]),
    qe = tU(gn => {
      gn.stopPropagation();
    }, []),
    Ue = tU(gn => {
      gn.button === 1 && a && !f && !H && (gn.preventDefault(), gn.stopPropagation(), we("middle_click"));
    }, [a, we, H, f]),
    Pe = tU(() => we("context_menu"), [we]),
    Oe = tU(() => {
      u?.onCloseIntent?.({
        action: "close_others",
        source: "context_menu"
      }), c.closeOthers(t.id);
    }, [c, u, t.id]),
    Je = tU(() => {
      u?.onCloseIntent?.({
        action: "close_to_right",
        source: "context_menu"
      }), c.closeToRight(t.id);
    }, [c, u, t.id]),
    it = tU(() => {
      u?.onCloseIntent?.({
        action: "close_all",
        source: "context_menu"
      }), c.closeAll(t.id);
    }, [c, u, t.id]),
    rt = u?.contextMenuItems,
    Ke = oTn(() => {
      const gn = [];
      if (!rt || rt.length === 0) return gn;
      let Tn = [];
      for (const In of rt) {
        if (In.kind === "separator") {
          Tn.length > 0 && (gn.push(Tn), Tn = []);
          continue;
        }
        Tn.push(In);
      }
      return Tn.length > 0 && gn.push(Tn), gn;
    }, [rt]),
    nt = tU(gn => {
      if (j?.mode === "idle") {
        gn.preventDefault(), j.onRequestEdit();
        return;
      }
      u?.onDoubleClick?.();
    }, [j, u?.onDoubleClick]),
    ze = yr({
      rootClass: "ui-tab-system-tab",
      stylexStyles: [U5p(M, d, h), b && OYS(), p]
    }),
    ct = yr({
      rootClass: "ui-tab-system-tab__content",
      stylexStyles: j5p()
    }),
    ht = $5p(M, u?.iconTint),
    xe = yn(FYS(M)),
    lt = yn($YS()),
    He = yn(HYS()),
    Ne = yn(WYS()),
    tt = yn(H5p()),
    ot = yn(BYS(), iHt()),
    gt = yn(UYS()),
    pt = yn(jYS()),
    mt = yn(GYS()),
    bt = yn(qYS()),
    It = u?.leadingIcon != null ? u.leadingIcon : r ? CE(r, {
      iconUrl: t.iconUrl,
      isActive: s,
      label: de,
      stable: f,
      tab: t
    }) : null,
    Et = It !== null && M === "editor-panel" ? CE("span", {
      className: xe.className,
      style: xe.style,
      children: It
    }) : It,
    Tt = u?.hideIcon ? null : Et !== null ? Et : i || u?.icon ? CE(nFp, {
      name: u?.icon ?? i,
      color: u?.iconTint,
      rootStyle: ht
    }) : null,
    Gt = HGe(J5p, {
      children: [CE("span", {
        ref: ue,
        className: ot.className,
        style: ot.style,
        children: n
      }), t.labelSecondary ? CE("span", {
        className: gt.className,
        style: gt.style,
        children: t.labelSecondary
      }) : null]
    }),
    jt = {
      "data-active": s || void 0,
      "data-selection-emphasis": d === "strong" ? void 0 : d,
      "data-placeholder-tab": u?.placeholderTab || void 0,
      "data-preview": u?.preview || void 0,
      "data-tint": u?.tint || void 0
    },
    Ft = HGe("div", {
      ...P,
      ...jt,
      ref: Ce,
      id: e5a(e, t.id),
      role: "tab",
      "aria-selected": s,
      "aria-label": de || void 0,
      "aria-controls": s && y ? `tabpanel-${e}-${t.id}` : void 0,
      tabIndex: o && !H ? 0 : -1,
      className: ze.className,
      "data-first-without-stable": _ || void 0,
      "data-dirty": t.dirty || void 0,
      "data-dragging": Te || void 0,
      "data-reorder-placeholder": b?.placeholder,
      "data-hovered": N || void 0,
      "data-label-editing": H || void 0,
      "data-closeable": a || void 0,
      "data-copy-link": $ ? !0 : void 0,
      "data-tab-width": h === "content" ? "content" : void 0,
      style: b?.offset ? {
        ...ze.style,
        transform: `translateX(${b.offset}px)`
      } : ze.style,
      "data-stable": f || void 0,
      "data-stable-expanded": f && g || void 0,
      "data-decoration-status": u?.decorationStatus || void 0,
      onDoubleClick: nt,
      onClick: gn => {
        k?.(gn), gn.defaultPrevented || Re(gn);
      },
      onKeyDown: gn => {
        w?.(gn), gn.defaultPrevented || $e(gn);
      },
      onPointerDown: gn => {
        A?.(gn), De(gn);
      },
      onAuxClick: Ue,
      onMouseEnter: gn => {
        T?.(gn), Me();
      },
      onMouseLeave: gn => {
        I?.(gn), Fe();
      },
      children: [HGe("div", {
        className: ct.className,
        style: ct.style,
        children: [Tt, H ? f ? null : HGe("span", {
          className: lt.className,
          style: lt.style,
          children: [CE("span", {
            ref: Y,
            "aria-hidden": !0,
            className: He.className,
            style: He.style,
            children: W.length > 0 ? `${W}\xA0` : "\xA0\xA0"
          }), CE("input", {
            ref: G,
            "aria-label": "Tab name",
            className: Ne.className,
            maxLength: Math.max(j?.mode === "editing" && j.maxLength !== void 0 ? j.maxLength : cFp, j?.mode === "editing" ? j.initialValue.length : 0),
            onBlur: ee,
            onChange: gn => z(gn.target.value),
            onKeyDown: X,
            onPointerDown: te,
            spellCheck: !1,
            style: {
              ...Ne.style,
              width: K
            },
            type: "text",
            value: W
          })]
        }) : (!f || g) && CE("span", {
          ref: Q,
          className: tt.className,
          style: tt.style,
          children: Gt
        }), !H && u?.suffixIcon ? CE(nFp, {
          name: u.suffixIcon,
          color: "tertiary",
          rootStyle: $5p(M, "tertiary")
        }) : null, H ? null : u?.suffix, !f && !H && u?.decorationLetter && CE("span", {
          className: pt.className,
          style: pt.style,
          "data-decoration-status": u.decorationStatus || void 0,
          "aria-hidden": "true",
          children: u.decorationLetter
        }), CE("span", {
          className: mt.className,
          style: mt.style,
          "data-dirty": t.dirty || void 0,
          "aria-hidden": "true"
        })]
      }), oe && $ ? CE(xXS, {
        copyLink: $,
        tint: u?.tint
      }, JSON.stringify([t.id, $.targetKey])) : null, le && CE("div", {
        className: bt.className,
        style: bt.style,
        "data-no-drag": !0,
        onPointerDown: qe,
        children: CE(co, {
          icon: "x",
          size: "sm",
          rounded: !0,
          variant: "text",
          "data-tint": u?.tint || void 0,
          onClick: Le,
          "aria-label": `Close ${de}`,
          tabIndex: -1
        })
      }), be ? CE(hXS, {
        origin: be,
        appearance: jt,
        selectionEmphasis: d,
        tabWidth: h,
        icon: Tt,
        label: Gt
      }) : null]
    }),
    Wt = H ? void 0 : u?.tooltipContent ?? (u?.tooltipTitle ? () => CE(to, {
      title: u.tooltipTitle
    }) : void 0),
    nn = u?.renderHoverTrigger,
    tn = nn !== void 0 ? nn(Ft, H || be !== null) : Wt !== void 0 ? CE(Cs, {
      content: Wt,
      openDelay: u?.tooltipOpenDelay,
      placement: u?.tooltipPlacement ?? "bottom",
      children: Ft
    }) : Ft;
  return f || U ? tn : HGe(vl, {
    onOpenChange: ie,
    returnFocusOnSelect: !1,
    children: [CE(vl.Trigger, {
      children: tn
    }), HGe(vl.Content, {
      "aria-label": "Tab actions",
      maxHeight: "100dvh",
      children: [se && CE(vl.Section, {
        children: CE(vl.Item, {
          onSelect: re,
          children: "Rename tab"
        })
      }), u?.contextMenuExtra, HGe(vl.Section, {
        children: [!t.pinned && CE(vl.Item, {
          onSelect: Pe,
          disabled: !a || H,
          children: "Close"
        }), CE(vl.Item, {
          onSelect: Oe,
          children: "Close Others"
        }), CE(vl.Item, {
          onSelect: Je,
          disabled: !l,
          children: "Close to the Right"
        }), CE(vl.Item, {
          onSelect: it,
          children: "Close All"
        })]
      }), Ke.map(gn => CE(vl.Section, {
        children: gn.map(Tn => CE(vl.Item, {
          onSelect: Tn.onSelect,
          disabled: Tn.disabled,
          leading: Tn.leading,
          trailing: Tn.trailing,
          children: Tn.label
        }, Tn.id))
      }, gn.map(Tn => Tn.id).join("\0"))), u?.contextMenuTrailing]
    })]
  });
}
function iFp(t) {
  const e = rTn(18),
    {
      stylexStyles: n,
      children: i,
      rightInsetPx: r,
      onScrollableChange: s
    } = t,
    o = iTn(),
    [a, l] = sTn(!1);
  let c;
  e[0] !== a ? (c = {
    isScrollable: a,
    setIsScrollable: l
  }, e[0] = a, e[1] = c) : c = e[1];
  const u = c;
  let d, h;
  e[2] !== a || e[3] !== s ? (d = () => {
    s?.(a);
  }, h = [a, s], e[2] = a, e[3] = s, e[4] = d, e[5] = h) : (d = e[4], h = e[5]), $zr(d, h);
  let p;
  e[6] !== r || e[7] !== n || e[8] !== o ? (p = yr({
    rootClass: "ui-tab-system-bar",
    stylexStyles: [AYS(o), n],
    style: r === void 0 ? void 0 : {
      paddingRight: r
    }
  }), e[6] = r, e[7] = n, e[8] = o, e[9] = p) : p = e[9];
  const f = p,
    g = a || void 0;
  let _;
  e[10] !== f.className || e[11] !== f.style || e[12] !== i || e[13] !== g ? (_ = CE("div", {
    className: f.className,
    "data-tabs-scrollable": g,
    style: f.style,
    children: i
  }), e[10] = f.className, e[11] = f.style, e[12] = i, e[13] = g, e[14] = _) : _ = e[14];
  let b;
  return e[15] !== u || e[16] !== _ ? (b = CE(Hzr.Provider, {
    value: u,
    children: _
  }), e[15] = u, e[16] = _, e[17] = b) : b = e[17], b;
}
function PXS(t) {
  return [...t.querySelectorAll('[role="tab"]')].filter(e => {
    if (e.closest("[hidden], [aria-hidden='true']") || e.getAttribute("aria-disabled") === "true" || e.matches(":disabled")) return !1;
    const n = getComputedStyle(e);
    return n.display !== "none" && n.visibility !== "hidden";
  });
}
function MXS(t, e) {
  if (t.altKey || t.ctrlKey || t.metaKey) return null;
  const n = t.key;
  if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "Home" && n !== "End") return null;
  const i = t.target;
  if (!(i instanceof HTMLElement) || i.getAttribute("role") !== "tab" || !e.contains(i)) return null;
  const r = PXS(e),
    s = r.indexOf(i);
  if (s < 0) return null;
  t.preventDefault();
  const o = r.length - 1,
    a = n === "Home" ? 0 : n === "End" ? o : n === "ArrowRight" ? (s + 1) % r.length : (s + o) % r.length,
    l = r[a];
  return !l || l === i ? null : (l.focus({
    preventScroll: !0
  }), l);
}
function DXS(t) {
  t instanceof HTMLElement && queueMicrotask(() => {
    if (!t.isConnected) return;
    (t.querySelector('[role="tab"][aria-selected="true"]') ?? t.querySelector('[role="tab"]'))?.focus();
  });
}
function c5a({
  manager: t,
  groupId: e,
  selectionEmphasis: n = "strong",
  tabWidth: i = "equal",
  stylexStyles: r,
  ariaLabel: s,
  actions: o,
  children: a,
  onEmptySpaceContextMenu: l,
  externalDrop: c,
  appendDropIndicator: u = !1,
  tabFilter: d,
  scopeActionsToVisibleTabs: h = !1,
  activeSelectionFallbackTabId: p,
  activeSelectionExcludedTabIds: f,
  getTabPresentation: g,
  controlsPanel: _ = !0
}) {
  const b = iTn(),
    y = b === "editor-panel" ? i : "equal",
    S = t.definitions,
    k = tU(ye => t.subscribeAll(Te => {
      aFp.has(Te.type) && "groupId" in Te.payload && Te.payload.groupId === e && ye();
    }), [t, e]),
    w = tU(ye => t.subscribe("activeTabIdChanged", ye), [t]),
    T = tU(() => t.getGroup(e)?.tabs ?? lFp, [t, e]),
    I = tU(() => t.getGroup(e)?.activeTabId ?? null, [t, e]),
    A = tU(() => !!t.getGroup(e)?.availableStableTabsCount, [t, e]),
    P = a5a(k, T),
    M = a5a(w, I),
    N = a5a(k, A),
    O = oTn(() => d ? P.filter(ye => d(ye)) : P, [d, P]),
    U = oTn(() => O.map(ye => ye.id), [O]),
    j = tU(ye => !f?.has(ye.id) && (d?.(ye) ?? !0), [f, d]),
    $ = oTn(() => Symbol("tab-system-tabs"), []),
    H = t.getGroup(e);
  K1i(() => {
    if (H) return () => H.clearActiveSelectionScope($);
  }, [$, H]), K1i(() => {
    if (H) {
      if (p === void 0) {
        H.clearActiveSelectionScope($);
        return;
      }
      H.setActiveSelectionScope($, {
        tabIds: U,
        fallbackTabId: p,
        isTabEligible: j
      });
    }
  }, [p, $, H, j, U]);
  const W = Jhe(null),
    z = Jhe(null),
    K = Jhe(null),
    G = Jhe(null),
    Y = eFp(Hzr);
  K1i(() => {
    const ye = W.current;
    if (!ye) return;
    if (u) {
      G.current ?? (G.current = ye.scrollLeft), ye.scrollLeft = Number.MAX_SAFE_INTEGER;
      return;
    }
    const Te = G.current;
    Te !== null && (G.current = null, ye.scrollLeft = Te);
  }, [u]);
  const {
      announcement: Q,
      announce: X
    } = L5p(),
    {
      ref: ee,
      isDropTarget: te,
      dropIndicatorLeft: ie,
      reorderView: re
    } = SXS({
      manager: t,
      groupId: e,
      variant: b,
      tabWidth: y,
      tabs: P,
      visibleTabs: O,
      visibleTabIds: U,
      viewportRef: z,
      externalDrop: c,
      appendDropIndicator: u,
      announce: X
    });
  Ozr(W);
  const se = H6([W, ee]);
  Lzr({
    containerRef: W,
    onChange: Y?.setIsScrollable,
    viewportRef: z
  }), $zr(() => {
    const ye = W.current;
    if (!ye) return;
    const Te = () => {
      const {
          scrollLeft: De,
          scrollWidth: Re,
          clientWidth: Me
        } = ye,
        Fe = De > u5a,
        we = De < Re - Me - u5a;
      Fe ? ye.dataset.maskStart = "" : delete ye.dataset.maskStart, we ? ye.dataset.maskEnd = "" : delete ye.dataset.maskEnd;
      const $e = K.current;
      $e && (we ? $e.dataset.maskEnd = "" : delete $e.dataset.maskEnd);
    };
    ye.addEventListener("scroll", Te, {
      passive: !0
    });
    const Ce = new ResizeObserver(Te);
    return Ce.observe(ye), z.current && Ce.observe(z.current), () => {
      ye.removeEventListener("scroll", Te), Ce.disconnect();
    };
  }, []);
  const oe = !!o;
  $zr(() => {
    if (!M || !U.includes(M) || t.getGroup(e)?.stableTabs.has(M)) return;
    const Ce = requestAnimationFrame(() => {
      const De = W.current,
        Re = document.getElementById(e5a(e, M));
      !De || !Re || tFp(Re, De, oe ? K.current : null);
    });
    return () => {
      cancelAnimationFrame(Ce);
    };
  }, [M, t, e, U, oe]);
  const le = oTn(() => ({
      activate: ye => {
        t.setActive({
          groupId: e,
          tabId: ye
        });
      },
      getFocusTarget: ye => ye,
      focusWhenReady: ye => t.focusTabWhenReady({
        groupId: e,
        tabId: ye
      }),
      close: ye => t.close({
        groupId: e,
        tabId: ye
      }),
      closeOthers: ye => {
        if (!h) {
          t.closeOthers({
            groupId: e,
            tabId: ye
          });
          return;
        }
        t.closeTabs({
          groupId: e,
          tabIds: pYS(U, ye)
        });
      },
      closeToRight: ye => {
        if (!h) {
          t.closeToRight({
            groupId: e,
            tabId: ye
          });
          return;
        }
        t.closeTabs({
          groupId: e,
          tabIds: mYS(U, ye)
        });
      },
      closeAll: ye => {
        if (!h) {
          t.closeAll(e);
          return;
        }
        t.closeTabs({
          groupId: e,
          tabIds: U
        });
      },
      announceDragStart: ye => X(`Picked up ${ye}`)
    }), [t, e, X, h, U]),
    {
      incomingSlot: ce
    } = re,
    ae = M !== null && (U.includes(M) || H?.stableTabs.has(M)) ? M : U[0],
    de = () => O.map((ye, Te) => {
      const Ce = S[ye.kind],
        De = J6a(ye, S),
        Re = g?.(ye);
      return CE(l5a, {
        reorder: re.tabReorder(ye.id),
        tab: ye,
        groupId: e,
        label: De,
        icon: Ce?.icon,
        IconRenderer: Ce?.iconRenderer,
        isActive: ye.id === M,
        isTabStop: ye.id === ae,
        canClose: ye.closable !== !1 && !ye.pinned && Re?.readOnly !== !0,
        hasTabsToRight: Te < O.length - 1,
        isFirstWithoutStable: !N && Te === 0,
        actions: le,
        presentation: Re,
        selectionEmphasis: n,
        tabWidth: y,
        stylexStyles: r?.tab,
        controlsPanel: _
      }, ye.id);
    }),
    ue = yn(QYS()),
    pe = yr({
      rootClass: "ui-tab-system-tabs__scrollable",
      stylexStyles: [MYS(b), r?.scrollable]
    }),
    me = yr({
      rootClass: "ui-tab-system-tabs__viewport",
      stylexStyles: [DYS(b, y), r?.viewport]
    }),
    fe = yn(NYS()),
    be = yn(LYS()),
    ge = yn(VYS()),
    _e = yn(KYS(y)),
    Ee = b === "editor-panel" ? null : u ? "calc(100% - var(--tab-drop-indicator-width))" : ie;
  return HGe(J5p, {
    children: [HGe("div", {
      ref: se,
      className: pe.className,
      style: pe.style,
      "data-native-scrollbar": "none",
      "data-drop-target": te ? "true" : void 0,
      children: [HGe("div", {
        ref: z,
        className: me.className,
        style: me.style,
        role: "tablist",
        "aria-label": s ?? "Tabs",
        "aria-orientation": "horizontal",
        onKeyDown: ye => {
          const Te = MXS(ye, ye.currentTarget);
          Te && W.current && tFp(Te, W.current, K.current);
        },
        children: [a, CE(zY, {
          placement: "bottom",
          children: de()
        }), ce ? CE("div", {
          className: _e.className,
          "aria-hidden": "true",
          "data-tab-reorder-slot": !0,
          style: {
            ..._e.style,
            width: ce.width,
            transform: `translateX(${ce.offset}px)`
          }
        }) : null, Ee !== null && CE("div", {
          className: ge.className,
          "aria-hidden": "true",
          "data-tab-drop-indicator": !0,
          style: {
            ...ge.style,
            left: Ee
          }
        })]
      }), o && CE("div", {
        ref: K,
        className: fe.className,
        style: fe.style,
        children: o
      }), CE("div", {
        className: be.className,
        style: be.style,
        onContextMenu: l,
        "aria-hidden": "true"
      })]
    }), CE("output", {
      className: ue.className,
      style: ue.style,
      "aria-live": "polite",
      "aria-atomic": "true",
      children: Q
    })]
  });
}
function rFp(t) {
  const e = rTn(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yr({
    rootClass: "ui-tab-system-section",
    stylexStyles: RYS(),
    className: "ui-tab-system-section__leading"
  }), e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = CE("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function sFp(t) {
  const e = rTn(8),
    {
      stylexStyles: n,
      children: i
    } = t,
    r = iTn(),
    o = eFp(Hzr)?.isScrollable ?? !1;
  let a;
  e[0] !== n || e[1] !== r ? (a = yr({
    rootClass: "ui-tab-system-section",
    stylexStyles: [PYS(r), n],
    className: "ui-tab-system-section__trailing"
  }), e[0] = n, e[1] = r, e[2] = a) : a = e[2];
  const l = a,
    c = o || void 0;
  let u;
  return e[3] !== i || e[4] !== l.className || e[5] !== l.style || e[6] !== c ? (u = CE("div", {
    className: l.className,
    style: l.style,
    "data-show-border": c,
    children: i
  }), e[3] = i, e[4] = l.className, e[5] = l.style, e[6] = c, e[7] = u) : u = e[7], u;
}
var u5a,
  oFp,
  aFp,
  lFp,
  Hzr,
  cFp,
  d5a = L({
    "tab-system-bar.js"() {
      "use strict";

      E(), W6(), Za(), N5p(), O5p(), F5p(), Fzr(), OCn(), V1i(), pXS(), i5a(), kXS(), xd(), qjt(), Xwa(), d0t(), Zu(), nL(), tL(), fvi(), wOr(), u5a = 1, oFp = 4, aFp = new Set(["tabPushed", "tabClosed", "tabPropsChanged", "tabMoved", "tabDirtyChanged", "tabLabelChanged", "tabIconUrlChanged", "stableTabRegistered", "stableTabUnregistered"]), lFp = Object.freeze([]), Hzr = wXS(null), cFp = 128;
    }
  });
import { jsx as NXS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as h5a } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as LXS, useContext as uFp, useSyncExternalStore as OXS, useEffect as FXS } from "./react-runtime/react/esm-index-production.js";
function BXS(t) {
  const e = h5a(7),
    {
      manager: n,
      groupId: i,
      tabId: r,
      children: s
    } = t;
  let o;
  e[0] !== i || e[1] !== n || e[2] !== r ? (o = {
    manager: n,
    groupId: i,
    tabId: r
  }, e[0] = i, e[1] = n, e[2] = r, e[3] = o) : o = e[3];
  const a = o;
  let l;
  return e[4] !== s || e[5] !== a ? (l = NXS(Wzr.Provider, {
    value: a,
    children: s
  }), e[4] = s, e[5] = a, e[6] = l) : l = e[6], l;
}
function o$() {
  const t = h5a(11),
    e = uFp(Wzr);
  if (!e) throw new Error("useTabSystemInRenderer must be used within a tab content component");
  const {
    manager: n,
    groupId: i,
    tabId: r
  } = e;
  let s;
  t[0] !== n ? (s = d => n.subscribe("activeTabIdChanged", d), t[0] = n, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== i || t[3] !== n || t[4] !== r ? (a = () => n.getGroup(i)?.activeTabId === r, t[2] = i, t[3] = n, t[4] = r, t[5] = a) : a = t[5];
  const c = OXS(o, a);
  let u;
  return t[6] !== i || t[7] !== c || t[8] !== n || t[9] !== r ? (u = {
    manager: n,
    groupId: i,
    tabId: r,
    isActive: c
  }, t[6] = i, t[7] = c, t[8] = n, t[9] = r, t[10] = u) : u = t[10], u;
}
function Y1i(t) {
  const e = h5a(6),
    n = uFp(Wzr);
  if (!n) throw new Error("useTabFocusHandler must be used within a tab content component");
  const {
    manager: i,
    groupId: r,
    tabId: s
  } = n;
  let o, a;
  e[0] !== r || e[1] !== t || e[2] !== i || e[3] !== s ? (o = () => {
    if (t) return i.registerFocusHandler({
      groupId: r,
      tabId: s
    }, t);
  }, a = [i, r, s, t], e[0] = r, e[1] = t, e[2] = i, e[3] = s, e[4] = o, e[5] = a) : (o = e[4], a = e[5]), FXS(o, a);
}
var Wzr,
  dFp = L({
    "tab-content-renderer-context.js"() {
      "use strict";

      E(), Wzr = LXS(null);
    }
  });
import { jsx as _Gt, jsxs as hFp, Fragment as UXS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Gzr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as jXS, useContext as $XS, useState as pFp, useLayoutEffect as qzr, useRef as zzr, useCallback as Vzr, useSyncExternalStore as mFp, useEffect as fFp, memo as HXS, createElement as WXS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as GXS } from "./react-runtime/react-dom/esm-index-production.js";
function gFp(t) {
  const e = Gzr(19);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      manager: _,
      groupId: b,
      className: y,
      stylexStyles: S,
      ...k
    } = t;
    i = b, n = y, s = S, r = k, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = $XS(p5a);
  if (o === null) throw new Error("TabSystem.Content must be rendered inside TabSystem.Root \u2014 tab content is portaled from the Root so it survives cross-group moves.");
  let a;
  e[5] !== i || e[6] !== o ? (a = _ => {
    o.register(i, _);
  }, e[5] = i, e[6] = o, e[7] = a) : a = e[7];
  const l = a;
  let c;
  e[8] !== n || e[9] !== s ? (c = yr({
    rootClass: "ui-tab-system-content",
    stylexStyles: [ZYS(), s],
    className: n
  }), e[8] = n, e[9] = s, e[10] = c) : c = e[10];
  const u = c;
  let d;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "ui-1s85apg"
  }, e[11] = d) : d = e[11];
  const h = d;
  let p, f;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (p = _Gt("div", {
    "aria-hidden": !0,
    className: h.className,
    "data-tab-content-sentinel": "start",
    style: h.style
  }), f = _Gt("div", {
    "aria-hidden": !0,
    className: h.className,
    "data-tab-content-sentinel": "end",
    style: h.style
  }), e[12] = p, e[13] = f) : (p = e[12], f = e[13]);
  let g;
  return e[14] !== u.className || e[15] !== u.style || e[16] !== l || e[17] !== r ? (g = hFp("div", {
    ref: l,
    className: u.className,
    style: u.style,
    ...r,
    children: [p, f]
  }), e[14] = u.className, e[15] = u.style, e[16] = l, e[17] = r, e[18] = g) : g = e[18], g;
}
function qXS(t) {
  const e = Gzr(14),
    {
      host: n,
      container: i,
      isContainerConnected: r,
      children: s
    } = t,
    [o, a] = pFp(!1);
  let l;
  e[0] !== n || e[1] !== o ? (l = () => {
    !o && n.isConnected && a(!0);
  }, e[0] = n, e[1] = o, e[2] = l) : l = e[2];
  let c;
  e[3] !== i || e[4] !== n || e[5] !== r || e[6] !== o ? (c = [n, i, r, o], e[3] = i, e[4] = n, e[5] = r, e[6] = o, e[7] = c) : c = e[7], qzr(l, c);
  let u;
  e[8] !== i || e[9] !== n ? (u = _Gt(zXS, {
    host: n,
    container: i
  }), e[8] = i, e[9] = n, e[10] = u) : u = e[10];
  const d = o ? s : null;
  let h;
  return e[11] !== u || e[12] !== d ? (h = hFp(UXS, {
    children: [u, d]
  }), e[11] = u, e[12] = d, e[13] = h) : h = e[13], h;
}
function zXS(t) {
  const e = Gzr(7),
    {
      host: n,
      container: i
    } = t;
  let r, s;
  e[0] !== i || e[1] !== n ? (r = () => {
    i && n.parentElement !== i && i.insertBefore(n, i.lastElementChild);
  }, s = [n, i], e[0] = i, e[1] = n, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), qzr(r, s);
  let o, a;
  return e[4] !== n ? (o = () => () => n.remove(), a = [n], e[4] = n, e[5] = o, e[6] = a) : (o = e[5], a = e[6]), qzr(o, a), null;
}
function VXS({
  manager: t,
  hosts: e
}) {
  const n = zzr(0),
    i = Vzr(b => t.subscribeAll(y => {
      vFp.has(y.type) && (n.current++, b());
    }), [t]),
    r = Vzr(() => n.current, []);
  mFp(i, r, r);
  const s = Vzr(() => [...e.entries()].map(([b, y]) => `${b}:${y.isConnected}`).join(","), [e]),
    o = Vzr(b => {
      const y = [];
      for (const S of e.values()) {
        const k = new ResizeObserver(b);
        k.observe(S), y.push(k);
      }
      return () => {
        for (const S of y) S.disconnect();
      };
    }, [e]);
  mFp(o, s, s);
  const a = t.definitions,
    l = zzr(new Map()),
    c = b => {
      let y = l.current.get(b);
      return y || (y = document.createElement("div"), y.style.display = "contents", y.setAttribute("data-tab-content-host", b), l.current.set(b, y)), y;
    },
    [u, d] = pFp(() => new Set()),
    h = zzr(new Set()),
    p = [],
    f = new Set(),
    g = [];
  for (const [b, y] of t.groups) {
    const S = e.get(b),
      k = y.activeTabId,
      w = T => h.current.has(T) ? !0 : S !== void 0 && S.isConnected;
    for (const T of y.stableTabs.values()) T.registered && (f.add(T.id), w(T.id) && p.push({
      groupId: b,
      tab: T,
      isActive: T.id === k,
      container: S
    }));
    for (const T of y.tabs) {
      f.add(T.id);
      const I = T.id === k,
        A = a[T.kind];
      I && A?.keepMountedAfterFirstActivation === !0 && g.push(T.id), (I || A?.alwaysMounted === !0 || A?.keepMountedAfterFirstActivation === !0 && u.has(T.id)) && w(T.id) && p.push({
        groupId: b,
        tab: T,
        isActive: I,
        container: S
      });
    }
  }
  fFp(() => {
    d(b => {
      let y = !1;
      const S = new Set();
      for (const k of b) f.has(k) ? S.add(k) : y = !0;
      for (const k of g) S.has(k) || (S.add(k), y = !0);
      return y ? S : b;
    });
    for (const b of [...l.current.keys()]) f.has(b) || l.current.delete(b);
  }), qzr(() => {
    h.current = new Set(p.map(b => b.tab.id));
  });
  const _ = zzr(new Map());
  return fFp(() => {
    const b = _.current,
      y = new Set();
    for (const [S, k] of t.groups) {
      if (!e.has(S)) continue;
      y.add(S);
      const w = k.activeTabId;
      if (!w) {
        b.delete(S);
        continue;
      }
      b.get(S) !== w && (b.set(S, w), k.ensureActiveTab());
    }
    for (const S of [...b.keys()]) y.has(S) || b.delete(S);
  }), p.map(({
    groupId: b,
    tab: y,
    isActive: S,
    container: k
  }) => {
    const w = c(y.id);
    return GXS(_Gt(qXS, {
      container: k,
      host: w,
      isContainerConnected: k?.isConnected === !0,
      children: _Gt(_Fp, {
        manager: t,
        groupId: b,
        tab: y,
        isActive: S
      })
    }), w, y.id);
  });
}
function KXS(t) {
  const e = Gzr(19),
    {
      manager: n,
      groupId: i,
      tab: r,
      isActive: s
    } = t,
    o = n.definitions[r.kind];
  if (!o?.renderer) return console.warn(`[TabSystem] No renderer for tab kind: ${r.kind}`), null;
  let a;
  e[0] !== o.scrollOwner ? (a = yr({
    rootClass: "ui-tab-system-tab-content",
    stylexStyles: JYS(o.scrollOwner)
  }), e[0] = o.scrollOwner, e[1] = a) : a = e[1];
  const l = a,
    c = `tabpanel-${i}-${r.id}`,
    u = `tab-${i}-${r.id}`,
    d = l.className,
    h = l.style,
    p = r.id,
    f = s || void 0,
    g = !s,
    _ = r.id;
  let b;
  e[2] !== o.renderer || e[3] !== r.props ? (b = WXS(o.renderer, r.props), e[2] = o.renderer, e[3] = r.props, e[4] = b) : b = e[4];
  let y;
  e[5] !== i || e[6] !== n || e[7] !== b || e[8] !== r.id ? (y = _Gt(BXS, {
    manager: n,
    groupId: i,
    tabId: _,
    children: b
  }), e[5] = i, e[6] = n, e[7] = b, e[8] = r.id, e[9] = y) : y = e[9];
  let S;
  return e[10] !== y || e[11] !== c || e[12] !== u || e[13] !== f || e[14] !== g || e[15] !== r.id || e[16] !== l.className || e[17] !== l.style ? (S = _Gt("div", {
    role: "tabpanel",
    id: c,
    "aria-labelledby": u,
    className: d,
    style: h,
    "data-tab-id": p,
    "data-active": f,
    hidden: g,
    children: y
  }), e[10] = y, e[11] = c, e[12] = u, e[13] = f, e[14] = g, e[15] = r.id, e[16] = l.className, e[17] = l.style, e[18] = S) : S = e[18], S;
}
var p5a,
  vFp,
  _Fp,
  bFp = L({
    "tab-system-content.js"() {
      "use strict";

      E(), Fzr(), dFp(), Zu(), p5a = jXS(null), vFp = new Set(["tabPushed", "tabClosed", "tabPropsChanged", "tabMoved", "stableTabRegistered", "stableTabUnregistered", "activeTabIdChanged", "groupRegistered", "groupUnregistered"]), _Fp = HXS(KXS);
    }
  });
import { c as YXS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as XXS } from "./react-runtime/react/esm-index-production.js";
function yFp(t) {
  const e = YXS(3),
    {
      manager: n,
      groupId: i,
      children: r
    } = t;
  let s;
  e[0] !== i || e[1] !== n ? (s = () => n.getGroup(i)?.availableTabsCount ?? 0, e[0] = i, e[1] = n, e[2] = s) : s = e[2];
  const o = s;
  return XXS(n.subscribeAll, o) > 0 ? null : r;
}