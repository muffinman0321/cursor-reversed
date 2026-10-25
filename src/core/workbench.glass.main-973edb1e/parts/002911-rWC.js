function rWC(t, e) {
  const n = o => o.className && typeof o.className == "string" ? o.className.trim().split(/\s+/).filter(a => a).sort().join(".") : "",
    i = t.ownerDocument.body,
    r = [];
  let s = t;
  for (; s && s !== i;) {
    let o = s.tagName.toLowerCase();
    if (s.id) o += `#${s.id}`;else if (s.className && typeof s.className == "string") {
      const a = s.className.trim().split(/\s+/).filter(l => l);
      a.length > 0 && (o += `.${a.join(".")}`);
    }
    if (s.parentElement && !s.id) {
      const a = s,
        l = Array.from(s.parentElement.children).filter(c => e?.(c) || c.tagName !== a.tagName ? !1 : n(c) === n(a));
      l.length > 1 && (o += `[${l.indexOf(s)}]`);
    }
    r.unshift(o), s = s.parentElement;
  }
  return r.join(" > ");
}
function sWC(t, e) {
  const n = t.ownerDocument.body,
    i = [];
  for (let r = t; r && r !== n; r = r.parentElement) {
    const s = r,
      o = r.parentElement ? Array.from(r.parentElement.children).filter(a => a.tagName === s.tagName && !e?.(a)) : [r];
    i.unshift([r.tagName.toLowerCase(), o.indexOf(r), o.length]);
  }
  return i;
}
function oWC(t, e, n = {}) {
  const {
      isPickerNode: i,
      isReserved: r,
      isInserted: s
    } = n,
    o = k => !!i?.(k) || !!r?.(k),
    a = k => typeof k == "string" ? k.trim().split(/\s+/).filter(w => w).sort().join(".") : "",
    l = k => {
      const w = k.className;
      if (typeof w == "string") return w;
      const T = w?.baseVal;
      return typeof T == "string" ? T : "";
    },
    c = k => a(l(k)),
    u = k => {
      const w = k.innerText;
      return typeof w == "string" ? w.substring(0, 200) : "";
    },
    d = k => {
      if (!Array.isArray(k) || k.length === 0 || !t.body) return null;
      let w = t.body;
      for (const T of k) {
        const [I, A, P] = Array.isArray(T) ? T : [],
          M = Array.from(w.children).filter(O => O.tagName.toLowerCase() === I && !i?.(O)),
          N = typeof A == "number" ? M[A] : void 0;
        if (M.length !== P || !N) return null;
        w = N;
      }
      return w;
    },
    h = (k, w, T) => JSON.stringify([k, w, w ? "" : T]),
    p = (k, w, T, I) => JSON.stringify([k, w, w ? "" : T, w ? "" : I]),
    f = new Map(),
    g = e.map(k => {
      const w = k,
        T = w && typeof w.tagName == "string" ? w.tagName.toLowerCase() : "";
      if (!T) return null;
      const I = typeof w?.id == "string" ? w.id : "",
        A = a(typeof w?.className == "string" ? w.className : ""),
        P = typeof w?.innerText == "string" ? w.innerText : "",
        M = I ? null : d(w?.tagPositions);
      let N = f.get(T);
      return N || (N = new Set(), f.set(T, N)), N.add(h(T, I, A)), {
        fullKey: p(T, I, A, P),
        classSig: A,
        innerText: P,
        slot: M && (!s || s(M)) ? M : null
      };
    }),
    _ = new Map();
  for (const [k, w] of f) {
    const T = t.getElementsByTagName(k);
    for (let I = 0; I < T.length; I++) {
      const A = T[I];
      if (o(A)) continue;
      const P = A.id || "",
        M = P ? "" : c(A);
      if (!w.has(h(k, P, M))) continue;
      const N = p(k, P, M, P ? "" : u(A));
      _.set(N, _.has(N) ? null : A);
    }
  }
  const b = [({
      slot: k,
      innerText: w
    }) => k && w && u(k) === w ? k : null, k => _.get(k.fullKey), ({
      slot: k,
      classSig: w
    }) => k && w && c(k) === w ? k : null],
    y = g.map(() => null),
    S = new Set();
  for (const k of b) g.forEach((w, T) => {
    const I = w && !y[T] ? k(w) : null;
    I && !S.has(I) && !o(I) && (S.add(I), y[T] = I);
  });
  return y;
}
var aWC = L({
  "design-mode-element-path.js"() {
    "use strict";

    E();
  }
});
function lWC(t, e, n, i, r) {
  const s = t.defaultView;
  if (!s) return;
  let o = t.elementFromPoint(e, n);
  for (; o && o !== t.body && o !== t.documentElement;) {
    const a = s.getComputedStyle(o),
      l = a.overflowY,
      c = a.overflowX,
      u = r !== 0 && (l === "auto" || l === "scroll") && o.scrollHeight > o.clientHeight && (r < 0 ? o.scrollTop > 0 : o.scrollTop + o.clientHeight < o.scrollHeight - 1),
      d = i !== 0 && (c === "auto" || c === "scroll") && o.scrollWidth > o.clientWidth && (i < 0 ? o.scrollLeft > 0 : o.scrollLeft + o.clientWidth < o.scrollWidth - 1);
    if (u || d) {
      o.scrollBy(i, r);
      return;
    }
    o = o.parentElement;
  }
  s.scrollBy(i, r);
}
var cWC = L({
  "design-mode-scroll.js"() {
    "use strict";

    E();
  }
});