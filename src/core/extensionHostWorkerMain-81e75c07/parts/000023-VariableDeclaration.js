var strictEqualComparator = (e, a) => e === a,
  diffableProps = {
    range: (e, a) => e === a ? !0 : !e || !a ? !1 : e.equalsRange(a),
    busy: strictEqualComparator,
    label: strictEqualComparator,
    description: strictEqualComparator,
    error: strictEqualComparator,
    sortText: strictEqualComparator,
    tags: (e, a) => !(e.length !== a.length || e.some(n => !a.includes(n)))
  },
  diffableEntries = Object.entries(diffableProps),
  diffTestItems = (e, a) => {
    let n;
    for (const [t, s] of diffableEntries) s(e[t], a[t]) || (n ? n[t] = a[t] : n = {
      [t]: a[t]
    });
    return n;
  },
  TestItemCollection = class extends Disposable {
    constructor(e) {
      super(), this.options = e, this.debounceSendDiff = this._register(new RunOnceScheduler(() => this.flushDiff(), 200)), this.diffOpEmitter = this._register(new Emitter()), this.tree = new Map(), this.tags = new Map(), this.diff = [], this.onDidGenerateDiff = this.diffOpEmitter.event, this.root.canResolveChildren = !0, this.upsertItem(this.root, void 0);
    }
    get root() {
      return this.options.root;
    }
    set resolveHandler(e) {
      this._resolveHandler = e;
      for (const a of this.tree.values()) this.updateExpandability(a);
    }
    get resolveHandler() {
      return this._resolveHandler;
    }
    collectDiff() {
      const e = this.diff;
      return this.diff = [], e;
    }
    pushDiff(e) {
      switch (e.op) {
        case 2:
          {
            for (const a of this.diff) if (a.op === 2 && a.uri === e.uri) {
              a.docv = e.docv;
              return;
            }
            break;
          }
        case 1:
          {
            const a = this.diff[this.diff.length - 1];
            if (a) {
              if (a.op === 1 && a.item.extId === e.item.extId) {
                applyTestItemUpdate(a.item, e.item);
                return;
              }
              if (a.op === 0 && a.item.item.extId === e.item.extId) {
                applyTestItemUpdate(a.item, e.item);
                return;
              }
            }
            break;
          }
      }
      this.diff.push(e), this.debounceSendDiff.isScheduled() || this.debounceSendDiff.schedule();
    }
    expand(e, a) {
      const n = this.tree.get(e);
      if (n) {
        if ((n.expandLevels === void 0 || a > n.expandLevels) && (n.expandLevels = a), n.expand === 1) {
          const t = this.resolveChildren(n);
          return t.isOpen() ? this.expandChildren(n, a - 1) : t.wait().then(() => this.expandChildren(n, a - 1));
        } else if (n.expand === 3) return n.resolveBarrier?.isOpen() === !1 ? n.resolveBarrier.wait().then(() => this.expandChildren(n, a - 1)) : this.expandChildren(n, a - 1);
      }
    }
    dispose() {
      for (const e of this.tree.values()) this.options.getApiFor(e.actual).listener = void 0;
      this.tree.clear(), this.diff = [], super.dispose();
    }
    onTestItemEvent(e, a) {
      switch (a.op) {
        case 3:
          this.removeItem(TestId.joinToString(e.fullId, a.id));
          break;
        case 0:
          this.upsertItem(a.item, e);
          break;
        case 5:
          for (const n of a.ops) this.onTestItemEvent(e, n);
          break;
        case 1:
          this.diffTagRefs(a.new, a.old, e.fullId.toString());
          break;
        case 2:
          this.updateExpandability(e);
          break;
        case 4:
          this.pushDiff({
            op: 1,
            item: {
              extId: e.fullId.toString(),
              item: a.update
            }
          });
          break;
        case 6:
          this.documentSynced(e.actual.uri);
          break;
        default:
          assertNever(a);
      }
    }
    documentSynced(e) {
      e && this.pushDiff({
        op: 2,
        uri: e,
        docv: this.options.getDocumentVersion(e)
      });
    }
    upsertItem(e, a) {
      const n = TestId.fromExtHostTestItem(e, this.root.id, a?.actual),
        t = this.options.getApiFor(e);
      t.parent && t.parent !== a?.actual && this.options.getChildren(t.parent).delete(e.id);
      let s = this.tree.get(n.toString());
      if (!s) {
        s = {
          fullId: n,
          actual: e,
          expandLevels: a?.expandLevels ? a.expandLevels - 1 : void 0,
          expand: 0
        }, e.tags.forEach(this.incrementTagRefs, this), this.tree.set(s.fullId.toString(), s), this.setItemParent(e, a), this.pushDiff({
          op: 0,
          item: {
            controllerId: this.options.controllerId,
            expand: s.expand,
            item: this.options.toITestItem(e)
          }
        }), this.connectItemAndChildren(e, s, a);
        return;
      }
      if (s.actual === e) {
        this.connectItem(e, s, a);
        return;
      }
      if (s.actual.uri?.toString() !== e.uri?.toString()) return this.removeItem(n.toString()), this.upsertItem(e, a);
      const r = this.options.getChildren(s.actual),
        o = s.actual,
        i = diffTestItems(this.options.toITestItem(o), this.options.toITestItem(e));
      this.options.getApiFor(o).listener = void 0, s.actual = e, s.resolveBarrier = void 0, s.expand = 0, i && (i.hasOwnProperty("tags") && (this.diffTagRefs(e.tags, o.tags, n.toString()), delete i.tags), this.onTestItemEvent(s, {
        op: 4,
        update: i
      })), this.connectItemAndChildren(e, s, a);
      for (const [m, d] of r) this.options.getChildren(e).get(d.id) || this.removeItem(TestId.joinToString(n, d.id));
      const l = s.expandLevels;
      l !== void 0 && queueMicrotask(() => {
        s.expand === 1 && (s.expandLevels = void 0, this.expand(n.toString(), l));
      }), this.documentSynced(s.actual.uri);
    }
    diffTagRefs(e, a, n) {
      const t = new Set(a.map(s => s.id));
      for (const s of e) t.delete(s.id) || this.incrementTagRefs(s);
      this.pushDiff({
        op: 1,
        item: {
          extId: n,
          item: {
            tags: e.map(s => namespaceTestTag(this.options.controllerId, s.id))
          }
        }
      }), t.forEach(this.decrementTagRefs, this);
    }
    incrementTagRefs(e) {
      const a = this.tags.get(e.id);
      a ? a.refCount++ : (this.tags.set(e.id, {
        refCount: 1
      }), this.pushDiff({
        op: 6,
        tag: {
          id: namespaceTestTag(this.options.controllerId, e.id)
        }
      }));
    }
    decrementTagRefs(e) {
      const a = this.tags.get(e);
      a && ! --a.refCount && (this.tags.delete(e), this.pushDiff({
        op: 7,
        id: namespaceTestTag(this.options.controllerId, e)
      }));
    }
    setItemParent(e, a) {
      this.options.getApiFor(e).parent = a && a.actual !== this.root ? a.actual : void 0;
    }
    connectItem(e, a, n) {
      this.setItemParent(e, n);
      const t = this.options.getApiFor(e);
      t.parent = n?.actual, t.listener = s => this.onTestItemEvent(a, s), this.updateExpandability(a);
    }
    connectItemAndChildren(e, a, n) {
      this.connectItem(e, a, n);
      for (const [t, s] of this.options.getChildren(e)) this.upsertItem(s, a);
    }
    updateExpandability(e) {
      let a;
      this._resolveHandler ? e.resolveBarrier ? a = e.resolveBarrier.isOpen() ? 3 : 2 : a = e.actual.canResolveChildren ? 1 : 0 : a = 0, a !== e.expand && (e.expand = a, this.pushDiff({
        op: 1,
        item: {
          extId: e.fullId.toString(),
          expand: a
        }
      }), a === 1 && e.expandLevels !== void 0 && this.resolveChildren(e));
    }
    expandChildren(e, a) {
      if (a < 0) return;
      const n = [];
      for (const [t, s] of this.options.getChildren(e.actual)) {
        const r = this.expand(TestId.joinToString(e.fullId, s.id), a);
        isThenable(r) && n.push(r);
      }
      if (n.length) return Promise.all(n).then(() => {});
    }
    resolveChildren(e) {
      if (e.resolveBarrier) return e.resolveBarrier;
      if (!this._resolveHandler) {
        const s = new Barrier();
        return s.open(), s;
      }
      e.expand = 2, this.pushExpandStateUpdate(e);
      const a = e.resolveBarrier = new Barrier(),
        n = s => {
          console.error(`Unhandled error in resolveHandler of test controller "${this.options.controllerId}"`, s);
        };
      let t;
      try {
        t = this._resolveHandler(e.actual === this.root ? void 0 : e.actual);
      } catch (s) {
        n(s);
      }
      return isThenable(t) ? t.catch(n).then(() => {
        a.open(), this.updateExpandability(e);
      }) : (a.open(), this.updateExpandability(e)), e.resolveBarrier;
    }
    pushExpandStateUpdate(e) {
      this.pushDiff({
        op: 1,
        item: {
          extId: e.fullId.toString(),
          expand: e.expand
        }
      });
    }
    removeItem(e) {
      const a = this.tree.get(e);
      if (!a) throw new Error("attempting to remove non-existent child");
      this.pushDiff({
        op: 3,
        itemId: e
      });
      const n = [a];
      for (; n.length;) {
        const t = n.pop();
        if (t) {
          this.options.getApiFor(t.actual).listener = void 0;
          for (const s of t.actual.tags) this.decrementTagRefs(s.id);
          this.tree.delete(t.fullId.toString());
          for (const [s, r] of this.options.getChildren(t.actual)) n.push(this.tree.get(TestId.joinToString(t.fullId, r.id)));
        }
      }
    }
    flushDiff() {
      const e = this.collectDiff();
      e.length && this.diffOpEmitter.fire(e);
    }
  },
  DuplicateTestItemError = class extends Error {
    constructor(e) {
      super(`Attempted to insert a duplicate test item ID ${e}`);
    }
  },
  InvalidTestItemError = class extends Error {
    constructor(e) {
      super(`TestItem with ID "${e}" is invalid. Make sure to create it from the createTestItem method.`);
    }
  },
  MixedTestItemController = class extends Error {
    constructor(e, a, n) {
      super(`TestItem with ID "${e}" is from controller "${a}" and cannot be added as a child of an item from controller "${n}".`);
    }
  },
  createTestItemChildren = (e, a, n) => {
    let t = new Map();
    return {
      get size() {
        return t.size;
      },
      forEach(s, r) {
        for (const o of t.values()) s.call(r, o, this);
      },
      [Symbol.iterator]() {
        return t.entries();
      },
      replace(s) {
        const r = new Map(),
          o = new Set(t.keys()),
          i = {
            op: 5,
            ops: []
          };
        for (const l of s) {
          if (!(l instanceof n)) throw new InvalidTestItemError(l.id);
          const m = a(l).controllerId;
          if (m !== e.controllerId) throw new MixedTestItemController(l.id, m, e.controllerId);
          if (r.has(l.id)) throw new DuplicateTestItemError(l.id);
          r.set(l.id, l), o.delete(l.id), i.ops.push({
            op: 0,
            item: l
          });
        }
        for (const l of o.keys()) i.ops.push({
          op: 3,
          id: l
        });
        e.listener?.(i), t = r;
      },
      add(s) {
        if (!(s instanceof n)) throw new InvalidTestItemError(s.id);
        t.set(s.id, s), e.listener?.({
          op: 0,
          item: s
        });
      },
      delete(s) {
        t.delete(s) && e.listener?.({
          op: 3,
          id: s
        });
      },
      get(s) {
        return t.get(s);
      },
      toJSON() {
        return Array.from(t.values());
      }
    };
  },
  eventPrivateApis = new WeakMap(),
  createPrivateApiFor = (e, a) => {
    const n = {
      controllerId: a
    };
    return eventPrivateApis.set(e, n), n;
  },
  getPrivateApiFor = e => {
    const a = eventPrivateApis.get(e);
    if (!a) throw new InvalidTestItemError(e?.id || "<unknown>");
    return a;
  },
  IRemoteAuthorityResolverService = createDecorator("remoteAuthorityResolverService"),
  ManagedRemoteConnection = class {
    constructor(e) {
      this.id = e, this.type = 1;
    }
    toString() {
      return `Managed(${this.id})`;
    }
  },
  WebSocketRemoteConnection = class {
    constructor(e, a) {
      this.host = e, this.port = a, this.type = 0;
    }
    toString() {
      return `WebSocket(${this.host}:${this.port})`;
    }
  },
  RemoteAuthorityResolverErrorCode = (e => (e.Unknown = "Unknown", e.NotAvailable = "NotAvailable", e.TemporarilyNotAvailable = "TemporarilyNotAvailable", e.NoResolverFound = "NoResolverFound", e.InvalidAuthority = "InvalidAuthority", e))(RemoteAuthorityResolverErrorCode || {}),
  RemoteAuthorityResolverError = class xe extends ErrorNoTelemetry {
    static isNotAvailable(a) {
      return a instanceof xe && a._code === "NotAvailable";
    }
    static isTemporarilyNotAvailable(a) {
      return a instanceof xe && a._code === "TemporarilyNotAvailable";
    }
    static isNoResolverFound(a) {
      return a instanceof xe && a._code === "NoResolverFound";
    }
    static isInvalidAuthority(a) {
      return a instanceof xe && a._code === "InvalidAuthority";
    }
    static isHandled(a) {
      return a instanceof xe && a.isHandled;
    }
    constructor(a, n = "Unknown", t) {
      super(a), this._message = a, this._code = n, this._detail = t, this.isHandled = n === "NotAvailable" && t === !0, Object.setPrototypeOf(this, xe.prototype);
    }
  };
function getRemoteAuthorityPrefix(e) {
  const a = e.indexOf("+");
  return a === -1 ? e : e.substring(0, a);
}
var __typeError = e => {
    throw TypeError(e);
  },
  __accessCheck = (e, a, n) => a.has(e) || __typeError("Cannot " + n),
  __privateGet = (e, a, n) => (__accessCheck(e, a, "read from private field"), n ? n.call(e) : a.get(e)),
  __privateAdd = (e, a, n) => a.has(e) ? __typeError("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(e) : a.set(e, n),
  __privateSet = (e, a, n, t) => (__accessCheck(e, a, "write to private field"), t ? t.call(e, n) : a.set(e, n), n),
  __privateMethod = (e, a, n) => (__accessCheck(e, a, "access private method"), n),
  _callOnDispose,
  _delegate,
  _items,
  _DataTransfer_instances,
  normalizeMime_fn;
function es5ClassCompat(e) {
  return Object.assign(e, {
    apply: function (...n) {
      if (n.length === 0) return Reflect.construct(e, []);
      {
        const t = n.length === 1 ? [] : n[1];
        return Reflect.construct(e, t, n[0].constructor);
      }
    },
    call: function (...n) {
      if (n.length === 0) return Reflect.construct(e, []);
      {
        const [t, ...s] = n;
        return Reflect.construct(e, s, t.constructor);
      }
    }
  });
}
var TerminalOutputAnchor = (e => (e[e.Top = 0] = "Top", e[e.Bottom = 1] = "Bottom", e))(TerminalOutputAnchor || {}),
  Disposable2 = class {
    constructor(e) {
      __privateAdd(this, _callOnDispose), __privateSet(this, _callOnDispose, e);
    }
    static from(...e) {
      let a = e;
      return new Disposable2(function () {
        if (a) {
          for (const n of a) n && typeof n.dispose == "function" && n.dispose();
          a = void 0;
        }
      });
    }
    dispose() {
      typeof __privateGet(this, _callOnDispose) == "function" && (__privateGet(this, _callOnDispose).call(this), __privateSet(this, _callOnDispose, void 0));
    }
  };
_callOnDispose = new WeakMap(), Disposable2 = __decorate([es5ClassCompat], Disposable2);
var Position2 = class {
  static Min(...e) {
    if (e.length === 0) throw new TypeError();
    let a = e[0];
    for (let n = 1; n < e.length; n++) {
      const t = e[n];
      t.isBefore(a) && (a = t);
    }
    return a;
  }
  static Max(...e) {
    if (e.length === 0) throw new TypeError();
    let a = e[0];
    for (let n = 1; n < e.length; n++) {
      const t = e[n];
      t.isAfter(a) && (a = t);
    }
    return a;
  }
  static isPosition(e) {
    if (!e) return !1;
    if (e instanceof Position2) return !0;
    const {
      line: a,
      character: n
    } = e;
    return typeof a == "number" && typeof n == "number";
  }
  static of(e) {
    if (e instanceof Position2) return e;
    if (this.isPosition(e)) return new Position2(e.line, e.character);
    throw new Error("Invalid argument, is NOT a position-like object");
  }
  get line() {
    return this._line;
  }
  get character() {
    return this._character;
  }
  constructor(e, a) {
    if (e < 0) throw illegalArgument("line must be non-negative");
    if (a < 0) throw illegalArgument("character must be non-negative");
    this._line = e, this._character = a;
  }
  isBefore(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character < e._character;
  }
  isBeforeOrEqual(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character <= e._character;
  }
  isAfter(e) {
    return !this.isBeforeOrEqual(e);
  }
  isAfterOrEqual(e) {
    return !this.isBefore(e);
  }
  isEqual(e) {
    return this._line === e._line && this._character === e._character;
  }
  compareTo(e) {
    return this._line < e._line ? -1 : this._line > e.line ? 1 : this._character < e._character ? -1 : this._character > e._character ? 1 : 0;
  }
  translate(e, a = 0) {
    if (e === null || a === null) throw illegalArgument();
    let n;
    return typeof e > "u" ? n = 0 : typeof e == "number" ? n = e : (n = typeof e.lineDelta == "number" ? e.lineDelta : 0, a = typeof e.characterDelta == "number" ? e.characterDelta : 0), n === 0 && a === 0 ? this : new Position2(this.line + n, this.character + a);
  }
  with(e, a = this.character) {
    if (e === null || a === null) throw illegalArgument();
    let n;
    return typeof e > "u" ? n = this.line : typeof e == "number" ? n = e : (n = typeof e.line == "number" ? e.line : this.line, a = typeof e.character == "number" ? e.character : this.character), n === this.line && a === this.character ? this : new Position2(n, a);
  }
  toJSON() {
    return {
      line: this.line,
      character: this.character
    };
  }
  [Symbol.for("debug.description")]() {
    return `(${this.line}:${this.character})`;
  }
};
Position2 = __decorate([es5ClassCompat], Position2);
var Range2 = class {
  static isRange(e) {
    return e instanceof Range2 ? !0 : e ? Position2.isPosition(e.start) && Position2.isPosition(e.end) : !1;
  }
  static of(e) {
    if (e instanceof Range2) return e;
    if (this.isRange(e)) return new Range2(e.start, e.end);
    throw new Error("Invalid argument, is NOT a range-like object");
  }
  get start() {
    return this._start;
  }
  get end() {
    return this._end;
  }
  constructor(e, a, n, t) {
    let s, r;
    if (typeof e == "number" && typeof a == "number" && typeof n == "number" && typeof t == "number" ? (s = new Position2(e, a), r = new Position2(n, t)) : Position2.isPosition(e) && Position2.isPosition(a) && (s = Position2.of(e), r = Position2.of(a)), !s || !r) throw new Error("Invalid arguments");
    s.isBefore(r) ? (this._start = s, this._end = r) : (this._start = r, this._end = s);
  }
  contains(e) {
    return Range2.isRange(e) ? this.contains(e.start) && this.contains(e.end) : Position2.isPosition(e) ? !(Position2.of(e).isBefore(this._start) || this._end.isBefore(e)) : !1;
  }
  isEqual(e) {
    return this._start.isEqual(e._start) && this._end.isEqual(e._end);
  }
  intersection(e) {
    const a = Position2.Max(e.start, this._start),
      n = Position2.Min(e.end, this._end);
    if (!a.isAfter(n)) return new Range2(a, n);
  }
  union(e) {
    if (this.contains(e)) return this;
    if (e.contains(this)) return e;
    const a = Position2.Min(e.start, this._start),
      n = Position2.Max(e.end, this.end);
    return new Range2(a, n);
  }
  get isEmpty() {
    return this._start.isEqual(this._end);
  }
  get isSingleLine() {
    return this._start.line === this._end.line;
  }
  with(e, a = this.end) {
    if (e === null || a === null) throw illegalArgument();
    let n;
    return e ? Position2.isPosition(e) ? n = e : (n = e.start || this.start, a = e.end || this.end) : n = this.start, n.isEqual(this._start) && a.isEqual(this.end) ? this : new Range2(n, a);
  }
  toJSON() {
    return [this.start, this.end];
  }
  [Symbol.for("debug.description")]() {
    return getDebugDescriptionOfRange(this);
  }
};
Range2 = __decorate([es5ClassCompat], Range2);
var Selection = class extends Range2 {
  static isSelection(e) {
    return e instanceof Selection ? !0 : e ? Range2.isRange(e) && Position2.isPosition(e.anchor) && Position2.isPosition(e.active) && typeof e.isReversed == "boolean" : !1;
  }
  get anchor() {
    return this._anchor;
  }
  get active() {
    return this._active;
  }
  constructor(e, a, n, t) {
    let s, r;
    if (typeof e == "number" && typeof a == "number" && typeof n == "number" && typeof t == "number" ? (s = new Position2(e, a), r = new Position2(n, t)) : Position2.isPosition(e) && Position2.isPosition(a) && (s = Position2.of(e), r = Position2.of(a)), !s || !r) throw new Error("Invalid arguments");
    super(s, r), this._anchor = s, this._active = r;
  }
  get isReversed() {
    return this._anchor === this._end;
  }
  toJSON() {
    return {
      start: this.start,
      end: this.end,
      active: this.active,
      anchor: this.anchor
    };
  }
  [Symbol.for("debug.description")]() {
    return getDebugDescriptionOfSelection(this);
  }
};
Selection = __decorate([es5ClassCompat], Selection);
function getDebugDescriptionOfRange(e) {
  return e.isEmpty ? `[${e.start.line}:${e.start.character})` : `[${e.start.line}:${e.start.character} -> ${e.end.line}:${e.end.character})`;
}
function getDebugDescriptionOfSelection(e) {
  let a = getDebugDescriptionOfRange(e);
  return e.isEmpty || (e.active.isEqual(e.start) ? a = `|${a}` : a = `${a}|`), a;
}
var validateConnectionToken = e => {
    if (typeof e != "string" || e.length === 0 || !/^[0-9A-Za-z_\-]+$/.test(e)) throw illegalArgument("connectionToken");
  },
  ResolvedAuthority = class {
    static isResolvedAuthority(e) {
      return e && typeof e == "object" && typeof e.host == "string" && typeof e.port == "number" && (e.connectionToken === void 0 || typeof e.connectionToken == "string");
    }
    constructor(e, a, n) {
      if (typeof e != "string" || e.length === 0) throw illegalArgument("host");
      if (typeof a != "number" || a === 0 || Math.round(a) !== a) throw illegalArgument("port");
      typeof n < "u" && validateConnectionToken(n), this.host = e, this.port = Math.round(a), this.connectionToken = n;
    }
  },
  ManagedResolvedAuthority = class {
    constructor(e, a, n) {
      this.makeConnection = e, this.connectionToken = a, this.tunnelFactory = n, typeof a < "u" && validateConnectionToken(a);
    }
    static isManagedResolvedAuthority(e) {
      return e && typeof e == "object" && typeof e.makeConnection == "function" && (e.tunnelFactory === void 0 || typeof e.tunnelFactory == "function") && (e.connectionToken === void 0 || typeof e.connectionToken == "string");
    }
  },
  RemoteAuthorityResolverError2 = class Dn extends Error {
    static NotAvailable(a, n) {
      return new Dn(a, RemoteAuthorityResolverErrorCode.NotAvailable, n);
    }
    static TemporarilyNotAvailable(a) {
      return new Dn(a, RemoteAuthorityResolverErrorCode.TemporarilyNotAvailable);
    }
    constructor(a, n = RemoteAuthorityResolverErrorCode.Unknown, t) {
      super(a), this._message = a, this._code = n, this._detail = t, Object.setPrototypeOf(this, Dn.prototype);
    }
  },
  EndOfLine = (e => (e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF", e))(EndOfLine || {}),
  EnvironmentVariableMutatorType = (e => (e[e.Replace = 1] = "Replace", e[e.Append = 2] = "Append", e[e.Prepend = 3] = "Prepend", e))(EnvironmentVariableMutatorType || {}),
  TextEdit = class {
    static isTextEdit(e) {
      return e instanceof TextEdit ? !0 : e ? Range2.isRange(e) && typeof e.newText == "string" : !1;
    }
    static replace(e, a) {
      return new TextEdit(e, a);
    }
    static insert(e, a) {
      return TextEdit.replace(new Range2(e, e), a);
    }
    static delete(e) {
      return TextEdit.replace(e, "");
    }
    static setEndOfLine(e) {
      const a = new TextEdit(new Range2(new Position2(0, 0), new Position2(0, 0)), "");
      return a.newEol = e, a;
    }
    get range() {
      return this._range;
    }
    set range(e) {
      if (e && !Range2.isRange(e)) throw illegalArgument("range");
      this._range = e;
    }
    get newText() {
      return this._newText || "";
    }
    set newText(e) {
      if (e && typeof e != "string") throw illegalArgument("newText");
      this._newText = e;
    }
    get newEol() {
      return this._newEol;
    }
    set newEol(e) {
      if (e && typeof e != "number") throw illegalArgument("newEol");
      this._newEol = e;
    }
    constructor(e, a) {
      this._range = e, this._newText = a;
    }
    toJSON() {
      return {
        range: this.range,
        newText: this.newText,
        newEol: this._newEol
      };
    }
  };
TextEdit = __decorate([es5ClassCompat], TextEdit);
var NotebookEdit = class {
  static isNotebookCellEdit(e) {
    return e instanceof NotebookEdit ? !0 : e ? NotebookRange.isNotebookRange(e) && Array.isArray(e.newCells) : !1;
  }
  static replaceCells(e, a) {
    return new NotebookEdit(e, a);
  }
  static insertCells(e, a) {
    return new NotebookEdit(new NotebookRange(e, e), a);
  }
  static deleteCells(e) {
    return new NotebookEdit(e, []);
  }
  static updateCellMetadata(e, a) {
    const n = new NotebookEdit(new NotebookRange(e, e), []);
    return n.newCellMetadata = a, n;
  }
  static updateNotebookMetadata(e) {
    const a = new NotebookEdit(new NotebookRange(0, 0), []);
    return a.newNotebookMetadata = e, a;
  }
  constructor(e, a) {
    this.range = e, this.newCells = a;
  }
};
NotebookEdit = __decorate([es5ClassCompat], NotebookEdit);
var SnippetTextEdit = class Un {
    static isSnippetTextEdit(a) {
      return a instanceof Un ? !0 : a ? Range2.isRange(a.range) && SnippetString.isSnippetString(a.snippet) : !1;
    }
    static replace(a, n) {
      return new Un(a, n);
    }
    static insert(a, n) {
      return Un.replace(new Range2(a, a), n);
    }
    constructor(a, n) {
      this.range = a, this.snippet = n;
    }
  },
  FileEditType = (e => (e[e.File = 1] = "File", e[e.Text = 2] = "Text", e[e.Cell = 3] = "Cell", e[e.CellReplace = 5] = "CellReplace", e[e.Snippet = 6] = "Snippet", e))(FileEditType || {}),
  WorkspaceEdit = class {
    constructor() {
      this._edits = [];
    }
    _allEntries() {
      return this._edits;
    }
    renameFile(e, a, n, t) {
      this._edits.push({
        _type: 1,
        from: e,
        to: a,
        options: n,
        metadata: t
      });
    }
    createFile(e, a, n) {
      this._edits.push({
        _type: 1,
        from: void 0,
        to: e,
        options: a,
        metadata: n
      });
    }
    deleteFile(e, a, n) {
      this._edits.push({
        _type: 1,
        from: e,
        to: void 0,
        options: a,
        metadata: n
      });
    }
    replaceNotebookMetadata(e, a, n) {
      this._edits.push({
        _type: 3,
        metadata: n,
        uri: e,
        edit: {
          editType: 5,
          metadata: a
        }
      });
    }
    replaceNotebookCells(e, a, n, t) {
      const s = a.start,
        r = a.end;
      (s !== r || n.length > 0) && this._edits.push({
        _type: 5,
        uri: e,
        index: s,
        count: r - s,
        cells: n,
        metadata: t
      });
    }
    replaceNotebookCellMetadata(e, a, n, t) {
      this._edits.push({
        _type: 3,
        metadata: t,
        uri: e,
        edit: {
          editType: 3,
          index: a,
          metadata: n
        }
      });
    }
    replace(e, a, n, t) {
      this._edits.push({
        _type: 2,
        uri: e,
        edit: new TextEdit(a, n),
        metadata: t
      });
    }
    insert(e, a, n, t) {
      this.replace(e, new Range2(a, a), n, t);
    }
    delete(e, a, n) {
      this.replace(e, a, "", n);
    }
    has(e) {
      return this._edits.some(a => a._type === 2 && a.uri.toString() === e.toString());
    }
    set(e, a) {
      if (a) for (const n of a) {
        if (!n) continue;
        let t, s;
        Array.isArray(n) ? (t = n[0], s = n[1]) : t = n, NotebookEdit.isNotebookCellEdit(t) ? t.newCellMetadata ? this.replaceNotebookCellMetadata(e, t.range.start, t.newCellMetadata, s) : t.newNotebookMetadata ? this.replaceNotebookMetadata(e, t.newNotebookMetadata, s) : this.replaceNotebookCells(e, t.range, t.newCells, s) : SnippetTextEdit.isSnippetTextEdit(t) ? this._edits.push({
          _type: 6,
          uri: e,
          range: t.range,
          edit: t.snippet,
          metadata: s,
          keepWhitespace: t.keepWhitespace
        }) : this._edits.push({
          _type: 2,
          uri: e,
          edit: t,
          metadata: s
        });
      } else {
        for (let n = 0; n < this._edits.length; n++) {
          const t = this._edits[n];
          switch (t._type) {
            case 2:
            case 6:
            case 3:
            case 5:
              t.uri.toString() === e.toString() && (this._edits[n] = void 0);
              break;
          }
        }
        coalesceInPlace(this._edits);
      }
    }
    get(e) {
      const a = [];
      for (const n of this._edits) n._type === 2 && n.uri.toString() === e.toString() && a.push(n.edit);
      return a;
    }
    entries() {
      const e = new ResourceMap();
      for (const a of this._edits) if (a._type === 2) {
        let n = e.get(a.uri);
        n || (n = [a.uri, []], e.set(a.uri, n)), n[1].push(a.edit);
      }
      return [...e.values()];
    }
    get size() {
      return this.entries().length;
    }
    toJSON() {
      return this.entries();
    }
  };
WorkspaceEdit = __decorate([es5ClassCompat], WorkspaceEdit);
var SnippetString = class {
  constructor(e) {
    this._tabstop = 1, this.value = e || "";
  }
  static isSnippetString(e) {
    return e instanceof SnippetString ? !0 : e ? typeof e.value == "string" : !1;
  }
  static _escape(e) {
    return e.replace(/\$|}|\\/g, "\\$&");
  }
  appendText(e) {
    return this.value += SnippetString._escape(e), this;
  }
  appendTabstop(e = this._tabstop++) {
    return this.value += "$", this.value += e, this;
  }
  appendPlaceholder(e, a = this._tabstop++) {
    if (typeof e == "function") {
      const n = new SnippetString();
      n._tabstop = this._tabstop, e(n), this._tabstop = n._tabstop, e = n.value;
    } else e = SnippetString._escape(e);
    return this.value += "${", this.value += a, this.value += ":", this.value += e, this.value += "}", this;
  }
  appendChoice(e, a = this._tabstop++) {
    const n = e.map(t => t.replaceAll(/[|\\,]/g, "\\$&")).join(",");
    return this.value += "${", this.value += a, this.value += "|", this.value += n, this.value += "|}", this;
  }
  appendVariable(e, a) {
    if (typeof a == "function") {
      const n = new SnippetString();
      n._tabstop = this._tabstop, a(n), this._tabstop = n._tabstop, a = n.value;
    } else typeof a == "string" && (a = a.replace(/\$|}/g, "\\$&"));
    return this.value += "${", this.value += e, a && (this.value += ":", this.value += a), this.value += "}", this;
  }
};
SnippetString = __decorate([es5ClassCompat], SnippetString);
var DiagnosticTag = (e => (e[e.Unnecessary = 1] = "Unnecessary", e[e.Deprecated = 2] = "Deprecated", e))(DiagnosticTag || {}),
  DiagnosticSeverity = (e => (e[e.Hint = 3] = "Hint", e[e.Information = 2] = "Information", e[e.Warning = 1] = "Warning", e[e.Error = 0] = "Error", e))(DiagnosticSeverity || {}),
  Location = class {
    static isLocation(e) {
      return e instanceof Location ? !0 : e ? Range2.isRange(e.range) && URI.isUri(e.uri) : !1;
    }
    constructor(e, a) {
      if (this.uri = e, a) if (Range2.isRange(a)) this.range = Range2.of(a);else if (Position2.isPosition(a)) this.range = new Range2(a, a);else throw new Error("Illegal argument");
    }
    toJSON() {
      return {
        uri: this.uri,
        range: this.range
      };
    }
  };
Location = __decorate([es5ClassCompat], Location);
var DiagnosticRelatedInformation = class {
  static is(e) {
    return e ? typeof e.message == "string" && e.location && Range2.isRange(e.location.range) && URI.isUri(e.location.uri) : !1;
  }
  constructor(e, a) {
    this.location = e, this.message = a;
  }
  static isEqual(e, a) {
    return e === a ? !0 : !e || !a ? !1 : e.message === a.message && e.location.range.isEqual(a.location.range) && e.location.uri.toString() === a.location.uri.toString();
  }
};
DiagnosticRelatedInformation = __decorate([es5ClassCompat], DiagnosticRelatedInformation);
var Diagnostic = class {
  constructor(e, a, n = 0) {
    if (!Range2.isRange(e)) throw new TypeError("range must be set");
    if (!a) throw new TypeError("message must be set");
    this.range = e, this.message = a, this.severity = n;
  }
  toJSON() {
    return {
      severity: DiagnosticSeverity[this.severity],
      message: this.message,
      range: this.range,
      source: this.source,
      code: this.code
    };
  }
  static isEqual(e, a) {
    return e === a ? !0 : !e || !a ? !1 : e.message === a.message && e.severity === a.severity && e.code === a.code && e.severity === a.severity && e.source === a.source && e.range.isEqual(a.range) && equals(e.tags, a.tags) && equals(e.relatedInformation, a.relatedInformation, DiagnosticRelatedInformation.isEqual);
  }
};
Diagnostic = __decorate([es5ClassCompat], Diagnostic);
var Hover = class {
  constructor(e, a) {
    if (!e) throw new Error("Illegal argument, contents must be defined");
    Array.isArray(e) ? this.contents = e : this.contents = [e], this.range = a;
  }
};
Hover = __decorate([es5ClassCompat], Hover);
var VerboseHover = class extends Hover {
  constructor(e, a, n, t) {
    super(e, a), this.canIncreaseVerbosity = n, this.canDecreaseVerbosity = t;
  }
};
VerboseHover = __decorate([es5ClassCompat], VerboseHover);
var HoverVerbosityAction = (e => (e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease", e))(HoverVerbosityAction || {}),
  DocumentHighlightKind = (e => (e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write", e))(DocumentHighlightKind || {}),
  DocumentHighlight = class {
    constructor(e, a = 0) {
      this.range = e, this.kind = a;
    }
    toJSON() {
      return {
        range: this.range,
        kind: DocumentHighlightKind[this.kind]
      };
    }
  };
DocumentHighlight = __decorate([es5ClassCompat], DocumentHighlight);
var MultiDocumentHighlight = class {
  constructor(e, a) {
    this.uri = e, this.highlights = a;
  }
  toJSON() {
    return {
      uri: this.uri,
      highlights: this.highlights.map(e => e.toJSON())
    };
  }
};
MultiDocumentHighlight = __decorate([es5ClassCompat], MultiDocumentHighlight);
var SymbolKind2 = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))(SymbolKind2 || {}),
  SymbolTag2 = (e => (e[e.Deprecated = 1] = "Deprecated", e))(SymbolTag2 || {}),
  SymbolInformation = class {
    static validate(e) {
      if (!e.name) throw new Error("name must not be falsy");
    }
    constructor(e, a, n, t, s) {
      this.name = e, this.kind = a, this.containerName = s, typeof n == "string" && (this.containerName = n), t instanceof Location ? this.location = t : n instanceof Range2 && (this.location = new Location(t, n)), SymbolInformation.validate(this);
    }
    toJSON() {
      return {
        name: this.name,
        kind: SymbolKind2[this.kind],
        location: this.location,
        containerName: this.containerName
      };
    }
  };
SymbolInformation = __decorate([es5ClassCompat], SymbolInformation);
var DocumentSymbol = class {
  static validate(e) {
    if (!e.name) throw new Error("name must not be falsy");
    if (!e.range.contains(e.selectionRange)) throw new Error("selectionRange must be contained in fullRange");
    e.children?.forEach(DocumentSymbol.validate);
  }
  constructor(e, a, n, t, s) {
    this.name = e, this.detail = a, this.kind = n, this.range = t, this.selectionRange = s, this.children = [], DocumentSymbol.validate(this);
  }
};
DocumentSymbol = __decorate([es5ClassCompat], DocumentSymbol);