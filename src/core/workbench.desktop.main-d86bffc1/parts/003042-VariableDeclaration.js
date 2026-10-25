var L1k = class extends ag {
    async show() {
      const e = this.extensionManagementServerService.webExtensionManagementServer && !this.extensionManagementServerService.localExtensionManagementServer && !this.extensionManagementServerService.remoteExtensionManagementServer ? "@web" : "";
      return super.show(e);
    }
  },
  N1k = class extends ag {
    async show(e) {
      return e = e || "@installed", (!ag.isLocalExtensionsQuery(e) || ag.isSortInstalledExtensionsQuery(e)) && (e = e += " @installed"), super.show(e.trim());
    }
  },
  O1k = class extends ag {
    async show(e) {
      return e = e || "@enabled", ag.isEnabledExtensionsQuery(e) ? super.show(e) : ag.isSortInstalledExtensionsQuery(e) ? super.show("@enabled " + e) : this.showEmptyModel();
    }
  },
  F1k = class extends ag {
    async show(e) {
      return e = e || "@disabled", ag.isDisabledExtensionsQuery(e) ? super.show(e) : ag.isSortInstalledExtensionsQuery(e) ? super.show("@disabled " + e) : this.showEmptyModel();
    }
  },
  B1k = class extends ag {
    async show(e) {
      return e = e || "@outdated", ag.isSearchExtensionUpdatesQuery(e) && (e = e.replace("@updates", "@outdated")), super.show(e.trim());
    }
    updateSize() {
      super.updateSize(), this.setExpanded(this.count() > 0);
    }
  },
  U1k = class extends ag {
    async show(e) {
      return e = e || "@recentlyUpdated", ag.isSearchExtensionUpdatesQuery(e) && (e = e.replace("@updates", "@recentlyUpdated")), super.show(e.trim());
    }
  },
  yQn = class extends ag {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j) {
      super(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j), this.options = e, this.cursorAuthenticationService = H;
    }
    show() {
      return super.show(this.options.query);
    }
  };
yQn = re([C(2, pi), C(3, Yr), C(4, Jo), C(5, wt), C(6, Gr), C(7, Ua), C(8, mh), C(9, bGe), C(10, jh), C(11, _a), C(12, qt), C(13, ei), C(14, qM), C(15, N4), C(16, aP), C(17, ei), C(18, Ko), C(19, Tn), C(20, ah), C(21, zs), C(22, sg), C(23, _n), C(24, oE), C(25, qk), C(26, Vc), C(27, Xs), C(28, _Ie), C(29, xa), C(30, Gn)], yQn);
function jxr(e, t) {
  if (!e) return "@workspaceUnsupported:" + t;
  const n = e.match(new RegExp(`@workspaceUnsupported(:${t})?(\\s|$)`, "i"));
  if (n) return n[1] ? e : e.replace(/@workspaceUnsupported/gi, "@workspaceUnsupported:" + t);
}
var $1k = class extends ag {
    async show(e) {
      const t = jxr(e, "untrusted");
      return t ? super.show(t) : this.showEmptyModel();
    }
  },
  H1k = class extends ag {
    async show(e) {
      const t = jxr(e, "untrustedPartial");
      return t ? super.show(t) : this.showEmptyModel();
    }
  },
  W1k = class extends ag {
    async show(e) {
      const t = jxr(e, "virtual");
      return t ? super.show(t) : this.showEmptyModel();
    }
  },
  G1k = class extends ag {
    async show(e) {
      const t = jxr(e, "virtualPartial");
      return t ? super.show(t) : this.showEmptyModel();
    }
  },
  j1k = class extends ag {
    async show(e) {
      return ag.isSearchDeprecatedExtensionsQuery(e) ? super.show(e) : this.showEmptyModel();
    }
  },
  V1k = class extends ag {
    constructor() {
      super(...arguments), this.reportSearchFinishedDelayer = this._register(new qO(2e3)), this.searchWaitPromise = Promise.resolve();
    }
    isSearchView() {
      return !0;
    }
    async show(e) {
      if (this.cursorAuthenticationService.isAuthenticated()) {
        const t = super.show(e);
        return this.reportSearchFinishedDelayer.trigger(() => this.reportSearchFinished()), this.searchWaitPromise = t.then(null, null), t;
      } else return this.showEmptyModel(), new jH([]);
    }
    async reportSearchFinished() {
      await this.searchWaitPromise;
    }
  },
  q1k = class extends ag {
    constructor() {
      super(...arguments), this.recommendedExtensionsQuery = "@recommended:all", this.recommendationListeners = this._register(new We());
    }
    renderBody(e) {
      super.renderBody(e), this.recommendationListeners.clear(), this.recommendationListeners.add(this.extensionRecommendationsService.onDidChangeRecommendations(() => {
        this.show("");
      }));
    }
    async show(e) {
      if (e && e.trim() !== this.recommendedExtensionsQuery) return this.showEmptyModel();
      const t = await super.show(this.recommendedExtensionsQuery);
      return this.extensionsWorkbenchService.local.some(n => !n.isBuiltin) || this.setExpanded(t.length > 0), t;
    }
  },
  z1k = class extends ag {
    constructor() {
      super(...arguments), this.recommendedExtensionsQuery = "@recommended", this.recommendationListeners = this._register(new We());
    }
    renderBody(e) {
      super.renderBody(e), this.recommendationListeners.clear(), this.recommendationListeners.add(this.extensionRecommendationsService.onDidChangeRecommendations(() => {
        this.show("");
      }));
    }
    async show(e) {
      return e && e.trim() !== this.recommendedExtensionsQuery ? this.showEmptyModel() : super.show(this.recommendedExtensionsQuery);
    }
  },
  K1k = class extends ag {
    constructor() {
      super(...arguments), this.recommendedExtensionsQuery = "@recommended:workspace", this.recommendationListeners = this._register(new We());
    }
    renderBody(e) {
      super.renderBody(e), this.recommendationListeners.clear(), this.recommendationListeners.add(this.extensionRecommendationsService.onDidChangeRecommendations(() => this.show(this.recommendedExtensionsQuery))), this.recommendationListeners.add(this.contextService.onDidChangeWorkbenchState(() => this.show(this.recommendedExtensionsQuery)));
    }
    async show(e) {
      const n = await (e && e.trim() !== "@recommended" && e.trim() !== "@recommended:workspace" ? this.showEmptyModel() : super.show(this.recommendedExtensionsQuery));
      return this.setExpanded(n.length > 0), n;
    }
    async getInstallableWorkspaceRecommendations() {
      const e = (await this.extensionsWorkbenchService.queryLocal()).filter(n => n.enablementState !== 1),
        t = (await this.getWorkspaceRecommendations()).filter(n => e.every(i => ns(n) ? !Ao({
          id: n
        }, i.identifier) : !this.uriIdentityService.extUri.isEqual(n, i.local?.location)));
      return this.getInstallableRecommendations(t, {
        source: "install-all-workspace-recommendations"
      }, ur.None);
    }
    async installWorkspaceRecommendations() {
      const e = await this.getInstallableWorkspaceRecommendations();
      if (e.length) {
        const t = [],
          n = [];
        for (const i of e) i.gallery ? t.push({
          extension: i.gallery,
          options: {}
        }) : n.push(i);
        await Promise.all([this.extensionManagementService.installGalleryExtensions(t), ...n.map(i => this.extensionsWorkbenchService.install(i))]);
      } else this.notificationService.notify({
        severity: _i.Info,
        message: k(6717, null)
      });
    }
  };
function eFm(e) {
  if (!e) return "";
  const t = e.publisherDomain?.verified ? k(6718, null, e.publisherDisplayName) : k(6719, null, e.publisherDisplayName),
    n = e?.deprecationInfo ? k(6720, null) : "",
    i = e?.rating ? k(6721, null, e.rating.toFixed(2), e.ratingCount) : "";
  return `${e.displayName}, ${n ? `${n}, ` : ""}${e.version}, ${t}, ${e.description} ${i ? `, ${i}` : ""}`;
}
var Y1k = class {
    constructor(e, t) {
      this.preferredExtensions = e, this.pager = t, this.resolved = new Map(), this.preferredGalleryExtensions = new Set(), this.resolvedGalleryExtensionsFromQuery = [];
      for (let i = 0; i < this.preferredExtensions.length; i++) this.resolved.set(i, this.preferredExtensions[i]);
      for (const i of e) i.identifier.uuid && this.preferredGalleryExtensions.add(i.identifier.uuid);
      this.length = e.length - this.preferredGalleryExtensions.size + this.pager.total;
      const n = Math.ceil(this.pager.total / this.pager.pageSize);
      this.populateResolvedExtensions(0, this.pager.firstPage), this.pages = s$(n - 1).map(() => ({
        promise: null,
        cts: null,
        promiseIndexes: new Set()
      }));
    }
    isResolved(e) {
      return this.resolved.has(e);
    }
    get(e) {
      return this.resolved.get(e);
    }
    async resolve(e, t) {
      if (t.isCancellationRequested) throw new Ml();
      if (this.isResolved(e)) return this.get(e);
      const n = e - this.preferredExtensions.length + this.resolvedGalleryExtensionsFromQuery.length,
        i = Math.floor(n / this.pager.pageSize),
        r = this.pages[i];
      r.promise || (r.cts = new So(), r.promise = this.pager.getPage(i, r.cts.token).then(o => this.populateResolvedExtensions(i, o)).catch(o => {
        throw r.promise = null, o;
      }).finally(() => r.cts = null));
      const s = t.onCancellationRequested(() => {
        r.cts && (r.promiseIndexes.delete(e), r.promiseIndexes.size === 0 && r.cts.cancel());
      });
      r.promiseIndexes.add(e);
      try {
        await r.promise;
      } finally {
        s.dispose();
      }
      return this.get(e);
    }
    populateResolvedExtensions(e, t) {
      let n = 0;
      const i = e * this.pager.pageSize;
      for (let r = 0; r < t.length; r++) {
        const s = t[r];
        s.gallery?.identifier.uuid && this.preferredGalleryExtensions.has(s.gallery.identifier.uuid) ? (this.resolvedGalleryExtensionsFromQuery.push(s), n++) : this.resolved.set(this.preferredExtensions.length - this.resolvedGalleryExtensionsFromQuery.length + i + r, s);
      }
      if (e !== 0 && n) {
        const r = (e + 1) * this.pager.pageSize,
          s = [...this.resolved.keys()].sort();
        for (const o of s) if (o >= r) {
          const a = this.resolved.get(o);
          a && (this.resolved.delete(o), this.resolved.set(o - n, a));
        }
      }
    }
  },
  rRa = class extends Ee {
    constructor(e, t, n) {
      super(), this.instantiationService = n, this.element = Ze(e, ze(".extensions-grid-view")), this.renderer = this.instantiationService.createInstance(Gxr, {
        onFocus: It.None,
        onBlur: It.None,
        filters: {}
      }, {
        hoverOptions: {
          position() {
            return Al.BELOW;
          }
        }
      }), this.delegate = t, this.disposableStore = this._register(new We());
    }
    setExtensions(e) {
      this.disposableStore.clear(), e.forEach((t, n) => this.renderExtension(t, n));
    }
    renderExtension(e, t) {
      const n = Ze(this.element, ze(".extension-container"));
      n.style.height = `${this.delegate.getHeight()}px`, n.setAttribute("tabindex", "0");
      const i = this.renderer.renderTemplate(n);
      this.disposableStore.add(en(() => this.renderer.disposeTemplate(i)));
      const r = this.instantiationService.createInstance(Vxr);
      r.extension = e, i.name.setAttribute("tabindex", "0");
      const s = o => {
        o instanceof Cu && o.keyCode !== ve.Enter || (r.run(o.ctrlKey || o.metaKey), o.stopPropagation(), o.preventDefault());
      };
      this.disposableStore.add(Yt(i.name, On.CLICK, o => s(new sb(Ii(i.name), o)))), this.disposableStore.add(Yt(i.name, On.KEY_DOWN, o => s(new Cu(o)))), this.disposableStore.add(Yt(n, On.KEY_DOWN, o => s(new Cu(o)))), this.renderer.renderElement(e, t, i);
    }
  };
rRa = re([C(2, wt)], rRa);
var X1k = class {
    hasChildren({
      hasChildren: e
    }) {
      return e;
    }
    getChildren(e) {
      return e.getChildren();
    }
  },
  Z1k = class {
    getHeight(e) {
      return 62;
    }
    getTemplateId({
      extension: e
    }) {
      return e ? usn.TEMPLATE_ID : nFm.TEMPLATE_ID;
    }
  },
  usn = class {
    constructor(e) {
      this.instantiationService = e;
    }
    get templateId() {
      return usn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      e.classList.add("extension");
      const t = Ze(e, ze("img.icon")),
        n = Ze(e, ze(".details")),
        i = Ze(n, ze(".header")),
        r = Ze(i, ze("span.name")),
        s = this.instantiationService.createInstance(Vxr),
        o = [Yt(r, "click", u => {
          s.run(u.ctrlKey || u.metaKey), u.stopPropagation(), u.preventDefault();
        })],
        a = Ze(i, ze("span.identifier")),
        c = Ze(n, ze(".footer")),
        l = Ze(c, ze(".author"));
      return {
        icon: t,
        name: r,
        identifier: a,
        author: l,
        extensionDisposables: o,
        set extensionData(u) {
          s.extension = u.extension;
        }
      };
    }
    renderElement(e, t, n) {
      const i = e.element.extension;
      n.extensionDisposables.push(Yt(n.icon, "error", () => n.icon.src = i.iconUrlFallback, {
        once: !0
      })), n.icon.src = i.iconUrl, n.icon.complete ? n.icon.style.visibility = "inherit" : (n.icon.style.visibility = "hidden", n.icon.onload = () => n.icon.style.visibility = "inherit"), n.name.textContent = i.displayName, n.identifier.textContent = i.identifier.id, n.author.textContent = i.publisherDisplayName, n.extensionData = e.element;
    }
    disposeTemplate(e) {
      e.extensionDisposables = Oo(e.extensionDisposables);
    }
  };
usn.TEMPLATE_ID = "extension-template", usn = re([C(0, wt)], usn);
var tFm = class wng {
  get templateId() {
    return wng.TEMPLATE_ID;
  }
  renderTemplate(t) {
    const n = Ze(t, ze("div.unknown-extension"));
    return Ze(n, ze("span.error-marker")).textContent = k(6663, null), Ze(n, ze("span.message")).textContent = k(6664, null), {
      identifier: Ze(n, ze("span.message"))
    };
  }
  renderElement(t, n, i) {
    i.identifier.textContent = t.element.extension.identifier.id;
  }
  disposeTemplate(t) {}
};
tFm.TEMPLATE_ID = "unknown-extension-template";
var nFm = tFm,
  Vxr = class extends dr {
    constructor(e) {
      super("extensions.action.openExtension", ""), this.extensionsWorkdbenchService = e;
    }
    set extension(e) {
      this._extension = e;
    }
    run(e) {
      return this._extension ? this.extensionsWorkdbenchService.open(this._extension, {
        sideByside: e
      }) : Promise.resolve();
    }
  };
Vxr = re([C(0, mh)], Vxr);
var sRa = class extends qU {
  constructor(e, t, n, i, r, s, o, a) {
    const c = new Z1k(),
      l = new X1k(),
      u = [s.createInstance(usn), s.createInstance(nFm)],
      h = {
        getId({
          extension: p,
          parent: g
        }) {
          return g ? this.getId(g) + "/" + p.identifier.id : p.identifier.id;
        }
      };
    super("ExtensionsTree", t, c, u, l, {
      indent: 40,
      identityProvider: h,
      multipleSelectionSupport: !1,
      overrideStyles: n,
      accessibilityProvider: {
        getAriaLabel(p) {
          return eFm(p.extension);
        },
        getWidgetAriaLabel() {
          return k(6665, null);
        }
      }
    }, s, i, r, o), this.setInput(e), this.disposables.add(this.onDidChangeSelection(p => {
      CV(p.browserEvent) && a.open(p.elements[0].extension, {
        sideByside: !1
      });
    }));
  }
};
sRa = re([C(3, Tn), C(4, fu), C(5, wt), C(6, qt), C(7, mh)], sRa);
var Q1k = class Cng {
  constructor(t, n, i, r) {
    this.extension = t, this.parent = n, this.getChildrenExtensionIds = i, this.extensionsWorkbenchService = r, this.childrenExtensionIds = this.getChildrenExtensionIds(t);
  }
  get hasChildren() {
    return iy(this.childrenExtensionIds);
  }
  async getChildren() {
    return this.hasChildren ? (await iFm(this.childrenExtensionIds, this.extensionsWorkbenchService)).map(n => new Cng(n, this, this.getChildrenExtensionIds, this.extensionsWorkbenchService)) : null;
  }
};
async function iFm(e, t) {
  const n = t.local.reduce((s, o) => (s.set(o.identifier.id.toLowerCase(), o), s), new Map()),
    i = [],
    r = [];
  for (const s of e) {
    const o = s.toLowerCase(),
      a = n.get(o);
    a ? i.push(a) : r.push(o);
  }
  if (r.length) {
    const s = await t.getExtensions(r.map(o => ({
      id: o
    })), ur.None);
    i.push(...s);
  }
  return i;
}
yx((e, t) => {
  const n = e.getColor(sft);
  n && t.addRule(`.extensions-grid-view .extension-container:focus { background-color: ${n}; outline: none; }`);
  const i = e.getColor(rBt);
  i && t.addRule(`.extensions-grid-view .extension-container:focus { color: ${i}; }`);
  const r = e.getColor(pd),
    s = e.getColor(Fh);
  if (r && s) {
    const o = r.transparent(.9).makeOpaque(s);
    t.addRule(`.extensions-grid-view .extension-container:not(.disabled) .author { color: ${o}; }`);
    const a = r.transparent(.5).makeOpaque(s);
    t.addRule(`.extensions-grid-view .extension-container.disabled { color: ${a}; }`);
  }
}), I(), Jt(), t3t(), S$(), P5t(), hi(), Ls(), ZYe(), I();
var J1k = /[\0-\x1F!-,\.\/:-@\[-\^`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u066A-\u066D\u06D4\u06DD\u06DE\u06E9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07BF\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u089F\u08B5\u08C8-\u08D2\u08E2\u0964\u0965\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4\u09E5\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A65\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4\u0AE5\u0AF0-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64\u0B65\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BE5\u0BF0-\u0BFF\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B-\u0C5F\u0C64\u0C65\u0C70-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDD\u0CDF\u0CE4\u0CE5\u0CF0\u0CF3-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64\u0D65\u0D70-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DE5\u0DF0\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECE\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F1F\u0F2A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u104A-\u104F\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u170D\u1715-\u171F\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE\u17DF\u17EA-\u180A\u180E\u180F\u181A-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1AAF\u1AC1-\u1AFF\u1B4C-\u1B4F\u1B5A-\u1B6A\u1B74-\u1B7F\u1BF4-\u1BFF\u1C38-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C89-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1DFA\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u203E\u2041-\u2053\u2055-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u215F\u2189-\u24B5\u24EA-\u2BFF\u2C2F\u2C5F\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3008-\u3020\u3030\u3036\u3037\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\u9FFD-\u9FFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA673\uA67E\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7C0\uA7C1\uA7CB-\uA7F4\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8CF\uA8DA-\uA8DF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9DA-\uA9DF\uA9FF\uAA37-\uAA3F\uAA4E\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE32\uFE35-\uFE4C\uFE50-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF3E\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD3F\uDD75-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF4B-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD2F\uDD3A-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC65\uDC70-\uDC7E\uDCBB-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDCFF\uDD35\uDD40-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE3F-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEEF\uDEFA-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDFFF]|\uD805[\uDC4B-\uDC4F\uDC5A-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEB9-\uDEBF\uDECA-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF2F\uDF3A-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCEA-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEBF\uDEF9-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC4F\uDC5A-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF7-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD80B\uD80E-\uD810\uD812-\uD819\uD824-\uD82B\uD82D\uD82E\uD830-\uD833\uD837\uD839\uD83D\uD83F\uD87B-\uD87D\uD87F\uD885-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80D[\uDC2F-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF4F\uDF5A-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFF\uDD09-\uDFFF]|\uD82C[\uDD1F-\uDD4F\uDD53-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDCFF\uDD2D-\uDD2F\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDEBF\uDEFA-\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDD2F\uDD4A-\uDD4F\uDD6A-\uDD6F\uDD8A-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEDE-\uDEFF]|\uD86D[\uDF35-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]/g;
function eTk(e) {
  return e.trim().toLowerCase().replace(J1k, "").replace(/\s/g, "-");
}
var tTk = /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig;
function nTk(e) {
  return e.replace(tTk, (t, n) => (n = n.toLowerCase(), n === "colon" ? ":" : n.charAt(0) === "#" ? n.charAt(1) === "x" ? String.fromCharCode(parseInt(n.substring(2), 16)) : String.fromCharCode(+n.substring(1)) : ""));
}
function iTk({
  prefix: e = "",
  globalSlugs: t = !1
} = {}) {
  return {
    renderer: {
      heading({
        tokens: n,
        depth: i
      }) {
        const r = this.parser.parseInline(n),
          s = nTk(this.parser.parseInline(n, this.parser.textRenderer)).trim().replace(/<[!\/a-z].*?>/gi, ""),
          o = i,
          a = `${e}${eTk(s)}`;
        return `<h${o} id="${a}">${r}</h${o}>
`;
      }
    }
  };
}
var oRa = `
body {
	padding: 10px 20px;
	line-height: 22px;
	max-width: 882px;
	margin: 0 auto;
}

body *:last-child {
	margin-bottom: 0;
}

img {
	max-width: 100%;
	max-height: 100%;
}

a {
	text-decoration: var(--text-link-decoration);
}

a:hover {
	text-decoration: underline;
}

a:focus,
input:focus,
select:focus,
textarea:focus {
	outline: 1px solid -webkit-focus-ring-color;
	outline-offset: -1px;
}

hr {
	border: 0;
	height: 2px;
	border-bottom: 2px solid;
}

h1 {
	padding-bottom: 0.3em;
	line-height: 1.2;
	border-bottom-width: 1px;
	border-bottom-style: solid;
}

h1, h2, h3 {
	font-weight: normal;
}

table {
	border-collapse: collapse;
}

th {
	text-align: left;
	border-bottom: 1px solid;
}

th,
td {
	padding: 5px 10px;
}

table > tbody > tr + tr > td {
	border-top-width: 1px;
	border-top-style: solid;
}

blockquote {
	margin: 0 7px 0 5px;
	padding: 0 16px 0 10px;
	border-left-width: 5px;
	border-left-style: solid;
}

code {
	font-family: "SF Mono", Monaco, Menlo, Consolas, "Ubuntu Mono", "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace;
}

pre {
	padding: 16px;
	border-radius: 3px;
	overflow: auto;
}

pre code {
	font-family: var(--vscode-editor-font-family);
	font-weight: var(--vscode-editor-font-weight);
	font-size: var(--vscode-editor-font-size);
	line-height: 1.5;
	color: var(--vscode-editor-foreground);
	tab-size: 4;
}

.monaco-tokenized-source {
	white-space: pre;
}

/** Theming */

.pre {
	background-color: var(--vscode-textCodeBlock-background);
}

.vscode-high-contrast h1 {
	border-color: rgb(0, 0, 0);
}

.vscode-light th {
	border-color: rgba(0, 0, 0, 0.69);
}

.vscode-dark th {
	border-color: rgba(255, 255, 255, 0.69);
}

.vscode-light h1,
.vscode-light hr,
.vscode-light td {
	border-color: rgba(0, 0, 0, 0.18);
}

.vscode-dark h1,
.vscode-dark hr,
.vscode-dark td {
	border-color: rgba(255, 255, 255, 0.18);
}

@media (forced-colors: active) and (prefers-color-scheme: light){
	body {
		forced-color-adjust: none;
	}
}

@media (forced-colors: active) and (prefers-color-scheme: dark){
	body {
		forced-color-adjust: none;
	}
}
`,
  rTk = [ft.http, ft.https, ft.command];
function sTk(e, t) {
  const n = grs(rTk, !0);
  try {
    return aue.sanitize(e, {
      ALLOWED_TAGS: [...Srs, "checkbox", "checklist"],
      ALLOWED_ATTR: [...nds, "data-command", "name", "id", "role", "tabindex", "x-dispatch", "required", "checked", "placeholder", "when-checked", "checked-on"],
      ...(t ? {
        ALLOW_UNKNOWN_PROTOCOLS: !0
      } : {})
    });
  } finally {
    n.dispose();
  }
}
async function rFm(e, t, n, i) {
  const s = await new Zus(aRa.markedHighlight({
    async: !0,
    async highlight(o, a) {
      if (typeof a != "string") return uY(o);
      if (await t.whenInstalledExtensionsRegistered(), i?.token?.isCancellationRequested) return "";
      const c = n.getLanguageIdByLanguageName(a) ?? n.getLanguageIdByLanguageName(a.split(/\s+|:|,|(?!^)\{|\?]/, 1)[0]);
      return SCi(n, o, c);
    }
  }), iTk(), ...(i?.markedExtensions ?? [])).parse(e, {
    async: !0
  });
  return i?.shouldSanitize ?? !0 ? sTk(s, i?.allowUnknownProtocols ?? !1) : s;
}
var aRa;
(e => {
  function t(u) {
    if (typeof u == "function" && (u = {
      highlight: u
    }), !u || typeof u.highlight != "function") throw new Error("Must provide highlight function");
    return {
      async: !!u.async,
      walkTokens(h) {
        if (h.type !== "code") return;
        if (u.async) return Promise.resolve(u.highlight(h.text, h.lang)).then(n(h));
        const p = u.highlight(h.text, h.lang);
        if (p instanceof Promise) throw new Error("markedHighlight is not set to async but the highlight function is async. Set the async option to true on markedHighlight to await the async highlight function.");
        n(h)(p);
      },
      renderer: {
        code({
          text: h,
          lang: p,
          escaped: g
        }) {
          const f = p ? ` class="language-${l(p)}"` : "";
          return h = h.replace(/\n$/, ""), `<pre><code${f}>${g ? h : l(h, !0)}
</code></pre>`;
        }
      }
    };
  }
  e.markedHighlight = t;
  function n(u) {
    return h => {
      typeof h == "string" && h !== u.text && (u.escaped = !0, u.text = h);
    };
  }
  const i = /[&<>"']/,
    r = new RegExp(i.source, "g"),
    s = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
    o = new RegExp(s.source, "g"),
    a = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    },
    c = u => a[u];
  function l(u, h) {
    if (h) {
      if (i.test(u)) return u.replace(r, c);
    } else if (s.test(u)) return u.replace(o, c);
    return u;
  }
})(aRa || (aRa = {})), $i(), mc(), ul(), yu(), Wi(), SC(), Mp();
var sFm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  oFm = e => {
    throw TypeError(e);
  },
  D9 = (e, t) => (n, i) => t(n, i, e),
  oTk = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && oFm("Object expected");
      var i, r;
      n && (i = t[sFm("asyncDispose")]), i === void 0 && (i = t[sFm("dispose")], n && (r = i)), typeof i != "function" && oFm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  aTk = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function cRa(e) {
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}, ${e.toLocaleTimeString(nw, {
    hourCycle: "h23"
  })}`;
}