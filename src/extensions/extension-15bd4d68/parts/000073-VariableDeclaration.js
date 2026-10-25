var wN = f((NZ, DN) => {
  function hV(t) {
    let e = t.regex,
      n = "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",
      r = e.either(/\b([A-Z]+[a-z0-9]+)+/, /\b([A-Z]+[a-z0-9]+)+[A-Z]+/),
      i = e.concat(r, /(::\w+)*/),
      a = {
        "variable.constant": ["__FILE__", "__LINE__", "__ENCODING__"],
        "variable.language": ["self", "super"],
        keyword: ["alias", "and", "begin", "BEGIN", "break", "case", "class", "defined", "do", "else", "elsif", "end", "END", "ensure", "for", "if", "in", "module", "next", "not", "or", "redo", "require", "rescue", "retry", "return", "then", "undef", "unless", "until", "when", "while", "yield", ...["include", "extend", "prepend", "public", "private", "protected", "raise", "throw"]],
        built_in: ["proc", "lambda", "attr_accessor", "attr_reader", "attr_writer", "define_method", "private_constant", "module_function"],
        literal: ["true", "false", "nil"]
      },
      s = {
        className: "doctag",
        begin: "@[A-Za-z]+"
      },
      c = {
        begin: "#<",
        end: ">"
      },
      l = [t.COMMENT("#", "$", {
        contains: [s]
      }), t.COMMENT("^=begin", "^=end", {
        contains: [s],
        relevance: 10
      }), t.COMMENT("^__END__", t.MATCH_NOTHING_RE)],
      d = {
        className: "subst",
        begin: /#\{/,
        end: /\}/,
        keywords: a
      },
      _ = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE, d],
        variants: [{
          begin: /'/,
          end: /'/
        }, {
          begin: /"/,
          end: /"/
        }, {
          begin: /`/,
          end: /`/
        }, {
          begin: /%[qQwWx]?\(/,
          end: /\)/
        }, {
          begin: /%[qQwWx]?\[/,
          end: /\]/
        }, {
          begin: /%[qQwWx]?\{/,
          end: /\}/
        }, {
          begin: /%[qQwWx]?</,
          end: />/
        }, {
          begin: /%[qQwWx]?\//,
          end: /\//
        }, {
          begin: /%[qQwWx]?%/,
          end: /%/
        }, {
          begin: /%[qQwWx]?-/,
          end: /-/
        }, {
          begin: /%[qQwWx]?\|/,
          end: /\|/
        }, {
          begin: /\B\?(\\\d{1,3})/
        }, {
          begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/
        }, {
          begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/
        }, {
          begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/
        }, {
          begin: /\B\?\\(c|C-)[\x20-\x7e]/
        }, {
          begin: /\B\?\\?\S/
        }, {
          begin: e.concat(/<<[-~]?'?/, e.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/)),
          contains: [t.END_SAME_AS_BEGIN({
            begin: /(\w+)/,
            end: /(\w+)/,
            contains: [t.BACKSLASH_ESCAPE, d]
          })]
        }]
      },
      u = "[1-9](_?[0-9])*|0",
      p = "[0-9](_?[0-9])*",
      g = {
        className: "number",
        relevance: 0,
        variants: [{
          begin: `\\b(${u})(\\.(${p}))?([eE][+-]?(${p})|r)?i?\\b`
        }, {
          begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b"
        }, {
          begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b"
        }, {
          begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b"
        }, {
          begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b"
        }, {
          begin: "\\b0(_?[0-7])+r?i?\\b"
        }]
      },
      S = {
        variants: [{
          match: /\(\)/
        }, {
          className: "params",
          begin: /\(/,
          end: /(?=\))/,
          excludeBegin: !0,
          endsParent: !0,
          keywords: a
        }]
      },
      F = [_, {
        variants: [{
          match: [/class\s+/, i, /\s+<\s+/, i]
        }, {
          match: [/\b(class|module)\s+/, i]
        }],
        scope: {
          2: "title.class",
          4: "title.class.inherited"
        },
        keywords: a
      }, {
        match: [/(include|extend)\s+/, i],
        scope: {
          2: "title.class"
        },
        keywords: a
      }, {
        relevance: 0,
        match: [i, /\.new[. (]/],
        scope: {
          1: "title.class"
        }
      }, {
        relevance: 0,
        match: /\b[A-Z][A-Z_0-9]+\b/,
        className: "variable.constant"
      }, {
        relevance: 0,
        match: r,
        scope: "title.class"
      }, {
        match: [/def/, /\s+/, n],
        scope: {
          1: "keyword",
          3: "title.function"
        },
        contains: [S]
      }, {
        begin: t.IDENT_RE + "::"
      }, {
        className: "symbol",
        begin: t.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
        relevance: 0
      }, {
        className: "symbol",
        begin: ":(?!\\s)",
        contains: [_, {
          begin: n
        }],
        relevance: 0
      }, g, {
        className: "variable",
        begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"
      }, {
        className: "params",
        begin: /\|/,
        end: /\|/,
        excludeBegin: !0,
        excludeEnd: !0,
        relevance: 0,
        keywords: a
      }, {
        begin: "(" + t.RE_STARTERS_RE + "|unless)\\s*",
        keywords: "unless",
        contains: [{
          className: "regexp",
          contains: [t.BACKSLASH_ESCAPE, d],
          illegal: /\n/,
          variants: [{
            begin: "/",
            end: "/[a-z]*"
          }, {
            begin: /%r\{/,
            end: /\}[a-z]*/
          }, {
            begin: "%r\\(",
            end: "\\)[a-z]*"
          }, {
            begin: "%r!",
            end: "![a-z]*"
          }, {
            begin: "%r\\[",
            end: "\\][a-z]*"
          }]
        }].concat(c, l),
        relevance: 0
      }].concat(c, l);
    d.contains = F, S.contains = F;
    let W = [{
      begin: /^\s*=>/,
      starts: {
        end: "$",
        contains: F
      }
    }, {
      className: "meta.prompt",
      begin: "^(" + "[>?]>" + "|" + "[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]" + "|" + "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>" + ")(?=[ ])",
      starts: {
        end: "$",
        keywords: a,
        contains: F
      }
    }];
    return l.unshift(c), {
      name: "Ruby",
      aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
      keywords: a,
      illegal: /\/\*/,
      contains: [t.SHEBANG({
        binary: "ruby"
      })].concat(W).concat(l).concat(F)
    };
  }
  DN.exports = hV;
});
var MN = f((IZ, xN) => {
  function TV(t) {
    return {
      name: "ERB",
      subLanguage: "xml",
      contains: [t.COMMENT("<%#", "%>"), {
        begin: "<%[%=-]?",
        end: "[%-]?%>",
        subLanguage: "ruby",
        excludeBegin: !0,
        excludeEnd: !0
      }]
    };
  }
  xN.exports = TV;
});
var LN = f((AZ, PN) => {
  function bV(t) {
    let e = t.regex;
    return {
      name: "Erlang REPL",
      keywords: {
        built_in: "spawn spawn_link self",
        keyword: "after and andalso|10 band begin bnot bor bsl bsr bxor case catch cond div end fun if let not of or orelse|10 query receive rem try when xor"
      },
      contains: [{
        className: "meta.prompt",
        begin: "^[0-9]+> ",
        relevance: 10
      }, t.COMMENT("%", "$"), {
        className: "number",
        begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
        relevance: 0
      }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, {
        begin: e.concat(/\?(::)?/, /([A-Z]\w*)/, /((::)[A-Z]\w*)*/)
      }, {
        begin: "->"
      }, {
        begin: "ok"
      }, {
        begin: "!"
      }, {
        begin: "(\\b[a-z'][a-zA-Z0-9_']*:[a-z'][a-zA-Z0-9_']*)|(\\b[a-z'][a-zA-Z0-9_']*)",
        relevance: 0
      }, {
        begin: "[A-Z][a-zA-Z0-9_']*",
        relevance: 0
      }]
    };
  }
  PN.exports = bV;
});
var FN = f((DZ, kN) => {
  function CV(t) {
    let e = "[a-z'][a-zA-Z0-9_']*",
      n = "(" + e + ":" + e + "|" + e + ")",
      r = {
        keyword: "after and andalso|10 band begin bnot bor bsl bzr bxor case catch cond div end fun if let not of orelse|10 query receive rem try when xor",
        literal: "false true"
      },
      i = t.COMMENT("%", "$"),
      o = {
        className: "number",
        begin: "\\b(\\d+(_\\d+)*#[a-fA-F0-9]+(_[a-fA-F0-9]+)*|\\d+(_\\d+)*(\\.\\d+(_\\d+)*)?([eE][-+]?\\d+)?)",
        relevance: 0
      },
      a = {
        begin: "fun\\s+" + e + "/\\d+"
      },
      s = {
        begin: n + "\\(",
        end: "\\)",
        returnBegin: !0,
        relevance: 0,
        contains: [{
          begin: n,
          relevance: 0
        }, {
          begin: "\\(",
          end: "\\)",
          endsWithParent: !0,
          returnEnd: !0,
          relevance: 0
        }]
      },
      c = {
        begin: /\{/,
        end: /\}/,
        relevance: 0
      },
      l = {
        begin: "\\b_([A-Z][A-Za-z0-9_]*)?",
        relevance: 0
      },
      d = {
        begin: "[A-Z][a-zA-Z0-9_]*",
        relevance: 0
      },
      _ = {
        begin: "#" + t.UNDERSCORE_IDENT_RE,
        relevance: 0,
        returnBegin: !0,
        contains: [{
          begin: "#" + t.UNDERSCORE_IDENT_RE,
          relevance: 0
        }, {
          begin: /\{/,
          end: /\}/,
          relevance: 0
        }]
      },
      u = {
        beginKeywords: "fun receive if try case",
        end: "end",
        keywords: r
      };
    u.contains = [i, a, t.inherit(t.APOS_STRING_MODE, {
      className: ""
    }), u, s, t.QUOTE_STRING_MODE, o, c, l, d, _];
    let p = [i, a, u, s, t.QUOTE_STRING_MODE, o, c, l, d, _];
    s.contains[1].contains = p, c.contains = p, _.contains[1].contains = p;
    let g = ["-module", "-record", "-undef", "-export", "-ifdef", "-ifndef", "-author", "-copyright", "-doc", "-vsn", "-import", "-include", "-include_lib", "-compile", "-define", "-else", "-endif", "-file", "-behaviour", "-behavior", "-spec"],
      S = {
        className: "params",
        begin: "\\(",
        end: "\\)",
        contains: p
      };
    return {
      name: "Erlang",
      aliases: ["erl"],
      keywords: r,
      illegal: "(</|\\*=|\\+=|-=|/\\*|\\*/|\\(\\*|\\*\\))",
      contains: [{
        className: "function",
        begin: "^" + e + "\\s*\\(",
        end: "->",
        returnBegin: !0,
        illegal: "\\(|#|//|/\\*|\\\\|:|;",
        contains: [S, t.inherit(t.TITLE_MODE, {
          begin: e
        })],
        starts: {
          end: ";|\\.",
          keywords: r,
          contains: p
        }
      }, i, {
        begin: "^-",
        end: "\\.",
        relevance: 0,
        excludeEnd: !0,
        returnBegin: !0,
        keywords: {
          $pattern: "-" + t.IDENT_RE,
          keyword: g.map(T => `${T}|1.5`).join(" ")
        },
        contains: [S]
      }, o, t.QUOTE_STRING_MODE, _, l, d, c, {
        begin: /\.$/
      }]
    };
  }
  kN.exports = CV;
});
var BN = f((wZ, UN) => {
  function vV(t) {
    return {
      name: "Excel formulae",
      aliases: ["xlsx", "xls"],
      case_insensitive: !0,
      keywords: {
        $pattern: /[a-zA-Z][\w\.]*/,
        built_in: ["ABS", "ACCRINT", "ACCRINTM", "ACOS", "ACOSH", "ACOT", "ACOTH", "AGGREGATE", "ADDRESS", "AMORDEGRC", "AMORLINC", "AND", "ARABIC", "AREAS", "ASC", "ASIN", "ASINH", "ATAN", "ATAN2", "ATANH", "AVEDEV", "AVERAGE", "AVERAGEA", "AVERAGEIF", "AVERAGEIFS", "BAHTTEXT", "BASE", "BESSELI", "BESSELJ", "BESSELK", "BESSELY", "BETADIST", "BETA.DIST", "BETAINV", "BETA.INV", "BIN2DEC", "BIN2HEX", "BIN2OCT", "BINOMDIST", "BINOM.DIST", "BINOM.DIST.RANGE", "BINOM.INV", "BITAND", "BITLSHIFT", "BITOR", "BITRSHIFT", "BITXOR", "CALL", "CEILING", "CEILING.MATH", "CEILING.PRECISE", "CELL", "CHAR", "CHIDIST", "CHIINV", "CHITEST", "CHISQ.DIST", "CHISQ.DIST.RT", "CHISQ.INV", "CHISQ.INV.RT", "CHISQ.TEST", "CHOOSE", "CLEAN", "CODE", "COLUMN", "COLUMNS", "COMBIN", "COMBINA", "COMPLEX", "CONCAT", "CONCATENATE", "CONFIDENCE", "CONFIDENCE.NORM", "CONFIDENCE.T", "CONVERT", "CORREL", "COS", "COSH", "COT", "COTH", "COUNT", "COUNTA", "COUNTBLANK", "COUNTIF", "COUNTIFS", "COUPDAYBS", "COUPDAYS", "COUPDAYSNC", "COUPNCD", "COUPNUM", "COUPPCD", "COVAR", "COVARIANCE.P", "COVARIANCE.S", "CRITBINOM", "CSC", "CSCH", "CUBEKPIMEMBER", "CUBEMEMBER", "CUBEMEMBERPROPERTY", "CUBERANKEDMEMBER", "CUBESET", "CUBESETCOUNT", "CUBEVALUE", "CUMIPMT", "CUMPRINC", "DATE", "DATEDIF", "DATEVALUE", "DAVERAGE", "DAY", "DAYS", "DAYS360", "DB", "DBCS", "DCOUNT", "DCOUNTA", "DDB", "DEC2BIN", "DEC2HEX", "DEC2OCT", "DECIMAL", "DEGREES", "DELTA", "DEVSQ", "DGET", "DISC", "DMAX", "DMIN", "DOLLAR", "DOLLARDE", "DOLLARFR", "DPRODUCT", "DSTDEV", "DSTDEVP", "DSUM", "DURATION", "DVAR", "DVARP", "EDATE", "EFFECT", "ENCODEURL", "EOMONTH", "ERF", "ERF.PRECISE", "ERFC", "ERFC.PRECISE", "ERROR.TYPE", "EUROCONVERT", "EVEN", "EXACT", "EXP", "EXPON.DIST", "EXPONDIST", "FACT", "FACTDOUBLE", "FALSE|0", "F.DIST", "FDIST", "F.DIST.RT", "FILTERXML", "FIND", "FINDB", "F.INV", "F.INV.RT", "FINV", "FISHER", "FISHERINV", "FIXED", "FLOOR", "FLOOR.MATH", "FLOOR.PRECISE", "FORECAST", "FORECAST.ETS", "FORECAST.ETS.CONFINT", "FORECAST.ETS.SEASONALITY", "FORECAST.ETS.STAT", "FORECAST.LINEAR", "FORMULATEXT", "FREQUENCY", "F.TEST", "FTEST", "FV", "FVSCHEDULE", "GAMMA", "GAMMA.DIST", "GAMMADIST", "GAMMA.INV", "GAMMAINV", "GAMMALN", "GAMMALN.PRECISE", "GAUSS", "GCD", "GEOMEAN", "GESTEP", "GETPIVOTDATA", "GROWTH", "HARMEAN", "HEX2BIN", "HEX2DEC", "HEX2OCT", "HLOOKUP", "HOUR", "HYPERLINK", "HYPGEOM.DIST", "HYPGEOMDIST", "IF", "IFERROR", "IFNA", "IFS", "IMABS", "IMAGINARY", "IMARGUMENT", "IMCONJUGATE", "IMCOS", "IMCOSH", "IMCOT", "IMCSC", "IMCSCH", "IMDIV", "IMEXP", "IMLN", "IMLOG10", "IMLOG2", "IMPOWER", "IMPRODUCT", "IMREAL", "IMSEC", "IMSECH", "IMSIN", "IMSINH", "IMSQRT", "IMSUB", "IMSUM", "IMTAN", "INDEX", "INDIRECT", "INFO", "INT", "INTERCEPT", "INTRATE", "IPMT", "IRR", "ISBLANK", "ISERR", "ISERROR", "ISEVEN", "ISFORMULA", "ISLOGICAL", "ISNA", "ISNONTEXT", "ISNUMBER", "ISODD", "ISREF", "ISTEXT", "ISO.CEILING", "ISOWEEKNUM", "ISPMT", "JIS", "KURT", "LARGE", "LCM", "LEFT", "LEFTB", "LEN", "LENB", "LINEST", "LN", "LOG", "LOG10", "LOGEST", "LOGINV", "LOGNORM.DIST", "LOGNORMDIST", "LOGNORM.INV", "LOOKUP", "LOWER", "MATCH", "MAX", "MAXA", "MAXIFS", "MDETERM", "MDURATION", "MEDIAN", "MID", "MIDBs", "MIN", "MINIFS", "MINA", "MINUTE", "MINVERSE", "MIRR", "MMULT", "MOD", "MODE", "MODE.MULT", "MODE.SNGL", "MONTH", "MROUND", "MULTINOMIAL", "MUNIT", "N", "NA", "NEGBINOM.DIST", "NEGBINOMDIST", "NETWORKDAYS", "NETWORKDAYS.INTL", "NOMINAL", "NORM.DIST", "NORMDIST", "NORMINV", "NORM.INV", "NORM.S.DIST", "NORMSDIST", "NORM.S.INV", "NORMSINV", "NOT", "NOW", "NPER", "NPV", "NUMBERVALUE", "OCT2BIN", "OCT2DEC", "OCT2HEX", "ODD", "ODDFPRICE", "ODDFYIELD", "ODDLPRICE", "ODDLYIELD", "OFFSET", "OR", "PDURATION", "PEARSON", "PERCENTILE.EXC", "PERCENTILE.INC", "PERCENTILE", "PERCENTRANK.EXC", "PERCENTRANK.INC", "PERCENTRANK", "PERMUT", "PERMUTATIONA", "PHI", "PHONETIC", "PI", "PMT", "POISSON.DIST", "POISSON", "POWER", "PPMT", "PRICE", "PRICEDISC", "PRICEMAT", "PROB", "PRODUCT", "PROPER", "PV", "QUARTILE", "QUARTILE.EXC", "QUARTILE.INC", "QUOTIENT", "RADIANS", "RAND", "RANDBETWEEN", "RANK.AVG", "RANK.EQ", "RANK", "RATE", "RECEIVED", "REGISTER.ID", "REPLACE", "REPLACEB", "REPT", "RIGHT", "RIGHTB", "ROMAN", "ROUND", "ROUNDDOWN", "ROUNDUP", "ROW", "ROWS", "RRI", "RSQ", "RTD", "SEARCH", "SEARCHB", "SEC", "SECH", "SECOND", "SERIESSUM", "SHEET", "SHEETS", "SIGN", "SIN", "SINH", "SKEW", "SKEW.P", "SLN", "SLOPE", "SMALL", "SQL.REQUEST", "SQRT", "SQRTPI", "STANDARDIZE", "STDEV", "STDEV.P", "STDEV.S", "STDEVA", "STDEVP", "STDEVPA", "STEYX", "SUBSTITUTE", "SUBTOTAL", "SUM", "SUMIF", "SUMIFS", "SUMPRODUCT", "SUMSQ", "SUMX2MY2", "SUMX2PY2", "SUMXMY2", "SWITCH", "SYD", "T", "TAN", "TANH", "TBILLEQ", "TBILLPRICE", "TBILLYIELD", "T.DIST", "T.DIST.2T", "T.DIST.RT", "TDIST", "TEXT", "TEXTJOIN", "TIME", "TIMEVALUE", "T.INV", "T.INV.2T", "TINV", "TODAY", "TRANSPOSE", "TREND", "TRIM", "TRIMMEAN", "TRUE|0", "TRUNC", "T.TEST", "TTEST", "TYPE", "UNICHAR", "UNICODE", "UPPER", "VALUE", "VAR", "VAR.P", "VAR.S", "VARA", "VARP", "VARPA", "VDB", "VLOOKUP", "WEBSERVICE", "WEEKDAY", "WEEKNUM", "WEIBULL", "WEIBULL.DIST", "WORKDAY", "WORKDAY.INTL", "XIRR", "XNPV", "XOR", "YEAR", "YEARFRAC", "YIELD", "YIELDDISC", "YIELDMAT", "Z.TEST", "ZTEST"]
      },
      contains: [{
        begin: /^=/,
        end: /[^=]/,
        returnEnd: !0,
        illegal: /=/,
        relevance: 10
      }, {
        className: "symbol",
        begin: /\b[A-Z]{1,2}\d+\b/,
        end: /[^\d]/,
        excludeEnd: !0,
        relevance: 0
      }, {
        className: "symbol",
        begin: /[A-Z]{0,2}\d*:[A-Z]{0,2}\d*/,
        relevance: 0
      }, t.BACKSLASH_ESCAPE, t.QUOTE_STRING_MODE, {
        className: "number",
        begin: t.NUMBER_RE + "(%)?",
        relevance: 0
      }, t.COMMENT(/\bN\(/, /\)/, {
        excludeBegin: !0,
        excludeEnd: !0,
        illegal: /\n/
      })]
    };
  }
  UN.exports = vV;
});
var GN = f((xZ, qN) => {
  function RV(t) {
    return {
      name: "FIX",
      contains: [{
        begin: /[^\u2401\u0001]+/,
        end: /[\u2401\u0001]/,
        excludeEnd: !0,
        returnBegin: !0,
        returnEnd: !1,
        contains: [{
          begin: /([^\u2401\u0001=]+)/,
          end: /=([^\u2401\u0001=]+)/,
          returnEnd: !0,
          returnBegin: !1,
          className: "attr"
        }, {
          begin: /=/,
          end: /([\u2401\u0001])/,
          excludeEnd: !0,
          excludeBegin: !0,
          className: "string"
        }]
      }],
      case_insensitive: !0
    };
  }
  qN.exports = RV;
});
var HN = f((MZ, YN) => {
  function yV(t) {
    let e = {
        className: "string",
        begin: /'(.|\\[xXuU][a-zA-Z0-9]+)'/
      },
      n = {
        className: "string",
        variants: [{
          begin: '"',
          end: '"'
        }]
      },
      i = {
        className: "function",
        beginKeywords: "def",
        end: /[:={\[(\n;]/,
        excludeEnd: !0,
        contains: [{
          className: "title",
          relevance: 0,
          begin: /[^0-9\n\t "'(),.`{}\[\]:;][^\n\t "'(),.`{}\[\]:;]+|[^0-9\n\t "'(),.`{}\[\]:;=]/
        }]
      };
    return {
      name: "Flix",
      keywords: {
        keyword: ["case", "class", "def", "else", "enum", "if", "impl", "import", "in", "lat", "rel", "index", "let", "match", "namespace", "switch", "type", "yield", "with"],
        literal: ["true", "false"]
      },
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, e, n, i, t.C_NUMBER_MODE]
    };
  }
  YN.exports = yV;
});
var $N = f((PZ, VN) => {
  function OV(t) {
    let e = t.regex,
      n = {
        className: "params",
        begin: "\\(",
        end: "\\)"
      },
      r = {
        variants: [t.COMMENT("!", "$", {
          relevance: 0
        }), t.COMMENT("^C[ ]", "$", {
          relevance: 0
        }), t.COMMENT("^C$", "$", {
          relevance: 0
        })]
      },
      i = /(_[a-z_\d]+)?/,
      o = /([de][+-]?\d+)?/,
      a = {
        className: "number",
        variants: [{
          begin: e.concat(/\b\d+/, /\.(\d*)/, o, i)
        }, {
          begin: e.concat(/\b\d+/, o, i)
        }, {
          begin: e.concat(/\.\d+/, o, i)
        }],
        relevance: 0
      },
      s = {
        className: "function",
        beginKeywords: "subroutine function program",
        illegal: "[${=\\n]",
        contains: [t.UNDERSCORE_TITLE_MODE, n]
      },
      c = {
        className: "string",
        relevance: 0,
        variants: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE]
      };
    return {
      name: "Fortran",
      case_insensitive: !0,
      aliases: ["f90", "f95"],
      keywords: {
        keyword: ["kind", "do", "concurrent", "local", "shared", "while", "private", "call", "intrinsic", "where", "elsewhere", "type", "endtype", "endmodule", "endselect", "endinterface", "end", "enddo", "endif", "if", "forall", "endforall", "only", "contains", "default", "return", "stop", "then", "block", "endblock", "endassociate", "public", "subroutine|10", "function", "program", ".and.", ".or.", ".not.", ".le.", ".eq.", ".ge.", ".gt.", ".lt.", "goto", "save", "else", "use", "module", "select", "case", "access", "blank", "direct", "exist", "file", "fmt", "form", "formatted", "iostat", "name", "named", "nextrec", "number", "opened", "rec", "recl", "sequential", "status", "unformatted", "unit", "continue", "format", "pause", "cycle", "exit", "c_null_char", "c_alert", "c_backspace", "c_form_feed", "flush", "wait", "decimal", "round", "iomsg", "synchronous", "nopass", "non_overridable", "pass", "protected", "volatile", "abstract", "extends", "import", "non_intrinsic", "value", "deferred", "generic", "final", "enumerator", "class", "associate", "bind", "enum", "c_int", "c_short", "c_long", "c_long_long", "c_signed_char", "c_size_t", "c_int8_t", "c_int16_t", "c_int32_t", "c_int64_t", "c_int_least8_t", "c_int_least16_t", "c_int_least32_t", "c_int_least64_t", "c_int_fast8_t", "c_int_fast16_t", "c_int_fast32_t", "c_int_fast64_t", "c_intmax_t", "C_intptr_t", "c_float", "c_double", "c_long_double", "c_float_complex", "c_double_complex", "c_long_double_complex", "c_bool", "c_char", "c_null_ptr", "c_null_funptr", "c_new_line", "c_carriage_return", "c_horizontal_tab", "c_vertical_tab", "iso_c_binding", "c_loc", "c_funloc", "c_associated", "c_f_pointer", "c_ptr", "c_funptr", "iso_fortran_env", "character_storage_size", "error_unit", "file_storage_size", "input_unit", "iostat_end", "iostat_eor", "numeric_storage_size", "output_unit", "c_f_procpointer", "ieee_arithmetic", "ieee_support_underflow_control", "ieee_get_underflow_mode", "ieee_set_underflow_mode", "newunit", "contiguous", "recursive", "pad", "position", "action", "delim", "readwrite", "eor", "advance", "nml", "interface", "procedure", "namelist", "include", "sequence", "elemental", "pure", "impure", "integer", "real", "character", "complex", "logical", "codimension", "dimension", "allocatable|10", "parameter", "external", "implicit|10", "none", "double", "precision", "assign", "intent", "optional", "pointer", "target", "in", "out", "common", "equivalence", "data"],
        literal: [".False.", ".True."],
        built_in: ["alog", "alog10", "amax0", "amax1", "amin0", "amin1", "amod", "cabs", "ccos", "cexp", "clog", "csin", "csqrt", "dabs", "dacos", "dasin", "datan", "datan2", "dcos", "dcosh", "ddim", "dexp", "dint", "dlog", "dlog10", "dmax1", "dmin1", "dmod", "dnint", "dsign", "dsin", "dsinh", "dsqrt", "dtan", "dtanh", "float", "iabs", "idim", "idint", "idnint", "ifix", "isign", "max0", "max1", "min0", "min1", "sngl", "algama", "cdabs", "cdcos", "cdexp", "cdlog", "cdsin", "cdsqrt", "cqabs", "cqcos", "cqexp", "cqlog", "cqsin", "cqsqrt", "dcmplx", "dconjg", "derf", "derfc", "dfloat", "dgamma", "dimag", "dlgama", "iqint", "qabs", "qacos", "qasin", "qatan", "qatan2", "qcmplx", "qconjg", "qcos", "qcosh", "qdim", "qerf", "qerfc", "qexp", "qgamma", "qimag", "qlgama", "qlog", "qlog10", "qmax1", "qmin1", "qmod", "qnint", "qsign", "qsin", "qsinh", "qsqrt", "qtan", "qtanh", "abs", "acos", "aimag", "aint", "anint", "asin", "atan", "atan2", "char", "cmplx", "conjg", "cos", "cosh", "exp", "ichar", "index", "int", "log", "log10", "max", "min", "nint", "sign", "sin", "sinh", "sqrt", "tan", "tanh", "print", "write", "dim", "lge", "lgt", "lle", "llt", "mod", "nullify", "allocate", "deallocate", "adjustl", "adjustr", "all", "allocated", "any", "associated", "bit_size", "btest", "ceiling", "count", "cshift", "date_and_time", "digits", "dot_product", "eoshift", "epsilon", "exponent", "floor", "fraction", "huge", "iand", "ibclr", "ibits", "ibset", "ieor", "ior", "ishft", "ishftc", "lbound", "len_trim", "matmul", "maxexponent", "maxloc", "maxval", "merge", "minexponent", "minloc", "minval", "modulo", "mvbits", "nearest", "pack", "present", "product", "radix", "random_number", "random_seed", "range", "repeat", "reshape", "rrspacing", "scale", "scan", "selected_int_kind", "selected_real_kind", "set_exponent", "shape", "size", "spacing", "spread", "sum", "system_clock", "tiny", "transpose", "trim", "ubound", "unpack", "verify", "achar", "iachar", "transfer", "dble", "entry", "dprod", "cpu_time", "command_argument_count", "get_command", "get_command_argument", "get_environment_variable", "is_iostat_end", "ieee_arithmetic", "ieee_support_underflow_control", "ieee_get_underflow_mode", "ieee_set_underflow_mode", "is_iostat_eor", "move_alloc", "new_line", "selected_char_kind", "same_type_as", "extends_type_of", "acosh", "asinh", "atanh", "bessel_j0", "bessel_j1", "bessel_jn", "bessel_y0", "bessel_y1", "bessel_yn", "erf", "erfc", "erfc_scaled", "gamma", "log_gamma", "hypot", "norm2", "atomic_define", "atomic_ref", "execute_command_line", "leadz", "trailz", "storage_size", "merge_bits", "bge", "bgt", "ble", "blt", "dshiftl", "dshiftr", "findloc", "iall", "iany", "iparity", "image_index", "lcobound", "ucobound", "maskl", "maskr", "num_images", "parity", "popcnt", "poppar", "shifta", "shiftl", "shiftr", "this_image", "sync", "change", "team", "co_broadcast", "co_max", "co_min", "co_sum", "co_reduce"]
      },
      illegal: /\/\*/,
      contains: [c, s, {
        begin: /^C\s*=(?!=)/,
        relevance: 0
      }, r, a]
    };
  }
  VN.exports = OV;
});
var KN = f((LZ, zN) => {
  function NV(t) {
    return new RegExp(t.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "m");
  }
  function WN(t) {
    return t ? typeof t == "string" ? t : t.source : null;
  }
  function Pa(t) {
    return Jn("(?=", t, ")");
  }
  function Jn(...t) {
    return t.map(n => WN(n)).join("");
  }
  function IV(t) {
    let e = t[t.length - 1];
    return typeof e == "object" && e.constructor === Object ? (t.splice(t.length - 1, 1), e) : {};
  }
  function fi(...t) {
    return "(" + (IV(t).capture ? "" : "?:") + t.map(r => WN(r)).join("|") + ")";
  }
  function AV(t) {
    let e = ["abstract", "and", "as", "assert", "base", "begin", "class", "default", "delegate", "do", "done", "downcast", "downto", "elif", "else", "end", "exception", "extern", "finally", "fixed", "for", "fun", "function", "global", "if", "in", "inherit", "inline", "interface", "internal", "lazy", "let", "match", "member", "module", "mutable", "namespace", "new", "of", "open", "or", "override", "private", "public", "rec", "return", "static", "struct", "then", "to", "try", "type", "upcast", "use", "val", "void", "when", "while", "with", "yield"],
      n = {
        scope: "keyword",
        match: /\b(yield|return|let|do|match|use)!/
      },
      r = ["if", "else", "endif", "line", "nowarn", "light", "r", "i", "I", "load", "time", "help", "quit"],
      i = ["true", "false", "null", "Some", "None", "Ok", "Error", "infinity", "infinityf", "nan", "nanf"],
      o = ["__LINE__", "__SOURCE_DIRECTORY__", "__SOURCE_FILE__"],
      a = ["bool", "byte", "sbyte", "int8", "int16", "int32", "uint8", "uint16", "uint32", "int", "uint", "int64", "uint64", "nativeint", "unativeint", "decimal", "float", "double", "float32", "single", "char", "string", "unit", "bigint", "option", "voption", "list", "array", "seq", "byref", "exn", "inref", "nativeptr", "obj", "outref", "voidptr", "Result"],
      c = {
        keyword: e,
        literal: i,
        built_in: ["not", "ref", "raise", "reraise", "dict", "readOnlyDict", "set", "get", "enum", "sizeof", "typeof", "typedefof", "nameof", "nullArg", "invalidArg", "invalidOp", "id", "fst", "snd", "ignore", "lock", "using", "box", "unbox", "tryUnbox", "printf", "printfn", "sprintf", "eprintf", "eprintfn", "fprintf", "fprintfn", "failwith", "failwithf"],
        "variable.constant": o
      },
      d = {
        variants: [t.COMMENT(/\(\*(?!\))/, /\*\)/, {
          contains: ["self"]
        }), t.C_LINE_COMMENT_MODE]
      },
      _ = /[a-zA-Z_](\w|')*/,
      u = {
        scope: "variable",
        begin: /``/,
        end: /``/
      },
      p = /\B('|\^)/,
      g = {
        scope: "symbol",
        variants: [{
          match: Jn(p, /``.*?``/)
        }, {
          match: Jn(p, t.UNDERSCORE_IDENT_RE)
        }],
        relevance: 0
      },
      S = function ({
        includeEqual: D
      }) {
        let q;
        D ? q = "!%&*+-/<=>@^|~?" : q = "!%&*+-/<>@^|~?";
        let Y = Array.from(q),
          Q = Jn("[", ...Y.map(NV), "]"),
          ee = fi(Q, /\./),
          be = Jn(ee, Pa(ee)),
          Ee = fi(Jn(be, ee, "*"), Jn(Q, "+"));
        return {
          scope: "operator",
          match: fi(Ee, /:\?>/, /:\?/, /:>/, /:=/, /::?/, /\$/),
          relevance: 0
        };
      },
      T = S({
        includeEqual: !0
      }),
      N = S({
        includeEqual: !1
      }),
      v = function (D, q) {
        return {
          begin: Jn(D, Pa(Jn(/\s*/, fi(/\w/, /'/, /\^/, /#/, /``/, /\(/, /{\|/)))),
          beginScope: q,
          end: Pa(fi(/\n/, /=/)),
          relevance: 0,
          keywords: t.inherit(c, {
            type: a
          }),
          contains: [d, g, t.inherit(u, {
            scope: null
          }), N]
        };
      },
      y = v(/:/, "operator"),
      A = v(/\bof\b/, "keyword"),
      P = {
        begin: [/(^|\s+)/, /type/, /\s+/, _],
        beginScope: {
          2: "keyword",
          4: "title.class"
        },
        end: Pa(/\(|=|$/),
        keywords: c,
        contains: [d, t.inherit(u, {
          scope: null
        }), g, {
          scope: "operator",
          match: /<|>/
        }, y]
      },
      F = {
        scope: "computation-expression",
        match: /\b[_a-z]\w*(?=\s*\{)/
      },
      G = {
        begin: [/^\s*/, Jn(/#/, fi(...r)), /\b/],
        beginScope: {
          2: "meta"
        },
        end: Pa(/\s|$/)
      },
      L = {
        variants: [t.BINARY_NUMBER_MODE, t.C_NUMBER_MODE]
      },
      K = {
        scope: "string",
        begin: /"/,
        end: /"/,
        contains: [t.BACKSLASH_ESCAPE]
      },
      W = {
        scope: "string",
        begin: /@"/,
        end: /"/,
        contains: [{
          match: /""/
        }, t.BACKSLASH_ESCAPE]
      },
      O = {
        scope: "string",
        begin: /"""/,
        end: /"""/,
        relevance: 2
      },
      M = {
        scope: "subst",
        begin: /\{/,
        end: /\}/,
        keywords: c
      },
      H = {
        scope: "string",
        begin: /\$"/,
        end: /"/,
        contains: [{
          match: /\{\{/
        }, {
          match: /\}\}/
        }, t.BACKSLASH_ESCAPE, M]
      },
      $ = {
        scope: "string",
        begin: /(\$@|@\$)"/,
        end: /"/,
        contains: [{
          match: /\{\{/
        }, {
          match: /\}\}/
        }, {
          match: /""/
        }, t.BACKSLASH_ESCAPE, M]
      },
      b = {
        scope: "string",
        begin: /\$"""/,
        end: /"""/,
        contains: [{
          match: /\{\{/
        }, {
          match: /\}\}/
        }, M],
        relevance: 2
      },
      C = {
        scope: "string",
        match: Jn(/'/, fi(/[^\\']/, /\\(?:.|\d{3}|x[a-fA-F\d]{2}|u[a-fA-F\d]{4}|U[a-fA-F\d]{8})/), /'/)
      };
    return M.contains = [$, H, W, K, C, n, d, u, y, F, G, L, g, T], {
      name: "F#",
      aliases: ["fs", "f#"],
      keywords: c,
      illegal: /\/\*/,
      classNameAliases: {
        "computation-expression": "keyword"
      },
      contains: [n, {
        variants: [b, $, H, O, W, K, C]
      }, d, u, P, {
        scope: "meta",
        begin: /\[</,
        end: />\]/,
        relevance: 2,
        contains: [u, O, W, K, C, L]
      }, A, y, F, G, L, g, T]
    };
  }
  zN.exports = AV;
});
var XN = f((kZ, QN) => {
  function DV(t) {
    let e = t.regex,
      n = {
        keyword: "abort acronym acronyms alias all and assign binary card diag display else eq file files for free ge gt if integer le loop lt maximizing minimizing model models ne negative no not option options or ord positive prod put putpage puttl repeat sameas semicont semiint smax smin solve sos1 sos2 sum system table then until using while xor yes",
        literal: "eps inf na",
        built_in: "abs arccos arcsin arctan arctan2 Beta betaReg binomial ceil centropy cos cosh cvPower div div0 eDist entropy errorf execSeed exp fact floor frac gamma gammaReg log logBeta logGamma log10 log2 mapVal max min mod ncpCM ncpF ncpVUpow ncpVUsin normal pi poly power randBinomial randLinear randTriangle round rPower sigmoid sign signPower sin sinh slexp sllog10 slrec sqexp sqlog10 sqr sqrec sqrt tan tanh trunc uniform uniformInt vcPower bool_and bool_eqv bool_imp bool_not bool_or bool_xor ifThen rel_eq rel_ge rel_gt rel_le rel_lt rel_ne gday gdow ghour gleap gmillisec gminute gmonth gsecond gyear jdate jnow jstart jtime errorLevel execError gamsRelease gamsVersion handleCollect handleDelete handleStatus handleSubmit heapFree heapLimit heapSize jobHandle jobKill jobStatus jobTerminate licenseLevel licenseStatus maxExecError sleep timeClose timeComp timeElapsed timeExec timeStart"
      },
      r = {
        className: "params",
        begin: /\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0
      },
      i = {
        className: "symbol",
        variants: [{
          begin: /=[lgenxc]=/
        }, {
          begin: /\$/
        }]
      },
      o = {
        className: "comment",
        variants: [{
          begin: "'",
          end: "'"
        }, {
          begin: '"',
          end: '"'
        }],
        illegal: "\\n",
        contains: [t.BACKSLASH_ESCAPE]
      },
      a = {
        begin: "/",
        end: "/",
        keywords: n,
        contains: [o, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, t.C_NUMBER_MODE]
      },
      s = /[a-z0-9&#*=?@\\><:,()$[\]_.{}!+%^-]+/,
      c = {
        begin: /[a-z][a-z0-9_]*(\([a-z0-9_, ]*\))?[ \t]+/,
        excludeBegin: !0,
        end: "$",
        endsWithParent: !0,
        contains: [o, a, {
          className: "comment",
          begin: e.concat(s, e.anyNumberOfTimes(e.concat(/[ ]+/, s))),
          relevance: 0
        }]
      };
    return {
      name: "GAMS",
      aliases: ["gms"],
      case_insensitive: !0,
      keywords: n,
      contains: [t.COMMENT(/^\$ontext/, /^\$offtext/), {
        className: "meta",
        begin: "^\\$[a-z0-9]+",
        end: "$",
        returnBegin: !0,
        contains: [{
          className: "keyword",
          begin: "^\\$[a-z0-9]+"
        }]
      }, t.COMMENT("^\\*", "$"), t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, {
        beginKeywords: "set sets parameter parameters variable variables scalar scalars equation equations",
        end: ";",
        contains: [t.COMMENT("^\\*", "$"), t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, a, c]
      }, {
        beginKeywords: "table",
        end: ";",
        returnBegin: !0,
        contains: [{
          beginKeywords: "table",
          end: "$",
          contains: [c]
        }, t.COMMENT("^\\*", "$"), t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, t.C_NUMBER_MODE]
      }, {
        className: "function",
        begin: /^[a-z][a-z0-9_,\-+' ()$]+\.{2}/,
        returnBegin: !0,
        contains: [{
          className: "title",
          begin: /^[a-z0-9_]+/
        }, r, i]
      }, t.C_NUMBER_MODE, i]
    };
  }
  QN.exports = DV;
});