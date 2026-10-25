function M0C(t) {
  const e = R0C(57),
    {
      open: n,
      onClose: i
    } = t,
    r = Qe(Vu),
    s = Qe(Zr),
    o = jh(SR),
    {
      pluginCount: a,
      chatCount: l
    } = Pn_(n),
    c = _7("thirdPartyExtensibilityEnabled", !0) === !0,
    u = _7("importClaudeCodeAgents", !1) === !0,
    d = c,
    [h, p] = cfc(c),
    [f, g] = cfc(u),
    [_, b] = cfc(void 0),
    y = n ? `${c ? "1" : "0"}:${u ? "1" : "0"}` : void 0;
  y !== _ && (b(y), y !== void 0 && (p(c), g(u)));
  let S, k;
  e[0] !== s || e[1] !== n ? (S = () => {
    n && s.trackEvent("glass.claude_code_import.modal_shown");
  }, k = [n, s], e[0] = s, e[1] = n, e[2] = S, e[3] = k) : (S = e[2], k = e[3]), P0C(S, k);
  let w;
  e[4] !== s || e[5] !== l || e[6] !== f || e[7] !== o || e[8] !== i || e[9] !== a || e[10] !== d || e[11] !== h || e[12] !== r ? (w = () => {
    s.trackEvent("glass.claude_code_import.modal_sync_clicked", {
      pluginsAlreadyOn: d,
      pluginsSelected: h,
      chatsSelected: f,
      chatCount: l,
      pluginCount: a
    });
    const ue = ZSC({
      pluginsAlreadyOn: d,
      pluginsSelected: h,
      chatsSelected: f
    });
    for (const pe of ue.writes) gg(r, pe.key, pe.value);
    ue.refreshCursorRules && o?.refresh(), qSC(), i();
  }, e[4] = s, e[5] = l, e[6] = f, e[7] = o, e[8] = i, e[9] = a, e[10] = d, e[11] = h, e[12] = r, e[13] = w) : w = e[13];
  const T = w;
  let I;
  e[14] !== d ? (I = () => {
    d || p(O0C);
  }, e[14] = d, e[15] = I) : I = e[15];
  const A = I;
  let P;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (P = () => {
    g(L0C);
  }, e[16] = P) : P = e[16];
  const M = P,
    N = N0C,
    O = D0C,
    U = d || h;
  let j;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (j = ue => p(ue === !0), e[17] = j) : j = e[17];
  let $;
  e[18] !== d || e[19] !== U ? ($ = dK("span", {
    onClick: N,
    children: dK(X3, {
      "aria-label": "Import plugins and skills",
      checked: U,
      disabled: d,
      onCheckedChange: j,
      size: "md"
    })
  }), e[18] = d, e[19] = U, e[20] = $) : $ = e[20];
  const H = $;
  let W;
  e[21] !== s || e[22] !== i ? (W = ue => {
    ue || (s.trackEvent("glass.claude_code_import.modal_closed"), i());
  }, e[21] = s, e[22] = i, e[23] = W) : W = e[23];
  let z;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (z = dK(xr.Close, {
    rootStyle: C8i.dialogClose
  }), e[24] = z) : z = e[24];
  let K;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (K = dK("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-h8yej3 glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l",
    children: dK(ut_, {
      size: "md"
    })
  }), e[25] = K) : K = e[25];
  let G;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (G = SPt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1oot3zn glass-h8yej3",
    children: [K, SPt("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-h8yej3 glass-exx8yu glass-1jg1sa glass-18d9i69 glass-1rplcre glass-2b8uid",
      children: [dK("h2", {
        className: "glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1wd3ewq glass-1j61zf2 glass-19v9tvf glass-vu1jfw glass-o1l8bm glass-2b8uid",
        children: "Import from Claude Code"
      }), dK("p", {
        className: "glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-1wm8ruf glass-1ja60sm glass-k22nv0 glass-1fcty0u glass-2b8uid",
        children: "Bring over your chats, and send a follow-up to fork it. Your plugins and skills are synced by default."
      })]
    })]
  }), e[26] = G) : G = e[26];
  let Y;
  e[27] !== A || e[28] !== a || e[29] !== d || e[30] !== H ? (Y = d ? SPt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-9f619 glass-h8yej3 glass-exx8yu glass-1jg1sa glass-18d9i69 glass-1rplcre glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-1wd3ewq glass-dpxx8g glass-1h6gzvc glass-1ks1olk",
    "aria-disabled": "true",
    role: "button",
    tabIndex: -1,
    children: [dK($t, {
      color: "primary",
      name: "extensions",
      size: 14,
      variant: "outline"
    }), dK("span", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-19aaqeu glass-11wthnw glass-1ja60sm glass-k22nv0 glass-o1l8bm",
      children: ufc("Plugins & skills", a)
    }), dK(Cs, {
      content: Nn_,
      children: H
    })]
  }) : SPt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-9f619 glass-h8yej3 glass-exx8yu glass-1jg1sa glass-18d9i69 glass-1rplcre glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-1wd3ewq glass-dpxx8g glass-1ypdohk",
    onClick: A,
    onKeyDown: ue => O(ue, A),
    role: "button",
    tabIndex: 0,
    children: [dK($t, {
      color: "primary",
      name: "extensions",
      size: 14,
      variant: "outline"
    }), dK("span", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-19aaqeu glass-11wthnw glass-1ja60sm glass-k22nv0 glass-o1l8bm",
      children: ufc("Plugins & skills", a)
    }), H]
  }), e[27] = A, e[28] = a, e[29] = d, e[30] = H, e[31] = Y) : Y = e[31];
  let Q;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (Q = dK(j5e, {
    "aria-hidden": "true",
    spacing: "none"
  }), e[32] = Q) : Q = e[32];
  let X;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (X = ue => O(ue, M), e[33] = X) : X = e[33];
  let ee;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (ee = dK($t, {
    color: "primary",
    name: "chat-bubbles",
    size: 14,
    variant: "outline"
  }), e[34] = ee) : ee = e[34];
  let te;
  e[35] !== l ? (te = ufc("Chats", l), e[35] = l, e[36] = te) : te = e[36];
  let ie;
  e[37] !== te ? (ie = dK("span", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-19aaqeu glass-11wthnw glass-1ja60sm glass-k22nv0 glass-o1l8bm",
    children: te
  }), e[37] = te, e[38] = ie) : ie = e[38];
  let re;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (re = ue => g(ue === !0), e[39] = re) : re = e[39];
  let se;
  e[40] !== f ? (se = dK("span", {
    onClick: N,
    children: dK(X3, {
      "aria-label": "Import chats",
      checked: f,
      onCheckedChange: re,
      size: "md"
    })
  }), e[40] = f, e[41] = se) : se = e[41];
  let oe;
  e[42] !== ie || e[43] !== se ? (oe = SPt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-9f619 glass-h8yej3 glass-exx8yu glass-1jg1sa glass-18d9i69 glass-1rplcre glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-jbqb8w glass-1wd3ewq glass-dpxx8g glass-1ypdohk",
    onClick: M,
    onKeyDown: X,
    role: "button",
    tabIndex: 0,
    children: [ee, ie, se]
  }), e[42] = ie, e[43] = se, e[44] = oe) : oe = e[44];
  let le;
  e[45] !== Y || e[46] !== oe ? (le = dK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l",
    children: SPt("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-9f619 glass-h8yej3 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1w002xl glass-1ppb01f glass-1g95lbd glass-fektcw glass-1043rbw glass-1ciwos8 glass-14cu5b6",
      "aria-label": "What to import from Claude Code",
      role: "group",
      children: [Y, Q, oe]
    })
  }), e[45] = Y, e[46] = oe, e[47] = le) : le = e[47];
  let ce;
  e[48] !== T ? (ce = dK(Fn, {
    tone: "monochrome",
    onClick: T,
    rootStyle: C8i.syncButton,
    size: "md",
    variant: "primary",
    children: "Sync"
  }), e[48] = T, e[49] = ce) : ce = e[49];
  let ae;
  e[50] !== le || e[51] !== ce ? (ae = dK(xr.Content, {
    rootStyle: C8i.dialogContent,
    children: SPt("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1qqbgdy glass-h8yej3",
      children: [G, le, ce]
    })
  }), e[50] = le, e[51] = ce, e[52] = ae) : ae = e[52];
  let de;
  return e[53] !== n || e[54] !== ae || e[55] !== W ? (de = SPt(xr, {
    "aria-label": "Import from Claude Code",
    onOpenChange: W,
    open: n,
    rootStylexStyles: C8i.dialogRoot,
    size: "sm",
    children: [z, ae]
  }), e[53] = n, e[54] = ae, e[55] = W, e[56] = de) : de = e[56], de;
}
function D0C(t, e) {
  t.target !== t.currentTarget || t.key !== "Enter" && t.key !== " " || (t.preventDefault(), e());
}
function N0C(t) {
  t.stopPropagation();
}
function L0C(t) {
  return !t;
}
function O0C(t) {
  return !t;
}
var C8i,
  Nn_,
  F0C = L({
    "glass-claude-code-import-modal.react.js"() {
      "use strict";

      E(), Rt(), wu(), Ss(), xw(), uee(), Yn(), fu(), at_(), Ct_(), JSC(), Dn_(), C8i = {
        dialogRoot: {
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-xsgkw5",
          kaIpWk: "glass-hwf1s6",
          k6WDB: "glass-pivpjv",
          keRtuK: "glass-1dc8hgh",
          kXHlph: "glass-1plvlek",
          kORKVm: "glass-ryxfnj",
          kGVxlE: "glass-1vprx0x",
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          k3foIR: "glass-1m1drc7",
          kH8aOt: "glass-1unh1gc",
          k8Iv0R: "glass-1xrz1ek",
          kc1e00: "glass-1iygr5g",
          kUfP38: "glass-1k48kgn",
          kloYau: "glass-2q1x1w",
          kbMawA: "glass-x8jxbj",
          $$css: !0
        },
        dialogContent: {
          kLKAdn: "glass-1fcjpnv",
          kwRFfy: "glass-1bk0ktj",
          kGO01o: "glass-1psz5dr",
          kZCmMZ: "glass-92arao",
          kXHlph: "glass-1plvlek",
          kORKVm: "glass-ryxfnj",
          $$css: !0
        },
        dialogClose: {
          k87sOh: "glass-8bl3mf",
          kt4wiu: "glass-afzl6e",
          kzqmXN: "glass-16bvwqk",
          kZKoxP: "glass-1a6rlst",
          k7Eaqz: "glass-cbmsab",
          kAzted: "glass-4jlmx6",
          kaIpWk: "glass-1pkpdue",
          kWkggS: "glass-i07v4r",
          kMwMTN: "glass-1wd3ewq glass-1dsx48b",
          $$css: !0
        },
        syncButton: {
          kB7OPa: "glass-9f619",
          kzqmXN: "glass-h8yej3",
          kZKoxP: "glass-eojmab",
          kAzted: "glass-bt4dd5",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-196pc8s",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-22095l",
          kaIpWk: "glass-1043rbw",
          $$css: !0
        }
      }, Nn_ = "This is already synced";
    }
  });
import { c as B0C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as k5s } from "./react-runtime/react/esm-index-production.js";
import { jsx as Rce, jsxs as w5s, Fragment as U0C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function j0C(t) {
  return t >= 1024 ? `${(t / 1024).toFixed(1)} GB` : `${Math.round(t)} MB`;
}
function $0C(t) {
  return t.args ? `${t.name} ${t.args}` : t.name;
}
function H0C(t, e, n, i, r) {
  const s = i === "asc" ? 1 : -1;
  switch (n) {
    case "process":
      return s * r(t).localeCompare(r(e), void 0, {
        sensitivity: "base"
      });
    case "memory":
      return s * (t.memoryMB - e.memoryMB);
    case "cpu":
      return s * (t.cpuUtilPct - e.cpuUtilPct);
    default:
      return n;
  }
}
function W0C(t) {
  const e = B0C(84),
    {
      open: n,
      processes: i,
      onKill: r,
      onClose: s
    } = t,
    o = Qe(el),
    a = Qe(oa),
    [l, c] = k5s(void 0),
    [u, d] = k5s(q0C),
    [h, p] = k5s("memory"),
    [f, g] = k5s("desc");
  let _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y;
  if (e[0] !== a || e[1] !== u || e[2] !== o || e[3] !== s || e[4] !== r || e[5] !== n || e[6] !== i || e[7] !== l || e[8] !== h || e[9] !== f) {
    let le;
    e[32] !== u ? (le = ge => !u.has(ge.pid), e[32] = u, e[33] = le) : le = e[33];
    const ce = i.filter(le),
      ae = new Map();
    for (const ge of ce) ge.ownerAgentId && !ae.has(ge.ownerAgentId) && ae.set(ge.ownerAgentId, a.getAgentHeader(ge.ownerAgentId)?.name.value.trim() ?? "");
    const de = ge => {
      const _e = ge.ownerAgentId ? ae.get(ge.ownerAgentId) : void 0;
      return _e ? `${_e} - ${ge.name}` : ge.name;
    };
    let ue;
    e[34] !== de || e[35] !== h || e[36] !== f ? (ue = (ge, _e) => H0C(ge, _e, h, f, de), e[34] = de, e[35] = h, e[36] = f, e[37] = ue) : ue = e[37];
    const pe = [...ce].sort(ue);
    w = pe.find(ge => ge.pid === l) ?? pe[0];
    let me;
    e[38] !== h ? (me = ge => {
      if (ge === h) {
        g(G0C);
        return;
      }
      p(ge), g(ge === "process" ? "asc" : "desc");
    }, e[38] = h, e[39] = me) : me = e[39];
    const fe = me;
    k = async () => {
      if (!(!w || !(await r(w.pid, w.name)))) {
        if (o.notify({
          severity: ii.Success,
          message: "Process Killed",
          id: lm.agentHeavyLoadProcessKilled,
          closeNotificationOnToastDismiss: !0
        }), ce.length === 1) {
          s();
          return;
        }
        d(_e => new Set(_e).add(w.pid)), c(void 0);
      }
    }, S = xr, P = "Manage Processes", e[40] !== s ? (M = ge => {
      ge || s();
    }, e[40] = s, e[41] = M) : M = e[41], N = n, O = "xxl", e[42] === Symbol.for("react.memo_cache_sentinel") ? (U = Rce(xr.Header, {
      description: "Several agent tasks are competing for system resources. Run fewer in parallel to keep your system responsive.",
      title: "Manage Processes",
      children: Rce(xr.Close, {})
    }), e[42] = U) : U = e[42], y = xr.Content, I = "glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1m7fhj7 glass-b3r6kr";
    let be;
    e[43] !== fe || e[44] !== h || e[45] !== f ? (be = Ln_.map(ge => {
      const {
          column: _e,
          label: Ee
        } = ge,
        ye = h === _e;
      return Rce("button", {
        "aria-label": `Sort by ${Ee}${ye ? `, ${f === "asc" ? "ascending" : "descending"}` : ""}`,
        "aria-pressed": ye,
        onClick: () => fe(_e),
        type: "button",
        ...{
          0: {
            className: "glass-jyslct glass-78zum5 glass-6s0dn4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-jbqb8w glass-1ypdohk glass-euugli glass-13a6bvl glass-p4054r"
          },
          1: {
            className: "glass-jyslct glass-78zum5 glass-6s0dn4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-jbqb8w glass-1ypdohk glass-euugli glass-1nhvcw1 glass-1yc453h"
          }
        }[(_e === "process") << 0],
        children: Rce(Jt, {
          color: ye ? "primary" : "tertiary",
          size: "sm",
          children: Ee
        })
      }, _e);
    }), e[43] = fe, e[44] = h, e[45] = f, e[46] = be) : be = e[46], e[47] !== be ? (A = Rce("div", {
      className: "glass-rvj5dj glass-b87a60 glass-6s0dn4 glass-vptqrk glass-f6zju3 glass-1jkygx glass-cnij5n glass-1o7kk3e glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-ss6m8b",
      children: be
    }), e[47] = be, e[48] = A) : A = e[48], b = jGt, G = 480, Y = "left", _ = Uf, $ = dfc, H = jFn.scrollContent, W = "vertical", z = jFn.scrollArea, K = dfc, T = "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-h8yej3 glass-euugli", j = pe.map(ge => {
      const _e = $0C(ge),
        Ee = de(ge),
        ye = w?.pid === ge.pid;
      return Rce(jGt.Trigger, {
        content: Rce(to, {
          title: _e
        }),
        contentKey: ge.pid,
        children: Rce(gi.Row, {
          "aria-label": Ee,
          highlighted: ye,
          label: w5s(U0C, {
            children: [Rce("span", {
              className: "glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft glass-1wd3ewq",
              children: Ee
            }), Rce("span", {
              ...{
                0: {
                  className: "glass-p4054r glass-4b2ntj"
                },
                1: {
                  className: "glass-p4054r glass-19aaqeu"
                }
              }[!!ye << 0],
              children: j0C(ge.memoryMB)
            }), w5s("span", {
              ...{
                0: {
                  className: "glass-p4054r glass-4b2ntj"
                },
                1: {
                  className: "glass-p4054r glass-19aaqeu"
                }
              }[!!ye << 0],
              children: [Math.round(ge.cpuUtilPct), "%"]
            })]
          }),
          labelStyle: jFn.labelRow,
          onClick: () => c(ge.pid),
          stylexStyles: jFn.row
        })
      }, ge.pid);
    }), e[0] = a, e[1] = u, e[2] = o, e[3] = s, e[4] = r, e[5] = n, e[6] = i, e[7] = l, e[8] = h, e[9] = f, e[10] = _, e[11] = b, e[12] = y, e[13] = S, e[14] = k, e[15] = w, e[16] = T, e[17] = I, e[18] = A, e[19] = P, e[20] = M, e[21] = N, e[22] = O, e[23] = U, e[24] = j, e[25] = $, e[26] = H, e[27] = W, e[28] = z, e[29] = K, e[30] = G, e[31] = Y;
  } else _ = e[10], b = e[11], y = e[12], S = e[13], k = e[14], w = e[15], T = e[16], I = e[17], A = e[18], P = e[19], M = e[20], N = e[21], O = e[22], U = e[23], j = e[24], $ = e[25], H = e[26], W = e[27], z = e[28], K = e[29], G = e[30], Y = e[31];
  let Q;
  e[49] !== T || e[50] !== j ? (Q = Rce("div", {
    className: T,
    children: j
  }), e[49] = T, e[50] = j, e[51] = Q) : Q = e[51];
  let X;
  e[52] !== _ || e[53] !== Q || e[54] !== $ || e[55] !== H || e[56] !== W || e[57] !== z || e[58] !== K ? (X = Rce(_, {
    bottomFadeSize: $,
    contentStyle: H,
    direction: W,
    rootStyle: z,
    topFadeSize: K,
    children: Q
  }), e[52] = _, e[53] = Q, e[54] = $, e[55] = H, e[56] = W, e[57] = z, e[58] = K, e[59] = X) : X = e[59];
  let ee;
  e[60] !== b || e[61] !== X || e[62] !== G || e[63] !== Y ? (ee = Rce(b, {
    maxWidth: G,
    placement: Y,
    children: X
  }), e[60] = b, e[61] = X, e[62] = G, e[63] = Y, e[64] = ee) : ee = e[64];
  let te;
  e[65] !== I || e[66] !== A || e[67] !== ee ? (te = w5s("div", {
    className: I,
    children: [A, ee]
  }), e[65] = I, e[66] = A, e[67] = ee, e[68] = te) : te = e[68];
  let ie;
  e[69] !== y || e[70] !== te ? (ie = Rce(y, {
    children: te
  }), e[69] = y, e[70] = te, e[71] = ie) : ie = e[71];
  const re = w === void 0;
  let se;
  e[72] !== k || e[73] !== re ? (se = Rce(xr.Footer, {
    rootStyle: jFn.footer,
    children: Rce(Fn, {
      tone: "danger",
      disabled: re,
      onClick: k,
      size: "lg",
      variant: "primary",
      children: "Kill Process"
    })
  }), e[72] = k, e[73] = re, e[74] = se) : se = e[74];
  let oe;
  return e[75] !== S || e[76] !== P || e[77] !== M || e[78] !== N || e[79] !== O || e[80] !== U || e[81] !== ie || e[82] !== se ? (oe = w5s(S, {
    "aria-label": P,
    onOpenChange: M,
    open: N,
    size: O,
    children: [U, ie, se]
  }), e[75] = S, e[76] = P, e[77] = M, e[78] = N, e[79] = O, e[80] = U, e[81] = ie, e[82] = se, e[83] = oe) : oe = e[83], oe;
}
function G0C(t) {
  return t === "asc" ? "desc" : "asc";
}
function q0C() {
  return new Set();
}
var dfc,
  Ln_,
  jFn,
  z0C = L({
    "glass-heavy-load-dialog.react.js"() {
      "use strict";

      E(), Rt(), ul(), Yn(), xc(), dy(), dfc = 24, Ln_ = [{
        column: "process",
        label: "Process"
      }, {
        column: "memory",
        label: "RAM"
      }, {
        column: "cpu",
        label: "CPU"
      }], jFn = {
        scrollArea: {
          kskxy: "glass-1t2rjei",
          $$css: !0
        },
        scrollContent: {
          kLKAdn: "glass-f6zju3",
          kwRFfy: "glass-1tlft3r",
          kGO01o: "glass-cnij5n",
          kZCmMZ: "glass-tw3t59",
          $$css: !0
        },
        row: {
          kzqmXN: "glass-h8yej3",
          keoZOQ: "glass-dj266r",
          km5ZXQ: "glass-1yf7rl7",
          k1K539: "glass-at24cr",
          koQZXg: "glass-j3b58b",
          kaIpWk: "glass-1e1y6u3",
          kpe85a: "glass-1yxiud8",
          kE3dHu: "glass-yab65l",
          kWkggS: "glass-jbqb8w glass-14xsk3v glass-1w4t33k glass-8npxea",
          $$css: !0
        },
        labelRow: {
          k1xSpc: "glass-rvj5dj",
          kumcoG: "glass-b87a60",
          kGNEyG: "glass-6s0dn4",
          k1C7PZ: "glass-vptqrk",
          k7Eaqz: "glass-euugli",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        footer: {
          kEafiO: "glass-972fbf",
          kPef9Z: "glass-1ejq31n",
          kLZC3w: "glass-1b4hy2t",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-16mtmbo",
          kGO01o: "glass-20eq2h",
          kZCmMZ: "glass-7ru5ko",
          $$css: !0
        }
      };
    }
  });
import { startTransition as V0C, useEffect as On_, useState as K0C } from "./react-runtime/react/esm-index-production.js";
function Y0C({
  query: t,
  enabled: e,
  limit: n
}) {
  const i = jh(Ilt),
    r = Mye(Fn_),
    s = Mye(hfc),
    o = t.trim(),
    [a, l] = K0C(() => ({
      request: {
        enabled: e,
        generation: 0,
        limit: n,
        query: o,
        service: i
      },
      settled: {
        authoritative: !1,
        generation: -1,
        query: "",
        results: []
      }
    })),
    c = a.request.enabled !== e || a.request.limit !== n || a.request.query !== o || a.request.service !== i,
    u = c ? {
      enabled: e,
      generation: a.request.generation + 1,
      limit: n,
      query: o,
      service: i
    } : a.request;
  if (c) {
    const p = !e || o.length === 0 || i === void 0;
    l({
      request: u,
      settled: p ? {
        authoritative: !1,
        generation: u.generation,
        query: "",
        results: []
      } : a.settled
    });
  }
  On_(() => {
    if (i === void 0 || !e || o.length === 0) return;
    const p = i.onDidChangeIndex(() => {
      l(f => f.request.service !== i || !f.request.enabled || f.request.query.length === 0 ? f : {
        ...f,
        request: {
          ...f.request,
          generation: f.request.generation + 1
        }
      });
    });
    return () => p.dispose();
  }, [e, o, i]), On_(() => {
    if (!u.enabled || u.query.length === 0 || u.service === void 0) return;
    const p = u.service,
      f = new Pt(),
      g = f.add(new ei()),
      _ = f.add(new ei());
    let b = !1;
    const y = new Map();
    let S,
      k = hfc;
    const w = I => {
        V0C(() => {
          l(A => A.request.generation !== u.generation ? A : {
            ...A,
            settled: {
              authoritative: I,
              generation: u.generation,
              query: u.query,
              results: Array.from(y.values())
            }
          });
        });
      },
      T = () => {
        if (b) return;
        S ??= Date.now() + Bn_;
        const I = S;
        if (Date.now() >= I) {
          w(!1);
          return;
        }
        const A = p.search({
          text: u.query,
          limit: u.limit,
          includeArchived: !0,
          deadlineAt: I
        });
        g.value = A;
        let P = !1,
          M = !1;
        _.value = A.onDidProgress(N => {
          if (N.kind === "status") {
            P ||= N.status === "rebuilding", M ||= N.status === "unavailable";
            return;
          }
          if (!b) for (const O of N.results) y.set(O.conversationId, O);
        }), A.completion.then(N => {
          if (b || g.value !== A) return;
          if (!(P && N.status === "complete" && Date.now() < I)) {
            w(N.status === "complete" && !P && !M);
            return;
          }
          const U = k;
          k = Math.min(k * 2, Un_), s.trigger(T, Math.min(U, I - Date.now()));
        });
      };
    return r.trigger(T), () => {
      b = !0, r.cancel(), s.cancel(), f.dispose();
    };
  }, [s, u.enabled, u.generation, u.limit, u.query, u.service, r]);
  const d = u.enabled && u.query.length > 0 && u.service !== void 0,
    h = d && a.settled.generation !== u.generation;
  return {
    results: d ? a.settled.results : [],
    resultQuery: h ? a.settled.query : o,
    isPending: h,
    localResultsAuthoritative: d && a.settled.authoritative
  };
}
var Fn_,
  Bn_,
  hfc,
  Un_,
  X0C = L({
    "use-conversation-search.react.js"() {
      "use strict";

      E(), Ve(), fIt(), YTe(), Yn(), Fn_ = 120, Bn_ = 1500, hfc = 250, Un_ = 2e3;
    }
  });
import { useState as Q0C } from "./react-runtime/react/esm-index-production.js";
function jn_(t, e) {
  const [n, i] = Q0C(t);
  return !e && !bW(n, t) && i(t), e ? n : t;
}
var $n_ = L({
    "use-held-value.react.js"() {
      "use strict";

      E(), x8();
    }
  }),
  fre,
  C5s,
  jYe = L({
    "glass-quick-input-service-proxy.js"() {
      "use strict";

      E(), Un(), kt(), Gu(), Gu(), fre = gl("glassQuickInputService"), C5s = class {
        constructor(t) {
          this._quickInputService = t;
        }
        pick(t, e, n) {
          return this._quickInputService.pick(t, e, n);
        }
        input(t, e) {
          return this._quickInputService.input(t, e);
        }
        createQuickPick(t) {
          return this._quickInputService.createQuickPick(t);
        }
      }, C5s = Ae([F(0, Pl)], C5s), Cn(fre, C5s, 1, 1);
    }
  });
import { c as Z0C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { startTransition as J0C, useEffect as $Fn, useState as T8i } from "./react-runtime/react/esm-index-production.js";
function Hn_(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote || t.scheme === Mt.cursorPlan || t.scheme === Mt.cursorWorker;
}
function Wn_(t, e) {
  return {
    uriString: st.from({
      scheme: Mt.cursorWorker,
      authority: t,
      path: "/" + e.relativePath
    }).toString(),
    label: e.label,
    description: e.description,
    keywords: [e.label, e.relativePath, e.description ?? "", "file", "open", "files"].filter(i => i.length > 0)
  };
}
function ewC(t, e) {
  return e.asRelativePath(t) !== void 0;
}
function twC(t, e) {
  const n = Ta(t),
    i = e.asRelativePath(Dc(t)),
    r = e.asRelativePath(t);
  return {
    uriString: t.toString(),
    label: n,
    description: i || void 0,
    keywords: [n, r || "", i || "", "file", "open", "files"].filter(s => s.length > 0)
  };
}
function nwC(t, e) {
  const n = t.resource;
  if (!n || !ewC(n, e)) return;
  const i = e.asRelativePath(Dc(n)),
    r = e.asRelativePath(n),
    s = t.label,
    o = t.description ?? (i || void 0);
  return {
    uriString: n.toString(),
    label: s,
    description: o,
    keywords: [s, r || "", i || "", t.description || "", "file", "open", "files"].filter(a => a.length > 0)
  };
}
function Gn_(t, e) {
  const n = [];
  for (const i of t) {
    const r = nwC(i, e);
    r && n.push(r);
  }
  return n;
}
function iwC(t) {
  return Hn_(t);
}
async function qn_(t, e) {
  const n = new Rx(Vn_),
    i = await Promise.all(e.map(r => n.queue(async () => {
      const s = st.parse(r.uriString);
      if (!iwC(s)) return !0;
      try {
        return await t.exists(s);
      } catch {
        return !1;
      }
    })));
  return e.filter((r, s) => i[s]);
}
function rwC(t, e) {
  const n = t.normalized.length;
  if (n === 0) return !1;
  for (const i of e) if (swC(i) >= n) return !0;
  return !1;
}
function swC(t) {
  const e = t.label,
    n = typeof t.description == "string" ? t.description : "",
    i = t.resource,
    r = i === void 0 ? "" : i.scheme === Mt.file ? i.fsPath : i.path,
    s = n.length === 0 ? 0 : n.length + 1 + e.length;
  return Math.max(e.length, n.length, s, r.length);
}
function owC(t, e) {
  const n = Object.create(null);
  return t.filter(i => {
    const {
      score: r
    } = mV({
      label: i.label,
      description: i.description
    }, e, !0, F8, n);
    return !!r;
  });
}
function awC(t, e) {
  const n = Object.create(null);
  return t.filter(i => {
    const {
      score: r
    } = mV({
      label: i.name
    }, e, !0, F8, n);
    return !!r;
  });
}
function lwC(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      r = e[n];
    if (i.uriString !== r.uriString || i.label !== r.label || i.description !== r.description) return !1;
  }
  return !0;
}
function zn_(t) {
  const e = t.cursorIgnoreService?.createAdminBlockedRepoPathsPredicate(t.repoUrls);
  return e ? {
    isAllowed: n => !e(n)
  } : void 0;
}
function cwC(t) {
  const e = t.cloudAgentBcId;
  return !e || t.hasQuery || !t.cloudFileSearch ? kPt : t.cloudFileSearch.getInitialItems(t.maxResults, zn_(t)).map(n => Wn_(e, n));
}
function pfc(t, e) {
  const n = Z0C(84),
    {
      open: i,
      query: r,
      maxResults: s,
      cloudAgent: o,
      serviceWorkspace: a
    } = e,
    l = s === void 0 ? 12 : s,
    c = a === void 0 ? t : a,
    u = o?.bcId,
    d = Np(t, J_),
    h = Np(t, a_),
    p = jh(rAi),
    f = Np(c, NE);
  let g;
  n[0] !== d ? (g = () => (d?.getWorkspace().folders.length ?? 0) > 0, n[0] = d, n[1] = g) : g = n[1];
  const _ = g,
    b = Lp(d?.onDidChangeWorkspaceFolders, _),
    [y, S] = T8i(void 0);
  let k, w;
  n[2] !== u || n[3] !== t ? (k = () => {
    if (!t || u) {
      S(void 0);
      return;
    }
    const Le = dg(t, _n).createInstance(RP);
    return S({
      workspace: t,
      provider: Le
    }), () => {
      Le.dispose();
    };
  }, w = [t, u], n[2] = u, n[3] = t, n[4] = k, n[5] = w) : (k = n[4], w = n[5]), $Fn(k, w);
  const T = y && y.workspace === t ? y.provider : void 0;
  let I, A;
  n[6] !== i || n[7] !== T ? (I = () => {
    !i || !T || T.initializeCaches();
  }, A = [i, T], n[6] = i, n[7] = T, n[8] = I, n[9] = A) : (I = n[8], A = n[9]), $Fn(I, A);
  let P;
  n[10] !== r ? (P = r.trim(), n[10] = r, n[11] = P) : P = n[11];
  const M = P;
  let N;
  n[12] !== M ? (N = M ? qB(M) : void 0, n[12] = M, n[13] = N) : N = n[13];
  const O = N;
  let U;
  n[14] !== i || n[15] !== T || n[16] !== d ? (U = i && d && T ? Gn_(T.getEditorHistoryPickerItems(""), d) : kPt, n[14] = i, n[15] = T, n[16] = d, n[17] = U) : U = n[17];
  const j = U;
  let $;
  e: {
    if (!M || j.length === 0 || !d || !T) {
      $ = j;
      break e;
    }
    let Le;
    n[18] !== T || n[19] !== M || n[20] !== d ? (Le = Gn_(T.getEditorHistoryPickerItems(M), d), n[18] = T, n[19] = M, n[20] = d, n[21] = Le) : Le = n[21], $ = Le;
  }
  const H = $,
    [W, z] = T8i(void 0);
  let K, G;
  n[22] !== h || n[23] !== j ? (K = () => {
    if (!h || j.length === 0) return;
    let Le = !1;
    return qn_(h, j).then(qe => {
      if (!Le) {
        const Ue = new Set(qe.map(pwC));
        z({
          historyFilesAtOpen: j,
          knownMissingUriStrings: new Set(j.map(hwC).filter(Pe => !Ue.has(Pe)))
        });
      }
    }), () => {
      Le = !0;
    };
  }, G = [h, j], n[22] = h, n[23] = j, n[24] = K, n[25] = G) : (K = n[24], G = n[25]), $Fn(K, G);
  let Y;
  e: {
    if (!h) {
      Y = H;
      break e;
    }
    if (W?.historyFilesAtOpen !== j) {
      Y = kPt;
      break e;
    }
    let Le;
    if (n[26] !== H || n[27] !== W) {
      let qe;
      n[29] !== W ? (qe = Ue => !W.knownMissingUriStrings.has(Ue.uriString), n[29] = W, n[30] = qe) : qe = n[30], Le = H.filter(qe), n[26] = H, n[27] = W, n[28] = Le;
    } else Le = n[28];
    Y = Le;
  }
  const Q = Y,
    X = !!t && !!d && (!T || !!h && j.length > 0 && W?.historyFilesAtOpen !== j),
    [ee, te] = T8i(mfc);
  let ie, re;
  n[31] !== l || n[32] !== i || n[33] !== O || n[34] !== T || n[35] !== Q || n[36] !== d ? (ie = () => {
    if (!i || !T || !O) {
      te(mfc);
      return;
    }
    const Le = new Al(),
      qe = new od();
    for (const Pe of Q) qe.set(st.parse(Pe.uriString), !0);
    const Ue = new Set(Q.map(dwC));
    return T.getFilePicks(O, qe, Le.token).then(Pe => {
      if (Le.token.isCancellationRequested) return;
      if (!d) {
        te({
          query: O.original,
          items: kPt
        });
        return;
      }
      const Oe = rwC(O, Pe) ? vMg(Pe, O, l) : [],
        Je = [];
      for (const it of Oe) {
        const rt = it.resource;
        !rt || !Hn_(rt) || Ue.has(rt.toString()) || Je.push(twC(rt, d));
      }
      te({
        query: O.original,
        items: Je
      });
    }).catch(() => {
      Le.token.isCancellationRequested || te({
        query: O.original,
        items: kPt
      });
    }), () => {
      Le.dispose(!0);
    };
  }, re = [i, T, O, Q, d, l], n[31] = l, n[32] = i, n[33] = O, n[34] = T, n[35] = Q, n[36] = d, n[37] = ie, n[38] = re) : (ie = n[37], re = n[38]), $Fn(ie, re);
  const se = O !== void 0 && !!t && (!T || ee.query !== O.original);
  let oe;
  n[39] !== u || n[40] !== p ? (oe = () => u ? p?.getServed(u) : void 0, n[39] = u, n[40] = p, n[41] = oe) : oe = n[41];
  const le = oe,
    ce = Lp(p?.onDidChange, le),
    ae = ce?.index,
    [de, ue] = T8i(void 0);
  de !== void 0 && (!i || de.agentId !== u || de.lists !== p) && ue(void 0);
  const pe = ce !== void 0 && ae === void 0 && !ce.failed && de === void 0;
  let me, fe;
  n[42] !== u || n[43] !== p || n[44] !== i ? (me = () => {
    if (!i || !u || !p) return;
    const Le = () => {
      p.load(u).catch(uwC);
    };
    Le();
    const qe = p.onDidChange(Ue => {
      Ue.kind === "released" ? Ue.agentId === u && ue({
        agentId: u,
        lists: p
      }) : (Ue.kind === "cleared" || Ue.agentId === u) && (ue(void 0), Le());
    });
    return () => qe.dispose();
  }, fe = [i, u, p], n[42] = u, n[43] = p, n[44] = i, n[45] = me, n[46] = fe) : (me = n[45], fe = n[46]), $Fn(me, fe);
  const be = o?.repoUrls ?? Kn_;
  let ge;
  n[47] !== u || n[48] !== ae || n[49] !== be || n[50] !== f || n[51] !== l || n[52] !== O ? (ge = () => cwC({
    cloudAgentBcId: u,
    repoUrls: be,
    hasQuery: O !== void 0,
    cloudFileSearch: ae,
    maxResults: l,
    cursorIgnoreService: f
  }), n[47] = u, n[48] = ae, n[49] = be, n[50] = f, n[51] = l, n[52] = O, n[53] = ge) : ge = n[53];
  const _e = Lp(f?.onDidCursorIgnoreChange, ge, Yn_),
    [Ee, ye] = T8i(T5s);
  let Te, Ce;
  n[54] !== p ? (Te = () => {
    const Le = p?.onDidChange(qe => {
      qe.kind === "cleared" && ye(T5s);
    });
    return () => Le?.dispose();
  }, Ce = [p], n[54] = p, n[55] = Te, n[56] = Ce) : (Te = n[55], Ce = n[56]), $Fn(Te, Ce);
  let De, Re;
  n[57] !== u || n[58] !== ae || n[59] !== be || n[60] !== f || n[61] !== l || n[62] !== i || n[63] !== O ? (De = Le => {
    if (!i || !u || !ae || !O) return;
    const qe = Le.add(new ei()),
      Ue = () => {
        const Pe = new Pt();
        qe.value = Pe;
        const Oe = new Al();
        Pe.add(On(() => Oe.dispose(!0)));
        const Je = async () => {
          const it = await ae.searchAsync(O, l, zn_({
            repoUrls: be,
            cursorIgnoreService: f
          }), Oe.token);
          Oe.token.isCancellationRequested || J0C(() => {
            ye({
              bcId: u,
              query: O.original,
              items: it.map(rt => Wn_(u, rt))
            });
          });
        };
        H1(() => {
          $l(() => void Je(), 0, Pe);
        }, Pe, Ut);
      };
    f && Le.add(f.onDidCursorIgnoreChange(Ue)), Ue();
  }, Re = [i, u, ae, O, l, be, f], n[57] = u, n[58] = ae, n[59] = be, n[60] = f, n[61] = l, n[62] = i, n[63] = O, n[64] = De, n[65] = Re) : (De = n[64], Re = n[65]), cx(De, Re);
  let Me;
  n[66] !== u || n[67] !== ae || n[68] !== Ee || n[69] !== O ? (Me = O !== void 0 && ae !== void 0 && Ee.bcId === u && O.original.startsWith(Ee.query) ? Ee : T5s, n[66] = u, n[67] = ae, n[68] = Ee, n[69] = O, n[70] = Me) : Me = n[70];
  const Fe = Me,
    we = O !== void 0 && ae !== void 0 && Fe.query !== O.original;
  let $e;
  e: {
    if (u) {
      const Pe = i ? pe || we : !1,
        Oe = i && pe;
      let Je;
      n[71] !== _e || n[72] !== Fe.items || n[73] !== Fe.query || n[74] !== Pe || n[75] !== Oe ? (Je = {
        recentFiles: _e,
        searchedFiles: Fe.items,
        searchedFilesQuery: Fe.query,
        isSearching: Pe,
        isLoadingRecentFiles: Oe,
        hasWorkspaceFolders: !0
      }, n[71] = _e, n[72] = Fe.items, n[73] = Fe.query, n[74] = Pe, n[75] = Oe, n[76] = Je) : Je = n[76], $e = Je;
      break e;
    }
    const Le = i && M.length > 0 ? se : !1,
      qe = i && X;
    let Ue;
    n[77] !== b || n[78] !== Q || n[79] !== ee.items || n[80] !== ee.query || n[81] !== Le || n[82] !== qe ? (Ue = {
      recentFiles: Q,
      searchedFiles: ee.items,
      searchedFilesQuery: ee.query,
      isSearching: Le,
      isLoadingRecentFiles: qe,
      hasWorkspaceFolders: b
    }, n[77] = b, n[78] = Q, n[79] = ee.items, n[80] = ee.query, n[81] = Le, n[82] = qe, n[83] = Ue) : Ue = n[83], $e = Ue;
  }
  return $e;
}
function uwC() {}
function dwC(t) {
  return t.uriString;
}
function hwC(t) {
  return t.uriString;
}