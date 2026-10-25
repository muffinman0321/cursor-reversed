function h01(t, e) {
  let n = t.firstChild.marks,
    i = e.firstChild.marks,
    r = n,
    s = i,
    o,
    a,
    l;
  for (let u = 0; u < i.length; u++) r = i[u].removeFromSet(r);
  for (let u = 0; u < n.length; u++) s = n[u].removeFromSet(s);
  if (r.length == 1 && s.length == 0) a = r[0], o = "add", l = u => u.mark(a.addToSet(u.marks));else if (r.length == 0 && s.length == 1) a = s[0], o = "remove", l = u => u.mark(a.removeFromSet(u.marks));else return null;
  let c = [];
  for (let u = 0; u < e.childCount; u++) c.push(l(e.child(u)));
  if (xp.from(c).eq(t)) return {
    mark: a,
    type: o
  };
}
function p01(t, e, n, i, r) {
  if (n - e <= r.pos - i.pos || Ksa(i, !0, !1) < r.pos) return !1;
  let s = t.resolve(e);
  if (!i.parent.isTextblock) {
    let a = s.nodeAfter;
    return a != null && n == e + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock) return !1;
  let o = t.resolve(Ksa(s, !0, !0));
  return !o.parent.isTextblock || o.pos > n || Ksa(o, !0, !1) < n ? !1 : i.parent.content.cut(i.parentOffset).eq(o.parent.content);
}
function Ksa(t, e, n) {
  let i = t.depth,
    r = e ? t.end() : t.pos;
  for (; i > 0 && (e || t.indexAfter(i) == t.node(i).childCount);) i--, r++, e = !1;
  if (n) {
    let s = t.node(i).maybeChild(t.indexAfter(i));
    for (; s && !s.isLeaf;) s = s.firstChild, r++;
  }
  return r;
}
function m01(t, e, n, i, r) {
  let s = t.findDiffStart(e, n),
    o = n + t.size,
    a = n + e.size;
  if (s == null) return null;
  let {
    a: l,
    b: c
  } = t.findDiffEnd(e, o, a);
  if (r == "end") {
    let u = Math.max(0, s - Math.min(l, c));
    i -= l + u - s;
  }
  if (l < s && o < a) {
    let u = i <= s && i >= l ? s - i : 0;
    s -= u, c = s + (c - l), l = s;
  } else if (c < s) {
    let u = i <= s && i >= c ? s - i : 0;
    s -= u, l = s + (l - c), c = s;
  }
  return {
    start: s,
    endA: l,
    endB: c
  };
}
function Kyh(t) {
  let e = Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(t.editable), t.someProp("attributes", n => {
    if (typeof n == "function" && (n = n(t.state)), n) for (let i in n) i == "class" ? e.class += " " + n[i] : i == "style" ? e.style = (e.style ? e.style + ";" : "") + n[i] : !e[i] && i != "contenteditable" && i != "nodeName" && (e[i] = String(n[i]));
  }), e.translate || (e.translate = "no"), [kA.node(0, t.state.doc.content.size, e)];
}
function Yyh(t) {
  if (t.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), t.cursorWrapper = {
      dom: e,
      deco: kA.widget(t.state.selection.from, e, {
        raw: !0,
        marks: t.markCursor
      })
    };
  } else t.cursorWrapper = null;
}
function Xyh(t) {
  return !t.someProp("editable", e => e(t.state) === !1);
}
function f01(t, e) {
  let n = Math.min(t.$anchor.sharedDepth(t.head), e.$anchor.sharedDepth(e.head));
  return t.$anchor.start(n) != e.$anchor.start(n);
}
function Qyh(t) {
  let e = Object.create(null);
  function n(i) {
    for (let r in i) Object.prototype.hasOwnProperty.call(e, r) || (e[r] = i[r]);
  }
  return t.someProp("nodeViews", n), t.someProp("markViews", n), e;
}
function g01(t, e) {
  let n = 0,
    i = 0;
  for (let r in t) {
    if (t[r] != e[r]) return !0;
    n++;
  }
  for (let r in e) i++;
  return n != i;
}
function Zyh(t) {
  if (t.spec.state || t.spec.filterTransaction || t.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component");
}