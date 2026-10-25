var Ef = class {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || Yl;
    }
    space(e) {
      const n = this.rules.block.newline.exec(e);
      if (n && n[0].length > 0) return {
        type: "space",
        raw: n[0]
      };
    }
    code(e) {
      const n = this.rules.block.code.exec(e);
      if (n) {
        const a = n[0].replace(/^ {1,4}/gm, "");
        return {
          type: "code",
          raw: n[0],
          codeBlockStyle: "indented",
          text: this.options.pedantic ? a : n_(a, `
`)
        };
      }
    }
    fences(e) {
      const n = this.rules.block.fences.exec(e);
      if (n) {
        const a = n[0],
          r = rIe(a, n[3] || "");
        return {
          type: "code",
          raw: a,
          lang: n[2] ? n[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : n[2],
          text: r
        };
      }
    }
    heading(e) {
      const n = this.rules.block.heading.exec(e);
      if (n) {
        let a = n[2].trim();
        if (/#$/.test(a)) {
          const r = n_(a, "#");
          (this.options.pedantic || !r || / $/.test(r)) && (a = r.trim());
        }
        return {
          type: "heading",
          raw: n[0],
          depth: n[1].length,
          text: a,
          tokens: this.lexer.inline(a)
        };
      }
    }
    hr(e) {
      const n = this.rules.block.hr.exec(e);
      if (n) return {
        type: "hr",
        raw: n_(n[0], `
`)
      };
    }
    blockquote(e) {
      const n = this.rules.block.blockquote.exec(e);
      if (n) {
        let a = n_(n[0], `
`).split(`
`),
          r = "",
          s = "";
        const o = [];
        for (; a.length > 0;) {
          let i = !1;
          const l = [];
          let m;
          for (m = 0; m < a.length; m++) if (/^ {0,3}>/.test(a[m])) l.push(a[m]), i = !0;else if (!i) l.push(a[m]);else break;
          a = a.slice(m);
          const d = l.join(`
`),
            u = d.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
          r = r ? `${r}
${d}` : d, s = s ? `${s}
${u}` : u;
          const p = this.lexer.state.top;
          if (this.lexer.state.top = !0, this.lexer.blockTokens(u, o, !0), this.lexer.state.top = p, a.length === 0) break;
          const _ = o[o.length - 1];
          if (_?.type === "code") break;
          if (_?.type === "blockquote") {
            const g = _,
              v = g.raw + `
` + a.join(`
`),
              R = this.blockquote(v);
            o[o.length - 1] = R, r = r.substring(0, r.length - g.raw.length) + R.raw, s = s.substring(0, s.length - g.text.length) + R.text;
            break;
          } else if (_?.type === "list") {
            const g = _,
              v = g.raw + `
` + a.join(`
`),
              R = this.list(v);
            o[o.length - 1] = R, r = r.substring(0, r.length - _.raw.length) + R.raw, s = s.substring(0, s.length - g.raw.length) + R.raw, a = v.substring(o[o.length - 1].raw.length).split(`
`);
            continue;
          }
        }
        return {
          type: "blockquote",
          raw: r,
          tokens: o,
          text: s
        };
      }
    }
    list(e) {
      let n = this.rules.block.list.exec(e);
      if (n) {
        let a = n[1].trim();
        const r = a.length > 1,
          s = {
            type: "list",
            raw: "",
            ordered: r,
            start: r ? +a.slice(0, -1) : "",
            loose: !1,
            items: []
          };
        a = r ? `\\d{1,9}\\${a.slice(-1)}` : `\\${a}`, this.options.pedantic && (a = r ? a : "[*+-]");
        const o = new RegExp(`^( {0,3}${a})((?:[	 ][^\\n]*)?(?:\\n|$))`);
        let i = !1;
        for (; e;) {
          let l = !1,
            m = "",
            d = "";
          if (!(n = o.exec(e)) || this.rules.block.hr.test(e)) break;
          m = n[0], e = e.substring(m.length);
          let u = n[2].split(`
`, 1)[0].replace(/^\t+/, E => " ".repeat(3 * E.length)),
            p = e.split(`
`, 1)[0],
            _ = !u.trim(),
            g = 0;
          if (this.options.pedantic ? (g = 2, d = u.trimStart()) : _ ? g = n[1].length + 1 : (g = n[2].search(/[^ ]/), g = g > 4 ? 1 : g, d = u.slice(g), g += n[1].length), _ && /^ *$/.test(p) && (m += p + `
`, e = e.substring(p.length + 1), l = !0), !l) {
            const E = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
              S = new RegExp(`^ {0,${Math.min(3, g - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
              C = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:\`\`\`|~~~)`),
              I = new RegExp(`^ {0,${Math.min(3, g - 1)}}#`);
            for (; e;) {
              const M = e.split(`
`, 1)[0];
              if (p = M, this.options.pedantic && (p = p.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), C.test(p) || I.test(p) || E.test(p) || S.test(e)) break;
              if (p.search(/[^ ]/) >= g || !p.trim()) d += `
` + p.slice(g);else {
                if (_ || u.search(/[^ ]/) >= 4 || C.test(u) || I.test(u) || S.test(u)) break;
                d += `
` + p;
              }
              !_ && !p.trim() && (_ = !0), m += M + `
`, e = e.substring(M.length + 1), u = p.slice(g);
            }
          }
          s.loose || (i ? s.loose = !0 : /\n *\n *$/.test(m) && (i = !0));
          let v = null,
            R;
          this.options.gfm && (v = /^\[[ xX]\] /.exec(d), v && (R = v[0] !== "[ ] ", d = d.replace(/^\[[ xX]\] +/, ""))), s.items.push({
            type: "list_item",
            raw: m,
            task: !!v,
            checked: R,
            loose: !1,
            text: d,
            tokens: []
          }), s.raw += m;
        }
        s.items[s.items.length - 1].raw = s.items[s.items.length - 1].raw.trimEnd(), s.items[s.items.length - 1].text = s.items[s.items.length - 1].text.trimEnd(), s.raw = s.raw.trimEnd();
        for (let l = 0; l < s.items.length; l++) if (this.lexer.state.top = !1, s.items[l].tokens = this.lexer.blockTokens(s.items[l].text, []), !s.loose) {
          const m = s.items[l].tokens.filter(u => u.type === "space"),
            d = m.length > 0 && m.some(u => /\n.*\n/.test(u.raw));
          s.loose = d;
        }
        if (s.loose) for (let l = 0; l < s.items.length; l++) s.items[l].loose = !0;
        return s;
      }
    }
    html(e) {
      const n = this.rules.block.html.exec(e);
      if (n) return {
        type: "html",
        block: !0,
        raw: n[0],
        pre: n[1] === "pre" || n[1] === "script" || n[1] === "style",
        text: n[0]
      };
    }
    def(e) {
      const n = this.rules.block.def.exec(e);
      if (n) {
        const a = n[1].toLowerCase().replace(/\s+/g, " "),
          r = n[2] ? n[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
          s = n[3] ? n[3].substring(1, n[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : n[3];
        return {
          type: "def",
          tag: a,
          raw: n[0],
          href: r,
          title: s
        };
      }
    }
    table(e) {
      const n = this.rules.block.table.exec(e);
      if (!n || !/[:|]/.test(n[2])) return;
      const a = P8(n[1]),
        r = n[2].replace(/^\||\| *$/g, "").split("|"),
        s = n[3] && n[3].trim() ? n[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
        o = {
          type: "table",
          raw: n[0],
          header: [],
          align: [],
          rows: []
        };
      if (a.length === r.length) {
        for (const i of r) /^ *-+: *$/.test(i) ? o.align.push("right") : /^ *:-+: *$/.test(i) ? o.align.push("center") : /^ *:-+ *$/.test(i) ? o.align.push("left") : o.align.push(null);
        for (let i = 0; i < a.length; i++) o.header.push({
          text: a[i],
          tokens: this.lexer.inline(a[i]),
          header: !0,
          align: o.align[i]
        });
        for (const i of s) o.rows.push(P8(i, o.header.length).map((l, m) => ({
          text: l,
          tokens: this.lexer.inline(l),
          header: !1,
          align: o.align[m]
        })));
        return o;
      }
    }
    lheading(e) {
      const n = this.rules.block.lheading.exec(e);
      if (n) return {
        type: "heading",
        raw: n[0],
        depth: n[2].charAt(0) === "=" ? 1 : 2,
        text: n[1],
        tokens: this.lexer.inline(n[1])
      };
    }
    paragraph(e) {
      const n = this.rules.block.paragraph.exec(e);
      if (n) {
        const a = n[1].charAt(n[1].length - 1) === `
` ? n[1].slice(0, -1) : n[1];
        return {
          type: "paragraph",
          raw: n[0],
          text: a,
          tokens: this.lexer.inline(a)
        };
      }
    }
    text(e) {
      const n = this.rules.block.text.exec(e);
      if (n) return {
        type: "text",
        raw: n[0],
        text: n[0],
        tokens: this.lexer.inline(n[0])
      };
    }
    escape(e) {
      const n = this.rules.inline.escape.exec(e);
      if (n) return {
        type: "escape",
        raw: n[0],
        text: lr(n[1])
      };
    }
    tag(e) {
      const n = this.rules.inline.tag.exec(e);
      if (n) return !this.lexer.state.inLink && /^<a /i.test(n[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(n[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(n[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(n[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: n[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: n[0]
      };
    }
    link(e) {
      const n = this.rules.inline.link.exec(e);
      if (n) {
        const a = n[2].trim();
        if (!this.options.pedantic && /^</.test(a)) {
          if (!/>$/.test(a)) return;
          const o = n_(a.slice(0, -1), "\\");
          if ((a.length - o.length) % 2 === 0) return;
        } else {
          const o = tIe(n[2], "()");
          if (o > -1) {
            const l = (n[0].indexOf("!") === 0 ? 5 : 4) + n[1].length + o;
            n[2] = n[2].substring(0, o), n[0] = n[0].substring(0, l).trim(), n[3] = "";
          }
        }
        let r = n[2],
          s = "";
        if (this.options.pedantic) {
          const o = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(r);
          o && (r = o[1], s = o[3]);
        } else s = n[3] ? n[3].slice(1, -1) : "";
        return r = r.trim(), /^</.test(r) && (this.options.pedantic && !/>$/.test(a) ? r = r.slice(1) : r = r.slice(1, -1)), b8(n, {
          href: r && r.replace(this.rules.inline.anyPunctuation, "$1"),
          title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
        }, n[0], this.lexer);
      }
    }
    reflink(e, n) {
      let a;
      if ((a = this.rules.inline.reflink.exec(e)) || (a = this.rules.inline.nolink.exec(e))) {
        const r = (a[2] || a[1]).replace(/\s+/g, " "),
          s = n[r.toLowerCase()];
        if (!s) {
          const o = a[0].charAt(0);
          return {
            type: "text",
            raw: o,
            text: o
          };
        }
        return b8(a, s, a[0], this.lexer);
      }
    }
    emStrong(e, n, a = "") {
      let r = this.rules.inline.emStrongLDelim.exec(e);
      if (!r || r[3] && a.match(/[\p{L}\p{N}]/u)) return;
      if (!(r[1] || r[2] || "") || !a || this.rules.inline.punctuation.exec(a)) {
        const o = [...r[0]].length - 1;
        let i,
          l,
          m = o,
          d = 0;
        const u = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (u.lastIndex = 0, n = n.slice(-1 * e.length + o); (r = u.exec(n)) != null;) {
          if (i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !i) continue;
          if (l = [...i].length, r[3] || r[4]) {
            m += l;
            continue;
          } else if ((r[5] || r[6]) && o % 3 && !((o + l) % 3)) {
            d += l;
            continue;
          }
          if (m -= l, m > 0) continue;
          l = Math.min(l, l + m + d);
          const p = [...r[0]][0].length,
            _ = e.slice(0, o + r.index + p + l);
          if (Math.min(o, l) % 2) {
            const v = _.slice(1, -1);
            return {
              type: "em",
              raw: _,
              text: v,
              tokens: this.lexer.inlineTokens(v)
            };
          }
          const g = _.slice(2, -2);
          return {
            type: "strong",
            raw: _,
            text: g,
            tokens: this.lexer.inlineTokens(g)
          };
        }
      }
    }
    codespan(e) {
      const n = this.rules.inline.code.exec(e);
      if (n) {
        let a = n[2].replace(/\n/g, " ");
        const r = /[^ ]/.test(a),
          s = /^ /.test(a) && / $/.test(a);
        return r && s && (a = a.substring(1, a.length - 1)), a = lr(a, !0), {
          type: "codespan",
          raw: n[0],
          text: a
        };
      }
    }
    br(e) {
      const n = this.rules.inline.br.exec(e);
      if (n) return {
        type: "br",
        raw: n[0]
      };
    }
    del(e) {
      const n = this.rules.inline.del.exec(e);
      if (n) return {
        type: "del",
        raw: n[0],
        text: n[2],
        tokens: this.lexer.inlineTokens(n[2])
      };
    }
    autolink(e) {
      const n = this.rules.inline.autolink.exec(e);
      if (n) {
        let a, r;
        return n[2] === "@" ? (a = lr(n[1]), r = "mailto:" + a) : (a = lr(n[1]), r = a), {
          type: "link",
          raw: n[0],
          text: a,
          href: r,
          tokens: [{
            type: "text",
            raw: a,
            text: a
          }]
        };
      }
    }
    url(e) {
      let n;
      if (n = this.rules.inline.url.exec(e)) {
        let a, r;
        if (n[2] === "@") a = lr(n[0]), r = "mailto:" + a;else {
          let s;
          do s = n[0], n[0] = this.rules.inline._backpedal.exec(n[0])?.[0] ?? ""; while (s !== n[0]);
          a = lr(n[0]), n[1] === "www." ? r = "http://" + n[0] : r = n[0];
        }
        return {
          type: "link",
          raw: n[0],
          text: a,
          href: r,
          tokens: [{
            type: "text",
            raw: a,
            text: a
          }]
        };
      }
    }
    inlineText(e) {
      const n = this.rules.inline.text.exec(e);
      if (n) {
        let a;
        return this.lexer.state.inRawBlock ? a = n[0] : a = lr(n[0]), {
          type: "text",
          raw: n[0],
          text: a
        };
      }
    }
  },
  sIe = /^(?: *(?:\n|$))+/,
  oIe = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/,
  iIe = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,
  a_ = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
  lIe = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,
  D8 = /(?:[*+-]|\d{1,9}[.)])/,
  U8 = Kn(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, D8).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(),
  GM = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,
  mIe = /^[^\n]+/,
  xM = /(?!\s*\])(?:\\.|[^\[\]\\])+/,
  cIe = Kn(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", xM).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),
  dIe = Kn(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, D8).getRegex(),
  Rf = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",
  BM = /<!--(?:-?>|[\s\S]*?(?:-->|$))/,
  uIe = Kn("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", BM).replace("tag", Rf).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),
  w8 = Kn(GM).replace("hr", a_).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Rf).getRegex(),
  pIe = Kn(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", w8).getRegex(),
  FM = {
    blockquote: pIe,
    code: oIe,
    def: cIe,
    fences: iIe,
    heading: lIe,
    hr: a_,
    html: uIe,
    lheading: U8,
    list: dIe,
    newline: sIe,
    paragraph: w8,
    table: e_,
    text: mIe
  },
  L8 = Kn("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", a_).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Rf).getRegex(),
  _Ie = {
    ...FM,
    table: L8,
    paragraph: Kn(GM).replace("hr", a_).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", L8).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Rf).getRegex()
  },
  TIe = {
    ...FM,
    html: Kn(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", BM).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: e_,
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: Kn(GM).replace("hr", a_).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", U8).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
  },
  G8 = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
  gIe = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,
  x8 = /^( {2,}|\\)\n(?!\s*$)/,
  kIe = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,
  t_ = "\\p{P}\\p{S}",
  vIe = Kn(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, t_).getRegex(),
  hIe = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g,
  fIe = Kn(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, t_).getRegex(),
  EIe = Kn("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, t_).getRegex(),
  RIe = Kn("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, t_).getRegex(),
  SIe = Kn(/\\([punct])/, "gu").replace(/punct/g, t_).getRegex(),
  yIe = Kn(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),
  CIe = Kn(BM).replace("(?:-->|$)", "-->").getRegex(),
  IIe = Kn("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", CIe).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),
  Sf = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,
  AIe = Kn(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", Sf).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),
  B8 = Kn(/^!?\[(label)\]\[(ref)\]/).replace("label", Sf).replace("ref", xM).getRegex(),
  F8 = Kn(/^!?\[(ref)\](?:\[\])?/).replace("ref", xM).getRegex(),
  NIe = Kn("reflink|nolink(?!\\()", "g").replace("reflink", B8).replace("nolink", F8).getRegex(),
  qM = {
    _backpedal: e_,
    anyPunctuation: SIe,
    autolink: yIe,
    blockSkip: hIe,
    br: x8,
    code: gIe,
    del: e_,
    emStrongLDelim: fIe,
    emStrongRDelimAst: EIe,
    emStrongRDelimUnd: RIe,
    escape: G8,
    link: AIe,
    nolink: F8,
    punctuation: vIe,
    reflink: B8,
    reflinkSearch: NIe,
    tag: IIe,
    text: kIe,
    url: e_
  },
  MIe = {
    ...qM,
    link: Kn(/^!?\[(label)\]\((.*?)\)/).replace("label", Sf).getRegex(),
    reflink: Kn(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Sf).getRegex()
  },
  HM = {
    ...qM,
    escape: Kn(G8).replace("])", "~|])").getRegex(),
    url: Kn(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
    _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
    text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
  },
  OIe = {
    ...HM,
    br: Kn(x8).replace("{2,}", "*").getRegex(),
    text: Kn(HM.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
  },
  yf = {
    normal: FM,
    gfm: _Ie,
    pedantic: TIe
  },
  r_ = {
    normal: qM,
    gfm: HM,
    breaks: OIe,
    pedantic: MIe
  },
  jl = class R2 {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(n) {
      this.tokens = [], this.tokens.links = Object.create(null), this.options = n || Yl, this.options.tokenizer = this.options.tokenizer || new Ef(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
        inLink: !1,
        inRawBlock: !1,
        top: !0
      };
      const a = {
        block: yf.normal,
        inline: r_.normal
      };
      this.options.pedantic ? (a.block = yf.pedantic, a.inline = r_.pedantic) : this.options.gfm && (a.block = yf.gfm, this.options.breaks ? a.inline = r_.breaks : a.inline = r_.gfm), this.tokenizer.rules = a;
    }
    static get rules() {
      return {
        block: yf,
        inline: r_
      };
    }
    static lex(n, a) {
      return new R2(a).lex(n);
    }
    static lexInline(n, a) {
      return new R2(a).inlineTokens(n);
    }
    lex(n) {
      n = n.replace(/\r\n|\r/g, `
`), this.blockTokens(n, this.tokens);
      for (let a = 0; a < this.inlineQueue.length; a++) {
        const r = this.inlineQueue[a];
        this.inlineTokens(r.src, r.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(n, a = [], r = !1) {
      this.options.pedantic ? n = n.replace(/\t/g, "    ").replace(/^ +$/gm, "") : n = n.replace(/^( *)(\t+)/gm, (l, m, d) => m + "    ".repeat(d.length));
      let s, o, i;
      for (; n;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(l => (s = l.call({
        lexer: this
      }, n, a)) ? (n = n.substring(s.raw.length), a.push(s), !0) : !1))) {
        if (s = this.tokenizer.space(n)) {
          n = n.substring(s.raw.length), s.raw.length === 1 && a.length > 0 ? a[a.length - 1].raw += `
` : a.push(s);
          continue;
        }
        if (s = this.tokenizer.code(n)) {
          n = n.substring(s.raw.length), o = a[a.length - 1], o && (o.type === "paragraph" || o.type === "text") ? (o.raw += `
` + s.raw, o.text += `
` + s.text, this.inlineQueue[this.inlineQueue.length - 1].src = o.text) : a.push(s);
          continue;
        }
        if (s = this.tokenizer.fences(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.heading(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.hr(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.blockquote(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.list(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.html(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.def(n)) {
          n = n.substring(s.raw.length), o = a[a.length - 1], o && (o.type === "paragraph" || o.type === "text") ? (o.raw += `
` + s.raw, o.text += `
` + s.raw, this.inlineQueue[this.inlineQueue.length - 1].src = o.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
            href: s.href,
            title: s.title
          });
          continue;
        }
        if (s = this.tokenizer.table(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (s = this.tokenizer.lheading(n)) {
          n = n.substring(s.raw.length), a.push(s);
          continue;
        }
        if (i = n, this.options.extensions && this.options.extensions.startBlock) {
          let l = 1 / 0;
          const m = n.slice(1);
          let d;
          this.options.extensions.startBlock.forEach(u => {
            d = u.call({
              lexer: this
            }, m), typeof d == "number" && d >= 0 && (l = Math.min(l, d));
          }), l < 1 / 0 && l >= 0 && (i = n.substring(0, l + 1));
        }
        if (this.state.top && (s = this.tokenizer.paragraph(i))) {
          o = a[a.length - 1], r && o?.type === "paragraph" ? (o.raw += `
` + s.raw, o.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = o.text) : a.push(s), r = i.length !== n.length, n = n.substring(s.raw.length);
          continue;
        }
        if (s = this.tokenizer.text(n)) {
          n = n.substring(s.raw.length), o = a[a.length - 1], o && o.type === "text" ? (o.raw += `
` + s.raw, o.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = o.text) : a.push(s);
          continue;
        }
        if (n) {
          const l = "Infinite loop on byte: " + n.charCodeAt(0);
          if (this.options.silent) {
            console.error(l);
            break;
          } else throw new Error(l);
        }
      }
      return this.state.top = !0, a;
    }
    inline(n, a = []) {
      return this.inlineQueue.push({
        src: n,
        tokens: a
      }), a;
    }
    inlineTokens(n, a = []) {
      let r,
        s,
        o,
        i = n,
        l,
        m,
        d;
      if (this.tokens.links) {
        const u = Object.keys(this.tokens.links);
        if (u.length > 0) for (; (l = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null;) u.includes(l[0].slice(l[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (l = this.tokenizer.rules.inline.blockSkip.exec(i)) != null;) i = i.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      for (; (l = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null;) i = i.slice(0, l.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; n;) if (m || (d = ""), m = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(u => (r = u.call({
        lexer: this
      }, n, a)) ? (n = n.substring(r.raw.length), a.push(r), !0) : !1))) {
        if (r = this.tokenizer.escape(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.tag(n)) {
          n = n.substring(r.raw.length), s = a[a.length - 1], s && r.type === "text" && s.type === "text" ? (s.raw += r.raw, s.text += r.text) : a.push(r);
          continue;
        }
        if (r = this.tokenizer.link(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.reflink(n, this.tokens.links)) {
          n = n.substring(r.raw.length), s = a[a.length - 1], s && r.type === "text" && s.type === "text" ? (s.raw += r.raw, s.text += r.text) : a.push(r);
          continue;
        }
        if (r = this.tokenizer.emStrong(n, i, d)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.codespan(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.br(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.del(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (r = this.tokenizer.autolink(n)) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (!this.state.inLink && (r = this.tokenizer.url(n))) {
          n = n.substring(r.raw.length), a.push(r);
          continue;
        }
        if (o = n, this.options.extensions && this.options.extensions.startInline) {
          let u = 1 / 0;
          const p = n.slice(1);
          let _;
          this.options.extensions.startInline.forEach(g => {
            _ = g.call({
              lexer: this
            }, p), typeof _ == "number" && _ >= 0 && (u = Math.min(u, _));
          }), u < 1 / 0 && u >= 0 && (o = n.substring(0, u + 1));
        }
        if (r = this.tokenizer.inlineText(o)) {
          n = n.substring(r.raw.length), r.raw.slice(-1) !== "_" && (d = r.raw.slice(-1)), m = !0, s = a[a.length - 1], s && s.type === "text" ? (s.raw += r.raw, s.text += r.text) : a.push(r);
          continue;
        }
        if (n) {
          const u = "Infinite loop on byte: " + n.charCodeAt(0);
          if (this.options.silent) {
            console.error(u);
            break;
          } else throw new Error(u);
        }
      }
      return a;
    }
  },
  Cf = class {
    options;
    parser;
    constructor(e) {
      this.options = e || Yl;
    }
    space(e) {
      return "";
    }
    code({
      text: e,
      lang: n,
      escaped: a
    }) {
      const r = (n || "").match(/^\S*/)?.[0],
        s = e.replace(/\n$/, "") + `
`;
      return r ? '<pre><code class="language-' + lr(r) + '">' + (a ? s : lr(s, !0)) + `</code></pre>
` : "<pre><code>" + (a ? s : lr(s, !0)) + `</code></pre>
`;
    }
    blockquote({
      tokens: e
    }) {
      return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
    }
    html({
      text: e
    }) {
      return e;
    }
    heading({
      tokens: e,
      depth: n
    }) {
      return `<h${n}>${this.parser.parseInline(e)}</h${n}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      const n = e.ordered,
        a = e.start;
      let r = "";
      for (let i = 0; i < e.items.length; i++) {
        const l = e.items[i];
        r += this.listitem(l);
      }
      const s = n ? "ol" : "ul",
        o = n && a !== 1 ? ' start="' + a + '"' : "";
      return "<" + s + o + `>
` + r + "</" + s + `>
`;
    }
    listitem(e) {
      let n = "";
      if (e.task) {
        const a = this.checkbox({
          checked: !!e.checked
        });
        e.loose ? e.tokens.length > 0 && e.tokens[0].type === "paragraph" ? (e.tokens[0].text = a + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = a + " " + e.tokens[0].tokens[0].text)) : e.tokens.unshift({
          type: "text",
          raw: a + " ",
          text: a + " "
        }) : n += a + " ";
      }
      return n += this.parser.parse(e.tokens, !!e.loose), `<li>${n}</li>
`;
    }
    checkbox({
      checked: e
    }) {
      return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
    }
    paragraph({
      tokens: e
    }) {
      return `<p>${this.parser.parseInline(e)}</p>
`;
    }
    table(e) {
      let n = "",
        a = "";
      for (let s = 0; s < e.header.length; s++) a += this.tablecell(e.header[s]);
      n += this.tablerow({
        text: a
      });
      let r = "";
      for (let s = 0; s < e.rows.length; s++) {
        const o = e.rows[s];
        a = "";
        for (let i = 0; i < o.length; i++) a += this.tablecell(o[i]);
        r += this.tablerow({
          text: a
        });
      }
      return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + n + `</thead>
` + r + `</table>
`;
    }
    tablerow({
      text: e
    }) {
      return `<tr>
${e}</tr>
`;
    }
    tablecell(e) {
      const n = this.parser.parseInline(e.tokens),
        a = e.header ? "th" : "td";
      return (e.align ? `<${a} align="${e.align}">` : `<${a}>`) + n + `</${a}>
`;
    }
    strong({
      tokens: e
    }) {
      return `<strong>${this.parser.parseInline(e)}</strong>`;
    }
    em({
      tokens: e
    }) {
      return `<em>${this.parser.parseInline(e)}</em>`;
    }
    codespan({
      text: e
    }) {
      return `<code>${e}</code>`;
    }
    br(e) {
      return "<br>";
    }
    del({
      tokens: e
    }) {
      return `<del>${this.parser.parseInline(e)}</del>`;
    }
    link({
      href: e,
      title: n,
      tokens: a
    }) {
      const r = this.parser.parseInline(a),
        s = O8(e);
      if (s === null) return r;
      e = s;
      let o = '<a href="' + e + '"';
      return n && (o += ' title="' + n + '"'), o += ">" + r + "</a>", o;
    }
    image({
      href: e,
      title: n,
      text: a
    }) {
      const r = O8(e);
      if (r === null) return a;
      e = r;
      let s = `<img src="${e}" alt="${a}"`;
      return n && (s += ` title="${n}"`), s += ">", s;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : e.text;
    }
  },
  VM = class {
    strong({
      text: e
    }) {
      return e;
    }
    em({
      text: e
    }) {
      return e;
    }
    codespan({
      text: e
    }) {
      return e;
    }
    del({
      text: e
    }) {
      return e;
    }
    html({
      text: e
    }) {
      return e;
    }
    text({
      text: e
    }) {
      return e;
    }
    link({
      text: e
    }) {
      return "" + e;
    }
    image({
      text: e
    }) {
      return "" + e;
    }
    br() {
      return "";
    }
  },
  Xl = class S2 {
    options;
    renderer;
    textRenderer;
    constructor(n) {
      this.options = n || Yl, this.options.renderer = this.options.renderer || new Cf(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new VM();
    }
    static parse(n, a) {
      return new S2(a).parse(n);
    }
    static parseInline(n, a) {
      return new S2(a).parseInline(n);
    }
    parse(n, a = !0) {
      let r = "";
      for (let s = 0; s < n.length; s++) {
        const o = n[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[o.type]) {
          const l = o,
            m = this.options.extensions.renderers[l.type].call({
              parser: this
            }, l);
          if (m !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(l.type)) {
            r += m || "";
            continue;
          }
        }
        const i = o;
        switch (i.type) {
          case "space":
            {
              r += this.renderer.space(i);
              continue;
            }
          case "hr":
            {
              r += this.renderer.hr(i);
              continue;
            }
          case "heading":
            {
              r += this.renderer.heading(i);
              continue;
            }
          case "code":
            {
              r += this.renderer.code(i);
              continue;
            }
          case "table":
            {
              r += this.renderer.table(i);
              continue;
            }
          case "blockquote":
            {
              r += this.renderer.blockquote(i);
              continue;
            }
          case "list":
            {
              r += this.renderer.list(i);
              continue;
            }
          case "html":
            {
              r += this.renderer.html(i);
              continue;
            }
          case "paragraph":
            {
              r += this.renderer.paragraph(i);
              continue;
            }
          case "text":
            {
              let l = i,
                m = this.renderer.text(l);
              for (; s + 1 < n.length && n[s + 1].type === "text";) l = n[++s], m += `
` + this.renderer.text(l);
              a ? r += this.renderer.paragraph({
                type: "paragraph",
                raw: m,
                text: m,
                tokens: [{
                  type: "text",
                  raw: m,
                  text: m
                }]
              }) : r += m;
              continue;
            }
          default:
            {
              const l = 'Token with "' + i.type + '" type was not found.';
              if (this.options.silent) return console.error(l), "";
              throw new Error(l);
            }
        }
      }
      return r;
    }
    parseInline(n, a) {
      a = a || this.renderer;
      let r = "";
      for (let s = 0; s < n.length; s++) {
        const o = n[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[o.type]) {
          const l = this.options.extensions.renderers[o.type].call({
            parser: this
          }, o);
          if (l !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(o.type)) {
            r += l || "";
            continue;
          }
        }
        const i = o;
        switch (i.type) {
          case "escape":
            {
              r += a.text(i);
              break;
            }
          case "html":
            {
              r += a.html(i);
              break;
            }
          case "link":
            {
              r += a.link(i);
              break;
            }
          case "image":
            {
              r += a.image(i);
              break;
            }
          case "strong":
            {
              r += a.strong(i);
              break;
            }
          case "em":
            {
              r += a.em(i);
              break;
            }
          case "codespan":
            {
              r += a.codespan(i);
              break;
            }
          case "br":
            {
              r += a.br(i);
              break;
            }
          case "del":
            {
              r += a.del(i);
              break;
            }
          case "text":
            {
              r += a.text(i);
              break;
            }
          default:
            {
              const l = 'Token with "' + i.type + '" type was not found.';
              if (this.options.silent) return console.error(l), "";
              throw new Error(l);
            }
        }
      }
      return r;
    }
  },
  If = class {
    options;
    constructor(e) {
      this.options = e || Yl;
    }
    static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e) {
      return e;
    }
    postprocess(e) {
      return e;
    }
    processAllTokens(e) {
      return e;
    }
  },
  PIe = class {
    defaults = LM();
    options = this.setOptions;
    parse = this.parseMarkdown(jl.lex, Xl.parse);
    parseInline = this.parseMarkdown(jl.lexInline, Xl.parseInline);
    Parser = Xl;
    Renderer = Cf;
    TextRenderer = VM;
    Lexer = jl;
    Tokenizer = Ef;
    Hooks = If;
    constructor(...e) {
      this.use(...e);
    }
    walkTokens(e, n) {
      let a = [];
      for (const r of e) switch (a = a.concat(n.call(this, r)), r.type) {
        case "table":
          {
            const s = r;
            for (const o of s.header) a = a.concat(this.walkTokens(o.tokens, n));
            for (const o of s.rows) for (const i of o) a = a.concat(this.walkTokens(i.tokens, n));
            break;
          }
        case "list":
          {
            const s = r;
            a = a.concat(this.walkTokens(s.items, n));
            break;
          }
        default:
          {
            const s = r;
            this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach(o => {
              const i = s[o].flat(1 / 0);
              a = a.concat(this.walkTokens(i, n));
            }) : s.tokens && (a = a.concat(this.walkTokens(s.tokens, n)));
          }
      }
      return a;
    }
    use(...e) {
      const n = this.defaults.extensions || {
        renderers: {},
        childTokens: {}
      };
      return e.forEach(a => {
        const r = {
          ...a
        };
        if (r.async = this.defaults.async || r.async || !1, a.extensions && (a.extensions.forEach(s => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s) {
            const o = n.renderers[s.name];
            o ? n.renderers[s.name] = function (...i) {
              let l = s.renderer.apply(this, i);
              return l === !1 && (l = o.apply(this, i)), l;
            } : n.renderers[s.name] = s.renderer;
          }
          if ("tokenizer" in s) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            const o = n[s.level];
            o ? o.unshift(s.tokenizer) : n[s.level] = [s.tokenizer], s.start && (s.level === "block" ? n.startBlock ? n.startBlock.push(s.start) : n.startBlock = [s.start] : s.level === "inline" && (n.startInline ? n.startInline.push(s.start) : n.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (n.childTokens[s.name] = s.childTokens);
        }), r.extensions = n), a.renderer) {
          const s = this.defaults.renderer || new Cf(this.defaults);
          for (const o in a.renderer) {
            if (!(o in s)) throw new Error(`renderer '${o}' does not exist`);
            if (["options", "parser"].includes(o)) continue;
            const i = o,
              l = a.renderer[i],
              m = s[i];
            s[i] = (...d) => {
              let u = l.apply(s, d);
              return u === !1 && (u = m.apply(s, d)), u || "";
            };
          }
          r.renderer = s;
        }
        if (a.tokenizer) {
          const s = this.defaults.tokenizer || new Ef(this.defaults);
          for (const o in a.tokenizer) {
            if (!(o in s)) throw new Error(`tokenizer '${o}' does not exist`);
            if (["options", "rules", "lexer"].includes(o)) continue;
            const i = o,
              l = a.tokenizer[i],
              m = s[i];
            s[i] = (...d) => {
              let u = l.apply(s, d);
              return u === !1 && (u = m.apply(s, d)), u;
            };
          }
          r.tokenizer = s;
        }
        if (a.hooks) {
          const s = this.defaults.hooks || new If();
          for (const o in a.hooks) {
            if (!(o in s)) throw new Error(`hook '${o}' does not exist`);
            if (o === "options") continue;
            const i = o,
              l = a.hooks[i],
              m = s[i];
            If.passThroughHooks.has(o) ? s[i] = d => {
              if (this.defaults.async) return Promise.resolve(l.call(s, d)).then(p => m.call(s, p));
              const u = l.call(s, d);
              return m.call(s, u);
            } : s[i] = (...d) => {
              let u = l.apply(s, d);
              return u === !1 && (u = m.apply(s, d)), u;
            };
          }
          r.hooks = s;
        }
        if (a.walkTokens) {
          const s = this.defaults.walkTokens,
            o = a.walkTokens;
          r.walkTokens = function (i) {
            let l = [];
            return l.push(o.call(this, i)), s && (l = l.concat(s.call(this, i))), l;
          };
        }
        this.defaults = {
          ...this.defaults,
          ...r
        };
      }), this;
    }
    setOptions(e) {
      return this.defaults = {
        ...this.defaults,
        ...e
      }, this;
    }
    lexer(e, n) {
      return jl.lex(e, n ?? this.defaults);
    }
    parser(e, n) {
      return Xl.parse(e, n ?? this.defaults);
    }
    parseMarkdown(e, n) {
      return (r, s) => {
        const o = {
            ...s
          },
          i = {
            ...this.defaults,
            ...o
          },
          l = this.onError(!!i.silent, !!i.async);
        if (this.defaults.async === !0 && o.async === !1) return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof r > "u" || r === null) return l(new Error("marked(): input parameter is undefined or null"));
        if (typeof r != "string") return l(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(r) + ", string expected"));
        if (i.hooks && (i.hooks.options = i), i.async) return Promise.resolve(i.hooks ? i.hooks.preprocess(r) : r).then(m => e(m, i)).then(m => i.hooks ? i.hooks.processAllTokens(m) : m).then(m => i.walkTokens ? Promise.all(this.walkTokens(m, i.walkTokens)).then(() => m) : m).then(m => n(m, i)).then(m => i.hooks ? i.hooks.postprocess(m) : m).catch(l);
        try {
          i.hooks && (r = i.hooks.preprocess(r));
          let m = e(r, i);
          i.hooks && (m = i.hooks.processAllTokens(m)), i.walkTokens && this.walkTokens(m, i.walkTokens);
          let d = n(m, i);
          return i.hooks && (d = i.hooks.postprocess(d)), d;
        } catch (m) {
          return l(m);
        }
      };
    }
    onError(e, n) {
      return a => {
        if (a.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          const r = "<p>An error occurred:</p><pre>" + lr(a.message + "", !0) + "</pre>";
          return n ? Promise.resolve(r) : r;
        }
        if (n) return Promise.reject(a);
        throw a;
      };
    }
  },
  Jl = new PIe();