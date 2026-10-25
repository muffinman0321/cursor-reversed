E(), qJp(), QUa(), KJp(), qn(), Ns(), Ri(), mb = 0, vR = 1, dqe = 3, rCe = 4, atm = class {
        constructor(t, e, n, i, r, s, o) {
          this._parentEditor = e, this._rootElement = null, this._editorState = t, this._pendingEditorState = null, this._compositionKey = null, this._deferred = [], this._keyToDOMMap = new Map(), this._updates = [], this._updating = !1, this._listeners = {
            decorator: new Set(),
            editable: new Set(),
            mutation: new Map(),
            root: new Set(),
            textcontent: new Set(),
            update: new Set()
          }, this._commands = new Map(), this._config = i, this._nodes = n, this._decorators = {}, this._pendingDecorators = null, this._dirtyType = MCt, this._cloneNotNeeded = new Set(), this._dirtyLeaves = new Set(), this._dirtyElements = new Map(), this._normalizedNodes = new Set(), this._updateTags = new Set(), this._observer = null, this._key = Kem(), this._onError = r, this._htmlConversions = s, this._editable = o, this._headless = e !== null && e._headless, this._window = null, this._blockCursorElement = null;
        }
        isComposing() {
          return this._compositionKey != null;
        }
        registerUpdateListener(t) {
          const e = this._listeners.update;
          return e.add(t), () => {
            e.delete(t);
          };
        }
        registerEditableListener(t) {
          const e = this._listeners.editable;
          return e.add(t), () => {
            e.delete(t);
          };
        }
        registerDecoratorListener(t) {
          const e = this._listeners.decorator;
          return e.add(t), () => {
            e.delete(t);
          };
        }
        registerTextContentListener(t) {
          const e = this._listeners.textcontent;
          return e.add(t), () => {
            e.delete(t);
          };
        }
        registerRootListener(t) {
          const e = this._listeners.root;
          return t(this._rootElement, null), e.add(t), () => {
            t(null, this._rootElement), e.delete(t);
          };
        }
        registerCommand(t, e, n) {
          n === void 0 && Tf(!1, 'Listener for type "command" requires a "priority".');
          const i = this._commands;
          i.has(t) || i.set(t, [new Set(), new Set(), new Set(), new Set(), new Set()]);
          const r = i.get(t);
          r === void 0 && Tf(!1, "registerCommand: Command %s not found in command map", String(t));
          const s = r[n];
          return s.add(e), () => {
            s.delete(e), r.every(o => o.size === 0) && i.delete(t);
          };
        }
        registerMutationListener(t, e) {
          this._nodes.get(t.getType()) === void 0 && Tf(!1, "Node %s has not been registered. Ensure node has been passed to createEditor.", t.name);
          const i = this._listeners.mutation;
          return i.set(e, t), () => {
            i.delete(e);
          };
        }
        registerNodeTransformToKlass(t, e) {
          const n = t.getType(),
            i = this._nodes.get(n);
          return i === void 0 && Tf(!1, "Node %s has not been registered. Ensure node has been passed to createEditor.", t.name), i.transforms.add(e), i;
        }
        registerNodeTransform(t, e) {
          const n = this.registerNodeTransformToKlass(t, e),
            i = [n],
            r = n.replaceWithKlass;
          if (r != null) {
            const s = this.registerNodeTransformToKlass(r, e);
            i.push(s);
          }
          return B_k(this, t.getType()), () => {
            i.forEach(s => s.transforms.delete(e));
          };
        }
        hasNodes(t) {
          for (let e = 0; e < t.length; e++) {
            const i = t[e].getType();
            if (!this._nodes.has(i)) return !1;
          }
          return !0;
        }
        dispatchCommand(t, e) {
          return Pu(this, t, e);
        }
        getDecorators() {
          return this._decorators;
        }
        getRootElement() {
          return this._rootElement;
        }
        getKey() {
          return this._key;
        }
        setRootElement(t) {
          const e = this._rootElement;
          if (t !== e) {
            const n = O0i(this._config.theme, "root"),
              i = this._pendingEditorState || this._editorState;
            if (this._rootElement = t, YJp(this, e, t, i), e !== null && (this._config.disableEvents || Yvk(e), n != null && e.classList.remove(...n)), t !== null) {
              const r = _bk(t),
                s = t.style;
              s.userSelect = "text", s.whiteSpace = "pre-wrap", s.wordBreak = "break-word", t.setAttribute("data-lexical-editor", "true"), this._window = r, this._dirtyType = Cqt, cem(this), this._updateTags.add("history-merge"), pqt(this), this._config.disableEvents || Kvk(t, this), n != null && t.classList.add(...n);
            } else this._window = null;
            P0i("root", this, !1, t, e);
          }
        }
        getElementByKey(t) {
          return this._keyToDOMMap.get(t) || null;
        }
        getEditorState() {
          return this._editorState;
        }
        setEditorState(t, e) {
          t.isEmpty() && Tf(!1, "setEditorState: the editor state is empty. Ensure the editor state's root node never becomes empty."), lem(this);
          const n = this._pendingEditorState,
            i = this._updateTags,
            r = e !== void 0 ? e.tag : null;
          n !== null && !n.isEmpty() && (r != null && i.add(r), pqt(this)), this._pendingEditorState = t, this._dirtyType = Cqt, this._dirtyElements.set("root", !1), this._compositionKey = null, r != null && i.add(r), pqt(this);
        }
        parseEditorState(t, e) {
          const n = typeof t == "string" ? JSON.parse(t) : t;
          return E_k(n, this, e);
        }
        update(t, e) {
          nCe(this, t, e);
        }
        focus(t, e = {}) {
          const n = this._rootElement;
          n !== null && (n.setAttribute("autocapitalize", "off"), nCe(this, () => {
            const i = ku(),
              r = fg();
            i !== null ? i.dirty = !0 : r.getChildrenSize() !== 0 && (e.defaultSelection === "rootStart" ? r.selectStart() : r.selectEnd());
          }, {
            onUpdate: () => {
              n.removeAttribute("autocapitalize"), t && t();
            },
            tag: "focus"
          }), this._pendingEditorState === null && n.removeAttribute("autocapitalize"));
        }
        blur() {
          const t = this._rootElement;
          t !== null && t.blur();
          const e = kot(this);
          e !== null && e.removeAllRanges();
        }
        isEditable() {
          return this._editable;
        }
        setEditable(t) {
          this._editable !== t && (this._editable = t, P0i("editable", this, !0, t));
        }
        toJSON() {
          return {
            editorState: this._editorState.toJSON()
          };
        }
      }, Pja = class ady {
        constructor(e, n) {
          this._nodeMap = e, this._selection = n || null, this._flushSync = !1, this._readOnly = !1;
        }
        isEmpty() {
          return this._nodeMap.size === 1 && this._selection === null;
        }
        read(e) {
          return Lem(this, e);
        }
        clone(e) {
          const n = new ady(this._nodeMap, e === void 0 ? this._selection : e);
          return n._readOnly = !0, n;
        }
        toJSON() {
          return Lem(this, () => ({
            root: QJp(fg())
          }));
        }
      }, hqe = Object.freeze({}), fQr = 30, gQr = [["keydown", Vvk], ["keyup", zvk], ["pointerdown", Uvk], ["compositionstart", Gvk], ["compositionend", qvk], ["input", Wvk], ["click", Bvk], ["cut", hqe], ["copy", hqe], ["dragstart", hqe], ["dragover", hqe], ["dragend", hqe], ["paste", hqe], ["focus", hqe], ["blur", hqe], ["drop", hqe]], uqt && gQr.push(["beforeinput", (t, e) => Hvk(t, e)]), GEn = 0, Mja = 0, Dja = 0, gqt = null, qEn = new WeakMap(), vQr = new WeakMap(), _Qr = !1, bQr = !1, zEn = !1, VEn = !1, Nja = [0, "", 0, "root", 0], vqt = new Map(), ltm = 100, yQr = !1, SQr = 0, j0i = class {
        static getType() {
          Tf(!1, "LexicalNode: Node %s does not implement .getType().", this.name);
        }
        static clone(t) {
          Tf(!1, "LexicalNode: Node %s does not implement .clone().", this.name);
        }
        constructor(t) {
          this.__type = this.constructor.getType(), this.__parent = null, this.__prev = null, this.__next = null, $em(this, t);
        }
        getType() {
          return this.__type;
        }
        isAttached() {
          let t = this.__key;
          for (; t !== null;) {
            if (t === "root") return !0;
            const e = wP(t);
            if (e === null) break;
            t = e.__parent;
          }
          return !1;
        }
        isSelected(t) {
          const e = t || ku();
          if (e == null) return !1;
          const n = e.getNodes().some(i => i.__key === this.__key);
          return Au(this) ? n : Pc(e) && e.anchor.type === "element" && e.focus.type === "element" && e.anchor.key === e.focus.key && e.anchor.offset === e.focus.offset ? !1 : n;
        }
        getKey() {
          return this.__key;
        }
        getIndexWithinParent() {
          const t = this.getParent();
          if (t === null) return -1;
          let e = t.getFirstChild(),
            n = 0;
          for (; e !== null;) {
            if (this.is(e)) return n;
            n++, e = e.getNextSibling();
          }
          return -1;
        }
        getParent() {
          const t = this.getLatest().__parent;
          return t === null ? null : wP(t);
        }
        getParentOrThrow() {
          const t = this.getParent();
          return t === null && Tf(!1, "Expected node %s to have a parent.", this.__key), t;
        }
        getTopLevelElement() {
          let t = this;
          for (; t !== null;) {
            const e = t.getParent();
            if (hpe(e)) return t;
            t = e;
          }
          return null;
        }
        getTopLevelElementOrThrow() {
          const t = this.getTopLevelElement();
          return t === null && Tf(!1, "Expected node %s to have a top parent element.", this.__key), t;
        }
        getParents() {
          const t = [];
          let e = this.getParent();
          for (; e !== null;) t.push(e), e = e.getParent();
          return t;
        }
        getParentKeys() {
          const t = [];
          let e = this.getParent();
          for (; e !== null;) t.push(e.__key), e = e.getParent();
          return t;
        }
        getPreviousSibling() {
          const e = this.getLatest().__prev;
          return e === null ? null : wP(e);
        }
        getPreviousSiblings() {
          const t = [],
            e = this.getParent();
          if (e === null) return t;
          let n = e.getFirstChild();
          for (; n !== null && !n.is(this);) t.push(n), n = n.getNextSibling();
          return t;
        }
        getNextSibling() {
          const e = this.getLatest().__next;
          return e === null ? null : wP(e);
        }
        getNextSiblings() {
          const t = [];
          let e = this.getNextSibling();
          for (; e !== null;) t.push(e), e = e.getNextSibling();
          return t;
        }
        getCommonAncestor(t) {
          const e = this.getParents(),
            n = t.getParents();
          Kc(this) && e.unshift(this), Kc(t) && n.unshift(t);
          const i = e.length,
            r = n.length;
          if (i === 0 || r === 0 || e[i - 1] !== n[r - 1]) return null;
          const s = new Set(n);
          for (let o = 0; o < i; o++) {
            const a = e[o];
            if (s.has(a)) return a;
          }
          return null;
        }
        is(t) {
          return t == null ? !1 : this.__key === t.__key;
        }
        isBefore(t) {
          if (this === t) return !1;
          if (t.isParentOf(this)) return !0;
          if (this.isParentOf(t)) return !1;
          const e = this.getCommonAncestor(t);
          let n = 0,
            i = 0,
            r = this;
          for (;;) {
            const s = r.getParentOrThrow();
            if (s === e) {
              n = r.getIndexWithinParent();
              break;
            }
            r = s;
          }
          for (r = t;;) {
            const s = r.getParentOrThrow();
            if (s === e) {
              i = r.getIndexWithinParent();
              break;
            }
            r = s;
          }
          return n < i;
        }
        isParentOf(t) {
          const e = this.__key;
          if (e === t.__key) return !1;
          let n = t;
          for (; n !== null;) {
            if (n.__key === e) return !0;
            n = n.getParent();
          }
          return !1;
        }
        getNodesBetween(t) {
          const e = this.isBefore(t),
            n = [],
            i = new Set();
          let r = this;
          for (;;) {
            const s = r.__key;
            if (i.has(s) || (i.add(s), n.push(r)), r === t) break;
            const o = Kc(r) ? e ? r.getFirstChild() : r.getLastChild() : null;
            if (o !== null) {
              r = o;
              continue;
            }
            const a = e ? r.getNextSibling() : r.getPreviousSibling();
            if (a !== null) {
              r = a;
              continue;
            }
            const l = r.getParentOrThrow();
            if (i.has(l.__key) || n.push(l), l === t) break;
            let c = null,
              u = l;
            do u === null && Tf(!1, "getNodesBetween: ancestor is null"), c = e ? u.getNextSibling() : u.getPreviousSibling(), u = u.getParent(), u !== null && c === null && !i.has(u.__key) && n.push(u); while (c === null);
            r = c;
          }
          return e || n.reverse(), n;
        }
        isDirty() {
          const e = h$()._dirtyLeaves;
          return e !== null && e.has(this.__key);
        }
        getLatest() {
          const t = wP(this.__key);
          return t === null && Tf(!1, "Lexical node does not exist in active editor state. Avoid using the same node references between nested closures from editorState.read/editor.update."), t;
        }
        getWritable() {
          dpe();
          const t = Sot(),
            e = h$(),
            n = t._nodeMap,
            i = this.__key,
            r = this.getLatest(),
            s = r.__parent,
            o = e._cloneNotNeeded,
            a = ku();
          if (a !== null && (a._cachedNodes = null), o.has(i)) return uQr(r), r;
          const c = r.constructor.clone(r);
          return c.__parent = s, c.__next = r.__next, c.__prev = r.__prev, Kc(r) && Kc(c) ? (c.__first = r.__first, c.__last = r.__last, c.__size = r.__size, c.__indent = r.__indent, c.__format = r.__format, c.__dir = r.__dir) : Au(r) && Au(c) && (c.__format = r.__format, c.__style = r.__style, c.__mode = r.__mode, c.__detail = r.__detail), o.add(i), c.__key = i, uQr(c), n.set(i, c), c;
        }
        getTextContent() {
          return "";
        }
        getTextContentSize() {
          return this.getTextContent().length;
        }
        createDOM(t, e) {
          Tf(!1, "createDOM: base method not extended");
        }
        updateDOM(t, e, n) {
          Tf(!1, "updateDOM: base method not extended");
        }
        exportDOM(t) {
          return {
            element: this.createDOM(t._config, t)
          };
        }
        exportJSON() {
          Tf(!1, "exportJSON: base method not extended");
        }
        static importJSON(t) {
          Tf(!1, "LexicalNode: Node %s does not implement .importJSON().", this.name);
        }
        static transform() {
          return null;
        }
        remove(t) {
          tja(this, !0, t);
        }
        replace(t, e) {
          dpe();
          let n = ku();
          n !== null && (n = n.clone()), Tja(this, t);
          const i = this.getLatest(),
            r = this.__key,
            s = t.__key,
            o = t.getWritable(),
            a = this.getParentOrThrow().getWritable(),
            l = a.__size;
          mqt(o);
          const c = i.getPreviousSibling(),
            u = i.getNextSibling(),
            d = i.__prev,
            h = i.__next,
            p = i.__parent;
          if (tja(i, !1, !0), c === null) a.__first = s;else {
            const f = c.getWritable();
            f.__next = s;
          }
          if (o.__prev = d, u === null) a.__last = s;else {
            const f = u.getWritable();
            f.__prev = s;
          }
          if (o.__next = h, o.__parent = p, a.__size = l, e && this.getChildren().forEach(f => {
            o.append(f);
          }), Pc(n)) {
            rbe(n);
            const f = n.anchor,
              g = n.focus;
            f.key === r && yem(f, o), g.key === r && yem(g, o);
          }
          return bCt() === r && Nae(s), o;
        }
        insertAfter(t, e = !0) {
          dpe(), Tja(this, t);
          const n = this.getWritable(),
            i = t.getWritable(),
            r = i.getParent(),
            s = ku();
          let o = !1,
            a = !1;
          if (r !== null) {
            const h = t.getIndexWithinParent();
            if (mqt(i), Pc(s)) {
              const p = r.__key,
                f = s.anchor,
                g = s.focus;
              o = f.type === "element" && f.key === p && f.offset === h + 1, a = g.type === "element" && g.key === p && g.offset === h + 1;
            }
          }
          const l = this.getNextSibling(),
            c = this.getParentOrThrow().getWritable(),
            u = i.__key,
            d = n.__next;
          if (l === null) c.__last = u;else {
            const h = l.getWritable();
            h.__prev = u;
          }
          if (c.__size++, n.__next = u, i.__next = d, i.__prev = n.__key, i.__parent = n.__parent, e && Pc(s)) {
            const h = this.getIndexWithinParent();
            aQr(s, c, h + 1);
            const p = c.__key;
            o && s.anchor.set(p, h + 2, "element"), a && s.focus.set(p, h + 2, "element");
          }
          return t;
        }
        insertBefore(t, e = !0) {
          dpe(), Tja(this, t);
          const n = this.getWritable(),
            i = t.getWritable(),
            r = i.__key;
          mqt(i);
          const s = this.getPreviousSibling(),
            o = this.getParentOrThrow().getWritable(),
            a = n.__prev,
            l = this.getIndexWithinParent();
          if (s === null) o.__first = r;else {
            const u = s.getWritable();
            u.__next = r;
          }
          o.__size++, n.__prev = r, i.__prev = a, i.__next = n.__key, i.__parent = n.__parent;
          const c = ku();
          if (e && Pc(c)) {
            const u = this.getParentOrThrow();
            aQr(c, u, l);
          }
          return t;
        }
        isParentRequired() {
          return !1;
        }
        createParentElementNode() {
          return TM();
        }
        selectPrevious(t, e) {
          dpe();
          const n = this.getPreviousSibling(),
            i = this.getParentOrThrow();
          if (n === null) return i.select(0, 0);
          if (Kc(n)) return n.select();
          if (!Au(n)) {
            const r = n.getIndexWithinParent() + 1;
            return i.select(r, r);
          }
          return n.select(t, e);
        }
        selectNext(t, e) {
          dpe();
          const n = this.getNextSibling(),
            i = this.getParentOrThrow();
          if (n === null) return i.select();
          if (Kc(n)) return n.select(0, 0);
          if (!Au(n)) {
            const r = n.getIndexWithinParent();
            return i.select(r, r);
          }
          return n.select(t, e);
        }
        markDirty() {
          this.getWritable();
        }
      }, tV = "", Oae = "", pqe = "", Lja = !1, kQr = !1, H0i = null, ctm = "40px", utm = class {
        constructor(t, e, n) {
          this._selection = null, this.key = t, this.offset = e, this.type = n;
        }
        is(t) {
          return this.key === t.key && this.offset === t.offset && this.type === t.type;
        }
        isBefore(t) {
          let e = this.getNode(),
            n = t.getNode();
          const i = this.offset,
            r = t.offset;
          if (Kc(e)) {
            const s = e.getDescendantByIndex(i);
            e = s ?? e;
          }
          if (Kc(n)) {
            const s = n.getDescendantByIndex(r);
            n = s ?? n;
          }
          return e === n ? i < r : e.isBefore(n);
        }
        getNode() {
          const t = this.key,
            e = wP(t);
          return e === null && Tf(!1, "Point.getNode: node not found"), e;
        }
        set(t, e, n) {
          const i = this._selection,
            r = this.key;
          this.key = t, this.offset = e, this.type = n, HEn() || (bCt() === r && Nae(t), i !== null && (i._cachedNodes = null, i.dirty = !0));
        }
      }, Uja = class ldy {
        constructor(e) {
          this.dirty = !1, this._nodes = e, this._cachedNodes = null;
        }
        is(e) {
          if (!upe(e)) return !1;
          const n = this._nodes,
            i = e._nodes;
          return n.size === i.size && Array.from(n).every(r => i.has(r));
        }
        add(e) {
          this.dirty = !0, this._nodes.add(e), this._cachedNodes = null;
        }
        delete(e) {
          this.dirty = !0, this._nodes.delete(e), this._cachedNodes = null;
        }
        clear() {
          this.dirty = !0, this._nodes.clear(), this._cachedNodes = null;
        }
        has(e) {
          return this._nodes.has(e);
        }
        clone() {
          return new ldy(new Set(this._nodes));
        }
        getStartEndPoints() {
          return null;
        }
        extract() {
          return this.getNodes();
        }
        insertRawText(e) {}
        insertText() {}
        insertNodes(e, n) {
          const i = this.getNodes(),
            r = i.length,
            s = i[r - 1];
          let o;
          if (Au(s)) o = s.select();else {
            const a = s.getIndexWithinParent() + 1;
            o = s.getParentOrThrow().select(a, a);
          }
          o.insertNodes(e, n);
          for (let a = 0; a < r; a++) i[a].remove();
          return !0;
        }
        getNodes() {
          const e = this._cachedNodes;
          if (e !== null) return e;
          const n = this._nodes,
            i = [];
          for (const r of n) {
            const s = wP(r);
            s !== null && i.push(s);
          }
          return HEn() || (this._cachedNodes = i), i;
        }
        getTextContent() {
          const e = this.getNodes();
          let n = "";
          for (let i = 0; i < e.length; i++) n += e[i].getTextContent();
          return n;
        }
      }, jja = class cdy {
        constructor(e, n, i) {
          this.gridKey = e, this.anchor = n, this.focus = i, this.dirty = !1, this._cachedNodes = null, n._selection = this, i._selection = this;
        }
        is(e) {
          return hqt(e) ? this.gridKey === e.gridKey && this.anchor.is(e.anchor) && this.focus.is(e.focus) : !1;
        }
        set(e, n, i) {
          this.dirty = !0, this.gridKey = e, this.anchor.key = n, this.focus.key = i, this._cachedNodes = null;
        }
        clone() {
          return new cdy(this.gridKey, this.anchor, this.focus);
        }
        getStartEndPoints() {
          return [this.anchor, this.focus];
        }
        isCollapsed() {
          return !1;
        }
        isBackward() {
          return this.focus.isBefore(this.anchor);
        }
        getCharacterOffsets() {
          return sQr(this);
        }
        extract() {
          return this.getNodes();
        }
        insertRawText(e) {}
        insertText() {}
        insertNodes(e, n) {
          const i = this.focus.getNode();
          return nja(i.select(0, i.getChildrenSize())).insertNodes(e, n);
        }
        getShape() {
          const e = wP(this.anchor.key);
          Tf(e !== null, "getNodes: expected to find AnchorNode");
          const n = e.getIndexWithinParent(),
            i = e.getParentOrThrow().getIndexWithinParent(),
            r = wP(this.focus.key);
          Tf(r !== null, "getNodes: expected to find FocusNode");
          const s = r.getIndexWithinParent(),
            o = r.getParentOrThrow().getIndexWithinParent(),
            a = Math.min(n, s),
            l = Math.max(n, s),
            c = Math.min(i, o),
            u = Math.max(i, o);
          return {
            fromX: Math.min(a, l),
            fromY: Math.min(c, u),
            toX: Math.max(a, l),
            toY: Math.max(c, u)
          };
        }
        getNodes() {
          const e = this._cachedNodes;
          if (e !== null) return e;
          const n = this.anchor.getNode(),
            i = this.focus.getNode(),
            r = ttm(n, iPe),
            s = ttm(i, iPe);
          Tf(iPe(r), "Expected GridSelection anchor to be (or a child of) GridCellNode"), Tf(iPe(s), "Expected GridSelection focus to be (or a child of) GridCellNode");
          const o = r.getParent();
          Tf(fqt(o), "Expected anchorCell to have a parent GridRowNode");
          const a = o.getParent();
          Tf(U0i(a), "Expected tableNode to have a parent GridNode");
          const [l, c, u] = k_k(a, r, s);
          let d = Math.min(c.startColumn, u.startColumn),
            h = Math.min(c.startRow, u.startRow),
            p = Math.max(c.startColumn + c.cell.__colSpan - 1, u.startColumn + u.cell.__colSpan - 1),
            f = Math.max(c.startRow + c.cell.__rowSpan - 1, u.startRow + u.cell.__rowSpan - 1),
            g = d,
            _ = h,
            b = d,
            y = h;
          function S(T) {
            const {
              cell: I,
              startColumn: A,
              startRow: P
            } = T;
            d = Math.min(d, A), h = Math.min(h, P), p = Math.max(p, A + I.__colSpan - 1), f = Math.max(f, P + I.__rowSpan - 1);
          }
          for (; d < g || h < _ || p > b || f > y;) {
            if (d < g) {
              const T = y - _,
                I = g - 1;
              for (let A = 0; A <= T; A++) S(l[_ + A][I]);
              g = I;
            }
            if (h < _) {
              const T = b - g,
                I = _ - 1;
              for (let A = 0; A <= T; A++) S(l[I][g + A]);
              _ = I;
            }
            if (p > b) {
              const T = y - _,
                I = b + 1;
              for (let A = 0; A <= T; A++) S(l[_ + A][I]);
              b = I;
            }
            if (f > y) {
              const T = b - g,
                I = y + 1;
              for (let A = 0; A <= T; A++) S(l[I][g + A]);
              y = I;
            }
          }
          const k = [a];
          let w = null;
          for (let T = h; T <= f; T++) for (let I = d; I <= p; I++) {
            const {
                cell: A
              } = l[T][I],
              P = A.getParent();
            Tf(fqt(P), "Expected GridCellNode parent to be a GridRowNode"), P !== w && k.push(P), k.push(A, ...wbk(A)), w = P;
          }
          return HEn() || (this._cachedNodes = k), k;
        }
        getTextContent() {
          const e = this.getNodes();
          let n = "";
          for (let i = 0; i < e.length; i++) n += e[i].getTextContent();
          return n;
        }
      }