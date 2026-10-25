var ijr,
  emp,
  bbS = L({
    "AgentTranscriptMcpElicitationCard.js"() {
      "use strict";

      E(), Ob(), Ypp(), fwe(), Sw(), tvi(), est(), Qpp(), xjt(), C_e(), ijr = {
        root: {
          keoZOQ: "ui-1om1abp",
          k1K539: "ui-1qaq26d",
          $$css: !0
        },
        bodySubmitted: {
          kSiTet: "ui-1ks1olk",
          $$css: !0
        },
        fullWidth: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        }
      }, emp = '[role="combobox"], [role="checkbox"], input:not([type="hidden"]):not([aria-hidden="true"])';
    }
  }),
  V5e,
  _xa = L({
    "transcript-fold.stylex.js"() {
      "use strict";

      E(), V5e = {
        root: {
          "--ui-collapsible-content-gap": "ui-1n2jpqa",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-z06axg",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      };
    }
  });
import { jsx as dGe, jsxs as ybS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SbS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as tmp } from "./react-runtime/react/esm-index-production.js";
function nmp(t) {
  const e = SbS(49),
    {
      row: n,
      renderRow: i,
      hostLine: r,
      open: s,
      onOpenChange: o,
      onNavigate: a
    } = t,
    {
      onBeforeTranscriptDisclosureChange: l
    } = VI();
  let c;
  e[0] !== n.entry ? (c = wbS(n.entry), e[0] = n.entry, e[1] = c) : c = e[1];
  const {
    action: u,
    details: d
  } = c;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = yr({
    rootClass: "agent-transcript-notification",
    stylexStyles: V5e.root
  }), e[2] = h) : h = e[2];
  const p = h,
    f = n.collapsedRows;
  let g, _;
  if (e[3] !== u || e[4] !== d || e[5] !== r || e[6] !== l || e[7] !== a || e[8] !== o || e[9] !== s || e[10] !== i || e[11] !== n.collapsedRows || e[12] !== n.entry) {
    _ = Symbol.for("react.early_return_sentinel");
    e: {
      const M = f.filter(kbS),
        N = M.length > 0;
      if (r !== void 0) {
        let j;
        e[15] === Symbol.for("react.memo_cache_sentinel") ? (j = yr({
          rootClass: "agent-transcript-notification",
          stylexStyles: [V5e.root, V5e.content]
        }), e[15] = j) : j = e[15];
        const $ = j;
        let H;
        e[16] !== i ? (H = W => dGe(tmp, {
          children: i(W)
        }, W.rowId), e[16] = i, e[17] = H) : H = e[17], _ = ybS("div", {
          className: $.className,
          style: $.style,
          children: [r, M.map(H)]
        });
        break e;
      }
      const O = n.entry.count === 1 && n.entry.navigable && a !== void 0 && d !== void 0;
      let U;
      if (e[18] !== O || e[19] !== a ? (U = O && a ? j => a(e4r(j.nativeEvent)) : void 0, e[18] = O, e[19] = a, e[20] = U) : U = e[20], g = U, N) {
        const j = s ?? !1;
        let $;
        e[21] === Symbol.for("react.memo_cache_sentinel") ? ($ = yr({
          rootClass: "agent-transcript-notification-content",
          stylexStyles: V5e.content
        }), e[21] = $) : $ = e[21];
        const H = $;
        let W;
        e[22] !== l || e[23] !== o ? (W = G => {
          l?.(), o?.(G);
        }, e[22] = l, e[23] = o, e[24] = W) : W = e[24];
        const z = j ? dGe("div", {
          className: H.className,
          style: H.style,
          children: M.map(G => dGe(tmp, {
            children: i(G)
          }, G.rowId))
        }) : null;
        let K;
        e[25] !== u || e[26] !== d || e[27] !== j || e[28] !== g || e[29] !== W || e[30] !== z ? (K = dGe("div", {
          className: p.className,
          style: p.style,
          children: dGe("div", {
            className: "ui-step-group-header",
            children: dGe(ZY, {
              action: u,
              className: "ui-step-group-collapsible agent-transcript-notification-collapsible",
              details: d,
              onDetailsClick: g,
              expandable: !0,
              open: j,
              onOpenChange: W,
              tabularNums: !0,
              tone: "tertiary",
              children: z
            })
          })
        }), e[25] = u, e[26] = d, e[27] = j, e[28] = g, e[29] = W, e[30] = z, e[31] = K) : K = e[31], _ = K;
        break e;
      }
    }
    e[3] = u, e[4] = d, e[5] = r, e[6] = l, e[7] = a, e[8] = o, e[9] = s, e[10] = i, e[11] = n.collapsedRows, e[12] = n.entry, e[13] = g, e[14] = _;
  } else g = e[13], _ = e[14];
  if (_ !== Symbol.for("react.early_return_sentinel")) return _;
  let b;
  e[32] !== u || e[33] !== d || e[34] !== g ? (b = dGe("div", {
    className: "ui-step-group-header",
    children: dGe(ZY, {
      action: u,
      className: "ui-step-group-collapsible agent-transcript-notification-collapsible",
      details: d,
      onDetailsClick: g,
      expandable: !1,
      open: !1,
      tabularNums: !0,
      tone: "tertiary"
    })
  }), e[32] = u, e[33] = d, e[34] = g, e[35] = b) : b = e[35];
  const y = b;
  if (!n.entry.navigable || !a || g) {
    let M;
    return e[36] !== y ? (M = dGe("div", {
      className: p.className,
      style: p.style,
      children: y
    }), e[36] = y, e[37] = M) : M = e[37], M;
  }
  let S;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (S = yr({
    rootClass: "agent-transcript-notification-navigable",
    stylexStyles: [V5e.root, rmp.clickable]
  }), e[38] = S) : S = e[38];
  const k = S;
  let w;
  e[39] !== a ? (w = M => {
    a(e4r(M.nativeEvent));
  }, e[39] = a, e[40] = w) : w = e[40];
  const T = w;
  let I;
  e[41] !== a ? (I = M => {
    (M.key === "Enter" || M.key === " ") && (M.preventDefault(), a(imp));
  }, e[41] = a, e[42] = I) : I = e[42];
  const A = I;
  let P;
  return e[43] !== k.className || e[44] !== k.style || e[45] !== T || e[46] !== A || e[47] !== y ? (P = dGe("div", {
    className: k.className,
    style: k.style,
    role: "button",
    tabIndex: 0,
    onClick: T,
    onKeyDown: A,
    children: y
  }), e[43] = k.className, e[44] = k.style, e[45] = T, e[46] = A, e[47] = y, e[48] = P) : P = e[48], P;
}
function kbS(t) {
  return t.kind !== "activityGroup" || $0n(t);
}
function wbS(t) {
  if (t.count > 1) {
    const e = t.taskKind === "subagent" ? "subagents" : "background tasks";
    return {
      action: "Finished",
      details: `${t.count} ${e}`
    };
  }
  return {
    action: t.action,
    details: t.title
  };
}
var imp,
  rmp,
  smp = L({
    "AgentTranscriptNotification.js"() {
      "use strict";

      E(), n4r(), _xa(), yO(), __i(), Zu(), pwe(), imp = {
        button: 0,
        altKey: !1,
        ctrlKey: !1,
        metaKey: !1
      }, rmp = {
        clickable: {
          kkrTdU: "ui-1ypdohk",
          kI3sdo: "ui-1a2a7pz",
          $$css: !0
        }
      };
    }
  });
import { jsx as G0n, jsxs as CbS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TbS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function EbS(t, e) {
  switch (t) {
    case "pending":
      return `Waiting for approval to use ${e}`;
    case "allowed":
      return `Allowed use of ${e}`;
    case "denied":
      return `Denied use of ${e}`;
    case "expired":
      return "Approval request expired";
    default:
      return t;
  }
}
function omp(t) {
  const e = TbS(6),
    {
      state: n,
      machineLabel: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = G0n(Bd.HeaderLeading, {
    children: G0n(Bd.HeaderIcon, {
      color: "secondary",
      children: G0n($t, {
        "aria-hidden": !0,
        name: "device-desktop",
        size: "sm"
      })
    })
  }), e[0] = r) : r = e[0];
  let s;
  e[1] !== i || e[2] !== n ? (s = EbS(n, i), e[1] = i, e[2] = n, e[3] = s) : s = e[3];
  let o;
  return e[4] !== s ? (o = G0n(Bd.Root, {
    children: CbS(Bd.Header, {
      variant: "flat",
      paddingBottom: !0,
      children: [r, G0n(Bd.HeaderContent, {
        children: G0n(Bd.HeaderTitle, {
          children: s
        })
      })]
    })
  }), e[4] = s, e[5] = o) : o = e[5], o;
}
var IbS = L({
  "AgentTranscriptPlacementDecisionCard.js"() {
    "use strict";

    E(), fwe(), xd();
  }
});
import { useState as amp, useRef as bxa, useCallback as xbS, useLayoutEffect as AbS } from "./react-runtime/react/esm-index-production.js";
function rjr(t, e) {
  const [n, i] = amp(null),
    [r, s] = amp(!1),
    o = bxa(!1),
    a = bxa(t);
  a.current = t;
  const l = bxa(e?.onOverflowOnce);
  l.current = e?.onOverflowOnce;
  const c = xbS(u => {
    i(u);
  }, []);
  return AbS(() => {
    if (!n) return;
    const u = () => {
      const h = n.scrollHeight > a.current;
      s(h), h && !o.current && l.current && (o.current = !0, l.current());
    };
    u();
    const d = new ResizeObserver(u);
    return d.observe(n), () => d.disconnect();
  }, [n]), {
    ref: c,
    isOverflowing: r
  };
}
var yxa = L({
  "useContentOverflow.js"() {
    "use strict";

    E();
  }
});
function RbS(t) {
  return t.replace(/\n{3,}/g, `

`);
}
function PbS(t) {
  if (t.type !== "paragraph") return !1;
  const e = t.content;
  return e === void 0 || e.length === 0 ? !0 : e.every(n => n.type === "text" && (n.text ?? "").length === 0);
}
function MbS(t) {
  if (t.type !== "doc" || !Array.isArray(t.content)) return t;
  const e = [];
  let n = 0,
    i = !1;
  for (const r of t.content) {
    if (PbS(r)) {
      if (n += 1, n > 1) {
        i = !0;
        continue;
      }
      e.push(r);
      continue;
    }
    n = 0, e.push(r);
  }
  return i ? {
    ...t,
    content: e
  } : t;
}
var lmp = L({
    "collapse-excessive-user-message-newlines.js"() {
      "use strict";

      E();
    }
  }),
  x2e,
  hGe,
  S_i = L({
    "prompt-chip.stylex.js"() {
      "use strict";

      E(), x2e = {
        root: {
          "--mention-chip-padding-y": "ui-1akwwmq",
          "--mention-chip-padding-x": "ui-13stir0",
          "--mention-chip-label-font-size": "ui-1fvbou3",
          "--mention-chip-label-line-height": "ui-9410xq",
          "--mention-chip-line-range-font-size": "ui-n1xiw6",
          k1xSpc: "ui-1kk3tc4",
          kGNEyG: "ui-1pha0wt",
          kXLuUW: "ui-14aswnv",
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-tyo1ns",
          kg5iWk: "ui-uemty4",
          kLKAdn: "ui-10lzvuo",
          kwRFfy: "ui-1pu47b7",
          kGO01o: "ui-1bnm0im",
          kZCmMZ: "ui-1pd81pu",
          kGuDYH: "ui-19cvnsf",
          k63SB2: "ui-20ajya",
          kLWn49: "ui-1evy7pa",
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-l1v4ol",
          kHBbk8: "ui-c8icb0",
          krdFHd: "ui-15mokao",
          kfmiAY: "ui-1ga7v0g",
          kT0f0o: "ui-16uus16",
          kVL7Gh: "ui-biv7yw",
          kMnn75: "ui-krqix3",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kxmVGU: "ui-y5mcqj",
          km8f2m: "ui-kk1bqk",
          k96MEf: "ui-wq62bn",
          k5Ofw7: "ui-74vjoi",
          kSJ0CW: "ui-1ih95fb",
          koaPKo: "ui-1vff3xp",
          kCyh2J: "ui-1ffv331",
          kgXx4x: "ui-165sjh",
          kBjukC: "ui-1w5ws34",
          kKGWhT: "ui-1dzpaj5",
          kLkRvE: "ui-1p58mzm ui-4err2h",
          k7KCAZ: "ui-xcwgru",
          kKXxxB: "ui-1vzgp15",
          kqUdNP: "ui-g98cju",
          $$css: !0
        },
        iconSlot: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kSGwAc: "ui-amitd3",
          kXLuUW: "ui-xymvpz",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          k71WvV: "ui-43o282",
          $$css: !0
        },
        setiGlyph: {
          kMwMTN: "ui-l1v4ol",
          k3aq6I: "ui-1uqg51p",
          $$css: !0
        },
        imageGlyph: {
          kzqmXN: "ui-qz99x5",
          kZKoxP: "ui-aon616",
          $$css: !0
        },
        label: {
          ks0D6T: "ui-13qrzjo",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        lineRange: {
          kMwMTN: "ui-w8astm",
          kGuDYH: "ui-ai5u9w",
          k63SB2: "ui-20ajya",
          keTefX: "ui-mtumec",
          $$css: !0
        },
        statusDot: {
          kSGwAc: "ui-amitd3",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-nythym",
          kZKoxP: "ui-1gc0yls",
          keTefX: "ui-1gk5ko7",
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        },
        statusDotError: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        statusDotWarning: {
          kWkggS: "ui-4bbodi",
          $$css: !0
        },
        statusDotNeutral: {
          kWkggS: "ui-xa9ouo",
          $$css: !0
        },
        quoteTooltip: {
          k1xSpc: "ui-104kibb",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          ks0D6T: "ui-1va8c73",
          kVQacm: "ui-b3r6kr",
          kgKLqz: "ui-1ua5tub",
          kJFfOR: "ui-1gzmk7r",
          khDVqt: "ui-126k92a",
          $$css: !0
        }
      }, hGe = {
        root: {
          k1xSpc: "ui-jp7ctv",
          kMwMTN: "ui-1izesbo",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-20ajya",
          $$css: !0
        },
        label: {
          k1xSpc: "ui-t0psk2",
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          kPef9Z: "ui-1ejq31n",
          k8ry5P: "ui-18oe1m7",
          kfdmCh: "ui-1sy0etr",
          kVhnKS: "ui-stzfhl",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          $$css: !0
        },
        labelClickable: {
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          $$css: !0
        },
        plainLabelBox: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kXLuUW: "ui-11njtxf",
          $$css: !0
        },
        searchPlaceholder: {
          kMwMTN: "ui-1e4uaio",
          kfzvcC: "ui-47corl",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        }
      };
    }
  }),
  GHt,
  Sxa,
  kxa = L({
    "prompt-list.stylex.js"() {
      "use strict";

      E(), GHt = {
        bulletList: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1ko875d ui-10syghv",
          kH6xsr: "ui-taz4m5",
          $$css: !0
        },
        orderedList: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1ko875d ui-10syghv",
          kH6xsr: "ui-3yw8vx",
          $$css: !0
        },
        listItem: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kGxUIe: "ui-1gs0fct",
          kP1sEF: "ui-1fgarty ui-8eovqt",
          kgzTxl: "ui-1943h6x",
          kOlAkY: "ui-k9ib7f",
          kgeoSG: "ui-1cpjm7i",
          $$css: !0
        }
      }, Sxa = {
        listNesting: {
          kHYajd: "ui-1412mtp",
          kg9Hzi: "ui-o8flso",
          kLGWdb: "ui-1crumoj",
          k9wDeN: "ui-yrm42u",
          kvQ4DG: "ui-5dvtp9",
          kxlqG3: "ui-ilnf7x",
          k6xlBd: "ui-jkogw",
          kf3eJe: "ui-xcilv9",
          $$css: !0
        }
      };
    }
  });
function cmp(t) {
  return t.replace(/\\/gu, "/").replace(/\/{2,}/gu, "/").replace(/\/\.(?=\/)/gu, "");
}
function DbS(t) {
  return dmp.test(cmp(t));
}
function NbS(t) {
  return sjr[t];
}
function LbS(t) {
  if (t === void 0 || t.length === 0) return;
  const e = t.trim().toLowerCase();
  if (e in sjr) return sjr[e];
}
function ObS(t) {
  if (t === "file" || t === "code" || t === "mcp") throw new Error("Use a non-cursor icon for file/code/mcp");
  return pmp[t];
}
function FbS(t) {
  const {
    mentionType: e,
    rawText: n,
    label: i,
    uuid: r,
    payload: s
  } = t;
  if (e === "code") {
    const a = s?.case === "codeSelection" ? (typeof s.fileName == "string" && s.fileName.length > 0 ? s.fileName : void 0) ?? (typeof s.filePath == "string" ? s.filePath.split(/[/\\]/u).pop() : void 0) : void 0,
      l = i || a;
    if (l) return l;
  }
  const o = n ?? i ?? r ?? "file.txt";
  return e === "folder" ? `${o}/` : o;
}
function BbS(t, e) {
  if (typeof t == "string" && t.startsWith("L") && t.length > 1) return t;
  if (e?.case === "codeSelection" && e.range) {
    const n = e.range,
      i = n.selectionStartLineNumber ?? n.startLineNumber ?? n.startLine,
      r = n.positionLineNumber ?? n.endLineNumber ?? n.endLine;
    if (typeof i == "number" && Number.isFinite(i)) return typeof r == "number" && Number.isFinite(r) && r !== i ? `L${i}-${r}` : `L${i}`;
  }
}
function UbS(t) {
  if (t.payload?.case === "uiElement") return {
    icon: {
      kind: "cursor",
      name: "inspect"
    }
  };
  if (t.mentionType === "mcp") return {
    icon: {
      kind: "image"
    }
  };
  const e = FbS({
      mentionType: t.mentionType,
      rawText: t.rawText,
      label: t.primaryText,
      uuid: t.uuid,
      payload: t.payload
    }),
    n = LbS(t.menuKindRaw);
  return n ? {
    icon: {
      kind: "cursor",
      name: n
    }
  } : t.mentionType === "file" && DbS(e) ? {
    icon: {
      kind: "cursor",
      name: "brush"
    }
  } : t.payload?.case === "codeSelection" && typeof t.payload.filePath == "string" && hmp.test(cmp(t.payload.filePath)) ? {
    icon: {
      kind: "cursor",
      name: "terminal"
    }
  } : t.mentionType === "file" || t.mentionType === "code" ? {
    icon: {
      kind: "seti",
      fileName: e
    }
  } : {
    icon: {
      kind: "cursor",
      name: ObS(t.mentionType)
    }
  };
}
var k_i,
  wxa,
  ump,
  dmp,
  hmp,
  pmp,
  sjr,
  ojr = L({
    "mention-chip-icon.js"() {
      "use strict";

      E(), k_i = 12, wxa = 13, ump = 14, dmp = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/iu, hmp = /(?:^|\/)\.cursor\/projects\/[^/]+\/terminals\/[^/]+\.txt$/iu, pmp = {
        browser: "globe",
        branch: "git-branch",
        canvas: "brush",
        chat: "chat-bubble",
        clipboard: "clipboard",
        cursorRule: "chip",
        doc: "book",
        folder: "folder",
        terminal: "terminal"
      }, sjr = {
        subagent: "chatBubble",
        mode: "chatBubble",
        skill: "sparkle",
        command: "terminal",
        action: "play",
        reference: "link"
      };
    }
  });
import { jsx as jbS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $bS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as HbS } from "./react-runtime/react/esm-index-production.js";
function w_i(t) {
  const e = $bS(8),
    {
      src: n,
      fallback: i,
      size: r
    } = t,
    s = r === void 0 ? ump : r,
    [o, a] = HbS(null);
  if (!(n !== void 0 && n !== "" && o !== n)) return i;
  let c, u;
  e[0] !== n ? (c = () => a(n), u = h => {
    i_i({
      src: n,
      naturalWidth: h.currentTarget.naturalWidth,
      naturalHeight: h.currentTarget.naturalHeight
    }) && a(n);
  }, e[0] = n, e[1] = c, e[2] = u) : (c = e[1], u = e[2]);
  let d;
  return e[3] !== s || e[4] !== n || e[5] !== c || e[6] !== u ? (d = jbS("img", {
    src: n,
    alt: "",
    draggable: !1,
    width: s,
    height: s,
    className: "ui-19kjcj4 ui-1lliihq ui-2lah0s ui-12gg3l5",
    onError: c,
    onLoad: u
  }), e[3] = s, e[4] = n, e[5] = c, e[6] = u, e[7] = d) : d = e[7], d;
}
var mmp = L({
  "TrayBrandIcon.js"() {
    "use strict";

    E(), hUr(), ojr();
  }
});
import { jsx as Cxa, jsxs as WbS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GbS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ajr(t) {
  const e = GbS(16),
    {
      src: n,
      statusDot: i,
      title: r,
      rootStyle: s
    } = t;
  let o, a, l;
  e[0] !== s ? (o = yn(fmp.root, s), a = "true", l = pi("ui-prompt-input-mcp-mention-icon", o.className), e[0] = s, e[1] = o, e[2] = a, e[3] = l) : (o = e[1], a = e[2], l = e[3]);
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = Cxa($t, {
    name: "logo-mcp",
    size: "sm"
  }), e[4] = c) : c = e[4];
  let u;
  e[5] !== n ? (u = Cxa(w_i, {
    fallback: c,
    src: n
  }), e[5] = n, e[6] = u) : u = e[6];
  let d;
  e[7] !== i ? (d = i ? Cxa("span", {
    ...{
      0: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm"
      },
      4: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-16kho9k"
      },
      2: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-4bbodi"
      },
      6: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-4bbodi"
      },
      1: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      5: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      3: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      7: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      }
    }[(i === "error") << 2 | (i === "warning") << 1 | (i === "neutral") << 0]
  }) : null, e[7] = i, e[8] = d) : d = e[8];
  let h;
  return e[9] !== o.style || e[10] !== a || e[11] !== l || e[12] !== u || e[13] !== d || e[14] !== r ? (h = WbS("span", {
    "aria-hidden": a,
    className: l,
    style: o.style,
    title: r,
    children: [u, d]
  }), e[9] = o.style, e[10] = a, e[11] = l, e[12] = u, e[13] = d, e[14] = r, e[15] = h) : h = e[15], h;
}
var fmp,
  gmp = L({
    "MentionChipImageIcon.js"() {
      "use strict";

      E(), Za(), rv(), mmp(), xd(), fmp = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1kky2od",
          kZKoxP: "ui-lup9mm",
          kXLuUW: "ui-xymvpz",
          $$css: !0
        }
      };
    }
  }),
  q0n,
  ljr,
  Txa,
  Exa = L({
    "mention-chip-dom.js"() {
      "use strict";

      E(), q0n = "ui-pill ui-prompt-input-mention-chip", ljr = {
        "data-variant": "filled",
        "data-color": "blue",
        "data-radius": "base"
      }, Txa = "promptInputMentionChipIntendedRemoval";
    }
  });
import { jsx as O0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z0n } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qbS(t) {
  const e = z0n(26);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    onActivate: r,
    color: i,
    render: l,
    ref: a,
    onClick: s,
    onKeyDown: o,
    ...n
  } = t, c = T => {
    s?.(T), !(!r || T.defaultPrevented) && (T.preventDefault(), T.stopPropagation(), r(T));
  }, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = c;
  let d;
  e[9] !== r || e[10] !== o ? (d = T => {
    o?.(T), !(!r || T.defaultPrevented || !_mp(T)) && (T.preventDefault(), T.stopPropagation(), r(T));
  }, e[9] = r, e[10] = o, e[11] = d) : d = e[11];
  const h = d;
  let p;
  e[12] !== i ? (p = yn(vmp, x2e.root, i !== void 0 && bmp.tint(i)), e[12] = i, e[13] = p) : p = e[13];
  const f = p,
    g = r ? "button" : void 0,
    _ = r ? 0 : void 0,
    b = `${q0n} ${f.className ?? ""}`,
    y = s || r ? u : void 0,
    S = o || r ? h : void 0;
  let k;
  e[14] !== n || e[15] !== f.style || e[16] !== g || e[17] !== _ || e[18] !== b || e[19] !== y || e[20] !== S ? (k = {
    ...ljr,
    role: g,
    tabIndex: _,
    ...n,
    className: b,
    style: f.style,
    onClick: y,
    onKeyDown: S
  }, e[14] = n, e[15] = f.style, e[16] = g, e[17] = _, e[18] = b, e[19] = y, e[20] = S, e[21] = k) : k = e[21];
  let w;
  return e[22] !== a || e[23] !== l || e[24] !== k ? (w = {
    defaultTagName: "span",
    render: l,
    ref: a,
    props: k
  }, e[22] = a, e[23] = l, e[24] = k, e[25] = w) : w = e[25], Z8t(w);
}
function zbS(t) {
  const e = z0n(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(x2e.iconSlot), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = O0t("span", {
    "aria-hidden": "true",
    "data-mention-chip-icon": "",
    ...i,
    children: n
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function VbS(t) {
  const e = z0n(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(x2e.label), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = O0t("span", {
    ...i,
    children: n
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function KbS(t) {
  const e = z0n(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(x2e.lineRange), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = O0t("span", {
    "data-mention-chip-detail": "",
    ...i,
    children: n
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function YbS(t) {
  const e = z0n(5),
    {
      status: n
    } = t;
  let i;
  e[0] !== n ? (i = yn(x2e.statusDot, n === "error" && x2e.statusDotError, n === "warning" && x2e.statusDotWarning, n === "neutral" && x2e.statusDotNeutral), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== n || e[3] !== i ? (r = O0t("span", {
    "aria-hidden": "true",
    "data-mention-chip-status-dot": n,
    ...i
  }), e[2] = n, e[3] = i, e[4] = r) : r = e[4], r;
}
function XbS(t) {
  const e = z0n(8),
    {
      icon: n,
      color: i
    } = t,
    r = AWe();
  switch (n.kind) {
    case "cursor":
      {
        let s;
        return e[0] !== i || e[1] !== n.name ? (s = O0t($t, {
          name: n.name,
          color: i,
          size: k_i
        }), e[0] = i, e[1] = n.name, e[2] = s) : s = e[2], s;
      }
    case "image":
      {
        let s;
        return e[3] !== n.src ? (s = O0t(ajr, {
          src: n.src,
          rootStyle: x2e.imageGlyph
        }), e[3] = n.src, e[4] = s) : s = e[4], s;
      }
    case "seti":
      {
        let s;
        return e[5] !== r || e[6] !== n.fileName ? (s = r === "seti" ? O0t(I4, {
          name: n.fileName,
          size: 18,
          rootStyle: x2e.setiGlyph
        }) : O0t(I4, {
          name: n.fileName,
          size: k_i
        }), e[5] = r, e[6] = n.fileName, e[7] = s) : s = e[7], s;
      }
    default:
      return n;
  }
}
var vmp,
  _mp,
  bmp,
  wwe,
  ymp = L({
    "MentionChip.js"() {
      "use strict";

      E(), Za(), S_i(), gmp(), Exa(), ojr(), J8t(), RSn(), ort(), xd(), vmp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, _mp = t => t.key === "Enter" || t.key === " ", bmp = {
        tint: t => [{
          kMwMTN: t != null ? "ui-14rh7hd" : t,
          $$css: !0
        }, {
          "--x-color": t ?? void 0
        }]
      }, wwe = {
        Root: qbS,
        Icon: zbS,
        Glyph: XbS,
        Label: VbS,
        Detail: KbS,
        Status: YbS
      };
    }
  });
import { jsx as Smp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QbS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZbS(t) {
  return t.tooltipContent && t.tooltipContent.kind === "quote" ? Smp("span", {
    ...yn(x2e.quoteTooltip),
    children: t.tooltipContent.text
  }) : t.tooltipText;
}
function kmp(t) {
  const e = QbS(6),
    {
      chip: n,
      children: i
    } = t;
  if (!n.tooltipContent) return i;
  const r = n.tooltipText;
  let s;
  e[0] !== n ? (s = ZbS(n), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== i || e[3] !== n.tooltipText || e[4] !== s ? (o = Smp(Cs, {
    "aria-label": r,
    content: s,
    offset: 6,
    placement: "top",
    children: i
  }), e[2] = i, e[3] = n.tooltipText, e[4] = s, e[5] = o) : o = e[5], o;
}
var wmp = L({
  "MentionChipTooltip.js"() {
    "use strict";

    E(), Za(), S_i(), tL();
  }
});
function Yz(t) {
  if (Object.prototype.toString.call(t) !== "[object Object]") return;
  const e = Object.getPrototypeOf(t);
  if (!(e !== Object.prototype && e !== null)) return t;
}
function tst(t) {
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function Ixa(t) {
  const e = Yz(t),
    n = tst(e?.name);
  if (n === void 0 || !t_e(n)) return;
  const i = tst(e?.color),
    r = i !== void 0 && xmp.has(i) ? i : void 0;
  return r === void 0 ? {
    name: n
  } : {
    name: n,
    color: r
  };
}
function V0n(t) {
  const e = Yz(t);
  return e ? typeof e.scheme == "string" && typeof e.path == "string" : !1;
}
function JbS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "fileSelection" && V0n(e.uri);
}
function eyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "folderSelection" && typeof e.relativePath == "string";
}
function tyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "docSelection" && typeof e.docId == "string" && typeof e.name == "string" && (e.url === void 0 || typeof e.url == "string");
}
function nyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "cursorRule" && typeof e.filename == "string";
}
function iyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "terminalFile" && V0n(e.uri) && typeof e.text == "string";
}
function ryS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "codeSelection" && (V0n(e.uri) || Yz(e.uri) !== void 0);
}
function syS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "browserConnection" && typeof e.mode == "string";
}
function oyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "browserSelection" && typeof e.browserId == "string" && typeof e.url == "string";
}
function ayS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "gitPRDiffSelection" && typeof e.prUrl == "string" && typeof e.filePath == "string" && typeof e.startLine == "number" && Number.isFinite(e.startLine) && typeof e.endLine == "number" && Number.isFinite(e.endLine) && typeof e.diffContent == "string";
}
function lyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "chatSelection" && typeof e.agentId == "string" && typeof e.selectedText == "string";
}
function cyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "pastChatSelection" && typeof e.agentId == "string" && typeof e.name == "string" && (e.isSideChat === void 0 || e.isSideChat === !0) && (e.transcriptUri === void 0 || V0n(e.transcriptUri));
}
function uyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "branch" && typeof e.commandFilename == "string" && typeof e.content == "string";
}
function dyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "mcpSelection";
}
function hyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "canvasSelection" && typeof e.referenceId == "string" && e.referenceId.length > 0;
}
function pyS(t) {
  const e = Yz(t);
  return e !== void 0 && e.case === "uiElement" && typeof e.element == "string" && typeof e.xpath == "string" && typeof e.textContent == "string" && typeof e.extra == "string";
}
function C_i(t) {
  const e = Yz(t);
  if (!e) return {};
  const n = tst(e.mentionTypeRaw),
    i = tst(e.mentionType),
    r = n ?? (i && !F0t(i) ? i : void 0);
  return {
    uuid: tst(e.uuid),
    label: tst(e.label),
    rawText: tst(e.rawText),
    plainText: tst(e.plainText),
    secondaryText: tst(e.secondaryText),
    mentionType: F0t(e.mentionType),
    mentionTypeRaw: r,
    chipIcon: Ixa(e.chipIcon),
    payload: pGe(e.payload)
  };
}
function xxa(t) {
  const e = C_i(t);
  if (!e.uuid) return;
  const n = e.mentionTypeRaw?.toLowerCase(),
    i = e.mentionType ?? (n && ujr.has(n) ? n : "file");
  return {
    uuid: e.uuid,
    type: i,
    label: e.label ?? e.rawText ?? e.uuid,
    rawText: e.rawText,
    ...(e.plainText !== void 0 ? {
      plainText: e.plainText
    } : {}),
    ...(e.chipIcon !== void 0 ? {
      chipIcon: e.chipIcon
    } : {}),
    secondaryText: e.secondaryText,
    payload: e.payload
  };
}
function Cmp(t) {
  return ujr.has(t);
}
function Axa(t) {
  const e = F0t(t.mentionType);
  if (e !== void 0) return e;
  const n = (t.mentionTypeRaw ?? t.mentionType ?? "").trim().toLowerCase();
  return n.length > 0 && ujr.has(n) ? n : "file";
}
function F0t(t) {
  if (typeof t == "string") return Tmp.has(t) ? t : void 0;
}
function cjr(t) {
  return {
    case: "uiElement",
    ...t
  };
}
function pGe(t) {
  const e = Yz(t);
  if (!e) return;
  const n = e.case;
  if (typeof n != "string" || !Imp.has(n)) return;
  const i = n;
  switch (i) {
    case "fileSelection":
      return JbS(t) ? t : void 0;
    case "folderSelection":
      return eyS(t) ? t : void 0;
    case "docSelection":
      return tyS(t) ? t : void 0;
    case "cursorRule":
      return nyS(t) ? t : void 0;
    case "terminalFile":
      return iyS(t) ? t : void 0;
    case "codeSelection":
      return ryS(t) ? t : void 0;
    case "browserConnection":
      return syS(t) ? t : void 0;
    case "browserSelection":
      return oyS(t) ? t : void 0;
    case "gitPRDiffSelection":
      return ayS(t) ? t : void 0;
    case "chatSelection":
      return lyS(t) ? t : void 0;
    case "pastChatSelection":
      return cyS(t) ? t : void 0;
    case "uiElement":
      return pyS(t) ? t : void 0;
    case "branch":
      return uyS(t) ? t : void 0;
    case "mcpSelection":
      return dyS(t) ? t : void 0;
    case "canvasSelection":
      return hyS(t) ? t : void 0;
    default:
      return i;
  }
}
var ujr,
  Tmp,
  Emp,
  Imp,
  xmp,
  B0t = L({
    "mention-chip-utils.js"() {
      "use strict";

      E(), jHe(), ujr = new Set(["subagent", "mode", "skill", "command", "action", "reference"]), Tmp = new Set(Object.keys({
        file: !0,
        code: !0,
        chat: !0,
        folder: !0,
        doc: !0,
        cursorRule: !0,
        browser: !0,
        terminal: !0,
        branch: !0,
        mcp: !0,
        canvas: !0,
        clipboard: !0
      })), Emp = ["fileSelection", "folderSelection", "docSelection", "cursorRule", "terminalFile", "codeSelection", "browserConnection", "browserSelection", "gitPRDiffSelection", "chatSelection", "pastChatSelection", "uiElement", "branch", "mcpSelection", "canvasSelection"], Imp = new Set(Emp), xmp = new Set(["primary", "secondary", "tertiary", "quaternary", "git-added", "git-modified", "git-removed", "git-untracked", "cyan", "blue", "red", "green", "success", "danger", "yellow", "magenta", "orange", "purple", "accent", "brand"]);
    }
  });
function K0n(t) {
  return t !== void 0 && Number.isFinite(t) && t >= 1 ? Math.floor(t) : void 0;
}
function myS(t) {
  if (!t) return {
    startLine: 1,
    endLine: 1
  };
  const e = K0n(t.selectionStartLineNumber) ?? K0n(t.startLineNumber) ?? K0n(t.startLine) ?? 1,
    n = K0n(t.positionLineNumber) ?? K0n(t.endLineNumber) ?? K0n(t.endLine) ?? e;
  return {
    startLine: e,
    endLine: Math.max(e, n)
  };
}