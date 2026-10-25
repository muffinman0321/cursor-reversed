fLe = class FXm extends jLn {
        static getType() {
          return "text";
        }
        static clone(t) {
          return new FXm(t.__text, t.__key);
        }
        constructor(t, n) {
          super(n), this.__text = t, this.__format = 0, this.__style = "", this.__mode = 0, this.__detail = 0;
        }
        getFormat() {
          return this.getLatest().__format;
        }
        getDetail() {
          return this.getLatest().__detail;
        }
        getMode() {
          const t = this.getLatest();
          return aUu[t.__mode];
        }
        getStyle() {
          return this.getLatest().__style;
        }
        isToken() {
          return this.getLatest().__mode === SWi;
        }
        isComposing() {
          return this.__key === $et();
        }
        isSegmented() {
          return this.getLatest().__mode === kWi;
        }
        isDirectionless() {
          return (this.getLatest().__detail & AWi) !== 0;
        }
        isUnmergeable() {
          return (this.getLatest().__detail & rNn) !== 0;
        }
        hasFormat(t) {
          const n = Qet[t];
          return (this.getFormat() & n) !== 0;
        }
        isSimpleText() {
          return this.__type === "text" && this.__mode === 0;
        }
        getTextContent() {
          return this.getLatest().__text;
        }
        getFormatFlags(t, n) {
          const r = this.getLatest().__format;
          return E6u(r, t, n);
        }
        createDOM(t) {
          const n = this.__format,
            i = IZs(this, n),
            r = xZs(this, n),
            s = i === null ? r : i,
            o = rn.document.createElement(s);
          let a = o;
          i !== null && (a = rn.document.createElement(r), o.appendChild(a));
          const c = this.__text;
          j6u(a, this, r, n, c, t);
          const l = this.__style;
          return l !== "" && (o.style.cssText = l), o;
        }
        updateDOM(t, n, i) {
          const r = this.__text,
            s = t.__format,
            o = this.__format,
            a = IZs(this, s),
            c = IZs(this, o),
            l = xZs(this, s),
            u = xZs(this, o);
          if ((a === null ? l : a) !== (c === null ? u : c)) return !0;
          if (a === c && l !== u) {
            const w = n.firstChild;
            w == null && Sp(!1, "updateDOM: prevInnerDOM is null or undefined");
            const E = rn.document.createElement(u);
            return j6u(E, this, u, o, r, i), n.replaceChild(E, w), !1;
          }
          let g = n;
          c !== null && a !== null && (g = n.firstChild, g == null && Sp(!1, "updateDOM: innerDOM is null or undefined")), G6u(r, g, this);
          const v = i.theme.text;
          v !== void 0 && s !== o && W6u(u, s, o, g, v);
          const b = t.__style,
            y = this.__style;
          return b !== y && (n.style.cssText = y), !1;
        }
        static importDOM() {
          return {
            "#text": () => ({
              conversion: MHv,
              priority: 0
            }),
            b: () => ({
              conversion: xHv,
              priority: 0
            }),
            code: () => ({
              conversion: Het,
              priority: 0
            }),
            em: () => ({
              conversion: Het,
              priority: 0
            }),
            i: () => ({
              conversion: Het,
              priority: 0
            }),
            s: () => ({
              conversion: Het,
              priority: 0
            }),
            span: () => ({
              conversion: IHv,
              priority: 0
            }),
            strong: () => ({
              conversion: Het,
              priority: 0
            }),
            sub: () => ({
              conversion: Het,
              priority: 0
            }),
            sup: () => ({
              conversion: Het,
              priority: 0
            }),
            u: () => ({
              conversion: Het,
              priority: 0
            })
          };
        }
        static importJSON(t) {
          const n = q_(t.text);
          return n.setFormat(t.format), n.setDetail(t.detail), n.setMode(t.mode), n.setStyle(t.style), n;
        }
        exportDOM(t) {
          let {
            element: n
          } = super.exportDOM(t);
          return n !== null && (this.hasFormat("bold") && (n = rWi(n, "b")), this.hasFormat("italic") && (n = rWi(n, "i")), this.hasFormat("strikethrough") && (n = rWi(n, "s")), this.hasFormat("underline") && (n = rWi(n, "u"))), {
            element: n
          };
        }
        exportJSON() {
          return {
            detail: this.getDetail(),
            format: this.getFormat(),
            mode: this.getMode(),
            style: this.getStyle(),
            text: this.getTextContent(),
            type: "text",
            version: 1
          };
        }
        selectionTransform(t, n) {}
        setFormat(t) {
          const n = this.getWritable();
          return n.__format = typeof t == "string" ? Qet[t] : t, n;
        }
        setDetail(t) {
          const n = this.getWritable();
          return n.__detail = typeof t == "string" ? rUu[t] : t, n;
        }
        setStyle(t) {
          const n = this.getWritable();
          return n.__style = t, n;
        }
        toggleFormat(t) {
          const n = Qet[t];
          return this.setFormat(this.getFormat() ^ n);
        }
        toggleDirectionless() {
          const t = this.getWritable();
          return t.__detail ^= AWi, t;
        }
        toggleUnmergeable() {
          const t = this.getWritable();
          return t.__detail ^= rNn, t;
        }
        setMode(t) {
          const n = oUu[t];
          if (this.__mode === n) return this;
          const i = this.getWritable();
          return i.__mode = n, i;
        }
        setTextContent(t) {
          if (this.__text === t) return this;
          const n = this.getWritable();
          return n.__text = t, n;
        }
        select(t, n) {
          gte();
          let i = t,
            r = n;
          const s = dl(),
            o = this.getTextContent(),
            a = this.__key;
          if (typeof o == "string") {
            const c = o.length;
            i === void 0 && (i = c), r === void 0 && (r = c);
          } else i = 0, r = 0;
          if (kc(s)) {
            const c = $et();
            (c === s.anchor.key || c === s.focus.key) && rZ(a), s.setTextNodeRange(this, i, this, r);
          } else return m6u(a, i, a, r, "text", "text");
          return s;
        }
        spliceText(t, n, i, r) {
          const s = this.getWritable(),
            o = s.__text,
            a = i.length;
          let c = t;
          c < 0 && (c = a + c, c < 0 && (c = 0));
          const l = dl();
          if (r && kc(l)) {
            const h = t + a;
            l.setTextNodeRange(s, h, s, h);
          }
          const u = o.slice(0, c) + i + o.slice(c + n);
          return s.__text = u, s;
        }
        canInsertTextBefore() {
          return !0;
        }
        canInsertTextAfter() {
          return !0;
        }
        splitText(...t) {
          gte();
          const n = this.getLatest(),
            i = n.getTextContent(),
            r = n.__key,
            s = $et(),
            o = new Set(t),
            a = [],
            c = i.length;
          let l = "";
          for (let D = 0; D < c; D++) l !== "" && o.has(D) && (a.push(l), l = ""), l += i[D];
          l !== "" && a.push(l);
          const u = a.length;
          if (u === 0) return [];
          if (a[0] === i) return [n];
          const h = a[0],
            p = n.getParentOrThrow();
          let g;
          const f = n.getFormat(),
            v = n.getStyle(),
            b = n.__detail;
          let y = !1;
          n.isSegmented() ? (g = q_(h), g.__format = f, g.__style = v, g.__detail = b, y = !0) : (g = n.getWritable(), g.__text = h);
          const w = dl(),
            E = [g];
          let x = h.length;
          for (let D = 1; D < u; D++) {
            const L = a[D],
              O = L.length,
              F = q_(L).getWritable();
            F.__format = f, F.__style = v, F.__detail = b;
            const H = F.__key,
              B = x + O;
            if (kc(w)) {
              const G = w.anchor,
                j = w.focus;
              G.key === r && G.type === "text" && G.offset > x && G.offset <= B && (G.key = H, G.offset -= x, w.dirty = !0), j.key === r && j.type === "text" && j.offset > x && j.offset <= B && (j.key = H, j.offset -= x, w.dirty = !0);
            }
            s === r && rZ(H), x = B, E.push(F);
          }
          U$v(this);
          const A = p.getWritable(),
            M = this.getIndexWithinParent();
          return y ? (A.splice(M, 0, E), this.remove()) : A.splice(M, 1, E), kc(w) && ZHi(w, p, M, u - 1), E;
        }
        mergeWithSibling(t) {
          const n = t === this.getPreviousSibling();
          !n && t !== this.getNextSibling() && Sp(!1, "mergeWithSibling: sibling must be a previous or next sibling");
          const i = this.__key,
            r = t.__key,
            s = this.__text,
            o = s.length;
          $et() === r && rZ(i);
          const c = dl();
          if (kc(c)) {
            const p = c.anchor,
              g = c.focus;
            p !== null && p.key === r && (f6u(p, n, i, t, o), c.dirty = !0), g !== null && g.key === r && (f6u(g, n, i, t, o), c.dirty = !0);
          }
          const l = t.__text,
            u = n ? l + s : s + l;
          this.setTextContent(u);
          const h = this.getWritable();
          return t.remove(), h;
        }
        isTextEntity() {
          return !1;
        }
      }, iQs = new WeakMap(), cUu = new RegExp(/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/, "i"), lUu = {
        code: "code",
        em: "italic",
        i: "italic",
        s: "strikethrough",
        strong: "bold",
        sub: "subscript",
        sup: "superscript",
        u: "underline"
      }, oNn = class BXm extends fLe {
        static getType() {
          return "tab";
        }
        static clone(t) {
          const n = new BXm(t.__key);
          return n.__text = t.__text, n.__format = t.__format, n.__style = t.__style, n;
        }
        constructor(t) {
          super("	", t), this.__detail = rNn;
        }
        static importDOM() {
          return null;
        }
        static importJSON(t) {
          const n = vte();
          return n.setFormat(t.format), n.setStyle(t.style), n;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            type: "tab",
            version: 1
          };
        }
        setTextContent(t) {
          Sp(!1, "TabNode does not support setTextContent");
        }
        setDetail(t) {
          Sp(!1, "TabNode does not support setDetail");
        }
        setMode(t) {
          Sp(!1, "TabNode does not support setMode");
        }
        canInsertTextBefore() {
          return !1;
        }
        canInsertTextAfter() {
          return !1;
        }
      }, dbe = class extends jLn {
        constructor(e) {
          super(e), this.__first = null, this.__last = null, this.__size = 0, this.__format = 0, this.__indent = 0, this.__dir = null;
        }
        getFormat() {
          return this.getLatest().__format;
        }
        getFormatType() {
          const e = this.getFormat();
          return sUu[e] || "";
        }
        getIndent() {
          return this.getLatest().__indent;
        }
        getChildren() {
          const e = [];
          let t = this.getFirstChild();
          for (; t !== null;) e.push(t), t = t.getNextSibling();
          return e;
        }
        getChildrenKeys() {
          const e = [];
          let t = this.getFirstChild();
          for (; t !== null;) e.push(t.__key), t = t.getNextSibling();
          return e;
        }
        getChildrenSize() {
          return this.getLatest().__size;
        }
        isEmpty() {
          return this.getChildrenSize() === 0;
        }
        isDirty() {
          const t = X5()._dirtyElements;
          return t !== null && t.has(this.__key);
        }
        isLastChild() {
          const e = this.getLatest(),
            t = this.getParentOrThrow().getLastChild();
          return t !== null && t.is(e);
        }
        getAllTextNodes() {
          const e = [];
          let t = this.getFirstChild();
          for (; t !== null;) {
            if (_l(t) && e.push(t), Yc(t)) {
              const n = t.getAllTextNodes();
              e.push(...n);
            }
            t = t.getNextSibling();
          }
          return e;
        }
        getFirstDescendant() {
          let e = this.getFirstChild();
          for (; e !== null;) {
            if (Yc(e)) {
              const t = e.getFirstChild();
              if (t !== null) {
                e = t;
                continue;
              }
            }
            break;
          }
          return e;
        }
        getLastDescendant() {
          let e = this.getLastChild();
          for (; e !== null;) {
            if (Yc(e)) {
              const t = e.getLastChild();
              if (t !== null) {
                e = t;
                continue;
              }
            }
            break;
          }
          return e;
        }
        getDescendantByIndex(e) {
          const t = this.getChildren(),
            n = t.length;
          if (e >= n) {
            const r = t[n - 1];
            return Yc(r) && r.getLastDescendant() || r || null;
          }
          const i = t[e];
          return Yc(i) && i.getFirstDescendant() || i || null;
        }
        getFirstChild() {
          const t = this.getLatest().__first;
          return t === null ? null : BI(t);
        }
        getFirstChildOrThrow() {
          const e = this.getFirstChild();
          return e === null && Sp(!1, "Expected node %s to have a first child.", this.__key), e;
        }
        getLastChild() {
          const t = this.getLatest().__last;
          return t === null ? null : BI(t);
        }
        getLastChildOrThrow() {
          const e = this.getLastChild();
          return e === null && Sp(!1, "Expected node %s to have a last child.", this.__key), e;
        }
        getChildAtIndex(e) {
          const t = this.getChildrenSize();
          let n, i;
          if (e < t / 2) {
            for (n = this.getFirstChild(), i = 0; n !== null && i <= e;) {
              if (i === e) return n;
              n = n.getNextSibling(), i++;
            }
            return null;
          }
          for (n = this.getLastChild(), i = t - 1; n !== null && i >= e;) {
            if (i === e) return n;
            n = n.getPreviousSibling(), i--;
          }
          return null;
        }
        getTextContent() {
          let e = "";
          const t = this.getChildren(),
            n = t.length;
          for (let i = 0; i < n; i++) {
            const r = t[i];
            e += r.getTextContent(), Yc(r) && i !== n - 1 && !r.isInline() && (e += gLe);
          }
          return e;
        }
        getTextContentSize() {
          let e = 0;
          const t = this.getChildren(),
            n = t.length;
          for (let i = 0; i < n; i++) {
            const r = t[i];
            e += r.getTextContentSize(), Yc(r) && i !== n - 1 && !r.isInline() && (e += gLe.length);
          }
          return e;
        }
        getDirection() {
          return this.getLatest().__dir;
        }
        hasFormat(e) {
          if (e !== "") {
            const t = nQs[e];
            return (this.getFormat() & t) !== 0;
          }
          return !1;
        }
        select(e, t) {
          gte();
          const n = dl();
          let i = e,
            r = t;
          const s = this.getChildrenSize();
          if (!this.canBeEmpty()) {
            if (e === 0 && t === 0) {
              const a = this.getFirstChild();
              if (_l(a) || Yc(a)) return a.select(0, 0);
            } else if ((e === void 0 || e === s) && (t === void 0 || t === s)) {
              const a = this.getLastChild();
              if (_l(a) || Yc(a)) return a.select();
            }
          }
          i === void 0 && (i = s), r === void 0 && (r = s);
          const o = this.__key;
          if (kc(n)) n.anchor.set(o, i, "element"), n.focus.set(o, r, "element"), n.dirty = !0;else return m6u(o, i, o, r, "element", "element");
          return n;
        }
        selectStart() {
          const e = this.getFirstDescendant();
          return Yc(e) || _l(e) ? e.select(0, 0) : e !== null ? e.selectPrevious() : this.select(0, 0);
        }
        selectEnd() {
          const e = this.getLastDescendant();
          return Yc(e) || _l(e) ? e.select() : e !== null ? e.selectNext() : this.select();
        }
        clear() {
          const e = this.getWritable();
          return this.getChildren().forEach(n => n.remove()), e;
        }
        append(...e) {
          return this.splice(this.getChildrenSize(), 0, e);
        }
        setDirection(e) {
          const t = this.getWritable();
          return t.__dir = e, t;
        }
        setFormat(e) {
          const t = this.getWritable();
          return t.__format = e !== "" ? nQs[e] : 0, this;
        }
        setIndent(e) {
          const t = this.getWritable();
          return t.__indent = e, this;
        }
        splice(e, t, n) {
          const i = n.length,
            r = this.getChildrenSize(),
            s = this.getWritable(),
            o = s.__key,
            a = [],
            c = [],
            l = this.getChildAtIndex(e + t);
          let u = null,
            h = r - t + i;
          if (e !== 0) if (e === r) u = this.getLastChild();else {
            const g = this.getChildAtIndex(e);
            g !== null && (u = g.getPreviousSibling());
          }
          if (t > 0) {
            let g = u === null ? this.getFirstChild() : u.getNextSibling();
            for (let f = 0; f < t; f++) {
              g === null && Sp(!1, "splice: sibling not found");
              const v = g.getNextSibling(),
                b = g.__key,
                y = g.getWritable();
              lwt(y), c.push(b), g = v;
            }
          }
          let p = u;
          for (let g = 0; g < i; g++) {
            const f = n[g];
            p !== null && f.is(p) && (u = p = p.getPreviousSibling());
            const v = f.getWritable();
            v.__parent === o && h--, lwt(v);
            const b = f.__key;
            if (p === null) s.__first = b, v.__prev = null;else {
              const y = p.getWritable();
              y.__next = b, v.__prev = y.__key;
            }
            f.__key === o && Sp(!1, "append: attempting to append self"), v.__parent = o, a.push(b), p = f;
          }
          if (e + t === r) {
            if (p !== null) {
              const g = p.getWritable();
              g.__next = null, s.__last = p.__key;
            }
          } else if (l !== null) {
            const g = l.getWritable();
            if (p !== null) {
              const f = p.getWritable();
              g.__prev = p.__key, f.__next = l.__key;
            } else g.__prev = null;
          }
          if (s.__size = h, c.length) {
            const g = dl();
            if (kc(g)) {
              const f = new Set(c),
                v = new Set(a),
                {
                  anchor: b,
                  focus: y
                } = g;
              q6u(b, f, v) && QHi(b, b.getNode(), this, u, l), q6u(y, f, v) && QHi(y, y.getNode(), this, u, l), h === 0 && !this.canBeEmpty() && !fte(this) && this.remove();
            }
          }
          return s;
        }
        exportJSON() {
          return {
            children: [],
            direction: this.getDirection(),
            format: this.getFormatType(),
            indent: this.getIndent(),
            type: "element",
            version: 1
          };
        }
        insertNewAfter(e, t) {
          return null;
        }
        canIndent() {
          return !0;
        }
        collapseAtStart(e) {
          return !1;
        }
        excludeFromCopy(e) {
          return !1;
        }
        canExtractContents() {
          return !0;
        }
        canReplaceWith(e) {
          return !0;
        }
        canInsertAfter(e) {
          return !0;
        }
        canBeEmpty() {
          return !0;
        }
        canInsertTextBefore() {
          return !0;
        }
        canInsertTextAfter() {
          return !0;
        }
        isInline() {
          return !1;
        }
        isShadowRoot() {
          return !1;
        }
        canMergeWith(e) {
          return !1;
        }
        extractWithChild(e, t, n) {
          return !1;
        }
      }, aNn = class UXm extends jLn {
        static getType() {
          return "linebreak";
        }
        static clone(t) {
          return new UXm(t.__key);
        }
        constructor(t) {
          super(t);
        }
        getTextContent() {
          return `
`;
        }
        createDOM() {
          return rn.document.createElement("br");
        }
        updateDOM() {
          return !1;
        }
        static importDOM() {
          return {
            br: t => {
              const n = t.parentElement;
              let i, r;
              return n !== null && ((i = n.firstChild) === t || i.nextSibling === t && i.nodeType === mLe && (i.textContent || "").match(/^[\s|\r?\n|\t]+$/) !== null) && ((r = n.lastChild) === t || r.previousSibling === t && r.nodeType === mLe && (r.textContent || "").match(/^[\s|\r?\n|\t]+$/) !== null) ? null : {
                conversion: DHv,
                priority: 0
              };
            }
          };
        }
        static importJSON(t) {
          return hhe();
        }
        exportJSON() {
          return {
            type: "linebreak",
            version: 1
          };
        }
      }, uUu = class extends dbe {}, dUu = class extends dbe {
        constructor(e, t) {
          super(t), this.__colSpan = e, this.__rowSpan = 1;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            colSpan: this.__colSpan,
            rowSpan: this.__rowSpan
          };
        }
        getColSpan() {
          return this.__colSpan;
        }
        setColSpan(e) {
          return this.getWritable().__colSpan = e, this;
        }
        getRowSpan() {
          return this.__rowSpan;
        }
        setRowSpan(e) {
          return this.getWritable().__rowSpan = e, this;
        }
      }, hUu = class extends dbe {}, OWi = class extends jLn {
        constructor(e) {
          super(e);
        }
        decorate(e, t) {
          Sp(!1, "decorate: base method not extended");
        }
        isIsolated() {
          return !1;
        }
        isInline() {
          return !0;
        }
        isKeyboardSelectable() {
          return !0;
        }
      }, FWi = class $Xm extends dbe {
        static getType() {
          return "root";
        }
        static clone() {
          return new $Xm();
        }
        constructor() {
          super("root"), this.__cachedText = null;
        }
        getTopLevelElementOrThrow() {
          Sp(!1, "getTopLevelElementOrThrow: root nodes are not top level elements");
        }
        getTextContent() {
          const t = this.__cachedText;
          return (QWt() || X5()._dirtyType === Zet) && t !== null ? t : super.getTextContent();
        }
        remove() {
          Sp(!1, "remove: cannot be called on root nodes");
        }
        replace(t) {
          Sp(!1, "replace: cannot be called on root nodes");
        }
        insertBefore(t) {
          Sp(!1, "insertBefore: cannot be called on root nodes");
        }
        insertAfter(t) {
          Sp(!1, "insertAfter: cannot be called on root nodes");
        }
        updateDOM(t, n) {
          return !1;
        }
        append(...t) {
          for (let n = 0; n < t.length; n++) {
            const i = t[n];
            !Yc(i) && !Px(i) && Sp(!1, "rootNode.append: Only element or decorator nodes can be appended to the root node");
          }
          return super.append(...t);
        }
        static importJSON(t) {
          const n = Qp();
          return n.setFormat(t.format), n.setIndent(t.indent), n.setDirection(t.direction), n;
        }
        exportJSON() {
          return {
            children: [],
            direction: this.getDirection(),
            format: this.getFormatType(),
            indent: this.getIndent(),
            type: "root",
            version: 1
          };
        }
        collapseAtStart() {
          return !0;
        }
      }, S8e = class HXm extends dbe {
        static getType() {
          return "paragraph";
        }
        static clone(t) {
          return new HXm(t.__key);
        }
        createDOM(t) {
          const n = rn.document.createElement("p"),
            i = $Ln(t.theme, "paragraph");
          return i !== void 0 && n.classList.add(...i), n;
        }
        updateDOM(t, n, i) {
          return !1;
        }
        static importDOM() {
          return {
            p: t => ({
              conversion: LHv,
              priority: 0
            })
          };
        }
        exportDOM(t) {
          const {
            element: n
          } = super.exportDOM(t);
          if (n && this.isEmpty() && n.append(rn.document.createElement("br")), n) {
            const i = this.getFormatType();
            n.style.textAlign = i;
            const r = this.getDirection();
            r && (n.dir = r);
            const s = this.getIndent();
            s > 0 && (n.style.textIndent = `${s * 20}px`);
          }
          return {
            element: n
          };
        }
        static importJSON(t) {
          const n = Lx();
          return n.setFormat(t.format), n.setIndent(t.indent), n.setDirection(t.direction), n;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            type: "paragraph",
            version: 1
          };
        }
        insertNewAfter(t, n) {
          const i = Lx(),
            r = this.getDirection();
          return i.setDirection(r), this.insertAfter(i, n), i;
        }
        collapseAtStart() {
          const t = this.getChildren();
          if (t.length === 0 || _l(t[0]) && t[0].getTextContent().trim() === "") {
            if (this.getNextSibling() !== null) return this.selectNext(), this.remove(), !0;
            if (this.getPreviousSibling() !== null) return this.selectPrevious(), this.remove(), !0;
          }
          return !1;
        }
      }