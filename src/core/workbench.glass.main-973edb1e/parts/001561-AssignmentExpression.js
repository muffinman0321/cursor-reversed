_qe = class ddy extends j0i {
        static getType() {
          return "text";
        }
        static clone(e) {
          return new ddy(e.__text, e.__key);
        }
        constructor(e, n) {
          super(n), this.__text = e, this.__format = 0, this.__style = "", this.__mode = 0, this.__detail = 0;
        }
        getFormat() {
          return this.getLatest().__format;
        }
        getDetail() {
          return this.getLatest().__detail;
        }
        getMode() {
          const e = this.getLatest();
          return Snm[e.__mode];
        }
        getStyle() {
          return this.getLatest().__style;
        }
        isToken() {
          return this.getLatest().__mode === RQr;
        }
        isComposing() {
          return this.__key === bCt();
        }
        isSegmented() {
          return this.getLatest().__mode === PQr;
        }
        isDirectionless() {
          return (this.getLatest().__detail & BQr) !== 0;
        }
        isUnmergeable() {
          return (this.getLatest().__detail & ewi) !== 0;
        }
        hasFormat(e) {
          const n = DCt[e];
          return (this.getFormat() & n) !== 0;
        }
        isSimpleText() {
          return this.__type === "text" && this.__mode === 0;
        }
        getTextContent() {
          return this.getLatest().__text;
        }
        getFormatFlags(e, n) {
          const r = this.getLatest().__format;
          return jem(r, e, n);
        }
        createDOM(e) {
          const n = this.__format,
            i = Aja(this, n),
            r = Rja(this, n),
            s = i === null ? r : i,
            o = Ut.document.createElement(s);
          let a = o;
          i !== null && (a = Ut.document.createElement(r), o.appendChild(a));
          const l = this.__text;
          rtm(a, this, r, n, l, e);
          const c = this.__style;
          return c !== "" && (o.style.cssText = c), o;
        }
        updateDOM(e, n, i) {
          const r = this.__text,
            s = e.__format,
            o = this.__format,
            a = Aja(this, s),
            l = Aja(this, o),
            c = Rja(this, s),
            u = Rja(this, o);
          if ((a === null ? c : a) !== (l === null ? u : l)) return !0;
          if (a === l && c !== u) {
            const y = n.firstChild;
            y == null && Tf(!1, "updateDOM: prevInnerDOM is null or undefined");
            const S = Ut.document.createElement(u);
            return rtm(S, this, u, o, r, i), n.replaceChild(S, y), !1;
          }
          let p = n;
          l !== null && a !== null && (p = n.firstChild, p == null && Tf(!1, "updateDOM: innerDOM is null or undefined")), itm(r, p, this);
          const g = i.theme.text;
          g !== void 0 && s !== o && ntm(u, s, o, p, g);
          const _ = e.__style,
            b = this.__style;
          return _ !== b && (n.style.cssText = b), !1;
        }
        static importDOM() {
          return {
            "#text": () => ({
              conversion: Abk,
              priority: 0
            }),
            b: () => ({
              conversion: Ebk,
              priority: 0
            }),
            code: () => ({
              conversion: yCt,
              priority: 0
            }),
            em: () => ({
              conversion: yCt,
              priority: 0
            }),
            i: () => ({
              conversion: yCt,
              priority: 0
            }),
            s: () => ({
              conversion: yCt,
              priority: 0
            }),
            span: () => ({
              conversion: Tbk,
              priority: 0
            }),
            strong: () => ({
              conversion: yCt,
              priority: 0
            }),
            sub: () => ({
              conversion: yCt,
              priority: 0
            }),
            sup: () => ({
              conversion: yCt,
              priority: 0
            }),
            u: () => ({
              conversion: yCt,
              priority: 0
            })
          };
        }
        static importJSON(e) {
          const n = tS(e.text);
          return n.setFormat(e.format), n.setDetail(e.detail), n.setMode(e.mode), n.setStyle(e.style), n;
        }
        exportDOM(e) {
          let {
            element: n
          } = super.exportDOM(e);
          return n !== null && (this.hasFormat("bold") && (n = mQr(n, "b")), this.hasFormat("italic") && (n = mQr(n, "i")), this.hasFormat("strikethrough") && (n = mQr(n, "s")), this.hasFormat("underline") && (n = mQr(n, "u"))), {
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
        selectionTransform(e, n) {}
        setFormat(e) {
          const n = this.getWritable();
          return n.__format = typeof e == "string" ? DCt[e] : e, n;
        }
        setDetail(e) {
          const n = this.getWritable();
          return n.__detail = typeof e == "string" ? _nm[e] : e, n;
        }
        setStyle(e) {
          const n = this.getWritable();
          return n.__style = e, n;
        }
        toggleFormat(e) {
          const n = DCt[e];
          return this.setFormat(this.getFormat() ^ n);
        }
        toggleDirectionless() {
          const e = this.getWritable();
          return e.__detail ^= BQr, e;
        }
        toggleUnmergeable() {
          const e = this.getWritable();
          return e.__detail ^= ewi, e;
        }
        setMode(e) {
          const n = ynm[e];
          if (this.__mode === n) return this;
          const i = this.getWritable();
          return i.__mode = n, i;
        }
        setTextContent(e) {
          if (this.__text === e) return this;
          const n = this.getWritable();
          return n.__text = e, n;
        }
        select(e, n) {
          dpe();
          let i = e,
            r = n;
          const s = ku(),
            o = this.getTextContent(),
            a = this.__key;
          if (typeof o == "string") {
            const l = o.length;
            i === void 0 && (i = l), r === void 0 && (r = l);
          } else i = 0, r = 0;
          if (Pc(s)) {
            const l = bCt();
            (l === s.anchor.key || l === s.focus.key) && Nae(a), s.setTextNodeRange(this, i, this, r);
          } else return xem(a, i, a, r, "text", "text");
          return s;
        }
        spliceText(e, n, i, r) {
          const s = this.getWritable(),
            o = s.__text,
            a = i.length;
          let l = e;
          l < 0 && (l = a + l, l < 0 && (l = 0));
          const c = ku();
          if (r && Pc(c)) {
            const d = e + a;
            c.setTextNodeRange(s, d, s, d);
          }
          const u = o.slice(0, l) + i + o.slice(l + n);
          return s.__text = u, s;
        }
        canInsertTextBefore() {
          return !0;
        }
        canInsertTextAfter() {
          return !0;
        }
        splitText(...e) {
          dpe();
          const n = this.getLatest(),
            i = n.getTextContent(),
            r = n.__key,
            s = bCt(),
            o = new Set(e),
            a = [],
            l = i.length;
          let c = "";
          for (let I = 0; I < l; I++) c !== "" && o.has(I) && (a.push(c), c = ""), c += i[I];
          c !== "" && a.push(c);
          const u = a.length;
          if (u === 0) return [];
          if (a[0] === i) return [n];
          const d = a[0],
            h = n.getParentOrThrow();
          let p;
          const f = n.getFormat(),
            g = n.getStyle(),
            _ = n.__detail;
          let b = !1;
          n.isSegmented() ? (p = tS(d), p.__format = f, p.__style = g, p.__detail = _, b = !0) : (p = n.getWritable(), p.__text = d);
          const y = ku(),
            S = [p];
          let k = d.length;
          for (let I = 1; I < u; I++) {
            const A = a[I],
              P = A.length,
              M = tS(A).getWritable();
            M.__format = f, M.__style = g, M.__detail = _;
            const N = M.__key,
              O = k + P;
            if (Pc(y)) {
              const U = y.anchor,
                j = y.focus;
              U.key === r && U.type === "text" && U.offset > k && U.offset <= O && (U.key = N, U.offset -= k, y.dirty = !0), j.key === r && j.type === "text" && j.offset > k && j.offset <= O && (j.key = N, j.offset -= k, y.dirty = !0);
            }
            s === r && Nae(N), k = O, S.push(M);
          }
          F_k(this);
          const w = h.getWritable(),
            T = this.getIndexWithinParent();
          return b ? (w.splice(T, 0, S), this.remove()) : w.splice(T, 1, S), Pc(y) && aQr(y, h, T, u - 1), S;
        }
        mergeWithSibling(e) {
          const n = e === this.getPreviousSibling();
          !n && e !== this.getNextSibling() && Tf(!1, "mergeWithSibling: sibling must be a previous or next sibling");
          const i = this.__key,
            r = e.__key,
            s = this.__text,
            o = s.length;
          bCt() === r && Nae(i);
          const l = ku();
          if (Pc(l)) {
            const h = l.anchor,
              p = l.focus;
            h !== null && h.key === r && (Rem(h, n, i, e, o), l.dirty = !0), p !== null && p.key === r && (Rem(p, n, i, e, o), l.dirty = !0);
          }
          const c = e.__text,
            u = n ? c + s : s + c;
          this.setTextContent(u);
          const d = this.getWritable();
          return e.remove(), d;
        }
        isTextEntity() {
          return !1;
        }
      }, o$a = new WeakMap(), knm = new RegExp(/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/, "i"), wnm = {
        code: "code",
        em: "italic",
        i: "italic",
        s: "strikethrough",
        strong: "bold",
        sub: "subscript",
        sup: "superscript",
        u: "underline"
      }, nwi = class hdy extends _qe {
        static getType() {
          return "tab";
        }
        static clone(e) {
          const n = new hdy(e.__key);
          return n.__text = e.__text, n.__format = e.__format, n.__style = e.__style, n;
        }
        constructor(e) {
          super("	", e), this.__detail = ewi;
        }
        static importDOM() {
          return null;
        }
        static importJSON(e) {
          const n = ppe();
          return n.setFormat(e.format), n.setStyle(e.style), n;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            type: "tab",
            version: 1
          };
        }
        setTextContent(e) {
          Tf(!1, "TabNode does not support setTextContent");
        }
        setDetail(e) {
          Tf(!1, "TabNode does not support setDetail");
        }
        setMode(e) {
          Tf(!1, "TabNode does not support setMode");
        }
        canInsertTextBefore() {
          return !1;
        }
        canInsertTextAfter() {
          return !1;
        }
      }, sPe = class extends j0i {
        constructor(t) {
          super(t), this.__first = null, this.__last = null, this.__size = 0, this.__format = 0, this.__indent = 0, this.__dir = null;
        }
        getFormat() {
          return this.getLatest().__format;
        }
        getFormatType() {
          const t = this.getFormat();
          return bnm[t] || "";
        }
        getIndent() {
          return this.getLatest().__indent;
        }
        getChildren() {
          const t = [];
          let e = this.getFirstChild();
          for (; e !== null;) t.push(e), e = e.getNextSibling();
          return t;
        }
        getChildrenKeys() {
          const t = [];
          let e = this.getFirstChild();
          for (; e !== null;) t.push(e.__key), e = e.getNextSibling();
          return t;
        }
        getChildrenSize() {
          return this.getLatest().__size;
        }
        isEmpty() {
          return this.getChildrenSize() === 0;
        }
        isDirty() {
          const e = h$()._dirtyElements;
          return e !== null && e.has(this.__key);
        }
        isLastChild() {
          const t = this.getLatest(),
            e = this.getParentOrThrow().getLastChild();
          return e !== null && e.is(t);
        }
        getAllTextNodes() {
          const t = [];
          let e = this.getFirstChild();
          for (; e !== null;) {
            if (Au(e) && t.push(e), Kc(e)) {
              const n = e.getAllTextNodes();
              t.push(...n);
            }
            e = e.getNextSibling();
          }
          return t;
        }
        getFirstDescendant() {
          let t = this.getFirstChild();
          for (; t !== null;) {
            if (Kc(t)) {
              const e = t.getFirstChild();
              if (e !== null) {
                t = e;
                continue;
              }
            }
            break;
          }
          return t;
        }
        getLastDescendant() {
          let t = this.getLastChild();
          for (; t !== null;) {
            if (Kc(t)) {
              const e = t.getLastChild();
              if (e !== null) {
                t = e;
                continue;
              }
            }
            break;
          }
          return t;
        }
        getDescendantByIndex(t) {
          const e = this.getChildren(),
            n = e.length;
          if (t >= n) {
            const r = e[n - 1];
            return Kc(r) && r.getLastDescendant() || r || null;
          }
          const i = e[t];
          return Kc(i) && i.getFirstDescendant() || i || null;
        }
        getFirstChild() {
          const e = this.getLatest().__first;
          return e === null ? null : wP(e);
        }
        getFirstChildOrThrow() {
          const t = this.getFirstChild();
          return t === null && Tf(!1, "Expected node %s to have a first child.", this.__key), t;
        }
        getLastChild() {
          const e = this.getLatest().__last;
          return e === null ? null : wP(e);
        }
        getLastChildOrThrow() {
          const t = this.getLastChild();
          return t === null && Tf(!1, "Expected node %s to have a last child.", this.__key), t;
        }
        getChildAtIndex(t) {
          const e = this.getChildrenSize();
          let n, i;
          if (t < e / 2) {
            for (n = this.getFirstChild(), i = 0; n !== null && i <= t;) {
              if (i === t) return n;
              n = n.getNextSibling(), i++;
            }
            return null;
          }
          for (n = this.getLastChild(), i = e - 1; n !== null && i >= t;) {
            if (i === t) return n;
            n = n.getPreviousSibling(), i--;
          }
          return null;
        }
        getTextContent() {
          let t = "";
          const e = this.getChildren(),
            n = e.length;
          for (let i = 0; i < n; i++) {
            const r = e[i];
            t += r.getTextContent(), Kc(r) && i !== n - 1 && !r.isInline() && (t += vqe);
          }
          return t;
        }
        getTextContentSize() {
          let t = 0;
          const e = this.getChildren(),
            n = e.length;
          for (let i = 0; i < n; i++) {
            const r = e[i];
            t += r.getTextContentSize(), Kc(r) && i !== n - 1 && !r.isInline() && (t += vqe.length);
          }
          return t;
        }
        getDirection() {
          return this.getLatest().__dir;
        }
        hasFormat(t) {
          if (t !== "") {
            const e = s$a[t];
            return (this.getFormat() & e) !== 0;
          }
          return !1;
        }
        select(t, e) {
          dpe();
          const n = ku();
          let i = t,
            r = e;
          const s = this.getChildrenSize();
          if (!this.canBeEmpty()) {
            if (t === 0 && e === 0) {
              const a = this.getFirstChild();
              if (Au(a) || Kc(a)) return a.select(0, 0);
            } else if ((t === void 0 || t === s) && (e === void 0 || e === s)) {
              const a = this.getLastChild();
              if (Au(a) || Kc(a)) return a.select();
            }
          }
          i === void 0 && (i = s), r === void 0 && (r = s);
          const o = this.__key;
          if (Pc(n)) n.anchor.set(o, i, "element"), n.focus.set(o, r, "element"), n.dirty = !0;else return xem(o, i, o, r, "element", "element");
          return n;
        }
        selectStart() {
          const t = this.getFirstDescendant();
          return Kc(t) || Au(t) ? t.select(0, 0) : t !== null ? t.selectPrevious() : this.select(0, 0);
        }
        selectEnd() {
          const t = this.getLastDescendant();
          return Kc(t) || Au(t) ? t.select() : t !== null ? t.selectNext() : this.select();
        }
        clear() {
          const t = this.getWritable();
          return this.getChildren().forEach(n => n.remove()), t;
        }
        append(...t) {
          return this.splice(this.getChildrenSize(), 0, t);
        }
        setDirection(t) {
          const e = this.getWritable();
          return e.__dir = t, e;
        }
        setFormat(t) {
          const e = this.getWritable();
          return e.__format = t !== "" ? s$a[t] : 0, this;
        }
        setIndent(t) {
          const e = this.getWritable();
          return e.__indent = t, this;
        }
        splice(t, e, n) {
          const i = n.length,
            r = this.getChildrenSize(),
            s = this.getWritable(),
            o = s.__key,
            a = [],
            l = [],
            c = this.getChildAtIndex(t + e);
          let u = null,
            d = r - e + i;
          if (t !== 0) if (t === r) u = this.getLastChild();else {
            const p = this.getChildAtIndex(t);
            p !== null && (u = p.getPreviousSibling());
          }
          if (e > 0) {
            let p = u === null ? this.getFirstChild() : u.getNextSibling();
            for (let f = 0; f < e; f++) {
              p === null && Tf(!1, "splice: sibling not found");
              const g = p.getNextSibling(),
                _ = p.__key,
                b = p.getWritable();
              mqt(b), l.push(_), p = g;
            }
          }
          let h = u;
          for (let p = 0; p < i; p++) {
            const f = n[p];
            h !== null && f.is(h) && (u = h = h.getPreviousSibling());
            const g = f.getWritable();
            g.__parent === o && d--, mqt(g);
            const _ = f.__key;
            if (h === null) s.__first = _, g.__prev = null;else {
              const b = h.getWritable();
              b.__next = _, g.__prev = b.__key;
            }
            f.__key === o && Tf(!1, "append: attempting to append self"), g.__parent = o, a.push(_), h = f;
          }
          if (t + e === r) {
            if (h !== null) {
              const p = h.getWritable();
              p.__next = null, s.__last = h.__key;
            }
          } else if (c !== null) {
            const p = c.getWritable();
            if (h !== null) {
              const f = h.getWritable();
              p.__prev = h.__key, f.__next = c.__key;
            } else p.__prev = null;
          }
          if (s.__size = d, l.length) {
            const p = ku();
            if (Pc(p)) {
              const f = new Set(l),
                g = new Set(a),
                {
                  anchor: _,
                  focus: b
                } = p;
              otm(_, f, g) && lQr(_, _.getNode(), this, u, c), otm(b, f, g) && lQr(b, b.getNode(), this, u, c), d === 0 && !this.canBeEmpty() && !hpe(this) && this.remove();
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
        insertNewAfter(t, e) {
          return null;
        }
        canIndent() {
          return !0;
        }
        collapseAtStart(t) {
          return !1;
        }
        excludeFromCopy(t) {
          return !1;
        }
        canExtractContents() {
          return !0;
        }
        canReplaceWith(t) {
          return !0;
        }
        canInsertAfter(t) {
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
        canMergeWith(t) {
          return !1;
        }
        extractWithChild(t, e, n) {
          return !1;
        }
      }, iwi = class pdy extends j0i {
        static getType() {
          return "linebreak";
        }
        static clone(e) {
          return new pdy(e.__key);
        }
        constructor(e) {
          super(e);
        }
        getTextContent() {
          return `
`;
        }
        createDOM() {
          return Ut.document.createElement("br");
        }
        updateDOM() {
          return !1;
        }
        static importDOM() {
          return {
            br: e => {
              const n = e.parentElement;
              let i, r;
              return n !== null && ((i = n.firstChild) === e || i.nextSibling === e && i.nodeType === gqe && (i.textContent || "").match(/^[\s|\r?\n|\t]+$/) !== null) && ((r = n.lastChild) === e || r.previousSibling === e && r.nodeType === gqe && (r.textContent || "").match(/^[\s|\r?\n|\t]+$/) !== null) ? null : {
                conversion: Rbk,
                priority: 0
              };
            }
          };
        }
        static importJSON(e) {
          return iCe();
        }
        exportJSON() {
          return {
            type: "linebreak",
            version: 1
          };
        }
      }, Cnm = class extends sPe {}, Tnm = class extends sPe {
        constructor(t, e) {
          super(e), this.__colSpan = t, this.__rowSpan = 1;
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
        setColSpan(t) {
          return this.getWritable().__colSpan = t, this;
        }
        getRowSpan() {
          return this.__rowSpan;
        }
        setRowSpan(t) {
          return this.getWritable().__rowSpan = t, this;
        }
      }, Enm = class extends sPe {}, qQr = class extends j0i {
        constructor(t) {
          super(t);
        }
        decorate(t, e) {
          Tf(!1, "decorate: base method not extended");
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
      }, zQr = class mdy extends sPe {
        static getType() {
          return "root";
        }
        static clone() {
          return new mdy();
        }
        constructor() {
          super("root"), this.__cachedText = null;
        }
        getTopLevelElementOrThrow() {
          Tf(!1, "getTopLevelElementOrThrow: root nodes are not top level elements");
        }
        getTextContent() {
          const e = this.__cachedText;
          return (HEn() || h$()._dirtyType === MCt) && e !== null ? e : super.getTextContent();
        }
        remove() {
          Tf(!1, "remove: cannot be called on root nodes");
        }
        replace(e) {
          Tf(!1, "replace: cannot be called on root nodes");
        }
        insertBefore(e) {
          Tf(!1, "insertBefore: cannot be called on root nodes");
        }
        insertAfter(e) {
          Tf(!1, "insertAfter: cannot be called on root nodes");
        }
        updateDOM(e, n) {
          return !1;
        }
        append(...e) {
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            !Kc(i) && !CM(i) && Tf(!1, "rootNode.append: Only element or decorator nodes can be appended to the root node");
          }
          return super.append(...e);
        }
        static importJSON(e) {
          const n = fg();
          return n.setFormat(e.format), n.setIndent(e.indent), n.setDirection(e.direction), n;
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
      }, Pot = class fdy extends sPe {
        static getType() {
          return "paragraph";
        }
        static clone(e) {
          return new fdy(e.__key);
        }
        createDOM(e) {
          const n = Ut.document.createElement("p"),
            i = O0i(e.theme, "paragraph");
          return i !== void 0 && n.classList.add(...i), n;
        }
        updateDOM(e, n, i) {
          return !1;
        }
        static importDOM() {
          return {
            p: e => ({
              conversion: Mbk,
              priority: 0
            })
          };
        }
        exportDOM(e) {
          const {
            element: n
          } = super.exportDOM(e);
          if (n && this.isEmpty() && n.append(Ut.document.createElement("br")), n) {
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
        static importJSON(e) {
          const n = TM();
          return n.setFormat(e.format), n.setIndent(e.indent), n.setDirection(e.direction), n;
        }
        exportJSON() {
          return {
            ...super.exportJSON(),
            type: "paragraph",
            version: 1
          };
        }
        insertNewAfter(e, n) {
          const i = TM(),
            r = this.getDirection();
          return i.setDirection(r), this.insertAfter(i, n), i;
        }
        collapseAtStart() {
          const e = this.getChildren();
          if (e.length === 0 || Au(e[0]) && e[0].getTextContent().trim() === "") {
            if (this.getNextSibling() !== null) return this.selectNext(), this.remove(), !0;
            if (this.getPreviousSibling() !== null) return this.selectPrevious(), this.remove(), !0;
          }
          return !1;
        }
      }