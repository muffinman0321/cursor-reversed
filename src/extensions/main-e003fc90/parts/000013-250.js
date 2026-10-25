250(e, t, n) {
      t.DisposableMap = t.MutableDisposable = t.Disposable = t.DisposableStore = void 0, t.reportLifecycleMisuse = c, t.combinedDisposable = function (...e) {
        const t = w(() => E(e));
        return function (e, t) {
          if (!m) return;
          for (const n of e) m.setParent(n, t);
        }(e, t), t;
      }, t.toDisposable = w;
      const i = n(834),
        r = n(347),
        s = n(236),
        o = n(953),
        a = n(346);
      let u,
        l = !1;
      const h = new Set();
      function c(e, t) {
        if (m?.onLifecycleMisuse?.(e, t), !u) return;
        const n = `${t}\0${e.stack ?? ""}`;
        h.has(n) || h.size >= 50 || (h.add(n), u(e, t));
      }
      function f(e) {
        c(e, "disposable_post_dispose_set");
      }
      const d = new Set();
      function g(e) {
        if (globalThis.Object !== Object) return;
        if (l && console.warn(`[LEAKED DISPOSABLE] ${e}`), !u || d.has(e) || d.size >= 50) return;
        d.add(e);
        const t = e.split("\n").slice(1).find(e => !e.match(/common\/(lifecycle|event)/)),
          n = new Error(`[LEAKED DISPOSABLE] ${t}`);
        n.stack = e, u(n, "disposable_leak");
      }
      let m = null;
      class p {
        constructor() {
          this.livingDisposables = new Map();
        }
        static {
          this.idx = 0;
        }
        getDisposableData(e) {
          let t = this.livingDisposables.get(e);
          return t || (t = {
            parent: null,
            source: null,
            isSingleton: !1,
            value: e,
            idx: p.idx++
          }, this.livingDisposables.set(e, t)), t;
        }
        trackDisposable(e) {
          const t = this.getDisposableData(e);
          t.source || (t.source = new Error().stack);
        }
        setParent(e, t) {
          this.getDisposableData(e).parent = t;
        }
        markAsDisposed(e) {
          this.livingDisposables.delete(e);
        }
        markAsSingleton(e) {
          this.getDisposableData(e).isSingleton = !0;
        }
        getRootParent(e, t) {
          const n = t.get(e);
          if (n) return n;
          const i = e.parent ? this.getRootParent(this.getDisposableData(e.parent), t) : e;
          return t.set(e, i), i;
        }
        getTrackedDisposables() {
          const e = new Map();
          return [...this.livingDisposables.entries()].filter(([, t]) => null !== t.source && !this.getRootParent(t, e).isSingleton).flatMap(([e]) => e);
        }
        computeLeakingDisposables(e = 10, t) {
          let n;
          if (t) n = t;else {
            const e = new Map(),
              t = [...this.livingDisposables.values()].filter(t => null !== t.source && !this.getRootParent(t, e).isSingleton);
            if (0 === t.length) return;
            const i = new Set(t.map(e => e.value));
            if (n = t.filter(e => !(e.parent && i.has(e.parent))), 0 === n.length) throw new Error("There are cyclic diposable chains!");
          }
          if (!n) return;
          function o(e) {
            const t = e.source.split("\n").map(e => e.trim().replace("at ", "")).filter(e => "" !== e);
            return function (e, t) {
              for (; e.length > 0 && t.some(t => "string" == typeof t ? t === e[0] : e[0].match(t));) e.shift();
            }(t, ["Error", /^trackDisposable \(.*\)$/, /^DisposableTracker.trackDisposable \(.*\)$/]), t.reverse();
          }
          const a = new s.SetMap();
          for (const e of n) {
            const t = o(e);
            for (let n = 0; n <= t.length; n++) a.add(t.slice(0, n).join("\n"), e);
          }
          n.sort((0, i.compareBy)(e => e.idx, i.numberComparator));
          let u = "",
            l = 0;
          for (const t of n.slice(0, e)) {
            l++;
            const e = o(t),
              i = [];
            for (let t = 0; t < e.length; t++) {
              let s = e[t];
              s = `(shared with ${a.get(e.slice(0, t + 1).join("\n")).size}/${n.length} leaks) at ${s}`;
              const u = a.get(e.slice(0, t).join("\n")),
                l = (0, r.groupBy)([...u].map(e => o(e)[t]), e => e);
              delete l[e[t]];
              for (const [e, t] of Object.entries(l)) i.unshift(`    - stacktraces of ${t.length} other leaks continue with ${e}`);
              i.unshift(s);
            }
            u += `\n\n\n==================== Leaking disposable ${l}/${n.length}: ${t.value.constructor.name} ====================\n${i.join("\n")}\n============================================================\n\n`;
          }
          return n.length > e && (u += `\n\n\n... and ${n.length - e} more leaking disposables\n\n`), {
            leaks: n,
            details: u
          };
        }
      }
      function b(e) {
        return m?.trackDisposable(e), e;
      }
      function L(e) {
        m?.markAsDisposed(e);
      }
      function _(e, t) {
        m?.setParent(e, t);
      }
      function v(e) {
        return "object" == typeof e && null !== e && "function" == typeof e.dispose && 0 === e.dispose.length;
      }
      function E(e) {
        if (a.Iterable.is(e)) {
          let t;
          for (const n of e) if (n) try {
            n.dispose();
          } catch (e) {
            (t ??= []).push(e);
          }
          if (void 0 !== t) {
            if (1 === t.length) throw t[0];
            throw new AggregateError(t, "Encountered errors while disposing of store");
          }
          return Array.isArray(e) ? [] : e;
        }
        if (e) return e.dispose(), e;
      }
      function w(e) {
        const t = b({
          dispose: (0, o.createSingleCallFunction)(() => {
            L(t), e();
          })
        });
        return t;
      }
      class N {
        static {
          this.DISABLE_DISPOSED_WARNING = !1;
        }
        constructor() {
          this._toDispose = new Set(), this._isDisposed = !1, b(this);
        }
        dispose() {
          this._isDisposed || (L(this), this._isDisposed = !0, this.clear());
        }
        [Symbol.dispose]() {
          this.dispose();
        }
        get isDisposed() {
          return this._isDisposed;
        }
        has(e) {
          return this._toDispose.has(e);
        }
        get size() {
          return this._toDispose.size;
        }
        clear() {
          if (0 !== this._toDispose.size) try {
            E(this._toDispose);
          } finally {
            this._toDispose.clear();
          }
        }
        add(e) {
          if (!e) return e;
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          if (_(e, this), this._isDisposed) {
            const e = new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!");
            N.DISABLE_DISPOSED_WARNING || console.warn(e.stack), f(e);
          } else this._toDispose.add(e);
          return e;
        }
        delete(e) {
          if (e) {
            if (e === this) throw new Error("Cannot dispose a disposable on itself!");
            this._toDispose.delete(e), e.dispose();
          }
        }
        deleteAndLeak(e) {
          e && this._toDispose.has(e) && (this._toDispose.delete(e), _(e, null));
        }
        transferOut(e) {
          if (this._isDisposed) {
            const e = new Error("Trying to transfer a disposable out of a DisposableStore that has already been disposed of. The value may already be disposed!");
            N.DISABLE_DISPOSED_WARNING || console.warn(e.stack), c(e, "disposable_use_after_dispose");
          }
          return this.deleteAndLeak(e), e;
        }
      }
      t.DisposableStore = N;
      class R {
        constructor(e) {
          this._isDisposed = !1, this._value = e, b(this), _(e, this);
        }
        get value() {
          if (void 0 === this._value) {
            const e = new Error(this._isDisposed ? "TransferableDisposable: the held value has been disposed" : "TransferableDisposable: the held value was already transferred out");
            throw N.DISABLE_DISPOSED_WARNING || console.warn(e.stack), c(e, this._isDisposed ? "disposable_use_after_dispose" : "disposable_use_after_transfer"), e;
          }
          return this._value;
        }
        get rawValue() {
          return this._value;
        }
        transferOut() {
          const e = this.value;
          return this._value = void 0, _(e, null), e;
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, L(this), this._value?.dispose(), this._value = void 0);
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }
      class C {
        static {
          this.None = Object.freeze({
            dispose() {}
          });
        }
        constructor() {
          this._store = new N(), b(this), _(this._store, this);
        }
        dispose() {
          L(this), this._store.dispose();
        }
        _register(e) {
          if (e === this) throw new Error("Cannot register a disposable on itself!");
          return this._store.add(e);
        }
      }
      t.Disposable = C;
      class y {
        constructor() {
          this._isDisposed = !1, b(this);
        }
        get value() {
          return this._isDisposed ? void 0 : this._value;
        }
        set value(e) {
          if (this._isDisposed) {
            if (e) {
              const t = new Error("Trying to set a value on a MutableDisposable that has already been disposed of. The value was disposed.");
              N.DISABLE_DISPOSED_WARNING || console.warn(t.stack), f(t), e.dispose();
            }
          } else e !== this._value && (this._value?.dispose(), e && _(e, this), this._value = e);
        }
        clear() {
          this.value = void 0;
        }
        dispose() {
          this._isDisposed = !0, L(this), this._value?.dispose(), this._value = void 0;
        }
        clearAndLeak() {
          const e = this._value;
          return this._value = void 0, e && _(e, null), e;
        }
      }
      t.MutableDisposable = y;
      class x {
        constructor(e) {
          this.object = e;
        }
        dispose() {}
        [Symbol.dispose]() {}
      }
      class S {
        constructor(e = new Map()) {
          this._isDisposed = !1, this._store = e, b(this);
        }
        dispose() {
          L(this), this._isDisposed = !0, this.clearAndDisposeAll();
        }
        clearAndDisposeAll() {
          if (this._store.size) try {
            E(this._store.values());
          } finally {
            this._store.clear();
          }
        }
        has(e) {
          return this._store.has(e);
        }
        get size() {
          return this._store.size;
        }
        get(e) {
          return this._store.get(e);
        }
        set(e, t, n = !1) {
          if (this._isDisposed) {
            const e = new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!");
            return console.warn(e.stack), void f(e);
          }
          n || this._store.get(e)?.dispose(), this._store.set(e, t);
        }
        deleteAndDispose(e) {
          this._store.get(e)?.dispose(), this._store.delete(e);
        }
        deleteAndLeak(e) {
          const t = this._store.get(e);
          return this._store.delete(e), t;
        }
        keys() {
          return this._store.keys();
        }
        values() {
          return this._store.values();
        }
        [Symbol.iterator]() {
          return this._store[Symbol.iterator]();
        }
      }
      t.DisposableMap = S;
    },
    605(e, t) {
      t.LinkedList = void 0;
      class n {
        static {
          this.Undefined = new n(void 0);
        }
        constructor(e) {
          this.element = e, this.next = n.Undefined, this.prev = n.Undefined;
        }
      }
      class i {
        constructor() {
          this._first = n.Undefined, this._last = n.Undefined, this._size = 0;
        }
        get size() {
          return this._size;
        }
        get first() {
          return this._first;
        }
        isEmpty() {
          return this._first === n.Undefined;
        }
        clear() {
          let e = this._first;
          for (; e !== n.Undefined;) {
            const t = e.next;
            e.prev = n.Undefined, e.next = n.Undefined, e = t;
          }
          this._first = n.Undefined, this._last = n.Undefined, this._size = 0;
        }
        unshift(e) {
          return this._insert(e, !1);
        }
        push(e) {
          return this._insert(e, !0);
        }
        _insert(e, t) {
          const i = new n(e);
          if (this._first === n.Undefined) this._first = i, this._last = i;else if (t) {
            const e = this._last;
            this._last = i, i.prev = e, e.next = i;
          } else {
            const e = this._first;
            this._first = i, i.next = e, e.prev = i;
          }
          this._size += 1;
          let r = !1;
          return () => {
            r || (r = !0, this._remove(i));
          };
        }
        shift() {
          if (this._first !== n.Undefined) {
            const e = this._first.element;
            return this._remove(this._first), e;
          }
        }
        pop() {
          if (this._last !== n.Undefined) {
            const e = this._last.element;
            return this._remove(this._last), e;
          }
        }
        remove(e) {
          this._remove(e);
        }
        _remove(e) {
          if (e.prev !== n.Undefined && e.next !== n.Undefined) {
            const t = e.prev;
            t.next = e.next, e.next.prev = t;
          } else e.prev === n.Undefined && e.next === n.Undefined ? (this._first = n.Undefined, this._last = n.Undefined) : e.next === n.Undefined ? (this._last = this._last.prev, this._last.next = n.Undefined) : e.prev === n.Undefined && (this._first = this._first.next, this._first.prev = n.Undefined);
          this._size -= 1;
        }
        *[Symbol.iterator]() {
          let e = this._first;
          for (; e !== n.Undefined;) yield e.element, e = e.next;
        }
      }
      t.LinkedList = i;
    },
    236(e, t) {
      var n, i, r;
      t.SetMap = void 0;
      class s {
        constructor(e, t) {
          this.uri = e, this.value = t;
        }
      }
      class o {
        static {
          this.defaultToKey = e => e.toString();
        }
        constructor(e, t) {
          if (this[n] = "ResourceMap", e instanceof o) this.map = new Map(e.map), this.toKey = t ?? o.defaultToKey;else if (function (e) {
            return Array.isArray(e);
          }(e)) {
            this.map = new Map(), this.toKey = t ?? o.defaultToKey;
            for (const [t, n] of e) this.set(t, n);
          } else this.map = new Map(), this.toKey = e ?? o.defaultToKey;
        }
        set(e, t) {
          return this.map.set(this.toKey(e), new s(e, t)), this;
        }
        get(e) {
          return this.map.get(this.toKey(e))?.value;
        }
        has(e) {
          return this.map.has(this.toKey(e));
        }
        get size() {
          return this.map.size;
        }
        clear() {
          this.map.clear();
        }
        delete(e) {
          return this.map.delete(this.toKey(e));
        }
        forEach(e, t) {
          void 0 !== t && (e = e.bind(t));
          for (const [t, n] of this.map) e(n.value, n.uri, this);
        }
        *values() {
          for (const e of this.map.values()) yield e.value;
        }
        *keys() {
          for (const e of this.map.values()) yield e.uri;
        }
        *entries() {
          for (const e of this.map.values()) yield [e.uri, e.value];
        }
        *[(n = Symbol.toStringTag, Symbol.iterator)]() {
          for (const [, e] of this.map) yield [e.uri, e.value];
        }
      }
      class a {
        constructor(e, t) {
          this[i] = "ResourceSet", e && "function" != typeof e ? (this._map = new o(t), e.forEach(this.add, this)) : this._map = new o(e);
        }
        get size() {
          return this._map.size;
        }
        add(e) {
          return this._map.set(e, e), this;
        }
        clear() {
          this._map.clear();
        }
        delete(e) {
          return this._map.delete(e);
        }
        forEach(e, t) {
          this._map.forEach((n, i) => e.call(t, i, i, this));
        }
        has(e) {
          return this._map.has(e);
        }
        *entries() {
          for (const e of this._map.entries()) yield e;
        }
        *keys() {
          yield* this._map.keys();
        }
        *values() {
          yield* this._map.keys();
        }
        [(i = Symbol.toStringTag, Symbol.iterator)]() {
          return this.keys();
        }
      }
      class u {
        constructor() {
          this[r] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
        }
        clear() {
          this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
        }
        isEmpty() {
          return !this._head && !this._tail;
        }
        get size() {
          return this._size;
        }
        get first() {
          return this._head?.value;
        }
        get last() {
          return this._tail?.value;
        }
        has(e) {
          return this._map.has(e);
        }
        get(e, t = 0) {
          const n = this._map.get(e);
          if (n) return 0 !== t && this.touch(n, t), n.value;
        }
        set(e, t, n = 0) {
          let i = this._map.get(e);
          if (i) i.value = t, 0 !== n && this.touch(i, n);else {
            switch (i = {
              key: e,
              value: t,
              next: void 0,
              previous: void 0
            }, n) {
              case 0:
              case 2:
              default:
                this.addItemLast(i);
                break;
              case 1:
                this.addItemFirst(i);
            }
            this._map.set(e, i), this._size++;
          }
          return this;
        }
        delete(e) {
          return !!this.remove(e);
        }
        remove(e) {
          const t = this._map.get(e);
          if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
        }
        shift() {
          if (!this._head && !this._tail) return;
          if (!this._head || !this._tail) throw new Error("Invalid list");
          const e = this._head;
          return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
        }
        forEach(e, t) {
          const n = this._state;
          let i = this._head;
          for (; i;) {
            if (t ? e.bind(t)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
            i = i.next;
          }
        }
        keys() {
          return this.iterateLinked(this._state, this._head, e => e.key);
        }
        values() {
          return this.iterateLinked(this._state, this._head, e => e.value);
        }
        entries() {
          return this.iterateLinked(this._state, this._head, e => [e.key, e.value]);
        }
        *iterateLinked(e, t, n) {
          for (;;) {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (!t) return;
            const i = n(t);
            t = t.next, yield i;
          }
        }
        [(r = Symbol.toStringTag, Symbol.iterator)]() {
          return this.entries();
        }
        trimOld(e) {
          if (e >= this.size) return;
          if (0 === e) return void this.clear();
          let t = this._head,
            n = this.size;
          for (; t && n > e;) this._map.delete(t.key), t = t.next, n--;
          this._head = t, this._size = n, t && (t.previous = void 0), this._state++;
        }
        trimNew(e) {
          if (e >= this.size) return;
          if (0 === e) return void this.clear();
          let t = this._tail,
            n = this.size;
          for (; t && n > e;) this._map.delete(t.key), t = t.previous, n--;
          this._tail = t, this._size = n, t && (t.next = void 0), this._state++;
        }
        addItemFirst(e) {
          if (this._head || this._tail) {
            if (!this._head) throw new Error("Invalid list");
            e.next = this._head, this._head.previous = e;
          } else this._tail = e;
          this._head = e, this._state++;
        }
        addItemLast(e) {
          if (this._head || this._tail) {
            if (!this._tail) throw new Error("Invalid list");
            e.previous = this._tail, this._tail.next = e;
          } else this._head = e;
          this._tail = e, this._state++;
        }
        removeItem(e) {
          if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
            if (!e.next) throw new Error("Invalid list");
            e.next.previous = void 0, this._head = e.next;
          } else if (e === this._tail) {
            if (!e.previous) throw new Error("Invalid list");
            e.previous.next = void 0, this._tail = e.previous;
          } else {
            const t = e.next,
              n = e.previous;
            if (!t || !n) throw new Error("Invalid list");
            t.previous = n, n.next = t;
          }
          e.next = void 0, e.previous = void 0, this._state++;
        }
        touch(e, t) {
          if (!this._head || !this._tail) throw new Error("Invalid list");
          if (1 === t || 2 === t) if (1 === t) {
            if (e === this._head) return;
            const t = e.next,
              n = e.previous;
            e === this._tail ? (n.next = void 0, this._tail = n) : (t.previous = n, n.next = t), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
          } else if (2 === t) {
            if (e === this._tail) return;
            const t = e.next,
              n = e.previous;
            e === this._head ? (t.previous = void 0, this._head = t) : (t.previous = n, n.next = t), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
          }
        }
        toJSON() {
          const e = [];
          return this.forEach((t, n) => {
            e.push([n, t]);
          }), e;
        }
        fromJSON(e) {
          this.clear();
          for (const [t, n] of e) this.set(t, n);
        }
      }
      class l extends u {
        constructor(e, t = 1) {
          super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
        }
        get limit() {
          return this._limit;
        }
        set limit(e) {
          this._limit = e, this.checkTrim();
        }
        get ratio() {
          return this._ratio;
        }
        set ratio(e) {
          this._ratio = Math.min(Math.max(0, e), 1), this.checkTrim();
        }
        get(e, t = 2) {
          return super.get(e, t);
        }
        peek(e) {
          return super.get(e, 0);
        }
        set(e, t) {
          return super.set(e, t, 2), this;
        }
        checkTrim() {
          this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
        }
      }
      t.SetMap = class {
        constructor() {
          this.map = new Map();
        }
        add(e, t) {
          let n = this.map.get(e);
          n || (n = new Set(), this.map.set(e, n)), n.add(t);
        }
        delete(e, t) {
          const n = this.map.get(e);
          n && (n.delete(t), 0 === n.size && this.map.delete(e));
        }
        forEach(e, t) {
          const n = this.map.get(e);
          n && n.forEach(t);
        }
        get(e) {
          const t = this.map.get(e);
          return t || new Set();
        }
      };
    },
    341(e, t) {
      t.StopWatch = void 0;
      const n = globalThis.performance && "function" == typeof globalThis.performance.now;
      class i {
        static create(e) {
          return new i(e);
        }
        constructor(e) {
          this._now = n && !1 === e ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
        }
        stop() {
          this._stopTime = this._now();
        }
        reset() {
          this._startTime = this._now(), this._stopTime = -1;
        }
        elapsed() {
          return -1 !== this._stopTime ? this._stopTime - this._startTime : this._now() - this._startTime;
        }
      }
      t.StopWatch = i;
    },
    656(e, t, n) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.isReadable = function (e) {
        const t = e;
        if (!t) return !1;
        return "function" == typeof t.read;
      }, t.isReadableStream = s, t.isReadableBufferedStream = function (e) {
        const t = e;
        if (!t) return !1;
        return s(t.stream) && Array.isArray(t.buffer) && "boolean" == typeof t.ended;
      }, t.newWriteableStream = o, t.consumeReadable = function (e, t) {
        const n = [];
        let i;
        for (; null !== (i = e.read());) n.push(i);
        return t(n);
      }, t.peekReadable = function (e, t, n) {
        const i = [];
        let r;
        for (; null !== (r = e.read()) && i.length < n;) i.push(r);
        if (null === r && i.length > 0) return t(i);
        return {
          read: () => {
            if (i.length > 0) return i.shift();
            if (void 0 !== r) {
              const e = r;
              return r = void 0, e;
            }
            return e.read();
          }
        };
      }, t.consumeStream = function (e, t) {
        return new Promise((n, i) => {
          const r = [];
          u(e, {
            onData: e => {
              t && r.push(e);
            },
            onError: e => {
              t ? i(e) : n(void 0);
            },
            onEnd: () => {
              n(t ? t(r) : void 0);
            }
          });
        });
      }, t.listenStream = u, t.peekStream = function (e, t) {
        return new Promise((n, i) => {
          const s = new r.DisposableStore(),
            o = [],
            a = i => {
              if (o.push(i), o.length > t) return s.dispose(), e.pause(), n({
                stream: e,
                buffer: o,
                ended: !1
              });
            },
            u = e => (s.dispose(), i(e)),
            l = () => (s.dispose(), n({
              stream: e,
              buffer: o,
              ended: !0
            }));
          s.add((0, r.toDisposable)(() => e.removeListener("error", u))), e.on("error", u), s.add((0, r.toDisposable)(() => e.removeListener("end", l))), e.on("end", l), s.add((0, r.toDisposable)(() => e.removeListener("data", a))), e.on("data", a);
        });
      }, t.toStream = function (e, t) {
        const n = o(t);
        return n.end(e), n;
      }, t.emptyStream = function () {
        const e = o(() => {
          throw new Error("not supported");
        });
        return e.end(), e;
      }, t.toReadable = function (e) {
        let t = !1;
        return {
          read: () => t ? null : (t = !0, e)
        };
      }, t.transform = function (e, t, n) {
        const i = o(n);
        return u(e, {
          onData: e => i.write(t.data(e)),
          onError: e => i.error(t.error ? t.error(e) : e),
          onEnd: () => i.end()
        }), i;
      }, t.prefixedReadable = function (e, t, n) {
        let i = !1;
        return {
          read: () => {
            const r = t.read();
            return i ? r : (i = !0, null !== r ? n([e, r]) : e);
          }
        };
      }, t.prefixedStream = function (e, t, n) {
        let i = !1;
        const r = o(n);
        return u(t, {
          onData: t => i ? r.write(t) : (i = !0, r.write(n([e, t]))),
          onError: e => r.error(e),
          onEnd: () => {
            i || (i = !0, r.write(e)), r.end();
          }
        }), r;
      };
      const i = n(59),
        r = n(250);
      function s(e) {
        const t = e;
        return !!t && [t.on, t.pause, t.resume, t.destroy].every(e => "function" == typeof e);
      }
      function o(e, t) {
        return new a(e, t);
      }
      class a {
        constructor(e, t) {
          this.reducer = e, this.options = t, this.state = {
            flowing: !1,
            ended: !1,
            destroyed: !1
          }, this.buffer = {
            data: [],
            error: []
          }, this.listeners = {
            data: [],
            error: [],
            end: []
          }, this.pendingWritePromises = [];
        }
        pause() {
          this.state.destroyed || (this.state.flowing = !1);
        }
        resume() {
          this.state.destroyed || this.state.flowing || (this.state.flowing = !0, this.flowData(), this.flowErrors(), this.flowEnd());
        }
        write(e) {
          if (!this.state.destroyed) if (this.state.flowing) this.emitData(e);else if (this.buffer.data.push(e), "number" == typeof this.options?.highWaterMark && this.buffer.data.length > this.options.highWaterMark) return new Promise(e => this.pendingWritePromises.push(e));
        }
        error(e) {
          this.state.destroyed || (this.state.flowing ? this.emitError(e) : this.buffer.error.push(e));
        }
        end(e) {
          this.state.destroyed || (void 0 !== e && this.write(e), this.state.flowing ? (this.emitEnd(), this.destroy()) : this.state.ended = !0);
        }
        emitData(e) {
          this.listeners.data.slice(0).forEach(t => t(e));
        }
        emitError(e) {
          0 === this.listeners.error.length ? (0, i.onUnexpectedError)(e) : this.listeners.error.slice(0).forEach(t => t(e));
        }
        emitEnd() {
          this.listeners.end.slice(0).forEach(e => e());
        }
        on(e, t) {
          if (!this.state.destroyed) switch (e) {
            case "data":
              this.listeners.data.push(t), this.resume();
              break;
            case "end":
              this.listeners.end.push(t), this.state.flowing && this.flowEnd() && this.destroy();
              break;
            case "error":
              this.listeners.error.push(t), this.state.flowing && this.flowErrors();
          }
        }
        removeListener(e, t) {
          if (this.state.destroyed) return;
          let n;
          switch (e) {
            case "data":
              n = this.listeners.data;
              break;
            case "end":
              n = this.listeners.end;
              break;
            case "error":
              n = this.listeners.error;
          }
          if (n) {
            const e = n.indexOf(t);
            e >= 0 && n.splice(e, 1);
          }
        }
        flowData() {
          if (0 === this.buffer.data.length) return;
          if ("function" == typeof this.reducer) {
            const e = 1 === this.buffer.data.length ? this.buffer.data[0] : this.reducer(this.buffer.data);
            this.emitData(e);
          } else for (const e of this.buffer.data) this.emitData(e);
          this.buffer.data.length = 0;
          const e = [...this.pendingWritePromises];
          this.pendingWritePromises.length = 0, e.forEach(e => e());
        }
        flowErrors() {
          if (this.listeners.error.length > 0) {
            for (const e of this.buffer.error) this.emitError(e);
            this.buffer.error.length = 0;
          }
        }
        flowEnd() {
          return !!this.state.ended && (this.emitEnd(), this.listeners.end.length > 0);
        }
        destroy() {
          this.state.destroyed || (this.state.destroyed = !0, this.state.ended = !0, this.buffer.data.length = 0, this.buffer.error.length = 0, this.listeners.data.length = 0, this.listeners.error.length = 0, this.listeners.end.length = 0, this.pendingWritePromises.length = 0);
        }
      }
      function u(e, t, n) {
        e.on("error", e => {
          n?.isCancellationRequested || t.onError(e);
        }), e.on("end", () => {
          n?.isCancellationRequested || t.onEnd();
        }), e.on("data", e => {
          n?.isCancellationRequested || t.onData(e);
        });
      }
    },
    106(e, t) {
      Object.defineProperty(t, "__esModule", {
        value: !0
      }), t.processCarriageReturns = function (e) {
        if (!e) return e;
        if (!(e = e.replace(/\r\n/g, "\n")).includes("\r")) return e;
        const t = e.split("\n"),
          n = [];
        for (const e of t) {
          if (!e.includes("\r")) {
            n.push(e);
            continue;
          }
          let t = "",
            i = 0;
          for (let n = 0; n < e.length; n++) {
            const r = e[n];
            "\r" === r ? i = 0 : (i < t.length ? t = t.substring(0, i) + r + t.substring(i + 1) : t += r, i++);
          }
          n.push(t);
        }
        return n.join("\n");
      }, t.normalizeEOL = function (e, t) {
        if (!e) return e;
        return e.replace(/\r\n|\n|\r/g, t);
      }, t.maskEmail = function (e) {
        if (!e) return e;
        const t = e.indexOf("@");
        if (-1 === t) return e;
        const n = e.substring(0, t),
          i = e.substring(t + 1);
        if (0 === n.length || 0 === i.length) return e;
        const r = n.charAt(0) + "***",
          s = i.indexOf(".");
        if (-1 === s) return `${r}@${i.charAt(0)}***`;
        const o = i.substring(0, s),
          a = i.substring(s),
          u = o.charAt(0) + "***" + a;
        return `${r}@${u}`;
      };
    }