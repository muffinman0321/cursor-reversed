E(), r11(), xp = class jfe {
        constructor(e, n) {
          if (this.content = e, this.size = n || 0, n == null) for (let i = 0; i < e.length; i++) this.size += e[i].nodeSize;
        }
        nodesBetween(e, n, i, r = 0, s) {
          for (let o = 0, a = 0; a < n; o++) {
            let l = this.content[o],
              c = a + l.nodeSize;
            if (c > e && i(l, r + a, s || null, o) !== !1 && l.content.size) {
              let u = a + 1;
              l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, n - u), i, r + u);
            }
            a = c;
          }
        }
        descendants(e) {
          this.nodesBetween(0, this.size, e);
        }
        textBetween(e, n, i, r) {
          let s = "",
            o = !0;
          return this.nodesBetween(e, n, (a, l) => {
            let c = a.isText ? a.text.slice(Math.max(e, l) - l, n - l) : a.isLeaf ? r ? typeof r == "function" ? r(a) : r : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
            a.isBlock && (a.isLeaf && c || a.isTextblock) && i && (o ? o = !1 : s += i), s += c;
          }, 0), s;
        }
        append(e) {
          if (!e.size) return this;
          if (!this.size) return e;
          let n = this.lastChild,
            i = e.firstChild,
            r = this.content.slice(),
            s = 0;
          for (n.isText && n.sameMarkup(i) && (r[r.length - 1] = n.withText(n.text + i.text), s = 1); s < e.content.length; s++) r.push(e.content[s]);
          return new jfe(r, this.size + e.size);
        }
        cut(e, n = this.size) {
          if (e == 0 && n == this.size) return this;
          let i = [],
            r = 0;
          if (n > e) for (let s = 0, o = 0; o < n; s++) {
            let a = this.content[s],
              l = o + a.nodeSize;
            l > e && ((o < e || l > n) && (a.isText ? a = a.cut(Math.max(0, e - o), Math.min(a.text.length, n - o)) : a = a.cut(Math.max(0, e - o - 1), Math.min(a.content.size, n - o - 1))), i.push(a), r += a.nodeSize), o = l;
          }
          return new jfe(i, r);
        }
        cutByIndex(e, n) {
          return e == n ? jfe.empty : e == 0 && n == this.content.length ? this : new jfe(this.content.slice(e, n));
        }
        replaceChild(e, n) {
          let i = this.content[e];
          if (i == n) return this;
          let r = this.content.slice(),
            s = this.size + n.nodeSize - i.nodeSize;
          return r[e] = n, new jfe(r, s);
        }
        addToStart(e) {
          return new jfe([e].concat(this.content), this.size + e.nodeSize);
        }
        addToEnd(e) {
          return new jfe(this.content.concat(e), this.size + e.nodeSize);
        }
        eq(e) {
          if (this.content.length != e.content.length) return !1;
          for (let n = 0; n < this.content.length; n++) if (!this.content[n].eq(e.content[n])) return !1;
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
        child(e) {
          let n = this.content[e];
          if (!n) throw new RangeError("Index " + e + " out of range for " + this);
          return n;
        }
        maybeChild(e) {
          return this.content[e] || null;
        }
        forEach(e) {
          for (let n = 0, i = 0; n < this.content.length; n++) {
            let r = this.content[n];
            e(r, i, n), i += r.nodeSize;
          }
        }
        findDiffStart(e, n = 0) {
          return kvh(this, e, n);
        }
        findDiffEnd(e, n = this.size, i = e.size) {
          return wvh(this, e, n, i);
        }
        findIndex(e) {
          if (e == 0) return sDr(0, e);
          if (e == this.size) return sDr(this.content.length, e);
          if (e > this.size || e < 0) throw new RangeError(`Position ${e} outside of fragment (${this})`);
          for (let n = 0, i = 0;; n++) {
            let r = this.child(n),
              s = i + r.nodeSize;
            if (s >= e) return s == e ? sDr(n + 1, s) : sDr(n, i);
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
          return this.content.length ? this.content.map(e => e.toJSON()) : null;
        }
        static fromJSON(e, n) {
          if (!n) return jfe.empty;
          if (!Array.isArray(n)) throw new RangeError("Invalid input for Fragment.fromJSON");
          return jfe.fromArray(n.map(e.nodeFromJSON));
        }
        static fromArray(e) {
          if (!e.length) return jfe.empty;
          let n,
            i = 0;
          for (let r = 0; r < e.length; r++) {
            let s = e[r];
            i += s.nodeSize, r && s.isText && e[r - 1].sameMarkup(s) ? (n || (n = e.slice(0, r)), n[n.length - 1] = s.withText(n[n.length - 1].text + s.text)) : n && n.push(s);
          }
          return new jfe(n || e, i);
        }
        static from(e) {
          if (!e) return jfe.empty;
          if (e instanceof jfe) return e;
          if (Array.isArray(e)) return this.fromArray(e);
          if (e.attrs) return new jfe([e], e.nodeSize);
          throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
        }
      }, xp.empty = new xp([], 0), uDr = {
        index: 0,
        offset: 0
      }, mO = class rvu {
        constructor(e, n) {
          this.type = e, this.attrs = n;
        }
        addToSet(e) {
          let n,
            i = !1;
          for (let r = 0; r < e.length; r++) {
            let s = e[r];
            if (this.eq(s)) return e;
            if (this.type.excludes(s.type)) n || (n = e.slice(0, r));else {
              if (s.type.excludes(this.type)) return e;
              !i && s.type.rank > this.type.rank && (n || (n = e.slice(0, r)), n.push(this), i = !0), n && n.push(s);
            }
          }
          return n || (n = e.slice()), i || n.push(this), n;
        }
        removeFromSet(e) {
          for (let n = 0; n < e.length; n++) if (this.eq(e[n])) return e.slice(0, n).concat(e.slice(n + 1));
          return e;
        }
        isInSet(e) {
          for (let n = 0; n < e.length; n++) if (this.eq(e[n])) return !0;
          return !1;
        }
        eq(e) {
          return this == e || this.type == e.type && oDr(this.attrs, e.attrs);
        }
        toJSON() {
          let e = {
            type: this.type.name
          };
          for (let n in this.attrs) {
            e.attrs = this.attrs;
            break;
          }
          return e;
        }
        static fromJSON(e, n) {
          if (!n) throw new RangeError("Invalid input for Mark.fromJSON");
          let i = e.marks[n.type];
          if (!i) throw new RangeError(`There is no mark type ${n.type} in this schema`);
          let r = i.create(n.attrs);
          return i.checkAttrs(r.attrs), r;
        }
        static sameSet(e, n) {
          if (e == n) return !0;
          if (e.length != n.length) return !1;
          for (let i = 0; i < e.length; i++) if (!e[i].eq(n[i])) return !1;
          return !0;
        }
        static setFrom(e) {
          if (!e || Array.isArray(e) && e.length == 0) return rvu.none;
          if (e instanceof rvu) return [e];
          let n = e.slice();
          return n.sort((i, r) => i.type.rank - r.type.rank), n;
        }
      }, mO.none = [], kyn = class extends Error {}, Eg = class kGn {
        constructor(e, n, i) {
          this.content = e, this.openStart = n, this.openEnd = i;
        }
        get size() {
          return this.content.size - this.openStart - this.openEnd;
        }
        insertAt(e, n) {
          let i = Ivh(this.content, e + this.openStart, n, this.openStart + 1, this.openEnd + 1);
          return i && new kGn(i, this.openStart, this.openEnd);
        }
        removeBetween(e, n) {
          return new kGn(Evh(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
        }
        eq(e) {
          return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
        }
        toString() {
          return this.content + "(" + this.openStart + "," + this.openEnd + ")";
        }
        toJSON() {
          if (!this.content.size) return null;
          let e = {
            content: this.content.toJSON()
          };
          return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
        }
        static fromJSON(e, n) {
          if (!n) return kGn.empty;
          let i = n.openStart || 0,
            r = n.openEnd || 0;
          if (typeof i != "number" || typeof r != "number") throw new RangeError("Invalid input for Slice.fromJSON");
          return new kGn(xp.fromJSON(e, n.content), i, r);
        }
        static maxOpen(e, n = !0) {
          let i = 0,
            r = 0;
          for (let s = e.firstChild; s && !s.isLeaf && (n || !s.type.spec.isolating); s = s.firstChild) i++;
          for (let s = e.lastChild; s && !s.isLeaf && (n || !s.type.spec.isolating); s = s.lastChild) r++;
          return new kGn(e, i, r);
        }
      }, Eg.empty = new Eg(xp.empty, 0, 0), Wia = class svu {
        constructor(e, n, i) {
          this.pos = e, this.path = n, this.parentOffset = i, this.depth = n.length / 3 - 1;
        }
        resolveDepth(e) {
          return e == null ? this.depth : e < 0 ? this.depth + e : e;
        }
        get parent() {
          return this.node(this.depth);
        }
        get doc() {
          return this.node(0);
        }
        node(e) {
          return this.path[this.resolveDepth(e) * 3];
        }
        index(e) {
          return this.path[this.resolveDepth(e) * 3 + 1];
        }
        indexAfter(e) {
          return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
        }
        start(e) {
          return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
        }
        end(e) {
          return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
        }
        before(e) {
          if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position before the top-level node");
          return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
        }
        after(e) {
          if (e = this.resolveDepth(e), !e) throw new RangeError("There is no position after the top-level node");
          return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
        }
        get textOffset() {
          return this.pos - this.path[this.path.length - 1];
        }
        get nodeAfter() {
          let e = this.parent,
            n = this.index(this.depth);
          if (n == e.childCount) return null;
          let i = this.pos - this.path[this.path.length - 1],
            r = e.child(n);
          return i ? e.child(n).cut(i) : r;
        }
        get nodeBefore() {
          let e = this.index(this.depth),
            n = this.pos - this.path[this.path.length - 1];
          return n ? this.parent.child(e).cut(0, n) : e == 0 ? null : this.parent.child(e - 1);
        }
        posAtIndex(e, n) {
          n = this.resolveDepth(n);
          let i = this.path[n * 3],
            r = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
          for (let s = 0; s < e; s++) r += i.child(s).nodeSize;
          return r;
        }
        marks() {
          let e = this.parent,
            n = this.index();
          if (e.content.size == 0) return mO.none;
          if (this.textOffset) return e.child(n).marks;
          let i = e.maybeChild(n - 1),
            r = e.maybeChild(n);
          if (!i) {
            let a = i;
            i = r, r = a;
          }
          let s = i.marks;
          for (var o = 0; o < s.length; o++) s[o].type.spec.inclusive === !1 && (!r || !s[o].isInSet(r.marks)) && (s = s[o--].removeFromSet(s));
          return s;
        }
        marksAcross(e) {
          let n = this.parent.maybeChild(this.index());
          if (!n || !n.isInline) return null;
          let i = n.marks,
            r = e.parent.maybeChild(e.index());
          for (var s = 0; s < i.length; s++) i[s].type.spec.inclusive === !1 && (!r || !i[s].isInSet(r.marks)) && (i = i[s--].removeFromSet(i));
          return i;
        }
        sharedDepth(e) {
          for (let n = this.depth; n > 0; n--) if (this.start(n) <= e && this.end(n) >= e) return n;
          return 0;
        }
        blockRange(e = this, n) {
          if (e.pos < this.pos) return e.blockRange(this);
          for (let i = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); i >= 0; i--) if (e.pos <= this.end(i) && (!n || n(this.node(i)))) return new Vui(this, e, i);
          return null;
        }
        sameParent(e) {
          return this.pos - this.parentOffset == e.pos - e.parentOffset;
        }
        max(e) {
          return e.pos > this.pos ? e : this;
        }
        min(e) {
          return e.pos < this.pos ? e : this;
        }
        toString() {
          let e = "";
          for (let n = 1; n <= this.depth; n++) e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
          return e + ":" + this.parentOffset;
        }
        static resolve(e, n) {
          if (!(n >= 0 && n <= e.content.size)) throw new RangeError("Position " + n + " out of range");
          let i = [],
            r = 0,
            s = n;
          for (let o = e;;) {
            let {
                index: a,
                offset: l
              } = o.content.findIndex(s),
              c = s - l;
            if (i.push(o, a, r + l), !c || (o = o.child(a), o.isText)) break;
            s = c - 1, r += l + 1;
          }
          return new svu(n, i, s);
        }
        static resolveCached(e, n) {
          let i = Gia.get(e);
          if (i) for (let s = 0; s < i.elts.length; s++) {
            let o = i.elts[s];
            if (o.pos == n) return o;
          } else Gia.set(e, i = new qvh());
          let r = i.elts[i.i] = svu.resolve(e, n);
          return i.i = (i.i + 1) % zvh, r;
        }
      }, qvh = class {
        constructor() {
          this.elts = [], this.i = 0;
        }
      }, zvh = 12, Gia = new WeakMap(), Vui = class {
        constructor(t, e, n) {
          this.$from = t, this.$to = e, this.depth = n;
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
      }, Vvh = Object.create(null), WHe = class ovu {
        constructor(e, n, i, r = mO.none) {
          this.type = e, this.attrs = n, this.marks = r, this.content = i || xp.empty;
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
        child(e) {
          return this.content.child(e);
        }
        maybeChild(e) {
          return this.content.maybeChild(e);
        }
        forEach(e) {
          this.content.forEach(e);
        }
        nodesBetween(e, n, i, r = 0) {
          this.content.nodesBetween(e, n, i, r, this);
        }
        descendants(e) {
          this.nodesBetween(0, this.content.size, e);
        }
        get textContent() {
          return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
        }
        textBetween(e, n, i, r) {
          return this.content.textBetween(e, n, i, r);
        }
        get firstChild() {
          return this.content.firstChild;
        }
        get lastChild() {
          return this.content.lastChild;
        }
        eq(e) {
          return this == e || this.sameMarkup(e) && this.content.eq(e.content);
        }
        sameMarkup(e) {
          return this.hasMarkup(e.type, e.attrs, e.marks);
        }
        hasMarkup(e, n, i) {
          return this.type == e && oDr(this.attrs, n || e.defaultAttrs || Vvh) && mO.sameSet(this.marks, i || mO.none);
        }
        copy(e = null) {
          return e == this.content ? this : new ovu(this.type, this.attrs, e, this.marks);
        }
        mark(e) {
          return e == this.marks ? this : new ovu(this.type, this.attrs, this.content, e);
        }
        cut(e, n = this.content.size) {
          return e == 0 && n == this.content.size ? this : this.copy(this.content.cut(e, n));
        }
        slice(e, n = this.content.size, i = !1) {
          if (e == n) return Eg.empty;
          let r = this.resolve(e),
            s = this.resolve(n),
            o = i ? 0 : r.sharedDepth(n),
            a = r.start(o),
            c = r.node(o).content.cut(r.pos - a, s.pos - a);
          return new Eg(c, r.depth - o, s.depth - o);
        }
        replace(e, n, i) {
          return s11(this.resolve(e), this.resolve(n), i);
        }
        nodeAt(e) {
          for (let n = this;;) {
            let {
              index: i,
              offset: r
            } = n.content.findIndex(e);
            if (n = n.maybeChild(i), !n) return null;
            if (r == e || n.isText) return n;
            e -= r + 1;
          }
        }
        childAfter(e) {
          let {
            index: n,
            offset: i
          } = this.content.findIndex(e);
          return {
            node: this.content.maybeChild(n),
            index: n,
            offset: i
          };
        }
        childBefore(e) {
          if (e == 0) return {
            node: null,
            index: 0,
            offset: 0
          };
          let {
            index: n,
            offset: i
          } = this.content.findIndex(e);
          if (i < e) return {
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
        resolve(e) {
          return Wia.resolveCached(this, e);
        }
        resolveNoCache(e) {
          return Wia.resolve(this, e);
        }
        rangeHasMark(e, n, i) {
          let r = !1;
          return n > e && this.nodesBetween(e, n, s => (i.isInSet(s.marks) && (r = !0), !r)), r;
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
          let e = this.type.name;
          return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Pvh(this.marks, e);
        }
        contentMatchAt(e) {
          let n = this.type.contentMatch.matchFragment(this.content, 0, e);
          if (!n) throw new Error("Called contentMatchAt on a node with invalid content");
          return n;
        }
        canReplace(e, n, i = xp.empty, r = 0, s = i.childCount) {
          let o = this.contentMatchAt(e).matchFragment(i, r, s),
            a = o && o.matchFragment(this.content, n);
          if (!a || !a.validEnd) return !1;
          for (let l = r; l < s; l++) if (!this.type.allowsMarks(i.child(l).marks)) return !1;
          return !0;
        }
        canReplaceWith(e, n, i, r) {
          if (r && !this.type.allowsMarks(r)) return !1;
          let s = this.contentMatchAt(e).matchType(i),
            o = s && s.matchFragment(this.content, n);
          return o ? o.validEnd : !1;
        }
        canAppend(e) {
          return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
        }
        check() {
          this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
          let e = mO.none;
          for (let n = 0; n < this.marks.length; n++) {
            let i = this.marks[n];
            i.type.checkAttrs(i.attrs), e = i.addToSet(e);
          }
          if (!mO.sameSet(e, this.marks)) throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map(n => n.type.name)}`);
          this.content.forEach(n => n.check());
        }
        toJSON() {
          let e = {
            type: this.type.name
          };
          for (let n in this.attrs) {
            e.attrs = this.attrs;
            break;
          }
          return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map(n => n.toJSON())), e;
        }
        static fromJSON(e, n) {
          if (!n) throw new RangeError("Invalid input for Node.fromJSON");
          let i;
          if (n.marks) {
            if (!Array.isArray(n.marks)) throw new RangeError("Invalid mark data for Node.fromJSON");
            i = n.marks.map(e.markFromJSON);
          }
          if (n.type == "text") {
            if (typeof n.text != "string") throw new RangeError("Invalid text node in JSON");
            return e.text(n.text, i);
          }
          let r = xp.fromJSON(e, n.content),
            s = e.nodeType(n.type).create(n.attrs, r, i);
          return s.type.checkAttrs(s.attrs), s;
        }
      }, WHe.prototype.text = void 0, Kvh = class avu extends WHe {
        constructor(e, n, i, r) {
          if (super(e, n, null, r), !i) throw new RangeError("Empty text nodes are not allowed");
          this.text = i;
        }
        toString() {
          return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Pvh(this.marks, JSON.stringify(this.text));
        }
        get textContent() {
          return this.text;
        }
        textBetween(e, n) {
          return this.text.slice(e, n);
        }
        get nodeSize() {
          return this.text.length;
        }
        mark(e) {
          return e == this.marks ? this : new avu(this.type, this.attrs, this.text, e);
        }
        withText(e) {
          return e == this.text ? this : new avu(this.type, this.attrs, e, this.marks);
        }
        cut(e = 0, n = this.text.length) {
          return e == 0 && n == this.text.length ? this : this.withText(this.text.slice(e, n));
        }
        eq(e) {
          return this.sameMarkup(e) && this.text == e.text;
        }
        toJSON() {
          let e = super.toJSON();
          return e.text = this.text, e;
        }
      }, wyn = class vuy {
        constructor(e) {
          this.validEnd = e, this.next = [], this.wrapCache = [];
        }
        static parse(e, n) {
          let i = new Yvh(e, n);
          if (i.next == null) return vuy.empty;
          let r = Mvh(i);
          i.next && i.err("Unexpected trailing text");
          let s = p11(h11(r));
          return m11(s, i), s;
        }
        matchType(e) {
          for (let n = 0; n < this.next.length; n++) if (this.next[n].type == e) return this.next[n].next;
          return null;
        }
        matchFragment(e, n = 0, i = e.childCount) {
          let r = this;
          for (let s = n; r && s < i; s++) r = r.matchType(e.child(s).type);
          return r;
        }
        get inlineContent() {
          return this.next.length != 0 && this.next[0].type.isInline;
        }
        get defaultType() {
          for (let e = 0; e < this.next.length; e++) {
            let {
              type: n
            } = this.next[e];
            if (!(n.isText || n.hasRequiredAttrs())) return n;
          }
          return null;
        }
        compatible(e) {
          for (let n = 0; n < this.next.length; n++) for (let i = 0; i < e.next.length; i++) if (this.next[n].type == e.next[i].type) return !0;
          return !1;
        }
        fillBefore(e, n = !1, i = 0) {
          let r = [this];
          function s(o, a) {
            let l = o.matchFragment(e, i);
            if (l && (!n || l.validEnd)) return xp.from(a.map(c => c.createAndFill()));
            for (let c = 0; c < o.next.length; c++) {
              let {
                type: u,
                next: d
              } = o.next[c];
              if (!(u.isText || u.hasRequiredAttrs()) && r.indexOf(d) == -1) {
                r.push(d);
                let h = s(d, a.concat(u));
                if (h) return h;
              }
            }
            return null;
          }
          return s(this, []);
        }
        findWrapping(e) {
          for (let i = 0; i < this.wrapCache.length; i += 2) if (this.wrapCache[i] == e) return this.wrapCache[i + 1];
          let n = this.computeWrapping(e);
          return this.wrapCache.push(e, n), n;
        }
        computeWrapping(e) {
          let n = Object.create(null),
            i = [{
              match: this,
              type: null,
              via: null
            }];
          for (; i.length;) {
            let r = i.shift(),
              s = r.match;
            if (s.matchType(e)) {
              let o = [];
              for (let a = r; a.type; a = a.via) o.push(a.type);
              return o.reverse();
            }
            for (let o = 0; o < s.next.length; o++) {
              let {
                type: a,
                next: l
              } = s.next[o];
              !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in n) && (!r.type || l.validEnd) && (i.push({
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
        edge(e) {
          if (e >= this.next.length) throw new RangeError(`There's no ${e}th edge in this content match`);
          return this.next[e];
        }
        toString() {
          let e = [];
          function n(i) {
            e.push(i);
            for (let r = 0; r < i.next.length; r++) e.indexOf(i.next[r].next) == -1 && n(i.next[r].next);
          }
          return n(this), e.map((i, r) => {
            let s = r + (i.validEnd ? "*" : " ") + " ";
            for (let o = 0; o < i.next.length; o++) s += (o ? ", " : "") + i.next[o].type.name + "->" + e.indexOf(i.next[o].next);
            return s;
          }).join(`
`);
        }
      }, wyn.empty = new wyn(!0), Yvh = class {
        constructor(t, e) {
          this.string = t, this.nodeTypes = e, this.inline = null, this.pos = 0, this.tokens = t.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
        }
        get next() {
          return this.tokens[this.pos];
        }
        eat(t) {
          return this.next == t && (this.pos++ || !0);
        }
        err(t) {
          throw new SyntaxError(t + " (in content expression '" + this.string + "')");
        }
      }, qia = class _uy {
        constructor(e, n, i) {
          this.name = e, this.schema = n, this.spec = i, this.markSet = null, this.groups = i.group ? i.group.split(" ") : [], this.attrs = Uvh(e, i.attrs), this.defaultAttrs = Ovh(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(i.inline || e == "text"), this.isText = e == "text";
        }
        get isInline() {
          return !this.isBlock;
        }
        get isTextblock() {
          return this.isBlock && this.inlineContent;
        }
        get isLeaf() {
          return this.contentMatch == wyn.empty;
        }
        get isAtom() {
          return this.isLeaf || !!this.spec.atom;
        }
        isInGroup(e) {
          return this.groups.indexOf(e) > -1;
        }
        get whitespace() {
          return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
        }
        hasRequiredAttrs() {
          for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
          return !1;
        }
        compatibleContent(e) {
          return this == e || this.contentMatch.compatible(e.contentMatch);
        }
        computeAttrs(e) {
          return !e && this.defaultAttrs ? this.defaultAttrs : Fvh(this.attrs, e);
        }
        create(e = null, n, i) {
          if (this.isText) throw new Error("NodeType.create can't construct text nodes");
          return new WHe(this, this.computeAttrs(e), xp.from(n), mO.setFrom(i));
        }
        createChecked(e = null, n, i) {
          return n = xp.from(n), this.checkContent(n), new WHe(this, this.computeAttrs(e), n, mO.setFrom(i));
        }
        createAndFill(e = null, n, i) {
          if (e = this.computeAttrs(e), n = xp.from(n), n.size) {
            let o = this.contentMatch.fillBefore(n);
            if (!o) return null;
            n = o.append(n);
          }
          let r = this.contentMatch.matchFragment(n),
            s = r && r.fillBefore(xp.empty, !0);
          return s ? new WHe(this, e, n.append(s), mO.setFrom(i)) : null;
        }
        validContent(e) {
          let n = this.contentMatch.matchFragment(e);
          if (!n || !n.validEnd) return !1;
          for (let i = 0; i < e.childCount; i++) if (!this.allowsMarks(e.child(i).marks)) return !1;
          return !0;
        }
        checkContent(e) {
          if (!this.validContent(e)) throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
        }
        checkAttrs(e) {
          Bvh(this.attrs, e, "node", this.name);
        }
        allowsMarkType(e) {
          return this.markSet == null || this.markSet.indexOf(e) > -1;
        }
        allowsMarks(e) {
          if (this.markSet == null) return !0;
          for (let n = 0; n < e.length; n++) if (!this.allowsMarkType(e[n].type)) return !1;
          return !0;
        }
        allowedMarks(e) {
          if (this.markSet == null) return e;
          let n;
          for (let i = 0; i < e.length; i++) this.allowsMarkType(e[i].type) ? n && n.push(e[i]) : n || (n = e.slice(0, i));
          return n ? n.length ? n : mO.none : e;
        }
        static compile(e, n) {
          let i = Object.create(null);
          e.forEach((s, o) => i[s] = new _uy(s, n, o));
          let r = n.spec.topNode || "doc";
          if (!i[r]) throw new RangeError("Schema is missing its top node type ('" + r + "')");
          if (!i.text) throw new RangeError("Every schema needs a 'text' type");
          for (let s in i.text.attrs) throw new RangeError("The text node type should not have attributes");
          return i;
        }
      }, Xvh = class {
        constructor(t, e, n) {
          this.hasDefault = Object.prototype.hasOwnProperty.call(n, "default"), this.default = n.default, this.validate = typeof n.validate == "string" ? f11(t, e, n.validate) : n.validate;
        }
        get isRequired() {
          return !this.hasDefault;
        }
      }, zia = class buy {
        constructor(e, n, i, r) {
          this.name = e, this.rank = n, this.schema = i, this.spec = r, this.attrs = Uvh(e, r.attrs), this.excluded = null;
          let s = Ovh(this.attrs);
          this.instance = s ? new mO(this, s) : null;
        }
        create(e = null) {
          return !e && this.instance ? this.instance : new mO(this, Fvh(this.attrs, e));
        }
        static compile(e, n) {
          let i = Object.create(null),
            r = 0;
          return e.forEach((s, o) => i[s] = new buy(s, r++, n, o)), i;
        }
        removeFromSet(e) {
          for (var n = 0; n < e.length; n++) e[n].type == this && (e = e.slice(0, n).concat(e.slice(n + 1)), n--);
          return e;
        }
        isInSet(e) {
          for (let n = 0; n < e.length; n++) if (e[n].type == this) return e[n];
        }
        checkAttrs(e) {
          Bvh(this.attrs, e, "mark", this.name);
        }
        excludes(e) {
          return this.excluded.indexOf(e) > -1;
        }
      }, Via = class {
        constructor(t) {
          this.linebreakReplacement = null, this.cached = Object.create(null);
          let e = this.spec = {};
          for (let i in t) e[i] = t[i];
          e.nodes = cne.from(t.nodes), e.marks = cne.from(t.marks || {}), this.nodes = qia.compile(this.spec.nodes, this), this.marks = zia.compile(this.spec.marks, this);
          let n = Object.create(null);
          for (let i in this.nodes) {
            if (i in this.marks) throw new RangeError(i + " can not be both a node and a mark");
            let r = this.nodes[i],
              s = r.spec.content || "",
              o = r.spec.marks;
            if (r.contentMatch = n[s] || (n[s] = wyn.parse(s, this.nodes)), r.inlineContent = r.contentMatch.inlineContent, r.spec.linebreakReplacement) {
              if (this.linebreakReplacement) throw new RangeError("Multiple linebreak nodes defined");
              if (!r.isInline || !r.isLeaf) throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
              this.linebreakReplacement = r;
            }
            r.markSet = o == "_" ? null : o ? jvh(this, o.split(" ")) : o == "" || !r.inlineContent ? [] : null;
          }
          for (let i in this.marks) {
            let r = this.marks[i],
              s = r.spec.excludes;
            r.excluded = s == null ? [r] : s == "" ? [] : jvh(this, s.split(" "));
          }
          this.nodeFromJSON = i => WHe.fromJSON(this, i), this.markFromJSON = i => mO.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = Object.create(null);
        }
        node(t, e = null, n, i) {
          if (typeof t == "string") t = this.nodeType(t);else if (t instanceof qia) {
            if (t.schema != this) throw new RangeError("Node type from different schema used (" + t.name + ")");
          } else throw new RangeError("Invalid node type: " + t);
          return t.createChecked(e, n, i);
        }
        text(t, e) {
          let n = this.nodes.text;
          return new Kvh(n, n.defaultAttrs, t, mO.setFrom(e));
        }
        mark(t, e) {
          return typeof t == "string" && (t = this.marks[t]), t.create(e);
        }
        nodeType(t) {
          let e = this.nodes[t];
          if (!e) throw new RangeError("Unknown node type: " + t);
          return e;
        }
      }