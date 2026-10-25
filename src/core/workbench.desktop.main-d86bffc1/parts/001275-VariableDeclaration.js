var QIu,
  q7s,
  YFv = W({
    "NumberFieldInput.js"() {
      I(), c6t(), tCn(), of(), gxn(), rUi(), mG(), $_t(), d_e(), QY(), aUi(), sUi(), mp(), Zy(), NZe(), UIu(), i_(), QIu = new Set(["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Escape"]), q7s = V7s.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          {
            allowInputSyncRef: a,
            formatOptionsRef: c,
            getAllowedNonNumericKeys: l,
            getStepAmount: u,
            id: h,
            incrementValue: p,
            inputMode: g,
            max: f,
            min: v,
            name: b,
            nameProp: y,
            setValue: w,
            state: E,
            setInputValue: x,
            locale: A,
            inputRef: M,
            onValueCommitted: D,
            lastChangedValueRef: L,
            hasPendingCommitRef: O,
            valueRef: F
          } = L7s(),
          {
            disabled: H,
            readOnly: B,
            required: G,
            value: j,
            inputValue: q
          } = E,
          {
            clearErrors: z
          } = u_e(),
          {
            validationMode: Y,
            setTouched: Z,
            setFocused: X,
            invalid: K,
            shouldValidateOnChange: Q,
            validation: te
          } = nq(),
          {
            labelId: ee
          } = ZY(),
          ne = V7s.useRef(!1),
          oe = V7s.useRef(null);
        return U_t(M, h, j, void 0, !H, y), Bl(() => {
          if (oe.current != null) {
            const ue = oe.current;
            oe.current = null, M.current?.setSelectionRange(ue, ue);
          }
        }), nde(j, () => {
          if (z(b), ne.current && !Q()) {
            ne.current = !1;
            return;
          }
          te.change(j);
        }), pp("input", t, {
          ref: [n, M],
          state: E,
          props: [{
            id: h,
            required: G,
            disabled: H,
            readOnly: B,
            inputMode: g,
            value: q,
            type: "text",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: "false",
            "aria-roledescription": "Number field",
            "aria-invalid": !H && K ? !0 : void 0,
            "aria-labelledby": ee,
            suppressHydrationWarning: !0,
            onFocus(ue) {
              ue.defaultPrevented || H || X(!0);
            },
            onBlur(ue) {
              if (ue.defaultPrevented || H || (Z(!0), X(!1), B)) return;
              const de = !a.current,
                pe = O.current;
              if (a.current = !0, q.trim() === "") {
                const je = ih(Pse, ue.nativeEvent);
                if (w(null, je), je.isCanceled) return;
                Y === "onBlur" && te.commit(null), (de || pe || j !== null) && D(null, R_t(Pse, ue.nativeEvent));
                return;
              }
              const fe = c.current,
                me = Q$t(q, A, fe);
              if (me === null) return;
              const Ce = U7s(fe);
              let ye;
              !de && !Ce ? ye = j : Ce ? ye = OIu(me, fe) : ye = me;
              const ke = R_t(Dys, ue.nativeEvent),
                Re = j !== ye,
                Ne = de || Re || pe;
              let Ke = ye;
              if (Re) {
                const je = ih(Dys, ue.nativeEvent);
                if (ne.current = !0, w(ye, je), je.isCanceled) {
                  ne.current = !1;
                  return;
                }
                Ke = L.current, Ke === j && (ne.current = !1);
              }
              Y === "onBlur" && te.commit(Ke), Ne && D(Ke, ke);
              const qe = D8t(Ke, A, fe);
              q !== qe && x(qe);
            },
            onChange(ue) {
              if (ue.nativeEvent.defaultPrevented) return;
              a.current = !1;
              const de = ue.currentTarget.value;
              if (de.trim() === "") {
                x(de), w(null, ih(Pse, ue.nativeEvent));
                return;
              }
              const pe = l();
              if (!Array.from(de).every(Ce => hIu(Ce) || oUi.test(Ce) || pe.has(Ce) || MIu.test(Ce))) return;
              const me = Q$t(de, A, c.current);
              x(de), me !== null && w(me, ih(A_t, ue.nativeEvent));
            },
            onKeyDown(ue) {
              if (ue.defaultPrevented || B || H) return;
              const de = ue.nativeEvent,
                pe = !a.current,
                fe = l();
              let me = fe.has(ue.key);
              const {
                  decimal: Ce,
                  currency: ye,
                  percentSign: ke
                } = N7s(A, c.current),
                Re = ue.currentTarget.selectionStart,
                Ne = ue.currentTarget.selectionEnd,
                Ke = Re === 0 && Ne === q.length,
                qe = lt => Re != null && Ne != null && lt >= Re && lt < Ne;
              [[oUi, O7s], [B7s, F7s]].forEach(([lt, xe]) => {
                if (lt.test(ue.key) && Array.from(fe).some(rt => lt.test(rt))) {
                  const rt = q.search(xe),
                    Ue = rt !== -1 && qe(rt);
                  me = !(oUi.test(q) || B7s.test(q)) || Ke || Ue;
                }
              }), [Ce, ye, ke].forEach(lt => {
                if (ue.key === lt) {
                  const xe = q.indexOf(lt),
                    rt = qe(xe);
                  me = xe === -1 || Ke || rt;
                }
              });
              const it = QIu.has(ue.key),
                Ge = ue.key === "ArrowUp" || ue.key === "ArrowDown";
              if (ue.which === 229 || ue.altKey && !Ge || ue.ctrlKey || ue.metaKey || me || hIu(ue.key) || it) return;
              let Xe = null;
              if (ue.key === "Home" && v != null ? Xe = v : ue.key === "End" && f != null && (Xe = f), ue.key.length > 1 && !Ge && Xe === null) return;
              const Be = pe ? Q$t(q, A, c.current) : null,
                dt = u(ue);
              ue.preventDefault(), ue.stopPropagation();
              const et = R_t(a4t, de);
              let Qe = !1;
              (Ge || Xe !== null) && (a.current = !0), Ge ? (pe || (L.current = F.current), Qe = p(dt, {
                direction: ue.key === "ArrowUp" ? 1 : -1,
                currentValue: Be,
                event: de,
                reason: a4t
              })) : Xe !== null && (Qe = w(Xe, ih(a4t, de))), Qe && D(L.current, et);
            },
            onPaste(ue) {
              if (ue.defaultPrevented || B || H) return;
              let de = "";
              try {
                de = ue.clipboardData?.getData("text/plain") ?? "";
              } catch {
                if (process.env.NODE_ENV !== "production") {
                  const ke = hDe.captureOwnerStack?.() || "";
                  n6t("<NumberField.Input> could not read clipboard text during paste handling.", ke);
                }
                return;
              }
              ue.preventDefault();
              const pe = ue.currentTarget,
                fe = pe.selectionStart,
                me = pe.selectionEnd,
                Ce = q.slice(0, fe) + de + q.slice(me),
                ye = Q$t(Ce, A, c.current);
              ye !== null && (a.current = !1, oe.current = fe + de.length, w(ye, ih(hSl, ue.nativeEvent)), x(Ce));
            }
          }, o, ue => te.getValidationProps(H, ue)],
          stateAttributesMapping: BMn
        });
      }), process.env.NODE_ENV !== "production" && (q7s.displayName = "NumberFieldInput");
    }
  });
import { jsx as iet, jsxs as JIu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XFv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function exu(e) {
  const t = XFv(33);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    onResetValue: s,
    disabled: r,
    readOnly: o,
    "aria-label": n,
    "aria-labelledby": i,
    ...a
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const l = cXl()?.disabled === !0 ? !0 : r;
  let u;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-1m75nr5 ui-14wmo93"
  }, t[7] = u) : u = t[7];
  const h = u;
  let p;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "ui-2b8uid ui-ss6m8b"
  }, t[8] = p) : p = t[8];
  const g = p;
  let f;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-11twubx ui--default-marker"
  }, t[9] = f) : f = t[9];
  let v;
  t[10] !== l || t[11] !== s || t[12] !== o ? (v = s ? iet(rp, {
    size: "sm",
    "aria-label": "Reset to default",
    tone: "tertiary",
    disabled: l || o,
    icon: "arrow-ccw",
    onClick: s,
    variant: "ghost"
  }) : null, t[10] = l, t[11] = s, t[12] = o, t[13] = v) : v = t[13];
  let b;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (b = iet(j7s, {
    render: iet(rp, {
      "aria-label": "Decrease",
      icon: "minus",
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }), t[14] = b) : b = t[14];
  let y;
  t[15] !== n ? (y = n == null ? {} : {
    "aria-label": n
  }, t[15] = n, t[16] = y) : y = t[16];
  let w;
  t[17] !== i ? (w = i == null ? {} : {
    "aria-labelledby": i
  }, t[17] = i, t[18] = w) : w = t[18];
  let E;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (E = iet(lXl, {}), t[19] = E) : E = t[19];
  let x;
  t[20] !== y || t[21] !== w ? (x = iet(q7s, {
    ...y,
    ...w,
    className: g.className,
    render: E,
    style: g.style
  }), t[20] = y, t[21] = w, t[22] = x) : x = t[22];
  let A;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (A = iet(G7s, {
    render: iet(rp, {
      "aria-label": "Increase",
      icon: "plus",
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }), t[23] = A) : A = t[23];
  let M;
  t[24] !== l || t[25] !== x ? (M = iet(H7s, {
    children: JIu(m_.Root, {
      className: h.className,
      disabled: l,
      size: "md",
      children: [b, x, A]
    })
  }), t[24] = l, t[25] = x, t[26] = M) : M = t[26];
  let D;
  return t[27] !== l || t[28] !== o || t[29] !== a || t[30] !== M || t[31] !== v ? (D = JIu($7s, {
    ...a,
    disabled: l,
    readOnly: o,
    "data-component": "number-field",
    ...f,
    children: [v, M]
  }), t[27] = l, t[28] = o, t[29] = a, t[30] = M, t[31] = v, t[32] = D) : D = t[32], D;
}
var ZFv = W({
  "NumberField.js"() {
    "use strict";

    I(), cxn(), pF(), uXl(), Sde(), KFv(), YFv(), qFv(), $Fv(), BFv();
  }
});
import { jsx as ret, jsxs as cUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as txu } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QFv() {
  return H1e.root;
}
function JFv() {
  return H1e.titleRow;
}
function e3v() {
  return H1e.titleGroup;
}
function t3v() {
  return [H1e.title, afs.root];
}
function n3v() {
  return H1e.helpLink;
}
function i3v() {
  return H1e.helpIcon;
}
function r3v() {
  return H1e.trailing;
}
function s3v() {
  return H1e.contentRow;
}
function o3v() {
  return [H1e.description, qY.root];
}
function a3v() {
  return H1e.descriptionTrailing;
}
function c3v(e) {
  const t = txu(10),
    {
      href: n,
      tooltipLabel: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Pn(n3v()), t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(i3v()), t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] !== i ? (c = ret(ki, {
    "aria-label": i,
    className: a.className,
    name: "question",
    size: "base",
    style: a.style
  }), t[2] = i, t[3] = c) : c = t[3];
  let l;
  t[4] !== n || t[5] !== c ? (l = ret("a", {
    className: s.className,
    href: n,
    rel: "noopener noreferrer",
    style: s.style,
    target: "_blank",
    children: c
  }), t[4] = n, t[5] = c, t[6] = l) : l = t[6];
  let u;
  return t[7] !== l || t[8] !== i ? (u = ret(Zh, {
    content: i,
    placement: "top",
    children: l
  }), t[7] = l, t[8] = i, t[9] = u) : u = t[9], u;
}
function z7s(e) {
  const t = txu(24),
    {
      title: n,
      description: i,
      trailing: r,
      descriptionTrailing: s,
      helpLink: o,
      helpTooltipLabel: a,
      className: c
    } = e,
    l = a === void 0 ? "Learn more" : a,
    u = n != null || o != null || r != null,
    h = i != null || s != null;
  let p;
  t[0] !== c ? (p = qr({
    rootClass: "ui-page-header",
    stylexStyles: QFv(),
    className: c
  }), t[0] = c, t[1] = p) : p = t[1];
  const g = p;
  let f;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(JFv()), t[2] = f) : f = t[2];
  const v = f;
  let b;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(e3v()), t[3] = b) : b = t[3];
  const y = b;
  let w;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (w = Pn(t3v()), t[4] = w) : w = t[4];
  const E = w;
  let x;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (x = Pn(r3v()), t[5] = x) : x = t[5];
  const A = x;
  let M;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (M = Pn(s3v()), t[6] = M) : M = t[6];
  const D = M;
  let L;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (L = Pn(o3v()), t[7] = L) : L = t[7];
  const O = L;
  let F;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (F = Pn(a3v()), t[8] = F) : F = t[8];
  const H = F;
  if (!u && !h) return null;
  let B;
  t[9] !== u || t[10] !== o || t[11] !== l || t[12] !== n || t[13] !== r ? (B = u && cUi("div", {
    className: v.className,
    style: v.style,
    children: [cUi("div", {
      className: y.className,
      style: y.style,
      children: [n != null && ret("h1", {
        className: E.className,
        style: E.style,
        children: n
      }), o != null && ret(c3v, {
        href: o,
        tooltipLabel: l
      })]
    }), r != null && ret("div", {
      className: A.className,
      style: A.style,
      children: r
    })]
  }), t[9] = u, t[10] = o, t[11] = l, t[12] = n, t[13] = r, t[14] = B) : B = t[14];
  let G;
  t[15] !== i || t[16] !== s || t[17] !== h ? (G = h && cUi("div", {
    className: D.className,
    style: D.style,
    children: [i != null && ret("p", {
      className: O.className,
      style: O.style,
      children: i
    }), s != null && ret("div", {
      className: H.className,
      style: H.style,
      children: s
    })]
  }), t[15] = i, t[16] = s, t[17] = h, t[18] = G) : G = t[18];
  let j;
  return t[19] !== g.className || t[20] !== g.style || t[21] !== B || t[22] !== G ? (j = cUi("header", {
    className: g.className,
    style: g.style,
    children: [B, G]
  }), t[19] = g.className, t[20] = g.style, t[21] = B, t[22] = G, t[23] = j) : j = t[23], j;
}
var H1e,
  l3v = W({
    "page-header.js"() {
      "use strict";

      I(), Ac(), cG(), ip(), C2(), yh(), H1e = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-11twubx",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        titleRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1oot3zn",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        titleGroup: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        title: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-1wd3ewq",
          k63SB2: "ui-20ajya",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        helpLink: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-4b2ntj ui-xs50az",
          kMnn75: "ui-krqix3",
          $$css: !0
        },
        helpIcon: {
          k1xSpc: "ui-1lliihq",
          $$css: !0
        },
        trailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        contentRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-1oot3zn",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        description: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-19aaqeu",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        descriptionTrailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        }
      };
    }
  });
function u3v(e, t) {
  return e === t || e.endsWith(`.${t}`);
}
function nxu({
  rules: e,
  fallbackPresentation: t
}) {
  return {
    resolve(n) {
      try {
        const i = new URL(n);
        if (i.protocol !== "http:" && i.protocol !== "https:") return;
        const r = i.hostname.toLowerCase();
        for (const s of e) if (u3v(r, s.domain.toLowerCase())) return s.presentation;
        return t;
      } catch {
        return;
      }
    }
  };
}
var d3v = W({
  "createStaticRichLinkPresentationProvider.js"() {
    "use strict";

    I();
  }
});
import "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
function h3v() {
  return oAs("link");
}
function p3v() {
  return set.icon;
}
function m3v() {
  return set.cursorIcon;
}
function g3v() {
  return set.codicon;
}
function f3v() {
  return set.showFileIcons;
}
function v3v() {
  return set.monacoIconLabel;
}
function _3v() {
  return set.inlineCodeSyntax;
}
function b3v() {
  return set.inlineCodeText;
}
function tHt(e) {
  return e.startsWith("http://") || e.startsWith("https://") || e.startsWith("mailto:") || e.startsWith("tel:") ? !1 : !!(e.startsWith("file://") || e.startsWith("/") || e.startsWith("./") || e.startsWith("../") || /\.(ts|tsx|js|jsx|py|rs|go|java|c|cpp|h|hpp|css|scss|html|json|yaml|yml|toml|md|sql|proto|sh|bash|zsh)$/i.test(e) || e.includes("/") && !e.includes("://") || !e.includes("://") && !e.includes(" ") && /^[\w.-]+$/.test(e));
}
var set,
  lUi = W({
    "CitationLink.js"() {
      "use strict";

      I(), BEn(), set = {
        icon: {
          k1xSpc: "ui-1rg5ohu",
          kXLuUW: "ui-xymvpz",
          km5ZXQ: "ui-r0t2fk",
          $$css: !0
        },
        cursorIcon: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-15vhz18",
          kZKoxP: "ui-lzyvqe",
          kXLuUW: "ui-xymvpz",
          km5ZXQ: "ui-r0t2fk",
          kVQacm: "ui-1rea2x4",
          k3aq6I: "ui-1m2fbaf",
          $$css: !0
        },
        codicon: {
          kXLuUW: "ui-xymvpz",
          kpe85a: "ui-vipilk",
          k3aq6I: "ui-1n84xhb",
          $$css: !0
        },
        showFileIcons: {
          k1xSpc: "ui-1rg5ohu",
          k4mN81: "ui-cwn45a",
          k9OqR7: "ui-advhij",
          k5vRlq: "ui-1f6s7ln",
          $$css: !0
        },
        monacoIconLabel: {
          k1xSpc: "ui-1rg5ohu",
          kXLuUW: "ui-xymvpz",
          kzqmXN: "ui-rqk1uk",
          kZKoxP: "ui-1nb25p5",
          kLWn49: "ui-1ksnp83",
          kP1sEF: "ui-1fhgk32",
          $$css: !0
        },
        inlineCodeSyntax: {
          kGuDYH: "ui-gxxoiu",
          kb6lSQ: "ui-12oo3zp",
          k33iCy: "ui-lshs6z",
          kzqmXN: "ui-nalus7",
          k1xSpc: "ui-t0psk2",
          $$css: !0
        },
        inlineCodeText: {
          kMwMTN: "ui-l1v4ol",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-ujl8zx",
          kmVMDM: "ui-i2nhp4 ui-13iqwor",
          kcSHmL: "ui-g830sg",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          khDVqt: "ui-eaf4i8",
          kTgw9: "ui-1lldw8n",
          kHjlTd: "ui-j0a0fe",
          k33iCy: "ui-npuxes",
          kSiTet: "ui-1hc1fzr ui-1f2zl9v",
          $$css: !0
        }
      };
    }
  }),
  K7s,
  y3v = W({
    "richLink.stylex.js"() {
      "use strict";

      I(), K7s = {
        anchor: {
          k1xSpc: "ui-t0psk2",
          kUOVxO: "ui-1iyyiug",
          k8WAf4: "ui-11jd7i5",
          kg3NbH: "ui-1bfovwe",
          kaIpWk: "ui-1e1y6u3",
          keMLs9: "ui-yh5bb9",
          kPmA4f: "ui-19bzpp3",
          kMwMTN: "ui-l1v4ol",
          kWkggS: "ui-jbqb8w ui-yrwzsf ui-wk1sgf",
          kGVxlE: "ui-23750h",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kMnn75: "ui-krqix3 ui-1ubmc1d ui-1mqgifo",
          khDVqt: "ui-eaf4i8",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          k63SB2: "ui-1yl5bsf",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-s2xxs2",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          "--markdown-inline-code-bg": "ui-xpcyif",
          "--markdown-inline-code-radius": "ui-htr15d",
          "--markdown-inline-code-padding-block": "ui-1kzln4z",
          "--markdown-inline-code-padding-inline": "ui-1sonb58",
          $$css: !0
        },
        status: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          keoZOQ: "ui-1y332i5",
          k71WvV: "ui-jn30re",
          k1K539: "ui-1jyxor1",
          keTefX: "ui-1hb08if",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMcinP: "ui-zpqnlu",
          khDVqt: "ui-uxw1ft",
          kEafiO: "ui-972fbf",
          ke9TFa: "ui-10w94by",
          kt9PQ7: "ui-1qhh985",
          k2ei4v: "ui-14e42zd",
          $$css: !0
        }
      };
    }
  });
function S3v(e) {
  const {
    raw: t,
    text: n
  } = e;
  return typeof t != "string" || typeof n != "string" || n === "" ? null : t === n ? "bare" : t === `<${n}>` ? "angle" : null;
}
function ixu(e) {
  if (e.type === "text") return e.marks?.find(t => t.type === "link" && (t.attrs?.autolink === "bare" || t.attrs?.autolink === "angle"));
}
function k3v(e, t) {
  return e?.attrs?.href === t.attrs?.href && e?.attrs?.autolink === t.attrs?.autolink;
}
function w3v(e, t) {
  return t === e || t === `http://${e}` || t === `mailto:${e}`;
}
function C3v(e, t) {
  const n = e.map(o => o.text ?? "").join(""),
    i = o => (o.marks ?? []).filter(a => a.type !== "link"),
    r = i(e[0]);
  return !e.every(o => JSON.stringify(i(o)) === JSON.stringify(r)) || !w3v(n, t.attrs?.href) ? e : [{
    type: "text",
    text: t.attrs?.autolink === "angle" ? `<${n}>` : n,
    ...(r.length > 0 ? {
      marks: r
    } : {})
  }];
}
function rxu(e) {
  const t = e.content;
  if (!t) return;
  const n = [];
  let i = 0;
  for (; i < t.length;) {
    const r = t[i],
      s = ixu(r);
    if (!s) {
      rxu(r), n.push(r), i++;
      continue;
    }
    let o = i + 1;
    for (; o < t.length && k3v(ixu(t[o]), s);) o++;
    n.push(...C3v(t.slice(i, o), s)), i = o;
  }
  e.content = n;
}
var sxu = W({
  "autolinkSource.js"() {
    "use strict";

    I();
  }
});
function Y7s(e, t, n = !1) {
  const i = typeof t.href == "string" ? t.href : void 0,
    r = i && e.detectFilePaths ? e.isCitation?.(i, i) ?? tHt(i) : !1;
  return t0(e.HTMLAttributes, n ? {
    ...t,
    class: null,
    "data-citation": null
  } : t, r && !n ? {
    class: oxu.className,
    "data-citation": "true"
  } : {});
}
function T3v(e, t) {
  const n = t.createElement("span");
  n.className = Pn(O7l()).className ?? "", n.dataset.richLinkIcon = e.name, n.setAttribute("aria-hidden", "true");
  const i = t.createElement("i");
  return i.className = Pn(sfs("base", e.color, void 0)).className ?? "", i.style.fontSize = vX.fontSize, i.style.setProperty("--icon-size", vX["--icon-size"]), i.style.setProperty("--cursor-icon-content", `"${Aee(e.name)}"`), i.dataset.iconName = e.name, i.setAttribute("aria-hidden", "true"), n.appendChild(i), n;
}
function E3v(e, t, n) {
  const i = Pn(K7s.anchor).className?.split(/\s+/).filter(Boolean) ?? [];
  let r, s;
  return o => {
    if (!o) {
      r?.remove(), r = void 0, s?.remove(), s = void 0, e.classList.remove(...i), delete e.dataset.richLinkAnchor, e.removeAttribute("tabindex"), delete t.dataset.richLinkLabel;
      return;
    }
    e.classList.add(...i), e.dataset.richLinkAnchor = "", e.tabIndex = 0, t.dataset.richLinkLabel = "";
    const a = T3v(o.icon, n);
    if (r ? r.replaceWith(a) : e.insertBefore(a, t), r = a, !o.statusLabel) {
      s?.remove(), s = void 0;
      return;
    }
    if (!s) {
      s = n.createElement("span");
      const c = Pn(K7s.status);
      s.className = c.className ?? "", Object.assign(s.style, c.style), s.dataset.richLinkStatus = "", s.setAttribute("contenteditable", "false"), s.setAttribute("aria-live", "polite"), e.appendChild(s);
    }
    s.setAttribute("aria-label", o.statusLabel), s.textContent = `, ${o.statusLabel}`;
  };
}
var oxu,
  X7s,
  axu,
  I3v = W({
    "CitationLinkMark.js"() {
      "use strict";

      I(), Ac(), D_(), J4s(), y3v(), ip(), BEn(), WEn(), Bbt(), sxu(), lUi(), yh(), lDe(), oxu = qr({
        rootClass: "ui-citation-link",
        stylexStyles: h3v()
      }), X7s = Q4s.extend({
        name: "link",
        addOptions() {
          return {
            ...this.parent?.(),
            HTMLAttributes: {},
            detectFilePaths: !0,
            protocols: ["http", "https", "mailto", "file"],
            openOnClick: !1
          };
        },
        addAttributes() {
          return {
            ...this.parent?.(),
            href: {
              default: null
            },
            target: {
              default: null
            },
            rel: {
              default: null
            },
            class: {
              default: null
            },
            "data-citation": {
              default: null
            },
            autolink: {
              default: null,
              parseHTML: () => null,
              renderHTML: () => ({})
            }
          };
        },
        parseMarkdown: (e, t) => t.applyMark("link", t.parseInline(e.tokens ?? []), {
          href: e.href,
          title: e.title || null,
          autolink: S3v(e)
        }),
        renderHTML({
          HTMLAttributes: e
        }) {
          return ["a", Y7s(this.options, e), 0];
        },
        addKeyboardShortcuts() {
          return {
            "Mod-k": () => this.editor.commands.toggleLink({
              href: ""
            })
          };
        }
      }), axu = X7s.extend({
        renderHTML({
          HTMLAttributes: e
        }) {
          const t = dde(typeof e.href == "string" ? e.href : void 0),
            n = t !== void 0 && this.options.richLinkPresentationProvider.resolve(t) !== void 0;
          return ["a", Y7s(this.options, e, n), 0];
        },
        addMarkView() {
          const e = this.options;
          return ({
            HTMLAttributes: t,
            view: n
          }) => {
            const i = n.dom.ownerDocument,
              r = i.createElement("a"),
              s = dde(typeof t.href == "string" ? t.href : void 0),
              o = s === void 0 ? void 0 : e.richLinkPresentationProvider.resolve(s),
              a = s === void 0 ? r : i.createElement("span"),
              c = s ? E3v(r, a, i) : void 0,
              l = a !== r,
              u = p => {
                if (p.key !== "Enter" || p.repeat) return;
                p.preventDefault(), p.stopPropagation();
                const g = dde(r.getAttribute("href") ?? "");
                if (g !== void 0) {
                  if (e.onLinkClick) {
                    e.onLinkClick(g);
                    return;
                  }
                  e.onCitationClick && r.classList.contains("ui-citation-link") && e.onCitationClick(g);
                }
              };
            for (const [p, g] of Object.entries(Y7s(e, t, o !== void 0))) g != null && r.setAttribute(p, String(g));
            l && (r.appendChild(a), c?.(o));
            const h = s ? e.richLinkPresentationProvider.subscribe?.(s, () => {
              const p = e.richLinkPresentationProvider.resolve(s);
              c?.(p);
            }) ?? (() => {}) : () => {};
            return r.addEventListener("keydown", u), {
              dom: r,
              contentDOM: a,
              ignoreMutation: p => p.type === "attributes" && (p.target === r || p.target === a) || l && p.target !== a && !a.contains(p.target),
              destroy: () => {
                h(), r.removeEventListener("keydown", u);
              }
            };
          };
        }
      });
    }
  });
function cxu(e) {
  return "button" in e && "clientX" in e && "clientY" in e;
}
function x3v(e) {
  return "key" in e;
}
function uUi(e) {
  if (!e || typeof e != "object" || !("nodeType" in e)) return;
  const t = e;
  return t.nodeType === Node.ELEMENT_NODE ? t : t.parentElement ?? void 0;
}
function A3v(e) {
  const t = e.getBoundingClientRect();
  return {
    x: t.left,
    y: t.bottom
  };
}
function lxu(e, t) {
  const n = dde(e);
  return n ? {
    href: n,
    anchor: t
  } : void 0;
}
function uxu({
  onLinkContextMenu: e,
  getHref: t,
  getLinkElement: n
}) {
  let i;
  const r = s => {
    if (s) return n ? n(s) : s;
  };
  return {
    mousedown(s, o) {
      if (!cxu(o)) return !1;
      const a = o.button === 0 && o.ctrlKey && uX();
      if (o.button !== 2 && !a) return i = void 0, !1;
      const c = r(uUi(o.target));
      return !c || !e || !dde(t(c)) ? !1 : (i = {
        doc: s.state.doc,
        linkElement: c,
        selection: s.state.selection
      }, o.preventDefault(), !0);
    },
    contextmenu(s, o) {
      if (!cxu(o)) return !1;
      const a = r(uUi(o.target)),
        c = a ? t(a) : void 0,
        l = c !== void 0 ? lxu(c, {
          x: o.clientX,
          y: o.clientY
        }) : void 0;
      if (!e) return i = void 0, !1;
      if (!l) return i = void 0, c !== void 0 ? (o.preventDefault(), o.stopPropagation(), !0) : !1;
      const u = i;
      return i = void 0, u?.doc === s.state.doc && u.linkElement === a && s.dispatch(s.state.tr.setSelection(u.selection)), o.preventDefault(), o.stopPropagation(), e(l), !0;
    },
    keydown(s, o) {
      if (!x3v(o) || o.repeat) return !1;
      const a = o.key === "ContextMenu",
        c = o.key === "F10" && o.shiftKey;
      if (!a && !c || !e) return !1;
      const l = r(uUi(o.target)),
        u = l ? t(l) : void 0;
      if (!l || u === void 0) return !1;
      o.preventDefault(), o.stopPropagation();
      const h = lxu(u, A3v(l));
      return h && e(h), !0;
    }
  };
}
var dxu = W({
  "link-context-menu.js"() {
    "use strict";

    I(), ODe(), Bbt();
  }
});
function hxu(e, t) {
  const n = [],
    {
      onlyFilePaths: i = !0,
      shouldLinkify: r,
      onLinkClick: s
    } = t;
  return e.descendants((o, a) => {
    if (o.isText && o.marks.some(c => c.type.name === "code")) {
      const c = o.text || "";
      UMn.lastIndex = 0;
      let l = UMn.exec(c);
      for (; l !== null;) {
        const [u, h, p] = l,
          g = a + l.index;
        let f = !0;
        if (r ? f = r(p, h) : i && (f = tHt(p)), !f) {
          l = UMn.exec(c);
          continue;
        }
        const v = {
          start: g,
          end: g + u.length,
          linkText: h,
          href: p,
          openBracketStart: g,
          openBracketEnd: g + 1,
          textStart: g + 1,
          textEnd: g + 1 + h.length,
          closeBracketStart: g + 1 + h.length,
          closeBracketEnd: g + 1 + h.length + 2,
          closeParenStart: g + u.length - 1,
          closeParenEnd: g + u.length
        };
        n.push(rT.inline(v.openBracketStart, v.openBracketEnd, {
          class: Z7s.className
        })), n.push(rT.inline(v.textStart, v.textEnd, {
          class: pxu.className,
          "data-href": p,
          title: p
        })), n.push(rT.inline(v.closeBracketStart, v.closeParenEnd, {
          class: Z7s.className
        })), l = UMn.exec(c);
      }
    }
    return !0;
  }), wx.create(e, n);
}
var Z7s,
  pxu,
  UMn,
  mxu,
  R3v = W({
    "InlineCodeLinkPlugin.js"() {
      "use strict";

      I(), Ac(), D_(), v1(), Pee(), lUi(), yh(), JV(), fk(), Z7s = Pn(_3v()), pxu = qr({
        rootClass: "ui-inline-code-link-text",
        stylexStyles: b3v()
      }), UMn = /(?<!\\)\[([^\]]+)\]\(((?:[^()]|\([^)]*\))+)\)/g, mxu = SS.create({
        name: "inlineCodeLink",
        addOptions() {
          return {
            onlyFilePaths: !0,
            shouldLinkify: void 0,
            onLinkClick: void 0
          };
        },
        addProseMirrorPlugins() {
          const e = this.options;
          return [new Db({
            key: new Xy("inlineCodeLink"),
            state: {
              init(t, {
                doc: n
              }) {
                return hxu(n, e);
              },
              apply(t, n) {
                return t.docChanged ? hxu(t.doc, e) : n;
              }
            },
            props: {
              decorations(t) {
                return this.getState(t);
              },
              handleClick(t, n, i) {
                const r = i.target;
                if (r.classList.contains("ui-inline-code-link-text")) {
                  const s = r.getAttribute("data-href");
                  if (s && e.onLinkClick) return i.preventDefault(), i.stopPropagation(), e.onLinkClick(s), !0;
                }
                return !1;
              }
            }
          })];
        }
      });
    }
  });
function M3v(e) {
  const t = e.createElement("span"),
    n = Pn(p3v());
  return t.className = n.className ?? "", Object.assign(t.style, n.style), t;
}
function D3v(e, t, n) {
  const i = t.createElement("span"),
    r = Pn(m3v());
  i.className = r.className ?? "", Object.assign(i.style, r.style);
  const s = e.replace(/^file:\/\//, ""),
    o = /[/\\]$/.test(s);
  let a = o ? "folder" : "file",
    c = "outline",
    l;
  if (!o) {
    const p = eEn({
      filenameOrExt: s,
      preferred: n
    });
    p.variant !== "seti" ? (a = p.iconName, c = p.style, l = p.color) : l = gIs(s).semanticColor;
  }
  const u = t.createElement("i"),
    h = qr({
      rootClass: "ui-icon",
      stylexStyles: sfs(12, void 0, void 0),
      className: "cursor-icon"
    });
  return u.className = h.className, Object.assign(u.style, h.style), u.style.fontSize = `${12 / 14}em`, u.style.setProperty("--icon-size", "1em"), u.style.setProperty("--cursor-icon-content", `"${Aee(a, c)}"`), l !== void 0 && (u.style.color = tEn(l)), u.dataset.iconName = a, u.setAttribute("aria-hidden", "true"), i.appendChild(u), i;
}
function P3v(e, t) {
  const n = M3v(t);
  if (e.includes("folder-icon")) {
    const r = t.createElement("span"),
      s = qr({
        rootClass: "ui-citation-link-codicon",
        stylexStyles: g3v(),
        className: rPs("folder")
      });
    r.className = s.className, Object.assign(r.style, s.style), n.appendChild(r);
  } else {
    const r = t.createElement("span"),
      s = qr({
        rootClass: "ui-citation-link-show-file-icons",
        stylexStyles: f3v(),
        className: "show-file-icons"
      });
    r.className = s.className, Object.assign(r.style, s.style);
    const o = t.createElement("span"),
      a = qr({
        rootClass: "ui-citation-link-monaco-icon-label",
        stylexStyles: v3v(),
        className: ["monaco-icon-label", ...e].join(" ")
      });
    o.className = a.className, Object.assign(o.style, a.style), r.appendChild(o), n.appendChild(r);
  }
  return n;
}
function L3v(e) {
  return e === "/" || e === "\\";
}
function N3v(e) {
  return e.createElement("wbr");
}