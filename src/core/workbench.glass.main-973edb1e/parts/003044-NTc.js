function NTc(t) {
  const e = zrT(76),
    {
      environmentName: n,
      errorMessage: i,
      hasTeam: r,
      isOpen: s,
      isSaving: o,
      isTargetLocked: a,
      onClose: l,
      onConfirm: c,
      onEnvironmentNameChange: u,
      onTargetChange: d,
      personalScopeNotice: h,
      presentation: p,
      repositoryLabel: f,
      target: g
    } = t,
    _ = p === void 0 ? "dialog" : p,
    b = VrT;
  let y;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (y = i3(Jt, {
    color: "primary",
    size: "md",
    children: "Repository"
  }), e[0] = y) : y = e[0];
  let S;
  e[1] !== f ? (S = FMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [y, i3("div", {
      className: "glass-78zum5 glass-e0p6wg glass-euugli glass-6s0dn4 glass-1043rbw glass-1h6gzvc glass-mkeg23 glass-1y0btm7 glass-13747pv glass-i07v4r glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l",
      children: i3(Jt, {
        color: "secondary",
        size: "md",
        truncate: !0,
        children: f
      })
    })]
  }), e[1] = f, e[2] = S) : S = e[2];
  let k;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (k = i3(Jt, {
    color: "primary",
    size: "md",
    children: "Name"
  }), e[3] = k) : k = e[3];
  let w;
  e[4] !== u ? (w = re => {
    u(re.currentTarget.value);
  }, e[4] = u, e[5] = w) : w = e[5];
  let T;
  e[6] !== n || e[7] !== w ? (T = i3(Fu.Input, {
    autoComplete: "off",
    "data-1p-ignore": !0,
    "data-form-type": "other",
    "data-lpignore": "true",
    onChange: w,
    ref: b,
    value: n
  }), e[6] = n, e[7] = w, e[8] = T) : T = e[8];
  let I;
  e[9] !== o || e[10] !== T ? (I = FMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [k, i3(Fu.Root, {
      disabled: o,
      size: "lg",
      children: T
    })]
  }), e[9] = o, e[10] = T, e[11] = I) : I = e[11];
  let A;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (A = i3(Jt, {
    color: "primary",
    size: "md",
    children: "Scope"
  }), e[12] = A) : A = e[12];
  let P;
  e[13] !== r || e[14] !== o || e[15] !== a || e[16] !== d || e[17] !== g ? (P = FMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [A, r ? i3(F1, {
      "aria-label": "Environment save scope",
      className: "glass-1qughib glass-h8yej3",
      contentWidth: 340,
      disabled: o || a,
      hug: !1,
      onValueChange: re => {
        re !== null && d(re);
      },
      options: S2_,
      size: "lg",
      value: g,
      variant: "outline"
    }) : i3("div", {
      className: "glass-78zum5 glass-e0p6wg glass-euugli glass-6s0dn4 glass-1043rbw",
      children: i3(Jt, {
        color: "secondary",
        size: "md",
        children: "Personal \xB7 Only you can access"
      })
    })]
  }), e[13] = r, e[14] = o, e[15] = a, e[16] = d, e[17] = g, e[18] = P) : P = e[18];
  let M;
  e[19] !== h || e[20] !== g ? (M = h !== void 0 && g === "personal" ? i3(Jt, {
    color: "yellow",
    size: "sm",
    children: h
  }) : null, e[19] = h, e[20] = g, e[21] = M) : M = e[21];
  let N;
  e[22] !== i ? (N = i !== void 0 ? i3(Jt, {
    color: "red",
    size: "sm",
    children: i
  }) : null, e[22] = i, e[23] = N) : N = e[23];
  let O;
  e[24] !== M || e[25] !== N || e[26] !== S || e[27] !== I || e[28] !== P ? (O = FMt(y2_, {
    children: [S, I, P, M, N]
  }), e[24] = M, e[25] = N, e[26] = S, e[27] = I, e[28] = P, e[29] = O) : O = e[29];
  const U = O;
  let j;
  e[30] !== o || e[31] !== l ? (j = i3(Fn, {
    disabled: o,
    onClick: l,
    size: "md",
    variant: "secondary",
    children: "Cancel"
  }), e[30] = o, e[31] = l, e[32] = j) : j = e[32];
  const $ = o ? "Saving..." : "Save";
  let H;
  e[33] !== o || e[34] !== c || e[35] !== $ ? (H = i3(Fn, {
    disabled: o,
    onClick: c,
    size: "md",
    variant: "primary",
    children: $
  }), e[33] = o, e[34] = c, e[35] = $, e[36] = H) : H = e[36];
  let W;
  e[37] !== j || e[38] !== H ? (W = FMt(y2_, {
    children: [j, H]
  }), e[37] = j, e[38] = H, e[39] = W) : W = e[39];
  const z = W;
  if (_ === "tray") {
    if (!s) return null;
    let re;
    e[40] === Symbol.for("react.memo_cache_sentinel") ? (re = i3(gi.HeaderContent, {
      children: i3(gi.HeaderTitle, {
        tone: "muted",
        children: "Save Environment"
      })
    }), e[40] = re) : re = e[40];
    let se;
    e[41] !== l ? (se = FMt(gi.Header, {
      children: [re, i3(gi.HeaderTrailing, {
        children: i3(gi.HeaderCloseButton, {
          "aria-label": "Close save environment",
          onClick: l
        })
      })]
    }), e[41] = l, e[42] = se) : se = e[42];
    let oe;
    e[43] !== U ? (oe = i3(gi.Body, {
      children: i3("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-13ly8rp glass-1xlntvz",
        children: U
      })
    }), e[43] = U, e[44] = oe) : oe = e[44];
    const le = o ? "Saving..." : "Save";
    let ce;
    e[45] !== o || e[46] !== c || e[47] !== le ? (ce = i3(Fn, {
      disabled: o,
      onClick: c,
      variant: "primary",
      children: le
    }), e[45] = o, e[46] = c, e[47] = le, e[48] = ce) : ce = e[48];
    let ae;
    e[49] !== o || e[50] !== l ? (ae = i3(Fn, {
      disabled: o,
      onClick: l,
      children: "Cancel"
    }), e[49] = o, e[50] = l, e[51] = ae) : ae = e[51];
    let de;
    e[52] !== ce || e[53] !== ae ? (de = i3(gi.Footer, {
      primaryAction: ce,
      secondaryAction: ae
    }), e[52] = ce, e[53] = ae, e[54] = de) : de = e[54];
    let ue;
    return e[55] !== s || e[56] !== se || e[57] !== oe || e[58] !== de ? (ue = FMt(gi.Root, {
      maxHeight: 360,
      size: "content",
      visible: s,
      children: [se, oe, de]
    }), e[55] = s, e[56] = se, e[57] = oe, e[58] = de, e[59] = ue) : ue = e[59], ue;
  }
  const K = !o,
    G = !o;
  let Y;
  e[60] !== o || e[61] !== l ? (Y = re => {
    !re && !o && l();
  }, e[60] = o, e[61] = l, e[62] = Y) : Y = e[62];
  let Q;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (Q = i3(xr.Header, {
    title: "Save Environment as",
    children: i3(xr.Close, {})
  }), e[63] = Q) : Q = e[63];
  let X;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn"
  }, e[64] = X) : X = e[64];
  let ee;
  e[65] !== U ? (ee = i3(xr.Content, {
    className: X.className,
    children: U
  }), e[65] = U, e[66] = ee) : ee = e[66];
  let te;
  e[67] !== z ? (te = i3(xr.Footer, {
    children: z
  }), e[67] = z, e[68] = te) : te = e[68];
  let ie;
  return e[69] !== s || e[70] !== K || e[71] !== G || e[72] !== Y || e[73] !== ee || e[74] !== te ? (ie = FMt(xr, {
    closeOnBackdropClick: K,
    closeOnEscape: G,
    onOpenChange: Y,
    open: s,
    size: "md",
    children: [Q, ee, te]
  }), e[69] = s, e[70] = K, e[71] = G, e[72] = Y, e[73] = ee, e[74] = te, e[75] = ie) : ie = e[75], ie;
}
function VrT(t) {
  t && (t.focus(), t.select());
}
var S2_,
  LTc = L({
    "environment-setup-save-modal.react.js"() {
      "use strict";

      E(), Rt(), S2_ = [{
        value: "team",
        label: "Team",
        leading: i3($t, {
          "aria-hidden": !0,
          color: "secondary",
          name: "briefcase",
          size: "sm"
        }),
        trailing: i3("span", {
          className: "glass-euugli glass-4b2ntj glass-b3r6kr glass-lyipyv glass-uxw1ft",
          children: "Anyone in team can access"
        })
      }, {
        value: "personal",
        label: "Personal",
        leading: i3($t, {
          "aria-hidden": !0,
          color: "secondary",
          name: "person",
          size: "sm"
        }),
        trailing: i3("span", {
          className: "glass-euugli glass-4b2ntj glass-b3r6kr glass-lyipyv glass-uxw1ft",
          children: "Only you can access"
        })
      }];
    }
  });
import { c as k2_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as KrT, useEffect as OTc, useEffectEvent as w2_, useRef as V7s } from "./react-runtime/react/esm-index-production.js";
import { jsx as znn, jsxs as C2_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T2_({
  ariaLabel: t,
  isReadOnly: e = !1,
  isSaving: n,
  placeholder: i
}) {
  return {
    accessibilitySupport: "on",
    ariaLabel: t,
    automaticLayout: !1,
    contextmenu: !0,
    folding: !1,
    glyphMargin: !1,
    lineDecorationsWidth: x2_,
    lineNumbers: "on",
    lineNumbersMinChars: 2,
    minimap: {
      enabled: !1
    },
    overviewRulerLanes: 0,
    padding: {
      top: 9,
      bottom: 9
    },
    placeholder: i,
    readOnly: n || e,
    renderLineHighlight: "none",
    renderValidationDecorations: "off",
    scrollBeyondLastLine: !1,
    scrollbar: {
      horizontal: "auto",
      horizontalScrollbarSize: FTc,
      useShadows: !1,
      vertical: "auto",
      verticalScrollbarSize: FTc
    },
    stickyScroll: {
      enabled: !1
    },
    tabFocusMode: !0,
    wordWrap: "off"
  };
}
function YrT(t, e, n) {
  if (t.getValue() === e) return !1;
  n.current = !0;
  try {
    t.setValue(e);
  } finally {
    n.current = !1;
  }
  return !0;
}
function XrT(t, e, n) {
  return t.onDidChangeContent(() => {
    n.current || e(t.getValue());
  });
}
function E2_(t) {
  const e = k2_(39),
    {
      errorMessage: n,
      inputId: i,
      isLoading: r,
      isReadOnly: s,
      isSaving: o,
      label: a,
      onChange: l,
      placeholder: c,
      value: u
    } = t,
    d = s === void 0 ? !1 : s,
    {
      workspace: h
    } = _f(),
    p = ji(h, _n),
    f = ji(h, _Ee),
    g = ji(h, ld),
    _ = V7s(null),
    b = V7s(!1),
    y = V7s(null),
    S = r || o;
  let k, w;
  e[0] !== u ? (k = () => {
    const K = y.current;
    K && YrT(K, u, b);
  }, w = [u], e[0] = u, e[1] = k, e[2] = w) : (k = e[1], w = e[2]), OTc(k, w);
  let T, I;
  e[3] !== S || e[4] !== d || e[5] !== a || e[6] !== c ? (T = () => {
    _.current?.updateOptions(T2_({
      ariaLabel: a,
      isReadOnly: d,
      isSaving: S,
      placeholder: c
    }));
  }, I = [S, d, a, c], e[3] = S, e[4] = d, e[5] = a, e[6] = c, e[7] = T, e[8] = I) : (T = e[7], I = e[8]), OTc(T, I);
  const A = `${i}-label`;
  let P;
  e[9] !== a ? (P = znn(Jt, {
    color: "primary",
    size: "md",
    children: a
  }), e[9] = a, e[10] = P) : P = e[10];
  let M;
  e[11] !== A || e[12] !== P ? (M = znn("div", {
    id: A,
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-4jlmx6",
    children: P
  }), e[11] = A, e[12] = P, e[13] = M) : M = e[13];
  const N = o || void 0;
  let O;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    0: {
      className: "glass-9f619 glass-1n2onr6 glass-h8yej3 glass-fj7dg7 glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1djli5 glass-1043rbw glass-f1vpex glass-b3r6kr"
    },
    1: {
      className: "glass-9f619 glass-1n2onr6 glass-h8yej3 glass-fj7dg7 glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1djli5 glass-1043rbw glass-f1vpex glass-b3r6kr glass-190dgpg"
    }
  }, e[14] = O) : O = e[14];
  const U = O[!!o << 0];
  let j;
  e[15] !== S || e[16] !== i || e[17] !== p || e[18] !== d || e[19] !== a || e[20] !== f || e[21] !== g || e[22] !== l || e[23] !== c || e[24] !== u ? (j = znn(A2_, {
    editorWidgetRef: _,
    inputId: i,
    instantiationService: p,
    isReadOnly: d,
    isSaving: S,
    label: a,
    languageService: f,
    modelChangeGuardRef: b,
    modelRef: y,
    modelService: g,
    onChange: l,
    placeholder: c,
    value: u
  }), e[15] = S, e[16] = i, e[17] = p, e[18] = d, e[19] = a, e[20] = f, e[21] = g, e[22] = l, e[23] = c, e[24] = u, e[25] = j) : j = e[25];
  let $;
  e[26] !== r ? ($ = r ? znn("div", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-78zum5 glass-6s0dn4 glass-l56j7k glass-5yr21d glass-f1vpex glass-19aaqeu",
    children: znn(Jt, {
      color: "secondary",
      size: "sm",
      children: "Loading\u2026"
    })
  }) : null, e[26] = r, e[27] = $) : $ = e[27];
  let H;
  e[28] !== U || e[29] !== j || e[30] !== $ || e[31] !== N ? (H = C2_("div", {
    "data-disabled": N,
    ...U,
    children: [j, $]
  }), e[28] = U, e[29] = j, e[30] = $, e[31] = N, e[32] = H) : H = e[32];
  let W;
  e[33] !== n ? (W = n !== void 0 ? znn(Jt, {
    color: "red",
    size: "sm",
    children: n
  }) : null, e[33] = n, e[34] = W) : W = e[34];
  let z;
  return e[35] !== H || e[36] !== W || e[37] !== M ? (z = C2_("section", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3",
    children: [M, H, W]
  }), e[35] = H, e[36] = W, e[37] = M, e[38] = z) : z = e[38], z;
}
var I2_,
  x2_,
  FTc,
  A2_,
  QrT = L({
    "environment-setup-script-editor.react.js"() {
      "use strict";

      E(), YDe(), Rt(), Ve(), Sn(), boe(), Ep(), s0(), kt(), Yn(), Xg(), I2_ = "shellscript", x2_ = 10, FTc = 6, A2_ = KrT(function (e) {
        const n = k2_(29),
          {
            editorWidgetRef: i,
            inputId: r,
            instantiationService: s,
            isReadOnly: o,
            isSaving: a,
            label: l,
            languageService: c,
            modelChangeGuardRef: u,
            modelRef: d,
            modelService: h,
            onChange: p,
            placeholder: f,
            value: g
          } = e,
          _ = V7s(null);
        let b;
        n[0] !== p ? (b = P => {
          p(P);
        }, n[0] = p, n[1] = b) : b = n[1];
        const y = w2_(b);
        let S;
        n[2] !== o || n[3] !== a || n[4] !== l || n[5] !== f || n[6] !== g ? (S = () => ({
          isReadOnly: o,
          isSaving: a,
          label: l,
          placeholder: f,
          value: g
        }), n[2] = o, n[3] = a, n[4] = l, n[5] = f, n[6] = g, n[7] = S) : S = n[7];
        const k = w2_(S);
        let w;
        n[8] !== i || n[9] !== y || n[10] !== k || n[11] !== r || n[12] !== s || n[13] !== c || n[14] !== u || n[15] !== d || n[16] !== h ? (w = () => {
          const P = _.current;
          if (!P) return;
          const M = k(),
            N = new Pt(),
            O = s.createInstance(k4, P, T2_({
              ariaLabel: M.label,
              isReadOnly: M.isReadOnly,
              isSaving: M.isSaving,
              placeholder: M.placeholder
            }), {
              isSimpleWidget: !0
            });
          O.shouldShowHover = !1, gx0(O).createKey("glassEnvironmentSetupScriptEditor", !0);
          const U = h.createModel(M.value, c.createById(I2_), st.from({
            scheme: "glass-environment-setup-script",
            path: `/${r}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
          }), !0, !0, !1);
          O.setModel(U), i.current = O, d.current = U, N.add(XrT(U, H => y(H), u));
          const j = () => {
              const {
                width: H,
                height: W
              } = P.getBoundingClientRect();
              H > 0 && W > 0 && O.layout({
                width: H,
                height: W
              });
            },
            $ = new ResizeObserver(j);
          return $.observe(P), j(), () => {
            $.disconnect(), N.dispose(), O.setModel(null), O.dispose(), U.dispose(), i.current === O && (i.current = null), d.current === U && (d.current = null);
          };
        }, n[8] = i, n[9] = y, n[10] = k, n[11] = r, n[12] = s, n[13] = c, n[14] = u, n[15] = d, n[16] = h, n[17] = w) : w = n[17];
        let T;
        n[18] !== i || n[19] !== r || n[20] !== s || n[21] !== c || n[22] !== u || n[23] !== d || n[24] !== h ? (T = [i, r, s, c, u, d, h], n[18] = i, n[19] = r, n[20] = s, n[21] = c, n[22] = u, n[23] = d, n[24] = h, n[25] = T) : T = n[25], OTc(w, T);
        const I = `${r}-label`;
        let A;
        return n[26] !== r || n[27] !== I ? (A = znn("div", {
          "aria-labelledby": I,
          "data-environment-setup-script-editor": r,
          id: r,
          ref: _,
          className: "glass-h8yej3 glass-5yr21d"
        }), n[26] = r, n[27] = I, n[28] = A) : A = n[28], A;
      });
    }
  });
import { c as BTc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as K7s } from "./react-runtime/react/esm-index-production.js";
import { jsx as Aee, jsxs as BMt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZrT(t) {
  const e = BTc(8),
    {
      isOpen: n,
      isSaving: i,
      onClose: r,
      onSave: s,
      repoOptions: o,
      row: a,
      showBuildSecret: l
    } = t;
  if (a === void 0) return null;
  let c;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l ? (c = Aee(JrT, {
    isOpen: n,
    isSaving: i,
    onClose: r,
    onSave: s,
    repoOptions: o,
    row: a,
    showBuildSecret: l
  }, a.rowKey), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
}
function JrT(t) {
  const e = BTc(74),
    {
      isOpen: n,
      isSaving: i,
      onClose: r,
      onSave: s,
      repoOptions: o,
      row: a,
      showBuildSecret: l
    } = t,
    [c, u] = K7s("");
  let d;
  e[0] !== a.secret.level ? (d = () => nFv(a.secret.level), e[0] = a.secret.level, e[1] = d) : d = e[1];
  const [h, p] = K7s(d);
  let f;
  e[2] !== a.secret.scopedToRepos ? (f = () => a.secret.scopedToRepos.length > 0 ? [...a.secret.scopedToRepos] : null, e[2] = a.secret.scopedToRepos, e[3] = f) : f = e[3];
  const [g, _] = K7s(f),
    [b, y] = K7s(void 0),
    S = a.ownerKind === "environment",
    k = S || g === null || g.length > 0;
  let w;
  e[4] !== h || e[5] !== l ? (w = Dff({
    level: h,
    showBuildSecret: l
  }), e[4] = h, e[5] = l, e[6] = w) : w = e[6];
  const T = w;
  let I;
  e[7] !== k || e[8] !== h || e[9] !== s || e[10] !== a.ownerKind || e[11] !== a.secret.id || e[12] !== g || e[13] !== c ? (I = () => {
    if (!k) {
      y("Select at least one repository.");
      return;
    }
    y(void 0), s({
      id: a.secret.id,
      level: h,
      ownerKind: a.ownerKind,
      scopedToRepos: g ?? [],
      value: c.trim().length > 0 ? c : void 0
    }).catch(me => {
      y(me instanceof Error ? me.message : "Failed to save secret.");
    });
  }, e[7] = k, e[8] = h, e[9] = s, e[10] = a.ownerKind, e[11] = a.secret.id, e[12] = g, e[13] = c, e[14] = I) : I = e[14];
  const A = I,
    P = !i,
    M = !i;
  let N;
  e[15] !== i || e[16] !== r ? (N = me => {
    !me && !i && r();
  }, e[15] = i, e[16] = r, e[17] = N) : N = e[17];
  const O = `Edit Secret (${a.scopeLabel})`;
  let U;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (U = Aee(xr.Close, {}), e[18] = U) : U = e[18];
  let j;
  e[19] !== O ? (j = Aee(xr.Header, {
    title: O,
    children: U
  }), e[19] = O, e[20] = j) : j = e[20];
  let $;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn"
  }, e[21] = $) : $ = e[21];
  let H;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (H = Aee(Jt, {
    color: "primary",
    size: "md",
    children: "Name"
  }), e[22] = H) : H = e[22];
  let W;
  e[23] !== a.secret.name ? (W = BMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [H, Aee(Jt, {
      color: "secondary",
      size: "md",
      truncate: !0,
      children: a.secret.name
    })]
  }), e[23] = a.secret.name, e[24] = W) : W = e[24];
  const z = k ? void 0 : "Select at least one repository.";
  let K;
  e[25] !== S || e[26] !== i || e[27] !== o || e[28] !== g || e[29] !== z ? (K = Aee(esT, {
    disabled: i,
    errorMessage: z,
    isEnvironmentScoped: S,
    onChange: _,
    repoOptions: o,
    scopedToRepos: g
  }), e[25] = S, e[26] = i, e[27] = o, e[28] = g, e[29] = z, e[30] = K) : K = e[30];
  let G;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (G = Aee(Jt, {
    color: "primary",
    size: "md",
    children: "Type"
  }), e[31] = G) : G = e[31];
  let Y;
  e[32] !== T ? (Y = BMt("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx",
    children: [G, Aee(t$k, {
      level: T
    })]
  }), e[32] = T, e[33] = Y) : Y = e[33];
  let Q;
  e[34] !== i || e[35] !== l || e[36] !== T ? (Q = Aee(egf, {
    disabled: i,
    onChange: p,
    showBuildSecret: l,
    value: T
  }), e[34] = i, e[35] = l, e[36] = T, e[37] = Q) : Q = e[37];
  let X;
  e[38] !== Y || e[39] !== Q ? (X = BMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-1oot3zn glass-6s0dn4",
    children: [Y, Q]
  }), e[38] = Y, e[39] = Q, e[40] = X) : X = e[40];
  let ee;
  e[41] === Symbol.for("react.memo_cache_sentinel") ? (ee = Aee(Jt, {
    color: "primary",
    size: "md",
    children: "New value"
  }), e[41] = ee) : ee = e[41];
  let te;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (te = me => u(me.currentTarget.value), e[42] = te) : te = e[42];
  let ie;
  e[43] !== c ? (ie = Aee(Fu.Input, {
    "aria-label": "New secret value",
    autoComplete: "one-time-code",
    "data-1p-ignore": !0,
    "data-form-type": "other",
    "data-lpignore": "true",
    onChange: te,
    placeholder: "Leave blank to keep current value",
    type: "password",
    value: c
  }), e[43] = c, e[44] = ie) : ie = e[44];
  let re;
  e[45] !== i || e[46] !== ie ? (re = BMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [ee, Aee(Fu.Root, {
      disabled: i,
      size: "lg",
      children: ie
    })]
  }), e[45] = i, e[46] = ie, e[47] = re) : re = e[47];
  let se;
  e[48] !== b ? (se = b !== void 0 ? Aee(Jt, {
    color: "red",
    size: "sm",
    children: b
  }) : null, e[48] = b, e[49] = se) : se = e[49];
  let oe;
  e[50] !== W || e[51] !== K || e[52] !== X || e[53] !== re || e[54] !== se ? (oe = BMt(xr.Content, {
    className: $.className,
    children: [W, K, X, re, se]
  }), e[50] = W, e[51] = K, e[52] = X, e[53] = re, e[54] = se, e[55] = oe) : oe = e[55];
  let le;
  e[56] !== i || e[57] !== r ? (le = Aee(Fn, {
    disabled: i,
    onClick: r,
    size: "md",
    variant: "secondary",
    children: "Cancel"
  }), e[56] = i, e[57] = r, e[58] = le) : le = e[58];
  const ce = i || !k,
    ae = i ? "Saving..." : "Save";
  let de;
  e[59] !== A || e[60] !== ce || e[61] !== ae ? (de = Aee(Fn, {
    disabled: ce,
    onClick: A,
    size: "md",
    variant: "primary",
    children: ae
  }), e[59] = A, e[60] = ce, e[61] = ae, e[62] = de) : de = e[62];
  let ue;
  e[63] !== le || e[64] !== de ? (ue = BMt(xr.Footer, {
    children: [le, de]
  }), e[63] = le, e[64] = de, e[65] = ue) : ue = e[65];
  let pe;
  return e[66] !== n || e[67] !== j || e[68] !== oe || e[69] !== ue || e[70] !== P || e[71] !== M || e[72] !== N ? (pe = BMt(xr, {
    closeOnBackdropClick: P,
    closeOnEscape: M,
    onOpenChange: N,
    open: n,
    size: "md",
    children: [j, oe, ue]
  }), e[66] = n, e[67] = j, e[68] = oe, e[69] = ue, e[70] = P, e[71] = M, e[72] = N, e[73] = pe) : pe = e[73], pe;
}
function esT(t) {
  const e = BTc(8),
    {
      disabled: n,
      errorMessage: i,
      isEnvironmentScoped: r,
      onChange: s,
      repoOptions: o,
      scopedToRepos: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Aee(Jt, {
    color: "primary",
    size: "md",
    children: "Repositories"
  }), e[0] = l) : l = e[0];
  let c;
  return e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== o || e[6] !== a ? (c = BMt("div", {
    className: "glass-rvj5dj glass-97mirn glass-6s0dn4 glass-1oot3zn",
    children: [l, r ? Aee(jff, {}) : Aee($ff, {
      disabled: n,
      errorMessage: i,
      onChange: s,
      repoOptions: o,
      selectedRepos: a
    })]
  }), e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = c) : c = e[7], c;
}
var tsT = L({
  "environment-setup-secret-edit-modal.react.js"() {
    "use strict";

    E(), lp(), Rt(), e5n();
  }
});
import { c as nsT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as q2, jsxs as Rht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function isT(t) {
  const e = nsT(24),
    {
      deletingSecretId: n,
      errorMessage: i,
      isLoading: r,
      onAddSecret: s,
      onDeleteSecret: o,
      onEditSecret: a,
      onManageSettings: l,
      rows: c
    } = t;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = q2(Jt, {
    color: "primary",
    size: "md",
    children: "Secrets"
  }), e[0] = u) : u = e[0];
  let d;
  e[1] !== l ? (d = q2(Fn, {
    onClick: l,
    size: "md",
    variant: "ghost",
    trailingIcon: "arrow-right-up",
    children: "Manage"
  }), e[1] = l, e[2] = d) : d = e[2];
  let h;
  e[3] !== s ? (h = q2(Fn, {
    onClick: s,
    size: "md",
    variant: "outline",
    children: "Add"
  }), e[3] = s, e[4] = h) : h = e[4];
  let p;
  e[5] !== d || e[6] !== h ? (p = Rht("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-4jlmx6",
    children: [u, Rht("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx",
      children: [d, h]
    })]
  }), e[5] = d, e[6] = h, e[7] = p) : p = e[7];
  let f;
  e[8] !== i ? (f = i !== void 0 ? q2(Jt, {
    color: "red",
    size: "sm",
    children: i
  }) : null, e[8] = i, e[9] = f) : f = e[9];
  let g, _;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (g = Rht("colgroup", {
    children: [q2("col", {
      className: "glass-inu3np"
    }), q2("col", {
      className: "glass-1f394nn"
    }), q2("col", {
      className: "glass-1f1nlb9"
    }), q2("col", {
      className: "glass-17vnrad"
    })]
  }), _ = q2("thead", {
    children: Rht("tr", {
      children: [q2("th", {
        scope: "col",
        className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-dpxx8g glass-uxw1ft glass-7wzq59 glass-13vifvy glass-1vjfegm glass-972fbf glass-1ejq31n glass-1b4hy2t glass-f1vpex glass-3a07mn glass-4b2ntj glass-20ajya",
        children: "Name"
      }), q2("th", {
        scope: "col",
        className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-dpxx8g glass-uxw1ft glass-7wzq59 glass-13vifvy glass-1vjfegm glass-972fbf glass-1ejq31n glass-1b4hy2t glass-f1vpex glass-3a07mn glass-4b2ntj glass-20ajya",
        children: "Scope"
      }), q2("th", {
        scope: "col",
        className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-dpxx8g glass-uxw1ft glass-7wzq59 glass-13vifvy glass-1vjfegm glass-972fbf glass-1ejq31n glass-1b4hy2t glass-f1vpex glass-3a07mn glass-4b2ntj glass-20ajya",
        children: "Type"
      }), q2("th", {
        scope: "col",
        className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-dpxx8g glass-uxw1ft glass-7wzq59 glass-13vifvy glass-1vjfegm glass-972fbf glass-1ejq31n glass-1b4hy2t glass-f1vpex glass-3a07mn glass-4b2ntj glass-20ajya",
        children: "Actions"
      })]
    })
  }), e[10] = g, e[11] = _) : (g = e[10], _ = e[11]);
  let b;
  e[12] !== n || e[13] !== r || e[14] !== o || e[15] !== a || e[16] !== c ? (b = r ? q2("tr", {
    children: q2("td", {
      colSpan: 4,
      className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t",
      children: q2("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-11ooeo3",
        children: q2(Ig, {
          indeterminate: !0,
          size: "sm",
          variant: "ring"
        })
      })
    })
  }) : c.length > 0 ? c.map((k, w) => Rht("tr", {
    "data-component": "environment-setup-secret-row",
    onClick: () => a(k),
    onKeyDown: T => {
      T.key !== "Enter" && T.key !== " " || (T.preventDefault(), a(k));
    },
    tabIndex: 0,
    className: "glass-1ypdohk glass-14jxree",
    children: [q2("td", {
      ...{
        0: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-19aaqeu glass-dpxx8g glass-uxw1ft"
        },
        1: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t"
        }
      }[(w === 0) << 0],
      children: q2("span", {
        title: k.secret.name,
        className: "glass-1lliihq glass-h8yej3 glass-b3r6kr glass-1wd3ewq glass-lyipyv glass-uxw1ft",
        children: k.secret.name
      })
    }), q2("td", {
      ...{
        0: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-19aaqeu glass-dpxx8g glass-uxw1ft"
        },
        1: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t"
        }
      }[(w === 0) << 0],
      children: q2("span", {
        title: k.scopeLabel,
        className: "glass-1lliihq glass-h8yej3 glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: k.scopeLabel
      })
    }), q2("td", {
      ...{
        0: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-19aaqeu glass-dpxx8g glass-uxw1ft"
        },
        1: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t"
        }
      }[(w === 0) << 0],
      children: q2("span", {
        title: eFv(k.secret),
        className: "glass-1lliihq glass-h8yej3 glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: eFv(k.secret)
      })
    }), q2("td", {
      onClick: ssT,
      onKeyDown: rsT,
      ...{
        0: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-19aaqeu glass-dpxx8g glass-uxw1ft"
        },
        1: {
          className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t"
        }
      }[(w === 0) << 0],
      children: q2("div", {
        "data-environment-setup-secret-row-actions": "",
        className: "glass-78zum5 glass-13a6bvl glass-ma39wp",
        children: Rht(mn, {
          children: [q2(mn.Trigger, {
            children: q2(co, {
              "aria-label": `Actions for ${k.secret.name}`,
              disabled: n === k.secret.id,
              icon: "ellipsis",
              size: "sm",
              variant: "ghost"
            })
          }), Rht(mn.Content, {
            "aria-label": `Actions for ${k.secret.name}`,
            children: [q2(mn.Item, {
              onSelect: () => a(k),
              children: "Edit Details"
            }), q2(mn.Item, {
              disabled: n === k.secret.id,
              onSelect: () => o(k),
              children: "Delete"
            })]
          })]
        })
      })
    })]
  }, k.rowKey)) : q2("tr", {
    children: q2("td", {
      colSpan: 4,
      className: "glass-10w6t97 glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-19aaqeu glass-dpxx8g glass-uxw1ft glass-972fbf glass-1ejq31n glass-1b4hy2t",
      children: q2(Jt, {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-11ooeo3",
        color: "secondary",
        size: "sm",
        children: "No secrets yet"
      })
    })
  }), e[12] = n, e[13] = r, e[14] = o, e[15] = a, e[16] = c, e[17] = b) : b = e[17];
  let y;
  e[18] !== b ? (y = q2("div", {
    className: "glass-10cbfbq glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1043rbw glass-f1vpex glass-ysyzu8",
    children: Rht("table", {
      className: "glass-h8yej3 glass-1vathgz glass-1gukg7c glass-140o2bo",
      children: [g, _, q2("tbody", {
        children: b
      })]
    })
  }), e[18] = b, e[19] = y) : y = e[19];
  let S;
  return e[20] !== p || e[21] !== f || e[22] !== y ? (S = Rht("section", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3",
    children: [p, f, y]
  }), e[20] = p, e[21] = f, e[22] = y, e[23] = S) : S = e[23], S;
}
function rsT(t) {
  return t.stopPropagation();
}
function ssT(t) {
  return t.stopPropagation();
}
var osT = L({
  "environment-setup-secrets-section.react.js"() {
    "use strict";

    E(), Rt(), e5n();
  }
});
import { c as Y7s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function X7s(t) {
  switch (t.kind) {
    case "user":
      return new yqe({
        kind: {
          case: "user",
          value: !0
        }
      });
    case "team":
      return new yqe({
        kind: {
          case: "team",
          value: !0
        }
      });
    case "environment":
      return new yqe({
        kind: {
          case: "environmentId",
          value: t.environmentId.trim()
        }
      });
    default:
      return t;
  }
}
function asT(t) {
  switch (t.kind) {
    case "user":
      return "user";
    case "team":
      return "team";
    case "environment":
      return `environment:${t.environmentId.trim()}`;
    default:
      return t;
  }
}
function UTc(t) {
  t.invalidateQueries({
    queryKey: Hy.secretsRoot()
  }), b7.invalidateQueries({
    queryKey: Hy.secretsRoot()
  });
}
function jTc(t, e, n) {
  const i = Y7s(15);
  let r;
  i[0] !== n ? (r = n === void 0 ? {} : n, i[0] = n, i[1] = r) : r = i[1];
  const s = r,
    o = ji(t, Ql);
  let a, l;
  if (i[2] !== e) {
    const h = asT(e);
    l = em, a = Hy.secrets(h), i[2] = e, i[3] = a, i[4] = l;
  } else a = i[3], l = i[4];
  let c;
  i[5] !== o || i[6] !== e ? (c = async h => {
    const {
      signal: p
    } = h;
    return (await (await o.dashboardClient()).listBackgroundComposerSecrets(new UWa({
      owner: X7s(e),
      teamScope: e.kind === "team"
    }), {
      signal: p
    })).secrets;
  }, i[5] = o, i[6] = e, i[7] = c) : c = i[7];
  let u;
  i[8] !== s.enabled || i[9] !== e ? (u = (s.enabled ?? !0) && (e.kind !== "environment" || e.environmentId.trim().length > 0), i[8] = s.enabled, i[9] = e, i[10] = u) : u = i[10];
  let d;
  return i[11] !== a || i[12] !== c || i[13] !== u ? (d = {
    queryKey: a,
    queryFn: c,
    enabled: u,
    staleTime: 3e4
  }, i[11] = a, i[12] = c, i[13] = u, i[14] = d) : d = i[14], l(d, b7);
}
function lsT(t) {
  const e = Y7s(8),
    n = ji(t, Ql),
    i = o0();
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Hy.secretWrites(), e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = async l => await (await n.dashboardClient()).createBackgroundComposerSecretBatch(new jWa(l)), e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = () => {
    UTc(i);
  }, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = {
    mutationKey: r,
    mutationFn: s,
    onSuccess: o
  }, e[5] = s, e[6] = o, e[7] = a) : a = e[7], _T(a);
}
function csT(t) {
  const e = Y7s(7),
    n = ji(t, Ql),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    await (await n.dashboardClient()).updateBackgroundComposerSecret(new WWa(a));
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => {
    UTc(i);
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
function usT(t) {
  const e = Y7s(7),
    n = ji(t, Ql),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    await (await n.dashboardClient()).revokeBackgroundComposerSecret(new HWa(a));
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = () => {
    UTc(i);
  }, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
var dsT = L({
  "use-glass-background-composer-secrets.react.js"() {
    "use strict";

    E(), xh(), Mu(), jc(), n5n(), t5n(), Yn();
  }
});
import { c as hsT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function psT(t) {
  switch (t) {
    case vpe.ALLOW_ALL:
      return "allow_all";
    case vpe.NETWORK_SETTINGS_ONLY:
      return "network_settings_only";
    case vpe.DEFAULT_WITH_NETWORK_SETTINGS:
      return "default_with_network_settings";
    case vpe.PARENT_PLUS_NETWORK_SETTINGS:
      return;
    case vpe.UNSPECIFIED:
      return;
    default:
      return t;
  }
}