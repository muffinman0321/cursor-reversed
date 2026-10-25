var ja = class extends Q {
  constructor(e, t, i, r, s, n, o) {
    super(), this.beforeRemovingExtension = e, this.fileService = t, this.extensionsScannerService = i, this.extensionsProfileScannerService = r, this.uriIdentityService = s, this.logService = o, this._onExtract = this._register(new M()), this.onExtract = this._onExtract.event, this.scanAllExtensionPromise = new Ye(), this.scanUserExtensionsPromise = new Ye(), this.obsoletedResource = z(this.extensionsScannerService.userExtensionsLocation, ".obsolete"), this.obsoleteFileLimiter = new Mr();
  }
  async cleanUp() {
    await this.removeTemporarilyDeletedFolders(), await this.deleteExtensionsMarkedForRemoval(), await this.initializeExtensionSize();
  }
  async scanExtensions(e, t, i) {
    try {
      const r = {
        includeInvalid: !0,
        profileLocation: t,
        productVersion: i
      };
      let s = [];
      if (e === null || e === 0) {
        let n = this.scanAllExtensionPromise.get(t);
        n || (n = this.extensionsScannerService.scanAllExtensions({}, r).finally(() => this.scanAllExtensionPromise.delete(t)), this.scanAllExtensionPromise.set(t, n)), s.push(...(await n));
      } else if (e === 1) {
        let n = this.scanUserExtensionsPromise.get(t);
        n || (n = this.extensionsScannerService.scanUserExtensions(r).finally(() => this.scanUserExtensionsPromise.delete(t)), this.scanUserExtensionsPromise.set(t, n)), s.push(...(await n));
      }
      return s = e !== null ? s.filter(n => n.type === e) : s, await Promise.all(s.map(n => this.toLocalExtension(n)));
    } catch (r) {
      throw be(r, "Scanning");
    }
  }
  async scanAllUserExtensions() {
    try {
      const e = await this.extensionsScannerService.scanAllUserExtensions();
      return await Promise.all(e.map(t => this.toLocalExtension(t)));
    } catch (e) {
      throw be(e, "Scanning");
    }
  }
  async scanUserExtensionAtLocation(e) {
    try {
      const t = await this.extensionsScannerService.scanExistingExtension(e, 1, {
        includeInvalid: !0
      });
      if (t) return await this.toLocalExtension(t);
    } catch (t) {
      this.logService.error(t);
    }
    return null;
  }
  async extractUserExtension(e, t, i, r) {
    const s = e.toString(),
      n = k.file(H(this.extensionsScannerService.userExtensionsLocation.fsPath, `.${dt()}`)),
      o = k.file(H(this.extensionsScannerService.userExtensionsLocation.fsPath, s));
    if (await this.fileService.exists(o)) {
      if (!i) try {
        return await this.scanLocalExtension(o, 1);
      } catch (a) {
        this.logService.warn(`Error while scanning the existing extension at ${o.path}. Deleting the existing extension and extracting it.`, q(a));
      }
      try {
        await this.deleteExtensionFromLocation(e.id, o, "removeExisting");
      } catch {
        throw new _e(m(1991, null, o.fsPath, e.id), "Delete");
      }
    }
    try {
      if (r.isCancellationRequested) throw new Le();
      try {
        this.logService.trace(`Started extracting the extension from ${t} to ${o.fsPath}`), await d4(t, n.fsPath, {
          sourcePath: "extension",
          overwrite: !0
        }, r), this.logService.info(`Extracted extension to ${o}:`, e.id);
      } catch (l) {
        throw Ba(l);
      }
      const a = {
        installedTimestamp: Date.now(),
        targetPlatform: e.targetPlatform
      };
      try {
        a.size = await ua(n, this.fileService);
      } catch (l) {
        this.logService.warn(`Error while getting the size of the extracted extension : ${n.fsPath}`, q(l));
      }
      try {
        await this.extensionsScannerService.updateManifestMetadata(n, a);
      } catch (l) {
        throw be(l, "UpdateMetadata");
      }
      if (r.isCancellationRequested) throw new Le();
      try {
        this.logService.trace(`Started renaming the extension from ${n.fsPath} to ${o.fsPath}`), await this.rename(n.fsPath, o.fsPath), this.logService.info("Renamed to", o.fsPath);
      } catch (l) {
        if (l.code === "ENOTEMPTY") {
          this.logService.info("Rename failed because extension was installed by another source. So ignoring renaming.", e.id);
          try {
            await this.fileService.del(n, {
              recursive: !0
            });
          } catch {}
        } else throw this.logService.info(`Rename failed because of ${q(l)}. Deleted from extracted location`, n), l;
      }
      this._onExtract.fire(o);
    } catch (a) {
      try {
        await this.fileService.del(n, {
          recursive: !0
        });
      } catch {}
      throw a;
    }
    return this.scanLocalExtension(o, 1);
  }
  async scanMetadata(e, t) {
    return (await this.getScannedExtension(e, t))?.metadata;
  }
  async getScannedExtension(e, t) {
    return (await this.extensionsProfileScannerService.scanProfileExtensions(t)).find(r => X(r.identifier, e.identifier));
  }
  async updateMetadata(e, t, i) {
    try {
      await this.extensionsProfileScannerService.updateMetadata([[e, t]], i);
    } catch (r) {
      throw be(r, "UpdateMetadata");
    }
    return this.scanLocalExtension(e.location, e.type, i);
  }
  async setExtensionsForRemoval(...e) {
    const t = [];
    for (const r of e) (await this.fileService.exists(r.location)) && t.push(r);
    const i = t.map(r => pt.create(r));
    await this.withRemovedExtensions(r => i.forEach(s => {
      r[s.toString()] = !0, this.logService.info("Marked extension as removed", s.toString());
    }));
  }
  async unsetExtensionsForRemoval(...e) {
    try {
      const t = [];
      return await this.withRemovedExtensions(i => e.forEach(r => {
        i[r.toString()] ? (t.push(!0), delete i[r.toString()]) : t.push(!1);
      })), t;
    } catch (t) {
      throw be(t, "UnsetRemoved");
    }
  }
  async deleteExtension(e, t) {
    this.uriIdentityService.extUri.isEqualOrParent(e.location, this.extensionsScannerService.userExtensionsLocation) && (await this.deleteExtensionFromLocation(e.identifier.id, e.location, t), await this.unsetExtensionsForRemoval(pt.create(e)));
  }
  async copyExtension(e, t, i, r) {
    const s = await this.getScannedExtension(e, t),
      n = await this.getScannedExtension(e, i);
    if (r = {
      ...s?.metadata,
      ...r
    }, n) {
      if (this.uriIdentityService.extUri.isEqual(n.location, e.location)) await this.extensionsProfileScannerService.updateMetadata([[e, {
        ...n.metadata,
        ...r
      }]], i);else {
        const o = await this.scanLocalExtension(n.location, e.type, i);
        await this.extensionsProfileScannerService.removeExtensionsFromProfile([o.identifier], i), await this.extensionsProfileScannerService.addExtensionsToProfile([[e, {
          ...n.metadata,
          ...r
        }]], i);
      }
    } else await this.extensionsProfileScannerService.addExtensionsToProfile([[e, r]], i);
    return this.scanLocalExtension(e.location, e.type, i);
  }
  async copyExtensions(e, t, i) {
    const r = await this.scanExtensions(1, e, i),
      s = await Promise.all(r.filter(n => !n.isApplicationScoped).map(async n => [n, await this.scanMetadata(n, e)]));
    await this.extensionsProfileScannerService.addExtensionsToProfile(s, t);
  }
  async deleteExtensionFromLocation(e, t, i) {
    this.logService.trace(`Deleting ${i} extension from disk`, e, t.fsPath);
    const r = this.uriIdentityService.extUri.joinPath(this.uriIdentityService.extUri.dirname(t), `${this.uriIdentityService.extUri.basename(t)}.${cr(dt()).toString(16)}${Ga}`);
    await this.rename(t.fsPath, r.fsPath), await this.fileService.del(r, {
      recursive: !0
    }), this.logService.info(`Deleted ${i} extension from disk`, e, t.fsPath);
  }
  withRemovedExtensions(e) {
    return this.obsoleteFileLimiter.queue(async () => {
      let t;
      try {
        t = (await this.fileService.readFile(this.obsoletedResource, "utf8")).value.toString();
      } catch (r) {
        if (Ge(r) !== 1) throw r;
      }
      let i = {};
      if (t) try {
        i = JSON.parse(t);
      } catch {}
      if (e) if (e(i), Object.keys(i).length) await this.fileService.writeFile(this.obsoletedResource, $.fromString(JSON.stringify(i)));else try {
        await this.fileService.del(this.obsoletedResource);
      } catch (r) {
        if (Ge(r) !== 1) throw r;
      }
      return i;
    });
  }
  async rename(e, t) {
    try {
      await de.rename(e, t, 120 * 1e3);
    } catch (i) {
      throw be(i, "Rename");
    }
  }
  async scanLocalExtension(e, t, i) {
    try {
      if (i) {
        const s = (await this.extensionsScannerService.scanUserExtensions({
          profileLocation: i
        })).find(n => this.uriIdentityService.extUri.isEqual(n.location, e));
        if (s) return await this.toLocalExtension(s);
      } else {
        const r = await this.extensionsScannerService.scanExistingExtension(e, t, {
          includeInvalid: !0
        });
        if (r) return await this.toLocalExtension(r);
      }
      throw new _e(m(1992, null, e.path), "ScanningExtension");
    } catch (r) {
      throw be(r, "ScanningExtension");
    }
  }
  async toLocalExtension(e) {
    let t;
    try {
      t = await this.fileService.resolve(e.location);
    } catch {}
    let i, r;
    return t?.children && (i = t.children.find(({
      name: s
    }) => /^readme(\.txt|\.md|)$/i.test(s))?.resource, r = t.children.find(({
      name: s
    }) => /^changelog(\.txt|\.md|)$/i.test(s))?.resource), {
      identifier: e.identifier,
      type: e.type,
      isBuiltin: e.isBuiltin || !!e.metadata?.isBuiltin,
      location: e.location,
      manifest: e.manifest,
      targetPlatform: e.targetPlatform,
      validations: e.validations,
      isValid: e.isValid,
      readmeUrl: i,
      changelogUrl: r,
      publisherDisplayName: e.metadata?.publisherDisplayName,
      publisherId: e.metadata?.publisherId || null,
      isApplicationScoped: !!e.metadata?.isApplicationScoped,
      isMachineScoped: !!e.metadata?.isMachineScoped,
      isPreReleaseVersion: !!e.metadata?.isPreReleaseVersion,
      hasPreReleaseVersion: !!e.metadata?.hasPreReleaseVersion,
      preRelease: e.preRelease,
      installedTimestamp: e.metadata?.installedTimestamp,
      updated: !!e.metadata?.updated,
      pinned: !!e.metadata?.pinned,
      private: !!e.metadata?.private,
      isWorkspaceScoped: !1,
      source: e.metadata?.source ?? (e.identifier.uuid ? "gallery" : "vsix"),
      size: e.metadata?.size ?? 0
    };
  }
  async initializeExtensionSize() {
    const e = await this.extensionsScannerService.scanAllUserExtensions();
    await Promise.all(e.map(async t => {
      if (Xd(t.metadata?.installedTimestamp) && _t(t.metadata?.size)) {
        const i = await ua(t.location, this.fileService);
        await this.extensionsScannerService.updateManifestMetadata(t.location, {
          size: i
        });
      }
    }));
  }
  async deleteExtensionsMarkedForRemoval() {
    let e;
    try {
      e = await this.withRemovedExtensions();
    } catch (s) {
      throw be(s, "ReadRemoved");
    }
    if (Object.keys(e).length === 0) {
      this.logService.debug("No extensions are marked as removed.");
      return;
    }
    this.logService.debug("Deleting extensions marked as removed:", Object.keys(e));
    const t = await this.scanAllUserExtensions(),
      i = new Set();
    for (const s of t) e[pt.create(s).toString()] || i.add(s.identifier.id.toLowerCase());
    try {
      const s = _h(t, n => n.identifier);
      await ht.settled(s.map(async n => {
        const o = n.sort((a, l) => xh(a.manifest.version, l.manifest.version))[0];
        i.has(o.identifier.id.toLowerCase()) || (await this.beforeRemovingExtension(o));
      }));
    } catch (s) {
      this.logService.error(s);
    }
    const r = t.filter(s => s.installedTimestamp && e[pt.create(s).toString()]);
    await Promise.allSettled(r.map(s => this.deleteExtension(s, "marked for removal")));
  }
  async removeTemporarilyDeletedFolders() {
    this.logService.trace("ExtensionManagementService#removeTempDeleteFolders");
    let e;
    try {
      e = await this.fileService.resolve(this.extensionsScannerService.userExtensionsLocation);
    } catch (t) {
      Ge(t) !== 1 && this.logService.error(t);
      return;
    }
    if (e?.children) try {
      await Promise.allSettled(e.children.map(async t => {
        if (!(!t.isDirectory || !t.name.endsWith(Ga))) {
          this.logService.trace("Deleting the temporarily deleted folder", t.resource.toString());
          try {
            await this.fileService.del(t.resource, {
              recursive: !0
            }), this.logService.trace("Deleted the temporarily deleted folder", t.resource.toString());
          } catch (i) {
            Ge(i) !== 1 && this.logService.error(i);
          }
        }
      }));
    } catch {}
  }
};
ja = N([x(1, ke), x(2, Pn), x(3, _i), x(4, je), x(5, ii), x(6, pe)], ja);
var Ha = class extends ff {
  constructor(e, t, i, r, s, n, o, a, l, c, h, f) {
    super(), this.extensionKey = e, this.manifest = t, this.source = i, this.options = r, this.extractExtensionFn = s, this.extensionsScanner = n, this.uriIdentityService = o, this.galleryService = a, this.userDataProfilesService = l, this.extensionsScannerService = c, this.extensionsProfileScannerService = h, this.logService = f, this._operation = 2, this.identifier = this.extensionKey.identifier;
  }
  get operation() {
    return this.options.operation ?? this._operation;
  }
  get verificationStatus() {
    return this._verificationStatus;
  }
  async doRun(e) {
    const i = (await this.extensionsScanner.scanExtensions(1, this.options.profileLocation, this.options.productVersion)).find(o => X(o.identifier, this.identifier));
    i && (this._operation = 3);
    const r = {
      isApplicationScoped: this.options.isApplicationScoped || i?.isApplicationScoped,
      isMachineScoped: this.options.isMachineScoped || i?.isMachineScoped,
      isBuiltin: this.options.isBuiltin || i?.isBuiltin,
      isSystem: i?.type === 0 ? !0 : void 0,
      installedTimestamp: Date.now(),
      pinned: this.options.installGivenVersion ? !0 : this.options.pinned ?? i?.pinned,
      source: this.source instanceof k ? "vsix" : "gallery"
    };
    let s;
    if (this.source instanceof k) {
      if (i && this.extensionKey.equals(new pt(i.identifier, i.manifest.version))) try {
        await this.extensionsScanner.deleteExtension(i, "existing");
      } catch {
        throw new Error(m(1993, null, this.manifest.displayName || this.manifest.name));
      }
      const o = await this.unsetIfRemoved(this.extensionKey);
      if (o) try {
        await this.extensionsScanner.deleteExtension(o, "existing");
      } catch {
        throw new Error(m(1994, null, this.manifest.displayName || this.manifest.name));
      }
    } else {
      if (r.id = this.source.identifier.uuid, r.publisherId = this.source.publisherId, r.publisherDisplayName = this.source.publisherDisplayName, r.targetPlatform = this.source.properties.targetPlatform, r.updated = !!i, r.private = this.source.private, r.isPreReleaseVersion = this.source.properties.isPreReleaseVersion, r.hasPreReleaseVersion = i?.hasPreReleaseVersion || this.source.properties.isPreReleaseVersion, r.preRelease = It(this.options.preRelease) ? this.options.preRelease : this.options.installPreReleaseVersion || this.source.properties.isPreReleaseVersion || i?.preRelease, i && i.type !== 0 && i.manifest.version === this.source.version && !(!["undefined", "web"].includes(i.targetPlatform) && this.source.properties.targetPlatform !== "web" && i.targetPlatform !== this.source.properties.targetPlatform)) return this.extensionsScanner.updateMetadata(i, r, this.options.profileLocation);
      s = await this.unsetIfRemoved(this.extensionKey);
    }
    if (e.isCancellationRequested) throw be(new Le());
    if (!s) {
      const o = await this.extractExtensionFn(this.operation, e);
      s = o.local, this._verificationStatus = o.verificationStatus;
    }
    if (this.uriIdentityService.extUri.isEqual(this.userDataProfilesService.defaultProfile.extensionsResource, this.options.profileLocation)) try {
      await this.extensionsScannerService.initializeDefaultProfileExtensions();
    } catch (o) {
      throw be(o, "IntializeDefaultProfile");
    }
    if (e.isCancellationRequested) throw be(new Le());
    try {
      await this.extensionsProfileScannerService.addExtensionsToProfile([[s, r]], this.options.profileLocation, !s.isValid);
    } catch (o) {
      throw be(o, "AddToProfile");
    }
    const n = await this.extensionsScanner.scanLocalExtension(s.location, 1, this.options.profileLocation);
    if (!n) throw new _e("Cannot find the installed extension", "InstalledExtensionNotFound");
    return this.source instanceof k && this.updateMetadata(s, e), n;
  }
  async unsetIfRemoved(e) {
    const [t] = await this.extensionsScanner.unsetExtensionsForRemoval(e);
    if (t) return this.logService.info("Removed the extension from removed list:", e.id), (await this.extensionsScanner.scanAllUserExtensions()).find(r => pt.create(r).equals(e));
  }
  async updateMetadata(e, t) {
    try {
      let [i] = await this.galleryService.getExtensions([{
        id: e.identifier.id,
        version: e.manifest.version
      }], t);
      if (i || ([i] = await this.galleryService.getExtensions([{
        id: e.identifier.id
      }], t)), i) {
        const r = {
          id: i.identifier.uuid,
          publisherDisplayName: i.publisherDisplayName,
          publisherId: i.publisherId,
          isPreReleaseVersion: i.properties.isPreReleaseVersion,
          hasPreReleaseVersion: e.hasPreReleaseVersion || i.properties.isPreReleaseVersion,
          preRelease: i.properties.isPreReleaseVersion || this.options.installPreReleaseVersion
        };
        await this.extensionsScanner.updateMetadata(e, r, this.options.profileLocation);
      }
    } catch {}
  }
};
Ha = N([x(6, je), x(7, yi), x(8, Dt), x(9, Pn), x(10, _i), x(11, pe)], Ha);
var O4 = class extends ff {
  constructor(e, t, i) {
    super(), this.extension = e, this.options = t, this.extensionsProfileScannerService = i;
  }
  doRun(e) {
    return this.extensionsProfileScannerService.removeExtensionsFromProfile([this.extension.identifier], this.options.profileLocation);
  }
};
b();
var Xa = class extends qv {
  constructor(e, t, i, r, s, n, o, a) {
    super(k.file(s.builtinExtensionsPath), k.file(s.extensionsPath), s.userHome, e.defaultProfile, e, t, i, r, s, n, o, a);
  }
};
Xa = N([x(0, Dt), x(1, _i), x(2, ke), x(3, pe), x(4, St), x(5, ot), x(6, je), x(7, js)], Xa), b(), b();
async function df(e, t, i, r, s, n) {
  let o;
  try {
    await U4(e, t, i, r, s, n);
  } catch (a) {
    o = a;
  } finally {
    o && s.errorTransformer && (o = s.errorTransformer(o)), typeof o < "u" && i.error(o), i.end();
  }
}
async function U4(e, t, i, r, s, n) {
  Qa(n);
  const o = await e.open(t, {
    create: !1
  });
  try {
    Qa(n);
    let a = 0,
      l = 0,
      c = s && typeof s.length == "number" ? s.length : void 0,
      h = $.alloc(Math.min(s.bufferSize, typeof c == "number" ? c : s.bufferSize)),
      f = s && typeof s.position == "number" ? s.position : 0,
      d = 0;
    do l = await e.read(o, f, h.buffer, d, h.byteLength - d), f += l, d += l, a += l, typeof c == "number" && (c -= l), d === h.byteLength && (await i.write(r(h)), h = $.alloc(Math.min(s.bufferSize, typeof c == "number" ? c : s.bufferSize)), d = 0); while (l > 0 && (typeof c != "number" || c > 0) && Qa(n) && N4(a, s));
    if (d > 0) {
      let p = d;
      typeof c == "number" && (p = Math.min(d, c)), i.write(r(h.slice(0, p)));
    }
  } catch (a) {
    throw Mi(a);
  } finally {
    await e.close(o);
  }
}
function Qa(e) {
  if (e.isCancellationRequested) throw $l();
  return !0;
}
function N4(e, t) {
  if (typeof t?.limits?.size == "number" && e > t.limits.size) throw Vt(m(2057, null), Fe.FileTooLarge);
  return !0;
}
b();
function F4(e) {
  return (e.scheme === "file" || e.scheme === "vscode-remote") && e.path.endsWith(".mdc");
}