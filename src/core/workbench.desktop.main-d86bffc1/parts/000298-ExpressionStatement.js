I(), fk(), Kve(), N6e(), lG = function (e) {
        for (var t = 0;; t++) if (e = e.previousSibling, !e) return t;
      }, s_t = function (e) {
        let t = e.assignedSlot || e.parentNode;
        return t && t.nodeType == 11 ? t.host : t;
      }, Axi = null, gDe = function (e, t, n) {
        let i = Axi || (Axi = document.createRange());
        return i.setEnd(e, n ?? e.nodeValue.length), i.setStart(e, t || 0), i;
      }, Sfl = function () {
        Axi = null;
      }, uZe = function (e, t, n, i) {
        return n && (Egl(e, t, n, i, -1) || Egl(e, t, n, i, 1));
      }, kfl = /^(img|br|input|textarea|hr)$/i, n0n = function (e) {
        return e.focusNode && uZe(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset);
      }, M0e = typeof navigator < "u" ? navigator : null, U_s = typeof document < "u" ? document : null, W6e = M0e && M0e.userAgent || "", Rxi = /Edge\/(\d+)/.exec(W6e), $_s = /MSIE \d/.exec(W6e), Mxi = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(W6e), Dee = !!($_s || Mxi || Rxi), G6e = $_s ? document.documentMode : Mxi ? +Mxi[1] : Rxi ? +Rxi[1] : 0, Yue = !Dee && /gecko\/(\d+)/i.test(W6e), Yue && +(/Firefox\/(\d+)/.exec(W6e) || [0, 0])[1], Dxi = !Dee && /Chrome\/(\d+)/.exec(W6e), uG = !!Dxi, H_s = Dxi ? +Dxi[1] : 0, ZV = !Dee && !!M0e && /Apple Computer/.test(M0e.vendor), o_t = ZV && (/Mobile\/\w+/.test(W6e) || !!M0e && M0e.maxTouchPoints > 2), Xue = o_t || (M0e ? /Mac/.test(M0e.platform) : !1), W_s = M0e ? /Win/.test(M0e.platform) : !1, fDe = /Android \d/.test(W6e), B6t = !!U_s && "webkitFontSmoothing" in U_s.documentElement.style, wfl = B6t ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0, a_t = null, Cfl = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/, Tfl = /[\u0590-\u08ac]/, G_s = null, j_s = null, V_s = !1, Zue = 0, q_s = 1, dZe = 2, Zve = 3, U6t = class {
        constructor(e, t, n, i) {
          this.parent = e, this.children = t, this.dom = n, this.contentDOM = i, this.dirty = Zue, n.pmViewDesc = this;
        }
        matchesWidget(e) {
          return !1;
        }
        matchesMark(e) {
          return !1;
        }
        matchesNode(e, t, n) {
          return !1;
        }
        matchesHack(e) {
          return !1;
        }
        parseRule(e) {
          return null;
        }
        stopEvent(e) {
          return !1;
        }
        get size() {
          let e = 0;
          for (let t = 0; t < this.children.length; t++) e += this.children[t].size;
          return e;
        }
        get border() {
          return 0;
        }
        destroy() {
          this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
          for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
        }
        posBeforeChild(e) {
          for (let t = 0, n = this.posAtStart;; t++) {
            let i = this.children[t];
            if (i == e) return n;
            n += i.size;
          }
        }
        get posBefore() {
          return this.parent.posBeforeChild(this);
        }
        get posAtStart() {
          return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
        }
        get posAfter() {
          return this.posBefore + this.size;
        }
        get posAtEnd() {
          return this.posAtStart + this.size - 2 * this.border;
        }
        localPosFromDOM(e, t, n) {
          if (this.contentDOM && this.contentDOM.contains(e.nodeType == 1 ? e : e.parentNode)) if (n < 0) {
            let r, s;
            if (e == this.contentDOM) r = e.childNodes[t - 1];else {
              for (; e.parentNode != this.contentDOM;) e = e.parentNode;
              r = e.previousSibling;
            }
            for (; r && !((s = r.pmViewDesc) && s.parent == this);) r = r.previousSibling;
            return r ? this.posBeforeChild(s) + s.size : this.posAtStart;
          } else {
            let r, s;
            if (e == this.contentDOM) r = e.childNodes[t];else {
              for (; e.parentNode != this.contentDOM;) e = e.parentNode;
              r = e.nextSibling;
            }
            for (; r && !((s = r.pmViewDesc) && s.parent == this);) r = r.nextSibling;
            return r ? this.posBeforeChild(s) : this.posAtEnd;
          }
          let i;
          if (e == this.dom && this.contentDOM) i = t > lG(this.contentDOM);else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) i = e.compareDocumentPosition(this.contentDOM) & 2;else if (this.dom.firstChild) {
            if (t == 0) for (let r = e;; r = r.parentNode) {
              if (r == this.dom) {
                i = !1;
                break;
              }
              if (r.previousSibling) break;
            }
            if (i == null && t == e.childNodes.length) for (let r = e;; r = r.parentNode) {
              if (r == this.dom) {
                i = !0;
                break;
              }
              if (r.nextSibling) break;
            }
          }
          return i ?? n > 0 ? this.posAtEnd : this.posAtStart;
        }
        nearestDesc(e, t = !1) {
          for (let n = !0, i = e; i; i = i.parentNode) {
            let r = this.getDesc(i),
              s;
            if (r && (!t || r.node)) if (n && (s = r.nodeDOM) && !(s.nodeType == 1 ? s.contains(e.nodeType == 1 ? e : e.parentNode) : s == e)) n = !1;else return r;
          }
        }
        getDesc(e) {
          let t = e.pmViewDesc;
          for (let n = t; n; n = n.parent) if (n == this) return t;
        }
        posFromDOM(e, t, n) {
          for (let i = e; i; i = i.parentNode) {
            let r = this.getDesc(i);
            if (r) return r.localPosFromDOM(e, t, n);
          }
          return -1;
        }
        descAt(e) {
          for (let t = 0, n = 0; t < this.children.length; t++) {
            let i = this.children[t],
              r = n + i.size;
            if (n == e && r != n) {
              for (; !i.border && i.children.length;) for (let s = 0; s < i.children.length; s++) {
                let o = i.children[s];
                if (o.size) {
                  i = o;
                  break;
                }
              }
              return i;
            }
            if (e < r) return i.descAt(e - n - i.border);
            n = r;
          }
        }
        domFromPos(e, t) {
          if (!this.contentDOM) return {
            node: this.dom,
            offset: 0,
            atom: e + 1
          };
          let n = 0,
            i = 0;
          for (let r = 0; n < this.children.length; n++) {
            let s = this.children[n],
              o = r + s.size;
            if (o > e || s instanceof Y_s) {
              i = e - r;
              break;
            }
            r = o;
          }
          if (i) return this.children[n].domFromPos(i - this.children[n].border, t);
          for (let r; n && !(r = this.children[n - 1]).size && r instanceof z_s && r.side >= 0; n--);
          if (t <= 0) {
            let r,
              s = !0;
            for (; r = n ? this.children[n - 1] : null, !(!r || r.dom.parentNode == this.contentDOM); n--, s = !1);
            return r && t && s && !r.border && !r.domAtom ? r.domFromPos(r.size, t) : {
              node: this.contentDOM,
              offset: r ? lG(r.dom) + 1 : 0
            };
          } else {
            let r,
              s = !0;
            for (; r = n < this.children.length ? this.children[n] : null, !(!r || r.dom.parentNode == this.contentDOM); n++, s = !1);
            return r && s && !r.border && !r.domAtom ? r.domFromPos(0, t) : {
              node: this.contentDOM,
              offset: r ? lG(r.dom) : this.contentDOM.childNodes.length
            };
          }
        }
        parseRange(e, t, n = 0) {
          if (this.children.length == 0) return {
            node: this.contentDOM,
            from: e,
            to: t,
            fromOffset: 0,
            toOffset: this.contentDOM.childNodes.length
          };
          let i = -1,
            r = -1;
          for (let s = n, o = 0;; o++) {
            let a = this.children[o],
              c = s + a.size;
            if (i == -1 && e <= c) {
              let l = s + a.border;
              if (e >= l && t <= c - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM)) return a.parseRange(e, t, l);
              e = s;
              for (let u = o; u > 0; u--) {
                let h = this.children[u - 1];
                if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
                  i = lG(h.dom) + 1;
                  break;
                }
                e -= h.size;
              }
              i == -1 && (i = 0);
            }
            if (i > -1 && (c > t || o == this.children.length - 1)) {
              t = c;
              for (let l = o + 1; l < this.children.length; l++) {
                let u = this.children[l];
                if (u.size && u.dom.parentNode == this.contentDOM && !u.emptyChildAt(-1)) {
                  r = lG(u.dom);
                  break;
                }
                t += u.size;
              }
              r == -1 && (r = this.contentDOM.childNodes.length);
              break;
            }
            s = c;
          }
          return {
            node: this.contentDOM,
            from: e,
            to: t,
            fromOffset: i,
            toOffset: r
          };
        }
        emptyChildAt(e) {
          if (this.border || !this.contentDOM || !this.children.length) return !1;
          let t = this.children[e < 0 ? 0 : this.children.length - 1];
          return t.size == 0 || t.emptyChildAt(e);
        }
        domAfterPos(e) {
          let {
            node: t,
            offset: n
          } = this.domFromPos(e, 0);
          if (t.nodeType != 1 || n == t.childNodes.length) throw new RangeError("No node after pos " + e);
          return t.childNodes[n];
        }
        setSelection(e, t, n, i = !1) {
          let r = Math.min(e, t),
            s = Math.max(e, t);
          for (let p = 0, g = 0; p < this.children.length; p++) {
            let f = this.children[p],
              v = g + f.size;
            if (r > g && s < v) return f.setSelection(e - g - f.border, t - g - f.border, n, i);
            g = v;
          }
          let o = this.domFromPos(e, e ? -1 : 1),
            a = t == e ? o : this.domFromPos(t, t ? -1 : 1),
            c = n.root.getSelection(),
            l = n.domSelectionRange(),
            u = !1;
          if ((Yue || ZV) && e == t) {
            let {
              node: p,
              offset: g
            } = o;
            if (p.nodeType == 3) {
              if (u = !!(g && p.nodeValue[g - 1] == `
`), u && g == p.nodeValue.length) for (let f = p, v; f; f = f.parentNode) {
                if (v = f.nextSibling) {
                  v.nodeName == "BR" && (o = a = {
                    node: v.parentNode,
                    offset: lG(v) + 1
                  });
                  break;
                }
                let b = f.pmViewDesc;
                if (b && b.node && b.node.isBlock) break;
              }
            } else {
              let f = p.childNodes[g - 1];
              u = f && (f.nodeName == "BR" || f.contentEditable == "false");
            }
          }
          if (Yue && l.focusNode && l.focusNode != a.node && l.focusNode.nodeType == 1) {
            let p = l.focusNode.childNodes[l.focusOffset];
            p && p.contentEditable == "false" && (i = !0);
          }
          if (!(i || u && ZV) && uZe(o.node, o.offset, l.anchorNode, l.anchorOffset) && uZe(a.node, a.offset, l.focusNode, l.focusOffset)) return;
          let h = !1;
          if ((c.extend || e == t) && !(u && Yue)) {
            c.collapse(o.node, o.offset);
            try {
              e != t && c.extend(a.node, a.offset), h = !0;
            } catch {}
          }
          if (!h) {
            if (e > t) {
              let g = o;
              o = a, a = g;
            }
            let p = document.createRange();
            p.setEnd(a.node, a.offset), p.setStart(o.node, o.offset), c.removeAllRanges(), c.addRange(p);
          }
        }
        ignoreMutation(e) {
          return !this.contentDOM && e.type != "selection";
        }
        get contentLost() {
          return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
        }
        markDirty(e, t) {
          for (let n = 0, i = 0; i < this.children.length; i++) {
            let r = this.children[i],
              s = n + r.size;
            if (n == s ? e <= s && t >= n : e < s && t > n) {
              let o = n + r.border,
                a = s - r.border;
              if (e >= o && t <= a) {
                this.dirty = e == n || t == s ? dZe : q_s, e == o && t == a && (r.contentLost || r.dom.parentNode != this.contentDOM) ? r.dirty = Zve : r.markDirty(e - o, t - o);
                return;
              } else r.dirty = r.dom == r.contentDOM && r.dom.parentNode == this.contentDOM && !r.children.length ? dZe : Zve;
            }
            n = s;
          }
          this.dirty = dZe;
        }
        markParentsDirty() {
          let e = 1;
          for (let t = this.parent; t; t = t.parent, e++) {
            let n = e == 1 ? dZe : q_s;
            t.dirty < n && (t.dirty = n);
          }
        }
        get domAtom() {
          return !1;
        }
        get ignoreForCoords() {
          return !1;
        }
        get ignoreForSelection() {
          return !1;
        }
        isText(e) {
          return !1;
        }
      }, z_s = class extends U6t {
        constructor(e, t, n, i) {
          let r,
            s = t.type.toDOM;
          if (typeof s == "function" && (s = s(n, () => {
            if (!r) return i;
            if (r.parent) return r.parent.posBeforeChild(r);
          })), !t.type.spec.raw) {
            if (s.nodeType != 1) {
              let o = document.createElement("span");
              o.appendChild(s), s = o;
            }
            s.hasAttribute("contenteditable") || (s.contentEditable = "false"), s.classList.add("ProseMirror-widget");
          }
          super(e, [], s, null), this.widget = t, this.widget = t, r = this;
        }
        matchesWidget(e) {
          return this.dirty == Zue && e.type.eq(this.widget.type);
        }
        parseRule() {
          return {
            ignore: !0
          };
        }
        stopEvent(e) {
          let t = this.widget.spec.stopEvent;
          return t ? t(e) : !1;
        }
        ignoreMutation(e) {
          return e.type != "selection" || this.widget.spec.ignoreSelection;
        }
        destroy() {
          this.widget.type.destroy(this.dom), super.destroy();
        }
        get domAtom() {
          return !0;
        }
        get ignoreForSelection() {
          return !!this.widget.type.spec.relaxedSide;
        }
        get side() {
          return this.widget.type.side;
        }
      }, Efl = class extends U6t {
        constructor(e, t, n, i) {
          super(e, [], t, null), this.textDOM = n, this.text = i;
        }
        get size() {
          return this.text.length;
        }
        localPosFromDOM(e, t) {
          return e != this.textDOM ? this.posAtStart + (t ? this.size : 0) : this.posAtStart + t;
        }
        domFromPos(e) {
          return {
            node: this.textDOM,
            offset: e
          };
        }
        ignoreMutation(e) {
          return e.type === "characterData" && e.target.nodeValue == e.oldValue;
        }
      }, $6t = class wUa extends U6t {
        constructor(t, n, i, r, s) {
          super(t, [], i, r), this.mark = n, this.spec = s;
        }
        static create(t, n, i, r) {
          let s = r.nodeViews[n.type.name],
            o = s && s(n, r, i);
          return (!o || !o.dom) && (o = _6t.renderSpec(document, n.type.spec.toDOM(n, i), null, n.attrs)), new wUa(t, n, o.dom, o.contentDOM || o.dom, o);
        }
        parseRule() {
          return this.dirty & Zve || this.mark.type.spec.reparseInView ? null : {
            mark: this.mark.type.name,
            attrs: this.mark.attrs,
            contentElement: this.contentDOM
          };
        }
        matchesMark(t) {
          return this.dirty != Zve && this.mark.eq(t);
        }
        markDirty(t, n) {
          if (super.markDirty(t, n), this.dirty != Zue) {
            let i = this.parent;
            for (; !i.node;) i = i.parent;
            i.dirty < this.dirty && (i.dirty = this.dirty), this.dirty = Zue;
          }
        }
        slice(t, n, i) {
          let r = wUa.create(this.parent, this.mark, !0, i),
            s = this.children,
            o = this.size;
          n < o && (s = C_s(s, n, o, i)), t > 0 && (s = C_s(s, 0, t, i));
          for (let a = 0; a < s.length; a++) s[a].parent = r;
          return r.children = s, r;
        }
        ignoreMutation(t) {
          return this.spec.ignoreMutation ? this.spec.ignoreMutation(t) : super.ignoreMutation(t);
        }
        destroy() {
          this.spec.destroy && this.spec.destroy(), super.destroy();
        }
      }, c_t = class iXm extends U6t {
        constructor(t, n, i, r, s, o, a) {
          super(t, [], s, o), this.node = n, this.outerDeco = i, this.innerDeco = r, this.nodeDOM = a;
        }
        static create(t, n, i, r, s, o) {
          let a = s.nodeViews[n.type.name],
            c,
            l = a && a(n, s, () => {
              if (!c) return o;
              if (c.parent) return c.parent.posBeforeChild(c);
            }, i, r),
            u = l && l.dom,
            h = l && l.contentDOM;
          if (n.isText) {
            if (!u) u = document.createTextNode(n.text);else if (u.nodeType != 3) throw new RangeError("Text must be rendered as a DOM text node");
          } else u || ({
            dom: u,
            contentDOM: h
          } = _6t.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs));
          !h && !n.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), n.type.spec.draggable && (u.draggable = !0));
          let p = u;
          return u = Fgl(u, i, n), l ? c = new Ifl(t, n, i, r, u, h || null, p, l) : n.isText ? new K_s(t, n, i, r, u, p) : new iXm(t, n, i, r, u, h || null, p);
        }
        parseRule(t) {
          if (this.node.type.spec.reparseInView) return null;
          let n = {
            node: this.node.type.name,
            attrs: this.node.attrs
          };
          if (this.node.type.whitespace == "pre" && (n.preserveWhitespace = "full"), !this.contentDOM) n.getContent = () => this.node.content;else if (!this.contentLost) n.contentElement = this.contentDOM;else {
            for (let i = this.children.length - 1; i >= 0; i--) {
              let r = this.children[i];
              if (this.dom.contains(r.dom.parentNode)) {
                n.contentElement = r.dom.parentNode;
                break;
              }
            }
            if (!n.contentElement) {
              let i = t && t.find(r => r.nodeType == 1 && t.indexOf(r.parentNode) < 0 && this.dom.contains(r));
              i ? n.contentElement = i : n.getContent = () => jd.empty;
            }
          }
          return n;
        }
        matchesNode(t, n, i) {
          return this.dirty == Zue && t.eq(this.node) && Txi(n, this.outerDeco) && i.eq(this.innerDeco);
        }
        get size() {
          return this.node.nodeSize;
        }
        get border() {
          return this.node.isLeaf ? 0 : 1;
        }
        updateChildren(t, n) {
          let i = this.node.inlineContent,
            r = n,
            s = t.composing ? this.localCompositionInfo(t, n) : null,
            o = s && s.pos > -1 ? s : null,
            a = s && s.pos < 0,
            c = new xfl(this, o && o.node, t);
          Fif(this.node, this.innerDeco, (l, u, h) => {
            l.spec.marks ? c.syncToMarks(l.spec.marks, i, t, u) : l.type.side >= 0 && !h && c.syncToMarks(u == this.node.childCount ? AD.none : this.node.child(u).marks, i, t, u), c.placeWidget(l, t, r);
          }, (l, u, h, p) => {
            c.syncToMarks(l.marks, i, t, p);
            let g;
            c.findNodeMatch(l, u, h, p) || a && t.state.selection.from > r && t.state.selection.to < r + l.nodeSize && (g = c.findIndexWithChild(s.node)) > -1 && c.updateNodeAt(l, u, h, g, t) || c.updateNextNode(l, u, h, t, p, r) || c.addNode(l, u, h, t, r), r += l.nodeSize;
          }), c.syncToMarks([], i, t, 0), this.node.isTextblock && c.addTextblockHacks(), c.destroyRest(), (c.changed || this.dirty == dZe) && (o && this.protectLocalComposition(t, o), Ngl(this.contentDOM, this.children, t), o_t && Bif(this.dom));
        }
        localCompositionInfo(t, n) {
          let {
            from: i,
            to: r
          } = t.state.selection;
          if (!(t.state.selection instanceof Vg) || i < n || r > n + this.node.content.size) return null;
          let s = t.input.compositionNode;
          if (!s || !this.dom.contains(s.parentNode)) return null;
          if (this.node.inlineContent) {
            let o = s.nodeValue,
              a = Uif(this.node.content, o, i - n, r - n);
            return a < 0 ? null : {
              node: s,
              pos: a,
              text: o
            };
          } else return {
            node: s,
            pos: -1,
            text: ""
          };
        }
        protectLocalComposition(t, {
          node: n,
          pos: i,
          text: r
        }) {
          if (this.getDesc(n)) return;
          let s = n;
          for (; s.parentNode != this.contentDOM; s = s.parentNode) {
            for (; s.previousSibling;) s.parentNode.removeChild(s.previousSibling);
            for (; s.nextSibling;) s.parentNode.removeChild(s.nextSibling);
            s.pmViewDesc && (s.pmViewDesc = void 0);
          }
          let o = new Efl(this, s, n, r);
          t.input.compositionNodes.push(o), this.children = C_s(this.children, i, i + r.length, t, o);
        }
        update(t, n, i, r) {
          return this.dirty == Zve || !t.sameMarkup(this.node) ? !1 : (this.updateInner(t, n, i, r), !0);
        }
        updateInner(t, n, i, r) {
          this.updateOuterDeco(n), this.node = t, this.innerDeco = i, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = Zue;
        }
        updateOuterDeco(t) {
          if (Txi(t, this.outerDeco)) return;
          let n = this.nodeDOM.nodeType != 1,
            i = this.dom;
          this.dom = Ogl(this.dom, this.nodeDOM, w_s(this.outerDeco, this.node, n), w_s(t, this.node, n)), this.dom != i && (i.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = t;
        }
        selectNode() {
          this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
        }
        deselectNode() {
          this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
        }
        get domAtom() {
          return this.node.isAtom;
        }
      }, K_s = class rXm extends c_t {
        constructor(t, n, i, r, s, o) {
          super(t, n, i, r, s, null, o);
        }
        parseRule() {
          let t = this.nodeDOM.parentNode;
          for (; t && t != this.dom && !t.pmIsDeco;) t = t.parentNode;
          return {
            skip: t || !0
          };
        }
        update(t, n, i, r) {
          return this.dirty == Zve || this.dirty != Zue && !this.inParent() || !t.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(n), (this.dirty != Zue || t.text != this.node.text) && t.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = t.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = t, this.dirty = Zue, !0);
        }
        inParent() {
          let t = this.parent.contentDOM;
          for (let n = this.nodeDOM; n; n = n.parentNode) if (n == t) return !0;
          return !1;
        }
        domFromPos(t) {
          return {
            node: this.nodeDOM,
            offset: t
          };
        }
        localPosFromDOM(t, n, i) {
          return t == this.nodeDOM ? this.posAtStart + Math.min(n, this.node.text.length) : super.localPosFromDOM(t, n, i);
        }
        ignoreMutation(t) {
          return t.type != "characterData" && t.type != "selection";
        }
        slice(t, n, i) {
          let r = this.node.cut(t, n),
            s = document.createTextNode(r.text);
          return new rXm(this.parent, r, this.outerDeco, this.innerDeco, s, s);
        }
        markDirty(t, n) {
          super.markDirty(t, n), this.dom != this.nodeDOM && (t == 0 || n == this.nodeDOM.nodeValue.length) && (this.dirty = Zve);
        }
        get domAtom() {
          return !1;
        }
        isText(t) {
          return this.node.text == t;
        }
      }, Y_s = class extends U6t {
        parseRule() {
          return {
            ignore: !0
          };
        }
        matchesHack(e) {
          return this.dirty == Zue && this.dom.nodeName == e;
        }
        get domAtom() {
          return !0;
        }
        get ignoreForCoords() {
          return this.dom.nodeName == "IMG";
        }
      }, Ifl = class extends c_t {
        constructor(e, t, n, i, r, s, o, a) {
          super(e, t, n, i, r, s, o), this.spec = a;
        }
        update(e, t, n, i) {
          if (this.dirty == Zve) return !1;
          if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
            let r = this.spec.update(e, t, n);
            return r && this.updateInner(e, t, n, i), r;
          } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, n, i);
        }
        selectNode() {
          this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
        }
        deselectNode() {
          this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
        }
        setSelection(e, t, n, i) {
          this.spec.setSelection ? this.spec.setSelection(e, t, n.root) : super.setSelection(e, t, n, i);
        }
        destroy() {
          this.spec.destroy && this.spec.destroy(), super.destroy();
        }
        stopEvent(e) {
          return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
        }
        ignoreMutation(e) {
          return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
        }
      }, H6t = function (e) {
        e && (this.nodeName = e);
      }, H6t.prototype = Object.create(null), hZe = [new H6t()], xfl = class {
        constructor(e, t, n) {
          this.lock = t, this.view = n, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = Nif(e.node.content, e);
        }
        destroyBetween(e, t) {
          if (e != t) {
            for (let n = e; n < t; n++) this.top.children[n].destroy();
            this.top.children.splice(e, t - e), this.changed = !0;
          }
        }
        destroyRest() {
          this.destroyBetween(this.index, this.top.children.length);
        }
        syncToMarks(e, t, n, i) {
          let r = 0,
            s = this.stack.length >> 1,
            o = Math.min(s, e.length);
          for (; r < o && (r == s - 1 ? this.top : this.stack[r + 1 << 1]).matchesMark(e[r]) && e[r].type.spec.spanning !== !1;) r++;
          for (; r < s;) this.destroyRest(), this.top.dirty = Zue, this.index = this.stack.pop(), this.top = this.stack.pop(), s--;
          for (; s < e.length;) {
            this.stack.push(this.top, this.index + 1);
            let a = -1,
              c = this.top.children.length;
            i < this.preMatch.index && (c = Math.min(this.index + 3, c));
            for (let l = this.index; l < c; l++) {
              let u = this.top.children[l];
              if (u.matchesMark(e[s]) && !this.isLocked(u.dom)) {
                a = l;
                break;
              }
            }
            if (a < 0 && this.index < this.top.children.length) {
              let l = this.top.children[this.index];
              l instanceof $6t && l.dirty != Zve && l.mark.type == e[s].type && l.spec.update && !this.isLocked(l.dom) && l.spec.update(e[s]) && (l.mark = e[s], a = this.index, this.changed = !0);
            }
            if (a > -1) a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];else {
              let l = $6t.create(this.top, e[s], t, n);
              this.top.children.splice(this.index, 0, l), this.top = l, this.changed = !0;
            }
            this.index = 0, s++;
          }
        }
        findNodeMatch(e, t, n, i) {
          let r = -1,
            s;
          if (i >= this.preMatch.index && (s = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && s.matchesNode(e, t, n)) r = this.top.children.indexOf(s, this.index);else for (let o = this.index, a = Math.min(this.top.children.length, o + 5); o < a; o++) {
            let c = this.top.children[o];
            if (c.matchesNode(e, t, n) && !this.preMatch.matched.has(c)) {
              r = o;
              break;
            }
          }
          return r < 0 ? !1 : (this.destroyBetween(this.index, r), this.index++, !0);
        }
        updateNodeAt(e, t, n, i, r) {
          let s = this.top.children[i];
          return s.dirty == Zve && s.dom == s.contentDOM && (s.dirty = dZe), s.update(e, t, n, r) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
        }
        findIndexWithChild(e) {
          for (;;) {
            let t = e.parentNode;
            if (!t) return -1;
            if (t == this.top.contentDOM) {
              let n = e.pmViewDesc;
              if (n) {
                for (let i = this.index; i < this.top.children.length; i++) if (this.top.children[i] == n) return i;
              }
              return -1;
            }
            e = t;
          }
        }
        updateNextNode(e, t, n, i, r, s) {
          for (let o = this.index; o < this.top.children.length; o++) {
            let a = this.top.children[o];
            if (a instanceof c_t) {
              let c = this.preMatch.matched.get(a);
              if (c != null && c != r) return !1;
              let l = a.dom,
                u,
                h = this.isLocked(l) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && a.dirty != Zve && Txi(t, a.outerDeco));
              if (!h && a.update(e, t, n, i)) return this.destroyBetween(this.index, o), a.dom != l && (this.changed = !0), this.index++, !0;
              if (!h && (u = this.recreateWrapper(a, e, t, n, i, s))) return this.destroyBetween(this.index, o), this.top.children[this.index] = u, u.contentDOM && (u.dirty = dZe, u.updateChildren(i, s + 1), u.dirty = Zue), this.changed = !0, this.index++, !0;
              break;
            }
          }
          return !1;
        }
        recreateWrapper(e, t, n, i, r, s) {
          if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Txi(n, e.outerDeco) || !i.eq(e.innerDeco)) return null;
          let o = c_t.create(this.top, t, n, i, r, s);
          if (o.contentDOM) {
            o.children = e.children, e.children = [];
            for (let a of o.children) a.parent = o;
          }
          return e.destroy(), o;
        }
        addNode(e, t, n, i, r) {
          let s = c_t.create(this.top, e, t, n, i, r);
          s.contentDOM && s.updateChildren(i, r + 1), this.top.children.splice(this.index++, 0, s), this.changed = !0;
        }
        placeWidget(e, t, n) {
          let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
          if (i && i.matchesWidget(e) && (e == i.widget || !i.widget.type.toDOM.parentNode)) this.index++;else {
            let r = new z_s(this.top, e, t, n);
            this.top.children.splice(this.index++, 0, r), this.changed = !0;
          }
        }
        addTextblockHacks() {
          let e = this.top.children[this.index - 1],
            t = this.top;
          for (; e instanceof $6t;) t = e, e = t.children[t.children.length - 1];
          (!e || !(e instanceof K_s) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((ZV || uG) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
        }
        addHackNode(e, t) {
          if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e)) this.index++;else {
            let n = document.createElement(e);
            e == "IMG" && (n.className = "ProseMirror-separator", n.alt = ""), e == "BR" && (n.className = "ProseMirror-trailingBreak");
            let i = new Y_s(this.top, [], n, null);
            t != this.top ? t.children.push(i) : t.children.splice(this.index++, 0, i), this.changed = !0;
          }
        }
        isLocked(e) {
          return this.lock && (e == this.lock || e.nodeType == 1 && e.contains(this.lock.parentNode));
        }
      }, X_s = ZV || uG && H_s < 63, Afl = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i, Z_s = {
        thead: ["table"],
        tbody: ["table"],
        tfoot: ["table"],
        caption: ["table"],
        colgroup: ["table"],
        col: ["table", "colgroup"],
        tr: ["table", "tbody"],
        td: ["table", "tbody", "tr"],
        th: ["table", "tbody", "tr"]
      }, W6t = null, YY = {}, XY = {}, Rfl = {
        touchstart: !0,
        touchmove: !0
      }, Mfl = class {
        constructor() {
          this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = {
            time: 0,
            x: 0,
            y: 0,
            type: "",
            button: 0
          }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = Object.create(null), this.hideSelectionGuard = null;
        }
      }, XY.keydown = (e, t) => {
        let n = t;
        if (e.input.shiftKey = n.keyCode == 16 || n.shiftKey, !sfl(e) && (e.input.lastKeyCode = n.keyCode, e.input.lastKeyCodeTime = Date.now(), !(fDe && uG && n.keyCode == 13))) if (n.keyCode != 229 && e.domObserver.forceFlush(), o_t && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) {
          let i = Date.now();
          e.input.lastIOSEnter = i, e.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
            e.input.lastIOSEnter == i && (e.someProp("handleKeyDown", r => r(e, i_t(13, "Enter"))), e.input.lastIOSEnter = 0);
          }, 200);
        } else e.someProp("handleKeyDown", i => i(e, n)) || Yif(e, n) ? n.preventDefault() : H6e(e, "key");
      }, XY.keyup = (e, t) => {
        t.keyCode == 16 && (e.input.shiftKey = !1);
      }, XY.keypress = (e, t) => {
        let n = t;
        if (sfl(e) || !n.charCode || n.ctrlKey && !n.altKey || Xue && n.metaKey) return;
        if (e.someProp("handleKeyPress", r => r(e, n))) {
          n.preventDefault();
          return;
        }
        let i = e.state.selection;
        if (!(i instanceof Vg) || !i.$from.sameParent(i.$to)) {
          let r = String.fromCharCode(n.charCode),
            s = () => e.state.tr.insertText(r).scrollIntoView();
          !/[\r\n]/.test(r) && !e.someProp("handleTextInput", o => o(e, i.$from.pos, i.$to.pos, r, s)) && e.dispatch(s()), n.preventDefault();
        }
      }, Q_s = Xue ? "metaKey" : "ctrlKey", YY.mousedown = (e, t) => {
        let n = t;
        e.input.shiftKey = n.shiftKey;
        let i = N_s(e),
          r = Date.now(),
          s = "singleClick";
        r - e.input.lastClick.time < 500 && srf(n, e.input.lastClick) && !n[Q_s] && e.input.lastClick.button == n.button && (e.input.lastClick.type == "singleClick" ? s = "doubleClick" : e.input.lastClick.type == "doubleClick" && (s = "tripleClick")), e.input.lastClick = {
          time: r,
          x: n.clientX,
          y: n.clientY,
          type: s,
          button: n.button
        }, e.input.mouseDown && e.input.mouseDown.done();
        let o = e.posAtCoords(QCn(n));
        o && (s == "singleClick" ? e.input.mouseDown = new Dfl(e, o, n, !!i) : (s == "doubleClick" ? lrf : urf)(e, o.pos, o.inside, n) ? n.preventDefault() : H6e(e, "pointer"));
      }, J_s = class {
        constructor(e) {
          this.view = e, this.mightDrag = null, e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this));
        }
        up(e) {
          this.done();
        }
        move(e) {
          e.buttons == 0 && this.done();
        }
        done() {
          this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
        }
        delaySelUpdate() {
          return !1;
        }
      }, Dfl = class extends J_s {
        constructor(e, t, n, i) {
          super(e), this.pos = t, this.event = n, this.flushed = i, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!n[Q_s], this.allowDefault = n.shiftKey;
          let r, s;
          if (t.inside > -1) r = e.state.doc.nodeAt(t.inside), s = t.inside;else {
            let l = e.state.doc.resolve(t.pos);
            r = l.parent, s = l.depth ? l.before() : 0;
          }
          const o = i ? null : n.target,
            a = o ? e.docView.nearestDesc(o, !0) : null;
          this.target = a && a.nodeDOM.nodeType == 1 ? a.nodeDOM : null;
          let {
            selection: c
          } = e.state;
          n.button == 0 && (r.type.spec.draggable && r.type.spec.selectable !== !1 || c instanceof M_ && c.from <= s && c.to > s) && (this.mightDrag = {
            node: r,
            pos: s,
            addAttr: !!(this.target && !this.target.draggable),
            setUneditable: !!(this.target && Yue && !this.target.hasAttribute("contentEditable"))
          }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
            this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
          }, 20), this.view.domObserver.start()), H6e(e, "pointer");
        }
        done() {
          super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
            this.view.isDestroyed || $6e(this.view);
          });
        }
        up(e) {
          if (this.done(), !this.view.dom.contains(e.target)) return;
          let t = this.pos;
          this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(QCn(e))), this.updateAllowDefault(e), this.allowDefault || !t ? H6e(this.view, "pointer") : crf(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || ZV && this.mightDrag && !this.mightDrag.node.isAtom || uG && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? (JCn(this.view, lb.near(this.view.state.doc.resolve(t.pos)), "pointer"), e.preventDefault()) : H6e(this.view, "pointer");
        }
        move(e) {
          this.updateAllowDefault(e), H6e(this.view, "pointer"), super.move(e);
        }
        updateAllowDefault(e) {
          !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
        }
        delaySelUpdate() {
          return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
        }
      }, Pfl = class extends J_s {
        constructor(e, t) {
          super(e), this.startSelection = t, this.startDoc = e.state.doc;
        }
        move(e) {
          if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
            this.done();
            return;
          }
          e.preventDefault(), H6e(this.view, "pointer");
          let t = this.view.posAtCoords(QCn(e)),
            n = t && rfl(this.view, t.inside, !1);
          if (!n) return;
          let {
              doc: i
            } = this.view.state,
            r = this.startSelection,
            [s, o] = n.from < r.from ? [r.to, n.from] : [r.from, n.to];
          JCn(this.view, Vg.create(i, s, o), "pointer");
        }
      }, YY.touchstart = e => {
        e.input.lastTouch = Date.now(), N_s(e), H6e(e, "pointer");
      }, YY.touchmove = e => {
        e.input.lastTouch = Date.now(), H6e(e, "pointer");
      }, YY.contextmenu = e => N_s(e), Lfl = fDe ? 5e3 : -1, XY.compositionstart = XY.compositionupdate = e => {
        if (!e.composing) {
          e.domObserver.flush();
          let {
              state: t
            } = e,
            n = t.selection.$to;
          if (t.selection instanceof Vg && (t.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some(i => i.type.spec.inclusive === !1) || uG && W_s && hrf(e))) e.markCursor = e.state.storedMarks || n.marks(), Ixi(e, !0), e.markCursor = null;else if (Ixi(e, !t.selection.empty), Yue && t.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length) {
            let i = e.domSelectionRange();
            for (let r = i.focusNode, s = i.focusOffset; r && r.nodeType == 1 && s != 0;) {
              let o = s < 0 ? r.lastChild : r.childNodes[s - 1];
              if (!o) break;
              if (o.nodeType == 3) {
                let a = e.domSelection();
                a && a.collapse(o, o.nodeValue.length);
                break;
              } else r = o, s = -1;
            }
          }
          e.input.composing = !0;
        }
        ofl(e, Lfl);
      }, XY.compositionend = (e, t) => {
        e.composing && (e.input.composing = !1, e.input.compositionEndedAt = Date.now(), e.input.compositionPendingChanges = e.domObserver.pendingRecords().length ? e.input.compositionID : 0, e.input.compositionNode = null, e.input.badSafariComposition ? e.domObserver.forceFlush() : e.input.compositionPendingChanges && Promise.resolve().then(() => e.domObserver.flush()), e.input.compositionID++, ofl(e, 20));
      }, G6t = Dee && G6e < 15 || o_t && wfl < 604, YY.copy = XY.cut = (e, t) => {
        let n = t,
          i = e.state.selection,
          r = n.type == "cut";
        if (i.empty) return;
        let s = G6t ? null : n.clipboardData,
          o = i.content(),
          {
            dom: a,
            text: c
          } = R_s(e, o);
        s ? (n.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", c)) : mrf(e, a), r && e.dispatch(e.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
      }, XY.paste = (e, t) => {
        let n = t;
        if (e.composing && !fDe) return;
        let i = G6t ? null : n.clipboardData,
          r = e.input.shiftKey && e.input.lastKeyCode != 45;
        i && e0n(e, cfl(i), i.getData("text/html"), r, n) ? n.preventDefault() : frf(e, n);
      }, ebs = class {
        constructor(e, t, n) {
          this.slice = e, this.move = t, this.node = n;
        }
      }, Nfl = Xue ? "altKey" : "ctrlKey", YY.dragstart = (e, t) => {
        let n = t,
          i = e.input.mouseDown;
        if (i && i.done(), !n.dataTransfer) return;
        let r = e.state.selection,
          s = r.empty ? null : e.posAtCoords(QCn(n)),
          o;
        if (!(s && s.pos >= r.from && s.pos <= (r instanceof M_ ? r.to - 1 : r.to))) {
          if (i && i.mightDrag) o = M_.create(e.state.doc, i.mightDrag.pos);else if (n.target && n.target.nodeType == 1) {
            let h = e.docView.nearestDesc(n.target, !0);
            h && h.node.type.spec.draggable && h != e.docView && (o = M_.create(e.state.doc, h.posBefore));
          }
        }
        let a = (o || e.state.selection).content(),
          {
            dom: c,
            text: l,
            slice: u
          } = R_s(e, a);
        (!n.dataTransfer.files.length || !uG || H_s > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(G6t ? "Text" : "text/html", c.innerHTML), n.dataTransfer.effectAllowed = "copyMove", G6t || n.dataTransfer.setData("text/plain", l), e.dragging = new ebs(u, lfl(e, n), o);
      }, YY.dragend = e => {
        let t = e.dragging;
        window.setTimeout(() => {
          e.dragging == t && (e.dragging = null);
        }, 50);
      }, XY.dragover = XY.dragenter = (e, t) => t.preventDefault(), XY.drop = (e, t) => {
        try {
          vrf(e, t, e.dragging);
        } finally {
          e.dragging = null;
        }
      }, YY.focus = e => {
        e.input.lastFocus = Date.now(), e.focused || (e.domObserver.stop(), e.dom.classList.add("ProseMirror-focused"), e.domObserver.start(), e.focused = !0, setTimeout(() => {
          e.docView && e.hasFocus() && !e.domObserver.currentSelection.eq(e.domSelectionRange()) && $6e(e);
        }, 20));
      }, YY.blur = (e, t) => {
        let n = t;
        e.focused && (e.domObserver.stop(), e.dom.classList.remove("ProseMirror-focused"), e.domObserver.start(), n.relatedTarget && e.dom.contains(n.relatedTarget) && e.domObserver.currentSelection.clear(), e.focused = !1);
      }, YY.beforeinput = (e, t) => {
        if (fDe && t.inputType == "deleteContentBackward") {
          e.domObserver.flushSoon();
          let {
            domChangeCount: i
          } = e.input;
          setTimeout(() => {
            if (e.input.domChangeCount != i || (e.dom.blur(), e.focus(), e.someProp("handleKeyDown", s => s(e, i_t(8, "Backspace"))))) return;
            let {
              $cursor: r
            } = e.state.selection;
            r && r.pos > 0 && e.dispatch(e.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
          }, 50);
        }
      };