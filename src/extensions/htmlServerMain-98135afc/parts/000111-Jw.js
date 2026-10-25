function Jw(t, e, n) {
  let i = t.getText(),
    r = !0,
    s = 0,
    a = n.tabSize || 4;
  if (e) {
    let c = t.offsetAt(e.start),
      h = c;
    for (; h > 0 && Kw(i, h - 1);) h--;
    h === 0 || Gw(i, h - 1) ? c = h : h < c && (c = h + 1);
    let d = t.offsetAt(e.end),
      u = d;
    for (; u < i.length && Kw(i, u);) u++;
    (u === i.length || Gw(i, u)) && (d = u), e = te.create(t.positionAt(c), t.positionAt(d));
    let b = i.substring(0, c);
    if (new RegExp(/.*[<][^>]*$/).test(b)) return i = i.substring(c, d), [{
      range: e,
      newText: i
    }];
    if (r = d === i.length, i = i.substring(c, d), c !== 0) {
      let M = t.offsetAt(be.create(e.start.line, 0));
      s = lC(t.getText(), M, n);
    }
  } else e = te.create(be.create(0, 0), t.positionAt(i.length));
  let l = {
      indent_size: a,
      indent_char: n.insertSpaces ? " " : "	",
      indent_empty_lines: It(n, "indentEmptyLines", !1),
      wrap_line_length: It(n, "wrapLineLength", 120),
      unformatted: $u(n, "unformatted", void 0),
      content_unformatted: $u(n, "contentUnformatted", void 0),
      indent_inner_html: It(n, "indentInnerHtml", !1),
      preserve_newlines: It(n, "preserveNewLines", !0),
      max_preserve_newlines: It(n, "maxPreserveNewLines", 32786),
      indent_handlebars: It(n, "indentHandlebars", !1),
      end_with_newline: r && It(n, "endWithNewline", !1),
      extra_liners: $u(n, "extraLiners", void 0),
      wrap_attributes: It(n, "wrapAttributes", "auto"),
      wrap_attributes_indent_size: It(n, "wrapAttributesIndentSize", void 0),
      eol: `
`,
      indent_scripts: It(n, "indentScripts", "normal"),
      templating: oC(n, "all"),
      unformatted_content_delimiter: It(n, "unformattedContentDelimiter", "")
    },
    o = $w(aC(i), l);
  if (s > 0) {
    let c = n.insertSpaces ? Hu(" ", a * s) : Hu("	", s);
    o = o.split(`
`).join(`
` + c), e.start.character === 0 && (o = c + o);
  }
  return [{
    range: e,
    newText: o
  }];
}
function aC(t) {
  return t.replace(/^\s+/, "");
}
function It(t, e, n) {
  if (t && t.hasOwnProperty(e)) {
    let i = t[e];
    if (i !== null) return i;
  }
  return n;
}
function $u(t, e, n) {
  let i = It(t, e, null);
  return typeof i == "string" ? i.length > 0 ? i.split(",").map(r => r.trim().toLowerCase()) : [] : n;
}
function oC(t, e) {
  let n = It(t, "templating", e);
  return n === !0 ? ["auto"] : n === !1 || n === e || Array.isArray(n) === !1 ? ["none"] : n;
}
function lC(t, e, n) {
  let i = e,
    r = 0,
    s = n.tabSize || 4;
  for (; i < t.length;) {
    let a = t.charAt(i);
    if (a === " ") r++;else if (a === "	") r += s;else break;
    i++;
  }
  return Math.floor(r / s);
}
function Gw(t, e) {
  return `\r
`.indexOf(t.charAt(e)) !== -1;
}
function Kw(t, e) {
  return " 	".indexOf(t.charAt(e)) !== -1;
}
var Yw = J(() => {
  "use strict";

  Ct();
  Vw();
  Gr();
});
function Vu(t) {
  let e = t[0],
    n = t[t.length - 1];
  return e === n && (e === "'" || e === '"') && (t = t.substring(1, t.length - 1)), t;
}
function cC(t, e) {
  return !t.length || e === "handlebars" && /{{|}}/.test(t) ? !1 : /\b(w[\w\d+.-]*:\/\/)?[^\s()<>]+(?:\([\w\d]+\)|([^[:punct:]\s]|\/?))/.test(t);
}
function hC(t, e, n, i) {
  if (/^\s*javascript\:/i.test(e) || /[\n\r]/.test(e)) return;
  e = e.replace(/^\s*/g, "");
  let r = e.match(/^(\w[\w\d+.-]*):/);
  if (r) {
    let s = r[1].toLowerCase();
    return s === "http" || s === "https" || s === "file" ? e : void 0;
  }
  return /^\#/i.test(e) ? t + e : /^\/\//i.test(e) ? (tn(t, "https://") ? "https" : "http") + ":" + e.replace(/^\s*/g, "") : n ? n.resolveReference(e, i || t) : e;
}
function dC(t, e, n, i, r, s) {
  let a = Vu(n);
  if (!cC(a, t.languageId)) return;
  a.length < n.length && (i++, r--);
  let l = hC(t.uri, a, e, s);
  if (!l) return;
  let o = pC(l, t);
  return {
    range: te.create(t.positionAt(i), t.positionAt(r)),
    target: o
  };
}
function pC(t, e) {
  try {
    let n = Ut.parse(t);
    return n.scheme === "file" && n.query && (n = n.with({
      query: null
    }), t = n.toString(!0)), n.scheme === "file" && n.fragment && !(t.startsWith(e.uri) && t.charCodeAt(e.uri.length) === uC) ? n.with({
      fragment: null
    }).toString(!0) : t;
  } catch {
    return;
  }
}
var uC,
  Rl,
  Xw = J(() => {
    "use strict";

    On();
    Gr();
    Hr();
    Ct();
    uC = 35;
    Rl = class {
      constructor(e) {
        this.dataManager = e;
      }
      findDocumentLinks(e, n) {
        let i = [],
          r = Ve(e.getText(), 0),
          s = r.scan(),
          a,
          l,
          o = !1,
          c,
          h = {};
        for (; s !== U.EOS;) {
          switch (s) {
            case U.StartTag:
              l = r.getTokenText().toLowerCase(), c || (o = l === "base");
              break;
            case U.AttributeName:
              a = r.getTokenText().toLowerCase();
              break;
            case U.AttributeValue:
              if (l && a && this.dataManager.isPathAttribute(l, a)) {
                let d = r.getTokenText();
                if (!o) {
                  let u = dC(e, n, d, r.getTokenOffset(), r.getTokenEnd(), c);
                  u && i.push(u);
                }
                o && typeof c > "u" && (c = Vu(d), c && n && (c = n.resolveReference(c, e.uri))), o = !1, a = void 0;
              } else if (a === "id") {
                let d = Vu(r.getTokenText());
                h[d] = r.getTokenOffset();
              }
              break;
          }
          s = r.scan();
        }
        for (let d of i) {
          let u = e.uri + "#";
          if (d.target && tn(d.target, u)) {
            let b = d.target.substring(u.length),
              M = h[b];
            if (M !== void 0) {
              let y = e.positionAt(M);
              d.target = `${u}${y.line + 1},${y.character + 1}`;
            } else d.target = e.uri;
          }
        }
        return i;
      }
    };
  });
function t_(t, e, n) {
  let i = t.offsetAt(e),
    r = n.findNodeAt(i);
  if (!r.tag) return [];
  let s = [],
    a = e_(U.StartTag, t, r.start),
    l = typeof r.endTagStart == "number" && e_(U.EndTag, t, r.endTagStart);
  return (a && Qw(a, e) || l && Qw(l, e)) && (a && s.push({
    kind: Et.Read,
    range: a
  }), l && s.push({
    kind: Et.Read,
    range: l
  })), s;
}
function Zw(t, e) {
  return t.line < e.line || t.line === e.line && t.character <= e.character;
}
function Qw(t, e) {
  return Zw(t.start, e) && Zw(e, t.end);
}
function e_(t, e, n) {
  let i = Ve(e.getText(), n),
    r = i.scan();
  for (; r !== U.EOS && r !== t;) r = i.scan();
  return r !== U.EOS ? {
    start: e.positionAt(i.getTokenOffset()),
    end: e.positionAt(i.getTokenEnd())
  } : null;
}
var n_ = J(() => {
  "use strict";

  On();
  Ct();
});
function i_(t, e) {
  let n = [],
    i = Gu(t, e);
  for (let s of i) r(s, void 0);
  return n;
  function r(s, a) {
    let l = Ci.create(s.name, s.kind, s.range, t.uri, a?.name);
    if (l.containerName ?? (l.containerName = ""), n.push(l), s.children) for (let o of s.children) r(o, s);
  }
}
function Gu(t, e) {
  let n = [];
  return e.roots.forEach(i => {
    r_(t, i, n);
  }), n;
}
function r_(t, e, n) {
  let i = mC(e),
    r = te.create(t.positionAt(e.start), t.positionAt(e.end)),
    s = Ai.create(i, void 0, dt.Field, r, r);
  n.push(s), e.children.forEach(a => {
    s.children ?? (s.children = []), r_(t, a, s.children);
  });
}
function mC(t) {
  let e = t.tag;
  if (t.attributes) {
    let n = t.attributes.id,
      i = t.attributes.class;
    n && (e += `#${n.replace(/[\"\']/g, "")}`), i && (e += i.replace(/[\"\']/g, "").split(/\s+/).map(r => `.${r}`).join(""));
  }
  return e || "?";
}
var s_ = J(() => {
  "use strict";

  Ct();
});
function a_(t, e, n, i) {
  let r = t.offsetAt(e),
    s = i.findNodeAt(r);
  if (!s.tag || !fC(s, r, s.tag)) return null;
  let a = [],
    l = {
      start: t.positionAt(s.start + 1),
      end: t.positionAt(s.start + 1 + s.tag.length)
    };
  if (a.push({
    range: l,
    newText: n
  }), s.endTagStart) {
    let c = {
      start: t.positionAt(s.endTagStart + 2),
      end: t.positionAt(s.endTagStart + 2 + s.tag.length)
    };
    a.push({
      range: c,
      newText: n
    });
  }
  return {
    changes: {
      [t.uri.toString()]: a
    }
  };
}
function fC(t, e, n) {
  return t.endTagStart && t.endTagStart + 2 <= e && e <= t.endTagStart + 2 + n.length ? !0 : t.start + 1 <= e && e <= t.start + 1 + n.length;
}
var o_ = J(() => {
  "use strict";
});
function l_(t, e, n) {
  let i = t.offsetAt(e),
    r = n.findNodeAt(i);
  if (!r.tag || !r.endTagStart) return null;
  if (r.start + 1 <= i && i <= r.start + 1 + r.tag.length) {
    let s = i - 1 - r.start + r.endTagStart + 2;
    return t.positionAt(s);
  }
  if (r.endTagStart + 2 <= i && i <= r.endTagStart + 2 + r.tag.length) {
    let s = i - 2 - r.endTagStart + r.start + 1;
    return t.positionAt(s);
  }
  return null;
}
var c_ = J(() => {
  "use strict";
});
function Ku(t, e, n) {
  let i = t.offsetAt(e),
    r = n.findNodeAt(i),
    s = r.tag ? r.tag.length : 0;
  return r.endTagStart && (r.start + 1 <= i && i <= r.start + 1 + s || r.endTagStart + 2 <= i && i <= r.endTagStart + 2 + s) ? [te.create(t.positionAt(r.start + 1), t.positionAt(r.start + 1 + s)), te.create(t.positionAt(r.endTagStart + 2), t.positionAt(r.endTagStart + 2 + s))] : null;
}
var h_ = J(() => {
  "use strict";

  Ct();
});
var Il,
  d_ = J(() => {
    "use strict";

    Ct();
    On();
    Il = class {
      constructor(e) {
        this.dataManager = e;
      }
      limitRanges(e, n) {
        e = e.sort((d, u) => {
          let b = d.startLine - u.startLine;
          return b === 0 && (b = d.endLine - u.endLine), b;
        });
        let i,
          r = [],
          s = [],
          a = [],
          l = (d, u) => {
            s[d] = u, u < 30 && (a[u] = (a[u] || 0) + 1);
          };
        for (let d = 0; d < e.length; d++) {
          let u = e[d];
          if (!i) i = u, l(d, 0);else if (u.startLine > i.startLine) {
            if (u.endLine <= i.endLine) r.push(i), i = u, l(d, r.length);else if (u.startLine > i.endLine) {
              do i = r.pop(); while (i && u.startLine > i.endLine);
              i && r.push(i), i = u, l(d, r.length);
            }
          }
        }
        let o = 0,
          c = 0;
        for (let d = 0; d < a.length; d++) {
          let u = a[d];
          if (u) {
            if (u + o > n) {
              c = d;
              break;
            }
            o += u;
          }
        }
        let h = [];
        for (let d = 0; d < e.length; d++) {
          let u = s[d];
          typeof u == "number" && (u < c || u === c && o++ < n) && h.push(e[d]);
        }
        return h;
      }
      getFoldingRanges(e, n) {
        let i = Ve(e.getText()),
          r = i.scan(),
          s = [],
          a = [],
          l = null,
          o = -1,
          c;
        function h(u) {
          s.push(u), o = u.startLine;
        }
        for (; r !== U.EOS;) {
          switch (r) {
            case U.StartTag:
              {
                let u = i.getTokenText(),
                  b = e.positionAt(i.getTokenOffset()).line;
                a.push({
                  startLine: b,
                  tagName: u
                }), l = u;
                break;
              }
            case U.EndTag:
              {
                l = i.getTokenText();
                break;
              }
            case U.StartTagClose:
              if (!l || (c ?? (c = this.dataManager.getVoidElements(e.languageId)), !this.dataManager.isVoidElement(l, c))) break;
            case U.EndTagClose:
            case U.StartTagSelfClose:
              {
                let u = a.length - 1;
                for (; u >= 0 && a[u].tagName !== l;) u--;
                if (u >= 0) {
                  let b = a[u];
                  a.length = u;
                  let M = e.positionAt(i.getTokenOffset()).line,
                    y = b.startLine,
                    P = M - 1;
                  P > y && o !== y && h({
                    startLine: y,
                    endLine: P
                  });
                }
                break;
              }
            case U.Comment:
              {
                let u = e.positionAt(i.getTokenOffset()).line,
                  M = i.getTokenText().match(/^\s*#(region\b)|(endregion\b)/);
                if (M) {
                  if (M[1]) a.push({
                    startLine: u,
                    tagName: ""
                  });else {
                    let y = a.length - 1;
                    for (; y >= 0 && a[y].tagName.length;) y--;
                    if (y >= 0) {
                      let P = a[y];
                      a.length = y;
                      let T = u;
                      u = P.startLine, T > u && o !== u && h({
                        startLine: u,
                        endLine: T,
                        kind: $n.Region
                      });
                    }
                  }
                } else {
                  let y = e.positionAt(i.getTokenOffset() + i.getTokenLength()).line;
                  u < y && h({
                    startLine: u,
                    endLine: y,
                    kind: $n.Comment
                  });
                }
                break;
              }
          }
          r = i.scan();
        }
        let d = n && n.rangeLimit || Number.MAX_VALUE;
        return s.length > d ? this.limitRanges(s, d) : s;
      }
    };
  });
var Pl,
  u_ = J(() => {
    "use strict";

    On();
    Ct();
    Pl = class {
      constructor(e) {
        this.htmlParser = e;
      }
      getSelectionRanges(e, n) {
        let i = this.htmlParser.parseDocument(e);
        return n.map(r => this.getSelectionRange(r, e, i));
      }
      getSelectionRange(e, n, i) {
        let r = this.getApplicableRanges(n, e, i),
          s,
          a;
        for (let l = r.length - 1; l >= 0; l--) {
          let o = r[l];
          (!s || o[0] !== s[0] || o[1] !== s[1]) && (a = Vt.create(te.create(n.positionAt(r[l][0]), n.positionAt(r[l][1])), a)), s = o;
        }
        return a || (a = Vt.create(te.create(e, e))), a;
      }
      getApplicableRanges(e, n, i) {
        let r = e.offsetAt(n),
          s = i.findNodeAt(r),
          a = this.getAllParentTagRanges(s);
        if (s.startTagEnd && !s.endTagStart) {
          if (s.startTagEnd !== s.end) return [[s.start, s.end]];
          let l = te.create(e.positionAt(s.startTagEnd - 2), e.positionAt(s.startTagEnd));
          return e.getText(l) === "/>" ? a.unshift([s.start + 1, s.startTagEnd - 2]) : a.unshift([s.start + 1, s.startTagEnd - 1]), a = this.getAttributeLevelRanges(e, s, r).concat(a), a;
        }
        return !s.startTagEnd || !s.endTagStart ? a : (a.unshift([s.start, s.end]), s.start < r && r < s.startTagEnd ? (a.unshift([s.start + 1, s.startTagEnd - 1]), a = this.getAttributeLevelRanges(e, s, r).concat(a), a) : s.startTagEnd <= r && r <= s.endTagStart ? (a.unshift([s.startTagEnd, s.endTagStart]), a) : (r >= s.endTagStart + 2 && a.unshift([s.endTagStart + 2, s.end - 1]), a));
      }
      getAllParentTagRanges(e) {
        let n = e,
          i = [];
        for (; n.parent;) n = n.parent, this.getNodeRanges(n).forEach(r => i.push(r));
        return i;
      }
      getNodeRanges(e) {
        return e.startTagEnd && e.endTagStart && e.startTagEnd < e.endTagStart ? [[e.startTagEnd, e.endTagStart], [e.start, e.end]] : [[e.start, e.end]];
      }
      getAttributeLevelRanges(e, n, i) {
        let r = te.create(e.positionAt(n.start), e.positionAt(n.end)),
          s = e.getText(r),
          a = i - n.start,
          l = Ve(s),
          o = l.scan(),
          c = n.start,
          h = [],
          d = !1,
          u = -1;
        for (; o !== U.EOS;) {
          switch (o) {
            case U.AttributeName:
              {
                if (a < l.getTokenOffset()) {
                  d = !1;
                  break;
                }
                a <= l.getTokenEnd() && h.unshift([l.getTokenOffset(), l.getTokenEnd()]), d = !0, u = l.getTokenOffset();
                break;
              }
            case U.AttributeValue:
              {
                if (!d) break;
                let b = l.getTokenText();
                if (a < l.getTokenOffset()) {
                  h.push([u, l.getTokenEnd()]);
                  break;
                }
                a >= l.getTokenOffset() && a <= l.getTokenEnd() && (h.unshift([l.getTokenOffset(), l.getTokenEnd()]), (b[0] === '"' && b[b.length - 1] === '"' || b[0] === "'" && b[b.length - 1] === "'") && a >= l.getTokenOffset() + 1 && a <= l.getTokenEnd() - 1 && h.unshift([l.getTokenOffset() + 1, l.getTokenEnd() - 1]), h.push([u, l.getTokenEnd()]));
                break;
              }
          }
          o = l.scan();
        }
        return h.map(b => [b[0] + c, b[1] + c]);
      }
    };
  });