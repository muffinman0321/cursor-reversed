Wvt = class bUa {
        constructor(t, n) {
          this.schema = t, this.rules = n, this.tags = [], this.styles = [];
          let i = this.matchedStyles = [];
          n.forEach(r => {
            if (xtf(r)) this.tags.push(r);else if (Atf(r)) {
              let s = /[^=]*/.exec(r.style)[0];
              i.indexOf(s) < 0 && i.push(s), this.styles.push(r);
            }
          }), this.normalizeLists = !this.tags.some(r => {
            if (!/^(ul|ol)\b/.test(r.tag) || !r.node) return !1;
            let s = t.nodes[r.node];
            return s.contentMatch.matchType(s);
          });
        }
        parse(t, n = {}) {
          let i = new Ufs(this, n, !1);
          return i.addAll(t, AD.none, n.from, n.to), i.finish();
        }
        parseSlice(t, n = {}) {
          let i = new Ufs(this, n, !0);
          return i.addAll(t, AD.none, n.from, n.to), gm.maxOpen(i.finish());
        }
        matchTag(t, n, i) {
          for (let r = i ? this.tags.indexOf(i) + 1 : 0; r < this.tags.length; r++) {
            let s = this.tags[r];
            if (Mtf(t, s.tag) && (s.namespace === void 0 || t.namespaceURI == s.namespace) && (!s.context || n.matchesContext(s.context))) {
              if (s.getAttrs) {
                let o = s.getAttrs(t);
                if (o === !1) continue;
                s.attrs = o || void 0;
              }
              return s;
            }
          }
        }
        matchStyle(t, n, i, r) {
          for (let s = r ? this.styles.indexOf(r) + 1 : 0; s < this.styles.length; s++) {
            let o = this.styles[s],
              a = o.style;
            if (!(a.indexOf(t) != 0 || o.context && !i.matchesContext(o.context) || a.length > t.length && (a.charCodeAt(t.length) != 61 || a.slice(t.length + 1) != n))) {
              if (o.getAttrs) {
                let c = o.getAttrs(n);
                if (c === !1) continue;
                o.attrs = c || void 0;
              }
              return o;
            }
          }
        }
        static schemaRules(t) {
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
          for (let r in t.marks) {
            let s = t.marks[r].spec.parseDOM;
            s && s.forEach(o => {
              i(o = dpl(o)), o.mark || o.ignore || o.clearMark || (o.mark = r);
            });
          }
          for (let r in t.nodes) {
            let s = t.nodes[r].spec.parseDOM;
            s && s.forEach(o => {
              i(o = dpl(o)), o.node || o.ignore || o.mark || (o.node = r);
            });
          }
          return n;
        }
        static fromSchema(t) {
          return t.cached.domParser || (t.cached.domParser = new bUa(t, bUa.schemaRules(t)));
        }
      }, Ffs = {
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
      }, ypl = {
        head: !0,
        noscript: !0,
        object: !0,
        script: !0,
        style: !0,
        title: !0
      }, Bfs = {
        ol: !0,
        ul: !0
      }, f6t = 1, RIi = 2, v6t = 4, _Cn = class {
        constructor(e, t, n, i, r, s) {
          this.type = e, this.attrs = t, this.marks = n, this.solid = i, this.options = s, this.content = [], this.activeMarks = AD.none, this.match = r || (s & v6t ? null : e.contentMatch);
        }
        findWrapping(e) {
          if (!this.match) {
            if (!this.type) return [];
            let t = this.type.contentMatch.fillBefore(jd.from(e));
            if (t) this.match = this.type.contentMatch.matchFragment(t);else {
              let n = this.type.contentMatch,
                i;
              return (i = n.findWrapping(e.type)) ? (this.match = n, i) : null;
            }
          }
          return this.match.findWrapping(e.type);
        }
        finish(e) {
          if (!(this.options & f6t)) {
            let n = this.content[this.content.length - 1],
              i;
            if (n && n.isText && (i = /[ \t\r\n\u000c]+$/.exec(n.text))) {
              let r = n;
              n.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = r.withText(r.text.slice(0, r.text.length - i[0].length));
            }
          }
          let t = jd.from(this.content);
          return !e && this.match && (t = t.append(this.match.fillBefore(jd.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
        }
        inlineContext(e) {
          return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ffs.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
        }
      }, Ufs = class {
        constructor(e, t, n) {
          this.parser = e, this.options = t, this.isOpen = n, this.open = 0, this.localPreserveWS = !1;
          let i = t.topNode,
            r,
            s = upl(null, t.preserveWhitespace, 0) | (n ? v6t : 0);
          i ? r = new _Cn(i.type, i.attrs, AD.none, !0, t.topMatch || i.type.contentMatch, s) : n ? r = new _Cn(null, null, AD.none, !0, null, s) : r = new _Cn(e.schema.topNodeType, null, AD.none, !0, null, s), this.nodes = [r], this.find = t.findPositions, this.needsBlock = !1;
        }
        get top() {
          return this.nodes[this.open];
        }
        addDOM(e, t) {
          e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
        }
        addTextNode(e, t) {
          let n = e.nodeValue,
            i = this.top,
            r = i.options & RIi ? "full" : this.localPreserveWS || (i.options & f6t) > 0,
            {
              schema: s
            } = this.parser;
          if (r === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(n)) {
            if (r) {
              if (r === "full") n = n.replace(/\r\n?/g, `
`);else if (s.linebreakReplacement && /[\r\n]/.test(n) && this.top.findWrapping(s.linebreakReplacement.create())) {
                let o = n.split(/\r?\n|\r/);
                for (let a = 0; a < o.length; a++) a && this.insertNode(s.linebreakReplacement.create(), t, !0), o[a] && this.insertNode(s.text(o[a]), t, !/\S/.test(o[a]));
                n = "";
              } else n = n.replace(/\r?\n|\r/g, " ");
            } else if (n = n.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1) {
              let o = i.content[i.content.length - 1],
                a = e.previousSibling;
              (!o || a && a.nodeName == "BR" || o.isText && /[ \t\r\n\u000c]$/.test(o.text)) && (n = n.slice(1));
            }
            n && this.insertNode(s.text(n), t, !/\S/.test(n)), this.findInText(e);
          } else this.findInside(e);
        }
        addElement(e, t, n) {
          let i = this.localPreserveWS,
            r = this.top;
          (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
          let s = e.nodeName.toLowerCase(),
            o;
          Bfs.hasOwnProperty(s) && this.parser.normalizeLists && Rtf(e);
          let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (o = this.parser.matchTag(e, this, n));
          e: if (a ? a.ignore : ypl.hasOwnProperty(s)) this.findInside(e), this.ignoreFallback(e, t);else if (!a || a.skip || a.closeParent) {
            a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
            let c,
              l = this.needsBlock;
            if (Ffs.hasOwnProperty(s)) r.content.length && r.content[0].isInline && this.open && (this.open--, r = this.top), c = !0, r.type || (this.needsBlock = !0);else if (!e.firstChild) {
              this.leafFallback(e, t);
              break e;
            }
            let u = a && a.skip ? t : this.readStyles(e, t);
            u && this.addAll(e, u), c && this.sync(r), this.needsBlock = l;
          } else {
            let c = this.readStyles(e, t);
            c && this.addElementByRule(e, a, c, a.consuming === !1 ? o : void 0);
          }
          this.localPreserveWS = i;
        }
        leafFallback(e, t) {
          e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
        }
        ignoreFallback(e, t) {
          e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
        }
        readStyles(e, t) {
          let n = e.style;
          if (n && n.length) for (let i = 0; i < this.parser.matchedStyles.length; i++) {
            let r = this.parser.matchedStyles[i],
              s = n.getPropertyValue(r);
            if (s) for (let o = void 0;;) {
              let a = this.parser.matchStyle(r, s, this, o);
              if (!a) break;
              if (a.ignore) return null;
              if (a.clearMark ? t = t.filter(c => !a.clearMark(c)) : t = t.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1) o = a;else break;
            }
          }
          return t;
        }
        addElementByRule(e, t, n, i) {
          let r, s;
          if (t.node) {
            if (s = this.parser.schema.nodes[t.node], s.isLeaf) this.insertNode(s.create(t.attrs), n, e.nodeName == "BR") || this.leafFallback(e, n);else {
              let a = this.enter(s, t.attrs || null, n, t.preserveWhitespace);
              a && (r = !0, n = a);
            }
          } else {
            let a = this.parser.schema.marks[t.mark];
            n = n.concat(a.create(t.attrs));
          }
          let o = this.top;
          if (s && s.isLeaf) this.findInside(e);else if (i) this.addElement(e, n, i);else if (t.getContent) this.findInside(e), t.getContent(e, this.parser.schema).forEach(a => this.insertNode(a, n, !1));else {
            let a = e;
            typeof t.contentElement == "string" ? a = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? a = t.contentElement(e) : t.contentElement && (a = t.contentElement), this.findAround(e, a, !0), this.addAll(a, n), this.findAround(e, a, !1);
          }
          r && this.sync(o) && this.open--;
        }
        addAll(e, t, n, i) {
          let r = n || 0;
          for (let s = n ? e.childNodes[n] : e.firstChild, o = i == null ? null : e.childNodes[i]; s != o; s = s.nextSibling, ++r) this.findAtPoint(e, r), this.addDOM(s, t);
          this.findAtPoint(e, r);
        }
        findPlace(e, t, n) {
          let i, r;
          for (let s = this.open, o = 0; s >= 0; s--) {
            let a = this.nodes[s],
              c = a.findWrapping(e);
            if (c && (!i || i.length > c.length + o) && (i = c, r = a, !c.length)) break;
            if (a.solid) {
              if (n) break;
              o += 2;
            }
          }
          if (!i) return null;
          this.sync(r);
          for (let s = 0; s < i.length; s++) t = this.enterInner(i[s], null, t, !1);
          return t;
        }
        insertNode(e, t, n) {
          if (e.isInline && this.needsBlock && !this.top.type) {
            let r = this.textblockFromContext();
            r && (t = this.enterInner(r, null, t));
          }
          let i = this.findPlace(e, t, n);
          if (i) {
            this.closeExtra();
            let r = this.top;
            r.match && (r.match = r.match.matchType(e.type));
            let s = AD.none;
            for (let o of i.concat(e.marks)) (r.type ? r.type.allowsMarkType(o.type) : hpl(o.type, e.type)) && (s = o.addToSet(s));
            return r.content.push(e.mark(s)), !0;
          }
          return !1;
        }
        enter(e, t, n, i) {
          let r = this.findPlace(e.create(t), n, !1);
          return r && (r = this.enterInner(e, t, n, !0, i)), r;
        }
        enterInner(e, t, n, i = !1, r) {
          this.closeExtra();
          let s = this.top;
          s.match = s.match && s.match.matchType(e);
          let o = upl(e, r, s.options);
          s.options & v6t && s.content.length == 0 && (o |= v6t);
          let a = AD.none;
          return n = n.filter(c => (s.type ? s.type.allowsMarkType(c.type) : hpl(c.type, e)) ? (a = c.addToSet(a), !1) : !0), this.nodes.push(new _Cn(e, t, a, i, null, o)), this.open++, n;
        }
        closeExtra(e = !1) {
          let t = this.nodes.length - 1;
          if (t > this.open) {
            for (; t > this.open; t--) this.nodes[t - 1].content.push(this.nodes[t].finish(e));
            this.nodes.length = this.open + 1;
          }
        }
        finish() {
          return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
        }
        sync(e) {
          for (let t = this.open; t >= 0; t--) {
            if (this.nodes[t] == e) return this.open = t, !0;
            this.localPreserveWS && (this.nodes[t].options |= f6t);
          }
          return !1;
        }
        get currentPos() {
          this.closeExtra();
          let e = 0;
          for (let t = this.open; t >= 0; t--) {
            let n = this.nodes[t].content;
            for (let i = n.length - 1; i >= 0; i--) e += n[i].nodeSize;
            t && e++;
          }
          return e;
        }
        findAtPoint(e, t) {
          if (this.find) for (let n = 0; n < this.find.length; n++) this.find[n].node == e && this.find[n].offset == t && (this.find[n].pos = this.currentPos);
        }
        findInside(e) {
          if (this.find) for (let t = 0; t < this.find.length; t++) this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
        }
        findAround(e, t, n) {
          if (e != t && this.find) for (let i = 0; i < this.find.length; i++) this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (n ? 2 : 4) && (this.find[i].pos = this.currentPos);
        }
        findInText(e) {
          if (this.find) for (let t = 0; t < this.find.length; t++) this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
        }
        matchesContext(e) {
          if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
          let t = e.split("/"),
            n = this.options.context,
            i = !this.isOpen && (!n || n.parent.type == this.nodes[0].type),
            r = -(n ? n.depth + 1 : 0) + (i ? 0 : 1),
            s = (o, a) => {
              for (; o >= 0; o--) {
                let c = t[o];
                if (c == "") {
                  if (o == t.length - 1 || o == 0) continue;
                  for (; a >= r; a--) if (s(o - 1, a)) return !0;
                  return !1;
                } else {
                  let l = a > 0 || a == 0 && i ? this.nodes[a].type : n && a >= r ? n.node(a - r).type : null;
                  if (!l || l.name != c && !l.isInGroup(c)) return !1;
                  a--;
                }
              }
              return !0;
            };
          return s(t.length - 1, this.open);
        }
        textblockFromContext() {
          let e = this.options.context;
          if (e) for (let t = e.depth; t >= 0; t--) {
            let n = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
            if (n && n.isTextblock && n.defaultAttrs) return n;
          }
          for (let t in this.parser.schema.nodes) {
            let n = this.parser.schema.nodes[t];
            if (n.isTextblock && n.defaultAttrs) return n;
          }
        }
      }, _6t = class YYm {
        constructor(t, n) {
          this.nodes = t, this.marks = n;
        }
        serializeFragment(t, n = {}, i) {
          i || (i = IIi(n).createDocumentFragment());
          let r = i,
            s = [];
          return t.forEach(o => {
            if (s.length || o.marks.length) {
              let a = 0,
                c = 0;
              for (; a < s.length && c < o.marks.length;) {
                let l = o.marks[c];
                if (!this.marks[l.type.name]) {
                  c++;
                  continue;
                }
                if (!l.eq(s[a][0]) || l.type.spec.spanning === !1) break;
                a++, c++;
              }
              for (; a < s.length;) r = s.pop()[1];
              for (; c < o.marks.length;) {
                let l = o.marks[c++],
                  u = this.serializeMark(l, o.isInline, n);
                u && (s.push([l, r]), r.appendChild(u.dom), r = u.contentDOM || u.dom);
              }
            }
            r.appendChild(this.serializeNodeInner(o, n));
          }), i;
        }
        serializeNodeInner(t, n) {
          if (t.isText) return IIi(n).createTextNode(t.text);
          let {
            dom: i,
            contentDOM: r
          } = xIi(IIi(n), this.nodes[t.type.name](t), null, t.attrs);
          if (r) {
            if (t.isLeaf) throw new RangeError("Content hole not allowed in a leaf node spec");
            this.serializeFragment(t.content, n, r);
          }
          return i;
        }
        serializeNode(t, n = {}) {
          let i = this.serializeNodeInner(t, n);
          for (let r = t.marks.length - 1; r >= 0; r--) {
            let s = this.serializeMark(t.marks[r], t.isInline, n);
            s && ((s.contentDOM || s.dom).appendChild(i), i = s.dom);
          }
          return i;
        }
        serializeMark(t, n, i = {}) {
          let r = this.marks[t.type.name];
          return r && xIi(IIi(i), r(t, n), null, t.attrs);
        }
        static renderSpec(t, n, i = null, r) {
          return typeof n == "string" ? {
            dom: t.createTextNode(n)
          } : xIi(t, n, i, r);
        }
        static fromSchema(t) {
          return t.cached.domSerializer || (t.cached.domSerializer = new YYm(this.nodesFromSchema(t), this.marksFromSchema(t)));
        }
        static nodesFromSchema(t) {
          let n = ppl(t.nodes);
          return n.text || (n.text = i => i.text), n;
        }
        static marksFromSchema(t) {
          return ppl(t.marks);
        }
      }, $fs = new WeakMap()