var g6a,
  v6a,
  AB,
  Fst,
  CO,
  TOp,
  EOp,
  JqS,
  ezS,
  IOp,
  xOp,
  AOp,
  q_e,
  ROp,
  wzr = L({
    "index.js"() {
      if (E(), R0(), ORe(), pne(), _3r(), hit(), typeof WeakMap < "u") {
        let t = new WeakMap();
        g6a = e => t.get(e), v6a = (e, n) => (t.set(e, n), n);
      } else {
        const t = [];
        let n = 0;
        g6a = i => {
          for (let r = 0; r < t.length; r += 2) if (t[r] == i) return t[r + 1];
        }, v6a = (i, r) => (n == 10 && (n = 0), t[n++] = i, t[n++] = r);
      }
      AB = class {
        constructor(t, e, n, i) {
          this.width = t, this.height = e, this.map = n, this.problems = i;
        }
        findCell(t) {
          for (let e = 0; e < this.map.length; e++) {
            const n = this.map[e];
            if (n != t) continue;
            const i = e % this.width,
              r = e / this.width | 0;
            let s = i + 1,
              o = r + 1;
            for (let a = 1; s < this.width && this.map[e + a] == n; a++) s++;
            for (let a = 1; o < this.height && this.map[e + this.width * a] == n; a++) o++;
            return {
              left: i,
              top: r,
              right: s,
              bottom: o
            };
          }
          throw new RangeError(`No cell with offset ${t} found`);
        }
        colCount(t) {
          for (let e = 0; e < this.map.length; e++) if (this.map[e] == t) return e % this.width;
          throw new RangeError(`No cell with offset ${t} found`);
        }
        nextCell(t, e, n) {
          const {
            left: i,
            right: r,
            top: s,
            bottom: o
          } = this.findCell(t);
          return e == "horiz" ? (n < 0 ? i == 0 : r == this.width) ? null : this.map[s * this.width + (n < 0 ? i - 1 : r)] : (n < 0 ? s == 0 : o == this.height) ? null : this.map[i + this.width * (n < 0 ? s - 1 : o)];
        }
        rectBetween(t, e) {
          const {
              left: n,
              right: i,
              top: r,
              bottom: s
            } = this.findCell(t),
            {
              left: o,
              right: a,
              top: l,
              bottom: c
            } = this.findCell(e);
          return {
            left: Math.min(n, o),
            top: Math.min(r, l),
            right: Math.max(i, a),
            bottom: Math.max(s, c)
          };
        }
        cellsInRect(t) {
          const e = [],
            n = {};
          for (let i = t.top; i < t.bottom; i++) for (let r = t.left; r < t.right; r++) {
            const s = i * this.width + r,
              o = this.map[s];
            n[o] || (n[o] = !0, !(r == t.left && r && this.map[s - 1] == o || i == t.top && i && this.map[s - this.width] == o) && e.push(o));
          }
          return e;
        }
        positionAt(t, e, n) {
          for (let i = 0, r = 0;; i++) {
            const s = r + n.child(i).nodeSize;
            if (i == t) {
              let o = e + t * this.width;
              const a = (t + 1) * this.width;
              for (; o < a && this.map[o] < r;) o++;
              return o == a ? s - 1 : this.map[o];
            }
            r = s;
          }
        }
        static get(t) {
          return g6a(t) || v6a(t, lqS(t));
        }
      }, Fst = new lk("selectingCells"), CO = class wft extends kS {
        constructor(e, n = e) {
          const i = e.node(-1),
            r = AB.get(i),
            s = e.start(-1),
            o = r.rectBetween(e.pos - s, n.pos - s),
            a = e.node(0),
            l = r.cellsInRect(o).filter(u => u != n.pos - s);
          l.unshift(n.pos - s);
          const c = l.map(u => {
            const d = i.nodeAt(u);
            if (!d) throw new RangeError(`No cell with offset ${u} found`);
            const h = s + u + 1;
            return new dra(a.resolve(h), a.resolve(h + d.content.size));
          });
          super(c[0].$from, c[0].$to, c), this.$anchorCell = e, this.$headCell = n;
        }
        map(e, n) {
          const i = e.resolve(n.map(this.$anchorCell.pos)),
            r = e.resolve(n.map(this.$headCell.pos));
          if (d6a(i) && d6a(r) && h6a(i, r)) {
            const s = this.$anchorCell.node(-1) != i.node(-1);
            return s && this.isRowSelection() ? wft.rowSelection(i, r) : s && this.isColSelection() ? wft.colSelection(i, r) : new wft(i, r);
          }
          return r_.between(i, r);
        }
        content() {
          const e = this.$anchorCell.node(-1),
            n = AB.get(e),
            i = this.$anchorCell.start(-1),
            r = n.rectBetween(this.$anchorCell.pos - i, this.$headCell.pos - i),
            s = {},
            o = [];
          for (let l = r.top; l < r.bottom; l++) {
            const c = [];
            for (let u = l * n.width + r.left, d = r.left; d < r.right; d++, u++) {
              const h = n.map[u];
              if (s[h]) continue;
              s[h] = !0;
              const p = n.findCell(h);
              let f = e.nodeAt(h);
              if (!f) throw new RangeError(`No cell with offset ${h} found`);
              const g = r.left - p.left,
                _ = p.right - r.right;
              if (g > 0 || _ > 0) {
                let b = f.attrs;
                if (g > 0 && (b = hGt(b, 0, g)), _ > 0 && (b = hGt(b, b.colspan - _, _)), p.left < r.left) {
                  if (f = f.type.createAndFill(b), !f) throw new RangeError(`Could not create cell with attrs ${JSON.stringify(b)}`);
                } else f = f.type.create(b, f.content);
              }
              if (p.top < r.top || p.bottom > r.bottom) {
                const b = {
                  ...f.attrs,
                  rowspan: Math.min(p.bottom, r.bottom) - Math.max(p.top, r.top)
                };
                p.top < r.top ? f = f.type.createAndFill(b) : f = f.type.create(b, f.content);
              }
              c.push(f);
            }
            o.push(e.child(l).copy(xp.from(c)));
          }
          const a = this.isColSelection() && this.isRowSelection() ? e : o;
          return new Eg(xp.from(a), 1, 1);
        }
        replace(e, n = Eg.empty) {
          const i = e.steps.length,
            r = this.ranges;
          for (let o = 0; o < r.length; o++) {
            const {
                $from: a,
                $to: l
              } = r[o],
              c = e.mapping.slice(i);
            e.replace(c.map(a.pos), c.map(l.pos), o ? Eg.empty : n);
          }
          const s = kS.findFrom(e.doc.resolve(e.mapping.slice(i).map(this.to)), -1);
          s && e.setSelection(s);
        }
        replaceWith(e, n) {
          this.replace(e, new Eg(xp.from(n), 0, 0));
        }
        forEachCell(e) {
          const n = this.$anchorCell.node(-1),
            i = AB.get(n),
            r = this.$anchorCell.start(-1),
            s = i.cellsInRect(i.rectBetween(this.$anchorCell.pos - r, this.$headCell.pos - r));
          for (let o = 0; o < s.length; o++) e(n.nodeAt(s[o]), r + s[o]);
        }
        isColSelection() {
          const e = this.$anchorCell.index(-1),
            n = this.$headCell.index(-1);
          if (Math.min(e, n) > 0) return !1;
          const i = e + this.$anchorCell.nodeAfter.attrs.rowspan,
            r = n + this.$headCell.nodeAfter.attrs.rowspan;
          return Math.max(i, r) == this.$headCell.node(-1).childCount;
        }
        static colSelection(e, n = e) {
          const i = e.node(-1),
            r = AB.get(i),
            s = e.start(-1),
            o = r.findCell(e.pos - s),
            a = r.findCell(n.pos - s),
            l = e.node(0);
          return o.top <= a.top ? (o.top > 0 && (e = l.resolve(s + r.map[o.left])), a.bottom < r.height && (n = l.resolve(s + r.map[r.width * (r.height - 1) + a.right - 1]))) : (a.top > 0 && (n = l.resolve(s + r.map[a.left])), o.bottom < r.height && (e = l.resolve(s + r.map[r.width * (r.height - 1) + o.right - 1]))), new wft(e, n);
        }
        isRowSelection() {
          const e = this.$anchorCell.node(-1),
            n = AB.get(e),
            i = this.$anchorCell.start(-1),
            r = n.colCount(this.$anchorCell.pos - i),
            s = n.colCount(this.$headCell.pos - i);
          if (Math.min(r, s) > 0) return !1;
          const o = r + this.$anchorCell.nodeAfter.attrs.colspan,
            a = s + this.$headCell.nodeAfter.attrs.colspan;
          return Math.max(o, a) == n.width;
        }
        eq(e) {
          return e instanceof wft && e.$anchorCell.pos == this.$anchorCell.pos && e.$headCell.pos == this.$headCell.pos;
        }
        static rowSelection(e, n = e) {
          const i = e.node(-1),
            r = AB.get(i),
            s = e.start(-1),
            o = r.findCell(e.pos - s),
            a = r.findCell(n.pos - s),
            l = e.node(0);
          return o.left <= a.left ? (o.left > 0 && (e = l.resolve(s + r.map[o.top * r.width])), a.right < r.width && (n = l.resolve(s + r.map[r.width * (a.top + 1) - 1]))) : (a.left > 0 && (n = l.resolve(s + r.map[a.top * r.width])), o.right < r.width && (e = l.resolve(s + r.map[r.width * (o.top + 1) - 1]))), new wft(e, n);
        }
        toJSON() {
          return {
            type: "cell",
            anchor: this.$anchorCell.pos,
            head: this.$headCell.pos
          };
        }
        static fromJSON(e, n) {
          return new wft(e.resolve(n.anchor), e.resolve(n.head));
        }
        static create(e, n, i = n) {
          return new wft(e.resolve(n), e.resolve(i));
        }
        getBookmark() {
          return new TOp(this.$anchorCell.pos, this.$headCell.pos);
        }
      }, CO.prototype.visible = !1, kS.jsonID("cell", CO), TOp = class Xuy {
        constructor(e, n) {
          this.anchor = e, this.head = n;
        }
        map(e) {
          return new Xuy(e.map(this.anchor), e.map(this.head));
        }
        resolve(e) {
          const n = e.resolve(this.anchor),
            i = e.resolve(this.head);
          return n.parent.type.spec.tableRole == "row" && i.parent.type.spec.tableRole == "row" && n.index() < n.parent.childCount && i.index() < i.parent.childCount && h6a(n, i) ? new CO(n, i) : kS.near(i, 1);
        }
      }, EOp = new lk("fix-tables"), JqS = M1i("row", {
        useDeprecatedLogic: !0
      }), ezS = M1i("column", {
        useDeprecatedLogic: !0
      }), IOp = M1i("cell", {
        useDeprecatedLogic: !0
      }), xOp = v3r({
        ArrowLeft: Szr("horiz", -1),
        ArrowRight: Szr("horiz", 1),
        ArrowUp: Szr("vert", -1),
        ArrowDown: Szr("vert", 1),
        "Shift-ArrowLeft": kzr("horiz", -1),
        "Shift-ArrowRight": kzr("horiz", 1),
        "Shift-ArrowUp": kzr("vert", -1),
        "Shift-ArrowDown": kzr("vert", 1),
        Backspace: bzr,
        "Mod-Backspace": bzr,
        Delete: bzr,
        "Mod-Delete": bzr
      }), AOp = class {
        constructor(t, e) {
          this.node = t, this.defaultCellMinWidth = e, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), this.table.style.setProperty("--default-cell-min-width", `${e}px`), this.colgroup = this.table.appendChild(document.createElement("colgroup")), f6a(t, this.colgroup, this.table, e), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
        }
        update(t) {
          return t.type != this.node.type ? !1 : (this.node = t, f6a(t, this.colgroup, this.table, this.defaultCellMinWidth), !0);
        }
        ignoreMutation(t) {
          return t.type == "attributes" && (t.target == this.table || this.colgroup.contains(t.target));
        }
      }, q_e = new lk("tableColumnResizing"), ROp = class vso {
        constructor(e, n) {
          this.activeHandle = e, this.dragging = n;
        }
        apply(e) {
          const n = this,
            i = e.getMeta(q_e);
          if (i && i.setHandle != null) return new vso(i.setHandle, !1);
          if (i && i.setDragging !== void 0) return new vso(n.activeHandle, i.setDragging);
          if (n.activeHandle > -1 && e.docChanged) {
            let r = e.mapping.map(n.activeHandle, -1);
            return d6a(e.doc.resolve(r)) || (r = -1), new vso(r, n.dragging);
          }
          return n;
        }
      };
    }
  }),
  _6a = L({
    "index.js"() {
      E(), wzr();
    }
  });
function tzS(t, e) {
  const n = Math.min(t.top, e.top),
    i = Math.max(t.bottom, e.bottom),
    r = Math.min(t.left, e.left),
    o = Math.max(t.right, e.right) - r,
    a = i - n,
    l = r,
    c = n;
  return new DOMRect(l, c, o, a);
}
var POp,
  b6a,
  nzS,
  izS = L({
    "index.js"() {
      E(), Dy(), Oit(), wE(), _6a(), R0(), wzr(), POp = class {
        constructor({
          editor: t,
          element: e,
          view: n,
          updateDelay: i = 250,
          resizeDelay: r = 60,
          shouldShow: s,
          appendTo: o,
          getReferencedVirtualElement: a,
          options: l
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
            state: d,
            from: h,
            to: p
          }) => {
            const {
                doc: f,
                selection: g
              } = d,
              {
                empty: _
              } = g,
              b = !f.textBetween(h, p).length && _oa(d.selection),
              y = this.element.contains(document.activeElement);
            return !(!(u.hasFocus() || y) || _ || b || !this.editor.isEditable);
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
            var d;
            if (this.editor.isDestroyed) {
              this.destroy();
              return;
            }
            if (this.preventHide) {
              this.preventHide = !1;
              return;
            }
            u?.relatedTarget && (d = this.element.parentNode) != null && d.contains(u.relatedTarget) || u?.relatedTarget !== this.editor.view.dom && this.hide();
          }, this.handleDebouncedUpdate = (u, d) => {
            const h = !d?.selection.eq(u.state.selection),
              p = !d?.doc.eq(u.state.doc);
            !h && !p || (this.updateDebounceTimer && clearTimeout(this.updateDebounceTimer), this.updateDebounceTimer = window.setTimeout(() => {
              this.updateHandler(u, h, p, d);
            }, this.updateDelay));
          }, this.updateHandler = (u, d, h, p) => {
            const {
              composing: f
            } = u;
            if (f || !d && !h) return;
            if (!this.getShouldShow(p)) {
              this.hide();
              return;
            }
            this.updatePosition(), this.show();
          }, this.transactionHandler = ({
            transaction: u
          }) => {
            u.getMeta("bubbleMenu") === "updatePosition" && this.updatePosition();
          };
          var c;
          this.editor = t, this.element = e, this.view = n, this.updateDelay = i, this.resizeDelay = r, this.appendTo = o, this.scrollTarget = (c = l?.scrollTarget) != null ? c : window, this.getReferencedVirtualElement = a, this.floatingUIOptions = {
            ...this.floatingUIOptions,
            ...l
          }, this.element.tabIndex = 0, s && (this.shouldShow = s), this.element.addEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.view.dom.addEventListener("dragstart", this.dragstartHandler), this.editor.on("focus", this.focusHandler), this.editor.on("blur", this.blurHandler), this.editor.on("transaction", this.transactionHandler), window.addEventListener("resize", this.resizeHandler), this.scrollTarget.addEventListener("scroll", this.resizeHandler), this.update(n, n.state), this.getShouldShow() && (this.show(), this.updatePosition());
        }
        get middlewares() {
          const t = [];
          return this.floatingUIOptions.flip && t.push(FNr(typeof this.floatingUIOptions.flip != "boolean" ? this.floatingUIOptions.flip : void 0)), this.floatingUIOptions.shift && t.push(ONr(typeof this.floatingUIOptions.shift != "boolean" ? this.floatingUIOptions.shift : void 0)), this.floatingUIOptions.offset && t.push(LNr(typeof this.floatingUIOptions.offset != "boolean" ? this.floatingUIOptions.offset : void 0)), this.floatingUIOptions.arrow && t.push(gla(this.floatingUIOptions.arrow)), this.floatingUIOptions.size && t.push(BNr(typeof this.floatingUIOptions.size != "boolean" ? this.floatingUIOptions.size : void 0)), this.floatingUIOptions.autoPlacement && t.push(mla(typeof this.floatingUIOptions.autoPlacement != "boolean" ? this.floatingUIOptions.autoPlacement : void 0)), this.floatingUIOptions.hide && t.push(fla(typeof this.floatingUIOptions.hide != "boolean" ? this.floatingUIOptions.hide : void 0)), this.floatingUIOptions.inline && t.push(vla(typeof this.floatingUIOptions.inline != "boolean" ? this.floatingUIOptions.inline : void 0)), t;
        }
        get virtualElement() {
          var t;
          const {
              selection: e
            } = this.editor.state,
            n = (t = this.getReferencedVirtualElement) == null ? void 0 : t.call(this);
          if (n) return n;
          const i = xUt(this.view, e.from, e.to);
          let r = {
            getBoundingClientRect: () => i,
            getClientRects: () => [i]
          };
          if (e instanceof O1) {
            let s = this.view.nodeDOM(e.from);
            const o = s.dataset.nodeViewWrapper ? s : s.querySelector("[data-node-view-wrapper]");
            o && (s = o), s && (r = {
              getBoundingClientRect: () => s.getBoundingClientRect(),
              getClientRects: () => [s.getBoundingClientRect()]
            });
          }
          if (e instanceof CO) {
            const {
                $anchorCell: s,
                $headCell: o
              } = e,
              a = s ? s.pos : o.pos,
              l = o ? o.pos : s.pos,
              c = this.view.nodeDOM(a),
              u = this.view.nodeDOM(l);
            if (!c || !u) return;
            const d = c === u ? c.getBoundingClientRect() : tzS(c.getBoundingClientRect(), u.getBoundingClientRect());
            r = {
              getBoundingClientRect: () => d,
              getClientRects: () => [d]
            };
          }
          return r;
        }
        updatePosition() {
          const t = this.virtualElement;
          t && UNr(t, this.element, {
            placement: this.floatingUIOptions.placement,
            strategy: this.floatingUIOptions.strategy,
            middleware: this.middlewares
          }).then(({
            x: e,
            y: n,
            strategy: i
          }) => {
            this.element.style.width = "max-content", this.element.style.position = i, this.element.style.left = `${e}px`, this.element.style.top = `${n}px`, this.isVisible && this.floatingUIOptions.onUpdate && this.floatingUIOptions.onUpdate();
          });
        }
        update(t, e) {
          const {
              state: n
            } = t,
            i = n.selection.from !== n.selection.to;
          if (this.updateDelay > 0 && i) {
            this.handleDebouncedUpdate(t, e);
            return;
          }
          const r = !e?.selection.eq(t.state.selection),
            s = !e?.doc.eq(t.state.doc);
          this.updateHandler(t, r, s, e);
        }
        getShouldShow(t) {
          var e;
          const {
              state: n
            } = this.view,
            {
              selection: i
            } = n,
            {
              ranges: r
            } = i,
            s = Math.min(...r.map(l => l.$from.pos)),
            o = Math.max(...r.map(l => l.$to.pos));
          return ((e = this.shouldShow) == null ? void 0 : e.call(this, {
            editor: this.editor,
            element: this.element,
            view: this.view,
            state: n,
            oldState: t,
            from: s,
            to: o
          })) || !1;
        }
        show() {
          var t;
          if (this.isVisible) return;
          this.element.style.visibility = "visible", this.element.style.opacity = "1";
          const e = typeof this.appendTo == "function" ? this.appendTo() : this.appendTo;
          (t = e ?? this.view.dom.parentElement) == null || t.appendChild(this.element), this.floatingUIOptions.onShow && this.floatingUIOptions.onShow(), this.isVisible = !0;
        }
        hide() {
          this.isVisible && (this.element.style.visibility = "hidden", this.element.style.opacity = "0", this.element.remove(), this.floatingUIOptions.onHide && this.floatingUIOptions.onHide(), this.isVisible = !1);
        }
        destroy() {
          this.hide(), this.element.removeEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.view.dom.removeEventListener("dragstart", this.dragstartHandler), window.removeEventListener("resize", this.resizeHandler), this.scrollTarget.removeEventListener("scroll", this.resizeHandler), this.editor.off("focus", this.focusHandler), this.editor.off("blur", this.blurHandler), this.editor.off("transaction", this.transactionHandler), this.floatingUIOptions.onDestroy && this.floatingUIOptions.onDestroy();
        }
      }, b6a = t => new J1({
        key: typeof t.pluginKey == "string" ? new lk(t.pluginKey) : t.pluginKey,
        view: e => new POp({
          view: e,
          ...t
        })
      }), nzS = P0.create({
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
          return this.options.element ? [b6a({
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
  MOp,
  y6a,
  rzS,
  szS = L({
    "index.js"() {
      E(), Dy(), Oit(), wE(), R0(), MOp = class {
        constructor({
          editor: t,
          element: e,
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
                selection: l
              } = a,
              {
                $anchor: c,
                empty: u
              } = l,
              d = c.depth === 1,
              h = c.parent.isTextblock && !c.parent.type.spec.code && !c.parent.textContent && c.parent.childCount === 0 && !this.getTextContent(c.parent);
            return !(!o.hasFocus() || !u || !d || !h || !this.editor.isEditable);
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
          }, this.updateHandler = (o, a, l, c) => {
            const {
              composing: u
            } = o;
            if (u || !a && !l) return;
            if (!this.getShouldShow(c)) {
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
          }, this.editor = t, this.element = e, this.view = n, this.appendTo = r, this.floatingUIOptions = {
            ...this.floatingUIOptions,
            ...i
          }, this.element.tabIndex = 0, s && (this.shouldShow = s), this.element.addEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.editor.on("focus", this.focusHandler), this.editor.on("blur", this.blurHandler), this.update(n, n.state), this.getShouldShow() && (this.show(), this.updatePosition());
        }
        getTextContent(t) {
          return H1h(t, {
            textSerializers: woa(this.editor.schema)
          });
        }
        get middlewares() {
          const t = [];
          return this.floatingUIOptions.flip && t.push(FNr(typeof this.floatingUIOptions.flip != "boolean" ? this.floatingUIOptions.flip : void 0)), this.floatingUIOptions.shift && t.push(ONr(typeof this.floatingUIOptions.shift != "boolean" ? this.floatingUIOptions.shift : void 0)), this.floatingUIOptions.offset && t.push(LNr(typeof this.floatingUIOptions.offset != "boolean" ? this.floatingUIOptions.offset : void 0)), this.floatingUIOptions.arrow && t.push(gla(this.floatingUIOptions.arrow)), this.floatingUIOptions.size && t.push(BNr(typeof this.floatingUIOptions.size != "boolean" ? this.floatingUIOptions.size : void 0)), this.floatingUIOptions.autoPlacement && t.push(mla(typeof this.floatingUIOptions.autoPlacement != "boolean" ? this.floatingUIOptions.autoPlacement : void 0)), this.floatingUIOptions.hide && t.push(fla(typeof this.floatingUIOptions.hide != "boolean" ? this.floatingUIOptions.hide : void 0)), this.floatingUIOptions.inline && t.push(vla(typeof this.floatingUIOptions.inline != "boolean" ? this.floatingUIOptions.inline : void 0)), t;
        }
        getShouldShow(t) {
          var e;
          const {
              state: n
            } = this.view,
            {
              selection: i
            } = n,
            {
              ranges: r
            } = i,
            s = Math.min(...r.map(l => l.$from.pos)),
            o = Math.max(...r.map(l => l.$to.pos));
          return (e = this.shouldShow) == null ? void 0 : e.call(this, {
            editor: this.editor,
            view: this.view,
            state: n,
            oldState: t,
            from: s,
            to: o
          });
        }
        updatePosition() {
          const {
              selection: t
            } = this.editor.state,
            e = xUt(this.view, t.from, t.to);
          UNr({
            getBoundingClientRect: () => e,
            getClientRects: () => [e]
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
        update(t, e) {
          const n = !e?.selection.eq(t.state.selection),
            i = !e?.doc.eq(t.state.doc);
          this.updateHandler(t, n, i, e);
        }
        show() {
          var t;
          if (this.isVisible) return;
          this.element.style.visibility = "visible", this.element.style.opacity = "1";
          const e = typeof this.appendTo == "function" ? this.appendTo() : this.appendTo;
          (t = e ?? this.view.dom.parentElement) == null || t.appendChild(this.element), this.floatingUIOptions.onShow && this.floatingUIOptions.onShow(), this.isVisible = !0;
        }
        hide() {
          this.isVisible && (this.element.style.visibility = "hidden", this.element.style.opacity = "0", this.element.remove(), this.floatingUIOptions.onHide && this.floatingUIOptions.onHide(), this.isVisible = !1);
        }
        destroy() {
          this.hide(), this.element.removeEventListener("mousedown", this.mousedownHandler, {
            capture: !0
          }), this.editor.off("focus", this.focusHandler), this.editor.off("blur", this.blurHandler), this.floatingUIOptions.onDestroy && this.floatingUIOptions.onDestroy();
        }
      }, y6a = t => new J1({
        key: typeof t.pluginKey == "string" ? new lk(t.pluginKey) : t.pluginKey,
        view: e => new MOp({
          view: e,
          ...t
        })
      }), rzS = P0.create({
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
          return this.options.element ? [y6a({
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
import DOp, { useRef as S6a, useEffect as NOp } from "./react-runtime/react/esm-index-production.js";
import { createPortal as LOp } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as OOp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var D1i,
  ozS,
  FOp = L({
    "index.js"() {
      E(), izS(), U0e(), szS(), D1i = DOp.forwardRef(({
        pluginKey: t = "bubbleMenu",
        editor: e,
        updateDelay: n,
        resizeDelay: i,
        appendTo: r,
        shouldShow: s = null,
        getReferencedVirtualElement: o,
        options: a,
        children: l,
        ...c
      }, u) => {
        const d = S6a(document.createElement("div"));
        typeof u == "function" ? u(d.current) : u && (u.current = d.current);
        const {
            editor: h
          } = naa(),
          p = e || h,
          f = {
            updateDelay: n,
            resizeDelay: i,
            appendTo: r,
            pluginKey: t,
            shouldShow: s,
            getReferencedVirtualElement: o,
            options: a
          },
          g = S6a(f);
        return g.current = f, NOp(() => {
          if (p?.isDestroyed) return;
          if (!p) {
            console.warn("BubbleMenu component is not rendered inside of an editor component or does not have editor prop.");
            return;
          }
          const _ = d.current;
          _.style.visibility = "hidden", _.style.position = "absolute";
          const b = b6a({
            ...g.current,
            editor: p,
            element: _
          });
          p.registerPlugin(b);
          const y = g.current.pluginKey;
          return () => {
            p.unregisterPlugin(y), window.requestAnimationFrame(() => {
              _.parentNode && _.parentNode.removeChild(_);
            });
          };
        }, [p]), LOp(OOp("div", {
          ...c,
          children: l
        }), d.current);
      }), ozS = DOp.forwardRef(({
        pluginKey: t = "floatingMenu",
        editor: e,
        appendTo: n,
        shouldShow: i = null,
        options: r,
        children: s,
        ...o
      }, a) => {
        const l = S6a(document.createElement("div"));
        typeof a == "function" ? a(l.current) : a && (a.current = l.current);
        const {
          editor: c
        } = naa();
        return NOp(() => {
          const u = l.current;
          if (u.style.visibility = "hidden", u.style.position = "absolute", e?.isDestroyed || c?.isDestroyed) return;
          const d = e || c;
          if (!d) {
            console.warn("FloatingMenu component is not rendered inside of an editor component or does not have editor prop.");
            return;
          }
          const h = y6a({
            editor: d,
            element: u,
            pluginKey: t,
            appendTo: n,
            shouldShow: i,
            options: r
          });
          return d.registerPlugin(h), () => {
            d.unregisterPlugin(t), window.requestAnimationFrame(() => {
              u.parentNode && u.parentNode.removeChild(u);
            });
          };
        }, [e, c, n, t, i, r]), LOp(OOp("div", {
          ...o,
          children: s
        }), l.current);
      });
    }
  }),
  BOp = {};
fa(BOp, {
  PromptInputLinkMenus: () => pzS
});
import { jsx as UOp, jsxs as azS, Fragment as lzS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jOp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as czS } from "./react-runtime/react/esm-index-production.js";
function $Op({
  rect: t,
  clip: e
}) {
  return t.bottom <= e.top || t.top >= e.bottom || t.right <= e.left || t.left >= e.right;
}
function uzS(t, e) {
  const {
    body: n,
    defaultView: i,
    documentElement: r
  } = e.ownerDocument;
  return i && $Op({
    rect: t,
    clip: {
      top: 0,
      right: i.innerWidth,
      bottom: i.innerHeight,
      left: 0
    }
  }) ? !0 : $He(e).some(s => "getBoundingClientRect" in s && s !== n && s !== r && $Op({
    rect: t,
    clip: s.getBoundingClientRect()
  }));
}
function dzS({
  rect: t,
  editorElement: e,
  layerHost: n
}) {
  const i = (t.top + t.bottom) / 2;
  return [t.left + 1, (t.left + t.right) / 2, t.right - 1].every(r => {
    const s = e.ownerDocument.elementFromPoint(r, i);
    return s !== null && !e.contains(s) && !n.contains(s);
  });
}
function hzS(t, e, n, i) {
  const r = jOp(6);
  let s, o;
  r[0] !== t || r[1] !== i || r[2] !== e || r[3] !== n ? (s = () => {
    if (!n) return;
    const a = t.view.dom,
      l = S1n(a, e, () => {
        if (t.isDestroyed) return;
        const c = i?.()?.getBoundingClientRect(),
          u = c !== void 0 && (uzS(c, a) || dzS({
            rect: c,
            editorElement: a,
            layerHost: e
          }));
        e.hidden !== u && (e.hidden = u), u || t.view.dispatch(t.state.tr.setMeta("bubbleMenu", "updatePosition").setMeta("addToHistory", !1));
      });
    return () => {
      l(), e.hidden = !1;
    };
  }, o = [t, i, e, n], r[0] = t, r[1] = i, r[2] = e, r[3] = n, r[4] = s, r[5] = o) : (s = r[4], o = r[5]), czS(s, o);
}
function pzS(t) {
  const e = jOp(17),
    {
      editor: n,
      appendTo: i,
      open: r,
      shouldShowAbove: s,
      shouldShowBelow: o,
      aboveOptions: a,
      belowOptions: l,
      getReferencedVirtualElement: c,
      children: u
    } = t;
  hzS(n, i, r, c);
  let d;
  e[0] !== a || e[1] !== i || e[2] !== u || e[3] !== n || e[4] !== c || e[5] !== s ? (d = UOp(D1i, {
    pluginKey: "promptInputLinkMenuAbove",
    editor: n,
    shouldShow: s,
    updateDelay: 0,
    getReferencedVirtualElement: c,
    appendTo: i,
    options: a,
    children: u
  }), e[0] = a, e[1] = i, e[2] = u, e[3] = n, e[4] = c, e[5] = s, e[6] = d) : d = e[6];
  let h;
  e[7] !== i || e[8] !== l || e[9] !== u || e[10] !== n || e[11] !== c || e[12] !== o ? (h = UOp(D1i, {
    pluginKey: "promptInputLinkMenuBelow",
    editor: n,
    shouldShow: o,
    updateDelay: 0,
    getReferencedVirtualElement: c,
    appendTo: i,
    options: l,
    children: u
  }), e[7] = i, e[8] = l, e[9] = u, e[10] = n, e[11] = c, e[12] = o, e[13] = h) : h = e[13];
  let p;
  return e[14] !== d || e[15] !== h ? (p = azS(lzS, {
    children: [d, h]
  }), e[14] = d, e[15] = h, e[16] = p) : p = e[16], p;
}
var mzS = L({
  "PromptInputLinkMenus.js"() {
    "use strict";

    E(), FOp(), tC(), Oit();
  }
});