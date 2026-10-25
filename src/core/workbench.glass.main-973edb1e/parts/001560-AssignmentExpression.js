KEn = class udy {
        constructor(e, n, i, r) {
          this.anchor = e, this.focus = n, this.dirty = !1, this.format = i, this.style = r, this._cachedNodes = null, e._selection = this, n._selection = this;
        }
        is(e) {
          return Pc(e) ? this.anchor.is(e.anchor) && this.focus.is(e.focus) && this.format === e.format && this.style === e.style : !1;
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
          const e = this._cachedNodes;
          if (e !== null) return e;
          const n = this.anchor,
            i = this.focus,
            r = n.isBefore(i),
            s = r ? n : i,
            o = r ? i : n;
          let a = s.getNode(),
            l = o.getNode();
          const c = s.offset,
            u = o.offset;
          if (Kc(a)) {
            const h = a.getDescendantByIndex(c);
            a = h ?? a;
          }
          if (Kc(l)) {
            let h = l.getDescendantByIndex(u);
            h !== null && h !== a && l.getChildAtIndex(u) === h && (h = h.getPreviousSibling()), l = h ?? l;
          }
          let d;
          return a.is(l) ? Kc(a) && a.getChildrenSize() > 0 ? d = [] : d = [a] : d = a.getNodesBetween(l), HEn() || (this._cachedNodes = d), d;
        }
        setTextNodeRange(e, n, i, r) {
          _Ct(this.anchor, e.__key, n, "text"), _Ct(this.focus, i.__key, r, "text"), this._cachedNodes = null, this.dirty = !0;
        }
        getTextContent() {
          const e = this.getNodes();
          if (e.length === 0) return "";
          const n = e[0],
            i = e[e.length - 1],
            r = this.anchor,
            s = this.focus,
            o = r.isBefore(s),
            [a, l] = sQr(this);
          let c = "",
            u = !0;
          for (let d = 0; d < e.length; d++) {
            const h = e[d];
            if (Kc(h) && !h.isInline()) u || (c += `
`), h.isEmpty() ? u = !1 : u = !0;else if (u = !1, Au(h)) {
              let p = h.getTextContent();
              h === n ? h === i ? (r.type !== "element" || s.type !== "element" || s.offset === r.offset) && (p = a < l ? p.slice(a, l) : p.slice(l, a)) : p = o ? p.slice(a) : p.slice(l) : h === i && (p = o ? p.slice(0, l) : p.slice(0, a)), c += p;
            } else (CM(h) || iU(h)) && (h !== i || !this.isCollapsed()) && (c += h.getTextContent());
          }
          return c;
        }
        applyDOMRange(e) {
          const n = h$(),
            r = n.getEditorState()._selection,
            s = Iem(e.startContainer, e.startOffset, e.endContainer, e.endOffset, n, r);
          if (s === null) return;
          const [o, a] = s;
          _Ct(this.anchor, o.key, o.offset, o.type), _Ct(this.focus, a.key, a.offset, a.type), this._cachedNodes = null;
        }
        clone() {
          const e = this.anchor,
            n = this.focus;
          return new udy(cqe(e.key, e.offset, e.type), cqe(n.key, n.offset, n.type), this.format, this.style);
        }
        toggleFormat(e) {
          this.format = jem(this.format, e, null), this.dirty = !0;
        }
        setStyle(e) {
          this.style = e, this.dirty = !0;
        }
        hasFormat(e) {
          const n = DCt[e];
          return (this.format & n) !== 0;
        }
        insertRawText(e) {
          const n = e.split(/(\r?\n|\t)/),
            i = [],
            r = n.length;
          for (let s = 0; s < r; s++) {
            const o = n[s];
            o === `
` || o === `\r
` ? i.push(iCe()) : o === "	" ? i.push(ppe()) : i.push(tS(o));
          }
          this.insertNodes(i);
        }
        insertText(e) {
          const n = this.anchor,
            i = this.focus,
            r = this.isCollapsed() || n.isBefore(i),
            s = this.format,
            o = this.style;
          r && n.type === "element" ? Sem(n, i, s, o) : !r && i.type === "element" && Sem(i, n, s, o);
          const a = this.getNodes(),
            l = a.length,
            c = r ? n : i,
            u = r ? i : n,
            d = c.offset,
            h = u.offset;
          let p = a[0];
          Au(p) || Tf(!1, "insertText: first node is not a text node");
          const g = p.getTextContent().length,
            _ = p.getParentOrThrow(),
            b = l - 1;
          let y = a[b];
          if (this.isCollapsed() && d === g && (p.isSegmented() || p.isToken() || !p.canInsertTextAfter() || !_.canInsertTextAfter() && p.getNextSibling() === null)) {
            let S = p.getNextSibling();
            if ((!Au(S) || !S.canInsertTextBefore() || mja(S)) && (S = tS(), S.setFormat(s), _.canInsertTextAfter() ? p.insertAfter(S) : _.insertAfter(S)), S.select(0, 0), p = S, e !== "") {
              this.insertText(e);
              return;
            }
          } else if (this.isCollapsed() && d === 0 && (p.isSegmented() || p.isToken() || !p.canInsertTextBefore() || !_.canInsertTextBefore() && p.getPreviousSibling() === null)) {
            let S = p.getPreviousSibling();
            if ((!Au(S) || mja(S)) && (S = tS(), S.setFormat(s), _.canInsertTextBefore() ? p.insertBefore(S) : _.insertBefore(S)), S.select(), p = S, e !== "") {
              this.insertText(e);
              return;
            }
          } else if (p.isSegmented() && d !== g) {
            const S = tS(p.getTextContent());
            S.setFormat(s), p.replace(S), p = S;
          } else if (!this.isCollapsed() && e !== "") {
            const S = y.getParent();
            if (!_.canInsertTextBefore() || !_.canInsertTextAfter() || Kc(S) && (!S.canInsertTextBefore() || !S.canInsertTextAfter())) {
              this.insertText(""), Eem(this.anchor, this.focus, null), this.insertText(e);
              return;
            }
          }
          if (l === 1) {
            if (p.isToken()) {
              const T = tS(e);
              T.select(), p.replace(T);
              return;
            }
            const S = p.getFormat(),
              k = p.getStyle();
            if (d === h && (S !== s || k !== o)) if (p.getTextContent() === "") p.setFormat(s), p.setStyle(o);else {
              const T = tS(e);
              if (T.setFormat(s), T.setStyle(o), T.select(), d === 0) p.insertBefore(T, !1);else {
                const [I] = p.splitText(d);
                I.insertAfter(T, !1);
              }
              T.isComposing() && this.anchor.type === "text" && (this.anchor.offset -= e.length);
              return;
            }
            const w = h - d;
            p = p.spliceText(d, w, e, !0), p.getTextContent() === "" ? p.remove() : this.anchor.type === "text" && (p.isComposing() ? this.anchor.offset -= e.length : (this.format = S, this.style = k));
          } else {
            const S = new Set([...p.getParentKeys(), ...y.getParentKeys()]),
              k = Kc(p) ? p : p.getParentOrThrow();
            let w = Kc(y) ? y : y.getParentOrThrow(),
              T = y;
            if (!k.is(w) && w.isInline()) do T = w, w = w.getParentOrThrow(); while (w.isInline());
            if (u.type === "text" && (h !== 0 || y.getTextContent() === "") || u.type === "element" && y.getIndexWithinParent() < h) {
              if (Au(y) && !y.isToken() && h !== y.getTextContentSize()) {
                if (y.isSegmented()) {
                  const N = tS(y.getTextContent());
                  y.replace(N), y = N;
                }
                y = y.spliceText(0, h, ""), S.add(y.__key);
              } else {
                const N = y.getParentOrThrow();
                !N.canBeEmpty() && N.getChildrenSize() === 1 ? N.remove() : y.remove();
              }
            } else S.add(y.__key);
            const I = w.getChildren(),
              A = new Set(a),
              P = k.is(w),
              M = k.isInline() && p.getNextSibling() === null ? k : p;
            for (let N = I.length - 1; N >= 0; N--) {
              const O = I[N];
              if (O.is(p) || Kc(O) && O.isParentOf(p)) break;
              O.isAttached() && (!A.has(O) || O.is(T) ? P || M.insertAfter(O, !1) : O.remove());
            }
            if (!P) {
              let N = w,
                O = null;
              for (; N !== null;) {
                const U = N.getChildren(),
                  j = U.length;
                (j === 0 || U[j - 1].is(O)) && (S.delete(N.__key), O = N), N = N.getParent();
              }
            }
            if (!p.isToken()) p = p.spliceText(d, g - d, e, !0), p.getTextContent() === "" ? p.remove() : p.isComposing() && this.anchor.type === "text" && (this.anchor.offset -= e.length);else if (d === g) p.select();else {
              const N = tS(e);
              N.select(), p.replace(N);
            }
            for (let N = 1; N < l; N++) {
              const O = a[N],
                U = O.__key;
              S.has(U) || O.remove();
            }
          }
        }
        removeText() {
          this.insertText("");
        }
        formatText(e) {
          if (this.isCollapsed()) {
            this.toggleFormat(e), Nae(null);
            return;
          }
          const n = this.getNodes(),
            i = [];
          for (const y of n) Au(y) && i.push(y);
          const r = i.length;
          if (r === 0) {
            this.toggleFormat(e), Nae(null);
            return;
          }
          const s = this.anchor,
            o = this.focus,
            a = this.isBackward(),
            l = a ? o : s,
            c = a ? s : o;
          let u = 0,
            d = i[0],
            h = l.type === "element" ? 0 : l.offset;
          if (l.type === "text" && h === d.getTextContentSize() && (u = 1, d = i[1], h = 0), d == null) return;
          const p = d.getFormatFlags(e, null),
            f = r - 1;
          let g = i[f];
          const _ = c.type === "text" ? c.offset : g.getTextContentSize();
          if (d.is(g)) {
            if (h === _) return;
            if (h === 0 && _ === d.getTextContentSize()) d.setFormat(p);else {
              const y = d.splitText(h, _),
                S = h === 0 ? y[0] : y[1];
              S.setFormat(p), l.type === "text" && l.set(S.__key, 0, "text"), c.type === "text" && c.set(S.__key, _ - h, "text");
            }
            this.format = p;
            return;
          }
          h !== 0 && ([, d] = d.splitText(h), h = 0), d.setFormat(p);
          const b = g.getFormatFlags(e, p);
          _ > 0 && (_ !== g.getTextContentSize() && ([g] = g.splitText(_)), g.setFormat(b));
          for (let y = u + 1; y < f; y++) {
            const S = i[y];
            if (!S.isToken()) {
              const k = S.getFormatFlags(e, b);
              S.setFormat(k);
            }
          }
          l.type === "text" && l.set(d.__key, h, "text"), c.type === "text" && c.set(g.__key, _, "text"), this.format = p | b;
        }
        insertNodes(e, n) {
          if (!this.isCollapsed()) {
            const f = this.isBackward() ? this.anchor : this.focus,
              g = f.getNode().getNextSibling(),
              _ = g ? g.getKey() : null,
              b = f.getNode().getPreviousSibling(),
              y = b ? b.getKey() : null;
            if (this.removeText(), this.isCollapsed() && this.focus.type === "element") {
              let S;
              this.focus.key === _ && this.focus.offset === 0 ? (S = tS(), this.focus.getNode().insertBefore(S)) : this.focus.key === y && this.focus.offset === this.focus.getNode().getChildrenSize() && (S = tS(), this.focus.getNode().insertAfter(S)), S && (this.focus.set(S.__key, 0, "text"), this.anchor.set(S.__key, 0, "text"));
            }
          }
          const i = this.anchor,
            r = i.offset,
            s = i.getNode();
          let o = s;
          if (i.type === "element") {
            const f = i.getNode(),
              g = f.getChildAtIndex(r - 1);
            g === null ? o = f : o = g;
          }
          const a = [],
            l = s.getNextSiblings(),
            c = hpe(s) ? null : s.getTopLevelElementOrThrow();
          if (Au(s)) {
            const g = s.getTextContent().length;
            if (r === 0 && g !== 0) {
              const _ = s.getPreviousSibling();
              _ !== null ? o = _ : o = s.getParentOrThrow(), a.push(s);
            } else if (r === g) o = s;else {
              if (s.isToken()) return !1;
              {
                let _;
                [o, _] = s.splitText(r), a.push(_);
              }
            }
          }
          const u = o;
          a.push(...l);
          const d = e[0];
          let h = !1,
            p = null;
          for (let f = 0; f < e.length; f++) {
            const g = e[f];
            if (!hpe(o) && !CM(o) && Kc(g) && !g.isInline()) {
              if (g.is(d)) {
                if (Kc(o) && o.isEmpty() && o.canReplaceWith(g)) {
                  o.replace(g), o = g, h = !0;
                  continue;
                }
                const _ = g.getFirstDescendant();
                if (fja(_)) {
                  let b = _.getParentOrThrow();
                  for (; b.isInline();) b = b.getParentOrThrow();
                  const y = b.getChildren(),
                    S = y.length;
                  if (Kc(o)) {
                    let k = o.getFirstChild();
                    for (let w = 0; w < S; w++) {
                      const T = y[w];
                      k === null ? o.append(T) : k.insertAfter(T), k = T;
                    }
                  } else {
                    for (let k = S - 1; k >= 0; k--) o.insertAfter(y[k]);
                    o = o.getParentOrThrow();
                  }
                  if (p = y[S - 1], b.remove(), h = !0, b.is(g)) continue;
                }
              }
              Au(o) && (c === null && Tf(!1, "insertNode: topLevelElement is root node"), o = c);
            } else h && !Kc(g) && !CM(g) && hpe(o.getParent()) && Tf(!1, "insertNodes: cannot insert a non-element into a root node");
            if (h = !1, Kc(o) && !o.isInline()) {
              if (p = g, CM(g) && !g.isInline()) o = o.insertAfter(g, !1);else if (Kc(g)) {
                if (!g.canBeEmpty() && g.isEmpty()) continue;
                if (Lae(o)) {
                  const _ = o.getChildAtIndex(r);
                  _ !== null ? _.insertBefore(g) : o.append(g), o = g;
                } else g.isInline() ? (o.append(g), o = g) : o = o.insertAfter(g, !1);
              } else {
                const _ = o.getFirstChild();
                _ !== null ? _.insertBefore(g) : o.append(g), o = g;
              }
            } else if (!Kc(g) || Kc(g) && g.isInline() || CM(o) && !o.isInline()) {
              if (p = g, Pc(this) && CM(g) && (Kc(o) || Au(o)) && !g.isInline()) {
                let _, b;
                if (Au(o)) {
                  _ = o.getParentOrThrow();
                  const [S] = o.splitText(r);
                  b = S.getIndexWithinParent() + 1;
                } else _ = o, b = r;
                const [, y] = etm(_, b);
                o = y.insertBefore(g);
              } else o = o.insertAfter(g, !1);
            } else {
              const _ = o.getParentOrThrow();
              iU(o) && o.remove(), o = _, f--;
              continue;
            }
          }
          if (n) if (Au(u)) u.select();else {
            const f = o.getPreviousSibling();
            if (Au(f)) f.select();else {
              const g = o.getIndexWithinParent();
              o.getParentOrThrow().select(g, g);
            }
          }
          if (Kc(o)) {
            const f = Au(p) ? p : Kc(p) && p.isInline() ? p.getLastDescendant() : o.getLastDescendant();
            if (n || (f === null ? o.select() : Au(f) ? f.getTextContent() === "" ? f.selectPrevious() : f.select() : f.selectNext()), a.length !== 0) {
              const g = o;
              for (let _ = a.length - 1; _ >= 0; _--) {
                const b = a[_],
                  y = b.getParentOrThrow();
                if (Kc(o) && !lja(b) && !(CM(b) && (!b.isInline() || b.isIsolated()))) g === o ? o.append(b) : o.insertBefore(b), o = b;else if (!Kc(o) && !lja(b)) o.insertBefore(b), o = b;else if (Kc(b) && !b.canInsertAfter(o)) {
                  const S = y.constructor.clone(y);
                  Kc(S) || Tf(!1, "insertNodes: cloned parent clone is not an element"), S.append(b), o.insertAfter(S);
                } else o.insertAfter(b);
                y.isEmpty() && !y.canBeEmpty() && y.remove();
              }
            }
          } else if (!n) if (Au(o)) o.select();else {
            const f = o.getParentOrThrow(),
              g = o.getIndexWithinParent() + 1;
            f.select(g, g);
          }
          return !0;
        }
        insertParagraph() {
          this.isCollapsed() || this.removeText();
          const e = this.anchor,
            n = e.offset;
          let i,
            r = [],
            s = [];
          if (e.type === "text") {
            const l = e.getNode();
            r = l.getNextSiblings().reverse(), i = l.getParentOrThrow();
            const c = i.isInline(),
              u = c ? i.getTextContentSize() : l.getTextContentSize();
            if (n === 0) r.push(l);else if (c && (s = i.getNextSiblings()), n !== u && (!c || n !== l.getTextContentSize())) {
              const [, d] = l.splitText(n);
              r.push(d);
            }
          } else {
            if (i = e.getNode(), hpe(i)) {
              const l = TM(),
                c = i.getChildAtIndex(n);
              l.select(), c !== null ? c.insertBefore(l, !1) : i.append(l);
              return;
            }
            r = i.getChildren().slice(n).reverse();
          }
          const o = r.length;
          if (n === 0 && o > 0 && i.isInline()) {
            const l = i.getParentOrThrow(),
              c = l.insertNewAfter(this, !1);
            if (Kc(c)) {
              const u = l.getChildren();
              for (let d = 0; d < u.length; d++) c.append(u[d]);
            }
            return;
          }
          const a = i.insertNewAfter(this, !1);
          if (a === null) this.insertLineBreak();else if (Kc(a)) {
            const l = i.getFirstChild();
            if (n === 0 && (i.is(e.getNode()) || l && l.is(e.getNode())) && o > 0) {
              i.insertBefore(a);
              return;
            }
            let u = null;
            const d = s.length,
              h = a.getParentOrThrow();
            if (d > 0) for (let p = 0; p < d; p++) {
              const f = s[p];
              h.append(f);
            }
            if (o !== 0) for (let p = 0; p < o; p++) {
              const f = r[p];
              u === null ? a.append(f) : u.insertBefore(f), u = f;
            }
            !a.canBeEmpty() && a.getChildrenSize() === 0 ? (a.selectPrevious(), a.remove()) : a.selectStart();
          }
        }
        insertLineBreak(e) {
          const n = iCe(),
            i = this.anchor;
          if (i.type === "element") {
            const r = i.getNode();
            Lae(r) && this.insertParagraph();
          }
          e ? this.insertNodes([n], !0) : this.insertNodes([n]) && n.selectNext(0, 0);
        }
        getCharacterOffsets() {
          return sQr(this);
        }
        extract() {
          const e = this.getNodes(),
            n = e.length,
            i = n - 1,
            r = this.anchor,
            s = this.focus;
          let o = e[0],
            a = e[i];
          const [l, c] = sQr(this);
          if (n === 0) return [];
          if (n === 1) {
            if (Au(o) && !this.isCollapsed()) {
              const d = l > c ? c : l,
                h = l > c ? l : c,
                p = o.splitText(d, h),
                f = d === 0 ? p[0] : p[1];
              return f != null ? [f] : [];
            }
            return [o];
          }
          const u = r.isBefore(s);
          if (Au(o)) {
            const d = u ? l : c;
            d === o.getTextContentSize() ? e.shift() : d !== 0 && ([, o] = o.splitText(d), e[0] = o);
          }
          if (Au(a)) {
            const h = a.getTextContent().length,
              p = u ? c : l;
            p === 0 ? e.pop() : p !== h && ([a] = a.splitText(p), e[i] = a);
          }
          return e;
        }
        modify(e, n, i) {
          const r = this.focus,
            s = this.anchor,
            o = e === "move",
            a = F0i(r, n);
          if (CM(a) && !a.isIsolated()) {
            if (o && a.isKeyboardSelectable()) {
              const p = uja();
              p.add(a.__key), rbe(p);
              return;
            }
            const h = n ? a.getPreviousSibling() : a.getNextSibling();
            if (Au(h)) {
              const p = h.__key,
                f = n ? h.getTextContent().length : 0;
              r.set(p, f, "text"), o && s.set(p, f, "text");
              return;
            } else {
              const p = a.getParentOrThrow();
              let f, g;
              Kc(h) ? (g = h.__key, f = n ? h.getChildrenSize() : 0) : (f = a.getIndexWithinParent(), g = p.__key, n || f++), r.set(g, f, "element"), o && s.set(g, f, "element");
              return;
            }
          }
          const l = h$(),
            c = kot(l);
          if (!c) return;
          const u = l._blockCursorElement,
            d = l._rootElement;
          if (d !== null && u !== null && Kc(a) && !a.isInline() && !a.canBeEmpty() && Ija(u, l, d), f_k(c, e, n ? "backward" : "forward", i), c.rangeCount > 0) {
            const h = c.getRangeAt(0),
              p = this.anchor.getNode(),
              f = Lae(p) ? p : bbk(p);
            if (this.applyDOMRange(h), this.dirty = !0, !o) {
              const g = this.getNodes(),
                _ = [];
              let b = !1;
              for (let y = 0; y < g.length; y++) {
                const S = g[y];
                Cja(S, f) ? _.push(S) : b = !0;
              }
              if (b && _.length > 0) if (n) {
                const y = _[0];
                Kc(y) ? y.selectStart() : y.getParentOrThrow().selectStart();
              } else {
                const y = _[_.length - 1];
                Kc(y) ? y.selectEnd() : y.getParentOrThrow().selectEnd();
              }
              (c.anchorNode !== h.startContainer || c.anchorOffset !== h.startOffset) && m_k(this);
            }
          }
        }
        deleteCharacter(e) {
          const n = this.isCollapsed();
          if (this.isCollapsed()) {
            const i = this.anchor,
              r = this.focus;
            let s = i.getNode();
            if (!e && (i.type === "element" && Kc(s) && i.offset === s.getChildrenSize() || i.type === "text" && i.offset === s.getTextContentSize())) {
              const a = s.getParent(),
                l = s.getNextSibling() || (a === null ? null : a.getNextSibling());
              if (Kc(l) && l.isShadowRoot()) return;
            }
            const o = F0i(r, e);
            if (CM(o) && !o.isIsolated()) {
              if (o.isKeyboardSelectable() && Kc(s) && s.getChildrenSize() === 0) {
                s.remove();
                const a = uja();
                a.add(o.__key), rbe(a);
              } else o.remove(), h$().dispatchCommand(q0i, void 0);
              return;
            } else if (!e && Kc(o) && Kc(s) && s.isEmpty()) {
              s.remove(), o.selectStart();
              return;
            }
            if (this.modify("extend", e, "character"), this.isCollapsed()) {
              if (e && i.offset === 0 && (i.type === "element" ? i.getNode() : i.getNode().getParentOrThrow()).collapseAtStart(this)) return;
            } else {
              const a = r.type === "text" ? r.getNode() : null;
              if (s = i.type === "text" ? i.getNode() : null, a !== null && a.isSegmented()) {
                const l = r.offset,
                  c = a.getTextContentSize();
                if (a.is(s) || e && l !== c || !e && l !== 0) {
                  wem(a, e, l);
                  return;
                }
              } else if (s !== null && s.isSegmented()) {
                const l = i.offset,
                  c = s.getTextContentSize();
                if (s.is(a) || e && l !== 0 || !e && l !== c) {
                  wem(s, e, l);
                  return;
                }
              }
              g_k(this, e);
            }
          }
          if (this.removeText(), e && !n && this.isCollapsed() && this.anchor.type === "element" && this.anchor.offset === 0) {
            const i = this.anchor.getNode();
            i.isEmpty() && Lae(i.getParent()) && i.getIndexWithinParent() === 0 && i.collapseAtStart(this);
          }
        }
        deleteLine(e) {
          this.isCollapsed() && (this.anchor.type === "text" && this.modify("extend", e, "lineboundary"), (e ? this.focus : this.anchor).offset === 0 && this.modify("extend", e, "character")), this.removeText();
        }
        deleteWord(e) {
          this.isCollapsed() && this.modify("extend", e, "word"), this.removeText();
        }
      }, aX = null, lX = null, fpe = !1, CQr = !1, G0i = 0, $ja = {
        characterData: !0,
        childList: !0,
        subtree: !0
      }, dtm = 1, Dbk = Array.isArray, htm = typeof queueMicrotask == "function" ? queueMicrotask : t => {
        Promise.resolve().then(t);
      }, q0i = Ud("SELECTION_CHANGE_COMMAND"), TQr = Ud("CLICK_COMMAND"), rPe = Ud("DELETE_CHARACTER_COMMAND"), Cot = Ud("INSERT_LINE_BREAK_COMMAND"), bqt = Ud("INSERT_PARAGRAPH_COMMAND"), CCt = Ud("CONTROLLED_TEXT_INSERTION_COMMAND"), TCt = Ud("PASTE_COMMAND"), z0i = Ud("REMOVE_TEXT_COMMAND"), Tot = Ud("DELETE_WORD_COMMAND"), ECt = Ud("DELETE_LINE_COMMAND"), Eot = Ud("FORMAT_TEXT_COMMAND"), ICt = Ud("UNDO_COMMAND"), xCt = Ud("REDO_COMMAND"), ACt = Ud("KEYDOWN_COMMAND"), V0i = Ud("KEY_ARROW_RIGHT_COMMAND"), Hja = Ud("MOVE_TO_END"), K0i = Ud("KEY_ARROW_LEFT_COMMAND"), Wja = Ud("MOVE_TO_START"), Iot = Ud("KEY_ARROW_UP_COMMAND"), xot = Ud("KEY_ARROW_DOWN_COMMAND"), ptm = Ud("KEY_COMMAND_ARROW_DOWN_COMMAND"), mtm = Ud("KEY_COMMAND_ARROW_UP_COMMAND"), ftm = Ud("KEY_COMMAND_ARROW_LEFT_COMMAND"), gtm = Ud("KEY_COMMAND_ARROW_RIGHT_COMMAND"), mqe = Ud("KEY_ENTER_COMMAND"), Gja = Ud("KEY_SPACE_COMMAND"), YEn = Ud("KEY_BACKSPACE_COMMAND"), fqe = Ud("KEY_ESCAPE_COMMAND"), Y0i = Ud("KEY_DELETE_COMMAND"), qja = Ud("KEY_ALT_ARROW_UP_COMMAND"), zja = Ud("KEY_ALT_ARROW_DOWN_COMMAND"), RCt = Ud("KEY_COMMAND_ENTER_COMMAND"), vtm = Ud("KEY_COMMAND_ABORT_COMMAND"), _tm = Ud("KEY_COMMAND_K_COMMAND"), btm = Ud("KEY_COMMAND_Y_COMMAND"), ytm = Ud("KEY_COMMAND_D_COMMAND"), Stm = Ud("KEY_COMMAND_E_COMMAND"), ktm = Ud("KEY_COMMAND_C_COMMAND"), wtm = Ud("KEY_COMMAND_H_COMMAND"), Ctm = Ud("KEY_COMMAND_1_COMMAND"), Ttm = Ud("KEY_COMMAND_2_COMMAND"), Etm = Ud("KEY_COMMAND_3_COMMAND"), Itm = Ud("KEY_COMMAND_4_COMMAND"), xtm = Ud("KEY_COMMAND_5_COMMAND"), Atm = Ud("KEY_COMMAND_6_COMMAND"), Rtm = Ud("KEY_COMMAND_7_COMMAND"), Ptm = Ud("KEY_COMMAND_8_COMMAND"), Mtm = Ud("KEY_COMMAND_9_COMMAND"), Dtm = Ud("KEY_COMMAND_0_COMMAND"), Ntm = Ud("KEY_COMMAND_SHIFT_K_COMMAND"), Ltm = Ud("KEY_COMMAND_SHIFT_D_COMMAND"), Otm = Ud("KEY_COMMAND_SHIFT_S_COMMAND"), Ftm = Ud("KEY_COMMAND_S_COMMAND"), Btm = Ud("KEY_COMMAND_J_COMMAND"), Utm = Ud("KEY_COMMAND_Y_COMMAND"), jtm = Ud("KEY_COMMAND_U_COMMAND"), $tm = Ud("KEY_COMMAND_I_COMMAND"), Htm = Ud("KEY_COMMAND_L_COMMAND"), Nbk = Ud("KEY_COMMAND_Z_COMMAND"), Wtm = Ud("KEY_COMMAND_T_COMMAND"), Gtm = Ud("KEY_COMMAND_P_COMMAND"), qtm = Ud("KEY_COMMAND_B_COMMAND"), ztm = Ud("KEY_COMMAND_A_COMMAND"), Lbk = Ud("KEY_COMMAND_SHIFT_Z_COMMAND"), Vja = Ud("KEY_COMMAND_N_COMMAND"), Vtm = Ud("KEY_COMMAND_M_COMMAND"), Ktm = Ud("KEY_COMMAND_G_COMMAND"), Ytm = Ud("KEY_COMMAND_W_COMMAND"), Kja = Ud("KEY_COMMAND_R_COMMAND"), Yja = Ud("KEY_COMMAND_V_COMMAND"), Xtm = Ud("KEY_COMMAND_SLASH_COMMAND"), Xja = Ud("KEY_COMMAND_DOT_COMMAND"), Qtm = Ud("KEY_COMMAND_SHIFT_SLASH_COMMAND"), Qja = Ud("KEY_BACKSPACE_DELETE_COMMAND"), Ztm = Ud("KEY_COMMAND_LEFT_BRACKET_COMMAND"), Jtm = Ud("KEY_COMMAND_RIGHT_BRACKET_COMMAND"), Aot = Ud("KEY_TAB_COMMAND"), enm = Ud("KEY_ALT_COMMAND"), Zja = Ud("KEY_ALT_UP_COMMAND"), tnm = Ud("KEY_COMMAND_COMMAND"), nnm = Ud("KEY_COMMAND_UP_COMMAND"), inm = Ud("KEY_ALT_1_COMMAND"), rnm = Ud("KEY_ALT_2_COMMAND"), snm = Ud("KEY_ALT_3_COMMAND"), onm = Ud("KEY_ALT_4_COMMAND"), anm = Ud("KEY_ALT_5_COMMAND"), Obk = Ud("KEY_COMMAND_ESCAPE_COMMAND"), lnm = Ud("KEY_SHIFT_DOWN_COMMAND"), cnm = Ud("KEY_SHIFT_UP_COMMAND"), X0i = Ud("INSERT_TAB_COMMAND"), Rot = Ud("INDENT_CONTENT_COMMAND"), PCt = Ud("OUTDENT_CONTENT_COMMAND"), XEn = Ud("DROP_COMMAND"), unm = Ud("FORMAT_ELEMENT_COMMAND"), EQr = Ud("DRAGSTART_COMMAND"), IQr = Ud("DRAGOVER_COMMAND"), dnm = Ud("DRAGEND_COMMAND"), yqt = Ud("COPY_COMMAND"), Sqt = Ud("CUT_COMMAND"), Jja = Ud("CLEAR_EDITOR_COMMAND"), xQr = Ud("CLEAR_HISTORY_COMMAND"), kqt = Ud("CAN_REDO_COMMAND"), wqt = Ud("CAN_UNDO_COMMAND"), Q0i = Ud("FOCUS_COMMAND"), AQr = Ud("BLUR_COMMAND"), hnm = Ud("KEY_MODIFIER_COMMAND"), QEn = 1, gqe = 3, MCt = 0, e$a = 1, Cqt = 2, t$a = 0, RQr = 1, PQr = 2, MQr = 1, DQr = 2, Z0i = 4, J0i = 8, NQr = 16, LQr = 32, OQr = 64, FQr = 128, pnm = MQr | DQr | Z0i | J0i | NQr | LQr | OQr | FQr, BQr = 1, ewi = 2, UQr = 1, jQr = 2, $Qr = 3, HQr = 4, WQr = 5, GQr = 6, n$a = "\xA0", mnm = "\u200B", twi = BEn || UEn || jEn ? n$a : mnm, vqe = `

`, fnm = vCt ? n$a : twi, i$a = "\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC", r$a = "A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u0300-\u0590\u0800-\u1FFF\u200E\u2C00-\uFB1C\uFE00-\uFE6F\uFEFD-\uFFFF", gnm = new RegExp("^[^" + r$a + "]*[" + i$a + "]"), vnm = new RegExp("^[^" + i$a + "]*[" + r$a + "]"), DCt = {
        bold: MQr,
        code: NQr,
        highlight: FQr,
        italic: DQr,
        strikethrough: Z0i,
        subscript: LQr,
        superscript: OQr,
        underline: J0i
      }, _nm = {
        directionless: BQr,
        unmergeable: ewi
      }, s$a = {
        center: jQr,
        end: GQr,
        justify: HQr,
        left: UQr,
        right: $Qr,
        start: WQr
      }, bnm = {
        [jQr]: "center",
        [GQr]: "end",
        [HQr]: "justify",
        [UQr]: "left",
        [$Qr]: "right",
        [WQr]: "start"
      }, ynm = {
        normal: t$a,
        segmented: PQr,
        token: RQr
      }, Snm = {
        [t$a]: "normal",
        [PQr]: "segmented",
        [RQr]: "token"
      }