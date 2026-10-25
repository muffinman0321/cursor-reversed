var cI = f((YZ, sI) => {
  function kV(t) {
    let o = {
      keyword: ["break", "case", "chan", "const", "continue", "default", "defer", "else", "fallthrough", "for", "func", "go", "goto", "if", "import", "interface", "map", "package", "range", "return", "select", "struct", "switch", "type", "var"],
      type: ["bool", "byte", "complex64", "complex128", "error", "float32", "float64", "int8", "int16", "int32", "int64", "string", "uint8", "uint16", "uint32", "uint64", "int", "uint", "uintptr", "rune"],
      literal: ["true", "false", "iota", "nil"],
      built_in: ["append", "cap", "close", "complex", "copy", "imag", "len", "make", "new", "panic", "print", "println", "real", "recover", "delete"]
    };
    return {
      name: "Go",
      aliases: ["golang"],
      keywords: o,
      illegal: "</",
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "string",
        variants: [t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, {
          begin: "`",
          end: "`"
        }]
      }, {
        className: "number",
        variants: [{
          begin: t.C_NUMBER_RE + "[i]",
          relevance: 1
        }, t.C_NUMBER_MODE]
      }, {
        begin: /:=/
      }, {
        className: "function",
        beginKeywords: "func",
        end: "\\s*(\\{|$)",
        excludeEnd: !0,
        contains: [t.TITLE_MODE, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          endsParent: !0,
          keywords: o,
          illegal: /["']/
        }]
      }]
    };
  }
  sI.exports = kV;
});
var dI = f((HZ, lI) => {
  function FV(t) {
    return {
      name: "Golo",
      keywords: {
        keyword: ["println", "readln", "print", "import", "module", "function", "local", "return", "let", "var", "while", "for", "foreach", "times", "in", "case", "when", "match", "with", "break", "continue", "augment", "augmentation", "each", "find", "filter", "reduce", "if", "then", "else", "otherwise", "try", "catch", "finally", "raise", "throw", "orIfNull", "DynamicObject|10", "DynamicVariable", "struct", "Observable", "map", "set", "vector", "list", "array"],
        literal: ["true", "false", "null"]
      },
      contains: [t.HASH_COMMENT_MODE, t.QUOTE_STRING_MODE, t.C_NUMBER_MODE, {
        className: "meta",
        begin: "@[A-Za-z]+"
      }]
    };
  }
  lI.exports = FV;
});
var _I = f((VZ, uI) => {
  function UV(t) {
    return {
      name: "Gradle",
      case_insensitive: !0,
      keywords: ["task", "project", "allprojects", "subprojects", "artifacts", "buildscript", "configurations", "dependencies", "repositories", "sourceSets", "description", "delete", "from", "into", "include", "exclude", "source", "classpath", "destinationDir", "includes", "options", "sourceCompatibility", "targetCompatibility", "group", "flatDir", "doLast", "doFirst", "flatten", "todir", "fromdir", "ant", "def", "abstract", "break", "case", "catch", "continue", "default", "do", "else", "extends", "final", "finally", "for", "if", "implements", "instanceof", "native", "new", "private", "protected", "public", "return", "static", "switch", "synchronized", "throw", "throws", "transient", "try", "volatile", "while", "strictfp", "package", "import", "false", "null", "super", "this", "true", "antlrtask", "checkstyle", "codenarc", "copy", "boolean", "byte", "char", "class", "double", "float", "int", "interface", "long", "short", "void", "compile", "runTime", "file", "fileTree", "abs", "any", "append", "asList", "asWritable", "call", "collect", "compareTo", "count", "div", "dump", "each", "eachByte", "eachFile", "eachLine", "every", "find", "findAll", "flatten", "getAt", "getErr", "getIn", "getOut", "getText", "grep", "immutable", "inject", "inspect", "intersect", "invokeMethods", "isCase", "join", "leftShift", "minus", "multiply", "newInputStream", "newOutputStream", "newPrintWriter", "newReader", "newWriter", "next", "plus", "pop", "power", "previous", "print", "println", "push", "putAt", "read", "readBytes", "readLines", "reverse", "reverseEach", "round", "size", "sort", "splitEachLine", "step", "subMap", "times", "toInteger", "toList", "tokenize", "upto", "waitForOrKill", "withPrintWriter", "withReader", "withStream", "withWriter", "withWriterAppend", "write", "writeLine"],
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, t.NUMBER_MODE, t.REGEXP_MODE]
    };
  }
  uI.exports = UV;
});
var mI = f(($Z, pI) => {
  function BV(t) {
    let e = t.regex,
      n = /[_A-Za-z][_0-9A-Za-z]*/;
    return {
      name: "GraphQL",
      aliases: ["gql"],
      case_insensitive: !0,
      disableAutodetect: !1,
      keywords: {
        keyword: ["query", "mutation", "subscription", "type", "input", "schema", "directive", "interface", "union", "scalar", "fragment", "enum", "on"],
        literal: ["true", "false", "null"]
      },
      contains: [t.HASH_COMMENT_MODE, t.QUOTE_STRING_MODE, t.NUMBER_MODE, {
        scope: "punctuation",
        match: /[.]{3}/,
        relevance: 0
      }, {
        scope: "punctuation",
        begin: /[\!\(\)\:\=\[\]\{\|\}]{1}/,
        relevance: 0
      }, {
        scope: "variable",
        begin: /\$/,
        end: /\W/,
        excludeEnd: !0,
        relevance: 0
      }, {
        scope: "meta",
        match: /@\w+/,
        excludeEnd: !0
      }, {
        scope: "symbol",
        begin: e.concat(n, e.lookahead(/\s*:/)),
        relevance: 0
      }],
      illegal: [/[;<']/, /BEGIN/]
    };
  }
  pI.exports = BV;
});
var fI = f((WZ, gI) => {
  function Ef(t, e = {}) {
    return e.variants = t, e;
  }
  function qV(t) {
    let e = t.regex,
      n = "[A-Za-z0-9_$]+",
      r = Ef([t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.COMMENT("/\\*\\*", "\\*/", {
        relevance: 0,
        contains: [{
          begin: /\w+@/,
          relevance: 0
        }, {
          className: "doctag",
          begin: "@[A-Za-z]+"
        }]
      })]),
      i = {
        className: "regexp",
        begin: /~?\/[^\/\n]+\//,
        contains: [t.BACKSLASH_ESCAPE]
      },
      o = Ef([t.BINARY_NUMBER_MODE, t.C_NUMBER_MODE]),
      a = Ef([{
        begin: /"""/,
        end: /"""/
      }, {
        begin: /'''/,
        end: /'''/
      }, {
        begin: "\\$/",
        end: "/\\$",
        relevance: 10
      }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE], {
        className: "string"
      }),
      s = {
        match: [/(class|interface|trait|enum|record|extends|implements)/, /\s+/, t.UNDERSCORE_IDENT_RE],
        scope: {
          1: "keyword",
          3: "title.class"
        }
      };
    return {
      name: "Groovy",
      keywords: {
        "variable.language": "this super",
        literal: "true false null",
        type: ["byte", "short", "char", "int", "long", "boolean", "float", "double", "void"],
        keyword: ["def", "as", "in", "assert", "trait", "abstract", "static", "volatile", "transient", "public", "private", "protected", "synchronized", "final", "class", "interface", "enum", "if", "else", "for", "while", "switch", "case", "break", "default", "continue", "throw", "throws", "try", "catch", "finally", "implements", "extends", "new", "import", "package", "return", "instanceof", "var"]
      },
      contains: [t.SHEBANG({
        binary: "groovy",
        relevance: 10
      }), r, a, i, o, s, {
        className: "meta",
        begin: "@[A-Za-z]+",
        relevance: 0
      }, {
        className: "attr",
        begin: n + "[ 	]*:",
        relevance: 0
      }, {
        begin: /\?/,
        end: /:/,
        relevance: 0,
        contains: [r, a, i, o, "self"]
      }, {
        className: "symbol",
        begin: "^[ 	]*" + e.lookahead(n + ":"),
        excludeBegin: !0,
        end: n + ":",
        relevance: 0
      }],
      illegal: /#|<\//
    };
  }
  gI.exports = qV;
});
var SI = f((zZ, EI) => {
  function GV(t) {
    return {
      name: "HAML",
      case_insensitive: !0,
      contains: [{
        className: "meta",
        begin: "^!!!( (5|1\\.1|Strict|Frameset|Basic|Mobile|RDFa|XML\\b.*))?$",
        relevance: 10
      }, t.COMMENT("^\\s*(!=#|=#|-#|/).*$", null, {
        relevance: 0
      }), {
        begin: "^\\s*(-|=|!=)(?!#)",
        end: /$/,
        subLanguage: "ruby",
        excludeBegin: !0,
        excludeEnd: !0
      }, {
        className: "tag",
        begin: "^\\s*%",
        contains: [{
          className: "selector-tag",
          begin: "\\w+"
        }, {
          className: "selector-id",
          begin: "#[\\w-]+"
        }, {
          className: "selector-class",
          begin: "\\.[\\w-]+"
        }, {
          begin: /\{\s*/,
          end: /\s*\}/,
          contains: [{
            begin: ":\\w+\\s*=>",
            end: ",\\s+",
            returnBegin: !0,
            endsWithParent: !0,
            contains: [{
              className: "attr",
              begin: ":\\w+"
            }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, {
              begin: "\\w+",
              relevance: 0
            }]
          }]
        }, {
          begin: "\\(\\s*",
          end: "\\s*\\)",
          excludeEnd: !0,
          contains: [{
            begin: "\\w+\\s*=",
            end: "\\s+",
            returnBegin: !0,
            endsWithParent: !0,
            contains: [{
              className: "attr",
              begin: "\\w+",
              relevance: 0
            }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, {
              begin: "\\w+",
              relevance: 0
            }]
          }]
        }]
      }, {
        begin: "^\\s*[=~]\\s*"
      }, {
        begin: /#\{/,
        end: /\}/,
        subLanguage: "ruby",
        excludeBegin: !0,
        excludeEnd: !0
      }]
    };
  }
  EI.exports = GV;
});
var TI = f((KZ, hI) => {
  function YV(t) {
    let e = t.regex,
      n = {
        $pattern: /[\w.\/]+/,
        built_in: ["action", "bindattr", "collection", "component", "concat", "debugger", "each", "each-in", "get", "hash", "if", "in", "input", "link-to", "loc", "log", "lookup", "mut", "outlet", "partial", "query-params", "render", "template", "textarea", "unbound", "unless", "view", "with", "yield"]
      },
      r = {
        $pattern: /[\w.\/]+/,
        literal: ["true", "false", "undefined", "null"]
      },
      i = /""|"[^"]+"/,
      o = /''|'[^']+'/,
      a = /\[\]|\[[^\]]+\]/,
      s = /[^\s!"#%&'()*+,.\/;<=>@\[\\\]^`{|}~]+/,
      c = /(\.|\/)/,
      l = e.either(i, o, a, s),
      d = e.concat(e.optional(/\.|\.\/|\//), l, e.anyNumberOfTimes(e.concat(c, l))),
      _ = e.concat("(", a, "|", s, ")(?==)"),
      u = {
        begin: d
      },
      p = t.inherit(u, {
        keywords: r
      }),
      g = {
        begin: /\(/,
        end: /\)/
      },
      S = {
        className: "attr",
        begin: _,
        relevance: 0,
        starts: {
          begin: /=/,
          end: /=/,
          starts: {
            contains: [t.NUMBER_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, p, g]
          }
        }
      },
      T = {
        begin: /as\s+\|/,
        keywords: {
          keyword: "as"
        },
        end: /\|/,
        contains: [{
          begin: /\w+/
        }]
      },
      N = {
        contains: [t.NUMBER_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, T, S, p, g],
        returnEnd: !0
      },
      v = t.inherit(u, {
        className: "name",
        keywords: n,
        starts: t.inherit(N, {
          end: /\)/
        })
      });
    g.contains = [v];
    let y = t.inherit(u, {
        keywords: n,
        className: "name",
        starts: t.inherit(N, {
          end: /\}\}/
        })
      }),
      A = t.inherit(u, {
        keywords: n,
        className: "name"
      }),
      P = t.inherit(u, {
        className: "name",
        keywords: n,
        starts: t.inherit(N, {
          end: /\}\}/
        })
      });
    return {
      name: "Handlebars",
      aliases: ["hbs", "html.hbs", "html.handlebars", "htmlbars"],
      case_insensitive: !0,
      subLanguage: "xml",
      contains: [{
        begin: /\\\{\{/,
        skip: !0
      }, {
        begin: /\\\\(?=\{\{)/,
        skip: !0
      }, t.COMMENT(/\{\{!--/, /--\}\}/), t.COMMENT(/\{\{!/, /\}\}/), {
        className: "template-tag",
        begin: /\{\{\{\{(?!\/)/,
        end: /\}\}\}\}/,
        contains: [y],
        starts: {
          end: /\{\{\{\{\//,
          returnEnd: !0,
          subLanguage: "xml"
        }
      }, {
        className: "template-tag",
        begin: /\{\{\{\{\//,
        end: /\}\}\}\}/,
        contains: [A]
      }, {
        className: "template-tag",
        begin: /\{\{#/,
        end: /\}\}/,
        contains: [y]
      }, {
        className: "template-tag",
        begin: /\{\{(?=else\}\})/,
        end: /\}\}/,
        keywords: "else"
      }, {
        className: "template-tag",
        begin: /\{\{(?=else if)/,
        end: /\}\}/,
        keywords: "else if"
      }, {
        className: "template-tag",
        begin: /\{\{\//,
        end: /\}\}/,
        contains: [A]
      }, {
        className: "template-variable",
        begin: /\{\{\{/,
        end: /\}\}\}/,
        contains: [P]
      }, {
        className: "template-variable",
        begin: /\{\{/,
        end: /\}\}/,
        contains: [P]
      }]
    };
  }
  hI.exports = YV;
});
var CI = f((QZ, bI) => {
  function HV(t) {
    let e = "([0-9]_*)+",
      n = "([0-9a-fA-F]_*)+",
      r = "([01]_*)+",
      i = "([0-7]_*)+",
      c = "([!#$%&*+.\\/<=>?@\\\\^~-]|(?!([(),;\\[\\]`|{}]|[_:\"']))(\\p{S}|\\p{P}))",
      l = {
        variants: [t.COMMENT("--+", "$"), t.COMMENT(/\{-/, /-\}/, {
          contains: ["self"]
        })]
      },
      d = {
        className: "meta",
        begin: /\{-#/,
        end: /#-\}/
      },
      _ = {
        className: "meta",
        begin: "^#",
        end: "$"
      },
      u = {
        className: "type",
        begin: "\\b[A-Z][\\w']*",
        relevance: 0
      },
      p = {
        begin: "\\(",
        end: "\\)",
        illegal: '"',
        contains: [d, _, {
          className: "type",
          begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
        }, t.inherit(t.TITLE_MODE, {
          begin: "[_a-z][\\w']*"
        }), l]
      },
      g = {
        begin: /\{/,
        end: /\}/,
        contains: p.contains
      },
      S = {
        className: "number",
        relevance: 0,
        variants: [{
          match: `\\b(${e})(\\.(${e}))?([eE][+-]?(${e}))?\\b`
        }, {
          match: `\\b0[xX]_*(${n})(\\.(${n}))?([pP][+-]?(${e}))?\\b`
        }, {
          match: `\\b0[oO](${i})\\b`
        }, {
          match: `\\b0[bB](${r})\\b`
        }]
      };
    return {
      name: "Haskell",
      aliases: ["hs"],
      keywords: "let in if then else case of where do module import hiding qualified type data newtype deriving class instance as default infix infixl infixr foreign export ccall stdcall cplusplus jvm dotnet safe unsafe family forall mdo proc rec",
      unicodeRegex: !0,
      contains: [{
        beginKeywords: "module",
        end: "where",
        keywords: "module where",
        contains: [p, l],
        illegal: "\\W\\.|;"
      }, {
        begin: "\\bimport\\b",
        end: "$",
        keywords: "import qualified as hiding",
        contains: [p, l],
        illegal: "\\W\\.|;"
      }, {
        className: "class",
        begin: "^(\\s*)?(class|instance)\\b",
        end: "where",
        keywords: "class family instance where",
        contains: [u, p, l]
      }, {
        className: "class",
        begin: "\\b(data|(new)?type)\\b",
        end: "$",
        keywords: "data family type newtype deriving",
        contains: [d, u, p, g, l]
      }, {
        beginKeywords: "default",
        end: "$",
        contains: [u, p, l]
      }, {
        beginKeywords: "infix infixl infixr",
        end: "$",
        contains: [t.C_NUMBER_MODE, l]
      }, {
        begin: "\\bforeign\\b",
        end: "$",
        keywords: "foreign import export ccall stdcall cplusplus jvm dotnet safe unsafe",
        contains: [u, t.QUOTE_STRING_MODE, l]
      }, {
        className: "meta",
        begin: "#!\\/usr\\/bin\\/env runhaskell",
        end: "$"
      }, d, _, {
        scope: "string",
        begin: /'(?=\\?.')/,
        end: /'/,
        contains: [{
          scope: "char.escape",
          match: /\\./
        }]
      }, t.QUOTE_STRING_MODE, S, u, t.inherit(t.TITLE_MODE, {
        begin: "^[_a-z][\\w']*"
      }), {
        begin: `(?!-)${c}--+|--+(?!-)${c}`
      }, l, {
        begin: "->|<-"
      }]
    };
  }
  bI.exports = HV;
});
var RI = f((XZ, vI) => {
  function VV(t) {
    let e = "[a-zA-Z_$][a-zA-Z0-9_$]*",
      n = /(-?)(\b0[xX][a-fA-F0-9_]+|(\b\d+(\.[\d_]*)?|\.[\d_]+)(([eE][-+]?\d+)|i32|u32|i64|f64)?)/;
    return {
      name: "Haxe",
      aliases: ["hx"],
      keywords: {
        keyword: "abstract break case cast catch continue default do dynamic else enum extern final for function here if import in inline is macro never new override package private get set public return static super switch this throw trace try typedef untyped using var while " + "Int Float String Bool Dynamic Void Array ",
        built_in: "trace this",
        literal: "true false null _"
      },
      contains: [{
        className: "string",
        begin: "'",
        end: "'",
        contains: [t.BACKSLASH_ESCAPE, {
          className: "subst",
          begin: /\$\{/,
          end: /\}/
        }, {
          className: "subst",
          begin: /\$/,
          end: /\W\}/
        }]
      }, t.QUOTE_STRING_MODE, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "number",
        begin: n,
        relevance: 0
      }, {
        className: "variable",
        begin: "\\$" + e
      }, {
        className: "meta",
        begin: /@:?/,
        end: /\(|$/,
        excludeEnd: !0
      }, {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: {
          keyword: "if else elseif end error"
        }
      }, {
        className: "type",
        begin: /:[ \t]*/,
        end: /[^A-Za-z0-9_ \t\->]/,
        excludeBegin: !0,
        excludeEnd: !0,
        relevance: 0
      }, {
        className: "type",
        begin: /:[ \t]*/,
        end: /\W/,
        excludeBegin: !0,
        excludeEnd: !0
      }, {
        className: "type",
        begin: /new */,
        end: /\W/,
        excludeBegin: !0,
        excludeEnd: !0
      }, {
        className: "title.class",
        beginKeywords: "enum",
        end: /\{/,
        contains: [t.TITLE_MODE]
      }, {
        className: "title.class",
        begin: "\\babstract\\b(?=\\s*" + t.IDENT_RE + "\\s*\\()",
        end: /[\{$]/,
        contains: [{
          className: "type",
          begin: /\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0
        }, {
          className: "type",
          begin: /from +/,
          end: /\W/,
          excludeBegin: !0,
          excludeEnd: !0
        }, {
          className: "type",
          begin: /to +/,
          end: /\W/,
          excludeBegin: !0,
          excludeEnd: !0
        }, t.TITLE_MODE],
        keywords: {
          keyword: "abstract from to"
        }
      }, {
        className: "title.class",
        begin: /\b(class|interface) +/,
        end: /[\{$]/,
        excludeEnd: !0,
        keywords: "class interface",
        contains: [{
          className: "keyword",
          begin: /\b(extends|implements) +/,
          keywords: "extends implements",
          contains: [{
            className: "type",
            begin: t.IDENT_RE,
            relevance: 0
          }]
        }, t.TITLE_MODE]
      }, {
        className: "title.function",
        beginKeywords: "function",
        end: /\(/,
        excludeEnd: !0,
        illegal: /\S/,
        contains: [t.TITLE_MODE]
      }],
      illegal: /<\//
    };
  }
  vI.exports = VV;
});
var OI = f((ZZ, yI) => {
  function $V(t) {
    return {
      name: "HSP",
      case_insensitive: !0,
      keywords: {
        $pattern: /[\w._]+/,
        keyword: "goto gosub return break repeat loop continue wait await dim sdim foreach dimtype dup dupptr end stop newmod delmod mref run exgoto on mcall assert logmes newlab resume yield onexit onerror onkey onclick oncmd exist delete mkdir chdir dirlist bload bsave bcopy memfile if else poke wpoke lpoke getstr chdpm memexpand memcpy memset notesel noteadd notedel noteload notesave randomize noteunsel noteget split strrep setease button chgdisp exec dialog mmload mmplay mmstop mci pset pget syscolor mes print title pos circle cls font sysfont objsize picload color palcolor palette redraw width gsel gcopy gzoom gmode bmpsave hsvcolor getkey listbox chkbox combox input mesbox buffer screen bgscr mouse objsel groll line clrobj boxf objprm objmode stick grect grotate gsquare gradf objimage objskip objenable celload celdiv celput newcom querycom delcom cnvstow comres axobj winobj sendmsg comevent comevarg sarrayconv callfunc cnvwtos comevdisp libptr system hspstat hspver stat cnt err strsize looplev sublev iparam wparam lparam refstr refdval int rnd strlen length length2 length3 length4 vartype gettime peek wpeek lpeek varptr varuse noteinfo instr abs limit getease str strmid strf getpath strtrim sin cos tan atan sqrt double absf expf logf limitf powf geteasef mousex mousey mousew hwnd hinstance hdc ginfo objinfo dirinfo sysinfo thismod __hspver__ __hsp30__ __date__ __time__ __line__ __file__ _debug __hspdef__ and or xor not screen_normal screen_palette screen_hide screen_fixedsize screen_tool screen_frame gmode_gdi gmode_mem gmode_rgb0 gmode_alpha gmode_rgb0alpha gmode_add gmode_sub gmode_pixela ginfo_mx ginfo_my ginfo_act ginfo_sel ginfo_wx1 ginfo_wy1 ginfo_wx2 ginfo_wy2 ginfo_vx ginfo_vy ginfo_sizex ginfo_sizey ginfo_winx ginfo_winy ginfo_mesx ginfo_mesy ginfo_r ginfo_g ginfo_b ginfo_paluse ginfo_dispx ginfo_dispy ginfo_cx ginfo_cy ginfo_intid ginfo_newid ginfo_sx ginfo_sy objinfo_mode objinfo_bmscr objinfo_hwnd notemax notesize dir_cur dir_exe dir_win dir_sys dir_cmdline dir_desktop dir_mydoc dir_tv font_normal font_bold font_italic font_underline font_strikeout font_antialias objmode_normal objmode_guifont objmode_usefont gsquare_grad msgothic msmincho do until while wend for next _break _continue switch case default swbreak swend ddim ldim alloc m_pi rad2deg deg2rad ease_linear ease_quad_in ease_quad_out ease_quad_inout ease_cubic_in ease_cubic_out ease_cubic_inout ease_quartic_in ease_quartic_out ease_quartic_inout ease_bounce_in ease_bounce_out ease_bounce_inout ease_shake_in ease_shake_out ease_shake_inout ease_loop"
      },
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, {
        className: "string",
        begin: /\{"/,
        end: /"\}/,
        contains: [t.BACKSLASH_ESCAPE]
      }, t.COMMENT(";", "$", {
        relevance: 0
      }), {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: {
          keyword: "addion cfunc cmd cmpopt comfunc const defcfunc deffunc define else endif enum epack func global if ifdef ifndef include modcfunc modfunc modinit modterm module pack packopt regcmd runtime undef usecom uselib"
        },
        contains: [t.inherit(t.QUOTE_STRING_MODE, {
          className: "string"
        }), t.NUMBER_MODE, t.C_NUMBER_MODE, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE]
      }, {
        className: "symbol",
        begin: "^\\*(\\w+|@)"
      }, t.NUMBER_MODE, t.C_NUMBER_MODE]
    };
  }
  yI.exports = $V;
});
var II = f((jZ, NI) => {
  function WV(t) {
    let e = t.regex,
      n = "HTTP/([32]|1\\.[01])",
      r = /[A-Za-z][A-Za-z0-9-]*/,
      i = {
        className: "attribute",
        begin: e.concat("^", r, "(?=\\:\\s)"),
        starts: {
          contains: [{
            className: "punctuation",
            begin: /: /,
            relevance: 0,
            starts: {
              end: "$",
              relevance: 0
            }
          }]
        }
      },
      o = [i, {
        begin: "\\n\\n",
        starts: {
          subLanguage: [],
          endsWithParent: !0
        }
      }];
    return {
      name: "HTTP",
      aliases: ["https"],
      illegal: /\S/,
      contains: [{
        begin: "^(?=" + n + " \\d{3})",
        end: /$/,
        contains: [{
          className: "meta",
          begin: n
        }, {
          className: "number",
          begin: "\\b\\d{3}\\b"
        }],
        starts: {
          end: /\b\B/,
          illegal: /\S/,
          contains: o
        }
      }, {
        begin: "(?=^[A-Z]+ (.*?) " + n + "$)",
        end: /$/,
        contains: [{
          className: "string",
          begin: " ",
          end: " ",
          excludeBegin: !0,
          excludeEnd: !0
        }, {
          className: "meta",
          begin: n
        }, {
          className: "keyword",
          begin: "[A-Z]+"
        }],
        starts: {
          end: /\b\B/,
          illegal: /\S/,
          contains: o
        }
      }, t.inherit(i, {
        relevance: 0
      })]
    };
  }
  NI.exports = WV;
});
var DI = f((JZ, AI) => {
  function zV(t) {
    let e = "a-zA-Z_\\-!.?+*=<>&#'",
      n = "[" + e + "][" + e + "0-9/;:]*",
      r = {
        $pattern: n,
        built_in: "!= % %= & &= * ** **= *= *map + += , --build-class-- --import-- -= . / // //= /= < << <<= <= = > >= >> >>= @ @= ^ ^= abs accumulate all and any ap-compose ap-dotimes ap-each ap-each-while ap-filter ap-first ap-if ap-last ap-map ap-map-when ap-pipe ap-reduce ap-reject apply as-> ascii assert assoc bin break butlast callable calling-module-name car case cdr chain chr coll? combinations compile compress cond cons cons? continue count curry cut cycle dec def default-method defclass defmacro defmacro-alias defmacro/g! defmain defmethod defmulti defn defn-alias defnc defnr defreader defseq del delattr delete-route dict-comp dir disassemble dispatch-reader-macro distinct divmod do doto drop drop-last drop-while empty? end-sequence eval eval-and-compile eval-when-compile even? every? except exec filter first flatten float? fn fnc fnr for for* format fraction genexpr gensym get getattr global globals group-by hasattr hash hex id identity if if* if-not if-python2 import in inc input instance? integer integer-char? integer? interleave interpose is is-coll is-cons is-empty is-even is-every is-float is-instance is-integer is-integer-char is-iterable is-iterator is-keyword is-neg is-none is-not is-numeric is-odd is-pos is-string is-symbol is-zero isinstance islice issubclass iter iterable? iterate iterator? keyword keyword? lambda last len let lif lif-not list* list-comp locals loop macro-error macroexpand macroexpand-1 macroexpand-all map max merge-with method-decorator min multi-decorator multicombinations name neg? next none? nonlocal not not-in not? nth numeric? oct odd? open or ord partition permutations pos? post-route postwalk pow prewalk print product profile/calls profile/cpu put-route quasiquote quote raise range read read-str recursive-replace reduce remove repeat repeatedly repr require rest round route route-with-methods rwm second seq set-comp setattr setv some sorted string string? sum switch symbol? take take-nth take-while tee try unless unquote unquote-splicing vars walk when while with with* with-decorator with-gensyms xi xor yield yield-from zero? zip zip-longest | |= ~"
      },
      i = "[-+]?\\d+(\\.\\d+)?",
      o = {
        begin: n,
        relevance: 0
      },
      a = {
        className: "number",
        begin: i,
        relevance: 0
      },
      s = t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null
      }),
      c = t.COMMENT(";", "$", {
        relevance: 0
      }),
      l = {
        className: "literal",
        begin: /\b([Tt]rue|[Ff]alse|nil|None)\b/
      },
      d = {
        begin: "[\\[\\{]",
        end: "[\\]\\}]",
        relevance: 0
      },
      _ = {
        className: "comment",
        begin: "\\^" + n
      },
      u = t.COMMENT("\\^\\{", "\\}"),
      p = {
        className: "symbol",
        begin: "[:]{1,2}" + n
      },
      g = {
        begin: "\\(",
        end: "\\)"
      },
      S = {
        endsWithParent: !0,
        relevance: 0
      },
      T = {
        className: "name",
        relevance: 0,
        keywords: r,
        begin: n,
        starts: S
      },
      N = [g, s, _, u, c, p, d, a, l, o];
    return g.contains = [t.COMMENT("comment", ""), T, S], S.contains = N, d.contains = N, {
      name: "Hy",
      aliases: ["hylang"],
      illegal: /\S/,
      contains: [t.SHEBANG(), g, s, _, u, c, p, d, a, l]
    };
  }
  AI.exports = zV;
});
var xI = f((ej, wI) => {
  function KV(t) {
    return {
      name: "Inform 7",
      aliases: ["i7"],
      case_insensitive: !0,
      keywords: {
        keyword: "thing room person man woman animal container supporter backdrop door scenery open closed locked inside gender is are say understand kind of rule"
      },
      contains: [{
        className: "string",
        begin: '"',
        end: '"',
        relevance: 0,
        contains: [{
          className: "subst",
          begin: "\\[",
          end: "\\]"
        }]
      }, {
        className: "section",
        begin: /^(Volume|Book|Part|Chapter|Section|Table)\b/,
        end: "$"
      }, {
        begin: /^(Check|Carry out|Report|Instead of|To|Rule|When|Before|After)\b/,
        end: ":",
        contains: [{
          begin: "\\(This",
          end: "\\)"
        }]
      }, {
        className: "comment",
        begin: "\\[",
        end: "\\]",
        contains: ["self"]
      }]
    };
  }
  wI.exports = KV;
});
var PI = f((tj, MI) => {
  function QV(t) {
    let e = t.regex,
      n = {
        className: "number",
        relevance: 0,
        variants: [{
          begin: /([+-]+)?[\d]+_[\d_]+/
        }, {
          begin: t.NUMBER_RE
        }]
      },
      r = t.COMMENT();
    r.variants = [{
      begin: /;/,
      end: /$/
    }, {
      begin: /#/,
      end: /$/
    }];
    let i = {
        className: "variable",
        variants: [{
          begin: /\$[\w\d"][\w\d_]*/
        }, {
          begin: /\$\{(.*?)\}/
        }]
      },
      o = {
        className: "literal",
        begin: /\bon|off|true|false|yes|no\b/
      },
      a = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [{
          begin: "'''",
          end: "'''",
          relevance: 10
        }, {
          begin: '"""',
          end: '"""',
          relevance: 10
        }, {
          begin: '"',
          end: '"'
        }, {
          begin: "'",
          end: "'"
        }]
      },
      s = {
        begin: /\[/,
        end: /\]/,
        contains: [r, o, i, a, n, "self"],
        relevance: 0
      },
      c = /[A-Za-z0-9_-]+/,
      l = /"(\\"|[^"])*"/,
      d = /'[^']*'/,
      _ = e.either(c, l, d),
      u = e.concat(_, "(\\s*\\.\\s*", _, ")*", e.lookahead(/\s*=\s*[^#\s]/));
    return {
      name: "TOML, also INI",
      aliases: ["toml"],
      case_insensitive: !0,
      illegal: /\S/,
      contains: [r, {
        className: "section",
        begin: /\[+/,
        end: /\]+/
      }, {
        begin: u,
        className: "attr",
        starts: {
          end: /$/,
          contains: [r, s, o, i, a, n]
        }
      }]
    };
  }
  MI.exports = QV;
});
var kI = f((nj, LI) => {
  function XV(t) {
    let e = t.regex,
      n = {
        className: "params",
        begin: "\\(",
        end: "\\)"
      },
      r = /(_[a-z_\d]+)?/,
      i = /([de][+-]?\d+)?/,
      o = {
        className: "number",
        variants: [{
          begin: e.concat(/\b\d+/, /\.(\d*)/, i, r)
        }, {
          begin: e.concat(/\b\d+/, i, r)
        }, {
          begin: e.concat(/\.\d+/, i, r)
        }],
        relevance: 0
      };
    return {
      name: "IRPF90",
      case_insensitive: !0,
      keywords: {
        literal: ".False. .True.",
        keyword: "kind do while private call intrinsic where elsewhere type endtype endmodule endselect endinterface end enddo endif if forall endforall only contains default return stop then public subroutine|10 function program .and. .or. .not. .le. .eq. .ge. .gt. .lt. goto save else use module select case access blank direct exist file fmt form formatted iostat name named nextrec number opened rec recl sequential status unformatted unit continue format pause cycle exit c_null_char c_alert c_backspace c_form_feed flush wait decimal round iomsg synchronous nopass non_overridable pass protected volatile abstract extends import non_intrinsic value deferred generic final enumerator class associate bind enum c_int c_short c_long c_long_long c_signed_char c_size_t c_int8_t c_int16_t c_int32_t c_int64_t c_int_least8_t c_int_least16_t c_int_least32_t c_int_least64_t c_int_fast8_t c_int_fast16_t c_int_fast32_t c_int_fast64_t c_intmax_t C_intptr_t c_float c_double c_long_double c_float_complex c_double_complex c_long_double_complex c_bool c_char c_null_ptr c_null_funptr c_new_line c_carriage_return c_horizontal_tab c_vertical_tab iso_c_binding c_loc c_funloc c_associated  c_f_pointer c_ptr c_funptr iso_fortran_env character_storage_size error_unit file_storage_size input_unit iostat_end iostat_eor numeric_storage_size output_unit c_f_procpointer ieee_arithmetic ieee_support_underflow_control ieee_get_underflow_mode ieee_set_underflow_mode newunit contiguous recursive pad position action delim readwrite eor advance nml interface procedure namelist include sequence elemental pure integer real character complex logical dimension allocatable|10 parameter external implicit|10 none double precision assign intent optional pointer target in out common equivalence data begin_provider &begin_provider end_provider begin_shell end_shell begin_template end_template subst assert touch soft_touch provide no_dep free irp_if irp_else irp_endif irp_write irp_read",
        built_in: "alog alog10 amax0 amax1 amin0 amin1 amod cabs ccos cexp clog csin csqrt dabs dacos dasin datan datan2 dcos dcosh ddim dexp dint dlog dlog10 dmax1 dmin1 dmod dnint dsign dsin dsinh dsqrt dtan dtanh float iabs idim idint idnint ifix isign max0 max1 min0 min1 sngl algama cdabs cdcos cdexp cdlog cdsin cdsqrt cqabs cqcos cqexp cqlog cqsin cqsqrt dcmplx dconjg derf derfc dfloat dgamma dimag dlgama iqint qabs qacos qasin qatan qatan2 qcmplx qconjg qcos qcosh qdim qerf qerfc qexp qgamma qimag qlgama qlog qlog10 qmax1 qmin1 qmod qnint qsign qsin qsinh qsqrt qtan qtanh abs acos aimag aint anint asin atan atan2 char cmplx conjg cos cosh exp ichar index int log log10 max min nint sign sin sinh sqrt tan tanh print write dim lge lgt lle llt mod nullify allocate deallocate adjustl adjustr all allocated any associated bit_size btest ceiling count cshift date_and_time digits dot_product eoshift epsilon exponent floor fraction huge iand ibclr ibits ibset ieor ior ishft ishftc lbound len_trim matmul maxexponent maxloc maxval merge minexponent minloc minval modulo mvbits nearest pack present product radix random_number random_seed range repeat reshape rrspacing scale scan selected_int_kind selected_real_kind set_exponent shape size spacing spread sum system_clock tiny transpose trim ubound unpack verify achar iachar transfer dble entry dprod cpu_time command_argument_count get_command get_command_argument get_environment_variable is_iostat_end ieee_arithmetic ieee_support_underflow_control ieee_get_underflow_mode ieee_set_underflow_mode is_iostat_eor move_alloc new_line selected_char_kind same_type_as extends_type_of acosh asinh atanh bessel_j0 bessel_j1 bessel_jn bessel_y0 bessel_y1 bessel_yn erf erfc erfc_scaled gamma log_gamma hypot norm2 atomic_define atomic_ref execute_command_line leadz trailz storage_size merge_bits bge bgt ble blt dshiftl dshiftr findloc iall iany iparity image_index lcobound ucobound maskl maskr num_images parity popcnt poppar shifta shiftl shiftr this_image IRP_ALIGN irp_here"
      },
      illegal: /\/\*/,
      contains: [t.inherit(t.APOS_STRING_MODE, {
        className: "string",
        relevance: 0
      }), t.inherit(t.QUOTE_STRING_MODE, {
        className: "string",
        relevance: 0
      }), {
        className: "function",
        beginKeywords: "subroutine function program",
        illegal: "[${=\\n]",
        contains: [t.UNDERSCORE_TITLE_MODE, n]
      }, t.COMMENT("!", "$", {
        relevance: 0
      }), t.COMMENT("begin_doc", "end_doc", {
        relevance: 10
      }), o]
    };
  }
  LI.exports = XV;
});