var q4 = class {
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
        i = this._value.charCodeAt(this._pos);
      return t - i;
    }
    value() {
      return this._value[this._pos];
    }
  },
  K4 = class {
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
      return this._caseSensitive ? io(e, this._value, 0, e.length, this._from, this._to) : Vi(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  au = class {
    constructor(e = !0, t = !0) {
      this._splitOnBackslash = e, this._caseSensitive = t;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
        const i = this._value.charCodeAt(t);
        if (!(i === 47 || this._splitOnBackslash && i === 92)) break;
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
      return this._caseSensitive ? io(e, this._value, 0, e.length, this._from, this._to) : Vi(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  Y4 = class {
    constructor(e, t) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new au(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return uc(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return uc(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return to(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return to(e, this._value.fragment);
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
  lu = class tl {
    static wrap(t) {
      return t === void 0 ? tl.Val : t;
    }
    static unwrap(t) {
      return t === tl.Val ? void 0 : t;
    }
  };
lu.Val = Symbol("undefined_placeholder");
var Ei = lu,
  gr = class {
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
  ka = class an {
    static forUris(t = () => !1, i = () => !1) {
      return new an(new Y4(t, i));
    }
    static forPaths(t = !1) {
      return new an(new au(void 0, !t));
    }
    static forStrings() {
      return new an(new q4());
    }
    static forConfigKeys() {
      return new an(new K4());
    }
    constructor(t) {
      this._iter = t;
    }
    clear() {
      this._root = void 0;
    }
    fill(t, i) {
      if (i) {
        const s = i.slice(0);
        Il(s);
        for (const n of s) this.set(n, t);
      } else {
        const s = t.slice(0);
        Il(s);
        for (const n of s) this.set(n[0], n[1]);
      }
    }
    set(t, i) {
      const s = this._iter.reset(t);
      let n;
      this._root || (this._root = new gr(), this._root.segment = s.value());
      const r = [];
      for (n = this._root;;) {
        const a = s.cmp(n.segment);
        if (a > 0) n.left || (n.left = new gr(), n.left.segment = s.value()), r.push([-1, n]), n = n.left;else if (a < 0) n.right || (n.right = new gr(), n.right.segment = s.value()), r.push([1, n]), n = n.right;else if (s.hasNext()) s.next(), n.mid || (n.mid = new gr(), n.mid.segment = s.value()), r.push([0, n]), n = n.mid;else break;
      }
      const o = Ei.unwrap(n.value);
      n.value = Ei.wrap(i), n.key = t;
      for (let a = r.length - 1; a >= 0; a--) {
        const c = r[a][1];
        c.updateHeight();
        const h = c.balanceFactor();
        if (h < -1 || h > 1) {
          const d = r[a][0],
            u = r[a + 1][0];
          if (d === 1 && u === 1) r[a][1] = c.rotateLeft();else if (d === -1 && u === -1) r[a][1] = c.rotateRight();else if (d === 1 && u === -1) c.right = r[a + 1][1] = r[a + 1][1].rotateRight(), r[a][1] = c.rotateLeft();else if (d === -1 && u === 1) c.left = r[a + 1][1] = r[a + 1][1].rotateLeft(), r[a][1] = c.rotateRight();else throw new Error();
          if (a > 0) switch (r[a - 1][0]) {
            case -1:
              r[a - 1][1].left = r[a][1];
              break;
            case 1:
              r[a - 1][1].right = r[a][1];
              break;
            case 0:
              r[a - 1][1].mid = r[a][1];
              break;
          } else this._root = r[0][1];
        }
      }
      return o;
    }
    get(t) {
      return Ei.unwrap(this._getNode(t)?.value);
    }
    _getNode(t) {
      const i = this._iter.reset(t);
      let s = this._root;
      for (; s;) {
        const n = i.cmp(s.segment);
        if (n > 0) s = s.left;else if (n < 0) s = s.right;else if (i.hasNext()) i.next(), s = s.mid;else break;
      }
      return s;
    }
    has(t) {
      const i = this._getNode(t);
      return !(i?.value === void 0 && i?.mid === void 0);
    }
    delete(t) {
      return this._delete(t, !1);
    }
    deleteSuperstr(t) {
      return this._delete(t, !0);
    }
    _delete(t, i) {
      const s = this._iter.reset(t),
        n = [];
      let r = this._root;
      for (; r;) {
        const o = s.cmp(r.segment);
        if (o > 0) n.push([-1, r]), r = r.left;else if (o < 0) n.push([1, r]), r = r.right;else if (s.hasNext()) s.next(), n.push([0, r]), r = r.mid;else break;
      }
      if (r) {
        if (i ? (r.left = void 0, r.mid = void 0, r.right = void 0, r.height = 1) : (r.key = void 0, r.value = void 0), !r.mid && !r.value) if (r.left && r.right) {
          const o = this._min(r.right);
          if (o.key) {
            const {
              key: a,
              value: c,
              segment: h
            } = o;
            this._delete(o.key, !1), r.key = a, r.value = c, r.segment = h;
          }
        } else {
          const o = r.left ?? r.right;
          if (n.length > 0) {
            const [a, c] = n[n.length - 1];
            switch (a) {
              case -1:
                c.left = o;
                break;
              case 0:
                c.mid = o;
                break;
              case 1:
                c.right = o;
                break;
            }
          } else this._root = o;
        }
        for (let o = n.length - 1; o >= 0; o--) {
          const a = n[o][1];
          a.updateHeight();
          const c = a.balanceFactor();
          if (c > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), n[o][1] = a.rotateLeft()) : c < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), n[o][1] = a.rotateRight()), o > 0) switch (n[o - 1][0]) {
            case -1:
              n[o - 1][1].left = n[o][1];
              break;
            case 1:
              n[o - 1][1].right = n[o][1];
              break;
            case 0:
              n[o - 1][1].mid = n[o][1];
              break;
          } else this._root = n[0][1];
        }
      }
    }
    _min(t) {
      for (; t.left;) t = t.left;
      return t;
    }
    findSubstr(t) {
      const i = this._iter.reset(t);
      let s = this._root,
        n;
      for (; s;) {
        const r = i.cmp(s.segment);
        if (r > 0) s = s.left;else if (r < 0) s = s.right;else if (i.hasNext()) i.next(), n = Ei.unwrap(s.value) || n, s = s.mid;else break;
      }
      return s && Ei.unwrap(s.value) || n;
    }
    findSuperstr(t) {
      return this._findSuperstrOrElement(t, !1);
    }
    _findSuperstrOrElement(t, i) {
      const s = this._iter.reset(t);
      let n = this._root;
      for (; n;) {
        const r = s.cmp(n.segment);
        if (r > 0) n = n.left;else if (r < 0) n = n.right;else if (s.hasNext()) s.next(), n = n.mid;else return n.mid ? this._entries(n.mid) : i ? Ei.unwrap(n.value) : void 0;
      }
    }
    hasElementOrSubtree(t) {
      return this._findSuperstrOrElement(t, !0) !== void 0;
    }
    forEach(t) {
      for (const [i, s] of this) t(s, i);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(t) {
      const i = [];
      return this._dfsEntries(t, i), i[Symbol.iterator]();
    }
    _dfsEntries(t, i) {
      t && (t.left && this._dfsEntries(t.left, i), t.value !== void 0 && i.push([t.key, Ei.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, i), t.right && this._dfsEntries(t.right, i));
    }
    _isBalanced() {
      const t = i => {
        if (!i) return !0;
        const s = i.balanceFactor();
        return s < -1 || s > 1 ? !1 : t(i.left) && t(i.right);
      };
      return t(this._root);
    }
  },
  Eb = fr("fileService"),
  j4 = 4,
  kb = 2 * j4,
  X4 = class _r {
    constructor(t, i) {
      this.ignorePathCasing = i, this.correlationId = void 0, this.added = new rt(() => {
        const s = ka.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawAdded.map(n => [n, !0])), s;
      }), this.updated = new rt(() => {
        const s = ka.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawUpdated.map(n => [n, !0])), s;
      }), this.deleted = new rt(() => {
        const s = ka.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawDeleted.map(n => [n, !0])), s;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const s of t) {
        switch (s.type) {
          case 1:
            this.rawAdded.push(s.resource);
            break;
          case 0:
            this.rawUpdated.push(s.resource);
            break;
          case 2:
            this.rawDeleted.push(s.resource);
            break;
        }
        this.correlationId !== _r.MIXED_CORRELATION && (typeof s.cId == "number" ? this.correlationId === void 0 ? this.correlationId = s.cId : this.correlationId !== s.cId && (this.correlationId = _r.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = _r.MIXED_CORRELATION));
      }
    }
    contains(t, ...i) {
      return this.doContains(t, {
        includeChildren: !1
      }, ...i);
    }
    affects(t, ...i) {
      return this.doContains(t, {
        includeChildren: !0
      }, ...i);
    }
    doContains(t, i, ...s) {
      if (!t) return !1;
      const n = s.length > 0;
      return !!((!n || s.includes(1)) && (this.added.value.get(t) || i.includeChildren && this.added.value.findSuperstr(t)) || (!n || s.includes(0)) && (this.updated.value.get(t) || i.includeChildren && this.updated.value.findSuperstr(t)) || (!n || s.includes(2)) && (this.deleted.value.findSubstr(t) || i.includeChildren && this.deleted.value.findSuperstr(t)));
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
X4.MIXED_CORRELATION = null;
var pt = class Bt {
  static formatSize(t) {
    return Or(t) || (t = 0), t < Bt.KB ? W(2024, null, t.toFixed(0)) : t < Bt.MB ? W(2025, null, (t / Bt.KB).toFixed(2)) : t < Bt.GB ? W(2026, null, (t / Bt.MB).toFixed(2)) : t < Bt.TB ? W(2027, null, (t / Bt.GB).toFixed(2)) : W(2028, null, (t / Bt.TB).toFixed(2));
  }
};
pt.KB = 1024, pt.MB = pt.KB * pt.KB, pt.GB = pt.MB * pt.KB, pt.TB = pt.GB * pt.KB;
var Ta = pt,
  cu = 50,
  hu = !1,
  du;
function ki(e) {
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
function Zs(e) {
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
function Ti(e) {
  let t = 0;
  for (let i = 0;; i += 7) {
    const s = e.readUInt8();
    if (t |= (s & 127) << i, !(s & 128)) return t;
  }
}
function Ai(e, t) {
  if (t === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let i = t & 127;
    t = t >>> 7, t > 0 && (i |= 128), e.writeUInt8(i);
  } while (t !== 0);
}
var uu = class {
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
  fu = 4 * 1024,
  Z4 = 512 * 1024,
  Q4 = 64 * 1024,
  Qs,
  pu = Je.alloc(0),
  Aa = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, Qs ? (this.data = Qs, Qs = void 0) : this.data = Je.alloc(fu);
    }
    get buffer() {
      if (!this.fragments) {
        const e = Je.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), Je.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const t = this.length + e;
      if (t <= this.data.byteLength) return;
      let i = Math.max(this.data.byteLength * 2, fu);
      for (; i < t;) i *= 2;
      const s = Je.alloc(i);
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
      if (e.byteLength < Q4) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !Qs && this.data.byteLength <= Z4 && this.data !== pu && (Qs = this.data), this.data = pu, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  gu = typeof Buffer < "u",
  J4 = 64 * 1024,
  e5 = 8;
function t5(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof Je || e instanceof Uint8Array || gu && Buffer.isBuffer(e));
}
function i5(e) {
  if (e.length < e5) return !1;
  for (let t = 0; t < e.length; t++) if (!t5(e[t])) return !1;
  return !0;
}
function xa(e, t) {
  if (t.length >= J4) {
    const i = Je.fromString(t);
    Ai(e, i.byteLength), e.writeReference(i);
    return;
  }
  Je.withPooledString(t, i => {
    Ai(e, i.byteLength), e.write(i);
  });
}
function ls(e, t) {
  if (typeof t > "u") e.writeUInt8(0);else if (typeof t == "string") e.writeUInt8(1), xa(e, t);else if (gu && Buffer.isBuffer(t)) e.writeUInt8(2), Ai(e, t.byteLength), e.writeReference(Je.wrap(t));else if (t instanceof Je) e.writeUInt8(3), Ai(e, t.byteLength), e.writeReference(t);else if (Array.isArray(t)) {
    if (i5(t)) {
      const i = JSON.stringify(t);
      e.writeUInt8(5), xa(e, i);
      return;
    }
    e.writeUInt8(4), Ai(e, t.length);
    for (const i of t) ls(e, i);
  } else if (typeof t == "number" && (t | 0) === t) e.writeUInt8(6), Ai(e, t);else if (t instanceof Uint8Array) e.writeUInt8(7), Ai(e, t.length), e.writeReference(Je.wrap(t));else {
    const i = JSON.stringify(t);
    e.writeUInt8(5), xa(e, i);
  }
}
function Js(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(Ti(e)).toString();
    case 2:
      return e.read(Ti(e)).buffer;
    case 3:
      return e.read(Ti(e));
    case 7:
      return e.read(Ti(e)).buffer;
    case 4:
      {
        const i = Ti(e),
          s = [];
        for (let n = 0; n < i; n++) s.push(Js(e));
        return s;
      }
    case 5:
      return JSON.parse(e.read(Ti(e)).toString());
    case 6:
      return Ti(e);
  }
}
var s5 = class {
    constructor(e, t, i = null, s = 1e3) {
      this.protocol = e, this.ctx = t, this.logger = i, this.timeoutDelay = s, this.channels = new Map(), this.activeRequests = new Map(), this.protocolListener = new De(), this.pendingRequests = new Map(), this.protocolListener.value = this.protocol.onMessage(n => this.onRawMessage(n)), this.sendResponse({
        type: 200
      });
    }
    registerChannel(e, t) {
      this.channels.set(e, t), setTimeout(() => this.flushPendingRequests(e), 0);
    }
    sendResponse(e) {
      switch (e.type) {
        case 200:
          {
            const t = this.send([e.type]);
            this.logger?.logOutgoing(t, 0, 1, Zs(e.type));
            return;
          }
        case 201:
        case 202:
        case 204:
        case 203:
          {
            const t = this.send([e.type, e.id], e.data);
            this.logger?.logOutgoing(t, e.id, 1, Zs(e.type), e.data);
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new Aa();
      try {
        return ls(i, e), ls(i, t), this.sendBuffer(i.buffer);
      } finally {
        i.dispose();
      }
    }
    sendBuffer(e) {
      try {
        return this.protocol.send(e), e.byteLength;
      } catch {
        return 0;
      }
    }
    onRawMessage(e) {
      const t = new uu(e),
        i = hu,
        s = i ? performance.now() : 0,
        n = Js(t),
        r = n[0];
      if (r !== 100 && r !== 101 && r !== 102 && r !== 103) return;
      const o = Js(t);
      if (i) {
        const a = performance.now() - s;
        a > cu && du?.({
          durationMs: a,
          byteLength: e.byteLength,
          requestId: n[1] ?? 0,
          channelName: n[2],
          command: n[3],
          messageType: ki(r)
        });
      }
      switch (r) {
        case 100:
          return this.logger?.logIncoming(e.byteLength, n[1], 1, `${ki(r)}: ${n[2]}.${n[3]}`, o), this.onPromise({
            type: r,
            id: n[1],
            channelName: n[2],
            name: n[3],
            arg: o
          });
        case 102:
          return this.logger?.logIncoming(e.byteLength, n[1], 1, `${ki(r)}: ${n[2]}.${n[3]}`, o), this.onEventListen({
            type: r,
            id: n[1],
            channelName: n[2],
            name: n[3],
            arg: o
          });
        case 101:
          return this.logger?.logIncoming(e.byteLength, n[1], 1, `${ki(r)}`), this.disposeActiveRequest({
            type: r,
            id: n[1]
          });
        case 103:
          return this.logger?.logIncoming(e.byteLength, n[1], 1, `${ki(r)}`), this.disposeActiveRequest({
            type: r,
            id: n[1]
          });
      }
    }
    onPromise(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const i = new cc();
      let s;
      try {
        s = t.call(this.ctx, e.name, e.arg, i.token);
      } catch (o) {
        s = Promise.reject(o);
      }
      const n = e.id;
      s.then(o => {
        this.sendResponse({
          id: n,
          data: o,
          type: 201
        });
      }, o => {
        o instanceof Error ? this.sendResponse({
          id: n,
          data: {
            message: o.message,
            name: o.name,
            stack: o.stack ? o.stack.split(`
`) : void 0
          },
          type: 202
        }) : this.sendResponse({
          id: n,
          data: o,
          type: 203
        });
      }).finally(() => {
        r.dispose(), this.activeRequests.delete(e.id);
      });
      const r = re(() => i.cancel());
      this.activeRequests.set(e.id, r);
    }
    onEventListen(e) {
      const t = this.channels.get(e.channelName);
      if (!t) {
        this.collectPendingRequest(e);
        return;
      }
      const i = e.id,
        n = t.listen(this.ctx, e.name, e.arg)(r => this.sendResponse({
          id: i,
          data: r,
          type: 204
        }));
      this.activeRequests.set(e.id, n);
    }
    disposeActiveRequest(e) {
      const t = this.activeRequests.get(e.id);
      t && (t.dispose(), this.activeRequests.delete(e.id));
    }
    collectPendingRequest(e) {
      let t = this.pendingRequests.get(e.channelName);
      t || (t = [], this.pendingRequests.set(e.channelName, t));
      const i = On(() => {
        console.error(`Unknown channel: ${e.channelName}`), e.type === 100 && this.sendResponse({
          id: e.id,
          data: {
            name: "Unknown channel",
            message: `Channel name '${e.channelName}' timed out after ${this.timeoutDelay}ms`,
            stack: void 0
          },
          type: 202
        }), i.dispose();
      }, this.timeoutDelay);
      t.push({
        request: e,
        timeoutTimer: i
      });
    }
    flushPendingRequests(e) {
      const t = this.pendingRequests.get(e);
      if (t) {
        for (const i of t) switch (i.timeoutTimer.dispose(), i.request.type) {
          case 100:
            this.onPromise(i.request);
            break;
          case 102:
            this.onEventListen(i.request);
            break;
        }
        this.pendingRequests.delete(e);
      }
    }
    dispose() {
      this.protocolListener.dispose(), nt(this.activeRequests.values()), this.activeRequests.clear();
      for (const e of this.pendingRequests.values()) nt(e.map(t => t.timeoutTimer));
      this.pendingRequests.clear();
    }
  },
  mu = class {
    constructor(e, t = null) {
      this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new q(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new De(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new L(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new q(), this.protocolListener.value = this.protocol.onMessage(i => this.onBuffer(i)), this.logger = t;
    }
    getChannel(e) {
      const t = this;
      return {
        call(i, s, n) {
          return t.isDisposed ? Promise.reject(new Et()) : t.requestPromise(e, i, s, n);
        },
        listen(i, s) {
          return t.isDisposed ? x.None : t.requestEvent(e, i, s);
        }
      };
    }
    requestPromise(e, t, i, s = Ss.None) {
      const n = this.lastRequestId++,
        o = {
          id: n,
          type: 100,
          channelName: e,
          name: t,
          arg: i
        };
      if (s.isCancellationRequested) return Promise.reject(new Et());
      let a, c;
      return new Promise((d, u) => {
        if (s.isCancellationRequested) return u(new Et());
        const f = () => {
          const _ = v => {
            switch (v.type) {
              case 201:
                this.handlers.delete(n), this._pendingRPCDetails.delete(n), d(v.data);
                break;
              case 202:
                {
                  this.handlers.delete(n), this._pendingRPCDetails.delete(n);
                  const y = new Error(v.data.message);
                  y.stack = Array.isArray(v.data.stack) ? v.data.stack.join(`
`) : v.data.stack, y.name = v.data.name, u(y);
                  break;
                }
              case 203:
                this.handlers.delete(n), this._pendingRPCDetails.delete(n), u(v.data);
                break;
            }
          };
          this.handlers.set(n, _), this._pendingRPCDetails.set(n, {
            channelName: e,
            command: t
          });
          try {
            this.sendRequest(o);
          } catch (v) {
            this.handlers.delete(n), this._pendingRPCDetails.delete(n), u(v);
          }
        };
        let p = null;
        this.state === 1 ? f() : (p = lo(_ => this.whenInitialized()), p.then(() => {
          p = null, f();
        }, () => {}));
        const m = () => {
          p ? (p.cancel(), p = null) : this.sendRequest({
            id: n,
            type: 101
          }), u(new Et());
        };
        a = s.onCancellationRequested(m), c = {
          dispose: Nl(() => {
            m(), a.dispose();
          })
        }, this.activeRequests.add(c);
      }).finally(() => {
        a?.dispose(), this.activeRequests.deleteAndLeak(c), vn(c);
      });
    }
    requestEvent(e, t, i) {
      const s = this.lastRequestId++,
        r = {
          id: s,
          type: 102,
          channelName: e,
          name: t,
          arg: i
        };
      let o = null;
      const a = new L({
        onWillAddFirstListener: () => {
          if (this.isDisposed) return;
          const c = d => a.fire(d.data);
          this.handlers.set(s, c);
          const h = () => {
            this.activeRequests.add(a), this._pendingRPCDetails.set(s, {
              channelName: e,
              command: t
            }), this.sendRequest(r);
          };
          this.state === 1 ? h() : (o = lo(d => this.whenInitialized()), o.then(() => {
            o = null, h();
          }, () => {}));
        },
        onDidRemoveLastListener: () => {
          const c = this.handlers.delete(s);
          o ? (o.cancel(), o = null) : c && (this.activeRequests.deleteAndLeak(a), vn(a), this._pendingRPCDetails.delete(s), this.sendRequest({
            id: s,
            type: 103
          }));
        }
      });
      return a.event;
    }
    sendRequest(e) {
      switch (e.type) {
        case 100:
        case 102:
          {
            const t = this.send([e.type, e.id, e.channelName, e.name], e.arg);
            this.logger?.logOutgoing(t, e.id, 0, `${ki(e.type)}: ${e.channelName}.${e.name}`, e.arg);
            return;
          }
        case 101:
        case 103:
          {
            const t = this.send([e.type, e.id]);
            this.logger?.logOutgoing(t, e.id, 0, ki(e.type));
            return;
          }
      }
    }
    send(e, t = void 0) {
      const i = new Aa();
      try {
        return ls(i, e), ls(i, t), this.sendBuffer(i.buffer);
      } finally {
        i.dispose();
      }
    }
    sendBuffer(e) {
      try {
        return this.protocol.send(e), e.byteLength;
      } catch {
        return 0;
      }
    }
    onBuffer(e) {
      const t = new uu(e),
        i = hu,
        s = i ? performance.now() : 0,
        n = Js(t),
        r = n[0];
      if (r !== 200 && r !== 201 && r !== 202 && r !== 203 && r !== 204) return;
      const o = Js(t);
      if (i) {
        const a = performance.now() - s;
        if (a > cu) {
          const c = n[1] ?? 0,
            h = this._pendingRPCDetails.get(c);
          du?.({
            durationMs: a,
            byteLength: e.byteLength,
            requestId: c,
            channelName: h?.channelName,
            command: h?.command,
            messageType: Zs(r)
          });
        }
      }
      switch (r) {
        case 200:
          return this.logger?.logIncoming(e.byteLength, 0, 0, Zs(r)), this.onResponse({
            type: n[0]
          });
        case 201:
        case 202:
        case 204:
        case 203:
          return this.logger?.logIncoming(e.byteLength, n[1], 0, Zs(r), o), this.onResponse({
            type: n[0],
            id: n[1],
            data: o
          });
      }
    }
    onResponse(e) {
      if (e.type === 200) {
        this.state = 1, this._onDidInitialize.fire();
        return;
      }
      this.handlers.get(e.id)?.(e);
    }
    get onDidInitializePromise() {
      return x.toPromise(this.onDidInitialize, this.initializeListener);
    }
    whenInitialized() {
      return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
    }
    dispose() {
      this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
    }
  };
pe([ve], mu.prototype, "onDidInitializePromise", null);
var n5 = class {
    constructor(e, t, i = null) {
      const s = new Aa();
      try {
        ls(s, t), e.send(s.buffer);
      } finally {
        s.dispose();
      }
      this.channelClient = new mu(e, i), this.channelServer = new s5(e, t, i);
    }
    getChannel(e) {
      return this.channelClient.getChannel(e);
    }
    registerChannel(e, t) {
      this.channelServer.registerChannel(e, t);
    }
    dispose() {
      this.channelClient.dispose(), this.channelServer.dispose();
    }
  },
  Na;
(e => {
  const t = () => {};
  function i(o, a, c) {
    const h = o,
      d = c && c.disableMarshalling,
      u = p => {
        const m = h[p];
        return c?.disableEventBuffering ? m : x.buffer(m, !0, void 0, a);
      },
      f = new Map();
    for (const p in h) n(p) && f.set(p, u(p));
    return new class {
      listen(p, m, _) {
        const v = f.get(m);
        if (v) return v;
        const y = h[m];
        if (typeof y == "function") {
          if (r(m)) return y.call(h, _);
          if (n(m)) return f.set(m, u(m)), f.get(m);
        }
        throw new ms(`Event not found: ${m}`);
      }
      call(p, m, _) {
        const v = h[m];
        if (typeof v == "function") {
          if (!d && Array.isArray(_)) for (let C = 0; C < _.length; C++) _[C] = Us(_[C]);
          let y = v.apply(h, _);
          return y instanceof Promise || (y = Promise.resolve(y)), y;
        }
        throw new ms(`Method not found: ${m}`);
      }
    }();
  }
  e.fromService = i;
  function s(o, a) {
    const c = a && a.disableMarshalling;
    return new Proxy({}, {
      get(h, d) {
        if (typeof d != "symbol") {
          if (typeof d == "string") return a?.properties?.has(d) ? a.properties.get(d) : d === "dispose" ? t : r(d) ? function (u) {
            return o.listen(d, u);
          } : n(d) ? o.listen(d) : async function (...u) {
            let f;
            a && !mn(a.context) ? f = [a.context, ...u] : f = u;
            const p = await o.call(d, f);
            return c ? p : Us(p);
          };
          throw new ms(`Property not found: ${String(d)}`);
        }
      }
    });
  }
  e.toService = s;
  function n(o) {
    return o[0] === "o" && o[1] === "n" && pc(o.charCodeAt(2));
  }
  function r(o) {
    return /^onDynamic/.test(o) && pc(o.charCodeAt(9));
  }
})(Na || (Na = {}));
var r5 = class {
    constructor(e, t) {
      this.sender = e, this.onMessage = t;
    }
    send(e) {
      try {
        this.sender.send("vscode:message", e.buffer);
      } catch {}
    }
    disconnect() {
      this.sender.send("vscode:disconnect", null);
    }
  },
  o5 = class $u extends n5 {
    static createProtocol() {
      const t = x.fromNodeEventEmitter(Ne, "vscode:message", (i, s) => Je.wrap(s));
      return Ne.send("vscode:hello"), new r5(Ne, t);
    }
    constructor(t) {
      const i = $u.createProtocol();
      super(i, t), this.protocol = i;
    }
    dispose() {
      this.protocol.disconnect(), super.dispose();
    }
  };
function a5(e) {
  return `window:${e}`;
}
var l5 = class extends ee {
    constructor(e) {
      super(), this.mainProcessConnection = this._register(new o5(a5(e)));
    }
    getChannel(e) {
      return this.mainProcessConnection.getChannel(e);
    }
    registerChannel(e, t) {
      this.mainProcessConnection.registerChannel(e, t);
    }
    sendRawMessage(e, t) {
      Ne.invoke(e);
    }
  },
  c5 = fr("mainProcessService"),
  Ia = class {
    constructor(e, t) {
      return this.windowId = e, Na.toService(t.getChannel("nativeHost"), {
        context: e,
        properties: (() => {
          const i = new Map();
          return i.set("windowId", e), i;
        })()
      });
    }
  };
Ia = pe([Xu(1, c5)], Ia);
function h5(e) {
  let t = !1;
  const i = new Map(),
    s = new Map();
  if (d5(e, d => {
    if (e === d) return !0;
    const u = JSON.stringify(d);
    if (u.length < 30) return !0;
    const f = i.get(u);
    if (!f) {
      const p = {
        schemas: [d]
      };
      return i.set(u, p), s.set(d, p), !0;
    }
    return f.schemas.push(d), s.set(d, f), t = !0, !1;
  }), i.clear(), !t) return JSON.stringify(e);
  let r = "$defs";
  for (; e.hasOwnProperty(r);) r += "_";
  const o = [];
  function a(d) {
    return JSON.stringify(d, (u, f) => {
      if (f !== d) {
        const p = s.get(f);
        if (p && p.schemas.length > 1) return p.id || (p.id = `_${o.length}`, o.push(p.schemas[0])), {
          $ref: `#/${r}/${p.id}`
        };
      }
      return f;
    });
  }
  const c = a(e),
    h = [];
  for (let d = 0; d < o.length; d++) h.push(`"_${d}":${a(o[d])}`);
  return h.length ? `${c.substring(0, c.length - 1)},"${r}":{${h.join(",")}}}` : c;
}
function cs(e) {
  return typeof e == "object" && e !== null;
}
function d5(e, t) {
  if (!e || typeof e != "object") return;
  const i = (...c) => {
      for (const h of c) cs(h) && o.push(h);
    },
    s = (...c) => {
      for (const h of c) if (cs(h)) for (const d in h) {
        const u = h[d];
        cs(u) && o.push(u);
      }
    },
    n = (...c) => {
      for (const h of c) if (Array.isArray(h)) for (const d of h) cs(d) && o.push(d);
    },
    r = c => {
      if (Array.isArray(c)) for (const h of c) cs(h) && o.push(h);else cs(c) && o.push(c);
    },
    o = [e];
  let a = o.pop();
  for (; a;) t(a) && (i(a.additionalItems, a.additionalProperties, a.not, a.contains, a.propertyNames, a.if, a.then, a.else, a.unevaluatedItems, a.unevaluatedProperties), s(a.definitions, a.$defs, a.properties, a.patternProperties, a.dependencies, a.dependentSchemas), n(a.anyOf, a.allOf, a.oneOf, a.prefixItems), r(a.items)), a = o.pop();
}
var u5 = class {
    constructor() {
      this.data = new Map();
    }
    add(e, t) {
      Pr(bs(e)), Pr(zl(t)), Pr(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        Fr(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  La = new u5(),
  vu = {
    JSONContribution: "base.contributions.json"
  };