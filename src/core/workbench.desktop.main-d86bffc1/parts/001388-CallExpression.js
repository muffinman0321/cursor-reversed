I(), M9u(), YXs(), L9u(), Jt(), ro(), qn(), Bf = 0, nE = 1, uLe = 3, phe = 4, z6u = class {
        constructor(e, t, n, i, r, s, o) {
          this._parentEditor = t, this._rootElement = null, this._editorState = e, this._pendingEditorState = null, this._compositionKey = null, this._deferred = [], this._keyToDOMMap = new Map(), this._updates = [], this._updating = !1, this._listeners = {
            decorator: new Set(),
            editable: new Set(),
            mutation: new Map(),
            root: new Set(),
            textcontent: new Set(),
            update: new Set()
          }, this._commands = new Map(), this._config = i, this._nodes = n, this._decorators = {}, this._pendingDecorators = null, this._dirtyType = Zet, this._cloneNotNeeded = new Set(), this._dirtyLeaves = new Set(), this._dirtyElements = new Map(), this._normalizedNodes = new Set(), this._updateTags = new Set(), this._observer = null, this._key = L6u(), this._onError = r, this._htmlConversions = s, this._editable = o, this._headless = t !== null && t._headless, this._window = null, this._blockCursorElement = null;
        }
        isComposing() {
          return this._compositionKey != null;
        }
        registerUpdateListener(e) {
          const t = this._listeners.update;
          return t.add(e), () => {
            t.delete(e);
          };
        }
        registerEditableListener(e) {
          const t = this._listeners.editable;
          return t.add(e), () => {
            t.delete(e);
          };
        }
        registerDecoratorListener(e) {
          const t = this._listeners.decorator;
          return t.add(e), () => {
            t.delete(e);
          };
        }
        registerTextContentListener(e) {
          const t = this._listeners.textcontent;
          return t.add(e), () => {
            t.delete(e);
          };
        }
        registerRootListener(e) {
          const t = this._listeners.root;
          return e(this._rootElement, null), t.add(e), () => {
            e(null, this._rootElement), t.delete(e);
          };
        }
        registerCommand(e, t, n) {
          n === void 0 && Sp(!1, 'Listener for type "command" requires a "priority".');
          const i = this._commands;
          i.has(e) || i.set(e, [new Set(), new Set(), new Set(), new Set(), new Set()]);
          const r = i.get(e);
          r === void 0 && Sp(!1, "registerCommand: Command %s not found in command map", String(e));
          const s = r[n];
          return s.add(t), () => {
            s.delete(t), r.every(o => o.size === 0) && i.delete(e);
          };
        }
        registerMutationListener(e, t) {
          this._nodes.get(e.getType()) === void 0 && Sp(!1, "Node %s has not been registered. Ensure node has been passed to createEditor.", e.name);
          const i = this._listeners.mutation;
          return i.set(t, e), () => {
            i.delete(t);
          };
        }
        registerNodeTransformToKlass(e, t) {
          const n = e.getType(),
            i = this._nodes.get(n);
          return i === void 0 && Sp(!1, "Node %s has not been registered. Ensure node has been passed to createEditor.", e.name), i.transforms.add(t), i;
        }
        registerNodeTransform(e, t) {
          const n = this.registerNodeTransformToKlass(e, t),
            i = [n],
            r = n.replaceWithKlass;
          if (r != null) {
            const s = this.registerNodeTransformToKlass(r, t);
            i.push(s);
          }
          return $$v(this, e.getType()), () => {
            i.forEach(s => s.transforms.delete(t));
          };
        }
        hasNodes(e) {
          for (let t = 0; t < e.length; t++) {
            const i = e[t].getType();
            if (!this._nodes.has(i)) return !1;
          }
          return !0;
        }
        dispatchCommand(e, t) {
          return kl(this, e, t);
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
        setRootElement(e) {
          const t = this._rootElement;
          if (e !== t) {
            const n = $Ln(this._config.theme, "root"),
              i = this._pendingEditorState || this._editorState;
            if (this._rootElement = e, N9u(this, t, e, i), t !== null && (this._config.disableEvents || Z7v(t), n != null && t.classList.remove(...n)), e !== null) {
              const r = yHv(e),
                s = e.style;
              s.userSelect = "text", s.whiteSpace = "pre-wrap", s.wordBreak = "break-word", e.setAttribute("data-lexical-editor", "true"), this._window = r, this._dirtyType = bwt, Y9u(this), this._updateTags.add("history-merge"), cwt(this), this._config.disableEvents || X7v(e, this), n != null && e.classList.add(...n);
            } else this._window = null;
            NLn("root", this, !1, e, t);
          }
        }
        getElementByKey(e) {
          return this._keyToDOMMap.get(e) || null;
        }
        getEditorState() {
          return this._editorState;
        }
        setEditorState(e, t) {
          e.isEmpty() && Sp(!1, "setEditorState: the editor state is empty. Ensure the editor state's root node never becomes empty."), K9u(this);
          const n = this._pendingEditorState,
            i = this._updateTags,
            r = t !== void 0 ? t.tag : null;
          n !== null && !n.isEmpty() && (r != null && i.add(r), cwt(this)), this._pendingEditorState = e, this._dirtyType = bwt, this._dirtyElements.set("root", !1), this._compositionKey = null, r != null && i.add(r), cwt(this);
        }
        parseEditorState(e, t) {
          const n = typeof e == "string" ? JSON.parse(e) : e;
          return x$v(n, this, t);
        }
        update(e, t) {
          dhe(this, e, t);
        }
        focus(e, t = {}) {
          const n = this._rootElement;
          n !== null && (n.setAttribute("autocapitalize", "off"), dhe(this, () => {
            const i = dl(),
              r = Qp();
            i !== null ? i.dirty = !0 : r.getChildrenSize() !== 0 && (t.defaultSelection === "rootStart" ? r.selectStart() : r.selectEnd());
          }, {
            onUpdate: () => {
              n.removeAttribute("autocapitalize"), e && e();
            },
            tag: "focus"
          }), this._pendingEditorState === null && n.removeAttribute("autocapitalize"));
        }
        blur() {
          const e = this._rootElement;
          e !== null && e.blur();
          const t = u8e(this);
          t !== null && t.removeAllRanges();
        }
        isEditable() {
          return this._editable;
        }
        setEditable(e) {
          this._editable !== e && (this._editable = e, NLn("editable", this, !0, e));
        }
        toJSON() {
          return {
            editorState: this._editorState.toJSON()
          };
        }
      }, AZs = class PXm {
        constructor(t, n) {
          this._nodeMap = t, this._selection = n || null, this._flushSync = !1, this._readOnly = !1;
        }
        isEmpty() {
          return this._nodeMap.size === 1 && this._selection === null;
        }
        read(t) {
          return S6u(this, t);
        }
        clone(t) {
          const n = new PXm(this._nodeMap, t === void 0 ? this._selection : t);
          return n._readOnly = !0, n;
        }
        toJSON() {
          return S6u(this, () => ({
            root: F9u(Qp())
          }));
        }
      }, dLe = Object.freeze({}), sWi = 30, oWi = [["keydown", Y7v], ["keyup", K7v], ["pointerdown", H7v], ["compositionstart", q7v], ["compositionend", z7v], ["input", V7v], ["click", $7v], ["cut", dLe], ["copy", dLe], ["dragstart", dLe], ["dragover", dLe], ["dragend", dLe], ["paste", dLe], ["focus", dLe], ["blur", dLe], ["drop", dLe]], swt && oWi.push(["beforeinput", (e, t) => j7v(e, t)]), eGt = 0, RZs = 0, MZs = 0, dwt = null, tGt = new WeakMap(), aWi = new WeakMap(), cWi = !1, lWi = !1, nGt = !1, iGt = !1, DZs = [0, "", 0, "root", 0], hwt = new Map(), K6u = 100, uWi = !1, dWi = 0, jLn = class {
        static getType() {
          Sp(!1, "LexicalNode: Node %s does not implement .getType().", this.name);
        }
        static clone(e) {
          Sp(!1, "LexicalNode: Node %s does not implement .clone().", this.name);
        }
        constructor(e) {
          this.__type = this.constructor.getType(), this.__parent = null, this.__prev = null, this.__next = null, I6u(this, e);
        }
        getType() {
          return this.__type;
        }
        isAttached() {
          let e = this.__key;
          for (; e !== null;) {
            if (e === "root") return !0;
            const t = BI(e);
            if (t === null) break;
            e = t.__parent;
          }
          return !1;
        }
        isSelected(e) {
          const t = e || dl();
          if (t == null) return !1;
          const n = t.getNodes().some(i => i.__key === this.__key);
          return _l(this) ? n : kc(t) && t.anchor.type === "element" && t.focus.type === "element" && t.anchor.key === t.focus.key && t.anchor.offset === t.focus.offset ? !1 : n;
        }
        getKey() {
          return this.__key;
        }
        getIndexWithinParent() {
          const e = this.getParent();
          if (e === null) return -1;
          let t = e.getFirstChild(),
            n = 0;
          for (; t !== null;) {
            if (this.is(t)) return n;
            n++, t = t.getNextSibling();
          }
          return -1;
        }
        getParent() {
          const e = this.getLatest().__parent;
          return e === null ? null : BI(e);
        }
        getParentOrThrow() {
          const e = this.getParent();
          return e === null && Sp(!1, "Expected node %s to have a parent.", this.__key), e;
        }
        getTopLevelElement() {
          let e = this;
          for (; e !== null;) {
            const t = e.getParent();
            if (fte(t)) return e;
            e = t;
          }
          return null;
        }
        getTopLevelElementOrThrow() {
          const e = this.getTopLevelElement();
          return e === null && Sp(!1, "Expected node %s to have a top parent element.", this.__key), e;
        }
        getParents() {
          const e = [];
          let t = this.getParent();
          for (; t !== null;) e.push(t), t = t.getParent();
          return e;
        }
        getParentKeys() {
          const e = [];
          let t = this.getParent();
          for (; t !== null;) e.push(t.__key), t = t.getParent();
          return e;
        }
        getPreviousSibling() {
          const t = this.getLatest().__prev;
          return t === null ? null : BI(t);
        }
        getPreviousSiblings() {
          const e = [],
            t = this.getParent();
          if (t === null) return e;
          let n = t.getFirstChild();
          for (; n !== null && !n.is(this);) e.push(n), n = n.getNextSibling();
          return e;
        }
        getNextSibling() {
          const t = this.getLatest().__next;
          return t === null ? null : BI(t);
        }
        getNextSiblings() {
          const e = [];
          let t = this.getNextSibling();
          for (; t !== null;) e.push(t), t = t.getNextSibling();
          return e;
        }
        getCommonAncestor(e) {
          const t = this.getParents(),
            n = e.getParents();
          Yc(this) && t.unshift(this), Yc(e) && n.unshift(e);
          const i = t.length,
            r = n.length;
          if (i === 0 || r === 0 || t[i - 1] !== n[r - 1]) return null;
          const s = new Set(n);
          for (let o = 0; o < i; o++) {
            const a = t[o];
            if (s.has(a)) return a;
          }
          return null;
        }
        is(e) {
          return e == null ? !1 : this.__key === e.__key;
        }
        isBefore(e) {
          if (this === e) return !1;
          if (e.isParentOf(this)) return !0;
          if (this.isParentOf(e)) return !1;
          const t = this.getCommonAncestor(e);
          let n = 0,
            i = 0,
            r = this;
          for (;;) {
            const s = r.getParentOrThrow();
            if (s === t) {
              n = r.getIndexWithinParent();
              break;
            }
            r = s;
          }
          for (r = e;;) {
            const s = r.getParentOrThrow();
            if (s === t) {
              i = r.getIndexWithinParent();
              break;
            }
            r = s;
          }
          return n < i;
        }
        isParentOf(e) {
          const t = this.__key;
          if (t === e.__key) return !1;
          let n = e;
          for (; n !== null;) {
            if (n.__key === t) return !0;
            n = n.getParent();
          }
          return !1;
        }
        getNodesBetween(e) {
          const t = this.isBefore(e),
            n = [],
            i = new Set();
          let r = this;
          for (;;) {
            const s = r.__key;
            if (i.has(s) || (i.add(s), n.push(r)), r === e) break;
            const o = Yc(r) ? t ? r.getFirstChild() : r.getLastChild() : null;
            if (o !== null) {
              r = o;
              continue;
            }
            const a = t ? r.getNextSibling() : r.getPreviousSibling();
            if (a !== null) {
              r = a;
              continue;
            }
            const c = r.getParentOrThrow();
            if (i.has(c.__key) || n.push(c), c === e) break;
            let l = null,
              u = c;
            do u === null && Sp(!1, "getNodesBetween: ancestor is null"), l = t ? u.getNextSibling() : u.getPreviousSibling(), u = u.getParent(), u !== null && l === null && !i.has(u.__key) && n.push(u); while (l === null);
            r = l;
          }
          return t || n.reverse(), n;
        }
        isDirty() {
          const t = X5()._dirtyLeaves;
          return t !== null && t.has(this.__key);
        }
        getLatest() {
          const e = BI(this.__key);
          return e === null && Sp(!1, "Lexical node does not exist in active editor state. Avoid using the same node references between nested closures from editorState.read/editor.update."), e;
        }
        getWritable() {
          gte();
          const e = l8e(),
            t = X5(),
            n = e._nodeMap,
            i = this.__key,
            r = this.getLatest(),
            s = r.__parent,
            o = t._cloneNotNeeded,
            a = dl();
          if (a !== null && (a._cachedNodes = null), o.has(i)) return eWi(r), r;
          const l = r.constructor.clone(r);
          return l.__parent = s, l.__next = r.__next, l.__prev = r.__prev, Yc(r) && Yc(l) ? (l.__first = r.__first, l.__last = r.__last, l.__size = r.__size, l.__indent = r.__indent, l.__format = r.__format, l.__dir = r.__dir) : _l(r) && _l(l) && (l.__format = r.__format, l.__style = r.__style, l.__mode = r.__mode, l.__detail = r.__detail), o.add(i), l.__key = i, eWi(l), n.set(i, l), l;
        }
        getTextContent() {
          return "";
        }
        getTextContentSize() {
          return this.getTextContent().length;
        }
        createDOM(e, t) {
          Sp(!1, "createDOM: base method not extended");
        }
        updateDOM(e, t, n) {
          Sp(!1, "updateDOM: base method not extended");
        }
        exportDOM(e) {
          return {
            element: this.createDOM(e._config, e)
          };
        }
        exportJSON() {
          Sp(!1, "exportJSON: base method not extended");
        }
        static importJSON(e) {
          Sp(!1, "LexicalNode: Node %s does not implement .importJSON().", this.name);
        }
        static transform() {
          return null;
        }
        remove(e) {
          JXs(this, !0, e);
        }
        replace(e, t) {
          gte();
          let n = dl();
          n !== null && (n = n.clone()), wZs(this, e);
          const i = this.getLatest(),
            r = this.__key,
            s = e.__key,
            o = e.getWritable(),
            a = this.getParentOrThrow().getWritable(),
            c = a.__size;
          lwt(o);
          const l = i.getPreviousSibling(),
            u = i.getNextSibling(),
            h = i.__prev,
            p = i.__next,
            g = i.__parent;
          if (JXs(i, !1, !0), l === null) a.__first = s;else {
            const f = l.getWritable();
            f.__next = s;
          }
          if (o.__prev = h, u === null) a.__last = s;else {
            const f = u.getWritable();
            f.__prev = s;
          }
          if (o.__next = p, o.__parent = g, a.__size = c, t && this.getChildren().forEach(f => {
            o.append(f);
          }), kc(n)) {
            yoe(n);
            const f = n.anchor,
              v = n.focus;
            f.key === r && o6u(f, o), v.key === r && o6u(v, o);
          }
          return $et() === r && rZ(s), o;
        }
        insertAfter(e, t = !0) {
          gte(), wZs(this, e);
          const n = this.getWritable(),
            i = e.getWritable(),
            r = i.getParent(),
            s = dl();
          let o = !1,
            a = !1;
          if (r !== null) {
            const p = e.getIndexWithinParent();
            if (lwt(i), kc(s)) {
              const g = r.__key,
                f = s.anchor,
                v = s.focus;
              o = f.type === "element" && f.key === g && f.offset === p + 1, a = v.type === "element" && v.key === g && v.offset === p + 1;
            }
          }
          const c = this.getNextSibling(),
            l = this.getParentOrThrow().getWritable(),
            u = i.__key,
            h = n.__next;
          if (c === null) l.__last = u;else {
            const p = c.getWritable();
            p.__prev = u;
          }
          if (l.__size++, n.__next = u, i.__next = h, i.__prev = n.__key, i.__parent = n.__parent, t && kc(s)) {
            const p = this.getIndexWithinParent();
            ZHi(s, l, p + 1);
            const g = l.__key;
            o && s.anchor.set(g, p + 2, "element"), a && s.focus.set(g, p + 2, "element");
          }
          return e;
        }
        insertBefore(e, t = !0) {
          gte(), wZs(this, e);
          const n = this.getWritable(),
            i = e.getWritable(),
            r = i.__key;
          lwt(i);
          const s = this.getPreviousSibling(),
            o = this.getParentOrThrow().getWritable(),
            a = n.__prev,
            c = this.getIndexWithinParent();
          if (s === null) o.__first = r;else {
            const u = s.getWritable();
            u.__next = r;
          }
          o.__size++, n.__prev = r, i.__prev = a, i.__next = n.__key, i.__parent = n.__parent;
          const l = dl();
          if (t && kc(l)) {
            const u = this.getParentOrThrow();
            ZHi(l, u, c);
          }
          return e;
        }
        isParentRequired() {
          return !1;
        }
        createParentElementNode() {
          return Lx();
        }
        selectPrevious(e, t) {
          gte();
          const n = this.getPreviousSibling(),
            i = this.getParentOrThrow();
          if (n === null) return i.select(0, 0);
          if (Yc(n)) return n.select();
          if (!_l(n)) {
            const r = n.getIndexWithinParent() + 1;
            return i.select(r, r);
          }
          return n.select(e, t);
        }
        selectNext(e, t) {
          gte();
          const n = this.getNextSibling(),
            i = this.getParentOrThrow();
          if (n === null) return i.select();
          if (Yc(n)) return n.select(0, 0);
          if (!_l(n)) {
            const r = n.getIndexWithinParent();
            return i.select(r, r);
          }
          return n.select(e, t);
        }
        markDirty() {
          this.getWritable();
        }
      }, m8 = "", oZ = "", hLe = "", PZs = !1, hWi = !1, qLn = null, Y6u = "40px", X6u = class {
        constructor(e, t, n) {
          this._selection = null, this.key = e, this.offset = t, this.type = n;
        }
        is(e) {
          return this.key === e.key && this.offset === e.offset && this.type === e.type;
        }
        isBefore(e) {
          let t = this.getNode(),
            n = e.getNode();
          const i = this.offset,
            r = e.offset;
          if (Yc(t)) {
            const s = t.getDescendantByIndex(i);
            t = s ?? t;
          }
          if (Yc(n)) {
            const s = n.getDescendantByIndex(r);
            n = s ?? n;
          }
          return t === n ? i < r : t.isBefore(n);
        }
        getNode() {
          const e = this.key,
            t = BI(e);
          return t === null && Sp(!1, "Point.getNode: node not found"), t;
        }
        set(e, t, n) {
          const i = this._selection,
            r = this.key;
          this.key = e, this.offset = t, this.type = n, QWt() || ($et() === r && rZ(e), i !== null && (i._cachedNodes = null, i.dirty = !0));
        }
      }, FZs = class LXm {
        constructor(t) {
          this.dirty = !1, this._nodes = t, this._cachedNodes = null;
        }
        is(t) {
          if (!mte(t)) return !1;
          const n = this._nodes,
            i = t._nodes;
          return n.size === i.size && Array.from(n).every(r => i.has(r));
        }
        add(t) {
          this.dirty = !0, this._nodes.add(t), this._cachedNodes = null;
        }
        delete(t) {
          this.dirty = !0, this._nodes.delete(t), this._cachedNodes = null;
        }
        clear() {
          this.dirty = !0, this._nodes.clear(), this._cachedNodes = null;
        }
        has(t) {
          return this._nodes.has(t);
        }
        clone() {
          return new LXm(new Set(this._nodes));
        }
        getStartEndPoints() {
          return null;
        }
        extract() {
          return this.getNodes();
        }
        insertRawText(t) {}
        insertText() {}
        insertNodes(t, n) {
          const i = this.getNodes(),
            r = i.length,
            s = i[r - 1];
          let o;
          if (_l(s)) o = s.select();else {
            const a = s.getIndexWithinParent() + 1;
            o = s.getParentOrThrow().select(a, a);
          }
          o.insertNodes(t, n);
          for (let a = 0; a < r; a++) i[a].remove();
          return !0;
        }
        getNodes() {
          const t = this._cachedNodes;
          if (t !== null) return t;
          const n = this._nodes,
            i = [];
          for (const r of n) {
            const s = BI(r);
            s !== null && i.push(s);
          }
          return QWt() || (this._cachedNodes = i), i;
        }
        getTextContent() {
          const t = this.getNodes();
          let n = "";
          for (let i = 0; i < t.length; i++) n += t[i].getTextContent();
          return n;
        }
      }, BZs = class NXm {
        constructor(t, n, i) {
          this.gridKey = t, this.anchor = n, this.focus = i, this.dirty = !1, this._cachedNodes = null, n._selection = this, i._selection = this;
        }
        is(t) {
          return awt(t) ? this.gridKey === t.gridKey && this.anchor.is(t.anchor) && this.focus.is(t.focus) : !1;
        }
        set(t, n, i) {
          this.dirty = !0, this.gridKey = t, this.anchor.key = n, this.focus.key = i, this._cachedNodes = null;
        }
        clone() {
          return new NXm(this.gridKey, this.anchor, this.focus);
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
          return YHi(this);
        }
        extract() {
          return this.getNodes();
        }
        insertRawText(t) {}
        insertText() {}
        insertNodes(t, n) {
          const i = this.focus.getNode();
          return eZs(i.select(0, i.getChildrenSize())).insertNodes(t, n);
        }
        getShape() {
          const t = BI(this.anchor.key);
          Sp(t !== null, "getNodes: expected to find AnchorNode");
          const n = t.getIndexWithinParent(),
            i = t.getParentOrThrow().getIndexWithinParent(),
            r = BI(this.focus.key);
          Sp(r !== null, "getNodes: expected to find FocusNode");
          const s = r.getIndexWithinParent(),
            o = r.getParentOrThrow().getIndexWithinParent(),
            a = Math.min(n, s),
            c = Math.max(n, s),
            l = Math.min(i, o),
            u = Math.max(i, o);
          return {
            fromX: Math.min(a, c),
            fromY: Math.min(l, u),
            toX: Math.max(a, c),
            toY: Math.max(l, u)
          };
        }
        getNodes() {
          const t = this._cachedNodes;
          if (t !== null) return t;
          const n = this.anchor.getNode(),
            i = this.focus.getNode(),
            r = H6u(n, lbe),
            s = H6u(i, lbe);
          Sp(lbe(r), "Expected GridSelection anchor to be (or a child of) GridCellNode"), Sp(lbe(s), "Expected GridSelection focus to be (or a child of) GridCellNode");
          const o = r.getParent();
          Sp(uwt(o), "Expected anchorCell to have a parent GridRowNode");
          const a = o.getParent();
          Sp(GLn(a), "Expected tableNode to have a parent GridNode");
          const [c, l, u] = C$v(a, r, s);
          let h = Math.min(l.startColumn, u.startColumn),
            p = Math.min(l.startRow, u.startRow),
            g = Math.max(l.startColumn + l.cell.__colSpan - 1, u.startColumn + u.cell.__colSpan - 1),
            f = Math.max(l.startRow + l.cell.__rowSpan - 1, u.startRow + u.cell.__rowSpan - 1),
            v = h,
            b = p,
            y = h,
            w = p;
          function E(M) {
            const {
              cell: D,
              startColumn: L,
              startRow: O
            } = M;
            h = Math.min(h, L), p = Math.min(p, O), g = Math.max(g, L + D.__colSpan - 1), f = Math.max(f, O + D.__rowSpan - 1);
          }
          for (; h < v || p < b || g > y || f > w;) {
            if (h < v) {
              const M = w - b,
                D = v - 1;
              for (let L = 0; L <= M; L++) E(c[b + L][D]);
              v = D;
            }
            if (p < b) {
              const M = y - v,
                D = b - 1;
              for (let L = 0; L <= M; L++) E(c[D][v + L]);
              b = D;
            }
            if (g > y) {
              const M = w - b,
                D = y + 1;
              for (let L = 0; L <= M; L++) E(c[b + L][D]);
              y = D;
            }
            if (f > w) {
              const M = y - v,
                D = w + 1;
              for (let L = 0; L <= M; L++) E(c[D][v + L]);
              w = D;
            }
          }
          const x = [a];
          let A = null;
          for (let M = p; M <= f; M++) for (let D = h; D <= g; D++) {
            const {
                cell: L
              } = c[M][D],
              O = L.getParent();
            Sp(uwt(O), "Expected GridCellNode parent to be a GridRowNode"), O !== A && x.push(O), x.push(L, ...THv(L)), A = O;
          }
          return QWt() || (this._cachedNodes = x), x;
        }
        getTextContent() {
          const t = this.getNodes();
          let n = "";
          for (let i = 0; i < t.length; i++) n += t[i].getTextContent();
          return n;
        }
      }