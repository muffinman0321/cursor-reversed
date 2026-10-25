E(), DOh = Object.defineProperty, NOh = (t, e, n) => e in t ? DOh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, vO = (t, e, n) => NOh(t, typeof e != "symbol" ? e + "" : e, n), _kt = Wma(), SSn = {
        exec: () => null
      }, LOh = (() => {
        try {
          return !!new RegExp("(?<=1)(?<!1)");
        } catch {
          return !1;
        }
      })(), Yoe = {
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
        listIsTask: /^\[[ xX]\] +\S/,
        listReplaceTask: /^\[[ xX]\] +/,
        listTaskCheckbox: /\[[ xX]\]/,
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
      }, OOh = /^(?:[ \t]*(?:\n|$))+/, FOh = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, BOh = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, kSn = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, UOh = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, i5r = /(?:[*+-]|\d{1,9}[.)])/, Gma = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table| {0,3}(?:(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n|$)))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, qma = vM(Gma).replace(/bull/g, i5r).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), jOh = vM(Gma).replace(/bull/g, i5r).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), r5r = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, $Oh = /^[^\n]+/, s5r = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, HOh = vM(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", s5r).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), WOh = vM(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, i5r).getRegex(), Emi = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", o5r = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, GOh = vM("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", o5r).replace("tag", Emi).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), zma = vM(r5r).replace("hr", kSn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Emi).getRegex(), qOh = vM(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", zma).getRegex(), a5r = {
        blockquote: qOh,
        code: FOh,
        def: HOh,
        fences: BOh,
        heading: UOh,
        hr: kSn,
        html: GOh,
        lheading: qma,
        list: WOh,
        newline: OOh,
        paragraph: zma,
        table: SSn,
        text: $Oh
      }, Vma = vM("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", kSn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Emi).getRegex(), zOh = {
        ...a5r,
        lheading: jOh,
        table: Vma,
        paragraph: vM(r5r).replace("hr", kSn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Vma).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Emi).getRegex()
      }, VOh = {
        ...a5r,
        html: vM(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", o5r).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: SSn,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: vM(r5r).replace("hr", kSn).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", qma).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, KOh = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, YOh = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Kma = /^( {2,}|\\)\n(?!\s*$)/, XOh = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Imi = /[\p{P}\p{S}]/u, l5r = /[\s\p{P}\p{S}]/u, Yma = /[^\s\p{P}\p{S}]/u, QOh = vM(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, l5r).getRegex(), Xma = /(?!~)[\p{P}\p{S}]/u, ZOh = /(?!~)[\s\p{P}\p{S}]/u, JOh = /(?:[^\s\p{P}\p{S}]|~)/u, e6h = vM(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", LOh ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Qma = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, t6h = vM(Qma, "u").replace(/punct/g, Imi).getRegex(), n6h = vM(Qma, "u").replace(/punct/g, Xma).getRegex(), Zma = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", i6h = vM(Zma, "gu").replace(/notPunctSpace/g, Yma).replace(/punctSpace/g, l5r).replace(/punct/g, Imi).getRegex(), r6h = vM(Zma, "gu").replace(/notPunctSpace/g, JOh).replace(/punctSpace/g, ZOh).replace(/punct/g, Xma).getRegex(), s6h = vM("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Yma).replace(/punctSpace/g, l5r).replace(/punct/g, Imi).getRegex(), o6h = vM(/\\(punct)/, "gu").replace(/punct/g, Imi).getRegex(), a6h = vM(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), l6h = vM(o5r).replace("(?:-->|$)", "-->").getRegex(), c6h = vM("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", l6h).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), xmi = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, u6h = vM(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", xmi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Jma = vM(/^!?\[(label)\]\[(ref)\]/).replace("label", xmi).replace("ref", s5r).getRegex(), efa = vM(/^!?\[(ref)\](?:\[\])?/).replace("ref", s5r).getRegex(), d6h = vM("reflink|nolink(?!\\()", "g").replace("reflink", Jma).replace("nolink", efa).getRegex(), tfa = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, c5r = {
        _backpedal: SSn,
        anyPunctuation: o6h,
        autolink: a6h,
        blockSkip: e6h,
        br: Kma,
        code: YOh,
        del: SSn,
        emStrongLDelim: t6h,
        emStrongRDelimAst: i6h,
        emStrongRDelimUnd: s6h,
        escape: KOh,
        link: u6h,
        nolink: efa,
        punctuation: QOh,
        reflink: Jma,
        reflinkSearch: d6h,
        tag: c6h,
        text: XOh,
        url: SSn
      }, h6h = {
        ...c5r,
        link: vM(/^!?\[(label)\]\((.*?)\)/).replace("label", xmi).getRegex(),
        reflink: vM(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", xmi).getRegex()
      }, u5r = {
        ...c5r,
        emStrongRDelimAst: r6h,
        emStrongLDelim: n6h,
        url: vM(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", tfa).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
        text: vM(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", tfa).getRegex()
      }, p6h = {
        ...u5r,
        br: vM(Kma).replace("{2,}", "*").getRegex(),
        text: vM(u5r.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, Ami = {
        normal: a5r,
        gfm: zOh,
        pedantic: VOh
      }, wSn = {
        normal: c5r,
        gfm: u5r,
        breaks: p6h,
        pedantic: h6h
      }, m6h = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, nfa = t => m6h[t], Rmi = class {
        constructor(t) {
          vO(this, "options"), vO(this, "rules"), vO(this, "lexer"), this.options = t || _kt;
        }
        space(t) {
          let e = this.rules.block.newline.exec(t);
          if (e && e[0].length > 0) return {
            type: "space",
            raw: e[0]
          };
        }
        code(t) {
          let e = this.rules.block.code.exec(t);
          if (e) {
            let n = e[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
              type: "code",
              raw: e[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? n : Tmi(n, `
`)
            };
          }
        }
        fences(t) {
          let e = this.rules.block.fences.exec(t);
          if (e) {
            let n = e[0],
              i = l41(n, e[3] || "", this.rules);
            return {
              type: "code",
              raw: n,
              lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2],
              text: i
            };
          }
        }
        heading(t) {
          let e = this.rules.block.heading.exec(t);
          if (e) {
            let n = e[2].trim();
            if (this.rules.other.endingHash.test(n)) {
              let i = Tmi(n, "#");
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
          let e = this.rules.block.hr.exec(t);
          if (e) return {
            type: "hr",
            raw: Tmi(e[0], `
`)
          };
        }
        blockquote(t) {
          let e = this.rules.block.blockquote.exec(t);
          if (e) {
            let n = Tmi(e[0], `
`).split(`
`),
              i = "",
              r = "",
              s = [];
            for (; n.length > 0;) {
              let o = !1,
                a = [],
                l;
              for (l = 0; l < n.length; l++) if (this.rules.other.blockquoteStart.test(n[l])) a.push(n[l]), o = !0;else if (!o) a.push(n[l]);else break;
              n = n.slice(l);
              let c = a.join(`
`),
                u = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              i = i ? `${i}
${c}` : c, r = r ? `${r}
${u}` : u;
              let d = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = d, n.length === 0) break;
              let h = s.at(-1);
              if (h?.type === "code") break;
              if (h?.type === "blockquote") {
                let p = h,
                  f = p.raw + `
` + n.join(`
`),
                  g = this.blockquote(f);
                s[s.length - 1] = g, i = i.substring(0, i.length - p.raw.length) + g.raw, r = r.substring(0, r.length - p.text.length) + g.text;
                break;
              } else if (h?.type === "list") {
                let p = h,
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
            let n = e[1].trim(),
              i = n.length > 1,
              r = {
                type: "list",
                raw: "",
                ordered: i,
                start: i ? +n.slice(0, -1) : "",
                loose: !1,
                items: []
              };
            n = i ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = i ? n : "[*+-]");
            let s = this.rules.other.listItemRegex(n),
              o = !1;
            for (; t;) {
              let l = !1,
                c = "",
                u = "";
              if (!(e = s.exec(t)) || this.rules.block.hr.test(t)) break;
              c = e[0], t = t.substring(c.length);
              let d = e[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, g => " ".repeat(3 * g.length)),
                h = t.split(`
`, 1)[0],
                p = !d.trim(),
                f = 0;
              if (this.options.pedantic ? (f = 2, u = d.trimStart()) : p ? f = e[1].length + 1 : (f = e[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, u = d.slice(f), f += e[1].length), p && this.rules.other.blankLine.test(h) && (c += h + `
`, t = t.substring(h.length + 1), l = !0), !l) {
                let g = this.rules.other.nextBulletRegex(f),
                  _ = this.rules.other.hrRegex(f),
                  b = this.rules.other.fencesBeginRegex(f),
                  y = this.rules.other.headingBeginRegex(f),
                  S = this.rules.other.htmlBeginRegex(f);
                for (; t;) {
                  let k = t.split(`
`, 1)[0],
                    w;
                  if (h = k, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), w = h) : w = h.replace(this.rules.other.tabCharGlobal, "    "), b.test(h) || y.test(h) || S.test(h) || g.test(h) || _.test(h)) break;
                  if (w.search(this.rules.other.nonSpaceChar) >= f || !h.trim()) u += `
` + w.slice(f);else {
                    if (p || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || b.test(d) || y.test(d) || _.test(d)) break;
                    u += `
` + h;
                  }
                  !p && !h.trim() && (p = !0), c += k + `
`, t = t.substring(k.length + 1), d = w.slice(f);
                }
              }
              r.loose || (o ? r.loose = !0 : this.rules.other.doubleBlankLine.test(c) && (o = !0)), r.items.push({
                type: "list_item",
                raw: c,
                task: !!this.options.gfm && this.rules.other.listIsTask.test(u),
                loose: !1,
                text: u,
                tokens: []
              }), r.raw += c;
            }
            let a = r.items.at(-1);
            if (a) a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();else return;
            r.raw = r.raw.trimEnd();
            for (let l of r.items) {
              if (this.lexer.state.top = !1, l.tokens = this.lexer.blockTokens(l.text, []), l.task) {
                if (l.text = l.text.replace(this.rules.other.listReplaceTask, ""), l.tokens[0]?.type === "text" || l.tokens[0]?.type === "paragraph") {
                  l.tokens[0].raw = l.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), l.tokens[0].text = l.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
                  for (let u = this.lexer.inlineQueue.length - 1; u >= 0; u--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[u].src)) {
                    this.lexer.inlineQueue[u].src = this.lexer.inlineQueue[u].src.replace(this.rules.other.listReplaceTask, "");
                    break;
                  }
                }
                let c = this.rules.other.listTaskCheckbox.exec(l.raw);
                if (c) {
                  let u = {
                    type: "checkbox",
                    raw: c[0] + " ",
                    checked: c[0] !== "[ ]"
                  };
                  l.checked = u.checked, r.loose ? l.tokens[0] && ["paragraph", "text"].includes(l.tokens[0].type) && "tokens" in l.tokens[0] && l.tokens[0].tokens ? (l.tokens[0].raw = u.raw + l.tokens[0].raw, l.tokens[0].text = u.raw + l.tokens[0].text, l.tokens[0].tokens.unshift(u)) : l.tokens.unshift({
                    type: "paragraph",
                    raw: u.raw,
                    text: u.raw,
                    tokens: [u]
                  }) : l.tokens.unshift(u);
                }
              }
              if (!r.loose) {
                let c = l.tokens.filter(d => d.type === "space"),
                  u = c.length > 0 && c.some(d => this.rules.other.anyLine.test(d.raw));
                r.loose = u;
              }
            }
            if (r.loose) for (let l of r.items) {
              l.loose = !0;
              for (let c of l.tokens) c.type === "text" && (c.type = "paragraph");
            }
            return r;
          }
        }
        html(t) {
          let e = this.rules.block.html.exec(t);
          if (e) return {
            type: "html",
            block: !0,
            raw: e[0],
            pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
            text: e[0]
          };
        }
        def(t) {
          let e = this.rules.block.def.exec(t);
          if (e) {
            let n = e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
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
          let e = this.rules.block.table.exec(t);
          if (!e || !this.rules.other.tableDelimiter.test(e[2])) return;
          let n = POh(e[1]),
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
            for (let o of i) this.rules.other.tableAlignRight.test(o) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? s.align.push("left") : s.align.push(null);
            for (let o = 0; o < n.length; o++) s.header.push({
              text: n[o],
              tokens: this.lexer.inline(n[o]),
              header: !0,
              align: s.align[o]
            });
            for (let o of r) s.rows.push(POh(o, s.header.length).map((a, l) => ({
              text: a,
              tokens: this.lexer.inline(a),
              header: !1,
              align: s.align[l]
            })));
            return s;
          }
        }
        lheading(t) {
          let e = this.rules.block.lheading.exec(t);
          if (e) return {
            type: "heading",
            raw: e[0],
            depth: e[2].charAt(0) === "=" ? 1 : 2,
            text: e[1],
            tokens: this.lexer.inline(e[1])
          };
        }
        paragraph(t) {
          let e = this.rules.block.paragraph.exec(t);
          if (e) {
            let n = e[1].charAt(e[1].length - 1) === `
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
          let e = this.rules.block.text.exec(t);
          if (e) return {
            type: "text",
            raw: e[0],
            text: e[0],
            tokens: this.lexer.inline(e[0])
          };
        }
        escape(t) {
          let e = this.rules.inline.escape.exec(t);
          if (e) return {
            type: "escape",
            raw: e[0],
            text: e[1]
          };
        }
        tag(t) {
          let e = this.rules.inline.tag.exec(t);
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
          let e = this.rules.inline.link.exec(t);
          if (e) {
            let n = e[2].trim();
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
              if (!this.rules.other.endAngleBracket.test(n)) return;
              let s = Tmi(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              let s = a41(e[2], "()");
              if (s === -2) return;
              if (s > -1) {
                let o = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + s;
                e[2] = e[2].substring(0, s), e[0] = e[0].substring(0, o).trim(), e[3] = "";
              }
            }
            let i = e[2],
              r = "";
            if (this.options.pedantic) {
              let s = this.rules.other.pedanticHrefTitle.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = e[3] ? e[3].slice(1, -1) : "";
            return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), MOh(e, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, e[0], this.lexer, this.rules);
          }
        }
        reflink(t, e) {
          let n;
          if ((n = this.rules.inline.reflink.exec(t)) || (n = this.rules.inline.nolink.exec(t))) {
            let i = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
              r = e[i.toLowerCase()];
            if (!r) {
              let s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return MOh(n, r, n[0], this.lexer, this.rules);
          }
        }
        emStrong(t, e, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(t);
          if (!(!i || i[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(i[1] || i[2]) || !n || this.rules.inline.punctuation.exec(n))) {
            let r = [...i[0]].length - 1,
              s,
              o,
              a = r,
              l = 0,
              c = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            for (c.lastIndex = 0, e = e.slice(-1 * t.length + r); (i = c.exec(e)) != null;) {
              if (s = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !s) continue;
              if (o = [...s].length, i[3] || i[4]) {
                a += o;
                continue;
              } else if ((i[5] || i[6]) && r % 3 && !((r + o) % 3)) {
                l += o;
                continue;
              }
              if (a -= o, a > 0) continue;
              o = Math.min(o, o + a + l);
              let u = [...i[0]][0].length,
                d = t.slice(0, r + i.index + u + o);
              if (Math.min(r, o) % 2) {
                let p = d.slice(1, -1);
                return {
                  type: "em",
                  raw: d,
                  text: p,
                  tokens: this.lexer.inlineTokens(p)
                };
              }
              let h = d.slice(2, -2);
              return {
                type: "strong",
                raw: d,
                text: h,
                tokens: this.lexer.inlineTokens(h)
              };
            }
          }
        }
        codespan(t) {
          let e = this.rules.inline.code.exec(t);
          if (e) {
            let n = e[2].replace(this.rules.other.newLineCharGlobal, " "),
              i = this.rules.other.nonSpaceChar.test(n),
              r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), {
              type: "codespan",
              raw: e[0],
              text: n
            };
          }
        }
        br(t) {
          let e = this.rules.inline.br.exec(t);
          if (e) return {
            type: "br",
            raw: e[0]
          };
        }
        del(t) {
          let e = this.rules.inline.del.exec(t);
          if (e) return {
            type: "del",
            raw: e[0],
            text: e[2],
            tokens: this.lexer.inlineTokens(e[2])
          };
        }
        autolink(t) {
          let e = this.rules.inline.autolink.exec(t);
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
          let e = this.rules.inline.text.exec(t);
          if (e) {
            let n = this.lexer.state.inRawBlock;
            return {
              type: "text",
              raw: e[0],
              text: e[0],
              escaped: n
            };
          }
        }
      }