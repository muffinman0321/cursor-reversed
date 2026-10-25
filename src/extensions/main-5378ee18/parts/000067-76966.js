76966(e, t, r) {
      "use strict";

      var n = r(83269);
      function o(e, t) {
        for (var r in t) s(t, r) && (e[r] = t[r]);
      }
      function s(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      }
      e.exports = function (e) {
        n(e) || (e = {});
        for (var t = arguments.length, r = 1; r < t; r++) {
          var s = arguments[r];
          n(s) && o(e, s);
        }
        return e;
      };
    },
    66042(e) {
      "use strict";

      e.exports = function e(t, r) {
        if (t === r) return !0;
        if (t && r && "object" == typeof t && "object" == typeof r) {
          if (t.constructor !== r.constructor) return !1;
          var n, o, s;
          if (Array.isArray(t)) {
            if ((n = t.length) != r.length) return !1;
            for (o = n; 0 != o--;) if (!e(t[o], r[o])) return !1;
            return !0;
          }
          if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
          if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
          if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
          if ((n = (s = Object.keys(t)).length) !== Object.keys(r).length) return !1;
          for (o = n; 0 != o--;) if (!Object.prototype.hasOwnProperty.call(r, s[o])) return !1;
          for (o = n; 0 != o--;) {
            var i = s[o];
            if (!e(t[i], r[i])) return !1;
          }
          return !0;
        }
        return t != t && r != r;
      };
    },
    48498(module) {
      "use strict";

      const toBytes = e => [...e].map(e => e.charCodeAt(0)),
        xpiZipFilename = toBytes("META-INF/mozilla.rsa"),
        oxmlContentTypes = toBytes("[Content_Types].xml"),
        oxmlRels = toBytes("_rels/.rels");
      function readUInt64LE(e, t = 0) {
        let r = e[t],
          n = 1,
          o = 0;
        for (; ++o < 8;) n *= 256, r += e[t + o] * n;
        return r;
      }
      const fileType = e => {
        if (!(e instanceof Uint8Array || e instanceof ArrayBuffer || Buffer.isBuffer(e))) throw new TypeError(`Expected the \`input\` argument to be of type \`Uint8Array\` or \`Buffer\` or \`ArrayBuffer\`, got \`${typeof e}\``);
        const t = e instanceof Uint8Array ? e : new Uint8Array(e);
        if (!(t && t.length > 1)) return null;
        const r = (e, r) => {
            r = Object.assign({
              offset: 0
            }, r);
            for (let n = 0; n < e.length; n++) if (r.mask) {
              if (e[n] !== (r.mask[n] & t[n + r.offset])) return !1;
            } else if (e[n] !== t[n + r.offset]) return !1;
            return !0;
          },
          n = (e, t) => r(toBytes(e), t);
        if (r([255, 216, 255])) return {
          ext: "jpg",
          mime: "image/jpeg"
        };
        if (r([137, 80, 78, 71, 13, 10, 26, 10])) return {
          ext: "png",
          mime: "image/png"
        };
        if (r([71, 73, 70])) return {
          ext: "gif",
          mime: "image/gif"
        };
        if (r([87, 69, 66, 80], {
          offset: 8
        })) return {
          ext: "webp",
          mime: "image/webp"
        };
        if (r([70, 76, 73, 70])) return {
          ext: "flif",
          mime: "image/flif"
        };
        if ((r([73, 73, 42, 0]) || r([77, 77, 0, 42])) && r([67, 82], {
          offset: 8
        })) return {
          ext: "cr2",
          mime: "image/x-canon-cr2"
        };
        if (r([73, 73, 42, 0]) || r([77, 77, 0, 42])) return {
          ext: "tif",
          mime: "image/tiff"
        };
        if (r([66, 77])) return {
          ext: "bmp",
          mime: "image/bmp"
        };
        if (r([73, 73, 188])) return {
          ext: "jxr",
          mime: "image/vnd.ms-photo"
        };
        if (r([56, 66, 80, 83])) return {
          ext: "psd",
          mime: "image/vnd.adobe.photoshop"
        };
        if (r([80, 75, 3, 4])) {
          if (r([109, 105, 109, 101, 116, 121, 112, 101, 97, 112, 112, 108, 105, 99, 97, 116, 105, 111, 110, 47, 101, 112, 117, 98, 43, 122, 105, 112], {
            offset: 30
          })) return {
            ext: "epub",
            mime: "application/epub+zip"
          };
          if (r(xpiZipFilename, {
            offset: 30
          })) return {
            ext: "xpi",
            mime: "application/x-xpinstall"
          };
          if (n("mimetypeapplication/vnd.oasis.opendocument.text", {
            offset: 30
          })) return {
            ext: "odt",
            mime: "application/vnd.oasis.opendocument.text"
          };
          if (n("mimetypeapplication/vnd.oasis.opendocument.spreadsheet", {
            offset: 30
          })) return {
            ext: "ods",
            mime: "application/vnd.oasis.opendocument.spreadsheet"
          };
          if (n("mimetypeapplication/vnd.oasis.opendocument.presentation", {
            offset: 30
          })) return {
            ext: "odp",
            mime: "application/vnd.oasis.opendocument.presentation"
          };
          const e = (e, t = 0) => e.findIndex((e, r, n) => r >= t && 80 === n[r] && 75 === n[r + 1] && 3 === n[r + 2] && 4 === n[r + 3]);
          let o = 0,
            s = !1,
            i = null;
          do {
            const a = o + 30;
            if (s || (s = r(oxmlContentTypes, {
              offset: a
            }) || r(oxmlRels, {
              offset: a
            })), i || (n("word/", {
              offset: a
            }) ? i = {
              ext: "docx",
              mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            } : n("ppt/", {
              offset: a
            }) ? i = {
              ext: "pptx",
              mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
            } : n("xl/", {
              offset: a
            }) && (i = {
              ext: "xlsx",
              mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            })), s && i) return i;
            o = e(t, a);
          } while (o >= 0);
          if (i) return i;
        }
        if (r([80, 75]) && (3 === t[2] || 5 === t[2] || 7 === t[2]) && (4 === t[3] || 6 === t[3] || 8 === t[3])) return {
          ext: "zip",
          mime: "application/zip"
        };
        if (r([117, 115, 116, 97, 114], {
          offset: 257
        })) return {
          ext: "tar",
          mime: "application/x-tar"
        };
        if (r([82, 97, 114, 33, 26, 7]) && (0 === t[6] || 1 === t[6])) return {
          ext: "rar",
          mime: "application/x-rar-compressed"
        };
        if (r([31, 139, 8])) return {
          ext: "gz",
          mime: "application/gzip"
        };
        if (r([66, 90, 104])) return {
          ext: "bz2",
          mime: "application/x-bzip2"
        };
        if (r([55, 122, 188, 175, 39, 28])) return {
          ext: "7z",
          mime: "application/x-7z-compressed"
        };
        if (r([120, 1])) return {
          ext: "dmg",
          mime: "application/x-apple-diskimage"
        };
        if (r([51, 103, 112, 53]) || r([0, 0, 0]) && r([102, 116, 121, 112], {
          offset: 4
        }) && (r([109, 112, 52, 49], {
          offset: 8
        }) || r([109, 112, 52, 50], {
          offset: 8
        }) || r([105, 115, 111, 109], {
          offset: 8
        }) || r([105, 115, 111, 50], {
          offset: 8
        }) || r([109, 109, 112, 52], {
          offset: 8
        }) || r([77, 52, 86], {
          offset: 8
        }) || r([100, 97, 115, 104], {
          offset: 8
        }))) return {
          ext: "mp4",
          mime: "video/mp4"
        };
        if (r([77, 84, 104, 100])) return {
          ext: "mid",
          mime: "audio/midi"
        };
        if (r([26, 69, 223, 163])) {
          const e = t.subarray(4, 4100),
            r = e.findIndex((e, t, r) => 66 === r[t] && 130 === r[t + 1]);
          if (-1 !== r) {
            const t = r + 3,
              n = r => [...r].every((r, n) => e[t + n] === r.charCodeAt(0));
            if (n("matroska")) return {
              ext: "mkv",
              mime: "video/x-matroska"
            };
            if (n("webm")) return {
              ext: "webm",
              mime: "video/webm"
            };
          }
        }
        if (r([0, 0, 0, 20, 102, 116, 121, 112, 113, 116, 32, 32]) || r([102, 114, 101, 101], {
          offset: 4
        }) || r([102, 116, 121, 112, 113, 116, 32, 32], {
          offset: 4
        }) || r([109, 100, 97, 116], {
          offset: 4
        }) || r([109, 111, 111, 118], {
          offset: 4
        }) || r([119, 105, 100, 101], {
          offset: 4
        })) return {
          ext: "mov",
          mime: "video/quicktime"
        };
        if (r([82, 73, 70, 70])) {
          if (r([65, 86, 73], {
            offset: 8
          })) return {
            ext: "avi",
            mime: "video/vnd.avi"
          };
          if (r([87, 65, 86, 69], {
            offset: 8
          })) return {
            ext: "wav",
            mime: "audio/vnd.wave"
          };
          if (r([81, 76, 67, 77], {
            offset: 8
          })) return {
            ext: "qcp",
            mime: "audio/qcelp"
          };
        }
        if (r([48, 38, 178, 117, 142, 102, 207, 17, 166, 217])) {
          let e = 30;
          do {
            const n = readUInt64LE(t, e + 16);
            if (r([145, 7, 220, 183, 183, 169, 207, 17, 142, 230, 0, 192, 12, 32, 83, 101], {
              offset: e
            })) {
              if (r([64, 158, 105, 248, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43], {
                offset: e + 24
              })) return {
                ext: "wma",
                mime: "audio/x-ms-wma"
              };
              if (r([192, 239, 25, 188, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43], {
                offset: e + 24
              })) return {
                ext: "wmv",
                mime: "video/x-ms-asf"
              };
              break;
            }
            e += n;
          } while (e + 24 <= t.length);
          return {
            ext: "asf",
            mime: "application/vnd.ms-asf"
          };
        }
        if (r([0, 0, 1, 186]) || r([0, 0, 1, 179])) return {
          ext: "mpg",
          mime: "video/mpeg"
        };
        if (r([102, 116, 121, 112, 51, 103], {
          offset: 4
        })) return {
          ext: "3gp",
          mime: "video/3gpp"
        };
        for (let e = 0; e < 2 && e < t.length - 16; e++) {
          if (r([73, 68, 51], {
            offset: e
          }) || r([255, 226], {
            offset: e,
            mask: [255, 226]
          })) return {
            ext: "mp3",
            mime: "audio/mpeg"
          };
          if (r([255, 228], {
            offset: e,
            mask: [255, 228]
          })) return {
            ext: "mp2",
            mime: "audio/mpeg"
          };
          if (r([255, 248], {
            offset: e,
            mask: [255, 252]
          })) return {
            ext: "mp2",
            mime: "audio/mpeg"
          };
          if (r([255, 240], {
            offset: e,
            mask: [255, 252]
          })) return {
            ext: "mp4",
            mime: "audio/mpeg"
          };
        }
        if (r([102, 116, 121, 112, 77, 52, 65], {
          offset: 4
        })) return {
          ext: "m4a",
          mime: "audio/mp4"
        };
        if (r([79, 112, 117, 115, 72, 101, 97, 100], {
          offset: 28
        })) return {
          ext: "opus",
          mime: "audio/opus"
        };
        if (r([79, 103, 103, 83])) return r([128, 116, 104, 101, 111, 114, 97], {
          offset: 28
        }) ? {
          ext: "ogv",
          mime: "video/ogg"
        } : r([1, 118, 105, 100, 101, 111, 0], {
          offset: 28
        }) ? {
          ext: "ogm",
          mime: "video/ogg"
        } : r([127, 70, 76, 65, 67], {
          offset: 28
        }) ? {
          ext: "oga",
          mime: "audio/ogg"
        } : r([83, 112, 101, 101, 120, 32, 32], {
          offset: 28
        }) ? {
          ext: "spx",
          mime: "audio/ogg"
        } : r([1, 118, 111, 114, 98, 105, 115], {
          offset: 28
        }) ? {
          ext: "ogg",
          mime: "audio/ogg"
        } : {
          ext: "ogx",
          mime: "application/ogg"
        };
        if (r([102, 76, 97, 67])) return {
          ext: "flac",
          mime: "audio/x-flac"
        };
        if (r([77, 65, 67, 32])) return {
          ext: "ape",
          mime: "audio/ape"
        };
        if (r([119, 118, 112, 107])) return {
          ext: "wv",
          mime: "audio/wavpack"
        };
        if (r([35, 33, 65, 77, 82, 10])) return {
          ext: "amr",
          mime: "audio/amr"
        };
        if (r([37, 80, 68, 70])) return {
          ext: "pdf",
          mime: "application/pdf"
        };
        if (r([77, 90])) return {
          ext: "exe",
          mime: "application/x-msdownload"
        };
        if ((67 === t[0] || 70 === t[0]) && r([87, 83], {
          offset: 1
        })) return {
          ext: "swf",
          mime: "application/x-shockwave-flash"
        };
        if (r([123, 92, 114, 116, 102])) return {
          ext: "rtf",
          mime: "application/rtf"
        };
        if (r([0, 97, 115, 109])) return {
          ext: "wasm",
          mime: "application/wasm"
        };
        if (r([119, 79, 70, 70]) && (r([0, 1, 0, 0], {
          offset: 4
        }) || r([79, 84, 84, 79], {
          offset: 4
        }))) return {
          ext: "woff",
          mime: "font/woff"
        };
        if (r([119, 79, 70, 50]) && (r([0, 1, 0, 0], {
          offset: 4
        }) || r([79, 84, 84, 79], {
          offset: 4
        }))) return {
          ext: "woff2",
          mime: "font/woff2"
        };
        if (r([76, 80], {
          offset: 34
        }) && (r([0, 0, 1], {
          offset: 8
        }) || r([1, 0, 2], {
          offset: 8
        }) || r([2, 0, 2], {
          offset: 8
        }))) return {
          ext: "eot",
          mime: "application/vnd.ms-fontobject"
        };
        if (r([0, 1, 0, 0, 0])) return {
          ext: "ttf",
          mime: "font/ttf"
        };
        if (r([79, 84, 84, 79, 0])) return {
          ext: "otf",
          mime: "font/otf"
        };
        if (r([0, 0, 1, 0])) return {
          ext: "ico",
          mime: "image/x-icon"
        };
        if (r([0, 0, 2, 0])) return {
          ext: "cur",
          mime: "image/x-icon"
        };
        if (r([70, 76, 86, 1])) return {
          ext: "flv",
          mime: "video/x-flv"
        };
        if (r([37, 33])) return {
          ext: "ps",
          mime: "application/postscript"
        };
        if (r([253, 55, 122, 88, 90, 0])) return {
          ext: "xz",
          mime: "application/x-xz"
        };
        if (r([83, 81, 76, 105])) return {
          ext: "sqlite",
          mime: "application/x-sqlite3"
        };
        if (r([78, 69, 83, 26])) return {
          ext: "nes",
          mime: "application/x-nintendo-nes-rom"
        };
        if (r([67, 114, 50, 52])) return {
          ext: "crx",
          mime: "application/x-google-chrome-extension"
        };
        if (r([77, 83, 67, 70]) || r([73, 83, 99, 40])) return {
          ext: "cab",
          mime: "application/vnd.ms-cab-compressed"
        };
        if (r([33, 60, 97, 114, 99, 104, 62, 10, 100, 101, 98, 105, 97, 110, 45, 98, 105, 110, 97, 114, 121])) return {
          ext: "deb",
          mime: "application/x-deb"
        };
        if (r([33, 60, 97, 114, 99, 104, 62])) return {
          ext: "ar",
          mime: "application/x-unix-archive"
        };
        if (r([237, 171, 238, 219])) return {
          ext: "rpm",
          mime: "application/x-rpm"
        };
        if (r([31, 160]) || r([31, 157])) return {
          ext: "Z",
          mime: "application/x-compress"
        };
        if (r([76, 90, 73, 80])) return {
          ext: "lz",
          mime: "application/x-lzip"
        };
        if (r([208, 207, 17, 224, 161, 177, 26, 225])) return {
          ext: "msi",
          mime: "application/x-msi"
        };
        if (r([6, 14, 43, 52, 2, 5, 1, 1, 13, 1, 2, 1, 1, 2])) return {
          ext: "mxf",
          mime: "application/mxf"
        };
        if (r([71], {
          offset: 4
        }) && (r([71], {
          offset: 192
        }) || r([71], {
          offset: 196
        }))) return {
          ext: "mts",
          mime: "video/mp2t"
        };
        if (r([66, 76, 69, 78, 68, 69, 82])) return {
          ext: "blend",
          mime: "application/x-blender"
        };
        if (r([66, 80, 71, 251])) return {
          ext: "bpg",
          mime: "image/bpg"
        };
        if (r([0, 0, 0, 12, 106, 80, 32, 32, 13, 10, 135, 10])) {
          if (r([106, 112, 50, 32], {
            offset: 20
          })) return {
            ext: "jp2",
            mime: "image/jp2"
          };
          if (r([106, 112, 120, 32], {
            offset: 20
          })) return {
            ext: "jpx",
            mime: "image/jpx"
          };
          if (r([106, 112, 109, 32], {
            offset: 20
          })) return {
            ext: "jpm",
            mime: "image/jpm"
          };
          if (r([109, 106, 112, 50], {
            offset: 20
          })) return {
            ext: "mj2",
            mime: "image/mj2"
          };
        }
        if (r([70, 79, 82, 77])) return {
          ext: "aif",
          mime: "audio/aiff"
        };
        if (n("<?xml ")) return {
          ext: "xml",
          mime: "application/xml"
        };
        if (r([66, 79, 79, 75, 77, 79, 66, 73], {
          offset: 60
        })) return {
          ext: "mobi",
          mime: "application/x-mobipocket-ebook"
        };
        if (r([102, 116, 121, 112], {
          offset: 4
        })) {
          if (r([109, 105, 102, 49], {
            offset: 8
          })) return {
            ext: "heic",
            mime: "image/heif"
          };
          if (r([109, 115, 102, 49], {
            offset: 8
          })) return {
            ext: "heic",
            mime: "image/heif-sequence"
          };
          if (r([104, 101, 105, 99], {
            offset: 8
          }) || r([104, 101, 105, 120], {
            offset: 8
          })) return {
            ext: "heic",
            mime: "image/heic"
          };
          if (r([104, 101, 118, 99], {
            offset: 8
          }) || r([104, 101, 118, 120], {
            offset: 8
          })) return {
            ext: "heic",
            mime: "image/heic-sequence"
          };
        }
        return r([171, 75, 84, 88, 32, 49, 49, 187, 13, 10, 26, 10]) ? {
          ext: "ktx",
          mime: "image/ktx"
        } : r([68, 73, 67, 77], {
          offset: 128
        }) ? {
          ext: "dcm",
          mime: "application/dicom"
        } : r([77, 80, 43]) || r([77, 80, 67, 75]) ? {
          ext: "mpc",
          mime: "audio/x-musepack"
        } : r([66, 69, 71, 73, 78, 58]) ? {
          ext: "ics",
          mime: "text/calendar"
        } : r([103, 108, 84, 70, 2, 0, 0, 0]) ? {
          ext: "glb",
          mime: "model/gltf-binary"
        } : r([212, 195, 178, 161]) || r([161, 178, 195, 212]) ? {
          ext: "pcap",
          mime: "application/vnd.tcpdump.pcap"
        } : null;
      };
      module.exports = fileType, module.exports.default = fileType, Object.defineProperty(fileType, "minimumBytes", {
        value: 4100
      }), module.exports.stream = readableStream => new Promise((resolve, reject) => {
        const stream = eval("require")("stream");
        readableStream.once("readable", () => {
          const e = new stream.PassThrough(),
            t = readableStream.read(module.exports.minimumBytes) || readableStream.read();
          try {
            e.fileType = fileType(t);
          } catch (e) {
            reject(e);
          }
          readableStream.unshift(t), stream.pipeline ? resolve(stream.pipeline(readableStream, e, () => {})) : resolve(readableStream.pipe(e));
        });
      });
    },
    70890(e, t, r) {
      "use strict";

      const n = r(79896),
        o = r(44836),
        s = r(62594),
        i = r(64211),
        a = r(49723),
        l = r(81129),
        c = r(71096),
        u = r(34333),
        d = r(49727);
      function p(e, t) {
        if ("" === e) return {
          data: {},
          content: e,
          excerpt: "",
          orig: e
        };
        let r = c(e);
        const n = p.cache[r.content];
        if (!t) {
          if (n) return r = Object.assign({}, n), r.orig = n.orig, r;
          p.cache[r.content] = r;
        }
        return function (e, t) {
          const r = s(t),
            n = r.delimiters[0],
            i = "\n" + r.delimiters[1];
          let l = e.content;
          r.language && (e.language = r.language);
          const c = n.length;
          if (!d.startsWith(l, n, c)) return a(e, r), e;
          if (l.charAt(c) === n.slice(-1)) return e;
          l = l.slice(c);
          const h = l.length,
            m = p.language(l, r);
          m.name && (e.language = m.name, l = l.slice(m.raw.length));
          let f = l.indexOf(i);
          -1 === f && (f = h);
          e.matter = l.slice(0, f);
          const g = e.matter.replace(/^\s*#[^\n]+/gm, "").trim();
          "" === g ? (e.isEmpty = !0, e.empty = e.content, e.data = {}) : e.data = u(e.language, e.matter, r);
          f === h ? e.content = "" : (e.content = l.slice(f + i.length), "\r" === e.content[0] && (e.content = e.content.slice(1)), "\n" === e.content[0] && (e.content = e.content.slice(1)));
          a(e, r), (!0 === r.sections || "function" == typeof r.section) && o(e, r.section);
          return e;
        }(r, t);
      }
      p.engines = l, p.stringify = function (e, t, r) {
        return "string" == typeof e && (e = p(e, r)), i(e, t, r);
      }, p.read = function (e, t) {
        const r = p(n.readFileSync(e, "utf8"), t);
        return r.path = e, r;
      }, p.test = function (e, t) {
        return d.startsWith(e, s(t).delimiters[0]);
      }, p.language = function (e, t) {
        const r = s(t).delimiters[0];
        p.test(e) && (e = e.slice(r.length));
        const n = e.slice(0, e.search(/\r?\n/));
        return {
          raw: n,
          name: n ? n.trim() : ""
        };
      }, p.cache = {}, p.clearCache = function () {
        p.cache = {};
      }, e.exports = p;
    },
    62594(e, t, r) {
      "use strict";

      const n = r(81129),
        o = r(49727);
      e.exports = function (e) {
        const t = Object.assign({}, e);
        return t.delimiters = o.arrayify(t.delims || t.delimiters || "---"), 1 === t.delimiters.length && t.delimiters.push(t.delimiters[0]), t.language = (t.language || t.lang || "yaml").toLowerCase(), t.engines = Object.assign({}, n, t.parsers, t.engines), t;
      };
    },
    3482(e) {
      "use strict";

      e.exports = function (e, t) {
        let r = t.engines[e] || t.engines[function (e) {
          switch (e.toLowerCase()) {
            case "js":
            case "javascript":
              return "javascript";
            case "coffee":
            case "coffeescript":
            case "cson":
              return "coffee";
            case "yaml":
            case "yml":
              return "yaml";
            default:
              return e;
          }
        }(e)];
        if (void 0 === r) throw new Error('gray-matter engine "' + e + '" is not registered');
        return "function" == typeof r && (r = {
          parse: r
        }), r;
      };
    },
    81129(module, exports, __webpack_require__) {
      "use strict";

      const yaml = __webpack_require__(45526),
        engines = exports = module.exports;
      engines.yaml = {
        parse: yaml.safeLoad.bind(yaml),
        stringify: yaml.safeDump.bind(yaml)
      }, engines.json = {
        parse: JSON.parse.bind(JSON),
        stringify: function (e, t) {
          const r = Object.assign({
            replacer: null,
            space: 2
          }, t);
          return JSON.stringify(e, r.replacer, r.space);
        }
      }, engines.javascript = {
        parse: function parse(str, options, wrap) {
          try {
            return !1 !== wrap && (str = "(function() {\nreturn " + str.trim() + ";\n}());"), eval(str) || {};
          } catch (e) {
            if (!1 !== wrap && /(unexpected|identifier)/i.test(e.message)) return parse(str, options, !1);
            throw new SyntaxError(e);
          }
        },
        stringify: function () {
          throw new Error("stringifying JavaScript is not supported");
        }
      };
    },
    49723(e, t, r) {
      "use strict";

      const n = r(62594);
      e.exports = function (e, t) {
        const r = n(t);
        if (null == e.data && (e.data = {}), "function" == typeof r.excerpt) return r.excerpt(e, r);
        const o = e.data.excerpt_separator || r.excerpt_separator;
        if (null == o && (!1 === r.excerpt || null == r.excerpt)) return e;
        const s = "string" == typeof r.excerpt ? r.excerpt : o || r.delimiters[0],
          i = e.content.indexOf(s);
        return -1 !== i && (e.excerpt = e.content.slice(0, i)), e;
      };
    },
    34333(e, t, r) {
      "use strict";

      const n = r(3482),
        o = r(62594);
      e.exports = function (e, t, r) {
        const s = o(r),
          i = n(e, s);
        if ("function" != typeof i.parse) throw new TypeError('expected "' + e + '.parse" to be a function');
        return i.parse(t, s);
      };
    },
    64211(e, t, r) {
      "use strict";

      const n = r(58334),
        o = r(3482),
        s = r(62594);
      function i(e) {
        return "\n" !== e.slice(-1) ? e + "\n" : e;
      }
      e.exports = function (e, t, r) {
        if (null == t && null == r) switch (n(e)) {
          case "object":
            t = e.data, r = {};
            break;
          case "string":
            return e;
          default:
            throw new TypeError("expected file to be a string or object");
        }
        const a = e.content,
          l = s(r);
        if (null == t) {
          if (!l.data) return e;
          t = l.data;
        }
        const c = e.language || l.language,
          u = o(c, l);
        if ("function" != typeof u.stringify) throw new TypeError('expected "' + c + '.stringify" to be a function');
        t = Object.assign({}, e.data, t);
        const d = l.delimiters[0],
          p = l.delimiters[1],
          h = u.stringify(t, r).trim();
        let m = "";
        return "{}" !== h && (m = i(d) + i(h) + i(p)), "string" == typeof e.excerpt && "" !== e.excerpt && -1 === a.indexOf(e.excerpt.trim()) && (m += i(e.excerpt) + i(p)), m + i(a);
      };
    },
    71096(e, t, r) {
      "use strict";

      const n = r(58334),
        o = r(64211),
        s = r(49727);
      e.exports = function (e) {
        return "object" !== n(e) && (e = {
          content: e
        }), "object" !== n(e.data) && (e.data = {}), e.contents && null == e.content && (e.content = e.contents), s.define(e, "orig", s.toBuffer(e.content)), s.define(e, "language", e.language || ""), s.define(e, "matter", e.matter || ""), s.define(e, "stringify", (function (t, r) {
          return r && r.language && (e.language = r.language), o(e, t, r);
        })), e.content = s.toString(e.content), e.isEmpty = !1, e.excerpt = "", e;
      };
    },
    49727(e, t, r) {
      "use strict";

      const n = r(75940),
        o = r(58334);
      t.define = function (e, t, r) {
        Reflect.defineProperty(e, t, {
          enumerable: !1,
          configurable: !0,
          writable: !0,
          value: r
        });
      }, t.isBuffer = function (e) {
        return "buffer" === o(e);
      }, t.isObject = function (e) {
        return "object" === o(e);
      }, t.toBuffer = function (e) {
        return "string" == typeof e ? Buffer.from(e) : e;
      }, t.toString = function (e) {
        if (t.isBuffer(e)) return n(String(e));
        if ("string" != typeof e) throw new TypeError("expected input to be a string or buffer");
        return n(e);
      }, t.arrayify = function (e) {
        return e ? Array.isArray(e) ? e : [e] : [];
      }, t.startsWith = function (e, t, r) {
        return "number" != typeof r && (r = t.length), e.slice(0, r) === t;
      };
    }