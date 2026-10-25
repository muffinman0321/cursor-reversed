var jx = f((J6, Zx) => {
  function Dz(t) {
    let e = ["if", "then", "else", "do", "while", "until", "for", "loop", "import", "with", "is", "as", "where", "when", "by", "data", "constant", "integer", "real", "text", "name", "boolean", "symbol", "infix", "prefix", "postfix", "block", "tree"],
      n = ["in", "mod", "rem", "and", "or", "xor", "not", "abs", "sign", "floor", "ceil", "sqrt", "sin", "cos", "tan", "asin", "acos", "atan", "exp", "expm1", "log", "log2", "log10", "log1p", "pi", "at", "text_length", "text_range", "text_find", "text_replace", "contains", "page", "slide", "basic_slide", "title_slide", "title", "subtitle", "fade_in", "fade_out", "fade_at", "clear_color", "color", "line_color", "line_width", "texture_wrap", "texture_transform", "texture", "scale_?x", "scale_?y", "scale_?z?", "translate_?x", "translate_?y", "translate_?z?", "rotate_?x", "rotate_?y", "rotate_?z?", "rectangle", "circle", "ellipse", "sphere", "path", "line_to", "move_to", "quad_to", "curve_to", "theme", "background", "contents", "locally", "time", "mouse_?x", "mouse_?y", "mouse_buttons"],
      r = ["ObjectLoader", "Animate", "MovieCredits", "Slides", "Filters", "Shading", "Materials", "LensFlare", "Mapping", "VLCAudioVideo", "StereoDecoder", "PointCloud", "NetworkAccess", "RemoteControl", "RegExp", "ChromaKey", "Snowfall", "NodeJS", "Speech", "Charts"],
      o = {
        $pattern: /[a-zA-Z][a-zA-Z0-9_?]*/,
        keyword: e,
        literal: ["true", "false", "nil"],
        built_in: n.concat(r)
      },
      a = {
        className: "string",
        begin: '"',
        end: '"',
        illegal: "\\n"
      },
      s = {
        className: "string",
        begin: "'",
        end: "'",
        illegal: "\\n"
      },
      c = {
        className: "string",
        begin: "<<",
        end: ">>"
      },
      l = {
        className: "number",
        begin: "[0-9]+#[0-9A-Z_]+(\\.[0-9-A-Z_]+)?#?([Ee][+-]?[0-9]+)?"
      },
      d = {
        beginKeywords: "import",
        end: "$",
        keywords: o,
        contains: [a]
      },
      _ = {
        className: "function",
        begin: /[a-z][^\n]*->/,
        returnBegin: !0,
        end: /->/,
        contains: [t.inherit(t.TITLE_MODE, {
          starts: {
            endsWithParent: !0,
            keywords: o
          }
        })]
      };
    return {
      name: "XL",
      aliases: ["tao"],
      keywords: o,
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, a, s, c, _, d, l, t.NUMBER_MODE]
    };
  }
  Zx.exports = Dz;
});
var eM = f((e8, Jx) => {
  function wz(t) {
    return {
      name: "XQuery",
      aliases: ["xpath", "xq", "xqm"],
      case_insensitive: !1,
      illegal: /(proc)|(abstract)|(extends)|(until)|(#)/,
      keywords: {
        $pattern: /[a-zA-Z$][a-zA-Z0-9_:-]*/,
        keyword: ["module", "schema", "namespace", "boundary-space", "preserve", "no-preserve", "strip", "default", "collation", "base-uri", "ordering", "context", "decimal-format", "decimal-separator", "copy-namespaces", "empty-sequence", "except", "exponent-separator", "external", "grouping-separator", "inherit", "no-inherit", "lax", "minus-sign", "per-mille", "percent", "schema-attribute", "schema-element", "strict", "unordered", "zero-digit", "declare", "import", "option", "function", "validate", "variable", "for", "at", "in", "let", "where", "order", "group", "by", "return", "if", "then", "else", "tumbling", "sliding", "window", "start", "when", "only", "end", "previous", "next", "stable", "ascending", "descending", "allowing", "empty", "greatest", "least", "some", "every", "satisfies", "switch", "case", "typeswitch", "try", "catch", "and", "or", "to", "union", "intersect", "instance", "of", "treat", "as", "castable", "cast", "map", "array", "delete", "insert", "into", "replace", "value", "rename", "copy", "modify", "update"],
        type: ["item", "document-node", "node", "attribute", "document", "element", "comment", "namespace", "namespace-node", "processing-instruction", "text", "construction", "xs:anyAtomicType", "xs:untypedAtomic", "xs:duration", "xs:time", "xs:decimal", "xs:float", "xs:double", "xs:gYearMonth", "xs:gYear", "xs:gMonthDay", "xs:gMonth", "xs:gDay", "xs:boolean", "xs:base64Binary", "xs:hexBinary", "xs:anyURI", "xs:QName", "xs:NOTATION", "xs:dateTime", "xs:dateTimeStamp", "xs:date", "xs:string", "xs:normalizedString", "xs:token", "xs:language", "xs:NMTOKEN", "xs:Name", "xs:NCName", "xs:ID", "xs:IDREF", "xs:ENTITY", "xs:integer", "xs:nonPositiveInteger", "xs:negativeInteger", "xs:long", "xs:int", "xs:short", "xs:byte", "xs:nonNegativeInteger", "xs:unisignedLong", "xs:unsignedInt", "xs:unsignedShort", "xs:unsignedByte", "xs:positiveInteger", "xs:yearMonthDuration", "xs:dayTimeDuration"],
        literal: ["eq", "ne", "lt", "le", "gt", "ge", "is", "self::", "child::", "descendant::", "descendant-or-self::", "attribute::", "following::", "following-sibling::", "parent::", "ancestor::", "ancestor-or-self::", "preceding::", "preceding-sibling::", "NaN"]
      },
      contains: [{
        className: "variable",
        begin: /[$][\w\-:]+/
      }, {
        className: "built_in",
        variants: [{
          begin: /\barray:/,
          end: /(?:append|filter|flatten|fold-(?:left|right)|for-each(?:-pair)?|get|head|insert-before|join|put|remove|reverse|size|sort|subarray|tail)\b/
        }, {
          begin: /\bmap:/,
          end: /(?:contains|entry|find|for-each|get|keys|merge|put|remove|size)\b/
        }, {
          begin: /\bmath:/,
          end: /(?:a(?:cos|sin|tan[2]?)|cos|exp(?:10)?|log(?:10)?|pi|pow|sin|sqrt|tan)\b/
        }, {
          begin: /\bop:/,
          end: /\(/,
          excludeEnd: !0
        }, {
          begin: /\bfn:/,
          end: /\(/,
          excludeEnd: !0
        }, {
          begin: /[^</$:'"-]\b(?:abs|accumulator-(?:after|before)|adjust-(?:date(?:Time)?|time)-to-timezone|analyze-string|apply|available-(?:environment-variables|system-properties)|avg|base-uri|boolean|ceiling|codepoints?-(?:equal|to-string)|collation-key|collection|compare|concat|contains(?:-token)?|copy-of|count|current(?:-)?(?:date(?:Time)?|time|group(?:ing-key)?|output-uri|merge-(?:group|key))?data|dateTime|days?-from-(?:date(?:Time)?|duration)|deep-equal|default-(?:collation|language)|distinct-values|document(?:-uri)?|doc(?:-available)?|element-(?:available|with-id)|empty|encode-for-uri|ends-with|environment-variable|error|escape-html-uri|exactly-one|exists|false|filter|floor|fold-(?:left|right)|for-each(?:-pair)?|format-(?:date(?:Time)?|time|integer|number)|function-(?:arity|available|lookup|name)|generate-id|has-children|head|hours-from-(?:dateTime|duration|time)|id(?:ref)?|implicit-timezone|in-scope-prefixes|index-of|innermost|insert-before|iri-to-uri|json-(?:doc|to-xml)|key|lang|last|load-xquery-module|local-name(?:-from-QName)?|(?:lower|upper)-case|matches|max|minutes-from-(?:dateTime|duration|time)|min|months?-from-(?:date(?:Time)?|duration)|name(?:space-uri-?(?:for-prefix|from-QName)?)?|nilled|node-name|normalize-(?:space|unicode)|not|number|one-or-more|outermost|parse-(?:ietf-date|json)|path|position|(?:prefix-from-)?QName|random-number-generator|regex-group|remove|replace|resolve-(?:QName|uri)|reverse|root|round(?:-half-to-even)?|seconds-from-(?:dateTime|duration|time)|snapshot|sort|starts-with|static-base-uri|stream-available|string-?(?:join|length|to-codepoints)?|subsequence|substring-?(?:after|before)?|sum|system-property|tail|timezone-from-(?:date(?:Time)?|time)|tokenize|trace|trans(?:form|late)|true|type-available|unordered|unparsed-(?:entity|text)?-?(?:public-id|uri|available|lines)?|uri-collection|xml-to-json|years?-from-(?:date(?:Time)?|duration)|zero-or-one)\b/
        }, {
          begin: /\blocal:/,
          end: /\(/,
          excludeEnd: !0
        }, {
          begin: /\bzip:/,
          end: /(?:zip-file|(?:xml|html|text|binary)-entry| (?:update-)?entries)\b/
        }, {
          begin: /\b(?:util|db|functx|app|xdmp|xmldb):/,
          end: /\(/,
          excludeEnd: !0
        }]
      }, {
        className: "string",
        variants: [{
          begin: /"/,
          end: /"/,
          contains: [{
            begin: /""/,
            relevance: 0
          }]
        }, {
          begin: /'/,
          end: /'/,
          contains: [{
            begin: /''/,
            relevance: 0
          }]
        }]
      }, {
        className: "number",
        begin: /(\b0[0-7_]+)|(\b0x[0-9a-fA-F_]+)|(\b[1-9][0-9_]*(\.[0-9_]+)?)|[0_]\b/,
        relevance: 0
      }, {
        className: "comment",
        begin: /\(:/,
        end: /:\)/,
        relevance: 10,
        contains: [{
          className: "doctag",
          begin: /@\w+/
        }]
      }, {
        className: "meta",
        begin: /%[\w\-:]+/
      }, {
        className: "title",
        begin: /\bxquery version "[13]\.[01]"\s?(?:encoding ".+")?/,
        end: /;/
      }, {
        beginKeywords: "element attribute comment document processing-instruction",
        end: /\{/,
        excludeEnd: !0
      }, {
        begin: /<([\w._:-]+)(\s+\S*=('|").*('|"))?>/,
        end: /(\/[\w._:-]+>)/,
        subLanguage: "xml",
        contains: [{
          begin: /\{/,
          end: /\}/,
          subLanguage: "xquery"
        }, "self"]
      }]
    };
  }
  Jx.exports = wz;
});
var nM = f((t8, tM) => {
  function xz(t) {
    let e = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [t.inherit(t.APOS_STRING_MODE, {
          illegal: null
        }), t.inherit(t.QUOTE_STRING_MODE, {
          illegal: null
        })]
      },
      n = t.UNDERSCORE_TITLE_MODE,
      r = {
        variants: [t.BINARY_NUMBER_MODE, t.C_NUMBER_MODE]
      },
      i = "namespace class interface use extends function return abstract final public protected private static deprecated throw try catch Exception echo empty isset instanceof unset let var new const self require if else elseif switch case default do while loop for continue break likely unlikely __LINE__ __FILE__ __DIR__ __FUNCTION__ __CLASS__ __TRAIT__ __METHOD__ __NAMESPACE__ array boolean float double integer object resource string char long unsigned bool int uint ulong uchar true false null undefined";
    return {
      name: "Zephir",
      aliases: ["zep"],
      keywords: i,
      contains: [t.C_LINE_COMMENT_MODE, t.COMMENT(/\/\*/, /\*\//, {
        contains: [{
          className: "doctag",
          begin: /@[A-Za-z]+/
        }]
      }), {
        className: "string",
        begin: /<<<['"]?\w+['"]?$/,
        end: /^\w+;/,
        contains: [t.BACKSLASH_ESCAPE]
      }, {
        begin: /(::|->)+[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/
      }, {
        className: "function",
        beginKeywords: "function fn",
        end: /[;{]/,
        excludeEnd: !0,
        illegal: /\$|\[|%/,
        contains: [n, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: i,
          contains: ["self", t.C_BLOCK_COMMENT_MODE, e, r]
        }]
      }, {
        className: "class",
        beginKeywords: "class interface",
        end: /\{/,
        excludeEnd: !0,
        illegal: /[:($"]/,
        contains: [{
          beginKeywords: "extends implements"
        }, n]
      }, {
        beginKeywords: "namespace",
        end: /;/,
        illegal: /[.']/,
        contains: [n]
      }, {
        beginKeywords: "use",
        end: /;/,
        contains: [n]
      }, {
        begin: /=>/
      }, e, r]
    };
  }
  tM.exports = xz;
});
var iM = f((n8, rM) => {
  var w = Ny();
  w.registerLanguage("1c", Ay());
  w.registerLanguage("abnf", wy());
  w.registerLanguage("accesslog", My());
  w.registerLanguage("actionscript", Ly());
  w.registerLanguage("ada", Fy());
  w.registerLanguage("angelscript", By());
  w.registerLanguage("apache", Gy());
  w.registerLanguage("applescript", Hy());
  w.registerLanguage("arcade", $y());
  w.registerLanguage("arduino", zy());
  w.registerLanguage("armasm", Qy());
  w.registerLanguage("xml", Zy());
  w.registerLanguage("asciidoc", Jy());
  w.registerLanguage("aspectj", tO());
  w.registerLanguage("autohotkey", rO());
  w.registerLanguage("autoit", oO());
  w.registerLanguage("avrasm", sO());
  w.registerLanguage("awk", lO());
  w.registerLanguage("axapta", uO());
  w.registerLanguage("bash", pO());
  w.registerLanguage("basic", gO());
  w.registerLanguage("bnf", EO());
  w.registerLanguage("brainfuck", hO());
  w.registerLanguage("c", bO());
  w.registerLanguage("cal", vO());
  w.registerLanguage("capnproto", yO());
  w.registerLanguage("ceylon", NO());
  w.registerLanguage("clean", AO());
  w.registerLanguage("clojure", wO());
  w.registerLanguage("clojure-repl", MO());
  w.registerLanguage("cmake", LO());
  w.registerLanguage("coffeescript", FO());
  w.registerLanguage("coq", BO());
  w.registerLanguage("cos", GO());
  w.registerLanguage("cpp", HO());
  w.registerLanguage("crmsh", $O());
  w.registerLanguage("crystal", zO());
  w.registerLanguage("csharp", QO());
  w.registerLanguage("csp", ZO());
  w.registerLanguage("css", JO());
  w.registerLanguage("d", tN());
  w.registerLanguage("markdown", rN());
  w.registerLanguage("dart", oN());
  w.registerLanguage("delphi", sN());
  w.registerLanguage("diff", lN());
  w.registerLanguage("django", uN());
  w.registerLanguage("dns", pN());
  w.registerLanguage("dockerfile", gN());
  w.registerLanguage("dos", EN());
  w.registerLanguage("dsconfig", hN());
  w.registerLanguage("dts", bN());
  w.registerLanguage("dust", vN());
  w.registerLanguage("ebnf", yN());
  w.registerLanguage("elixir", NN());
  w.registerLanguage("elm", AN());
  w.registerLanguage("ruby", wN());
  w.registerLanguage("erb", MN());
  w.registerLanguage("erlang-repl", LN());
  w.registerLanguage("erlang", FN());
  w.registerLanguage("excel", BN());
  w.registerLanguage("fix", GN());
  w.registerLanguage("flix", HN());
  w.registerLanguage("fortran", $N());
  w.registerLanguage("fsharp", KN());
  w.registerLanguage("gams", XN());
  w.registerLanguage("gauss", jN());
  w.registerLanguage("gcode", eI());
  w.registerLanguage("gherkin", nI());
  w.registerLanguage("glsl", iI());
  w.registerLanguage("gml", aI());
  w.registerLanguage("go", cI());
  w.registerLanguage("golo", dI());
  w.registerLanguage("gradle", _I());
  w.registerLanguage("graphql", mI());
  w.registerLanguage("groovy", fI());
  w.registerLanguage("haml", SI());
  w.registerLanguage("handlebars", TI());
  w.registerLanguage("haskell", CI());
  w.registerLanguage("haxe", RI());
  w.registerLanguage("hsp", OI());
  w.registerLanguage("http", II());
  w.registerLanguage("hy", DI());
  w.registerLanguage("inform7", xI());
  w.registerLanguage("ini", PI());
  w.registerLanguage("irpf90", kI());
  w.registerLanguage("isbl", UI());
  w.registerLanguage("java", YI());
  w.registerLanguage("javascript", KI());
  w.registerLanguage("jboss-cli", XI());
  w.registerLanguage("json", jI());
  w.registerLanguage("julia", eA());
  w.registerLanguage("julia-repl", nA());
  w.registerLanguage("kotlin", iA());
  w.registerLanguage("lasso", aA());
  w.registerLanguage("latex", cA());
  w.registerLanguage("ldif", dA());
  w.registerLanguage("leaf", _A());
  w.registerLanguage("less", fA());
  w.registerLanguage("lisp", SA());
  w.registerLanguage("livecodeserver", TA());
  w.registerLanguage("livescript", CA());
  w.registerLanguage("llvm", RA());
  w.registerLanguage("lsl", OA());
  w.registerLanguage("lua", IA());
  w.registerLanguage("makefile", DA());
  w.registerLanguage("mathematica", xA());
  w.registerLanguage("matlab", PA());
  w.registerLanguage("maxima", kA());
  w.registerLanguage("mel", UA());
  w.registerLanguage("mercury", qA());
  w.registerLanguage("mipsasm", YA());
  w.registerLanguage("mizar", VA());
  w.registerLanguage("perl", WA());
  w.registerLanguage("mojolicious", KA());
  w.registerLanguage("monkey", XA());
  w.registerLanguage("moonscript", jA());
  w.registerLanguage("n1ql", eD());
  w.registerLanguage("nestedtext", nD());
  w.registerLanguage("nginx", iD());
  w.registerLanguage("nim", aD());
  w.registerLanguage("nix", cD());
  w.registerLanguage("node-repl", dD());
  w.registerLanguage("nsis", _D());
  w.registerLanguage("objectivec", mD());
  w.registerLanguage("ocaml", fD());
  w.registerLanguage("openscad", SD());
  w.registerLanguage("oxygene", TD());
  w.registerLanguage("parser3", CD());
  w.registerLanguage("pf", RD());
  w.registerLanguage("pgsql", OD());
  w.registerLanguage("php", ID());
  w.registerLanguage("php-template", DD());
  w.registerLanguage("plaintext", xD());
  w.registerLanguage("pony", PD());
  w.registerLanguage("powershell", kD());
  w.registerLanguage("processing", UD());
  w.registerLanguage("profile", qD());
  w.registerLanguage("prolog", YD());
  w.registerLanguage("properties", VD());
  w.registerLanguage("protobuf", WD());
  w.registerLanguage("puppet", KD());
  w.registerLanguage("purebasic", XD());
  w.registerLanguage("python", jD());
  w.registerLanguage("python-repl", ew());
  w.registerLanguage("q", nw());
  w.registerLanguage("qml", iw());
  w.registerLanguage("r", aw());
  w.registerLanguage("reasonml", cw());
  w.registerLanguage("rib", dw());
  w.registerLanguage("roboconf", _w());
  w.registerLanguage("routeros", mw());
  w.registerLanguage("rsl", fw());
  w.registerLanguage("ruleslanguage", Sw());
  w.registerLanguage("rust", Tw());
  w.registerLanguage("sas", Cw());
  w.registerLanguage("scala", Rw());
  w.registerLanguage("scheme", Ow());
  w.registerLanguage("scilab", Iw());
  w.registerLanguage("scss", Dw());
  w.registerLanguage("shell", xw());
  w.registerLanguage("smali", Pw());
  w.registerLanguage("smalltalk", kw());
  w.registerLanguage("sml", Uw());
  w.registerLanguage("sqf", qw());
  w.registerLanguage("sql", Yw());
  w.registerLanguage("stan", Vw());
  w.registerLanguage("stata", Ww());
  w.registerLanguage("step21", Kw());
  w.registerLanguage("stylus", Xw());
  w.registerLanguage("subunit", jw());
  w.registerLanguage("swift", sx());
  w.registerLanguage("taggerscript", lx());
  w.registerLanguage("yaml", ux());
  w.registerLanguage("tap", px());
  w.registerLanguage("tcl", gx());
  w.registerLanguage("thrift", Ex());
  w.registerLanguage("tp", hx());
  w.registerLanguage("twig", bx());
  w.registerLanguage("typescript", Dx());
  w.registerLanguage("vala", xx());
  w.registerLanguage("vbnet", Px());
  w.registerLanguage("vbscript", kx());
  w.registerLanguage("vbscript-html", Ux());
  w.registerLanguage("verilog", qx());
  w.registerLanguage("vhdl", Yx());
  w.registerLanguage("vim", Vx());
  w.registerLanguage("wasm", Wx());
  w.registerLanguage("wren", Kx());
  w.registerLanguage("x86asm", Xx());
  w.registerLanguage("xl", jx());
  w.registerLanguage("xquery", eM());
  w.registerLanguage("zephir", nM());
  w.HighlightJS = w;
  w.default = w;
  rM.exports = w;
});
var oM = {};
Ql(oM, {
  HighlightJS: () => Cf.default,
  default: () => Mz
});
var Cf,
  Mz,
  aM = $f(() => {
    Cf = Se(iM(), 1), Mz = Cf.default;
  });
var qz = {};
Ql(qz, {
  activate: () => Uz
});
module.exports = Ba(qz);
var dM = require("node:module"),
  uM = Se(require("vscode")),
  La = Se($T());
var lt = Se(require("vscode")),
  Xi = Se(bc());
var ma = Se(require("vscode"));
var WT;
(() => {
  "use strict";

  var t = {
      975: O => {
        function M(b) {
          if (typeof b != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(b));
        }
        function H(b, C) {
          for (var I, D = "", q = 0, Y = -1, Q = 0, ee = 0; ee <= b.length; ++ee) {
            if (ee < b.length) I = b.charCodeAt(ee);else {
              if (I === 47) break;
              I = 47;
            }
            if (I === 47) {
              if (!(Y === ee - 1 || Q === 1)) if (Y !== ee - 1 && Q === 2) {
                if (D.length < 2 || q !== 2 || D.charCodeAt(D.length - 1) !== 46 || D.charCodeAt(D.length - 2) !== 46) {
                  if (D.length > 2) {
                    var be = D.lastIndexOf("/");
                    if (be !== D.length - 1) {
                      be === -1 ? (D = "", q = 0) : q = (D = D.slice(0, be)).length - 1 - D.lastIndexOf("/"), Y = ee, Q = 0;
                      continue;
                    }
                  } else if (D.length === 2 || D.length === 1) {
                    D = "", q = 0, Y = ee, Q = 0;
                    continue;
                  }
                }
                C && (D.length > 0 ? D += "/.." : D = "..", q = 2);
              } else D.length > 0 ? D += "/" + b.slice(Y + 1, ee) : D = b.slice(Y + 1, ee), q = ee - Y - 1;
              Y = ee, Q = 0;
            } else I === 46 && Q !== -1 ? ++Q : Q = -1;
          }
          return D;
        }
        var $ = {
          resolve: function () {
            for (var b, C = "", I = !1, D = arguments.length - 1; D >= -1 && !I; D--) {
              var q;
              D >= 0 ? q = arguments[D] : (b === void 0 && (b = process.cwd()), q = b), M(q), q.length !== 0 && (C = q + "/" + C, I = q.charCodeAt(0) === 47);
            }
            return C = H(C, !I), I ? C.length > 0 ? "/" + C : "/" : C.length > 0 ? C : ".";
          },
          normalize: function (b) {
            if (M(b), b.length === 0) return ".";
            var C = b.charCodeAt(0) === 47,
              I = b.charCodeAt(b.length - 1) === 47;
            return (b = H(b, !C)).length !== 0 || C || (b = "."), b.length > 0 && I && (b += "/"), C ? "/" + b : b;
          },
          isAbsolute: function (b) {
            return M(b), b.length > 0 && b.charCodeAt(0) === 47;
          },
          join: function () {
            if (arguments.length === 0) return ".";
            for (var b, C = 0; C < arguments.length; ++C) {
              var I = arguments[C];
              M(I), I.length > 0 && (b === void 0 ? b = I : b += "/" + I);
            }
            return b === void 0 ? "." : $.normalize(b);
          },
          relative: function (b, C) {
            if (M(b), M(C), b === C || (b = $.resolve(b)) === (C = $.resolve(C))) return "";
            for (var I = 1; I < b.length && b.charCodeAt(I) === 47; ++I);
            for (var D = b.length, q = D - I, Y = 1; Y < C.length && C.charCodeAt(Y) === 47; ++Y);
            for (var Q = C.length - Y, ee = q < Q ? q : Q, be = -1, Ee = 0; Ee <= ee; ++Ee) {
              if (Ee === ee) {
                if (Q > ee) {
                  if (C.charCodeAt(Y + Ee) === 47) return C.slice(Y + Ee + 1);
                  if (Ee === 0) return C.slice(Y + Ee);
                } else q > ee && (b.charCodeAt(I + Ee) === 47 ? be = Ee : Ee === 0 && (be = 0));
                break;
              }
              var ve = b.charCodeAt(I + Ee);
              if (ve !== C.charCodeAt(Y + Ee)) break;
              ve === 47 && (be = Ee);
            }
            var se = "";
            for (Ee = I + be + 1; Ee <= D; ++Ee) Ee !== D && b.charCodeAt(Ee) !== 47 || (se.length === 0 ? se += ".." : se += "/..");
            return se.length > 0 ? se + C.slice(Y + be) : (Y += be, C.charCodeAt(Y) === 47 && ++Y, C.slice(Y));
          },
          _makeLong: function (b) {
            return b;
          },
          dirname: function (b) {
            if (M(b), b.length === 0) return ".";
            for (var C = b.charCodeAt(0), I = C === 47, D = -1, q = !0, Y = b.length - 1; Y >= 1; --Y) if ((C = b.charCodeAt(Y)) === 47) {
              if (!q) {
                D = Y;
                break;
              }
            } else q = !1;
            return D === -1 ? I ? "/" : "." : I && D === 1 ? "//" : b.slice(0, D);
          },
          basename: function (b, C) {
            if (C !== void 0 && typeof C != "string") throw new TypeError('"ext" argument must be a string');
            M(b);
            var I,
              D = 0,
              q = -1,
              Y = !0;
            if (C !== void 0 && C.length > 0 && C.length <= b.length) {
              if (C.length === b.length && C === b) return "";
              var Q = C.length - 1,
                ee = -1;
              for (I = b.length - 1; I >= 0; --I) {
                var be = b.charCodeAt(I);
                if (be === 47) {
                  if (!Y) {
                    D = I + 1;
                    break;
                  }
                } else ee === -1 && (Y = !1, ee = I + 1), Q >= 0 && (be === C.charCodeAt(Q) ? --Q == -1 && (q = I) : (Q = -1, q = ee));
              }
              return D === q ? q = ee : q === -1 && (q = b.length), b.slice(D, q);
            }
            for (I = b.length - 1; I >= 0; --I) if (b.charCodeAt(I) === 47) {
              if (!Y) {
                D = I + 1;
                break;
              }
            } else q === -1 && (Y = !1, q = I + 1);
            return q === -1 ? "" : b.slice(D, q);
          },
          extname: function (b) {
            M(b);
            for (var C = -1, I = 0, D = -1, q = !0, Y = 0, Q = b.length - 1; Q >= 0; --Q) {
              var ee = b.charCodeAt(Q);
              if (ee !== 47) D === -1 && (q = !1, D = Q + 1), ee === 46 ? C === -1 ? C = Q : Y !== 1 && (Y = 1) : C !== -1 && (Y = -1);else if (!q) {
                I = Q + 1;
                break;
              }
            }
            return C === -1 || D === -1 || Y === 0 || Y === 1 && C === D - 1 && C === I + 1 ? "" : b.slice(C, D);
          },
          format: function (b) {
            if (b === null || typeof b != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof b);
            return (function (C, I) {
              var D = I.dir || I.root,
                q = I.base || (I.name || "") + (I.ext || "");
              return D ? D === I.root ? D + q : D + "/" + q : q;
            })(0, b);
          },
          parse: function (b) {
            M(b);
            var C = {
              root: "",
              dir: "",
              base: "",
              ext: "",
              name: ""
            };
            if (b.length === 0) return C;
            var I,
              D = b.charCodeAt(0),
              q = D === 47;
            q ? (C.root = "/", I = 1) : I = 0;
            for (var Y = -1, Q = 0, ee = -1, be = !0, Ee = b.length - 1, ve = 0; Ee >= I; --Ee) if ((D = b.charCodeAt(Ee)) !== 47) ee === -1 && (be = !1, ee = Ee + 1), D === 46 ? Y === -1 ? Y = Ee : ve !== 1 && (ve = 1) : Y !== -1 && (ve = -1);else if (!be) {
              Q = Ee + 1;
              break;
            }
            return Y === -1 || ee === -1 || ve === 0 || ve === 1 && Y === ee - 1 && Y === Q + 1 ? ee !== -1 && (C.base = C.name = Q === 0 && q ? b.slice(1, ee) : b.slice(Q, ee)) : (Q === 0 && q ? (C.name = b.slice(1, Y), C.base = b.slice(1, ee)) : (C.name = b.slice(Q, Y), C.base = b.slice(Q, ee)), C.ext = b.slice(Y, ee)), Q > 0 ? C.dir = b.slice(0, Q - 1) : q && (C.dir = "/"), C;
          },
          sep: "/",
          delimiter: ":",
          win32: null,
          posix: null
        };
        $.posix = $, O.exports = $;
      }
    },
    e = {};
  function n(O) {
    var M = e[O];
    if (M !== void 0) return M.exports;
    var H = e[O] = {
      exports: {}
    };
    return t[O](H, H.exports, n), H.exports;
  }
  n.d = (O, M) => {
    for (var H in M) n.o(M, H) && !n.o(O, H) && Object.defineProperty(O, H, {
      enumerable: !0,
      get: M[H]
    });
  }, n.o = (O, M) => Object.prototype.hasOwnProperty.call(O, M), n.r = O => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(O, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(O, "__esModule", {
      value: !0
    });
  };
  var r = {};
  let i;
  n.r(r), n.d(r, {
    URI: () => u,
    Utils: () => W
  }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
  let o = /^\w[\w\d+.-]*$/,
    a = /^\//,
    s = /^\/\//;
  function c(O, M) {
    if (!O.scheme && M) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${O.authority}", path: "${O.path}", query: "${O.query}", fragment: "${O.fragment}"}`);
    if (O.scheme && !o.test(O.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if (O.path) {
      if (O.authority) {
        if (!a.test(O.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (s.test(O.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  let l = "",
    d = "/",
    _ = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  class u {
    static isUri(M) {
      return M instanceof u || !!M && typeof M.authority == "string" && typeof M.fragment == "string" && typeof M.path == "string" && typeof M.query == "string" && typeof M.scheme == "string" && typeof M.fsPath == "string" && typeof M.with == "function" && typeof M.toString == "function";
    }
    scheme;
    authority;
    path;
    query;
    fragment;
    constructor(M, H, $, b, C, I = !1) {
      typeof M == "object" ? (this.scheme = M.scheme || l, this.authority = M.authority || l, this.path = M.path || l, this.query = M.query || l, this.fragment = M.fragment || l) : (this.scheme = (function (D, q) {
        return D || q ? D : "file";
      })(M, I), this.authority = H || l, this.path = (function (D, q) {
        switch (D) {
          case "https":
          case "http":
          case "file":
            q ? q[0] !== d && (q = d + q) : q = d;
        }
        return q;
      })(this.scheme, $ || l), this.query = b || l, this.fragment = C || l, c(this, I));
    }
    get fsPath() {
      return v(this, !1);
    }
    with(M) {
      if (!M) return this;
      let {
        scheme: H,
        authority: $,
        path: b,
        query: C,
        fragment: I
      } = M;
      return H === void 0 ? H = this.scheme : H === null && (H = l), $ === void 0 ? $ = this.authority : $ === null && ($ = l), b === void 0 ? b = this.path : b === null && (b = l), C === void 0 ? C = this.query : C === null && (C = l), I === void 0 ? I = this.fragment : I === null && (I = l), H === this.scheme && $ === this.authority && b === this.path && C === this.query && I === this.fragment ? this : new g(H, $, b, C, I);
    }
    static parse(M, H = !1) {
      let $ = _.exec(M);
      return $ ? new g($[2] || l, F($[4] || l), F($[5] || l), F($[7] || l), F($[9] || l), H) : new g(l, l, l, l, l);
    }
    static file(M) {
      let H = l;
      if (i && (M = M.replace(/\\/g, d)), M[0] === d && M[1] === d) {
        let $ = M.indexOf(d, 2);
        $ === -1 ? (H = M.substring(2), M = d) : (H = M.substring(2, $), M = M.substring($) || d);
      }
      return new g("file", H, M, l, l);
    }
    static from(M) {
      let H = new g(M.scheme, M.authority, M.path, M.query, M.fragment);
      return c(H, !0), H;
    }
    toString(M = !1) {
      return y(this, M);
    }
    toJSON() {
      return this;
    }
    static revive(M) {
      if (M) {
        if (M instanceof u) return M;
        {
          let H = new g(M);
          return H._formatted = M.external, H._fsPath = M._sep === p ? M.fsPath : null, H;
        }
      }
      return M;
    }
  }
  let p = i ? 1 : void 0;
  class g extends u {
    _formatted = null;
    _fsPath = null;
    get fsPath() {
      return this._fsPath || (this._fsPath = v(this, !1)), this._fsPath;
    }
    toString(M = !1) {
      return M ? y(this, !0) : (this._formatted || (this._formatted = y(this, !1)), this._formatted);
    }
    toJSON() {
      let M = {
        $mid: 1
      };
      return this._fsPath && (M.fsPath = this._fsPath, M._sep = p), this._formatted && (M.external = this._formatted), this.path && (M.path = this.path), this.scheme && (M.scheme = this.scheme), this.authority && (M.authority = this.authority), this.query && (M.query = this.query), this.fragment && (M.fragment = this.fragment), M;
    }
  }
  let S = {
    58: "%3A",
    47: "%2F",
    63: "%3F",
    35: "%23",
    91: "%5B",
    93: "%5D",
    64: "%40",
    33: "%21",
    36: "%24",
    38: "%26",
    39: "%27",
    40: "%28",
    41: "%29",
    42: "%2A",
    43: "%2B",
    44: "%2C",
    59: "%3B",
    61: "%3D",
    32: "%20"
  };
  function T(O, M, H) {
    let $,
      b = -1;
    for (let C = 0; C < O.length; C++) {
      let I = O.charCodeAt(C);
      if (I >= 97 && I <= 122 || I >= 65 && I <= 90 || I >= 48 && I <= 57 || I === 45 || I === 46 || I === 95 || I === 126 || M && I === 47 || H && I === 91 || H && I === 93 || H && I === 58) b !== -1 && ($ += encodeURIComponent(O.substring(b, C)), b = -1), $ !== void 0 && ($ += O.charAt(C));else {
        $ === void 0 && ($ = O.substr(0, C));
        let D = S[I];
        D !== void 0 ? (b !== -1 && ($ += encodeURIComponent(O.substring(b, C)), b = -1), $ += D) : b === -1 && (b = C);
      }
    }
    return b !== -1 && ($ += encodeURIComponent(O.substring(b))), $ !== void 0 ? $ : O;
  }
  function N(O) {
    let M;
    for (let H = 0; H < O.length; H++) {
      let $ = O.charCodeAt(H);
      $ === 35 || $ === 63 ? (M === void 0 && (M = O.substr(0, H)), M += S[$]) : M !== void 0 && (M += O[H]);
    }
    return M !== void 0 ? M : O;
  }
  function v(O, M) {
    let H;
    return H = O.authority && O.path.length > 1 && O.scheme === "file" ? `//${O.authority}${O.path}` : O.path.charCodeAt(0) === 47 && (O.path.charCodeAt(1) >= 65 && O.path.charCodeAt(1) <= 90 || O.path.charCodeAt(1) >= 97 && O.path.charCodeAt(1) <= 122) && O.path.charCodeAt(2) === 58 ? M ? O.path.substr(1) : O.path[1].toLowerCase() + O.path.substr(2) : O.path, i && (H = H.replace(/\//g, "\\")), H;
  }
  function y(O, M) {
    let H = M ? N : T,
      $ = "",
      {
        scheme: b,
        authority: C,
        path: I,
        query: D,
        fragment: q
      } = O;
    if (b && ($ += b, $ += ":"), (C || b === "file") && ($ += d, $ += d), C) {
      let Y = C.indexOf("@");
      if (Y !== -1) {
        let Q = C.substr(0, Y);
        C = C.substr(Y + 1), Y = Q.lastIndexOf(":"), Y === -1 ? $ += H(Q, !1, !1) : ($ += H(Q.substr(0, Y), !1, !1), $ += ":", $ += H(Q.substr(Y + 1), !1, !0)), $ += "@";
      }
      C = C.toLowerCase(), Y = C.lastIndexOf(":"), Y === -1 ? $ += H(C, !1, !0) : ($ += H(C.substr(0, Y), !1, !0), $ += C.substr(Y));
    }
    if (I) {
      if (I.length >= 3 && I.charCodeAt(0) === 47 && I.charCodeAt(2) === 58) {
        let Y = I.charCodeAt(1);
        Y >= 65 && Y <= 90 && (I = `/${String.fromCharCode(Y + 32)}:${I.substr(3)}`);
      } else if (I.length >= 2 && I.charCodeAt(1) === 58) {
        let Y = I.charCodeAt(0);
        Y >= 65 && Y <= 90 && (I = `${String.fromCharCode(Y + 32)}:${I.substr(2)}`);
      }
      $ += H(I, !0, !1);
    }
    return D && ($ += "?", $ += H(D, !1, !1)), q && ($ += "#", $ += M ? q : T(q, !1, !1)), $;
  }
  function A(O) {
    try {
      return decodeURIComponent(O);
    } catch {
      return O.length > 3 ? O.substr(0, 3) + A(O.substr(3)) : O;
    }
  }
  let P = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function F(O) {
    return O.match(P) ? O.replace(P, M => A(M)) : O;
  }
  var G = n(975);
  let L = G.posix || G,
    K = "/";
  var W;
  (function (O) {
    O.joinPath = function (M, ...H) {
      return M.with({
        path: L.join(M.path, ...H)
      });
    }, O.resolvePath = function (M, ...H) {
      let $ = M.path,
        b = !1;
      $[0] !== K && ($ = K + $, b = !0);
      let C = L.resolve($, ...H);
      return b && C[0] === K && !M.authority && (C = C.substring(1)), M.with({
        path: C
      });
    }, O.dirname = function (M) {
      if (M.path.length === 0 || M.path === K) return M;
      let H = L.dirname(M.path);
      return H.length === 1 && H.charCodeAt(0) === 46 && (H = ""), M.with({
        path: H
      });
    }, O.basename = function (M) {
      return L.basename(M.path);
    }, O.extname = function (M) {
      return L.extname(M.path);
    };
  })(W || (W = {})), WT = r;
})();
var {
  URI: hQ,
  Utils: ze
} = WT;
var ct = Object.freeze({
  http: "http",
  https: "https",
  file: "file",
  untitled: "untitled",
  mailto: "mailto",
  vscode: "vscode",
  "vscode-insiders": "vscode-insiders",
  notebookCell: "vscode-notebook-cell"
});
function zi(t, e) {
  return e.toLowerCase().startsWith(t + ":");
}
var vc = Object.freeze(["md", "mdc", "mkd", "mdwn", "mdown", "markdown", "markdn", "mdtxt", "mdtext", "workbook"]);
function Nn(t) {
  return t.languageId === "markdown";
}