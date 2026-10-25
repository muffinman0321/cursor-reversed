var tN = f((_Z, eN) => {
  function iV(t) {
    let e = {
        $pattern: t.UNDERSCORE_IDENT_RE,
        keyword: "abstract alias align asm assert auto body break byte case cast catch class const continue debug default delete deprecated do else enum export extern final finally for foreach foreach_reverse|10 goto if immutable import in inout int interface invariant is lazy macro mixin module new nothrow out override package pragma private protected public pure ref return scope shared static struct super switch synchronized template this throw try typedef typeid typeof union unittest version void volatile while with __FILE__ __LINE__ __gshared|10 __thread __traits __DATE__ __EOF__ __TIME__ __TIMESTAMP__ __VENDOR__ __VERSION__",
        built_in: "bool cdouble cent cfloat char creal dchar delegate double dstring float function idouble ifloat ireal long real short string ubyte ucent uint ulong ushort wchar wstring",
        literal: "false null true"
      },
      n = "(0|[1-9][\\d_]*)",
      r = "(0|[1-9][\\d_]*|\\d[\\d_]*|[\\d_]+?\\d)",
      i = "0[bB][01_]+",
      o = "([\\da-fA-F][\\da-fA-F_]*|_[\\da-fA-F][\\da-fA-F_]*)",
      a = "0[xX]" + o,
      s = "([eE][+-]?" + r + ")",
      c = "(" + r + "(\\.\\d*|" + s + ")|\\d+\\." + r + "|\\." + n + s + "?)",
      l = "(0[xX](" + o + "\\." + o + "|\\.?" + o + ")[pP][+-]?" + r + ")",
      d = "(" + n + "|" + i + "|" + a + ")",
      _ = "(" + l + "|" + c + ")",
      u = `\\\\(['"\\?\\\\abfnrtv]|u[\\dA-Fa-f]{4}|[0-7]{1,3}|x[\\dA-Fa-f]{2}|U[\\dA-Fa-f]{8})|&[a-zA-Z\\d]{2,};`,
      p = {
        className: "number",
        begin: "\\b" + d + "(L|u|U|Lu|LU|uL|UL)?",
        relevance: 0
      },
      g = {
        className: "number",
        begin: "\\b(" + _ + "([fF]|L|i|[fF]i|Li)?|" + d + "(i|[fF]i|Li))",
        relevance: 0
      },
      S = {
        className: "string",
        begin: "'(" + u + "|.)",
        end: "'",
        illegal: "."
      },
      N = {
        className: "string",
        begin: '"',
        contains: [{
          begin: u,
          relevance: 0
        }],
        end: '"[cwd]?'
      },
      v = {
        className: "string",
        begin: '[rq]"',
        end: '"[cwd]?',
        relevance: 5
      },
      y = {
        className: "string",
        begin: "`",
        end: "`[cwd]?"
      },
      A = {
        className: "string",
        begin: 'x"[\\da-fA-F\\s\\n\\r]*"[cwd]?',
        relevance: 10
      },
      P = {
        className: "string",
        begin: 'q"\\{',
        end: '\\}"'
      },
      F = {
        className: "meta",
        begin: "^#!",
        end: "$",
        relevance: 5
      },
      G = {
        className: "meta",
        begin: "#(line)",
        end: "$",
        relevance: 5
      },
      L = {
        className: "keyword",
        begin: "@[a-zA-Z_][a-zA-Z_\\d]*"
      },
      K = t.COMMENT("\\/\\+", "\\+\\/", {
        contains: ["self"],
        relevance: 10
      });
    return {
      name: "D",
      keywords: e,
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, K, A, N, v, y, P, g, p, S, F, G, L]
    };
  }
  eN.exports = iV;
});
var rN = f((pZ, nN) => {
  function oV(t) {
    let e = t.regex,
      n = {
        begin: /<\/?[A-Za-z_]/,
        end: ">",
        subLanguage: "xml",
        relevance: 0
      },
      r = {
        begin: "^[-\\*]{3,}",
        end: "$"
      },
      i = {
        className: "code",
        variants: [{
          begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*"
        }, {
          begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*"
        }, {
          begin: "```",
          end: "```+[ ]*$"
        }, {
          begin: "~~~",
          end: "~~~+[ ]*$"
        }, {
          begin: "`.+?`"
        }, {
          begin: "(?=^( {4}|\\t))",
          contains: [{
            begin: "^( {4}|\\t)",
            end: "(\\n)$"
          }],
          relevance: 0
        }]
      },
      o = {
        className: "bullet",
        begin: "^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",
        end: "\\s+",
        excludeEnd: !0
      },
      a = {
        begin: /^\[[^\n]+\]:/,
        returnBegin: !0,
        contains: [{
          className: "symbol",
          begin: /\[/,
          end: /\]/,
          excludeBegin: !0,
          excludeEnd: !0
        }, {
          className: "link",
          begin: /:\s*/,
          end: /$/,
          excludeBegin: !0
        }]
      },
      s = /[A-Za-z][A-Za-z0-9+.-]*/,
      c = {
        variants: [{
          begin: /\[.+?\]\[.*?\]/,
          relevance: 0
        }, {
          begin: /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
          relevance: 2
        }, {
          begin: e.concat(/\[.+?\]\(/, s, /:\/\/.*?\)/),
          relevance: 2
        }, {
          begin: /\[.+?\]\([./?&#].*?\)/,
          relevance: 1
        }, {
          begin: /\[.*?\]\(.*?\)/,
          relevance: 0
        }],
        returnBegin: !0,
        contains: [{
          match: /\[(?=\])/
        }, {
          className: "string",
          relevance: 0,
          begin: "\\[",
          end: "\\]",
          excludeBegin: !0,
          returnEnd: !0
        }, {
          className: "link",
          relevance: 0,
          begin: "\\]\\(",
          end: "\\)",
          excludeBegin: !0,
          excludeEnd: !0
        }, {
          className: "symbol",
          relevance: 0,
          begin: "\\]\\[",
          end: "\\]",
          excludeBegin: !0,
          excludeEnd: !0
        }]
      },
      l = {
        className: "strong",
        contains: [],
        variants: [{
          begin: /_{2}(?!\s)/,
          end: /_{2}/
        }, {
          begin: /\*{2}(?!\s)/,
          end: /\*{2}/
        }]
      },
      d = {
        className: "emphasis",
        contains: [],
        variants: [{
          begin: /\*(?![*\s])/,
          end: /\*/
        }, {
          begin: /_(?![_\s])/,
          end: /_/,
          relevance: 0
        }]
      },
      _ = t.inherit(l, {
        contains: []
      }),
      u = t.inherit(d, {
        contains: []
      });
    l.contains.push(u), d.contains.push(_);
    let p = [n, c];
    return [l, d, _, u].forEach(T => {
      T.contains = T.contains.concat(p);
    }), p = p.concat(l, d), {
      name: "Markdown",
      aliases: ["md", "mkdown", "mkd"],
      contains: [{
        className: "section",
        variants: [{
          begin: "^#{1,6}",
          end: "$",
          contains: p
        }, {
          begin: "(?=^.+?\\n[=-]{2,}$)",
          contains: [{
            begin: "^[=-]*$"
          }, {
            begin: "^",
            end: "\\n",
            contains: p
          }]
        }]
      }, n, o, l, d, {
        className: "quote",
        begin: "^>\\s+",
        contains: p,
        end: "$"
      }, i, r, c, a]
    };
  }
  nN.exports = oV;
});
var oN = f((mZ, iN) => {
  function aV(t) {
    let e = {
        className: "subst",
        variants: [{
          begin: "\\$[A-Za-z0-9_]+"
        }]
      },
      n = {
        className: "subst",
        variants: [{
          begin: /\$\{/,
          end: /\}/
        }],
        keywords: "true false null this is new super"
      },
      r = {
        className: "string",
        variants: [{
          begin: "r'''",
          end: "'''"
        }, {
          begin: 'r"""',
          end: '"""'
        }, {
          begin: "r'",
          end: "'",
          illegal: "\\n"
        }, {
          begin: 'r"',
          end: '"',
          illegal: "\\n"
        }, {
          begin: "'''",
          end: "'''",
          contains: [t.BACKSLASH_ESCAPE, e, n]
        }, {
          begin: '"""',
          end: '"""',
          contains: [t.BACKSLASH_ESCAPE, e, n]
        }, {
          begin: "'",
          end: "'",
          illegal: "\\n",
          contains: [t.BACKSLASH_ESCAPE, e, n]
        }, {
          begin: '"',
          end: '"',
          illegal: "\\n",
          contains: [t.BACKSLASH_ESCAPE, e, n]
        }]
      };
    n.contains = [t.C_NUMBER_MODE, r];
    let i = ["Comparable", "DateTime", "Duration", "Function", "Iterable", "Iterator", "List", "Map", "Match", "Object", "Pattern", "RegExp", "Set", "Stopwatch", "String", "StringBuffer", "StringSink", "Symbol", "Type", "Uri", "bool", "double", "int", "num", "Element", "ElementList"],
      o = i.map(c => `${c}?`);
    return {
      name: "Dart",
      keywords: {
        keyword: ["abstract", "as", "assert", "async", "await", "base", "break", "case", "catch", "class", "const", "continue", "covariant", "default", "deferred", "do", "dynamic", "else", "enum", "export", "extends", "extension", "external", "factory", "false", "final", "finally", "for", "Function", "get", "hide", "if", "implements", "import", "in", "interface", "is", "late", "library", "mixin", "new", "null", "on", "operator", "part", "required", "rethrow", "return", "sealed", "set", "show", "static", "super", "switch", "sync", "this", "throw", "true", "try", "typedef", "var", "void", "when", "while", "with", "yield"],
        built_in: i.concat(o).concat(["Never", "Null", "dynamic", "print", "document", "querySelector", "querySelectorAll", "window"]),
        $pattern: /[A-Za-z][A-Za-z0-9_]*\??/
      },
      contains: [r, t.COMMENT(/\/\*\*(?!\/)/, /\*\//, {
        subLanguage: "markdown",
        relevance: 0
      }), t.COMMENT(/\/{3,} ?/, /$/, {
        contains: [{
          subLanguage: "markdown",
          begin: ".",
          end: "$",
          relevance: 0
        }]
      }), t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "class",
        beginKeywords: "class interface",
        end: /\{/,
        excludeEnd: !0,
        contains: [{
          beginKeywords: "extends implements"
        }, t.UNDERSCORE_TITLE_MODE]
      }, t.C_NUMBER_MODE, {
        className: "meta",
        begin: "@[A-Za-z]+"
      }, {
        begin: "=>"
      }]
    };
  }
  iN.exports = aV;
});
var sN = f((gZ, aN) => {
  function sV(t) {
    let e = ["exports", "register", "file", "shl", "array", "record", "property", "for", "mod", "while", "set", "ally", "label", "uses", "raise", "not", "stored", "class", "safecall", "var", "interface", "or", "private", "static", "exit", "index", "inherited", "to", "else", "stdcall", "override", "shr", "asm", "far", "resourcestring", "finalization", "packed", "virtual", "out", "and", "protected", "library", "do", "xorwrite", "goto", "near", "function", "end", "div", "overload", "object", "unit", "begin", "string", "on", "inline", "repeat", "until", "destructor", "write", "message", "program", "with", "read", "initialization", "except", "default", "nil", "if", "case", "cdecl", "in", "downto", "threadvar", "of", "try", "pascal", "const", "external", "constructor", "type", "public", "then", "implementation", "finally", "published", "procedure", "absolute", "reintroduce", "operator", "as", "is", "abstract", "alias", "assembler", "bitpacked", "break", "continue", "cppdecl", "cvar", "enumerator", "experimental", "platform", "deprecated", "unimplemented", "dynamic", "export", "far16", "forward", "generic", "helper", "implements", "interrupt", "iochecks", "local", "name", "nodefault", "noreturn", "nostackframe", "oldfpccall", "otherwise", "saveregisters", "softfloat", "specialize", "strict", "unaligned", "varargs"],
      n = [t.C_LINE_COMMENT_MODE, t.COMMENT(/\{/, /\}/, {
        relevance: 0
      }), t.COMMENT(/\(\*/, /\*\)/, {
        relevance: 10
      })],
      r = {
        className: "meta",
        variants: [{
          begin: /\{\$/,
          end: /\}/
        }, {
          begin: /\(\*\$/,
          end: /\*\)/
        }]
      },
      i = {
        className: "string",
        begin: /'/,
        end: /'/,
        contains: [{
          begin: /''/
        }]
      },
      o = {
        className: "number",
        relevance: 0,
        variants: [{
          begin: "\\$[0-9A-Fa-f]+"
        }, {
          begin: "&[0-7]+"
        }, {
          begin: "%[01]+"
        }]
      },
      a = {
        className: "string",
        begin: /(#\d+)+/
      },
      s = {
        begin: t.IDENT_RE + "\\s*=\\s*class\\s*\\(",
        returnBegin: !0,
        contains: [t.TITLE_MODE]
      },
      c = {
        className: "function",
        beginKeywords: "function constructor destructor procedure",
        end: /[:;]/,
        keywords: "function constructor|10 destructor|10 procedure|10",
        contains: [t.TITLE_MODE, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: e,
          contains: [i, a, r].concat(n)
        }, r].concat(n)
      };
    return {
      name: "Delphi",
      aliases: ["dpr", "dfm", "pas", "pascal"],
      case_insensitive: !0,
      keywords: e,
      illegal: /"|\$[G-Zg-z]|\/\*|<\/|\|/,
      contains: [i, a, t.NUMBER_MODE, o, s, c, r].concat(n)
    };
  }
  aN.exports = sV;
});
var lN = f((fZ, cN) => {
  function cV(t) {
    let e = t.regex;
    return {
      name: "Diff",
      aliases: ["patch"],
      contains: [{
        className: "meta",
        relevance: 10,
        match: e.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/, /^\*\*\* +\d+,\d+ +\*\*\*\*$/, /^--- +\d+,\d+ +----$/)
      }, {
        className: "comment",
        variants: [{
          begin: e.either(/Index: /, /^index/, /={3,}/, /^-{3}/, /^\*{3} /, /^\+{3}/, /^diff --git/),
          end: /$/
        }, {
          match: /^\*{15}$/
        }]
      }, {
        className: "addition",
        begin: /^\+/,
        end: /$/
      }, {
        className: "deletion",
        begin: /^-/,
        end: /$/
      }, {
        className: "addition",
        begin: /^!/,
        end: /$/
      }]
    };
  }
  cN.exports = cV;
});
var uN = f((EZ, dN) => {
  function lV(t) {
    let e = {
      begin: /\|[A-Za-z]+:?/,
      keywords: {
        name: "truncatewords removetags linebreaksbr yesno get_digit timesince random striptags filesizeformat escape linebreaks length_is ljust rjust cut urlize fix_ampersands title floatformat capfirst pprint divisibleby add make_list unordered_list urlencode timeuntil urlizetrunc wordcount stringformat linenumbers slice date dictsort dictsortreversed default_if_none pluralize lower join center default truncatewords_html upper length phone2numeric wordwrap time addslashes slugify first escapejs force_escape iriencode last safe safeseq truncatechars localize unlocalize localtime utc timezone"
      },
      contains: [t.QUOTE_STRING_MODE, t.APOS_STRING_MODE]
    };
    return {
      name: "Django",
      aliases: ["jinja"],
      case_insensitive: !0,
      subLanguage: "xml",
      contains: [t.COMMENT(/\{%\s*comment\s*%\}/, /\{%\s*endcomment\s*%\}/), t.COMMENT(/\{#/, /#\}/), {
        className: "template-tag",
        begin: /\{%/,
        end: /%\}/,
        contains: [{
          className: "name",
          begin: /\w+/,
          keywords: {
            name: "comment endcomment load templatetag ifchanged endifchanged if endif firstof for endfor ifnotequal endifnotequal widthratio extends include spaceless endspaceless regroup ifequal endifequal ssi now with cycle url filter endfilter debug block endblock else autoescape endautoescape csrf_token empty elif endwith static trans blocktrans endblocktrans get_static_prefix get_media_prefix plural get_current_language language get_available_languages get_current_language_bidi get_language_info get_language_info_list localize endlocalize localtime endlocaltime timezone endtimezone get_current_timezone verbatim"
          },
          starts: {
            endsWithParent: !0,
            keywords: "in by as",
            contains: [e],
            relevance: 0
          }
        }]
      }, {
        className: "template-variable",
        begin: /\{\{/,
        end: /\}\}/,
        contains: [e]
      }]
    };
  }
  dN.exports = lV;
});
var pN = f((SZ, _N) => {
  function dV(t) {
    return {
      name: "DNS Zone",
      aliases: ["bind", "zone"],
      keywords: ["IN", "A", "AAAA", "AFSDB", "APL", "CAA", "CDNSKEY", "CDS", "CERT", "CNAME", "DHCID", "DLV", "DNAME", "DNSKEY", "DS", "HIP", "IPSECKEY", "KEY", "KX", "LOC", "MX", "NAPTR", "NS", "NSEC", "NSEC3", "NSEC3PARAM", "PTR", "RRSIG", "RP", "SIG", "SOA", "SRV", "SSHFP", "TA", "TKEY", "TLSA", "TSIG", "TXT"],
      contains: [t.COMMENT(";", "$", {
        relevance: 0
      }), {
        className: "meta",
        begin: /^\$(TTL|GENERATE|INCLUDE|ORIGIN)\b/
      }, {
        className: "number",
        begin: "((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:)))\\b"
      }, {
        className: "number",
        begin: "((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]).){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\b"
      }, t.inherit(t.NUMBER_MODE, {
        begin: /\b\d+[dhwm]?/
      })]
    };
  }
  _N.exports = dV;
});
var gN = f((hZ, mN) => {
  function uV(t) {
    return {
      name: "Dockerfile",
      aliases: ["docker"],
      case_insensitive: !0,
      keywords: ["from", "maintainer", "expose", "env", "arg", "user", "onbuild", "stopsignal"],
      contains: [t.HASH_COMMENT_MODE, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, t.NUMBER_MODE, {
        beginKeywords: "run cmd entrypoint volume add copy workdir label healthcheck shell",
        starts: {
          end: /[^\\]$/,
          subLanguage: "bash"
        }
      }],
      illegal: "</"
    };
  }
  mN.exports = uV;
});
var EN = f((TZ, fN) => {
  function _V(t) {
    let e = t.COMMENT(/^\s*@?rem\b/, /$/, {
      relevance: 10
    });
    return {
      name: "Batch file (DOS)",
      aliases: ["bat", "cmd"],
      case_insensitive: !0,
      illegal: /\/\*/,
      keywords: {
        keyword: ["if", "else", "goto", "for", "in", "do", "call", "exit", "not", "exist", "errorlevel", "defined", "equ", "neq", "lss", "leq", "gtr", "geq"],
        built_in: ["prn", "nul", "lpt3", "lpt2", "lpt1", "con", "com4", "com3", "com2", "com1", "aux", "shift", "cd", "dir", "echo", "setlocal", "endlocal", "set", "pause", "copy", "append", "assoc", "at", "attrib", "break", "cacls", "cd", "chcp", "chdir", "chkdsk", "chkntfs", "cls", "cmd", "color", "comp", "compact", "convert", "date", "dir", "diskcomp", "diskcopy", "doskey", "erase", "fs", "find", "findstr", "format", "ftype", "graftabl", "help", "keyb", "label", "md", "mkdir", "mode", "more", "move", "path", "pause", "print", "popd", "pushd", "promt", "rd", "recover", "rem", "rename", "replace", "restore", "rmdir", "shift", "sort", "start", "subst", "time", "title", "tree", "type", "ver", "verify", "vol", "ping", "net", "ipconfig", "taskkill", "xcopy", "ren", "del"]
      },
      contains: [{
        className: "variable",
        begin: /%%[^ ]|%[^ ]+?%|![^ ]+?!/
      }, {
        className: "function",
        begin: {
          className: "symbol",
          begin: "^\\s*[A-Za-z._?][A-Za-z0-9_$#@~.?]*(:|\\s+label)",
          relevance: 0
        }.begin,
        end: "goto:eof",
        contains: [t.inherit(t.TITLE_MODE, {
          begin: "([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*"
        }), e]
      }, {
        className: "number",
        begin: "\\b\\d+",
        relevance: 0
      }, e]
    };
  }
  fN.exports = _V;
});
var hN = f((bZ, SN) => {
  function pV(t) {
    return {
      keywords: "dsconfig",
      contains: [{
        className: "keyword",
        begin: "^dsconfig",
        end: /\s/,
        excludeEnd: !0,
        relevance: 10
      }, {
        className: "built_in",
        begin: /(list|create|get|set|delete)-(\w+)/,
        end: /\s/,
        excludeEnd: !0,
        illegal: "!@#$%^&*()",
        relevance: 10
      }, {
        className: "built_in",
        begin: /--(\w+)/,
        end: /\s/,
        excludeEnd: !0
      }, {
        className: "string",
        begin: /"/,
        end: /"/
      }, {
        className: "string",
        begin: /'/,
        end: /'/
      }, {
        className: "string",
        begin: /[\w\-?]+:\w+/,
        end: /\W/,
        relevance: 0
      }, {
        className: "string",
        begin: /\w+(\-\w+)*/,
        end: /(?=\W)/,
        relevance: 0
      }, t.HASH_COMMENT_MODE]
    };
  }
  SN.exports = pV;
});
var bN = f((CZ, TN) => {
  function mV(t) {
    let e = {
        className: "string",
        variants: [t.inherit(t.QUOTE_STRING_MODE, {
          begin: '((u8?|U)|L)?"'
        }), {
          begin: '(u8?|U)?R"',
          end: '"',
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          begin: "'\\\\?.",
          end: "'",
          illegal: "."
        }]
      },
      n = {
        className: "number",
        variants: [{
          begin: "\\b(\\d+(\\.\\d*)?|\\.\\d+)(u|U|l|L|ul|UL|f|F)"
        }, {
          begin: t.C_NUMBER_RE
        }],
        relevance: 0
      },
      r = {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: {
          keyword: "if else elif endif define undef ifdef ifndef"
        },
        contains: [{
          begin: /\\\n/,
          relevance: 0
        }, {
          beginKeywords: "include",
          end: "$",
          keywords: {
            keyword: "include"
          },
          contains: [t.inherit(e, {
            className: "string"
          }), {
            className: "string",
            begin: "<",
            end: ">",
            illegal: "\\n"
          }]
        }, e, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE]
      },
      i = {
        className: "variable",
        begin: /&[a-z\d_]*\b/
      },
      o = {
        className: "keyword",
        begin: "/[a-z][a-z\\d-]*/"
      },
      a = {
        className: "symbol",
        begin: "^\\s*[a-zA-Z_][a-zA-Z\\d_]*:"
      },
      s = {
        className: "params",
        relevance: 0,
        begin: "<",
        end: ">",
        contains: [n, i]
      },
      c = {
        className: "title.class",
        begin: /[a-zA-Z_][a-zA-Z\d_@-]*(?=\s\{)/,
        relevance: .2
      },
      l = {
        className: "title.class",
        begin: /^\/(?=\s*\{)/,
        relevance: 10
      },
      d = {
        match: /[a-z][a-z-,]+(?=;)/,
        relevance: 0,
        scope: "attr"
      },
      _ = {
        relevance: 0,
        match: [/[a-z][a-z-,]+/, /\s*/, /=/],
        scope: {
          1: "attr",
          3: "operator"
        }
      },
      u = {
        scope: "punctuation",
        relevance: 0,
        match: /\};|[;{}]/
      };
    return {
      name: "Device Tree",
      contains: [l, i, o, a, c, _, d, s, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, n, e, r, u, {
        begin: t.IDENT_RE + "::",
        keywords: ""
      }]
    };
  }
  TN.exports = mV;
});
var vN = f((vZ, CN) => {
  function gV(t) {
    return {
      name: "Dust",
      aliases: ["dst"],
      case_insensitive: !0,
      subLanguage: "xml",
      contains: [{
        className: "template-tag",
        begin: /\{[#\/]/,
        end: /\}/,
        illegal: /;/,
        contains: [{
          className: "name",
          begin: /[a-zA-Z\.-]+/,
          starts: {
            endsWithParent: !0,
            relevance: 0,
            contains: [t.QUOTE_STRING_MODE]
          }
        }]
      }, {
        className: "template-variable",
        begin: /\{/,
        end: /\}/,
        illegal: /;/,
        keywords: "if eq ne lt lte gt gte select default math sep"
      }]
    };
  }
  CN.exports = gV;
});
var yN = f((RZ, RN) => {
  function fV(t) {
    let e = t.COMMENT(/\(\*/, /\*\)/),
      n = {
        className: "attribute",
        begin: /^[ ]*[a-zA-Z]+([\s_-]+[a-zA-Z]+)*/
      },
      i = {
        begin: /=/,
        end: /[.;]/,
        contains: [e, {
          className: "meta",
          begin: /\?.*\?/
        }, {
          className: "string",
          variants: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, {
            begin: "`",
            end: "`"
          }]
        }]
      };
    return {
      name: "Extended Backus-Naur Form",
      illegal: /\S/,
      contains: [e, n, i]
    };
  }
  RN.exports = fV;
});
var NN = f((yZ, ON) => {
  function EV(t) {
    let e = t.regex,
      n = "[a-zA-Z_][a-zA-Z0-9_.]*(!|\\?)?",
      r = "[a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?",
      a = {
        $pattern: n,
        keyword: ["after", "alias", "and", "case", "catch", "cond", "defstruct", "defguard", "do", "else", "end", "fn", "for", "if", "import", "in", "not", "or", "quote", "raise", "receive", "require", "reraise", "rescue", "try", "unless", "unquote", "unquote_splicing", "use", "when", "with|0"],
        literal: ["false", "nil", "true"]
      },
      s = {
        className: "subst",
        begin: /#\{/,
        end: /\}/,
        keywords: a
      },
      c = {
        className: "number",
        begin: "(\\b0o[0-7_]+)|(\\b0b[01_]+)|(\\b0x[0-9a-fA-F_]+)|(-?\\b[0-9][0-9_]*(\\.[0-9_]+([eE][-+]?[0-9]+)?)?)",
        relevance: 0
      },
      d = {
        match: /\\[\s\S]/,
        scope: "char.escape",
        relevance: 0
      },
      _ = `[/|([{<"']`,
      u = [{
        begin: /"/,
        end: /"/
      }, {
        begin: /'/,
        end: /'/
      }, {
        begin: /\//,
        end: /\//
      }, {
        begin: /\|/,
        end: /\|/
      }, {
        begin: /\(/,
        end: /\)/
      }, {
        begin: /\[/,
        end: /\]/
      }, {
        begin: /\{/,
        end: /\}/
      }, {
        begin: /</,
        end: />/
      }],
      p = P => ({
        scope: "char.escape",
        begin: e.concat(/\\/, P),
        relevance: 0
      }),
      g = {
        className: "string",
        begin: "~[a-z](?=" + _ + ")",
        contains: u.map(P => t.inherit(P, {
          contains: [p(P.end), d, s]
        }))
      },
      S = {
        className: "string",
        begin: "~[A-Z](?=" + _ + ")",
        contains: u.map(P => t.inherit(P, {
          contains: [p(P.end)]
        }))
      },
      T = {
        className: "regex",
        variants: [{
          begin: "~r(?=" + _ + ")",
          contains: u.map(P => t.inherit(P, {
            end: e.concat(P.end, /[uismxfU]{0,7}/),
            contains: [p(P.end), d, s]
          }))
        }, {
          begin: "~R(?=" + _ + ")",
          contains: u.map(P => t.inherit(P, {
            end: e.concat(P.end, /[uismxfU]{0,7}/),
            contains: [p(P.end)]
          }))
        }]
      },
      N = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE, s],
        variants: [{
          begin: /"""/,
          end: /"""/
        }, {
          begin: /'''/,
          end: /'''/
        }, {
          begin: /~S"""/,
          end: /"""/,
          contains: []
        }, {
          begin: /~S"/,
          end: /"/,
          contains: []
        }, {
          begin: /~S'''/,
          end: /'''/,
          contains: []
        }, {
          begin: /~S'/,
          end: /'/,
          contains: []
        }, {
          begin: /'/,
          end: /'/
        }, {
          begin: /"/,
          end: /"/
        }]
      },
      v = {
        className: "function",
        beginKeywords: "def defp defmacro defmacrop",
        end: /\B\b/,
        contains: [t.inherit(t.TITLE_MODE, {
          begin: n,
          endsParent: !0
        })]
      },
      y = t.inherit(v, {
        className: "class",
        beginKeywords: "defimpl defmodule defprotocol defrecord",
        end: /\bdo\b|$|;/
      }),
      A = [N, T, S, g, t.HASH_COMMENT_MODE, y, v, {
        begin: "::"
      }, {
        className: "symbol",
        begin: ":(?![\\s:])",
        contains: [N, {
          begin: r
        }],
        relevance: 0
      }, {
        className: "symbol",
        begin: n + ":(?!:)",
        relevance: 0
      }, {
        className: "title.class",
        begin: /(\b[A-Z][a-zA-Z0-9_]+)/,
        relevance: 0
      }, c, {
        className: "variable",
        begin: "(\\$\\W)|((\\$|@@?)(\\w+))"
      }];
    return s.contains = A, {
      name: "Elixir",
      aliases: ["ex", "exs"],
      keywords: a,
      contains: A
    };
  }
  ON.exports = EV;
});
var AN = f((OZ, IN) => {
  function SV(t) {
    let e = {
        variants: [t.COMMENT("--", "$"), t.COMMENT(/\{-/, /-\}/, {
          contains: ["self"]
        })]
      },
      n = {
        className: "type",
        begin: "\\b[A-Z][\\w']*",
        relevance: 0
      },
      r = {
        begin: "\\(",
        end: "\\)",
        illegal: '"',
        contains: [{
          className: "type",
          begin: "\\b[A-Z][\\w]*(\\((\\.\\.|,|\\w+)\\))?"
        }, e]
      },
      i = {
        begin: /\{/,
        end: /\}/,
        contains: r.contains
      },
      o = {
        className: "string",
        begin: "'\\\\?.",
        end: "'",
        illegal: "."
      };
    return {
      name: "Elm",
      keywords: ["let", "in", "if", "then", "else", "case", "of", "where", "module", "import", "exposing", "type", "alias", "as", "infix", "infixl", "infixr", "port", "effect", "command", "subscription"],
      contains: [{
        beginKeywords: "port effect module",
        end: "exposing",
        keywords: "port effect module where command subscription exposing",
        contains: [r, e],
        illegal: "\\W\\.|;"
      }, {
        begin: "import",
        end: "$",
        keywords: "import as exposing",
        contains: [r, e],
        illegal: "\\W\\.|;"
      }, {
        begin: "type",
        end: "$",
        keywords: "type alias",
        contains: [n, r, i, e]
      }, {
        beginKeywords: "infix infixl infixr",
        end: "$",
        contains: [t.C_NUMBER_MODE, e]
      }, {
        begin: "port",
        end: "$",
        keywords: "port",
        contains: [e]
      }, o, t.QUOTE_STRING_MODE, t.C_NUMBER_MODE, n, t.inherit(t.TITLE_MODE, {
        begin: "^[_a-z][\\w']*"
      }), e, {
        begin: "->|<-"
      }],
      illegal: /;/
    };
  }
  IN.exports = SV;
});