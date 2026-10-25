var nAa,
  x_i,
  bfp,
  yfp,
  Sfp,
  kfp,
  wfp,
  Cfp,
  Tfp,
  Q0n,
  iAa,
  Ajr,
  nst,
  Efp,
  A_i,
  Ifp,
  rAa,
  xfp,
  Afp,
  sAa,
  oAa,
  R_i = L({
    "IconColorPickerPanel.js"() {
      "use strict";

      E(), Za(), jHe(), F1n(), Lxa(), UyS(), xd(), tL(), Cjt(), Ob(), X0n(), nAa = "data-ui-icon-color-picker-popover", x_i = ["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"], bfp = UHe, yfp = x_i, Sfp = "lightning", kfp = "default", wfp = 338, Cfp = wfp - 16, Tfp = [{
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
      }], Q0n = ["code", "terminal", "bug", "git-branch", "brackets-curly", "chip", "folder", "book-open", "file-text", "files", "library", "globe", "browser", "link", "chat-bubbles", "envelope", "megaphone", "paperplane", "briefcase", "calendar", "board-kanban", "list-todo", "target", "flag", "database", "chart-bars", "graph-line", "table", "atom", "beaker", "microscope", "brain", "palette", "brush", "camera", "image", "music", "magic-wand", "cloud", "server", "shield", "lightning", "rocket", "sparkle", "star", "moon", "heart", "smiley-happy"], Ajr = eAa(UHe.filter(ffp)), nst = {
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
      }, Efp = {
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
      }, A_i = {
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
      }, Ifp = {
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
      }, rAa = {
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
      }, xfp = {
        default: {
          kWkggS: "ui-i07v4r ui-1sjiwpj",
          $$css: !0
        }
      }, Afp = {
        default: {
          kWkggS: "ui-jbqb8w ui-1sjiwpj",
          $$css: !0
        }
      }, sAa = {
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
      }, oAa = C1S(function (e, n) {
        const i = H0t(25);
        let r, s, o, a, l, c, u;
        i[0] !== e ? ({
          value: u,
          triggerSize: o,
          triggerVariant: a,
          placeholder: l,
          "aria-label": r,
          disabled: s,
          ...c
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c, i[7] = u) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6], u = i[7]);
        const d = o === void 0 ? "default" : o,
          h = a === void 0 ? "default" : a,
          p = l === void 0 ? !1 : l,
          f = d === "large" || d === "xlarge",
          g = h === "bare";
        let _;
        i[8] !== g || i[9] !== f || i[10] !== p || i[11] !== d || i[12] !== u ? (_ = yn(nst.trigger, !g && d === "large" && nst.triggerLarge, !g && d === "xlarge" && nst.triggerXlarge, g ? nst.triggerBare : f ? u.colorId === "default" ? Afp.default : rAa[u.colorId] : u.colorId === "default" ? xfp.default : sAa[u.colorId], p && nst.triggerPlaceholder), i[8] = g, i[9] = f, i[10] = p, i[11] = d, i[12] = u, i[13] = _) : _ = i[13];
        const b = g ? "base" : d === "xlarge" ? 32 : f ? "2xl" : "lg";
        let y;
        i[14] !== p || i[15] !== b || i[16] !== u ? (y = eN(Lne, {
          value: u,
          placeholder: p,
          size: b
        }), i[14] = p, i[15] = b, i[16] = u, i[17] = y) : y = i[17];
        let S;
        return i[18] !== r || i[19] !== s || i[20] !== n || i[21] !== _ || i[22] !== y || i[23] !== c ? (S = eN("button", {
          ref: n,
          type: "button",
          ..._,
          "aria-label": r,
          disabled: s,
          ...c,
          children: y
        }), i[18] = r, i[19] = s, i[20] = n, i[21] = _, i[22] = y, i[23] = c, i[24] = S) : S = i[24], S;
      });
    }
  });
import { jsx as Rfp, jsxs as M1S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as D1S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Pfp(t) {
  const e = D1S(8),
    {
      appearance: n,
      children: i
    } = t;
  let r;
  e[0] !== n.colorId ? (r = yn(Mfp.root, A_i[n.colorId]), e[0] = n.colorId, e[1] = r) : r = e[1];
  let s;
  e[2] !== n.icon ? (s = Rfp("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-amitd3 ui-2lah0s ui-1f1oiij",
    children: Rfp($t, {
      name: n.icon,
      size: "sm"
    })
  }), e[2] = n.icon, e[3] = s) : s = e[3];
  let o;
  return e[4] !== i || e[5] !== r || e[6] !== s ? (o = M1S("span", {
    ...r,
    "data-command-chip-badge": "",
    children: [s, i]
  }), e[4] = i, e[5] = r, e[6] = s, e[7] = o) : o = e[7], o;
}
var Mfp,
  Dfp = L({
    "SkillCommandBadge.js"() {
      "use strict";

      E(), Za(), R_i(), xd(), Mfp = {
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
function Nfp(t) {
  return t.nodeType === Node.ELEMENT_NODE;
}
function N1S(t) {
  return Nfp(t) && Ofp.has(t.nodeName);
}
function Lfp(t) {
  if (t.nodeType === Node.TEXT_NODE) return t.nodeValue ?? "";
  if (!Nfp(t)) return "";
  if (t.nodeName === "BR") return `
`;
  let e = "";
  return t.childNodes.forEach(n => {
    e += Lfp(n);
  }), e;
}
function aAa(t, e) {
  let n = null;
  const i = () => {
    n !== null && (e.push(...n.split(`
`)), n = null);
  };
  t.childNodes.forEach(r => {
    if (!N1S(r)) {
      n = (n ?? "") + Lfp(r);
      return;
    }
    if (i(), r.nodeName === "P") {
      if (r.hasAttribute(lAa)) {
        e.push("");
        return;
      }
      const s = e.length;
      aAa(r, e), e.length === s && e.push("");
      return;
    }
    aAa(r, e);
  }), i();
}
function L1S(t, e) {
  if (!e || e.rangeCount !== 1) return null;
  const n = e.getRangeAt(0);
  if (n.collapsed || !t.contains(n.startContainer) || !t.contains(n.endContainer)) return null;
  const i = [];
  return aAa(n.cloneContents(), i), i.join(`
`);
}
var lAa,
  Ofp,
  O1S = L({
    "promptInputStaticClipboardSerialize.js"() {
      "use strict";

      E(), lAa = "data-prompt-blank-paragraph", Ofp = new Set(["P", "DIV", "UL", "OL", "LI"]);
    }
  });
function Z0n(t) {
  return `/${t}`;
}
function cAa(t) {
  const e = String(t.name ?? ""),
    n = typeof t.displayName == "string" ? t.displayName.trim() : "";
  return fGe(t.badgeAppearance) ? n || e : Z0n(n || e);
}
function F1S(t) {
  if (t.type === "skill") return !0;
  if (t.type === "command" || t.type == null) {
    const e = t.id ?? "";
    return e.startsWith("command-") || e.startsWith("mcp-");
  }
  return !1;
}
function Ffp(t, e, n) {
  return e ? n ? n(t) : F1S(t) : !1;
}
var Ghe,
  ist = L({
    "command-chip-shared.js"() {
      "use strict";

      E(), R_i(), Ghe = "commandNode";
    }
  });
import { jsx as tN, jsxs as Bfp, Fragment as B1S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uAa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as P_i } from "./react-runtime/react/esm-index-production.js";
function U1S(t) {
  try {
    const e = new URL(t.trim());
    return e.protocol === "http:" || e.protocol === "https:";
  } catch {
    return !1;
  }
}
function j1S(t, e, n, i) {
  return !e || e.length === 0 ? tN(P_i, {
    children: t
  }, `${n}-text`) : e.reduceRight((r, s, o) => {
    const a = `${n}-mark-${o}`;
    switch (s.type) {
      case "bold":
        return tN("strong", {
          children: r
        }, a);
      case "italic":
        return tN("em", {
          children: r
        }, a);
      case "strike":
        return tN("s", {
          children: r
        }, a);
      case "code":
        return tN("code", {
          children: r
        }, a);
      case "link":
        {
          const l = typeof s.attrs?.href == "string" ? s.attrs.href : void 0;
          if (!l || !U1S(l)) return tN(P_i, {
            children: r
          }, a);
          const c = i.onLinkClick,
            u = {
              className: "ui-l1v4ol ui-krqix3 ui-67bb7w ui-1ypdohk ui-1bi1pm6 ui-4ao1vk ui-cwn6ta ui-42qtjs ui-5pb957 ui-1mmyrcj ui-149t747 ui-1hcev8z ui-mdzwqd ui-5uf1rp ui-jbqb8w ui-yrwzsf ui-s2xxs2 ui-g3p6pi ui-wji4o3"
            };
          return tN("a", {
            href: l,
            className: pi("ui-prompt-input-link", u.className),
            style: u.style,
            target: "_blank",
            rel: "noopener noreferrer nofollow",
            onClick: c ? d => {
              c(d.nativeEvent, l);
            } : void 0,
            onAuxClick: c ? d => {
              d.button === 1 && c(d.nativeEvent, l);
            } : void 0,
            children: r
          }, a);
        }
      default:
        return tN(P_i, {
          children: r
        }, a);
    }
  }, t);
}
function $1S(t) {
  const e = uAa(40),
    {
      attrs: n,
      mentionChipResolve: i,
      onMentionChipAction: r,
      isMentionChipClickable: s,
      onMentionChipContextMenu: o,
      wrapMentionChip: a
    } = t;
  let l, c, u, d;
  if (e[0] !== n || e[1] !== s || e[2] !== i || e[3] !== r) {
    u = C_i(n), l = (i ?? M_e)(u);
    const M = (l.tooltipText ?? l.primaryText).trim();
    c = l.tooltipContent ? void 0 : M, d = l.action.kind !== "noop" && !!r && (s?.(l.action) ?? !0), e[0] = n, e[1] = s, e[2] = i, e[3] = r, e[4] = l, e[5] = c, e[6] = u, e[7] = d;
  } else l = e[4], c = e[5], u = e[6], d = e[7];
  const h = d;
  let p;
  e[8] !== l.action || e[9] !== r ? (p = M => {
    r?.(l.action, {
      metaKey: M.metaKey,
      ctrlKey: M.ctrlKey
    });
  }, e[8] = l.action, e[9] = r, e[10] = p) : p = e[10];
  const f = p;
  let g;
  e[11] !== l || e[12] !== o || e[13] !== u ? (g = M => {
    o?.(M.nativeEvent, l, u) === !0 && (M.preventDefault(), M.stopPropagation());
  }, e[11] = l, e[12] = o, e[13] = u, e[14] = g) : g = e[14];
  const _ = g,
    b = h ? f : void 0;
  let y;
  e[15] !== l.icon || e[16] !== l.iconColor ? (y = tN(wwe.Icon, {
    children: tN(wwe.Glyph, {
      icon: l.icon,
      color: l.iconColor
    })
  }), e[15] = l.icon, e[16] = l.iconColor, e[17] = y) : y = e[17];
  let S;
  e[18] !== l.primaryText ? (S = tN(wwe.Label, {
    children: l.primaryText
  }), e[18] = l.primaryText, e[19] = S) : S = e[19];
  let k;
  e[20] !== l.secondaryText ? (k = l.secondaryText ? tN(wwe.Detail, {
    children: l.secondaryText
  }) : null, e[20] = l.secondaryText, e[21] = k) : k = e[21];
  let w;
  e[22] !== l.statusDot ? (w = l.statusDot ? tN(wwe.Status, {
    status: l.statusDot
  }) : null, e[22] = l.statusDot, e[23] = w) : w = e[23];
  let T;
  e[24] !== l.chipColor || e[25] !== _ || e[26] !== c || e[27] !== b || e[28] !== y || e[29] !== S || e[30] !== k || e[31] !== w ? (T = Bfp(wwe.Root, {
    "data-type": "mentionNode",
    "data-read-only-mention": "true",
    title: c,
    color: l.chipColor,
    onActivate: b,
    onContextMenu: _,
    children: [y, S, k, w]
  }), e[24] = l.chipColor, e[25] = _, e[26] = c, e[27] = b, e[28] = y, e[29] = S, e[30] = k, e[31] = w, e[32] = T) : T = e[32];
  let I;
  e[33] !== l || e[34] !== T ? (I = tN(kmp, {
    chip: l,
    children: T
  }), e[33] = l, e[34] = T, e[35] = I) : I = e[35];
  const A = I;
  let P;
  return e[36] !== l || e[37] !== A || e[38] !== a ? (P = a ? a(l, A) : A, e[36] = l, e[37] = A, e[38] = a, e[39] = P) : P = e[39], P;
}
function H1S(t) {
  const e = uAa(24),
    {
      attrs: n,
      onCommandChipClick: i,
      isCommandChipClickable: r
    } = t,
    s = typeof n?.name == "string" ? n.name : "",
    o = typeof n?.id == "string" ? n.id : "";
  let a, l, c;
  if (e[0] !== n || e[1] !== o || e[2] !== r || e[3] !== s || e[4] !== i) {
    const p = Lmp(n?.type);
    l = {
      id: o,
      name: s,
      displayName: typeof n?.displayName == "string" ? n.displayName : void 0,
      content: typeof n?.content == "string" ? n.content : "",
      type: p,
      badgeAppearance: fGe(n?.badgeAppearance)
    }, a = Ffp(l, i, r), c = l.badgeAppearance ? tN(Pfp, {
      appearance: l.badgeAppearance,
      children: cAa(l)
    }) : Bfp(B1S, {
      children: ["/", s]
    }), e[0] = n, e[1] = o, e[2] = r, e[3] = s, e[4] = i, e[5] = a, e[6] = l, e[7] = c;
  } else a = e[5], l = e[6], c = e[7];
  const u = c;
  if (a) {
    let p;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = pi("ui-prompt-input-command-chip", yn(hGe.root).className), e[8] = p) : p = e[8];
    let f;
    e[9] === Symbol.for("react.memo_cache_sentinel") ? (f = pi("ui-prompt-input-command-chip__label ui-prompt-input-command-chip__label--clickable", yn(hGe.label, hGe.labelClickable).className), e[9] = f) : f = e[9];
    let g;
    e[10] !== i || e[11] !== l ? (g = y => {
      y.preventDefault(), y.stopPropagation(), i(l);
    }, e[10] = i, e[11] = l, e[12] = g) : g = e[12];
    let _;
    e[13] !== u || e[14] !== f || e[15] !== g ? (_ = tN("button", {
      type: "button",
      className: f,
      onClick: g,
      children: u
    }), e[13] = u, e[14] = f, e[15] = g, e[16] = _) : _ = e[16];
    let b;
    return e[17] !== p || e[18] !== _ ? (b = tN("span", {
      className: p,
      children: _
    }), e[17] = p, e[18] = _, e[19] = b) : b = e[19], b;
  }
  let d;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (d = pi("ui-prompt-input-command-chip", yn(hGe.root).className), e[20] = d) : d = e[20];
  let h;
  return e[21] !== u || e[22] !== d ? (h = tN("span", {
    className: d,
    children: u
  }), e[21] = u, e[22] = d, e[23] = h) : h = e[23], h;
}
function W1S(t) {
  const e = t.clipboardData;
  if (!e) return;
  const n = L1S(t.currentTarget, t.currentTarget.ownerDocument.getSelection());
  n !== null && (t.preventDefault(), e.setData("text/plain", n));
}
function Ufp(t, e, n) {
  const i = (t.content ?? []).map((r, s) => Ufp(r, `${e}-${s}`, n));
  switch (t.type) {
    case "doc":
      return tN(P_i, {
        children: i
      }, e);
    case "paragraph":
      {
        const r = {
            className: "ui-1lliihq ui-1yf9qkh ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b"
          },
          s = i.length === 0;
        return tN("p", {
          className: r.className,
          style: r.style,
          ...(s ? $fp : void 0),
          children: s ? tN("br", {}, `${e}-blank`) : i
        }, e);
      }
    case "text":
      return j1S(t.text ?? "", t.marks, e, n);
    case "hardBreak":
      return tN("br", {}, e);
    case "bulletList":
      return tN("ul", {
        ...yn(GHt.bulletList),
        children: i
      }, e);
    case "orderedList":
      {
        const r = t.attrs?.start;
        return tN("ol", {
          start: typeof r == "number" && r !== 1 ? r : void 0,
          ...yn(GHt.orderedList),
          children: i
        }, e);
      }
    case "listItem":
      return tN("li", {
        ...yn(GHt.listItem),
        children: i
      }, e);
    case "mention":
    case "mentionNode":
      return tN($1S, {
        attrs: t.attrs,
        mentionChipResolve: n.mentionChipResolve,
        onMentionChipAction: n.onMentionChipAction,
        isMentionChipClickable: n.isMentionChipClickable,
        onMentionChipContextMenu: n.onMentionChipContextMenu,
        wrapMentionChip: n.wrapMentionChip
      }, e);
    case "commandNode":
      return tN(H1S, {
        attrs: t.attrs,
        onCommandChipClick: n.onCommandChipClick,
        isCommandChipClickable: n.isCommandChipClickable
      }, e);
    default:
      return tN(P_i, {
        children: i
      }, e);
  }
}
function jfp(t) {
  const e = uAa(29),
    {
      doc: n,
      className: i,
      editorClassName: r,
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: l,
      wrapMentionChip: c,
      onCommandChipClick: u,
      isCommandChipClickable: d,
      onLinkClick: h
    } = t;
  let p;
  e[0] !== i ? (p = yr({
    rootClass: "ui-prompt-input-tiptap-readonly",
    stylexStyles: [Hfp.root, Sxa.listNesting],
    className: i
  }), e[0] = i, e[1] = p) : p = e[1];
  const f = p;
  let g, _, b, y, S, k;
  if (e[2] !== f.className || e[3] !== f.style || e[4] !== n || e[5] !== r || e[6] !== d || e[7] !== a || e[8] !== s || e[9] !== u || e[10] !== h || e[11] !== o || e[12] !== l || e[13] !== c) {
    const I = {
        className: "ui-1lliihq ui-1yf9qkh ui-2lwn1j ui-7ab17h ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1rea2x4 ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-1qlqyl8 ui-15bjb6t ui-1heor9g ui-jbqb8w"
      },
      A = MbS(n);
    y = f.className, S = f.style, k = W1S, g = pi("ui-prompt-input-tiptap-readonly__content", "ui-prompt-input-editor__input", I.className, r), _ = I.style, b = Ufp(A, "root", {
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: l,
      wrapMentionChip: c,
      onCommandChipClick: u,
      isCommandChipClickable: d,
      onLinkClick: h
    }), e[2] = f.className, e[3] = f.style, e[4] = n, e[5] = r, e[6] = d, e[7] = a, e[8] = s, e[9] = u, e[10] = h, e[11] = o, e[12] = l, e[13] = c, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k;
  } else g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19];
  let w;
  e[20] !== g || e[21] !== _ || e[22] !== b ? (w = tN("div", {
    className: g,
    style: _,
    children: b
  }), e[20] = g, e[21] = _, e[22] = b, e[23] = w) : w = e[23];
  let T;
  return e[24] !== y || e[25] !== S || e[26] !== k || e[27] !== w ? (T = tN("div", {
    className: y,
    style: S,
    onCopy: k,
    children: w
  }), e[24] = y, e[25] = S, e[26] = k, e[27] = w, e[28] = T) : T = e[28], T;
}
var $fp,
  Hfp,
  Wfp = L({
    "PromptInputTipTapStaticReadOnly.js"() {
      "use strict";

      E(), Za(), S_i(), kxa(), rv(), lmp(), ymp(), wmp(), pjr(), B0t(), Dxa(), Dfp(), O1S(), R_i(), ist(), Zu(), $fp = {
        [lAa]: ""
      }, Hfp = {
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
import { jsx as G1S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as q1S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Rjr(t) {
  if (typeof t == "object" && t !== null && t.type === "doc") return t;
  if (typeof t != "string" || t.length === 0) return null;
  try {
    const e = JSON.parse(t);
    if (typeof e == "object" && e !== null && e.type === "doc") return e;
  } catch {
    return null;
  }
  return null;
}
function KHt(t) {
  const e = q1S(16),
    {
      content: n,
      className: i,
      editorClassName: r,
      mentionChipResolve: s,
      onMentionChipAction: o,
      isMentionChipClickable: a,
      onMentionChipContextMenu: l,
      wrapMentionChip: c,
      onCommandChipClick: u,
      isCommandChipClickable: d,
      onLinkClick: h
    } = t,
    p = jWh();
  let f;
  e[0] !== p ? (f = p ? (k, w) => {
    p(w, e4r(k)) && k.preventDefault();
  } : void 0, e[0] = p, e[1] = f) : f = e[1];
  const _ = h ?? f;
  let b;
  e[2] !== n ? (b = Rjr(n), e[2] = n, e[3] = b) : b = e[3];
  const y = b;
  if (y === null) return null;
  let S;
  return e[4] !== i || e[5] !== y || e[6] !== r || e[7] !== _ || e[8] !== d || e[9] !== a || e[10] !== s || e[11] !== u || e[12] !== o || e[13] !== l || e[14] !== c ? (S = G1S(jfp, {
    doc: y,
    className: i,
    editorClassName: r,
    mentionChipResolve: s,
    onMentionChipAction: o,
    isMentionChipClickable: a,
    onMentionChipContextMenu: l,
    wrapMentionChip: c,
    onCommandChipClick: u,
    isCommandChipClickable: d,
    onLinkClick: _
  }), e[4] = i, e[5] = y, e[6] = r, e[7] = _, e[8] = d, e[9] = a, e[10] = s, e[11] = u, e[12] = o, e[13] = l, e[14] = c, e[15] = S) : S = e[15], S;
}
function M_i(t) {
  return Rjr(t) !== null;
}
var Gfp = L({
  "PromptInputTipTapReadOnly.js"() {
    "use strict";

    E(), n4r(), Wfp();
  }
});
import { jsx as rst, jsxs as z1S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qfp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as V1S } from "./react-runtime/react/esm-index-production.js";
function K1S(t = {}) {
  return [gGe.root, GlS(t), t.hug === !0 && gGe.rootHug];
}
function Y1S(t = {}) {
  return [oop({
    interactive: !0,
    ...t
  }), gGe.card];
}
function X1S() {
  return gGe.content;
}
function Q1S(t) {
  return [gGe.text, t && gGe.textFallback];
}
function Z1S() {
  return gGe.richText;
}
function J1S() {
  return gGe.toggle;
}
function eSS(t) {
  const e = qfp(55),
    {
      message: n,
      connectedAbove: i,
      connectedBelow: r,
      hug: s
    } = t,
    o = i === void 0 ? !1 : i,
    a = r === void 0 ? !1 : r,
    l = s === void 0 ? !1 : s,
    [c, u] = V1S(!1),
    {
      ref: d,
      isOverflowing: h
    } = rjr(zfp),
    p = n.richText && M_i(n.richText) ? n.richText : void 0;
  let f;
  e[0] !== n.fallback ? (f = iSS(n.fallback), e[0] = n.fallback, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== n.text ? (_ = n.text.trim().length > 0 ? RbS(n.text) : void 0, e[2] = n.text, e[3] = _) : _ = e[3];
  const b = _,
    y = n.fallback?.kind === "tooLong",
    S = y ? void 0 : p,
    k = y ? void 0 : b;
  let w;
  e[4] !== n.attachments ? (w = n.attachments ?? [], e[4] = n.attachments, e[5] = w) : w = e[5];
  const T = w,
    {
      userMessageActions: I
    } = VI(),
    A = I?.onOpenAttachment,
    P = !!(S || k || g);
  if (!P && T.length === 0) return null;
  const M = h && !c;
  let N;
  e[6] !== o || e[7] !== a || e[8] !== l ? (N = yn(K1S({
    connectedAbove: o,
    connectedBelow: a,
    hug: l
  })), e[6] = o, e[7] = a, e[8] = l, e[9] = N) : N = e[9];
  const O = N;
  let U;
  e[10] !== o || e[11] !== a || e[12] !== l ? (U = yn(Y1S({
    connectedAbove: o,
    connectedBelow: a,
    hug: l
  })), e[10] = o, e[11] = a, e[12] = l, e[13] = U) : U = e[13];
  const j = U;
  let $;
  e[14] !== M ? ($ = yn(X1S(), M && gGe.contentFaded), e[14] = M, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (W = yn(J1S()), e[16] = W) : W = e[16];
  const z = W,
    K = !k && !S;
  let G;
  e[17] !== g || e[18] !== k || e[19] !== S || e[20] !== K ? (G = rst(nSS, {
    fallbackText: g,
    plainText: k,
    richText: S,
    isFallback: K
  }), e[17] = g, e[18] = k, e[19] = S, e[20] = K, e[21] = G) : G = e[21];
  const Y = G,
    Q = o ? "" : void 0,
    X = a ? "" : void 0,
    ee = l ? "" : void 0;
  let te;
  e[22] !== n.sender ? (te = n.sender !== void 0 && rst(sxa, {
    sender: n.sender
  }), e[22] = n.sender, e[23] = te) : te = e[23];
  let ie;
  e[24] !== T || e[25] !== A ? (ie = A === void 0 ? void 0 : ae => A(T, ae), e[24] = T, e[25] = A, e[26] = ie) : ie = e[26];
  let re;
  e[27] !== T || e[28] !== ie ? (re = rst(rxa, {
    attachments: T,
    onOpen: ie
  }), e[27] = T, e[28] = ie, e[29] = re) : re = e[29];
  let se;
  e[30] !== H || e[31] !== d || e[32] !== P || e[33] !== c || e[34] !== Y || e[35] !== M ? (se = P && (c ? rst(Uf, {
    maxHeight: Vfp,
    allowScrollChaining: !0,
    topFadeSize: 16,
    bottomFadeSize: 16,
    children: Y
  }) : rst("div", {
    className: H.className,
    style: H.style,
    "data-faded": M ? "true" : void 0,
    ref: d,
    children: Y
  })), e[30] = H, e[31] = d, e[32] = P, e[33] = c, e[34] = Y, e[35] = M, e[36] = se) : se = e[36];
  let oe;
  e[37] !== c || e[38] !== h || e[39] !== z ? (oe = h && rst(Fn, {
    className: z.className,
    style: z.style,
    variant: "text",
    size: "sm",
    onClick: () => u(tSS),
    children: c ? "Show less" : "Show more"
  }), e[37] = c, e[38] = h, e[39] = z, e[40] = oe) : oe = e[40];
  let le;
  e[41] !== j.className || e[42] !== j.style || e[43] !== Q || e[44] !== X || e[45] !== ee || e[46] !== te || e[47] !== re || e[48] !== se || e[49] !== oe ? (le = z1S("div", {
    className: j.className,
    "data-agent-transcript-human-bubble": "",
    "data-connected-above": Q,
    "data-connected-below": X,
    "data-hug": ee,
    style: j.style,
    children: [te, re, se, oe]
  }), e[41] = j.className, e[42] = j.style, e[43] = Q, e[44] = X, e[45] = ee, e[46] = te, e[47] = re, e[48] = se, e[49] = oe, e[50] = le) : le = e[50];
  let ce;
  return e[51] !== O.className || e[52] !== O.style || e[53] !== le ? (ce = rst("div", {
    className: O.className,
    style: O.style,
    children: le
  }), e[51] = O.className, e[52] = O.style, e[53] = le, e[54] = ce) : ce = e[54], ce;
}
function tSS(t) {
  return !t;
}
function nSS(t) {
  const e = qfp(15),
    {
      fallbackText: n,
      isFallback: i,
      plainText: r,
      richText: s
    } = t,
    {
      userMessageActions: o
    } = VI();
  if (s) {
    let h;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = yn(Z1S()), e[0] = h) : h = e[0];
    const p = h,
      f = o?.onMentionChipAction,
      g = o?.isMentionChipClickable,
      _ = o?.onCommandChipClick,
      b = o?.isCommandChipClickable;
    let y;
    return e[1] !== s || e[2] !== p.className || e[3] !== f || e[4] !== g || e[5] !== _ || e[6] !== b ? (y = rst(KHt, {
      className: p.className,
      content: s,
      onMentionChipAction: f,
      isMentionChipClickable: g,
      onCommandChipClick: _,
      isCommandChipClickable: b
    }), e[1] = s, e[2] = p.className, e[3] = f, e[4] = g, e[5] = _, e[6] = b, e[7] = y) : y = e[7], y;
  }
  let a;
  e[8] !== i ? (a = yn(Q1S(i)), e[8] = i, e[9] = a) : a = e[9];
  const l = a,
    c = i ? "true" : void 0,
    u = r ?? n;
  let d;
  return e[10] !== c || e[11] !== u || e[12] !== l.className || e[13] !== l.style ? (d = rst("div", {
    className: l.className,
    style: l.style,
    "data-fallback": c,
    children: u
  }), e[10] = c, e[11] = u, e[12] = l.className, e[13] = l.style, e[14] = d) : d = e[14], d;
}
function iSS(t) {
  switch (t?.kind) {
    case void 0:
      return;
    case "empty":
      return "Empty message...";
    case "tooLong":
      return "Message is too long to display";
    case "images":
      return `Using ${t.count === 1 ? "image" : `${t.count} images`}`;
    case "videos":
      return `Using ${t.count === 1 ? "video" : `${t.count} videos`}`;
    case "terminalSelections":
      return "Using terminal selections";
    default:
      {
        const e = t;
        throw new Error(`Unhandled user message fallback: ${e}`);
      }
  }
}
var gGe,
  zfp,
  Vfp,
  rSS = L({
    "UserMessageBox.js"() {
      "use strict";

      E(), Za(), yxa(), Sw(), y2(), lmp(), Gfp(), yO(), Epp(), v8r(), xpp(), gGe = {
        root: {
          kWkggS: "ui-1ua6jya",
          $$css: !0
        },
        rootHug: {
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        card: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-n99oxs",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        content: {
          kskxy: "ui-lrnmfh",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        contentFaded: {
          kAExgp: "ui-10f206",
          kX1K2I: "ui-d7zoxt",
          $$css: !0
        },
        text: {
          khDVqt: "ui-126k92a",
          kTgw9: "ui-13faqbe",
          $$css: !0
        },
        textFallback: {
          kMwMTN: "ui-19aaqeu",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        richText: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        toggle: {
          keoZOQ: "ui-1gslohp",
          koQZXg: "ui-1mazlvb",
          $$css: !0
        }
      }, zfp = 72, Vfp = 300;
    }
  });
import { useRef as Pjr, useState as sSS, useLayoutEffect as oSS } from "./react-runtime/react/esm-index-production.js";
function aSS(t) {
  const {
      availableWidth: e,
      itemWidths: n,
      gap: i,
      triggerWidth: r
    } = t,
    s = n.length;
  let o = 0;
  for (let a = 0; a < s; a += 1) o += n[a] + (a > 0 ? i : 0);
  if (t.alwaysReserveTrigger && (o += (s > 0 ? i : 0) + r), o <= e) return s;
  for (let a = s - 1; a >= 0; a -= 1) {
    let l = r;
    for (let c = 0; c < a; c += 1) l += n[c] + i;
    if (l <= e) return a;
  }
  return 0;
}