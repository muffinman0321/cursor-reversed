function Sl(e) {
  let t;
  for (let i = 0; i < e.length; i++) {
    const s = e.charCodeAt(i);
    s === 35 || s === 63 ? (t === void 0 && (t = e.substr(0, i)), t += on[s]) : t !== void 0 && (t += e[i]);
  }
  return t !== void 0 ? t : e;
}
function Ei(e, t) {
  let i;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? i = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? i = e.path.substr(1) : i = e.path[1].toLowerCase() + e.path.substr(2) : i = e.path, N && (i = i.replace(/\//g, "\\")), i;
}
function fs(e, t) {
  const i = t ? Sl : an;
  let s = "",
    {
      scheme: r,
      authority: n,
      path: o,
      query: a,
      fragment: l
    } = e;
  if (r && (s += r, s += ":"), (n || r === "file") && (s += Se, s += Se), n) {
    let c = n.indexOf("@");
    if (c !== -1) {
      const h = n.substr(0, c);
      n = n.substr(c + 1), c = h.lastIndexOf(":"), c === -1 ? s += i(h, !1, !1) : (s += i(h.substr(0, c), !1, !1), s += ":", s += i(h.substr(c + 1), !1, !0)), s += "@";
    }
    n = n.toLowerCase(), c = n.lastIndexOf(":"), c === -1 ? s += i(n, !1, !0) : (s += i(n.substr(0, c), !1, !0), s += n.substr(c));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const c = o.charCodeAt(1);
      c >= 65 && c <= 90 && (o = `/${String.fromCharCode(c + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const c = o.charCodeAt(0);
      c >= 65 && c <= 90 && (o = `${String.fromCharCode(c + 32)}:${o.substr(2)}`);
    }
    s += i(o, !0, !1);
  }
  return a && (s += "?", s += i(a, !1, !1)), l && (s += "#", s += t ? l : an(l, !1, !1)), s;
}
function ln(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + ln(e.substr(3)) : e;
  }
}
var cn = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function Si(e) {
  return e.match(cn) ? e.replace(cn, t => ln(t)) : e;
}
var kl = new class {
  transformIncoming(e) {
    return e;
  }
  transformOutgoing(e) {
    return e;
  }
  transformOutgoingURI(e) {
    return e;
  }
  transformOutgoingScheme(e) {
    return e;
  }
}();
p(), p(), p(), p();
function Ge(e) {
  return e === 47 || e === 92;
}
function hn(e) {
  return e.replace(/[\\/]/g, W.sep);
}
function Ll(e) {
  return e.indexOf("/") === -1 && (e = hn(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function un(e, t = W.sep) {
  if (!e) return "";
  const i = e.length,
    s = e.charCodeAt(0);
  if (Ge(s)) {
    if (Ge(e.charCodeAt(1)) && !Ge(e.charCodeAt(2))) {
      let n = 3;
      const o = n;
      for (; n < i && !Ge(e.charCodeAt(n)); n++);
      if (o !== n && !Ge(e.charCodeAt(n + 1))) {
        for (n += 1; n < i; n++) if (Ge(e.charCodeAt(n))) return e.slice(0, n + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (dn(s) && e.charCodeAt(1) === 58) return Ge(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let r = e.indexOf("://");
  if (r !== -1) {
    for (r += 3; r < i; r++) if (Ge(e.charCodeAt(r))) return e.slice(0, r + 1);
  }
  return "";
}
function xl(e, t, i) {
  return i === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : i === 1 ? !0 : e.charCodeAt(i - 1) !== t.charCodeAt(i - 1) ? !1 : e.startsWith(t);
}
function Il(e, t, i) {
  for (let s = 0; s < i; s++) {
    let r = e.charCodeAt(s),
      n = t.charCodeAt(s);
    if (r !== n) {
      if (r >= 128 || n >= 128) return Ft(e, t, s, i, s, i) === 0;
      if (r >= 97 && r <= 122 && (r -= 32), n >= 97 && n <= 122 && (n -= 32), r !== n) return !1;
    }
  }
  return !0;
}
function _s(e, t, i, s = yi) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const r = e.length,
    n = t.length;
  if (n > r) return !1;
  const o = s.charCodeAt(0),
    a = t.charCodeAt(n - 1) === o;
  if (n < r && !a && e.charCodeAt(n) !== o) return !1;
  if (i) {
    if (!Il(e, t, n)) return !1;
  } else if (!xl(e, t, n)) return !1;
  return n === r || a ? !0 : e.charCodeAt(n) === o;
}
function dn(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function Dl(e) {
  const t = Ot(e);
  return N ? e.length > 3 ? !1 : Rl(t) && (e.length === 2 || t.charCodeAt(2) === 92) : t === W.sep;
}
function Rl(e, t = N) {
  return t ? dn(e.charCodeAt(0)) && e.charCodeAt(1) === 58 : !1;
}
var Tl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  Al = "BDEFGHIJKMOQRSTUVWXYZbdefghijkmoqrstuvwxyz0123456789";
function Pl(e, t, i = 8) {
  let s = "";
  for (let n = 0; n < i; n++) {
    let o;
    n === 0 && N && !t && (i === 3 || i === 4) ? o = Al : o = Tl, s += o.charAt(Math.floor(Math.random() * o.length));
  }
  let r;
  return t ? r = `${t}-${s}` : r = s, e ? O(e, r) : r;
}
function Pe(e) {
  return Ei(e, !0);
}
var ps = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, i = !1) {
      return e === t ? 0 : us(this.getComparisonKey(e, i), this.getComparisonKey(t, i));
    }
    isEqual(e, t, i = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, i) === this.getComparisonKey(t, i);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, i = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === se.file) return _s(Pe(e), Pe(t), this._ignorePathCasing(e)) && e.query === t.query && (i || e.fragment === t.fragment);
        if (fn(e.authority, t.authority)) return _s(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (i || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return H.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return Ml(e) || e.authority;
    }
    basename(e) {
      return W.basename(e.path);
    }
    extname(e) {
      return W.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === se.file ? t = H.file(Ut(Pe(e))).path : (t = W.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === se.file ? t = H.file(Ot(Pe(e))).path : t = W.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !fn(e.authority, t.authority)) return;
      if (e.scheme === se.file) {
        const r = C1(Pe(e), Pe(t));
        return N ? hn(r) : r;
      }
      let i = e.path || "/";
      const s = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let r = 0;
        for (const n = Math.min(i.length, s.length); r < n && !(i.charCodeAt(r) !== s.charCodeAt(r) && i.charAt(r).toLowerCase() !== s.charAt(r).toLowerCase()); r++);
        i = s.substr(0, r) + i.substr(r);
      }
      return W.relative(i, s);
    }
    resolvePath(e, t) {
      if (e.scheme === se.file) {
        const i = H.file(gi(Pe(e), t));
        return e.with({
          authority: i.authority,
          path: i.path
        });
      }
      return t = Ll(t), e.with({
        path: W.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && Q1(e, t);
    }
    hasTrailingPathSeparator(e, t = yi) {
      if (e.scheme === se.file) {
        const i = Pe(e);
        return i.length > un(i).length && i[i.length - 1] === t;
      } else {
        const i = e.path;
        return i.length > 1 && i.charCodeAt(i.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = yi) {
      return _n(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = yi) {
      let i = !1;
      if (e.scheme === se.file) {
        const s = Pe(e);
        i = s !== void 0 && s.length === un(s).length && s[s.length - 1] === t;
      } else {
        t = "/";
        const s = e.path;
        i = s.length === 1 && s.charCodeAt(s.length - 1) === 47;
      }
      return !i && !_n(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  $ = new ps(() => !1),
  Cl = new ps(e => e.scheme === se.file ? !pt : !0),
  $u = new ps(e => !0),
  Hu = $.isEqual.bind($),
  qu = $.isEqualOrParent.bind($),
  Wu = $.getComparisonKey.bind($),
  Gu = $.basenameOrAuthority.bind($),
  Ml = $.basename.bind($),
  zu = $.extname.bind($),
  Vu = $.dirname.bind($),
  ke = $.joinPath.bind($),
  Ku = $.normalizePath.bind($),
  ju = $.relativePath.bind($),
  Xu = $.resolvePath.bind($),
  Yu = $.isAbsolutePath.bind($),
  fn = $.isEqualAuthority.bind($),
  _n = $.hasTrailingPathSeparator.bind($),
  Qu = $.removeTrailingPathSeparator.bind($),
  Ju = $.addTrailingPathSeparator.bind($),
  pn;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(i) {
    const s = new Map();
    i.path.substring(i.path.indexOf(";") + 1, i.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, l] = o.split(":");
      a && l && s.set(a, l);
    });
    const n = i.path.substring(0, i.path.indexOf(";"));
    return n && s.set(e.META_DATA_MIME, n), s;
  }
  e.parseMetaData = t;
})(pn || (pn = {})), p();
var Zu = Symbol("MicrotaskDelay");
function ms(e) {
  const t = new hs(),
    i = e(t.token);
  let s = !1;
  const r = new Promise((n, o) => {
    const a = t.token.onCancellationRequested(() => {
      s = !0, a.dispose(), o(new $e());
    });
    Promise.resolve(i).then(l => {
      a.dispose(), t.dispose(), s ? Va(l) && l.dispose() : n(l);
    }, l => {
      a.dispose(), t.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(n, o) {
      return r.then(n, o);
    }
    catch(n) {
      return this.then(void 0, n);
    }
    finally(n) {
      return r.finally(n);
    }
  }();
}
var Ol = class {
    constructor() {
      this._isOpen = !1, this._promise = new Promise((e, t) => {
        this._completePromise = e;
      });
    }
    isOpen() {
      return this._isOpen;
    }
    open() {
      this._isOpen = !0, this._completePromise(!0);
    }
    wait() {
      return this._promise;
    }
  },
  Ul = class extends Ol {
    constructor(e) {
      super(), this._timeout = setTimeout(() => this.open(), e);
    }
    open() {
      clearTimeout(this._timeout), super.open();
    }
  };
function ze(e, t) {
  return t ? new Promise((i, s) => {
    const r = setTimeout(() => {
        n.dispose(), i();
      }, e),
      n = t.onCancellationRequested(() => {
        clearTimeout(r), n.dispose(), s(new $e());
      });
  }) : ms(i => ze(e, i));
}
function mn(e, t = 0, i) {
  const s = setTimeout(() => {
      e(), i && r.dispose();
    }, t),
    r = _e(() => {
      clearTimeout(s), i?.delete(r);
    });
  return i?.add(r), r;
}
var Nl = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new k();
    }
    whenIdle() {
      return this.size > 0 ? Z.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((t, i) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: i
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        const e = this.outstandingPromises.shift();
        this.runningPromises++;
        const t = e.factory();
        t.then(e.c, e.e), t.then(() => this.consumed(), () => this.consumed());
      }
    }
    consumed() {
      this._isDisposed || (this.runningPromises--, --this._size === 0 && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
    }
    clear() {
      if (this._isDisposed) throw new Error("Object has been disposed");
      this.outstandingPromises.length = 0, this._size = this.runningPromises;
    }
    dispose() {
      this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
    }
  },
  gn = class extends Nl {
    constructor() {
      super(1);
    }
  },
  Fl = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new $l();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, t = $) {
      const i = t.getComparisonKey(e);
      return this.queues.get(i)?.size ?? 0;
    }
    queueFor(e, t, i = $) {
      if (this._isDisposed) return t();
      const s = i.getComparisonKey(e);
      let r = this.queues.get(s);
      if (!r) {
        r = new gn();
        const n = this.drainListenerCount++,
          o = Z.once(r.onDrained)(() => {
            r?.dispose(), this.queues.delete(s), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(n), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new Xa()), this.drainListeners.set(n, o), this.queues.set(s, r);
      }
      return r.queue(t);
    }
    onDidQueueDrain() {
      this.isDrained() && this.releaseDrainers();
    }
    releaseDrainers() {
      for (const e of this.drainers) e.complete();
      this.drainers.clear();
    }
    dispose() {
      this._isDisposed = !0;
      for (const [, e] of this.queues) e.dispose();
      this.queues.clear(), this.releaseDrainers(), this.drainListeners?.dispose(), this.drainListeners = void 0;
    }
  },
  gs = class {
    constructor(e, t) {
      this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
    }
    schedule(e = this.timeout) {
      this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
    }
    get delay() {
      return this.timeout;
    }
    set delay(e) {
      this.timeout = e;
    }
    isScheduled() {
      return this.timeoutToken !== -1;
    }
    flush() {
      this.isScheduled() && (this.cancel(), this.doRun());
    }
    onTimeout() {
      this.timeoutToken = -1, this.runner && this.doRun();
    }
    doRun() {
      this.runner?.();
    }
  },
  vn = class {
    constructor(e, t) {
      t % 1e3 !== 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${t}ms is not a multiple of 1000ms.`), this.runner = e, this.timeout = t, this.counter = 0, this.intervalToken = -1, this.intervalHandler = this.onInterval.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearInterval(this.intervalToken), this.intervalToken = -1);
    }
    schedule(e = this.timeout) {
      e % 1e3 !== 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${e}ms is not a multiple of 1000ms.`), this.cancel(), this.counter = Math.ceil(e / 1e3), this.intervalToken = setInterval(this.intervalHandler, 1e3);
    }
    isScheduled() {
      return this.intervalToken !== -1;
    }
    onInterval() {
      this.counter--, !(this.counter > 0) && (clearInterval(this.intervalToken), this.intervalToken = -1, this.runner?.());
    }
  },
  Bl,
  vs;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? vs = (e, t, i) => {
    b1(() => {
      if (s) return;
      const r = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, r - Date.now());
        }
      }));
    });
    let s = !1;
    return {
      dispose() {
        s || (s = !0);
      }
    };
  } : vs = (e, t, i) => {
    const s = e.requestIdleCallback(t, typeof i == "number" ? {
      timeout: i
    } : void 0);
    let r = !1;
    return {
      dispose() {
        r || (r = !0, e.cancelIdleCallback(s));
      }
    };
  }, Bl = (e, t) => vs(globalThis, e, t);
})();
var $l = class Wo {
    static fromPromise(t) {
      const i = new Wo();
      return i.settleWith(t), i;
    }
    get isRejected() {
      return this.outcome?.outcome === 1;
    }
    get isResolved() {
      return this.outcome?.outcome === 0;
    }
    get isSettled() {
      return !!this.outcome;
    }
    get value() {
      return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
    }
    constructor() {
      this.p = new Promise((t, i) => {
        this.completeCallback = t, this.errorCallback = i;
      });
    }
    complete(t) {
      return new Promise(i => {
        this.completeCallback(t), this.outcome = {
          outcome: 0,
          value: t
        }, i();
      });
    }
    error(t) {
      return new Promise(i => {
        this.errorCallback(t), this.outcome = {
          outcome: 1,
          value: t
        }, i();
      });
    }
    settleWith(t) {
      return t.then(i => this.complete(i), i => this.error(i));
    }
    cancel() {
      return this.error(new $e());
    }
  },
  ys;
(e => {
  async function t(s) {
    let r;
    const n = await Promise.all(s.map(o => o.then(a => a, a => {
      r || (r = a);
    })));
    if (typeof r < "u") throw r;
    return n;
  }
  e.settled = t;
  function i(s) {
    return new Promise(async (r, n) => {
      try {
        await s(r, n);
      } catch (o) {
        n(o);
      }
    });
  }
  e.withAsyncBody = i;
})(ys || (ys = {}));
var yn = class we {
  static fromArray(t) {
    return new we(i => {
      i.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new we(async i => {
      i.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new we(async i => {
      await Promise.all(t.map(async s => i.emitOne(await s)));
    });
  }
  static merge(t) {
    return new we(async i => {
      await Promise.all(t.map(async s => {
        for await (const r of s) i.emitOne(r);
      }));
    });
  }
  constructor(t, i) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = i, this._onStateChanged = new k(), queueMicrotask(async () => {
      const s = {
        emitOne: r => this.emitOne(r),
        emitMany: r => this.emitMany(r),
        reject: r => this.reject(r)
      };
      try {
        await Promise.resolve(t(s)), this.resolve();
      } catch (r) {
        this.reject(r);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Z.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(t, i) {
    return new we(async s => {
      for await (const r of t) s.emitOne(i(r));
    });
  }
  map(t) {
    return we.map(this, t);
  }
  static filter(t, i) {
    return new we(async s => {
      for await (const r of t) i(r) && s.emitOne(r);
    });
  }
  filter(t) {
    return we.filter(this, t);
  }
  static coalesce(t) {
    return we.filter(t, i => !!i);
  }
  coalesce() {
    return we.coalesce(this);
  }
  static async toPromise(t) {
    const i = [];
    for await (const s of t) i.push(s);
    return i;
  }
  toPromise() {
    return we.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
yn.EMPTY = yn.fromArray([]), p(), p();
function wn(e) {
  return (t, i, s) => {
    let r = null,
      n = null;
    if (typeof s.value == "function" ? (r = "value", n = s.value) : typeof s.get == "function" && (r = "get", n = s.get), !n || typeof i == "symbol") throw new Error("not supported");
    s[r] = e(n, i);
  };
}
function q(e, t, i) {
  let s = null,
    r = null;
  if (typeof i.value == "function" ? (s = "value", r = i.value, r.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof i.get == "function" && (s = "get", r = i.get), !r) throw new Error("not supported");
  const n = `$memoize$${t}`;
  i[s] = function (...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: r.apply(this, o)
    }), this[n];
  };
}
function bn(e, t, i) {
  return wn((s, r) => {
    const n = `$debounce$${r}`,
      o = `$debounce$result$${r}`;
    return function (...a) {
      this[o] || (this[o] = i ? i() : void 0), clearTimeout(this[n]), t && (this[o] = t(this[o], ...a), a = [this[o]]), this[n] = setTimeout(() => {
        s.apply(this, a), this[o] = i ? i() : void 0;
      }, e);
    };
  });
}
function Hl(e, t, i) {
  return wn((s, r) => {
    const n = `$throttle$timer$${r}`,
      o = `$throttle$result$${r}`,
      a = `$throttle$lastRun$${r}`,
      l = `$throttle$pending$${r}`;
    return function (...c) {
      if (this[o] || (this[o] = i ? i() : void 0), (this[a] === null || this[a] === void 0) && (this[a] = -Number.MAX_VALUE), t && (this[o] = t(this[o], ...c)), this[l]) return;
      const h = this[a] + e;
      h <= Date.now() ? (this[a] = Date.now(), s.apply(this, [this[o]]), this[o] = i ? i() : void 0) : (this[l] = !0, this[n] = setTimeout(() => {
        this[l] = !1, this[a] = Date.now(), s.apply(this, [this[o]]), this[o] = i ? i() : void 0;
      }, h - Date.now()));
    };
  });
}
p();
var ql = Object.prototype.hasOwnProperty;
function ki(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return H.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let i = 0; i < e.length; ++i) {
    const s = e[i];
    if (s !== null && typeof s == "object") {
      const r = ki(s, t + 1);
      r !== s && (e[i] = r);
    }
  } else {
    if (e instanceof de || e instanceof Uint8Array) return e;
    for (const i in e) if (ql.call(e, i)) {
      const s = e[i];
      if (s !== null && typeof s == "object") {
        const r = ki(s, t + 1);
        r !== s && (e[i] = r);
      }
    }
  }
  return e;
}
var En = 50,
  Sn = !1,
  kn;
function Ze(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function $t(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function et(e) {
  let t = 0;
  for (let i = 0;; i += 7) {
    const s = e.readUInt8();
    if (t |= (s & 127) << i, !(s & 128)) return t;
  }
}
function tt(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let i = t & 127;
    t = t >>> 7, t > 0 && (i |= 128), e.writeUInt8(i);
  } while (t !== 0);
}
var ws = class {
    constructor(e) {
      this.buffer = e, this.pos = 0;
    }
    read(e) {
      const t = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += t.byteLength, t;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  Ln = 4 * 1024,
  Wl = 512 * 1024,
  Gl = 64 * 1024,
  Ht,
  xn = de.alloc(0),
  In = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Ht ? (this.data = Ht, Ht = void 0) : this.data = de.alloc(Ln);
    }
    get buffer() {
      if (!this.fragments) {
        const e = de.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), de.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let i = Math.max(this.data.byteLength * 2, Ln);
      for (; i < t;) i *= 2;
      const s = de.alloc(i);
      this.length > 0 && s.set(this.data.slice(0, this.length), 0), this.data = s;
    }
    flushSegment() {
      this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
    }
    write(e) {
      this.ensureCapacity(e.byteLength), this.data.set(e, this.length), this.length += e.byteLength, this.totalLength += e.byteLength;
    }
    writeUInt8(e) {
      this.ensureCapacity(1), this.data.buffer[this.length++] = e, this.totalLength++;
    }
    writeReference(e) {
      if (e.byteLength < Gl) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !Ht && this.data.byteLength <= Wl && this.data !== xn && (Ht = this.data), this.data = xn, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  Dn = typeof Buffer < "u",
  zl = 64 * 1024,
  Vl = 8;
function Kl(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof de || e instanceof Uint8Array || Dn && Buffer.isBuffer(e));
}
function jl(e) {
  if (e.length < Vl) return !1;
  for (let t = 0; t < e.length; t++) if (!Kl(e[t])) return !1;
  return !0;
}
function bs(e, t) {
  if (t.length >= zl) {
    const i = de.fromString(t);
    tt(e, i.byteLength), e.writeReference(i);
    return;
  }
  de.withPooledString(t, i => {
    tt(e, i.byteLength), e.write(i);
  });
}
function qt(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), bs(e, t);else if (Dn && Buffer.isBuffer(t)) e.writeUInt8(2), tt(e, t.byteLength), e.writeReference(de.wrap(t));else if (t instanceof de) e.writeUInt8(3), tt(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (jl(t)) {
      const i = JSON.stringify(t);
      e.writeUInt8(5), bs(e, i);
      return;
    }
    e.writeUInt8(4), tt(e, t.length);
    for (const i of t) qt(e, i);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), tt(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), tt(e, t.length), e.writeReference(de.wrap(t));else {
    const i = JSON.stringify(t);
    e.writeUInt8(5), bs(e, i);
  }
}
function yt(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(et(e)).toString();
    case 2:
      return e.read(et(e)).buffer;
    case 3:
      return e.read(et(e));
    case 7:
      return e.read(et(e)).buffer;
    case 4:
      {
        const i = et(e),
          s = [];
        for (let r = 0; r < i; r++) s.push(yt(e));
        return s;
      }
    case 5:
      return JSON.parse(e.read(et(e)).toString());
    case 6:
      return et(e);
  }
}