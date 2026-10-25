var lsn = class extends die {
  constructor(e, t, n) {
    super(), this.container = e, this.small = t, this.hoverService = n, this.disposables = this._register(new We()), this.render(), this._register(en(() => this.clear()));
  }
  clear() {
    this.container.innerText = "", this.disposables.clear();
  }
  render() {
    if (this.clear(), !this.extension || this.small && this.extension.state !== 3) return;
    const e = lsn.getInstallLabel(this.extension, this.small);
    if (!e) return;
    const t = this.small ? this.container : Ze(this.container, ze("span.install", {
      tabIndex: 0
    }));
    Ze(t, ze("span" + Ft.asCSSSelector(DEm)));
    const n = Ze(t, ze("span.count"));
    n.textContent = e, this.small || this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.container, k(6722, null)));
  }
  static getInstallLabel(e, t) {
    const n = e.installCount;
    if (!n) return;
    let i;
    return t ? n > 1e6 ? i = `${Math.floor(n / 1e5) / 10}M` : n > 1e3 ? i = `${Math.floor(n / 1e3)}K` : i = String(n) : i = n.toLocaleString(nw), i;
  }
};
lsn = re([C(2, _a)], lsn);
var Uxr = class extends die {
  constructor(e, t, n, i) {
    super(), this.container = e, this.small = t, this.hoverService = n, this.openerService = i, this.disposables = this._register(new We()), e.classList.add("extension-ratings"), this.small && e.classList.add("small"), this.render(), this._register(en(() => this.clear()));
  }
  clear() {
    this.container.innerText = "", this.disposables.clear();
  }
  render() {
    if (this.clear(), !this.extension || this.small && this.extension.state !== 3 || this.extension.rating === void 0 || this.small && !this.extension.ratingCount || !this.extension.url) return;
    const e = Math.round(this.extension.rating * 2) / 2;
    if (this.small) {
      Ze(this.container, ze("span" + Ft.asCSSSelector(XTr)));
      const t = Ze(this.container, ze("span.count"));
      t.textContent = String(e);
    } else {
      const t = Ze(this.container, ze("span.rating.clickable", {
        tabIndex: 0
      }));
      for (let n = 1; n <= 5; n++) e >= n ? Ze(t, ze("span" + Ft.asCSSSelector(XTr))) : e >= n - .5 ? Ze(t, ze("span" + Ft.asCSSSelector(Bek))) : Ze(t, ze("span" + Ft.asCSSSelector(Vka)));
      if (this.extension.ratingCount) {
        const n = Ze(t, ze("span", void 0, ` (${this.extension.ratingCount})`));
        n.style.paddingLeft = "1px";
      }
      this.containerHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), t, "")), this.containerHover.update(k(6723, null, e)), t.setAttribute("role", "link"), this.extension.ratingUrl && this.disposables.add(xxe(t, () => this.openerService.open(Ae.parse(this.extension.ratingUrl))));
    }
  }
};
Uxr = re([C(2, _a), C(3, zs)], Uxr);
var $xr = class extends die {
  constructor(e, t, n, i, r) {
    super(), this.container = e, this.small = t, this.extensionsWorkbenchService = n, this.hoverService = i, this.openerService = r, this.disposables = this._register(new We()), this.render(), this._register(en(() => this.clear()));
  }
  clear() {
    this.element?.remove(), this.disposables.clear();
  }
  render() {
    if (this.clear(), !this.extension || this.extension.resourceExtension || this.extension.local?.source === "resource") return;
    this.element = Ze(this.container, ze(".publisher"));
    const e = ze(".publisher-name.ellipsis");
    e.textContent = this.extension.publisherDisplayName;
    const t = ze(".verified-publisher");
    if (Ze(t, ze("span.extension-verified-publisher.clickable"), D5(_Qn)), this.small) this.extension.publisherDomain && Ze(this.element, t), Ze(this.element, e);else {
      if (this.element.classList.toggle("clickable", !!this.extension.url), this.element.setAttribute("role", "button"), this.element.tabIndex = 0, this.containerHover = this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.element, k(6724, null, this.extension.publisherDisplayName))), Ze(this.element, e), this.extension.publisherDomain) {
        Ze(this.element, t);
        const n = Ae.parse(this.extension.publisherDomain.link);
        t.tabIndex = 0, t.setAttribute("role", "button"), this.containerHover.update(k(6725, null, this.extension.publisherDomain.link)), t.setAttribute("role", "link"), Ze(t, ze("span.extension-verified-publisher-domain", void 0, n.authority.startsWith("www.") ? n.authority.substring(4) : n.authority)), this.disposables.add(xxe(t, () => this.openerService.open(n)));
      }
      this.extension.url && this.disposables.add(xxe(this.element, () => this.extensionsWorkbenchService.openSearch(`publisher:"${this.extension?.publisherDisplayName}"`)));
    }
  }
};
$xr = re([C(2, mh), C(3, _a), C(4, zs)], $xr);
var QAa = class extends die {
  constructor(e, t, n) {
    super(), this.container = e, this.hoverService = t, this.openerService = n, this.disposables = this._register(new We()), this.render();
  }
  render() {
    if (Cp(this.container), this.disposables.clear(), !this.extension?.publisherSponsorLink) return;
    const e = Ze(this.container, ze("span.sponsor.clickable", {
      tabIndex: 0
    }));
    this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), e, this.extension?.publisherSponsorLink.toString() ?? "")), e.setAttribute("role", "link");
    const t = D5(YTr),
      n = ze("span", void 0, k(6726, null));
    Ze(e, t, n), this.disposables.add(xxe(e, () => {
      this.openerService.open(this.extension.publisherSponsorLink);
    }));
  }
};
QAa = re([C(1, _a), C(2, zs)], QAa);
var JAa = class extends die {
  constructor(e, t) {
    super(), this.parent = e, this.extensionRecommendationsService = t, this.disposables = this._register(new We()), this.render(), this._register(en(() => this.clear())), this._register(this.extensionRecommendationsService.onDidChangeRecommendations(() => this.render()));
  }
  clear() {
    this.element?.remove(), this.element = void 0, this.disposables.clear();
  }
  render() {
    if (this.clear(), !this.extension || this.extension.state === 1 || this.extension.deprecationInfo) return;
    if (this.extensionRecommendationsService.getAllRecommendationsWithReason()[this.extension.identifier.id.toLowerCase()]) {
      this.element = Ze(this.parent, ze("div.extension-bookmark"));
      const t = Ze(this.element, ze(".recommendation"));
      Ze(t, ze("span" + Ft.asCSSSelector(Fek)));
    }
  }
};
JAa = re([C(1, bGe)], JAa);
var w1k = class extends die {
    constructor(e) {
      super(), this.parent = e, this.disposables = this._register(new We()), this.render(), this._register(en(() => this.clear()));
    }
    clear() {
      this.element?.remove(), this.element = void 0, this.disposables.clear();
    }
    render() {
      if (this.clear(), this.extension?.state === 1 ? this.extension.preRelease : this.extension?.hasPreReleaseVersion) {
        this.element = Ze(this.parent, ze("div.extension-bookmark"));
        const e = Ze(this.element, ze(".pre-release"));
        Ze(e, ze("span" + Ft.asCSSSelector(LEm)));
      }
    }
  },
  bQn = class extends die {
    constructor(e, t, n, i) {
      super(), this.tooltip = t, this.extensionManagementServerService = n, this.instantiationService = i, this.remoteBadge = this._register(new on()), this.element = Ze(e, ze(".extension-remote-badge-container")), this.render(), this._register(en(() => this.clear()));
    }
    clear() {
      this.remoteBadge.value?.element.remove(), this.remoteBadge.clear();
    }
    render() {
      this.clear(), !(!this.extension || !this.extension.local || !this.extension.server || !(this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) || this.extension.server !== this.extensionManagementServerService.remoteExtensionManagementServer) && (this.remoteBadge.value = this.instantiationService.createInstance(eRa, this.tooltip), Ze(this.element, this.remoteBadge.value.element));
    }
  };
bQn = re([C(2, qM), C(3, wt)], bQn);
var eRa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.tooltip = e, this.labelService = n, this.themeService = i, this.extensionManagementServerService = r, this.element = ze("div.extension-badge.extension-remote-badge"), this.elementHover = this._register(t.setupManagedHover(dh("mouse"), this.element, "")), this.render();
  }
  render() {
    Ze(this.element, ze("span" + Ft.asCSSSelector(Oek)));
    const e = () => {
      if (!this.element) return;
      const t = this.themeService.getColorTheme().getColor(brp),
        n = this.themeService.getColorTheme().getColor(yrp);
      this.element.style.backgroundColor = t ? t.toString() : "", this.element.style.color = n ? n.toString() : "";
    };
    if (e(), this._register(this.themeService.onDidColorThemeChange(() => e())), this.tooltip) {
      const t = () => {
        this.element && this.extensionManagementServerService.remoteExtensionManagementServer && this.elementHover.update(k(6727, null, this.extensionManagementServerService.remoteExtensionManagementServer.label));
      };
      this._register(this.labelService.onDidChangeFormatters(() => t())), t();
    }
  }
};
eRa = re([C(1, _a), C(2, pc), C(3, Gr), C(4, qM)], eRa);
var C1k = class extends die {
    constructor(e) {
      super(), this.parent = e, this.render(), this._register(en(() => this.clear()));
    }
    clear() {
      this.element?.remove(), this.countBadge?.dispose(), this.countBadge = void 0;
    }
    render() {
      this.clear(), !(!this.extension || !this.extension.categories?.some(e => e.toLowerCase() === "extension packs") || !this.extension.extensionPack.length) && (this.element = Ze(this.parent, ze(".extension-badge.extension-pack-badge")), this.countBadge = new $ue(this.element, {}, kve), this.countBadge.setCount(this.extension.extensionPack.length));
    }
  },
  Hxr = class extends die {
    constructor(e, t, n, i, r, s, o) {
      super(), this.container = e, this.small = t, this.hoverService = n, this.contextService = i, this.uriIdentityService = r, this.explorerService = s, this.viewsService = o, this.disposables = this._register(new We()), this.render(), this._register(en(() => this.clear()));
    }
    clear() {
      this.element?.remove(), this.disposables.clear();
    }
    render() {
      if (this.clear(), this.small || !this.extension) return;
      if (this.extension?.private) {
        this.element = Ze(this.container, ze(".extension-kind-indicator")), Ze(this.element, ze("span" + Ft.asCSSSelector(PEm))), this.small || Ze(this.element, ze("span.private-extension-label", void 0, k(6728, null)));
        return;
      }
      const e = this.extension.resourceExtension?.location ?? (this.extension.local?.source === "resource" ? this.extension.local?.location : void 0);
      if (!e) return;
      this.element = Ze(this.container, ze(".extension-kind-indicator"));
      const t = this.contextService.getWorkspaceFolder(e);
      t && this.extension.isWorkspaceScoped ? (this.element.textContent = k(6729, null), this.element.classList.add("clickable"), this.element.setAttribute("role", "button"), this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.element, this.uriIdentityService.extUri.relativePath(t.uri, e))), this.disposables.add(xxe(this.element, () => {
        this.viewsService.openView(kH, !0).then(() => this.explorerService.select(e, !0));
      }))) : (this.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), this.element, e.path)), this.element.textContent = k(6730, null));
    }
  };
Hxr = re([C(2, _a), C(3, ei), C(4, xa), C(5, tk), C(6, Oc)], Hxr);
var tRa = class extends die {
  constructor(e, t, n, i, r) {
    super(), this.extensionViewState = e, this.container = t, this.extensionFeaturesManagementService = i, this.extensionsWorkbenchService = r, this._register(n.onDidChangeExtensionsStatus(s => {
      this.extension && s.some(o => Ao({
        id: o.value
      }, this.extension.identifier)) && this.update();
    })), this._register(i.onDidChangeAccessData(s => {
      this.extension && Bu.equals(this.extension.identifier.id, s.extension) && this.update();
    }));
  }
  render() {
    if (this.container.innerText = "", !this.extension) return;
    if (this.extensionViewState.filters.featureId && this.extension.state === 1) {
      const t = this.extensionFeaturesManagementService.getAllAccessDataForExtension(new Bu(this.extension.identifier.id)).get(this.extensionViewState.filters.featureId),
        n = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeature(this.extensionViewState.filters.featureId);
      if (n?.icon && t) {
        const i = Ze(this.container, ze("span.activationTime"));
        i.textContent = k(6731, null, t.accessTimes.length);
        const r = Ze(this.container, ze("span" + Ft.asCSSSelector(n.icon)));
        r.style.paddingLeft = "4px";
        return;
      }
    }
    const e = this.extensionsWorkbenchService.getExtensionRuntimeStatus(this.extension);
    if (e?.activationTimes) {
      const t = e.activationTimes.codeLoadingTime + e.activationTimes.activateCallTime;
      Ze(this.container, ze("span" + Ft.asCSSSelector(Uek)));
      const n = Ze(this.container, ze("span.activationTime"));
      n.textContent = `${t}ms`;
    }
  }
};
tRa = re([C(2, Ua), C(3, _Ie), C(4, mh)], tRa);
var Wxr = class extends die {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this.options = e, this.extensionStatusAction = t, this.extensionsWorkbenchService = n, this.extensionFeaturesManagementService = i, this.hoverService = r, this.configurationService = s, this.extensionRecommendationsService = o, this.themeService = a, this.contextService = c, this.hover = this._register(new on());
  }
  render() {
    this.hover.value = void 0, this.extension && (this.hover.value = this.hoverService.setupManagedHover({
      delay: this.configurationService.getValue("workbench.hover.delay"),
      showHover: (e, t) => this.hoverService.showInstantHover({
        ...e,
        additionalClasses: ["extension-hover"],
        position: {
          hoverPosition: this.options.position(),
          forcePosition: !0
        },
        persistence: {
          hideOnKeyDown: !0
        }
      }, t),
      placement: "element"
    }, this.options.target, {
      markdown: () => Promise.resolve(this.getHoverMarkdown()),
      markdownNotSupportedFallback: void 0
    }, {
      appearance: {
        showHoverHint: !0
      }
    }));
  }
  getHoverMarkdown() {
    if (!this.extension) return;
    const e = new Lc("", {
      isTrusted: !0,
      supportThemeIcons: !0
    });
    e.appendMarkdown(`**${this.extension.displayName}**`), mWn(this.extension.version) && e.appendMarkdown(`&nbsp;<span style="background-color:#8080802B;">**&nbsp;_v${this.extension.version}${this.extension.isPreReleaseVersion ? " (pre-release)" : ""}_**&nbsp;</span>`), e.appendText(`
`);
    let t = !1;
    if (this.extension.private && (e.appendMarkdown(`$(${PEm.id}) ${k(6732, null)}`), t = !0), this.extension.state === 1) {
      const l = lsn.getInstallLabel(this.extension, !0);
      if (l && (t && e.appendText("  |  "), e.appendMarkdown(`$(${DEm.id}) ${l}`), t = !0), this.extension.rating) {
        t && e.appendText("  |  ");
        const u = Math.round(this.extension.rating * 2) / 2;
        e.appendMarkdown(`$(${XTr.id}) [${u}](${this.extension.url}&ssr=false#review-details)`), t = !0;
      }
      this.extension.publisherSponsorLink && (t && e.appendText("  |  "), e.appendMarkdown(`$(${YTr.id}) [${k(6733, null)}](${this.extension.publisherSponsorLink})`), t = !0);
    }
    t && e.appendText(`
`);
    const n = this.extension.resourceExtension?.location ?? (this.extension.local?.source === "resource" ? this.extension.local?.location : void 0);
    if (n && (this.extension.isWorkspaceScoped && this.contextService.isInsideWorkspace(n) ? e.appendMarkdown(k(6734, null)) : e.appendMarkdown(k(6735, null)), e.appendText(`
`)), this.extension.description && (e.appendMarkdown(`${this.extension.description}`), e.appendText(`
`)), this.extension.publisherDomain?.verified) {
      const l = this.themeService.getColorTheme().getColor(ZAa),
        u = k(6736, null, `[${Ae.parse(this.extension.publisherDomain.link).authority}](${this.extension.publisherDomain.link})`);
      e.appendMarkdown(`<span style="color:${l ? Ri.Format.CSS.formatHex(l) : "#ffffff"};">$(${_Qn.id})</span>&nbsp;${u}`), e.appendText(`
`);
    }
    this.extension.outdated && (e.appendMarkdown(k(6737, null)), e.appendMarkdown(`&nbsp;<span style="background-color:#8080802B;">**&nbsp;_v${this.extension.latestVersion}_**&nbsp;</span>`), e.appendText(`
`));
    const i = Wxr.getPreReleaseMessage(this.extension),
      r = this.extensionsWorkbenchService.getExtensionRuntimeStatus(this.extension),
      s = this.extensionFeaturesManagementService.getAllAccessDataForExtension(new Bu(this.extension.identifier.id)),
      o = this.extensionStatusAction.status,
      a = this.extension.runtimeState,
      c = this.getRecommendationMessage(this.extension);
    if (r || s.size || o.length || a || c || i) {
      if (e.appendMarkdown("---"), e.appendText(`
`), r) {
        if (r.activationTimes) {
          const l = r.activationTimes.codeLoadingTime + r.activationTimes.activateCallTime;
          e.appendMarkdown(`${k(6738, null)}${r.activationTimes.activationReason.startup ? ` (${k(6739, null)})` : ""}: \`${l}ms\``), e.appendText(`
`);
        }
        if (r.runtimeErrors.length || r.messages.length) {
          const l = r.runtimeErrors.length || r.messages.some(E => E.type === Ws.Error),
            u = r.messages.some(E => E.type === Ws.Warning),
            h = r.runtimeErrorsTotalCount,
            p = h > r.runtimeErrors.length,
            g = h === 1 ? k(6740, null) : k(p ? 6741 : 6742, null, h),
            f = r.messagesTotalCount,
            v = f > r.messages.length,
            b = f === 1 ? k(6743, null) : k(v ? 6744 : 6745, null, f),
            y = r.runtimeErrors.length ? `[${g}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "features"]))}`)})` : void 0,
            w = r.messages.length ? `[${b}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "features"]))}`)})` : void 0;
          e.appendMarkdown(`$(${l ? YSe.id : u ? zN.id : UQ.id}) This extension has reported `), y && w ? e.appendMarkdown(`${y} and ${w}`) : e.appendMarkdown(`${y || w}`), e.appendText(`
`);
        }
      }
      if (s.size) {
        const l = yn.as(TL.ExtensionFeaturesRegistry);
        for (const [u, h] of s) if (h?.accessTimes.length) {
          const p = l.getExtensionFeature(u);
          p && (e.appendMarkdown(k(6746, null, p.label)), e.appendMarkdown(`: [${k(6747, null, h.accessTimes.length, p.accessDataLabel ?? p.label)}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "features"]))}`)})`), e.appendText(`
`));
        }
      }
      for (const l of o) l.icon && e.appendMarkdown(`$(${l.icon.id})&nbsp;`), e.appendMarkdown(l.message.value), e.appendText(`
`);
      if (a && (e.appendMarkdown(`$(${UQ.id})&nbsp;`), e.appendMarkdown(`${a.reason}`), e.appendText(`
`)), i) {
        const l = this.themeService.getColorTheme().getColor(E1k);
        e.appendMarkdown(`<span style="color:${l ? Ri.Format.CSS.formatHex(l) : "#ffffff"};">$(${LEm.id})</span>&nbsp;${i}`), e.appendText(`
`);
      }
      c && (e.appendMarkdown(c), e.appendText(`
`));
    }
    return e;
  }
  getRecommendationMessage(e) {
    if (e.state === 1 || e.deprecationInfo) return;
    const t = this.extensionRecommendationsService.getAllRecommendationsWithReason()[e.identifier.id.toLowerCase()];
    if (!t?.reasonText) return;
    const n = this.themeService.getColorTheme().getColor(Wek);
    return `<span style="color:${n ? Ri.Format.CSS.formatHex(n) : "#ffffff"};">$(${Vka.id})</span>&nbsp;${t.reasonText}`;
  }
  static getPreReleaseMessage(e) {
    if (!e.hasPreReleaseVersion || e.isBuiltin || e.isPreReleaseVersion || e.preRelease) return;
    const t = `[${k(6748, null)}](${Ae.parse(`command:workbench.extensions.action.showPreReleaseVersion?${encodeURIComponent(JSON.stringify([e.identifier.id]))}`)})`;
    return k(6749, null, t);
  }
};
Wxr = re([C(2, mh), C(3, _Ie), C(4, _a), C(5, qt), C(6, bGe), C(7, Gr), C(8, ei)], Wxr);
var nRa = class extends die {
  constructor(e, t, n) {
    super(), this.container = e, this.extensionStatusAction = t, this.openerService = n, this.renderDisposables = this._register(new on()), this._onDidRender = this._register(new be()), this.onDidRender = this._onDidRender.event, this.render(), this._register(t.onDidChangeStatus(() => this.render()));
  }
  render() {
    Cp(this.container), this.renderDisposables.value = void 0;
    const e = new We();
    this.renderDisposables.value = e;
    const t = this.extensionStatusAction.status;
    if (t.length) {
      const n = new Lc("", {
        isTrusted: !0,
        supportThemeIcons: !0
      });
      for (let r = 0; r < t.length; r++) {
        const s = t[r];
        s.icon && n.appendMarkdown(`$(${s.icon.id})&nbsp;`), n.appendMarkdown(s.message.value), r < t.length - 1 && n.appendText(`
`);
      }
      const i = e.add(a0e(n, {
        actionHandler: {
          callback: r => {
            this.openerService.open(r, {
              allowCommands: !0
            }).catch(Vr);
          },
          disposables: e
        }
      }));
      Ze(this.container, i.element);
    }
    this._onDidRender.fire();
  }
};
nRa = re([C(2, zs)], nRa);
var iRa = class extends die {
  constructor(e, t, n) {
    super(), this.container = e, this.extensionRecommendationsService = t, this.extensionIgnoredRecommendationsService = n, this._onDidRender = this._register(new be()), this.onDidRender = this._onDidRender.event, this.render(), this._register(this.extensionRecommendationsService.onDidChangeRecommendations(() => this.render()));
  }
  render() {
    Cp(this.container);
    const e = this.getRecommendationStatus();
    e && (e.icon && Ze(this.container, ze(`div${Ft.asCSSSelector(e.icon)}`)), Ze(this.container, ze("div.recommendation-text", void 0, e.message))), this._onDidRender.fire();
  }
  getRecommendationStatus() {
    if (!this.extension || this.extension.deprecationInfo || this.extension.state === 1) return;
    const e = this.extensionRecommendationsService.getAllRecommendationsWithReason();
    if (e[this.extension.identifier.id.toLowerCase()]) {
      const t = e[this.extension.identifier.id.toLowerCase()].reasonText;
      if (t) return {
        icon: Vka,
        message: t
      };
    } else if (this.extensionIgnoredRecommendationsService.globalIgnoredRecommendations.indexOf(this.extension.identifier.id.toLowerCase()) !== -1) return {
      icon: void 0,
      message: k(6750, null)
    };
  }
};
iRa = re([C(1, bGe), C(2, zOe)], iRa);
var T1k = Nt("extensionIcon.starForeground", {
    light: "#DF6100",
    dark: "#FF8E00",
    hcDark: "#FF8E00",
    hcLight: ise
  }, k(6751, null), !1),
  E1k = Nt("extensionIcon.preReleaseForeground", {
    dark: "#1d9271",
    light: "#1d9271",
    hcDark: "#1d9271",
    hcLight: ise
  }, k(6752, null), !1),
  DDC = Nt("extensionIcon.sponsorForeground", {
    light: "#B51E78",
    dark: "#D758B3",
    hcDark: null,
    hcLight: "#B51E78"
  }, k(6753, null), !1),
  I1k = Nt("extensionIcon.privateForeground", {
    dark: "#ffffff60",
    light: "#00000060",
    hcDark: "#ffffff60",
    hcLight: "#00000060"
  }, k(6754, null));
yx((e, t) => {
  const n = e.getColor(T1k);
  n && (t.addRule(`.extension-ratings .codicon-extensions-star-full, .extension-ratings .codicon-extensions-star-half { color: ${n}; }`), t.addRule(`.monaco-hover.extension-hover .markdown-hover .hover-contents ${Ft.asCSSSelector(XTr)} { color: ${n}; }`));
  const i = e.getColor(ZAa);
  i && t.addRule(`${Ft.asCSSSelector(_Qn)} { color: ${i}; }`), t.addRule(`.monaco-hover.extension-hover .markdown-hover .hover-contents ${Ft.asCSSSelector(YTr)} { color: var(--vscode-extensionIcon-sponsorForeground); }`), t.addRule(`.extension-editor > .header > .details > .subtitle .sponsor ${Ft.asCSSSelector(YTr)} { color: var(--vscode-extensionIcon-sponsorForeground); }`);
  const r = e.getColor(I1k);
  r && t.addRule(`.extension-private-badge { color: ${r}; }`);
}), mc(), ES(), tr(), us(), Ar(), My(), ka();
var x1k = 72,
  YOm = class {
    getHeight() {
      return x1k;
    }
    getTemplateId() {
      return "extension";
    }
  },
  Gxr = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.extensionViewState = e, this.options = t, this.instantiationService = n, this.notificationService = i, this.extensionService = r, this.extensionsWorkbenchService = s, this.extensionEnablementService = o, this.contextMenuService = a;
    }
    get templateId() {
      return "extension";
    }
    renderTemplate(e) {
      const t = this.instantiationService.createInstance(JAa, Ze(e, ze(".extension-bookmark-container"))),
        n = this.instantiationService.createInstance(w1k, Ze(e, ze(".extension-bookmark-container"))),
        i = Ze(e, ze(".extension-list-item")),
        r = Ze(i, ze(".icon-container")),
        s = Ze(r, ze("img.icon", {
          alt: ""
        })),
        o = this.instantiationService.createInstance(bQn, r, !1),
        a = this.instantiationService.createInstance(C1k, r),
        c = Ze(i, ze(".details")),
        l = Ze(c, ze(".header-container")),
        u = Ze(l, ze(".header")),
        h = Ze(u, ze("span.name")),
        p = Ze(u, ze("span.install-count")),
        g = Ze(u, ze("span.ratings")),
        f = Ze(u, ze("span")),
        v = Ze(u, ze("span.activation-status")),
        b = this.instantiationService.createInstance(bQn, u, !1),
        y = Ze(c, ze(".description.ellipsis")),
        w = Ze(c, ze(".footer")),
        E = this.instantiationService.createInstance($xr, Ze(w, ze(".publisher-container")), !0),
        x = new pm(w, {
          actionViewItemProvider: (B, G) => {
            if (B instanceof Jnn) return new NEm(B, {
              ...G,
              icon: !0,
              label: !0,
              menuActionsOrProvider: {
                getActions: () => B.menuActions
              },
              menuActionClassNames: B.menuActionClassNames
            }, this.contextMenuService);
            if (B instanceof ein) return B.createActionViewItem(G);
          },
          focusOnlyEnabledItems: !0
        });
      x.setFocusable(!1);
      const A = x.onDidRun(({
          error: B
        }) => B && this.notificationService.error(B)),
        M = this.instantiationService.createInstance(hxe),
        D = [this.instantiationService.createInstance(gFe), this.instantiationService.createInstance(hFe, !0), this.instantiationService.createInstance(pFe), this.instantiationService.createInstance(XSe, !1), this.instantiationService.createInstance(ZTr), this.instantiationService.createInstance(OEm), this.instantiationService.createInstance(vce), this.instantiationService.createInstance(oK), this.instantiationService.createInstance(OYn, !1), this.instantiationService.createInstance(QTr), this.instantiationService.createInstance(JTr), M, this.instantiationService.createInstance(ZSe)],
        L = this.instantiationService.createInstance(Wxr, {
          target: e,
          position: this.options.hoverOptions.position
        }, M),
        O = [t, n, o, a, b, E, L, this.instantiationService.createInstance(tRa, this.extensionViewState, v), this.instantiationService.createInstance(lsn, p, !0), this.instantiationService.createInstance(Uxr, g, !0), this.instantiationService.createInstance(Hxr, f, !0)],
        F = this.instantiationService.createInstance(Hvr, [...D, ...O]);
      x.push(D, {
        icon: !0,
        label: !0
      });
      const H = T_(...D, ...O, x, A, F);
      return {
        root: e,
        element: i,
        icon: s,
        name: h,
        installCount: p,
        ratings: g,
        description: y,
        disposables: [H],
        actionbar: x,
        extensionDisposables: [],
        set extension(B) {
          F.extension = B;
        }
      };
    }
    renderPlaceholder(e, t) {
      t.element.classList.add("loading"), t.root.removeAttribute("aria-label"), t.root.removeAttribute("data-extension-id"), t.extensionDisposables = Oo(t.extensionDisposables), t.icon.src = "", t.name.textContent = "", t.description.textContent = "", t.installCount.style.display = "none", t.ratings.style.display = "none", t.extension = null;
    }
    renderElement(e, t, n) {
      n.element.classList.remove("loading"), n.root.setAttribute("data-extension-id", e.identifier.id), e.state !== 3 && !e.server && (e = this.extensionsWorkbenchService.local.filter(r => r.server === e.server && Ao(r.identifier, e.identifier))[0] || e), n.extensionDisposables = Oo(n.extensionDisposables);
      const i = () => {
        const r = e.state === 1 && e.local && !this.extensionEnablementService.isEnabled(e.local),
          s = !!e.deprecationInfo;
        n.element.classList.toggle("deprecated", s), n.root.classList.toggle("disabled", r);
      };
      i(), this.extensionService.onDidChangeExtensions(() => i(), this, n.extensionDisposables), n.extensionDisposables.push(Yt(n.icon, "error", () => n.icon.src = e.iconUrlFallback, {
        once: !0
      })), n.icon.src = e.iconUrl, n.icon.complete ? n.icon.style.visibility = "inherit" : (n.icon.style.visibility = "hidden", n.icon.onload = () => n.icon.style.visibility = "inherit"), n.name.textContent = e.displayName, n.description.textContent = e.description, n.installCount.style.display = "", n.ratings.style.display = "", n.extension = e, e.gallery && e.gallery.properties && e.gallery.properties.localizedLanguages && e.gallery.properties.localizedLanguages.length && (n.description.textContent = e.gallery.properties.localizedLanguages.map(r => r[0].toLocaleUpperCase() + r.slice(1)).join(", ")), this.extensionViewState.onFocus(r => {
        Ao(e.identifier, r.identifier) && n.actionbar.setFocusable(!0);
      }, this, n.extensionDisposables), this.extensionViewState.onBlur(r => {
        Ao(e.identifier, r.identifier) && n.actionbar.setFocusable(!1);
      }, this, n.extensionDisposables);
    }
    disposeElement(e, t, n) {
      n.extensionDisposables = Oo(n.extensionDisposables);
    }
    disposeTemplate(e) {
      e.extensionDisposables = Oo(e.extensionDisposables), e.disposables = Oo(e.disposables);
    }
  };
Gxr = re([C(2, wt), C(3, pi), C(4, Ua), C(5, mh), C(6, qk), C(7, Jo)], Gxr), yx((e, t) => {
  const n = e.getColor(ZAa);
  if (n) {
    const i = n.transparent(.5).makeOpaque(PXt(e));
    t.addRule(`.extensions-list .monaco-list .monaco-list-row.disabled:not(.selected) .author .verified-publisher ${Ft.asCSSSelector(_Qn)} { color: ${i}; }`);
  }
}), I(), Jt(), ut(), we(), zo(), Ct(), nt(), Em(), Sn(), dn(), us(), Lr(), br(), oc(), jg(), ow(), Hr(), Rb(), I(), ut(), we(), Ct(), ii(), GS(), I(), br(), Lr(), ii();
function XOm(e) {
  return {
    isResolved: !!e,
    promise: null,
    cts: null,
    promiseIndexes: new Set(),
    elements: e || []
  };
}
function ZOm(e) {
  return {
    firstPage: e,
    total: e.length,
    pageSize: e.length,
    getPage: (t, n) => Promise.resolve(e)
  };
}
var jH = class {
    constructor(e) {
      this.pages = [], this.pager = Array.isArray(e) ? ZOm(e) : e;
      const t = Math.ceil(this.pager.total / this.pager.pageSize);
      this.pages = [XOm(this.pager.firstPage.slice()), ...s$(t - 1).map(() => XOm())];
    }
    get length() {
      return this.pager.total;
    }
    isResolved(e) {
      const t = Math.floor(e / this.pager.pageSize);
      return !!this.pages[t].isResolved;
    }
    get(e) {
      const t = Math.floor(e / this.pager.pageSize),
        n = e % this.pager.pageSize;
      return this.pages[t].elements[n];
    }
    resolve(e, t) {
      if (t.isCancellationRequested) return Promise.reject(new Ml());
      const n = Math.floor(e / this.pager.pageSize),
        i = e % this.pager.pageSize,
        r = this.pages[n];
      if (r.isResolved) return Promise.resolve(r.elements[i]);
      r.promise || (r.cts = new So(), r.promise = this.pager.getPage(n, r.cts.token).then(o => {
        r.elements = o, r.isResolved = !0, r.promise = null, r.cts = null;
      }, o => (r.isResolved = !1, r.promise = null, r.cts = null, Promise.reject(o))));
      const s = t.onCancellationRequested(() => {
        r.cts && (r.promiseIndexes.delete(e), r.promiseIndexes.size === 0 && r.cts.cancel());
      });
      return r.promiseIndexes.add(e), r.promise.then(() => r.elements[i]).finally(() => s.dispose());
    }
  },
  QOm = class {
    constructor(e, t = 500) {
      this.model = e, this.timeout = t;
    }
    get length() {
      return this.model.length;
    }
    isResolved(e) {
      return this.model.isResolved(e);
    }
    get(e) {
      return this.model.get(e);
    }
    resolve(e, t) {
      return new Promise((n, i) => {
        if (t.isCancellationRequested) return i(new Ml());
        const r = setTimeout(() => {
            if (t.isCancellationRequested) return i(new Ml());
            s.dispose(), this.model.resolve(e, t).then(n, i);
          }, this.timeout),
          s = t.onCancellationRequested(() => {
            clearTimeout(r), s.dispose(), i(new Ml());
          });
      });
    }
  };
Bg(), ES(), Xw(), ao(), ka(), Jt(), nt(), I(), V_();
var Xct = class kng {
  constructor(t, n) {
    this.value = t, this.sortBy = n, this.value = t.trim();
  }
  static suggestions(t, n) {
    const i = ["installed", "updates", "enabled", "disabled", "builtin"];
    n?.capabilities.extensionQuery?.filtering?.some(u => u.name === "Featured") && i.push("featured"), i.push("popular", "recommended", "recentlyPublished", "workspaceUnsupported", "deprecated", "sort");
    const r = n?.capabilities.extensionQuery?.filtering?.some(u => u.name === "Category");
    r && i.push("category"), i.push("tag", "ext", "id", "outdated", "recentlyUpdated");
    const s = [];
    n?.capabilities.extensionQuery?.sorting?.some(u => u.name === "InstallCount") && s.push("installs"), n?.capabilities.extensionQuery?.sorting?.some(u => u.name === "WeightedRating") && s.push("rating"), s.push("name", "publishedDate", "updateDate");
    const o = {
        sort: s,
        category: r ? WWt.map(u => `"${u.toLowerCase()}"`) : [],
        tag: [""],
        ext: [""],
        id: [""]
      },
      a = u => t.indexOf(u) > -1,
      c = o.sort.some(u => a(`@sort:${u}`)),
      l = o.category.some(u => a(`@category:${u}`));
    return i.flatMap(u => c && u === "sort" || l && u === "category" ? [] : u in o ? o[u].map(h => `@${u}:${h}${h === "" ? "" : " "}`) : a(`@${u}`) ? [] : [`@${u} `]);
  }
  static parse(t) {
    let n = "";
    return t = t.replace(/@sort:(\w+)(-\w*)?/g, (i, r, s) => (n = r, "")), new kng(t, n);
  }
  toString() {
    let t = this.value;
    return this.sortBy && (t = `${t}${t ? " " : ""}@sort:${this.sortBy}`), t;
  }
  isValid() {
    return !/@outdated/.test(this.value);
  }
  equals(t) {
    return this.value === t.value && this.sortBy === t.sortBy;
  }
};
mc(), us(), ap(), QMe(), Em(), Sn(), tr(), di(), br(), gS(), Lr(), zo(), V_(), gn(), Xa(), dn(), bd(), lo(), QS(), Vn(), Hhe(), OC(), ep(), Rb(), Xn(), rf(), pr(), Ir(), ul(), yu(), wo(), I(), Ve(), Ve(), Ve(), ti(), _0();
var A1k = Et("<div>");
function R1k(e, t) {
  return IS(() => _e(M1k, {}), e, t);
}
function M1k() {
  const e = xr(),
    [t, n] = $t(e.cursorAuthenticationService.isAuthenticated());
  return sn(() => {
    const i = r => n(r);
    e.cursorAuthenticationService.addLoginChangedListener(i), Rn(() => e.cursorAuthenticationService.removeLoginChangedListener(i));
  }), _e(Dt, {
    get when() {
      return !t();
    },
    get children() {
      var i = A1k();
      return i.style.setProperty("margin", "12px 0px"), i.style.setProperty("display", "flex"), Fe(i, _e(S0, {
        size: "small",
        style: {
          width: "fit-content",
          margin: "auto"
        },
        title: "Login to Cursor",
        type: "primary",
        onClick: () => e.cursorAuthenticationService.login()
      })), i;
    }
  });
}
var JOm = "none",
  D1k = class extends Ee {
    constructor() {
      super(...arguments), this._onFocus = this._register(new be()), this.onFocus = this._onFocus.event, this._onBlur = this._register(new be()), this.onBlur = this._onBlur.event, this.currentlyFocusedItems = [], this.filters = {};
    }
    onFocusChange(e) {
      this.currentlyFocusedItems.forEach(t => this._onBlur.fire(t)), this.currentlyFocusedItems = e, this.currentlyFocusedItems.forEach(t => this._onFocus.fire(t));
    }
  };