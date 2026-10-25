_Tokenizer = class {
    options;
    rules;
    lexer;
    constructor(n) {
      this.options = n || _defaults;
    }
    space(n) {
      const e = this.rules.block.newline.exec(n);
      if (e && e[0].length > 0) return {
        type: "space",
        raw: e[0]
      };
    }
    code(n) {
      const e = this.rules.block.code.exec(n);
      if (e) {
        const t = e[0].replace(/^ {1,4}/gm, "");
        return {
          type: "code",
          raw: e[0],
          codeBlockStyle: "indented",
          text: this.options.pedantic ? t : rtrim2(t, `
`)
        };
      }
    }
    fences(n) {
      const e = this.rules.block.fences.exec(n);
      if (e) {
        const t = e[0],
          a = indentCodeCompensation(t, e[3] || "");
        return {
          type: "code",
          raw: t,
          lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2],
          text: a
        };
      }
    }
    heading(n) {
      const e = this.rules.block.heading.exec(n);
      if (e) {
        let t = e[2].trim();
        if (/#$/.test(t)) {
          const a = rtrim2(t, "#");
          (this.options.pedantic || !a || / $/.test(a)) && (t = a.trim());
        }
        return {
          type: "heading",
          raw: e[0],
          depth: e[1].length,
          text: t,
          tokens: this.lexer.inline(t)
        };
      }
    }
    hr(n) {
      const e = this.rules.block.hr.exec(n);
      if (e) return {
        type: "hr",
        raw: rtrim2(e[0], `
`)
      };
    }
    blockquote(n) {
      const e = this.rules.block.blockquote.exec(n);
      if (e) {
        let t = rtrim2(e[0], `
`).split(`
`),
          a = "",
          s = "";
        const r = [];
        for (; t.length > 0;) {
          let o = !1;
          const i = [];
          let l;
          for (l = 0; l < t.length; l++) if (/^ {0,3}>/.test(t[l])) i.push(t[l]), o = !0;else if (!o) i.push(t[l]);else break;
          t = t.slice(l);
          const c = i.join(`
`),
            u = c.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
          a = a ? `${a}
${c}` : c, s = s ? `${s}
${u}` : u;
          const m = this.lexer.state.top;
          if (this.lexer.state.top = !0, this.lexer.blockTokens(u, r, !0), this.lexer.state.top = m, t.length === 0) break;
          const d = r[r.length - 1];
          if (d?.type === "code") break;
          if (d?.type === "blockquote") {
            const g = d,
              k = g.raw + `
` + t.join(`
`),
              y = this.blockquote(k);
            r[r.length - 1] = y, a = a.substring(0, a.length - g.raw.length) + y.raw, s = s.substring(0, s.length - g.text.length) + y.text;
            break;
          } else if (d?.type === "list") {
            const g = d,
              k = g.raw + `
` + t.join(`
`),
              y = this.list(k);
            r[r.length - 1] = y, a = a.substring(0, a.length - d.raw.length) + y.raw, s = s.substring(0, s.length - g.raw.length) + y.raw, t = k.substring(r[r.length - 1].raw.length).split(`
`);
            continue;
          }
        }
        return {
          type: "blockquote",
          raw: a,
          tokens: r,
          text: s
        };
      }
    }
    list(n) {
      let e = this.rules.block.list.exec(n);
      if (e) {
        let t = e[1].trim();
        const a = t.length > 1,
          s = {
            type: "list",
            raw: "",
            ordered: a,
            start: a ? +t.slice(0, -1) : "",
            loose: !1,
            items: []
          };
        t = a ? `\\d{1,9}\\${t.slice(-1)}` : `\\${t}`, this.options.pedantic && (t = a ? t : "[*+-]");
        const r = new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`);
        let o = !1;
        for (; n;) {
          let i = !1,
            l = "",
            c = "";
          if (!(e = r.exec(n)) || this.rules.block.hr.test(n)) break;
          l = e[0], n = n.substring(l.length);
          let u = e[2].split(`
`, 1)[0].replace(/^\t+/, b => " ".repeat(3 * b.length)),
            m = n.split(`
`, 1)[0],
            d = !u.trim(),
            g = 0;
          if (this.options.pedantic ? (g = 2, c = u.trimStart()) : d ? g = e[1].length + 1 : (g = e[2].search(/[^ ]/), g = g > 4 ? 1 : g, c = u.slice(g), g += e[1].length), d && /^ *$/.test(m) && (l += m + `
`, n = n.substring(m.length + 1), i = !0), !i) {
            const b = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
              N = new RegExp(`^ {0,${Math.min(3, g - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
              I = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:\`\`\`|~~~)`),
              w = new RegExp(`^ {0,${Math.min(3, g - 1)}}#`);
            for (; n;) {
              const L = n.split(`
`, 1)[0];
              if (m = L, this.options.pedantic && (m = m.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), I.test(m) || w.test(m) || b.test(m) || N.test(n)) break;
              if (m.search(/[^ ]/) >= g || !m.trim()) c += `
` + m.slice(g);else {
                if (d || u.search(/[^ ]/) >= 4 || I.test(u) || w.test(u) || N.test(u)) break;
                c += `
` + m;
              }
              !d && !m.trim() && (d = !0), l += L + `
`, n = n.substring(L.length + 1), u = m.slice(g);
            }
          }
          s.loose || (o ? s.loose = !0 : /\n *\n *$/.test(l) && (o = !0));
          let k = null,
            y;
          this.options.gfm && (k = /^\[[ xX]\] /.exec(c), k && (y = k[0] !== "[ ] ", c = c.replace(/^\[[ xX]\] +/, ""))), s.items.push({
            type: "list_item",
            raw: l,
            task: !!k,
            checked: y,
            loose: !1,
            text: c,
            tokens: []
          }), s.raw += l;
        }
        s.items[s.items.length - 1].raw = s.items[s.items.length - 1].raw.trimEnd(), s.items[s.items.length - 1].text = s.items[s.items.length - 1].text.trimEnd(), s.raw = s.raw.trimEnd();
        for (let i = 0; i < s.items.length; i++) if (this.lexer.state.top = !1, s.items[i].tokens = this.lexer.blockTokens(s.items[i].text, []), !s.loose) {
          const l = s.items[i].tokens.filter(u => u.type === "space"),
            c = l.length > 0 && l.some(u => /\n.*\n/.test(u.raw));
          s.loose = c;
        }
        if (s.loose) for (let i = 0; i < s.items.length; i++) s.items[i].loose = !0;
        return s;
      }
    }
    html(n) {
      const e = this.rules.block.html.exec(n);
      if (e) return {
        type: "html",
        block: !0,
        raw: e[0],
        pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
        text: e[0]
      };
    }
    def(n) {
      const e = this.rules.block.def.exec(n);
      if (e) {
        const t = e[1].toLowerCase().replace(/\s+/g, " "),
          a = e[2] ? e[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
          s = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
        return {
          type: "def",
          tag: t,
          raw: e[0],
          href: a,
          title: s
        };
      }
    }
    table(n) {
      const e = this.rules.block.table.exec(n);
      if (!e || !/[:|]/.test(e[2])) return;
      const t = splitCells(e[1]),
        a = e[2].replace(/^\||\| *$/g, "").split("|"),
        s = e[3] && e[3].trim() ? e[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
        r = {
          type: "table",
          raw: e[0],
          header: [],
          align: [],
          rows: []
        };
      if (t.length === a.length) {
        for (const o of a) /^ *-+: *$/.test(o) ? r.align.push("right") : /^ *:-+: *$/.test(o) ? r.align.push("center") : /^ *:-+ *$/.test(o) ? r.align.push("left") : r.align.push(null);
        for (let o = 0; o < t.length; o++) r.header.push({
          text: t[o],
          tokens: this.lexer.inline(t[o]),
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
    lheading(n) {
      const e = this.rules.block.lheading.exec(n);
      if (e) return {
        type: "heading",
        raw: e[0],
        depth: e[2].charAt(0) === "=" ? 1 : 2,
        text: e[1],
        tokens: this.lexer.inline(e[1])
      };
    }
    paragraph(n) {
      const e = this.rules.block.paragraph.exec(n);
      if (e) {
        const t = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
        return {
          type: "paragraph",
          raw: e[0],
          text: t,
          tokens: this.lexer.inline(t)
        };
      }
    }
    text(n) {
      const e = this.rules.block.text.exec(n);
      if (e) return {
        type: "text",
        raw: e[0],
        text: e[0],
        tokens: this.lexer.inline(e[0])
      };
    }
    escape(n) {
      const e = this.rules.inline.escape.exec(n);
      if (e) return {
        type: "escape",
        raw: e[0],
        text: escape$1(e[1])
      };
    }
    tag(n) {
      const e = this.rules.inline.tag.exec(n);
      if (e) return !this.lexer.state.inLink && /^<a /i.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(e[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: e[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: e[0]
      };
    }
    link(n) {
      const e = this.rules.inline.link.exec(n);
      if (e) {
        const t = e[2].trim();
        if (!this.options.pedantic && /^</.test(t)) {
          if (!/>$/.test(t)) return;
          const r = rtrim2(t.slice(0, -1), "\\");
          if ((t.length - r.length) % 2 === 0) return;
        } else {
          const r = findClosingBracket(e[2], "()");
          if (r > -1) {
            const i = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + r;
            e[2] = e[2].substring(0, r), e[0] = e[0].substring(0, i).trim(), e[3] = "";
          }
        }
        let a = e[2],
          s = "";
        if (this.options.pedantic) {
          const r = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(a);
          r && (a = r[1], s = r[3]);
        } else s = e[3] ? e[3].slice(1, -1) : "";
        return a = a.trim(), /^</.test(a) && (this.options.pedantic && !/>$/.test(t) ? a = a.slice(1) : a = a.slice(1, -1)), outputLink(e, {
          href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
          title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
        }, e[0], this.lexer);
      }
    }
    reflink(n, e) {
      let t;
      if ((t = this.rules.inline.reflink.exec(n)) || (t = this.rules.inline.nolink.exec(n))) {
        const a = (t[2] || t[1]).replace(/\s+/g, " "),
          s = e[a.toLowerCase()];
        if (!s) {
          const r = t[0].charAt(0);
          return {
            type: "text",
            raw: r,
            text: r
          };
        }
        return outputLink(t, s, t[0], this.lexer);
      }
    }
    emStrong(n, e, t = "") {
      let a = this.rules.inline.emStrongLDelim.exec(n);
      if (!a || a[3] && t.match(/[\p{L}\p{N}]/u)) return;
      if (!(a[1] || a[2] || "") || !t || this.rules.inline.punctuation.exec(t)) {
        const r = [...a[0]].length - 1;
        let o,
          i,
          l = r,
          c = 0;
        const u = a[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (u.lastIndex = 0, e = e.slice(-1 * n.length + r); (a = u.exec(e)) != null;) {
          if (o = a[1] || a[2] || a[3] || a[4] || a[5] || a[6], !o) continue;
          if (i = [...o].length, a[3] || a[4]) {
            l += i;
            continue;
          } else if ((a[5] || a[6]) && r % 3 && !((r + i) % 3)) {
            c += i;
            continue;
          }
          if (l -= i, l > 0) continue;
          i = Math.min(i, i + l + c);
          const m = [...a[0]][0].length,
            d = n.slice(0, r + a.index + m + i);
          if (Math.min(r, i) % 2) {
            const k = d.slice(1, -1);
            return {
              type: "em",
              raw: d,
              text: k,
              tokens: this.lexer.inlineTokens(k)
            };
          }
          const g = d.slice(2, -2);
          return {
            type: "strong",
            raw: d,
            text: g,
            tokens: this.lexer.inlineTokens(g)
          };
        }
      }
    }
    codespan(n) {
      const e = this.rules.inline.code.exec(n);
      if (e) {
        let t = e[2].replace(/\n/g, " ");
        const a = /[^ ]/.test(t),
          s = /^ /.test(t) && / $/.test(t);
        return a && s && (t = t.substring(1, t.length - 1)), t = escape$1(t, !0), {
          type: "codespan",
          raw: e[0],
          text: t
        };
      }
    }
    br(n) {
      const e = this.rules.inline.br.exec(n);
      if (e) return {
        type: "br",
        raw: e[0]
      };
    }
    del(n) {
      const e = this.rules.inline.del.exec(n);
      if (e) return {
        type: "del",
        raw: e[0],
        text: e[2],
        tokens: this.lexer.inlineTokens(e[2])
      };
    }
    autolink(n) {
      const e = this.rules.inline.autolink.exec(n);
      if (e) {
        let t, a;
        return e[2] === "@" ? (t = escape$1(e[1]), a = "mailto:" + t) : (t = escape$1(e[1]), a = t), {
          type: "link",
          raw: e[0],
          text: t,
          href: a,
          tokens: [{
            type: "text",
            raw: t,
            text: t
          }]
        };
      }
    }
    url(n) {
      let e;
      if (e = this.rules.inline.url.exec(n)) {
        let t, a;
        if (e[2] === "@") t = escape$1(e[0]), a = "mailto:" + t;else {
          let s;
          do s = e[0], e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? ""; while (s !== e[0]);
          t = escape$1(e[0]), e[1] === "www." ? a = "http://" + e[0] : a = e[0];
        }
        return {
          type: "link",
          raw: e[0],
          text: t,
          href: a,
          tokens: [{
            type: "text",
            raw: t,
            text: t
          }]
        };
      }
    }
    inlineText(n) {
      const e = this.rules.inline.text.exec(n);
      if (e) {
        let t;
        return this.lexer.state.inRawBlock ? t = e[0] : t = escape$1(e[0]), {
          type: "text",
          raw: e[0],
          text: t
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
  escape2 = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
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
    escape: escape2,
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
    escape: edit(escape2).replace("])", "~|])").getRegex(),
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
  _Lexer = class cn {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(e) {
      this.tokens = [], this.tokens.links = Object.create(null), this.options = e || _defaults, this.options.tokenizer = this.options.tokenizer || new _Tokenizer(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
        inLink: !1,
        inRawBlock: !1,
        top: !0
      };
      const t = {
        block: block.normal,
        inline: inline.normal
      };
      this.options.pedantic ? (t.block = block.pedantic, t.inline = inline.pedantic) : this.options.gfm && (t.block = block.gfm, this.options.breaks ? t.inline = inline.breaks : t.inline = inline.gfm), this.tokenizer.rules = t;
    }
    static get rules() {
      return {
        block,
        inline
      };
    }
    static lex(e, t) {
      return new cn(t).lex(e);
    }
    static lexInline(e, t) {
      return new cn(t).inlineTokens(e);
    }
    lex(e) {
      e = e.replace(/\r\n|\r/g, `
`), this.blockTokens(e, this.tokens);
      for (let t = 0; t < this.inlineQueue.length; t++) {
        const a = this.inlineQueue[t];
        this.inlineTokens(a.src, a.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e, t = [], a = !1) {
      this.options.pedantic ? e = e.replace(/\t/g, "    ").replace(/^ +$/gm, "") : e = e.replace(/^( *)(\t+)/gm, (i, l, c) => l + "    ".repeat(c.length));
      let s, r, o;
      for (; e;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(i => (s = i.call({
        lexer: this
      }, e, t)) ? (e = e.substring(s.raw.length), t.push(s), !0) : !1))) {
        if (s = this.tokenizer.space(e)) {
          e = e.substring(s.raw.length), s.raw.length === 1 && t.length > 0 ? t[t.length - 1].raw += `
` : t.push(s);
          continue;
        }
        if (s = this.tokenizer.code(e)) {
          e = e.substring(s.raw.length), r = t[t.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : t.push(s);
          continue;
        }
        if (s = this.tokenizer.fences(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.heading(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.hr(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.blockquote(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.list(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.html(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.def(e)) {
          e = e.substring(s.raw.length), r = t[t.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.raw, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
            href: s.href,
            title: s.title
          });
          continue;
        }
        if (s = this.tokenizer.table(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (s = this.tokenizer.lheading(e)) {
          e = e.substring(s.raw.length), t.push(s);
          continue;
        }
        if (o = e, this.options.extensions && this.options.extensions.startBlock) {
          let i = 1 / 0;
          const l = e.slice(1);
          let c;
          this.options.extensions.startBlock.forEach(u => {
            c = u.call({
              lexer: this
            }, l), typeof c == "number" && c >= 0 && (i = Math.min(i, c));
          }), i < 1 / 0 && i >= 0 && (o = e.substring(0, i + 1));
        }
        if (this.state.top && (s = this.tokenizer.paragraph(o))) {
          r = t[t.length - 1], a && r?.type === "paragraph" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : t.push(s), a = o.length !== e.length, e = e.substring(s.raw.length);
          continue;
        }
        if (s = this.tokenizer.text(e)) {
          e = e.substring(s.raw.length), r = t[t.length - 1], r && r.type === "text" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : t.push(s);
          continue;
        }
        if (e) {
          const i = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(i);
            break;
          } else throw new Error(i);
        }
      }
      return this.state.top = !0, t;
    }
    inline(e, t = []) {
      return this.inlineQueue.push({
        src: e,
        tokens: t
      }), t;
    }
    inlineTokens(e, t = []) {
      let a,
        s,
        r,
        o = e,
        i,
        l,
        c;
      if (this.tokens.links) {
        const u = Object.keys(this.tokens.links);
        if (u.length > 0) for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) u.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (i = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, i.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; e;) if (l || (c = ""), l = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(u => (a = u.call({
        lexer: this
      }, e, t)) ? (e = e.substring(a.raw.length), t.push(a), !0) : !1))) {
        if (a = this.tokenizer.escape(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.tag(e)) {
          e = e.substring(a.raw.length), s = t[t.length - 1], s && a.type === "text" && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : t.push(a);
          continue;
        }
        if (a = this.tokenizer.link(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.reflink(e, this.tokens.links)) {
          e = e.substring(a.raw.length), s = t[t.length - 1], s && a.type === "text" && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : t.push(a);
          continue;
        }
        if (a = this.tokenizer.emStrong(e, o, c)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.codespan(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.br(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.del(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.autolink(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (!this.state.inLink && (a = this.tokenizer.url(e))) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (r = e, this.options.extensions && this.options.extensions.startInline) {
          let u = 1 / 0;
          const m = e.slice(1);
          let d;
          this.options.extensions.startInline.forEach(g => {
            d = g.call({
              lexer: this
            }, m), typeof d == "number" && d >= 0 && (u = Math.min(u, d));
          }), u < 1 / 0 && u >= 0 && (r = e.substring(0, u + 1));
        }
        if (a = this.tokenizer.inlineText(r)) {
          e = e.substring(a.raw.length), a.raw.slice(-1) !== "_" && (c = a.raw.slice(-1)), l = !0, s = t[t.length - 1], s && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : t.push(a);
          continue;
        }
        if (e) {
          const u = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(u);
            break;
          } else throw new Error(u);
        }
      }
      return t;
    }
  },
  _Renderer = class {
    options;
    parser;
    constructor(n) {
      this.options = n || _defaults;
    }
    space(n) {
      return "";
    }
    code({
      text: n,
      lang: e,
      escaped: t
    }) {
      const a = (e || "").match(/^\S*/)?.[0],
        s = n.replace(/\n$/, "") + `
`;
      return a ? '<pre><code class="language-' + escape$1(a) + '">' + (t ? s : escape$1(s, !0)) + `</code></pre>
` : "<pre><code>" + (t ? s : escape$1(s, !0)) + `</code></pre>
`;
    }
    blockquote({
      tokens: n
    }) {
      return `<blockquote>
${this.parser.parse(n)}</blockquote>
`;
    }
    html({
      text: n
    }) {
      return n;
    }
    heading({
      tokens: n,
      depth: e
    }) {
      return `<h${e}>${this.parser.parseInline(n)}</h${e}>
`;
    }
    hr(n) {
      return `<hr>
`;
    }
    list(n) {
      const e = n.ordered,
        t = n.start;
      let a = "";
      for (let o = 0; o < n.items.length; o++) {
        const i = n.items[o];
        a += this.listitem(i);
      }
      const s = e ? "ol" : "ul",
        r = e && t !== 1 ? ' start="' + t + '"' : "";
      return "<" + s + r + `>
` + a + "</" + s + `>
`;
    }
    listitem(n) {
      let e = "";
      if (n.task) {
        const t = this.checkbox({
          checked: !!n.checked
        });
        n.loose ? n.tokens.length > 0 && n.tokens[0].type === "paragraph" ? (n.tokens[0].text = t + " " + n.tokens[0].text, n.tokens[0].tokens && n.tokens[0].tokens.length > 0 && n.tokens[0].tokens[0].type === "text" && (n.tokens[0].tokens[0].text = t + " " + n.tokens[0].tokens[0].text)) : n.tokens.unshift({
          type: "text",
          raw: t + " ",
          text: t + " "
        }) : e += t + " ";
      }
      return e += this.parser.parse(n.tokens, !!n.loose), `<li>${e}</li>
`;
    }
    checkbox({
      checked: n
    }) {
      return "<input " + (n ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
    }
    paragraph({
      tokens: n
    }) {
      return `<p>${this.parser.parseInline(n)}</p>
`;
    }
    table(n) {
      let e = "",
        t = "";
      for (let s = 0; s < n.header.length; s++) t += this.tablecell(n.header[s]);
      e += this.tablerow({
        text: t
      });
      let a = "";
      for (let s = 0; s < n.rows.length; s++) {
        const r = n.rows[s];
        t = "";
        for (let o = 0; o < r.length; o++) t += this.tablecell(r[o]);
        a += this.tablerow({
          text: t
        });
      }
      return a && (a = `<tbody>${a}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + a + `</table>
`;
    }
    tablerow({
      text: n
    }) {
      return `<tr>
${n}</tr>
`;
    }
    tablecell(n) {
      const e = this.parser.parseInline(n.tokens),
        t = n.header ? "th" : "td";
      return (n.align ? `<${t} align="${n.align}">` : `<${t}>`) + e + `</${t}>
`;
    }
    strong({
      tokens: n
    }) {
      return `<strong>${this.parser.parseInline(n)}</strong>`;
    }
    em({
      tokens: n
    }) {
      return `<em>${this.parser.parseInline(n)}</em>`;
    }
    codespan({
      text: n
    }) {
      return `<code>${n}</code>`;
    }
    br(n) {
      return "<br>";
    }
    del({
      tokens: n
    }) {
      return `<del>${this.parser.parseInline(n)}</del>`;
    }
    link({
      href: n,
      title: e,
      tokens: t
    }) {
      const a = this.parser.parseInline(t),
        s = cleanUrl(n);
      if (s === null) return a;
      n = s;
      let r = '<a href="' + n + '"';
      return e && (r += ' title="' + e + '"'), r += ">" + a + "</a>", r;
    }
    image({
      href: n,
      title: e,
      text: t
    }) {
      const a = cleanUrl(n);
      if (a === null) return t;
      n = a;
      let s = `<img src="${n}" alt="${t}"`;
      return e && (s += ` title="${e}"`), s += ">", s;
    }
    text(n) {
      return "tokens" in n && n.tokens ? this.parser.parseInline(n.tokens) : n.text;
    }
  }