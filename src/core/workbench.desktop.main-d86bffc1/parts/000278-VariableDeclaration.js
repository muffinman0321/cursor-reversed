var qfs,
  zfs,
  Kfs,
  Yfs,
  SCn,
  Xfs,
  PIi,
  rZe,
  Zfs,
  LIi,
  XV,
  KY,
  NIi,
  Gvt,
  OIi,
  kCn,
  Rse,
  Ree,
  Ppl,
  Qfs,
  Jfs,
  jvt,
  FIi,
  N6e = W({
    "index.js"() {
      I(), Kve(), qfs = 65535, zfs = Math.pow(2, 16), Kfs = 1, Yfs = 2, SCn = 4, Xfs = 8, PIi = class {
        constructor(e, t, n) {
          this.pos = e, this.delInfo = t, this.recover = n;
        }
        get deleted() {
          return (this.delInfo & Xfs) > 0;
        }
        get deletedBefore() {
          return (this.delInfo & (Kfs | SCn)) > 0;
        }
        get deletedAfter() {
          return (this.delInfo & (Yfs | SCn)) > 0;
        }
        get deletedAcross() {
          return (this.delInfo & SCn) > 0;
        }
      }, rZe = class Gan {
        constructor(t, n = !1) {
          if (this.ranges = t, this.inverted = n, !t.length && Gan.empty) return Gan.empty;
        }
        recover(t) {
          let n = 0,
            i = Spl(t);
          if (!this.inverted) for (let r = 0; r < i; r++) n += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
          return this.ranges[i * 3] + n + Ntf(t);
        }
        mapResult(t, n = 1) {
          return this._map(t, n, !1);
        }
        map(t, n = 1) {
          return this._map(t, n, !0);
        }
        _map(t, n, i) {
          let r = 0,
            s = this.inverted ? 2 : 1,
            o = this.inverted ? 1 : 2;
          for (let a = 0; a < this.ranges.length; a += 3) {
            let c = this.ranges[a] - (this.inverted ? r : 0);
            if (c > t) break;
            let l = this.ranges[a + s],
              u = this.ranges[a + o],
              h = c + l;
            if (t <= h) {
              let p = l ? t == c ? -1 : t == h ? 1 : n : n,
                g = c + r + (p < 0 ? 0 : u);
              if (i) return g;
              let f = t == (n < 0 ? c : h) ? null : Ltf(a / 3, t - c),
                v = 0;
              return l && (v |= t == c ? Yfs : t == h ? Kfs : SCn, (n < 0 ? t != c : t != h) && (v |= Xfs)), new PIi(g, v, f);
            }
            r += u - l;
          }
          return i ? t + r : new PIi(t + r, 0, null);
        }
        touches(t, n) {
          let i = 0,
            r = Spl(n),
            s = this.inverted ? 2 : 1,
            o = this.inverted ? 1 : 2;
          for (let a = 0; a < this.ranges.length; a += 3) {
            let c = this.ranges[a] - (this.inverted ? i : 0);
            if (c > t) break;
            let l = this.ranges[a + s],
              u = c + l;
            if (t <= u && a == r * 3) return !0;
            i += this.ranges[a + o] - l;
          }
          return !1;
        }
        forEach(t) {
          let n = this.inverted ? 2 : 1,
            i = this.inverted ? 1 : 2;
          for (let r = 0, s = 0; r < this.ranges.length; r += 3) {
            let o = this.ranges[r],
              a = o - (this.inverted ? s : 0),
              c = o + (this.inverted ? 0 : s),
              l = this.ranges[r + n],
              u = this.ranges[r + i];
            t(a, a + l, c, c + u), s += u - l;
          }
        }
        invert() {
          return new Gan(this.ranges, !this.inverted);
        }
        toString() {
          return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
        }
        static offset(t) {
          return t == 0 ? Gan.empty : new Gan(t < 0 ? [0, -t, 0] : [0, 0, t]);
        }
      }, rZe.empty = new rZe([]), Zfs = class yUa {
        constructor(t, n, i = 0, r = t ? t.length : 0) {
          this.mirror = n, this.from = i, this.to = r, this._maps = t || [], this.ownData = !(t || n);
        }
        get maps() {
          return this._maps;
        }
        slice(t = 0, n = this.maps.length) {
          return new yUa(this._maps, this.mirror, t, n);
        }
        appendMap(t, n) {
          this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(t), n != null && this.setMirror(this._maps.length - 1, n);
        }
        appendMapping(t) {
          for (let n = 0, i = this._maps.length; n < t._maps.length; n++) {
            let r = t.getMirror(n);
            this.appendMap(t._maps[n], r != null && r < n ? i + r : void 0);
          }
        }
        getMirror(t) {
          if (this.mirror) {
            for (let n = 0; n < this.mirror.length; n++) if (this.mirror[n] == t) return this.mirror[n + (n % 2 ? -1 : 1)];
          }
        }
        setMirror(t, n) {
          this.mirror || (this.mirror = []), this.mirror.push(t, n);
        }
        appendMappingInverted(t) {
          for (let n = t.maps.length - 1, i = this._maps.length + t._maps.length; n >= 0; n--) {
            let r = t.getMirror(n);
            this.appendMap(t._maps[n].invert(), r != null && r > n ? i - r - 1 : void 0);
          }
        }
        invert() {
          let t = new yUa();
          return t.appendMappingInverted(this), t;
        }
        map(t, n = 1) {
          if (this.mirror) return this._map(t, n, !0);
          for (let i = this.from; i < this.to; i++) t = this._maps[i].map(t, n);
          return t;
        }
        mapResult(t, n = 1) {
          return this._map(t, n, !1);
        }
        _map(t, n, i) {
          let r = 0;
          for (let s = this.from; s < this.to; s++) {
            let o = this._maps[s],
              a = o.mapResult(t, n);
            if (a.recover != null) {
              let c = this.getMirror(s);
              if (c != null && c > s && c < this.to) {
                s = c, t = this._maps[c].recover(a.recover);
                continue;
              }
            }
            r |= a.delInfo, t = a.pos;
          }
          return i ? t : new PIi(t, r, null);
        }
      }, LIi = Object.create(null), XV = class {
        getMap() {
          return rZe.empty;
        }
        merge(e) {
          return null;
        }
        static fromJSON(e, t) {
          if (!t || !t.stepType) throw new RangeError("Invalid input for Step.fromJSON");
          let n = LIi[t.stepType];
          if (!n) throw new RangeError(`No step type ${t.stepType} defined`);
          return n.fromJSON(e, t);
        }
        static jsonID(e, t) {
          if (e in LIi) throw new RangeError("Duplicate use of step JSON ID " + e);
          return LIi[e] = t, t.prototype.jsonID = e, t;
        }
      }, KY = class cri {
        constructor(t, n) {
          this.doc = t, this.failed = n;
        }
        static ok(t) {
          return new cri(t, null);
        }
        static fail(t) {
          return new cri(null, t);
        }
        static fromReplace(t, n, i, r) {
          try {
            return cri.ok(t.replace(n, i, r));
          } catch (s) {
            if (s instanceof m6t) return cri.fail(s.message);
            throw s;
          }
        }
      }, NIi = class lri extends XV {
        constructor(t, n, i) {
          super(), this.from = t, this.to = n, this.mark = i;
        }
        apply(t) {
          let n = t.slice(this.from, this.to),
            i = t.resolve(this.from),
            r = i.node(i.sharedDepth(this.to)),
            s = new gm(Hfs(n.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), r), n.openStart, n.openEnd);
          return KY.fromReplace(t, this.from, this.to, s);
        }
        invert() {
          return new Gvt(this.from, this.to, this.mark);
        }
        map(t) {
          let n = t.mapResult(this.from, 1),
            i = t.mapResult(this.to, -1);
          return n.deleted && i.deleted || n.pos >= i.pos ? null : new lri(n.pos, i.pos, this.mark);
        }
        merge(t) {
          return t instanceof lri && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from ? new lri(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark) : null;
        }
        toJSON() {
          return {
            stepType: "addMark",
            mark: this.mark.toJSON(),
            from: this.from,
            to: this.to
          };
        }
        static fromJSON(t, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON");
          return new lri(n.from, n.to, t.markFromJSON(n.mark));
        }
      }, XV.jsonID("addMark", NIi), Gvt = class uri extends XV {
        constructor(t, n, i) {
          super(), this.from = t, this.to = n, this.mark = i;
        }
        apply(t) {
          let n = t.slice(this.from, this.to),
            i = new gm(Hfs(n.content, r => r.mark(this.mark.removeFromSet(r.marks)), t), n.openStart, n.openEnd);
          return KY.fromReplace(t, this.from, this.to, i);
        }
        invert() {
          return new NIi(this.from, this.to, this.mark);
        }
        map(t) {
          let n = t.mapResult(this.from, 1),
            i = t.mapResult(this.to, -1);
          return n.deleted && i.deleted || n.pos >= i.pos ? null : new uri(n.pos, i.pos, this.mark);
        }
        merge(t) {
          return t instanceof uri && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from ? new uri(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark) : null;
        }
        toJSON() {
          return {
            stepType: "removeMark",
            mark: this.mark.toJSON(),
            from: this.from,
            to: this.to
          };
        }
        static fromJSON(t, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
          return new uri(n.from, n.to, t.markFromJSON(n.mark));
        }
      }, XV.jsonID("removeMark", Gvt), OIi = class dri extends XV {
        constructor(t, n) {
          super(), this.pos = t, this.mark = n;
        }
        apply(t) {
          let n = t.nodeAt(this.pos);
          if (!n) return KY.fail("No node at mark step's position");
          let i = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
          return KY.fromReplace(t, this.pos, this.pos + 1, new gm(jd.from(i), 0, n.isLeaf ? 0 : 1));
        }
        invert(t) {
          let n = t.nodeAt(this.pos);
          if (n) {
            let i = this.mark.addToSet(n.marks);
            if (i.length == n.marks.length) {
              for (let r = 0; r < n.marks.length; r++) if (!n.marks[r].isInSet(i)) return new dri(this.pos, n.marks[r]);
              return new dri(this.pos, this.mark);
            }
          }
          return new kCn(this.pos, this.mark);
        }
        map(t) {
          let n = t.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new dri(n.pos, this.mark);
        }
        toJSON() {
          return {
            stepType: "addNodeMark",
            pos: this.pos,
            mark: this.mark.toJSON()
          };
        }
        static fromJSON(t, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
          return new dri(n.pos, t.markFromJSON(n.mark));
        }
      }, XV.jsonID("addNodeMark", OIi), kCn = class SUa extends XV {
        constructor(t, n) {
          super(), this.pos = t, this.mark = n;
        }
        apply(t) {
          let n = t.nodeAt(this.pos);
          if (!n) return KY.fail("No node at mark step's position");
          let i = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
          return KY.fromReplace(t, this.pos, this.pos + 1, new gm(jd.from(i), 0, n.isLeaf ? 0 : 1));
        }
        invert(t) {
          let n = t.nodeAt(this.pos);
          return !n || !this.mark.isInSet(n.marks) ? this : new OIi(this.pos, this.mark);
        }
        map(t) {
          let n = t.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new SUa(n.pos, this.mark);
        }
        toJSON() {
          return {
            stepType: "removeNodeMark",
            pos: this.pos,
            mark: this.mark.toJSON()
          };
        }
        static fromJSON(t, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
          return new SUa(n.pos, t.markFromJSON(n.mark));
        }
      }, XV.jsonID("removeNodeMark", kCn), Rse = class Ult extends XV {
        constructor(t, n, i, r = !1) {
          super(), this.from = t, this.to = n, this.slice = i, this.structure = r;
        }
        apply(t) {
          return this.structure && Wfs(t, this.from, this.to) ? KY.fail("Structure replace would overwrite content") : KY.fromReplace(t, this.from, this.to, this.slice);
        }
        getMap() {
          return new rZe([this.from, this.to - this.from, this.slice.size]);
        }
        invert(t) {
          return new Ult(this.from, this.from + this.slice.size, t.slice(this.from, this.to));
        }
        map(t) {
          let n = t.mapResult(this.to, -1),
            i = this.from == this.to && Ult.MAP_BIAS < 0 ? n : t.mapResult(this.from, 1);
          return i.deletedAcross && n.deletedAcross ? null : new Ult(i.pos, Math.max(i.pos, n.pos), this.slice, this.structure);
        }
        merge(t) {
          if (!(t instanceof Ult) || t.structure || this.structure) return null;
          if (this.from + this.slice.size == t.from && !this.slice.openEnd && !t.slice.openStart) {
            let n = this.slice.size + t.slice.size == 0 ? gm.empty : new gm(this.slice.content.append(t.slice.content), this.slice.openStart, t.slice.openEnd);
            return new Ult(this.from, this.to + (t.to - t.from), n, this.structure);
          } else if (t.to == this.from && !this.slice.openStart && !t.slice.openEnd) {
            let n = this.slice.size + t.slice.size == 0 ? gm.empty : new gm(t.slice.content.append(this.slice.content), t.slice.openStart, this.slice.openEnd);
            return new Ult(t.from, this.to, n, this.structure);
          } else return null;
        }
        toJSON() {
          let t = {
            stepType: "replace",
            from: this.from,
            to: this.to
          };
          return this.slice.size && (t.slice = this.slice.toJSON()), this.structure && (t.structure = !0), t;
        }
        static fromJSON(t, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON");
          return new Ult(n.from, n.to, gm.fromJSON(t, n.slice), !!n.structure);
        }
      }, Rse.MAP_BIAS = 1, XV.jsonID("replace", Rse), Ree = class bPr extends XV {
        constructor(t, n, i, r, s, o, a = !1) {
          super(), this.from = t, this.to = n, this.gapFrom = i, this.gapTo = r, this.slice = s, this.insert = o, this.structure = a;
        }
        apply(t) {
          if (this.structure && (Wfs(t, this.from, this.gapFrom) || Wfs(t, this.gapTo, this.to))) return KY.fail("Structure gap-replace would overwrite content");
          let n = t.slice(this.gapFrom, this.gapTo);
          if (n.openStart || n.openEnd) return KY.fail("Gap is not a flat range");
          let i = this.slice.insertAt(this.insert, n.content);
          return i ? KY.fromReplace(t, this.from, this.to, i) : KY.fail("Content does not fit in gap");
        }
        getMap() {
          return new rZe([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
        }
        invert(t) {
          let n = this.gapTo - this.gapFrom;
          return new bPr(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, t.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
        }
        map(t) {
          let n = t.mapResult(this.from, 1),
            i = t.mapResult(this.to, -1),
            r = this.from == this.gapFrom ? n.pos : t.map(this.gapFrom, -1),
            s = this.to == this.gapTo ? i.pos : t.map(this.gapTo, 1);
          return n.deletedAcross && i.deletedAcross || r < n.pos || s > i.pos ? null : new bPr(n.pos, i.pos, r, s, this.slice, this.insert, this.structure);
        }
        toJSON() {
          let t = {
            stepType: "replaceAround",
            from: this.from,
            to: this.to,
            gapFrom: this.gapFrom,
            gapTo: this.gapTo,
            insert: this.insert
          };
          return this.slice.size && (t.slice = this.slice.toJSON()), this.structure && (t.structure = !0), t;
        }
        static fromJSON(t, n) {
          if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
          return new bPr(n.from, n.to, n.gapFrom, n.gapTo, gm.fromJSON(t, n.slice), n.insert, !!n.structure);
        }
      }, XV.jsonID("replaceAround", Ree), Ppl = class {
        constructor(e, t, n) {
          this.$from = e, this.$to = t, this.unplaced = n, this.frontier = [], this.placed = jd.empty;
          for (let i = 0; i <= e.depth; i++) {
            let r = e.node(i);
            this.frontier.push({
              type: r.type,
              match: r.contentMatchAt(e.indexAfter(i))
            });
          }
          for (let i = e.depth; i > 0; i--) this.placed = jd.from(e.node(i).copy(this.placed));
        }
        get depth() {
          return this.frontier.length - 1;
        }
        fit() {
          for (; this.unplaced.size;) {
            let c = this.findFittable();
            c ? this.placeNodes(c) : this.openMore() || this.dropNode();
          }
          let e = this.mustMoveInline(),
            t = this.placed.size - this.depth - this.$from.depth,
            n = this.$from,
            i = this.close(e < 0 ? this.$to : n.doc.resolve(e));
          if (!i) return null;
          let r = this.placed,
            s = n.depth,
            o = i.depth;
          for (; s && o && r.childCount == 1;) r = r.firstChild.content, s--, o--;
          let a = new gm(r, s, o);
          return e > -1 ? new Ree(n.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || n.pos != this.$to.pos ? new Rse(n.pos, i.pos, a) : null;
        }
        findFittable() {
          let e = this.unplaced.openStart;
          for (let t = this.unplaced.content, n = 0, i = this.unplaced.openEnd; n < e; n++) {
            let r = t.firstChild;
            if (t.childCount > 1 && (i = 0), r.type.spec.isolating && i <= n) {
              e = n;
              break;
            }
            t = r.content;
          }
          for (let t = 1; t <= 2; t++) for (let n = t == 1 ? e : this.unplaced.openStart; n >= 0; n--) {
            let i,
              r = null;
            n ? (r = xpl(this.unplaced.content, n - 1).firstChild, i = r.content) : i = this.unplaced.content;
            let s = i.firstChild;
            for (let o = this.depth; o >= 0; o--) {
              let {
                  type: a,
                  match: c
                } = this.frontier[o],
                l,
                u = null;
              if (t == 1 && (s ? c.matchType(s.type) || (u = c.fillBefore(jd.from(s), !1)) : r && a.compatibleContent(r.type))) return {
                sliceDepth: n,
                frontierDepth: o,
                parent: r,
                inject: u
              };
              if (t == 2 && s && (l = c.findWrapping(s.type))) return {
                sliceDepth: n,
                frontierDepth: o,
                parent: r,
                wrap: l
              };
              if (r && c.matchType(r.type)) break;
            }
          }
        }
        openMore() {
          let {
            content: e,
            openStart: t,
            openEnd: n
          } = this.unplaced;
          return Rpl(e, -1) <= t ? !1 : (this.unplaced.size > 1 && Rpl(e, 1) > n && n++, this.unplaced = new gm(e, t + 1, n), !0);
        }
        dropNode() {
          let {
              content: e,
              openStart: t,
              openEnd: n
            } = this.unplaced,
            i = xpl(e, t);
          if (i.childCount <= 1 && t > 0) {
            let r = e.size - t <= t + i.size;
            this.unplaced = new gm(bCn(e, t - 1, 1), t - 1, r ? t - 1 : n);
          } else this.unplaced = new gm(bCn(e, t, 1), t, n);
        }
        placeNodes({
          sliceDepth: e,
          frontierDepth: t,
          parent: n,
          inject: i,
          wrap: r
        }) {
          for (; this.depth > t;) this.closeFrontierNode();
          if (r) for (let f = 0; f < r.length; f++) this.openFrontierNode(r[f]);
          let s = this.unplaced,
            o = n ? n.content : s.content,
            a = s.openStart - e,
            c = 0,
            l = [],
            {
              match: u,
              type: h
            } = this.frontier[t];
          if (i) {
            for (let f = 0; f < i.childCount; f++) l.push(i.child(f));
            u = u.matchFragment(i);
          }
          let p = o.size + e - (s.content.size - s.openEnd);
          for (; c < o.childCount;) {
            let f = o.child(c),
              v = u.matchType(f.type);
            if (!v) break;
            c++, (c > 1 || a == 0 || f.content.size) && (u = v, l.push(Apl(f.mark(h.allowedMarks(f.marks)), c == 1 ? a : 0, c == o.childCount ? p : -1)));
          }
          let g = c == o.childCount;
          g || (p = -1), this.placed = yCn(this.placed, t, jd.from(l)), this.frontier[t].match = u, g && p < 0 && n && n.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
          for (let f = 0, v = o; f < p; f++) {
            let b = v.lastChild;
            this.frontier.push({
              type: b.type,
              match: b.contentMatchAt(b.childCount)
            }), v = b.content;
          }
          this.unplaced = g ? e == 0 ? gm.empty : new gm(bCn(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new gm(bCn(s.content, e, c), s.openStart, s.openEnd);
        }
        mustMoveInline() {
          if (!this.$to.parent.isTextblock) return -1;
          let e = this.frontier[this.depth],
            t;
          if (!e.type.isTextblock || !Vfs(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth) return -1;
          let {
              depth: n
            } = this.$to,
            i = this.$to.after(n);
          for (; n > 1 && i == this.$to.end(--n);) ++i;
          return i;
        }
        findCloseLevel(e) {
          e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
            let {
                match: n,
                type: i
              } = this.frontier[t],
              r = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)),
              s = Vfs(e, t, i, n, r);
            if (s) {
              for (let o = t - 1; o >= 0; o--) {
                let {
                    match: a,
                    type: c
                  } = this.frontier[o],
                  l = Vfs(e, o, c, a, !0);
                if (!l || l.childCount) continue e;
              }
              return {
                depth: t,
                fit: s,
                move: r ? e.doc.resolve(e.after(t + 1)) : e
              };
            }
          }
        }
        close(e) {
          let t = this.findCloseLevel(e);
          if (!t) return null;
          for (; this.depth > t.depth;) this.closeFrontierNode();
          t.fit.childCount && (this.placed = yCn(this.placed, t.depth, t.fit)), e = t.move;
          for (let n = t.depth + 1; n <= e.depth; n++) {
            let i = e.node(n),
              r = i.type.contentMatch.fillBefore(i.content, !0, e.index(n));
            this.openFrontierNode(i.type, i.attrs, r);
          }
          return e;
        }
        openFrontierNode(e, t = null, n) {
          let i = this.frontier[this.depth];
          i.match = i.match.matchType(e), this.placed = yCn(this.placed, this.depth, jd.from(e.create(t, n))), this.frontier.push({
            type: e,
            match: e.contentMatch
          });
        }
        closeFrontierNode() {
          let t = this.frontier.pop().match.fillBefore(jd.empty, !0);
          t.childCount && (this.placed = yCn(this.placed, this.frontier.length, t));
        }
      }, Qfs = class yPr extends XV {
        constructor(t, n, i) {
          super(), this.pos = t, this.attr = n, this.value = i;
        }
        apply(t) {
          let n = t.nodeAt(this.pos);
          if (!n) return KY.fail("No node at attribute step's position");
          let i = Object.create(null);
          for (let s in n.attrs) i[s] = n.attrs[s];
          i[this.attr] = this.value;
          let r = n.type.create(i, null, n.marks);
          return KY.fromReplace(t, this.pos, this.pos + 1, new gm(jd.from(r), 0, n.isLeaf ? 0 : 1));
        }
        getMap() {
          return rZe.empty;
        }
        invert(t) {
          return new yPr(this.pos, this.attr, t.nodeAt(this.pos).attrs[this.attr]);
        }
        map(t) {
          let n = t.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new yPr(n.pos, this.attr, this.value);
        }
        toJSON() {
          return {
            stepType: "attr",
            pos: this.pos,
            attr: this.attr,
            value: this.value
          };
        }
        static fromJSON(t, n) {
          if (typeof n.pos != "number" || typeof n.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON");
          return new yPr(n.pos, n.attr, n.value);
        }
      }, XV.jsonID("attr", Qfs), Jfs = class kUa extends XV {
        constructor(t, n) {
          super(), this.attr = t, this.value = n;
        }
        apply(t) {
          let n = Object.create(null);
          for (let r in t.attrs) n[r] = t.attrs[r];
          n[this.attr] = this.value;
          let i = t.type.create(n, t.content, t.marks);
          return KY.ok(i);
        }
        getMap() {
          return rZe.empty;
        }
        invert(t) {
          return new kUa(this.attr, t.attrs[this.attr]);
        }
        map(t) {
          return this;
        }
        toJSON() {
          return {
            stepType: "docAttr",
            attr: this.attr,
            value: this.value
          };
        }
        static fromJSON(t, n) {
          if (typeof n.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON");
          return new kUa(n.attr, n.value);
        }
      }, XV.jsonID("docAttr", Jfs), jvt = class extends Error {}, jvt = function e(t) {
        let n = Error.call(this, t);
        return n.__proto__ = e.prototype, n;
      }, jvt.prototype = Object.create(Error.prototype), jvt.prototype.constructor = jvt, jvt.prototype.name = "TransformError", FIi = class {
        constructor(e) {
          this.doc = e, this.steps = [], this.docs = [], this.mapping = new Zfs();
        }
        get before() {
          return this.docs.length ? this.docs[0] : this.doc;
        }
        step(e) {
          let t = this.maybeStep(e);
          if (t.failed) throw new jvt(t.failed);
          return this;
        }
        maybeStep(e) {
          let t = e.apply(this.doc);
          return t.failed || this.addStep(e, t.doc), t;
        }
        get docChanged() {
          return this.steps.length > 0;
        }
        changedRange() {
          let e = 1e9,
            t = -1e9;
          for (let n = 0; n < this.mapping.maps.length; n++) {
            let i = this.mapping.maps[n];
            n && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((r, s, o, a) => {
              e = Math.min(e, o), t = Math.max(t, a);
            });
          }
          return e == 1e9 ? null : {
            from: e,
            to: t
          };
        }
        addStep(e, t) {
          this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
        }
        replace(e, t = e, n = gm.empty) {
          let i = DIi(this.doc, e, t, n);
          return i && this.step(i), this;
        }
        replaceWith(e, t, n) {
          return this.replace(e, t, new gm(jd.from(n), 0, 0));
        }
        delete(e, t) {
          return this.replace(e, t, gm.empty);
        }
        insert(e, t) {
          return this.replaceWith(e, e, t);
        }
        replaceRange(e, t, n) {
          return Qtf(this, e, t, n), this;
        }
        replaceRangeWith(e, t, n) {
          return Jtf(this, e, t, n), this;
        }
        deleteRange(e, t) {
          return enf(this, e, t), this;
        }
        lift(e, t) {
          return Utf(this, e, t), this;
        }
        join(e, t = 1) {
          return Ktf(this, e, t), this;
        }
        wrap(e, t) {
          return Wtf(this, e, t), this;
        }
        setBlockType(e, t = e, n, i = null) {
          return Gtf(this, e, t, n, i), this;
        }
        setNodeMarkup(e, t, n = null, i) {
          return Vtf(this, e, t, n, i), this;
        }
        setNodeAttribute(e, t, n) {
          return this.step(new Qfs(e, t, n)), this;
        }
        setDocAttribute(e, t) {
          return this.step(new Jfs(e, t)), this;
        }
        addNodeMark(e, t) {
          return this.step(new OIi(e, t)), this;
        }
        removeNodeMark(e, t) {
          let n = this.doc.nodeAt(e);
          if (!n) throw new RangeError("No node at position " + e);
          if (t instanceof AD) t.isInSet(n.marks) && this.step(new kCn(e, t));else {
            let i = n.marks,
              r,
              s = [];
            for (; r = t.isInSet(i);) s.push(new kCn(e, r)), i = r.removeFromSet(i);
            for (let o = s.length - 1; o >= 0; o--) this.step(s[o]);
          }
          return this;
        }
        split(e, t = 1, n) {
          return qtf(this, e, t, n), this;
        }
        addMark(e, t, n) {
          return Otf(this, e, t, n), this;
        }
        removeMark(e, t, n) {
          return Ftf(this, e, t, n), this;
        }
        clearIncompatible(e, t, n) {
          return Gfs(this, e, t, n), this;
        }
      };
    }
  });
function Lpl(e) {
  !tvs && !e.parent.inlineContent && (tvs = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + e.parent.type.name + ")"));
}
function y6t(e, t, n, i, r, s = !1) {
  if (t.inlineContent) return Vg.create(e, n);
  for (let o = i - (r > 0 ? 0 : 1); r > 0 ? o < t.childCount : o >= 0; o += r) {
    let a = t.child(o);
    if (a.isAtom) {
      if (!s && M_.isSelectable(a)) return M_.create(e, n - (r < 0 ? a.nodeSize : 0));
    } else {
      let c = y6t(e, a, n + r, r < 0 ? a.childCount : 0, r, s);
      if (c) return c;
    }
    n += a.nodeSize * r;
  }
  return null;
}
function Npl(e, t, n) {
  let i = e.steps.length - 1;
  if (i < t) return;
  let r = e.steps[i];
  if (!(r instanceof Rse || r instanceof Ree)) return;
  let s = e.mapping.maps[i],
    o;
  s.forEach((a, c, l, u) => {
    o == null && (o = u);
  }), e.setSelection(lb.near(e.doc.resolve(o), n));
}
function Opl(e, t) {
  return !t || !e ? e : e.bind(t);
}
function Fpl(e, t, n) {
  for (let i in e) {
    let r = e[i];
    r instanceof Function ? r = r.bind(t) : i == "handleDOMEvents" && (r = Fpl(r, t, {})), n[i] = r;
  }
  return n;
}
function Bpl(e) {
  return e in $Ii ? e + "$" + ++$Ii[e] : ($Ii[e] = 0, e + "$");
}