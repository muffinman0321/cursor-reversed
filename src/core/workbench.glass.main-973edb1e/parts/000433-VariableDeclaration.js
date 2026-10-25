var bDr,
  kS,
  dra,
  hra,
  r_,
  pra,
  O1,
  g_h,
  W6e,
  v_h,
  mra,
  Jui,
  fra,
  __h,
  Ayn,
  b_h,
  yDr,
  y_h,
  J1,
  SDr,
  lk,
  R0 = L({
    "index.js"() {
      E(), ORe(), hit(), bDr = Object.create(null), kS = class {
        constructor(t, e, n) {
          this.$anchor = t, this.$head = e, this.ranges = n || [new dra(t.min(e), t.max(e))];
        }
        get anchor() {
          return this.$anchor.pos;
        }
        get head() {
          return this.$head.pos;
        }
        get from() {
          return this.$from.pos;
        }
        get to() {
          return this.$to.pos;
        }
        get $from() {
          return this.ranges[0].$from;
        }
        get $to() {
          return this.ranges[0].$to;
        }
        get empty() {
          let t = this.ranges;
          for (let e = 0; e < t.length; e++) if (t[e].$from.pos != t[e].$to.pos) return !1;
          return !0;
        }
        content() {
          return this.$from.doc.slice(this.from, this.to, !0);
        }
        replace(t, e = Eg.empty) {
          let n = e.content.lastChild,
            i = null;
          for (let o = 0; o < e.openEnd; o++) i = n, n = n.lastChild;
          let r = t.steps.length,
            s = this.ranges;
          for (let o = 0; o < s.length; o++) {
            let {
                $from: a,
                $to: l
              } = s[o],
              c = t.mapping.slice(r);
            t.replaceRange(c.map(a.pos), c.map(l.pos), o ? Eg.empty : e), o == 0 && h_h(t, r, (n ? n.isInline : i && i.isTextblock) ? -1 : 1);
          }
        }
        replaceWith(t, e) {
          let n = t.steps.length,
            i = this.ranges;
          for (let r = 0; r < i.length; r++) {
            let {
                $from: s,
                $to: o
              } = i[r],
              a = t.mapping.slice(n),
              l = a.map(s.pos),
              c = a.map(o.pos);
            r ? t.deleteRange(l, c) : (t.replaceRangeWith(l, c, e), h_h(t, n, e.isInline ? -1 : 1));
          }
        }
        static findFrom(t, e, n = !1) {
          let i = t.parent.inlineContent ? new r_(t) : xyn(t.node(0), t.parent, t.pos, t.index(), e, n);
          if (i) return i;
          for (let r = t.depth - 1; r >= 0; r--) {
            let s = e < 0 ? xyn(t.node(0), t.node(r), t.before(r + 1), t.index(r), e, n) : xyn(t.node(0), t.node(r), t.after(r + 1), t.index(r) + 1, e, n);
            if (s) return s;
          }
          return null;
        }
        static near(t, e = 1) {
          return this.findFrom(t, e) || this.findFrom(t, -e) || new W6e(t.node(0));
        }
        static atStart(t) {
          return xyn(t, t, 0, 0, 1) || new W6e(t);
        }
        static atEnd(t) {
          return xyn(t, t, t.content.size, t.childCount, -1) || new W6e(t);
        }
        static fromJSON(t, e) {
          if (!e || !e.type) throw new RangeError("Invalid input for Selection.fromJSON");
          let n = bDr[e.type];
          if (!n) throw new RangeError(`No selection type ${e.type} defined`);
          return n.fromJSON(t, e);
        }
        static jsonID(t, e) {
          if (t in bDr) throw new RangeError("Duplicate use of selection JSON ID " + t);
          return bDr[t] = e, e.prototype.jsonID = t, e;
        }
        getBookmark() {
          return r_.between(this.$anchor, this.$head).getBookmark();
        }
      }, kS.prototype.visible = !0, dra = class {
        constructor(t, e) {
          this.$from = t, this.$to = e;
        }
      }, hra = !1, r_ = class Pir extends kS {
        constructor(e, n = e) {
          d_h(e), d_h(n), super(e, n);
        }
        get $cursor() {
          return this.$anchor.pos == this.$head.pos ? this.$head : null;
        }
        map(e, n) {
          let i = e.resolve(n.map(this.head));
          if (!i.parent.inlineContent) return kS.near(i);
          let r = e.resolve(n.map(this.anchor));
          return new Pir(r.parent.inlineContent ? r : i, i);
        }
        replace(e, n = Eg.empty) {
          if (super.replace(e, n), n == Eg.empty) {
            let i = this.$from.marksAcross(this.$to);
            i && e.ensureMarks(i);
          }
        }
        eq(e) {
          return e instanceof Pir && e.anchor == this.anchor && e.head == this.head;
        }
        getBookmark() {
          return new pra(this.anchor, this.head);
        }
        toJSON() {
          return {
            type: "text",
            anchor: this.anchor,
            head: this.head
          };
        }
        static fromJSON(e, n) {
          if (typeof n.anchor != "number" || typeof n.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON");
          return new Pir(e.resolve(n.anchor), e.resolve(n.head));
        }
        static create(e, n, i = n) {
          let r = e.resolve(n);
          return new this(r, i == n ? r : e.resolve(i));
        }
        static between(e, n, i) {
          let r = e.pos - n.pos;
          if ((!i || r) && (i = r >= 0 ? 1 : -1), !n.parent.inlineContent) {
            let s = kS.findFrom(n, i, !0) || kS.findFrom(n, -i, !0);
            if (s) n = s.$head;else return kS.near(n, i);
          }
          return e.parent.inlineContent || (r == 0 ? e = n : (e = (kS.findFrom(e, -i, !0) || kS.findFrom(e, i, !0)).$anchor, e.pos < n.pos != r < 0 && (e = n))), new Pir(e, n);
        }
      }, kS.jsonID("text", r_), pra = class Suy {
        constructor(e, n) {
          this.anchor = e, this.head = n;
        }
        map(e) {
          return new Suy(e.map(this.anchor), e.map(this.head));
        }
        resolve(e) {
          return r_.between(e.resolve(this.anchor), e.resolve(this.head));
        }
      }, O1 = class Mir extends kS {
        constructor(e) {
          let n = e.nodeAfter,
            i = e.node(0).resolve(e.pos + n.nodeSize);
          super(e, i), this.node = n;
        }
        map(e, n) {
          let {
              deleted: i,
              pos: r
            } = n.mapResult(this.anchor),
            s = e.resolve(r);
          return i ? kS.near(s) : new Mir(s);
        }
        content() {
          return new Eg(xp.from(this.node), 0, 0);
        }
        eq(e) {
          return e instanceof Mir && e.anchor == this.anchor;
        }
        toJSON() {
          return {
            type: "node",
            anchor: this.anchor
          };
        }
        getBookmark() {
          return new g_h(this.anchor);
        }
        static fromJSON(e, n) {
          if (typeof n.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON");
          return new Mir(e.resolve(n.anchor));
        }
        static create(e, n) {
          return new Mir(e.resolve(n));
        }
        static isSelectable(e) {
          return !e.isText && e.type.spec.selectable !== !1;
        }
      }, O1.prototype.visible = !1, kS.jsonID("node", O1), g_h = class kuy {
        constructor(e) {
          this.anchor = e;
        }
        map(e) {
          let {
            deleted: n,
            pos: i
          } = e.mapResult(this.anchor);
          return n ? new pra(i, i) : new kuy(i);
        }
        resolve(e) {
          let n = e.resolve(this.anchor),
            i = n.nodeAfter;
          return i && O1.isSelectable(i) ? new O1(n) : kS.near(n);
        }
      }, W6e = class fso extends kS {
        constructor(e) {
          super(e.resolve(0), e.resolve(e.content.size));
        }
        replace(e, n = Eg.empty) {
          if (n == Eg.empty) {
            e.delete(0, e.doc.content.size);
            let i = kS.atStart(e.doc);
            i.eq(e.selection) || e.setSelection(i);
          } else super.replace(e, n);
        }
        toJSON() {
          return {
            type: "all"
          };
        }
        static fromJSON(e) {
          return new fso(e);
        }
        map(e) {
          return new fso(e);
        }
        eq(e) {
          return e instanceof fso;
        }
        getBookmark() {
          return v_h;
        }
      }, kS.jsonID("all", W6e), v_h = {
        map() {
          return this;
        },
        resolve(t) {
          return new W6e(t);
        }
      }, mra = 1, Jui = 2, fra = 4, __h = class extends _Dr {
        constructor(t) {
          super(t.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = Object.create(null), this.time = Date.now(), this.curSelection = t.selection, this.storedMarks = t.storedMarks;
        }
        get selection() {
          return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
        }
        setSelection(t) {
          if (t.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document");
          return this.curSelection = t, this.curSelectionFor = this.steps.length, this.updated = (this.updated | mra) & ~Jui, this.storedMarks = null, this;
        }
        get selectionSet() {
          return (this.updated & mra) > 0;
        }
        setStoredMarks(t) {
          return this.storedMarks = t, this.updated |= Jui, this;
        }
        ensureMarks(t) {
          return mO.sameSet(this.storedMarks || this.selection.$from.marks(), t) || this.setStoredMarks(t), this;
        }
        addStoredMark(t) {
          return this.ensureMarks(t.addToSet(this.storedMarks || this.selection.$head.marks()));
        }
        removeStoredMark(t) {
          return this.ensureMarks(t.removeFromSet(this.storedMarks || this.selection.$head.marks()));
        }
        get storedMarksSet() {
          return (this.updated & Jui) > 0;
        }
        addStep(t, e) {
          super.addStep(t, e), this.updated = this.updated & ~Jui, this.storedMarks = null;
        }
        setTime(t) {
          return this.time = t, this;
        }
        replaceSelection(t) {
          return this.selection.replace(this, t), this;
        }
        replaceSelectionWith(t, e = !0) {
          let n = this.selection;
          return e && (t = t.mark(this.storedMarks || (n.empty ? n.$from.marks() : n.$from.marksAcross(n.$to) || mO.none))), n.replaceWith(this, t), this;
        }
        deleteSelection() {
          return this.selection.replace(this), this;
        }
        insertText(t, e, n) {
          let i = this.doc.type.schema;
          if (e == null) return t ? this.replaceSelectionWith(i.text(t), !0) : this.deleteSelection();
          {
            if (n == null && (n = e), !t) return this.deleteRange(e, n);
            let r = this.storedMarks;
            if (!r) {
              let s = this.doc.resolve(e);
              r = n == e ? s.marks() : s.marksAcross(this.doc.resolve(n));
            }
            return this.replaceRangeWith(e, n, i.text(t, r)), !this.selection.empty && this.selection.to == e + t.length && this.setSelection(kS.near(this.selection.$to)), this;
          }
        }
        setMeta(t, e) {
          return this.meta[typeof t == "string" ? t : t.key] = e, this;
        }
        getMeta(t) {
          return this.meta[typeof t == "string" ? t : t.key];
        }
        get isGeneric() {
          for (let t in this.meta) return !1;
          return !0;
        }
        scrollIntoView() {
          return this.updated |= fra, this;
        }
        get scrolledIntoView() {
          return (this.updated & fra) > 0;
        }
      }, Ayn = class {
        constructor(t, e, n) {
          this.name = t, this.init = p_h(e.init, n), this.apply = p_h(e.apply, n);
        }
      }, b_h = [new Ayn("doc", {
        init(t) {
          return t.doc || t.schema.topNodeType.createAndFill();
        },
        apply(t) {
          return t.doc;
        }
      }), new Ayn("selection", {
        init(t, e) {
          return t.selection || kS.atStart(e.doc);
        },
        apply(t) {
          return t.selection;
        }
      }), new Ayn("storedMarks", {
        init(t) {
          return t.storedMarks || null;
        },
        apply(t, e, n, i) {
          return i.selection.$cursor ? t.storedMarks : null;
        }
      }), new Ayn("scrollToSelection", {
        init() {
          return 0;
        },
        apply(t, e) {
          return t.scrolledIntoView ? e + 1 : e;
        }
      })], yDr = class {
        constructor(t, e) {
          this.schema = t, this.plugins = [], this.pluginsByKey = Object.create(null), this.fields = b_h.slice(), e && e.forEach(n => {
            if (this.pluginsByKey[n.key]) throw new RangeError("Adding different instances of a keyed plugin (" + n.key + ")");
            this.plugins.push(n), this.pluginsByKey[n.key] = n, n.spec.state && this.fields.push(new Ayn(n.key, n.spec.state, n));
          });
        }
      }, y_h = class Dir {
        constructor(e) {
          this.config = e;
        }
        get schema() {
          return this.config.schema;
        }
        get plugins() {
          return this.config.plugins;
        }
        apply(e) {
          return this.applyTransaction(e).state;
        }
        filterTransaction(e, n = -1) {
          for (let i = 0; i < this.config.plugins.length; i++) if (i != n) {
            let r = this.config.plugins[i];
            if (r.spec.filterTransaction && !r.spec.filterTransaction.call(r, e, this)) return !1;
          }
          return !0;
        }
        applyTransaction(e) {
          if (!this.filterTransaction(e)) return {
            state: this,
            transactions: []
          };
          let n = [e],
            i = this.applyInner(e),
            r = null;
          for (;;) {
            let s = !1;
            for (let o = 0; o < this.config.plugins.length; o++) {
              let a = this.config.plugins[o];
              if (a.spec.appendTransaction) {
                let l = r ? r[o].n : 0,
                  c = r ? r[o].state : this,
                  u = l < n.length && a.spec.appendTransaction.call(a, l ? n.slice(l) : n, c, i);
                if (u && i.filterTransaction(u, o)) {
                  if (u.setMeta("appendedTransaction", e), !r) {
                    r = [];
                    for (let d = 0; d < this.config.plugins.length; d++) r.push(d < o ? {
                      state: i,
                      n: n.length
                    } : {
                      state: this,
                      n: 0
                    });
                  }
                  n.push(u), i = i.applyInner(u), s = !0;
                }
                r && (r[o] = {
                  state: i,
                  n: n.length
                });
              }
            }
            if (!s) return {
              state: i,
              transactions: n
            };
          }
        }
        applyInner(e) {
          if (!e.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction");
          let n = new Dir(this.config),
            i = this.config.fields;
          for (let r = 0; r < i.length; r++) {
            let s = i[r];
            n[s.name] = s.apply(e, this[s.name], this, n);
          }
          return n;
        }
        get tr() {
          return new __h(this);
        }
        static create(e) {
          let n = new yDr(e.doc ? e.doc.type.schema : e.schema, e.plugins),
            i = new Dir(n);
          for (let r = 0; r < n.fields.length; r++) i[n.fields[r].name] = n.fields[r].init(e, i);
          return i;
        }
        reconfigure(e) {
          let n = new yDr(this.schema, e.plugins),
            i = n.fields,
            r = new Dir(n);
          for (let s = 0; s < i.length; s++) {
            let o = i[s].name;
            r[o] = this.hasOwnProperty(o) ? this[o] : i[s].init(e, r);
          }
          return r;
        }
        toJSON(e) {
          let n = {
            doc: this.doc.toJSON(),
            selection: this.selection.toJSON()
          };
          if (this.storedMarks && (n.storedMarks = this.storedMarks.map(i => i.toJSON())), e && typeof e == "object") for (let i in e) {
            if (i == "doc" || i == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved");
            let r = e[i],
              s = r.spec.state;
            s && s.toJSON && (n[i] = s.toJSON.call(r, this[r.key]));
          }
          return n;
        }
        static fromJSON(e, n, i) {
          if (!n) throw new RangeError("Invalid input for EditorState.fromJSON");
          if (!e.schema) throw new RangeError("Required config field 'schema' missing");
          let r = new yDr(e.schema, e.plugins),
            s = new Dir(r);
          return r.fields.forEach(o => {
            if (o.name == "doc") s.doc = WHe.fromJSON(e.schema, n.doc);else if (o.name == "selection") s.selection = kS.fromJSON(s.doc, n.selection);else if (o.name == "storedMarks") n.storedMarks && (s.storedMarks = n.storedMarks.map(e.schema.markFromJSON));else {
              if (i) for (let a in i) {
                let l = i[a],
                  c = l.spec.state;
                if (l.key == o.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(n, a)) {
                  s[o.name] = c.fromJSON.call(l, e, n[a], s);
                  return;
                }
              }
              s[o.name] = o.init(e, s);
            }
          }), s;
        }
      }, J1 = class {
        constructor(t) {
          this.spec = t, this.props = {}, t.props && m_h(t.props, this, this.props), this.key = t.key ? t.key.key : f_h("plugin");
        }
        getState(t) {
          return t[this.key];
        }
      }, SDr = Object.create(null), lk = class {
        constructor(t = "key") {
          this.key = f_h(t);
        }
        get(t) {
          return t.config.pluginsByKey[this.key];
        }
        getState(t) {
          return t[this.key];
        }
      };
    }
  }),
  wE = L({
    "index.js"() {
      E();
    }
  });
function Kj(t) {
  if (t && typeof t == "object") switch (t[N0e]) {
    case pit:
    case dUt:
      return !0;
  }
  return !1;
}
function Yj(t) {
  if (t && typeof t == "object") switch (t[N0e]) {
    case kDr:
    case pit:
    case G6e:
    case dUt:
      return !0;
  }
  return !1;
}
var kDr,
  wDr,
  pit,
  gra,
  G6e,
  dUt,
  N0e,
  hUt,
  Ryn,
  SSt,
  mB,
  QN,
  kSt,
  vra,
  hR = L({
    "identity.js"() {
      E(), kDr = Symbol.for("yaml.alias"), wDr = Symbol.for("yaml.document"), pit = Symbol.for("yaml.map"), gra = Symbol.for("yaml.pair"), G6e = Symbol.for("yaml.scalar"), dUt = Symbol.for("yaml.seq"), N0e = Symbol.for("yaml.node.type"), hUt = t => !!t && typeof t == "object" && t[N0e] === kDr, Ryn = t => !!t && typeof t == "object" && t[N0e] === wDr, SSt = t => !!t && typeof t == "object" && t[N0e] === pit, mB = t => !!t && typeof t == "object" && t[N0e] === gra, QN = t => !!t && typeof t == "object" && t[N0e] === G6e, kSt = t => !!t && typeof t == "object" && t[N0e] === dUt, vra = t => (QN(t) || Kj(t)) && !!t.anchor;
    }
  });
function Pyn(t, e) {
  const n = S_h(e);
  Ryn(t) ? Myn(null, t.contents, n, Object.freeze([t])) === q6e && (t.contents = null) : Myn(null, t, n, Object.freeze([]));
}
function Myn(t, e, n, i) {
  const r = k_h(t, e, n, i);
  if (Yj(r) || mB(r)) return w_h(t, i, r), Myn(t, r, n, i);
  if (typeof r != "symbol") {
    if (Kj(e)) {
      i = Object.freeze(i.concat(e));
      for (let s = 0; s < e.items.length; ++s) {
        const o = Myn(s, e.items[s], n, i);
        if (typeof o == "number") s = o - 1;else {
          if (o === bhe) return bhe;
          o === q6e && (e.items.splice(s, 1), s -= 1);
        }
      }
    } else if (mB(e)) {
      i = Object.freeze(i.concat(e));
      const s = Myn("key", e.key, n, i);
      if (s === bhe) return bhe;
      s === q6e && (e.key = null);
      const o = Myn("value", e.value, n, i);
      if (o === bhe) return bhe;
      o === q6e && (e.value = null);
    }
  }
  return r;
}
async function _ra(t, e) {
  const n = S_h(e);
  Ryn(t) ? (await Dyn(null, t.contents, n, Object.freeze([t]))) === q6e && (t.contents = null) : await Dyn(null, t, n, Object.freeze([]));
}
async function Dyn(t, e, n, i) {
  const r = await k_h(t, e, n, i);
  if (Yj(r) || mB(r)) return w_h(t, i, r), Dyn(t, r, n, i);
  if (typeof r != "symbol") {
    if (Kj(e)) {
      i = Object.freeze(i.concat(e));
      for (let s = 0; s < e.items.length; ++s) {
        const o = await Dyn(s, e.items[s], n, i);
        if (typeof o == "number") s = o - 1;else {
          if (o === bhe) return bhe;
          o === q6e && (e.items.splice(s, 1), s -= 1);
        }
      }
    } else if (mB(e)) {
      i = Object.freeze(i.concat(e));
      const s = await Dyn("key", e.key, n, i);
      if (s === bhe) return bhe;
      s === q6e && (e.key = null);
      const o = await Dyn("value", e.value, n, i);
      if (o === bhe) return bhe;
      o === q6e && (e.value = null);
    }
  }
  return r;
}
function S_h(t) {
  return typeof t == "object" && (t.Collection || t.Node || t.Value) ? Object.assign({
    Alias: t.Node,
    Map: t.Node,
    Scalar: t.Node,
    Seq: t.Node
  }, t.Value && {
    Map: t.Value,
    Scalar: t.Value,
    Seq: t.Value
  }, t.Collection && {
    Map: t.Collection,
    Seq: t.Collection
  }, t) : t;
}
function k_h(t, e, n, i) {
  if (typeof n == "function") return n(t, e, i);
  if (SSt(e)) return n.Map?.(t, e, i);
  if (kSt(e)) return n.Seq?.(t, e, i);
  if (mB(e)) return n.Pair?.(t, e, i);
  if (QN(e)) return n.Scalar?.(t, e, i);
  if (hUt(e)) return n.Alias?.(t, e, i);
}
function w_h(t, e, n) {
  const i = e[e.length - 1];
  if (Kj(i)) i.items[t] = n;else if (mB(i)) t === "key" ? i.key = n : i.value = n;else if (Ryn(i)) i.contents = n;else {
    const r = hUt(i) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${r} parent`);
  }
}
var bhe,
  bra,
  q6e,
  CDr = L({
    "visit.js"() {
      E(), hR(), bhe = Symbol("break visit"), bra = Symbol("skip children"), q6e = Symbol("remove node"), Pyn.BREAK = bhe, Pyn.SKIP = bra, Pyn.REMOVE = q6e, _ra.BREAK = bhe, _ra.SKIP = bra, _ra.REMOVE = q6e;
    }
  }),
  C_h,
  T_h,
  pUt,
  E_h = L({
    "directives.js"() {
      E(), hR(), CDr(), C_h = {
        "!": "%21",
        ",": "%2C",
        "[": "%5B",
        "]": "%5D",
        "{": "%7B",
        "}": "%7D"
      }, T_h = t => t.replace(/[!,[\]{}]/g, e => C_h[e]), pUt = class Sft {
        constructor(e, n) {
          this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, Sft.defaultYaml, e), this.tags = Object.assign({}, Sft.defaultTags, n);
        }
        clone() {
          const e = new Sft(this.yaml, this.tags);
          return e.docStart = this.docStart, e;
        }
        atDocument() {
          const e = new Sft(this.yaml, this.tags);
          switch (this.yaml.version) {
            case "1.1":
              this.atNextDocument = !0;
              break;
            case "1.2":
              this.atNextDocument = !1, this.yaml = {
                explicit: Sft.defaultYaml.explicit,
                version: "1.2"
              }, this.tags = Object.assign({}, Sft.defaultTags);
              break;
          }
          return e;
        }
        add(e, n) {
          this.atNextDocument && (this.yaml = {
            explicit: Sft.defaultYaml.explicit,
            version: "1.1"
          }, this.tags = Object.assign({}, Sft.defaultTags), this.atNextDocument = !1);
          const i = e.trim().split(/[ \t]+/),
            r = i.shift();
          switch (r) {
            case "%TAG":
              {
                if (i.length !== 2 && (n(0, "%TAG directive should contain exactly two parts"), i.length < 2)) return !1;
                const [s, o] = i;
                return this.tags[s] = o, !0;
              }
            case "%YAML":
              {
                if (this.yaml.explicit = !0, i.length !== 1) return n(0, "%YAML directive should contain exactly one part"), !1;
                const [s] = i;
                if (s === "1.1" || s === "1.2") return this.yaml.version = s, !0;
                {
                  const o = /^\d+\.\d+$/.test(s);
                  return n(6, `Unsupported YAML version ${s}`, o), !1;
                }
              }
            default:
              return n(0, `Unknown directive ${r}`, !0), !1;
          }
        }
        tagName(e, n) {
          if (e === "!") return "!";
          if (e[0] !== "!") return n(`Not a valid tag: ${e}`), null;
          if (e[1] === "<") {
            const o = e.slice(2, -1);
            return o === "!" || o === "!!" ? (n(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && n("Verbatim tags must end with a >"), o);
          }
          const [, i, r] = e.match(/^(.*!)([^!]*)$/s);
          r || n(`The ${e} tag has no suffix`);
          const s = this.tags[i];
          if (s) try {
            return s + decodeURIComponent(r);
          } catch (o) {
            return n(String(o)), null;
          }
          return i === "!" ? e : (n(`Could not resolve tag: ${e}`), null);
        }
        tagString(e) {
          for (const [n, i] of Object.entries(this.tags)) if (e.startsWith(i)) return n + T_h(e.substring(i.length));
          return e[0] === "!" ? e : `!<${e}>`;
        }
        toString(e) {
          const n = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [],
            i = Object.entries(this.tags);
          let r;
          if (e && i.length > 0 && Yj(e.contents)) {
            const s = {};
            Pyn(e.contents, (o, a) => {
              Yj(a) && a.tag && (s[a.tag] = !0);
            }), r = Object.keys(s);
          } else r = [];
          for (const [s, o] of i) s === "!!" && o === "tag:yaml.org,2002:" || (!e || r.some(a => a.startsWith(o))) && n.push(`%TAG ${s} ${o}`);
          return n.join(`
`);
        }
      }, pUt.defaultYaml = {
        explicit: !1,
        version: "1.2"
      }, pUt.defaultTags = {
        "!!": "tag:yaml.org,2002:"
      };
    }
  });
function I_h(t) {
  if (/[\x00-\x19\s,[\]{}]/.test(t)) {
    const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(t)}`;
    throw new Error(n);
  }
  return !0;
}
function x_h(t) {
  const e = new Set();
  return Pyn(t, {
    Value(n, i) {
      i.anchor && e.add(i.anchor);
    }
  }), e;
}
function A_h(t, e) {
  for (let n = 1;; ++n) {
    const i = `${t}${n}`;
    if (!e.has(i)) return i;
  }
}
function W11(t, e) {
  const n = [],
    i = new Map();
  let r = null;
  return {
    onAnchor: s => {
      n.push(s), r ?? (r = x_h(t));
      const o = A_h(e, r);
      return r.add(o), o;
    },
    setAnchors: () => {
      for (const s of n) {
        const o = i.get(s);
        if (typeof o == "object" && o.anchor && (QN(o.node) || Kj(o.node))) o.node.anchor = o.anchor;else {
          const a = new Error("Failed to resolve repeated object (this should not happen)");
          throw a.source = s, a;
        }
      }
    },
    sourceObjects: i
  };
}
var yra = L({
  "anchors.js"() {
    E(), hR(), CDr();
  }
});
function Nyn(t, e, n, i) {
  if (i && typeof i == "object") if (Array.isArray(i)) for (let r = 0, s = i.length; r < s; ++r) {
    const o = i[r],
      a = Nyn(t, i, String(r), o);
    a === void 0 ? delete i[r] : a !== o && (i[r] = a);
  } else if (i instanceof Map) for (const r of Array.from(i.keys())) {
    const s = i.get(r),
      o = Nyn(t, i, r, s);
    o === void 0 ? i.delete(r) : o !== s && i.set(r, o);
  } else if (i instanceof Set) for (const r of Array.from(i)) {
    const s = Nyn(t, i, r, r);
    s === void 0 ? i.delete(r) : s !== r && (i.delete(r), i.add(s));
  } else for (const [r, s] of Object.entries(i)) {
    const o = Nyn(t, i, r, s);
    o === void 0 ? delete i[r] : o !== s && (i[r] = o);
  }
  return t.call(e, n, i);
}
var R_h = L({
  "applyReviver.js"() {
    E();
  }
});
function FRe(t, e, n) {
  if (Array.isArray(t)) return t.map((i, r) => FRe(i, String(r), n));
  if (t && typeof t.toJSON == "function") {
    if (!n || !vra(t)) return t.toJSON(e, n);
    const i = {
      aliasCount: 0,
      count: 1,
      res: void 0
    };
    n.anchors.set(t, i), n.onCreate = s => {
      i.res = s, delete n.onCreate;
    };
    const r = t.toJSON(e, n);
    return n.onCreate && n.onCreate(r), r;
  }
  return typeof t == "bigint" && !n?.keep ? Number(t) : t;
}
var mUt = L({
    "toJS.js"() {
      E(), hR();
    }
  }),
  TDr,
  Sra = L({
    "Node.js"() {
      E(), R_h(), hR(), mUt(), TDr = class {
        constructor(t) {
          Object.defineProperty(this, N0e, {
            value: t
          });
        }
        clone() {
          const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
          return this.range && (t.range = this.range.slice()), t;
        }
        toJS(t, {
          mapAsMap: e,
          maxAliasCount: n,
          onAnchor: i,
          reviver: r
        } = {}) {
          if (!Ryn(t)) throw new TypeError("A document argument is required");
          const s = {
              anchors: new Map(),
              doc: t,
              keep: !0,
              mapAsMap: e === !0,
              mapKeyWarned: !1,
              maxAliasCount: typeof n == "number" ? n : 100
            },
            o = FRe(this, "", s);
          if (typeof i == "function") for (const {
            count: a,
            res: l
          } of s.anchors.values()) i(l, a);
          return typeof r == "function" ? Nyn(r, {
            "": o
          }, "", o) : o;
        }
      };
    }
  });
function EDr(t, e, n) {
  if (hUt(e)) {
    const i = e.resolve(t),
      r = n && i && n.get(i);
    return r ? r.count * r.aliasCount : 0;
  } else if (Kj(e)) {
    let i = 0;
    for (const r of e.items) {
      const s = EDr(t, r, n);
      s > i && (i = s);
    }
    return i;
  } else if (mB(e)) {
    const i = EDr(t, e.key, n),
      r = EDr(t, e.value, n);
    return Math.max(i, r);
  }
  return 1;
}
var IDr,
  xDr = L({
    "Alias.js"() {
      E(), yra(), CDr(), hR(), Sra(), mUt(), IDr = class extends TDr {
        constructor(t) {
          super(kDr), this.source = t, Object.defineProperty(this, "tag", {
            set() {
              throw new Error("Alias nodes cannot have tags");
            }
          });
        }
        resolve(t, e) {
          if (e?.maxAliasCount === 0) throw new ReferenceError("Alias resolution is disabled");
          let n;
          e?.aliasResolveCache ? n = e.aliasResolveCache : (n = [], Pyn(t, {
            Node: (r, s) => {
              (hUt(s) || vra(s)) && n.push(s);
            }
          }), e && (e.aliasResolveCache = n));
          let i;
          for (const r of n) {
            if (r === this) break;
            r.anchor === this.source && (i = r);
          }
          return i;
        }
        toJSON(t, e) {
          if (!e) return {
            source: this.source
          };
          const {
              anchors: n,
              doc: i,
              maxAliasCount: r
            } = e,
            s = this.resolve(i, e);
          if (!s) {
            const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new ReferenceError(a);
          }
          let o = n.get(s);
          if (o || (FRe(s, null, e), o = n.get(s)), o?.res === void 0) {
            const a = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(a);
          }
          if (r >= 0 && (o.count += 1, o.aliasCount === 0 && (o.aliasCount = EDr(i, s, n)), o.count * o.aliasCount > r)) {
            const a = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(a);
          }
          return o.res;
        }
        toString(t, e, n) {
          const i = `*${this.source}`;
          if (t) {
            if (I_h(this.source), t.options.verifyAliasOrder && !t.anchors.has(this.source)) {
              const r = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
              throw new Error(r);
            }
            if (t.implicitKey) return `${i} `;
          }
          return i;
        }
      };
    }
  }),
  kra,
  nC,
  WY = L({
    "Scalar.js"() {
      E(), hR(), Sra(), mUt(), kra = t => !t || typeof t != "function" && typeof t != "object", nC = class extends TDr {
        constructor(t) {
          super(G6e), this.value = t;
        }
        toJSON(t, e) {
          return e?.keep ? this.value : FRe(this.value, t, e);
        }
        toString() {
          return String(this.value);
        }
      }, nC.BLOCK_FOLDED = "BLOCK_FOLDED", nC.BLOCK_LITERAL = "BLOCK_LITERAL", nC.PLAIN = "PLAIN", nC.QUOTE_DOUBLE = "QUOTE_DOUBLE", nC.QUOTE_SINGLE = "QUOTE_SINGLE";
    }
  });
function G11(t, e, n) {
  if (e) {
    const i = n.filter(s => s.tag === e),
      r = i.find(s => !s.format) ?? i[0];
    if (!r) throw new Error(`Tag ${e} not found`);
    return r;
  }
  return n.find(i => i.identify?.(t) && !i.format);
}
function edi(t, e, n) {
  if (Ryn(t) && (t = t.contents), Yj(t)) return t;
  if (mB(t)) {
    const d = n.schema[pit].createNode?.(n.schema, null, n);
    return d.items.push(t), d;
  }
  (t instanceof String || t instanceof Number || t instanceof Boolean || typeof BigInt < "u" && t instanceof BigInt) && (t = t.valueOf());
  const {
    aliasDuplicateObjects: i,
    onAnchor: r,
    onTagObj: s,
    schema: o,
    sourceObjects: a
  } = n;
  let l;
  if (i && t && typeof t == "object") {
    if (l = a.get(t), l) return l.anchor ?? (l.anchor = r(t)), new IDr(l.anchor);
    l = {
      anchor: null,
      node: null
    }, a.set(t, l);
  }
  e?.startsWith("!!") && (e = P_h + e.slice(2));
  let c = G11(t, e, o.tags);
  if (!c) {
    if (t && typeof t.toJSON == "function" && (t = t.toJSON()), !t || typeof t != "object") {
      const d = new nC(t);
      return l && (l.node = d), d;
    }
    c = t instanceof Map ? o[pit] : Symbol.iterator in Object(t) ? o[dUt] : o[pit];
  }
  s && (s(c), delete n.onTagObj);
  const u = c?.createNode ? c.createNode(n.schema, t, n) : typeof c?.nodeClass?.from == "function" ? c.nodeClass.from(n.schema, t, n) : new nC(t);
  return e ? u.tag = e : c.default || (u.tag = c.tag), l && (l.node = u), u;
}
var P_h,
  ADr = L({
    "createNode.js"() {
      E(), xDr(), hR(), WY(), P_h = "tag:yaml.org,2002:";
    }
  });
function RDr(t, e, n) {
  let i = n;
  for (let r = e.length - 1; r >= 0; --r) {
    const s = e[r];
    if (typeof s == "number" && Number.isInteger(s) && s >= 0) {
      const o = [];
      o[s] = i, i = o;
    } else i = new Map([[s, i]]);
  }
  return edi(i, void 0, {
    aliasDuplicateObjects: !1,
    keepUndefined: !1,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: t,
    sourceObjects: new Map()
  });
}