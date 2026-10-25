var require_picomatch = __commonJS({
  "node_modules/picomatch/lib/picomatch.js"(exports, module) {
    "use strict";

    var path4 = __require("path");
    var scan = require_scan();
    var parse3 = require_parse();
    var utils = require_utils();
    var constants = require_constants();
    var isObject = val => val && typeof val === "object" && !Array.isArray(val);
    var picomatch3 = (glob, options, returnState = false) => {
      if (Array.isArray(glob)) {
        const fns = glob.map(input => picomatch3(input, options, returnState));
        const arrayMatcher = str => {
          for (const isMatch of fns) {
            const state2 = isMatch(str);
            if (state2) return state2;
          }
          return false;
        };
        return arrayMatcher;
      }
      const isState = isObject(glob) && glob.tokens && glob.input;
      if (glob === "" || typeof glob !== "string" && !isState) {
        throw new TypeError("Expected pattern to be a non-empty string");
      }
      const opts = options || {};
      const posix4 = utils.isWindows(options);
      const regex = isState ? picomatch3.compileRe(glob, options) : picomatch3.makeRe(glob, options, false, true);
      const state = regex.state;
      delete regex.state;
      let isIgnored = () => false;
      if (opts.ignore) {
        const ignoreOpts = {
          ...options,
          ignore: null,
          onMatch: null,
          onResult: null
        };
        isIgnored = picomatch3(opts.ignore, ignoreOpts, returnState);
      }
      const matcher = (input, returnObject = false) => {
        const {
          isMatch,
          match,
          output
        } = picomatch3.test(input, regex, options, {
          glob,
          posix: posix4
        });
        const result = {
          glob,
          state,
          regex,
          posix: posix4,
          input,
          output,
          match,
          isMatch
        };
        if (typeof opts.onResult === "function") {
          opts.onResult(result);
        }
        if (isMatch === false) {
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (isIgnored(input)) {
          if (typeof opts.onIgnore === "function") {
            opts.onIgnore(result);
          }
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (typeof opts.onMatch === "function") {
          opts.onMatch(result);
        }
        return returnObject ? result : true;
      };
      if (returnState) {
        matcher.state = state;
      }
      return matcher;
    };
    picomatch3.test = (input, regex, options, {
      glob,
      posix: posix4
    } = {}) => {
      if (typeof input !== "string") {
        throw new TypeError("Expected input to be a string");
      }
      if (input === "") {
        return {
          isMatch: false,
          output: ""
        };
      }
      const opts = options || {};
      const format = opts.format || (posix4 ? utils.toPosixSlashes : null);
      let match = input === glob;
      let output = match && format ? format(input) : input;
      if (match === false) {
        output = format ? format(input) : input;
        match = output === glob;
      }
      if (match === false || opts.capture === true) {
        if (opts.matchBase === true || opts.basename === true) {
          match = picomatch3.matchBase(input, regex, options, posix4);
        } else {
          match = regex.exec(output);
        }
      }
      return {
        isMatch: Boolean(match),
        match,
        output
      };
    };
    picomatch3.matchBase = (input, glob, options, posix4 = utils.isWindows(options)) => {
      const regex = glob instanceof RegExp ? glob : picomatch3.makeRe(glob, options);
      return regex.test(path4.basename(input));
    };
    picomatch3.isMatch = (str, patterns, options) => picomatch3(patterns, options)(str);
    picomatch3.parse = (pattern, options) => {
      if (Array.isArray(pattern)) return pattern.map(p => picomatch3.parse(p, options));
      return parse3(pattern, {
        ...options,
        fastpaths: false
      });
    };
    picomatch3.scan = (input, options) => scan(input, options);
    picomatch3.compileRe = (state, options, returnOutput = false, returnState = false) => {
      if (returnOutput === true) {
        return state.output;
      }
      const opts = options || {};
      const prepend = opts.contains ? "" : "^";
      const append = opts.contains ? "" : "$";
      let source = `${prepend}(?:${state.output})${append}`;
      if (state && state.negated === true) {
        source = `^(?!${source}).*$`;
      }
      const regex = picomatch3.toRegex(source, options);
      if (returnState === true) {
        regex.state = state;
      }
      return regex;
    };
    picomatch3.makeRe = (input, options = {}, returnOutput = false, returnState = false) => {
      if (!input || typeof input !== "string") {
        throw new TypeError("Expected a non-empty string");
      }
      let parsed = {
        negated: false,
        fastpaths: true
      };
      if (options.fastpaths !== false && (input[0] === "." || input[0] === "*")) {
        parsed.output = parse3.fastpaths(input, options);
      }
      if (!parsed.output) {
        parsed = parse3(input, options);
      }
      return picomatch3.compileRe(parsed, options, returnOutput, returnState);
    };
    picomatch3.toRegex = (source, options) => {
      try {
        const opts = options || {};
        return new RegExp(source, opts.flags || (opts.nocase ? "i" : ""));
      } catch (err) {
        if (options && options.debug === true) throw err;
        return /$^/;
      }
    };
    picomatch3.constants = constants;
    module.exports = picomatch3;
  }
});

// node_modules/picomatch/index.js
var require_picomatch2 = __commonJS({
  "node_modules/picomatch/index.js"(exports, module) {
    "use strict";

    module.exports = require_picomatch();
  }
});

// node_modules/vscode-markdown-languageservice/out/config.js
function getLsConfiguration(overrides) {
  return new Proxy(/* @__PURE__ */Object.create(null), {
    get(_target, p, _receiver) {
      return p in overrides ? overrides[p] : defaultConfig[p];
    }
  });
}
function isExcludedPath(configuration, uri2) {
  return configuration.excludePaths.some(excludePath => import_picomatch.default.isMatch(uri2.path, excludePath));
}
var import_picomatch, PreferredMdPathExtensionStyle, defaultMarkdownFileExtension, defaultConfig;
var init_config = __esm({
  "node_modules/vscode-markdown-languageservice/out/config.js"() {
    import_picomatch = __toESM(require_picomatch2(), 1);
    (function (PreferredMdPathExtensionStyle2) {
      PreferredMdPathExtensionStyle2["auto"] = "auto";
      PreferredMdPathExtensionStyle2["includeExtension"] = "includeExtension";
      PreferredMdPathExtensionStyle2["removeExtension"] = "removeExtension";
    })(PreferredMdPathExtensionStyle || (PreferredMdPathExtensionStyle = {}));
    defaultMarkdownFileExtension = "md";
    defaultConfig = {
      markdownFileExtensions: [defaultMarkdownFileExtension],
      knownLinkedToFileExtensions: ["jpg", "jpeg", "png", "gif", "webp", "bmp", "tiff"],
      excludePaths: ["**/.*", "**/node_modules/**"]
    };
  }
});

// node_modules/vscode-markdown-languageservice/node_modules/@vscode/l10n/dist/main.js
var require_main6 = __commonJS({
  "node_modules/vscode-markdown-languageservice/node_modules/@vscode/l10n/dist/main.js"(exports, module) {
    "use strict";

    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all) __defProp2(target, name, {
        get: all[name],
        enumerable: true
      });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from)) if (!__hasOwnProp2.call(to, key) && key !== except) __defProp2(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable
        });
      }
      return to;
    };
    var __toCommonJS = mod => __copyProps2(__defProp2({}, "__esModule", {
      value: true
    }), mod);
    var main_exports3 = {};
    __export(main_exports3, {
      config: () => config2,
      t: () => t8
    });
    module.exports = __toCommonJS(main_exports3);
    var import_fs = __require("fs");
    var import_promises = __require("fs/promises");
    async function readFileFromUri(uri2) {
      if (uri2.protocol === "file:") {
        return await (0, import_promises.readFile)(uri2, "utf8");
      }
      if (uri2.protocol === "http:" || uri2.protocol === "https:") {
        const res = await fetch(uri2.toString(), {
          headers: {
            "Accept-Encoding": "gzip, deflate",
            "Accept": "application/json"
          },
          redirect: "follow"
        });
        if (!res.ok) {
          let error = `Unexpected ${res.status} response while trying to read ${uri2}`;
          try {
            error += `: ${await res.text()}`;
          } catch {}
          throw new Error(error);
        }
        const decoded = await res.text();
        return decoded;
      }
      throw new Error("Unsupported protocol");
    }
    function readFileFromFsPath(fsPath) {
      return (0, import_fs.readFileSync)(fsPath, "utf8");
    }
    var bundle;
    function config2(config22) {
      if ("contents" in config22) {
        if (typeof config22.contents === "string") {
          bundle = JSON.parse(config22.contents);
        } else {
          bundle = config22.contents;
        }
        return;
      }
      if ("fsPath" in config22) {
        const fileContent = readFileFromFsPath(config22.fsPath);
        const content = JSON.parse(fileContent);
        bundle = isBuiltinExtension(content) ? content.contents.bundle : content;
        return;
      }
      if (config22.uri) {
        let uri2 = config22.uri;
        if (typeof config22.uri === "string") {
          uri2 = new URL(config22.uri);
        }
        return new Promise((resolve2, reject) => {
          readFileFromUri(uri2).then(uriContent => {
            try {
              const content = JSON.parse(uriContent);
              bundle = isBuiltinExtension(content) ? content.contents.bundle : content;
              resolve2();
            } catch (err) {
              reject(err);
            }
          }).catch(err => {
            reject(err);
          });
        });
      }
    }
    function t8(...args) {
      const firstArg = args[0];
      let key;
      let message;
      let formatArgs;
      if (typeof firstArg === "string") {
        key = firstArg;
        message = firstArg;
        args.splice(0, 1);
        formatArgs = !args || typeof args[0] !== "object" ? args : args[0];
      } else if (firstArg instanceof Array) {
        const replacements = args.slice(1);
        if (firstArg.length !== replacements.length + 1) {
          throw new Error("expected a string as the first argument to l10n.t");
        }
        let str = firstArg[0];
        for (let i = 1; i < firstArg.length; i++) {
          str += `{${i - 1}}` + firstArg[i];
        }
        return t8(str, ...replacements);
      } else {
        message = firstArg.message;
        key = message;
        if (firstArg.comment && firstArg.comment.length > 0) {
          key += `/${Array.isArray(firstArg.comment) ? firstArg.comment.join("") : firstArg.comment}`;
        }
        formatArgs = firstArg.args ?? {};
      }
      const messageFromBundle = bundle?.[key];
      if (!messageFromBundle) {
        return format(message, formatArgs);
      }
      if (typeof messageFromBundle === "string") {
        return format(messageFromBundle, formatArgs);
      }
      if (messageFromBundle.comment) {
        return format(messageFromBundle.message, formatArgs);
      }
      return format(message, formatArgs);
    }
    var _format2Regexp = /{([^}]+)}/g;
    function format(template, values) {
      if (Object.keys(values).length === 0) {
        return template;
      }
      return template.replace(_format2Regexp, (match, group) => values[group] ?? match);
    }
    function isBuiltinExtension(json) {
      return !!(typeof json?.contents?.bundle === "object" && typeof json?.version === "string");
    }
  }
});

// node_modules/vscode-markdown-languageservice/out/types/documentLink.js
var HrefKind, MdLinkKind, LinkDefinitionSet, ReferenceLinkMap;
var init_documentLink = __esm({
  "node_modules/vscode-markdown-languageservice/out/types/documentLink.js"() {
    (function (HrefKind2) {
      HrefKind2[HrefKind2["External"] = 0] = "External";
      HrefKind2[HrefKind2["Internal"] = 1] = "Internal";
      HrefKind2[HrefKind2["Reference"] = 2] = "Reference";
    })(HrefKind || (HrefKind = {}));
    (function (MdLinkKind2) {
      MdLinkKind2[MdLinkKind2["Link"] = 1] = "Link";
      MdLinkKind2[MdLinkKind2["Definition"] = 2] = "Definition";
      MdLinkKind2[MdLinkKind2["AutoLink"] = 3] = "AutoLink";
    })(MdLinkKind || (MdLinkKind = {}));
    LinkDefinitionSet = class {
      #map = new ReferenceLinkMap();
      constructor(links) {
        for (const link of links) {
          if (link.kind === MdLinkKind.Definition) {
            if (!this.#map.has(link.ref.text)) {
              this.#map.set(link.ref.text, link);
            }
          }
        }
      }
      [Symbol.iterator]() {
        return this.#map[Symbol.iterator]();
      }
      lookup(ref) {
        return this.#map.lookup(ref);
      }
    };
    ReferenceLinkMap = class {
      #map = /* @__PURE__ */new Map();
      set(ref, link) {
        this.#map.set(this.#normalizeRefName(ref), link);
      }
      lookup(ref) {
        return this.#map.get(this.#normalizeRefName(ref));
      }
      has(ref) {
        return this.#map.has(this.#normalizeRefName(ref));
      }
      [Symbol.iterator]() {
        return this.#map.values();
      }
      /**
       * Normalizes a link reference. Link references are case-insensitive, so this lowercases the reference so you can
       * correctly compare two normalized references.
       */
      #normalizeRefName(ref) {
        return ref.normalize().trim().toLowerCase();
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/types/position.js
function arePositionsEqual(a, b) {
  return a.line === b.line && a.character === b.character;
}
function translatePosition(pos, change) {
  return {
    line: pos.line + (change.lineDelta ?? 0),
    character: pos.character + (change.characterDelta ?? 0)
  };
}
function isBefore(pos, other) {
  if (pos.line < other.line) {
    return true;
  }
  if (other.line < pos.line) {
    return false;
  }
  return pos.character < other.character;
}
function isBeforeOrEqual(pos, other) {
  if (pos.line < other.line) {
    return true;
  }
  if (other.line < pos.line) {
    return false;
  }
  return pos.character <= other.character;
}
function comparePosition(a, b) {
  if (a.line < b.line) {
    return -1;
  } else if (a.line > b.line) {
    return 1;
  } else {
    if (a.character < b.character) {
      return -1;
    } else if (a.character > b.character) {
      return 1;
    } else {
      return 0;
    }
  }
}
var init_position = __esm({
  "node_modules/vscode-markdown-languageservice/out/types/position.js"() {}
});

// node_modules/vscode-markdown-languageservice/out/types/range.js
function areRangesEqual(a, b) {
  return arePositionsEqual(a.start, b.start) && arePositionsEqual(a.end, b.end);
}
function modifyRange(range, start, end) {
  return {
    start: start ?? range.start,
    end: end ?? range.end
  };
}
function rangeContains(range, other) {
  if (import_vscode_languageserver_protocol.Range.is(other)) {
    return rangeContains(range, other.start) && rangeContains(range, other.end);
  }
  return !isBefore(other, range.start) && !isBefore(range.end, other);
}
function rangeIntersects(a, b) {
  if (rangeContains(a, b.start) || rangeContains(a, b.end)) {
    return true;
  }
  return rangeContains(b, a.start) || rangeContains(b, a.end);
}
var import_vscode_languageserver_protocol;
var init_range = __esm({
  "node_modules/vscode-markdown-languageservice/out/types/range.js"() {
    import_vscode_languageserver_protocol = __toESM(require_main4(), 1);
    init_position();
  }
});

// node_modules/vscode-uri/lib/esm/index.mjs
var LIB, URI2, Utils;
var init_esm = __esm({
  "node_modules/vscode-uri/lib/esm/index.mjs"() {
    (() => {
      "use strict";

      var t8 = {
          975: t9 => {
            function e2(t10) {
              if ("string" != typeof t10) throw new TypeError("Path must be a string. Received " + JSON.stringify(t10));
            }
            function r3(t10, e3) {
              for (var r4, n3 = "", i2 = 0, o2 = -1, s2 = 0, h2 = 0; h2 <= t10.length; ++h2) {
                if (h2 < t10.length) r4 = t10.charCodeAt(h2);else {
                  if (47 === r4) break;
                  r4 = 47;
                }
                if (47 === r4) {
                  if (o2 === h2 - 1 || 1 === s2) ;else if (o2 !== h2 - 1 && 2 === s2) {
                    if (n3.length < 2 || 2 !== i2 || 46 !== n3.charCodeAt(n3.length - 1) || 46 !== n3.charCodeAt(n3.length - 2)) {
                      if (n3.length > 2) {
                        var a2 = n3.lastIndexOf("/");
                        if (a2 !== n3.length - 1) {
                          -1 === a2 ? (n3 = "", i2 = 0) : i2 = (n3 = n3.slice(0, a2)).length - 1 - n3.lastIndexOf("/"), o2 = h2, s2 = 0;
                          continue;
                        }
                      } else if (2 === n3.length || 1 === n3.length) {
                        n3 = "", i2 = 0, o2 = h2, s2 = 0;
                        continue;
                      }
                    }
                    e3 && (n3.length > 0 ? n3 += "/.." : n3 = "..", i2 = 2);
                  } else n3.length > 0 ? n3 += "/" + t10.slice(o2 + 1, h2) : n3 = t10.slice(o2 + 1, h2), i2 = h2 - o2 - 1;
                  o2 = h2, s2 = 0;
                } else 46 === r4 && -1 !== s2 ? ++s2 : s2 = -1;
              }
              return n3;
            }
            var n2 = {
              resolve: function () {
                for (var t10, n3 = "", i2 = false, o2 = arguments.length - 1; o2 >= -1 && !i2; o2--) {
                  var s2;
                  o2 >= 0 ? s2 = arguments[o2] : (void 0 === t10 && (t10 = process.cwd()), s2 = t10), e2(s2), 0 !== s2.length && (n3 = s2 + "/" + n3, i2 = 47 === s2.charCodeAt(0));
                }
                return n3 = r3(n3, !i2), i2 ? n3.length > 0 ? "/" + n3 : "/" : n3.length > 0 ? n3 : ".";
              },
              normalize: function (t10) {
                if (e2(t10), 0 === t10.length) return ".";
                var n3 = 47 === t10.charCodeAt(0),
                  i2 = 47 === t10.charCodeAt(t10.length - 1);
                return 0 !== (t10 = r3(t10, !n3)).length || n3 || (t10 = "."), t10.length > 0 && i2 && (t10 += "/"), n3 ? "/" + t10 : t10;
              },
              isAbsolute: function (t10) {
                return e2(t10), t10.length > 0 && 47 === t10.charCodeAt(0);
              },
              join: function () {
                if (0 === arguments.length) return ".";
                for (var t10, r4 = 0; r4 < arguments.length; ++r4) {
                  var i2 = arguments[r4];
                  e2(i2), i2.length > 0 && (void 0 === t10 ? t10 = i2 : t10 += "/" + i2);
                }
                return void 0 === t10 ? "." : n2.normalize(t10);
              },
              relative: function (t10, r4) {
                if (e2(t10), e2(r4), t10 === r4) return "";
                if ((t10 = n2.resolve(t10)) === (r4 = n2.resolve(r4))) return "";
                for (var i2 = 1; i2 < t10.length && 47 === t10.charCodeAt(i2); ++i2);
                for (var o2 = t10.length, s2 = o2 - i2, h2 = 1; h2 < r4.length && 47 === r4.charCodeAt(h2); ++h2);
                for (var a2 = r4.length - h2, c2 = s2 < a2 ? s2 : a2, f2 = -1, u2 = 0; u2 <= c2; ++u2) {
                  if (u2 === c2) {
                    if (a2 > c2) {
                      if (47 === r4.charCodeAt(h2 + u2)) return r4.slice(h2 + u2 + 1);
                      if (0 === u2) return r4.slice(h2 + u2);
                    } else s2 > c2 && (47 === t10.charCodeAt(i2 + u2) ? f2 = u2 : 0 === u2 && (f2 = 0));
                    break;
                  }
                  var l2 = t10.charCodeAt(i2 + u2);
                  if (l2 !== r4.charCodeAt(h2 + u2)) break;
                  47 === l2 && (f2 = u2);
                }
                var g2 = "";
                for (u2 = i2 + f2 + 1; u2 <= o2; ++u2) u2 !== o2 && 47 !== t10.charCodeAt(u2) || (0 === g2.length ? g2 += ".." : g2 += "/..");
                return g2.length > 0 ? g2 + r4.slice(h2 + f2) : (h2 += f2, 47 === r4.charCodeAt(h2) && ++h2, r4.slice(h2));
              },
              _makeLong: function (t10) {
                return t10;
              },
              dirname: function (t10) {
                if (e2(t10), 0 === t10.length) return ".";
                for (var r4 = t10.charCodeAt(0), n3 = 47 === r4, i2 = -1, o2 = true, s2 = t10.length - 1; s2 >= 1; --s2) if (47 === (r4 = t10.charCodeAt(s2))) {
                  if (!o2) {
                    i2 = s2;
                    break;
                  }
                } else o2 = false;
                return -1 === i2 ? n3 ? "/" : "." : n3 && 1 === i2 ? "//" : t10.slice(0, i2);
              },
              basename: function (t10, r4) {
                if (void 0 !== r4 && "string" != typeof r4) throw new TypeError('"ext" argument must be a string');
                e2(t10);
                var n3,
                  i2 = 0,
                  o2 = -1,
                  s2 = true;
                if (void 0 !== r4 && r4.length > 0 && r4.length <= t10.length) {
                  if (r4.length === t10.length && r4 === t10) return "";
                  var h2 = r4.length - 1,
                    a2 = -1;
                  for (n3 = t10.length - 1; n3 >= 0; --n3) {
                    var c2 = t10.charCodeAt(n3);
                    if (47 === c2) {
                      if (!s2) {
                        i2 = n3 + 1;
                        break;
                      }
                    } else -1 === a2 && (s2 = false, a2 = n3 + 1), h2 >= 0 && (c2 === r4.charCodeAt(h2) ? -1 == --h2 && (o2 = n3) : (h2 = -1, o2 = a2));
                  }
                  return i2 === o2 ? o2 = a2 : -1 === o2 && (o2 = t10.length), t10.slice(i2, o2);
                }
                for (n3 = t10.length - 1; n3 >= 0; --n3) if (47 === t10.charCodeAt(n3)) {
                  if (!s2) {
                    i2 = n3 + 1;
                    break;
                  }
                } else -1 === o2 && (s2 = false, o2 = n3 + 1);
                return -1 === o2 ? "" : t10.slice(i2, o2);
              },
              extname: function (t10) {
                e2(t10);
                for (var r4 = -1, n3 = 0, i2 = -1, o2 = true, s2 = 0, h2 = t10.length - 1; h2 >= 0; --h2) {
                  var a2 = t10.charCodeAt(h2);
                  if (47 !== a2) -1 === i2 && (o2 = false, i2 = h2 + 1), 46 === a2 ? -1 === r4 ? r4 = h2 : 1 !== s2 && (s2 = 1) : -1 !== r4 && (s2 = -1);else if (!o2) {
                    n3 = h2 + 1;
                    break;
                  }
                }
                return -1 === r4 || -1 === i2 || 0 === s2 || 1 === s2 && r4 === i2 - 1 && r4 === n3 + 1 ? "" : t10.slice(r4, i2);
              },
              format: function (t10) {
                if (null === t10 || "object" != typeof t10) throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof t10);
                return (function (t11, e3) {
                  var r4 = e3.dir || e3.root,
                    n3 = e3.base || (e3.name || "") + (e3.ext || "");
                  return r4 ? r4 === e3.root ? r4 + n3 : r4 + "/" + n3 : n3;
                })(0, t10);
              },
              parse: function (t10) {
                e2(t10);
                var r4 = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (0 === t10.length) return r4;
                var n3,
                  i2 = t10.charCodeAt(0),
                  o2 = 47 === i2;
                o2 ? (r4.root = "/", n3 = 1) : n3 = 0;
                for (var s2 = -1, h2 = 0, a2 = -1, c2 = true, f2 = t10.length - 1, u2 = 0; f2 >= n3; --f2) if (47 !== (i2 = t10.charCodeAt(f2))) -1 === a2 && (c2 = false, a2 = f2 + 1), 46 === i2 ? -1 === s2 ? s2 = f2 : 1 !== u2 && (u2 = 1) : -1 !== s2 && (u2 = -1);else if (!c2) {
                  h2 = f2 + 1;
                  break;
                }
                return -1 === s2 || -1 === a2 || 0 === u2 || 1 === u2 && s2 === a2 - 1 && s2 === h2 + 1 ? -1 !== a2 && (r4.base = r4.name = 0 === h2 && o2 ? t10.slice(1, a2) : t10.slice(h2, a2)) : (0 === h2 && o2 ? (r4.name = t10.slice(1, s2), r4.base = t10.slice(1, a2)) : (r4.name = t10.slice(h2, s2), r4.base = t10.slice(h2, a2)), r4.ext = t10.slice(s2, a2)), h2 > 0 ? r4.dir = t10.slice(0, h2 - 1) : o2 && (r4.dir = "/"), r4;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            n2.posix = n2, t9.exports = n2;
          }
        },
        e = {};
      function r2(n2) {
        var i2 = e[n2];
        if (void 0 !== i2) return i2.exports;
        var o2 = e[n2] = {
          exports: {}
        };
        return t8[n2](o2, o2.exports, r2), o2.exports;
      }
      r2.d = (t9, e2) => {
        for (var n2 in e2) r2.o(e2, n2) && !r2.o(t9, n2) && Object.defineProperty(t9, n2, {
          enumerable: true,
          get: e2[n2]
        });
      }, r2.o = (t9, e2) => Object.prototype.hasOwnProperty.call(t9, e2), r2.r = t9 => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t9, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(t9, "__esModule", {
          value: true
        });
      };
      var n = {};
      let i;
      if (r2.r(n), r2.d(n, {
        URI: () => l,
        Utils: () => I
      }), "object" == typeof process) i = "win32" === process.platform;else if ("object" == typeof navigator) {
        let t9 = navigator.userAgent;
        i = t9.indexOf("Windows") >= 0;
      }
      const o = /^\w[\w\d+.-]*$/,
        s = /^\//,
        h = /^\/\//;
      function a(t9, e2) {
        if (!t9.scheme && e2) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${t9.authority}", path: "${t9.path}", query: "${t9.query}", fragment: "${t9.fragment}"}`);
        if (t9.scheme && !o.test(t9.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (t9.path) {
          if (t9.authority) {
            if (!s.test(t9.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (h.test(t9.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      const c = "",
        f = "/",
        u = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class l {
        static isUri(t9) {
          return t9 instanceof l || !!t9 && "string" == typeof t9.authority && "string" == typeof t9.fragment && "string" == typeof t9.path && "string" == typeof t9.query && "string" == typeof t9.scheme && "string" == typeof t9.fsPath && "function" == typeof t9.with && "function" == typeof t9.toString;
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(t9, e2, r3, n2, i2, o2 = false) {
          "object" == typeof t9 ? (this.scheme = t9.scheme || c, this.authority = t9.authority || c, this.path = t9.path || c, this.query = t9.query || c, this.fragment = t9.fragment || c) : (this.scheme = /* @__PURE__ */(function (t10, e3) {
            return t10 || e3 ? t10 : "file";
          })(t9, o2), this.authority = e2 || c, this.path = (function (t10, e3) {
            switch (t10) {
              case "https":
              case "http":
              case "file":
                e3 ? e3[0] !== f && (e3 = f + e3) : e3 = f;
            }
            return e3;
          })(this.scheme, r3 || c), this.query = n2 || c, this.fragment = i2 || c, a(this, o2));
        }
        get fsPath() {
          return v(this, false);
        }
        with(t9) {
          if (!t9) return this;
          let {
            scheme: e2,
            authority: r3,
            path: n2,
            query: i2,
            fragment: o2
          } = t9;
          return void 0 === e2 ? e2 = this.scheme : null === e2 && (e2 = c), void 0 === r3 ? r3 = this.authority : null === r3 && (r3 = c), void 0 === n2 ? n2 = this.path : null === n2 && (n2 = c), void 0 === i2 ? i2 = this.query : null === i2 && (i2 = c), void 0 === o2 ? o2 = this.fragment : null === o2 && (o2 = c), e2 === this.scheme && r3 === this.authority && n2 === this.path && i2 === this.query && o2 === this.fragment ? this : new d(e2, r3, n2, i2, o2);
        }
        static parse(t9, e2 = false) {
          const r3 = u.exec(t9);
          return r3 ? new d(r3[2] || c, w(r3[4] || c), w(r3[5] || c), w(r3[7] || c), w(r3[9] || c), e2) : new d(c, c, c, c, c);
        }
        static file(t9) {
          let e2 = c;
          if (i && (t9 = t9.replace(/\\/g, f)), t9[0] === f && t9[1] === f) {
            const r3 = t9.indexOf(f, 2);
            -1 === r3 ? (e2 = t9.substring(2), t9 = f) : (e2 = t9.substring(2, r3), t9 = t9.substring(r3) || f);
          }
          return new d("file", e2, t9, c, c);
        }
        static from(t9) {
          const e2 = new d(t9.scheme, t9.authority, t9.path, t9.query, t9.fragment);
          return a(e2, true), e2;
        }
        toString(t9 = false) {
          return b(this, t9);
        }
        toJSON() {
          return this;
        }
        static revive(t9) {
          if (t9) {
            if (t9 instanceof l) return t9;
            {
              const e2 = new d(t9);
              return e2._formatted = t9.external, e2._fsPath = t9._sep === g ? t9.fsPath : null, e2;
            }
          }
          return t9;
        }
      }
      const g = i ? 1 : void 0;
      class d extends l {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = v(this, false)), this._fsPath;
        }
        toString(t9 = false) {
          return t9 ? b(this, true) : (this._formatted || (this._formatted = b(this, false)), this._formatted);
        }
        toJSON() {
          const t9 = {
            $mid: 1
          };
          return this._fsPath && (t9.fsPath = this._fsPath, t9._sep = g), this._formatted && (t9.external = this._formatted), this.path && (t9.path = this.path), this.scheme && (t9.scheme = this.scheme), this.authority && (t9.authority = this.authority), this.query && (t9.query = this.query), this.fragment && (t9.fragment = this.fragment), t9;
        }
      }
      const p = {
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
      function m(t9, e2, r3) {
        let n2,
          i2 = -1;
        for (let o2 = 0; o2 < t9.length; o2++) {
          const s2 = t9.charCodeAt(o2);
          if (s2 >= 97 && s2 <= 122 || s2 >= 65 && s2 <= 90 || s2 >= 48 && s2 <= 57 || 45 === s2 || 46 === s2 || 95 === s2 || 126 === s2 || e2 && 47 === s2 || r3 && 91 === s2 || r3 && 93 === s2 || r3 && 58 === s2) -1 !== i2 && (n2 += encodeURIComponent(t9.substring(i2, o2)), i2 = -1), void 0 !== n2 && (n2 += t9.charAt(o2));else {
            void 0 === n2 && (n2 = t9.substr(0, o2));
            const e3 = p[s2];
            void 0 !== e3 ? (-1 !== i2 && (n2 += encodeURIComponent(t9.substring(i2, o2)), i2 = -1), n2 += e3) : -1 === i2 && (i2 = o2);
          }
        }
        return -1 !== i2 && (n2 += encodeURIComponent(t9.substring(i2))), void 0 !== n2 ? n2 : t9;
      }
      function y(t9) {
        let e2;
        for (let r3 = 0; r3 < t9.length; r3++) {
          const n2 = t9.charCodeAt(r3);
          35 === n2 || 63 === n2 ? (void 0 === e2 && (e2 = t9.substr(0, r3)), e2 += p[n2]) : void 0 !== e2 && (e2 += t9[r3]);
        }
        return void 0 !== e2 ? e2 : t9;
      }
      function v(t9, e2) {
        let r3;
        return r3 = t9.authority && t9.path.length > 1 && "file" === t9.scheme ? `//${t9.authority}${t9.path}` : 47 === t9.path.charCodeAt(0) && (t9.path.charCodeAt(1) >= 65 && t9.path.charCodeAt(1) <= 90 || t9.path.charCodeAt(1) >= 97 && t9.path.charCodeAt(1) <= 122) && 58 === t9.path.charCodeAt(2) ? e2 ? t9.path.substr(1) : t9.path[1].toLowerCase() + t9.path.substr(2) : t9.path, i && (r3 = r3.replace(/\//g, "\\")), r3;
      }
      function b(t9, e2) {
        const r3 = e2 ? y : m;
        let n2 = "",
          {
            scheme: i2,
            authority: o2,
            path: s2,
            query: h2,
            fragment: a2
          } = t9;
        if (i2 && (n2 += i2, n2 += ":"), (o2 || "file" === i2) && (n2 += f, n2 += f), o2) {
          let t10 = o2.indexOf("@");
          if (-1 !== t10) {
            const e3 = o2.substr(0, t10);
            o2 = o2.substr(t10 + 1), t10 = e3.lastIndexOf(":"), -1 === t10 ? n2 += r3(e3, false, false) : (n2 += r3(e3.substr(0, t10), false, false), n2 += ":", n2 += r3(e3.substr(t10 + 1), false, true)), n2 += "@";
          }
          o2 = o2.toLowerCase(), t10 = o2.lastIndexOf(":"), -1 === t10 ? n2 += r3(o2, false, true) : (n2 += r3(o2.substr(0, t10), false, true), n2 += o2.substr(t10));
        }
        if (s2) {
          if (s2.length >= 3 && 47 === s2.charCodeAt(0) && 58 === s2.charCodeAt(2)) {
            const t10 = s2.charCodeAt(1);
            t10 >= 65 && t10 <= 90 && (s2 = `/${String.fromCharCode(t10 + 32)}:${s2.substr(3)}`);
          } else if (s2.length >= 2 && 58 === s2.charCodeAt(1)) {
            const t10 = s2.charCodeAt(0);
            t10 >= 65 && t10 <= 90 && (s2 = `${String.fromCharCode(t10 + 32)}:${s2.substr(2)}`);
          }
          n2 += r3(s2, true, false);
        }
        return h2 && (n2 += "?", n2 += r3(h2, false, false)), a2 && (n2 += "#", n2 += e2 ? a2 : m(a2, false, false)), n2;
      }
      function C(t9) {
        try {
          return decodeURIComponent(t9);
        } catch {
          return t9.length > 3 ? t9.substr(0, 3) + C(t9.substr(3)) : t9;
        }
      }
      const A = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function w(t9) {
        return t9.match(A) ? t9.replace(A, t10 => C(t10)) : t9;
      }
      var x = r2(975);
      const P = x.posix || x,
        _ = "/";
      var I;
      !(function (t9) {
        t9.joinPath = function (t10, ...e2) {
          return t10.with({
            path: P.join(t10.path, ...e2)
          });
        }, t9.resolvePath = function (t10, ...e2) {
          let r3 = t10.path,
            n2 = false;
          r3[0] !== _ && (r3 = _ + r3, n2 = true);
          let i2 = P.resolve(r3, ...e2);
          return n2 && i2[0] === _ && !t10.authority && (i2 = i2.substring(1)), t10.with({
            path: i2
          });
        }, t9.dirname = function (t10) {
          if (0 === t10.path.length || t10.path === _) return t10;
          let e2 = P.dirname(t10.path);
          return 1 === e2.length && 46 === e2.charCodeAt(0) && (e2 = ""), t10.with({
            path: e2
          });
        }, t9.basename = function (t10) {
          return P.basename(t10.path);
        }, t9.extname = function (t10) {
          return P.extname(t10.path);
        };
      })(I || (I = {})), LIB = n;
    })();
    ({
      URI: URI2,
      Utils
    } = LIB);
  }
});

// vscode-uri-default-export:vscode-uri-default-export
var uri, vscode_uri_default_export_default;
var init_vscode_uri_default_export = __esm({
  "vscode-uri-default-export:vscode-uri-default-export"() {
    init_esm();
    uri = {
      URI: URI2,
      Utils
    };
    vscode_uri_default_export_default = uri;
  }
});