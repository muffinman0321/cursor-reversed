var Hs = class {
    options;
    rules;
    lexer;
    constructor(e) {
      this.options = e || ze;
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
        const n = t[0].replace(/^ {1,4}/gm, "");
        return {
          type: "code",
          raw: t[0],
          codeBlockStyle: "indented",
          text: this.options.pedantic ? n : sn(n, `
`)
        };
      }
    }
    fences(e) {
      const t = this.rules.block.fences.exec(e);
      if (t) {
        const n = t[0],
          a = jk(n, t[3] || "");
        return {
          type: "code",
          raw: n,
          lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
          text: a
        };
      }
    }
    heading(e) {
      const t = this.rules.block.heading.exec(e);
      if (t) {
        let n = t[2].trim();
        if (/#$/.test(n)) {
          const a = sn(n, "#");
          (this.options.pedantic || !a || / $/.test(a)) && (n = a.trim());
        }
        return {
          type: "heading",
          raw: t[0],
          depth: t[1].length,
          text: n,
          tokens: this.lexer.inline(n)
        };
      }
    }
    hr(e) {
      const t = this.rules.block.hr.exec(e);
      if (t) return {
        type: "hr",
        raw: sn(t[0], `
`)
      };
    }
    blockquote(e) {
      const t = this.rules.block.blockquote.exec(e);
      if (t) {
        let n = sn(t[0], `
`).split(`
`),
          a = "",
          s = "";
        const r = [];
        for (; n.length > 0;) {
          let o = !1;
          const l = [];
          let c;
          for (c = 0; c < n.length; c++) if (/^ {0,3}>/.test(n[c])) l.push(n[c]), o = !0;else if (!o) l.push(n[c]);else break;
          n = n.slice(c);
          const u = l.join(`
`),
            d = u.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
          a = a ? `${a}
${u}` : u, s = s ? `${s}
${d}` : d;
          const m = this.lexer.state.top;
          if (this.lexer.state.top = !0, this.lexer.blockTokens(d, r, !0), this.lexer.state.top = m, n.length === 0) break;
          const h = r[r.length - 1];
          if (h?.type === "code") break;
          if (h?.type === "blockquote") {
            const f = h,
              _ = f.raw + `
` + n.join(`
`),
              R = this.blockquote(_);
            r[r.length - 1] = R, a = a.substring(0, a.length - f.raw.length) + R.raw, s = s.substring(0, s.length - f.text.length) + R.text;
            break;
          } else if (h?.type === "list") {
            const f = h,
              _ = f.raw + `
` + n.join(`
`),
              R = this.list(_);
            r[r.length - 1] = R, a = a.substring(0, a.length - h.raw.length) + R.raw, s = s.substring(0, s.length - f.raw.length) + R.raw, n = _.substring(r[r.length - 1].raw.length).split(`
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
    list(e) {
      let t = this.rules.block.list.exec(e);
      if (t) {
        let n = t[1].trim();
        const a = n.length > 1,
          s = {
            type: "list",
            raw: "",
            ordered: a,
            start: a ? +n.slice(0, -1) : "",
            loose: !1,
            items: []
          };
        n = a ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = a ? n : "[*+-]");
        const r = new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`);
        let o = !1;
        for (; e;) {
          let l = !1,
            c = "",
            u = "";
          if (!(t = r.exec(e)) || this.rules.block.hr.test(e)) break;
          c = t[0], e = e.substring(c.length);
          let d = t[2].split(`
`, 1)[0].replace(/^\t+/, I => " ".repeat(3 * I.length)),
            m = e.split(`
`, 1)[0],
            h = !d.trim(),
            f = 0;
          if (this.options.pedantic ? (f = 2, u = d.trimStart()) : h ? f = t[1].length + 1 : (f = t[2].search(/[^ ]/), f = f > 4 ? 1 : f, u = d.slice(f), f += t[1].length), h && /^ *$/.test(m) && (c += m + `
`, e = e.substring(m.length + 1), l = !0), !l) {
            const I = new RegExp(`^ {0,${Math.min(3, f - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
              F = new RegExp(`^ {0,${Math.min(3, f - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
              $ = new RegExp(`^ {0,${Math.min(3, f - 1)}}(?:\`\`\`|~~~)`),
              G = new RegExp(`^ {0,${Math.min(3, f - 1)}}#`);
            for (; e;) {
              const Pe = e.split(`
`, 1)[0];
              if (m = Pe, this.options.pedantic && (m = m.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), $.test(m) || G.test(m) || I.test(m) || F.test(e)) break;
              if (m.search(/[^ ]/) >= f || !m.trim()) u += `
` + m.slice(f);else {
                if (h || d.search(/[^ ]/) >= 4 || $.test(d) || G.test(d) || F.test(d)) break;
                u += `
` + m;
              }
              !h && !m.trim() && (h = !0), c += Pe + `
`, e = e.substring(Pe.length + 1), d = m.slice(f);
            }
          }
          s.loose || (o ? s.loose = !0 : /\n *\n *$/.test(c) && (o = !0));
          let _ = null,
            R;
          this.options.gfm && (_ = /^\[[ xX]\] /.exec(u), _ && (R = _[0] !== "[ ] ", u = u.replace(/^\[[ xX]\] +/, ""))), s.items.push({
            type: "list_item",
            raw: c,
            task: !!_,
            checked: R,
            loose: !1,
            text: u,
            tokens: []
          }), s.raw += c;
        }
        s.items[s.items.length - 1].raw = s.items[s.items.length - 1].raw.trimEnd(), s.items[s.items.length - 1].text = s.items[s.items.length - 1].text.trimEnd(), s.raw = s.raw.trimEnd();
        for (let l = 0; l < s.items.length; l++) if (this.lexer.state.top = !1, s.items[l].tokens = this.lexer.blockTokens(s.items[l].text, []), !s.loose) {
          const c = s.items[l].tokens.filter(d => d.type === "space"),
            u = c.length > 0 && c.some(d => /\n.*\n/.test(d.raw));
          s.loose = u;
        }
        if (s.loose) for (let l = 0; l < s.items.length; l++) s.items[l].loose = !0;
        return s;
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
        const n = t[1].toLowerCase().replace(/\s+/g, " "),
          a = t[2] ? t[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
          s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
        return {
          type: "def",
          tag: n,
          raw: t[0],
          href: a,
          title: s
        };
      }
    }
    table(e) {
      const t = this.rules.block.table.exec(e);
      if (!t || !/[:|]/.test(t[2])) return;
      const n = Jc(t[1]),
        a = t[2].replace(/^\||\| *$/g, "").split("|"),
        s = t[3] && t[3].trim() ? t[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
        r = {
          type: "table",
          raw: t[0],
          header: [],
          align: [],
          rows: []
        };
      if (n.length === a.length) {
        for (const o of a) /^ *-+: *$/.test(o) ? r.align.push("right") : /^ *:-+: *$/.test(o) ? r.align.push("center") : /^ *:-+ *$/.test(o) ? r.align.push("left") : r.align.push(null);
        for (let o = 0; o < n.length; o++) r.header.push({
          text: n[o],
          tokens: this.lexer.inline(n[o]),
          header: !0,
          align: r.align[o]
        });
        for (const o of s) r.rows.push(Jc(o, r.header.length).map((l, c) => ({
          text: l,
          tokens: this.lexer.inline(l),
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
        const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
        return {
          type: "paragraph",
          raw: t[0],
          text: n,
          tokens: this.lexer.inline(n)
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
        text: de(t[1])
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
        const n = t[2].trim();
        if (!this.options.pedantic && /^</.test(n)) {
          if (!/>$/.test(n)) return;
          const r = sn(n.slice(0, -1), "\\");
          if ((n.length - r.length) % 2 === 0) return;
        } else {
          const r = Xk(t[2], "()");
          if (r > -1) {
            const l = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
            t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, l).trim(), t[3] = "";
          }
        }
        let a = t[2],
          s = "";
        if (this.options.pedantic) {
          const r = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(a);
          r && (a = r[1], s = r[3]);
        } else s = t[3] ? t[3].slice(1, -1) : "";
        return a = a.trim(), /^</.test(a) && (this.options.pedantic && !/>$/.test(n) ? a = a.slice(1) : a = a.slice(1, -1)), Vc(t, {
          href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
          title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
        }, t[0], this.lexer);
      }
    }
    reflink(e, t) {
      let n;
      if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
        const a = (n[2] || n[1]).replace(/\s+/g, " "),
          s = t[a.toLowerCase()];
        if (!s) {
          const r = n[0].charAt(0);
          return {
            type: "text",
            raw: r,
            text: r
          };
        }
        return Vc(n, s, n[0], this.lexer);
      }
    }
    emStrong(e, t, n = "") {
      let a = this.rules.inline.emStrongLDelim.exec(e);
      if (!a || a[3] && n.match(/[\p{L}\p{N}]/u)) return;
      if (!(a[1] || a[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
        const r = [...a[0]].length - 1;
        let o,
          l,
          c = r,
          u = 0;
        const d = a[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (d.lastIndex = 0, t = t.slice(-1 * e.length + r); (a = d.exec(t)) != null;) {
          if (o = a[1] || a[2] || a[3] || a[4] || a[5] || a[6], !o) continue;
          if (l = [...o].length, a[3] || a[4]) {
            c += l;
            continue;
          } else if ((a[5] || a[6]) && r % 3 && !((r + l) % 3)) {
            u += l;
            continue;
          }
          if (c -= l, c > 0) continue;
          l = Math.min(l, l + c + u);
          const m = [...a[0]][0].length,
            h = e.slice(0, r + a.index + m + l);
          if (Math.min(r, l) % 2) {
            const _ = h.slice(1, -1);
            return {
              type: "em",
              raw: h,
              text: _,
              tokens: this.lexer.inlineTokens(_)
            };
          }
          const f = h.slice(2, -2);
          return {
            type: "strong",
            raw: h,
            text: f,
            tokens: this.lexer.inlineTokens(f)
          };
        }
      }
    }
    codespan(e) {
      const t = this.rules.inline.code.exec(e);
      if (t) {
        let n = t[2].replace(/\n/g, " ");
        const a = /[^ ]/.test(n),
          s = /^ /.test(n) && / $/.test(n);
        return a && s && (n = n.substring(1, n.length - 1)), n = de(n, !0), {
          type: "codespan",
          raw: t[0],
          text: n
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
        let n, a;
        return t[2] === "@" ? (n = de(t[1]), a = "mailto:" + n) : (n = de(t[1]), a = n), {
          type: "link",
          raw: t[0],
          text: n,
          href: a,
          tokens: [{
            type: "text",
            raw: n,
            text: n
          }]
        };
      }
    }
    url(e) {
      let t;
      if (t = this.rules.inline.url.exec(e)) {
        let n, a;
        if (t[2] === "@") n = de(t[0]), a = "mailto:" + n;else {
          let s;
          do s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""; while (s !== t[0]);
          n = de(t[0]), t[1] === "www." ? a = "http://" + t[0] : a = t[0];
        }
        return {
          type: "link",
          raw: t[0],
          text: n,
          href: a,
          tokens: [{
            type: "text",
            raw: n,
            text: n
          }]
        };
      }
    }
    inlineText(e) {
      const t = this.rules.inline.text.exec(e);
      if (t) {
        let n;
        return this.lexer.state.inRawBlock ? n = t[0] : n = de(t[0]), {
          type: "text",
          raw: t[0],
          text: n
        };
      }
    }
  },
  Qk = /^(?: *(?:\n|$))+/,
  Zk = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/,
  e7 = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,
  rn = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,
  t7 = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,
  Hc = /(?:[*+-]|\d{1,9}[.)])/,
  Yc = P(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, Hc).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(),
  Oi = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,
  n7 = /^[^\n]+/,
  Mi = /(?!\s*\])(?:\\.|[^\[\]\\])+/,
  a7 = P(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", Mi).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),
  s7 = P(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Hc).getRegex(),
  Ys = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",
  Li = /<!--(?:-?>|[\s\S]*?(?:-->|$))/,
  r7 = P("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", Li).replace("tag", Ys).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),
  Kc = P(Oi).replace("hr", rn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Ys).getRegex(),
  i7 = P(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Kc).getRegex(),
  Ui = {
    blockquote: i7,
    code: Zk,
    def: a7,
    fences: e7,
    heading: t7,
    hr: rn,
    html: r7,
    lheading: Yc,
    list: s7,
    newline: Qk,
    paragraph: Kc,
    table: an,
    text: n7
  },
  zc = P("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", rn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Ys).getRegex(),
  o7 = {
    ...Ui,
    table: zc,
    paragraph: P(Oi).replace("hr", rn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", zc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Ys).getRegex()
  },
  l7 = {
    ...Ui,
    html: P(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", Li).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: an,
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: P(Oi).replace("hr", rn).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Yc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
  },
  Xc = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,
  c7 = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,
  jc = /^( {2,}|\\)\n(?!\s*$)/,
  u7 = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,
  on = "\\p{P}\\p{S}",
  d7 = P(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, on).getRegex(),
  m7 = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g,
  g7 = P(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, on).getRegex(),
  h7 = P("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, on).getRegex(),
  p7 = P("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, on).getRegex(),
  f7 = P(/\\([punct])/, "gu").replace(/punct/g, on).getRegex(),
  T7 = P(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),
  _7 = P(Li).replace("(?:-->|$)", "-->").getRegex(),
  k7 = P("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", _7).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),
  Ks = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,
  v7 = P(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", Ks).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),
  Qc = P(/^!?\[(label)\]\[(ref)\]/).replace("label", Ks).replace("ref", Mi).getRegex(),
  Zc = P(/^!?\[(ref)\](?:\[\])?/).replace("ref", Mi).getRegex(),
  E7 = P("reflink|nolink(?!\\()", "g").replace("reflink", Qc).replace("nolink", Zc).getRegex(),
  xi = {
    _backpedal: an,
    anyPunctuation: f7,
    autolink: T7,
    blockSkip: m7,
    br: jc,
    code: c7,
    del: an,
    emStrongLDelim: g7,
    emStrongRDelimAst: h7,
    emStrongRDelimUnd: p7,
    escape: Xc,
    link: v7,
    nolink: Zc,
    punctuation: d7,
    reflink: Qc,
    reflinkSearch: E7,
    tag: k7,
    text: u7,
    url: an
  },
  y7 = {
    ...xi,
    link: P(/^!?\[(label)\]\((.*?)\)/).replace("label", Ks).getRegex(),
    reflink: P(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Ks).getRegex()
  },
  Pi = {
    ...xi,
    escape: P(Xc).replace("])", "~|])").getRegex(),
    url: P(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
    _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
    text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
  },
  S7 = {
    ...Pi,
    br: P(jc).replace("{2,}", "*").getRegex(),
    text: P(Pi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
  },
  zs = {
    normal: Ui,
    gfm: o7,
    pedantic: l7
  },
  ln = {
    normal: xi,
    gfm: Pi,
    breaks: S7,
    pedantic: y7
  },
  Xe = class eo {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(t) {
      this.tokens = [], this.tokens.links = Object.create(null), this.options = t || ze, this.options.tokenizer = this.options.tokenizer || new Hs(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
        inLink: !1,
        inRawBlock: !1,
        top: !0
      };
      const n = {
        block: zs.normal,
        inline: ln.normal
      };
      this.options.pedantic ? (n.block = zs.pedantic, n.inline = ln.pedantic) : this.options.gfm && (n.block = zs.gfm, this.options.breaks ? n.inline = ln.breaks : n.inline = ln.gfm), this.tokenizer.rules = n;
    }
    static get rules() {
      return {
        block: zs,
        inline: ln
      };
    }
    static lex(t, n) {
      return new eo(n).lex(t);
    }
    static lexInline(t, n) {
      return new eo(n).inlineTokens(t);
    }
    lex(t) {
      t = t.replace(/\r\n|\r/g, `
`), this.blockTokens(t, this.tokens);
      for (let n = 0; n < this.inlineQueue.length; n++) {
        const a = this.inlineQueue[n];
        this.inlineTokens(a.src, a.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(t, n = [], a = !1) {
      this.options.pedantic ? t = t.replace(/\t/g, "    ").replace(/^ +$/gm, "") : t = t.replace(/^( *)(\t+)/gm, (l, c, u) => c + "    ".repeat(u.length));
      let s, r, o;
      for (; t;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(l => (s = l.call({
        lexer: this
      }, t, n)) ? (t = t.substring(s.raw.length), n.push(s), !0) : !1))) {
        if (s = this.tokenizer.space(t)) {
          t = t.substring(s.raw.length), s.raw.length === 1 && n.length > 0 ? n[n.length - 1].raw += `
` : n.push(s);
          continue;
        }
        if (s = this.tokenizer.code(t)) {
          t = t.substring(s.raw.length), r = n[n.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s);
          continue;
        }
        if (s = this.tokenizer.fences(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.heading(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.hr(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.blockquote(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.list(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.html(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.def(t)) {
          t = t.substring(s.raw.length), r = n[n.length - 1], r && (r.type === "paragraph" || r.type === "text") ? (r.raw += `
` + s.raw, r.text += `
` + s.raw, this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
            href: s.href,
            title: s.title
          });
          continue;
        }
        if (s = this.tokenizer.table(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (s = this.tokenizer.lheading(t)) {
          t = t.substring(s.raw.length), n.push(s);
          continue;
        }
        if (o = t, this.options.extensions && this.options.extensions.startBlock) {
          let l = 1 / 0;
          const c = t.slice(1);
          let u;
          this.options.extensions.startBlock.forEach(d => {
            u = d.call({
              lexer: this
            }, c), typeof u == "number" && u >= 0 && (l = Math.min(l, u));
          }), l < 1 / 0 && l >= 0 && (o = t.substring(0, l + 1));
        }
        if (this.state.top && (s = this.tokenizer.paragraph(o))) {
          r = n[n.length - 1], a && r?.type === "paragraph" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s), a = o.length !== t.length, t = t.substring(s.raw.length);
          continue;
        }
        if (s = this.tokenizer.text(t)) {
          t = t.substring(s.raw.length), r = n[n.length - 1], r && r.type === "text" ? (r.raw += `
` + s.raw, r.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = r.text) : n.push(s);
          continue;
        }
        if (t) {
          const l = "Infinite loop on byte: " + t.charCodeAt(0);
          if (this.options.silent) {
            console.error(l);
            break;
          } else throw new Error(l);
        }
      }
      return this.state.top = !0, n;
    }
    inline(t, n = []) {
      return this.inlineQueue.push({
        src: t,
        tokens: n
      }), n;
    }
    inlineTokens(t, n = []) {
      let a,
        s,
        r,
        o = t,
        l,
        c,
        u;
      if (this.tokens.links) {
        const d = Object.keys(this.tokens.links);
        if (d.length > 0) for (; (l = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) d.includes(l[0].slice(l[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (l = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, l.index) + "[" + "a".repeat(l[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      for (; (l = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, l.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; t;) if (c || (u = ""), c = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(d => (a = d.call({
        lexer: this
      }, t, n)) ? (t = t.substring(a.raw.length), n.push(a), !0) : !1))) {
        if (a = this.tokenizer.escape(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.tag(t)) {
          t = t.substring(a.raw.length), s = n[n.length - 1], s && a.type === "text" && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : n.push(a);
          continue;
        }
        if (a = this.tokenizer.link(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.reflink(t, this.tokens.links)) {
          t = t.substring(a.raw.length), s = n[n.length - 1], s && a.type === "text" && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : n.push(a);
          continue;
        }
        if (a = this.tokenizer.emStrong(t, o, u)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.codespan(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.br(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.del(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (a = this.tokenizer.autolink(t)) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (!this.state.inLink && (a = this.tokenizer.url(t))) {
          t = t.substring(a.raw.length), n.push(a);
          continue;
        }
        if (r = t, this.options.extensions && this.options.extensions.startInline) {
          let d = 1 / 0;
          const m = t.slice(1);
          let h;
          this.options.extensions.startInline.forEach(f => {
            h = f.call({
              lexer: this
            }, m), typeof h == "number" && h >= 0 && (d = Math.min(d, h));
          }), d < 1 / 0 && d >= 0 && (r = t.substring(0, d + 1));
        }
        if (a = this.tokenizer.inlineText(r)) {
          t = t.substring(a.raw.length), a.raw.slice(-1) !== "_" && (u = a.raw.slice(-1)), c = !0, s = n[n.length - 1], s && s.type === "text" ? (s.raw += a.raw, s.text += a.text) : n.push(a);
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
      return n;
    }
  },
  cn = class {
    options;
    parser;
    constructor(e) {
      this.options = e || ze;
    }
    space(e) {
      return "";
    }
    code({
      text: e,
      lang: t,
      escaped: n
    }) {
      const a = (t || "").match(/^\S*/)?.[0],
        s = e.replace(/\n$/, "") + `
`;
      return a ? '<pre><code class="language-' + de(a) + '">' + (n ? s : de(s, !0)) + `</code></pre>
` : "<pre><code>" + (n ? s : de(s, !0)) + `</code></pre>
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
        n = e.start;
      let a = "";
      for (let o = 0; o < e.items.length; o++) {
        const l = e.items[o];
        a += this.listitem(l);
      }
      const s = t ? "ol" : "ul",
        r = t && n !== 1 ? ' start="' + n + '"' : "";
      return "<" + s + r + `>
` + a + "</" + s + `>
`;
    }
    listitem(e) {
      let t = "";
      if (e.task) {
        const n = this.checkbox({
          checked: !!e.checked
        });
        e.loose ? e.tokens.length > 0 && e.tokens[0].type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + e.tokens[0].tokens[0].text)) : e.tokens.unshift({
          type: "text",
          raw: n + " ",
          text: n + " "
        }) : t += n + " ";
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
        n = "";
      for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
      t += this.tablerow({
        text: n
      });
      let a = "";
      for (let s = 0; s < e.rows.length; s++) {
        const r = e.rows[s];
        n = "";
        for (let o = 0; o < r.length; o++) n += this.tablecell(r[o]);
        a += this.tablerow({
          text: n
        });
      }
      return a && (a = `<tbody>${a}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + a + `</table>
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
        n = e.header ? "th" : "td";
      return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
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
      tokens: n
    }) {
      const a = this.parser.parseInline(n),
        s = $c(e);
      if (s === null) return a;
      e = s;
      let r = '<a href="' + e + '"';
      return t && (r += ' title="' + t + '"'), r += ">" + a + "</a>", r;
    }
    image({
      href: e,
      title: t,
      text: n
    }) {
      const a = $c(e);
      if (a === null) return n;
      e = a;
      let s = `<img src="${e}" alt="${n}"`;
      return t && (s += ` title="${t}"`), s += ">", s;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : e.text;
    }
  },
  Ci = class {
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
  je = class to {
    options;
    renderer;
    textRenderer;
    constructor(t) {
      this.options = t || ze, this.options.renderer = this.options.renderer || new cn(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Ci();
    }
    static parse(t, n) {
      return new to(n).parse(t);
    }
    static parseInline(t, n) {
      return new to(n).parseInline(t);
    }
    parse(t, n = !0) {
      let a = "";
      for (let s = 0; s < t.length; s++) {
        const r = t[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const l = r,
            c = this.options.extensions.renderers[l.type].call({
              parser: this
            }, l);
          if (c !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(l.type)) {
            a += c || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "space":
            {
              a += this.renderer.space(o);
              continue;
            }
          case "hr":
            {
              a += this.renderer.hr(o);
              continue;
            }
          case "heading":
            {
              a += this.renderer.heading(o);
              continue;
            }
          case "code":
            {
              a += this.renderer.code(o);
              continue;
            }
          case "table":
            {
              a += this.renderer.table(o);
              continue;
            }
          case "blockquote":
            {
              a += this.renderer.blockquote(o);
              continue;
            }
          case "list":
            {
              a += this.renderer.list(o);
              continue;
            }
          case "html":
            {
              a += this.renderer.html(o);
              continue;
            }
          case "paragraph":
            {
              a += this.renderer.paragraph(o);
              continue;
            }
          case "text":
            {
              let l = o,
                c = this.renderer.text(l);
              for (; s + 1 < t.length && t[s + 1].type === "text";) l = t[++s], c += `
` + this.renderer.text(l);
              n ? a += this.renderer.paragraph({
                type: "paragraph",
                raw: c,
                text: c,
                tokens: [{
                  type: "text",
                  raw: c,
                  text: c
                }]
              }) : a += c;
              continue;
            }
          default:
            {
              const l = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(l), "";
              throw new Error(l);
            }
        }
      }
      return a;
    }
    parseInline(t, n) {
      n = n || this.renderer;
      let a = "";
      for (let s = 0; s < t.length; s++) {
        const r = t[s];
        if (this.options.extensions && this.options.extensions.renderers && this.options.extensions.renderers[r.type]) {
          const l = this.options.extensions.renderers[r.type].call({
            parser: this
          }, r);
          if (l !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
            a += l || "";
            continue;
          }
        }
        const o = r;
        switch (o.type) {
          case "escape":
            {
              a += n.text(o);
              break;
            }
          case "html":
            {
              a += n.html(o);
              break;
            }
          case "link":
            {
              a += n.link(o);
              break;
            }
          case "image":
            {
              a += n.image(o);
              break;
            }
          case "strong":
            {
              a += n.strong(o);
              break;
            }
          case "em":
            {
              a += n.em(o);
              break;
            }
          case "codespan":
            {
              a += n.codespan(o);
              break;
            }
          case "br":
            {
              a += n.br(o);
              break;
            }
          case "del":
            {
              a += n.del(o);
              break;
            }
          case "text":
            {
              a += n.text(o);
              break;
            }
          default:
            {
              const l = 'Token with "' + o.type + '" type was not found.';
              if (this.options.silent) return console.error(l), "";
              throw new Error(l);
            }
        }
      }
      return a;
    }
  },
  Xs = class {
    options;
    constructor(e) {
      this.options = e || ze;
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
  R7 = class {
    defaults = Di();
    options = this.setOptions;
    parse = this.parseMarkdown(Xe.lex, je.parse);
    parseInline = this.parseMarkdown(Xe.lexInline, je.parseInline);
    Parser = je;
    Renderer = cn;
    TextRenderer = Ci;
    Lexer = Xe;
    Tokenizer = Hs;
    Hooks = Xs;
    constructor(...e) {
      this.use(...e);
    }
    walkTokens(e, t) {
      let n = [];
      for (const a of e) switch (n = n.concat(t.call(this, a)), a.type) {
        case "table":
          {
            const s = a;
            for (const r of s.header) n = n.concat(this.walkTokens(r.tokens, t));
            for (const r of s.rows) for (const o of r) n = n.concat(this.walkTokens(o.tokens, t));
            break;
          }
        case "list":
          {
            const s = a;
            n = n.concat(this.walkTokens(s.items, t));
            break;
          }
        default:
          {
            const s = a;
            this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach(r => {
              const o = s[r].flat(1 / 0);
              n = n.concat(this.walkTokens(o, t));
            }) : s.tokens && (n = n.concat(this.walkTokens(s.tokens, t)));
          }
      }
      return n;
    }
    use(...e) {
      const t = this.defaults.extensions || {
        renderers: {},
        childTokens: {}
      };
      return e.forEach(n => {
        const a = {
          ...n
        };
        if (a.async = this.defaults.async || a.async || !1, n.extensions && (n.extensions.forEach(s => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s) {
            const r = t.renderers[s.name];
            r ? t.renderers[s.name] = function (...o) {
              let l = s.renderer.apply(this, o);
              return l === !1 && (l = r.apply(this, o)), l;
            } : t.renderers[s.name] = s.renderer;
          }
          if ("tokenizer" in s) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            const r = t[s.level];
            r ? r.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
        }), a.extensions = t), n.renderer) {
          const s = this.defaults.renderer || new cn(this.defaults);
          for (const r in n.renderer) {
            if (!(r in s)) throw new Error(`renderer '${r}' does not exist`);
            if (["options", "parser"].includes(r)) continue;
            const o = r,
              l = n.renderer[o],
              c = s[o];
            s[o] = (...u) => {
              let d = l.apply(s, u);
              return d === !1 && (d = c.apply(s, u)), d || "";
            };
          }
          a.renderer = s;
        }
        if (n.tokenizer) {
          const s = this.defaults.tokenizer || new Hs(this.defaults);
          for (const r in n.tokenizer) {
            if (!(r in s)) throw new Error(`tokenizer '${r}' does not exist`);
            if (["options", "rules", "lexer"].includes(r)) continue;
            const o = r,
              l = n.tokenizer[o],
              c = s[o];
            s[o] = (...u) => {
              let d = l.apply(s, u);
              return d === !1 && (d = c.apply(s, u)), d;
            };
          }
          a.tokenizer = s;
        }
        if (n.hooks) {
          const s = this.defaults.hooks || new Xs();
          for (const r in n.hooks) {
            if (!(r in s)) throw new Error(`hook '${r}' does not exist`);
            if (r === "options") continue;
            const o = r,
              l = n.hooks[o],
              c = s[o];
            Xs.passThroughHooks.has(r) ? s[o] = u => {
              if (this.defaults.async) return Promise.resolve(l.call(s, u)).then(m => c.call(s, m));
              const d = l.call(s, u);
              return c.call(s, d);
            } : s[o] = (...u) => {
              let d = l.apply(s, u);
              return d === !1 && (d = c.apply(s, u)), d;
            };
          }
          a.hooks = s;
        }
        if (n.walkTokens) {
          const s = this.defaults.walkTokens,
            r = n.walkTokens;
          a.walkTokens = function (o) {
            let l = [];
            return l.push(r.call(this, o)), s && (l = l.concat(s.call(this, o))), l;
          };
        }
        this.defaults = {
          ...this.defaults,
          ...a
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
      return Xe.lex(e, t ?? this.defaults);
    }
    parser(e, t) {
      return je.parse(e, t ?? this.defaults);
    }
    parseMarkdown(e, t) {
      return (a, s) => {
        const r = {
            ...s
          },
          o = {
            ...this.defaults,
            ...r
          },
          l = this.onError(!!o.silent, !!o.async);
        if (this.defaults.async === !0 && r.async === !1) return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof a > "u" || a === null) return l(new Error("marked(): input parameter is undefined or null"));
        if (typeof a != "string") return l(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(a) + ", string expected"));
        if (o.hooks && (o.hooks.options = o), o.async) return Promise.resolve(o.hooks ? o.hooks.preprocess(a) : a).then(c => e(c, o)).then(c => o.hooks ? o.hooks.processAllTokens(c) : c).then(c => o.walkTokens ? Promise.all(this.walkTokens(c, o.walkTokens)).then(() => c) : c).then(c => t(c, o)).then(c => o.hooks ? o.hooks.postprocess(c) : c).catch(l);
        try {
          o.hooks && (a = o.hooks.preprocess(a));
          let c = e(a, o);
          o.hooks && (c = o.hooks.processAllTokens(c)), o.walkTokens && this.walkTokens(c, o.walkTokens);
          let u = t(c, o);
          return o.hooks && (u = o.hooks.postprocess(u)), u;
        } catch (c) {
          return l(c);
        }
      };
    }
    onError(e, t) {
      return n => {
        if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          const a = "<p>An error occurred:</p><pre>" + de(n.message + "", !0) + "</pre>";
          return t ? Promise.resolve(a) : a;
        }
        if (t) return Promise.reject(n);
        throw n;
      };
    }
  },
  Qe = new R7();