var Xw = f((x6, Qw) => {
  var QW = t => ({
      IMPORTANT: {
        scope: "meta",
        begin: "!important"
      },
      BLOCK_COMMENT: t.C_BLOCK_COMMENT_MODE,
      HEXCOLOR: {
        scope: "number",
        begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/
      },
      FUNCTION_DISPATCH: {
        className: "built_in",
        begin: /[\w-]+(?=\()/
      },
      ATTRIBUTE_SELECTOR_MODE: {
        scope: "selector-attr",
        begin: /\[/,
        end: /\]/,
        illegal: "$",
        contains: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE]
      },
      CSS_NUMBER_MODE: {
        scope: "number",
        begin: t.NUMBER_RE + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
        relevance: 0
      },
      CSS_VARIABLE: {
        className: "attr",
        begin: /--[A-Za-z_][A-Za-z0-9_-]*/
      }
    }),
    XW = ["a", "abbr", "address", "article", "aside", "audio", "b", "blockquote", "body", "button", "canvas", "caption", "cite", "code", "dd", "del", "details", "dfn", "div", "dl", "dt", "em", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "mark", "menu", "nav", "object", "ol", "p", "q", "quote", "samp", "section", "span", "strong", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "tr", "ul", "var", "video"],
    ZW = ["any-hover", "any-pointer", "aspect-ratio", "color", "color-gamut", "color-index", "device-aspect-ratio", "device-height", "device-width", "display-mode", "forced-colors", "grid", "height", "hover", "inverted-colors", "monochrome", "orientation", "overflow-block", "overflow-inline", "pointer", "prefers-color-scheme", "prefers-contrast", "prefers-reduced-motion", "prefers-reduced-transparency", "resolution", "scan", "scripting", "update", "width", "min-width", "max-width", "min-height", "max-height"],
    jW = ["active", "any-link", "blank", "checked", "current", "default", "defined", "dir", "disabled", "drop", "empty", "enabled", "first", "first-child", "first-of-type", "fullscreen", "future", "focus", "focus-visible", "focus-within", "has", "host", "host-context", "hover", "indeterminate", "in-range", "invalid", "is", "lang", "last-child", "last-of-type", "left", "link", "local-link", "not", "nth-child", "nth-col", "nth-last-child", "nth-last-col", "nth-last-of-type", "nth-of-type", "only-child", "only-of-type", "optional", "out-of-range", "past", "placeholder-shown", "read-only", "read-write", "required", "right", "root", "scope", "target", "target-within", "user-invalid", "valid", "visited", "where"],
    JW = ["after", "backdrop", "before", "cue", "cue-region", "first-letter", "first-line", "grammar-error", "marker", "part", "placeholder", "selection", "slotted", "spelling-error"],
    ez = ["align-content", "align-items", "align-self", "all", "animation", "animation-delay", "animation-direction", "animation-duration", "animation-fill-mode", "animation-iteration-count", "animation-name", "animation-play-state", "animation-timing-function", "backface-visibility", "background", "background-attachment", "background-blend-mode", "background-clip", "background-color", "background-image", "background-origin", "background-position", "background-repeat", "background-size", "block-size", "border", "border-block", "border-block-color", "border-block-end", "border-block-end-color", "border-block-end-style", "border-block-end-width", "border-block-start", "border-block-start-color", "border-block-start-style", "border-block-start-width", "border-block-style", "border-block-width", "border-bottom", "border-bottom-color", "border-bottom-left-radius", "border-bottom-right-radius", "border-bottom-style", "border-bottom-width", "border-collapse", "border-color", "border-image", "border-image-outset", "border-image-repeat", "border-image-slice", "border-image-source", "border-image-width", "border-inline", "border-inline-color", "border-inline-end", "border-inline-end-color", "border-inline-end-style", "border-inline-end-width", "border-inline-start", "border-inline-start-color", "border-inline-start-style", "border-inline-start-width", "border-inline-style", "border-inline-width", "border-left", "border-left-color", "border-left-style", "border-left-width", "border-radius", "border-right", "border-right-color", "border-right-style", "border-right-width", "border-spacing", "border-style", "border-top", "border-top-color", "border-top-left-radius", "border-top-right-radius", "border-top-style", "border-top-width", "border-width", "bottom", "box-decoration-break", "box-shadow", "box-sizing", "break-after", "break-before", "break-inside", "caption-side", "caret-color", "clear", "clip", "clip-path", "clip-rule", "color", "column-count", "column-fill", "column-gap", "column-rule", "column-rule-color", "column-rule-style", "column-rule-width", "column-span", "column-width", "columns", "contain", "content", "content-visibility", "counter-increment", "counter-reset", "cue", "cue-after", "cue-before", "cursor", "direction", "display", "empty-cells", "filter", "flex", "flex-basis", "flex-direction", "flex-flow", "flex-grow", "flex-shrink", "flex-wrap", "float", "flow", "font", "font-display", "font-family", "font-feature-settings", "font-kerning", "font-language-override", "font-size", "font-size-adjust", "font-smoothing", "font-stretch", "font-style", "font-synthesis", "font-variant", "font-variant-caps", "font-variant-east-asian", "font-variant-ligatures", "font-variant-numeric", "font-variant-position", "font-variation-settings", "font-weight", "gap", "glyph-orientation-vertical", "grid", "grid-area", "grid-auto-columns", "grid-auto-flow", "grid-auto-rows", "grid-column", "grid-column-end", "grid-column-start", "grid-gap", "grid-row", "grid-row-end", "grid-row-start", "grid-template", "grid-template-areas", "grid-template-columns", "grid-template-rows", "hanging-punctuation", "height", "hyphens", "icon", "image-orientation", "image-rendering", "image-resolution", "ime-mode", "inline-size", "isolation", "justify-content", "left", "letter-spacing", "line-break", "line-height", "list-style", "list-style-image", "list-style-position", "list-style-type", "margin", "margin-block", "margin-block-end", "margin-block-start", "margin-bottom", "margin-inline", "margin-inline-end", "margin-inline-start", "margin-left", "margin-right", "margin-top", "marks", "mask", "mask-border", "mask-border-mode", "mask-border-outset", "mask-border-repeat", "mask-border-slice", "mask-border-source", "mask-border-width", "mask-clip", "mask-composite", "mask-image", "mask-mode", "mask-origin", "mask-position", "mask-repeat", "mask-size", "mask-type", "max-block-size", "max-height", "max-inline-size", "max-width", "min-block-size", "min-height", "min-inline-size", "min-width", "mix-blend-mode", "nav-down", "nav-index", "nav-left", "nav-right", "nav-up", "none", "normal", "object-fit", "object-position", "opacity", "order", "orphans", "outline", "outline-color", "outline-offset", "outline-style", "outline-width", "overflow", "overflow-wrap", "overflow-x", "overflow-y", "padding", "padding-block", "padding-block-end", "padding-block-start", "padding-bottom", "padding-inline", "padding-inline-end", "padding-inline-start", "padding-left", "padding-right", "padding-top", "page-break-after", "page-break-before", "page-break-inside", "pause", "pause-after", "pause-before", "perspective", "perspective-origin", "pointer-events", "position", "quotes", "resize", "rest", "rest-after", "rest-before", "right", "row-gap", "scroll-margin", "scroll-margin-block", "scroll-margin-block-end", "scroll-margin-block-start", "scroll-margin-bottom", "scroll-margin-inline", "scroll-margin-inline-end", "scroll-margin-inline-start", "scroll-margin-left", "scroll-margin-right", "scroll-margin-top", "scroll-padding", "scroll-padding-block", "scroll-padding-block-end", "scroll-padding-block-start", "scroll-padding-bottom", "scroll-padding-inline", "scroll-padding-inline-end", "scroll-padding-inline-start", "scroll-padding-left", "scroll-padding-right", "scroll-padding-top", "scroll-snap-align", "scroll-snap-stop", "scroll-snap-type", "scrollbar-color", "scrollbar-gutter", "scrollbar-width", "shape-image-threshold", "shape-margin", "shape-outside", "speak", "speak-as", "src", "tab-size", "table-layout", "text-align", "text-align-all", "text-align-last", "text-combine-upright", "text-decoration", "text-decoration-color", "text-decoration-line", "text-decoration-style", "text-emphasis", "text-emphasis-color", "text-emphasis-position", "text-emphasis-style", "text-indent", "text-justify", "text-orientation", "text-overflow", "text-rendering", "text-shadow", "text-transform", "text-underline-position", "top", "transform", "transform-box", "transform-origin", "transform-style", "transition", "transition-delay", "transition-duration", "transition-property", "transition-timing-function", "unicode-bidi", "vertical-align", "visibility", "voice-balance", "voice-duration", "voice-family", "voice-pitch", "voice-range", "voice-rate", "voice-stress", "voice-volume", "white-space", "widows", "width", "will-change", "word-break", "word-spacing", "word-wrap", "writing-mode", "z-index"].reverse();
  function tz(t) {
    let e = QW(t),
      n = "and or not only",
      r = {
        className: "variable",
        begin: "\\$" + t.IDENT_RE
      },
      i = ["charset", "css", "debug", "extend", "font-face", "for", "import", "include", "keyframes", "media", "mixin", "page", "warn", "while"],
      o = "(?=[.\\s\\n[:,(])";
    return {
      name: "Stylus",
      aliases: ["styl"],
      case_insensitive: !1,
      keywords: "if else for in",
      illegal: "(" + ["\\?", "(\\bReturn\\b)", "(\\bEnd\\b)", "(\\bend\\b)", "(\\bdef\\b)", ";", "#\\s", "\\*\\s", "===\\s", "\\|", "%"].join("|") + ")",
      contains: [t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, e.HEXCOLOR, {
        begin: "\\.[a-zA-Z][a-zA-Z0-9_-]*" + o,
        className: "selector-class"
      }, {
        begin: "#[a-zA-Z][a-zA-Z0-9_-]*" + o,
        className: "selector-id"
      }, {
        begin: "\\b(" + XW.join("|") + ")" + o,
        className: "selector-tag"
      }, {
        className: "selector-pseudo",
        begin: "&?:(" + jW.join("|") + ")" + o
      }, {
        className: "selector-pseudo",
        begin: "&?:(:)?(" + JW.join("|") + ")" + o
      }, e.ATTRIBUTE_SELECTOR_MODE, {
        className: "keyword",
        begin: /@media/,
        starts: {
          end: /[{;}]/,
          keywords: {
            $pattern: /[a-z-]+/,
            keyword: n,
            attribute: ZW.join(" ")
          },
          contains: [e.CSS_NUMBER_MODE]
        }
      }, {
        className: "keyword",
        begin: "@((-(o|moz|ms|webkit)-)?(" + i.join("|") + "))\\b"
      }, r, e.CSS_NUMBER_MODE, {
        className: "function",
        begin: "^[a-zA-Z][a-zA-Z0-9_-]*\\(.*\\)",
        illegal: "[\\n]",
        returnBegin: !0,
        contains: [{
          className: "title",
          begin: "\\b[a-zA-Z][a-zA-Z0-9_-]*"
        }, {
          className: "params",
          begin: /\(/,
          end: /\)/,
          contains: [e.HEXCOLOR, r, t.APOS_STRING_MODE, e.CSS_NUMBER_MODE, t.QUOTE_STRING_MODE]
        }]
      }, e.CSS_VARIABLE, {
        className: "attribute",
        begin: "\\b(" + ez.join("|") + ")\\b",
        starts: {
          end: /;|$/,
          contains: [e.HEXCOLOR, r, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE, e.CSS_NUMBER_MODE, t.C_BLOCK_COMMENT_MODE, e.IMPORTANT, e.FUNCTION_DISPATCH],
          illegal: /\./,
          relevance: 0
        }
      }, e.FUNCTION_DISPATCH]
    };
  }
  Qw.exports = tz;
});
var jw = f((M6, Zw) => {
  function nz(t) {
    return {
      name: "SubUnit",
      case_insensitive: !0,
      contains: [{
        className: "string",
        begin: `\\[
(multipart)?`,
        end: `\\]
`
      }, {
        className: "string",
        begin: "\\d{4}-\\d{2}-\\d{2}(\\s+)\\d{2}:\\d{2}:\\d{2}.\\d+Z"
      }, {
        className: "string",
        begin: "(\\+|-)\\d+"
      }, {
        className: "keyword",
        relevance: 10,
        variants: [{
          begin: "^(test|testing|success|successful|failure|error|skip|xfail|uxsuccess)(:?)\\s+(test)?"
        }, {
          begin: "^progress(:?)(\\s+)?(pop|push)?"
        }, {
          begin: "^tags:"
        }, {
          begin: "^time:"
        }]
      }]
    };
  }
  Zw.exports = nz;
});
var sx = f((P6, ax) => {
  function nx(t) {
    return t ? typeof t == "string" ? t : t.source : null;
  }
  function Fl(t) {
    return nt("(?=", t, ")");
  }
  function nt(...t) {
    return t.map(n => nx(n)).join("");
  }
  function rz(t) {
    let e = t[t.length - 1];
    return typeof e == "object" && e.constructor === Object ? (t.splice(t.length - 1, 1), e) : {};
  }
  function Tn(...t) {
    return "(" + (rz(t).capture ? "" : "?:") + t.map(r => nx(r)).join("|") + ")";
  }
  var bf = t => nt(/\b/, t, /\w$/.test(t) ? /\b/ : /\B/),
    iz = ["Protocol", "Type"].map(bf),
    Jw = ["init", "self"].map(bf),
    oz = ["Any", "Self"],
    Sf = ["actor", "any", "associatedtype", "async", "await", /as\?/, /as!/, "as", "borrowing", "break", "case", "catch", "class", "consume", "consuming", "continue", "convenience", "copy", "default", "defer", "deinit", "didSet", "distributed", "do", "dynamic", "each", "else", "enum", "extension", "fallthrough", /fileprivate\(set\)/, "fileprivate", "final", "for", "func", "get", "guard", "if", "import", "indirect", "infix", /init\?/, /init!/, "inout", /internal\(set\)/, "internal", "in", "is", "isolated", "nonisolated", "lazy", "let", "macro", "mutating", "nonmutating", /open\(set\)/, "open", "operator", "optional", "override", "postfix", "precedencegroup", "prefix", /private\(set\)/, "private", "protocol", /public\(set\)/, "public", "repeat", "required", "rethrows", "return", "set", "some", "static", "struct", "subscript", "super", "switch", "throws", "throw", /try\?/, /try!/, "try", "typealias", /unowned\(safe\)/, /unowned\(unsafe\)/, "unowned", "var", "weak", "where", "while", "willSet"],
    ex = ["false", "nil", "true"],
    az = ["assignment", "associativity", "higherThan", "left", "lowerThan", "none", "right"],
    sz = ["#colorLiteral", "#column", "#dsohandle", "#else", "#elseif", "#endif", "#error", "#file", "#fileID", "#fileLiteral", "#filePath", "#function", "#if", "#imageLiteral", "#keyPath", "#line", "#selector", "#sourceLocation", "#warning"],
    tx = ["abs", "all", "any", "assert", "assertionFailure", "debugPrint", "dump", "fatalError", "getVaList", "isKnownUniquelyReferenced", "max", "min", "numericCast", "pointwiseMax", "pointwiseMin", "precondition", "preconditionFailure", "print", "readLine", "repeatElement", "sequence", "stride", "swap", "swift_unboxFromSwiftValueWithType", "transcode", "type", "unsafeBitCast", "unsafeDowncast", "withExtendedLifetime", "withUnsafeMutablePointer", "withUnsafePointer", "withVaList", "withoutActuallyEscaping", "zip"],
    rx = Tn(/[/=\-+!*%<>&|^~?]/, /[\u00A1-\u00A7]/, /[\u00A9\u00AB]/, /[\u00AC\u00AE]/, /[\u00B0\u00B1]/, /[\u00B6\u00BB\u00BF\u00D7\u00F7]/, /[\u2016-\u2017]/, /[\u2020-\u2027]/, /[\u2030-\u203E]/, /[\u2041-\u2053]/, /[\u2055-\u205E]/, /[\u2190-\u23FF]/, /[\u2500-\u2775]/, /[\u2794-\u2BFF]/, /[\u2E00-\u2E7F]/, /[\u3001-\u3003]/, /[\u3008-\u3020]/, /[\u3030]/),
    ix = Tn(rx, /[\u0300-\u036F]/, /[\u1DC0-\u1DFF]/, /[\u20D0-\u20FF]/, /[\uFE00-\uFE0F]/, /[\uFE20-\uFE2F]/),
    hf = nt(rx, ix, "*"),
    ox = Tn(/[a-zA-Z_]/, /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/, /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/, /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/, /[\u1E00-\u1FFF]/, /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/, /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/, /[\u2C00-\u2DFF\u2E80-\u2FFF]/, /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/, /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/, /[\uFE47-\uFEFE\uFF00-\uFFFD]/),
    Ul = Tn(ox, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),
    Ir = nt(ox, Ul, "*"),
    Tf = nt(/[A-Z]/, Ul, "*"),
    cz = ["attached", "autoclosure", nt(/convention\(/, Tn("swift", "block", "c"), /\)/), "discardableResult", "dynamicCallable", "dynamicMemberLookup", "escaping", "freestanding", "frozen", "GKInspectable", "IBAction", "IBDesignable", "IBInspectable", "IBOutlet", "IBSegueAction", "inlinable", "main", "nonobjc", "NSApplicationMain", "NSCopying", "NSManaged", nt(/objc\(/, Ir, /\)/), "objc", "objcMembers", "propertyWrapper", "requires_stored_property_inits", "resultBuilder", "Sendable", "testable", "UIApplicationMain", "unchecked", "unknown", "usableFromInline", "warn_unqualified_access"],
    lz = ["iOS", "iOSApplicationExtension", "macOS", "macOSApplicationExtension", "macCatalyst", "macCatalystApplicationExtension", "watchOS", "watchOSApplicationExtension", "tvOS", "tvOSApplicationExtension", "swift"];
  function dz(t) {
    let e = {
        match: /\s+/,
        relevance: 0
      },
      n = t.COMMENT("/\\*", "\\*/", {
        contains: ["self"]
      }),
      r = [t.C_LINE_COMMENT_MODE, n],
      i = {
        match: [/\./, Tn(...iz, ...Jw)],
        className: {
          2: "keyword"
        }
      },
      o = {
        match: nt(/\./, Tn(...Sf)),
        relevance: 0
      },
      a = Sf.filter(ue => typeof ue == "string").concat(["_|0"]),
      s = Sf.filter(ue => typeof ue != "string").concat(oz).map(bf),
      c = {
        variants: [{
          className: "keyword",
          match: Tn(...s, ...Jw)
        }]
      },
      l = {
        $pattern: Tn(/\b\w+/, /#\w+/),
        keyword: a.concat(sz),
        literal: ex
      },
      d = [i, o, c],
      _ = {
        match: nt(/\./, Tn(...tx)),
        relevance: 0
      },
      u = {
        className: "built_in",
        match: nt(/\b/, Tn(...tx), /(?=\()/)
      },
      p = [_, u],
      g = {
        match: /->/,
        relevance: 0
      },
      S = {
        className: "operator",
        relevance: 0,
        variants: [{
          match: hf
        }, {
          match: `\\.(\\.|${ix})+`
        }]
      },
      T = [g, S],
      N = "([0-9]_*)+",
      v = "([0-9a-fA-F]_*)+",
      y = {
        className: "number",
        relevance: 0,
        variants: [{
          match: `\\b(${N})(\\.(${N}))?([eE][+-]?(${N}))?\\b`
        }, {
          match: `\\b0x(${v})(\\.(${v}))?([pP][+-]?(${N}))?\\b`
        }, {
          match: /\b0o([0-7]_*)+\b/
        }, {
          match: /\b0b([01]_*)+\b/
        }]
      },
      A = (ue = "") => ({
        className: "subst",
        variants: [{
          match: nt(/\\/, ue, /[0\\tnr"']/)
        }, {
          match: nt(/\\/, ue, /u\{[0-9a-fA-F]{1,8}\}/)
        }]
      }),
      P = (ue = "") => ({
        className: "subst",
        match: nt(/\\/, ue, /[\t ]*(?:[\r\n]|\r\n)/)
      }),
      F = (ue = "") => ({
        className: "subst",
        label: "interpol",
        begin: nt(/\\/, ue, /\(/),
        end: /\)/
      }),
      G = (ue = "") => ({
        begin: nt(ue, /"""/),
        end: nt(/"""/, ue),
        contains: [A(ue), P(ue), F(ue)]
      }),
      L = (ue = "") => ({
        begin: nt(ue, /"/),
        end: nt(/"/, ue),
        contains: [A(ue), F(ue)]
      }),
      K = {
        className: "string",
        variants: [G(), G("#"), G("##"), G("###"), L(), L("#"), L("##"), L("###")]
      },
      W = [t.BACKSLASH_ESCAPE, {
        begin: /\[/,
        end: /\]/,
        relevance: 0,
        contains: [t.BACKSLASH_ESCAPE]
      }],
      O = {
        begin: /\/[^\s](?=[^/\n]*\/)/,
        end: /\//,
        contains: W
      },
      M = ue => {
        let Ae = nt(ue, /\//),
          Ce = nt(/\//, ue);
        return {
          begin: Ae,
          end: Ce,
          contains: [...W, {
            scope: "comment",
            begin: `#(?!.*${Ce})`,
            end: /$/
          }]
        };
      },
      H = {
        scope: "regexp",
        variants: [M("###"), M("##"), M("#"), O]
      },
      $ = {
        match: nt(/`/, Ir, /`/)
      },
      b = {
        className: "variable",
        match: /\$\d+/
      },
      C = {
        className: "variable",
        match: `\\$${Ul}+`
      },
      I = [$, b, C],
      D = {
        match: /(@|#(un)?)available/,
        scope: "keyword",
        starts: {
          contains: [{
            begin: /\(/,
            end: /\)/,
            keywords: lz,
            contains: [...T, y, K]
          }]
        }
      },
      q = {
        scope: "keyword",
        match: nt(/@/, Tn(...cz))
      },
      Y = {
        scope: "meta",
        match: nt(/@/, Ir)
      },
      Q = [D, q, Y],
      ee = {
        match: Fl(/\b[A-Z]/),
        relevance: 0,
        contains: [{
          className: "type",
          match: nt(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/, Ul, "+")
        }, {
          className: "type",
          match: Tf,
          relevance: 0
        }, {
          match: /[?!]+/,
          relevance: 0
        }, {
          match: /\.\.\./,
          relevance: 0
        }, {
          match: nt(/\s+&\s+/, Fl(Tf)),
          relevance: 0
        }]
      },
      be = {
        begin: /</,
        end: />/,
        keywords: l,
        contains: [...r, ...d, ...Q, g, ee]
      };
    ee.contains.push(be);
    let Ee = {
        match: nt(Ir, /\s*:/),
        keywords: "_|0",
        relevance: 0
      },
      ve = {
        begin: /\(/,
        end: /\)/,
        relevance: 0,
        keywords: l,
        contains: ["self", Ee, ...r, H, ...d, ...p, ...T, y, K, ...I, ...Q, ee]
      },
      se = {
        begin: /</,
        end: />/,
        keywords: "repeat each",
        contains: [...r, ee]
      },
      bt = {
        begin: Tn(Fl(nt(Ir, /\s*:/)), Fl(nt(Ir, /\s+/, Ir, /\s*:/))),
        end: /:/,
        relevance: 0,
        contains: [{
          className: "keyword",
          match: /\b_\b/
        }, {
          className: "params",
          match: Ir
        }]
      },
      Kt = {
        begin: /\(/,
        end: /\)/,
        keywords: l,
        contains: [bt, ...r, ...d, ...T, y, K, ...Q, ee, ve],
        endsParent: !0,
        illegal: /["']/
      },
      Z = {
        match: [/(func|macro)/, /\s+/, Tn($.match, Ir, hf)],
        className: {
          1: "keyword",
          3: "title.function"
        },
        contains: [se, Kt, e],
        illegal: [/\[/, /%/]
      },
      we = {
        match: [/\b(?:subscript|init[?!]?)/, /\s*(?=[<(])/],
        className: {
          1: "keyword"
        },
        contains: [se, Kt, e],
        illegal: /\[|%/
      },
      j = {
        match: [/operator/, /\s+/, hf],
        className: {
          1: "keyword",
          3: "title"
        }
      },
      _e = {
        begin: [/precedencegroup/, /\s+/, Tf],
        className: {
          1: "keyword",
          3: "title"
        },
        contains: [ee],
        keywords: [...az, ...ex],
        end: /}/
      };
    for (let ue of K.variants) {
      let Ae = ue.contains.find(He => He.label === "interpol");
      Ae.keywords = l;
      let Ce = [...d, ...p, ...T, y, K, ...I];
      Ae.contains = [...Ce, {
        begin: /\(/,
        end: /\)/,
        contains: ["self", ...Ce]
      }];
    }
    return {
      name: "Swift",
      keywords: l,
      contains: [...r, Z, we, {
        beginKeywords: "struct protocol class extension enum actor",
        end: "\\{",
        excludeEnd: !0,
        keywords: l,
        contains: [t.inherit(t.TITLE_MODE, {
          className: "title.class",
          begin: /[A-Za-z$_][\u00C0-\u02B80-9A-Za-z$_]*/
        }), ...d]
      }, j, _e, {
        beginKeywords: "import",
        end: /$/,
        contains: [...r],
        relevance: 0
      }, H, ...d, ...p, ...T, y, K, ...I, ...Q, ee, ve]
    };
  }
  ax.exports = dz;
});
var lx = f((L6, cx) => {
  function uz(t) {
    return {
      name: "Tagger Script",
      contains: [{
        className: "comment",
        begin: /\$noop\(/,
        end: /\)/,
        contains: [{
          begin: /\\[()]/
        }, {
          begin: /\(/,
          end: /\)/,
          contains: [{
            begin: /\\[()]/
          }, "self"]
        }],
        relevance: 10
      }, {
        className: "keyword",
        begin: /\$[_a-zA-Z0-9]+(?=\()/
      }, {
        className: "variable",
        begin: /%[_a-zA-Z0-9:]+%/
      }, {
        className: "symbol",
        begin: /\\[\\nt$%,()]/
      }, {
        className: "symbol",
        begin: /\\u[a-fA-F0-9]{4}/
      }]
    };
  }
  cx.exports = uz;
});
var ux = f((k6, dx) => {
  function _z(t) {
    let e = "true false yes no null",
      n = "[\\w#;/?:@&=+$,.~*'()[\\]]+",
      r = {
        className: "attr",
        variants: [{
          begin: "\\w[\\w :\\/.-]*:(?=[ 	]|$)"
        }, {
          begin: '"\\w[\\w :\\/.-]*":(?=[ 	]|$)'
        }, {
          begin: "'\\w[\\w :\\/.-]*':(?=[ 	]|$)"
        }]
      },
      i = {
        className: "template-variable",
        variants: [{
          begin: /\{\{/,
          end: /\}\}/
        }, {
          begin: /%\{/,
          end: /\}/
        }]
      },
      o = {
        className: "string",
        relevance: 0,
        variants: [{
          begin: /'/,
          end: /'/
        }, {
          begin: /"/,
          end: /"/
        }, {
          begin: /\S+/
        }],
        contains: [t.BACKSLASH_ESCAPE, i]
      },
      a = t.inherit(o, {
        variants: [{
          begin: /'/,
          end: /'/
        }, {
          begin: /"/,
          end: /"/
        }, {
          begin: /[^\s,{}[\]]+/
        }]
      }),
      _ = {
        className: "number",
        begin: "\\b" + "[0-9]{4}(-[0-9][0-9]){0,2}" + "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?" + "(\\.[0-9]*)?" + "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?" + "\\b"
      },
      u = {
        end: ",",
        endsWithParent: !0,
        excludeEnd: !0,
        keywords: e,
        relevance: 0
      },
      p = {
        begin: /\{/,
        end: /\}/,
        contains: [u],
        illegal: "\\n",
        relevance: 0
      },
      g = {
        begin: "\\[",
        end: "\\]",
        contains: [u],
        illegal: "\\n",
        relevance: 0
      },
      S = [r, {
        className: "meta",
        begin: "^---\\s*$",
        relevance: 10
      }, {
        className: "string",
        begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
      }, {
        begin: "<%[%=-]?",
        end: "[%-]?%>",
        subLanguage: "ruby",
        excludeBegin: !0,
        excludeEnd: !0,
        relevance: 0
      }, {
        className: "type",
        begin: "!\\w+!" + n
      }, {
        className: "type",
        begin: "!<" + n + ">"
      }, {
        className: "type",
        begin: "!" + n
      }, {
        className: "type",
        begin: "!!" + n
      }, {
        className: "meta",
        begin: "&" + t.UNDERSCORE_IDENT_RE + "$"
      }, {
        className: "meta",
        begin: "\\*" + t.UNDERSCORE_IDENT_RE + "$"
      }, {
        className: "bullet",
        begin: "-(?=[ ]|$)",
        relevance: 0
      }, t.HASH_COMMENT_MODE, {
        beginKeywords: e,
        keywords: {
          literal: e
        }
      }, _, {
        className: "number",
        begin: t.C_NUMBER_RE + "\\b",
        relevance: 0
      }, p, g, o],
      T = [...S];
    return T.pop(), T.push(a), u.contains = T, {
      name: "YAML",
      case_insensitive: !0,
      aliases: ["yml"],
      contains: S
    };
  }
  dx.exports = _z;
});
var px = f((F6, _x) => {
  function pz(t) {
    return {
      name: "Test Anything Protocol",
      case_insensitive: !0,
      contains: [t.HASH_COMMENT_MODE, {
        className: "meta",
        variants: [{
          begin: "^TAP version (\\d+)$"
        }, {
          begin: "^1\\.\\.(\\d+)$"
        }]
      }, {
        begin: /---$/,
        end: "\\.\\.\\.$",
        subLanguage: "yaml",
        relevance: 0
      }, {
        className: "number",
        begin: " (\\d+) "
      }, {
        className: "symbol",
        variants: [{
          begin: "^ok"
        }, {
          begin: "^not ok"
        }]
      }]
    };
  }
  _x.exports = pz;
});
var gx = f((U6, mx) => {
  function mz(t) {
    let e = t.regex,
      n = /[a-zA-Z_][a-zA-Z0-9_]*/,
      r = {
        className: "number",
        variants: [t.BINARY_NUMBER_MODE, t.C_NUMBER_MODE]
      };
    return {
      name: "Tcl",
      aliases: ["tk"],
      keywords: ["after", "append", "apply", "array", "auto_execok", "auto_import", "auto_load", "auto_mkindex", "auto_mkindex_old", "auto_qualify", "auto_reset", "bgerror", "binary", "break", "catch", "cd", "chan", "clock", "close", "concat", "continue", "dde", "dict", "encoding", "eof", "error", "eval", "exec", "exit", "expr", "fblocked", "fconfigure", "fcopy", "file", "fileevent", "filename", "flush", "for", "foreach", "format", "gets", "glob", "global", "history", "http", "if", "incr", "info", "interp", "join", "lappend|10", "lassign|10", "lindex|10", "linsert|10", "list", "llength|10", "load", "lrange|10", "lrepeat|10", "lreplace|10", "lreverse|10", "lsearch|10", "lset|10", "lsort|10", "mathfunc", "mathop", "memory", "msgcat", "namespace", "open", "package", "parray", "pid", "pkg::create", "pkg_mkIndex", "platform", "platform::shell", "proc", "puts", "pwd", "read", "refchan", "regexp", "registry", "regsub|10", "rename", "return", "safe", "scan", "seek", "set", "socket", "source", "split", "string", "subst", "switch", "tcl_endOfWord", "tcl_findLibrary", "tcl_startOfNextWord", "tcl_startOfPreviousWord", "tcl_wordBreakAfter", "tcl_wordBreakBefore", "tcltest", "tclvars", "tell", "time", "tm", "trace", "unknown", "unload", "unset", "update", "uplevel", "upvar", "variable", "vwait", "while"],
      contains: [t.COMMENT(";[ \\t]*#", "$"), t.COMMENT("^[ \\t]*#", "$"), {
        beginKeywords: "proc",
        end: "[\\{]",
        excludeEnd: !0,
        contains: [{
          className: "title",
          begin: "[ \\t\\n\\r]+(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
          end: "[ \\t\\n\\r]",
          endsWithParent: !0,
          excludeEnd: !0
        }]
      }, {
        className: "variable",
        variants: [{
          begin: e.concat(/\$/, e.optional(/::/), n, "(::", n, ")*")
        }, {
          begin: "\\$\\{(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
          end: "\\}",
          contains: [r]
        }]
      }, {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [t.inherit(t.QUOTE_STRING_MODE, {
          illegal: null
        })]
      }, r]
    };
  }
  mx.exports = mz;
});
var Ex = f((B6, fx) => {
  function gz(t) {
    let e = ["bool", "byte", "i16", "i32", "i64", "double", "string", "binary"];
    return {
      name: "Thrift",
      keywords: {
        keyword: ["namespace", "const", "typedef", "struct", "enum", "service", "exception", "void", "oneway", "set", "list", "map", "required", "optional"],
        type: e,
        literal: "true false"
      },
      contains: [t.QUOTE_STRING_MODE, t.NUMBER_MODE, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, {
        className: "class",
        beginKeywords: "struct enum service exception",
        end: /\{/,
        illegal: /\n/,
        contains: [t.inherit(t.TITLE_MODE, {
          starts: {
            endsWithParent: !0,
            excludeEnd: !0
          }
        })]
      }, {
        begin: "\\b(set|list|map)\\s*<",
        keywords: {
          type: [...e, "set", "list", "map"]
        },
        end: ">",
        contains: ["self"]
      }]
    };
  }
  fx.exports = gz;
});
var hx = f((q6, Sx) => {
  function fz(t) {
    let e = {
        className: "number",
        begin: "[1-9][0-9]*",
        relevance: 0
      },
      n = {
        className: "symbol",
        begin: ":[^\\]]+"
      },
      r = {
        className: "built_in",
        begin: "(AR|P|PAYLOAD|PR|R|SR|RSR|LBL|VR|UALM|MESSAGE|UTOOL|UFRAME|TIMER|TIMER_OVERFLOW|JOINT_MAX_SPEED|RESUME_PROG|DIAG_REC)\\[",
        end: "\\]",
        contains: ["self", e, n]
      },
      i = {
        className: "built_in",
        begin: "(AI|AO|DI|DO|F|RI|RO|UI|UO|GI|GO|SI|SO)\\[",
        end: "\\]",
        contains: ["self", e, t.QUOTE_STRING_MODE, n]
      };
    return {
      name: "TP",
      keywords: {
        keyword: ["ABORT", "ACC", "ADJUST", "AND", "AP_LD", "BREAK", "CALL", "CNT", "COL", "CONDITION", "CONFIG", "DA", "DB", "DIV", "DETECT", "ELSE", "END", "ENDFOR", "ERR_NUM", "ERROR_PROG", "FINE", "FOR", "GP", "GUARD", "INC", "IF", "JMP", "LINEAR_MAX_SPEED", "LOCK", "MOD", "MONITOR", "OFFSET", "Offset", "OR", "OVERRIDE", "PAUSE", "PREG", "PTH", "RT_LD", "RUN", "SELECT", "SKIP", "Skip", "TA", "TB", "TO", "TOOL_OFFSET", "Tool_Offset", "UF", "UT", "UFRAME_NUM", "UTOOL_NUM", "UNLOCK", "WAIT", "X", "Y", "Z", "W", "P", "R", "STRLEN", "SUBSTR", "FINDSTR", "VOFFSET", "PROG", "ATTR", "MN", "POS"],
        literal: ["ON", "OFF", "max_speed", "LPOS", "JPOS", "ENABLE", "DISABLE", "START", "STOP", "RESET"]
      },
      contains: [r, i, {
        className: "keyword",
        begin: "/(PROG|ATTR|MN|POS|END)\\b"
      }, {
        className: "keyword",
        begin: "(CALL|RUN|POINT_LOGIC|LBL)\\b"
      }, {
        className: "keyword",
        begin: "\\b(ACC|CNT|Skip|Offset|PSPD|RT_LD|AP_LD|Tool_Offset)"
      }, {
        className: "number",
        begin: "\\d+(sec|msec|mm/sec|cm/min|inch/min|deg/sec|mm|in|cm)?\\b",
        relevance: 0
      }, t.COMMENT("//", "[;$]"), t.COMMENT("!", "[;$]"), t.COMMENT("--eg:", "$"), t.QUOTE_STRING_MODE, {
        className: "string",
        begin: "'",
        end: "'"
      }, t.C_NUMBER_MODE, {
        className: "variable",
        begin: "\\$[A-Za-z0-9_]+"
      }]
    };
  }
  Sx.exports = fz;
});