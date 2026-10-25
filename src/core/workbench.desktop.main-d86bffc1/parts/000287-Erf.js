function Erf(e, t) {
  let n = e.firstChild.marks,
    i = t.firstChild.marks,
    r = n,
    s = i,
    o,
    a,
    c;
  for (let u = 0; u < i.length; u++) r = i[u].removeFromSet(r);
  for (let u = 0; u < n.length; u++) s = n[u].removeFromSet(s);
  if (r.length == 1 && s.length == 0) a = r[0], o = "add", c = u => u.mark(a.addToSet(u.marks));else if (r.length == 0 && s.length == 1) a = s[0], o = "remove", c = u => u.mark(a.removeFromSet(u.marks));else return null;
  let l = [];
  for (let u = 0; u < t.childCount; u++) l.push(c(t.child(u)));
  if (jd.from(l).eq(e)) return {
    mark: a,
    type: o
  };
}
function Irf(e, t, n, i, r) {
  if (n - t <= r.pos - i.pos || B_s(i, !0, !1) < r.pos) return !1;
  let s = e.resolve(t);
  if (!i.parent.isTextblock) {
    let a = s.nodeAfter;
    return a != null && n == t + a.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock) return !1;
  let o = e.resolve(B_s(s, !0, !0));
  return !o.parent.isTextblock || o.pos > n || B_s(o, !0, !1) < n ? !1 : i.parent.content.cut(i.parentOffset).eq(o.parent.content);
}
function B_s(e, t, n) {
  let i = e.depth,
    r = t ? e.end() : e.pos;
  for (; i > 0 && (t || e.indexAfter(i) == e.node(i).childCount);) i--, r++, t = !1;
  if (n) {
    let s = e.node(i).maybeChild(e.indexAfter(i));
    for (; s && !s.isLeaf;) s = s.firstChild, r++;
  }
  return r;
}
function xrf(e, t, n, i, r) {
  let s = e.findDiffStart(t, n),
    o = n + e.size,
    a = n + t.size;
  if (s == null) return null;
  let {
    a: c,
    b: l
  } = e.findDiffEnd(t, o, a);
  if (r == "end") {
    let u = Math.max(0, s - Math.min(c, l));
    i -= c + u - s;
  }
  if (c < s && o < a) {
    let u = i <= s && i >= c ? s - i : 0;
    s -= u, l = s + (l - c), c = s;
  } else if (l < s) {
    let u = i <= s && i >= l ? s - i : 0;
    s -= u, c = s + (c - l), l = s;
  }
  return {
    start: s,
    endA: c,
    endB: l
  };
}
function ffl(e) {
  let t = Object.create(null);
  return t.class = "ProseMirror", t.contenteditable = String(e.editable), e.someProp("attributes", n => {
    if (typeof n == "function" && (n = n(e.state)), n) for (let i in n) i == "class" ? t.class += " " + n[i] : i == "style" ? t.style = (t.style ? t.style + ";" : "") + n[i] : !t[i] && i != "contenteditable" && i != "nodeName" && (t[i] = String(n[i]));
  }), t.translate || (t.translate = "no"), [rT.node(0, e.state.doc.content.size, t)];
}
function vfl(e) {
  if (e.markCursor) {
    let t = document.createElement("img");
    t.className = "ProseMirror-separator", t.setAttribute("mark-placeholder", "true"), t.setAttribute("alt", ""), e.cursorWrapper = {
      dom: t,
      deco: rT.widget(e.state.selection.from, t, {
        raw: !0,
        marks: e.markCursor
      })
    };
  } else e.cursorWrapper = null;
}
function _fl(e) {
  return !e.someProp("editable", t => t(e.state) === !1);
}
function Arf(e, t) {
  let n = Math.min(e.$anchor.sharedDepth(e.head), t.$anchor.sharedDepth(t.head));
  return e.$anchor.start(n) != t.$anchor.start(n);
}
function bfl(e) {
  let t = Object.create(null);
  function n(i) {
    for (let r in i) Object.prototype.hasOwnProperty.call(t, r) || (t[r] = i[r]);
  }
  return e.someProp("nodeViews", n), e.someProp("markViews", n), t;
}
function Rrf(e, t) {
  let n = 0,
    i = 0;
  for (let r in e) {
    if (e[r] != t[r]) return !0;
    n++;
  }
  for (let r in t) i++;
  return n != i;
}
function yfl(e) {
  if (e.spec.state || e.spec.filterTransaction || e.spec.appendTransaction) throw new RangeError("Plugins passed directly to the view must not have a state component");
}