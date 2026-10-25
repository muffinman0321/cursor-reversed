I(), h6e = Uus(), $us = /[&<>"']/, yJc = new RegExp($us.source, "g"), Hus = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, SJc = new RegExp(Hus.source, "g"), kJc = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, Wus = e => kJc[e], wJc = /(^|[^\[])\^/g, x5t = {
        exec: () => null
      }, _Sn = class {
        options;
        rules;
        lexer;
        constructor(e) {
          this.options = e || h6e;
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
              text: this.options.pedantic ? n : vSn(n, `
`)
            };
          }
        }
        fences(e) {
          const t = this.rules.block.fences.exec(e);
          if (t) {
            const n = t[0],
              i = bqg(n, t[3] || "");
            return {
              type: "code",
              raw: n,
              lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
              text: i
            };
          }
        }
        heading(e) {
          const t = this.rules.block.heading.exec(e);
          if (t) {
            let n = t[2].trim();
            if (/#$/.test(n)) {
              const i = vSn(n, "#");
              (this.options.pedantic || !i || / $/.test(i)) && (n = i.trim());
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
            raw: vSn(t[0], `
`)
          };
        }
        blockquote(e) {
          const t = this.rules.block.blockquote.exec(e);
          if (t) {
            let n = vSn(t[0], `
`).split(`
`),
              i = "",
              r = "";
            const s = [];
            for (; n.length > 0;) {
              let o = !1;
              const a = [];
              let c;
              for (c = 0; c < n.length; c++) if (/^ {0,3}>/.test(n[c])) a.push(n[c]), o = !0;else if (!o) a.push(n[c]);else break;
              n = n.slice(c);
              const l = a.join(`
`),
                u = l.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
              i = i ? `${i}
${l}` : l, r = r ? `${r}
${u}` : u;
              const h = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = h, n.length === 0) break;
              const p = s[s.length - 1];
              if (p?.type === "code") break;
              if (p?.type === "blockquote") {
                const g = p,
                  f = g.raw + `
` + n.join(`
`),
                  v = this.blockquote(f);
                s[s.length - 1] = v, i = i.substring(0, i.length - g.raw.length) + v.raw, r = r.substring(0, r.length - g.text.length) + v.text;
                break;
              } else if (p?.type === "list") {
                const g = p,
                  f = g.raw + `
` + n.join(`
`),
                  v = this.list(f);
                s[s.length - 1] = v, i = i.substring(0, i.length - p.raw.length) + v.raw, r = r.substring(0, r.length - g.raw.length) + v.raw, n = f.substring(s[s.length - 1].raw.length).split(`
`);
                continue;
              }
            }
            return {
              type: "blockquote",
              raw: i,
              tokens: s,
              text: r
            };
          }
        }
        list(e) {
          let t = this.rules.block.list.exec(e);
          if (t) {
            let n = t[1].trim();
            const i = n.length > 1,
              r = {
                type: "list",
                raw: "",
                ordered: i,
                start: i ? +n.slice(0, -1) : "",
                loose: !1,
                items: []
              };
            n = i ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = i ? n : "[*+-]");
            const s = new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`);
            let o = !1;
            for (; e;) {
              let a = !1,
                c = "",
                l = "";
              if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
              c = t[0], e = e.substring(c.length);
              let u = t[2].split(`
`, 1)[0].replace(/^\t+/, b => " ".repeat(3 * b.length)),
                h = e.split(`
`, 1)[0],
                p = !u.trim(),
                g = 0;
              if (this.options.pedantic ? (g = 2, l = u.trimStart()) : p ? g = t[1].length + 1 : (g = t[2].search(/[^ ]/), g = g > 4 ? 1 : g, l = u.slice(g), g += t[1].length), p && /^ *$/.test(h) && (c += h + `
`, e = e.substring(h.length + 1), a = !0), !a) {
                const b = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
                  y = new RegExp(`^ {0,${Math.min(3, g - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
                  w = new RegExp(`^ {0,${Math.min(3, g - 1)}}(?:\`\`\`|~~~)`),
                  E = new RegExp(`^ {0,${Math.min(3, g - 1)}}#`);
                for (; e;) {
                  const x = e.split(`
`, 1)[0];
                  if (h = x, this.options.pedantic && (h = h.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), w.test(h) || E.test(h) || b.test(h) || y.test(e)) break;
                  if (h.search(/[^ ]/) >= g || !h.trim()) l += `
` + h.slice(g);else {
                    if (p || u.search(/[^ ]/) >= 4 || w.test(u) || E.test(u) || y.test(u)) break;
                    l += `
` + h;
                  }
                  !p && !h.trim() && (p = !0), c += x + `
`, e = e.substring(x.length + 1), u = h.slice(g);
                }
              }
              r.loose || (o ? r.loose = !0 : /\n *\n *$/.test(c) && (o = !0));
              let f = null,
                v;
              this.options.gfm && (f = /^\[[ xX]\] /.exec(l), f && (v = f[0] !== "[ ] ", l = l.replace(/^\[[ xX]\] +/, ""))), r.items.push({
                type: "list_item",
                raw: c,
                task: !!f,
                checked: v,
                loose: !1,
                text: l,
                tokens: []
              }), r.raw += c;
            }
            r.items[r.items.length - 1].raw = r.items[r.items.length - 1].raw.trimEnd(), r.items[r.items.length - 1].text = r.items[r.items.length - 1].text.trimEnd(), r.raw = r.raw.trimEnd();
            for (let a = 0; a < r.items.length; a++) if (this.lexer.state.top = !1, r.items[a].tokens = this.lexer.blockTokens(r.items[a].text, []), !r.loose) {
              const c = r.items[a].tokens.filter(u => u.type === "space"),
                l = c.length > 0 && c.some(u => /\n.*\n/.test(u.raw));
              r.loose = l;
            }
            if (r.loose) for (let a = 0; a < r.items.length; a++) r.items[a].loose = !0;
            return r;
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
              i = t[2] ? t[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
              r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
            return {
              type: "def",
              tag: n,
              raw: t[0],
              href: i,
              title: r
            };
          }
        }
        table(e) {
          const t = this.rules.block.table.exec(e);
          if (!t || !/[:|]/.test(t[2])) return;
          const n = _Jc(t[1]),
            i = t[2].replace(/^\||\| *$/g, "").split("|"),
            r = t[3] && t[3].trim() ? t[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
            s = {
              type: "table",
              raw: t[0],
              header: [],
              align: [],
              rows: []
            };
          if (n.length === i.length) {
            for (const o of i) /^ *-+: *$/.test(o) ? s.align.push("right") : /^ *:-+: *$/.test(o) ? s.align.push("center") : /^ *:-+ *$/.test(o) ? s.align.push("left") : s.align.push(null);
            for (let o = 0; o < n.length; o++) s.header.push({
              text: n[o],
              tokens: this.lexer.inline(n[o]),
              header: !0,
              align: s.align[o]
            });
            for (const o of r) s.rows.push(_Jc(o, s.header.length).map((a, c) => ({
              text: a,
              tokens: this.lexer.inline(a),
              header: !1,
              align: s.align[c]
            })));
            return s;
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
            text: xue(t[1])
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
              const s = vSn(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              const s = _qg(t[2], "()");
              if (s > -1) {
                const a = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
                t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, a).trim(), t[3] = "";
              }
            }
            let i = t[2],
              r = "";
            if (this.options.pedantic) {
              const s = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = t[3] ? t[3].slice(1, -1) : "";
            return i = i.trim(), /^</.test(i) && (this.options.pedantic && !/>$/.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), bJc(t, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, t[0], this.lexer);
          }
        }
        reflink(e, t) {
          let n;
          if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
            const i = (n[2] || n[1]).replace(/\s+/g, " "),
              r = t[i.toLowerCase()];
            if (!r) {
              const s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return bJc(n, r, n[0], this.lexer);
          }
        }
        emStrong(e, t, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(e);
          if (!i || i[3] && n.match(/[\p{L}\p{N}]/u)) return;
          if (!(i[1] || i[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
            const s = [...i[0]].length - 1;
            let o,
              a,
              c = s,
              l = 0;
            const u = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            for (u.lastIndex = 0, t = t.slice(-1 * e.length + s); (i = u.exec(t)) != null;) {
              if (o = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !o) continue;
              if (a = [...o].length, i[3] || i[4]) {
                c += a;
                continue;
              } else if ((i[5] || i[6]) && s % 3 && !((s + a) % 3)) {
                l += a;
                continue;
              }
              if (c -= a, c > 0) continue;
              a = Math.min(a, a + c + l);
              const h = [...i[0]][0].length,
                p = e.slice(0, s + i.index + h + a);
              if (Math.min(s, a) % 2) {
                const f = p.slice(1, -1);
                return {
                  type: "em",
                  raw: p,
                  text: f,
                  tokens: this.lexer.inlineTokens(f)
                };
              }
              const g = p.slice(2, -2);
              return {
                type: "strong",
                raw: p,
                text: g,
                tokens: this.lexer.inlineTokens(g)
              };
            }
          }
        }
        codespan(e) {
          const t = this.rules.inline.code.exec(e);
          if (t) {
            let n = t[2].replace(/\n/g, " ");
            const i = /[^ ]/.test(n),
              r = /^ /.test(n) && / $/.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), n = xue(n, !0), {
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
            let n, i;
            return t[2] === "@" ? (n = xue(t[1]), i = "mailto:" + n) : (n = xue(t[1]), i = n), {
              type: "link",
              raw: t[0],
              text: n,
              href: i,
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
            let n, i;
            if (t[2] === "@") n = xue(t[0]), i = "mailto:" + n;else {
              let r;
              do r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""; while (r !== t[0]);
              n = xue(t[0]), t[1] === "www." ? i = "http://" + t[0] : i = t[0];
            }
            return {
              type: "link",
              raw: t[0],
              text: n,
              href: i,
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
            return this.lexer.state.inRawBlock ? n = t[0] : n = xue(t[0]), {
              type: "text",
              raw: t[0],
              text: n
            };
          }
        }
      }, CJc = /^(?: *(?:\n|$))+/, TJc = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/, EJc = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, A5t = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, IJc = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Gus = /(?:[*+-]|\d{1,9}[.)])/, jus = CD(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, Gus).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(), C0i = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, xJc = /^[^\n]+/, T0i = /(?!\s*\])(?:\\.|[^\[\]\\])+/, AJc = CD(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", T0i).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), RJc = CD(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Gus).getRegex(), bSn = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", E0i = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, MJc = CD("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", E0i).replace("tag", bSn).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Vus = CD(C0i).replace("hr", A5t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", bSn).getRegex(), DJc = CD(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Vus).getRegex(), I0i = {
        blockquote: DJc,
        code: TJc,
        def: AJc,
        fences: EJc,
        heading: IJc,
        hr: A5t,
        html: MJc,
        lheading: jus,
        list: RJc,
        newline: CJc,
        paragraph: Vus,
        table: x5t,
        text: xJc
      }, qus = CD("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", A5t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", bSn).getRegex(), PJc = {
        ...I0i,
        table: qus,
        paragraph: CD(C0i).replace("hr", A5t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", qus).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", bSn).getRegex()
      }, LJc = {
        ...I0i,
        html: CD(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", E0i).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: x5t,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: CD(C0i).replace("hr", A5t).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", jus).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, zus = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, NJc = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Kus = /^( {2,}|\\)\n(?!\s*$)/, OJc = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, R5t = "\\p{P}\\p{S}", FJc = CD(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, R5t).getRegex(), BJc = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g, UJc = CD(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, R5t).getRegex(), $Jc = CD("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, R5t).getRegex(), HJc = CD("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, R5t).getRegex(), WJc = CD(/\\([punct])/, "gu").replace(/punct/g, R5t).getRegex(), GJc = CD(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), jJc = CD(E0i).replace("(?:-->|$)", "-->").getRegex(), VJc = CD("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", jJc).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ySn = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, qJc = CD(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", ySn).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Yus = CD(/^!?\[(label)\]\[(ref)\]/).replace("label", ySn).replace("ref", T0i).getRegex(), Xus = CD(/^!?\[(ref)\](?:\[\])?/).replace("ref", T0i).getRegex(), zJc = CD("reflink|nolink(?!\\()", "g").replace("reflink", Yus).replace("nolink", Xus).getRegex(), x0i = {
        _backpedal: x5t,
        anyPunctuation: WJc,
        autolink: GJc,
        blockSkip: BJc,
        br: Kus,
        code: NJc,
        del: x5t,
        emStrongLDelim: UJc,
        emStrongRDelimAst: $Jc,
        emStrongRDelimUnd: HJc,
        escape: zus,
        link: qJc,
        nolink: Xus,
        punctuation: FJc,
        reflink: Yus,
        reflinkSearch: zJc,
        tag: VJc,
        text: OJc,
        url: x5t
      }, KJc = {
        ...x0i,
        link: CD(/^!?\[(label)\]\((.*?)\)/).replace("label", ySn).getRegex(),
        reflink: CD(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ySn).getRegex()
      }, A0i = {
        ...x0i,
        escape: CD(zus).replace("])", "~|])").getRegex(),
        url: CD(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
        text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
      }, YJc = {
        ...A0i,
        br: CD(Kus).replace("{2,}", "*").getRegex(),
        text: CD(A0i.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, SSn = {
        normal: I0i,
        gfm: PJc,
        pedantic: LJc
      }, M5t = {
        normal: x0i,
        gfm: A0i,
        breaks: YJc,
        pedantic: KJc
      }, uXe = class aUa {
        tokens;
        options;
        state;
        tokenizer;
        inlineQueue;
        constructor(t) {
          this.tokens = [], this.tokens.links = Object.create(null), this.options = t || h6e, this.options.tokenizer = this.options.tokenizer || new _Sn(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          const n = {
            block: SSn.normal,
            inline: M5t.normal
          };
          this.options.pedantic ? (n.block = SSn.pedantic, n.inline = M5t.pedantic) : this.options.gfm && (n.block = SSn.gfm, this.options.breaks ? n.inline = M5t.breaks : n.inline = M5t.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: SSn,
            inline: M5t
          };
        }
        static lex(t, n) {
          return new aUa(n).lex(t);
        }
        static lexInline(t, n) {
          return new aUa(n).inlineTokens(t);
        }
        lex(t) {
          t = t.replace(/\r\n|\r/g, `
`), this.blockTokens(t, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            const i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(t, n = [], i = !1) {
          this.options.pedantic ? t = t.replace(/\t/g, "    ").replace(/^ +$/gm, "") : t = t.replace(/^( *)(\t+)/gm, (a, c, l) => c + "    ".repeat(l.length));
          let r, s, o;
          for (; t;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(a => (r = a.call({
            lexer: this
          }, t, n)) ? (t = t.substring(r.raw.length), n.push(r), !0) : !1))) {
            if (r = this.tokenizer.space(t)) {
              t = t.substring(r.raw.length), r.raw.length === 1 && n.length > 0 ? n[n.length - 1].raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(t)) {
              t = t.substring(r.raw.length), s = n[n.length - 1], s && (s.type === "paragraph" || s.type === "text") ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r);
              continue;
            }
            if (r = this.tokenizer.fences(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.heading(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.hr(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.blockquote(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.list(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.html(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.def(t)) {
              t = t.substring(r.raw.length), s = n[n.length - 1], s && (s.type === "paragraph" || s.type === "text") ? (s.raw += `
` + r.raw, s.text += `
` + r.raw, this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
                href: r.href,
                title: r.title
              });
              continue;
            }
            if (r = this.tokenizer.table(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.lheading(t)) {
              t = t.substring(r.raw.length), n.push(r);
              continue;
            }
            if (o = t, this.options.extensions && this.options.extensions.startBlock) {
              let a = 1 / 0;
              const c = t.slice(1);
              let l;
              this.options.extensions.startBlock.forEach(u => {
                l = u.call({
                  lexer: this
                }, c), typeof l == "number" && l >= 0 && (a = Math.min(a, l));
              }), a < 1 / 0 && a >= 0 && (o = t.substring(0, a + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(o))) {
              s = n[n.length - 1], i && s?.type === "paragraph" ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r), i = o.length !== t.length, t = t.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(t)) {
              t = t.substring(r.raw.length), s = n[n.length - 1], s && s.type === "text" ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r);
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
          return this.state.top = !0, n;
        }
        inline(t, n = []) {
          return this.inlineQueue.push({
            src: t,
            tokens: n
          }), n;
        }
        inlineTokens(t, n = []) {
          let i,
            r,
            s,
            o = t,
            a,
            c,
            l;
          if (this.tokens.links) {
            const u = Object.keys(this.tokens.links);
            if (u.length > 0) for (; (a = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) u.includes(a[0].slice(a[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (a = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          for (; (a = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, a.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          for (; t;) if (c || (l = ""), c = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(u => (i = u.call({
            lexer: this
          }, t, n)) ? (t = t.substring(i.raw.length), n.push(i), !0) : !1))) {
            if (i = this.tokenizer.escape(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.tag(t)) {
              t = t.substring(i.raw.length), r = n[n.length - 1], r && i.type === "text" && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
              continue;
            }
            if (i = this.tokenizer.link(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.reflink(t, this.tokens.links)) {
              t = t.substring(i.raw.length), r = n[n.length - 1], r && i.type === "text" && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
              continue;
            }
            if (i = this.tokenizer.emStrong(t, o, l)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.codespan(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.br(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.del(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.autolink(t)) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (!this.state.inLink && (i = this.tokenizer.url(t))) {
              t = t.substring(i.raw.length), n.push(i);
              continue;
            }
            if (s = t, this.options.extensions && this.options.extensions.startInline) {
              let u = 1 / 0;
              const h = t.slice(1);
              let p;
              this.options.extensions.startInline.forEach(g => {
                p = g.call({
                  lexer: this
                }, h), typeof p == "number" && p >= 0 && (u = Math.min(u, p));
              }), u < 1 / 0 && u >= 0 && (s = t.substring(0, u + 1));
            }
            if (i = this.tokenizer.inlineText(s)) {
              t = t.substring(i.raw.length), i.raw.slice(-1) !== "_" && (l = i.raw.slice(-1)), c = !0, r = n[n.length - 1], r && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
              continue;
            }
            if (t) {
              const u = "Infinite loop on byte: " + t.charCodeAt(0);
              if (this.options.silent) {
                console.error(u);
                break;
              } else throw new Error(u);
            }
          }
          return n;
        }
      }