function bpp(t) {
  const e = _pp(77),
    {
      row: n,
      stepGap: i,
      control: r
    } = t,
    {
      isInternalMcpServer: s,
      onBeforeTranscriptDisclosureChange: o,
      loadActivityGroupFileChangeSummary: a
    } = VI(),
    [l, c] = JUr(!1);
  let u;
  e[0] !== r || e[1] !== l || e[2] !== n ? (u = r?.isOpen(n) ?? l, e[0] = r, e[1] = l, e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== r || e[5] !== n ? (h = r?.isLoading?.(n) ?? !1, e[4] = r, e[5] = n, e[6] = h) : h = e[6];
  const p = h,
    f = ixa(null),
    g = ixa(null),
    _ = ixa(null),
    [b, y] = JUr(0);
  let S;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (S = Ke => {
    f.current !== Ke && (f.current = Ke, Ke && y(h_S));
  }, e[7] = S) : S = e[7];
  const k = S;
  let w;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (w = Ke => {
    g.current !== Ke && (g.current = Ke, Ke && y(d_S));
  }, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (I = Ke => {
    _.current !== Ke && (_.current = Ke, Ke && y(u_S));
  }, e[9] = I) : I = e[9];
  const A = I;
  let P;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    header: f,
    details: g,
    chevron: _
  }, e[10] = P) : P = e[10];
  const M = P,
    [N, O] = JUr(void 0);
  let U;
  e[11] !== r || e[12] !== o || e[13] !== n ? (U = Ke => {
    if (r) {
      r.onOpenChange(n, Ke, o ?? c_S);
      return;
    }
    o?.(), c(Ke);
  }, e[11] = r, e[12] = o, e[13] = n, e[14] = U) : U = e[14];
  const j = U;
  let $;
  e[15] !== n.items ? ($ = n.items.filter(l_S), e[15] = n.items, e[16] = $) : $ = e[16];
  const H = $;
  let W;
  e[17] !== n.summaryItems ? (W = n.summaryItems?.filter(a_S), e[17] = n.summaryItems, e[18] = W) : W = e[18];
  const z = W,
    K = z && z.length > 0 ? z : H;
  let G;
  e[19] !== K ? (G = K.filter(o_S), e[19] = K, e[20] = G) : G = e[20];
  const Y = G,
    Q = K.length - Y.length;
  let X;
  e[21] !== n.sourceIds || e[22] !== Y ? (X = JSON.stringify({
    sourceIds: n.sourceIds,
    items: Y.map(s_S)
  }), e[21] = n.sourceIds, e[22] = Y, e[23] = X) : X = e[23];
  const ee = X;
  let te;
  e[24] !== Y ? (te = g_S(Y), e[24] = Y, e[25] = te) : te = e[25];
  const ie = te;
  let re;
  e[26] !== n.isActiveTail || e[27] !== n.items ? (re = n.isActiveTail === !0 || n.items.some(txa), e[26] = n.isActiveTail, e[27] = n.items, e[28] = re) : re = e[28];
  const se = re;
  let oe, le;
  e[29] !== ee || e[30] !== se || e[31] !== a || e[32] !== n.rowId || e[33] !== n.sourceIds ? (oe = () => {
    if (se || !a) return;
    let Ke = !1;
    const nt = ee;
    return a(n.rowId, n.sourceIds).then(ze => {
      !Ke && ze !== void 0 && O({
        signature: nt,
        summary: ze
      });
    }, r_S), () => {
      Ke = !0;
    };
  }, le = [se, n.rowId, n.sourceIds, ee, a], e[29] = ee, e[30] = se, e[31] = a, e[32] = n.rowId, e[33] = n.sourceIds, e[34] = oe, e[35] = le) : (oe = e[34], le = e[35]), i_S(oe, le);
  const ce = __S(Y, ie),
    ae = se && ce.isThinking === !0,
    de = ce.completedFileChangeStats ?? (N?.signature === ee ? N.summary.fileChangeStats : void 0),
    [ue, pe] = JUr(void 0),
    me = ue?.rowId === n.rowId ? ue.stats : void 0;
  de !== void 0 && (me === void 0 || me.additions !== de.additions || me.deletions !== de.deletions) && pe({
    rowId: n.rowId,
    stats: de
  });
  const fe = de ?? me,
    be = ce.completedFileChangeStats ? ce.completedDetailsWithoutFileChangeStats : ce.completedDetails,
    ge = ie?.summary.mcpToolCalls ?? 0;
  let _e;
  e[36] !== ie?.summary.mcpServers ? (_e = ie?.summary.mcpServers ?? [], e[36] = ie?.summary.mcpServers, e[37] = _e) : _e = e[37];
  let Ee;
  if (e[38] !== s || e[39] !== _e) {
    let Ke;
    e[41] !== s ? (Ke = nt => !s?.(nt.id), e[41] = s, e[42] = Ke) : Ke = e[42], Ee = _e.filter(Ke), e[38] = s, e[39] = _e, e[40] = Ee;
  } else Ee = e[40];
  const ye = Ee,
    Te = f_S({
      displayInfo: ce,
      isStreaming: se,
      pendingApprovalCount: Q,
      hasSettledItems: Y.length > 0
    });
  let Ce;
  e[43] !== Q ? (Ce = ypp(Q), e[43] = Q, e[44] = Ce) : Ce = e[44];
  const De = Ce;
  let Re;
  e[45] !== b || e[46] !== be || e[47] !== ce || e[48] !== fe || e[49] !== Te.action || e[50] !== Te.showDetails || e[51] !== ae || e[52] !== De || e[53] !== ye || e[54] !== ge ? (Re = Te.showDetails && !ae ? I2e(AgS, {
    action: Te.action,
    parts: ce.completedDetailParts,
    fallbackDetails: be,
    pendingText: De,
    mcpServers: ge > 0 ? ye : [],
    fileChangeStats: fe,
    chromeRefs: M,
    chromeReadyVersion: b
  }) : void 0, e[45] = b, e[46] = be, e[47] = ce, e[48] = fe, e[49] = Te.action, e[50] = Te.showDetails, e[51] = ae, e[52] = De, e[53] = ye, e[54] = ge, e[55] = Re) : Re = e[55];
  const Me = Re;
  if (H.length === 0) return null;
  let Fe;
  e[56] !== i ? (Fe = i === void 0 ? void 0 : {
    "--step-gap": `${i}px`
  }, e[56] = i, e[57] = Fe) : Fe = e[57];
  const we = Fe;
  let $e;
  e[58] === Symbol.for("react.memo_cache_sentinel") ? ($e = yr({
    rootClass: "ui-step-group-collapsible agent-transcript-activity-group-collapsible",
    stylexStyles: ejr.groupCollapsible
  }), e[58] = $e) : $e = e[58];
  const Le = $e;
  let qe;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (qe = yn(mhp), e[59] = qe) : qe = e[59];
  const Ue = qe;
  let Pe;
  e[60] !== we ? (Pe = {
    ...Ue.style,
    ...we
  }, e[60] = we, e[61] = Pe) : Pe = e[61];
  const Oe = ae || p;
  let Je;
  e[62] !== d || e[63] !== n.trailingPlanningStatus || e[64] !== H ? (Je = d ? I2e(p_S, {
    items: H,
    trailingPlanningStatus: n.trailingPlanningStatus
  }) : null, e[62] = d, e[63] = n.trailingPlanningStatus, e[64] = H, e[65] = Je) : Je = e[65];
  let it;
  e[66] !== Le.className || e[67] !== j || e[68] !== Me || e[69] !== Te.action || e[70] !== d || e[71] !== Oe || e[72] !== Je ? (it = I2e(ZY, {
    action: Te.action,
    className: Le.className,
    details: Me,
    detailsRef: T,
    expandable: !0,
    headerRef: k,
    loading: Oe,
    open: d,
    onOpenChange: j,
    chevronRef: A,
    tabularNums: !0,
    tone: "muted",
    children: Je
  }), e[66] = Le.className, e[67] = j, e[68] = Me, e[69] = Te.action, e[70] = d, e[71] = Oe, e[72] = Je, e[73] = it) : it = e[73];
  let rt;
  return e[74] !== Pe || e[75] !== it ? (rt = I2e("div", {
    children: I2e("div", {
      className: `ui-step-group-header ${Ue.className}`,
      style: Pe,
      children: it
    })
  }), e[74] = Pe, e[75] = it, e[76] = rt) : rt = e[76], rt;
}
function r_S() {}
function s_S(t) {
  return t.kind === "toolPlaceholder" ? {
    id: t.id,
    toolCase: t.summaryToolCase,
    path: t.summaryPath,
    additions: t.summaryEditLinesAdded,
    deletions: t.summaryEditLinesRemoved
  } : {
    id: t.id,
    kind: t.kind
  };
}
function o_S(t) {
  return !rpp(t);
}
function a_S(t) {
  return !Zrt(t);
}
function l_S(t) {
  return !Zrt(t);
}
function c_S() {}
function u_S(t) {
  return t + 1;
}
function d_S(t) {
  return t + 1;
}
function h_S(t) {
  return t + 1;
}
function p_S(t) {
  const e = _pp(17),
    {
      items: n,
      trailingPlanningStatus: i
    } = t,
    {
      copyToClipboard: r
    } = VI(),
    s = fTa();
  let o;
  e[0] !== n ? (o = n.some(m_S), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = yr({
    rootClass: "agent-transcript-activity-group",
    stylexStyles: ejr.group
  }), e[2] = l) : l = e[2];
  const c = l,
    u = c.className,
    d = c.style;
  let h;
  if (e[3] !== r || e[4] !== a || e[5] !== n || e[6] !== s) {
    let g;
    e[8] !== r || e[9] !== a || e[10] !== s ? (g = _ => {
      if (_.kind === "toolPlaceholder") return I2e(GUr, {
        entry: _
      }, _.id);
      switch (_.step.type) {
        case "thinking":
          {
            if (!a) {
              const b = _.step.thinking?.trim();
              return b ? I2e(hT, {
                normalized: !0,
                isStreaming: _.isStreaming === !0 || _.step.status === "generating",
                copyText: r,
                ...s,
                stylexStyles: ejr.thinkingBody,
                children: b
              }, _.id) : null;
            }
            return I2e(bTa, {
              durationMs: _.step.thinkingDurationMs,
              loading: _.isStreaming === !0 || _.step.status === "generating",
              parseHeaders: _.step.parseHeaders,
              thinking: _.step.thinking
            }, _.id);
          }
        case "tool-call":
          {
            const b = _.step.status === "generating",
              y = !b && (_.step.error === !0 || nGe(_.step.toolCallVm));
            return I2e("div", {
              "data-message-kind": "tool",
              "data-message-role": "ai",
              "data-tool-call-id": _.step.callId,
              "data-tool-has-error": y ? "true" : void 0,
              "data-tool-status": b ? "loading" : y ? "error" : "completed",
              children: I2e(UIa, {
                defaultExpanded: !1,
                entry: _
              })
            }, _.id);
          }
        default:
          {
            const b = _.step;
            throw new Error(`Unhandled transcript activity step: ${b}`);
          }
      }
    }, e[8] = r, e[9] = a, e[10] = s, e[11] = g) : g = e[11], h = n.map(g), e[3] = r, e[4] = a, e[5] = n, e[6] = s, e[7] = h;
  } else h = e[7];
  let p;
  e[12] !== i ? (p = i ? I2e(h_i, {
    status: i
  }) : null, e[12] = i, e[13] = p) : p = e[13];
  let f;
  return e[14] !== h || e[15] !== p ? (f = I2e(dEa, {
    children: n_S("div", {
      className: u,
      style: d,
      children: [h, p]
    })
  }), e[14] = h, e[15] = p, e[16] = f) : f = e[16], f;
}
function m_S(t) {
  return t.kind === "activity" && t.step.type === "tool-call";
}
function $0n(t) {
  return t.items.some(e => !Zrt(e));
}
function ypp(t) {
  return t > 0 ? `${t} tool${t === 1 ? "" : "s"} pending` : void 0;
}
function f_S({
  displayInfo: t,
  isStreaming: e,
  pendingApprovalCount: n,
  hasSettledItems: i
}) {
  const r = ypp(n);
  return r !== void 0 && !i ? {
    action: r,
    showDetails: !1
  } : {
    action: e ? t.loadingAction : t.completedAction,
    showDetails: t.completedDetails !== void 0 || r !== void 0
  };
}
function g_S(t) {
  const e = [];
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n];
    if (i?.kind === "activity") e.push({
      index: n,
      step: i.step
    });else if (i?.kind === "toolPlaceholder") {
      const r = v_S(i);
      r && e.push({
        index: n,
        step: r
      });
    }
  }
  return e.length > 0 ? d8r(e) : void 0;
}
function v_S(t) {
  const e = t.summaryToolCase;
  if (!e) return;
  const n = t.id,
    i = {
      status: "pending"
    };
  let r, s;
  switch (e) {
    case "readToolCall":
      r = {
        case: "readToolCall",
        callId: n,
        outcome: i,
        path: t.summaryPath ?? ""
      };
      break;
    case "lsToolCall":
      r = {
        case: "lsToolCall",
        callId: n,
        outcome: i,
        path: t.summaryPath ?? ""
      };
      break;
    case "grepToolCall":
      r = {
        case: "grepToolCall",
        callId: n,
        outcome: i,
        pattern: "",
        path: t.summaryPath
      };
      break;
    case "shellToolCall":
      r = {
        case: "shellToolCall",
        callId: n,
        outcome: i,
        command: "",
        result: {
          resultCase: "none"
        }
      };
      break;
    case "mcpToolCall":
      r = {
        case: "mcpToolCall",
        callId: n,
        outcome: i,
        providerIdentifier: t.summaryMcpProviderIdentifier ?? "",
        toolName: t.summaryMcpToolName ?? "",
        rawName: t.summaryMcpName ?? ""
      };
      break;
    case "editToolCall":
      {
        if (t.summaryEditLinesAdded !== void 0 || t.summaryEditLinesRemoved !== void 0) {
          const a = t.summaryEditIsNewFile ? "" : "\0",
            l = (t.summaryEditLinesAdded ?? 0) === 0 && (t.summaryEditLinesRemoved ?? 0) === 0;
          r = {
            case: "editToolCall",
            callId: n,
            outcome: {
              status: "settled",
              resultCase: "success"
            },
            path: t.summaryPath ?? "",
            argsPath: t.summaryPath,
            beforeContent: a,
            linesAdded: t.summaryEditLinesAdded ?? 0,
            linesRemoved: t.summaryEditLinesRemoved ?? 0,
            isNewFile: t.summaryEditIsNewFile === !0
          }, l && (s = {
            precomputedDiff: {
              lines: [],
              hasChanges: !1
            }
          });
        } else r = {
          case: "editToolCall",
          callId: n,
          outcome: i,
          path: t.summaryPath ?? "",
          argsPath: t.summaryPath,
          isNewFile: !1
        };
        break;
      }
    case "deleteToolCall":
      r = {
        case: "deleteToolCall",
        callId: n,
        outcome: {
          status: "settled",
          resultCase: "success"
        },
        path: t.summaryPath ?? "",
        argsPath: t.summaryPath
      };
      break;
    default:
      r = {
        case: "unrendered",
        callId: n,
        outcome: i,
        toolCase: e
      };
      break;
  }
  return {
    type: "tool-call",
    callId: n,
    toolCallVm: r,
    status: t.isStreaming === !0 ? "generating" : "none",
    ...(s !== void 0 ? {
      editToolCallDisplay: s
    } : {})
  };
}
function __S(t, e) {
  if (e) return yTa(e);
  const n = t.length;
  return {
    loadingAction: "Running",
    completedAction: "Ran",
    completedDetails: `${n} tool${n === 1 ? "" : "s"}`
  };
}
var ejr,
  __i = L({
    "AgentTranscriptActivityGroup.js"() {
      "use strict";

      E(), Za(), yO(), Wvi(), kTa(), hHt(), R8r(), E_e(), MgS(), OUr(), jIa(), mEa(), HIa(), U0n(), nxa(), Zu(), pwe(), zz(), ejr = {
        group: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-lwqa1o",
          "--ui-collapsible-content-gap": "ui-1y2xu63",
          $$css: !0
        },
        groupCollapsible: {
          "--ui-collapsible-content-gap": "ui-1n2jpqa",
          $$css: !0
        },
        thinkingBody: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        }
      };
    }
  });
import { jsxs as b_S, jsx as b_i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as y_S, useRef as Spp, useLayoutEffect as S_S } from "./react-runtime/react/esm-index-production.js";
function kpp({
  contentKey: t,
  queuedBehind: e,
  reason: n,
  hideReasonWhenAllowlistMode: i,
  reasonTrailing: r,
  children: s
}) {
  const [o, a] = y_S(null),
    l = Spp({
      key: t,
      node: s
    });
  l.current.key === t && (l.current = {
    key: t,
    node: s
  });
  const c = Spp(t);
  S_S(() => {
    l.current.key !== t && (a(l.current), l.current = {
      key: t,
      node: s
    });
  }, [t, s]);
  const u = b_S("div", {
    className: "ui-1n2onr6 ui-11gwrf7",
    children: [e > 0 && b_i("div", {
      "data-approval-stack-silhouette": !0,
      "aria-hidden": !0,
      className: "ui-10l6tqk ui-10a8y8t ui-1ja2u2z ui-aw8jom ui-1seluem ui-1dp6rp6 ui-197sbye ui-m93sqd ui-178xt8z ui-13fuv20 ui-2kampu ui-s1s249 ui-32b0ac ui-hnkhp4 ui-so031l ui-1q0q8m5 ui-1jfuf7k ui-e0pwq ui-19ypqd9 ui-1l09f48 ui-1m7fhj7 ui-47corl ui-5z35rl ui-1aquc0h ui-w6taxk ui-rmiu4m ui-skzprw"
    }), b_i("div", {
      ...{
        0: {
          className: "ui-1n2onr6 ui-1vjfegm"
        },
        1: {
          className: "ui-1n2onr6 ui-1vjfegm ui-11vnxp7 ui-1aquc0h ui-w6taxk ui-rmiu4m ui-1u6ievf ui-1dp6rp6"
        }
      }[(t !== c.current) << 0],
      children: s
    }, t), o && b_i("div", {
      "data-approval-stack-exit": !0,
      "aria-hidden": !0,
      onAnimationEnd: d => {
        d.target === d.currentTarget && a(null);
      },
      className: "ui-10l6tqk ui-17y0mx6 ui-13vifvy ui-htitgo ui-47corl ui-z8vfuv ui-xt8cka ui-llfotl ui-rmiu4m ui-1u6ievf",
      children: o.node
    }, o.key)]
  });
  return b_i("div", {
    "data-approval-stack": !0,
    className: "ui-euugli ui-198po50 ui-1y1aw1k",
    children: n === void 0 ? u : b_i(tUr, {
      reason: n,
      hideWhenAllowlistMode: i,
      trailing: r,
      children: u
    })
  });
}
var k_S = L({
  "AgentTranscriptApprovalStack.js"() {
    "use strict";

    E(), Kvi();
  }
});
import { jsx as wpp, Fragment as w_S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as C_S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Cpp, useRef as T_S, useLayoutEffect as E_S } from "./react-runtime/react/esm-index-production.js";
function I_S(t) {
  const e = t.closest("[data-reveal-ready]");
  return e === null ? !0 : e.getAttribute("data-reveal-ready") === "true";
}
function tjr(t) {
  const e = C_S(12),
    {
      enter: n,
      onEntered: i,
      children: r
    } = t,
    [s] = Cpp(n),
    [o, a] = Cpp(!1),
    l = T_S(null);
  let c, u;
  if (e[0] !== s ? (c = () => {
    if (!s) return;
    const g = l.current;
    if (g === null) return;
    const _ = () => I_S(g) ? (a(!0), !0) : !1;
    if (_()) return;
    const b = g.closest("[data-reveal-ready]");
    if (b === null) {
      a(!0);
      return;
    }
    const y = new MutationObserver(() => {
      _() && y.disconnect();
    });
    return y.observe(b, {
      attributes: !0,
      attributeFilter: ["data-reveal-ready"]
    }), () => {
      y.disconnect();
    };
  }, u = [s], e[0] = s, e[1] = c, e[2] = u) : (c = e[1], u = e[2]), E_S(c, u), !s) {
    let g;
    return e[3] !== r ? (g = wpp(w_S, {
      children: r
    }), e[3] = r, e[4] = g) : g = e[4], g;
  }
  let d;
  e[5] !== i ? (d = g => {
    g.target === g.currentTarget && i?.();
  }, e[5] = i, e[6] = d) : d = e[6];
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    0: {
      className: "ui-g01cxk"
    },
    1: {
      className: "ui-1xbrt40 ui-1aquc0h ui-1shwlz2 ui-rmiu4m ui-1u6ievf"
    }
  }, e[7] = h) : h = e[7];
  const p = h[!!o << 0];
  let f;
  return e[8] !== r || e[9] !== d || e[10] !== p ? (f = wpp("div", {
    ref: l,
    onAnimationStart: d,
    ...p,
    children: r
  }), e[8] = r, e[9] = d, e[10] = p, e[11] = f) : f = e[11], f;
}
var x_S = L({
  "AgentTranscriptEnter.js"() {
    "use strict";

    E();
  }
});
import { jsx as aGe, jsxs as A_S, Fragment as R_S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Tpp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as P_S } from "./react-runtime/react/esm-index-production.js";
function rxa(t) {
  const e = Tpp(7),
    {
      attachments: n,
      onOpen: i
    } = t;
  if (n.length === 0) return null;
  let r;
  if (e[0] !== n || e[1] !== i) {
    let o;
    e[3] !== i ? (o = (a, l) => aGe(M_S, {
      attachment: a,
      onOpen: i === void 0 ? void 0 : () => i(l)
    }, a.id), e[3] = i, e[4] = o) : o = e[4], r = n.map(o), e[0] = n, e[1] = i, e[2] = r;
  } else r = e[2];
  let s;
  return e[5] !== r ? (s = aGe("div", {
    className: "ui-h8yej3 ui-10w6t97 ui-r9ek0c ui-b3r6kr",
    "data-transcript-adjunct": "attachmentStrip",
    children: aGe("div", {
      className: "ui-78zum5 ui-167g77z ui-5yr21d ui-h8yej3 ui-w2csxc ui-10wlt62 ui-1rohswg",
      children: r
    })
  }), e[5] = r, e[6] = s) : s = e[6], s;
}
function M_S(t) {
  const e = Tpp(19),
    {
      attachment: n,
      onOpen: i
    } = t,
    [r, s] = P_S(void 0),
    o = n.src === r ? void 0 : n.src,
    a = n.kind === "image" ? "Attached image" : "Attached video";
  let l;
  e[0] !== n.kind || e[1] !== o ? (l = o !== void 0 && (n.kind === "image" ? aGe("img", {
    alt: "",
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1e1y6u3",
    src: o,
    onError: () => s(o)
  }) : aGe("video", {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1e1y6u3",
    muted: !0,
    playsInline: !0,
    preload: "metadata",
    src: o,
    onError: () => s(o)
  })), e[0] = n.kind, e[1] = o, e[2] = l) : l = e[2];
  let c;
  e[3] !== n.kind ? (c = n.kind === "video" && aGe("span", {
    "aria-hidden": !0,
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-1vjfegm ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1kky2od ui-lup9mm ui-16rqkct ui-1y30pys ui-3mhq3d ui-rfammt ui-11lhmoz ui-47corl",
    children: aGe("svg", {
      className: "ui-2lah0s ui-1ox8vmk ui-5m6it2",
      fill: "currentColor",
      viewBox: "0 0 24 24",
      children: aGe("path", {
        d: "M8 5v14l11-7z"
      })
    })
  }), e[3] = n.kind, e[4] = c) : c = e[4];
  let u;
  e[5] !== l || e[6] !== c ? (u = A_S(R_S, {
    children: [l, c]
  }), e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  const d = u;
  if (i === void 0) {
    let f;
    return e[8] !== n.kind || e[9] !== a || e[10] !== d ? (f = aGe("div", {
      className: "ui-1n2onr6 ui-2lah0s ui-1td3qas ui-10w6t97 ui-1717udv ui-c342km ui-1e1y6u3 ui-b3r6kr ui-11ya8jg",
      "data-agent-transcript-human-attachment": n.kind,
      role: "img",
      "aria-label": a,
      children: d
    }), e[8] = n.kind, e[9] = a, e[10] = d, e[11] = f) : f = e[11], f;
  }
  let h;
  e[12] !== i ? (h = f => {
    f.stopPropagation(), i();
  }, e[12] = i, e[13] = h) : h = e[13];
  let p;
  return e[14] !== n.kind || e[15] !== a || e[16] !== d || e[17] !== h ? (p = aGe("button", {
    type: "button",
    className: "ui-1n2onr6 ui-2lah0s ui-1td3qas ui-10w6t97 ui-1717udv ui-c342km ui-1e1y6u3 ui-b3r6kr ui-11ya8jg ui-1ypdohk",
    "data-agent-transcript-human-attachment": n.kind,
    "aria-label": a,
    onClick: h,
    children: d
  }), e[14] = n.kind, e[15] = a, e[16] = d, e[17] = h, e[18] = p) : p = e[18], p;
}
var Epp = L({
  "AgentTranscriptHumanAttachmentStrip.js"() {
    "use strict";

    E();
  }
});
import { jsx as Ipp, jsxs as D_S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as N_S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sxa(t) {
  const e = N_S(8),
    {
      sender: n
    } = t,
    i = n.kind === "agent" ? "arrows-left-right" : n.kind === "voice" ? "waveform" : "person";
  let r;
  e[0] !== i ? (r = Ipp($t, {
    "aria-hidden": !0,
    name: i,
    size: "sm"
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] !== n.label ? (s = Ipp("span", {
    className: "ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: n.label
  }), e[2] = n.label, e[3] = s) : s = e[3];
  let o;
  return e[4] !== n.kind || e[5] !== r || e[6] !== s ? (o = D_S("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1jnr06f ui-r9ek0c ui-12gk1gc ui-4b2ntj ui-1wm8ruf ui-spwq11 ui-k50ysn",
    "data-transcript-adjunct": "senderAttribution",
    "data-agent-transcript-human-sender": n.kind,
    children: [r, s]
  }), e[4] = n.kind, e[5] = r, e[6] = s, e[7] = o) : o = e[7], o;
}
var xpp = L({
  "AgentTranscriptHumanSenderLabel.js"() {
    "use strict";

    E(), xd();
  }
});
import { jsx as SM, jsxs as R_e, Fragment as oxa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lGe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as axa, useLayoutEffect as App, useEffect as L_S, useId as Rpp, useState as Ppp } from "./react-runtime/react/esm-index-production.js";
function O_S(t, e) {
  const n = lGe(5),
    i = axa(null);
  let r;
  n[0] !== t || n[1] !== e ? (r = () => {
    const a = t.current,
      l = e.current;
    if (l === null || i.current?.anchor === a || (i.current?.observer?.disconnect(), i.current = null, a === null)) return;
    const c = (h, p) => {
      l.style.setProperty(Npp, `${h}px`), l.style.setProperty(Dpp, `${p}px`);
    };
    c(a.offsetWidth, a.offsetHeight);
    const u = a.ownerDocument.defaultView,
      d = u?.ResizeObserver === void 0 ? void 0 : new u.ResizeObserver(h => {
        const [p] = h,
          [f] = p.borderBoxSize;
        c(f.inlineSize, f.blockSize);
      });
    d?.observe(a), i.current = {
      anchor: a,
      observer: d
    };
  }, n[0] = t, n[1] = e, n[2] = r) : r = n[2], App(r);
  let s, o;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (s = () => () => {
    i.current?.observer?.disconnect(), i.current = null;
  }, o = [], n[3] = s, n[4] = o) : (s = n[3], o = n[4]), L_S(s, o);
}
function F_S(t) {
  const e = lGe(7),
    {
      status: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = SM("circle", {
    cx: "6",
    cy: "6",
    fill: "none",
    r: "5.5",
    stroke: "currentColor",
    strokeWidth: "1"
  }), e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y"
    },
    1: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-1hc1fzr"
    }
  }, e[1] = s) : s = e[1];
  const o = s[(n === "in_progress") << 0];
  let a;
  e[2] !== n ? (a = n === "in_progress" ? R_e(oxa, {
    children: [SM("circle", {
      cx: "6",
      cy: "6",
      fill: "currentColor",
      r: "6"
    }), R_e("g", {
      fill: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1",
      className: "ui-5fwjr6",
      children: [SM("path", {
        d: "M4 6H8"
      }), SM("path", {
        d: "M6.2 4.2L8 6L6.2 7.8"
      })]
    })]
  }) : n === "completed" ? R_e(oxa, {
    children: [r, SM("path", {
      d: "M3.75 6.25L5.25 7.75L8.25 4.25",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1"
    })]
  }) : r, e[2] = n, e[3] = a) : a = e[3];
  let l;
  return e[4] !== o || e[5] !== a ? (l = SM("svg", {
    "aria-hidden": "true",
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    ...o,
    children: a
  }), e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
function B_S(t) {
  const e = lGe(12),
    {
      progress: n
    } = t,
    i = Rpp();
  let r;
  e[0] !== i ? (r = i.replaceAll(":", ""), e[0] = i, e[1] = r) : r = e[1];
  const s = `todo-tray-pie-${r}`,
    o = Math.min(1, Math.max(0, n)) * 100,
    a = (o / 100 * 360 - 90) * Math.PI / 180,
    l = Nne + bae * Math.cos(a),
    c = Nne + bae * Math.sin(a),
    u = `M ${Nne} ${Nne} L ${Nne} ${Nne - bae}`,
    d = o === 100 ? `${u} A ${bae} ${bae} 0 1 1 ${Nne} ${Nne + bae} A ${bae} ${bae} 0 1 1 ${Nne} ${Nne - bae} Z` : o > 0 ? `${u} A ${bae} ${bae} 0 ${o > 50 ? 1 : 0} 1 ${l} ${c} Z` : void 0;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = SM("circle", {
    cx: Nne,
    cy: Nne,
    r: bae - H0n / 2 + .04
  }), e[2] = h) : h = e[2];
  let p;
  e[3] !== s ? (p = SM("defs", {
    children: SM("clipPath", {
      id: s,
      children: h
    })
  }), e[3] = s, e[4] = p) : p = e[4];
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = SM("circle", {
    cx: Nne,
    cy: Nne,
    fill: "transparent",
    r: bae,
    stroke: "currentColor",
    strokeWidth: H0n
  }), e[5] = f) : f = e[5];
  let g;
  e[6] !== s || e[7] !== d ? (g = d === void 0 ? null : SM("path", {
    clipPath: `url(#${s})`,
    d,
    fill: "currentColor"
  }), e[6] = s, e[7] = d, e[8] = g) : g = e[8];
  let _;
  return e[9] !== p || e[10] !== g ? (_ = R_e("svg", {
    "aria-hidden": "true",
    height: cGe,
    viewBox: `0 0 ${cGe} ${cGe}`,
    width: cGe,
    className: "ui-1lliihq ui-2lah0s ui-19aaqeu",
    children: [p, f, g]
  }), e[9] = p, e[10] = g, e[11] = _) : _ = e[11], _;
}
function U_S() {
  const t = lGe(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = R_e("svg", {
    "aria-hidden": "true",
    height: cGe,
    viewBox: `0 0 ${cGe} ${cGe}`,
    width: cGe,
    className: "ui-1lliihq ui-2lah0s ui-1wd3ewq",
    children: [SM("circle", {
      cx: Nne,
      cy: Nne,
      fill: "none",
      r: bae,
      stroke: "currentColor",
      strokeWidth: H0n
    }), SM("path", {
      d: "M4.25 6.75L5.75 8.25L8.75 4.75",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: H0n
    })]
  }), t[0] = e) : e = t[0], e;
}
function j_S(t) {
  const e = lGe(4),
    {
      expanded: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y ui-1bndym7 ui-wcsmn1 ui-1v7m9t8 ui-z4gly6 ui-tyu5a ui-w8ag78 ui-n0cd8s ui-10e4vud"
    },
    1: {
      className: "ui-1lliihq ui-2lah0s ui-1wd3ewq ui-ti2d7y ui-1bndym7 ui-wcsmn1 ui-1v7m9t8 ui-z4gly6 ui-tyu5a ui-w8ag78 ui-n0cd8s ui-10e4vud ui-1iffjtl"
    }
  }, e[0] = i) : i = e[0];
  const r = i[!!n << 0];
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = SM("path", {
    d: "M6 4.5L10 8L6 11.5",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "1.25"
  }), e[1] = s) : s = e[1];
  let o;
  return e[2] !== r ? (o = SM("svg", {
    "aria-hidden": "true",
    height: "16",
    viewBox: "0 0 16 16",
    width: "16",
    ...r,
    children: s
  }), e[2] = r, e[3] = o) : o = e[3], o;
}
function $_S(t) {
  const e = lGe(5),
    {
      summary: n,
      showChevron: i,
      expanded: r
    } = t;
  if (i) {
    let o;
    return e[0] !== r ? (o = SM(j_S, {
      expanded: r
    }), e[0] = r, e[1] = o) : o = e[1], o;
  }
  if (n.allCompleted) {
    let o;
    return e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = SM(U_S, {}), e[2] = o) : o = e[2], o;
  }
  let s;
  return e[3] !== n.progress ? (s = SM(B_S, {
    progress: n.progress
  }), e[3] = n.progress, e[4] = s) : s = e[4], s;
}
function H_S(t) {
  const e = lGe(9),
    {
      todo: n
    } = t;
  let i;
  e[0] !== n.status ? (i = SM("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od ui-lup9mm",
    children: SM(F_S, {
      status: n.status
    })
  }), e[0] = n.status, e[1] = i) : i = e[1];
  let r;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x"
    },
    1: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x ui-byyjgo ui-5lhwog"
    }
  }, e[2] = r) : r = e[2];
  const s = r[(n.status === "completed") << 0];
  let o;
  e[3] !== s || e[4] !== n.content ? (o = SM("span", {
    ...s,
    children: n.content
  }), e[3] = s, e[4] = n.content, e[5] = o) : o = e[5];
  let a;
  return e[6] !== i || e[7] !== o ? (a = R_e("li", {
    "data-agent-transcript-human-todo-tray-item": "",
    className: "ui-78zum5 ui-1cy8zhl ui-17d4w8g",
    children: [i, o]
  }), e[6] = i, e[7] = o, e[8] = a) : a = e[8], a;
}
function W_S(t) {
  const e = lGe(5),
    {
      summary: n
    } = t;
  let i, r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = SM("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od ui-lup9mm ui-1wd3ewq ui-if65rj ui-o5v014 ui-ti2d7y",
    children: "+"
  }), r = {
    0: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x"
    },
    1: {
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-1wd3ewq ui-sdc18k ui-1d3mw78 ui-j0a0fe ui-1hx0egp ui-1ed109x ui-byyjgo ui-5lhwog"
    }
  }, e[0] = i, e[1] = r) : (i = e[0], r = e[1]);
  const s = r[!!n.allCompleted << 0];
  let o;
  return e[2] !== n.remainingCount || e[3] !== s ? (o = R_e("li", {
    "data-agent-transcript-human-todo-tray-item": "",
    className: "ui-78zum5 ui-1cy8zhl ui-17d4w8g",
    children: [i, R_e("span", {
      ...s,
      children: [n.remainingCount, " more"]
    })]
  }), e[2] = n.remainingCount, e[3] = s, e[4] = o) : o = e[4], o;
}
function G_S(t) {
  const e = lGe(15),
    {
      id: n,
      revealRef: i,
      motion: r,
      filled: s,
      summary: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-rvj5dj ui-1tu4anv"
    },
    2: {
      className: "ui-rvj5dj ui-1tu4anv ui-6pf86u ui-2564zg ui-1u6ievf ui-9p7jju ui-1aquc0h"
    },
    1: {
      className: "ui-rvj5dj ui-ykr0s4 ui-2564zg ui-1u6ievf ui-ihq33y ui-ibt37v ui-1aquc0h"
    },
    3: {
      className: "ui-rvj5dj ui-ykr0s4 ui-2564zg ui-1u6ievf ui-ihq33y ui-ibt37v ui-1aquc0h"
    }
  }, e[0] = a) : a = e[0];
  const l = a[(r === "opening") << 1 | (r === "closing") << 0];
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4"
    },
    4: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2"
    },
    2: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-6pf86u ui-2564zg ui-1u6ievf ui-xq9m5j ui-1aquc0h"
    },
    6: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-6pf86u ui-2564zg ui-1u6ievf ui-xq9m5j ui-1aquc0h"
    },
    1: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    5: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    3: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1a8lsjc ui-1uhho1l ui-3ct3a4 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    },
    7: {
      className: "ui-78zum5 ui-dt5ytf ui-883omv ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-493x5y ui-1xpa7k ui-1uhho1l ui-3ct3a4 ui-wib8y2 ui-ykr0s4 ui-2564zg ui-1u6ievf ui-1i2239r ui-1aquc0h"
    }
  }, e[1] = c) : c = e[1];
  const u = c[!!s << 2 | (r === "opening") << 1 | (r === "closing") << 0];
  let d;
  e[2] !== o.displayTodos ? (d = o.displayTodos.map(q_S), e[2] = o.displayTodos, e[3] = d) : d = e[3];
  let h;
  e[4] !== o ? (h = o.remainingCount > 0 && SM(W_S, {
    summary: o
  }), e[4] = o, e[5] = h) : h = e[5];
  let p;
  e[6] !== u || e[7] !== d || e[8] !== h ? (p = SM("div", {
    className: "ui-2lwn1j ui-6ikm8r ui-10wlt62",
    children: R_e("ul", {
      ...u,
      children: [d, h]
    })
  }), e[6] = u, e[7] = d, e[8] = h, e[9] = p) : p = e[9];
  let f;
  return e[10] !== n || e[11] !== i || e[12] !== l || e[13] !== p ? (f = SM("div", {
    ref: i,
    id: n,
    ...l,
    children: p
  }), e[10] = n, e[11] = i, e[12] = l, e[13] = p, e[14] = f) : f = e[14], f;
}
function q_S(t) {
  return SM(H_S, {
    todo: t
  }, t.id);
}
function z_S(t) {
  return t.inProgressTodo !== void 0 ? t.inProgressTodo.content : t.completedCount > 0 ? `${t.completedCount} of ${t.totalCount} To-dos Completed` : `${t.totalCount} To-dos`;
}