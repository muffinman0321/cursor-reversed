function P$(t) {
    let e = t.regex,
      n = /([2-9]|[1-2]\d|[3][0-5])\^\^/,
      r = /(\w*\.\w+|\w+\.\w*|\w+)/,
      i = /(\d*\.\d+|\d+\.\d*|\d+)/,
      o = e.either(e.concat(n, r), i),
      a = /``[+-]?(\d*\.\d+|\d+\.\d*|\d+)/,
      s = /`([+-]?(\d*\.\d+|\d+\.\d*|\d+))?/,
      c = e.either(a, s),
      l = /\*\^[+-]?\d+/,
      _ = {
        className: "number",
        relevance: 0,
        begin: e.concat(o, e.optional(c), e.optional(l))
      },
      u = /[a-zA-Z$][a-zA-Z0-9$]*/,
      p = new Set(M$),
      g = {
        variants: [{
          className: "builtin-symbol",
          begin: u,
          "on:begin": (P, F) => {
            p.has(P[0]) || F.ignoreMatch();
          }
        }, {
          className: "symbol",
          relevance: 0,
          begin: u
        }]
      },
      S = {
        className: "named-character",
        begin: /\\\[[$a-zA-Z][$a-zA-Z0-9]+\]/
      },
      T = {
        className: "operator",
        relevance: 0,
        begin: /[+\-*/,;.:@~=><&|_`'^?!%]+/
      },
      N = {
        className: "pattern",
        relevance: 0,
        begin: /([a-zA-Z$][a-zA-Z0-9$]*)?_+([a-zA-Z$][a-zA-Z0-9$]*)?/
      },
      v = {
        className: "slot",
        relevance: 0,
        begin: /#[a-zA-Z$][a-zA-Z0-9$]*|#+[0-9]?/
      },
      y = {
        className: "brace",
        relevance: 0,
        begin: /[[\](){}]/
      },
      A = {
        className: "message-name",
        relevance: 0,
        begin: e.concat("::", u)
      };
    return {
      name: "Mathematica",
      aliases: ["mma", "wl"],
      classNameAliases: {
        brace: "punctuation",
        pattern: "type",
        slot: "type",
        symbol: "variable",
        "named-character": "variable",
        "builtin-symbol": "built_in",
        "message-name": "string"
      },
      contains: [t.COMMENT(/\(\*/, /\*\)/, {
        contains: ["self"]
      }), N, v, A, g, S, t.QUOTE_STRING_MODE, _, T, y]
    };
  }
  wA.exports = P$;