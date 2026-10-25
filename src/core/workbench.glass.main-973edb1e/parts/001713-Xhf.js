function Xhf(t) {
  return t === "" ? "empty" : zhf.test(t) ? void 0 : "malformed";
}
var C9k = L({
  "app-secrets-settings.js"() {
    "use strict";

    E(), Yhf();
  }
});
import { jsx as PA, jsxs as h4e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ios } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Ysl } from "./react-runtime/react/esm-index-production.js";
function T9k(t) {
  const e = Ios(46),
    {
      hosted: n,
      state: i,
      disabled: r,
      actions: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    kind: "closed"
  }, e[0] = o) : o = e[0];
  const [a, l] = Ysl(o),
    c = r || i.busy,
    u = i.listing.kind === "listed" ? i.listing.secrets : void 0,
    d = n ? u : void 0;
  let h;
  e[1] !== i.note ? (h = g9k(i.note), e[1] = i.note, e[2] = h) : h = e[2];
  const p = h,
    f = n ? "app" : "unpublished";
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = PA(Jt, {
    color: "secondary",
    size: "sm",
    children: "Secrets"
  }), e[3] = g) : g = e[3];
  let _;
  e[4] !== s.sync || e[5] !== c || e[6] !== d ? (_ = d !== void 0 && w9k(d) ? PA(Fn, {
    disabled: c,
    frame: "content",
    onClick: s.sync,
    size: "sm",
    variant: "text",
    children: "Sync Now"
  }) : null, e[4] = s.sync, e[5] = c, e[6] = d, e[7] = _) : _ = e[7];
  let b;
  e[8] !== s.apply || e[9] !== c || e[10] !== d || e[11] !== i.applyNeeded || e[12] !== i.deployPoll ? (b = d !== void 0 && i.deployPoll > 0 ? PA(Jt, {
    color: "secondary",
    role: "status",
    size: "sm",
    children: "Applying\u2026"
  }) : d !== void 0 && i.applyNeeded ? PA(Fn, {
    disabled: c,
    frame: "content",
    onClick: s.apply,
    size: "sm",
    variant: "text",
    children: "Apply"
  }) : null, e[8] = s.apply, e[9] = c, e[10] = d, e[11] = i.applyNeeded, e[12] = i.deployPoll, e[13] = b) : b = e[13];
  let y;
  e[14] !== c || e[15] !== a.kind || e[16] !== u ? (y = a.kind === "closed" ? PA(Fn, {
    disabled: c || u === void 0,
    frame: "content",
    onClick: () => l({
      kind: "add"
    }),
    size: "sm",
    variant: "text",
    children: "Add Secret"
  }) : null, e[14] = c, e[15] = a.kind, e[16] = u, e[17] = y) : y = e[17];
  let S;
  e[18] !== _ || e[19] !== b || e[20] !== y ? (S = h4e("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa",
    children: [g, h4e("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: [_, b, y]
    })]
  }), e[18] = _, e[19] = b, e[20] = y, e[21] = S) : S = e[21];
  let k;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (k = P => l({
    kind: "replace",
    name: P
  }), e[22] = k) : k = e[22];
  let w;
  e[23] !== s.deleteSecret || e[24] !== s.refresh || e[25] !== c || e[26] !== n || e[27] !== i ? (w = PA(E9k, {
    busy: c,
    hosted: n,
    onDelete: s.deleteSecret,
    onReplace: k,
    onRetry: s.refresh,
    state: i
  }), e[23] = s.deleteSecret, e[24] = s.refresh, e[25] = c, e[26] = n, e[27] = i, e[28] = w) : w = e[28];
  let T;
  e[29] !== s.setSecret || e[30] !== c || e[31] !== a.kind || e[32] !== a.name || e[33] !== n ? (T = a.kind === "closed" ? null : PA(x9k, {
    busy: c,
    replacingName: a.kind === "replace" ? a.name : void 0,
    hosted: n,
    onClose: () => l({
      kind: "closed"
    }),
    onSave: s.setSecret
  }, a.kind === "replace" ? a.name : ""), e[29] = s.setSecret, e[30] = c, e[31] = a.kind, e[32] = a.name, e[33] = n, e[34] = T) : T = e[34];
  let I;
  e[35] !== s.refresh || e[36] !== c || e[37] !== p || e[38] !== i.note ? (I = p === void 0 ? null : i.note?.kind === "read_failed" ? h4e("div", {
    "data-component": "app-secrets-read-failed",
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa",
    children: [PA(Jt, {
      color: "red",
      role: "alert",
      size: "sm",
      children: p
    }), PA(Fn, {
      disabled: c,
      frame: "content",
      onClick: s.refresh,
      size: "sm",
      variant: "text",
      children: "Retry"
    })]
  }) : i.note?.kind === "apply" && i.note.outcome === "publish_in_flight" ? PA(Jt, {
    color: "secondary",
    role: "status",
    size: "sm",
    children: p
  }) : PA(Jt, {
    color: "red",
    role: "alert",
    size: "sm",
    children: p
  }), e[35] = s.refresh, e[36] = c, e[37] = p, e[38] = i.note, e[39] = I) : I = e[39];
  let A;
  return e[40] !== w || e[41] !== T || e[42] !== I || e[43] !== f || e[44] !== S ? (A = h4e("section", {
    "data-component": "app-secrets-settings",
    "data-secrets-scope": f,
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-pkkfsy",
    children: [S, w, T, I]
  }), e[40] = w, e[41] = T, e[42] = I, e[43] = f, e[44] = S, e[45] = A) : A = e[45], A;
}
function E9k(t) {
  const e = Ios(27),
    {
      busy: n,
      hosted: i,
      onDelete: r,
      onReplace: s,
      onRetry: o,
      state: a
    } = t,
    {
      listing: l,
      deployingNames: c,
      secretProblems: u
    } = a;
  if (l.kind === "loading") {
    let p;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = PA("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-mkeg23 cursor-ui-1y0btm7 cursor-ui-13747pv cursor-ui-1043rbw",
      children: PA("div", {
        role: "status",
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-phwom3 cursor-ui-1o7kk3e cursor-ui-1jkygx",
        children: PA(Ig, {
          indeterminate: !0,
          size: "sm",
          variant: "ring"
        })
      })
    }), e[0] = p) : p = e[0], p;
  }
  if (l.kind === "failed") {
    let p;
    e[1] !== l.message ? (p = PA(Jt, {
      color: "red",
      role: "alert",
      size: "sm",
      children: l.message
    }), e[1] = l.message, e[2] = p) : p = e[2];
    let f;
    e[3] !== n || e[4] !== o ? (f = PA(Fn, {
      disabled: n,
      frame: "content",
      onClick: o,
      size: "sm",
      variant: "text",
      children: "Retry"
    }), e[3] = n, e[4] = o, e[5] = f) : f = e[5];
    let g;
    return e[6] !== p || e[7] !== f ? (g = h4e("div", {
      "data-component": "app-secrets-list-failed",
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa",
      children: [p, f]
    }), e[6] = p, e[7] = f, e[8] = g) : g = e[8], g;
  }
  if (l.secrets.length === 0) {
    let p;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = PA("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-mkeg23 cursor-ui-1y0btm7 cursor-ui-13747pv cursor-ui-1043rbw",
      children: PA("div", {
        className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-phwom3 cursor-ui-1o7kk3e cursor-ui-1jkygx",
        children: PA(Jt, {
          color: "secondary",
          size: "sm",
          children: "No secrets yet. Values are only ever sent to the published app."
        })
      })
    }), e[9] = p) : p = e[9], p;
  }
  let d;
  if (e[10] !== n || e[11] !== c || e[12] !== i || e[13] !== l.secrets || e[14] !== r || e[15] !== s || e[16] !== u) {
    let p;
    e[18] !== n || e[19] !== c || e[20] !== i || e[21] !== r || e[22] !== s || e[23] !== u ? (p = f => PA(I9k, {
      busy: n,
      deploying: c.has(f.name),
      hosted: i,
      onDelete: r,
      onReplace: s,
      refusal: u.get(f.name),
      secret: f
    }, f.name), e[18] = n, e[19] = c, e[20] = i, e[21] = r, e[22] = s, e[23] = u, e[24] = p) : p = e[24], d = l.secrets.map(p), e[10] = n, e[11] = c, e[12] = i, e[13] = l.secrets, e[14] = r, e[15] = s, e[16] = u, e[17] = d;
  } else d = e[17];
  let h;
  return e[25] !== d ? (h = PA("ul", {
    role: "list",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-mkeg23 cursor-ui-1y0btm7 cursor-ui-13747pv cursor-ui-1043rbw",
    children: d
  }), e[25] = d, e[26] = h) : h = e[26], h;
}
function I9k(t) {
  const e = Ios(49),
    {
      busy: n,
      deploying: i,
      hosted: r,
      onDelete: s,
      onReplace: o,
      refusal: a,
      secret: l
    } = t;
  let c, u, d;
  e[0] !== i || e[1] !== r || e[2] !== a || e[3] !== l ? (c = k9k(l, {
    deploying: i,
    hosted: r
  }), u = f9k(c, {
    hosted: r
  }), d = _9k(c, l, a), e[0] = i, e[1] = r, e[2] = a, e[3] = l, e[4] = c, e[5] = u, e[6] = d) : (c = e[4], u = e[5], d = e[6]);
  const h = d;
  let p;
  e[7] !== l.updatedAtMs ? (p = l.updatedAtMs > 0 ? `Updated ${ewn(new Date(l.updatedAtMs), {
    includeAgo: !0
  })}` : void 0, e[7] = l.updatedAtMs, e[8] = p) : p = e[8];
  const f = p,
    g = l.state === "requested" ? "Set Value" : "Replace Value";
  let _;
  e[9] !== l.name ? (_ = PA(Jt, {
    color: "primary",
    rootStyle: xos.name,
    size: "sm",
    title: l.name,
    children: l.name
  }), e[9] = l.name, e[10] = _) : _ = e[10];
  let b;
  e[11] !== u.label || e[12] !== u.tone ? (b = PA(CAn, {
    tone: u.tone,
    children: u.label
  }), e[11] = u.label, e[12] = u.tone, e[13] = b) : b = e[13];
  let y;
  e[14] !== b || e[15] !== f ? (y = PA(Jt, {
    color: "secondary",
    rootStyle: xos.status,
    size: "sm",
    title: f,
    children: b
  }), e[14] = b, e[15] = f, e[16] = y) : y = e[16];
  const S = `Actions for ${l.name}`;
  let k;
  e[17] !== n || e[18] !== S ? (k = PA(mn.Trigger, {
    children: PA(co, {
      "aria-label": S,
      disabled: n,
      icon: "ellipsis",
      size: "sm",
      variant: "ghost"
    })
  }), e[17] = n, e[18] = S, e[19] = k) : k = e[19];
  const w = `Actions for ${l.name}`;
  let T;
  e[20] !== o || e[21] !== l.name ? (T = () => o(l.name), e[20] = o, e[21] = l.name, e[22] = T) : T = e[22];
  let I;
  e[23] !== g || e[24] !== T ? (I = PA(mn.Item, {
    label: g,
    onSelect: T,
    children: g
  }), e[23] = g, e[24] = T, e[25] = I) : I = e[25];
  let A;
  e[26] !== s || e[27] !== l.name ? (A = () => s(l.name), e[26] = s, e[27] = l.name, e[28] = A) : A = e[28];
  let P;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (P = PA(Jt, {
    color: "red",
    children: "Delete"
  }), e[29] = P) : P = e[29];
  let M;
  e[30] !== A ? (M = PA(mn.Item, {
    label: "Delete",
    onSelect: A,
    children: P
  }), e[30] = A, e[31] = M) : M = e[31];
  let N;
  e[32] !== I || e[33] !== M || e[34] !== w ? (N = h4e(mn.Content, {
    "aria-label": w,
    placement: "bottom-end",
    width: "max-content",
    children: [I, M]
  }), e[32] = I, e[33] = M, e[34] = w, e[35] = N) : N = e[35];
  let O;
  e[36] !== N || e[37] !== k ? (O = h4e(mn, {
    closeOnSelect: !0,
    children: [k, N]
  }), e[36] = N, e[37] = k, e[38] = O) : O = e[38];
  let U;
  e[39] !== O || e[40] !== _ || e[41] !== y ? (U = h4e("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-phwom3 cursor-ui-f6zju3 cursor-ui-cnij5n cursor-ui-1o7kk3e cursor-ui-g31tg3",
    children: [_, y, O]
  }), e[39] = O, e[40] = _, e[41] = y, e[42] = U) : U = e[42];
  let j;
  e[43] !== h ? (j = h === void 0 ? null : PA(Jt, {
    color: "red",
    "data-component": "app-secret-problem",
    rootStyle: xos.rowProblem,
    size: "sm",
    children: h
  }), e[43] = h, e[44] = j) : j = e[44];
  let $;
  return e[45] !== c || e[46] !== U || e[47] !== j ? ($ = h4e("li", {
    "data-component": "app-secret-row",
    "data-secret-status": c,
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-178xt8z cursor-ui-1g31smg cursor-ui-13fuv20 cursor-ui-1aeic0j",
    children: [U, j]
  }), e[45] = c, e[46] = U, e[47] = j, e[48] = $) : $ = e[48], $;
}
function x9k(t) {
  const e = Ios(56),
    {
      busy: n,
      replacingName: i,
      hosted: r,
      onClose: s,
      onSave: o
    } = t,
    [a, l] = Ysl(i ?? ""),
    [c, u] = Ysl("");
  let d, h, p, f, g, _, b, y;
  if (e[0] !== n || e[1] !== r || e[2] !== a || e[3] !== s || e[4] !== o || e[5] !== i || e[6] !== c) {
    const A = i === void 0 && a !== "" ? Xhf(a) : void 0;
    let P;
    e[15] !== n || e[16] !== a || e[17] !== c ? (P = !n && c !== "" && Xhf(a) === void 0, e[15] = n, e[16] = a, e[17] = c, e[18] = P) : P = e[18], d = P;
    let M;
    e[19] !== d || e[20] !== a || e[21] !== s || e[22] !== o || e[23] !== c ? (M = () => {
      d && o({
        name: a,
        value: c
      }).then(z => {
        z && s();
      });
    }, e[19] = d, e[20] = a, e[21] = s, e[22] = o, e[23] = c, e[24] = M) : M = e[24], h = M;
    let N;
    e[25] !== n || e[26] !== s || e[27] !== h ? (N = z => {
      z.key === "Enter" ? (z.preventDefault(), h()) : z.key === "Escape" && (z.preventDefault(), n || s());
    }, e[25] = n, e[26] = s, e[27] = h, e[28] = N) : N = e[28];
    const O = N;
    p = "app-secret-form", f = "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-pkkfsy", g = i === void 0 ? PA(ww, {
      "aria-invalid": A !== void 0,
      "aria-label": "Secret name",
      autoComplete: "off",
      autoFocus: !0,
      disabled: n,
      onChange: z => l(z.currentTarget.value.toUpperCase()),
      onKeyDown: O,
      placeholder: "API_KEY",
      size: "md",
      spellCheck: !1,
      value: a
    }) : null;
    const U = i === void 0 ? "Secret value" : `New value for ${i}`,
      j = i !== void 0;
    let $;
    e[29] === Symbol.for("react.memo_cache_sentinel") ? ($ = z => u(z.currentTarget.value), e[29] = $) : $ = e[29];
    const H = i === void 0 ? "Value" : `New value for ${i}`;
    e[30] !== n || e[31] !== O || e[32] !== U || e[33] !== j || e[34] !== H || e[35] !== c ? (_ = PA(ww, {
      "aria-label": U,
      autoComplete: "one-time-code",
      autoFocus: j,
      "data-1p-ignore": !0,
      "data-form-type": "other",
      "data-lpignore": "true",
      disabled: n,
      onChange: $,
      onKeyDown: O,
      placeholder: H,
      size: "md",
      spellCheck: !1,
      type: "password",
      value: c
    }), e[30] = n, e[31] = O, e[32] = U, e[33] = j, e[34] = H, e[35] = c, e[36] = _) : _ = e[36];
    const W = r ? "The value goes to the published app only and is never shown again. To test in a preview, add a development key to your environment secrets." : "The value goes out with the app's first publish and is never shown again. To test in a preview, add a development key to your environment secrets.";
    e[37] !== W ? (b = PA(Jt, {
      color: "secondary",
      size: "sm",
      children: W
    }), e[37] = W, e[38] = b) : b = e[38], y = A === void 0 ? null : PA(Jt, {
      color: "red",
      role: "alert",
      size: "sm",
      children: b9k(A)
    }), e[0] = n, e[1] = r, e[2] = a, e[3] = s, e[4] = o, e[5] = i, e[6] = c, e[7] = d, e[8] = h, e[9] = p, e[10] = f, e[11] = g, e[12] = _, e[13] = b, e[14] = y;
  } else d = e[7], h = e[8], p = e[9], f = e[10], g = e[11], _ = e[12], b = e[13], y = e[14];
  let S;
  e[39] !== n || e[40] !== s ? (S = PA(Fn, {
    disabled: n,
    onClick: s,
    size: "sm",
    variant: "secondary",
    children: "Cancel"
  }), e[39] = n, e[40] = s, e[41] = S) : S = e[41];
  const k = !d;
  let w;
  e[42] !== h || e[43] !== k ? (w = PA(Fn, {
    disabled: k,
    onClick: h,
    size: "sm",
    tone: "monochrome",
    variant: "primary",
    children: "Save"
  }), e[42] = h, e[43] = k, e[44] = w) : w = e[44];
  let T;
  e[45] !== S || e[46] !== w ? (T = h4e("div", {
    className: "cursor-ui-78zum5 cursor-ui-13a6bvl cursor-ui-ehausa",
    children: [S, w]
  }), e[45] = S, e[46] = w, e[47] = T) : T = e[47];
  let I;
  return e[48] !== p || e[49] !== T || e[50] !== f || e[51] !== g || e[52] !== _ || e[53] !== b || e[54] !== y ? (I = h4e("div", {
    "data-component": p,
    className: f,
    children: [g, _, b, y, T]
  }), e[48] = p, e[49] = T, e[50] = f, e[51] = g, e[52] = _, e[53] = b, e[54] = y, e[55] = I) : I = e[55], I;
}
var xos,
  A9k = L({
    "AppSecretsSettingsSection.js"() {
      "use strict";

      E(), Rt(), Cos(), $hf(), C9k(), xos = {
        rowProblem: {
          kE3dHu: "cursor-ui-1o7kk3e",
          kpe85a: "cursor-ui-1jkygx",
          kGO01o: "cursor-ui-1rgtt3y",
          $$css: !0
        },
        name: {
          kzQI83: "cursor-ui-1iyjqo2",
          k7Eaqz: "cursor-ui-euugli",
          kHjlTd: "cursor-ui-j0a0fe",
          kMv6JI: "cursor-ui-hayvgc",
          $$css: !0
        },
        status: {
          kmuXW: "cursor-ui-2lah0s",
          khDVqt: "cursor-ui-uxw1ft",
          $$css: !0
        }
      };
    }
  });
function Xsl(t) {
  return typeof t == "object" && t !== null && t._tag === Zsl;
}
function Qsl(t) {
  return !t || t.type !== "mention" || !Xsl(t.payload) ? null : t.payload.mentionItem;
}
var Zsl,
  Jsl = L({
    "composerMentionMenuPayload.js"() {
      "use strict";

      E(), Zsl = "promptInputMentionMenu";
    }
  });
import { jsx as xAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AAn } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qhf(t) {
  const e = AAn(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = xAn("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function DIi(t) {
  const e = AAn(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ozqiw3 cursor-ui-14rubhf"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = xAn("div", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function R9k(t) {
  const e = AAn(6),
    {
      children: n,
      widthPx: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "cursor-ui-2lah0s cursor-ui-e0pwq cursor-ui-19ypqd9 cursor-ui-1l09f48 cursor-ui-dpwr4b cursor-ui-kh2ocl cursor-ui-1vsofuc"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] !== i ? (o = i === void 0 ? s.style : {
    ...s.style,
    width: i
  }, e[1] = i, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n || e[4] !== o ? (a = xAn("span", {
    className: s.className,
    style: o,
    children: n
  }), e[3] = n, e[4] = o, e[5] = a) : a = e[5], a;
}
function RAn(t) {
  const e = AAn(5),
    {
      children: n,
      variant: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-4b2ntj cursor-ui-uxw1ft"
    },
    2: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-1wd3ewq"
    },
    1: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-19aaqeu"
    },
    3: {
      className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-2lah0s cursor-ui-1wm8ruf cursor-ui-snq1vn cursor-ui-uxw1ft cursor-ui-19aaqeu"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "file") << 1 | (i === "leaf") << 0];
  let o;
  return e[1] !== s.className || e[2] !== s.style || e[3] !== n ? (o = xAn("span", {
    className: s.className,
    style: s.style,
    children: n
  }), e[1] = s.className, e[2] = s.style, e[3] = n, e[4] = o) : o = e[4], o;
}
function P9k(t) {
  const e = AAn(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "cursor-ui-3nfvp2 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-1pwdyn5 cursor-ui-1vatr1o cursor-ui-l56j7k"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = xAn("span", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function M9k(t) {
  const e = AAn(4),
    {
      children: n,
      onClick: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "cursor-ui-9f619 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-1buc1yo cursor-ui-16vt6tx cursor-ui-1l37tef cursor-ui-1kb82z cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-4b2ntj cursor-ui-jb2p0i cursor-ui-1wm8ruf cursor-ui-1xfvgam cursor-ui-2b8uid cursor-ui-1ypdohk cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  return e[1] !== n || e[2] !== i ? (o = xAn("button", {
    type: "button",
    className: s.className,
    style: s.style,
    onClick: i,
    children: n
  }), e[1] = n, e[2] = i, e[3] = o) : o = e[3], o;
}
var D9k = L({
  "ComposerMentionPreviewPrimitives.js"() {
    "use strict";

    E();
  }
});
import { jsx as NO, jsxs as p4e, Fragment as N9k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NIi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Zhf(t) {
  return typeof t == "object" && t !== null && t.case === "folderSelection";
}
function L9k(t) {
  return typeof t == "object" && t !== null && t.case === "fileSelection";
}
function O9k(t) {
  return typeof t == "object" && t !== null && t.case === "codeSelection";
}
function eol(t) {
  const e = NIi(2),
    {
      count: n
    } = t;
  if (n <= 0) return null;
  let i;
  if (e[0] !== n) {
    const r = [];
    for (let s = 0; s < n; s = s + 1, s) r.push(NO(R9k, {
      widthPx: npf
    }, s));
    i = NO(N9k, {
      children: r
    }), e[0] = n, e[1] = i;
  } else i = e[1];
  return i;
}
function Jhf(t) {
  if (t.length <= tol) return {
    collapsed: null,
    expanded: t
  };
  const e = t.length - tol;
  return {
    collapsed: t.slice(0, e).join("/"),
    expanded: t.slice(e)
  };
}
function epf(t) {
  const e = [];
  for (const n of t) {
    const i = e[e.length - 1];
    e.push(i ? `${i}/${n}` : n);
  }
  return e;
}
function F9k(t) {
  const e = [t.secondaryText, t.description];
  for (const n of e) {
    const i = n?.trim();
    if (i && i.length > 0) return i;
  }
  return null;
}
function B9k(t) {
  const e = t.label.trim(),
    n = e.length > 0 ? e : "file",
    i = F9k(t);
  if (i) {
    const s = (i.endsWith("/") ? `${i}${n}` : `${i}/${n}`).split("/").filter(Boolean),
      o = s[s.length - 1] ?? n;
    return {
      dirSegments: s.slice(0, -1),
      fileName: o
    };
  }
  return {
    dirSegments: [],
    fileName: n
  };
}
function U9k(t) {
  const e = M_e(djr(t));
  return e.icon.kind === "cursor" ? NO($t, {
    color: "tertiary",
    name: e.icon.name
  }) : e.icon.kind === "image" ? NO(ajr, {
    src: e.icon.src,
    statusDot: e.statusDot
  }) : NO(I4, {
    name: e.icon.fileName
  });
}
function j9k(t) {
  const e = NIi(19),
    {
      collapsed: n,
      expanded: i,
      fileRow: r
    } = t,
    s = i.length;
  let o;
  e[0] !== i ? (o = epf(i), e[0] = i, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n ? (l = n !== null && NO(DIi, {
    children: p4e(RAn, {
      children: [NO($t, {
        color: "tertiary",
        name: "folder"
      }), NO("span", {
        children: n
      })]
    })
  }), e[2] = n, e[3] = l) : l = e[3];
  let c;
  if (e[4] !== n || e[5] !== i || e[6] !== a) {
    let h;
    e[8] !== n || e[9] !== a ? (h = (p, f) => {
      const g = n !== null ? f + 1 : f;
      return p4e(DIi, {
        children: [NO(eol, {
          count: g
        }), p4e(RAn, {
          children: [NO($t, {
            color: "tertiary",
            name: "folder"
          }), NO("span", {
            children: p
          })]
        })]
      }, `path-${a[f]}`);
    }, e[8] = n, e[9] = a, e[10] = h) : h = e[10], c = i.map(h), e[4] = n, e[5] = i, e[6] = a, e[7] = c;
  } else c = e[7];
  let u;
  e[11] !== n || e[12] !== s || e[13] !== r ? (u = r && p4e(DIi, {
    children: [NO(eol, {
      count: n !== null ? s + 1 : s
    }), r]
  }), e[11] = n, e[12] = s, e[13] = r, e[14] = u) : u = e[14];
  let d;
  return e[15] !== l || e[16] !== c || e[17] !== u ? (d = p4e(Qhf, {
    children: [l, c, u]
  }), e[15] = l, e[16] = c, e[17] = u, e[18] = d) : d = e[18], d;
}
function $9k(t) {
  const e = NIi(16);
  let n, i;
  if (e[0] !== t.item) {
    const {
      dirSegments: d,
      fileName: h
    } = B9k(t.item);
    n = h, i = Jhf(d), e[0] = t.item, e[1] = n, e[2] = i;
  } else n = e[1], i = e[2];
  const {
    collapsed: r,
    expanded: s
  } = i;
  let o;
  e[3] !== t.item ? (o = U9k(t.item), e[3] = t.item, e[4] = o) : o = e[4];
  let a;
  e[5] !== o ? (a = NO(P9k, {
    children: o
  }), e[5] = o, e[6] = a) : a = e[6];
  let l;
  e[7] !== n ? (l = NO("span", {
    children: n
  }), e[7] = n, e[8] = l) : l = e[8];
  let c;
  e[9] !== a || e[10] !== l ? (c = p4e(RAn, {
    variant: "file",
    children: [a, l]
  }), e[9] = a, e[10] = l, e[11] = c) : c = e[11];
  let u;
  return e[12] !== r || e[13] !== s || e[14] !== c ? (u = NO(j9k, {
    collapsed: r,
    expanded: s,
    fileRow: c
  }), e[12] = r, e[13] = s, e[14] = c, e[15] = u) : u = e[15], u;
}
function tpf(t) {
  const e = NIi(7);
  if (!t.mentionCursorIgnore) {
    let s;
    return e[0] !== t.item ? (s = NO($9k, {
      item: t.item
    }), e[0] = t.item, e[1] = s) : s = e[1], s;
  }
  const n = t.mentionCursorIgnore === "globalignore" ? "Blocked by globalignore" : "Blocked by .cursorignore";
  let i;
  e[2] !== t ? (i = s => {
    s.preventDefault(), s.stopPropagation(), t.onMentionCursorIgnoreOverlayClick?.();
  }, e[2] = t, e[3] = i) : i = e[3];
  let r;
  return e[4] !== n || e[5] !== i ? (r = NO(M9k, {
    onClick: i,
    children: n
  }), e[4] = n, e[5] = i, e[6] = r) : r = e[6], r;
}
function H9k(t) {
  const e = NIi(10);
  let n, i, r, s;
  if (e[0] !== t.relativePath) {
    s = Symbol.for("react.early_return_sentinel");
    e: {
      const a = t.relativePath.length > 0 ? t.relativePath.split("/").filter(Boolean) : [];
      if (a.length === 0) {
        let h;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (h = p4e(RAn, {
          children: [NO($t, {
            color: "tertiary",
            name: "folder"
          }), NO("span", {
            children: "All files and folders"
          })]
        }), e[5] = h) : h = e[5], s = h;
        break e;
      }
      const {
          collapsed: l,
          expanded: c
        } = Jhf(a),
        u = c.length - 1,
        d = epf(c);
      n = Qhf, i = l !== null && NO(DIi, {
        children: p4e(RAn, {
          children: [NO($t, {
            color: "tertiary",
            name: "folder"
          }), NO("span", {
            children: l
          })]
        })
      }), r = c.map((h, p) => {
        const f = l !== null ? p + 1 : p;
        return p4e(DIi, {
          children: [NO(eol, {
            count: f
          }), p4e(RAn, {
            variant: p === u ? "leaf" : void 0,
            children: [NO($t, {
              color: "tertiary",
              name: "folder"
            }), NO("span", {
              children: h
            })]
          })]
        }, `folder-${d[p]}`);
      });
    }
    e[0] = t.relativePath, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  if (s !== Symbol.for("react.early_return_sentinel")) return s;
  let o;
  return e[6] !== n || e[7] !== i || e[8] !== r ? (o = p4e(n, {
    children: [i, r]
  }), e[6] = n, e[7] = i, e[8] = r, e[9] = o) : o = e[9], o;
}
var npf,
  tol,
  nol,
  iol,
  rol,
  sol,
  ool = L({
    "defaultComposerMentionPreviews.js"() {
      "use strict";

      E(), Rt(), D9k(), npf = 12, tol = 4, nol = {
        id: "file-path-staircase",
        priority: 20,
        match: t => t.type === "file" && L9k(t.payload),
        Preview: t => NO(tpf, {
          ...t
        })
      }, iol = {
        id: "code-path-staircase",
        priority: 18,
        match: t => t.type === "code" && O9k(t.payload),
        Preview: t => NO(tpf, {
          ...t
        })
      }, rol = {
        id: "folder-staircase",
        priority: 10,
        match: t => t.type === "folder" && Zhf(t.payload),
        Preview: ({
          item: t
        }) => {
          const e = Zhf(t.payload) ? t.payload.relativePath : "";
          return NO(H9k, {
            relativePath: e
          });
        }
      }, sol = [nol, iol, rol];
    }
  });
function ipf(...t) {
  const e = [];
  for (const n of t) n && e.push(...n);
  return e.sort((n, i) => (i.priority ?? 0) - (n.priority ?? 0));
}
function aol(t, e, n) {
  if (!e) return null;
  const i = t.find(r => r.match(e));
  return i ? i.Preview({
    ...n,
    item: e
  }) : null;
}
var lol = L({
  "composerMentionPreview.types.js"() {
    "use strict";

    E();
  }
});
import { jsx as rpf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as W9k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as spf, useContext as opf } from "./react-runtime/react/esm-index-production.js";
function G9k(t) {
  return t.id ?? t.title;
}
function q9k(t) {
  return t.visibleItemsCount ?? LIi;
}
function z9k(t, e) {
  if (!e || t.length <= 1) return t;
  const n = t.flatMap(i => i.items);
  return n.length === 0 ? [] : [{
    id: "search-results",
    title: "Results",
    items: n
  }];
}
function col(t, e, n) {
  const i = [];
  let r = 0;
  for (const s of z9k(t, n)) {
    const o = G9k(s),
      a = e.has(o),
      l = q9k(s),
      c = !n && s.items.length > l,
      u = a || n ? s.items : s.items.slice(0, l),
      d = c && !a ? s.items.length - l : 0;
    i.push({
      section: s,
      expansionKey: o,
      visibleItems: u,
      remainingCount: d,
      firstFlatIndex: r
    }), r += u.length + (d > 0 ? 1 : 0);
  }
  return {
    sections: i,
    flatCount: r
  };
}
function Aos(t, e, n) {
  const {
      isSearching: i,
      hasAddSkill: r = !1
    } = n,
    s = [],
    {
      sections: o
    } = col(t, e, i);
  for (const {
    section: a,
    expansionKey: l,
    visibleItems: c,
    remainingCount: u
  } of o) {
    const d = !i && a.title ? a.title : void 0;
    c.forEach((h, p) => {
      s.push(p === 0 && d ? {
        kind: "item",
        item: h,
        sectionHeaderTitle: d
      } : {
        kind: "item",
        item: h
      });
    }), u > 0 && s.push({
      kind: "showMore",
      sectionExpansionKey: l,
      remainingCount: u
    });
  }
  return r && o.length > 0 && s.push({
    kind: "addSkill"
  }), s;
}
function V9k(t, e, n, i = !1) {
  const {
    sections: r,
    flatCount: s
  } = col(t, e, n);
  return s + (i && r.length > 0 ? 1 : 0);
}
function apf(t, e, n) {
  const {
    isSearching: i,
    index: r,
    hasAddSkill: s = !1
  } = n;
  return r < 0 ? null : Aos(t, e, {
    isSearching: i,
    hasAddSkill: s
  })[r] ?? null;
}
function lpf() {
  const t = opf(uol);
  if (!t) throw new Error("useComposerSlashMenuContext must be used within ComposerSlashMenuProvider");
  return t;
}
function K9k() {
  return opf(dol);
}
function Y9k(t) {
  const e = W9k(21),
    {
      children: n,
      sections: i,
      onItemSelect: r,
      onAddSkill: s,
      expandedSections: o,
      onExpandedSectionsChange: a,
      isSearching: l,
      isLoading: c,
      itemPrefix: u,
      variant: d,
      mentionSidePreview: h,
      selectedIndex: p,
      emptyStateText: f
    } = t,
    g = l === void 0 ? !1 : l,
    _ = c === void 0 ? !1 : c,
    b = u === void 0 ? "/" : u,
    y = d === void 0 ? "default" : d,
    S = h === void 0 ? null : h,
    k = p === void 0 ? null : p,
    w = f === void 0 ? "No commands found" : f;
  let T;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (T = new Set(), e[0] = T) : T = e[0];
  const [I, A] = UW(o, T, a, "ComposerSlashMenu.Provider");
  let P;
  e[1] !== A ? (P = $ => {
    A(H => {
      const W = new Set(H);
      return W.has($) ? W.delete($) : W.add($), W;
    });
  }, e[1] = A, e[2] = P) : P = e[2];
  const M = P;
  let N;
  e[3] !== w || e[4] !== I || e[5] !== _ || e[6] !== g || e[7] !== b || e[8] !== S || e[9] !== s || e[10] !== r || e[11] !== i || e[12] !== M || e[13] !== y ? (N = {
    sections: i,
    selectItem: r,
    expandedSections: I,
    toggleSectionExpanded: M,
    onAddSkill: s,
    isSearching: g,
    isLoading: _,
    itemPrefix: b,
    variant: y,
    mentionSidePreview: S,
    emptyStateText: w
  }, e[3] = w, e[4] = I, e[5] = _, e[6] = g, e[7] = b, e[8] = S, e[9] = s, e[10] = r, e[11] = i, e[12] = M, e[13] = y, e[14] = N) : N = e[14];
  const O = N;
  let U;
  e[15] !== n || e[16] !== k ? (U = rpf(dol.Provider, {
    value: k,
    children: n
  }), e[15] = n, e[16] = k, e[17] = U) : U = e[17];
  let j;
  return e[18] !== U || e[19] !== O ? (j = rpf(uol.Provider, {
    value: O,
    children: U
  }), e[18] = U, e[19] = O, e[20] = j) : j = e[20], j;
}
var LIi,
  uol,
  dol,
  Ros = L({
    "ComposerSlashMenuContext.js"() {
      "use strict";

      E(), Rt(), LIi = 3, uol = spf(null), dol = spf(null);
    }
  });
function X9k(t) {
  if (t !== void 0) switch (t.scope) {
    case "builtin":
    case "managed":
      return "built-in";
    case "workspace":
      return "repo";
    case "team":
      return "team";
    case "user":
      return "user";
    case "plugin":
      return "plugin";
    case "legacy":
      return;
    default:
      return t.scope;
  }
}
function Pos(t) {
  return t.scope ?? X9k(t.slashSubject);
}
function hol(t) {
  return t.pluginAttribution?.publishedByCursor === !0 || Pos(t) === "built-in";
}
function Mos(t) {
  return (t.type === "skill" || t.type === "command" || t.type === "subagent") && hol(t);
}
function Q9k(t) {
  const e = t.pluginAttribution?.publisherDisplayName?.trim();
  if (e) return {
    label: e,
    source: "plugin"
  };
  if (Mos(t)) return {
    label: "Cursor",
    source: "cursor"
  };
  const n = t.authorshipLabel?.trim();
  return n ? {
    label: n,
    source: "authorship"
  } : void 0;
}
var cpf = L({
  "composerSlashItemScope.js"() {
    "use strict";

    E();
  }
});
function upf(t, e) {
  return Number.isFinite(t) && t > 0 ? t : e;
}
function OIi(t, e) {
  return Number.isFinite(t) && t >= 0 ? t : e;
}
function dpf(t, e) {
  return Number.isInteger(t) && t >= 0 ? t : e;
}
function Z9k(t, e) {
  if (t === void 0) return e;
  const n = [...new Set(t.filter(i => Number.isInteger(i) && i >= 0))].sort((i, r) => i - r);
  return n.length > 0 ? n : e;
}
function J9k(t) {
  if (t === void 0) return _G;
  const e = pol.get(t);
  if (e !== void 0) return e;
  const n = {
    halfLifeMs: upf(t.halfLifeMs ?? _G.halfLifeMs, _G.halfLifeMs),
    teamPseudoCountCap: OIi(t.teamPseudoCountCap ?? _G.teamPseudoCountCap, _G.teamPseudoCountCap),
    teamMinSampleCount: OIi(t.teamMinSampleCount ?? _G.teamMinSampleCount, _G.teamMinSampleCount),
    teamMinScore: OIi(t.teamMinScore ?? _G.teamMinScore, _G.teamMinScore),
    discoveryPersonalRecencyWindowMs: OIi(t.discoveryPersonalRecencyWindowMs ?? _G.discoveryPersonalRecencyWindowMs, _G.discoveryPersonalRecencyWindowMs),
    policy: t.policy ?? _G.policy,
    visibleItemCount: dpf(t.visibleItemCount ?? _G.visibleItemCount, _G.visibleItemCount),
    discoverySlotIndices: Z9k(t.discoverySlotIndices, _G.discoverySlotIndices),
    protectedTopCount: dpf(t.protectedTopCount ?? _G.protectedTopCount, _G.protectedTopCount),
    maxDiscoveryScoreDeficit: t.maxDiscoveryScoreDeficit === Number.POSITIVE_INFINITY ? Number.POSITIVE_INFINITY : OIi(t.maxDiscoveryScoreDeficit ?? _G.maxDiscoveryScoreDeficit, _G.maxDiscoveryScoreDeficit),
    discoverySeed: t.discoverySeed ?? _G.discoverySeed
  };
  return pol.set(t, n), n;
}
function eBk(t) {
  return t !== void 0 && Number.isInteger(t) && t >= 0 ? t : void 0;
}
function tBk(t, e, n = Dos) {
  const i = t?.counters.selected ?? 0,
    r = t?.lastAt.selectedAtMs;
  if (!(i > 0) || r === void 0) return 0;
  const s = upf(n, Dos),
    o = Math.max(0, e - r);
  return i * .5 ** (o / s);
}
function nBk(t, e, n) {
  const i = tBk(t.evidence.local, e, n.halfLifeMs),
    r = eBk(t.evidence.legacyMruRank),
    s = i === 0 && r !== void 0 ? 1 / (r + 1) : 0;
  return {
    personalScore: i + s,
    hasPersonalEvidence: t.isPinned || i > 0 || s > 0
  };
}