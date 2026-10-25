var nr = class {
  provideCompletionItems(t, n, r, i) {
    let o = this.provideCompletionItemsInternal(t, n, i);
    if (!o) {
      this.lastCompletionType = void 0;
      return;
    }
    return o.then(s => {
      if (!s || !s.items.length) return this.lastCompletionType = void 0, s;
      let a = s.items[0],
        l = a.documentation ? a.documentation.toString() : "";
      return l.startsWith("<") ? this.lastCompletionType = "html" : l.indexOf(":") > 0 && l.endsWith(";") ? this.lastCompletionType = "css" : this.lastCompletionType = void 0, s;
    });
  }
  provideCompletionItemsInternal(t, n, r) {
    let i = oe.workspace.getConfiguration("emmet"),
      o = i.excludeLanguages ? i.excludeLanguages : [];
    if (o.includes(t.languageId)) return;
    let s = yt(),
      a = !!s[t.languageId],
      l = Ne(a ? s[t.languageId] : t.languageId, s, o);
    if (!l || i.showExpandedAbbreviation === "never" || (a || l === "jsx") && i.showExpandedAbbreviation !== "always") return;
    let u = l,
      c = u === "html" || u === "jsx" || u === "xml",
      f,
      y,
      g = Zt(t);
    n = t.validatePosition(n);
    let R = new oe.Range(n.line, 0, n.line, n.character);
    if (t.getText(R).trimStart().startsWith("//")) return;
    let P = Ze();
    if (u === "html") {
      if (r.triggerKind === oe.CompletionTriggerKind.TriggerForIncompleteCompletions) switch (this.lastCompletionType) {
        case "html":
          c = !1;
          break;
        case "css":
          c = !1, u = "css";
          break;
        default:
          break;
      }
      if (c) {
        let E = t.offsetAt(n),
          k = H(t, !0),
          w = ne(t.getText(), k, E, !1);
        if (w) if (w.name === "script") {
          let $ = w.attributes.find(j => j.name.toString() === "type");
          if ($) {
            let j = $.value.toString();
            if (j === "application/javascript" || j === "text/javascript") {
              if (Kt({
                language: "javascript"
              })) c = !1;else return;
            } else Xt.includes(j) && (c = !1);
          } else return;
        } else if (w.name === "style") u = "css", c = !1;else {
          let $ = w.attributes.find(j => j.name.toString() === "style");
          $ && $.value.start <= E && E <= $.value.end && (u = "css", c = !1);
        }
      }
    }
    let I = se(u) ? {
        lookAhead: !1,
        syntax: "stylesheet"
      } : {
        lookAhead: !0,
        syntax: "markup"
      },
      O = P.extractAbbreviation(g, n, I);
    if (!O || !P.isAbbreviationValid(u, O.abbreviation)) return;
    let A = t.offsetAt(n);
    if (se(t.languageId) && r.triggerKind !== oe.CompletionTriggerKind.TriggerForIncompleteCompletions) {
      if (c = !0, f = oe.workspace.getConfiguration("emmet").optimizeStylesheetParsing === !0 && t.lineCount > 1e3 ? Yn(t, n) : H(t, !0), !f) return;
      y = Z(f, A, !0);
    }
    if (!se(t.languageId) && se(u) && r.triggerKind !== oe.CompletionTriggerKind.TriggerForIncompleteCompletions) {
      if (c = !0, f = H(t, !0), !f) return;
      let E = Z(f, A, !0),
        k = er(t, E, n);
      y = Z(k, A, !0);
    }
    if (c && !xo(t, f, y, u, A, hv(O.abbreviationRange))) return;
    let b = Promise.resolve(!1);
    if (!se(u) && (t.languageId === "javascript" || t.languageId === "javascriptreact" || t.languageId === "typescript" || t.languageId === "typescriptreact")) {
      let E = O.abbreviation;
      E.startsWith("this.") || /\[[^\]=]*\]/.test(E) ? b = Promise.resolve(!0) : b = oe.commands.executeCommand("_executeDocumentSymbolNames", t.uri).then(k => !!k && k.some(w => E === w || E.startsWith(w + ".") && !/>|\*|\+/.test(E)));
    }
    return b.then(E => {
      if (E) return;
      let k = wt(u),
        w = P.doComplete(Zt(t), n, u, k),
        $ = [];
      return w && w.items && w.items.forEach(j => {
        let L = new oe.CompletionItem(j.label);
        L.documentation = j.documentation, L.detail = j.detail, L.insertText = new oe.SnippetString(j.textEdit.newText);
        let F = j.textEdit.range;
        L.range = new oe.Range(F.start.line, F.start.character, F.end.line, F.end.character), L.filterText = j.filterText, L.sortText = j.sortText, i.showSuggestionsAsSnippets === !0 && (L.kind = oe.CompletionItemKind.Snippet), $.push(L);
      }), new oe.CompletionList($, !0);
    });
  }
};
function hv(e) {
  return new oe.Range(e.start.line, e.start.character, e.end.line, e.end.character);
}
var Le = ee(require("vscode"));
pe();
le();
function gc() {
  if (!ie(!1) || !Le.window.activeTextEditor) return;
  let e = Le.window.activeTextEditor,
    t = e.document,
    n = H(t, !0);
  if (!n) return;
  let r = Array.from(e.selections).reverse().reduce((i, o) => i.concat(mv(e.document, n, o)), []);
  return e.edit(i => {
    r.forEach(o => {
      i.delete(o);
    });
  });
}
function mv(e, t, n) {
  let r = e.offsetAt(n.start),
    i = ne(e.getText(), t, r, !0);
  if (!i) return [];
  let o;
  i.open && (o = J(e, i.open.start, i.open.end));
  let s;
  if (i.close && (s = J(e, i.close.start, i.close.end)), o && s) {
    let l = new Le.Range(o.end.line, o.end.character, s.start.line, s.start.character),
      u = new Le.Range(o.start.line, o.start.character, s.end.line, s.end.character);
    if (e.getText(l).trim() === "" && i.name !== "pre") return [u];
  }
  let a = [];
  if (o && (a.push(o), s)) {
    let l = gv(e, o, s),
      u,
      c;
    for (let f = o.start.line + 1; f < s.start.line; f++) e.lineAt(f).isEmptyOrWhitespace || (a.push(new Le.Range(f, 0, f, l)), u === void 0 && (u = f), c = f);
    mc(e, s) && c ? a.push(new Le.Range(c, e.lineAt(c).range.end.character, s.end.line, s.end.character)) : a.push(s), mc(e, o) && u && (a[1] = new Le.Range(o.start.line, o.start.character, u, e.lineAt(u).firstNonWhitespaceCharacterIndex), a.shift());
  }
  return a;
}
function mc(e, t) {
  if (t.start.line === t.end.line) {
    let n = e.lineAt(t.start).text,
      r = e.getText(t);
    if (n.trim() === r) return !0;
  }
  return !1;
}
function gv(e, t, n) {
  let r = t.start.line,
    i = n.start.line,
    o = e.lineAt(r).firstNonWhitespaceCharacterIndex,
    s = e.lineAt(i).firstNonWhitespaceCharacterIndex,
    a;
  for (let u = r + 1; u < i; u++) {
    let c = e.lineAt(u);
    if (!c.isEmptyOrWhitespace) {
      let f = c.firstNonWhitespaceCharacterIndex;
      a = a ? Math.min(a, f) : f;
    }
  }
  let l = 0;
  return a && (a < o || a < s ? l = 0 : l = Math.min(a - o, a - s)), l;
}
var et = ee(require("vscode"));
le();
pe();
async function wo(e) {
  if (!ie(!1) || !et.window.activeTextEditor) return;
  let t = et.window.activeTextEditor,
    n = t.document,
    r = H(n, !0);
  if (!r) return;
  let i = t.selections.reduceRight((a, l) => a.concat(vv(n, l, r)), []);
  if (!i.length) return;
  let o = i[0].name,
    s = i.every(a => a.name === o);
  return e === void 0 && (e = await et.window.showInputBox({
    prompt: "Enter Tag",
    value: s ? o : void 0
  }), !e) ? !1 : t.edit(a => {
    i.forEach(l => {
      a.replace(l.range, e);
    });
  });
}
function bv(e, t) {
  let n = [];
  if (e.open) {
    let r = t.positionAt(e.open.start);
    n.push({
      name: e.name,
      range: new et.Range(r.translate(0, 1), r.translate(0, 1).translate(0, e.name.length))
    });
  }
  if (e.close) {
    let r = t.positionAt(e.close.start),
      i = t.positionAt(e.close.end);
    n.push({
      name: e.name,
      range: new et.Range(r.translate(0, 2), i.translate(0, -1))
    });
  }
  return n;
}
function vv(e, t, n) {
  let r = e.getText(),
    i = e.offsetAt(t.start),
    o = ne(r, n, i, !0);
  return o ? bv(o, e) : [];
}
var ko = ee(require("vscode"));
le();
pe();
function bc() {
  if (!ie(!1) || !ko.window.activeTextEditor) return;
  let e = ko.window.activeTextEditor,
    t = e.document,
    n = H(t, !0);
  if (!n) return;
  let r = [];
  e.selections.forEach(i => {
    let o = yv(t, n, i.start);
    o && r.push(o);
  }), r.length && (e.selections = r, e.revealRange(e.selections[r.length - 1]));
}
function yv(e, t, n) {
  let r = e.offsetAt(n),
    i = ne(e.getText(), t, r, !0);
  if (!i || !i.open || !i.close || r > i.open.end && r < i.close.start) return;
  let o = r <= i.open.end ? i.close.start + 2 : i.start + 1;
  return Q(e, o, o);
}
var So = ee(require("vscode"));
le();
pe();
var rr = [],
  vc = [];
function xc() {
  kc(!0);
}
function wc() {
  kc(!1);
}
function kc(e) {
  if (!ie(!1) || !So.window.activeTextEditor) return;
  let t = So.window.activeTextEditor,
    n = t.document,
    r = H(n, !0);
  if (!r) return;
  let i = e ? xv : wv,
    o = t.selections.map(s => i(n, r, s));
  yc(vc, t.selections) ? e ? yc(t.selections, o) || rr.push(t.selections) : rr.length && (o = rr.pop()) : rr = e ? [t.selections] : [], t.selections = o, vc = t.selections;
}
function xv(e, t, n) {
  let r = e.offsetAt(n.start),
    i = ne(e.getText(), t, r, !1);
  if (!i) return n;
  if (!i.open || !i.close) return Q(e, i.start, i.end);
  let o, s;
  return i.close.start <= r && i.close.end > r ? (o = Q(e, i.close.start, i.open.end), s = Q(e, i.close.end, i.open.start)) : (o = Q(e, i.open.end, i.close.start), s = Q(e, i.open.start, i.close.end)), o.contains(n) && !o.isEqual(n) ? o : s.contains(n) && !s.isEqual(n) ? s : n;
}
function wv(e, t, n) {
  let r = e.offsetAt(n.start),
    i = ne(e.getText(), t, r, !0);
  if (!i) return n;
  let o = e.offsetAt(n.start),
    s = e.offsetAt(n.end);
  if (i.open && i.close) {
    let l = o === i.start && s === i.end,
      u = o > i.open.start && o < i.open.end,
      c = o > i.close.start && o < i.close.end;
    if (l || u || c) return Q(e, i.open.end, i.close.start);
  }
  if (!i.firstChild) return n;
  let a = i.firstChild;
  return o === a.start && s === a.end && a.open && a.close ? Q(e, a.open.end, a.close.start) : Q(e, a.start, a.end);
}
function yc(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!e[n].isEqual(t[n])) return !1;
  return !0;
}
var en = ee(require("vscode"));
le();
pe();
function Sc() {
  if (!ie(!1) || !en.window.activeTextEditor) return;
  let e = en.window.activeTextEditor,
    t = e.document,
    n = H(e.document, !0);
  if (n) return e.edit(r => {
    Array.from(e.selections).reverse().forEach(i => {
      let o = t.getText(),
        s = t.offsetAt(i.start),
        a = ne(o, n, s, !0);
      if (a) {
        let l = kv(t, a);
        r.replace(l.range, l.newText);
      }
    });
  });
}
function kv(e, t) {
  let n, r;
  if (!t.open || !t.close) {
    let o = e.getText().substring(t.start, t.end).match(/(\s*\/)?>$/),
      s = t.end,
      a = o ? s - o[0].length : s;
    n = J(e, a, s), r = `></${t.name}>`;
  } else {
    let i = t.open.end - 1,
      o = t.end;
    n = J(e, i, o), r = "/>";
    let s = Ne(e.languageId, {}, []) ?? "",
      a = wt(s);
    s && a.syntaxProfiles[s] && (a.syntaxProfiles[s].selfClosingStyle === "xhtml" || a.syntaxProfiles[s].self_closing_tag === "xhtml") && (r = " " + r);
  }
  return new en.TextEdit(n, r);
}
var tn = ee(require("vscode"));
le();
pe();
function Ec() {
  if (!ie(!1) || !tn.window.activeTextEditor) return;
  let e = tn.window.activeTextEditor,
    t = H(e.document, !0);
  if (t) return e.edit(n => {
    Array.from(e.selections).reverse().forEach(r => {
      let i = Sv(e.document, r, t);
      i && n.replace(i.range, i.newText);
    });
  });
}
function Sv(e, t, n) {
  let r,
    i,
    o = e.offsetAt(t.start),
    s = e.offsetAt(t.end);
  if (t.isEmpty ? r = i = Z(n, o, !0) : (r = Z(n, o, !0), i = Z(n, s, !0)), !r || !i) return;
  let a = e.positionAt(r.start),
    l = a.line,
    u = a.character,
    f = e.positionAt(i.end).line;
  if (l === f) return;
  let y = J(e, r.start, i.end),
    g = e.lineAt(l).text.substr(u);
  for (let R = l + 1; R <= f; R++) g += e.lineAt(R).text.trim();
  return new tn.TextEdit(y, g);
}
var ue = ee(require("vscode"));
le();
Rt();
pe();
var ir, or, sr, ar;
function Tc() {
  if (!ie() || !ue.window.activeTextEditor) return;
  Tv();
  let e = ue.window.activeTextEditor,
    t = H(e.document, !0);
  if (t) return e.edit(n => {
    let r = [];
    Array.from(e.selections).reverse().forEach(o => {
      let s = se(e.document.languageId) ? Cc(e.document, o, t) : Ev(e.document, o, t);
      s.length > 0 && r.push(s);
    }), r.sort((o, s) => {
      let a = o[0].range.start.line - s[0].range.start.line;
      return a === 0 ? o[0].range.start.character - s[0].range.start.character : a;
    });
    let i = new ue.Position(0, 0);
    for (let o of r) o[0].range.end.isAfterOrEqual(i) && o.forEach(s => {
      n.replace(s.range, s.newText), i = s.range.end;
    });
  });
}
function Ev(e, t, n) {
  let r = t.isReversed ? t.active : t.anchor,
    i = t.isReversed ? t.anchor : t.active,
    o = e.offsetAt(r),
    s = e.offsetAt(i),
    a = e.getText(),
    l = ne(a, n, o, !0),
    u = ne(a, n, s, !0);
  if (!l || !u) return [];
  if (Jn(l, u) && l.name === "style" && l.open && l.close && l.open.end < o && l.close.start > s) {
    let y = " ".repeat(l.open.end) + a.substring(l.open.end, l.close.start),
      g = Te(y);
    return Cc(e, t, g);
  }
  let c = lc(l, u),
    f = [];
  return c.forEach(y => {
    f = f.concat(Ac(y, e));
  }), l.type === "comment" || (f.push(new ue.TextEdit(J(e, c[0].start, c[0].start), sr)), f.push(new ue.TextEdit(J(e, c[c.length - 1].end, c[c.length - 1].end), ar))), f;
}
function Ac(e, t) {
  let n = [];
  return e.type === "comment" ? (n.push(new ue.TextEdit(J(t, e.start, e.start + sr.length), "")), n.push(new ue.TextEdit(J(t, e.end - ar.length, e.end), "")), n) : (e.children.forEach(r => {
    n = n.concat(Ac(r, t));
  }), n);
}
function Cc(e, t, n) {
  let r = t.isReversed ? t.active : t.anchor,
    i = t.isReversed ? t.anchor : t.active,
    o = e.offsetAt(r),
    s = e.offsetAt(i),
    a = Z(n, o, !0),
    l = Z(n, s, !0);
  t.isEmpty ? a && (o = a.start, s = a.end, t = Q(e, o, s)) : (o = Av(a, o, n), s = Cv(l, s, n), t = Q(e, o, s));
  let u = [],
    c = [];
  return n.comments.forEach(f => {
    let y = J(e, f.start, f.end);
    t.intersection(y) && (u.push(y), c.push(new ue.TextEdit(J(e, f.start, f.start + ir.length), "")), c.push(new ue.TextEdit(J(e, f.end - or.length, f.end), "")));
  }), c.length > 0 ? c : [new ue.TextEdit(new ue.Range(t.start, t.start), ir), new ue.TextEdit(new ue.Range(t.end, t.end), or)];
}
function Tv() {
  ue.workspace.getConfiguration("editor.comments").get("insertSpace") ? (ir = "/* ", or = " */", sr = "<!-- ", ar = " -->") : (ir = "/*", or = "*/", sr = "<!--", ar = "-->");
}
function Av(e, t, n) {
  for (let o of n.comments) if (o.start <= t && t <= o.end) return t;
  if (!e) return t;
  if (e.type === "property") return e.start;
  let r = e;
  if (t < r.contentStartToken.end || !r.firstChild) return r.start;
  if (t < r.firstChild.start) return t;
  let i = r.firstChild;
  for (; i.nextSibling && t > i.end;) i = i.nextSibling;
  return i.start;
}
function Cv(e, t, n) {
  for (let o of n.comments) if (o.start <= t && t <= o.end) return t;
  if (!e) return t;
  if (e.type === "property") return e.end;
  let r = e;
  if (t === r.contentEndToken.end || !r.firstChild) return r.end;
  if (t > r.children[r.children.length - 1].end) return t;
  let i = r.children[r.children.length - 1];
  for (; i.previousSibling && t < i.start;) i = i.previousSibling;
  return i.end;
}
var kt = ee(require("vscode"));
le();
function Eo(e) {
  if (!ie() || !kt.window.activeTextEditor) return;
  let t = kt.window.activeTextEditor,
    n = [];
  t.selections.forEach(r => {
    let i = e === "next" ? Nv(r, t) : Pv(r, t);
    n.push(i);
  }), t.selections = n, t.revealRange(t.selections[t.selections.length - 1]);
}
function Nv(e, t) {
  for (let n = e.anchor.line; n < t.document.lineCount; n++) {
    let r = Nc(n, t, e.anchor, "next");
    if (r) return r;
  }
  return e;
}
function Pv(e, t) {
  for (let n = e.anchor.line; n >= 0; n--) {
    let r = Nc(n, t, e.anchor, "prev");
    if (r) return r;
  }
  return e;
}
function Nc(e, t, n, r) {
  let i = t.document.lineAt(e),
    o = i.text;
  if (e !== n.line && i.isEmptyOrWhitespace && o.length) return new kt.Selection(e, o.length, e, o.length);
  e === n.line && r === "prev" && (o = o.substr(0, n.character));
  let s = r === "next" ? o.indexOf('""', e === n.line ? n.character : 0) : o.lastIndexOf('""'),
    a = r === "next" ? o.indexOf("><", e === n.line ? n.character : 0) : o.lastIndexOf("><"),
    l = -1;
  if (s > -1 && a > -1 ? l = r === "next" ? Math.min(s, a) : Math.max(s, a) : s > -1 ? l = s : l = a, l > -1) return new kt.Selection(e, l + 1, e, l + 1);
}
var Ao = ee(require("vscode"));
le();
le();
function Pc(e, t, n, r) {
  let i = e.offsetAt(n),
    o = ne(e.getText(), r, i, !1),
    s;
  if (o) {
    if (o.type !== "comment") {
      if (o.open && i <= o.open.start + o.name.length) return To(e, o);
      if (o.open && i < o.open.end) {
        let a = e.offsetAt(t),
          l = Iv(e, a, i, o);
        if (l) return l;
      }
      for (s = o.firstChild; s && (i >= s.end || s.type === "comment");) s = s.nextSibling;
    }
    for (; !s && o;) o.nextSibling ? o.nextSibling.type !== "comment" ? s = o.nextSibling : o = o.nextSibling : o = o.parent;
    return s && To(e, s);
  }
}
function Ic(e, t, n, r) {
  let i = e.offsetAt(t),
    o = ne(e.getText(), r, i, !1),
    s;
  if (!o) return;
  let a = e.offsetAt(n);
  if (o.open && o.type !== "comment" && i - 1 > o.open.start) if (i < o.open.end || !o.firstChild || a <= o.firstChild.start) s = o;else {
    s = o.firstChild;
    let u;
    for (; s.nextSibling && i >= s.nextSibling.end;) s && s.type !== "comment" && (u = s), s = s.nextSibling;
    s = xt(s && s.type !== "comment" ? s : u);
  }
  for (; !s && o;) o.previousSibling ? o.previousSibling.type !== "comment" ? s = xt(o.previousSibling) : o = o.previousSibling : s = o.parent;
  if (!s) return;
  let l = Ov(e, i, a, s);
  return l || To(e, s);
}
function To(e, t) {
  if (t && t.open) {
    let n = t.open.start + 1,
      r = n + t.name.length;
    return Q(e, n, r);
  }
}
function Iv(e, t, n, r) {
  if (!(!r.attributes || r.attributes.length === 0 || r.type === "comment")) for (let i of r.attributes) {
    if (n < i.start) return Q(e, i.start, i.end);
    if (!i.value || i.value.start === i.value.end) continue;
    if (t === i.start && n === i.end || n < i.value.start) return Q(e, i.value.start, i.value.end);
    if (!i.value.toString().includes(" ")) continue;
    let o;
    if (t === i.value.start && n === i.value.end && (o = -1), o === void 0 && n < i.end) {
      let s = e.positionAt(n).character,
        a = e.positionAt(i.value.start).character;
      o = s - a - 1;
    }
    if (o !== void 0) {
      let [s, a] = Zn(i.value.toString(), o);
      if (s === void 0 || a === void 0) return;
      if (s >= 0 && a >= 0) {
        let l = i.value.start + s,
          u = i.value.start + a;
        return Q(e, l, u);
      }
    }
  }
}
function Ov(e, t, n, r) {
  if (!(!r.attributes || r.attributes.length === 0 || r.type === "comment")) for (let i = r.attributes.length - 1; i >= 0; i--) {
    let o = r.attributes[i];
    if (t <= o.start) continue;
    if (!o.value || o.value.start === o.value.end || t < o.value.start) return Q(e, o.start, o.end);
    if (t === o.value.start) return n >= o.value.end ? Q(e, o.start, o.end) : Q(e, o.value.start, o.value.end);
    let s = e.positionAt(t).character,
      a = e.positionAt(o.value.start).character,
      l = t > o.value.end ? o.value.toString().length : s - a,
      [u, c] = Kn(o.value.toString(), l);
    if (u === void 0 || c === void 0) return;
    if (u >= 0 && c >= 0) {
      let f = o.value.start + u,
        y = o.value.start + c;
      return Q(e, f, y);
    }
  }
}
var Oc = ee(require("vscode"));
le();
function $c(e, t, n, r) {
  let i = e.offsetAt(t),
    o = e.offsetAt(n),
    s = Z(r, o, !0);
  if (s || (s = r), !s) return;
  if (s.type === "property" && i === s.start && o === s.end) return ur(e, s, i, o, !0, "next");
  if (s.type === "property" && i >= s.valueToken.start && o <= s.valueToken.end) {
    let l = ur(e, s, i, o, !1, "next");
    if (l) return l;
  }
  if (s.type === "rule" && o < s.selectorToken.end || s.type === "property" && o < s.valueToken.end) return lr(e, s);
  let a = s.firstChild;
  for (; a && o >= a.end;) a = a.nextSibling;
  for (; !a && s;) a = s.nextSibling, s = s.parent;
  return a ? lr(e, a) : void 0;
}
function Rc(e, t, n, r) {
  let i = e.offsetAt(t),
    o = e.offsetAt(n),
    s = Z(r, i, !1);
  if (s || (s = r), !s) return;
  if (s.type === "property" && i === s.valueToken.start && o === s.valueToken.end) return lr(e, s);
  if (s.type === "property" && i >= s.valueToken.start && o <= s.valueToken.end) {
    let l = ur(e, s, i, o, !1, "prev");
    if (l) return l;
  }
  if (s.type === "property" || !s.firstChild || s.type === "rule" && i <= s.firstChild.start) return lr(e, s);
  let a = s.firstChild;
  for (; a.nextSibling && i >= a.nextSibling.end;) a = a.nextSibling;
  return a = xt(a), ur(e, a, i, o, !1, "prev");
}
function lr(e, t) {
  if (!t) return;
  let n = t.type === "rule" ? t.selectorToken : t;
  return Q(e, n.start, n.end);
}
function ur(e, t, n, r, i, o) {
  if (!t || t.type !== "property") return;
  let s = t,
    a = s.valueToken.stream.substring(s.valueToken.start, s.valueToken.end);
  if (i = i || o === "prev" && n === s.valueToken.start && r < s.valueToken.end, i) return Q(e, s.valueToken.start, s.valueToken.end);
  let l = -1;
  if (o === "prev") {
    if (n === s.valueToken.start) return;
    let R = e.positionAt(n).character,
      P = e.positionAt(s.valueToken.start).character;
    l = n > s.valueToken.end ? a.length : R - P;
  } else if (o === "next") {
    if (r === s.valueToken.end && (n > s.valueToken.start || !a.includes(" "))) return;
    let R = e.positionAt(r).character,
      P = e.positionAt(s.valueToken.start).character;
    l = r === s.valueToken.end ? -1 : R - P - 1;
  }
  let [u, c] = o === "prev" ? Kn(a, l) : Zn(a, l);
  if (!u && !c) return;
  let f = e.positionAt(s.valueToken.start),
    y = f.translate(0, u),
    g = f.translate(0, c);
  return new Oc.Selection(y, g);
}
pe();
function Co(e) {
  if (!ie() || !Ao.window.activeTextEditor) return;
  let t = Ao.window.activeTextEditor,
    n = t.document,
    r = H(n, !0);
  if (!r) return;
  let i = [];
  t.selections.forEach(o => {
    let s = o.isReversed ? o.active : o.anchor,
      a = o.isReversed ? o.anchor : o.active,
      l;
    se(t.document.languageId) ? l = e === "next" ? $c(n, s, a, r) : Rc(n, s, a, r) : l = e === "next" ? Pc(n, s, a, r) : Ic(n, s, a, r), i.push(l || o);
  }), t.selections = i, t.revealRange(t.selections[t.selections.length - 1]);
}
var he = ee(require("vscode"));
function St(e) {
  return e > 47 && e < 58;
}
function Po(e) {
  return e === 32 || e === 9 || e === 160;
}
function fr(e) {
  return Po(e) || e === 10 || e === 13;
}
var cr = class e {
    constructor(t, n, r) {
      r == null && typeof t == "string" && (r = t.length), this.string = t, this.pos = this.start = n || 0, this.end = r || 0;
    }
    eof() {
      return this.pos >= this.end;
    }
    limit(t, n) {
      return new e(this.string, t, n);
    }
    peek() {
      return this.string.charCodeAt(this.pos);
    }
    next() {
      if (this.pos < this.string.length) return this.string.charCodeAt(this.pos++);
    }
    eat(t) {
      let n = this.peek(),
        r = typeof t == "function" ? t(n) : n === t;
      return r && this.next(), r;
    }
    eatWhile(t) {
      let n = this.pos;
      for (; !this.eof() && this.eat(t););
      return this.pos !== n;
    }
    backUp(t) {
      this.pos -= t || 1;
    }
    current() {
      return this.substring(this.start, this.pos);
    }
    substring(t, n) {
      return this.string.slice(t, n);
    }
    error(t, n = this.pos) {
      return new No(`${t} at ${n + 1}`, n, this.string);
    }
  },
  No = class extends Error {
    constructor(t, n, r) {
      super(t), this.pos = n, this.string = r;
    }
  };
var $v = dr("null", 0);
function Rv(e) {
  let t = typeof e == "string" ? new cr(e) : e,
    n,
    r = 0,
    i = 21,
    o = [];
  for (; !t.eof();) t.eatWhile(Po), t.start = t.pos, _v(t) ? ((i & 1) === 0 && tt("Unexpected number", t), o.push(jv(t.current())), i = 10) : jc(t.peek()) ? (n = t.next(), _c(n) && i & 16 ? (Lc(n) && o.push(Fv(n, r)), i = 21) : ((i & 2) === 0 && tt("Unexpected operator", t), o.push(zv(n, r)), i = 21)) : t.eat(40) ? ((i & 4) === 0 && tt('Unexpected "("', t), r += 10, i = 53) : t.eat(41) ? (r -= 10, i & 32 ? o.push($v) : (i & 8) === 0 && tt('Unexpected ")"', t), i = 14) : tt("Unknown character", t);
  (r < 0 || r >= 10) && tt('Unmatched "()"', t);
  let s = Lv(o);
  return s === null && tt("Parity", t), s;
}
function _v(e) {
  let t = e.pos;
  return e.eat(46) && e.eatWhile(St) || e.eatWhile(St) && (!e.eat(46) || e.eatWhile(St)) ? !0 : (e.pos = t, !1);
}
function Lv(e) {
  let t = [],
    n = [],
    r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    if (o.type === "num") n.push(o);else {
      for (r += o.type === "op1" ? 1 : 2; t.length && o.priority <= t[t.length - 1].priority;) n.push(t.pop());
      t.push(o);
    }
  }
  return r + 1 === n.length + t.length ? n.concat(t.reverse()) : null;
}
function jv(e, t) {
  return dr("num", parseFloat(e), t);
}
function Fv(e, t = 0) {
  return e === 45 && (t += 2), dr("op1", e, t);
}
function zv(e, t = 0) {
  return e === 42 ? t += 1 : (e === 47 || e === 92) && (t += 2), dr("op2", e, t);
}
function tt(e, t) {
  throw t && (e += ` at column ${t.pos} of expression`), new Error(e);
}
function _c(e) {
  return Dv(e) || Lc(e);
}
function Dv(e) {
  return e === 43;
}
function Lc(e) {
  return e === 45;
}
function jc(e) {
  return e === 43 || e === 45 || e === 42 || e === 47 || e === 92;
}
function dr(e, t, n = 0) {
  return {
    type: e,
    value: t,
    priority: n
  };
}
var Uv = {
  lookAhead: !0,
  whitespace: !0
};
function Fc(e, t = e.length, n) {
  let r = Object.assign(Object.assign({}, Uv), n),
    i = {
      text: e,
      pos: t
    },
    o;
  if (r.lookAhead && Io(i) === 41) {
    i.pos++;
    let l = e.length;
    for (; i.pos < l && (o = Io(i), !(o !== 41 && !(r.whitespace && fr(o))));) i.pos++;
  }
  let s = i.pos,
    a = 0;
  for (; i.pos >= 0;) if (!Bv(i)) {
    if (o = Oo(i), o === 41) a++;else if (o === 40) {
      if (!a) break;
      a--;
    } else if (!(r.whitespace && fr(o) || _c(o) || jc(o))) break;
    i.pos--;
  }
  if (i.pos !== s && !a) {
    for (; fr(Io(i));) i.pos++;
    return [i.pos, s];
  }
  return null;
}
function Bv(e) {
  if (St(Oo(e))) {
    e.pos--;
    let t = !1,
      n;
    for (; e.pos >= 0;) {
      if (n = Oo(e), n === 46) {
        if (t) break;
        t = !0;
      } else if (!St(n)) break;
      e.pos--;
    }
    return !0;
  }
  return !1;
}
function Oo(e) {
  return e.text.charCodeAt(e.pos - 1);
}
function Io(e) {
  return e.text.charCodeAt(e.pos);
}
var Mv = {
    45: e => -e
  },
  qv = {
    43: (e, t) => e + t,
    45: (e, t) => e - t,
    42: (e, t) => e * t,
    47: (e, t) => e / t,
    92: (e, t) => Math.floor(e / t)
  };
function Vv(e) {
  if (Array.isArray(e) || (e = Rv(e)), !e || !e.length) return null;
  let t = [],
    n,
    r,
    i;
  for (let o = 0, s = e.length; o < s; o++) {
    let a = e[o];
    if (a.type === "num") t.push(a.value);else if (a.type === "op2") r = t.pop(), n = t.pop(), i = qv[a.value], t.push(i(n, r));else if (a.type === "op1") n = t.pop(), i = Mv[a.value], t.push(i(n));else throw new Error("Invalid expression");
  }
  if (t.length > 1) throw new Error("Invalid Expression (parity)");
  return t[0];
}
var $o = Vv;
function zc() {
  if (!he.window.activeTextEditor) return he.window.showInformationMessage("No editor is active"), Promise.resolve(!1);
  let e = he.window.activeTextEditor;
  return e.edit(t => {
    e.selections.forEach(n => {
      let r = n.isReversed ? n.active : n.anchor,
        i = n.isReversed ? n.anchor : n.active,
        o = e.document.getText(new he.Range(r, i));
      try {
        if (o) {
          let s = String($o(o));
          t.replace(new he.Range(r, i), s);
        } else {
          let s = e.document.getText(new he.Range(new he.Position(n.end.line, 0), i)),
            a = Fc(s);
          if (!a) throw new Error("Invalid extracted indices");
          let l = String($o(s.substr(a[0], a[1]))),
            u = new he.Range(new he.Position(n.end.line, a[0]), new he.Position(n.end.line, a[1]));
          t.replace(u, l);
        }
      } catch (s) {
        he.window.showErrorMessage("Could not evaluate expression"), console.warn("Math evaluation error", s);
      }
    });
  });
}
var Et = ee(require("vscode")),
  Ro = /[0-9]/;
function nt(e) {
  if (!Et.window.activeTextEditor) {
    Et.window.showInformationMessage("No editor is active");
    return;
  }
  let t = Et.window.activeTextEditor;
  return t.edit(n => {
    t.selections.forEach(r => {
      let i = Wv(t.document, r.isReversed ? r.anchor : r.active);
      if (!i) return;
      let o = t.document.getText(i);
      Dc(o) && n.replace(i, Hv(o, e));
    });
  });
}
function Hv(e, t) {
  let n,
    r = (n = e.match(/\.(\d+)$/)) ? n[1].length : 1,
    i = String((parseFloat(e) + t).toFixed(r)).replace(/\.0+$/, "");
  return (n = e.match(/^\-?(0\d+)/)) && (i = i.replace(/^(\-?)(\d+)/, (o, s, a) => s + "0".repeat(Math.max(0, (n ? n[1].length : 0) - a.length)) + a)), /^\-?\./.test(e) && (i = i.replace(/^(\-?)0+/, "$1")), i;
}
function Wv(e, t) {
  let n = e.lineAt(t.line).text,
    r = t.character,
    i = t.character,
    o = !1,
    s = !1,
    a;
  for (; r > 0;) if (a = n[--r], a === "-") {
    s = !0;
    break;
  } else if (a === "." && !o) o = !0;else if (!Ro.test(a)) {
    r++;
    break;
  }
  for (n[i] === "-" && !s && i++; i < n.length;) if (a = n[i++], a === "." && !o && Ro.test(n[i])) o = !0;else if (!Ro.test(a)) {
    i--;
    break;
  }
  if (r !== i && Dc(n.slice(r, i))) return new Et.Range(t.line, r, t.line, i);
}
function Dc(e) {
  return e ? !isNaN(parseFloat(e)) : !1;
}
le();
var _o = require("vscode");
le();
var Uc = ["-webkit-", "-moz-", "-ms-", "-o-", ""];
function Bc() {
  let e = _o.window.activeTextEditor;
  if (!e) {
    _o.window.showInformationMessage("No editor is active.");
    return;
  }
  let t = uc(e, e.selection.active);
  if (t) return Gv(e, t);
}
function Gv(e, t) {
  let n = t.parent,
    r = "";
  for (let s of Uc) if (t.name.startsWith(s)) {
    r = s;
    break;
  }
  let i = t.name.substr(r.length),
    o = t.value;
  return e.edit(s => {
    Uc.forEach(a => {
      if (a === r) return;
      let l = Yt(n, a + i);
      if (l) {
        let u = J(e.document, l.valueToken.start, l.valueToken.end);
        s.replace(u, o);
      }
    });
  });
}
pe();
function qc(e) {
  ac(), Mc(e), Xn(), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.wrapWithAbbreviation", t => {
    dc(t);
  })), e.subscriptions.push(q.commands.registerCommand("emmet.expandAbbreviation", t => {
    pc(t);
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.removeTag", () => gc())), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.updateTag", t => t && typeof t == "string" ? wo(t) : wo(void 0))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.matchTag", () => {
    bc();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.balanceOut", () => {
    xc();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.balanceIn", () => {
    wc();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.splitJoinTag", () => Sc())), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.mergeLines", () => {
    Ec();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.toggleComment", () => {
    Tc();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.nextEditPoint", () => {
    Eo("next");
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.prevEditPoint", () => {
    Eo("prev");
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.selectNextItem", () => {
    Co("next");
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.selectPrevItem", () => {
    Co("prev");
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.evaluateMathExpression", () => {
    zc();
  })), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.incrementNumberByOneTenth", () => nt(.1))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.incrementNumberByOne", () => nt(1))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.incrementNumberByTen", () => nt(10))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.decrementNumberByOneTenth", () => nt(-.1))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.decrementNumberByOne", () => nt(-1))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.decrementNumberByTen", () => nt(-10))), e.subscriptions.push(q.commands.registerCommand("editor.emmet.action.reflectCSSValue", () => Bc())), e.subscriptions.push(q.commands.registerCommand("workbench.action.showEmmetCommands", () => {
    q.commands.executeCommand("workbench.action.quickOpen", ">Emmet: ");
  })), e.subscriptions.push(q.workspace.onDidChangeConfiguration(t => {
    (t.affectsConfiguration("emmet.includeLanguages") || t.affectsConfiguration("emmet.useInlineCompletions")) && Mc(e), t.affectsConfiguration("emmet.extensionsPath") && Xn();
  })), e.subscriptions.push(q.workspace.onDidSaveTextDocument(t => {
    let n = fc(t.fileName);
    n.startsWith("snippets") && n.endsWith(".json") && Xn(!0);
  })), e.subscriptions.push(q.workspace.onDidOpenTextDocument(t => {
    let n = Ne(t.languageId, {}, []) ?? "",
      r = tr();
    (r.markup.includes(n) || r.stylesheet.includes(n)) && Qs(t);
  })), e.subscriptions.push(q.workspace.onDidCloseTextDocument(t => {
    let n = Ne(t.languageId, {}, []) ?? "",
      r = tr();
    (r.markup.includes(n) || r.stylesheet.includes(n)) && Js(t);
  }));
}
var Tt = new Map(),
  nn = [];
function Mc(e) {
  Qv();
  let t = new nr(),
    n = {
      async provideInlineCompletionItems(o, s, a, l) {
        let u = await t.provideCompletionItems(o, s, l, {
          triggerCharacter: void 0,
          triggerKind: q.CompletionTriggerKind.Invoke
        });
        if (!u) return;
        let c = u.items[0];
        if (!c) return;
        let f = c.range;
        if (o.getText(f) === c.label) return [{
          insertText: c.insertText,
          filterText: c.label,
          range: f
        }];
      }
    },
    r = q.workspace.getConfiguration("emmet").get("useInlineCompletions"),
    i = yt();
  Object.keys(i).forEach(o => {
    if (Tt.has(o) && Tt.get(o) === i[o]) return;
    if (r) {
      let a = q.languages.registerInlineCompletionItemProvider({
        language: o,
        scheme: "*"
      }, n);
      nn.push(a);
    }
    let s = q.languages.registerCompletionItemProvider({
      language: o,
      scheme: "*"
    }, t, ...Jt[i[o]]);
    nn.push(s), Tt.set(o, i[o]);
  }), Object.keys(Jt).forEach(o => {
    if (!Tt.has(o)) {
      if (r) {
        let a = q.languages.registerInlineCompletionItemProvider({
          language: o,
          scheme: "*"
        }, n);
        nn.push(a);
      }
      let s = q.languages.registerCompletionItemProvider({
        language: o,
        scheme: "*"
      }, t, ...Jt[o]);
      nn.push(s), Tt.set(o, o);
    }
  });
}
function Qv() {
  Tt.clear();
  let e;
  for (; e = nn.pop();) e.dispose();
}
le();
function Ox(e) {
  e.subscriptions.push(Ur.commands.registerCommand("editor.emmet.action.updateImageSize", () => Promise.resolve().then(() => (Bf(), Uf)).then(t => t.updateImageSize()))), sc(Ur.Uri.file((0, Mf.homedir)())), qc(e);
}
0 && (module.exports = {
  activate
});