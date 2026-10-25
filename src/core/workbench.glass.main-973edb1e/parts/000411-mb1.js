function mb1(t, e, n) {
  if (!n) return;
  let i = 0;
  return t.map(r => {
    const s = {
        start: i,
        end: i + r.length
      },
      o = n.map(a => LY.intersect(s, a)).filter(a => !LY.isEmpty(a)).map(({
        start: a,
        end: l
      }) => ({
        start: a - i,
        end: l - i
      }));
    return i = s.end + e.length, o;
  });
}
var syn,
  ERe,
  Nmh,
  Lmh,
  rit = L({
    "iconLabel.js"() {
      "use strict";

      E(), pRe(), Ve(), sp(), t2r(), Eo(), EZ(), qn(), tMr(), RW(), lR(), pb1(), syn = class {
        constructor(t) {
          this._element = t;
        }
        get element() {
          return this._element;
        }
        set textContent(t) {
          this.disposed || t === this._textContent || (this._textContent = t, this._element.textContent = t);
        }
        set classNames(t) {
          this.disposed || Jh(t, this._classNames) || (this._classNames = t, this._element.classList.value = "", this._element.classList.add(...t));
        }
        set empty(t) {
          this.disposed || t === this._empty || (this._empty = t, this._element.style.marginLeft = t ? "0" : "");
        }
        dispose() {
          this.disposed = !0;
        }
      }, ERe = class extends at {
        constructor(t, e) {
          super(), this.customHovers = new Map(), this.creationOptions = e, this.domNode = this._register(new syn(gr(t, wi(".monaco-icon-label")))), this.labelContainer = gr(this.domNode.element, wi(".monaco-icon-label-container")), this.nameContainer = gr(this.labelContainer, wi("span.monaco-icon-name-container")), e?.supportHighlights || e?.supportIcons ? this.nameNode = this._register(new Lmh(this.nameContainer, !!e.supportIcons)) : this.nameNode = new Nmh(this.nameContainer), this.hoverDelegate = e?.hoverDelegate ?? m2("mouse");
        }
        get element() {
          return this.domNode.element;
        }
        setLabel(t, e, n) {
          const i = ["monaco-icon-label"],
            r = ["monaco-icon-label-container"];
          let s = "";
          if (n && (n.extraClasses && i.push(...n.extraClasses), n.bold && i.push("bold"), n.italic && i.push("italic"), n.strikethrough && i.push("strikethrough"), n.disabledCommand && r.push("disabled"), n.title && (typeof n.title == "string" ? s += n.title : s += t)), this.updateIcon(n?.iconElement, n?.iconPath), this.domNode.classNames = i, this.domNode.element.setAttribute("aria-label", s), this.labelContainer.classList.value = "", this.labelContainer.classList.add(...r), this.setupHover(n?.descriptionTitle ? this.labelContainer : this.element, n?.title), this.nameNode.setLabel(t, n), e || this.descriptionNode) {
            const o = this.getOrCreateDescriptionNode();
            o instanceof iit ? (o.set(e || "", n ? n.descriptionMatches : void 0, void 0, n?.labelEscapeNewLines, n?.supportIcons ?? this.creationOptions?.supportIcons), this.setupHover(o.element, n?.descriptionTitle)) : (o.textContent = e && n?.labelEscapeNewLines ? iit.escapeNewLines(e, []) : e || "", this.setupHover(o.element, n?.descriptionTitle || ""), o.empty = !e);
          }
          if (n?.suffix || this.suffixNode) {
            const o = this.getOrCreateSuffixNode();
            o.textContent = n?.suffix ?? "";
          }
        }
        setupHover(t, e) {
          const n = this.customHovers.get(t);
          if (n && (n.dispose(), this.customHovers.delete(t)), !e) {
            t.removeAttribute("title");
            return;
          }
          let i = t;
          if (this.creationOptions?.hoverTargetOverride) {
            if (!iI(t, this.creationOptions.hoverTargetOverride)) throw new Error("hoverTargetOverrride must be an ancestor of the htmlElement");
            i = this.creationOptions.hoverTargetOverride;
          }
          if (this.hoverDelegate.showNativeHover) {
            let s = function (o, a) {
              Zo(a) ? o.title = m8t(a) : a?.markdownNotSupportedFallback ? o.title = a.markdownNotSupportedFallback : o.removeAttribute("title");
            };
            var r = s;
            s(i, e);
          } else {
            const s = lB().setupManagedHover(this.hoverDelegate, i, e);
            s && this.customHovers.set(t, s);
          }
        }
        updateIcon(t, e) {
          t ? (this.clearIconPathNode(), this.setIconElementNode(t)) : e ? (this.clearIconElementNode(), this.setIconPathNode(e)) : (this.clearIconPathNode(), this.clearIconElementNode());
        }
        setIconElementNode(t) {
          this.iconElementNode !== t && (this.clearIconElementNode(), t.classList.add("monaco-icon-label-iconelement"), this.domNode.element.prepend(t), this.iconElementNode = t);
        }
        clearIconElementNode() {
          this.iconElementNode && (this.iconElementNode.remove(), this.iconElementNode = void 0);
        }
        setIconPathNode(t) {
          this.iconPathNode || (this.iconPathNode = wi(".monaco-icon-label-iconpath"), this.domNode.element.prepend(this.iconPathNode)), this.iconPathNode.style.backgroundImage = Iz(t), this.iconPathNode.style.backgroundRepeat = "no-repeat", this.iconPathNode.style.backgroundPosition = "center", this.iconPathNode.style.backgroundSize = "contain";
        }
        clearIconPathNode() {
          this.iconPathNode && (this.iconPathNode.remove(), this.iconPathNode = void 0);
        }
        dispose() {
          super.dispose();
          for (const t of this.customHovers.values()) t.dispose();
          this.customHovers.clear();
        }
        getOrCreateSuffixNode() {
          if (!this.suffixNode) {
            const t = this._register(new syn(jXd(this.nameContainer, wi("span.monaco-icon-suffix-container"))));
            this.suffixNode = this._register(new syn(gr(t.element, wi("span.label-suffix"))));
          }
          return this.suffixNode;
        }
        getOrCreateDescriptionNode() {
          if (!this.descriptionNode) {
            const t = this._register(new syn(gr(this.labelContainer, wi("span.monaco-icon-description-container"))));
            this.creationOptions?.supportDescriptionHighlights ? this.descriptionNode = this._register(new iit(gr(t.element, wi("span.label-description")))) : this.descriptionNode = this._register(new syn(gr(t.element, wi("span.label-description"))));
          }
          return this.descriptionNode;
        }
      }, Nmh = class {
        constructor(t) {
          this.container = t, this.label = void 0, this.singleLabel = void 0;
        }
        setLabel(t, e) {
          if (!(this.label === t && Jh({
            ...this.options,
            iconElement: void 0
          }, {
            ...e,
            iconElement: void 0
          }))) if (this.label = t, this.options = e, typeof t == "string") this.singleLabel || (this.container.innerText = "", this.container.classList.remove("multiple"), this.singleLabel = gr(this.container, wi("a.label-name", {
            id: e?.domId
          }))), this.singleLabel.textContent = t;else {
            this.container.innerText = "", this.container.classList.add("multiple"), this.singleLabel = void 0;
            for (let n = 0; n < t.length; n++) {
              const i = t[n],
                r = e?.domId && `${e?.domId}_${n}`;
              gr(this.container, wi("a.label-name", {
                id: r,
                "data-icon-label-count": t.length,
                "data-icon-label-index": n,
                role: "treeitem"
              }, i)), n < t.length - 1 && gr(this.container, wi("span.label-separator", void 0, e?.separator || "/"));
            }
          }
        }
      }, Lmh = class extends at {
        constructor(t, e) {
          super(), this.container = t, this.supportIcons = e, this.label = void 0, this.singleLabel = void 0;
        }
        setLabel(t, e) {
          if (this.label === t && Jh({
            ...this.options,
            iconElement: void 0
          }, {
            ...e,
            iconElement: void 0
          })) return;
          this.label = t, this.options = e;
          const n = e?.supportIcons ?? this.supportIcons;
          if (typeof t == "string") this.singleLabel || (this.container.innerText = "", this.container.classList.remove("multiple"), this.singleLabel = this._register(new iit(gr(this.container, wi("a.label-name", {
            id: e?.domId
          }))))), this.singleLabel.set(t, e?.matches, void 0, e?.labelEscapeNewLines, n);else {
            this.container.innerText = "", this.container.classList.add("multiple"), this.singleLabel = void 0;
            const i = e?.separator || "/",
              r = mb1(t, i, e?.matches);
            for (let s = 0; s < t.length; s++) {
              const o = t[s],
                a = r ? r[s] : void 0,
                l = e?.domId && `${e?.domId}_${s}`,
                c = wi("a.label-name", {
                  id: l,
                  "data-icon-label-count": t.length,
                  "data-icon-label-index": s,
                  role: "treeitem"
                });
              this._register(new iit(gr(this.container, c))).set(o, a, void 0, e?.labelEscapeNewLines, n), s < t.length - 1 && gr(c, wi("span.label-separator", void 0, i));
            }
          }
        }
      };
    }
  }),
  Kp,
  Fna,
  Xf = L({
    "label.js"() {
      "use strict";

      E(), kt(), Kp = Qn("labelService"), Fna = (t => (t[t.SHORT = 0] = "SHORT", t[t.MEDIUM = 1] = "MEDIUM", t[t.LONG = 2] = "LONG", t))(Fna || {});
    }
  }),
  nMr,
  Omh,
  iMr,
  Fmh,
  rMr,
  V8t,
  Bmh,
  Bna,
  Una,
  Umh,
  fb1 = L({
    "referencesTree.js"() {
      "use strict";

      E(), qn(), Dmh(), tMr(), rit(), hF(), Ve(), Rr(), Pm(), Lt(), kt(), nu(), Xf(), pM(), uSt(), nMr = class {
        constructor(t) {
          this._resolverService = t;
        }
        hasChildren(t) {
          return t instanceof Zve || t instanceof z8t;
        }
        getChildren(t) {
          if (t instanceof Zve) return t.groups;
          if (t instanceof z8t) return t.resolve(this._resolverService).then(e => e.children);
          throw new Error("bad tree");
        }
      }, nMr = Ae([F(0, zh)], nMr), Omh = class {
        getHeight() {
          return 23;
        }
        getTemplateId(t) {
          return t instanceof z8t ? V8t.id : Una.id;
        }
      }, iMr = class {
        constructor(t) {
          this._keybindingService = t;
        }
        getKeyboardNavigationLabel(t) {
          if (t instanceof OHe) {
            const e = t.parent.getPreview(t)?.preview(t.range);
            if (e) return e.value;
          }
          return Ta(t.uri);
        }
        mightProducePrintableCharacter(t) {
          return this._keybindingService.mightProducePrintableCharacter(t);
        }
      }, iMr = Ae([F(0, Nl)], iMr), Fmh = class {
        getId(t) {
          return t instanceof OHe ? t.id : t.uri;
        }
      }, rMr = class extends at {
        constructor(t, e) {
          super(), this._labelService = e;
          const n = document.createElement("div");
          n.classList.add("reference-file"), this.file = this._register(new ERe(n, {
            supportHighlights: !0
          })), this.badge = this._register(new eMr(gr(n, wi(".count")), {}, Pea)), t.appendChild(n);
        }
        set(t, e) {
          const n = Dc(t.uri);
          this.file.setLabel(this._labelService.getUriBasenameLabel(t.uri), this._labelService.getUriLabel(n, {
            relative: !0
          }), {
            title: this._labelService.getUriLabel(t.uri),
            matches: e
          });
          const i = t.children.length;
          this.badge.setCount(i), i > 1 ? this.badge.setTitleFormat(D(1219, null, i)) : this.badge.setTitleFormat(D(1220, null, i));
        }
      }, rMr = Ae([F(1, Kp)], rMr), V8t = class {
        constructor(t) {
          this._instantiationService = t, this.templateId = V8t.id;
        }
        renderTemplate(t) {
          return this._instantiationService.createInstance(rMr, t);
        }
        renderElement(t, e, n) {
          n.set(t.element, _0e(t.filterData));
        }
        disposeTemplate(t) {
          t.dispose();
        }
      }, V8t.id = "FileReferencesRenderer", V8t = Ae([F(0, _n)], V8t), Bmh = class extends at {
        constructor(t) {
          super(), this.label = this._register(new iit(t));
        }
        set(t, e) {
          const n = t.parent.getPreview(t)?.preview(t.range);
          if (!n || !n.value) this.label.set(`${Ta(t.uri)}:${t.range.startLineNumber + 1}:${t.range.startColumn + 1}`);else {
            const {
              value: i,
              highlight: r
            } = n;
            e && !ene.isDefault(e) ? (this.label.element.classList.toggle("referenceMatch", !1), this.label.set(i, _0e(e))) : (this.label.element.classList.toggle("referenceMatch", !0), this.label.set(i, [r]));
          }
        }
      }, Bna = class fuy {
        constructor() {
          this.templateId = fuy.id;
        }
        renderTemplate(e) {
          return new Bmh(e);
        }
        renderElement(e, n, i) {
          i.set(e.element, e.filterData);
        }
        disposeTemplate(e) {
          e.dispose();
        }
      }, Bna.id = "OneReferenceRenderer", Una = Bna, Umh = class {
        getWidgetAriaLabel() {
          return D(1221, null);
        }
        getAriaLabel(t) {
          return t.ariaMessage;
        }
      };
    }
  }),
  jna,
  IRe,
  U8,
  ine,
  dSt,
  P0e,
  sMr,
  Jve = L({
    "outlineModel.js"() {
      "use strict";

      E(), ho(), fo(), bi(), PT(), hu(), Da(), qc(), Js(), MHe(), kt(), Un(), Ep(), Ve(), Bf(), jna = class Eir {
        remove() {
          this.parent?.children.delete(this.id);
        }
        static findId(e, n) {
          let i;
          if (typeof e == "string" ? i = `${n.id}/${e}` : (i = `${n.id}/${e.name}`, n.children.get(i) !== void 0 && (i = `${n.id}/${e.name}_${e.range.startLineNumber}_${e.range.startColumn}`)), n.children.get(i) === void 0) return i;
          let r = Eir._idProbeHints.get(n);
          r || (r = new Map(), Eir._idProbeHints.set(n, r));
          let s = r.get(i) ?? 0,
            o;
          do o = `${i}_${s}`, s++; while (n.children.get(o) !== void 0);
          return r.set(i, s), o;
        }
        static getElementById(e, n) {
          if (!e) return;
          const i = xke(e, n.id);
          if (i === e.length) return n;
          if (!(i < n.id.length)) for (const [, r] of n.children) {
            const s = Eir.getElementById(e, r);
            if (s) return s;
          }
        }
        static size(e) {
          let n = 1;
          for (const [, i] of e.children) n += Eir.size(i);
          return n;
        }
        static empty(e) {
          return e.children.size === 0;
        }
      }, jna._idProbeHints = new WeakMap(), IRe = jna, U8 = class extends IRe {
        constructor(t, e, n) {
          super(), this.id = t, this.parent = e, this.symbol = n, this.children = new Map();
        }
        getAllSymbols(t) {
          const e = [];
          e.push(this.symbol);
          for (const [, n] of this.children) e.push(...n.getAllSymbols(t));
          return e;
        }
      }, ine = class extends IRe {
        constructor(t, e, n, i) {
          super(), this.id = t, this.parent = e, this.label = n, this.order = i, this.children = new Map();
        }
        getAllSymbols(t) {
          const e = [];
          for (const [, n] of this.children) e.push(...n.getAllSymbols(t));
          return e;
        }
        getItemEnclosingPosition(t, e = !1) {
          return t ? this._getItemEnclosingPosition(t, this.children, e) : void 0;
        }
        _getItemEnclosingPosition(t, e, n) {
          for (const [, i] of e) if (!(!i.symbol.range || !zt.containsPosition(i.symbol.range, t))) return n ? i : this._getItemEnclosingPosition(t, i.children, n) || i;
        }
        updateMarker(t) {
          for (const [, e] of this.children) this._updateMarker(t, e);
        }
        _updateMarker(t, e) {
          e.marker = void 0;
          const n = q_t(t, e.symbol.range, zt.compareRangesUsingStarts);
          let i;
          n < 0 ? (i = ~n, i > 0 && zt.areIntersecting(t[i - 1], e.symbol.range) && (i -= 1)) : i = n;
          const r = [];
          let s;
          for (; i < t.length && zt.areIntersecting(e.symbol.range, t[i]); i++) {
            const o = t[i];
            r.push(o), t[i] = void 0, (!s || o.severity > s) && (s = o.severity);
          }
          for (const [, o] of e.children) this._updateMarker(r, o);
          s && (e.marker = {
            count: r.length,
            topSev: s
          }), Pbr(t);
        }
      }, dSt = class PLt extends IRe {
        constructor(e) {
          super(), this.uri = e, this.id = "root", this.parent = void 0, this._groups = new Map(), this.children = new Map(), this.id = "root", this.parent = void 0;
        }
        static create(e, n, i) {
          const r = new Al(i),
            s = new PLt(n.uri),
            o = e.ordered(n),
            a = o.map((c, u) => {
              const d = IRe.findId(`provider_${u}`, s),
                h = new ine(d, s, c.displayName ?? "Unknown Outline Provider", u);
              return Promise.resolve(c.provideDocumentSymbols(n, r.token)).then(p => {
                for (const f of p || []) PLt._makeOutlineElement(f, h);
                return h;
              }, p => (aP(p), h)).then(p => {
                IRe.empty(p) ? p.remove() : s._groups.set(d, p);
              });
            }),
            l = e.onDidChange(() => {
              const c = e.ordered(n);
              dm(c, o) || r.cancel();
            });
          return Promise.all(a).then(() => r.token.isCancellationRequested && !i.isCancellationRequested ? PLt.create(e, n, i) : s._compact()).finally(() => {
            r.dispose(), l.dispose(), r.dispose();
          });
        }
        static _makeOutlineElement(e, n) {
          const i = IRe.findId(e, n),
            r = new U8(i, n, e);
          if (e.children) for (const s of e.children) PLt._makeOutlineElement(s, r);
          n.children.set(r.id, r);
        }
        static get(e) {
          for (; e;) {
            if (e instanceof PLt) return e;
            e = e.parent;
          }
        }
        _compact() {
          let e = 0;
          for (const [n, i] of this._groups) i.children.size === 0 ? this._groups.delete(n) : e += 1;
          if (e !== 1) this.children = this._groups;else {
            const n = ip.first(this._groups.values());
            for (const [, i] of n.children) i.parent = this, this.children.set(i.id, i);
          }
          return this;
        }
        merge(e) {
          return this.uri.toString() !== e.uri.toString() || this._groups.size !== e._groups.size ? !1 : (this._groups = e._groups, this.children = e.children, !0);
        }
        getAllSymbols(e) {
          const n = [];
          for (const [, i] of this._groups) n.push(...i.getAllSymbols(e));
          return n;
        }
        getGlobalItemEnclosingPosition(e) {
          let n;
          for (const [, i] of this._groups) if (n = i.getItemEnclosingPosition(e, !0), n) break;
          return n;
        }
        getItemEnclosingPosition(e, n) {
          let i;
          if (n) {
            let s = n.parent;
            for (; s && !i;) s instanceof ine && (i = s), s = s.parent;
          }
          let r;
          for (const [, s] of this._groups) if (r = s.getItemEnclosingPosition(e), r && (!i || i === s)) break;
          return r;
        }
        getItemById(e) {
          return IRe.getElementById(e, this);
        }
        updateMarker(e) {
          e.sort(zt.compareRangesUsingStarts);
          for (const [, n] of this._groups) n.updateMarker(e.slice(0));
        }
        getTopLevelSymbols() {
          const e = [];
          for (const n of this.children.values()) n instanceof U8 ? e.push(n.symbol) : e.push(...ip.map(n.children.values(), i => i.symbol));
          return e.sort((n, i) => zt.compareRangesUsingStarts(n.range, i.range));
        }
        getTopLevelSymbolNames() {
          return this.getTopLevelSymbols().map(e => e.name);
        }
        asListOfDocumentSymbols() {
          const e = this.getTopLevelSymbols(),
            n = [];
          return PLt._flattenDocumentSymbols(n, e, ""), n.sort((i, r) => rr.compare(zt.getStartPosition(i.range), zt.getStartPosition(r.range)) || rr.compare(zt.getEndPosition(r.range), zt.getEndPosition(i.range)));
        }
        static _flattenDocumentSymbols(e, n, i) {
          for (const r of n) e.push({
            kind: r.kind,
            tags: r.tags,
            name: r.name,
            detail: r.detail,
            containerName: r.containerName || i,
            range: r.range,
            selectionRange: r.selectionRange,
            children: void 0
          }), r.children && PLt._flattenDocumentSymbols(e, r.children, r.name);
        }
      }, P0e = Qn("IOutlineModelService"), sMr = class {
        constructor(t, e, n) {
          this._languageFeaturesService = t, this._disposables = new Pt(), this._cache = new Mv(15, .7), this._debounceInformation = e.for(t.documentSymbolProvider, "DocumentSymbols", {
            min: 350
          }), this._disposables.add(n.onModelRemoved(i => {
            this._cache.delete(i.id);
          }));
        }
        dispose() {
          this._disposables.dispose();
        }
        async getOrCreate(t, e) {
          const n = this._languageFeaturesService.documentSymbolProvider,
            i = n.ordered(t);
          let r = this._cache.get(t.id);
          if (!r || r.versionId !== t.getVersionId() || !dm(r.provider, i)) {
            const o = new Al();
            r = {
              versionId: t.getVersionId(),
              provider: i,
              promiseCnt: 0,
              source: o,
              promise: dSt.create(n, t, o.token),
              model: void 0
            }, this._cache.set(t.id, r);
            const a = Date.now();
            r.promise.then(l => {
              r.model = l, this._debounceInformation.update(t, Date.now() - a);
            }).catch(l => {
              this._cache.delete(t.id);
            });
          }
          if (r.model) return r.model;
          r.promiseCnt += 1;
          const s = e.onCancellationRequested(() => {
            --r.promiseCnt === 0 && (r.source.cancel(), this._cache.delete(t.id));
          });
          try {
            return await r.promise;
          } finally {
            s.dispose();
          }
        }
        getDebounceValue(t) {
          return this._debounceInformation.get(t);
        }
        getCachedModels() {
          return ip.filter(ip.map(this._cache.values(), t => t.model), t => t !== void 0);
        }
      }, sMr = Ae([F(0, Dd), F(1, E0e), F(2, ld)], sMr), Cn(P0e, sMr, 1);
    }
  });
function jmh(t, e) {
  const n = [];
  return t.forEach(i => {
    n.push({
      name: i.name,
      range: i.range,
      level: e,
      kind: i.kind
    }), i.children && n.push(...jmh(i.children, e + 1));
  }), n;
}
var gb1 = L({
    "outlineEntries.js"() {
      "use strict";

      E();
    }
  }),
  $mh = {};
fa($mh, {
  IComposerService: () => ep
});
var ep,
  g1 = L({
    "composer.js"() {
      "use strict";

      E(), kt(), ep = Qn("composerService");
    }
  });
function v2(t) {
  if (!t) return;
  const e = t.split("+");
  if (e.length < 2) return;
  const n = e[0];
  if (!n || n !== "background-composer") return;
  const i = e[1];
  if (i) return i;
}
function wc(t) {
  return t?.startsWith("bc-") === !0;
}
function pF(t) {
  const e = v2(t);
  if (e && wc(e)) return e;
}
function oMr(t) {
  const e = t.trim();
  return wc(e) ? e : Hmh.test(e) ? `bc-${e}` : e;
}
var Hmh,
  mp = L({
    "bcIdFromAuthority.js"() {
      "use strict";

      E(), Hmh = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    }
  });
function Wmh(t) {
  const e = t;
  return typeof e?.resolve == "function" && typeof e?.isResolved == "function";
}
function vb1(t, e, n) {
  return e?.documentVersion === n?.documentVersion && t.extUri.isEqual(e?.original, n?.original) && t.extUri.isEqual(e?.modified, n?.modified) && dm(e?.changes, n?.changes, (i, r) => i[0] === r[0] && i[1] === r[1] && i[2] === r[2] && i[3] === r[3]);
}
var MZ,
  sit,
  pO,
  dB = L({
    "editor.js"() {
      "use strict";

      E(), ho(), MZ = (t => (t[t.ACTIVATE = 1] = "ACTIVATE", t[t.RESTORE = 2] = "RESTORE", t[t.PRESERVE = 3] = "PRESERVE", t))(MZ || {}), sit = (t => (t[t.PICK = 0] = "PICK", t[t.EXCLUSIVE_ONLY = 1] = "EXCLUSIVE_ONLY", t))(sit || {}), pO = (t => (t[t.API = 0] = "API", t[t.USER = 1] = "USER", t))(pO || {});
    }
  });
function _b1(t) {
  return t?.typeId === Gmh || t?.editorId === qmh;
}
function bb1(t) {
  return _b1(t?.activeEditor);
}
function yb1(t) {
  return t.editors.length > 0 && t.editors.every(e => e.typeId === zmh);
}
function Sb1(t, e) {
  const n = t.filter(r => r ? r.id !== e : !1);
  if (n.length === 0) return;
  const i = n.filter(r => !bb1(r));
  if (i.length !== 0) return i.find(r => !yb1(r)) ?? i[0];
}
function hSt(t) {
  return Sb1(t) ?? t.find(e => !!e);
}
var Gmh,
  qmh,
  zmh,
  $na = L({
    "groupSelection.js"() {
      "use strict";

      E(), Gmh = "workbench.input.browserEditor", qmh = "workbench.editor.browserEditor", zmh = "workbench.editor.composer.input";
    }
  });
function vhe(t) {
  if (typeof t != "object" || t === null || !("path" in t) || typeof t.path != "string") return;
  const e = "firstMentionPairIndex" in t && typeof t.firstMentionPairIndex == "number" ? t.firstMentionPairIndex : void 0;
  return {
    path: t.path,
    firstMentionPairIndex: e
  };
}
var FHe = L({
  "canvasComposer.js"() {
    "use strict";

    E();
  }
});
function Vmh(t) {
  return t.endsWith(Hna);
}
function Kmh(t) {
  return ifh.test(rne(t));
}
function Ymh(t) {
  if (Vmh(t)) return `${t.slice(0, -Hna.length)}${ARe}`;
}
async function Xmh({
  authId: t,
  canvasPath: e,
  localSalt: n
}) {
  const i = pSt(e),
    r = new TextEncoder().encode(`${t}:${n}:${i}`),
    s = await crypto.subtle.digest("SHA-256", r);
  return Array.from(new Uint8Array(s)).map(a => a.toString(16).padStart(2, "0")).join("");
}
function Qmh(t) {
  const e = t.get(Wna, -1);
  if (e !== void 0) return e;
  const n = xi();
  return t.store(Wna, n, -1, 1), n;
}
function rne(t) {
  return Cd.normalize(t.replace(/\\/g, "/"));
}
function xRe(t, e) {
  const n = rne(t),
    i = rne(e);
  return n_ && !uMr.test(n) && !uMr.test(i) ? n === i : n.toLowerCase() === i.toLowerCase();
}
function pSt(t) {
  const e = rne(t);
  return n_ ? e : e.toLowerCase();
}
function aMr(t) {
  return t.startsWith("/") || uMr.test(t);
}
function M0e(t) {
  const e = rne(t);
  return rfh.test(e) || sfh.test(e) || ofh.test(e);
}
function Zmh(t, e) {
  const n = e === void 0 ? "workspace" : `agent-${e.length}-${e}`;
  return `${Gna}${n}-${t}`;
}
function Jmh(t) {
  return t.startsWith(Gna);
}
function kb1(t) {
  let e = Cd.basename(rne(t));
  return e.toLowerCase().endsWith(ARe) && (e = e.slice(0, -ARe.length)), e;
}
function xui(t) {
  return st.file(rne(t));
}
function efh(t) {
  const e = rne(t);
  if (!e.toLowerCase().endsWith(ARe)) throw new Error(`Expected canvas path ending in ${ARe}: ${t}`);
  return `${e.slice(0, -ARe.length)}${afh}`;
}
function oyn(t, e) {
  return {
    path: t.fsPath,
    resource: t,
    preview: e === void 0 ? {
      kind: "source",
      path: t.fsPath,
      resource: t
    } : {
      kind: e.kind,
      path: e.resource.fsPath,
      resource: e.resource
    }
  };
}
function lMr(t, e) {
  return [`The canvas at \`${t}\` has the following error:`, "", '"""', e, '"""', "", "Check if the canvas SDK has changed since this canvas was created.", "Update the canvas to use the latest SDK components according to the supplied documentation in the canvas skill."].join(`
`);
}
function wb1(t) {
  return t === "context-usage" || t.startsWith("context-usage-");
}
function oit(t) {
  const e = kb1(t);
  return wb1(e) ? lfh : e.split(/[-_.]/).filter(Boolean).map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(" ");
}
function Cb1({
  writtenPaths: t,
  handledPaths: e
}) {
  const n = [];
  for (const i of t) e.has(i) || n.push(i);
  return {
    paths: n
  };
}
function Tb1(t, e) {
  let n = 0;
  for (const i of t) e(i) && n++;
  return Math.max(0, n - 1);
}
function Eb1(t, e, n, i) {
  return e?.path === t && e.firstMentionPairIndex !== void 0 ? e.firstMentionPairIndex : Tb1(n, i);
}
function Ib1(t) {
  if (t.decision.paths.length === 0) return {
    applied: !0
  };
  let e = !1;
  for (const r of t.decision.paths) {
    const s = t.newlyCreatedFilePaths.has(r),
      o = t.existingActiveCanvas?.path === r;
    if (!s || !o) {
      e = !0;
      break;
    }
  }
  const n = t.decision.paths[t.decision.paths.length - 1],
    i = {
      path: n,
      firstMentionPairIndex: Eb1(n, t.existingActiveCanvas, t.headers, t.isHuman)
    };
  try {
    t.applyActiveCanvas(i, e);
  } catch (r) {
    return {
      applied: !1,
      error: r
    };
  }
  for (const r of t.decision.paths) t.handledPaths.add(r);
  return {
    applied: !0
  };
}
async function tfh(t) {
  const e = vhe(t.activeCanvas);
  return e ? (await t.fileExists(e.path)) ? {
    cleared: !1,
    reason: "file_exists"
  } : (t.clearActiveCanvas(), {
    cleared: !0
  }) : {
    cleared: !1,
    reason: "no_active_canvas"
  };
}
function xb1(t) {
  if (!t.activeCanvas) return {
    cleared: !1,
    reason: "no_active_canvas"
  };
  const e = t.activeCanvas.path;
  return xRe(e, t.deletedResource.fsPath) ? t.clearActiveCanvas(e) ? {
    cleared: !0
  } : {
    cleared: !1,
    reason: "active_canvas_changed"
  } : {
    cleared: !1,
    reason: "different_file_deleted"
  };
}
var ARe,
  Hna,
  nfh,
  cMr,
  ifh,
  Wna,
  rfh,
  sfh,
  ofh,
  uMr,
  Gna,
  afh,
  lfh,
  ID = L({
    "canvas.js"() {
      "use strict";

      E(), _a(), Gl(), Ri(), Da(), Sn(), ta(), FHe(), ARe = ".canvas.tsx", Hna = ".canvas.bundle.gz", nfh = "canvases", cMr = "canvas.shareCanvas", ifh = /(?:^|\/)artifacts\/canvases\/[^/]+\.canvas\.bundle\.gz$/i, Wna = "canvas.shareKeySalt", rfh = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i, sfh = new RegExp(`^${NI(dve)}/(?:${NI(dti)}|${NI(sNo)})/${NI(Amn)}/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`), ofh = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i, uMr = /^[A-Za-z]:\//, Gna = "canvas-", afh = ".canvas.data.json", lfh = "Context Usage";
    }
  }),
  cfh,
  Ab1 = L({
    "types.js"() {
      "use strict";

      E(), cfh = class {
        constructor(t) {
          this.key = t;
        }
        setRefElement() {}
      };
    }
  });
function dMr(t) {
  return t ? typeof t == "object" && t.case === "cursor_command" || typeof t == "object" && t.case === "menu_action" || typeof t == "object" && t.case === "subagent" || typeof t == "object" && t.case === "cursor_skill" ? !0 : hfh.includes(t) : !1;
}
function Rb1(t) {
  return t ? typeof t == "object" && t.case === "cursor_command" : !1;
}
function Pb1(t) {
  return typeof t == "object" && t !== null && "case" in t && t.case === "subagent";
}
function ufh(t) {
  return typeof t == "object" && t !== null && "case" in t && t.case === "cursor_skill";
}
var ro,
  dfh,
  BY,
  hfh,
  aT,
  pfh,
  ait,
  hMr,
  Aui,
  K8t,
  Rui,
  UY = L({
    "types.js"() {
      "use strict";

      E(), ta(), Ab1(), ro = (t => (t.none = "none", t.doc = "doc", t.code = "code", t.file = "file", t.folder = "folder", t.git_commit = "commits", t.git_pr = "pr", t.git_diff = "diffs", t.git = "git", t.heading = "heading", t.staticheading = "staticheading", t.divider = "divider", t.link = "link", t.current_file = "current_file", t.toggle_commit_options = "toggle_commit_options", t.commit_notes = "commit_notes", t.image = "image", t.composer = "composer", t.reset = "reset", t.summarize = "summarize", t.bugbot = "bugbot", t.files_and_folders = "files_and_folders", t.more = "more", t.terminal = "terminal", t.terminal_selection = "terminal_selection", t.review_changes = "review_changes", t.playwright_mcp = "playwright_mcp", t.open_browser = "open_browser", t.ui_element = "ui-element", t.cursor_command = "cursor_command", t.pr_diff = "pr_diff", t.projects = "projects", t.current_pr = "current_pr", t.browser = "browser", t.mcp_attachment = "mcp-attachment", t.agent_store = "agent_store", t))(ro || {}), dfh = ["code", "file", "folder", "files_and_folders", "git", "composer", "reset", "summarize", "terminal", "playwright_mcp", "projects"], BY = {
        code: "Code",
        file: "Files",
        folder: "Folders",
        git: "Commits",
        commit_notes: "Commit History",
        composer: "Past Chats",
        reset: "Reset",
        summarize: "Summarize",
        bugbot: "Agent Review",
        open_browser: "Open Browser",
        files_and_folders: "Files & Folders",
        terminal: "Terminals",
        playwright_mcp: "Browser",
        projects: "Projects"
      }, hfh = ["reset", "summarize", "bugbot", "open_browser"], aT = class guy extends cfh {
        constructor(e, n, i, r, s, o, a, l, c, u, d) {
          super(e), this.type = i, this.selectionPrecursor = s, this.docSelection = o, this.secondaryText = a, this.onSettingClick = l, this.payload = c, this.id = xi(), this.name = e, this.picture = n, this._score = r, this.sizeBytes = u, this.aliases = d, this.isSlash = dMr(i), c && (this.pr = c.pr, this.commit = c.commit, this.diff = c.diff, this.composerId = c.composerId, this.cursorRuleFilename = c.cursorRuleFilename, this.cursorCommand = c.cursorCommand, this.terminalFile = c.terminalFile, this.terminalSelection = c.terminalSelection, this.consoleLog = c.consoleLog, this.browserSelection = c.browserSelection, this.agentStore = c.agentStore, this.isLoadMore = c.isLoadMore, this.tooltip = c.tooltip);
        }
        overrideScore(e) {
          this._score = e;
        }
        set score(e) {
          this._score = e;
        }
        get score() {
          return this._score;
        }
        clone() {
          return new guy(this.name, this.picture, this.type, this._score, this.selectionPrecursor, this.docSelection, this.secondaryText, this.onSettingClick, this.payload, this.sizeBytes, this.aliases);
        }
      }, pfh = {
        "cmd-k": ["cmdKDefinitions"],
        generic: [],
        "terminal-cmd-k": []
      }, ait = {
        insertTextSearch: () => {},
        selectedTextSearches: [],
        removeTextSearch: () => {},
        insertDocs: () => {},
        selectedDocs: [],
        removeDocs: () => {},
        insertSelection: () => {},
        selections: [],
        removeSelection: () => {},
        insertFileSelection: () => {},
        fileSelections: [],
        removeFileSelection: () => {},
        replaceFileSelections: () => {},
        insertImage: () => {},
        imageSelections: [],
        removeImage: () => {},
        insertBrowserSelection: () => {},
        browserSelections: [],
        removeBrowserSelection: () => {},
        insertCommit: () => {},
        commits: [],
        removeCommit: () => {},
        insertPullRequest: () => {},
        pullRequests: [],
        removePullRequest: () => {},
        insertGitDiff: () => {},
        removeGitDiff: () => {},
        gitDiffUuid: void 0,
        insertDiffToMain: () => {},
        removeDiffToMain: () => {},
        diffToMainUuid: void 0,
        addCurrentFile: () => {},
        removeCurrentFile: () => {},
        addPlaywrightMcp: () => {},
        removePlaywrightMcp: () => {},
        insertFolderSelection: () => {},
        folderSelections: [],
        removeFolderSelection: () => {},
        mentionIdToDelete: null,
        setMentionIdToDelete: () => {},
        insertLink: () => {},
        linksSelections: [],
        removeLink: () => {},
        removeMention: () => !1,
        insertComposer: () => {},
        composers: [],
        removeComposer: () => {},
        insertCursorRule: () => {},
        cursorRuleIds: [],
        removeCursorRule: () => {},
        insertCursorCommand: () => {},
        cursorCommandIds: [],
        removeCursorCommand: () => {},
        insertSubagent: () => {},
        subagentSelections: [],
        removeSubagent: () => {},
        addUiElement: () => {},
        removeUiElement: () => {},
        insertWorkflow: () => {},
        removeWorkflow: () => {}
      }, hMr = "Commit (Diff of Working State)", Aui = "Branch (Diff with Main)", K8t = 32, Rui = 3;
    }
  });
function Pui(t) {
  const e = t;
  return !!e && typeof e.getSelection == "function" && !!e.onDidChangeSelection;
}