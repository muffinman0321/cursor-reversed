function Miv(e) {
  const {
      allValues: t = ZU,
      value: n,
      onValueChange: i
    } = e,
    r = dSt.useRef(n),
    s = dSt.useRef(new Map()),
    [o, a] = dSt.useState("mixed"),
    [c, l] = dSt.useState(() => ({
      registry: new Map()
    })),
    u = n.length === t.length,
    h = n.length !== t.length && n.length > 0,
    p = Dl(i),
    g = Dl((b, y) => {
      const w = c.registry,
        E = w.get(b);
      return E?.includes(y) || (w.set(b, E ? E.concat(y) : [y]), l({
        registry: w
      })), () => {
        const x = w.get(b);
        if (!x?.includes(y)) return;
        const A = x.filter(M => M !== y);
        A.length === 0 ? w.delete(b) : w.set(b, A), l({
          registry: w
        });
      };
    }),
    f = dSt.useCallback(() => ({
      indeterminate: h,
      checked: u,
      "aria-controls": t.flatMap(b => c.registry.get(b) ?? ZU).join(" ") || void 0,
      onCheckedChange(b, y) {
        const w = r.current,
          E = t.filter(L => s.current.get(L) && w.includes(L)),
          x = t.filter(L => !s.current.get(L) || w.includes(L));
        if (w.length === x.length || w.length === 0) {
          n.length === x.length ? p(E, y) : p(x, y);
          return;
        }
        let M = "mixed",
          D = w;
        o === "mixed" ? (M = "on", D = x) : o === "on" && (M = "off", D = E), p(D, y), y.isCanceled || a(M);
      }
    }), [t, u, c, h, p, o, n.length]),
    v = dSt.useCallback(b => ({
      checked: n.includes(b),
      onCheckedChange(y, w) {
        const E = n.slice();
        y ? E.push(b) : E.splice(E.indexOf(b), 1), p(E, w), w.isCanceled || (r.current = E, a("mixed"));
      }
    }), [p, n]);
  return dSt.useMemo(() => ({
    getParentProps: f,
    getChildProps: v,
    registerChildId: g,
    disabledStatesRef: s
  }), [f, v, g]);
}
var Div = W({
  "useCheckboxGroupParent.js"() {
    I(), ay(), e0();
  }
});
import * as RFs from "./react-runtime/react/esm-index-production.js";
import { jsx as Piv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var MFs,
  Liv = W({
    "CheckboxGroup.js"() {
      I(), n_e(), of(), ay(), e0(), nwl(), TR(), mp(), HXl(), JYl(), mG(), $_t(), QY(), Y6e(), rX(), Div(), d_e(), NZe(), MFs = RFs.forwardRef(function (t, n) {
        const {
            allValues: i,
            className: r,
            defaultValue: s,
            disabled: o = !1,
            id: a,
            onValueChange: c,
            render: l,
            value: u,
            style: h,
            ...p
          } = t,
          {
            disabled: g,
            name: f,
            state: v,
            validation: b,
            setFilled: y,
            setDirty: w,
            validityData: E
          } = nq(),
          {
            labelId: x,
            registerControlId: A,
            getDescriptionProps: M
          } = ZY(),
          {
            clearErrors: D,
            elementRef: L
          } = u_e(),
          O = g || o,
          F = s ?? ZU,
          [H, B] = Nee({
            controlled: u,
            default: F,
            name: "CheckboxGroup",
            state: "value"
          }),
          G = Dl((te, ee) => {
            c?.(te, ee), !ee.isCanceled && B(te);
          }),
          j = Miv({
            allValues: i,
            value: H,
            onValueChange: G
          });
        K6e({
          id: null
        });
        const q = CR(a),
          z = b.getInputControl,
          Y = RFs.useMemo(() => ({
            get current() {
              return z();
            }
          }), [z]),
          Z = Dl(() => {
            const te = L.current;
            if (!te) return H;
            const ee = new Set();
            for (const [ne, oe] of b.registeredInputs) oe.value !== void 0 && ne.checked && XYl(ne, te) && ee.add(oe.value);
            return H.filter(ne => ee.has(ne));
          });
        U_t(Y, q, H, Z, !!f && !O, f), Bl(() => {
          y(H.length > 0);
        }, [H, y]), nde(H, () => {
          f && D(f);
          const te = Array.isArray(E.initialValue) ? E.initialValue : ZU;
          w(!twl(H, te)), b.change(H);
        });
        const X = {
            ...v,
            disabled: O
          },
          K = RFs.useMemo(() => ({
            allValues: i,
            value: H,
            setValue: G,
            parent: j,
            disabled: O,
            validation: b,
            registerControlId: A
          }), [i, H, G, j, O, b, A]),
          Q = pp("div", t, {
            state: X,
            ref: n,
            props: [{
              id: a,
              role: "group",
              "aria-labelledby": x
            }, p, M],
            stateAttributesMapping: Nse
          });
        return Piv(nFi.Provider, {
          value: K,
          children: Q
        });
      }), process.env.NODE_ENV !== "production" && (MFs.displayName = "CheckboxGroup");
    }
  });
import { jsx as Niv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Oiv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Fiv(e) {
  const t = Oiv(8);
  let n, i;
  t[0] !== e ? ({
    orientation: i,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = i === void 0 ? "vertical" : i;
  let s;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-78zum5 ui-ehausa ui-dt5ytf"
    },
    1: {
      className: "ui-78zum5 ui-ehausa ui-1q0g3np ui-6s0dn4"
    }
  }, t[3] = s) : s = t[3];
  const o = s[(r === "horizontal") << 0];
  let a;
  return t[4] !== r || t[5] !== n || t[6] !== o ? (a = Niv(MFs, {
    ...n,
    "data-component": "checkbox-group",
    "data-orientation": r,
    ...o
  }), t[4] = r, t[5] = n, t[6] = o, t[7] = a) : a = t[7], a;
}
var Biv = W({
  "CheckboxGroup.js"() {
    "use strict";

    I(), Liv();
  }
});
import { jsx as CG, jsxs as wPe, Fragment as DFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $au } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as PFs, useRef as Uiv, useEffect as $iv } from "./react-runtime/react/esm-index-production.js";
function Hiv(e, t) {
  return Object.hasOwn(e, t) ? e[t] : void 0;
}
function Wiv(e) {
  const t = $au(54),
    {
      requestId: n,
      message: i,
      requestedSchema: r,
      onAccept: s,
      onCancel: o,
      onSubmitAttempt: a
    } = e;
  let c;
  t[0] !== r ? (c = () => Civ(r), t[0] = r, t[1] = c) : c = t[1];
  const [l, u] = PFs(c),
    [h, p] = PFs(),
    [g, f] = PFs(!1),
    v = Uiv(null);
  let b, y;
  t[2] !== g ? (b = () => {
    if (g) return;
    const X = setTimeout(() => {
      v.current?.querySelector(Hau)?.focus();
    }, 100);
    return () => clearTimeout(X);
  }, y = [g], t[2] = g, t[3] = b, t[4] = y) : (b = t[3], y = t[4]), $iv(b, y);
  let w;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (w = (X, K) => {
    u(Q => ({
      ...Q,
      [X]: K
    })), p(void 0);
  }, t[5] = w) : w = t[5];
  const E = w;
  let x;
  t[6] !== l || t[7] !== g || t[8] !== s || t[9] !== a || t[10] !== r ? (x = () => {
    if (g) return;
    a?.("accept");
    const X = Iiv(l, r);
    if (X) {
      p(X);
      return;
    }
    f(!0), s(Eiv(l, r));
  }, t[6] = l, t[7] = g, t[8] = s, t[9] = a, t[10] = r, t[11] = x) : x = t[11];
  const A = x;
  let M;
  t[12] !== g || t[13] !== o || t[14] !== a ? (M = () => {
    g || (a?.("cancel"), f(!0), o());
  }, t[12] = g, t[13] = o, t[14] = a, t[15] = M) : M = t[15];
  const D = M;
  let L;
  t[16] !== A ? (L = X => {
    X.key === "Enter" && !X.shiftKey && (X.preventDefault(), A());
  }, t[16] = A, t[17] = L) : L = t[17];
  const O = L;
  let F, H, B, G, j, q, z;
  if (t[18] !== h || t[19] !== l || t[20] !== O || t[21] !== g || t[22] !== i || t[23] !== n || t[24] !== r) {
    const X = r?.required ?? [];
    let K;
    t[32] !== r?.properties ? (K = Object.entries(r?.properties ?? {}).map(Giv), t[32] = r?.properties, t[33] = K) : K = t[33];
    const Q = K;
    H = !g;
    let te;
    t[34] !== i ? (te = i.trim(), t[34] = i, t[35] = te) : te = t[35];
    const ee = te,
      ne = ee.length > 0 || Q.length > 0 || h != null,
      oe = ne || H;
    F = Qu.Root, q = SBi.root, z = "agent-transcript-mcp-elicitation-card";
    const ce = g ? "" : void 0;
    t[36] !== n || t[37] !== ce ? (B = {
      "data-mcp-elicitation-form": n,
      "data-mcp-elicitation-submitted": ce
    }, t[36] = n, t[37] = ce, t[38] = B) : B = t[38];
    const le = !oe;
    let ue;
    t[39] === Symbol.for("react.memo_cache_sentinel") ? (ue = CG(Qu.HeaderContent, {
      children: CG(Qu.HeaderTitle, {
        children: "User Input Required"
      })
    }), t[39] = ue) : ue = t[39], t[40] !== le ? (G = CG(Qu.Header, {
      variant: "flat",
      paddingBottom: le,
      children: ue
    }), t[40] = le, t[41] = G) : G = t[41], j = ne ? wPe(Qu.Content, {
      rootStyle: g ? SBi.bodySubmitted : void 0,
      children: [ee.length > 0 ? CG("div", {
        className: "ui-1wd3ewq",
        children: ee
      }) : null, Q.map((de, pe) => {
        const {
          fieldName: fe,
          fieldSchema: me,
          field: Ce
        } = de;
        return CG(jiv, {
          disabled: g,
          field: Ce,
          fieldName: fe,
          fieldRef: pe === 0 ? v : void 0,
          fieldSchema: me,
          onInputChange: E,
          onKeyDown: O,
          required: X.includes(fe),
          value: Hiv(l, fe)
        }, fe);
      }), h ? CG($s, {
        color: "red",
        size: "inherit",
        children: h
      }) : null]
    }) : null, t[18] = h, t[19] = l, t[20] = O, t[21] = g, t[22] = i, t[23] = n, t[24] = r, t[25] = F, t[26] = H, t[27] = B, t[28] = G, t[29] = j, t[30] = q, t[31] = z;
  } else F = t[25], H = t[26], B = t[27], G = t[28], j = t[29], q = t[30], z = t[31];
  let Y;
  t[42] !== D || t[43] !== H || t[44] !== A ? (Y = H ? CG(Qu.Footer, {
    secondaryAction: CG(Sr, {
      tone: "secondary",
      onClick: D,
      variant: "text",
      children: "Cancel"
    }),
    primaryAction: CG(Sr, {
      onClick: A,
      variant: "primary",
      children: "Submit"
    })
  }) : null, t[42] = D, t[43] = H, t[44] = A, t[45] = Y) : Y = t[45];
  let Z;
  return t[46] !== F || t[47] !== B || t[48] !== G || t[49] !== j || t[50] !== Y || t[51] !== q || t[52] !== z ? (Z = wPe(F, {
    rootStyle: q,
    dataTestId: z,
    dataAttributes: B,
    children: [G, j, Y]
  }), t[46] = F, t[47] = B, t[48] = G, t[49] = j, t[50] = Y, t[51] = q, t[52] = z, t[53] = Z) : Z = t[53], Z;
}
function Giv(e) {
  const [t, n] = e,
    i = uSt(n);
  return {
    fieldName: t,
    fieldSchema: i,
    field: v7t(i)
  };
}
function jiv(e) {
  const t = $au(76),
    {
      fieldName: n,
      fieldSchema: i,
      field: r,
      value: s,
      required: o,
      disabled: a,
      fieldRef: c,
      onInputChange: l,
      onKeyDown: u
    } = e,
    h = i.title || n,
    p = i.description,
    g = typeof s == "string" ? s : "";
  let f;
  t[0] !== o ? (f = o ? CG($s, {
    "aria-hidden": !0,
    color: "red",
    size: "inherit",
    children: "*"
  }) : null, t[0] = o, t[1] = f) : f = t[1];
  const v = f;
  let b;
  t[2] !== h || t[3] !== v ? (b = wPe(v1e.Label, {
    children: [h, v]
  }), t[2] = h, t[3] = v, t[4] = b) : b = t[4];
  const y = b;
  let w;
  e: switch (r.kind) {
    case "boolean":
      {
        const x = g === "true";
        let A;
        t[5] !== n || t[6] !== l ? (A = F => {
          l(n, String(F));
        }, t[5] = n, t[6] = l, t[7] = A) : A = t[7];
        let M;
        t[8] !== a || t[9] !== x || t[10] !== A ? (M = CG(_yt, {
          checked: x,
          disabled: a,
          onCheckedChange: A
        }), t[8] = a, t[9] = x, t[10] = A, t[11] = M) : M = t[11];
        const D = p || `Enable ${n}`;
        let L;
        t[12] !== v || t[13] !== D ? (L = wPe("span", {
          children: [D, v]
        }), t[12] = v, t[13] = D, t[14] = L) : L = t[14];
        let O;
        t[15] !== M || t[16] !== L ? (O = wPe(v1e.Label, {
          className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-ehausa",
          children: [M, L]
        }), t[15] = M, t[16] = L, t[17] = O) : O = t[17], w = O;
        break e;
      }
    case "singleSelect":
      {
        let x;
        t[18] !== o ? (x = o ? [] : [{
          value: "",
          label: "None"
        }], t[18] = o, t[19] = x) : x = t[19];
        let A;
        t[20] !== r.options || t[21] !== x ? (A = [...x, ...r.options.map(ziv)], t[20] = r.options, t[21] = x, t[22] = A) : A = t[22];
        const M = A;
        let D;
        t[23] !== n || t[24] !== l ? (D = H => {
          l(n, H ?? "");
        }, t[23] = n, t[24] = l, t[25] = D) : D = t[25];
        const L = g === "" ? null : g;
        let O;
        t[26] !== a || t[27] !== h || t[28] !== M || t[29] !== D || t[30] !== L ? (O = CG(_1, {
          "aria-label": h,
          disabled: a,
          hug: !1,
          matchAnchorWidth: !0,
          onValueChange: D,
          options: M,
          placeholder: "Select\u2026",
          rootStyle: SBi.fullWidth,
          value: L
        }), t[26] = a, t[27] = h, t[28] = M, t[29] = D, t[30] = L, t[31] = O) : O = t[31];
        let F;
        t[32] !== y || t[33] !== O ? (F = wPe(DFs, {
          children: [y, O]
        }), t[32] = y, t[33] = O, t[34] = F) : F = t[34], w = F;
        break e;
      }
    case "multiSelect":
      {
        let x;
        t[35] !== s ? (x = typeof s == "string" || s === void 0 ? [] : [...s], t[35] = s, t[36] = x) : x = t[36];
        const A = x;
        let M;
        t[37] !== h || t[38] !== v ? (M = wPe("span", {
          children: [h, v]
        }), t[37] = h, t[38] = v, t[39] = M) : M = t[39];
        let D;
        t[40] !== r.options || t[41] !== n || t[42] !== l ? (D = H => {
          l(n, r.options.filter(B => H.includes(B.key)).map(qiv));
        }, t[40] = r.options, t[41] = n, t[42] = l, t[43] = D) : D = t[43];
        let L;
        t[44] !== r.options ? (L = r.options.map(Viv), t[44] = r.options, t[45] = L) : L = t[45];
        let O;
        t[46] !== a || t[47] !== h || t[48] !== A || t[49] !== D || t[50] !== L ? (O = CG(Fiv, {
          "aria-label": h,
          disabled: a,
          onValueChange: D,
          value: A,
          children: L
        }), t[46] = a, t[47] = h, t[48] = A, t[49] = D, t[50] = L, t[51] = O) : O = t[51];
        let F;
        t[52] !== M || t[53] !== O ? (F = wPe(DFs, {
          children: [M, O]
        }), t[52] = M, t[53] = O, t[54] = F) : F = t[54], w = F;
        break e;
      }
    case "number":
    case "text":
      {
        let x;
        t[55] !== n || t[56] !== l ? (x = F => {
          l(n, F.currentTarget.value);
        }, t[55] = n, t[56] = l, t[57] = x) : x = t[57];
        const A = p || `Enter ${n}`,
          M = i.type === "integer" ? 1 : void 0,
          D = r.kind === "number" ? "number" : i.format === "email" ? "email" : "text";
        let L;
        t[58] !== a || t[59] !== i.maximum || t[60] !== i.minimum || t[61] !== u || t[62] !== x || t[63] !== A || t[64] !== M || t[65] !== D || t[66] !== g ? (L = CG(tte, {
          disabled: a,
          max: i.maximum,
          min: i.minimum,
          onChange: x,
          onKeyDown: u,
          placeholder: A,
          step: M,
          type: D,
          value: g
        }), t[58] = a, t[59] = i.maximum, t[60] = i.minimum, t[61] = u, t[62] = x, t[63] = A, t[64] = M, t[65] = D, t[66] = g, t[67] = L) : L = t[67];
        let O;
        t[68] !== y || t[69] !== L ? (O = wPe(DFs, {
          children: [y, L]
        }), t[68] = y, t[69] = L, t[70] = O) : O = t[70], w = O;
      }
  }
  let E;
  return t[71] !== w || t[72] !== a || t[73] !== n || t[74] !== c ? (E = CG(v1e.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-euugli",
    "data-mcp-elicitation-field": n,
    disabled: a,
    ref: c,
    children: w
  }), t[71] = w, t[72] = a, t[73] = n, t[74] = c, t[75] = E) : E = t[75], E;
}
function Viv(e) {
  return CG(v1e.Item, {
    children: wPe(v1e.Label, {
      className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-ehausa",
      children: [CG(_yt, {
        "data-mcp-elicitation-option": e.key,
        value: e.key
      }), CG("span", {
        children: e.label
      })]
    })
  }, e.key);
}
function qiv(e) {
  return e.key;
}
function ziv(e) {
  return {
    value: e.key,
    label: e.label
  };
}
var SBi,
  Hau,
  Kiv = W({
    "AgentTranscriptMcpElicitationCard.js"() {
      "use strict";

      I(), mw(), Uau(), Ade(), pw(), cxn(), dJe(), Biv(), W4t(), qse(), SBi = {
        root: {
          keoZOQ: "ui-1om1abp",
          k1K539: "ui-1qaq26d",
          $$css: !0
        },
        bodySubmitted: {
          kSiTet: "ui-1ks1olk",
          $$css: !0
        },
        fullWidth: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        }
      }, Hau = '[role="combobox"], [role="checkbox"], input:not([type="hidden"]):not([aria-hidden="true"])';
    }
  }),
  C1e,
  LFs = W({
    "transcript-fold.stylex.js"() {
      "use strict";

      I(), C1e = {
        root: {
          "--ui-collapsible-content-gap": "ui-1n2jpqa",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-z06axg",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      };
    }
  });
import { jsx as CPe, jsxs as Yiv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Xiv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as Wau } from "./react-runtime/react/esm-index-production.js";
function Ziv(e) {
  const t = Xiv(49),
    {
      row: n,
      renderRow: i,
      hostLine: r,
      open: s,
      onOpenChange: o,
      onNavigate: a
    } = e,
    {
      onBeforeTranscriptDisclosureChange: c
    } = HE();
  let l;
  t[0] !== n.entry ? (l = Jiv(n.entry), t[0] = n.entry, t[1] = l) : l = t[1];
  const {
    action: u,
    details: h
  } = l;
  let p;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = qr({
    rootClass: "agent-transcript-notification",
    stylexStyles: C1e.root
  }), t[2] = p) : p = t[2];
  const g = p,
    f = n.collapsedRows;
  let v, b;
  if (t[3] !== u || t[4] !== h || t[5] !== r || t[6] !== c || t[7] !== a || t[8] !== o || t[9] !== s || t[10] !== i || t[11] !== n.collapsedRows || t[12] !== n.entry) {
    b = Symbol.for("react.early_return_sentinel");
    e: {
      const F = f.filter(Qiv),
        H = F.length > 0;
      if (r !== void 0) {
        let j;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (j = qr({
          rootClass: "agent-transcript-notification",
          stylexStyles: [C1e.root, C1e.content]
        }), t[15] = j) : j = t[15];
        const q = j;
        let z;
        t[16] !== i ? (z = Y => CPe(Wau, {
          children: i(Y)
        }, Y.rowId), t[16] = i, t[17] = z) : z = t[17], b = Yiv("div", {
          className: q.className,
          style: q.style,
          children: [r, F.map(z)]
        });
        break e;
      }
      const B = n.entry.count === 1 && n.entry.navigable && a !== void 0 && h !== void 0;
      let G;
      if (t[18] !== B || t[19] !== a ? (G = B && a ? j => a(mNi(j.nativeEvent)) : void 0, t[18] = B, t[19] = a, t[20] = G) : G = t[20], v = G, H) {
        const j = s ?? !1;
        let q;
        t[21] === Symbol.for("react.memo_cache_sentinel") ? (q = qr({
          rootClass: "agent-transcript-notification-content",
          stylexStyles: C1e.content
        }), t[21] = q) : q = t[21];
        const z = q;
        let Y;
        t[22] !== c || t[23] !== o ? (Y = K => {
          c?.(), o?.(K);
        }, t[22] = c, t[23] = o, t[24] = Y) : Y = t[24];
        const Z = j ? CPe("div", {
          className: z.className,
          style: z.style,
          children: F.map(K => CPe(Wau, {
            children: i(K)
          }, K.rowId))
        }) : null;
        let X;
        t[25] !== u || t[26] !== h || t[27] !== j || t[28] !== v || t[29] !== Y || t[30] !== Z ? (X = CPe("div", {
          className: g.className,
          style: g.style,
          children: CPe("div", {
            className: "ui-step-group-header",
            children: CPe(Qee, {
              action: u,
              className: "ui-step-group-collapsible agent-transcript-notification-collapsible",
              details: h,
              onDetailsClick: v,
              expandable: !0,
              open: j,
              onOpenChange: Y,
              tabularNums: !0,
              tone: "tertiary",
              children: Z
            })
          })
        }), t[25] = u, t[26] = h, t[27] = j, t[28] = v, t[29] = Y, t[30] = Z, t[31] = X) : X = t[31], b = X;
        break e;
      }
    }
    t[3] = u, t[4] = h, t[5] = r, t[6] = c, t[7] = a, t[8] = o, t[9] = s, t[10] = i, t[11] = n.collapsedRows, t[12] = n.entry, t[13] = v, t[14] = b;
  } else v = t[13], b = t[14];
  if (b !== Symbol.for("react.early_return_sentinel")) return b;
  let y;
  t[32] !== u || t[33] !== h || t[34] !== v ? (y = CPe("div", {
    className: "ui-step-group-header",
    children: CPe(Qee, {
      action: u,
      className: "ui-step-group-collapsible agent-transcript-notification-collapsible",
      details: h,
      onDetailsClick: v,
      expandable: !1,
      open: !1,
      tabularNums: !0,
      tone: "tertiary"
    })
  }), t[32] = u, t[33] = h, t[34] = v, t[35] = y) : y = t[35];
  const w = y;
  if (!n.entry.navigable || !a || v) {
    let F;
    return t[36] !== w ? (F = CPe("div", {
      className: g.className,
      style: g.style,
      children: w
    }), t[36] = w, t[37] = F) : F = t[37], F;
  }
  let E;
  t[38] === Symbol.for("react.memo_cache_sentinel") ? (E = qr({
    rootClass: "agent-transcript-notification-navigable",
    stylexStyles: [C1e.root, jau.clickable]
  }), t[38] = E) : E = t[38];
  const x = E;
  let A;
  t[39] !== a ? (A = F => {
    a(mNi(F.nativeEvent));
  }, t[39] = a, t[40] = A) : A = t[40];
  const M = A;
  let D;
  t[41] !== a ? (D = F => {
    (F.key === "Enter" || F.key === " ") && (F.preventDefault(), a(Gau));
  }, t[41] = a, t[42] = D) : D = t[42];
  const L = D;
  let O;
  return t[43] !== x.className || t[44] !== x.style || t[45] !== M || t[46] !== L || t[47] !== w ? (O = CPe("div", {
    className: x.className,
    style: x.style,
    role: "button",
    tabIndex: 0,
    onClick: M,
    onKeyDown: L,
    children: w
  }), t[43] = x.className, t[44] = x.style, t[45] = M, t[46] = L, t[47] = w, t[48] = O) : O = t[48], O;
}
function Qiv(e) {
  return e.kind !== "activityGroup" || hAn(e);
}
function Jiv(e) {
  if (e.count > 1) {
    const t = e.taskKind === "subagent" ? "subagents" : "background tasks";
    return {
      action: "Finished",
      details: `${e.count} ${t}`
    };
  }
  return {
    action: e.action,
    details: e.title
  };
}
var Gau,
  jau,
  erv = W({
    "AgentTranscriptNotification.js"() {
      "use strict";

      I(), fNi(), LFs(), yN(), pAn(), yh(), P_e(), Gau = {
        button: 0,
        altKey: !1,
        ctrlKey: !1,
        metaKey: !1
      }, jau = {
        clickable: {
          kkrTdU: "ui-1ypdohk",
          kI3sdo: "ui-1a2a7pz",
          $$css: !0
        }
      };
    }
  });
import { jsx as _7t, jsxs as trv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nrv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function irv(e, t) {
  switch (e) {
    case "pending":
      return `Waiting for approval to use ${t}`;
    case "allowed":
      return `Allowed use of ${t}`;
    case "denied":
      return `Denied use of ${t}`;
    case "expired":
      return "Approval request expired";
    default:
      return e;
  }
}
function rrv(e) {
  const t = nrv(6),
    {
      state: n,
      machineLabel: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = _7t(Qu.HeaderLeading, {
    children: _7t(Qu.HeaderIcon, {
      color: "secondary",
      children: _7t(ki, {
        "aria-hidden": !0,
        name: "device-desktop",
        size: "sm"
      })
    })
  }), t[0] = r) : r = t[0];
  let s;
  t[1] !== i || t[2] !== n ? (s = irv(n, i), t[1] = i, t[2] = n, t[3] = s) : s = t[3];
  let o;
  return t[4] !== s ? (o = _7t(Qu.Root, {
    children: trv(Qu.Header, {
      variant: "flat",
      paddingBottom: !0,
      children: [r, _7t(Qu.HeaderContent, {
        children: _7t(Qu.HeaderTitle, {
          children: s
        })
      })]
    })
  }), t[4] = s, t[5] = o) : o = t[5], o;
}
var srv = W({
  "AgentTranscriptPlacementDecisionCard.js"() {
    "use strict";

    I(), Ade(), ip();
  }
});
import { useState as Vau, useRef as NFs, useCallback as orv, useLayoutEffect as arv } from "./react-runtime/react/esm-index-production.js";
function crv(e, t) {
  const [n, i] = Vau(null),
    [r, s] = Vau(!1),
    o = NFs(!1),
    a = NFs(e);
  a.current = e;
  const c = NFs(t?.onOverflowOnce);
  c.current = t?.onOverflowOnce;
  const l = orv(u => {
    i(u);
  }, []);
  return arv(() => {
    if (!n) return;
    const u = () => {
      const p = n.scrollHeight > a.current;
      s(p), p && !o.current && c.current && (o.current = !0, c.current());
    };
    u();
    const h = new ResizeObserver(u);
    return h.observe(n), () => h.disconnect();
  }, [n]), {
    ref: l,
    isOverflowing: r
  };
}
var lrv = W({
  "useContentOverflow.js"() {
    "use strict";

    I();
  }
});
function urv(e) {
  return e.replace(/\n{3,}/g, `

`);
}
function drv(e) {
  if (e.type !== "paragraph") return !1;
  const t = e.content;
  return t === void 0 || t.length === 0 ? !0 : t.every(n => n.type === "text" && (n.text ?? "").length === 0);
}
function hrv(e) {
  if (e.type !== "doc" || !Array.isArray(e.content)) return e;
  const t = [];
  let n = 0,
    i = !1;
  for (const r of e.content) {
    if (drv(r)) {
      if (n += 1, n > 1) {
        i = !0;
        continue;
      }
      t.push(r);
      continue;
    }
    n = 0, t.push(r);
  }
  return i ? {
    ...e,
    content: t
  } : e;
}
var qau = W({
    "collapse-excessive-user-message-newlines.js"() {
      "use strict";

      I();
    }
  }),
  U_e,
  TPe,
  fAn = W({
    "prompt-chip.stylex.js"() {
      "use strict";

      I(), U_e = {
        root: {
          "--mention-chip-padding-y": "ui-1akwwmq",
          "--mention-chip-padding-x": "ui-13stir0",
          "--mention-chip-label-font-size": "ui-1fvbou3",
          "--mention-chip-label-line-height": "ui-9410xq",
          "--mention-chip-line-range-font-size": "ui-n1xiw6",
          k1xSpc: "ui-1kk3tc4",
          kGNEyG: "ui-1pha0wt",
          kXLuUW: "ui-14aswnv",
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-tyo1ns",
          kg5iWk: "ui-uemty4",
          kLKAdn: "ui-10lzvuo",
          kwRFfy: "ui-1pu47b7",
          kGO01o: "ui-1bnm0im",
          kZCmMZ: "ui-1pd81pu",
          kGuDYH: "ui-19cvnsf",
          k63SB2: "ui-20ajya",
          kLWn49: "ui-1evy7pa",
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-l1v4ol",
          kHBbk8: "ui-c8icb0",
          krdFHd: "ui-15mokao",
          kfmiAY: "ui-1ga7v0g",
          kT0f0o: "ui-16uus16",
          kVL7Gh: "ui-biv7yw",
          kMnn75: "ui-krqix3",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kxmVGU: "ui-y5mcqj",
          km8f2m: "ui-kk1bqk",
          k96MEf: "ui-wq62bn",
          k5Ofw7: "ui-74vjoi",
          kSJ0CW: "ui-1ih95fb",
          koaPKo: "ui-1vff3xp",
          kCyh2J: "ui-1ffv331",
          kgXx4x: "ui-165sjh",
          kBjukC: "ui-1w5ws34",
          kKGWhT: "ui-1dzpaj5",
          kLkRvE: "ui-1p58mzm ui-4err2h",
          k7KCAZ: "ui-xcwgru",
          kKXxxB: "ui-1vzgp15",
          kqUdNP: "ui-g98cju",
          $$css: !0
        },
        iconSlot: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kSGwAc: "ui-amitd3",
          kXLuUW: "ui-xymvpz",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          k71WvV: "ui-43o282",
          $$css: !0
        },
        setiGlyph: {
          kMwMTN: "ui-l1v4ol",
          k3aq6I: "ui-1uqg51p",
          $$css: !0
        },
        imageGlyph: {
          kzqmXN: "ui-qz99x5",
          kZKoxP: "ui-aon616",
          $$css: !0
        },
        label: {
          ks0D6T: "ui-13qrzjo",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        lineRange: {
          kMwMTN: "ui-w8astm",
          kGuDYH: "ui-ai5u9w",
          k63SB2: "ui-20ajya",
          keTefX: "ui-mtumec",
          $$css: !0
        },
        statusDot: {
          kSGwAc: "ui-amitd3",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-nythym",
          kZKoxP: "ui-1gc0yls",
          keTefX: "ui-1gk5ko7",
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        },
        statusDotError: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        statusDotWarning: {
          kWkggS: "ui-4bbodi",
          $$css: !0
        },
        statusDotNeutral: {
          kWkggS: "ui-xa9ouo",
          $$css: !0
        },
        quoteTooltip: {
          k1xSpc: "ui-104kibb",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          ks0D6T: "ui-1va8c73",
          kVQacm: "ui-b3r6kr",
          kgKLqz: "ui-1ua5tub",
          kJFfOR: "ui-1gzmk7r",
          khDVqt: "ui-126k92a",
          $$css: !0
        }
      }, TPe = {
        root: {
          k1xSpc: "ui-jp7ctv",
          kMwMTN: "ui-1izesbo",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-20ajya",
          $$css: !0
        },
        label: {
          k1xSpc: "ui-t0psk2",
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          kPef9Z: "ui-1ejq31n",
          k8ry5P: "ui-18oe1m7",
          kfdmCh: "ui-1sy0etr",
          kVhnKS: "ui-stzfhl",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          $$css: !0
        },
        labelClickable: {
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          $$css: !0
        },
        plainLabelBox: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kXLuUW: "ui-11njtxf",
          $$css: !0
        },
        searchPlaceholder: {
          kMwMTN: "ui-1e4uaio",
          kfzvcC: "ui-47corl",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        }
      };
    }
  }),
  hSt,
  OFs,
  FFs = W({
    "prompt-list.stylex.js"() {
      "use strict";

      I(), hSt = {
        bulletList: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1ko875d ui-10syghv",
          kH6xsr: "ui-taz4m5",
          $$css: !0
        },
        orderedList: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1ko875d ui-10syghv",
          kH6xsr: "ui-3yw8vx",
          $$css: !0
        },
        listItem: {
          k1xSpc: "ui-1yf9qkh",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kGxUIe: "ui-1gs0fct",
          kP1sEF: "ui-1fgarty ui-8eovqt",
          kgzTxl: "ui-1943h6x",
          kOlAkY: "ui-k9ib7f",
          kgeoSG: "ui-1cpjm7i",
          $$css: !0
        }
      }, OFs = {
        listNesting: {
          kHYajd: "ui-1412mtp",
          kg9Hzi: "ui-o8flso",
          kLGWdb: "ui-1crumoj",
          k9wDeN: "ui-yrm42u",
          kvQ4DG: "ui-5dvtp9",
          kxlqG3: "ui-ilnf7x",
          k6xlBd: "ui-jkogw",
          kf3eJe: "ui-xcilv9",
          $$css: !0
        }
      };
    }
  });
function zau(e) {
  return e.replace(/\\/gu, "/").replace(/\/{2,}/gu, "/").replace(/\/\.(?=\/)/gu, "");
}
function prv(e) {
  return Xau.test(zau(e));
}
function mrv(e) {
  return wBi[e];
}
function grv(e) {
  if (e === void 0 || e.length === 0) return;
  const t = e.trim().toLowerCase();
  if (t in wBi) return wBi[t];
}
function frv(e) {
  if (e === "file" || e === "code" || e === "mcp") throw new Error("Use a non-cursor icon for file/code/mcp");
  return Qau[e];
}
function vrv(e) {
  const {
    mentionType: t,
    rawText: n,
    label: i,
    uuid: r,
    payload: s
  } = e;
  if (t === "code") {
    const a = s?.case === "codeSelection" ? (typeof s.fileName == "string" && s.fileName.length > 0 ? s.fileName : void 0) ?? (typeof s.filePath == "string" ? s.filePath.split(/[/\\]/u).pop() : void 0) : void 0,
      c = i || a;
    if (c) return c;
  }
  const o = n ?? i ?? r ?? "file.txt";
  return t === "folder" ? `${o}/` : o;
}
function _rv(e, t) {
  if (typeof e == "string" && e.startsWith("L") && e.length > 1) return e;
  if (t?.case === "codeSelection" && t.range) {
    const n = t.range,
      i = n.selectionStartLineNumber ?? n.startLineNumber ?? n.startLine,
      r = n.positionLineNumber ?? n.endLineNumber ?? n.endLine;
    if (typeof i == "number" && Number.isFinite(i)) return typeof r == "number" && Number.isFinite(r) && r !== i ? `L${i}-${r}` : `L${i}`;
  }
}
function brv(e) {
  if (e.payload?.case === "uiElement") return {
    icon: {
      kind: "cursor",
      name: "inspect"
    }
  };
  if (e.mentionType === "mcp") return {
    icon: {
      kind: "image"
    }
  };
  const t = vrv({
      mentionType: e.mentionType,
      rawText: e.rawText,
      label: e.primaryText,
      uuid: e.uuid,
      payload: e.payload
    }),
    n = grv(e.menuKindRaw);
  return n ? {
    icon: {
      kind: "cursor",
      name: n
    }
  } : e.mentionType === "file" && prv(t) ? {
    icon: {
      kind: "cursor",
      name: "brush"
    }
  } : e.payload?.case === "codeSelection" && typeof e.payload.filePath == "string" && Zau.test(zau(e.payload.filePath)) ? {
    icon: {
      kind: "cursor",
      name: "terminal"
    }
  } : e.mentionType === "file" || e.mentionType === "code" ? {
    icon: {
      kind: "seti",
      fileName: t
    }
  } : {
    icon: {
      kind: "cursor",
      name: frv(e.mentionType)
    }
  };
}
var kBi,
  Kau,
  Yau,
  Xau,
  Zau,
  Qau,
  wBi,
  CBi = W({
    "mention-chip-icon.js"() {
      "use strict";

      I(), kBi = 12, Kau = 13, Yau = 14, Xau = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/iu, Zau = /(?:^|\/)\.cursor\/projects\/[^/]+\/terminals\/[^/]+\.txt$/iu, Qau = {
        browser: "globe",
        branch: "git-branch",
        canvas: "brush",
        chat: "chat-bubble",
        clipboard: "clipboard",
        cursorRule: "chip",
        doc: "book",
        folder: "folder",
        terminal: "terminal"
      }, wBi = {
        subagent: "chatBubble",
        mode: "chatBubble",
        skill: "sparkle",
        command: "terminal",
        action: "play",
        reference: "link"
      };
    }
  });
import { jsx as yrv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Srv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as krv } from "./react-runtime/react/esm-index-production.js";