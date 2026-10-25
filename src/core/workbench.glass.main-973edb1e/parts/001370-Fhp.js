function Fhp(t) {
  const e = jUr(7),
    {
      value: n,
      radius: i,
      color: r
    } = t,
    s = n === void 0 ? 0 : n,
    o = i === void 0 ? 5 : i,
    a = Math.min(1, Math.max(0, s));
  let l, c, u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, c = "true", u = pi("ui-progress", l.className, "ui-progress-pie"), e[0] = l, e[1] = c, e[2] = u) : (l = e[0], c = e[1], u = e[2]);
  let d;
  return e[3] !== a || e[4] !== r || e[5] !== o ? (d = D0t("span", {
    "aria-hidden": c,
    className: u,
    style: l.style,
    children: D0t(Lhp, {
      color: r,
      radius: o,
      value: a
    })
  }), e[3] = a, e[4] = r, e[5] = o, e[6] = d) : d = e[6], d;
}
function lvS(t) {
  const e = jUr(12);
  let n, i, r, s, o;
  if (e[0] !== t) {
    const {
      value: d,
      size: h,
      className: p,
      ref: f,
      variant: g,
      color: _,
      indeterminate: b,
      ...y
    } = t;
    s = d, o = h, n = p, i = f, r = y, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5];
  const a = s === void 0 ? 0 : s,
    c = Uhp[o === void 0 ? "sm" : o];
  let u;
  return e[6] !== n || e[7] !== i || e[8] !== r || e[9] !== c || e[10] !== a ? (u = D0t(Ohp, {
    ref: i,
    value: a,
    radius: c,
    className: n,
    ...r
  }), e[6] = n, e[7] = i, e[8] = r, e[9] = c, e[10] = a, e[11] = u) : u = e[11], u;
}
var PIa,
  Bhp,
  Uhp,
  jhp = L({
    "ProgressPie.js"() {
      "use strict";

      E(), j6e(), rv(), G0a(), PIa = 1.5, Bhp = 1, Uhp = {
        xs: 4,
        sm: 5,
        md: 7,
        lg: 10
      };
    }
  });
import { jsx as MIa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as uvS } from "./react-runtime/react/esm-index-production.js";
var Ig,
  N0t = L({
    "Progress.js"() {
      "use strict";

      E(), ovS(), jhp(), hvi(), Ig = uvS(function (e, n) {
        const i = cvS(9);
        switch (e.variant) {
          case "bar":
            {
              let r;
              return i[0] !== e || i[1] !== n ? (r = MIa(svS, {
                ...e,
                ref: n
              }), i[0] = e, i[1] = n, i[2] = r) : r = i[2], r;
            }
          case "pie":
            {
              let r;
              return i[3] !== e || i[4] !== n ? (r = MIa(lvS, {
                ...e,
                ref: n
              }), i[3] = e, i[4] = n, i[5] = r) : r = i[5], r;
            }
          case "ring":
          case void 0:
            {
              let r;
              return i[6] !== e || i[7] !== n ? (r = MIa(JnS, {
                ...e,
                ref: n
              }), i[6] = e, i[7] = n, i[8] = r) : r = i[8], r;
            }
          default:
            return e;
        }
      });
    }
  });
import { jsx as Xrt, jsxs as $Ur } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $hp(t, e) {
  t.stopPropagation(), e?.();
}
function Hhp(t, e) {
  return t && e ? `${t} on ${e}` : t ?? e;
}
function hvS(t, e, n, i) {
  switch (t) {
    case "failed":
      return `${e} connection failed`;
    case "skipped":
      return `Skipped connecting ${e}`;
    case "connecting":
      return n ? `Connecting ${e} for ${n}...` : `Connecting ${e}...`;
    case "connected":
      return i ? `${e} is already connected` : `${e} is connected`;
    case "canceled":
      return `Canceled connecting ${e}`;
    case "pending":
      return n ? `Connect ${e} for ${n}` : `Connect ${e}`;
    default:
      return t;
  }
}
function pvS(t, e, n, i, r) {
  return t === "failed" ? r ? `Couldn't connect ${e}: ${r}` : `Couldn't connect ${e}` : n ? `Connect ${e} for ${Hhp(n, i)} so the agent can review pull requests and access the requested repository.` : i ? `Connect ${e} on ${i} so the agent can review pull requests and access repositories on that instance.` : `Connect ${e} so the agent can review pull requests and access your repositories.`;
}
function DIa(t) {
  const e = dvS(47),
    {
      state: n,
      githubRepo: i,
      gheApplication: r,
      providerLabel: s,
      instanceHost: o,
      alreadyConnected: a,
      failureReason: l,
      onSkip: c,
      onConnect: u
    } = t,
    d = s === void 0 ? "GitHub" : s,
    h = a === void 0 ? !1 : a,
    p = d === "GitHub",
    f = p && r ? "GitHub Enterprise" : d,
    g = n === "connecting",
    _ = n === "pending" || g || n === "failed",
    b = (n === "pending" || n === "connecting") && u != null;
  let y, S, k, w, T, I, A, P;
  if (e[0] !== h || e[1] !== i || e[2] !== o || e[3] !== p || e[4] !== f || e[5] !== b || e[6] !== n) {
    const H = Hhp(i, o);
    w = Bd.Root, k = Bd.Header, I = "flat", A = !b;
    const W = p ? "github" : "source-control";
    e[15] !== W ? (P = Xrt(Bd.HeaderLeading, {
      children: Xrt(Bd.HeaderIcon, {
        color: "primary",
        children: Xrt(Ane, {
          "aria-hidden": !0,
          name: W,
          size: "sm",
          glyphSize: 13
        })
      })
    }), e[15] = W, e[16] = P) : P = e[16], S = Bd.HeaderContent, y = Bd.HeaderTitle, T = hvS(n, f, H, h), e[0] = h, e[1] = i, e[2] = o, e[3] = p, e[4] = f, e[5] = b, e[6] = n, e[7] = y, e[8] = S, e[9] = k, e[10] = w, e[11] = T, e[12] = I, e[13] = A, e[14] = P;
  } else y = e[7], S = e[8], k = e[9], w = e[10], T = e[11], I = e[12], A = e[13], P = e[14];
  let M;
  e[17] !== y || e[18] !== T ? (M = Xrt(y, {
    children: T
  }), e[17] = y, e[18] = T, e[19] = M) : M = e[19];
  let N;
  e[20] !== l || e[21] !== i || e[22] !== o || e[23] !== f || e[24] !== _ || e[25] !== n ? (N = _ ? Xrt(Bd.HeaderDescription, {
    lineClamp: 2,
    children: pvS(n, f, i, o, l)
  }) : null, e[20] = l, e[21] = i, e[22] = o, e[23] = f, e[24] = _, e[25] = n, e[26] = N) : N = e[26];
  let O;
  e[27] !== S || e[28] !== M || e[29] !== N ? (O = $Ur(S, {
    children: [M, N]
  }), e[27] = S, e[28] = M, e[29] = N, e[30] = O) : O = e[30];
  let U;
  e[31] !== k || e[32] !== I || e[33] !== A || e[34] !== P || e[35] !== O ? (U = $Ur(k, {
    variant: I,
    paddingBottom: A,
    children: [P, O]
  }), e[31] = k, e[32] = I, e[33] = A, e[34] = P, e[35] = O, e[36] = U) : U = e[36];
  let j;
  e[37] !== g || e[38] !== f || e[39] !== u || e[40] !== c || e[41] !== b ? (j = b ? Xrt(Bd.Footer, {
    secondaryAction: c ? Xrt(Fn, {
      onClick: H => $hp(H, c),
      children: "Skip"
    }) : void 0,
    primaryAction: Xrt(Fn, {
      variant: "primary",
      onClick: H => $hp(H, u),
      children: g ? $Ur("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [Xrt(Ig, {
          variant: "ring",
          indeterminate: !0,
          size: "sm"
        }), "Connecting..."]
      }) : `Connect ${f}`
    })
  }) : null, e[37] = g, e[38] = f, e[39] = u, e[40] = c, e[41] = b, e[42] = j) : j = e[42];
  let $;
  return e[43] !== w || e[44] !== U || e[45] !== j ? ($ = $Ur(w, {
    children: [U, j]
  }), e[43] = w, e[44] = U, e[45] = j, e[46] = $) : $ = e[46], $;
}
var Whp = L({
  "AgentTranscriptConnectScmCard.js"() {
    "use strict";

    E(), fwe(), L$t(), Sw(), N0t();
  }
});
import { jsx as Ghp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qrt(t) {
  const e = mvS(25);
  let n, i, r, s, o;
  e[0] !== t ? ({
    collapsed: o,
    className: i,
    style: s,
    children: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o === void 0 ? !1 : o;
  let l, c, u;
  if (e[6] !== i || e[7] !== a) {
    c = {
      0: {
        className: "ui-rvj5dj ui-1tu4anv ui-pv8u57 ui-1qn9uv2 ui-4wkmsb ui-g3p6pi ui-ptf4uz"
      },
      1: {
        className: "ui-rvj5dj ui-pv8u57 ui-1qn9uv2 ui-4wkmsb ui-g3p6pi ui-ptf4uz ui-ihq33y"
      }
    }[!!a << 0];
    let g;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (g = {
      className: "ui-6ikm8r ui-10wlt62 ui-2lwn1j"
    }, e[11] = g) : g = e[11], l = g, u = pi("ui-collapsible-content-view", c.className, i), e[6] = i, e[7] = a, e[8] = l, e[9] = c, e[10] = u;
  } else l = e[8], c = e[9], u = e[10];
  let d;
  e[12] !== c.style || e[13] !== s ? (d = {
    ...c.style,
    ...s
  }, e[12] = c.style, e[13] = s, e[14] = d) : d = e[14];
  const h = a || void 0;
  let p;
  e[15] !== n || e[16] !== l.className || e[17] !== l.style ? (p = Ghp("div", {
    className: l.className,
    style: l.style,
    children: n
  }), e[15] = n, e[16] = l.className, e[17] = l.style, e[18] = p) : p = e[18];
  let f;
  return e[19] !== r || e[20] !== u || e[21] !== d || e[22] !== h || e[23] !== p ? (f = Ghp("div", {
    className: u,
    style: d,
    "data-collapsed": h,
    ...r,
    children: p
  }), e[19] = r, e[20] = u, e[21] = d, e[22] = h, e[23] = p, e[24] = f) : f = e[24], f;
}
var NIa = L({
  "CollapsibleContent.js"() {
    "use strict";

    E(), rv();
  }
});
import { jsx as E2e, jsxs as LIa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gvS(t) {
  const e = fvS(47),
    {
      vm: n,
      loading: i,
      hasError: r,
      defaultExpanded: s
    } = t,
    o = s === void 0 ? !1 : s,
    {
      resolveMcpToolTitle: a,
      copyToClipboard: l
    } = VI(),
    [c, u] = $he(o),
    [d, h] = $he(!0);
  let p, f;
  if (e[0] !== r || e[1] !== i || e[2] !== a || e[3] !== n) {
    const {
        action: ie,
        details: re,
        mcp: se
      } = mwe({
        vm: n,
        loading: i,
        hasError: r
      }),
      oe = se ? n.description?.trim() : void 0,
      le = se ? a?.(se.serverName, se.toolName) ?? se.toolName : void 0;
    if (oe) {
      const [ce, ae] = bvS(oe);
      p = ce, f = ae.length > 0 ? ae : void 0;
    } else {
      p = ie;
      let ce;
      e[6] !== re || e[7] !== le || e[8] !== se ? (ce = se ? E2e(Mdp, {
        toolName: le ?? se.toolName,
        serverName: se.serverName
      }) : re, e[6] = re, e[7] = le, e[8] = se, e[9] = ce) : ce = e[9], f = ce;
    }
    e[0] = r, e[1] = i, e[2] = a, e[3] = n, e[4] = p, e[5] = f;
  } else p = e[4], f = e[5];
  let g;
  e[10] !== n.args ? (g = Rdp(n.args), e[10] = n.args, e[11] = g) : g = e[11];
  const _ = g;
  let b;
  e[12] !== n.result ? (b = yvS(n.result), e[12] = n.result, e[13] = b) : b = e[13];
  const y = b,
    S = _.length > 0,
    k = y.length > 0,
    w = S || k;
  let T;
  e: {
    if (!k) {
      T = _;
      break e;
    }
    if (d && S) {
      T = `${_}${qhp}${y}`;
      break e;
    }
    T = y;
  }
  const I = T;
  let A;
  e[14] !== l || e[15] !== y ? (A = () => {
    l ? l(y) : typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText(y).catch(_vS);
  }, e[14] = l, e[15] = y, e[16] = A) : A = e[16];
  const P = A;
  let M;
  e[17] !== u ? (M = ie => {
    u(ie);
  }, e[17] = u, e[18] = M) : M = e[18];
  const N = M;
  let O;
  e[19] !== h ? (O = () => {
    h(vvS);
  }, e[19] = h, e[20] = O) : O = e[20];
  const U = O,
    j = n.providerIdentifier,
    $ = n.toolName || n.rawName,
    H = j && $ ? `${j}/${$}` : void 0,
    W = k;
  let z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = {
    className: "ui-1lliihq ui-eq5yr9 ui-193iq5w ui-euugli"
  }, e[21] = z) : z = e[21];
  const K = n.serverIdentifier ?? n.providerIdentifier;
  let G;
  e[22] !== K ? (G = E2e(pUr, {
    serverId: K
  }), e[22] = K, e[23] = G) : G = e[23];
  let Y;
  e[24] !== p || e[25] !== f || e[26] !== w || e[27] !== c || e[28] !== N || e[29] !== i || e[30] !== G ? (Y = E2e("div", {
    className: z.className,
    children: E2e(ZY, {
      action: p,
      details: f,
      leadingIcon: G,
      expandable: w,
      loading: i,
      open: c,
      onOpenChange: N,
      shimmerDetails: !1
    })
  }), e[24] = p, e[25] = f, e[26] = w, e[27] = c, e[28] = N, e[29] = i, e[30] = G, e[31] = Y) : Y = e[31];
  const Q = Y;
  let X;
  e[32] !== Q || e[33] !== H ? (X = H ? E2e(Cs, {
    content: H,
    maxWidth: "min(420px, calc(100vw - 24px))",
    placement: "top",
    children: Q
  }) : Q, e[32] = Q, e[33] = H, e[34] = X) : X = e[34];
  let ee;
  e[35] !== I || e[36] !== w || e[37] !== c || e[38] !== P || e[39] !== U || e[40] !== S || e[41] !== d || e[42] !== W ? (ee = w ? E2e(Qrt, {
    collapsed: !c,
    "aria-hidden": !c,
    children: E2e("div", {
      className: "ui-f6zju3",
      children: E2e(TmS, {
        text: I,
        menu: W ? LIa(mn, {
          children: [E2e(mn.Trigger, {
            children: E2e(co, {
              icon: "ellipsis",
              size: "sm",
              variant: "ghost",
              "aria-label": "MCP tool output options"
            })
          }), LIa(mn.Content, {
            "aria-label": "MCP tool output options",
            width: 180,
            children: [E2e(mn.Item, {
              onSelect: P,
              children: "Copy output"
            }), S ? E2e(mn.Item, {
              onSelect: U,
              children: d ? "Hide input" : "Show input"
            }) : null]
          })]
        }) : void 0
      })
    })
  }) : null, e[35] = I, e[36] = w, e[37] = c, e[38] = P, e[39] = U, e[40] = S, e[41] = d, e[42] = W, e[43] = ee) : ee = e[43];
  let te;
  return e[44] !== X || e[45] !== ee ? (te = LIa("div", {
    children: [X, ee]
  }), e[44] = X, e[45] = ee, e[46] = te) : te = e[46], te;
}
function vvS(t) {
  return !t;
}
function _vS() {}
function bvS(t) {
  const e = t.match(/^(\s*\S+)([\s\S]*)$/);
  return e ? [e[1].trim(), e[2].trim()] : [t, ""];
}
function yvS(t) {
  if (!t) return "";
  switch (t.resultCase) {
    case "success":
      {
        const e = [];
        for (const i of t.content) i.kind === "text" && e.push(i.text);
        if (e.length > 0) return e.join(`
`).trim();
        const n = t.structuredContent;
        if (n) try {
          return JSON.stringify(n, null, 2);
        } catch {
          return "";
        }
        return "";
      }
    case "error":
      return t.error.trim();
    case "rejected":
      return t.reason.trim();
    case "permissionDenied":
      return t.error.trim();
    default:
      return "";
  }
}
var qhp,
  SvS = L({
    "AgentTranscriptMcpToolCallLine.js"() {
      "use strict";

      E(), yO(), Pdp(), Ddp(), mUr(), E_e(), w2e(), pwe(), tL(), NIa(), n$(), nL(), qhp = `

`;
    }
  });
import { jsx as UHt, jsxs as HUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OIa(t) {
  const e = kvS(31),
    {
      title: n,
      detail: i,
      overview: r,
      onOpen: s,
      buildControls: o
    } = t,
    l = (i === void 0 ? "ide" : i) === "glass",
    c = l && s !== void 0,
    u = !l && !!r,
    d = !l && s !== void 0,
    h = !l && o !== void 0,
    p = d || h,
    f = u || p;
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "ui-2lah0s"
  }, e[0] = g) : g = e[0];
  const _ = g.className;
  let b;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-euugli ui-98rzlu ui-f6zju3 ui-cnij5n"
  }, e[1] = b) : b = e[1];
  const y = b;
  let S;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-1meegvc ui-1xlntvz ui-4pf3lq"
  }, e[2] = S) : S = e[2];
  const k = S;
  let w;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-1a02dak"
  }, e[3] = w) : w = e[3];
  const T = w;
  let I;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    className: "ui-8kmwxx ui-4b2ntj ui-1qdabqz"
  }, e[4] = I) : I = e[4];
  const A = I;
  let P;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    className: "ui-78zum5 ui-dt5ytf ui-xhr3t ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli"
  }, e[5] = P) : P = e[5];
  const M = P;
  let N;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    className: "ui-1ja60sm ui-19aaqeu"
  }, e[6] = N) : N = e[6];
  const O = N;
  let U;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (U = UHt(Jt, {
    ...O,
    color: "secondary",
    children: "Created Plan"
  }), e[7] = U) : U = e[7];
  let j;
  e[8] !== n ? (j = HUr("div", {
    className: M.className,
    style: M.style,
    children: [U, UHt(Jt, {
      color: "primary",
      "data-testid": "composer-plan-filename",
      rootStyle: zhp.summaryTitle,
      size: "lg",
      truncate: !0,
      weight: "medium",
      children: n
    })]
  }), e[8] = n, e[9] = j) : j = e[9];
  const $ = j,
    H = c ? "default" : "flat";
  let W;
  e[10] !== c ? (W = c ? UHt($t, {
    "aria-hidden": !0,
    className: _,
    color: "tertiary",
    name: "chevron-right",
    size: "base"
  }) : null, e[10] = c, e[11] = W) : W = e[11];
  let z;
  e[12] !== $ || e[13] !== W ? (z = HUr("div", {
    ...y,
    children: [$, W]
  }), e[12] = $, e[13] = W, e[14] = z) : z = e[14];
  const K = c ? s : void 0;
  let G;
  e[15] !== o || e[16] !== f || e[17] !== p || e[18] !== s || e[19] !== r || e[20] !== h || e[21] !== u || e[22] !== d ? (G = f ? HUr("div", {
    ...k,
    children: [u && r ? UHt("div", {
      ...A,
      children: UHt(hT, {
        size: "sm",
        children: r
      })
    }) : null, p ? HUr("div", {
      ...T,
      children: [d ? UHt(Fn, {
        onClick: s,
        variant: "text",
        children: "View Plan"
      }) : null, h ? o : null]
    }) : null]
  }) : null, e[15] = o, e[16] = f, e[17] = p, e[18] = s, e[19] = r, e[20] = h, e[21] = u, e[22] = d, e[23] = G) : G = e[23];
  let Y;
  return e[24] !== f || e[25] !== H || e[26] !== z || e[27] !== K || e[28] !== G || e[29] !== n ? (Y = UHt(o0n, {
    expanded: f,
    expandable: !1,
    headerVariant: H,
    headerDivider: !1,
    header: z,
    headerTitle: n,
    onHeaderClick: K,
    children: G
  }), e[24] = f, e[25] = H, e[26] = z, e[27] = K, e[28] = G, e[29] = n, e[30] = Y) : Y = e[30], Y;
}
var zhp,
  Vhp = L({
    "AgentTranscriptPlanCard.js"() {
      "use strict";

      E(), zz(), Ob(), $vi(), xd(), Sw(), zhp = {
        summaryTitle: {
          kb6lSQ: "ui-1i21sxh",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        }
      };
    }
  });
import { jsx as JY, jsxs as jHt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wvS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as CvS } from "./react-runtime/react/esm-index-production.js";
function Khp(t, e) {
  t.stopPropagation(), e?.();
}
function Yhp(t) {
  return Qhp[t.toLowerCase()] ?? t;
}
function TvS(t) {
  return Zhp[t.toLowerCase()] ?? "var(--cursor-text-secondary, var(--vscode-descriptionForeground))";
}
function EvS(t) {
  switch (t) {
    case "alwaysAsk":
      return "Always ask";
    case "alwaysRun":
      return "Always run";
    default:
      return t;
  }
}
function IvS(t) {
  switch (t) {
    case "skipped":
      return "Skipped switch to ";
    case "switched":
      return "Switched to ";
    case "pending":
      return "Switch to ";
    default:
      return t;
  }
}
function xvS(t, e) {
  return e === "timeout" ? `The agent's request to switch to ${t} Mode timed out without a response` : `The agent requested to switch to ${t} Mode, but it was skipped by the user`;
}
function FIa(t) {
  const e = wvS(70),
    {
      state: n,
      toModeId: i,
      explanation: r,
      skipReason: s,
      decisionStartTimeMs: o,
      acceptKeybindingLabel: a,
      onSkip: l,
      onSwitch: c
    } = t,
    u = n === "pending",
    d = n === "skipped",
    h = Yhp(i);
  let p;
  e[0] !== i ? (p = TvS(i), e[0] = i, e[1] = p) : p = e[1];
  const f = p,
    g = u && (l !== void 0 || c !== void 0);
  let _;
  e[2] !== r || e[3] !== n ? (_ = !!r?.trim() && n !== "skipped", e[2] = r, e[3] = n, e[4] = _) : _ = e[4];
  const b = _,
    [y, S] = CvS("alwaysAsk"),
    k = g && o !== void 0,
    w = d ? "debug-step-over" : "arrow-swap";
  let T;
  e[5] !== y ? (T = EvS(y), e[5] = y, e[6] = T) : T = e[6];
  let I;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (I = JY($t, {
    "aria-hidden": !0,
    name: "chevron-down",
    size: "sm"
  }), e[7] = I) : I = e[7];
  let A;
  e[8] !== T ? (A = JY(mn.Trigger, {
    children: JY(Fn, {
      frame: "content",
      variant: "text",
      children: jHt("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [T, I]
      })
    })
  }), e[8] = T, e[9] = A) : A = e[9];
  let P, M, N;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (P = me => {
    (me === "alwaysAsk" || me === "alwaysRun") && S(me);
  }, M = JY(mn.RadioItem, {
    value: "alwaysAsk",
    children: "Always ask"
  }), N = JY(mn.RadioItem, {
    value: "alwaysRun",
    children: "Always run"
  }), e[10] = P, e[11] = M, e[12] = N) : (P = e[10], M = e[11], N = e[12]);
  let O;
  e[13] !== y ? (O = JY(mn.Content, {
    "aria-label": "Mode switch preference",
    width: 180,
    placement: "bottom-start",
    offset: 4,
    children: jHt(mn.RadioGroup, {
      "aria-label": "Mode switch preference",
      value: y,
      onValueChange: P,
      children: [M, N]
    })
  }), e[13] = y, e[14] = O) : O = e[14];
  let U;
  e[15] !== A || e[16] !== O ? (U = jHt(mn, {
    children: [A, O]
  }), e[15] = A, e[16] = O, e[17] = U) : U = e[17];
  const j = U,
    $ = !g,
    H = d ? void 0 : "icon";
  let W;
  e[18] !== f || e[19] !== d ? (W = d ? void 0 : {
    color: f
  }, e[18] = f, e[19] = d, e[20] = W) : W = e[20];
  let z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1heor9g"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1heor9g ui-1ks1olk"
    }
  }, e[21] = z) : z = e[21];
  const K = z[!!u << 0];
  let G;
  e[22] !== w ? (G = JY(Ane, {
    "aria-hidden": !0,
    name: w,
    size: "sm",
    glyphSize: 13
  }), e[22] = w, e[23] = G) : G = e[23];
  let Y;
  e[24] !== K || e[25] !== G ? (Y = JY("span", {
    ...K,
    children: G
  }), e[24] = K, e[25] = G, e[26] = Y) : Y = e[26];
  let Q;
  e[27] !== H || e[28] !== W || e[29] !== Y ? (Q = JY(Bd.HeaderLeading, {
    children: JY(Bd.HeaderIcon, {
      color: "secondary",
      children: JY("span", {
        "data-switch-mode-accent": H,
        style: W,
        children: Y
      })
    })
  }), e[27] = H, e[28] = W, e[29] = Y, e[30] = Q) : Q = e[30];
  let X;
  e[31] !== n ? (X = IvS(n), e[31] = n, e[32] = X) : X = e[32];
  let ee;
  e[33] !== f ? (ee = {
    color: f
  }, e[33] = f, e[34] = ee) : ee = e[34];
  const te = h ? `${h} Mode` : "Mode";
  let ie;
  e[35] !== ee || e[36] !== te ? (ie = JY("span", {
    "data-switch-mode-accent": "label",
    style: ee,
    children: te
  }), e[35] = ee, e[36] = te, e[37] = ie) : ie = e[37];
  const re = u ? "?" : null;
  let se;
  e[38] !== X || e[39] !== ie || e[40] !== re ? (se = jHt(Bd.HeaderTitle, {
    children: [X, ie, re]
  }), e[38] = X, e[39] = ie, e[40] = re, e[41] = se) : se = e[41];
  let oe;
  e[42] !== r || e[43] !== b ? (oe = b ? JY(Bd.HeaderDescription, {
    lineClamp: 2,
    children: r
  }) : null, e[42] = r, e[43] = b, e[44] = oe) : oe = e[44];
  let le;
  e[45] !== se || e[46] !== oe ? (le = jHt(Bd.HeaderContent, {
    children: [se, oe]
  }), e[45] = se, e[46] = oe, e[47] = le) : le = e[47];
  let ce;
  e[48] !== $ || e[49] !== Q || e[50] !== le ? (ce = jHt(Bd.Header, {
    variant: "flat",
    paddingBottom: $,
    children: [Q, le]
  }), e[48] = $, e[49] = Q, e[50] = le, e[51] = ce) : ce = e[51];
  let ae;
  e[52] !== f || e[53] !== a || e[54] !== l || e[55] !== c || e[56] !== y || e[57] !== j || e[58] !== g ? (ae = g && c ? JY(Bd.Footer, {
    insetLeading: !0,
    tertiaryAction: j,
    secondaryAction: l ? JY(Fn, {
      variant: "text",
      onClick: me => Khp(me, l),
      children: "Skip"
    }) : void 0,
    primaryAction: JY(Fn, {
      variant: "primary",
      style: {
        backgroundColor: f
      },
      kbs: a,
      onClick: me => Khp(me, () => c(y === "alwaysRun")),
      children: "Switch"
    })
  }) : null, e[52] = f, e[53] = a, e[54] = l, e[55] = c, e[56] = y, e[57] = j, e[58] = g, e[59] = ae) : ae = e[59];
  let de;
  e[60] !== f || e[61] !== o || e[62] !== k ? (de = k ? JY(Bd.Timeout, {
    durationMs: Xhp,
    fillColor: f,
    startedAtMs: o
  }) : null, e[60] = f, e[61] = o, e[62] = k, e[63] = de) : de = e[63];
  let ue;
  e[64] !== ce || e[65] !== ae || e[66] !== de ? (ue = jHt(Bd.Root, {
    children: [ce, ae, de]
  }), e[64] = ce, e[65] = ae, e[66] = de, e[67] = ue) : ue = e[67];
  const pe = ue;
  if (d) {
    let me;
    return e[68] !== pe ? (me = JY("div", {
      children: pe
    }), e[68] = pe, e[69] = me) : me = e[69], JY(Cs, {
      content: xvS(h || "the requested", s),
      children: me
    });
  }
  return pe;
}
var Xhp,
  Qhp,
  Zhp,
  Jhp = L({
    "AgentTranscriptSwitchModeCard.js"() {
      "use strict";

      E(), xd(), n$(), Sw(), L$t(), fwe(), tL(), Xhp = 15e3, Qhp = {
        agent: "Agent",
        chat: "Chat",
        background: "Cloud",
        plan: "Plan",
        spec: "Spec",
        debug: "Debug",
        triage: "Triage"
      }, Zhp = {
        agent: "var(--vscode-input-foreground, var(--cursor-text-secondary))",
        chat: "var(--composer-mode-chat-text, var(--cursor-text-secondary))",
        background: "var(--composer-mode-background-text, var(--cursor-text-secondary))",
        plan: "var(--composer-mode-plan-text, var(--cursor-text-secondary))",
        spec: "var(--composer-mode-spec-text, var(--cursor-text-secondary))",
        debug: "var(--composer-mode-debug-text, var(--cursor-text-secondary))",
        triage: "var(--composer-mode-triage-text, var(--cursor-text-secondary))"
      };
    }
  });
import { jsx as F0n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as epp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function AvS(t, e) {
  switch (t) {
    case "needs-attention":
      return B0n.needsAttention;
    case "error":
      return B0n.error;
    case "finished":
      return e ? B0n.doneUnread : B0n.done;
  }
}
function BIa(t) {
  const e = epp(11),
    {
      mode: n,
      hasUnread: i
    } = t,
    r = i === void 0 ? !1 : i;
  if (n === "running") {
    let l;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = F0n(swe, {
      shape: "sine_3x3",
      size: "xs",
      variant: "default"
    }), e[0] = l) : l = e[0];
    let c;
    return e[1] !== n ? (c = F0n("span", {
      "data-subagent-task-status": n,
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1uubs1q ui-vipqoc ui-2lah0s ui-1lbmi28",
      children: l
    }), e[1] = n, e[2] = c) : c = e[2], c;
  }
  let s;
  e[3] !== r || e[4] !== n ? (s = yn(B0n.dot, AvS(n, r)), e[3] = r, e[4] = n, e[5] = s) : s = e[5];
  let o;
  e[6] !== s ? (o = F0n("span", {
    "aria-hidden": !0,
    ...s
  }), e[6] = s, e[7] = o) : o = e[7];
  let a;
  return e[8] !== n || e[9] !== o ? (a = F0n("span", {
    "data-subagent-task-status": n,
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1uubs1q ui-vipqoc ui-2lah0s",
    children: o
  }), e[8] = n, e[9] = o, e[10] = a) : a = e[10], a;
}
function tpp({
  vm: t,
  loading: e,
  hasError: n
}) {
  const i = t.description?.trim() || "New subagent",
    r = t.runStatus === "success" || t.runStatus === "error" || t.runStatus === "aborted",
    s = t.runStatus === "running" || !r && (e || t.isBackgroundStart === !0 && t.outcome.status === "settled" && t.outcome.resultCase !== "error"),
    o = !s && (t.runStatus === "aborted" || t.runStatus === void 0 && t.outcome.status === "pending"),
    a = !o && (n || t.runStatus === "error" || t.runStatus === void 0 && t.outcome.resultCase === "error"),
    l = ZEa({
      subagentType: t.subagentType,
      subagentName: t.subagentName
    });
  let c, u;
  s ? (c = {
    text: tIa({
      subagentTypeName: l
    }),
    shimmer: !0
  }, u = "running") : o ? (c = {
    text: "Stopped"
  }, u = "finished") : a ? (c = {
    text: "Stopped with error"
  }, u = "error") : (c = {
    text: "Completed"
  }, u = "finished");
  const d = JEa({
      modelLabel: t.modelLabel?.trim() ?? "",
      subagentTypeName: l,
      isCustomSubagentType: t.subagentType === void 0 ? void 0 : t.subagentType === "custom" || t.subagentType.startsWith("custom:")
    }),
    h = d.label.length > 0 ? {
      label: d.label,
      hoverModelName: d.hoverText,
      disableHover: d.hoverText.length === 0
    } : void 0;
  return {
    title: i,
    status: c,
    indicatorMode: u,
    indicatorDimmed: o,
    model: h
  };
}
function npp(t) {
  const e = epp(20),
    {
      vm: n,
      sourceIds: i,
      loading: r,
      hasError: s
    } = t,
    {
      onOpenSubagent: o
    } = VI();
  let a;
  e[0] !== s || e[1] !== r || e[2] !== n ? (a = tpp({
    vm: n,
    loading: r,
    hasError: s
  }), e[0] = s, e[1] = r, e[2] = n, e[3] = a) : a = e[3];
  const l = a,
    c = n.subagentId === void 0 ? void 0 : o,
    u = c !== void 0;
  let d;
  e[4] !== l.indicatorMode ? (d = F0n(BIa, {
    mode: l.indicatorMode
  }), e[4] = l.indicatorMode, e[5] = d) : d = e[5];
  let h;
  e[6] !== l.indicatorDimmed || e[7] !== d ? (h = {
    node: d,
    dimmed: l.indicatorDimmed
  }, e[6] = l.indicatorDimmed, e[7] = d, e[8] = h) : h = e[8];
  let p;
  e[9] !== c || e[10] !== i || e[11] !== n ? (p = c === void 0 ? void 0 : g => c({
    sourceIds: i,
    callId: n.callId,
    vm: n
  }, {
    button: g.button ?? 0,
    altKey: g.altKey,
    ctrlKey: g.ctrlKey,
    metaKey: g.metaKey
  }), e[9] = c, e[10] = i, e[11] = n, e[12] = p) : p = e[12];
  let f;
  return e[13] !== l.model || e[14] !== l.status || e[15] !== l.title || e[16] !== u || e[17] !== h || e[18] !== p ? (f = F0n(OEa, {
    clickable: u,
    indicator: h,
    model: l.model,
    onClick: p,
    status: l.status,
    title: l.title
  }), e[13] = l.model, e[14] = l.status, e[15] = l.title, e[16] = u, e[17] = h, e[18] = p, e[19] = f) : f = e[19], f;
}
var B0n,
  ipp = L({
    "AgentTranscriptTaskRow.js"() {
      "use strict";

      E(), Za(), yO(), Pup(), idp(), sdp(), k7r(), B0n = {
        dot: {
          k1xSpc: "ui-1rg5ohu",
          kzqmXN: "ui-19j8p08",
          kZKoxP: "ui-1feg4er",
          kaIpWk: "ui-16rqkct",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        needsAttention: {
          kWkggS: "ui-1lrqy4w",
          $$css: !0
        },
        error: {
          kWkggS: "ui-1szgyur",
          $$css: !0
        },
        doneUnread: {
          kWkggS: "ui-1nawb4t",
          $$css: !0
        },
        done: {
          kWkggS: "ui-h2p6ru",
          $$css: !0
        }
      };
    }
  });
import { jsx as rL, jsxs as RvS, Fragment as PvS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $Ht } from "./react-runtime/react/esm-compiler-runtime-production.js";