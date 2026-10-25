function PBk(t) {
  t.preventDefault(), t.stopPropagation();
}
function MBk() {
  const t = Upf(28),
    {
      sections: e,
      selectItem: n,
      expandedSections: i,
      toggleSectionExpanded: r,
      onAddSkill: s,
      isSearching: o,
      isLoading: a,
      itemPrefix: l,
      variant: c,
      mentionSidePreview: u,
      emptyStateText: d
    } = lpf();
  let h, p, f;
  if (t[0] !== d || t[1] !== i || t[2] !== a || t[3] !== o || t[4] !== l || t[5] !== u || t[6] !== s || t[7] !== e || t[8] !== n || t[9] !== r || t[10] !== c) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const {
        sections: _,
        flatCount: b
      } = col(e, i, o);
      if (_.length === 0) {
        const w = a ? "Loading\u2026" : d;
        let T;
        t[14] !== w ? (T = E2(Cl.EmptyState, {
          children: w
        }), t[14] = w, t[15] = T) : T = t[15], f = T;
        break e;
      }
      let y;
      t[16] !== u ? (y = w => u === null ? void 0 : w, t[16] = u, t[17] = y) : y = t[17];
      const S = y;
      let k;
      t[18] !== S || t[19] !== o || t[20] !== l || t[21] !== n || t[22] !== r || t[23] !== c ? (k = w => {
        const {
            section: T,
            expansionKey: I,
            visibleItems: A,
            remainingCount: P,
            firstFlatIndex: M
          } = w,
          N = `Show ${P} more`;
        return Lpe(Cl.Section, {
          title: o ? void 0 : T.title,
          children: [A.map((O, U) => E2(ABk, {
            item: O,
            mentionMenuFlatIndex: S(M + U),
            onSelect: () => n?.(O),
            isSearching: o,
            itemPrefix: l,
            variant: c
          }, `${I}:${O.type}:${O.sectionTitle ?? ""}:${O.id}:${O.name}`)), P > 0 && E2(Cl.Item, {
            mentionMenuFlatIndex: S(M + A.length),
            onSelect: () => r(I),
            closeOnSelect: !1,
            label: N,
            variant: "muted",
            children: N
          })]
        }, T.id ?? I);
      }, t[18] = S, t[19] = o, t[20] = l, t[21] = n, t[22] = r, t[23] = c, t[24] = k) : k = t[24], h = _.map(k), p = s && E2(Cl.Section, {
        children: E2(Cl.Item, {
          mentionMenuFlatIndex: S(b),
          onSelect: s,
          closeOnSelect: !0,
          leading: E2($t, {
            name: "add"
          }),
          children: "Add Skills"
        })
      });
    }
    t[0] = d, t[1] = i, t[2] = a, t[3] = o, t[4] = l, t[5] = u, t[6] = s, t[7] = e, t[8] = n, t[9] = r, t[10] = c, t[11] = h, t[12] = p, t[13] = f;
  } else h = t[11], p = t[12], f = t[13];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let g;
  return t[25] !== h || t[26] !== p ? (g = Lpe(PVt, {
    children: [h, p]
  }), t[25] = h, t[26] = p, t[27] = g) : g = t[27], g;
}
var hie,
  zpf,
  DBk = L({
    "ComposerSlashMenuList.js"() {
      "use strict";

      E(), Rt(), H4(), Jsl(), lol(), ool(), Ros(), Bpf(), hie = {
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
      }, zpf = e3a;
    }
  });
import { jsx as eEt, jsxs as NBk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vpf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as LBk, useImperativeHandle as OBk, useEffect as FBk } from "./react-runtime/react/esm-index-production.js";
function BBk(t) {
  return t.kind === "item" ? t.item.slashSubject === void 0 ? `fallback:${t.item.type}:${t.item.id}` : `subject:${wpf(t.item.slashSubject)}:${t.item.id}` : t.kind === "showMore" ? `show-more:${t.sectionExpansionKey}` : t.kind;
}
function UBk({
  variant: t
}) {
  return Ypf.base;
}
function jBk(t) {
  const e = Vpf(5),
    {
      refs: n,
      updateFloating: i
    } = Cl.useContext(),
    r = t.anchorRef.current;
  let s, o;
  return e[0] !== r || e[1] !== n || e[2] !== i ? (s = () => {
    if (!r) return;
    n.setReference(r);
    const a = new MutationObserver(i);
    a.observe(r, {
      attributeFilter: ["style"]
    });
    const l = new ResizeObserver(i);
    return l.observe(r), () => {
      a.disconnect(), l.disconnect();
    };
  }, o = [r, n, i], e[0] = r, e[1] = n, e[2] = i, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), FBk(s, o), null;
}
function $Bk(t) {
  const e = Vpf(76),
    {
      ref: n,
      open: i,
      onOpenChange: r,
      placement: s,
      offset: o,
      onClose: a,
      anchorRef: l,
      sections: c,
      onItemSelect: u,
      selectedIndex: d,
      onSelectedIndexChange: h,
      onPreserveSelectedIndex: p,
      tooltipFollowsSelection: f,
      onAddSkill: g,
      expandedSections: _,
      onExpandedSectionsChange: b,
      isSearching: y,
      variant: S,
      virtualized: k,
      preserveSelectedItemOnUpdate: w,
      isLoading: T,
      itemPrefix: I,
      ariaLabel: A,
      mentionSidePreview: P,
      emptyStateText: M,
      contentWidth: N,
      contentMaxHeight: O,
      returnFocusOnSelect: U
    } = t,
    j = s === void 0 ? "top-start" : s,
    $ = f === void 0 ? !1 : f,
    H = S === void 0 ? "default" : S,
    W = w === void 0 ? !0 : w,
    z = I === void 0 ? "/" : I,
    K = A === void 0 ? "Slash commands" : A,
    G = P === void 0 ? null : P,
    Y = N === void 0 ? 300 : N,
    Q = O === void 0 ? 342 : O,
    X = U === void 0 ? !0 : U,
    ee = k ?? H === "glass",
    [te, ie] = LBk(!1),
    re = i ?? te;
  let se;
  e[0] !== i || e[1] !== a || e[2] !== r ? (se = we => {
    i === void 0 && ie(we), r?.(we), we || a?.();
  }, e[0] = i, e[1] = a, e[2] = r, e[3] = se) : se = e[3];
  const oe = se;
  let le, ce;
  e[4] !== oe ? (le = () => ({
    open: () => oe(!0)
  }), ce = [oe], e[4] = oe, e[5] = le, e[6] = ce) : (le = e[5], ce = e[6]), OBk(n, le, ce);
  let ae, de;
  e[7] !== H ? (ae = Cc(UBk({
    variant: H
  })), de = pi("ui-slash-menu__content", ae.className, H === "glass" ? "ui-slash-menu__content--glass" : void 0), e[7] = H, e[8] = ae, e[9] = de) : (ae = e[8], de = e[9]);
  let ue;
  e[10] !== ae.style ? (ue = {
    ...ae.style
  }, e[10] = ae.style, e[11] = ue) : ue = e[11];
  let pe;
  e[12] !== de || e[13] !== ue ? (pe = {
    className: de,
    style: ue
  }, e[12] = de, e[13] = ue, e[14] = pe) : pe = e[14];
  const me = pe;
  let fe;
  e[15] !== _ || e[16] !== y || e[17] !== ee || e[18] !== g || e[19] !== c ? (fe = ee ? Aos(c, _ ?? Iol, {
    isSearching: !!y,
    hasAddSkill: !!g
  }) : [], e[15] = _, e[16] = y, e[17] = ee, e[18] = g, e[19] = c, e[20] = fe) : fe = e[20];
  const be = fe;
  let ge;
  e[21] !== be || e[22] !== G || e[23] !== H ? (ge = (we, $e) => {
    if (G === null) return null;
    const Le = be[we];
    if (Le?.kind !== "item" || Le.item.type !== "mention" || !Xsl(Le.item.payload)) return null;
    const qe = Qsl(Le.item);
    if (qe === null) return null;
    const Ue = ipf(sol, G.plugins),
      Pe = G.resolveMentionSidePreviewCursorIgnore?.(qe),
      Oe = aol(Ue, qe, {
        flatIndex: we,
        menuContentElement: $e.menuContentElement,
        rowElement: $e.rowElement,
        mentionCursorIgnore: Pe,
        onMentionCursorIgnoreOverlayClick: Pe && G.onMentionSidePreviewCursorIgnoreClick ? () => {
          G.onMentionSidePreviewCursorIgnoreClick?.(qe);
        } : void 0
      });
    return Oe == null ? null : eEt(E9a, {
      variant: H,
      children: Oe
    });
  }, e[21] = be, e[22] = G, e[23] = H, e[24] = ge) : ge = e[24];
  const _e = ge;
  let Ee;
  e[25] !== _ || e[26] !== b ? (Ee = we => {
    const $e = new Set(_ ?? Iol);
    $e.has(we) ? $e.delete(we) : $e.add(we), b?.($e);
  }, e[25] = _, e[26] = b, e[27] = Ee) : Ee = e[27];
  const ye = Ee,
    Te = d ?? null,
    Ce = ee ? "virtualized" : "full";
  let De;
  e[28] !== l ? (De = l && eEt(jBk, {
    anchorRef: l
  }), e[28] = l, e[29] = De) : De = e[29];
  let Re;
  e[30] !== K || e[31] !== me.className || e[32] !== me.style || e[33] !== Q || e[34] !== Y || e[35] !== M || e[36] !== be || e[37] !== T || e[38] !== y || e[39] !== ee || e[40] !== z || e[41] !== G || e[42] !== g || e[43] !== u || e[44] !== p || e[45] !== W || e[46] !== _e || e[47] !== ye || e[48] !== $ || e[49] !== H ? (Re = ee ? eEt(Cl.VirtualizedContent, {
    items: be,
    itemHeight: we => {
      const $e = be[we];
      if ($e?.kind !== "item") return xol[H];
      const Le = qpf($e.item, H) ? Kpf[H] : xol[H];
      return $e.sectionHeaderTitle ? Le + zpf : Le;
    },
    maxHeight: Q,
    width: Y,
    size: H === "glass" ? "md" : "sm",
    "aria-label": K,
    className: me.className,
    style: me.style,
    getItemKey: W ? BBk : void 0,
    onPreserveActiveIndex: p,
    tooltipFollowsActiveIndex: $,
    getItemLabel: we => we.kind === "item" ? we.item.type === "action" ? we.item.name : `${z}${we.item.name}` : we.kind === "addSkill" ? "Add Skills" : `Show ${we.remainingCount} more`,
    emptyState: eEt(Cl.EmptyState, {
      children: T ? "Loading\u2026" : M
    }),
    renderItem: (we, $e) => eEt(RBk, {
      entry: we,
      index: $e,
      onSelectItem: Le => u?.(Le),
      onAddSkill: g,
      onToggleSection: ye,
      isSearching: !!y,
      itemPrefix: z,
      variant: H
    }),
    renderActivePreview: G != null ? _e : void 0
  }) : eEt(Cl.Content, {
    "aria-label": K,
    className: me.className,
    maxHeight: Q,
    width: Y,
    size: "sm",
    style: me.style,
    children: eEt(MBk, {})
  }), e[30] = K, e[31] = me.className, e[32] = me.style, e[33] = Q, e[34] = Y, e[35] = M, e[36] = be, e[37] = T, e[38] = y, e[39] = ee, e[40] = z, e[41] = G, e[42] = g, e[43] = u, e[44] = p, e[45] = W, e[46] = _e, e[47] = ye, e[48] = $, e[49] = H, e[50] = Re) : Re = e[50];
  let Me;
  e[51] !== re || e[52] !== o || e[53] !== h || e[54] !== j || e[55] !== X || e[56] !== d || e[57] !== oe || e[58] !== Ce || e[59] !== De || e[60] !== Re ? (Me = NBk(Cl, {
    open: re,
    onOpenChange: oe,
    activeIndex: d,
    onActiveIndexChange: h,
    placement: j,
    offset: o,
    instantTransitions: !0,
    virtualFocus: !0,
    returnFocusOnSelect: X,
    children: [De, Re]
  }, Ce), e[51] = re, e[52] = o, e[53] = h, e[54] = j, e[55] = X, e[56] = d, e[57] = oe, e[58] = Ce, e[59] = De, e[60] = Re, e[61] = Me) : Me = e[61];
  let Fe;
  return e[62] !== M || e[63] !== _ || e[64] !== T || e[65] !== y || e[66] !== z || e[67] !== G || e[68] !== g || e[69] !== b || e[70] !== u || e[71] !== c || e[72] !== Te || e[73] !== Me || e[74] !== H ? (Fe = eEt(Y9k, {
    sections: c,
    onItemSelect: u,
    onAddSkill: g,
    expandedSections: _,
    onExpandedSectionsChange: b,
    isSearching: y,
    isLoading: T,
    itemPrefix: z,
    variant: H,
    mentionSidePreview: G,
    selectedIndex: Te,
    emptyStateText: M,
    children: Me
  }), e[62] = M, e[63] = _, e[64] = T, e[65] = y, e[66] = z, e[67] = G, e[68] = g, e[69] = b, e[70] = u, e[71] = c, e[72] = Te, e[73] = Me, e[74] = H, e[75] = Fe) : Fe = e[75], Fe;
}