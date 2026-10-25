function Di() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var ze = Di();
function Bc(e) {
  ze = e;
}
var Gc = /[&<>"']/,
  Hk = new RegExp(Gc.source, "g"),
  qc = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  Yk = new RegExp(qc.source, "g"),
  Kk = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
  Wc = e => Kk[e];
function de(e, t) {
  if (t) {
    if (Gc.test(e)) return e.replace(Hk, Wc);
  } else if (qc.test(e)) return e.replace(Yk, Wc);
  return e;
}
var zk = /(^|[^\[])\^/g;
function P(e, t) {
  let n = typeof e == "string" ? e : e.source;
  t = t || "";
  const a = {
    replace: (s, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(zk, "$1"), n = n.replace(s, o), a;
    },
    getRegex: () => new RegExp(n, t)
  };
  return a;
}
function $c(e) {
  try {
    e = encodeURI(e).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return e;
}
var an = {
  exec: () => null
};
function Jc(e, t) {
  const n = e.replace(/\|/g, (r, o, l) => {
      let c = !1,
        u = o;
      for (; --u >= 0 && l[u] === "\\";) c = !c;
      return c ? "|" : " |";
    }),
    a = n.split(/ \|/);
  let s = 0;
  if (a[0].trim() || a.shift(), a.length > 0 && !a[a.length - 1].trim() && a.pop(), t) if (a.length > t) a.splice(t);else for (; a.length < t;) a.push("");
  for (; s < a.length; s++) a[s] = a[s].trim().replace(/\\\|/g, "|");
  return a;
}
function sn(e, t, n) {
  const a = e.length;
  if (a === 0) return "";
  let s = 0;
  for (; s < a;) {
    const r = e.charAt(a - s - 1);
    if (r === t && !n) s++;else if (r !== t && n) s++;else break;
  }
  return e.slice(0, a - s);
}
function Xk(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let n = 0;
  for (let a = 0; a < e.length; a++) if (e[a] === "\\") a++;else if (e[a] === t[0]) n++;else if (e[a] === t[1] && (n--, n < 0)) return a;
  return -1;
}
function Vc(e, t, n, a) {
  const s = t.href,
    r = t.title ? de(t.title) : null,
    o = e[1].replace(/\\([\[\]])/g, "$1");
  if (e[0].charAt(0) !== "!") {
    a.state.inLink = !0;
    const l = {
      type: "link",
      raw: n,
      href: s,
      title: r,
      text: o,
      tokens: a.inlineTokens(o)
    };
    return a.state.inLink = !1, l;
  }
  return {
    type: "image",
    raw: n,
    href: s,
    title: r,
    text: de(o)
  };
}
function jk(e, t) {
  const n = e.match(/^(\s+)(?:```)/);
  if (n === null) return t;
  const a = n[1];
  return t.split(`
`).map(s => {
    const r = s.match(/^\s+/);
    if (r === null) return s;
    const [o] = r;
    return o.length >= a.length ? s.slice(a.length) : s;
  }).join(`
`);
}