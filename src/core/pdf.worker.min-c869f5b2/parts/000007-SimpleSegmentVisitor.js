class SimpleSegmentVisitor {
  onPageInformation(e) {
    this.currentPageInfo = e;
    const t = e.width + 7 >> 3,
      a = new Uint8ClampedArray(t * e.height);
    e.defaultPixelValue && a.fill(255);
    this.buffer = a;
  }
  drawBitmap(e, t) {
    const a = this.currentPageInfo,
      r = e.width,
      i = e.height,
      n = a.width + 7 >> 3,
      s = a.combinationOperatorOverride ? e.combinationOperator : a.combinationOperator,
      o = this.buffer,
      c = 128 >> (7 & e.x);
    let l,
      h,
      u,
      d,
      f = e.y * n + (e.x >> 3);
    switch (s) {
      case 0:
        for (l = 0; l < i; l++) {
          u = c;
          d = f;
          for (h = 0; h < r; h++) {
            t[l][h] && (o[d] |= u);
            u >>= 1;
            if (!u) {
              u = 128;
              d++;
            }
          }
          f += n;
        }
        break;
      case 2:
        for (l = 0; l < i; l++) {
          u = c;
          d = f;
          for (h = 0; h < r; h++) {
            t[l][h] && (o[d] ^= u);
            u >>= 1;
            if (!u) {
              u = 128;
              d++;
            }
          }
          f += n;
        }
        break;
      default:
        throw new Jbig2Error(`operator ${s} is not supported`);
    }
  }
  onImmediateGenericRegion(e, t, a, r) {
    const i = e.info,
      n = new DecodingContext(t, a, r),
      s = decodeBitmap(e.mmr, i.width, i.height, e.template, e.prediction, null, e.at, n);
    this.drawBitmap(i, s);
  }
  onImmediateLosslessGenericRegion() {
    this.onImmediateGenericRegion(...arguments);
  }
  onSymbolDictionary(e, t, a, r, i, n) {
    let s, o;
    if (e.huffman) {
      s = function getSymbolDictionaryHuffmanTables(e, t, a) {
        let r,
          i,
          n,
          s,
          o = 0;
        switch (e.huffmanDHSelector) {
          case 0:
          case 1:
            r = getStandardTable(e.huffmanDHSelector + 4);
            break;
          case 3:
            r = getCustomHuffmanTable(o, t, a);
            o++;
            break;
          default:
            throw new Jbig2Error("invalid Huffman DH selector");
        }
        switch (e.huffmanDWSelector) {
          case 0:
          case 1:
            i = getStandardTable(e.huffmanDWSelector + 2);
            break;
          case 3:
            i = getCustomHuffmanTable(o, t, a);
            o++;
            break;
          default:
            throw new Jbig2Error("invalid Huffman DW selector");
        }
        if (e.bitmapSizeSelector) {
          n = getCustomHuffmanTable(o, t, a);
          o++;
        } else n = getStandardTable(1);
        s = e.aggregationInstancesSelector ? getCustomHuffmanTable(o, t, a) : getStandardTable(1);
        return {
          tableDeltaHeight: r,
          tableDeltaWidth: i,
          tableBitmapSize: n,
          tableAggregateInstances: s
        };
      }(e, a, this.customTables);
      o = new Reader(r, i, n);
    }
    let c = this.symbols;
    c || (this.symbols = c = {});
    const l = [];
    for (const e of a) {
      const t = c[e];
      t && l.push(...t);
    }
    const h = new DecodingContext(r, i, n);
    c[t] = function decodeSymbolDictionary(e, t, a, r, i, n, s, o, c, l, h, u) {
      if (e && t) throw new Jbig2Error("symbol refinement with Huffman is not supported");
      const d = [];
      let f = 0,
        g = log2(a.length + r);
      const p = h.decoder,
        m = h.contextCache;
      let b, y;
      if (e) {
        b = getStandardTable(1);
        y = [];
        g = Math.max(g, 1);
      }
      for (; d.length < r;) {
        f += e ? n.tableDeltaHeight.decode(u) : decodeInteger(m, "IADH", p);
        let r = 0,
          i = 0;
        const b = e ? y.length : 0;
        for (;;) {
          const b = e ? n.tableDeltaWidth.decode(u) : decodeInteger(m, "IADW", p);
          if (null === b) break;
          r += b;
          i += r;
          let w;
          if (t) {
            const i = decodeInteger(m, "IAAI", p);
            if (i > 1) w = decodeTextRegion(e, t, r, f, 0, i, 1, a.concat(d), g, 0, 0, 1, 0, n, c, l, h, 0, u);else {
              const e = decodeIAID(m, p, g),
                t = decodeInteger(m, "IARDX", p),
                i = decodeInteger(m, "IARDY", p);
              w = decodeRefinement(r, f, c, e < a.length ? a[e] : d[e - a.length], t, i, !1, l, h);
            }
            d.push(w);
          } else if (e) y.push(r);else {
            w = decodeBitmap(!1, r, f, s, !1, null, o, h);
            d.push(w);
          }
        }
        if (e && !t) {
          const e = n.tableBitmapSize.decode(u);
          u.byteAlign();
          let t;
          if (0 === e) t = readUncompressedBitmap(u, i, f);else {
            const a = u.end,
              r = u.position + e;
            u.end = r;
            t = decodeMMRBitmap(u, i, f, !1);
            u.end = a;
            u.position = r;
          }
          const a = y.length;
          if (b === a - 1) d.push(t);else {
            let e,
              r,
              i,
              n,
              s,
              o = 0;
            for (e = b; e < a; e++) {
              n = y[e];
              i = o + n;
              s = [];
              for (r = 0; r < f; r++) s.push(t[r].subarray(o, i));
              d.push(s);
              o = i;
            }
          }
        }
      }
      const w = [],
        x = [];
      let S,
        k,
        C = !1;
      const v = a.length + r;
      for (; x.length < v;) {
        let t = e ? b.decode(u) : decodeInteger(m, "IAEX", p);
        for (; t--;) x.push(C);
        C = !C;
      }
      for (S = 0, k = a.length; S < k; S++) x[S] && w.push(a[S]);
      for (let e = 0; e < r; S++, e++) x[S] && w.push(d[e]);
      return w;
    }(e.huffman, e.refinement, l, e.numberOfNewSymbols, e.numberOfExportedSymbols, s, e.template, e.at, e.refinementTemplate, e.refinementAt, h, o);
  }
  onImmediateTextRegion(e, t, a, r, i) {
    const n = e.info;
    let s, o;
    const c = this.symbols,
      l = [];
    for (const e of t) {
      const t = c[e];
      t && l.push(...t);
    }
    const h = log2(l.length);
    if (e.huffman) {
      o = new Reader(a, r, i);
      s = function getTextRegionHuffmanTables(e, t, a, r, i) {
        const n = [];
        for (let e = 0; e <= 34; e++) {
          const t = i.readBits(4);
          n.push(new HuffmanLine([e, t, 0, 0]));
        }
        const s = new HuffmanTable(n, !1);
        n.length = 0;
        for (let e = 0; e < r;) {
          const t = s.decode(i);
          if (t >= 32) {
            let a, r, s;
            switch (t) {
              case 32:
                if (0 === e) throw new Jbig2Error("no previous value in symbol ID table");
                r = i.readBits(2) + 3;
                a = n[e - 1].prefixLength;
                break;
              case 33:
                r = i.readBits(3) + 3;
                a = 0;
                break;
              case 34:
                r = i.readBits(7) + 11;
                a = 0;
                break;
              default:
                throw new Jbig2Error("invalid code length in symbol ID table");
            }
            for (s = 0; s < r; s++) {
              n.push(new HuffmanLine([e, a, 0, 0]));
              e++;
            }
          } else {
            n.push(new HuffmanLine([e, t, 0, 0]));
            e++;
          }
        }
        i.byteAlign();
        const o = new HuffmanTable(n, !1);
        let c,
          l,
          h,
          u = 0;
        switch (e.huffmanFS) {
          case 0:
          case 1:
            c = getStandardTable(e.huffmanFS + 6);
            break;
          case 3:
            c = getCustomHuffmanTable(u, t, a);
            u++;
            break;
          default:
            throw new Jbig2Error("invalid Huffman FS selector");
        }
        switch (e.huffmanDS) {
          case 0:
          case 1:
          case 2:
            l = getStandardTable(e.huffmanDS + 8);
            break;
          case 3:
            l = getCustomHuffmanTable(u, t, a);
            u++;
            break;
          default:
            throw new Jbig2Error("invalid Huffman DS selector");
        }
        switch (e.huffmanDT) {
          case 0:
          case 1:
          case 2:
            h = getStandardTable(e.huffmanDT + 11);
            break;
          case 3:
            h = getCustomHuffmanTable(u, t, a);
            u++;
            break;
          default:
            throw new Jbig2Error("invalid Huffman DT selector");
        }
        if (e.refinement) throw new Jbig2Error("refinement with Huffman is not supported");
        return {
          symbolIDTable: o,
          tableFirstS: c,
          tableDeltaS: l,
          tableDeltaT: h
        };
      }(e, t, this.customTables, l.length, o);
    }
    const u = new DecodingContext(a, r, i),
      d = decodeTextRegion(e.huffman, e.refinement, n.width, n.height, e.defaultPixelValue, e.numberOfSymbolInstances, e.stripSize, l, h, e.transposed, e.dsOffset, e.referenceCorner, e.combinationOperator, s, e.refinementTemplate, e.refinementAt, u, e.logStripSize, o);
    this.drawBitmap(n, d);
  }
  onImmediateLosslessTextRegion() {
    this.onImmediateTextRegion(...arguments);
  }
  onPatternDictionary(e, t, a, r, i) {
    let n = this.patterns;
    n || (this.patterns = n = {});
    const s = new DecodingContext(a, r, i);
    n[t] = function decodePatternDictionary(e, t, a, r, i, n) {
      const s = [];
      if (!e) {
        s.push({
          x: -t,
          y: 0
        });
        0 === i && s.push({
          x: -3,
          y: -1
        }, {
          x: 2,
          y: -2
        }, {
          x: -2,
          y: -2
        });
      }
      const o = decodeBitmap(e, (r + 1) * t, a, i, !1, null, s, n),
        c = [];
      for (let e = 0; e <= r; e++) {
        const r = [],
          i = t * e,
          n = i + t;
        for (let e = 0; e < a; e++) r.push(o[e].subarray(i, n));
        c.push(r);
      }
      return c;
    }(e.mmr, e.patternWidth, e.patternHeight, e.maxPatternIndex, e.template, s);
  }
  onImmediateHalftoneRegion(e, t, a, r, i) {
    const n = this.patterns[t[0]],
      s = e.info,
      o = new DecodingContext(a, r, i),
      c = function decodeHalftoneRegion(e, t, a, r, i, n, s, o, c, l, h, u, d, f, g) {
        if (s) throw new Jbig2Error("skip is not supported");
        if (0 !== o) throw new Jbig2Error(`operator "${o}" is not supported in halftone region`);
        const p = [];
        let m, b, y;
        for (m = 0; m < i; m++) {
          y = new Uint8Array(r);
          n && y.fill(n);
          p.push(y);
        }
        const w = t.length,
          x = t[0],
          S = x[0].length,
          k = x.length,
          C = log2(w),
          v = [];
        if (!e) {
          v.push({
            x: a <= 1 ? 3 : 2,
            y: -1
          });
          0 === a && v.push({
            x: -3,
            y: -1
          }, {
            x: 2,
            y: -2
          }, {
            x: -2,
            y: -2
          });
        }
        const F = [];
        let T, O, M, D, R, N, E, L, _, j, U;
        e && (T = new Reader(g.data, g.start, g.end));
        for (m = C - 1; m >= 0; m--) {
          O = e ? decodeMMRBitmap(T, c, l, !0) : decodeBitmap(!1, c, l, a, !1, null, v, g);
          F[m] = O;
        }
        for (M = 0; M < l; M++) for (D = 0; D < c; D++) {
          R = 0;
          N = 0;
          for (b = C - 1; b >= 0; b--) {
            R ^= F[b][M][D];
            N |= R << b;
          }
          E = t[N];
          L = h + M * f + D * d >> 8;
          _ = u + M * d - D * f >> 8;
          if (L >= 0 && L + S <= r && _ >= 0 && _ + k <= i) for (m = 0; m < k; m++) {
            U = p[_ + m];
            j = E[m];
            for (b = 0; b < S; b++) U[L + b] |= j[b];
          } else {
            let e, t;
            for (m = 0; m < k; m++) {
              t = _ + m;
              if (!(t < 0 || t >= i)) {
                U = p[t];
                j = E[m];
                for (b = 0; b < S; b++) {
                  e = L + b;
                  e >= 0 && e < r && (U[e] |= j[b]);
                }
              }
            }
          }
        }
        return p;
      }(e.mmr, n, e.template, s.width, s.height, e.defaultPixelValue, e.enableSkip, e.combinationOperator, e.gridWidth, e.gridHeight, e.gridOffsetX, e.gridOffsetY, e.gridVectorX, e.gridVectorY, o);
    this.drawBitmap(s, c);
  }
  onImmediateLosslessHalftoneRegion() {
    this.onImmediateHalftoneRegion(...arguments);
  }
  onTables(e, t, a, r) {
    let i = this.customTables;
    i || (this.customTables = i = {});
    i[e] = function decodeTablesSegment(e, t, a) {
      const r = e[t],
        i = 4294967295 & readUint32(e, t + 1),
        n = 4294967295 & readUint32(e, t + 5),
        s = new Reader(e, t + 9, a),
        o = 1 + (r >> 1 & 7),
        c = 1 + (r >> 4 & 7),
        l = [];
      let h,
        u,
        d = i;
      do {
        h = s.readBits(o);
        u = s.readBits(c);
        l.push(new HuffmanLine([d, h, u, 0]));
        d += 1 << u;
      } while (d < n);
      h = s.readBits(o);
      l.push(new HuffmanLine([i - 1, h, 32, 0, "lower"]));
      h = s.readBits(o);
      l.push(new HuffmanLine([n, h, 32, 0]));
      if (1 & r) {
        h = s.readBits(o);
        l.push(new HuffmanLine([h, 0]));
      }
      return new HuffmanTable(l, !1);
    }(t, a, r);
  }
}
class HuffmanLine {
  constructor(e) {
    if (2 === e.length) {
      this.isOOB = !0;
      this.rangeLow = 0;
      this.prefixLength = e[0];
      this.rangeLength = 0;
      this.prefixCode = e[1];
      this.isLowerRange = !1;
    } else {
      this.isOOB = !1;
      this.rangeLow = e[0];
      this.prefixLength = e[1];
      this.rangeLength = e[2];
      this.prefixCode = e[3];
      this.isLowerRange = "lower" === e[4];
    }
  }
}
class HuffmanTreeNode {
  constructor(e) {
    this.children = [];
    if (e) {
      this.isLeaf = !0;
      this.rangeLength = e.rangeLength;
      this.rangeLow = e.rangeLow;
      this.isLowerRange = e.isLowerRange;
      this.isOOB = e.isOOB;
    } else this.isLeaf = !1;
  }
  buildTree(e, t) {
    const a = e.prefixCode >> t & 1;
    if (t <= 0) this.children[a] = new HuffmanTreeNode(e);else {
      let r = this.children[a];
      r || (this.children[a] = r = new HuffmanTreeNode(null));
      r.buildTree(e, t - 1);
    }
  }
  decodeNode(e) {
    if (this.isLeaf) {
      if (this.isOOB) return null;
      const t = e.readBits(this.rangeLength);
      return this.rangeLow + (this.isLowerRange ? -t : t);
    }
    const t = this.children[e.readBit()];
    if (!t) throw new Jbig2Error("invalid Huffman data");
    return t.decodeNode(e);
  }
}
class HuffmanTable {
  constructor(e, t) {
    t || this.assignPrefixCodes(e);
    this.rootNode = new HuffmanTreeNode(null);
    for (let t = 0, a = e.length; t < a; t++) {
      const a = e[t];
      a.prefixLength > 0 && this.rootNode.buildTree(a, a.prefixLength - 1);
    }
  }
  decode(e) {
    return this.rootNode.decodeNode(e);
  }
  assignPrefixCodes(e) {
    const t = e.length;
    let a = 0;
    for (let r = 0; r < t; r++) a = Math.max(a, e[r].prefixLength);
    const r = new Uint32Array(a + 1);
    for (let a = 0; a < t; a++) r[e[a].prefixLength]++;
    let i,
      n,
      s,
      o = 1,
      c = 0;
    r[0] = 0;
    for (; o <= a;) {
      c = c + r[o - 1] << 1;
      i = c;
      n = 0;
      for (; n < t;) {
        s = e[n];
        if (s.prefixLength === o) {
          s.prefixCode = i;
          i++;
        }
        n++;
      }
      o++;
    }
  }
}
const Za = {};
function getStandardTable(e) {
  let t,
    a = Za[e];
  if (a) return a;
  switch (e) {
    case 1:
      t = [[0, 1, 4, 0], [16, 2, 8, 2], [272, 3, 16, 6], [65808, 3, 32, 7]];
      break;
    case 2:
      t = [[0, 1, 0, 0], [1, 2, 0, 2], [2, 3, 0, 6], [3, 4, 3, 14], [11, 5, 6, 30], [75, 6, 32, 62], [6, 63]];
      break;
    case 3:
      t = [[-256, 8, 8, 254], [0, 1, 0, 0], [1, 2, 0, 2], [2, 3, 0, 6], [3, 4, 3, 14], [11, 5, 6, 30], [-257, 8, 32, 255, "lower"], [75, 7, 32, 126], [6, 62]];
      break;
    case 4:
      t = [[1, 1, 0, 0], [2, 2, 0, 2], [3, 3, 0, 6], [4, 4, 3, 14], [12, 5, 6, 30], [76, 5, 32, 31]];
      break;
    case 5:
      t = [[-255, 7, 8, 126], [1, 1, 0, 0], [2, 2, 0, 2], [3, 3, 0, 6], [4, 4, 3, 14], [12, 5, 6, 30], [-256, 7, 32, 127, "lower"], [76, 6, 32, 62]];
      break;
    case 6:
      t = [[-2048, 5, 10, 28], [-1024, 4, 9, 8], [-512, 4, 8, 9], [-256, 4, 7, 10], [-128, 5, 6, 29], [-64, 5, 5, 30], [-32, 4, 5, 11], [0, 2, 7, 0], [128, 3, 7, 2], [256, 3, 8, 3], [512, 4, 9, 12], [1024, 4, 10, 13], [-2049, 6, 32, 62, "lower"], [2048, 6, 32, 63]];
      break;
    case 7:
      t = [[-1024, 4, 9, 8], [-512, 3, 8, 0], [-256, 4, 7, 9], [-128, 5, 6, 26], [-64, 5, 5, 27], [-32, 4, 5, 10], [0, 4, 5, 11], [32, 5, 5, 28], [64, 5, 6, 29], [128, 4, 7, 12], [256, 3, 8, 1], [512, 3, 9, 2], [1024, 3, 10, 3], [-1025, 5, 32, 30, "lower"], [2048, 5, 32, 31]];
      break;
    case 8:
      t = [[-15, 8, 3, 252], [-7, 9, 1, 508], [-5, 8, 1, 253], [-3, 9, 0, 509], [-2, 7, 0, 124], [-1, 4, 0, 10], [0, 2, 1, 0], [2, 5, 0, 26], [3, 6, 0, 58], [4, 3, 4, 4], [20, 6, 1, 59], [22, 4, 4, 11], [38, 4, 5, 12], [70, 5, 6, 27], [134, 5, 7, 28], [262, 6, 7, 60], [390, 7, 8, 125], [646, 6, 10, 61], [-16, 9, 32, 510, "lower"], [1670, 9, 32, 511], [2, 1]];
      break;
    case 9:
      t = [[-31, 8, 4, 252], [-15, 9, 2, 508], [-11, 8, 2, 253], [-7, 9, 1, 509], [-5, 7, 1, 124], [-3, 4, 1, 10], [-1, 3, 1, 2], [1, 3, 1, 3], [3, 5, 1, 26], [5, 6, 1, 58], [7, 3, 5, 4], [39, 6, 2, 59], [43, 4, 5, 11], [75, 4, 6, 12], [139, 5, 7, 27], [267, 5, 8, 28], [523, 6, 8, 60], [779, 7, 9, 125], [1291, 6, 11, 61], [-32, 9, 32, 510, "lower"], [3339, 9, 32, 511], [2, 0]];
      break;
    case 10:
      t = [[-21, 7, 4, 122], [-5, 8, 0, 252], [-4, 7, 0, 123], [-3, 5, 0, 24], [-2, 2, 2, 0], [2, 5, 0, 25], [3, 6, 0, 54], [4, 7, 0, 124], [5, 8, 0, 253], [6, 2, 6, 1], [70, 5, 5, 26], [102, 6, 5, 55], [134, 6, 6, 56], [198, 6, 7, 57], [326, 6, 8, 58], [582, 6, 9, 59], [1094, 6, 10, 60], [2118, 7, 11, 125], [-22, 8, 32, 254, "lower"], [4166, 8, 32, 255], [2, 2]];
      break;
    case 11:
      t = [[1, 1, 0, 0], [2, 2, 1, 2], [4, 4, 0, 12], [5, 4, 1, 13], [7, 5, 1, 28], [9, 5, 2, 29], [13, 6, 2, 60], [17, 7, 2, 122], [21, 7, 3, 123], [29, 7, 4, 124], [45, 7, 5, 125], [77, 7, 6, 126], [141, 7, 32, 127]];
      break;
    case 12:
      t = [[1, 1, 0, 0], [2, 2, 0, 2], [3, 3, 1, 6], [5, 5, 0, 28], [6, 5, 1, 29], [8, 6, 1, 60], [10, 7, 0, 122], [11, 7, 1, 123], [13, 7, 2, 124], [17, 7, 3, 125], [25, 7, 4, 126], [41, 8, 5, 254], [73, 8, 32, 255]];
      break;
    case 13:
      t = [[1, 1, 0, 0], [2, 3, 0, 4], [3, 4, 0, 12], [4, 5, 0, 28], [5, 4, 1, 13], [7, 3, 3, 5], [15, 6, 1, 58], [17, 6, 2, 59], [21, 6, 3, 60], [29, 6, 4, 61], [45, 6, 5, 62], [77, 7, 6, 126], [141, 7, 32, 127]];
      break;
    case 14:
      t = [[-2, 3, 0, 4], [-1, 3, 0, 5], [0, 1, 0, 0], [1, 3, 0, 6], [2, 3, 0, 7]];
      break;
    case 15:
      t = [[-24, 7, 4, 124], [-8, 6, 2, 60], [-4, 5, 1, 28], [-2, 4, 0, 12], [-1, 3, 0, 4], [0, 1, 0, 0], [1, 3, 0, 5], [2, 4, 0, 13], [3, 5, 1, 29], [5, 6, 2, 61], [9, 7, 4, 125], [-25, 7, 32, 126, "lower"], [25, 7, 32, 127]];
      break;
    default:
      throw new Jbig2Error(`standard table B.${e} does not exist`);
  }
  for (let e = 0, a = t.length; e < a; e++) t[e] = new HuffmanLine(t[e]);
  a = new HuffmanTable(t, !0);
  Za[e] = a;
  return a;
}
class Reader {
  constructor(e, t, a) {
    this.data = e;
    this.start = t;
    this.end = a;
    this.position = t;
    this.shift = -1;
    this.currentByte = 0;
  }
  readBit() {
    if (this.shift < 0) {
      if (this.position >= this.end) throw new Jbig2Error("end of data while reading bit");
      this.currentByte = this.data[this.position++];
      this.shift = 7;
    }
    const e = this.currentByte >> this.shift & 1;
    this.shift--;
    return e;
  }
  readBits(e) {
    let t,
      a = 0;
    for (t = e - 1; t >= 0; t--) a |= this.readBit() << t;
    return a;
  }
  byteAlign() {
    this.shift = -1;
  }
  next() {
    return this.position >= this.end ? -1 : this.data[this.position++];
  }
}
function getCustomHuffmanTable(e, t, a) {
  let r = 0;
  for (let i = 0, n = t.length; i < n; i++) {
    const n = a[t[i]];
    if (n) {
      if (e === r) return n;
      r++;
    }
  }
  throw new Jbig2Error("can't find custom Huffman table");
}
function readUncompressedBitmap(e, t, a) {
  const r = [];
  for (let i = 0; i < a; i++) {
    const a = new Uint8Array(t);
    r.push(a);
    for (let r = 0; r < t; r++) a[r] = e.readBit();
    e.byteAlign();
  }
  return r;
}
function decodeMMRBitmap(e, t, a, r) {
  const i = new CCITTFaxDecoder(e, {
      K: -1,
      Columns: t,
      Rows: a,
      BlackIs1: !0,
      EndOfBlock: r
    }),
    n = [];
  let s,
    o = !1;
  for (let e = 0; e < a; e++) {
    const e = new Uint8Array(t);
    n.push(e);
    let a = -1;
    for (let r = 0; r < t; r++) {
      if (a < 0) {
        s = i.readNextChar();
        if (-1 === s) {
          s = 0;
          o = !0;
        }
        a = 7;
      }
      e[r] = s >> a & 1;
      a--;
    }
  }
  if (r && !o) {
    const e = 5;
    for (let t = 0; t < e && -1 !== i.readNextChar(); t++);
  }
  return n;
}
class Jbig2Image {
  parseChunks(e) {
    return function parseJbig2Chunks(e) {
      const t = new SimpleSegmentVisitor();
      for (let a = 0, r = e.length; a < r; a++) {
        const r = e[a];
        processSegments(readSegments({}, r.data, r.start, r.end), t);
      }
      return t.buffer;
    }(e);
  }
  parse(e) {
    throw new Error("Not implemented: Jbig2Image.parse");
  }
}
class Jbig2Stream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    this.stream = e;
    this.dict = e.dict;
    this.maybeLength = t;
    this.params = a;
  }
  get bytes() {
    return shadow(this, "bytes", this.stream.getBytes(this.maybeLength));
  }
  ensureBuffer(e) {}
  readBlock() {
    this.decodeImage();
  }
  decodeImage(e) {
    if (this.eof) return this.buffer;
    e ||= this.bytes;
    const t = new Jbig2Image(),
      a = [];
    if (this.params instanceof Dict) {
      const e = this.params.get("JBIG2Globals");
      if (e instanceof BaseStream) {
        const t = e.getBytes();
        a.push({
          data: t,
          start: 0,
          end: t.length
        });
      }
    }
    a.push({
      data: e,
      start: 0,
      end: e.length
    });
    const r = t.parseChunks(a),
      i = r.length;
    for (let e = 0; e < i; e++) r[e] ^= 255;
    this.buffer = r;
    this.bufferLength = i;
    this.eof = !0;
    return this.buffer;
  }
  get canAsyncDecodeImageFromBuffer() {
    return this.stream.isAsync;
  }
}
class JpxStream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    this.stream = e;
    this.dict = e.dict;
    this.maybeLength = t;
    this.params = a;
  }
  get bytes() {
    return shadow(this, "bytes", this.stream.getBytes(this.maybeLength));
  }
  ensureBuffer(e) {}
  readBlock(e) {
    unreachable("JpxStream.readBlock");
  }
  get isAsyncDecoder() {
    return !0;
  }
  async decodeImage(e, t) {
    if (this.eof) return this.buffer;
    e ||= this.bytes;
    this.buffer = await JpxImage.decode(e, t);
    this.bufferLength = this.buffer.length;
    this.eof = !0;
    return this.buffer;
  }
  get canAsyncDecodeImageFromBuffer() {
    return this.stream.isAsync;
  }
}
class LZWStream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    this.str = e;
    this.dict = e.dict;
    this.cachedData = 0;
    this.bitsCached = 0;
    const r = 4096,
      i = {
        earlyChange: a,
        codeLength: 9,
        nextCode: 258,
        dictionaryValues: new Uint8Array(r),
        dictionaryLengths: new Uint16Array(r),
        dictionaryPrevCodes: new Uint16Array(r),
        currentSequence: new Uint8Array(r),
        currentSequenceLength: 0
      };
    for (let e = 0; e < 256; ++e) {
      i.dictionaryValues[e] = e;
      i.dictionaryLengths[e] = 1;
    }
    this.lzwState = i;
  }
  readBits(e) {
    let t = this.bitsCached,
      a = this.cachedData;
    for (; t < e;) {
      const e = this.str.getByte();
      if (-1 === e) {
        this.eof = !0;
        return null;
      }
      a = a << 8 | e;
      t += 8;
    }
    this.bitsCached = t -= e;
    this.cachedData = a;
    this.lastCode = null;
    return a >>> t & (1 << e) - 1;
  }
  readBlock() {
    let e,
      t,
      a,
      r = 1024;
    const i = this.lzwState;
    if (!i) return;
    const n = i.earlyChange;
    let s = i.nextCode;
    const o = i.dictionaryValues,
      c = i.dictionaryLengths,
      l = i.dictionaryPrevCodes;
    let h = i.codeLength,
      u = i.prevCode;
    const d = i.currentSequence;
    let f = i.currentSequenceLength,
      g = 0,
      p = this.bufferLength,
      m = this.ensureBuffer(this.bufferLength + r);
    for (e = 0; e < 512; e++) {
      const e = this.readBits(h),
        i = f > 0;
      if (e < 256) {
        d[0] = e;
        f = 1;
      } else {
        if (!(e >= 258)) {
          if (256 === e) {
            h = 9;
            s = 258;
            f = 0;
            continue;
          }
          this.eof = !0;
          delete this.lzwState;
          break;
        }
        if (e < s) {
          f = c[e];
          for (t = f - 1, a = e; t >= 0; t--) {
            d[t] = o[a];
            a = l[a];
          }
        } else d[f++] = d[0];
      }
      if (i) {
        l[s] = u;
        c[s] = c[u] + 1;
        o[s] = d[0];
        s++;
        h = s + n & s + n - 1 ? h : 0 | Math.min(Math.log(s + n) / .6931471805599453 + 1, 12);
      }
      u = e;
      g += f;
      if (r < g) {
        do {
          r += 512;
        } while (r < g);
        m = this.ensureBuffer(this.bufferLength + r);
      }
      for (t = 0; t < f; t++) m[p++] = d[t];
    }
    i.nextCode = s;
    i.codeLength = h;
    i.prevCode = u;
    i.currentSequenceLength = f;
    this.bufferLength = p;
  }
}
class PredictorStream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    if (!(a instanceof Dict)) return e;
    const r = this.predictor = a.get("Predictor") || 1;
    if (r <= 1) return e;
    if (2 !== r && (r < 10 || r > 15)) throw new FormatError(`Unsupported predictor: ${r}`);
    this.readBlock = 2 === r ? this.readBlockTiff : this.readBlockPng;
    this.str = e;
    this.dict = e.dict;
    const i = this.colors = a.get("Colors") || 1,
      n = this.bits = a.get("BPC", "BitsPerComponent") || 8,
      s = this.columns = a.get("Columns") || 1;
    this.pixBytes = i * n + 7 >> 3;
    this.rowBytes = s * i * n + 7 >> 3;
    return this;
  }
  readBlockTiff() {
    const e = this.rowBytes,
      t = this.bufferLength,
      a = this.ensureBuffer(t + e),
      r = this.bits,
      i = this.colors,
      n = this.str.getBytes(e);
    this.eof = !n.length;
    if (this.eof) return;
    let s,
      o = 0,
      c = 0,
      l = 0,
      h = 0,
      u = t;
    if (1 === r && 1 === i) for (s = 0; s < e; ++s) {
      let e = n[s] ^ o;
      e ^= e >> 1;
      e ^= e >> 2;
      e ^= e >> 4;
      o = (1 & e) << 7;
      a[u++] = e;
    } else if (8 === r) {
      for (s = 0; s < i; ++s) a[u++] = n[s];
      for (; s < e; ++s) {
        a[u] = a[u - i] + n[s];
        u++;
      }
    } else if (16 === r) {
      const t = 2 * i;
      for (s = 0; s < t; ++s) a[u++] = n[s];
      for (; s < e; s += 2) {
        const e = ((255 & n[s]) << 8) + (255 & n[s + 1]) + ((255 & a[u - t]) << 8) + (255 & a[u - t + 1]);
        a[u++] = e >> 8 & 255;
        a[u++] = 255 & e;
      }
    } else {
      const e = new Uint8Array(i + 1),
        u = (1 << r) - 1;
      let d = 0,
        f = t;
      const g = this.columns;
      for (s = 0; s < g; ++s) for (let t = 0; t < i; ++t) {
        if (l < r) {
          o = o << 8 | 255 & n[d++];
          l += 8;
        }
        e[t] = e[t] + (o >> l - r) & u;
        l -= r;
        c = c << r | e[t];
        h += r;
        if (h >= 8) {
          a[f++] = c >> h - 8 & 255;
          h -= 8;
        }
      }
      h > 0 && (a[f++] = (c << 8 - h) + (o & (1 << 8 - h) - 1));
    }
    this.bufferLength += e;
  }
  readBlockPng() {
    const e = this.rowBytes,
      t = this.pixBytes,
      a = this.str.getByte(),
      r = this.str.getBytes(e);
    this.eof = !r.length;
    if (this.eof) return;
    const i = this.bufferLength,
      n = this.ensureBuffer(i + e);
    let s = n.subarray(i - e, i);
    0 === s.length && (s = new Uint8Array(e));
    let o,
      c,
      l,
      h = i;
    switch (a) {
      case 0:
        for (o = 0; o < e; ++o) n[h++] = r[o];
        break;
      case 1:
        for (o = 0; o < t; ++o) n[h++] = r[o];
        for (; o < e; ++o) {
          n[h] = n[h - t] + r[o] & 255;
          h++;
        }
        break;
      case 2:
        for (o = 0; o < e; ++o) n[h++] = s[o] + r[o] & 255;
        break;
      case 3:
        for (o = 0; o < t; ++o) n[h++] = (s[o] >> 1) + r[o];
        for (; o < e; ++o) {
          n[h] = (s[o] + n[h - t] >> 1) + r[o] & 255;
          h++;
        }
        break;
      case 4:
        for (o = 0; o < t; ++o) {
          c = s[o];
          l = r[o];
          n[h++] = c + l;
        }
        for (; o < e; ++o) {
          c = s[o];
          const e = s[o - t],
            a = n[h - t],
            i = a + c - e;
          let u = i - a;
          u < 0 && (u = -u);
          let d = i - c;
          d < 0 && (d = -d);
          let f = i - e;
          f < 0 && (f = -f);
          l = r[o];
          n[h++] = u <= d && u <= f ? a + l : d <= f ? c + l : e + l;
        }
        break;
      default:
        throw new FormatError(`Unsupported predictor: ${a}`);
    }
    this.bufferLength += e;
  }
}
class RunLengthStream extends DecodeStream {
  constructor(e, t) {
    super(t);
    this.str = e;
    this.dict = e.dict;
  }
  readBlock() {
    const e = this.str.getBytes(2);
    if (!e || e.length < 2 || 128 === e[0]) {
      this.eof = !0;
      return;
    }
    let t,
      a = this.bufferLength,
      r = e[0];
    if (r < 128) {
      t = this.ensureBuffer(a + r + 1);
      t[a++] = e[1];
      if (r > 0) {
        const e = this.str.getBytes(r);
        t.set(e, a);
        a += r;
      }
    } else {
      r = 257 - r;
      t = this.ensureBuffer(a + r + 1);
      t.fill(e[1], a, a + r);
      a += r;
    }
    this.bufferLength = a;
  }
}