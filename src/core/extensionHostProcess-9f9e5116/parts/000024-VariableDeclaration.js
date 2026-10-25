var Zl = j8,
  bf = class {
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
  Pi = class Ik {
    static forUris(n = () => !1, a = () => !1) {
      return new Ik(new Y8(n, a));
    }
    static forPaths(n = !1) {
      return new Ik(new z8(void 0, !n));
    }
    static forStrings() {
      return new Ik(new GIe());
    }
    static forConfigKeys() {
      return new Ik(new xIe());
    }
    constructor(n) {
      this._iter = n;
    }
    clear() {
      this._root = void 0;
    }
    fill(n, a) {
      if (a) {
        const r = a.slice(0);
        dB(r);
        for (const s of r) this.set(s, n);
      } else {
        const r = n.slice(0);
        dB(r);
        for (const s of r) this.set(s[0], s[1]);
      }
    }
    set(n, a) {
      const r = this._iter.reset(n);
      let s;
      this._root || (this._root = new bf(), this._root.segment = r.value());
      const o = [];
      for (s = this._root;;) {
        const l = r.cmp(s.segment);
        if (l > 0) s.left || (s.left = new bf(), s.left.segment = r.value()), o.push([-1, s]), s = s.left;else if (l < 0) s.right || (s.right = new bf(), s.right.segment = r.value()), o.push([1, s]), s = s.right;else if (r.hasNext()) r.next(), s.mid || (s.mid = new bf(), s.mid.segment = r.value()), o.push([0, s]), s = s.mid;else break;
      }
      const i = Zl.unwrap(s.value);
      s.value = Zl.wrap(a), s.key = n;
      for (let l = o.length - 1; l >= 0; l--) {
        const m = o[l][1];
        m.updateHeight();
        const d = m.balanceFactor();
        if (d < -1 || d > 1) {
          const u = o[l][0],
            p = o[l + 1][0];
          if (u === 1 && p === 1) o[l][1] = m.rotateLeft();else if (u === -1 && p === -1) o[l][1] = m.rotateRight();else if (u === 1 && p === -1) m.right = o[l + 1][1] = o[l + 1][1].rotateRight(), o[l][1] = m.rotateLeft();else if (u === -1 && p === 1) m.left = o[l + 1][1] = o[l + 1][1].rotateLeft(), o[l][1] = m.rotateRight();else throw new Error();
          if (l > 0) switch (o[l - 1][0]) {
            case -1:
              o[l - 1][1].left = o[l][1];
              break;
            case 1:
              o[l - 1][1].right = o[l][1];
              break;
            case 0:
              o[l - 1][1].mid = o[l][1];
              break;
          } else this._root = o[0][1];
        }
      }
      return i;
    }
    get(n) {
      return Zl.unwrap(this._getNode(n)?.value);
    }
    _getNode(n) {
      const a = this._iter.reset(n);
      let r = this._root;
      for (; r;) {
        const s = a.cmp(r.segment);
        if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (a.hasNext()) a.next(), r = r.mid;else break;
      }
      return r;
    }
    has(n) {
      const a = this._getNode(n);
      return !(a?.value === void 0 && a?.mid === void 0);
    }
    delete(n) {
      return this._delete(n, !1);
    }
    deleteSuperstr(n) {
      return this._delete(n, !0);
    }
    _delete(n, a) {
      const r = this._iter.reset(n),
        s = [];
      let o = this._root;
      for (; o;) {
        const i = r.cmp(o.segment);
        if (i > 0) s.push([-1, o]), o = o.left;else if (i < 0) s.push([1, o]), o = o.right;else if (r.hasNext()) r.next(), s.push([0, o]), o = o.mid;else break;
      }
      if (o) {
        if (a ? (o.left = void 0, o.mid = void 0, o.right = void 0, o.height = 1) : (o.key = void 0, o.value = void 0), !o.mid && !o.value) if (o.left && o.right) {
          const i = this._min(o.right);
          if (i.key) {
            const {
              key: l,
              value: m,
              segment: d
            } = i;
            this._delete(i.key, !1), o.key = l, o.value = m, o.segment = d;
          }
        } else {
          const i = o.left ?? o.right;
          if (s.length > 0) {
            const [l, m] = s[s.length - 1];
            switch (l) {
              case -1:
                m.left = i;
                break;
              case 0:
                m.mid = i;
                break;
              case 1:
                m.right = i;
                break;
            }
          } else this._root = i;
        }
        for (let i = s.length - 1; i >= 0; i--) {
          const l = s[i][1];
          l.updateHeight();
          const m = l.balanceFactor();
          if (m > 1 ? (l.right.balanceFactor() >= 0 || (l.right = l.right.rotateRight()), s[i][1] = l.rotateLeft()) : m < -1 && (l.left.balanceFactor() <= 0 || (l.left = l.left.rotateLeft()), s[i][1] = l.rotateRight()), i > 0) switch (s[i - 1][0]) {
            case -1:
              s[i - 1][1].left = s[i][1];
              break;
            case 1:
              s[i - 1][1].right = s[i][1];
              break;
            case 0:
              s[i - 1][1].mid = s[i][1];
              break;
          } else this._root = s[0][1];
        }
      }
    }
    _min(n) {
      for (; n.left;) n = n.left;
      return n;
    }
    findSubstr(n) {
      const a = this._iter.reset(n);
      let r = this._root,
        s;
      for (; r;) {
        const o = a.cmp(r.segment);
        if (o > 0) r = r.left;else if (o < 0) r = r.right;else if (a.hasNext()) a.next(), s = Zl.unwrap(r.value) || s, r = r.mid;else break;
      }
      return r && Zl.unwrap(r.value) || s;
    }
    findSuperstr(n) {
      return this._findSuperstrOrElement(n, !1);
    }
    _findSuperstrOrElement(n, a) {
      const r = this._iter.reset(n);
      let s = this._root;
      for (; s;) {
        const o = r.cmp(s.segment);
        if (o > 0) s = s.left;else if (o < 0) s = s.right;else if (r.hasNext()) r.next(), s = s.mid;else return s.mid ? this._entries(s.mid) : a ? Zl.unwrap(s.value) : void 0;
      }
    }
    hasElementOrSubtree(n) {
      return this._findSuperstrOrElement(n, !0) !== void 0;
    }
    forEach(n) {
      for (const [a, r] of this) n(r, a);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(n) {
      const a = [];
      return this._dfsEntries(n, a), a[Symbol.iterator]();
    }
    _dfsEntries(n, a) {
      n && (n.left && this._dfsEntries(n.left, a), n.value !== void 0 && a.push([n.key, Zl.unwrap(n.value)]), n.mid && this._dfsEntries(n.mid, a), n.right && this._dfsEntries(n.right, a));
    }
    _isBalanced() {
      const n = a => {
        if (!a) return !0;
        const r = a.balanceFactor();
        return r < -1 || r > 1 ? !1 : n(a.left) && n(a.right);
      };
      return n(this._root);
    }
  },
  BIe = _e("fileService");
function rd(e) {
  return e.create === !0;
}
var cr = (e => (e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink", e))(cr || {}),
  em = (e => (e[e.Readonly = 1] = "Readonly", e[e.Locked = 2] = "Locked", e))(em || {}),
  nm = (e => (e[e.None = 0] = "None", e[e.FileReadWrite = 2] = "FileReadWrite", e[e.FileOpenReadWriteClose = 4] = "FileOpenReadWriteClose", e[e.FileReadStream = 16] = "FileReadStream", e[e.FileFolderCopy = 8] = "FileFolderCopy", e[e.PathCaseSensitive = 1024] = "PathCaseSensitive", e[e.Readonly = 2048] = "Readonly", e[e.Trash = 4096] = "Trash", e[e.FileWriteUnlock = 8192] = "FileWriteUnlock", e[e.FileAtomicRead = 16384] = "FileAtomicRead", e[e.FileAtomicWrite = 32768] = "FileAtomicWrite", e[e.FileAtomicDelete = 65536] = "FileAtomicDelete", e[e.FileClone = 131072] = "FileClone", e[e.FileReaddirWithMetadata = 262144] = "FileReaddirWithMetadata", e))(nm || {}),
  FIe = 4,
  X8 = 2 * FIe,
  pn = (e => (e.FileExists = "EntryExists", e.FileNotFound = "EntryNotFound", e.FileNotADirectory = "EntryNotADirectory", e.FileIsADirectory = "EntryIsADirectory", e.FileExceedsStorageQuota = "EntryExceedsStorageQuota", e.FileTooLarge = "EntryTooLarge", e.FileWriteLocked = "EntryWriteLocked", e.NoPermissions = "NoPermissions", e.Unavailable = "Unavailable", e.Unknown = "Unknown", e))(pn || {}),
  Df = class R_e extends Error {
    constructor(n, a) {
      super(n), this.code = a;
    }
    static create(n, a) {
      const r = new R_e(n.toString(), a);
      return J8(r, a), r;
    }
  };
function bo(e, n) {
  return Df.create(e, n);
}
function qIe(e) {
  return e || bo(h(2023, null), "Unknown");
}
function J8(e, n) {
  return e.name = n ? `${n} (FileSystemError)` : "FileSystemError", e;
}
function Uf(e) {
  if (!e) return "Unknown";
  if (e instanceof Df) return e.code;
  const n = /^(.+) \(FileSystemError\)$/.exec(e.name);
  if (!n) return "Unknown";
  switch (n[1]) {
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
function HIe(e) {
  if (e instanceof QM) return e.fileOperationResult;
  if (qt(e)) return 11;
  switch (Uf(e)) {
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
var wf = (e => (e[e.UPDATED = 0] = "UPDATED", e[e.ADDED = 1] = "ADDED", e[e.DELETED = 2] = "DELETED", e))(wf || {}),
  VIe = class WI {
    constructor(n, a) {
      this.ignorePathCasing = a, this.correlationId = void 0, this.added = new nt(() => {
        const r = Pi.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawAdded.map(s => [s, !0])), r;
      }), this.updated = new nt(() => {
        const r = Pi.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawUpdated.map(s => [s, !0])), r;
      }), this.deleted = new nt(() => {
        const r = Pi.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawDeleted.map(s => [s, !0])), r;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const r of n) {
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
        this.correlationId !== WI.MIXED_CORRELATION && (typeof r.cId == "number" ? this.correlationId === void 0 ? this.correlationId = r.cId : this.correlationId !== r.cId && (this.correlationId = WI.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = WI.MIXED_CORRELATION));
      }
    }
    contains(n, ...a) {
      return this.doContains(n, {
        includeChildren: !1
      }, ...a);
    }
    affects(n, ...a) {
      return this.doContains(n, {
        includeChildren: !0
      }, ...a);
    }
    doContains(n, a, ...r) {
      if (!n) return !1;
      const s = r.length > 0;
      return !!((!s || r.includes(1)) && (this.added.value.get(n) || a.includeChildren && this.added.value.findSuperstr(n)) || (!s || r.includes(0)) && (this.updated.value.get(n) || a.includeChildren && this.updated.value.findSuperstr(n)) || (!s || r.includes(2)) && (this.deleted.value.findSubstr(n) || a.includeChildren && this.deleted.value.findSuperstr(n)));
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
    correlates(n) {
      return this.correlationId === n;
    }
    hasCorrelation() {
      return typeof this.correlationId == "number";
    }
  };
VIe.MIXED_CORRELATION = null;
function WIe(e, n, a) {
  return !e || !n || e === n || n.length > e.length ? !1 : (n.charAt(n.length - 1) !== Yn && (n += Yn), a ? XA(e, n) : e.indexOf(n) === 0);
}
var QM = class extends Error {
    constructor(e, n, a) {
      super(e), this.fileOperationResult = n, this.options = a;
    }
  },
  ZM = (e => (e[e.FILE_IS_DIRECTORY = 0] = "FILE_IS_DIRECTORY", e[e.FILE_NOT_FOUND = 1] = "FILE_NOT_FOUND", e[e.FILE_NOT_MODIFIED_SINCE = 2] = "FILE_NOT_MODIFIED_SINCE", e[e.FILE_MODIFIED_SINCE = 3] = "FILE_MODIFIED_SINCE", e[e.FILE_MOVE_CONFLICT = 4] = "FILE_MOVE_CONFLICT", e[e.FILE_WRITE_LOCKED = 5] = "FILE_WRITE_LOCKED", e[e.FILE_PERMISSION_DENIED = 6] = "FILE_PERMISSION_DENIED", e[e.FILE_TOO_LARGE = 7] = "FILE_TOO_LARGE", e[e.FILE_INVALID_PATH = 8] = "FILE_INVALID_PATH", e[e.FILE_NOT_DIRECTORY = 9] = "FILE_NOT_DIRECTORY", e[e.FILE_OTHER_ERROR = 10] = "FILE_OTHER_ERROR", e[e.FILE_CANCELED = 11] = "FILE_CANCELED", e))(ZM || {}),
  KIe = "";
function Q8(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
var as = class si {
  static formatSize(n) {
    return Ht(n) || (n = 0), n < si.KB ? h(2024, null, n.toFixed(0)) : n < si.MB ? h(2025, null, (n / si.KB).toFixed(2)) : n < si.GB ? h(2026, null, (n / si.MB).toFixed(2)) : n < si.TB ? h(2027, null, (n / si.GB).toFixed(2)) : h(2028, null, (n / si.TB).toFixed(2));
  }
};
as.KB = 1024, as.MB = as.KB * as.KB, as.GB = as.MB * as.KB, as.TB = as.GB * as.KB;
var Z8 = as;
T();
var $Ie = class extends pe {
    constructor(e, n = "", a = "", r = !0, s) {
      super(), this._onDidChange = this._register(new w()), this.onDidChange = this._onDidChange.event, this._enabled = !0, this._id = e, this._label = n, this._cssClass = a, this._enabled = r, this._actionCallback = s;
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
    async run(e, n) {
      this._actionCallback && (await this._actionCallback(e));
    }
  },
  zIe = class C2 {
    constructor() {
      this.id = C2.ID, this.label = "", this.tooltip = "", this.class = "separator", this.enabled = !1, this.checked = !1;
    }
    static join(...n) {
      let a = [];
      for (const r of n) r.length && (a.length ? a = [...a, new C2(), ...r] : a = r);
      return a;
    }
    async run() {}
  };
zIe.ID = "vs.actions.separator";
var YIe = class S_e extends $Ie {
  constructor() {
    super(S_e.ID, h(44, null), void 0, !1);
  }
};
YIe.ID = "vs.actions.empty";
var jIe = {
    EditorPane: "workbench.contributions.editors",
    EditorFactory: "workbench.contributions.editor.inputFactories"
  },
  XIe = {
    id: "default",
    displayName: h(4354, null),
    providerDisplayName: h(4355, null)
  };
function Lf(e) {
  if (Do(e)) return !1;
  const n = e;
  return n?.original !== void 0 && n.modified !== void 0;
}
function eq(e) {
  if (Do(e)) return !1;
  const n = e;
  return !n || n.resources && !Array.isArray(n.resources) ? !1 : !!n.resources || !!n.multiDiffSource;
}
function nq(e) {
  if (Do(e)) return !1;
  const n = e;
  return Array.isArray(n?.resources) && n.resources.every(a => A.isUri(a));
}
function eO(e) {
  if (Do(e) || Lf(e)) return !1;
  const n = e;
  return n?.primary !== void 0 && n.secondary !== void 0;
}
function Gf(e) {
  if (Do(e)) return !1;
  const n = e;
  return A.isUri(n?.base?.resource) && A.isUri(n?.input1?.resource) && A.isUri(n?.input2?.resource) && A.isUri(n?.result?.resource);
}
var JIe = class {
    constructor() {
      this.mapIdToSaveSource = new Map();
    }
    registerSource(e, n) {
      let a = this.mapIdToSaveSource.get(e);
      return a || (a = {
        source: e,
        label: n
      }, this.mapIdToSaveSource.set(e, a)), a.source;
    }
    getSourceLabel(e) {
      return this.mapIdToSaveSource.get(e)?.label ?? e;
    }
  },
  ekt = new JIe(),
  QIe = class extends pe {};
function Do(e) {
  return e instanceof QIe;
}
function ZIe(e) {
  const n = e;
  return A.isUri(n?.preferredResource);
}
function eAe(e) {
  const n = e;
  return Do(n?.primary) && Do(n?.secondary);
}
function nAe(e) {
  const n = e;
  return Do(n?.modified) && Do(n?.original);
}
var aAe = class {
    getOriginalUri(e, n) {
      if (!e) return;
      if (Gf(e)) return aq.getOriginalUri(e.result, n);
      if (n?.supportSideBySide) {
        const {
          primary: r,
          secondary: s
        } = this.getSideEditors(e);
        if (r && s) {
          if (n?.supportSideBySide === 3) return {
            primary: this.getOriginalUri(r, {
              filterByScheme: n.filterByScheme
            }),
            secondary: this.getOriginalUri(s, {
              filterByScheme: n.filterByScheme
            })
          };
          if (n?.supportSideBySide === 4) return this.getOriginalUri(r, {
            filterByScheme: n.filterByScheme
          }) ?? this.getOriginalUri(s, {
            filterByScheme: n.filterByScheme
          });
          e = n.supportSideBySide === 1 ? r : s;
        }
      }
      if (Lf(e) || eq(e) || eO(e) || Gf(e) || nq(e)) return;
      const a = ZIe(e) ? e.preferredResource : e.resource;
      return !a || !n || !n.filterByScheme ? a : this.filterUri(a, n.filterByScheme);
    }
    getSideEditors(e) {
      return eAe(e) || eO(e) ? {
        primary: e.primary,
        secondary: e.secondary
      } : nAe(e) || Lf(e) ? {
        primary: e.modified,
        secondary: e.original
      } : {
        primary: void 0,
        secondary: void 0
      };
    }
    getCanonicalUri(e, n) {
      if (!e) return;
      if (Gf(e)) return aq.getCanonicalUri(e.result, n);
      if (n?.supportSideBySide) {
        const {
          primary: r,
          secondary: s
        } = this.getSideEditors(e);
        if (r && s) {
          if (n?.supportSideBySide === 3) return {
            primary: this.getCanonicalUri(r, {
              filterByScheme: n.filterByScheme
            }),
            secondary: this.getCanonicalUri(s, {
              filterByScheme: n.filterByScheme
            })
          };
          if (n?.supportSideBySide === 4) return this.getCanonicalUri(r, {
            filterByScheme: n.filterByScheme
          }) ?? this.getCanonicalUri(s, {
            filterByScheme: n.filterByScheme
          });
          e = n.supportSideBySide === 1 ? r : s;
        }
      }
      if (Lf(e) || eq(e) || eO(e) || Gf(e) || nq(e)) return;
      const a = e.resource;
      return !a || !n || !n.filterByScheme ? a : this.filterUri(a, n.filterByScheme);
    }
    filterUri(e, n) {
      if (Array.isArray(n)) {
        if (n.some(a => e.scheme === a)) return e;
      } else if (n === e.scheme) return e;
    }
  },
  aq = new aAe(),
  tAe = class {
    constructor() {
      this.editorSerializerConstructors = new Map(), this.editorSerializerInstances = new Map();
    }
    start(e) {
      const n = this.instantiationService ??= e.get(kf);
      for (const [a, r] of this.editorSerializerConstructors) this.createEditorSerializer(a, r, n);
      this.editorSerializerConstructors.clear();
    }
    createEditorSerializer(e, n, a) {
      const r = a.createInstance(n);
      this.editorSerializerInstances.set(e, r);
    }
    registerFileEditorFactory(e) {
      if (this.fileEditorFactory) throw new Error("Can only register one file editor factory.");
      this.fileEditorFactory = e;
    }
    getFileEditorFactory() {
      return Oc(this.fileEditorFactory);
    }
    registerEditorSerializer(e, n) {
      if (this.editorSerializerConstructors.has(e) || this.editorSerializerInstances.has(e)) throw new Error(`A editor serializer with type ID '${e}' was already registered.`);
      return this.instantiationService ? this.createEditorSerializer(e, n, this.instantiationService) : this.editorSerializerConstructors.set(e, n), de(() => {
        this.editorSerializerConstructors.delete(e), this.editorSerializerInstances.delete(e);
      });
    }
    getEditorSerializer(e) {
      return this.editorSerializerInstances.get(typeof e == "string" ? e : e.typeId);
    }
  };
Ya.add(jIe.EditorFactory, new tAe()), T(), T();
function tq() {
  return Object.create(null);
}
var am = "**",
  nO = "/",
  xf = "[/\\\\]",
  Bf = "[^/\\\\]",
  rAe = /\//g;
function rq(e, n) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${Bf}*?`;
    default:
      return `(?:${xf}|${Bf}+${xf}${n ? `|${xf}${Bf}+` : ""})*?`;
  }
}
function i_(e, n) {
  if (!e) return [];
  const a = [];
  let r = !1,
    s = !1,
    o = "";
  for (const i of e) {
    switch (i) {
      case n:
        if (!r && !s) {
          a.push(o), o = "";
          continue;
        }
        break;
      case "{":
        r = !0;
        break;
      case "}":
        r = !1;
        break;
      case "[":
        s = !0;
        break;
      case "]":
        s = !1;
        break;
    }
    o += i;
  }
  return o && a.push(o), a;
}
function sq(e) {
  if (!e) return "";
  let n = "";
  const a = i_(e, nO);
  if (a.every(r => r === am)) n = ".*";else {
    let r = !1;
    a.forEach((s, o) => {
      if (s === am) {
        if (r) return;
        n += rq(2, o === a.length - 1);
      } else {
        let i = !1,
          l = "",
          m = !1,
          d = "";
        for (const u of s) {
          if (u !== "}" && i) {
            l += u;
            continue;
          }
          if (m && (u !== "]" || !d)) {
            let p;
            u === "-" ? p = u : (u === "^" || u === "!") && !d ? p = "^" : u === nO ? p = "" : p = Ei(u), d += p;
            continue;
          }
          switch (u) {
            case "{":
              i = !0;
              continue;
            case "[":
              m = !0;
              continue;
            case "}":
              {
                const _ = `(?:${i_(l, ",").map(g => sq(g)).join("|")})`;
                n += _, i = !1, l = "";
                break;
              }
            case "]":
              {
                n += "[" + d + "]", m = !1, d = "";
                break;
              }
            case "?":
              n += Bf;
              continue;
            case "*":
              n += rq(1);
              continue;
            default:
              n += Ei(u);
          }
        }
        o < a.length - 1 && (a[o + 1] !== am || o + 2 < a.length) && (n += xf);
      }
      r = s === am;
    });
  }
  return n;
}
var sAe = /^\*\*\/\*\.[\w\.-]+$/,
  oAe = /^\*\*\/([\w\.-]+)\/?$/,
  iAe = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/,
  lAe = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/,
  mAe = /^\*\*((\/[\w\.-]+)+)\/?$/,
  cAe = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/,
  oq = new Rp(1e4),
  iq = function () {
    return !1;
  },
  Ds = function () {
    return null;
  };
function aO(e, n) {
  if (!e) return Ds;
  let a;
  typeof e != "string" ? a = e.pattern : a = e, a = a.trim();
  const r = n.ignoreCase ?? !1,
    s = n.ignoreCase ?? !oa,
    o = {
      ...n,
      equals: r ? yr : (d, u) => d === u,
      endsWith: r ? Xve : (d, u) => d.endsWith(u),
      isEqualOrParent: (d, u) => jr(d, u, s)
    },
    i = `${r ? a.toLowerCase() : a}_${!!n.trimForExclusions}_${r}`;
  let l = oq.get(i);
  if (l) return lq(l, e, o);
  let m;
  return sAe.test(a) ? l = uAe(a.substring(4), a, o) : (m = oAe.exec(tO(a, o))) ? l = pAe(m[1], a, o) : (n.trimForExclusions ? lAe : iAe).test(a) ? l = _Ae(a, o) : (m = mAe.exec(tO(a, o))) ? l = mq(m[1].substring(1), a, !0, o) : (m = cAe.exec(tO(a, o))) ? l = mq(m[1], a, !1, o) : l = TAe(a, o), oq.set(i, l), lq(l, e, o);
}
function dAe(e, n) {
  const a = n.length;
  if (a === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const r = Yn.charCodeAt(0),
    s = n.charCodeAt(a - 1) === r;
  let o = !0;
  for (let i = 0; i < a; i++) if (n.charCodeAt(i) > 127) {
    o = !1;
    break;
  }
  if (o) {
    const i = n.toLowerCase(),
      l = u => u >= 65 && u <= 90 ? u + 32 : u,
      m = l(i.charCodeAt(0)),
      d = a > 1 ? l(i.charCodeAt(a - 1)) : m;
    return {
      ...e,
      isEqualOrParent(u, p) {
        if (u.length < a) return !1;
        if (u.length > a) {
          const g = s ? a - 1 : a;
          if (u.charCodeAt(g) !== r) return !1;
        }
        let _ = u.charCodeAt(0);
        if (_ !== m) {
          if (_ > 127) return jr(u, n, !0);
          if (_ = l(_), _ !== m) return !1;
        }
        if (a > 1) {
          let g = u.charCodeAt(a - 1);
          if (g !== d) {
            if (g > 127) return jr(u, n, !0);
            if (g = l(g), g !== d) return !1;
          }
        }
        for (let g = 0; g < a; g++) {
          const v = u.charCodeAt(g),
            R = i.charCodeAt(g);
          if (v === R) continue;
          if (v > 127) return jr(u, n, !0);
          let E = v;
          if (E >= 65 && E <= 90 && (E += 32), E !== R) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(i, l) {
      return jr(i, n, !0);
    }
  };
}
function lq(e, n, a) {
  if (typeof n == "string") return e;
  const r = n.base,
    s = r.length,
    i = a.ignoreCase ?? !oa ? dAe(a, r) : a,
    l = Yn.charCodeAt(0),
    m = function (d, u) {
      if (!i.isEqualOrParent(d, r)) return null;
      let p = s;
      for (; p < d.length && d.charCodeAt(p) === l;) p++;
      return e(d.substring(p), u);
    };
  return m.allBasenames = e.allBasenames, m.allPaths = e.allPaths, m.basenames = e.basenames, m.patterns = e.patterns, m;
}
function tO(e, n) {
  return n.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function uAe(e, n, a) {
  return function (r, s) {
    return typeof r == "string" && a.endsWith(r, e) ? n : null;
  };
}
function pAe(e, n, a) {
  const r = `/${e}`,
    s = `\\${e}`,
    o = function (l, m) {
      return typeof l != "string" ? null : m ? a.equals(m, e) ? n : null : a.equals(l, e) || a.endsWith(l, r) || a.endsWith(l, s) ? n : null;
    },
    i = [e];
  return o.basenames = i, o.patterns = [n], o.allBasenames = i, o;
}
function _Ae(e, n) {
  const a = uq(e.slice(1, -1).split(",").map(l => aO(l, n)).filter(l => l !== Ds), e),
    r = a.length;
  if (!r) return Ds;
  if (r === 1) return a[0];
  const s = function (l, m) {
      for (let d = 0, u = a.length; d < u; d++) if (a[d](l, m)) return e;
      return null;
    },
    o = a.find(l => !!l.allBasenames);
  o && (s.allBasenames = o.allBasenames);
  const i = a.reduce((l, m) => m.allPaths ? l.concat(m.allPaths) : l, []);
  return i.length && (s.allPaths = i), s;
}
function mq(e, n, a, r) {
  const s = Yn === ln.sep,
    o = s ? e : e.replace(rAe, Yn),
    i = Yn + o,
    l = ln.sep + e;
  let m;
  return a ? m = function (d, u) {
    return typeof d == "string" && (r.equals(d, o) || r.endsWith(d, i) || !s && (r.equals(d, e) || r.endsWith(d, l))) ? n : null;
  } : m = function (d, u) {
    return typeof d == "string" && (r.equals(d, o) || !s && r.equals(d, e)) ? n : null;
  }, m.allPaths = [(a ? "*/" : "./") + e], m;
}
function TAe(e, n) {
  try {
    const a = new RegExp(`^${sq(e)}$`, n.ignoreCase ? "i" : void 0);
    return function (r) {
      return a.lastIndex = 0, typeof r == "string" && a.test(r) ? e : null;
    };
  } catch {
    return Ds;
  }
}
function tm(e, n, a) {
  return !e || typeof n != "string" ? !1 : typeof a == "function" ? dr(e)(n, void 0, a) : dr(e, a)(n);
}
function dr(e, n = {}) {
  if (!e) return iq;
  if (typeof e == "string" || gAe(e)) {
    const a = aO(e, n);
    if (a === Ds) return iq;
    const r = function (s, o) {
      return !!a(s, o);
    };
    return a.allBasenames && (r.allBasenames = a.allBasenames), a.allPaths && (r.allPaths = a.allPaths), r;
  }
  return kAe(e, n);
}
function gAe(e) {
  const n = e;
  return n ? typeof n.base == "string" && typeof n.pattern == "string" : !1;
}
function cq(e) {
  return e.allBasenames || [];
}
function dq(e) {
  return e.allPaths || [];
}
function kAe(e, n) {
  const a = uq(Object.getOwnPropertyNames(e).map(l => vAe(l, e[l], n)).filter(l => l !== Ds)),
    r = a.length;
  if (!r) return Ds;
  if (!a.some(l => !!l.requiresSiblings)) {
    if (r === 1) return a[0];
    const l = function (u, p) {
        for (let _ = 0, g = a.length; _ < g; _++) {
          const v = a[_](u, p);
          if (typeof v == "string") return v;
        }
        return null;
      },
      m = a.find(u => !!u.allBasenames);
    m && (l.allBasenames = m.allBasenames);
    const d = a.reduce((u, p) => p.allPaths ? u.concat(p.allPaths) : u, []);
    return d.length && (l.allPaths = d), l;
  }
  const s = function (l, m, d) {
      let u, p;
      for (let _ = 0, g = a.length; _ < g; _++) {
        const v = a[_];
        v.requiresSiblings && d && (m || (m = Zn(l)), u || (u = m.substr(0, m.length - hh(l).length)));
        const R = v(l, m, u, d);
        if (typeof R == "string") return R;
        Eo(R) && (p || (p = []), p.push(R));
      }
      return p ? (async () => {
        for (const _ of p) {
          const g = await _;
          if (typeof g == "string") return g;
        }
        return null;
      })() : null;
    },
    o = a.find(l => !!l.allBasenames);
  o && (s.allBasenames = o.allBasenames);
  const i = a.reduce((l, m) => m.allPaths ? l.concat(m.allPaths) : l, []);
  return i.length && (s.allPaths = i), s;
}
function vAe(e, n, a) {
  if (n === !1) return Ds;
  const r = aO(e, a);
  if (r === Ds) return Ds;
  if (typeof n == "boolean") return r;
  if (n) {
    const s = n.when;
    if (typeof s == "string") {
      const o = (i, l, m, d) => {
        if (!d || !r(i, l)) return null;
        const u = s.replace("$(basename)", () => m),
          p = d(u);
        return Eo(p) ? p.then(_ => _ ? e : null) : p ? e : null;
      };
      return o.requiresSiblings = !0, o;
    }
  }
  return r;
}
function uq(e, n) {
  const a = e.filter(l => !!l.basenames);
  if (a.length < 2) return e;
  const r = a.reduce((l, m) => {
    const d = m.basenames;
    return d ? l.concat(d) : l;
  }, []);
  let s;
  if (n) {
    s = [];
    for (let l = 0, m = r.length; l < m; l++) s.push(n);
  } else s = a.reduce((l, m) => {
    const d = m.patterns;
    return d ? l.concat(d) : l;
  }, []);
  const o = function (l, m) {
    if (typeof l != "string") return null;
    if (!m) {
      let u;
      for (u = l.length; u > 0; u--) {
        const p = l.charCodeAt(u - 1);
        if (p === 47 || p === 92) break;
      }
      m = l.substr(u);
    }
    const d = r.indexOf(m);
    return d !== -1 ? s[d] : null;
  };
  o.basenames = r, o.patterns = s, o.allBasenames = r;
  const i = e.filter(l => !l.basenames);
  return i.push(o), i;
}
function pq(e, n) {
  return fr(e, n, (a, r) => typeof a == "string" && typeof r == "string" ? a === r : typeof a != "string" && typeof r != "string" ? a.base === r.base && a.pattern === r.pattern : !1);
}
T();
var hAe = _e("notebookDocumentService"),
  rO = ["W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f"],
  fAe = new RegExp(`^[${rO.join("")}]+`),
  _q = 7;
function sO(e) {
  if (e.scheme !== ue.vscodeNotebookCell) return;
  const n = e.fragment.indexOf("s");
  if (n < 0) return;
  const a = parseInt(e.fragment.substring(0, n).replace(fAe, ""), _q),
    r = Ah(e.fragment.substring(n + 1)).toString();
  if (!isNaN(a)) return {
    handle: a,
    notebook: e.with({
      scheme: r,
      fragment: null
    })
  };
}
function EAe(e, n) {
  const a = n.toString(_q),
    s = `${a.length < rO.length ? rO[a.length - 1] : "z"}${a}s${Ap($.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: ue.vscodeNotebookCell,
    fragment: s
  });
}
function RAe(e) {
  if (e.scheme !== ue.vscodeNotebookMetadata) return;
  const n = Ah(e.fragment).toString();
  return e.with({
    scheme: n,
    fragment: null
  });
}
function SAe(e) {
  const n = `${Ap($.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: ue.vscodeNotebookMetadata,
    fragment: n
  });
}
function Tq(e) {
  if (e.scheme !== ue.vscodeNotebookCellOutput) return;
  const n = new URLSearchParams(e.query),
    a = n.get("openIn");
  if (!a) return;
  const r = n.get("outputId") ?? void 0,
    s = sO(e.with({
      scheme: ue.vscodeNotebookCell,
      query: null
    })),
    o = n.get("outputIndex") ? parseInt(n.get("outputIndex") || "", 10) : void 0;
  return {
    notebook: s ? s.notebook : e.with({
      scheme: n.get("notebookScheme") || ue.file,
      fragment: null,
      query: null
    }),
    openIn: a,
    outputId: r,
    outputIndex: o,
    cellHandle: s?.handle,
    cellFragment: e.fragment
  };
}
var yAe = class {
  constructor() {
    this._documents = new Ua();
  }
  getNotebook(e) {
    if (e.scheme === ue.vscodeNotebookCell) {
      const n = sO(e);
      if (n) {
        const a = this._documents.get(n.notebook);
        if (a) return a;
      }
    }
    if (e.scheme === ue.vscodeNotebookCellOutput) {
      const n = Tq(e);
      if (n) {
        const a = this._documents.get(n.notebook);
        if (a) return a;
      }
    }
    return this._documents.get(e);
  }
  addNotebookDocument(e) {
    this._documents.set(e.uri, e);
  }
  removeNotebookDocument(e) {
    this._documents.delete(e.uri);
  }
};
$e(hAe, yAe, 1);
var l_ = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(l_ || {}),
  nkt = ["application/json", "application/javascript", "text/html", "image/svg+xml", bs.latex, bs.markdown, "image/png", "image/jpeg", bs.text],
  akt = [bs.latex, bs.markdown, "application/json", "text/html", "image/svg+xml", "image/png", "image/jpeg", bs.text],
  Ff = (e => (e[e.Unconfirmed = 1] = "Unconfirmed", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(Ff || {}),
  Us = (e => (e[e.ModelChange = 1] = "ModelChange", e[e.Move = 2] = "Move", e[e.ChangeCellLanguage = 5] = "ChangeCellLanguage", e[e.Initialize = 6] = "Initialize", e[e.ChangeCellMetadata = 7] = "ChangeCellMetadata", e[e.Output = 8] = "Output", e[e.OutputItem = 9] = "OutputItem", e[e.ChangeCellContent = 10] = "ChangeCellContent", e[e.ChangeDocumentMetadata = 11] = "ChangeDocumentMetadata", e[e.ChangeCellInternalMetadata = 12] = "ChangeCellInternalMetadata", e[e.ChangeCellMime = 13] = "ChangeCellMime", e[e.Unknown = 100] = "Unknown", e))(Us || {}),
  gq = (e => (e[e.Replace = 1] = "Replace", e[e.Output = 2] = "Output", e[e.Metadata = 3] = "Metadata", e[e.CellLanguage = 4] = "CellLanguage", e[e.DocumentMetadata = 5] = "DocumentMetadata", e[e.Move = 6] = "Move", e[e.OutputItems = 7] = "OutputItems", e[e.PartialMetadata = 8] = "PartialMetadata", e[e.PartialInternalMetadata = 9] = "PartialInternalMetadata", e))(gq || {}),
  kq;
(e => {
  e.scheme = ue.vscodeNotebookMetadata;
  function n(r) {
    return SAe(r);
  }
  e.generate = n;
  function a(r) {
    return RAe(r);
  }
  e.parse = a;
})(kq || (kq = {}));
var vq;