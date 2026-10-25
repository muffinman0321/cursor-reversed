for (let t in Doe) Moe[t] = Doe[t];
      doa = class Ruy {
        constructor(e, n) {
          this.toDOM = e, this.spec = n || PSt, this.side = this.spec.side || 0;
        }
        map(e, n, i, r) {
          let {
            pos: s,
            deleted: o
          } = e.mapResult(n.from + r, this.side < 0 ? -1 : 1);
          return o ? null : new kA(s - i, s - i, this);
        }
        valid() {
          return !0;
        }
        eq(e) {
          return this == e || e instanceof Ruy && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Adi(this.spec, e.spec));
        }
        destroy(e) {
          this.spec.destroy && this.spec.destroy(e);
        }
      }, e1n = class pvu {
        constructor(e, n) {
          this.attrs = e, this.spec = n || PSt;
        }
        map(e, n, i, r) {
          let s = e.map(n.from + r, this.spec.inclusiveStart ? -1 : 1) - i,
            o = e.map(n.to + r, this.spec.inclusiveEnd ? 1 : -1) - i;
          return s >= o ? null : new kA(s, o, this);
        }
        valid(e, n) {
          return n.from < n.to;
        }
        eq(e) {
          return this == e || e instanceof pvu && Adi(this.attrs, e.attrs) && Adi(this.spec, e.spec);
        }
        static is(e) {
          return e.type instanceof pvu;
        }
        destroy() {}
      }, m1h = class Puy {
        constructor(e, n) {
          this.attrs = e, this.spec = n || PSt;
        }
        map(e, n, i, r) {
          let s = e.mapResult(n.from + r, 1);
          if (s.deleted) return null;
          let o = e.mapResult(n.to + r, -1);
          return o.deleted || o.pos <= s.pos ? null : new kA(s.pos - i, o.pos - i, this);
        }
        valid(e, n) {
          let {
              index: i,
              offset: r
            } = e.content.findIndex(n.from),
            s;
          return r == n.from && !(s = e.child(i)).isText && r + s.nodeSize == n.to;
        }
        eq(e) {
          return this == e || e instanceof Puy && Adi(this.attrs, e.attrs) && Adi(this.spec, e.spec);
        }
        destroy() {}
      }, kA = class Nir {
        constructor(e, n, i) {
          this.from = e, this.to = n, this.type = i;
        }
        copy(e, n) {
          return new Nir(e, n, this.type);
        }
        eq(e, n = 0) {
          return this.type.eq(e.type) && this.from + n == e.from && this.to + n == e.to;
        }
        map(e, n, i) {
          return this.type.map(e, this, n, i);
        }
        static widget(e, n, i) {
          return new Nir(e, e, new doa(n, i));
        }
        static inline(e, n, i, r) {
          return new Nir(e, n, new e1n(i, r));
        }
        static node(e, n, i, r) {
          return new Nir(e, n, new m1h(i, r));
        }
        get spec() {
          return this.type.spec;
        }
        get inline() {
          return this.type instanceof e1n;
        }
        get widget() {
          return this.type instanceof doa;
        }
      }, IUt = [], PSt = {}, mM = class DLt {
        constructor(e, n) {
          this.local = e.length ? e : IUt, this.children = n.length ? n : IUt;
        }
        static create(e, n) {
          return n.length ? d3r(n, e, 0, PSt) : hne;
        }
        find(e, n, i) {
          let r = [];
          return this.findInner(e ?? 0, n ?? 1e9, r, 0, i), r;
        }
        findInner(e, n, i, r, s) {
          for (let o = 0; o < this.local.length; o++) {
            let a = this.local[o];
            a.from <= n && a.to >= e && (!s || s(a.spec)) && i.push(a.copy(a.from + r, a.to + r));
          }
          for (let o = 0; o < this.children.length; o += 3) if (this.children[o] < n && this.children[o + 1] > e) {
            let a = this.children[o] + 1;
            this.children[o + 2].findInner(e - a, n - a, i, r + a, s);
          }
        }
        map(e, n, i) {
          return this == hne || e.maps.length == 0 ? this : this.mapInner(e, n, 0, 0, i || PSt);
        }
        mapInner(e, n, i, r, s) {
          let o;
          for (let a = 0; a < this.local.length; a++) {
            let l = this.local[a].map(e, i, r);
            l && l.type.valid(n, l) ? (o || (o = [])).push(l) : s.onRemove && s.onRemove(this.local[a].spec);
          }
          return this.children.length ? r01(this.children, o || [], e, n, i, r, s) : o ? new DLt(o.sort(kUt), IUt) : hne;
        }
        add(e, n) {
          return n.length ? this == hne ? DLt.create(e, n) : this.addInner(e, n, 0) : this;
        }
        addInner(e, n, i) {
          let r,
            s = 0;
          e.forEach((a, l) => {
            let c = l + i,
              u;
            if (u = Wyh(n, a, c)) {
              for (r || (r = this.children.slice()); s < r.length && r[s] < l;) s += 3;
              r[s] == l ? r[s + 2] = r[s + 2].addInner(a, u, c + 1) : r.splice(s, 0, l, l + a.nodeSize, d3r(u, a, c + 1, PSt)), s += 3;
            }
          });
          let o = Hyh(s ? Gyh(n) : n, -i);
          for (let a = 0; a < o.length; a++) o[a].type.valid(e, o[a]) || o.splice(a--, 1);
          return new DLt(o.length ? this.local.concat(o).sort(kUt) : this.local, r || this.children);
        }
        remove(e) {
          return e.length == 0 || this == hne ? this : this.removeInner(e, 0);
        }
        removeInner(e, n) {
          let i = this.children,
            r = this.local;
          for (let s = 0; s < i.length; s += 3) {
            let o,
              a = i[s] + n,
              l = i[s + 1] + n;
            for (let u = 0, d; u < e.length; u++) (d = e[u]) && d.from > a && d.to < l && (e[u] = null, (o || (o = [])).push(d));
            if (!o) continue;
            i == this.children && (i = this.children.slice());
            let c = i[s + 2].removeInner(o, a + 1);
            c != hne ? i[s + 2] = c : (i.splice(s, 3), s -= 3);
          }
          if (r.length) {
            for (let s = 0, o; s < e.length; s++) if (o = e[s]) for (let a = 0; a < r.length; a++) r[a].eq(o, n) && (r == this.local && (r = this.local.slice()), r.splice(a--, 1));
          }
          return i == this.children && r == this.local ? this : r.length || i.length ? new DLt(r, i) : hne;
        }
        forChild(e, n) {
          if (this == hne) return this;
          if (n.isLeaf) return DLt.empty;
          let i, r;
          for (let a = 0; a < this.children.length; a += 3) if (this.children[a] >= e) {
            this.children[a] == e && (i = this.children[a + 2]);
            break;
          }
          let s = e + 1,
            o = s + n.content.size;
          for (let a = 0; a < this.local.length; a++) {
            let l = this.local[a];
            if (l.from < o && l.to > s && l.type instanceof e1n) {
              let c = Math.max(s, l.from) - s,
                u = Math.min(o, l.to) - s;
              c < u && (r || (r = [])).push(l.copy(c, u));
            }
          }
          if (r) {
            let a = new DLt(r.sort(kUt), IUt);
            return i ? new hoa([a, i]) : a;
          }
          return i || hne;
        }
        eq(e) {
          if (this == e) return !0;
          if (!(e instanceof DLt) || this.local.length != e.local.length || this.children.length != e.children.length) return !1;
          for (let n = 0; n < this.local.length; n++) if (!this.local[n].eq(e.local[n])) return !1;
          for (let n = 0; n < this.children.length; n += 3) if (this.children[n] != e.children[n] || this.children[n + 1] != e.children[n + 1] || !this.children[n + 2].eq(e.children[n + 2])) return !1;
          return !0;
        }
        locals(e) {
          return zsa(this.localsInner(e));
        }
        localsInner(e) {
          if (this == hne) return IUt;
          if (e.inlineContent || !this.local.some(e1n.is)) return this.local;
          let n = [];
          for (let i = 0; i < this.local.length; i++) this.local[i].type instanceof e1n || n.push(this.local[i]);
          return n;
        }
        forEachSet(e) {
          e(this);
        }
      }, mM.empty = new mM([], []), mM.removeOverlap = zsa, hne = mM.empty, hoa = class CGn {
        constructor(e) {
          this.members = e;
        }
        map(e, n) {
          const i = this.members.map(r => r.map(e, n, PSt));
          return CGn.from(i);
        }
        forChild(e, n) {
          if (n.isLeaf) return mM.empty;
          let i = [];
          for (let r = 0; r < this.members.length; r++) {
            let s = this.members[r].forChild(e, n);
            s != hne && (s instanceof CGn ? i = i.concat(s.members) : i.push(s));
          }
          return CGn.from(i);
        }
        eq(e) {
          if (!(e instanceof CGn) || e.members.length != this.members.length) return !1;
          for (let n = 0; n < this.members.length; n++) if (!this.members[n].eq(e.members[n])) return !1;
          return !0;
        }
        locals(e) {
          let n,
            i = !0;
          for (let r = 0; r < this.members.length; r++) {
            let s = this.members[r].localsInner(e);
            if (s.length) if (!n) n = s;else {
              i && (n = n.slice(), i = !1);
              for (let o = 0; o < s.length; o++) n.push(s[o]);
            }
          }
          return n ? zsa(i ? n : n.sort(kUt)) : IUt;
        }
        static from(e) {
          switch (e.length) {
            case 0:
              return hne;
            case 1:
              return e[0];
            default:
              return new CGn(e.every(n => n instanceof mM) ? e : e.reduce((n, i) => n.concat(i instanceof mM ? i : i.members), []));
          }
        }
        forEachSet(e) {
          for (let n = 0; n < this.members.length; n++) this.members[n].forEachSet(e);
        }
      }, f1h = {
        childList: !0,
        characterData: !0,
        characterDataOldValue: !0,
        attributes: !0,
        attributeOldValue: !0,
        subtree: !0
      }, g1h = yhe && yit <= 11, v1h = class {
        constructor() {
          this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
        }
        set(t) {
          this.anchorNode = t.anchorNode, this.anchorOffset = t.anchorOffset, this.focusNode = t.focusNode, this.focusOffset = t.focusOffset;
        }
        clear() {
          this.anchorNode = this.focusNode = null;
        }
        eq(t) {
          return t.anchorNode == this.anchorNode && t.anchorOffset == this.anchorOffset && t.focusNode == this.focusNode && t.focusOffset == this.focusOffset;
        }
      }, _1h = class {
        constructor(t, e) {
          this.view = t, this.handleDOMChange = e, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new v1h(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver(n => {
            for (let i = 0; i < n.length; i++) this.queue.push(n[i]);
            yhe && yit <= 11 && n.some(i => i.type == "childList" && i.removedNodes.length || i.type == "characterData" && i.oldValue.length > i.target.nodeValue.length) ? this.flushSoon() : dne && t.composing && n.some(i => i.type == "childList" && i.target.nodeName == "TR") ? (t.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
          }), g1h && (this.onCharData = n => {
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
          this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, f1h)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
        }
        stop() {
          if (this.observer) {
            let t = this.observer.takeRecords();
            if (t.length) {
              for (let e = 0; e < t.length; e++) this.queue.push(t[e]);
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
          if (kyh(this.view)) {
            if (this.suppressingSelectionUpdates) return vit(this.view);
            if (yhe && yit <= 11 && !this.view.state.selection.empty) {
              let t = this.view.domSelectionRange();
              if (t.focusNode && xSt(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset)) return this.flushSoon();
            }
            this.flush();
          }
        }
        setCurSelection() {
          this.currentSelection.set(this.view.domSelectionRange());
        }
        ignoreSelectionChange(t) {
          if (!t.focusNode) return !0;
          let e = new Set(),
            n;
          for (let r = t.focusNode; r; r = wUt(r)) e.add(r);
          for (let r = t.anchorNode; r; r = wUt(r)) if (e.has(r)) {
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
          if (this.observer) for (let t of this.observer.takeRecords()) this.queue.push(t);
          return this.queue;
        }
        flush() {
          let {
            view: t
          } = this;
          if (!t.docView || this.flushingSoon > -1) return;
          let e = this.pendingRecords();
          e.length && (this.queue = []);
          let n = t.domSelectionRange(),
            i = !this.suppressingSelectionUpdates && !this.currentSelection.eq(n) && kyh(t) && !this.ignoreSelectionChange(n),
            r = -1,
            s = -1,
            o = !1,
            a = [];
          if (t.editable) for (let c = 0; c < e.length; c++) {
            let u = this.registerMutation(e[c], a);
            u && (r = r < 0 ? u.from : Math.min(u.from, r), s = s < 0 ? u.to : Math.max(u.to, s), u.typeOver && (o = !0));
          }
          if (a.some(c => c.nodeName == "BR") && (t.input.lastKeyCode == 8 || t.input.lastKeyCode == 46 || NZ && (t.composing || t.input.compositionEndedAt > Date.now() - 50) && e.some(c => c.type == "childList" && c.removedNodes.length))) {
            for (let c of a) if (c.nodeName == "BR" && c.parentNode) {
              let u = c.nextSibling;
              for (; u && u.nodeType == 1;) {
                if (u.contentEditable == "false") {
                  c.parentNode.removeChild(c);
                  break;
                }
                u = u.firstChild;
              }
            }
          } else if (O0e && a.length) {
            let c = a.filter(u => u.nodeName == "BR");
            if (c.length == 2) {
              let [u, d] = c;
              u.parentNode && u.parentNode.parentNode == d.parentNode ? d.remove() : u.remove();
            } else {
              let {
                focusNode: u
              } = this.currentSelection;
              for (let d of c) {
                let h = d.parentNode;
                h && h.nodeName == "LI" && (!u || l01(t, u) != h) && d.remove();
              }
            }
          }
          let l = null;
          r < 0 && i && t.input.lastFocus > Date.now() - 200 && Math.max(t.input.lastTouch, t.input.lastClick.time) < Date.now() - 300 && Rdi(n) && (l = Lsa(t)) && l.eq(kS.near(t.state.doc.resolve(0), 1)) ? (t.input.lastFocus = 0, vit(t), this.currentSelection.set(n), t.scrollToSelection()) : (r > -1 || i) && (r > -1 && (t.docView.markDirty(r, s), o01(t)), t.input.badSafariComposition && (t.input.badSafariComposition = !1, c01(t, a)), this.handleDOMChange(r, s, o, a), t.docView && t.docView.dirty ? t.updateState(t.state) : this.currentSelection.eq(n) || vit(t), this.currentSelection.set(n));
        }
        registerMutation(t, e) {
          if (e.indexOf(t.target) > -1) return null;
          let n = this.view.docView.nearestDesc(t.target);
          if (t.type == "attributes" && (n == this.view.docView || t.attributeName == "contenteditable" || t.attributeName == "style" && !t.oldValue && !t.target.getAttribute("style")) || !n || n.ignoreMutation(t)) return null;
          if (t.type == "childList") {
            for (let c = 0; c < t.addedNodes.length; c++) {
              let u = t.addedNodes[c];
              e.push(u), u.nodeType == 3 && (this.lastChangedTextNode = u);
            }
            if (n.contentDOM && n.contentDOM != n.dom && !n.contentDOM.contains(t.target)) return {
              from: n.posBefore,
              to: n.posAfter
            };
            let i = t.previousSibling,
              r = t.nextSibling;
            if (yhe && yit <= 11 && t.addedNodes.length) for (let c = 0; c < t.addedNodes.length; c++) {
              let {
                previousSibling: u,
                nextSibling: d
              } = t.addedNodes[c];
              (!u || Array.prototype.indexOf.call(t.addedNodes, u) < 0) && (i = u), (!d || Array.prototype.indexOf.call(t.addedNodes, d) < 0) && (r = d);
            }
            let s = i && i.parentNode == t.target ? DZ(i) + 1 : 0,
              o = n.localPosFromDOM(t.target, s, -1),
              a = r && r.parentNode == t.target ? DZ(r) : t.target.childNodes.length,
              l = n.localPosFromDOM(t.target, a, 1);
            return {
              from: o,
              to: l
            };
          } else return t.type == "attributes" ? {
            from: n.posAtStart - n.border,
            to: n.posAtEnd + n.border
          } : (this.lastChangedTextNode = t.target, {
            from: n.posAtStart,
            to: n.posAtEnd,
            typeOver: t.target.nodeValue == t.oldValue
          });
        }
      }, poa = new WeakMap(), moa = !1, b1h = t => e => {
        let n = e.pmViewDesc;
        if (n) return n.parseRule(t);
        if (e.nodeName == "BR" && e.parentNode) {
          if (dne && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
            let i = document.createElement("div");
            return i.appendChild(document.createElement("li")), {
              skip: i
            };
          } else if (e.parentNode.lastChild == e || dne && /^(tr|table)$/i.test(e.parentNode.nodeName)) return {
            ignore: !0
          };
        } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder")) return {
          ignore: !0
        };
        return null;
      }, y1h = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i, foa = class {
        constructor(t, e) {
          this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new c1h(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = e, this.state = e.state, this.directPlugins = e.plugins || [], this.directPlugins.forEach(Zyh), this.dispatch = this.dispatch.bind(this), this.dom = t && t.mount || document.createElement("div"), t && (t.appendChild ? t.appendChild(this.dom) : typeof t == "function" ? t(this.dom) : t.mount && (this.mounted = !0)), this.editable = Xyh(this), Yyh(this), this.nodeViews = Qyh(this), this.docView = hyh(this.state.doc, Kyh(this), Vsa(this), this.dom, this), this.domObserver = new _1h(this, (n, i, r, s) => d01(this, n, i, r, s)), this.domObserver.start(), $k1(this), this.updatePluginViews();
        }
        get composing() {
          return this.input.composing;
        }
        get props() {
          if (this._props.state != this.state) {
            let t = this._props;
            this._props = {};
            for (let e in t) this._props[e] = t[e];
            this._props.state = this.state;
          }
          return this._props;
        }
        update(t) {
          t.handleDOMEvents != this._props.handleDOMEvents && Hsa(this);
          let e = this._props;
          this._props = t, t.plugins && (t.plugins.forEach(Zyh), this.directPlugins = t.plugins), this.updateStateInner(t.state, e);
        }
        setProps(t) {
          let e = {};
          for (let n in this._props) e[n] = this._props[n];
          e.state = this.state;
          for (let n in t) e[n] = t[n];
          this.update(e);
        }
        updateState(t) {
          this.updateStateInner(t, this._props);
        }
        updateStateInner(t, e) {
          var n;
          let i = this.state,
            r = !1,
            s = !1;
          t.storedMarks && this.composing && (Uyh(this), s = !0), this.state = t;
          let o = i.plugins != t.plugins || this._props.plugins != e.plugins;
          if (o || this._props.plugins != e.plugins || this._props.nodeViews != e.nodeViews) {
            let h = Qyh(this);
            g01(h, this.nodeViews) && (this.nodeViews = h, r = !0);
          }
          (o || e.handleDOMEvents != this._props.handleDOMEvents) && Hsa(this), this.editable = Xyh(this), Yyh(this);
          let a = Vsa(this),
            l = Kyh(this),
            c = i.plugins != t.plugins && !i.doc.eq(t.doc) ? "reset" : t.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve",
            u = r || !this.docView.matchesNode(t.doc, l, a);
          (u || !t.selection.eq(i.selection)) && (s = !0);
          let d = c == "preserve" && s && this.dom.style.overflowAnchor == null && ck1(this);
          if (s) {
            this.domObserver.stop();
            let h = u && (yhe || NZ) && !this.composing && !i.selection.empty && !t.selection.empty && f01(i.selection, t.selection);
            if (u) {
              let f = NZ ? this.trackWrites = this.domSelectionRange().focusNode : null;
              this.composing && (this.input.compositionNode = Jk1(this)), (r || !this.docView.update(t.doc, l, a, this)) && (this.docView.updateOuterDeco(l), this.docView.destroy(), this.docView = hyh(t.doc, l, a, this.dom, this)), f && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (h = !0);
            }
            let p = this.input.mouseDown;
            h || !(p && this.domObserver.currentSelection.eq(this.domSelectionRange()) && xk1(this) && p.delaySelUpdate()) ? vit(this, h) : (yyh(this, t.selection), this.domObserver.setCurSelection()), this.domObserver.start();
          }
          this.updatePluginViews(i), !((n = this.dragging) === null || n === void 0) && n.node && !i.doc.eq(t.doc) && this.updateDraggedNode(this.dragging, i), c == "reset" ? this.dom.scrollTop = 0 : c == "to selection" ? this.scrollToSelection() : d && uk1(d);
        }
        scrollToSelection() {
          let t = this.domSelectionRange().focusNode;
          if (!(!t || !this.dom.contains(t.nodeType == 1 ? t : t.parentNode))) {
            if (!this.someProp("handleScrollToSelection", e => e(this))) if (this.state.selection instanceof O1) {
              let e = this.docView.domAfterPos(this.state.selection.from);
              e.nodeType == 1 && syh(this, e.getBoundingClientRect(), t);
            } else syh(this, this.coordsAtPos(this.state.selection.head, 1), t);
          }
        }
        destroyPluginViews() {
          let t;
          for (; t = this.pluginViews.pop();) t.destroy && t.destroy();
        }
        updatePluginViews(t) {
          if (!t || t.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
            this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
            for (let e = 0; e < this.directPlugins.length; e++) {
              let n = this.directPlugins[e];
              n.spec.view && this.pluginViews.push(n.spec.view(this));
            }
            for (let e = 0; e < this.state.plugins.length; e++) {
              let n = this.state.plugins[e];
              n.spec.view && this.pluginViews.push(n.spec.view(this));
            }
          } else for (let e = 0; e < this.pluginViews.length; e++) {
            let n = this.pluginViews[e];
            n.update && n.update(this, t);
          }
        }
        updateDraggedNode(t, e) {
          let n = t.node,
            i = -1;
          if (n.from < this.state.doc.content.size && this.state.doc.nodeAt(n.from) == n.node) i = n.from;else {
            let r = n.from + (this.state.doc.content.size - e.doc.content.size);
            (r > 0 && r < this.state.doc.content.size && this.state.doc.nodeAt(r)) == n.node && (i = r);
          }
          this.dragging = new uoa(t.slice, t.move, i < 0 ? void 0 : O1.create(this.state.doc, i));
        }
        someProp(t, e) {
          let n = this._props && this._props[t],
            i;
          if (n != null && (i = e ? e(n) : n)) return i;
          for (let s = 0; s < this.directPlugins.length; s++) {
            let o = this.directPlugins[s].props[t];
            if (o != null && (i = e ? e(o) : o)) return i;
          }
          let r = this.state.plugins;
          if (r) for (let s = 0; s < r.length; s++) {
            let o = r[s].props[t];
            if (o != null && (i = e ? e(o) : o)) return i;
          }
        }
        hasFocus() {
          if (yhe) {
            let t = this.root.activeElement;
            if (t == this.dom) return !0;
            if (!t || !this.dom.contains(t)) return !1;
            for (; t && this.dom != t && this.dom.contains(t);) {
              if (t.contentEditable == "false") return !1;
              t = t.parentElement;
            }
            return !0;
          }
          return this.root.activeElement == this.dom;
        }
        focus() {
          this.domObserver.stop(), this.editable && dk1(this.dom), vit(this), this.domObserver.start();
        }
        get root() {
          let t = this._root;
          if (t == null) {
            for (let e = this.dom.parentNode; e; e = e.parentNode) if (e.nodeType == 9 || e.nodeType == 11 && e.host) return e.getSelection || (Object.getPrototypeOf(e).getSelection = () => e.ownerDocument.getSelection()), this._root = e;
          }
          return t || document;
        }
        updateRoot() {
          this._root = null;
        }
        posAtCoords(t) {
          return gk1(this, t);
        }
        coordsAtPos(t, e = 1) {
          return uyh(this, t, e);
        }
        domAtPos(t, e = 0) {
          return this.docView.domFromPos(t, e);
        }
        nodeDOM(t) {
          let e = this.docView.descAt(t);
          return e ? e.nodeDOM : null;
        }
        posAtDOM(t, e, n = -1) {
          let i = this.docView.posFromDOM(t, e, n);
          if (i == null) throw new RangeError("DOM position not inside the editor");
          return i;
        }
        endOfTextblock(t, e) {
          return bk1(this, e || this.state, t);
        }
        pasteHTML(t, e) {
          return xdi(this, "", t, !1, e || new ClipboardEvent("paste"));
        }
        pasteText(t, e) {
          return xdi(this, t, null, !0, e || new ClipboardEvent("paste"));
        }
        serializeForClipboard(t) {
          return jsa(this, t);
        }
        destroy() {
          this.docView && (Hk1(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], Vsa(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Jyh());
        }
        get isDestroyed() {
          return this.docView == null;
        }
        dispatchEvent(t) {
          return Gk1(this, t);
        }
        domSelectionRange() {
          let t = this.domSelection();
          return t ? dne && this.root.nodeType === 11 && sk1(this.dom.ownerDocument) == this.dom && a01(this, t) || t : {
            focusNode: null,
            focusOffset: 0,
            anchorNode: null,
            anchorOffset: 0
          };
        }
        domSelection() {
          return this.root.getSelection();
        }
      }, foa.prototype.dispatch = function (t) {
        let e = this._props.dispatchTransaction;
        e ? e.call(this, t) : this.updateState(this.state.apply(t));
      };