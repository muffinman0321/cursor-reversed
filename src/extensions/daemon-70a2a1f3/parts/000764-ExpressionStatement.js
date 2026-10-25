CharClass = class _CharClass {
      static charClassToString(r, len) {
        let result = "[";
        for (let i = 0; i < len; i += 2) {
          if (i > 0) {
            result += " ";
          }
          const lo2 = r[i];
          const hi2 = r[i + 1];
          if (lo2 === hi2) {
            result += `0x${lo2.toString(16)}`;
          } else {
            result += `0x${lo2.toString(16)}-0x${hi2.toString(16)}`;
          }
        }
        result += "]";
        return result;
      }
      static cmp(array3, i, pivotFrom, pivotTo) {
        const cmp = array3[i] - pivotFrom;
        return cmp !== 0 ? cmp : pivotTo - array3[i + 1];
      }
      static qsortIntPair(array3, left, right) {
        const pivotIndex = ((left + right) / 2 | 0) & -2;
        const pivotFrom = array3[pivotIndex];
        const pivotTo = array3[pivotIndex + 1];
        let i = left;
        let j2 = right;
        while (i <= j2) {
          while (i < right && _CharClass.cmp(array3, i, pivotFrom, pivotTo) < 0) {
            i += 2;
          }
          while (j2 > left && _CharClass.cmp(array3, j2, pivotFrom, pivotTo) > 0) {
            j2 -= 2;
          }
          if (i <= j2) {
            if (i !== j2) {
              let temp = array3[i];
              array3[i] = array3[j2];
              array3[j2] = temp;
              temp = array3[i + 1];
              array3[i + 1] = array3[j2 + 1];
              array3[j2 + 1] = temp;
            }
            i += 2;
            j2 -= 2;
          }
        }
        if (left < j2) {
          _CharClass.qsortIntPair(array3, left, j2);
        }
        if (i < right) {
          _CharClass.qsortIntPair(array3, i, right);
        }
      }
      constructor(r = Utils.emptyInts()) {
        this.r = r;
        this.len = r.length;
      }
      toArray() {
        if (this.len === this.r.length) {
          return this.r;
        } else {
          return this.r.slice(0, this.len);
        }
      }
      cleanClass() {
        if (this.len < 4) {
          return this;
        }
        _CharClass.qsortIntPair(this.r, 0, this.len - 2);
        let w2 = 2;
        for (let i = 2; i < this.len; i += 2) {
          {
            const lo2 = this.r[i];
            const hi2 = this.r[i + 1];
            if (lo2 <= this.r[w2 - 1] + 1) {
              if (hi2 > this.r[w2 - 1]) {
                this.r[w2 - 1] = hi2;
              }
              continue;
            }
            this.r[w2] = lo2;
            this.r[w2 + 1] = hi2;
            w2 += 2;
          }
        }
        this.len = w2;
        return this;
      }
      appendLiteral(x, flags) {
        return (flags & RE2Flags.FOLD_CASE) !== 0 ? this.appendFoldedRange(x, x) : this.appendRange(x, x);
      }
      appendRange(lo2, hi2) {
        if (this.len > 0) {
          for (let i = 2; i <= 4; i += 2) {
            if (this.len >= i) {
              const rlo = this.r[this.len - i];
              const rhi = this.r[this.len - i + 1];
              if (lo2 <= rhi + 1 && rlo <= hi2 + 1) {
                if (lo2 < rlo) {
                  this.r[this.len - i] = lo2;
                }
                if (hi2 > rhi) {
                  this.r[this.len - i + 1] = hi2;
                }
                return this;
              }
            }
          }
        }
        this.r[this.len++] = lo2;
        this.r[this.len++] = hi2;
        return this;
      }
      appendFoldedRange(lo2, hi2) {
        if (lo2 <= Unicode.MIN_FOLD && hi2 >= Unicode.MAX_FOLD) {
          return this.appendRange(lo2, hi2);
        }
        if (hi2 < Unicode.MIN_FOLD || lo2 > Unicode.MAX_FOLD) {
          return this.appendRange(lo2, hi2);
        }
        if (lo2 < Unicode.MIN_FOLD) {
          this.appendRange(lo2, Unicode.MIN_FOLD - 1);
          lo2 = Unicode.MIN_FOLD;
        }
        if (hi2 > Unicode.MAX_FOLD) {
          this.appendRange(Unicode.MAX_FOLD + 1, hi2);
          hi2 = Unicode.MAX_FOLD;
        }
        for (let c = lo2; c <= hi2; c++) {
          this.appendRange(c, c);
          for (let f2 = Unicode.simpleFold(c); f2 !== c; f2 = Unicode.simpleFold(f2)) {
            this.appendRange(f2, f2);
          }
        }
        return this;
      }
      appendClass(x) {
        for (let i = 0; i < x.length; i += 2) {
          this.appendRange(x[i], x[i + 1]);
        }
        return this;
      }
      appendFoldedClass(x) {
        for (let i = 0; i < x.length; i += 2) {
          this.appendFoldedRange(x[i], x[i + 1]);
        }
        return this;
      }
      appendNegatedClass(x) {
        let nextLo = 0;
        for (let i = 0; i < x.length; i += 2) {
          const lo2 = x[i];
          const hi2 = x[i + 1];
          if (nextLo <= lo2 - 1) {
            this.appendRange(nextLo, lo2 - 1);
          }
          nextLo = hi2 + 1;
        }
        if (nextLo <= Unicode.MAX_RUNE) {
          this.appendRange(nextLo, Unicode.MAX_RUNE);
        }
        return this;
      }
      appendTable(table) {
        for (let i = 0; i < table.length; ++i) {
          const lo2 = table.getLo(i);
          const hi2 = table.getHi(i);
          const stride = table.getStride(i);
          if (stride === 1) {
            this.appendRange(lo2, hi2);
            continue;
          }
          for (let c = lo2; c <= hi2; c += stride) {
            this.appendRange(c, c);
          }
        }
        return this;
      }
      appendNegatedTable(table) {
        let nextLo = 0;
        for (let i = 0; i < table.length; ++i) {
          const lo2 = table.getLo(i);
          const hi2 = table.getHi(i);
          const stride = table.getStride(i);
          if (stride === 1) {
            if (nextLo <= lo2 - 1) {
              this.appendRange(nextLo, lo2 - 1);
            }
            nextLo = hi2 + 1;
            continue;
          }
          for (let c = lo2; c <= hi2; c += stride) {
            if (nextLo <= c - 1) {
              this.appendRange(nextLo, c - 1);
            }
            nextLo = c + 1;
          }
        }
        if (nextLo <= Unicode.MAX_RUNE) {
          this.appendRange(nextLo, Unicode.MAX_RUNE);
        }
        return this;
      }
      appendTableWithSign(table, sign) {
        return sign < 0 ? this.appendNegatedTable(table) : this.appendTable(table);
      }
      negateClass() {
        let nextLo = 0;
        let w2 = 0;
        for (let i = 0; i < this.len; i += 2) {
          const lo2 = this.r[i];
          const hi2 = this.r[i + 1];
          if (nextLo <= lo2 - 1) {
            this.r[w2] = nextLo;
            this.r[w2 + 1] = lo2 - 1;
            w2 += 2;
          }
          nextLo = hi2 + 1;
        }
        this.len = w2;
        if (nextLo <= Unicode.MAX_RUNE) {
          this.r[this.len++] = nextLo;
          this.r[this.len++] = Unicode.MAX_RUNE;
        }
        return this;
      }
      appendClassWithSign(x, sign) {
        return sign < 0 ? this.appendNegatedClass(x) : this.appendClass(x);
      }
      appendGroup(g2, foldCase) {
        let cls = g2.cls;
        if (foldCase) {
          cls = new _CharClass().appendFoldedClass(cls).cleanClass().toArray();
        }
        return this.appendClassWithSign(cls, g2.sign);
      }
      toString() {
        return _CharClass.charClassToString(this.r, this.len);
      }
    };
    Pair = class _Pair {
      static of(first, second) {
        return new _Pair(first, second);
      }
      constructor(first, second) {
        this.first = first;
        this.second = second;
      }
    };
    StringIterator = class {
      constructor(str3) {
        this.str = str3;
        this.position = 0;
      }
      pos() {
        return this.position;
      }
      rewindTo(pos) {
        this.position = pos;
      }
      more() {
        return this.position < this.str.length;
      }
      peek() {
        return this.str.codePointAt(this.position);
      }
      skip(n) {
        this.position += n;
      }
      skipString(s3) {
        this.position += s3.length;
      }
      pop() {
        const r = this.str.codePointAt(this.position);
        this.position += Utils.charCount(r);
        return r;
      }
      lookingAt(s3) {
        return this.rest().startsWith(s3);
      }
      rest() {
        return this.str.substring(this.position);
      }
      from(beforePos) {
        return this.str.substring(beforePos, this.position);
      }
      toString() {
        return this.rest();
      }
    };