var NUs,
  OUs,
  vF,
  RUe,
  $D,
  YCu,
  XCu,
  kRv,
  wRv,
  ZCu,
  QCu,
  JCu,
  ooe,
  e0u,
  y4i = W({
    "index.js"() {
      if (I(), fk(), Kve(), JV(), Nxi(), N6e(), typeof WeakMap < "u") {
        let e = new WeakMap();
        NUs = t => e.get(t), OUs = (t, n) => (e.set(t, n), n);
      } else {
        const e = [];
        let n = 0;
        NUs = i => {
          for (let r = 0; r < e.length; r += 2) if (e[r] == i) return e[r + 1];
        }, OUs = (i, r) => (n == 10 && (n = 0), e[n++] = i, e[n++] = r);
      }
      vF = class {
        constructor(e, t, n, i) {
          this.width = e, this.height = t, this.map = n, this.problems = i;
        }
        findCell(e) {
          for (let t = 0; t < this.map.length; t++) {
            const n = this.map[t];
            if (n != e) continue;
            const i = t % this.width,
              r = t / this.width | 0;
            let s = i + 1,
              o = r + 1;
            for (let a = 1; s < this.width && this.map[t + a] == n; a++) s++;
            for (let a = 1; o < this.height && this.map[t + this.width * a] == n; a++) o++;
            return {
              left: i,
              top: r,
              right: s,
              bottom: o
            };
          }
          throw new RangeError(`No cell with offset ${e} found`);
        }
        colCount(e) {
          for (let t = 0; t < this.map.length; t++) if (this.map[t] == e) return t % this.width;
          throw new RangeError(`No cell with offset ${e} found`);
        }
        nextCell(e, t, n) {
          const {
            left: i,
            right: r,
            top: s,
            bottom: o
          } = this.findCell(e);
          return t == "horiz" ? (n < 0 ? i == 0 : r == this.width) ? null : this.map[s * this.width + (n < 0 ? i - 1 : r)] : (n < 0 ? s == 0 : o == this.height) ? null : this.map[i + this.width * (n < 0 ? s - 1 : o)];
        }
        rectBetween(e, t) {
          const {
              left: n,
              right: i,
              top: r,
              bottom: s
            } = this.findCell(e),
            {
              left: o,
              right: a,
              top: c,
              bottom: l
            } = this.findCell(t);
          return {
            left: Math.min(n, o),
            top: Math.min(r, c),
            right: Math.max(i, a),
            bottom: Math.max(s, l)
          };
        }
        cellsInRect(e) {
          const t = [],
            n = {};
          for (let i = e.top; i < e.bottom; i++) for (let r = e.left; r < e.right; r++) {
            const s = i * this.width + r,
              o = this.map[s];
            n[o] || (n[o] = !0, !(r == e.left && r && this.map[s - 1] == o || i == e.top && i && this.map[s - this.width] == o) && t.push(o));
          }
          return t;
        }
        positionAt(e, t, n) {
          for (let i = 0, r = 0;; i++) {
            const s = r + n.child(i).nodeSize;
            if (i == e) {
              let o = t + e * this.width;
              const a = (e + 1) * this.width;
              for (; o < a && this.map[o] < r;) o++;
              return o == a ? s - 1 : this.map[o];
            }
            r = s;
          }
        }
        static get(e) {
          return NUs(e) || OUs(e, MAv(e));
        }
      }, RUe = new Xy("selectingCells"), $D = class dVe extends lb {
        constructor(t, n = t) {
          const i = t.node(-1),
            r = vF.get(i),
            s = t.start(-1),
            o = r.rectBetween(t.pos - s, n.pos - s),
            a = t.node(0),
            c = r.cellsInRect(o).filter(u => u != n.pos - s);
          c.unshift(n.pos - s);
          const l = c.map(u => {
            const h = i.nodeAt(u);
            if (!h) throw new RangeError(`No cell with offset ${u} found`);
            const p = s + u + 1;
            return new evs(a.resolve(p), a.resolve(p + h.content.size));
          });
          super(l[0].$from, l[0].$to, l), this.$anchorCell = t, this.$headCell = n;
        }
        map(t, n) {
          const i = t.resolve(n.map(this.$anchorCell.pos)),
            r = t.resolve(n.map(this.$headCell.pos));
          if (RUs(i) && RUs(r) && MUs(i, r)) {
            const s = this.$anchorCell.node(-1) != i.node(-1);
            return s && this.isRowSelection() ? dVe.rowSelection(i, r) : s && this.isColSelection() ? dVe.colSelection(i, r) : new dVe(i, r);
          }
          return Vg.between(i, r);
        }
        content() {
          const t = this.$anchorCell.node(-1),
            n = vF.get(t),
            i = this.$anchorCell.start(-1),
            r = n.rectBetween(this.$anchorCell.pos - i, this.$headCell.pos - i),
            s = {},
            o = [];
          for (let c = r.top; c < r.bottom; c++) {
            const l = [];
            for (let u = c * n.width + r.left, h = r.left; h < r.right; h++, u++) {
              const p = n.map[u];
              if (s[p]) continue;
              s[p] = !0;
              const g = n.findCell(p);
              let f = t.nodeAt(p);
              if (!f) throw new RangeError(`No cell with offset ${p} found`);
              const v = r.left - g.left,
                b = g.right - r.right;
              if (v > 0 || b > 0) {
                let y = f.attrs;
                if (v > 0 && (y = ikt(y, 0, v)), b > 0 && (y = ikt(y, y.colspan - b, b)), g.left < r.left) {
                  if (f = f.type.createAndFill(y), !f) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(y)}`);
                } else f = f.type.create(y, f.content);
              }
              if (g.top < r.top || g.bottom > r.bottom) {
                const y = {
                  ...f.attrs,
                  rowspan: Math.min(g.bottom, r.bottom) - Math.max(g.top, r.top)
                };
                g.top < r.top ? f = f.type.createAndFill(y) : f = f.type.create(y, f.content);
              }
              l.push(f);
            }
            o.push(t.child(c).copy(jd.from(l)));
          }
          const a = this.isColSelection() && this.isRowSelection() ? t : o;
          return new gm(jd.from(a), 1, 1);
        }
        replace(t, n = gm.empty) {
          const i = t.steps.length,
            r = this.ranges;
          for (let o = 0; o < r.length; o++) {
            const {
                $from: a,
                $to: c
              } = r[o],
              l = t.mapping.slice(i);
            t.replace(l.map(a.pos), l.map(c.pos), o ? gm.empty : n);
          }
          const s = lb.findFrom(t.doc.resolve(t.mapping.slice(i).map(this.to)), -1);
          s && t.setSelection(s);
        }
        replaceWith(t, n) {
          this.replace(t, new gm(jd.from(n), 0, 0));
        }
        forEachCell(t) {
          const n = this.$anchorCell.node(-1),
            i = vF.get(n),
            r = this.$anchorCell.start(-1),
            s = i.cellsInRect(i.rectBetween(this.$anchorCell.pos - r, this.$headCell.pos - r));
          for (let o = 0; o < s.length; o++) t(n.nodeAt(s[o]), r + s[o]);
        }
        isColSelection() {
          const t = this.$anchorCell.index(-1),
            n = this.$headCell.index(-1);
          if (Math.min(t, n) > 0) return !1;
          const i = t + this.$anchorCell.nodeAfter.attrs.rowspan,
            r = n + this.$headCell.nodeAfter.attrs.rowspan;
          return Math.max(i, r) == this.$headCell.node(-1).childCount;
        }
        static colSelection(t, n = t) {
          const i = t.node(-1),
            r = vF.get(i),
            s = t.start(-1),
            o = r.findCell(t.pos - s),
            a = r.findCell(n.pos - s),
            c = t.node(0);
          return o.top <= a.top ? (o.top > 0 && (t = c.resolve(s + r.map[o.left])), a.bottom < r.height && (n = c.resolve(s + r.map[r.width * (r.height - 1) + a.right - 1]))) : (a.top > 0 && (n = c.resolve(s + r.map[a.left])), o.bottom < r.height && (t = c.resolve(s + r.map[r.width * (r.height - 1) + o.right - 1]))), new dVe(t, n);
        }
        isRowSelection() {
          const t = this.$anchorCell.node(-1),
            n = vF.get(t),
            i = this.$anchorCell.start(-1),
            r = n.colCount(this.$anchorCell.pos - i),
            s = n.colCount(this.$headCell.pos - i);
          if (Math.min(r, s) > 0) return !1;
          const o = r + this.$anchorCell.nodeAfter.attrs.colspan,
            a = s + this.$headCell.nodeAfter.attrs.colspan;
          return Math.max(o, a) == n.width;
        }
        eq(t) {
          return t instanceof dVe && t.$anchorCell.pos == this.$anchorCell.pos && t.$headCell.pos == this.$headCell.pos;
        }
        static rowSelection(t, n = t) {
          const i = t.node(-1),
            r = vF.get(i),
            s = t.start(-1),
            o = r.findCell(t.pos - s),
            a = r.findCell(n.pos - s),
            c = t.node(0);
          return o.left <= a.left ? (o.left > 0 && (t = c.resolve(s + r.map[o.top * r.width])), a.right < r.width && (n = c.resolve(s + r.map[r.width * (a.top + 1) - 1]))) : (a.left > 0 && (n = c.resolve(s + r.map[a.top * r.width])), o.right < r.width && (t = c.resolve(s + r.map[r.width * (o.top + 1) - 1]))), new dVe(t, n);
        }
        toJSON() {
          return {
            type: "cell",
            anchor: this.$anchorCell.pos,
            head: this.$headCell.pos
          };
        }
        static fromJSON(t, n) {
          return new dVe(t.resolve(n.anchor), t.resolve(n.head));
        }
        static create(t, n, i = n) {
          return new dVe(t.resolve(n), t.resolve(i));
        }
        getBookmark() {
          return new YCu(this.$anchorCell.pos, this.$headCell.pos);
        }
      }, $D.prototype.visible = !1, lb.jsonID("cell", $D), YCu = class TXm {
        constructor(t, n) {
          this.anchor = t, this.head = n;
        }
        map(t) {
          return new TXm(t.map(this.anchor), t.map(this.head));
        }
        resolve(t) {
          const n = t.resolve(this.anchor),
            i = t.resolve(this.head);
          return n.parent.type.spec.tableRole == "row" && i.parent.type.spec.tableRole == "row" && n.index() < n.parent.childCount && i.index() < i.parent.childCount && MUs(n, i) ? new $D(n, i) : lb.near(i, 1);
        }
      }, XCu = new Xy("fix-tables"), kRv = _Mn("row", {
        useDeprecatedLogic: !0
      }), wRv = _Mn("column", {
        useDeprecatedLogic: !0
      }), ZCu = _Mn("cell", {
        useDeprecatedLogic: !0
      }), QCu = Lxi({
        ArrowLeft: _4i("horiz", -1),
        ArrowRight: _4i("horiz", 1),
        ArrowUp: _4i("vert", -1),
        ArrowDown: _4i("vert", 1),
        "Shift-ArrowLeft": b4i("horiz", -1),
        "Shift-ArrowRight": b4i("horiz", 1),
        "Shift-ArrowUp": b4i("vert", -1),
        "Shift-ArrowDown": b4i("vert", 1),
        Backspace: f4i,
        "Mod-Backspace": f4i,
        Delete: f4i,
        "Mod-Delete": f4i
      }), JCu = class {
        constructor(e, t) {
          this.node = e, this.defaultCellMinWidth = t, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${t}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), LUs(e, this.colgroup, this.table, t), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
        }
        update(e) {
          return e.type != this.node.type ? !1 : (this.node = e, LUs(e, this.colgroup, this.table, this.defaultCellMinWidth), !0);
        }
        ignoreMutation(e) {
          return e.type == "attributes" && (e.target == this.table || this.colgroup.contains(e.target));
        }
      }, ooe = new Xy("tableColumnResizing"), e0u = class wPr {
        constructor(t, n) {
          this.activeHandle = t, this.dragging = n;
        }
        apply(t) {
          const n = this,
            i = t.getMeta(ooe);
          if (i && i.setHandle != null) return new wPr(i.setHandle, !1);
          if (i && i.setDragging !== void 0) return new wPr(n.activeHandle, i.setDragging);
          if (n.activeHandle > -1 && t.docChanged) {
            let r = t.mapping.map(n.activeHandle, -1);
            return RUs(t.doc.resolve(r)) || (r = -1), new wPr(r, n.dragging);
          }
          return n;
        }
      };
    }
  }),
  FUs = W({
    "index.js"() {
      I(), y4i();
    }
  });
function CRv(e, t) {
  const n = Math.min(e.top, t.top),
    i = Math.max(e.bottom, t.bottom),
    r = Math.min(e.left, t.left),
    o = Math.max(e.right, t.right) - r,
    a = i - n,
    c = r,
    l = n;
  return new DOMRect(c, l, o, a);
}
var t0u,
  BUs,
  TRv,
  ERv = W({
    "index.js"() {
      I(), D_(), MZe(), v1(), FUs(), fk(), y4i(), t0u = class {
        constructor({
          editor: e,
          element: t,
          view: n,
          updateDelay: i = 250,
          resizeDelay: r = 60,
          shouldShow: s,
          appendTo: o,
          getReferencedVirtualElement: a,
          options: c
        }) {
          this.preventHide = !1, this.isVisible = !1, this.scrollTarget = window, this.floatingUIOptions = {
            strategy: "absolute",
            placement: "top",
            offset: 8,
            flip: {},
            shift: {},
            arrow: !1,
            size: !1,
            autoPlacement: !1,
            hide: !1,
            inline: !1,
            onShow: void 0,
            onHide: void 0,
            onUpdate: void 0,
            onDestroy: void 0
          }, this.shouldShow = ({
            view: u,
            state: h,
            from: p,
            to: g
          }) => {
            const {
                doc: f,
                selection: v
              } = h,
              {
                empty: b
              } = v,
              y = !f.textBetween(p, g).length && cbs(h.selection),
              w = this.element.contains(document.activeElement);
            return !(!(u.hasFocus() || w) || b || y || !this.editor.isEditable);
          }, this.mousedownHandler = () => {
            this.preventHide = !0;
          }, this.dragstartHandler = () => {
            this.hide();
          }, this.resizeHandler = () => {
            this.resizeDebounceTimer && clearTimeout(this.resizeDebounceTimer), this.resizeDebounceTimer = window.setTimeout(() => {
              this.updatePosition();
            }, this.resizeDelay);
          }, this.focusHandler = () => {
            setTimeout(() => this.update(this.editor.view));
          }, this.blurHandler = ({
            event: u
          }) => {
            var h;
            if (this.editor.isDestroyed) {
              this.destroy();
              return;
            }
            if (this.preventHide) {
              this.preventHide = !1;
              return;
            }
            u?.relatedTarget && (h = this.element.parentNode) != null && h.contains(u.relatedTarget) || u?.relatedTarget !== this.editor.view.dom && this.hide();
          }, this.handleDebouncedUpdate = (u, h) => {
            const p = !h?.selection.eq(u.state.selection),
              g = !h?.doc.eq(u.state.doc);
            !p && !g || (this.updateDebounceTimer && clearTimeout(this.updateDebounceTimer), this.updateDebounceTimer = window.setTimeout(() => {
              this.updateHandler(u, p, g, h);
            }, this.updateDelay));
          }, this.updateHandler = (u, h, p, g) => {
            const {
              composing: f
            } = u;
            if (f || !h && !p) return;
            if (!this.getShouldShow(g)) {
              this.hide();
              return;
            }
            this.updatePosition(), this.show();
          }, this.transactionHandler = ({
            transaction: u
          }) => {
            u.getMeta("bubbleMenu") === "updatePosition" && this.updatePosition();
          };
          var l;
          this.editor = e, this.element = t, this.view = n, this.updateDelay = i, this.resizeDelay = r, this.appendTo = o, this.scrollTarget = (l = c?.scrollTarget) != null ? l : window, this.getReferencedVirtualElement = a, this.floatingUIOptions = {
            ...this.floatingUIOptions,
            ...c
          }, this.element.tabIndex = 0, s && (this.shouldShow = s), this.element.addEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.view.dom.addEventListener("dragstart", this.dragstartHandler), this.editor.on("focus", this.focusHandler), this.editor.on("blur", this.blurHandler), this.editor.on("transaction", this.transactionHandler), window.addEventListener("resize", this.resizeHandler), this.scrollTarget.addEventListener("scroll", this.resizeHandler), this.update(n, n.state), this.getShouldShow() && (this.show(), this.updatePosition());
        }
        get middlewares() {
          const e = [];
          return this.floatingUIOptions.flip && e.push(JAi(typeof this.floatingUIOptions.flip != "boolean" ? this.floatingUIOptions.flip : void 0)), this.floatingUIOptions.shift && e.push(QAi(typeof this.floatingUIOptions.shift != "boolean" ? this.floatingUIOptions.shift : void 0)), this.floatingUIOptions.offset && e.push(ZAi(typeof this.floatingUIOptions.offset != "boolean" ? this.floatingUIOptions.offset : void 0)), this.floatingUIOptions.arrow && e.push(rSs(this.floatingUIOptions.arrow)), this.floatingUIOptions.size && e.push(eRi(typeof this.floatingUIOptions.size != "boolean" ? this.floatingUIOptions.size : void 0)), this.floatingUIOptions.autoPlacement && e.push(nSs(typeof this.floatingUIOptions.autoPlacement != "boolean" ? this.floatingUIOptions.autoPlacement : void 0)), this.floatingUIOptions.hide && e.push(iSs(typeof this.floatingUIOptions.hide != "boolean" ? this.floatingUIOptions.hide : void 0)), this.floatingUIOptions.inline && e.push(sSs(typeof this.floatingUIOptions.inline != "boolean" ? this.floatingUIOptions.inline : void 0)), e;
        }
        get virtualElement() {
          var e;
          const {
              selection: t
            } = this.editor.state,
            n = (e = this.getReferencedVirtualElement) == null ? void 0 : e.call(this);
          if (n) return n;
          const i = u_t(this.view, t.from, t.to);
          let r = {
            getBoundingClientRect: () => i,
            getClientRects: () => [i]
          };
          if (t instanceof M_) {
            let s = this.view.nodeDOM(t.from);
            const o = s.dataset.nodeViewWrapper ? s : s.querySelector("[data-node-view-wrapper]");
            o && (s = o), s && (r = {
              getBoundingClientRect: () => s.getBoundingClientRect(),
              getClientRects: () => [s.getBoundingClientRect()]
            });
          }
          if (t instanceof $D) {
            const {
                $anchorCell: s,
                $headCell: o
              } = t,
              a = s ? s.pos : o.pos,
              c = o ? o.pos : s.pos,
              l = this.view.nodeDOM(a),
              u = this.view.nodeDOM(c);
            if (!l || !u) return;
            const h = l === u ? l.getBoundingClientRect() : CRv(l.getBoundingClientRect(), u.getBoundingClientRect());
            r = {
              getBoundingClientRect: () => h,
              getClientRects: () => [h]
            };
          }
          return r;
        }
        updatePosition() {
          const e = this.virtualElement;
          e && tRi(e, this.element, {
            placement: this.floatingUIOptions.placement,
            strategy: this.floatingUIOptions.strategy,
            middleware: this.middlewares
          }).then(({
            x: t,
            y: n,
            strategy: i
          }) => {
            this.element.style.width = "max-content", this.element.style.position = i, this.element.style.left = `${t}px`, this.element.style.top = `${n}px`, this.isVisible && this.floatingUIOptions.onUpdate && this.floatingUIOptions.onUpdate();
          });
        }
        update(e, t) {
          const {
              state: n
            } = e,
            i = n.selection.from !== n.selection.to;
          if (this.updateDelay > 0 && i) {
            this.handleDebouncedUpdate(e, t);
            return;
          }
          const r = !t?.selection.eq(e.state.selection),
            s = !t?.doc.eq(e.state.doc);
          this.updateHandler(e, r, s, t);
        }
        getShouldShow(e) {
          var t;
          const {
              state: n
            } = this.view,
            {
              selection: i
            } = n,
            {
              ranges: r
            } = i,
            s = Math.min(...r.map(c => c.$from.pos)),
            o = Math.max(...r.map(c => c.$to.pos));
          return ((t = this.shouldShow) == null ? void 0 : t.call(this, {
            editor: this.editor,
            element: this.element,
            view: this.view,
            state: n,
            oldState: e,
            from: s,
            to: o
          })) || !1;
        }
        show() {
          var e;
          if (this.isVisible) return;
          this.element.style.visibility = "visible", this.element.style.opacity = "1";
          const t = typeof this.appendTo == "function" ? this.appendTo() : this.appendTo;
          (e = t ?? this.view.dom.parentElement) == null || e.appendChild(this.element), this.floatingUIOptions.onShow && this.floatingUIOptions.onShow(), this.isVisible = !0;
        }
        hide() {
          this.isVisible && (this.element.style.visibility = "hidden", this.element.style.opacity = "0", this.element.remove(), this.floatingUIOptions.onHide && this.floatingUIOptions.onHide(), this.isVisible = !1);
        }
        destroy() {
          this.hide(), this.element.removeEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.view.dom.removeEventListener("dragstart", this.dragstartHandler), window.removeEventListener("resize", this.resizeHandler), this.scrollTarget.removeEventListener("scroll", this.resizeHandler), this.editor.off("focus", this.focusHandler), this.editor.off("blur", this.blurHandler), this.editor.off("transaction", this.transactionHandler), this.floatingUIOptions.onDestroy && this.floatingUIOptions.onDestroy();
        }
      }, BUs = e => new Db({
        key: typeof e.pluginKey == "string" ? new Xy(e.pluginKey) : e.pluginKey,
        view: t => new t0u({
          view: t,
          ...e
        })
      }), TRv = SS.create({
        name: "bubbleMenu",
        addOptions() {
          return {
            element: null,
            pluginKey: "bubbleMenu",
            updateDelay: void 0,
            appendTo: void 0,
            shouldShow: null
          };
        },
        addProseMirrorPlugins() {
          return this.options.element ? [BUs({
            pluginKey: this.options.pluginKey,
            editor: this.editor,
            element: this.options.element,
            updateDelay: this.options.updateDelay,
            options: this.options.options,
            appendTo: this.options.appendTo,
            getReferencedVirtualElement: this.options.getReferencedVirtualElement,
            shouldShow: this.options.shouldShow
          })] : [];
        }
      });
    }
  }),
  n0u,
  UUs,
  IRv,
  xRv = W({
    "index.js"() {
      I(), D_(), MZe(), v1(), fk(), n0u = class {
        constructor({
          editor: e,
          element: t,
          view: n,
          options: i,
          appendTo: r,
          shouldShow: s
        }) {
          this.preventHide = !1, this.isVisible = !1, this.shouldShow = ({
            view: o,
            state: a
          }) => {
            const {
                selection: c
              } = a,
              {
                $anchor: l,
                empty: u
              } = c,
              h = l.depth === 1,
              p = l.parent.isTextblock && !l.parent.type.spec.code && !l.parent.textContent && l.parent.childCount === 0 && !this.getTextContent(l.parent);
            return !(!o.hasFocus() || !u || !h || !p || !this.editor.isEditable);
          }, this.floatingUIOptions = {
            strategy: "absolute",
            placement: "right",
            offset: 8,
            flip: {},
            shift: {},
            arrow: !1,
            size: !1,
            autoPlacement: !1,
            hide: !1,
            inline: !1
          }, this.updateHandler = (o, a, c, l) => {
            const {
              composing: u
            } = o;
            if (u || !a && !c) return;
            if (!this.getShouldShow(l)) {
              this.hide();
              return;
            }
            this.updatePosition(), this.show();
          }, this.mousedownHandler = () => {
            this.preventHide = !0;
          }, this.focusHandler = () => {
            setTimeout(() => this.update(this.editor.view));
          }, this.blurHandler = ({
            event: o
          }) => {
            var a;
            if (this.preventHide) {
              this.preventHide = !1;
              return;
            }
            o?.relatedTarget && (a = this.element.parentNode) != null && a.contains(o.relatedTarget) || o?.relatedTarget !== this.editor.view.dom && this.hide();
          }, this.editor = e, this.element = t, this.view = n, this.appendTo = r, this.floatingUIOptions = {
            ...this.floatingUIOptions,
            ...i
          }, this.element.tabIndex = 0, s && (this.shouldShow = s), this.element.addEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.editor.on("focus", this.focusHandler), this.editor.on("blur", this.blurHandler), this.update(n, n.state), this.getShouldShow() && (this.show(), this.updatePosition());
        }
        getTextContent(e) {
          return uvl(e, {
            textSerializers: pbs(this.editor.schema)
          });
        }
        get middlewares() {
          const e = [];
          return this.floatingUIOptions.flip && e.push(JAi(typeof this.floatingUIOptions.flip != "boolean" ? this.floatingUIOptions.flip : void 0)), this.floatingUIOptions.shift && e.push(QAi(typeof this.floatingUIOptions.shift != "boolean" ? this.floatingUIOptions.shift : void 0)), this.floatingUIOptions.offset && e.push(ZAi(typeof this.floatingUIOptions.offset != "boolean" ? this.floatingUIOptions.offset : void 0)), this.floatingUIOptions.arrow && e.push(rSs(this.floatingUIOptions.arrow)), this.floatingUIOptions.size && e.push(eRi(typeof this.floatingUIOptions.size != "boolean" ? this.floatingUIOptions.size : void 0)), this.floatingUIOptions.autoPlacement && e.push(nSs(typeof this.floatingUIOptions.autoPlacement != "boolean" ? this.floatingUIOptions.autoPlacement : void 0)), this.floatingUIOptions.hide && e.push(iSs(typeof this.floatingUIOptions.hide != "boolean" ? this.floatingUIOptions.hide : void 0)), this.floatingUIOptions.inline && e.push(sSs(typeof this.floatingUIOptions.inline != "boolean" ? this.floatingUIOptions.inline : void 0)), e;
        }
        getShouldShow(e) {
          var t;
          const {
              state: n
            } = this.view,
            {
              selection: i
            } = n,
            {
              ranges: r
            } = i,
            s = Math.min(...r.map(c => c.$from.pos)),
            o = Math.max(...r.map(c => c.$to.pos));
          return (t = this.shouldShow) == null ? void 0 : t.call(this, {
            editor: this.editor,
            view: this.view,
            state: n,
            oldState: e,
            from: s,
            to: o
          });
        }
        updatePosition() {
          const {
              selection: e
            } = this.editor.state,
            t = u_t(this.view, e.from, e.to);
          tRi({
            getBoundingClientRect: () => t,
            getClientRects: () => [t]
          }, this.element, {
            placement: this.floatingUIOptions.placement,
            strategy: this.floatingUIOptions.strategy,
            middleware: this.middlewares
          }).then(({
            x: i,
            y: r,
            strategy: s
          }) => {
            this.element.style.width = "max-content", this.element.style.position = s, this.element.style.left = `${i}px`, this.element.style.top = `${r}px`, this.isVisible && this.floatingUIOptions.onUpdate && this.floatingUIOptions.onUpdate();
          });
        }
        update(e, t) {
          const n = !t?.selection.eq(e.state.selection),
            i = !t?.doc.eq(e.state.doc);
          this.updateHandler(e, n, i, t);
        }
        show() {
          var e;
          if (this.isVisible) return;
          this.element.style.visibility = "visible", this.element.style.opacity = "1";
          const t = typeof this.appendTo == "function" ? this.appendTo() : this.appendTo;
          (e = t ?? this.view.dom.parentElement) == null || e.appendChild(this.element), this.floatingUIOptions.onShow && this.floatingUIOptions.onShow(), this.isVisible = !0;
        }
        hide() {
          this.isVisible && (this.element.style.visibility = "hidden", this.element.style.opacity = "0", this.element.remove(), this.floatingUIOptions.onHide && this.floatingUIOptions.onHide(), this.isVisible = !1);
        }
        destroy() {
          this.hide(), this.element.removeEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.editor.off("focus", this.focusHandler), this.editor.off("blur", this.blurHandler), this.floatingUIOptions.onDestroy && this.floatingUIOptions.onDestroy();
        }
      }, UUs = e => new Db({
        key: typeof e.pluginKey == "string" ? new Xy(e.pluginKey) : e.pluginKey,
        view: t => new n0u({
          view: t,
          ...e
        })
      }), IRv = SS.create({
        name: "floatingMenu",
        addOptions() {
          return {
            element: null,
            options: {},
            pluginKey: "floatingMenu",
            appendTo: void 0,
            shouldShow: null
          };
        },
        addProseMirrorPlugins() {
          return this.options.element ? [UUs({
            pluginKey: this.options.pluginKey,
            editor: this.editor,
            element: this.options.element,
            options: this.options.options,
            appendTo: this.options.appendTo,
            shouldShow: this.options.shouldShow
          })] : [];
        }
      });
    }
  });
import i0u, { useRef as $Us, useEffect as r0u } from "./react-runtime/react/esm-index-production.js";
import { createPortal as s0u } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as o0u } from "./react-runtime/react/esm-jsx-runtime-production.js";
var bMn,
  ARv,
  a0u = W({
    "index.js"() {
      I(), ERv(), D0e(), xRv(), bMn = i0u.forwardRef(({
        pluginKey: e = "bubbleMenu",
        editor: t,
        updateDelay: n,
        resizeDelay: i,
        appendTo: r,
        shouldShow: s = null,
        getReferencedVirtualElement: o,
        options: a,
        children: c,
        ...l
      }, u) => {
        const h = $Us(document.createElement("div"));
        typeof u == "function" ? u(h.current) : u && (u.current = h.current);
        const {
            editor: p
          } = zbs(),
          g = t || p,
          f = {
            updateDelay: n,
            resizeDelay: i,
            appendTo: r,
            pluginKey: e,
            shouldShow: s,
            getReferencedVirtualElement: o,
            options: a
          },
          v = $Us(f);
        return v.current = f, r0u(() => {
          if (g?.isDestroyed) return;
          if (!g) {
            console.warn("BubbleMenu component is not rendered inside of an editor component or does not have editor prop.");
            return;
          }
          const b = h.current;
          b.style.visibility = "hidden", b.style.position = "absolute";
          const y = BUs({
            ...v.current,
            editor: g,
            element: b
          });
          g.registerPlugin(y);
          const w = v.current.pluginKey;
          return () => {
            g.unregisterPlugin(w), window.requestAnimationFrame(() => {
              b.parentNode && b.parentNode.removeChild(b);
            });
          };
        }, [g]), s0u(o0u("div", {
          ...l,
          children: c
        }), h.current);
      }), ARv = i0u.forwardRef(({
        pluginKey: e = "floatingMenu",
        editor: t,
        appendTo: n,
        shouldShow: i = null,
        options: r,
        children: s,
        ...o
      }, a) => {
        const c = $Us(document.createElement("div"));
        typeof a == "function" ? a(c.current) : a && (a.current = c.current);
        const {
          editor: l
        } = zbs();
        return r0u(() => {
          const u = c.current;
          if (u.style.visibility = "hidden", u.style.position = "absolute", t?.isDestroyed || l?.isDestroyed) return;
          const h = t || l;
          if (!h) {
            console.warn("FloatingMenu component is not rendered inside of an editor component or does not have editor prop.");
            return;
          }
          const p = UUs({
            editor: h,
            element: u,
            pluginKey: e,
            appendTo: n,
            shouldShow: i,
            options: r
          });
          return h.registerPlugin(p), () => {
            h.unregisterPlugin(e), window.requestAnimationFrame(() => {
              u.parentNode && u.parentNode.removeChild(u);
            });
          };
        }, [t, l, n, e, i, r]), s0u(o0u("div", {
          ...o,
          children: s
        }), c.current);
      });
    }
  }),
  c0u = {};
rc(c0u, {
  PromptInputLinkMenus: () => ORv
});
import { jsx as l0u, jsxs as RRv, Fragment as MRv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as u0u } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DRv } from "./react-runtime/react/esm-index-production.js";
function d0u({
  rect: e,
  clip: t
}) {
  return e.bottom <= t.top || e.top >= t.bottom || e.right <= t.left || e.left >= t.right;
}
function PRv(e, t) {
  const {
    body: n,
    defaultView: i,
    documentElement: r
  } = t.ownerDocument;
  return i && d0u({
    rect: e,
    clip: {
      top: 0,
      right: i.innerWidth,
      bottom: i.innerHeight,
      left: 0
    }
  }) ? !0 : dDe(t).some(s => "getBoundingClientRect" in s && s !== n && s !== r && d0u({
    rect: e,
    clip: s.getBoundingClientRect()
  }));
}
function LRv({
  rect: e,
  editorElement: t,
  layerHost: n
}) {
  const i = (e.top + e.bottom) / 2;
  return [e.left + 1, (e.left + e.right) / 2, e.right - 1].every(r => {
    const s = t.ownerDocument.elementFromPoint(r, i);
    return s !== null && !t.contains(s) && !n.contains(s);
  });
}
function NRv(e, t, n, i) {
  const r = u0u(6);
  let s, o;
  r[0] !== e || r[1] !== i || r[2] !== t || r[3] !== n ? (s = () => {
    if (!n) return;
    const a = e.view.dom,
      c = L0n(a, t, () => {
        if (e.isDestroyed) return;
        const l = i?.()?.getBoundingClientRect(),
          u = l !== void 0 && (PRv(l, a) || LRv({
            rect: l,
            editorElement: a,
            layerHost: t
          }));
        t.hidden !== u && (t.hidden = u), u || e.view.dispatch(e.state.tr.setMeta("bubbleMenu", "updatePosition").setMeta("addToHistory", !1));
      });
    return () => {
      c(), t.hidden = !1;
    };
  }, o = [e, i, t, n], r[0] = e, r[1] = i, r[2] = t, r[3] = n, r[4] = s, r[5] = o) : (s = r[4], o = r[5]), DRv(s, o);
}
function ORv(e) {
  const t = u0u(17),
    {
      editor: n,
      appendTo: i,
      open: r,
      shouldShowAbove: s,
      shouldShowBelow: o,
      aboveOptions: a,
      belowOptions: c,
      getReferencedVirtualElement: l,
      children: u
    } = e;
  NRv(n, i, r, l);
  let h;
  t[0] !== a || t[1] !== i || t[2] !== u || t[3] !== n || t[4] !== l || t[5] !== s ? (h = l0u(bMn, {
    pluginKey: "promptInputLinkMenuAbove",
    editor: n,
    shouldShow: s,
    updateDelay: 0,
    getReferencedVirtualElement: l,
    appendTo: i,
    options: a,
    children: u
  }), t[0] = a, t[1] = i, t[2] = u, t[3] = n, t[4] = l, t[5] = s, t[6] = h) : h = t[6];
  let p;
  t[7] !== i || t[8] !== c || t[9] !== u || t[10] !== n || t[11] !== l || t[12] !== o ? (p = l0u(bMn, {
    pluginKey: "promptInputLinkMenuBelow",
    editor: n,
    shouldShow: o,
    updateDelay: 0,
    getReferencedVirtualElement: l,
    appendTo: i,
    options: c,
    children: u
  }), t[7] = i, t[8] = c, t[9] = u, t[10] = n, t[11] = l, t[12] = o, t[13] = p) : p = t[13];
  let g;
  return t[14] !== h || t[15] !== p ? (g = RRv(MRv, {
    children: [h, p]
  }), t[14] = h, t[15] = p, t[16] = g) : g = t[16], g;
}
var FRv = W({
  "PromptInputLinkMenus.js"() {
    "use strict";

    I(), a0u(), Uw(), MZe();
  }
});