function YTe(e) {
  return e.startsWith("--");
}
function JTe(e) {
  return e?.cssProperties.filter(t => !t.disabled && t.parsedOk !== !1 && t.value !== "") ?? [];
}
function XTe(e) {
  return (e ?? []).filter(({
    rule: t
  }) => !t.startingStyles?.length).map(({
    rule: t
  }) => t);
}
function Ust({
  name: e,
  value: t,
  important: n
}) {
  return {
    name: e,
    value: t,
    important: n === !0
  };
}
function xst(e) {
  const t = XTe(e.matchedCSSRules),
    n = a => a.origin === "user-agent",
    r = [...t.filter(n).map(a => ({
      userAgent: !0,
      style: a.style
    })), {
      userAgent: !1,
      style: e.attributesStyle
    }, ...t.filter(a => !n(a)).map(a => ({
      userAgent: !1,
      style: a.style
    })), {
      userAgent: !1,
      style: e.inlineStyle
    }].map(({
      userAgent: a,
      style: o
    }) => ({
      userAgent: a,
      declarations: JTe(o).filter(l => !YTe(l.name)).map(Ust)
    })).filter(a => a.declarations.length > 0),
    s = new Set(),
    i = [...(e.inherited ?? [])].reverse();
  for (const {
    matchedCSSRules: a,
    inlineStyle: o
  } of [...i, e]) for (const l of [...XTe(a).map(d => d.style), o]) for (const {
    name: d
  } of JTe(l)) YTe(d) && s.add(d);
  return {
    blocks: r,
    variableNames: [...s]
  };
}
async function Fst(e, t) {
  e.isAttached() || e.attach("1.3"), await e.sendCommand("DOM.enable"), await e.sendCommand("CSS.enable");
  try {
    const {
        root: n
      } = await e.sendCommand("DOM.getDocument", {
        depth: 0
      }),
      {
        nodeId: r
      } = await e.sendCommand("DOM.querySelector", {
        nodeId: n.nodeId,
        selector: t
      });
    return r ? xst(await e.sendCommand("CSS.getMatchedStylesForNode", {
      nodeId: r
    })) : null;
  } finally {
    await e.sendCommand("CSS.disable");
  }
}
var Wst = g({
    "matchedCssStyles.js"() {
      "use strict";

      p();
    }
  }),
  QTe,
  Bst = g({
    "policyIpc.js"() {
      "use strict";

      p(), re(), j(), Js(), QTe = class {
        constructor(e) {
          this.service = e, this.disposables = new Te(), this.onDidChangeEvent = O.map(this.service.onDidChange, t => t.reduce((n, r) => ({
            ...n,
            [r]: this.service.getPolicyValue(r) ?? null
          }), {}), this.disposables);
        }
        listen(e, t) {
          switch (t) {
            case "onDidChange":
              return this.onDidChangeEvent;
          }
          throw new Error(`Event not found: ${t}`);
        }
        call(e, t, n) {
          switch (t) {
            case "updatePolicyDefinitions":
              return this.service.updatePolicyDefinitions(n);
          }
          throw new Error(`Call not found: ${t}`);
        }
        dispose() {
          this.disposables.dispose();
        }
      };
    }
  });
function Gst(e) {
  return e.map(t => {
    const [n, r] = t.split("@");
    return {
      proposalName: n,
      version: r ? parseInt(r) : void 0
    };
  });
}
function Vst(e) {
  return e.map(t => t.split("@")[0]);
}
var ZTe,
  eke,
  m9,
  Ku,
  tke,
  $st,
  p9 = g({
    "extensions.js"() {
      "use strict";

      p(), Hn(), ne(), mh(), ZTe = "extensions.user.cache", eke = "extensions.builtin.cache", m9 = "undefined_publisher", Ku = class {
        constructor(e) {
          this.value = e, this._lower = e.toLowerCase();
        }
        static equals(e, t) {
          if (typeof e > "u" || e === null) return typeof t > "u" || t === null;
          if (typeof t > "u" || t === null) return !1;
          if (typeof e == "string" || typeof t == "string") {
            const n = typeof e == "string" ? e : e.value,
              r = typeof t == "string" ? t : t.value;
            return Pi(n, r);
          }
          return e._lower === t._lower;
        }
        static toKey(e) {
          return typeof e == "string" ? e.toLowerCase() : e._lower;
        }
      }, tke = class {
        constructor() {
          this._map = new Map();
        }
        clear() {
          this._map.clear();
        }
        delete(e) {
          this._map.delete(Ku.toKey(e));
        }
        get(e) {
          return this._map.get(Ku.toKey(e));
        }
        has(e) {
          return this._map.has(Ku.toKey(e));
        }
        set(e, t) {
          this._map.set(Ku.toKey(e), t);
        }
        values() {
          return this._map.values();
        }
        forEach(e) {
          this._map.forEach(e);
        }
        [Symbol.iterator]() {
          return this._map[Symbol.iterator]();
        }
      }, $st = Q("IBuiltinExtensionsScannerService");
    }
  });
function Nf(e, t) {
  return e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id ? !0 : YR(e.id, t.id) === 0;
}
function jst(e, t) {
  return `${e}.${t}`;
}
function Hst(e) {
  return e.toLowerCase();
}
function qst(e, t) {
  return Hst(jst(e ?? m9, t));
}
async function Kst(e, t) {
  if (!Be) return !1;
  let n;
  try {
    n = (await e.readFile(F.file("/etc/os-release"))).value.toString();
  } catch {
    try {
      n = (await e.readFile(F.file("/usr/lib/os-release"))).value.toString();
    } catch (s) {
      t.debug("Error while getting the os-release file.", Ie(s));
    }
  }
  return !!n && (n.match(/^ID=([^\u001b\r\n]*)/m) || [])[1] === "alpine";
}
async function zst(e, t) {
  const n = await Kst(e, t),
    r = bZe(n ? "alpine" : Zo, yF);
  return t.debug("ComputeTargetPlatform:", r), r;
}
var Yst,
  nke = g({
    "extensionManagementUtil.js"() {
      "use strict";

      p(), Hn(), c1(), p9(), oe(), Se(), Ge(), Ii(), yf(), tt(), Yst = new Ku("pprice.better-merge");
    }
  });
function rke(e) {
  return Un(e) && RZe(e.identifier) && (Jst(e.location) || Ln(e.location) && e.location) && (pa(e.relativeLocation) || Ln(e.relativeLocation)) && e.version && Ln(e.version);
}
function Jst(e) {
  return e ? Ln(e.path) && Ln(e.scheme) : !1;
}
var Df,
  zu,
  aE,
  oE = g({
    "extensionsProfileScannerService.js"() {
      "use strict";

      p(), le(), at(), j(), re(), mr(), Se(), c1(), nke(), Wt(), ne(), te(), Ws(), Wi(), tt(), Ge(), Df = class extends Error {
        constructor(e, t) {
          super(e), this.code = t;
        }
      }, zu = Q("IExtensionsProfileScannerService"), aE = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.extensionsLocation = e, this.fileService = t, this.userDataProfilesService = n, this.uriIdentityService = r, this.logService = s, this._onAddExtensions = this._register(new N()), this.onAddExtensions = this._onAddExtensions.event, this._onDidAddExtensions = this._register(new N()), this.onDidAddExtensions = this._onDidAddExtensions.event, this._onRemoveExtensions = this._register(new N()), this.onRemoveExtensions = this._onRemoveExtensions.event, this._onDidRemoveExtensions = this._register(new N()), this.onDidRemoveExtensions = this._onDidRemoveExtensions.event, this.resourcesAccessQueueMap = new Xn();
        }
        scanProfileExtensions(e, t) {
          return this.withProfileExtensions(e, void 0, t);
        }
        async addExtensionsToProfile(e, t, n) {
          const r = [],
            s = [];
          try {
            return await this.withProfileExtensions(t, i => {
              const a = [];
              if (n) a.push(...i);else for (const o of i) e.some(([l]) => Nf(l.identifier, o.identifier) && (l.manifest.version !== o.version || l.location.toString() !== o.location.toString())) ? r.push(o) : a.push(o);
              for (const [o, l] of e) {
                const d = a.findIndex(m => Nf(m.identifier, o.identifier) && m.version === o.manifest.version && m.location.toString() === o.location.toString()),
                  u = {
                    identifier: o.identifier,
                    version: o.manifest.version,
                    location: o.location,
                    metadata: l
                  };
                d === -1 ? (s.push(u), a.push(u)) : a.splice(d, 1, u);
              }
              return s.length && this._onAddExtensions.fire({
                extensions: s,
                profileLocation: t
              }), r.length && this._onRemoveExtensions.fire({
                extensions: r,
                profileLocation: t
              }), a;
            }), s.length && this._onDidAddExtensions.fire({
              extensions: s,
              profileLocation: t
            }), r.length && this._onDidRemoveExtensions.fire({
              extensions: r,
              profileLocation: t
            }), s;
          } catch (i) {
            throw s.length && this._onDidAddExtensions.fire({
              extensions: s,
              error: i,
              profileLocation: t
            }), r.length && this._onDidRemoveExtensions.fire({
              extensions: r,
              error: i,
              profileLocation: t
            }), i;
          }
        }
        async updateMetadata(e, t) {
          const n = [];
          return await this.withProfileExtensions(t, r => {
            const s = [];
            for (const i of r) {
              const a = e.find(([o]) => Nf(o.identifier, i.identifier) && o.manifest.version === i.version);
              a && (i.metadata = {
                ...i.metadata,
                ...a[1]
              }, n.push(i)), s.push(i);
            }
            return s;
          }), n;
        }
        async removeExtensionsFromProfile(e, t) {
          const n = [];
          try {
            await this.withProfileExtensions(t, r => {
              const s = [];
              for (const i of r) e.some(a => Nf(i.identifier, a)) ? n.push(i) : s.push(i);
              return n.length && this._onRemoveExtensions.fire({
                extensions: n,
                profileLocation: t
              }), s;
            }), n.length && this._onDidRemoveExtensions.fire({
              extensions: n,
              profileLocation: t
            });
          } catch (r) {
            throw n.length && this._onDidRemoveExtensions.fire({
              extensions: n,
              error: r,
              profileLocation: t
            }), r;
          }
        }
        async withProfileExtensions(e, t, n) {
          return this.getResourceAccessQueue(e).queue(async () => {
            let r = [],
              s;
            try {
              const i = await this.fileService.readFile(e);
              s = JSON.parse(i.value.toString().trim() || "[]");
            } catch (i) {
              if (li(i) !== 1) throw i;
              if (this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) && (s = await this.migrateFromOldDefaultProfileExtensionsLocation()), !s && n?.bailOutWhenFileNotFound) throw new Df(Ie(i), "ERROR_PROFILE_NOT_FOUND");
            }
            if (s) {
              Array.isArray(s) || this.throwInvalidConentError(e);
              let i = !1;
              for (const a of s) {
                rke(a) || this.throwInvalidConentError(e);
                let o;
                if (Ln(a.relativeLocation) && a.relativeLocation) o = this.resolveExtensionLocation(a.relativeLocation);else if (Ln(a.location)) {
                  this.logService.warn(`Extensions profile: Ignoring extension with invalid location: ${a.location}`);
                  continue;
                } else {
                  o = F.revive(a.location);
                  const d = this.toRelativePath(o);
                  d && (i = !0, a.relativeLocation = d);
                }
                pa(a.metadata?.hasPreReleaseVersion) && a.metadata?.preRelease && (i = !0, a.metadata.hasPreReleaseVersion = !0);
                const l = a.metadata?.id ?? a.identifier.uuid;
                r.push({
                  identifier: l ? {
                    id: a.identifier.id,
                    uuid: l
                  } : {
                    id: a.identifier.id
                  },
                  location: o,
                  version: a.version,
                  metadata: a.metadata
                });
              }
              i && (await this.fileService.writeFile(e, ie.fromString(JSON.stringify(s))));
            }
            if (t) {
              r = t(r);
              const i = r.map(a => ({
                identifier: a.identifier,
                version: a.version,
                location: a.location.toJSON(),
                relativeLocation: this.toRelativePath(a.location),
                metadata: a.metadata
              }));
              await this.fileService.writeFile(e, ie.fromString(JSON.stringify(i)));
            }
            return r;
          });
        }
        throwInvalidConentError(e) {
          throw new Df(`Invalid extensions content in ${e.toString()}`, "ERROR_INVALID_CONTENT");
        }
        toRelativePath(e) {
          return this.uriIdentityService.extUri.isEqual(this.uriIdentityService.extUri.dirname(e), this.extensionsLocation) ? this.uriIdentityService.extUri.basename(e) : void 0;
        }
        resolveExtensionLocation(e) {
          return this.uriIdentityService.extUri.joinPath(this.extensionsLocation, e);
        }
        async migrateFromOldDefaultProfileExtensionsLocation() {
          return this._migrationPromise || (this._migrationPromise = (async () => {
            const e = this.uriIdentityService.extUri.joinPath(this.userDataProfilesService.defaultProfile.location, "extensions.json"),
              t = this.uriIdentityService.extUri.joinPath(this.extensionsLocation, ".init-default-profile-extensions");
            let n;
            try {
              n = (await this.fileService.readFile(e)).value.toString();
            } catch (s) {
              if (li(s) === 1) return;
              throw s;
            }
            this.logService.info("Migrating extensions from old default profile location", e.toString());
            let r;
            try {
              const s = JSON.parse(n);
              Array.isArray(s) && s.every(i => rke(i)) ? r = s : this.logService.warn("Skipping migrating from old default profile locaiton: Found invalid data", s);
            } catch (s) {
              this.logService.error(s);
            }
            if (r) try {
              await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, ie.fromString(JSON.stringify(r)), {
                overwrite: !1
              }), this.logService.info("Migrated extensions from old default profile location to new location", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());
            } catch (s) {
              if (li(s) === 3) this.logService.info("Migration from old default profile location to new location is done by another window", e.toString(), this.userDataProfilesService.defaultProfile.extensionsResource.toString());else throw s;
            }
            try {
              await this.fileService.del(e);
            } catch (s) {
              li(s) !== 1 && this.logService.error(s);
            }
            try {
              await this.fileService.del(t);
            } catch (s) {
              li(s) !== 1 && this.logService.error(s);
            }
            return r;
          })()), this._migrationPromise;
        }
        getResourceAccessQueue(e) {
          let t = this.resourcesAccessQueueMap.get(e);
          return t || (t = new td(), this.resourcesAccessQueueMap.set(e, t)), t;
        }
      }, aE = W([w(1, dn), w(2, Fs), w(3, $r), w(4, Z)], aE);
    }
  });
function h9(e) {
  switch (e) {
    case 1:
      return E(114, null);
    case 2:
      return E(115, null);
    case 3:
      return E(116, null);
    case 4:
      return E(117, null);
    case 5:
      return E(118, null);
    case 6:
      return E(119, null);
    case 7:
      return E(120, null);
    case 8:
      return E(121, null);
    case 9:
      return E(122, null);
    default:
      return "";
  }
}