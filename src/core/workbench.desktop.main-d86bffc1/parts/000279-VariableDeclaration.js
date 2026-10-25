var BIi,
  lb,
  evs,
  tvs,
  Vg,
  nvs,
  M_,
  Upl,
  E0e,
  $pl,
  ivs,
  wCn,
  rvs,
  Hpl,
  S6t,
  Wpl,
  UIi,
  Gpl,
  Db,
  $Ii,
  Xy,
  fk = W({
    "index.js"() {
      I(), Kve(), N6e(), BIi = Object.create(null), lb = class {
        constructor(e, t, n) {
          this.$anchor = e, this.$head = t, this.ranges = n || [new evs(e.min(t), e.max(t))];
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
          let e = this.ranges;
          for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return !1;
          return !0;
        }
        content() {
          return this.$from.doc.slice(this.from, this.to, !0);
        }
        replace(e, t = gm.empty) {
          let n = t.content.lastChild,
            i = null;
          for (let o = 0; o < t.openEnd; o++) i = n, n = n.lastChild;
          let r = e.steps.length,
            s = this.ranges;
          for (let o = 0; o < s.length; o++) {
            let {
                $from: a,
                $to: c
              } = s[o],
              l = e.mapping.slice(r);
            e.replaceRange(l.map(a.pos), l.map(c.pos), o ? gm.empty : t), o == 0 && Npl(e, r, (n ? n.isInline : i && i.isTextblock) ? -1 : 1);
          }
        }
        replaceWith(e, t) {
          let n = e.steps.length,
            i = this.ranges;
          for (let r = 0; r < i.length; r++) {
            let {
                $from: s,
                $to: o
              } = i[r],
              a = e.mapping.slice(n),
              c = a.map(s.pos),
              l = a.map(o.pos);
            r ? e.deleteRange(c, l) : (e.replaceRangeWith(c, l, t), Npl(e, n, t.isInline ? -1 : 1));
          }
        }
        static findFrom(e, t, n = !1) {
          let i = e.parent.inlineContent ? new Vg(e) : y6t(e.node(0), e.parent, e.pos, e.index(), t, n);
          if (i) return i;
          for (let r = e.depth - 1; r >= 0; r--) {
            let s = t < 0 ? y6t(e.node(0), e.node(r), e.before(r + 1), e.index(r), t, n) : y6t(e.node(0), e.node(r), e.after(r + 1), e.index(r) + 1, t, n);
            if (s) return s;
          }
          return null;
        }
        static near(e, t = 1) {
          return this.findFrom(e, t) || this.findFrom(e, -t) || new E0e(e.node(0));
        }
        static atStart(e) {
          return y6t(e, e, 0, 0, 1) || new E0e(e);
        }
        static atEnd(e) {
          return y6t(e, e, e.content.size, e.childCount, -1) || new E0e(e);
        }
        static fromJSON(e, t) {
          if (!t || !t.type) throw new RangeError("Invalid input for Selection.fromJSON");
          let n = BIi[t.type];
          if (!n) throw new RangeError(`No selection type ${t.type} defined`);
          return n.fromJSON(e, t);
        }
        static jsonID(e, t) {
          if (e in BIi) throw new RangeError("Duplicate use of selection JSON ID " + e);
          return BIi[e] = t, t.prototype.jsonID = e, t;
        }
        getBookmark() {
          return Vg.between(this.$anchor, this.$head).getBookmark();
        }
      }, lb.prototype.visible = !0, evs = class {
        constructor(e, t) {
          this.$from = e, this.$to = t;
        }
      }, tvs = !1, Vg = class hri extends lb {
        constructor(t, n = t) {
          Lpl(t), Lpl(n), super(t, n);
        }
        get $cursor() {
          return this.$anchor.pos == this.$head.pos ? this.$head : null;
        }
        map(t, n) {
          let i = t.resolve(n.map(this.head));
          if (!i.parent.inlineContent) return lb.near(i);
          let r = t.resolve(n.map(this.anchor));
          return new hri(r.parent.inlineContent ? r : i, i);
        }
        replace(t, n = gm.empty) {
          if (super.replace(t, n), n == gm.empty) {
            let i = this.$from.marksAcross(this.$to);
            i && t.ensureMarks(i);
          }
        }
        eq(t) {
          return t instanceof hri && t.anchor == this.anchor && t.head == this.head;
        }
        getBookmark() {
          return new nvs(this.anchor, this.head);
        }
        toJSON() {
          return {
            type: "text",
            anchor: this.anchor,
            head: this.head
          };
        }
        static fromJSON(t, n) {
          if (typeof n.anchor != "number" || typeof n.head != "number") throw new RangeError("Invalid input for TextSelection.fromJSON");
          return new hri(t.resolve(n.anchor), t.resolve(n.head));
        }
        static create(t, n, i = n) {
          let r = t.resolve(n);
          return new this(r, i == n ? r : t.resolve(i));
        }
        static between(t, n, i) {
          let r = t.pos - n.pos;
          if ((!i || r) && (i = r >= 0 ? 1 : -1), !n.parent.inlineContent) {
            let s = lb.findFrom(n, i, !0) || lb.findFrom(n, -i, !0);
            if (s) n = s.$head;else return lb.near(n, i);
          }
          return t.parent.inlineContent || (r == 0 ? t = n : (t = (lb.findFrom(t, -i, !0) || lb.findFrom(t, i, !0)).$anchor, t.pos < n.pos != r < 0 && (t = n))), new hri(t, n);
        }
      }, lb.jsonID("text", Vg), nvs = class XYm {
        constructor(t, n) {
          this.anchor = t, this.head = n;
        }
        map(t) {
          return new XYm(t.map(this.anchor), t.map(this.head));
        }
        resolve(t) {
          return Vg.between(t.resolve(this.anchor), t.resolve(this.head));
        }
      }, M_ = class pri extends lb {
        constructor(t) {
          let n = t.nodeAfter,
            i = t.node(0).resolve(t.pos + n.nodeSize);
          super(t, i), this.node = n;
        }
        map(t, n) {
          let {
              deleted: i,
              pos: r
            } = n.mapResult(this.anchor),
            s = t.resolve(r);
          return i ? lb.near(s) : new pri(s);
        }
        content() {
          return new gm(jd.from(this.node), 0, 0);
        }
        eq(t) {
          return t instanceof pri && t.anchor == this.anchor;
        }
        toJSON() {
          return {
            type: "node",
            anchor: this.anchor
          };
        }
        getBookmark() {
          return new Upl(this.anchor);
        }
        static fromJSON(t, n) {
          if (typeof n.anchor != "number") throw new RangeError("Invalid input for NodeSelection.fromJSON");
          return new pri(t.resolve(n.anchor));
        }
        static create(t, n) {
          return new pri(t.resolve(n));
        }
        static isSelectable(t) {
          return !t.isText && t.type.spec.selectable !== !1;
        }
      }, M_.prototype.visible = !1, lb.jsonID("node", M_), Upl = class ZYm {
        constructor(t) {
          this.anchor = t;
        }
        map(t) {
          let {
            deleted: n,
            pos: i
          } = t.mapResult(this.anchor);
          return n ? new nvs(i, i) : new ZYm(i);
        }
        resolve(t) {
          let n = t.resolve(this.anchor),
            i = n.nodeAfter;
          return i && M_.isSelectable(i) ? new M_(n) : lb.near(n);
        }
      }, E0e = class SPr extends lb {
        constructor(t) {
          super(t.resolve(0), t.resolve(t.content.size));
        }
        replace(t, n = gm.empty) {
          if (n == gm.empty) {
            t.delete(0, t.doc.content.size);
            let i = lb.atStart(t.doc);
            i.eq(t.selection) || t.setSelection(i);
          } else super.replace(t, n);
        }
        toJSON() {
          return {
            type: "all"
          };
        }
        static fromJSON(t) {
          return new SPr(t);
        }
        map(t) {
          return new SPr(t);
        }
        eq(t) {
          return t instanceof SPr;
        }
        getBookmark() {
          return $pl;
        }
      }, lb.jsonID("all", E0e), $pl = {
        map() {
          return this;
        },
        resolve(e) {
          return new E0e(e);
        }
      }, ivs = 1, wCn = 2, rvs = 4, Hpl = class extends FIi {
        constructor(e) {
          super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
        }
        get selection() {
          return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
        }
        setSelection(e) {
          if (e.$from.doc != this.doc) throw new RangeError("Selection passed to setSelection must point at the current document");
          return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | ivs) & ~wCn, this.storedMarks = null, this;
        }
        get selectionSet() {
          return (this.updated & ivs) > 0;
        }
        setStoredMarks(e) {
          return this.storedMarks = e, this.updated |= wCn, this;
        }
        ensureMarks(e) {
          return AD.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
        }
        addStoredMark(e) {
          return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
        }
        removeStoredMark(e) {
          return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
        }
        get storedMarksSet() {
          return (this.updated & wCn) > 0;
        }
        addStep(e, t) {
          super.addStep(e, t), this.updated = this.updated & ~wCn, this.storedMarks = null;
        }
        setTime(e) {
          return this.time = e, this;
        }
        replaceSelection(e) {
          return this.selection.replace(this, e), this;
        }
        replaceSelectionWith(e, t = !0) {
          let n = this.selection;
          return t && (e = e.mark(this.storedMarks || (n.empty ? n.$from.marks() : n.$from.marksAcross(n.$to) || AD.none))), n.replaceWith(this, e), this;
        }
        deleteSelection() {
          return this.selection.replace(this), this;
        }
        insertText(e, t, n) {
          let i = this.doc.type.schema;
          if (t == null) return e ? this.replaceSelectionWith(i.text(e), !0) : this.deleteSelection();
          {
            if (n == null && (n = t), !e) return this.deleteRange(t, n);
            let r = this.storedMarks;
            if (!r) {
              let s = this.doc.resolve(t);
              r = n == t ? s.marks() : s.marksAcross(this.doc.resolve(n));
            }
            return this.replaceRangeWith(t, n, i.text(e, r)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(lb.near(this.selection.$to)), this;
          }
        }
        setMeta(e, t) {
          return this.meta[typeof e == "string" ? e : e.key] = t, this;
        }
        getMeta(e) {
          return this.meta[typeof e == "string" ? e : e.key];
        }
        get isGeneric() {
          for (let e in this.meta) return !1;
          return !0;
        }
        scrollIntoView() {
          return this.updated |= rvs, this;
        }
        get scrolledIntoView() {
          return (this.updated & rvs) > 0;
        }
      }, S6t = class {
        constructor(e, t, n) {
          this.name = e, this.init = Opl(t.init, n), this.apply = Opl(t.apply, n);
        }
      }, Wpl = [new S6t("doc", {
        init(e) {
          return e.doc || e.schema.topNodeType.createAndFill();
        },
        apply(e) {
          return e.doc;
        }
      }), new S6t("selection", {
        init(e, t) {
          return e.selection || lb.atStart(t.doc);
        },
        apply(e) {
          return e.selection;
        }
      }), new S6t("storedMarks", {
        init(e) {
          return e.storedMarks || null;
        },
        apply(e, t, n, i) {
          return i.selection.$cursor ? e.storedMarks : null;
        }
      }), new S6t("scrollToSelection", {
        init() {
          return 0;
        },
        apply(e, t) {
          return e.scrolledIntoView ? t + 1 : t;
        }
      })], UIi = class {
        constructor(e, t) {
          this.schema = e, this.plugins = [], this.pluginsByKey = Object.create(null), this.fields = Wpl.slice(), t && t.forEach(n => {
            if (this.pluginsByKey[n.key]) throw new RangeError("Adding different instances of a keyed plugin (" + n.key + ")");
            this.plugins.push(n), this.pluginsByKey[n.key] = n, n.spec.state && this.fields.push(new S6t(n.key, n.spec.state, n));
          });
        }
      }, Gpl = class mri {
        constructor(t) {
          this.config = t;
        }
        get schema() {
          return this.config.schema;
        }
        get plugins() {
          return this.config.plugins;
        }
        apply(t) {
          return this.applyTransaction(t).state;
        }
        filterTransaction(t, n = -1) {
          for (let i = 0; i < this.config.plugins.length; i++) if (i != n) {
            let r = this.config.plugins[i];
            if (r.spec.filterTransaction && !r.spec.filterTransaction.call(r, t, this)) return !1;
          }
          return !0;
        }
        applyTransaction(t) {
          if (!this.filterTransaction(t)) return {
            state: this,
            transactions: []
          };
          let n = [t],
            i = this.applyInner(t),
            r = null;
          for (;;) {
            let s = !1;
            for (let o = 0; o < this.config.plugins.length; o++) {
              let a = this.config.plugins[o];
              if (a.spec.appendTransaction) {
                let c = r ? r[o].n : 0,
                  l = r ? r[o].state : this,
                  u = c < n.length && a.spec.appendTransaction.call(a, c ? n.slice(c) : n, l, i);
                if (u && i.filterTransaction(u, o)) {
                  if (u.setMeta("appendedTransaction", t), !r) {
                    r = [];
                    for (let h = 0; h < this.config.plugins.length; h++) r.push(h < o ? {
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
        applyInner(t) {
          if (!t.before.eq(this.doc)) throw new RangeError("Applying a mismatched transaction");
          let n = new mri(this.config),
            i = this.config.fields;
          for (let r = 0; r < i.length; r++) {
            let s = i[r];
            n[s.name] = s.apply(t, this[s.name], this, n);
          }
          return n;
        }
        get tr() {
          return new Hpl(this);
        }
        static create(t) {
          let n = new UIi(t.doc ? t.doc.type.schema : t.schema, t.plugins),
            i = new mri(n);
          for (let r = 0; r < n.fields.length; r++) i[n.fields[r].name] = n.fields[r].init(t, i);
          return i;
        }
        reconfigure(t) {
          let n = new UIi(this.schema, t.plugins),
            i = n.fields,
            r = new mri(n);
          for (let s = 0; s < i.length; s++) {
            let o = i[s].name;
            r[o] = this.hasOwnProperty(o) ? this[o] : i[s].init(t, r);
          }
          return r;
        }
        toJSON(t) {
          let n = {
            doc: this.doc.toJSON(),
            selection: this.selection.toJSON()
          };
          if (this.storedMarks && (n.storedMarks = this.storedMarks.map(i => i.toJSON())), t && typeof t == "object") for (let i in t) {
            if (i == "doc" || i == "selection") throw new RangeError("The JSON fields `doc` and `selection` are reserved");
            let r = t[i],
              s = r.spec.state;
            s && s.toJSON && (n[i] = s.toJSON.call(r, this[r.key]));
          }
          return n;
        }
        static fromJSON(t, n, i) {
          if (!n) throw new RangeError("Invalid input for EditorState.fromJSON");
          if (!t.schema) throw new RangeError("Required config field 'schema' missing");
          let r = new UIi(t.schema, t.plugins),
            s = new mri(r);
          return r.fields.forEach(o => {
            if (o.name == "doc") s.doc = pDe.fromJSON(t.schema, n.doc);else if (o.name == "selection") s.selection = lb.fromJSON(s.doc, n.selection);else if (o.name == "storedMarks") n.storedMarks && (s.storedMarks = n.storedMarks.map(t.schema.markFromJSON));else {
              if (i) for (let a in i) {
                let c = i[a],
                  l = c.spec.state;
                if (c.key == o.name && l && l.fromJSON && Object.prototype.hasOwnProperty.call(n, a)) {
                  s[o.name] = l.fromJSON.call(c, t, n[a], s);
                  return;
                }
              }
              s[o.name] = o.init(t, s);
            }
          }), s;
        }
      }, Db = class {
        constructor(e) {
          this.spec = e, this.props = {}, e.props && Fpl(e.props, this, this.props), this.key = e.key ? e.key.key : Bpl("plugin");
        }
        getState(e) {
          return e[this.key];
        }
      }, $Ii = Object.create(null), Xy = class {
        constructor(e = "key") {
          this.key = Bpl(e);
        }
        get(e) {
          return e.config.pluginsByKey[this.key];
        }
        getState(e) {
          return e[this.key];
        }
      };
    }
  }),
  v1 = W({
    "index.js"() {
      I();
    }
  });
function $5(e) {
  if (e && typeof e == "object") switch (e[zue]) {
    case O6e:
    case Vvt:
      return !0;
  }
  return !1;
}
function H5(e) {
  if (e && typeof e == "object") switch (e[zue]) {
    case HIi:
    case O6e:
    case I0e:
    case Vvt:
      return !0;
  }
  return !1;
}
var HIi,
  WIi,
  O6e,
  svs,
  I0e,
  Vvt,
  zue,
  qvt,
  k6t,
  zvt,
  aF,
  RD,
  Kvt,
  ovs,
  UE = W({
    "identity.js"() {
      I(), HIi = Symbol.for("yaml.alias"), WIi = Symbol.for("yaml.document"), O6e = Symbol.for("yaml.map"), svs = Symbol.for("yaml.pair"), I0e = Symbol.for("yaml.scalar"), Vvt = Symbol.for("yaml.seq"), zue = Symbol.for("yaml.node.type"), qvt = e => !!e && typeof e == "object" && e[zue] === HIi, k6t = e => !!e && typeof e == "object" && e[zue] === WIi, zvt = e => !!e && typeof e == "object" && e[zue] === O6e, aF = e => !!e && typeof e == "object" && e[zue] === svs, RD = e => !!e && typeof e == "object" && e[zue] === I0e, Kvt = e => !!e && typeof e == "object" && e[zue] === Vvt, ovs = e => (RD(e) || $5(e)) && !!e.anchor;
    }
  });
function w6t(e, t) {
  const n = jpl(t);
  k6t(e) ? C6t(null, e.contents, n, Object.freeze([e])) === x0e && (e.contents = null) : C6t(null, e, n, Object.freeze([]));
}
function C6t(e, t, n, i) {
  const r = Vpl(e, t, n, i);
  if (H5(r) || aF(r)) return qpl(e, i, r), C6t(e, r, n, i);
  if (typeof r != "symbol") {
    if ($5(t)) {
      i = Object.freeze(i.concat(t));
      for (let s = 0; s < t.items.length; ++s) {
        const o = C6t(s, t.items[s], n, i);
        if (typeof o == "number") s = o - 1;else {
          if (o === Mee) return Mee;
          o === x0e && (t.items.splice(s, 1), s -= 1);
        }
      }
    } else if (aF(t)) {
      i = Object.freeze(i.concat(t));
      const s = C6t("key", t.key, n, i);
      if (s === Mee) return Mee;
      s === x0e && (t.key = null);
      const o = C6t("value", t.value, n, i);
      if (o === Mee) return Mee;
      o === x0e && (t.value = null);
    }
  }
  return r;
}
async function avs(e, t) {
  const n = jpl(t);
  k6t(e) ? (await T6t(null, e.contents, n, Object.freeze([e]))) === x0e && (e.contents = null) : await T6t(null, e, n, Object.freeze([]));
}
async function T6t(e, t, n, i) {
  const r = await Vpl(e, t, n, i);
  if (H5(r) || aF(r)) return qpl(e, i, r), T6t(e, r, n, i);
  if (typeof r != "symbol") {
    if ($5(t)) {
      i = Object.freeze(i.concat(t));
      for (let s = 0; s < t.items.length; ++s) {
        const o = await T6t(s, t.items[s], n, i);
        if (typeof o == "number") s = o - 1;else {
          if (o === Mee) return Mee;
          o === x0e && (t.items.splice(s, 1), s -= 1);
        }
      }
    } else if (aF(t)) {
      i = Object.freeze(i.concat(t));
      const s = await T6t("key", t.key, n, i);
      if (s === Mee) return Mee;
      s === x0e && (t.key = null);
      const o = await T6t("value", t.value, n, i);
      if (o === Mee) return Mee;
      o === x0e && (t.value = null);
    }
  }
  return r;
}
function jpl(e) {
  return typeof e == "object" && (e.Collection || e.Node || e.Value) ? Object.assign({
    Alias: e.Node,
    Map: e.Node,
    Scalar: e.Node,
    Seq: e.Node
  }, e.Value && {
    Map: e.Value,
    Scalar: e.Value,
    Seq: e.Value
  }, e.Collection && {
    Map: e.Collection,
    Seq: e.Collection
  }, e) : e;
}
function Vpl(e, t, n, i) {
  if (typeof n == "function") return n(e, t, i);
  if (zvt(t)) return n.Map?.(e, t, i);
  if (Kvt(t)) return n.Seq?.(e, t, i);
  if (aF(t)) return n.Pair?.(e, t, i);
  if (RD(t)) return n.Scalar?.(e, t, i);
  if (qvt(t)) return n.Alias?.(e, t, i);
}
function qpl(e, t, n) {
  const i = t[t.length - 1];
  if ($5(i)) i.items[e] = n;else if (aF(i)) e === "key" ? i.key = n : i.value = n;else if (k6t(i)) i.contents = n;else {
    const r = qvt(i) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${r} parent`);
  }
}
var Mee,
  cvs,
  x0e,
  GIi = W({
    "visit.js"() {
      I(), UE(), Mee = Symbol("break visit"), cvs = Symbol("skip children"), x0e = Symbol("remove node"), w6t.BREAK = Mee, w6t.SKIP = cvs, w6t.REMOVE = x0e, avs.BREAK = Mee, avs.SKIP = cvs, avs.REMOVE = x0e;
    }
  }),
  zpl,
  Kpl,
  Yvt,
  Ypl = W({
    "directives.js"() {
      I(), UE(), GIi(), zpl = {
        "!": "%21",
        ",": "%2C",
        "[": "%5B",
        "]": "%5D",
        "{": "%7B",
        "}": "%7D"
      }, Kpl = e => e.replace(/[!,[\]{}]/g, t => zpl[t]), Yvt = class uVe {
        constructor(t, n) {
          this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, uVe.defaultYaml, t), this.tags = Object.assign({}, uVe.defaultTags, n);
        }
        clone() {
          const t = new uVe(this.yaml, this.tags);
          return t.docStart = this.docStart, t;
        }
        atDocument() {
          const t = new uVe(this.yaml, this.tags);
          switch (this.yaml.version) {
            case "1.1":
              this.atNextDocument = !0;
              break;
            case "1.2":
              this.atNextDocument = !1, this.yaml = {
                explicit: uVe.defaultYaml.explicit,
                version: "1.2"
              }, this.tags = Object.assign({}, uVe.defaultTags);
              break;
          }
          return t;
        }
        add(t, n) {
          this.atNextDocument && (this.yaml = {
            explicit: uVe.defaultYaml.explicit,
            version: "1.1"
          }, this.tags = Object.assign({}, uVe.defaultTags), this.atNextDocument = !1);
          const i = t.trim().split(/[ \t]+/),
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
        tagName(t, n) {
          if (t === "!") return "!";
          if (t[0] !== "!") return n(`Not a valid tag: ${t}`), null;
          if (t[1] === "<") {
            const o = t.slice(2, -1);
            return o === "!" || o === "!!" ? (n(`Verbatim tags aren't resolved, so ${t} is invalid.`), null) : (t[t.length - 1] !== ">" && n("Verbatim tags must end with a >"), o);
          }
          const [, i, r] = t.match(/^(.*!)([^!]*)$/s);
          r || n(`The ${t} tag has no suffix`);
          const s = this.tags[i];
          if (s) try {
            return s + decodeURIComponent(r);
          } catch (o) {
            return n(String(o)), null;
          }
          return i === "!" ? t : (n(`Could not resolve tag: ${t}`), null);
        }
        tagString(t) {
          for (const [n, i] of Object.entries(this.tags)) if (t.startsWith(i)) return n + Kpl(t.substring(i.length));
          return t[0] === "!" ? t : `!<${t}>`;
        }
        toString(t) {
          const n = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [],
            i = Object.entries(this.tags);
          let r;
          if (t && i.length > 0 && H5(t.contents)) {
            const s = {};
            w6t(t.contents, (o, a) => {
              H5(a) && a.tag && (s[a.tag] = !0);
            }), r = Object.keys(s);
          } else r = [];
          for (const [s, o] of i) s === "!!" && o === "tag:yaml.org,2002:" || (!t || r.some(a => a.startsWith(o))) && n.push(`%TAG ${s} ${o}`);
          return n.join(`
`);
        }
      }, Yvt.defaultYaml = {
        explicit: !1,
        version: "1.2"
      }, Yvt.defaultTags = {
        "!!": "tag:yaml.org,2002:"
      };
    }
  });
function Xpl(e) {
  if (/[\x00-\x19\s,[\]{}]/.test(e)) {
    const n = `Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;
    throw new Error(n);
  }
  return !0;
}
function Zpl(e) {
  const t = new Set();
  return w6t(e, {
    Value(n, i) {
      i.anchor && t.add(i.anchor);
    }
  }), t;
}
function Qpl(e, t) {
  for (let n = 1;; ++n) {
    const i = `${e}${n}`;
    if (!t.has(i)) return i;
  }
}
function tnf(e, t) {
  const n = [],
    i = new Map();
  let r = null;
  return {
    onAnchor: s => {
      n.push(s), r ?? (r = Zpl(e));
      const o = Qpl(t, r);
      return r.add(o), o;
    },
    setAnchors: () => {
      for (const s of n) {
        const o = i.get(s);
        if (typeof o == "object" && o.anchor && (RD(o.node) || $5(o.node))) o.node.anchor = o.anchor;else {
          const a = new Error("Failed to resolve repeated object (this should not happen)");
          throw a.source = s, a;
        }
      }
    },
    sourceObjects: i
  };
}
var lvs = W({
  "anchors.js"() {
    I(), UE(), GIi();
  }
});
function E6t(e, t, n, i) {
  if (i && typeof i == "object") if (Array.isArray(i)) for (let r = 0, s = i.length; r < s; ++r) {
    const o = i[r],
      a = E6t(e, i, String(r), o);
    a === void 0 ? delete i[r] : a !== o && (i[r] = a);
  } else if (i instanceof Map) for (const r of Array.from(i.keys())) {
    const s = i.get(r),
      o = E6t(e, i, r, s);
    o === void 0 ? i.delete(r) : o !== s && i.set(r, o);
  } else if (i instanceof Set) for (const r of Array.from(i)) {
    const s = E6t(e, i, r, r);
    s === void 0 ? i.delete(r) : s !== r && (i.delete(r), i.add(s));
  } else for (const [r, s] of Object.entries(i)) {
    const o = E6t(e, i, r, s);
    o === void 0 ? delete i[r] : o !== s && (i[r] = o);
  }
  return e.call(t, n, i);
}
var Jpl = W({
  "applyReviver.js"() {
    I();
  }
});
function Yve(e, t, n) {
  if (Array.isArray(e)) return e.map((i, r) => Yve(i, String(r), n));
  if (e && typeof e.toJSON == "function") {
    if (!n || !ovs(e)) return e.toJSON(t, n);
    const i = {
      aliasCount: 0,
      count: 1,
      res: void 0
    };
    n.anchors.set(e, i), n.onCreate = s => {
      i.res = s, delete n.onCreate;
    };
    const r = e.toJSON(t, n);
    return n.onCreate && n.onCreate(r), r;
  }
  return typeof e == "bigint" && !n?.keep ? Number(e) : e;
}
var Xvt = W({
    "toJS.js"() {
      I(), UE();
    }
  }),
  jIi,
  uvs = W({
    "Node.js"() {
      I(), Jpl(), UE(), Xvt(), jIi = class {
        constructor(e) {
          Object.defineProperty(this, zue, {
            value: e
          });
        }
        clone() {
          const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
          return this.range && (e.range = this.range.slice()), e;
        }
        toJS(e, {
          mapAsMap: t,
          maxAliasCount: n,
          onAnchor: i,
          reviver: r
        } = {}) {
          if (!k6t(e)) throw new TypeError("A document argument is required");
          const s = {
              anchors: new Map(),
              doc: e,
              keep: !0,
              mapAsMap: t === !0,
              mapKeyWarned: !1,
              maxAliasCount: typeof n == "number" ? n : 100
            },
            o = Yve(this, "", s);
          if (typeof i == "function") for (const {
            count: a,
            res: c
          } of s.anchors.values()) i(c, a);
          return typeof r == "function" ? E6t(r, {
            "": o
          }, "", o) : o;
        }
      };
    }
  });
function VIi(e, t, n) {
  if (qvt(t)) {
    const i = t.resolve(e),
      r = n && i && n.get(i);
    return r ? r.count * r.aliasCount : 0;
  } else if ($5(t)) {
    let i = 0;
    for (const r of t.items) {
      const s = VIi(e, r, n);
      s > i && (i = s);
    }
    return i;
  } else if (aF(t)) {
    const i = VIi(e, t.key, n),
      r = VIi(e, t.value, n);
    return Math.max(i, r);
  }
  return 1;
}
var qIi,
  zIi = W({
    "Alias.js"() {
      I(), lvs(), GIi(), UE(), uvs(), Xvt(), qIi = class extends jIi {
        constructor(e) {
          super(HIi), this.source = e, Object.defineProperty(this, "tag", {
            set() {
              throw new Error("Alias nodes cannot have tags");
            }
          });
        }
        resolve(e, t) {
          if (t?.maxAliasCount === 0) throw new ReferenceError("Alias resolution is disabled");
          let n;
          t?.aliasResolveCache ? n = t.aliasResolveCache : (n = [], w6t(e, {
            Node: (r, s) => {
              (qvt(s) || ovs(s)) && n.push(s);
            }
          }), t && (t.aliasResolveCache = n));
          let i;
          for (const r of n) {
            if (r === this) break;
            r.anchor === this.source && (i = r);
          }
          return i;
        }
        toJSON(e, t) {
          if (!t) return {
            source: this.source
          };
          const {
              anchors: n,
              doc: i,
              maxAliasCount: r
            } = t,
            s = this.resolve(i, t);
          if (!s) {
            const a = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new ReferenceError(a);
          }
          let o = n.get(s);
          if (o || (Yve(s, null, t), o = n.get(s)), o?.res === void 0) {
            const a = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(a);
          }
          if (r >= 0 && (o.count += 1, o.aliasCount === 0 && (o.aliasCount = VIi(i, s, n)), o.count * o.aliasCount > r)) {
            const a = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(a);
          }
          return o.res;
        }
        toString(e, t, n) {
          const i = `*${this.source}`;
          if (e) {
            if (Xpl(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
              const r = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
              throw new Error(r);
            }
            if (e.implicitKey) return `${i} `;
          }
          return i;
        }
      };
    }
  }),
  dvs,
  vk,
  L$ = W({
    "Scalar.js"() {
      I(), UE(), uvs(), Xvt(), dvs = e => !e || typeof e != "function" && typeof e != "object", vk = class extends jIi {
        constructor(e) {
          super(I0e), this.value = e;
        }
        toJSON(e, t) {
          return t?.keep ? this.value : Yve(this.value, e, t);
        }
        toString() {
          return String(this.value);
        }
      }, vk.BLOCK_FOLDED = "BLOCK_FOLDED", vk.BLOCK_LITERAL = "BLOCK_LITERAL", vk.PLAIN = "PLAIN", vk.QUOTE_DOUBLE = "QUOTE_DOUBLE", vk.QUOTE_SINGLE = "QUOTE_SINGLE";
    }
  });
function nnf(e, t, n) {
  if (t) {
    const i = n.filter(s => s.tag === t),
      r = i.find(s => !s.format) ?? i[0];
    if (!r) throw new Error(`Tag ${t} not found`);
    return r;
  }
  return n.find(i => i.identify?.(e) && !i.format);
}
function CCn(e, t, n) {
  if (k6t(e) && (e = e.contents), H5(e)) return e;
  if (aF(e)) {
    const h = n.schema[O6e].createNode?.(n.schema, null, n);
    return h.items.push(e), h;
  }
  (e instanceof String || e instanceof Number || e instanceof Boolean || typeof BigInt < "u" && e instanceof BigInt) && (e = e.valueOf());
  const {
    aliasDuplicateObjects: i,
    onAnchor: r,
    onTagObj: s,
    schema: o,
    sourceObjects: a
  } = n;
  let c;
  if (i && e && typeof e == "object") {
    if (c = a.get(e), c) return c.anchor ?? (c.anchor = r(e)), new qIi(c.anchor);
    c = {
      anchor: null,
      node: null
    }, a.set(e, c);
  }
  t?.startsWith("!!") && (t = eml + t.slice(2));
  let l = nnf(e, t, o.tags);
  if (!l) {
    if (e && typeof e.toJSON == "function" && (e = e.toJSON()), !e || typeof e != "object") {
      const h = new vk(e);
      return c && (c.node = h), h;
    }
    l = e instanceof Map ? o[O6e] : Symbol.iterator in Object(e) ? o[Vvt] : o[O6e];
  }
  s && (s(l), delete n.onTagObj);
  const u = l?.createNode ? l.createNode(n.schema, e, n) : typeof l?.nodeClass?.from == "function" ? l.nodeClass.from(n.schema, e, n) : new vk(e);
  return t ? u.tag = t : l.default || (u.tag = l.tag), c && (c.node = u), u;
}
var eml,
  KIi = W({
    "createNode.js"() {
      I(), zIi(), UE(), L$(), eml = "tag:yaml.org,2002:";
    }
  });
function YIi(e, t, n) {
  let i = n;
  for (let r = t.length - 1; r >= 0; --r) {
    const s = t[r];
    if (typeof s == "number" && Number.isInteger(s) && s >= 0) {
      const o = [];
      o[s] = i, i = o;
    } else i = new Map([[s, i]]);
  }
  return CCn(i, void 0, {
    aliasDuplicateObjects: !1,
    keepUndefined: !1,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: e,
    sourceObjects: new Map()
  });
}