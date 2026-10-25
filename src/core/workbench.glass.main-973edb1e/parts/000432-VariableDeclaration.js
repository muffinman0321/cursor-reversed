var ira,
  rra,
  sra,
  ora,
  Qui,
  ara,
  mDr,
  ySt,
  lra,
  fDr,
  une,
  Poe,
  gDr,
  cUt,
  vDr,
  Zui,
  n_e,
  _he,
  u_h,
  cra,
  ura,
  uUt,
  _Dr,
  hit = L({
    "index.js"() {
      E(), ORe(), ira = 65535, rra = Math.pow(2, 16), sra = 1, ora = 2, Qui = 4, ara = 8, mDr = class {
        constructor(t, e, n) {
          this.pos = t, this.delInfo = e, this.recover = n;
        }
        get deleted() {
          return (this.delInfo & ara) > 0;
        }
        get deletedBefore() {
          return (this.delInfo & (sra | Qui)) > 0;
        }
        get deletedAfter() {
          return (this.delInfo & (ora | Qui)) > 0;
        }
        get deletedAcross() {
          return (this.delInfo & Qui) > 0;
        }
      }, ySt = class wGn {
        constructor(e, n = !1) {
          if (this.ranges = e, this.inverted = n, !e.length && wGn.empty) return wGn.empty;
        }
        recover(e) {
          let n = 0,
            i = Zvh(e);
          if (!this.inverted) for (let r = 0; r < i; r++) n += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
          return this.ranges[i * 3] + n + w11(e);
        }
        mapResult(e, n = 1) {
          return this._map(e, n, !1);
        }
        map(e, n = 1) {
          return this._map(e, n, !0);
        }
        _map(e, n, i) {
          let r = 0,
            s = this.inverted ? 2 : 1,
            o = this.inverted ? 1 : 2;
          for (let a = 0; a < this.ranges.length; a += 3) {
            let l = this.ranges[a] - (this.inverted ? r : 0);
            if (l > e) break;
            let c = this.ranges[a + s],
              u = this.ranges[a + o],
              d = l + c;
            if (e <= d) {
              let h = c ? e == l ? -1 : e == d ? 1 : n : n,
                p = l + r + (h < 0 ? 0 : u);
              if (i) return p;
              let f = e == (n < 0 ? l : d) ? null : k11(a / 3, e - l),
                g = 0;
              return c && (g |= e == l ? ora : e == d ? sra : Qui, (n < 0 ? e != l : e != d) && (g |= ara)), new mDr(p, g, f);
            }
            r += u - c;
          }
          return i ? e + r : new mDr(e + r, 0, null);
        }
        touches(e, n) {
          let i = 0,
            r = Zvh(n),
            s = this.inverted ? 2 : 1,
            o = this.inverted ? 1 : 2;
          for (let a = 0; a < this.ranges.length; a += 3) {
            let l = this.ranges[a] - (this.inverted ? i : 0);
            if (l > e) break;
            let c = this.ranges[a + s],
              u = l + c;
            if (e <= u && a == r * 3) return !0;
            i += this.ranges[a + o] - c;
          }
          return !1;
        }
        forEach(e) {
          let n = this.inverted ? 2 : 1,
            i = this.inverted ? 1 : 2;
          for (let r = 0, s = 0; r < this.ranges.length; r += 3) {
            let o = this.ranges[r],
              a = o - (this.inverted ? s : 0),
              l = o + (this.inverted ? 0 : s),
              c = this.ranges[r + n],
              u = this.ranges[r + i];
            e(a, a + c, l, l + u), s += u - c;
          }
        }
        invert() {
          return new wGn(this.ranges, !this.inverted);
        }
        toString() {
          return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
        }
        static offset(e) {
          return e == 0 ? wGn.empty : new wGn(e < 0 ? [0, -e, 0] : [0, 0, e]);
        }
      }, ySt.empty = new ySt([]), lra = class cvu {
        constructor(e, n, i = 0, r = e ? e.length : 0) {
          this.mirror = n, this.from = i, this.to = r, this._maps = e || [], this.ownData = !(e || n);
        }
        get maps() {
          return this._maps;
        }
        slice(e = 0, n = this.maps.length) {
          return new cvu(this._maps, this.mirror, e, n);
        }
        appendMap(e, n) {
          this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), n != null && this.setMirror(this._maps.length - 1, n);
        }
        appendMapping(e) {
          for (let n = 0, i = this._maps.length; n < e._maps.length; n++) {
            let r = e.getMirror(n);
            this.appendMap(e._maps[n], r != null && r < n ? i + r : void 0);
          }
        }
        getMirror(e) {
          if (this.mirror) {
            for (let n = 0; n < this.mirror.length; n++) if (this.mirror[n] == e) return this.mirror[n + (n % 2 ? -1 : 1)];
          }
        }
        setMirror(e, n) {
          this.mirror || (this.mirror = []), this.mirror.push(e, n);
        }
        appendMappingInverted(e) {
          for (let n = e.maps.length - 1, i = this._maps.length + e._maps.length; n >= 0; n--) {
            let r = e.getMirror(n);
            this.appendMap(e._maps[n].invert(), r != null && r > n ? i - r - 1 : void 0);
          }
        }
        invert() {
          let e = new cvu();
          return e.appendMappingInverted(this), e;
        }
        map(e, n = 1) {
          if (this.mirror) return this._map(e, n, !0);
          for (let i = this.from; i < this.to; i++) e = this._maps[i].map(e, n);
          return e;
        }
        mapResult(e, n = 1) {
          return this._map(e, n, !1);
        }
        _map(e, n, i) {
          let r = 0;
          for (let s = this.from; s < this.to; s++) {
            let o = this._maps[s],
              a = o.mapResult(e, n);
            if (a.recover != null) {
              let l = this.getMirror(s);
              if (l != null && l > s && l < this.to) {
                s = l, e = this._maps[l].recover(a.recover);
                continue;
              }
            }
            r |= a.delInfo, e = a.pos;
          }
          return i ? e : new mDr(e, r, null);
        }
      }, fDr = Object.create(null), une = class {
        getMap() {
          return ySt.empty;
        }
        merge(t) {
          return null;
        }
        static fromJSON(t, e) {
          if (!e || !e.stepType) throw new RangeError("Invalid input for Step.fromJSON");
          let n = fDr[e.stepType];
          if (!n) throw new RangeError(`No step type ${e.stepType} defined`);
          return n.fromJSON(t, e);
        }
        static jsonID(t, e) {
          if (t in fDr) throw new RangeError("Duplicate use of step JSON ID " + t);
          return fDr[t] = e, e.prototype.jsonID = t, e;
        }
      }, Poe = class Iir {
        constructor(e, n) {
          this.doc = e, this.failed = n;
        }
        static ok(e) {
          return new Iir(e, null);
        }
        static fail(e) {
          return new Iir(null, e);
        }
        static fromReplace(e, n, i, r) {
          try {
            return Iir.ok(e.replace(n, i, r));
          } catch (s) {
            if (s instanceof kyn) return Iir.fail(s.message);
            throw s;
          }
        }
      }, gDr = class xir extends une {
        constructor(e, n, i) {
          super(), this.from = e, this.to = n, this.mark = i;
        }
        apply(e) {
          let n = e.slice(this.from, this.to),
            i = e.resolve(this.from),
            r = i.node(i.sharedDepth(this.to)),
            s = new Eg(Zia(n.content, (o, a) => !o.isAtom || !a.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), r), n.openStart, n.openEnd);
          return Poe.fromReplace(e, this.from, this.to, s);
        }
        invert() {
          return new cUt(this.from, this.to, this.mark);
        }
        map(e) {
          let n = e.mapResult(this.from, 1),
            i = e.mapResult(this.to, -1);
          return n.deleted && i.deleted || n.pos >= i.pos ? null : new xir(n.pos, i.pos, this.mark);
        }
        merge(e) {
          return e instanceof xir && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new xir(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
        }
        toJSON() {
          return {
            stepType: "addMark",
            mark: this.mark.toJSON(),
            from: this.from,
            to: this.to
          };
        }
        static fromJSON(e, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for AddMarkStep.fromJSON");
          return new xir(n.from, n.to, e.markFromJSON(n.mark));
        }
      }, une.jsonID("addMark", gDr), cUt = class Air extends une {
        constructor(e, n, i) {
          super(), this.from = e, this.to = n, this.mark = i;
        }
        apply(e) {
          let n = e.slice(this.from, this.to),
            i = new Eg(Zia(n.content, r => r.mark(this.mark.removeFromSet(r.marks)), e), n.openStart, n.openEnd);
          return Poe.fromReplace(e, this.from, this.to, i);
        }
        invert() {
          return new gDr(this.from, this.to, this.mark);
        }
        map(e) {
          let n = e.mapResult(this.from, 1),
            i = e.mapResult(this.to, -1);
          return n.deleted && i.deleted || n.pos >= i.pos ? null : new Air(n.pos, i.pos, this.mark);
        }
        merge(e) {
          return e instanceof Air && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Air(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
        }
        toJSON() {
          return {
            stepType: "removeMark",
            mark: this.mark.toJSON(),
            from: this.from,
            to: this.to
          };
        }
        static fromJSON(e, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
          return new Air(n.from, n.to, e.markFromJSON(n.mark));
        }
      }, une.jsonID("removeMark", cUt), vDr = class Rir extends une {
        constructor(e, n) {
          super(), this.pos = e, this.mark = n;
        }
        apply(e) {
          let n = e.nodeAt(this.pos);
          if (!n) return Poe.fail("No node at mark step's position");
          let i = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
          return Poe.fromReplace(e, this.pos, this.pos + 1, new Eg(xp.from(i), 0, n.isLeaf ? 0 : 1));
        }
        invert(e) {
          let n = e.nodeAt(this.pos);
          if (n) {
            let i = this.mark.addToSet(n.marks);
            if (i.length == n.marks.length) {
              for (let r = 0; r < n.marks.length; r++) if (!n.marks[r].isInSet(i)) return new Rir(this.pos, n.marks[r]);
              return new Rir(this.pos, this.mark);
            }
          }
          return new Zui(this.pos, this.mark);
        }
        map(e) {
          let n = e.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new Rir(n.pos, this.mark);
        }
        toJSON() {
          return {
            stepType: "addNodeMark",
            pos: this.pos,
            mark: this.mark.toJSON()
          };
        }
        static fromJSON(e, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
          return new Rir(n.pos, e.markFromJSON(n.mark));
        }
      }, une.jsonID("addNodeMark", vDr), Zui = class uvu extends une {
        constructor(e, n) {
          super(), this.pos = e, this.mark = n;
        }
        apply(e) {
          let n = e.nodeAt(this.pos);
          if (!n) return Poe.fail("No node at mark step's position");
          let i = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
          return Poe.fromReplace(e, this.pos, this.pos + 1, new Eg(xp.from(i), 0, n.isLeaf ? 0 : 1));
        }
        invert(e) {
          let n = e.nodeAt(this.pos);
          return !n || !this.mark.isInSet(n.marks) ? this : new vDr(this.pos, this.mark);
        }
        map(e) {
          let n = e.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new uvu(n.pos, this.mark);
        }
        toJSON() {
          return {
            stepType: "removeNodeMark",
            pos: this.pos,
            mark: this.mark.toJSON()
          };
        }
        static fromJSON(e, n) {
          if (typeof n.pos != "number") throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
          return new uvu(n.pos, e.markFromJSON(n.mark));
        }
      }, une.jsonID("removeNodeMark", Zui), n_e = class MLt extends une {
        constructor(e, n, i, r = !1) {
          super(), this.from = e, this.to = n, this.slice = i, this.structure = r;
        }
        apply(e) {
          return this.structure && Jia(e, this.from, this.to) ? Poe.fail("Structure replace would overwrite content") : Poe.fromReplace(e, this.from, this.to, this.slice);
        }
        getMap() {
          return new ySt([this.from, this.to - this.from, this.slice.size]);
        }
        invert(e) {
          return new MLt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
        }
        map(e) {
          let n = e.mapResult(this.to, -1),
            i = this.from == this.to && MLt.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
          return i.deletedAcross && n.deletedAcross ? null : new MLt(i.pos, Math.max(i.pos, n.pos), this.slice, this.structure);
        }
        merge(e) {
          if (!(e instanceof MLt) || e.structure || this.structure) return null;
          if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
            let n = this.slice.size + e.slice.size == 0 ? Eg.empty : new Eg(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
            return new MLt(this.from, this.to + (e.to - e.from), n, this.structure);
          } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
            let n = this.slice.size + e.slice.size == 0 ? Eg.empty : new Eg(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
            return new MLt(e.from, this.to, n, this.structure);
          } else return null;
        }
        toJSON() {
          let e = {
            stepType: "replace",
            from: this.from,
            to: this.to
          };
          return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
        }
        static fromJSON(e, n) {
          if (typeof n.from != "number" || typeof n.to != "number") throw new RangeError("Invalid input for ReplaceStep.fromJSON");
          return new MLt(n.from, n.to, Eg.fromJSON(e, n.slice), !!n.structure);
        }
      }, n_e.MAP_BIAS = 1, une.jsonID("replace", n_e), _he = class pso extends une {
        constructor(e, n, i, r, s, o, a = !1) {
          super(), this.from = e, this.to = n, this.gapFrom = i, this.gapTo = r, this.slice = s, this.insert = o, this.structure = a;
        }
        apply(e) {
          if (this.structure && (Jia(e, this.from, this.gapFrom) || Jia(e, this.gapTo, this.to))) return Poe.fail("Structure gap-replace would overwrite content");
          let n = e.slice(this.gapFrom, this.gapTo);
          if (n.openStart || n.openEnd) return Poe.fail("Gap is not a flat range");
          let i = this.slice.insertAt(this.insert, n.content);
          return i ? Poe.fromReplace(e, this.from, this.to, i) : Poe.fail("Content does not fit in gap");
        }
        getMap() {
          return new ySt([this.from, this.gapFrom - this.from, this.insert, this.gapTo, this.to - this.gapTo, this.slice.size - this.insert]);
        }
        invert(e) {
          let n = this.gapTo - this.gapFrom;
          return new pso(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
        }
        map(e) {
          let n = e.mapResult(this.from, 1),
            i = e.mapResult(this.to, -1),
            r = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1),
            s = this.to == this.gapTo ? i.pos : e.map(this.gapTo, 1);
          return n.deletedAcross && i.deletedAcross || r < n.pos || s > i.pos ? null : new pso(n.pos, i.pos, r, s, this.slice, this.insert, this.structure);
        }
        toJSON() {
          let e = {
            stepType: "replaceAround",
            from: this.from,
            to: this.to,
            gapFrom: this.gapFrom,
            gapTo: this.gapTo,
            insert: this.insert
          };
          return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
        }
        static fromJSON(e, n) {
          if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number") throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
          return new pso(n.from, n.to, n.gapFrom, n.gapTo, Eg.fromJSON(e, n.slice), n.insert, !!n.structure);
        }
      }, une.jsonID("replaceAround", _he), u_h = class {
        constructor(t, e, n) {
          this.$from = t, this.$to = e, this.unplaced = n, this.frontier = [], this.placed = xp.empty;
          for (let i = 0; i <= t.depth; i++) {
            let r = t.node(i);
            this.frontier.push({
              type: r.type,
              match: r.contentMatchAt(t.indexAfter(i))
            });
          }
          for (let i = t.depth; i > 0; i--) this.placed = xp.from(t.node(i).copy(this.placed));
        }
        get depth() {
          return this.frontier.length - 1;
        }
        fit() {
          for (; this.unplaced.size;) {
            let l = this.findFittable();
            l ? this.placeNodes(l) : this.openMore() || this.dropNode();
          }
          let t = this.mustMoveInline(),
            e = this.placed.size - this.depth - this.$from.depth,
            n = this.$from,
            i = this.close(t < 0 ? this.$to : n.doc.resolve(t));
          if (!i) return null;
          let r = this.placed,
            s = n.depth,
            o = i.depth;
          for (; s && o && r.childCount == 1;) r = r.firstChild.content, s--, o--;
          let a = new Eg(r, s, o);
          return t > -1 ? new _he(n.pos, t, this.$to.pos, this.$to.end(), a, e) : a.size || n.pos != this.$to.pos ? new n_e(n.pos, i.pos, a) : null;
        }
        findFittable() {
          let t = this.unplaced.openStart;
          for (let e = this.unplaced.content, n = 0, i = this.unplaced.openEnd; n < t; n++) {
            let r = e.firstChild;
            if (e.childCount > 1 && (i = 0), r.type.spec.isolating && i <= n) {
              t = n;
              break;
            }
            e = r.content;
          }
          for (let e = 1; e <= 2; e++) for (let n = e == 1 ? t : this.unplaced.openStart; n >= 0; n--) {
            let i,
              r = null;
            n ? (r = s_h(this.unplaced.content, n - 1).firstChild, i = r.content) : i = this.unplaced.content;
            let s = i.firstChild;
            for (let o = this.depth; o >= 0; o--) {
              let {
                  type: a,
                  match: l
                } = this.frontier[o],
                c,
                u = null;
              if (e == 1 && (s ? l.matchType(s.type) || (u = l.fillBefore(xp.from(s), !1)) : r && a.compatibleContent(r.type))) return {
                sliceDepth: n,
                frontierDepth: o,
                parent: r,
                inject: u
              };
              if (e == 2 && s && (c = l.findWrapping(s.type))) return {
                sliceDepth: n,
                frontierDepth: o,
                parent: r,
                wrap: c
              };
              if (r && l.matchType(r.type)) break;
            }
          }
        }
        openMore() {
          let {
            content: t,
            openStart: e,
            openEnd: n
          } = this.unplaced;
          return a_h(t, -1) <= e ? !1 : (this.unplaced.size > 1 && a_h(t, 1) > n && n++, this.unplaced = new Eg(t, e + 1, n), !0);
        }
        dropNode() {
          let {
              content: t,
              openStart: e,
              openEnd: n
            } = this.unplaced,
            i = s_h(t, e);
          if (i.childCount <= 1 && e > 0) {
            let r = t.size - e <= e + i.size;
            this.unplaced = new Eg(Yui(t, e - 1, 1), e - 1, r ? e - 1 : n);
          } else this.unplaced = new Eg(Yui(t, e, 1), e, n);
        }
        placeNodes({
          sliceDepth: t,
          frontierDepth: e,
          parent: n,
          inject: i,
          wrap: r
        }) {
          for (; this.depth > e;) this.closeFrontierNode();
          if (r) for (let f = 0; f < r.length; f++) this.openFrontierNode(r[f]);
          let s = this.unplaced,
            o = n ? n.content : s.content,
            a = s.openStart - t,
            l = 0,
            c = [],
            {
              match: u,
              type: d
            } = this.frontier[e];
          if (i) {
            for (let f = 0; f < i.childCount; f++) c.push(i.child(f));
            u = u.matchFragment(i);
          }
          let h = o.size + t - (s.content.size - s.openEnd);
          for (; l < o.childCount;) {
            let f = o.child(l),
              g = u.matchType(f.type);
            if (!g) break;
            l++, (l > 1 || a == 0 || f.content.size) && (u = g, c.push(o_h(f.mark(d.allowedMarks(f.marks)), l == 1 ? a : 0, l == o.childCount ? h : -1)));
          }
          let p = l == o.childCount;
          p || (h = -1), this.placed = Xui(this.placed, e, xp.from(c)), this.frontier[e].match = u, p && h < 0 && n && n.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
          for (let f = 0, g = o; f < h; f++) {
            let _ = g.lastChild;
            this.frontier.push({
              type: _.type,
              match: _.contentMatchAt(_.childCount)
            }), g = _.content;
          }
          this.unplaced = p ? t == 0 ? Eg.empty : new Eg(Yui(s.content, t - 1, 1), t - 1, h < 0 ? s.openEnd : t - 1) : new Eg(Yui(s.content, t, l), s.openStart, s.openEnd);
        }
        mustMoveInline() {
          if (!this.$to.parent.isTextblock) return -1;
          let t = this.frontier[this.depth],
            e;
          if (!t.type.isTextblock || !nra(this.$to, this.$to.depth, t.type, t.match, !1) || this.$to.depth == this.depth && (e = this.findCloseLevel(this.$to)) && e.depth == this.depth) return -1;
          let {
              depth: n
            } = this.$to,
            i = this.$to.after(n);
          for (; n > 1 && i == this.$to.end(--n);) ++i;
          return i;
        }
        findCloseLevel(t) {
          e: for (let e = Math.min(this.depth, t.depth); e >= 0; e--) {
            let {
                match: n,
                type: i
              } = this.frontier[e],
              r = e < t.depth && t.end(e + 1) == t.pos + (t.depth - (e + 1)),
              s = nra(t, e, i, n, r);
            if (s) {
              for (let o = e - 1; o >= 0; o--) {
                let {
                    match: a,
                    type: l
                  } = this.frontier[o],
                  c = nra(t, o, l, a, !0);
                if (!c || c.childCount) continue e;
              }
              return {
                depth: e,
                fit: s,
                move: r ? t.doc.resolve(t.after(e + 1)) : t
              };
            }
          }
        }
        close(t) {
          let e = this.findCloseLevel(t);
          if (!e) return null;
          for (; this.depth > e.depth;) this.closeFrontierNode();
          e.fit.childCount && (this.placed = Xui(this.placed, e.depth, e.fit)), t = e.move;
          for (let n = e.depth + 1; n <= t.depth; n++) {
            let i = t.node(n),
              r = i.type.contentMatch.fillBefore(i.content, !0, t.index(n));
            this.openFrontierNode(i.type, i.attrs, r);
          }
          return t;
        }
        openFrontierNode(t, e = null, n) {
          let i = this.frontier[this.depth];
          i.match = i.match.matchType(t), this.placed = Xui(this.placed, this.depth, xp.from(t.create(e, n))), this.frontier.push({
            type: t,
            match: t.contentMatch
          });
        }
        closeFrontierNode() {
          let e = this.frontier.pop().match.fillBefore(xp.empty, !0);
          e.childCount && (this.placed = Xui(this.placed, this.frontier.length, e));
        }
      }, cra = class mso extends une {
        constructor(e, n, i) {
          super(), this.pos = e, this.attr = n, this.value = i;
        }
        apply(e) {
          let n = e.nodeAt(this.pos);
          if (!n) return Poe.fail("No node at attribute step's position");
          let i = Object.create(null);
          for (let s in n.attrs) i[s] = n.attrs[s];
          i[this.attr] = this.value;
          let r = n.type.create(i, null, n.marks);
          return Poe.fromReplace(e, this.pos, this.pos + 1, new Eg(xp.from(r), 0, n.isLeaf ? 0 : 1));
        }
        getMap() {
          return ySt.empty;
        }
        invert(e) {
          return new mso(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
        }
        map(e) {
          let n = e.mapResult(this.pos, 1);
          return n.deletedAfter ? null : new mso(n.pos, this.attr, this.value);
        }
        toJSON() {
          return {
            stepType: "attr",
            pos: this.pos,
            attr: this.attr,
            value: this.value
          };
        }
        static fromJSON(e, n) {
          if (typeof n.pos != "number" || typeof n.attr != "string") throw new RangeError("Invalid input for AttrStep.fromJSON");
          return new mso(n.pos, n.attr, n.value);
        }
      }, une.jsonID("attr", cra), ura = class dvu extends une {
        constructor(e, n) {
          super(), this.attr = e, this.value = n;
        }
        apply(e) {
          let n = Object.create(null);
          for (let r in e.attrs) n[r] = e.attrs[r];
          n[this.attr] = this.value;
          let i = e.type.create(n, e.content, e.marks);
          return Poe.ok(i);
        }
        getMap() {
          return ySt.empty;
        }
        invert(e) {
          return new dvu(this.attr, e.attrs[this.attr]);
        }
        map(e) {
          return this;
        }
        toJSON() {
          return {
            stepType: "docAttr",
            attr: this.attr,
            value: this.value
          };
        }
        static fromJSON(e, n) {
          if (typeof n.attr != "string") throw new RangeError("Invalid input for DocAttrStep.fromJSON");
          return new dvu(n.attr, n.value);
        }
      }, une.jsonID("docAttr", ura), uUt = class extends Error {}, uUt = function t(e) {
        let n = Error.call(this, e);
        return n.__proto__ = t.prototype, n;
      }, uUt.prototype = Object.create(Error.prototype), uUt.prototype.constructor = uUt, uUt.prototype.name = "TransformError", _Dr = class {
        constructor(t) {
          this.doc = t, this.steps = [], this.docs = [], this.mapping = new lra();
        }
        get before() {
          return this.docs.length ? this.docs[0] : this.doc;
        }
        step(t) {
          let e = this.maybeStep(t);
          if (e.failed) throw new uUt(e.failed);
          return this;
        }
        maybeStep(t) {
          let e = t.apply(this.doc);
          return e.failed || this.addStep(t, e.doc), e;
        }
        get docChanged() {
          return this.steps.length > 0;
        }
        changedRange() {
          let t = 1e9,
            e = -1e9;
          for (let n = 0; n < this.mapping.maps.length; n++) {
            let i = this.mapping.maps[n];
            n && (t = i.map(t, 1), e = i.map(e, -1)), i.forEach((r, s, o, a) => {
              t = Math.min(t, o), e = Math.max(e, a);
            });
          }
          return t == 1e9 ? null : {
            from: t,
            to: e
          };
        }
        addStep(t, e) {
          this.docs.push(this.doc), this.steps.push(t), this.mapping.appendMap(t.getMap()), this.doc = e;
        }
        replace(t, e = t, n = Eg.empty) {
          let i = pDr(this.doc, t, e, n);
          return i && this.step(i), this;
        }
        replaceWith(t, e, n) {
          return this.replace(t, e, new Eg(xp.from(n), 0, 0));
        }
        delete(t, e) {
          return this.replace(t, e, Eg.empty);
        }
        insert(t, e) {
          return this.replaceWith(t, t, e);
        }
        replaceRange(t, e, n) {
          return j11(this, t, e, n), this;
        }
        replaceRangeWith(t, e, n) {
          return $11(this, t, e, n), this;
        }
        deleteRange(t, e) {
          return H11(this, t, e), this;
        }
        lift(t, e) {
          return I11(this, t, e), this;
        }
        join(t, e = 1) {
          return O11(this, t, e), this;
        }
        wrap(t, e) {
          return R11(this, t, e), this;
        }
        setBlockType(t, e = t, n, i = null) {
          return P11(this, t, e, n, i), this;
        }
        setNodeMarkup(t, e, n = null, i) {
          return D11(this, t, e, n, i), this;
        }
        setNodeAttribute(t, e, n) {
          return this.step(new cra(t, e, n)), this;
        }
        setDocAttribute(t, e) {
          return this.step(new ura(t, e)), this;
        }
        addNodeMark(t, e) {
          return this.step(new vDr(t, e)), this;
        }
        removeNodeMark(t, e) {
          let n = this.doc.nodeAt(t);
          if (!n) throw new RangeError("No node at position " + t);
          if (e instanceof mO) e.isInSet(n.marks) && this.step(new Zui(t, e));else {
            let i = n.marks,
              r,
              s = [];
            for (; r = e.isInSet(i);) s.push(new Zui(t, r)), i = r.removeFromSet(i);
            for (let o = s.length - 1; o >= 0; o--) this.step(s[o]);
          }
          return this;
        }
        split(t, e = 1, n) {
          return N11(this, t, e, n), this;
        }
        addMark(t, e, n) {
          return C11(this, t, e, n), this;
        }
        removeMark(t, e, n) {
          return T11(this, t, e, n), this;
        }
        clearIncompatible(t, e, n) {
          return era(this, t, e, n), this;
        }
      };
    }
  });
function d_h(t) {
  !hra && !t.parent.inlineContent && (hra = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
function xyn(t, e, n, i, r, s = !1) {
  if (e.inlineContent) return r_.create(t, n);
  for (let o = i - (r > 0 ? 0 : 1); r > 0 ? o < e.childCount : o >= 0; o += r) {
    let a = e.child(o);
    if (a.isAtom) {
      if (!s && O1.isSelectable(a)) return O1.create(t, n - (r < 0 ? a.nodeSize : 0));
    } else {
      let l = xyn(t, a, n + r, r < 0 ? a.childCount : 0, r, s);
      if (l) return l;
    }
    n += a.nodeSize * r;
  }
  return null;
}
function h_h(t, e, n) {
  let i = t.steps.length - 1;
  if (i < e) return;
  let r = t.steps[i];
  if (!(r instanceof n_e || r instanceof _he)) return;
  let s = t.mapping.maps[i],
    o;
  s.forEach((a, l, c, u) => {
    o == null && (o = u);
  }), t.setSelection(kS.near(t.doc.resolve(o), n));
}
function p_h(t, e) {
  return !e || !t ? t : t.bind(e);
}
function m_h(t, e, n) {
  for (let i in t) {
    let r = t[i];
    r instanceof Function ? r = r.bind(e) : i == "handleDOMEvents" && (r = m_h(r, e, {})), n[i] = r;
  }
  return n;
}
function f_h(t) {
  return t in SDr ? t + "$" + ++SDr[t] : (SDr[t] = 0, t + "$");
}