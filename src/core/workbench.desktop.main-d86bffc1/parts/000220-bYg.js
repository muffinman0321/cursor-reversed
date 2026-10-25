function bYg(e, t, n) {
  if (!n) return;
  let i = 0;
  return e.map(r => {
    const s = {
        start: i,
        end: i + r.length
      },
      o = n.map(a => k$.intersect(s, a)).filter(a => !k$.isEmpty(a)).map(({
        start: a,
        end: c
      }) => ({
        start: a - i,
        end: c - i
      }));
    return i = s.end + t.length, o;
  });
}
var w9t,
  oG,
  nsl,
  isl,
  Cse = W({
    "iconLabel.js"() {
      "use strict";

      I(), eG(), we(), bu(), B0i(), Ir(), eF(), Jt(), Pve(), BU(), Ff(), _Yg(), w9t = class {
        constructor(e) {
          this._element = e;
        }
        get element() {
          return this._element;
        }
        set textContent(e) {
          this.disposed || e === this._textContent || (this._textContent = e, this._element.textContent = e);
        }
        set classNames(e) {
          this.disposed || Wd(e, this._classNames) || (this._classNames = e, this._element.classList.value = "", this._element.classList.add(...e));
        }
        set empty(e) {
          this.disposed || e === this._empty || (this._empty = e, this._element.style.marginLeft = e ? "0" : "");
        }
        dispose() {
          this.disposed = !0;
        }
      }, oG = class extends Ee {
        constructor(e, t) {
          super(), this.customHovers = new Map(), this.creationOptions = t, this.domNode = this._register(new w9t(Ze(e, ze(".monaco-icon-label")))), this.labelContainer = Ze(this.domNode.element, ze(".monaco-icon-label-container")), this.nameContainer = Ze(this.labelContainer, ze("span.monaco-icon-name-container")), t?.supportHighlights || t?.supportIcons ? this.nameNode = this._register(new isl(this.nameContainer, !!t.supportIcons)) : this.nameNode = new nsl(this.nameContainer), this.hoverDelegate = t?.hoverDelegate ?? dh("mouse");
        }
        get element() {
          return this.domNode.element;
        }
        setLabel(e, t, n) {
          const i = ["monaco-icon-label"],
            r = ["monaco-icon-label-container"];
          let s = "";
          if (n && (n.extraClasses && i.push(...n.extraClasses), n.bold && i.push("bold"), n.italic && i.push("italic"), n.strikethrough && i.push("strikethrough"), n.disabledCommand && r.push("disabled"), n.title && (typeof n.title == "string" ? s += n.title : s += e)), this.updateIcon(n?.iconElement, n?.iconPath), this.domNode.classNames = i, this.domNode.element.setAttribute("aria-label", s), this.labelContainer.classList.value = "", this.labelContainer.classList.add(...r), this.setupHover(n?.descriptionTitle ? this.labelContainer : this.element, n?.title), this.nameNode.setLabel(e, n), t || this.descriptionNode) {
            const o = this.getOrCreateDescriptionNode();
            o instanceof nT ? (o.set(t || "", n ? n.descriptionMatches : void 0, void 0, n?.labelEscapeNewLines, n?.supportIcons ?? this.creationOptions?.supportIcons), this.setupHover(o.element, n?.descriptionTitle)) : (o.textContent = t && n?.labelEscapeNewLines ? nT.escapeNewLines(t, []) : t || "", this.setupHover(o.element, n?.descriptionTitle || ""), o.empty = !t);
          }
          if (n?.suffix || this.suffixNode) {
            const o = this.getOrCreateSuffixNode();
            o.textContent = n?.suffix ?? "";
          }
        }
        setupHover(e, t) {
          const n = this.customHovers.get(e);
          if (n && (n.dispose(), this.customHovers.delete(e)), !t) {
            e.removeAttribute("title");
            return;
          }
          let i = e;
          if (this.creationOptions?.hoverTargetOverride) {
            if (!lw(e, this.creationOptions.hoverTargetOverride)) throw new Error("hoverTargetOverrride must be an ancestor of the htmlElement");
            i = this.creationOptions.hoverTargetOverride;
          }
          if (this.hoverDelegate.showNativeHover) {
            let s = function (o, a) {
              ns(a) ? o.title = vse(a) : a?.markdownNotSupportedFallback ? o.title = a.markdownNotSupportedFallback : o.removeAttribute("title");
            };
            var r = s;
            s(i, t);
          } else {
            const s = tF().setupManagedHover(this.hoverDelegate, i, t);
            s && this.customHovers.set(e, s);
          }
        }
        updateIcon(e, t) {
          e ? (this.clearIconPathNode(), this.setIconElementNode(e)) : t ? (this.clearIconElementNode(), this.setIconPathNode(t)) : (this.clearIconPathNode(), this.clearIconElementNode());
        }
        setIconElementNode(e) {
          this.iconElementNode !== e && (this.clearIconElementNode(), e.classList.add("monaco-icon-label-iconelement"), this.domNode.element.prepend(e), this.iconElementNode = e);
        }
        clearIconElementNode() {
          this.iconElementNode && (this.iconElementNode.remove(), this.iconElementNode = void 0);
        }
        setIconPathNode(e) {
          this.iconPathNode || (this.iconPathNode = ze(".monaco-icon-label-iconpath"), this.domNode.element.prepend(this.iconPathNode)), this.iconPathNode.style.backgroundImage = PE(e), this.iconPathNode.style.backgroundRepeat = "no-repeat", this.iconPathNode.style.backgroundPosition = "center", this.iconPathNode.style.backgroundSize = "contain";
        }
        clearIconPathNode() {
          this.iconPathNode && (this.iconPathNode.remove(), this.iconPathNode = void 0);
        }
        dispose() {
          super.dispose();
          for (const e of this.customHovers.values()) e.dispose();
          this.customHovers.clear();
        }
        getOrCreateSuffixNode() {
          if (!this.suffixNode) {
            const e = this._register(new w9t(a$c(this.nameContainer, ze("span.monaco-icon-suffix-container"))));
            this.suffixNode = this._register(new w9t(Ze(e.element, ze("span.label-suffix"))));
          }
          return this.suffixNode;
        }
        getOrCreateDescriptionNode() {
          if (!this.descriptionNode) {
            const e = this._register(new w9t(Ze(this.labelContainer, ze("span.monaco-icon-description-container"))));
            this.creationOptions?.supportDescriptionHighlights ? this.descriptionNode = this._register(new nT(Ze(e.element, ze("span.label-description")))) : this.descriptionNode = this._register(new w9t(Ze(e.element, ze("span.label-description"))));
          }
          return this.descriptionNode;
        }
      }, nsl = class {
        constructor(e) {
          this.container = e, this.label = void 0, this.singleLabel = void 0;
        }
        setLabel(e, t) {
          if (!(this.label === e && Wd({
            ...this.options,
            iconElement: void 0
          }, {
            ...t,
            iconElement: void 0
          }))) if (this.label = e, this.options = t, typeof e == "string") this.singleLabel || (this.container.innerText = "", this.container.classList.remove("multiple"), this.singleLabel = Ze(this.container, ze("a.label-name", {
            id: t?.domId
          }))), this.singleLabel.textContent = e;else {
            this.container.innerText = "", this.container.classList.add("multiple"), this.singleLabel = void 0;
            for (let n = 0; n < e.length; n++) {
              const i = e[n],
                r = t?.domId && `${t?.domId}_${n}`;
              Ze(this.container, ze("a.label-name", {
                id: r,
                "data-icon-label-count": e.length,
                "data-icon-label-index": n,
                role: "treeitem"
              }, i)), n < e.length - 1 && Ze(this.container, ze("span.label-separator", void 0, t?.separator || "/"));
            }
          }
        }
      }, isl = class extends Ee {
        constructor(e, t) {
          super(), this.container = e, this.supportIcons = t, this.label = void 0, this.singleLabel = void 0;
        }
        setLabel(e, t) {
          if (this.label === e && Wd({
            ...this.options,
            iconElement: void 0
          }, {
            ...t,
            iconElement: void 0
          })) return;
          this.label = e, this.options = t;
          const n = t?.supportIcons ?? this.supportIcons;
          if (typeof e == "string") this.singleLabel || (this.container.innerText = "", this.container.classList.remove("multiple"), this.singleLabel = this._register(new nT(Ze(this.container, ze("a.label-name", {
            id: t?.domId
          }))))), this.singleLabel.set(e, t?.matches, void 0, t?.labelEscapeNewLines, n);else {
            this.container.innerText = "", this.container.classList.add("multiple"), this.singleLabel = void 0;
            const i = t?.separator || "/",
              r = bYg(e, i, t?.matches);
            for (let s = 0; s < e.length; s++) {
              const o = e[s],
                a = r ? r[s] : void 0,
                c = t?.domId && `${t?.domId}_${s}`,
                l = ze("a.label-name", {
                  id: c,
                  "data-icon-label-count": e.length,
                  "data-icon-label-index": s,
                  role: "treeitem"
                });
              this._register(new nT(Ze(this.container, l))).set(o, a, void 0, t?.labelEscapeNewLines, n), s < e.length - 1 && Ze(l, ze("span.label-separator", void 0, i));
            }
          }
        }
      };
    }
  }),
  pc,
  xu = W({
    "label.js"() {
      "use strict";

      I(), nt(), pc = vn("labelService");
    }
  }),
  pTi,
  rsl,
  mTi,
  ssl,
  gTi,
  yvt,
  osl,
  Bps,
  Ups,
  asl,
  yYg = W({
    "referencesTree.js"() {
      "use strict";

      I(), Jt(), QMe(), Pve(), Cse(), Ky(), we(), Ui(), jl(), ut(), nt(), ao(), xu(), rf(), $Xe(), pTi = class {
        constructor(e) {
          this._resolverService = e;
        }
        hasChildren(e) {
          return e instanceof GY || e instanceof bvt;
        }
        getChildren(e) {
          if (e instanceof GY) return e.groups;
          if (e instanceof bvt) return e.resolve(this._resolverService).then(t => t.children);
          throw new Error("bad tree");
        }
      }, pTi = re([C(0, wc)], pTi), rsl = class {
        getHeight() {
          return 23;
        }
        getTemplateId(e) {
          return e instanceof bvt ? yvt.id : Ups.id;
        }
      }, mTi = class {
        constructor(e) {
          this._keybindingService = e;
        }
        getKeyboardNavigationLabel(e) {
          if (e instanceof ZMe) {
            const t = e.parent.getPreview(e)?.preview(e.range);
            if (t) return t.value;
          }
          return _o(e.uri);
        }
        mightProducePrintableCharacter(e) {
          return this._keybindingService.mightProducePrintableCharacter(e);
        }
      }, mTi = re([C(0, Yr)], mTi), ssl = class {
        getId(e) {
          return e instanceof ZMe ? e.id : e.uri;
        }
      }, gTi = class extends Ee {
        constructor(e, t) {
          super(), this._labelService = t;
          const n = document.createElement("div");
          n.classList.add("reference-file"), this.file = this._register(new oG(n, {
            supportHighlights: !0
          })), this.badge = this._register(new $ue(Ze(n, ze(".count")), {}, kve)), e.appendChild(n);
        }
        set(e, t) {
          const n = fl(e.uri);
          this.file.setLabel(this._labelService.getUriBasenameLabel(e.uri), this._labelService.getUriLabel(n, {
            relative: !0
          }), {
            title: this._labelService.getUriLabel(e.uri),
            matches: t
          });
          const i = e.children.length;
          this.badge.setCount(i), i > 1 ? this.badge.setTitleFormat(k(1219, null, i)) : this.badge.setTitleFormat(k(1220, null, i));
        }
      }, gTi = re([C(1, pc)], gTi), yvt = class {
        constructor(e) {
          this._instantiationService = e, this.templateId = yvt.id;
        }
        renderTemplate(e) {
          return this._instantiationService.createInstance(gTi, e);
        }
        renderElement(e, t, n) {
          n.set(e.element, LE(e.filterData));
        }
        disposeTemplate(e) {
          e.dispose();
        }
      }, yvt.id = "FileReferencesRenderer", yvt = re([C(0, wt)], yvt), osl = class extends Ee {
        constructor(e) {
          super(), this.label = this._register(new nT(e));
        }
        set(e, t) {
          const n = e.parent.getPreview(e)?.preview(e.range);
          if (!n || !n.value) this.label.set(`${_o(e.uri)}:${e.range.startLineNumber + 1}:${e.range.startColumn + 1}`);else {
            const {
              value: i,
              highlight: r
            } = n;
            t && !LV.isDefault(t) ? (this.label.element.classList.toggle("referenceMatch", !1), this.label.set(i, LE(t))) : (this.label.element.classList.toggle("referenceMatch", !0), this.label.set(i, [r]));
          }
        }
      }, Bps = class jYm {
        constructor() {
          this.templateId = jYm.id;
        }
        renderTemplate(t) {
          return new osl(t);
        }
        renderElement(t, n, i) {
          i.set(t.element, t.filterData);
        }
        disposeTemplate(t) {
          t.dispose();
        }
      }, Bps.id = "OneReferenceRenderer", Ups = Bps, asl = class {
        getWidgetAriaLabel() {
          return k(1221, null);
        }
        getAriaLabel(e) {
          return e.ariaMessage;
        }
      };
    }
  }),
  $ps,
  Lve,
  P6,
  Eee,
  HXe,
  Tse,
  fTi,
  Ese = W({
    "outlineModel.js"() {
      "use strict";

      I(), br(), Lr(), ii(), Ag(), lc(), Ls(), ya(), rr(), Tve(), nt(), Mn(), Gl(), we(), Ih(), $ps = class eii {
        remove() {
          this.parent?.children.delete(this.id);
        }
        static findId(t, n) {
          let i;
          if (typeof t == "string" ? i = `${n.id}/${t}` : (i = `${n.id}/${t.name}`, n.children.get(i) !== void 0 && (i = `${n.id}/${t.name}_${t.range.startLineNumber}_${t.range.startColumn}`)), n.children.get(i) === void 0) return i;
          let r = eii._idProbeHints.get(n);
          r || (r = new Map(), eii._idProbeHints.set(n, r));
          let s = r.get(i) ?? 0,
            o;
          do o = `${i}_${s}`, s++; while (n.children.get(o) !== void 0);
          return r.set(i, s), o;
        }
        static getElementById(t, n) {
          if (!t) return;
          const i = Vre(t, n.id);
          if (i === t.length) return n;
          if (!(i < n.id.length)) for (const [, r] of n.children) {
            const s = eii.getElementById(t, r);
            if (s) return s;
          }
        }
        static size(t) {
          let n = 1;
          for (const [, i] of t.children) n += eii.size(i);
          return n;
        }
        static empty(t) {
          return t.children.size === 0;
        }
      }, $ps._idProbeHints = new WeakMap(), Lve = $ps, P6 = class extends Lve {
        constructor(e, t, n) {
          super(), this.id = e, this.parent = t, this.symbol = n, this.children = new Map();
        }
        getAllSymbols(e) {
          const t = [];
          t.push(this.symbol);
          for (const [, n] of this.children) t.push(...n.getAllSymbols(e));
          return t;
        }
      }, Eee = class extends Lve {
        constructor(e, t, n, i) {
          super(), this.id = e, this.parent = t, this.label = n, this.order = i, this.children = new Map();
        }
        getAllSymbols(e) {
          const t = [];
          for (const [, n] of this.children) t.push(...n.getAllSymbols(e));
          return t;
        }
        getItemEnclosingPosition(e, t = !1) {
          return e ? this._getItemEnclosingPosition(e, this.children, t) : void 0;
        }
        _getItemEnclosingPosition(e, t, n) {
          for (const [, i] of t) if (!(!i.symbol.range || !_t.containsPosition(i.symbol.range, e))) return n ? i : this._getItemEnclosingPosition(e, i.children, n) || i;
        }
        updateMarker(e) {
          for (const [, t] of this.children) this._updateMarker(e, t);
        }
        _updateMarker(e, t) {
          t.marker = void 0;
          const n = V5e(e, t.symbol.range, _t.compareRangesUsingStarts);
          let i;
          n < 0 ? (i = ~n, i > 0 && _t.areIntersecting(e[i - 1], t.symbol.range) && (i -= 1)) : i = n;
          const r = [];
          let s;
          for (; i < e.length && _t.areIntersecting(t.symbol.range, e[i]); i++) {
            const o = e[i];
            r.push(o), e[i] = void 0, (!s || o.severity > s) && (s = o.severity);
          }
          for (const [, o] of t.children) this._updateMarker(r, o);
          s && (t.marker = {
            count: r.length,
            topSev: s
          }), Lvn(e);
        }
      }, HXe = class Blt extends Lve {
        constructor(t) {
          super(), this.uri = t, this.id = "root", this.parent = void 0, this._groups = new Map(), this.children = new Map(), this.id = "root", this.parent = void 0;
        }
        static create(t, n, i) {
          const r = new So(i),
            s = new Blt(n.uri),
            o = t.ordered(n),
            a = o.map((l, u) => {
              const h = Lve.findId(`provider_${u}`, s),
                p = new Eee(h, s, l.displayName ?? "Unknown Outline Provider", u);
              return Promise.resolve(l.provideDocumentSymbols(n, r.token)).then(g => {
                for (const f of g || []) Blt._makeOutlineElement(f, p);
                return p;
              }, g => (s1(g), p)).then(g => {
                Lve.empty(g) ? g.remove() : s._groups.set(h, g);
              });
            }),
            c = t.onDidChange(() => {
              const l = t.ordered(n);
              nh(l, o) || r.cancel();
            });
          return Promise.all(a).then(() => r.token.isCancellationRequested && !i.isCancellationRequested ? Blt.create(t, n, i) : s._compact()).finally(() => {
            r.dispose(), c.dispose(), r.dispose();
          });
        }
        static _makeOutlineElement(t, n) {
          const i = Lve.findId(t, n),
            r = new P6(i, n, t);
          if (t.children) for (const s of t.children) Blt._makeOutlineElement(s, r);
          n.children.set(r.id, r);
        }
        static get(t) {
          for (; t;) {
            if (t instanceof Blt) return t;
            t = t.parent;
          }
        }
        _compact() {
          let t = 0;
          for (const [n, i] of this._groups) i.children.size === 0 ? this._groups.delete(n) : t += 1;
          if (t !== 1) this.children = this._groups;else {
            const n = ba.first(this._groups.values());
            for (const [, i] of n.children) i.parent = this, this.children.set(i.id, i);
          }
          return this;
        }
        merge(t) {
          return this.uri.toString() !== t.uri.toString() || this._groups.size !== t._groups.size ? !1 : (this._groups = t._groups, this.children = t.children, !0);
        }
        getAllSymbols(t) {
          const n = [];
          for (const [, i] of this._groups) n.push(...i.getAllSymbols(t));
          return n;
        }
        getGlobalItemEnclosingPosition(t) {
          let n;
          for (const [, i] of this._groups) if (n = i.getItemEnclosingPosition(t, !0), n) break;
          return n;
        }
        getItemEnclosingPosition(t, n) {
          let i;
          if (n) {
            let s = n.parent;
            for (; s && !i;) s instanceof Eee && (i = s), s = s.parent;
          }
          let r;
          for (const [, s] of this._groups) if (r = s.getItemEnclosingPosition(t), r && (!i || i === s)) break;
          return r;
        }
        getItemById(t) {
          return Lve.getElementById(t, this);
        }
        updateMarker(t) {
          t.sort(_t.compareRangesUsingStarts);
          for (const [, n] of this._groups) n.updateMarker(t.slice(0));
        }
        getTopLevelSymbols() {
          const t = [];
          for (const n of this.children.values()) n instanceof P6 ? t.push(n.symbol) : t.push(...ba.map(n.children.values(), i => i.symbol));
          return t.sort((n, i) => _t.compareRangesUsingStarts(n.range, i.range));
        }
        getTopLevelSymbolNames() {
          return this.getTopLevelSymbols().map(t => t.name);
        }
        asListOfDocumentSymbols() {
          const t = this.getTopLevelSymbols(),
            n = [];
          return Blt._flattenDocumentSymbols(n, t, ""), n.sort((i, r) => Yn.compare(_t.getStartPosition(i.range), _t.getStartPosition(r.range)) || Yn.compare(_t.getEndPosition(r.range), _t.getEndPosition(i.range)));
        }
        static _flattenDocumentSymbols(t, n, i) {
          for (const r of n) t.push({
            kind: r.kind,
            tags: r.tags,
            name: r.name,
            detail: r.detail,
            containerName: r.containerName || i,
            range: r.range,
            selectionRange: r.selectionRange,
            children: void 0
          }), r.children && Blt._flattenDocumentSymbols(t, r.children, r.name);
        }
      }, Tse = vn("IOutlineModelService"), fTi = class {
        constructor(e, t, n) {
          this._languageFeaturesService = e, this._disposables = new We(), this._cache = new ug(15, .7), this._debounceInformation = t.for(e.documentSymbolProvider, "DocumentSymbols", {
            min: 350
          }), this._disposables.add(n.onModelRemoved(i => {
            this._cache.delete(i.id);
          }));
        }
        dispose() {
          this._disposables.dispose();
        }
        async getOrCreate(e, t) {
          const n = this._languageFeaturesService.documentSymbolProvider,
            i = n.ordered(e);
          let r = this._cache.get(e.id);
          if (!r || r.versionId !== e.getVersionId() || !nh(r.provider, i)) {
            const o = new So();
            r = {
              versionId: e.getVersionId(),
              provider: i,
              promiseCnt: 0,
              source: o,
              promise: HXe.create(n, e, o.token),
              model: void 0
            }, this._cache.set(e.id, r);
            const a = Date.now();
            r.promise.then(c => {
              r.model = c, this._debounceInformation.update(e, Date.now() - a);
            }).catch(c => {
              this._cache.delete(e.id);
            });
          }
          if (r.model) return r.model;
          r.promiseCnt += 1;
          const s = t.onCancellationRequested(() => {
            --r.promiseCnt === 0 && (r.source.cancel(), this._cache.delete(e.id));
          });
          try {
            return await r.promise;
          } finally {
            s.dispose();
          }
        }
        getDebounceValue(e) {
          return this._debounceInformation.get(e);
        }
        getCachedModels() {
          return ba.filter(ba.map(this._cache.values(), e => e.model), e => e !== void 0);
        }
      }, fTi = re([C(0, sl), C(1, Cee), C(2, yc)], fTi), un(Tse, fTi, 1);
    }
  });
function Hps(e, t) {
  const n = [];
  return e.forEach(i => {
    n.push({
      name: i.name,
      range: i.range,
      level: t,
      kind: i.kind
    }), i.children && n.push(...Hps(i.children, t + 1));
  }), n;
}
var csl = W({
    "outlineEntries.js"() {
      "use strict";

      I();
    }
  }),
  Hh,
  Ty = W({
    "composer.js"() {
      "use strict";

      I(), nt(), Hh = vn("composerService");
    }
  });
function N5(e, t) {
  if (!e) throw new Error(t);
}
function vTi(e) {
  if (typeof e != "number") throw new Error("invalid int 32: " + typeof e);
  if (!Number.isInteger(e) || e > psl || e < msl) throw new Error("invalid int 32: " + e);
}
function Wps(e) {
  if (typeof e != "number") throw new Error("invalid uint 32: " + typeof e);
  if (!Number.isInteger(e) || e > hsl || e < 0) throw new Error("invalid uint 32: " + e);
}
function lsl(e) {
  if (typeof e != "number") throw new Error("invalid float 32: " + typeof e);
  if (Number.isFinite(e) && (e > usl || e < dsl)) throw new Error("invalid float 32: " + e);
}
var usl,
  dsl,
  hsl,
  psl,
  msl,
  JMe = W({
    "assert.js"() {
      "use strict";

      I(), usl = 34028234663852886e22, dsl = -34028234663852886e22, hsl = 4294967295, psl = 2147483647, msl = -2147483648;
    }
  });
function gsl(e) {
  const t = e[Gps];
  return N5(t, "missing enum type on enum object"), t;
}
function fsl(e, t, n, i) {
  e[Gps] = vsl(t, n.map(r => ({
    no: r.no,
    name: r.name,
    localName: e[r.no]
  })), i);
}
function vsl(e, t, n) {
  const i = Object.create(null),
    r = Object.create(null),
    s = [];
  for (const o of t) {
    const a = _sl(o);
    s.push(a), i[o.name] = a, r[o.no] = a;
  }
  return {
    typeName: e,
    values: s,
    findName(o) {
      return i[o];
    },
    findNumber(o) {
      return r[o];
    }
  };
}
function SYg(e, t, n) {
  const i = {};
  for (const r of t) {
    const s = _sl(r);
    i[s.localName] = s.no, i[s.no] = s.localName;
  }
  return fsl(i, e, t, n), i;
}
function _sl(e) {
  return "localName" in e ? e : {
    ...e,
    localName: e.name
  };
}
var Gps,
  jps = W({
    "enum.js"() {
      "use strict";

      I(), JMe(), Gps = Symbol("@bufbuild/protobuf/enum-type");
    }
  }),
  Cg,
  Iee = W({
    "message.js"() {
      "use strict";

      I(), Cg = class {
        equals(e) {
          return this.getType().runtime.util.equals(this.getType(), this, e);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(e, t) {
          const n = this.getType(),
            i = n.runtime.bin,
            r = i.makeReadOptions(t);
          return i.readMessage(this, r.readerFactory(e), e.byteLength, r), this;
        }
        fromJson(e, t) {
          const n = this.getType(),
            i = n.runtime.json,
            r = i.makeReadOptions(t);
          return i.readMessage(n, e, r, this), this;
        }
        fromJsonString(e, t) {
          let n;
          try {
            n = JSON.parse(e);
          } catch (i) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${i instanceof Error ? i.message : String(i)}`);
          }
          return this.fromJson(n, t);
        }
        toBinary(e) {
          const t = this.getType(),
            n = t.runtime.bin,
            i = n.makeWriteOptions(e),
            r = i.writerFactory();
          return n.writeMessage(this, r, i), r.finish();
        }
        toJson(e) {
          const t = this.getType(),
            n = t.runtime.json,
            i = n.makeWriteOptions(e);
          return n.writeMessage(this, i);
        }
        toJsonString(e) {
          const t = this.toJson(e);
          return JSON.stringify(t, null, e?.prettySpaces ?? 0);
        }
        toJSON() {
          return this.toJson({
            emitDefaultValues: !0
          });
        }
        getType() {
          return Object.getPrototypeOf(this).constructor;
        }
      };
    }
  });
function kYg(e, t, n, i) {
  const r = i?.localName ?? t.substring(t.lastIndexOf(".") + 1),
    s = {
      [r]: function (o) {
        e.util.initFields(this), e.util.initPartial(o, this);
      }
    }[r];
  return Object.setPrototypeOf(s.prototype, new Cg()), Object.assign(s, {
    runtime: e,
    typeName: t,
    fields: e.util.newFieldList(n),
    fromBinary(o, a) {
      return new s().fromBinary(o, a);
    },
    fromJson(o, a) {
      return new s().fromJson(o, a);
    },
    fromJsonString(o, a) {
      return new s().fromJsonString(o, a);
    },
    equals(o, a) {
      return e.util.equals(s, o, a);
    }
  }), s;
}
var wYg = W({
  "message-type.js"() {
    "use strict";

    I(), Iee();
  }
});
function CYg() {
  let e = 0,
    t = 0;
  for (let i = 0; i < 28; i += 7) {
    let r = this.buf[this.pos++];
    if (e |= (r & 127) << i, (r & 128) == 0) return this.assertBounds(), [e, t];
  }
  let n = this.buf[this.pos++];
  if (e |= (n & 15) << 28, t = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [e, t];
  for (let i = 3; i <= 31; i += 7) {
    let r = this.buf[this.pos++];
    if (t |= (r & 127) << i, (r & 128) == 0) return this.assertBounds(), [e, t];
  }
  throw new Error("invalid varint");
}
function Vps(e, t, n) {
  for (let s = 0; s < 28; s = s + 7) {
    const o = e >>> s,
      a = !(!(o >>> 7) && t == 0),
      c = (a ? o | 128 : o) & 255;
    if (n.push(c), !a) return;
  }
  const i = e >>> 28 & 15 | (t & 7) << 4,
    r = t >> 3 != 0;
  if (n.push((r ? i | 128 : i) & 255), !!r) {
    for (let s = 3; s < 31; s = s + 7) {
      const o = t >>> s,
        a = !!(o >>> 7),
        c = (a ? o | 128 : o) & 255;
      if (n.push(c), !a) return;
    }
    n.push(t >>> 31 & 1);
  }
}
function bsl(e) {
  const t = e[0] === "-";
  t && (e = e.slice(1));
  const n = 1e6;
  let i = 0,
    r = 0;
  function s(o, a) {
    const c = Number(e.slice(o, a));
    r *= n, i = i * n + c, i >= Mkn && (r = r + (i / Mkn | 0), i = i % Mkn);
  }
  return s(-24, -18), s(-18, -12), s(-12, -6), s(-6), t ? Ssl(i, r) : qps(i, r);
}
function TYg(e, t) {
  let n = qps(e, t);
  const i = n.hi & 2147483648;
  i && (n = Ssl(n.lo, n.hi));
  const r = ysl(n.lo, n.hi);
  return i ? "-" + r : r;
}
function ysl(e, t) {
  if ({
    lo: e,
    hi: t
  } = EYg(e, t), t <= 2097151) return String(Mkn * t + e);
  const n = e & 16777215,
    i = (e >>> 24 | t << 8) & 16777215,
    r = t >> 16 & 65535;
  let s = n + i * 6777216 + r * 6710656,
    o = i + r * 8147497,
    a = r * 2;
  const c = 1e7;
  return s >= c && (o += Math.floor(s / c), s %= c), o >= c && (a += Math.floor(o / c), o %= c), a.toString() + zps(o) + zps(s);
}
function EYg(e, t) {
  return {
    lo: e >>> 0,
    hi: t >>> 0
  };
}
function qps(e, t) {
  return {
    lo: e | 0,
    hi: t | 0
  };
}
function Ssl(e, t) {
  return t = ~t, e ? e = ~e + 1 : t += 1, qps(e, t);
}
function ksl(e, t) {
  if (e >= 0) {
    for (; e > 127;) t.push(e & 127 | 128), e = e >>> 7;
    t.push(e);
  } else {
    for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e = e >> 7;
    t.push(1);
  }
}
function IYg() {
  let e = this.buf[this.pos++],
    t = e & 127;
  if ((e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 7, (e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 14, (e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 21, (e & 128) == 0) return this.assertBounds(), t;
  e = this.buf[this.pos++], t |= (e & 15) << 28;
  for (let n = 5; (e & 128) !== 0 && n < 10; n++) e = this.buf[this.pos++];
  if ((e & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), t >>> 0;
}
var Mkn,
  zps,
  wsl = W({
    "varint.js"() {
      "use strict";

      I(), Mkn = 4294967296, zps = e => {
        const t = String(e);
        return "0000000".slice(t.length) + t;
      };
    }
  });
function xYg() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const r = BigInt("-9223372036854775808"),
      s = BigInt("9223372036854775807"),
      o = BigInt("0"),
      a = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(c) {
        const l = typeof c == "bigint" ? c : BigInt(c);
        if (l > s || l < r) throw new Error(`int64 invalid: ${c}`);
        return l;
      },
      uParse(c) {
        const l = typeof c == "bigint" ? c : BigInt(c);
        if (l > a || l < o) throw new Error(`uint64 invalid: ${c}`);
        return l;
      },
      enc(c) {
        return e.setBigInt64(0, this.parse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(c) {
        return e.setBigInt64(0, this.uParse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(c, l) {
        return e.setInt32(0, c, !0), e.setInt32(4, l, !0), e.getBigInt64(0, !0);
      },
      uDec(c, l) {
        return e.setInt32(0, c, !0), e.setInt32(4, l, !0), e.getBigUint64(0, !0);
      }
    };
  }
  const n = r => N5(/^-?[0-9]+$/.test(r), `int64 invalid: ${r}`),
    i = r => N5(/^[0-9]+$/.test(r), `uint64 invalid: ${r}`);
  return {
    zero: "0",
    supported: !1,
    parse(r) {
      return typeof r != "string" && (r = r.toString()), n(r), r;
    },
    uParse(r) {
      return typeof r != "string" && (r = r.toString()), i(r), r;
    },
    enc(r) {
      return typeof r != "string" && (r = r.toString()), n(r), bsl(r);
    },
    uEnc(r) {
      return typeof r != "string" && (r = r.toString()), i(r), bsl(r);
    },
    dec(r, s) {
      return TYg(r, s);
    },
    uDec(r, s) {
      return ysl(r, s);
    }
  };
}
var O5,
  WXe = W({
    "proto-int64.js"() {
      "use strict";

      I(), JMe(), wsl(), O5 = xYg();
    }
  }),
  Wc,
  GXe,
  y0e = W({
    "scalar.js"() {
      "use strict";

      I(), Wc = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(Wc || {}), GXe = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(GXe || {});
    }
  });
function jXe(e, t, n) {
  if (t === n) return !0;
  if (e == Wc.BYTES) {
    if (!(t instanceof Uint8Array) || !(n instanceof Uint8Array) || t.length !== n.length) return !1;
    for (let i = 0; i < t.length; i++) if (t[i] !== n[i]) return !1;
    return !0;
  }
  switch (e) {
    case Wc.UINT64:
    case Wc.FIXED64:
    case Wc.INT64:
    case Wc.SFIXED64:
    case Wc.SINT64:
      return t == n;
  }
  return !1;
}
function C9t(e, t) {
  switch (e) {
    case Wc.BOOL:
      return !1;
    case Wc.UINT64:
    case Wc.FIXED64:
    case Wc.INT64:
    case Wc.SFIXED64:
    case Wc.SINT64:
      return t == 0 ? O5.zero : "0";
    case Wc.DOUBLE:
    case Wc.FLOAT:
      return 0;
    case Wc.BYTES:
      return new Uint8Array(0);
    case Wc.STRING:
      return "";
    default:
      return 0;
  }
}
function Csl(e, t) {
  switch (e) {
    case Wc.BOOL:
      return t === !1;
    case Wc.STRING:
      return t === "";
    case Wc.BYTES:
      return t instanceof Uint8Array && !t.byteLength;
    default:
      return t == 0;
  }
}
var VXe = W({
  "scalars.js"() {
    "use strict";

    I(), WXe(), y0e();
  }
});
function AYg(e, t, n, i) {
  let r;
  return {
    typeName: t,
    extendee: n,
    get field() {
      if (!r) {
        const s = typeof i == "function" ? i() : i;
        s.name = t.split(".").pop(), s.jsonName = `[${t}]`, r = e.util.newFieldList([s]).list()[0];
      }
      return r;
    },
    runtime: e
  };
}
function Tsl(e) {
  const t = e.field.localName,
    n = Object.create(null);
  return n[t] = RYg(e), [n, () => n[t]];
}
function RYg(e) {
  const t = e.field;
  if (t.repeated) return [];
  if (t.default !== void 0) return t.default;
  switch (t.kind) {
    case "enum":
      return t.T.values[0].no;
    case "scalar":
      return C9t(t.T, t.L);
    case "message":
      const n = t.T,
        i = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(i) : i;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function MYg(e, t) {
  if (!t.repeated && (t.kind == "enum" || t.kind == "scalar")) {
    for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
    return [];
  }
  return e.filter(n => n.no === t.no);
}