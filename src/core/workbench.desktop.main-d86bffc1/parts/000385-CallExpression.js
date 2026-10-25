I(), cLl = Object.defineProperty, lLl = (e, t, n) => t in e ? cLl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, PD = (e, t, n) => lLl(e, typeof t != "symbol" ? t + "" : t, n), tQe = dTs(), dUt = {
        exec: () => null
      }, uLl = (() => {
        try {
          return !!new RegExp("(?<=1)(?<!1)");
        } catch {
          return !1;
        }
      })(), gX = {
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
        listItemRegex: e => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
        nextBulletRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
        hrRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
        fencesBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
        headingBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
        htmlBeginRegex: e => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
      }, dLl = /^(?:[ \t]*(?:\n|$))+/, hLl = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, pLl = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, hUt = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, mLl = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, SPi = /(?:[*+-]|\d{1,9}[.)])/, hTs = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table| {0,3}(?:(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n|$)))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, pTs = Tx(hTs).replace(/bull/g, SPi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), gLl = Tx(hTs).replace(/bull/g, SPi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), kPi = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, fLl = /^[^\n]+/, wPi = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, vLl = Tx(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", wPi).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), _Ll = Tx(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, SPi).getRegex(), $Tn = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", CPi = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, bLl = Tx("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", CPi).replace("tag", $Tn).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), mTs = Tx(kPi).replace("hr", hUt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", $Tn).getRegex(), yLl = Tx(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", mTs).getRegex(), TPi = {
        blockquote: yLl,
        code: hLl,
        def: vLl,
        fences: pLl,
        heading: mLl,
        hr: hUt,
        html: bLl,
        lheading: pTs,
        list: _Ll,
        newline: dLl,
        paragraph: mTs,
        table: dUt,
        text: fLl
      }, gTs = Tx("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", hUt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", $Tn).getRegex(), SLl = {
        ...TPi,
        lheading: gLl,
        table: gTs,
        paragraph: Tx(kPi).replace("hr", hUt).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gTs).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", $Tn).getRegex()
      }, kLl = {
        ...TPi,
        html: Tx(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", CPi).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: dUt,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: Tx(kPi).replace("hr", hUt).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", pTs).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, wLl = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, CLl = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, fTs = /^( {2,}|\\)\n(?!\s*$)/, TLl = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, HTn = /[\p{P}\p{S}]/u, EPi = /[\s\p{P}\p{S}]/u, vTs = /[^\s\p{P}\p{S}]/u, ELl = Tx(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, EPi).getRegex(), _Ts = /(?!~)[\p{P}\p{S}]/u, ILl = /(?!~)[\s\p{P}\p{S}]/u, xLl = /(?:[^\s\p{P}\p{S}]|~)/u, ALl = Tx(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", uLl ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), bTs = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, RLl = Tx(bTs, "u").replace(/punct/g, HTn).getRegex(), MLl = Tx(bTs, "u").replace(/punct/g, _Ts).getRegex(), yTs = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", DLl = Tx(yTs, "gu").replace(/notPunctSpace/g, vTs).replace(/punctSpace/g, EPi).replace(/punct/g, HTn).getRegex(), PLl = Tx(yTs, "gu").replace(/notPunctSpace/g, xLl).replace(/punctSpace/g, ILl).replace(/punct/g, _Ts).getRegex(), LLl = Tx("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, vTs).replace(/punctSpace/g, EPi).replace(/punct/g, HTn).getRegex(), NLl = Tx(/\\(punct)/, "gu").replace(/punct/g, HTn).getRegex(), OLl = Tx(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), FLl = Tx(CPi).replace("(?:-->|$)", "-->").getRegex(), BLl = Tx("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", FLl).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), WTn = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, ULl = Tx(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", WTn).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), STs = Tx(/^!?\[(label)\]\[(ref)\]/).replace("label", WTn).replace("ref", wPi).getRegex(), kTs = Tx(/^!?\[(ref)\](?:\[\])?/).replace("ref", wPi).getRegex(), $Ll = Tx("reflink|nolink(?!\\()", "g").replace("reflink", STs).replace("nolink", kTs).getRegex(), wTs = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, IPi = {
        _backpedal: dUt,
        anyPunctuation: NLl,
        autolink: OLl,
        blockSkip: ALl,
        br: fTs,
        code: CLl,
        del: dUt,
        emStrongLDelim: RLl,
        emStrongRDelimAst: DLl,
        emStrongRDelimUnd: LLl,
        escape: wLl,
        link: ULl,
        nolink: kTs,
        punctuation: ELl,
        reflink: STs,
        reflinkSearch: $Ll,
        tag: BLl,
        text: TLl,
        url: dUt
      }, HLl = {
        ...IPi,
        link: Tx(/^!?\[(label)\]\((.*?)\)/).replace("label", WTn).getRegex(),
        reflink: Tx(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", WTn).getRegex()
      }, xPi = {
        ...IPi,
        emStrongRDelimAst: PLl,
        emStrongLDelim: MLl,
        url: Tx(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", wTs).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
        text: Tx(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", wTs).getRegex()
      }, WLl = {
        ...xPi,
        br: Tx(fTs).replace("{2,}", "*").getRegex(),
        text: Tx(xPi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, GTn = {
        normal: TPi,
        gfm: SLl,
        pedantic: kLl
      }, pUt = {
        normal: IPi,
        gfm: xPi,
        breaks: WLl,
        pedantic: HLl
      }, GLl = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, CTs = e => GLl[e], jTn = class {
        constructor(e) {
          PD(this, "options"), PD(this, "rules"), PD(this, "lexer"), this.options = e || tQe;
        }
        space(e) {
          let t = this.rules.block.newline.exec(e);
          if (t && t[0].length > 0) return {
            type: "space",
            raw: t[0]
          };
        }
        code(e) {
          let t = this.rules.block.code.exec(e);
          if (t) {
            let n = t[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
              type: "code",
              raw: t[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? n : UTn(n, `
`)
            };
          }
        }
        fences(e) {
          let t = this.rules.block.fences.exec(e);
          if (t) {
            let n = t[0],
              i = c0f(n, t[3] || "", this.rules);
            return {
              type: "code",
              raw: n,
              lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
              text: i
            };
          }
        }
        heading(e) {
          let t = this.rules.block.heading.exec(e);
          if (t) {
            let n = t[2].trim();
            if (this.rules.other.endingHash.test(n)) {
              let i = UTn(n, "#");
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
          let t = this.rules.block.hr.exec(e);
          if (t) return {
            type: "hr",
            raw: UTn(t[0], `
`)
          };
        }
        blockquote(e) {
          let t = this.rules.block.blockquote.exec(e);
          if (t) {
            let n = UTn(t[0], `
`).split(`
`),
              i = "",
              r = "",
              s = [];
            for (; n.length > 0;) {
              let o = !1,
                a = [],
                c;
              for (c = 0; c < n.length; c++) if (this.rules.other.blockquoteStart.test(n[c])) a.push(n[c]), o = !0;else if (!o) a.push(n[c]);else break;
              n = n.slice(c);
              let l = a.join(`
`),
                u = l.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              i = i ? `${i}
${l}` : l, r = r ? `${r}
${u}` : u;
              let h = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(u, s, !0), this.lexer.state.top = h, n.length === 0) break;
              let p = s.at(-1);
              if (p?.type === "code") break;
              if (p?.type === "blockquote") {
                let g = p,
                  f = g.raw + `
` + n.join(`
`),
                  v = this.blockquote(f);
                s[s.length - 1] = v, i = i.substring(0, i.length - g.raw.length) + v.raw, r = r.substring(0, r.length - g.text.length) + v.text;
                break;
              } else if (p?.type === "list") {
                let g = p,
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
            let n = t[1].trim(),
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
            for (; e;) {
              let c = !1,
                l = "",
                u = "";
              if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
              l = t[0], e = e.substring(l.length);
              let h = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, v => " ".repeat(3 * v.length)),
                p = e.split(`
`, 1)[0],
                g = !h.trim(),
                f = 0;
              if (this.options.pedantic ? (f = 2, u = h.trimStart()) : g ? f = t[1].length + 1 : (f = t[2].search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, u = h.slice(f), f += t[1].length), g && this.rules.other.blankLine.test(p) && (l += p + `
`, e = e.substring(p.length + 1), c = !0), !c) {
                let v = this.rules.other.nextBulletRegex(f),
                  b = this.rules.other.hrRegex(f),
                  y = this.rules.other.fencesBeginRegex(f),
                  w = this.rules.other.headingBeginRegex(f),
                  E = this.rules.other.htmlBeginRegex(f);
                for (; e;) {
                  let x = e.split(`
`, 1)[0],
                    A;
                  if (p = x, this.options.pedantic ? (p = p.replace(this.rules.other.listReplaceNesting, "  "), A = p) : A = p.replace(this.rules.other.tabCharGlobal, "    "), y.test(p) || w.test(p) || E.test(p) || v.test(p) || b.test(p)) break;
                  if (A.search(this.rules.other.nonSpaceChar) >= f || !p.trim()) u += `
` + A.slice(f);else {
                    if (g || h.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || y.test(h) || w.test(h) || b.test(h)) break;
                    u += `
` + p;
                  }
                  !g && !p.trim() && (g = !0), l += x + `
`, e = e.substring(x.length + 1), h = A.slice(f);
                }
              }
              r.loose || (o ? r.loose = !0 : this.rules.other.doubleBlankLine.test(l) && (o = !0)), r.items.push({
                type: "list_item",
                raw: l,
                task: !!this.options.gfm && this.rules.other.listIsTask.test(u),
                loose: !1,
                text: u,
                tokens: []
              }), r.raw += l;
            }
            let a = r.items.at(-1);
            if (a) a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();else return;
            r.raw = r.raw.trimEnd();
            for (let c of r.items) {
              if (this.lexer.state.top = !1, c.tokens = this.lexer.blockTokens(c.text, []), c.task) {
                if (c.text = c.text.replace(this.rules.other.listReplaceTask, ""), c.tokens[0]?.type === "text" || c.tokens[0]?.type === "paragraph") {
                  c.tokens[0].raw = c.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), c.tokens[0].text = c.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
                  for (let u = this.lexer.inlineQueue.length - 1; u >= 0; u--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[u].src)) {
                    this.lexer.inlineQueue[u].src = this.lexer.inlineQueue[u].src.replace(this.rules.other.listReplaceTask, "");
                    break;
                  }
                }
                let l = this.rules.other.listTaskCheckbox.exec(c.raw);
                if (l) {
                  let u = {
                    type: "checkbox",
                    raw: l[0] + " ",
                    checked: l[0] !== "[ ]"
                  };
                  c.checked = u.checked, r.loose ? c.tokens[0] && ["paragraph", "text"].includes(c.tokens[0].type) && "tokens" in c.tokens[0] && c.tokens[0].tokens ? (c.tokens[0].raw = u.raw + c.tokens[0].raw, c.tokens[0].text = u.raw + c.tokens[0].text, c.tokens[0].tokens.unshift(u)) : c.tokens.unshift({
                    type: "paragraph",
                    raw: u.raw,
                    text: u.raw,
                    tokens: [u]
                  }) : c.tokens.unshift(u);
                }
              }
              if (!r.loose) {
                let l = c.tokens.filter(h => h.type === "space"),
                  u = l.length > 0 && l.some(h => this.rules.other.anyLine.test(h.raw));
                r.loose = u;
              }
            }
            if (r.loose) for (let c of r.items) {
              c.loose = !0;
              for (let l of c.tokens) l.type === "text" && (l.type = "paragraph");
            }
            return r;
          }
        }
        html(e) {
          let t = this.rules.block.html.exec(e);
          if (t) return {
            type: "html",
            block: !0,
            raw: t[0],
            pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
            text: t[0]
          };
        }
        def(e) {
          let t = this.rules.block.def.exec(e);
          if (t) {
            let n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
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
          let t = this.rules.block.table.exec(e);
          if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
          let n = oLl(t[1]),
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
            for (let o of i) this.rules.other.tableAlignRight.test(o) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? s.align.push("left") : s.align.push(null);
            for (let o = 0; o < n.length; o++) s.header.push({
              text: n[o],
              tokens: this.lexer.inline(n[o]),
              header: !0,
              align: s.align[o]
            });
            for (let o of r) s.rows.push(oLl(o, s.header.length).map((a, c) => ({
              text: a,
              tokens: this.lexer.inline(a),
              header: !1,
              align: s.align[c]
            })));
            return s;
          }
        }
        lheading(e) {
          let t = this.rules.block.lheading.exec(e);
          if (t) return {
            type: "heading",
            raw: t[0],
            depth: t[2].charAt(0) === "=" ? 1 : 2,
            text: t[1],
            tokens: this.lexer.inline(t[1])
          };
        }
        paragraph(e) {
          let t = this.rules.block.paragraph.exec(e);
          if (t) {
            let n = t[1].charAt(t[1].length - 1) === `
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
          let t = this.rules.block.text.exec(e);
          if (t) return {
            type: "text",
            raw: t[0],
            text: t[0],
            tokens: this.lexer.inline(t[0])
          };
        }
        escape(e) {
          let t = this.rules.inline.escape.exec(e);
          if (t) return {
            type: "escape",
            raw: t[0],
            text: t[1]
          };
        }
        tag(e) {
          let t = this.rules.inline.tag.exec(e);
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
          let t = this.rules.inline.link.exec(e);
          if (t) {
            let n = t[2].trim();
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
              if (!this.rules.other.endAngleBracket.test(n)) return;
              let s = UTn(n.slice(0, -1), "\\");
              if ((n.length - s.length) % 2 === 0) return;
            } else {
              let s = a0f(t[2], "()");
              if (s === -2) return;
              if (s > -1) {
                let o = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
                t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, o).trim(), t[3] = "";
              }
            }
            let i = t[2],
              r = "";
            if (this.options.pedantic) {
              let s = this.rules.other.pedanticHrefTitle.exec(i);
              s && (i = s[1], r = s[3]);
            } else r = t[3] ? t[3].slice(1, -1) : "";
            return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? i = i.slice(1) : i = i.slice(1, -1)), aLl(t, {
              href: i && i.replace(this.rules.inline.anyPunctuation, "$1"),
              title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
            }, t[0], this.lexer, this.rules);
          }
        }
        reflink(e, t) {
          let n;
          if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
            let i = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
              r = t[i.toLowerCase()];
            if (!r) {
              let s = n[0].charAt(0);
              return {
                type: "text",
                raw: s,
                text: s
              };
            }
            return aLl(n, r, n[0], this.lexer, this.rules);
          }
        }
        emStrong(e, t, n = "") {
          let i = this.rules.inline.emStrongLDelim.exec(e);
          if (!(!i || i[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(i[1] || i[2]) || !n || this.rules.inline.punctuation.exec(n))) {
            let r = [...i[0]].length - 1,
              s,
              o,
              a = r,
              c = 0,
              l = i[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            for (l.lastIndex = 0, t = t.slice(-1 * e.length + r); (i = l.exec(t)) != null;) {
              if (s = i[1] || i[2] || i[3] || i[4] || i[5] || i[6], !s) continue;
              if (o = [...s].length, i[3] || i[4]) {
                a += o;
                continue;
              } else if ((i[5] || i[6]) && r % 3 && !((r + o) % 3)) {
                c += o;
                continue;
              }
              if (a -= o, a > 0) continue;
              o = Math.min(o, o + a + c);
              let u = [...i[0]][0].length,
                h = e.slice(0, r + i.index + u + o);
              if (Math.min(r, o) % 2) {
                let g = h.slice(1, -1);
                return {
                  type: "em",
                  raw: h,
                  text: g,
                  tokens: this.lexer.inlineTokens(g)
                };
              }
              let p = h.slice(2, -2);
              return {
                type: "strong",
                raw: h,
                text: p,
                tokens: this.lexer.inlineTokens(p)
              };
            }
          }
        }
        codespan(e) {
          let t = this.rules.inline.code.exec(e);
          if (t) {
            let n = t[2].replace(this.rules.other.newLineCharGlobal, " "),
              i = this.rules.other.nonSpaceChar.test(n),
              r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
            return i && r && (n = n.substring(1, n.length - 1)), {
              type: "codespan",
              raw: t[0],
              text: n
            };
          }
        }
        br(e) {
          let t = this.rules.inline.br.exec(e);
          if (t) return {
            type: "br",
            raw: t[0]
          };
        }
        del(e) {
          let t = this.rules.inline.del.exec(e);
          if (t) return {
            type: "del",
            raw: t[0],
            text: t[2],
            tokens: this.lexer.inlineTokens(t[2])
          };
        }
        autolink(e) {
          let t = this.rules.inline.autolink.exec(e);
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
          let t = this.rules.inline.text.exec(e);
          if (t) {
            let n = this.lexer.state.inRawBlock;
            return {
              type: "text",
              raw: t[0],
              text: t[0],
              escaped: n
            };
          }
        }
      }