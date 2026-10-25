var FlagModifierVisitor = {
    "*": {
      enter({
        node: e
      }, n) {
        if (isAnyGroup(e)) {
          const t = n.getCurrentModI();
          n.pushModI(e.flags ? getNewCurrentFlags({
            ignoreCase: t
          }, e.flags).ignoreCase : t);
        }
      },
      exit({
        node: e
      }, n) {
        isAnyGroup(e) && n.popModI();
      }
    },
    Backreference(e, n) {
      n.setHasCasedChar();
    },
    Character({
      node: e
    }, n) {
      charHasCase(cp(e.value)) && n.setHasCasedChar();
    },
    CharacterClassRange({
      node: e,
      skip: n
    }, t) {
      n(), getCasesOutsideCharClassRange(e, {
        firstOnly: !0
      }).length && t.setHasCasedChar();
    },
    CharacterSet({
      node: e
    }, n) {
      "property" === e.kind && UnicodePropertiesWithSpecificCase.has(e.value) && n.setHasCasedChar();
    }
  },
  generator = {
    Alternative: ({
      body: e
    }, n, t) => e.map(t).join(""),
    Assertion({
      kind: e,
      negate: n
    }) {
      if ("string_end" === e) return "$";
      if ("string_start" === e) return "^";
      if ("word_boundary" === e) return n ? r3`\B` : r3`\b`;
      throw new Error(`Unexpected assertion kind "${e}"`);
    },
    Backreference({
      ref: e
    }, n) {
      if ("number" != typeof e) throw new Error("Unexpected named backref in transformed AST");
      if (!n.useFlagMods && "strict" === n.accuracy && n.currentFlags.ignoreCase && !n.captureMap.get(e).ignoreCase) throw new Error("Use of case-insensitive backref to case-sensitive group requires target ES2025 or non-strict accuracy");
      return "\\" + e;
    },
    CapturingGroup(e, n, t) {
      const {
          body: a,
          name: r,
          number: s
        } = e,
        i = {
          ignoreCase: n.currentFlags.ignoreCase
        },
        o = n.originMap.get(e);
      return o && (i.hidden = !0, s > o.number && (i.transferTo = o.number)), n.captureMap.set(s, i), `(${r ? `?<${r}>` : ""}${a.map(t).join("|")})`;
    },
    Character({
      value: e
    }, n) {
      const t = cp(e),
        a = getCharEscape(e, {
          escDigit: "Backreference" === n.lastNode.type,
          inCharClass: n.inCharClass,
          useFlagV: n.useFlagV
        });
      if (a !== t) return a;
      if (n.useAppliedIgnoreCase && n.currentFlags.ignoreCase && charHasCase(t)) {
        const e = getIgnoreCaseMatchChars(t);
        return n.inCharClass ? e.join("") : e.length > 1 ? `[${e.join("")}]` : e[0];
      }
      return t;
    },
    CharacterClass(e, n, t) {
      const {
        kind: a,
        negate: r,
        parent: s
      } = e;
      let {
        body: i
      } = e;
      if ("intersection" === a && !n.useFlagV) throw new Error("Use of character class intersection requires min target ES2024");
      envFlags.bugFlagVLiteralHyphenIsRange && n.useFlagV && i.some(isLiteralHyphen) && (i = [m2(45), ...i.filter(e => !isLiteralHyphen(e))]);
      const o = () => `[${r ? "^" : ""}${i.map(t).join("intersection" === a ? "&&" : "")}]`;
      if (!n.inCharClass) {
        if ((!n.useFlagV || envFlags.bugNestedClassIgnoresNegation) && !r) {
          const n = i.filter(e => "CharacterClass" === e.type && "union" === e.kind && e.negate);
          if (n.length) {
            const a = A2(),
              r = a.body[0];
            return a.parent = s, r.parent = a, i = i.filter(e => !n.includes(e)), e.body = i, i.length ? (e.parent = r, r.body.push(e)) : a.body.pop(), n.forEach(e => {
              const n = b2({
                body: [e]
              });
              e.parent = n, n.parent = a, a.body.push(n);
            }), t(a);
          }
        }
        n.inCharClass = !0;
        const a = o();
        return n.inCharClass = !1, a;
      }
      const l = i[0];
      if ("union" === a && !r && l && ((!n.useFlagV || !n.verbose) && "union" === s.kind && (!envFlags.bugFlagVLiteralHyphenIsRange || !n.useFlagV) || !n.verbose && "intersection" === s.kind && 1 === i.length && "CharacterClassRange" !== l.type)) return i.map(t).join("");
      if (!n.useFlagV && "CharacterClass" === s.type) throw new Error("Uses nested character class in a way that requires min target ES2024");
      return o();
    },
    CharacterClassRange(e, n) {
      const t = e.min.value,
        a = e.max.value,
        r = {
          escDigit: !1,
          inCharClass: !0,
          useFlagV: n.useFlagV
        },
        s = getCharEscape(t, r),
        i = getCharEscape(a, r),
        o = new Set();
      if (n.useAppliedIgnoreCase && n.currentFlags.ignoreCase) {
        getCodePointRangesFromChars(getCasesOutsideCharClassRange(e)).forEach(e => {
          o.add(Array.isArray(e) ? `${getCharEscape(e[0], r)}-${getCharEscape(e[1], r)}` : getCharEscape(e, r));
        });
      }
      return `${s}-${i}${[...o].join("")}`;
    },
    CharacterSet({
      kind: e,
      negate: n,
      value: t,
      key: a
    }, r) {
      if ("dot" === e) return r.currentFlags.dotAll ? r.appliedGlobalFlags.dotAll || r.useFlagMods ? "." : "[^]" : r3`[^\n]`;
      if ("digit" === e) return n ? r3`\D` : r3`\d`;
      if ("property" === e) {
        if (r.useAppliedIgnoreCase && r.currentFlags.ignoreCase && UnicodePropertiesWithSpecificCase.has(t)) throw new Error(`Unicode property "${t}" can't be case-insensitive when other chars have specific case`);
        return `${n ? r3`\P` : r3`\p`}{${a ? `${a}=` : ""}${t}}`;
      }
      if ("word" === e) return n ? r3`\W` : r3`\w`;
      throw new Error(`Unexpected character set kind "${e}"`);
    },
    Flags: (e, n) => (n.appliedGlobalFlags.ignoreCase ? "i" : "") + (e.dotAll ? "s" : "") + (e.sticky ? "y" : ""),
    Group({
      atomic: e,
      body: n,
      flags: t,
      parent: a
    }, r, s) {
      const i = r.currentFlags;
      t && (r.currentFlags = getNewCurrentFlags(i, t));
      const o = n.map(s).join("|"),
        l = r.verbose || 1 !== n.length || "Quantifier" === a.type || e || r.useFlagMods && t ? `(?${getGroupPrefix(e, t, r.useFlagMods)}${o})` : o;
      return r.currentFlags = i, l;
    },
    LookaroundAssertion: ({
      body: e,
      kind: n,
      negate: t
    }, a, r) => `(?${`${"lookahead" === n ? "" : "<"}${t ? "!" : "="}`}${e.map(r).join("|")})`,
    Quantifier: (e, n, t) => t(e.body) + getQuantifierStr(e),
    Subroutine({
      isRecursive: e,
      ref: n
    }, t) {
      if (!e) throw new Error("Unexpected non-recursive subroutine in transformed AST");
      const a = t.recursionLimit;
      return 0 === n ? `(?R=${a})` : r3`\g<${n}&R=${a}>`;
    }
  },
  BaseEscapeChars = new Set(["$", "(", ")", "*", "+", ".", "?", "[", "\\", "]", "^", "{", "|", "}"]),
  CharClassEscapeChars = new Set(["-", "\\", "]", "^", "["]),
  CharClassEscapeCharsFlagV = new Set(["(", ")", "-", "/", "[", "\\", "]", "^", "{", "|", "}", "!", "#", "$", "%", "&", "*", "+", ",", ".", ":", ";", "<", "=", ">", "?", "@", "`", "~"]),
  CharCodeEscapeMap = new Map([[9, r3`\t`], [10, r3`\n`], [11, r3`\v`], [12, r3`\f`], [13, r3`\r`], [8232, r3`\u2028`], [8233, r3`\u2029`], [65279, r3`\uFEFF`]]),
  casedRe = /^\p{Cased}$/u;
function charHasCase(e) {
  return casedRe.test(e);
}
function getCasesOutsideCharClassRange(e, n) {
  const t = !!n?.firstOnly,
    a = e.min.value,
    r = e.max.value,
    s = [];
  if (a < 65 && (65535 === r || r >= 131071) || 65536 === a && r >= 131071) return s;
  for (let e = a; e <= r; e++) {
    const n = cp(e);
    if (!charHasCase(n)) continue;
    const i = getIgnoreCaseMatchChars(n).filter(e => {
      const n = e.codePointAt(0);
      return n < a || n > r;
    });
    if (i.length && (s.push(...i), t)) break;
  }
  return s;
}
function getCharEscape(e, {
  escDigit: n,
  inCharClass: t,
  useFlagV: a
}) {
  if (CharCodeEscapeMap.has(e)) return CharCodeEscapeMap.get(e);
  if (e < 32 || e > 126 && e < 160 || e > 262143 || n && isDigitCharCode(e)) return e > 255 ? `\\u{${e.toString(16).toUpperCase()}}` : `\\x${e.toString(16).toUpperCase().padStart(2, "0")}`;
  const r = t ? a ? CharClassEscapeCharsFlagV : CharClassEscapeChars : BaseEscapeChars,
    s = cp(e);
  return (r.has(s) ? "\\" : "") + s;
}
function getCodePointRangesFromChars(e) {
  const n = e.map(e => e.codePointAt(0)).sort((e, n) => e - n),
    t = [];
  let a = null;
  for (let e = 0; e < n.length; e++) n[e + 1] === n[e] + 1 ? a ??= n[e] : null === a ? t.push(n[e]) : (t.push([a, n[e]]), a = null);
  return t;
}
function getGroupPrefix(e, n, t) {
  if (e) return ">";
  let a = "";
  if (n && t) {
    const {
      enable: e,
      disable: t
    } = n;
    a = (e?.ignoreCase ? "i" : "") + (e?.dotAll ? "s" : "") + (t ? "-" : "") + (t?.ignoreCase ? "i" : "") + (t?.dotAll ? "s" : "");
  }
  return `${a}:`;
}
function getQuantifierStr({
  kind: e,
  max: n,
  min: t
}) {
  let a;
  return a = t || 1 !== n ? t || n !== 1 / 0 ? 1 === t && n === 1 / 0 ? "+" : t === n ? `{${t}}` : `{${t},${n === 1 / 0 ? "" : n}}` : "*" : "?", a + {
    greedy: "",
    lazy: "?",
    possessive: "+"
  }[e];
}
function isAnyGroup({
  type: e
}) {
  return "CapturingGroup" === e || "Group" === e || "LookaroundAssertion" === e;
}
function isDigitCharCode(e) {
  return e > 47 && e < 58;
}
function isLiteralHyphen({
  type: e,
  value: n
}) {
  return "Character" === e && 45 === n;
}
var EmulatedRegExp = class e extends RegExp {
  #e = new Map();
  #n = null;
  #t;
  #a = null;
  #r = null;
  rawOptions = {};
  get source() {
    return this.#t || "(?:)";
  }
  constructor(n, t, a) {
    const r = !!a?.lazyCompile;
    if (n instanceof RegExp) {
      if (a) throw new Error("Cannot provide options when copying a regexp");
      const r = n;
      super(r, t), this.#t = r.source, r instanceof e && (this.#e = r.#e, this.#a = r.#a, this.#r = r.#r, this.rawOptions = r.rawOptions);
    } else {
      const e = {
        hiddenCaptures: [],
        strategy: null,
        transfers: [],
        ...a
      };
      super(r ? "" : n, t), this.#t = n, this.#e = createCaptureMap(e.hiddenCaptures, e.transfers), this.#r = e.strategy, this.rawOptions = a ?? {};
    }
    r || (this.#n = this);
  }
  exec(n) {
    if (!this.#n) {
      const {
        lazyCompile: n,
        ...t
      } = this.rawOptions;
      this.#n = new e(this.#t, this.flags, t);
    }
    const t = this.global || this.sticky,
      a = this.lastIndex;
    if ("clip_search" === this.#r && t && a) {
      this.lastIndex = 0;
      const e = this.#s(n.slice(a));
      return e && (adjustMatchDetailsForOffset(e, a, n, this.hasIndices), this.lastIndex += a), e;
    }
    return this.#s(n);
  }
  #s(e) {
    this.#n.lastIndex = this.lastIndex;
    const n = super.exec.call(this.#n, e);
    if (this.lastIndex = this.#n.lastIndex, !n || !this.#e.size) return n;
    const t = [...n];
    let a;
    n.length = 1, this.hasIndices && (a = [...n.indices], n.indices.length = 1);
    const r = [0];
    for (let e = 1; e < t.length; e++) {
      const {
        hidden: s,
        transferTo: i
      } = this.#e.get(e) ?? {};
      if (s ? r.push(null) : (r.push(n.length), n.push(t[e]), this.hasIndices && n.indices.push(a[e])), i && void 0 !== t[e]) {
        const s = r[i];
        if (!s) throw new Error(`Invalid capture transfer to "${s}"`);
        if (n[s] = t[e], this.hasIndices && (n.indices[s] = a[e]), n.groups) {
          this.#a || (this.#a = createNameMap(this.source));
          const r = this.#a.get(i);
          r && (n.groups[r] = t[e], this.hasIndices && (n.indices.groups[r] = a[e]));
        }
      }
    }
    return n;
  }
};
function adjustMatchDetailsForOffset(e, n, t, a) {
  if (e.index += n, e.input = t, a) {
    const t = e.indices;
    for (let e = 0; e < t.length; e++) {
      const a = t[e];
      a && (t[e] = [a[0] + n, a[1] + n]);
    }
    const a = t.groups;
    a && Object.keys(a).forEach(e => {
      const t = a[e];
      t && (a[e] = [t[0] + n, t[1] + n]);
    });
  }
}
function createCaptureMap(e, n) {
  const t = new Map();
  for (const n of e) t.set(n, {
    hidden: !0
  });
  for (const [e, a] of n) for (const n of a) getOrInsert(t, n, {}).transferTo = e;
  return t;
}
function createNameMap(e) {
  const n = /(?<capture>\((?:\?<(?![=!])(?<name>[^>]+)>|(?!\?)))|\\?./gsu,
    t = new Map();
  let a,
    r = 0,
    s = 0;
  for (; a = n.exec(e);) {
    const {
      0: e,
      groups: {
        capture: n,
        name: i
      }
    } = a;
    "[" === e ? r++ : r ? "]" === e && r-- : n && (s++, i && t.set(s, i));
  }
  return t;
}
function toRegExp(e, n) {
  const t = toRegExpDetails(e, n);
  return t.options ? new EmulatedRegExp(t.pattern, t.flags, t.options) : new RegExp(t.pattern, t.flags);
}
function toRegExpDetails(e, n) {
  const t = getOptions(n),
    a = transform(J2(e, {
      flags: t.flags,
      normalizeUnknownPropertyNames: !0,
      rules: {
        captureGroup: t.rules.captureGroup,
        singleline: t.rules.singleline
      },
      skipBackrefValidation: t.rules.allowOrphanBackrefs,
      unicodePropertyMap: JsUnicodePropertyMap
    }), {
      accuracy: t.accuracy,
      asciiWordBoundaries: t.rules.asciiWordBoundaries,
      avoidSubclass: t.avoidSubclass,
      bestEffortTarget: t.target
    }),
    r = generate(a, t),
    s = recursion(r.pattern, {
      captureTransfers: r._captureTransfers,
      hiddenCaptures: r._hiddenCaptures,
      mode: "external"
    }),
    i = atomic(possessive(s.pattern).pattern, {
      captureTransfers: s.captureTransfers,
      hiddenCaptures: s.hiddenCaptures
    }),
    o = {
      pattern: i.pattern,
      flags: `${t.hasIndices ? "d" : ""}${t.global ? "g" : ""}${r.flags}${r.options.disable.v ? "u" : "v"}`
    };
  if (t.avoidSubclass) {
    if (t.lazyCompileLength !== 1 / 0) throw new Error("Lazy compilation requires subclass");
  } else {
    const e = i.hiddenCaptures.sort((e, n) => e - n),
      n = Array.from(i.captureTransfers),
      r = a._strategy,
      s = o.pattern.length >= t.lazyCompileLength;
    (e.length || n.length || r || s) && (o.options = {
      ...(e.length && {
        hiddenCaptures: e
      }),
      ...(n.length && {
        transfers: n
      }),
      ...(r && {
        strategy: r
      }),
      ...(s && {
        lazyCompile: s
      })
    });
  }
  return o;
}
function defaultJavaScriptRegexConstructor(e, n) {
  return toRegExp(e, {
    global: !0,
    hasIndices: !0,
    lazyCompileLength: 3e3,
    rules: {
      allowOrphanBackrefs: !0,
      asciiWordBoundaries: !0,
      captureGroup: !0,
      recursionLimit: 5,
      singleline: !0
    },
    ...n
  });
}
function createJavaScriptRegexEngine(e = {}) {
  const n = Object.assign({
    target: "auto",
    cache: new Map()
  }, e);
  return n.regexConstructor ||= e => defaultJavaScriptRegexConstructor(e, {
    target: n.target
  }), {
    createScanner: e => new JavaScriptScanner(e, n),
    createString: e => ({
      content: e
    })
  };
}
var SUPPORTED_LANGS = [typescript_default, javascript_default, tsx_default, jsx_default, python_default, rust_default, go_default, json_default, jsonc_default, yaml_default, markdown_default, shellscript_default, css_default, html_default, sql_default],
  LANG_ALIASES = {
    ts: "typescript",
    js: "javascript",
    py: "python",
    rs: "rust",
    md: "markdown",
    sh: "bash",
    shell: "bash",
    shellscript: "bash",
    zsh: "bash",
    yml: "yaml"
  },
  EXTENSION_TO_LANG = {
    ts: "typescript",
    mts: "typescript",
    cts: "typescript",
    tsx: "tsx",
    js: "javascript",
    mjs: "javascript",
    cjs: "javascript",
    jsx: "jsx",
    py: "python",
    pyi: "python",
    rs: "rust",
    go: "go",
    json: "json",
    jsonc: "jsonc",
    yml: "yaml",
    yaml: "yaml",
    md: "markdown",
    markdown: "markdown",
    sh: "bash",
    bash: "bash",
    zsh: "bash",
    css: "css",
    html: "html",
    htm: "html",
    sql: "sql"
  },
  CSS_VARIABLES_THEME = {
    name: "css-variables",
    type: "dark",
    fg: "var(--shiki-foreground)",
    bg: "var(--shiki-background)",
    settings: [{
      scope: ["meta.embedded", "meta.template.expression"],
      settings: {
        foreground: "var(--shiki-foreground)"
      }
    }, {
      scope: ["comment", "punctuation.definition.comment"],
      settings: {
        foreground: "var(--shiki-token-comment)",
        fontStyle: "italic"
      }
    }, {
      scope: ["string", "string.quoted", "string.template", "string.other.link"],
      settings: {
        foreground: "var(--shiki-token-string)"
      }
    }, {
      scope: ["string.regexp"],
      settings: {
        foreground: "var(--shiki-token-string-expression)"
      }
    }, {
      scope: ["constant.numeric"],
      settings: {
        foreground: "var(--shiki-token-constant)"
      }
    }, {
      scope: ["constant.language"],
      settings: {
        foreground: "var(--shiki-token-keyword)"
      }
    }, {
      scope: ["constant.character", "constant.character.escape"],
      settings: {
        foreground: "var(--shiki-token-string-expression)"
      }
    }, {
      scope: ["constant.other"],
      settings: {
        foreground: "var(--shiki-token-constant)"
      }
    }, {
      scope: ["variable"],
      settings: {
        foreground: "var(--shiki-token-variable)"
      }
    }, {
      scope: ["variable.language"],
      settings: {
        foreground: "var(--shiki-token-language-variable)"
      }
    }, {
      scope: ["variable.parameter"],
      settings: {
        foreground: "var(--shiki-token-parameter)"
      }
    }, {
      scope: ["variable.other.constant"],
      settings: {
        foreground: "var(--shiki-token-constant-variable)"
      }
    }, {
      scope: ["variable.other.property", "support.variable.property"],
      settings: {
        foreground: "var(--shiki-token-property)"
      }
    }, {
      scope: ["keyword", "keyword.control", "keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical", "keyword.operator.delete", "storage", "storage.type", "storage.modifier"],
      settings: {
        foreground: "var(--shiki-token-keyword)"
      }
    }, {
      scope: ["entity.name.function", "support.function"],
      settings: {
        foreground: "var(--shiki-token-function)"
      }
    }, {
      scope: ["entity.name.type", "support.type", "entity.name.type.class"],
      settings: {
        foreground: "var(--shiki-token-type)"
      }
    }, {
      scope: ["entity.name.class", "support.class"],
      settings: {
        foreground: "var(--shiki-token-class)"
      }
    }, {
      scope: ["entity.name.tag", "support.class.component", "punctuation.definition.tag"],
      settings: {
        foreground: "var(--shiki-token-tag)"
      }
    }, {
      scope: ["entity.other.attribute-name"],
      settings: {
        foreground: "var(--shiki-token-attribute)"
      }
    }, {
      scope: ["entity.name.section"],
      settings: {
        foreground: "var(--shiki-token-keyword)"
      }
    }, {
      scope: ["entity.name.namespace", "entity.name.module", "entity.name.scope-resolution"],
      settings: {
        foreground: "var(--shiki-token-type)"
      }
    }, {
      scope: ["entity.other.inherited-class"],
      settings: {
        foreground: "var(--shiki-token-class)"
      }
    }, {
      scope: ["support.type.property-name", "meta.object-literal.key"],
      settings: {
        foreground: "var(--shiki-token-property)"
      }
    }, {
      scope: ["support.constant"],
      settings: {
        foreground: "var(--shiki-token-constant)"
      }
    }, {
      scope: ["support.variable"],
      settings: {
        foreground: "var(--shiki-token-variable)"
      }
    }, {
      scope: ["punctuation", "meta.brace", "meta.delimiter", "keyword.operator", "keyword.operator.assignment"],
      settings: {
        foreground: "var(--shiki-token-punctuation)"
      }
    }, {
      scope: ["punctuation.definition.template-expression.begin", "punctuation.definition.template-expression.end", "punctuation.section.embedded"],
      settings: {
        foreground: "var(--shiki-token-keyword)"
      }
    }, {
      scope: ["markup.heading"],
      settings: {
        foreground: "var(--shiki-token-keyword)",
        fontStyle: "bold"
      }
    }, {
      scope: ["markup.bold"],
      settings: {
        fontStyle: "bold"
      }
    }, {
      scope: ["markup.italic"],
      settings: {
        fontStyle: "italic"
      }
    }, {
      scope: ["markup.inline.raw"],
      settings: {
        foreground: "var(--shiki-token-string)"
      }
    }, {
      scope: ["markup.underline.link"],
      settings: {
        foreground: "var(--shiki-token-link)"
      }
    }, {
      scope: ["markup.inserted"],
      settings: {
        foreground: "var(--shiki-token-constant)"
      }
    }, {
      scope: ["markup.deleted"],
      settings: {
        foreground: "var(--shiki-token-string)"
      }
    }, {
      scope: ["markup.changed"],
      settings: {
        foreground: "var(--shiki-token-keyword)"
      }
    }, {
      scope: ["markup.quote"],
      settings: {
        foreground: "var(--shiki-token-comment)"
      }
    }]
  },
  langGrammarMap = new Map();
for (const e of SUPPORTED_LANGS) for (const n of e) if (langGrammarMap.set(n.name, e), n.aliases) for (const t of n.aliases) langGrammarMap.set(t, e);
var highlighter = null;
function getHighlighter() {
  return highlighter || (highlighter = createHighlighterCoreSync({
    themes: [CSS_VARIABLES_THEME],
    langs: [],
    engine: createJavaScriptRegexEngine()
  })), highlighter;
}
function resolveLang(e) {
  const n = e.toLowerCase().trim();
  return LANG_ALIASES[n] ?? n;
}
function ensureLangLoaded(e, n) {
  const t = resolveLang(n);
  if (e.getLoadedLanguages().includes(t)) return;
  const a = langGrammarMap.get(t);
  a && e.loadLanguageSync(a);
}
function getEffectiveLang(e, n) {
  const t = resolveLang(n);
  return e.getLoadedLanguages().includes(t) ? t : "text";
}
function makeFallbackTokens(e) {
  return e.split(/\r\n|\r|\n/).map(e => [{
    content: e,
    col: 0
  }]);
}
function tokenizeStructuredSync(e, n) {
  const t = getHighlighter();
  ensureLangLoaded(t, n);
  const a = getEffectiveLang(t, n);
  try {
    return t.codeToTokens(e, {
      lang: a,
      theme: "css-variables"
    }).tokens.map(e => {
      let n = 0;
      return e.map(e => {
        const t = {
          content: e.content,
          color: e.color,
          fontStyle: e.fontStyle,
          col: n
        };
        return n += e.content.length, t;
      });
    });
  } catch {
    return makeFallbackTokens(e);
  }
}
function inferLanguageFromPath(e) {
  const n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")),
    t = n >= 0 ? e.slice(n + 1) : e,
    a = t.lastIndexOf(".");
  if (a <= 0) return;
  const r = t.slice(a + 1).toLowerCase();
  return EXTENSION_TO_LANG[r];
}
var canvasShikiPaletteDark = {
    foreground: "#F0F0F0",
    comment: "#F0F0F099",
    string: "#E39AA8",
    stringExpression: "#E39AA8",
    keyword: "#7BB3DC",
    function: "#E8A66B",
    type: "#E8C168",
    class: "#E8C168",
    constant: "#E8C168",
    variable: "#F0F0F0",
    parameter: "#F0F0F0",
    property: "#F0F0F0",
    punctuation: "#F0F0F0BD",
    tag: "#7BB3DC",
    attribute: "#F0F0F0",
    link: "#7BAFE9"
  },
  canvasShikiPaletteLight = {
    foreground: "#141414",
    comment: "#14141499",
    string: "#A3305C",
    stringExpression: "#A3305C",
    keyword: "#1F5C9E",
    function: "#A85A16",
    type: "#8A6100",
    class: "#8A6100",
    constant: "#8A6100",
    variable: "#141414",
    parameter: "#141414",
    property: "#141414",
    punctuation: "#141414BD",
    tag: "#1F5C9E",
    attribute: "#141414",
    link: "#2778C1"
  };
function applyCanvasShikiVars(e, n, t) {
  const a = e.style;
  a.setProperty("--shiki-foreground", n.foreground), a.setProperty("--shiki-background", t), a.setProperty("--shiki-token-comment", n.comment), a.setProperty("--shiki-token-string", n.string), a.setProperty("--shiki-token-string-expression", n.stringExpression), a.setProperty("--shiki-token-keyword", n.keyword), a.setProperty("--shiki-token-function", n.function), a.setProperty("--shiki-token-type", n.type), a.setProperty("--shiki-token-class", n.class), a.setProperty("--shiki-token-constant", n.constant), a.setProperty("--shiki-token-constant-variable", n.constant), a.setProperty("--shiki-token-variable", n.variable), a.setProperty("--shiki-token-language-variable", n.keyword), a.setProperty("--shiki-token-parameter", n.parameter), a.setProperty("--shiki-token-property", n.property), a.setProperty("--shiki-token-punctuation", n.punctuation), a.setProperty("--shiki-token-tag", n.tag), a.setProperty("--shiki-token-attribute", n.attribute), a.setProperty("--shiki-token-link", n.link);
}
function getFontStyle(e) {
  if (!e) return {};
  const n = {};
  1 & e && (n.fontStyle = "italic"), 2 & e && (n.fontWeight = "bold");
  const t = [];
  return 4 & e && t.push("underline"), 8 & e && t.push("line-through"), t.length > 0 && (n.textDecoration = t.join(" ")), n;
}
var DIFF_GREEN = "#3FA266",
  DIFF_RED = "#FC6B83",
  MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  DIFF_FONT_SIZE = "12px",
  DIFF_GUTTER_FONT_SIZE = "11px",
  DIFF_LINE_HEIGHT = "20px";
function DiffStats({
  additions: e = 0,
  deletions: n = 0,
  style: t
}) {
  if (e <= 0 && n <= 0) return null;
  const a = {
    display: "inline-flex",
    alignItems: "center",
    gap: `${canvasSpacing[.5]}px`,
    flexShrink: 0,
    fontVariantNumeric: "tabular-nums",
    fontSize: canvasTypography.small.fontSize,
    lineHeight: canvasTypography.small.lineHeight
  };
  return (0, import_jsx_runtime5.jsxs)("span", {
    style: mergeStyle(a, t),
    children: [e > 0 ? (0, import_jsx_runtime5.jsxs)("span", {
      style: {
        color: DIFF_GREEN
      },
      children: ["+", e]
    }) : null, n > 0 ? (0, import_jsx_runtime5.jsxs)("span", {
      style: {
        color: DIFF_RED
      },
      children: ["-", n]
    }) : null]
  });
}
function DiffView({
  lines: e = [],
  path: n,
  language: t,
  showLineNumbers: a = !0,
  coloredLineNumbers: r = !0,
  showAccentStrip: s = !0,
  style: i
}) {
  const {
      tokens: o
    } = useHostTheme(),
    l = t ?? (void 0 !== n ? inferLanguageFromPath(n) : void 0),
    c = {
      boxSizing: "border-box",
      fontFamily: MONO_FONT,
      fontSize: DIFF_FONT_SIZE,
      lineHeight: DIFF_LINE_HEIGHT,
      background: o.bg.editor,
      overflow: "auto",
      tabSize: 4
    };
  return (0, import_jsx_runtime5.jsx)("div", {
    style: mergeStyle(c, i),
    children: (0, import_jsx_runtime5.jsx)("div", {
      style: {
        minWidth: "100%",
        width: "max-content",
        paddingBlock: "2px"
      },
      children: e.map((e, n) => (0, import_jsx_runtime5.jsx)(DiffViewLine, {
        line: e,
        language: l,
        showLineNumbers: a,
        coloredLineNumbers: r,
        showAccentStrip: s
      }, n))
    })
  });
}
function tokenizeDiffLine(e, n) {
  return tokenizeStructuredSync(e, n)[0] ?? [{
    content: e,
    col: 0
  }];
}
function DiffViewLine({
  line: e,
  language: n,
  showLineNumbers: t,
  coloredLineNumbers: a,
  showAccentStrip: r
}) {
  const {
      tokens: s
    } = useHostTheme(),
    i = {
      added: s.diff.insertedLine,
      removed: s.diff.removedLine,
      unchanged: "transparent"
    },
    o = {
      added: s.diff.stripAdded,
      removed: s.diff.stripRemoved,
      unchanged: void 0
    },
    l = {
      added: DIFF_GREEN,
      removed: DIFF_RED,
      unchanged: s.text.tertiary
    },
    c = {
      display: "flex",
      minWidth: "100%",
      minHeight: DIFF_LINE_HEIGHT,
      background: i[e.type]
    },
    u = {
      width: "3px",
      flexShrink: 0,
      background: o[e.type] ?? "transparent"
    },
    p = {
      boxSizing: "content-box",
      minWidth: "4ch",
      textAlign: "right",
      paddingLeft: "4px",
      paddingRight: "4px",
      color: a ? l[e.type] : s.text.tertiary,
      fontVariantNumeric: "tabular-nums",
      fontSize: DIFF_GUTTER_FONT_SIZE
    },
    d = {
      flex: 1,
      paddingLeft: "8px",
      whiteSpace: "pre",
      overflow: "visible",
      color: s.text.primary
    },
    m = void 0 !== n && e.content.length > 0 ? tokenizeDiffLine(e.content, n) : null;
  return (0, import_jsx_runtime5.jsxs)("div", {
    style: c,
    children: [r ? (0, import_jsx_runtime5.jsx)("div", {
      style: u
    }) : null, t ? (0, import_jsx_runtime5.jsx)("div", {
      style: {
        display: "flex",
        flexShrink: 0,
        userSelect: "none",
        paddingRight: "4px"
      },
      children: (0, import_jsx_runtime5.jsx)("span", {
        style: p,
        children: null != e.lineNumber ? e.lineNumber : ""
      })
    }) : null, (0, import_jsx_runtime5.jsx)("div", {
      style: d,
      children: null != m ? m.map(e => (0, import_jsx_runtime5.jsx)("span", {
        style: {
          color: e.color,
          ...getFontStyle(e.fontStyle)
        },
        children: e.content
      }, e.col)) : e.content
    })]
  });
}
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1),
  import_react6 = __toESM(require_react(), 1);
function TextInput({
  value: e,
  onChange: n,
  placeholder: t,
  disabled: a = !1,
  type: r = "text",
  style: s
}) {
  const {
      tokens: i,
      radius: o,
      typography: l
    } = useHostTheme(),
    c = {
      boxSizing: "border-box",
      width: "100%",
      height: "28px",
      padding: `${canvasSpacing[1]}px ${canvasSpacing[2]}px`,
      border: `1px solid ${i.stroke.secondary}`,
      borderRadius: `${o.md}px`,
      background: i.fill.tertiary,
      color: i.text.primary,
      fontSize: "13px",
      lineHeight: "18px",
      letterSpacing: "0.13px",
      fontFamily: l.fontFamily,
      outline: "none",
      opacity: a ? .5 : 1,
      cursor: a ? "not-allowed" : "text"
    };
  return (0, import_jsx_runtime6.jsx)("input", {
    type: r,
    value: e,
    onChange: n ? e => n(e.target.value) : void 0,
    placeholder: t,
    disabled: a,
    style: mergeStyle(c, s)
  });
}
function TextArea({
  value: e,
  onChange: n,
  placeholder: t,
  disabled: a = !1,
  rows: r = 3,
  style: s
}) {
  const {
      tokens: i,
      radius: o,
      typography: l
    } = useHostTheme(),
    c = (0, import_react6.useRef)(null),
    u = (0, import_react6.useCallback)(() => {
      const e = c.current;
      e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
    }, []);
  (0, import_react6.useLayoutEffect)(() => {
    u();
  }, [u]);
  const p = {
    boxSizing: "border-box",
    width: "100%",
    minHeight: "28px",
    padding: `${canvasSpacing[1]}px ${canvasSpacing[2]}px`,
    border: `1px solid ${i.stroke.secondary}`,
    borderRadius: `${o.md}px`,
    background: i.fill.tertiary,
    color: i.text.primary,
    fontSize: "13px",
    lineHeight: "18px",
    letterSpacing: "0.13px",
    fontFamily: l.fontFamily,
    outline: "none",
    resize: "none",
    overflow: "hidden",
    opacity: a ? .5 : 1,
    cursor: a ? "not-allowed" : "text"
  };
  return (0, import_jsx_runtime6.jsx)("textarea", {
    ref: c,
    value: e,
    onChange: n ? e => n(e.target.value) : void 0,
    onInput: u,
    placeholder: t,
    disabled: a,
    rows: r,
    style: mergeStyle(p, s)
  });
}
function Checkbox({
  checked: e = !1,
  onChange: n,
  disabled: t = !1,
  label: a,
  style: r
}) {
  const {
      tokens: s,
      radius: i
    } = useHostTheme(),
    o = {
      boxSizing: "border-box",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "14px",
      height: "14px",
      borderRadius: `${i.sm}px`,
      border: `1px solid ${e ? s.accent.control : s.stroke.primary}`,
      background: e ? s.accent.control : s.fill.tertiary,
      flexShrink: 0,
      cursor: t ? "not-allowed" : "pointer",
      opacity: t ? .5 : 1,
      transition: "background 120ms ease, border-color 120ms ease"
    },
    l = {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      gap: `${canvasSpacing[2]}px`,
      cursor: t ? "not-allowed" : "pointer",
      userSelect: "none",
      fontSize: "13px",
      lineHeight: "18px",
      color: s.text.primary
    },
    c = e ? (0, import_jsx_runtime6.jsx)("svg", {
      width: 10,
      height: 10,
      viewBox: "0 0 10 10",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
      style: {
        display: "block"
      },
      children: (0, import_jsx_runtime6.jsx)("path", {
        d: "M2 5.2 4.2 7.5 8 3",
        stroke: s.text.onAccent,
        strokeWidth: 1.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    }) : null,
    u = (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, {
      children: [(0, import_jsx_runtime6.jsx)("span", {
        style: o,
        children: c
      }), null != a ? (0, import_jsx_runtime6.jsx)("span", {
        children: a
      }) : null]
    });
  return (0, import_jsx_runtime6.jsxs)("label", {
    style: mergeStyle(l, r),
    children: [(0, import_jsx_runtime6.jsx)("input", {
      type: "checkbox",
      checked: e,
      disabled: t,
      onChange: e => n?.(e.target.checked),
      style: {
        position: "absolute",
        width: "1px",
        height: "1px",
        margin: 0,
        opacity: 0,
        pointerEvents: "none"
      }
    }), u]
  });
}
var toggleSizes = {
  sm: {
    track: 16,
    width: 26,
    knobOffset: 2
  },
  md: {
    track: 20,
    width: 32,
    knobOffset: 3
  }
};
function Toggle({
  checked: e = !1,
  onChange: n,
  disabled: t = !1,
  size: a = "sm",
  style: r
}) {
  const {
      tokens: s,
      radius: i,
      typography: o
    } = useHostTheme(),
    l = toggleSizes[a],
    c = l.track - 2 * l.knobOffset,
    u = l.width - l.track,
    p = {
      boxSizing: "border-box",
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      width: `${l.width}px`,
      height: `${l.track}px`,
      borderRadius: `${i.full}px`,
      background: e ? s.accent.control : s.fill.secondary,
      border: "none",
      padding: 0,
      cursor: t ? "not-allowed" : "pointer",
      opacity: t ? .5 : 1,
      transition: "background 150ms ease",
      flexShrink: 0,
      fontFamily: o.fontFamily
    },
    d = {
      position: "absolute",
      width: `${c}px`,
      height: `${c}px`,
      borderRadius: `${i.full}px`,
      background: "white",
      left: `${l.knobOffset}px`,
      transform: e ? `translateX(${u}px)` : "translateX(0)",
      transition: "transform 150ms ease"
    };
  return (0, import_jsx_runtime6.jsx)("button", {
    type: "button",
    role: "switch",
    "aria-checked": e,
    disabled: t,
    onClick: t ? void 0 : () => n?.(!e),
    style: mergeStyle(p, r),
    children: (0, import_jsx_runtime6.jsx)("span", {
      style: d,
      "aria-hidden": "true"
    })
  });
}