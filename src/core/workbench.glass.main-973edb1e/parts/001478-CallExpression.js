E(), Vqp = Object.defineProperty, Kqp = (t, e, n) => e in t ? Vqp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, X6 = (t, e, n) => Kqp(t, typeof e != "symbol" ? e + "" : e, n), tCt = dBa(), GTn = {
        exec: () => null
      }, Mae = {
        codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
        outputLinkReplace: /\\([\[\]])/g,
        indentCodeCompensation: /^(\s+)(?:```)/,
        beginningSpace: /^\s+/,
        endingHash: /#$/,
        startingSpaceChar: /^ /,
        endingSpaceChar: / $/,
        nonSpaceChar: /[^ ]/,
        newLineCharGlobal: /\n/g,
        tabCharGlobal: /\t/g,
        multipleSpaceGlobal: /\s+/g,
        blankLine: /^[ \t]*$/,
        doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
        blockquoteStart: /^ {0,3}>/,
        blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
        blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
        listReplaceTabs: /^\t+/,
        listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
        listIsTask: /^\[[ xX]\] /,
        listReplaceTask: /^\[[ xX]\] +/,
        anyLine: /\n.*\n/,
        hrefBrackets: /^<(.*)>$/,
        tableDelimiter: /[:|]/,
        tableAlignChars: /^\||\| *$/g,
        tableRowBlankLine: /\n[ \t]*$/,
        tableAlignRight: /^ *-+: *$/,
        tableAlignCenter: /^ *:-+: *$/,
        tableAlignLeft: /^ *:-+ *$/,
        startATag: /^<a /i,
        endATag: /^<\/a>/i,
        startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
        endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
        startAngleBracket: /^</,
        endAngleBracket: />$/,
        pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
        unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
        escapeTest: /[&<>"']/,
        escapeReplace: /[&<>"']/g,
        escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
        escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
        unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
        caret: /(^|[^\[])\^/g,
        percentDecode: /%25/g,
        findPipe: /\|/g,
        splitPipe: / \|/,
        slashPipe: /\\\|/g,
        carriageReturn: /\r\n|\r/g,
        spaceLine: /^ +$/gm,
        notSpaceStart: /^\S*/,
        endingNewline: /\n$/,
        listItemRegex: t => new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),
        nextBulletRegex: t => new RegExp(`^ {0,${Math.min(3, t - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
        hrRegex: t => new RegExp(`^ {0,${Math.min(3, t - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
        fencesBeginRegex: t => new RegExp(`^ {0,${Math.min(3, t - 1)}}(?:\`\`\`|~~~)`),
        headingBeginRegex: t => new RegExp(`^ {0,${Math.min(3, t - 1)}}#`),
        htmlBeginRegex: t => new RegExp(`^ {0,${Math.min(3, t - 1)}}<(?:[a-z].*>|!--)`, "i")
      }, Yqp = /^(?:[ \t]*(?:\n|$))+/, Xqp = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Qqp = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, qTn = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Zqp = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, nYr = /(?:[*+-]|\d{1,9}[.)])/, pBa = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, mBa = iN(pBa).replace(/bull/g, nYr).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Jqp = iN(pBa).replace(/bull/g, nYr).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), iYr = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, ezp = /^[^\n]+/, rYr = /(?!\s*\])(?:\\.|[^\[\]\\])+/, tzp = iN(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", rYr).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), nzp = iN(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, nYr).getRegex(), iki = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", sYr = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, izp = iN("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", sYr).replace("tag", iki).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), fBa = iN(iYr).replace("hr", qTn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iki).getRegex(), rzp = iN(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", fBa).getRegex(), oYr = {
        blockquote: rzp,
        code: Xqp,
        def: tzp,
        fences: Qqp,
        heading: Zqp,
        hr: qTn,
        html: izp,
        lheading: mBa,
        list: nzp,
        newline: Yqp,
        paragraph: fBa,
        table: GTn,
        text: ezp
      }, gBa = iN("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", qTn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iki).getRegex(), szp = {
        ...oYr,
        lheading: Jqp,
        table: gBa,
        paragraph: iN(iYr).replace("hr", qTn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gBa).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iki).getRegex()
      }, ozp = {
        ...oYr,
        html: iN(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", sYr).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: GTn,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: iN(iYr).replace("hr", qTn).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", mBa).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, azp = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, lzp = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, vBa = /^( {2,}|\\)\n(?!\s*$)/, czp = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, rki = /[\p{P}\p{S}]/u, aYr = /[\s\p{P}\p{S}]/u, _Ba = /[^\s\p{P}\p{S}]/u, uzp = iN(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, aYr).getRegex(), bBa = /(?!~)[\p{P}\p{S}]/u, dzp = /(?!~)[\s\p{P}\p{S}]/u, hzp = /(?:[^\s\p{P}\p{S}]|~)/u, pzp = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, yBa = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, mzp = iN(yBa, "u").replace(/punct/g, rki).getRegex(), fzp = iN(yBa, "u").replace(/punct/g, bBa).getRegex(), SBa = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", gzp = iN(SBa, "gu").replace(/notPunctSpace/g, _Ba).replace(/punctSpace/g, aYr).replace(/punct/g, rki).getRegex(), vzp = iN(SBa, "gu").replace(/notPunctSpace/g, hzp).replace(/punctSpace/g, dzp).replace(/punct/g, bBa).getRegex(), _zp = iN("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, _Ba).replace(/punctSpace/g, aYr).replace(/punct/g, rki).getRegex(), bzp = iN(/\\(punct)/, "gu").replace(/punct/g, rki).getRegex(), yzp = iN(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Szp = iN(sYr).replace("(?:-->|$)", "-->").getRegex(), kzp = iN("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Szp).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ski = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, wzp = iN(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", ski).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), kBa = iN(/^!?\[(label)\]\[(ref)\]/).replace("label", ski).replace("ref", rYr).getRegex(), wBa = iN(/^!?\[(ref)\](?:\[\])?/).replace("ref", rYr).getRegex(), Czp = iN("reflink|nolink(?!\\()", "g").replace("reflink", kBa).replace("nolink", wBa).getRegex(), lYr = {
        _backpedal: GTn,
        anyPunctuation: bzp,
        autolink: yzp,
        blockSkip: pzp,
        br: vBa,
        code: lzp,
        del: GTn,
        emStrongLDelim: mzp,
        emStrongRDelimAst: gzp,
        emStrongRDelimUnd: _zp,
        escape: azp,
        link: wzp,
        nolink: wBa,
        punctuation: uzp,
        reflink: kBa,
        reflinkSearch: Czp,
        tag: kzp,
        text: czp,
        url: GTn
      }, Tzp = {
        ...lYr,
        link: iN(/^!?\[(label)\]\((.*?)\)/).replace("label", ski).getRegex(),
        reflink: iN(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ski).getRegex()
      }, cYr = {
        ...lYr,
        emStrongRDelimAst: vzp,
        emStrongLDelim: fzp,
        url: iN(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
        text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
      }, Ezp = {
        ...cYr,
        br: iN(vBa).replace("{2,}", "*").getRegex(),
        text: iN(cYr.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, oki = {
        normal: oYr,
        gfm: szp,
        pedantic: ozp
      }, zTn = {
        normal: lYr,
        gfm: cYr,
        breaks: Ezp,
        pedantic: Tzp
      }, Izp = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, CBa = t => Izp[t], aki = class {
        constructor(t) {
          X6(this, "options"), X6(this, "rules"), X6(this, "lexer"), this.options = t || tCt;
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
            const n = e[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
              type: "code",
              raw: e[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? n : nki(n, `
`)
            };
          }
        }
        fences(t) {
          const e = this.rules.block.fences.exec(t);
          if (e) {
            const n = e[0],
              i = Quk(n, e[3] || "", this.rules);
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
            if (this.rules.other.endingHash.test(n)) {
              const i = nki(n, "#");
              (this.options.pedantic || !i || this.rules.other.endingSpaceChar.test(i)) && (n = i.trim());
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
            raw: nki(e[0], `
`)
          };
        }
        blockquote(t) {
          const e = this.rules.block.blockquote.exec(t);
          if (e) {
            let n = nki(e[0], `
`).split(`
`),
              i = "",
              r = "";
            const s = [];
            for (; n.length > 0;) {
              let o = !1;
              const a = [];
              let l;
              for (l = 0; l < n.length; l++) if (this.rules.other.blockquoteStart.test(n[l])) a.push(n[l]), o = !0;else if (!o) a.push(n[l]);else break;
              n = n.slice(l);
              const c = a.join(`
`),
                u = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              i = i ? `${i}
${c}` : c, r = r ? `${r}
${u}` : u;
              const d = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = d, n.length === 0) break;
              const h = s.at(-1);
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
                s[s.length - 1] = g, i = i.substring(0, i.length - h.raw.length) + g.raw, r = r.substring(0, r.length - p.raw.length) + g.raw, n = f.substring(s.at(-1).raw.length).split(`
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
            const s = this.rules.other.listItemRegex(n);
            let o = !1;
            for (; t;) {
              let l = !1,
                c = "",
                u = "";
              if (!(e = s.exec(t)) || this.rules.block.hr.test(t)) break;
              c = e[0], t = t.substring(c.length);
              let d = e[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, b => " ".repeat(3 * b.length)),
                h = t.split(`
`, 1)[0],
                p = !d.trim(),
                f = 0;
              if (this.options.pedantic ? (f = 2, u = d.trimStart()) : p ? f = e[1].length + 1 : (f = e[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, u = d.slice(f), f += e[1].length), p && this.rules.other.blankLine.test(h) && (c += h + `
`, t = t.substring(h.length + 1), l = !0), !l) {
                const b = this.rules.other.nextBulletRegex(f),
                  y = this.rules.other.hrRegex(f),
                  S = this.rules.other.fencesBeginRegex(f),
                  k = this.rules.other.headingBeginRegex(f),
                  w = this.rules.other.htmlBeginRegex(f);
                for (; t;) {
                  const T = t.split(`
`, 1)[0];
                  let I;
                  if (h = T, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), I = h) : I = h.replace(this.rules.other.tabCharGlobal, "    "), S.test(h) || k.test(h) || w.test(h) || b.test(h) || y.test(h)) break;
                  if (I.search(this.rules.other.nonSpaceChar) >= f || !h.trim()) u += `
` + I.slice(f);else {
                    if (p || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || S.test(d) || k.test(d) || y.test(d)) break;
                    u += `
` + h;
                  }
                  !p && !h.trim() && (p = !0), c += T + `
`, t = t.substring(T.length + 1), d = I.slice(f);
                }
              }
              r.loose || (o ? r.loose = !0 : this.rules.other.doubleBlankLine.test(c) && (o = !0));
              let g = null,
                _;
              this.options.gfm && (g = this.rules.other.listIsTask.exec(u), g && (_ = g[0] !== "[ ] ", u = u.replace(this.rules.other.listReplaceTask, ""))), r.items.push({
                type: "list_item",
                raw: c,
                task: !!g,
                checked: _,
                loose: !1,
                text: u,
                tokens: []
              }), r.raw += c;
            }
            const a = r.items.at(-1);
            if (a) a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();else return;
            r.raw = r.raw.trimEnd();
            for (let l = 0; l < r.items.length; l++) if (this.lexer.state.top = !1, r.items[l].tokens = this.lexer.blockTokens(r.items[l].text, []), !r.loose) {
              const c = r.items[l].tokens.filter(d => d.type === "space"),
                u = c.length > 0 && c.some(d => this.rules.other.anyLine.test(d.raw));
              r.loose = u;
            }
            if (r.loose) for (let l = 0; l < r.items.length; l++) r.items[l].loose = !0;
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
            const n = e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
              i = e[2] ? e[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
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
          if (!e || !this.rules.other.tableDelimiter.test(e[2])) return;
          const n = qqp(e[1]),
            i = e[2].replace(this.rules.other.tableAlignChars, "").split("|"),
            r = e[3]?.trim() ? e[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [],
            s = {
              type: "table",
              raw: e[0],
              header: [],
              align: [],
              rows: []
            };
          if (n.length === i.length) {
            for (const o of i) this.rules.other.tableAlignRight.test(o) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? s.align.push("left") : s.align.push(null);
            for (let o = 0; o < n.length; o++) s.header.push({
              text: n[o],
              tokens: this.lexer.inline(n[o]),
              header: !0,
              align: s.align[o]
            });
            for (const o of r) s.rows.push(qqp(o, s.header.length).map((a, l) => ({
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
            text: e[1]
          };
        }
        tag(t) {
          const e = this.rules.inline.tag.exec(t);
          if (e) return !this.lexer.state.inLink && this.rules.other.startATag.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(e[0]) && (this.lexer.state.inRawBlock = !1), {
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
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
              if (!this.rules.other.endAngleBracket.test(n)) return;
              const s = nki(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              const s = Xuk(e[2], "()");
              if (s === -2) return;
              if (s > -1) {
                const a = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + s;
                e[2] = e[2].substring(0, s), e[0] = e[0].substring(0, a).trim(), e[3] = "";
              }
            }
            let i = e[2],
              r = "";
            if (this.options.pedantic) {
              const s = this.rules.other.pedanticHrefTitle.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = e[3] ? e[3].slice(1, -1) : "";
            return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), zqp(e, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, e[0], this.lexer, this.rules);
          }
        }
        reflink(t, e) {
          let n;
          if ((n = this.rules.inline.reflink.exec(t)) || (n = this.rules.inline.nolink.exec(t))) {
            const i = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
              r = e[i.toLowerCase()];
            if (!r) {
              const s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return zqp(n, r, n[0], this.lexer, this.rules);
          }
        }
        emStrong(t, e, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(t);
          if (!i || i[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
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
            let n = e[2].replace(this.rules.other.newLineCharGlobal, " ");
            const i = this.rules.other.nonSpaceChar.test(n),
              r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), {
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
            return e[2] === "@" ? (n = e[1], i = "mailto:" + n) : (n = e[1], i = n), {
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
            if (e[2] === "@") n = e[0], i = "mailto:" + n;else {
              let r;
              do r = e[0], e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? ""; while (r !== e[0]);
              n = e[0], e[1] === "www." ? i = "http://" + e[0] : i = e[0];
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
            const n = this.lexer.state.inRawBlock;
            return {
              type: "text",
              raw: e[0],
              text: e[0],
              escaped: n
            };
          }
        }
      }