function e5s() {
  const t = PyC(6),
    e = VKv(),
    n = KKv(),
    i = t7e(),
    {
      teamId: r,
      team: s
    } = wDe();
  let o;
  return t[0] !== i || t[1] !== e || t[2] !== s?.role || t[3] !== n || t[4] !== r ? (o = e && n && !i && MyC(r, s?.role), t[0] = i, t[1] = e, t[2] = s?.role, t[3] = n, t[4] = r, t[5] = o) : o = t[5], o;
}
var t5s = L({
  "use-cloud-agents-eligible.react.js"() {
    "use strict";

    E(), Mu(), n7e(), i7e(), CKe();
  }
});
import { c as DyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as NyC } from "./react-runtime/react/esm-index-production.js";
function LyC() {
  const t = Qe(Kce);
  return zu(t.inflightMigrationSourceAgentIds);
}
function ZJv(t, e) {
  const n = DyC(6),
    i = Qe(Kce);
  let r;
  n[0] !== i.inflightMigrationSourceAgentIds ? (r = l => {
    const c = i.inflightMigrationSourceAgentIds.onChange(l);
    return () => c.dispose();
  }, n[0] = i.inflightMigrationSourceAgentIds, n[1] = r) : r = n[1];
  const s = r;
  let o;
  n[2] !== i.inflightMigrationSourceAgentIds.value || n[3] !== t || n[4] !== e ? (o = () => {
    const l = i.inflightMigrationSourceAgentIds.value;
    return l.has(t) || e !== void 0 && l.has(e);
  }, n[2] = i.inflightMigrationSourceAgentIds.value, n[3] = t, n[4] = e, n[5] = o) : o = n[5];
  const a = o;
  return NyC(s, a, a);
}
function JJv(t) {
  return ZJv(t);
}
var n5s = L({
  "use-inflight-migration-agent-ids.react.js"() {
    "use strict";

    E(), C1e(), kd(), Yn();
  }
});
import { useEffect as OyC, useMemo as ee_, useState as te_ } from "./react-runtime/react/esm-index-production.js";
function ne_(t) {
  const e = [],
    n = new Set();
  for (const i of t) {
    if (!lS(i)) continue;
    const r = FNn(i.remoteAuthority);
    if (r && !n.has(r) && (n.add(r), e.push(r)), e.length >= i5s) break;
  }
  return e;
}
function FyC() {
  const t = Qe(a_),
    e = Qe(r9),
    n = Qe(LP),
    i = zAt(),
    r = zu(n.recentlyOpenedWorkspaceProjects),
    s = ee_(() => ne_(i), [i]),
    o = ee_(() => ne_(r), [r]),
    [a, l] = te_(0),
    c = `${s.join("\0")}::${o.join("\0")}::${String(a)}`,
    [u, d] = te_(void 0),
    h = u?.hosts ?? [],
    p = u?.recentHosts ?? [],
    f = u === void 0 || u.key !== c;
  return OyC(() => {
    let g = !1;
    return (async () => {
      try {
        const _ = e.userHome({
            preferLocal: !0
          }),
          b = new Set(),
          y = new Set(),
          S = [],
          k = new Set(),
          w = N => {
            !N || k.has(N) || (k.add(N), S.push(N));
          };
        for (const N of s) if (w(N), S.length >= i5s) break;
        for (const N of o) if (w(N), S.length >= i5s) break;
        const T = (N, O) => N.startsWith("~/") || N === "~" ? js(_, N.slice(N === "~" ? 1 : 2)) : N.startsWith("/") ? st.file(N) : js(O, "..", N),
          I = async N => {
            const O = N.toString();
            if (!y.has(O)) {
              y.add(O);
              try {
                const j = (await t.readFile(N)).value.toString().split(/\r?\n/);
                for (const $ of j) {
                  const H = $.trim();
                  if (!H || H.startsWith("#")) continue;
                  const W = /^Include\s+(.+)$/i.exec(H);
                  if (W) {
                    const K = W[1].trim(),
                      G = T(K, N);
                    await I(G);
                    continue;
                  }
                  const z = /^Host\s+(.+)$/i.exec(H);
                  if (z) {
                    const K = z[1].split(/\s+/);
                    for (const G of K) !G || G.startsWith("!") || G.includes("*") || G.includes("?") || b.add(G);
                  }
                }
              } catch {}
            }
          },
          A = js(_, ".ssh", "config");
        await I(A);
        const P = Array.from(b).sort((N, O) => N.localeCompare(O)),
          M = [...S, ...P.filter(N => !k.has(N))];
        if (g) return;
        d({
          key: c,
          hosts: M,
          recentHosts: S
        });
      } catch (_) {
        if (g) return;
        console.error("[useSshHosts] Failed to load SSH hosts:", _), d({
          key: c,
          hosts: [],
          recentHosts: []
        });
      }
    })(), () => {
      g = !0;
    };
  }, [t, c, e, s, o]), {
    hosts: h,
    recentHosts: p,
    isLoading: f,
    refresh: () => l(g => g + 1)
  };
}
var i5s,
  ByC = L({
    "use-ssh-hosts.react.js"() {
      "use strict";

      E(), q$(), Rr(), Sn(), vv(), O_(), ire(), mm(), kd(), $X(), Yn(), i5s = 6;
    }
  });
import { c as UyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as uPt, jsxs as ie_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jyC(t) {
  const e = UyC(11),
    {
      logText: n,
      initializing: i,
      scrollAreaHeight: r
    } = t,
    s = n === void 0 ? "" : n,
    o = i === void 0 ? !1 : i,
    a = r === void 0 ? 240 : r,
    l = s.trim().length > 0;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-l56j7k glass-ehausa glass-1ficeh5 glass-98rzlu glass-178xt8z glass-13fuv20 glass-1aeic0j"
  }, e[0] = c) : c = e[0];
  const u = c;
  let d;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-98rzlu glass-178xt8z glass-13fuv20 glass-1aeic0j"
  }, e[1] = d) : d = e[1];
  const h = d;
  let p;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-euugli"
  }, e[2] = p) : p = e[2];
  const f = p;
  if (o && s === "") {
    let b;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = ie_("div", {
      className: u.className,
      style: u.style,
      children: [uPt(Ig, {
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      }), uPt(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Initializing"
      })]
    }), e[3] = b) : b = e[3], b;
  }
  if (!l) {
    let b;
    return e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = ie_("div", {
      className: u.className,
      style: u.style,
      children: [uPt(Ig, {
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      }), uPt(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Waiting for logs"
      })]
    }), e[4] = b) : b = e[4], b;
  }
  let g;
  e[5] !== s ? (g = uPt("div", {
    className: f.className,
    style: f.style,
    children: uPt(B_a, {
      code: s,
      language: "plaintext",
      sync: !0
    })
  }), e[5] = s, e[6] = g) : g = e[6];
  let _;
  return e[7] !== s.length || e[8] !== a || e[9] !== g ? (_ = uPt("div", {
    className: h.className,
    style: h.style,
    children: uPt(Uf, {
      height: a,
      direction: "both",
      autoScrollToBottom: !0,
      scrollTrigger: s.length,
      children: g
    })
  }), e[7] = s.length, e[8] = a, e[9] = g, e[10] = _) : _ = e[10], _;
}
var $yC = L({
  "connecting-step.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function re_() {
  return typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}
function HyC() {
  return re_() ? "\u2318\u23CE" : "^\u23CE";
}
function se_(t) {
  return re_() ? t.metaKey : t.ctrlKey;
}
function oe_(t) {
  const {
    currentStepId: e,
    hostname: n,
    connectionFailed: i = !1,
    connectionType: r = "ssh"
  } = t;
  switch (e) {
    case "host":
      return null;
    case "connecting":
      return i ? `Failed to connect to ${n}. Check the logs below for details.` : r === "wsl" ? `Establishing WSL connection to ${n}\u2026` : `Establishing SSH connection to ${n}\u2026`;
    case "folder":
      return null;
    default:
      return e;
  }
}
var ae_,
  le_,
  vmc,
  AFn = L({
    "remote-connect-view.types.js"() {
      "use strict";

      E(), ae_ = [{
        id: "host",
        label: "Host"
      }, {
        id: "connecting",
        label: "Connect"
      }, {
        id: "folder",
        label: "Folder"
      }], le_ = "\u23CE", vmc = 10;
    }
  });
import { c as WyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as dPt, jsxs as _mc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GyC(t) {
  const e = WyC(31);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-h8yej3"
  }, e[0] = n) : n = e[0];
  const i = n;
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-8x9d4c"
  }, e[1] = r) : r = e[1];
  const s = r;
  switch (t.currentStepId) {
    case "connecting":
      {
        const o = t.connectingRegretLabel ?? (t.connectionFailed ? "Back" : "Cancel");
        let a;
        e[2] !== t.onCancelConnection || e[3] !== o ? (a = dPt(Fn, {
          kbs: "Esc",
          onClick: t.onCancelConnection,
          size: "md",
          variant: "ghost",
          children: o
        }), e[2] = t.onCancelConnection, e[3] = o, e[4] = a) : a = e[4];
        let l;
        e[5] !== t.copyLogsButtonLabel || e[6] !== t.onCopyLogs || e[7] !== t.showCopyLogsButton ? (l = t.showCopyLogsButton && dPt(Fn, {
          onClick: t.onCopyLogs,
          size: "md",
          variant: "secondary",
          children: t.copyLogsButtonLabel
        }), e[5] = t.copyLogsButtonLabel, e[6] = t.onCopyLogs, e[7] = t.showCopyLogsButton, e[8] = l) : l = e[8];
        let c;
        e[9] !== t.connectingSecondary ? (c = t.connectingSecondary !== void 0 && dPt(Fn, {
          onClick: t.connectingSecondary.onClick,
          size: "md",
          variant: "secondary",
          children: t.connectingSecondary.label
        }), e[9] = t.connectingSecondary, e[10] = c) : c = e[10];
        let u;
        e[11] !== l || e[12] !== c ? (u = _mc("div", {
          className: s.className,
          style: s.style,
          children: [l, c]
        }), e[11] = l, e[12] = c, e[13] = u) : u = e[13];
        let d;
        return e[14] !== a || e[15] !== u ? (d = dPt(u9r, {
          children: _mc("div", {
            className: i.className,
            style: i.style,
            children: [a, u]
          })
        }), e[14] = a, e[15] = u, e[16] = d) : d = e[16], d;
      }
    case "folder":
      {
        const o = i.className,
          a = i.style;
        let l;
        e[17] !== t.folderBackLabel || e[18] !== t.onFolderBack ? (l = t.onFolderBack !== void 0 ? dPt(Fn, {
          kbs: "Esc",
          onClick: t.onFolderBack,
          size: "md",
          variant: "ghost",
          children: t.folderBackLabel ?? "Back"
        }) : null, e[17] = t.folderBackLabel, e[18] = t.onFolderBack, e[19] = l) : l = e[19];
        const c = s.className,
          u = s.style,
          d = t.folderOpenDisabled === !0;
        let h;
        e[20] === Symbol.for("react.memo_cache_sentinel") ? (h = HyC(), e[20] = h) : h = e[20];
        let p;
        e[21] !== t ? (p = b => {
          b.key !== "Enter" || t.folderOpenDisabled === !0 || !se_(b) || (b.preventDefault(), b.stopPropagation(), t.onOpen());
        }, e[21] = t, e[22] = p) : p = e[22];
        const f = t.folderOpenLabel ?? "Open";
        let g;
        e[23] !== t.onOpen || e[24] !== f || e[25] !== d || e[26] !== p ? (g = dPt("div", {
          className: c,
          style: u,
          children: dPt(Fn, {
            disabled: d,
            kbs: h,
            onClick: t.onOpen,
            onKeyDown: p,
            size: "md",
            variant: "primary",
            children: f
          })
        }), e[23] = t.onOpen, e[24] = f, e[25] = d, e[26] = p, e[27] = g) : g = e[27];
        let _;
        return e[28] !== g || e[29] !== l ? (_ = dPt(u9r, {
          children: _mc("div", {
            className: o,
            style: a,
            children: [l, g]
          })
        }), e[28] = g, e[29] = l, e[30] = _) : _ = e[30], _;
      }
    default:
      return t;
  }
}
var qyC = L({
  "dialog-footer.react.js"() {
    "use strict";

    E(), Rt(), AFn();
  }
});
import { c as zyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ce_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function VyC(t) {
  const e = zyC(12),
    {
      steps: n,
      currentStepId: i,
      connectionFailed: r,
      connectionType: s,
      hostname: o
    } = t,
    a = r === void 0 ? !1 : r,
    l = s === void 0 ? "ssh" : s;
  let c;
  e[0] !== i ? (c = S => S.id === i, e[0] = i, e[1] = c) : c = e[1];
  const u = n.findIndex(c),
    h = `Step ${(u >= 0 ? u : 0) + 1} of ${n.length}`;
  let p;
  e: switch (i) {
    case "host":
      {
        p = l === "wsl" ? "Connect via WSL" : "Connect via SSH";
        break e;
      }
    case "connecting":
      {
        p = a ? "Connection Failed" : "Connecting";
        break e;
      }
    case "folder":
      {
        p = "Select Folder";
        break e;
      }
    default:
      p = i;
  }
  let f;
  e[2] !== a || e[3] !== l || e[4] !== i || e[5] !== o ? (f = oe_({
    currentStepId: i,
    hostname: o,
    connectionFailed: a,
    connectionType: l
  }), e[2] = a, e[3] = l, e[4] = i, e[5] = o, e[6] = f) : f = e[6];
  const _ = f ?? void 0;
  let b;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = ce_(g1a, {}), e[7] = b) : b = e[7];
  let y;
  return e[8] !== h || e[9] !== _ || e[10] !== p ? (y = ce_(tgi, {
    description: _,
    stepLabel: h,
    title: p,
    children: b
  }), e[8] = h, e[9] = _, e[10] = p, e[11] = y) : y = e[11], y;
}
var KyC = L({
  "dialog-header.react.js"() {
    "use strict";

    E(), Rt(), AFn();
  }
});
import { c as YyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XyC(t) {
  return !(t instanceof HTMLElement) || t.tagName === "INPUT" ? !1 : t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable || !!t.closest(ue_);
}
function QyC(t, e, n, i) {
  const r = YyC(5);
  let s;
  return r[0] !== e || r[1] !== n || r[2] !== t || r[3] !== i ? (s = o => {
    const a = t === "folder" && se_(o),
      l = t === "host" && !o.metaKey && !o.ctrlKey;
    o.key !== "Enter" || o.defaultPrevented || o.nativeEvent.isComposing || !l && !a || XyC(o.target) || (t === "host" ? e : n) || (o.preventDefault(), o.stopPropagation(), i());
  }, r[0] = e, r[1] = n, r[2] = t, r[3] = i, r[4] = s) : s = r[4], s;
}
var ue_,
  ZyC = L({
    "use-remote-connect-key-down.react.js"() {
      "use strict";

      E(), AFn(), ue_ = "button, a[href], [role='button'], [role='link'], [role='menuitem']";
    }
  });
import { c as JyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as e1C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function t1C(t) {
  const e = JyC(25);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    currentStepId: i,
    isConnectDisabled: s,
    isFolderPrimaryDisabled: a,
    onPrimaryAction: o,
    onKeyDown: l,
    children: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = a === void 0 ? !1 : a;
  let u, d, h;
  e[8] !== r ? ({
    className: u,
    style: h,
    ...d
  } = r, e[8] = r, e[9] = u, e[10] = d, e[11] = h) : (u = e[9], d = e[10], h = e[11]);
  const p = QyC(i, s, c, o);
  let f;
  e[12] !== p || e[13] !== l ? (f = k => {
    p(k), l?.(k);
  }, e[12] = p, e[13] = l, e[14] = f) : f = e[14];
  const g = f;
  let _;
  e[15] !== u ? (_ = ["ui-connect-remote-dialog", u].filter(Boolean), e[15] = u, e[16] = _) : _ = e[16];
  const b = _.join(" ");
  let y;
  e[17] !== h ? (y = {
    ...h
  }, e[17] = h, e[18] = y) : y = e[18];
  let S;
  return e[19] !== n || e[20] !== b || e[21] !== g || e[22] !== d || e[23] !== y ? (S = e1C(xr, {
    ...d,
    className: b,
    size: "xl",
    style: y,
    onKeyDown: g,
    children: n
  }), e[19] = n, e[20] = b, e[21] = g, e[22] = d, e[23] = y, e[24] = S) : S = e[24], S;
}
var n1C = L({
  "dialog-root.react.js"() {
    "use strict";

    E(), Rt(), ZyC();
  }
});
import { c as i1C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as u7e, jsxs as r5s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function r1C(t) {
  const e = t.lastIndexOf("@");
  return e <= 0 ? void 0 : t.slice(0, e).trim() || void 0;
}
function s1C(t) {
  const e = t.lastIndexOf("@");
  return e < 0 ? t : t.slice(e + 1).trim() || t;
}
function o1C({
  recentHosts: t,
  hosts: e,
  filterQuery: n
}) {
  const i = n.trim().toLowerCase(),
    r = i.length > 0,
    s = l => !r || l.toLowerCase().includes(i),
    o = new Set(),
    a = [];
  if (!r) {
    let l = 0;
    for (const c of t) {
      if (l >= vmc) break;
      o.has(c) || (o.add(c), a.push({
        host: c,
        kind: "recent"
      }), l++);
    }
  }
  for (const l of e) o.has(l) || s(l) && (o.add(l), a.push({
    host: l,
    kind: "bookmark"
  }));
  return a;
}
function a1C(t) {
  const e = i1C(48),
    {
      hostname: n,
      onHostnameChange: i,
      onConnect: r,
      onConnectToHost: s,
      hosts: o,
      recentHosts: a,
      inputId: l,
      inputRef: c,
      openSshConfigLink: u
    } = t,
    d = l === void 0 ? he_ : l;
  let h;
  e[0] !== n || e[1] !== o || e[2] !== a ? (h = o1C({
    recentHosts: a,
    hosts: o,
    filterQuery: n
  }), e[0] = n, e[1] = o, e[2] = a, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] !== n ? (f = n.trim(), e[4] = n, e[5] = f) : f = e[5];
  const g = f.length > 0,
    _ = a.length === 0 && o.length === 0,
    b = g || !_;
  let y;
  e[6] !== n ? (y = n.trim(), e[6] = n, e[7] = y) : y = e[7];
  const k = y.length === 0;
  let w;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-98rzlu glass-2lwn1j glass-9f619 glass-20eq2h"
  }, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (I = ["ui-connect-remote-host-form", T.className].filter(Boolean), e[9] = I) : I = e[9];
  const A = I.join(" ");
  let P;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-2f45yy"
  }, e[10] = P) : P = e[10];
  const M = P;
  let N;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (N = {
    className: "glass-98rzlu glass-euugli"
  }, e[11] = N) : N = e[11];
  const O = N;
  let U;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (U = {
    className: "glass-1b16gh4 glass-1sy0etr glass-11pwa6s glass-1ejq31n glass-yj58a3 glass-1qhh985 glass-gfja2r glass-972fbf glass-jbqb8w"
  }, e[12] = U) : U = e[12];
  const j = U;
  let $;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    className: "glass-1b16gh4 glass-1sy0etr glass-11pwa6s glass-1ejq31n glass-yj58a3 glass-1qhh985 glass-gfja2r glass-972fbf glass-jbqb8w"
  }, e[13] = $) : $ = e[13];
  const H = $;
  let W;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (W = {
    className: "glass-1px5tkr"
  }, e[14] = W) : W = e[14];
  const z = W;
  let K;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    className: "glass-1bitjok glass-at24cr glass-1ksdkmg glass-dj266r glass-yab65l glass-18d9i69 glass-1yxiud8 glass-exx8yu glass-170hpbr glass-ib3yfa glass-ehausa glass-6s0dn4 glass-1q0g3np glass-78zum5 glass-1b16gh4 glass-1sy0etr glass-11pwa6s glass-1ejq31n glass-yj58a3 glass-1qhh985 glass-gfja2r glass-972fbf glass-1043rbw glass-jbqb8w glass-1iuyybk glass-1heor9g glass-1ypdohk glass-dpxx8g glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t"
  }, e[15] = K) : K = e[15];
  const G = K;
  let Y;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    className: "glass-2lah0s"
  }, e[16] = Y) : Y = e[16];
  const Q = Y;
  let X;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "glass-11wthnw glass-1ja60sm glass-1yppyca glass-1cqoux5 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wd3ewq"
  }, e[17] = X) : X = e[17];
  const ee = X;
  let te;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    className: "glass-11wthnw glass-1ja60sm glass-1yppyca glass-kz0k9k glass-1y8h3ww glass-b3r6kr glass-lyipyv glass-uxw1ft glass-4b2ntj"
  }, e[18] = te) : te = e[18];
  const ie = te;
  let re;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (re = {
    className: "glass-78zum5 glass-1a02dak glass-uk3077 glass-1nhvcw1 glass-ehausa glass-nz9w4z glass-1px5tkr glass-r1yuqi"
  }, e[19] = re) : re = e[19];
  const se = re;
  let oe;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "glass-1lliihq glass-1oaxyc9 glass-euugli"
  }, e[20] = oe) : oe = e[20];
  const le = oe;
  let ce;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    className: "glass-kz0k9k glass-78zum5 glass-13a6bvl glass-193iq5w glass-euugli glass-8x9d4c"
  }, e[21] = ce) : ce = e[21];
  const ae = ce;
  let de;
  e[22] !== i ? (de = ye => i(ye.target.value), e[22] = i, e[23] = de) : de = e[23];
  let ue;
  e[24] !== n || e[25] !== d || e[26] !== c || e[27] !== de ? (ue = u7e(Fu.Root, {
    className: O.className,
    children: u7e(Fu.Input, {
      "aria-label": "SSH host",
      id: d,
      onChange: de,
      placeholder: "SSH Hostname",
      ref: c,
      value: n
    })
  }), e[24] = n, e[25] = d, e[26] = c, e[27] = de, e[28] = ue) : ue = e[28];
  let pe;
  e[29] !== k || e[30] !== r ? (pe = u7e(Fn, {
    disabled: k,
    kbs: le_,
    onClick: r,
    size: "lg",
    variant: "primary",
    children: "Connect"
  }), e[29] = k, e[30] = r, e[31] = pe) : pe = e[31];
  let me;
  e[32] !== ue || e[33] !== pe ? (me = r5s("div", {
    className: M.className,
    style: M.style,
    children: [ue, pe]
  }), e[32] = ue, e[33] = pe, e[34] = me) : me = e[34];
  let fe;
  e[35] !== s || e[36] !== p || e[37] !== b ? (fe = b ? u7e(Uf, {
    className: j.className,
    height: de_,
    viewportClassName: H.className,
    children: u7e("div", {
      className: z.className,
      style: z.style,
      children: p.map(ye => {
        const Te = s1C(ye.host),
          Ce = r1C(ye.host) ?? "SSH";
        return r5s("button", {
          "aria-label": ye.host,
          className: G.className,
          "data-host": ye.host,
          onClick: () => s(ye.host),
          style: G.style,
          type: "button",
          children: [u7e($t, {
            "aria-hidden": !0,
            className: Q.className,
            color: "tertiary",
            name: ye.kind === "recent" ? "clock" : "bookmark",
            size: "sm"
          }), u7e("span", {
            className: ee.className,
            style: ee.style,
            children: Te
          }), u7e("span", {
            className: ie.className,
            style: ie.style,
            children: Ce
          })]
        }, ye.host);
      })
    })
  }) : null, e[35] = s, e[36] = p, e[37] = b, e[38] = fe) : fe = e[38];
  let be;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (be = u7e(Jt, {
    as: "span",
    className: le.className,
    color: "quaternary",
    size: "xs",
    children: "Type in a host like user@host or select from SSH config"
  }), e[39] = be) : be = e[39];
  let ge;
  e[40] !== u ? (ge = u ? u7e("div", {
    className: ae.className,
    style: ae.style,
    children: u7e(Fn, {
      tone: "accent",
      onClick: u.onClick,
      size: "sm",
      variant: "text",
      children: u.label
    })
  }) : null, e[40] = u, e[41] = ge) : ge = e[41];
  let _e;
  e[42] !== ge ? (_e = r5s("div", {
    className: se.className,
    style: se.style,
    children: [be, ge]
  }), e[42] = ge, e[43] = _e) : _e = e[43];
  let Ee;
  return e[44] !== me || e[45] !== fe || e[46] !== _e ? (Ee = r5s("div", {
    className: A,
    style: T.style,
    children: [me, fe, _e]
  }), e[44] = me, e[45] = fe, e[46] = _e, e[47] = Ee) : Ee = e[47], Ee;
}
var de_,
  he_,
  l1C = L({
    "host-step.react.js"() {
      "use strict";

      E(), Rt(), AFn(), de_ = 200, he_ = "ui-connect-remote-host-input";
    }
  }),
  Gdt,
  s5s = L({
    "index.js"() {
      "use strict";

      E(), $yC(), qyC(), KyC(), n1C(), l1C(), AFn(), AFn(), Gdt = {
        ConnectingStep: jyC,
        DialogFooter: GyC,
        DialogHeader: VyC,
        DialogRoot: t1C,
        HostStep: a1C,
        FLOW_STEPS: ae_,
        HOST_STEP_MAX_RECENT_HOSTS: vmc
      };
    }
  }),
  hPt,
  o5s,
  p8i = L({
    "glass-output-service-proxy.js"() {
      "use strict";

      E(), Un(), kt(), aN(), aN(), hPt = Qn("glassOutputService"), o5s = class {
        constructor(t) {
          this._outputService = t;
        }
        getChannel(t) {
          return this._outputService.getChannel(t);
        }
        getChannelDescriptors() {
          return this._outputService.getChannelDescriptors();
        }
        getActiveChannel() {
          return this._outputService.getActiveChannel();
        }
        showChannel(t, e) {
          return this._outputService.showChannel(t, e);
        }
      }, o5s = Ae([F(0, KT)], o5s), Cn(hPt, o5s, 1);
    }
  });
import { c as pe_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as c1C } from "./react-runtime/react/esm-index-production.js";
import { jsx as bmc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function me_(t) {
  const e = pe_(6),
    {
      workspace: n,
      logContentRef: i,
      remoteExtensionId: r,
      remoteOutputChannelName: s
    } = t,
    o = r === void 0 ? fe_ : r,
    a = s === void 0 ? ge_ : s;
  if (n) {
    let c;
    return e[0] !== i || e[1] !== o || e[2] !== a || e[3] !== n ? (c = bmc(u1C, {
      logContentRef: i,
      remoteExtensionId: o,
      remoteOutputChannelName: a,
      workspace: n
    }), e[0] = i, e[1] = o, e[2] = a, e[3] = n, e[4] = c) : c = e[4], c;
  }
  let l;
  return e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = bmc(Gdt.ConnectingStep, {
    initializing: !0
  }), e[5] = l) : l = e[5], l;
}
function u1C(t) {
  const e = pe_(18),
    {
      logContentRef: n,
      remoteExtensionId: i,
      remoteOutputChannelName: r,
      workspace: s
    } = t,
    o = Qe(a_),
    a = ji(s, hPt),
    l = ji(s, jC),
    [c, u] = c1C("");
  let d;
  e[0] !== l.extHostLogsPath || e[1] !== o || e[2] !== n || e[3] !== a || e[4] !== i || e[5] !== r || e[6] !== s.workspaceIdentifier.id ? (d = f => {
    n && (n.current = "");
    const g = Izk(js(l.extHostLogsPath, i), r, s.workspaceIdentifier.id),
      _ = () => {
        const S = a.getChannelDescriptors().find(k => k.extensionId === i && k.workspaceId === s.workspaceIdentifier.id && Ube(k));
        return S && Ube(S) ? S.source.resource : g;
      },
      b = async () => {
        try {
          const S = await o.readFile(_());
          if (!f.isDisposed) {
            const k = S.value.toString();
            u(k), n && (n.current = k);
          }
        } catch {}
      };
    b(), f.add(o.watch(g)), f.add(o.onDidFilesChange(S => {
      (S.contains(g) || S.contains(_())) && b();
    })), f.add(new JE()).cancelAndSet(() => {
      f.isDisposed || b();
    }, 1e3);
  }, e[0] = l.extHostLogsPath, e[1] = o, e[2] = n, e[3] = a, e[4] = i, e[5] = r, e[6] = s.workspaceIdentifier.id, e[7] = d) : d = e[7];
  let h;
  e[8] !== l || e[9] !== o || e[10] !== n || e[11] !== a || e[12] !== i || e[13] !== r || e[14] !== s.workspaceIdentifier.id ? (h = [o, l, n, a, i, r, s.workspaceIdentifier.id], e[8] = l, e[9] = o, e[10] = n, e[11] = a, e[12] = i, e[13] = r, e[14] = s.workspaceIdentifier.id, e[15] = h) : h = e[15], cx(d, h);
  let p;
  return e[16] !== c ? (p = bmc(Gdt.ConnectingStep, {
    logText: c
  }), e[16] = c, e[17] = p) : p = e[17], p;
}
var fe_,
  ge_,
  ve_ = L({
    "remote-connecting-step.react.js"() {
      "use strict";

      E(), Xn(), Rr(), WA(), Yn(), _I(), vv(), p8i(), s5s(), fe_ = "anysphere.remote-ssh", ge_ = "Remote - SSH";
    }
  });
function _e_(t) {
  return `A folder named "${t}" already exists.`;
}
function d1C(t, e) {
  return t.some(n => n === e);
}
function h1C(t) {
  const e = t.trim();
  return e.length === 0 ? "/" : e.startsWith("/") ? e : `/${e}`;
}
function p1C({
  remoteAuthority: t,
  parentPath: e,
  folderName: n
}) {
  const i = st.from({
    scheme: "vscode-remote",
    authority: t,
    path: h1C(e)
  });
  return st.joinPath(i, n);
}
var be_,
  m1C = L({
    "remote-folder-path-helpers.js"() {
      "use strict";

      E(), Sn(), be_ = "New Folder";
    }
  });
import { c as f1C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ye_ } from "./react-runtime/react/esm-index-production.js";
function g1C(t, e) {
  return t.directoryIdentity === e.directoryIdentity && t.filter === e.filter && t.matchCount === e.matchCount;
}
function v1C(t) {
  const e = f1C(2),
    [n, i] = ye_(-1),
    [r, s] = ye_(t);
  g1C(r, t) || (s(t), i(t.filter && t.matchCount > 0 ? 0 : -1));
  let o;
  return e[0] !== n ? (o = {
    highlightIndex: n,
    setHighlightIndex: i
  }, e[0] = n, e[1] = o) : o = e[1], o;
}
var _1C = L({
  "use-remote-file-browser-highlight.react.js"() {
    "use strict";

    E();
  }
});
import { c as ymc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as RFn, useEffect as Se_, useLayoutEffect as b1C, useMemo as ke_, useRef as Smc, useState as kmc } from "./react-runtime/react/esm-index-production.js";
import { jsx as xU, jsxs as BYe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function y1C(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function S1C(t) {
  return t instanceof Error ? aM(t) === Ude.FILE_NOT_FOUND || yAe(t) === sk.FileNotFound : !1;
}