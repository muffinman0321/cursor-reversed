E(), Wnt = aJo(), lJo = /[&<>"']/, klh = new RegExp(lJo.source, "g"), cJo = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, wlh = new RegExp(cJo.source, "g"), Clh = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, uJo = t => Clh[t], Tlh = /(^|[^\[])\^/g, mbn = {
        exec: () => null
      }, oci = class {
        options;
        rules;
        lexer;
        constructor(t) {
          this.options = t || Wnt;
        }
        space(t) {
          const e = this.rules.block.newline.exec(t);
          if (e && e[0].length > 0) return {
            type: "space",
            raw: e[0]
          };
        }
        code(t) {
          const e = this.rules.block.code.exec(t);
          if (e) {
            const n = e[0].replace(/^ {1,4}/gm, "");
            return {
              type: "code",
              raw: e[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? n : sci(n, `
`)
            };
          }
        }
        fences(t) {
          const e = this.rules.block.fences.exec(t);
          if (e) {
            const n = e[0],
              i = If1(n, e[3] || "");
            return {
              type: "code",
              raw: n,
              lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2],
              text: i
            };
          }
        }
        heading(t) {
          const e = this.rules.block.heading.exec(t);
          if (e) {
            let n = e[2].trim();
            if (/#$/.test(n)) {
              const i = sci(n, "#");
              (this.options.pedantic || !i || / $/.test(i)) && (n = i.trim());
            }
            return {
              type: "heading",
              raw: e[0],
              depth: e[1].length,
              text: n,
              tokens: this.lexer.inline(n)
            };
          }
        }
        hr(t) {
          const e = this.rules.block.hr.exec(t);
          if (e) return {
            type: "hr",
            raw: sci(e[0], `
`)
          };
        }
        blockquote(t) {
          const e = this.rules.block.blockquote.exec(t);
          if (e) {
            let n = sci(e[0], `
`).split(`
`),
              i = "",
              r = "";
            const s = [];
            for (; n.length > 0;) {
              let o = !1;
              const a = [];
              let l;
              for (l = 0; l < n.length; l++) if (/^ {0,3}>/.test(n[l])) a.push(n[l]), o = !0;else if (!o) a.push(n[l]);else break;
              n = n.slice(l);
              const c = a.join(`
`),
                u = c.replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g, `
    $1`).replace(/^ {0,3}>[ \t]?/gm, "");
              i = i ? `${i}
${c}` : c, r = r ? `${r}
${u}` : u;
              const d = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = d, n.length === 0) break;
              const h = s[s.length - 1];
              if (h?.type === "code") break;
              if (h?.type === "blockquote") {
                const p = h,
                  f = p.raw + `
` + n.join(`
`),
                  g = this.blockquote(f);
                s[s.length - 1] = g, i = i.substring(0, i.length - p.raw.length) + g.raw, r = r.substring(0, r.length - p.text.length) + g.text;
                break;
              } else if (h?.type === "list") {
                const p = h,
                  f = p.raw + `
` + n.join(`
`),
                  g = this.list(f);
                s[s.length - 1] = g, i = i.substring(0, i.length - h.raw.length) + g.raw, r = r.substring(0, r.length - p.raw.length) + g.raw, n = f.substring(s[s.length - 1].raw.length).split(`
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
        list(t) {
          let e = this.rules.block.list.exec(t);
          if (e) {
            let n = e[1].trim();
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
            for (; t;) {
              let a = !1,
                l = "",
                c = "";
              if (!(e = s.exec(t)) || this.rules.block.hr.test(t)) break;
              l = e[0], t = t.substring(l.length);
              let u = e[2].split(`
`, 1)[0].replace(/^\t+/, _ => " ".repeat(3 * _.length)),
                d = t.split(`
`, 1)[0],
                h = !u.trim(),
                p = 0;
              if (this.options.pedantic ? (p = 2, c = u.trimStart()) : h ? p = e[1].length + 1 : (p = e[2].search(/[^ ]/), p = p > 4 ? 1 : p, c = u.slice(p), p += e[1].length), h && /^ *$/.test(d) && (l += d + `
`, t = t.substring(d.length + 1), a = !0), !a) {
                const _ = new RegExp(`^ {0,${Math.min(3, p - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
                  b = new RegExp(`^ {0,${Math.min(3, p - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
                  y = new RegExp(`^ {0,${Math.min(3, p - 1)}}(?:\`\`\`|~~~)`),
                  S = new RegExp(`^ {0,${Math.min(3, p - 1)}}#`);
                for (; t;) {
                  const k = t.split(`
`, 1)[0];
                  if (d = k, this.options.pedantic && (d = d.replace(/^ {1,4}(?=( {4})*[^ ])/g, "  ")), y.test(d) || S.test(d) || _.test(d) || b.test(t)) break;
                  if (d.search(/[^ ]/) >= p || !d.trim()) c += `
` + d.slice(p);else {
                    if (h || u.search(/[^ ]/) >= 4 || y.test(u) || S.test(u) || b.test(u)) break;
                    c += `
` + d;
                  }
                  !h && !d.trim() && (h = !0), l += k + `
`, t = t.substring(k.length + 1), u = d.slice(p);
                }
              }
              r.loose || (o ? r.loose = !0 : /\n *\n *$/.test(l) && (o = !0));
              let f = null,
                g;
              this.options.gfm && (f = /^\[[ xX]\] /.exec(c), f && (g = f[0] !== "[ ] ", c = c.replace(/^\[[ xX]\] +/, ""))), r.items.push({
                type: "list_item",
                raw: l,
                task: !!f,
                checked: g,
                loose: !1,
                text: c,
                tokens: []
              }), r.raw += l;
            }
            r.items[r.items.length - 1].raw = r.items[r.items.length - 1].raw.trimEnd(), r.items[r.items.length - 1].text = r.items[r.items.length - 1].text.trimEnd(), r.raw = r.raw.trimEnd();
            for (let a = 0; a < r.items.length; a++) if (this.lexer.state.top = !1, r.items[a].tokens = this.lexer.blockTokens(r.items[a].text, []), !r.loose) {
              const l = r.items[a].tokens.filter(u => u.type === "space"),
                c = l.length > 0 && l.some(u => /\n.*\n/.test(u.raw));
              r.loose = c;
            }
            if (r.loose) for (let a = 0; a < r.items.length; a++) r.items[a].loose = !0;
            return r;
          }
        }
        html(t) {
          const e = this.rules.block.html.exec(t);
          if (e) return {
            type: "html",
            block: !0,
            raw: e[0],
            pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
            text: e[0]
          };
        }
        def(t) {
          const e = this.rules.block.def.exec(t);
          if (e) {
            const n = e[1].toLowerCase().replace(/\s+/g, " "),
              i = e[2] ? e[2].replace(/^<(.*)>$/, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
              r = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
            return {
              type: "def",
              tag: n,
              raw: e[0],
              href: i,
              title: r
            };
          }
        }
        table(t) {
          const e = this.rules.block.table.exec(t);
          if (!e || !/[:|]/.test(e[2])) return;
          const n = ylh(e[1]),
            i = e[2].replace(/^\||\| *$/g, "").split("|"),
            r = e[3] && e[3].trim() ? e[3].replace(/\n[ \t]*$/, "").split(`
`) : [],
            s = {
              type: "table",
              raw: e[0],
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
            for (const o of r) s.rows.push(ylh(o, s.header.length).map((a, l) => ({
              text: a,
              tokens: this.lexer.inline(a),
              header: !1,
              align: s.align[l]
            })));
            return s;
          }
        }
        lheading(t) {
          const e = this.rules.block.lheading.exec(t);
          if (e) return {
            type: "heading",
            raw: e[0],
            depth: e[2].charAt(0) === "=" ? 1 : 2,
            text: e[1],
            tokens: this.lexer.inline(e[1])
          };
        }
        paragraph(t) {
          const e = this.rules.block.paragraph.exec(t);
          if (e) {
            const n = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
            return {
              type: "paragraph",
              raw: e[0],
              text: n,
              tokens: this.lexer.inline(n)
            };
          }
        }
        text(t) {
          const e = this.rules.block.text.exec(t);
          if (e) return {
            type: "text",
            raw: e[0],
            text: e[0],
            tokens: this.lexer.inline(e[0])
          };
        }
        escape(t) {
          const e = this.rules.inline.escape.exec(t);
          if (e) return {
            type: "escape",
            raw: e[0],
            text: b0e(e[1])
          };
        }
        tag(t) {
          const e = this.rules.inline.tag.exec(t);
          if (e) return !this.lexer.state.inLink && /^<a /i.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && /^<\/a>/i.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(e[0]) && (this.lexer.state.inRawBlock = !1), {
            type: "html",
            raw: e[0],
            inLink: this.lexer.state.inLink,
            inRawBlock: this.lexer.state.inRawBlock,
            block: !1,
            text: e[0]
          };
        }
        link(t) {
          const e = this.rules.inline.link.exec(t);
          if (e) {
            const n = e[2].trim();
            if (!this.options.pedantic && /^</.test(n)) {
              if (!/>$/.test(n)) return;
              const s = sci(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              const s = Ef1(e[2], "()");
              if (s > -1) {
                const a = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + s;
                e[2] = e[2].substring(0, s), e[0] = e[0].substring(0, a).trim(), e[3] = "";
              }
            }
            let i = e[2],
              r = "";
            if (this.options.pedantic) {
              const s = /^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = e[3] ? e[3].slice(1, -1) : "";
            return i = i.trim(), /^</.test(i) && (this.options.pedantic && !/>$/.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), Slh(e, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, e[0], this.lexer);
          }
        }
        reflink(t, e) {
          let n;
          if ((n = this.rules.inline.reflink.exec(t)) || (n = this.rules.inline.nolink.exec(t))) {
            const i = (n[2] || n[1]).replace(/\s+/g, " "),
              r = e[i.toLowerCase()];
            if (!r) {
              const s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return Slh(n, r, n[0], this.lexer);
          }
        }
        emStrong(t, e, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(t);
          if (!i || i[3] && n.match(/[\p{L}\p{N}]/u)) return;
          if (!(i[1] || i[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
            const s = [...i[0]].length - 1;
            let o,
              a,
              l = s,
              c = 0;
            const u = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            for (u.lastIndex = 0, e = e.slice(-1 * t.length + s); (i = u.exec(e)) != null;) {
              if (o = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !o) continue;
              if (a = [...o].length, i[3] || i[4]) {
                l += a;
                continue;
              } else if ((i[5] || i[6]) && s % 3 && !((s + a) % 3)) {
                c += a;
                continue;
              }
              if (l -= a, l > 0) continue;
              a = Math.min(a, a + l + c);
              const d = [...i[0]][0].length,
                h = t.slice(0, s + i.index + d + a);
              if (Math.min(s, a) % 2) {
                const f = h.slice(1, -1);
                return {
                  type: "em",
                  raw: h,
                  text: f,
                  tokens: this.lexer.inlineTokens(f)
                };
              }
              const p = h.slice(2, -2);
              return {
                type: "strong",
                raw: h,
                text: p,
                tokens: this.lexer.inlineTokens(p)
              };
            }
          }
        }
        codespan(t) {
          const e = this.rules.inline.code.exec(t);
          if (e) {
            let n = e[2].replace(/\n/g, " ");
            const i = /[^ ]/.test(n),
              r = /^ /.test(n) && / $/.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), n = b0e(n, !0), {
              type: "codespan",
              raw: e[0],
              text: n
            };
          }
        }
        br(t) {
          const e = this.rules.inline.br.exec(t);
          if (e) return {
            type: "br",
            raw: e[0]
          };
        }
        del(t) {
          const e = this.rules.inline.del.exec(t);
          if (e) return {
            type: "del",
            raw: e[0],
            text: e[2],
            tokens: this.lexer.inlineTokens(e[2])
          };
        }
        autolink(t) {
          const e = this.rules.inline.autolink.exec(t);
          if (e) {
            let n, i;
            return e[2] === "@" ? (n = b0e(e[1]), i = "mailto:" + n) : (n = b0e(e[1]), i = n), {
              type: "link",
              raw: e[0],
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
        url(t) {
          let e;
          if (e = this.rules.inline.url.exec(t)) {
            let n, i;
            if (e[2] === "@") n = b0e(e[0]), i = "mailto:" + n;else {
              let r;
              do r = e[0], e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? ""; while (r !== e[0]);
              n = b0e(e[0]), e[1] === "www." ? i = "http://" + e[0] : i = e[0];
            }
            return {
              type: "link",
              raw: e[0],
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
        inlineText(t) {
          const e = this.rules.inline.text.exec(t);
          if (e) {
            let n;
            return this.lexer.state.inRawBlock ? n = e[0] : n = b0e(e[0]), {
              type: "text",
              raw: e[0],
              text: n
            };
          }
        }
      }, Elh = /^(?: *(?:\n|$))+/, Ilh = /^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/, xlh = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, fbn = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Alh = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, dJo = /(?:[*+-]|\d{1,9}[.)])/, hJo = uO(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, dJo).replace(/blockCode/g, / {4}/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(), WRr = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Rlh = /^[^\n]+/, GRr = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Plh = uO(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label", GRr).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Mlh = uO(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, dJo).getRegex(), aci = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", qRr = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Dlh = uO("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))", "i").replace("comment", qRr).replace("tag", aci).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), pJo = uO(WRr).replace("hr", fbn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", aci).getRegex(), Nlh = uO(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", pJo).getRegex(), zRr = {
        blockquote: Nlh,
        code: Ilh,
        def: Plh,
        fences: xlh,
        heading: Alh,
        hr: fbn,
        html: Dlh,
        lheading: hJo,
        list: Mlh,
        newline: Elh,
        paragraph: pJo,
        table: mbn,
        text: Rlh
      }, mJo = uO("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", fbn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", " {4}[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", aci).getRegex(), Llh = {
        ...zRr,
        table: mJo,
        paragraph: uO(WRr).replace("hr", fbn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", mJo).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", aci).getRegex()
      }, Olh = {
        ...zRr,
        html: uO(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", qRr).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: mbn,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: uO(WRr).replace("hr", fbn).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", hJo).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, fJo = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Flh = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, gJo = /^( {2,}|\\)\n(?!\s*$)/, Blh = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, gbn = "\\p{P}\\p{S}", Ulh = uO(/^((?![*_])[\spunctuation])/, "u").replace(/punctuation/g, gbn).getRegex(), jlh = /\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g, $lh = uO(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/, "u").replace(/punct/g, gbn).getRegex(), Hlh = uO("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])", "gu").replace(/punct/g, gbn).getRegex(), Wlh = uO("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])", "gu").replace(/punct/g, gbn).getRegex(), Glh = uO(/\\([punct])/, "gu").replace(/punct/g, gbn).getRegex(), qlh = uO(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), zlh = uO(qRr).replace("(?:-->|$)", "-->").getRegex(), Vlh = uO("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", zlh).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), lci = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Klh = uO(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", lci).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), vJo = uO(/^!?\[(label)\]\[(ref)\]/).replace("label", lci).replace("ref", GRr).getRegex(), _Jo = uO(/^!?\[(ref)\](?:\[\])?/).replace("ref", GRr).getRegex(), Ylh = uO("reflink|nolink(?!\\()", "g").replace("reflink", vJo).replace("nolink", _Jo).getRegex(), VRr = {
        _backpedal: mbn,
        anyPunctuation: Glh,
        autolink: qlh,
        blockSkip: jlh,
        br: gJo,
        code: Flh,
        del: mbn,
        emStrongLDelim: $lh,
        emStrongRDelimAst: Hlh,
        emStrongRDelimUnd: Wlh,
        escape: fJo,
        link: Klh,
        nolink: _Jo,
        punctuation: Ulh,
        reflink: vJo,
        reflinkSearch: Ylh,
        tag: Vlh,
        text: Blh,
        url: mbn
      }, Xlh = {
        ...VRr,
        link: uO(/^!?\[(label)\]\((.*?)\)/).replace("label", lci).getRegex(),
        reflink: uO(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", lci).getRegex()
      }, KRr = {
        ...VRr,
        escape: uO(fJo).replace("])", "~|])").getRegex(),
        url: uO(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,
        text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
      }, Qlh = {
        ...KRr,
        br: uO(gJo).replace("{2,}", "*").getRegex(),
        text: uO(KRr.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, cci = {
        normal: zRr,
        gfm: Llh,
        pedantic: Olh
      }, vbn = {
        normal: VRr,
        gfm: KRr,
        breaks: Qlh,
        pedantic: Xlh
      }, O1t = class Ygu {
        tokens;
        options;
        state;
        tokenizer;
        inlineQueue;
        constructor(e) {
          this.tokens = [], this.tokens.links = Object.create(null), this.options = e || Wnt, this.options.tokenizer = this.options.tokenizer || new oci(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
          };
          const n = {
            block: cci.normal,
            inline: vbn.normal
          };
          this.options.pedantic ? (n.block = cci.pedantic, n.inline = vbn.pedantic) : this.options.gfm && (n.block = cci.gfm, this.options.breaks ? n.inline = vbn.breaks : n.inline = vbn.gfm), this.tokenizer.rules = n;
        }
        static get rules() {
          return {
            block: cci,
            inline: vbn
          };
        }
        static lex(e, n) {
          return new Ygu(n).lex(e);
        }
        static lexInline(e, n) {
          return new Ygu(n).inlineTokens(e);
        }
        lex(e) {
          e = e.replace(/\r\n|\r/g, `
`), this.blockTokens(e, this.tokens);
          for (let n = 0; n < this.inlineQueue.length; n++) {
            const i = this.inlineQueue[n];
            this.inlineTokens(i.src, i.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(e, n = [], i = !1) {
          this.options.pedantic ? e = e.replace(/\t/g, "    ").replace(/^ +$/gm, "") : e = e.replace(/^( *)(\t+)/gm, (a, l, c) => l + "    ".repeat(c.length));
          let r, s, o;
          for (; e;) if (!(this.options.extensions && this.options.extensions.block && this.options.extensions.block.some(a => (r = a.call({
            lexer: this
          }, e, n)) ? (e = e.substring(r.raw.length), n.push(r), !0) : !1))) {
            if (r = this.tokenizer.space(e)) {
              e = e.substring(r.raw.length), r.raw.length === 1 && n.length > 0 ? n[n.length - 1].raw += `
` : n.push(r);
              continue;
            }
            if (r = this.tokenizer.code(e)) {
              e = e.substring(r.raw.length), s = n[n.length - 1], s && (s.type === "paragraph" || s.type === "text") ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r);
              continue;
            }
            if (r = this.tokenizer.fences(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.heading(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.hr(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.blockquote(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.list(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.html(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.def(e)) {
              e = e.substring(r.raw.length), s = n[n.length - 1], s && (s.type === "paragraph" || s.type === "text") ? (s.raw += `
` + r.raw, s.text += `
` + r.raw, this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
                href: r.href,
                title: r.title
              });
              continue;
            }
            if (r = this.tokenizer.table(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (r = this.tokenizer.lheading(e)) {
              e = e.substring(r.raw.length), n.push(r);
              continue;
            }
            if (o = e, this.options.extensions && this.options.extensions.startBlock) {
              let a = 1 / 0;
              const l = e.slice(1);
              let c;
              this.options.extensions.startBlock.forEach(u => {
                c = u.call({
                  lexer: this
                }, l), typeof c == "number" && c >= 0 && (a = Math.min(a, c));
              }), a < 1 / 0 && a >= 0 && (o = e.substring(0, a + 1));
            }
            if (this.state.top && (r = this.tokenizer.paragraph(o))) {
              s = n[n.length - 1], i && s?.type === "paragraph" ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r), i = o.length !== e.length, e = e.substring(r.raw.length);
              continue;
            }
            if (r = this.tokenizer.text(e)) {
              e = e.substring(r.raw.length), s = n[n.length - 1], s && s.type === "text" ? (s.raw += `
` + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue[this.inlineQueue.length - 1].src = s.text) : n.push(r);
              continue;
            }
            if (e) {
              const a = "Infinite loop on byte: " + e.charCodeAt(0);
              if (this.options.silent) {
                console.error(a);
                break;
              } else throw new Error(a);
            }
          }
          return this.state.top = !0, n;
        }
        inline(e, n = []) {
          return this.inlineQueue.push({
            src: e,
            tokens: n
          }), n;
        }
        inlineTokens(e, n = []) {
          let i,
            r,
            s,
            o = e,
            a,
            l,
            c;
          if (this.tokens.links) {
            const u = Object.keys(this.tokens.links);
            if (u.length > 0) for (; (a = this.tokenizer.rules.inline.reflinkSearch.exec(o)) != null;) u.includes(a[0].slice(a[0].lastIndexOf("[") + 1, -1)) && (o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
          }
          for (; (a = this.tokenizer.rules.inline.blockSkip.exec(o)) != null;) o = o.slice(0, a.index) + "[" + "a".repeat(a[0].length - 2) + "]" + o.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
          for (; (a = this.tokenizer.rules.inline.anyPunctuation.exec(o)) != null;) o = o.slice(0, a.index) + "++" + o.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
          for (; e;) if (l || (c = ""), l = !1, !(this.options.extensions && this.options.extensions.inline && this.options.extensions.inline.some(u => (i = u.call({
            lexer: this
          }, e, n)) ? (e = e.substring(i.raw.length), n.push(i), !0) : !1))) {
            if (i = this.tokenizer.escape(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.tag(e)) {
              e = e.substring(i.raw.length), r = n[n.length - 1], r && i.type === "text" && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
              continue;
            }
            if (i = this.tokenizer.link(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.reflink(e, this.tokens.links)) {
              e = e.substring(i.raw.length), r = n[n.length - 1], r && i.type === "text" && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
              continue;
            }
            if (i = this.tokenizer.emStrong(e, o, c)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.codespan(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.br(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.del(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (i = this.tokenizer.autolink(e)) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (!this.state.inLink && (i = this.tokenizer.url(e))) {
              e = e.substring(i.raw.length), n.push(i);
              continue;
            }
            if (s = e, this.options.extensions && this.options.extensions.startInline) {
              let u = 1 / 0;
              const d = e.slice(1);
              let h;
              this.options.extensions.startInline.forEach(p => {
                h = p.call({
                  lexer: this
                }, d), typeof h == "number" && h >= 0 && (u = Math.min(u, h));
              }), u < 1 / 0 && u >= 0 && (s = e.substring(0, u + 1));
            }
            if (i = this.tokenizer.inlineText(s)) {
              e = e.substring(i.raw.length), i.raw.slice(-1) !== "_" && (c = i.raw.slice(-1)), l = !0, r = n[n.length - 1], r && r.type === "text" ? (r.raw += i.raw, r.text += i.text) : n.push(i);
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
          return n;
        }
      }