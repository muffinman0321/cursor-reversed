var F2r,
  r7i = Te({
    "code-block-tokenization.ts"() {
      "use strict";

      F2r = 120, i(D2r, "defaultCodeTokenizationProps");
    }
  }),
  pDt,
  O2r = Te({
    "css-variables-theme.ts"() {
      "use strict";

      pDt = {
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
          scope: ["markup.strikethrough"],
          settings: {
            fontStyle: "strikethrough"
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
      };
    }
  });
function xMe(r) {
  const e = r.toLowerCase().trim();
  return G2r[e] ?? e;
}
function z2r(r, e) {
  const a = xMe(e);
  return r.getLoadedLanguages().includes(a);
}
function mDt(r, e) {
  const a = xMe(e);
  return z2r(r, a) ? a : "text";
}
function fDt(r) {
  const e = W2r[r];
  return e === void 0 ? CMe : Math.min(e, CMe);
}
function B2r(r) {
  let e = 0,
    a = 0;
  for (let s = 0; s < r.length; s++) {
    const l = r.charCodeAt(s);
    (l === 10 || l === 13) && (s - a > e && (e = s - a), a = s + 1);
  }
  return r.length - a > e && (e = r.length - a), e;
}
function hDt(r) {
  let e = 0;
  return r.map(a => {
    const s = {
      content: a.content,
      color: a.color,
      fontStyle: a.fontStyle,
      col: e
    };
    return e += a.content.length, s;
  });
}
function gDt(r) {
  return r.split(/\r?\n/).map(e => [{
    content: e,
    col: 0
  }]);
}
function q2r(r, e, a) {
  if (e.length > SMe || B2r(e) > CMe) return xP(e);
  const s = mDt(r, a);
  try {
    return r.codeToTokens(e, {
      lang: s,
      theme: "css-variables",
      tokenizeMaxLineLength: fDt(s)
    }).tokens.map(hDt);
  } catch {
    return xP(e);
  }
}
function U2r(r, e, a, s) {
  if (e.length > SMe) return {
    tokens: gDt(e),
    grammarState: void 0
  };
  const l = mDt(r, a),
    u = fDt(l);
  try {
    const p = r.codeToTokens(e, {
      lang: l,
      theme: "css-variables",
      grammarState: s,
      tokenizeMaxLineLength: u
    });
    return {
      tokens: p.tokens.map(hDt),
      grammarState: p.grammarState
    };
  } catch {
    return {
      tokens: gDt(e),
      grammarState: void 0
    };
  }
}
var G2r,
  CMe,
  SMe,
  W2r,
  bDt = Te({
    "shiki-core.ts"() {
      "use strict";

      VB(), O2r(), G2r = {
        ts: "typescript",
        cts: "typescript",
        mts: "typescript",
        js: "javascript",
        cjs: "javascript",
        mjs: "javascript",
        py: "python",
        starlark: "python",
        rs: "rust",
        md: "markdown",
        bash: "shellscript",
        sh: "shellscript",
        shell: "shellscript",
        zsh: "shellscript",
        yml: "yaml",
        "c++": "cpp",
        "c#": "csharp",
        cs: "csharp",
        "f#": "fsharp",
        fs: "fsharp",
        kt: "kotlin",
        kts: "kotlin",
        rb: "ruby",
        docker: "dockerfile",
        ex: "elixir",
        exs: "elixir",
        erl: "erlang",
        hs: "haskell",
        ml: "ocaml",
        clj: "clojure",
        "common-lisp": "lisp",
        tf: "terraform",
        tfvars: "terraform",
        protobuf: "proto",
        regex: "regexp",
        gql: "graphql",
        properties: "ini",
        jl: "julia",
        objc: "objective-c",
        make: "makefile",
        tex: "latex",
        ps: "powershell",
        ps1: "powershell",
        pwsh: "powershell"
      }, i(xMe, "resolveLang"), i(z2r, "isLangSupported"), i(mDt, "getEffectiveLang"), CMe = 2e4, SMe = 2e5, W2r = {
        javascript: 2500,
        jsx: 2500,
        tsx: 2500,
        java: 7500,
        cpp: 7500,
        csharp: 2500
      }, i(fDt, "getTokenizationMaxLineLength"), i(B2r, "maxLineLength"), i(hDt, "mapThemedLineToCodeTokens"), i(gDt, "splitPlainLineTokens"), i(q2r, "tokenizeStructured"), i(U2r, "tokenizeStructuredWithState");
    }
  }),
  H2r = {};
Qr(H2r, {
  default: () => Z2r
});