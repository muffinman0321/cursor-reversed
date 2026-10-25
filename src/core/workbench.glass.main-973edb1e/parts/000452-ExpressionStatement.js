E(), R0(), ORe(), hit(), DZ = function (t) {
        for (var e = 0;; e++) if (t = t.previousSibling, !t) return e;
      }, wUt = function (t) {
        let e = t.assignedSlot || t.parentNode;
        return e && e.nodeType == 11 ? e.host : e;
      }, h3r = null, qHe = function (t, e, n) {
        let i = h3r || (h3r = document.createRange());
        return i.setEnd(t, n ?? t.nodeValue.length), i.setStart(t, e || 0), i;
      }, Jyh = function () {
        h3r = null;
      }, xSt = function (t, e, n, i) {
        return n && (ryh(t, e, n, i, -1) || ryh(t, e, n, i, 1));
      }, e1h = /^(img|br|input|textarea|hr)$/i, Rdi = function (t) {
        return t.focusNode && xSt(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset);
      }, K6e = typeof navigator < "u" ? navigator : null, Ysa = typeof document < "u" ? document : null, bit = K6e && K6e.userAgent || "", p3r = /Edge\/(\d+)/.exec(bit), Xsa = /MSIE \d/.exec(bit), m3r = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(bit), yhe = !!(Xsa || m3r || p3r), yit = Xsa ? document.documentMode : m3r ? +m3r[1] : p3r ? +p3r[1] : 0, O0e = !yhe && /gecko\/(\d+)/i.test(bit), O0e && +(/Firefox\/(\d+)/.exec(bit) || [0, 0])[1], f3r = !yhe && /Chrome\/(\d+)/.exec(bit), NZ = !!f3r, Qsa = f3r ? +f3r[1] : 0, dne = !yhe && !!K6e && /Apple Computer/.test(K6e.vendor), CUt = dne && (/Mobile\/\w+/.test(bit) || !!K6e && K6e.maxTouchPoints > 2), F0e = CUt || (K6e ? /Mac/.test(K6e.platform) : !1), Zsa = K6e ? /Win/.test(K6e.platform) : !1, zHe = /Android \d/.test(bit), Kyn = !!Ysa && "webkitFontSmoothing" in Ysa.documentElement.style, t1h = Kyn ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0, TUt = null, n1h = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/, i1h = /[\u0590-\u08ac]/, Jsa = null, eoa = null, toa = !1, B0e = 0, noa = 1, ASt = 2, URe = 3, Yyn = class {
        constructor(t, e, n, i) {
          this.parent = t, this.children = e, this.dom = n, this.contentDOM = i, this.dirty = B0e, n.pmViewDesc = this;
        }
        matchesWidget(t) {
          return !1;
        }
        matchesMark(t) {
          return !1;
        }
        matchesNode(t, e, n) {
          return !1;
        }
        matchesHack(t) {
          return !1;
        }
        parseRule(t) {
          return null;
        }
        stopEvent(t) {
          return !1;
        }
        get size() {
          let t = 0;
          for (let e = 0; e < this.children.length; e++) t += this.children[e].size;
          return t;
        }
        get border() {
          return 0;
        }
        destroy() {
          this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
          for (let t = 0; t < this.children.length; t++) this.children[t].destroy();
        }
        posBeforeChild(t) {
          for (let e = 0, n = this.posAtStart;; e++) {
            let i = this.children[e];
            if (i == t) return n;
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
        localPosFromDOM(t, e, n) {
          if (this.contentDOM && this.contentDOM.contains(t.nodeType == 1 ? t : t.parentNode)) if (n < 0) {
            let r, s;
            if (t == this.contentDOM) r = t.childNodes[e - 1];else {
              for (; t.parentNode != this.contentDOM;) t = t.parentNode;
              r = t.previousSibling;
            }
            for (; r && !((s = r.pmViewDesc) && s.parent == this);) r = r.previousSibling;
            return r ? this.posBeforeChild(s) + s.size : this.posAtStart;
          } else {
            let r, s;
            if (t == this.contentDOM) r = t.childNodes[e];else {
              for (; t.parentNode != this.contentDOM;) t = t.parentNode;
              r = t.nextSibling;
            }
            for (; r && !((s = r.pmViewDesc) && s.parent == this);) r = r.nextSibling;
            return r ? this.posBeforeChild(s) : this.posAtEnd;
          }
          let i;
          if (t == this.dom && this.contentDOM) i = e > DZ(this.contentDOM);else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) i = t.compareDocumentPosition(this.contentDOM) & 2;else if (this.dom.firstChild) {
            if (e == 0) for (let r = t;; r = r.parentNode) {
              if (r == this.dom) {
                i = !1;
                break;
              }
              if (r.previousSibling) break;
            }
            if (i == null && e == t.childNodes.length) for (let r = t;; r = r.parentNode) {
              if (r == this.dom) {
                i = !0;
                break;
              }
              if (r.nextSibling) break;
            }
          }
          return i ?? n > 0 ? this.posAtEnd : this.posAtStart;
        }
        nearestDesc(t, e = !1) {
          for (let n = !0, i = t; i; i = i.parentNode) {
            let r = this.getDesc(i),
              s;
            if (r && (!e || r.node)) if (n && (s = r.nodeDOM) && !(s.nodeType == 1 ? s.contains(t.nodeType == 1 ? t : t.parentNode) : s == t)) n = !1;else return r;
          }
        }
        getDesc(t) {
          let e = t.pmViewDesc;
          for (let n = e; n; n = n.parent) if (n == this) return e;
        }
        posFromDOM(t, e, n) {
          for (let i = t; i; i = i.parentNode) {
            let r = this.getDesc(i);
            if (r) return r.localPosFromDOM(t, e, n);
          }
          return -1;
        }
        descAt(t) {
          for (let e = 0, n = 0; e < this.children.length; e++) {
            let i = this.children[e],
              r = n + i.size;
            if (n == t && r != n) {
              for (; !i.border && i.children.length;) for (let s = 0; s < i.children.length; s++) {
                let o = i.children[s];
                if (o.size) {
                  i = o;
                  break;
                }
              }
              return i;
            }
            if (t < r) return i.descAt(t - n - i.border);
            n = r;
          }
        }
        domFromPos(t, e) {
          if (!this.contentDOM) return {
            node: this.dom,
            offset: 0,
            atom: t + 1
          };
          let n = 0,
            i = 0;
          for (let r = 0; n < this.children.length; n++) {
            let s = this.children[n],
              o = r + s.size;
            if (o > t || s instanceof soa) {
              i = t - r;
              break;
            }
            r = o;
          }
          if (i) return this.children[n].domFromPos(i - this.children[n].border, e);
          for (let r; n && !(r = this.children[n - 1]).size && r instanceof ioa && r.side >= 0; n--);
          if (e <= 0) {
            let r,
              s = !0;
            for (; r = n ? this.children[n - 1] : null, !(!r || r.dom.parentNode == this.contentDOM); n--, s = !1);
            return r && e && s && !r.border && !r.domAtom ? r.domFromPos(r.size, e) : {
              node: this.contentDOM,
              offset: r ? DZ(r.dom) + 1 : 0
            };
          } else {
            let r,
              s = !0;
            for (; r = n < this.children.length ? this.children[n] : null, !(!r || r.dom.parentNode == this.contentDOM); n++, s = !1);
            return r && s && !r.border && !r.domAtom ? r.domFromPos(0, e) : {
              node: this.contentDOM,
              offset: r ? DZ(r.dom) : this.contentDOM.childNodes.length
            };
          }
        }
        parseRange(t, e, n = 0) {
          if (this.children.length == 0) return {
            node: this.contentDOM,
            from: t,
            to: e,
            fromOffset: 0,
            toOffset: this.contentDOM.childNodes.length
          };
          let i = -1,
            r = -1;
          for (let s = n, o = 0;; o++) {
            let a = this.children[o],
              l = s + a.size;
            if (i == -1 && t <= l) {
              let c = s + a.border;
              if (t >= c && e <= l - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM)) return a.parseRange(t, e, c);
              t = s;
              for (let u = o; u > 0; u--) {
                let d = this.children[u - 1];
                if (d.size && d.dom.parentNode == this.contentDOM && !d.emptyChildAt(1)) {
                  i = DZ(d.dom) + 1;
                  break;
                }
                t -= d.size;
              }
              i == -1 && (i = 0);
            }
            if (i > -1 && (l > e || o == this.children.length - 1)) {
              e = l;
              for (let c = o + 1; c < this.children.length; c++) {
                let u = this.children[c];
                if (u.size && u.dom.parentNode == this.contentDOM && !u.emptyChildAt(-1)) {
                  r = DZ(u.dom);
                  break;
                }
                e += u.size;
              }
              r == -1 && (r = this.contentDOM.childNodes.length);
              break;
            }
            s = l;
          }
          return {
            node: this.contentDOM,
            from: t,
            to: e,
            fromOffset: i,
            toOffset: r
          };
        }
        emptyChildAt(t) {
          if (this.border || !this.contentDOM || !this.children.length) return !1;
          let e = this.children[t < 0 ? 0 : this.children.length - 1];
          return e.size == 0 || e.emptyChildAt(t);
        }
        domAfterPos(t) {
          let {
            node: e,
            offset: n
          } = this.domFromPos(t, 0);
          if (e.nodeType != 1 || n == e.childNodes.length) throw new RangeError("No node after pos " + t);
          return e.childNodes[n];
        }
        setSelection(t, e, n, i = !1) {
          let r = Math.min(t, e),
            s = Math.max(t, e);
          for (let h = 0, p = 0; h < this.children.length; h++) {
            let f = this.children[h],
              g = p + f.size;
            if (r > p && s < g) return f.setSelection(t - p - f.border, e - p - f.border, n, i);
            p = g;
          }
          let o = this.domFromPos(t, t ? -1 : 1),
            a = e == t ? o : this.domFromPos(e, e ? -1 : 1),
            l = n.root.getSelection(),
            c = n.domSelectionRange(),
            u = !1;
          if ((O0e || dne) && t == e) {
            let {
              node: h,
              offset: p
            } = o;
            if (h.nodeType == 3) {
              if (u = !!(p && h.nodeValue[p - 1] == `
`), u && p == h.nodeValue.length) for (let f = h, g; f; f = f.parentNode) {
                if (g = f.nextSibling) {
                  g.nodeName == "BR" && (o = a = {
                    node: g.parentNode,
                    offset: DZ(g) + 1
                  });
                  break;
                }
                let _ = f.pmViewDesc;
                if (_ && _.node && _.node.isBlock) break;
              }
            } else {
              let f = h.childNodes[p - 1];
              u = f && (f.nodeName == "BR" || f.contentEditable == "false");
            }
          }
          if (O0e && c.focusNode && c.focusNode != a.node && c.focusNode.nodeType == 1) {
            let h = c.focusNode.childNodes[c.focusOffset];
            h && h.contentEditable == "false" && (i = !0);
          }
          if (!(i || u && dne) && xSt(o.node, o.offset, c.anchorNode, c.anchorOffset) && xSt(a.node, a.offset, c.focusNode, c.focusOffset)) return;
          let d = !1;
          if ((l.extend || t == e) && !(u && O0e)) {
            l.collapse(o.node, o.offset);
            try {
              t != e && l.extend(a.node, a.offset), d = !0;
            } catch {}
          }
          if (!d) {
            if (t > e) {
              let p = o;
              o = a, a = p;
            }
            let h = document.createRange();
            h.setEnd(a.node, a.offset), h.setStart(o.node, o.offset), l.removeAllRanges(), l.addRange(h);
          }
        }
        ignoreMutation(t) {
          return !this.contentDOM && t.type != "selection";
        }
        get contentLost() {
          return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
        }
        markDirty(t, e) {
          for (let n = 0, i = 0; i < this.children.length; i++) {
            let r = this.children[i],
              s = n + r.size;
            if (n == s ? t <= s && e >= n : t < s && e > n) {
              let o = n + r.border,
                a = s - r.border;
              if (t >= o && e <= a) {
                this.dirty = t == n || e == s ? ASt : noa, t == o && e == a && (r.contentLost || r.dom.parentNode != this.contentDOM) ? r.dirty = URe : r.markDirty(t - o, e - o);
                return;
              } else r.dirty = r.dom == r.contentDOM && r.dom.parentNode == this.contentDOM && !r.children.length ? ASt : URe;
            }
            n = s;
          }
          this.dirty = ASt;
        }
        markParentsDirty() {
          let t = 1;
          for (let e = this.parent; e; e = e.parent, t++) {
            let n = t == 1 ? ASt : noa;
            e.dirty < n && (e.dirty = n);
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
        isText(t) {
          return !1;
        }
      }, ioa = class extends Yyn {
        constructor(t, e, n, i) {
          let r,
            s = e.type.toDOM;
          if (typeof s == "function" && (s = s(n, () => {
            if (!r) return i;
            if (r.parent) return r.parent.posBeforeChild(r);
          })), !e.type.spec.raw) {
            if (s.nodeType != 1) {
              let o = document.createElement("span");
              o.appendChild(s), s = o;
            }
            s.hasAttribute("contenteditable") || (s.contentEditable = "false"), s.classList.add("ProseMirror-widget");
          }
          super(t, [], s, null), this.widget = e, this.widget = e, r = this;
        }
        matchesWidget(t) {
          return this.dirty == B0e && t.type.eq(this.widget.type);
        }
        parseRule() {
          return {
            ignore: !0
          };
        }
        stopEvent(t) {
          let e = this.widget.spec.stopEvent;
          return e ? e(t) : !1;
        }
        ignoreMutation(t) {
          return t.type != "selection" || this.widget.spec.ignoreSelection;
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
      }, r1h = class extends Yyn {
        constructor(t, e, n, i) {
          super(t, [], e, null), this.textDOM = n, this.text = i;
        }
        get size() {
          return this.text.length;
        }
        localPosFromDOM(t, e) {
          return t != this.textDOM ? this.posAtStart + (e ? this.size : 0) : this.posAtStart + e;
        }
        domFromPos(t) {
          return {
            node: this.textDOM,
            offset: t
          };
        }
        ignoreMutation(t) {
          return t.type === "characterData" && t.target.nodeValue == t.oldValue;
        }
      }, Xyn = class hvu extends Yyn {
        constructor(e, n, i, r, s) {
          super(e, [], i, r), this.mark = n, this.spec = s;
        }
        static create(e, n, i, r) {
          let s = r.nodeViews[n.type.name],
            o = s && s(n, r, i);
          return (!o || !o.dom) && (o = Eyn.renderSpec(document, n.type.spec.toDOM(n, i), null, n.attrs)), new hvu(e, n, o.dom, o.contentDOM || o.dom, o);
        }
        parseRule() {
          return this.dirty & URe || this.mark.type.spec.reparseInView ? null : {
            mark: this.mark.type.name,
            attrs: this.mark.attrs,
            contentElement: this.contentDOM
          };
        }
        matchesMark(e) {
          return this.dirty != URe && this.mark.eq(e);
        }
        markDirty(e, n) {
          if (super.markDirty(e, n), this.dirty != B0e) {
            let i = this.parent;
            for (; !i.node;) i = i.parent;
            i.dirty < this.dirty && (i.dirty = this.dirty), this.dirty = B0e;
          }
        }
        slice(e, n, i) {
          let r = hvu.create(this.parent, this.mark, !0, i),
            s = this.children,
            o = this.size;
          n < o && (s = Nsa(s, n, o, i)), e > 0 && (s = Nsa(s, 0, e, i));
          for (let a = 0; a < s.length; a++) s[a].parent = r;
          return r.children = s, r;
        }
        ignoreMutation(e) {
          return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
        }
        destroy() {
          this.spec.destroy && this.spec.destroy(), super.destroy();
        }
      }, EUt = class xuy extends Yyn {
        constructor(e, n, i, r, s, o, a) {
          super(e, [], s, o), this.node = n, this.outerDeco = i, this.innerDeco = r, this.nodeDOM = a;
        }
        static create(e, n, i, r, s, o) {
          let a = s.nodeViews[n.type.name],
            l,
            c = a && a(n, s, () => {
              if (!l) return o;
              if (l.parent) return l.parent.posBeforeChild(l);
            }, i, r),
            u = c && c.dom,
            d = c && c.contentDOM;
          if (n.isText) {
            if (!u) u = document.createTextNode(n.text);else if (u.nodeType != 3) throw new RangeError("Text must be rendered as a DOM text node");
          } else u || ({
            dom: u,
            contentDOM: d
          } = Eyn.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs));
          !d && !n.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), n.type.spec.draggable && (u.draggable = !0));
          let h = u;
          return u = fyh(u, i, n), c ? l = new s1h(e, n, i, r, u, d || null, h, c) : n.isText ? new roa(e, n, i, r, u, h) : new xuy(e, n, i, r, u, d || null, h);
        }
        parseRule(e) {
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
              let i = e && e.find(r => r.nodeType == 1 && e.indexOf(r.parentNode) < 0 && this.dom.contains(r));
              i ? n.contentElement = i : n.getContent = () => xp.empty;
            }
          }
          return n;
        }
        matchesNode(e, n, i) {
          return this.dirty == B0e && e.eq(this.node) && l3r(n, this.outerDeco) && i.eq(this.innerDeco);
        }
        get size() {
          return this.node.nodeSize;
        }
        get border() {
          return this.node.isLeaf ? 0 : 1;
        }
        updateChildren(e, n) {
          let i = this.node.inlineContent,
            r = n,
            s = e.composing ? this.localCompositionInfo(e, n) : null,
            o = s && s.pos > -1 ? s : null,
            a = s && s.pos < 0,
            l = new o1h(this, o && o.node, e);
          wk1(this.node, this.innerDeco, (c, u, d) => {
            c.spec.marks ? l.syncToMarks(c.spec.marks, i, e, u) : c.type.side >= 0 && !d && l.syncToMarks(u == this.node.childCount ? mO.none : this.node.child(u).marks, i, e, u), l.placeWidget(c, e, r);
          }, (c, u, d, h) => {
            l.syncToMarks(c.marks, i, e, h);
            let p;
            l.findNodeMatch(c, u, d, h) || a && e.state.selection.from > r && e.state.selection.to < r + c.nodeSize && (p = l.findIndexWithChild(s.node)) > -1 && l.updateNodeAt(c, u, d, p, e) || l.updateNextNode(c, u, d, e, h, r) || l.addNode(c, u, d, e, r), r += c.nodeSize;
          }), l.syncToMarks([], i, e, 0), this.node.isTextblock && l.addTextblockHacks(), l.destroyRest(), (l.changed || this.dirty == ASt) && (o && this.protectLocalComposition(e, o), pyh(this.contentDOM, this.children, e), CUt && Ck1(this.dom));
        }
        localCompositionInfo(e, n) {
          let {
            from: i,
            to: r
          } = e.state.selection;
          if (!(e.state.selection instanceof r_) || i < n || r > n + this.node.content.size) return null;
          let s = e.input.compositionNode;
          if (!s || !this.dom.contains(s.parentNode)) return null;
          if (this.node.inlineContent) {
            let o = s.nodeValue,
              a = Tk1(this.node.content, o, i - n, r - n);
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
        protectLocalComposition(e, {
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
          let o = new r1h(this, s, n, r);
          e.input.compositionNodes.push(o), this.children = Nsa(this.children, i, i + r.length, e, o);
        }
        update(e, n, i, r) {
          return this.dirty == URe || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, n, i, r), !0);
        }
        updateInner(e, n, i, r) {
          this.updateOuterDeco(n), this.node = e, this.innerDeco = i, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = B0e;
        }
        updateOuterDeco(e) {
          if (l3r(e, this.outerDeco)) return;
          let n = this.nodeDOM.nodeType != 1,
            i = this.dom;
          this.dom = myh(this.dom, this.nodeDOM, Dsa(this.outerDeco, this.node, n), Dsa(e, this.node, n)), this.dom != i && (i.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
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
      }, roa = class Auy extends EUt {
        constructor(e, n, i, r, s, o) {
          super(e, n, i, r, s, null, o);
        }
        parseRule() {
          let e = this.nodeDOM.parentNode;
          for (; e && e != this.dom && !e.pmIsDeco;) e = e.parentNode;
          return {
            skip: e || !0
          };
        }
        update(e, n, i, r) {
          return this.dirty == URe || this.dirty != B0e && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(n), (this.dirty != B0e || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = B0e, !0);
        }
        inParent() {
          let e = this.parent.contentDOM;
          for (let n = this.nodeDOM; n; n = n.parentNode) if (n == e) return !0;
          return !1;
        }
        domFromPos(e) {
          return {
            node: this.nodeDOM,
            offset: e
          };
        }
        localPosFromDOM(e, n, i) {
          return e == this.nodeDOM ? this.posAtStart + Math.min(n, this.node.text.length) : super.localPosFromDOM(e, n, i);
        }
        ignoreMutation(e) {
          return e.type != "characterData" && e.type != "selection";
        }
        slice(e, n, i) {
          let r = this.node.cut(e, n),
            s = document.createTextNode(r.text);
          return new Auy(this.parent, r, this.outerDeco, this.innerDeco, s, s);
        }
        markDirty(e, n) {
          super.markDirty(e, n), this.dom != this.nodeDOM && (e == 0 || n == this.nodeDOM.nodeValue.length) && (this.dirty = URe);
        }
        get domAtom() {
          return !1;
        }
        isText(e) {
          return this.node.text == e;
        }
      }, soa = class extends Yyn {
        parseRule() {
          return {
            ignore: !0
          };
        }
        matchesHack(t) {
          return this.dirty == B0e && this.dom.nodeName == t;
        }
        get domAtom() {
          return !0;
        }
        get ignoreForCoords() {
          return this.dom.nodeName == "IMG";
        }
      }, s1h = class extends EUt {
        constructor(t, e, n, i, r, s, o, a) {
          super(t, e, n, i, r, s, o), this.spec = a;
        }
        update(t, e, n, i) {
          if (this.dirty == URe) return !1;
          if (this.spec.update && (this.node.type == t.type || this.spec.multiType)) {
            let r = this.spec.update(t, e, n);
            return r && this.updateInner(t, e, n, i), r;
          } else return !this.contentDOM && !t.isLeaf ? !1 : super.update(t, e, n, i);
        }
        selectNode() {
          this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
        }
        deselectNode() {
          this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
        }
        setSelection(t, e, n, i) {
          this.spec.setSelection ? this.spec.setSelection(t, e, n.root) : super.setSelection(t, e, n, i);
        }
        destroy() {
          this.spec.destroy && this.spec.destroy(), super.destroy();
        }
        stopEvent(t) {
          return this.spec.stopEvent ? this.spec.stopEvent(t) : !1;
        }
        ignoreMutation(t) {
          return this.spec.ignoreMutation ? this.spec.ignoreMutation(t) : super.ignoreMutation(t);
        }
      }, Qyn = function (t) {
        t && (this.nodeName = t);
      }, Qyn.prototype = Object.create(null), RSt = [new Qyn()], o1h = class {
        constructor(t, e, n) {
          this.lock = e, this.view = n, this.index = 0, this.stack = [], this.changed = !1, this.top = t, this.preMatch = Sk1(t.node.content, t);
        }
        destroyBetween(t, e) {
          if (t != e) {
            for (let n = t; n < e; n++) this.top.children[n].destroy();
            this.top.children.splice(t, e - t), this.changed = !0;
          }
        }
        destroyRest() {
          this.destroyBetween(this.index, this.top.children.length);
        }
        syncToMarks(t, e, n, i) {
          let r = 0,
            s = this.stack.length >> 1,
            o = Math.min(s, t.length);
          for (; r < o && (r == s - 1 ? this.top : this.stack[r + 1 << 1]).matchesMark(t[r]) && t[r].type.spec.spanning !== !1;) r++;
          for (; r < s;) this.destroyRest(), this.top.dirty = B0e, this.index = this.stack.pop(), this.top = this.stack.pop(), s--;
          for (; s < t.length;) {
            this.stack.push(this.top, this.index + 1);
            let a = -1,
              l = this.top.children.length;
            i < this.preMatch.index && (l = Math.min(this.index + 3, l));
            for (let c = this.index; c < l; c++) {
              let u = this.top.children[c];
              if (u.matchesMark(t[s]) && !this.isLocked(u.dom)) {
                a = c;
                break;
              }
            }
            if (a < 0 && this.index < this.top.children.length) {
              let c = this.top.children[this.index];
              c instanceof Xyn && c.dirty != URe && c.mark.type == t[s].type && c.spec.update && !this.isLocked(c.dom) && c.spec.update(t[s]) && (c.mark = t[s], a = this.index, this.changed = !0);
            }
            if (a > -1) a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];else {
              let c = Xyn.create(this.top, t[s], e, n);
              this.top.children.splice(this.index, 0, c), this.top = c, this.changed = !0;
            }
            this.index = 0, s++;
          }
        }
        findNodeMatch(t, e, n, i) {
          let r = -1,
            s;
          if (i >= this.preMatch.index && (s = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && s.matchesNode(t, e, n)) r = this.top.children.indexOf(s, this.index);else for (let o = this.index, a = Math.min(this.top.children.length, o + 5); o < a; o++) {
            let l = this.top.children[o];
            if (l.matchesNode(t, e, n) && !this.preMatch.matched.has(l)) {
              r = o;
              break;
            }
          }
          return r < 0 ? !1 : (this.destroyBetween(this.index, r), this.index++, !0);
        }
        updateNodeAt(t, e, n, i, r) {
          let s = this.top.children[i];
          return s.dirty == URe && s.dom == s.contentDOM && (s.dirty = ASt), s.update(t, e, n, r) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
        }
        findIndexWithChild(t) {
          for (;;) {
            let e = t.parentNode;
            if (!e) return -1;
            if (e == this.top.contentDOM) {
              let n = t.pmViewDesc;
              if (n) {
                for (let i = this.index; i < this.top.children.length; i++) if (this.top.children[i] == n) return i;
              }
              return -1;
            }
            t = e;
          }
        }
        updateNextNode(t, e, n, i, r, s) {
          for (let o = this.index; o < this.top.children.length; o++) {
            let a = this.top.children[o];
            if (a instanceof EUt) {
              let l = this.preMatch.matched.get(a);
              if (l != null && l != r) return !1;
              let c = a.dom,
                u,
                d = this.isLocked(c) && !(t.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == t.text && a.dirty != URe && l3r(e, a.outerDeco));
              if (!d && a.update(t, e, n, i)) return this.destroyBetween(this.index, o), a.dom != c && (this.changed = !0), this.index++, !0;
              if (!d && (u = this.recreateWrapper(a, t, e, n, i, s))) return this.destroyBetween(this.index, o), this.top.children[this.index] = u, u.contentDOM && (u.dirty = ASt, u.updateChildren(i, s + 1), u.dirty = B0e), this.changed = !0, this.index++, !0;
              break;
            }
          }
          return !1;
        }
        recreateWrapper(t, e, n, i, r, s) {
          if (t.dirty || e.isAtom || !t.children.length || !t.node.content.eq(e.content) || !l3r(n, t.outerDeco) || !i.eq(t.innerDeco)) return null;
          let o = EUt.create(this.top, e, n, i, r, s);
          if (o.contentDOM) {
            o.children = t.children, t.children = [];
            for (let a of o.children) a.parent = o;
          }
          return t.destroy(), o;
        }
        addNode(t, e, n, i, r) {
          let s = EUt.create(this.top, t, e, n, i, r);
          s.contentDOM && s.updateChildren(i, r + 1), this.top.children.splice(this.index++, 0, s), this.changed = !0;
        }
        placeWidget(t, e, n) {
          let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
          if (i && i.matchesWidget(t) && (t == i.widget || !i.widget.type.toDOM.parentNode)) this.index++;else {
            let r = new ioa(this.top, t, e, n);
            this.top.children.splice(this.index++, 0, r), this.changed = !0;
          }
        }
        addTextblockHacks() {
          let t = this.top.children[this.index - 1],
            e = this.top;
          for (; t instanceof Xyn;) e = t, t = e.children[e.children.length - 1];
          (!t || !(t instanceof roa) || /\n$/.test(t.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(t.node.text)) && ((dne || NZ) && t && t.dom.contentEditable == "false" && this.addHackNode("IMG", e), this.addHackNode("BR", this.top));
        }
        addHackNode(t, e) {
          if (e == this.top && this.index < e.children.length && e.children[this.index].matchesHack(t)) this.index++;else {
            let n = document.createElement(t);
            t == "IMG" && (n.className = "ProseMirror-separator", n.alt = ""), t == "BR" && (n.className = "ProseMirror-trailingBreak");
            let i = new soa(this.top, [], n, null);
            e != this.top ? e.children.push(i) : e.children.splice(this.index++, 0, i), this.changed = !0;
          }
        }
        isLocked(t) {
          return this.lock && (t == this.lock || t.nodeType == 1 && t.contains(this.lock.parentNode));
        }
      }, ooa = dne || NZ && Qsa < 63, a1h = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i, aoa = {
        thead: ["table"],
        tbody: ["table"],
        tfoot: ["table"],
        caption: ["table"],
        colgroup: ["table"],
        col: ["table", "colgroup"],
        tr: ["table", "tbody"],
        td: ["table", "tbody", "tr"],
        th: ["table", "tbody", "tr"]
      }, Zyn = null, Moe = {}, Doe = {}, l1h = {
        touchstart: !0,
        touchmove: !0
      }, c1h = class {
        constructor() {
          this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = {
            time: 0,
            x: 0,
            y: 0,
            type: "",
            button: 0
          }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = Object.create(null), this.hideSelectionGuard = null;
        }
      }, Doe.keydown = (t, e) => {
        let n = e;
        if (t.input.shiftKey = n.keyCode == 16 || n.shiftKey, !Fyh(t) && (t.input.lastKeyCode = n.keyCode, t.input.lastKeyCodeTime = Date.now(), !(zHe && NZ && n.keyCode == 13))) if (n.keyCode != 229 && t.domObserver.forceFlush(), CUt && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) {
          let i = Date.now();
          t.input.lastIOSEnter = i, t.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
            t.input.lastIOSEnter == i && (t.someProp("handleKeyDown", r => r(t, SUt(13, "Enter"))), t.input.lastIOSEnter = 0);
          }, 200);
        } else t.someProp("handleKeyDown", i => i(t, n)) || Lk1(t, n) ? n.preventDefault() : _it(t, "key");
      }, Doe.keyup = (t, e) => {
        e.keyCode == 16 && (t.input.shiftKey = !1);
      }, Doe.keypress = (t, e) => {
        let n = e;
        if (Fyh(t) || !n.charCode || n.ctrlKey && !n.altKey || F0e && n.metaKey) return;
        if (t.someProp("handleKeyPress", r => r(t, n))) {
          n.preventDefault();
          return;
        }
        let i = t.state.selection;
        if (!(i instanceof r_) || !i.$from.sameParent(i.$to)) {
          let r = String.fromCharCode(n.charCode),
            s = () => t.state.tr.insertText(r).scrollIntoView();
          !/[\r\n]/.test(r) && !t.someProp("handleTextInput", o => o(t, i.$from.pos, i.$to.pos, r, s)) && t.dispatch(s()), n.preventDefault();
        }
      }, loa = F0e ? "metaKey" : "ctrlKey", Moe.mousedown = (t, e) => {
        let n = e;
        t.input.shiftKey = n.shiftKey;
        let i = qsa(t),
          r = Date.now(),
          s = "singleClick";
        r - t.input.lastClick.time < 500 && qk1(n, t.input.lastClick) && !n[loa] && t.input.lastClick.button == n.button && (t.input.lastClick.type == "singleClick" ? s = "doubleClick" : t.input.lastClick.type == "doubleClick" && (s = "tripleClick")), t.input.lastClick = {
          time: r,
          x: n.clientX,
          y: n.clientY,
          type: s,
          button: n.button
        }, t.input.mouseDown && t.input.mouseDown.done();
        let o = t.posAtCoords(Edi(n));
        o && (s == "singleClick" ? t.input.mouseDown = new u1h(t, o, n, !!i) : (s == "doubleClick" ? Yk1 : Xk1)(t, o.pos, o.inside, n) ? n.preventDefault() : _it(t, "pointer"));
      }, coa = class {
        constructor(t) {
          this.view = t, this.mightDrag = null, t.root.addEventListener("mouseup", this.up = this.up.bind(this)), t.root.addEventListener("mousemove", this.move = this.move.bind(this));
        }
        up(t) {
          this.done();
        }
        move(t) {
          t.buttons == 0 && this.done();
        }
        done() {
          this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
        }
        delaySelUpdate() {
          return !1;
        }
      }, u1h = class extends coa {
        constructor(t, e, n, i) {
          super(t), this.pos = e, this.event = n, this.flushed = i, this.delayedSelectionSync = !1, this.startDoc = t.state.doc, this.selectNode = !!n[loa], this.allowDefault = n.shiftKey;
          let r, s;
          if (e.inside > -1) r = t.state.doc.nodeAt(e.inside), s = e.inside;else {
            let c = t.state.doc.resolve(e.pos);
            r = c.parent, s = c.depth ? c.before() : 0;
          }
          const o = i ? null : n.target,
            a = o ? t.docView.nearestDesc(o, !0) : null;
          this.target = a && a.nodeDOM.nodeType == 1 ? a.nodeDOM : null;
          let {
            selection: l
          } = t.state;
          n.button == 0 && (r.type.spec.draggable && r.type.spec.selectable !== !1 || l instanceof O1 && l.from <= s && l.to > s) && (this.mightDrag = {
            node: r,
            pos: s,
            addAttr: !!(this.target && !this.target.draggable),
            setUneditable: !!(this.target && O0e && !this.target.hasAttribute("contentEditable"))
          }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
            this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
          }, 20), this.view.domObserver.start()), _it(t, "pointer");
        }
        done() {
          super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
            this.view.isDestroyed || vit(this.view);
          });
        }
        up(t) {
          if (this.done(), !this.view.dom.contains(t.target)) return;
          let e = this.pos;
          this.view.state.doc != this.startDoc && (e = this.view.posAtCoords(Edi(t))), this.updateAllowDefault(t), this.allowDefault || !e ? _it(this.view, "pointer") : Kk1(this.view, e.pos, e.inside, t, this.selectNode) ? t.preventDefault() : t.button == 0 && (this.flushed || dne && this.mightDrag && !this.mightDrag.node.isAtom || NZ && !this.view.state.selection.visible && Math.min(Math.abs(e.pos - this.view.state.selection.from), Math.abs(e.pos - this.view.state.selection.to)) <= 2) ? (Idi(this.view, kS.near(this.view.state.doc.resolve(e.pos)), "pointer"), t.preventDefault()) : _it(this.view, "pointer");
        }
        move(t) {
          this.updateAllowDefault(t), _it(this.view, "pointer"), super.move(t);
        }
        updateAllowDefault(t) {
          !this.allowDefault && (Math.abs(this.event.x - t.clientX) > 4 || Math.abs(this.event.y - t.clientY) > 4) && (this.allowDefault = !0);
        }
        delaySelUpdate() {
          return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
        }
      }, d1h = class extends coa {
        constructor(t, e) {
          super(t), this.startSelection = e, this.startDoc = t.state.doc;
        }
        move(t) {
          if (t.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
            this.done();
            return;
          }
          t.preventDefault(), _it(this.view, "pointer");
          let e = this.view.posAtCoords(Edi(t)),
            n = e && Oyh(this.view, e.inside, !1);
          if (!n) return;
          let {
              doc: i
            } = this.view.state,
            r = this.startSelection,
            [s, o] = n.from < r.from ? [r.to, n.from] : [r.from, n.to];
          Idi(this.view, r_.create(i, s, o), "pointer");
        }
      }, Moe.touchstart = t => {
        t.input.lastTouch = Date.now(), qsa(t), _it(t, "pointer");
      }, Moe.touchmove = t => {
        t.input.lastTouch = Date.now(), _it(t, "pointer");
      }, Moe.contextmenu = t => qsa(t), h1h = zHe ? 5e3 : -1, Doe.compositionstart = Doe.compositionupdate = t => {
        if (!t.composing) {
          t.domObserver.flush();
          let {
              state: e
            } = t,
            n = e.selection.$to;
          if (e.selection instanceof r_ && (e.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some(i => i.type.spec.inclusive === !1) || NZ && Zsa && Zk1(t))) t.markCursor = t.state.storedMarks || n.marks(), u3r(t, !0), t.markCursor = null;else if (u3r(t, !e.selection.empty), O0e && e.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length) {
            let i = t.domSelectionRange();
            for (let r = i.focusNode, s = i.focusOffset; r && r.nodeType == 1 && s != 0;) {
              let o = s < 0 ? r.lastChild : r.childNodes[s - 1];
              if (!o) break;
              if (o.nodeType == 3) {
                let a = t.domSelection();
                a && a.collapse(o, o.nodeValue.length);
                break;
              } else r = o, s = -1;
            }
          }
          t.input.composing = !0;
        }
        Byh(t, h1h);
      }, Doe.compositionend = (t, e) => {
        t.composing && (t.input.composing = !1, t.input.compositionEndedAt = Date.now(), t.input.compositionPendingChanges = t.domObserver.pendingRecords().length ? t.input.compositionID : 0, t.input.compositionNode = null, t.input.badSafariComposition ? t.domObserver.forceFlush() : t.input.compositionPendingChanges && Promise.resolve().then(() => t.domObserver.flush()), t.input.compositionID++, Byh(t, 20));
      }, Jyn = yhe && yit < 15 || CUt && t1h < 604, Moe.copy = Doe.cut = (t, e) => {
        let n = e,
          i = t.state.selection,
          r = n.type == "cut";
        if (i.empty) return;
        let s = Jyn ? null : n.clipboardData,
          o = i.content(),
          {
            dom: a,
            text: l
          } = jsa(t, o);
        s ? (n.preventDefault(), s.clearData(), s.setData("text/html", a.innerHTML), s.setData("text/plain", l)) : e01(t, a), r && t.dispatch(t.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
      }, Doe.paste = (t, e) => {
        let n = e;
        if (t.composing && !zHe) return;
        let i = Jyn ? null : n.clipboardData,
          r = t.input.shiftKey && t.input.lastKeyCode != 45;
        i && xdi(t, jyh(i), i.getData("text/html"), r, n) ? n.preventDefault() : n01(t, n);
      }, uoa = class {
        constructor(t, e, n) {
          this.slice = t, this.move = e, this.node = n;
        }
      }, p1h = F0e ? "altKey" : "ctrlKey", Moe.dragstart = (t, e) => {
        let n = e,
          i = t.input.mouseDown;
        if (i && i.done(), !n.dataTransfer) return;
        let r = t.state.selection,
          s = r.empty ? null : t.posAtCoords(Edi(n)),
          o;
        if (!(s && s.pos >= r.from && s.pos <= (r instanceof O1 ? r.to - 1 : r.to))) {
          if (i && i.mightDrag) o = O1.create(t.state.doc, i.mightDrag.pos);else if (n.target && n.target.nodeType == 1) {
            let d = t.docView.nearestDesc(n.target, !0);
            d && d.node.type.spec.draggable && d != t.docView && (o = O1.create(t.state.doc, d.posBefore));
          }
        }
        let a = (o || t.state.selection).content(),
          {
            dom: l,
            text: c,
            slice: u
          } = jsa(t, a);
        (!n.dataTransfer.files.length || !NZ || Qsa > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(Jyn ? "Text" : "text/html", l.innerHTML), n.dataTransfer.effectAllowed = "copyMove", Jyn || n.dataTransfer.setData("text/plain", c), t.dragging = new uoa(u, $yh(t, n), o);
      }, Moe.dragend = t => {
        let e = t.dragging;
        window.setTimeout(() => {
          t.dragging == e && (t.dragging = null);
        }, 50);
      }, Doe.dragover = Doe.dragenter = (t, e) => e.preventDefault(), Doe.drop = (t, e) => {
        try {
          i01(t, e, t.dragging);
        } finally {
          t.dragging = null;
        }
      }, Moe.focus = t => {
        t.input.lastFocus = Date.now(), t.focused || (t.domObserver.stop(), t.dom.classList.add("ProseMirror-focused"), t.domObserver.start(), t.focused = !0, setTimeout(() => {
          t.docView && t.hasFocus() && !t.domObserver.currentSelection.eq(t.domSelectionRange()) && vit(t);
        }, 20));
      }, Moe.blur = (t, e) => {
        let n = e;
        t.focused && (t.domObserver.stop(), t.dom.classList.remove("ProseMirror-focused"), t.domObserver.start(), n.relatedTarget && t.dom.contains(n.relatedTarget) && t.domObserver.currentSelection.clear(), t.focused = !1);
      }, Moe.beforeinput = (t, e) => {
        if (zHe && e.inputType == "deleteContentBackward") {
          t.domObserver.flushSoon();
          let {
            domChangeCount: i
          } = t.input;
          setTimeout(() => {
            if (t.input.domChangeCount != i || (t.dom.blur(), t.focus(), t.someProp("handleKeyDown", s => s(t, SUt(8, "Backspace"))))) return;
            let {
              $cursor: r
            } = t.state.selection;
            r && r.pos > 0 && t.dispatch(t.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
          }, 50);
        }
      };