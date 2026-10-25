function EJf(e) {
  const t = CJf(16),
    {
      screenshotDataUri: n,
      textContent: i,
      consoleOutput: r,
      logFilePath: s,
      onFileClick: o,
      onFileContextMenu: a
    } = e,
    [c, l] = TJf(!1);
  let u;
  t[0] !== s || t[1] !== o || t[2] !== a ? (u = s && aJe("button", {
    type: "button",
    onClick: () => o?.(s),
    onContextMenu: a ? v => a(v, s) : void 0,
    ...{
      0: {
        className: "ui-78zum5 ui-167g77z ui-1vvogim ui-aope02 ui-59yu97 ui-1kogg8i ui-c342km ui-ng3xce ui-jb2p0i ui-1pd3egz ui-hwpfco ui-1bcdmom ui-l1v4ol ui-t0e3qv ui-dpxx8g"
      },
      1: {
        className: "ui-78zum5 ui-167g77z ui-1vvogim ui-aope02 ui-59yu97 ui-1kogg8i ui-c342km ui-ng3xce ui-jb2p0i ui-1pd3egz ui-hwpfco ui-1bcdmom ui-l1v4ol ui-dpxx8g ui-1ypdohk"
      }
    }[(o != null) << 0],
    children: s
  }), t[0] = s, t[1] = o, t[2] = a, t[3] = u) : u = t[3];
  let h;
  t[4] !== n ? (h = n && aJe("img", {
    src: n,
    alt: "Browser screenshot",
    className: "ui-193iq5w ui-t7dq6l ui-1lliihq ui-12oqio5"
  }), t[4] = n, t[5] = h) : h = t[5];
  let p;
  t[6] !== c || t[7] !== i ? (p = i && Hsu("div", {
    children: [c ? aJe(nB, {
      size: "sm",
      children: i
    }) : aJe(n0, {
      maxHeight: 200,
      bottomFadeSize: 40,
      bottomFadeStartOpacity: .15,
      children: aJe(nB, {
        size: "sm",
        children: i
      })
    }), i.length > 300 && aJe("button", {
      type: "button",
      onClick: () => l(IJf),
      className: "ui-jbqb8w ui-c342km ui-ng3xce ui-12ulsxz ui-njsko4 ui-jb2p0i ui-1pd3egz ui-15bjb6t ui-1j6dyjg ui-4b2ntj ui-1ypdohk",
      children: c ? "Show less" : "Show more"
    })]
  }), t[6] = c, t[7] = i, t[8] = p) : p = t[8];
  let g;
  t[9] !== r ? (g = r && aJe(n0, {
    maxHeight: 200,
    bottomFadeSize: 40,
    bottomFadeStartOpacity: .15,
    children: aJe("pre", {
      className: "ui-1j6dyjg ui-37zpob ui-4b2ntj ui-1ghz6dp ui-126k92a ui-13faqbe ui-1tnhfnr",
      children: r
    })
  }), t[9] = r, t[10] = g) : g = t[10];
  let f;
  return t[11] !== u || t[12] !== h || t[13] !== p || t[14] !== g ? (f = Hsu("div", {
    className: "ui-78zum5 ui-dt5ytf ui-167g77z",
    children: [u, h, p, g]
  }), t[11] = u, t[12] = h, t[13] = p, t[14] = g, t[15] = f) : f = t[15], f;
}
function IJf(e) {
  return !e;
}
var xJf = W({
  "PlaywrightToolCallView.js"() {
    "use strict";

    I(), RM(), xX();
  }
});
import { jsx as Z3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RJf(e) {
  const t = AJf(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let l;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Z3i(Dde, {
      children: "No results"
    }), t[0] = l) : l = t[0], l;
  }
  let s;
  t[1] !== n.diagnostics ? (s = n.diagnostics ?? [], t[1] = n.diagnostics, t[2] = s) : s = t[2];
  const o = s;
  if (o.length === 0) {
    let l;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = Z3i(Dde, {
      children: "No diagnostics found"
    }), t[3] = l) : l = t[3], l;
  }
  let a;
  if (t[4] !== o || t[5] !== i || t[6] !== r) {
    let l;
    t[8] !== i || t[9] !== r ? (l = u => {
      const h = u.startLine,
        {
          name: p
        } = eAn(u.path),
        g = `${p}${h !== void 0 ? `:${h}` : ""}`;
      return Z3i(iSt, {
        icon: "warning",
        primary: g,
        secondary: u.message,
        onClick: i ? () => i(u.path, h !== void 0 ? {
          startLine: h,
          endLine: u.endLine
        } : void 0) : void 0,
        onContextMenu: r ? f => r(f, u.path) : void 0
      }, `${u.path}:${h ?? ""}:${u.startColumn ?? ""}:${u.endLine ?? ""}:${u.endColumn ?? ""}:${u.message}`);
    }, t[8] = i, t[9] = r, t[10] = l) : l = t[10], a = o.map(l), t[4] = o, t[5] = i, t[6] = r, t[7] = a;
  } else a = t[7];
  let c;
  return t[11] !== a ? (c = Z3i(nSt, {
    children: a
  }), t[11] = a, t[12] = c) : c = t[12], c;
}
var MJf = W({
  "ReadLintsToolCallView.js"() {
    "use strict";

    I(), oJe(), rSt(), tAn();
  }
});
import { jsx as Q3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PJf(e) {
  const t = DJf(13),
    {
      vm: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let l;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Q3i(Dde, {
      children: "No results"
    }), t[0] = l) : l = t[0], l;
  }
  let s;
  t[1] !== n.hits ? (s = n.hits ?? [], t[1] = n.hits, t[2] = s) : s = t[2];
  const o = s;
  if (o.length === 0) {
    let l;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = Q3i(Dde, {
      children: "No results found"
    }), t[3] = l) : l = t[3], l;
  }
  let a;
  if (t[4] !== o || t[5] !== i || t[6] !== r) {
    let l;
    t[8] !== i || t[9] !== r ? (l = u => {
      const h = u.path,
        p = u.range?.startLine ?? 0,
        g = u.range?.endLine ?? 0,
        f = h ? `${h}:${p}-${g}` : `result-${p}-${g}`,
        {
          name: v,
          dir: b
        } = eAn(h),
        y = v || "unknown",
        w = p || g ? `:${p}-${g}` : "";
      return Q3i(iSt, {
        icon: "file",
        primary: `${y}${w}`,
        secondary: b || void 0,
        onClick: i && h ? () => i(h, p || g ? {
          startLine: p,
          endLine: g
        } : void 0) : void 0,
        onContextMenu: r && h ? E => r(E, h) : void 0
      }, f);
    }, t[8] = i, t[9] = r, t[10] = l) : l = t[10], a = o.map(l), t[4] = o, t[5] = i, t[6] = r, t[7] = a;
  } else a = t[7];
  let c;
  return t[11] !== a ? (c = Q3i(nSt, {
    children: a
  }), t[11] = a, t[12] = c) : c = t[12], c;
}
var LJf = W({
  "SemSearchToolCallView.js"() {
    "use strict";

    I(), oJe(), rSt(), tAn();
  }
});
import { jsx as XOs, jsxs as NJf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FJf(e) {
  try {
    const t = new URL(e);
    return {
      hostname: t.hostname,
      pathname: t.pathname
    };
  } catch {
    return {
      hostname: e,
      pathname: ""
    };
  }
}
function BJf(e) {
  const t = OJf(21),
    {
      vm: n,
      onUrlClick: i,
      onUrlContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let w;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (w = XOs(Dde, {
      children: "No results"
    }), t[0] = w) : w = t[0], w;
  }
  const s = n.resultUrl ?? "",
    o = n.markdown ?? "";
  let a;
  t[1] !== s ? (a = FJf(s), t[1] = s, t[2] = a) : a = t[2];
  const {
    hostname: c,
    pathname: l
  } = a;
  let u;
  if (t[3] !== o) {
    const w = o.replace(/\n{3,}/g, `

`).trim();
    u = w.length > J3i ? `${w.slice(0, J3i)}
[...${w.length - J3i} more characters]` : w, t[3] = o, t[4] = u;
  } else u = t[4];
  const h = u,
    p = l !== "/" ? l : void 0;
  let g;
  t[5] !== i || t[6] !== s ? (g = i && s ? () => i(s) : void 0, t[5] = i, t[6] = s, t[7] = g) : g = t[7];
  let f;
  t[8] !== r || t[9] !== s ? (f = r && s ? w => r(w, s) : void 0, t[8] = r, t[9] = s, t[10] = f) : f = t[10];
  let v;
  t[11] !== c || t[12] !== p || t[13] !== g || t[14] !== f ? (v = XOs(iSt, {
    icon: "globe",
    primary: c,
    secondary: p,
    onClick: g,
    onContextMenu: f
  }), t[11] = c, t[12] = p, t[13] = g, t[14] = f, t[15] = v) : v = t[15];
  let b;
  t[16] !== h ? (b = h && XOs(cJf, {
    children: h
  }), t[16] = h, t[17] = b) : b = t[17];
  let y;
  return t[18] !== v || t[19] !== b ? (y = NJf(nSt, {
    children: [v, b]
  }), t[18] = v, t[19] = b, t[20] = y) : y = t[20], y;
}
var J3i,
  UJf = W({
    "WebFetchToolCallView.js"() {
      "use strict";

      I(), oJe(), rSt(), J3i = 1e4;
    }
  });
import { jsx as eBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $Jf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function HJf(e) {
  try {
    return new URL(e).hostname;
  } catch {
    return e;
  }
}
function WJf(e) {
  const t = $Jf(13),
    {
      vm: n,
      onUrlClick: i,
      onUrlContextMenu: r
    } = e;
  if (n.outcome.resultCase !== "success") {
    let l;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = eBi(Dde, {
      children: "No results"
    }), t[0] = l) : l = t[0], l;
  }
  let s;
  t[1] !== n.references ? (s = n.references ?? [], t[1] = n.references, t[2] = s) : s = t[2];
  const o = s;
  if (o.length === 0) {
    let l;
    return t[3] === Symbol.for("react.memo_cache_sentinel") ? (l = eBi(Dde, {
      children: "No results found"
    }), t[3] = l) : l = t[3], l;
  }
  let a;
  if (t[4] !== i || t[5] !== r || t[6] !== o) {
    let l;
    t[8] !== i || t[9] !== r ? (l = u => eBi(iSt, {
      icon: "globe",
      primary: u.title || u.url,
      secondary: u.title ? HJf(u.url) : void 0,
      onClick: i && u.url ? () => i(u.url) : void 0,
      onContextMenu: r && u.url ? h => r(h, u.url) : void 0
    }, `${u.url}\0${u.title ?? ""}`), t[8] = i, t[9] = r, t[10] = l) : l = t[10], a = o.map(l), t[4] = i, t[5] = r, t[6] = o, t[7] = a;
  } else a = t[7];
  let c;
  return t[11] !== a ? (c = eBi(nSt, {
    children: a
  }), t[11] = a, t[12] = c) : c = t[12], c;
}
var GJf = W({
    "WebSearchToolCallView.js"() {
      "use strict";

      I(), oJe(), rSt();
    }
  }),
  Wsu,
  jJf = W({
    "tool-call-display-state.js"() {
      "use strict";

      I(), Wsu = 1e3;
    }
  });
import { c as VJf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qJf, useEffect as zJf, useRef as Gsu } from "./react-runtime/react/esm-index-production.js";
function ZOs(e) {
  const t = VJf(3),
    [n, i] = qJf(KJf);
  let r, s;
  return t[0] !== e ? (r = () => {
    if (!e) return;
    const o = setInterval(() => {
      i(Date.now());
    }, Wsu);
    return () => clearInterval(o);
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), zJf(r, s), n;
}
function KJf() {
  return Date.now();
}
function QOs(e, t) {
  const n = Gsu(Date.now()),
    i = Gsu(!1);
  return e && !i.current && (n.current = Date.now()), i.current = e, t ?? n.current;
}
var JOs = W({
  "use-await-countdown-now.js"() {
    "use strict";

    I(), jJf();
  }
});
import { jsx as pb, jsxs as jsu, Fragment as YJf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as tBi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XJf(e) {
  return pb("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-15vhz18 ui-lzyvqe ui-b3r6kr ui-2lah0s ui-14ju556",
    "data-mcp-display-link-icon": !0,
    children: e
  });
}
function ZJf(e) {
  const t = tBi(11),
    {
      label: n,
      shimmer: i
    } = e,
    r = i === void 0 ? !1 : i,
    {
      renderLinkContent: s
    } = e$l(),
    {
      richLinkPresentationProvider: o
    } = HE();
  if (!qsu.test(n)) {
    let u;
    return t[0] !== n || t[1] !== r ? (u = r ? pb(Oyt, {
      color: "tertiary",
      children: n
    }) : n, t[0] = n, t[1] = r, t[2] = u) : u = t[2], u;
  }
  let a;
  t[3] !== s || t[4] !== o ? (a = (u, h) => {
    const p = s?.(u, h),
      g = o?.resolve(u),
      f = g != null ? pb(ki, {
        "aria-hidden": !0,
        color: g.icon.color,
        name: g.icon.name,
        style: vX
      }) : p?.icon;
    return {
      variant: "link",
      content: p?.content ?? h,
      wrapAnchor: p?.wrapAnchor,
      icon: f != null ? XJf(f) : void 0
    };
  }, t[3] = s, t[4] = o, t[5] = a) : a = t[5];
  let c;
  t[6] !== n ? (c = pb(nB, {
    size: "sm",
    gfm: !1,
    singleLine: !0,
    stylexStyles: zsu.markdown,
    children: n
  }), t[6] = n, t[7] = c) : c = t[7];
  let l;
  return t[8] !== a || t[9] !== c ? (l = pb(UEn, {
    renderLinkContent: a,
    children: c
  }), t[8] = a, t[9] = c, t[10] = l) : l = t[10], l;
}
function QJf(e) {
  for (const t of e) if (t.kind === "image") return t.dataUri;
}
function JJf(e) {
  const t = [];
  for (const n of e) {
    if (n.kind !== "text") continue;
    const i = n.text.trim();
    if (i.startsWith("{") && i.includes('"type"')) try {
      if (JSON.parse(i).type === "metadata") continue;
    } catch {}
    t.push(n.text);
  }
  return t.length > 0 ? t.join(`
`) : void 0;
}
function eev(e) {
  return e?.filter(t => !J1f(t.label));
}
function tev({
  derivedCandidates: e,
  hostCandidates: t
}) {
  return eev(t ?? e);
}
function nev(e) {
  const t = tBi(9),
    {
      vm: n,
      loading: i,
      startedAtMs: r
    } = e,
    s = n.case === "awaitToolCall" ? n : void 0,
    o = i,
    a = s?.blockUntilMs,
    c = o && a !== void 0 && a > 0,
    l = ZOs(c),
    u = QOs(c, r);
  let h;
  t[0] !== l || t[1] !== u || t[2] !== s || t[3] !== i ? (h = s ? N_e({
    vm: s,
    loading: i,
    nowMs: l,
    startedAtMs: u
  }) : void 0, t[0] = l, t[1] = u, t[2] = s, t[3] = i, t[4] = h) : h = t[4];
  const p = h,
    g = p?.action ?? "Waited",
    f = p?.details ?? "";
  let v;
  return t[5] !== i || t[6] !== g || t[7] !== f ? (v = pb(r0, {
    action: g,
    details: f,
    loading: i
  }), t[5] = i, t[6] = g, t[7] = f, t[8] = v) : v = t[8], v;
}
function Vsu(e) {
  const t = tBi(11),
    {
      approval: n,
      approvalReason: i,
      callId: r,
      toolCallVm: s
    } = e;
  let o;
  t[0] !== e ? (o = pb(iev, {
    ...e
  }), t[0] = e, t[1] = o) : o = t[1];
  const a = o,
    c = s.case === "shellToolCall";
  if (n?.status === "pending" && r !== void 0 && !c) {
    let l;
    t[2] !== s.case ? (l = Fiu(s.case), t[2] = s.case, t[3] = l) : l = t[3];
    const u = s.case === "readToolCall" ? "Allow" : void 0;
    let h;
    return t[4] !== n || t[5] !== i || t[6] !== a || t[7] !== r || t[8] !== l || t[9] !== u ? (h = pb(Csu, {
      approval: n,
      approvalReason: i,
      callId: r,
      hideReasonWhenAllowlistMode: l,
      runLabel: u,
      children: a
    }), t[4] = n, t[5] = i, t[6] = a, t[7] = r, t[8] = l, t[9] = u, t[10] = h) : h = t[10], h;
  }
  return a;
}
function iev(e) {
  const t = tBi(204),
    {
      toolCallVm: n,
      callId: i,
      loading: r,
      startedAtMs: s,
      hasError: o,
      approval: a,
      approvalReason: c,
      editToolCallDisplay: l,
      mcpToolDisplay: u,
      subagentConversation: h,
      renderStep: p,
      onFileClick: g,
      onUrlClick: f,
      onNestedToolExpand: v,
      defaultExpanded: b,
      showBackgroundNudge: y,
      backgroundNudgeDelayMs: w,
      onSendToBackground: E,
      showMcpToolDescription: x
    } = e,
    A = r === void 0 ? !1 : r,
    M = b === void 0 ? !1 : b,
    D = x === void 0 ? !1 : x,
    {
      conversationDensity: L,
      lineTokenizer: O,
      onFileReferenceContextMenu: F,
      onLinkTargetContextMenu: H,
      resolveMcpToolTitle: B,
      resolveMcpToolDisplay: G
    } = HE();
  let j;
  t[0] !== F ? (j = (oe, ce) => {
    F?.(oe.nativeEvent, ce);
  }, t[0] = F, t[1] = j) : j = t[1];
  const z = F ? j : void 0;
  let Y;
  t[2] !== f ? (Y = oe => f ? ce => {
    f(ce), oe();
  } : void 0, t[2] = f, t[3] = Y) : Y = t[3];
  const Z = Y;
  let X;
  t[4] !== H ? (X = oe => H ? (ce, le) => {
    H(ce.nativeEvent, {
      kind: "url",
      href: le,
      open: oe ? () => oe(le) : void 0
    });
  } : void 0, t[4] = H, t[5] = X) : X = t[5];
  const K = X;
  let Q;
  t[6] !== L ? (Q = MJl(L), t[6] = L, t[7] = Q) : Q = t[7];
  const te = Q,
    ee = n;
  let ne;
  if (t[8] !== a || t[9] !== c || t[10] !== w || t[11] !== i || t[12] !== te || t[13] !== L || t[14] !== M || t[15] !== l?.afterContent || t[16] !== l?.beforeContent || t[17] !== l?.isNewFile || t[18] !== l?.precomputedDiff || t[19] !== o || t[20] !== O || t[21] !== A || t[22] !== u || t[23] !== g || t[24] !== z || t[25] !== v || t[26] !== E || t[27] !== p || t[28] !== G || t[29] !== B || t[30] !== y || t[31] !== D || t[32] !== s || t[33] !== h || t[34] !== Z || t[35] !== K || t[36] !== ee) {
    ne = Symbol.for("react.early_return_sentinel");
    e: {
      const oe = o ?? (!A && KQe(ee)),
        {
          action: ce,
          details: le,
          mcp: ue,
          loading: de
        } = N_e({
          vm: ee,
          loading: A,
          hasError: oe,
          startedAtMs: s
        }),
        pe = de ?? A,
        fe = a?.status === "pending",
        me = fe ? "detailed" : L,
        Ce = ZFi(ee);
      if (!fe && Ce) {
        ne = pb(r0, {
          action: ce,
          details: le,
          loading: pe
        });
        break e;
      }
      switch (ee.case) {
        case "awaitToolCall":
          {
            let ye;
            t[38] !== A || t[39] !== s || t[40] !== ee ? (ye = pb(nev, {
              vm: ee,
              loading: A,
              startedAtMs: s
            }), t[38] = A, t[39] = s, t[40] = ee, t[41] = ye) : ye = t[41], ne = ye;
            break e;
          }
        case "deleteToolCall":
          {
            const ye = ee;
            if (fe) {
              const Re = ye.argsPath ?? "";
              let Ne;
              t[42] !== g || t[43] !== z || t[44] !== Re ? (Ne = pb(Nsu, {
                toolCase: "deleteToolCall",
                path: Re,
                onFileClick: g,
                onFileContextMenu: z
              }), t[42] = g, t[43] = z, t[44] = Re, t[45] = Ne) : Ne = t[45], ne = Ne;
              break e;
            }
            if (ye.outcome.resultCase === "success") {
              const Re = ye.path || "file",
                Ne = ye.beforeContent ?? "",
                Ke = gqf(Ne);
              let qe;
              t[46] !== Ke ? (qe = Ke > 0 ? {
                additions: 0,
                deletions: Ke
              } : void 0, t[46] = Ke, t[47] = qe) : qe = t[47];
              let je;
              t[48] !== Ne || t[49] !== M || t[50] !== me || t[51] !== O || t[52] !== A || t[53] !== g || t[54] !== z || t[55] !== v || t[56] !== Re || t[57] !== qe ? (je = pb(x2s, {
                path: Re,
                beforeContent: Ne,
                afterContent: "",
                lineTokenizer: O,
                statsOverride: qe,
                defaultExpanded: M,
                loading: A,
                onExpand: v,
                onFileClick: g,
                conversationDensity: me,
                toolCallKind: "delete",
                onFileContextMenu: z
              }), t[48] = Ne, t[49] = M, t[50] = me, t[51] = O, t[52] = A, t[53] = g, t[54] = z, t[55] = v, t[56] = Re, t[57] = qe, t[58] = je) : je = t[58], ne = je;
              break e;
            }
            ne = pb(r0, {
              action: ce,
              details: le,
              loading: A
            });
            break e;
          }
        case "editToolCall":
          {
            const ye = ee;
            if (fe) {
              const Re = l?.isNewFile ?? ye.isNewFile,
                Ne = ye.argsPath ?? "";
              let Ke;
              t[59] !== g || t[60] !== z || t[61] !== Ne || t[62] !== Re ? (Ke = pb(Nsu, {
                toolCase: "editToolCall",
                isNewFile: Re,
                path: Ne,
                onFileClick: g,
                onFileContextMenu: z
              }), t[59] = g, t[60] = z, t[61] = Ne, t[62] = Re, t[63] = Ke) : Ke = t[63], ne = Ke;
              break e;
            }
            if (ye.outcome.resultCase === "success") {
              const Re = ye.path || "file",
                Ne = l?.beforeContent ?? ye.beforeContent ?? "",
                Ke = l?.afterContent ?? ye.afterContent ?? "",
                qe = l?.precomputedDiff,
                je = ye.linesAdded ?? 0,
                it = ye.linesRemoved ?? 0;
              let Ge;
              t[64] !== je || t[65] !== it ? (Ge = {
                additions: je,
                deletions: it
              }, t[64] = je, t[65] = it, t[66] = Ge) : Ge = t[66];
              let Xe;
              t[67] !== M || t[68] !== me || t[69] !== ye.isNewFile || t[70] !== O || t[71] !== A || t[72] !== g || t[73] !== z || t[74] !== v || t[75] !== Ne || t[76] !== Ke || t[77] !== qe || t[78] !== Ge || t[79] !== Re ? (Xe = pb(x2s, {
                path: Re,
                beforeContent: Ne,
                afterContent: Ke,
                precomputedDiff: qe,
                lineTokenizer: O,
                statsOverride: Ge,
                defaultExpanded: M,
                loading: A,
                onExpand: v,
                onFileClick: g,
                onFileContextMenu: z,
                conversationDensity: me,
                isNewFile: ye.isNewFile
              }), t[67] = M, t[68] = me, t[69] = ye.isNewFile, t[70] = O, t[71] = A, t[72] = g, t[73] = z, t[74] = v, t[75] = Ne, t[76] = Ke, t[77] = qe, t[78] = Ge, t[79] = Re, t[80] = Xe) : Xe = t[80], ne = Xe;
              break e;
            }
            ne = pb(r0, {
              action: ce,
              details: le,
              loading: A
            });
            break e;
          }
        case "shellToolCall":
          {
            const ye = ee,
              ke = ye.command;
            if (Mnu(ke) && !fe) {
              let rt;
              t[81] !== ke ? (rt = ke.length > 60 ? `${ke.slice(0, 57)}...` : ke, t[81] = ke, t[82] = rt) : rt = t[82], ne = pb(r0, {
                action: ce,
                details: rt,
                loading: A
              });
              break e;
            }
            const Re = ye.description,
              Ne = te,
              Ke = ye.commandSummary,
              qe = ye.allowlistCandidates;
            let je;
            t[83] !== a || t[84] !== qe ? (je = a === void 0 ? void 0 : {
              ...a,
              allowlistCandidates: tev({
                derivedCandidates: qe,
                hostCandidates: a.allowlistCandidates
              })
            }, t[83] = a, t[84] = qe, t[85] = je) : je = t[85];
            const it = je;
            let Ge = "",
              Xe;
            const Be = ye.result;
            Be.resultCase === "success" ? (Ge = Be.output, A || (Xe = Be.exitCode)) : Be.resultCase === "failure" ? (Ge = Be.output, Xe = Be.exitCode) : Be.resultCase === "timeout" ? Ge = `Command timed out after ${Be.timeoutMs}ms` : Be.resultCase === "rejected" ? Ge = Be.reason : (Be.resultCase === "spawnError" || Be.resultCase === "permissionDenied") && (Ge = Be.error);
            let dt, et, Qe;
            t[86] === Symbol.for("react.memo_cache_sentinel") ? (dt = pb(r7t.Header, {}), et = pb(r7t.Output, {}), Qe = pb(r7t.ApprovalRow, {}), t[86] = dt, t[87] = et, t[88] = Qe) : (dt = t[86], et = t[87], Qe = t[88]);
            let lt;
            t[89] !== w || t[90] !== E || t[91] !== y ? (lt = y && E ? pb(r7t.BackgroundNudge, {
              onSendToBackground: E,
              delayMs: w
            }) : null, t[89] = w, t[90] = E, t[91] = y, t[92] = lt) : lt = t[92];
            let xe;
            t[93] !== c || t[94] !== i || t[95] !== ke || t[96] !== Ke || t[97] !== M || t[98] !== it || t[99] !== Xe || t[100] !== A || t[101] !== v || t[102] !== Ge || t[103] !== Ne || t[104] !== Re || t[105] !== s || t[106] !== lt ? (xe = jsu(r7t.Root, {
              command: ke,
              output: Ge,
              exitCode: Xe,
              loading: A,
              callId: i,
              startedAtMs: s,
              shellBubbleId: i,
              approval: it,
              approvalReason: c,
              description: Re,
              commandSummary: Ke,
              defaultExpanded: M,
              compact: Ne,
              onExpand: v,
              children: [dt, et, Qe, lt]
            }), t[93] = c, t[94] = i, t[95] = ke, t[96] = Ke, t[97] = M, t[98] = it, t[99] = Xe, t[100] = A, t[101] = v, t[102] = Ge, t[103] = Ne, t[104] = Re, t[105] = s, t[106] = lt, t[107] = xe) : xe = t[107], ne = xe;
            break e;
          }
        case "taskToolCall":
          {
            let ye;
            t[108] !== A || t[109] !== p || t[110] !== h || t[111] !== ee ? (ye = pb(eJf, {
              vm: ee,
              loading: A,
              subagentConversation: h,
              renderStep: p
            }), t[108] = A, t[109] = p, t[110] = h, t[111] = ee, t[112] = ye) : ye = t[112], ne = ye;
            break e;
          }
        case "updateTodosToolCall":
          {
            let ye;
            t[113] !== A || t[114] !== ee ? (ye = JNs(ee, A), t[113] = A, t[114] = ee, t[115] = ye) : ye = t[115];
            const ke = ye,
              Re = ke.details || void 0;
            let Ne;
            t[116] !== A || t[117] !== ke.action || t[118] !== Re ? (Ne = pb(Qee, {
              action: ke.action,
              details: Re,
              expandable: !1,
              loading: A
            }), t[116] = A, t[117] = ke.action, t[118] = Re, t[119] = Ne) : Ne = t[119], ne = Ne;
            break e;
          }
        case "readToolCall":
          {
            const ye = ee.path,
              ke = ee.displayRange;
            let Re;
            t[120] !== ke || t[121] !== A || t[122] !== g || t[123] !== ye ? (Re = !A && ye !== void 0 && g ? () => g(ye, ke) : void 0, t[120] = ke, t[121] = A, t[122] = g, t[123] = ye, t[124] = Re) : Re = t[124];
            const Ne = Re;
            let Ke;
            t[125] !== z || t[126] !== ye ? (Ke = ye !== void 0 && z ? qe => z(qe, ye) : void 0, t[125] = z, t[126] = ye, t[127] = Ke) : Ke = t[127], ne = pb(r0, {
              action: ce,
              details: fe ? ye : le,
              loading: A,
              onClick: Ne,
              onContextMenu: Ke
            });
            break e;
          }
        case "readMcpResourceToolCall":
          {
            let ye;
            t[128] !== o || t[129] !== A || t[130] !== g || t[131] !== s || t[132] !== ee ? (ye = pb(Osu, {
              hasError: o,
              loading: A,
              onFileClick: g,
              startedAtMs: s,
              vm: ee
            }), t[128] = o, t[129] = A, t[130] = g, t[131] = s, t[132] = ee, t[133] = ye) : ye = t[133], ne = ye;
            break e;
          }
        case "grepToolCall":
          {
            const ye = ee;
            let ke;
            t[134] !== ye || t[135] !== g || t[136] !== z ? (ke = Re => pb(bJf, {
              vm: ye,
              onFileClick: g ? (Ne, Ke) => {
                g(Ne, Ke), Re();
              } : void 0,
              onFileContextMenu: z
            }), t[134] = ye, t[135] = g, t[136] = z, t[137] = ke) : ke = t[137], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "globToolCall":
          {
            const ye = ee;
            let ke;
            t[138] !== ye || t[139] !== g || t[140] !== z ? (ke = Re => pb(fJf, {
              vm: ye,
              onFileClick: g ? Ne => {
                g(Ne), Re();
              } : void 0,
              onFileContextMenu: z
            }), t[138] = ye, t[139] = g, t[140] = z, t[141] = ke) : ke = t[141], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "lsToolCall":
          {
            const ye = ee;
            let ke;
            t[142] !== ye || t[143] !== g || t[144] !== z ? (ke = Re => pb(kJf, {
              vm: ye,
              onFileClick: g ? Ne => {
                g(Ne), Re();
              } : void 0,
              onFileContextMenu: z
            }), t[142] = ye, t[143] = g, t[144] = z, t[145] = ke) : ke = t[145], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "semSearchToolCall":
          {
            const ye = ee;
            let ke;
            t[146] !== g || t[147] !== z || t[148] !== ye ? (ke = Re => pb(PJf, {
              vm: ye,
              onFileClick: g ? Ne => {
                g(Ne), Re();
              } : void 0,
              onFileContextMenu: z
            }), t[146] = g, t[147] = z, t[148] = ye, t[149] = ke) : ke = t[149], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "webSearchToolCall":
          {
            const ye = ee;
            if (fe) {
              ne = pb(r0, {
                action: le ? "Search web:" : "Search web",
                details: le
              });
              break e;
            }
            let ke;
            t[150] !== Z || t[151] !== K || t[152] !== ye ? (ke = Re => {
              const Ne = Z(Re);
              return pb(WJf, {
                vm: ye,
                onUrlClick: Ne,
                onUrlContextMenu: K(Ne)
              });
            }, t[150] = Z, t[151] = K, t[152] = ye, t[153] = ke) : ke = t[153], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "webFetchToolCall":
          {
            const ye = ee;
            let ke;
            t[154] !== Z || t[155] !== K || t[156] !== ye ? (ke = Re => {
              const Ne = Z(Re);
              return pb(BJf, {
                vm: ye,
                onUrlClick: Ne,
                onUrlContextMenu: K(Ne)
              });
            }, t[154] = Z, t[155] = K, t[156] = ye, t[157] = ke) : ke = t[157], ne = pb(tSt, {
              action: ce,
              details: le,
              loading: A,
              children: ke
            });
            break e;
          }
        case "readLintsToolCall":
          {
            const ye = ee;
            let ke = ce,
              Re = le,
              Ne = !1;
            const Ke = ye?.outcome.resultCase === "success";
            if (!A && !oe && Ke) {
              const je = ye.totalDiagnostics || (ye.diagnostics?.length ?? 0);
              je === 0 ? (ke = "No linter errors", Re = void 0, Ne = !0) : (ke = "Found", Re = `${je} error${je === 1 ? "" : "s"}`);
            }
            let qe;
            t[158] !== ye || t[159] !== Ne || t[160] !== g || t[161] !== z ? (qe = Ne || !ye ? void 0 : je => pb(RJf, {
              vm: ye,
              onFileClick: g ? (it, Ge) => {
                g(it, Ge), je();
              } : void 0,
              onFileContextMenu: z
            }), t[158] = ye, t[159] = Ne, t[160] = g, t[161] = z, t[162] = qe) : qe = t[162], ne = pb(tSt, {
              action: ke,
              details: Re,
              loading: A,
              children: qe
            });
            break e;
          }
        case "getMcpToolsToolCall":
          {
            ne = pb(r0, {
              action: ce,
              details: le,
              loading: A
            });
            break e;
          }
        case "mcpToolCall":
          {
            const ye = ee,
              ke = W8t(ye);
            if (G8t(ke)) {
              const rt = ye.result?.resultCase === "success" ? ye.result.content : void 0;
              let Ue;
              t[163] !== rt ? (Ue = rt ? QJf(rt) : void 0, t[163] = rt, t[164] = Ue) : Ue = t[164];
              const mt = Ue;
              let at;
              t[165] !== rt ? (at = rt ? JJf(rt) : void 0, t[165] = rt, t[166] = at) : at = t[166];
              const Je = at;
              if (mt !== void 0 || Je !== void 0) {
                let Ot;
                t[167] !== g || t[168] !== z || t[169] !== mt || t[170] !== Je ? (Ot = Tt => pb(EJf, {
                  screenshotDataUri: mt,
                  textContent: Je,
                  onFileClick: g ? (Wt, Ht) => {
                    g(Wt, Ht), Tt();
                  } : void 0,
                  onFileContextMenu: z
                }), t[167] = g, t[168] = z, t[169] = mt, t[170] = Je, t[171] = Ot) : Ot = t[171], ne = pb(NQf, {
                  action: ce,
                  details: le,
                  loading: A,
                  children: Ot
                });
                break e;
              }
              ne = pb(r0, {
                action: ce,
                details: le,
                loading: A
              });
              break e;
            }
            const Re = ye.providerIdentifier,
              Ne = ye.toolName || ye.rawName;
            let Ke;
            t[172] !== Re || t[173] !== u || t[174] !== Ne || t[175] !== ye.transcriptDisplay || t[176] !== G ? (Ke = u ?? ye.transcriptDisplay ?? (Re && Ne ? G?.(Re, Ne) : void 0), t[172] = Re, t[173] = u, t[174] = Ne, t[175] = ye.transcriptDisplay, t[176] = G, t[177] = Ke) : Ke = t[177];
            const qe = Ke;
            if (qe) {
              const rt = A ? qe.loading : oe ? qe.error : qe.success;
              let Ue;
              t[178] !== rt || t[179] !== A ? (Ue = pb(r0, {
                action: pb(ZJf, {
                  label: rt,
                  shimmer: A
                }),
                tone: "dimmed"
              }), t[178] = rt, t[179] = A, t[180] = Ue) : Ue = t[180], ne = Ue;
              break e;
            }
            const je = D && !fe && ue ? ye.description?.trim() : void 0,
              it = ue ? B?.(ue.serverName, ue.toolName) ?? ue.toolName : void 0,
              Ge = je || (ue ? pb(Dsu, {
                toolName: it ?? ue.toolName,
                serverName: ue.serverName
              }) : le),
              Xe = je ? void 0 : ce,
              Be = ye.serverIdentifier ?? ye.providerIdentifier;
            let dt;
            t[181] !== Be ? (dt = pb(W3i, {
              serverId: Be
            }), t[181] = Be, t[182] = dt) : dt = t[182];
            let et;
            t[183] !== A || t[184] !== Ge || t[185] !== Xe || t[186] !== dt ? (et = pb(r0, {
              action: Xe,
              details: Ge,
              icon: dt,
              loading: A
            }), t[183] = A, t[184] = Ge, t[185] = Xe, t[186] = dt, t[187] = et) : et = t[187];
            const Qe = et;
            let lt;
            t[188] !== ye.args || t[189] !== fe ? (lt = fe ? Rsu(ye.args) : "", t[188] = ye.args, t[189] = fe, t[190] = lt) : lt = t[190];
            const xe = lt;
            if (xe.length > 0) {
              let rt;
              t[191] !== xe ? (rt = pb(UQf, {
                json: xe
              }), t[191] = xe, t[192] = rt) : rt = t[192];
              let Ue;
              t[193] !== Qe || t[194] !== rt ? (Ue = jsu(YJf, {
                children: [Qe, rt]
              }), t[193] = Qe, t[194] = rt, t[195] = Ue) : Ue = t[195], ne = Ue;
              break e;
            }
            ne = Qe;
            break e;
          }
        case "reflectToolCall":
          {
            let ye;
            t[196] !== ce || t[197] !== le || t[198] !== A ? (ye = pb(r0, {
              action: ce,
              details: le,
              loading: A
            }), t[196] = ce, t[197] = le, t[198] = A, t[199] = ye) : ye = t[199], ne = ye;
            break e;
          }
        default:
          {
            let ye;
            t[200] !== ce || t[201] !== le || t[202] !== pe ? (ye = pb(r0, {
              action: ce,
              details: le,
              loading: pe
            }), t[200] = ce, t[201] = le, t[202] = pe, t[203] = ye) : ye = t[203], ne = ye;
            break e;
          }
      }
    }
    t[8] = a, t[9] = c, t[10] = w, t[11] = i, t[12] = te, t[13] = L, t[14] = M, t[15] = l?.afterContent, t[16] = l?.beforeContent, t[17] = l?.isNewFile, t[18] = l?.precomputedDiff, t[19] = o, t[20] = O, t[21] = A, t[22] = u, t[23] = g, t[24] = z, t[25] = v, t[26] = E, t[27] = p, t[28] = G, t[29] = B, t[30] = y, t[31] = D, t[32] = s, t[33] = h, t[34] = Z, t[35] = K, t[36] = ee, t[37] = ne;
  } else ne = t[37];
  if (ne !== Symbol.for("react.early_return_sentinel")) return ne;
}
var qsu,
  zsu,
  Ksu = W({
    "ToolCallRenderer.js"() {
      "use strict";

      I(), $En(), WEn(), zQe(), yN(), Nyt(), Sqf(), Pnu(), Msu(), Psu(), G3i(), zQf(), Fsu(), DZf(), Byt(), rJf(), Isu(), Uxn(), OQf(), oJe(), Yse(), YFi(), xde(), vJf(), yJf(), wJf(), xJf(), MJf(), LJf(), UJf(), GJf(), JOs(), ip(), xX(), LFl(), P_e(), qsu = /\[[^\]]*\]\([^)]*\)/, zsu = {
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
function rev(e) {
  const t = e?.trim();
  if (!t || !t.startsWith(eFs)) return;
  const n = t.slice(eFs.length).trim();
  return n.length > 0 ? n : void 0;
}