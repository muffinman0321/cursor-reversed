_Tokenizer = class {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || _defaults;
    }
    space(e) {
      const a = this.rules.block.newline.exec(e);
      if (a && a[0].length > 0) return {
        type: "space",
        raw: a[0]
      };
    }
    code(e) {
      const a = this.rules.block.code.exec(e);
      if (a) {
        const n = a[0].replace(/^ {1,4}/gm, "");
        return {
          type: "code",
          raw: a[0],
          codeBlockStyle: "indented",
          text: this.options.pedantic ? n : rtrim2(n, `
`)
        };
      }
    }
    fences(e) {
      const a = this.rules.block.fences.exec(e);
      if (a) {
        const n = a[0],
          t = indentCodeCompensation(n, a[3] || "");
        return {
          type: "code",
          raw: n,
          lang: a[2] ? a[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : a[2],
          text: t
        };
      }
    }
    heading(e) {
      const a = this.rules.block.heading.exec(e);
      if (a) {
        let n = a[2].trim();
        if (/#$/.test(n)) {
          const t = rtrim2(n, "#");
          (this.options.pedantic || !t || / $/.test(t)) && (n = t.trim());
        }
        return {
          type: "heading",
          raw: a[0],
          depth: a[1].length,
          text: n,
          tokens: this.lexer.inline(n)
        };
      }
    }
    hr(e) {
      const a = this.rules.block.hr.exec(e);
      if (a) return {
        type: "hr",
        raw: rtrim2(a[0], `
`)
      };
    }
    blockquote(e) {
      const a = this.rules.block.blockquote.exec(e);
      if (a) {
        let n = rtrim2(a[0], `
`).split(`
`),
          t = "",
          s = "";
        const r = [];
        for (; n.length > 0;) {
          let o = !1;
          const i = [];
          let l;
          for (l = 0; l < n.length; l++) if (/^ {0,3}>/.test(n[l])) i.push(n[l]), o = !0;else if (!o) i.push(n[l]);else break;
          n = n.slice(l);
          const m = i.join(`
`),
            d = m.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
          t = t ? `${t}
${m}` : m, s = s ? `${s}
${d}` : d;
          const c = this.lexer.state.top;
          if (this.lexer.state.top = !0, this.lexer.blockTokens(d, r, !0), this.lexer.state.top = c, n.length === 0) break;
          const u = r[r.length - 1];
          if (u?.type === "code") break;
          if (u?.type === "blockquote") {
            const _ = u,
              T = _.raw + `
` + n.join(`
`),
              v = this.blockquote(T);
            r[r.length - 1] = v, t = t.substring(0, t.length - _.raw.length) + v.raw, s = s.substring(0, s.length - _.text.length) + v.text;
            break;
          } else if (u?.type === "list") {
            const _ = u,
              T = _.raw + `
` + n.join(`
`),
              v = this.list(T);
            r[r.length - 1] = v, t = t.substring(0, t.length - u.raw.length) + v.raw, s = s.substring(0, s.length - _.raw.length) + v.raw, n = T.substring(r[r.length - 1].raw.length).split(`
`);
            continue;
          }
        }
        return {
          type: "blockquote",
          raw: t,
          tokens: r,
          text: s
        };
      }
    }
    list(e) {
      let a = this.rules.block.list.exec(e);
      if (a) {
        let n = a[1].trim();
        const t = n.length > 1,
          s = {
            type: "list",
            raw: "",
            ordered: t,
            start: t ? +n.slice(0, -1) : "",
            loose: !1,
            items: []
          };
        n = t ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = t ? n : "[*+-]");
        const r = new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`);
        let o = !1;
        for (; e;) {
          let i = !1,
            l = "",
            m = "";
          if (!(a = r.exec(e)) || this.rules.block.hr.test(e)) break;
          l = a[0], e = e.substring(l.length);
          let d = a[2].split(`
`, 1)[0].replace(/^\t+/, g => " ".repeat(3 * g.length)),
            c = e.split(`
`, 1)[0],
            u = !d.trim(),
            _ = 0;
          if (this.options.pedantic ? (_ = 2, m = d.trimStart()) : u ? _ = a[1].length + 1 : (_ = a[2].search(/[^ ]/), _ = _ > 4 ? 1 : _, m = d.slice(_), _ += a[1].length), u && /^ *$/.test(c) && (l += c + `
`, e = e.substring(c.length + 1), i = !0), !i) {
            const g = new RegExp(`^ {0,${Math.min(3, _ - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
              h = new RegExp(`^ {0,${Math.min(3, _ - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
              S = new RegExp(`^ {0,${Math.min(3, _ - 1)}}(?:\`\`\`|~~~)`),
              y = new RegExp(`^ {0,${Math.min(3, _ - 1)}}#`);
            for (; e;) {
              const A = e.split(`
`, 1)[0];
              if (c = A, this.options.pedantic && (c = c.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), S.test(c) || y.test(c) || g.test(c) || h.test(e)) break;
              if (c.search(/[^ ]/) >= _ || !c.trim()) m += `
` + c.slice(_);else {
                if (u || d.search(/[^ ]/) >= 4 || S.test(d) || y.test(d) || h.test(d)) break;
                m += `
` + c;
              }
              !u && !c.trim() && (u = !0), l += A + `
`, e = e.substring(A.length + 1), d = c.slice(_);
            }
          }
          s.loose || (o ? s.loose = !0 : /\n *\n *$/.test(l) && (o = !0));
          let T = null,
            v;
          this.options.gfm && (T = /^\[[ xX]\] /.exec(m), T && (v = T[0] !== "[ ] ", m = m.replace(/^\[[ xX]\] +/, ""))), s.items.push({
            type: "list_item",
            raw: l,
            task: !!T,
            checked: v,
            loose: !1,
            text: m,
            tokens: []
          }), s.raw += l;
        }
        s.items[s.items.length - 1].raw = s.items[s.items.length - 1].raw.trimEnd(), s.items[s.items.length - 1].text = s.items[s.items.length - 1].text.trimEnd(), s.raw = s.raw.trimEnd();
        for (let i = 0; i < s.items.length; i++) if (this.lexer.state.top = !1, s.items[i].tokens = this.lexer.blockTokens(s.items[i].text, []), !s.loose) {
          const l = s.items[i].tokens.filter(d => d.type === "space"),
            m = l.length > 0 && l.some(d => /\n.*\n/.test(d.raw));
          s.loose = m;
        }
        if (s.loose) for (let i = 0; i < s.items.length; i++) s.items[i].loose = !0;
        return s;
      }
    }
    html(e) {
      const a = this.rules.block.html.exec(e);
      if (a) return {
        type: "html",
        block: !0,
        raw: a[0],
        pre: a[1] === "pre" || a[1] === "script" || a[1] === "style",
        text: a[0]
      };
    }
    def(e) {
      const a = this.rules.block.def.exec(e);
      if (a) {
        const n = a[1].toLowerCase().replace(/\s+/g, " "),
          t = a[2] ? a[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
          s = a[3] ? a[3].substring(1, a[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : a[3];
        return {
          type: "def",
          tag: n,
          raw: a[0],
          href: t,
          title: s
        };
      }
    }
    table(e) {
      const a = this.rules.block.table.exec(e);
      if (!a || !/[:|]/.test(a[2])) return;
      const n = splitCells(a[1]),
        t = a[2].replace(/^\||\| *$/g, "").split("|"),
        s = a[3] && a[3].trim() ? a[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
        r = {
          type: "table",
          raw: a[0],
          header: [],
          align: [],
          rows: []
        };
      if (n.length === t.length) {
        for (const o of t) /^ *-+: *$/.test(o) ? r.align.push("right") : /^ *:-+: *$/.test(o) ? r.align.push("center") : /^ *:-+ *$/.test(o) ? r.align.push("left") : r.align.push(null);
        for (let o = 0; o < n.length; o++) r.header.push({
          text: n[o],
          tokens: this.lexer.inline(n[o]),
          header: !0,
          align: r.align[o]
        });
        for (const o of s) r.rows.push(splitCells(o, r.header.length).map((i, l) => ({
          text: i,
          tokens: this.lexer.inline(i),
          header: !1,
          align: r.align[l]
        })));
        return r;
      }
    }
    lheading(e) {
      const a = this.rules.block.lheading.exec(e);
      if (a) return {
        type: "heading",
        raw: a[0],
        depth: a[2].charAt(0) === "=" ? 1 : 2,
        text: a[1],
        tokens: this.lexer.inline(a[1])
      };
    }
    paragraph(e) {
      const a = this.rules.block.paragraph.exec(e);
      if (a) {
        const n = a[1].charAt(a[1].length - 1) === `
` ? a[1].slice(0, -1) : a[1];
        return {
          type: "paragraph",
          raw: a[0],
          text: n,
          tokens: this.lexer.inline(n)
        };
      }
    }
    text(e) {
      const a = this.rules.block.text.exec(e);
      if (a) return {
        type: "text",
        raw: a[0],
        text: a[0],
        tokens: this.lexer.inline(a[0])
      };
    }
    escape(e) {
      const a = this.rules.inline.escape.exec(e);
      if (a) return {
        type: "escape",
        raw: a[0],
        text: escape$1(a[1])
      };
    }
    tag(e) {
      const a = this.rules.inline.tag.exec(e);
      if (a) return !this.lexer.state.inLink && /^<a /i.test(a[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(a[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(a[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(a[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: a[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: a[0]
      };
    }
    link(e) {
      const a = this.rules.inline.link.exec(e);
      if (a) {
        const n = a[2].trim();
        if (!this.options.pedantic && /^</.test(n)) {
          if (!/>$/.test(n)) return;
          const r = rtrim2(n.slice(0, -1), "\\");
          if ((n.length - r.length) % 2 === 0) return;
        } else {
          const r = findClosingBracket(a[2], "()");
          if (r > -1) {
            const i = (a[0].indexOf("!") === 0 ? 5 : 4) + a[1].length + r;
            a[2] = a[2].substring(0, r), a[0] = a[0].substring(0, i).trim(), a[3] = "";
          }
        }
        let t = a[2],
          s = "";
        if (this.options.pedantic) {
          const r = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(t);
          r && (t = r[1], s = r[3]);
        } else s = a[3] ? a[3].slice(1, -1) : "";
        return t = t.trim(), /^</.test(t) && (this.options.pedantic && !/>$/.test(n) ? t = t.slice(1) : t = t.slice(1, -1)), outputLink(a, {
          href: t && t.replace(this.rules.inline.anyPunctuation, "$1"),
          title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
        }, a[0], this.lexer);
      }
    }
    reflink(e, a) {
      let n;
      if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
        const t = (n[2] || n[1]).replace(/\s+/g, " "),
          s = a[t.toLowerCase()];
        if (!s) {
          const r = n[0].charAt(0);
          return {
            type: "text",
            raw: r,
            text: r
          };
        }
        return outputLink(n, s, n[0], this.lexer);
      }
    }
    emStrong(e, a, n = "") {
      let t = this.rules.inline.emStrongLDelim.exec(e);
      if (!t || t[3] && n.match(/[\p{L}\p{N}]/u)) return;
      if (!(t[1] || t[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
        const r = [...t[0]].length - 1;
        let o,
          i,
          l = r,
          m = 0;
        const d = t[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (d.lastIndex = 0, a = a.slice(-1 * e.length + r); (t = d.exec(a)) != null;) {
          if (o = t[1] || t[2] || t[3] || t[4] || t[5] || t[6], !o) continue;
          if (i = [...o].length, t[3] || t[4]) {
            l += i;
            continue;
          } else if ((t[5] || t[6]) && r % 3 && !((r + i) % 3)) {
            m += i;
            continue;
          }
          if (l -= i, l > 0) continue;
          i = Math.min(i, i + l + m);
          const c = [...t[0]][0].length,
            u = e.slice(0, r + t.index + c + i);
          if (Math.min(r, i) % 2) {
            const T = u.slice(1, -1);
            return {
              type: "em",
              raw: u,
              text: T,
              tokens: this.lexer.inlineTokens(T)
            };
          }
          const _ = u.slice(2, -2);
          return {
            type: "strong",
            raw: u,
            text: _,
            tokens: this.lexer.inlineTokens(_)
          };
        }
      }
    }
    codespan(e) {
      const a = this.rules.inline.code.exec(e);
      if (a) {
        let n = a[2].replace(/\n/g, " ");
        const t = /[^ ]/.test(n),
          s = /^ /.test(n) && / $/.test(n);
        return t && s && (n = n.substring(1, n.length - 1)), n = escape$1(n, !0), {
          type: "codespan",
          raw: a[0],
          text: n
        };
      }
    }
    br(e) {
      const a = this.rules.inline.br.exec(e);
      if (a) return {
        type: "br",
        raw: a[0]
      };
    }
    del(e) {
      const a = this.rules.inline.del.exec(e);
      if (a) return {
        type: "del",
        raw: a[0],
        text: a[2],
        tokens: this.lexer.inlineTokens(a[2])
      };
    }
    autolink(e) {
      const a = this.rules.inline.autolink.exec(e);
      if (a) {
        let n, t;
        return a[2] === "@" ? (n = escape$1(a[1]), t = "mailto:" + n) : (n = escape$1(a[1]), t = n), {
          type: "link",
          raw: a[0],
          text: n,
          href: t,
          tokens: [{
            type: "text",
            raw: n,
            text: n
          }]
        };
      }
    }
    url(e) {
      let a;
      if (a = this.rules.inline.url.exec(e)) {
        let n, t;
        if (a[2] === "@") n = escape$1(a[0]), t = "mailto:" + n;else {
          let s;
          do s = a[0], a[0] = this.rules.inline._backpedal.exec(a[0])?.[0] ?? ""; while (s !== a[0]);
          n = escape$1(a[0]), a[1] === "www." ? t = "http://" + a[0] : t = a[0];
        }
        return {
          type: "link",
          raw: a[0],
          text: n,
          href: t,
          tokens: [{
            type: "text",
            raw: n,
            text: n
          }]
        };
      }
    }
    inlineText(e) {
      const a = this.rules.inline.text.exec(e);
      if (a) {
        let n;
        return this.lexer.state.inRawBlock ? n = a[0] : n = escape$1(a[0]), {
          type: "text",
          raw: a[0],
          text: n
        };
      }
    }
  },
  newline = /^(?: *(?:\n|$))+/,
  blockCode = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/,
  fences = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,
  hr = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
  heading = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,
  bullet = /(?:[*+-]|\d{1,9}[.)])/,
  lheading = edit(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, bullet).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(),
  _paragraph = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,
  blockText = /^[^\n]+/,
  _blockLabel = /(?!\s*\])(?:\\.|[^\[\]\\])+/,
  def = edit(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", _blockLabel).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),
  list = edit(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, bullet).getRegex(),
  _tag = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",
  _comment = /<!--(?:-?>|[\s\S]*?(?:-->|$))/,
  html = edit("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", _comment).replace("tag", _tag).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),
  paragraph = edit(_paragraph).replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex(),
  blockquote = edit(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", paragraph).getRegex(),
  blockNormal = {
    blockquote,
    code: blockCode,
    def,
    fences,
    heading,
    hr,
    html,
    lheading,
    list,
    newline,
    paragraph,
    table: noopTest,
    text: blockText
  },
  gfmTable = edit("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex(),
  blockGfm = {
    ...blockNormal,
    table: gfmTable,
    paragraph: edit(_paragraph).replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gfmTable).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex()
  },
  blockPedantic = {
    ...blockNormal,
    html: edit(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", _comment).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: noopTest,
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: edit(_paragraph).replace("hr", hr).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", lheading).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
  },
  escape = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
  inlineCode = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,
  br = /^( {2,}|\\)\n(?!\s*$)/,
  inlineText = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,
  _punctuation = "\\p{P}\\p{S}",
  punctuation = edit(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, _punctuation).getRegex(),
  blockSkip = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g,
  emStrongLDelim = edit(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, _punctuation).getRegex(),
  emStrongRDelimAst = edit("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, _punctuation).getRegex(),
  emStrongRDelimUnd = edit("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, _punctuation).getRegex(),
  anyPunctuation = edit(/\\([punct])/, "gu").replace(/punct/g, _punctuation).getRegex(),
  autolink = edit(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),
  _inlineComment = edit(_comment).replace("(?:-->|$)", "-->").getRegex(),
  tag = edit("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", _inlineComment).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),
  _inlineLabel = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,
  link = edit(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", _inlineLabel).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),
  reflink = edit(/^!?\[(label)\]\[(ref)\]/).replace("label", _inlineLabel).replace("ref", _blockLabel).getRegex(),
  nolink = edit(/^!?\[(ref)\](?:\[\])?/).replace("ref", _blockLabel).getRegex(),
  reflinkSearch = edit("reflink|nolink(?!\\()", "g").replace("reflink", reflink).replace("nolink", nolink).getRegex(),
  inlineNormal = {
    _backpedal: noopTest,
    anyPunctuation,
    autolink,
    blockSkip,
    br,
    code: inlineCode,
    del: noopTest,
    emStrongLDelim,
    emStrongRDelimAst,
    emStrongRDelimUnd,
    escape,
    link,
    nolink,
    punctuation,
    reflink,
    reflinkSearch,
    tag,
    text: inlineText,
    url: noopTest
  },
  inlinePedantic = {
    ...inlineNormal,
    link: edit(/^!?\[(label)\]\((.*?)\)/).replace("label", _inlineLabel).getRegex(),
    reflink: edit(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", _inlineLabel).getRegex()
  },
  inlineGfm = {
    ...inlineNormal,
    escape: edit(escape).replace("])", "~|])").getRegex(),
    url: edit(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
    _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
    text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
  },
  inlineBreaks = {
    ...inlineGfm,
    br: edit(br).replace("{2,}", "*").getRegex(),
    text: edit(inlineGfm.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
  },
  block = {
    normal: blockNormal,
    gfm: blockGfm,
    pedantic: blockPedantic
  },
  inline = {
    normal: inlineNormal,
    gfm: inlineGfm,
    breaks: inlineBreaks,
    pedantic: inlinePedantic
  },
  _Lexer = class it {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(a) {
      this.tokens = [], this.tokens.links = Object.create(null), this.options = a || _defaults, this.options.tokenizer = this.options.tokenizer || new _Tokenizer(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
        inLink: !1,
        inRawBlock: !1,
        top: !0
      };
      const n = {
        block: block.normal,
        inline: inline.normal
      };
      this.options.pedantic ? (n.block = block.pedantic, n.inline = inline.pedantic) : this.options.gfm && (n.block = block.gfm, this.options.breaks ? n.inline = inline.breaks : n.inline = inline.gfm), this.tokenizer.rules = n;
    }
    static get rules() {
      return {
        block,
        inline
      };
    }
    static lex(a, n) {
      return new it(n).lex(a);
    }
    static lexInline(a, n) {
      return new it(n).inlineTokens(a);
    }
    lex(a) {
      a = a.replace(/\r\n|\r/g, `
`), this.blockTokens(a, this.tokens);
      for (let n = 0; n < this.inlineQueue.length; n++) {
        const t = this.inlineQueue[n];
        this.inlineTokens(t.src, t.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(a, n = [], t = !1) {
      this.options.pedantic ? a = a.replace(/\t/g, "    ").replace(/^ +$/gm, "") : a = a.replace(/^( *)(\t+)/gm, (i, l, m) => l + "    ".repeat(m.length));
      let s, r, o;
      for (; a;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(i => (s = i.call({
        lexer: this
      }, a, n)) ? (a = a.substring(s.raw.length), n.push(s), !0) : !1))) {
        if (s = this.tokenizer.space(a)) {
          a = a.substring(s.raw.length), s.raw.length === 1 && n.length > 0 ? n[n.length - 1].raw += `
` : n.push(s);
          continue;
        }
        if (s = this.tokenizer.code(a)) {
          a = a.substring(s.raw.length), r = n[n.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s);
          continue;
        }
        if (s = this.tokenizer.fences(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.heading(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.hr(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.blockquote(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.list(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.html(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.def(a)) {
          a = a.substring(s.raw.length), r = n[n.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.raw, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
            href: s.href,
            title: s.title
          });
          continue;
        }
        if (s = this.tokenizer.table(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.lheading(a)) {
          a = a.substring(s.raw.length), n.push(s);
          continue;
        }
        if (o = a, this.options.extensions && this.options.extensions.startBlock) {
          let i = 1 / 0;
          const l = a.slice(1);
          let m;
          this.options.extensions.startBlock.forEach(d => {
            m = d.call({
              lexer: this
            }, l), typeof m == "number" && m >= 0 && (i = Math.min(i, m));
          }), i < 1 / 0 && i >= 0 && (o = a.substring(0, i + 1));
        }
        if (this.state.top && (s = this.tokenizer.paragraph(o))) {
          r = n[n.length - 1], t && r?.type === "paragraph" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s), t = o.length !== a.length, a = a.substring(s.raw.length);
          continue;
        }
        if (s = this.tokenizer.text(a)) {
          a = a.substring(s.raw.length), r = n[n.length - 1], r && r.type === "text" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s);
          continue;
        }
        if (a) {
          const i = "Infinite loop on byte: " + a.charCodeAt(0);
          if (this.options.silent) {
            console.error(i);
            break;
          } else throw new Error(i);
        }
      }
      return this.state.top = !0, n;
    }
    inline(a, n = []) {
      return this.inlineQueue.push({
        src: a,
        tokens: n
      }), n;
    }
    inlineTokens(a, n = []) {
      let t,
        s,
        r,
        o = a,
        i,
        l,
        m;
      if (this.tokens.links) {
        const d = Object.keys(this.tokens.links);
        if (d.length > 0) for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) d.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (i = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, i.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; a;) if (l || (m = ""), l = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(d => (t = d.call({
        lexer: this
      }, a, n)) ? (a = a.substring(t.raw.length), n.push(t), !0) : !1))) {
        if (t = this.tokenizer.escape(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.tag(a)) {
          a = a.substring(t.raw.length), s = n[n.length - 1], s && t.type === "text" && s.type === "text" ? (s.raw += t.raw, s.text += t.text) : n.push(t);
          continue;
        }
        if (t = this.tokenizer.link(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.reflink(a, this.tokens.links)) {
          a = a.substring(t.raw.length), s = n[n.length - 1], s && t.type === "text" && s.type === "text" ? (s.raw += t.raw, s.text += t.text) : n.push(t);
          continue;
        }
        if (t = this.tokenizer.emStrong(a, o, m)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.codespan(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.br(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.del(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (t = this.tokenizer.autolink(a)) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (!this.state.inLink && (t = this.tokenizer.url(a))) {
          a = a.substring(t.raw.length), n.push(t);
          continue;
        }
        if (r = a, this.options.extensions && this.options.extensions.startInline) {
          let d = 1 / 0;
          const c = a.slice(1);
          let u;
          this.options.extensions.startInline.forEach(_ => {
            u = _.call({
              lexer: this
            }, c), typeof u == "number" && u >= 0 && (d = Math.min(d, u));
          }), d < 1 / 0 && d >= 0 && (r = a.substring(0, d + 1));
        }
        if (t = this.tokenizer.inlineText(r)) {
          a = a.substring(t.raw.length), t.raw.slice(-1) !== "_" && (m = t.raw.slice(-1)), l = !0, s = n[n.length - 1], s && s.type === "text" ? (s.raw += t.raw, s.text += t.text) : n.push(t);
          continue;
        }
        if (a) {
          const d = "Infinite loop on byte: " + a.charCodeAt(0);
          if (this.options.silent) {
            console.error(d);
            break;
          } else throw new Error(d);
        }
      }
      return n;
    }
  },
  _Renderer = class {
    options;
    parser;
    constructor(e) {
      this.options = e || _defaults;
    }
    space(e) {
      return "";
    }
    code({
      text: e,
      lang: a,
      escaped: n
    }) {
      const t = (a || "").match(/^\S*/)?.[0],
        s = e.replace(/\n$/, "") + `
`;
      return t ? '<pre><code class="language-' + escape$1(t) + '">' + (n ? s : escape$1(s, !0)) + `</code></pre>
` : "<pre><code>" + (n ? s : escape$1(s, !0)) + `</code></pre>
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
      depth: a
    }) {
      return `<h${a}>${this.parser.parseInline(e)}</h${a}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      const a = e.ordered,
        n = e.start;
      let t = "";
      for (let o = 0; o < e.items.length; o++) {
        const i = e.items[o];
        t += this.listitem(i);
      }
      const s = a ? "ol" : "ul",
        r = a && n !== 1 ? ' start="' + n + '"' : "";
      return "<" + s + r + `>
` + t + "</" + s + `>
`;
    }
    listitem(e) {
      let a = "";
      if (e.task) {
        const n = this.checkbox({
          checked: !!e.checked
        });
        e.loose ? e.tokens.length > 0 && e.tokens[0].type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + e.tokens[0].tokens[0].text)) : e.tokens.unshift({
          type: "text",
          raw: n + " ",
          text: n + " "
        }) : a += n + " ";
      }
      return a += this.parser.parse(e.tokens, !!e.loose), `<li>${a}</li>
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
      let a = "",
        n = "";
      for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
      a += this.tablerow({
        text: n
      });
      let t = "";
      for (let s = 0; s < e.rows.length; s++) {
        const r = e.rows[s];
        n = "";
        for (let o = 0; o < r.length; o++) n += this.tablecell(r[o]);
        t += this.tablerow({
          text: n
        });
      }
      return t && (t = `<tbody>${t}</tbody>`), `<table>
<thead>
` + a + `</thead>
` + t + `</table>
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
      const a = this.parser.parseInline(e.tokens),
        n = e.header ? "th" : "td";
      return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + a + `</${n}>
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
      title: a,
      tokens: n
    }) {
      const t = this.parser.parseInline(n),
        s = cleanUrl(e);
      if (s === null) return t;
      e = s;
      let r = '<a href="' + e + '"';
      return a && (r += ' title="' + a + '"'), r += ">" + t + "</a>", r;
    }
    image({
      href: e,
      title: a,
      text: n
    }) {
      const t = cleanUrl(e);
      if (t === null) return n;
      e = t;
      let s = `<img src="${e}" alt="${n}"`;
      return a && (s += ` title="${a}"`), s += ">", s;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : e.text;
    }
  }