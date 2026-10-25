function _9C(t) {
  const e = m9C(93),
    {
      repos: n,
      onBack: i,
      onStartSetup: r,
      onSaved: s,
      onBusyChange: o
    } = t,
    a = g9C();
  let l;
  e[0] !== n ? (l = n.map(b9C), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n ? (u = Cp_(n), e[2] = n, e[3] = u) : u = e[3];
  const d = u,
    h = u9C(c),
    p = d9C(),
    f = h9C(),
    [g, _] = U4s(null),
    [b, y] = U4s(""),
    [S, k] = U4s(!1),
    [w, T] = U4s(null);
  let I;
  e[4] !== h.files || e[5] !== g ? (I = J4C({
    files: h.files,
    choice: g
  }), e[4] = h.files, e[5] = g, e[6] = I) : I = e[6];
  const A = I,
    P = A !== void 0,
    M = h.files.length > 0,
    N = h.isDetecting;
  let O;
  e[7] !== p || e[8] !== P ? (O = e9C({
    savesFromRepoFile: P,
    saveScope: p
  }), e[7] = p, e[8] = P, e[9] = O) : O = e[9];
  const U = O,
    j = p === "personal" || p === "team",
    $ = S || f.isPending;
  let H, W;
  e[10] !== $ || e[11] !== o ? (H = () => {
    o($);
  }, W = [$, o], e[10] = $, e[11] = o, e[12] = H, e[13] = W) : (H = e[12], W = e[13]), f9C(H, W);
  const z = h.files.length === 1;
  let K;
  if (e[14] !== h.files || e[15] !== z || e[16] !== n.length) {
    let Le;
    e[18] !== z ? (Le = Pe => ({
      value: Pe.repoUrl,
      label: pyc(Pe.repoUrl),
      labelMeta: z ? eH(EB, {
        size: "sm",
        variant: "success",
        children: "Recommended"
      }) : void 0
    }), e[18] = z, e[19] = Le) : Le = e[19];
    const qe = `Agent explores the ${n.length > 1 ? "codebases" : "codebase"} and writes a new environment.json.`;
    let Ue;
    e[20] !== qe ? (Ue = {
      value: B4s,
      label: "Start from scratch",
      description: qe
    }, e[20] = qe, e[21] = Ue) : Ue = e[21], K = [...h.files.map(Le), Ue], e[14] = h.files, e[15] = z, e[16] = n.length, e[17] = K;
  } else K = e[17];
  const G = K;
  let Y;
  e[22] !== r || e[23] !== n || e[24] !== b ? (Y = async () => {
    T(null), k(!0);
    try {
      await r({
        repos: n,
        userInstructions: b
      });
    } catch (Le) {
      const qe = Le;
      T(qe instanceof Error ? qe.message : "Failed to start environment setup."), k(!1);
    }
  }, e[22] = r, e[23] = n, e[24] = b, e[25] = Y) : Y = e[25];
  const Q = Y;
  let X;
  e[26] !== f || e[27] !== s || e[28] !== n || e[29] !== p || e[30] !== A?.repoUrl ? (X = () => {
    p !== "personal" && p !== "team" || f.mutate({
      scope: p,
      environmentName: Z4C(n),
      repoConfig: i9C({
        repos: n,
        environmentJsonRepoUrl: A?.repoUrl
      })
    }, {
      onSuccess: Le => s(Le)
    });
  }, e[26] = f, e[27] = s, e[28] = n, e[29] = p, e[30] = A?.repoUrl, e[31] = X) : X = e[31];
  const ee = X,
    te = w ?? f.error?.message,
    ie = $ || N || n.length === 0 || (U === "save" ? !j : p === "pending");
  let re;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (re = eH("div", {
    className: "glass-1t8xvyj glass-1jkygx glass-1o7kk3e",
    children: eH("img", {
      alt: "",
      src: Dp_,
      className: "glass-1lliihq glass-h8yej3 glass-1ymw6g glass-l1xv1r glass-1m7fhj7 glass-59yu97"
    })
  }), e[32] = re) : re = e[32];
  let se, oe;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (se = eH("span", {
    className: "glass-2lah0s",
    children: "Set up Environment for"
  }), oe = eH($t, {
    "aria-hidden": !0,
    name: "folder",
    size: "sm",
    rootStyle: tht.noShrink
  }), e[33] = se, e[34] = oe) : (se = e[33], oe = e[34]);
  let le;
  e[35] !== d ? (le = eH(xr.Title, {
    children: ZYe("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli",
      children: [se, oe, eH("span", {
        title: d,
        className: "glass-euugli glass-6ikm8r glass-lyipyv glass-uxw1ft",
        children: d
      })]
    })
  }), e[35] = d, e[36] = le) : le = e[36];
  let ce;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (ce = eH(xr.Close, {}), e[37] = ce) : ce = e[37];
  let ae;
  e[38] !== le ? (ae = ZYe(xr.Header, {
    rootStyle: tht.headerBeforeContent,
    children: [le, ce]
  }), e[38] = le, e[39] = ae) : ae = e[39];
  const de = M || void 0,
    ue = M && tht.hidden;
  let pe;
  e[40] !== ue ? (pe = [tht.explainer, ue], e[40] = ue, e[41] = pe) : pe = e[41];
  let me;
  e[42] !== de || e[43] !== pe ? (me = eH(Jt, {
    "aria-hidden": de,
    as: "p",
    color: "secondary",
    rootStyle: pe,
    size: "md",
    children: Ip_
  }), e[42] = de, e[43] = pe, e[44] = me) : me = e[44];
  const fe = !M || void 0,
    be = !M && tht.hidden;
  let ge;
  e[45] !== be ? (ge = [tht.explainer, be], e[45] = be, e[46] = ge) : ge = e[46];
  let _e;
  e[47] !== fe || e[48] !== ge ? (_e = eH(Jt, {
    "aria-hidden": fe,
    as: "p",
    color: "secondary",
    rootStyle: ge,
    size: "md",
    children: xp_
  }), e[47] = fe, e[48] = ge, e[49] = _e) : _e = e[49];
  let Ee;
  e[50] !== me || e[51] !== _e ? (Ee = ZYe("div", {
    "data-testid": "env-setup-explainer",
    className: "glass-rvj5dj glass-euugli",
    children: [me, _e]
  }), e[50] = me, e[51] = _e, e[52] = Ee) : Ee = e[52];
  let ye;
  e[53] !== M || e[54] !== $ || e[55] !== z || e[56] !== P || e[57] !== A?.repoUrl || e[58] !== G ? (ye = M ? ZYe("div", {
    "data-testid": "env-setup-source-slot",
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli",
    children: [eH(Jt, {
      color: "primary",
      size: "md",
      children: "environment.json location"
    }), eH(F1, {
      "aria-label": "environment.json location",
      disabled: $,
      matchAnchorWidth: !0,
      onValueChange: Le => {
        Le !== null && _(Le);
      },
      options: G,
      size: "lg",
      trailing: z && P ? eH(EB, {
        size: "sm",
        variant: "success",
        children: "Recommended"
      }) : void 0,
      value: A?.repoUrl ?? B4s
    })]
  }) : null, e[53] = M, e[54] = $, e[55] = z, e[56] = P, e[57] = A?.repoUrl, e[58] = G, e[59] = ye) : ye = e[59];
  let Te;
  e[60] !== a || e[61] !== $ || e[62] !== N || e[63] !== P || e[64] !== b ? (Te = P ? null : ZYe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli",
    children: [eH("label", {
      htmlFor: a,
      children: eH(Jt, {
        color: "primary",
        size: "md",
        children: "Context for the agent (optional)"
      })
    }), eH(Fu.Root, {
      disabled: $ || N,
      layout: "textarea",
      size: "lg",
      children: eH(Fu.Textarea, {
        "data-testid": "env-setup-user-instructions",
        id: a,
        minRows: 4,
        onChange: Le => y(Le.target.value),
        placeholder: "Add custom setup steps, required services, network requirements, or commands to run the app.",
        value: b
      })
    })]
  }), e[60] = a, e[61] = $, e[62] = N, e[63] = P, e[64] = b, e[65] = Te) : Te = e[65];
  let Ce;
  e[66] !== p ? (Ce = p === "unavailable" ? ZYe(Jt, {
    as: "p",
    color: "tertiary",
    "data-testid": "env-setup-save-unavailable",
    size: "sm",
    children: [q5v, " ", z5v]
  }) : null, e[66] = p, e[67] = Ce) : Ce = e[67];
  let De;
  e[68] !== te ? (De = te != null ? eH(Jt, {
    as: "p",
    color: "red",
    size: "md",
    children: te
  }) : null, e[68] = te, e[69] = De) : De = e[69];
  let Re;
  e[70] !== Ee || e[71] !== ye || e[72] !== Te || e[73] !== Ce || e[74] !== De ? (Re = ZYe(xr.Content, {
    rootStyle: tht.body,
    children: [Ee, ye, Te, Ce, De]
  }), e[70] = Ee, e[71] = ye, e[72] = Te, e[73] = Ce, e[74] = De, e[75] = Re) : Re = e[75];
  let Me;
  e[76] !== $ || e[77] !== i ? (Me = eH(Fn, {
    disabled: $,
    onClick: i,
    variant: "secondary",
    children: "Back"
  }), e[76] = $, e[77] = i, e[78] = Me) : Me = e[78];
  let Fe;
  e[79] !== f || e[80] !== ee || e[81] !== Q || e[82] !== ie || e[83] !== S || e[84] !== U ? (Fe = eH("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: U === "save" ? eH(Fn, {
      "data-testid": "env-setup-save",
      disabled: ie,
      onClick: ee,
      variant: "primary",
      children: f.isPending ? "Saving..." : "Save"
    }) : ZYe(Fn, {
      "data-testid": "env-setup-get-started",
      disabled: ie,
      onClick: () => {
        Q();
      },
      variant: "primary",
      children: [S ? "Starting..." : "Get started", S ? null : eH($t, {
        "aria-hidden": !0,
        name: "arrow-right-up",
        size: "sm"
      })]
    })
  }), e[79] = f, e[80] = ee, e[81] = Q, e[82] = ie, e[83] = S, e[84] = U, e[85] = Fe) : Fe = e[85];
  let we;
  e[86] !== Me || e[87] !== Fe ? (we = ZYe(xr.Footer, {
    rootStyle: tht.footer,
    children: [Me, Fe]
  }), e[86] = Me, e[87] = Fe, e[88] = we) : we = e[88];
  let $e;
  return e[89] !== ae || e[90] !== Re || e[91] !== we ? ($e = ZYe(v9C, {
    children: [re, ae, Re, we]
  }), e[89] = ae, e[90] = Re, e[91] = we, e[92] = $e) : $e = e[92], $e;
}
function b9C(t) {
  return t.url;
}
var Dp_,
  tht,
  y9C = L({
    "env-setup-context-step.react.js"() {
      "use strict";

      E(), _2t(), Rt(), Yi(), Ap_(), p9C(), Dp_ = Gp.asBrowserUri("vs/glass/browser/media/cloud-environment-setup.png").toString(!0), tht = {
        noShrink: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        },
        headerBeforeContent: {
          kGO01o: "glass-18d9i69",
          $$css: !0
        },
        body: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-1jlwbde",
          k7Eaqz: "glass-euugli",
          kLKAdn: "glass-1t8xvyj",
          $$css: !0
        },
        explainer: {
          kEXP64: "glass-crlgei",
          k1lYIM: "glass-1agbcgv",
          keoZOQ: "glass-dj266r",
          k1K539: "glass-at24cr",
          $$css: !0
        },
        hidden: {
          k33iCy: "glass-lshs6z",
          $$css: !0
        },
        footer: {
          kjj79g: "glass-1qughib",
          $$css: !0
        }
      };
    }
  });
import { c as S9C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as k9C } from "./react-runtime/react/esm-index-production.js";
import { jsx as w7e, jsxs as Ztn, Fragment as w9C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C9C(t) {
  const e = S9C(54),
    {
      pinnedRepos: n,
      selectedRepos: i,
      onSelectionChange: r,
      onCancel: s,
      onContinue: o
    } = t,
    a = Qe($1),
    l = Ebc(),
    [c, u] = k9C("");
  let d;
  e[0] !== a ? (d = {
    allowCachedGitRepoProjects: !0,
    cloudEnvService: a,
    includeGitRepoProjects: !0
  }, e[0] = a, e[1] = d) : d = e[1];
  const {
    cloudProjects: h,
    isLoadingGitRepoProjects: p
  } = e1e(d);
  let f;
  e[2] !== a || e[3] !== c ? (f = {
    cloudEnvService: a,
    searchQuery: c
  }, e[2] = a, e[3] = c, e[4] = f) : f = e[4];
  const {
    hits: g
  } = b4s(f);
  let _;
  e[5] !== h || e[6] !== g ? (_ = id_(h, g).flatMap(T9C), e[5] = h, e[6] = g, e[7] = _) : _ = e[7];
  const b = _;
  let y, S, k, w, T, I, A, P, M;
  if (e[8] !== b || e[9] !== p || e[10] !== l || e[11] !== r || e[12] !== n || e[13] !== c || e[14] !== i) {
    const K = t9C({
      pinnedRepos: n,
      catalogRepos: b,
      query: c
    });
    S = l !== void 0 && i.length >= l, e[24] === Symbol.for("react.memo_cache_sentinel") ? (k = Ztn(xr.Header, {
      rootStyle: fyc.headerBeforeContent,
      children: [Ztn("div", {
        children: [w7e(xr.Title, {
          children: "Create environment"
        }), w7e(xr.Description, {
          children: "Create a new environment by selecting one or more repositories."
        })]
      }), w7e(xr.Close, {})]
    }), e[24] = k) : k = e[24], y = xr.Content, P = fyc.content;
    let G;
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (G = Y => u(Y.target.value), e[25] = G) : G = e[25], e[26] !== c ? (M = w7e(ww, {
      "aria-label": "Search repositories",
      autoFocus: !0,
      onChange: G,
      placeholder: "Search repositories",
      spellCheck: !1,
      value: c
    }), e[26] = c, e[27] = M) : M = e[27], w = "Repositories", T = "group", I = "glass-78zum5 glass-dt5ytf glass-qitzto glass-1odjw0f glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1m7fhj7", A = K.length === 0 ? w7e("div", {
      className: "glass-78zum5 glass-l56j7k glass-1n6jgo6",
      children: w7e(Jt, {
        color: "tertiary",
        size: "sm",
        children: p ? "Loading repositories\u2026" : "No repositories found"
      })
    }) : K.map(Y => {
      const Q = Tp_(i, Y),
        X = pyc(Y.url);
      return Ztn("label", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-uve7l6 glass-16b7oty glass-1rgtt3y glass-o7x2bt glass-1ypdohk glass-jbqb8w glass-1iuyybk",
        children: [w7e(X3, {
          "aria-label": X,
          checked: Q,
          disabled: !Q && S,
          onCheckedChange: () => r(n9C({
            selectedRepos: i,
            repo: Y,
            maxRepos: l
          })),
          size: "sm"
        }), w7e(Jt, {
          color: "primary",
          size: "md",
          truncate: !0,
          children: X
        })]
      }, Y.url);
    }), e[8] = b, e[9] = p, e[10] = l, e[11] = r, e[12] = n, e[13] = c, e[14] = i, e[15] = y, e[16] = S, e[17] = k, e[18] = w, e[19] = T, e[20] = I, e[21] = A, e[22] = P, e[23] = M;
  } else y = e[15], S = e[16], k = e[17], w = e[18], T = e[19], I = e[20], A = e[21], P = e[22], M = e[23];
  let N;
  e[28] !== w || e[29] !== T || e[30] !== I || e[31] !== A ? (N = w7e("div", {
    "aria-label": w,
    role: T,
    className: I,
    children: A
  }), e[28] = w, e[29] = T, e[30] = I, e[31] = A, e[32] = N) : N = e[32];
  let O;
  e[33] !== S || e[34] !== l ? (O = S ? Ztn(Jt, {
    color: "tertiary",
    size: "sm",
    children: ["Environments can include up to ", l, " repositories."]
  }) : null, e[33] = S, e[34] = l, e[35] = O) : O = e[35];
  let U;
  e[36] !== y || e[37] !== N || e[38] !== O || e[39] !== P || e[40] !== M ? (U = Ztn(y, {
    rootStyle: P,
    children: [M, N, O]
  }), e[36] = y, e[37] = N, e[38] = O, e[39] = P, e[40] = M, e[41] = U) : U = e[41];
  let j;
  e[42] !== s ? (j = w7e(Fn, {
    onClick: s,
    variant: "secondary",
    children: "Cancel"
  }), e[42] = s, e[43] = j) : j = e[43];
  const $ = i.length === 0;
  let H;
  e[44] !== o || e[45] !== $ ? (H = w7e(Fn, {
    disabled: $,
    onClick: o,
    variant: "primary",
    children: "Continue"
  }), e[44] = o, e[45] = $, e[46] = H) : H = e[46];
  let W;
  e[47] !== j || e[48] !== H ? (W = Ztn(xr.Footer, {
    children: [j, H]
  }), e[47] = j, e[48] = H, e[49] = W) : W = e[49];
  let z;
  return e[50] !== k || e[51] !== U || e[52] !== W ? (z = Ztn(w9C, {
    children: [k, U, W]
  }), e[50] = k, e[51] = U, e[52] = W, e[53] = z) : z = e[53], z;
}
function T9C(t) {
  return t.type === "gitRepo" ? [{
    url: EO(t.url),
    scmRepoNodeId: t.scmRepoNodeId
  }] : [];
}
var fyc,
  E9C = L({
    "env-setup-repo-picker-step.react.js"() {
      "use strict";

      E(), Rt(), zo(), xS(), Ibc(), y4s(), t1e(), Yn(), Ap_(), fyc = {
        headerBeforeContent: {
          kGO01o: "glass-18d9i69",
          $$css: !0
        },
        content: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-1oot3zn",
          k7Eaqz: "glass-euugli",
          kLKAdn: "glass-1t8xvyj",
          $$css: !0
        }
      };
    }
  }),
  Np_ = {};
fa(Np_, {
  EnvSetupDialog: () => x9C
});
import { c as I9C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as gyc } from "./react-runtime/react/esm-index-production.js";
import { jsx as vyc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function x9C(t) {
  const e = I9C(22),
    {
      initialRepos: n,
      onClose: i,
      onStartSetup: r,
      onEnvironmentSaved: s
    } = t;
  let o;
  e[0] !== n ? (o = () => n.length > 0 ? {
    name: "context",
    repos: n
  } : {
    name: "select-repos"
  }, e[0] = n, e[1] = o) : o = e[1];
  const [a, l] = gyc(o),
    [c, u] = gyc(n),
    [d, h] = gyc(!1);
  let p;
  e[2] !== d || e[3] !== i ? (p = w => {
    !w && !d && i();
  }, e[2] = d, e[3] = i, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== i || e[6] !== s ? (g = w => {
    i(), s?.(w);
  }, e[5] = i, e[6] = s, e[7] = g) : g = e[7];
  const _ = g;
  let b;
  e[8] !== i || e[9] !== r ? (b = async w => {
    await r(w), i();
  }, e[8] = i, e[9] = r, e[10] = b) : b = e[10];
  const y = b;
  let S;
  e[11] !== _ || e[12] !== y || e[13] !== n || e[14] !== i || e[15] !== c || e[16] !== a.name || e[17] !== a.repos ? (S = a.name === "select-repos" ? vyc(C9C, {
    onCancel: i,
    onContinue: () => l({
      name: "context",
      repos: c
    }),
    onSelectionChange: u,
    pinnedRepos: n,
    selectedRepos: c
  }) : vyc(_9C, {
    onBack: () => l({
      name: "select-repos"
    }),
    onBusyChange: h,
    onSaved: _,
    onStartSetup: y,
    repos: a.repos
  }), e[11] = _, e[12] = y, e[13] = n, e[14] = i, e[15] = c, e[16] = a.name, e[17] = a.repos, e[18] = S) : S = e[18];
  let k;
  return e[19] !== f || e[20] !== S ? (k = vyc(xr, {
    "aria-label": "Set up environment",
    onOpenChange: f,
    open: !0,
    rootStylexStyles: Lp_.dialog,
    size: "md",
    children: S
  }), e[19] = f, e[20] = S, e[21] = k) : k = e[21], k;
}
var Lp_,
  A9C = L({
    "env-setup-dialog.react.js"() {
      "use strict";

      E(), Rt(), y9C(), E9C(), Lp_ = {
        dialog: {
          kzqmXN: "glass-r6pica",
          $$css: !0
        }
      };
    }
  });
function Op_(t) {
  const e = new Set(),
    n = [];
  for (const i of t) {
    if (!UNn(i)) continue;
    const r = i.toString();
    e.has(r) || (e.add(r), n.push(i));
  }
  return n;
}
function R9C(t) {
  if (t.storedFolders !== void 0 && t.storedFolders.length > 0) return Op_(t.storedFolders);
  if (t.metadataPaths !== void 0 && t.metadataPaths.length > 0) return Op_(t.metadataPaths.map(n => n.uri));
  const e = t.workspace.workspaceIdentifier;
  return Kl(e) && e.uri.scheme === Mt.file ? [e.uri] : [];
}
function Fp_(t) {
  const e = t.fsPath.replace(/[\\/]+$/, "").split(/[\\/]/),
    n = e[e.length - 1];
  return n !== void 0 && n.length > 0 ? n : t.fsPath;
}
function P9C(t, e) {
  if (e !== void 0 && e.length > 0) return e;
  if (t.scheme === Mt.file) return Fp_(t);
  const n = t.path.replace(/\/+$/, "").split("/"),
    i = n[n.length - 1];
  return i !== void 0 && i.length > 0 ? i : t.authority.length > 0 ? t.authority : t.toString(!0);
}
function M9C(t) {
  return t.scheme === Mt.file ? t.fsPath : t.toString(!0);
}
var Bp_ = L({
  "collect-initial-folder-uris.js"() {
    "use strict";

    E(), Yi(), Sd(), _Oi();
  }
});
import { c as j4s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tfe, jsxs as z4n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function D9C(t) {
  const e = j4s(12),
    {
      name: n,
      uri: i
    } = t;
  let r;
  e[0] !== n || e[1] !== i ? (r = P9C(i, n), e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  let s;
  e[3] !== r ? (s = tfe(Jt, {
    size: "sm",
    children: r
  }), e[3] = r, e[4] = s) : s = e[4];
  let o;
  e[5] !== i ? (o = M9C(i), e[5] = i, e[6] = o) : o = e[6];
  let a;
  e[7] !== o ? (a = tfe(Jt, {
    color: "tertiary",
    rootStyle: _yc.path,
    size: "xs",
    children: o
  }), e[7] = o, e[8] = a) : a = e[8];
  let l;
  return e[9] !== s || e[10] !== a ? (l = z4n("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-137clkk glass-euugli",
    children: [s, a]
  }), e[9] = s, e[10] = a, e[11] = l) : l = e[11], l;
}
function N9C(t) {
  return typeof t.stored.name == "string" && t.stored.name.length > 0 ? t.stored.name : void 0;
}
function Up_(t) {
  const e = j4s(10),
    {
      name: n,
      onRemove: i,
      uri: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = tfe($t, {
    color: "tertiary",
    name: "folder",
    size: "sm"
  }), e[0] = s) : s = e[0];
  let o;
  e[1] !== n || e[2] !== r ? (o = tfe(D9C, {
    name: n,
    uri: r
  }), e[1] = n, e[2] = r, e[3] = o) : o = e[3];
  let a;
  e[4] !== i || e[5] !== r ? (a = i !== void 0 ? tfe(co, {
    "aria-label": `Remove ${Fp_(r)}`,
    icon: "close",
    onClick: i,
    size: "sm",
    variant: "ghost"
  }) : null, e[4] = i, e[5] = r, e[6] = a) : a = e[6];
  let l;
  return e[7] !== o || e[8] !== a ? (l = z4n("li", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-1oot3zn glass-11ooeo3 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-so031l glass-1t1lzn6 glass-1q0q8m5 glass-1jfuf7k",
    children: [s, o, a]
  }), e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
function L9C(t) {
  const e = j4s(4),
    {
      onPickFolder: n
    } = t;
  let i, r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = tfe($t, {
    color: "tertiary",
    name: "folder-plus",
    size: "sm"
  }), r = tfe(Jt, {
    color: "primary",
    size: "sm",
    children: "Add Folder"
  }), e[0] = i, e[1] = r) : (i = e[0], r = e[1]);
  let s;
  return e[2] !== n ? (s = tfe("li", {
    className: "glass-so031l glass-1t1lzn6 glass-1q0q8m5 glass-1jfuf7k",
    children: z4n("button", {
      "aria-label": "Add Folder",
      onClick: n,
      type: "button",
      className: "glass-jyslct glass-9f619 glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-1oot3zn glass-11ooeo3 glass-h8yej3 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-c342km glass-ng3xce glass-2u8bby glass-jbqb8w glass-1iuyybk glass-bc7umr glass-1wd3ewq glass-1ypdohk glass-dpxx8g",
      children: [i, r]
    })
  }), e[2] = n, e[3] = s) : s = e[3], s;
}
function O9C(t) {
  const e = j4s(22),
    {
      errorMessage: n,
      folders: i,
      hintMessage: r,
      lockedFolders: s,
      onPickFolder: o,
      onRemoveFolder: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = tfe(Jt, {
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: "In this workspace"
  }), e[0] = l) : l = e[0];
  let c;
  e[1] !== s ? (c = s.map(F9C), e[1] = s, e[2] = c) : c = e[2];
  let u;
  if (e[3] !== i || e[4] !== a) {
    let _;
    e[6] !== a ? (_ = b => tfe(Up_, {
      onRemove: () => a(b),
      uri: b
    }, b.toString()), e[6] = a, e[7] = _) : _ = e[7], u = i.map(_), e[3] = i, e[4] = a, e[5] = u;
  } else u = e[5];
  let d;
  e[8] !== o ? (d = tfe(L9C, {
    onPickFolder: o
  }), e[8] = o, e[9] = d) : d = e[9];
  let h;
  e[10] !== c || e[11] !== u || e[12] !== d ? (h = z4n("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    children: [l, tfe("div", {
      className: "glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1m7fhj7 glass-b3r6kr glass-19aweqf glass-2lwn1j",
      children: z4n("ul", {
        "aria-label": "Selected folders",
        className: "glass-78zum5 glass-dt5ytf glass-3ct3a4 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1odjw0f glass-19aweqf",
        children: [c, u, d]
      })
    })]
  }), e[10] = c, e[11] = u, e[12] = d, e[13] = h) : h = e[13];
  let p;
  e[14] !== r ? (p = r !== void 0 ? tfe(Jt, {
    color: "secondary",
    size: "sm",
    children: r
  }) : null, e[14] = r, e[15] = p) : p = e[15];
  let f;
  e[16] !== n ? (f = n !== void 0 ? tfe(Jt, {
    rootStyle: _yc.error,
    size: "sm",
    children: n
  }) : null, e[16] = n, e[17] = f) : f = e[17];
  let g;
  return e[18] !== h || e[19] !== p || e[20] !== f ? (g = z4n("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
    children: [h, p, f]
  }), e[18] = h, e[19] = p, e[20] = f, e[21] = g) : g = e[21], g;
}
function F9C(t) {
  return tfe(Up_, {
    name: N9C(t),
    uri: t.uri
  }, t.uri.toString());
}
var _yc,
  B9C = L({
    "edit-workspace-folder-picker.react.js"() {
      "use strict";

      E(), Rt(), Bp_(), _yc = {
        path: {
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          $$css: !0
        },
        error: {
          kMwMTN: "glass-1jh5svw",
          $$css: !0
        }
      };
    }
  });
import { useCallback as U9C, useState as jp_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as eMt, jsxs as $p_, Fragment as j9C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $9C(t) {
  const e = c_(t);
  return e.type === "remote-wsl" ? {
    connectionType: "wsl",
    hostname: e.host,
    remoteExtensionId: "anysphere.remote-wsl",
    remoteOutputChannelName: "Remote - WSL"
  } : {
    connectionType: "ssh",
    hostname: e.type === "remote-ssh" ? e.host : t,
    remoteExtensionId: "anysphere.remote-ssh",
    remoteOutputChannelName: "Remote - SSH"
  };
}
function H9C({
  onAdd: t,
  onBack: e,
  remoteAuthority: n,
  visible: i
}) {
  const {
      clipboardService: r,
      notificationService: s,
      workspacesService: o
    } = De_(),
    {
      connectionType: a,
      hostname: l,
      remoteExtensionId: c,
      remoteOutputChannelName: u
    } = $9C(n),
    [d, h] = jp_(),
    [p, f] = jp_(!1),
    {
      connectingWorkspace: g,
      fileService: _,
      handleCopyLogs: b,
      handleSelectedPathChange: y,
      hasConnectionError: S,
      hasCopied: k,
      isConnected: w,
      logContentRef: T,
      operatingSystem: I,
      selectedPath: A
    } = Rmc({
      onClose: e,
      onError: O => s.error(sg(O)),
      workspacesService: o,
      clipboardService: r,
      getProjectName: () => l,
      initialRemoteAuthority: n
    }),
    P = U9C(() => {
      !w || _ === void 0 || I === void 0 || p || (f(!0), (async () => {
        try {
          t(await Emc(n, A, I, _));
        } catch (O) {
          s.error(sg(O));
        } finally {
          f(!1);
        }
      })());
    }, [_, p, w, s, t, I, n, A]),
    M = w && _ !== void 0 && I !== void 0,
    N = oe_({
      connectionFailed: S,
      connectionType: a,
      currentStepId: "connecting",
      hostname: l
    });
  return i ? $p_(j9C, {
    children: [eMt(xr.Header, {
      description: M ? "Choose a folder on this remote" : N ?? "Choose a folder on this remote",
      descriptionFontSize: "base",
      title: S ? "Connection Failed" : M ? "Add Folder" : "Connecting",
      children: eMt(xr.Close, {})
    }), eMt(xr.Content, {
      children: M ? eMt(we_, {
        fileService: _,
        hostname: l,
        newFolderDraft: d,
        onNewFolderDraftChange: h,
        onSelectedPathChange: y,
        operatingSystem: I,
        remoteAuthority: n,
        selectedPath: A,
        showNewFolderButton: !0
      }) : eMt(me_, {
        logContentRef: T,
        remoteExtensionId: c,
        remoteOutputChannelName: u,
        workspace: g
      })
    }), $p_(xr.Footer, {
      children: [eMt(Fn, {
        onClick: () => e(S),
        variant: "text",
        children: "Back"
      }), S ? eMt(Fn, {
        onClick: b,
        variant: "secondary",
        children: k ? "Copied!" : "Copy Logs"
      }) : eMt(Fn, {
        disabled: !M || p,
        onClick: P,
        variant: "primary",
        children: p ? "Adding..." : "Add"
      })]
    })]
  }) : null;
}
var W9C = L({
  "edit-workspace-remote-folder-pick.react.js"() {
    "use strict";

    E(), Rt(), bi(), mm(), Ne_(), s5s(), ve_(), Ce_(), Imc(), Pmc();
  }
});
function G9C(t) {
  const e = g8i(t.requestedName ?? "");
  if (e.length > 0) return e;
  const n = g8i(t.currentName);
  return n.length > 0 ? n : a5s(t.folderNames);
}
function q9C(t) {
  const e = new Set(t.nextUris.map(r => r.toString())),
    n = new Set(),
    i = [];
  for (const r of t.original) {
    if (n.add(r.uri.toString()), !UNn(r.uri)) {
      i.push(r.stored);
      continue;
    }
    e.has(r.uri.toString()) && i.push(r.stored);
  }
  for (const r of t.nextUris) !UNn(r) || n.has(r.toString()) || i.push(Mil(r, !1, void 0, t.workspaceConfigFolder, Iu));
  return i;
}
function z9C(t, e) {
  return [...e.filter(i => !UNn(i.uri)).map(i => ({
    uri: i.uri
  })), ...t.map(i => ({
    uri: i
  }))];
}
async function V9C(t) {
  const e = t.originalEntries ?? [],
    n = e.filter(h => !UNn(h.uri)).length;
  if (t.folders.length + n < byc) throw new Error("A workspace needs at least one folder.");
  const i = t.currentWorkspace.workspaceIdentifier,
    r = z9C(t.folders, e),
    s = G9C({
      requestedName: t.workspaceName,
      currentName: t.currentWorkspace.name,
      folderNames: t.folders.map(h => Ta(h))
    }),
    o = t.currentWorkspace.remoteAuthority ?? t.folders.map(FBl).find(h => h !== void 0),
    a = o !== void 0 ? {
      remoteAuthority: o
    } : {};
  let l, c;
  if (Eh(i)) {
    const h = q9C({
        original: e,
        nextUris: t.folders,
        workspaceConfigFolder: Dc(i.configPath)
      }),
      p = await t.workspaceFileService.updateWorkspaceFile(i, h);
    if (l = s === RF(p) ? p : await t.workspaceFileService.renameWorkspaceFile(p, s), l.id === p.id) {
      const f = hC(l, a);
      return t.glassWorkspacesService.replaceWorkspaceProject({
        project: f,
        replaces: t.currentWorkspace
      }), t.workspaceMetadataService.updateMetadata(l, {
        paths: r
      }), f;
    }
    c = p;
  } else {
    const h = Kl(i) && t.folders.some(p => Iu.isEqual(p, i.uri));
    if (h && t.folders.length === 1 && s === g8i(t.currentWorkspace.name)) return t.currentWorkspace;
    l = await t.workspaceFileService.createWorkspaceFile(t.folders.map(p => ({
      uri: p
    })), s), c = h ? i : void 0;
  }
  const u = hC(l, a);
  t.workspaceMetadataService.updateMetadata(l, {
    paths: r
  });
  const d = c !== void 0 && (await t.agentRepositoryService.moveWorkspaceAgents({
    from: c,
    to: l
  })).unmovedAgentIds.length === 0;
  return t.glassWorkspacesService.replaceWorkspaceProject({
    project: u,
    replaces: d ? t.currentWorkspace : void 0
  }), d && Eh(c) && (await t.workspaceFileService.deleteWorkspaceFile(c)), u;
}
var byc,
  K9C = L({
    "save-edited-workspace.js"() {
      "use strict";

      E(), JG(), Rr(), Sd(), O_(), i1(), Tmc(), _Oi(), byc = 1;
    }
  });
import { useCallback as jUi, useEffect as Y9C, useState as nht } from "./react-runtime/react/esm-index-production.js";
async function X9C(t, e, n) {
  try {
    e !== void 0 && n.configPath.toString() !== e.toString() && (await t.removeRecentlyOpened([e])), await t.addRecentlyOpened([{
      workspace: n
    }]);
  } catch {}
}
function Q9C({
  onSaved: t,
  workspace: e
}) {
  const n = Qe(S7),
    i = Qe(Lc),
    r = Qe(SU),
    s = Qe(tg),
    o = Qe(WOn),
    a = Qe(LP),
    l = Qe(oa),
    [c, u] = nht([]),
    [d, h] = nht([]),
    [p, f] = nht(e.name),
    [g, _] = nht(!1),
    [b, y] = nht(!1),
    [S, k] = nht(void 0),
    [w, T] = nht(!1),
    [I, A] = nht(!1),
    P = Eh(e.workspaceIdentifier),
    M = Lp(s.onDidChangeMetadata, () => Gj0(e, s.getMetadata(e.workspaceIdentifier), [...c, ...d.map(X => X.uri)])),
    N = Lj0(M),
    [O, U] = nht(e);
  O !== e && (U(e), f(e.name), k(void 0), T(!1), A(!1), _(!1)), Y9C(() => {
    let X = !1;
    const ee = s.getMetadata(e.workspaceIdentifier);
    return (async () => {
      const ie = e.workspaceIdentifier,
        re = Eh(ie) ? await o.readWorkspaceFolders(ie) : [];
      X || (h(re), u(R9C({
        workspace: e,
        metadataPaths: ee?.paths,
        storedFolders: re.map(se => se.uri)
      })), _(!0));
    })(), () => {
      X = !0;
    };
  }, [e, o, s]);
  const j = jUi(X => {
      if (!qj0(X, M)) return;
      const ee = X.toString();
      u(te => te.some(ie => ie.toString() === ee) ? te : [...te, X]), k(void 0), T(!1);
    }, [M]),
    $ = jUi(X => {
      const ee = X.toString();
      u(te => te.filter(ie => ie.toString() !== ee)), k(void 0);
    }, []),
    H = jUi(async () => {
      if (g) {
        if (N) {
          A(!0), T(!0);
          return;
        }
        if (!BAt(M)) try {
          const X = await mKe(n, r);
          if (!X || !Kl(X)) return;
          j(X.uri);
        } catch (X) {
          i.error("[EditWorkspace] Failed to add folder:", X);
        }
      }
    }, [N, n, j, g, i, M, r]),
    W = jUi((X = !1) => {
      T(!1), X && A(!1);
    }, []),
    z = d.filter(X => !UNn(X.uri)),
    K = c.length + z.length >= byc,
    G = g && K && !b,
    Y = g && !b && !K,
    Q = jUi(async () => {
      if (G) {
        y(!0), k(void 0);
        try {
          const X = Eh(e.workspaceIdentifier) ? e.workspaceIdentifier.configPath : void 0,
            ee = await V9C({
              currentWorkspace: e,
              folders: c,
              originalEntries: d,
              workspaceName: p,
              workspaceFileService: o,
              workspaceMetadataService: s,
              glassWorkspacesService: a,
              agentRepositoryService: l
            }),
            te = ee.workspaceIdentifier;
          Eh(te) && (await X9C(r, X, te)), t?.(ee);
        } catch (X) {
          i.error("[EditWorkspace] Failed to save workspace:", X), k("Could not save this workspace. Try again.");
        } finally {
          y(!1);
        }
      }
    }, [l, G, c, a, d, i, t, e, o, s, p, r]);
  return {
    canSave: G,
    errorMessage: S,
    folders: c,
    handleAddFolder: j,
    handleCancelRemoteFolderPick: W,
    handlePickFolder: H,
    handleRemoveFolder: $,
    handleSave: Q,
    hasOpenedRemotePicker: I,
    isExistingMultiRoot: P,
    isPickingRemoteFolder: w,
    isSaving: b,
    lockedFolders: z,
    needsMoreFolders: Y,
    remoteAuthority: N ? M : void 0,
    setWorkspaceName: f,
    workspaceName: p
  };
}
var Z9C = L({
    "use-edit-workspace-folders.react.js"() {
      "use strict";

      E(), EL(), JG(), Sd(), ul(), QFi(), Bh(), Yn(), w_(), Gme(), Cu(), mm(), Bp_(), _Oi(), K9C();
    }
  }),
  Hp_ = {};
fa(Hp_, {
  EditWorkspaceModal: () => tBC
});
import { c as J9C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tMt, jsxs as $Ui, Fragment as eBC } from "./react-runtime/react/esm-jsx-runtime-production.js";