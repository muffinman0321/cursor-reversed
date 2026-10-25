var cit = g({
    "extensionNls.js"() {
      "use strict";

      p(), tt(), Le();
    }
  }),
  v9,
  cke,
  lke,
  cE,
  Yu,
  Of,
  Lf,
  dke,
  uke = g({
    "extensionsScannerService.js"() {
      "use strict";

      p(), $n(), le(), ss(), at(), Ge(), ei(), Xst(), j(), $e(), be(), oe(), Ft(), H2(), hS(), Se(), Le(), Gr(), nke(), p9(), iit(), Wt(), ne(), te(), ht(), re(), LT(), oE(), Ws(), Wi(), cit(), (e => {
        function t(n, r) {
          if (n === r) return !0;
          const s = Object.keys(n),
            i = new Set();
          for (const a of Object.keys(r)) i.add(a);
          if (s.length !== i.size) return !1;
          for (const a of s) {
            if (n[a] !== r[a]) return !1;
            i.delete(a);
          }
          return i.size === 0;
        }
        e.equals = t;
      })(v9 || (v9 = {})), cke = ".obsolete", lke = Q("IExtensionsScannerService"), cE = class extends Y {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m) {
          super(), this.systemExtensionsLocation = e, this.userExtensionsLocation = t, this.extensionsControlLocation = n, this.currentProfile = r, this.userDataProfilesService = s, this.extensionsProfileScannerService = i, this.fileService = a, this.logService = o, this.environmentService = l, this.productService = d, this.uriIdentityService = u, this.instantiationService = m, this._onDidChangeCache = this._register(new N()), this.onDidChangeCache = this._onDidChangeCache.event, this.initializeDefaultProfileExtensionsPromise = void 0, this.systemExtensionsCachedScanner = this._register(this.instantiationService.createInstance(Lf, this.currentProfile)), this.userExtensionsCachedScanner = this._register(this.instantiationService.createInstance(Lf, this.currentProfile)), this.extensionsScanner = this._register(this.instantiationService.createInstance(Of)), this._register(this.systemExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(0))), this._register(this.userExtensionsCachedScanner.onDidChangeCache(() => this._onDidChangeCache.fire(1)));
        }
        getTargetPlatform() {
          return this._targetPlatformPromise || (this._targetPlatformPromise = zst(this.fileService, this.logService)), this._targetPlatformPromise;
        }
        async scanAllExtensions(e, t) {
          const [n, r] = await Promise.all([this.scanSystemExtensions(e), this.scanUserExtensions(t)]);
          return this.dedupExtensions(n, r, [], await this.getTargetPlatform(), !0);
        }
        async scanSystemExtensions(e) {
          const t = [];
          t.push(this.scanDefaultSystemExtensions(e.language)), t.push(this.scanDevSystemExtensions(e.language, !!e.checkControlFile));
          const [n, r] = await Promise.all(t);
          return this.applyScanOptions([...n, ...r], 0, {
            pickLatest: !1
          });
        }
        async scanUserExtensions(e) {
          this.logService.trace("Started scanning user extensions", e.profileLocation);
          const t = this.uriIdentityService.extUri.isEqual(e.profileLocation, this.userDataProfilesService.defaultProfile.extensionsResource) ? {
              bailOutWhenFileNotFound: !0
            } : void 0,
            n = await this.createExtensionScannerInput(e.profileLocation, !0, 1, e.language, !0, t, e.productVersion ?? this.getProductVersion()),
            r = e.useCache && !n.devMode ? this.userExtensionsCachedScanner : this.extensionsScanner;
          let s;
          try {
            s = await r.scanExtensions(n);
          } catch (i) {
            if (i instanceof Df && i.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions(), s = await r.scanExtensions(n);else throw i;
          }
          return s = await this.filterExtensionsMarkedForRemoval(s), s = await this.applyScanOptions(s, 1, {
            includeInvalid: e.includeInvalid,
            pickLatest: !0
          }), this.logService.trace("Scanned user extensions:", s.length), s;
        }
        async scanAllUserExtensions(e = {
          includeInvalid: !0,
          includeAllVersions: !0
        }) {
          const t = await this.createExtensionScannerInput(this.userExtensionsLocation, !1, 1, void 0, !0, void 0, this.getProductVersion()),
            n = await this.extensionsScanner.scanExtensions(t);
          return this.applyScanOptions(n, 1, {
            includeAllVersions: e.includeAllVersions,
            includeInvalid: e.includeInvalid
          });
        }
        async scanExtensionsUnderDevelopment(e, t) {
          if (this.environmentService.isExtensionDevelopment && this.environmentService.extensionDevelopmentLocationURI) {
            const n = (await Promise.all(this.environmentService.extensionDevelopmentLocationURI.filter(r => r.scheme === $.file).map(async r => {
              const s = await this.createExtensionScannerInput(r, !1, 1, t.language, !1, void 0, this.getProductVersion());
              return (await this.extensionsScanner.scanOneOrMultipleExtensions(s)).map(a => (a.type = e.find(o => Nf(o.identifier, a.identifier))?.type ?? a.type, this.extensionsScanner.validate(a, s)));
            }))).flat();
            return this.applyScanOptions(n, "development", {
              includeInvalid: t.includeInvalid,
              pickLatest: !0
            });
          }
          return [];
        }
        async scanExistingExtension(e, t, n) {
          const r = await this.createExtensionScannerInput(e, !1, t, n.language, !0, void 0, this.getProductVersion()),
            s = await this.extensionsScanner.scanExtension(r);
          return !s || !n.includeInvalid && !s.isValid ? null : s;
        }
        async scanOneOrMultipleExtensions(e, t, n) {
          const r = await this.createExtensionScannerInput(e, !1, t, n.language, !0, void 0, this.getProductVersion()),
            s = await this.extensionsScanner.scanOneOrMultipleExtensions(r);
          return this.applyScanOptions(s, t, {
            includeInvalid: n.includeInvalid,
            pickLatest: !0
          });
        }
        async scanMultipleExtensions(e, t, n) {
          const r = [];
          return await Promise.all(e.map(async s => {
            const i = await this.scanOneOrMultipleExtensions(s, t, n);
            r.push(...i);
          })), this.applyScanOptions(r, t, {
            includeInvalid: n.includeInvalid,
            pickLatest: !0
          });
        }
        async updateManifestMetadata(e, t) {
          const n = De(e, "package.json"),
            r = (await this.fileService.readFile(n)).value.toString(),
            s = JSON.parse(r);
          s.__metadata = {
            ...s.__metadata,
            ...t
          }, await this.fileService.writeFile(De(e, "package.json"), ie.fromString(JSON.stringify(s, null, "	")));
        }
        async initializeDefaultProfileExtensions() {
          try {
            await this.extensionsProfileScannerService.scanProfileExtensions(this.userDataProfilesService.defaultProfile.extensionsResource, {
              bailOutWhenFileNotFound: !0
            });
          } catch (e) {
            if (e instanceof Df && e.code === "ERROR_PROFILE_NOT_FOUND") await this.doInitializeDefaultProfileExtensions();else throw e;
          }
        }
        async doInitializeDefaultProfileExtensions() {
          return this.initializeDefaultProfileExtensionsPromise || (this.initializeDefaultProfileExtensionsPromise = (async () => {
            try {
              this.logService.info("Started initializing default profile extensions in extensions installation folder.", this.userExtensionsLocation.toString());
              const e = await this.scanAllUserExtensions({
                includeInvalid: !0
              });
              if (e.length) await this.extensionsProfileScannerService.addExtensionsToProfile(e.map(t => [t, t.metadata]), this.userDataProfilesService.defaultProfile.extensionsResource);else try {
                await this.fileService.createFile(this.userDataProfilesService.defaultProfile.extensionsResource, ie.fromString(JSON.stringify([])));
              } catch (t) {
                li(t) !== 1 && this.logService.warn("Failed to create default profile extensions manifest in extensions installation folder.", this.userExtensionsLocation.toString(), Ie(t));
              }
              this.logService.info("Completed initializing default profile extensions in extensions installation folder.", this.userExtensionsLocation.toString());
            } catch (e) {
              this.logService.error(e);
            } finally {
              this.initializeDefaultProfileExtensionsPromise = void 0;
            }
          })()), this.initializeDefaultProfileExtensionsPromise;
        }
        async applyScanOptions(e, t, n = {}) {
          return n.includeAllVersions || (e = this.dedupExtensions(t === 0 ? e : void 0, t === 1 ? e : void 0, t === "development" ? e : void 0, await this.getTargetPlatform(), !!n.pickLatest)), n.includeInvalid || (e = e.filter(r => r.isValid)), e.sort((r, s) => {
            const i = kt(r.location.fsPath),
              a = kt(s.location.fsPath);
            return i < a ? -1 : i > a ? 1 : 0;
          });
        }
        dedupExtensions(e, t, n, r, s) {
          const i = (o, l, d) => {
              if (o.isValid && !l.isValid) return !1;
              if (o.isValid === l.isValid) {
                if (s && Xve(o.manifest.version, l.manifest.version)) return this.logService.debug(`Skipping extension ${l.location.path} with lower version ${l.manifest.version} in favour of ${o.location.path} with version ${o.manifest.version}`), !1;
                if (Zve(o.manifest.version, l.manifest.version)) {
                  if (o.type === 0) return this.logService.debug(`Skipping extension ${l.location.path} in favour of system extension ${o.location.path} with same version`), !1;
                  if (o.targetPlatform === r) return this.logService.debug(`Skipping extension ${l.location.path} from different target platform ${l.targetPlatform}`), !1;
                }
              }
              return d ? this.logService.warn(`Overwriting user extension ${o.location.path} with ${l.location.path}.`) : this.logService.debug(`Overwriting user extension ${o.location.path} with ${l.location.path}.`), !0;
            },
            a = new tke();
          return e?.forEach(o => {
            const l = a.get(o.identifier.id);
            (!l || i(l, o, !1)) && a.set(o.identifier.id, o);
          }), t?.forEach(o => {
            const l = a.get(o.identifier.id);
            if (!l && e && o.type === 0) {
              this.logService.debug(`Skipping obsolete system extension ${o.location.path}.`);
              return;
            }
            (!l || i(l, o, !1)) && a.set(o.identifier.id, o);
          }), n?.forEach(o => {
            const l = a.get(o.identifier.id);
            (!l || i(l, o, !0)) && a.set(o.identifier.id, o), a.set(o.identifier.id, o);
          }), [...a.values()];
        }
        async scanDefaultSystemExtensions(e) {
          this.logService.trace("Started scanning system extensions");
          const t = await this.createExtensionScannerInput(this.systemExtensionsLocation, !1, 0, e, !0, void 0, this.getProductVersion()),
            r = await (t.devMode ? this.extensionsScanner : this.systemExtensionsCachedScanner).scanExtensions(t);
          return this.logService.trace("Scanned system extensions:", r.length), r;
        }
        async scanDevSystemExtensions(e, t) {
          const n = this.environmentService.isBuilt ? [] : this.productService.builtInExtensions;
          if (!n?.length) return [];
          this.logService.trace("Started scanning dev system extensions");
          const r = t ? await this.getBuiltInExtensionControl() : {},
            s = [],
            i = F.file(ln(L(Yt.asFileUri("").fsPath, "..", ".build", "builtInExtensions")));
          for (const o of n) {
            const l = r[o.name] || "marketplace";
            switch (l) {
              case "disabled":
                break;
              case "marketplace":
                s.push(De(i, o.name));
                break;
              default:
                s.push(F.file(l));
                break;
            }
          }
          const a = await Promise.all(s.map(async o => this.extensionsScanner.scanExtension(await this.createExtensionScannerInput(o, !1, 0, e, !0, void 0, this.getProductVersion()))));
          return this.logService.trace("Scanned dev system extensions:", a.length), bn(a);
        }
        async getBuiltInExtensionControl() {
          try {
            const e = await this.fileService.readFile(this.extensionsControlLocation);
            return JSON.parse(e.value.toString());
          } catch {
            return {};
          }
        }
        async createExtensionScannerInput(e, t, n, r, s, i, a) {
          const o = await this.getTranslations(r ?? As),
            l = await this.getMtime(e),
            d = t && !this.uriIdentityService.extUri.isEqual(e, this.userDataProfilesService.defaultProfile.extensionsResource) ? this.userDataProfilesService.defaultProfile.extensionsResource : void 0,
            u = d ? await this.getMtime(d) : void 0;
          return new Yu(e, l, d, u, t, i, n, s, a.vscodeVersion, a.date, this.productService.commit, !this.environmentService.isBuilt, r, o);
        }
        async getMtime(e) {
          try {
            const t = await this.fileService.stat(e);
            if (typeof t.mtime == "number") return t.mtime;
          } catch {}
        }
        getProductVersion() {
          return {
            vscodeVersion: this.productService.vscodeVersion,
            version: this.productService.version,
            date: this.productService.date
          };
        }
        async filterExtensionsMarkedForRemoval(e) {
          if (!e.length) return e;
          const t = await this.readExtensionsMarkedForRemoval();
          if (!t.size) return e;
          const n = e.filter(s => !t.has(this.toExtensionKey(s))),
            r = e.length - n.length;
          return r > 0 && this.logService.info(`Ignoring ${r} user extension(s) marked for removal while scanning installed extensions.`), n;
        }
        toExtensionKey(e) {
          return `${e.identifier.id}-${e.manifest.version}${e.targetPlatform !== "undefined" ? `-${e.targetPlatform}` : ""}`;
        }
        async readExtensionsMarkedForRemoval() {
          try {
            const e = De(this.userExtensionsLocation, cke),
              t = await this.fileService.readFile(e),
              n = JSON.parse(t.value.toString());
            if (typeof n != "object" || n === null || Array.isArray(n)) return new Set();
            const r = new Set();
            for (const [s, i] of Object.entries(n)) i === !0 && r.add(s);
            return r;
          } catch (e) {
            return li(e) !== 1 && this.logService.debug("Error while reading extensions marked for removal:", Ie(e)), new Set();
          }
        }
      }, cE = W([w(4, Fs), w(5, zu), w(6, dn), w(7, Z), w(8, Li), w(9, Qe), w(10, $r), w(11, oi)], cE), Yu = class {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m, f, v) {
          this.location = e, this.mtime = t, this.applicationExtensionslocation = n, this.applicationExtensionslocationMtime = r, this.profile = s, this.profileScanOptions = i, this.type = a, this.validate = o, this.productVersion = l, this.productDate = d, this.productCommit = u, this.devMode = m, this.language = f, this.translations = v;
        }
        static createNlsConfiguration(e) {
          return {
            language: e.language,
            pseudo: e.language === "pseudo",
            devMode: e.devMode,
            translations: e.translations
          };
        }
        static equals(e, t) {
          return _0(e.location, t.location) && e.mtime === t.mtime && _0(e.applicationExtensionslocation, t.applicationExtensionslocation) && e.applicationExtensionslocationMtime === t.applicationExtensionslocationMtime && e.profile === t.profile && $s(e.profileScanOptions, t.profileScanOptions) && e.type === t.type && e.validate === t.validate && e.productVersion === t.productVersion && e.productDate === t.productDate && e.productCommit === t.productCommit && e.devMode === t.devMode && e.language === t.language && v9.equals(e.translations, t.translations);
        }
      }, Of = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.extensionsProfileScannerService = e, this.uriIdentityService = t, this.fileService = n, this.environmentService = s, this.logService = i, this.extensionsEnabledWithApiProposalVersion = r.extensionsEnabledWithApiProposalVersion?.map(a => a.toLowerCase()) ?? [];
        }
        async scanExtensions(e) {
          return e.profile ? this.scanExtensionsFromProfile(e) : this.scanExtensionsFromLocation(e);
        }
        async scanExtensionsFromLocation(e) {
          const t = await this.fileService.resolve(e.location);
          if (!t.children?.length) return [];
          const n = await Promise.all(t.children.map(async r => {
            if (!r.isDirectory || e.type === 1 && Oi(r.resource).indexOf(".") === 0) return null;
            const s = new Yu(r.resource, e.mtime, e.applicationExtensionslocation, e.applicationExtensionslocationMtime, e.profile, e.profileScanOptions, e.type, e.validate, e.productVersion, e.productDate, e.productCommit, e.devMode, e.language, e.translations);
            return this.scanExtension(s);
          }));
          return bn(n).sort((r, s) => r.location.path < s.location.path ? -1 : 1);
        }
        async scanExtensionsFromProfile(e) {
          let t = await this.scanExtensionsFromProfileResource(e.location, () => !0, e);
          if (e.applicationExtensionslocation && !this.uriIdentityService.extUri.isEqual(e.location, e.applicationExtensionslocation)) {
            t = t.filter(r => !r.metadata?.isApplicationScoped);
            const n = await this.scanExtensionsFromProfileResource(e.applicationExtensionslocation, r => !!r.metadata?.isBuiltin || !!r.metadata?.isApplicationScoped, e);
            t.push(...n);
          }
          return t;
        }
        async scanExtensionsFromProfileResource(e, t, n) {
          const r = await this.extensionsProfileScannerService.scanProfileExtensions(e, n.profileScanOptions);
          if (!r.length) return [];
          const s = await Promise.all(r.map(async i => {
            if (t(i)) {
              const a = new Yu(i.location, n.mtime, n.applicationExtensionslocation, n.applicationExtensionslocationMtime, n.profile, n.profileScanOptions, n.type, n.validate, n.productVersion, n.productDate, n.productCommit, n.devMode, n.language, n.translations);
              return this.scanExtension(a, i);
            }
            return null;
          }));
          return bn(s);
        }
        async scanOneOrMultipleExtensions(e) {
          try {
            if (await this.fileService.exists(De(e.location, "package.json"))) {
              const t = await this.scanExtension(e);
              return t ? [t] : [];
            } else return await this.scanExtensions(e);
          } catch (t) {
            return this.logService.error(`Error scanning extensions at ${e.location.path}:`, Ie(t)), [];
          }
        }
        async scanExtension(e, t) {
          const n = [];
          let r = !0,
            s;
          try {
            s = await this.scanExtensionManifest(e.location);
          } catch (m) {
            if (t) {
              n.push([st.Error, Ie(m)]), r = !1;
              const [f, v] = t.identifier.id.split(".");
              s = {
                name: v,
                publisher: f,
                version: t.version,
                engines: {
                  vscode: ""
                }
              };
            } else return e.type !== 0 && this.logService.error(m), null;
          }
          s.publisher || (s.publisher = m9);
          let i;
          t ? i = {
            ...t.metadata,
            size: s.__metadata?.size
          } : s.__metadata && (i = {
            installedTimestamp: s.__metadata.installedTimestamp,
            size: s.__metadata.size,
            targetPlatform: s.__metadata.targetPlatform
          }), delete s.__metadata;
          const a = qst(s.publisher, s.name),
            o = i?.id ? {
              id: a,
              uuid: i.id
            } : {
              id: a
            },
            l = i?.isSystem ? 0 : e.type,
            d = l === 0 || !!i?.isBuiltin;
          try {
            s = await this.translateManifest(e.location, s, Yu.createNlsConfiguration(e));
          } catch (m) {
            this.logService.warn("Failed to translate manifest", Ie(m));
          }
          let u = {
            type: l,
            identifier: o,
            manifest: s,
            location: e.location,
            isBuiltin: d,
            targetPlatform: i?.targetPlatform ?? "undefined",
            publisherDisplayName: i?.publisherDisplayName,
            metadata: i,
            isValid: r,
            validations: n,
            preRelease: !!i?.preRelease
          };
          return e.validate && (u = this.validate(u, e)), s.enabledApiProposals && (!this.environmentService.isBuilt || this.extensionsEnabledWithApiProposalVersion.includes(a.toLowerCase())) && (s.originalEnabledApiProposals = s.enabledApiProposals, s.enabledApiProposals = Vst([...s.enabledApiProposals])), u;
        }
        validate(e, t) {
          let n = e.isValid;
          const r = this.environmentService.isBuilt && this.extensionsEnabledWithApiProposalVersion.includes(e.identifier.id.toLowerCase()),
            s = tit(t.productVersion, t.productDate, t.location, e.manifest, e.isBuiltin, r);
          for (const [i, a] of s) i === st.Error && (n = !1, this.logService.error(this.formatMessage(t.location, a)));
          return e.isValid = n, e.validations = [...e.validations, ...s], e;
        }
        async scanExtensionManifest(e) {
          const t = De(e, "package.json");
          let n;
          try {
            n = (await this.fileService.readFile(t)).value.toString();
          } catch (s) {
            throw li(s) !== 1 && this.logService.error(this.formatMessage(e, E(1977, null, t.path, s.message))), s;
          }
          let r;
          try {
            r = JSON.parse(n);
          } catch (s) {
            const i = [];
            ma(n, i);
            for (const a of i) this.logService.error(this.formatMessage(e, E(1978, null, t.path, a.offset, a.length, h9(a.error))));
            throw s;
          }
          if (Fl(r) !== "object") {
            const s = this.formatMessage(e, E(1979, null, t.path));
            throw this.logService.error(s), new Error(s);
          }
          return r;
        }
        async translateManifest(e, t, n) {
          const r = await this.getLocalizedMessages(e, t, n);
          if (r) try {
            const s = [],
              i = await this.resolveOriginalMessageBundle(r.default, s);
            if (s.length > 0) return s.forEach(o => {
              this.logService.error(this.formatMessage(e, E(1980, null, r.default?.path, h9(o.error))));
            }), t;
            if (Fl(r) !== "object") return this.logService.error(this.formatMessage(e, E(1981, null, r.default?.path))), t;
            const a = r.values || Object.create(null);
            return ait(this.logService, t, a, i);
          } catch {}
          return t;
        }
        async getLocalizedMessages(e, t, n) {
          const r = De(e, "package.nls.json"),
            s = (l, d) => {
              d.forEach(u => {
                this.logService.error(this.formatMessage(e, E(1982, null, l?.path, h9(u.error))));
              });
            },
            i = l => {
              this.logService.error(this.formatMessage(e, E(1983, null, l?.path)));
            },
            a = `${t.publisher}.${t.name}`,
            o = n.translations[a];
          if (o) try {
            const l = F.file(o),
              d = (await this.fileService.readFile(l)).value.toString(),
              u = [],
              m = ma(d, u);
            return u.length > 0 ? (s(l, u), {
              values: void 0,
              default: r
            }) : Fl(m) !== "object" ? (i(l), {
              values: void 0,
              default: r
            }) : {
              values: m.contents ? m.contents.package : void 0,
              default: r
            };
          } catch {
            return {
              values: void 0,
              default: r
            };
          } else {
            if (!(await this.fileService.exists(r))) return;
            let d;
            try {
              d = await this.findMessageBundles(e, n);
            } catch {
              return;
            }
            if (!d.localized) return {
              values: void 0,
              default: d.original
            };
            try {
              const u = (await this.fileService.readFile(d.localized)).value.toString(),
                m = [],
                f = ma(u, m);
              return m.length > 0 ? (s(d.localized, m), {
                values: void 0,
                default: d.original
              }) : Fl(f) !== "object" ? (i(d.localized), {
                values: void 0,
                default: d.original
              }) : {
                values: f,
                default: d.original
              };
            } catch {
              return {
                values: void 0,
                default: d.original
              };
            }
          }
        }
        async resolveOriginalMessageBundle(e, t) {
          if (e) try {
            const n = (await this.fileService.readFile(e)).value.toString();
            return ma(n, t);
          } catch {}
        }
        findMessageBundles(e, t) {
          return new Promise((n, r) => {
            const s = i => {
              const a = De(e, `package.nls.${i}.json`);
              this.fileService.exists(a).then(o => {
                o && n({
                  localized: a,
                  original: De(e, "package.nls.json")
                });
                const l = i.lastIndexOf("-");
                l === -1 ? n({
                  localized: De(e, "package.nls.json"),
                  original: null
                }) : (i = i.substring(0, l), s(i));
              });
            };
            if (t.devMode || t.pseudo || !t.language) return n({
              localized: De(e, "package.nls.json"),
              original: null
            });
            s(t.language);
          });
        }
        formatMessage(e, t) {
          return `[${e.path}]: ${t}`;
        }
      }, Of = W([w(0, zu), w(1, $r), w(2, dn), w(3, Qe), w(4, Li), w(5, Z)], Of), Lf = class extends Of {
        constructor(e, t, n, r, s, i, a, o) {
          super(n, r, s, i, a, o), this.currentProfile = e, this.userDataProfilesService = t, this.cacheValidatorThrottler = this._register(new va(3e3)), this._onDidChangeCache = this._register(new N()), this.onDidChangeCache = this._onDidChangeCache.event;
        }
        async scanExtensions(e) {
          const t = this.getCacheFile(e),
            n = await this.readExtensionCache(t);
          if (this.input = e, n && n.input && Yu.equals(n.input, this.input)) return this.logService.debug("Using cached extensions scan result", e.type === 0 ? "system" : "user", e.location.toString()), this.cacheValidatorThrottler.trigger(() => this.validateCache()), n.result.map(s => (s.location = F.revive(s.location), s));
          const r = await super.scanExtensions(e);
          return await this.writeExtensionCache(t, {
            input: e,
            result: r
          }), r;
        }
        async readExtensionCache(e) {
          try {
            const t = await this.fileService.readFile(e),
              n = JSON.parse(t.value.toString());
            return {
              result: n.result,
              input: eo(n.input)
            };
          } catch (t) {
            this.logService.debug("Error while reading the extension cache file:", e.path, Ie(t));
          }
          return null;
        }
        async writeExtensionCache(e, t) {
          try {
            await this.fileService.writeFile(e, ie.fromString(JSON.stringify(t)));
          } catch (n) {
            this.logService.debug("Error while writing the extension cache file:", e.path, Ie(n));
          }
        }
        async validateCache() {
          if (!this.input) return;
          const e = this.getCacheFile(this.input),
            t = await this.readExtensionCache(e);
          if (!t) return;
          const n = t.result,
            r = JSON.parse(JSON.stringify(await super.scanExtensions(this.input)));
          if (!$s(r, n)) try {
            this.logService.info("Invalidating Cache", n, r), await this.fileService.del(e), this._onDidChangeCache.fire();
          } catch (s) {
            this.logService.error(s);
          }
        }
        getCacheFile(e) {
          const t = this.getProfile(e);
          return this.uriIdentityService.extUri.joinPath(t.cacheHome, e.type === 0 ? eke : ZTe);
        }
        getProfile(e) {
          return e.type === 0 ? this.userDataProfilesService.defaultProfile : e.profile ? this.uriIdentityService.extUri.isEqual(e.location, this.currentProfile.extensionsResource) ? this.currentProfile : this.userDataProfilesService.profiles.find(t => this.uriIdentityService.extUri.isEqual(e.location, t.extensionsResource)) ?? this.currentProfile : this.userDataProfilesService.defaultProfile;
        }
      }, Lf = W([w(1, Fs), w(2, zu), w(3, $r), w(4, dn), w(5, Qe), w(6, Li), w(7, Z)], Lf), dke = class extends cE {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m) {
          super(e, t, De(n, ".cursor-dev", "extensions", "control.json"), r, s, i, a, o, l, d, u, m), this.translationsPromise = (async () => {
            if (wR) try {
              const f = await this.fileService.readFile(F.file(wR));
              return JSON.parse(f.value.toString());
            } catch {}
            return Object.create(null);
          })();
        }
        getTranslations(e) {
          return this.translationsPromise;
        }
      };
    }
  }),
  lE,
  lit = g({
    "extensionsScannerService.js"() {
      "use strict";

      p(), Se(), Gr(), oE(), uke(), Wt(), ne(), te(), ht(), Wi(), Ws(), lE = class extends dke {
        constructor(e, t, n, r, s, i, a, o) {
          super(F.file(s.builtinExtensionsPath), F.file(s.extensionsPath), s.userHome, e.defaultProfile, e, t, n, r, s, i, a, o);
        }
      }, lE = W([w(0, Fs), w(1, zu), w(2, dn), w(3, Z), w(4, Ds), w(5, Qe), w(6, $r), w(7, oi)], lE);
    }
  }),
  dE,
  dit = g({
    "userDataProfilesHandler.js"() {
      "use strict";

      p(), j(), Vt(), Oc(), Cn(), le(), gt(), dE = class extends Y {
        constructor(e, t, n) {
          super(), this.userDataProfilesService = t, this.windowsMainService = n, this._register(e.onWillLoadWindow(r => {
            r.reason === 2 && this.unsetProfileForWorkspace(r.window);
          })), this._register(e.onBeforeCloseWindow(r => this.unsetProfileForWorkspace(r))), this._register(new Br(() => this.cleanUpEmptyWindowAssociations(), 30 * 1e3)).schedule();
        }
        async unsetProfileForWorkspace(e) {
          const t = this.getWorkspace(e),
            n = this.userDataProfilesService.getProfileForWorkspace(t);
          n?.isTransient && (this.userDataProfilesService.unsetWorkspace(t, n.isTransient), n.isTransient && (await this.userDataProfilesService.cleanUpTransientProfiles()));
        }
        getWorkspace(e) {
          return e.openedWorkspace ?? Sk(e.backupPath, e.isExtensionDevelopmentHost);
        }
        cleanUpEmptyWindowAssociations() {
          const e = this.userDataProfilesService.getAssociatedEmptyWindows();
          if (e.length === 0) return;
          const t = this.windowsMainService.getWindows().map(n => this.getWorkspace(n));
          for (const n of e) t.some(r => r.id === n.id) || this.userDataProfilesService.unsetWorkspace(n, !1);
        }
      }, dE = W([w(0, ft), w(1, ji), w(2, dt)], dE);
    }
  }),
  mke,
  uit = g({
    "userDataProfileStorageIpc.js"() {
      "use strict";

      p(), re(), j(), wk(), mke = class extends Y {
        constructor(e, t, n) {
          super(), this.storageMainService = e, this.userDataProfilesService = t, this.logService = n;
          const r = this._register(new Ot());
          this._onDidChange = this._register(new N({
            onWillAddFirstListener: () => r.value = this.registerStorageChangeListeners(),
            onDidRemoveLastListener: () => r.value = void 0
          }));
        }
        registerStorageChangeListeners() {
          this.logService.debug("ProfileStorageChangesListenerChannel#registerStorageChangeListeners");
          const e = new Te();
          return e.add(O.debounce(this.storageMainService.applicationStorage.onDidChangeStorage, (t, n) => (t ? t.push(n.key) : t = [n.key], t), 100)(t => this.onDidChangeApplicationStorage(t))), e.add(O.debounce(this.storageMainService.onDidChangeProfileStorage, (t, n) => {
            t || (t = new Map());
            let r = t.get(n.profile.id);
            return r || t.set(n.profile.id, r = {
              profile: n.profile,
              keys: [],
              storage: n.storage
            }), r.keys.push(n.key), t;
          }, 100)(t => this.onDidChangeProfileStorage(t))), e;
        }
        onDidChangeApplicationStorage(e) {
          const t = e.includes(hs) ? [this.userDataProfilesService.defaultProfile] : [],
            n = [];
          if (e = e.filter(r => r !== hs), e.length) {
            const r = jC(this.storageMainService.applicationStorage.storage);
            n.push({
              profile: this.userDataProfilesService.defaultProfile,
              changes: e.map(s => ({
                key: s,
                scope: 0,
                target: r[s]
              }))
            });
          }
          this.triggerEvents(t, n);
        }
        onDidChangeProfileStorage(e) {
          const t = [],
            n = new Map();
          for (const [r, s] of e.entries()) {
            s.keys.includes(hs) && t.push(s.profile);
            const i = s.keys.filter(a => a !== hs);
            if (i.length) {
              const a = jC(s.storage.storage);
              n.set(r, {
                profile: s.profile,
                changes: i.map(o => ({
                  key: o,
                  scope: 0,
                  target: a[o]
                }))
              });
            }
          }
          this.triggerEvents(t, [...n.values()]);
        }
        triggerEvents(e, t) {
          (e.length || t.length) && this._onDidChange.fire({
            valueChanges: t,
            targetChanges: e
          });
        }
        listen(e, t, n) {
          switch (t) {
            case "onDidChange":
              return this._onDidChange.event;
          }
          throw new Error(`[ProfileStorageChangesListenerChannel] Event not found: ${t}`);
        }
        async call(e, t) {
          throw new Error(`Call not found: ${t}`);
        }
      };
    }
  });
async function mit(e, t) {
  let n = e.getItem(Ud);
  return (typeof n != "string" || q && n === "6c9d2bc8f91b89624add29c0abeae7fb42bf539fa1cdb2e3e57cd668fa9bcead") && (n = await Wje(t.error.bind(t))), n;
}
async function pit(e, t) {
  let n = e.getItem(xd);
  return typeof n != "string" && (n = await DV(t.error.bind(t))), n;
}
async function hit(e, t) {
  let n = e.getItem(tA);
  return typeof n != "string" && (n = await Vje(t.error.bind(t))), n;
}
async function pke(e, t) {
  let n = e.getItem(aS);
  return typeof n != "string" && (n = await LV(t.error.bind(t))), n;
}
var git = g({
  "telemetryUtils.js"() {
    "use strict";

    p(), oe(), gh(), rs();
  }
});
async function fit(e, t) {
  const n = await mit(e, t);
  return e.setItem(Ud, n), n;
}
async function _it(e, t) {
  const n = await pit(e, t);
  return e.setItem(xd, n), n;
}
async function vit(e, t) {
  const n = await hit(e, t);
  return e.setItem(tA, n), n;
}
async function Tit(e, t) {
  const n = await pke(e, t);
  return e.setItem(aS, n), n;
}
async function kit(e, t) {
  const n = await LV(t.error.bind(t)),
    r = await pke(e, t);
  n !== r && e.setItem(aS, n);
}