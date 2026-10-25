var xVi = class HLt {
  constructor(e = GYE) {
    this.state = e;
  }
  get pageNumber() {
    return this.state.pageNumber;
  }
  get pageSize() {
    return this.state.pageSize;
  }
  get sortBy() {
    return this.state.sortBy;
  }
  get sortOrder() {
    return this.state.sortOrder;
  }
  get flags() {
    return this.state.flags;
  }
  get criteria() {
    return this.state.criteria;
  }
  get assetTypes() {
    return this.state.assetTypes;
  }
  get source() {
    return this.state.source;
  }
  get searchText() {
    const e = this.state.criteria.filter(n => n.filterType === "SearchText")[0];
    return e && e.value ? e.value : "";
  }
  withPage(e, n = this.state.pageSize) {
    return new HLt({
      ...this.state,
      pageNumber: e,
      pageSize: n
    });
  }
  withFilter(e, ...n) {
    const i = [...this.state.criteria, ...(n.length ? n.map(r => ({
      filterType: e,
      value: r
    })) : [{
      filterType: e
    }])];
    return new HLt({
      ...this.state,
      criteria: i
    });
  }
  withSortBy(e) {
    return new HLt({
      ...this.state,
      sortBy: e
    });
  }
  withSortOrder(e) {
    return new HLt({
      ...this.state,
      sortOrder: e
    });
  }
  withFlags(...e) {
    return new HLt({
      ...this.state,
      flags: Tk(e)
    });
  }
  withAssetTypes(...e) {
    return new HLt({
      ...this.state,
      assetTypes: e
    });
  }
  withSource(e) {
    return new HLt({
      ...this.state,
      source: e
    });
  }
};
function hHc(t, e) {
  const n = (t || []).filter(i => i.statisticName === e)[0];
  return n ? n.value : 0;
}
function zYE(t) {
  const e = "Microsoft.VisualStudio.Code.Translation.";
  return t.files.filter(i => i.assetType.indexOf(e) === 0).reduce((i, r) => {
    const s = qpt(t, r.assetType);
    return s && i.push([r.assetType.substring(e.length), s]), i;
  }, []);
}
function VYE(t) {
  if (t.properties) {
    const e = t.properties.filter(r => r.key === Are.Repository),
      n = new RegExp("((git|ssh|http(s)?)|(git@[\\w.]+))(:(//)?)([\\w.@:/\\-~]+)(.git)(/)?"),
      i = e.filter(r => n.test(r.value))[0];
    return i ? {
      uri: i.value,
      fallbackUri: i.value
    } : null;
  }
  return qpt(t, Are.Repository);
}
function KYE(t) {
  return {
    uri: `${t.fallbackAssetUri}/${Are.VSIX}?redirect=true${t.targetPlatform ? `&targetPlatform=${t.targetPlatform}` : ""}`,
    fallbackUri: `${t.fallbackAssetUri}/${Are.VSIX}${t.targetPlatform ? `?targetPlatform=${t.targetPlatform}` : ""}`
  };
}
function qpt(t, e) {
  return t.files.filter(i => i.assetType === e)[0] ? {
    uri: `${t.assetUri}/${e}${t.targetPlatform ? `?targetPlatform=${t.targetPlatform}` : ""}`,
    fallbackUri: `${t.fallbackAssetUri}/${e}${t.targetPlatform ? `?targetPlatform=${t.targetPlatform}` : ""}`
  } : null;
}
function eTb(t, e) {
  const n = t.properties ? t.properties.filter(r => r.key === e) : [],
    i = n.length > 0 && n[0].value;
  return i ? i.split(",").map(r => iAi(r)) : [];
}
function YYE(t) {
  return eTb(t, gQe.Dependency);
}
function pHc(t) {
  const e = t.properties ? t.properties.filter(n => n.key === gQe.Engine) : [];
  return e.length > 0 && e[0].value || "";
}
function AVi(t) {
  const e = t.properties ? t.properties.filter(n => n.key === gQe.PreRelease) : [];
  return e.length > 0 && e[0].value === "true";
}
function XYE(t) {
  const e = t.properties ? t.properties.filter(n => n.key === gQe.Private) : [];
  return e.length > 0 && e[0].value === "true";
}
function QYE(t) {
  const e = t.properties ? t.properties.filter(n => n.key === gQe.ExecutesCode) : [];
  return e.length > 0 ? e[0].value === "true" : void 0;
}
function mHc(t) {
  const e = t.properties ? t.properties.filter(i => i.key === gQe.EnabledApiProposals) : [],
    n = e.length > 0 && e[0].value || "";
  return n ? n.split(",") : [];
}
function ZYE(t) {
  const e = t.properties ? t.properties.filter(i => i.key === gQe.LocalizedLanguages) : [],
    n = e.length > 0 && e[0].value || "";
  return n ? n.split(",") : [];
}
function JYE(t) {
  return t.properties?.find(e => e.key === gQe.SponsorLink)?.value;
}
function eXE(t) {
  return t.properties?.find(e => e.key === gQe.SupportLink)?.value;
}
function tXE(t) {
  return t.indexOf("preview") !== -1;
}
function PYs(t) {
  return t.targetPlatform ? kNk(t.targetPlatform) : "undefined";
}
function RVi(t) {
  const e = Tk(t.versions.map(PYs)),
    n = !!t.tags?.includes(_il),
    i = e.indexOf("web");
  return n ? i === -1 && e.push("web") : i !== -1 && e.splice(i, 1), e;
}
function tTb(t, e) {
  let n = 0;
  for (let i = 0; i < t.length; i++) {
    const r = t[i];
    if (r.version !== t[i - 1]?.version) n = i;else if (PYs(r) === e) {
      for (let s = i; s > n; s--) t[s] = t[s - 1];
      t[n] = r;
    }
  }
  return t;
}
function nTb(t, e, n) {
  t.telemetryData = {
    index: e,
    querySource: n,
    queryActivityId: t.queryContext?.[IVi]
  };
}
function MYs(t, e, n, i, r) {
  const s = t.versions[0],
    o = {
      manifest: qpt(e, Are.Manifest),
      readme: qpt(e, Are.Details),
      changelog: qpt(e, Are.Changelog),
      license: qpt(e, Are.License),
      repository: VYE(e),
      download: KYE(e),
      icon: qpt(e, Are.Icon),
      signature: qpt(e, Are.Signature),
      coreTranslations: zYE(e)
    },
    a = GVe(i, "ExtensionDetailsViewUriTemplate"),
    l = GVe(i, "PublisherViewUriTemplate"),
    c = GVe(i, "ExtensionRatingViewUriTemplate");
  return {
    type: "gallery",
    identifier: {
      id: CG(t.publisher.publisherName, t.extensionName),
      uuid: t.extensionId
    },
    name: t.extensionName,
    version: e.version,
    displayName: t.displayName,
    publisherId: t.publisher.publisherId,
    publisher: t.publisher.publisherName,
    publisherDisplayName: t.publisher.displayName,
    publisherDomain: t.publisher.domain ? {
      link: t.publisher.domain,
      verified: !!t.publisher.isDomainVerified
    } : void 0,
    publisherSponsorLink: JYE(s),
    description: t.shortDescription ?? "",
    installCount: hHc(t.statistics, "install"),
    rating: hHc(t.statistics, "averagerating"),
    ratingCount: hHc(t.statistics, "ratingcount"),
    categories: t.categories || [],
    tags: t.tags || [],
    releaseDate: Date.parse(t.releaseDate),
    lastUpdated: Date.parse(t.lastUpdated),
    allTargetPlatforms: n,
    assets: o,
    properties: {
      dependencies: YYE(e),
      extensionPack: eTb(e, gQe.ExtensionPack),
      engine: pHc(e),
      enabledApiProposals: mHc(e),
      localizedLanguages: ZYE(e),
      targetPlatform: PYs(e),
      isPreReleaseVersion: AVi(e),
      executesCode: QYE(e)
    },
    hasPreReleaseVersion: AVi(s),
    hasReleaseVersion: !0,
    private: XYE(s),
    preview: tXE(t.flags),
    isSigned: !!o.signature,
    queryContext: r,
    supportLink: eXE(s),
    detailsLink: a ? X4t(a, {
      publisher: t.publisher.publisherName,
      name: t.extensionName
    }) : void 0,
    publisherLink: l ? X4t(l, {
      publisher: t.publisher.publisherName
    }) : void 0,
    ratingLink: c ? X4t(c, {
      publisher: t.publisher.publisherName,
      name: t.extensionName
    }) : void 0
  };
}