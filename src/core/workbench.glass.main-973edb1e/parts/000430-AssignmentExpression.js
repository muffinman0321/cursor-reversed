lUt = class lvu {
        constructor(e, n) {
          this.schema = e, this.rules = n, this.tags = [], this.styles = [];
          let i = this.matchedStyles = [];
          n.forEach(r => {
            if (g11(r)) this.tags.push(r);else if (v11(r)) {
              let s = /[^=]*/.exec(r.style)[0];
              i.indexOf(s) < 0 && i.push(s), this.styles.push(r);
            }
          }), this.normalizeLists = !this.tags.some(r => {
            if (!/^(ul|ol)\b/.test(r.tag) || !r.node) return !1;
            let s = e.nodes[r.node];
            return s.contentMatch.matchType(s);
          });
        }
        parse(e, n = {}) {
          let i = new Xia(this, n, !1);
          return i.addAll(e, mO.none, n.from, n.to), i.finish();
        }
        parseSlice(e, n = {}) {
          let i = new Xia(this, n, !0);
          return i.addAll(e, mO.none, n.from, n.to), Eg.maxOpen(i.finish());
        }
        matchTag(e, n, i) {
          for (let r = i ? this.tags.indexOf(i) + 1 : 0; r < this.tags.length; r++) {
            let s = this.tags[r];
            if (b11(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || n.matchesContext(s.context))) {
              if (s.getAttrs) {
                let o = s.getAttrs(e);
                if (o === !1) continue;
                s.attrs = o || void 0;
              }
              return s;
            }
          }
        }
        matchStyle(e, n, i, r) {
          for (let s = r ? this.styles.indexOf(r) + 1 : 0; s < this.styles.length; s++) {
            let o = this.styles[s],
              a = o.style;
            if (!(a.indexOf(e) != 0 || o.context && !i.matchesContext(o.context) || a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != n))) {
              if (o.getAttrs) {
                let l = o.getAttrs(n);
                if (l === !1) continue;
                o.attrs = l || void 0;
              }
              return o;
            }
          }
        }
        static schemaRules(e) {
          let n = [];
          function i(r) {
            let s = r.priority == null ? 50 : r.priority,
              o = 0;
            for (; o < n.length; o++) {
              let a = n[o];
              if ((a.priority == null ? 50 : a.priority) < s) break;
            }
            n.splice(o, 0, r);
          }
          for (let r in e.marks) {
            let s = e.marks[r].spec.parseDOM;
            s && s.forEach(o => {
              i(o = Hvh(o)), o.mark || o.ignore || o.clearMark || (o.mark = r);
            });
          }
          for (let r in e.nodes) {
            let s = e.nodes[r].spec.parseDOM;
            s && s.forEach(o => {
              i(o = Hvh(o)), o.node || o.ignore || o.mark || (o.node = r);
            });
          }
          return n;
        }
        static fromSchema(e) {
          return e.cached.domParser || (e.cached.domParser = new lvu(e, lvu.schemaRules(e)));
        }
      }, Kia = {
        address: !0,
        article: !0,
        aside: !0,
        blockquote: !0,
        body: !0,
        canvas: !0,
        dd: !0,
        div: !0,
        dl: !0,
        fieldset: !0,
        figcaption: !0,
        figure: !0,
        footer: !0,
        form: !0,
        h1: !0,
        h2: !0,
        h3: !0,
        h4: !0,
        h5: !0,
        h6: !0,
        header: !0,
        hgroup: !0,
        hr: !0,
        li: !0,
        noscript: !0,
        ol: !0,
        output: !0,
        p: !0,
        pre: !0,
        section: !0,
        table: !0,
        tfoot: !0,
        ul: !0
      }, Qvh = {
        head: !0,
        noscript: !0,
        object: !0,
        script: !0,
        style: !0,
        title: !0
      }, Yia = {
        ol: !0,
        ul: !0
      }, Cyn = 1, dDr = 2, Tyn = 4, Kui = class {
        constructor(t, e, n, i, r, s) {
          this.type = t, this.attrs = e, this.marks = n, this.solid = i, this.options = s, this.content = [], this.activeMarks = mO.none, this.match = r || (s & Tyn ? null : t.contentMatch);
        }
        findWrapping(t) {
          if (!this.match) {
            if (!this.type) return [];
            let e = this.type.contentMatch.fillBefore(xp.from(t));
            if (e) this.match = this.type.contentMatch.matchFragment(e);else {
              let n = this.type.contentMatch,
                i;
              return (i = n.findWrapping(t.type)) ? (this.match = n, i) : null;
            }
          }
          return this.match.findWrapping(t.type);
        }
        finish(t) {
          if (!(this.options & Cyn)) {
            let n = this.content[this.content.length - 1],
              i;
            if (n && n.isText && (i = /[ \t\r\n\u000c]+$/.exec(n.text))) {
              let r = n;
              n.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = r.withText(r.text.slice(0, r.text.length - i[0].length));
            }
          }
          let e = xp.from(this.content);
          return !t && this.match && (e = e.append(this.match.fillBefore(xp.empty, !0))), this.type ? this.type.create(this.attrs, e, this.marks) : e;
        }
        inlineContext(t) {
          return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : t.parentNode && !Kia.hasOwnProperty(t.parentNode.nodeName.toLowerCase());
        }
      }, Xia = class {
        constructor(t, e, n) {
          this.parser = t, this.options = e, this.isOpen = n, this.open = 0, this.localPreserveWS = !1;
          let i = e.topNode,
            r,
            s = $vh(null, e.preserveWhitespace, 0) | (n ? Tyn : 0);
          i ? r = new Kui(i.type, i.attrs, mO.none, !0, e.topMatch || i.type.contentMatch, s) : n ? r = new Kui(null, null, mO.none, !0, null, s) : r = new Kui(t.schema.topNodeType, null, mO.none, !0, null, s), this.nodes = [r], this.find = e.findPositions, this.needsBlock = !1;
        }
        get top() {
          return this.nodes[this.open];
        }
        addDOM(t, e) {
          t.nodeType == 3 ? this.addTextNode(t, e) : t.nodeType == 1 && this.addElement(t, e);
        }
        addTextNode(t, e) {
          let n = t.nodeValue,
            i = this.top,
            r = i.options & dDr ? "full" : this.localPreserveWS || (i.options & Cyn) > 0,
            {
              schema: s
            } = this.parser;
          if (r === "full" || i.inlineContext(t) || /[^ \t\r\n\u000c]/.test(n)) {
            if (r) {
              if (r === "full") n = n.replace(/\r\n?/g, `
`);else if (s.linebreakReplacement && /[\r\n]/.test(n) && this.top.findWrapping(s.linebreakReplacement.create())) {
                let o = n.split(/\r?\n|\r/);
                for (let a = 0; a < o.length; a++) a && this.insertNode(s.linebreakReplacement.create(), e, !0), o[a] && this.insertNode(s.text(o[a]), e, !/\S/.test(o[a]));
                n = "";
              } else n = n.replace(/\r?\n|\r/g, " ");
            } else if (n = n.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1) {
              let o = i.content[i.content.length - 1],
                a = t.previousSibling;
              (!o || a && a.nodeName == "BR" || o.isText && /[ \t\r\n\u000c]$/.test(o.text)) && (n = n.slice(1));
            }
            n && this.insertNode(s.text(n), e, !/\S/.test(n)), this.findInText(t);
          } else this.findInside(t);
        }
        addElement(t, e, n) {
          let i = this.localPreserveWS,
            r = this.top;
          (t.tagName == "PRE" || /pre/.test(t.style && t.style.whiteSpace)) && (this.localPreserveWS = !0);
          let s = t.nodeName.toLowerCase(),
            o;
          Yia.hasOwnProperty(s) && this.parser.normalizeLists && _11(t);
          let a = this.options.ruleFromNode && this.options.ruleFromNode(t) || (o = this.parser.matchTag(t, this, n));
          e: if (a ? a.ignore : Qvh.hasOwnProperty(s)) this.findInside(t), this.ignoreFallback(t, e);else if (!a || a.skip || a.closeParent) {
            a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (t = a.skip);
            let l,
              c = this.needsBlock;
            if (Kia.hasOwnProperty(s)) r.content.length && r.content[0].isInline && this.open && (this.open--, r = this.top), l = !0, r.type || (this.needsBlock = !0);else if (!t.firstChild) {
              this.leafFallback(t, e);
              break e;
            }
            let u = a && a.skip ? e : this.readStyles(t, e);
            u && this.addAll(t, u), l && this.sync(r), this.needsBlock = c;
          } else {
            let l = this.readStyles(t, e);
            l && this.addElementByRule(t, a, l, a.consuming === !1 ? o : void 0);
          }
          this.localPreserveWS = i;
        }
        leafFallback(t, e) {
          t.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(t.ownerDocument.createTextNode(`
`), e);
        }
        ignoreFallback(t, e) {
          t.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), e, !0);
        }
        readStyles(t, e) {
          let n = t.style;
          if (n && n.length) for (let i = 0; i < this.parser.matchedStyles.length; i++) {
            let r = this.parser.matchedStyles[i],
              s = n.getPropertyValue(r);
            if (s) for (let o = void 0;;) {
              let a = this.parser.matchStyle(r, s, this, o);
              if (!a) break;
              if (a.ignore) return null;
              if (a.clearMark ? e = e.filter(l => !a.clearMark(l)) : e = e.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1) o = a;else break;
            }
          }
          return e;
        }
        addElementByRule(t, e, n, i) {
          let r, s;
          if (e.node) {
            if (s = this.parser.schema.nodes[e.node], s.isLeaf) this.insertNode(s.create(e.attrs), n, t.nodeName == "BR") || this.leafFallback(t, n);else {
              let a = this.enter(s, e.attrs || null, n, e.preserveWhitespace);
              a && (r = !0, n = a);
            }
          } else {
            let a = this.parser.schema.marks[e.mark];
            n = n.concat(a.create(e.attrs));
          }
          let o = this.top;
          if (s && s.isLeaf) this.findInside(t);else if (i) this.addElement(t, n, i);else if (e.getContent) this.findInside(t), e.getContent(t, this.parser.schema).forEach(a => this.insertNode(a, n, !1));else {
            let a = t;
            typeof e.contentElement == "string" ? a = t.querySelector(e.contentElement) : typeof e.contentElement == "function" ? a = e.contentElement(t) : e.contentElement && (a = e.contentElement), this.findAround(t, a, !0), this.addAll(a, n), this.findAround(t, a, !1);
          }
          r && this.sync(o) && this.open--;
        }
        addAll(t, e, n, i) {
          let r = n || 0;
          for (let s = n ? t.childNodes[n] : t.firstChild, o = i == null ? null : t.childNodes[i]; s != o; s = s.nextSibling, ++r) this.findAtPoint(t, r), this.addDOM(s, e);
          this.findAtPoint(t, r);
        }
        findPlace(t, e, n) {
          let i, r;
          for (let s = this.open, o = 0; s >= 0; s--) {
            let a = this.nodes[s],
              l = a.findWrapping(t);
            if (l && (!i || i.length > l.length + o) && (i = l, r = a, !l.length)) break;
            if (a.solid) {
              if (n) break;
              o += 2;
            }
          }
          if (!i) return null;
          this.sync(r);
          for (let s = 0; s < i.length; s++) e = this.enterInner(i[s], null, e, !1);
          return e;
        }
        insertNode(t, e, n) {
          if (t.isInline && this.needsBlock && !this.top.type) {
            let r = this.textblockFromContext();
            r && (e = this.enterInner(r, null, e));
          }
          let i = this.findPlace(t, e, n);
          if (i) {
            this.closeExtra();
            let r = this.top;
            r.match && (r.match = r.match.matchType(t.type));
            let s = mO.none;
            for (let o of i.concat(t.marks)) (r.type ? r.type.allowsMarkType(o.type) : Wvh(o.type, t.type)) && (s = o.addToSet(s));
            return r.content.push(t.mark(s)), !0;
          }
          return !1;
        }
        enter(t, e, n, i) {
          let r = this.findPlace(t.create(e), n, !1);
          return r && (r = this.enterInner(t, e, n, !0, i)), r;
        }
        enterInner(t, e, n, i = !1, r) {
          this.closeExtra();
          let s = this.top;
          s.match = s.match && s.match.matchType(t);
          let o = $vh(t, r, s.options);
          s.options & Tyn && s.content.length == 0 && (o |= Tyn);
          let a = mO.none;
          return n = n.filter(l => (s.type ? s.type.allowsMarkType(l.type) : Wvh(l.type, t)) ? (a = l.addToSet(a), !1) : !0), this.nodes.push(new Kui(t, e, a, i, null, o)), this.open++, n;
        }
        closeExtra(t = !1) {
          let e = this.nodes.length - 1;
          if (e > this.open) {
            for (; e > this.open; e--) this.nodes[e - 1].content.push(this.nodes[e].finish(t));
            this.nodes.length = this.open + 1;
          }
        }
        finish() {
          return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
        }
        sync(t) {
          for (let e = this.open; e >= 0; e--) {
            if (this.nodes[e] == t) return this.open = e, !0;
            this.localPreserveWS && (this.nodes[e].options |= Cyn);
          }
          return !1;
        }
        get currentPos() {
          this.closeExtra();
          let t = 0;
          for (let e = this.open; e >= 0; e--) {
            let n = this.nodes[e].content;
            for (let i = n.length - 1; i >= 0; i--) t += n[i].nodeSize;
            e && t++;
          }
          return t;
        }
        findAtPoint(t, e) {
          if (this.find) for (let n = 0; n < this.find.length; n++) this.find[n].node == t && this.find[n].offset == e && (this.find[n].pos = this.currentPos);
        }
        findInside(t) {
          if (this.find) for (let e = 0; e < this.find.length; e++) this.find[e].pos == null && t.nodeType == 1 && t.contains(this.find[e].node) && (this.find[e].pos = this.currentPos);
        }
        findAround(t, e, n) {
          if (t != e && this.find) for (let i = 0; i < this.find.length; i++) this.find[i].pos == null && t.nodeType == 1 && t.contains(this.find[i].node) && e.compareDocumentPosition(this.find[i].node) & (n ? 2 : 4) && (this.find[i].pos = this.currentPos);
        }
        findInText(t) {
          if (this.find) for (let e = 0; e < this.find.length; e++) this.find[e].node == t && (this.find[e].pos = this.currentPos - (t.nodeValue.length - this.find[e].offset));
        }
        matchesContext(t) {
          if (t.indexOf("|") > -1) return t.split(/\s*\|\s*/).some(this.matchesContext, this);
          let e = t.split("/"),
            n = this.options.context,
            i = !this.isOpen && (!n || n.parent.type == this.nodes[0].type),
            r = -(n ? n.depth + 1 : 0) + (i ? 0 : 1),
            s = (o, a) => {
              for (; o >= 0; o--) {
                let l = e[o];
                if (l == "") {
                  if (o == e.length - 1 || o == 0) continue;
                  for (; a >= r; a--) if (s(o - 1, a)) return !0;
                  return !1;
                } else {
                  let c = a > 0 || a == 0 && i ? this.nodes[a].type : n && a >= r ? n.node(a - r).type : null;
                  if (!c || c.name != l && !c.isInGroup(l)) return !1;
                  a--;
                }
              }
              return !0;
            };
          return s(e.length - 1, this.open);
        }
        textblockFromContext() {
          let t = this.options.context;
          if (t) for (let e = t.depth; e >= 0; e--) {
            let n = t.node(e).contentMatchAt(t.indexAfter(e)).defaultType;
            if (n && n.isTextblock && n.defaultAttrs) return n;
          }
          for (let e in this.parser.schema.nodes) {
            let n = this.parser.schema.nodes[e];
            if (n.isTextblock && n.defaultAttrs) return n;
          }
        }
      }, Eyn = class yuy {
        constructor(e, n) {
          this.nodes = e, this.marks = n;
        }
        serializeFragment(e, n = {}, i) {
          i || (i = lDr(n).createDocumentFragment());
          let r = i,
            s = [];
          return e.forEach(o => {
            if (s.length || o.marks.length) {
              let a = 0,
                l = 0;
              for (; a < s.length && l < o.marks.length;) {
                let c = o.marks[l];
                if (!this.marks[c.type.name]) {
                  l++;
                  continue;
                }
                if (!c.eq(s[a][0]) || c.type.spec.spanning === !1) break;
                a++, l++;
              }
              for (; a < s.length;) r = s.pop()[1];
              for (; l < o.marks.length;) {
                let c = o.marks[l++],
                  u = this.serializeMark(c, o.isInline, n);
                u && (s.push([c, r]), r.appendChild(u.dom), r = u.contentDOM || u.dom);
              }
            }
            r.appendChild(this.serializeNodeInner(o, n));
          }), i;
        }
        serializeNodeInner(e, n) {
          if (e.isText) return lDr(n).createTextNode(e.text);
          let {
            dom: i,
            contentDOM: r
          } = cDr(lDr(n), this.nodes[e.type.name](e), null, e.attrs);
          if (r) {
            if (e.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
            this.serializeFragment(e.content, n, r);
          }
          return i;
        }
        serializeNode(e, n = {}) {
          let i = this.serializeNodeInner(e, n);
          for (let r = e.marks.length - 1; r >= 0; r--) {
            let s = this.serializeMark(e.marks[r], e.isInline, n);
            s && ((s.contentDOM || s.dom).appendChild(i), i = s.dom);
          }
          return i;
        }
        serializeMark(e, n, i = {}) {
          let r = this.marks[e.type.name];
          return r && cDr(lDr(i), r(e, n), null, e.attrs);
        }
        static renderSpec(e, n, i = null, r) {
          return typeof n == "string" ? {
            dom: e.createTextNode(n)
          } : cDr(e, n, i, r);
        }
        static fromSchema(e) {
          return e.cached.domSerializer || (e.cached.domSerializer = new yuy(this.nodesFromSchema(e), this.marksFromSchema(e)));
        }
        static nodesFromSchema(e) {
          let n = Gvh(e.nodes);
          return n.text || (n.text = i => i.text), n;
        }
        static marksFromSchema(e) {
          return Gvh(e.marks);
        }
      }, Qia = new WeakMap()