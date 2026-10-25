function VEi(e) {
  return e.preventBaseUIHandler = () => {
    e.baseUIHandlerPrevented = !0;
  }, e;
}
function Cdl(e, t) {
  return t ? e ? t + " " + e : t : e;
}
function Tdl(e) {
  return e != null && typeof e == "object" && "nativeEvent" in e;
}
var qEi,
  Ase = W({
    "mergeProps.js"() {
      I(), fdl(), qEi = {};
    }
  });
import * as iCn from "./react-runtime/react/esm-index-production.js";
import { createElement as Edl } from "./react-runtime/react/esm-index-production.js";
function pp(e, t, n = {}) {
  let i = t.render;
  n.enabled !== !1 && (i = tef(i));
  const r = JJg(t, n, i);
  if (n.enabled === !1) return null;
  const s = n.state ?? BE;
  return nef(e, i, r, s);
}
function JJg(e, t, n) {
  const {
      className: i,
      style: r
    } = e,
    {
      state: s = BE,
      ref: o,
      props: a,
      stateAttributesMapping: c,
      enabled: l = !0
    } = t,
    u = l ? zJg(i, s) : void 0,
    h = l ? bdl(r, s) : void 0,
    p = l ? VJg(s, c) : BE,
    g = l && a ? eef(a) : void 0,
    f = l ? Zgs(p, g) ?? {} : BE;
  return typeof document < "u" && (l ? Array.isArray(o) ? f.ref = UJg([f.ref, gdl(n), ...o]) : f.ref = xse(f.ref, gdl(n), o) : xse(null, null)), l ? (u !== void 0 && (f.className = Cdl(f.className, u)), h !== void 0 && (f.style = Zgs(f.style, h)), f) : BE;
}
function eef(e) {
  return Array.isArray(e) ? YJg(e) : QU(void 0, e);
}
function tef(e) {
  if (e?.$$typeof !== Idl) return e;
  const t = iCn.Children.toArray(e)[0];
  return iCn.isValidElement(t) ? t : e;
}
function nef(e, t, n, i) {
  if (t) {
    if (typeof t == "function") return process.env.NODE_ENV !== "production" && ief(t), t(n, i);
    const r = QU(n, t.props);
    if (r.ref = n.ref, process.env.NODE_ENV !== "production" && !iCn.isValidElement(t)) throw new Error(["Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.", "A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.", "https://base-ui.com/r/invalid-render-prop"].join(`
`));
    return iCn.cloneElement(t, r);
  }
  if (e && typeof e == "string") return ref(e, n);
  throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: Render element or function are not defined." : G_(8));
}
function ief(e) {
  const t = e.name;
  t.length !== 0 && xdl.test(t) && Adl.test(t) && n6t(`The \`render\` prop received a function named \`${t}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
}
function ref(e, t) {
  return e === "button" ? Edl("button", {
    type: "button",
    ...t,
    key: t.key
  }) : e === "img" ? Edl("img", {
    alt: "",
    ...t,
    key: t.key
  }) : iCn.createElement(e, t);
}
var Idl,
  xdl,
  Adl,
  mp = W({
    "useRenderElement.js"() {
      I(), Ey(), Hve(), jJg(), fdl(), tCn(), e0(), qJg(), KJg(), ydl(), Ase(), Idl = Symbol.for("react.lazy"), xdl = /^[A-Z][A-Za-z0-9$]*$/, Adl = /[a-z]/;
    }
  });
function i6t(e) {
  return pp(e.defaultTagName ?? "div", e, e);
}