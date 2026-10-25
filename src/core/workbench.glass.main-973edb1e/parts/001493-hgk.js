function hgk(t, e, n) {
  if (t === null) return {
    kind: "empty"
  };
  const i = [...t.querySelectorAll("[data-kanban-card-id]")].filter(s => s.dataset.kanbanCardId !== n);
  for (const s of i) {
    const o = s.getBoundingClientRect(),
      a = s.dataset.kanbanCardId;
    if (a !== void 0 && e < o.top + o.height / 2) return {
      kind: "before",
      cardId: a
    };
  }
  const r = i.at(-1)?.dataset.kanbanCardId;
  return r === void 0 ? {
    kind: "empty"
  } : {
    kind: "after",
    cardId: r
  };
}
function pgk({
  children: t,
  scrollMode: e = "contained"
}) {
  const {
      columnId: n
    } = qYr("ColumnBody"),
    {
      canMoveCard: i,
      onCardMove: r
    } = G7a("ColumnBody"),
    s = NXp(null),
    [o, a] = agk(!1),
    l = Lki((g, _) => ({
      cardId: _.payload.cardId,
      fromColumnId: _.payload.fromColumnId,
      toColumnId: n,
      position: hgk(s.current, g.clientY, _.payload.cardId)
    }), [n]),
    c = Lki((g, _) => {
      a(_ !== null && (i?.(l(g, _)) ?? !0));
    }, [i, l]),
    u = Lki(() => a(!1), []),
    d = Lki((g, _) => {
      if (a(!1), _ === null || r === void 0) return;
      const b = l(g, _);
      (i?.(b) ?? !0) && r(b);
    }, [i, r, l]),
    h = _2e({
      accept: q7a,
      disabled: r === void 0,
      onDragEnter: c,
      onDragLeave: u,
      onDragOver: c,
      onDrop: d
    }),
    p = Lki(g => (s.current = g, h.ref(g)), [h.ref]),
    f = MB("div", {
      ref: p,
      "data-component": "kanban-column-body",
      role: "list",
      ...{
        0: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-1m7fhj7 ui-jbqb8w ui-yl69t7 ui-15406qy ui-g3p6pi ui-6tor67"
        },
        1: {
          className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-pkkfsy ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l ui-1m7fhj7 ui-15406qy ui-g3p6pi ui-6tor67 ui-1gae822"
        }
      }[!!(h.isOver && h.canDrop && o) << 0],
      children: t
    });
  return e === "contained" ? MB(Uf, {
    "data-component": "kanban-column-scroll",
    direction: "vertical",
    rootStyle: Q_e.columnScroll,
    scrollbarVisibility: "never",
    children: f
  }) : f;
}
function mgk({
  description: t,
  icon: e,
  id: n,
  label: i,
  metadata: r,
  onActivate: s,
  preview: o,
  title: a,
  tone: l = "default",
  trailing: c
}) {
  const {
      columnId: u
    } = qYr("Card"),
    {
      onCardMove: d
    } = G7a("Card"),
    h = DXp(),
    p = JWe({
      data: new q7a({
        cardId: n,
        fromColumnId: u
      }),
      disabled: d === void 0,
      id: `kanban-card-${n}-${h}`
    }),
    f = _ => {
      _.defaultPrevented || s?.(n);
    },
    g = _ => {
      _.target === _.currentTarget && (_.key === "Enter" || _.key === " ") && (_.preventDefault(), s?.(n));
    };
  return oCt("article", {
    ref: p.ref,
    "aria-label": s === void 0 ? void 0 : i,
    "data-component": "kanban-card",
    "data-kanban-card-id": n,
    onClick: s === void 0 ? void 0 : f,
    onKeyDown: s === void 0 ? void 0 : g,
    role: s === void 0 ? "listitem" : "button",
    tabIndex: s === void 0 ? void 0 : 0,
    ...{
      0: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67"
      },
      4: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1jm3nie ui-ch2mbi"
      },
      2: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1ypdohk"
      },
      6: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1ypdohk"
      },
      1: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-ti2d7y"
      },
      5: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1jm3nie ui-ch2mbi ui-ti2d7y"
      },
      3: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1ypdohk ui-ti2d7y"
      },
      7: {
        className: "ui--default-marker ui-1n2onr6 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-dpxx8g ui-1wd3ewq ui-178xt8z ui-1lun4ml ui-so031l ui-pilrb4 ui-13fuv20 ui-18b5jzi ui-1q0q8m5 ui-1t7ytsu ui-1aeic0j ui-5q6521 ui-17fyfba ui-4n2izg ui-1q4ynmn ui-f1vpex ui-qjnua1 ui-10co6l2 ui-1gnnqk1 ui-mp3vqe ui-1k57tk5 ui-1okb17s ui-g3p6pi ui-6tor67 ui-1ypdohk ui-ti2d7y"
      }
    }[(d !== void 0) << 2 | (s !== void 0) << 1 | !!p.isDragging << 0],
    children: [oCt("div", {
      className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-1cy8zhl ui-11twubx ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e",
      children: [oCt("div", {
        className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-dt5ytf ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
        children: [oCt("div", {
          className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-ehausa",
          children: [e === void 0 ? null : MB($t, {
            "aria-hidden": !0,
            color: e.color,
            name: e.name,
            size: "base"
          }), MB(Jt, {
            as: "div",
            "data-kanban-tone": l,
            rootStyle: [Q_e.cardTitle, zYr[l]],
            size: "md",
            weight: "regular",
            children: a
          })]
        }), t === void 0 ? null : MB(Jt, {
          as: "div",
          color: "secondary",
          rootStyle: Q_e.description,
          size: "sm",
          children: t
        }), r === void 0 ? null : MB("div", {
          "data-component": "kanban-card-metadata",
          className: "ui-78zum5 ui-euugli ui-1a02dak ui-11twubx ui-1om1abp ui-4b2ntj",
          children: r
        })]
      }), c === void 0 ? null : MB("div", {
        "data-component": "kanban-card-trailing",
        className: "ui-3nfvp2 ui-2lah0s ui-1cy8zhl ui-g01cxk ui-ureibr ui-4hs36o ui-47corl ui-ux4peu ui-rnw4ac ui-19991ni ui-7pq1vu ui-6ekqhr",
        children: c
      })]
    }), o === void 0 ? null : MB("div", {
      "data-component": "kanban-card-preview",
      className: "ui-2lwn1j ui-178xt8z ui-13fuv20 ui-1aeic0j",
      children: o
    })]
  });
}
function fgk(t) {
  const e = GYr(26),
    {
      children: n,
      inputLabel: i,
      onOpenChange: r,
      onSubmit: s,
      onValueChange: o,
      open: a,
      placeholder: l,
      value: c
    } = t,
    {
      columnId: u
    } = qYr("NewItem"),
    d = NXp(!1),
    h = ggk;
  let p;
  e[0] !== u || e[1] !== r || e[2] !== s || e[3] !== o || e[4] !== c ? (p = () => {
    const P = c.trim();
    P.length !== 0 && s({
      columnId: u,
      label: P
    }) === "accepted" && (o(""), r(!1));
  }, e[0] = u, e[1] = r, e[2] = s, e[3] = o, e[4] = c, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== f ? (g = P => {
    if (d.current) {
      d.current = !1;
      return;
    }
    P.currentTarget.contains(P.relatedTarget) || f();
  }, e[6] = f, e[7] = g) : g = e[7];
  const _ = g;
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    d.current = !1;
  }, e[8] = b) : b = e[8];
  const y = b;
  let S;
  e[9] !== f || e[10] !== r ? (S = P => {
    P.key === "Enter" ? (P.preventDefault(), f()) : P.key === "Escape" && (P.preventDefault(), d.current = !0, r(!1));
  }, e[9] = f, e[10] = r, e[11] = S) : S = e[11];
  const k = S;
  let w;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    0: {
      className: "ui-h8yej3 ui-1e4uaio ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-cq4si4"
    },
    1: {
      className: "ui-h8yej3 ui-1e4uaio ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-jbqb8w ui-1sjiwpj ui-l7u3ym"
    }
  }, e[12] = w) : w = e[12];
  const T = w[!a << 0];
  let I;
  e[13] !== n || e[14] !== _ || e[15] !== k || e[16] !== i || e[17] !== r || e[18] !== o || e[19] !== a || e[20] !== l || e[21] !== c ? (I = a ? MB("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e",
    children: MB("input", {
      ref: h,
      "aria-label": i,
      onBlur: _,
      onChange: P => o(P.currentTarget.value),
      onFocus: y,
      onKeyDown: k,
      placeholder: l,
      type: "text",
      value: c,
      className: "ui-h8yej3 ui-euugli ui-rar8zy ui-9f619 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-c342km ui-1t137rt ui-jbqb8w ui-1heor9g ui-jb2p0i ui-11wthnw ui-1ja60sm ui-1bh5w5"
    })
  }) : oCt("button", {
    onClick: () => r(!0),
    type: "button",
    className: "ui-78zum5 ui-h8yej3 ui-6s0dn4 ui-pkkfsy ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e ui-c342km ui-jbqb8w ui-1heor9g ui-1ypdohk ui-dpxx8g",
    children: [MB("span", {
      "aria-hidden": !0,
      className: "ui-3nfvp2 ui-ncpac4 ui-1d74i34 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1lbmi28",
      children: MB($t, {
        "aria-hidden": !0,
        name: "plus",
        size: "xs"
      })
    }), MB(Jt, {
      size: "md",
      children: n
    })]
  }), e[13] = n, e[14] = _, e[15] = k, e[16] = i, e[17] = r, e[18] = o, e[19] = a, e[20] = l, e[21] = c, e[22] = I) : I = e[22];
  let A;
  return e[23] !== T || e[24] !== I ? (A = MB("div", {
    "data-component": "kanban-new-item",
    ...T,
    children: I
  }), e[23] = T, e[24] = I, e[25] = A) : A = e[25], A;
}
function ggk(t) {
  t?.focus();
}
var LXp,
  OXp,
  q7a,
  z7a,
  V7a,
  Q_e,
  zYr,
  FXp,
  vgk = L({
    "Kanban.js"() {
      "use strict";

      E(), Za(), okt(), m7r(), y2(), k7r(), xd(), Ob(), h0t(), d0t(), LXp = 8, OXp = 2, q7a = kWe("kanban-card", () => $pi({
        cardId: "string",
        fromColumnId: "string"
      })), z7a = PXp(null), V7a = PXp(null), Q_e = {
        root: {
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-euugli",
          kUk6DE: "ui-12lumcd",
          $$css: !0
        },
        viewport: {
          kc424l: "ui-hfbhpw",
          kphCe6: "ui-1ukjkrz",
          kC2sXz: "ui-e8dkwi",
          $$css: !0
        },
        columns: {
          kOIVth: "ui-ehausa",
          kZCmMZ: "ui-1gltl91",
          kwRFfy: "ui-469ih9",
          kzqmXN: "ui-ugqocm",
          k7Eaqz: "ui-gqtt45",
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        },
        pageColumns: {
          kB7OPa: "ui-9f619",
          kwRFfy: "ui-1rkwzo6",
          kZCmMZ: "ui-18edtka",
          $$css: !0
        },
        column: {
          k1xSpc: "ui-78zum5",
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-12rczxh",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kXwgrk: "ui-dt5ytf",
          k71WvV: "ui-14z9mp",
          k5xd4v: "ui-1bhewko",
          $$css: !0
        },
        columnBasis: t => [{
          kCS8Yb: t != null ? "ui-1mz2wy7" : t,
          $$css: !0
        }, {
          "--x-flexBasis": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        columnGlyph: {
          k1xSpc: "ui-3nfvp2",
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        },
        columnTitleRow: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        neutralTitle: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        columnCount: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        columnScroll: {
          kAzted: "ui-2lwn1j",
          kUk6DE: "ui-12lumcd",
          $$css: !0
        },
        cardTitle: {
          k7Eaqz: "ui-euugli",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        },
        description: {
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        }
      }, zYr = {
        default: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        accent: {
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        blue: {
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        green: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        yellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        orange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        red: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        purple: {
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        magenta: {
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        cyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        }
      }, FXp = {
        Root: cgk,
        Column: ugk,
        ColumnHeader: dgk,
        ColumnBody: pgk,
        Card: mgk,
        NewItem: fgk
      };
    }
  }),
  BXp = {};