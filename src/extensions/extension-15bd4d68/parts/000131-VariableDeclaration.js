var YI = f((ij, GI) => {
  var po = "[0-9](_*[0-9])*",
    Ml = `\\.(${po})`,
    Pl = "[0-9a-fA-F](_*[0-9a-fA-F])*",
    BI = {
      className: "number",
      variants: [{
        begin: `(\\b(${po})((${Ml})|\\.)?|(${Ml}))[eE][+-]?(${po})[fFdD]?\\b`
      }, {
        begin: `\\b(${po})((${Ml})[fFdD]?\\b|\\.([fFdD]\\b)?)`
      }, {
        begin: `(${Ml})[fFdD]?\\b`
      }, {
        begin: `\\b(${po})[fFdD]\\b`
      }, {
        begin: `\\b0[xX]((${Pl})\\.?|(${Pl})?\\.(${Pl}))[pP][+-]?(${po})[fFdD]?\\b`
      }, {
        begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
      }, {
        begin: `\\b0[xX](${Pl})[lL]?\\b`
      }, {
        begin: "\\b0(_*[0-7])*[lL]?\\b"
      }, {
        begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
      }],
      relevance: 0
    };
  function qI(t, e, n) {
    return n === -1 ? "" : t.replace(e, r => qI(t, e, n - 1));
  }
  function jV(t) {
    let e = t.regex,
      n = "[\xC0-\u02B8a-zA-Z_$][\xC0-\u02B8a-zA-Z_$0-9]*",
      r = n + qI("(?:<" + n + "~~~(?:\\s*,\\s*" + n + "~~~)*>)?", /~~~/g, 2),
      c = {
        keyword: ["synchronized", "abstract", "private", "var", "static", "if", "const ", "for", "while", "strictfp", "finally", "protected", "import", "native", "final", "void", "enum", "else", "break", "transient", "catch", "instanceof", "volatile", "case", "assert", "package", "default", "public", "try", "switch", "continue", "throws", "protected", "public", "private", "module", "requires", "exports", "do", "sealed", "yield", "permits"],
        literal: ["false", "true", "null"],
        type: ["char", "boolean", "long", "float", "int", "byte", "short", "double"],
        built_in: ["super", "this"]
      },
      l = {
        className: "meta",
        begin: "@" + n,
        contains: [{
          begin: /\(/,
          end: /\)/,
          contains: ["self"]
        }]
      },
      d = {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: c,
        relevance: 0,
        contains: [t.C_BLOCK_COMMENT_MODE],
        endsParent: !0
      };
    return {
      name: "Java",
      aliases: ["jsp"],
      keywords: c,
      illegal: /<\/|#/,
      contains: [t.COMMENT("/\\*\\*", "\\*/", {
        relevance: 0,
        contains: [{
          begin: /\w+@/,
          relevance: 0
        }, {
          className: "doctag",
          begin: "@[A-Za-z]+"
        }]
      }), {
        begin: /import java\.[a-z]+\./,
        keywords: "import",
        relevance: 2
      }, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        begin: /"""/,
        end: /"""/,
        className: "string",
        contains: [t.BACKSLASH_ESCAPE]
      }, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, {
        match: [/\b(?:class|interface|enum|extends|implements|new)/, /\s+/, n],
        className: {
          1: "keyword",
          3: "title.class"
        }
      }, {
        match: /non-sealed/,
        scope: "keyword"
      }, {
        begin: [e.concat(/(?!else)/, n), /\s+/, n, /\s+/, /=(?!=)/],
        className: {
          1: "type",
          3: "variable",
          5: "operator"
        }
      }, {
        begin: [/record/, /\s+/, n],
        className: {
          1: "keyword",
          3: "title.class"
        },
        contains: [d, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE]
      }, {
        beginKeywords: "new throw return else",
        relevance: 0
      }, {
        begin: ["(?:" + r + "\\s+)", t.UNDERSCORE_IDENT_RE, /\s*(?=\()/],
        className: {
          2: "title.function"
        },
        keywords: c,
        contains: [{
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: c,
          relevance: 0,
          contains: [l, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, BI, t.C_BLOCK_COMMENT_MODE]
        }, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE]
      }, BI, l]
    };
  }
  GI.exports = jV;
});
var KI = f((oj, zI) => {
  var HI = "[A-Za-z$_][0-9A-Za-z$_]*",
    JV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends"],
    e$ = ["true", "false", "null", "undefined", "NaN", "Infinity"],
    VI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
    $I = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
    WI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
    t$ = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
    n$ = [].concat(WI, VI, $I);
  function r$(t) {
    let e = t.regex,
      n = (D, {
        after: q
      }) => {
        let Y = "</" + D[0].slice(1);
        return D.input.indexOf(Y, q) !== -1;
      },
      r = HI,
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
        $pattern: HI,
        keyword: JV,
        literal: e$,
        built_in: n$,
        "variable.language": t$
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
          _: [...VI, ...$I]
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
        match: e.concat(/\b/, M([...WI, "super", "import"]), r, e.lookahead(/\(/)),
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
  zI.exports = r$;
});
var XI = f((aj, QI) => {
  function i$(t) {
    let n = {
        className: "params",
        begin: /\(/,
        end: /\)/,
        contains: [{
          begin: /[\w-]+ *=/,
          returnBegin: !0,
          relevance: 0,
          contains: [{
            className: "attr",
            begin: /[\w-]+/
          }]
        }],
        relevance: 0
      },
      r = {
        className: "function",
        begin: /:[\w\-.]+/,
        relevance: 0
      },
      i = {
        className: "string",
        begin: /\B([\/.])[\w\-.\/=]+/
      },
      o = {
        className: "params",
        begin: /--[\w\-=\/]+/
      };
    return {
      name: "JBoss CLI",
      aliases: ["wildfly-cli"],
      keywords: {
        $pattern: "[a-z-]+",
        keyword: "alias batch cd clear command connect connection-factory connection-info data-source deploy deployment-info deployment-overlay echo echo-dmr help history if jdbc-driver-info jms-queue|20 jms-topic|20 ls patch pwd quit read-attribute read-operation reload rollout-plan run-batch set shutdown try unalias undeploy unset version xa-data-source",
        literal: "true false"
      },
      contains: [t.HASH_COMMENT_MODE, t.QUOTE_STRING_MODE, o, r, i, n]
    };
  }
  QI.exports = i$;
});
var jI = f((sj, ZI) => {
  function o$(t) {
    let e = {
        className: "attr",
        begin: /"(\\.|[^\\"\r\n])*"(?=\s*:)/,
        relevance: 1.01
      },
      n = {
        match: /[{}[\],:]/,
        className: "punctuation",
        relevance: 0
      },
      r = ["true", "false", "null"],
      i = {
        scope: "literal",
        beginKeywords: r.join(" ")
      };
    return {
      name: "JSON",
      keywords: {
        literal: r
      },
      contains: [e, n, t.QUOTE_STRING_MODE, i, t.C_NUMBER_MODE, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE],
      illegal: "\\S"
    };
  }
  ZI.exports = o$;
});
var eA = f((cj, JI) => {
  function a$(t) {
    let e = "[A-Za-z_\\u00A1-\\uFFFF][A-Za-z_0-9\\u00A1-\\uFFFF]*",
      o = {
        $pattern: e,
        keyword: ["baremodule", "begin", "break", "catch", "ccall", "const", "continue", "do", "else", "elseif", "end", "export", "false", "finally", "for", "function", "global", "if", "import", "in", "isa", "let", "local", "macro", "module", "quote", "return", "true", "try", "using", "where", "while"],
        literal: ["ARGS", "C_NULL", "DEPOT_PATH", "ENDIAN_BOM", "ENV", "Inf", "Inf16", "Inf32", "Inf64", "InsertionSort", "LOAD_PATH", "MergeSort", "NaN", "NaN16", "NaN32", "NaN64", "PROGRAM_FILE", "QuickSort", "RoundDown", "RoundFromZero", "RoundNearest", "RoundNearestTiesAway", "RoundNearestTiesUp", "RoundToZero", "RoundUp", "VERSION|0", "devnull", "false", "im", "missing", "nothing", "pi", "stderr", "stdin", "stdout", "true", "undef", "\u03C0", "\u212F"],
        built_in: ["AbstractArray", "AbstractChannel", "AbstractChar", "AbstractDict", "AbstractDisplay", "AbstractFloat", "AbstractIrrational", "AbstractMatrix", "AbstractRange", "AbstractSet", "AbstractString", "AbstractUnitRange", "AbstractVecOrMat", "AbstractVector", "Any", "ArgumentError", "Array", "AssertionError", "BigFloat", "BigInt", "BitArray", "BitMatrix", "BitSet", "BitVector", "Bool", "BoundsError", "CapturedException", "CartesianIndex", "CartesianIndices", "Cchar", "Cdouble", "Cfloat", "Channel", "Char", "Cint", "Cintmax_t", "Clong", "Clonglong", "Cmd", "Colon", "Complex", "ComplexF16", "ComplexF32", "ComplexF64", "CompositeException", "Condition", "Cptrdiff_t", "Cshort", "Csize_t", "Cssize_t", "Cstring", "Cuchar", "Cuint", "Cuintmax_t", "Culong", "Culonglong", "Cushort", "Cvoid", "Cwchar_t", "Cwstring", "DataType", "DenseArray", "DenseMatrix", "DenseVecOrMat", "DenseVector", "Dict", "DimensionMismatch", "Dims", "DivideError", "DomainError", "EOFError", "Enum", "ErrorException", "Exception", "ExponentialBackOff", "Expr", "Float16", "Float32", "Float64", "Function", "GlobalRef", "HTML", "IO", "IOBuffer", "IOContext", "IOStream", "IdDict", "IndexCartesian", "IndexLinear", "IndexStyle", "InexactError", "InitError", "Int", "Int128", "Int16", "Int32", "Int64", "Int8", "Integer", "InterruptException", "InvalidStateException", "Irrational", "KeyError", "LinRange", "LineNumberNode", "LinearIndices", "LoadError", "MIME", "Matrix", "Method", "MethodError", "Missing", "MissingException", "Module", "NTuple", "NamedTuple", "Nothing", "Number", "OrdinalRange", "OutOfMemoryError", "OverflowError", "Pair", "PartialQuickSort", "PermutedDimsArray", "Pipe", "ProcessFailedException", "Ptr", "QuoteNode", "Rational", "RawFD", "ReadOnlyMemoryError", "Real", "ReentrantLock", "Ref", "Regex", "RegexMatch", "RoundingMode", "SegmentationFault", "Set", "Signed", "Some", "StackOverflowError", "StepRange", "StepRangeLen", "StridedArray", "StridedMatrix", "StridedVecOrMat", "StridedVector", "String", "StringIndexError", "SubArray", "SubString", "SubstitutionString", "Symbol", "SystemError", "Task", "TaskFailedException", "Text", "TextDisplay", "Timer", "Tuple", "Type", "TypeError", "TypeVar", "UInt", "UInt128", "UInt16", "UInt32", "UInt64", "UInt8", "UndefInitializer", "UndefKeywordError", "UndefRefError", "UndefVarError", "Union", "UnionAll", "UnitRange", "Unsigned", "Val", "Vararg", "VecElement", "VecOrMat", "Vector", "VersionNumber", "WeakKeyDict", "WeakRef"]
      },
      a = {
        keywords: o,
        illegal: /<\//
      },
      s = {
        className: "number",
        begin: /(\b0x[\d_]*(\.[\d_]*)?|0x\.\d[\d_]*)p[-+]?\d+|\b0[box][a-fA-F0-9][a-fA-F0-9_]*|(\b\d[\d_]*(\.[\d_]*)?|\.\d[\d_]*)([eEfF][-+]?\d+)?/,
        relevance: 0
      },
      c = {
        className: "string",
        begin: /'(.|\\[xXuU][a-zA-Z0-9]+)'/
      },
      l = {
        className: "subst",
        begin: /\$\(/,
        end: /\)/,
        keywords: o
      },
      d = {
        className: "variable",
        begin: "\\$" + e
      },
      _ = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE, l, d],
        variants: [{
          begin: /\w*"""/,
          end: /"""\w*/,
          relevance: 10
        }, {
          begin: /\w*"/,
          end: /"\w*/
        }]
      },
      u = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE, l, d],
        begin: "`",
        end: "`"
      },
      p = {
        className: "meta",
        begin: "@" + e
      },
      g = {
        className: "comment",
        variants: [{
          begin: "#=",
          end: "=#",
          relevance: 10
        }, {
          begin: "#",
          end: "$"
        }]
      };
    return a.name = "Julia", a.contains = [s, c, _, u, p, g, t.HASH_COMMENT_MODE, {
      className: "keyword",
      begin: "\\b(((abstract|primitive)\\s+)type|(mutable\\s+)?struct)\\b"
    }, {
      begin: /<:/
    }], l.contains = a.contains, a;
  }
  JI.exports = a$;
});
var nA = f((lj, tA) => {
  function s$(t) {
    return {
      name: "Julia REPL",
      contains: [{
        className: "meta.prompt",
        begin: /^julia>/,
        relevance: 10,
        starts: {
          end: /^(?![ ]{6})/,
          subLanguage: "julia"
        }
      }],
      aliases: ["jldoctest"]
    };
  }
  tA.exports = s$;
});
var iA = f((dj, rA) => {
  var mo = "[0-9](_*[0-9])*",
    Ll = `\\.(${mo})`,
    kl = "[0-9a-fA-F](_*[0-9a-fA-F])*",
    c$ = {
      className: "number",
      variants: [{
        begin: `(\\b(${mo})((${Ll})|\\.)?|(${Ll}))[eE][+-]?(${mo})[fFdD]?\\b`
      }, {
        begin: `\\b(${mo})((${Ll})[fFdD]?\\b|\\.([fFdD]\\b)?)`
      }, {
        begin: `(${Ll})[fFdD]?\\b`
      }, {
        begin: `\\b(${mo})[fFdD]\\b`
      }, {
        begin: `\\b0[xX]((${kl})\\.?|(${kl})?\\.(${kl}))[pP][+-]?(${mo})[fFdD]?\\b`
      }, {
        begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
      }, {
        begin: `\\b0[xX](${kl})[lL]?\\b`
      }, {
        begin: "\\b0(_*[0-7])*[lL]?\\b"
      }, {
        begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
      }],
      relevance: 0
    };
  function l$(t) {
    let e = {
        keyword: "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
        built_in: "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
        literal: "true false null"
      },
      n = {
        className: "keyword",
        begin: /\b(break|continue|return|this)\b/,
        starts: {
          contains: [{
            className: "symbol",
            begin: /@\w+/
          }]
        }
      },
      r = {
        className: "symbol",
        begin: t.UNDERSCORE_IDENT_RE + "@"
      },
      i = {
        className: "subst",
        begin: /\$\{/,
        end: /\}/,
        contains: [t.C_NUMBER_MODE]
      },
      o = {
        className: "variable",
        begin: "\\$" + t.UNDERSCORE_IDENT_RE
      },
      a = {
        className: "string",
        variants: [{
          begin: '"""',
          end: '"""(?=[^"])',
          contains: [o, i]
        }, {
          begin: "'",
          end: "'",
          illegal: /\n/,
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          begin: '"',
          end: '"',
          illegal: /\n/,
          contains: [t.BACKSLASH_ESCAPE, o, i]
        }]
      };
    i.contains.push(a);
    let s = {
        className: "meta",
        begin: "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" + t.UNDERSCORE_IDENT_RE + ")?"
      },
      c = {
        className: "meta",
        begin: "@" + t.UNDERSCORE_IDENT_RE,
        contains: [{
          begin: /\(/,
          end: /\)/,
          contains: [t.inherit(a, {
            className: "string"
          }), "self"]
        }]
      },
      l = c$,
      d = t.COMMENT("/\\*", "\\*/", {
        contains: [t.C_BLOCK_COMMENT_MODE]
      }),
      _ = {
        variants: [{
          className: "type",
          begin: t.UNDERSCORE_IDENT_RE
        }, {
          begin: /\(/,
          end: /\)/,
          contains: []
        }]
      },
      u = _;
    return u.variants[1].contains = [_], _.variants[1].contains = [u], {
      name: "Kotlin",
      aliases: ["kt", "kts"],
      keywords: e,
      contains: [t.COMMENT("/\\*\\*", "\\*/", {
        relevance: 0,
        contains: [{
          className: "doctag",
          begin: "@[A-Za-z]+"
        }]
      }), t.C_LINE_COMMENT_MODE, d, n, r, s, c, {
        className: "function",
        beginKeywords: "fun",
        end: "[(]|$",
        returnBegin: !0,
        excludeEnd: !0,
        keywords: e,
        relevance: 5,
        contains: [{
          begin: t.UNDERSCORE_IDENT_RE + "\\s*\\(",
          returnBegin: !0,
          relevance: 0,
          contains: [t.UNDERSCORE_TITLE_MODE]
        }, {
          className: "type",
          begin: /</,
          end: />/,
          keywords: "reified",
          relevance: 0
        }, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          endsParent: !0,
          keywords: e,
          relevance: 0,
          contains: [{
            begin: /:/,
            end: /[=,\/]/,
            endsWithParent: !0,
            contains: [_, t.C_LINE_COMMENT_MODE, d],
            relevance: 0
          }, t.C_LINE_COMMENT_MODE, d, s, c, a, t.C_NUMBER_MODE]
        }, d]
      }, {
        begin: [/class|interface|trait/, /\s+/, t.UNDERSCORE_IDENT_RE],
        beginScope: {
          3: "title.class"
        },
        keywords: "class interface trait",
        end: /[:\{(]|$/,
        excludeEnd: !0,
        illegal: "extends implements",
        contains: [{
          beginKeywords: "public protected internal private constructor"
        }, t.UNDERSCORE_TITLE_MODE, {
          className: "type",
          begin: /</,
          end: />/,
          excludeBegin: !0,
          excludeEnd: !0,
          relevance: 0
        }, {
          className: "type",
          begin: /[,:]\s*/,
          end: /[<\(,){\s]|$/,
          excludeBegin: !0,
          returnEnd: !0
        }, s, c]
      }, a, {
        className: "meta",
        begin: "^#!/usr/bin/env",
        end: "$",
        illegal: `
`
      }, l]
    };
  }
  rA.exports = l$;
});
var aA = f((uj, oA) => {
  function d$(t) {
    let e = "[a-zA-Z_][\\w.]*",
      n = "<\\?(lasso(script)?|=)",
      r = "\\]|\\?>",
      i = {
        $pattern: e + "|&[lg]t;",
        literal: "true false none minimal full all void and or not bw nbw ew new cn ncn lt lte gt gte eq neq rx nrx ft",
        built_in: "array date decimal duration integer map pair string tag xml null boolean bytes keyword list locale queue set stack staticarray local var variable global data self inherited currentcapture givenblock",
        keyword: "cache database_names database_schemanames database_tablenames define_tag define_type email_batch encode_set html_comment handle handle_error header if inline iterate ljax_target link link_currentaction link_currentgroup link_currentrecord link_detail link_firstgroup link_firstrecord link_lastgroup link_lastrecord link_nextgroup link_nextrecord link_prevgroup link_prevrecord log loop namespace_using output_none portal private protect records referer referrer repeating resultset rows search_args search_arguments select sort_args sort_arguments thread_atomic value_list while abort case else fail_if fail_ifnot fail if_empty if_false if_null if_true loop_abort loop_continue loop_count params params_up return return_value run_children soap_definetag soap_lastrequest soap_lastresponse tag_name ascending average by define descending do equals frozen group handle_failure import in into join let match max min on order parent protected provide public require returnhome skip split_thread sum take thread to trait type where with yield yieldhome"
      },
      o = t.COMMENT("<!--", "-->", {
        relevance: 0
      }),
      a = {
        className: "meta",
        begin: "\\[noprocess\\]",
        starts: {
          end: "\\[/noprocess\\]",
          returnEnd: !0,
          contains: [o]
        }
      },
      s = {
        className: "meta",
        begin: "\\[/noprocess|" + n
      },
      c = {
        className: "symbol",
        begin: "'" + e + "'"
      },
      l = [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.inherit(t.C_NUMBER_MODE, {
        begin: t.C_NUMBER_RE + "|(-?infinity|NaN)\\b"
      }), t.inherit(t.APOS_STRING_MODE, {
        illegal: null
      }), t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null
      }), {
        className: "string",
        begin: "`",
        end: "`"
      }, {
        variants: [{
          begin: "[#$]" + e
        }, {
          begin: "#",
          end: "\\d+",
          illegal: "\\W"
        }]
      }, {
        className: "type",
        begin: "::\\s*",
        end: e,
        illegal: "\\W"
      }, {
        className: "params",
        variants: [{
          begin: "-(?!infinity)" + e,
          relevance: 0
        }, {
          begin: "(\\.\\.\\.)"
        }]
      }, {
        begin: /(->|\.)\s*/,
        relevance: 0,
        contains: [c]
      }, {
        className: "class",
        beginKeywords: "define",
        returnEnd: !0,
        end: "\\(|=>",
        contains: [t.inherit(t.TITLE_MODE, {
          begin: e + "(=(?!>))?|[-+*/%](?!>)"
        })]
      }];
    return {
      name: "Lasso",
      aliases: ["ls", "lassoscript"],
      case_insensitive: !0,
      keywords: i,
      contains: [{
        className: "meta",
        begin: r,
        relevance: 0,
        starts: {
          end: "\\[|" + n,
          returnEnd: !0,
          relevance: 0,
          contains: [o]
        }
      }, a, s, {
        className: "meta",
        begin: "\\[no_square_brackets",
        starts: {
          end: "\\[/no_square_brackets\\]",
          keywords: i,
          contains: [{
            className: "meta",
            begin: r,
            relevance: 0,
            starts: {
              end: "\\[noprocess\\]|" + n,
              returnEnd: !0,
              contains: [o]
            }
          }, a, s].concat(l)
        }
      }, {
        className: "meta",
        begin: "\\[",
        relevance: 0
      }, {
        className: "meta",
        begin: "^#!",
        end: "lasso9$",
        relevance: 10
      }].concat(l)
    };
  }
  oA.exports = d$;
});
var cA = f((_j, sA) => {
  function u$(t) {
    let n = t.regex.either(...["(?:NeedsTeXFormat|RequirePackage|GetIdInfo)", "Provides(?:Expl)?(?:Package|Class|File)", "(?:DeclareOption|ProcessOptions)", "(?:documentclass|usepackage|input|include)", "makeat(?:letter|other)", "ExplSyntax(?:On|Off)", "(?:new|renew|provide)?command", "(?:re)newenvironment", "(?:New|Renew|Provide|Declare)(?:Expandable)?DocumentCommand", "(?:New|Renew|Provide|Declare)DocumentEnvironment", "(?:(?:e|g|x)?def|let)", "(?:begin|end)", "(?:part|chapter|(?:sub){0,2}section|(?:sub)?paragraph)", "caption", "(?:label|(?:eq|page|name)?ref|(?:paren|foot|super)?cite)", "(?:alpha|beta|[Gg]amma|[Dd]elta|(?:var)?epsilon|zeta|eta|[Tt]heta|vartheta)", "(?:iota|(?:var)?kappa|[Ll]ambda|mu|nu|[Xx]i|[Pp]i|varpi|(?:var)rho)", "(?:[Ss]igma|varsigma|tau|[Uu]psilon|[Pp]hi|varphi|chi|[Pp]si|[Oo]mega)", "(?:frac|sum|prod|lim|infty|times|sqrt|leq|geq|left|right|middle|[bB]igg?)", "(?:[lr]angle|q?quad|[lcvdi]?dots|d?dot|hat|tilde|bar)"].map(W => W + "(?![a-zA-Z@:_])")),
      r = new RegExp(["(?:__)?[a-zA-Z]{2,}_[a-zA-Z](?:_?[a-zA-Z])+:[a-zA-Z]*", "[lgc]__?[a-zA-Z](?:_?[a-zA-Z])*_[a-zA-Z]{2,}", "[qs]__?[a-zA-Z](?:_?[a-zA-Z])+", "use(?:_i)?:[a-zA-Z]*", "(?:else|fi|or):", "(?:if|cs|exp):w", "(?:hbox|vbox):n", "::[a-zA-Z]_unbraced", "::[a-zA-Z:]"].map(W => W + "(?![a-zA-Z:_])").join("|")),
      i = [{
        begin: /[a-zA-Z@]+/
      }, {
        begin: /[^a-zA-Z@]?/
      }],
      o = [{
        begin: /\^{6}[0-9a-f]{6}/
      }, {
        begin: /\^{5}[0-9a-f]{5}/
      }, {
        begin: /\^{4}[0-9a-f]{4}/
      }, {
        begin: /\^{3}[0-9a-f]{3}/
      }, {
        begin: /\^{2}[0-9a-f]{2}/
      }, {
        begin: /\^{2}[\u0000-\u007f]/
      }],
      a = {
        className: "keyword",
        begin: /\\/,
        relevance: 0,
        contains: [{
          endsParent: !0,
          begin: n
        }, {
          endsParent: !0,
          begin: r
        }, {
          endsParent: !0,
          variants: o
        }, {
          endsParent: !0,
          relevance: 0,
          variants: i
        }]
      },
      s = {
        className: "params",
        relevance: 0,
        begin: /#+\d?/
      },
      c = {
        variants: o
      },
      l = {
        className: "built_in",
        relevance: 0,
        begin: /[$&^_]/
      },
      d = {
        className: "meta",
        begin: /% ?!(T[eE]X|tex|BIB|bib)/,
        end: "$",
        relevance: 10
      },
      _ = t.COMMENT("%", "$", {
        relevance: 0
      }),
      u = [a, s, c, l, d, _],
      p = {
        begin: /\{/,
        end: /\}/,
        relevance: 0,
        contains: ["self", ...u]
      },
      g = t.inherit(p, {
        relevance: 0,
        endsParent: !0,
        contains: [p, ...u]
      }),
      S = {
        begin: /\[/,
        end: /\]/,
        endsParent: !0,
        relevance: 0,
        contains: [p, ...u]
      },
      T = {
        begin: /\s+/,
        relevance: 0
      },
      N = [g],
      v = [S],
      y = function (W, O) {
        return {
          contains: [T],
          starts: {
            relevance: 0,
            contains: W,
            starts: O
          }
        };
      },
      A = function (W, O) {
        return {
          begin: "\\\\" + W + "(?![a-zA-Z@:_])",
          keywords: {
            $pattern: /\\[a-zA-Z]+/,
            keyword: "\\" + W
          },
          relevance: 0,
          contains: [T],
          starts: O
        };
      },
      P = function (W, O) {
        return t.inherit({
          begin: "\\\\begin(?=[ 	]*(\\r?\\n[ 	]*)?\\{" + W + "\\})",
          keywords: {
            $pattern: /\\[a-zA-Z]+/,
            keyword: "\\begin"
          },
          relevance: 0
        }, y(N, O));
      },
      F = (W = "string") => t.END_SAME_AS_BEGIN({
        className: W,
        begin: /(.|\r?\n)/,
        end: /(.|\r?\n)/,
        excludeBegin: !0,
        excludeEnd: !0,
        endsParent: !0
      }),
      G = function (W) {
        return {
          className: "string",
          end: "(?=\\\\end\\{" + W + "\\})"
        };
      },
      L = (W = "string") => ({
        relevance: 0,
        begin: /\{/,
        starts: {
          endsParent: !0,
          contains: [{
            className: W,
            end: /(?=\})/,
            endsParent: !0,
            contains: [{
              begin: /\{/,
              end: /\}/,
              relevance: 0,
              contains: ["self"]
            }]
          }]
        }
      }),
      K = [...["verb", "lstinline"].map(W => A(W, {
        contains: [F()]
      })), A("mint", y(N, {
        contains: [F()]
      })), A("mintinline", y(N, {
        contains: [L(), F()]
      })), A("url", {
        contains: [L("link"), L("link")]
      }), A("hyperref", {
        contains: [L("link")]
      }), A("href", y(v, {
        contains: [L("link")]
      })), ...[].concat(...["", "\\*"].map(W => [P("verbatim" + W, G("verbatim" + W)), P("filecontents" + W, y(N, G("filecontents" + W))), ...["", "B", "L"].map(O => P(O + "Verbatim" + W, y(v, G(O + "Verbatim" + W))))])), P("minted", y(v, y(N, G("minted"))))];
    return {
      name: "LaTeX",
      aliases: ["tex"],
      contains: [...K, ...u]
    };
  }
  sA.exports = u$;
});
var dA = f((pj, lA) => {
  function _$(t) {
    return {
      name: "LDIF",
      contains: [{
        className: "attribute",
        match: "^dn(?=:)",
        relevance: 10
      }, {
        className: "attribute",
        match: "^\\w+(?=:)"
      }, {
        className: "literal",
        match: "^-"
      }, t.HASH_COMMENT_MODE]
    };
  }
  lA.exports = _$;
});