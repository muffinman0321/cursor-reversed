function Atv(e) {
  const t = xtv(47),
    {
      vm: n,
      loading: i,
      hasError: r,
      defaultExpanded: s
    } = e,
    o = s === void 0 ? !1 : s,
    {
      resolveMcpToolTitle: a,
      copyToClipboard: c
    } = HE(),
    [l, u] = Kse(o),
    [h, p] = Kse(!0);
  let g, f;
  if (t[0] !== r || t[1] !== i || t[2] !== a || t[3] !== n) {
    const {
        action: ce,
        details: le,
        mcp: ue
      } = N_e({
        vm: n,
        loading: i,
        hasError: r
      }),
      de = ue ? n.description?.trim() : void 0,
      pe = ue ? a?.(ue.serverName, ue.toolName) ?? ue.toolName : void 0;
    if (de) {
      const [fe, me] = Dtv(de);
      g = fe, f = me.length > 0 ? me : void 0;
    } else {
      g = ce;
      let fe;
      t[6] !== le || t[7] !== pe || t[8] !== ue ? (fe = ue ? O_e(Dsu, {
        toolName: pe ?? ue.toolName,
        serverName: ue.serverName
      }) : le, t[6] = le, t[7] = pe, t[8] = ue, t[9] = fe) : fe = t[9], f = fe;
    }
    t[0] = r, t[1] = i, t[2] = a, t[3] = n, t[4] = g, t[5] = f;
  } else g = t[4], f = t[5];
  let v;
  t[10] !== n.args ? (v = Rsu(n.args), t[10] = n.args, t[11] = v) : v = t[11];
  const b = v;
  let y;
  t[12] !== n.result ? (y = Ptv(n.result), t[12] = n.result, t[13] = y) : y = t[13];
  const w = y,
    E = b.length > 0,
    x = w.length > 0,
    A = E || x;
  let M;
  e: {
    if (!x) {
      M = b;
      break e;
    }
    if (h && E) {
      M = `${b}${Rou}${w}`;
      break e;
    }
    M = w;
  }
  const D = M;
  let L;
  t[14] !== c || t[15] !== w ? (L = () => {
    c ? c(w) : typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText(w).catch(Mtv);
  }, t[14] = c, t[15] = w, t[16] = L) : L = t[16];
  const O = L;
  let F;
  t[17] !== u ? (F = ce => {
    u(ce);
  }, t[17] = u, t[18] = F) : F = t[18];
  const H = F;
  let B;
  t[19] !== p ? (B = () => {
    p(Rtv);
  }, t[19] = p, t[20] = B) : B = t[20];
  const G = B,
    j = n.providerIdentifier,
    q = n.toolName || n.rawName,
    z = j && q ? `${j}/${q}` : void 0,
    Y = x;
  let Z;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (Z = {
    className: "ui-1lliihq ui-eq5yr9 ui-193iq5w ui-euugli"
  }, t[21] = Z) : Z = t[21];
  const X = n.serverIdentifier ?? n.providerIdentifier;
  let K;
  t[22] !== X ? (K = O_e(W3i, {
    serverId: X
  }), t[22] = X, t[23] = K) : K = t[23];
  let Q;
  t[24] !== g || t[25] !== f || t[26] !== A || t[27] !== l || t[28] !== H || t[29] !== i || t[30] !== K ? (Q = O_e("div", {
    className: Z.className,
    children: O_e(Qee, {
      action: g,
      details: f,
      leadingIcon: K,
      expandable: A,
      loading: i,
      open: l,
      onOpenChange: H,
      shimmerDetails: !1
    })
  }), t[24] = g, t[25] = f, t[26] = A, t[27] = l, t[28] = H, t[29] = i, t[30] = K, t[31] = Q) : Q = t[31];
  const te = Q;
  let ee;
  t[32] !== te || t[33] !== z ? (ee = z ? O_e(Zh, {
    content: z,
    maxWidth: "min(420px, calc(100vw - 24px))",
    placement: "top",
    children: te
  }) : te, t[32] = te, t[33] = z, t[34] = ee) : ee = t[34];
  let ne;
  t[35] !== D || t[36] !== A || t[37] !== l || t[38] !== O || t[39] !== G || t[40] !== E || t[41] !== h || t[42] !== Y ? (ne = A ? O_e(mFs, {
    collapsed: !l,
    "aria-hidden": !l,
    children: O_e("div", {
      className: "ui-f6zju3",
      children: O_e(BQf, {
        text: D,
        menu: Y ? fFs(Pi, {
          children: [O_e(Pi.Trigger, {
            children: O_e(rp, {
              icon: "ellipsis",
              size: "sm",
              variant: "ghost",
              "aria-label": "MCP tool output options"
            })
          }), fFs(Pi.Content, {
            "aria-label": "MCP tool output options",
            width: 180,
            children: [O_e(Pi.Item, {
              onSelect: O,
              children: "Copy output"
            }), E ? O_e(Pi.Item, {
              onSelect: G,
              children: h ? "Hide input" : "Show input"
            }) : null]
          })]
        }) : void 0
      })
    })
  }) : null, t[35] = D, t[36] = A, t[37] = l, t[38] = O, t[39] = G, t[40] = E, t[41] = h, t[42] = Y, t[43] = ne) : ne = t[43];
  let oe;
  return t[44] !== ee || t[45] !== ne ? (oe = fFs("div", {
    children: [ee, ne]
  }), t[44] = ee, t[45] = ne, t[46] = oe) : oe = t[46], oe;
}
function Rtv(e) {
  return !e;
}
function Mtv() {}
function Dtv(e) {
  const t = e.match(/^(\s*\S+)([\s\S]*)$/);
  return t ? [t[1].trim(), t[2].trim()] : [e, ""];
}
function Ptv(e) {
  if (!e) return "";
  switch (e.resultCase) {
    case "success":
      {
        const t = [];
        for (const i of e.content) i.kind === "text" && t.push(i.text);
        if (t.length > 0) return t.join(`
`).trim();
        const n = e.structuredContent;
        if (n) try {
          return JSON.stringify(n, null, 2);
        } catch {
          return "";
        }
        return "";
      }
    case "error":
      return e.error.trim();
    case "rejected":
      return e.reason.trim();
    case "permissionDenied":
      return e.error.trim();
    default:
      return "";
  }
}
var Rou,
  Ltv = W({
    "AgentTranscriptMcpToolCallLine.js"() {
      "use strict";

      I(), yN(), Msu(), Psu(), G3i(), xde(), M_e(), P_e(), C2(), gFs(), $$(), pF(), Rou = `

`;
    }
  });
import { jsx as aSt, jsxs as uBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ntv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mou(e) {
  const t = Ntv(31),
    {
      title: n,
      detail: i,
      overview: r,
      onOpen: s,
      buildControls: o
    } = e,
    c = (i === void 0 ? "ide" : i) === "glass",
    l = c && s !== void 0,
    u = !c && !!r,
    h = !c && s !== void 0,
    p = !c && o !== void 0,
    g = h || p,
    f = u || g;
  let v;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (v = {
    className: "ui-2lah0s"
  }, t[0] = v) : v = t[0];
  const b = v.className;
  let y;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-euugli ui-98rzlu ui-f6zju3 ui-cnij5n"
  }, t[1] = y) : y = t[1];
  const w = y;
  let E;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-1meegvc ui-1xlntvz ui-4pf3lq"
  }, t[2] = E) : E = t[2];
  const x = E;
  let A;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-1a02dak"
  }, t[3] = A) : A = t[3];
  const M = A;
  let D;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (D = {
    className: "ui-8kmwxx ui-4b2ntj ui-1qdabqz"
  }, t[4] = D) : D = t[4];
  const L = D;
  let O;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    className: "ui-78zum5 ui-dt5ytf ui-xhr3t ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli"
  }, t[5] = O) : O = t[5];
  const F = O;
  let H;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (H = {
    className: "ui-1ja60sm ui-19aaqeu"
  }, t[6] = H) : H = t[6];
  const B = H;
  let G;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (G = aSt($s, {
    ...B,
    color: "secondary",
    children: "Created Plan"
  }), t[7] = G) : G = t[7];
  let j;
  t[8] !== n ? (j = uBi("div", {
    className: F.className,
    style: F.style,
    children: [G, aSt($s, {
      color: "primary",
      "data-testid": "composer-plan-filename",
      rootStyle: Dou.summaryTitle,
      size: "lg",
      truncate: !0,
      weight: "medium",
      children: n
    })]
  }), t[8] = n, t[9] = j) : j = t[9];
  const q = j,
    z = l ? "default" : "flat";
  let Y;
  t[10] !== l ? (Y = l ? aSt(ki, {
    "aria-hidden": !0,
    className: b,
    color: "tertiary",
    name: "chevron-right",
    size: "base"
  }) : null, t[10] = l, t[11] = Y) : Y = t[11];
  let Z;
  t[12] !== q || t[13] !== Y ? (Z = uBi("div", {
    ...w,
    children: [q, Y]
  }), t[12] = q, t[13] = Y, t[14] = Z) : Z = t[14];
  const X = l ? s : void 0;
  let K;
  t[15] !== o || t[16] !== f || t[17] !== g || t[18] !== s || t[19] !== r || t[20] !== p || t[21] !== u || t[22] !== h ? (K = f ? uBi("div", {
    ...x,
    children: [u && r ? aSt("div", {
      ...L,
      children: aSt(nB, {
        size: "sm",
        children: r
      })
    }) : null, g ? uBi("div", {
      ...M,
      children: [h ? aSt(Sr, {
        onClick: s,
        variant: "text",
        children: "View Plan"
      }) : null, p ? o : null]
    }) : null]
  }) : null, t[15] = o, t[16] = f, t[17] = g, t[18] = s, t[19] = r, t[20] = p, t[21] = u, t[22] = h, t[23] = K) : K = t[23];
  let Q;
  return t[24] !== f || t[25] !== z || t[26] !== Z || t[27] !== X || t[28] !== K || t[29] !== n ? (Q = aSt(q8t, {
    expanded: f,
    expandable: !1,
    headerVariant: z,
    headerDivider: !1,
    header: Z,
    headerTitle: n,
    onHeaderClick: X,
    children: K
  }), t[24] = f, t[25] = z, t[26] = Z, t[27] = X, t[28] = K, t[29] = n, t[30] = Q) : Q = t[30], Q;
}
var Dou,
  Pou = W({
    "AgentTranscriptPlanCard.js"() {
      "use strict";

      I(), xX(), mw(), Lxn(), ip(), pw(), Dou = {
        summaryTitle: {
          kb6lSQ: "ui-1i21sxh",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        }
      };
    }
  });
import { jsx as H$, jsxs as cSt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Otv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Ftv } from "./react-runtime/react/esm-index-production.js";
function Lou(e, t) {
  e.stopPropagation(), t?.();
}
function Btv(e) {
  return Fou[e.toLowerCase()] ?? e;
}
function Utv(e) {
  return Bou[e.toLowerCase()] ?? "var(--cursor-text-secondary, var(--vscode-descriptionForeground))";
}
function $tv(e) {
  switch (e) {
    case "alwaysAsk":
      return "Always ask";
    case "alwaysRun":
      return "Always run";
    default:
      return e;
  }
}
function Htv(e) {
  switch (e) {
    case "skipped":
      return "Skipped switch to ";
    case "switched":
      return "Switched to ";
    case "pending":
      return "Switch to ";
    default:
      return e;
  }
}
function Wtv(e, t) {
  return t === "timeout" ? `The agent's request to switch to ${e} Mode timed out without a response` : `The agent requested to switch to ${e} Mode, but it was skipped by the user`;
}
function Nou(e) {
  const t = Otv(70),
    {
      state: n,
      toModeId: i,
      explanation: r,
      skipReason: s,
      decisionStartTimeMs: o,
      acceptKeybindingLabel: a,
      onSkip: c,
      onSwitch: l
    } = e,
    u = n === "pending",
    h = n === "skipped",
    p = Btv(i);
  let g;
  t[0] !== i ? (g = Utv(i), t[0] = i, t[1] = g) : g = t[1];
  const f = g,
    v = u && (c !== void 0 || l !== void 0);
  let b;
  t[2] !== r || t[3] !== n ? (b = !!r?.trim() && n !== "skipped", t[2] = r, t[3] = n, t[4] = b) : b = t[4];
  const y = b,
    [w, E] = Ftv("alwaysAsk"),
    x = v && o !== void 0,
    A = h ? "debug-step-over" : "arrow-swap";
  let M;
  t[5] !== w ? (M = $tv(w), t[5] = w, t[6] = M) : M = t[6];
  let D;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (D = H$(ki, {
    "aria-hidden": !0,
    name: "chevron-down",
    size: "sm"
  }), t[7] = D) : D = t[7];
  let L;
  t[8] !== M ? (L = H$(Pi.Trigger, {
    children: H$(Sr, {
      frame: "content",
      variant: "text",
      children: cSt("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [M, D]
      })
    })
  }), t[8] = M, t[9] = L) : L = t[9];
  let O, F, H;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (O = Re => {
    (Re === "alwaysAsk" || Re === "alwaysRun") && E(Re);
  }, F = H$(Pi.RadioItem, {
    value: "alwaysAsk",
    children: "Always ask"
  }), H = H$(Pi.RadioItem, {
    value: "alwaysRun",
    children: "Always run"
  }), t[10] = O, t[11] = F, t[12] = H) : (O = t[10], F = t[11], H = t[12]);
  let B;
  t[13] !== w ? (B = H$(Pi.Content, {
    "aria-label": "Mode switch preference",
    width: 180,
    placement: "bottom-start",
    offset: 4,
    children: cSt(Pi.RadioGroup, {
      "aria-label": "Mode switch preference",
      value: w,
      onValueChange: O,
      children: [F, H]
    })
  }), t[13] = w, t[14] = B) : B = t[14];
  let G;
  t[15] !== L || t[16] !== B ? (G = cSt(Pi, {
    children: [L, B]
  }), t[15] = L, t[16] = B, t[17] = G) : G = t[17];
  const j = G,
    q = !v,
    z = h ? void 0 : "icon";
  let Y;
  t[18] !== f || t[19] !== h ? (Y = h ? void 0 : {
    color: f
  }, t[18] = f, t[19] = h, t[20] = Y) : Y = t[20];
  let Z;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (Z = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1heor9g"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1heor9g ui-1ks1olk"
    }
  }, t[21] = Z) : Z = t[21];
  const X = Z[!!u << 0];
  let K;
  t[22] !== A ? (K = H$(RX, {
    "aria-hidden": !0,
    name: A,
    size: "sm",
    glyphSize: 13
  }), t[22] = A, t[23] = K) : K = t[23];
  let Q;
  t[24] !== X || t[25] !== K ? (Q = H$("span", {
    ...X,
    children: K
  }), t[24] = X, t[25] = K, t[26] = Q) : Q = t[26];
  let te;
  t[27] !== z || t[28] !== Y || t[29] !== Q ? (te = H$(Qu.HeaderLeading, {
    children: H$(Qu.HeaderIcon, {
      color: "secondary",
      children: H$("span", {
        "data-switch-mode-accent": z,
        style: Y,
        children: Q
      })
    })
  }), t[27] = z, t[28] = Y, t[29] = Q, t[30] = te) : te = t[30];
  let ee;
  t[31] !== n ? (ee = Htv(n), t[31] = n, t[32] = ee) : ee = t[32];
  let ne;
  t[33] !== f ? (ne = {
    color: f
  }, t[33] = f, t[34] = ne) : ne = t[34];
  const oe = p ? `${p} Mode` : "Mode";
  let ce;
  t[35] !== ne || t[36] !== oe ? (ce = H$("span", {
    "data-switch-mode-accent": "label",
    style: ne,
    children: oe
  }), t[35] = ne, t[36] = oe, t[37] = ce) : ce = t[37];
  const le = u ? "?" : null;
  let ue;
  t[38] !== ee || t[39] !== ce || t[40] !== le ? (ue = cSt(Qu.HeaderTitle, {
    children: [ee, ce, le]
  }), t[38] = ee, t[39] = ce, t[40] = le, t[41] = ue) : ue = t[41];
  let de;
  t[42] !== r || t[43] !== y ? (de = y ? H$(Qu.HeaderDescription, {
    lineClamp: 2,
    children: r
  }) : null, t[42] = r, t[43] = y, t[44] = de) : de = t[44];
  let pe;
  t[45] !== ue || t[46] !== de ? (pe = cSt(Qu.HeaderContent, {
    children: [ue, de]
  }), t[45] = ue, t[46] = de, t[47] = pe) : pe = t[47];
  let fe;
  t[48] !== q || t[49] !== te || t[50] !== pe ? (fe = cSt(Qu.Header, {
    variant: "flat",
    paddingBottom: q,
    children: [te, pe]
  }), t[48] = q, t[49] = te, t[50] = pe, t[51] = fe) : fe = t[51];
  let me;
  t[52] !== f || t[53] !== a || t[54] !== c || t[55] !== l || t[56] !== w || t[57] !== j || t[58] !== v ? (me = v && l ? H$(Qu.Footer, {
    insetLeading: !0,
    tertiaryAction: j,
    secondaryAction: c ? H$(Sr, {
      variant: "text",
      onClick: Re => Lou(Re, c),
      children: "Skip"
    }) : void 0,
    primaryAction: H$(Sr, {
      variant: "primary",
      style: {
        backgroundColor: f
      },
      kbs: a,
      onClick: Re => Lou(Re, () => l(w === "alwaysRun")),
      children: "Switch"
    })
  }) : null, t[52] = f, t[53] = a, t[54] = c, t[55] = l, t[56] = w, t[57] = j, t[58] = v, t[59] = me) : me = t[59];
  let Ce;
  t[60] !== f || t[61] !== o || t[62] !== x ? (Ce = x ? H$(Qu.Timeout, {
    durationMs: Oou,
    fillColor: f,
    startedAtMs: o
  }) : null, t[60] = f, t[61] = o, t[62] = x, t[63] = Ce) : Ce = t[63];
  let ye;
  t[64] !== fe || t[65] !== me || t[66] !== Ce ? (ye = cSt(Qu.Root, {
    children: [fe, me, Ce]
  }), t[64] = fe, t[65] = me, t[66] = Ce, t[67] = ye) : ye = t[67];
  const ke = ye;
  if (h) {
    let Re;
    return t[68] !== ke ? (Re = H$("div", {
      children: ke
    }), t[68] = ke, t[69] = Re) : Re = t[69], H$(Zh, {
      content: Wtv(p || "the requested", s),
      children: Re
    });
  }
  return ke;
}
var Oou,
  Fou,
  Bou,
  Uou = W({
    "AgentTranscriptSwitchModeCard.js"() {
      "use strict";

      I(), ip(), $$(), pw(), lyt(), Ade(), C2(), Oou = 15e3, Fou = {
        agent: "Agent",
        chat: "Chat",
        background: "Cloud",
        plan: "Plan",
        spec: "Spec",
        debug: "Debug",
        triage: "Triage"
      }, Bou = {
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
import { jsx as h7t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $ou } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Gtv(e, t) {
  switch (e) {
    case "needs-attention":
      return p7t.needsAttention;
    case "error":
      return p7t.error;
    case "finished":
      return t ? p7t.doneUnread : p7t.done;
  }
}
function Hou(e) {
  const t = $ou(11),
    {
      mode: n,
      hasUnread: i
    } = e,
    r = i === void 0 ? !1 : i;
  if (n === "running") {
    let c;
    t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = h7t(SFi, {
      shape: "sine_3x3",
      size: "xs",
      variant: "default"
    }), t[0] = c) : c = t[0];
    let l;
    return t[1] !== n ? (l = h7t("span", {
      "data-subagent-task-status": n,
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1uubs1q ui-vipqoc ui-2lah0s ui-1lbmi28",
      children: c
    }), t[1] = n, t[2] = l) : l = t[2], l;
  }
  let s;
  t[3] !== r || t[4] !== n ? (s = Pn(p7t.dot, Gtv(n, r)), t[3] = r, t[4] = n, t[5] = s) : s = t[5];
  let o;
  t[6] !== s ? (o = h7t("span", {
    "aria-hidden": !0,
    ...s
  }), t[6] = s, t[7] = o) : o = t[7];
  let a;
  return t[8] !== n || t[9] !== o ? (a = h7t("span", {
    "data-subagent-task-status": n,
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1uubs1q ui-vipqoc ui-2lah0s",
    children: o
  }), t[8] = n, t[9] = o, t[10] = a) : a = t[10], a;
}
function jtv({
  vm: e,
  loading: t,
  hasError: n
}) {
  const i = e.description?.trim() || "New subagent",
    r = e.runStatus === "success" || e.runStatus === "error" || e.runStatus === "aborted",
    s = e.runStatus === "running" || !r && (t || e.isBackgroundStart === !0 && e.outcome.status === "settled" && e.outcome.resultCase !== "error"),
    o = !s && (e.runStatus === "aborted" || e.runStatus === void 0 && e.outcome.status === "pending"),
    a = !o && (n || e.runStatus === "error" || e.runStatus === void 0 && e.outcome.resultCase === "error"),
    c = Zru({
      subagentType: e.subagentType,
      subagentName: e.subagentName
    });
  let l, u;
  s ? (l = {
    text: isu({
      subagentTypeName: c
    }),
    shimmer: !0
  }, u = "running") : o ? (l = {
    text: "Stopped"
  }, u = "finished") : a ? (l = {
    text: "Stopped with error"
  }, u = "error") : (l = {
    text: "Completed"
  }, u = "finished");
  const h = Qru({
      modelLabel: e.modelLabel?.trim() ?? "",
      subagentTypeName: c,
      isCustomSubagentType: e.subagentType === void 0 ? void 0 : e.subagentType === "custom" || e.subagentType.startsWith("custom:")
    }),
    p = h.label.length > 0 ? {
      label: h.label,
      hoverModelName: h.hoverText,
      disableHover: h.hoverText.length === 0
    } : void 0;
  return {
    title: i,
    status: l,
    indicatorMode: u,
    indicatorDimmed: o,
    model: p
  };
}
function Vtv(e) {
  const t = $ou(20),
    {
      vm: n,
      sourceIds: i,
      loading: r,
      hasError: s
    } = e,
    {
      onOpenSubagent: o
    } = HE();
  let a;
  t[0] !== s || t[1] !== r || t[2] !== n ? (a = jtv({
    vm: n,
    loading: r,
    hasError: s
  }), t[0] = s, t[1] = r, t[2] = n, t[3] = a) : a = t[3];
  const c = a,
    l = n.subagentId === void 0 ? void 0 : o,
    u = l !== void 0;
  let h;
  t[4] !== c.indicatorMode ? (h = h7t(Hou, {
    mode: c.indicatorMode
  }), t[4] = c.indicatorMode, t[5] = h) : h = t[5];
  let p;
  t[6] !== c.indicatorDimmed || t[7] !== h ? (p = {
    node: h,
    dimmed: c.indicatorDimmed
  }, t[6] = c.indicatorDimmed, t[7] = h, t[8] = p) : p = t[8];
  let g;
  t[9] !== l || t[10] !== i || t[11] !== n ? (g = l === void 0 ? void 0 : v => l({
    sourceIds: i,
    callId: n.callId,
    vm: n
  }, {
    button: v.button ?? 0,
    altKey: v.altKey,
    ctrlKey: v.ctrlKey,
    metaKey: v.metaKey
  }), t[9] = l, t[10] = i, t[11] = n, t[12] = g) : g = t[12];
  let f;
  return t[13] !== c.model || t[14] !== c.status || t[15] !== c.title || t[16] !== u || t[17] !== p || t[18] !== g ? (f = h7t(xru, {
    clickable: u,
    indicator: p,
    model: c.model,
    onClick: g,
    status: c.status,
    title: c.title
  }), t[13] = c.model, t[14] = c.status, t[15] = c.title, t[16] = u, t[17] = p, t[18] = g, t[19] = f) : f = t[19], f;
}
var p7t,
  Wou = W({
    "AgentTranscriptTaskRow.js"() {
      "use strict";

      I(), Ac(), yN(), Mru(), tsu(), osu(), gNs(), p7t = {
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
import { jsx as DM, jsxs as qtv, Fragment as ztv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lSt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Gou(e) {
  const t = lSt(80),
    {
      entry: n,
      onNestedToolExpand: i,
      defaultExpanded: r
    } = e,
    {
      onFileClick: s,
      onFileReferenceContextMenu: o,
      onOpenPlan: a,
      onUrlClick: c,
      resolveMcpToolDisplay: l,
      renderToolCallCard: u,
      renderToolCallExtras: h
    } = HE();
  let p;
  t[0] !== o ? (p = o ? (b, y) => o(b.nativeEvent, y) : void 0, t[0] = o, t[1] = p) : p = t[1];
  const g = p,
    f = n.step.type !== "tool-call";
  let v;
  if (t[2] !== r || t[3] !== n || t[4] !== s || t[5] !== g || t[6] !== i || t[7] !== a || t[8] !== c || t[9] !== u || t[10] !== h || t[11] !== l || t[12] !== f) {
    v = Symbol.for("react.early_return_sentinel");
    e: {
      if (f) {
        v = null;
        break e;
      }
      const {
          step: b
        } = n,
        y = b.toolCallVm,
        w = b.status === "generating";
      if (t[14] !== r || t[15] !== n || t[16] !== w || t[17] !== s || t[18] !== g || t[19] !== i || t[20] !== a || t[21] !== c || t[22] !== u || t[23] !== h || t[24] !== l || t[25] !== b.approval || t[26] !== b.approvalReason || t[27] !== b.callId || t[28] !== b.error || t[29] !== b.mcpToolDisplay || t[30] !== b.startedAtMs || t[31] !== y) {
        const E = !w && (b.error === !0 || KQe(y)),
          x = u ? u({
            sourceIds: n.sourceIds,
            vm: y,
            callId: b.callId,
            loading: w,
            hasError: E
          }) : void 0;
        switch (y.case) {
          case "awaitToolCall":
            {
              v = DM(tnv, {
                loading: w,
                startedAtMs: b.startedAtMs,
                vm: y
              });
              break e;
            }
          case "readTodosToolCall":
          case "setupVmEnvironmentToolCall":
          case "replaceEnvToolCall":
            {
              let A;
              t: switch (y.case) {
                case "readTodosToolCall":
                  {
                    A = DM(otv, {
                      hasError: E,
                      loading: w,
                      vm: y
                    });
                    break t;
                  }
                case "setupVmEnvironmentToolCall":
                  {
                    A = DM(Wev, {
                      hasError: E,
                      loading: w,
                      vm: y
                    });
                    break t;
                  }
                case "replaceEnvToolCall":
                  A = DM(jev, {
                    hasError: E,
                    loading: w,
                    vm: y
                  });
              }
              const M = b.approval;
              if (M?.status === "pending") {
                v = DM(Csu, {
                  approval: M,
                  approvalReason: b.approvalReason,
                  callId: b.callId,
                  hideReasonWhenAllowlistMode: !0,
                  children: A
                });
                break e;
              }
              if (x !== void 0) {
                v = x;
                break e;
              }
              v = A;
              break e;
            }
          case "readToolCall":
            {
              if (b.approval?.status === "pending") {
                v = DM(dBi, {
                  defaultExpanded: r,
                  entry: n,
                  hasError: E,
                  loading: w,
                  onFileClick: s,
                  onNestedToolExpand: i,
                  onUrlClick: c
                });
                break e;
              }
              v = DM(nnv, {
                hasError: E,
                loading: w,
                onFileClick: s,
                onFileContextMenu: g,
                startedAtMs: b.startedAtMs,
                vm: y
              });
              break e;
            }
          case "readMcpResourceToolCall":
            {
              v = DM(Osu, {
                hasError: E,
                loading: w,
                onFileClick: s,
                startedAtMs: b.startedAtMs,
                vm: y
              });
              break e;
            }
          case "createPlanToolCall":
            {
              const A = y;
              if (w || E) {
                v = DM(Ktv, {
                  hasError: E,
                  loading: w,
                  vm: A
                });
                break e;
              }
              if (x !== void 0) {
                v = x;
                break e;
              }
              const M = A.planUri;
              let D;
              t[32] !== A.overview ? (D = A.overview?.trim(), t[32] = A.overview, t[33] = D) : D = t[33];
              let L;
              t[34] !== A.name ? (L = A.name?.trim() || "Plan", t[34] = A.name, t[35] = L) : L = t[35];
              let O;
              t[36] !== a || t[37] !== M ? (O = a !== void 0 && M !== void 0 ? () => a(M) : void 0, t[36] = a, t[37] = M, t[38] = O) : O = t[38], v = DM(Mou, {
                overview: D,
                title: L,
                onOpen: O
              });
              break e;
            }
          case "askQuestionToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              v = DM(Ytv, {
                hasError: E,
                loading: w,
                vm: y
              });
              break e;
            }
          case "computerUseToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              v = DM(dBi, {
                defaultExpanded: r,
                entry: n,
                hasError: E,
                loading: w,
                onFileClick: s,
                onNestedToolExpand: i,
                onUrlClick: c
              });
              break e;
            }
          case "connectScmToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              v = DM(env, {
                vm: y
              });
              break e;
            }
          case "switchModeToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              const A = y.resultOutcome === "success" ? "switched" : y.resultOutcome === void 0 ? "pending" : "skipped";
              v = DM(Nou, {
                explanation: y.explanation,
                skipReason: y.skipReason,
                state: A,
                toModeId: y.targetModeId
              });
              break e;
            }
          case "mcpAuthToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              const A = N_e({
                vm: y,
                loading: w,
                hasError: E
              });
              v = DM(r0, {
                action: A.action,
                details: A.details,
                loading: w
              });
              break e;
            }
          case "generateImageToolCall":
            {
              v = DM(_ev, {
                defaultExpanded: r,
                hasError: E,
                loading: w,
                vm: y
              });
              break e;
            }
          case "taskToolCall":
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              v = DM(Vtv, {
                hasError: E,
                loading: w,
                sourceIds: n.sourceIds,
                vm: y
              });
              break e;
            }
          case "mcpToolCall":
            {
              const A = y;
              let M, D;
              if (t[39] !== A || t[40] !== b.approval?.status) {
                const te = W8t(A);
                M = b.approval?.status === "pending", D = G8t(te), t[39] = A, t[40] = b.approval?.status, t[41] = M, t[42] = D;
              } else M = t[41], D = t[42];
              const L = D,
                O = A.providerIdentifier,
                F = A.toolName || A.rawName;
              let H;
              t[43] !== F || t[44] !== A.transcriptDisplay || t[45] !== O || t[46] !== l || t[47] !== b.mcpToolDisplay ? (H = b.mcpToolDisplay ?? A.transcriptDisplay ?? (O && F ? l?.(O, F) : void 0), t[43] = F, t[44] = A.transcriptDisplay, t[45] = O, t[46] = l, t[47] = b.mcpToolDisplay, t[48] = H) : H = t[48];
              const B = !!H,
                G = b.approval?.status;
              let j;
              t[49] !== G ? (j = anu(G), t[49] = G, t[50] = j) : j = t[50];
              const q = j,
                z = h ? h({
                  sourceIds: n.sourceIds,
                  vm: y,
                  callId: b.callId,
                  loading: w,
                  hasError: E,
                  allowScriptedContent: !w && !E && !q && !M && !L && !B
                }) : void 0;
              let Y;
              t[51] !== z ? (Y = te => z ? qtv(ztv, {
                children: [te, z]
              }) : te, t[51] = z, t[52] = Y) : Y = t[52];
              const Z = Y;
              if (M || L || B) {
                let te;
                t[53] !== r || t[54] !== n || t[55] !== E || t[56] !== w || t[57] !== s || t[58] !== i || t[59] !== c ? (te = DM(dBi, {
                  defaultExpanded: r,
                  entry: n,
                  hasError: E,
                  loading: w,
                  onFileClick: s,
                  onNestedToolExpand: i,
                  onUrlClick: c
                }), t[53] = r, t[54] = n, t[55] = E, t[56] = w, t[57] = s, t[58] = i, t[59] = c, t[60] = te) : te = t[60];
                let ee;
                t[61] !== te || t[62] !== Z ? (ee = Z(te), t[61] = te, t[62] = Z, t[63] = ee) : ee = t[63], v = ee;
                break e;
              }
              let X;
              t[64] !== r || t[65] !== E || t[66] !== w || t[67] !== A ? (X = DM(Atv, {
                defaultExpanded: r,
                hasError: E,
                loading: w,
                vm: A
              }), t[64] = r, t[65] = E, t[66] = w, t[67] = A, t[68] = X) : X = t[68];
              const K = X;
              let Q;
              t[69] !== K || t[70] !== Z ? (Q = Z(K), t[69] = K, t[70] = Z, t[71] = Q) : Q = t[71], v = Q;
              break e;
            }
          default:
            {
              if (x !== void 0) {
                v = x;
                break e;
              }
              let A;
              t[72] !== r || t[73] !== n || t[74] !== E || t[75] !== w || t[76] !== s || t[77] !== i || t[78] !== c ? (A = DM(dBi, {
                defaultExpanded: r,
                entry: n,
                hasError: E,
                loading: w,
                onFileClick: s,
                onNestedToolExpand: i,
                onUrlClick: c
              }), t[72] = r, t[73] = n, t[74] = E, t[75] = w, t[76] = s, t[77] = i, t[78] = c, t[79] = A) : A = t[79], v = A;
              break e;
            }
        }
        t[14] = r, t[15] = n, t[16] = w, t[17] = s, t[18] = g, t[19] = i, t[20] = a, t[21] = c, t[22] = u, t[23] = h, t[24] = l, t[25] = b.approval, t[26] = b.approvalReason, t[27] = b.callId, t[28] = b.error, t[29] = b.mcpToolDisplay, t[30] = b.startedAtMs, t[31] = y;
      }
    }
    t[2] = r, t[3] = n, t[4] = s, t[5] = g, t[6] = i, t[7] = a, t[8] = c, t[9] = u, t[10] = h, t[11] = l, t[12] = f, t[13] = v;
  } else v = t[13];
  if (v !== Symbol.for("react.early_return_sentinel")) return v;
}
function Ktv(e) {
  const t = lSt(8),
    {
      hasError: n,
      loading: i,
      vm: r
    } = e;
  let s;
  t[0] !== n || t[1] !== i || t[2] !== r ? (s = N_e({
    vm: r,
    loading: i,
    hasError: n
  }), t[0] = n, t[1] = i, t[2] = r, t[3] = s) : s = t[3];
  const o = s;
  let a;
  return t[4] !== o.action || t[5] !== o.details || t[6] !== i ? (a = DM(r0, {
    action: o.action,
    details: o.details,
    loading: i
  }), t[4] = o.action, t[5] = o.details, t[6] = i, t[7] = a) : a = t[7], a;
}
function Ytv(e) {
  const t = lSt(27),
    {
      hasError: n,
      loading: i,
      vm: r
    } = e;
  if (!r.isSettled || n) {
    let u;
    t[0] !== n || t[1] !== i || t[2] !== r ? (u = N_e({
      vm: r,
      loading: i,
      hasError: n
    }), t[0] = n, t[1] = i, t[2] = r, t[3] = u) : u = t[3];
    const h = u,
      p = h.loading ?? i;
    let g;
    return t[4] !== h.action || t[5] !== h.details || t[6] !== p ? (g = DM(r0, {
      action: h.action,
      details: h.details,
      loading: p
    }), t[4] = h.action, t[5] = h.details, t[6] = p, t[7] = g) : g = t[7], g;
  }
  let s;
  t[8] !== r ? (s = () => {
    const u = N_e({
      vm: r,
      loading: !1,
      hasError: !1
    });
    return DM(r0, {
      action: u.action,
      details: u.details,
      loading: !1
    });
  }, t[8] = r, t[9] = s) : s = t[9];
  const o = s;
  if (r.isSkipped) {
    let u;
    t[10] !== r.questions ? (u = r.questions.map(Jtv), t[10] = r.questions, t[11] = u) : u = t[11];
    const h = u;
    if (h.length === 0) {
      let w;
      return t[12] !== o ? (w = o(), t[12] = o, t[13] = w) : w = t[13], w;
    }
    let p;
    t[14] !== r ? (p = QNs(r) ?? 0, t[14] = r, t[15] = p) : p = t[15];
    const g = p,
      f = g === 1 ? "question" : "questions";
    let v;
    t[16] === Symbol.for("react.memo_cache_sentinel") ? (v = [], t[16] = v) : v = t[16];
    const b = `The agent tried to ask ${g} ${f}, but they were skipped by the user`;
    let y;
    return t[17] !== h || t[18] !== b ? (y = DM(you, {
      items: v,
      skipTooltip: b,
      skippedQuestionPrompts: h,
      variant: "skipped"
    }), t[17] = h, t[18] = b, t[19] = y) : y = t[19], y;
  }
  let a;
  t[20] !== r.answers || t[21] !== r.questions ? (a = rGf(r.questions.map(Ztv), r.answers?.map(Xtv)), t[20] = r.answers, t[21] = r.questions, t[22] = a) : a = t[22];
  const c = a;
  if (c.length === 0) {
    let u;
    return t[23] !== o ? (u = o(), t[23] = o, t[24] = u) : u = t[24], u;
  }
  let l;
  return t[25] !== c ? (l = DM(you, {
    items: c,
    variant: "answered"
  }), t[25] = c, t[26] = l) : l = t[26], l;
}
function Xtv(e) {
  return {
    questionId: e.questionId,
    selectedOptionIds: e.selectedOptionIds,
    freeformText: e.freeformText
  };
}
function Ztv(e) {
  return {
    id: e.id,
    prompt: e.prompt,
    options: (e.options ?? []).map(Qtv)
  };
}
function Qtv(e) {
  return {
    id: e.id,
    label: e.label
  };
}
function Jtv(e) {
  return e.prompt;
}