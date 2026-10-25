import { c as bQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as hsu } from "./react-runtime/react/esm-index-production.js";
function yQf(e) {
  const t = bQf(12),
    {
      src: n,
      size: i,
      fallbackSize: r
    } = e,
    [s, o] = hsu(!1),
    [a, c] = hsu(n);
  if (n !== a && (c(n), o(!1)), s) {
    const v = r ?? i;
    let b;
    return t[0] !== v ? (b = dsu(csu, {
      size: v,
      "aria-hidden": !0
    }), t[0] = v, t[1] = b) : b = t[1], b;
  }
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-1lliihq ui-19kjcj4 ui-1cum3z5"
  }, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] !== i ? (h = {
    ...u.style,
    width: i,
    height: i
  }, t[3] = i, t[4] = h) : h = t[4];
  let p;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (p = () => o(!0), t[5] = p) : p = t[5];
  let g;
  t[6] !== n ? (g = v => {
    $3i({
      src: n,
      naturalWidth: v.currentTarget.naturalWidth,
      naturalHeight: v.currentTarget.naturalHeight
    }) && o(!0);
  }, t[6] = n, t[7] = g) : g = t[7];
  let f;
  return t[8] !== n || t[9] !== h || t[10] !== g ? (f = dsu("img", {
    className: u.className,
    style: h,
    src: n,
    alt: "",
    "aria-hidden": !0,
    onError: p,
    onLoad: g
  }), t[8] = n, t[9] = h, t[10] = g, t[11] = f) : f = t[11], f;
}
var SQf = W({
  "McpServerIconImage.js"() {
    "use strict";

    I(), lsu(), H3i();
  }
});
import { c as kQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as wQf } from "./react-runtime/react/esm-index-production.js";
function CQf(e) {
  const t = kQf(6),
    {
      mcpServerIconStore: n
    } = HE();
  let i;
  t[0] !== n || t[1] !== e ? (i = a => e && n ? n.subscribe(e, a) : psu, t[0] = n, t[1] = e, t[2] = i) : i = t[2];
  const r = i;
  let s;
  return t[3] !== n || t[4] !== e ? (s = () => e ? n?.getIcon(e) : void 0, t[3] = n, t[4] = e, t[5] = s) : s = t[5], wQf(r, s);
}
var psu,
  TQf = W({
    "use-mcp-server-icon.js"() {
      "use strict";

      I(), yN(), psu = () => {};
    }
  });
import { jsx as msu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as EQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gsu(e) {
  const t = EQf(6),
    {
      serverId: n,
      glyphSize: i,
      faviconSize: r,
      src: s
    } = e,
    o = CQf(n),
    a = s ?? o;
  if (a) {
    let l;
    return t[0] !== r || t[1] !== i || t[2] !== a ? (l = msu(yQf, {
      src: a,
      size: r,
      fallbackSize: i
    }), t[0] = r, t[1] = i, t[2] = a, t[3] = l) : l = t[3], l;
  }
  let c;
  return t[4] !== i ? (c = msu(csu, {
    size: i,
    "aria-hidden": !0
  }), t[4] = i, t[5] = c) : c = t[5], c;
}
var fsu = W({
  "McpServerIcon.js"() {
    "use strict";

    I(), lsu(), SQf(), TQf();
  }
});
import { jsx as IQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vsu(e) {
  const t = xQf(8),
    {
      size: n,
      radius: i,
      children: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-9f619 ui-b3r6kr ui-f1vpex ui-mkeg23 ui-1y0btm7 ui-16sux1g ui-1wd3ewq"
  }, t[0] = s) : s = t[0];
  const o = s,
    a = `${n}px`,
    c = `${n}px`,
    l = typeof i == "number" ? `${i}px` : i;
  let u;
  t[1] !== a || t[2] !== c || t[3] !== l ? (u = {
    ...o.style,
    width: a,
    height: c,
    borderRadius: l
  }, t[1] = a, t[2] = c, t[3] = l, t[4] = u) : u = t[4];
  let h;
  return t[5] !== r || t[6] !== u ? (h = IQf("span", {
    className: o.className,
    style: u,
    children: r
  }), t[5] = r, t[6] = u, t[7] = h) : h = t[7], h;
}
var jOs,
  _su = W({
    "McpServerIconChip.js"() {
      "use strict";

      I(), jOs = 4;
    }
  });
import { jsx as bsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function W3i(e) {
  const t = AQf(3),
    {
      serverId: n,
      src: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = bsu(vsu, {
    size: VOs,
    radius: ysu,
    children: bsu(gsu, {
      serverId: n,
      src: i,
      glyphSize: ksu,
      faviconSize: Ssu
    })
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
var VOs,
  ysu,
  Ssu,
  ksu,
  G3i = W({
    "McpToolCallIcon.js"() {
      "use strict";

      I(), fsu(), _su(), VOs = 16, ysu = jOs, Ssu = VOs - 2, ksu = 12;
    }
  });
import { jsx as ete, jsxs as j3i, Fragment as wsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Csu(e) {
  const t = RQf(29),
    {
      callId: n,
      approval: i,
      children: r,
      approvalReason: s,
      hideReasonWhenAllowlistMode: o,
      runLabel: a
    } = e,
    c = a === void 0 ? "Run" : a,
    l = Viu(n, i),
    u = l !== null;
  let h;
  t[0] !== u ? (h = {
    enabled: u
  }, t[0] = u, t[1] = h) : h = t[1];
  const {
      ref: p,
      width: g
    } = f3i(h),
    f = g === 0 || g >= Tsu;
  if (!l) return r;
  const v = i?.subject;
  let b;
  t[2] !== l || t[3] !== i?.alwaysAllowLabel || t[4] !== f ? (b = l.addToAllowlist !== null && f ? ete(Sr, {
    variant: "secondary",
    onClick: () => l.addToAllowlist?.(),
    children: i?.alwaysAllowLabel ?? "Always Run"
  }) : null, t[2] = l, t[3] = i?.alwaysAllowLabel, t[4] = f, t[5] = b) : b = t[5];
  const y = b,
    w = i?.runLabel ?? c;
  let E;
  t[6] !== l.run || t[7] !== w ? (E = ete(Sr, {
    variant: "primary",
    onClick: l.run,
    kbs: "\u23CE",
    children: w
  }), t[6] = l.run, t[7] = w, t[8] = E) : E = t[8];
  const x = E;
  let A;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    "data-tool-approval-gate": ""
  }, t[9] = A) : A = t[9];
  let M;
  t[10] !== r || t[11] !== p || t[12] !== v ? (M = v ? j3i(wsu, {
    children: [j3i(Qu.Header, {
      variant: "flat",
      children: [ete(Qu.HeaderLeading, {
        children: ete(Qu.HeaderIcon, {
          color: "secondary",
          children: ete(W3i, {
            serverId: v.source
          })
        })
      }), ete(Qu.HeaderContent, {
        children: ete(Qu.HeaderTitle, {
          children: v.source
        })
      })]
    }), ete(Qu.Content, {
      children: ete("div", {
        ref: p,
        children: ete($s, {
          as: "p",
          color: "primary",
          size: "md",
          children: v.title
        })
      })
    })]
  }) : ete(Qu.Content, {
    children: ete("div", {
      ref: p,
      children: r
    })
  }), t[10] = r, t[11] = p, t[12] = v, t[13] = M) : M = t[13];
  let D;
  t[14] !== l.skip ? (D = ete(Sr, {
    variant: "text",
    onClick: l.skip,
    children: "Skip"
  }), t[14] = l.skip, t[15] = D) : D = t[15];
  let L;
  t[16] !== y || t[17] !== x ? (L = y !== null ? j3i(wsu, {
    children: [y, x]
  }) : x, t[16] = y, t[17] = x, t[18] = L) : L = t[18];
  let O;
  t[19] !== L || t[20] !== D ? (O = ete(Qu.Footer, {
    rootStyle: Esu.footer,
    secondaryAction: D,
    primaryAction: L
  }), t[19] = L, t[20] = D, t[21] = O) : O = t[21];
  let F;
  t[22] !== O || t[23] !== M ? (F = j3i(Qu.Root, {
    dataAttributes: A,
    children: [M, O]
  }), t[22] = O, t[23] = M, t[24] = F) : F = t[24];
  const H = F;
  let B;
  return t[25] !== s || t[26] !== H || t[27] !== o ? (B = ete(_Os, {
    reason: s,
    hideWhenAllowlistMode: o,
    children: H
  }), t[25] = s, t[26] = H, t[27] = o, t[28] = B) : B = t[28], B;
}
var Tsu,
  Esu,
  Isu = W({
    "ToolApprovalGate.js"() {
      "use strict";

      I(), $nu(), pw(), mw(), G3i(), Uxn(), Ade(), qiu(), Tsu = 240, Esu = {
        footer: {
          kGO01o: "ui-usxwy5",
          $$css: !0
        }
      };
    }
  });
import { jsx as Jyt, jsxs as V3i, Fragment as MQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as PQf } from "./react-runtime/react/esm-index-production.js";
function LQf() {
  return xsu.body;
}
function NQf(e) {
  const t = DQf(21),
    {
      action: n,
      details: i,
      loading: r,
      title: s,
      children: o
    } = e,
    [a, c] = PQf(!1);
  let l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => c(!1), t[0] = l) : l = t[0];
  const u = l,
    h = o != null && !r;
  let p;
  t[1] !== o ? (p = typeof o == "function" ? o(u) : o, t[1] = o, t[2] = p) : p = t[2];
  const g = p;
  let f;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(LQf()), t[3] = f) : f = t[3];
  const v = f;
  let b;
  t[4] !== h ? (b = h ? () => c(!0) : void 0, t[4] = h, t[5] = b) : b = t[5];
  let y;
  t[6] !== n || t[7] !== i || t[8] !== r || t[9] !== b ? (y = Jyt(r0, {
    action: n,
    details: i,
    loading: r,
    onClick: b
  }), t[6] = n, t[7] = i, t[8] = r, t[9] = b, t[10] = y) : y = t[10];
  let w;
  t[11] !== n || t[12] !== i || t[13] !== h || t[14] !== a || t[15] !== g || t[16] !== s ? (w = h && V3i(Ql, {
    open: a,
    onOpenChange: c,
    size: "xl",
    children: [V3i(Ql.Header, {
      children: [V3i("div", {
        children: [Jyt(Ql.Title, {
          children: s ?? n
        }), i && Jyt(Ql.Description, {
          children: i
        })]
      }), Jyt(Ql.Close, {})]
    }), Jyt(Ql.Content, {
      children: Jyt(n0, {
        maxHeight: 600,
        bottomFadeSize: 40,
        bottomFadeStartOpacity: .15,
        children: Jyt("div", {
          className: v.className,
          style: v.style,
          children: g
        })
      })
    })]
  }), t[11] = n, t[12] = i, t[13] = h, t[14] = a, t[15] = g, t[16] = s, t[17] = w) : w = t[17];
  let E;
  return t[18] !== y || t[19] !== w ? (E = V3i(MQf, {
    children: [y, w]
  }), t[18] = y, t[19] = w, t[20] = E) : E = t[20], E;
}
var xsu,
  OQf = W({
    "ToolCallDialog.js"() {
      "use strict";

      I(), Ac(), Yse(), kX(), RM(), xsu = {
        body: {
          kLKAdn: "ui-1t8xvyj",
          $$css: !0
        }
      };
    }
  });
import { jsx as Qxn, jsxs as FQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Asu } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BQf(e) {
  const t = Asu(11),
    {
      text: n,
      menu: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-1n2onr6 ui-1ua6jya ui-178xt8z ui-13fuv20 ui-1aeic0j ui-s1s249 ui-32b0ac ui-141kqco ui-so031l ui-1q0q8m5 ui-17fyfba ui-e0pwq ui-19ypqd9 ui-1arpupx ui-1m7fhj7 ui-b3r6kr"
  }, t[0] = r) : r = t[0];
  const s = r.className;
  let o;
  t[1] !== i ? (o = i ? Qxn("div", {
    className: "ui-10l6tqk ui-1jgjl8u ui-1s3hisn ui-1vjfegm ui-1ua6jya ui-1e1y6u3 ui-19aaqeu",
    children: i
  }) : null, t[1] = i, t[2] = o) : o = t[2];
  const a = i ? c7t.codeWithMenu : null;
  let c;
  t[3] !== a ? (c = qr({
    rootClass: "agent-transcript-mcp-tool-call__code",
    stylexStyles: [c7t.code, c7t.codeInset, a]
  }), t[3] = a, t[4] = c) : c = t[4];
  let l;
  t[5] !== c.className || t[6] !== n ? (l = Qxn(n0, {
    direction: "vertical",
    scrollbarVisibility: "hover",
    allowScrollChaining: !0,
    maxHeight: qOs,
    children: Qxn("pre", {
      className: c.className,
      children: n
    })
  }), t[5] = c.className, t[6] = n, t[7] = l) : l = t[7];
  let u;
  return t[8] !== o || t[9] !== l ? (u = FQf("div", {
    className: s,
    children: [o, l]
  }), t[8] = o, t[9] = l, t[10] = u) : u = t[10], u;
}
function UQf(e) {
  const t = Asu(3),
    {
      json: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = qr({
    rootClass: "agent-transcript-mcp-tool-call__code",
    stylexStyles: [c7t.code, c7t.arguments]
  }), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = Qxn(n0, {
    direction: "vertical",
    scrollbarVisibility: "hover",
    allowScrollChaining: !0,
    maxHeight: qOs,
    children: Qxn("pre", {
      className: i.className,
      children: n
    })
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
function Rsu(e) {
  if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).length === 0) return "";
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return "";
  }
}
var qOs,
  c7t,
  Msu = W({
    "McpToolCallCodeSurface.js"() {
      "use strict";

      I(), yh(), RM(), qOs = 240, c7t = {
        code: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-19aaqeu",
          kMv6JI: "ui-ul7cyv",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          khDVqt: "ui-126k92a",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        codeInset: {
          k8WAf4: "ui-1lqmthn",
          kE3dHu: "ui-o7x2bt",
          kpe85a: "ui-16b7oty",
          $$css: !0
        },
        arguments: {
          keoZOQ: "ui-gugv5t",
          kE3dHu: "ui-1462fch",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        codeWithMenu: {
          kpe85a: "ui-7zx35h",
          $$css: !0
        }
      };
    }
  });
import { jsx as $Qf, jsxs as HQf, Fragment as WQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dsu(e) {
  const t = GQf(6),
    {
      toolName: n,
      serverName: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = qr({
    rootClass: "ui-tool-call-line-detail-strong",
    stylexStyles: stu()
  }), t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] !== n ? (o = $Qf("span", {
    className: s.className,
    style: s.style,
    children: n
  }), t[1] = n, t[2] = o) : o = t[2];
  let a;
  return t[3] !== i || t[4] !== o ? (a = HQf(WQf, {
    children: [o, " ", "in ", i]
  }), t[3] = i, t[4] = o, t[5] = a) : a = t[5], a;
}
var Psu = W({
  "McpToolCallDetails.js"() {
    "use strict";

    I(), Yse(), yh();
  }
});
import { jsxs as Lsu, Fragment as jQf, jsx as VQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Nsu(e) {
  const t = qQf(23),
    {
      toolCase: n,
      isNewFile: i,
      path: r,
      onFileClick: s,
      onFileContextMenu: o
    } = e;
  let a;
  t[0] !== i || t[1] !== n ? (a = XFi({
    toolCase: n,
    isNewFile: i
  }), t[0] = i, t[1] = n, t[2] = a) : a = t[2];
  const c = a.error;
  let l;
  t[3] !== s || t[4] !== r ? (l = r && s ? () => s(r) : void 0, t[3] = s, t[4] = r, t[5] = l) : l = t[5];
  const u = l;
  let h;
  t[6] !== o || t[7] !== r ? (h = r && o ? A => o(A, r) : void 0, t[6] = o, t[7] = r, t[8] = h) : h = t[8];
  const p = h;
  let g;
  t[9] !== u ? (g = u ? A => {
    (A.key === "Enter" || A.key === " ") && (A.preventDefault(), u());
  } : void 0, t[9] = u, t[10] = g) : g = t[10];
  const f = g,
    v = u ? "button" : void 0,
    b = u ? 0 : void 0;
  let y;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    0: {
      className: "ui-19aaqeu ui-1yn0g08"
    },
    1: {
      className: "ui-19aaqeu ui-1yn0g08 ui-1ypdohk"
    }
  }, t[11] = y) : y = t[11];
  const w = y[!!u << 0];
  let E;
  t[12] !== r ? (E = r ? Lsu(jQf, {
    children: [" ", VQf("span", {
      className: "ui-4b2ntj",
      children: r
    })]
  }) : null, t[12] = r, t[13] = E) : E = t[13];
  let x;
  return t[14] !== c || t[15] !== u || t[16] !== p || t[17] !== f || t[18] !== v || t[19] !== b || t[20] !== w || t[21] !== E ? (x = Lsu("div", {
    role: v,
    tabIndex: b,
    ...w,
    onClick: u,
    onContextMenu: p,
    onKeyDown: f,
    children: [c, E]
  }), t[14] = c, t[15] = u, t[16] = p, t[17] = f, t[18] = v, t[19] = b, t[20] = w, t[21] = E, t[22] = x) : x = t[22], x;
}
var zQf = W({
  "PendingFileChangeApprovalLine.js"() {
    "use strict";

    I(), j8t();
  }
});
import { jsx as KQf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as YQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Osu(e) {
  const t = YQf(13),
    {
      vm: n,
      loading: i,
      hasError: r,
      startedAtMs: s,
      onFileClick: o
    } = e;
  let a;
  t[0] !== r || t[1] !== i || t[2] !== s || t[3] !== n ? (a = N_e({
    vm: n,
    loading: i,
    hasError: r,
    startedAtMs: s
  }), t[0] = r, t[1] = i, t[2] = s, t[3] = n, t[4] = a) : a = t[4];
  const c = a,
    l = i ? void 0 : n.downloadUri;
  let u;
  t[5] !== l || t[6] !== o ? (u = l && o ? () => o(l) : void 0, t[5] = l, t[6] = o, t[7] = u) : u = t[7];
  const h = u;
  let p;
  return t[8] !== c.action || t[9] !== c.details || t[10] !== h || t[11] !== i ? (p = KQf(r0, {
    action: c.action,
    details: c.details,
    loading: i,
    onClick: h
  }), t[8] = c.action, t[9] = c.details, t[10] = h, t[11] = i, t[12] = p) : p = t[12], p;
}
var Fsu = W({
  "ReadMcpResourceToolCallLine.js"() {
    "use strict";

    I(), Yse(), xde();
  }
});
import { jsx as fq, jsxs as q3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bsu } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XQf(e) {
  return e.description || "Task";
}
function Usu(e) {
  return e.outcome.resultCase === "error";
}
function ZQf(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n.type === "tool-call") {
      const i = a2s({
        loading: n.status === "generating",
        startedAtMs: n.startedAtMs,
        vm: n.toolCallVm
      });
      if (i) return i;
    }
  }
}
function zOs(e) {
  return e.steps.filter(t => !(t.type === "assistant-message" && t.message.trim().length === 0));
}
function QQf(e, t, n) {
  if (n) {
    const i = n.turns.flatMap(s => zOs(s)),
      r = ZQf(i);
    if (r) return r;
  }
  return t ? "Generating" : Usu(e) ? "Error" : "Completed";
}
function JQf(e) {
  const t = Bsu(5),
    {
      turn: n,
      renderStep: i
    } = e;
  let r;
  t[0] !== n ? (r = zOs(n), t[0] = n, t[1] = r) : r = t[1];
  const s = r;
  if (s.length === 0) return null;
  let o;
  return t[2] !== s || t[3] !== i ? (o = fq("div", {
    className: "ui-turn-view",
    children: fq("div", {
      className: "ui-turn-view__steps",
      children: fq(Anu, {
        steps: s,
        renderStep: i
      })
    })
  }), t[2] = s, t[3] = i, t[4] = o) : o = t[4], o;
}
function eJf(e) {
  const t = Bsu(45),
    {
      vm: n,
      loading: i,
      subagentConversation: r,
      renderStep: s
    } = e,
    [o, a] = Kse(!1);
  let c;
  t[0] !== n ? (c = XQf(n), t[0] = n, t[1] = c) : c = t[1];
  const l = c;
  let u;
  t[2] !== n ? (u = Usu(n), t[2] = n, t[3] = u) : u = t[3];
  const h = u;
  let p;
  t[4] !== i || t[5] !== r || t[6] !== n ? (p = QQf(n, i, r), t[4] = i, t[5] = r, t[6] = n, t[7] = p) : p = t[7];
  const g = p;
  let f;
  t[8] !== r?.turns ? (f = r?.turns ?? [], t[8] = r?.turns, t[9] = f) : f = t[9];
  const v = f;
  let b;
  t[10] !== h || t[11] !== v ? (b = v.some(iJf) || h, t[10] = h, t[11] = v, t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] !== y || t[14] !== a ? (w = y ? () => a(nJf) : void 0, t[13] = y, t[14] = a, t[15] = w) : w = t[15];
  let E;
  t[16] !== h || t[17] !== i ? (E = fq(Qu.HeaderLeading, {
    children: fq(Qu.HeaderIcon, {
      children: i ? fq(ki, {
        name: "loading",
        size: "base",
        modifier: "spin"
      }) : h ? fq(ki, {
        name: "error",
        size: "base",
        color: "red"
      }) : fq(ki, {
        name: "check-circle",
        size: "base",
        color: "secondary"
      })
    })
  }), t[16] = h, t[17] = i, t[18] = E) : E = t[18];
  let x;
  t[19] !== i || t[20] !== l ? (x = fq(Qu.HeaderTitle, {
    shimmer: i,
    children: l
  }), t[19] = i, t[20] = l, t[21] = x) : x = t[21];
  let A;
  t[22] !== g ? (A = fq(Qu.HeaderDescription, {
    children: g
  }), t[22] = g, t[23] = A) : A = t[23];
  let M;
  t[24] !== x || t[25] !== A ? (M = q3i(Qu.HeaderContent, {
    children: [x, A]
  }), t[24] = x, t[25] = A, t[26] = M) : M = t[26];
  let D;
  t[27] !== o || t[28] !== y || t[29] !== a ? (D = y ? fq(Qu.HeaderTrailing, {
    children: fq(Qu.HeaderExpand, {
      expanded: o,
      label: o ? "Collapse task" : "Expand task",
      onClick: () => a(tJf)
    })
  }) : null, t[27] = o, t[28] = y, t[29] = a, t[30] = D) : D = t[30];
  let L;
  t[31] !== M || t[32] !== D || t[33] !== w || t[34] !== E ? (L = q3i(Qu.Header, {
    inset: 12,
    onClick: w,
    variant: "flat",
    children: [E, M, D]
  }), t[31] = M, t[32] = D, t[33] = w, t[34] = E, t[35] = L) : L = t[35];
  let O;
  t[36] !== h || t[37] !== o || t[38] !== y || t[39] !== s || t[40] !== v ? (O = o && y ? fq(Qu.Content, {
    inset: "none",
    rootStyle: KOs.body,
    children: q3i(n0, {
      allowScrollChaining: !0,
      maxHeight: 300,
      scrollbarVisibility: "hover",
      children: [h ? fq(Qu.Rows, {
        children: fq(Qu.Row, {
          leading: fq(ki, {
            name: "error",
            size: "base",
            color: "red"
          }),
          rootStyle: KOs.error,
          children: "Error"
        })
      }) : null, s ? v.map(H => fq(JQf, {
        renderStep: s,
        turn: H
      }, H.turnIndex)) : null]
    })
  }) : null, t[36] = h, t[37] = o, t[38] = y, t[39] = s, t[40] = v, t[41] = O) : O = t[41];
  let F;
  return t[42] !== L || t[43] !== O ? (F = q3i(Qu.Root, {
    children: [L, O]
  }), t[42] = L, t[43] = O, t[44] = F) : F = t[44], F;
}
function tJf(e) {
  return !e;
}
function nJf(e) {
  return !e;
}
function iJf(e) {
  return zOs(e).length > 0;
}
var KOs,
  rJf = W({
    "TaskToolCallView.js"() {
      "use strict";

      I(), RM(), Rnu(), xde(), M_e(), Ade(), ip(), KOs = {
        body: {
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-u6elxy",
          kLKAdn: "ui-uve7l6",
          kGO01o: "ui-1rgtt3y",
          $$css: !0
        },
        error: {
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        }
      };
    }
  });
import { jsx as eSt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z3i } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sJf() {
  return Jxn.list;
}
function oJf() {
  return Jxn.empty;
}
function aJf() {
  return Jxn.preview;
}
function tSt(e) {
  const t = z3i(10),
    {
      action: n,
      details: i,
      loading: r,
      children: s
    } = e,
    o = s != null && !r;
  let a;
  t[0] !== s ? (a = h => eSt("div", {
    children: typeof s == "function" ? s(h) : s
  }), t[0] = s, t[1] = a) : a = t[1];
  const c = !o;
  let l;
  t[2] !== n || t[3] !== i || t[4] !== r ? (l = eSt("div", {
    children: eSt(r0, {
      action: n,
      details: i,
      loading: r
    })
  }), t[2] = n, t[3] = i, t[4] = r, t[5] = l) : l = t[5];
  let u;
  return t[6] !== a || t[7] !== c || t[8] !== l ? (u = eSt(NDe, {
    content: a,
    contentStyle: Jxn.cardContent,
    disabled: c,
    width: 360,
    maxHeight: 280,
    placement: "bottom-start",
    className: "ui-tool-call-hover-card",
    children: l
  }), t[6] = a, t[7] = c, t[8] = l, t[9] = u) : u = t[9], u;
}
function nSt(e) {
  const t = z3i(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(sJf()), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = eSt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function Dde(e) {
  const t = z3i(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(oJf()), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = eSt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function cJf(e) {
  const t = z3i(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(aJf()), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = eSt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var Jxn,
  oJe = W({
    "ToolCallHoverCard.js"() {
      "use strict";

      I(), Ac(), Yse(), lbt(), Jxn = {
        cardContent: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-tw3t59",
          $$css: !0
        },
        list: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          $$css: !0
        },
        empty: {
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          kMwMTN: "ui-4b2ntj",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-43mhey",
          $$css: !0
        },
        preview: {
          kGuDYH: "ui-1j6dyjg",
          kLWn49: "ui-37zpob",
          kMwMTN: "ui-4b2ntj",
          khDVqt: "ui-126k92a",
          kTgw9: "ui-13faqbe",
          kMv6JI: "ui-7l0hbv",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-43mhey",
          $$css: !0
        }
      };
    }
  });
import { jsx as YOs, jsxs as lJf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dJf(e) {
  return [l7t.root, e.clickable ? l7t.clickable : null];
}
function hJf() {
  return l7t.icon;
}
function pJf() {
  return l7t.primary;
}
function mJf() {
  return l7t.secondary;
}
function iSt(e) {
  const t = uJf(21),
    {
      icon: n,
      primary: i,
      secondary: r,
      onClick: s,
      onContextMenu: o
    } = e,
    a = s ? "button" : "div";
  let c;
  t[0] !== s ? (c = qr({
    rootClass: "ui-hover-row",
    stylexStyles: dJf({
      clickable: s !== void 0
    }),
    className: s ? "ui-hover-row--clickable" : void 0
  }), t[0] = s, t[1] = c) : c = t[1];
  const l = c;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = Pn(hJf()), t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = Pn(pJf()), t[3] = p) : p = t[3];
  const g = p;
  let f;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(mJf()), t[4] = f) : f = t[4];
  const v = f,
    b = s ? "button" : void 0;
  let y;
  t[5] !== n ? (y = YOs(ki, {
    name: n,
    size: "base",
    color: "tertiary",
    className: h.className,
    style: h.style
  }), t[5] = n, t[6] = y) : y = t[6];
  let w;
  t[7] !== i ? (w = YOs("span", {
    className: g.className,
    style: g.style,
    children: i
  }), t[7] = i, t[8] = w) : w = t[8];
  let E;
  t[9] !== r ? (E = r && YOs("span", {
    className: v.className,
    style: v.style,
    children: r
  }), t[9] = r, t[10] = E) : E = t[10];
  let x;
  return t[11] !== a || t[12] !== s || t[13] !== o || t[14] !== l.className || t[15] !== l.style || t[16] !== b || t[17] !== y || t[18] !== w || t[19] !== E ? (x = lJf(a, {
    type: b,
    className: l.className,
    style: l.style,
    onClick: s,
    onContextMenu: o,
    children: [y, w, E]
  }), t[11] = a, t[12] = s, t[13] = o, t[14] = l.className, t[15] = l.style, t[16] = b, t[17] = y, t[18] = w, t[19] = E, t[20] = x) : x = t[20], x;
}
var l7t,
  rSt = W({
    "HoverRow.js"() {
      "use strict";

      I(), Ac(), yh(), ip(), l7t = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-43mhey",
          kaIpWk: "ui-1e1y6u3",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-hwpfco",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-1bcdmom",
          k9WMMc: "ui-dpxx8g",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1dj0wfk",
          $$css: !0
        },
        icon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        primary: {
          kmuXW: "ui-2lah0s",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        secondary: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-4b2ntj",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        }
      };
    }
  });
function eAn(e) {
  const t = e.replace(/[/\\]+$/, "");
  if (!t) return {
    name: "",
    dir: ""
  };
  const n = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return n === -1 ? {
    name: t,
    dir: ""
  } : {
    name: t.slice(n + 1),
    dir: t.slice(0, n)
  };
}
function $su(e, t) {
  if (!e) return t;
  const n = e.includes("\\") ? "\\" : "/";
  return `${e.replace(/[/\\]+$/, "")}${n}${t}`;
}
var tAn = W({
  "path-utils.js"() {
    "use strict";

    I();
  }
});
import { jsx as K3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fJf(e) {
  const t = gJf(15),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let u;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = K3i(Dde, {
      children: "No results"
    }), t[0] = u) : u = t[0], u;
  }
  const s = n.basePath ?? "";
  let o;
  t[1] !== n.files ? (o = n.files ?? [], t[1] = n.files, t[2] = o) : o = t[2];
  const a = o;
  if (a.length === 0) {
    let u;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = K3i(Dde, {
      children: "No files found"
    }), t[3] = u) : u = t[3], u;
  }
  let c;
  if (t[4] !== s || t[5] !== a || t[6] !== i || t[7] !== r) {
    let u;
    t[9] !== s || t[10] !== i || t[11] !== r ? (u = h => {
      const p = $su(s, h),
        {
          name: g,
          dir: f
        } = eAn(h);
      return K3i(iSt, {
        icon: "file",
        primary: g,
        secondary: f || void 0,
        onClick: i ? () => i(p) : void 0,
        onContextMenu: r ? v => r(v, p) : void 0
      }, h);
    }, t[9] = s, t[10] = i, t[11] = r, t[12] = u) : u = t[12], c = a.map(u), t[4] = s, t[5] = a, t[6] = i, t[7] = r, t[8] = c;
  } else c = t[8];
  let l;
  return t[13] !== c ? (l = K3i(nSt, {
    children: c
  }), t[13] = c, t[14] = l) : l = t[14], l;
}
var vJf = W({
  "GlobToolCallView.js"() {
    "use strict";

    I(), oJe(), rSt(), tAn();
  }
});
import { jsx as Y3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _Jf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bJf(e) {
  const t = _Jf(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let l;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Y3i(Dde, {
      children: "No results"
    }), t[0] = l) : l = t[0], l;
  }
  let s;
  t[1] !== n.hits ? (s = n.hits ?? [], t[1] = n.hits, t[2] = s) : s = t[2];
  const o = s;
  if (o.length === 0) {
    let l;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = Y3i(Dde, {
      children: "No matches found"
    }), t[3] = l) : l = t[3], l;
  }
  let a;
  if (t[4] !== o || t[5] !== i || t[6] !== r) {
    let l;
    t[8] !== i || t[9] !== r ? (l = u => {
      const {
          path: h,
          basePath: p,
          matchCount: g,
          firstLine: f
        } = u,
        v = p === void 0 ? "" : p,
        b = g === void 0 ? 0 : g,
        y = $su(v, h),
        {
          name: w,
          dir: E
        } = eAn(h),
        x = b > 0 ? E ? `${E} -- ${b} ${b === 1 ? "match" : "matches"}` : `${b} ${b === 1 ? "match" : "matches"}` : E || void 0;
      return Y3i(iSt, {
        icon: "file",
        primary: w,
        secondary: x,
        onClick: i ? () => i(y, f !== void 0 ? {
          startLine: f
        } : void 0) : void 0,
        onContextMenu: r ? A => r(A, y) : void 0
      }, y);
    }, t[8] = i, t[9] = r, t[10] = l) : l = t[10], a = o.map(l), t[4] = o, t[5] = i, t[6] = r, t[7] = a;
  } else a = t[7];
  let c;
  return t[11] !== a ? (c = Y3i(nSt, {
    children: a
  }), t[11] = a, t[12] = c) : c = t[12], c;
}
var yJf = W({
  "GrepToolCallView.js"() {
    "use strict";

    I(), oJe(), rSt(), tAn();
  }
});
import { jsx as X3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kJf(e) {
  const t = SJf(11),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e,
    s = n.entries;
  if (!s) {
    let c;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = X3i(Dde, {
      children: "No results"
    }), t[0] = c) : c = t[0], c;
  }
  if (s.length === 0) {
    let c;
    return t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = X3i(Dde, {
      children: "Empty directory"
    }), t[1] = c) : c = t[1], c;
  }
  let o;
  if (t[2] !== s || t[3] !== i || t[4] !== r) {
    let c;
    t[6] !== i || t[7] !== r ? (c = l => {
      const {
        name: u,
        dir: h
      } = eAn(l);
      return X3i(iSt, {
        icon: "file",
        primary: u || l,
        secondary: h || void 0,
        onClick: i ? () => i(l) : void 0,
        onContextMenu: r ? p => r(p, l) : void 0
      }, l);
    }, t[6] = i, t[7] = r, t[8] = c) : c = t[8], o = s.map(c), t[2] = s, t[3] = i, t[4] = r, t[5] = o;
  } else o = t[5];
  let a;
  return t[9] !== o ? (a = X3i(nSt, {
    children: o
  }), t[9] = o, t[10] = a) : a = t[10], a;
}
var wJf = W({
  "LsToolCallView.js"() {
    "use strict";

    I(), oJe(), rSt(), tAn();
  }
});
import { jsx as aJe, jsxs as Hsu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as TJf } from "./react-runtime/react/esm-index-production.js";