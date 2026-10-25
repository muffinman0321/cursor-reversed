i(URe, "L"), vP = URe(), i(fjt, "Z"), PJ = {
        exec: i(() => null, "exec")
      }, i(xu, "k"), r1r = (() => {
        try {
          return !!new RegExp("(?<=1)(?<!1)");
        } catch {
          return !1;
        }
      })(), Uy = {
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
        listItemRegex: i(r => new RegExp(`^( {0,3}${r})((?:[	 ][^\\n]*)?(?:\\n|$))`), "listItemRegex"),
        nextBulletRegex: i(r => new RegExp(`^ {0,${Math.min(3, r - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), "nextBulletRegex"),
        hrRegex: i(r => new RegExp(`^ {0,${Math.min(3, r - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), "hrRegex"),
        fencesBeginRegex: i(r => new RegExp(`^ {0,${Math.min(3, r - 1)}}(?:\`\`\`|~~~)`), "fencesBeginRegex"),
        headingBeginRegex: i(r => new RegExp(`^ {0,${Math.min(3, r - 1)}}#`), "headingBeginRegex"),
        htmlBeginRegex: i(r => new RegExp(`^ {0,${Math.min(3, r - 1)}}<(?:[a-z].*>|!--)`, "i"), "htmlBeginRegex")
      }, i1r = /^(?:[ \t]*(?:\n|$))+/, a1r = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, o1r = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, jJ = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, s1r = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, GRe = /(?:[*+-]|\d{1,9}[.)])/, yjt = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table| {0,3}(?:(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n|$)))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, wjt = xu(yjt).replace(/bull/g, GRe).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), c1r = xu(yjt).replace(/bull/g, GRe).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), WRe = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, l1r = /^[^\n]+/, HRe = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, u1r = xu(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", HRe).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), d1r = xu(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, GRe).getRegex(), ohe = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", VRe = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, p1r = xu("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", VRe).replace("tag", ohe).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), _jt = xu(WRe).replace("hr", jJ).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ohe).getRegex(), m1r = xu(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", _jt).getRegex(), ZRe = {
        blockquote: m1r,
        code: a1r,
        def: u1r,
        fences: o1r,
        heading: s1r,
        hr: jJ,
        html: p1r,
        lheading: wjt,
        list: d1r,
        newline: i1r,
        paragraph: _jt,
        table: PJ,
        text: l1r
      }, vjt = xu("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", jJ).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ohe).getRegex(), f1r = {
        ...ZRe,
        lheading: c1r,
        table: vjt,
        paragraph: xu(WRe).replace("hr", jJ).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", vjt).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", ohe).getRegex()
      }, h1r = {
        ...ZRe,
        html: xu(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", VRe).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: PJ,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: xu(WRe).replace("hr", jJ).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", wjt).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
      }, g1r = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, b1r = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, kjt = /^( {2,}|\\)\n(?!\s*$)/, y1r = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, she = /[\p{P}\p{S}]/u, KRe = /[\s\p{P}\p{S}]/u, xjt = /[^\s\p{P}\p{S}]/u, w1r = xu(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, KRe).getRegex(), Cjt = /(?!~)[\p{P}\p{S}]/u, _1r = /(?!~)[\s\p{P}\p{S}]/u, v1r = /(?:[^\s\p{P}\p{S}]|~)/u, k1r = xu(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", r1r ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Sjt = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, x1r = xu(Sjt, "u").replace(/punct/g, she).getRegex(), C1r = xu(Sjt, "u").replace(/punct/g, Cjt).getRegex(), Ejt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", S1r = xu(Ejt, "gu").replace(/notPunctSpace/g, xjt).replace(/punctSpace/g, KRe).replace(/punct/g, she).getRegex(), E1r = xu(Ejt, "gu").replace(/notPunctSpace/g, v1r).replace(/punctSpace/g, _1r).replace(/punct/g, Cjt).getRegex(), A1r = xu("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, xjt).replace(/punctSpace/g, KRe).replace(/punct/g, she).getRegex(), T1r = xu(/\\(punct)/, "gu").replace(/punct/g, she).getRegex(), $1r = xu(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), I1r = xu(VRe).replace("(?:-->|$)", "-->").getRegex(), N1r = xu("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", I1r).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), che = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, R1r = xu(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", che).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Ajt = xu(/^!?\[(label)\]\[(ref)\]/).replace("label", che).replace("ref", HRe).getRegex(), Tjt = xu(/^!?\[(ref)\](?:\[\])?/).replace("ref", HRe).getRegex(), M1r = xu("reflink|nolink(?!\\()", "g").replace("reflink", Ajt).replace("nolink", Tjt).getRegex(), $jt = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, XRe = {
        _backpedal: PJ,
        anyPunctuation: T1r,
        autolink: $1r,
        blockSkip: k1r,
        br: kjt,
        code: b1r,
        del: PJ,
        emStrongLDelim: x1r,
        emStrongRDelimAst: S1r,
        emStrongRDelimUnd: A1r,
        escape: g1r,
        link: R1r,
        nolink: Tjt,
        punctuation: w1r,
        reflink: Ajt,
        reflinkSearch: M1r,
        tag: N1r,
        text: y1r,
        url: PJ
      }, P1r = {
        ...XRe,
        link: xu(/^!?\[(label)\]\((.*?)\)/).replace("label", che).getRegex(),
        reflink: xu(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", che).getRegex()
      }, YRe = {
        ...XRe,
        emStrongRDelimAst: E1r,
        emStrongLDelim: C1r,
        url: xu(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", $jt).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
        text: xu(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", $jt).getRegex()
      }, j1r = {
        ...YRe,
        br: xu(kjt).replace("{2,}", "*").getRegex(),
        text: xu(YRe.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
      }, lhe = {
        normal: ZRe,
        gfm: f1r,
        pedantic: h1r
      }, LJ = {
        normal: XRe,
        gfm: YRe,
        breaks: j1r,
        pedantic: P1r
      }, L1r = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }, Ijt = i(r => L1r[r], "ke"), i(VS, "w"), i(hjt, "X"), i(gjt, "J"), i(MJ, "z"), i(t1r, "de"), i(bjt, "ge"), i(n1r, "Je"), uhe = (Njt = class {
        constructor(r) {
          Ye(this, "options"), Ye(this, "rules"), Ye(this, "lexer"), this.options = r || vP;
        }
        space(r) {
          let e = this.rules.block.newline.exec(r);
          if (e && e[0].length > 0) return {
            type: "space",
            raw: e[0]
          };
        }
        code(r) {
          let e = this.rules.block.code.exec(r);
          if (e) {
            let a = e[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
              type: "code",
              raw: e[0],
              codeBlockStyle: "indented",
              text: this.options.pedantic ? a : MJ(a, `
`)
            };
          }
        }
        fences(r) {
          let e = this.rules.block.fences.exec(r);
          if (e) {
            let a = e[0],
              s = n1r(a, e[3] || "", this.rules);
            return {
              type: "code",
              raw: a,
              lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2],
              text: s
            };
          }
        }
        heading(r) {
          let e = this.rules.block.heading.exec(r);
          if (e) {
            let a = e[2].trim();
            if (this.rules.other.endingHash.test(a)) {
              let s = MJ(a, "#");
              (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (a = s.trim());
            }
            return {
              type: "heading",
              raw: e[0],
              depth: e[1].length,
              text: a,
              tokens: this.lexer.inline(a)
            };
          }
        }
        hr(r) {
          let e = this.rules.block.hr.exec(r);
          if (e) return {
            type: "hr",
            raw: MJ(e[0], `
`)
          };
        }
        blockquote(r) {
          let e = this.rules.block.blockquote.exec(r);
          if (e) {
            let a = MJ(e[0], `
`).split(`
`),
              s = "",
              l = "",
              u = [];
            for (; a.length > 0;) {
              let p = !1,
                m = [],
                b;
              for (b = 0; b < a.length; b++) if (this.rules.other.blockquoteStart.test(a[b])) m.push(a[b]), p = !0;else if (!p) m.push(a[b]);else break;
              a = a.slice(b);
              let g = m.join(`
`),
                _ = g.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              s = s ? `${s}
${g}` : g, l = l ? `${l}
${_}` : _;
              let k = this.lexer.state.top;
              if (this.lexer.state.top = !0, this.lexer.blockTokens(_, u, !0), this.lexer.state.top = k, a.length === 0) break;
              let x = u.at(-1);
              if (x?.type === "code") break;
              if (x?.type === "blockquote") {
                let C = x,
                  E = C.raw + `
` + a.join(`
`),
                  A = this.blockquote(E);
                u[u.length - 1] = A, s = s.substring(0, s.length - C.raw.length) + A.raw, l = l.substring(0, l.length - C.text.length) + A.text;
                break;
              } else if (x?.type === "list") {
                let C = x,
                  E = C.raw + `
` + a.join(`
`),
                  A = this.list(E);
                u[u.length - 1] = A, s = s.substring(0, s.length - x.raw.length) + A.raw, l = l.substring(0, l.length - C.raw.length) + A.raw, a = E.substring(u.at(-1).raw.length).split(`
`);
                continue;
              }
            }
            return {
              type: "blockquote",
              raw: s,
              tokens: u,
              text: l
            };
          }
        }
        list(r) {
          let e = this.rules.block.list.exec(r);
          if (e) {
            let a = e[1].trim(),
              s = a.length > 1,
              l = {
                type: "list",
                raw: "",
                ordered: s,
                start: s ? +a.slice(0, -1) : "",
                loose: !1,
                items: []
              };
            a = s ? `\\d{1,9}\\${a.slice(-1)}` : `\\${a}`, this.options.pedantic && (a = s ? a : "[*+-]");
            let u = this.rules.other.listItemRegex(a),
              p = !1;
            for (; r;) {
              let b = !1,
                g = "",
                _ = "";
              if (!(e = u.exec(r)) || this.rules.block.hr.test(r)) break;
              g = e[0], r = r.substring(g.length);
              let k = e[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, A => " ".repeat(3 * A.length)),
                x = r.split(`
`, 1)[0],
                C = !k.trim(),
                E = 0;
              if (this.options.pedantic ? (E = 2, _ = k.trimStart()) : C ? E = e[1].length + 1 : (E = e[2].search(this.rules.other.nonSpaceChar), E = E > 4 ? 1 : E, _ = k.slice(E), E += e[1].length), C && this.rules.other.blankLine.test(x) && (g += x + `
`, r = r.substring(x.length + 1), b = !0), !b) {
                let A = this.rules.other.nextBulletRegex(E),
                  $ = this.rules.other.hrRegex(E),
                  I = this.rules.other.fencesBeginRegex(E),
                  R = this.rules.other.headingBeginRegex(E),
                  M = this.rules.other.htmlBeginRegex(E);
                for (; r;) {
                  let P = r.split(`
`, 1)[0],
                    j;
                  if (x = P, this.options.pedantic ? (x = x.replace(this.rules.other.listReplaceNesting, "  "), j = x) : j = x.replace(this.rules.other.tabCharGlobal, "    "), I.test(x) || R.test(x) || M.test(x) || A.test(x) || $.test(x)) break;
                  if (j.search(this.rules.other.nonSpaceChar) >= E || !x.trim()) _ += `
` + j.slice(E);else {
                    if (C || k.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || I.test(k) || R.test(k) || $.test(k)) break;
                    _ += `
` + x;
                  }
                  !C && !x.trim() && (C = !0), g += P + `
`, r = r.substring(P.length + 1), k = j.slice(E);
                }
              }
              l.loose || (p ? l.loose = !0 : this.rules.other.doubleBlankLine.test(g) && (p = !0)), l.items.push({
                type: "list_item",
                raw: g,
                task: !!this.options.gfm && this.rules.other.listIsTask.test(_),
                loose: !1,
                text: _,
                tokens: []
              }), l.raw += g;
            }
            let m = l.items.at(-1);
            if (m) m.raw = m.raw.trimEnd(), m.text = m.text.trimEnd();else return;
            l.raw = l.raw.trimEnd();
            for (let b of l.items) {
              if (this.lexer.state.top = !1, b.tokens = this.lexer.blockTokens(b.text, []), b.task) {
                if (b.text = b.text.replace(this.rules.other.listReplaceTask, ""), b.tokens[0]?.type === "text" || b.tokens[0]?.type === "paragraph") {
                  b.tokens[0].raw = b.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), b.tokens[0].text = b.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
                  for (let _ = this.lexer.inlineQueue.length - 1; _ >= 0; _--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[_].src)) {
                    this.lexer.inlineQueue[_].src = this.lexer.inlineQueue[_].src.replace(this.rules.other.listReplaceTask, "");
                    break;
                  }
                }
                let g = this.rules.other.listTaskCheckbox.exec(b.raw);
                if (g) {
                  let _ = {
                    type: "checkbox",
                    raw: g[0] + " ",
                    checked: g[0] !== "[ ]"
                  };
                  b.checked = _.checked, l.loose ? b.tokens[0] && ["paragraph", "text"].includes(b.tokens[0].type) && "tokens" in b.tokens[0] && b.tokens[0].tokens ? (b.tokens[0].raw = _.raw + b.tokens[0].raw, b.tokens[0].text = _.raw + b.tokens[0].text, b.tokens[0].tokens.unshift(_)) : b.tokens.unshift({
                    type: "paragraph",
                    raw: _.raw,
                    text: _.raw,
                    tokens: [_]
                  }) : b.tokens.unshift(_);
                }
              }
              if (!l.loose) {
                let g = b.tokens.filter(k => k.type === "space"),
                  _ = g.length > 0 && g.some(k => this.rules.other.anyLine.test(k.raw));
                l.loose = _;
              }
            }
            if (l.loose) for (let b of l.items) {
              b.loose = !0;
              for (let g of b.tokens) g.type === "text" && (g.type = "paragraph");
            }
            return l;
          }
        }
        html(r) {
          let e = this.rules.block.html.exec(r);
          if (e) return {
            type: "html",
            block: !0,
            raw: e[0],
            pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
            text: e[0]
          };
        }
        def(r) {
          let e = this.rules.block.def.exec(r);
          if (e) {
            let a = e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
              s = e[2] ? e[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
              l = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
            return {
              type: "def",
              tag: a,
              raw: e[0],
              href: s,
              title: l
            };
          }
        }
        table(r) {
          let e = this.rules.block.table.exec(r);
          if (!e || !this.rules.other.tableDelimiter.test(e[2])) return;
          let a = gjt(e[1]),
            s = e[2].replace(this.rules.other.tableAlignChars, "").split("|"),
            l = e[3]?.trim() ? e[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [],
            u = {
              type: "table",
              raw: e[0],
              header: [],
              align: [],
              rows: []
            };
          if (a.length === s.length) {
            for (let p of s) this.rules.other.tableAlignRight.test(p) ? u.align.push("right") : this.rules.other.tableAlignCenter.test(p) ? u.align.push("center") : this.rules.other.tableAlignLeft.test(p) ? u.align.push("left") : u.align.push(null);
            for (let p = 0; p < a.length; p++) u.header.push({
              text: a[p],
              tokens: this.lexer.inline(a[p]),
              header: !0,
              align: u.align[p]
            });
            for (let p of l) u.rows.push(gjt(p, u.header.length).map((m, b) => ({
              text: m,
              tokens: this.lexer.inline(m),
              header: !1,
              align: u.align[b]
            })));
            return u;
          }
        }
        lheading(r) {
          let e = this.rules.block.lheading.exec(r);
          if (e) return {
            type: "heading",
            raw: e[0],
            depth: e[2].charAt(0) === "=" ? 1 : 2,
            text: e[1],
            tokens: this.lexer.inline(e[1])
          };
        }
        paragraph(r) {
          let e = this.rules.block.paragraph.exec(r);
          if (e) {
            let a = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
            return {
              type: "paragraph",
              raw: e[0],
              text: a,
              tokens: this.lexer.inline(a)
            };
          }
        }
        text(r) {
          let e = this.rules.block.text.exec(r);
          if (e) return {
            type: "text",
            raw: e[0],
            text: e[0],
            tokens: this.lexer.inline(e[0])
          };
        }
        escape(r) {
          let e = this.rules.inline.escape.exec(r);
          if (e) return {
            type: "escape",
            raw: e[0],
            text: e[1]
          };
        }
        tag(r) {
          let e = this.rules.inline.tag.exec(r);
          if (e) return !this.lexer.state.inLink && this.rules.other.startATag.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(e[0]) && (this.lexer.state.inRawBlock = !1), {
            type: "html",
            raw: e[0],
            inLink: this.lexer.state.inLink,
            inRawBlock: this.lexer.state.inRawBlock,
            block: !1,
            text: e[0]
          };
        }
        link(r) {
          let e = this.rules.inline.link.exec(r);
          if (e) {
            let a = e[2].trim();
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(a)) {
              if (!this.rules.other.endAngleBracket.test(a)) return;
              let u = MJ(a.slice(0, -1), "\\");
              if ((a.length - u.length) % 2 === 0) return;
            } else {
              let u = t1r(e[2], "()");
              if (u === -2) return;
              if (u > -1) {
                let p = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + u;
                e[2] = e[2].substring(0, u), e[0] = e[0].substring(0, p).trim(), e[3] = "";
              }
            }
            let s = e[2],
              l = "";
            if (this.options.pedantic) {
              let u = this.rules.other.pedanticHrefTitle.exec(s);
              u && (s = u[1], l = u[3]);
            } else l = e[3] ? e[3].slice(1, -1) : "";
            return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(a) ? s = s.slice(1) : s = s.slice(1, -1)), bjt(e, {
              href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
              title: l && l.replace(this.rules.inline.anyPunctuation, "$1")
            }, e[0], this.lexer, this.rules);
          }
        }
        reflink(r, e) {
          let a;
          if ((a = this.rules.inline.reflink.exec(r)) || (a = this.rules.inline.nolink.exec(r))) {
            let s = (a[2] || a[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
              l = e[s.toLowerCase()];
            if (!l) {
              let u = a[0].charAt(0);
              return {
                type: "text",
                raw: u,
                text: u
              };
            }
            return bjt(a, l, a[0], this.lexer, this.rules);
          }
        }
        emStrong(r, e, a = "") {
          let s = this.rules.inline.emStrongLDelim.exec(r);
          if (!(!s || s[3] && a.match(this.rules.other.unicodeAlphaNumeric)) && (!(s[1] || s[2]) || !a || this.rules.inline.punctuation.exec(a))) {
            let l = [...s[0]].length - 1,
              u,
              p,
              m = l,
              b = 0,
              g = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            for (g.lastIndex = 0, e = e.slice(-1 * r.length + l); (s = g.exec(e)) != null;) {
              if (u = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !u) continue;
              if (p = [...u].length, s[3] || s[4]) {
                m += p;
                continue;
              } else if ((s[5] || s[6]) && l % 3 && !((l + p) % 3)) {
                b += p;
                continue;
              }
              if (m -= p, m > 0) continue;
              p = Math.min(p, p + m + b);
              let _ = [...s[0]][0].length,
                k = r.slice(0, l + s.index + _ + p);
              if (Math.min(l, p) % 2) {
                let C = k.slice(1, -1);
                return {
                  type: "em",
                  raw: k,
                  text: C,
                  tokens: this.lexer.inlineTokens(C)
                };
              }
              let x = k.slice(2, -2);
              return {
                type: "strong",
                raw: k,
                text: x,
                tokens: this.lexer.inlineTokens(x)
              };
            }
          }
        }
        codespan(r) {
          let e = this.rules.inline.code.exec(r);
          if (e) {
            let a = e[2].replace(this.rules.other.newLineCharGlobal, " "),
              s = this.rules.other.nonSpaceChar.test(a),
              l = this.rules.other.startingSpaceChar.test(a) && this.rules.other.endingSpaceChar.test(a);
            return s && l && (a = a.substring(1, a.length - 1)), {
              type: "codespan",
              raw: e[0],
              text: a
            };
          }
        }
        br(r) {
          let e = this.rules.inline.br.exec(r);
          if (e) return {
            type: "br",
            raw: e[0]
          };
        }
        del(r) {
          let e = this.rules.inline.del.exec(r);
          if (e) return {
            type: "del",
            raw: e[0],
            text: e[2],
            tokens: this.lexer.inlineTokens(e[2])
          };
        }
        autolink(r) {
          let e = this.rules.inline.autolink.exec(r);
          if (e) {
            let a, s;
            return e[2] === "@" ? (a = e[1], s = "mailto:" + a) : (a = e[1], s = a), {
              type: "link",
              raw: e[0],
              text: a,
              href: s,
              tokens: [{
                type: "text",
                raw: a,
                text: a
              }]
            };
          }
        }
        url(r) {
          let e;
          if (e = this.rules.inline.url.exec(r)) {
            let a, s;
            if (e[2] === "@") a = e[0], s = "mailto:" + a;else {
              let l;
              do l = e[0], e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? ""; while (l !== e[0]);
              a = e[0], e[1] === "www." ? s = "http://" + e[0] : s = e[0];
            }
            return {
              type: "link",
              raw: e[0],
              text: a,
              href: s,
              tokens: [{
                type: "text",
                raw: a,
                text: a
              }]
            };
          }
        }
        inlineText(r) {
          let e = this.rules.inline.text.exec(r);
          if (e) {
            let a = this.lexer.state.inRawBlock;
            return {
              type: "text",
              raw: e[0],
              text: e[0],
              escaped: a
            };
          }
        }
      }, i(Njt, "y"), Njt)