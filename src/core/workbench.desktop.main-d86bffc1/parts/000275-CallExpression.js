I(), ftf(), jd = class Sie {
        constructor(t, n) {
          if (this.content = t, this.size = n || 0, n == null) for (let i = 0; i < t.length; i++) this.size += t[i].nodeSize;
        }
        nodesBetween(t, n, i, r = 0, s) {
          for (let o = 0, a = 0; a < n; o++) {
            let c = this.content[o],
              l = a + c.nodeSize;
            if (l > t && i(c, r + a, s || null, o) !== !1 && c.content.size) {
              let u = a + 1;
              c.nodesBetween(Math.max(0, t - u), Math.min(c.content.size, n - u), i, r + u);
            }
            a = l;
          }
        }
        descendants(t) {
          this.nodesBetween(0, this.size, t);
        }
        textBetween(t, n, i, r) {
          let s = "",
            o = !0;
          return this.nodesBetween(t, n, (a, c) => {
            let l = a.isText ? a.text.slice(Math.max(t, c) - c, n - c) : a.isLeaf ? r ? typeof r == "function" ? r(a) : r : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
            a.isBlock && (a.isLeaf && l || a.isTextblock) && i && (o ? o = !1 : s += i), s += l;
          }, 0), s;
        }
        append(t) {
          if (!t.size) return this;
          if (!this.size) return t;
          let n = this.lastChild,
            i = t.firstChild,
            r = this.content.slice(),
            s = 0;
          for (n.isText && n.sameMarkup(i) && (r[r.length - 1] = n.withText(n.text + i.text), s = 1); s < t.content.length; s++) r.push(t.content[s]);
          return new Sie(r, this.size + t.size);
        }
        cut(t, n = this.size) {
          if (t == 0 && n == this.size) return this;
          let i = [],
            r = 0;
          if (n > t) for (let s = 0, o = 0; o < n; s++) {
            let a = this.content[s],
              c = o + a.nodeSize;
            c > t && ((o < t || c > n) && (a.isText ? a = a.cut(Math.max(0, t - o), Math.min(a.text.length, n - o)) : a = a.cut(Math.max(0, t - o - 1), Math.min(a.content.size, n - o - 1))), i.push(a), r += a.nodeSize), o = c;
          }
          return new Sie(i, r);
        }
        cutByIndex(t, n) {
          return t == n ? Sie.empty : t == 0 && n == this.content.length ? this : new Sie(this.content.slice(t, n));
        }
        replaceChild(t, n) {
          let i = this.content[t];
          if (i == n) return this;
          let r = this.content.slice(),
            s = this.size + n.nodeSize - i.nodeSize;
          return r[t] = n, new Sie(r, s);
        }
        addToStart(t) {
          return new Sie([t].concat(this.content), this.size + t.nodeSize);
        }
        addToEnd(t) {
          return new Sie(this.content.concat(t), this.size + t.nodeSize);
        }
        eq(t) {
          if (this.content.length != t.content.length) return !1;
          for (let n = 0; n < this.content.length; n++) if (!this.content[n].eq(t.content[n])) return !1;
          return !0;
        }
        get firstChild() {
          return this.content.length ? this.content[0] : null;
        }
        get lastChild() {
          return this.content.length ? this.content[this.content.length - 1] : null;
        }
        get childCount() {
          return this.content.length;
        }
        child(t) {
          let n = this.content[t];
          if (!n) throw new RangeError("Index " + t + " out of range for " + this);
          return n;
        }
        maybeChild(t) {
          return this.content[t] || null;
        }
        forEach(t) {
          for (let n = 0, i = 0; n < this.content.length; n++) {
            let r = this.content[n];
            t(r, i, n), i += r.nodeSize;
          }
        }
        findDiffStart(t, n = 0) {
          return Vhl(this, t, n);
        }
        findDiffEnd(t, n = this.size, i = t.size) {
          return qhl(this, t, n, i);
        }
        findIndex(t) {
          if (t == 0) return CIi(0, t);
          if (t == this.size) return CIi(this.content.length, t);
          if (t > this.size || t < 0) throw new RangeError(`Position ${t} outside of fragment (${this})`);
          for (let n = 0, i = 0;; n++) {
            let r = this.child(n),
              s = i + r.nodeSize;
            if (s >= t) return s == t ? CIi(n + 1, s) : CIi(n, i);
            i = s;
          }
        }
        toString() {
          return "<" + this.toStringInner() + ">";
        }
        toStringInner() {
          return this.content.join(", ");
        }
        toJSON() {
          return this.content.length ? this.content.map(t => t.toJSON()) : null;
        }
        static fromJSON(t, n) {
          if (!n) return Sie.empty;
          if (!Array.isArray(n)) throw new RangeError("Invalid input for Fragment.fromJSON");
          return Sie.fromArray(n.map(t.nodeFromJSON));
        }
        static fromArray(t) {
          if (!t.length) return Sie.empty;
          let n,
            i = 0;
          for (let r = 0; r < t.length; r++) {
            let s = t[r];
            i += s.nodeSize, r && s.isText && t[r - 1].sameMarkup(s) ? (n || (n = t.slice(0, r)), n[n.length - 1] = s.withText(n[n.length - 1].text + s.text)) : n && n.push(s);
          }
          return new Sie(n || t, i);
        }
        static from(t) {
          if (!t) return Sie.empty;
          if (t instanceof Sie) return t;
          if (Array.isArray(t)) return this.fromArray(t);
          if (t.attrs) return new Sie([t], t.nodeSize);
          throw new RangeError("Can not convert " + t + " to a Fragment" + (t.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
        }
      }, jd.empty = new jd([], 0), AIi = {
        index: 0,
        offset: 0
      }, AD = class gUa {
        constructor(t, n) {
          this.type = t, this.attrs = n;
        }
        addToSet(t) {
          let n,
            i = !1;
          for (let r = 0; r < t.length; r++) {
            let s = t[r];
            if (this.eq(s)) return t;
            if (this.type.excludes(s.type)) n || (n = t.slice(0, r));else {
              if (s.type.excludes(this.type)) return t;
              !i && s.type.rank > this.type.rank && (n || (n = t.slice(0, r)), n.push(this), i = !0), n && n.push(s);
            }
          }
          return n || (n = t.slice()), i || n.push(this), n;
        }
        removeFromSet(t) {
          for (let n = 0; n < t.length; n++) if (this.eq(t[n])) return t.slice(0, n).concat(t.slice(n + 1));
          return t;
        }
        isInSet(t) {
          for (let n = 0; n < t.length; n++) if (this.eq(t[n])) return !0;
          return !1;
        }
        eq(t) {
          return this == t || this.type == t.type && TIi(this.attrs, t.attrs);
        }
        toJSON() {
          let t = {
            type: this.type.name
          };
          for (let n in this.attrs) {
            t.attrs = this.attrs;
            break;
          }
          return t;
        }
        static fromJSON(t, n) {
          if (!n) throw new RangeError("Invalid input for Mark.fromJSON");
          let i = t.marks[n.type];
          if (!i) throw new RangeError(`There is no mark type ${n.type} in this schema`);
          let r = i.create(n.attrs);
          return i.checkAttrs(r.attrs), r;
        }
        static sameSet(t, n) {
          if (t == n) return !0;
          if (t.length != n.length) return !1;
          for (let i = 0; i < t.length; i++) if (!t[i].eq(n[i])) return !1;
          return !0;
        }
        static setFrom(t) {
          if (!t || Array.isArray(t) && t.length == 0) return gUa.none;
          if (t instanceof gUa) return [t];
          let n = t.slice();
          return n.sort((i, r) => i.type.rank - r.type.rank), n;
        }
      }, AD.none = [], m6t = class extends Error {}, gm = class Wan {
        constructor(t, n, i) {
          this.content = t, this.openStart = n, this.openEnd = i;
        }
        get size() {
          return this.content.size - this.openStart - this.openEnd;
        }
        insertAt(t, n) {
          let i = Xhl(this.content, t + this.openStart, n, this.openStart + 1, this.openEnd + 1);
          return i && new Wan(i, this.openStart, this.openEnd);
        }
        removeBetween(t, n) {
          return new Wan(Yhl(this.content, t + this.openStart, n + this.openStart), this.openStart, this.openEnd);
        }
        eq(t) {
          return this.content.eq(t.content) && this.openStart == t.openStart && this.openEnd == t.openEnd;
        }
        toString() {
          return this.content + "(" + this.openStart + "," + this.openEnd + ")";
        }
        toJSON() {
          if (!this.content.size) return null;
          let t = {
            content: this.content.toJSON()
          };
          return this.openStart > 0 && (t.openStart = this.openStart), this.openEnd > 0 && (t.openEnd = this.openEnd), t;
        }
        static fromJSON(t, n) {
          if (!n) return Wan.empty;
          let i = n.openStart || 0,
            r = n.openEnd || 0;
          if (typeof i != "number" || typeof r != "number") throw new RangeError("Invalid input for Slice.fromJSON");
          return new Wan(jd.fromJSON(t, n.content), i, r);
        }
        static maxOpen(t, n = !0) {
          let i = 0,
            r = 0;
          for (let s = t.firstChild; s && !s.isLeaf && (n || !s.type.spec.isolating); s = s.firstChild) i++;
          for (let s = t.lastChild; s && !s.isLeaf && (n || !s.type.spec.isolating); s = s.lastChild) r++;
          return new Wan(t, i, r);
        }
      }, gm.empty = new gm(jd.empty, 0, 0), Dfs = class fUa {
        constructor(t, n, i) {
          this.pos = t, this.path = n, this.parentOffset = i, this.depth = n.length / 3 - 1;
        }
        resolveDepth(t) {
          return t == null ? this.depth : t < 0 ? this.depth + t : t;
        }
        get parent() {
          return this.node(this.depth);
        }
        get doc() {
          return this.node(0);
        }
        node(t) {
          return this.path[this.resolveDepth(t) * 3];
        }
        index(t) {
          return this.path[this.resolveDepth(t) * 3 + 1];
        }
        indexAfter(t) {
          return t = this.resolveDepth(t), this.index(t) + (t == this.depth && !this.textOffset ? 0 : 1);
        }
        start(t) {
          return t = this.resolveDepth(t), t == 0 ? 0 : this.path[t * 3 - 1] + 1;
        }
        end(t) {
          return t = this.resolveDepth(t), this.start(t) + this.node(t).content.size;
        }
        before(t) {
          if (t = this.resolveDepth(t), !t) throw new RangeError("There is no position before the top-level node");
          return t == this.depth + 1 ? this.pos : this.path[t * 3 - 1];
        }
        after(t) {
          if (t = this.resolveDepth(t), !t) throw new RangeError("There is no position after the top-level node");
          return t == this.depth + 1 ? this.pos : this.path[t * 3 - 1] + this.path[t * 3].nodeSize;
        }
        get textOffset() {
          return this.pos - this.path[this.path.length - 1];
        }
        get nodeAfter() {
          let t = this.parent,
            n = this.index(this.depth);
          if (n == t.childCount) return null;
          let i = this.pos - this.path[this.path.length - 1],
            r = t.child(n);
          return i ? t.child(n).cut(i) : r;
        }
        get nodeBefore() {
          let t = this.index(this.depth),
            n = this.pos - this.path[this.path.length - 1];
          return n ? this.parent.child(t).cut(0, n) : t == 0 ? null : this.parent.child(t - 1);
        }
        posAtIndex(t, n) {
          n = this.resolveDepth(n);
          let i = this.path[n * 3],
            r = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
          for (let s = 0; s < t; s++) r += i.child(s).nodeSize;
          return r;
        }
        marks() {
          let t = this.parent,
            n = this.index();
          if (t.content.size == 0) return AD.none;
          if (this.textOffset) return t.child(n).marks;
          let i = t.maybeChild(n - 1),
            r = t.maybeChild(n);
          if (!i) {
            let a = i;
            i = r, r = a;
          }
          let s = i.marks;
          for (var o = 0; o < s.length; o++) s[o].type.spec.inclusive === !1 && (!r || !s[o].isInSet(r.marks)) && (s = s[o--].removeFromSet(s));
          return s;
        }
        marksAcross(t) {
          let n = this.parent.maybeChild(this.index());
          if (!n || !n.isInline) return null;
          let i = n.marks,
            r = t.parent.maybeChild(t.index());
          for (var s = 0; s < i.length; s++) i[s].type.spec.inclusive === !1 && (!r || !i[s].isInSet(r.marks)) && (i = i[s--].removeFromSet(i));
          return i;
        }
        sharedDepth(t) {
          for (let n = this.depth; n > 0; n--) if (this.start(n) <= t && this.end(n) >= t) return n;
          return 0;
        }
        blockRange(t = this, n) {
          if (t.pos < this.pos) return t.blockRange(this);
          for (let i = this.depth - (this.parent.inlineContent || this.pos == t.pos ? 1 : 0); i >= 0; i--) if (t.pos <= this.end(i) && (!n || n(this.node(i)))) return new vCn(this, t, i);
          return null;
        }
        sameParent(t) {
          return this.pos - this.parentOffset == t.pos - t.parentOffset;
        }
        max(t) {
          return t.pos > this.pos ? t : this;
        }
        min(t) {
          return t.pos < this.pos ? t : this;
        }
        toString() {
          let t = "";
          for (let n = 1; n <= this.depth; n++) t += (t ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
          return t + ":" + this.parentOffset;
        }
        static resolve(t, n) {
          if (!(n >= 0 && n <= t.content.size)) throw new RangeError("Position " + n + " out of range");
          let i = [],
            r = 0,
            s = n;
          for (let o = t;;) {
            let {
                index: a,
                offset: c
              } = o.content.findIndex(s),
              l = s - c;
            if (i.push(o, a, r + c), !l || (o = o.child(a), o.isText)) break;
            s = l - 1, r += c + 1;
          }
          return new fUa(n, i, s);
        }
        static resolveCached(t, n) {
          let i = Pfs.get(t);
          if (i) for (let s = 0; s < i.elts.length; s++) {
            let o = i.elts[s];
            if (o.pos == n) return o;
          } else Pfs.set(t, i = new mpl());
          let r = i.elts[i.i] = fUa.resolve(t, n);
          return i.i = (i.i + 1) % gpl, r;
        }
      }, mpl = class {
        constructor() {
          this.elts = [], this.i = 0;
        }
      }, gpl = 12, Pfs = new WeakMap(), vCn = class {
        constructor(e, t, n) {
          this.$from = e, this.$to = t, this.depth = n;
        }
        get start() {
          return this.$from.before(this.depth + 1);
        }
        get end() {
          return this.$to.after(this.depth + 1);
        }
        get parent() {
          return this.$from.node(this.depth);
        }
        get startIndex() {
          return this.$from.index(this.depth);
        }
        get endIndex() {
          return this.$to.indexAfter(this.depth);
        }
      }, fpl = Object.create(null), pDe = class vUa {
        constructor(t, n, i, r = AD.none) {
          this.type = t, this.attrs = n, this.marks = r, this.content = i || jd.empty;
        }
        get children() {
          return this.content.content;
        }
        get nodeSize() {
          return this.isLeaf ? 1 : 2 + this.content.size;
        }
        get childCount() {
          return this.content.childCount;
        }
        child(t) {
          return this.content.child(t);
        }
        maybeChild(t) {
          return this.content.maybeChild(t);
        }
        forEach(t) {
          this.content.forEach(t);
        }
        nodesBetween(t, n, i, r = 0) {
          this.content.nodesBetween(t, n, i, r, this);
        }
        descendants(t) {
          this.nodesBetween(0, this.content.size, t);
        }
        get textContent() {
          return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
        }
        textBetween(t, n, i, r) {
          return this.content.textBetween(t, n, i, r);
        }
        get firstChild() {
          return this.content.firstChild;
        }
        get lastChild() {
          return this.content.lastChild;
        }
        eq(t) {
          return this == t || this.sameMarkup(t) && this.content.eq(t.content);
        }
        sameMarkup(t) {
          return this.hasMarkup(t.type, t.attrs, t.marks);
        }
        hasMarkup(t, n, i) {
          return this.type == t && TIi(this.attrs, n || t.defaultAttrs || fpl) && AD.sameSet(this.marks, i || AD.none);
        }
        copy(t = null) {
          return t == this.content ? this : new vUa(this.type, this.attrs, t, this.marks);
        }
        mark(t) {
          return t == this.marks ? this : new vUa(this.type, this.attrs, this.content, t);
        }
        cut(t, n = this.content.size) {
          return t == 0 && n == this.content.size ? this : this.copy(this.content.cut(t, n));
        }
        slice(t, n = this.content.size, i = !1) {
          if (t == n) return gm.empty;
          let r = this.resolve(t),
            s = this.resolve(n),
            o = i ? 0 : r.sharedDepth(n),
            a = r.start(o),
            l = r.node(o).content.cut(r.pos - a, s.pos - a);
          return new gm(l, r.depth - o, s.depth - o);
        }
        replace(t, n, i) {
          return vtf(this.resolve(t), this.resolve(n), i);
        }
        nodeAt(t) {
          for (let n = this;;) {
            let {
              index: i,
              offset: r
            } = n.content.findIndex(t);
            if (n = n.maybeChild(i), !n) return null;
            if (r == t || n.isText) return n;
            t -= r + 1;
          }
        }
        childAfter(t) {
          let {
            index: n,
            offset: i
          } = this.content.findIndex(t);
          return {
            node: this.content.maybeChild(n),
            index: n,
            offset: i
          };
        }
        childBefore(t) {
          if (t == 0) return {
            node: null,
            index: 0,
            offset: 0
          };
          let {
            index: n,
            offset: i
          } = this.content.findIndex(t);
          if (i < t) return {
            node: this.content.child(n),
            index: n,
            offset: i
          };
          let r = this.content.child(n - 1);
          return {
            node: r,
            index: n - 1,
            offset: i - r.nodeSize
          };
        }
        resolve(t) {
          return Dfs.resolveCached(this, t);
        }
        resolveNoCache(t) {
          return Dfs.resolve(this, t);
        }
        rangeHasMark(t, n, i) {
          let r = !1;
          return n > t && this.nodesBetween(t, n, s => (i.isInSet(s.marks) && (r = !0), !r)), r;
        }
        get isBlock() {
          return this.type.isBlock;
        }
        get isTextblock() {
          return this.type.isTextblock;
        }
        get inlineContent() {
          return this.type.inlineContent;
        }
        get isInline() {
          return this.type.isInline;
        }
        get isText() {
          return this.type.isText;
        }
        get isLeaf() {
          return this.type.isLeaf;
        }
        get isAtom() {
          return this.type.isAtom;
        }
        toString() {
          if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
          let t = this.type.name;
          return this.content.size && (t += "(" + this.content.toStringInner() + ")"), epl(this.marks, t);
        }
        contentMatchAt(t) {
          let n = this.type.contentMatch.matchFragment(this.content, 0, t);
          if (!n) throw new Error("Called contentMatchAt on a node with invalid content");
          return n;
        }
        canReplace(t, n, i = jd.empty, r = 0, s = i.childCount) {
          let o = this.contentMatchAt(t).matchFragment(i, r, s),
            a = o && o.matchFragment(this.content, n);
          if (!a || !a.validEnd) return !1;
          for (let c = r; c < s; c++) if (!this.type.allowsMarks(i.child(c).marks)) return !1;
          return !0;
        }
        canReplaceWith(t, n, i, r) {
          if (r && !this.type.allowsMarks(r)) return !1;
          let s = this.contentMatchAt(t).matchType(i),
            o = s && s.matchFragment(this.content, n);
          return o ? o.validEnd : !1;
        }
        canAppend(t) {
          return t.content.size ? this.canReplace(this.childCount, this.childCount, t.content) : this.type.compatibleContent(t.type);
        }
        check() {
          this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
          let t = AD.none;
          for (let n = 0; n < this.marks.length; n++) {
            let i = this.marks[n];
            i.type.checkAttrs(i.attrs), t = i.addToSet(t);
          }
          if (!AD.sameSet(t, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map(n => n.type.name)}`);
          this.content.forEach(n => n.check());
        }
        toJSON() {
          let t = {
            type: this.type.name
          };
          for (let n in this.attrs) {
            t.attrs = this.attrs;
            break;
          }
          return this.content.size && (t.content = this.content.toJSON()), this.marks.length && (t.marks = this.marks.map(n => n.toJSON())), t;
        }
        static fromJSON(t, n) {
          if (!n) throw new RangeError("Invalid input for Node.fromJSON");
          let i;
          if (n.marks) {
            if (!Array.isArray(n.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
            i = n.marks.map(t.markFromJSON);
          }
          if (n.type == "text") {
            if (typeof n.text != "string") throw new RangeError("Invalid text node in JSON");
            return t.text(n.text, i);
          }
          let r = jd.fromJSON(t, n.content),
            s = t.nodeType(n.type).create(n.attrs, r, i);
          return s.type.checkAttrs(s.attrs), s;
        }
      }, pDe.prototype.text = void 0, vpl = class _Ua extends pDe {
        constructor(t, n, i, r) {
          if (super(t, n, null, r), !i) throw new RangeError("Empty text nodes are not allowed");
          this.text = i;
        }
        toString() {
          return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : epl(this.marks, JSON.stringify(this.text));
        }
        get textContent() {
          return this.text;
        }
        textBetween(t, n) {
          return this.text.slice(t, n);
        }
        get nodeSize() {
          return this.text.length;
        }
        mark(t) {
          return t == this.marks ? this : new _Ua(this.type, this.attrs, this.text, t);
        }
        withText(t) {
          return t == this.text ? this : new _Ua(this.type, this.attrs, t, this.marks);
        }
        cut(t = 0, n = this.text.length) {
          return t == 0 && n == this.text.length ? this : this.withText(this.text.slice(t, n));
        }
        eq(t) {
          return this.sameMarkup(t) && this.text == t.text;
        }
        toJSON() {
          let t = super.toJSON();
          return t.text = this.text, t;
        }
      }, g6t = class qYm {
        constructor(t) {
          this.validEnd = t, this.next = [], this.wrapCache = [];
        }
        static parse(t, n) {
          let i = new _pl(t, n);
          if (i.next == null) return qYm.empty;
          let r = tpl(i);
          i.next && i.err("Unexpected trailing text");
          let s = Ttf(Ctf(r));
          return Etf(s, i), s;
        }
        matchType(t) {
          for (let n = 0; n < this.next.length; n++) if (this.next[n].type == t) return this.next[n].next;
          return null;
        }
        matchFragment(t, n = 0, i = t.childCount) {
          let r = this;
          for (let s = n; r && s < i; s++) r = r.matchType(t.child(s).type);
          return r;
        }
        get inlineContent() {
          return this.next.length != 0 && this.next[0].type.isInline;
        }
        get defaultType() {
          for (let t = 0; t < this.next.length; t++) {
            let {
              type: n
            } = this.next[t];
            if (!(n.isText || n.hasRequiredAttrs())) return n;
          }
          return null;
        }
        compatible(t) {
          for (let n = 0; n < this.next.length; n++) for (let i = 0; i < t.next.length; i++) if (this.next[n].type == t.next[i].type) return !0;
          return !1;
        }
        fillBefore(t, n = !1, i = 0) {
          let r = [this];
          function s(o, a) {
            let c = o.matchFragment(t, i);
            if (c && (!n || c.validEnd)) return jd.from(a.map(l => l.createAndFill()));
            for (let l = 0; l < o.next.length; l++) {
              let {
                type: u,
                next: h
              } = o.next[l];
              if (!(u.isText || u.hasRequiredAttrs()) && r.indexOf(h) == -1) {
                r.push(h);
                let p = s(h, a.concat(u));
                if (p) return p;
              }
            }
            return null;
          }
          return s(this, []);
        }
        findWrapping(t) {
          for (let i = 0; i < this.wrapCache.length; i += 2) if (this.wrapCache[i] == t) return this.wrapCache[i + 1];
          let n = this.computeWrapping(t);
          return this.wrapCache.push(t, n), n;
        }
        computeWrapping(t) {
          let n = Object.create(null),
            i = [{
              match: this,
              type: null,
              via: null
            }];
          for (; i.length;) {
            let r = i.shift(),
              s = r.match;
            if (s.matchType(t)) {
              let o = [];
              for (let a = r; a.type; a = a.via) o.push(a.type);
              return o.reverse();
            }
            for (let o = 0; o < s.next.length; o++) {
              let {
                type: a,
                next: c
              } = s.next[o];
              !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in n) && (!r.type || c.validEnd) && (i.push({
                match: a.contentMatch,
                type: a,
                via: r
              }), n[a.name] = !0);
            }
          }
          return null;
        }
        get edgeCount() {
          return this.next.length;
        }
        edge(t) {
          if (t >= this.next.length) throw new RangeError(`There's no ${t}th edge in this content match`);
          return this.next[t];
        }
        toString() {
          let t = [];
          function n(i) {
            t.push(i);
            for (let r = 0; r < i.next.length; r++) t.indexOf(i.next[r].next) == -1 && n(i.next[r].next);
          }
          return n(this), t.map((i, r) => {
            let s = r + (i.validEnd ? "*" : " ") + " ";
            for (let o = 0; o < i.next.length; o++) s += (o ? ", " : "") + i.next[o].type.name + "->" + t.indexOf(i.next[o].next);
            return s;
          }).join(`
`);
        }
      }, g6t.empty = new g6t(!0), _pl = class {
        constructor(e, t) {
          this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
        }
        get next() {
          return this.tokens[this.pos];
        }
        eat(e) {
          return this.next == e && (this.pos++ || !0);
        }
        err(e) {
          throw new SyntaxError(e + " (in content expression '" + this.string + "')");
        }
      }, Lfs = class zYm {
        constructor(t, n, i) {
          this.name = t, this.schema = n, this.spec = i, this.markSet = null, this.groups = i.group ? i.group.split(" ") : [], this.attrs = cpl(t, i.attrs), this.defaultAttrs = spl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(i.inline || t == "text"), this.isText = t == "text";
        }
        get isInline() {
          return !this.isBlock;
        }
        get isTextblock() {
          return this.isBlock && this.inlineContent;
        }
        get isLeaf() {
          return this.contentMatch == g6t.empty;
        }
        get isAtom() {
          return this.isLeaf || !!this.spec.atom;
        }
        isInGroup(t) {
          return this.groups.indexOf(t) > -1;
        }
        get whitespace() {
          return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
        }
        hasRequiredAttrs() {
          for (let t in this.attrs) if (this.attrs[t].isRequired) return !0;
          return !1;
        }
        compatibleContent(t) {
          return this == t || this.contentMatch.compatible(t.contentMatch);
        }
        computeAttrs(t) {
          return !t && this.defaultAttrs ? this.defaultAttrs : opl(this.attrs, t);
        }
        create(t = null, n, i) {
          if (this.isText) throw new Error("NodeType.create can't construct text nodes");
          return new pDe(this, this.computeAttrs(t), jd.from(n), AD.setFrom(i));
        }
        createChecked(t = null, n, i) {
          return n = jd.from(n), this.checkContent(n), new pDe(this, this.computeAttrs(t), n, AD.setFrom(i));
        }
        createAndFill(t = null, n, i) {
          if (t = this.computeAttrs(t), n = jd.from(n), n.size) {
            let o = this.contentMatch.fillBefore(n);
            if (!o) return null;
            n = o.append(n);
          }
          let r = this.contentMatch.matchFragment(n),
            s = r && r.fillBefore(jd.empty, !0);
          return s ? new pDe(this, t, n.append(s), AD.setFrom(i)) : null;
        }
        validContent(t) {
          let n = this.contentMatch.matchFragment(t);
          if (!n || !n.validEnd) return !1;
          for (let i = 0; i < t.childCount; i++) if (!this.allowsMarks(t.child(i).marks)) return !1;
          return !0;
        }
        checkContent(t) {
          if (!this.validContent(t)) throw new RangeError(`Invalid content for node ${this.name}: ${t.toString().slice(0, 50)}`);
        }
        checkAttrs(t) {
          apl(this.attrs, t, "node", this.name);
        }
        allowsMarkType(t) {
          return this.markSet == null || this.markSet.indexOf(t) > -1;
        }
        allowsMarks(t) {
          if (this.markSet == null) return !0;
          for (let n = 0; n < t.length; n++) if (!this.allowsMarkType(t[n].type)) return !1;
          return !0;
        }
        allowedMarks(t) {
          if (this.markSet == null) return t;
          let n;
          for (let i = 0; i < t.length; i++) this.allowsMarkType(t[i].type) ? n && n.push(t[i]) : n || (n = t.slice(0, i));
          return n ? n.length ? n : AD.none : t;
        }
        static compile(t, n) {
          let i = Object.create(null);
          t.forEach((s, o) => i[s] = new zYm(s, n, o));
          let r = n.spec.topNode || "doc";
          if (!i[r]) throw new RangeError("Schema is missing its top node type ('" + r + "')");
          if (!i.text) throw new RangeError("Every schema needs a 'text' type");
          for (let s in i.text.attrs) throw new RangeError("The text node type should not have attributes");
          return i;
        }
      }, bpl = class {
        constructor(e, t, n) {
          this.hasDefault = Object.prototype.hasOwnProperty.call(n, "default"), this.default = n.default, this.validate = typeof n.validate == "string" ? Itf(e, t, n.validate) : n.validate;
        }
        get isRequired() {
          return !this.hasDefault;
        }
      }, Nfs = class KYm {
        constructor(t, n, i, r) {
          this.name = t, this.rank = n, this.schema = i, this.spec = r, this.attrs = cpl(t, r.attrs), this.excluded = null;
          let s = spl(this.attrs);
          this.instance = s ? new AD(this, s) : null;
        }
        create(t = null) {
          return !t && this.instance ? this.instance : new AD(this, opl(this.attrs, t));
        }
        static compile(t, n) {
          let i = Object.create(null),
            r = 0;
          return t.forEach((s, o) => i[s] = new KYm(s, r++, n, o)), i;
        }
        removeFromSet(t) {
          for (var n = 0; n < t.length; n++) t[n].type == this && (t = t.slice(0, n).concat(t.slice(n + 1)), n--);
          return t;
        }
        isInSet(t) {
          for (let n = 0; n < t.length; n++) if (t[n].type == this) return t[n];
        }
        checkAttrs(t) {
          apl(this.attrs, t, "mark", this.name);
        }
        excludes(t) {
          return this.excluded.indexOf(t) > -1;
        }
      }, Ofs = class {
        constructor(e) {
          this.linebreakReplacement = null, this.cached = Object.create(null);
          let t = this.spec = {};
          for (let i in e) t[i] = e[i];
          t.nodes = YV.from(e.nodes), t.marks = YV.from(e.marks || {}), this.nodes = Lfs.compile(this.spec.nodes, this), this.marks = Nfs.compile(this.spec.marks, this);
          let n = Object.create(null);
          for (let i in this.nodes) {
            if (i in this.marks) throw new RangeError(i + " can not be both a node and a mark");
            let r = this.nodes[i],
              s = r.spec.content || "",
              o = r.spec.marks;
            if (r.contentMatch = n[s] || (n[s] = g6t.parse(s, this.nodes)), r.inlineContent = r.contentMatch.inlineContent, r.spec.linebreakReplacement) {
              if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined");
              if (!r.isInline || !r.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
              this.linebreakReplacement = r;
            }
            r.markSet = o == "_" ? null : o ? lpl(this, o.split(" ")) : o == "" || !r.inlineContent ? [] : null;
          }
          for (let i in this.marks) {
            let r = this.marks[i],
              s = r.spec.excludes;
            r.excluded = s == null ? [r] : s == "" ? [] : lpl(this, s.split(" "));
          }
          this.nodeFromJSON = i => pDe.fromJSON(this, i), this.markFromJSON = i => AD.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = Object.create(null);
        }
        node(e, t = null, n, i) {
          if (typeof e == "string") e = this.nodeType(e);else if (e instanceof Lfs) {
            if (e.schema != this) throw new RangeError("Node type from different schema used (" + e.name + ")");
          } else throw new RangeError("Invalid node type: " + e);
          return e.createChecked(t, n, i);
        }
        text(e, t) {
          let n = this.nodes.text;
          return new vpl(n, n.defaultAttrs, e, AD.setFrom(t));
        }
        mark(e, t) {
          return typeof e == "string" && (e = this.marks[e]), e.create(t);
        }
        nodeType(e) {
          let t = this.nodes[e];
          if (!t) throw new RangeError("Unknown node type: " + e);
          return t;
        }
      }