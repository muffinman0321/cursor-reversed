UTIF2._types = (function () {
          var main = new Array(250);
          main.fill(0);
          main = main.concat([0, 0, 0, 0, 4, 3, 3, 3, 3, 3, 0, 0, 3, 0, 0, 0, 3, 0, 0, 2, 2, 2, 2, 4, 3, 0, 0, 3, 4, 4, 3, 3, 5, 5, 3, 2, 5, 5, 0, 0, 0, 0, 4, 4, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 3, 5, 5, 3, 0, 3, 3, 4, 4, 4, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
          var rest = {
            33432: 2,
            33434: 5,
            33437: 5,
            34665: 4,
            34850: 3,
            34853: 4,
            34855: 3,
            34864: 3,
            34866: 4,
            36864: 7,
            36867: 2,
            36868: 2,
            37121: 7,
            37377: 10,
            37378: 5,
            37380: 10,
            37381: 5,
            37383: 3,
            37384: 3,
            37385: 3,
            37386: 5,
            37510: 7,
            37520: 2,
            37521: 2,
            37522: 2,
            40960: 7,
            40961: 3,
            40962: 4,
            40963: 4,
            40965: 4,
            41486: 5,
            41487: 5,
            41488: 3,
            41985: 3,
            41986: 3,
            41987: 3,
            41988: 5,
            41989: 3,
            41990: 3,
            41993: 3,
            41994: 3,
            41995: 7,
            41996: 3,
            42032: 2,
            42033: 2,
            42034: 5,
            42036: 2,
            42037: 2,
            59932: 7
          };
          return {
            basic: {
              main,
              rest
            },
            gps: {
              main: [1, 2, 5, 2, 5, 1, 5, 5, 0, 9],
              rest: {
                18: 2,
                29: 2
              }
            }
          };
        })();
        UTIF2._readIFD = function (bin, data, offset, ifds, depth, prm) {
          var cnt = bin.readUshort(data, offset);
          offset += 2;
          var ifd = {};
          if (prm.debug) log5("   ".repeat(depth), ifds.length - 1, ">>>----------------");
          for (var i = 0; i < cnt; i++) {
            var tag = bin.readUshort(data, offset);
            offset += 2;
            var type2 = bin.readUshort(data, offset);
            offset += 2;
            var num = bin.readUint(data, offset);
            offset += 4;
            var voff = bin.readUint(data, offset);
            offset += 4;
            var arr = [];
            if (type2 == 1 || type2 == 7) {
              var no2 = num < 5 ? offset - 4 : voff;
              if (no2 + num > data.buffer.byteLength) num = data.buffer.byteLength - no2;
              arr = new Uint8Array(data.buffer, no2, num);
            }
            if (type2 == 2) {
              var o0 = num < 5 ? offset - 4 : voff,
                c = data[o0],
                len = Math.max(0, Math.min(num - 1, data.length - o0));
              if (c < 128 || len == 0) arr.push(bin.readASCII(data, o0, len));else arr = new Uint8Array(data.buffer, o0, len);
            }
            if (type2 == 3) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readUshort(data, (num < 3 ? offset - 4 : voff) + 2 * j2));
            }
            if (type2 == 4 || type2 == 13) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readUint(data, (num < 2 ? offset - 4 : voff) + 4 * j2));
            }
            if (type2 == 5 || type2 == 10) {
              var ri2 = type2 == 5 ? bin.readUint : bin.readInt;
              for (var j2 = 0; j2 < num; j2++) arr.push([ri2(data, voff + j2 * 8), ri2(data, voff + j2 * 8 + 4)]);
            }
            if (type2 == 8) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readShort(data, (num < 3 ? offset - 4 : voff) + 2 * j2));
            }
            if (type2 == 9) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readInt(data, (num < 2 ? offset - 4 : voff) + 4 * j2));
            }
            if (type2 == 11) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readFloat(data, voff + j2 * 4));
            }
            if (type2 == 12) {
              for (var j2 = 0; j2 < num; j2++) arr.push(bin.readDouble(data, voff + j2 * 8));
            }
            if (num != 0 && arr.length == 0) {
              log5(tag, "unknown TIFF tag type: ", type2, "num:", num);
              if (i == 0) return;
              continue;
            }
            if (prm.debug) log5("   ".repeat(depth), tag, type2, UTIF2.tags[tag], arr);
            ifd["t" + tag] = arr;
            if (tag == 330 && ifd["t272"] && ifd["t272"][0] == "DSLR-A100") {} else if (tag == 330 || tag == 34665 || tag == 34853 || tag == 50740 && bin.readUshort(data, bin.readUint(arr, 0)) < 300 || tag == 61440) {
              var oarr = tag == 50740 ? [bin.readUint(arr, 0)] : arr;
              var subfd = [];
              for (var j2 = 0; j2 < oarr.length; j2++) UTIF2._readIFD(bin, data, oarr[j2], subfd, depth + 1, prm);
              if (tag == 330) ifd.subIFD = subfd;
              if (tag == 34665) ifd.exifIFD = subfd[0];
              if (tag == 34853) ifd.gpsiIFD = subfd[0];
              if (tag == 50740) ifd.dngPrvt = subfd[0];
              if (tag == 61440) ifd.fujiIFD = subfd[0];
            }
            if (tag == 37500 && prm.parseMN) {
              var mn2 = arr;
              if (bin.readASCII(mn2, 0, 5) == "Nikon") ifd.makerNote = UTIF2["decode"](mn2.slice(10).buffer)[0];else if (bin.readASCII(mn2, 0, 5) == "OLYMP" || bin.readASCII(mn2, 0, 9) == "OM SYSTEM") {
                var inds = [8208, 8224, 8240, 8256, 8272];
                var subsub = [];
                UTIF2._readIFD(bin, mn2, mn2[1] == 77 ? 16 : mn2[5] == 85 ? 12 : 8, subsub, depth + 1, prm);
                var obj = ifd.makerNote = subsub.pop();
                for (var j2 = 0; j2 < inds.length; j2++) {
                  var k2 = "t" + inds[j2];
                  if (obj[k2] == null) continue;
                  UTIF2._readIFD(bin, mn2, obj[k2][0], subsub, depth + 1, prm);
                  obj[k2] = subsub.pop();
                }
                if (obj["t12288"]) {
                  UTIF2._readIFD(bin, obj["t12288"], 0, subsub, depth + 1, prm);
                  obj["t12288"] = subsub.pop();
                }
              } else if (bin.readUshort(data, voff) < 300 && bin.readUshort(data, voff + 4) <= 12) {
                var subsub = [];
                UTIF2._readIFD(bin, data, voff, subsub, depth + 1, prm);
                ifd.makerNote = subsub[0];
              }
            }
          }
          ifds.push(ifd);
          if (prm.debug) log5("   ".repeat(depth), "<<<---------------");
          return offset;
        };
        UTIF2._writeIFD = function (bin, types3, data, offset, ifd) {
          var keys = Object.keys(ifd),
            knum = keys.length;
          if (ifd["exifIFD"]) knum--;
          if (ifd["gpsiIFD"]) knum--;
          bin.writeUshort(data, offset, knum);
          offset += 2;
          var eoff = offset + knum * 12 + 4;
          for (var ki2 = 0; ki2 < keys.length; ki2++) {
            var key = keys[ki2];
            if (key == "t34665" || key == "t34853") continue;
            if (key == "exifIFD") key = "t34665";
            if (key == "gpsiIFD") key = "t34853";
            var tag = parseInt(key.slice(1)),
              type2 = types3.main[tag];
            if (type2 == null) type2 = types3.rest[tag];
            if (type2 == null || type2 == 0) throw new Error("unknown type of tag: " + tag);
            var val = ifd[key];
            if (tag == 34665) {
              var outp = UTIF2._writeIFD(bin, types3, data, eoff, ifd["exifIFD"]);
              val = [eoff];
              eoff = outp[1];
            }
            if (tag == 34853) {
              var outp = UTIF2._writeIFD(bin, UTIF2._types.gps, data, eoff, ifd["gpsiIFD"]);
              val = [eoff];
              eoff = outp[1];
            }
            if (type2 == 2) val = val[0] + "\0";
            var num = val.length;
            bin.writeUshort(data, offset, tag);
            offset += 2;
            bin.writeUshort(data, offset, type2);
            offset += 2;
            bin.writeUint(data, offset, num);
            offset += 4;
            var dlen = [-1, 1, 1, 2, 4, 8, 0, 1, 0, 4, 8, 0, 8][type2] * num;
            var toff = offset;
            if (dlen > 4) {
              bin.writeUint(data, offset, eoff);
              toff = eoff;
            }
            if (type2 == 1 || type2 == 7) {
              for (var i = 0; i < num; i++) data[toff + i] = val[i];
            } else if (type2 == 2) {
              bin.writeASCII(data, toff, val);
            } else if (type2 == 3) {
              for (var i = 0; i < num; i++) bin.writeUshort(data, toff + 2 * i, val[i]);
            } else if (type2 == 4) {
              for (var i = 0; i < num; i++) bin.writeUint(data, toff + 4 * i, val[i]);
            } else if (type2 == 5 || type2 == 10) {
              var wr2 = type2 == 5 ? bin.writeUint : bin.writeInt;
              for (var i = 0; i < num; i++) {
                var v2 = val[i],
                  nu = v2[0],
                  de2 = v2[1];
                if (nu == null) throw "e";
                wr2(data, toff + 8 * i, nu);
                wr2(data, toff + 8 * i + 4, de2);
              }
            } else if (type2 == 9) {
              for (var i = 0; i < num; i++) bin.writeInt(data, toff + 4 * i, val[i]);
            } else if (type2 == 12) {
              for (var i = 0; i < num; i++) bin.writeDouble(data, toff + 8 * i, val[i]);
            } else throw type2;
            if (dlen > 4) {
              dlen += dlen & 1;
              eoff += dlen;
            }
            offset += 4;
          }
          return [offset, eoff];
        };
        UTIF2.toRGBA8 = function (out, scl) {
          function gamma(x2) {
            return x2 < .0031308 ? 12.92 * x2 : 1.055 * Math.pow(x2, 1 / 2.4) - .055;
          }
          var w2 = out.width,
            h = out.height,
            area = w2 * h,
            qarea = area * 4,
            data = out.data;
          var img = new Uint8Array(area * 4);
          var intp = out["t262"] ? out["t262"][0] : 2,
            bps = out["t258"] ? Math.min(32, out["t258"][0]) : 1;
          if (out["t262"] == null && bps == 1) intp = 0;
          var smpls = out["t277"] ? out["t277"][0] : out["t258"] ? out["t258"].length : [1, 1, 3, 1, 1, 4, 3][intp];
          var sfmt = out["t339"] ? out["t339"][0] : null;
          if (intp == 1 && bps == 32 && sfmt != 3) throw "e";
          var bpl = Math.ceil(smpls * bps * w2 / 8);
          if (false) {} else if (intp == 0) {
            scl = 1 / 256;
            for (var y = 0; y < h; y++) {
              var off = y * bpl,
                io2 = y * w2;
              if (bps == 1) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + (i >> 3)] >> 7 - (i & 7) & 1;
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = (1 - px) * 255;
                img[qi2 + 3] = 255;
              }
              if (bps == 4) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + (i >> 1)] >> 4 - 4 * (i & 1) & 15;
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = (15 - px) * 17;
                img[qi2 + 3] = 255;
              }
              if (bps == 8) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + i];
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = 255 - px;
                img[qi2 + 3] = 255;
              }
              if (bps == 16) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  o = off + 2 * i,
                  px = data[o + 1] << 8 | data[o];
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = Math.min(255, 255 - ~~(px * scl));
                img[qi2 + 3] = 255;
              }
            }
          } else if (intp == 1) {
            if (scl == null) scl = 1 / 256;
            var f32 = (data.length & 3) == 0 ? new Float32Array(data.buffer) : null;
            for (var y = 0; y < h; y++) {
              var off = y * bpl,
                io2 = y * w2;
              if (bps == 1) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + (i >> 3)] >> 7 - (i & 7) & 1;
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = px * 255;
                img[qi2 + 3] = 255;
              }
              if (bps == 2) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + (i >> 2)] >> 6 - 2 * (i & 3) & 3;
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = px * 85;
                img[qi2 + 3] = 255;
              }
              if (bps == 8) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  px = data[off + i * smpls];
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = px;
                img[qi2 + 3] = 255;
              }
              if (bps == 16) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  o = off + 2 * i,
                  px = data[o + 1] << 8 | data[o];
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = Math.min(255, ~~(px * scl));
                img[qi2 + 3] = 255;
              }
              if (bps == 32) for (var i = 0; i < w2; i++) {
                var qi2 = io2 + i << 2,
                  o = (off >>> 2) + i,
                  px = f32[o];
                img[qi2] = img[qi2 + 1] = img[qi2 + 2] = ~~(.5 + 255 * px);
                img[qi2 + 3] = 255;
              }
            }
          } else if (intp == 2) {
            if (bps == 8) {
              if (smpls == 1) for (var i = 0; i < area; i++) {
                img[4 * i] = img[4 * i + 1] = img[4 * i + 2] = data[i];
                img[4 * i + 3] = 255;
              }
              if (smpls == 3) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * 3;
                img[qi2] = data[ti2];
                img[qi2 + 1] = data[ti2 + 1];
                img[qi2 + 2] = data[ti2 + 2];
                img[qi2 + 3] = 255;
              }
              if (smpls >= 4) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * smpls;
                img[qi2] = data[ti2];
                img[qi2 + 1] = data[ti2 + 1];
                img[qi2 + 2] = data[ti2 + 2];
                img[qi2 + 3] = data[ti2 + 3];
              }
            } else if (bps == 16) {
              if (smpls == 4) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * 8 + 1;
                img[qi2] = data[ti2];
                img[qi2 + 1] = data[ti2 + 2];
                img[qi2 + 2] = data[ti2 + 4];
                img[qi2 + 3] = data[ti2 + 6];
              }
              if (smpls == 3) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * 6 + 1;
                img[qi2] = data[ti2];
                img[qi2 + 1] = data[ti2 + 2];
                img[qi2 + 2] = data[ti2 + 4];
                img[qi2 + 3] = 255;
              }
            } else if (bps == 32) {
              var ndt = new Float32Array(data.buffer);
              var min = 0;
              for (var i = 0; i < ndt.length; i++) min = Math.min(min, ndt[i]);
              if (min < 0) for (var i = 0; i < data.length; i += 4) {
                var t = data[i];
                data[i] = data[i + 3];
                data[i + 3] = t;
                t = data[i + 1];
                data[i + 1] = data[i + 2];
                data[i + 2] = t;
              }
              var pmap = [];
              for (var i = 0; i < 65536; i++) pmap.push(gamma(i / 65535));
              for (var i = 0; i < ndt.length; i++) {
                var cv = Math.max(0, Math.min(1, ndt[i]));
                ndt[i] = pmap[~~(.5 + cv * 65535)];
              }
              if (smpls == 3) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * 3;
                img[qi2] = ~~(.5 + ndt[ti2] * 255);
                img[qi2 + 1] = ~~(.5 + ndt[ti2 + 1] * 255);
                img[qi2 + 2] = ~~(.5 + ndt[ti2 + 2] * 255);
                img[qi2 + 3] = 255;
              } else if (smpls == 4) for (var i = 0; i < area; i++) {
                var qi2 = i << 2,
                  ti2 = i * 4;
                img[qi2] = ~~(.5 + ndt[ti2] * 255);
                img[qi2 + 1] = ~~(.5 + ndt[ti2 + 1] * 255);
                img[qi2 + 2] = ~~(.5 + ndt[ti2 + 2] * 255);
                img[qi2 + 3] = ~~(.5 + ndt[ti2 + 3] * 255);
              } else throw smpls;
            } else throw bps;
          } else if (intp == 3) {
            var map4 = out["t320"];
            var cn2 = 1 << bps;
            var nexta = bps == 8 && smpls > 1 && out["t338"] && out["t338"][0] != 0;
            for (var y = 0; y < h; y++) for (var x = 0; x < w2; x++) {
              var i = y * w2 + x;
              var qi2 = i << 2,
                mi2 = 0;
              var dof = y * bpl;
              if (false) {} else if (bps == 1) mi2 = data[dof + (x >>> 3)] >>> 7 - (x & 7) & 1;else if (bps == 2) mi2 = data[dof + (x >>> 2)] >>> 6 - 2 * (x & 3) & 3;else if (bps == 4) mi2 = data[dof + (x >>> 1)] >>> 4 - 4 * (x & 1) & 15;else if (bps == 8) mi2 = data[dof + x * smpls];else throw bps;
              img[qi2] = map4[mi2] >> 8;
              img[qi2 + 1] = map4[cn2 + mi2] >> 8;
              img[qi2 + 2] = map4[cn2 + cn2 + mi2] >> 8;
              img[qi2 + 3] = nexta ? data[dof + x * smpls + 1] : 255;
            }
          } else if (intp == 5) {
            var gotAlpha = smpls > 4 ? 1 : 0;
            for (var i = 0; i < area; i++) {
              var qi2 = i << 2,
                si2 = i * smpls;
              if (window.UDOC) {
                var C2 = data[si2],
                  M2 = data[si2 + 1],
                  Y2 = data[si2 + 2],
                  K2 = data[si2 + 3];
                var c = UDOC.C.cmykToRgb([C2 * (1 / 255), M2 * (1 / 255), Y2 * (1 / 255), K2 * (1 / 255)]);
                img[qi2] = ~~(.5 + 255 * c[0]);
                img[qi2 + 1] = ~~(.5 + 255 * c[1]);
                img[qi2 + 2] = ~~(.5 + 255 * c[2]);
              } else {
                var C2 = 255 - data[si2],
                  M2 = 255 - data[si2 + 1],
                  Y2 = 255 - data[si2 + 2],
                  K2 = (255 - data[si2 + 3]) * (1 / 255);
                img[qi2] = ~~(C2 * K2 + .5);
                img[qi2 + 1] = ~~(M2 * K2 + .5);
                img[qi2 + 2] = ~~(Y2 * K2 + .5);
              }
              img[qi2 + 3] = 255 * (1 - gotAlpha) + data[si2 + 4] * gotAlpha;
            }
          } else if (intp == 6 && out["t278"]) {
            var rps = out["t278"][0];
            for (var y = 0; y < h; y += rps) {
              var i = y * w2,
                len = rps * w2;
              for (var j2 = 0; j2 < len; j2++) {
                var qi2 = 4 * (i + j2),
                  si2 = 3 * i + 4 * (j2 >>> 1);
                var Y2 = data[si2 + (j2 & 1)],
                  Cb = data[si2 + 2] - 128,
                  Cr2 = data[si2 + 3] - 128;
                var r = Y2 + ((Cr2 >> 2) + (Cr2 >> 3) + (Cr2 >> 5));
                var g2 = Y2 - ((Cb >> 2) + (Cb >> 4) + (Cb >> 5)) - ((Cr2 >> 1) + (Cr2 >> 3) + (Cr2 >> 4) + (Cr2 >> 5));
                var b2 = Y2 + (Cb + (Cb >> 1) + (Cb >> 2) + (Cb >> 6));
                img[qi2] = Math.max(0, Math.min(255, r));
                img[qi2 + 1] = Math.max(0, Math.min(255, g2));
                img[qi2 + 2] = Math.max(0, Math.min(255, b2));
                img[qi2 + 3] = 255;
              }
            }
          } else if (intp == 32845) {
            for (var y = 0; y < h; y++) for (var x = 0; x < w2; x++) {
              var si2 = (y * w2 + x) * 6,
                qi2 = (y * w2 + x) * 4;
              var L2 = data[si2 + 1] << 8 | data[si2];
              var L2 = Math.pow(2, (L2 + .5) / 256 - 64);
              var u2 = (data[si2 + 3] + .5) / 410;
              var v2 = (data[si2 + 5] + .5) / 410;
              var sX = 9 * u2 / (6 * u2 - 16 * v2 + 12);
              var sY = 4 * v2 / (6 * u2 - 16 * v2 + 12);
              var bY = L2;
              var X2 = sX * bY / sY,
                Y2 = bY,
                Z2 = (1 - sX - sY) * bY / sY;
              var r = 2.69 * X2 - 1.276 * Y2 - .414 * Z2;
              var g2 = -1.022 * X2 + 1.978 * Y2 + .044 * Z2;
              var b2 = .061 * X2 - .224 * Y2 + 1.163 * Z2;
              img[qi2] = gamma(Math.min(r, 1)) * 255;
              img[qi2 + 1] = gamma(Math.min(g2, 1)) * 255;
              img[qi2 + 2] = gamma(Math.min(b2, 1)) * 255;
              img[qi2 + 3] = 255;
            }
          } else log5("Unknown Photometric interpretation: " + intp);
          return img;
        };
        UTIF2.replaceIMG = function (imgs) {
          if (imgs == null) imgs = document.getElementsByTagName("img");
          var sufs = ["tif", "tiff", "dng", "cr2", "nef"];
          for (var i = 0; i < imgs.length; i++) {
            var img = imgs[i],
              src = img.getAttribute("src");
            if (src == null) continue;
            var suff = src.split(".").pop().toLowerCase();
            if (sufs.indexOf(suff) == -1) continue;
            var xhr = new XMLHttpRequest();
            UTIF2._xhrs.push(xhr);
            UTIF2._imgs.push(img);
            xhr.open("GET", src);
            xhr.responseType = "arraybuffer";
            xhr.onload = UTIF2._imgLoaded;
            xhr.send();
          }
        };
        UTIF2._xhrs = [];
        UTIF2._imgs = [];
        UTIF2._imgLoaded = function (e) {
          var ind = UTIF2._xhrs.indexOf(e.target),
            img = UTIF2._imgs[ind];
          UTIF2._xhrs.splice(ind, 1);
          UTIF2._imgs.splice(ind, 1);
          img.setAttribute("src", UTIF2.bufferToURI(e.target.response));
        };
        UTIF2.bufferToURI = function (buff) {
          var ifds = UTIF2.decode(buff);
          var vsns = ifds,
            ma = 0,
            page = vsns[0];
          if (ifds[0].subIFD) vsns = vsns.concat(ifds[0].subIFD);
          for (var i = 0; i < vsns.length; i++) {
            var img = vsns[i];
            if (img["t258"] == null || img["t258"].length < 3) continue;
            var ar2 = img["t256"] * img["t257"];
            if (ar2 > ma) {
              ma = ar2;
              page = img;
            }
          }
          UTIF2.decodeImage(buff, page, ifds);
          var rgba = UTIF2.toRGBA8(page),
            w2 = page.width,
            h = page.height;
          var cnv = document.createElement("canvas");
          cnv.width = w2;
          cnv.height = h;
          var ctx = cnv.getContext("2d");
          var imgd = new ImageData(new Uint8ClampedArray(rgba.buffer), w2, h);
          ctx.putImageData(imgd, 0, 0);
          return cnv.toDataURL();
        };
        UTIF2._binBE = {
          nextZero: function (data, o) {
            while (data[o] != 0) o++;
            return o;
          },
          readUshort: function (buff, p2) {
            return buff[p2] << 8 | buff[p2 + 1];
          },
          readShort: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 1];
            a[1] = buff[p2 + 0];
            return UTIF2._binBE.i16[0];
          },
          readInt: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 3];
            a[1] = buff[p2 + 2];
            a[2] = buff[p2 + 1];
            a[3] = buff[p2 + 0];
            return UTIF2._binBE.i32[0];
          },
          readUint: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 3];
            a[1] = buff[p2 + 2];
            a[2] = buff[p2 + 1];
            a[3] = buff[p2 + 0];
            return UTIF2._binBE.ui32[0];
          },
          readASCII: function (buff, p2, l) {
            var s3 = "";
            for (var i = 0; i < l; i++) s3 += String.fromCharCode(buff[p2 + i]);
            return s3;
          },
          readFloat: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            for (var i = 0; i < 4; i++) a[i] = buff[p2 + 3 - i];
            return UTIF2._binBE.fl32[0];
          },
          readDouble: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            for (var i = 0; i < 8; i++) a[i] = buff[p2 + 7 - i];
            return UTIF2._binBE.fl64[0];
          },
          writeUshort: function (buff, p2, n) {
            buff[p2] = n >> 8 & 255;
            buff[p2 + 1] = n & 255;
          },
          writeInt: function (buff, p2, n) {
            var a = UTIF2._binBE.ui8;
            UTIF2._binBE.i32[0] = n;
            buff[p2 + 3] = a[0];
            buff[p2 + 2] = a[1];
            buff[p2 + 1] = a[2];
            buff[p2 + 0] = a[3];
          },
          writeUint: function (buff, p2, n) {
            buff[p2] = n >> 24 & 255;
            buff[p2 + 1] = n >> 16 & 255;
            buff[p2 + 2] = n >> 8 & 255;
            buff[p2 + 3] = n >> 0 & 255;
          },
          writeASCII: function (buff, p2, s3) {
            for (var i = 0; i < s3.length; i++) buff[p2 + i] = s3.charCodeAt(i);
          },
          writeDouble: function (buff, p2, n) {
            UTIF2._binBE.fl64[0] = n;
            for (var i = 0; i < 8; i++) buff[p2 + i] = UTIF2._binBE.ui8[7 - i];
          }
        };
        UTIF2._binBE.ui8 = new Uint8Array(8);
        UTIF2._binBE.i16 = new Int16Array(UTIF2._binBE.ui8.buffer);
        UTIF2._binBE.i32 = new Int32Array(UTIF2._binBE.ui8.buffer);
        UTIF2._binBE.ui32 = new Uint32Array(UTIF2._binBE.ui8.buffer);
        UTIF2._binBE.fl32 = new Float32Array(UTIF2._binBE.ui8.buffer);
        UTIF2._binBE.fl64 = new Float64Array(UTIF2._binBE.ui8.buffer);
        UTIF2._binLE = {
          nextZero: UTIF2._binBE.nextZero,
          readUshort: function (buff, p2) {
            return buff[p2 + 1] << 8 | buff[p2];
          },
          readShort: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 0];
            a[1] = buff[p2 + 1];
            return UTIF2._binBE.i16[0];
          },
          readInt: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 0];
            a[1] = buff[p2 + 1];
            a[2] = buff[p2 + 2];
            a[3] = buff[p2 + 3];
            return UTIF2._binBE.i32[0];
          },
          readUint: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            a[0] = buff[p2 + 0];
            a[1] = buff[p2 + 1];
            a[2] = buff[p2 + 2];
            a[3] = buff[p2 + 3];
            return UTIF2._binBE.ui32[0];
          },
          readASCII: UTIF2._binBE.readASCII,
          readFloat: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            for (var i = 0; i < 4; i++) a[i] = buff[p2 + i];
            return UTIF2._binBE.fl32[0];
          },
          readDouble: function (buff, p2) {
            var a = UTIF2._binBE.ui8;
            for (var i = 0; i < 8; i++) a[i] = buff[p2 + i];
            return UTIF2._binBE.fl64[0];
          },
          writeUshort: function (buff, p2, n) {
            buff[p2] = n & 255;
            buff[p2 + 1] = n >> 8 & 255;
          },
          writeInt: function (buff, p2, n) {
            var a = UTIF2._binBE.ui8;
            UTIF2._binBE.i32[0] = n;
            buff[p2 + 0] = a[0];
            buff[p2 + 1] = a[1];
            buff[p2 + 2] = a[2];
            buff[p2 + 3] = a[3];
          },
          writeUint: function (buff, p2, n) {
            buff[p2] = n >>> 0 & 255;
            buff[p2 + 1] = n >>> 8 & 255;
            buff[p2 + 2] = n >>> 16 & 255;
            buff[p2 + 3] = n >>> 24 & 255;
          },
          writeASCII: UTIF2._binBE.writeASCII
        };
        UTIF2._copyTile = function (tb, tw, th, b2, w2, h, xoff, yoff) {
          var xlim = Math.min(tw, w2 - xoff);
          var ylim = Math.min(th, h - yoff);
          for (var y = 0; y < ylim; y++) {
            var tof = (yoff + y) * w2 + xoff;
            var sof = y * tw;
            for (var x = 0; x < xlim; x++) b2[tof + x] = tb[sof + x];
          }
        };