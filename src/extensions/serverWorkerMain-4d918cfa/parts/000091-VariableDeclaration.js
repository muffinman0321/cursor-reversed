var decodeMapLegacy = {
        "aacute": "\xE1",
        "Aacute": "\xC1",
        "acirc": "\xE2",
        "Acirc": "\xC2",
        "acute": "\xB4",
        "aelig": "\xE6",
        "AElig": "\xC6",
        "agrave": "\xE0",
        "Agrave": "\xC0",
        "amp": "&",
        "AMP": "&",
        "aring": "\xE5",
        "Aring": "\xC5",
        "atilde": "\xE3",
        "Atilde": "\xC3",
        "auml": "\xE4",
        "Auml": "\xC4",
        "brvbar": "\xA6",
        "ccedil": "\xE7",
        "Ccedil": "\xC7",
        "cedil": "\xB8",
        "cent": "\xA2",
        "copy": "\xA9",
        "COPY": "\xA9",
        "curren": "\xA4",
        "deg": "\xB0",
        "divide": "\xF7",
        "eacute": "\xE9",
        "Eacute": "\xC9",
        "ecirc": "\xEA",
        "Ecirc": "\xCA",
        "egrave": "\xE8",
        "Egrave": "\xC8",
        "eth": "\xF0",
        "ETH": "\xD0",
        "euml": "\xEB",
        "Euml": "\xCB",
        "frac12": "\xBD",
        "frac14": "\xBC",
        "frac34": "\xBE",
        "gt": ">",
        "GT": ">",
        "iacute": "\xED",
        "Iacute": "\xCD",
        "icirc": "\xEE",
        "Icirc": "\xCE",
        "iexcl": "\xA1",
        "igrave": "\xEC",
        "Igrave": "\xCC",
        "iquest": "\xBF",
        "iuml": "\xEF",
        "Iuml": "\xCF",
        "laquo": "\xAB",
        "lt": "<",
        "LT": "<",
        "macr": "\xAF",
        "micro": "\xB5",
        "middot": "\xB7",
        "nbsp": "\xA0",
        "not": "\xAC",
        "ntilde": "\xF1",
        "Ntilde": "\xD1",
        "oacute": "\xF3",
        "Oacute": "\xD3",
        "ocirc": "\xF4",
        "Ocirc": "\xD4",
        "ograve": "\xF2",
        "Ograve": "\xD2",
        "ordf": "\xAA",
        "ordm": "\xBA",
        "oslash": "\xF8",
        "Oslash": "\xD8",
        "otilde": "\xF5",
        "Otilde": "\xD5",
        "ouml": "\xF6",
        "Ouml": "\xD6",
        "para": "\xB6",
        "plusmn": "\xB1",
        "pound": "\xA3",
        "quot": '"',
        "QUOT": '"',
        "raquo": "\xBB",
        "reg": "\xAE",
        "REG": "\xAE",
        "sect": "\xA7",
        "shy": "\xAD",
        "sup1": "\xB9",
        "sup2": "\xB2",
        "sup3": "\xB3",
        "szlig": "\xDF",
        "thorn": "\xFE",
        "THORN": "\xDE",
        "times": "\xD7",
        "uacute": "\xFA",
        "Uacute": "\xDA",
        "ucirc": "\xFB",
        "Ucirc": "\xDB",
        "ugrave": "\xF9",
        "Ugrave": "\xD9",
        "uml": "\xA8",
        "uuml": "\xFC",
        "Uuml": "\xDC",
        "yacute": "\xFD",
        "Yacute": "\xDD",
        "yen": "\xA5",
        "yuml": "\xFF"
      };
      var decodeMapNumeric = {
        "0": "\uFFFD",
        "128": "\u20AC",
        "130": "\u201A",
        "131": "\u0192",
        "132": "\u201E",
        "133": "\u2026",
        "134": "\u2020",
        "135": "\u2021",
        "136": "\u02C6",
        "137": "\u2030",
        "138": "\u0160",
        "139": "\u2039",
        "140": "\u0152",
        "142": "\u017D",
        "145": "\u2018",
        "146": "\u2019",
        "147": "\u201C",
        "148": "\u201D",
        "149": "\u2022",
        "150": "\u2013",
        "151": "\u2014",
        "152": "\u02DC",
        "153": "\u2122",
        "154": "\u0161",
        "155": "\u203A",
        "156": "\u0153",
        "158": "\u017E",
        "159": "\u0178"
      };
      var invalidReferenceCodePoints = [1, 2, 3, 4, 5, 6, 7, 8, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 64976, 64977, 64978, 64979, 64980, 64981, 64982, 64983, 64984, 64985, 64986, 64987, 64988, 64989, 64990, 64991, 64992, 64993, 64994, 64995, 64996, 64997, 64998, 64999, 65e3, 65001, 65002, 65003, 65004, 65005, 65006, 65007, 65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111];
      var stringFromCharCode = String.fromCharCode;
      var object = {};
      var hasOwnProperty = object.hasOwnProperty;
      var has = function (object2, propertyName) {
        return hasOwnProperty.call(object2, propertyName);
      };
      var contains = function (array, value) {
        var index = -1;
        var length = array.length;
        while (++index < length) {
          if (array[index] == value) {
            return true;
          }
        }
        return false;
      };
      var merge = function (options, defaults) {
        if (!options) {
          return defaults;
        }
        var result = {};
        var key2;
        for (key2 in defaults) {
          result[key2] = has(options, key2) ? options[key2] : defaults[key2];
        }
        return result;
      };
      var codePointToSymbol = function (codePoint, strict) {
        var output = "";
        if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
          if (strict) {
            parseError("character reference outside the permissible Unicode range");
          }
          return "\uFFFD";
        }
        if (has(decodeMapNumeric, codePoint)) {
          if (strict) {
            parseError("disallowed character reference");
          }
          return decodeMapNumeric[codePoint];
        }
        if (strict && contains(invalidReferenceCodePoints, codePoint)) {
          parseError("disallowed character reference");
        }
        if (codePoint > 65535) {
          codePoint -= 65536;
          output += stringFromCharCode(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        output += stringFromCharCode(codePoint);
        return output;
      };
      var hexEscape = function (codePoint) {
        return "&#x" + codePoint.toString(16).toUpperCase() + ";";
      };
      var decEscape = function (codePoint) {
        return "&#" + codePoint + ";";
      };
      var parseError = function (message) {
        throw Error("Parse error: " + message);
      };
      var encode = function (string, options) {
        options = merge(options, encode.options);
        var strict = options.strict;
        if (strict && regexInvalidRawCodePoint.test(string)) {
          parseError("forbidden code point");
        }
        var encodeEverything = options.encodeEverything;
        var useNamedReferences = options.useNamedReferences;
        var allowUnsafeSymbols = options.allowUnsafeSymbols;
        var escapeCodePoint = options.decimal ? decEscape : hexEscape;
        var escapeBmpSymbol = function (symbol) {
          return escapeCodePoint(symbol.charCodeAt(0));
        };
        if (encodeEverything) {
          string = string.replace(regexAsciiWhitelist, function (symbol) {
            if (useNamedReferences && has(encodeMap, symbol)) {
              return "&" + encodeMap[symbol] + ";";
            }
            return escapeBmpSymbol(symbol);
          });
          if (useNamedReferences) {
            string = string.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;").replace(/&#x66;&#x6A;/g, "&fjlig;");
          }
          if (useNamedReferences) {
            string = string.replace(regexEncodeNonAscii, function (string2) {
              return "&" + encodeMap[string2] + ";";
            });
          }
        } else if (useNamedReferences) {
          if (!allowUnsafeSymbols) {
            string = string.replace(regexEscape, function (string2) {
              return "&" + encodeMap[string2] + ";";
            });
          }
          string = string.replace(/&gt;\u20D2/g, "&nvgt;").replace(/&lt;\u20D2/g, "&nvlt;");
          string = string.replace(regexEncodeNonAscii, function (string2) {
            return "&" + encodeMap[string2] + ";";
          });
        } else if (!allowUnsafeSymbols) {
          string = string.replace(regexEscape, escapeBmpSymbol);
        }
        return string.replace(regexAstralSymbols, function ($0) {
          var high = $0.charCodeAt(0);
          var low = $0.charCodeAt(1);
          var codePoint = (high - 55296) * 1024 + low - 56320 + 65536;
          return escapeCodePoint(codePoint);
        }).replace(regexBmpWhitelist, escapeBmpSymbol);
      };
      encode.options = {
        "allowUnsafeSymbols": false,
        "encodeEverything": false,
        "strict": false,
        "useNamedReferences": false,
        "decimal": false
      };
      var decode = function (html, options) {
        options = merge(options, decode.options);
        var strict = options.strict;
        if (strict && regexInvalidEntity.test(html)) {
          parseError("malformed character reference");
        }
        return html.replace(regexDecode, function ($0, $1, $2, $3, $4, $5, $6, $7, $8) {
          var codePoint;
          var semicolon;
          var decDigits;
          var hexDigits;
          var reference;
          var next;
          if ($1) {
            reference = $1;
            return decodeMap[reference];
          }
          if ($2) {
            reference = $2;
            next = $3;
            if (next && options.isAttributeValue) {
              if (strict && next == "=") {
                parseError("`&` did not start a character reference");
              }
              return $0;
            } else {
              if (strict) {
                parseError("named character reference was not terminated by a semicolon");
              }
              return decodeMapLegacy[reference] + (next || "");
            }
          }
          if ($4) {
            decDigits = $4;
            semicolon = $5;
            if (strict && !semicolon) {
              parseError("character reference was not terminated by a semicolon");
            }
            codePoint = parseInt(decDigits, 10);
            return codePointToSymbol(codePoint, strict);
          }
          if ($6) {
            hexDigits = $6;
            semicolon = $7;
            if (strict && !semicolon) {
              parseError("character reference was not terminated by a semicolon");
            }
            codePoint = parseInt(hexDigits, 16);
            return codePointToSymbol(codePoint, strict);
          }
          if (strict) {
            parseError("named character reference was not terminated by a semicolon");
          }
          return $0;
        });
      };
      decode.options = {
        "isAttributeValue": false,
        "strict": false
      };
      var escape = function (string) {
        return string.replace(regexEscape, function ($0) {
          return escapeMap[$0];
        });
      };
      var he = {
        "version": "1.2.0",
        "encode": encode,
        "decode": decode,
        "escape": escape,
        "unescape": decode
      };
      if (typeof define == "function" && typeof define.amd == "object" && define.amd) {
        define(function () {
          return he;
        });
      } else if (freeExports && !freeExports.nodeType) {
        if (freeModule) {
          freeModule.exports = he;
        } else {
          for (var key in he) {
            has(he, key) && (freeExports[key] = he[key]);
          }
        }
      } else {
        root.he = he;
      }