UTIF2.decode._decodeARW = function (img, inp, off, src_length, tgt, toff) {
          var raw_width = img["t256"][0],
            height = img["t257"][0],
            tiff_bps = img["t258"][0];
          var bin = img.isLE ? UTIF2._binLE : UTIF2._binBE;
          var arw2 = raw_width * height == src_length || raw_width * height * 1.5 == src_length;
          if (!arw2) {
            height += 8;
            var prm = [off, 0, 0, 0];
            var huff = new Uint16Array(32770);
            var tab = [3857, 3856, 3599, 3342, 3085, 2828, 2571, 2314, 2057, 1800, 1543, 1286, 1029, 772, 771, 768, 514, 513];
            var i,
              c,
              n,
              col,
              row,
              sum = 0;
            var ljpeg_diff = UTIF2.decode._ljpeg_diff;
            huff[0] = 15;
            for (n = i = 0; i < 18; i++) {
              var lim = 32768 >>> (tab[i] >>> 8);
              for (var c = 0; c < lim; c++) huff[++n] = tab[i];
            }
            for (col = raw_width; col--;) for (row = 0; row < height + 1; row += 2) {
              if (row == height) row = 1;
              sum += ljpeg_diff(inp, prm, huff);
              if (row < height) {
                var clr = sum & 4095;
                UTIF2.decode._putsF(tgt, (row * raw_width + col) * tiff_bps, clr << 16 - tiff_bps);
              }
            }
            return;
          }
          if (raw_width * height * 1.5 == src_length) {
            for (var i = 0; i < src_length; i += 3) {
              var b0 = inp[off + i + 0],
                b1 = inp[off + i + 1],
                b2 = inp[off + i + 2];
              tgt[toff + i] = b1 << 4 | b0 >>> 4;
              tgt[toff + i + 1] = b0 << 4 | b2 >>> 4;
              tgt[toff + i + 2] = b2 << 4 | b1 >>> 4;
            }
            return;
          }
          var pix = new Uint16Array(16);
          var row, col, val, max, min, imax, imin, sh, bit, i, dp;
          var data = new Uint8Array(raw_width + 1);
          for (row = 0; row < height; row++) {
            for (var j2 = 0; j2 < raw_width; j2++) data[j2] = inp[off++];
            for (dp = 0, col = 0; col < raw_width - 30; dp += 16) {
              max = 2047 & (val = bin.readUint(data, dp));
              min = 2047 & val >>> 11;
              imax = 15 & val >>> 22;
              imin = 15 & val >>> 26;
              for (sh = 0; sh < 4 && 128 << sh <= max - min; sh++);
              for (bit = 30, i = 0; i < 16; i++) if (i == imax) pix[i] = max;else if (i == imin) pix[i] = min;else {
                pix[i] = ((bin.readUshort(data, dp + (bit >> 3)) >>> (bit & 7) & 127) << sh) + min;
                if (pix[i] > 2047) pix[i] = 2047;
                bit += 7;
              }
              for (i = 0; i < 16; i++, col += 2) {
                var clr = pix[i] << 1;
                UTIF2.decode._putsF(tgt, (row * raw_width + col) * tiff_bps, clr << 16 - tiff_bps);
              }
              col -= col & 1 ? 1 : 31;
            }
          }
        };
        UTIF2.decode._decodeNikon = function (img, imgs, data, off, src_length, tgt, toff) {
          var nikon_tree = [[0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 4, 3, 6, 2, 7, 1, 0, 8, 9, 11, 10, 12], [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 57, 90, 56, 39, 22, 5, 4, 3, 2, 1, 0, 11, 12, 12], [0, 0, 1, 4, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10, 11, 12], [0, 0, 1, 4, 3, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 6, 4, 7, 8, 3, 9, 2, 1, 0, 10, 11, 12, 13, 14], [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 8, 92, 75, 58, 41, 7, 6, 5, 4, 3, 2, 1, 0, 13, 14], [0, 0, 1, 4, 2, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 7, 6, 8, 5, 9, 4, 10, 3, 11, 12, 2, 0, 1, 13, 14]];
          var raw_width = img["t256"][0],
            height = img["t257"][0],
            tiff_bps = img["t258"][0];
          var tree = 0,
            split = 0;
          var make_decoder = UTIF2.decode._make_decoder;
          var getbithuff = UTIF2.decode._getbithuff;
          var mn2 = imgs[0].exifIFD.makerNote,
            md = mn2["t150"] ? mn2["t150"] : mn2["t140"],
            mdo = 0;
          var ver0 = md[mdo++],
            ver1 = md[mdo++];
          if (ver0 == 73 || ver1 == 88) mdo += 2110;
          if (ver0 == 70) tree = 2;
          if (tiff_bps == 14) tree += 3;
          var vpred = [[0, 0], [0, 0]],
            bin = img.isLE ? UTIF2._binLE : UTIF2._binBE;
          for (var i = 0; i < 2; i++) for (var j2 = 0; j2 < 2; j2++) {
            vpred[i][j2] = bin.readShort(md, mdo);
            mdo += 2;
          }
          var max = 1 << tiff_bps & 32767,
            step = 0;
          var csize = bin.readShort(md, mdo);
          mdo += 2;
          if (csize > 1) step = Math.floor(max / (csize - 1));
          if (ver0 == 68 && ver1 == 32 && step > 0) split = bin.readShort(md, 562);
          var i;
          var row, col;
          var len, shl, diff;
          var min_v = 0;
          var hpred = [0, 0];
          var huff = make_decoder(nikon_tree[tree]);
          var prm = [off, 0, 0, 0];
          for (min_v = row = 0; row < height; row++) {
            if (split && row == split) {
              huff = make_decoder(nikon_tree[tree + 1]);
            }
            for (col = 0; col < raw_width; col++) {
              i = getbithuff(data, prm, huff[0], huff);
              len = i & 15;
              shl = i >>> 4;
              diff = (getbithuff(data, prm, len - shl, 0) << 1) + 1 << shl >>> 1;
              if ((diff & 1 << len - 1) == 0) diff -= (1 << len) - (shl == 0 ? 1 : 0);
              if (col < 2) hpred[col] = vpred[row & 1][col] += diff;else hpred[col & 1] += diff;
              var clr = Math.min(Math.max(hpred[col & 1], 0), (1 << tiff_bps) - 1);
              var bti = (row * raw_width + col) * tiff_bps;
              UTIF2.decode._putsF(tgt, bti, clr << 16 - tiff_bps);
            }
          }
        };
        UTIF2.decode._putsF = function (dt2, pos, val) {
          val = val << 8 - (pos & 7);
          var o = pos >>> 3;
          dt2[o] |= val >>> 16;
          dt2[o + 1] |= val >>> 8;
          dt2[o + 2] |= val;
        };
        UTIF2.decode._getbithuff = function (data, prm, nbits, huff) {
          var zero_after_ff = 0;
          var get_byte = UTIF2.decode._get_byte;
          var c;
          var off = prm[0],
            bitbuf = prm[1],
            vbits = prm[2],
            reset = prm[3];
          if (nbits == 0 || vbits < 0) return 0;
          while (!reset && vbits < nbits && (c = data[off++]) != -1 && !(reset = zero_after_ff && c == 255 && data[off++])) {
            bitbuf = (bitbuf << 8) + c;
            vbits += 8;
          }
          c = bitbuf << 32 - vbits >>> 32 - nbits;
          if (huff) {
            vbits -= huff[c + 1] >>> 8;
            c = huff[c + 1] & 255;
          } else vbits -= nbits;
          if (vbits < 0) throw "e";
          prm[0] = off;
          prm[1] = bitbuf;
          prm[2] = vbits;
          prm[3] = reset;
          return c;
        };
        UTIF2.decode._make_decoder = function (source) {
          var max, len, h, i, j2;
          var huff = [];
          for (max = 16; max != 0 && !source[max]; max--);
          var si2 = 17;
          huff[0] = max;
          for (h = len = 1; len <= max; len++) for (i = 0; i < source[len]; i++, ++si2) for (j2 = 0; j2 < 1 << max - len; j2++) if (h <= 1 << max) huff[h++] = len << 8 | source[si2];
          return huff;
        };
        UTIF2.decode._decodeNewJPEG = function (img, data, off, len, tgt, toff) {
          len = Math.min(len, data.length - off);
          var tables = img["t347"],
            tlen = tables ? tables.length : 0,
            buff = new Uint8Array(tlen + len);
          if (tables) {
            var SOI = 216,
              EOI2 = 217,
              boff = 0;
            for (var i = 0; i < tlen - 1; i++) {
              if (tables[i] == 255 && tables[i + 1] == EOI2) break;
              buff[boff++] = tables[i];
            }
            var byte1 = data[off],
              byte2 = data[off + 1];
            if (byte1 != 255 || byte2 != SOI) {
              buff[boff++] = byte1;
              buff[boff++] = byte2;
            }
            for (var i = 2; i < len; i++) buff[boff++] = data[off + i];
          } else for (var i = 0; i < len; i++) buff[i] = data[off + i];
          if (img["t262"][0] == 32803 || img["t259"][0] == 7 && img["t262"][0] == 34892) {
            var bps = img["t258"][0];
            var out = UTIF2.LosslessJpegDecode(buff),
              olen = out.length;
            if (false) {} else if (bps == 16) {
              if (img.isLE) for (var i = 0; i < olen; i++) {
                tgt[toff + (i << 1)] = out[i] & 255;
                tgt[toff + (i << 1) + 1] = out[i] >>> 8;
              } else for (var i = 0; i < olen; i++) {
                tgt[toff + (i << 1)] = out[i] >>> 8;
                tgt[toff + (i << 1) + 1] = out[i] & 255;
              }
            } else if (bps == 14 || bps == 12 || bps == 10) {
              var rst = 16 - bps;
              for (var i = 0; i < olen; i++) UTIF2.decode._putsF(tgt, i * bps, out[i] << rst);
            } else if (bps == 8) {
              for (var i = 0; i < olen; i++) tgt[toff + i] = out[i];
            } else throw new Error("unsupported bit depth " + bps);
          } else {
            var parser = new UTIF2.JpegDecoder();
            parser.parse(buff);
            var decoded = parser.getData({
              "width": parser.width,
              "height": parser.height,
              "forceRGB": true,
              "isSourcePDF": false
            });
            for (var i = 0; i < decoded.length; i++) tgt[toff + i] = decoded[i];
          }
          if (img["t262"][0] == 6) img["t262"][0] = 2;
        };
        UTIF2.decode._decodeOldJPEGInit = function (img, data, off, len) {
          var SOI = 216,
            EOI2 = 217,
            DQT = 219,
            DHT = 196,
            DRI = 221,
            SOF0 = 192,
            SOS2 = 218;
          var joff = 0,
            soff = 0,
            tables,
            sosMarker2,
            isTiled = false,
            i,
            j2,
            k2;
          var jpgIchgFmt = img["t513"],
            jifoff = jpgIchgFmt ? jpgIchgFmt[0] : 0;
          var jpgIchgFmtLen = img["t514"],
            jiflen = jpgIchgFmtLen ? jpgIchgFmtLen[0] : 0;
          var soffTag = img["t324"] || img["t273"] || jpgIchgFmt;
          var ycbcrss = img["t530"],
            ssx = 0,
            ssy = 0;
          var spp = img["t277"] ? img["t277"][0] : 1;
          var jpgresint = img["t515"];
          if (soffTag) {
            soff = soffTag[0];
            isTiled = soffTag.length > 1;
          }
          if (!isTiled) {
            if (data[off] == 255 && data[off + 1] == SOI) return {
              jpegOffset: off
            };
            if (jpgIchgFmt != null) {
              if (data[off + jifoff] == 255 && data[off + jifoff + 1] == SOI) joff = off + jifoff;else log5("JPEGInterchangeFormat does not point to SOI");
              if (jpgIchgFmtLen == null) log5("JPEGInterchangeFormatLength field is missing");else if (jifoff >= soff || jifoff + jiflen <= soff) log5("JPEGInterchangeFormatLength field value is invalid");
              if (joff != null) return {
                jpegOffset: joff
              };
            }
          }
          if (ycbcrss != null) {
            ssx = ycbcrss[0];
            ssy = ycbcrss[1];
          }
          if (jpgIchgFmt != null) {
            if (jpgIchgFmtLen != null) if (jiflen >= 2 && jifoff + jiflen <= soff) {
              if (data[off + jifoff + jiflen - 2] == 255 && data[off + jifoff + jiflen - 1] == SOI) tables = new Uint8Array(jiflen - 2);else tables = new Uint8Array(jiflen);
              for (i = 0; i < tables.length; i++) tables[i] = data[off + jifoff + i];
              log5("Incorrect JPEG interchange format: using JPEGInterchangeFormat offset to derive tables");
            } else log5("JPEGInterchangeFormat+JPEGInterchangeFormatLength > offset to first strip or tile");
          }
          if (tables == null) {
            var ooff = 0,
              out = [];
            out[ooff++] = 255;
            out[ooff++] = SOI;
            var qtables = img["t519"];
            if (qtables == null) throw new Error("JPEGQTables tag is missing");
            for (i = 0; i < qtables.length; i++) {
              out[ooff++] = 255;
              out[ooff++] = DQT;
              out[ooff++] = 0;
              out[ooff++] = 67;
              out[ooff++] = i;
              for (j2 = 0; j2 < 64; j2++) out[ooff++] = data[off + qtables[i] + j2];
            }
            for (k2 = 0; k2 < 2; k2++) {
              var htables = img[k2 == 0 ? "t520" : "t521"];
              if (htables == null) throw new Error((k2 == 0 ? "JPEGDCTables" : "JPEGACTables") + " tag is missing");
              for (i = 0; i < htables.length; i++) {
                out[ooff++] = 255;
                out[ooff++] = DHT;
                var nc = 19;
                for (j2 = 0; j2 < 16; j2++) nc += data[off + htables[i] + j2];
                out[ooff++] = nc >>> 8;
                out[ooff++] = nc & 255;
                out[ooff++] = i | k2 << 4;
                for (j2 = 0; j2 < 16; j2++) out[ooff++] = data[off + htables[i] + j2];
                for (j2 = 0; j2 < nc; j2++) out[ooff++] = data[off + htables[i] + 16 + j2];
              }
            }
            out[ooff++] = 255;
            out[ooff++] = SOF0;
            out[ooff++] = 0;
            out[ooff++] = 8 + 3 * spp;
            out[ooff++] = 8;
            out[ooff++] = img.height >>> 8 & 255;
            out[ooff++] = img.height & 255;
            out[ooff++] = img.width >>> 8 & 255;
            out[ooff++] = img.width & 255;
            out[ooff++] = spp;
            if (spp == 1) {
              out[ooff++] = 1;
              out[ooff++] = 17;
              out[ooff++] = 0;
            } else for (i = 0; i < 3; i++) {
              out[ooff++] = i + 1;
              out[ooff++] = i != 0 ? 17 : (ssx & 15) << 4 | ssy & 15;
              out[ooff++] = i;
            }
            if (jpgresint != null && jpgresint[0] != 0) {
              out[ooff++] = 255;
              out[ooff++] = DRI;
              out[ooff++] = 0;
              out[ooff++] = 4;
              out[ooff++] = jpgresint[0] >>> 8 & 255;
              out[ooff++] = jpgresint[0] & 255;
            }
            tables = new Uint8Array(out);
          }
          var sofpos = -1;
          i = 0;
          while (i < tables.length - 1) {
            if (tables[i] == 255 && tables[i + 1] == SOF0) {
              sofpos = i;
              break;
            }
            i++;
          }
          if (sofpos == -1) {
            var tmptab = new Uint8Array(tables.length + 10 + 3 * spp);
            tmptab.set(tables);
            var tmpoff = tables.length;
            sofpos = tables.length;
            tables = tmptab;
            tables[tmpoff++] = 255;
            tables[tmpoff++] = SOF0;
            tables[tmpoff++] = 0;
            tables[tmpoff++] = 8 + 3 * spp;
            tables[tmpoff++] = 8;
            tables[tmpoff++] = img.height >>> 8 & 255;
            tables[tmpoff++] = img.height & 255;
            tables[tmpoff++] = img.width >>> 8 & 255;
            tables[tmpoff++] = img.width & 255;
            tables[tmpoff++] = spp;
            if (spp == 1) {
              tables[tmpoff++] = 1;
              tables[tmpoff++] = 17;
              tables[tmpoff++] = 0;
            } else for (i = 0; i < 3; i++) {
              tables[tmpoff++] = i + 1;
              tables[tmpoff++] = i != 0 ? 17 : (ssx & 15) << 4 | ssy & 15;
              tables[tmpoff++] = i;
            }
          }
          if (data[soff] == 255 && data[soff + 1] == SOS2) {
            var soslen = data[soff + 2] << 8 | data[soff + 3];
            sosMarker2 = new Uint8Array(soslen + 2);
            sosMarker2[0] = data[soff];
            sosMarker2[1] = data[soff + 1];
            sosMarker2[2] = data[soff + 2];
            sosMarker2[3] = data[soff + 3];
            for (i = 0; i < soslen - 2; i++) sosMarker2[i + 4] = data[soff + i + 4];
          } else {
            sosMarker2 = new Uint8Array(2 + 6 + 2 * spp);
            var sosoff = 0;
            sosMarker2[sosoff++] = 255;
            sosMarker2[sosoff++] = SOS2;
            sosMarker2[sosoff++] = 0;
            sosMarker2[sosoff++] = 6 + 2 * spp;
            sosMarker2[sosoff++] = spp;
            if (spp == 1) {
              sosMarker2[sosoff++] = 1;
              sosMarker2[sosoff++] = 0;
            } else for (i = 0; i < 3; i++) {
              sosMarker2[sosoff++] = i + 1;
              sosMarker2[sosoff++] = i << 4 | i;
            }
            sosMarker2[sosoff++] = 0;
            sosMarker2[sosoff++] = 63;
            sosMarker2[sosoff++] = 0;
          }
          return {
            jpegOffset: off,
            tables,
            sosMarker: sosMarker2,
            sofPosition: sofpos
          };
        };
        UTIF2.decode._decodeOldJPEG = function (img, data, off, len, tgt, toff) {
          var i, dlen, tlen, buff, buffoff;
          var jpegData = UTIF2.decode._decodeOldJPEGInit(img, data, off, len);
          if (jpegData.jpegOffset != null) {
            dlen = off + len - jpegData.jpegOffset;
            buff = new Uint8Array(dlen);
            for (i = 0; i < dlen; i++) buff[i] = data[jpegData.jpegOffset + i];
          } else {
            tlen = jpegData.tables.length;
            buff = new Uint8Array(tlen + jpegData.sosMarker.length + len + 2);
            buff.set(jpegData.tables);
            buffoff = tlen;
            buff[jpegData.sofPosition + 5] = img.height >>> 8 & 255;
            buff[jpegData.sofPosition + 6] = img.height & 255;
            buff[jpegData.sofPosition + 7] = img.width >>> 8 & 255;
            buff[jpegData.sofPosition + 8] = img.width & 255;
            if (data[off] != 255 || data[off + 1] != SOS) {
              buff.set(jpegData.sosMarker, buffoff);
              buffoff += sosMarker.length;
            }
            for (i = 0; i < len; i++) buff[buffoff++] = data[off + i];
            buff[buffoff++] = 255;
            buff[buffoff++] = EOI;
          }
          var parser = new UTIF2.JpegDecoder();
          parser.parse(buff);
          var decoded = parser.getData({
            "width": parser.width,
            "height": parser.height,
            "forceRGB": true,
            "isSourcePDF": false
          });
          for (var i = 0; i < decoded.length; i++) tgt[toff + i] = decoded[i];
          if (img["t262"] && img["t262"][0] == 6) img["t262"][0] = 2;
        };
        UTIF2.decode._decodePackBits = function (data, off, len, tgt, toff) {
          var sa = new Int8Array(data.buffer),
            ta = new Int8Array(tgt.buffer),
            lim = off + len;
          while (off < lim) {
            var n = sa[off];
            off++;
            if (n >= 0 && n < 128) for (var i = 0; i < n + 1; i++) {
              ta[toff] = sa[off];
              toff++;
              off++;
            }
            if (n >= -127 && n < 0) {
              for (var i = 0; i < -n + 1; i++) {
                ta[toff] = sa[off];
                toff++;
              }
              off++;
            }
          }
          return toff;
        };
        UTIF2.decode._decodeThunder = function (data, off, len, tgt, toff) {
          var d2 = [0, 1, 0, -1],
            d3 = [0, 1, 2, 3, 0, -3, -2, -1];
          var lim = off + len,
            qoff = toff * 2,
            px = 0;
          while (off < lim) {
            var b2 = data[off],
              msk = b2 >>> 6,
              n = b2 & 63;
            off++;
            if (msk == 3) {
              px = n & 15;
              tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
              qoff++;
            }
            if (msk == 0) for (var i = 0; i < n; i++) {
              tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
              qoff++;
            }
            if (msk == 2) for (var i = 0; i < 2; i++) {
              var d = n >>> 3 * (1 - i) & 7;
              if (d != 4) {
                px += d3[d];
                tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
                qoff++;
              }
            }
            if (msk == 1) for (var i = 0; i < 3; i++) {
              var d = n >>> 2 * (2 - i) & 3;
              if (d != 2) {
                px += d2[d];
                tgt[qoff >>> 1] |= px << 4 * (1 - qoff & 1);
                qoff++;
              }
            }
          }
        };
        UTIF2.decode._dmap = {
          "1": 0,
          "011": 1,
          "000011": 2,
          "0000011": 3,
          "010": -1,
          "000010": -2,
          "0000010": -3
        };
        UTIF2.decode._lens = (function () {
          var addKeys = function (lens, arr, i0, inc) {
            for (var i = 0; i < arr.length; i++) lens[arr[i]] = i0 + i * inc;
          };
          var termW = "00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100";
          var termB = "0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111";
          var makeW = "11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011";
          var makeB = "0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101";
          var makeA = "00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111";
          termW = termW.split(",");
          termB = termB.split(",");
          makeW = makeW.split(",");
          makeB = makeB.split(",");
          makeA = makeA.split(",");
          var lensW = {},
            lensB = {};
          addKeys(lensW, termW, 0, 1);
          addKeys(lensW, makeW, 64, 64);
          addKeys(lensW, makeA, 1792, 64);
          addKeys(lensB, termB, 0, 1);
          addKeys(lensB, makeB, 64, 64);
          addKeys(lensB, makeA, 1792, 64);
          return [lensW, lensB];
        })();
        UTIF2.decode._decodeG4 = function (data, off, slen, tgt, toff, w2, fo2) {
          var U2 = UTIF2.decode,
            boff = off << 3,
            len = 0,
            wrd = "";
          var line = [],
            pline = [];
          for (var i = 0; i < w2; i++) pline.push(0);
          pline = U2._makeDiff(pline);
          var a0 = 0,
            a1 = 0,
            a2 = 0,
            b1 = 0,
            b2 = 0,
            clr = 0;
          var y = 0,
            mode = "",
            toRead = 0;
          var bipl = Math.ceil(w2 / 8) * 8;
          while (boff >>> 3 < off + slen) {
            b1 = U2._findDiff(pline, a0 + (a0 == 0 ? 0 : 1), 1 - clr), b2 = U2._findDiff(pline, b1, clr);
            var bit = 0;
            if (fo2 == 1) bit = data[boff >>> 3] >>> 7 - (boff & 7) & 1;
            if (fo2 == 2) bit = data[boff >>> 3] >>> (boff & 7) & 1;
            boff++;
            wrd += bit;
            if (mode == "H") {
              if (U2._lens[clr][wrd] != null) {
                var dl = U2._lens[clr][wrd];
                wrd = "";
                len += dl;
                if (dl < 64) {
                  U2._addNtimes(line, len, clr);
                  a0 += len;
                  clr = 1 - clr;
                  len = 0;
                  toRead--;
                  if (toRead == 0) mode = "";
                }
              }
            } else {
              if (wrd == "0001") {
                wrd = "";
                U2._addNtimes(line, b2 - a0, clr);
                a0 = b2;
              }
              if (wrd == "001") {
                wrd = "";
                mode = "H";
                toRead = 2;
              }
              if (U2._dmap[wrd] != null) {
                a1 = b1 + U2._dmap[wrd];
                U2._addNtimes(line, a1 - a0, clr);
                a0 = a1;
                wrd = "";
                clr = 1 - clr;
              }
            }
            if (line.length == w2 && mode == "") {
              U2._writeBits(line, tgt, toff * 8 + y * bipl);
              clr = 0;
              y++;
              a0 = 0;
              pline = U2._makeDiff(line);
              line = [];
            }
          }
        };
        UTIF2.decode._findDiff = function (line, x, clr) {
          for (var i = 0; i < line.length; i += 2) if (line[i] >= x && line[i + 1] == clr) return line[i];
        };
        UTIF2.decode._makeDiff = function (line) {
          var out = [];
          if (line[0] == 1) out.push(0, 1);
          for (var i = 1; i < line.length; i++) if (line[i - 1] != line[i]) out.push(i, line[i]);
          out.push(line.length, 0, line.length, 1);
          return out;
        };
        UTIF2.decode._decodeG2 = function (data, off, slen, tgt, toff, w2, fo2) {
          var U2 = UTIF2.decode,
            boff = off << 3,
            len = 0,
            wrd = "";
          var line = [];
          var clr = 0;
          var y = 0;
          var bipl = Math.ceil(w2 / 8) * 8;
          while (boff >>> 3 < off + slen) {
            var bit = 0;
            if (fo2 == 1) bit = data[boff >>> 3] >>> 7 - (boff & 7) & 1;
            if (fo2 == 2) bit = data[boff >>> 3] >>> (boff & 7) & 1;
            boff++;
            wrd += bit;
            len = U2._lens[clr][wrd];
            if (len != null) {
              U2._addNtimes(line, len, clr);
              wrd = "";
              if (len < 64) clr = 1 - clr;
              if (line.length == w2) {
                U2._writeBits(line, tgt, toff * 8 + y * bipl);
                line = [];
                y++;
                clr = 0;
                if ((boff & 7) != 0) boff += 8 - (boff & 7);
                if (len >= 64) boff += 8;
              }
            }
          }
        };
        UTIF2.decode._decodeG3 = function (data, off, slen, tgt, toff, w2, fo2, twoDim) {
          var U2 = UTIF2.decode,
            boff = off << 3,
            len = 0,
            wrd = "";
          var line = [],
            pline = [];
          for (var i = 0; i < w2; i++) line.push(0);
          var a0 = 0,
            a1 = 0,
            a2 = 0,
            b1 = 0,
            b2 = 0,
            clr = 0;
          var y = -1,
            mode = "",
            toRead = 0,
            is1D = true;
          var bipl = Math.ceil(w2 / 8) * 8;
          while (boff >>> 3 < off + slen) {
            b1 = U2._findDiff(pline, a0 + (a0 == 0 ? 0 : 1), 1 - clr), b2 = U2._findDiff(pline, b1, clr);
            var bit = 0;
            if (fo2 == 1) bit = data[boff >>> 3] >>> 7 - (boff & 7) & 1;
            if (fo2 == 2) bit = data[boff >>> 3] >>> (boff & 7) & 1;
            boff++;
            wrd += bit;
            if (is1D) {
              if (U2._lens[clr][wrd] != null) {
                var dl = U2._lens[clr][wrd];
                wrd = "";
                len += dl;
                if (dl < 64) {
                  U2._addNtimes(line, len, clr);
                  clr = 1 - clr;
                  len = 0;
                }
              }
            } else {
              if (mode == "H") {
                if (U2._lens[clr][wrd] != null) {
                  var dl = U2._lens[clr][wrd];
                  wrd = "";
                  len += dl;
                  if (dl < 64) {
                    U2._addNtimes(line, len, clr);
                    a0 += len;
                    clr = 1 - clr;
                    len = 0;
                    toRead--;
                    if (toRead == 0) mode = "";
                  }
                }
              } else {
                if (wrd == "0001") {
                  wrd = "";
                  U2._addNtimes(line, b2 - a0, clr);
                  a0 = b2;
                }
                if (wrd == "001") {
                  wrd = "";
                  mode = "H";
                  toRead = 2;
                }
                if (U2._dmap[wrd] != null) {
                  a1 = b1 + U2._dmap[wrd];
                  U2._addNtimes(line, a1 - a0, clr);
                  a0 = a1;
                  wrd = "";
                  clr = 1 - clr;
                }
              }
            }
            if (wrd.endsWith("000000000001")) {
              if (y >= 0) U2._writeBits(line, tgt, toff * 8 + y * bipl);
              if (twoDim) {
                if (fo2 == 1) is1D = (data[boff >>> 3] >>> 7 - (boff & 7) & 1) == 1;
                if (fo2 == 2) is1D = (data[boff >>> 3] >>> (boff & 7) & 1) == 1;
                boff++;
              }
              wrd = "";
              clr = 0;
              y++;
              a0 = 0;
              pline = U2._makeDiff(line);
              line = [];
            }
          }
          if (line.length == w2) U2._writeBits(line, tgt, toff * 8 + y * bipl);
        };
        UTIF2.decode._addNtimes = function (arr, n, val) {
          for (var i = 0; i < n; i++) arr.push(val);
        };
        UTIF2.decode._writeBits = function (bits, tgt, boff) {
          for (var i = 0; i < bits.length; i++) tgt[boff + i >>> 3] |= bits[i] << 7 - (boff + i & 7);
        };
        UTIF2.decode._decodeLZW = UTIF2.decode._decodeLZW = (function () {
          var e,
            U2,
            Z2,
            u2,
            K2 = 0,
            V2 = 0,
            g2 = 0,
            N2 = 0,
            O2 = function () {
              var S2 = e >>> 3,
                A2 = U2[S2] << 16 | U2[S2 + 1] << 8 | U2[S2 + 2],
                j2 = A2 >>> 24 - (e & 7) - V2 & (1 << V2) - 1;
              e += V2;
              return j2;
            },
            h = new Uint32Array(4096 * 4),
            w2 = 0,
            m2 = function (S2) {
              if (S2 == w2) return;
              w2 = S2;
              g2 = 1 << S2;
              N2 = g2 + 1;
              for (var A2 = 0; A2 < N2 + 1; A2++) {
                h[4 * A2] = h[4 * A2 + 3] = A2;
                h[4 * A2 + 1] = 65535;
                h[4 * A2 + 2] = 1;
              }
            },
            i = function (S2) {
              V2 = S2 + 1;
              K2 = N2 + 1;
            },
            D = function (S2) {
              var A2 = S2 << 2,
                j2 = h[A2 + 2],
                a = u2 + j2 - 1;
              while (A2 != 65535) {
                Z2[a--] = h[A2];
                A2 = h[A2 + 1];
              }
              u2 += j2;
            },
            L2 = function (S2, A2) {
              var j2 = K2 << 2,
                a = S2 << 2;
              h[j2] = h[(A2 << 2) + 3];
              h[j2 + 1] = a;
              h[j2 + 2] = h[a + 2] + 1;
              h[j2 + 3] = h[a + 3];
              K2++;
              if (K2 + 1 == 1 << V2 && V2 != 12) V2++;
            },
            T = function (S2, A2, j2, a, n, q2) {
              e = A2 << 3;
              U2 = S2;
              Z2 = a;
              u2 = n;
              var B2 = A2 + j2 << 3,
                _2 = 0,
                t = 0;
              m2(q2);
              i(q2);
              while (e < B2 && (_2 = O2()) != N2) {
                if (_2 == g2) {
                  i(q2);
                  _2 = O2();
                  if (_2 == N2) break;
                  D(_2);
                } else {
                  if (_2 < K2) {
                    D(_2);
                    L2(t, _2);
                  } else {
                    L2(t, t);
                    D(K2 - 1);
                  }
                }
                t = _2;
              }
              return u2;
            };
          return T;
        })();
        UTIF2.tags = {};