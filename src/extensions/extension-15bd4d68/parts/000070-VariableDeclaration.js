var bO = f((Q4, TO) => {
  function AH(t) {
    let e = t.regex,
      n = t.COMMENT("//", "$", {
        contains: [{
          begin: /\\\n/
        }]
      }),
      r = "decltype\\(auto\\)",
      i = "[a-zA-Z_]\\w*::",
      a = "(" + r + "|" + e.optional(i) + "[a-zA-Z_]\\w*" + e.optional("<[^<>]+>") + ")",
      s = {
        className: "type",
        variants: [{
          begin: "\\b[a-z\\d_]*_t\\b"
        }, {
          match: /\batomic_[a-z]{3,6}\b/
        }]
      },
      l = {
        className: "string",
        variants: [{
          begin: '(u8?|U|L)?"',
          end: '"',
          illegal: "\\n",
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          begin: "(u8?|U|L)?'(" + "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)" + "|.)",
          end: "'",
          illegal: "."
        }, t.END_SAME_AS_BEGIN({
          begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
          end: /\)([^()\\ ]{0,16})"/
        })]
      },
      d = {
        className: "number",
        variants: [{
          begin: "\\b(0b[01']+)"
        }, {
          begin: "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)"
        }, {
          begin: "(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)"
        }],
        relevance: 0
      },
      _ = {
        className: "meta",
        begin: /#\s*[a-z]+\b/,
        end: /$/,
        keywords: {
          keyword: "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include"
        },
        contains: [{
          begin: /\\\n/,
          relevance: 0
        }, t.inherit(l, {
          className: "string"
        }), {
          className: "string",
          begin: /<.*?>/
        }, n, t.C_BLOCK_COMMENT_MODE]
      },
      u = {
        className: "title",
        begin: e.optional(i) + t.IDENT_RE,
        relevance: 0
      },
      p = e.optional(i) + t.IDENT_RE + "\\s*\\(",
      T = {
        keyword: ["asm", "auto", "break", "case", "continue", "default", "do", "else", "enum", "extern", "for", "fortran", "goto", "if", "inline", "register", "restrict", "return", "sizeof", "struct", "switch", "typedef", "union", "volatile", "while", "_Alignas", "_Alignof", "_Atomic", "_Generic", "_Noreturn", "_Static_assert", "_Thread_local", "alignas", "alignof", "noreturn", "static_assert", "thread_local", "_Pragma"],
        type: ["float", "double", "signed", "unsigned", "int", "short", "long", "char", "void", "_Bool", "_Complex", "_Imaginary", "_Decimal32", "_Decimal64", "_Decimal128", "const", "static", "complex", "bool", "imaginary"],
        literal: "true false NULL",
        built_in: "std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr"
      },
      N = [_, s, n, t.C_BLOCK_COMMENT_MODE, d, l],
      v = {
        variants: [{
          begin: /=/,
          end: /;/
        }, {
          begin: /\(/,
          end: /\)/
        }, {
          beginKeywords: "new throw return else",
          end: /;/
        }],
        keywords: T,
        contains: N.concat([{
          begin: /\(/,
          end: /\)/,
          keywords: T,
          contains: N.concat(["self"]),
          relevance: 0
        }]),
        relevance: 0
      },
      y = {
        begin: "(" + a + "[\\*&\\s]+)+" + p,
        returnBegin: !0,
        end: /[{;=]/,
        excludeEnd: !0,
        keywords: T,
        illegal: /[^\w\s\*&:<>.]/,
        contains: [{
          begin: r,
          keywords: T,
          relevance: 0
        }, {
          begin: p,
          returnBegin: !0,
          contains: [t.inherit(u, {
            className: "title.function"
          })],
          relevance: 0
        }, {
          relevance: 0,
          match: /,/
        }, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: T,
          relevance: 0,
          contains: [n, t.C_BLOCK_COMMENT_MODE, l, d, s, {
            begin: /\(/,
            end: /\)/,
            keywords: T,
            relevance: 0,
            contains: ["self", n, t.C_BLOCK_COMMENT_MODE, l, d, s]
          }]
        }, s, n, t.C_BLOCK_COMMENT_MODE, _]
      };
    return {
      name: "C",
      aliases: ["h"],
      keywords: T,
      disableAutodetect: !0,
      illegal: "</",
      contains: [].concat(v, y, N, [_, {
        begin: t.IDENT_RE + "::",
        keywords: T
      }, {
        className: "class",
        beginKeywords: "enum class struct union",
        end: /[{;:<>=]/,
        contains: [{
          beginKeywords: "final class struct"
        }, t.TITLE_MODE]
      }]),
      exports: {
        preprocessor: _,
        strings: l,
        keywords: T
      }
    };
  }
  TO.exports = AH;
});
var vO = f((X4, CO) => {
  function DH(t) {
    let e = t.regex,
      n = ["div", "mod", "in", "and", "or", "not", "xor", "asserterror", "begin", "case", "do", "downto", "else", "end", "exit", "for", "local", "if", "of", "repeat", "then", "to", "until", "while", "with", "var"],
      r = "false true",
      i = [t.C_LINE_COMMENT_MODE, t.COMMENT(/\{/, /\}/, {
        relevance: 0
      }), t.COMMENT(/\(\*/, /\*\)/, {
        relevance: 10
      })],
      o = {
        className: "string",
        begin: /'/,
        end: /'/,
        contains: [{
          begin: /''/
        }]
      },
      a = {
        className: "string",
        begin: /(#\d+)+/
      },
      s = {
        className: "number",
        begin: "\\b\\d+(\\.\\d+)?(DT|D|T)",
        relevance: 0
      },
      c = {
        className: "string",
        begin: '"',
        end: '"'
      },
      l = {
        match: [/procedure/, /\s+/, /[a-zA-Z_][\w@]*/, /\s*/],
        scope: {
          1: "keyword",
          3: "title.function"
        },
        contains: [{
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: n,
          contains: [o, a, t.NUMBER_MODE]
        }, ...i]
      },
      d = ["Table", "Form", "Report", "Dataport", "Codeunit", "XMLport", "MenuSuite", "Page", "Query"],
      _ = {
        match: [/OBJECT/, /\s+/, e.either(...d), /\s+/, /\d+/, /\s+(?=[^\s])/, /.*/, /$/],
        relevance: 3,
        scope: {
          1: "keyword",
          3: "type",
          5: "number",
          7: "title"
        }
      };
    return {
      name: "C/AL",
      case_insensitive: !0,
      keywords: {
        keyword: n,
        literal: r
      },
      illegal: /\/\*/,
      contains: [{
        match: /[\w]+(?=\=)/,
        scope: "attribute",
        relevance: 0
      }, o, a, s, c, t.NUMBER_MODE, _, l]
    };
  }
  CO.exports = DH;
});
var yO = f((Z4, RO) => {
  function wH(t) {
    let e = ["struct", "enum", "interface", "union", "group", "import", "using", "const", "annotation", "extends", "in", "of", "on", "as", "with", "from", "fixed"],
      n = ["Void", "Bool", "Int8", "Int16", "Int32", "Int64", "UInt8", "UInt16", "UInt32", "UInt64", "Float32", "Float64", "Text", "Data", "AnyPointer", "AnyStruct", "Capability", "List"],
      r = ["true", "false"],
      i = {
        variants: [{
          match: [/(struct|enum|interface)/, /\s+/, t.IDENT_RE]
        }, {
          match: [/extends/, /\s*\(/, t.IDENT_RE, /\s*\)/]
        }],
        scope: {
          1: "keyword",
          3: "title.class"
        }
      };
    return {
      name: "Cap\u2019n Proto",
      aliases: ["capnp"],
      keywords: {
        keyword: e,
        type: n,
        literal: r
      },
      contains: [t.QUOTE_STRING_MODE, t.NUMBER_MODE, t.HASH_COMMENT_MODE, {
        className: "meta",
        begin: /@0x[\w\d]{16};/,
        illegal: /\n/
      }, {
        className: "symbol",
        begin: /@\d+\b/
      }, i]
    };
  }
  RO.exports = wH;
});
var NO = f((j4, OO) => {
  function xH(t) {
    let e = ["assembly", "module", "package", "import", "alias", "class", "interface", "object", "given", "value", "assign", "void", "function", "new", "of", "extends", "satisfies", "abstracts", "in", "out", "return", "break", "continue", "throw", "assert", "dynamic", "if", "else", "switch", "case", "for", "while", "try", "catch", "finally", "then", "let", "this", "outer", "super", "is", "exists", "nonempty"],
      n = ["shared", "abstract", "formal", "default", "actual", "variable", "late", "native", "deprecated", "final", "sealed", "annotation", "suppressWarnings", "small"],
      r = ["doc", "by", "license", "see", "throws", "tagged"],
      i = {
        className: "subst",
        excludeBegin: !0,
        excludeEnd: !0,
        begin: /``/,
        end: /``/,
        keywords: e,
        relevance: 10
      },
      o = [{
        className: "string",
        begin: '"""',
        end: '"""',
        relevance: 10
      }, {
        className: "string",
        begin: '"',
        end: '"',
        contains: [i]
      }, {
        className: "string",
        begin: "'",
        end: "'"
      }, {
        className: "number",
        begin: "#[0-9a-fA-F_]+|\\$[01_]+|[0-9_]+(?:\\.[0-9_](?:[eE][+-]?\\d+)?)?[kMGTPmunpf]?",
        relevance: 0
      }];
    return i.contains = o, {
      name: "Ceylon",
      keywords: {
        keyword: e.concat(n),
        meta: r
      },
      illegal: "\\$[^01]|#[^0-9a-fA-F]",
      contains: [t.C_LINE_COMMENT_MODE, t.COMMENT("/\\*", "\\*/", {
        contains: ["self"]
      }), {
        className: "meta",
        begin: '@[a-z]\\w*(?::"[^"]*")?'
      }].concat(o)
    };
  }
  OO.exports = xH;
});
var AO = f((J4, IO) => {
  function MH(t) {
    return {
      name: "Clean",
      aliases: ["icl", "dcl"],
      keywords: {
        keyword: ["if", "let", "in", "with", "where", "case", "of", "class", "instance", "otherwise", "implementation", "definition", "system", "module", "from", "import", "qualified", "as", "special", "code", "inline", "foreign", "export", "ccall", "stdcall", "generic", "derive", "infix", "infixl", "infixr"],
        built_in: "Int Real Char Bool",
        literal: "True False"
      },
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, t.C_NUMBER_MODE, {
        begin: "->|<-[|:]?|#!?|>>=|\\{\\||\\|\\}|:==|=:|<>"
      }]
    };
  }
  IO.exports = MH;
});
var wO = f((eZ, DO) => {
  function PH(t) {
    let e = "a-zA-Z_\\-!.?+*=<>&'",
      n = "[#]?[" + e + "][" + e + "0-9/;:$#]*",
      r = "def defonce defprotocol defstruct defmulti defmethod defn- defn defmacro deftype defrecord",
      i = {
        $pattern: n,
        built_in: r + " cond apply if-not if-let if not not= =|0 <|0 >|0 <=|0 >=|0 ==|0 +|0 /|0 *|0 -|0 rem quot neg? pos? delay? symbol? keyword? true? false? integer? empty? coll? list? set? ifn? fn? associative? sequential? sorted? counted? reversible? number? decimal? class? distinct? isa? float? rational? reduced? ratio? odd? even? char? seq? vector? string? map? nil? contains? zero? instance? not-every? not-any? libspec? -> ->> .. . inc compare do dotimes mapcat take remove take-while drop letfn drop-last take-last drop-while while intern condp case reduced cycle split-at split-with repeat replicate iterate range merge zipmap declare line-seq sort comparator sort-by dorun doall nthnext nthrest partition eval doseq await await-for let agent atom send send-off release-pending-sends add-watch mapv filterv remove-watch agent-error restart-agent set-error-handler error-handler set-error-mode! error-mode shutdown-agents quote var fn loop recur throw try monitor-enter monitor-exit macroexpand macroexpand-1 for dosync and or when when-not when-let comp juxt partial sequence memoize constantly complement identity assert peek pop doto proxy first rest cons cast coll last butlast sigs reify second ffirst fnext nfirst nnext meta with-meta ns in-ns create-ns import refer keys select-keys vals key val rseq name namespace promise into transient persistent! conj! assoc! dissoc! pop! disj! use class type num float double short byte boolean bigint biginteger bigdec print-method print-dup throw-if printf format load compile get-in update-in pr pr-on newline flush read slurp read-line subvec with-open memfn time re-find re-groups rand-int rand mod locking assert-valid-fdecl alias resolve ref deref refset swap! reset! set-validator! compare-and-set! alter-meta! reset-meta! commute get-validator alter ref-set ref-history-count ref-min-history ref-max-history ensure sync io! new next conj set! to-array future future-call into-array aset gen-class reduce map filter find empty hash-map hash-set sorted-map sorted-map-by sorted-set sorted-set-by vec vector seq flatten reverse assoc dissoc list disj get union difference intersection extend extend-type extend-protocol int nth delay count concat chunk chunk-buffer chunk-append chunk-first chunk-rest max min dec unchecked-inc-int unchecked-inc unchecked-dec-inc unchecked-dec unchecked-negate unchecked-add-int unchecked-add unchecked-subtract-int unchecked-subtract chunk-next chunk-cons chunked-seq? prn vary-meta lazy-seq spread list* str find-keyword keyword symbol gensym force rationalize"
      },
      o = {
        begin: n,
        relevance: 0
      },
      a = {
        scope: "number",
        relevance: 0,
        variants: [{
          match: /[-+]?0[xX][0-9a-fA-F]+N?/
        }, {
          match: /[-+]?0[0-7]+N?/
        }, {
          match: /[-+]?[1-9][0-9]?[rR][0-9a-zA-Z]+N?/
        }, {
          match: /[-+]?[0-9]+\/[0-9]+N?/
        }, {
          match: /[-+]?[0-9]+((\.[0-9]*([eE][+-]?[0-9]+)?M?)|([eE][+-]?[0-9]+M?|M))/
        }, {
          match: /[-+]?([1-9][0-9]*|0)N?/
        }]
      },
      s = {
        scope: "character",
        variants: [{
          match: /\\o[0-3]?[0-7]{1,2}/
        }, {
          match: /\\u[0-9a-fA-F]{4}/
        }, {
          match: /\\(newline|space|tab|formfeed|backspace|return)/
        }, {
          match: /\\\S/,
          relevance: 0
        }]
      },
      c = {
        scope: "regex",
        begin: /#"/,
        end: /"/,
        contains: [t.BACKSLASH_ESCAPE]
      },
      l = t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null
      }),
      d = {
        scope: "punctuation",
        match: /,/,
        relevance: 0
      },
      _ = t.COMMENT(";", "$", {
        relevance: 0
      }),
      u = {
        className: "literal",
        begin: /\b(true|false|nil)\b/
      },
      p = {
        begin: "\\[|(#::?" + n + ")?\\{",
        end: "[\\]\\}]",
        relevance: 0
      },
      g = {
        className: "symbol",
        begin: "[:]{1,2}" + n
      },
      S = {
        begin: "\\(",
        end: "\\)"
      },
      T = {
        endsWithParent: !0,
        relevance: 0
      },
      N = {
        keywords: i,
        className: "name",
        begin: n,
        relevance: 0,
        starts: T
      },
      v = [d, S, s, c, l, _, g, p, a, u, o],
      y = {
        beginKeywords: r,
        keywords: {
          $pattern: n,
          keyword: r
        },
        end: '(\\[|#|\\d|"|:|\\{|\\)|\\(|$)',
        contains: [{
          className: "title",
          begin: n,
          relevance: 0,
          excludeEnd: !0,
          endsParent: !0
        }].concat(v)
      };
    return S.contains = [y, N, T], T.contains = v, p.contains = v, {
      name: "Clojure",
      aliases: ["clj", "edn"],
      illegal: /\S/,
      contains: [d, S, s, c, l, _, g, p, a, u]
    };
  }
  DO.exports = PH;
});
var MO = f((tZ, xO) => {
  function LH(t) {
    return {
      name: "Clojure REPL",
      contains: [{
        className: "meta.prompt",
        begin: /^([\w.-]+|\s*#_)?=>/,
        starts: {
          end: /$/,
          subLanguage: "clojure"
        }
      }]
    };
  }
  xO.exports = LH;
});
var LO = f((nZ, PO) => {
  function kH(t) {
    return {
      name: "CMake",
      aliases: ["cmake.in"],
      case_insensitive: !0,
      keywords: {
        keyword: "break cmake_host_system_information cmake_minimum_required cmake_parse_arguments cmake_policy configure_file continue elseif else endforeach endfunction endif endmacro endwhile execute_process file find_file find_library find_package find_path find_program foreach function get_cmake_property get_directory_property get_filename_component get_property if include include_guard list macro mark_as_advanced math message option return separate_arguments set_directory_properties set_property set site_name string unset variable_watch while add_compile_definitions add_compile_options add_custom_command add_custom_target add_definitions add_dependencies add_executable add_library add_link_options add_subdirectory add_test aux_source_directory build_command create_test_sourcelist define_property enable_language enable_testing export fltk_wrap_ui get_source_file_property get_target_property get_test_property include_directories include_external_msproject include_regular_expression install link_directories link_libraries load_cache project qt_wrap_cpp qt_wrap_ui remove_definitions set_source_files_properties set_target_properties set_tests_properties source_group target_compile_definitions target_compile_features target_compile_options target_include_directories target_link_directories target_link_libraries target_link_options target_sources try_compile try_run ctest_build ctest_configure ctest_coverage ctest_empty_binary_directory ctest_memcheck ctest_read_custom_files ctest_run_script ctest_sleep ctest_start ctest_submit ctest_test ctest_update ctest_upload build_name exec_program export_library_dependencies install_files install_programs install_targets load_command make_directory output_required_files remove subdir_depends subdirs use_mangled_mesa utility_source variable_requires write_file qt5_use_modules qt5_use_package qt5_wrap_cpp on off true false and or not command policy target test exists is_newer_than is_directory is_symlink is_absolute matches less greater equal less_equal greater_equal strless strgreater strequal strless_equal strgreater_equal version_less version_greater version_equal version_less_equal version_greater_equal in_list defined"
      },
      contains: [{
        className: "variable",
        begin: /\$\{/,
        end: /\}/
      }, t.COMMENT(/#\[\[/, /]]/), t.HASH_COMMENT_MODE, t.QUOTE_STRING_MODE, t.NUMBER_MODE]
    };
  }
  PO.exports = kH;
});
var FO = f((rZ, kO) => {
  var FH = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
    UH = ["true", "false", "null", "undefined", "NaN", "Infinity"],
    BH = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
    qH = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
    GH = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
    YH = [].concat(GH, BH, qH);
  function HH(t) {
    let e = ["npm", "print"],
      n = ["yes", "no", "on", "off"],
      r = ["then", "unless", "until", "loop", "by", "when", "and", "or", "is", "isnt", "not"],
      i = ["var", "const", "let", "function", "static"],
      o = g => S => !g.includes(S),
      a = {
        keyword: FH.concat(r).filter(o(i)),
        literal: UH.concat(n),
        built_in: YH.concat(e)
      },
      s = "[A-Za-z$_][0-9A-Za-z$_]*",
      c = {
        className: "subst",
        begin: /#\{/,
        end: /\}/,
        keywords: a
      },
      l = [t.BINARY_NUMBER_MODE, t.inherit(t.C_NUMBER_MODE, {
        starts: {
          end: "(\\s*/)?",
          relevance: 0
        }
      }), {
        className: "string",
        variants: [{
          begin: /'''/,
          end: /'''/,
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          begin: /'/,
          end: /'/,
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          begin: /"""/,
          end: /"""/,
          contains: [t.BACKSLASH_ESCAPE, c]
        }, {
          begin: /"/,
          end: /"/,
          contains: [t.BACKSLASH_ESCAPE, c]
        }]
      }, {
        className: "regexp",
        variants: [{
          begin: "///",
          end: "///",
          contains: [c, t.HASH_COMMENT_MODE]
        }, {
          begin: "//[gim]{0,3}(?=\\W)",
          relevance: 0
        }, {
          begin: /\/(?![ *]).*?(?![\\]).\/[gim]{0,3}(?=\W)/
        }]
      }, {
        begin: "@" + s
      }, {
        subLanguage: "javascript",
        excludeBegin: !0,
        excludeEnd: !0,
        variants: [{
          begin: "```",
          end: "```"
        }, {
          begin: "`",
          end: "`"
        }]
      }];
    c.contains = l;
    let d = t.inherit(t.TITLE_MODE, {
        begin: s
      }),
      _ = "(\\(.*\\)\\s*)?\\B[-=]>",
      u = {
        className: "params",
        begin: "\\([^\\(]",
        returnBegin: !0,
        contains: [{
          begin: /\(/,
          end: /\)/,
          keywords: a,
          contains: ["self"].concat(l)
        }]
      },
      p = {
        variants: [{
          match: [/class\s+/, s, /\s+extends\s+/, s]
        }, {
          match: [/class\s+/, s]
        }],
        scope: {
          2: "title.class",
          4: "title.class.inherited"
        },
        keywords: a
      };
    return {
      name: "CoffeeScript",
      aliases: ["coffee", "cson", "iced"],
      keywords: a,
      illegal: /\/\*/,
      contains: [...l, t.COMMENT("###", "###"), t.HASH_COMMENT_MODE, {
        className: "function",
        begin: "^\\s*" + s + "\\s*=\\s*" + _,
        end: "[-=]>",
        returnBegin: !0,
        contains: [d, u]
      }, {
        begin: /[:\(,=]\s*/,
        relevance: 0,
        contains: [{
          className: "function",
          begin: _,
          end: "[-=]>",
          returnBegin: !0,
          contains: [u]
        }]
      }, p, {
        begin: s + ":",
        end: ":",
        returnBegin: !0,
        returnEnd: !0,
        relevance: 0
      }]
    };
  }
  kO.exports = HH;
});
var BO = f((iZ, UO) => {
  function VH(t) {
    return {
      name: "Coq",
      keywords: {
        keyword: ["_|0", "as", "at", "cofix", "else", "end", "exists", "exists2", "fix", "for", "forall", "fun", "if", "IF", "in", "let", "match", "mod", "Prop", "return", "Set", "then", "Type", "using", "where", "with", "Abort", "About", "Add", "Admit", "Admitted", "All", "Arguments", "Assumptions", "Axiom", "Back", "BackTo", "Backtrack", "Bind", "Blacklist", "Canonical", "Cd", "Check", "Class", "Classes", "Close", "Coercion", "Coercions", "CoFixpoint", "CoInductive", "Collection", "Combined", "Compute", "Conjecture", "Conjectures", "Constant", "constr", "Constraint", "Constructors", "Context", "Corollary", "CreateHintDb", "Cut", "Declare", "Defined", "Definition", "Delimit", "Dependencies", "Dependent", "Derive", "Drop", "eauto", "End", "Equality", "Eval", "Example", "Existential", "Existentials", "Existing", "Export", "exporting", "Extern", "Extract", "Extraction", "Fact", "Field", "Fields", "File", "Fixpoint", "Focus", "for", "From", "Function", "Functional", "Generalizable", "Global", "Goal", "Grab", "Grammar", "Graph", "Guarded", "Heap", "Hint", "HintDb", "Hints", "Hypotheses", "Hypothesis", "ident", "Identity", "If", "Immediate", "Implicit", "Import", "Include", "Inductive", "Infix", "Info", "Initial", "Inline", "Inspect", "Instance", "Instances", "Intro", "Intros", "Inversion", "Inversion_clear", "Language", "Left", "Lemma", "Let", "Libraries", "Library", "Load", "LoadPath", "Local", "Locate", "Ltac", "ML", "Mode", "Module", "Modules", "Monomorphic", "Morphism", "Next", "NoInline", "Notation", "Obligation", "Obligations", "Opaque", "Open", "Optimize", "Options", "Parameter", "Parameters", "Parametric", "Path", "Paths", "pattern", "Polymorphic", "Preterm", "Print", "Printing", "Program", "Projections", "Proof", "Proposition", "Pwd", "Qed", "Quit", "Rec", "Record", "Recursive", "Redirect", "Relation", "Remark", "Remove", "Require", "Reserved", "Reset", "Resolve", "Restart", "Rewrite", "Right", "Ring", "Rings", "Save", "Scheme", "Scope", "Scopes", "Script", "Search", "SearchAbout", "SearchHead", "SearchPattern", "SearchRewrite", "Section", "Separate", "Set", "Setoid", "Show", "Solve", "Sorted", "Step", "Strategies", "Strategy", "Structure", "SubClass", "Table", "Tables", "Tactic", "Term", "Test", "Theorem", "Time", "Timeout", "Transparent", "Type", "Typeclasses", "Types", "Undelimit", "Undo", "Unfocus", "Unfocused", "Unfold", "Universe", "Universes", "Unset", "Unshelve", "using", "Variable", "Variables", "Variant", "Verbose", "Visibility", "where", "with"],
        built_in: ["abstract", "absurd", "admit", "after", "apply", "as", "assert", "assumption", "at", "auto", "autorewrite", "autounfold", "before", "bottom", "btauto", "by", "case", "case_eq", "cbn", "cbv", "change", "classical_left", "classical_right", "clear", "clearbody", "cofix", "compare", "compute", "congruence", "constr_eq", "constructor", "contradict", "contradiction", "cut", "cutrewrite", "cycle", "decide", "decompose", "dependent", "destruct", "destruction", "dintuition", "discriminate", "discrR", "do", "double", "dtauto", "eapply", "eassumption", "eauto", "ecase", "econstructor", "edestruct", "ediscriminate", "eelim", "eexact", "eexists", "einduction", "einjection", "eleft", "elim", "elimtype", "enough", "equality", "erewrite", "eright", "esimplify_eq", "esplit", "evar", "exact", "exactly_once", "exfalso", "exists", "f_equal", "fail", "field", "field_simplify", "field_simplify_eq", "first", "firstorder", "fix", "fold", "fourier", "functional", "generalize", "generalizing", "gfail", "give_up", "has_evar", "hnf", "idtac", "in", "induction", "injection", "instantiate", "intro", "intro_pattern", "intros", "intuition", "inversion", "inversion_clear", "is_evar", "is_var", "lapply", "lazy", "left", "lia", "lra", "move", "native_compute", "nia", "nsatz", "omega", "once", "pattern", "pose", "progress", "proof", "psatz", "quote", "record", "red", "refine", "reflexivity", "remember", "rename", "repeat", "replace", "revert", "revgoals", "rewrite", "rewrite_strat", "right", "ring", "ring_simplify", "rtauto", "set", "setoid_reflexivity", "setoid_replace", "setoid_rewrite", "setoid_symmetry", "setoid_transitivity", "shelve", "shelve_unifiable", "simpl", "simple", "simplify_eq", "solve", "specialize", "split", "split_Rabs", "split_Rmult", "stepl", "stepr", "subst", "sum", "swap", "symmetry", "tactic", "tauto", "time", "timeout", "top", "transitivity", "trivial", "try", "tryif", "unfold", "unify", "until", "using", "vm_compute", "with"]
      },
      contains: [t.QUOTE_STRING_MODE, t.COMMENT("\\(\\*", "\\*\\)"), t.C_NUMBER_MODE, {
        className: "type",
        excludeBegin: !0,
        begin: "\\|\\s*",
        end: "\\w+"
      }, {
        begin: /[-=]>/
      }]
    };
  }
  UO.exports = VH;
});
var GO = f((oZ, qO) => {
  function $H(t) {
    return {
      name: "Cach\xE9 Object Script",
      case_insensitive: !0,
      aliases: ["cls"],
      keywords: "property parameter class classmethod clientmethod extends as break catch close continue do d|0 else elseif for goto halt hang h|0 if job j|0 kill k|0 lock l|0 merge new open quit q|0 read r|0 return set s|0 tcommit throw trollback try tstart use view while write w|0 xecute x|0 zkill znspace zn ztrap zwrite zw zzdump zzwrite print zbreak zinsert zload zprint zremove zsave zzprint mv mvcall mvcrt mvdim mvprint zquit zsync ascii",
      contains: [{
        className: "number",
        begin: "\\b(\\d+(\\.\\d*)?|\\.\\d+)",
        relevance: 0
      }, {
        className: "string",
        variants: [{
          begin: '"',
          end: '"',
          contains: [{
            begin: '""',
            relevance: 0
          }]
        }]
      }, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "comment",
        begin: /;/,
        end: "$",
        relevance: 0
      }, {
        className: "built_in",
        begin: /(?:\$\$?|\.\.)\^?[a-zA-Z]+/
      }, {
        className: "built_in",
        begin: /\$\$\$[a-zA-Z]+/
      }, {
        className: "built_in",
        begin: /%[a-z]+(?:\.[a-z]+)*/
      }, {
        className: "symbol",
        begin: /\^%?[a-zA-Z][\w]*/
      }, {
        className: "keyword",
        begin: /##class|##super|#define|#dim/
      }, {
        begin: /&sql\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        subLanguage: "sql"
      }, {
        begin: /&(js|jscript|javascript)</,
        end: />/,
        excludeBegin: !0,
        excludeEnd: !0,
        subLanguage: "javascript"
      }, {
        begin: /&html<\s*</,
        end: />\s*>/,
        subLanguage: "xml"
      }]
    };
  }
  qO.exports = $H;
});