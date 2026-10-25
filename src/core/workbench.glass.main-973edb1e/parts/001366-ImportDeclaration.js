import { c as dmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as cdp } from "./react-runtime/react/esm-index-production.js";
function hmS(t) {
  const e = dmS(12),
    {
      src: n,
      size: i,
      fallbackSize: r
    } = t,
    [s, o] = cdp(!1),
    [a, l] = cdp(n);
  if (n !== a && (l(n), o(!1)), s) {
    const g = r ?? i;
    let _;
    return e[0] !== g ? (_ = ldp(iIa, {
      size: g,
      "aria-hidden": !0
    }), e[0] = g, e[1] = _) : _ = e[1], _;
  }
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "ui-1lliihq ui-19kjcj4 ui-1cum3z5"
  }, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] !== i ? (d = {
    ...u.style,
    width: i,
    height: i
  }, e[3] = i, e[4] = d) : d = e[4];
  let h;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (h = () => o(!0), e[5] = h) : h = e[5];
  let p;
  e[6] !== n ? (p = g => {
    i_i({
      src: n,
      naturalWidth: g.currentTarget.naturalWidth,
      naturalHeight: g.currentTarget.naturalHeight
    }) && o(!0);
  }, e[6] = n, e[7] = p) : p = e[7];
  let f;
  return e[8] !== n || e[9] !== d || e[10] !== p ? (f = ldp("img", {
    className: u.className,
    style: d,
    src: n,
    alt: "",
    "aria-hidden": !0,
    onError: h,
    onLoad: p
  }), e[8] = n, e[9] = d, e[10] = p, e[11] = f) : f = e[11], f;
}
var pmS = L({
  "McpServerIconImage.js"() {
    "use strict";

    E(), rIa(), hUr();
  }
});
import { c as mmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as fmS } from "./react-runtime/react/esm-index-production.js";
function udp(t) {
  const e = mmS(6),
    {
      mcpServerIconStore: n
    } = VI();
  let i;
  e[0] !== n || e[1] !== t ? (i = a => t && n ? n.subscribe(t, a) : ddp, e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== n || e[4] !== t ? (s = () => t ? n?.getIcon(t) : void 0, e[3] = n, e[4] = t, e[5] = s) : s = e[5], fmS(r, s);
}
var ddp,
  hdp = L({
    "use-mcp-server-icon.js"() {
      "use strict";

      E(), yO(), ddp = () => {};
    }
  });
import { jsx as pdp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mdp(t) {
  const e = gmS(6),
    {
      serverId: n,
      glyphSize: i,
      faviconSize: r,
      src: s
    } = t,
    o = udp(n),
    a = s ?? o;
  if (a) {
    let c;
    return e[0] !== r || e[1] !== i || e[2] !== a ? (c = pdp(hmS, {
      src: a,
      size: r,
      fallbackSize: i
    }), e[0] = r, e[1] = i, e[2] = a, e[3] = c) : c = e[3], c;
  }
  let l;
  return e[4] !== i ? (l = pdp(iIa, {
    size: i,
    "aria-hidden": !0
  }), e[4] = i, e[5] = l) : l = e[5], l;
}
var fdp = L({
  "McpServerIcon.js"() {
    "use strict";

    E(), rIa(), pmS(), hdp();
  }
});
import { jsx as vmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _mS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gdp(t) {
  const e = _mS(8),
    {
      size: n,
      radius: i,
      children: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-9f619 ui-b3r6kr ui-f1vpex ui-mkeg23 ui-1y0btm7 ui-16sux1g ui-1wd3ewq"
  }, e[0] = s) : s = e[0];
  const o = s,
    a = `${n}px`,
    l = `${n}px`,
    c = typeof i == "number" ? `${i}px` : i;
  let u;
  e[1] !== a || e[2] !== l || e[3] !== c ? (u = {
    ...o.style,
    width: a,
    height: l,
    borderRadius: c
  }, e[1] = a, e[2] = l, e[3] = c, e[4] = u) : u = e[4];
  let d;
  return e[5] !== r || e[6] !== u ? (d = vmS("span", {
    className: o.className,
    style: u,
    children: r
  }), e[5] = r, e[6] = u, e[7] = d) : d = e[7], d;
}
var oIa,
  vdp = L({
    "McpServerIconChip.js"() {
      "use strict";

      E(), oIa = 4;
    }
  });
import { jsx as _dp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as bmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pUr(t) {
  const e = bmS(3),
    {
      serverId: n,
      src: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = _dp(gdp, {
    size: aIa,
    radius: bdp,
    children: _dp(mdp, {
      serverId: n,
      src: i,
      glyphSize: Sdp,
      faviconSize: ydp
    })
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
var aIa,
  bdp,
  ydp,
  Sdp,
  mUr = L({
    "McpToolCallIcon.js"() {
      "use strict";

      E(), fdp(), vdp(), aIa = 16, bdp = oIa, ydp = aIa - 2, Sdp = 12;
    }
  });
import { jsx as Whe, jsxs as fUr, Fragment as kdp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ymS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lIa(t) {
  const e = ymS(29),
    {
      callId: n,
      approval: i,
      children: r,
      approvalReason: s,
      hideReasonWhenAllowlistMode: o,
      runLabel: a
    } = t,
    l = a === void 0 ? "Run" : a,
    c = gEa(n, i),
    u = c !== null;
  let d;
  e[0] !== u ? (d = {
    enabled: u
  }, e[0] = u, e[1] = d) : d = e[1];
  const {
      ref: h,
      width: p
    } = kHt(d),
    f = p === 0 || p >= wdp;
  if (!c) return r;
  const g = i?.subject;
  let _;
  e[2] !== c || e[3] !== i?.alwaysAllowLabel || e[4] !== f ? (_ = c.addToAllowlist !== null && f ? Whe(Fn, {
    variant: "secondary",
    onClick: () => c.addToAllowlist?.(),
    children: i?.alwaysAllowLabel ?? "Always Run"
  }) : null, e[2] = c, e[3] = i?.alwaysAllowLabel, e[4] = f, e[5] = _) : _ = e[5];
  const b = _,
    y = i?.runLabel ?? l;
  let S;
  e[6] !== c.run || e[7] !== y ? (S = Whe(Fn, {
    variant: "primary",
    onClick: c.run,
    kbs: "\u23CE",
    children: y
  }), e[6] = c.run, e[7] = y, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    "data-tool-approval-gate": ""
  }, e[9] = w) : w = e[9];
  let T;
  e[10] !== r || e[11] !== h || e[12] !== g ? (T = g ? fUr(kdp, {
    children: [fUr(Bd.Header, {
      variant: "flat",
      children: [Whe(Bd.HeaderLeading, {
        children: Whe(Bd.HeaderIcon, {
          color: "secondary",
          children: Whe(pUr, {
            serverId: g.source
          })
        })
      }), Whe(Bd.HeaderContent, {
        children: Whe(Bd.HeaderTitle, {
          children: g.source
        })
      })]
    }), Whe(Bd.Content, {
      children: Whe("div", {
        ref: h,
        children: Whe(Jt, {
          as: "p",
          color: "primary",
          size: "md",
          children: g.title
        })
      })
    })]
  }) : Whe(Bd.Content, {
    children: Whe("div", {
      ref: h,
      children: r
    })
  }), e[10] = r, e[11] = h, e[12] = g, e[13] = T) : T = e[13];
  let I;
  e[14] !== c.skip ? (I = Whe(Fn, {
    variant: "text",
    onClick: c.skip,
    children: "Skip"
  }), e[14] = c.skip, e[15] = I) : I = e[15];
  let A;
  e[16] !== b || e[17] !== k ? (A = b !== null ? fUr(kdp, {
    children: [b, k]
  }) : k, e[16] = b, e[17] = k, e[18] = A) : A = e[18];
  let P;
  e[19] !== A || e[20] !== I ? (P = Whe(Bd.Footer, {
    rootStyle: Cdp.footer,
    secondaryAction: I,
    primaryAction: A
  }), e[19] = A, e[20] = I, e[21] = P) : P = e[21];
  let M;
  e[22] !== P || e[23] !== T ? (M = fUr(Bd.Root, {
    dataAttributes: w,
    children: [T, P]
  }), e[22] = P, e[23] = T, e[24] = M) : M = e[24];
  const N = M;
  let O;
  return e[25] !== s || e[26] !== N || e[27] !== o ? (O = Whe(tUr, {
    reason: s,
    hideWhenAllowlistMode: o,
    children: N
  }), e[25] = s, e[26] = N, e[27] = o, e[28] = O) : O = e[28], O;
}
var wdp,
  Cdp,
  cIa = L({
    "ToolApprovalGate.js"() {
      "use strict";

      E(), U8r(), Sw(), Ob(), mUr(), Kvi(), fwe(), vEa(), wdp = 240, Cdp = {
        footer: {
          kGO01o: "ui-usxwy5",
          $$css: !0
        }
      };
    }
  });
import { jsx as PHt, jsxs as gUr, Fragment as SmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as wmS } from "./react-runtime/react/esm-index-production.js";
function Tdp() {
  return Idp.body;
}
function Edp(t) {
  const e = kmS(21),
    {
      action: n,
      details: i,
      loading: r,
      title: s,
      children: o
    } = t,
    [a, l] = wmS(!1);
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = () => l(!1), e[0] = c) : c = e[0];
  const u = c,
    d = o != null && !r;
  let h;
  e[1] !== o ? (h = typeof o == "function" ? o(u) : o, e[1] = o, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(Tdp()), e[3] = f) : f = e[3];
  const g = f;
  let _;
  e[4] !== d ? (_ = d ? () => l(!0) : void 0, e[4] = d, e[5] = _) : _ = e[5];
  let b;
  e[6] !== n || e[7] !== i || e[8] !== r || e[9] !== _ ? (b = PHt(DC, {
    action: n,
    details: i,
    loading: r,
    onClick: _
  }), e[6] = n, e[7] = i, e[8] = r, e[9] = _, e[10] = b) : b = e[10];
  let y;
  e[11] !== n || e[12] !== i || e[13] !== d || e[14] !== a || e[15] !== p || e[16] !== s ? (y = d && gUr(xr, {
    open: a,
    onOpenChange: l,
    size: "xl",
    children: [gUr(xr.Header, {
      children: [gUr("div", {
        children: [PHt(xr.Title, {
          children: s ?? n
        }), i && PHt(xr.Description, {
          children: i
        })]
      }), PHt(xr.Close, {})]
    }), PHt(xr.Content, {
      children: PHt(Uf, {
        maxHeight: 600,
        bottomFadeSize: 40,
        bottomFadeStartOpacity: .15,
        children: PHt("div", {
          className: g.className,
          style: g.style,
          children: p
        })
      })
    })]
  }), e[11] = n, e[12] = i, e[13] = d, e[14] = a, e[15] = p, e[16] = s, e[17] = y) : y = e[17];
  let S;
  return e[18] !== b || e[19] !== y ? (S = gUr(SmS, {
    children: [b, y]
  }), e[18] = b, e[19] = y, e[20] = S) : S = e[20], S;
}
var Idp,
  xdp = L({
    "ToolCallDialog.js"() {
      "use strict";

      E(), Za(), gae(), HZ(), y2(), Idp = {
        body: {
          kLKAdn: "ui-1t8xvyj",
          $$css: !0
        }
      };
    }
  });
import { jsx as r_i, jsxs as CmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Adp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function TmS(t) {
  const e = Adp(11),
    {
      text: n,
      menu: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "ui-1n2onr6 ui-1ua6jya ui-178xt8z ui-13fuv20 ui-1aeic0j ui-s1s249 ui-32b0ac ui-141kqco ui-so031l ui-1q0q8m5 ui-17fyfba ui-e0pwq ui-19ypqd9 ui-1arpupx ui-1m7fhj7 ui-b3r6kr"
  }, e[0] = r) : r = e[0];
  const s = r.className;
  let o;
  e[1] !== i ? (o = i ? r_i("div", {
    className: "ui-10l6tqk ui-1jgjl8u ui-1s3hisn ui-1vjfegm ui-1ua6jya ui-1e1y6u3 ui-19aaqeu",
    children: i
  }) : null, e[1] = i, e[2] = o) : o = e[2];
  const a = i ? P0n.codeWithMenu : null;
  let l;
  e[3] !== a ? (l = yr({
    rootClass: "agent-transcript-mcp-tool-call__code",
    stylexStyles: [P0n.code, P0n.codeInset, a]
  }), e[3] = a, e[4] = l) : l = e[4];
  let c;
  e[5] !== l.className || e[6] !== n ? (c = r_i(Uf, {
    direction: "vertical",
    scrollbarVisibility: "hover",
    allowScrollChaining: !0,
    maxHeight: uIa,
    children: r_i("pre", {
      className: l.className,
      children: n
    })
  }), e[5] = l.className, e[6] = n, e[7] = c) : c = e[7];
  let u;
  return e[8] !== o || e[9] !== c ? (u = CmS("div", {
    className: s,
    children: [o, c]
  }), e[8] = o, e[9] = c, e[10] = u) : u = e[10], u;
}
function EmS(t) {
  const e = Adp(3),
    {
      json: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yr({
    rootClass: "agent-transcript-mcp-tool-call__code",
    stylexStyles: [P0n.code, P0n.arguments]
  }), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = r_i(Uf, {
    direction: "vertical",
    scrollbarVisibility: "hover",
    allowScrollChaining: !0,
    maxHeight: uIa,
    children: r_i("pre", {
      className: i.className,
      children: n
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function Rdp(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || Object.keys(t).length === 0) return "";
  try {
    return JSON.stringify(t, null, 2);
  } catch {
    return "";
  }
}
var uIa,
  P0n,
  Pdp = L({
    "McpToolCallCodeSurface.js"() {
      "use strict";

      E(), Zu(), y2(), uIa = 240, P0n = {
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
import { jsx as ImS, jsxs as xmS, Fragment as AmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mdp(t) {
  const e = RmS(6),
    {
      toolName: n,
      serverName: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yr({
    rootClass: "ui-tool-call-line-detail-strong",
    stylexStyles: eTa()
  }), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] !== n ? (o = ImS("span", {
    className: s.className,
    style: s.style,
    children: n
  }), e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== i || e[4] !== o ? (a = xmS(AmS, {
    children: [o, " ", "in ", i]
  }), e[3] = i, e[4] = o, e[5] = a) : a = e[5], a;
}
var Ddp = L({
  "McpToolCallDetails.js"() {
    "use strict";

    E(), gae(), Zu();
  }
});
import { jsxs as Ndp, Fragment as PmS, jsx as MmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ldp(t) {
  const e = DmS(23),
    {
      toolCase: n,
      isNewFile: i,
      path: r,
      onFileClick: s,
      onFileContextMenu: o
    } = t;
  let a;
  e[0] !== i || e[1] !== n ? (a = Lvi({
    toolCase: n,
    isNewFile: i
  }), e[0] = i, e[1] = n, e[2] = a) : a = e[2];
  const l = a.error;
  let c;
  e[3] !== s || e[4] !== r ? (c = r && s ? () => s(r) : void 0, e[3] = s, e[4] = r, e[5] = c) : c = e[5];
  const u = c;
  let d;
  e[6] !== o || e[7] !== r ? (d = r && o ? w => o(w, r) : void 0, e[6] = o, e[7] = r, e[8] = d) : d = e[8];
  const h = d;
  let p;
  e[9] !== u ? (p = u ? w => {
    (w.key === "Enter" || w.key === " ") && (w.preventDefault(), u());
  } : void 0, e[9] = u, e[10] = p) : p = e[10];
  const f = p,
    g = u ? "button" : void 0,
    _ = u ? 0 : void 0;
  let b;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    0: {
      className: "ui-19aaqeu ui-1yn0g08"
    },
    1: {
      className: "ui-19aaqeu ui-1yn0g08 ui-1ypdohk"
    }
  }, e[11] = b) : b = e[11];
  const y = b[!!u << 0];
  let S;
  e[12] !== r ? (S = r ? Ndp(PmS, {
    children: [" ", MmS("span", {
      className: "ui-4b2ntj",
      children: r
    })]
  }) : null, e[12] = r, e[13] = S) : S = e[13];
  let k;
  return e[14] !== l || e[15] !== u || e[16] !== h || e[17] !== f || e[18] !== g || e[19] !== _ || e[20] !== y || e[21] !== S ? (k = Ndp("div", {
    role: g,
    tabIndex: _,
    ...y,
    onClick: u,
    onContextMenu: h,
    onKeyDown: f,
    children: [l, S]
  }), e[14] = l, e[15] = u, e[16] = h, e[17] = f, e[18] = g, e[19] = _, e[20] = y, e[21] = S, e[22] = k) : k = e[22], k;
}
var NmS = L({
  "PendingFileChangeApprovalLine.js"() {
    "use strict";

    E(), pHt();
  }
});
import { jsx as LmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Odp(t) {
  const e = OmS(13),
    {
      vm: n,
      loading: i,
      hasError: r,
      startedAtMs: s,
      onFileClick: o
    } = t;
  let a;
  e[0] !== r || e[1] !== i || e[2] !== s || e[3] !== n ? (a = mwe({
    vm: n,
    loading: i,
    hasError: r,
    startedAtMs: s
  }), e[0] = r, e[1] = i, e[2] = s, e[3] = n, e[4] = a) : a = e[4];
  const l = a,
    c = i ? void 0 : n.downloadUri;
  let u;
  e[5] !== c || e[6] !== o ? (u = c && o ? () => o(c) : void 0, e[5] = c, e[6] = o, e[7] = u) : u = e[7];
  const d = u;
  let h;
  return e[8] !== l.action || e[9] !== l.details || e[10] !== d || e[11] !== i ? (h = LmS(DC, {
    action: l.action,
    details: l.details,
    loading: i,
    onClick: d
  }), e[8] = l.action, e[9] = l.details, e[10] = d, e[11] = i, e[12] = h) : h = e[12], h;
}
var Fdp = L({
  "ReadMcpResourceToolCallLine.js"() {
    "use strict";

    E(), gae(), E_e();
  }
});
import { jsx as Pne, jsxs as vUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bdp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FmS(t) {
  return t.description || "Task";
}
function Udp(t) {
  return t.outcome.resultCase === "error";
}
function BmS(t) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e];
    if (n.type === "tool-call") {
      const i = Fvi({
        loading: n.status === "generating",
        startedAtMs: n.startedAtMs,
        vm: n.toolCallVm
      });
      if (i) return i;
    }
  }
}
function dIa(t) {
  return t.steps.filter(e => !(e.type === "assistant-message" && e.message.trim().length === 0));
}
function UmS(t, e, n) {
  if (n) {
    const i = n.turns.flatMap(s => dIa(s)),
      r = BmS(i);
    if (r) return r;
  }
  return e ? "Generating" : Udp(t) ? "Error" : "Completed";
}
function jmS(t) {
  const e = Bdp(5),
    {
      turn: n,
      renderStep: i
    } = t;
  let r;
  e[0] !== n ? (r = dIa(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  if (s.length === 0) return null;
  let o;
  return e[2] !== s || e[3] !== i ? (o = Pne("div", {
    className: "ui-turn-view",
    children: Pne("div", {
      className: "ui-turn-view__steps",
      children: Pne(RTa, {
        steps: s,
        renderStep: i
      })
    })
  }), e[2] = s, e[3] = i, e[4] = o) : o = e[4], o;
}
function $mS(t) {
  const e = Bdp(45),
    {
      vm: n,
      loading: i,
      subagentConversation: r,
      renderStep: s
    } = t,
    [o, a] = $he(!1);
  let l;
  e[0] !== n ? (l = FmS(n), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n ? (u = Udp(n), e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== i || e[5] !== r || e[6] !== n ? (h = UmS(n, i, r), e[4] = i, e[5] = r, e[6] = n, e[7] = h) : h = e[7];
  const p = h;
  let f;
  e[8] !== r?.turns ? (f = r?.turns ?? [], e[8] = r?.turns, e[9] = f) : f = e[9];
  const g = f;
  let _;
  e[10] !== d || e[11] !== g ? (_ = g.some(GmS) || d, e[10] = d, e[11] = g, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== b || e[14] !== a ? (y = b ? () => a(WmS) : void 0, e[13] = b, e[14] = a, e[15] = y) : y = e[15];
  let S;
  e[16] !== d || e[17] !== i ? (S = Pne(Bd.HeaderLeading, {
    children: Pne(Bd.HeaderIcon, {
      children: i ? Pne($t, {
        name: "loading",
        size: "base",
        modifier: "spin"
      }) : d ? Pne($t, {
        name: "error",
        size: "base",
        color: "red"
      }) : Pne($t, {
        name: "check-circle",
        size: "base",
        color: "secondary"
      })
    })
  }), e[16] = d, e[17] = i, e[18] = S) : S = e[18];
  let k;
  e[19] !== i || e[20] !== c ? (k = Pne(Bd.HeaderTitle, {
    shimmer: i,
    children: c
  }), e[19] = i, e[20] = c, e[21] = k) : k = e[21];
  let w;
  e[22] !== p ? (w = Pne(Bd.HeaderDescription, {
    children: p
  }), e[22] = p, e[23] = w) : w = e[23];
  let T;
  e[24] !== k || e[25] !== w ? (T = vUr(Bd.HeaderContent, {
    children: [k, w]
  }), e[24] = k, e[25] = w, e[26] = T) : T = e[26];
  let I;
  e[27] !== o || e[28] !== b || e[29] !== a ? (I = b ? Pne(Bd.HeaderTrailing, {
    children: Pne(Bd.HeaderExpand, {
      expanded: o,
      label: o ? "Collapse task" : "Expand task",
      onClick: () => a(HmS)
    })
  }) : null, e[27] = o, e[28] = b, e[29] = a, e[30] = I) : I = e[30];
  let A;
  e[31] !== T || e[32] !== I || e[33] !== y || e[34] !== S ? (A = vUr(Bd.Header, {
    inset: 12,
    onClick: y,
    variant: "flat",
    children: [S, T, I]
  }), e[31] = T, e[32] = I, e[33] = y, e[34] = S, e[35] = A) : A = e[35];
  let P;
  e[36] !== d || e[37] !== o || e[38] !== b || e[39] !== s || e[40] !== g ? (P = o && b ? Pne(Bd.Content, {
    inset: "none",
    rootStyle: hIa.body,
    children: vUr(Uf, {
      allowScrollChaining: !0,
      maxHeight: 300,
      scrollbarVisibility: "hover",
      children: [d ? Pne(Bd.Rows, {
        children: Pne(Bd.Row, {
          leading: Pne($t, {
            name: "error",
            size: "base",
            color: "red"
          }),
          rootStyle: hIa.error,
          children: "Error"
        })
      }) : null, s ? g.map(N => Pne(jmS, {
        renderStep: s,
        turn: N
      }, N.turnIndex)) : null]
    })
  }) : null, e[36] = d, e[37] = o, e[38] = b, e[39] = s, e[40] = g, e[41] = P) : P = e[41];
  let M;
  return e[42] !== A || e[43] !== P ? (M = vUr(Bd.Root, {
    children: [A, P]
  }), e[42] = A, e[43] = P, e[44] = M) : M = e[44], M;
}
function HmS(t) {
  return !t;
}
function WmS(t) {
  return !t;
}
function GmS(t) {
  return dIa(t).length > 0;
}
var hIa,
  qmS = L({
    "TaskToolCallView.js"() {
      "use strict";

      E(), y2(), PTa(), E_e(), w2e(), fwe(), xd(), hIa = {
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
import { jsx as MHt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _Ur } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zmS() {
  return s_i.list;
}
function VmS() {
  return s_i.empty;
}
function KmS() {
  return s_i.preview;
}
function DHt(t) {
  const e = _Ur(10),
    {
      action: n,
      details: i,
      loading: r,
      children: s
    } = t,
    o = s != null && !r;
  let a;
  e[0] !== s ? (a = d => MHt("div", {
    children: typeof s == "function" ? s(d) : s
  }), e[0] = s, e[1] = a) : a = e[1];
  const l = !o;
  let c;
  e[2] !== n || e[3] !== i || e[4] !== r ? (c = MHt("div", {
    children: MHt(DC, {
      action: n,
      details: i,
      loading: r
    })
  }), e[2] = n, e[3] = i, e[4] = r, e[5] = c) : c = e[5];
  let u;
  return e[6] !== a || e[7] !== l || e[8] !== c ? (u = MHt(vB, {
    content: a,
    contentStyle: s_i.cardContent,
    disabled: l,
    width: 360,
    maxHeight: 280,
    placement: "bottom-start",
    className: "ui-tool-call-hover-card",
    children: c
  }), e[6] = a, e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
function NHt(t) {
  const e = _Ur(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(zmS()), e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = MHt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function bwe(t) {
  const e = _Ur(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(VmS()), e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = MHt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function YmS(t) {
  const e = _Ur(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(KmS()), e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = MHt("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
var s_i,
  R0t = L({
    "ToolCallHoverCard.js"() {
      "use strict";

      E(), Za(), gae(), skt(), s_i = {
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
import { jsx as pIa, jsxs as XmS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZmS(t) {
  return [M0n.root, t.clickable ? M0n.clickable : null];
}
function JmS() {
  return M0n.icon;
}
function efS() {
  return M0n.primary;
}
function tfS() {
  return M0n.secondary;
}
function LHt(t) {
  const e = QmS(21),
    {
      icon: n,
      primary: i,
      secondary: r,
      onClick: s,
      onContextMenu: o
    } = t,
    a = s ? "button" : "div";
  let l;
  e[0] !== s ? (l = yr({
    rootClass: "ui-hover-row",
    stylexStyles: ZmS({
      clickable: s !== void 0
    }),
    className: s ? "ui-hover-row--clickable" : void 0
  }), e[0] = s, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = yn(JmS()), e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = yn(efS()), e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(tfS()), e[4] = f) : f = e[4];
  const g = f,
    _ = s ? "button" : void 0;
  let b;
  e[5] !== n ? (b = pIa($t, {
    name: n,
    size: "base",
    color: "tertiary",
    className: d.className,
    style: d.style
  }), e[5] = n, e[6] = b) : b = e[6];
  let y;
  e[7] !== i ? (y = pIa("span", {
    className: p.className,
    style: p.style,
    children: i
  }), e[7] = i, e[8] = y) : y = e[8];
  let S;
  e[9] !== r ? (S = r && pIa("span", {
    className: g.className,
    style: g.style,
    children: r
  }), e[9] = r, e[10] = S) : S = e[10];
  let k;
  return e[11] !== a || e[12] !== s || e[13] !== o || e[14] !== c.className || e[15] !== c.style || e[16] !== _ || e[17] !== b || e[18] !== y || e[19] !== S ? (k = XmS(a, {
    type: _,
    className: c.className,
    style: c.style,
    onClick: s,
    onContextMenu: o,
    children: [b, y, S]
  }), e[11] = a, e[12] = s, e[13] = o, e[14] = c.className, e[15] = c.style, e[16] = _, e[17] = b, e[18] = y, e[19] = S, e[20] = k) : k = e[20], k;
}
var M0n,
  OHt = L({
    "HoverRow.js"() {
      "use strict";

      E(), Za(), Zu(), xd(), M0n = {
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
function o_i(t) {
  const e = t.replace(/[/\\]+$/, "");
  if (!e) return {
    name: "",
    dir: ""
  };
  const n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return n === -1 ? {
    name: e,
    dir: ""
  } : {
    name: e.slice(n + 1),
    dir: e.slice(0, n)
  };
}
function jdp(t, e) {
  if (!t) return e;
  const n = t.includes("\\") ? "\\" : "/";
  return `${t.replace(/[/\\]+$/, "")}${n}${e}`;
}
var a_i = L({
  "path-utils.js"() {
    "use strict";

    E();
  }
});
import { jsx as bUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ifS(t) {
  const e = nfS(15),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let u;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = bUr(bwe, {
      children: "No results"
    }), e[0] = u) : u = e[0], u;
  }
  const s = n.basePath ?? "";
  let o;
  e[1] !== n.files ? (o = n.files ?? [], e[1] = n.files, e[2] = o) : o = e[2];
  const a = o;
  if (a.length === 0) {
    let u;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = bUr(bwe, {
      children: "No files found"
    }), e[3] = u) : u = e[3], u;
  }
  let l;
  if (e[4] !== s || e[5] !== a || e[6] !== i || e[7] !== r) {
    let u;
    e[9] !== s || e[10] !== i || e[11] !== r ? (u = d => {
      const h = jdp(s, d),
        {
          name: p,
          dir: f
        } = o_i(d);
      return bUr(LHt, {
        icon: "file",
        primary: p,
        secondary: f || void 0,
        onClick: i ? () => i(h) : void 0,
        onContextMenu: r ? g => r(g, h) : void 0
      }, d);
    }, e[9] = s, e[10] = i, e[11] = r, e[12] = u) : u = e[12], l = a.map(u), e[4] = s, e[5] = a, e[6] = i, e[7] = r, e[8] = l;
  } else l = e[8];
  let c;
  return e[13] !== l ? (c = bUr(NHt, {
    children: l
  }), e[13] = l, e[14] = c) : c = e[14], c;
}
var rfS = L({
  "GlobToolCallView.js"() {
    "use strict";

    E(), R0t(), OHt(), a_i();
  }
});
import { jsx as yUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ofS(t) {
  const e = sfS(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = yUr(bwe, {
      children: "No results"
    }), e[0] = c) : c = e[0], c;
  }
  let s;
  e[1] !== n.hits ? (s = n.hits ?? [], e[1] = n.hits, e[2] = s) : s = e[2];
  const o = s;
  if (o.length === 0) {
    let c;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = yUr(bwe, {
      children: "No matches found"
    }), e[3] = c) : c = e[3], c;
  }
  let a;
  if (e[4] !== o || e[5] !== i || e[6] !== r) {
    let c;
    e[8] !== i || e[9] !== r ? (c = u => {
      const {
          path: d,
          basePath: h,
          matchCount: p,
          firstLine: f
        } = u,
        g = h === void 0 ? "" : h,
        _ = p === void 0 ? 0 : p,
        b = jdp(g, d),
        {
          name: y,
          dir: S
        } = o_i(d),
        k = _ > 0 ? S ? `${S} -- ${_} ${_ === 1 ? "match" : "matches"}` : `${_} ${_ === 1 ? "match" : "matches"}` : S || void 0;
      return yUr(LHt, {
        icon: "file",
        primary: y,
        secondary: k,
        onClick: i ? () => i(b, f !== void 0 ? {
          startLine: f
        } : void 0) : void 0,
        onContextMenu: r ? w => r(w, b) : void 0
      }, b);
    }, e[8] = i, e[9] = r, e[10] = c) : c = e[10], a = o.map(c), e[4] = o, e[5] = i, e[6] = r, e[7] = a;
  } else a = e[7];
  let l;
  return e[11] !== a ? (l = yUr(NHt, {
    children: a
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
var afS = L({
  "GrepToolCallView.js"() {
    "use strict";

    E(), R0t(), OHt(), a_i();
  }
});
import { jsx as SUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cfS(t) {
  const e = lfS(11),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t,
    s = n.entries;
  if (!s) {
    let l;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = SUr(bwe, {
      children: "No results"
    }), e[0] = l) : l = e[0], l;
  }
  if (s.length === 0) {
    let l;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = SUr(bwe, {
      children: "Empty directory"
    }), e[1] = l) : l = e[1], l;
  }
  let o;
  if (e[2] !== s || e[3] !== i || e[4] !== r) {
    let l;
    e[6] !== i || e[7] !== r ? (l = c => {
      const {
        name: u,
        dir: d
      } = o_i(c);
      return SUr(LHt, {
        icon: "file",
        primary: u || c,
        secondary: d || void 0,
        onClick: i ? () => i(c) : void 0,
        onContextMenu: r ? h => r(h, c) : void 0
      }, c);
    }, e[6] = i, e[7] = r, e[8] = l) : l = e[8], o = s.map(l), e[2] = s, e[3] = i, e[4] = r, e[5] = o;
  } else o = e[5];
  let a;
  return e[9] !== o ? (a = SUr(NHt, {
    children: o
  }), e[9] = o, e[10] = a) : a = e[10], a;
}
var ufS = L({
  "LsToolCallView.js"() {
    "use strict";

    E(), R0t(), OHt(), a_i();
  }
});
import { jsx as ywe, jsxs as D0n, Fragment as dfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $dp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Hdp } from "./react-runtime/react/esm-index-production.js";
function hfS(t) {
  const e = $dp(22),
    {
      action: n,
      details: i,
      loading: r,
      screenshotDataUri: s,
      textContent: o,
      consoleOutput: a,
      logFilePath: l,
      onFileClick: c,
      onFileContextMenu: u,
      onHeaderClick: d
    } = t,
    [h, p] = Hdp(!1),
    g = !r && (!!s || !!o || !!a || !!l);
  let _;
  e[0] !== g || e[1] !== d ? (_ = d ?? (g ? () => p(!0) : void 0), e[0] = g, e[1] = d, e[2] = _) : _ = e[2];
  const b = _;
  let y;
  e[3] !== n || e[4] !== i || e[5] !== b || e[6] !== r ? (y = ywe(DC, {
    action: n,
    details: i,
    loading: r,
    onClick: b
  }), e[3] = n, e[4] = i, e[5] = b, e[6] = r, e[7] = y) : y = e[7];
  let S;
  e[8] !== n || e[9] !== g || e[10] !== a || e[11] !== i || e[12] !== h || e[13] !== l || e[14] !== c || e[15] !== u || e[16] !== s || e[17] !== o ? (S = g && D0n(xr, {
    open: h,
    onOpenChange: p,
    size: "xl",
    children: [D0n(xr.Header, {
      children: [D0n(xr.Title, {
        children: [n, i ? ` - ${i}` : ""]
      }), ywe(xr.Close, {})]
    }), ywe(xr.Content, {
      children: ywe(Uf, {
        maxHeight: 600,
        bottomFadeSize: 40,
        bottomFadeStartOpacity: .15,
        children: ywe(kUr, {
          screenshotDataUri: s,
          textContent: o,
          consoleOutput: a,
          logFilePath: l,
          onFileClick: c,
          onFileContextMenu: u
        })
      })
    })]
  }), e[8] = n, e[9] = g, e[10] = a, e[11] = i, e[12] = h, e[13] = l, e[14] = c, e[15] = u, e[16] = s, e[17] = o, e[18] = S) : S = e[18];
  let k;
  return e[19] !== y || e[20] !== S ? (k = D0n(dfS, {
    children: [y, S]
  }), e[19] = y, e[20] = S, e[21] = k) : k = e[21], k;
}