var bx = f((G6, Tx) => {
  function Ez(t) {
    let e = t.regex,
      n = ["absolute_url", "asset|0", "asset_version", "attribute", "block", "constant", "controller|0", "country_timezones", "csrf_token", "cycle", "date", "dump", "expression", "form|0", "form_end", "form_errors", "form_help", "form_label", "form_rest", "form_row", "form_start", "form_widget", "html_classes", "include", "is_granted", "logout_path", "logout_url", "max", "min", "parent", "path|0", "random", "range", "relative_path", "render", "render_esi", "source", "template_from_string", "url|0"],
      r = ["abs", "abbr_class", "abbr_method", "batch", "capitalize", "column", "convert_encoding", "country_name", "currency_name", "currency_symbol", "data_uri", "date", "date_modify", "default", "escape", "file_excerpt", "file_link", "file_relative", "filter", "first", "format", "format_args", "format_args_as_text", "format_currency", "format_date", "format_datetime", "format_file", "format_file_from_text", "format_number", "format_time", "html_to_markdown", "humanize", "inky_to_html", "inline_css", "join", "json_encode", "keys", "language_name", "last", "length", "locale_name", "lower", "map", "markdown", "markdown_to_html", "merge", "nl2br", "number_format", "raw", "reduce", "replace", "reverse", "round", "slice", "slug", "sort", "spaceless", "split", "striptags", "timezone_name", "title", "trans", "transchoice", "trim", "u|0", "upper", "url_encode", "yaml_dump", "yaml_encode"],
      i = ["apply", "autoescape", "block", "cache", "deprecated", "do", "embed", "extends", "filter", "flush", "for", "form_theme", "from", "if", "import", "include", "macro", "sandbox", "set", "stopwatch", "trans", "trans_default_domain", "transchoice", "use", "verbatim", "with"];
    i = i.concat(i.map(g => `end${g}`));
    let o = {
        scope: "string",
        variants: [{
          begin: /'/,
          end: /'/
        }, {
          begin: /"/,
          end: /"/
        }]
      },
      a = {
        scope: "number",
        match: /\d+/
      },
      s = {
        begin: /\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        contains: [o, a]
      },
      c = {
        beginKeywords: n.join(" "),
        keywords: {
          name: n
        },
        relevance: 0,
        contains: [s]
      },
      l = {
        match: /\|(?=[A-Za-z_]+:?)/,
        beginScope: "punctuation",
        relevance: 0,
        contains: [{
          match: /[A-Za-z_]+:?/,
          keywords: r
        }]
      },
      d = (g, {
        relevance: S
      }) => ({
        beginScope: {
          1: "template-tag",
          3: "name"
        },
        relevance: S || 2,
        endScope: "template-tag",
        begin: [/\{%/, /\s*/, e.either(...g)],
        end: /%\}/,
        keywords: "in",
        contains: [l, c, o, a]
      }),
      _ = /[a-z_]+/,
      u = d(i, {
        relevance: 2
      }),
      p = d([_], {
        relevance: 1
      });
    return {
      name: "Twig",
      aliases: ["craftcms"],
      case_insensitive: !0,
      subLanguage: "xml",
      contains: [t.COMMENT(/\{#/, /#\}/), u, p, {
        className: "template-variable",
        begin: /\{\{/,
        end: /\}\}/,
        contains: ["self", l, c, o, a]
      }]
    };
  }
  Tx.exports = Ez;
});
var Dx = f((Y6, Ax) => {
  var Bl = "[A-Za-z$_][0-9A-Za-z$_]*",
    Cx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
    vx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
    Rx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
    yx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
    Ox = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
    Nx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
    Ix = [].concat(Ox, Rx, yx);
  function Sz(t) {
    let e = t.regex,
      n = (D, {
        after: q
      }) => {
        let Y = "</" + D[0].slice(1);
        return D.input.indexOf(Y, q) !== -1;
      },
      r = Bl,
      i = {
        begin: "<>",
        end: "</>"
      },
      o = /<[A-Za-z0-9\\._:-]+\s*\/>/,
      a = {
        begin: /<[A-Za-z0-9\\._:-]+/,
        end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
        isTrulyOpeningTag: (D, q) => {
          let Y = D[0].length + D.index,
            Q = D.input[Y];
          if (Q === "<" || Q === ",") {
            q.ignoreMatch();
            return;
          }
          Q === ">" && (n(D, {
            after: Y
          }) || q.ignoreMatch());
          let ee,
            be = D.input.substring(Y);
          if (ee = be.match(/^\s*=/)) {
            q.ignoreMatch();
            return;
          }
          if ((ee = be.match(/^\s+extends\s+/)) && ee.index === 0) {
            q.ignoreMatch();
            return;
          }
        }
      },
      s = {
        $pattern: Bl,
        keyword: Cx,
        literal: vx,
        built_in: Ix,
        "variable.language": Nx
      },
      c = "[0-9](_?[0-9])*",
      l = `\\.(${c})`,
      d = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
      _ = {
        className: "number",
        variants: [{
          begin: `(\\b(${d})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`
        }, {
          begin: `\\b(${d})\\b((${l})\\b|\\.)?|(${l})\\b`
        }, {
          begin: "\\b(0|[1-9](_?[0-9])*)n\\b"
        }, {
          begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
        }, {
          begin: "\\b0[bB][0-1](_?[0-1])*n?\\b"
        }, {
          begin: "\\b0[oO][0-7](_?[0-7])*n?\\b"
        }, {
          begin: "\\b0[0-7]+n?\\b"
        }],
        relevance: 0
      },
      u = {
        className: "subst",
        begin: "\\$\\{",
        end: "\\}",
        keywords: s,
        contains: []
      },
      p = {
        begin: "html`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, u],
          subLanguage: "xml"
        }
      },
      g = {
        begin: "css`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, u],
          subLanguage: "css"
        }
      },
      S = {
        begin: "gql`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, u],
          subLanguage: "graphql"
        }
      },
      T = {
        className: "string",
        begin: "`",
        end: "`",
        contains: [t.BACKSLASH_ESCAPE, u]
      },
      v = {
        className: "comment",
        variants: [t.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
          relevance: 0,
          contains: [{
            begin: "(?=@[A-Za-z]+)",
            relevance: 0,
            contains: [{
              className: "doctag",
              begin: "@[A-Za-z]+"
            }, {
              className: "type",
              begin: "\\{",
              end: "\\}",
              excludeEnd: !0,
              excludeBegin: !0,
              relevance: 0
            }, {
              className: "variable",
              begin: r + "(?=\\s*(-)|$)",
              endsParent: !0,
              relevance: 0
            }, {
              begin: /(?=[^\n])\s/,
              relevance: 0
            }]
          }]
        }), t.C_BLOCK_COMMENT_MODE, t.C_LINE_COMMENT_MODE]
      },
      y = [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, p, g, S, T, {
        match: /\$\d+/
      }, _];
    u.contains = y.concat({
      begin: /\{/,
      end: /\}/,
      keywords: s,
      contains: ["self"].concat(y)
    });
    let A = [].concat(v, u.contains),
      P = A.concat([{
        begin: /\(/,
        end: /\)/,
        keywords: s,
        contains: ["self"].concat(A)
      }]),
      F = {
        className: "params",
        begin: /\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        keywords: s,
        contains: P
      },
      G = {
        variants: [{
          match: [/class/, /\s+/, r, /\s+/, /extends/, /\s+/, e.concat(r, "(", e.concat(/\./, r), ")*")],
          scope: {
            1: "keyword",
            3: "title.class",
            5: "keyword",
            7: "title.class.inherited"
          }
        }, {
          match: [/class/, /\s+/, r],
          scope: {
            1: "keyword",
            3: "title.class"
          }
        }]
      },
      L = {
        relevance: 0,
        match: e.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
        className: "title.class",
        keywords: {
          _: [...Rx, ...yx]
        }
      },
      K = {
        label: "use_strict",
        className: "meta",
        relevance: 10,
        begin: /^\s*['"]use (strict|asm)['"]/
      },
      W = {
        variants: [{
          match: [/function/, /\s+/, r, /(?=\s*\()/]
        }, {
          match: [/function/, /\s*(?=\()/]
        }],
        className: {
          1: "keyword",
          3: "title.function"
        },
        label: "func.def",
        contains: [F],
        illegal: /%/
      },
      O = {
        relevance: 0,
        match: /\b[A-Z][A-Z_0-9]+\b/,
        className: "variable.constant"
      };
    function M(D) {
      return e.concat("(?!", D.join("|"), ")");
    }
    let H = {
        match: e.concat(/\b/, M([...Ox, "super", "import"]), r, e.lookahead(/\(/)),
        className: "title.function",
        relevance: 0
      },
      $ = {
        begin: e.concat(/\./, e.lookahead(e.concat(r, /(?![0-9A-Za-z$_(])/))),
        end: r,
        excludeBegin: !0,
        keywords: "prototype",
        className: "property",
        relevance: 0
      },
      b = {
        match: [/get|set/, /\s+/, r, /(?=\()/],
        className: {
          1: "keyword",
          3: "title.function"
        },
        contains: [{
          begin: /\(\)/
        }, F]
      },
      C = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + t.UNDERSCORE_IDENT_RE + ")\\s*=>",
      I = {
        match: [/const|var|let/, /\s+/, r, /\s*/, /=\s*/, /(async\s*)?/, e.lookahead(C)],
        keywords: "async",
        className: {
          1: "keyword",
          3: "title.function"
        },
        contains: [F]
      };
    return {
      name: "JavaScript",
      aliases: ["js", "jsx", "mjs", "cjs"],
      keywords: s,
      exports: {
        PARAMS_CONTAINS: P,
        CLASS_REFERENCE: L
      },
      illegal: /#(?![$_A-z])/,
      contains: [t.SHEBANG({
        label: "shebang",
        binary: "node",
        relevance: 5
      }), K, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, p, g, S, T, v, {
        match: /\$\d+/
      }, _, L, {
        className: "attr",
        begin: r + e.lookahead(":"),
        relevance: 0
      }, I, {
        begin: "(" + t.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        relevance: 0,
        contains: [v, t.REGEXP_MODE, {
          className: "function",
          begin: C,
          returnBegin: !0,
          end: "\\s*=>",
          contains: [{
            className: "params",
            variants: [{
              begin: t.UNDERSCORE_IDENT_RE,
              relevance: 0
            }, {
              className: null,
              begin: /\(\s*\)/,
              skip: !0
            }, {
              begin: /\(/,
              end: /\)/,
              excludeBegin: !0,
              excludeEnd: !0,
              keywords: s,
              contains: P
            }]
          }]
        }, {
          begin: /,/,
          relevance: 0
        }, {
          match: /\s+/,
          relevance: 0
        }, {
          variants: [{
            begin: i.begin,
            end: i.end
          }, {
            match: o
          }, {
            begin: a.begin,
            "on:begin": a.isTrulyOpeningTag,
            end: a.end
          }],
          subLanguage: "xml",
          contains: [{
            begin: a.begin,
            end: a.end,
            skip: !0,
            contains: ["self"]
          }]
        }]
      }, W, {
        beginKeywords: "while if switch catch for"
      }, {
        begin: "\\b(?!function)" + t.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        returnBegin: !0,
        label: "func.def",
        contains: [F, t.inherit(t.TITLE_MODE, {
          begin: r,
          className: "title.function"
        })]
      }, {
        match: /\.\.\./,
        relevance: 0
      }, $, {
        match: "\\$" + r,
        relevance: 0
      }, {
        match: [/\bconstructor(?=\s*\()/],
        className: {
          1: "title.function"
        },
        contains: [F]
      }, H, O, G, b, {
        match: /\$[(.]/
      }]
    };
  }
  function hz(t) {
    let e = Sz(t),
      n = Bl,
      r = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
      i = {
        beginKeywords: "namespace",
        end: /\{/,
        excludeEnd: !0,
        contains: [e.exports.CLASS_REFERENCE]
      },
      o = {
        beginKeywords: "interface",
        end: /\{/,
        excludeEnd: !0,
        keywords: {
          keyword: "interface extends",
          built_in: r
        },
        contains: [e.exports.CLASS_REFERENCE]
      },
      a = {
        className: "meta",
        relevance: 10,
        begin: /^\s*['"]use strict['"]/
      },
      s = ["type", "namespace", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override"],
      c = {
        $pattern: Bl,
        keyword: Cx.concat(s),
        literal: vx,
        built_in: Ix.concat(r),
        "variable.language": Nx
      },
      l = {
        className: "meta",
        begin: "@" + n
      },
      d = (u, p, g) => {
        let S = u.contains.findIndex(T => T.label === p);
        if (S === -1) throw new Error("can not find mode to replace");
        u.contains.splice(S, 1, g);
      };
    Object.assign(e.keywords, c), e.exports.PARAMS_CONTAINS.push(l), e.contains = e.contains.concat([l, i, o]), d(e, "shebang", t.SHEBANG()), d(e, "use_strict", a);
    let _ = e.contains.find(u => u.label === "func.def");
    return _.relevance = 0, Object.assign(e, {
      name: "TypeScript",
      aliases: ["ts", "tsx", "mts", "cts"]
    }), e;
  }
  Ax.exports = hz;
});
var xx = f((H6, wx) => {
  function Tz(t) {
    return {
      name: "Vala",
      keywords: {
        keyword: "char uchar unichar int uint long ulong short ushort int8 int16 int32 int64 uint8 uint16 uint32 uint64 float double bool struct enum string void weak unowned owned async signal static abstract interface override virtual delegate if while do for foreach else switch case break default return try catch public private protected internal using new this get set const stdout stdin stderr var",
        built_in: "DBus GLib CCode Gee Object Gtk Posix",
        literal: "false true null"
      },
      contains: [{
        className: "class",
        beginKeywords: "class interface namespace",
        end: /\{/,
        excludeEnd: !0,
        illegal: "[^,:\\n\\s\\.]",
        contains: [t.UNDERSCORE_TITLE_MODE]
      }, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "string",
        begin: '"""',
        end: '"""',
        relevance: 5
      }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, t.C_NUMBER_MODE, {
        className: "meta",
        begin: "^#",
        end: "$"
      }]
    };
  }
  wx.exports = Tz;
});
var Px = f((V6, Mx) => {
  function bz(t) {
    let e = t.regex,
      n = {
        className: "string",
        begin: /"(""|[^/n])"C\b/
      },
      r = {
        className: "string",
        begin: /"/,
        end: /"/,
        illegal: /\n/,
        contains: [{
          begin: /""/
        }]
      },
      i = /\d{1,2}\/\d{1,2}\/\d{4}/,
      o = /\d{4}-\d{1,2}-\d{1,2}/,
      a = /(\d|1[012])(:\d+){0,2} *(AM|PM)/,
      s = /\d{1,2}(:\d{1,2}){1,2}/,
      c = {
        className: "literal",
        variants: [{
          begin: e.concat(/# */, e.either(o, i), / *#/)
        }, {
          begin: e.concat(/# */, s, / *#/)
        }, {
          begin: e.concat(/# */, a, / *#/)
        }, {
          begin: e.concat(/# */, e.either(o, i), / +/, e.either(a, s), / *#/)
        }]
      },
      l = {
        className: "number",
        relevance: 0,
        variants: [{
          begin: /\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/
        }, {
          begin: /\b\d[\d_]*((U?[SIL])|[%&])?/
        }, {
          begin: /&H[\dA-F_]+((U?[SIL])|[%&])?/
        }, {
          begin: /&O[0-7_]+((U?[SIL])|[%&])?/
        }, {
          begin: /&B[01_]+((U?[SIL])|[%&])?/
        }]
      },
      d = {
        className: "label",
        begin: /^\w+:/
      },
      _ = t.COMMENT(/'''/, /$/, {
        contains: [{
          className: "doctag",
          begin: /<\/?/,
          end: />/
        }]
      }),
      u = t.COMMENT(null, /$/, {
        variants: [{
          begin: /'/
        }, {
          begin: /([\t ]|^)REM(?=\s)/
        }]
      });
    return {
      name: "Visual Basic .NET",
      aliases: ["vb"],
      case_insensitive: !0,
      classNameAliases: {
        label: "symbol"
      },
      keywords: {
        keyword: "addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
        built_in: "addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
        type: "boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
        literal: "true false nothing"
      },
      illegal: "//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",
      contains: [n, r, c, l, d, _, u, {
        className: "meta",
        begin: /[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
        end: /$/,
        keywords: {
          keyword: "const disable else elseif enable end externalsource if region then"
        },
        contains: [u]
      }]
    };
  }
  Mx.exports = bz;
});
var kx = f(($6, Lx) => {
  function Cz(t) {
    let e = t.regex,
      n = ["lcase", "month", "vartype", "instrrev", "ubound", "setlocale", "getobject", "rgb", "getref", "string", "weekdayname", "rnd", "dateadd", "monthname", "now", "day", "minute", "isarray", "cbool", "round", "formatcurrency", "conversions", "csng", "timevalue", "second", "year", "space", "abs", "clng", "timeserial", "fixs", "len", "asc", "isempty", "maths", "dateserial", "atn", "timer", "isobject", "filter", "weekday", "datevalue", "ccur", "isdate", "instr", "datediff", "formatdatetime", "replace", "isnull", "right", "sgn", "array", "snumeric", "log", "cdbl", "hex", "chr", "lbound", "msgbox", "ucase", "getlocale", "cos", "cdate", "cbyte", "rtrim", "join", "hour", "oct", "typename", "trim", "strcomp", "int", "createobject", "loadpicture", "tan", "formatnumber", "mid", "split", "cint", "sin", "datepart", "ltrim", "sqr", "time", "derived", "eval", "date", "formatpercent", "exp", "inputbox", "left", "ascw", "chrw", "regexp", "cstr", "err"],
      r = ["server", "response", "request", "scriptengine", "scriptenginebuildversion", "scriptengineminorversion", "scriptenginemajorversion"],
      i = {
        begin: e.concat(e.either(...n), "\\s*\\("),
        relevance: 0,
        keywords: {
          built_in: n
        }
      };
    return {
      name: "VBScript",
      aliases: ["vbs"],
      case_insensitive: !0,
      keywords: {
        keyword: ["call", "class", "const", "dim", "do", "loop", "erase", "execute", "executeglobal", "exit", "for", "each", "next", "function", "if", "then", "else", "on", "error", "option", "explicit", "new", "private", "property", "let", "get", "public", "randomize", "redim", "rem", "select", "case", "set", "stop", "sub", "while", "wend", "with", "end", "to", "elseif", "is", "or", "xor", "and", "not", "class_initialize", "class_terminate", "default", "preserve", "in", "me", "byval", "byref", "step", "resume", "goto"],
        built_in: r,
        literal: ["true", "false", "null", "nothing", "empty"]
      },
      illegal: "//",
      contains: [i, t.inherit(t.QUOTE_STRING_MODE, {
        contains: [{
          begin: '""'
        }]
      }), t.COMMENT(/'/, /$/, {
        relevance: 0
      }), t.C_NUMBER_MODE]
    };
  }
  Lx.exports = Cz;
});
var Ux = f((W6, Fx) => {
  function vz(t) {
    return {
      name: "VBScript in HTML",
      subLanguage: "xml",
      contains: [{
        begin: "<%",
        end: "%>",
        subLanguage: "vbscript"
      }]
    };
  }
  Fx.exports = vz;
});
var qx = f((z6, Bx) => {
  function Rz(t) {
    let e = t.regex,
      n = {
        $pattern: /\$?[\w]+(\$[\w]+)*/,
        keyword: ["accept_on", "alias", "always", "always_comb", "always_ff", "always_latch", "and", "assert", "assign", "assume", "automatic", "before", "begin", "bind", "bins", "binsof", "bit", "break", "buf|0", "bufif0", "bufif1", "byte", "case", "casex", "casez", "cell", "chandle", "checker", "class", "clocking", "cmos", "config", "const", "constraint", "context", "continue", "cover", "covergroup", "coverpoint", "cross", "deassign", "default", "defparam", "design", "disable", "dist", "do", "edge", "else", "end", "endcase", "endchecker", "endclass", "endclocking", "endconfig", "endfunction", "endgenerate", "endgroup", "endinterface", "endmodule", "endpackage", "endprimitive", "endprogram", "endproperty", "endspecify", "endsequence", "endtable", "endtask", "enum", "event", "eventually", "expect", "export", "extends", "extern", "final", "first_match", "for", "force", "foreach", "forever", "fork", "forkjoin", "function", "generate|5", "genvar", "global", "highz0", "highz1", "if", "iff", "ifnone", "ignore_bins", "illegal_bins", "implements", "implies", "import", "incdir", "include", "initial", "inout", "input", "inside", "instance", "int", "integer", "interconnect", "interface", "intersect", "join", "join_any", "join_none", "large", "let", "liblist", "library", "local", "localparam", "logic", "longint", "macromodule", "matches", "medium", "modport", "module", "nand", "negedge", "nettype", "new", "nexttime", "nmos", "nor", "noshowcancelled", "not", "notif0", "notif1", "or", "output", "package", "packed", "parameter", "pmos", "posedge", "primitive", "priority", "program", "property", "protected", "pull0", "pull1", "pulldown", "pullup", "pulsestyle_ondetect", "pulsestyle_onevent", "pure", "rand", "randc", "randcase", "randsequence", "rcmos", "real", "realtime", "ref", "reg", "reject_on", "release", "repeat", "restrict", "return", "rnmos", "rpmos", "rtran", "rtranif0", "rtranif1", "s_always", "s_eventually", "s_nexttime", "s_until", "s_until_with", "scalared", "sequence", "shortint", "shortreal", "showcancelled", "signed", "small", "soft", "solve", "specify", "specparam", "static", "string", "strong", "strong0", "strong1", "struct", "super", "supply0", "supply1", "sync_accept_on", "sync_reject_on", "table", "tagged", "task", "this", "throughout", "time", "timeprecision", "timeunit", "tran", "tranif0", "tranif1", "tri", "tri0", "tri1", "triand", "trior", "trireg", "type", "typedef", "union", "unique", "unique0", "unsigned", "until", "until_with", "untyped", "use", "uwire", "var", "vectored", "virtual", "void", "wait", "wait_order", "wand", "weak", "weak0", "weak1", "while", "wildcard", "wire", "with", "within", "wor", "xnor", "xor"],
        literal: ["null"],
        built_in: ["$finish", "$stop", "$exit", "$fatal", "$error", "$warning", "$info", "$realtime", "$time", "$printtimescale", "$bitstoreal", "$bitstoshortreal", "$itor", "$signed", "$cast", "$bits", "$stime", "$timeformat", "$realtobits", "$shortrealtobits", "$rtoi", "$unsigned", "$asserton", "$assertkill", "$assertpasson", "$assertfailon", "$assertnonvacuouson", "$assertoff", "$assertcontrol", "$assertpassoff", "$assertfailoff", "$assertvacuousoff", "$isunbounded", "$sampled", "$fell", "$changed", "$past_gclk", "$fell_gclk", "$changed_gclk", "$rising_gclk", "$steady_gclk", "$coverage_control", "$coverage_get", "$coverage_save", "$set_coverage_db_name", "$rose", "$stable", "$past", "$rose_gclk", "$stable_gclk", "$future_gclk", "$falling_gclk", "$changing_gclk", "$display", "$coverage_get_max", "$coverage_merge", "$get_coverage", "$load_coverage_db", "$typename", "$unpacked_dimensions", "$left", "$low", "$increment", "$clog2", "$ln", "$log10", "$exp", "$sqrt", "$pow", "$floor", "$ceil", "$sin", "$cos", "$tan", "$countbits", "$onehot", "$isunknown", "$fatal", "$warning", "$dimensions", "$right", "$high", "$size", "$asin", "$acos", "$atan", "$atan2", "$hypot", "$sinh", "$cosh", "$tanh", "$asinh", "$acosh", "$atanh", "$countones", "$onehot0", "$error", "$info", "$random", "$dist_chi_square", "$dist_erlang", "$dist_exponential", "$dist_normal", "$dist_poisson", "$dist_t", "$dist_uniform", "$q_initialize", "$q_remove", "$q_exam", "$async$and$array", "$async$nand$array", "$async$or$array", "$async$nor$array", "$sync$and$array", "$sync$nand$array", "$sync$or$array", "$sync$nor$array", "$q_add", "$q_full", "$psprintf", "$async$and$plane", "$async$nand$plane", "$async$or$plane", "$async$nor$plane", "$sync$and$plane", "$sync$nand$plane", "$sync$or$plane", "$sync$nor$plane", "$system", "$display", "$displayb", "$displayh", "$displayo", "$strobe", "$strobeb", "$strobeh", "$strobeo", "$write", "$readmemb", "$readmemh", "$writememh", "$value$plusargs", "$dumpvars", "$dumpon", "$dumplimit", "$dumpports", "$dumpportson", "$dumpportslimit", "$writeb", "$writeh", "$writeo", "$monitor", "$monitorb", "$monitorh", "$monitoro", "$writememb", "$dumpfile", "$dumpoff", "$dumpall", "$dumpflush", "$dumpportsoff", "$dumpportsall", "$dumpportsflush", "$fclose", "$fdisplay", "$fdisplayb", "$fdisplayh", "$fdisplayo", "$fstrobe", "$fstrobeb", "$fstrobeh", "$fstrobeo", "$swrite", "$swriteb", "$swriteh", "$swriteo", "$fscanf", "$fread", "$fseek", "$fflush", "$feof", "$fopen", "$fwrite", "$fwriteb", "$fwriteh", "$fwriteo", "$fmonitor", "$fmonitorb", "$fmonitorh", "$fmonitoro", "$sformat", "$sformatf", "$fgetc", "$ungetc", "$fgets", "$sscanf", "$rewind", "$ftell", "$ferror"]
      },
      r = ["__FILE__", "__LINE__"],
      i = ["begin_keywords", "celldefine", "default_nettype", "default_decay_time", "default_trireg_strength", "define", "delay_mode_distributed", "delay_mode_path", "delay_mode_unit", "delay_mode_zero", "else", "elsif", "end_keywords", "endcelldefine", "endif", "ifdef", "ifndef", "include", "line", "nounconnected_drive", "pragma", "resetall", "timescale", "unconnected_drive", "undef", "undefineall"];
    return {
      name: "Verilog",
      aliases: ["v", "sv", "svh"],
      case_insensitive: !1,
      keywords: n,
      contains: [t.C_BLOCK_COMMENT_MODE, t.C_LINE_COMMENT_MODE, t.QUOTE_STRING_MODE, {
        scope: "number",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [{
          begin: /\b((\d+'([bhodBHOD]))[0-9xzXZa-fA-F_]+)/
        }, {
          begin: /\B(('([bhodBHOD]))[0-9xzXZa-fA-F_]+)/
        }, {
          begin: /\b[0-9][0-9_]*/,
          relevance: 0
        }]
      }, {
        scope: "variable",
        variants: [{
          begin: "#\\((?!parameter).+\\)"
        }, {
          begin: "\\.\\w+",
          relevance: 0
        }]
      }, {
        scope: "variable.constant",
        match: e.concat(/`/, e.either(...r))
      }, {
        scope: "meta",
        begin: e.concat(/`/, e.either(...i)),
        end: /$|\/\/|\/\*/,
        returnEnd: !0,
        keywords: i
      }]
    };
  }
  Bx.exports = Rz;
});
var Yx = f((K6, Gx) => {
  function yz(t) {
    let e = "\\d(_|\\d)*",
      n = "[eE][-+]?" + e,
      r = e + "(\\." + e + ")?(" + n + ")?",
      i = "\\w+",
      a = "\\b(" + (e + "#" + i + "(\\." + i + ")?#(" + n + ")?") + "|" + r + ")";
    return {
      name: "VHDL",
      case_insensitive: !0,
      keywords: {
        keyword: ["abs", "access", "after", "alias", "all", "and", "architecture", "array", "assert", "assume", "assume_guarantee", "attribute", "begin", "block", "body", "buffer", "bus", "case", "component", "configuration", "constant", "context", "cover", "disconnect", "downto", "default", "else", "elsif", "end", "entity", "exit", "fairness", "file", "for", "force", "function", "generate", "generic", "group", "guarded", "if", "impure", "in", "inertial", "inout", "is", "label", "library", "linkage", "literal", "loop", "map", "mod", "nand", "new", "next", "nor", "not", "null", "of", "on", "open", "or", "others", "out", "package", "parameter", "port", "postponed", "procedure", "process", "property", "protected", "pure", "range", "record", "register", "reject", "release", "rem", "report", "restrict", "restrict_guarantee", "return", "rol", "ror", "select", "sequence", "severity", "shared", "signal", "sla", "sll", "sra", "srl", "strong", "subtype", "then", "to", "transport", "type", "unaffected", "units", "until", "use", "variable", "view", "vmode", "vprop", "vunit", "wait", "when", "while", "with", "xnor", "xor"],
        built_in: ["boolean", "bit", "character", "integer", "time", "delay_length", "natural", "positive", "string", "bit_vector", "file_open_kind", "file_open_status", "std_logic", "std_logic_vector", "unsigned", "signed", "boolean_vector", "integer_vector", "std_ulogic", "std_ulogic_vector", "unresolved_unsigned", "u_unsigned", "unresolved_signed", "u_signed", "real_vector", "time_vector"],
        literal: ["false", "true", "note", "warning", "error", "failure", "line", "text", "side", "width"]
      },
      illegal: /\{/,
      contains: [t.C_BLOCK_COMMENT_MODE, t.COMMENT("--", "$"), t.QUOTE_STRING_MODE, {
        className: "number",
        begin: a,
        relevance: 0
      }, {
        className: "string",
        begin: "'(U|X|0|1|Z|W|L|H|-)'",
        contains: [t.BACKSLASH_ESCAPE]
      }, {
        className: "symbol",
        begin: "'[A-Za-z](_?[A-Za-z0-9])*",
        contains: [t.BACKSLASH_ESCAPE]
      }]
    };
  }
  Gx.exports = yz;
});