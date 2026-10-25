function p$(r, e, a) {
  var {
    hskipBeforeAndAfter: s,
    addJot: l,
    cols: u,
    arraystretch: p,
    colSeparationType: m,
    autoTag: b,
    singleRow: g,
    emptySingleRow: _,
    maxNumCols: k,
    leqno: x
  } = e;
  if (r.gullet.beginGroup(), g || r.gullet.macros.set("\\cr", "\\\\\\relax"), !p) {
    var C = r.gullet.expandMacroAsText("\\arraystretch");
    if (C == null) p = 1;else if (p = parseFloat(C), !p || p < 0) throw new Fi("Invalid \\arraystretch: " + C);
  }
  r.gullet.beginGroup();
  var E = [],
    A = [E],
    $ = [],
    I = [],
    R = b != null ? [] : void 0;
  function M() {
    b && r.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  i(M, "beginRow");
  function P() {
    R && (r.gullet.macros.get("\\df@tag") ? (R.push(r.subparse([new J4("\\df@tag")])), r.gullet.macros.set("\\df@tag", void 0, !0)) : R.push(!!b && r.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (i(P, "endRow"), M(), I.push(Fzt(r));;) {
    var j = r.parseExpression(!1, g ? "\\end" : "\\\\");
    r.gullet.endGroup(), r.gullet.beginGroup();
    var L = {
      type: "ordgroup",
      mode: r.mode,
      body: j
    };
    a && (L = {
      type: "styling",
      mode: r.mode,
      style: a,
      body: [L]
    }), E.push(L);
    var z = r.fetch().text;
    if (z === "&") {
      if (k && E.length === k) {
        if (g || m) throw new Fi("Too many tab characters: &", r.nextToken);
        r.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
      }
      r.consume();
    } else if (z === "\\end") {
      P(), E.length === 1 && L.type === "styling" && L.body.length === 1 && L.body[0].type === "ordgroup" && L.body[0].body.length === 0 && (A.length > 1 || !_) && A.pop(), I.length < A.length + 1 && I.push([]);
      break;
    } else if (z === "\\\\") {
      r.consume();
      var B = void 0;
      r.gullet.future().text !== " " && (B = r.parseSizeGroup(!0)), $.push(B ? B.value : null), P(), I.push(Fzt(r)), E = [], A.push(E), M();
    } else throw new Fi("Expected & or \\\\ or \\cr or \\end", r.nextToken);
  }
  return r.gullet.endGroup(), r.gullet.endGroup(), {
    type: "array",
    mode: r.mode,
    addJot: l,
    arraystretch: p,
    body: A,
    cols: u,
    rowGaps: $,
    hskipBeforeAndAfter: s,
    hLinesBeforeRow: I,
    colSeparationType: m,
    tags: R,
    leqno: x
  };
}
function ZPe(r) {
  return r.slice(0, 1) === "d" ? "display" : "text";
}
function Ozt(r, e, a) {
  for (var s = Dg(r, e, !1), l = e.sizeMultiplier / a.sizeMultiplier, u = 0; u < s.length; u++) {
    var p = s[u].classes.indexOf("sizing");
    p < 0 ? Array.prototype.push.apply(s[u].classes, e.sizingClasses(a)) : s[u].classes[p + 1] === "reset-size" + e.size && (s[u].classes[p + 1] = "reset-size" + a.size), s[u].height *= l, s[u].depth *= l;
  }
  return a8(s);
}