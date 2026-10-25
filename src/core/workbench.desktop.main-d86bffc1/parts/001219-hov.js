function hov(e) {
  const t = vSt(58),
    {
      value: n,
      onChange: i,
      onClear: r,
      onDone: s,
      icons: o
    } = e,
    a = o === void 0 ? mlu : o,
    [c, l] = l3s(""),
    [u, h] = l3s(n?.colorId ?? "default"),
    p = oov(c),
    g = u3s(null),
    f = u3s(p),
    v = u3s(null),
    b = n?.colorId ?? u;
  let y, w;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    v.current?.focus();
  }, w = [], t[0] = y, t[1] = w) : (y = t[0], w = t[1]), tlu(y, w);
  let E;
  t[2] !== p ? (E = p.trim().toLowerCase().split(/[\s/_]+/).filter(Boolean), t[2] = p, t[3] = E) : E = t[3];
  const x = E;
  let A;
  t[4] !== a || t[5] !== r || t[6] !== n?.icon ? (A = () => {
    const fe = rlu(a).filter(ke => r === void 0 || ke !== PBi),
      me = n?.icon,
      Ce = me !== void 0 && fe.some(ke => Ccu(ke, me));
    return me !== void 0 && !Ce && (r === void 0 || me !== PBi) ? [me, ...fe] : fe;
  }, t[4] = a, t[5] = r, t[6] = n?.icon, t[7] = A) : A = t[7], n?.icon;
  let M;
  t[8] !== A ? (M = A(), t[8] = A, t[9] = M) : M = t[9];
  const D = M;
  let L;
  t[10] !== D || t[11] !== x ? (L = x.length === 0 ? D : D.filter(fe => uov(fe, x)), t[10] = D, t[11] = x, t[12] = L) : L = t[12];
  const O = L;
  let F;
  t[13] !== O || t[14] !== r ? (F = r === void 0 ? O : [DBi, ...O], t[13] = O, t[14] = r, t[15] = F) : F = t[15];
  const H = F;
  let B;
  t[16] !== H.length ? (B = Ssv(H.length, hlu), t[16] = H.length, t[17] = B) : B = t[17];
  const G = B;
  let j, q;
  t[18] !== p || t[19] !== H.length ? (j = () => {
    if (f.current === p || (f.current = p, H.length === 0)) return;
    const fe = g.current;
    fe?.scrollToRow({
      index: 0,
      align: "start",
      behavior: "instant"
    });
    const me = fe?.element;
    me != null && (me.scrollTop = 0);
  }, q = [H.length, p], t[18] = p, t[19] = H.length, t[20] = j, t[21] = q) : (j = t[20], q = t[21]), tlu(j, q);
  let z;
  t[22] !== b || t[23] !== i || t[24] !== r || t[25] !== s || t[26] !== n ? (z = fe => {
    if (!dov(fe)) return;
    const me = fe.closest("[data-icon-color-picker-option]");
    if (me === null) return;
    const Ce = me.dataset.iconColorPickerOption;
    if (Ce === DBi) {
      n !== void 0 && r !== void 0 && r(), s?.();
      return;
    }
    Ce === void 0 || !d3s(Ce) || (i({
      icon: Ce,
      colorId: b
    }), s?.());
  }, t[22] = b, t[23] = i, t[24] = r, t[25] = s, t[26] = n, t[27] = z) : z = t[27];
  const Y = z;
  let Z;
  t[28] !== Y ? (Z = fe => {
    Y(fe.target);
  }, t[28] = Y, t[29] = Z) : Z = t[29];
  const X = Z;
  let K;
  t[30] !== Y ? (K = fe => {
    fe.key !== "Enter" && fe.key !== " " || (fe.preventDefault(), Y(fe.target));
  }, t[30] = Y, t[31] = K) : K = t[31];
  const Q = K;
  let te;
  t[32] === Symbol.for("react.memo_cache_sentinel") ? (te = fe => l(fe.target.value), t[32] = te) : te = t[32];
  let ee;
  t[33] !== c ? (ee = BD("div", {
    className: "ui-1qhh985 ui-1sy0etr ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-umbfn",
    children: BD("input", {
      ref: v,
      className: "ui-9f619 ui-1lliihq ui-h8yej3 ui-euugli ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-jbqb8w ui-1wd3ewq ui-1acoasx ui-11wthnw ui-1sqdly8 ui-12oo3zp ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-493x5y ui-g31tg3 ui-b6dno7 ui-43mhey ui-ompknl",
      type: "text",
      "aria-label": "Search icons",
      placeholder: "Search icons...",
      value: c,
      onChange: te,
      onKeyDown: pov
    })
  }), t[33] = c, t[34] = ee) : ee = t[34];
  let ne;
  t[35] !== b || t[36] !== i || t[37] !== n ? (ne = plu.map(fe => {
    const me = fe.id === b;
    return BD(Zh, {
      content: fe.label,
      children: c3s("button", {
        type: "button",
        ...Pn(Fcu.cell, f3s[fe.id], me ? v3s[fe.id] : null),
        "aria-label": fe.label,
        "aria-pressed": me,
        "data-selected": me || void 0,
        onClick: () => {
          h(fe.id), n !== void 0 && i({
            icon: n.icon,
            colorId: fe.id
          });
        },
        children: [BD("span", {
          ...Pn(cUe.swatch, glu[fe.id])
        }), me ? BD("span", {
          className: "ui-47corl ui-10l6tqk ui-10a8y8t ui-78zum5 ui-6s0dn4 ui-l56j7k ui-70xvah",
          children: BD(ki, {
            name: "check",
            size: "xs"
          })
        }) : null]
      })
    }, fe.id);
  }), t[35] = b, t[36] = i, t[37] = n, t[38] = ne) : ne = t[38];
  let oe;
  t[39] !== ne ? (oe = BD("fieldset", {
    className: "ui-rvj5dj ui-1is1m60 ui-6s0dn4 ui-5cdhqx ui-euugli ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    "aria-label": "Icon color",
    children: BD(N4t, {
      children: ne
    })
  }), t[39] = ne, t[40] = oe) : oe = t[40];
  let ce;
  t[41] === Symbol.for("react.memo_cache_sentinel") ? (ce = BD("div", {
    className: "ui-jm9jq1 ui-2lah0s ui-8nignz ui-v5sl7z ui-1qmjd7y",
    "aria-hidden": !0
  }), t[41] = ce) : ce = t[41];
  let le;
  t[42] !== b ? (le = Pn(cUe.iconScroll, g3s[b]), t[42] = b, t[43] = le) : le = t[43];
  let ue;
  t[44] !== H || t[45] !== X || t[46] !== Q || t[47] !== G || t[48] !== n?.icon ? (ue = H.length > 0 ? BD("div", {
    role: "listbox",
    "aria-label": "Icons",
    onClick: X,
    onKeyDown: Q,
    style: {
      height: G
    },
    children: BD(Bcu, {
      height: G,
      icons: H,
      listRef: g,
      selectedIcon: n?.icon
    })
  }) : BD("div", {
    className: "ui-78zum5 ui-1lfmsv0 ui-6s0dn4 ui-l56j7k ui-4b2ntj",
    children: BD($s, {
      size: "sm",
      color: "tertiary",
      children: "No icons found"
    })
  }), t[44] = H, t[45] = X, t[46] = Q, t[47] = G, t[48] = n?.icon, t[49] = ue) : ue = t[49];
  let de;
  t[50] !== b || t[51] !== le || t[52] !== ue ? (de = BD("div", {
    "data-icon-color-picker-tint": b,
    ...le,
    children: ue
  }), t[50] = b, t[51] = le, t[52] = ue, t[53] = de) : de = t[53];
  let pe;
  return t[54] !== ee || t[55] !== oe || t[56] !== de ? (pe = c3s("div", {
    className: "ui-78zum5 ui-h8yej3 ui-dt5ytf ui-6ikm8r ui-10wlt62",
    children: [ee, oe, ce, de]
  }), t[54] = ee, t[55] = oe, t[56] = de, t[57] = pe) : pe = t[57], pe;
}
function pov(e) {
  e.key !== "Escape" && e.key !== "Tab" && e.stopPropagation();
}
function mov(e) {
  const t = vSt(2);
  let n;
  return t[0] !== e ? (n = BD("div", {
    className: "ui-78zum5 ui-dt5ytf ui-6ikm8r ui-10wlt62 ui-165vjil",
    children: BD(hov, {
      ...e
    })
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function gov(e) {
  const t = vSt(6),
    {
      value: n,
      triggerSize: i,
      triggerVariant: r,
      placeholder: s,
      "aria-label": o
    } = e,
    a = o === void 0 ? "Edit icon color" : o;
  let c;
  return t[0] !== a || t[1] !== s || t[2] !== i || t[3] !== r || t[4] !== n ? (c = BD(_3s, {
    value: n,
    triggerSize: i,
    triggerVariant: r,
    placeholder: s,
    "aria-label": a,
    disabled: !0
  }), t[0] = a, t[1] = s, t[2] = i, t[3] = r, t[4] = n, t[5] = c) : c = t[5], c;
}
function fov(e) {
  const t = vSt(25),
    {
      value: n,
      onChange: i,
      onDone: r,
      icons: s,
      "aria-label": o,
      popoverLabel: a,
      finalFocus: c,
      placement: l,
      offset: u,
      triggerSize: h,
      triggerVariant: p,
      placeholder: g
    } = e,
    f = o === void 0 ? "Edit icon color" : o,
    v = a === void 0 ? "Icon color picker" : a,
    b = l === void 0 ? "bottom-start" : l,
    y = u === void 0 ? 4 : u,
    w = h === void 0 ? "default" : h,
    E = p === void 0 ? "default" : p,
    x = g === void 0 ? !1 : g,
    [A, M] = l3s(!1);
  let D;
  t[0] !== f || t[1] !== x || t[2] !== w || t[3] !== E || t[4] !== n ? (D = BD(T1e.Trigger, {
    render: BD(_3s, {
      value: n,
      triggerSize: w,
      triggerVariant: E,
      placeholder: x,
      "aria-label": f
    })
  }), t[0] = f, t[1] = x, t[2] = w, t[3] = E, t[4] = n, t[5] = D) : D = t[5];
  let L, O;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (O = [cUe.popover, BZe.border], L = {
    [slu]: !0
  }, t[6] = L, t[7] = O) : (L = t[6], O = t[7]);
  let F;
  t[8] !== r ? (F = () => {
    r?.(), M(!1);
  }, t[8] = r, t[9] = F) : F = t[9];
  let H;
  t[10] !== s || t[11] !== i || t[12] !== F || t[13] !== n ? (H = BD("div", {
    ...L,
    children: BD(mov, {
      value: n,
      icons: s,
      onChange: i,
      onDone: F
    })
  }), t[10] = s, t[11] = i, t[12] = F, t[13] = n, t[14] = H) : H = t[14];
  let B;
  t[15] !== c || t[16] !== y || t[17] !== b || t[18] !== v || t[19] !== H ? (B = BD(T1e.Popup, {
    "aria-label": v,
    finalFocus: c,
    offset: y,
    placement: b,
    surfaceStyle: O,
    children: H
  }), t[15] = c, t[16] = y, t[17] = b, t[18] = v, t[19] = H, t[20] = B) : B = t[20];
  let G;
  return t[21] !== A || t[22] !== B || t[23] !== D ? (G = c3s(T1e.Root, {
    onOpenChange: M,
    open: A,
    children: [D, B]
  }), t[21] = A, t[22] = B, t[23] = D, t[24] = G) : G = t[24], G;
}
function vov(e) {
  const t = vSt(11);
  let n, i;
  if (t[0] !== e ? ({
    disabled: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), i === void 0 ? !1 : i) {
    const o = n["aria-label"];
    let a;
    return t[3] !== n.placeholder || t[4] !== n.triggerSize || t[5] !== n.triggerVariant || t[6] !== n.value || t[7] !== o ? (a = BD(gov, {
      value: n.value,
      triggerSize: n.triggerSize,
      triggerVariant: n.triggerVariant,
      placeholder: n.placeholder,
      "aria-label": o
    }), t[3] = n.placeholder, t[4] = n.triggerSize, t[5] = n.triggerVariant, t[6] = n.value, t[7] = o, t[8] = a) : a = t[8], a;
  }
  let s;
  return t[9] !== n ? (s = BD(fov, {
    ...n
  }), t[9] = n, t[10] = s) : s = t[10], s;
}
var slu,
  olu,
  alu,
  clu,
  llu,
  ulu,
  dlu,
  hlu,
  plu,
  p3s,
  m3s,
  mlu,
  cUe,
  glu,
  g3s,
  flu,
  f3s,
  vlu,
  _lu,
  v3s,
  _3s,
  kAn = W({
    "IconColorPickerPanel.js"() {
      "use strict";

      I(), Ac(), lDe(), v1n(), Tcu(), ksv(), ip(), C2(), O4t(), mw(), HBi(), slu = "data-ui-icon-color-picker-popover", olu = ["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"], alu = D6e, clu = olu, llu = "lightning", ulu = "default", dlu = 338, hlu = dlu - 16, plu = [{
        id: "default",
        label: "Default"
      }, {
        id: "green",
        label: "Green"
      }, {
        id: "cyan",
        label: "Cyan"
      }, {
        id: "blue",
        label: "Blue"
      }, {
        id: "purple",
        label: "Purple"
      }, {
        id: "magenta",
        label: "Magenta"
      }, {
        id: "orange",
        label: "Orange"
      }, {
        id: "yellow",
        label: "Yellow"
      }, {
        id: "red",
        label: "Red"
      }, {
        id: "brand",
        label: "Brand"
      }], p3s = ["code", "terminal", "bug", "git-branch", "brackets-curly", "chip", "folder", "book-open", "file-text", "files", "library", "globe", "browser", "link", "chat-bubbles", "envelope", "megaphone", "paperplane", "briefcase", "calendar", "board-kanban", "list-todo", "target", "flag", "database", "chart-bars", "graph-line", "table", "atom", "beaker", "microscope", "brain", "palette", "brush", "camera", "image", "music", "magic-wand", "cloud", "server", "shield", "lightning", "rocket", "sparkle", "star", "moon", "heart", "smiley-happy"], mlu = rlu(D6e.filter(ilu)), cUe = {
        trigger: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-jst10v",
          kZKoxP: "ui-170hpbr",
          kmuXW: "ui-2lah0s",
          kkrTdU: "ui-1ypdohk ui-tgyt42",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-1043rbw",
          kWkggS: "ui-1ciwos8",
          kMwMTN: "ui-1mh7f6w",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k1ekBW: "ui-s2xxs2",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          kGVxlE: "ui-1gnnqk1 ui-23750h",
          kSiTet: "ui-1hc1fzr ui-ijokvz",
          $$css: !0
        },
        triggerBare: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          keTefX: "ui-1adsbrk",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1mh7f6w ui-wtkblp",
          $$css: !0
        },
        triggerPlaceholder: {
          kMwMTN: "ui-1lbmi28 ui-5408cx",
          $$css: !0
        },
        triggerLarge: {
          kzqmXN: "ui-1niwmkg",
          kZKoxP: "ui-f2gx5w",
          $$css: !0
        },
        triggerXlarge: {
          kzqmXN: "ui-1w4v6el",
          kZKoxP: "ui-e48kcg",
          $$css: !0
        },
        popover: {
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-165vjil",
          ks0D6T: "ui-1x1rfll",
          kskxy: "ui-2so1p5",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          kaIpWk: "ui-1m7fhj7",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kWkggS: "ui-f1vpex",
          kMwMTN: "ui-1wd3ewq",
          kGVxlE: "ui-1ep8fdt",
          kfSwDN: "ui-87ps6o",
          kY4cRS: "ui-lvsv26",
          k6sLGO: "ui-1q1rmc8",
          k3aq6I: "ui-17dzmu4",
          kgyCeQ: "ui-lp1x4z",
          kdrBUz: "ui-7iibnf",
          kHBbk8: "ui-c8icb0",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          $$css: !0
        },
        iconScroll: {
          kB7OPa: "ui-9f619",
          kskxy: "ui-1atetza",
          kORKVm: "ui-10wlt62",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        swatch: {
          kfzvcC: "ui-47corl",
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kmuXW: "ui-2lah0s",
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        }
      }, glu = {
        default: {
          kWkggS: "ui-1wwcp47",
          $$css: !0
        },
        green: {
          kWkggS: "ui-15xcjd2",
          $$css: !0
        },
        cyan: {
          kWkggS: "ui-1hnk832",
          $$css: !0
        },
        blue: {
          kWkggS: "ui-1b558e3",
          $$css: !0
        },
        purple: {
          kWkggS: "ui-115tbk9",
          $$css: !0
        },
        magenta: {
          kWkggS: "ui-4v5wj8",
          $$css: !0
        },
        orange: {
          kWkggS: "ui-4nxgu2",
          $$css: !0
        },
        yellow: {
          kWkggS: "ui-1lrqy4w",
          $$css: !0
        },
        red: {
          kWkggS: "ui-1szgyur",
          $$css: !0
        },
        brand: {
          kWkggS: "ui-p380qn",
          $$css: !0
        }
      }, g3s = {
        default: {
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        green: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        cyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        },
        blue: {
          kMwMTN: "ui-101qeuz",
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
        orange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        yellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        red: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        brand: {
          kMwMTN: "ui-v3vxec",
          $$css: !0
        }
      }, flu = {
        default: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        green: {
          kMwMTN: "ui-zojsrl",
          $$css: !0
        },
        cyan: {
          kMwMTN: "ui-3fjyyo",
          $$css: !0
        },
        blue: {
          kMwMTN: "ui-1aiu0x6",
          $$css: !0
        },
        purple: {
          kMwMTN: "ui-1g22z9o",
          $$css: !0
        },
        magenta: {
          kMwMTN: "ui-1dg4jef",
          $$css: !0
        },
        orange: {
          kMwMTN: "ui-1tjp6kz",
          $$css: !0
        },
        yellow: {
          kMwMTN: "ui-wvu860",
          $$css: !0
        },
        red: {
          kMwMTN: "ui-1shbiay",
          $$css: !0
        },
        brand: {
          kMwMTN: "ui-847u09",
          $$css: !0
        }
      }, f3s = {
        default: {
          kWkggS: "ui-jbqb8w ui-qjnua1",
          $$css: !0
        },
        green: {
          kWkggS: "ui-jbqb8w ui-114h9k8",
          $$css: !0
        },
        cyan: {
          kWkggS: "ui-jbqb8w ui-1n539p5",
          $$css: !0
        },
        blue: {
          kWkggS: "ui-jbqb8w ui-8glhz7",
          $$css: !0
        },
        purple: {
          kWkggS: "ui-jbqb8w ui-1ir8tl1",
          $$css: !0
        },
        magenta: {
          kWkggS: "ui-jbqb8w ui-1i9qtiz",
          $$css: !0
        },
        orange: {
          kWkggS: "ui-jbqb8w ui-1yo4qme",
          $$css: !0
        },
        yellow: {
          kWkggS: "ui-jbqb8w ui-1s7e4bb",
          $$css: !0
        },
        red: {
          kWkggS: "ui-jbqb8w ui-1edmyzl",
          $$css: !0
        },
        brand: {
          kWkggS: "ui-jbqb8w ui-1uq3evk",
          $$css: !0
        }
      }, vlu = {
        default: {
          kWkggS: "ui-i07v4r ui-1sjiwpj",
          $$css: !0
        }
      }, _lu = {
        default: {
          kWkggS: "ui-jbqb8w ui-1sjiwpj",
          $$css: !0
        }
      }, v3s = {
        default: {
          kWkggS: "ui-flfp0o ui-qjnua1",
          $$css: !0
        },
        green: {
          kWkggS: "ui-1buh4up ui-114h9k8",
          $$css: !0
        },
        cyan: {
          kWkggS: "ui-118nwij ui-1n539p5",
          $$css: !0
        },
        blue: {
          kWkggS: "ui-162gavy ui-8glhz7",
          $$css: !0
        },
        purple: {
          kWkggS: "ui-f7e430 ui-1ir8tl1",
          $$css: !0
        },
        magenta: {
          kWkggS: "ui-1u8ew47 ui-1i9qtiz",
          $$css: !0
        },
        orange: {
          kWkggS: "ui-16tgz1k ui-1yo4qme",
          $$css: !0
        },
        yellow: {
          kWkggS: "ui-1xvwvse ui-1s7e4bb",
          $$css: !0
        },
        red: {
          kWkggS: "ui-1xnwcy6 ui-1edmyzl",
          $$css: !0
        },
        brand: {
          kWkggS: "ui-19ekdza ui-1uq3evk",
          $$css: !0
        }
      }, _3s = aov(function (t, n) {
        const i = vSt(25);
        let r, s, o, a, c, l, u;
        i[0] !== t ? ({
          value: u,
          triggerSize: o,
          triggerVariant: a,
          placeholder: c,
          "aria-label": r,
          disabled: s,
          ...l
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l, i[7] = u) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6], u = i[7]);
        const h = o === void 0 ? "default" : o,
          p = a === void 0 ? "default" : a,
          g = c === void 0 ? !1 : c,
          f = h === "large" || h === "xlarge",
          v = p === "bare";
        let b;
        i[8] !== v || i[9] !== f || i[10] !== g || i[11] !== h || i[12] !== u ? (b = Pn(cUe.trigger, !v && h === "large" && cUe.triggerLarge, !v && h === "xlarge" && cUe.triggerXlarge, v ? cUe.triggerBare : f ? u.colorId === "default" ? _lu.default : f3s[u.colorId] : u.colorId === "default" ? vlu.default : v3s[u.colorId], g && cUe.triggerPlaceholder), i[8] = v, i[9] = f, i[10] = g, i[11] = h, i[12] = u, i[13] = b) : b = i[13];
        const y = v ? "base" : h === "xlarge" ? 32 : f ? "2xl" : "lg";
        let w;
        i[14] !== g || i[15] !== y || i[16] !== u ? (w = BD(SAn, {
          value: u,
          placeholder: g,
          size: y
        }), i[14] = g, i[15] = y, i[16] = u, i[17] = w) : w = i[17];
        let E;
        return i[18] !== r || i[19] !== s || i[20] !== n || i[21] !== b || i[22] !== w || i[23] !== l ? (E = BD("button", {
          ref: n,
          type: "button",
          ...b,
          "aria-label": r,
          disabled: s,
          ...l,
          children: w
        }), i[18] = r, i[19] = s, i[20] = n, i[21] = b, i[22] = w, i[23] = l, i[24] = E) : E = i[24], E;
      });
    }
  });
import { jsx as blu, jsxs as _ov } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as bov } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ylu(e) {
  const t = bov(8),
    {
      appearance: n,
      children: i
    } = e;
  let r;
  t[0] !== n.colorId ? (r = Pn(Slu.root, g3s[n.colorId]), t[0] = n.colorId, t[1] = r) : r = t[1];
  let s;
  t[2] !== n.icon ? (s = blu("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-amitd3 ui-2lah0s ui-1f1oiij",
    children: blu(ki, {
      name: n.icon,
      size: "sm"
    })
  }), t[2] = n.icon, t[3] = s) : s = t[3];
  let o;
  return t[4] !== i || t[5] !== r || t[6] !== s ? (o = _ov("span", {
    ...r,
    "data-command-chip-badge": "",
    children: [s, i]
  }), t[4] = i, t[5] = r, t[6] = s, t[7] = o) : o = t[7], o;
}
var Slu,
  klu = W({
    "SkillCommandBadge.js"() {
      "use strict";

      I(), Ac(), kAn(), ip(), Slu = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-1pha0wt",
          kXLuUW: "ui-11njtxf",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        }
      };
    }
  });
function wlu(e) {
  return e.nodeType === Node.ELEMENT_NODE;
}
function yov(e) {
  return wlu(e) && Tlu.has(e.nodeName);
}
function Clu(e) {
  if (e.nodeType === Node.TEXT_NODE) return e.nodeValue ?? "";
  if (!wlu(e)) return "";
  if (e.nodeName === "BR") return `
`;
  let t = "";
  return e.childNodes.forEach(n => {
    t += Clu(n);
  }), t;
}
function b3s(e, t) {
  let n = null;
  const i = () => {
    n !== null && (t.push(...n.split(`
`)), n = null);
  };
  e.childNodes.forEach(r => {
    if (!yov(r)) {
      n = (n ?? "") + Clu(r);
      return;
    }
    if (i(), r.nodeName === "P") {
      if (r.hasAttribute(y3s)) {
        t.push("");
        return;
      }
      const s = t.length;
      b3s(r, t), t.length === s && t.push("");
      return;
    }
    b3s(r, t);
  }), i();
}
function Sov(e, t) {
  if (!t || t.rangeCount !== 1) return null;
  const n = t.getRangeAt(0);
  if (n.collapsed || !e.contains(n.startContainer) || !e.contains(n.endContainer)) return null;
  const i = [];
  return b3s(n.cloneContents(), i), i.join(`
`);
}
var y3s,
  Tlu,
  kov = W({
    "promptInputStaticClipboardSerialize.js"() {
      "use strict";

      I(), y3s = "data-prompt-blank-paragraph", Tlu = new Set(["P", "DIV", "UL", "OL", "LI"]);
    }
  });
function w7t(e) {
  return `/${e}`;
}
function S3s(e) {
  const t = String(e.name ?? ""),
    n = typeof e.displayName == "string" ? e.displayName.trim() : "";
  return vJe(e.badgeAppearance) ? n || t : w7t(n || t);
}
function wov(e) {
  if (e.type === "skill") return !0;
  if (e.type === "command" || e.type == null) {
    const t = e.id ?? "";
    return t.startsWith("command-") || t.startsWith("mcp-");
  }
  return !1;
}
function Elu(e, t, n) {
  return t ? n ? n(e) : wov(e) : !1;
}
var $_e,
  _Je = W({
    "command-chip-shared.js"() {
      "use strict";

      I(), kAn(), $_e = "commandNode";
    }
  });
import { jsx as MR, jsxs as Ilu, Fragment as Cov } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as k3s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as wAn } from "./react-runtime/react/esm-index-production.js";
function Tov(e) {
  try {
    const t = new URL(e.trim());
    return t.protocol === "http:" || t.protocol === "https:";
  } catch {
    return !1;
  }
}
function Eov(e, t, n, i) {
  return !t || t.length === 0 ? MR(wAn, {
    children: e
  }, `${n}-text`) : t.reduceRight((r, s, o) => {
    const a = `${n}-mark-${o}`;
    switch (s.type) {
      case "bold":
        return MR("strong", {
          children: r
        }, a);
      case "italic":
        return MR("em", {
          children: r
        }, a);
      case "strike":
        return MR("s", {
          children: r
        }, a);
      case "code":
        return MR("code", {
          children: r
        }, a);
      case "link":
        {
          const c = typeof s.attrs?.href == "string" ? s.attrs.href : void 0;
          if (!c || !Tov(c)) return MR(wAn, {
            children: r
          }, a);
          const l = i.onLinkClick,
            u = {
              className: "ui-l1v4ol ui-krqix3 ui-67bb7w ui-1ypdohk ui-1bi1pm6 ui-4ao1vk ui-cwn6ta ui-42qtjs ui-5pb957 ui-1mmyrcj ui-149t747 ui-1hcev8z ui-mdzwqd ui-5uf1rp ui-jbqb8w ui-yrwzsf ui-s2xxs2 ui-g3p6pi ui-wji4o3"
            };
          return MR("a", {
            href: c,
            className: ri("ui-prompt-input-link", u.className),
            style: u.style,
            target: "_blank",
            rel: "noopener noreferrer nofollow",
            onClick: l ? h => {
              l(h.nativeEvent, c);
            } : void 0,
            onAuxClick: l ? h => {
              h.button === 1 && l(h.nativeEvent, c);
            } : void 0,
            children: r
          }, a);
        }
      default:
        return MR(wAn, {
          children: r
        }, a);
    }
  }, e);
}
function Iov(e) {
  const t = k3s(40),
    {
      attrs: n,
      mentionChipResolve: i,
      onMentionChipAction: r,
      isMentionChipClickable: s,
      onMentionChipContextMenu: o,
      wrapMentionChip: a
    } = e;
  let c, l, u, h;
  if (t[0] !== n || t[1] !== s || t[2] !== i || t[3] !== r) {
    u = GFs(n), c = (i ?? EPe)(u);
    const F = (c.tooltipText ?? c.primaryText).trim();
    l = c.tooltipContent ? void 0 : F, h = c.action.kind !== "noop" && !!r && (s?.(c.action) ?? !0), t[0] = n, t[1] = s, t[2] = i, t[3] = r, t[4] = c, t[5] = l, t[6] = u, t[7] = h;
  } else c = t[4], l = t[5], u = t[6], h = t[7];
  const p = h;
  let g;
  t[8] !== c.action || t[9] !== r ? (g = F => {
    r?.(c.action, {
      metaKey: F.metaKey,
      ctrlKey: F.ctrlKey
    });
  }, t[8] = c.action, t[9] = r, t[10] = g) : g = t[10];
  const f = g;
  let v;
  t[11] !== c || t[12] !== o || t[13] !== u ? (v = F => {
    o?.(F.nativeEvent, c, u) === !0 && (F.preventDefault(), F.stopPropagation());
  }, t[11] = c, t[12] = o, t[13] = u, t[14] = v) : v = t[14];
  const b = v,
    y = p ? f : void 0;
  let w;
  t[15] !== c.icon || t[16] !== c.iconColor ? (w = MR(Nde.Icon, {
    children: MR(Nde.Glyph, {
      icon: c.icon,
      color: c.iconColor
    })
  }), t[15] = c.icon, t[16] = c.iconColor, t[17] = w) : w = t[17];
  let E;
  t[18] !== c.primaryText ? (E = MR(Nde.Label, {
    children: c.primaryText
  }), t[18] = c.primaryText, t[19] = E) : E = t[19];
  let x;
  t[20] !== c.secondaryText ? (x = c.secondaryText ? MR(Nde.Detail, {
    children: c.secondaryText
  }) : null, t[20] = c.secondaryText, t[21] = x) : x = t[21];
  let A;
  t[22] !== c.statusDot ? (A = c.statusDot ? MR(Nde.Status, {
    status: c.statusDot
  }) : null, t[22] = c.statusDot, t[23] = A) : A = t[23];
  let M;
  t[24] !== c.chipColor || t[25] !== b || t[26] !== l || t[27] !== y || t[28] !== w || t[29] !== E || t[30] !== x || t[31] !== A ? (M = Ilu(Nde.Root, {
    "data-type": "mentionNode",
    "data-read-only-mention": "true",
    title: l,
    color: c.chipColor,
    onActivate: y,
    onContextMenu: b,
    children: [w, E, x, A]
  }), t[24] = c.chipColor, t[25] = b, t[26] = l, t[27] = y, t[28] = w, t[29] = E, t[30] = x, t[31] = A, t[32] = M) : M = t[32];
  let D;
  t[33] !== c || t[34] !== M ? (D = MR(ccu, {
    chip: c,
    children: M
  }), t[33] = c, t[34] = M, t[35] = D) : D = t[35];
  const L = D;
  let O;
  return t[36] !== c || t[37] !== L || t[38] !== a ? (O = a ? a(c, L) : L, t[36] = c, t[37] = L, t[38] = a, t[39] = O) : O = t[39], O;
}
function xov(e) {
  const t = k3s(24),
    {
      attrs: n,
      onCommandChipClick: i,
      isCommandChipClickable: r
    } = e,
    s = typeof n?.name == "string" ? n.name : "",
    o = typeof n?.id == "string" ? n.id : "";
  let a, c, l;
  if (t[0] !== n || t[1] !== o || t[2] !== r || t[3] !== s || t[4] !== i) {
    const g = isv(n?.type);
    c = {
      id: o,
      name: s,
      displayName: typeof n?.displayName == "string" ? n.displayName : void 0,
      content: typeof n?.content == "string" ? n.content : "",
      type: g,
      badgeAppearance: vJe(n?.badgeAppearance)
    }, a = Elu(c, i, r), l = c.badgeAppearance ? MR(ylu, {
      appearance: c.badgeAppearance,
      children: S3s(c)
    }) : Ilu(Cov, {
      children: ["/", s]
    }), t[0] = n, t[1] = o, t[2] = r, t[3] = s, t[4] = i, t[5] = a, t[6] = c, t[7] = l;
  } else a = t[5], c = t[6], l = t[7];
  const u = l;
  if (a) {
    let g;
    t[8] === Symbol.for("react.memo_cache_sentinel") ? (g = ri("ui-prompt-input-command-chip", Pn(TPe.root).className), t[8] = g) : g = t[8];
    let f;
    t[9] === Symbol.for("react.memo_cache_sentinel") ? (f = ri("ui-prompt-input-command-chip__label ui-prompt-input-command-chip__label--clickable", Pn(TPe.label, TPe.labelClickable).className), t[9] = f) : f = t[9];
    let v;
    t[10] !== i || t[11] !== c ? (v = w => {
      w.preventDefault(), w.stopPropagation(), i(c);
    }, t[10] = i, t[11] = c, t[12] = v) : v = t[12];
    let b;
    t[13] !== u || t[14] !== f || t[15] !== v ? (b = MR("button", {
      type: "button",
      className: f,
      onClick: v,
      children: u
    }), t[13] = u, t[14] = f, t[15] = v, t[16] = b) : b = t[16];
    let y;
    return t[17] !== g || t[18] !== b ? (y = MR("span", {
      className: g,
      children: b
    }), t[17] = g, t[18] = b, t[19] = y) : y = t[19], y;
  }
  let h;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (h = ri("ui-prompt-input-command-chip", Pn(TPe.root).className), t[20] = h) : h = t[20];
  let p;
  return t[21] !== u || t[22] !== h ? (p = MR("span", {
    className: h,
    children: u
  }), t[21] = u, t[22] = h, t[23] = p) : p = t[23], p;
}
function Aov(e) {
  const t = e.clipboardData;
  if (!t) return;
  const n = Sov(e.currentTarget, e.currentTarget.ownerDocument.getSelection());
  n !== null && (e.preventDefault(), t.setData("text/plain", n));
}
function xlu(e, t, n) {
  const i = (e.content ?? []).map((r, s) => xlu(r, `${t}-${s}`, n));
  switch (e.type) {
    case "doc":
      return MR(wAn, {
        children: i
      }, t);
    case "paragraph":
      {
        const r = {
            className: "ui-1lliihq ui-1yf9qkh ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b"
          },
          s = i.length === 0;
        return MR("p", {
          className: r.className,
          style: r.style,
          ...(s ? Alu : void 0),
          children: s ? MR("br", {}, `${t}-blank`) : i
        }, t);
      }
    case "text":
      return Eov(e.text ?? "", e.marks, t, n);
    case "hardBreak":
      return MR("br", {}, t);
    case "bulletList":
      return MR("ul", {
        ...Pn(hSt.bulletList),
        children: i
      }, t);
    case "orderedList":
      {
        const r = e.attrs?.start;
        return MR("ol", {
          start: typeof r == "number" && r !== 1 ? r : void 0,
          ...Pn(hSt.orderedList),
          children: i
        }, t);
      }
    case "listItem":
      return MR("li", {
        ...Pn(hSt.listItem),
        children: i
      }, t);
    case "mention":
    case "mentionNode":
      return MR(Iov, {
        attrs: e.attrs,
        mentionChipResolve: n.mentionChipResolve,
        onMentionChipAction: n.onMentionChipAction,
        isMentionChipClickable: n.isMentionChipClickable,
        onMentionChipContextMenu: n.onMentionChipContextMenu,
        wrapMentionChip: n.wrapMentionChip
      }, t);
    case "commandNode":
      return MR(xov, {
        attrs: e.attrs,
        onCommandChipClick: n.onCommandChipClick,
        isCommandChipClickable: n.isCommandChipClickable
      }, t);
    default:
      return MR(wAn, {
        children: i
      }, t);
  }
}
function Rov(e) {
  const t = k3s(29),
    {
      doc: n,
      className: i,
      editorClassName: r,
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: c,
      wrapMentionChip: l,
      onCommandChipClick: u,
      isCommandChipClickable: h,
      onLinkClick: p
    } = e;
  let g;
  t[0] !== i ? (g = qr({
    rootClass: "ui-prompt-input-tiptap-readonly",
    stylexStyles: [Rlu.root, OFs.listNesting],
    className: i
  }), t[0] = i, t[1] = g) : g = t[1];
  const f = g;
  let v, b, y, w, E, x;
  if (t[2] !== f.className || t[3] !== f.style || t[4] !== n || t[5] !== r || t[6] !== h || t[7] !== a || t[8] !== s || t[9] !== u || t[10] !== p || t[11] !== o || t[12] !== c || t[13] !== l) {
    const D = {
        className: "ui-1lliihq ui-1yf9qkh ui-2lwn1j ui-7ab17h ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1rea2x4 ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-1qlqyl8 ui-15bjb6t ui-1heor9g ui-jbqb8w"
      },
      L = hrv(n);
    w = f.className, E = f.style, x = Aov, v = ri("ui-prompt-input-tiptap-readonly__content", "ui-prompt-input-editor__input", D.className, r), b = D.style, y = xlu(L, "root", {
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: c,
      wrapMentionChip: l,
      onCommandChipClick: u,
      isCommandChipClickable: h,
      onLinkClick: p
    }), t[2] = f.className, t[3] = f.style, t[4] = n, t[5] = r, t[6] = h, t[7] = a, t[8] = s, t[9] = u, t[10] = p, t[11] = o, t[12] = c, t[13] = l, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x;
  } else v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19];
  let A;
  t[20] !== v || t[21] !== b || t[22] !== y ? (A = MR("div", {
    className: v,
    style: b,
    children: y
  }), t[20] = v, t[21] = b, t[22] = y, t[23] = A) : A = t[23];
  let M;
  return t[24] !== w || t[25] !== E || t[26] !== x || t[27] !== A ? (M = MR("div", {
    className: w,
    style: E,
    onCopy: x,
    children: A
  }), t[24] = w, t[25] = E, t[26] = x, t[27] = A, t[28] = M) : M = t[28], M;
}
var Alu,
  Rlu,
  Mov = W({
    "PromptInputTipTapStaticReadOnly.js"() {
      "use strict";

      I(), Ac(), fAn(), FFs(), Tf(), qau(), ocu(), lcu(), ABi(), pJe(), wcu(), klu(), kov(), kAn(), _Je(), yh(), Alu = {
        [y3s]: ""
      }, Rlu = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          ks0D6T: "ui-193iq5w",
          k1xSpc: "ui-1lliihq ui-880zt1",
          kGNEyG: "ui-xj8w0f",
          khDVqt: "ui-sm89cj",
          $$css: !0
        }
      };
    }
  });
import { jsx as Dov } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Pov } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mlu(e) {
  if (typeof e == "object" && e !== null && e.type === "doc") return e;
  if (typeof e != "string" || e.length === 0) return null;
  try {
    const t = JSON.parse(e);
    if (typeof t == "object" && t !== null && t.type === "doc") return t;
  } catch {
    return null;
  }
  return null;
}