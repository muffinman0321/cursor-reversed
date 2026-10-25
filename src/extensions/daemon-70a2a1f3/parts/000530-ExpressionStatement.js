UTIF2.encodeImage = function (rgba, w2, h, metadata) {
          var idf = {
            "t256": [w2],
            "t257": [h],
            "t258": [8, 8, 8, 8],
            "t259": [1],
            "t262": [2],
            "t273": [1e3],
            "t277": [4],
            "t278": [h],
            "t279": [w2 * h * 4],
            "t282": [[72, 1]],
            "t283": [[72, 1]],
            "t284": [1],
            "t286": [[0, 1]],
            "t287": [[0, 1]],
            "t296": [1],
            "t305": ["Photopea (UTIF.js)"],
            "t338": [1]
          };
          if (metadata) for (var i in metadata) idf[i] = metadata[i];
          var prfx = new Uint8Array(UTIF2.encode([idf]));
          var img = new Uint8Array(rgba);
          var data = new Uint8Array(1e3 + w2 * h * 4);
          for (var i = 0; i < prfx.length; i++) data[i] = prfx[i];
          for (var i = 0; i < img.length; i++) data[1e3 + i] = img[i];
          return data.buffer;
        };
        UTIF2.encode = function (ifds) {
          var LE = false;
          var data = new Uint8Array(2e4),
            offset = 4,
            bin = LE ? UTIF2._binLE : UTIF2._binBE;
          data[0] = data[1] = LE ? 73 : 77;
          bin.writeUshort(data, 2, 42);
          var ifdo = 8;
          bin.writeUint(data, offset, ifdo);
          offset += 4;
          for (var i = 0; i < ifds.length; i++) {
            var noffs = UTIF2._writeIFD(bin, UTIF2._types.basic, data, ifdo, ifds[i]);
            ifdo = noffs[1];
            if (i < ifds.length - 1) {
              if ((ifdo & 3) != 0) ifdo += 4 - (ifdo & 3);
              bin.writeUint(data, noffs[0], ifdo);
            }
          }
          return data.slice(0, ifdo).buffer;
        };
        UTIF2.decode = function (buff, prm) {
          if (prm == null) prm = {
            parseMN: true,
            debug: false
          };
          var data = new Uint8Array(buff),
            offset = 0;
          var id = UTIF2._binBE.readASCII(data, offset, 2);
          offset += 2;
          var bin = id == "II" ? UTIF2._binLE : UTIF2._binBE;
          var num = bin.readUshort(data, offset);
          offset += 2;
          var ifdo = bin.readUint(data, offset);
          offset += 4;
          var ifds = [];
          while (true) {
            var cnt = bin.readUshort(data, ifdo),
              typ = bin.readUshort(data, ifdo + 4);
            if (cnt != 0) {
              if (typ < 1 || 13 < typ) {
                log5("error in TIFF");
                break;
              }
            }
            ;
            UTIF2._readIFD(bin, data, ifdo, ifds, 0, prm);
            ifdo = bin.readUint(data, ifdo + 2 + cnt * 12);
            if (ifdo == 0) break;
          }
          return ifds;
        };
        UTIF2.decodeImage = function (buff, img, ifds) {
          if (img.data) return;
          var data = new Uint8Array(buff);
          var id = UTIF2._binBE.readASCII(data, 0, 2);
          if (img["t256"] == null) return;
          img.isLE = id == "II";
          img.width = img["t256"][0];
          img.height = img["t257"][0];
          var cmpr = img["t259"] ? img["t259"][0] : 1;
          var fo2 = img["t266"] ? img["t266"][0] : 1;
          if (img["t284"] && img["t284"][0] == 2) log5("PlanarConfiguration 2 should not be used!");
          if (cmpr == 7 && img["t258"] && img["t258"].length > 3) img["t258"] = img["t258"].slice(0, 3);
          var spp = img["t277"] ? img["t277"][0] : 1;
          var bps = img["t258"] ? img["t258"][0] : 1;
          var bipp = bps * spp;
          if (cmpr == 1 && img["t279"] != null && img["t278"] && img["t262"][0] == 32803) {
            bipp = Math.round(img["t279"][0] * 8 / (img.width * img["t278"][0]));
          }
          if (img["t50885"] && img["t50885"][0] == 4) bipp = img["t258"][0] * 3;
          var bipl = Math.ceil(img.width * bipp / 8) * 8;
          var soff = img["t273"];
          if (soff == null || img["t322"]) soff = img["t324"];
          var bcnt = img["t279"];
          if (cmpr == 1 && soff.length == 1) bcnt = [img.height * (bipl >>> 3)];
          if (bcnt == null || img["t322"]) bcnt = img["t325"];
          var bytes = new Uint8Array(img.height * (bipl >>> 3)),
            bilen = 0;
          if (img["t322"] != null) {
            var tw = img["t322"][0],
              th = img["t323"][0];
            var tx = Math.floor((img.width + tw - 1) / tw);
            var ty = Math.floor((img.height + th - 1) / th);
            var tbuff = new Uint8Array(Math.ceil(tw * th * bipp / 8) | 0);
            console.log("====", tx, ty);
            for (var y = 0; y < ty; y++) for (var x = 0; x < tx; x++) {
              var i = y * tx + x;
              tbuff.fill(0);
              UTIF2.decode._decompress(img, ifds, data, soff[i], bcnt[i], cmpr, tbuff, 0, fo2, tw, th);
              if (cmpr == 6) bytes = tbuff;else UTIF2._copyTile(tbuff, Math.ceil(tw * bipp / 8) | 0, th, bytes, Math.ceil(img.width * bipp / 8) | 0, img.height, Math.ceil(x * tw * bipp / 8) | 0, y * th);
            }
            bilen = bytes.length * 8;
          } else {
            if (soff == null) return;
            var rps = img["t278"] ? img["t278"][0] : img.height;
            rps = Math.min(rps, img.height);
            for (var i = 0; i < soff.length; i++) {
              UTIF2.decode._decompress(img, ifds, data, soff[i], bcnt[i], cmpr, bytes, Math.ceil(bilen / 8) | 0, fo2, img.width, rps);
              bilen += bipl * rps;
            }
            bilen = Math.min(bilen, bytes.length * 8);
          }
          img.data = new Uint8Array(bytes.buffer, 0, Math.ceil(bilen / 8) | 0);
        };
        UTIF2.decode._decompress = function (img, ifds, data, off, len, cmpr, tgt, toff, fo2, w2, h) {
          if (img["t271"] && img["t271"][0] == "Panasonic" && img["t45"] && img["t45"][0] == 6) cmpr = 34316;
          if (false) {} else if (cmpr == 1) for (var j2 = 0; j2 < len; j2++) tgt[toff + j2] = data[off + j2];else if (cmpr == 2) UTIF2.decode._decodeG2(data, off, len, tgt, toff, w2, fo2);else if (cmpr == 3) UTIF2.decode._decodeG3(data, off, len, tgt, toff, w2, fo2, img["t292"] ? (img["t292"][0] & 1) == 1 : false);else if (cmpr == 4) UTIF2.decode._decodeG4(data, off, len, tgt, toff, w2, fo2);else if (cmpr == 5) UTIF2.decode._decodeLZW(data, off, len, tgt, toff, 8);else if (cmpr == 6) UTIF2.decode._decodeOldJPEG(img, data, off, len, tgt, toff);else if (cmpr == 7 || cmpr == 34892) UTIF2.decode._decodeNewJPEG(img, data, off, len, tgt, toff);else if (cmpr == 8 || cmpr == 32946) {
            var src = new Uint8Array(data.buffer, off + 2, len - 6);
            var bin = pako2["inflateRaw"](src);
            if (toff + bin.length <= tgt.length) tgt.set(bin, toff);
          } else if (cmpr == 9) UTIF2.decode._decodeVC5(data, off, len, tgt, toff, img["t33422"]);else if (cmpr == 32767) UTIF2.decode._decodeARW(img, data, off, len, tgt, toff);else if (cmpr == 32773) UTIF2.decode._decodePackBits(data, off, len, tgt, toff);else if (cmpr == 32809) UTIF2.decode._decodeThunder(data, off, len, tgt, toff);else if (cmpr == 34316) UTIF2.decode._decodePanasonic(img, data, off, len, tgt, toff);else if (cmpr == 34713) UTIF2.decode._decodeNikon(img, ifds, data, off, len, tgt, toff);else if (cmpr == 34676) UTIF2.decode._decodeLogLuv32(img, data, off, len, tgt, toff);else log5("Unknown compression", cmpr);
          var bps = img["t258"] ? Math.min(32, img["t258"][0]) : 1;
          var noc = img["t277"] ? img["t277"][0] : 1,
            bpp = bps * noc >>> 3,
            bpl = Math.ceil(bps * noc * w2 / 8);
          if (bps == 16 && !img.isLE && img["t33422"] == null) for (var y = 0; y < h; y++) {
            var roff = toff + y * bpl;
            for (var x = 1; x < bpl; x += 2) {
              var t = tgt[roff + x];
              tgt[roff + x] = tgt[roff + x - 1];
              tgt[roff + x - 1] = t;
            }
          }
          if (img["t317"] && img["t317"][0] == 2) {
            for (var y = 0; y < h; y++) {
              var ntoff = toff + y * bpl;
              if (bps == 16) for (var j2 = bpp; j2 < bpl; j2 += 2) {
                var nv = (tgt[ntoff + j2 + 1] << 8 | tgt[ntoff + j2]) + (tgt[ntoff + j2 - bpp + 1] << 8 | tgt[ntoff + j2 - bpp]);
                tgt[ntoff + j2] = nv & 255;
                tgt[ntoff + j2 + 1] = nv >>> 8 & 255;
              } else if (noc == 3) for (var j2 = 3; j2 < bpl; j2 += 3) {
                tgt[ntoff + j2] = tgt[ntoff + j2] + tgt[ntoff + j2 - 3] & 255;
                tgt[ntoff + j2 + 1] = tgt[ntoff + j2 + 1] + tgt[ntoff + j2 - 2] & 255;
                tgt[ntoff + j2 + 2] = tgt[ntoff + j2 + 2] + tgt[ntoff + j2 - 1] & 255;
              } else for (var j2 = bpp; j2 < bpl; j2++) tgt[ntoff + j2] = tgt[ntoff + j2] + tgt[ntoff + j2 - bpp] & 255;
            }
          }
        };
        UTIF2.decode._decodePanasonic = function (img, data, off, len, tgt, toff) {
          var img_buffer = data.buffer;
          var rawWidth = img["t2"][0];
          var rawHeight = img["t3"][0];
          var bitsPerSample = img["t10"][0];
          var RW2_Format = img["t45"][0];
          var bidx = 0;
          var imageIndex = 0;
          var vpos = 0;
          var byte = 0;
          var arr_a, arr_b;
          var bytes = RW2_Format == 6 ? new Uint32Array(18) : new Uint8Array(16);
          var i,
            j2,
            sh,
            pred = [0, 0],
            nonz = [0, 0],
            isOdd,
            idx = 0,
            pixel_base;
          var row, col, crow;
          var buffer = new Uint8Array(16384);
          var result = new Uint16Array(tgt.buffer);
          function getDataRaw(bits) {
            if (vpos == 0) {
              var arr_a2 = new Uint8Array(img_buffer, off + imageIndex + 8184, 16384 - 8184);
              var arr_b2 = new Uint8Array(img_buffer, off + imageIndex, 8184);
              buffer.set(arr_a2);
              buffer.set(arr_b2, arr_a2.length);
              imageIndex += 16384;
            }
            if (RW2_Format == 5) {
              for (i = 0; i < 16; i++) {
                bytes[i] = buffer[vpos++];
                vpos &= 16383;
              }
            } else {
              vpos = vpos - bits & 131071;
              byte = vpos >> 3 ^ 16368;
              return (buffer[byte] | buffer[byte + 1] << 8) >> (vpos & 7) & ~(-1 << bits);
            }
          }
          function getBufferDataRW6(i2) {
            return buffer[vpos + 15 - i2];
          }
          function readPageRW6() {
            bytes[0] = getBufferDataRW6(0) << 6 | getBufferDataRW6(1) >> 2;
            bytes[1] = ((getBufferDataRW6(1) & 3) << 12 | getBufferDataRW6(2) << 4 | getBufferDataRW6(3) >> 4) & 16383;
            bytes[2] = getBufferDataRW6(3) >> 2 & 3;
            bytes[3] = (getBufferDataRW6(3) & 3) << 8 | getBufferDataRW6(4);
            bytes[4] = getBufferDataRW6(5) << 2 | getBufferDataRW6(6) >> 6;
            bytes[5] = (getBufferDataRW6(6) & 63) << 4 | getBufferDataRW6(7) >> 4;
            bytes[6] = getBufferDataRW6(7) >> 2 & 3;
            bytes[7] = (getBufferDataRW6(7) & 3) << 8 | getBufferDataRW6(8);
            bytes[8] = getBufferDataRW6(9) << 2 & 1020 | getBufferDataRW6(10) >> 6;
            bytes[9] = (getBufferDataRW6(10) << 4 | getBufferDataRW6(11) >> 4) & 1023;
            bytes[10] = getBufferDataRW6(11) >> 2 & 3;
            bytes[11] = (getBufferDataRW6(11) & 3) << 8 | getBufferDataRW6(12);
            bytes[12] = (getBufferDataRW6(13) << 2 & 1020 | getBufferDataRW6(14) >> 6) & 1023;
            bytes[13] = (getBufferDataRW6(14) << 4 | getBufferDataRW6(15) >> 4) & 1023;
            vpos += 16;
            byte = 0;
          }
          function readPageRw6_bps12() {
            bytes[0] = getBufferDataRW6(0) << 4 | getBufferDataRW6(1) >> 4;
            bytes[1] = ((getBufferDataRW6(1) & 15) << 8 | getBufferDataRW6(2)) & 4095;
            bytes[2] = getBufferDataRW6(3) >> 6 & 3;
            bytes[3] = (getBufferDataRW6(3) & 63) << 2 | getBufferDataRW6(4) >> 6;
            bytes[4] = (getBufferDataRW6(4) & 63) << 2 | getBufferDataRW6(5) >> 6;
            bytes[5] = (getBufferDataRW6(5) & 63) << 2 | getBufferDataRW6(6) >> 6;
            bytes[6] = getBufferDataRW6(6) >> 4 & 3;
            bytes[7] = (getBufferDataRW6(6) & 15) << 4 | getBufferDataRW6(7) >> 4;
            bytes[8] = (getBufferDataRW6(7) & 15) << 4 | getBufferDataRW6(8) >> 4;
            bytes[9] = (getBufferDataRW6(8) & 15) << 4 | getBufferDataRW6(9) >> 4;
            bytes[10] = getBufferDataRW6(9) >> 2 & 3;
            bytes[11] = (getBufferDataRW6(9) & 3) << 6 | getBufferDataRW6(10) >> 2;
            bytes[12] = (getBufferDataRW6(10) & 3) << 6 | getBufferDataRW6(11) >> 2;
            bytes[13] = (getBufferDataRW6(11) & 3) << 6 | getBufferDataRW6(12) >> 2;
            bytes[14] = getBufferDataRW6(12) & 3;
            bytes[15] = getBufferDataRW6(13);
            bytes[16] = getBufferDataRW6(14);
            bytes[17] = getBufferDataRW6(15);
            vpos += 16;
            byte = 0;
          }
          function resetPredNonzeros() {
            pred[0] = 0;
            pred[1] = 0;
            nonz[0] = 0;
            nonz[1] = 0;
          }
          if (RW2_Format == 7) {
            throw RW2_Format;
          } else if (RW2_Format == 6) {
            var is12bit = bitsPerSample == 12,
              readPageRw6Fn = is12bit ? readPageRw6_bps12 : readPageRW6,
              pixelsPerBlock = is12bit ? 14 : 11,
              pixelbase0 = is12bit ? 128 : 512,
              pixelbase_compare = is12bit ? 2048 : 8192,
              spix_compare = is12bit ? 16383 : 65535,
              pixel_mask = is12bit ? 4095 : 16383,
              blocksperrow = rawWidth / pixelsPerBlock,
              rowbytes = blocksperrow * 16,
              bufferSize = is12bit ? 18 : 14;
            for (row = 0; row < rawHeight - 15; row += 16) {
              var rowstoread = Math.min(16, rawHeight - row);
              var readlen = rowbytes * rowstoread;
              buffer = new Uint8Array(img_buffer, off + bidx, readlen);
              vpos = 0;
              bidx += readlen;
              for (crow = 0, col = 0; crow < rowstoread; crow++, col = 0) {
                idx = (row + crow) * rawWidth;
                for (var rblock = 0; rblock < blocksperrow; rblock++) {
                  readPageRw6Fn();
                  resetPredNonzeros();
                  sh = 0;
                  pixel_base = 0;
                  for (i = 0; i < pixelsPerBlock; i++) {
                    isOdd = i & 1;
                    if (i % 3 == 2) {
                      var base = byte < bufferSize ? bytes[byte++] : 0;
                      if (base == 3) base = 4;
                      pixel_base = pixelbase0 << base;
                      sh = 1 << base;
                    }
                    var epixel = byte < bufferSize ? bytes[byte++] : 0;
                    if (pred[isOdd]) {
                      epixel *= sh;
                      if (pixel_base < pixelbase_compare && nonz[isOdd] > pixel_base) epixel += nonz[isOdd] - pixel_base;
                      nonz[isOdd] = epixel;
                    } else {
                      pred[isOdd] = epixel;
                      if (epixel) nonz[isOdd] = epixel;else epixel = nonz[isOdd];
                    }
                    result[idx + col++] = epixel - 15 <= spix_compare ? epixel - 15 & spix_compare : epixel + 2147483633 >> 31 & pixel_mask;
                  }
                }
              }
            }
          } else if (RW2_Format == 5) {
            var blockSize = bitsPerSample == 12 ? 10 : 9;
            for (row = 0; row < rawHeight; row++) {
              for (col = 0; col < rawWidth; col += blockSize) {
                getDataRaw(0);
                if (bitsPerSample == 12) {
                  result[idx++] = ((bytes[1] & 15) << 8) + bytes[0];
                  result[idx++] = 16 * bytes[2] + (bytes[1] >> 4);
                  result[idx++] = ((bytes[4] & 15) << 8) + bytes[3];
                  result[idx++] = 16 * bytes[5] + (bytes[4] >> 4);
                  result[idx++] = ((bytes[7] & 15) << 8) + bytes[6];
                  result[idx++] = 16 * bytes[8] + (bytes[7] >> 4);
                  result[idx++] = ((bytes[10] & 15) << 8) + bytes[9];
                  result[idx++] = 16 * bytes[11] + (bytes[10] >> 4);
                  result[idx++] = ((bytes[13] & 15) << 8) + bytes[12];
                  result[idx++] = 16 * bytes[14] + (bytes[13] >> 4);
                } else if (bitsPerSample == 14) {
                  result[idx++] = bytes[0] + ((bytes[1] & 63) << 8);
                  result[idx++] = (bytes[1] >> 6) + 4 * bytes[2] + ((bytes[3] & 15) << 10);
                  result[idx++] = (bytes[3] >> 4) + 16 * bytes[4] + ((bytes[5] & 3) << 12);
                  result[idx++] = ((bytes[5] & 252) >> 2) + (bytes[6] << 6);
                  result[idx++] = bytes[7] + ((bytes[8] & 63) << 8);
                  result[idx++] = (bytes[8] >> 6) + 4 * bytes[9] + ((bytes[10] & 15) << 10);
                  result[idx++] = (bytes[10] >> 4) + 16 * bytes[11] + ((bytes[12] & 3) << 12);
                  result[idx++] = ((bytes[12] & 252) >> 2) + (bytes[13] << 6);
                  result[idx++] = bytes[14] + ((bytes[15] & 63) << 8);
                }
              }
            }
          } else if (RW2_Format == 4) {
            for (row = 0; row < rawHeight; row++) {
              for (col = 0; col < rawWidth; col++) {
                i = col % 14;
                isOdd = i & 1;
                if (i == 0) resetPredNonzeros();
                if (i % 3 == 2) sh = 4 >> 3 - getDataRaw(2);
                if (nonz[isOdd]) {
                  j2 = getDataRaw(8);
                  if (j2 != 0) {
                    pred[isOdd] -= 128 << sh;
                    if (pred[isOdd] < 0 || sh == 4) pred[isOdd] &= ~(-1 << sh);
                    pred[isOdd] += j2 << sh;
                  }
                } else {
                  nonz[isOdd] = getDataRaw(8);
                  if (nonz[isOdd] || i > 11) pred[isOdd] = nonz[isOdd] << 4 | getDataRaw(4);
                }
                result[idx++] = pred[col & 1];
              }
            }
          } else throw RW2_Format;
        };
        UTIF2.decode._decodeVC5 = (function () {
          var x = [1, 0, 1, 0, 2, 2, 1, 1, 3, 7, 1, 2, 5, 25, 1, 3, 6, 48, 1, 4, 6, 54, 1, 5, 7, 111, 1, 8, 7, 99, 1, 6, 7, 105, 12, 0, 7, 107, 1, 7, 8, 209, 20, 0, 8, 212, 1, 9, 8, 220, 1, 10, 9, 393, 1, 11, 9, 394, 32, 0, 9, 416, 1, 12, 9, 427, 1, 13, 10, 887, 1, 18, 10, 784, 1, 14, 10, 790, 1, 15, 10, 835, 60, 0, 10, 852, 1, 16, 10, 885, 1, 17, 11, 1571, 1, 19, 11, 1668, 1, 20, 11, 1669, 100, 0, 11, 1707, 1, 21, 11, 1772, 1, 22, 12, 3547, 1, 29, 12, 3164, 1, 24, 12, 3166, 1, 25, 12, 3140, 1, 23, 12, 3413, 1, 26, 12, 3537, 1, 27, 12, 3539, 1, 28, 13, 7093, 1, 35, 13, 6283, 1, 30, 13, 6331, 1, 31, 13, 6335, 180, 0, 13, 6824, 1, 32, 13, 7072, 1, 33, 13, 7077, 320, 0, 13, 7076, 1, 34, 14, 12565, 1, 36, 14, 12661, 1, 37, 14, 12669, 1, 38, 14, 13651, 1, 39, 14, 14184, 1, 40, 15, 28295, 1, 46, 15, 28371, 1, 47, 15, 25320, 1, 42, 15, 25336, 1, 43, 15, 25128, 1, 41, 15, 27300, 1, 44, 15, 28293, 1, 45, 16, 50259, 1, 48, 16, 50643, 1, 49, 16, 50675, 1, 50, 16, 56740, 1, 53, 16, 56584, 1, 51, 16, 56588, 1, 52, 17, 113483, 1, 61, 17, 113482, 1, 60, 17, 101285, 1, 55, 17, 101349, 1, 56, 17, 109205, 1, 57, 17, 109207, 1, 58, 17, 100516, 1, 54, 17, 113171, 1, 59, 18, 202568, 1, 62, 18, 202696, 1, 63, 18, 218408, 1, 64, 18, 218412, 1, 65, 18, 226340, 1, 66, 18, 226356, 1, 67, 18, 226358, 1, 68, 19, 402068, 1, 69, 19, 405138, 1, 70, 19, 405394, 1, 71, 19, 436818, 1, 72, 19, 436826, 1, 73, 19, 452714, 1, 75, 19, 452718, 1, 76, 19, 452682, 1, 74, 20, 804138, 1, 77, 20, 810279, 1, 78, 20, 810790, 1, 79, 20, 873638, 1, 80, 20, 873654, 1, 81, 20, 905366, 1, 82, 20, 905430, 1, 83, 20, 905438, 1, 84, 21, 1608278, 1, 85, 21, 1620557, 1, 86, 21, 1621582, 1, 87, 21, 1621583, 1, 88, 21, 1747310, 1, 89, 21, 1810734, 1, 90, 21, 1810735, 1, 91, 21, 1810863, 1, 92, 21, 1810879, 1, 93, 22, 3621725, 1, 99, 22, 3621757, 1, 100, 22, 3241112, 1, 94, 22, 3494556, 1, 95, 22, 3494557, 1, 96, 22, 3494622, 1, 97, 22, 3494623, 1, 98, 23, 6482227, 1, 102, 23, 6433117, 1, 101, 23, 6989117, 1, 103, 23, 6989119, 1, 105, 23, 6989118, 1, 104, 23, 7243449, 1, 106, 23, 7243512, 1, 107, 24, 13978233, 1, 111, 24, 12964453, 1, 109, 24, 12866232, 1, 108, 24, 14486897, 1, 113, 24, 13978232, 1, 110, 24, 14486896, 1, 112, 24, 14487026, 1, 114, 24, 14487027, 1, 115, 25, 25732598, 1, 225, 25, 25732597, 1, 189, 25, 25732596, 1, 188, 25, 25732595, 1, 203, 25, 25732594, 1, 202, 25, 25732593, 1, 197, 25, 25732592, 1, 207, 25, 25732591, 1, 169, 25, 25732590, 1, 223, 25, 25732589, 1, 159, 25, 25732522, 1, 235, 25, 25732579, 1, 152, 25, 25732575, 1, 192, 25, 25732489, 1, 179, 25, 25732573, 1, 201, 25, 25732472, 1, 172, 25, 25732576, 1, 149, 25, 25732488, 1, 178, 25, 25732566, 1, 120, 25, 25732571, 1, 219, 25, 25732577, 1, 150, 25, 25732487, 1, 127, 25, 25732506, 1, 211, 25, 25732548, 1, 125, 25, 25732588, 1, 158, 25, 25732486, 1, 247, 25, 25732467, 1, 238, 25, 25732508, 1, 163, 25, 25732552, 1, 228, 25, 25732603, 1, 183, 25, 25732513, 1, 217, 25, 25732587, 1, 168, 25, 25732520, 1, 122, 25, 25732484, 1, 128, 25, 25732562, 1, 249, 25, 25732505, 1, 187, 25, 25732504, 1, 186, 25, 25732483, 1, 136, 25, 25928905, 1, 181, 25, 25732560, 1, 255, 25, 25732500, 1, 230, 25, 25732482, 1, 135, 25, 25732555, 1, 233, 25, 25732568, 1, 222, 25, 25732583, 1, 145, 25, 25732481, 1, 134, 25, 25732586, 1, 167, 25, 25732521, 1, 248, 25, 25732518, 1, 209, 25, 25732480, 1, 243, 25, 25732512, 1, 216, 25, 25732509, 1, 164, 25, 25732547, 1, 140, 25, 25732479, 1, 157, 25, 25732544, 1, 239, 25, 25732574, 1, 191, 25, 25732564, 1, 251, 25, 25732478, 1, 156, 25, 25732546, 1, 139, 25, 25732498, 1, 242, 25, 25732557, 1, 133, 25, 25732477, 1, 162, 25, 25732515, 1, 213, 25, 25732584, 1, 165, 25, 25732514, 1, 212, 25, 25732476, 1, 227, 25, 25732494, 1, 198, 25, 25732531, 1, 236, 25, 25732530, 1, 234, 25, 25732529, 1, 117, 25, 25732528, 1, 215, 25, 25732527, 1, 124, 25, 25732526, 1, 123, 25, 25732525, 1, 254, 25, 25732524, 1, 253, 25, 25732523, 1, 148, 25, 25732570, 1, 218, 25, 25732580, 1, 146, 25, 25732581, 1, 147, 25, 25732569, 1, 224, 25, 25732533, 1, 143, 25, 25732540, 1, 184, 25, 25732541, 1, 185, 25, 25732585, 1, 166, 25, 25732556, 1, 132, 25, 25732485, 1, 129, 25, 25732563, 1, 250, 25, 25732578, 1, 151, 25, 25732501, 1, 119, 25, 25732502, 1, 193, 25, 25732536, 1, 176, 25, 25732496, 1, 245, 25, 25732553, 1, 229, 25, 25732516, 1, 206, 25, 25732582, 1, 144, 25, 25732517, 1, 208, 25, 25732558, 1, 137, 25, 25732543, 1, 241, 25, 25732466, 1, 237, 25, 25732507, 1, 190, 25, 25732542, 1, 240, 25, 25732551, 1, 131, 25, 25732554, 1, 232, 25, 25732565, 1, 252, 25, 25732475, 1, 171, 25, 25732493, 1, 205, 25, 25732492, 1, 204, 25, 25732491, 1, 118, 25, 25732490, 1, 214, 25, 25928904, 1, 180, 25, 25732549, 1, 126, 25, 25732602, 1, 182, 25, 25732539, 1, 175, 25, 25732545, 1, 141, 25, 25732559, 1, 138, 25, 25732537, 1, 177, 25, 25732534, 1, 153, 25, 25732503, 1, 194, 25, 25732606, 1, 160, 25, 25732567, 1, 121, 25, 25732538, 1, 174, 25, 25732497, 1, 246, 25, 25732550, 1, 130, 25, 25732572, 1, 200, 25, 25732474, 1, 170, 25, 25732511, 1, 221, 25, 25732601, 1, 196, 25, 25732532, 1, 142, 25, 25732519, 1, 210, 25, 25732495, 1, 199, 25, 25732605, 1, 155, 25, 25732535, 1, 154, 25, 25732499, 1, 244, 25, 25732510, 1, 220, 25, 25732600, 1, 195, 25, 25732607, 1, 161, 25, 25732604, 1, 231, 25, 25732473, 1, 173, 25, 25732599, 1, 226, 26, 51465122, 1, 116, 26, 51465123, 0, 1],
            o,
            C2,
            k2,
            P2 = [3, 3, 3, 3, 2, 2, 2, 1, 1, 1],
            V2 = 24576,
            ar2 = 16384,
            H2 = 8192,
            az = ar2 | H2;
          function d(t) {
            var E = t[1],
              h = t[0][E >>> 3] >>> 7 - (E & 7) & 1;
            t[1]++;
            return h;
          }
          function ag(t, E) {
            if (o == null) {
              o = {};
              for (var h = 0; h < x.length; h += 4) o[x[h + 1]] = x.slice(h, h + 4);
            }
            var L2 = d(t),
              g2 = o[L2];
            while (g2 == null) {
              L2 = L2 << 1 | d(t);
              g2 = o[L2];
            }
            var n = g2[3];
            if (n != 0) n = d(t) == 0 ? n : -n;
            E[0] = g2[2];
            E[1] = n;
          }
          function m2(t, E) {
            for (var h = 0; h < E; h++) {
              if ((t & 1) == 1) t++;
              t = t >>> 1;
            }
            return t;
          }
          function A2(t, E) {
            return t >> E;
          }
          function O2(t, E, h, L2, g2, n) {
            E[h] = A2(A2(11 * t[g2] - 4 * t[g2 + n] + t[g2 + n + n] + 4, 3) + t[L2], 1);
            E[h + n] = A2(A2(5 * t[g2] + 4 * t[g2 + n] - t[g2 + n + n] + 4, 3) - t[L2], 1);
          }
          function J2(t, E, h, L2, g2, n) {
            var W2 = t[g2 - n] - t[g2 + n],
              j2 = t[g2],
              $2 = t[L2];
            E[h] = A2(A2(W2 + 4, 3) + j2 + $2, 1);
            E[h + n] = A2(A2(-W2 + 4, 3) + j2 - $2, 1);
          }
          function y(t, E, h, L2, g2, n) {
            E[h] = A2(A2(5 * t[g2] + 4 * t[g2 - n] - t[g2 - n - n] + 4, 3) + t[L2], 1);
            E[h + n] = A2(A2(11 * t[g2] - 4 * t[g2 - n] + t[g2 - n - n] + 4, 3) - t[L2], 1);
          }
          function q2(t) {
            t = t < 0 ? 0 : t > 4095 ? 4095 : t;
            t = k2[t] >>> 2;
            return t;
          }
          function av(t, E, h, L2, g2, n) {
            L2 = new Uint16Array(L2.buffer);
            var W2 = Date.now(),
              j2 = UTIF2._binBE,
              $2 = E + h,
              r,
              u2,
              X2,
              I2,
              ax,
              a3,
              R2,
              ai2,
              aa,
              ap,
              ah,
              ae2,
              aD,
              al,
              i,
              aE,
              T,
              B2;
            E += 4;
            var a5 = n[0] == 1;
            while (E < $2) {
              var S2 = j2.readShort(t, E),
                s3 = j2.readUshort(t, E + 2);
              E += 4;
              if (S2 == 12) r = s3;else if (S2 == 20) u2 = s3;else if (S2 == 21) X2 = s3;else if (S2 == 48) I2 = s3;else if (S2 == 53) ax = s3;else if (S2 == 35) a3 = s3;else if (S2 == 62) R2 = s3;else if (S2 == 101) ai2 = s3;else if (S2 == 109) aa = s3;else if (S2 == 84) ap = s3;else if (S2 == 106) ah = s3;else if (S2 == 107) ae2 = s3;else if (S2 == 108) aD = s3;else if (S2 == 102) al = s3;else if (S2 == 104) i = s3;else if (S2 == 105) aE = s3;else {
                var F2 = S2 < 0 ? -S2 : S2,
                  D = F2 & 65280,
                  _2 = 0;
                if (F2 & az) {
                  if (F2 & H2) {
                    _2 = s3 & 65535;
                    _2 += (F2 & 255) << 16;
                  } else {
                    _2 = s3 & 65535;
                  }
                }
                if ((F2 & V2) == V2) {
                  if (T == null) {
                    T = [];
                    for (var M2 = 0; M2 < 4; M2++) T[M2] = new Int16Array((u2 >>> 1) * (X2 >>> 1));
                    B2 = new Int16Array((u2 >>> 1) * (X2 >>> 1));
                    C2 = new Int16Array(1024);
                    for (var M2 = 0; M2 < 1024; M2++) {
                      var aG = M2 - 512,
                        p2 = Math.abs(aG),
                        r = Math.floor(768 * p2 * p2 * p2 / (255 * 255 * 255)) + p2;
                      C2[M2] = Math.sign(aG) * r;
                    }
                    k2 = new Uint16Array(4096);
                    var aA = (1 << 16) - 1;
                    for (var M2 = 0; M2 < 4096; M2++) {
                      var at2 = M2,
                        a1 = aA * (Math.pow(113, at2 / 4095) - 1) / 112;
                      k2[M2] = Math.min(a1, aA);
                    }
                  }
                  var w2 = T[R2],
                    v2 = m2(u2, 1 + P2[I2]),
                    N2 = m2(X2, 1 + P2[I2]);
                  if (I2 == 0) {
                    for (var b2 = 0; b2 < N2; b2++) for (var G2 = 0; G2 < v2; G2++) {
                      var c = E + (b2 * v2 + G2) * 2;
                      w2[b2 * (u2 >>> 1) + G2] = t[c] << 8 | t[c + 1];
                    }
                  } else {
                    var a7 = [t, E * 8],
                      a4 = [],
                      ay = 0,
                      aw = v2 * N2,
                      f2 = [0, 0],
                      Q2 = 0,
                      s3 = 0;
                    while (ay < aw) {
                      ag(a7, f2);
                      Q2 = f2[0];
                      s3 = f2[1];
                      while (Q2 > 0) {
                        a4[ay++] = s3;
                        Q2--;
                      }
                    }
                    var l = (I2 - 1) % 3,
                      aF = l != 1 ? v2 : 0,
                      a2 = l != 0 ? N2 : 0;
                    for (var b2 = 0; b2 < N2; b2++) {
                      var af = (b2 + a2) * (u2 >>> 1) + aF,
                        au = b2 * v2;
                      for (var G2 = 0; G2 < v2; G2++) w2[af + G2] = C2[a4[au + G2] + 512] * ax;
                    }
                    if (l == 2) {
                      var i = u2 >>> 1,
                        an2 = v2 * 2,
                        a9 = N2 * 2;
                      for (var b2 = 0; b2 < N2; b2++) {
                        for (var G2 = 0; G2 < an2; G2++) {
                          var M2 = b2 * 2 * i + G2,
                            a = b2 * i + G2,
                            e = N2 * i + a;
                          if (b2 == 0) O2(w2, B2, M2, e, a, i);else if (b2 == N2 - 1) y(w2, B2, M2, e, a, i);else J2(w2, B2, M2, e, a, i);
                        }
                      }
                      var Z2 = w2;
                      w2 = B2;
                      B2 = Z2;
                      for (var b2 = 0; b2 < a9; b2++) {
                        for (var G2 = 0; G2 < v2; G2++) {
                          var M2 = b2 * i + 2 * G2,
                            a = b2 * i + G2,
                            e = v2 + a;
                          if (G2 == 0) O2(w2, B2, M2, e, a, 1);else if (G2 == v2 - 1) y(w2, B2, M2, e, a, 1);else J2(w2, B2, M2, e, a, 1);
                        }
                      }
                      var Z2 = w2;
                      w2 = B2;
                      B2 = Z2;
                      var aC = [],
                        aB = 2 - ~~((I2 - 1) / 3);
                      for (var K2 = 0; K2 < 3; K2++) aC[K2] = aa >> 14 - K2 * 2 & 3;
                      var a6 = aC[aB];
                      if (a6 != 0) for (var b2 = 0; b2 < a9; b2++) for (var G2 = 0; G2 < an2; G2++) {
                        var M2 = b2 * i + G2;
                        w2[M2] = w2[M2] << a6;
                      }
                    }
                  }
                  if (I2 == 9 && R2 == 3) {
                    var a8 = T[0],
                      ab = T[1],
                      aq = T[2],
                      as2 = T[3];
                    for (var b2 = 0; b2 < X2; b2 += 2) for (var G2 = 0; G2 < u2; G2 += 2) {
                      var U2 = b2 * u2 + G2,
                        c = (b2 >>> 1) * (u2 >>> 1) + (G2 >>> 1),
                        z2 = a8[c],
                        ao2 = ab[c] - 2048,
                        ak = aq[c] - 2048,
                        ad = as2[c] - 2048,
                        aj = (ao2 << 1) + z2,
                        a0 = (ak << 1) + z2,
                        aH = z2 + ad,
                        am = z2 - ad;
                      if (a5) {
                        L2[U2] = q2(aH);
                        L2[U2 + 1] = q2(a0);
                        L2[U2 + u2] = q2(aj);
                        L2[U2 + u2 + 1] = q2(am);
                      } else {
                        L2[U2] = q2(aj);
                        L2[U2 + 1] = q2(aH);
                        L2[U2 + u2] = q2(am);
                        L2[U2 + u2 + 1] = q2(a0);
                      }
                    }
                  }
                  E += _2 * 4;
                } else if (F2 == 16388) {
                  E += _2 * 4;
                } else if (D == 8192 || D == 8448 || D == 9216) {} else throw F2.toString(16);
              }
            }
            console.log(Date.now() - W2);
          }
          return av;
        })();
        UTIF2.decode._decodeLogLuv32 = function (img, data, off, len, tgt, toff) {
          var w2 = img.width,
            qw = w2 * 4;
          var io2 = 0,
            out = new Uint8Array(qw);
          while (io2 < len) {
            var oo2 = 0;
            while (oo2 < qw) {
              var c = data[off + io2];
              io2++;
              if (c < 128) {
                for (var j2 = 0; j2 < c; j2++) out[oo2 + j2] = data[off + io2 + j2];
                oo2 += c;
                io2 += c;
              } else {
                c = c - 126;
                for (var j2 = 0; j2 < c; j2++) out[oo2 + j2] = data[off + io2];
                oo2 += c;
                io2++;
              }
            }
            for (var x = 0; x < w2; x++) {
              tgt[toff + 0] = out[x];
              tgt[toff + 1] = out[x + w2];
              tgt[toff + 2] = out[x + w2 * 2];
              tgt[toff + 4] = out[x + w2 * 3];
              toff += 6;
            }
          }
        };
        UTIF2.decode._ljpeg_diff = function (data, prm, huff) {
          var getbithuff = UTIF2.decode._getbithuff;
          var len, diff;
          len = getbithuff(data, prm, huff[0], huff);
          diff = getbithuff(data, prm, len, 0);
          if ((diff & 1 << len - 1) == 0) diff -= (1 << len) - 1;
          return diff;
        };