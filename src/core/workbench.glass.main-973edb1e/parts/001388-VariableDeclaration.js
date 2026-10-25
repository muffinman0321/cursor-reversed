var $Ra,
  wbp,
  M2e,
  tWt,
  I$r,
  HRa,
  x$r,
  A$r,
  pwn,
  R$r,
  WRa,
  P$r,
  Cbp,
  Tbp,
  Ebp,
  Ibp,
  GRa,
  QW,
  qRa = L({
    "card.js"() {
      "use strict";

      E(), ybp(), Zu(), ava(), ort(), xd(), uR(), $Ra = aTS(null), wbp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, M2e = {
        base: {
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-1gnnpzl",
          kGuDYH: "ui-11wthnw",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        sticky: {
          kVAEAm: "ui-7wzq59",
          k87sOh: "ui-13vifvy",
          kY2c9j: "ui-1u8a7rm",
          kWkggS: "ui-1ua6jya",
          $$css: !0
        },
        stickyTop: t => [{
          k87sOh: t != null ? "ui-jbys53" : t,
          $$css: !0
        }, {
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        sizeLg: {
          kZKoxP: "ui-10w6t97",
          $$css: !0
        },
        collapsible: {
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        withDivider: {
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          kH8cDV: "ui-17cx49",
          kLxBhq: "ui-nbfe2x",
          k8Iv0R: "ui-1te75w5",
          k4zj60: "ui-cock1l",
          ks3ayO: "ui-dpb96d",
          $$css: !0
        },
        stickyBoundary: {
          kzqmXN: "ui-9s46ru",
          keoZOQ: "ui-1y332i5",
          km5ZXQ: "ui-1y7amh",
          koQZXg: "ui-h9i6ac",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kWkggS: "ui-1ua6jya",
          $$css: !0
        },
        stickyBoundaryOpen: {
          kZKoxP: "ui-1aekv1k",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-jppbhk",
          kqGeR4: "ui-frllxf",
          $$css: !0
        },
        stickyBoundaryClosed: {
          kZKoxP: "ui-10w6t97",
          k1K539: "ui-1jyxor1",
          kaIpWk: "ui-1m7fhj7",
          $$css: !0
        },
        unifiedDiffFrameGeometry: {
          kzqmXN: "ui-h8yej3",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        unifiedDiffOpen: {
          k8Iv0R: "ui-1xrz1ek",
          $$css: !0
        }
      }, tWt = {
        base: {
          "--ui-card-icon-display": "ui-12djj59",
          "--ui-card-chevron-display": "ui-188r0fg",
          kB7OPa: "ui-9f619",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-5yr21d",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          kOIVth: "ui-pkkfsy",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        sizeLg: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-16b7oty",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-o7x2bt",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        hoverTarget: {
          "--ui-card-icon-display": "ui-12djj59 ui-18wqni8",
          "--ui-card-chevron-display": "ui-188r0fg ui-12d72fx",
          $$css: !0
        },
        diffCard: {
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        unifiedDiff: {
          kE3dHu: "ui-1o7kk3e",
          kpe85a: "ui-1yxiud8",
          $$css: !0
        },
        insetNone: {
          kE3dHu: "ui-1uhho1l",
          kpe85a: "ui-1xpa7k",
          $$css: !0
        }
      }, I$r = {
        base: {
          kB7OPa: "ui-9f619",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        diffCard: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        unifiedDiff: {
          kOIVth: "ui-ehausa",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        }
      }, HRa = {
        base: {
          kB7OPa: "ui-9f619",
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          k26BEO: "ui-1ws9gjp",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaZRDh: "ui-1pjslub",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          k9WMMc: "ui-1yc453h",
          $$css: !0
        },
        focusVisible: {
          kMeerF: "ui-4xl6zf",
          k3XXqK: "ui-9v5kkp",
          kjBf7l: "ui-1725o6r",
          kInvED: "ui-y9f4xx",
          $$css: !0
        }
      }, x$r = {
        base: {
          "--ui-card-icon-display": "ui-12djj59 ui-18wqni8",
          "--ui-card-chevron-display": "ui-188r0fg ui-12d72fx",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-smyaan",
          kZKoxP: "ui-1kpxq89",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        diffCard: {
          kzqmXN: "ui-6jxa94",
          kZKoxP: "ui-1v9usgg",
          $$css: !0
        },
        sizeAvatar: {
          kzqmXN: "ui-w4jnvo",
          kZKoxP: "ui-1qx5ct2",
          $$css: !0
        }
      }, A$r = {
        base: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          kZKoxP: "ui-5yr21d",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        withLeading: {
          k1C7PZ: "ui-2s8qzh",
          $$css: !0
        },
        unifiedDiff: {
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        }
      }, pwn = {
        base: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-137clkk",
          kpe85a: "ui-1yxiud8",
          kmuXW: "ui-2lah0s",
          kMYsNW: "ui-bbiggo",
          kS3W0g: "ui-5banxo",
          $$css: !0
        },
        sizeLg: {
          kpe85a: "ui-16b7oty",
          kMYsNW: "ui-1vr4f00",
          kS3W0g: "ui-1o1jt0c",
          $$css: !0
        },
        diffCard: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kpe85a: "ui-1jkygx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        unifiedDiff: {
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        insetNone: {
          kpe85a: "ui-1xpa7k",
          $$css: !0
        }
      }, R$r = {
        base: {
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-smyaan",
          kZKoxP: "ui-1kpxq89",
          $$css: !0
        },
        diffCard: {
          kzqmXN: "ui-1kky2od",
          kZKoxP: "ui-lup9mm",
          $$css: !0
        },
        sizeAvatar: {
          kzqmXN: "ui-w4jnvo",
          kZKoxP: "ui-1qx5ct2",
          $$css: !0
        }
      }, WRa = {
        base: {
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          k1xSpc: "ui-1x9shfm",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        diffCard: {
          k1xSpc: "ui-1x9shfm ui-kx54ml",
          $$css: !0
        }
      }, P$r = {
        base: {
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          k1xSpc: "ui-1507brv",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        always: {
          k1xSpc: "ui-78zum5",
          $$css: !0
        },
        diffCard: {
          k1xSpc: "ui-1507brv ui-bpwfw0",
          $$css: !0
        }
      }, Cbp = {
        base: {
          kB7OPa: "ui-9f619",
          keoZOQ: "ui-vijh9v",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kGuDYH: "ui-1wm8ruf",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        }
      }, Tbp = {
        base: "sm",
        lg: "md"
      }, Ebp = {
        base: void 0,
        lg: "base"
      }, Ibp = {
        base: "md",
        lg: "md"
      }, GRa = {
        base: "base",
        lg: "lg"
      }, QW = {
        Root: bbp,
        Header: bTS,
        Content: yTS
      };
    }
  });
import { jsx as nN, jsxs as lst } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J5e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as STS, useContext as kTS, useState as wTS, useRef as CTS, useEffect as TTS, useCallback as M$r } from "./react-runtime/react/esm-index-production.js";
function rbi() {
  return kTS(VRa);
}
function ETS(t) {
  return t === "borderless" ? KRa : [KRa, Gbp.bordered];
}
function ITS(t = "default") {
  return [YRa.base, t === "unified-diff" ? YRa.unifiedDiff : null];
}
function xTS(t) {
  return [sbi.base, t === "added" ? sbi.added : null, t === "deleted" ? sbi.deleted : null, t === "renamed" ? sbi.renamed : null];
}
function ATS(t = "default") {
  return [nWt.root, t === "unified-diff" ? nWt.unifiedDiff : null];
}
function zRa() {
  return D$r.centered;
}
function RTS() {
  return D$r.unavailableTitle;
}
function xbp() {
  return qbp.base;
}
function PTS() {
  return D$r.empty;
}
function Abp(t, e = "default") {
  return [Twe.text, e === "unified-diff" ? Twe.textUnifiedDiff : null, t ? Twe.opensOnClick : null];
}
function Rbp(t = "default") {
  return [Twe.withCopy, t === "unified-diff" ? Twe.withCopyUnifiedDiff : null];
}
function Pbp(t = "default") {
  return [Twe.actions, t === "unified-diff" ? Twe.actionsUnifiedDiff : null];
}
function MTS(t, e = "default") {
  return [Twe.action, e === "unified-diff" ? Twe.actionUnifiedDiff : null, t ? Twe.actionCopied : null, t && e === "unified-diff" ? Twe.actionCopiedUnifiedDiff : null];
}
function DTS() {
  return Twe.arrow;
}
function Mbp({
  copyRequest: t,
  onCopyPath: e
}) {
  const n = rbi(),
    [i, r] = wTS(!1),
    s = CTS(null);
  TTS(() => () => {
    s.current !== null && clearTimeout(s.current);
  }, []);
  const o = M$r(async () => {
      try {
        if ((e ? await e(t) : await (async () => typeof navigator > "u" || typeof navigator.clipboard?.writeText != "function" ? !1 : (await navigator.clipboard.writeText(t.path), !0))()) === !1) {
          r(!1);
          return;
        }
      } catch {
        r(!1);
        return;
      }
      r(!0), s.current !== null && clearTimeout(s.current), s.current = setTimeout(() => {
        r(!1), s.current = null;
      }, zbp);
    }, [t, e]),
    a = M$r(h => {
      h.preventDefault(), h.stopPropagation(), o();
    }, [o]),
    l = M$r(h => {
      h.preventDefault(), h.stopPropagation();
    }, []),
    c = M$r(h => {
      h.key !== "Enter" && h.key !== " " || (h.preventDefault(), h.stopPropagation(), o());
    }, [o]),
    u = i ? "Copied Path" : "Copy Path",
    d = yr({
      rootClass: "ui-diff-card__path-action",
      stylexStyles: MTS(i, n)
    });
  return nN(Cs, {
    content: u,
    children: nN("span", {
      className: d.className,
      style: d.style,
      role: "button",
      tabIndex: 0,
      "aria-label": u,
      "data-copied": i || void 0,
      onClick: a,
      onMouseDown: l,
      onKeyDown: c,
      children: nN($t, {
        name: i ? "check" : "copy",
        size: 12
      })
    })
  });
}
function Dbp(t) {
  const e = J5e(44);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _;
  e[0] !== t ? ({
    children: n,
    open: o,
    defaultOpen: d,
    onOpenChange: s,
    collapsible: h,
    stickyHeader: p,
    stickyTop: f,
    variant: _,
    divider: r,
    presentation: g,
    rootStyle: c,
    className: i,
    style: u,
    ref: l,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15]);
  const b = d === void 0 ? !0 : d,
    y = h === void 0 ? !0 : h,
    S = p === void 0 ? !1 : p,
    k = f === void 0 ? 0 : f,
    w = g === void 0 ? "default" : g,
    [T, I] = UW(o, b, s, "DiffCard.Root");
  let A;
  e[16] !== i || e[17] !== u ? (A = yr({
    rootClass: "ui-diff-card",
    stylexStyles: null,
    className: i,
    style: u
  }), e[16] = i, e[17] = u, e[18] = A) : A = e[18];
  const P = A,
    M = y ? T : "always";
  let N;
  e[19] !== _ ? (N = ETS(_), e[19] = _, e[20] = N) : N = e[20];
  let O;
  e[21] !== c || e[22] !== N ? (O = [N, c], e[21] = c, e[22] = N, e[23] = O) : O = e[23];
  const U = w === "default" ? void 0 : w;
  let j;
  e[24] !== n || e[25] !== r || e[26] !== a || e[27] !== l || e[28] !== P.className || e[29] !== P.style || e[30] !== I || e[31] !== S || e[32] !== k || e[33] !== U || e[34] !== M || e[35] !== O || e[36] !== _ ? (j = nN(QW.Root, {
    ...a,
    ref: l,
    variant: _,
    divider: r,
    open: M,
    onOpenChange: I,
    stickyHeader: S,
    stickyTop: k,
    rootStyle: O,
    className: P.className,
    style: P.style,
    "data-presentation": U,
    children: n
  }), e[24] = n, e[25] = r, e[26] = a, e[27] = l, e[28] = P.className, e[29] = P.style, e[30] = I, e[31] = S, e[32] = k, e[33] = U, e[34] = M, e[35] = O, e[36] = _, e[37] = j) : j = e[37];
  let $;
  e[38] !== w || e[39] !== j ? ($ = nN(vQ1, {
    presentation: w,
    children: j
  }), e[38] = w, e[39] = j, e[40] = $) : $ = e[40];
  let H;
  return e[41] !== w || e[42] !== $ ? (H = nN(VRa.Provider, {
    value: w,
    children: $
  }), e[41] = w, e[42] = $, e[43] = H) : H = e[43], H;
}
function Nbp(t) {
  const e = J5e(16);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: n,
    tone: o,
    className: i,
    style: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o === void 0 ? "neutral" : o;
  let l;
  e[6] !== i || e[7] !== s || e[8] !== a ? (l = yr({
    rootClass: "ui-diff-card__status",
    stylexStyles: xTS(a),
    className: i,
    style: s
  }), e[6] = i, e[7] = s, e[8] = a, e[9] = l) : l = e[9];
  const c = l;
  let u;
  return e[10] !== n || e[11] !== r || e[12] !== c.className || e[13] !== c.style || e[14] !== a ? (u = nN("span", {
    className: c.className,
    style: c.style,
    "data-tone": a,
    ...r,
    children: n
  }), e[10] = n, e[11] = r, e[12] = c.className, e[13] = c.style, e[14] = a, e[15] = u) : u = e[15], u;
}
function Lbp(t) {
  const e = J5e(30);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    additions: o,
    deletions: a,
    tone: l,
    rootStyle: r,
    className: n,
    style: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = o === void 0 ? 0 : o,
    u = a === void 0 ? 0 : a,
    d = l === void 0 ? "default" : l,
    h = rbi();
  if (c <= 0 && u <= 0) return null;
  let p;
  e[8] !== n || e[9] !== h || e[10] !== r || e[11] !== s ? (p = yr({
    rootClass: "ui-diff-card__stats",
    stylexStyles: [ATS(h), r],
    className: n,
    style: s
  }), e[8] = n, e[9] = h, e[10] = r, e[11] = s, e[12] = p) : p = e[12];
  const f = p,
    g = d === "muted" ? nWt.muted : nWt.added;
  let _;
  e[13] !== g ? (_ = yr({
    rootClass: "ui-diff-card__stat",
    stylexStyles: g,
    className: "ui-diff-card__stat--added"
  }), e[13] = g, e[14] = _) : _ = e[14];
  const b = _,
    y = d === "muted" ? nWt.muted : nWt.deleted;
  let S;
  e[15] !== y ? (S = yr({
    rootClass: "ui-diff-card__stat",
    stylexStyles: y,
    className: "ui-diff-card__stat--deleted"
  }), e[15] = y, e[16] = S) : S = e[16];
  const k = S;
  let w;
  e[17] !== b || e[18] !== c ? (w = c > 0 && lst("span", {
    className: b.className,
    style: b.style,
    children: ["+", c]
  }), e[17] = b, e[18] = c, e[19] = w) : w = e[19];
  let T;
  e[20] !== k || e[21] !== u ? (T = u > 0 && lst("span", {
    className: k.className,
    style: k.style,
    children: ["-", u]
  }), e[20] = k, e[21] = u, e[22] = T) : T = e[22];
  let I;
  return e[23] !== i || e[24] !== f.className || e[25] !== f.style || e[26] !== T || e[27] !== w || e[28] !== d ? (I = lst("span", {
    className: f.className,
    "data-tone": d,
    style: f.style,
    ...i,
    children: [w, T]
  }), e[23] = i, e[24] = f.className, e[25] = f.style, e[26] = T, e[27] = w, e[28] = d, e[29] = I) : I = e[29], I;
}
function Obp(t) {
  const e = J5e(3),
    {
      onOpenPath: n,
      createOpenRequest: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = s => {
    n && (s.preventDefault(), s.stopPropagation(), n(i()));
  }, e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Fbp(t) {
  const e = J5e(48),
    {
      path: n,
      rootStyle: i,
      pathActionsStyle: r,
      onCopyPath: s,
      onOpenPath: o
    } = t,
    a = rbi();
  let l;
  e[0] !== n ? (l = () => ({
    kind: "simple",
    path: n
  }), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== c || e[3] !== o ? (u = {
    onOpenPath: o,
    createOpenRequest: c
  }, e[2] = c, e[3] = o, e[4] = u) : u = e[4];
  const d = Obp(u);
  let h;
  e[5] !== a ? (h = yr({
    rootClass: "ui-diff-card__path-with-copy",
    stylexStyles: Rbp(a)
  }), e[5] = a, e[6] = h) : h = e[6];
  const p = h;
  let f, g, _, b, y;
  if (e[7] !== d || e[8] !== o || e[9] !== n || e[10] !== r || e[11] !== p.className || e[12] !== p.style || e[13] !== a || e[14] !== i) {
    f = yn(Pbp(a), r), _ = p.className, b = p.style;
    const I = o ? "true" : void 0,
      A = !!o;
    let P;
    e[20] !== a || e[21] !== A ? (P = Abp(A, a), e[20] = a, e[21] = A, e[22] = P) : P = e[22];
    let M;
    e[23] !== i || e[24] !== P ? (M = [P, i], e[23] = i, e[24] = P, e[25] = M) : M = e[25];
    let N;
    e[26] !== d || e[27] !== n || e[28] !== M || e[29] !== I ? (N = nN(Jt, {
      className: "ui-diff-card__path",
      "data-opens-on-click": I,
      onClick: d,
      rootStyle: M,
      truncate: "start",
      children: n
    }), e[26] = d, e[27] = n, e[28] = M, e[29] = I, e[30] = N) : N = e[30], e[31] !== n || e[32] !== N ? (y = nN(Cs, {
      content: n,
      children: N
    }), e[31] = n, e[32] = N, e[33] = y) : y = e[33], g = pi("ui-diff-card__path-actions", f.className), e[7] = d, e[8] = o, e[9] = n, e[10] = r, e[11] = p.className, e[12] = p.style, e[13] = a, e[14] = i, e[15] = f, e[16] = g, e[17] = _, e[18] = b, e[19] = y;
  } else f = e[15], g = e[16], _ = e[17], b = e[18], y = e[19];
  let S;
  e[34] !== n ? (S = {
    kind: "simple",
    path: n
  }, e[34] = n, e[35] = S) : S = e[35];
  let k;
  e[36] !== s || e[37] !== S ? (k = nN(Mbp, {
    copyRequest: S,
    onCopyPath: s
  }), e[36] = s, e[37] = S, e[38] = k) : k = e[38];
  let w;
  e[39] !== f.style || e[40] !== g || e[41] !== k ? (w = nN("span", {
    className: g,
    style: f.style,
    children: k
  }), e[39] = f.style, e[40] = g, e[41] = k, e[42] = w) : w = e[42];
  let T;
  return e[43] !== w || e[44] !== _ || e[45] !== b || e[46] !== y ? (T = lst("span", {
    className: _,
    style: b,
    children: [y, w]
  }), e[43] = w, e[44] = _, e[45] = b, e[46] = y, e[47] = T) : T = e[47], T;
}
function Bbp(t) {
  const e = J5e(55),
    {
      oldPath: n,
      newPath: i,
      rootStyle: r,
      pathActionsStyle: s,
      onCopyPath: o,
      onOpenPath: a
    } = t,
    l = rbi();
  let c;
  e[0] !== i || e[1] !== n ? (c = () => ({
    kind: "renamed",
    path: i,
    oldPath: n,
    newPath: i
  }), e[0] = i, e[1] = n, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== u || e[4] !== a ? (d = {
    onOpenPath: a,
    createOpenRequest: u
  }, e[3] = u, e[4] = a, e[5] = d) : d = e[5];
  const h = Obp(d),
    p = `${n} \u2192 ${i}`;
  let f;
  e[6] !== l ? (f = yr({
    rootClass: "ui-diff-card__path-with-copy",
    stylexStyles: Rbp(l)
  }), e[6] = l, e[7] = f) : f = e[7];
  const g = f;
  let _, b, y, S, k;
  if (e[8] !== h || e[9] !== i || e[10] !== n || e[11] !== a || e[12] !== s || e[13] !== g.className || e[14] !== g.style || e[15] !== l || e[16] !== r || e[17] !== p) {
    _ = yn(Pbp(l), s);
    let P;
    e[23] === Symbol.for("react.memo_cache_sentinel") ? (P = yn(DTS()), e[23] = P) : P = e[23];
    const M = P;
    y = g.className, S = g.style;
    const N = a ? "true" : void 0,
      O = !!a;
    let U;
    e[24] !== l || e[25] !== O ? (U = Abp(O, l), e[24] = l, e[25] = O, e[26] = U) : U = e[26];
    let j;
    e[27] !== r || e[28] !== U ? (j = [U, r], e[27] = r, e[28] = U, e[29] = j) : j = e[29];
    let $;
    e[30] === Symbol.for("react.memo_cache_sentinel") ? ($ = nN($t, {
      className: M.className,
      style: M.style,
      name: "arrow-right",
      size: 12
    }), e[30] = $) : $ = e[30];
    let H;
    e[31] !== h || e[32] !== i || e[33] !== n || e[34] !== j || e[35] !== N ? (H = lst(Jt, {
      className: "ui-diff-card__path",
      "data-opens-on-click": N,
      onClick: h,
      rootStyle: j,
      truncate: "start",
      children: [n, $, i]
    }), e[31] = h, e[32] = i, e[33] = n, e[34] = j, e[35] = N, e[36] = H) : H = e[36], e[37] !== H || e[38] !== p ? (k = nN(Cs, {
      content: p,
      children: H
    }), e[37] = H, e[38] = p, e[39] = k) : k = e[39], b = pi("ui-diff-card__path-actions", _.className), e[8] = h, e[9] = i, e[10] = n, e[11] = a, e[12] = s, e[13] = g.className, e[14] = g.style, e[15] = l, e[16] = r, e[17] = p, e[18] = _, e[19] = b, e[20] = y, e[21] = S, e[22] = k;
  } else _ = e[18], b = e[19], y = e[20], S = e[21], k = e[22];
  let w;
  e[40] !== i || e[41] !== n ? (w = {
    kind: "renamed",
    path: i,
    oldPath: n,
    newPath: i
  }, e[40] = i, e[41] = n, e[42] = w) : w = e[42];
  let T;
  e[43] !== o || e[44] !== w ? (T = nN(Mbp, {
    copyRequest: w,
    onCopyPath: o
  }), e[43] = o, e[44] = w, e[45] = T) : T = e[45];
  let I;
  e[46] !== _.style || e[47] !== b || e[48] !== T ? (I = nN("span", {
    className: b,
    style: _.style,
    children: T
  }), e[46] = _.style, e[47] = b, e[48] = T, e[49] = I) : I = e[49];
  let A;
  return e[50] !== I || e[51] !== y || e[52] !== S || e[53] !== k ? (A = lst("span", {
    className: y,
    style: S,
    children: [k, I]
  }), e[50] = I, e[51] = y, e[52] = S, e[53] = k, e[54] = A) : A = e[54], A;
}
function Ubp(t) {
  const e = J5e(18);
  let n, i, r;
  e[0] !== t ? ({
    className: n,
    rootStyle: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = rbi();
  let o;
  e[4] !== n ? (o = yr({
    rootClass: "ui-diff-card__header",
    stylexStyles: null,
    className: n
  }), e[4] = n, e[5] = o) : o = e[5];
  const a = o,
    l = a.className;
  let c;
  e[6] !== s ? (c = ITS(s), e[6] = s, e[7] = c) : c = e[7];
  let u;
  e[8] !== r || e[9] !== c ? (u = [c, r], e[8] = r, e[9] = c, e[10] = u) : u = e[10];
  let d;
  e[11] !== a.className || e[12] !== i || e[13] !== u ? (d = nN(QW.Header, {
    ...i,
    className: l,
    rootStyle: u
  }), e[11] = a.className, e[12] = i, e[13] = u, e[14] = d) : d = e[14];
  let h;
  return e[15] !== s || e[16] !== d ? (h = nN(lTS, {
    presentation: s,
    children: d
  }), e[15] = s, e[16] = d, e[17] = h) : h = e[17], h;
}
function jbp(t) {
  const e = J5e(7),
    {
      onLoad: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yr({
    rootClass: "ui-diff-card__generated",
    stylexStyles: zRa()
  }), e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = yn(xbp()), e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = nN("button", {
    className: o.className,
    style: o.style,
    onClick: n,
    type: "button",
    children: "Load Diff"
  }), e[2] = n, e[3] = a) : a = e[3];
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = nN(Jt, {
    color: "tertiary",
    size: "sm",
    children: "Generated files are not rendered by default."
  }), e[4] = l) : l = e[4];
  let c;
  return e[5] !== a ? (c = nN(QW.Content, {
    children: lst("div", {
      className: r.className,
      style: r.style,
      children: [a, l]
    })
  }), e[5] = a, e[6] = c) : c = e[6], c;
}
function $bp(t) {
  const e = J5e(10),
    {
      onLoad: n,
      hint: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yr({
    rootClass: "ui-diff-card__large-diff",
    stylexStyles: zRa()
  }), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(xbp()), e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n ? (l = nN("button", {
    className: a.className,
    style: a.style,
    onClick: n,
    type: "button",
    children: "Load Diff"
  }), e[2] = n, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = nN(Jt, {
    color: "tertiary",
    size: "md",
    children: "Large diffs are hidden by default."
  }), e[4] = c) : c = e[4];
  let u;
  e[5] !== i ? (u = i ? nN(Jt, {
    color: "tertiary",
    size: "sm",
    children: i
  }) : null, e[5] = i, e[6] = u) : u = e[6];
  let d;
  return e[7] !== l || e[8] !== u ? (d = nN(QW.Content, {
    children: lst("div", {
      className: s.className,
      style: s.style,
      children: [l, c, u]
    })
  }), e[7] = l, e[8] = u, e[9] = d) : d = e[9], d;
}
function Hbp() {
  const t = J5e(3);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = yr({
    rootClass: "ui-diff-card__unavailable",
    stylexStyles: zRa()
  }), t[0] = e) : e = t[0];
  const n = e;
  let i;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(RTS()), t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = nN(QW.Content, {
    children: lst("div", {
      className: n.className,
      style: n.style,
      children: [nN(Jt, {
        as: "div",
        className: r.className,
        style: r.style,
        color: "tertiary",
        size: "sm",
        children: "Diff content not available"
      }), nN(Jt, {
        color: "tertiary",
        size: "sm",
        children: "This file changed, but a text diff could not be rendered."
      })]
    })
  }), t[2] = s) : s = t[2], s;
}
function Wbp(t) {
  const e = J5e(8),
    {
      children: n,
      rootStyle: i
    } = t;
  let r;
  e[0] !== i ? (r = yr({
    rootClass: "ui-diff-card__empty",
    stylexStyles: [PTS(), i]
  }), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n ? (o = nN(Jt, {
    as: "div",
    color: "tertiary",
    size: "md",
    children: n
  }), e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s.className || e[5] !== s.style || e[6] !== o ? (a = nN(QW.Content, {
    children: nN("div", {
      className: s.className,
      style: s.style,
      children: o
    })
  }), e[4] = s.className, e[5] = s.style, e[6] = o, e[7] = a) : a = e[7], a;
}
var VRa,
  KRa,
  Gbp,
  YRa,
  sbi,
  nWt,
  D$r,
  qbp,
  Twe,
  zbp,
  zhe,
  NTS = L({
    "DiffCard.js"() {
      "use strict";

      E(), Za(), qRa(), UQh(), rv(), Ihe(), Zu(), tL(), xd(), Ob(), VRa = STS("default"), KRa = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Gbp = {
        bordered: {
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-hnkhp4",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1l09f48",
          kaIpWk: "ui-1m7fhj7",
          kWkggS: "ui-1ua6jya",
          kVQacm: "ui-7giv3",
          $$css: !0
        }
      }, YRa = {
        base: {
          "--card-header-h": "ui-1l4mi8v",
          kGuDYH: "ui-11wthnw",
          kWkggS: "ui-1ua6jya",
          kLZC3w: "ui-unhyjk",
          k26BEO: "ui-bmew80",
          kL6WhQ: "ui-1lde8rp",
          kaZRDh: "ui-lws9d5",
          ks3ayO: "ui-1vwivfs ui-eio2a9",
          $$css: !0
        },
        unifiedDiff: {
          kZKoxP: "ui-t7dq6l",
          kAzted: "ui-u0aao5",
          kWkggS: "ui-1ys0zz1",
          ks3ayO: "ui-2i1qoq",
          $$css: !0
        }
      }, sbi = {
        base: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kb6lSQ: "ui-12oo3zp",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        added: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        deleted: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        renamed: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        }
      }, nWt = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-137clkk",
          kmuXW: "ui-2lah0s",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        unifiedDiff: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        added: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        deleted: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, D$r = {
        centered: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-1fcjpnv",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1psz5dr",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        unavailableTitle: {
          k9WMMc: "ui-2b8uid",
          $$css: !0
        },
        empty: {
          kLKAdn: "ui-1lf8mgw",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-z3yncf",
          kE3dHu: "ui-1o7kk3e",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, qbp = {
        base: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          k26BEO: "ui-1ws9gjp",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaZRDh: "ui-1pjslub",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-11wthnw",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-l1v4ol ui-1rqcgll",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          $$css: !0
        }
      }, Twe = {
        text: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        opensOnClick: {
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          k1TLXF: "ui-5gd9ij ui-jgwt1h",
          $$css: !0
        },
        withCopy: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kUk6DE: "ui-98rzlu",
          $$css: !0
        },
        withCopyUnifiedDiff: {
          k1xSpc: "ui-jp7ctv",
          $$css: !0
        },
        actions: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-137clkk",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        actionsUnifiedDiff: {
          kzqmXN: "ui-1f0ij18",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        action: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          kmuXW: "ui-2lah0s",
          kaIpWk: "ui-1bl94mz",
          kMwMTN: "ui-1lbmi28 ui-wtkblp",
          kkrTdU: "ui-1ypdohk",
          kSiTet: "ui-f9vgkq ui-1o7uuvo",
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          k1ekBW: "ui-6bpa0l",
          kIyJzY: "ui-gdialr",
          kAMwcw: "ui-wji4o3",
          kMeerF: "ui-1k57tk5 ui-4xl6zf",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-13iak60",
          $$css: !0
        },
        actionCopied: {
          kMwMTN: "ui-1nqczng",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        actionUnifiedDiff: {
          kzqmXN: "ui-1f0ij18",
          kZKoxP: "ui-rar8zy",
          kaIpWk: "ui-1e1y6u3",
          kWkggS: "ui-jbqb8w ui-qjnua1 ui-1p6j26l",
          kMwMTN: "ui-1lbmi28 ui-wtkblp ui-1o9ntp3",
          kSiTet: "ui-g01cxk ui-5bi1g2 ui-1rd5s9m ui-25t5g8 ui-1vqrgqe",
          kfzvcC: "ui-8u565s ui-kiu722 ui-cweuqd ui-16iclv3 ui-7l6erk",
          k1ekBW: "ui-6bpa0l",
          kIr0Dl: "ui-fnwuwk",
          kIyJzY: "ui-19bb5bp ui-sagj69",
          kAMwcw: "ui-r1ywvz",
          k3aq6I: "ui-1c071of ui-gwqcfx ui-b93eig",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          $$css: !0
        },
        actionCopiedUnifiedDiff: {
          kMwMTN: "ui-1nqczng",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        textUnifiedDiff: {
          kzqmXN: "ui-14atkfc",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        arrow: {
          k1xSpc: "ui-t0psk2",
          kXLuUW: "ui-xymvpz",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-16gtfvg",
          k1K539: "ui-at24cr",
          koQZXg: "ui-a5n6uc",
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        }
      }, zbp = 2e3, zhe = {
        Root: Dbp,
        Header: Ubp,
        Content: QW.Content,
        Status: Nbp,
        Stats: Lbp,
        SimplePath: Fbp,
        RenamedPath: Bbp,
        GeneratedContent: jbp,
        LargeDiffContent: $bp,
        UnavailableContent: Hbp,
        EmptyContent: Wbp
      };
    }
  });
function LTS(t) {
  return [N$r, mwn.base, Wit.border, t.visible ? mwn.visible : null, t.motion === "suppressed" ? mwn.motionSuppressed : null];
}
function OTS() {
  return mwn.motionSuppressed;
}
function FTS() {
  return mwn.scrollArea;
}
function BTS() {
  return {
    root: obi.root,
    header: obi.header,
    title: obi.title,
    options: obi.options
  };
}
function UTS() {
  return {
    root: [N$r, SGe.root],
    badge: SGe.badge,
    radioIndicator: SGe.radioIndicator,
    content: SGe.content,
    description: SGe.description,
    children: SGe.children,
    label: SGe.label,
    labelSuffix: SGe.labelSuffix,
    input: SGe.input
  };
}
function jTS() {
  return {
    root: fwn.root,
    rootTertiaryOnly: fwn.rootTertiaryOnly,
    tertiary: fwn.tertiary,
    tertiaryOnly: fwn.tertiaryOnly,
    primary: fwn.primary
  };
}
function $TS() {
  return Kbp.root;
}