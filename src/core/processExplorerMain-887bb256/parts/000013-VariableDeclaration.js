var Qn = class {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || jt;
    }
    space(e) {
      const t = this.rules.block.newline.exec(e);
      if (t && t[0].length > 0) return {
        type: "space",
        raw: t[0]
      };
    }
    code(e) {
      const t = this.rules.block.code.exec(e);
      if (t) {
        const i = t[0].replace(/^ {1,4}/gm, "");
        return {
          type: "code",
          raw: t[0],
          codeBlockStyle: "indented",
          text: this.options.pedantic ? i : Ps(i, `
`)
        };
      }
    }
    fences(e) {
      const t = this.rules.block.fences.exec(e);
      if (t) {
        const i = t[0],
          s = zg(i, t[3] || "");
        return {
          type: "code",
          raw: i,
          lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
          text: s
        };
      }
    }
    heading(e) {
      const t = this.rules.block.heading.exec(e);
      if (t) {
        let i = t[2].trim();
        if (/#$/.test(i)) {
          const s = Ps(i, "#");
          (this.options.pedantic || !s || / $/.test(s)) && (i = s.trim());
        }
        return {
          type: "heading",
          raw: t[0],
          depth: t[1].length,
          text: i,
          tokens: this.lexer.inline(i)
        };
      }
    }
    hr(e) {
      const t = this.rules.block.hr.exec(e);
      if (t) return {
        type: "hr",
        raw: Ps(t[0], `
`)
      };
    }
    blockquote(e) {
      const t = this.rules.block.blockquote.exec(e);
      if (t) {
        let i = Ps(t[0], `
`).split(`
`),
          s = "",
          n = "";
        const r = [];
        for (; i.length > 0;) {
          let o = !1;
          const a = [];
          let c;
          for (c = 0; c < i.length; c++) if (/^ {0,3}>/.test(i[c])) a.push(i[c]), o = !0;else if (!o) a.push(i[c]);else break;
          i = i.slice(c);
          const h = a.join(`
`),
            d = h.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
          s = s ? `${s}
${h}` : h, n = n ? `${n}
${d}` : d;
          const u = this.lexer.state.top;
          if (this.lexer.state.top = !0, this.lexer.blockTokens(d, r, !0), this.lexer.state.top = u, i.length === 0) break;
          const f = r[r.length - 1];
          if (f?.type === "code") break;
          if (f?.type === "blockquote") {
            const p = f,
              m = p.raw + `
` + i.join(`
`),
              _ = this.blockquote(m);
            r[r.length - 1] = _, s = s.substring(0, s.length - p.raw.length) + _.raw, n = n.substring(0, n.length - p.text.length) + _.text;
            break;
          } else if (f?.type === "list") {
            const p = f,
              m = p.raw + `
` + i.join(`
`),
              _ = this.list(m);
            r[r.length - 1] = _, s = s.substring(0, s.length - f.raw.length) + _.raw, n = n.substring(0, n.length - p.raw.length) + _.raw, i = m.substring(r[r.length - 1].raw.length).split(`
`);
            continue;
          }
        }
        return {
          type: "blockquote",
          raw: s,
          tokens: r,
          text: n
        };
      }
    }
    list(e) {
      let t = this.rules.block.list.exec(e);
      if (t) {
        let i = t[1].trim();
        const s = i.length > 1,
          n = {
            type: "list",
            raw: "",
            ordered: s,
            start: s ? +i.slice(0, -1) : "",
            loose: !1,
            items: []
          };
        i = s ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`, this.options.pedantic && (i = s ? i : "[*+-]");
        const r = new RegExp(`^( {0,3}${i})((?:[	 ][^\\n]*)?(?:\\n|$))`);
        let o = !1;
        for (; e;) {
          let a = !1,
            c = "",
            h = "";
          if (!(t = r.exec(e)) || this.rules.block.hr.test(e)) break;
          c = t[0], e = e.substring(c.length);
          let d = t[2].split(`
`, 1)[0].replace(/^\t+/, v => " ".repeat(3 * v.length)),
            u = e.split(`
`, 1)[0],
            f = !d.trim(),
            p = 0;
          if (this.options.pedantic ? (p = 2, h = d.trimStart()) : f ? p = t[1].length + 1 : (p = t[2].search(/[^ ]/), p = p > 4 ? 1 : p, h = d.slice(p), p += t[1].length), f && /^ *$/.test(u) && (c += u + `
`, e = e.substring(u.length + 1), a = !0), !a) {
            const v = new RegExp(`^ {0,${Math.min(3, p - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
              y = new RegExp(`^ {0,${Math.min(3, p - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
              C = new RegExp(`^ {0,${Math.min(3, p - 1)}}(?:\`\`\`|~~~)`),
              D = new RegExp(`^ {0,${Math.min(3, p - 1)}}#`);
            for (; e;) {
              const E = e.split(`
`, 1)[0];
              if (u = E, this.options.pedantic && (u = u.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), C.test(u) || D.test(u) || v.test(u) || y.test(e)) break;
              if (u.search(/[^ ]/) >= p || !u.trim()) h += `
` + u.slice(p);else {
                if (f || d.search(/[^ ]/) >= 4 || C.test(d) || D.test(d) || y.test(d)) break;
                h += `
` + u;
              }
              !f && !u.trim() && (f = !0), c += E + `
`, e = e.substring(E.length + 1), d = u.slice(p);
            }
          }
          n.loose || (o ? n.loose = !0 : /\n *\n *$/.test(c) && (o = !0));
          let m = null,
            _;
          this.options.gfm && (m = /^\[[ xX]\] /.exec(h), m && (_ = m[0] !== "[ ] ", h = h.replace(/^\[[ xX]\] +/, ""))), n.items.push({
            type: "list_item",
            raw: c,
            task: !!m,
            checked: _,
            loose: !1,
            text: h,
            tokens: []
          }), n.raw += c;
        }
        n.items[n.items.length - 1].raw = n.items[n.items.length - 1].raw.trimEnd(), n.items[n.items.length - 1].text = n.items[n.items.length - 1].text.trimEnd(), n.raw = n.raw.trimEnd();
        for (let a = 0; a < n.items.length; a++) if (this.lexer.state.top = !1, n.items[a].tokens = this.lexer.blockTokens(n.items[a].text, []), !n.loose) {
          const c = n.items[a].tokens.filter(d => d.type === "space"),
            h = c.length > 0 && c.some(d => /\n.*\n/.test(d.raw));
          n.loose = h;
        }
        if (n.loose) for (let a = 0; a < n.items.length; a++) n.items[a].loose = !0;
        return n;
      }
    }
    html(e) {
      const t = this.rules.block.html.exec(e);
      if (t) return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
    }
    def(e) {
      const t = this.rules.block.def.exec(e);
      if (t) {
        const i = t[1].toLowerCase().replace(/\s+/g, " "),
          s = t[2] ? t[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
          n = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
        return {
          type: "def",
          tag: i,
          raw: t[0],
          href: s,
          title: n
        };
      }
    }
    table(e) {
      const t = this.rules.block.table.exec(e);
      if (!t || !/[:|]/.test(t[2])) return;
      const i = hd(t[1]),
        s = t[2].replace(/^\||\| *$/g, "").split("|"),
        n = t[3] && t[3].trim() ? t[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
        r = {
          type: "table",
          raw: t[0],
          header: [],
          align: [],
          rows: []
        };
      if (i.length === s.length) {
        for (const o of s) /^ *-+: *$/.test(o) ? r.align.push("right") : /^ *:-+: *$/.test(o) ? r.align.push("center") : /^ *:-+ *$/.test(o) ? r.align.push("left") : r.align.push(null);
        for (let o = 0; o < i.length; o++) r.header.push({
          text: i[o],
          tokens: this.lexer.inline(i[o]),
          header: !0,
          align: r.align[o]
        });
        for (const o of n) r.rows.push(hd(o, r.header.length).map((a, c) => ({
          text: a,
          tokens: this.lexer.inline(a),
          header: !1,
          align: r.align[c]
        })));
        return r;
      }
    }
    lheading(e) {
      const t = this.rules.block.lheading.exec(e);
      if (t) return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
    }
    paragraph(e) {
      const t = this.rules.block.paragraph.exec(e);
      if (t) {
        const i = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
        return {
          type: "paragraph",
          raw: t[0],
          text: i,
          tokens: this.lexer.inline(i)
        };
      }
    }
    text(e) {
      const t = this.rules.block.text.exec(e);
      if (t) return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
    }
    escape(e) {
      const t = this.rules.inline.escape.exec(e);
      if (t) return {
        type: "escape",
        raw: t[0],
        text: tt(t[1])
      };
    }
    tag(e) {
      const t = this.rules.inline.tag.exec(e);
      if (t) return !this.lexer.state.inLink && /^<a /i.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
    }
    link(e) {
      const t = this.rules.inline.link.exec(e);
      if (t) {
        const i = t[2].trim();
        if (!this.options.pedantic && /^</.test(i)) {
          if (!/>$/.test(i)) return;
          const r = Ps(i.slice(0, -1), "\\");
          if ((i.length - r.length) % 2 === 0) return;
        } else {
          const r = $g(t[2], "()");
          if (r > -1) {
            const a = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
            t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, a).trim(), t[3] = "";
          }
        }
        let s = t[2],
          n = "";
        if (this.options.pedantic) {
          const r = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(s);
          r && (s = r[1], n = r[3]);
        } else n = t[3] ? t[3].slice(1, -1) : "";
        return s = s.trim(), /^</.test(s) && (this.options.pedantic && !/>$/.test(i) ? s = s.slice(1) : s = s.slice(1, -1)), dd(t, {
          href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
          title: n && n.replace(this.rules.inline.anyPunctuation, "$1")
        }, t[0], this.lexer);
      }
    }
    reflink(e, t) {
      let i;
      if ((i = this.rules.inline.reflink.exec(e)) || (i = this.rules.inline.nolink.exec(e))) {
        const s = (i[2] || i[1]).replace(/\s+/g, " "),
          n = t[s.toLowerCase()];
        if (!n) {
          const r = i[0].charAt(0);
          return {
            type: "text",
            raw: r,
            text: r
          };
        }
        return dd(i, n, i[0], this.lexer);
      }
    }
    emStrong(e, t, i = "") {
      let s = this.rules.inline.emStrongLDelim.exec(e);
      if (!s || s[3] && i.match(/[\p{L}\p{N}]/u)) return;
      if (!(s[1] || s[2] || "") || !i || this.rules.inline.punctuation.exec(i)) {
        const r = [...s[0]].length - 1;
        let o,
          a,
          c = r,
          h = 0;
        const d = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (d.lastIndex = 0, t = t.slice(-1 * e.length + r); (s = d.exec(t)) != null;) {
          if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o) continue;
          if (a = [...o].length, s[3] || s[4]) {
            c += a;
            continue;
          } else if ((s[5] || s[6]) && r % 3 && !((r + a) % 3)) {
            h += a;
            continue;
          }
          if (c -= a, c > 0) continue;
          a = Math.min(a, a + c + h);
          const u = [...s[0]][0].length,
            f = e.slice(0, r + s.index + u + a);
          if (Math.min(r, a) % 2) {
            const m = f.slice(1, -1);
            return {
              type: "em",
              raw: f,
              text: m,
              tokens: this.lexer.inlineTokens(m)
            };
          }
          const p = f.slice(2, -2);
          return {
            type: "strong",
            raw: f,
            text: p,
            tokens: this.lexer.inlineTokens(p)
          };
        }
      }
    }
    codespan(e) {
      const t = this.rules.inline.code.exec(e);
      if (t) {
        let i = t[2].replace(/\n/g, " ");
        const s = /[^ ]/.test(i),
          n = /^ /.test(i) && / $/.test(i);
        return s && n && (i = i.substring(1, i.length - 1)), i = tt(i, !0), {
          type: "codespan",
          raw: t[0],
          text: i
        };
      }
    }
    br(e) {
      const t = this.rules.inline.br.exec(e);
      if (t) return {
        type: "br",
        raw: t[0]
      };
    }
    del(e) {
      const t = this.rules.inline.del.exec(e);
      if (t) return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
    }
    autolink(e) {
      const t = this.rules.inline.autolink.exec(e);
      if (t) {
        let i, s;
        return t[2] === "@" ? (i = tt(t[1]), s = "mailto:" + i) : (i = tt(t[1]), s = i), {
          type: "link",
          raw: t[0],
          text: i,
          href: s,
          tokens: [{
            type: "text",
            raw: i,
            text: i
          }]
        };
      }
    }
    url(e) {
      let t;
      if (t = this.rules.inline.url.exec(e)) {
        let i, s;
        if (t[2] === "@") i = tt(t[0]), s = "mailto:" + i;else {
          let n;
          do n = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""; while (n !== t[0]);
          i = tt(t[0]), t[1] === "www." ? s = "http://" + t[0] : s = t[0];
        }
        return {
          type: "link",
          raw: t[0],
          text: i,
          href: s,
          tokens: [{
            type: "text",
            raw: i,
            text: i
          }]
        };
      }
    }
    inlineText(e) {
      const t = this.rules.inline.text.exec(e);
      if (t) {
        let i;
        return this.lexer.state.inRawBlock ? i = t[0] : i = tt(t[0]), {
          type: "text",
          raw: t[0],
          text: i
        };
      }
    }
  },
  Wg = /^(?: *(?:\n|$))+/,
  Vg = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/,
  Gg = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,
  Os = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
  qg = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,
  ud = /(?:[*+-]|\d{1,9}[.)])/,
  fd = ae(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, ud).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(),
  ea = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,
  Kg = /^[^\n]+/,
  ta = /(?!\s*\])(?:\\.|[^\[\]\\])+/,
  Yg = ae(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", ta).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),
  jg = ae(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, ud).getRegex(),
  Jn = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",
  ia = /<!--(?:-?>|[\s\S]*?(?:-->|$))/,
  Xg = ae("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", ia).replace("tag", Jn).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),
  pd = ae(ea).replace("hr", Os).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Jn).getRegex(),
  Zg = ae(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", pd).getRegex(),
  sa = {
    blockquote: Zg,
    code: Vg,
    def: Yg,
    fences: Gg,
    heading: qg,
    hr: Os,
    html: Xg,
    lheading: fd,
    list: jg,
    newline: Wg,
    paragraph: pd,
    table: Ms,
    text: Kg
  },
  gd = ae("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", Os).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Jn).getRegex(),
  Qg = {
    ...sa,
    table: gd,
    paragraph: ae(ea).replace("hr", Os).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gd).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Jn).getRegex()
  },
  Jg = {
    ...sa,
    html: ae(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", ia).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: Ms,
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: ae(ea).replace("hr", Os).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", fd).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
  },
  md = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
  em = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,
  vd = /^( {2,}|\\)\n(?!\s*$)/,
  tm = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,
  Fs = "\\p{P}\\p{S}",
  im = ae(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, Fs).getRegex(),
  sm = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g,
  nm = ae(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, Fs).getRegex(),
  rm = ae("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, Fs).getRegex(),
  om = ae("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, Fs).getRegex(),
  am = ae(/\\([punct])/, "gu").replace(/punct/g, Fs).getRegex(),
  lm = ae(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),
  cm = ae(ia).replace("(?:-->|$)", "-->").getRegex(),
  hm = ae("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", cm).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),
  er = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,
  dm = ae(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", er).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),
  bd = ae(/^!?\[(label)\]\[(ref)\]/).replace("label", er).replace("ref", ta).getRegex(),
  yd = ae(/^!?\[(ref)\](?:\[\])?/).replace("ref", ta).getRegex(),
  um = ae("reflink|nolink(?!\\()", "g").replace("reflink", bd).replace("nolink", yd).getRegex(),
  na = {
    _backpedal: Ms,
    anyPunctuation: am,
    autolink: lm,
    blockSkip: sm,
    br: vd,
    code: em,
    del: Ms,
    emStrongLDelim: nm,
    emStrongRDelimAst: rm,
    emStrongRDelimUnd: om,
    escape: md,
    link: dm,
    nolink: yd,
    punctuation: im,
    reflink: bd,
    reflinkSearch: um,
    tag: hm,
    text: tm,
    url: Ms
  },
  fm = {
    ...na,
    link: ae(/^!?\[(label)\]\((.*?)\)/).replace("label", er).getRegex(),
    reflink: ae(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", er).getRegex()
  },
  ra = {
    ...na,
    escape: ae(md).replace("])", "~|])").getRegex(),
    url: ae(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
    _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
    text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
  },
  pm = {
    ...ra,
    br: ae(vd).replace("{2,}", "*").getRegex(),
    text: ae(ra.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
  },
  tr = {
    normal: sa,
    gfm: Qg,
    pedantic: Jg
  },
  Bs = {
    normal: na,
    gfm: ra,
    breaks: pm,
    pedantic: fm
  },
  vi = class Ya {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(t) {
      this.tokens = [], this.tokens.links = Object.create(null), this.options = t || jt, this.options.tokenizer = this.options.tokenizer || new Qn(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
        inLink: !1,
        inRawBlock: !1,
        top: !0
      };
      const i = {
        block: tr.normal,
        inline: Bs.normal
      };
      this.options.pedantic ? (i.block = tr.pedantic, i.inline = Bs.pedantic) : this.options.gfm && (i.block = tr.gfm, this.options.breaks ? i.inline = Bs.breaks : i.inline = Bs.gfm), this.tokenizer.rules = i;
    }
    static get rules() {
      return {
        block: tr,
        inline: Bs
      };
    }
    static lex(t, i) {
      return new Ya(i).lex(t);
    }
    static lexInline(t, i) {
      return new Ya(i).inlineTokens(t);
    }
    lex(t) {
      t = t.replace(/\r\n|\r/g, `
`), this.blockTokens(t, this.tokens);
      for (let i = 0; i < this.inlineQueue.length; i++) {
        const s = this.inlineQueue[i];
        this.inlineTokens(s.src, s.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(t, i = [], s = !1) {
      this.options.pedantic ? t = t.replace(/\t/g, "    ").replace(/^ +$/gm, "") : t = t.replace(/^( *)(\t+)/gm, (a, c, h) => c + "    ".repeat(h.length));
      let n, r, o;
      for (; t;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(a => (n = a.call({
        lexer: this
      }, t, i)) ? (t = t.substring(n.raw.length), i.push(n), !0) : !1))) {
        if (n = this.tokenizer.space(t)) {
          t = t.substring(n.raw.length), n.raw.length === 1 && i.length > 0 ? i[i.length - 1].raw += `
` : i.push(n);
          continue;
        }
        if (n = this.tokenizer.code(t)) {
          t = t.substring(n.raw.length), r = i[i.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + n.raw, r.text += `
` + n.text, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : i.push(n);
          continue;
        }
        if (n = this.tokenizer.fences(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.heading(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.hr(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.blockquote(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.list(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.html(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.def(t)) {
          t = t.substring(n.raw.length), r = i[i.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + n.raw, r.text += `
` + n.raw, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : this.tokens.links[n.tag] || (this.tokens.links[n.tag] = {
            href: n.href,
            title: n.title
          });
          continue;
        }
        if (n = this.tokenizer.table(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (n = this.tokenizer.lheading(t)) {
          t = t.substring(n.raw.length), i.push(n);
          continue;
        }
        if (o = t, this.options.extensions && this.options.extensions.startBlock) {
          let a = 1 / 0;
          const c = t.slice(1);
          let h;
          this.options.extensions.startBlock.forEach(d => {
            h = d.call({
              lexer: this
            }, c), typeof h == "number" && h >= 0 && (a = Math.min(a, h));
          }), a < 1 / 0 && a >= 0 && (o = t.substring(0, a + 1));
        }
        if (this.state.top && (n = this.tokenizer.paragraph(o))) {
          r = i[i.length - 1], s && r?.type === "paragraph" ? (r.raw += `
` + n.raw, r.text += `
` + n.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : i.push(n), s = o.length !== t.length, t = t.substring(n.raw.length);
          continue;
        }
        if (n = this.tokenizer.text(t)) {
          t = t.substring(n.raw.length), r = i[i.length - 1], r && r.type === "text" ? (r.raw += `
` + n.raw, r.text += `
` + n.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : i.push(n);
          continue;
        }
        if (t) {
          const a = "Infinite loop on byte: " + t.charCodeAt(0);
          if (this.options.silent) {
            console.error(a);
            break;
          } else throw new Error(a);
        }
      }
      return this.state.top = !0, i;
    }
    inline(t, i = []) {
      return this.inlineQueue.push({
        src: t,
        tokens: i
      }), i;
    }
    inlineTokens(t, i = []) {
      let s,
        n,
        r,
        o = t,
        a,
        c,
        h;
      if (this.tokens.links) {
        const d = Object.keys(this.tokens.links);
        if (d.length > 0) for (; (a = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) d.includes(a[0].slice(a[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (a = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      for (; (a = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, a.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; t;) if (c || (h = ""), c = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(d => (s = d.call({
        lexer: this
      }, t, i)) ? (t = t.substring(s.raw.length), i.push(s), !0) : !1))) {
        if (s = this.tokenizer.escape(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.tag(t)) {
          t = t.substring(s.raw.length), n = i[i.length - 1], n && s.type === "text" && n.type === "text" ? (n.raw += s.raw, n.text += s.text) : i.push(s);
          continue;
        }
        if (s = this.tokenizer.link(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.reflink(t, this.tokens.links)) {
          t = t.substring(s.raw.length), n = i[i.length - 1], n && s.type === "text" && n.type === "text" ? (n.raw += s.raw, n.text += s.text) : i.push(s);
          continue;
        }
        if (s = this.tokenizer.emStrong(t, o, h)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.codespan(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.br(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.del(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (s = this.tokenizer.autolink(t)) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (!this.state.inLink && (s = this.tokenizer.url(t))) {
          t = t.substring(s.raw.length), i.push(s);
          continue;
        }
        if (r = t, this.options.extensions && this.options.extensions.startInline) {
          let d = 1 / 0;
          const u = t.slice(1);
          let f;
          this.options.extensions.startInline.forEach(p => {
            f = p.call({
              lexer: this
            }, u), typeof f == "number" && f >= 0 && (d = Math.min(d, f));
          }), d < 1 / 0 && d >= 0 && (r = t.substring(0, d + 1));
        }
        if (s = this.tokenizer.inlineText(r)) {
          t = t.substring(s.raw.length), s.raw.slice(-1) !== "_" && (h = s.raw.slice(-1)), c = !0, n = i[i.length - 1], n && n.type === "text" ? (n.raw += s.raw, n.text += s.text) : i.push(s);
          continue;
        }
        if (t) {
          const d = "Infinite loop on byte: " + t.charCodeAt(0);
          if (this.options.silent) {
            console.error(d);
            break;
          } else throw new Error(d);
        }
      }
      return i;
    }
  },
  es = class {
    options;
    parser;
    constructor(e) {
      this.options = e || jt;
    }
    space(e) {
      return "";
    }
    code({
      text: e,
      lang: t,
      escaped: i
    }) {
      const s = (t || "").match(/^\S*/)?.[0],
        n = e.replace(/\n$/, "") + `
`;
      return s ? '<pre><code class="language-' + tt(s) + '">' + (i ? n : tt(n, !0)) + `</code></pre>
` : "<pre><code>" + (i ? n : tt(n, !0)) + `</code></pre>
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
      depth: t
    }) {
      return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      const t = e.ordered,
        i = e.start;
      let s = "";
      for (let o = 0; o < e.items.length; o++) {
        const a = e.items[o];
        s += this.listitem(a);
      }
      const n = t ? "ol" : "ul",
        r = t && i !== 1 ? ' start="' + i + '"' : "";
      return "<" + n + r + `>
` + s + "</" + n + `>
`;
    }
    listitem(e) {
      let t = "";
      if (e.task) {
        const i = this.checkbox({
          checked: !!e.checked
        });
        e.loose ? e.tokens.length > 0 && e.tokens[0].type === "paragraph" ? (e.tokens[0].text = i + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = i + " " + e.tokens[0].tokens[0].text)) : e.tokens.unshift({
          type: "text",
          raw: i + " ",
          text: i + " "
        }) : t += i + " ";
      }
      return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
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
      let t = "",
        i = "";
      for (let n = 0; n < e.header.length; n++) i += this.tablecell(e.header[n]);
      t += this.tablerow({
        text: i
      });
      let s = "";
      for (let n = 0; n < e.rows.length; n++) {
        const r = e.rows[n];
        i = "";
        for (let o = 0; o < r.length; o++) i += this.tablecell(r[o]);
        s += this.tablerow({
          text: i
        });
      }
      return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + s + `</table>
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
      const t = this.parser.parseInline(e.tokens),
        i = e.header ? "th" : "td";
      return (e.align ? `<${i} align="${e.align}">` : `<${i}>`) + t + `</${i}>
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
      title: t,
      tokens: i
    }) {
      const s = this.parser.parseInline(i),
        n = cd(e);
      if (n === null) return s;
      e = n;
      let r = '<a href="' + e + '"';
      return t && (r += ' title="' + t + '"'), r += ">" + s + "</a>", r;
    }
    image({
      href: e,
      title: t,
      text: i
    }) {
      const s = cd(e);
      if (s === null) return i;
      e = s;
      let n = `<img src="${e}" alt="${i}"`;
      return t && (n += ` title="${t}"`), n += ">", n;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : e.text;
    }
  },
  oa = class {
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
  bi = class ja {
    options;
    renderer;
    textRenderer;
    constructor(t) {
      this.options = t || jt, this.options.renderer = this.options.renderer || new es(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new oa();
    }
    static parse(t, i) {
      return new ja(i).parse(t);
    }
    static parseInline(t, i) {
      return new ja(i).parseInline(t);
    }
    parse(t, i = !0) {
      let s = "";
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const a = r,
            c = this.options.extensions.renderers[a.type].call({
              parser: this
            }, a);
          if (c !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(a.type)) {
            s += c || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "space":
            {
              s += this.renderer.space(o);
              continue;
            }
          case "hr":
            {
              s += this.renderer.hr(o);
              continue;
            }
          case "heading":
            {
              s += this.renderer.heading(o);
              continue;
            }
          case "code":
            {
              s += this.renderer.code(o);
              continue;
            }
          case "table":
            {
              s += this.renderer.table(o);
              continue;
            }
          case "blockquote":
            {
              s += this.renderer.blockquote(o);
              continue;
            }
          case "list":
            {
              s += this.renderer.list(o);
              continue;
            }
          case "html":
            {
              s += this.renderer.html(o);
              continue;
            }
          case "paragraph":
            {
              s += this.renderer.paragraph(o);
              continue;
            }
          case "text":
            {
              let a = o,
                c = this.renderer.text(a);
              for (; n + 1 < t.length && t[n + 1].type === "text";) a = t[++n], c += `
` + this.renderer.text(a);
              i ? s += this.renderer.paragraph({
                type: "paragraph",
                raw: c,
                text: c,
                tokens: [{
                  type: "text",
                  raw: c,
                  text: c
                }]
              }) : s += c;
              continue;
            }
          default:
            {
              const a = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(a), "";
              throw new Error(a);
            }
        }
      }
      return s;
    }
    parseInline(t, i) {
      i = i || this.renderer;
      let s = "";
      for (let n = 0; n < t.length; n++) {
        const r = t[n];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const a = this.options.extensions.renderers[r.type].call({
            parser: this
          }, r);
          if (a !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
            s += a || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "escape":
            {
              s += i.text(o);
              break;
            }
          case "html":
            {
              s += i.html(o);
              break;
            }
          case "link":
            {
              s += i.link(o);
              break;
            }
          case "image":
            {
              s += i.image(o);
              break;
            }
          case "strong":
            {
              s += i.strong(o);
              break;
            }
          case "em":
            {
              s += i.em(o);
              break;
            }
          case "codespan":
            {
              s += i.codespan(o);
              break;
            }
          case "br":
            {
              s += i.br(o);
              break;
            }
          case "del":
            {
              s += i.del(o);
              break;
            }
          case "text":
            {
              s += i.text(o);
              break;
            }
          default:
            {
              const a = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(a), "";
              throw new Error(a);
            }
        }
      }
      return s;
    }
  },
  ir = class {
    options;
    constructor(e) {
      this.options = e || jt;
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
  gm = class {
    defaults = Jo();
    options = this.setOptions;
    parse = this.parseMarkdown(vi.lex, bi.parse);
    parseInline = this.parseMarkdown(vi.lexInline, bi.parseInline);
    Parser = bi;
    Renderer = es;
    TextRenderer = oa;
    Lexer = vi;
    Tokenizer = Qn;
    Hooks = ir;
    constructor(...e) {
      this.use(...e);
    }
    walkTokens(e, t) {
      let i = [];
      for (const s of e) switch (i = i.concat(t.call(this, s)), s.type) {
        case "table":
          {
            const n = s;
            for (const r of n.header) i = i.concat(this.walkTokens(r.tokens, t));
            for (const r of n.rows) for (const o of r) i = i.concat(this.walkTokens(o.tokens, t));
            break;
          }
        case "list":
          {
            const n = s;
            i = i.concat(this.walkTokens(n.items, t));
            break;
          }
        default:
          {
            const n = s;
            this.defaults.extensions?.childTokens?.[n.type] ? this.defaults.extensions.childTokens[n.type].forEach(r => {
              const o = n[r].flat(1 / 0);
              i = i.concat(this.walkTokens(o, t));
            }) : n.tokens && (i = i.concat(this.walkTokens(n.tokens, t)));
          }
      }
      return i;
    }
    use(...e) {
      const t = this.defaults.extensions || {
        renderers: {},
        childTokens: {}
      };
      return e.forEach(i => {
        const s = {
          ...i
        };
        if (s.async = this.defaults.async || s.async || !1, i.extensions && (i.extensions.forEach(n => {
          if (!n.name) throw new Error("extension name required");
          if ("renderer" in n) {
            const r = t.renderers[n.name];
            r ? t.renderers[n.name] = function (...o) {
              let a = n.renderer.apply(this, o);
              return a === !1 && (a = r.apply(this, o)), a;
            } : t.renderers[n.name] = n.renderer;
          }
          if ("tokenizer" in n) {
            if (!n.level || n.level !== "block" && n.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            const r = t[n.level];
            r ? r.unshift(n.tokenizer) : t[n.level] = [n.tokenizer], n.start && (n.level === "block" ? t.startBlock ? t.startBlock.push(n.start) : t.startBlock = [n.start] : n.level === "inline" && (t.startInline ? t.startInline.push(n.start) : t.startInline = [n.start]));
          }
          "childTokens" in n && n.childTokens && (t.childTokens[n.name] = n.childTokens);
        }), s.extensions = t), i.renderer) {
          const n = this.defaults.renderer || new es(this.defaults);
          for (const r in i.renderer) {
            if (!(r in n)) throw new Error(`renderer '${r}' does not exist`);
            if (["options", "parser"].includes(r)) continue;
            const o = r,
              a = i.renderer[o],
              c = n[o];
            n[o] = (...h) => {
              let d = a.apply(n, h);
              return d === !1 && (d = c.apply(n, h)), d || "";
            };
          }
          s.renderer = n;
        }
        if (i.tokenizer) {
          const n = this.defaults.tokenizer || new Qn(this.defaults);
          for (const r in i.tokenizer) {
            if (!(r in n)) throw new Error(`tokenizer '${r}' does not exist`);
            if (["options", "rules", "lexer"].includes(r)) continue;
            const o = r,
              a = i.tokenizer[o],
              c = n[o];
            n[o] = (...h) => {
              let d = a.apply(n, h);
              return d === !1 && (d = c.apply(n, h)), d;
            };
          }
          s.tokenizer = n;
        }
        if (i.hooks) {
          const n = this.defaults.hooks || new ir();
          for (const r in i.hooks) {
            if (!(r in n)) throw new Error(`hook '${r}' does not exist`);
            if (r === "options") continue;
            const o = r,
              a = i.hooks[o],
              c = n[o];
            ir.passThroughHooks.has(r) ? n[o] = h => {
              if (this.defaults.async) return Promise.resolve(a.call(n, h)).then(u => c.call(n, u));
              const d = a.call(n, h);
              return c.call(n, d);
            } : n[o] = (...h) => {
              let d = a.apply(n, h);
              return d === !1 && (d = c.apply(n, h)), d;
            };
          }
          s.hooks = n;
        }
        if (i.walkTokens) {
          const n = this.defaults.walkTokens,
            r = i.walkTokens;
          s.walkTokens = function (o) {
            let a = [];
            return a.push(r.call(this, o)), n && (a = a.concat(n.call(this, o))), a;
          };
        }
        this.defaults = {
          ...this.defaults,
          ...s
        };
      }), this;
    }
    setOptions(e) {
      return this.defaults = {
        ...this.defaults,
        ...e
      }, this;
    }
    lexer(e, t) {
      return vi.lex(e, t ?? this.defaults);
    }
    parser(e, t) {
      return bi.parse(e, t ?? this.defaults);
    }
    parseMarkdown(e, t) {
      return (s, n) => {
        const r = {
            ...n
          },
          o = {
            ...this.defaults,
            ...r
          },
          a = this.onError(!!o.silent, !!o.async);
        if (this.defaults.async === !0 && r.async === !1) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof s > "u" || s === null) return a(new Error("marked(): input parameter is undefined or null"));
        if (typeof s != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(s) + ", string expected"));
        if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(s) : s).then(c => e(c, o)).then(c => o.hooks ? o.hooks.processAllTokens(c) : c).then(c => o.walkTokens ? Promise.all(this.walkTokens(c, o.walkTokens)).then(() => c) : c).then(c => t(c, o)).then(c => o.hooks ? o.hooks.postprocess(c) : c).catch(a);
        try {
          o.hooks && (s = o.hooks.preprocess(s));
          let c = e(s, o);
          o.hooks && (c = o.hooks.processAllTokens(c)), o.walkTokens && this.walkTokens(c, o.walkTokens);
          let h = t(c, o);
          return o.hooks && (h = o.hooks.postprocess(h)), h;
        } catch (c) {
          return a(c);
        }
      };
    }
    onError(e, t) {
      return i => {
        if (i.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          const s = "<p>An error occurred:</p><pre>" + tt(i.message + "", !0) + "</pre>";
          return t ? Promise.resolve(s) : s;
        }
        if (t) return Promise.reject(i);
        throw i;
      };
    }
  },
  yi = new gm();