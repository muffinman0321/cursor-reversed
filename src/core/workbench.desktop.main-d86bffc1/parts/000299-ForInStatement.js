for (let e in XY) YY[e] = XY[e];
      tbs = class sXm {
        constructor(t, n) {
          this.toDOM = t, this.spec = n || pZe, this.side = this.spec.side || 0;
        }
        map(t, n, i, r) {
          let {
            pos: s,
            deleted: o
          } = t.mapResult(n.from + r, this.side < 0 ? -1 : 1);
          return o ? null : new rT(s - i, s - i, this);
        }
        valid() {
          return !0;
        }
        eq(t) {
          return this == t || t instanceof sXm && (this.spec.key && this.spec.key == t.spec.key || this.toDOM == t.toDOM && t0n(this.spec, t.spec));
        }
        destroy(t) {
          this.spec.destroy && this.spec.destroy(t);
        }
      }, j6t = class CUa {
        constructor(t, n) {
          this.attrs = t, this.spec = n || pZe;
        }
        map(t, n, i, r) {
          let s = t.map(n.from + r, this.spec.inclusiveStart ? -1 : 1) - i,
            o = t.map(n.to + r, this.spec.inclusiveEnd ? 1 : -1) - i;
          return s >= o ? null : new rT(s, o, this);
        }
        valid(t, n) {
          return n.from < n.to;
        }
        eq(t) {
          return this == t || t instanceof CUa && t0n(this.attrs, t.attrs) && t0n(this.spec, t.spec);
        }
        static is(t) {
          return t.type instanceof CUa;
        }
        destroy() {}
      }, Ofl = class oXm {
        constructor(t, n) {
          this.attrs = t, this.spec = n || pZe;
        }
        map(t, n, i, r) {
          let s = t.mapResult(n.from + r, 1);
          if (s.deleted) return null;
          let o = t.mapResult(n.to + r, -1);
          return o.deleted || o.pos <= s.pos ? null : new rT(s.pos - i, o.pos - i, this);
        }
        valid(t, n) {
          let {
              index: i,
              offset: r
            } = t.content.findIndex(n.from),
            s;
          return r == n.from && !(s = t.child(i)).isText && r + s.nodeSize == n.to;
        }
        eq(t) {
          return this == t || t instanceof oXm && t0n(this.attrs, t.attrs) && t0n(this.spec, t.spec);
        }
        destroy() {}
      }, rT = class gri {
        constructor(t, n, i) {
          this.from = t, this.to = n, this.type = i;
        }
        copy(t, n) {
          return new gri(t, n, this.type);
        }
        eq(t, n = 0) {
          return this.type.eq(t.type) && this.from + n == t.from && this.to + n == t.to;
        }
        map(t, n, i) {
          return this.type.map(t, this, n, i);
        }
        static widget(t, n, i) {
          return new gri(t, t, new tbs(n, i));
        }
        static inline(t, n, i, r) {
          return new gri(t, n, new j6t(i, r));
        }
        static node(t, n, i, r) {
          return new gri(t, n, new Ofl(i, r));
        }
        get spec() {
          return this.type.spec;
        }
        get inline() {
          return this.type instanceof j6t;
        }
        get widget() {
          return this.type instanceof tbs;
        }
      }, l_t = [], pZe = {}, wx = class $lt {
        constructor(t, n) {
          this.local = t.length ? t : l_t, this.children = n.length ? n : l_t;
        }
        static create(t, n) {
          return n.length ? xxi(n, t, 0, pZe) : QV;
        }
        find(t, n, i) {
          let r = [];
          return this.findInner(t ?? 0, n ?? 1e9, r, 0, i), r;
        }
        findInner(t, n, i, r, s) {
          for (let o = 0; o < this.local.length; o++) {
            let a = this.local[o];
            a.from <= n && a.to >= t && (!s || s(a.spec)) && i.push(a.copy(a.from + r, a.to + r));
          }
          for (let o = 0; o < this.children.length; o += 3) if (this.children[o] < n && this.children[o + 1] > t) {
            let a = this.children[o] + 1;
            this.children[o + 2].findInner(t - a, n - a, i, r + a, s);
          }
        }
        map(t, n, i) {
          return this == QV || t.maps.length == 0 ? this : this.mapInner(t, n, 0, 0, i || pZe);
        }
        mapInner(t, n, i, r, s) {
          let o;
          for (let a = 0; a < this.local.length; a++) {
            let c = this.local[a].map(t, i, r);
            c && c.type.valid(n, c) ? (o || (o = [])).push(c) : s.onRemove && s.onRemove(this.local[a].spec);
          }
          return this.children.length ? _rf(this.children, o || [], t, n, i, r, s) : o ? new $lt(o.sort(r_t), l_t) : QV;
        }
        add(t, n) {
          return n.length ? this == QV ? $lt.create(t, n) : this.addInner(t, n, 0) : this;
        }
        addInner(t, n, i) {
          let r,
            s = 0;
          t.forEach((a, c) => {
            let l = c + i,
              u;
            if (u = dfl(n, a, l)) {
              for (r || (r = this.children.slice()); s < r.length && r[s] < c;) s += 3;
              r[s] == c ? r[s + 2] = r[s + 2].addInner(a, u, l + 1) : r.splice(s, 0, c, c + a.nodeSize, xxi(u, a, l + 1, pZe)), s += 3;
            }
          });
          let o = ufl(s ? hfl(n) : n, -i);
          for (let a = 0; a < o.length; a++) o[a].type.valid(t, o[a]) || o.splice(a--, 1);
          return new $lt(o.length ? this.local.concat(o).sort(r_t) : this.local, r || this.children);
        }
        remove(t) {
          return t.length == 0 || this == QV ? this : this.removeInner(t, 0);
        }
        removeInner(t, n) {
          let i = this.children,
            r = this.local;
          for (let s = 0; s < i.length; s += 3) {
            let o,
              a = i[s] + n,
              c = i[s + 1] + n;
            for (let u = 0, h; u < t.length; u++) (h = t[u]) && h.from > a && h.to < c && (t[u] = null, (o || (o = [])).push(h));
            if (!o) continue;
            i == this.children && (i = this.children.slice());
            let l = i[s + 2].removeInner(o, a + 1);
            l != QV ? i[s + 2] = l : (i.splice(s, 3), s -= 3);
          }
          if (r.length) {
            for (let s = 0, o; s < t.length; s++) if (o = t[s]) for (let a = 0; a < r.length; a++) r[a].eq(o, n) && (r == this.local && (r = this.local.slice()), r.splice(a--, 1));
          }
          return i == this.children && r == this.local ? this : r.length || i.length ? new $lt(r, i) : QV;
        }
        forChild(t, n) {
          if (this == QV) return this;
          if (n.isLeaf) return $lt.empty;
          let i, r;
          for (let a = 0; a < this.children.length; a += 3) if (this.children[a] >= t) {
            this.children[a] == t && (i = this.children[a + 2]);
            break;
          }
          let s = t + 1,
            o = s + n.content.size;
          for (let a = 0; a < this.local.length; a++) {
            let c = this.local[a];
            if (c.from < o && c.to > s && c.type instanceof j6t) {
              let l = Math.max(s, c.from) - s,
                u = Math.min(o, c.to) - s;
              l < u && (r || (r = [])).push(c.copy(l, u));
            }
          }
          if (r) {
            let a = new $lt(r.sort(r_t), l_t);
            return i ? new nbs([a, i]) : a;
          }
          return i || QV;
        }
        eq(t) {
          if (this == t) return !0;
          if (!(t instanceof $lt) || this.local.length != t.local.length || this.children.length != t.children.length) return !1;
          for (let n = 0; n < this.local.length; n++) if (!this.local[n].eq(t.local[n])) return !1;
          for (let n = 0; n < this.children.length; n += 3) if (this.children[n] != t.children[n] || this.children[n + 1] != t.children[n + 1] || !this.children[n + 2].eq(t.children[n + 2])) return !1;
          return !0;
        }
        locals(t) {
          return O_s(this.localsInner(t));
        }
        localsInner(t) {
          if (this == QV) return l_t;
          if (t.inlineContent || !this.local.some(j6t.is)) return this.local;
          let n = [];
          for (let i = 0; i < this.local.length; i++) this.local[i].type instanceof j6t || n.push(this.local[i]);
          return n;
        }
        forEachSet(t) {
          t(this);
        }
      }, wx.empty = new wx([], []), wx.removeOverlap = O_s, QV = wx.empty, nbs = class jan {
        constructor(t) {
          this.members = t;
        }
        map(t, n) {
          const i = this.members.map(r => r.map(t, n, pZe));
          return jan.from(i);
        }
        forChild(t, n) {
          if (n.isLeaf) return wx.empty;
          let i = [];
          for (let r = 0; r < this.members.length; r++) {
            let s = this.members[r].forChild(t, n);
            s != QV && (s instanceof jan ? i = i.concat(s.members) : i.push(s));
          }
          return jan.from(i);
        }
        eq(t) {
          if (!(t instanceof jan) || t.members.length != this.members.length) return !1;
          for (let n = 0; n < this.members.length; n++) if (!this.members[n].eq(t.members[n])) return !1;
          return !0;
        }
        locals(t) {
          let n,
            i = !0;
          for (let r = 0; r < this.members.length; r++) {
            let s = this.members[r].localsInner(t);
            if (s.length) if (!n) n = s;else {
              i && (n = n.slice(), i = !1);
              for (let o = 0; o < s.length; o++) n.push(s[o]);
            }
          }
          return n ? O_s(i ? n : n.sort(r_t)) : l_t;
        }
        static from(t) {
          switch (t.length) {
            case 0:
              return QV;
            case 1:
              return t[0];
            default:
              return new jan(t.every(n => n instanceof wx) ? t : t.reduce((n, i) => n.concat(i instanceof wx ? i : i.members), []));
          }
        }
        forEachSet(t) {
          for (let n = 0; n < this.members.length; n++) this.members[n].forEachSet(t);
        }
      }, Ffl = {
        childList: !0,
        characterData: !0,
        characterDataOldValue: !0,
        attributes: !0,
        attributeOldValue: !0,
        subtree: !0
      }, Bfl = Dee && G6e <= 11, Ufl = class {
        constructor() {
          this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
        }
        set(e) {
          this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset;
        }
        clear() {
          this.anchorNode = this.focusNode = null;
        }
        eq(e) {
          return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
        }
      }, $fl = class {
        constructor(e, t) {
          this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new Ufl(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver(n => {
            for (let i = 0; i < n.length; i++) this.queue.push(n[i]);
            Dee && G6e <= 11 && n.some(i => i.type == "childList" && i.removedNodes.length || i.type == "characterData" && i.oldValue.length > i.target.nodeValue.length) ? this.flushSoon() : ZV && e.composing && n.some(i => i.type == "childList" && i.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
          }), Bfl && (this.onCharData = n => {
            this.queue.push({
              target: n.target,
              type: "characterData",
              oldValue: n.prevValue
            }), this.flushSoon();
          }), this.onSelectionChange = this.onSelectionChange.bind(this);
        }
        flushSoon() {
          this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
            this.flushingSoon = -1, this.flush();
          }, 20));
        }
        forceFlush() {
          this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush());
        }
        start() {
          this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, Ffl)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
        }
        stop() {
          if (this.observer) {
            let e = this.observer.takeRecords();
            if (e.length) {
              for (let t = 0; t < e.length; t++) this.queue.push(e[t]);
              window.setTimeout(() => this.flush(), 20);
            }
            this.observer.disconnect();
          }
          this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection();
        }
        connectSelection() {
          this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange);
        }
        disconnectSelection() {
          this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange);
        }
        suppressSelectionUpdates() {
          this.suppressingSelectionUpdates = !0, setTimeout(() => this.suppressingSelectionUpdates = !1, 50);
        }
        onSelectionChange() {
          if (jgl(this.view)) {
            if (this.suppressingSelectionUpdates) return $6e(this.view);
            if (Dee && G6e <= 11 && !this.view.state.selection.empty) {
              let e = this.view.domSelectionRange();
              if (e.focusNode && uZe(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
            }
            this.flush();
          }
        }
        setCurSelection() {
          this.currentSelection.set(this.view.domSelectionRange());
        }
        ignoreSelectionChange(e) {
          if (!e.focusNode) return !0;
          let t = new Set(),
            n;
          for (let r = e.focusNode; r; r = s_t(r)) t.add(r);
          for (let r = e.anchorNode; r; r = s_t(r)) if (t.has(r)) {
            n = r;
            break;
          }
          let i = n && this.view.docView.nearestDesc(n);
          if (i && i.ignoreMutation({
            type: "selection",
            target: n.nodeType == 3 ? n.parentNode : n
          })) return this.setCurSelection(), !0;
        }
        pendingRecords() {
          if (this.observer) for (let e of this.observer.takeRecords()) this.queue.push(e);
          return this.queue;
        }
        flush() {
          let {
            view: e
          } = this;
          if (!e.docView || this.flushingSoon > -1) return;
          let t = this.pendingRecords();
          t.length && (this.queue = []);
          let n = e.domSelectionRange(),
            i = !this.suppressingSelectionUpdates && !this.currentSelection.eq(n) && jgl(e) && !this.ignoreSelectionChange(n),
            r = -1,
            s = -1,
            o = !1,
            a = [];
          if (e.editable) for (let l = 0; l < t.length; l++) {
            let u = this.registerMutation(t[l], a);
            u && (r = r < 0 ? u.from : Math.min(u.from, r), s = s < 0 ? u.to : Math.max(u.to, s), u.typeOver && (o = !0));
          }
          if (a.some(l => l.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || uG && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some(l => l.type == "childList" && l.removedNodes.length))) {
            for (let l of a) if (l.nodeName == "BR" && l.parentNode) {
              let u = l.nextSibling;
              for (; u && u.nodeType == 1;) {
                if (u.contentEditable == "false") {
                  l.parentNode.removeChild(l);
                  break;
                }
                u = u.firstChild;
              }
            }
          } else if (Yue && a.length) {
            let l = a.filter(u => u.nodeName == "BR");
            if (l.length == 2) {
              let [u, h] = l;
              u.parentNode && u.parentNode.parentNode == h.parentNode ? h.remove() : u.remove();
            } else {
              let {
                focusNode: u
              } = this.currentSelection;
              for (let h of l) {
                let p = h.parentNode;
                p && p.nodeName == "LI" && (!u || krf(e, u) != p) && h.remove();
              }
            }
          }
          let c = null;
          r < 0 && i && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && n0n(n) && (c = T_s(e)) && c.eq(lb.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, $6e(e), this.currentSelection.set(n), e.scrollToSelection()) : (r > -1 || i) && (r > -1 && (e.docView.markDirty(r, s), yrf(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, wrf(e, a)), this.handleDOMChange(r, s, o, a), e.docView && e.docView.dirty ? e.updateState(e.state) : this.currentSelection.eq(n) || $6e(e), this.currentSelection.set(n));
        }
        registerMutation(e, t) {
          if (t.indexOf(e.target) > -1) return null;
          let n = this.view.docView.nearestDesc(e.target);
          if (e.type == "attributes" && (n == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !n || n.ignoreMutation(e)) return null;
          if (e.type == "childList") {
            for (let l = 0; l < e.addedNodes.length; l++) {
              let u = e.addedNodes[l];
              t.push(u), u.nodeType == 3 && (this.lastChangedTextNode = u);
            }
            if (n.contentDOM && n.contentDOM != n.dom && !n.contentDOM.contains(e.target)) return {
              from: n.posBefore,
              to: n.posAfter
            };
            let i = e.previousSibling,
              r = e.nextSibling;
            if (Dee && G6e <= 11 && e.addedNodes.length) for (let l = 0; l < e.addedNodes.length; l++) {
              let {
                previousSibling: u,
                nextSibling: h
              } = e.addedNodes[l];
              (!u || Array.prototype.indexOf.call(e.addedNodes, u) < 0) && (i = u), (!h || Array.prototype.indexOf.call(e.addedNodes, h) < 0) && (r = h);
            }
            let s = i && i.parentNode == e.target ? lG(i) + 1 : 0,
              o = n.localPosFromDOM(e.target, s, -1),
              a = r && r.parentNode == e.target ? lG(r) : e.target.childNodes.length,
              c = n.localPosFromDOM(e.target, a, 1);
            return {
              from: o,
              to: c
            };
          } else return e.type == "attributes" ? {
            from: n.posAtStart - n.border,
            to: n.posAtEnd + n.border
          } : (this.lastChangedTextNode = e.target, {
            from: n.posAtStart,
            to: n.posAtEnd,
            typeOver: e.target.nodeValue == e.oldValue
          });
        }
      }, ibs = new WeakMap(), rbs = !1, Hfl = e => t => {
        let n = t.pmViewDesc;
        if (n) return n.parseRule(e);
        if (t.nodeName == "BR" && t.parentNode) {
          if (ZV && /^(ul|ol)$/i.test(t.parentNode.nodeName)) {
            let i = document.createElement("div");
            return i.appendChild(document.createElement("li")), {
              skip: i
            };
          } else if (t.parentNode.lastChild == t || ZV && /^(tr|table)$/i.test(t.parentNode.nodeName)) return {
            ignore: !0
          };
        } else if (t.nodeName == "IMG" && t.getAttribute("mark-placeholder")) return {
          ignore: !0
        };
        return null;
      }, Wfl = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i, sbs = class {
        constructor(e, t) {
          this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Mfl(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(yfl), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = _fl(this), vfl(this), this.nodeViews = bfl(this), this.docView = Lgl(this.state.doc, ffl(this), F_s(this), this.dom, this), this.domObserver = new $fl(this, (n, i, r, s) => Trf(this, n, i, r, s)), this.domObserver.start(), trf(this), this.updatePluginViews();
        }
        get composing() {
          return this.input.composing;
        }
        get props() {
          if (this._props.state != this.state) {
            let e = this._props;
            this._props = {};
            for (let t in e) this._props[t] = e[t];
            this._props.state = this.state;
          }
          return this._props;
        }
        update(e) {
          e.handleDOMEvents != this._props.handleDOMEvents && D_s(this);
          let t = this._props;
          this._props = e, e.plugins && (e.plugins.forEach(yfl), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
        }
        setProps(e) {
          let t = {};
          for (let n in this._props) t[n] = this._props[n];
          t.state = this.state;
          for (let n in e) t[n] = e[n];
          this.update(t);
        }
        updateState(e) {
          this.updateStateInner(e, this._props);
        }
        updateStateInner(e, t) {
          var n;
          let i = this.state,
            r = !1,
            s = !1;
          e.storedMarks && this.composing && (afl(this), s = !0), this.state = e;
          let o = i.plugins != e.plugins || this._props.plugins != t.plugins;
          if (o || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
            let p = bfl(this);
            Rrf(p, this.nodeViews) && (this.nodeViews = p, r = !0);
          }
          (o || t.handleDOMEvents != this._props.handleDOMEvents) && D_s(this), this.editable = _fl(this), vfl(this);
          let a = F_s(this),
            c = ffl(this),
            l = i.plugins != e.plugins && !i.doc.eq(e.doc) ? "reset" : e.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve",
            u = r || !this.docView.matchesNode(e.doc, c, a);
          (u || !e.selection.eq(i.selection)) && (s = !0);
          let h = l == "preserve" && s && this.dom.style.overflowAnchor == null && wif(this);
          if (s) {
            this.domObserver.stop();
            let p = u && (Dee || uG) && !this.composing && !i.selection.empty && !e.selection.empty && Arf(i.selection, e.selection);
            if (u) {
              let f = uG ? this.trackWrites = this.domSelectionRange().focusNode : null;
              this.composing && (this.input.compositionNode = prf(this)), (r || !this.docView.update(e.doc, c, a, this)) && (this.docView.updateOuterDeco(c), this.docView.destroy(), this.docView = Lgl(e.doc, c, a, this.dom, this)), f && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (p = !0);
            }
            let g = this.input.mouseDown;
            p || !(g && this.domObserver.currentSelection.eq(this.domSelectionRange()) && Wif(this) && g.delaySelUpdate()) ? $6e(this, p) : (Wgl(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
          }
          this.updatePluginViews(i), !((n = this.dragging) === null || n === void 0) && n.node && !i.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, i), l == "reset" ? this.dom.scrollTop = 0 : l == "to selection" ? this.scrollToSelection() : h && Cif(h);
        }
        scrollToSelection() {
          let e = this.domSelectionRange().focusNode;
          if (!(!e || !this.dom.contains(e.nodeType == 1 ? e : e.parentNode))) {
            if (!this.someProp("handleScrollToSelection", t => t(this))) if (this.state.selection instanceof M_) {
              let t = this.docView.domAfterPos(this.state.selection.from);
              t.nodeType == 1 && Igl(this, t.getBoundingClientRect(), e);
            } else Igl(this, this.coordsAtPos(this.state.selection.head, 1), e);
          }
        }
        destroyPluginViews() {
          let e;
          for (; e = this.pluginViews.pop();) e.destroy && e.destroy();
        }
        updatePluginViews(e) {
          if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
            this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
            for (let t = 0; t < this.directPlugins.length; t++) {
              let n = this.directPlugins[t];
              n.spec.view && this.pluginViews.push(n.spec.view(this));
            }
            for (let t = 0; t < this.state.plugins.length; t++) {
              let n = this.state.plugins[t];
              n.spec.view && this.pluginViews.push(n.spec.view(this));
            }
          } else for (let t = 0; t < this.pluginViews.length; t++) {
            let n = this.pluginViews[t];
            n.update && n.update(this, e);
          }
        }
        updateDraggedNode(e, t) {
          let n = e.node,
            i = -1;
          if (n.from < this.state.doc.content.size && this.state.doc.nodeAt(n.from) == n.node) i = n.from;else {
            let r = n.from + (this.state.doc.content.size - t.doc.content.size);
            (r > 0 && r < this.state.doc.content.size && this.state.doc.nodeAt(r)) == n.node && (i = r);
          }
          this.dragging = new ebs(e.slice, e.move, i < 0 ? void 0 : M_.create(this.state.doc, i));
        }
        someProp(e, t) {
          let n = this._props && this._props[e],
            i;
          if (n != null && (i = t ? t(n) : n)) return i;
          for (let s = 0; s < this.directPlugins.length; s++) {
            let o = this.directPlugins[s].props[e];
            if (o != null && (i = t ? t(o) : o)) return i;
          }
          let r = this.state.plugins;
          if (r) for (let s = 0; s < r.length; s++) {
            let o = r[s].props[e];
            if (o != null && (i = t ? t(o) : o)) return i;
          }
        }
        hasFocus() {
          if (Dee) {
            let e = this.root.activeElement;
            if (e == this.dom) return !0;
            if (!e || !this.dom.contains(e)) return !1;
            for (; e && this.dom != e && this.dom.contains(e);) {
              if (e.contentEditable == "false") return !1;
              e = e.parentElement;
            }
            return !0;
          }
          return this.root.activeElement == this.dom;
        }
        focus() {
          this.domObserver.stop(), this.editable && Tif(this.dom), $6e(this), this.domObserver.start();
        }
        get root() {
          let e = this._root;
          if (e == null) {
            for (let t = this.dom.parentNode; t; t = t.parentNode) if (t.nodeType == 9 || t.nodeType == 11 && t.host) return t.getSelection || (Object.getPrototypeOf(t).getSelection = () => t.ownerDocument.getSelection()), this._root = t;
          }
          return e || document;
        }
        updateRoot() {
          this._root = null;
        }
        posAtCoords(e) {
          return Rif(this, e);
        }
        coordsAtPos(e, t = 1) {
          return Dgl(this, e, t);
        }
        domAtPos(e, t = 0) {
          return this.docView.domFromPos(e, t);
        }
        nodeDOM(e) {
          let t = this.docView.descAt(e);
          return t ? t.nodeDOM : null;
        }
        posAtDOM(e, t, n = -1) {
          let i = this.docView.posFromDOM(e, t, n);
          if (i == null) throw new RangeError("DOM position not inside the editor");
          return i;
        }
        endOfTextblock(e, t) {
          return Pif(this, t || this.state, e);
        }
        pasteHTML(e, t) {
          return e0n(this, "", e, !1, t || new ClipboardEvent("paste"));
        }
        pasteText(e, t) {
          return e0n(this, e, null, !0, t || new ClipboardEvent("paste"));
        }
        serializeForClipboard(e) {
          return R_s(this, e);
        }
        destroy() {
          this.docView && (nrf(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], F_s(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Sfl());
        }
        get isDestroyed() {
          return this.docView == null;
        }
        dispatchEvent(e) {
          return rrf(this, e);
        }
        domSelectionRange() {
          let e = this.domSelection();
          return e ? ZV && this.root.nodeType === 11 && bif(this.dom.ownerDocument) == this.dom && Srf(this, e) || e : {
            focusNode: null,
            focusOffset: 0,
            anchorNode: null,
            anchorOffset: 0
          };
        }
        domSelection() {
          return this.root.getSelection();
        }
      }, sbs.prototype.dispatch = function (e) {
        let t = this._props.dispatchTransaction;
        t ? t.call(this, e) : this.updateState(this.state.apply(e));
      };