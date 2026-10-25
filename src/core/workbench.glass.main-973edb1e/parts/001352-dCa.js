function dCa(t) {
  return t === "compact-ungrouped" || t === "compact-grouped" || t === "compact-all-grouped";
}
function hCa(t) {
  return t !== "detailed";
}
function xvi(t) {
  return t === "compact-grouped" || t === "compact-all-grouped";
}
function pCa(t) {
  return xvi(t);
}
function Srp(t) {
  return t === "compact-all-grouped";
}
function krp(t) {
  return t === "compact-all-grouped";
}
var b0t,
  aHt = L({
    "conversation-density.js"() {
      "use strict";

      E(), b0t = "compact-all-grouped";
    }
  });
import { jsx as W7r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wrp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as yoS, useContext as SoS } from "./react-runtime/react/esm-index-production.js";
function lHt(t) {
  const e = wrp(57),
    {
      workspaceRoot: n,
      lineTokenizer: i,
      copyToClipboard: r,
      onFileClick: s,
      onFileReferenceContextMenu: o,
      onUrlContextMenu: a,
      onTableContextMenu: l,
      onLinkTargetContextMenu: c,
      onUrlClick: u,
      onSubscriptionEventOpen: d,
      onCitationClick: h,
      stopShellCommand: p,
      getTurnActions: f,
      renderEndOfTurnSummary: g,
      renderHumanRow: _,
      renderMarkdownLinkContent: b,
      richLinkPresentationProvider: y,
      mcpServerIconStore: S,
      resolveMcpToolTitle: k,
      resolveMcpToolDisplay: w,
      isInternalMcpServer: T,
      onLinkClick: I,
      onLinkIntent: A,
      codeBlockWordWrap: P,
      assistantMarkdownPlugins: M,
      stableDiffGroupKeys: N,
      projectAgentToolRows: O,
      assistantMarkdownComponents: U,
      preprocessAssistantMarkdown: j,
      onPromptButtonSubmit: $,
      renderAssistantCodeBlock: H,
      assistantInlineCode: W,
      onOpenPlan: z,
      onBeforeTranscriptDisclosureChange: K,
      onWorkGroupOpen: G,
      loadActivityGroupFileChangeSummary: Y,
      onNotificationNavigate: Q,
      renderNotificationLine: X,
      onOpenSubagent: ee,
      userMessageActions: te,
      conversationDensity: ie,
      messageLayout: re,
      renderToolCallCard: se,
      renderToolCallExtras: oe,
      resolveGenerateImageFileUrl: le,
      children: ce
    } = t;
  let ae;
  e[0] !== ie ? (ae = Ivi(ie), e[0] = ie, e[1] = ae) : ae = e[1];
  const de = ae,
    ue = re ?? "default";
  let pe;
  e[2] !== I ? (pe = (Te, Ce) => !I || Te.startsWith("#") ? !1 : (I(Te, Ce), !0), e[2] = I, e[3] = pe) : pe = e[3];
  const me = pe;
  let fe;
  e[4] !== W || e[5] !== U || e[6] !== M || e[7] !== P || e[8] !== r || e[9] !== f || e[10] !== T || e[11] !== i || e[12] !== Y || e[13] !== S || e[14] !== de || e[15] !== ue || e[16] !== K || e[17] !== h || e[18] !== s || e[19] !== o || e[20] !== A || e[21] !== c || e[22] !== Q || e[23] !== z || e[24] !== ee || e[25] !== $ || e[26] !== d || e[27] !== l || e[28] !== u || e[29] !== a || e[30] !== G || e[31] !== j || e[32] !== O || e[33] !== H || e[34] !== g || e[35] !== _ || e[36] !== X || e[37] !== se || e[38] !== oe || e[39] !== le || e[40] !== w || e[41] !== k || e[42] !== y || e[43] !== N || e[44] !== p || e[45] !== te || e[46] !== n ? (fe = {
    workspaceRoot: n,
    lineTokenizer: i,
    copyToClipboard: r,
    onFileClick: s,
    onFileReferenceContextMenu: o,
    onUrlContextMenu: a,
    onTableContextMenu: l,
    onLinkTargetContextMenu: c,
    onUrlClick: u,
    onSubscriptionEventOpen: d,
    onCitationClick: h,
    stopShellCommand: p,
    getTurnActions: f,
    renderEndOfTurnSummary: g,
    renderHumanRow: _,
    richLinkPresentationProvider: y,
    mcpServerIconStore: S,
    resolveMcpToolTitle: k,
    resolveMcpToolDisplay: w,
    isInternalMcpServer: T,
    onLinkIntent: A,
    codeBlockWordWrap: P,
    assistantMarkdownPlugins: M,
    stableDiffGroupKeys: N,
    projectAgentToolRows: O,
    assistantMarkdownComponents: U,
    preprocessAssistantMarkdown: j,
    onPromptButtonSubmit: $,
    renderAssistantCodeBlock: H,
    assistantInlineCode: W,
    onOpenPlan: z,
    onBeforeTranscriptDisclosureChange: K,
    onWorkGroupOpen: G,
    loadActivityGroupFileChangeSummary: Y,
    onNotificationNavigate: Q,
    renderNotificationLine: X,
    onOpenSubagent: ee,
    userMessageActions: te,
    conversationDensity: de,
    messageLayout: ue,
    renderToolCallCard: se,
    renderToolCallExtras: oe,
    resolveGenerateImageFileUrl: le
  }, e[4] = W, e[5] = U, e[6] = M, e[7] = P, e[8] = r, e[9] = f, e[10] = T, e[11] = i, e[12] = Y, e[13] = S, e[14] = de, e[15] = ue, e[16] = K, e[17] = h, e[18] = s, e[19] = o, e[20] = A, e[21] = c, e[22] = Q, e[23] = z, e[24] = ee, e[25] = $, e[26] = d, e[27] = l, e[28] = u, e[29] = a, e[30] = G, e[31] = j, e[32] = O, e[33] = H, e[34] = g, e[35] = _, e[36] = X, e[37] = se, e[38] = oe, e[39] = le, e[40] = w, e[41] = k, e[42] = y, e[43] = N, e[44] = p, e[45] = te, e[46] = n, e[47] = fe) : fe = e[47];
  const be = fe,
    ge = I ? me : void 0;
  let _e;
  e[48] !== ce || e[49] !== be ? (_e = W7r(G7r.Provider, {
    value: be,
    children: ce
  }), e[48] = ce, e[49] = be, e[50] = _e) : _e = e[50];
  let Ee;
  e[51] !== b || e[52] !== _e ? (Ee = W7r(frt, {
    renderLinkContent: b,
    children: _e
  }), e[51] = b, e[52] = _e, e[53] = Ee) : Ee = e[53];
  let ye;
  return e[54] !== ge || e[55] !== Ee ? (ye = W7r(_H1, {
    navigate: ge,
    children: Ee
  }), e[54] = ge, e[55] = Ee, e[56] = ye) : ye = e[56], ye;
}
function VI() {
  return SoS(G7r);
}
function e0n(t) {
  const e = wrp(9),
    {
      codeBlockWordWrap: n,
      onBeforeTranscriptDisclosureChange: i,
      onFileReferenceContextMenu: r,
      onLinkTargetContextMenu: s,
      children: o
    } = t,
    a = VI(),
    l = n ?? a.codeBlockWordWrap,
    c = i ?? a.onBeforeTranscriptDisclosureChange,
    u = r ?? a.onFileReferenceContextMenu,
    d = s ?? a.onLinkTargetContextMenu;
  let h;
  e[0] !== a || e[1] !== l || e[2] !== c || e[3] !== u || e[4] !== d ? (h = {
    ...a,
    codeBlockWordWrap: l,
    onBeforeTranscriptDisclosureChange: c,
    onFileReferenceContextMenu: u,
    onLinkTargetContextMenu: d
  }, e[0] = a, e[1] = l, e[2] = c, e[3] = u, e[4] = d, e[5] = h) : h = e[5];
  const p = h;
  let f;
  return e[6] !== o || e[7] !== p ? (f = W7r(G7r.Provider, {
    value: p,
    children: o
  }), e[6] = o, e[7] = p, e[8] = f) : f = e[8], f;
}
var G7r,
  yO = L({
    "AgentConversationContext.js"() {
      "use strict";

      E(), n4r(), Sfi(), aHt(), G7r = yoS({
        conversationDensity: b0t,
        messageLayout: "default"
      });
    }
  });
import { c as koS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as woS, useRef as CoS } from "./react-runtime/react/esm-index-production.js";
function $he(t) {
  const e = koS(5),
    {
      onBeforeTranscriptDisclosureChange: n
    } = VI(),
    i = jo(n),
    [r, s] = woS(t),
    o = CoS(t);
  let a;
  e[0] !== i ? (a = u => {
    const d = o.current,
      h = typeof u == "function" ? u(d) : u;
    h !== d && (i.current?.(), o.current = h, s(h));
  }, e[0] = i, e[1] = a) : a = e[1];
  const l = a;
  let c;
  return e[2] !== l || e[3] !== r ? (c = [r, l], e[2] = l, e[3] = r, e[4] = c) : c = e[4], c;
}
var w2e = L({
  "use-disclosure-state.js"() {
    "use strict";

    E(), Goe(), yO();
  }
});
import * as Crp from "./react-runtime/react/esm-index-production.js";
function ToS(t) {
  const {
      open: e,
      defaultOpen: n = !1,
      onOpenChange: i,
      disabled: r
    } = t,
    [s, o] = fne({
      controlled: e,
      default: n,
      name: "Collapsible",
      state: "open"
    }),
    {
      mounted: a,
      setMounted: l,
      transitionStatus: c
    } = VRe(s, !0, !0),
    u = pR(),
    [d, h] = Crp.useState(),
    p = d === null ? void 0 : d ?? u,
    f = Uc(g => {
      const _ = !s,
        b = fp(qRe, g.nativeEvent);
      i(_, b), !b.isCanceled && o(_);
    });
  return Crp.useMemo(() => ({
    defaultPanelId: u,
    disabled: r,
    handleTrigger: f,
    mounted: a,
    open: s,
    panelId: p,
    setMounted: l,
    setOpen: o,
    setPanelIdState: h,
    transitionStatus: c
  }), [u, r, f, a, s, p, l, o, h, c]);
}
var EoS = L({
  "useCollapsibleRoot.js"() {
    E(), r_e(), L1(), b2(), WS(), KRe(), Kb();
  }
});
import * as Trp from "./react-runtime/react/esm-index-production.js";
function Erp() {
  const t = Trp.useContext(q7r);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>." : N1(15));
  return t;
}
var q7r,
  mCa = L({
    "CollapsibleRootContext.js"() {
      E(), Mk(), q7r = Trp.createContext(void 0), process.env.NODE_ENV !== "production" && (q7r.displayName = "CollapsibleRootContext");
    }
  }),
  Irp,
  xrp,
  Arp,
  Rrp = L({
    "CollapsiblePanelDataAttributes.js"() {
      E(), baa(), Irp = "data-open", xrp = "data-closed", Arp = J3r;
    }
  }),
  Prp,
  IoS = L({
    "CollapsibleTriggerDataAttributes.js"() {
      E(), Prp = "data-panel-open";
    }
  }),
  Mrp,
  Drp,
  Nrp,
  Lrp,
  Orp = L({
    "collapsibleOpenStateMapping.js"() {
      E(), Rrp(), IoS(), Mrp = {
        [Irp]: ""
      }, Drp = {
        [xrp]: ""
      }, Nrp = {
        open(t) {
          return t ? {
            [Prp]: ""
          } : null;
        }
      }, Lrp = {
        open(t) {
          return t ? Mrp : Drp;
        }
      };
    }
  }),
  fCa,
  Frp = L({
    "stateAttributesMapping.js"() {
      E(), Orp(), Noe(), fCa = {
        ...Lrp,
        ...mne
      };
    }
  });
import * as gCa from "./react-runtime/react/esm-index-production.js";
import { jsx as xoS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vCa,
  AoS = L({
    "CollapsibleRoot.js"() {
      E(), L1(), Nm(), EoS(), mCa(), Frp(), vCa = gCa.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            defaultOpen: s = !1,
            disabled: o = !1,
            onOpenChange: a,
            open: l,
            style: c,
            ...u
          } = e,
          d = Uc(a),
          h = ToS({
            open: l,
            defaultOpen: s,
            onOpenChange: d,
            disabled: o
          }),
          p = gCa.useMemo(() => ({
            open: h.open,
            disabled: h.disabled,
            transitionStatus: h.transitionStatus
          }), [h.open, h.disabled, h.transitionStatus]),
          f = gCa.useMemo(() => ({
            ...h,
            onOpenChange: d,
            state: p
          }), [h, d, p]),
          g = Dm("div", e, {
            state: p,
            ref: n,
            props: u,
            stateAttributesMapping: fCa
          });
        return xoS(q7r.Provider, {
          value: f,
          children: g
        });
      }), process.env.NODE_ENV !== "production" && (vCa.displayName = "CollapsibleRoot");
    }
  });
import * as RoS from "./react-runtime/react/esm-index-production.js";
var Brp,
  z7r,
  PoS = L({
    "CollapsibleTrigger.js"() {
      E(), Orp(), Noe(), Nm(), mCa(), Lz(), Brp = {
        ...Nrp,
        ...mne
      }, z7r = RoS.forwardRef(function (e, n) {
        const {
            panelId: i,
            open: r,
            handleTrigger: s,
            state: o,
            disabled: a
          } = Erp(),
          {
            className: l,
            disabled: c = a,
            render: u,
            nativeButton: d = !0,
            style: h,
            ...p
          } = e,
          {
            getButtonProps: f,
            buttonRef: g
          } = Nz({
            disabled: c,
            focusableWhenDisabled: !0,
            native: d
          });
        return Dm("button", e, {
          state: o,
          ref: [n, g],
          props: [{
            "aria-controls": r ? i : void 0,
            "aria-expanded": r,
            onClick: s
          }, p, f],
          stateAttributesMapping: Brp
        });
      }), process.env.NODE_ENV !== "production" && (z7r.displayName = "CollapsibleTrigger");
    }
  });
import * as C2e from "./react-runtime/react/esm-index-production.js";
function MoS(t) {
  const {
      externalRef: e,
      hiddenUntilFound: n,
      id: i,
      keepMounted: r,
      mounted: s,
      onOpenChange: o,
      open: a,
      setMounted: l,
      setOpen: c,
      transitionStatus: u
    } = t,
    d = C2e.useRef(null),
    h = C2e.useRef(null),
    [p, f] = C2e.useState(n0n),
    g = C2e.useRef(n0n),
    _ = C2e.useRef(!1),
    b = C2e.useRef(a),
    y = C2e.useRef(!1),
    [S, k] = C2e.useState(!1),
    w = C2e.useRef(null),
    T = Ioe(e, d),
    I = j6(a),
    A = mhi(d),
    P = !a && !s,
    M = S ? "idle" : u,
    N = a && (b.current || y.current),
    O = !a && s && h.current === "css-animation" && p.height === void 0 && p.width === void 0 ? g.current : p,
    U = n && P && h.current !== "css-animation",
    j = Uc((K, G = !0) => {
      G && (g.current = K), f(K);
    }),
    $ = Uc(() => {
      w.current?.(), w.current = null;
    }),
    H = Uc(K => {
      $(), w.current = () => {
        w.current = null, K();
      };
    }),
    W = Uc(() => {
      a && s && h.current === "css-animation" && (y.current = !0);
    });
  Ru(() => {
    !S || u === "starting" || k(!1);
  }, [S, u]), C2e.useEffect(() => () => {
    W(), $();
  }, [W, $]), Ru(() => {
    const K = d.current;
    if (!K) return;
    !a && w.current && $();
    const G = DoS(K, N);
    if (h.current = G, a && u === "idle" && b.current && G === "css-animation") {
      g.current = t0n(K);
      return;
    }
    if (a && u === "starting") {
      const X = _.current;
      if (_.current = !1, G === "none") {
        j(t0n(K)), k(!0);
        return;
      }
      if (G === "css-transition") {
        const ie = NoS(K);
        if (j(t0n(K)), !X) return ie;
        const re = V7r(K, "transition-duration", "0s");
        return H(re), k(!0), ie;
      }
      j(t0n(K));
      const ee = V7r(K, "animation-name", "none");
      if (!X) {
        ee();
        return;
      }
      const te = V7r(K, "animation-duration", "0s");
      ee(), H(te), k(!0);
      return;
    }
    if (!a && s && (u === "idle" || u === "starting")) {
      if (b.current = !1, y.current = !1, G === "none") {
        j(n0n, !1), l(!1);
        return;
      }
      j(t0n(K));
      return;
    }
    if (u !== "ending") return;
    if (G === "none") {
      l(!1);
      return;
    }
    const Y = t0n(K);
    if (!(Y.height > 0 || Y.width > 0)) {
      l(!1);
      return;
    }
    j(Y), G === "css-animation" && V7r(K, "animation-name", "none")();
  }, [s, a, $, j, l, H, N, u]), OZ({
    enabled: a && s && M === "idle",
    open: !0,
    ref: d,
    onComplete() {
      a && j(n0n, !1);
    }
  }), C2e.useEffect(() => {
    if (a || !s || M !== "ending" || !d.current) return;
    const G = new AbortController();
    let Y = -1;
    function Q() {
      I.current || (l(!1), j(n0n, !1));
    }
    return Y = o_e.request(() => {
      A(Q, G.signal);
    }), () => {
      o_e.cancel(Y), G.abort();
    };
  }, [I, s, a, M, A, j, l]), Ru(() => {
    const K = d.current;
    !K || !n || !P || K.setAttribute("hidden", "until-found");
  }, [P, n]), C2e.useEffect(function () {
    const G = d.current;
    if (!G) return;
    function Y(Q) {
      const X = fp(ZN, Q);
      o(!0, X), !X.isCanceled && (_.current = !0, c(!0));
    }
    return Z0(G, "beforematch", Y);
  }, [o, c]);
  const z = r || n || s || a;
  return {
    height: O.height,
    props: {
      ...(U ? {
        [Arp]: ""
      } : void 0),
      hidden: P,
      id: i
    },
    ref: T,
    shouldPreventOpenAnimation: N,
    shouldRender: z,
    transitionStatus: M,
    width: O.width
  };
}
function t0n(t) {
  return {
    height: t.scrollHeight,
    width: t.scrollWidth
  };
}
function DoS(t, e) {
  const n = _P(t).getComputedStyle(t),
    i = (n.animationName.split(",").map(s => s.trim()).some(s => s !== "" && s !== "none") || e) && Urp(n.animationDuration),
    r = Urp(n.transitionDuration);
  return i && r ? (process.env.NODE_ENV !== "production" && Q8t("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used."), "css-transition") : r ? "css-transition" : i ? "css-animation" : "none";
}
function Urp(t) {
  return t.split(",").map(e => e.trim()).some(e => e !== "" && Number.parseFloat(e) > 0);
}
function V7r(t, e, n) {
  const i = t.style.getPropertyValue(e),
    r = t.style.getPropertyPriority(e);
  return t.style.setProperty(e, n), () => {
    if (i === "") {
      t.style.removeProperty(e);
      return;
    }
    t.style.setProperty(e, i, r);
  };
}
function NoS(t) {
  const e = {
    "justify-content": t.style.justifyContent,
    "align-items": t.style.alignItems,
    "align-content": t.style.alignContent,
    "justify-items": t.style.justifyItems
  };
  Object.keys(e).forEach(r => {
    t.style.setProperty(r, "initial", "important");
  });
  function n() {
    Object.entries(e).forEach(([r, s]) => {
      if (s === "") {
        t.style.removeProperty(r);
        return;
      }
      t.style.setProperty(r, s);
    });
  }
  const i = o_e.request(n);
  return () => {
    o_e.cancel(i), n();
  };
}
var n0n,
  LoS = L({
    "useCollapsiblePanel.js"() {
      E(), s_e(), Kv(), e_e(), tWe(), L1(), e5e(), hyn(), WS(), FZ(), ghi(), Rrp(), Kb(), tC(), n0n = {
        height: void 0,
        width: void 0
      };
    }
  }),
  jrp,
  $rp,
  OoS = L({
    "CollapsiblePanelCssVars.js"() {
      E(), jrp = "--collapsible-panel-height", $rp = "--collapsible-panel-width";
    }
  });
import * as Hrp from "./react-runtime/react/esm-index-production.js";
var _Ca,
  FoS = L({
    "CollapsiblePanel.js"() {
      E(), Kv(), hyn(), $fh(), Nm(), mCa(), Frp(), LoS(), OoS(), _Ca = Hrp.forwardRef(function (e, n) {
        const {
          className: i,
          hiddenUntilFound: r,
          keepMounted: s,
          render: o,
          id: a,
          style: l,
          ...c
        } = e;
        process.env.NODE_ENV !== "production" && Hrp.useEffect(() => {
          r && s === !1 && Q8t("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
        }, [r, s]);
        const {
            defaultPanelId: u,
            mounted: d,
            onOpenChange: h,
            open: p,
            setMounted: f,
            setPanelIdState: g,
            setOpen: _,
            state: b,
            transitionStatus: y
          } = Erp(),
          S = r ?? !1,
          k = s ?? !1,
          w = a || void 0,
          T = w ?? u;
        Ru(() => (g(W => w ?? (W === null ? void 0 : W)), () => {
          g(W => W === w ? null : W);
        }), [w, g]);
        const {
            height: I,
            props: A,
            ref: P,
            shouldPreventOpenAnimation: M,
            shouldRender: N,
            transitionStatus: O,
            width: U
          } = MoS({
            externalRef: n,
            hiddenUntilFound: S,
            id: T,
            keepMounted: k,
            mounted: d,
            onOpenChange: h,
            open: p,
            setMounted: f,
            setOpen: _,
            transitionStatus: y
          }),
          j = {
            ...b,
            transitionStatus: O
          },
          $ = jfh(l, j),
          H = Dm("div", {
            ...e,
            style: void 0
          }, {
            state: j,
            ref: P,
            props: [A, {
              style: {
                [jrp]: I === void 0 ? "auto" : `${I}px`,
                [$rp]: U === void 0 ? "auto" : `${U}px`
              }
            }, c, $ ? {
              style: $
            } : void 0, M ? {
              style: {
                animationName: "none"
              }
            } : void 0],
            stateAttributesMapping: fCa
          });
        return N ? H : null;
      }), process.env.NODE_ENV !== "production" && (_Ca.displayName = "CollapsiblePanel");
    }
  });
import { jsx as BoS, jsxs as UoS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as joS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $oS(t) {
  return [K7r.root, X7r[t]];
}
function HoS(t) {
  return [K7r.root, bCa.root, X7r[t], Y7r.area];
}
function WoS(t) {
  return [Y7r.text, t && Y7r.oddEpoch];
}
function tGe(t) {
  const e = joS(14),
    {
      children: n,
      color: i,
      truncation: r
    } = t,
    o = (r === void 0 ? "none" : r) === "ellipsis";
  let a;
  e[0] !== i || e[1] !== o ? (a = yn(Wrp.root, K7r.root, bCa.root, X7r[i], o ? Grp.root : null), e[0] = i, e[1] = o, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-ggjnk3 ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1m1drc7 ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us"
    },
    1: {
      className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-a55v55 ui-u96u03 ui-1s85apg ui-9z5f4a ui-kio4u3 ui-101abm8 ui-ryxfnj ui-js5rrx ui-1heor9g ui-g7jpbn ui-1j33zt9 ui-rae60k ui-c8icb0 ui-1cpjm7i ui-1hmns74 ui-b0dqd5 ui-hq5o37 ui-1wlytlt ui-x3kj9s ui-kk1bqk ui-1s928wv ui-1j6awrg ui-1xrz1ek ui-17cx49 ui-1egbspo ui-2p1ol6 ui-1gj4gpv ui-1da8gxw ui-2q1x1w ui-1i83b49 ui-1ff24d5 ui-mlyeqh ui-16u0jxe ui-13ee8us ui-15bjb6t ui-lyipyv ui-jlip5 ui-y0hyqw ui-1n3af7d"
    }
  }, e[3] = c) : c = e[3];
  const u = c[!!o << 0],
    d = o ? "ellipsis" : void 0;
  let h;
  e[4] !== n || e[5] !== u.className || e[6] !== u.style ? (h = BoS("span", {
    inert: !0,
    "aria-hidden": !0,
    className: u.className,
    "data-text-shimmer-clone": "",
    style: u.style,
    children: n
  }), e[4] = n, e[5] = u.className, e[6] = u.style, e[7] = h) : h = e[7];
  let p;
  return e[8] !== n || e[9] !== l.className || e[10] !== l.style || e[11] !== d || e[12] !== h ? (p = UoS("span", {
    className: l.className,
    "data-truncation": d,
    style: l.style,
    children: [n, h]
  }), e[8] = n, e[9] = l.className, e[10] = l.style, e[11] = d, e[12] = h, e[13] = p) : p = e[13], p;
}
var Wrp,
  Grp,
  K7r,
  bCa,
  Y7r,
  X7r,
  Hrt = L({
    "TextShimmerContent.js"() {
      "use strict";

      E(), Za(), Wrp = {
        root: {
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        }
      }, Grp = {
        root: {
          k1xSpc: "ui-1lliihq",
          kXHlph: "ui-101abm8",
          kORKVm: "ui-ryxfnj",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          $$css: !0
        }
      }, K7r = {
        root: {
          kKwaWg: "ui-c079w9 ui-phioz4",
          kgSjnq: "ui-akli9p",
          kHypHr: "ui-1ta4xzc ui-15mlgz9",
          kBahZS: "ui-1t23j8t ui-nqxwjk",
          kUisrP: "ui-g7jpbn ui-1xgngqn",
          kKVMdj: "ui-1dtn8og ui-1aquc0h",
          k44tkh: "ui-1q3qbx4",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        }
      }, bCa = {
        root: {
          kKwaWg: "ui-c079w9 ui-qrh07t ui-phioz4",
          kKVMdj: "ui-1dtn8og ui-xid7pc ui-1aquc0h",
          $$css: !0
        }
      }, Y7r = {
        area: {
          kVAEAm: "ui-1n2onr6",
          kXHlph: "ui-101abm8",
          kORKVm: "ui-1s73dr8",
          $$css: !0
        },
        text: {
          kX1K2I: "ui-w4ya9i ui-1xd56li ui-1t5kwm9",
          k2iyWx: "ui-rae60k",
          kgeoSG: "ui-1cpjm7i",
          kP1sEF: "ui-15ozc13 ui-1553cff ui-1s17teg",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-y0hyqw",
          kLBHJ3: "ui-b0dqd5",
          k5Ofw7: "ui-1ts0frc",
          k75S9Q: "ui-1wlytlt",
          kLkRvE: "ui-x3kj9s",
          km8f2m: "ui-kk1bqk",
          k5JduY: "ui-1s928wv",
          kc3QkE: "ui-1h1zc6f ui-18bqlqg ui-4vjd1i",
          kwXMNM: "ui-1j6awrg",
          k3foIR: "ui-1n3af7d",
          k8Iv0R: "ui-1o9jp3b",
          kH8cDV: "ui-17cx49",
          kkgrvl: "ui-1egbspo",
          kNctxI: "ui-2p1ol6",
          kIWj2l: "ui-1gj4gpv",
          kakxe6: "ui-1da8gxw",
          kloYau: "ui-2q1x1w",
          kWkaDd: "ui-1i83b49",
          kFguJn: "ui-14c3qrl",
          kh3gPk: "ui-mlyeqh",
          kYqdJW: "ui-16u0jxe",
          kVUETb: "ui-13ee8us",
          $$css: !0
        },
        oddEpoch: {
          kFguJn: "ui-1394unp",
          $$css: !0
        }
      }, X7r = {
        inherit: {
          "--ui-text-shimmer-base": "ui-1ptom83",
          "--ui-text-shimmer-highlight": "ui-rxqqkw",
          $$css: !0
        },
        primary: {
          kMwMTN: "ui-1wd3ewq",
          "--ui-text-shimmer-base": "ui-cf8467",
          "--ui-text-shimmer-highlight": "ui-17vhta",
          $$css: !0
        },
        secondary: {
          kMwMTN: "ui-19aaqeu",
          "--ui-text-shimmer-base": "ui-1dl6blw",
          "--ui-text-shimmer-highlight": "ui-17vhta",
          $$css: !0
        },
        tertiary: {
          kMwMTN: "ui-4b2ntj",
          "--ui-text-shimmer-base": "ui-3zfljf",
          "--ui-text-shimmer-highlight": "ui-1ph1pus",
          $$css: !0
        }
      };
    }
  });
import { jsx as hwe, jsxs as yCa, Fragment as GoS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qrp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qoS } from "./react-runtime/react/esm-index-production.js";
function zrp(t) {
  return t === "default" ? "secondary" : "tertiary";
}
function Vrp(t) {
  return t == null || typeof t == "boolean" || typeof t == "string" || typeof t == "number";
}
function Krp(t, e) {
  return e ? HoS(t) : $oS(t);
}
function zoS(t) {
  const e = qrp(22),
    {
      action: n,
      chevronRef: i,
      details: r,
      detailsRef: s,
      leadingIcon: o,
      loading: a,
      shimmerDetails: l,
      showChevron: c,
      tabularNums: u,
      textSweep: d,
      tone: h
    } = t;
  let p, f, g, _;
  if (e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l || e[7] !== c || e[8] !== u || e[9] !== d || e[10] !== h) {
    const y = a && d && WoS(n != null && !!r && l),
      S = yn(Q7r.base, (h === "muted" || h === "tertiary") && Q7r.muted, u && Q7r.tabularNums, a && !l && Krp(zrp(h), d), y),
      k = yn(Z7r.base, h === "muted" && Z7r.muted, u && Z7r.tabularNums, l && y),
      w = {
        className: "ui-2lah0s ui-fdlg0y ui-1urst0s ui-1lbmi28 ui-18tq7xr ui-g01cxk ui-bthccv ui-7p49u4 ui-1tty4wy ui-p33vsb ui-4f0zl0 ui-93pzih ui-1bt1wk1"
      };
    if (e[15] !== o) {
      const T = {
        className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s"
      };
      p = o != null && hwe("span", {
        className: pi("ui-collapsible-leading-icon", T.className),
        style: T.style,
        children: o
      }), e[15] = o, e[16] = p;
    } else p = e[16];
    f = n != null && hwe("span", {
      className: pi("ui-collapsible-action", S.className),
      style: S.style,
      children: n
    }), g = r && hwe("span", {
      ref: s,
      className: pi("ui-collapsible-details", k.className),
      style: k.style,
      children: r
    }), _ = c && hwe($t, {
      ref: i,
      name: "chevron-right",
      className: pi("ui-collapsible-chevron", w.className),
      style: w.style,
      size: "sm"
    }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g, e[14] = _;
  } else p = e[11], f = e[12], g = e[13], _ = e[14];
  let b;
  return e[17] !== p || e[18] !== f || e[19] !== g || e[20] !== _ ? (b = yCa(GoS, {
    children: [p, f, g, _]
  }), e[17] = p, e[18] = f, e[19] = g, e[20] = _, e[21] = b) : b = e[21], b;
}
function ZY(t) {
  const e = qrp(80);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I;
  e[0] !== t ? ({
    action: n,
    details: l,
    onDetailsClick: f,
    detailsButtonStyle: c,
    headerStyle: h,
    leadingIcon: p,
    disabled: y,
    expandable: S,
    loading: k,
    shimmerDetails: w,
    tabularNums: T,
    tone: I,
    children: r,
    headerRef: d,
    detailsRef: u,
    chevronRef: i,
    className: s,
    contentClassName: o,
    open: _,
    defaultOpen: a,
    onOpenChange: g,
    ...b
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22]);
  const A = y === void 0 ? !1 : y,
    P = S === void 0 ? !0 : S,
    M = k === void 0 ? !1 : k,
    N = w === void 0 ? !0 : w,
    O = T === void 0 ? !1 : T,
    U = I === void 0 ? "default" : I,
    j = f !== void 0,
    $ = P && j,
    H = _ !== void 0;
  let W;
  e[23] !== a ? (W = () => a ?? !1, e[23] = a, e[24] = W) : W = e[24];
  const [z, K] = qoS(W),
    G = H ? !!_ : z;
  let Y;
  e[25] !== H || e[26] !== g ? (Y = (re, se) => {
    H || K(re), g?.(re, se);
  }, e[25] = H, e[26] = g, e[27] = Y) : Y = e[27];
  const Q = Y;
  let X;
  e[28] !== l || e[29] !== c || e[30] !== A || e[31] !== j || e[32] !== M || e[33] !== f || e[34] !== N ? (X = j ? hwe("button", {
    type: "button",
    ...yn(Wrt.buttonReset, Wrt.detailsButton, M && N && Wrt.detailsButtonShimmer, c),
    disabled: A,
    onClick: re => {
      re.stopPropagation(), f(re);
    },
    children: l
  }) : l, e[28] = l, e[29] = c, e[30] = A, e[31] = j, e[32] = M, e[33] = f, e[34] = N, e[35] = X) : X = e[35];
  const ee = X,
    te = P && r != null && typeof r != "boolean";
  let ie;
  if (e[36] !== n || e[37] !== Q || e[38] !== i || e[39] !== r || e[40] !== s || e[41] !== o || e[42] !== a || e[43] !== l || e[44] !== u || e[45] !== A || e[46] !== P || e[47] !== te || e[48] !== j || e[49] !== ee || e[50] !== d || e[51] !== h || e[52] !== $ || e[53] !== p || e[54] !== M || e[55] !== g || e[56] !== G || e[57] !== _ || e[58] !== b || e[59] !== N || e[60] !== O || e[61] !== U) {
    const re = Vrp(n) && (!N || Vrp(l)),
      se = {
        className: "ui-78zum5 ui-dt5ytf"
      },
      oe = yn(Wrt.base, P && !j ? Wrt.buttonReset : Wrt.presentational, P && !A && Wrt.clickable, A && Wrt.disabled, M && N && Krp(zrp(U), re), Yrp, h);
    let le;
    e[63] === Symbol.for("react.memo_cache_sentinel") ? (le = {
      0: {
        className: "ui-jbqb8w ui-c342km ui-ng3xce ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-jb2p0i ui-1pd3egz ui-1heor9g ui-1yc453h ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui--default-marker"
      },
      1: {
        className: "ui-jbqb8w ui-c342km ui-ng3xce ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-jb2p0i ui-1pd3egz ui-1heor9g ui-1yc453h ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-1ypdohk ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui--default-marker"
      }
    }, e[63] = le) : le = e[63];
    const ce = le[!A << 0],
      ae = {
        className: "ui-2lah0s ui-fdlg0y ui-1urst0s ui-1lbmi28 ui-18tq7xr ui-g01cxk ui-bthccv ui-7p49u4 ui-1tty4wy ui-p33vsb ui-4f0zl0 ui-93pzih ui-1bt1wk1"
      },
      de = {
        className: "ui-1lliihq ui-1kd3hbs ui-uan8c8 ui-1fe7yth ui-12wejat ui-6ikm8r ui-10wlt62 ui-pv8u57 ui-ua3uq3 ui-4wkmsb ui-g3p6pi ui-ptf4uz"
      };
    let ue;
    e[64] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
      className: "ui-6ikm8r ui-10wlt62 ui-2lwn1j"
    }, e[64] = ue) : ue = e[64];
    const pe = ue,
      me = {
        className: "ui-78zum5 ui-dt5ytf ui-1y48gol ui-1vdilah ui-1hc1fzr ui-19991ni ui-4wkmsb ui-g3p6pi ui-1bt1wk1"
      },
      fe = pi("ui-collapsible-header", oe.className);
    let be;
    e[65] !== oe || e[66] !== fe ? (be = {
      "data-component": "collapsible-header",
      className: fe,
      style: oe.style
    }, e[65] = oe, e[66] = fe, e[67] = be) : be = e[67];
    const ge = be,
      _e = P && !j;
    let Ee;
    e[68] !== n || e[69] !== i || e[70] !== u || e[71] !== ee || e[72] !== p || e[73] !== M || e[74] !== N || e[75] !== _e || e[76] !== O || e[77] !== re || e[78] !== U ? (Ee = hwe(zoS, {
      action: n,
      chevronRef: i,
      details: ee,
      detailsRef: u,
      leadingIcon: p,
      loading: M,
      shimmerDetails: N,
      showChevron: _e,
      tabularNums: O,
      textSweep: re,
      tone: U
    }), e[68] = n, e[69] = i, e[70] = u, e[71] = ee, e[72] = p, e[73] = M, e[74] = N, e[75] = _e, e[76] = O, e[77] = re, e[78] = U, e[79] = Ee) : Ee = e[79];
    const ye = Ee;
    ie = yCa(vCa, {
      ...b,
      open: $ ? G : _,
      defaultOpen: $ ? void 0 : a,
      onOpenChange: $ ? Q : g,
      disabled: A,
      "data-expandable": P ? "" : void 0,
      "data-loading": M ? "" : void 0,
      "data-tone": U,
      className: pi("ui-collapsible", se.className, s),
      style: se.style,
      children: [$ ? yCa("div", {
        ...ge,
        ref: d,
        onClick: () => {
          A || Q(!G);
        },
        children: [ye, hwe(z7r, {
          "data-component": "collapsible-header",
          "aria-label": typeof l == "string" ? `Toggle ${l}` : "Toggle details",
          className: ce.className,
          style: ce.style,
          ...(te ? null : {
            "aria-controls": void 0
          }),
          onClick: Te => {
            A || Te.stopPropagation();
          },
          children: hwe($t, {
            ref: i,
            name: "chevron-right",
            className: pi("ui-collapsible-chevron", ae.className),
            style: ae.style,
            size: "sm"
          })
        })]
      }) : P ? hwe(z7r, {
        ...ge,
        ref: d,
        ...(te ? null : {
          "aria-controls": void 0
        }),
        onClick: Te => {
          A || Te.stopPropagation();
        },
        children: ye
      }) : hwe("div", {
        ...ge,
        ref: d,
        children: ye
      }), te && hwe(_Ca, {
        keepMounted: !0,
        className: pi("ui-collapsible-content-view", de.className),
        style: de.style,
        children: hwe("div", {
          className: pe.className,
          style: pe.style,
          children: hwe("div", {
            className: pi("ui-collapsible-content", me.className, o),
            style: me.style,
            children: r
          })
        })
      })]
    }), e[36] = n, e[37] = Q, e[38] = i, e[39] = r, e[40] = s, e[41] = o, e[42] = a, e[43] = l, e[44] = u, e[45] = A, e[46] = P, e[47] = te, e[48] = j, e[49] = ee, e[50] = d, e[51] = h, e[52] = $, e[53] = p, e[54] = M, e[55] = g, e[56] = G, e[57] = _, e[58] = b, e[59] = N, e[60] = O, e[61] = U, e[62] = ie;
  } else ie = e[62];
  return ie;
}