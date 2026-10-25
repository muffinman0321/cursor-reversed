function Tv(e) {
  const t = e.properties ? e.properties.filter(i => i.key === Wt.Private) : [];
  return t.length > 0 && t[0].value === "true";
}
function Cv(e) {
  const t = e.properties ? e.properties.filter(i => i.key === Wt.ExecutesCode) : [];
  return t.length > 0 ? t[0].value === "true" : void 0;
}
function Ia(e) {
  const t = e.properties ? e.properties.filter(r => r.key === Wt.EnabledApiProposals) : [],
    i = t.length > 0 && t[0].value || "";
  return i ? i.split(",") : [];
}
function Ov(e) {
  const t = e.properties ? e.properties.filter(r => r.key === Wt.LocalizedLanguages) : [],
    i = t.length > 0 && t[0].value || "";
  return i ? i.split(",") : [];
}
function Uv(e) {
  return e.properties?.find(t => t.key === Wt.SponsorLink)?.value;
}
function Nv(e) {
  return e.properties?.find(t => t.key === Wt.SupportLink)?.value;
}
function Fv(e) {
  return e.indexOf("preview") !== -1;
}
function Sn(e) {
  return e.targetPlatform ? lm(e.targetPlatform) : "undefined";
}
function as(e) {
  const t = $t(e.versions.map(Sn)),
    i = !!e.tags?.includes(sm),
    r = t.indexOf("web");
  return i ? r === -1 && t.push("web") : r !== -1 && t.splice(r, 1), t;
}
function Oh(e, t) {
  let i = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s.version !== e[r - 1]?.version) i = r;else if (Sn(s) === t) {
      for (let n = r; n > i; n--) e[n] = e[n - 1];
      e[i] = s;
    }
  }
  return e;
}
function Uh(e, t, i) {
  e.telemetryData = {
    index: t,
    querySource: i,
    queryActivityId: e.queryContext?.[ss]
  };
}
function bn(e, t, i, r, s) {
  const n = e.versions[0],
    o = {
      manifest: ri(t, Je.Manifest),
      readme: ri(t, Je.Details),
      changelog: ri(t, Je.Changelog),
      license: ri(t, Je.License),
      repository: kv(t),
      download: Dv(t),
      icon: ri(t, Je.Icon),
      signature: ri(t, Je.Signature),
      coreTranslations: Av(t)
    },
    a = wi(r, "ExtensionDetailsViewUriTemplate"),
    l = wi(r, "PublisherViewUriTemplate"),
    c = wi(r, "ExtensionRatingViewUriTemplate");
  return {
    type: "gallery",
    identifier: {
      id: gt(e.publisher.publisherName, e.extensionName),
      uuid: e.extensionId
    },
    name: e.extensionName,
    version: t.version,
    displayName: e.displayName,
    publisherId: e.publisher.publisherId,
    publisher: e.publisher.publisherName,
    publisherDisplayName: e.publisher.displayName,
    publisherDomain: e.publisher.domain ? {
      link: e.publisher.domain,
      verified: !!e.publisher.isDomainVerified
    } : void 0,
    publisherSponsorLink: Uv(n),
    description: e.shortDescription ?? "",
    installCount: ba(e.statistics, "install"),
    rating: ba(e.statistics, "averagerating"),
    ratingCount: ba(e.statistics, "ratingcount"),
    categories: e.categories || [],
    tags: e.tags || [],
    releaseDate: Date.parse(e.releaseDate),
    lastUpdated: Date.parse(e.lastUpdated),
    allTargetPlatforms: i,
    assets: o,
    properties: {
      dependencies: Lv(t),
      extensionPack: Ch(t, Wt.ExtensionPack),
      engine: xa(t),
      enabledApiProposals: Ia(t),
      localizedLanguages: Ov(t),
      targetPlatform: Sn(t),
      isPreReleaseVersion: os(t),
      executesCode: Cv(t)
    },
    hasPreReleaseVersion: os(n),
    hasReleaseVersion: !0,
    private: Tv(n),
    preview: Fv(e.flags),
    isSigned: !!o.signature,
    queryContext: s,
    supportLink: Nv(n),
    detailsLink: a ? Zi(a, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0,
    publisherLink: l ? Zi(l, {
      publisher: e.publisher.publisherName
    }) : void 0,
    ratingLink: c ? Zi(c, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0
  };
}