function sxw(t) {
  const e = QO.createElement("style");
  return e.textContent = `
.widget__actor {
  position: fixed;
  z-index: var(--z-index);
  margin: var(--page-margin);
  inset: var(--actor-inset);

  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;

  font-family: inherit;
  font-size: var(--font-size);
  font-weight: 600;
  line-height: 1.14em;
  text-decoration: none;

  background: var(--actor-background, var(--background));
  border-radius: var(--actor-border-radius, 1.7em/50%);
  border: var(--actor-border, var(--border));
  box-shadow: var(--actor-box-shadow, var(--box-shadow));
  color: var(--actor-color, var(--foreground));
  fill: var(--actor-color, var(--foreground));
  cursor: pointer;
  opacity: 1;
  transition: transform 0.2s ease-in-out;
  transform: translate(0, 0) scale(1);
}
.widget__actor[aria-hidden="true"] {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transform: translate(0, 16px) scale(0.98);
}

.widget__actor:hover {
  background: var(--actor-hover-background, var(--background));
  filter: var(--interactive-filter);
}

.widget__actor svg {
  width: 1.14em;
  height: 1.14em;
}

@media (max-width: 600px) {
  .widget__actor span {
    display: none;
  }
}
`, t && e.setAttribute("nonce", t), e;
}
function rEe(t, e) {
  return Object.entries(e).forEach(([n, i]) => {
    t.setAttributeNS(null, n, i);
  }), t;
}
function oxw() {
  const t = a => LDe.document.createElementNS(cwv, a),
    e = rEe(t("svg"), {
      width: `${jJt}`,
      height: `${jJt}`,
      viewBox: `0 0 ${jJt} ${jJt}`,
      fill: "var(--actor-color, var(--foreground))"
    }),
    n = rEe(t("g"), {
      clipPath: "url(#clip0_57_80)"
    }),
    i = rEe(t("path"), {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M15.6622 15H12.3997C12.2129 14.9959 12.031 14.9396 11.8747 14.8375L8.04965 12.2H7.49956V19.1C7.4875 19.3348 7.3888 19.5568 7.22256 19.723C7.05632 19.8892 6.83435 19.9879 6.59956 20H2.04956C1.80193 19.9968 1.56535 19.8969 1.39023 19.7218C1.21511 19.5467 1.1153 19.3101 1.11206 19.0625V12.2H0.949652C0.824431 12.2017 0.700142 12.1783 0.584123 12.1311C0.468104 12.084 0.362708 12.014 0.274155 11.9255C0.185602 11.8369 0.115689 11.7315 0.0685419 11.6155C0.0213952 11.4995 -0.00202913 11.3752 -0.00034808 11.25V3.75C-0.00900498 3.62067 0.0092504 3.49095 0.0532651 3.36904C0.0972798 3.24712 0.166097 3.13566 0.255372 3.04168C0.344646 2.94771 0.452437 2.87327 0.571937 2.82307C0.691437 2.77286 0.82005 2.74798 0.949652 2.75H8.04965L11.8747 0.1625C12.031 0.0603649 12.2129 0.00407221 12.3997 0H15.6622C15.9098 0.00323746 16.1464 0.103049 16.3215 0.278167C16.4966 0.453286 16.5964 0.689866 16.5997 0.9375V3.25269C17.3969 3.42959 18.1345 3.83026 18.7211 4.41679C19.5322 5.22788 19.9878 6.32796 19.9878 7.47502C19.9878 8.62209 19.5322 9.72217 18.7211 10.5333C18.1345 11.1198 17.3969 11.5205 16.5997 11.6974V14.0125C16.6047 14.1393 16.5842 14.2659 16.5395 14.3847C16.4948 14.5035 16.4268 14.6121 16.3394 14.7042C16.252 14.7962 16.147 14.8698 16.0307 14.9206C15.9144 14.9714 15.7891 14.9984 15.6622 15ZM1.89695 10.325H1.88715V4.625H8.33715C8.52423 4.62301 8.70666 4.56654 8.86215 4.4625L12.6872 1.875H14.7247V13.125H12.6872L8.86215 10.4875C8.70666 10.3835 8.52423 10.327 8.33715 10.325H2.20217C2.15205 10.3167 2.10102 10.3125 2.04956 10.3125C1.9981 10.3125 1.94708 10.3167 1.89695 10.325ZM2.98706 12.2V18.1625H5.66206V12.2H2.98706ZM16.5997 9.93612V5.01393C16.6536 5.02355 16.7072 5.03495 16.7605 5.04814C17.1202 5.13709 17.4556 5.30487 17.7425 5.53934C18.0293 5.77381 18.2605 6.06912 18.4192 6.40389C18.578 6.73866 18.6603 7.10452 18.6603 7.47502C18.6603 7.84552 18.578 8.21139 18.4192 8.54616C18.2605 8.88093 18.0293 9.17624 17.7425 9.41071C17.4556 9.64518 17.1202 9.81296 16.7605 9.90191C16.7072 9.91509 16.6536 9.9265 16.5997 9.93612Z"
    });
  e.appendChild(n).appendChild(i);
  const r = t("defs"),
    s = rEe(t("clipPath"), {
      id: "clip0_57_80"
    }),
    o = rEe(t("rect"), {
      width: `${jJt}`,
      height: `${jJt}`,
      fill: "white"
    });
  return s.appendChild(o), r.appendChild(s), e.appendChild(r).appendChild(s).appendChild(o), e;
}
function axw({
  triggerLabel: t,
  triggerAriaLabel: e,
  shadow: n,
  styleNonce: i
}) {
  const r = QO.createElement("button");
  if (r.type = "button", r.className = "widget__actor", r.ariaHidden = "false", r.ariaLabel = e || t || WZl, r.appendChild(oxw()), t) {
    const o = QO.createElement("span");
    o.appendChild(QO.createTextNode(t)), r.appendChild(o);
  }
  const s = sxw(i);
  return {
    el: r,
    appendToDom() {
      n.appendChild(s), n.appendChild(r);
    },
    removeFromDom() {
      r.remove(), s.remove();
    },
    show() {
      r.ariaHidden = "false";
    },
    hide() {
      r.ariaHidden = "true";
    }
  };
}
function P0v(t) {
  return `
  --foreground: ${t.foreground};
  --background: ${t.background};
  --accent-foreground: ${t.accentForeground};
  --accent-background: ${t.accentBackground};
  --success-color: ${t.successColor};
  --error-color: ${t.errorColor};
  --border: ${t.border};
  --box-shadow: ${t.boxShadow};
  --outline: ${t.outline};
  --interactive-filter: ${t.interactiveFilter};
  `;
}
function lxw({
  colorScheme: t,
  themeDark: e,
  themeLight: n,
  styleNonce: i
}) {
  const r = QO.createElement("style");
  return r.textContent = `
:host {
  --font-family: system-ui, 'Helvetica Neue', Arial, sans-serif;
  --font-size: 14px;
  --z-index: 100000;

  --page-margin: 16px;
  --inset: auto 0 0 auto;
  --actor-inset: var(--inset);

  font-family: var(--font-family);
  font-size: var(--font-size);

  ${t !== "system" ? "color-scheme: only light;" : ""}

  ${P0v(t === "dark" ? {
    ...zZl,
    ...e
  } : {
    ...uwv,
    ...n
  })}
}

${t === "system" ? `
@media (prefers-color-scheme: dark) {
  :host {
    ${P0v({
    ...zZl,
    ...e
  })}
  }
}` : ""}
}
`, i && r.setAttribute("nonce", i), r;
}
function cxw() {
  return lh()?.getIntegrationByName("Feedback");
}
function NRt(t, e) {
  for (var n in e) t[n] = e[n];
  return t;
}
function M0v(t) {
  var e = t.parentNode;
  e && e.removeChild(t);
}
function bI(t, e, n) {
  var i,
    r,
    s,
    o = {};
  for (s in e) s == "key" ? i = e[s] : s == "ref" ? r = e[s] : o[s] = e[s];
  if (arguments.length > 2 && (o.children = arguments.length > 3 ? q2s.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null) for (s in t.defaultProps) o[s] === void 0 && (o[s] = t.defaultProps[s]);
  return j2s(t, o, i, r, null);
}
function j2s(t, e, n, i, r) {
  var s = {
    type: t,
    props: e,
    key: n,
    ref: i,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __d: void 0,
    __c: null,
    constructor: void 0,
    __v: r ?? ++dwv,
    __i: -1,
    __u: 0
  };
  return r == null && _5.vnode != null && _5.vnode(s), s;
}
function n4i(t) {
  return t.children;
}
function $2s(t, e) {
  this.props = t, this.context = e;
}
function VOn(t, e) {
  if (e == null) return t.__ ? VOn(t.__, t.__i + 1) : null;
  for (var n; e < t.__k.length; e++) if ((n = t.__k[e]) != null && n.__e != null) return n.__e;
  return typeof t.type == "function" ? VOn(t) : null;
}
function uxw(t, e, n) {
  var i,
    r = t.__v,
    s = r.__e,
    o = t.__P;
  if (o) return (i = NRt({}, r)).__v = r.__v + 1, _5.vnode && _5.vnode(i), DZl(o, i, r, t.__n, o.ownerSVGElement !== void 0, 32 & r.__u ? [s] : null, e, s ?? VOn(r), !!(32 & r.__u), n), i.__.__k[i.__i] = i, i.__d = void 0, i.__e != s && D0v(i), i;
}
function D0v(t) {
  var e, n;
  if ((t = t.__) != null && t.__c != null) {
    for (t.__e = t.__c.base = null, e = 0; e < t.__k.length; e++) if ((n = t.__k[e]) != null && n.__e != null) {
      t.__e = t.__c.base = n.__e;
      break;
    }
    return D0v(t);
  }
}
function N0v(t) {
  (!t.__d && (t.__d = !0) && $Jt.push(t) && !H2s.__r++ || hwv !== _5.debounceRendering) && ((hwv = _5.debounceRendering) || pwv)(H2s);
}
function H2s() {
  var t,
    e,
    n,
    i = [],
    r = [];
  for ($Jt.sort(KZl); t = $Jt.shift();) t.__d && (n = $Jt.length, e = uxw(t, i, r) || e, n === 0 || $Jt.length > n ? (NZl(i, e, r), r.length = i.length = 0, e = void 0, $Jt.sort(KZl)) : e && _5.__c && _5.__c(e, z2s));
  e && NZl(i, e, r), H2s.__r = 0;
}
function L0v(t, e, n, i, r, s, o, a, l, c, u) {
  var d,
    h,
    p,
    f,
    g,
    _ = i && i.__k || z2s,
    b = e.length;
  for (n.__d = l, dxw(n, e, _), l = n.__d, d = 0; d < b; d++) (p = n.__k[d]) != null && typeof p != "boolean" && typeof p != "function" && (h = p.__i === -1 ? XOn : _[p.__i] || XOn, p.__i = d, DZl(t, p, h, r, s, o, a, l, c, u), f = p.__e, p.ref && h.ref != p.ref && (h.ref && LZl(h.ref, null, p), u.push(p.ref, p.__c || f, p)), g == null && f != null && (g = f), 65536 & p.__u || h.__k === p.__k ? l = O0v(p, l, t) : typeof p.type == "function" && p.__d !== void 0 ? l = p.__d : f && (l = f.nextSibling), p.__d = void 0, p.__u &= -196609);
  n.__d = l, n.__e = g;
}
function dxw(t, e, n) {
  var i,
    r,
    s,
    o,
    a,
    l = e.length,
    c = n.length,
    u = c,
    d = 0;
  for (t.__k = [], i = 0; i < l; i++) (r = t.__k[i] = (r = e[i]) == null || typeof r == "boolean" || typeof r == "function" ? null : typeof r == "string" || typeof r == "number" || typeof r == "bigint" || r.constructor == String ? j2s(null, r, null, null, r) : V2s(r) ? j2s(n4i, {
    children: r
  }, null, null, null) : r.constructor === void 0 && r.__b > 0 ? j2s(r.type, r.props, r.key, r.ref ? r.ref : null, r.__v) : r) != null ? (r.__ = t, r.__b = t.__b + 1, a = hxw(r, n, o = i + d, u), r.__i = a, s = null, a !== -1 && (u--, (s = n[a]) && (s.__u |= 131072)), s == null || s.__v === null ? (a == -1 && d--, typeof r.type != "function" && (r.__u |= 65536)) : a !== o && (a === o + 1 ? d++ : a > o ? u > l - o ? d += a - o : d-- : d = a < o && a == o - 1 ? a - o : 0, a !== i + d && (r.__u |= 65536))) : (s = n[i]) && s.key == null && s.__e && (s.__e == t.__d && (t.__d = VOn(s)), OZl(s, s, !1), n[i] = null, u--);
  if (u) for (i = 0; i < c; i++) (s = n[i]) != null && (131072 & s.__u) == 0 && (s.__e == t.__d && (t.__d = VOn(s)), OZl(s, s));
}
function O0v(t, e, n) {
  var i, r;
  if (typeof t.type == "function") {
    for (i = t.__k, r = 0; i && r < i.length; r++) i[r] && (i[r].__ = t, e = O0v(i[r], e, n));
    return e;
  }
  t.__e != e && (n.insertBefore(t.__e, e || null), e = t.__e);
  do e = e && e.nextSibling; while (e != null && e.nodeType === 8);
  return e;
}
function hxw(t, e, n, i) {
  var r = t.key,
    s = t.type,
    o = n - 1,
    a = n + 1,
    l = e[n];
  if (l === null || l && r == l.key && s === l.type) return n;
  if (i > (l != null && (131072 & l.__u) == 0 ? 1 : 0)) for (; o >= 0 || a < e.length;) {
    if (o >= 0) {
      if ((l = e[o]) && (131072 & l.__u) == 0 && r == l.key && s === l.type) return o;
      o--;
    }
    if (a < e.length) {
      if ((l = e[a]) && (131072 & l.__u) == 0 && r == l.key && s === l.type) return a;
      a++;
    }
  }
  return -1;
}
function F0v(t, e, n) {
  e[0] === "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || mwv.test(e) ? n : n + "px";
}
function W2s(t, e, n, i, r) {
  var s;
  e: if (e === "style") {
    if (typeof n == "string") t.style.cssText = n;else {
      if (typeof i == "string" && (t.style.cssText = i = ""), i) for (e in i) n && e in n || F0v(t.style, e, "");
      if (n) for (e in n) i && n[e] === i[e] || F0v(t.style, e, n[e]);
    }
  } else if (e[0] === "o" && e[1] === "n") s = e !== (e = e.replace(/(PointerCapture)$|Capture$/i, "$1")), e = e.toLowerCase() in t ? e.toLowerCase().slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + s] = n, n ? i ? n.u = i.u : (n.u = Date.now(), t.addEventListener(e, s ? U0v : B0v, s)) : t.removeEventListener(e, s ? U0v : B0v, s);else {
    if (r) e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");else if (e !== "width" && e !== "height" && e !== "href" && e !== "list" && e !== "form" && e !== "tabIndex" && e !== "download" && e !== "rowSpan" && e !== "colSpan" && e !== "role" && e in t) try {
      t[e] = n ?? "";
      break e;
    } catch {}
    typeof n == "function" || (n == null || n === !1 && e[4] !== "-" ? t.removeAttribute(e) : t.setAttribute(e, n));
  }
}
function B0v(t) {
  if (this.l) {
    var e = this.l[t.type + !1];
    if (t.t) {
      if (t.t <= e.u) return;
    } else t.t = Date.now();
    return e(_5.event ? _5.event(t) : t);
  }
}
function U0v(t) {
  if (this.l) return this.l[t.type + !0](_5.event ? _5.event(t) : t);
}
function DZl(t, e, n, i, r, s, o, a, l, c) {
  var u,
    d,
    h,
    p,
    f,
    g,
    _,
    b,
    y,
    S,
    k,
    w,
    T,
    I,
    A,
    P = e.type;
  if (e.constructor !== void 0) return null;
  128 & n.__u && (l = !!(32 & n.__u), s = [a = e.__e = n.__e]), (u = _5.__b) && u(e);
  e: if (typeof P == "function") try {
    if (b = e.props, y = (u = P.contextType) && i[u.__c], S = u ? y ? y.props.value : u.__ : i, n.__c ? _ = (d = e.__c = n.__c).__ = d.__E : ("prototype" in P && P.prototype.render ? e.__c = d = new P(b, S) : (e.__c = d = new $2s(b, S), d.constructor = P, d.render = mxw), y && y.sub(d), d.props = b, d.state || (d.state = {}), d.context = S, d.__n = i, h = d.__d = !0, d.__h = [], d._sb = []), d.__s == null && (d.__s = d.state), P.getDerivedStateFromProps != null && (d.__s == d.state && (d.__s = NRt({}, d.__s)), NRt(d.__s, P.getDerivedStateFromProps(b, d.__s))), p = d.props, f = d.state, d.__v = e, h) P.getDerivedStateFromProps == null && d.componentWillMount != null && d.componentWillMount(), d.componentDidMount != null && d.__h.push(d.componentDidMount);else {
      if (P.getDerivedStateFromProps == null && b !== p && d.componentWillReceiveProps != null && d.componentWillReceiveProps(b, S), !d.__e && (d.shouldComponentUpdate != null && d.shouldComponentUpdate(b, d.__s, S) === !1 || e.__v === n.__v)) {
        for (e.__v !== n.__v && (d.props = b, d.state = d.__s, d.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.forEach(function (M) {
          M && (M.__ = e);
        }), k = 0; k < d._sb.length; k++) d.__h.push(d._sb[k]);
        d._sb = [], d.__h.length && o.push(d);
        break e;
      }
      d.componentWillUpdate != null && d.componentWillUpdate(b, d.__s, S), d.componentDidUpdate != null && d.__h.push(function () {
        d.componentDidUpdate(p, f, g);
      });
    }
    if (d.context = S, d.props = b, d.__P = t, d.__e = !1, w = _5.__r, T = 0, "prototype" in P && P.prototype.render) {
      for (d.state = d.__s, d.__d = !1, w && w(e), u = d.render(d.props, d.state, d.context), I = 0; I < d._sb.length; I++) d.__h.push(d._sb[I]);
      d._sb = [];
    } else do d.__d = !1, w && w(e), u = d.render(d.props, d.state, d.context), d.state = d.__s; while (d.__d && ++T < 25);
    d.state = d.__s, d.getChildContext != null && (i = NRt(NRt({}, i), d.getChildContext())), h || d.getSnapshotBeforeUpdate == null || (g = d.getSnapshotBeforeUpdate(p, f)), L0v(t, V2s(A = u != null && u.type === n4i && u.key == null ? u.props.children : u) ? A : [A], e, n, i, r, s, o, a, l, c), d.base = e.__e, e.__u &= -161, d.__h.length && o.push(d), _ && (d.__E = d.__ = null);
  } catch (M) {
    e.__v = null, l || s != null ? (e.__e = a, e.__u |= l ? 160 : 32, s[s.indexOf(a)] = null) : (e.__e = n.__e, e.__k = n.__k), _5.__e(M, e, n);
  } else s == null && e.__v === n.__v ? (e.__k = n.__k, e.__e = n.__e) : e.__e = pxw(n.__e, e, n, i, r, s, o, l, c);
  (u = _5.diffed) && u(e);
}
function NZl(t, e, n) {
  for (var i = 0; i < n.length; i++) LZl(n[i], n[++i], n[++i]);
  _5.__c && _5.__c(e, t), t.some(function (r) {
    try {
      t = r.__h, r.__h = [], t.some(function (s) {
        s.call(r);
      });
    } catch (s) {
      _5.__e(s, r.__v);
    }
  });
}
function pxw(t, e, n, i, r, s, o, a, l) {
  var c,
    u,
    d,
    h,
    p,
    f,
    g,
    _ = n.props,
    b = e.props,
    y = e.type;
  if (y === "svg" && (r = !0), s != null) {
    for (c = 0; c < s.length; c++) if ((p = s[c]) && "setAttribute" in p == !!y && (y ? p.localName === y : p.nodeType === 3)) {
      t = p, s[c] = null;
      break;
    }
  }
  if (t == null) {
    if (y === null) return document.createTextNode(b);
    t = r ? document.createElementNS("http://www.w3.org/2000/svg", y) : document.createElement(y, b.is && b), s = null, a = !1;
  }
  if (y === null) _ === b || a && t.data === b || (t.data = b);else {
    if (s = s && q2s.call(t.childNodes), _ = n.props || XOn, !a && s != null) for (_ = {}, c = 0; c < t.attributes.length; c++) _[(p = t.attributes[c]).name] = p.value;
    for (c in _) p = _[c], c == "children" || (c == "dangerouslySetInnerHTML" ? d = p : c === "key" || c in b || W2s(t, c, null, p, r));
    for (c in b) p = b[c], c == "children" ? h = p : c == "dangerouslySetInnerHTML" ? u = p : c == "value" ? f = p : c == "checked" ? g = p : c === "key" || a && typeof p != "function" || _[c] === p || W2s(t, c, p, _[c], r);
    if (u) a || d && (u.__html === d.__html || u.__html === t.innerHTML) || (t.innerHTML = u.__html), e.__k = [];else if (d && (t.innerHTML = ""), L0v(t, V2s(h) ? h : [h], e, n, i, r && y !== "foreignObject", s, o, s ? s[0] : n.__k && VOn(n, 0), a, l), s != null) for (c = s.length; c--;) s[c] != null && M0v(s[c]);
    a || (c = "value", f !== void 0 && (f !== t[c] || y === "progress" && !f || y === "option" && f !== _[c]) && W2s(t, c, f, _[c], !1), c = "checked", g !== void 0 && g !== t[c] && W2s(t, c, g, _[c], !1));
  }
  return t;
}
function LZl(t, e, n) {
  try {
    typeof t == "function" ? t(e) : t.current = e;
  } catch (i) {
    _5.__e(i, n);
  }
}
function OZl(t, e, n) {
  var i, r;
  if (_5.unmount && _5.unmount(t), (i = t.ref) && (i.current && i.current !== t.__e || LZl(i, null, e)), (i = t.__c) != null) {
    if (i.componentWillUnmount) try {
      i.componentWillUnmount();
    } catch (s) {
      _5.__e(s, e);
    }
    i.base = i.__P = null, t.__c = void 0;
  }
  if (i = t.__k) for (r = 0; r < i.length; r++) i[r] && OZl(i[r], e, n || typeof t.type != "function");
  n || t.__e == null || M0v(t.__e), t.__ = t.__e = t.__d = void 0;
}
function mxw(t, e, n) {
  return this.constructor(t, n);
}
function fxw(t, e, n) {
  var i, r, s, o;
  _5.__ && _5.__(t, e), r = (i = !1) ? null : e.__k, s = [], o = [], DZl(e, t = e.__k = bI(n4i, null, [t]), r || XOn, XOn, e.ownerSVGElement !== void 0, r ? null : e.firstChild ? q2s.call(e.childNodes) : null, s, r ? r.__e : e.firstChild, i, o), t.__d = void 0, NZl(s, t, o);
}
function BJt(t, e) {
  g7.__h && g7.__h(b5, t, HJt || e), HJt = 0;
  var n = b5.__H || (b5.__H = {
    __: [],
    __h: []
  });
  return t >= n.__.length && n.__.push({
    __V: s4i
  }), n.__[t];
}
function UJt(t) {
  return HJt = 1, j0v(H0v, t);
}
function j0v(t, e, n) {
  var i = BJt(edt++, 2);
  if (i.t = t, !i.__c && (i.__ = [n ? n(e) : H0v(void 0, e), function (a) {
    var l = i.__N ? i.__N[0] : i.__[0],
      c = i.t(l, a);
    l !== c && (i.__N = [c, i.__[1]], i.__c.setState({}));
  }], i.__c = b5, !b5.u)) {
    var r = function (a, l, c) {
      if (!i.__c.__H) return !0;
      var u = i.__c.__H.__.filter(function (h) {
        return !!h.__c;
      });
      if (u.every(function (h) {
        return !h.__N;
      })) return !s || s.call(this, a, l, c);
      var d = !1;
      return u.forEach(function (h) {
        if (h.__N) {
          var p = h.__[0];
          h.__ = h.__N, h.__N = void 0, p !== h.__[0] && (d = !0);
        }
      }), !(!d && i.__c.props === a) && (!s || s.call(this, a, l, c));
    };
    b5.u = !0;
    var s = b5.shouldComponentUpdate,
      o = b5.componentWillUpdate;
    b5.componentWillUpdate = function (a, l, c) {
      if (this.__e) {
        var u = s;
        s = void 0, r(a, l, c), s = u;
      }
      o && o.call(this, a, l, c);
    }, b5.shouldComponentUpdate = r;
  }
  return i.__N || i.__;
}
function gxw(t, e) {
  var n = BJt(edt++, 3);
  !g7.__s && BZl(n.__H, e) && (n.__ = t, n.i = e, b5.__H.__h.push(n));
}
function $0v(t, e) {
  var n = BJt(edt++, 4);
  !g7.__s && BZl(n.__H, e) && (n.__ = t, n.i = e, b5.__h.push(n));
}
function vxw(t) {
  return HJt = 5, i4i(function () {
    return {
      current: t
    };
  }, []);
}
function _xw(t, e, n) {
  HJt = 6, $0v(function () {
    return typeof t == "function" ? (t(e()), function () {
      return t(null);
    }) : t ? (t.current = e(), function () {
      return t.current = null;
    }) : void 0;
  }, n == null ? n : n.concat(t));
}
function i4i(t, e) {
  var n = BJt(edt++, 7);
  return BZl(n.__H, e) ? (n.__V = t(), n.i = e, n.__h = t, n.__V) : n.__;
}
function KOn(t, e) {
  return HJt = 8, i4i(function () {
    return t;
  }, e);
}
function bxw(t) {
  var e = b5.context[t.__c],
    n = BJt(edt++, 9);
  return n.c = t, e ? (n.__ == null && (n.__ = !0, e.sub(b5)), e.props.value) : t.__;
}
function yxw(t, e) {
  g7.useDebugValue && g7.useDebugValue(e ? e(t) : t);
}
function Sxw(t) {
  var e = BJt(edt++, 10),
    n = UJt();
  return e.__ = t, b5.componentDidCatch || (b5.componentDidCatch = function (i, r) {
    e.__ && e.__(i, r), n[1](i);
  }), [n[0], function () {
    n[1](void 0);
  }];
}
function kxw() {
  var t = BJt(edt++, 11);
  if (!t.__) {
    for (var e = b5.__v; e !== null && !e.__m && e.__ !== null;) e = e.__;
    var n = e.__m || (e.__m = [0, 0]);
    t.__ = "P" + n[0] + "-" + n[1]++;
  }
  return t.__;
}
function wxw() {
  for (var t; t = XZl.shift();) if (t.__P && t.__H) try {
    t.__H.__h.forEach(G2s), t.__H.__h.forEach(FZl), t.__H.__h = [];
  } catch (e) {
    t.__H.__h = [], g7.__e(e, t.__v);
  }
}
function Cxw(t) {
  var e,
    n = function () {
      clearTimeout(i), iJl && cancelAnimationFrame(e), setTimeout(t);
    },
    i = setTimeout(n, 100);
  iJl && (e = requestAnimationFrame(n));
}
function G2s(t) {
  var e = b5,
    n = t.__c;
  typeof n == "function" && (t.__c = void 0, n()), b5 = e;
}
function FZl(t) {
  var e = b5;
  t.__c = t.__(), b5 = e;
}
function BZl(t, e) {
  return !t || t.length !== e.length || e.some(function (n, i) {
    return n !== t[i];
  });
}
function H0v(t, e) {
  return typeof e == "function" ? e(t) : e;
}
function Txw() {
  const t = i => QO.createElementNS(vwv, i),
    e = rEe(t("svg"), {
      width: "32",
      height: "30",
      viewBox: "0 0 72 66",
      fill: "inherit"
    }),
    n = rEe(t("path"), {
      transform: "translate(11, 11)",
      d: "M29,2.26a4.67,4.67,0,0,0-8,0L14.42,13.53A32.21,32.21,0,0,1,32.17,40.19H27.55A27.68,27.68,0,0,0,12.09,17.47L6,28a15.92,15.92,0,0,1,9.23,12.17H4.62A.76.76,0,0,1,4,39.06l2.94-5a10.74,10.74,0,0,0-3.36-1.9l-2.91,5a4.54,4.54,0,0,0,1.69,6.24A4.66,4.66,0,0,0,4.62,44H19.15a19.4,19.4,0,0,0-8-17.31l2.31-4A23.87,23.87,0,0,1,23.76,44H36.07a35.88,35.88,0,0,0-16.41-31.8l4.67-8a.77.77,0,0,1,1.05-.27c.53.29,20.29,34.77,20.66,35.17a.76.76,0,0,1-.68,1.13H40.6q.09,1.91,0,3.81h4.78A4.59,4.59,0,0,0,50,39.43a4.49,4.49,0,0,0-.62-2.28Z"
    });
  return e.appendChild(n), e;
}
function Exw({
  options: t
}) {
  const e = i4i(() => ({
    __html: Txw().outerHTML
  }), []);
  return bI("h2", {
    class: "dialog__header"
  }, bI("span", {
    class: "dialog__title"
  }, t.formTitle), t.showBranding ? bI("a", {
    class: "brand-link",
    target: "_blank",
    href: "https://sentry.io/welcome/",
    title: "Powered by Sentry",
    rel: "noopener noreferrer",
    dangerouslySetInnerHTML: e
  }) : null);
}
function Ixw(t, e) {
  const n = [];
  return e.isNameRequired && !t.name && n.push(e.nameLabel), e.isEmailRequired && !t.email && n.push(e.emailLabel), t.message || n.push(e.messageLabel), n;
}
function UZl(t, e) {
  const n = t.get(e);
  return typeof n == "string" ? n.trim() : "";
}
function xxw({
  options: t,
  defaultEmail: e,
  defaultName: n,
  onFormClose: i,
  onSubmit: r,
  onSubmitSuccess: s,
  onSubmitError: o,
  showEmail: a,
  showName: l,
  screenshotInput: c
}) {
  const {
      tags: u,
      addScreenshotButtonLabel: d,
      removeScreenshotButtonLabel: h,
      cancelButtonLabel: p,
      emailLabel: f,
      emailPlaceholder: g,
      isEmailRequired: _,
      isNameRequired: b,
      messageLabel: y,
      messagePlaceholder: S,
      nameLabel: k,
      namePlaceholder: w,
      submitButtonLabel: T,
      isRequiredLabel: I
    } = t,
    [A, P] = UJt(!1),
    [M, N] = UJt(null),
    [O, U] = UJt(!1),
    j = c?.input,
    [$, H] = UJt(null),
    W = KOn(G => {
      H(G), U(!1);
    }, []),
    z = KOn(G => {
      const Y = Ixw(G, {
        emailLabel: f,
        isEmailRequired: _,
        isNameRequired: b,
        messageLabel: y,
        nameLabel: k
      });
      return Y.length > 0 ? N(`Please enter in the following required fields: ${Y.join(", ")}`) : N(null), Y.length === 0;
    }, [f, _, b, y, k]),
    K = KOn(async G => {
      P(!0);
      try {
        if (G.preventDefault(), !(G.target instanceof HTMLFormElement)) return;
        const Y = new FormData(G.target),
          Q = await (c && O ? c.value() : void 0),
          X = {
            name: UZl(Y, "name"),
            email: UZl(Y, "email"),
            message: UZl(Y, "message"),
            attachments: Q ? [Q] : void 0
          };
        if (!z(X)) return;
        try {
          const ee = await r({
            name: X.name,
            email: X.email,
            message: X.message,
            source: owv,
            tags: u
          }, {
            attachments: X.attachments
          });
          s(X, ee);
        } catch (ee) {
          r4i && so.error(ee), N(ee), o(ee);
        }
      } finally {
        P(!1);
      }
    }, [c && O, s, o]);
  return bI("form", {
    class: "form",
    onSubmit: K
  }, j && O ? bI(j, {
    onError: W
  }) : null, bI("fieldset", {
    class: "form__right",
    "data-sentry-feedback": !0,
    disabled: A
  }, bI("div", {
    class: "form__top"
  }, M ? bI("div", {
    class: "form__error-container"
  }, M) : null, l ? bI("label", {
    for: "name",
    class: "form__label"
  }, bI(jZl, {
    label: k,
    isRequiredLabel: I,
    isRequired: b
  }), bI("input", {
    class: "form__input",
    defaultValue: n,
    id: "name",
    name: "name",
    placeholder: w,
    required: b,
    type: "text"
  })) : bI("input", {
    "aria-hidden": !0,
    value: n,
    name: "name",
    type: "hidden"
  }), a ? bI("label", {
    for: "email",
    class: "form__label"
  }, bI(jZl, {
    label: f,
    isRequiredLabel: I,
    isRequired: _
  }), bI("input", {
    class: "form__input",
    defaultValue: e,
    id: "email",
    name: "email",
    placeholder: g,
    required: _,
    type: "email"
  })) : bI("input", {
    "aria-hidden": !0,
    value: e,
    name: "email",
    type: "hidden"
  }), bI("label", {
    for: "message",
    class: "form__label"
  }, bI(jZl, {
    label: y,
    isRequiredLabel: I,
    isRequired: !0
  }), bI("textarea", {
    autoFocus: !0,
    class: "form__input form__input--textarea",
    id: "message",
    name: "message",
    placeholder: S,
    required: !0,
    rows: 5
  })), j ? bI("label", {
    for: "screenshot",
    class: "form__label"
  }, bI("button", {
    class: "btn btn--default",
    disabled: A,
    type: "button",
    onClick: () => {
      H(null), U(G => !G);
    }
  }, O ? h : d), $ ? bI("div", {
    class: "form__error-container"
  }, $.message) : null) : null), bI("div", {
    class: "btn-group"
  }, bI("button", {
    class: "btn btn--primary",
    disabled: A,
    type: "submit"
  }, T), bI("button", {
    class: "btn btn--default",
    disabled: A,
    type: "button",
    onClick: i
  }, p))));
}
function jZl({
  label: t,
  isRequired: e,
  isRequiredLabel: n
}) {
  return bI("span", {
    class: "form__label__text"
  }, t, e && bI("span", {
    class: "form__label__text--required"
  }, n));
}
function Axw() {
  const t = l => LDe.document.createElementNS(_wv, l),
    e = rEe(t("svg"), {
      width: `${o4i}`,
      height: `${rJl}`,
      viewBox: `0 0 ${o4i} ${rJl}`,
      fill: "inherit"
    }),
    n = rEe(t("g"), {
      clipPath: "url(#clip0_57_156)"
    }),
    i = rEe(t("path"), {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M3.55544 15.1518C4.87103 16.0308 6.41775 16.5 8 16.5C10.1217 16.5 12.1566 15.6571 13.6569 14.1569C15.1571 12.6566 16 10.6217 16 8.5C16 6.91775 15.5308 5.37103 14.6518 4.05544C13.7727 2.73985 12.5233 1.71447 11.0615 1.10897C9.59966 0.503466 7.99113 0.34504 6.43928 0.653721C4.88743 0.962403 3.46197 1.72433 2.34315 2.84315C1.22433 3.96197 0.462403 5.38743 0.153721 6.93928C-0.15496 8.49113 0.00346625 10.0997 0.608967 11.5615C1.21447 13.0233 2.23985 14.2727 3.55544 15.1518ZM4.40546 3.1204C5.46945 2.40946 6.72036 2.03 8 2.03C9.71595 2.03 11.3616 2.71166 12.575 3.92502C13.7883 5.13838 14.47 6.78405 14.47 8.5C14.47 9.77965 14.0905 11.0306 13.3796 12.0945C12.6687 13.1585 11.6582 13.9878 10.476 14.4775C9.29373 14.9672 7.99283 15.0953 6.73777 14.8457C5.48271 14.596 4.32987 13.9798 3.42502 13.075C2.52018 12.1701 1.90397 11.0173 1.65432 9.76224C1.40468 8.50718 1.5328 7.20628 2.0225 6.02404C2.5122 4.8418 3.34148 3.83133 4.40546 3.1204Z"
    }),
    r = rEe(t("path"), {
      d: "M6.68775 12.4297C6.78586 12.4745 6.89218 12.4984 7 12.5C7.11275 12.4955 7.22315 12.4664 7.32337 12.4145C7.4236 12.3627 7.51121 12.2894 7.58 12.2L12 5.63999C12.0848 5.47724 12.1071 5.28902 12.0625 5.11098C12.0178 4.93294 11.9095 4.77744 11.7579 4.67392C11.6064 4.57041 11.4221 4.52608 11.24 4.54931C11.0579 4.57254 10.8907 4.66173 10.77 4.79999L6.88 10.57L5.13 8.56999C5.06508 8.49566 4.98613 8.43488 4.89768 8.39111C4.80922 8.34735 4.713 8.32148 4.61453 8.31498C4.51605 8.30847 4.41727 8.32147 4.32382 8.35322C4.23038 8.38497 4.14413 8.43484 4.07 8.49999C3.92511 8.63217 3.83692 8.81523 3.82387 9.01092C3.81083 9.2066 3.87393 9.39976 4 9.54999L6.43 12.24C6.50187 12.3204 6.58964 12.385 6.68775 12.4297Z"
    });
  e.appendChild(n).append(r, i);
  const s = t("defs"),
    o = rEe(t("clipPath"), {
      id: "clip0_57_156"
    }),
    a = rEe(t("rect"), {
      width: `${o4i}`,
      height: `${o4i}`,
      fill: "white",
      transform: "translate(0 0.5)"
    });
  return o.appendChild(a), s.appendChild(o), e.appendChild(s).appendChild(o).appendChild(a), e;
}
function Rxw({
  open: t,
  onFormSubmitted: e,
  ...n
}) {
  const i = n.options,
    r = i4i(() => ({
      __html: Axw().outerHTML
    }), []),
    [s, o] = UJt(null),
    a = KOn(() => {
      s && (clearTimeout(s), o(null)), e();
    }, [s]),
    l = KOn((c, u) => {
      n.onSubmitSuccess(c, u), o(setTimeout(() => {
        e(), o(null);
      }, lwv));
    }, [e]);
  return bI(n4i, null, s ? bI("div", {
    class: "success__position",
    onClick: a
  }, bI("div", {
    class: "success__content"
  }, i.successMessageText, bI("span", {
    class: "success__icon",
    dangerouslySetInnerHTML: r
  }))) : bI("dialog", {
    class: "dialog",
    onClick: i.onFormClose,
    open: t
  }, bI("div", {
    class: "dialog__position"
  }, bI("div", {
    class: "dialog__content",
    onClick: c => {
      c.stopPropagation();
    }
  }, bI(Exw, {
    options: i
  }), bI(xxw, {
    ...n,
    onSubmitSuccess: l
  })))));
}
function Pxw(t) {
  const e = QO.createElement("style");
  return e.textContent = `
:host {
  --dialog-inset: var(--inset);
}

${bwv}
${ywv}
${Swv}
${kwv}
${wwv}
`, t && e.setAttribute("nonce", t), e;
}
function Mxw() {
  const t = qb().getUser(),
    e = sM().getUser(),
    n = Zge().getUser();
  return t && Object.keys(t).length ? t : e && Object.keys(e).length ? e : n;
}
function Dxw({
  h: t
}) {
  return function () {
    return t("svg", {
      "data-test-id": "icon-close",
      viewBox: "0 0 16 16",
      fill: "#2B2233",
      height: "25px",
      width: "25px"
    }, t("circle", {
      r: "7",
      cx: "8",
      cy: "8",
      fill: "white"
    }), t("path", {
      strokeWidth: "1.5",
      d: "M8,16a8,8,0,1,1,8-8A8,8,0,0,1,8,16ZM8,1.53A6.47,6.47,0,1,0,14.47,8,6.47,6.47,0,0,0,8,1.53Z"
    }), t("path", {
      strokeWidth: "1.5",
      d: "M5.34,11.41a.71.71,0,0,1-.53-.22.74.74,0,0,1,0-1.06l5.32-5.32a.75.75,0,0,1,1.06,1.06L5.87,11.19A.74.74,0,0,1,5.34,11.41Z"
    }), t("path", {
      strokeWidth: "1.5",
      d: "M10.66,11.41a.74.74,0,0,1-.53-.22L4.81,5.87A.75.75,0,0,1,5.87,4.81l5.32,5.32a.74.74,0,0,1,0,1.06A.71.71,0,0,1,10.66,11.41Z"
    }));
  };
}
function Nxw(t) {
  const e = QO.createElement("style"),
    n = "#1A141F",
    i = "#302735";
  return e.textContent = `
.editor {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
}

.editor__image-container {
  justify-items: center;
  padding: 15px;
  position: relative;
  height: 100%;
  border-radius: var(--menu-border-radius, 6px);

  background-color: ${n};
  background-image: repeating-linear-gradient(
      -145deg,
      transparent,
      transparent 8px,
      ${n} 8px,
      ${n} 11px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 15px,
      ${i} 15px,
      ${i} 16px
    );
}

.editor__canvas-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.editor__canvas-container > * {
  object-fit: contain;
  position: absolute;
}

.editor__tool-container {
  padding-top: 8px;
  display: flex;
  justify-content: center;
}

.editor__tool-bar {
  display: flex;
  gap: 8px;
}

.editor__tool {
  display: flex;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  border: var(--button-border, var(--border));
  border-radius: var(--button-border-radius, 6px);
  background: var(--button-background, var(--background));
  color: var(--button-color, var(--foreground));
}

.editor__tool--active {
  background: var(--button-primary-background, var(--accent-background));
  color: var(--button-primary-color, var(--accent-foreground));
}

.editor__rect {
  position: absolute;
  z-index: 2;
}

.editor__rect button {
  opacity: 0;
  position: absolute;
  top: -12px;
  right: -12px;
  cursor: pointer;
  padding: 0;
  z-index: 3;
  border: none;
  background: none;
}

.editor__rect:hover button {
  opacity: 1;
}
`, t && e.setAttribute("nonce", t), e;
}
function Lxw({
  h: t
}) {
  return function ({
    action: n,
    setAction: i,
    options: r
  }) {
    return t("div", {
      class: "editor__tool-container"
    }, t("div", {
      class: "editor__tool-bar"
    }, t("button", {
      type: "button",
      class: `editor__tool ${n === "highlight" ? "editor__tool--active" : ""}`,
      onClick: () => {
        i(n === "highlight" ? "" : "highlight");
      }
    }, r.highlightToolText), t("button", {
      type: "button",
      class: `editor__tool ${n === "hide" ? "editor__tool--active" : ""}`,
      onClick: () => {
        i(n === "hide" ? "" : "hide");
      }
    }, r.hideToolText)));
  };
}
function Oxw({
  hooks: t
}) {
  function e() {
    const [n, i] = t.useState(LDe.devicePixelRatio ?? 1);
    return t.useEffect(() => {
      const r = () => {
          i(LDe.devicePixelRatio);
        },
        s = matchMedia(`(resolution: ${LDe.devicePixelRatio}dppx)`);
      return s.addEventListener("change", r), () => {
        s.removeEventListener("change", r);
      };
    }, []), n;
  }
  return function ({
    onBeforeScreenshot: i,
    onScreenshot: r,
    onAfterScreenshot: s,
    onError: o
  }) {
    const a = e();
    t.useEffect(() => {
      (async () => {
        i();
        const c = await YOn.mediaDevices.getDisplayMedia({
            video: {
              width: LDe.innerWidth * a,
              height: LDe.innerHeight * a
            },
            audio: !1,
            monitorTypeSurfaces: "exclude",
            preferCurrentTab: !0,
            selfBrowserSurface: "include",
            surfaceSwitching: "exclude"
          }),
          u = QO.createElement("video");
        await new Promise((d, h) => {
          u.srcObject = c, u.onloadedmetadata = () => {
            r(u, a), c.getTracks().forEach(p => p.stop()), d();
          }, u.play().catch(h);
        }), s();
      })().catch(o);
    }, []);
  };
}
function Fxw(t, e, n) {
  switch (t.type) {
    case "highlight":
      {
        e.shadowColor = "rgba(0, 0, 0, 0.7)", e.shadowBlur = 50, e.fillStyle = n, e.fillRect(t.x - 1, t.y - 1, t.w + 2, t.h + 2), e.clearRect(t.x, t.y, t.w, t.h);
        break;
      }
    case "hide":
      e.fillStyle = "rgb(0, 0, 0)", e.fillRect(t.x, t.y, t.w, t.h);
      break;
  }
}
function LRt(t, e, n) {
  if (!t) return;
  const i = t.getContext("2d", e);
  i && n(t, i);
}
function $Zl(t, e) {
  LRt(t, {
    alpha: !0
  }, (n, i) => {
    i.drawImage(e, 0, 0, e.width, e.height, 0, 0, n.width, n.height);
  });
}
function HZl(t, e, n) {
  LRt(t, {
    alpha: !0
  }, (i, r) => {
    n.length && (r.fillStyle = "rgba(0, 0, 0, 0.25)", r.fillRect(0, 0, i.width, i.height)), n.forEach(s => {
      Fxw(s, r, e);
    });
  });
}