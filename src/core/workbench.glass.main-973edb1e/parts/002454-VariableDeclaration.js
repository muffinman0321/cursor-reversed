var r7g,
  s7g,
  p40 = L({
    "ComposerRichTextInline.js"() {
      "use strict";

      E(), ut(), _i(), Pw(), Vo(), KI(), HBg(), d40(), r7g = tx(u40), s7g = {
        resize: "none",
        "line-height": "var(--composer-human-message-line-height, 1.5)",
        "font-family": "inherit",
        color: "var(--vscode-input-foreground)",
        "background-color": "transparent",
        display: "block",
        outline: "none",
        border: "none",
        "word-wrap": "break-word",
        "word-break": "break-word",
        padding: "0px"
      };
    }
  }),
  m40 = L({
    "ComposerToolbar.css"() {}
  }),
  o7g,
  x4l,
  a7g,
  A4l,
  R4l,
  f40 = L({
    "explorerFileNestingTrie.js"() {
      "use strict";

      E(), o7g = class {
        constructor(t) {
          this.root = new x4l();
          for (const [e, n] of t) for (const i of n) this.root.add(e, i);
        }
        toString() {
          return this.root.toString();
        }
        getAttributes(t, e) {
          const n = t.lastIndexOf(".");
          return n < 1 ? {
            dirname: e,
            basename: t,
            extname: ""
          } : {
            dirname: e,
            basename: t.substring(0, n),
            extname: t.substring(n + 1)
          };
        }
        nest(t, e) {
          const n = new x4l();
          for (const s of t) {
            const o = this.getAttributes(s, e),
              a = this.root.get(s, o);
            for (const l of a) n.add(l, s);
          }
          const i = (s, o = new Set()) => {
              if (o.has(s)) return [];
              o.add(s);
              const a = this.getAttributes(s, e),
                l = n.get(s, a);
              return l.length === 0 ? [s] : l.length === 1 && l[0] === s ? [s] : l.flatMap(c => i(c, o));
            },
            r = new Map();
          for (const s of t) {
            let o = i(s);
            o.length === 0 && (o = [s]);
            for (const a of o) {
              let l = r.get(a);
              l || r.set(a, l = new Set()), s !== a && l.add(s);
            }
          }
          return r;
        }
      }, x4l = class Ohy {
        constructor() {
          this.value = new a7g(), this.map = new Map();
        }
        add(e, n) {
          if (e === "") this.value.add(e, n);else if (e[0] === "*") this.value.add(e, n);else {
            const i = e[0],
              r = e.slice(1);
            let s = this.map.get(i);
            s || this.map.set(i, s = new Ohy()), s.add(r, n);
          }
        }
        get(e, n) {
          const i = [];
          i.push(...this.value.get(e, n));
          const r = e[0],
            s = e.slice(1),
            o = this.map.get(r);
          return o && i.push(...o.get(s, n)), i;
        }
        toString(e = "") {
          const n = [];
          return this.value.hasItems && n.push(`* => 
` + this.value.toString(e + "  ")), [...this.map.entries()].map(([i, r]) => n.push("^" + i + ` => 
` + r.toString(e + "  "))), n.map(i => e + i).join(`
`);
        }
      }, a7g = class Fhy {
        constructor() {
          this.star = [], this.epsilon = [], this.map = new Map(), this.hasItems = !1;
        }
        add(e, n) {
          if (this.hasItems = !0, e === "*") this.star.push(new R4l(n));else if (e === "") this.epsilon.push(new R4l(n));else {
            const i = e[e.length - 1],
              r = e.slice(0, e.length - 1);
            if (i === "*") throw Error("Unexpected star in SufTrie key: " + e);
            {
              let s = this.map.get(i);
              s || this.map.set(i, s = new Fhy()), s.add(r, n);
            }
          }
        }
        get(e, n) {
          const i = [];
          e === "" && i.push(...this.epsilon.map(a => a.substitute(n))), this.star.length && i.push(...this.star.map(a => a.substitute(n, e)));
          const r = e[e.length - 1],
            s = e.slice(0, e.length - 1),
            o = this.map.get(r);
          return o && i.push(...o.get(s, n)), i;
        }
        toString(e = "") {
          const n = [];
          return this.star.length && n.push("* => " + this.star.join("; ")), this.epsilon.length && n.push("\u03B5 => " + this.epsilon.join("; ")), [...this.map.entries()].map(([i, r]) => n.push(i + `$ => 
` + r.toString(e + "  "))), n.map(i => e + i).join(`
`);
        }
      }, A4l = /\$[({](capture|basename|dirname|extname)[)}]/g, R4l = class {
        constructor(t) {
          this.tokens = [], A4l.lastIndex = 0;
          let e,
            n = 0;
          for (; e = A4l.exec(t);) {
            const i = t.slice(n, e.index);
            this.tokens.push(i);
            const r = e[1];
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
            n = e.index + e[0].length;
          }
          if (n !== t.length) {
            const i = t.slice(n, t.length);
            this.tokens.push(i);
          }
        }
        substitute(t, e) {
          return this.tokens.map(n => {
            if (typeof n == "string") return n;
            switch (n.capture) {
              case "basename":
                return t.basename;
              case "dirname":
                return t.dirname;
              case "extname":
                return t.extname;
              case "capture":
                return e || "";
            }
          }).join("");
        }
      };
    }
  }),
  l7g,
  P4l,
  cBe,
  M4l,
  Ows = L({
    "explorerModel.js"() {
      "use strict";

      E(), Sn(), JR(), Gl(), hu(), Da(), ho(), Ve(), uM(), qt(), Rr(), f40(), Eo(), l7g = class {
        constructor(t, e, n, i, r) {
          this.contextService = t, this.uriIdentityService = e, this._onDidChangeRoots = new Ze();
          const s = () => this._roots = this.contextService.getWorkspace().folders.map(o => new cBe(o.uri, n, i, r, void 0, !0, !1, !1, !1, o.name));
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
        findAll(t) {
          return xm(this.roots.map(e => e.find(t)));
        }
        findClosest(t) {
          const e = this.contextService.getWorkspaceFolder(t);
          if (e) {
            const n = this.roots.find(i => this.uriIdentityService.extUri.isEqual(i.resource, e.uri));
            if (n) return n.find(t);
          }
          return null;
        }
        dispose() {
          Bc(this._listener);
        }
      }, P4l = class DGn {
        constructor(e, n, i, r, s, o, a, l, c, u = _8(e), d, h = !1) {
          this.resource = e, this.fileService = n, this.configService = i, this.filesConfigService = r, this._parent = s, this._isDirectory = o, this._isSymbolicLink = a, this._readonly = l, this._locked = c, this._name = u, this._mtime = d, this._unknown = h, this.error = void 0, this._isExcluded = !1, this.markedAsFindResult = !1, this._isDirectoryResolved = !1;
        }
        get isExcluded() {
          return this._isExcluded ? !0 : this._parent ? this._parent.isExcluded : !1;
        }
        set isExcluded(e) {
          this._isExcluded = e;
        }
        hasChildren(e) {
          return this.hasNests ? this.nestedChildren?.some(n => e(n)) ?? !1 : this.isDirectory;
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
        updateName(e) {
          this._parent?.removeChild(this), this._name = e, this._parent?.addChild(this);
        }
        getId() {
          let e = this.root.resource.toString() + "::" + this.resource.toString();
          return this.isMarkedAsFiltered() && (e += "::findFilterResult"), e;
        }
        toString() {
          return `ExplorerItem: ${this.name}`;
        }
        get isRoot() {
          return this === this.root;
        }
        static create(e, n, i, r, s, o) {
          const a = new DGn(r.resource, e, n, i, s, r.isDirectory, r.isSymbolicLink, r.readonly, r.locked, r.name, r.mtime, !r.isFile && !r.isDirectory);
          if (a.isDirectory && (a._isDirectoryResolved = !!r.children || !!o && o.some(l => t2(l, a.resource)), r.children)) for (let l = 0, c = r.children.length; l < c; l++) {
            const u = DGn.create(e, n, i, r.children[l], a, o);
            a.addChild(u);
          }
          return a;
        }
        static mergeLocalWithDisk(e, n) {
          if (e.resource.toString() !== n.resource.toString()) return;
          const i = e.isDirectory || n.isDirectory;
          if (!(i && n._isDirectoryResolved && !e._isDirectoryResolved) && (n.resource = e.resource, n.isRoot || n.updateName(e.name), n._isDirectory = e.isDirectory, n._mtime = e.mtime, n._isDirectoryResolved = e._isDirectoryResolved, n._isSymbolicLink = e.isSymbolicLink, n.error = e.error, i && e._isDirectoryResolved)) {
            const r = new od();
            n.children.forEach(s => {
              r.set(s.resource, s);
            }), n.children.clear(), e.children.forEach(s => {
              const o = r.get(s.resource);
              o ? (DGn.mergeLocalWithDisk(s, o), n.addChild(o), r.delete(s.resource)) : n.addChild(s);
            }), r.forEach(s => {
              s instanceof M4l && n.addChild(s);
            });
          }
        }
        addChild(e) {
          e._parent = this, e.updateResource(!1), this.children.set(this.getPlatformAwareName(e.name), e);
        }
        getChild(e) {
          return this.children.get(this.getPlatformAwareName(e));
        }
        fetchChildren(e) {
          const n = this.configService.getValue({
            resource: this.root.resource
          }).explorer.fileNesting;
          return n.enabled && this.nestedChildren ? this.nestedChildren : (async () => {
            if (!this._isDirectoryResolved) {
              const r = e === "modified";
              this.error = void 0;
              try {
                const s = await this.fileService.resolve(this.resource, {
                    resolveSingleChildDescendants: !0,
                    resolveMetadata: r
                  }),
                  o = DGn.create(this.fileService, this.configService, this.filesConfigService, s, this);
                DGn.mergeLocalWithDisk(o, this);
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
              for (const [a, l] of r) {
                const c = o.get(a);
                if (c !== void 0) {
                  l.nestedChildren = [];
                  for (const u of c.keys()) {
                    const d = Pd(this.children.get(u));
                    l.nestedChildren.push(d), d.nestedParent = l;
                  }
                  i.push(l);
                } else l.nestedChildren = void 0;
              }
              for (const [a, l] of s.values()) i.push(l);
            } else this.children.forEach(r => {
              i.push(r);
            });
            return i;
          })();
        }
        get fileNester() {
          if (!this.root._fileNester) {
            const e = this.configService.getValue({
                resource: this.root.resource
              }).explorer.fileNesting,
              n = Object.entries(e.patterns).filter(i => typeof i[0] == "string" && typeof i[1] == "string" && i[0] && i[1]).map(([i, r]) => [this.getPlatformAwareName(i.trim()), r.split(",").map(s => this.getPlatformAwareName(s.trim().replace(/\u200b/g, "").trim())).filter(s => s !== "")]);
            this.root._fileNester = new o7g(n);
          }
          return this.root._fileNester;
        }
        removeChild(e) {
          this.nestedChildren = void 0, this.children.delete(this.getPlatformAwareName(e.name));
        }
        forgetChildren() {
          this.children.clear(), this.nestedChildren = void 0, this._isDirectoryResolved = !1, this._fileNester = void 0;
        }
        getPlatformAwareName(e) {
          return this.fileService.hasCapability(this.resource, 1024) ? e : e.toLowerCase();
        }
        move(e) {
          this.nestedParent?.removeChild(this), this._parent?.removeChild(this), e.removeChild(this), e.addChild(this), this.updateResource(!0);
        }
        updateResource(e) {
          this._parent && (this.resource = js(this._parent.resource, this.name)), e && this.isDirectory && this.children.forEach(n => {
            n.updateResource(!0);
          });
        }
        rename(e) {
          this.updateName(e.name), this._mtime = e.mtime, this.updateResource(!0);
        }
        find(e) {
          const n = !this.fileService.hasCapability(e, 1024);
          return e && this.resource.scheme === e.scheme && q0(this.resource.authority, e.authority) && (n ? X_t(e.path, this.resource.path) : e.path.startsWith(this.resource.path)) ? this.findByPath(Ike(e.path, Cd.sep), this.resource.path.length, n) : null;
        }
        findByPath(e, n, i) {
          if (dyr(Ike(this.resource.path, Cd.sep), e, i)) return this;
          if (this.isDirectory) {
            for (; n < e.length && e[n] === Cd.sep;) n++;
            let r = e.indexOf(Cd.sep, n);
            r === -1 && (r = e.length);
            const s = e.substring(n, r),
              o = this.children.get(this.getPlatformAwareName(s));
            if (o) return o.findByPath(e, r, i);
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
          this.markedAsFindResult = !1, this.children.forEach(e => e.unmarkItemAndChildren());
        }
      }, Ae([cl], P4l.prototype, "children", null), cBe = P4l, M4l = class extends cBe {
        constructor(t, e, n, i, r) {
          super(st.file(""), t, e, n, i, r), this._isDirectoryResolved = !0;
        }
      };
    }
  });
function g40(t) {
  const e = t.lastFocusedList,
    n = e?.getHTMLElement();
  if (n && Hte(n)) {
    let i;
    if (e instanceof F6) {
      const r = e.getFocusedElements();
      r.length && (i = r[0]);
    } else if (e instanceof Mz) {
      const r = e.getFocus();
      r.length && (i = r[0]);
    }
    return i;
  }
}
function bNn(t, e, n) {
  if (st.isUri(t)) return t;
  const i = g40(n);
  return i instanceof cBe ? i.resource : i instanceof eDn ? i.getResource() : $m.getOriginalUri(e.activeEditor, {
    supportSideBySide: Mm.PRIMARY
  });
}
function iut(t, e, n, i, r) {
  const s = e.lastFocusedList,
    o = s?.getHTMLElement();
  if (o && Hte(o)) {
    if (s instanceof Mz && s.getFocus().every(u => u instanceof cBe)) {
      const u = r.getContext(!0, !0);
      if (u.length) return u.map(d => d.resource);
    }
    if (s instanceof F6) {
      const u = xm(s.getSelectedElements().filter(g => g instanceof eDn).map(g => g.getResource())),
        d = s.getFocusedElements(),
        h = d.length ? d[0] : void 0;
      let p;
      if (st.isUri(t)) p = t.toString();else if (h instanceof eDn) {
        const g = h.getResource();
        p = g ? g.toString() : void 0;
      }
      const f = u.findIndex(g => g.toString() === p);
      if (f !== -1) {
        const g = u[f];
        return u.splice(f, 1), u.unshift(g), u;
      }
    }
  }
  const l = i.activeGroup?.selectedEditors;
  if (l && l.length > 1 && st.isUri(t)) {
    const u = l.findIndex(d => d.matches({
      resource: t
    }));
    if (u !== -1) {
      const d = l[u];
      return l.splice(u, 1), l.unshift(d), l.map(h => $m.getOriginalUri(h)).filter(h => !!h);
    }
  }
  const c = bNn(t, n, e);
  return c ? [c] : [];
}
function c7g(t) {
  const e = t.get(pp).lastFocusedList,
    n = e?.getHTMLElement();
  if (n && Hte(n) && e instanceof F6) {
    const i = xm(e.getSelectedElements().filter(a => a instanceof eDn)),
      r = e.getFocusedElements(),
      s = r.length ? r[0] : void 0;
    let o;
    return s instanceof eDn && (o = s), i.some(a => a === o) ? i : o ? [o] : void 0;
  }
}
var xR,
  sDe = L({
    "files.js"() {
      "use strict";

      E(), Sn(), g2(), fU(), cd(), mRe(), Ows(), ho(), Cna(), kt(), qn(), xR = Qn("explorerService");
    }
  });
function v40() {
  const t = as(),
    e = Hp();
  e.set(Fws, 0);
  const n = ja(e, Fws),
    i = () => {
      e.set(Fws, r => r + 1);
    };
  return jn(() => {
    const r = [],
      s = new Map();
    r.push(t.scmService.onDidAddRepository(o => {
      i(), s.set(o, o.provider.onDidChangeResources(i));
    })), r.push(t.scmService.onDidRemoveRepository(o => {
      i(), s.get(o)?.dispose(), s.delete(o);
    }));
    for (const o of t.scmService.repositories) s.set(o, o.provider.onDidChangeResources(i));
    Zn(() => {
      for (const o of r) o.dispose();
      for (const o of s.values()) o.dispose();
      s.clear();
    });
  }), n;
}
var Fws,
  _40 = L({
    "useScmRepository.js"() {
      "use strict";

      E(), Fm(), _i(), Vo(), o_(), Fws = ys(0);
    }
  });
function D4l(t) {
  const e = t.variant ?? "default",
    n = vt(() => t.added > 0),
    i = vt(() => t.removed > 0),
    r = e === "accepted" ? "var(--cursor-text-tertiary)" : "var(--vscode-gitDecoration-addedResourceForeground, var(--cursor-text-green-primary))",
    s = e === "accepted" ? "var(--cursor-text-tertiary)" : "var(--vscode-gitDecoration-deletedResourceForeground, var(--cursor-text-red-primary))",
    o = e === "accepted" ? "var(--cursor-text-tertiary)" : "var(--cursor-text-yellow-primary)";
  return (() => {
    var a = p7g();
    return a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("gap", "3px"), je(a, Ie(Bt, {
      get when() {
        return n();
      },
      get children() {
        var l = u7g(),
          c = l.firstChild;
        return r != null ? l.style.setProperty("color", r) : l.style.removeProperty("color"), je(l, () => t.added, null), l;
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        var l = d7g(),
          c = l.firstChild;
        return s != null ? l.style.setProperty("color", s) : l.style.removeProperty("color"), je(l, () => t.removed, null), l;
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return t.lints > 0;
      },
      get children() {
        var l = h7g(),
          c = l.firstChild;
        return o != null ? l.style.setProperty("color", o) : l.style.removeProperty("color"), je(l, () => t.lints, null), l;
      }
    }), null), a;
  })();
}
var u7g,
  d7g,
  h7g,
  p7g,
  N4l = L({
    "ComposerDiffStatusDisplay.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), u7g = Ct("<span aria-id=chat-code-block-header>+"), d7g = Ct("<span aria-id=chat-code-block-header>-"), h7g = Ct("<span>\u2022"), p7g = Ct("<div>");
    }
  });
function b40(t) {
  const e = jMn(),
    n = as();
  return (() => {
    var i = g7g(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild;
    return xM(i, "mouseleave", t.onMouseLeave), xM(i, "mouseenter", t.onMouseEnter), xM(i, "click", t.onClick), i.style.setProperty("display", "flex"), i.style.setProperty("align-items", "center"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("gap", "4px"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("border-radius", "4px"), i.style.setProperty("padding", "1px 4px"), i.style.setProperty("height", "20px"), i.style.setProperty("min-width", "0"), r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "2px"), r.style.setProperty("min-width", "0"), r.style.setProperty("flex", "1"), r.style.setProperty("overflow-x", "hidden"), je(r, Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        var a = m7g();
        return a.style.setProperty("height", "12px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), je(a, Ie(AMe, {
          get fileName() {
            return t.filePath;
          },
          get workspaceContextService() {
            return n.workspaceContextService;
          },
          get modelService() {
            return n.modelService;
          },
          get languageService() {
            return n.languageService;
          },
          height: 16
        })), a;
      }
    }), s), s.style.setProperty("gap", "4px"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("overflow-x", "hidden"), s.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("font-size", "12px"), o.style.setProperty("white-space", "nowrap"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("line-height", "16px"), o.style.setProperty("color", "var(--vscode-input-foreground)"), je(o, () => t.displayName ?? Yu(t.filePath)), je(s, Ie(Bt, {
      get when() {
        return t.added > 0 || t.removed > 0;
      },
      get children() {
        var a = f7g();
        return a.style.setProperty("line-height", "10px"), je(a, Ie(D4l, {
          get added() {
            return t.added;
          },
          get removed() {
            return t.removed;
          },
          lints: 0
        })), a;
      }
    }), null), je(i, Ie(Bt, {
      get when() {
        return t.rightContent;
      },
      get children() {
        return t.rightContent;
      }
    }), null), Wn(() => Lr(i, t.class || "composer-file-list-item")), i;
  })();
}
var m7g,
  f7g,
  g7g,
  y40 = L({
    "ComposerFileListItemView.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Gl(), Vo(), CVe(), $Mn(), N4l(), m7g = Ct("<span>"), f7g = Ct('<span class="text-[10px] tabular-nums inline-flex gap-0.5">'), g7g = Ct("<div><div><span><span>");
    }
  });
function S40(t) {
  const e = Hp();
  e.set(Bws, !1), e.set(Uws, 0), e.set(jws, void 0), e.set($ws, void 0);
  const n = ja(e, Bws),
    i = oe => e.set(Bws, oe),
    r = ja(e, Uws),
    s = oe => e.set(Uws, oe),
    o = as(),
    {
      composerService: a,
      scmService: l,
      commandService: c,
      viewsService: u,
      workspaceContextService: d,
      instantiationService: h
    } = o,
    {
      location: p
    } = ibs(),
    {
      currentComposer: f
    } = Q9e(t.composerDataHandle),
    {
      showHover: g,
      hideHover: _
    } = OF(500),
    b = vt(() => st.parse(t.file)),
    y = vt(() => Rfh(o, t.composerDataHandle())),
    S = vt(() => f().createdFromBackgroundAgent?.bcId),
    k = ja(e, jws),
    w = oe => e.set(jws, oe),
    T = vt(() => {
      const oe = S();
      if (oe) return o.backgroundComposerDataService.data.backgroundComposers.find(le => le.bcId === oe);
    });
  jn(() => {
    const oe = S();
    if (!oe) {
      w(void 0);
      return;
    }
    const ce = T()?.diffChangesHash;
    let ae = !1,
      de;
    const ue = o.composerLogService,
      pe = o.backgroundComposerCachedDetailsStorageService;
    (async (fe = 10) => {
      for (let be = 0; be < fe; be++) {
        if (ae) return;
        try {
          const ge = await pe.getCachedDetails(oe);
          if (!ae && ce === ge?.diffChangesHash && ge?.detailedDiff) {
            w(ge.detailedDiff);
            return;
          }
        } catch (ge) {
          ue.error(`Failed to fetch background composer cached details (attempt ${be + 1}/${fe}):`, ge);
        }
        if (ae) return;
        await new Promise(ge => {
          de = setTimeout(ge, 100);
        });
      }
    })(), Zn(() => {
      ae = !0, de !== void 0 && (clearTimeout(de), de = void 0);
    });
  });
  const [I] = UVe(o.diffChangeSourceRegistry.descriptorsObservable),
    A = vt(() => {
      I();
      const oe = t.composerDataHandle(),
        le = b().toString();
      return o.composerCodeBlockService.getAllPendingDiffDescriptors(oe).filter(ce => ce.uri.toString() === le);
    }),
    P = vt(() => S() ? !1 : A().length > 0),
    M = RMi(),
    N = vt(() => !M()),
    O = vt(() => A()[0]),
    U = vt(() => {
      const oe = b().toString();
      return A().filter(ae => ae.uri.toString() === oe).flatMap(ae => (ae.changes ?? []).map(de => ({
        startLineNumber: ae.currentRange.startLineNumber + de.addedRange.startLineNumber - 1
      }))).sort((ae, de) => ae.startLineNumber - de.startLineNumber);
    });
  jn(() => {
    U(), b(), s(0);
  });
  const j = ja(e, $ws),
    $ = oe => e.set($ws, oe);
  jn(() => {
    let oe = !1;
    const le = k();
    if (!le) {
      $(void 0);
      return;
    }
    const ce = b(),
      ae = o.workspaceContextService.asRelativePath(ce),
      de = fe => {
        let be = fe.startsWith("/") ? fe.substring(1) : fe;
        return be.startsWith("workspace/") && (be = be.substring(be.indexOf("/") + 1)), be = be.replace(/\\/g, "/"), be;
      },
      ue = de(ae),
      pe = de(ce.path);
    (async () => {
      if (le.diff?.diffs) for (const fe of le.diff.diffs) {
        if (oe) return;
        const be = fe.to !== "/dev/null" ? fe.to : fe.from,
          ge = de(be);
        if (ge === ue || ge === pe) {
          $({
            added: fe.added,
            removed: fe.removed
          });
          return;
        }
      }
      if (le.submoduleDiffs) {
        for (const fe of le.submoduleDiffs) if (fe.diff?.diffs) for (const be of fe.diff.diffs) {
          if (oe) return;
          const ge = be.to !== "/dev/null" ? be.to : be.from,
            _e = fe.relativePath ? `${fe.relativePath}/${ge}` : ge,
            Ee = de(_e);
          if (Ee === ue || Ee === pe) {
            $({
              added: be.added,
              removed: be.removed
            });
            return;
          }
        }
      }
      oe || $(void 0);
    })(), Zn(() => {
      oe = !0;
    });
  });
  const H = vt(() => {
      const oe = j();
      if (oe) return oe;
      const ce = A().filter(ue => ue.uri.toString() === b().toString());
      if (ce.length === 0) return {
        added: 0,
        removed: 0
      };
      let ae = 0,
        de = 0;
      for (const ue of ce) for (const pe of ue.changes ?? []) ae += pe.addedRange.endLineNumberExclusive - pe.addedRange.startLineNumber, de += pe.removedLinesOriginalRange.endLineNumberExclusive - pe.removedLinesOriginalRange.startLineNumber;
      return {
        added: ae,
        removed: de
      };
    }),
    W = v40(),
    z = vt(() => {
      const oe = b();
      W();
      const le = l.getRepository(oe);
      if (le) {
        for (const ce of le.provider.groups) if (ce.id === "workingTree" || ce.id === "untracked") {
          const ae = ce.resources.find(de => de.sourceUri.toString() === oe.toString());
          if (ae) return ae;
        }
      }
    }),
    K = vt(() => P() ? !1 : z() !== void 0),
    G = async oe => {
      oe.stopPropagation();
      const le = z();
      if (le) try {
        await c.executeCommand("git.stage", le);
      } catch (ce) {
        o.composerLogService.error("Failed to stage file:", ce);
      }
    },
    Y = vt(() => {
      const oe = P(),
        le = S(),
        ce = H(),
        ae = t.getFileChangedInfo();
      return oe || le ? ce.added > 0 || ce.removed > 0 ? ce : ae && (ae.added > 0 || ae.removed > 0) ? ae : ce : ae && (ae.added > 0 || ae.removed > 0) ? ae : {
        added: 0,
        removed: 0
      };
    }),
    Q = oe => {
      i(!0);
      const le = o.workspaceContextService.asRelativePath(b());
      g({
        target: oe.currentTarget,
        content: le
      });
    },
    X = () => {
      i(!1), _();
    },
    ee = async oe => {
      try {
        if (!d.isInsideWorkspace(oe) || !u.isViewVisible("workbench.explorer.fileView")) return;
        const le = h.invokeFunction(ae => ae.get(xR)),
          ce = u.getViewWithId("workbench.explorer.fileView");
        ce && (ce.setExpanded(!0), await le.select(oe, "force"));
      } catch (le) {
        o.composerLogService.error("Failed to reveal file in explorer:", le);
      }
    },
    te = oe => {
      const le = U();
      let ce;
      if (le.length > 0) {
        const ae = r();
        ce = le[ae % le.length].startLineNumber, s((ae + 1) % le.length);
      } else {
        const ae = O()?.changes?.[0];
        ae && (ce = (O()?.currentRange.startLineNumber ?? 1) + ae.addedRange.startLineNumber - 1);
      }
      k40(o, b(), ce !== void 0 ? {
        startLineNumber: ce
      } : void 0, oe.altKey, p() === "editor");
    },
    ie = oe => {
      if (!oe.defaultPrevented) {
        if (oe.stopPropagation(), oe.metaKey || oe.ctrlKey) {
          te(oe);
          return;
        }
        if (y()) {
          const le = f().createdFromBackgroundAgent?.bcId;
          o.analyticsService.trackEvent("review_changes.opened", {
            entrypoint: "composer_toolbar_file_list",
            composer_id: f().composerId
          }), o.reviewChangesService.openOrUpdateReviewChangesEditor(f().composerId, {
            fromBackgroundAgent: le !== void 0 ? {
              bcId: le
            } : void 0,
            scrollToFile: b().toString()
          }), ee(b());
        } else te(oe);
      }
    },
    re = vt(() => {
      const oe = a.shouldShowAcceptReject(f().composerId, b());
      if (P() && N() || oe) return "acceptReject";
      if (K()) return "stage";
    }),
    se = Pbt(() => Ie(Bt, {
      get when() {
        return re();
      },
      get children() {
        var oe = v7g();
        return oe.style.setProperty("transition", "opacity 0.1s ease-in-out"), oe.style.setProperty("align-items", "center"), oe.style.setProperty("padding-right", "2px"), oe.style.setProperty("flex-shrink", "0"), oe.style.setProperty("display", "flex"), je(oe, Ie(Bt, {
          get when() {
            return re() === "acceptReject";
          },
          get fallback() {
            return Ie(Z_, {
              get codicon() {
                return yt.add;
              },
              iconClass: "!text-[12px]",
              onClick: G,
              hintText: "Stage File"
            });
          },
          get children() {
            return [Ie(Z_, {
              get codicon() {
                return yt.xTwo;
              },
              iconClass: "!text-[16px]",
              onClick: async le => {
                le.stopPropagation();
                const ce = A();
                for (const ae of ce) await o.diffChangeSourceRegistry.reject(ae.id, {
                  close: !0
                });
              },
              hintText: "Reject"
            }), Ie(Bt, {
              get when() {
                return !M();
              },
              get children() {
                return Ie(Z_, {
                  get codicon() {
                    return yt.checkTwo;
                  },
                  iconClass: "!text-[9px]",
                  onClick: async le => {
                    le.stopPropagation();
                    const ce = A();
                    for (const ae of ce) await o.diffChangeSourceRegistry.accept(ae.id);
                  },
                  hintText: "Accept"
                });
              }
            })];
          }
        })), Wn(le => (le = n() ? 1 : 0) != null ? oe.style.setProperty("opacity", le) : oe.style.removeProperty("opacity")), oe;
      }
    }));
  return Ie(b40, {
    get filePath() {
      return b().fsPath;
    },
    get displayName() {
      return t.displayName;
    },
    get added() {
      return Y().added;
    },
    get removed() {
      return Y().removed;
    },
    onClick: ie,
    onMouseEnter: Q,
    onMouseLeave: X,
    get rightContent() {
      return se();
    }
  });
}
function k40(t, e, n, i, r, s) {
  if (n) {
    qZa({
      uri: e,
      range: {
        positionLineNumber: n.startLineNumber,
        positionColumn: 1,
        selectionStartLineNumber: n.startLineNumber,
        selectionStartColumn: 1
      },
      text: ""
    }, t, {
      openToSide: i,
      preferNeighboringGroup: r,
      composerId: s
    });
    return;
  }
  Czt(e, t, {
    openToSide: i,
    preferNeighboringGroup: r,
    composerId: s
  });
}
var v7g,
  Bws,
  Uws,
  jws,
  $ws,
  w40 = L({
    "ComposerToolbarFileListItem.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), Sn(), uye(), Vo(), BF(), o_(), gme(), LC(), c5(), BT(), sDe(), FF(), CXt(), _40(), y40(), v7g = Ct("<div>"), Bws = ys(!1), Uws = ys(0), jws = ys(void 0), $ws = ys(void 0);
    }
  });
function _7g(t) {
  return !t || t.length === 0 ? [] : eat.deserialize(t).split(`
`);
}
async function b7g(t, e, n) {
  return n === void 0 || n.length === 0 ? void 0 : (await t.getBlob(e, n)) ?? n;
}
async function C40(t, e, n) {
  if (e.length === 0 && n.length === 0) return {
    added: 0,
    removed: 0
  };
  if (e.length === 0) return {
    added: n.length,
    removed: 0
  };
  if (n.length === 0) return {
    added: 0,
    removed: e.length
  };
  if (e.length === n.length) {
    let o = !1;
    for (let a = 0; a < e.length; a++) if (e[a] !== n[a]) {
      o = !0;
      break;
    }
    if (!o) return {
      added: 0,
      removed: 0
    };
  }
  const i = await t.computeLinesDiff(e, n, {
    ignoreTrimWhitespace: !0,
    computeMoves: !1,
    maxComputationTimeMs: 2e3
  });
  let r = 0,
    s = 0;
  for (const o of i.changes) r += o.modified.endLineNumberExclusive - o.modified.startLineNumber, s += o.original.endLineNumberExclusive - o.original.startLineNumber;
  return {
    added: r,
    removed: s
  };
}
async function T40(t, e, n, i, r) {
  const s = t.data,
    o = s.conversationState.fileStatesV2;
  let a = 0,
    l = 0;
  const c = {},
    u = new UD(r, s.composerId),
    d = Yp(),
    p = Object.keys(o).map(async g => {
      const b = A6(st.file(g), n, i).toString(),
        y = o[g],
        [S, k] = await Promise.all([b7g(u, d, y.initialContent), b7g(u, d, y.content)]),
        w = _7g(S),
        T = _7g(k),
        {
          added: I,
          removed: A
        } = await C40(e, w, T);
      return {
        uriString: b,
        added: I,
        removed: A
      };
    }),
    f = await Promise.all(p);
  for (const {
    uriString: g,
    added: _,
    removed: b
  } of f) (_ > 0 || b > 0) && (c[g] = {
    added: _,
    removed: b
  }, a += _, l += b);
  return {
    totalAdded: a,
    totalRemoved: l,
    perFileChangedInfo: c
  };
}