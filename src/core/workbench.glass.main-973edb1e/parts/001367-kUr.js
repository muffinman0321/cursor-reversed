function kUr(t) {
  const e = $dp(16),
    {
      screenshotDataUri: n,
      textContent: i,
      consoleOutput: r,
      logFilePath: s,
      onFileClick: o,
      onFileContextMenu: a
    } = t,
    [l, c] = Hdp(!1);
  let u;
  e[0] !== s || e[1] !== o || e[2] !== a ? (u = s && ywe("button", {
    type: "button",
    onClick: () => o?.(s),
    onContextMenu: a ? g => a(g, s) : void 0,
    ...{
      0: {
        className: "ui-78zum5 ui-167g77z ui-1vvogim ui-aope02 ui-59yu97 ui-1kogg8i ui-c342km ui-ng3xce ui-jb2p0i ui-1pd3egz ui-hwpfco ui-1bcdmom ui-l1v4ol ui-t0e3qv ui-dpxx8g"
      },
      1: {
        className: "ui-78zum5 ui-167g77z ui-1vvogim ui-aope02 ui-59yu97 ui-1kogg8i ui-c342km ui-ng3xce ui-jb2p0i ui-1pd3egz ui-hwpfco ui-1bcdmom ui-l1v4ol ui-dpxx8g ui-1ypdohk"
      }
    }[(o != null) << 0],
    children: s
  }), e[0] = s, e[1] = o, e[2] = a, e[3] = u) : u = e[3];
  let d;
  e[4] !== n ? (d = n && ywe("img", {
    src: n,
    alt: "Browser screenshot",
    className: "ui-193iq5w ui-t7dq6l ui-1lliihq ui-12oqio5"
  }), e[4] = n, e[5] = d) : d = e[5];
  let h;
  e[6] !== l || e[7] !== i ? (h = i && D0n("div", {
    children: [l ? ywe(hT, {
      size: "sm",
      children: i
    }) : ywe(Uf, {
      maxHeight: 200,
      bottomFadeSize: 40,
      bottomFadeStartOpacity: .15,
      children: ywe(hT, {
        size: "sm",
        children: i
      })
    }), i.length > 300 && ywe("button", {
      type: "button",
      onClick: () => c(pfS),
      className: "ui-jbqb8w ui-c342km ui-ng3xce ui-12ulsxz ui-njsko4 ui-jb2p0i ui-1pd3egz ui-15bjb6t ui-1j6dyjg ui-4b2ntj ui-1ypdohk",
      children: l ? "Show less" : "Show more"
    })]
  }), e[6] = l, e[7] = i, e[8] = h) : h = e[8];
  let p;
  e[9] !== r ? (p = r && ywe(Uf, {
    maxHeight: 200,
    bottomFadeSize: 40,
    bottomFadeStartOpacity: .15,
    children: ywe("pre", {
      className: "ui-1j6dyjg ui-37zpob ui-4b2ntj ui-1ghz6dp ui-126k92a ui-13faqbe ui-1tnhfnr",
      children: r
    })
  }), e[9] = r, e[10] = p) : p = e[10];
  let f;
  return e[11] !== u || e[12] !== d || e[13] !== h || e[14] !== p ? (f = D0n("div", {
    className: "ui-78zum5 ui-dt5ytf ui-167g77z",
    children: [u, d, h, p]
  }), e[11] = u, e[12] = d, e[13] = h, e[14] = p, e[15] = f) : f = e[15], f;
}
function pfS(t) {
  return !t;
}
var mIa = L({
  "PlaywrightToolCallView.js"() {
    "use strict";

    E(), gae(), HZ(), y2(), zz();
  }
});
import { jsx as wUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ffS(t) {
  const e = mfS(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = wUr(bwe, {
      children: "No results"
    }), e[0] = c) : c = e[0], c;
  }
  let s;
  e[1] !== n.diagnostics ? (s = n.diagnostics ?? [], e[1] = n.diagnostics, e[2] = s) : s = e[2];
  const o = s;
  if (o.length === 0) {
    let c;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = wUr(bwe, {
      children: "No diagnostics found"
    }), e[3] = c) : c = e[3], c;
  }
  let a;
  if (e[4] !== o || e[5] !== i || e[6] !== r) {
    let c;
    e[8] !== i || e[9] !== r ? (c = u => {
      const d = u.startLine,
        {
          name: h
        } = o_i(u.path),
        p = `${h}${d !== void 0 ? `:${d}` : ""}`;
      return wUr(LHt, {
        icon: "warning",
        primary: p,
        secondary: u.message,
        onClick: i ? () => i(u.path, d !== void 0 ? {
          startLine: d,
          endLine: u.endLine
        } : void 0) : void 0,
        onContextMenu: r ? f => r(f, u.path) : void 0
      }, `${u.path}:${d ?? ""}:${u.startColumn ?? ""}:${u.endLine ?? ""}:${u.endColumn ?? ""}:${u.message}`);
    }, e[8] = i, e[9] = r, e[10] = c) : c = e[10], a = o.map(c), e[4] = o, e[5] = i, e[6] = r, e[7] = a;
  } else a = e[7];
  let l;
  return e[11] !== a ? (l = wUr(NHt, {
    children: a
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
var gfS = L({
  "ReadLintsToolCallView.js"() {
    "use strict";

    E(), R0t(), OHt(), a_i();
  }
});
import { jsx as CUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _fS(t) {
  const e = vfS(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = CUr(bwe, {
      children: "No results"
    }), e[0] = c) : c = e[0], c;
  }
  let s;
  e[1] !== n.hits ? (s = n.hits ?? [], e[1] = n.hits, e[2] = s) : s = e[2];
  const o = s;
  if (o.length === 0) {
    let c;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = CUr(bwe, {
      children: "No results found"
    }), e[3] = c) : c = e[3], c;
  }
  let a;
  if (e[4] !== o || e[5] !== i || e[6] !== r) {
    let c;
    e[8] !== i || e[9] !== r ? (c = u => {
      const d = u.path,
        h = u.range?.startLine ?? 0,
        p = u.range?.endLine ?? 0,
        f = d ? `${d}:${h}-${p}` : `result-${h}-${p}`,
        {
          name: g,
          dir: _
        } = o_i(d),
        b = g || "unknown",
        y = h || p ? `:${h}-${p}` : "";
      return CUr(LHt, {
        icon: "file",
        primary: `${b}${y}`,
        secondary: _ || void 0,
        onClick: i && d ? () => i(d, h || p ? {
          startLine: h,
          endLine: p
        } : void 0) : void 0,
        onContextMenu: r && d ? S => r(S, d) : void 0
      }, f);
    }, e[8] = i, e[9] = r, e[10] = c) : c = e[10], a = o.map(c), e[4] = o, e[5] = i, e[6] = r, e[7] = a;
  } else a = e[7];
  let l;
  return e[11] !== a ? (l = CUr(NHt, {
    children: a
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
var bfS = L({
  "SemSearchToolCallView.js"() {
    "use strict";

    E(), R0t(), OHt(), a_i();
  }
});
import { jsx as fIa, jsxs as yfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kfS(t) {
  try {
    const e = new URL(t);
    return {
      hostname: e.hostname,
      pathname: e.pathname
    };
  } catch {
    return {
      hostname: t,
      pathname: ""
    };
  }
}
function wfS(t) {
  const e = SfS(21),
    {
      vm: n,
      onUrlClick: i,
      onUrlContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let y;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = fIa(bwe, {
      children: "No results"
    }), e[0] = y) : y = e[0], y;
  }
  const s = n.resultUrl ?? "",
    o = n.markdown ?? "";
  let a;
  e[1] !== s ? (a = kfS(s), e[1] = s, e[2] = a) : a = e[2];
  const {
    hostname: l,
    pathname: c
  } = a;
  let u;
  if (e[3] !== o) {
    const y = o.replace(/\n{3,}/g, `

`).trim();
    u = y.length > TUr ? `${y.slice(0, TUr)}
[...${y.length - TUr} more characters]` : y, e[3] = o, e[4] = u;
  } else u = e[4];
  const d = u,
    h = c !== "/" ? c : void 0;
  let p;
  e[5] !== i || e[6] !== s ? (p = i && s ? () => i(s) : void 0, e[5] = i, e[6] = s, e[7] = p) : p = e[7];
  let f;
  e[8] !== r || e[9] !== s ? (f = r && s ? y => r(y, s) : void 0, e[8] = r, e[9] = s, e[10] = f) : f = e[10];
  let g;
  e[11] !== l || e[12] !== h || e[13] !== p || e[14] !== f ? (g = fIa(LHt, {
    icon: "globe",
    primary: l,
    secondary: h,
    onClick: p,
    onContextMenu: f
  }), e[11] = l, e[12] = h, e[13] = p, e[14] = f, e[15] = g) : g = e[15];
  let _;
  e[16] !== d ? (_ = d && fIa(YmS, {
    children: d
  }), e[16] = d, e[17] = _) : _ = e[17];
  let b;
  return e[18] !== g || e[19] !== _ ? (b = yfS(NHt, {
    children: [g, _]
  }), e[18] = g, e[19] = _, e[20] = b) : b = e[20], b;
}
var TUr,
  CfS = L({
    "WebFetchToolCallView.js"() {
      "use strict";

      E(), R0t(), OHt(), TUr = 1e4;
    }
  });
import { jsx as EUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function EfS(t) {
  try {
    return new URL(t).hostname;
  } catch {
    return t;
  }
}
function IfS(t) {
  const e = TfS(13),
    {
      vm: n,
      onUrlClick: i,
      onUrlContextMenu: r
    } = t;
  if (n.outcome.resultCase !== "success") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = EUr(bwe, {
      children: "No results"
    }), e[0] = c) : c = e[0], c;
  }
  let s;
  e[1] !== n.references ? (s = n.references ?? [], e[1] = n.references, e[2] = s) : s = e[2];
  const o = s;
  if (o.length === 0) {
    let c;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = EUr(bwe, {
      children: "No results found"
    }), e[3] = c) : c = e[3], c;
  }
  let a;
  if (e[4] !== i || e[5] !== r || e[6] !== o) {
    let c;
    e[8] !== i || e[9] !== r ? (c = u => EUr(LHt, {
      icon: "globe",
      primary: u.title || u.url,
      secondary: u.title ? EfS(u.url) : void 0,
      onClick: i && u.url ? () => i(u.url) : void 0,
      onContextMenu: r && u.url ? d => r(d, u.url) : void 0
    }, `${u.url}\0${u.title ?? ""}`), e[8] = i, e[9] = r, e[10] = c) : c = e[10], a = o.map(c), e[4] = i, e[5] = r, e[6] = o, e[7] = a;
  } else a = e[7];
  let l;
  return e[11] !== a ? (l = EUr(NHt, {
    children: a
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
var xfS = L({
    "WebSearchToolCallView.js"() {
      "use strict";

      E(), R0t(), OHt();
    }
  }),
  gIa,
  Wdp = L({
    "tool-call-display-state.js"() {
      "use strict";

      E(), gIa = 1e3;
    }
  });
import { c as AfS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as RfS, useEffect as PfS, useRef as Gdp } from "./react-runtime/react/esm-index-production.js";
function vIa(t) {
  const e = AfS(3),
    [n, i] = RfS(MfS);
  let r, s;
  return e[0] !== t ? (r = () => {
    if (!t) return;
    const o = setInterval(() => {
      i(Date.now());
    }, gIa);
    return () => clearInterval(o);
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), PfS(r, s), n;
}
function MfS() {
  return Date.now();
}
function _Ia(t, e) {
  const n = Gdp(Date.now()),
    i = Gdp(!1);
  return t && !i.current && (n.current = Date.now()), i.current = t, e ?? n.current;
}
var bIa = L({
  "use-await-countdown-now.js"() {
    "use strict";

    E(), Wdp();
  }
});
import { jsx as TS, jsxs as qdp, Fragment as DfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IUr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NfS(t) {
  return TS("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-15vhz18 ui-lzyvqe ui-b3r6kr ui-2lah0s ui-14ju556",
    "data-mcp-display-link-icon": !0,
    children: t
  });
}
function zdp(t) {
  const e = IUr(11),
    {
      label: n,
      shimmer: i
    } = t,
    r = i === void 0 ? !1 : i,
    {
      renderLinkContent: s
    } = hba(),
    {
      richLinkPresentationProvider: o
    } = VI();
  if (!Kdp.test(n)) {
    let u;
    return e[0] !== n || e[1] !== r ? (u = r ? TS(tGe, {
      color: "tertiary",
      children: n
    }) : n, e[0] = n, e[1] = r, e[2] = u) : u = e[2], u;
  }
  let a;
  e[3] !== s || e[4] !== o ? (a = (u, d) => {
    const h = s?.(u, d),
      p = o?.resolve(u),
      f = p != null ? TS($t, {
        "aria-hidden": !0,
        color: p.icon.color,
        name: p.icon.name,
        style: zW
      }) : h?.icon;
    return {
      variant: "link",
      content: h?.content ?? d,
      wrapAnchor: h?.wrapAnchor,
      icon: f != null ? NfS(f) : void 0
    };
  }, e[3] = s, e[4] = o, e[5] = a) : a = e[5];
  let l;
  e[6] !== n ? (l = TS(hT, {
    size: "sm",
    gfm: !1,
    singleLine: !0,
    stylexStyles: Ydp.markdown,
    children: n
  }), e[6] = n, e[7] = l) : l = e[7];
  let c;
  return e[8] !== a || e[9] !== l ? (c = TS(frt, {
    renderLinkContent: a,
    children: l
  }), e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function LfS(t) {
  for (const e of t) if (e.kind === "image") return e.dataUri;
}
function OfS(t) {
  const e = [];
  for (const n of t) {
    if (n.kind !== "text") continue;
    const i = n.text.trim();
    if (i.startsWith("{") && i.includes('"type"')) try {
      if (JSON.parse(i).type === "metadata") continue;
    } catch {}
    e.push(n.text);
  }
  return e.length > 0 ? e.join(`
`) : void 0;
}
function FfS(t) {
  return t?.filter(e => !Q91(e.label));
}
function Vdp({
  derivedCandidates: t,
  hostCandidates: e
}) {
  return FfS(e ?? t);
}
function BfS(t) {
  const e = IUr(9),
    {
      vm: n,
      loading: i,
      startedAtMs: r
    } = t,
    s = n.case === "awaitToolCall" ? n : void 0,
    o = i,
    a = s?.blockUntilMs,
    l = o && a !== void 0 && a > 0,
    c = vIa(l),
    u = _Ia(l, r);
  let d;
  e[0] !== c || e[1] !== u || e[2] !== s || e[3] !== i ? (d = s ? mwe({
    vm: s,
    loading: i,
    nowMs: c,
    startedAtMs: u
  }) : void 0, e[0] = c, e[1] = u, e[2] = s, e[3] = i, e[4] = d) : d = e[4];
  const h = d,
    p = h?.action ?? "Waited",
    f = h?.details ?? "";
  let g;
  return e[5] !== i || e[6] !== p || e[7] !== f ? (g = TS(DC, {
    action: p,
    details: f,
    loading: i
  }), e[5] = i, e[6] = p, e[7] = f, e[8] = g) : g = e[8], g;
}
function yIa(t) {
  const e = IUr(11),
    {
      approval: n,
      approvalReason: i,
      callId: r,
      toolCallVm: s
    } = t;
  let o;
  e[0] !== t ? (o = TS(UfS, {
    ...t
  }), e[0] = t, e[1] = o) : o = e[1];
  const a = o,
    l = s.case === "shellToolCall";
  if (n?.status === "pending" && r !== void 0 && !l) {
    let c;
    e[2] !== s.case ? (c = lEa(s.case), e[2] = s.case, e[3] = c) : c = e[3];
    const u = s.case === "readToolCall" ? "Allow" : void 0;
    let d;
    return e[4] !== n || e[5] !== i || e[6] !== a || e[7] !== r || e[8] !== c || e[9] !== u ? (d = TS(lIa, {
      approval: n,
      approvalReason: i,
      callId: r,
      hideReasonWhenAllowlistMode: c,
      runLabel: u,
      children: a
    }), e[4] = n, e[5] = i, e[6] = a, e[7] = r, e[8] = c, e[9] = u, e[10] = d) : d = e[10], d;
  }
  return a;
}
function UfS(t) {
  const e = IUr(204),
    {
      toolCallVm: n,
      callId: i,
      loading: r,
      startedAtMs: s,
      hasError: o,
      approval: a,
      approvalReason: l,
      editToolCallDisplay: c,
      mcpToolDisplay: u,
      subagentConversation: d,
      renderStep: h,
      onFileClick: p,
      onUrlClick: f,
      onNestedToolExpand: g,
      defaultExpanded: _,
      showBackgroundNudge: b,
      backgroundNudgeDelayMs: y,
      onSendToBackground: S,
      showMcpToolDescription: k
    } = t,
    w = r === void 0 ? !1 : r,
    T = _ === void 0 ? !1 : _,
    I = k === void 0 ? !1 : k,
    {
      conversationDensity: A,
      lineTokenizer: P,
      onFileReferenceContextMenu: M,
      onLinkTargetContextMenu: N,
      resolveMcpToolTitle: O,
      resolveMcpToolDisplay: U
    } = VI();
  let j;
  e[0] !== M ? (j = (te, ie) => {
    M?.(te.nativeEvent, ie);
  }, e[0] = M, e[1] = j) : j = e[1];
  const H = M ? j : void 0;
  let W;
  e[2] !== f ? (W = te => f ? ie => {
    f(ie), te();
  } : void 0, e[2] = f, e[3] = W) : W = e[3];
  const z = W;
  let K;
  e[4] !== N ? (K = te => N ? (ie, re) => {
    N(ie.nativeEvent, {
      kind: "url",
      href: re,
      open: te ? () => te(re) : void 0
    });
  } : void 0, e[4] = N, e[5] = K) : K = e[5];
  const G = K;
  let Y;
  e[6] !== A ? (Y = hCa(A), e[6] = A, e[7] = Y) : Y = e[7];
  const Q = Y,
    X = n;
  let ee;
  if (e[8] !== a || e[9] !== l || e[10] !== y || e[11] !== i || e[12] !== Q || e[13] !== A || e[14] !== T || e[15] !== c?.afterContent || e[16] !== c?.beforeContent || e[17] !== c?.isNewFile || e[18] !== c?.precomputedDiff || e[19] !== o || e[20] !== P || e[21] !== w || e[22] !== u || e[23] !== p || e[24] !== H || e[25] !== g || e[26] !== S || e[27] !== h || e[28] !== U || e[29] !== O || e[30] !== b || e[31] !== I || e[32] !== s || e[33] !== d || e[34] !== z || e[35] !== G || e[36] !== X) {
    ee = Symbol.for("react.early_return_sentinel");
    e: {
      const te = o ?? (!w && nGe(X)),
        {
          action: ie,
          details: re,
          mcp: se,
          loading: oe
        } = mwe({
          vm: X,
          loading: w,
          hasError: te,
          startedAtMs: s
        }),
        le = oe ?? w,
        ce = a?.status === "pending",
        ae = ce ? "detailed" : A,
        de = Ovi(X);
      if (!ce && de) {
        ee = TS(DC, {
          action: ie,
          details: re,
          loading: le
        });
        break e;
      }
      switch (X.case) {
        case "awaitToolCall":
          {
            let ue;
            e[38] !== w || e[39] !== s || e[40] !== X ? (ue = TS(BfS, {
              vm: X,
              loading: w,
              startedAtMs: s
            }), e[38] = w, e[39] = s, e[40] = X, e[41] = ue) : ue = e[41], ee = ue;
            break e;
          }
        case "deleteToolCall":
          {
            const ue = X;
            if (ce) {
              const me = ue.argsPath ?? "";
              let fe;
              e[42] !== p || e[43] !== H || e[44] !== me ? (fe = TS(Ldp, {
                toolCase: "deleteToolCall",
                path: me,
                onFileClick: p,
                onFileContextMenu: H
              }), e[42] = p, e[43] = H, e[44] = me, e[45] = fe) : fe = e[45], ee = fe;
              break e;
            }
            if (ue.outcome.resultCase === "success") {
              const me = ue.path || "file",
                fe = ue.beforeContent ?? "",
                be = Oop(fe);
              let ge;
              e[46] !== be ? (ge = be > 0 ? {
                additions: 0,
                deletions: be
              } : void 0, e[46] = be, e[47] = ge) : ge = e[47];
              let _e;
              e[48] !== fe || e[49] !== T || e[50] !== ae || e[51] !== P || e[52] !== w || e[53] !== p || e[54] !== H || e[55] !== g || e[56] !== me || e[57] !== ge ? (_e = TS(k8r, {
                path: me,
                beforeContent: fe,
                afterContent: "",
                lineTokenizer: P,
                statsOverride: ge,
                defaultExpanded: T,
                loading: w,
                onExpand: g,
                onFileClick: p,
                conversationDensity: ae,
                toolCallKind: "delete",
                onFileContextMenu: H
              }), e[48] = fe, e[49] = T, e[50] = ae, e[51] = P, e[52] = w, e[53] = p, e[54] = H, e[55] = g, e[56] = me, e[57] = ge, e[58] = _e) : _e = e[58], ee = _e;
              break e;
            }
            ee = TS(DC, {
              action: ie,
              details: re,
              loading: w
            });
            break e;
          }
        case "editToolCall":
          {
            const ue = X;
            if (ce) {
              const me = c?.isNewFile ?? ue.isNewFile,
                fe = ue.argsPath ?? "";
              let be;
              e[59] !== p || e[60] !== H || e[61] !== fe || e[62] !== me ? (be = TS(Ldp, {
                toolCase: "editToolCall",
                isNewFile: me,
                path: fe,
                onFileClick: p,
                onFileContextMenu: H
              }), e[59] = p, e[60] = H, e[61] = fe, e[62] = me, e[63] = be) : be = e[63], ee = be;
              break e;
            }
            if (ue.outcome.resultCase === "success") {
              const me = ue.path || "file",
                fe = c?.beforeContent ?? ue.beforeContent ?? "",
                be = c?.afterContent ?? ue.afterContent ?? "",
                ge = c?.precomputedDiff,
                _e = ue.linesAdded ?? 0,
                Ee = ue.linesRemoved ?? 0;
              let ye;
              e[64] !== _e || e[65] !== Ee ? (ye = {
                additions: _e,
                deletions: Ee
              }, e[64] = _e, e[65] = Ee, e[66] = ye) : ye = e[66];
              let Te;
              e[67] !== T || e[68] !== ae || e[69] !== ue.isNewFile || e[70] !== P || e[71] !== w || e[72] !== p || e[73] !== H || e[74] !== g || e[75] !== fe || e[76] !== be || e[77] !== ge || e[78] !== ye || e[79] !== me ? (Te = TS(k8r, {
                path: me,
                beforeContent: fe,
                afterContent: be,
                precomputedDiff: ge,
                lineTokenizer: P,
                statsOverride: ye,
                defaultExpanded: T,
                loading: w,
                onExpand: g,
                onFileClick: p,
                onFileContextMenu: H,
                conversationDensity: ae,
                isNewFile: ue.isNewFile
              }), e[67] = T, e[68] = ae, e[69] = ue.isNewFile, e[70] = P, e[71] = w, e[72] = p, e[73] = H, e[74] = g, e[75] = fe, e[76] = be, e[77] = ge, e[78] = ye, e[79] = me, e[80] = Te) : Te = e[80], ee = Te;
              break e;
            }
            ee = TS(DC, {
              action: ie,
              details: re,
              loading: w
            });
            break e;
          }
        case "shellToolCall":
          {
            const ue = X,
              pe = ue.command;
            if (MTa(pe) && !ce) {
              let $e;
              e[81] !== pe ? ($e = pe.length > 60 ? `${pe.slice(0, 57)}...` : pe, e[81] = pe, e[82] = $e) : $e = e[82], ee = TS(DC, {
                action: ie,
                details: $e,
                loading: w
              });
              break e;
            }
            const me = ue.description,
              fe = Q,
              be = ue.commandSummary,
              ge = ue.allowlistCandidates;
            let _e;
            e[83] !== a || e[84] !== ge ? (_e = a === void 0 ? void 0 : {
              ...a,
              allowlistCandidates: Vdp({
                derivedCandidates: ge,
                hostCandidates: a.allowlistCandidates
              })
            }, e[83] = a, e[84] = ge, e[85] = _e) : _e = e[85];
            const Ee = _e;
            let ye = "",
              Te;
            const Ce = ue.result;
            Ce.resultCase === "success" ? (ye = Ce.output, w || (Te = Ce.exitCode)) : Ce.resultCase === "failure" ? (ye = Ce.output, Te = Ce.exitCode) : Ce.resultCase === "timeout" ? ye = `Command timed out after ${Ce.timeoutMs}ms` : Ce.resultCase === "rejected" ? ye = Ce.reason : (Ce.resultCase === "spawnError" || Ce.resultCase === "permissionDenied") && (ye = Ce.error);
            let De, Re, Me;
            e[86] === Symbol.for("react.memo_cache_sentinel") ? (De = TS(IHt.Header, {}), Re = TS(IHt.Output, {}), Me = TS(IHt.ApprovalRow, {}), e[86] = De, e[87] = Re, e[88] = Me) : (De = e[86], Re = e[87], Me = e[88]);
            let Fe;
            e[89] !== y || e[90] !== S || e[91] !== b ? (Fe = b && S ? TS(IHt.BackgroundNudge, {
              onSendToBackground: S,
              delayMs: y
            }) : null, e[89] = y, e[90] = S, e[91] = b, e[92] = Fe) : Fe = e[92];
            let we;
            e[93] !== l || e[94] !== i || e[95] !== pe || e[96] !== be || e[97] !== T || e[98] !== Ee || e[99] !== Te || e[100] !== w || e[101] !== g || e[102] !== ye || e[103] !== fe || e[104] !== me || e[105] !== s || e[106] !== Fe ? (we = qdp(IHt.Root, {
              command: pe,
              output: ye,
              exitCode: Te,
              loading: w,
              callId: i,
              startedAtMs: s,
              shellBubbleId: i,
              approval: Ee,
              approvalReason: l,
              description: me,
              commandSummary: be,
              defaultExpanded: T,
              compact: fe,
              onExpand: g,
              children: [De, Re, Me, Fe]
            }), e[93] = l, e[94] = i, e[95] = pe, e[96] = be, e[97] = T, e[98] = Ee, e[99] = Te, e[100] = w, e[101] = g, e[102] = ye, e[103] = fe, e[104] = me, e[105] = s, e[106] = Fe, e[107] = we) : we = e[107], ee = we;
            break e;
          }
        case "taskToolCall":
          {
            let ue;
            e[108] !== w || e[109] !== h || e[110] !== d || e[111] !== X ? (ue = TS($mS, {
              vm: X,
              loading: w,
              subagentConversation: d,
              renderStep: h
            }), e[108] = w, e[109] = h, e[110] = d, e[111] = X, e[112] = ue) : ue = e[112], ee = ue;
            break e;
          }
        case "updateTodosToolCall":
          {
            let ue;
            e[113] !== w || e[114] !== X ? (ue = l8r(X, w), e[113] = w, e[114] = X, e[115] = ue) : ue = e[115];
            const pe = ue,
              me = pe.details || void 0;
            let fe;
            e[116] !== w || e[117] !== pe.action || e[118] !== me ? (fe = TS(ZY, {
              action: pe.action,
              details: me,
              expandable: !1,
              loading: w
            }), e[116] = w, e[117] = pe.action, e[118] = me, e[119] = fe) : fe = e[119], ee = fe;
            break e;
          }
        case "readToolCall":
          {
            const ue = X.path,
              pe = X.displayRange;
            let me;
            e[120] !== pe || e[121] !== w || e[122] !== p || e[123] !== ue ? (me = !w && ue !== void 0 && p ? () => p(ue, pe) : void 0, e[120] = pe, e[121] = w, e[122] = p, e[123] = ue, e[124] = me) : me = e[124];
            const fe = me;
            let be;
            e[125] !== H || e[126] !== ue ? (be = ue !== void 0 && H ? ge => H(ge, ue) : void 0, e[125] = H, e[126] = ue, e[127] = be) : be = e[127], ee = TS(DC, {
              action: ie,
              details: ce ? ue : re,
              loading: w,
              onClick: fe,
              onContextMenu: be
            });
            break e;
          }
        case "readMcpResourceToolCall":
          {
            let ue;
            e[128] !== o || e[129] !== w || e[130] !== p || e[131] !== s || e[132] !== X ? (ue = TS(Odp, {
              hasError: o,
              loading: w,
              onFileClick: p,
              startedAtMs: s,
              vm: X
            }), e[128] = o, e[129] = w, e[130] = p, e[131] = s, e[132] = X, e[133] = ue) : ue = e[133], ee = ue;
            break e;
          }
        case "grepToolCall":
          {
            const ue = X;
            let pe;
            e[134] !== ue || e[135] !== p || e[136] !== H ? (pe = me => TS(ofS, {
              vm: ue,
              onFileClick: p ? (fe, be) => {
                p(fe, be), me();
              } : void 0,
              onFileContextMenu: H
            }), e[134] = ue, e[135] = p, e[136] = H, e[137] = pe) : pe = e[137], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "globToolCall":
          {
            const ue = X;
            let pe;
            e[138] !== ue || e[139] !== p || e[140] !== H ? (pe = me => TS(ifS, {
              vm: ue,
              onFileClick: p ? fe => {
                p(fe), me();
              } : void 0,
              onFileContextMenu: H
            }), e[138] = ue, e[139] = p, e[140] = H, e[141] = pe) : pe = e[141], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "lsToolCall":
          {
            const ue = X;
            let pe;
            e[142] !== ue || e[143] !== p || e[144] !== H ? (pe = me => TS(cfS, {
              vm: ue,
              onFileClick: p ? fe => {
                p(fe), me();
              } : void 0,
              onFileContextMenu: H
            }), e[142] = ue, e[143] = p, e[144] = H, e[145] = pe) : pe = e[145], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "semSearchToolCall":
          {
            const ue = X;
            let pe;
            e[146] !== p || e[147] !== H || e[148] !== ue ? (pe = me => TS(_fS, {
              vm: ue,
              onFileClick: p ? fe => {
                p(fe), me();
              } : void 0,
              onFileContextMenu: H
            }), e[146] = p, e[147] = H, e[148] = ue, e[149] = pe) : pe = e[149], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "webSearchToolCall":
          {
            const ue = X;
            if (ce) {
              ee = TS(DC, {
                action: re ? "Search web:" : "Search web",
                details: re
              });
              break e;
            }
            let pe;
            e[150] !== z || e[151] !== G || e[152] !== ue ? (pe = me => {
              const fe = z(me);
              return TS(IfS, {
                vm: ue,
                onUrlClick: fe,
                onUrlContextMenu: G(fe)
              });
            }, e[150] = z, e[151] = G, e[152] = ue, e[153] = pe) : pe = e[153], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "webFetchToolCall":
          {
            const ue = X;
            let pe;
            e[154] !== z || e[155] !== G || e[156] !== ue ? (pe = me => {
              const fe = z(me);
              return TS(wfS, {
                vm: ue,
                onUrlClick: fe,
                onUrlContextMenu: G(fe)
              });
            }, e[154] = z, e[155] = G, e[156] = ue, e[157] = pe) : pe = e[157], ee = TS(DHt, {
              action: ie,
              details: re,
              loading: w,
              children: pe
            });
            break e;
          }
        case "readLintsToolCall":
          {
            const ue = X;
            let pe = ie,
              me = re,
              fe = !1;
            const be = ue?.outcome.resultCase === "success";
            if (!w && !te && be) {
              const _e = ue.totalDiagnostics || (ue.diagnostics?.length ?? 0);
              _e === 0 ? (pe = "No linter errors", me = void 0, fe = !0) : (pe = "Found", me = `${_e} error${_e === 1 ? "" : "s"}`);
            }
            let ge;
            e[158] !== ue || e[159] !== fe || e[160] !== p || e[161] !== H ? (ge = fe || !ue ? void 0 : _e => TS(ffS, {
              vm: ue,
              onFileClick: p ? (Ee, ye) => {
                p(Ee, ye), _e();
              } : void 0,
              onFileContextMenu: H
            }), e[158] = ue, e[159] = fe, e[160] = p, e[161] = H, e[162] = ge) : ge = e[162], ee = TS(DHt, {
              action: pe,
              details: me,
              loading: w,
              children: ge
            });
            break e;
          }
        case "getMcpToolsToolCall":
          {
            ee = TS(DC, {
              action: ie,
              details: re,
              loading: w
            });
            break e;
          }
        case "mcpToolCall":
          {
            const ue = X,
              pe = uHt(ue);
            if (dHt(pe)) {
              const $e = ue.result?.resultCase === "success" ? ue.result.content : void 0;
              let Le;
              e[163] !== $e ? (Le = $e ? LfS($e) : void 0, e[163] = $e, e[164] = Le) : Le = e[164];
              const qe = Le;
              let Ue;
              e[165] !== $e ? (Ue = $e ? OfS($e) : void 0, e[165] = $e, e[166] = Ue) : Ue = e[166];
              const Pe = Ue;
              if (qe !== void 0 || Pe !== void 0) {
                let Je;
                e[167] !== p || e[168] !== H || e[169] !== qe || e[170] !== Pe ? (Je = it => TS(kUr, {
                  screenshotDataUri: qe,
                  textContent: Pe,
                  onFileClick: p ? (rt, Ke) => {
                    p(rt, Ke), it();
                  } : void 0,
                  onFileContextMenu: H
                }), e[167] = p, e[168] = H, e[169] = qe, e[170] = Pe, e[171] = Je) : Je = e[171], ee = TS(Edp, {
                  action: ie,
                  details: re,
                  loading: w,
                  children: Je
                });
                break e;
              }
              ee = TS(DC, {
                action: ie,
                details: re,
                loading: w
              });
              break e;
            }
            const me = ue.providerIdentifier,
              fe = ue.toolName || ue.rawName;
            let be;
            e[172] !== me || e[173] !== u || e[174] !== fe || e[175] !== ue.transcriptDisplay || e[176] !== U ? (be = u ?? ue.transcriptDisplay ?? (me && fe ? U?.(me, fe) : void 0), e[172] = me, e[173] = u, e[174] = fe, e[175] = ue.transcriptDisplay, e[176] = U, e[177] = be) : be = e[177];
            const ge = be;
            if (ge) {
              const $e = w ? ge.loading : te ? ge.error : ge.success;
              let Le;
              e[178] !== $e || e[179] !== w ? (Le = TS(DC, {
                action: TS(zdp, {
                  label: $e,
                  shimmer: w
                }),
                tone: "dimmed"
              }), e[178] = $e, e[179] = w, e[180] = Le) : Le = e[180], ee = Le;
              break e;
            }
            const _e = I && !ce && se ? ue.description?.trim() : void 0,
              Ee = se ? O?.(se.serverName, se.toolName) ?? se.toolName : void 0,
              ye = _e || (se ? TS(Mdp, {
                toolName: Ee ?? se.toolName,
                serverName: se.serverName
              }) : re),
              Te = _e ? void 0 : ie,
              Ce = ue.serverIdentifier ?? ue.providerIdentifier;
            let De;
            e[181] !== Ce ? (De = TS(pUr, {
              serverId: Ce
            }), e[181] = Ce, e[182] = De) : De = e[182];
            let Re;
            e[183] !== w || e[184] !== ye || e[185] !== Te || e[186] !== De ? (Re = TS(DC, {
              action: Te,
              details: ye,
              icon: De,
              loading: w
            }), e[183] = w, e[184] = ye, e[185] = Te, e[186] = De, e[187] = Re) : Re = e[187];
            const Me = Re;
            let Fe;
            e[188] !== ue.args || e[189] !== ce ? (Fe = ce ? Rdp(ue.args) : "", e[188] = ue.args, e[189] = ce, e[190] = Fe) : Fe = e[190];
            const we = Fe;
            if (we.length > 0) {
              let $e;
              e[191] !== we ? ($e = TS(EmS, {
                json: we
              }), e[191] = we, e[192] = $e) : $e = e[192];
              let Le;
              e[193] !== Me || e[194] !== $e ? (Le = qdp(DfS, {
                children: [Me, $e]
              }), e[193] = Me, e[194] = $e, e[195] = Le) : Le = e[195], ee = Le;
              break e;
            }
            ee = Me;
            break e;
          }
        case "reflectToolCall":
          {
            let ue;
            e[196] !== ie || e[197] !== re || e[198] !== w ? (ue = TS(DC, {
              action: ie,
              details: re,
              loading: w
            }), e[196] = ie, e[197] = re, e[198] = w, e[199] = ue) : ue = e[199], ee = ue;
            break e;
          }
        default:
          {
            let ue;
            e[200] !== ie || e[201] !== re || e[202] !== le ? (ue = TS(DC, {
              action: ie,
              details: re,
              loading: le
            }), e[200] = ie, e[201] = re, e[202] = le, e[203] = ue) : ue = e[203], ee = ue;
            break e;
          }
      }
    }
    e[8] = a, e[9] = l, e[10] = y, e[11] = i, e[12] = Q, e[13] = A, e[14] = T, e[15] = c?.afterContent, e[16] = c?.beforeContent, e[17] = c?.isNewFile, e[18] = c?.precomputedDiff, e[19] = o, e[20] = P, e[21] = w, e[22] = u, e[23] = p, e[24] = H, e[25] = g, e[26] = S, e[27] = h, e[28] = U, e[29] = O, e[30] = b, e[31] = I, e[32] = s, e[33] = d, e[34] = z, e[35] = G, e[36] = X, e[37] = ee;
  } else ee = e[37];
  if (ee !== Symbol.for("react.early_return_sentinel")) return ee;
}
var Kdp,
  Ydp,
  SIa = L({
    "ToolCallRenderer.js"() {
      "use strict";

      E(), Sfi(), Cfi(), Hrt(), yO(), aHt(), Xop(), slp(), Pdp(), Ddp(), mUr(), NmS(), Fdp(), yup(), hHt(), qmS(), cIa(), Kvi(), xdp(), R0t(), gae(), i0n(), E_e(), rfS(), afS(), ufS(), mIa(), gfS(), bfS(), CfS(), xfS(), bIa(), xd(), zz(), i9h(), pwe(), Kdp = /\[[^\]]*\]\([^)]*\)/, Ydp = {
        markdown: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kfSwDN: "ui-5oag5m",
          $$css: !0
        }
      };
    }
  });
import { jsx as N0n, jsxs as jfS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $fS } from "./react-runtime/react/esm-compiler-runtime-production.js";