rGt = class OXm {
        constructor(t, n, i, r) {
          this.anchor = t, this.focus = n, this.dirty = !1, this.format = i, this.style = r, this._cachedNodes = null, t._selection = this, n._selection = this;
        }
        is(t) {
          return kc(t) ? this.anchor.is(t.anchor) && this.focus.is(t.focus) && this.format === t.format && this.style === t.style : !1;
        }
        isBackward() {
          return this.focus.isBefore(this.anchor);
        }
        isCollapsed() {
          return this.anchor.is(this.focus);
        }
        getStartEndPoints() {
          return [this.anchor, this.focus];
        }
        getNodes() {
          const t = this._cachedNodes;
          if (t !== null) return t;
          const n = this.anchor,
            i = this.focus,
            r = n.isBefore(i),
            s = r ? n : i,
            o = r ? i : n;
          let a = s.getNode(),
            c = o.getNode();
          const l = s.offset,
            u = o.offset;
          if (Yc(a)) {
            const p = a.getDescendantByIndex(l);
            a = p ?? a;
          }
          if (Yc(c)) {
            let p = c.getDescendantByIndex(u);
            p !== null && p !== a && c.getChildAtIndex(u) === p && (p = p.getPreviousSibling()), c = p ?? c;
          }
          let h;
          return a.is(c) ? Yc(a) && a.getChildrenSize() > 0 ? h = [] : h = [a] : h = a.getNodesBetween(c), QWt() || (this._cachedNodes = h), h;
        }
        setTextNodeRange(t, n, i, r) {
          Uet(this.anchor, t.__key, n, "text"), Uet(this.focus, i.__key, r, "text"), this._cachedNodes = null, this.dirty = !0;
        }
        getTextContent() {
          const t = this.getNodes();
          if (t.length === 0) return "";
          const n = t[0],
            i = t[t.length - 1],
            r = this.anchor,
            s = this.focus,
            o = r.isBefore(s),
            [a, c] = YHi(this);
          let l = "",
            u = !0;
          for (let h = 0; h < t.length; h++) {
            const p = t[h];
            if (Yc(p) && !p.isInline()) u || (l += `
`), p.isEmpty() ? u = !1 : u = !0;else if (u = !1, _l(p)) {
              let g = p.getTextContent();
              p === n ? p === i ? (r.type !== "element" || s.type !== "element" || s.offset === r.offset) && (g = a < c ? g.slice(a, c) : g.slice(c, a)) : g = o ? g.slice(a) : g.slice(c) : p === i && (g = o ? g.slice(0, c) : g.slice(0, a)), l += g;
            } else (Px(p) || oB(p)) && (p !== i || !this.isCollapsed()) && (l += p.getTextContent());
          }
          return l;
        }
        applyDOMRange(t) {
          const n = X5(),
            r = n.getEditorState()._selection,
            s = p6u(t.startContainer, t.startOffset, t.endContainer, t.endOffset, n, r);
          if (s === null) return;
          const [o, a] = s;
          Uet(this.anchor, o.key, o.offset, o.type), Uet(this.focus, a.key, a.offset, a.type), this._cachedNodes = null;
        }
        clone() {
          const t = this.anchor,
            n = this.focus;
          return new OXm(cLe(t.key, t.offset, t.type), cLe(n.key, n.offset, n.type), this.format, this.style);
        }
        toggleFormat(t) {
          this.format = E6u(this.format, t, null), this.dirty = !0;
        }
        setStyle(t) {
          this.style = t, this.dirty = !0;
        }
        hasFormat(t) {
          const n = Qet[t];
          return (this.format & n) !== 0;
        }
        insertRawText(t) {
          const n = t.split(/(\r?\n|\t)/),
            i = [],
            r = n.length;
          for (let s = 0; s < r; s++) {
            const o = n[s];
            o === `
` || o === `\r
` ? i.push(hhe()) : o === "	" ? i.push(vte()) : i.push(q_(o));
          }
          this.insertNodes(i);
        }
        insertText(t) {
          const n = this.anchor,
            i = this.focus,
            r = this.isCollapsed() || n.isBefore(i),
            s = this.format,
            o = this.style;
          r && n.type === "element" ? a6u(n, i, s, o) : !r && i.type === "element" && a6u(i, n, s, o);
          const a = this.getNodes(),
            c = a.length,
            l = r ? n : i,
            u = r ? i : n,
            h = l.offset,
            p = u.offset;
          let g = a[0];
          _l(g) || Sp(!1, "insertText: first node is not a text node");
          const v = g.getTextContent().length,
            b = g.getParentOrThrow(),
            y = c - 1;
          let w = a[y];
          if (this.isCollapsed() && h === v && (g.isSegmented() || g.isToken() || !g.canInsertTextAfter() || !b.canInsertTextAfter() && g.getNextSibling() === null)) {
            let E = g.getNextSibling();
            if ((!_l(E) || !E.canInsertTextBefore() || hZs(E)) && (E = q_(), E.setFormat(s), b.canInsertTextAfter() ? g.insertAfter(E) : b.insertAfter(E)), E.select(0, 0), g = E, t !== "") {
              this.insertText(t);
              return;
            }
          } else if (this.isCollapsed() && h === 0 && (g.isSegmented() || g.isToken() || !g.canInsertTextBefore() || !b.canInsertTextBefore() && g.getPreviousSibling() === null)) {
            let E = g.getPreviousSibling();
            if ((!_l(E) || hZs(E)) && (E = q_(), E.setFormat(s), b.canInsertTextBefore() ? g.insertBefore(E) : b.insertBefore(E)), E.select(), g = E, t !== "") {
              this.insertText(t);
              return;
            }
          } else if (g.isSegmented() && h !== v) {
            const E = q_(g.getTextContent());
            E.setFormat(s), g.replace(E), g = E;
          } else if (!this.isCollapsed() && t !== "") {
            const E = w.getParent();
            if (!b.canInsertTextBefore() || !b.canInsertTextAfter() || Yc(E) && (!E.canInsertTextBefore() || !E.canInsertTextAfter())) {
              this.insertText(""), h6u(this.anchor, this.focus, null), this.insertText(t);
              return;
            }
          }
          if (c === 1) {
            if (g.isToken()) {
              const M = q_(t);
              M.select(), g.replace(M);
              return;
            }
            const E = g.getFormat(),
              x = g.getStyle();
            if (h === p && (E !== s || x !== o)) if (g.getTextContent() === "") g.setFormat(s), g.setStyle(o);else {
              const M = q_(t);
              if (M.setFormat(s), M.setStyle(o), M.select(), h === 0) g.insertBefore(M, !1);else {
                const [D] = g.splitText(h);
                D.insertAfter(M, !1);
              }
              M.isComposing() && this.anchor.type === "text" && (this.anchor.offset -= t.length);
              return;
            }
            const A = p - h;
            g = g.spliceText(h, A, t, !0), g.getTextContent() === "" ? g.remove() : this.anchor.type === "text" && (g.isComposing() ? this.anchor.offset -= t.length : (this.format = E, this.style = x));
          } else {
            const E = new Set([...g.getParentKeys(), ...w.getParentKeys()]),
              x = Yc(g) ? g : g.getParentOrThrow();
            let A = Yc(w) ? w : w.getParentOrThrow(),
              M = w;
            if (!x.is(A) && A.isInline()) do M = A, A = A.getParentOrThrow(); while (A.isInline());
            if (u.type === "text" && (p !== 0 || w.getTextContent() === "") || u.type === "element" && w.getIndexWithinParent() < p) {
              if (_l(w) && !w.isToken() && p !== w.getTextContentSize()) {
                if (w.isSegmented()) {
                  const H = q_(w.getTextContent());
                  w.replace(H), w = H;
                }
                w = w.spliceText(0, p, ""), E.add(w.__key);
              } else {
                const H = w.getParentOrThrow();
                !H.canBeEmpty() && H.getChildrenSize() === 1 ? H.remove() : w.remove();
              }
            } else E.add(w.__key);
            const D = A.getChildren(),
              L = new Set(a),
              O = x.is(A),
              F = x.isInline() && g.getNextSibling() === null ? x : g;
            for (let H = D.length - 1; H >= 0; H--) {
              const B = D[H];
              if (B.is(g) || Yc(B) && B.isParentOf(g)) break;
              B.isAttached() && (!L.has(B) || B.is(M) ? O || F.insertAfter(B, !1) : B.remove());
            }
            if (!O) {
              let H = A,
                B = null;
              for (; H !== null;) {
                const G = H.getChildren(),
                  j = G.length;
                (j === 0 || G[j - 1].is(B)) && (E.delete(H.__key), B = H), H = H.getParent();
              }
            }
            if (!g.isToken()) g = g.spliceText(h, v - h, t, !0), g.getTextContent() === "" ? g.remove() : g.isComposing() && this.anchor.type === "text" && (this.anchor.offset -= t.length);else if (h === v) g.select();else {
              const H = q_(t);
              H.select(), g.replace(H);
            }
            for (let H = 1; H < c; H++) {
              const B = a[H],
                G = B.__key;
              E.has(G) || B.remove();
            }
          }
        }
        removeText() {
          this.insertText("");
        }
        formatText(t) {
          if (this.isCollapsed()) {
            this.toggleFormat(t), rZ(null);
            return;
          }
          const n = this.getNodes(),
            i = [];
          for (const w of n) _l(w) && i.push(w);
          const r = i.length;
          if (r === 0) {
            this.toggleFormat(t), rZ(null);
            return;
          }
          const s = this.anchor,
            o = this.focus,
            a = this.isBackward(),
            c = a ? o : s,
            l = a ? s : o;
          let u = 0,
            h = i[0],
            p = c.type === "element" ? 0 : c.offset;
          if (c.type === "text" && p === h.getTextContentSize() && (u = 1, h = i[1], p = 0), h == null) return;
          const g = h.getFormatFlags(t, null),
            f = r - 1;
          let v = i[f];
          const b = l.type === "text" ? l.offset : v.getTextContentSize();
          if (h.is(v)) {
            if (p === b) return;
            if (p === 0 && b === h.getTextContentSize()) h.setFormat(g);else {
              const w = h.splitText(p, b),
                E = p === 0 ? w[0] : w[1];
              E.setFormat(g), c.type === "text" && c.set(E.__key, 0, "text"), l.type === "text" && l.set(E.__key, b - p, "text");
            }
            this.format = g;
            return;
          }
          p !== 0 && ([, h] = h.splitText(p), p = 0), h.setFormat(g);
          const y = v.getFormatFlags(t, g);
          b > 0 && (b !== v.getTextContentSize() && ([v] = v.splitText(b)), v.setFormat(y));
          for (let w = u + 1; w < f; w++) {
            const E = i[w];
            if (!E.isToken()) {
              const x = E.getFormatFlags(t, y);
              E.setFormat(x);
            }
          }
          c.type === "text" && c.set(h.__key, p, "text"), l.type === "text" && l.set(v.__key, b, "text"), this.format = g | y;
        }
        insertNodes(t, n) {
          if (!this.isCollapsed()) {
            const f = this.isBackward() ? this.anchor : this.focus,
              v = f.getNode().getNextSibling(),
              b = v ? v.getKey() : null,
              y = f.getNode().getPreviousSibling(),
              w = y ? y.getKey() : null;
            if (this.removeText(), this.isCollapsed() && this.focus.type === "element") {
              let E;
              this.focus.key === b && this.focus.offset === 0 ? (E = q_(), this.focus.getNode().insertBefore(E)) : this.focus.key === w && this.focus.offset === this.focus.getNode().getChildrenSize() && (E = q_(), this.focus.getNode().insertAfter(E)), E && (this.focus.set(E.__key, 0, "text"), this.anchor.set(E.__key, 0, "text"));
            }
          }
          const i = this.anchor,
            r = i.offset,
            s = i.getNode();
          let o = s;
          if (i.type === "element") {
            const f = i.getNode(),
              v = f.getChildAtIndex(r - 1);
            v === null ? o = f : o = v;
          }
          const a = [],
            c = s.getNextSiblings(),
            l = fte(s) ? null : s.getTopLevelElementOrThrow();
          if (_l(s)) {
            const v = s.getTextContent().length;
            if (r === 0 && v !== 0) {
              const b = s.getPreviousSibling();
              b !== null ? o = b : o = s.getParentOrThrow(), a.push(s);
            } else if (r === v) o = s;else {
              if (s.isToken()) return !1;
              {
                let b;
                [o, b] = s.splitText(r), a.push(b);
              }
            }
          }
          const u = o;
          a.push(...c);
          const h = t[0];
          let p = !1,
            g = null;
          for (let f = 0; f < t.length; f++) {
            const v = t[f];
            if (!fte(o) && !Px(o) && Yc(v) && !v.isInline()) {
              if (v.is(h)) {
                if (Yc(o) && o.isEmpty() && o.canReplaceWith(v)) {
                  o.replace(v), o = v, p = !0;
                  continue;
                }
                const b = v.getFirstDescendant();
                if (pZs(b)) {
                  let y = b.getParentOrThrow();
                  for (; y.isInline();) y = y.getParentOrThrow();
                  const w = y.getChildren(),
                    E = w.length;
                  if (Yc(o)) {
                    let x = o.getFirstChild();
                    for (let A = 0; A < E; A++) {
                      const M = w[A];
                      x === null ? o.append(M) : x.insertAfter(M), x = M;
                    }
                  } else {
                    for (let x = E - 1; x >= 0; x--) o.insertAfter(w[x]);
                    o = o.getParentOrThrow();
                  }
                  if (g = w[E - 1], y.remove(), p = !0, y.is(v)) continue;
                }
              }
              _l(o) && (l === null && Sp(!1, "insertNode: topLevelElement is root node"), o = l);
            } else p && !Yc(v) && !Px(v) && fte(o.getParent()) && Sp(!1, "insertNodes: cannot insert a non-element into a root node");
            if (p = !1, Yc(o) && !o.isInline()) {
              if (g = v, Px(v) && !v.isInline()) o = o.insertAfter(v, !1);else if (Yc(v)) {
                if (!v.canBeEmpty() && v.isEmpty()) continue;
                if (sZ(o)) {
                  const b = o.getChildAtIndex(r);
                  b !== null ? b.insertBefore(v) : o.append(v), o = v;
                } else v.isInline() ? (o.append(v), o = v) : o = o.insertAfter(v, !1);
              } else {
                const b = o.getFirstChild();
                b !== null ? b.insertBefore(v) : o.append(v), o = v;
              }
            } else if (!Yc(v) || Yc(v) && v.isInline() || Px(o) && !o.isInline()) {
              if (g = v, kc(this) && Px(v) && (Yc(o) || _l(o)) && !v.isInline()) {
                let b, y;
                if (_l(o)) {
                  b = o.getParentOrThrow();
                  const [E] = o.splitText(r);
                  y = E.getIndexWithinParent() + 1;
                } else b = o, y = r;
                const [, w] = $6u(b, y);
                o = w.insertBefore(v);
              } else o = o.insertAfter(v, !1);
            } else {
              const b = o.getParentOrThrow();
              oB(o) && o.remove(), o = b, f--;
              continue;
            }
          }
          if (n) if (_l(u)) u.select();else {
            const f = o.getPreviousSibling();
            if (_l(f)) f.select();else {
              const v = o.getIndexWithinParent();
              o.getParentOrThrow().select(v, v);
            }
          }
          if (Yc(o)) {
            const f = _l(g) ? g : Yc(g) && g.isInline() ? g.getLastDescendant() : o.getLastDescendant();
            if (n || (f === null ? o.select() : _l(f) ? f.getTextContent() === "" ? f.selectPrevious() : f.select() : f.selectNext()), a.length !== 0) {
              const v = o;
              for (let b = a.length - 1; b >= 0; b--) {
                const y = a[b],
                  w = y.getParentOrThrow();
                if (Yc(o) && !oZs(y) && !(Px(y) && (!y.isInline() || y.isIsolated()))) v === o ? o.append(y) : o.insertBefore(y), o = y;else if (!Yc(o) && !oZs(y)) o.insertBefore(y), o = y;else if (Yc(y) && !y.canInsertAfter(o)) {
                  const E = w.constructor.clone(w);
                  Yc(E) || Sp(!1, "insertNodes: cloned parent clone is not an element"), E.append(y), o.insertAfter(E);
                } else o.insertAfter(y);
                w.isEmpty() && !w.canBeEmpty() && w.remove();
              }
            }
          } else if (!n) if (_l(o)) o.select();else {
            const f = o.getParentOrThrow(),
              v = o.getIndexWithinParent() + 1;
            f.select(v, v);
          }
          return !0;
        }
        insertParagraph() {
          this.isCollapsed() || this.removeText();
          const t = this.anchor,
            n = t.offset;
          let i,
            r = [],
            s = [];
          if (t.type === "text") {
            const c = t.getNode();
            r = c.getNextSiblings().reverse(), i = c.getParentOrThrow();
            const l = i.isInline(),
              u = l ? i.getTextContentSize() : c.getTextContentSize();
            if (n === 0) r.push(c);else if (l && (s = i.getNextSiblings()), n !== u && (!l || n !== c.getTextContentSize())) {
              const [, h] = c.splitText(n);
              r.push(h);
            }
          } else {
            if (i = t.getNode(), fte(i)) {
              const c = Lx(),
                l = i.getChildAtIndex(n);
              c.select(), l !== null ? l.insertBefore(c, !1) : i.append(c);
              return;
            }
            r = i.getChildren().slice(n).reverse();
          }
          const o = r.length;
          if (n === 0 && o > 0 && i.isInline()) {
            const c = i.getParentOrThrow(),
              l = c.insertNewAfter(this, !1);
            if (Yc(l)) {
              const u = c.getChildren();
              for (let h = 0; h < u.length; h++) l.append(u[h]);
            }
            return;
          }
          const a = i.insertNewAfter(this, !1);
          if (a === null) this.insertLineBreak();else if (Yc(a)) {
            const c = i.getFirstChild();
            if (n === 0 && (i.is(t.getNode()) || c && c.is(t.getNode())) && o > 0) {
              i.insertBefore(a);
              return;
            }
            let u = null;
            const h = s.length,
              p = a.getParentOrThrow();
            if (h > 0) for (let g = 0; g < h; g++) {
              const f = s[g];
              p.append(f);
            }
            if (o !== 0) for (let g = 0; g < o; g++) {
              const f = r[g];
              u === null ? a.append(f) : u.insertBefore(f), u = f;
            }
            !a.canBeEmpty() && a.getChildrenSize() === 0 ? (a.selectPrevious(), a.remove()) : a.selectStart();
          }
        }
        insertLineBreak(t) {
          const n = hhe(),
            i = this.anchor;
          if (i.type === "element") {
            const r = i.getNode();
            sZ(r) && this.insertParagraph();
          }
          t ? this.insertNodes([n], !0) : this.insertNodes([n]) && n.selectNext(0, 0);
        }
        getCharacterOffsets() {
          return YHi(this);
        }
        extract() {
          const t = this.getNodes(),
            n = t.length,
            i = n - 1,
            r = this.anchor,
            s = this.focus;
          let o = t[0],
            a = t[i];
          const [c, l] = YHi(this);
          if (n === 0) return [];
          if (n === 1) {
            if (_l(o) && !this.isCollapsed()) {
              const h = c > l ? l : c,
                p = c > l ? c : l,
                g = o.splitText(h, p),
                f = h === 0 ? g[0] : g[1];
              return f != null ? [f] : [];
            }
            return [o];
          }
          const u = r.isBefore(s);
          if (_l(o)) {
            const h = u ? c : l;
            h === o.getTextContentSize() ? t.shift() : h !== 0 && ([, o] = o.splitText(h), t[0] = o);
          }
          if (_l(a)) {
            const p = a.getTextContent().length,
              g = u ? l : c;
            g === 0 ? t.pop() : g !== p && ([a] = a.splitText(g), t[i] = a);
          }
          return t;
        }
        modify(t, n, i) {
          const r = this.focus,
            s = this.anchor,
            o = t === "move",
            a = HLn(r, n);
          if (Px(a) && !a.isIsolated()) {
            if (o && a.isKeyboardSelectable()) {
              const g = cZs();
              g.add(a.__key), yoe(g);
              return;
            }
            const p = n ? a.getPreviousSibling() : a.getNextSibling();
            if (_l(p)) {
              const g = p.__key,
                f = n ? p.getTextContent().length : 0;
              r.set(g, f, "text"), o && s.set(g, f, "text");
              return;
            } else {
              const g = a.getParentOrThrow();
              let f, v;
              Yc(p) ? (v = p.__key, f = n ? p.getChildrenSize() : 0) : (f = a.getIndexWithinParent(), v = g.__key, n || f++), r.set(v, f, "element"), o && s.set(v, f, "element");
              return;
            }
          }
          const c = X5(),
            l = u8e(c);
          if (!l) return;
          const u = c._blockCursorElement,
            h = c._rootElement;
          if (h !== null && u !== null && Yc(a) && !a.isInline() && !a.canBeEmpty() && TZs(u, c, h), v$v(l, t, n ? "backward" : "forward", i), l.rangeCount > 0) {
            const p = l.getRangeAt(0),
              g = this.anchor.getNode(),
              f = sZ(g) ? g : SHv(g);
            if (this.applyDOMRange(p), this.dirty = !0, !o) {
              const v = this.getNodes(),
                b = [];
              let y = !1;
              for (let w = 0; w < v.length; w++) {
                const E = v[w];
                kZs(E, f) ? b.push(E) : y = !0;
              }
              if (y && b.length > 0) if (n) {
                const w = b[0];
                Yc(w) ? w.selectStart() : w.getParentOrThrow().selectStart();
              } else {
                const w = b[b.length - 1];
                Yc(w) ? w.selectEnd() : w.getParentOrThrow().selectEnd();
              }
              (l.anchorNode !== p.startContainer || l.anchorOffset !== p.startOffset) && f$v(this);
            }
          }
        }
        deleteCharacter(t) {
          const n = this.isCollapsed();
          if (this.isCollapsed()) {
            const i = this.anchor,
              r = this.focus;
            let s = i.getNode();
            if (!t && (i.type === "element" && Yc(s) && i.offset === s.getChildrenSize() || i.type === "text" && i.offset === s.getTextContentSize())) {
              const a = s.getParent(),
                c = s.getNextSibling() || (a === null ? null : a.getNextSibling());
              if (Yc(c) && c.isShadowRoot()) return;
            }
            const o = HLn(r, t);
            if (Px(o) && !o.isIsolated()) {
              if (o.isKeyboardSelectable() && Yc(s) && s.getChildrenSize() === 0) {
                s.remove();
                const a = cZs();
                a.add(o.__key), yoe(a);
              } else o.remove(), X5().dispatchCommand(YLn, void 0);
              return;
            } else if (!t && Yc(o) && Yc(s) && s.isEmpty()) {
              s.remove(), o.selectStart();
              return;
            }
            if (this.modify("extend", t, "character"), this.isCollapsed()) {
              if (t && i.offset === 0 && (i.type === "element" ? i.getNode() : i.getNode().getParentOrThrow()).collapseAtStart(this)) return;
            } else {
              const a = r.type === "text" ? r.getNode() : null;
              if (s = i.type === "text" ? i.getNode() : null, a !== null && a.isSegmented()) {
                const c = r.offset,
                  l = a.getTextContentSize();
                if (a.is(s) || t && c !== l || !t && c !== 0) {
                  l6u(a, t, c);
                  return;
                }
              } else if (s !== null && s.isSegmented()) {
                const c = i.offset,
                  l = s.getTextContentSize();
                if (s.is(a) || t && c !== 0 || !t && c !== l) {
                  l6u(s, t, c);
                  return;
                }
              }
              _$v(this, t);
            }
          }
          if (this.removeText(), t && !n && this.isCollapsed() && this.anchor.type === "element" && this.anchor.offset === 0) {
            const i = this.anchor.getNode();
            i.isEmpty() && sZ(i.getParent()) && i.getIndexWithinParent() === 0 && i.collapseAtStart(this);
          }
        }
        deleteLine(t) {
          this.isCollapsed() && (this.anchor.type === "text" && this.modify("extend", t, "lineboundary"), (t ? this.focus : this.anchor).offset === 0 && this.modify("extend", t, "character")), this.removeText();
        }
        deleteWord(t) {
          this.isCollapsed() && this.modify("extend", t, "word"), this.removeText();
        }
      }, Y$ = null, X$ = null, bte = !1, mWi = !1, KLn = 0, UZs = {
        characterData: !0,
        childList: !0,
        subtree: !0
      }, Z6u = 1, NHv = Array.isArray, Q6u = typeof queueMicrotask == "function" ? queueMicrotask : e => {
        Promise.resolve().then(e);
      }, YLn = ku("SELECTION_CHANGE_COMMAND"), gWi = ku("CLICK_COMMAND"), ube = ku("DELETE_CHARACTER_COMMAND"), h8e = ku("INSERT_LINE_BREAK_COMMAND"), mwt = ku("INSERT_PARAGRAPH_COMMAND"), Vet = ku("CONTROLLED_TEXT_INSERTION_COMMAND"), qet = ku("PASTE_COMMAND"), XLn = ku("REMOVE_TEXT_COMMAND"), p8e = ku("DELETE_WORD_COMMAND"), zet = ku("DELETE_LINE_COMMAND"), m8e = ku("FORMAT_TEXT_COMMAND"), Ket = ku("UNDO_COMMAND"), Yet = ku("REDO_COMMAND"), g8e = ku("KEYDOWN_COMMAND"), ZLn = ku("KEY_ARROW_RIGHT_COMMAND"), $Zs = ku("MOVE_TO_END"), QLn = ku("KEY_ARROW_LEFT_COMMAND"), HZs = ku("MOVE_TO_START"), f8e = ku("KEY_ARROW_UP_COMMAND"), v8e = ku("KEY_ARROW_DOWN_COMMAND"), J6u = ku("KEY_COMMAND_ARROW_DOWN_COMMAND"), e4u = ku("KEY_COMMAND_ARROW_UP_COMMAND"), t4u = ku("KEY_COMMAND_ARROW_LEFT_COMMAND"), n4u = ku("KEY_COMMAND_ARROW_RIGHT_COMMAND"), pLe = ku("KEY_ENTER_COMMAND"), WZs = ku("KEY_SPACE_COMMAND"), sGt = ku("KEY_BACKSPACE_COMMAND"), Q1e = ku("KEY_ESCAPE_COMMAND"), JLn = ku("KEY_DELETE_COMMAND"), GZs = ku("KEY_ALT_ARROW_UP_COMMAND"), jZs = ku("KEY_ALT_ARROW_DOWN_COMMAND"), _8e = ku("KEY_COMMAND_ENTER_COMMAND"), i4u = ku("KEY_COMMAND_ABORT_COMMAND"), r4u = ku("KEY_COMMAND_K_COMMAND"), s4u = ku("KEY_COMMAND_Y_COMMAND"), o4u = ku("KEY_COMMAND_D_COMMAND"), a4u = ku("KEY_COMMAND_E_COMMAND"), c4u = ku("KEY_COMMAND_C_COMMAND"), l4u = ku("KEY_COMMAND_H_COMMAND"), u4u = ku("KEY_COMMAND_1_COMMAND"), d4u = ku("KEY_COMMAND_2_COMMAND"), h4u = ku("KEY_COMMAND_3_COMMAND"), p4u = ku("KEY_COMMAND_4_COMMAND"), m4u = ku("KEY_COMMAND_5_COMMAND"), g4u = ku("KEY_COMMAND_6_COMMAND"), f4u = ku("KEY_COMMAND_7_COMMAND"), v4u = ku("KEY_COMMAND_8_COMMAND"), _4u = ku("KEY_COMMAND_9_COMMAND"), b4u = ku("KEY_COMMAND_0_COMMAND"), y4u = ku("KEY_COMMAND_SHIFT_K_COMMAND"), S4u = ku("KEY_COMMAND_SHIFT_D_COMMAND"), k4u = ku("KEY_COMMAND_SHIFT_S_COMMAND"), w4u = ku("KEY_COMMAND_S_COMMAND"), C4u = ku("KEY_COMMAND_J_COMMAND"), T4u = ku("KEY_COMMAND_Y_COMMAND"), E4u = ku("KEY_COMMAND_U_COMMAND"), I4u = ku("KEY_COMMAND_I_COMMAND"), x4u = ku("KEY_COMMAND_L_COMMAND"), OHv = ku("KEY_COMMAND_Z_COMMAND"), A4u = ku("KEY_COMMAND_T_COMMAND"), R4u = ku("KEY_COMMAND_P_COMMAND"), M4u = ku("KEY_COMMAND_B_COMMAND"), D4u = ku("KEY_COMMAND_A_COMMAND"), FHv = ku("KEY_COMMAND_SHIFT_Z_COMMAND"), VZs = ku("KEY_COMMAND_N_COMMAND"), P4u = ku("KEY_COMMAND_M_COMMAND"), L4u = ku("KEY_COMMAND_G_COMMAND"), N4u = ku("KEY_COMMAND_W_COMMAND"), qZs = ku("KEY_COMMAND_R_COMMAND"), zZs = ku("KEY_COMMAND_V_COMMAND"), O4u = ku("KEY_COMMAND_SLASH_COMMAND"), KZs = ku("KEY_COMMAND_DOT_COMMAND"), F4u = ku("KEY_COMMAND_SHIFT_SLASH_COMMAND"), fWi = ku("KEY_BACKSPACE_DELETE_COMMAND"), B4u = ku("KEY_COMMAND_LEFT_BRACKET_COMMAND"), U4u = ku("KEY_COMMAND_RIGHT_BRACKET_COMMAND"), b8e = ku("KEY_TAB_COMMAND"), $4u = ku("KEY_ALT_COMMAND"), YZs = ku("KEY_ALT_UP_COMMAND"), H4u = ku("KEY_COMMAND_COMMAND"), W4u = ku("KEY_COMMAND_UP_COMMAND"), G4u = ku("KEY_ALT_1_COMMAND"), j4u = ku("KEY_ALT_2_COMMAND"), V4u = ku("KEY_ALT_3_COMMAND"), q4u = ku("KEY_ALT_4_COMMAND"), z4u = ku("KEY_ALT_5_COMMAND"), BHv = ku("KEY_COMMAND_ESCAPE_COMMAND"), K4u = ku("KEY_SHIFT_DOWN_COMMAND"), Y4u = ku("KEY_SHIFT_UP_COMMAND"), eNn = ku("INSERT_TAB_COMMAND"), y8e = ku("INDENT_CONTENT_COMMAND"), Xet = ku("OUTDENT_CONTENT_COMMAND"), oGt = ku("DROP_COMMAND"), X4u = ku("FORMAT_ELEMENT_COMMAND"), vWi = ku("DRAGSTART_COMMAND"), _Wi = ku("DRAGOVER_COMMAND"), Z4u = ku("DRAGEND_COMMAND"), gwt = ku("COPY_COMMAND"), fwt = ku("CUT_COMMAND"), XZs = ku("CLEAR_EDITOR_COMMAND"), bWi = ku("CLEAR_HISTORY_COMMAND"), vwt = ku("CAN_REDO_COMMAND"), _wt = ku("CAN_UNDO_COMMAND"), tNn = ku("FOCUS_COMMAND"), yWi = ku("BLUR_COMMAND"), Q4u = ku("KEY_MODIFIER_COMMAND"), aGt = 1, mLe = 3, Zet = 0, ZZs = 1, bwt = 2, QZs = 0, SWi = 1, kWi = 2, wWi = 1, CWi = 2, nNn = 4, iNn = 8, TWi = 16, EWi = 32, IWi = 64, xWi = 128, J4u = wWi | CWi | nNn | iNn | TWi | EWi | IWi | xWi, AWi = 1, rNn = 2, RWi = 1, MWi = 2, DWi = 3, PWi = 4, LWi = 5, NWi = 6, JZs = "\xA0", eUu = "\u200B", sNn = KWt || YWt || XWt ? JZs : eUu, gLe = `

`, tUu = Bet ? JZs : sNn, eQs = "\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC", tQs = "A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF", nUu = new RegExp("^[^" + tQs + "]*[" + eQs + "]"), iUu = new RegExp("^[^" + eQs + "]*[" + tQs + "]"), Qet = {
        bold: wWi,
        code: TWi,
        highlight: xWi,
        italic: CWi,
        strikethrough: nNn,
        subscript: EWi,
        superscript: IWi,
        underline: iNn
      }, rUu = {
        directionless: AWi,
        unmergeable: rNn
      }, nQs = {
        center: MWi,
        end: NWi,
        justify: PWi,
        left: RWi,
        right: DWi,
        start: LWi
      }, sUu = {
        [MWi]: "center",
        [NWi]: "end",
        [PWi]: "justify",
        [RWi]: "left",
        [DWi]: "right",
        [LWi]: "start"
      }, oUu = {
        normal: QZs,
        segmented: kWi,
        token: SWi
      }, aUu = {
        [QZs]: "normal",
        [kWi]: "segmented",
        [SWi]: "token"
      }