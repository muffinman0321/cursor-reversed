function Xo(e) {
  return e.targetPlatform ? Q2(e.targetPlatform) : "undefined";
}
function an(e) {
  const t = ri(e.versions.map(Xo)),
    i = !!e.tags?.includes(X2),
    r = t.indexOf("web");
  return i ? r === -1 && t.push("web") : r !== -1 && t.splice(r, 1), t;
}
function r1(e, t) {
  let i = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s.version !== e[r - 1]?.version) i = r;else if (Xo(s) === t) {
      for (let n = r; n > i; n--) e[n] = e[n - 1];
      e[i] = s;
    }
  }
  return e;
}
function s1(e, t, i) {
  e.telemetryData = {
    index: t,
    querySource: i,
    queryActivityId: e.queryContext?.[sn]
  };
}
function Yo(e, t, i, r, s) {
  const n = e.versions[0],
    o = {
      manifest: Ci(t, nt.Manifest),
      readme: Ci(t, nt.Details),
      changelog: Ci(t, nt.Changelog),
      license: Ci(t, nt.License),
      repository: L5(t),
      download: O5(t),
      icon: Ci(t, nt.Icon),
      signature: Ci(t, nt.Signature),
      coreTranslations: C5(t)
    },
    a = ji(r, "ExtensionDetailsViewUriTemplate"),
    c = ji(r, "PublisherViewUriTemplate"),
    l = ji(r, "ExtensionRatingViewUriTemplate");
  return {
    type: "gallery",
    identifier: {
      id: Lt(e.publisher.publisherName, e.extensionName),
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
    publisherSponsorLink: $5(n),
    description: e.shortDescription ?? "",
    installCount: Vl(e.statistics, "install"),
    rating: Vl(e.statistics, "averagerating"),
    ratingCount: Vl(e.statistics, "ratingcount"),
    categories: e.categories || [],
    tags: e.tags || [],
    releaseDate: Date.parse(e.releaseDate),
    lastUpdated: Date.parse(e.lastUpdated),
    allTargetPlatforms: i,
    assets: o,
    properties: {
      dependencies: N5(t),
      extensionPack: i1(t, fi.ExtensionPack),
      engine: Bl(t),
      enabledApiProposals: Gl(t),
      localizedLanguages: U5(t),
      targetPlatform: Xo(t),
      isPreReleaseVersion: on(t),
      executesCode: M5(t)
    },
    hasPreReleaseVersion: on(n),
    hasReleaseVersion: !0,
    private: F5(n),
    preview: V5(e.flags),
    isSigned: !!o.signature,
    queryContext: s,
    supportLink: W5(n),
    detailsLink: a ? Rr(a, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0,
    publisherLink: c ? Rr(c, {
      publisher: e.publisher.publisherName
    }) : void 0,
    ratingLink: l ? Rr(l, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0
  };
}