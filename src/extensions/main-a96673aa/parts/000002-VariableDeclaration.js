var Ys = he((exports, module) => {
  "use strict";

  var Token = Vs(),
    strtok3 = ir(),
    {
      stringToBytes,
      tarHeaderChecksumMatches,
      uint32SyncSafeToken
    } = zs(),
    supported = Qs(),
    minimumBytes = 4100;
  async function fromStream(n) {
    let e = await strtok3.fromStream(n);
    try {
      return await fromTokenizer(e);
    } finally {
      await e.close();
    }
  }
  async function fromBuffer(n) {
    if (!(n instanceof Uint8Array || n instanceof ArrayBuffer || Buffer.isBuffer(n))) throw new TypeError(`Expected the \`input\` argument to be of type \`Uint8Array\` or \`Buffer\` or \`ArrayBuffer\`, got \`${typeof n}\``);
    let e = n instanceof Buffer ? n : Buffer.from(n);
    if (!(e && e.length > 1)) return;
    let t = strtok3.fromBuffer(e);
    return fromTokenizer(t);
  }
  function _check(n, e, t) {
    t = {
      offset: 0,
      ...t
    };
    for (let [i, r] of e.entries()) if (t.mask) {
      if (r !== (t.mask[i] & n[i + t.offset])) return !1;
    } else if (r !== n[i + t.offset]) return !1;
    return !0;
  }
  async function fromTokenizer(n) {
    try {
      return _fromTokenizer(n);
    } catch (e) {
      if (!(e instanceof strtok3.EndOfStreamError)) throw e;
    }
  }
  async function _fromTokenizer(n) {
    let e = Buffer.alloc(minimumBytes),
      t = 12,
      i = (o, s) => _check(e, o, s),
      r = (o, s) => i(stringToBytes(o), s);
    if (n.fileInfo.size || (n.fileInfo.size = Number.MAX_SAFE_INTEGER), await n.peekBuffer(e, {
      length: t,
      mayBeLess: !0
    }), i([66, 77])) return {
      ext: "bmp",
      mime: "image/bmp"
    };
    if (i([11, 119])) return {
      ext: "ac3",
      mime: "audio/vnd.dolby.dd-raw"
    };
    if (i([120, 1])) return {
      ext: "dmg",
      mime: "application/x-apple-diskimage"
    };
    if (i([77, 90])) return {
      ext: "exe",
      mime: "application/x-msdownload"
    };
    if (i([37, 33])) return await n.peekBuffer(e, {
      length: 24,
      mayBeLess: !0
    }), r("PS-Adobe-", {
      offset: 2
    }) && r(" EPSF-", {
      offset: 14
    }) ? {
      ext: "eps",
      mime: "application/eps"
    } : {
      ext: "ps",
      mime: "application/postscript"
    };
    if (i([31, 160]) || i([31, 157])) return {
      ext: "Z",
      mime: "application/x-compress"
    };
    if (i([255, 216, 255])) return {
      ext: "jpg",
      mime: "image/jpeg"
    };
    if (i([73, 73, 188])) return {
      ext: "jxr",
      mime: "image/vnd.ms-photo"
    };
    if (i([31, 139, 8])) return {
      ext: "gz",
      mime: "application/gzip"
    };
    if (i([66, 90, 104])) return {
      ext: "bz2",
      mime: "application/x-bzip2"
    };
    if (r("ID3")) {
      await n.ignore(6);
      let o = await n.readToken(uint32SyncSafeToken);
      return n.position + o > n.fileInfo.size ? {
        ext: "mp3",
        mime: "audio/mpeg"
      } : (await n.ignore(o), fromTokenizer(n));
    }
    if (r("MP+")) return {
      ext: "mpc",
      mime: "audio/x-musepack"
    };
    if ((e[0] === 67 || e[0] === 70) && i([87, 83], {
      offset: 1
    })) return {
      ext: "swf",
      mime: "application/x-shockwave-flash"
    };
    if (i([71, 73, 70])) return {
      ext: "gif",
      mime: "image/gif"
    };
    if (r("FLIF")) return {
      ext: "flif",
      mime: "image/flif"
    };
    if (r("8BPS")) return {
      ext: "psd",
      mime: "image/vnd.adobe.photoshop"
    };
    if (r("WEBP", {
      offset: 8
    })) return {
      ext: "webp",
      mime: "image/webp"
    };
    if (r("MPCK")) return {
      ext: "mpc",
      mime: "audio/x-musepack"
    };
    if (r("FORM")) return {
      ext: "aif",
      mime: "audio/aiff"
    };
    if (r("icns", {
      offset: 0
    })) return {
      ext: "icns",
      mime: "image/icns"
    };
    if (i([80, 75, 3, 4])) {
      try {
        for (; n.position + 30 < n.fileInfo.size;) {
          await n.readBuffer(e, {
            length: 30
          });
          let o = {
            compressedSize: e.readUInt32LE(18),
            uncompressedSize: e.readUInt32LE(22),
            filenameLength: e.readUInt16LE(26),
            extraFieldLength: e.readUInt16LE(28)
          };
          if (o.filename = await n.readToken(new Token.StringType(o.filenameLength, "utf-8")), await n.ignore(o.extraFieldLength), o.filename === "META-INF/mozilla.rsa") return {
            ext: "xpi",
            mime: "application/x-xpinstall"
          };
          if (o.filename.endsWith(".rels") || o.filename.endsWith(".xml")) switch (o.filename.split("/")[0]) {
            case "_rels":
              break;
            case "word":
              return {
                ext: "docx",
                mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              };
            case "ppt":
              return {
                ext: "pptx",
                mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
              };
            case "xl":
              return {
                ext: "xlsx",
                mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              };
            default:
              break;
          }
          if (o.filename.startsWith("xl/")) return {
            ext: "xlsx",
            mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          };
          if (o.filename.startsWith("3D/") && o.filename.endsWith(".model")) return {
            ext: "3mf",
            mime: "model/3mf"
          };
          if (o.filename === "mimetype" && o.compressedSize === o.uncompressedSize) switch (await n.readToken(new Token.StringType(o.compressedSize, "utf-8"))) {
            case "application/epub+zip":
              return {
                ext: "epub",
                mime: "application/epub+zip"
              };
            case "application/vnd.oasis.opendocument.text":
              return {
                ext: "odt",
                mime: "application/vnd.oasis.opendocument.text"
              };
            case "application/vnd.oasis.opendocument.spreadsheet":
              return {
                ext: "ods",
                mime: "application/vnd.oasis.opendocument.spreadsheet"
              };
            case "application/vnd.oasis.opendocument.presentation":
              return {
                ext: "odp",
                mime: "application/vnd.oasis.opendocument.presentation"
              };
            default:
          }
          if (o.compressedSize === 0) {
            let s = -1;
            for (; s < 0 && n.position < n.fileInfo.size;) await n.peekBuffer(e, {
              mayBeLess: !0
            }), s = e.indexOf("504B0304", 0, "hex"), await n.ignore(s >= 0 ? s : e.length);
          } else await n.ignore(o.compressedSize);
        }
      } catch (o) {
        if (!(o instanceof strtok3.EndOfStreamError)) throw o;
      }
      return {
        ext: "zip",
        mime: "application/zip"
      };
    }
    if (r("OggS")) {
      await n.ignore(28);
      let o = Buffer.alloc(8);
      return await n.readBuffer(o), _check(o, [79, 112, 117, 115, 72, 101, 97, 100]) ? {
        ext: "opus",
        mime: "audio/opus"
      } : _check(o, [128, 116, 104, 101, 111, 114, 97]) ? {
        ext: "ogv",
        mime: "video/ogg"
      } : _check(o, [1, 118, 105, 100, 101, 111, 0]) ? {
        ext: "ogm",
        mime: "video/ogg"
      } : _check(o, [127, 70, 76, 65, 67]) ? {
        ext: "oga",
        mime: "audio/ogg"
      } : _check(o, [83, 112, 101, 101, 120, 32, 32]) ? {
        ext: "spx",
        mime: "audio/ogg"
      } : _check(o, [1, 118, 111, 114, 98, 105, 115]) ? {
        ext: "ogg",
        mime: "audio/ogg"
      } : {
        ext: "ogx",
        mime: "application/ogg"
      };
    }
    if (i([80, 75]) && (e[2] === 3 || e[2] === 5 || e[2] === 7) && (e[3] === 4 || e[3] === 6 || e[3] === 8)) return {
      ext: "zip",
      mime: "application/zip"
    };
    if (r("ftyp", {
      offset: 4
    }) && (e[8] & 96) !== 0) {
      let o = e.toString("binary", 8, 12).replace("\0", " ").trim();
      switch (o) {
        case "avif":
          return {
            ext: "avif",
            mime: "image/avif"
          };
        case "mif1":
          return {
            ext: "heic",
            mime: "image/heif"
          };
        case "msf1":
          return {
            ext: "heic",
            mime: "image/heif-sequence"
          };
        case "heic":
        case "heix":
          return {
            ext: "heic",
            mime: "image/heic"
          };
        case "hevc":
        case "hevx":
          return {
            ext: "heic",
            mime: "image/heic-sequence"
          };
        case "qt":
          return {
            ext: "mov",
            mime: "video/quicktime"
          };
        case "M4V":
        case "M4VH":
        case "M4VP":
          return {
            ext: "m4v",
            mime: "video/x-m4v"
          };
        case "M4P":
          return {
            ext: "m4p",
            mime: "video/mp4"
          };
        case "M4B":
          return {
            ext: "m4b",
            mime: "audio/mp4"
          };
        case "M4A":
          return {
            ext: "m4a",
            mime: "audio/x-m4a"
          };
        case "F4V":
          return {
            ext: "f4v",
            mime: "video/mp4"
          };
        case "F4P":
          return {
            ext: "f4p",
            mime: "video/mp4"
          };
        case "F4A":
          return {
            ext: "f4a",
            mime: "audio/mp4"
          };
        case "F4B":
          return {
            ext: "f4b",
            mime: "audio/mp4"
          };
        case "crx":
          return {
            ext: "cr3",
            mime: "image/x-canon-cr3"
          };
        default:
          return o.startsWith("3g") ? o.startsWith("3g2") ? {
            ext: "3g2",
            mime: "video/3gpp2"
          } : {
            ext: "3gp",
            mime: "video/3gpp"
          } : {
            ext: "mp4",
            mime: "video/mp4"
          };
      }
    }
    if (r("MThd")) return {
      ext: "mid",
      mime: "audio/midi"
    };
    if (r("wOFF") && (i([0, 1, 0, 0], {
      offset: 4
    }) || r("OTTO", {
      offset: 4
    }))) return {
      ext: "woff",
      mime: "font/woff"
    };
    if (r("wOF2") && (i([0, 1, 0, 0], {
      offset: 4
    }) || r("OTTO", {
      offset: 4
    }))) return {
      ext: "woff2",
      mime: "font/woff2"
    };
    if (i([212, 195, 178, 161]) || i([161, 178, 195, 212])) return {
      ext: "pcap",
      mime: "application/vnd.tcpdump.pcap"
    };
    if (r("DSD ")) return {
      ext: "dsf",
      mime: "audio/x-dsf"
    };
    if (r("LZIP")) return {
      ext: "lz",
      mime: "application/x-lzip"
    };
    if (r("fLaC")) return {
      ext: "flac",
      mime: "audio/x-flac"
    };
    if (i([66, 80, 71, 251])) return {
      ext: "bpg",
      mime: "image/bpg"
    };
    if (r("wvpk")) return {
      ext: "wv",
      mime: "audio/wavpack"
    };
    if (r("%PDF")) {
      await n.ignore(1350);
      let o = 10 * 1024 * 1024,
        s = Buffer.alloc(Math.min(o, n.fileInfo.size));
      return await n.readBuffer(s, {
        mayBeLess: !0
      }), s.includes(Buffer.from("AIPrivateData")) ? {
        ext: "ai",
        mime: "application/postscript"
      } : {
        ext: "pdf",
        mime: "application/pdf"
      };
    }
    if (i([0, 97, 115, 109])) return {
      ext: "wasm",
      mime: "application/wasm"
    };
    if (i([73, 73, 42, 0])) return r("CR", {
      offset: 8
    }) ? {
      ext: "cr2",
      mime: "image/x-canon-cr2"
    } : i([28, 0, 254, 0], {
      offset: 8
    }) || i([31, 0, 11, 0], {
      offset: 8
    }) ? {
      ext: "nef",
      mime: "image/x-nikon-nef"
    } : i([8, 0, 0, 0], {
      offset: 4
    }) && (i([45, 0, 254, 0], {
      offset: 8
    }) || i([39, 0, 254, 0], {
      offset: 8
    })) ? {
      ext: "dng",
      mime: "image/x-adobe-dng"
    } : (e = Buffer.alloc(24), await n.peekBuffer(e), (i([16, 251, 134, 1], {
      offset: 4
    }) || i([8, 0, 0, 0], {
      offset: 4
    })) && i([0, 254, 0, 4, 0, 1, 0, 0, 0, 1, 0, 0, 0, 3, 1], {
      offset: 9
    }) ? {
      ext: "arw",
      mime: "image/x-sony-arw"
    } : {
      ext: "tif",
      mime: "image/tiff"
    });
    if (i([77, 77, 0, 42])) return {
      ext: "tif",
      mime: "image/tiff"
    };
    if (r("MAC ")) return {
      ext: "ape",
      mime: "audio/ape"
    };
    if (i([26, 69, 223, 163])) {
      async function o() {
        let d = await n.peekNumber(Token.UINT8),
          h = 128,
          p = 0;
        for (; (d & h) === 0 && h !== 0;) ++p, h >>= 1;
        let f = Buffer.alloc(p + 1);
        return await n.readBuffer(f), f;
      }
      async function s() {
        let d = await o(),
          h = await o();
        h[0] ^= 128 >> h.length - 1;
        let p = Math.min(6, h.length);
        return {
          id: d.readUIntBE(0, d.length),
          len: h.readUIntBE(h.length - p, p)
        };
      }
      async function a(d, h) {
        for (; h > 0;) {
          let p = await s();
          if (p.id === 17026) return n.readToken(new Token.StringType(p.len, "utf-8"));
          await n.ignore(p.len), --h;
        }
      }
      let l = await s();
      switch (await a(1, l.len)) {
        case "webm":
          return {
            ext: "webm",
            mime: "video/webm"
          };
        case "matroska":
          return {
            ext: "mkv",
            mime: "video/x-matroska"
          };
        default:
          return;
      }
    }
    if (i([82, 73, 70, 70])) {
      if (i([65, 86, 73], {
        offset: 8
      })) return {
        ext: "avi",
        mime: "video/vnd.avi"
      };
      if (i([87, 65, 86, 69], {
        offset: 8
      })) return {
        ext: "wav",
        mime: "audio/vnd.wave"
      };
      if (i([81, 76, 67, 77], {
        offset: 8
      })) return {
        ext: "qcp",
        mime: "audio/qcelp"
      };
    }
    if (r("SQLi")) return {
      ext: "sqlite",
      mime: "application/x-sqlite3"
    };
    if (i([78, 69, 83, 26])) return {
      ext: "nes",
      mime: "application/x-nintendo-nes-rom"
    };
    if (r("Cr24")) return {
      ext: "crx",
      mime: "application/x-google-chrome-extension"
    };
    if (r("MSCF") || r("ISc(")) return {
      ext: "cab",
      mime: "application/vnd.ms-cab-compressed"
    };
    if (i([237, 171, 238, 219])) return {
      ext: "rpm",
      mime: "application/x-rpm"
    };
    if (i([197, 208, 211, 198])) return {
      ext: "eps",
      mime: "application/eps"
    };
    if (i([40, 181, 47, 253])) return {
      ext: "zst",
      mime: "application/zstd"
    };
    if (i([79, 84, 84, 79, 0])) return {
      ext: "otf",
      mime: "font/otf"
    };
    if (r("#!AMR")) return {
      ext: "amr",
      mime: "audio/amr"
    };
    if (r("{\\rtf")) return {
      ext: "rtf",
      mime: "application/rtf"
    };
    if (i([70, 76, 86, 1])) return {
      ext: "flv",
      mime: "video/x-flv"
    };
    if (r("IMPM")) return {
      ext: "it",
      mime: "audio/x-it"
    };
    if (r("-lh0-", {
      offset: 2
    }) || r("-lh1-", {
      offset: 2
    }) || r("-lh2-", {
      offset: 2
    }) || r("-lh3-", {
      offset: 2
    }) || r("-lh4-", {
      offset: 2
    }) || r("-lh5-", {
      offset: 2
    }) || r("-lh6-", {
      offset: 2
    }) || r("-lh7-", {
      offset: 2
    }) || r("-lzs-", {
      offset: 2
    }) || r("-lz4-", {
      offset: 2
    }) || r("-lz5-", {
      offset: 2
    }) || r("-lhd-", {
      offset: 2
    })) return {
      ext: "lzh",
      mime: "application/x-lzh-compressed"
    };
    if (i([0, 0, 1, 186])) {
      if (i([33], {
        offset: 4,
        mask: [241]
      })) return {
        ext: "mpg",
        mime: "video/MP1S"
      };
      if (i([68], {
        offset: 4,
        mask: [196]
      })) return {
        ext: "mpg",
        mime: "video/MP2P"
      };
    }
    if (r("ITSF")) return {
      ext: "chm",
      mime: "application/vnd.ms-htmlhelp"
    };
    if (i([253, 55, 122, 88, 90, 0])) return {
      ext: "xz",
      mime: "application/x-xz"
    };
    if (r("<?xml ")) return {
      ext: "xml",
      mime: "application/xml"
    };
    if (i([55, 122, 188, 175, 39, 28])) return {
      ext: "7z",
      mime: "application/x-7z-compressed"
    };
    if (i([82, 97, 114, 33, 26, 7]) && (e[6] === 0 || e[6] === 1)) return {
      ext: "rar",
      mime: "application/x-rar-compressed"
    };
    if (r("solid ")) return {
      ext: "stl",
      mime: "model/stl"
    };
    if (r("BLENDER")) return {
      ext: "blend",
      mime: "application/x-blender"
    };
    if (r("!<arch>")) return await n.ignore(8), (await n.readToken(new Token.StringType(13, "ascii"))) === "debian-binary" ? {
      ext: "deb",
      mime: "application/x-deb"
    } : {
      ext: "ar",
      mime: "application/x-unix-archive"
    };
    if (i([137, 80, 78, 71, 13, 10, 26, 10])) {
      await n.ignore(8);
      async function o() {
        return {
          length: await n.readToken(Token.INT32_BE),
          type: await n.readToken(new Token.StringType(4, "binary"))
        };
      }
      do {
        let s = await o();
        if (s.length < 0) return;
        switch (s.type) {
          case "IDAT":
            return {
              ext: "png",
              mime: "image/png"
            };
          case "acTL":
            return {
              ext: "apng",
              mime: "image/apng"
            };
          default:
            await n.ignore(s.length + 4);
        }
      } while (n.position + 8 < n.fileInfo.size);
      return {
        ext: "png",
        mime: "image/png"
      };
    }
    if (i([65, 82, 82, 79, 87, 49, 0, 0])) return {
      ext: "arrow",
      mime: "application/x-apache-arrow"
    };
    if (i([103, 108, 84, 70, 2, 0, 0, 0])) return {
      ext: "glb",
      mime: "model/gltf-binary"
    };
    if (i([102, 114, 101, 101], {
      offset: 4
    }) || i([109, 100, 97, 116], {
      offset: 4
    }) || i([109, 111, 111, 118], {
      offset: 4
    }) || i([119, 105, 100, 101], {
      offset: 4
    })) return {
      ext: "mov",
      mime: "video/quicktime"
    };
    if (i([73, 73, 82, 79, 8, 0, 0, 0, 24])) return {
      ext: "orf",
      mime: "image/x-olympus-orf"
    };
    if (r("gimp xcf ")) return {
      ext: "xcf",
      mime: "image/x-xcf"
    };
    if (i([73, 73, 85, 0, 24, 0, 0, 0, 136, 231, 116, 216])) return {
      ext: "rw2",
      mime: "image/x-panasonic-rw2"
    };
    if (i([48, 38, 178, 117, 142, 102, 207, 17, 166, 217])) {
      async function o() {
        let s = Buffer.alloc(16);
        return await n.readBuffer(s), {
          id: s,
          size: Number(await n.readToken(Token.UINT64_LE))
        };
      }
      for (await n.ignore(30); n.position + 24 < n.fileInfo.size;) {
        let s = await o(),
          a = s.size - 24;
        if (_check(s.id, [145, 7, 220, 183, 183, 169, 207, 17, 142, 230, 0, 192, 12, 32, 83, 101])) {
          let l = Buffer.alloc(16);
          if (a -= await n.readBuffer(l), _check(l, [64, 158, 105, 248, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43])) return {
            ext: "asf",
            mime: "audio/x-ms-asf"
          };
          if (_check(l, [192, 239, 25, 188, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43])) return {
            ext: "asf",
            mime: "video/x-ms-asf"
          };
          break;
        }
        await n.ignore(a);
      }
      return {
        ext: "asf",
        mime: "application/vnd.ms-asf"
      };
    }
    if (i([171, 75, 84, 88, 32, 49, 49, 187, 13, 10, 26, 10])) return {
      ext: "ktx",
      mime: "image/ktx"
    };
    if ((i([126, 16, 4]) || i([126, 24, 4])) && i([48, 77, 73, 69], {
      offset: 4
    })) return {
      ext: "mie",
      mime: "application/x-mie"
    };
    if (i([39, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], {
      offset: 2
    })) return {
      ext: "shp",
      mime: "application/x-esri-shape"
    };
    if (i([0, 0, 0, 12, 106, 80, 32, 32, 13, 10, 135, 10])) switch (await n.ignore(20), await n.readToken(new Token.StringType(4, "ascii"))) {
      case "jp2 ":
        return {
          ext: "jp2",
          mime: "image/jp2"
        };
      case "jpx ":
        return {
          ext: "jpx",
          mime: "image/jpx"
        };
      case "jpm ":
        return {
          ext: "jpm",
          mime: "image/jpm"
        };
      case "mjp2":
        return {
          ext: "mj2",
          mime: "image/mj2"
        };
      default:
        return;
    }
    if (i([255, 10]) || i([0, 0, 0, 12, 74, 88, 76, 32, 13, 10, 135, 10])) return {
      ext: "jxl",
      mime: "image/jxl"
    };
    if (i([0, 0, 1, 186]) || i([0, 0, 1, 179])) return {
      ext: "mpg",
      mime: "video/mpeg"
    };
    if (i([0, 1, 0, 0, 0])) return {
      ext: "ttf",
      mime: "font/ttf"
    };
    if (i([0, 0, 1, 0])) return {
      ext: "ico",
      mime: "image/x-icon"
    };
    if (i([0, 0, 2, 0])) return {
      ext: "cur",
      mime: "image/x-icon"
    };
    if (i([208, 207, 17, 224, 161, 177, 26, 225])) return {
      ext: "cfb",
      mime: "application/x-cfb"
    };
    if (await n.peekBuffer(e, {
      length: Math.min(256, n.fileInfo.size),
      mayBeLess: !0
    }), r("BEGIN:")) {
      if (r("VCARD", {
        offset: 6
      })) return {
        ext: "vcf",
        mime: "text/vcard"
      };
      if (r("VCALENDAR", {
        offset: 6
      })) return {
        ext: "ics",
        mime: "text/calendar"
      };
    }
    if (r("FUJIFILMCCD-RAW")) return {
      ext: "raf",
      mime: "image/x-fujifilm-raf"
    };
    if (r("Extended Module:")) return {
      ext: "xm",
      mime: "audio/x-xm"
    };
    if (r("Creative Voice File")) return {
      ext: "voc",
      mime: "audio/x-voc"
    };
    if (i([4, 0, 0, 0]) && e.length >= 16) {
      let o = e.readUInt32LE(12);
      if (o > 12 && e.length >= o + 16) try {
        let s = e.slice(16, o + 16).toString();
        if (JSON.parse(s).files) return {
          ext: "asar",
          mime: "application/x-asar"
        };
      } catch {}
    }
    if (i([6, 14, 43, 52, 2, 5, 1, 1, 13, 1, 2, 1, 1, 2])) return {
      ext: "mxf",
      mime: "application/mxf"
    };
    if (r("SCRM", {
      offset: 44
    })) return {
      ext: "s3m",
      mime: "audio/x-s3m"
    };
    if (i([71], {
      offset: 4
    }) && (i([71], {
      offset: 192
    }) || i([71], {
      offset: 196
    }))) return {
      ext: "mts",
      mime: "video/mp2t"
    };
    if (i([66, 79, 79, 75, 77, 79, 66, 73], {
      offset: 60
    })) return {
      ext: "mobi",
      mime: "application/x-mobipocket-ebook"
    };
    if (i([68, 73, 67, 77], {
      offset: 128
    })) return {
      ext: "dcm",
      mime: "application/dicom"
    };
    if (i([76, 0, 0, 0, 1, 20, 2, 0, 0, 0, 0, 0, 192, 0, 0, 0, 0, 0, 0, 70])) return {
      ext: "lnk",
      mime: "application/x.ms.shortcut"
    };
    if (i([98, 111, 111, 107, 0, 0, 0, 0, 109, 97, 114, 107, 0, 0, 0, 0])) return {
      ext: "alias",
      mime: "application/x.apple.alias"
    };
    if (i([76, 80], {
      offset: 34
    }) && (i([0, 0, 1], {
      offset: 8
    }) || i([1, 0, 2], {
      offset: 8
    }) || i([2, 0, 2], {
      offset: 8
    }))) return {
      ext: "eot",
      mime: "application/vnd.ms-fontobject"
    };
    if (i([6, 6, 237, 245, 216, 29, 70, 229, 189, 49, 239, 231, 254, 116, 183, 29])) return {
      ext: "indd",
      mime: "application/x-indesign"
    };
    if (await n.peekBuffer(e, {
      length: Math.min(512, n.fileInfo.size),
      mayBeLess: !0
    }), tarHeaderChecksumMatches(e)) return {
      ext: "tar",
      mime: "application/x-tar"
    };
    if (i([255, 254, 255, 14, 83, 0, 107, 0, 101, 0, 116, 0, 99, 0, 104, 0, 85, 0, 112, 0, 32, 0, 77, 0, 111, 0, 100, 0, 101, 0, 108, 0])) return {
      ext: "skp",
      mime: "application/vnd.sketchup.skp"
    };
    if (r("-----BEGIN PGP MESSAGE-----")) return {
      ext: "pgp",
      mime: "application/pgp-encrypted"
    };
    if (e.length >= 2 && i([255, 224], {
      offset: 0,
      mask: [255, 224]
    })) {
      if (i([16], {
        offset: 1,
        mask: [22]
      })) return i([8], {
        offset: 1,
        mask: [8]
      }) ? {
        ext: "aac",
        mime: "audio/aac"
      } : {
        ext: "aac",
        mime: "audio/aac"
      };
      if (i([2], {
        offset: 1,
        mask: [6]
      })) return {
        ext: "mp3",
        mime: "audio/mpeg"
      };
      if (i([4], {
        offset: 1,
        mask: [6]
      })) return {
        ext: "mp2",
        mime: "audio/mpeg"
      };
      if (i([6], {
        offset: 1,
        mask: [6]
      })) return {
        ext: "mp1",
        mime: "audio/mpeg"
      };
    }
  }
  var stream = readableStream => new Promise((resolve, reject) => {
      let stream = eval("require")("stream");
      readableStream.on("error", reject), readableStream.once("readable", async () => {
        let n = new stream.PassThrough(),
          e;
        stream.pipeline ? e = stream.pipeline(readableStream, n, () => {}) : e = readableStream.pipe(n);
        let t = readableStream.read(minimumBytes) || readableStream.read() || Buffer.alloc(0);
        try {
          let i = await fromBuffer(t);
          n.fileType = i;
        } catch (i) {
          reject(i);
        }
        resolve(e);
      });
    }),
    fileType = {
      fromStream,
      fromTokenizer,
      fromBuffer,
      stream
    };
  Object.defineProperty(fileType, "extensions", {
    get() {
      return new Set(supported.extensions);
    }
  });
  Object.defineProperty(fileType, "mimeTypes", {
    get() {
      return new Set(supported.mimeTypes);
    }
  });
  module.exports = fileType;
});
var Zs = he((Kh, Xs) => {
  "use strict";

  var qc = js(),
    sr = Ys();
  async function Qc(n) {
    let e = await qc.fromFile(n);
    try {
      return await sr.fromTokenizer(e);
    } finally {
      await e.close();
    }
  }
  var ar = {
    fromFile: Qc
  };
  Object.assign(ar, sr);
  Object.defineProperty(ar, "extensions", {
    get() {
      return sr.extensions;
    }
  });
  Object.defineProperty(ar, "mimeTypes", {
    get() {
      return sr.mimeTypes;
    }
  });
  Xs.exports = ar;
});
var Ao = he((jh, zt) => {
  var To = require("stream"),
    Yc = require("util"),
    Xc = require("timers");
  zt.exports = function (n, e) {
    return zt.exports.createStream(n, e);
  };
  zt.exports.createStream = function (n, e) {
    return n ? ea(n, e) : new xt(e);
  };
  zt.exports.createLineStream = function (n) {
    return console.log("WARNING: byline#createLineStream is deprecated and will be removed soon"), ea(n);
  };
  function ea(n, e) {
    if (!n) throw new Error("expected readStream");
    if (!n.readable) throw new Error("readStream must be readable");
    var t = new xt(e);
    return n.pipe(t), t;
  }
  zt.exports.LineStream = xt;
  function xt(n) {
    To.Transform.call(this, n), n = n || {}, this._readableState.objectMode = !0, this._lineBuffer = [], this._keepEmptyLines = n.keepEmptyLines || !1, this._lastChunkEndedWithCR = !1;
    var e = this;
    this.on("pipe", function (t) {
      e.encoding || t instanceof To.Readable && (e.encoding = t._readableState.encoding);
    });
  }
  Yc.inherits(xt, To.Transform);
  xt.prototype._transform = function (n, e, t) {
    e = e || "utf8", Buffer.isBuffer(n) && (e == "buffer" ? (n = n.toString(), e = "utf8") : n = n.toString(e)), this._chunkEncoding = e;
    var i = n.split(/\r\n|[\n\v\f\r\x85\u2028\u2029]/g);
    this._lastChunkEndedWithCR && n[0] == `
` && i.shift(), this._lineBuffer.length > 0 && (this._lineBuffer[this._lineBuffer.length - 1] += i[0], i.shift()), this._lastChunkEndedWithCR = n[n.length - 1] == "\r", this._lineBuffer = this._lineBuffer.concat(i), this._pushBuffer(e, 1, t);
  };
  xt.prototype._pushBuffer = function (n, e, t) {
    for (; this._lineBuffer.length > e;) {
      var i = this._lineBuffer.shift();
      if ((this._keepEmptyLines || i.length > 0) && !this.push(this._reencode(i, n))) {
        var r = this;
        Xc.setImmediate(function () {
          r._pushBuffer(n, e, t);
        });
        return;
      }
    }
    t();
  };
  xt.prototype._flush = function (n) {
    this._pushBuffer(this._chunkEncoding, 0, n);
  };
  xt.prototype._reencode = function (n, e) {
    return this.encoding && this.encoding != e ? new Buffer(n, e).toString(this.encoding) : this.encoding ? n : new Buffer(n, e);
  };
});
var xi = he((Am, Ka) => {
  "use strict";

  var Yu = require("path"),
    pt = "\\\\/",
    Fa = `[^${pt}]`,
    Xu = 0,
    vt = "\\.",
    Zu = "\\+",
    ed = "\\?",
    vr = "\\/",
    td = "(?=.)",
    Ua = "[^/]",
    on = `(?:${vr}|$)`,
    $a = `(?:^|${vr})`,
    nn = `${vt}{1,2}${on}`,
    id = `(?!${vt})`,
    rd = `(?!${$a}${nn})`,
    od = `(?!${vt}{0,1}${on})`,
    nd = `(?!${nn})`,
    sd = `[^.${vr}]`,
    ad = `${Ua}*?`,
    Wa = {
      DOT_LITERAL: vt,
      PLUS_LITERAL: Zu,
      QMARK_LITERAL: ed,
      SLASH_LITERAL: vr,
      ONE_CHAR: td,
      QMARK: Ua,
      END_ANCHOR: on,
      DOTS_SLASH: nn,
      NO_DOT: id,
      NO_DOTS: rd,
      NO_DOT_SLASH: od,
      NO_DOTS_SLASH: nd,
      QMARK_NO_DOT: sd,
      STAR: ad,
      START_ANCHOR: $a
    },
    ld = {
      ...Wa,
      SLASH_LITERAL: `[${pt}]`,
      QMARK: Fa,
      STAR: `${Fa}*?`,
      DOTS_SLASH: `${vt}{1,2}(?:[${pt}]|$)`,
      NO_DOT: `(?!${vt})`,
      NO_DOTS: `(?!(?:^|[${pt}])${vt}{1,2}(?:[${pt}]|$))`,
      NO_DOT_SLASH: `(?!${vt}{0,1}(?:[${pt}]|$))`,
      NO_DOTS_SLASH: `(?!${vt}{1,2}(?:[${pt}]|$))`,
      QMARK_NO_DOT: `[^.${pt}]`,
      START_ANCHOR: `(?:^|[${pt}])`,
      END_ANCHOR: `(?:[${pt}]|$)`
    },
    cd = {
      __proto__: null,
      alnum: "a-zA-Z0-9",
      alpha: "a-zA-Z",
      ascii: "\\x00-\\x7F",
      blank: " \\t",
      cntrl: "\\x00-\\x1F\\x7F",
      digit: "0-9",
      graph: "\\x21-\\x7E",
      lower: "a-z",
      print: "\\x20-\\x7E ",
      punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
      space: " \\t\\r\\n\\v\\f",
      upper: "A-Z",
      word: "A-Za-z0-9_",
      xdigit: "A-Fa-f0-9"
    };
  Ka.exports = {
    DEFAULT_MAX_EXTGLOB_RECURSION: Xu,
    MAX_LENGTH: 1024 * 64,
    POSIX_REGEX_SOURCE: cd,
    REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
    REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
    REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
    REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
    REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
    REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
    REPLACEMENTS: {
      __proto__: null,
      "***": "*",
      "**/**": "**",
      "**/**/**": "**"
    },
    CHAR_0: 48,
    CHAR_9: 57,
    CHAR_UPPERCASE_A: 65,
    CHAR_LOWERCASE_A: 97,
    CHAR_UPPERCASE_Z: 90,
    CHAR_LOWERCASE_Z: 122,
    CHAR_LEFT_PARENTHESES: 40,
    CHAR_RIGHT_PARENTHESES: 41,
    CHAR_ASTERISK: 42,
    CHAR_AMPERSAND: 38,
    CHAR_AT: 64,
    CHAR_BACKWARD_SLASH: 92,
    CHAR_CARRIAGE_RETURN: 13,
    CHAR_CIRCUMFLEX_ACCENT: 94,
    CHAR_COLON: 58,
    CHAR_COMMA: 44,
    CHAR_DOT: 46,
    CHAR_DOUBLE_QUOTE: 34,
    CHAR_EQUAL: 61,
    CHAR_EXCLAMATION_MARK: 33,
    CHAR_FORM_FEED: 12,
    CHAR_FORWARD_SLASH: 47,
    CHAR_GRAVE_ACCENT: 96,
    CHAR_HASH: 35,
    CHAR_HYPHEN_MINUS: 45,
    CHAR_LEFT_ANGLE_BRACKET: 60,
    CHAR_LEFT_CURLY_BRACE: 123,
    CHAR_LEFT_SQUARE_BRACKET: 91,
    CHAR_LINE_FEED: 10,
    CHAR_NO_BREAK_SPACE: 160,
    CHAR_PERCENT: 37,
    CHAR_PLUS: 43,
    CHAR_QUESTION_MARK: 63,
    CHAR_RIGHT_ANGLE_BRACKET: 62,
    CHAR_RIGHT_CURLY_BRACE: 125,
    CHAR_RIGHT_SQUARE_BRACKET: 93,
    CHAR_SEMICOLON: 59,
    CHAR_SINGLE_QUOTE: 39,
    CHAR_SPACE: 32,
    CHAR_TAB: 9,
    CHAR_UNDERSCORE: 95,
    CHAR_VERTICAL_LINE: 124,
    CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
    SEP: Yu.sep,
    extglobChars(n) {
      return {
        "!": {
          type: "negate",
          open: "(?:(?!(?:",
          close: `))${n.STAR})`
        },
        "?": {
          type: "qmark",
          open: "(?:",
          close: ")?"
        },
        "+": {
          type: "plus",
          open: "(?:",
          close: ")+"
        },
        "*": {
          type: "star",
          open: "(?:",
          close: ")*"
        },
        "@": {
          type: "at",
          open: "(?:",
          close: ")"
        }
      };
    },
    globChars(n) {
      return n === !0 ? ld : Wa;
    }
  };
});
var Rr = he(Ve => {
  "use strict";

  var ud = require("path"),
    dd = process.platform === "win32",
    {
      REGEX_BACKSLASH: hd,
      REGEX_REMOVE_BACKSLASH: md,
      REGEX_SPECIAL_CHARS: pd,
      REGEX_SPECIAL_CHARS_GLOBAL: gd
    } = xi();
  Ve.isObject = n => n !== null && typeof n == "object" && !Array.isArray(n);
  Ve.hasRegexChars = n => pd.test(n);
  Ve.isRegexChar = n => n.length === 1 && Ve.hasRegexChars(n);
  Ve.escapeRegex = n => n.replace(gd, "\\$1");
  Ve.toPosixSlashes = n => n.replace(hd, "/");
  Ve.removeBackslashes = n => n.replace(md, e => e === "\\" ? "" : e);
  Ve.supportsLookbehinds = () => {
    let n = process.version.slice(1).split(".").map(Number);
    return n.length === 3 && n[0] >= 9 || n[0] === 8 && n[1] >= 10;
  };
  Ve.isWindows = n => n && typeof n.windows == "boolean" ? n.windows : dd === !0 || ud.sep === "\\";
  Ve.escapeLast = (n, e, t) => {
    let i = n.lastIndexOf(e, t);
    return i === -1 ? n : n[i - 1] === "\\" ? Ve.escapeLast(n, e, i - 1) : `${n.slice(0, i)}\\${n.slice(i)}`;
  };
  Ve.removePrefix = (n, e = {}) => {
    let t = n;
    return t.startsWith("./") && (t = t.slice(2), e.prefix = "./"), t;
  };
  Ve.wrapOutput = (n, e = {}, t = {}) => {
    let i = t.contains ? "" : "^",
      r = t.contains ? "" : "$",
      o = `${i}(?:${n})${r}`;
    return e.negated === !0 && (o = `(?:^(?!${o}).*$)`), o;
  };
});