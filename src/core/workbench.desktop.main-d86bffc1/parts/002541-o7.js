function o7(e) {
  return e.isBestOfNSubcomposer ? !1 : !!(e.composerId.startsWith(MTt) || e.subagentInfo?.parentComposerId);
}
TBn(), BN(), e9(), I(), Mn(), nt(), wi(), DI(), we();
var Sjn = vn("AIFeedbackOpenService"),
  fra = class extends Ee {
    constructor(e, t, n) {
      super(), this.layoutService = e, this.instantiationService = t, this.commandService = n, this.storageId = "aiFeedback.open.service", this.popupListeners = [], this.closePopupListeners = [], this.openPopup = () => {
        for (let i of this.popupListeners) i(this.layoutService, this.instantiationService, this.commandService);
      }, this.closePopup = () => {
        for (let i of this.closePopupListeners) i();
      }, this.addPopupListener = i => {
        this.popupListeners.push(i);
      }, this.addClosePopupListener = i => {
        this.closePopupListeners.push(i);
      };
    }
    dispose() {
      super.dispose();
    }
  };
fra = re([C(0, kC), C(1, wt), C(2, Wn)], fra), un(Sjn, fra, 1), JG(), DN(), I(), Qt(), Em(), UA(), Nc(), NV(), I(), Qt(), wI(), ga(), lc(), Ls(), br(), we(), dw(), Ct(), Ui(), I();
var H2y = class {
    constructor(e) {
      this.root = new oKp();
      for (const [t, n] of e) for (const i of n) this.root.add(t, i);
    }
    toString() {
      return this.root.toString();
    }
    getAttributes(e, t) {
      const n = e.lastIndexOf(".");
      return n < 1 ? {
        dirname: t,
        basename: e,
        extname: ""
      } : {
        dirname: t,
        basename: e.substring(0, n),
        extname: e.substring(n + 1)
      };
    }
    nest(e, t) {
      const n = new oKp();
      for (const s of e) {
        const o = this.getAttributes(s, t),
          a = this.root.get(s, o);
        for (const c of a) n.add(c, s);
      }
      const i = (s, o = new Set()) => {
          if (o.has(s)) return [];
          o.add(s);
          const a = this.getAttributes(s, t),
            c = n.get(s, a);
          return c.length === 0 ? [s] : c.length === 1 && c[0] === s ? [s] : c.flatMap(l => i(l, o));
        },
        r = new Map();
      for (const s of e) {
        let o = i(s);
        o.length === 0 && (o = [s]);
        for (const a of o) {
          let c = r.get(a);
          c || r.set(a, c = new Set()), s !== a && c.add(s);
        }
      }
      return r;
    }
  },
  oKp = class ueg {
    constructor() {
      this.value = new W2y(), this.map = new Map();
    }
    add(t, n) {
      if (t === "") this.value.add(t, n);else if (t[0] === "*") this.value.add(t, n);else {
        const i = t[0],
          r = t.slice(1);
        let s = this.map.get(i);
        s || this.map.set(i, s = new ueg()), s.add(r, n);
      }
    }
    get(t, n) {
      const i = [];
      i.push(...this.value.get(t, n));
      const r = t[0],
        s = t.slice(1),
        o = this.map.get(r);
      return o && i.push(...o.get(s, n)), i;
    }
    toString(t = "") {
      const n = [];
      return this.value.hasItems && n.push(`* => 
` + this.value.toString(t + "  ")), [...this.map.entries()].map(([i, r]) => n.push("^" + i + ` => 
` + r.toString(t + "  "))), n.map(i => t + i).join(`
`);
    }
  },
  W2y = class deg {
    constructor() {
      this.star = [], this.epsilon = [], this.map = new Map(), this.hasItems = !1;
    }
    add(t, n) {
      if (this.hasItems = !0, t === "*") this.star.push(new cKp(n));else if (t === "") this.epsilon.push(new cKp(n));else {
        const i = t[t.length - 1],
          r = t.slice(0, t.length - 1);
        if (i === "*") throw Error("Unexpected star in SufTrie key: " + t);
        {
          let s = this.map.get(i);
          s || this.map.set(i, s = new deg()), s.add(r, n);
        }
      }
    }
    get(t, n) {
      const i = [];
      t === "" && i.push(...this.epsilon.map(a => a.substitute(n))), this.star.length && i.push(...this.star.map(a => a.substitute(n, t)));
      const r = t[t.length - 1],
        s = t.slice(0, t.length - 1),
        o = this.map.get(r);
      return o && i.push(...o.get(s, n)), i;
    }
    toString(t = "") {
      const n = [];
      return this.star.length && n.push("* => " + this.star.join("; ")), this.epsilon.length && n.push("\u03B5 => " + this.epsilon.join("; ")), [...this.map.entries()].map(([i, r]) => n.push(i + `$ => 
` + r.toString(t + "  "))), n.map(i => t + i).join(`
`);
    }
  },
  aKp = /\$[({](capture|basename|dirname|extname)[)}]/g,
  cKp = class {
    constructor(e) {
      this.tokens = [], aKp.lastIndex = 0;
      let t,
        n = 0;
      for (; t = aKp.exec(e);) {
        const i = e.slice(n, t.index);
        this.tokens.push(i);
        const r = t[1];
        switch (r) {
          case "basename":
          case "dirname":
          case "extname":
          case "capture":
            this.tokens.push({
              capture: r
            });
            break;
          default:
            throw Error("unknown substitution type: " + r);
        }
        n = t.index + t[0].length;
      }
      if (n !== e.length) {
        const i = e.slice(n, e.length);
        this.tokens.push(i);
      }
    }
    substitute(e, t) {
      return this.tokens.map(n => {
        if (typeof n == "string") return n;
        switch (n.capture) {
          case "basename":
            return e.basename;
          case "dirname":
            return e.dirname;
          case "extname":
            return e.extname;
          case "capture":
            return t || "";
        }
      }).join("");
    }
  };
Ir();
var G2y = class {
    constructor(e, t, n, i, r) {
      this.contextService = e, this.uriIdentityService = t, this._onDidChangeRoots = new be();
      const s = () => this._roots = this.contextService.getWorkspace().folders.map(o => new a7(o.uri, n, i, r, void 0, !0, !1, !1, !1, o.name));
      s(), this._listener = this.contextService.onDidChangeWorkspaceFolders(() => {
        s(), this._onDidChangeRoots.fire();
      });
    }
    get roots() {
      return this._roots;
    }
    get onDidChangeRoots() {
      return this._onDidChangeRoots.event;
    }
    findAll(e) {
      return id(this.roots.map(t => t.find(e)));
    }
    findClosest(e) {
      const t = this.contextService.getWorkspaceFolder(e);
      if (t) {
        const n = this.roots.find(i => this.uriIdentityService.extUri.isEqual(i.resource, t.uri));
        if (n) return n.find(e);
      }
      return null;
    }
    dispose() {
      Oo(this._listener);
    }
  },
  lKp = class ncn {
    constructor(t, n, i, r, s, o, a, c, l, u = _D(t), h, p = !1) {
      this.resource = t, this.fileService = n, this.configService = i, this.filesConfigService = r, this._parent = s, this._isDirectory = o, this._isSymbolicLink = a, this._readonly = c, this._locked = l, this._name = u, this._mtime = h, this._unknown = p, this.error = void 0, this._isExcluded = !1, this.markedAsFindResult = !1, this._isDirectoryResolved = !1;
    }
    get isExcluded() {
      return this._isExcluded ? !0 : this._parent ? this._parent.isExcluded : !1;
    }
    set isExcluded(t) {
      this._isExcluded = t;
    }
    hasChildren(t) {
      return this.hasNests ? this.nestedChildren?.some(n => t(n)) ?? !1 : this.isDirectory;
    }
    get hasNests() {
      return !!this.nestedChildren?.length;
    }
    get isDirectoryResolved() {
      return this._isDirectoryResolved;
    }
    get isSymbolicLink() {
      return !!this._isSymbolicLink;
    }
    get isDirectory() {
      return !!this._isDirectory;
    }
    get isReadonly() {
      return this.filesConfigService.isReadonly(this.resource, {
        resource: this.resource,
        name: this.name,
        readonly: this._readonly,
        locked: this._locked
      });
    }
    get mtime() {
      return this._mtime;
    }
    get name() {
      return this._name;
    }
    get isUnknown() {
      return this._unknown;
    }
    get parent() {
      return this._parent;
    }
    get root() {
      return this._parent ? this._parent.root : this;
    }
    get children() {
      return new Map();
    }
    updateName(t) {
      this._parent?.removeChild(this), this._name = t, this._parent?.addChild(this);
    }
    getId() {
      let t = this.root.resource.toString() + "::" + this.resource.toString();
      return this.isMarkedAsFiltered() && (t += "::findFilterResult"), t;
    }
    toString() {
      return `ExplorerItem: ${this.name}`;
    }
    get isRoot() {
      return this === this.root;
    }
    static create(t, n, i, r, s, o) {
      const a = new ncn(r.resource, t, n, i, s, r.isDirectory, r.isSymbolicLink, r.readonly, r.locked, r.name, r.mtime, !r.isFile && !r.isDirectory);
      if (a.isDirectory && (a._isDirectoryResolved = !!r.children || !!o && o.some(c => P3(c, a.resource)), r.children)) for (let c = 0, l = r.children.length; c < l; c++) {
        const u = ncn.create(t, n, i, r.children[c], a, o);
        a.addChild(u);
      }
      return a;
    }
    static mergeLocalWithDisk(t, n) {
      if (t.resource.toString() !== n.resource.toString()) return;
      const i = t.isDirectory || n.isDirectory;
      if (!(i && n._isDirectoryResolved && !t._isDirectoryResolved) && (n.resource = t.resource, n.isRoot || n.updateName(t.name), n._isDirectory = t.isDirectory, n._mtime = t.mtime, n._isDirectoryResolved = t._isDirectoryResolved, n._isSymbolicLink = t.isSymbolicLink, n.error = t.error, i && t._isDirectoryResolved)) {
        const r = new $c();
        n.children.forEach(s => {
          r.set(s.resource, s);
        }), n.children.clear(), t.children.forEach(s => {
          const o = r.get(s.resource);
          o ? (ncn.mergeLocalWithDisk(s, o), n.addChild(o), r.delete(s.resource)) : n.addChild(s);
        }), r.forEach(s => {
          s instanceof uSr && n.addChild(s);
        });
      }
    }
    addChild(t) {
      t._parent = this, t.updateResource(!1), this.children.set(this.getPlatformAwareName(t.name), t);
    }
    getChild(t) {
      return this.children.get(this.getPlatformAwareName(t));
    }
    fetchChildren(t) {
      const n = this.configService.getValue({
        resource: this.root.resource
      }).explorer.fileNesting;
      return n.enabled && this.nestedChildren ? this.nestedChildren : (async () => {
        if (!this._isDirectoryResolved) {
          const r = t === "modified";
          this.error = void 0;
          try {
            const s = await this.fileService.resolve(this.resource, {
                resolveSingleChildDescendants: !0,
                resolveMetadata: r
              }),
              o = ncn.create(this.fileService, this.configService, this.filesConfigService, s, this);
            ncn.mergeLocalWithDisk(o, this);
          } catch (s) {
            throw this.error = s, s;
          }
          this._isDirectoryResolved = !0;
        }
        const i = [];
        if (n.enabled) {
          const r = [],
            s = [];
          for (const a of this.children.entries()) a[1].nestedParent = void 0, a[1].isDirectory ? s.push(a) : r.push(a);
          const o = this.fileNester.nest(r.map(([a]) => a), this.getPlatformAwareName(this.name));
          for (const [a, c] of r) {
            const l = o.get(a);
            if (l !== void 0) {
              c.nestedChildren = [];
              for (const u of l.keys()) {
                const h = al(this.children.get(u));
                c.nestedChildren.push(h), h.nestedParent = c;
              }
              i.push(c);
            } else c.nestedChildren = void 0;
          }
          for (const [a, c] of s.values()) i.push(c);
        } else this.children.forEach(r => {
          i.push(r);
        });
        return i;
      })();
    }
    get fileNester() {
      if (!this.root._fileNester) {
        const t = this.configService.getValue({
            resource: this.root.resource
          }).explorer.fileNesting,
          n = Object.entries(t.patterns).filter(i => typeof i[0] == "string" && typeof i[1] == "string" && i[0] && i[1]).map(([i, r]) => [this.getPlatformAwareName(i.trim()), r.split(",").map(s => this.getPlatformAwareName(s.trim().replace(/\u200b/g, "").trim())).filter(s => s !== "")]);
        this.root._fileNester = new H2y(n);
      }
      return this.root._fileNester;
    }
    removeChild(t) {
      this.nestedChildren = void 0, this.children.delete(this.getPlatformAwareName(t.name));
    }
    forgetChildren() {
      this.children.clear(), this.nestedChildren = void 0, this._isDirectoryResolved = !1, this._fileNester = void 0;
    }
    getPlatformAwareName(t) {
      return this.fileService.hasCapability(this.resource, 1024) ? t : t.toLowerCase();
    }
    move(t) {
      this.nestedParent?.removeChild(this), this._parent?.removeChild(this), t.removeChild(this), t.addChild(this), this.updateResource(!0);
    }
    updateResource(t) {
      this._parent && (this.resource = Zr(this._parent.resource, this.name)), t && this.isDirectory && this.children.forEach(n => {
        n.updateResource(!0);
      });
    }
    rename(t) {
      this.updateName(t.name), this._mtime = t.mtime, this.updateResource(!0);
    }
    find(t) {
      const n = !this.fileService.hasCapability(t, 1024);
      return t && this.resource.scheme === t.scheme && jb(this.resource.authority, t.authority) && (n ? WKe(t.path, this.resource.path) : t.path.startsWith(this.resource.path)) ? this.findByPath(jre(t.path, su.sep), this.resource.path.length, n) : null;
    }
    findByPath(t, n, i) {
      if (Gts(jre(this.resource.path, su.sep), t, i)) return this;
      if (this.isDirectory) {
        for (; n < t.length && t[n] === su.sep;) n++;
        let r = t.indexOf(su.sep, n);
        r === -1 && (r = t.length);
        const s = t.substring(n, r),
          o = this.children.get(this.getPlatformAwareName(s));
        if (o) return o.findByPath(t, r, i);
      }
      return null;
    }
    isMarkedAsFiltered() {
      return this.markedAsFindResult;
    }
    markItemAndParentsAsFiltered() {
      this.markedAsFindResult = !0, this.parent?.markItemAndParentsAsFiltered();
    }
    unmarkItemAndChildren() {
      this.markedAsFindResult = !1, this.children.forEach(t => t.unmarkItemAndChildren());
    }
  };
re([Po], lKp.prototype, "children", null);
var a7 = lKp,
  uSr = class extends a7 {
    constructor(e, t, n, i, r) {
      super(Ae.file(""), e, t, n, i, r), this._isDirectoryResolved = !0;
    }
  };
br(), Tps(), nt(), Jt();
var tk = vn("explorerService");
function j2y(e) {
  const t = e.lastFocusedList,
    n = t?.getHTMLElement();
  if (n && yD(n)) {
    let i;
    if (t instanceof gR) {
      const r = t.getFocusedElements();
      r.length && (i = r[0]);
    } else if (t instanceof jU) {
      const r = t.getFocus();
      r.length && (i = r[0]);
    }
    return i;
  }
}
function fen(e, t, n) {
  if (Ae.isUri(e)) return e;
  const i = j2y(n);
  return i instanceof a7 ? i.resource : i instanceof HN ? i.getResource() : Cd.getOriginalUri(t.activeEditor, {
    supportSideBySide: Qd.PRIMARY
  });
}
function LWe(e, t, n, i, r) {
  const s = t.lastFocusedList,
    o = s?.getHTMLElement();
  if (o && yD(o)) {
    if (s instanceof jU && s.getFocus().every(u => u instanceof a7)) {
      const u = r.getContext(!0, !0);
      if (u.length) return u.map(h => h.resource);
    }
    if (s instanceof gR) {
      const u = id(s.getSelectedElements().filter(v => v instanceof HN).map(v => v.getResource())),
        h = s.getFocusedElements(),
        p = h.length ? h[0] : void 0;
      let g;
      if (Ae.isUri(e)) g = e.toString();else if (p instanceof HN) {
        const v = p.getResource();
        g = v ? v.toString() : void 0;
      }
      const f = u.findIndex(v => v.toString() === g);
      if (f !== -1) {
        const v = u[f];
        return u.splice(f, 1), u.unshift(v), u;
      }
    }
  }
  const c = i.activeGroup?.selectedEditors;
  if (c && c.length > 1 && Ae.isUri(e)) {
    const u = c.findIndex(h => h.matches({
      resource: e
    }));
    if (u !== -1) {
      const h = c[u];
      return c.splice(u, 1), c.unshift(h), c.map(p => Cd.getOriginalUri(p)).filter(p => !!p);
    }
  }
  const l = fen(e, n, t);
  return l ? [l] : [];
}
function uKp(e) {
  const t = e.get(fu).lastFocusedList,
    n = t?.getHTMLElement();
  if (n && yD(n) && t instanceof gR) {
    const i = id(t.getSelectedElements().filter(a => a instanceof HN)),
      r = t.getFocusedElements(),
      s = r.length ? r[0] : void 0;
    let o;
    return s instanceof HN && (o = s), i.some(a => a === o) ? i : o ? [o] : void 0;
  }
}
WR(), rg(), Urt(), jI(), KYt(), FKt(), Frt(), v2e(), Ty(), I(), we(), Ui(), rr(), dn(), W_();
var dKp = new Mt("composer.isCursorOnLint", !1),
  V2y = new Map([[ac.Error, 0], [ac.Warning, 1], [ac.AI, 2]]);
function hKp(e, t) {
  const n = e.getModel(),
    i = e.getPosition();
  if (!n || !i) return;
  let r,
    s = 1 / 0;
  for (const o of t.read({
    resource: n.uri
  })) {
    const a = V2y.get(o.severity);
    a !== void 0 && a < s && _t.containsPosition(o, i) && (r = o, s = a);
  }
  return r;
}
var kjn = class extends Ee {
  constructor(e, t, n) {
    super(), this.editor = e, this.markerService = n, this.cursorOnLint = dKp.bindTo(t), this._register(e.onDidChangeCursorPosition(() => this.update())), this._register(e.onDidChangeModel(() => this.update())), this._register(n.onMarkerChanged(i => {
      const r = e.getModel();
      r && i.some(s => xc(s, r.uri)) && this.update();
    })), this.update();
  }
  update() {
    this.cursorOnLint.set(hKp(this.editor, this.markerService) !== void 0);
  }
};
kjn.ID = "editor.contrib.composerCursorOnLint", kjn = re([C(1, Tn), C(2, tT)], kjn), vz(), pTt(), I(), E1(), Np(), Md(), Rp(), gn(), Fo(), xo(), t_(), rwi(), Gmo(), dH(), lmh(), y8(), ggo();
var q2y = 1440 * 60 * 1e3,
  z2y = 10080 * 60 * 1e3,
  vra = "agentKvGC:rootlessMessageRows",
  dSr = 500,
  wjn = "bubbleId:",
  K2y = 128 * 1024 * 1024,
  Y2y = 1e6;
function X2y(e) {
  const t = new Map();
  let n = 0;
  return {
    getBlob: async (i, r) => {
      const s = av(r),
        o = t.get(s);
      if (o !== void 0) return t.delete(s), t.set(s, o), o;
      const a = await e.getBlob(i, r);
      if (a === void 0) return new Uint8Array(0);
      const c = t.get(s);
      t.set(s, a), n += a.byteLength - (c?.byteLength ?? 0);
      for (const [l, u] of t) {
        if (n <= K2y) break;
        t.delete(l), n -= u.byteLength;
      }
      return a;
    }
  };
}
var ven = Array.from({
    length: 256
  }, (e, t) => t.toString(16).padStart(2, "0")),
  pKp = /^[0-9a-f]{64}$/,
  NWe = 31,
  Z2y = 16;
function mKp(e) {
  return e <= 57 ? e - 48 : e - 87;
}
function gKp(e, t, n) {
  for (let i = 0; i < NWe; i++) t[n + i] = mKp(e.charCodeAt(2 + 2 * i)) << 4 | mKp(e.charCodeAt(3 + 2 * i));
}
function Q2y(e, t, n) {
  for (let i = 0; i < NWe; i++) {
    const r = e[t + i] - n[i];
    if (r !== 0) return r;
  }
  return 0;
}
var J2y = class heg {
  constructor() {
    this.packedBySlice = [], this.otherIds = new Set(), this.count = 0;
  }
  static async take(t, n) {
    const i = new heg();
    for (let r = 0; r < ven.length; r++) n(r, ven.length), i.addSlice(r, await t.cursorDiskKVGetPrefixKeys(eVt + ven[r]));
    return i;
  }
  get size() {
    return this.count;
  }
  get sliceCount() {
    return ven.length + 1;
  }
  has(t) {
    if (!pKp.test(t)) return this.otherIds.has(t);
    const n = this.packedBySlice[parseInt(t.slice(0, 2), 16)];
    if (n === void 0) return !1;
    const i = new Uint8Array(NWe);
    gKp(t, i, 0);
    let r = 0,
      s = n.length / NWe - 1;
    for (; r <= s;) {
      const o = r + s >>> 1,
        a = Q2y(n, o * NWe, i);
      if (a === 0) return !0;
      a < 0 ? r = o + 1 : s = o - 1;
    }
    return !1;
  }
  idsOf(t) {
    if (t === ven.length) return [...this.otherIds];
    const n = this.packedBySlice[t],
      i = [];
    for (let r = 0; n !== void 0 && r < n.length; r += NWe) i.push(ven[t] + av(n.subarray(r, r + NWe)));
    return i;
  }
  addSlice(t, n) {
    const i = [];
    for (const s of n) {
      const o = s.slice(eVt.length);
      pKp.test(o) ? i.push(o) : this.otherIds.add(o);
    }
    i.sort();
    const r = new Uint8Array(i.length * NWe);
    for (let s = 0; s < i.length; s++) gKp(i[s], r, s * NWe);
    this.packedBySlice[t] = r, this.count += n.length;
  }
};
async function fKp(e) {
  const {
      storageService: t,
      logService: n,
      updateMessage: i,
      logPrefix: r,
      messagePrefix: s,
      extraConversationStates: o,
      isComposerLoaded: a,
      readListedChatIds: c
    } = e,
    l = e.compaction ?? "full";
  n.info(`[${r}] Starting GC...`);
  try {
    await t.flush();
  } catch {}
  const u = await eOy(t, n, v => {
    i(`${s}: ${v.phase}` + (v.total > 0 ? ` (${v.current.toLocaleString()}/${v.total.toLocaleString()})` : ""));
  }, {
    extraConversationStates: o,
    cacheBlobReads: !0,
    isComposerLoaded: a,
    readListedChatIds: c
  });
  i(`${s}: Compacting storage...`);
  const h = Date.now();
  n.info(`[${r}] Compacting global storage (${l})...`), await t.optimize(-1, l === "reclaim" ? {
    incrementalPages: Y2y
  } : void 0);
  const p = ((Date.now() - h) / 1e3).toFixed(1);
  n.info(`[${r}] Compaction complete in ${p}s`);
  const f = `GC complete in ${((u.elapsedMs + (Date.now() - h)) / 1e3).toFixed(1)}s (GC: ${(u.elapsedMs / 1e3).toFixed(1)}s, compact: ${p}s): ${u.totalBlobs.toLocaleString()} total, ${u.liveBlobs.toLocaleString()} live, ${u.deletedBlobs.toLocaleString()} deleted` + (u.deletedMessageRows > 0 ? `, ${u.deletedMessageRows.toLocaleString()} unlisted message row${u.deletedMessageRows === 1 ? "" : "s"} deleted` : "") + (u.deletedRootlessMessageRows > 0 ? `, ${u.deletedRootlessMessageRows.toLocaleString()} message row${u.deletedRootlessMessageRows === 1 ? "" : "s"} of deleted chats deleted` : "") + (u.waitingRootlessMessageRows > 0 ? `, ${u.waitingRootlessMessageRows.toLocaleString()} message row${u.waitingRootlessMessageRows === 1 ? "" : "s"} of deleted chats kept until a cleanup at least a week after ${u.waitingRootlessMessageRows === 1 ? "it was" : "they were"} first seen` : "") + (u.errors > 0 ? ` (${u.errors} errors)` : "");
  return n.info(`[${r}] ${f}`), f;
}
async function eOy(e, t, n, i) {
  const r = Date.now();
  let s = 0;
  const o = (pe, fe, me) => {
      n?.({
        phase: pe,
        current: fe,
        total: me
      });
    },
    a = await J2y.take(e, (pe, fe) => o("Enumerating blobs", pe, fe));
  t.info(`[AgentKvGC] Found ${a.size} total blobs`);
  const c = new Set(),
    l = new AN(e, void 0),
    u = i?.cacheBlobReads === !0 ? X2y(l) : {
      getBlob: async (pe, fe) => (await l.getBlob(pe, fe)) ?? new Uint8Array(0)
    };
  function h(pe) {
    pe.length > 0 && c.add(av(pe));
  }
  function p(pe) {
    pe.length > 0 && c.add(pe.toLowerCase());
  }
  const g = D1h();
  async function f(pe) {
    if (a.size !== 0) try {
      const fe = await V7e(pe, u, {
        markAndSweep: !0,
        sharedWalkRun: g,
        onIncompleteWalk: () => {
          s++;
        }
      });
      for (const me of fe) h(me);
    } catch (fe) {
      t.warn("[AgentKvGC] Error extracting referenced blob IDs:", fe), s++;
    }
  }
  async function v(pe) {
    try {
      const fe = await e.cursorDiskKVGet(pe),
        me = fe ? yKp(fe) : void 0;
      if (me) {
        const Ce = SKp(me);
        Ce && (await f(Ce));
      }
    } catch (fe) {
      t.warn(`[AgentKvGC] Error processing ${pe}:`, fe), s++;
    }
  }
  async function b(pe, fe) {
    try {
      const me = await e.cursorDiskKVGet(pe);
      if (me) {
        p(me);
        const Ce = Hq(me),
          ye = await u.getBlob(Vh(), Ce);
        if (ye.length > 0) {
          const ke = ig.fromBinary(ye);
          await f(ke);
        }
      }
    } catch (me) {
      t.warn(`[AgentKvGC] Error processing ${fe} ${pe}:`, me), s++;
    }
  }
  for (const pe of i?.extraConversationStates ?? []) await f(pe);
  o("Scanning composer data", 0, 0);
  const y = await e.cursorDiskKVGetPrefixKeys(Vbn),
    w = new Set(y.flatMap(pe => {
      const fe = AFn(pe)?.composerId;
      return fe === void 0 ? [] : [fe];
    })),
    E = new Map(),
    x = await e.cursorDiskKVGetPrefixKeys(_en);
  t.info(`[AgentKvGC] Found ${x.length} composer data entries`);
  const A = new Set(),
    M = new Map();
  for (let pe = 0; pe < x.length; pe++) {
    o("Scanning composer data", pe + 1, x.length);
    const fe = x[pe].slice(_en.length);
    try {
      const me = await e.cursorDiskKVGet(x[pe]),
        Ce = me ? yKp(me) : void 0;
      if (me && E.set(fe, sOy(Ce)), Ce) {
        const ye = Array.isArray(Ce.continuedLocallyFromBackgroundAgentBcIds) ? Ce.continuedLocallyFromBackgroundAgentBcIds : [];
        for (const Ne of [Ce.createdFromBackgroundAgent?.bcId, ...ye]) typeof Ne == "string" && Ne.length > 0 && A.add(Ne);
        const ke = SKp(Ce);
        ke && (await f(ke));
        const Re = iOy(Ce);
        if (me && Re !== void 0 && r - Re >= q2y) {
          const Ne = await rOy(e, fe, Ce, w.has(fe)).catch(() => {});
          Ne && M.set(fe, {
            composerId: fe,
            listed: Ne,
            rootSha1: await ggt(me),
            precondition: uKi(Ce) && Ce.headerLog.generation !== void 0 ? Umo({
              rootKey: x[pe],
              generation: Ce.headerLog.generation
            }) : void 0,
            unlistedKeys: []
          });
        }
      }
    } catch (me) {
      t.warn(`[AgentKvGC] Error processing ${x[pe]}:`, me), s++;
    }
  }
  function D(pe, fe) {
    const me = bKp(pe, fe),
      Ce = me === void 0 ? void 0 : M.get(me.composerId);
    return me !== void 0 && Ce !== void 0 && !Ce.listed.has(me.bubbleId) ? Ce : void 0;
  }
  const L = new Set(x.map(pe => pe.slice(_en.length))),
    O = new Map();
  function F(pe, fe) {
    const me = bKp(pe, fe);
    if (me === void 0 || L.has(me.composerId)) return !1;
    const Ce = O.get(me.composerId);
    return Ce === void 0 ? O.set(me.composerId, [pe]) : Ce.push(pe), !0;
  }
  o("Scanning bubbles", 0, 0);
  const H = await e.cursorDiskKVGetPrefixKeys(wjn);
  t.info(`[AgentKvGC] Found ${H.length} bubble entries`);
  for (let pe = 0; pe < H.length; pe++) {
    pe % 1e3 === 0 && o("Scanning bubbles", pe, H.length);
    const fe = D(H[pe], wjn);
    if (fe !== void 0) {
      fe.unlistedKeys.push(H[pe]);
      continue;
    }
    F(H[pe], wjn) || a.size > 0 && (await v(H[pe]));
  }
  o("Scanning bubbles", H.length, H.length);
  const [B, G] = await Promise.all([e.cursorDiskKVGetPrefixKeys($Fn), e.cursorDiskKVGetPrefixKeys(BCt)]);
  for (const pe of B) await b(pe, "checkpoint");
  for (const pe of G) {
    const fe = D(pe, BCt);
    if (fe !== void 0) {
      fe.unlistedKeys.push(pe);
      continue;
    }
    F(pe, BCt) || (await b(pe, "bubble checkpoint"));
  }
  o("Scanning cloud agents", 0, 0), t.info(`[AgentKvGC] Found ${A.size} cloud agent chats`);
  for (const pe of A) {
    const fe = amh(pe);
    try {
      const me = cmh(await e.cursorDiskKVGet(fe));
      if (!me) continue;
      const {
        cloudAgentStateBlobId: Ce
      } = me;
      if (h(Ce), Ce.length === 0) continue;
      const ye = await u.getBlob(Vh(), Ce);
      if (ye.length === 0) continue;
      const {
        conversationState: ke,
        ...Re
      } = BLe.fromBinary(ye);
      _Kp(Re, Ne => {
        const Ke = av(Ne);
        a.has(Ke) && p(Ke);
      }), ke && (await f(ke));
    } catch (me) {
      t.warn(`[AgentKvGC] Error processing ${fe}:`, me), s++;
    }
  }
  async function j(pe) {
    const fe = _en + pe.composerId;
    let me = 0;
    try {
      for (; me < pe.unlistedKeys.length; me += dSr) {
        if (i?.isComposerLoaded?.(pe.composerId) === !0) return pe.unlistedKeys.slice(me);
        const Ce = await e.cursorDiskKVGet(fe);
        if (Ce === void 0 || (await ggt(Ce)) !== pe.rootSha1) return pe.unlistedKeys.slice(me);
        const ye = pe.unlistedKeys.slice(me, me + dSr);
        if (!(await e.cursorDiskKVSetBatch(ye.map(ke => [ke, void 0]), pe.precondition))) return pe.unlistedKeys.slice(me);
      }
      return [];
    } catch (Ce) {
      return t.warn(`[AgentKvGC] Error deleting unlisted message rows of ${pe.composerId}:`, Ce), pe.unlistedKeys.slice(me);
    }
  }
  const q = [...M.values()].filter(pe => pe.unlistedKeys.length > 0),
    z = q.reduce((pe, fe) => pe + fe.unlistedKeys.length, 0);
  let Y = 0,
    Z = 0;
  o("Deleting unlisted message rows", 0, z);
  for (const pe of q) {
    const fe = await j(pe);
    Y += pe.unlistedKeys.length - fe.length;
    for (const me of fe) me.startsWith(wjn) ? await v(me) : await b(me, "bubble checkpoint");
    Z += pe.unlistedKeys.length, o("Deleting unlisted message rows", Z, z);
  }
  z > 0 && t.info(`[AgentKvGC] Deleted ${Y} of ${z} unlisted message rows`);
  async function X(pe, fe) {
    const me = _en + pe;
    let Ce = 0;
    try {
      for (; Ce < fe.length; Ce += dSr) {
        if (i?.isComposerLoaded?.(pe) === !0 || (await e.cursorDiskKVGet(me)) !== void 0) return fe.slice(Ce);
        await e.cursorDiskKVSetBatch(fe.slice(Ce, Ce + dSr).map(ye => [ye, void 0]));
      }
      return [];
    } catch (ye) {
      return t.warn(`[AgentKvGC] Error deleting message rows of ${pe}, which has no root:`, ye), fe.slice(Ce);
    }
  }
  let K = 0,
    Q = 0;
  const te = [],
    ee = await e.cursorDiskKVGet(vra);
  if (O.size === 0) ee !== void 0 && (await e.cursorDiskKVSetBatch([[vra, void 0]]));else {
    let pe;
    try {
      pe = await i?.readListedChatIds?.();
    } catch (fe) {
      t.warn("[AgentKvGC] Keeping message rows whose chat has no root: the chat lists could not be read:", fe);
    }
    if (pe === void 0) te.push(...[...O.values()].flat());else {
      o("Deleting message rows of deleted chats", 0, O.size);
      const fe = tOy(ee),
        me = new Map();
      let Ce = 0;
      for (const [ye, ke] of O) {
        if (o("Deleting message rows of deleted chats", Ce++, O.size), pe.has(ye) || i?.isComposerLoaded?.(ye) === !0) {
          te.push(...ke);
          continue;
        }
        const Re = await ggt([...ke].sort().join(`
`)),
          Ne = fe.get(ye),
          Ke = Ne !== void 0 && Ne.rows === Re && Ne.since <= r;
        if (Ke && r - Ne.since >= z2y) {
          const qe = await X(ye, ke);
          K += ke.length - qe.length, te.push(...qe);
          continue;
        }
        me.set(ye, Ke ? Ne : {
          since: r,
          rows: Re
        }), te.push(...ke), Q += ke.length;
      }
      o("Deleting message rows of deleted chats", O.size, O.size), nOy(fe, me) || (await e.cursorDiskKVSetBatch([[vra, me.size === 0 ? void 0 : JSON.stringify(Object.fromEntries(me))]])), t.info(`[AgentKvGC] Deleted ${K} message rows whose chat has no root; ${Q} more wait out their week`);
    }
  }
  for (const pe of te) pe.startsWith(wjn) ? a.size > 0 && (await v(pe)) : await b(pe, "bubble checkpoint");
  if (t.info(`[AgentKvGC] Found ${c.size} live blobs out of ${a.size} total`), s > 0) return t.warn(`[AgentKvGC] Skipping deletion: reachability walk hit ${s} errors, so unmarked blobs may still be live`), {
    totalBlobs: a.size,
    liveBlobs: c.size,
    deletedBlobs: 0,
    deletedMessageRows: Y,
    deletedRootlessMessageRows: K,
    waitingRootlessMessageRows: Q,
    elapsedMs: Date.now() - r,
    errors: s
  };
  const ne = tzv(y, E);
  if (ne.length > 0) {
    t.info(`[AgentKvGC] Deleting ${ne.length} stale header log rows`);
    const pe = [],
      fe = new Map();
    for (const me of ne) {
      const Ce = AFn(me)?.composerId;
      Ce === void 0 || !E.has(Ce) ? pe.push(me) : fe.set(Ce, [...(fe.get(Ce) ?? []), me]);
    }
    pe.length > 0 && (await e.cursorDiskKVSetBatch(pe.map(me => [me, void 0])));
    for (const [me, Ce] of fe) {
      const ye = E.get(me);
      ye?.kind === "chunked" && ye.log.generation !== void 0 && (await e.cursorDiskKVSetBatch(Ce.map(ke => [ke, void 0]), Umo({
        rootKey: _en + me,
        generation: ye.log.generation
      })));
    }
  }
  o("Deleting orphans", 0, a.size);
  const oe = 100;
  let ce = 0,
    le = 0,
    ue = Date.now();
  for (let pe = 0; pe < a.sliceCount; pe++) {
    const fe = a.idsOf(pe),
      me = fe.filter(Ce => !c.has(Ce));
    for (let Ce = 0; Ce < me.length; Ce += oe) {
      const ye = me.slice(Ce, Ce + oe);
      await Promise.all(ye.map(ke => e.cursorDiskKVClearPrefix(`${eVt}${ke}`)));
    }
    ce += me.length, le += fe.length, o("Deleting orphans", le, a.size), Date.now() - ue >= Z2y && (await $l(0), ue = Date.now());
  }
  const de = Date.now() - r;
  return t.info(`[AgentKvGC] Complete: deleted ${ce} orphans in ${de}ms (${s} errors)`), {
    totalBlobs: a.size,
    liveBlobs: c.size,
    deletedBlobs: ce,
    deletedMessageRows: Y,
    deletedRootlessMessageRows: K,
    waitingRootlessMessageRows: Q,
    elapsedMs: de,
    errors: s
  };
}
async function vKp(e, t) {
  const n = new Set(await t());
  for (const r of await e.collectionQuery(eH)) {
    const s = JSON.parse(r).composerId;
    if (typeof s != "string") throw new Error("A chat header row names no chat");
    n.add(s);
  }
  const i = e.get(M_n, -1);
  if (i !== void 0) {
    const r = hgo(i);
    if (r === null) throw new Error("The chat header blob cannot be read");
    for (const s of r.allComposers) typeof s.composerId == "string" && n.add(s.composerId);
  }
  return n;
}
function tOy(e) {
  const t = new Map();
  if (e === void 0) return t;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return t;
  }
  if (typeof n == "object" && n !== null) for (const [i, r] of Object.entries(n)) {
    const {
      since: s,
      rows: o
    } = r ?? {};
    typeof s == "number" && Number.isFinite(s) && typeof o == "string" && t.set(i, {
      since: s,
      rows: o
    });
  }
  return t;
}
function nOy(e, t) {
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) {
    const r = t.get(n);
    if (r?.since !== i.since || r.rows !== i.rows) return !1;
  }
  return !0;
}
function _Kp(e, t) {
  if (e instanceof Uint8Array) {
    t(e);
    return;
  }
  if (!(typeof e != "object" || e === null)) for (const n of Array.isArray(e) ? e : Object.values(e)) _Kp(n, t);
}
var _en = "composerData:";
function bKp(e, t) {
  if (!e.startsWith(t)) return;
  const n = e.indexOf(":", t.length);
  if (!(n <= t.length || n === e.length - 1)) return {
    composerId: e.slice(t.length, n),
    bubbleId: e.slice(n + 1)
  };
}
function iOy(e) {
  const t = [e.lastUpdatedAt, e.conversationCheckpointLastUpdatedAt, e.createdAt].filter(n => typeof n == "number" && Number.isFinite(n) && n > 0);
  return t.length === 0 ? void 0 : Math.max(...t);
}
async function rOy(e, t, n, i) {
  if (uKi(n)) {
    const s = await jXd(e, t, n.headerLog);
    return s.damage.length === 0 ? new Set(s.headers.map(o => o.bubbleId)) : void 0;
  }
  if (i || typeof n._v != "number" || n._v < 2 || !Array.isArray(n.fullConversationHeadersOnly)) return;
  const r = new Set();
  for (const s of n.fullConversationHeadersOnly) {
    const o = typeof s == "object" && s !== null ? s.bubbleId : void 0;
    if (typeof o != "string") return;
    r.add(o);
  }
  return r;
}
function yKp(e) {
  try {
    const t = JSON.parse(e);
    return typeof t == "object" && t !== null ? t : void 0;
  } catch {
    return;
  }
}
function sOy(e) {
  return uKi(e) ? {
    kind: "chunked",
    log: e.headerLog
  } : {
    kind: "inline"
  };
}
function SKp(e) {
  try {
    const t = e.conversationState;
    if (!t || typeof t != "string" || t.length === 0) return;
    const n = t.startsWith("~") ? iN(t.slice(1)).buffer : Hq(t);
    return n.length === 0 ? void 0 : ig.fromBinary(n);
  } catch {
    return;
  }
}
y8(), I(), gn(), rwi(), tr();
var oOy = 64 * 1024 * 1024,
  kKp = "rewrite";
async function aOy(e) {
  const t = await cOy(e);
  return t && lOy(e, t);
}
async function cOy({
  storageService: e,
  logService: t
}) {
  try {
    return await e.getVacuumState(-1);
  } catch (n) {
    t.warn("[FreeSpaceRewrite] Could not read the vacuum state", n);
    return;
  }
}