function Q7_(e, t) {
  return Ae.from({
    scheme: t.urlProtocol,
    authority: IUn,
    path: e.startsWith("/") ? e : `/${e}`
  });
}
function bBo(e) {
  return e.authority === IUn || new RegExp(`^${yBo}`).test(e.authority);
}
var Z_,
  Tye,
  IUn,
  yBo,
  FYt,
  cZh,
  SBo,
  a2e,
  kBo,
  ucr,
  dcr,
  lZh,
  c2e,
  py = W({
    "userDataProfile.js"() {
      "use strict";

      I(), ut(), nt(), dn(), Qt(), hh(), Si(), Z_ = vn("IUserDataProfileService"), Tye = vn("IUserDataProfileManagementService"), IUn = "profile", yBo = "profile-", FYt = vn("IUserDataProfileImportExportService"), cZh = Fi("defaultProfile-icon", Oe.settings, k(13335, null)), SBo = De(13337, "Profiles"), a2e = {
        ...SBo
      }, kBo = "code-profile", ucr = [{
        name: k(13336, null),
        extensions: [kBo]
      }], dcr = new Mt("currentProfile", ""), lZh = new Mt("isCurrentProfileTransient", !1), c2e = new Mt("hasProfiles", !1);
    }
  }),
  vrt,
  hcr,
  ZTt = W({
    "keybindingEditing.js"() {
      "use strict";

      I(), ut(), gn(), YE(), bu(), T7e(), we(), hR(), rr(), vf(), jl(), dn(), Wi(), nt(), Dg(), Mn(), py(), vrt = vn("keybindingEditingService"), hcr = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.textModelResolverService = e, this.textFileService = t, this.fileService = n, this.userDataProfileService = i, this.queue = new qre();
        }
        addKeybinding(e, t, n) {
          return this.queue.queue(() => this.doEditKeybinding(e, t, n, !0));
        }
        addKeybindingRule(e, t, n) {
          return this.queue.queue(async () => {
            const i = await this.resolveAndValidate(),
              r = i.object.textEditorModel,
              s = this.asObject(t, e, n, !1),
              {
                tabSize: o,
                insertSpaces: a
              } = r.getOptions(),
              c = r.getEOL();
            this.applyEditsToBuffer(Yq(r.getValue(), [-1], s, {
              tabSize: o,
              insertSpaces: a,
              eol: c
            })[0], r);
            try {
              return await this.save();
            } finally {
              i.dispose();
            }
          });
        }
        editKeybinding(e, t, n) {
          return this.queue.queue(() => this.doEditKeybinding(e, t, n, !1));
        }
        resetKeybinding(e) {
          return this.queue.queue(() => this.doResetKeybinding(e));
        }
        removeKeybinding(e) {
          return this.queue.queue(() => this.doRemoveKeybinding(e));
        }
        async doEditKeybinding(e, t, n, i) {
          const r = await this.resolveAndValidate(),
            s = r.object.textEditorModel;
          if (i) this.updateKeybinding(e, t, n, s, -1);else {
            const o = jk(s.getValue()),
              a = this.findUserKeybindingEntryIndex(e, o);
            this.updateKeybinding(e, t, n, s, a), e.isDefault && e.resolvedKeybinding && this.removeDefaultKeybinding(e, s);
          }
          try {
            await this.save();
          } finally {
            r.dispose();
          }
        }
        async doRemoveKeybinding(e) {
          const t = await this.resolveAndValidate(),
            n = t.object.textEditorModel;
          e.isDefault ? this.removeDefaultKeybinding(e, n) : this.removeUserKeybinding(e, n);
          try {
            return await this.save();
          } finally {
            t.dispose();
          }
        }
        async doResetKeybinding(e) {
          const t = await this.resolveAndValidate(),
            n = t.object.textEditorModel;
          e.isDefault || (this.removeUserKeybinding(e, n), this.removeUnassignedDefaultKeybinding(e, n));
          try {
            return await this.save();
          } finally {
            t.dispose();
          }
        }
        save() {
          return this.textFileService.save(this.userDataProfileService.currentProfile.keybindingsResource);
        }
        updateKeybinding(e, t, n, i, r) {
          const {
              tabSize: s,
              insertSpaces: o
            } = i.getOptions(),
            a = i.getEOL();
          if (r !== -1) {
            this.applyEditsToBuffer(Yq(i.getValue(), [r, "key"], t, {
              tabSize: s,
              insertSpaces: o,
              eol: a
            })[0], i);
            const c = Yq(i.getValue(), [r, "when"], n, {
              tabSize: s,
              insertSpaces: o,
              eol: a
            });
            c.length > 0 && this.applyEditsToBuffer(c[0], i);
          } else this.applyEditsToBuffer(Yq(i.getValue(), [-1], this.asObject(t, e.command, n, !1), {
            tabSize: s,
            insertSpaces: o,
            eol: a
          })[0], i);
        }
        removeUserKeybinding(e, t) {
          const {
              tabSize: n,
              insertSpaces: i
            } = t.getOptions(),
            r = t.getEOL(),
            s = jk(t.getValue()),
            o = this.findUserKeybindingEntryIndex(e, s);
          o !== -1 && this.applyEditsToBuffer(Yq(t.getValue(), [o], void 0, {
            tabSize: n,
            insertSpaces: i,
            eol: r
          })[0], t);
        }
        removeDefaultKeybinding(e, t) {
          const {
              tabSize: n,
              insertSpaces: i
            } = t.getOptions(),
            r = t.getEOL(),
            s = e.resolvedKeybinding ? e.resolvedKeybinding.getUserSettingsLabel() : null;
          if (s) {
            const o = this.asObject(s, e.command, e.when ? e.when.serialize() : void 0, !0);
            jk(t.getValue()).every(c => !this.areSame(c, o)) && this.applyEditsToBuffer(Yq(t.getValue(), [-1], o, {
              tabSize: n,
              insertSpaces: i,
              eol: r
            })[0], t);
          }
        }
        removeUnassignedDefaultKeybinding(e, t) {
          const {
              tabSize: n,
              insertSpaces: i
            } = t.getOptions(),
            r = t.getEOL(),
            s = jk(t.getValue()),
            o = this.findUnassignedDefaultKeybindingEntryIndex(e, s).reverse();
          for (const a of o) this.applyEditsToBuffer(Yq(t.getValue(), [a], void 0, {
            tabSize: n,
            insertSpaces: i,
            eol: r
          })[0], t);
        }
        findUserKeybindingEntryIndex(e, t) {
          for (let n = 0; n < t.length; n++) {
            const i = t[n];
            if (i.command === e.command) {
              if (!i.when && !e.when) return n;
              if (i.when && e.when) {
                const r = he.deserialize(i.when);
                if (r && r.serialize() === e.when.serialize()) return n;
              }
            }
          }
          return -1;
        }
        findUnassignedDefaultKeybindingEntryIndex(e, t) {
          const n = [];
          for (let i = 0; i < t.length; i++) t[i].command === `-${e.command}` && n.push(i);
          return n;
        }
        asObject(e, t, n, i) {
          const r = {
            key: e
          };
          return t && (r.command = i ? `-${t}` : t), n && (r.when = n), r;
        }
        areSame(e, t) {
          if (e.command !== t.command || e.key !== t.key) return !1;
          const n = he.deserialize(e.when),
            i = he.deserialize(t.when);
          return !(n && !i || !n && i || n && i && !n.equals(i) || !Wd(e.args, t.args));
        }
        applyEditsToBuffer(e, t) {
          const n = t.getPositionAt(e.offset),
            i = t.getPositionAt(e.offset + e.length),
            r = new _t(n.lineNumber, n.column, i.lineNumber, i.column),
            o = t.getValueInRange(r) ? Iv.replace(r, e.content) : Iv.insert(n, e.content);
          t.pushEditOperations([new Ja(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []);
        }
        async resolveModelReference() {
          return (await this.fileService.exists(this.userDataProfileService.currentProfile.keybindingsResource)) || (await this.textFileService.write(this.userDataProfileService.currentProfile.keybindingsResource, this.getEmptyContent(), {
            encoding: "utf8"
          })), this.textModelResolverService.createModelReference(this.userDataProfileService.currentProfile.keybindingsResource);
        }
        async resolveAndValidate() {
          if (this.textFileService.isDirty(this.userDataProfileService.currentProfile.keybindingsResource)) throw new Error(k(12875, null));
          const e = await this.resolveModelReference(),
            t = e.object.textEditorModel,
            n = t.getEOL();
          if (t.getValue()) {
            const i = this.parse(t);
            if (i.parseErrors.length) throw e.dispose(), new Error(k(12876, null));
            if (i.result) {
              if (!Array.isArray(i.result)) throw e.dispose(), new Error(k(12877, null));
            } else {
              const r = n + "[]";
              this.applyEditsToBuffer({
                content: r,
                length: r.length,
                offset: t.getValueLength()
              }, t);
            }
          } else {
            const i = this.getEmptyContent();
            this.applyEditsToBuffer({
              content: i,
              length: i.length,
              offset: 0
            }, t);
          }
          return e;
        }
        parse(e) {
          const t = [];
          return {
            result: jk(e.getValue(), t, {
              allowTrailingComma: !0,
              allowEmptyContent: !0
            }),
            parseErrors: t
          };
        }
        getEmptyContent() {
          return "// " + k(12878, null) + `
[
]`;
        }
      }, hcr = re([C(0, wc), C(1, tm), C(2, Mi), C(3, Z_)], hcr), un(vrt, hcr, 1);
    }
  }),
  wBo,
  CBo,
  TBo = W({
    "lexicalReducerService.js"() {
      "use strict";

      I(), nt(), wBo = (e => (e.FocusTask = "BasicLexicalReducerFocusTask", e))(wBo || {}), CBo = vn("lexicalReducerService");
    }
  }),
  UC,
  Gx = W({
    "panecomposite.js"() {
      "use strict";

      I(), nt(), UC = vn("paneCompositePartService");
    }
  }),
  xUn,
  pcr,
  mcr = W({
    "updateNotificationService.js"() {
      "use strict";

      I(), we(), nt(), Yy(), sd(), Vn(), xUn = vn("updateNotificationService"), pcr = class extends Ee {
        constructor(e) {
          super(), this.storageService = e, this.showing = this._register(new vv(!1)), this.version = this._register(new vv(void 0)), this.shouldShowReleaseNotes = this._register(new vv(!1)), this.lastUpdateHiddenTimeInUnixSeconds = this._register(Rh(this.storageService, "lastUpdateHiddenTimeInUnixSeconds")), this.lastUpdateHiddenVersion = this._register(Rh(this.storageService, "lastUpdateHiddenVersion")), this.lastPromptTime = this._register(Rh(this.storageService, "updatePromptLastPromptTime")), this.promptsShownForVersion = this._register(Rh(this.storageService, "updatePromptPromptsShownForVersion")), this.promptsShownToday = this._register(Rh(this.storageService, "updatePromptPromptsShownToday")), this.promptsShownTodayDate = this._register(Rh(this.storageService, "updatePromptPromptsShownTodayDate")), this.snoozedUntilTime = this._register(Rh(this.storageService, "updatePromptSnoozedUntilTime")), this.forceUpdate = this._register(Rh(this.storageService, "updatePromptForceUpdate"));
        }
        setShowing(e) {
          this.showing.value !== e && this.showing.change(e);
        }
        setVersion(e) {
          this.version.value !== e && this.version.change(e);
        }
        setShouldShowReleaseNotes(e) {
          this.shouldShowReleaseNotes.value !== e && this.shouldShowReleaseNotes.change(e);
        }
        recordPromptShown(e) {
          const t = Date.now(),
            n = new Date().toISOString().slice(0, 10);
          this.promptsShownTodayDate.get() !== n && (this.promptsShownTodayDate.set(n, void 0), this.promptsShownToday.set(0, void 0)), this.lastPromptTime.set(t, void 0), this.promptsShownToday.set(this.promptsShownToday.get() + 1, void 0);
          const i = {
            ...this.promptsShownForVersion.get()
          };
          i[e] = (i[e] || 0) + 1, this.promptsShownForVersion.set(i, void 0);
        }
        setSnooze(e) {
          const t = Date.now() + e * 60 * 60 * 1e3;
          this.snoozedUntilTime.set(t, void 0);
        }
        clearSnooze() {
          this.snoozedUntilTime.set(0, void 0);
        }
        shouldShowPrompt(e, t) {
          const n = Date.now(),
            i = new Date().toISOString().slice(0, 10);
          this.promptsShownTodayDate.get() !== i && (this.promptsShownTodayDate.set(i, void 0), this.promptsShownToday.set(0, void 0));
          const r = this.snoozedUntilTime.get();
          if (r > 0 && n < r) return !1;
          const s = this.lastPromptTime.get();
          return !(s > 0 && (n - s) / 36e5 < e.min_hours_between_prompts || (this.promptsShownForVersion.get()[t] || 0) >= e.max_prompts_per_version || this.promptsShownToday.get() >= e.max_prompts_per_day);
        }
        setForceUpdate(e) {
          this.forceUpdate.set(e, void 0);
        }
        cleanupOldVersionEntries(e) {
          const t = this.promptsShownForVersion.get();
          if (!t || typeof t != "object") return;
          const n = a => a.split(".").map(c => {
              const l = parseInt(c, 10);
              return Number.isNaN(l) ? 0 : l;
            }),
            i = n(e),
            r = (a, c) => {
              for (let l = 0; l < Math.max(a.length, c.length); l++) {
                const u = a[l] ?? 0,
                  h = c[l] ?? 0;
                if (u < h) return !0;
                if (u > h) return !1;
              }
              return !1;
            },
            s = {};
          let o = !1;
          for (const [a, c] of Object.entries(t)) {
            const l = n(a);
            !r(l, i) && a !== e ? s[a] = c : o = !0;
          }
          o && this.promptsShownForVersion.set(s, void 0);
        }
      }, pcr = re([C(0, _n)], pcr);
    }
  }),
  bae,
  l2e = W({
    "workspaceEditing.js"() {
      "use strict";

      I(), nt(), bae = vn("workspaceEditingService");
    }
  }),
  vT,
  EBo,
  BN = W({
    "backgroundComposer.js"() {
      "use strict";

      I(), nt(), vT = vn("backgroundComposerService"), EBo = e => {
        let t = e.trim();
        return t.startsWith("https://") && (t = t.substring(8)), t.startsWith("http://") && (t = t.substring(7)), t.startsWith("ssh://") && (t = t.substring(6).replace(/:(?!\/)/, "/")), t.includes("@") && (t = t.split("@")[1].replace(/:(?!\/)/, "/")), t.endsWith(".git") && (t = t.substring(0, t.length - 4)), t;
      };
    }
  });
function J7_(e) {
  const t = [];
  let n = 0;
  const i = new tms(e);
  for (; i.pos < i.len;) {
    const o = i.pos,
      [a, c] = i.tag();
    i.skip(c, a), a !== dZh && (t.push([o, i.pos]), n += i.pos - o);
  }
  if (n === e.byteLength) return e;
  const r = new Uint8Array(n);
  let s = 0;
  for (const [o, a] of t) r.set(e.subarray(o, a), s), s += a - o;
  return r;
}
var gcr,
  BYt,
  uZh,
  dZh,
  _rt,
  IBo = W({
    "backgroundComposerCachedDetailsStorageService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), Vn(), fv(), gn(), Su(), Rp(), yi(), gcr = vn("backgroundComposerCachedDetailsStorageService"), BYt = "bcCachedDetails", uZh = 10, dZh = Pjt.fields.findJsonName("detailedDiff")?.no, _rt = class extends Ee {
        constructor(e) {
          super(), this._storageService = e, this._storeGenerations = new Map();
        }
        _bumpStoreGeneration(e) {
          const t = (this._storeGenerations.get(e) ?? 0) + 1;
          return this._storeGenerations.set(e, t), t;
        }
        async storeCachedDetails(e, t) {
          if (!e) throw new Error("[backgroundComposer] bcId is undefined");
          const n = this._bumpStoreGeneration(e);
          try {
            const i = new Pjt({
                diffChangesHash: t.diffChangesHash ?? "",
                detailedDiff: t.detailedDiff ? new Hue(t.detailedDiff) : void 0,
                bc: t.bc
              }),
              r = await this._encodeInSlices(i);
            if (await this._pendingClearAll, this._storeGenerations.get(e) !== n) return;
            await this._storageService.cursorDiskKVSetBinary(`${BYt}:${e}`, r);
          } catch (i) {
            console.error("[backgroundComposer] Failed to store cached details as binary, skipping cache write", i);
          }
        }
        async _encodeInSlices(e) {
          const t = e.detailedDiff,
            n = t?.diff,
            i = n?.diffs ?? [];
          if (!t || !n || i.length <= 1) return e.toBinary();
          const r = [];
          let s = 0;
          const o = p => {
              r.push(p), s += p.byteLength;
            },
            a = new Pjt();
          a.diffChangesHash = e.diffChangesHash, a.bc = e.bc, a.detailedDiff = new Hue(t), a.detailedDiff.diff = new B5({
            diffType: n.diffType,
            fileContentsOmitted: n.fileContentsOmitted
          }), o(a.toBinary());
          const c = new Pjt();
          c.detailedDiff = new Hue(), c.detailedDiff.diff = new B5();
          let l = performance.now();
          for (const p of i) performance.now() - l > uZh && (await $l(0), l = performance.now()), c.detailedDiff.diff.diffs = [p], o(c.toBinary());
          const u = new Uint8Array(s);
          let h = 0;
          for (const p of r) u.set(p, h), h += p.byteLength;
          return u;
        }
        async getCachedDetails(e, t) {
          if (!e) throw new Error("[backgroundComposer] bcId is undefined");
          try {
            const n = await this._storageService.cursorDiskKVGetBinary(`${BYt}:${e}`);
            if (n) return this._readBinaryFormat(n, t?.skipDetailedDiff);
          } catch (n) {
            console.error("[backgroundComposer] Failed to read binary cached details", n);
          }
          try {
            const n = await this._storageService.cursorDiskKVGet(`${BYt}:${e}`);
            if (n) return this._readLegacyJsonFormat(n, t?.skipDetailedDiff);
          } catch (n) {
            console.error("[backgroundComposer] Failed to read legacy cached details", n);
          }
        }
        _readBinaryFormat(e, t) {
          const n = Pjt.fromBinary(t ? J7_(e) : e);
          return {
            bc: n.bc,
            detailedDiff: n.detailedDiff ? {
              ...n.detailedDiff
            } : void 0,
            diffChangesHash: n.diffChangesHash || void 0
          };
        }
        _readLegacyJsonFormat(e, t) {
          const n = JSON.parse(e),
            i = n.bc ? new kCt().fromJsonString(n.bc, {
              ignoreUnknownFields: !0
            }) : void 0,
            r = n.detailedDiff && !t ? {
              ...Hue.fromJsonString(n.detailedDiff, {
                ignoreUnknownFields: !0
              })
            } : void 0;
          return {
            ...n,
            bc: i,
            detailedDiff: r
          };
        }
        async deleteCachedDetails(e) {
          if (!e) throw new Error("[backgroundComposer] bcId is undefined");
          this._bumpStoreGeneration(e), await this._storageService.cursorDiskKVSet(`${BYt}:${e}`, void 0);
        }
        async clearAll() {
          for (const t of this._storeGenerations.keys()) this._bumpStoreGeneration(t);
          const e = this._storageService.cursorDiskKVClearPrefix(`${BYt}:`).catch(t => {
            console.error("[backgroundComposer] Failed to clear cached details", t);
          });
          this._pendingClearAll = e;
          try {
            await e;
          } finally {
            this._pendingClearAll === e && (this._pendingClearAll = void 0);
          }
        }
      }, re([Zs("BackgroundComposerCachedDetailsStorageService.storeCachedDetails")], _rt.prototype, "storeCachedDetails", null), re([Zs("BackgroundComposerCachedDetailsStorageService.getCachedDetails")], _rt.prototype, "getCachedDetails", null), re([Zs("BackgroundComposerCachedDetailsStorageService.deleteCachedDetails")], _rt.prototype, "deleteCachedDetails", null), re([Zs("BackgroundComposerCachedDetailsStorageService.clearAll")], _rt.prototype, "clearAll", null), _rt = re([C(0, _n)], _rt), un(gcr, _rt, 2);
    }
  });
function xBo(e) {
  const t = e.lastIndexOf("."),
    n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return t === -1 || t < n ? "" : e.slice(t + 1);
}
function e$_(e) {
  try {
    let t = e;
    return e.includes("@") && !e.startsWith("http") && (e.startsWith("ssh://") || (t = e.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3"))), new URL(t);
  } catch {
    return null;
  }
}
function fcr(e) {
  if (!e) return;
  const t = e.replace("https///", "https://").replace("http///", "http://");
  if (t.startsWith("gitlab-remote://")) try {
    const l = new URL(t).searchParams.get("project");
    if (l) return l.includes("/") ? l : void 0;
  } catch {}
  const n = e$_(t);
  if (!n) return;
  const i = n.hostname.toLowerCase(),
    r = n.pathname.split("/").filter(c => c.length > 0);
  if (r.length > 0 && r[r.length - 1].endsWith(".git") && (r[r.length - 1] = r[r.length - 1].slice(0, -4)), i === "dev.azure.com" || i === "ssh.dev.azure.com" || i.endsWith(".visualstudio.com")) {
    const c = [...r];
    i === "ssh.dev.azure.com" && c.length > 0 && c[0].toLowerCase() === "v3" && c.shift();
    const l = c.filter(u => u.toLowerCase() !== "_git");
    return l.length >= 1 ? l.join("/") : void 0;
  }
  if (i.includes("github") || i.endsWith(".ghe.com")) return r.length >= 2 ? r.slice(0, 2).join("/") : void 0;
  if (i.includes("gitlab")) return r.length >= 1 ? r.join("/") : void 0;
  if (i.includes("bitbucket") || i.includes("stash")) return r.length >= 3 && r[0].toLowerCase() === "scm" ? r.slice(1, 3).join("/") : r.length >= 2 ? r.slice(0, 2).join("/") : void 0;
  const o = i.includes("gerrit"),
    a = r.length > 0 && r[0].toLowerCase() === "gerrit";
  if (o || a) {
    const c = [...r];
    return a && c.shift(), c.length > 0 && c[0].toLowerCase() === "a" && c.shift(), c.length >= 1 ? c.join("/") : void 0;
  }
  if (r.length >= 2) return r.slice(0, 2).join("/");
}
var vcr = W({
  "git-repo-utils.ts"() {
    "use strict";

    I();
  }
});
function QTt(e, t) {
  let n = e;
  const i = t.startsWith(".") ? t.toLowerCase() : `.${t.toLowerCase()}`;
  return n = n.trim(), (i === ".js" || i === ".ts" || i === ".jsx" || i === ".tsx") && (n = n.replace(/\(\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\)\s*=>/g, "$1=>"), n = n.replace(/\$\{\s*([^}]+)\s*\}/g, "${$1}")), i === ".py" && (n = n.replace(/'''/g, '"'), n = n.replace(/"""/g, '"'), n = n.replace(/f"/g, '"'), n = n.replace(/f'/g, '"'), n = n.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(?![=])/g, "$1=")), i === ".rb" && (n = n.replace(/:\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=>/g, "$1:"), n = n.replace(/#\{\s*([^}]+)\s*\}/g, "#{$1}")), n = n.replace(/\s+/g, ""), n = n.replace(/'/g, '"'), (i === ".js" || i === ".ts" || i === ".jsx" || i === ".tsx") && (n = n.replace(/`/g, '"')), n = n.replace(/;/g, ""), n = n.replace(/,/g, ""), n;
}
var UYt = W({
    "line-normalizer.ts"() {
      "use strict";

      I();
    }
  }),
  _pe,
  JTt = W({
    "murmurhash.ts"() {
      "use strict";

      I(), _pe = class {
        static hash(e, t) {
          let n, i, r, a, c;
          n = e.length & 3;
          const l = e.length - n;
          for (i = t, c = 0; c < l;) a = e.charCodeAt(c) & 255 | (e.charCodeAt(++c) & 255) << 8 | (e.charCodeAt(++c) & 255) << 16 | (e.charCodeAt(++c) & 255) << 24, ++c, a = ((a & 65535) * 3432918353 + (((a >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, a = a << 15 | a >>> 17, a = ((a & 65535) * 461845907 + (((a >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, i ^= a, i = i << 13 | i >>> 19, r = ((i & 65535) * 5 + (((i >>> 16) * 5 & 65535) << 16) & 4294967295) >>> 0, i = (r & 65535) + 27492 + (((r >>> 16) + 58964 & 65535) << 16) >>> 0;
          return a = 0, n >= 3 && (a ^= (e.charCodeAt(c + 2) & 255) << 16), n >= 2 && (a ^= (e.charCodeAt(c + 1) & 255) << 8), n >= 1 && (a ^= e.charCodeAt(c) & 255, a = ((a & 65535) * 3432918353 + (((a >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, a = a << 15 | a >>> 17, a = ((a & 65535) * 461845907 + (((a >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, i ^= a), i ^= e.length, i ^= i >>> 16, i = ((i & 65535) * 2246822507 + (((i >>> 16) * 2246822507 & 65535) << 16) & 4294967295) >>> 0, i ^= i >>> 13, i = ((i & 65535) * 3266489909 + (((i >>> 16) * 3266489909 & 65535) << 16) & 4294967295) >>> 0, i ^= i >>> 16, (i >>> 0).toString(16);
        }
      };
    }
  }),
  $Yt = W({
    "types.ts"() {
      "use strict";

      I();
    }
  });
function t$_(e, t = {}) {
  const {
      conversationId: n,
      model: i
    } = t,
    r = [];
  for (const s of e) {
    const o = s.to || s.from || "";
    if (!o || o === "/dev/null") continue;
    const a = o.replace(/\\/g, "/"),
      c = xBo(a),
      l = {
        source: "composer",
        fileExtension: c,
        fileName: a,
        conversationId: n,
        model: i
      };
    for (const u of s.chunks || []) for (const h of u.changes || []) {
      if (h.type !== "add" && h.type !== "del" || !h.content) continue;
      const p = h.content.slice(1),
        g = p.trim() === "";
      if (!g && hZh.includes(h.content.trim()) || g) continue;
      const v = _pe.hash(`${a}:${h.content}`, 0);
      r.push({
        hash: v,
        metadata: l
      });
      const b = QTt(p, c);
      if (b !== p) {
        const y = h.content.charAt(0),
          w = _pe.hash(`${a}:${y}${b}`, 0);
        r.push({
          hash: w,
          metadata: l
        });
      }
    }
  }
  return r;
}
var hZh,
  n$_ = W({
    "agent-commit-hashes.ts"() {
      "use strict";

      I(), vcr(), UYt(), JTt(), $Yt(), hZh = ["+", "-", "\\ No newline at end of file"];
    }
  });
function pZh(e, t) {
  const n = t.map(i => `${i.metadata.source}:${i.hash}`).sort();
  return _pe.hash(`${e}:${n.join(",")}`, 0);
}
var mZh = W({
    "change-id.ts"() {
      "use strict";

      I(), JTt();
    }
  }),
  i$_ = W({
    "command-filter.ts"() {
      "use strict";

      I();
    }
  }),
  r$_ = W({
    "diff-utils.ts"() {
      "use strict";

      I();
    }
  });
function s$_(e, t, n, i) {
  const r = e.split(`
`),
    s = t.split(`
`),
    o = new Map();
  for (const a of i) {
    const c = a.original.startLineNumber,
      l = a.original.endLineNumberExclusive,
      u = a.modified.startLineNumber,
      h = a.modified.endLineNumberExclusive,
      p = gZh(r, c, l),
      g = gZh(s, u, h);
    if (!(p.length === 0 || g.length === 0) && fZh(p, n) === fZh(g, n)) {
      const v = a$_(u, h).join(",");
      for (let b = c; b < l; b++) o.set(String(b), v);
    }
  }
  return o;
}
async function o$_(e, t, n, i, r, s, o) {
  const a = t.split(`
`),
    c = n.split(`
`),
    l = new Map();
  for (const [f, v] of e.entries()) {
    const b = parseInt(f, 10);
    if (Number.isNaN(b) || b < 1 || b > a.length) continue;
    const y = a[b - 1],
      w = s ? QTt(y, r) : y;
    if (!w.trim()) continue;
    const E = `${i}:+${w}`,
      x = _pe.hash(E, 0);
    l.set(x, {
      originalLineNum: b,
      newLinesStr: v
    });
  }
  const u = Array.from(l.keys());
  if (u.length === 0) return 0;
  const h = await o.getAiGeneratedBatch(u),
    p = new Set(),
    g = [];
  for (const [f, {
    newLinesStr: v
  }] of l.entries()) {
    const b = h[f];
    if (!b) continue;
    if (b.source === "tab" && b.conversationId) {
      console.warn(`[FormatDetection] Found TAB source with conversationId for hash ${f}. This may indicate a hash collision or data corruption. Skipping format propagation.`);
      continue;
    }
    const y = v.split(",").map(w => parseInt(w.trim(), 10)).filter(w => !Number.isNaN(w) && w >= 1 && w <= c.length);
    for (const w of y) {
      if (p.has(w)) continue;
      const E = c[w - 1],
        x = s ? QTt(E, r) : E;
      if (!x.trim()) continue;
      const A = `${i}:+${x}`,
        M = _pe.hash(A, 0),
        D = {
          ...b,
          fileExtension: r,
          timestamp: Date.now(),
          conversationId: b.source === "tab" ? void 0 : b.conversationId
        };
      g.push({
        hash: M,
        metadata: D
      }), p.add(w);
    }
  }
  return g.length > 0 && (await o.storeHashes(g)), g.length;
}
function gZh(e, t, n) {
  return e.slice(t - 1, n - 1);
}
function fZh(e, t) {
  return e.map(n => QTt(n, t)).filter(n => n.length > 0).join("");
}
function a$_(e, t) {
  const n = [];
  for (let i = e; i < t; i++) n.push(i);
  return n;
}
var c$_ = W({
  "format-detection.ts"() {
    "use strict";

    I(), UYt(), JTt(), $Yt();
  }
});
function vZh(e, t, n, i, r, s = {}) {
  const {
      normalizeLines: o = !0
    } = s,
    a = r.fileExtension || xBo(e),
    c = [],
    l = Date.now();
  for (const u of i) {
    for (let h = u.original.startLineNumber; h < u.original.endLineNumberExclusive; h++) {
      const p = h - 1;
      if (p < 0 || p >= t.length) continue;
      const g = t[p],
        f = o ? QTt(g, a) : g;
      if (!f.trim()) continue;
      const v = `${e}:-${f}`,
        b = _pe.hash(v, 0);
      c.push({
        hash: b,
        metadata: {
          ...r,
          fileExtension: a,
          timestamp: l
        },
        operationType: "deletion"
      });
    }
    for (let h = u.modified.startLineNumber; h < u.modified.endLineNumberExclusive; h++) {
      const p = h - 1;
      if (p < 0 || p >= n.length) continue;
      const g = n[p],
        f = o ? QTt(g, a) : g;
      if (!f.trim()) continue;
      const v = `${e}:+${f}`,
        b = _pe.hash(v, 0);
      c.push({
        hash: b,
        metadata: {
          ...r,
          fileExtension: a,
          timestamp: l
        },
        operationType: "addition"
      });
    }
  }
  return c;
}
var l$_ = W({
    "generate-hashes.ts"() {
      "use strict";

      I(), vcr(), UYt(), JTt(), $Yt();
    }
  }),
  u$_ = W({
    "hash-line.ts"() {
      "use strict";

      I(), UYt(), JTt();
    }
  });
function d$_(e, t = {}) {
  const {
      fillMissingModelFromSingleCommitModel: n = !0,
      fillMissingConversationFromSingleCommitConversation: i = !0
    } = t,
    r = h$_(e);
  for (const s of r.values()) for (const [o, a] of s.entries()) o !== "composer" && o !== "cli" || (a.additions = _Zh(a.additions), a.deletions = _Zh(a.deletions));
  if (n) {
    const s = p$_(r);
    if (s.size === 1) {
      const [o] = [...s];
      o && g$_(r, o);
    }
  }
  if (i) {
    const s = m$_(r);
    if (s.size === 1) {
      const [o] = [...s];
      o && f$_(r, o);
    }
  }
  return r;
}
function h$_(e) {
  const t = new Map();
  for (const [n, i] of e.entries()) {
    const r = new Map();
    for (const [s, o] of i.entries()) r.set(s, {
      additions: o.additions.map(a => ({
        ...a
      })),
      deletions: o.deletions.map(a => ({
        ...a
      }))
    });
    t.set(n, r);
  }
  return t;
}
function _Zh(e) {
  if (e.length <= 1) return e;
  const t = [...e].sort((r, s) => r.lineNumber - s.lineNumber),
    n = [];
  let i = 0;
  for (let r = 1; r <= t.length; r++) {
    if (!(r === t.length || t[r].lineNumber !== t[r - 1].lineNumber + 1)) continue;
    const o = t.slice(i, r),
      a = bZh(o.map(h => h.conversationId)),
      c = bZh(o.map(h => h.model)),
      l = a.size === 1 ? [...a][0] : void 0,
      u = c.size === 1 ? [...c][0] : void 0;
    for (const h of o) {
      const p = U$e(h.conversationId),
        g = U$e(h.model);
      n.push({
        ...h,
        conversationId: p ?? l,
        model: g ?? u
      });
    }
    i = r;
  }
  return n;
}
function bZh(e) {
  const t = new Set();
  for (const n of e) {
    const i = U$e(n);
    i !== void 0 && t.add(i);
  }
  return t;
}
function U$e(e) {
  if (e === void 0) return;
  const t = e.trim();
  return t.length > 0 ? t : void 0;
}
function p$_(e) {
  const t = new Set();
  for (const n of e.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) for (const s of [...r.additions, ...r.deletions]) {
    const o = U$e(s.model);
    o !== void 0 && t.add(o);
  }
  return t;
}
function m$_(e) {
  const t = new Set();
  for (const n of e.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) for (const s of [...r.additions, ...r.deletions]) {
    const o = U$e(s.conversationId);
    o !== void 0 && t.add(o);
  }
  return t;
}
function g$_(e, t) {
  for (const n of e.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) {
    for (const s of r.additions) s.model = U$e(s.model) ?? t;
    for (const s of r.deletions) s.model = U$e(s.model) ?? t;
  }
}
function f$_(e, t) {
  for (const n of e.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) {
    for (const s of r.additions) s.conversationId = U$e(s.conversationId) ?? t;
    for (const s of r.deletions) s.conversationId = U$e(s.conversationId) ?? t;
  }
}
var v$_ = W({
  "normalize-ai-line-ranges.ts"() {
    "use strict";

    I(), $Yt();
  }
});
function yZh(e) {
  const t = [];
  let n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  for (const u of e) {
    const h = _$_(u);
    t.push(h), n += h.composerLinesAdded, i += h.composerLinesDeleted, r += h.blankLinesAdded, s += h.blankLinesDeleted, o += h.linesAdded, a += h.linesDeleted;
  }
  const c = o + a - r - s,
    l = new Map();
  return {
    tabLinesAdded: 0,
    tabLinesDeleted: 0,
    composerLinesAdded: n,
    composerLinesDeleted: i,
    humanLinesAdded: 0,
    humanLinesDeleted: 0,
    blankLinesAdded: r,
    blankLinesDeleted: s,
    linesAdded: o,
    linesDeleted: a,
    changeIds: [],
    files: t,
    aiPercentage: c > 0 ? "100.00" : "0.00",
    aiLineRanges: l,
    unattributedFullDeletionLines: 0,
    unattributedFullDeletionBlankLines: 0
  };
}
function _$_(e) {
  const t = !e.to || e.to === "/dev/null",
    i = ((t ? e.from : e.to) ?? "").replace(/\\/g, "/");
  let r = 0,
    s = 0,
    o = 0,
    a = 0,
    c = 0,
    l = 0;
  for (const u of e.chunks) for (const h of u.changes) {
    if (h.type !== "add" && h.type !== "del") continue;
    const g = h.content.slice(1).trim().length === 0;
    !g && SZh.has(h.content.trim()) || (h.type === "add" ? (c += 1, g ? o += 1 : r += 1) : (l += 1, g ? a += 1 : s += 1));
  }
  return {
    filePath: i,
    tabLinesAdded: 0,
    tabLinesDeleted: 0,
    composerLinesAdded: r,
    composerLinesDeleted: s,
    humanLinesAdded: 0,
    humanLinesDeleted: 0,
    blankLinesAdded: o,
    blankLinesDeleted: a,
    linesAdded: c,
    linesDeleted: l,
    hashes: [],
    aiLineRanges: new Map(),
    isFullDeletion: t
  };
}
var SZh,
  b$_ = W({
    "score-all-ai-commit.ts"() {
      "use strict";

      I(), SZh = new Set(["+", "-", "\\ No newline at end of file"]);
    }
  });