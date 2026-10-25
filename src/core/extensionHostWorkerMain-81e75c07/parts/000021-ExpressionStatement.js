(e => {
  function n(s) {
    return t(s, !0);
  }
  e.makeKey = n;
  function t(s, r) {
    const o = [""];
    return s.source ? o.push(s.source.replace("\xA6", "\\\xA6")) : o.push(""), s.code ? typeof s.code == "string" ? o.push(s.code.replace("\xA6", "\\\xA6")) : o.push(s.code.value.replace("\xA6", "\\\xA6")) : o.push(""), s.severity !== void 0 && s.severity !== null ? o.push(MarkerSeverity.toString(s.severity)) : o.push(""), s.message && r ? o.push(s.message.replace("\xA6", "\\\xA6")) : o.push(""), s.startLineNumber !== void 0 && s.startLineNumber !== null ? o.push(s.startLineNumber.toString()) : o.push(""), s.startColumn !== void 0 && s.startColumn !== null ? o.push(s.startColumn.toString()) : o.push(""), s.endLineNumber !== void 0 && s.endLineNumber !== null ? o.push(s.endLineNumber.toString()) : o.push(""), s.endColumn !== void 0 && s.endColumn !== null ? o.push(s.endColumn.toString()) : o.push(""), o.push(""), o.join("\xA6");
  }
  e.makeKeyOptionalMessage = t;
})(IMarkerData || (IMarkerData = {}));
var IMarkerService = createDecorator("markerService"),
  RegistryImpl = class {
    constructor() {
      this.data = new Map();
    }
    add(e, a) {
      ok(isString(e)), ok(isObject(a)), ok(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, a);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        isFunction(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  Registry = new RegistryImpl(),
  StringIterator = class {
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
      const a = e.charCodeAt(0),
        n = this._value.charCodeAt(this._pos);
      return a - n;
    }
    value() {
      return this._value[this._pos];
    }
  },
  ConfigKeysIterator = class {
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
      return this._caseSensitive ? compareSubstring(e, this._value, 0, e.length, this._from, this._to) : compareSubstringIgnoreCase(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  PathIterator = class {
    constructor(e = !0, a = !0) {
      this._splitOnBackslash = e, this._caseSensitive = a;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let a = e.length - 1; a >= 0; a--, this._valueLen--) {
        const n = this._value.charCodeAt(a);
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
        const a = this._value.charCodeAt(this._to);
        if (a === 47 || this._splitOnBackslash && a === 92) {
          if (e) this._from++;else break;
        } else e = !1;
      }
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? compareSubstring(e, this._value, 0, e.length, this._from, this._to) : compareSubstringIgnoreCase(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  UriIterator = class {
    constructor(e, a) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = a, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new PathIterator(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return compareIgnoreCase(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return compareIgnoreCase(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return compare(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return compare(e, this._value.fragment);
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
  _Undef = class dt {
    static wrap(a) {
      return a === void 0 ? dt.Val : a;
    }
    static unwrap(a) {
      return a === dt.Val ? void 0 : a;
    }
  };
_Undef.Val = Symbol("undefined_placeholder");
var Undef = _Undef,
  TernarySearchTreeNode = class {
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
  TernarySearchTree = class ra {
    static forUris(a = () => !1, n = () => !1) {
      return new ra(new UriIterator(a, n));
    }
    static forPaths(a = !1) {
      return new ra(new PathIterator(void 0, !a));
    }
    static forStrings() {
      return new ra(new StringIterator());
    }
    static forConfigKeys() {
      return new ra(new ConfigKeysIterator());
    }
    constructor(a) {
      this._iter = a;
    }
    clear() {
      this._root = void 0;
    }
    fill(a, n) {
      if (n) {
        const t = n.slice(0);
        shuffle(t);
        for (const s of t) this.set(s, a);
      } else {
        const t = a.slice(0);
        shuffle(t);
        for (const s of t) this.set(s[0], s[1]);
      }
    }
    set(a, n) {
      const t = this._iter.reset(a);
      let s;
      this._root || (this._root = new TernarySearchTreeNode(), this._root.segment = t.value());
      const r = [];
      for (s = this._root;;) {
        const i = t.cmp(s.segment);
        if (i > 0) s.left || (s.left = new TernarySearchTreeNode(), s.left.segment = t.value()), r.push([-1, s]), s = s.left;else if (i < 0) s.right || (s.right = new TernarySearchTreeNode(), s.right.segment = t.value()), r.push([1, s]), s = s.right;else if (t.hasNext()) t.next(), s.mid || (s.mid = new TernarySearchTreeNode(), s.mid.segment = t.value()), r.push([0, s]), s = s.mid;else break;
      }
      const o = Undef.unwrap(s.value);
      s.value = Undef.wrap(n), s.key = a;
      for (let i = r.length - 1; i >= 0; i--) {
        const l = r[i][1];
        l.updateHeight();
        const m = l.balanceFactor();
        if (m < -1 || m > 1) {
          const d = r[i][0],
            c = r[i + 1][0];
          if (d === 1 && c === 1) r[i][1] = l.rotateLeft();else if (d === -1 && c === -1) r[i][1] = l.rotateRight();else if (d === 1 && c === -1) l.right = r[i + 1][1] = r[i + 1][1].rotateRight(), r[i][1] = l.rotateLeft();else if (d === -1 && c === 1) l.left = r[i + 1][1] = r[i + 1][1].rotateLeft(), r[i][1] = l.rotateRight();else throw new Error();
          if (i > 0) switch (r[i - 1][0]) {
            case -1:
              r[i - 1][1].left = r[i][1];
              break;
            case 1:
              r[i - 1][1].right = r[i][1];
              break;
            case 0:
              r[i - 1][1].mid = r[i][1];
              break;
          } else this._root = r[0][1];
        }
      }
      return o;
    }
    get(a) {
      return Undef.unwrap(this._getNode(a)?.value);
    }
    _getNode(a) {
      const n = this._iter.reset(a);
      let t = this._root;
      for (; t;) {
        const s = n.cmp(t.segment);
        if (s > 0) t = t.left;else if (s < 0) t = t.right;else if (n.hasNext()) n.next(), t = t.mid;else break;
      }
      return t;
    }
    has(a) {
      const n = this._getNode(a);
      return !(n?.value === void 0 && n?.mid === void 0);
    }
    delete(a) {
      return this._delete(a, !1);
    }
    deleteSuperstr(a) {
      return this._delete(a, !0);
    }
    _delete(a, n) {
      const t = this._iter.reset(a),
        s = [];
      let r = this._root;
      for (; r;) {
        const o = t.cmp(r.segment);
        if (o > 0) s.push([-1, r]), r = r.left;else if (o < 0) s.push([1, r]), r = r.right;else if (t.hasNext()) t.next(), s.push([0, r]), r = r.mid;else break;
      }
      if (r) {
        if (n ? (r.left = void 0, r.mid = void 0, r.right = void 0, r.height = 1) : (r.key = void 0, r.value = void 0), !r.mid && !r.value) if (r.left && r.right) {
          const o = this._min(r.right);
          if (o.key) {
            const {
              key: i,
              value: l,
              segment: m
            } = o;
            this._delete(o.key, !1), r.key = i, r.value = l, r.segment = m;
          }
        } else {
          const o = r.left ?? r.right;
          if (s.length > 0) {
            const [i, l] = s[s.length - 1];
            switch (i) {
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
        for (let o = s.length - 1; o >= 0; o--) {
          const i = s[o][1];
          i.updateHeight();
          const l = i.balanceFactor();
          if (l > 1 ? (i.right.balanceFactor() >= 0 || (i.right = i.right.rotateRight()), s[o][1] = i.rotateLeft()) : l < -1 && (i.left.balanceFactor() <= 0 || (i.left = i.left.rotateLeft()), s[o][1] = i.rotateRight()), o > 0) switch (s[o - 1][0]) {
            case -1:
              s[o - 1][1].left = s[o][1];
              break;
            case 1:
              s[o - 1][1].right = s[o][1];
              break;
            case 0:
              s[o - 1][1].mid = s[o][1];
              break;
          } else this._root = s[0][1];
        }
      }
    }
    _min(a) {
      for (; a.left;) a = a.left;
      return a;
    }
    findSubstr(a) {
      const n = this._iter.reset(a);
      let t = this._root,
        s;
      for (; t;) {
        const r = n.cmp(t.segment);
        if (r > 0) t = t.left;else if (r < 0) t = t.right;else if (n.hasNext()) n.next(), s = Undef.unwrap(t.value) || s, t = t.mid;else break;
      }
      return t && Undef.unwrap(t.value) || s;
    }
    findSuperstr(a) {
      return this._findSuperstrOrElement(a, !1);
    }
    _findSuperstrOrElement(a, n) {
      const t = this._iter.reset(a);
      let s = this._root;
      for (; s;) {
        const r = t.cmp(s.segment);
        if (r > 0) s = s.left;else if (r < 0) s = s.right;else if (t.hasNext()) t.next(), s = s.mid;else return s.mid ? this._entries(s.mid) : n ? Undef.unwrap(s.value) : void 0;
      }
    }
    hasElementOrSubtree(a) {
      return this._findSuperstrOrElement(a, !0) !== void 0;
    }
    forEach(a) {
      for (const [n, t] of this) a(t, n);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(a) {
      const n = [];
      return this._dfsEntries(a, n), n[Symbol.iterator]();
    }
    _dfsEntries(a, n) {
      a && (a.left && this._dfsEntries(a.left, n), a.value !== void 0 && n.push([a.key, Undef.unwrap(a.value)]), a.mid && this._dfsEntries(a.mid, n), a.right && this._dfsEntries(a.right, n));
    }
    _isBalanced() {
      const a = n => {
        if (!n) return !0;
        const t = n.balanceFactor();
        return t < -1 || t > 1 ? !1 : a(n.left) && a(n.right);
      };
      return a(this._root);
    }
  },
  IFileService = createDecorator("fileService"),
  FileType = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(FileType || {}),
  FilePermission = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(FilePermission || {}),
  FileSystemProviderCapabilities = (e => (e[e.None = 0] = "None", e[e.FileReadWrite = 2] = "FileReadWrite", e[e.FileOpenReadWriteClose = 4] = "FileOpenReadWriteClose", e[e.FileReadStream = 16] = "FileReadStream", e[e.FileFolderCopy = 8] = "FileFolderCopy", e[e.PathCaseSensitive = 1024] = "PathCaseSensitive", e[e.Readonly = 2048] = "Readonly", e[e.Trash = 4096] = "Trash", e[e.FileWriteUnlock = 8192] = "FileWriteUnlock", e[e.FileAtomicRead = 16384] = "FileAtomicRead", e[e.FileAtomicWrite = 32768] = "FileAtomicWrite", e[e.FileAtomicDelete = 65536] = "FileAtomicDelete", e[e.FileClone = 131072] = "FileClone", e[e.FileReaddirWithMetadata = 262144] = "FileReaddirWithMetadata", e))(FileSystemProviderCapabilities || {}),
  LIBUV_DEFAULT_THREADPOOL_SIZE = 4,
  MAX_READDIR_STATS_CONCURRENCY = 2 * LIBUV_DEFAULT_THREADPOOL_SIZE,
  FileSystemProviderErrorCode = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(FileSystemProviderErrorCode || {}),
  FileSystemProviderError = class ns extends Error {
    constructor(a, n) {
      super(a), this.code = n;
    }
    static create(a, n) {
      const t = new ns(a.toString(), n);
      return markAsFileSystemProviderError(t, n), t;
    }
  };
function markAsFileSystemProviderError(e, a) {
  return e.name = a ? `${a} (FileSystemError)` : "FileSystemError", e;
}
function toFileSystemProviderErrorCode(e) {
  if (!e) return "Unknown";
  if (e instanceof FileSystemProviderError) return e.code;
  const a = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!a) return "Unknown";
  switch (a[1]) {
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
function toFileOperationResult(e) {
  if (e instanceof FileOperationError) return e.fileOperationResult;
  if (isCancellationError(e)) return 11;
  switch (toFileSystemProviderErrorCode(e)) {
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
var FileChangeType = (e => (e[e.UPDATED = 0] = "UPDATED", e[e.ADDED = 1] = "ADDED", e[e.DELETED = 2] = "DELETED", e))(FileChangeType || {}),
  _FileChangesEvent = class Pn {
    constructor(a, n) {
      this.ignorePathCasing = n, this.correlationId = void 0, this.added = new Lazy(() => {
        const t = TernarySearchTree.forUris(() => this.ignorePathCasing);
        return t.fill(this.rawAdded.map(s => [s, !0])), t;
      }), this.updated = new Lazy(() => {
        const t = TernarySearchTree.forUris(() => this.ignorePathCasing);
        return t.fill(this.rawUpdated.map(s => [s, !0])), t;
      }), this.deleted = new Lazy(() => {
        const t = TernarySearchTree.forUris(() => this.ignorePathCasing);
        return t.fill(this.rawDeleted.map(s => [s, !0])), t;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const t of a) {
        switch (t.type) {
          case 1:
            this.rawAdded.push(t.resource);
            break;
          case 0:
            this.rawUpdated.push(t.resource);
            break;
          case 2:
            this.rawDeleted.push(t.resource);
            break;
        }
        this.correlationId !== Pn.MIXED_CORRELATION && (typeof t.cId == "number" ? this.correlationId === void 0 ? this.correlationId = t.cId : this.correlationId !== t.cId && (this.correlationId = Pn.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = Pn.MIXED_CORRELATION));
      }
    }
    contains(a, ...n) {
      return this.doContains(a, {
        includeChildren: !1
      }, ...n);
    }
    affects(a, ...n) {
      return this.doContains(a, {
        includeChildren: !0
      }, ...n);
    }
    doContains(a, n, ...t) {
      if (!a) return !1;
      const s = t.length > 0;
      return !!((!s || t.includes(1)) && (this.added.value.get(a) || n.includeChildren && this.added.value.findSuperstr(a)) || (!s || t.includes(0)) && (this.updated.value.get(a) || n.includeChildren && this.updated.value.findSuperstr(a)) || (!s || t.includes(2)) && (this.deleted.value.findSubstr(a) || n.includeChildren && this.deleted.value.findSuperstr(a)));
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
    correlates(a) {
      return this.correlationId === a;
    }
    hasCorrelation() {
      return typeof this.correlationId == "number";
    }
  };
_FileChangesEvent.MIXED_CORRELATION = null;
var FileOperationError = class extends Error {
    constructor(e, a, n) {
      super(e), this.fileOperationResult = a, this.options = n;
    }
  },
  FileOperationResult = (e => (e[e.FILE_IS_DIRECTORY = 0] = "FILE_IS_DIRECTORY", e[e.FILE_NOT_FOUND = 1] = "FILE_NOT_FOUND", e[e.FILE_NOT_MODIFIED_SINCE = 2] = "FILE_NOT_MODIFIED_SINCE", e[e.FILE_MODIFIED_SINCE = 3] = "FILE_MODIFIED_SINCE", e[e.FILE_MOVE_CONFLICT = 4] = "FILE_MOVE_CONFLICT", e[e.FILE_WRITE_LOCKED = 5] = "FILE_WRITE_LOCKED", e[e.FILE_PERMISSION_DENIED = 6] = "FILE_PERMISSION_DENIED", e[e.FILE_TOO_LARGE = 7] = "FILE_TOO_LARGE", e[e.FILE_INVALID_PATH = 8] = "FILE_INVALID_PATH", e[e.FILE_NOT_DIRECTORY = 9] = "FILE_NOT_DIRECTORY", e[e.FILE_OTHER_ERROR = 10] = "FILE_OTHER_ERROR", e[e.FILE_CANCELED = 11] = "FILE_CANCELED", e))(FileOperationResult || {}),
  ETAG_DISABLED = "";
function etag(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
var _ByteSize = class be {
  static formatSize(a) {
    return isNumber(a) || (a = 0), a < be.KB ? localize(2024, null, a.toFixed(0)) : a < be.MB ? localize(2025, null, (a / be.KB).toFixed(2)) : a < be.GB ? localize(2026, null, (a / be.MB).toFixed(2)) : a < be.TB ? localize(2027, null, (a / be.GB).toFixed(2)) : localize(2028, null, (a / be.TB).toFixed(2));
  }
};
_ByteSize.KB = 1024, _ByteSize.MB = _ByteSize.KB * _ByteSize.KB, _ByteSize.GB = _ByteSize.MB * _ByteSize.KB, _ByteSize.TB = _ByteSize.GB * _ByteSize.KB;
var Action = class extends Disposable {
    constructor(e, a = "", n = "", t = !0, s) {
      super(), this._onDidChange = this._register(new Emitter()), this.onDidChange = this._onDidChange.event, this._enabled = !0, this._id = e, this._label = a, this._cssClass = n, this._enabled = t, this._actionCallback = s;
    }
    get id() {
      return this._id;
    }
    get label() {
      return this._label;
    }
    set label(e) {
      this._setLabel(e);
    }
    _setLabel(e) {
      this._label !== e && (this._label = e, this._onDidChange.fire({
        label: e
      }));
    }
    get tooltip() {
      return this._tooltip || "";
    }
    set tooltip(e) {
      this._setTooltip(e);
    }
    _setTooltip(e) {
      this._tooltip !== e && (this._tooltip = e, this._onDidChange.fire({
        tooltip: e
      }));
    }
    get class() {
      return this._cssClass;
    }
    set class(e) {
      this._setClass(e);
    }
    _setClass(e) {
      this._cssClass !== e && (this._cssClass = e, this._onDidChange.fire({
        class: e
      }));
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(e) {
      this._setEnabled(e);
    }
    _setEnabled(e) {
      this._enabled !== e && (this._enabled = e, this._onDidChange.fire({
        enabled: e
      }));
    }
    get checked() {
      return this._checked;
    }
    set checked(e) {
      this._setChecked(e);
    }
    _setChecked(e) {
      this._checked !== e && (this._checked = e, this._onDidChange.fire({
        checked: e
      }));
    }
    async run(e, a) {
      this._actionCallback && (await this._actionCallback(e));
    }
  },
  _Separator = class ct {
    constructor() {
      this.id = ct.ID, this.label = "", this.tooltip = "", this.class = "separator", this.enabled = !1, this.checked = !1;
    }
    static join(...a) {
      let n = [];
      for (const t of a) t.length && (n.length ? n = [...n, new ct(), ...t] : n = t);
      return n;
    }
    async run() {}
  };
_Separator.ID = "vs.actions.separator";
var _EmptySubmenuAction = class ts extends Action {
  constructor() {
    super(ts.ID, localize(44, null), void 0, !1);
  }
};
_EmptySubmenuAction.ID = "vs.actions.empty";
var EditorExtensions = {
    EditorPane: "workbench.contributions.editors",
    EditorFactory: "workbench.contributions.editor.inputFactories"
  },
  DEFAULT_EDITOR_ASSOCIATION = {
    id: "default",
    displayName: localize(4354, null),
    providerDisplayName: localize(4355, null)
  };
function isResourceDiffEditorInput(e) {
  if (isEditorInput(e)) return !1;
  const a = e;
  return a?.original !== void 0 && a.modified !== void 0;
}
function isResourceMultiDiffEditorInput(e) {
  if (isEditorInput(e)) return !1;
  const a = e;
  return !a || a.resources && !Array.isArray(a.resources) ? !1 : !!a.resources || !!a.multiDiffSource;
}
function isResourceInlineMultiDiffEditorInput(e) {
  if (isEditorInput(e)) return !1;
  const a = e;
  return Array.isArray(a?.resources) && a.resources.every(n => URI.isUri(n));
}
function isResourceSideBySideEditorInput(e) {
  if (isEditorInput(e) || isResourceDiffEditorInput(e)) return !1;
  const a = e;
  return a?.primary !== void 0 && a.secondary !== void 0;
}
function isResourceMergeEditorInput(e) {
  if (isEditorInput(e)) return !1;
  const a = e;
  return URI.isUri(a?.base?.resource) && URI.isUri(a?.input1?.resource) && URI.isUri(a?.input2?.resource) && URI.isUri(a?.result?.resource);
}
var SaveSourceFactory = class {
    constructor() {
      this.mapIdToSaveSource = new Map();
    }
    registerSource(e, a) {
      let n = this.mapIdToSaveSource.get(e);
      return n || (n = {
        source: e,
        label: a
      }, this.mapIdToSaveSource.set(e, n)), n.source;
    }
    getSourceLabel(e) {
      return this.mapIdToSaveSource.get(e)?.label ?? e;
    }
  },
  SaveSourceRegistry = new SaveSourceFactory(),
  AbstractEditorInput = class extends Disposable {};
function isEditorInput(e) {
  return e instanceof AbstractEditorInput;
}
function isEditorInputWithPreferredResource(e) {
  const a = e;
  return URI.isUri(a?.preferredResource);
}
function isSideBySideEditorInput(e) {
  const a = e;
  return isEditorInput(a?.primary) && isEditorInput(a?.secondary);
}
function isDiffEditorInput(e) {
  const a = e;
  return isEditorInput(a?.modified) && isEditorInput(a?.original);
}
var EditorResourceAccessorImpl = class {
    getOriginalUri(e, a) {
      if (!e) return;
      if (isResourceMergeEditorInput(e)) return EditorResourceAccessor.getOriginalUri(e.result, a);
      if (a?.supportSideBySide) {
        const {
          primary: t,
          secondary: s
        } = this.getSideEditors(e);
        if (t && s) {
          if (a?.supportSideBySide === 3) return {
            primary: this.getOriginalUri(t, {
              filterByScheme: a.filterByScheme
            }),
            secondary: this.getOriginalUri(s, {
              filterByScheme: a.filterByScheme
            })
          };
          if (a?.supportSideBySide === 4) return this.getOriginalUri(t, {
            filterByScheme: a.filterByScheme
          }) ?? this.getOriginalUri(s, {
            filterByScheme: a.filterByScheme
          });
          e = a.supportSideBySide === 1 ? t : s;
        }
      }
      if (isResourceDiffEditorInput(e) || isResourceMultiDiffEditorInput(e) || isResourceSideBySideEditorInput(e) || isResourceMergeEditorInput(e) || isResourceInlineMultiDiffEditorInput(e)) return;
      const n = isEditorInputWithPreferredResource(e) ? e.preferredResource : e.resource;
      return !n || !a || !a.filterByScheme ? n : this.filterUri(n, a.filterByScheme);
    }
    getSideEditors(e) {
      return isSideBySideEditorInput(e) || isResourceSideBySideEditorInput(e) ? {
        primary: e.primary,
        secondary: e.secondary
      } : isDiffEditorInput(e) || isResourceDiffEditorInput(e) ? {
        primary: e.modified,
        secondary: e.original
      } : {
        primary: void 0,
        secondary: void 0
      };
    }
    getCanonicalUri(e, a) {
      if (!e) return;
      if (isResourceMergeEditorInput(e)) return EditorResourceAccessor.getCanonicalUri(e.result, a);
      if (a?.supportSideBySide) {
        const {
          primary: t,
          secondary: s
        } = this.getSideEditors(e);
        if (t && s) {
          if (a?.supportSideBySide === 3) return {
            primary: this.getCanonicalUri(t, {
              filterByScheme: a.filterByScheme
            }),
            secondary: this.getCanonicalUri(s, {
              filterByScheme: a.filterByScheme
            })
          };
          if (a?.supportSideBySide === 4) return this.getCanonicalUri(t, {
            filterByScheme: a.filterByScheme
          }) ?? this.getCanonicalUri(s, {
            filterByScheme: a.filterByScheme
          });
          e = a.supportSideBySide === 1 ? t : s;
        }
      }
      if (isResourceDiffEditorInput(e) || isResourceMultiDiffEditorInput(e) || isResourceSideBySideEditorInput(e) || isResourceMergeEditorInput(e) || isResourceInlineMultiDiffEditorInput(e)) return;
      const n = e.resource;
      return !n || !a || !a.filterByScheme ? n : this.filterUri(n, a.filterByScheme);
    }
    filterUri(e, a) {
      if (Array.isArray(a)) {
        if (a.some(n => e.scheme === n)) return e;
      } else if (a === e.scheme) return e;
    }
  },
  EditorResourceAccessor = new EditorResourceAccessorImpl(),
  EditorFactoryRegistry = class {
    constructor() {
      this.editorSerializerConstructors = new Map(), this.editorSerializerInstances = new Map();
    }
    start(e) {
      const a = this.instantiationService ??= e.get(IInstantiationService);
      for (const [n, t] of this.editorSerializerConstructors) this.createEditorSerializer(n, t, a);
      this.editorSerializerConstructors.clear();
    }
    createEditorSerializer(e, a, n) {
      const t = n.createInstance(a);
      this.editorSerializerInstances.set(e, t);
    }
    registerFileEditorFactory(e) {
      if (this.fileEditorFactory) throw new Error("Can only register one file editor factory.");
      this.fileEditorFactory = e;
    }
    getFileEditorFactory() {
      return assertIsDefined(this.fileEditorFactory);
    }
    registerEditorSerializer(e, a) {
      if (this.editorSerializerConstructors.has(e) || this.editorSerializerInstances.has(e)) throw new Error(`A editor serializer with type ID '${e}' was already registered.`);
      return this.instantiationService ? this.createEditorSerializer(e, a, this.instantiationService) : this.editorSerializerConstructors.set(e, a), toDisposable(() => {
        this.editorSerializerConstructors.delete(e), this.editorSerializerInstances.delete(e);
      });
    }
    getEditorSerializer(e) {
      return this.editorSerializerInstances.get(typeof e == "string" ? e : e.typeId);
    }
  };
Registry.add(EditorExtensions.EditorFactory, new EditorFactoryRegistry());
var GLOBSTAR = "**",
  GLOB_SPLIT = "/",
  PATH_REGEX = "[/\\\\]",
  NO_PATH_REGEX = "[^/\\\\]",
  ALL_FORWARD_SLASHES = /\//g;
function starsToRegExp(e, a) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${NO_PATH_REGEX}*?`;
    default:
      return `(?:${PATH_REGEX}|${NO_PATH_REGEX}+${PATH_REGEX}${a ? `|${PATH_REGEX}${NO_PATH_REGEX}+` : ""})*?`;
  }
}
function splitGlobAware(e, a) {
  if (!e) return [];
  const n = [];
  let t = !1,
    s = !1,
    r = "";
  for (const o of e) {
    switch (o) {
      case a:
        if (!t && !s) {
          n.push(r), r = "";
          continue;
        }
        break;
      case "{":
        t = !0;
        break;
      case "}":
        t = !1;
        break;
      case "[":
        s = !0;
        break;
      case "]":
        s = !1;
        break;
    }
    r += o;
  }
  return r && n.push(r), n;
}
function parseRegExp(e) {
  if (!e) return "";
  let a = "";
  const n = splitGlobAware(e, GLOB_SPLIT);
  if (n.every(t => t === GLOBSTAR)) a = ".*";else {
    let t = !1;
    n.forEach((s, r) => {
      if (s === GLOBSTAR) {
        if (t) return;
        a += starsToRegExp(2, r === n.length - 1);
      } else {
        let o = !1,
          i = "",
          l = !1,
          m = "";
        for (const d of s) {
          if (d !== "}" && o) {
            i += d;
            continue;
          }
          if (l && (d !== "]" || !m)) {
            let c;
            d === "-" ? c = d : (d === "^" || d === "!") && !m ? c = "^" : d === GLOB_SPLIT ? c = "" : c = escapeRegExpCharacters(d), m += c;
            continue;
          }
          switch (d) {
            case "{":
              o = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const u = `(?:${splitGlobAware(i, ",").map(_ => parseRegExp(_)).join("|")})`;
                a += u, o = !1, i = "";
                break;
              }
            case "]":
              {
                a += "[" + m + "]", l = !1, m = "";
                break;
              }
            case "?":
              a += NO_PATH_REGEX;
              continue;
            case "*":
              a += starsToRegExp(1);
              continue;
            default:
              a += escapeRegExpCharacters(d);
          }
        }
        r < n.length - 1 && (n[r + 1] !== GLOBSTAR || r + 2 < n.length) && (a += PATH_REGEX);
      }
      t = s === GLOBSTAR;
    });
  }
  return a;
}
var T1 = /^\*\*\/\*\.[\w\.-]+$/,
  T2 = /^\*\*\/([\w\.-]+)\/?$/,
  T3 = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/,
  T3_2 = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/,
  T4 = /^\*\*((\/[\w\.-]+)+)\/?$/,
  T5 = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/,
  CACHE = new LRUCache(1e4),
  FALSE = function () {
    return !1;
  },
  NULL = function () {
    return null;
  };
function parsePattern(e, a) {
  if (!e) return NULL;
  let n;
  typeof e != "string" ? n = e.pattern : n = e, n = n.trim();
  const t = a.ignoreCase ?? !1,
    s = a.ignoreCase ?? !isLinux,
    r = {
      ...a,
      equals: t ? equalsIgnoreCase : (m, d) => m === d,
      endsWith: t ? endsWithIgnoreCase : (m, d) => m.endsWith(d),
      isEqualOrParent: (m, d) => isEqualOrParent(m, d, s)
    },
    o = `${t ? n.toLowerCase() : n}_${!!a.trimForExclusions}_${t}`;
  let i = CACHE.get(o);
  if (i) return wrapRelativePattern(i, e, r);
  let l;
  return T1.test(n) ? i = trivia1(n.substring(4), n, r) : (l = T2.exec(trimForExclusions(n, r))) ? i = trivia2(l[1], n, r) : (a.trimForExclusions ? T3_2 : T3).test(n) ? i = trivia3(n, r) : (l = T4.exec(trimForExclusions(n, r))) ? i = trivia4and5(l[1].substring(1), n, !0, r) : (l = T5.exec(trimForExclusions(n, r))) ? i = trivia4and5(l[1], n, !1, r) : i = toRegExp(n, r), CACHE.set(o, i), wrapRelativePattern(i, e, r);
}
function createRelativePatternOptions(e, a) {
  const n = a.length;
  if (n === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const t = sep.charCodeAt(0),
    s = a.charCodeAt(n - 1) === t;
  let r = !0;
  for (let o = 0; o < n; o++) if (a.charCodeAt(o) > 127) {
    r = !1;
    break;
  }
  if (r) {
    const o = a.toLowerCase(),
      i = d => d >= 65 && d <= 90 ? d + 32 : d,
      l = i(o.charCodeAt(0)),
      m = n > 1 ? i(o.charCodeAt(n - 1)) : l;
    return {
      ...e,
      isEqualOrParent(d, c) {
        if (d.length < n) return !1;
        if (d.length > n) {
          const _ = s ? n - 1 : n;
          if (d.charCodeAt(_) !== t) return !1;
        }
        let u = d.charCodeAt(0);
        if (u !== l) {
          if (u > 127) return isEqualOrParent(d, a, !0);
          if (u = i(u), u !== l) return !1;
        }
        if (n > 1) {
          let _ = d.charCodeAt(n - 1);
          if (_ !== m) {
            if (_ > 127) return isEqualOrParent(d, a, !0);
            if (_ = i(_), _ !== m) return !1;
          }
        }
        for (let _ = 0; _ < n; _++) {
          const T = d.charCodeAt(_),
            v = o.charCodeAt(_);
          if (T === v) continue;
          if (T > 127) return isEqualOrParent(d, a, !0);
          let g = T;
          if (g >= 65 && g <= 90 && (g += 32), g !== v) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(o, i) {
      return isEqualOrParent(o, a, !0);
    }
  };
}
function wrapRelativePattern(e, a, n) {
  if (typeof a == "string") return e;
  const t = a.base,
    s = t.length,
    o = n.ignoreCase ?? !isLinux ? createRelativePatternOptions(n, t) : n,
    i = sep.charCodeAt(0),
    l = function (m, d) {
      if (!o.isEqualOrParent(m, t)) return null;
      let c = s;
      for (; c < m.length && m.charCodeAt(c) === i;) c++;
      return e(m.substring(c), d);
    };
  return l.allBasenames = e.allBasenames, l.allPaths = e.allPaths, l.basenames = e.basenames, l.patterns = e.patterns, l;
}
function trimForExclusions(e, a) {
  return a.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function trivia1(e, a, n) {
  return function (t, s) {
    return typeof t == "string" && n.endsWith(t, e) ? a : null;
  };
}
function trivia2(e, a, n) {
  const t = `/${e}`,
    s = `\\${e}`,
    r = function (i, l) {
      return typeof i != "string" ? null : l ? n.equals(l, e) ? a : null : n.equals(i, e) || n.endsWith(i, t) || n.endsWith(i, s) ? a : null;
    },
    o = [e];
  return r.basenames = o, r.patterns = [a], r.allBasenames = o, r;
}
function trivia3(e, a) {
  const n = aggregateBasenameMatches(e.slice(1, -1).split(",").map(i => parsePattern(i, a)).filter(i => i !== NULL), e),
    t = n.length;
  if (!t) return NULL;
  if (t === 1) return n[0];
  const s = function (i, l) {
      for (let m = 0, d = n.length; m < d; m++) if (n[m](i, l)) return e;
      return null;
    },
    r = n.find(i => !!i.allBasenames);
  r && (s.allBasenames = r.allBasenames);
  const o = n.reduce((i, l) => l.allPaths ? i.concat(l.allPaths) : i, []);
  return o.length && (s.allPaths = o), s;
}