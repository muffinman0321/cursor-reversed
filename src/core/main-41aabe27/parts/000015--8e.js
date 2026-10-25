function $8e(e) {
  switch (e) {
    case "trace":
      return 1;
    case "debug":
      return 2;
    case "info":
      return 3;
    case "warn":
      return 4;
    case "error":
      return 5;
    case "critical":
      return 5;
    case "off":
      return 0;
  }
}
var Z,
  fd,
  an,
  bp,
  sk,
  ik,
  S8,
  y8,
  w8,
  E8,
  b8,
  j8e,
  te = g({
    "log.js"() {
      "use strict";

      p(), Le(), Za(), re(), so(), j(), mr(), oe(), Ft(), tt(), Se(), T8(), ne(), Z = Q("logService"), fd = Q("loggerService"), an = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(an || {}), bp = 3, sk = class extends Y {
        constructor() {
          super(...arguments), this.level = bp, this._onDidChangeLogLevel = this._register(new N()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        setLevel(e) {
          this.level !== e && (this.level = e, this._onDidChangeLogLevel.fire(this.level));
        }
        getLevel() {
          return this.level;
        }
        checkLogLevel(e) {
          return B8e(this.level, e);
        }
        canLog(e) {
          return this._store.isDisposed ? !1 : this.checkLogLevel(e);
        }
      }, ik = class extends sk {
        constructor(e) {
          super(), this.logAlways = e;
        }
        checkLogLevel(e) {
          return this.logAlways || super.checkLogLevel(e);
        }
        trace(e, ...t) {
          this.canLog(1) && this.log(1, gd([e, ...t], !0));
        }
        debug(e, ...t) {
          this.canLog(2) && this.log(2, gd([e, ...t]));
        }
        info(e, ...t) {
          this.canLog(3) && this.log(3, gd([e, ...t]));
        }
        warn(e, ...t) {
          this.canLog(4) && this.log(4, gd([e, ...t]));
        }
        error(e, ...t) {
          if (this.canLog(5)) if (e instanceof Error) {
            const n = Array.prototype.slice.call(arguments);
            n[0] = e.stack, this.log(5, gd(n));
          } else this.log(5, gd([e, ...t]));
        }
        flush() {}
      }, S8 = class extends sk {
        constructor(e = bp) {
          super(), this.setLevel(e), this.useColors = !ee;
        }
        trace(e, ...t) {
          this.canLog(1) && (this.useColors ? console.log(`\x1B[90m[main ${xi()}]\x1B[0m`, e, ...t) : console.log(`[main ${xi()}]`, e, ...t));
        }
        debug(e, ...t) {
          this.canLog(2) && (this.useColors ? console.log(`\x1B[90m[main ${xi()}]\x1B[0m`, e, ...t) : console.log(`[main ${xi()}]`, e, ...t));
        }
        info(e, ...t) {
          this.canLog(3) && (this.useColors ? console.log(`\x1B[90m[main ${xi()}]\x1B[0m`, e, ...t) : console.log(`[main ${xi()}]`, e, ...t));
        }
        warn(e, ...t) {
          this.canLog(4) && (this.useColors ? console.warn(`\x1B[93m[main ${xi()}]\x1B[0m`, e, ...t) : console.warn(`[main ${xi()}]`, e, ...t));
        }
        error(e, ...t) {
          this.canLog(5) && (this.useColors ? console.error(`\x1B[91m[main ${xi()}]\x1B[0m`, e, ...t) : console.error(`[main ${xi()}]`, e, ...t));
        }
        flush() {}
      }, y8 = class extends sk {
        constructor(e) {
          super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
        }
        setLevel(e) {
          for (const t of this.loggers) t.setLevel(e);
          super.setLevel(e);
        }
        trace(e, ...t) {
          for (const n of this.loggers) n.trace(e, ...t);
        }
        debug(e, ...t) {
          for (const n of this.loggers) n.debug(e, ...t);
        }
        info(e, ...t) {
          for (const n of this.loggers) n.info(e, ...t);
        }
        warn(e, ...t) {
          for (const n of this.loggers) n.warn(e, ...t);
        }
        error(e, ...t) {
          for (const n of this.loggers) n.error(e, ...t);
        }
        flush() {
          for (const e of this.loggers) e.flush();
        }
        dispose() {
          for (const e of this.loggers) e.dispose();
          super.dispose();
        }
      }, w8 = class extends Y {
        constructor(e, t, n) {
          if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new Xn(), this._onDidChangeLoggers = this._register(new N()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new N()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new N()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, n) for (const r of n) this._loggers.set(r.resource, {
            logger: void 0,
            info: r
          });
        }
        getLoggerEntry(e) {
          return Ln(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
        }
        getLogger(e) {
          return this.getLoggerEntry(e)?.logger;
        }
        createLogger(e, t) {
          const n = this.toResource(e),
            r = Ln(e) ? e : t?.id ?? ro(n.toString()).toString(16);
          let s = this._loggers.get(n)?.logger;
          const i = t?.logLevel === "always" ? 1 : t?.logLevel;
          s || (s = this.doCreateLogger(n, i ?? this.getLogLevel(n) ?? this.logLevel, {
            ...t,
            id: r
          }));
          const a = {
            logger: s,
            info: {
              resource: n,
              id: r,
              logLevel: i,
              name: t?.name,
              hidden: t?.hidden,
              group: t?.group,
              extensionId: t?.extensionId,
              workspaceId: t?.workspaceId,
              when: t?.when
            }
          };
          return this.registerLogger(a.info), this._loggers.set(n, a), s;
        }
        toResource(e) {
          return Ln(e) ? De(this.logsHome, `${e}.log`) : e;
        }
        setLogLevel(e, t) {
          if (F.isUri(e)) {
            const n = e,
              r = t,
              s = this._loggers.get(n);
            s && r !== s.info.logLevel && (s.info.logLevel = r === this.logLevel ? void 0 : r, s.logger?.setLevel(r), this._loggers.set(s.info.resource, s), this._onDidChangeLogLevel.fire([n, r]));
          } else {
            this.logLevel = e;
            for (const [n, r] of this._loggers.entries()) this._loggers.get(n)?.info.logLevel === void 0 && r.logger?.setLevel(this.logLevel);
            this._onDidChangeLogLevel.fire(this.logLevel);
          }
        }
        setVisibility(e, t) {
          const n = this.getLoggerEntry(e);
          n && t !== !n.info.hidden && (n.info.hidden = !t, this._loggers.set(n.info.resource, n), this._onDidChangeVisibility.fire([n.info.resource, t]));
        }
        getLogLevel(e) {
          let t;
          return e && (t = this._loggers.get(e)?.info.logLevel), t ?? this.logLevel;
        }
        registerLogger(e) {
          const t = this._loggers.get(e.resource);
          t ? t.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
            info: e,
            logger: void 0
          }), this._onDidChangeLoggers.fire({
            added: [e],
            removed: []
          }));
        }
        deregisterLogger(e) {
          const t = this.toResource(e),
            n = this._loggers.get(t);
          n && (n.logger && n.logger.dispose(), this._loggers.delete(t), this._onDidChangeLoggers.fire({
            added: [],
            removed: [n.info]
          }));
        }
        *getRegisteredLoggers() {
          for (const e of this._loggers.values()) yield e.info;
        }
        getRegisteredLogger(e) {
          return this._loggers.get(e)?.info;
        }
        dispose() {
          this._loggers.forEach(e => e.logger?.dispose()), this._loggers.clear(), super.dispose();
        }
      }, E8 = class {
        constructor() {
          this._isDisposed = !1, this.onDidChangeLogLevel = new N().event;
        }
        get isDisposed() {
          return this._isDisposed;
        }
        setLevel(e) {}
        getLevel() {
          return 3;
        }
        trace(e, ...t) {}
        debug(e, ...t) {}
        info(e, ...t) {}
        warn(e, ...t) {}
        error(e, ...t) {}
        critical(e, ...t) {}
        dispose() {
          this._isDisposed = !0;
        }
        flush() {}
      }, b8 = class extends E8 {
        get vscodeService() {
          return this;
        }
      }, j8e = new uC("logLevel", V8e(3));
    }
  }),
  R8,
  C8,
  pC,
  I8,
  hC,
  io,
  Rp,
  Sa,
  _c = g({
    "ternarySearchTree.js"() {
      "use strict";

      p(), $n(), Hn(), R8 = class {
        constructor() {
          this._value = "", this._pos = 0;
        }
        reset(e) {
          return this._value = e, this._pos = 0, this;
        }
        next() {
          return this._pos += 1, this;
        }
        hasNext() {
          return this._pos < this._value.length - 1;
        }
        cmp(e) {
          const t = e.charCodeAt(0),
            n = this._value.charCodeAt(this._pos);
          return t - n;
        }
        value() {
          return this._value[this._pos];
        }
      }, C8 = class {
        constructor(e = !0) {
          this._caseSensitive = e;
        }
        reset(e) {
          return this._value = e, this._from = 0, this._to = 0, this.next();
        }
        hasNext() {
          return this._to < this._value.length;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
            if (e) this._from++;else break;
          } else e = !1;
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? zR(e, this._value, 0, e.length, this._from, this._to) : ac(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, pC = class {
        constructor(e = !0, t = !0) {
          this._splitOnBackslash = e, this._caseSensitive = t;
        }
        reset(e) {
          this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
          for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
            const n = this._value.charCodeAt(t);
            if (!(n === 47 || this._splitOnBackslash && n === 92)) break;
          }
          return this.next();
        }
        hasNext() {
          return this._to < this._valueLen;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._valueLen; this._to++) {
            const t = this._value.charCodeAt(this._to);
            if (t === 47 || this._splitOnBackslash && t === 92) {
              if (e) this._from++;else break;
            } else e = !1;
          }
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? zR(e, this._value, 0, e.length, this._from, this._to) : ac(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, I8 = class {
        constructor(e, t) {
          this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
        }
        reset(e) {
          return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new pC(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
        }
        next() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
        }
        hasNext() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
        }
        cmp(e) {
          if (this._states[this._stateIdx] === 1) return YR(e, this._value.scheme);
          if (this._states[this._stateIdx] === 2) return YR(e, this._value.authority);
          if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
          if (this._states[this._stateIdx] === 4) return KR(e, this._value.query);
          if (this._states[this._stateIdx] === 5) return KR(e, this._value.fragment);
          throw new Error();
        }
        value() {
          if (this._states[this._stateIdx] === 1) return this._value.scheme;
          if (this._states[this._stateIdx] === 2) return this._value.authority;
          if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
          if (this._states[this._stateIdx] === 4) return this._value.query;
          if (this._states[this._stateIdx] === 5) return this._value.fragment;
          throw new Error();
        }
      }, hC = class j4 {
        static wrap(t) {
          return t === void 0 ? j4.Val : t;
        }
        static unwrap(t) {
          return t === j4.Val ? void 0 : t;
        }
      }, hC.Val = Symbol("undefined_placeholder"), io = hC, Rp = class {
        constructor() {
          this.height = 1;
        }
        isEmpty() {
          return !this.left && !this.mid && !this.right && this.value === void 0;
        }
        rotateLeft() {
          const e = this.right;
          return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
        }
        rotateRight() {
          const e = this.left;
          return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
        }
        updateHeight() {
          this.height = 1 + Math.max(this.heightLeft, this.heightRight);
        }
        balanceFactor() {
          return this.heightRight - this.heightLeft;
        }
        get heightLeft() {
          return this.left?.height ?? 0;
        }
        get heightRight() {
          return this.right?.height ?? 0;
        }
      }, Sa = class N_ {
        static forUris(t = () => !1, n = () => !1) {
          return new N_(new I8(t, n));
        }
        static forPaths(t = !1) {
          return new N_(new pC(void 0, !t));
        }
        static forStrings() {
          return new N_(new R8());
        }
        static forConfigKeys() {
          return new N_(new C8());
        }
        constructor(t) {
          this._iter = t;
        }
        clear() {
          this._root = void 0;
        }
        fill(t, n) {
          if (n) {
            const r = n.slice(0);
            j5(r);
            for (const s of r) this.set(s, t);
          } else {
            const r = t.slice(0);
            j5(r);
            for (const s of r) this.set(s[0], s[1]);
          }
        }
        set(t, n) {
          const r = this._iter.reset(t);
          let s;
          this._root || (this._root = new Rp(), this._root.segment = r.value());
          const i = [];
          for (s = this._root;;) {
            const o = r.cmp(s.segment);
            if (o > 0) s.left || (s.left = new Rp(), s.left.segment = r.value()), i.push([-1, s]), s = s.left;else if (o < 0) s.right || (s.right = new Rp(), s.right.segment = r.value()), i.push([1, s]), s = s.right;else if (r.hasNext()) r.next(), s.mid || (s.mid = new Rp(), s.mid.segment = r.value()), i.push([0, s]), s = s.mid;else break;
          }
          const a = io.unwrap(s.value);
          s.value = io.wrap(n), s.key = t;
          for (let o = i.length - 1; o >= 0; o--) {
            const l = i[o][1];
            l.updateHeight();
            const d = l.balanceFactor();
            if (d < -1 || d > 1) {
              const u = i[o][0],
                m = i[o + 1][0];
              if (u === 1 && m === 1) i[o][1] = l.rotateLeft();else if (u === -1 && m === -1) i[o][1] = l.rotateRight();else if (u === 1 && m === -1) l.right = i[o + 1][1] = i[o + 1][1].rotateRight(), i[o][1] = l.rotateLeft();else if (u === -1 && m === 1) l.left = i[o + 1][1] = i[o + 1][1].rotateLeft(), i[o][1] = l.rotateRight();else throw new Error();
              if (o > 0) switch (i[o - 1][0]) {
                case -1:
                  i[o - 1][1].left = i[o][1];
                  break;
                case 1:
                  i[o - 1][1].right = i[o][1];
                  break;
                case 0:
                  i[o - 1][1].mid = i[o][1];
                  break;
              } else this._root = i[0][1];
            }
          }
          return a;
        }
        get(t) {
          return io.unwrap(this._getNode(t)?.value);
        }
        _getNode(t) {
          const n = this._iter.reset(t);
          let r = this._root;
          for (; r;) {
            const s = n.cmp(r.segment);
            if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (n.hasNext()) n.next(), r = r.mid;else break;
          }
          return r;
        }
        has(t) {
          const n = this._getNode(t);
          return !(n?.value === void 0 && n?.mid === void 0);
        }
        delete(t) {
          return this._delete(t, !1);
        }
        deleteSuperstr(t) {
          return this._delete(t, !0);
        }
        _delete(t, n) {
          const r = this._iter.reset(t),
            s = [];
          let i = this._root;
          for (; i;) {
            const a = r.cmp(i.segment);
            if (a > 0) s.push([-1, i]), i = i.left;else if (a < 0) s.push([1, i]), i = i.right;else if (r.hasNext()) r.next(), s.push([0, i]), i = i.mid;else break;
          }
          if (i) {
            if (n ? (i.left = void 0, i.mid = void 0, i.right = void 0, i.height = 1) : (i.key = void 0, i.value = void 0), !i.mid && !i.value) if (i.left && i.right) {
              const a = this._min(i.right);
              if (a.key) {
                const {
                  key: o,
                  value: l,
                  segment: d
                } = a;
                this._delete(a.key, !1), i.key = o, i.value = l, i.segment = d;
              }
            } else {
              const a = i.left ?? i.right;
              if (s.length > 0) {
                const [o, l] = s[s.length - 1];
                switch (o) {
                  case -1:
                    l.left = a;
                    break;
                  case 0:
                    l.mid = a;
                    break;
                  case 1:
                    l.right = a;
                    break;
                }
              } else this._root = a;
            }
            for (let a = s.length - 1; a >= 0; a--) {
              const o = s[a][1];
              o.updateHeight();
              const l = o.balanceFactor();
              if (l > 1 ? (o.right.balanceFactor() >= 0 || (o.right = o.right.rotateRight()), s[a][1] = o.rotateLeft()) : l < -1 && (o.left.balanceFactor() <= 0 || (o.left = o.left.rotateLeft()), s[a][1] = o.rotateRight()), a > 0) switch (s[a - 1][0]) {
                case -1:
                  s[a - 1][1].left = s[a][1];
                  break;
                case 1:
                  s[a - 1][1].right = s[a][1];
                  break;
                case 0:
                  s[a - 1][1].mid = s[a][1];
                  break;
              } else this._root = s[0][1];
            }
          }
        }
        _min(t) {
          for (; t.left;) t = t.left;
          return t;
        }
        findSubstr(t) {
          const n = this._iter.reset(t);
          let r = this._root,
            s;
          for (; r;) {
            const i = n.cmp(r.segment);
            if (i > 0) r = r.left;else if (i < 0) r = r.right;else if (n.hasNext()) n.next(), s = io.unwrap(r.value) || s, r = r.mid;else break;
          }
          return r && io.unwrap(r.value) || s;
        }
        findSuperstr(t) {
          return this._findSuperstrOrElement(t, !1);
        }
        _findSuperstrOrElement(t, n) {
          const r = this._iter.reset(t);
          let s = this._root;
          for (; s;) {
            const i = r.cmp(s.segment);
            if (i > 0) s = s.left;else if (i < 0) s = s.right;else if (r.hasNext()) r.next(), s = s.mid;else return s.mid ? this._entries(s.mid) : n ? io.unwrap(s.value) : void 0;
          }
        }
        hasElementOrSubtree(t) {
          return this._findSuperstrOrElement(t, !0) !== void 0;
        }
        forEach(t) {
          for (const [n, r] of this) t(r, n);
        }
        *[Symbol.iterator]() {
          yield* this._entries(this._root);
        }
        _entries(t) {
          const n = [];
          return this._dfsEntries(t, n), n[Symbol.iterator]();
        }
        _dfsEntries(t, n) {
          t && (t.left && this._dfsEntries(t.left, n), t.value !== void 0 && n.push([t.key, io.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, n), t.right && this._dfsEntries(t.right, n));
        }
        _isBalanced() {
          const t = n => {
            if (!n) return !0;
            const r = n.balanceFactor();
            return r < -1 || r > 1 ? !1 : t(n.left) && t(n.right);
          };
          return t(this._root);
        }
      };
    }
  });
function _d(e) {
  return e.create === !0;
}
function Os(e) {
  return !!(e.capabilities & 2);
}
function gC(e) {
  return !!(e.capabilities & 262144) && typeof e.readdirWithMetadata == "function";
}
function fC(e) {
  return !!(e.capabilities & 8);
}
function A8(e) {
  return !!(e.capabilities & 131072);
}
function ao(e) {
  return !!(e.capabilities & 4);
}
function _C(e) {
  return !!(e.capabilities & 16);
}
function vC(e) {
  return Os(e) ? !!(e.capabilities & 16384) : !1;
}
function M8(e) {
  return Os(e) ? !!(e.capabilities & 32768) : !1;
}
function H8e(e) {
  return !!(e.capabilities & 65536);
}
function Ls(e, t) {
  return ck.create(e, t);
}
function vc(e) {
  return e || Ls(E(2023, null), "Unknown");
}
function q8e(e, t) {
  return e.name = t ? `${t} (FileSystemError)` : "FileSystemError", e;
}
function ak(e) {
  if (!e) return "Unknown";
  if (e instanceof ck) return e.code;
  const t = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!t) return "Unknown";
  switch (t[1]) {
    case "EntryExists":
      return "EntryExists";
    case "EntryIsADirectory":
      return "EntryIsADirectory";
    case "EntryNotADirectory":
      return "EntryNotADirectory";
    case "EntryNotFound":
      return "EntryNotFound";
    case "EntryTooLarge":
      return "EntryTooLarge";
    case "EntryWriteLocked":
      return "EntryWriteLocked";
    case "NoPermissions":
      return "NoPermissions";
    case "Unavailable":
      return "Unavailable";
  }
  return "Unknown";
}
function li(e) {
  if (e instanceof fr) return e.fileOperationResult;
  if (us(e)) return 11;
  switch (ak(e)) {
    case "EntryNotFound":
      return 1;
    case "EntryIsADirectory":
      return 0;
    case "EntryNotADirectory":
      return 9;
    case "EntryWriteLocked":
      return 5;
    case "NoPermissions":
      return 6;
    case "EntryExists":
      return 4;
    case "EntryTooLarge":
      return 7;
    default:
      return 10;
  }
}
function K8e(e, t, n) {
  return !e || !t || e === t || t.length > e.length ? !1 : (t.charAt(t.length - 1) !== Fn && (t += Fn), n ? JR(e, t) : e.indexOf(t) === 0);
}
function P8(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
var dn,
  qn,
  vd,
  N8,
  ok,
  un,
  ck,
  Tc,
  TC,
  D8,
  fr,
  lk,
  dk,
  uk,
  mk,
  Us,
  kc,
  Wt = g({
    "files.js"() {
      "use strict";

      p(), Ge(), _c(), be(), Hn(), tt(), Se(), Le(), ne(), oe(), $e(), rc(), dn = Q("fileService"), qn = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(qn || {}), vd = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(vd || {}), N8 = 4, ok = 2 * N8, un = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(un || {}), ck = class G5e extends Error {
        constructor(t, n) {
          super(t), this.code = n;
        }
        static create(t, n) {
          const r = new G5e(t.toString(), n);
          return q8e(r, n), r;
        }
      }, Tc = class {
        constructor(e, t, n) {
          this.resource = e, this.operation = t, this.target = n;
        }
        isOperation(e) {
          return this.operation === e;
        }
      }, TC = class eR {
        constructor(t, n) {
          this.ignorePathCasing = n, this.correlationId = void 0, this.added = new Mi(() => {
            const r = Sa.forUris(() => this.ignorePathCasing);
            return r.fill(this.rawAdded.map(s => [s, !0])), r;
          }), this.updated = new Mi(() => {
            const r = Sa.forUris(() => this.ignorePathCasing);
            return r.fill(this.rawUpdated.map(s => [s, !0])), r;
          }), this.deleted = new Mi(() => {
            const r = Sa.forUris(() => this.ignorePathCasing);
            return r.fill(this.rawDeleted.map(s => [s, !0])), r;
          }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
          for (const r of t) {
            switch (r.type) {
              case 1:
                this.rawAdded.push(r.resource);
                break;
              case 0:
                this.rawUpdated.push(r.resource);
                break;
              case 2:
                this.rawDeleted.push(r.resource);
                break;
            }
            this.correlationId !== eR.MIXED_CORRELATION && (typeof r.cId == "number" ? this.correlationId === void 0 ? this.correlationId = r.cId : this.correlationId !== r.cId && (this.correlationId = eR.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = eR.MIXED_CORRELATION));
          }
        }
        contains(t, ...n) {
          return this.doContains(t, {
            includeChildren: !1
          }, ...n);
        }
        affects(t, ...n) {
          return this.doContains(t, {
            includeChildren: !0
          }, ...n);
        }
        doContains(t, n, ...r) {
          if (!t) return !1;
          const s = r.length > 0;
          return !!((!s || r.includes(1)) && (this.added.value.get(t) || n.includeChildren && this.added.value.findSuperstr(t)) || (!s || r.includes(0)) && (this.updated.value.get(t) || n.includeChildren && this.updated.value.findSuperstr(t)) || (!s || r.includes(2)) && (this.deleted.value.findSubstr(t) || n.includeChildren && this.deleted.value.findSuperstr(t)));
        }
        gotAdded() {
          return this.rawAdded.length > 0;
        }
        gotDeleted() {
          return this.rawDeleted.length > 0;
        }
        gotUpdated() {
          return this.rawUpdated.length > 0;
        }
        correlates(t) {
          return this.correlationId === t;
        }
        hasCorrelation() {
          return typeof this.correlationId == "number";
        }
      }, TC.MIXED_CORRELATION = null, D8 = TC, fr = class extends Error {
        constructor(e, t, n) {
          super(e), this.fileOperationResult = t, this.options = n;
        }
      }, lk = class extends fr {
        constructor(e, t, n, r) {
          super(e, t, r), this.fileOperationResult = t, this.size = n;
        }
      }, dk = class extends fr {
        constructor(e, t, n) {
          super(e, 2, n), this.stat = t;
        }
      }, uk = {
        OFF: "off",
        ON_EXIT: "onExit",
        ON_EXIT_AND_WINDOW_CLOSE: "onExitAndWindowClose"
      }, mk = "", Us = class $a {
        static formatSize(t) {
          return aT(t) || (t = 0), t < $a.KB ? E(2024, null, t.toFixed(0)) : t < $a.MB ? E(2025, null, (t / $a.KB).toFixed(2)) : t < $a.GB ? E(2026, null, (t / $a.MB).toFixed(2)) : t < $a.TB ? E(2027, null, (t / $a.GB).toFixed(2)) : E(2028, null, (t / $a.TB).toFixed(2));
        }
      }, Us.KB = 1024, Us.MB = Us.KB * Us.KB, Us.GB = Us.MB * Us.KB, Us.TB = Us.GB * Us.KB, kc = Us;
    }
  }),
  kC,
  _r,
  Cr = g({
    "state.js"() {
      "use strict";

      p(), ne(), kC = Q("stateReadService"), _r = Q("stateService");
    }
  });
function oo(e, t) {
  const n = Math.pow(10, t);
  return Math.round(e * n) / n;
}