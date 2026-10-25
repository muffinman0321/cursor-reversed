function em_() {
  const e = fyh(28),
    {
      sections: t,
      selectItem: n,
      expandedSections: i,
      toggleSectionExpanded: r,
      onAddSkill: s,
      isSearching: o,
      isLoading: a,
      itemPrefix: c,
      variant: l,
      mentionSidePreview: u,
      emptyStateText: h
    } = Ubh();
  let p, g, f;
  if (e[0] !== h || e[1] !== i || e[2] !== a || e[3] !== o || e[4] !== c || e[5] !== u || e[6] !== s || e[7] !== t || e[8] !== n || e[9] !== r || e[10] !== l) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const {
        sections: b,
        flatCount: y
      } = iCo(t, i, o);
      if (b.length === 0) {
        const A = a ? "Loading\u2026" : h;
        let M;
        e[14] !== A ? (M = QE(vl.EmptyState, {
          children: A
        }), e[14] = A, e[15] = M) : M = e[15], f = M;
        break e;
      }
      let w;
      e[16] !== u ? (w = A => u === null ? void 0 : A, e[16] = u, e[17] = w) : w = e[17];
      const E = w;
      let x;
      e[18] !== E || e[19] !== o || e[20] !== c || e[21] !== n || e[22] !== r || e[23] !== l ? (x = A => {
        const {
            section: M,
            expansionKey: D,
            visibleItems: L,
            remainingCount: O,
            firstFlatIndex: F
          } = A,
          H = `Show ${O} more`;
        return Hte(vl.Section, {
          title: o ? void 0 : M.title,
          children: [L.map((B, G) => QE(Zp_, {
            item: B,
            mentionMenuFlatIndex: E(F + G),
            onSelect: () => n?.(B),
            isSearching: o,
            itemPrefix: c,
            variant: l
          }, `${D}:${B.type}:${B.sectionTitle ?? ""}:${B.id}:${B.name}`)), O > 0 && QE(vl.Item, {
            mentionMenuFlatIndex: E(F + L.length),
            onSelect: () => r(D),
            closeOnSelect: !1,
            label: H,
            variant: "muted",
            children: H
          })]
        }, M.id ?? D);
      }, e[18] = E, e[19] = o, e[20] = c, e[21] = n, e[22] = r, e[23] = l, e[24] = x) : x = e[24], p = b.map(x), g = s && QE(vl.Section, {
        children: QE(vl.Item, {
          mentionMenuFlatIndex: E(y),
          onSelect: s,
          closeOnSelect: !0,
          leading: QE(ki, {
            name: "add"
          }),
          children: "Add Skills"
        })
      });
    }
    e[0] = h, e[1] = i, e[2] = a, e[3] = o, e[4] = c, e[5] = u, e[6] = s, e[7] = t, e[8] = n, e[9] = r, e[10] = l, e[11] = p, e[12] = g, e[13] = f;
  } else p = e[11], g = e[12], f = e[13];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let v;
  return e[25] !== p || e[26] !== g ? (v = Hte(X0t, {
    children: [p, g]
  }), e[25] = p, e[26] = g, e[27] = v) : v = e[27], v;
}
var Qq,
  wyh,
  tm_ = W({
    "ComposerSlashMenuList.js"() {
      "use strict";

      I(), mi(), mB(), Jwo(), Lbh(), Mbh(), cJi(), gyh(), Qq = {
        titleWrap: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          k7Eaqz: "cursor-ui-euugli",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-dl72j9",
          kpe85a: "cursor-ui-g31tg3",
          $$css: !0
        },
        titleWrapDefault: {
          kOIVth: "cursor-ui-pkkfsy",
          $$css: !0
        },
        titleWrapGlass: {
          kOIVth: "cursor-ui-ehausa",
          $$css: !0
        },
        leadingIcons: {
          k1xSpc: "cursor-ui-3nfvp2",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-137clkk",
          $$css: !0
        },
        title: {
          k7Eaqz: "cursor-ui-euugli",
          kMwMTN: "cursor-ui-1wd3ewq",
          kXHlph: "cursor-ui-6ikm8r",
          kORKVm: "cursor-ui-10wlt62",
          kg5iWk: "cursor-ui-lyipyv",
          khDVqt: "cursor-ui-uxw1ft",
          $$css: !0
        },
        titleMention: {
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1r8uery",
          kg5iWk: "cursor-ui-brixnn",
          $$css: !0
        },
        titlePriority: {
          kmuXW: "cursor-ui-2lah0s",
          ks0D6T: "cursor-ui-193iq5w",
          $$css: !0
        },
        argumentHint: {
          kMwMTN: "cursor-ui-4b2ntj",
          kmuXW: "cursor-ui-2lah0s",
          $$css: !0
        },
        titlePrimary: {
          kMwMTN: "cursor-ui-1wd3ewq",
          $$css: !0
        },
        titleSecondary: {
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        tooltipType: {
          kGuDYH: "cursor-ui-x6mr1u",
          kMwMTN: "cursor-ui-4b2ntj",
          k1K539: "cursor-ui-fynt6u",
          $$css: !0
        },
        pinButton: {
          kysU6D: "cursor-ui-jyslct",
          kWkggS: "cursor-ui-jbqb8w",
          kEafiO: "cursor-ui-972fbf",
          kWqL5O: "cursor-ui-gfja2r",
          kt9PQ7: "cursor-ui-1qhh985",
          kZ1KPB: "cursor-ui-yj58a3",
          kPef9Z: "cursor-ui-1ejq31n",
          kSWEuD: "cursor-ui-11pwa6s",
          kfdmCh: "cursor-ui-1sy0etr",
          k4WBpm: "cursor-ui-1b16gh4",
          kLZC3w: "cursor-ui-1b4hy2t",
          k26BEO: "cursor-ui-1ws9gjp",
          kL6WhQ: "cursor-ui-1tnzt7h",
          kaZRDh: "cursor-ui-1pjslub",
          kLKAdn: "cursor-ui-exx8yu",
          kpe85a: "cursor-ui-1xpa7k",
          kGO01o: "cursor-ui-18d9i69",
          kE3dHu: "cursor-ui-1uhho1l",
          keoZOQ: "cursor-ui-dj266r",
          km5ZXQ: "cursor-ui-1yf7rl7",
          k1K539: "cursor-ui-at24cr",
          koQZXg: "cursor-ui-j3b58b",
          kMv6JI: "cursor-ui-jb2p0i",
          kGuDYH: "cursor-ui-1qlqyl8",
          kKX8nH: "cursor-ui-1t35e8",
          k63SB2: "cursor-ui-1pd3egz",
          kLWn49: "cursor-ui-15bjb6t",
          kMwMTN: "cursor-ui-1heor9g",
          kkrTdU: "cursor-ui-1ypdohk",
          kB7OPa: "cursor-ui-9f619",
          kFalU9: "cursor-ui-ggy1nq",
          k1xSpc: "cursor-ui-3nfvp2",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kzqmXN: "cursor-ui-1pwdyn5",
          kZKoxP: "cursor-ui-1vatr1o",
          kaIpWk: "cursor-ui-1e1y6u3",
          kSiTet: "cursor-ui-g01cxk cursor-ui-y33kzq",
          kfzvcC: "cursor-ui-47corl cursor-ui-1f14m6m",
          kMeerF: "cursor-ui-1k57tk5 cursor-ui-784prv",
          k3XXqK: "cursor-ui-1t137rt cursor-ui-9v5kkp",
          kjBf7l: "cursor-ui-1uczgqu cursor-ui-1725o6r",
          kInvED: "cursor-ui-1wfwxd8 cursor-ui-7s97pk",
          $$css: !0
        },
        pinIconUnpinned: {
          kMwMTN: "cursor-ui-1lbmi28 cursor-ui-zynx0u cursor-ui-12qavlr",
          $$css: !0
        },
        highlight: {
          kMwMTN: "cursor-ui-1d0l12",
          k63SB2: "cursor-ui-1kjrdcj",
          $$css: !0
        },
        leadingIcon: {
          k1xSpc: "cursor-ui-3nfvp2",
          kGNEyG: "cursor-ui-6s0dn4",
          kMwMTN: "cursor-ui-4b2ntj",
          kmuXW: "cursor-ui-2lah0s",
          $$css: !0
        },
        trailingText: {
          ks0D6T: "cursor-ui-1e4dklr",
          kMwMTN: "cursor-ui-4b2ntj",
          kGuDYH: "cursor-ui-1qlqyl8",
          kmuXW: "cursor-ui-s83m0k",
          kXHlph: "cursor-ui-6ikm8r",
          kORKVm: "cursor-ui-10wlt62",
          kg5iWk: "cursor-ui-lyipyv",
          khDVqt: "cursor-ui-uxw1ft",
          $$css: !0
        }
      }, wyh = fgu;
    }
  });
import { jsx as Qnt, jsxs as nm_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Cyh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as im_, useImperativeHandle as rm_, useEffect as sm_ } from "./react-runtime/react/esm-index-production.js";
function om_(e) {
  return e.kind === "item" ? e.item.slashSubject === void 0 ? `fallback:${e.item.type}:${e.item.id}` : `subject:${eyh(e.item.slashSubject)}:${e.item.id}` : e.kind === "showMore" ? `show-more:${e.sectionExpansionKey}` : e.kind;
}
function am_({
  variant: e
}) {
  return Eyh.base;
}
function cm_(e) {
  const t = Cyh(5),
    {
      refs: n,
      updateFloating: i
    } = vl.useContext(),
    r = e.anchorRef.current;
  let s, o;
  return t[0] !== r || t[1] !== n || t[2] !== i ? (s = () => {
    if (!r) return;
    n.setReference(r);
    const a = new MutationObserver(i);
    a.observe(r, {
      attributeFilter: ["style"]
    });
    const c = new ResizeObserver(i);
    return c.observe(r), () => {
      a.disconnect(), c.disconnect();
    };
  }, o = [r, n, i], t[0] = r, t[1] = n, t[2] = i, t[3] = s, t[4] = o) : (s = t[3], o = t[4]), sm_(s, o), null;
}
function lm_(e) {
  const t = Cyh(76),
    {
      ref: n,
      open: i,
      onOpenChange: r,
      placement: s,
      offset: o,
      onClose: a,
      anchorRef: c,
      sections: l,
      onItemSelect: u,
      selectedIndex: h,
      onSelectedIndexChange: p,
      onPreserveSelectedIndex: g,
      tooltipFollowsSelection: f,
      onAddSkill: v,
      expandedSections: b,
      onExpandedSectionsChange: y,
      isSearching: w,
      variant: E,
      virtualized: x,
      preserveSelectedItemOnUpdate: A,
      isLoading: M,
      itemPrefix: D,
      ariaLabel: L,
      mentionSidePreview: O,
      emptyStateText: F,
      contentWidth: H,
      contentMaxHeight: B,
      returnFocusOnSelect: G
    } = e,
    j = s === void 0 ? "top-start" : s,
    q = f === void 0 ? !1 : f,
    z = E === void 0 ? "default" : E,
    Y = A === void 0 ? !0 : A,
    Z = D === void 0 ? "/" : D,
    X = L === void 0 ? "Slash commands" : L,
    K = O === void 0 ? null : O,
    Q = H === void 0 ? 300 : H,
    te = B === void 0 ? 342 : B,
    ee = G === void 0 ? !0 : G,
    ne = x ?? z === "glass",
    [oe, ce] = im_(!1),
    le = i ?? oe;
  let ue;
  t[0] !== i || t[1] !== a || t[2] !== r ? (ue = xe => {
    i === void 0 && ce(xe), r?.(xe), xe || a?.();
  }, t[0] = i, t[1] = a, t[2] = r, t[3] = ue) : ue = t[3];
  const de = ue;
  let pe, fe;
  t[4] !== de ? (pe = () => ({
    open: () => de(!0)
  }), fe = [de], t[4] = de, t[5] = pe, t[6] = fe) : (pe = t[5], fe = t[6]), rm_(n, pe, fe);
  let me, Ce;
  t[7] !== z ? (me = dc(am_({
    variant: z
  })), Ce = ri("ui-slash-menu__content", me.className, z === "glass" ? "ui-slash-menu__content--glass" : void 0), t[7] = z, t[8] = me, t[9] = Ce) : (me = t[8], Ce = t[9]);
  let ye;
  t[10] !== me.style ? (ye = {
    ...me.style
  }, t[10] = me.style, t[11] = ye) : ye = t[11];
  let ke;
  t[12] !== Ce || t[13] !== ye ? (ke = {
    className: Ce,
    style: ye
  }, t[12] = Ce, t[13] = ye, t[14] = ke) : ke = t[14];
  const Re = ke;
  let Ne;
  t[15] !== b || t[16] !== w || t[17] !== ne || t[18] !== v || t[19] !== l ? (Ne = ne ? aJi(l, b ?? kCo, {
    isSearching: !!w,
    hasAddSkill: !!v
  }) : [], t[15] = b, t[16] = w, t[17] = ne, t[18] = v, t[19] = l, t[20] = Ne) : Ne = t[20];
  const Ke = Ne;
  let qe;
  t[21] !== Ke || t[22] !== K || t[23] !== z ? (qe = (xe, rt) => {
    if (K === null) return null;
    const Ue = Ke[xe];
    if (Ue?.kind !== "item" || Ue.item.type !== "mention" || !Xwo(Ue.item.payload)) return null;
    const mt = Zwo(Ue.item);
    if (mt === null) return null;
    const at = Dbh(nCo, K.plugins),
      Je = K.resolveMentionSidePreviewCursorIgnore?.(mt),
      ht = Pbh(at, mt, {
        flatIndex: xe,
        menuContentElement: rt.menuContentElement,
        rowElement: rt.rowElement,
        mentionCursorIgnore: Je,
        onMentionCursorIgnoreOverlayClick: Je && K.onMentionSidePreviewCursorIgnoreClick ? () => {
          K.onMentionSidePreviewCursorIgnoreClick?.(mt);
        } : void 0
      });
    return ht == null ? null : Qnt(iIu, {
      variant: z,
      children: ht
    });
  }, t[21] = Ke, t[22] = K, t[23] = z, t[24] = qe) : qe = t[24];
  const je = qe;
  let it;
  t[25] !== b || t[26] !== y ? (it = xe => {
    const rt = new Set(b ?? kCo);
    rt.has(xe) ? rt.delete(xe) : rt.add(xe), y?.(rt);
  }, t[25] = b, t[26] = y, t[27] = it) : it = t[27];
  const Ge = it,
    Xe = h ?? null,
    Be = ne ? "virtualized" : "full";
  let dt;
  t[28] !== c ? (dt = c && Qnt(cm_, {
    anchorRef: c
  }), t[28] = c, t[29] = dt) : dt = t[29];
  let et;
  t[30] !== X || t[31] !== Re.className || t[32] !== Re.style || t[33] !== te || t[34] !== Q || t[35] !== F || t[36] !== Ke || t[37] !== M || t[38] !== w || t[39] !== ne || t[40] !== Z || t[41] !== K || t[42] !== v || t[43] !== u || t[44] !== g || t[45] !== Y || t[46] !== je || t[47] !== Ge || t[48] !== q || t[49] !== z ? (et = ne ? Qnt(vl.VirtualizedContent, {
    items: Ke,
    itemHeight: xe => {
      const rt = Ke[xe];
      if (rt?.kind !== "item") return wCo[z];
      const Ue = kyh(rt.item, z) ? Tyh[z] : wCo[z];
      return rt.sectionHeaderTitle ? Ue + wyh : Ue;
    },
    maxHeight: te,
    width: Q,
    size: z === "glass" ? "md" : "sm",
    "aria-label": X,
    className: Re.className,
    style: Re.style,
    getItemKey: Y ? om_ : void 0,
    onPreserveActiveIndex: g,
    tooltipFollowsActiveIndex: q,
    getItemLabel: xe => xe.kind === "item" ? xe.item.type === "action" ? xe.item.name : `${Z}${xe.item.name}` : xe.kind === "addSkill" ? "Add Skills" : `Show ${xe.remainingCount} more`,
    emptyState: Qnt(vl.EmptyState, {
      children: M ? "Loading\u2026" : F
    }),
    renderItem: (xe, rt) => Qnt(Qp_, {
      entry: xe,
      index: rt,
      onSelectItem: Ue => u?.(Ue),
      onAddSkill: v,
      onToggleSection: Ge,
      isSearching: !!w,
      itemPrefix: Z,
      variant: z
    }),
    renderActivePreview: K != null ? je : void 0
  }) : Qnt(vl.Content, {
    "aria-label": X,
    className: Re.className,
    maxHeight: te,
    width: Q,
    size: "sm",
    style: Re.style,
    children: Qnt(em_, {})
  }), t[30] = X, t[31] = Re.className, t[32] = Re.style, t[33] = te, t[34] = Q, t[35] = F, t[36] = Ke, t[37] = M, t[38] = w, t[39] = ne, t[40] = Z, t[41] = K, t[42] = v, t[43] = u, t[44] = g, t[45] = Y, t[46] = je, t[47] = Ge, t[48] = q, t[49] = z, t[50] = et) : et = t[50];
  let Qe;
  t[51] !== le || t[52] !== o || t[53] !== p || t[54] !== j || t[55] !== ee || t[56] !== h || t[57] !== de || t[58] !== Be || t[59] !== dt || t[60] !== et ? (Qe = nm_(vl, {
    open: le,
    onOpenChange: de,
    activeIndex: h,
    onActiveIndexChange: p,
    placement: j,
    offset: o,
    instantTransitions: !0,
    virtualFocus: !0,
    returnFocusOnSelect: ee,
    children: [dt, et]
  }, Be), t[51] = le, t[52] = o, t[53] = p, t[54] = j, t[55] = ee, t[56] = h, t[57] = de, t[58] = Be, t[59] = dt, t[60] = et, t[61] = Qe) : Qe = t[61];
  let lt;
  return t[62] !== F || t[63] !== b || t[64] !== M || t[65] !== w || t[66] !== Z || t[67] !== K || t[68] !== v || t[69] !== y || t[70] !== u || t[71] !== l || t[72] !== Xe || t[73] !== Qe || t[74] !== z ? (lt = Qnt(vp_, {
    sections: l,
    onItemSelect: u,
    onAddSkill: v,
    expandedSections: b,
    onExpandedSectionsChange: y,
    isSearching: w,
    isLoading: M,
    itemPrefix: Z,
    variant: z,
    mentionSidePreview: K,
    selectedIndex: Xe,
    emptyStateText: F,
    children: Qe
  }), t[62] = F, t[63] = b, t[64] = M, t[65] = w, t[66] = Z, t[67] = K, t[68] = v, t[69] = y, t[70] = u, t[71] = l, t[72] = Xe, t[73] = Qe, t[74] = z, t[75] = lt) : lt = t[75], lt;
}