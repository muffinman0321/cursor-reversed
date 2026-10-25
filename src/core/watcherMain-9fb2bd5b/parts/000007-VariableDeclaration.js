var Ea = class {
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
        s = this._value.charCodeAt(this._pos);
      return t - s;
    }
    value() {
      return this._value[this._pos];
    }
  },
  Aa = class {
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
      return this._caseSensitive ? cs(e, this._value, 0, e.length, this._from, this._to) : Pe(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  yi = class {
    constructor(e = !0, t = !0) {
      this._splitOnBackslash = e, this._caseSensitive = t;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
        const s = this._value.charCodeAt(t);
        if (!(s === 47 || this._splitOnBackslash && s === 92)) break;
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
      return this._caseSensitive ? cs(e, this._value, 0, e.length, this._from, this._to) : Pe(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  La = class {
    constructor(e, t) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new yi(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return b1(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return b1(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return hs(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return hs(e, this._value.fragment);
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
  },
  Ci = class Bs {
    static wrap(t) {
      return t === void 0 ? Bs.Val : t;
    }
    static unwrap(t) {
      return t === Bs.Val ? void 0 : t;
    }
  };
Ci.Val = Symbol("undefined_placeholder");
var xe = Ci,
  Nt = class {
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
  },
  Ft = class gt {
    static forUris(t = () => !1, s = () => !1) {
      return new gt(new La(t, s));
    }
    static forPaths(t = !1) {
      return new gt(new yi(void 0, !t));
    }
    static forStrings() {
      return new gt(new Ea());
    }
    static forConfigKeys() {
      return new gt(new Aa());
    }
    constructor(t) {
      this._iter = t;
    }
    clear() {
      this._root = void 0;
    }
    fill(t, s) {
      if (s) {
        const i = s.slice(0);
        js(i);
        for (const r of i) this.set(r, t);
      } else {
        const i = t.slice(0);
        js(i);
        for (const r of i) this.set(r[0], r[1]);
      }
    }
    set(t, s) {
      const i = this._iter.reset(t);
      let r;
      this._root || (this._root = new Nt(), this._root.segment = i.value());
      const n = [];
      for (r = this._root;;) {
        const a = i.cmp(r.segment);
        if (a > 0) r.left || (r.left = new Nt(), r.left.segment = i.value()), n.push([-1, r]), r = r.left;else if (a < 0) r.right || (r.right = new Nt(), r.right.segment = i.value()), n.push([1, r]), r = r.right;else if (i.hasNext()) i.next(), r.mid || (r.mid = new Nt(), r.mid.segment = i.value()), n.push([0, r]), r = r.mid;else break;
      }
      const o = xe.unwrap(r.value);
      r.value = xe.wrap(s), r.key = t;
      for (let a = n.length - 1; a >= 0; a--) {
        const l = n[a][1];
        l.updateHeight();
        const h = l.balanceFactor();
        if (h < -1 || h > 1) {
          const u = n[a][0],
            c = n[a + 1][0];
          if (u === 1 && c === 1) n[a][1] = l.rotateLeft();else if (u === -1 && c === -1) n[a][1] = l.rotateRight();else if (u === 1 && c === -1) l.right = n[a + 1][1] = n[a + 1][1].rotateRight(), n[a][1] = l.rotateLeft();else if (u === -1 && c === 1) l.left = n[a + 1][1] = n[a + 1][1].rotateLeft(), n[a][1] = l.rotateRight();else throw new Error();
          if (a > 0) switch (n[a - 1][0]) {
            case -1:
              n[a - 1][1].left = n[a][1];
              break;
            case 1:
              n[a - 1][1].right = n[a][1];
              break;
            case 0:
              n[a - 1][1].mid = n[a][1];
              break;
          } else this._root = n[0][1];
        }
      }
      return o;
    }
    get(t) {
      return xe.unwrap(this._getNode(t)?.value);
    }
    _getNode(t) {
      const s = this._iter.reset(t);
      let i = this._root;
      for (; i;) {
        const r = s.cmp(i.segment);
        if (r > 0) i = i.left;else if (r < 0) i = i.right;else if (s.hasNext()) s.next(), i = i.mid;else break;
      }
      return i;
    }
    has(t) {
      const s = this._getNode(t);
      return !(s?.value === void 0 && s?.mid === void 0);
    }
    delete(t) {
      return this._delete(t, !1);
    }
    deleteSuperstr(t) {
      return this._delete(t, !0);
    }
    _delete(t, s) {
      const i = this._iter.reset(t),
        r = [];
      let n = this._root;
      for (; n;) {
        const o = i.cmp(n.segment);
        if (o > 0) r.push([-1, n]), n = n.left;else if (o < 0) r.push([1, n]), n = n.right;else if (i.hasNext()) i.next(), r.push([0, n]), n = n.mid;else break;
      }
      if (n) {
        if (s ? (n.left = void 0, n.mid = void 0, n.right = void 0, n.height = 1) : (n.key = void 0, n.value = void 0), !n.mid && !n.value) if (n.left && n.right) {
          const o = this._min(n.right);
          if (o.key) {
            const {
              key: a,
              value: l,
              segment: h
            } = o;
            this._delete(o.key, !1), n.key = a, n.value = l, n.segment = h;
          }
        } else {
          const o = n.left ?? n.right;
          if (r.length > 0) {
            const [a, l] = r[r.length - 1];
            switch (a) {
              case -1:
                l.left = o;
                break;
              case 0:
                l.mid = o;
                break;
              case 1:
                l.right = o;
                break;
            }
          } else this._root = o;
        }
        for (let o = r.length - 1; o >= 0; o--) {
          const a = r[o][1];
          a.updateHeight();
          const l = a.balanceFactor();
          if (l > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), r[o][1] = a.rotateLeft()) : l < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), r[o][1] = a.rotateRight()), o > 0) switch (r[o - 1][0]) {
            case -1:
              r[o - 1][1].left = r[o][1];
              break;
            case 1:
              r[o - 1][1].right = r[o][1];
              break;
            case 0:
              r[o - 1][1].mid = r[o][1];
              break;
          } else this._root = r[0][1];
        }
      }
    }
    _min(t) {
      for (; t.left;) t = t.left;
      return t;
    }
    findSubstr(t) {
      const s = this._iter.reset(t);
      let i = this._root,
        r;
      for (; i;) {
        const n = s.cmp(i.segment);
        if (n > 0) i = i.left;else if (n < 0) i = i.right;else if (s.hasNext()) s.next(), r = xe.unwrap(i.value) || r, i = i.mid;else break;
      }
      return i && xe.unwrap(i.value) || r;
    }
    findSuperstr(t) {
      return this._findSuperstrOrElement(t, !1);
    }
    _findSuperstrOrElement(t, s) {
      const i = this._iter.reset(t);
      let r = this._root;
      for (; r;) {
        const n = i.cmp(r.segment);
        if (n > 0) r = r.left;else if (n < 0) r = r.right;else if (i.hasNext()) i.next(), r = r.mid;else return r.mid ? this._entries(r.mid) : s ? xe.unwrap(r.value) : void 0;
      }
    }
    hasElementOrSubtree(t) {
      return this._findSuperstrOrElement(t, !0) !== void 0;
    }
    forEach(t) {
      for (const [s, i] of this) t(i, s);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(t) {
      const s = [];
      return this._dfsEntries(t, s), s[Symbol.iterator]();
    }
    _dfsEntries(t, s) {
      t && (t.left && this._dfsEntries(t.left, s), t.value !== void 0 && s.push([t.key, xe.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, s), t.right && this._dfsEntries(t.right, s));
    }
    _isBalanced() {
      const t = s => {
        if (!s) return !0;
        const i = s.balanceFactor();
        return i < -1 || i > 1 ? !1 : t(s.left) && t(s.right);
      };
      return t(this._root);
    }
  },
  ve;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(s) {
    return s[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(ve || (ve = {}));
var z2 = bi("instantiationService");
function Da(e, t, s) {
  t[ve.DI_TARGET] === t ? t[ve.DI_DEPENDENCIES].push({
    id: e,
    index: s
  }) : (t[ve.DI_DEPENDENCIES] = [{
    id: e,
    index: s
  }], t[ve.DI_TARGET] = t);
}
function bi(e) {
  if (ve.serviceIds.has(e)) return ve.serviceIds.get(e);
  const t = function (s, i, r) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    Da(t, s, r);
  };
  return t.toString = () => e, ve.serviceIds.set(e, t), t;
}
var H2 = bi("fileService"),
  Ra = 4,
  j2 = 2 * Ra,
  Pa = class Kt {
    constructor(t, s) {
      this.ignorePathCasing = s, this.correlationId = void 0, this.added = new Re(() => {
        const i = Ft.forUris(() => this.ignorePathCasing);
        return i.fill(this.rawAdded.map(r => [r, !0])), i;
      }), this.updated = new Re(() => {
        const i = Ft.forUris(() => this.ignorePathCasing);
        return i.fill(this.rawUpdated.map(r => [r, !0])), i;
      }), this.deleted = new Re(() => {
        const i = Ft.forUris(() => this.ignorePathCasing);
        return i.fill(this.rawDeleted.map(r => [r, !0])), i;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const i of t) {
        switch (i.type) {
          case 1:
            this.rawAdded.push(i.resource);
            break;
          case 0:
            this.rawUpdated.push(i.resource);
            break;
          case 2:
            this.rawDeleted.push(i.resource);
            break;
        }
        this.correlationId !== Kt.MIXED_CORRELATION && (typeof i.cId == "number" ? this.correlationId === void 0 ? this.correlationId = i.cId : this.correlationId !== i.cId && (this.correlationId = Kt.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = Kt.MIXED_CORRELATION));
      }
    }
    contains(t, ...s) {
      return this.doContains(t, {
        includeChildren: !1
      }, ...s);
    }
    affects(t, ...s) {
      return this.doContains(t, {
        includeChildren: !0
      }, ...s);
    }
    doContains(t, s, ...i) {
      if (!t) return !1;
      const r = i.length > 0;
      return !!((!r || i.includes(1)) && (this.added.value.get(t) || s.includeChildren && this.added.value.findSuperstr(t)) || (!r || i.includes(0)) && (this.updated.value.get(t) || s.includeChildren && this.updated.value.findSuperstr(t)) || (!r || i.includes(2)) && (this.deleted.value.findSubstr(t) || s.includeChildren && this.deleted.value.findSuperstr(t)));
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
  };
Pa.MIXED_CORRELATION = null;
function Sa(e, t, s) {
  return !e || !t || e === t || t.length > e.length ? !1 : (t.charAt(t.length - 1) !== se && (t += se), s ? kn(e, t) : e.indexOf(t) === 0);
}
var ce = class we {
  static formatSize(t) {
    return Dr(t) || (t = 0), t < we.KB ? ne(2024, null, t.toFixed(0)) : t < we.MB ? ne(2025, null, (t / we.KB).toFixed(2)) : t < we.GB ? ne(2026, null, (t / we.MB).toFixed(2)) : t < we.TB ? ne(2027, null, (t / we.GB).toFixed(2)) : ne(2028, null, (t / we.TB).toFixed(2));
  }
};
ce.KB = 1024, ce.MB = ce.KB * ce.KB, ce.GB = ce.MB * ce.KB, ce.TB = ce.GB * ce.KB;
function Ei(e) {
  return typeof e.correlationId == "number";
}
function Ot(e) {
  return e.recursive === !0;
}
var ka = class Ji extends ee {
  constructor(t, s, i, r) {
    super(), this.onFileChanges = t, this.onLogMessage = s, this.verboseLogging = i, this.options = r, this.watcherDisposables = this._register(new Ce()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const t = new V();
    this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(s => this.onFileChanges(s))), t.add(this.watcher.onDidLogMessage(s => this.onLogMessage(s))), t.add(this.watcher.onDidError(s => this.onError(s.error, s.request)));
  }
  onError(t, s) {
    this._store.isDisposed || (this.canRestart(t, s) ? this.restartCounter < Ji.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
  }
  canRestart(t, s) {
    return !(!this.options.restartOnError || s || t.indexOf("No space left on device") !== -1 || t.indexOf("EMFILE") !== -1);
  }
  restart(t) {
    this.restartCounter++, this.init(), this.watch(t);
  }
  async watch(t) {
    this.requests = t, await this.watcher?.watch(t);
  }
  async setVerboseLogging(t) {
    this.verboseLogging = t, await this.watcher?.setVerboseLogging(t);
  }
  error(t) {
    this.onLogMessage({
      type: "error",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  trace(t) {
    this.onLogMessage({
      type: "trace",
      message: `[File Watcher (${this.options.type})] ${t}`
    });
  }
  dispose() {
    return this.watcher = void 0, super.dispose();
  }
};
ka.MAX_RESTARTS = 5;
function Ai(e) {
  const t = new Ta();
  for (const s of e) t.processEvent(s);
  return t.coalesce();
}
function Ia(e, t) {
  return typeof t == "string" && !t.startsWith(Ke) && !y1(t) ? {
    base: e,
    pattern: t
  } : t;
}
function Ut(e, t) {
  const s = [];
  for (const i of t) s.push(wa(Ia(e, i)));
  return s;
}
var Ta = class {
  constructor() {
    this.coalesced = new Set(), this.mapPathToChange = new Map();
  }
  toKey(e) {
    return F ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
  }
  processEvent(e) {
    const t = this.mapPathToChange.get(this.toKey(e));
    let s = !1;
    if (t) {
      const i = t.type,
        r = e.type;
      t.resource.fsPath !== e.resource.fsPath && (e.type === 2 || e.type === 1) ? s = !0 : i === 1 && r === 2 ? (this.mapPathToChange.delete(this.toKey(e)), this.coalesced.delete(t)) : i === 2 && r === 1 ? t.type = 0 : i === 1 && r === 0 || (t.type = r);
    } else s = !0;
    s && (this.coalesced.add(e), this.mapPathToChange.set(this.toKey(e), e));
  }
  coalesce() {
    const e = [],
      t = [];
    return Array.from(this.coalesced).filter(s => s.type !== 2 ? (e.push(s), !1) : !0).sort((s, i) => s.resource.fsPath.length - i.resource.fsPath.length).filter(s => t.some(i => Sa(s.resource.fsPath, i, !F)) ? !1 : (t.push(s.resource.fsPath), !0)).concat(e);
  }
};
function Li(e, t) {
  if (typeof t == "number") switch (e.type) {
    case 1:
      return (t & 4) === 0;
    case 2:
      return (t & 8) === 0;
    case 0:
      return (t & 2) === 0;
  }
  return !1;
}
function Di(e) {
  if (typeof e == "number") {
    const t = [];
    return e & 4 && t.push("Added"), e & 8 && t.push("Deleted"), e & 2 && t.push("Updated"), t.length === 0 ? "<all>" : `[${t.join(", ")}]`;
  }
  return "<none>";
}
var Wa = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"],
  xa = "/Volumes";
function Ri(e) {
  const t = e.replace(/\/{2,}/g, "/");
  return t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
}
function $a(e, t) {
  return e === t ? !1 : e.startsWith(t.endsWith("/") ? t : `${t}/`);
}
function qa(e, t) {
  if (t.platform !== "darwin") return [];
  const s = Ri(e),
    i = s.toLowerCase(),
    r = Ri(t.homeDirectory),
    n = s === "/" ? 1 : s.split("/").length;
  return [...Wa.map(o => `${r}/${o}`), xa].filter(o => $a(o.toLowerCase(), i)).map(o => {
    const a = o.split("/").slice(n).join("/");
    return `${s === "/" ? "" : s}/${a}`;
  });
}
import Pi from "@parcel/watcher";
import { promises as Rs } from "fs";
import { tmpdir as Ma, homedir as Si } from "os";
function Ps(e, t) {
  return t && (e.stack || e.stacktrace) ? ne(108, null, Ii(e), ki(e.stack) || ki(e.stacktrace)) : Ii(e);
}
function ki(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function Ii(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? ne(109, null, e.message) : e.message || ne(110, null);
}
function Ss(e = null, t = !1) {
  if (!e) return ne(111, null);
  if (Array.isArray(e)) {
    const s = pr(e),
      i = Ss(s[0], t);
    return s.length > 1 ? ne(112, null, i, s.length) : i;
  }
  if (Lr(e)) return e;
  if (e.detail) {
    const s = e.detail;
    if (s.error) return Ps(s.error, t);
    if (s.exception) return Ps(s.exception, t);
  }
  return e.stack ? Ps(e, t) : e.message ? e.message : ne(113, null);
}
import { watchFile as Na, unwatchFile as Fa } from "fs";
function Oa(e) {
  return ks(e, 0);
}
function ks(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? _e(349, t) : Array.isArray(e) ? Ba(e, t) : za(e, t);
    case "string":
      return Ti(e, t);
    case "boolean":
      return Ua(e, t);
    case "number":
      return _e(e, t);
    case "undefined":
      return _e(937, t);
    default:
      return _e(617, t);
  }
}
function _e(e, t) {
  return (t << 5) - t + e | 0;
}
function Ua(e, t) {
  return _e(e ? 433 : 863, t);
}
function Ti(e, t) {
  t = _e(149417, t);
  for (let s = 0, i = e.length; s < i; s++) t = _e(e.charCodeAt(s), t);
  return t;
}
function Ba(e, t) {
  return t = _e(104579, t), e.reduce((s, i) => ks(i, s), t);
}
function za(e, t) {
  return t = _e(181387, t), Object.keys(e).sort().reduce((s, i) => (s = Ti(i, s), ks(e[i], s)), t);
}
function Is(e, t, s = 32) {
  const i = s - t,
    r = ~((1 << i) - 1);
  return (e << t | (r & e) >>> i) >>> 0;
}
function ct(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(s => s.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var Ha = class Yi {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const s = t.length;
    if (s === 0) return;
    const i = this._buff;
    let r = this._buffLen,
      n = this._leftoverHighSurrogate,
      o,
      a;
    for (n !== 0 ? (o = n, a = -1, n = 0) : (o = t.charCodeAt(0), a = 0);;) {
      let l = o;
      if (Tn(o)) {
        if (a + 1 < s) {
          const h = t.charCodeAt(a + 1);
          L1(h) ? (a++, l = Wn(o, h)) : l = 65533;
        } else {
          n = o;
          break;
        }
      } else L1(o) && (l = 65533);
      if (r = this._push(i, r, l), a++, a < s) o = t.charCodeAt(a);else break;
    }
    this._buffLen = r, this._leftoverHighSurrogate = n;
  }
  _push(t, s, i) {
    return i < 128 ? t[s++] = i : i < 2048 ? (t[s++] = 192 | (i & 1984) >>> 6, t[s++] = 128 | (i & 63) >>> 0) : i < 65536 ? (t[s++] = 224 | (i & 61440) >>> 12, t[s++] = 128 | (i & 4032) >>> 6, t[s++] = 128 | (i & 63) >>> 0) : (t[s++] = 240 | (i & 1835008) >>> 18, t[s++] = 128 | (i & 258048) >>> 12, t[s++] = 128 | (i & 4032) >>> 6, t[s++] = 128 | (i & 63) >>> 0), s >= 64 && (this._step(), s -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), s;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), ct(this._h0) + ct(this._h1) + ct(this._h2) + ct(this._h3) + ct(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = Yi._bigBlock32,
      s = this._buffDV;
    for (let c = 0; c < 64; c += 4) t.setUint32(c, s.getUint32(c, !1), !1);
    for (let c = 64; c < 320; c += 4) t.setUint32(c, Is(t.getUint32(c - 12, !1) ^ t.getUint32(c - 32, !1) ^ t.getUint32(c - 56, !1) ^ t.getUint32(c - 64, !1), 1), !1);
    let i = this._h0,
      r = this._h1,
      n = this._h2,
      o = this._h3,
      a = this._h4,
      l,
      h,
      u;
    for (let c = 0; c < 80; c++) c < 20 ? (l = r & n | ~r & o, h = 1518500249) : c < 40 ? (l = r ^ n ^ o, h = 1859775393) : c < 60 ? (l = r & n | r & o | n & o, h = 2400959708) : (l = r ^ n ^ o, h = 3395469782), u = Is(i, 5) + l + a + h + t.getUint32(c * 4, !1) & 4294967295, a = o, o = n, n = Is(r, 30), r = i, i = u;
    this._h0 = this._h0 + i & 4294967295, this._h1 = this._h1 + r & 4294967295, this._h2 = this._h2 + n & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
  }
};
Ha._bigBlock32 = new DataView(new ArrayBuffer(320));
var Wi = class extends ee {
  constructor() {
    super(), this._onDidChangeFile = this._register(new W()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidLogMessage = this._register(new W()), this.onDidLogMessage = this._onDidLogMessage.event, this._onDidWatchFail = this._register(new W()), this.onDidWatchFail = this._onDidWatchFail.event, this.correlatedWatchRequests = new Map(), this.nonCorrelatedWatchRequests = new Map(), this.suspendedWatchRequests = this._register(new r1()), this.suspendedWatchRequestsWithPolling = new Set(), this.updateWatchersDelayer = this._register(new Do(this.getUpdateWatchersDelay())), this.suspendedWatchRequestPollingInterval = 5007, this.joinWatch = new He(), this.verboseLogging = !1, this._register(this.onDidWatchFail(e => this.suspendWatchRequest({
      id: this.computeId(e),
      correlationId: this.isCorrelated(e) ? e.correlationId : void 0,
      path: e.path
    })));
  }
  isCorrelated(e) {
    return Ei(e);
  }
  computeId(e) {
    return this.isCorrelated(e) ? e.correlationId : Oa(e);
  }
  async watch(e) {
    this.joinWatch.isSettled || this.joinWatch.complete(), this.joinWatch = new He();
    try {
      this.correlatedWatchRequests.clear(), this.nonCorrelatedWatchRequests.clear();
      for (const t of e) this.isCorrelated(t) ? this.correlatedWatchRequests.set(t.correlationId, t) : this.nonCorrelatedWatchRequests.set(this.computeId(t), t);
      for (const [t] of this.suspendedWatchRequests) !this.nonCorrelatedWatchRequests.has(t) && !this.correlatedWatchRequests.has(t) && (this.suspendedWatchRequests.deleteAndDispose(t), this.suspendedWatchRequestsWithPolling.delete(t));
      return await this.updateWatchers(!1);
    } finally {
      this.joinWatch.complete();
    }
  }
  updateWatchers(e) {
    const t = [];
    for (const [s, i] of [...this.nonCorrelatedWatchRequests, ...this.correlatedWatchRequests]) this.suspendedWatchRequests.has(s) || t.push(i);
    return this.updateWatchersDelayer.trigger(() => this.doWatch(t), e ? this.getUpdateWatchersDelay() : 0).catch(s => Qe(s));
  }
  getUpdateWatchersDelay() {
    return 800;
  }
  isSuspended(e) {
    const t = this.computeId(e);
    return this.suspendedWatchRequestsWithPolling.has(t) ? "polling" : this.suspendedWatchRequests.has(t);
  }
  async suspendWatchRequest(e) {
    if (this.suspendedWatchRequests.has(e.id)) return;
    const t = new V();
    this.suspendedWatchRequests.set(e.id, t), await this.joinWatch.p, !t.isDisposed && (this.monitorSuspendedWatchRequest(e, t), this.updateWatchers(!0));
  }
  resumeWatchRequest(e) {
    this.suspendedWatchRequests.deleteAndDispose(e.id), this.suspendedWatchRequestsWithPolling.delete(e.id), this.updateWatchers(!1);
  }
  monitorSuspendedWatchRequest(e, t) {
    this.doMonitorWithExistingWatcher(e, t) ? (this.trace(`reusing an existing recursive watcher to monitor ${e.path}`), this.suspendedWatchRequestsWithPolling.delete(e.id)) : (this.doMonitorWithNodeJS(e, t), this.suspendedWatchRequestsWithPolling.add(e.id));
  }
  doMonitorWithExistingWatcher(e, t) {
    const s = this.recursiveWatcher?.subscribe(e.path, (i, r) => {
      t.isDisposed || (i ? this.monitorSuspendedWatchRequest(e, t) : r?.type === 1 && this.onMonitoredPathAdded(e));
    });
    return s ? (t.add(s), !0) : !1;
  }
  doMonitorWithNodeJS(e, t) {
    let s = !1;
    const i = (r, n) => {
      if (t.isDisposed) return;
      const o = this.isPathNotFound(r),
        a = this.isPathNotFound(n),
        l = s;
      s = o, !o && (a || l) && this.onMonitoredPathAdded(e);
    };
    this.trace(`starting fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
    try {
      Na(e.path, {
        persistent: !1,
        interval: this.suspendedWatchRequestPollingInterval
      }, i);
    } catch (r) {
      this.warn(`fs.watchFile() failed with error ${r} on path ${e.path} (correlationId: ${e.correlationId})`);
    }
    t.add(G(() => {
      this.trace(`stopping fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
      try {
        Fa(e.path, i);
      } catch (r) {
        this.warn(`fs.unwatchFile() failed with error ${r} on path ${e.path} (correlationId: ${e.correlationId})`);
      }
    }));
  }
  onMonitoredPathAdded(e) {
    this.trace(`detected ${e.path} exists again, resuming watcher (correlationId: ${e.correlationId})`);
    const t = {
      resource: U.file(e.path),
      type: 1,
      cId: e.correlationId
    };
    this._onDidChangeFile.fire([t]), this.traceEvent(t, e), this.resumeWatchRequest(e);
  }
  isPathNotFound(e) {
    return e.ctimeMs === 0 && e.ino === 0;
  }
  async stop() {
    this.suspendedWatchRequests.clearAndDisposeAll(), this.suspendedWatchRequestsWithPolling.clear();
  }
  traceEvent(e, t) {
    if (this.verboseLogging) {
      const s = ` >> normalized ${e.type === 1 ? "[ADDED]" : e.type === 2 ? "[DELETED]" : "[CHANGED]"} ${e.resource.fsPath}`;
      this.traceWithCorrelation(s, t);
    }
  }
  traceWithCorrelation(e, t) {
    this.verboseLogging && this.trace(`${e}${typeof t.correlationId == "number" ? ` <${t.correlationId}> ` : ""}`);
  }
  requestToString(e) {
    return `${e.path} (excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${Di(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"})`;
  }
  async setVerboseLogging(e) {
    this.verboseLogging = e;
  }
};
import * as xi from "fs";
async function Ts(e, t) {
  if (F) return e;
  const s = ls(e);
  if (e === s) return e;
  const i = (Rt(e) || e).toLowerCase();
  try {
    if (t?.isCancellationRequested) return null;
    const n = (await We.readdir(s)).filter(o => o.toLowerCase() === i);
    if (n.length === 1) {
      const o = await Ts(s, t);
      if (o) return te(o, n[0]);
    } else if (n.length > 1) {
      const o = n.indexOf(i);
      if (o >= 0) {
        const a = await Ts(s, t);
        if (a) return te(a, n[o]);
      }
    }
  } catch {}
  return null;
}
async function $i(e) {
  try {
    return await We.realpath(e);
  } catch {
    const s = ja(e);
    return await xi.promises.access(s, xi.constants.R_OK), s;
  }
}
function ja(e) {
  return Sn(Dt(e), se);
}
function Ka({
  excludes: e,
  roots: t,
  windowsPaths: s = Y
}) {
  const i = s ? q : D,
    r = s || !F,
    n = a => s ? a.replace(/\//g, "\\") : a,
    o = t.map(n);
  return e.map(a => {
    if (!i.isAbsolute(a)) return a;
    const l = n(a);
    for (const h of o) if (l.length > h.length && ie(l, h, r, i.sep)) {
      const u = a.substring(h.length).replace(/^[\\/]+/, "");
      if (u) return s ? u.replace(/\\/g, "/") : u;
    }
    return a;
  });
}
function qi({
  path: e,
  root: t,
  parcelIgnore: s
}) {
  for (const i of s) {
    const r = i.endsWith("/**") ? i.slice(0, -3) : i;
    if (r.includes("*") || r.includes("?") || r.includes("{")) continue;
    const n = y1(r) ? r : te(t, r);
    if (ie(e, n, !F)) return !0;
  }
  return !1;
}