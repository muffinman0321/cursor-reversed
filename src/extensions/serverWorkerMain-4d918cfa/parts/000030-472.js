472: (e2, t32, o2) => {
                "use strict";

                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.config = t32.loadMessageBundle = t32.BundleFormat = t32.MessageFormat = void 0;
                var r22 = o2(17),
                  n2 = o2(147),
                  s = o2(926),
                  a = o2(800),
                  u = o2(800);
                Object.defineProperty(t32, "MessageFormat", {
                  enumerable: true,
                  get: function () {
                    return u.MessageFormat;
                  }
                }), Object.defineProperty(t32, "BundleFormat", {
                  enumerable: true,
                  get: function () {
                    return u.BundleFormat;
                  }
                });
                var i,
                  c,
                  l = Object.prototype.toString;
                function d(e3) {
                  return "[object Number]" === l.call(e3);
                }
                function f(e3) {
                  return "[object String]" === l.call(e3);
                }
                function p(e3) {
                  return JSON.parse(n2.readFileSync(e3, "utf8"));
                }
                function h(e3) {
                  return function (t42, o3) {
                    for (var r3 = [], n3 = 2; n3 < arguments.length; n3++) r3[n3 - 2] = arguments[n3];
                    return d(t42) ? t42 >= e3.length ? void console.error("Broken localize call found. Index out of bounds. Stacktrace is\n: ".concat(new Error("").stack)) : (0, a.format)(e3[t42], r3) : f(o3) ? (console.warn("Message ".concat(o3, " didn't get externalized correctly.")), (0, a.format)(o3, r3)) : void console.error("Broken localize call found. Stacktrace is\n: ".concat(new Error("").stack));
                  };
                }
                function g(e3, t42) {
                  return i[e3] = t42, t42;
                }
                function v(e3) {
                  try {
                    return (function (e4) {
                      var t42 = p(r22.join(e4, "nls.metadata.json")),
                        o3 = /* @__PURE__ */Object.create(null);
                      for (var n3 in t42) {
                        var s2 = t42[n3];
                        o3[n3] = s2.messages;
                      }
                      return o3;
                    })(e3);
                  } catch (e4) {
                    return void console.log("Generating default bundle from meta data failed.", e4);
                  }
                }
                function m(e3, t42) {
                  var o3;
                  if (true === c.languagePackSupport && void 0 !== c.cacheRoot && void 0 !== c.languagePackId && void 0 !== c.translationsConfigFile && void 0 !== c.translationsConfig) try {
                    o3 = (function (e4, t52) {
                      var o4,
                        s3,
                        a2,
                        u2 = r22.join(c.cacheRoot, "".concat(e4.id, "-").concat(e4.hash, ".json")),
                        i2 = false,
                        l2 = false;
                      try {
                        return o4 = JSON.parse(n2.readFileSync(u2, {
                          encoding: "utf8",
                          flag: "r"
                        })), s3 = u2, a2 = /* @__PURE__ */new Date(), n2.utimes(s3, a2, a2, function () {}), o4;
                      } catch (e5) {
                        if ("ENOENT" === e5.code) l2 = true;else {
                          if (!(e5 instanceof SyntaxError)) throw e5;
                          console.log("Syntax error parsing message bundle: ".concat(e5.message, ".")), n2.unlink(u2, function (e6) {
                            e6 && console.error("Deleting corrupted bundle ".concat(u2, " failed."));
                          }), i2 = true;
                        }
                      }
                      if (o4 = (function (e5, t62) {
                        var o5 = c.translationsConfig[e5.id];
                        if (o5) {
                          var n3 = p(o5).contents,
                            s4 = p(r22.join(t62, "nls.metadata.json")),
                            a3 = /* @__PURE__ */Object.create(null);
                          for (var u3 in s4) {
                            var i3 = s4[u3],
                              l3 = n3["".concat(e5.outDir, "/").concat(u3)];
                            if (l3) {
                              for (var d2 = [], h2 = 0; h2 < i3.keys.length; h2++) {
                                var g2 = i3.keys[h2],
                                  v2 = l3[f(g2) ? g2 : g2.key];
                                void 0 === v2 && (v2 = i3.messages[h2]), d2.push(v2);
                              }
                              a3[u3] = d2;
                            } else a3[u3] = i3.messages;
                          }
                          return a3;
                        }
                      })(e4, t52), !o4 || i2) return o4;
                      if (l2) try {
                        n2.writeFileSync(u2, JSON.stringify(o4), {
                          encoding: "utf8",
                          flag: "wx"
                        });
                      } catch (e5) {
                        if ("EEXIST" === e5.code) return o4;
                        throw e5;
                      }
                      return o4;
                    })(e3, t42);
                  } catch (e4) {
                    console.log("Load or create bundle failed ", e4);
                  }
                  if (!o3) {
                    if (c.languagePackSupport) return v(t42);
                    var s2 = (function (e4) {
                      for (var t52 = c.language; t52;) {
                        var o4 = r22.join(e4, "nls.bundle.".concat(t52, ".json"));
                        if (n2.existsSync(o4)) return o4;
                        var s3 = t52.lastIndexOf("-");
                        t52 = s3 > 0 ? t52.substring(0, s3) : void 0;
                      }
                      if (void 0 === t52 && (o4 = r22.join(e4, "nls.bundle.json"), n2.existsSync(o4))) return o4;
                    })(t42);
                    if (s2) try {
                      return p(s2);
                    } catch (e4) {
                      console.log("Loading in the box message bundle failed.", e4);
                    }
                    o3 = v(t42);
                  }
                  return o3;
                }
                function y(e3) {
                  if (!e3) return a.localize;
                  var t42 = r22.extname(e3);
                  if (t42 && (e3 = e3.substr(0, e3.length - t42.length)), c.messageFormat === a.MessageFormat.both || c.messageFormat === a.MessageFormat.bundle) {
                    var o3 = (function (e4) {
                      for (var t52, o4 = r22.dirname(e4); t52 = r22.join(o4, "nls.metadata.header.json"), !n2.existsSync(t52);) {
                        var s3 = r22.dirname(o4);
                        if (s3 === o4) {
                          t52 = void 0;
                          break;
                        }
                        o4 = s3;
                      }
                      return t52;
                    })(e3);
                    if (o3) {
                      var s2 = r22.dirname(o3),
                        u2 = i[s2];
                      if (void 0 === u2) try {
                        var l2 = JSON.parse(n2.readFileSync(o3, "utf8"));
                        try {
                          var d2 = m(l2, s2);
                          u2 = g(s2, d2 ? {
                            header: l2,
                            nlsBundle: d2
                          } : null);
                        } catch (e4) {
                          console.error("Failed to load nls bundle", e4), u2 = g(s2, null);
                        }
                      } catch (e4) {
                        console.error("Failed to read header file", e4), u2 = g(s2, null);
                      }
                      if (u2) {
                        var f2 = e3.substr(s2.length + 1).replace(/\\/g, "/"),
                          v2 = u2.nlsBundle[f2];
                        return void 0 === v2 ? (console.error("Messages for file ".concat(e3, " not found. See console for details.")), function () {
                          return "Messages not found.";
                        }) : h(v2);
                      }
                    }
                  }
                  if (c.messageFormat === a.MessageFormat.both || c.messageFormat === a.MessageFormat.file) try {
                    var y2 = p((function (e4) {
                      var t52;
                      if (c.cacheLanguageResolution && t52) ;else {
                        if (a.isPseudo || !c.language) t52 = ".nls.json";else for (var o4 = c.language; o4;) {
                          var r3 = ".nls." + o4 + ".json";
                          if (n2.existsSync(e4 + r3)) {
                            t52 = r3;
                            break;
                          }
                          var s3 = o4.lastIndexOf("-");
                          s3 > 0 ? o4 = o4.substring(0, s3) : (t52 = ".nls.json", o4 = null);
                        }
                        c.cacheLanguageResolution;
                      }
                      return e4 + t52;
                    })(e3));
                    return Array.isArray(y2) ? h(y2) : (0, a.isDefined)(y2.messages) && (0, a.isDefined)(y2.keys) ? h(y2.messages) : (console.error("String bundle '".concat(e3, "' uses an unsupported format.")), function () {
                      return "File bundle has unsupported format. See console for details";
                    });
                  } catch (e4) {
                    "ENOENT" !== e4.code && console.error("Failed to load single file bundle", e4);
                  }
                  return console.error("Failed to load message bundle for file ".concat(e3)), function () {
                    return "Failed to load message bundle. See console for details.";
                  };
                }
                function b(e3) {
                  return e3 && (f(e3.locale) && (c.locale = e3.locale.toLowerCase(), c.language = c.locale, i = /* @__PURE__ */Object.create(null)), void 0 !== e3.messageFormat && (c.messageFormat = e3.messageFormat), e3.bundleFormat === a.BundleFormat.standalone && true === c.languagePackSupport && (c.languagePackSupport = false)), (0, a.setPseudo)("pseudo" === c.locale), y;
                }
                !(function () {
                  if (c = {
                    locale: void 0,
                    language: void 0,
                    languagePackSupport: false,
                    cacheLanguageResolution: true,
                    messageFormat: a.MessageFormat.bundle
                  }, f(process.env.VSCODE_NLS_CONFIG)) try {
                    var e3 = JSON.parse(process.env.VSCODE_NLS_CONFIG),
                      t42 = void 0;
                    if (e3.availableLanguages) {
                      var o3 = e3.availableLanguages["*"];
                      f(o3) && (t42 = o3);
                    }
                    if (f(e3.locale) && (c.locale = e3.locale.toLowerCase()), void 0 === t42 ? c.language = c.locale : "en" !== t42 && (c.language = t42), /* @__PURE__ */(function (e4) {
                      return true === e4 || false === e4;
                    })(e3._languagePackSupport) && (c.languagePackSupport = e3._languagePackSupport), f(e3._cacheRoot) && (c.cacheRoot = e3._cacheRoot), f(e3._languagePackId) && (c.languagePackId = e3._languagePackId), f(e3._translationsConfigFile)) {
                      c.translationsConfigFile = e3._translationsConfigFile;
                      try {
                        c.translationsConfig = p(c.translationsConfigFile);
                      } catch (t52) {
                        if (e3._corruptedFile) {
                          var s2 = r22.dirname(e3._corruptedFile);
                          n2.exists(s2, function (t62) {
                            t62 && n2.writeFile(e3._corruptedFile, "corrupted", "utf8", function (e4) {
                              console.error(e4);
                            });
                          });
                        }
                      }
                    }
                  } catch (e4) {}
                  (0, a.setPseudo)("pseudo" === c.locale), i = /* @__PURE__ */Object.create(null);
                })(), t32.loadMessageBundle = y, t32.config = b, s.default.install(Object.freeze({
                  loadMessageBundle: y,
                  config: b
                }));
              },
              374: (e2, t32) => {
                function o2() {}
                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.default = function (e3) {
                  return o2;
                };
              },
              491: e2 => {
                "use strict";

                e2.exports = __require("assert");
              },
              361: e2 => {
                "use strict";

                e2.exports = __require("events");
              },
              147: e2 => {
                "use strict";

                e2.exports = __require("fs");
              },
              685: e2 => {
                "use strict";

                e2.exports = __require("http");
              },
              687: e2 => {
                "use strict";

                e2.exports = __require("https");
              },
              808: e2 => {
                "use strict";

                e2.exports = __require("net");
              },
              17: e2 => {
                "use strict";

                e2.exports = __require("path");
              },
              404: e2 => {
                "use strict";

                e2.exports = __require("tls");
              },
              310: e2 => {
                "use strict";

                e2.exports = __require("url");
              },
              796: e2 => {
                "use strict";

                e2.exports = __require("zlib");
              }