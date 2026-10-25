I(), $xu = Object.defineProperty, Hxu = (e, t, n) => t in e ? $xu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, aL = (e, t, n) => Hxu(e, typeof t != "symbol" ? t + "" : t, n), aet = n$s(), nHt = {
        exec: () => null
      }, ZX = {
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
        listItemRegex: e => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
        nextBulletRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
        hrRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
        fencesBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
        headingBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
        htmlBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
      }, Wxu = /^(?:[ \t]*(?:\n|$))+/, Gxu = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, jxu = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, iHt = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Vxu = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, fUi = /(?:[*+-]|\d{1,9}[.)])/, r$s = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, s$s = DR(r$s).replace(/bull/g, fUi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), qxu = DR(r$s).replace(/bull/g, fUi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), vUi = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, zxu = /^[^\n]+/, _Ui = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Kxu = DR(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", _Ui).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Yxu = DR(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, fUi).getRegex(), jMn = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", bUi = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Xxu = DR("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", bUi).replace("tag", jMn).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), o$s = DR(vUi).replace("hr", iHt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", jMn).getRegex(), Zxu = DR(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", o$s).getRegex(), yUi = {
        blockquote: Zxu,
        code: Gxu,
        def: Kxu,
        fences: jxu,
        heading: Vxu,
        hr: iHt,
        html: Xxu,
        lheading: s$s,
        list: Yxu,
        newline: Wxu,
        paragraph: o$s,
        table: nHt,
        text: zxu
      }, a$s = DR("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", iHt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", jMn).getRegex(), Qxu = {
        ...yUi,
        lheading: qxu,
        table: a$s,
        paragraph: DR(vUi).replace("hr", iHt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", a$s).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", jMn).getRegex()
      }, Jxu = {
        ...yUi,
        html: DR(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", bUi).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: nHt,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: DR(vUi).replace("hr", iHt).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", s$s).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, eAu = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, tAu = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, c$s = /^( {2,}|\\)\n(?!\s*$)/, nAu = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, VMn = /[\p{P}\p{S}]/u, SUi = /[\s\p{P}\p{S}]/u, l$s = /[^\s\p{P}\p{S}]/u, iAu = DR(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, SUi).getRegex(), u$s = /(?!~)[\p{P}\p{S}]/u, rAu = /(?!~)[\s\p{P}\p{S}]/u, sAu = /(?:[^\s\p{P}\p{S}]|~)/u, oAu = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, d$s = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, aAu = DR(d$s, "u").replace(/punct/g, VMn).getRegex(), cAu = DR(d$s, "u").replace(/punct/g, u$s).getRegex(), h$s = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", lAu = DR(h$s, "gu").replace(/notPunctSpace/g, l$s).replace(/punctSpace/g, SUi).replace(/punct/g, VMn).getRegex(), uAu = DR(h$s, "gu").replace(/notPunctSpace/g, sAu).replace(/punctSpace/g, rAu).replace(/punct/g, u$s).getRegex(), dAu = DR("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, l$s).replace(/punctSpace/g, SUi).replace(/punct/g, VMn).getRegex(), hAu = DR(/\\(punct)/, "gu").replace(/punct/g, VMn).getRegex(), pAu = DR(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), mAu = DR(bUi).replace("(?:-->|$)", "-->").getRegex(), gAu = DR("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", mAu).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), qMn = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, fAu = DR(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", qMn).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), p$s = DR(/^!?\[(label)\]\[(ref)\]/).replace("label", qMn).replace("ref", _Ui).getRegex(), m$s = DR(/^!?\[(ref)\](?:\[\])?/).replace("ref", _Ui).getRegex(), vAu = DR("reflink|nolink(?!\\()", "g").replace("reflink", p$s).replace("nolink", m$s).getRegex(), kUi = {
        _backpedal: nHt,
        anyPunctuation: hAu,
        autolink: pAu,
        blockSkip: oAu,
        br: c$s,
        code: tAu,
        del: nHt,
        emStrongLDelim: aAu,
        emStrongRDelimAst: lAu,
        emStrongRDelimUnd: dAu,
        escape: eAu,
        link: fAu,
        nolink: m$s,
        punctuation: iAu,
        reflink: p$s,
        reflinkSearch: vAu,
        tag: gAu,
        text: nAu,
        url: nHt
      }, _Au = {
        ...kUi,
        link: DR(/^!?\[(label)\]\((.*?)\)/).replace("label", qMn).getRegex(),
        reflink: DR(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", qMn).getRegex()
      }, wUi = {
        ...kUi,
        emStrongRDelimAst: uAu,
        emStrongLDelim: cAu,
        url: DR(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
        text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
      }, bAu = {
        ...wUi,
        br: DR(c$s).replace("{2,}", "*").getRegex(),
        text: DR(wUi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, zMn = {
        normal: yUi,
        gfm: Qxu,
        pedantic: Jxu
      }, rHt = {
        normal: kUi,
        gfm: wUi,
        breaks: bAu,
        pedantic: _Au
      }, yAu = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, g$s = e => yAu[e], KMn = class {
        constructor(e) {
          aL(this, "options"), aL(this, "rules"), aL(this, "lexer"), this.options = e || aet;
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
            const n = t[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
              type: "code",
              raw: t[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? n : GMn(n, `
`)
            };
          }
        }
        fences(e) {
          const t = this.rules.block.fences.exec(e);
          if (t) {
            const n = t[0],
              i = uBv(n, t[3] || "", this.rules);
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
            if (this.rules.other.endingHash.test(n)) {
              const i = GMn(n, "#");
              (this.options.pedantic || !i || this.rules.other.endingSpaceChar.test(i)) && (n = i.trim());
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
            raw: GMn(t[0], `
`)
          };
        }
        blockquote(e) {
          const t = this.rules.block.blockquote.exec(e);
          if (t) {
            let n = GMn(t[0], `
`).split(`
`),
              i = "",
              r = "";
            const s = [];
            for (; n.length > 0;) {
              let o = !1;
              const a = [];
              let c;
              for (c = 0; c < n.length; c++) if (this.rules.other.blockquoteStart.test(n[c])) a.push(n[c]), o = !0;else if (!o) a.push(n[c]);else break;
              n = n.slice(c);
              const l = a.join(`
`),
                u = l.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              i = i ? `${i}
${l}` : l, r = r ? `${r}
${u}` : u;
              const h = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = h, n.length === 0) break;
              const p = s.at(-1);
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
                s[s.length - 1] = v, i = i.substring(0, i.length - p.raw.length) + v.raw, r = r.substring(0, r.length - g.raw.length) + v.raw, n = f.substring(s.at(-1).raw.length).split(`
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
            const s = this.rules.other.listItemRegex(n);
            let o = !1;
            for (; e;) {
              let c = !1,
                l = "",
                u = "";
              if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
              l = t[0], e = e.substring(l.length);
              let h = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, y => " ".repeat(3 * y.length)),
                p = e.split(`
`, 1)[0],
                g = !h.trim(),
                f = 0;
              if (this.options.pedantic ? (f = 2, u = h.trimStart()) : g ? f = t[1].length + 1 : (f = t[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, u = h.slice(f), f += t[1].length), g && this.rules.other.blankLine.test(p) && (l += p + `
`, e = e.substring(p.length + 1), c = !0), !c) {
                const y = this.rules.other.nextBulletRegex(f),
                  w = this.rules.other.hrRegex(f),
                  E = this.rules.other.fencesBeginRegex(f),
                  x = this.rules.other.headingBeginRegex(f),
                  A = this.rules.other.htmlBeginRegex(f);
                for (; e;) {
                  const M = e.split(`
`, 1)[0];
                  let D;
                  if (p = M, this.options.pedantic ? (p = p.replace(this.rules.other.listReplaceNesting, "  "), D = p) : D = p.replace(this.rules.other.tabCharGlobal, "    "), E.test(p) || x.test(p) || A.test(p) || y.test(p) || w.test(p)) break;
                  if (D.search(this.rules.other.nonSpaceChar) >= f || !p.trim()) u += `
` + D.slice(f);else {
                    if (g || h.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || E.test(h) || x.test(h) || w.test(h)) break;
                    u += `
` + p;
                  }
                  !g && !p.trim() && (g = !0), l += M + `
`, e = e.substring(M.length + 1), h = D.slice(f);
                }
              }
              r.loose || (o ? r.loose = !0 : this.rules.other.doubleBlankLine.test(l) && (o = !0));
              let v = null,
                b;
              this.options.gfm && (v = this.rules.other.listIsTask.exec(u), v && (b = v[0] !== "[ ] ", u = u.replace(this.rules.other.listReplaceTask, ""))), r.items.push({
                type: "list_item",
                raw: l,
                task: !!v,
                checked: b,
                loose: !1,
                text: u,
                tokens: []
              }), r.raw += l;
            }
            const a = r.items.at(-1);
            if (a) a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();else return;
            r.raw = r.raw.trimEnd();
            for (let c = 0; c < r.items.length; c++) if (this.lexer.state.top = !1, r.items[c].tokens = this.lexer.blockTokens(r.items[c].text, []), !r.loose) {
              const l = r.items[c].tokens.filter(h => h.type === "space"),
                u = l.length > 0 && l.some(h => this.rules.other.anyLine.test(h.raw));
              r.loose = u;
            }
            if (r.loose) for (let c = 0; c < r.items.length; c++) r.items[c].loose = !0;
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
            const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
              i = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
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
          if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
          const n = Bxu(t[1]),
            i = t[2].replace(this.rules.other.tableAlignChars, "").split("|"),
            r = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [],
            s = {
              type: "table",
              raw: t[0],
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
            for (const o of r) s.rows.push(Bxu(o, s.header.length).map((a, c) => ({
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
            text: t[1]
          };
        }
        tag(e) {
          const t = this.rules.inline.tag.exec(e);
          if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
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
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
              if (!this.rules.other.endAngleBracket.test(n)) return;
              const s = GMn(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              const s = lBv(t[2], "()");
              if (s === -2) return;
              if (s > -1) {
                const a = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
                t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, a).trim(), t[3] = "";
              }
            }
            let i = t[2],
              r = "";
            if (this.options.pedantic) {
              const s = this.rules.other.pedanticHrefTitle.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = t[3] ? t[3].slice(1, -1) : "";
            return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), Uxu(t, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, t[0], this.lexer, this.rules);
          }
        }
        reflink(e, t) {
          let n;
          if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
            const i = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
              r = t[i.toLowerCase()];
            if (!r) {
              const s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return Uxu(n, r, n[0], this.lexer, this.rules);
          }
        }
        emStrong(e, t, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(e);
          if (!i || i[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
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
            let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
            const i = this.rules.other.nonSpaceChar.test(n),
              r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), {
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
            return t[2] === "@" ? (n = t[1], i = "mailto:" + n) : (n = t[1], i = n), {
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
            if (t[2] === "@") n = t[0], i = "mailto:" + n;else {
              let r;
              do r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? ""; while (r !== t[0]);
              n = t[0], t[1] === "www." ? i = "http://" + t[0] : i = t[0];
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
            const n = this.lexer.state.inRawBlock;
            return {
              type: "text",
              raw: t[0],
              text: t[0],
              escaped: n
            };
          }
        }
      }