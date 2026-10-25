function x_0(t, e) {
  return st.from({
    scheme: e.urlProtocol,
    authority: jPi,
    path: t.startsWith("/") ? t : `/${t}`
  });
}
function A_0(t) {
  return t.authority === jPi || new RegExp(`^${Zwl}`).test(t.authority);
}
var O0,
  _gs,
  jPi,
  Zwl,
  bgs,
  R_0,
  aqf,
  lqf,
  Jwl,
  eCl,
  cqf,
  P_0,
  M_0,
  Rw = L({
    "userDataProfile.js"() {
      "use strict";

      E(), Lt(), kt(), Vi(), Sn(), v_(), vs(), O0 = Qn("IUserDataProfileService"), _gs = Qn("IUserDataProfileManagementService"), jPi = "profile", Zwl = "profile-", bgs = Qn("IUserDataProfileImportExportService"), R_0 = Xa("defaultProfile-icon", yt.settings, D(13335, null)), aqf = xt(13337, "Profiles"), lqf = {
        ...aqf
      }, Jwl = "code-profile", eCl = [{
        name: D(13336, null),
        extensions: [Jwl]
      }], cqf = new pn("currentProfile", ""), P_0 = new pn("isCurrentProfileTransient", !1), M_0 = new pn("hasProfiles", !1);
    }
  }),
  VYt,
  ygs,
  jPn = L({
    "keybindingEditing.js"() {
      "use strict";

      E(), Lt(), Xn(), PM(), sp(), HTt(), Ve(), $j(), Js(), wy(), Pm(), Vi(), fs(), kt(), y_(), Un(), Rw(), VYt = Qn("keybindingEditingService"), ygs = class extends at {
        constructor(t, e, n, i) {
          super(), this.textModelResolverService = t, this.textFileService = e, this.fileService = n, this.userDataProfileService = i, this.queue = new Rke();
        }
        addKeybinding(t, e, n) {
          return this.queue.queue(() => this.doEditKeybinding(t, e, n, !0));
        }
        addKeybindingRule(t, e, n) {
          return this.queue.queue(async () => {
            const i = await this.resolveAndValidate(),
              r = i.object.textEditorModel,
              s = this.asObject(e, t, n, !1),
              {
                tabSize: o,
                insertSpaces: a
              } = r.getOptions(),
              l = r.getEOL();
            this.applyEditsToBuffer(Ape(r.getValue(), [-1], s, {
              tabSize: o,
              insertSpaces: a,
              eol: l
            })[0], r);
            try {
              return await this.save();
            } finally {
              i.dispose();
            }
          });
        }
        editKeybinding(t, e, n) {
          return this.queue.queue(() => this.doEditKeybinding(t, e, n, !1));
        }
        resetKeybinding(t) {
          return this.queue.queue(() => this.doResetKeybinding(t));
        }
        removeKeybinding(t) {
          return this.queue.queue(() => this.doRemoveKeybinding(t));
        }
        async doEditKeybinding(t, e, n, i) {
          const r = await this.resolveAndValidate(),
            s = r.object.textEditorModel;
          if (i) this.updateKeybinding(t, e, n, s, -1);else {
            const o = VT(s.getValue()),
              a = this.findUserKeybindingEntryIndex(t, o);
            this.updateKeybinding(t, e, n, s, a), t.isDefault && t.resolvedKeybinding && this.removeDefaultKeybinding(t, s);
          }
          try {
            await this.save();
          } finally {
            r.dispose();
          }
        }
        async doRemoveKeybinding(t) {
          const e = await this.resolveAndValidate(),
            n = e.object.textEditorModel;
          t.isDefault ? this.removeDefaultKeybinding(t, n) : this.removeUserKeybinding(t, n);
          try {
            return await this.save();
          } finally {
            e.dispose();
          }
        }
        async doResetKeybinding(t) {
          const e = await this.resolveAndValidate(),
            n = e.object.textEditorModel;
          t.isDefault || (this.removeUserKeybinding(t, n), this.removeUnassignedDefaultKeybinding(t, n));
          try {
            return await this.save();
          } finally {
            e.dispose();
          }
        }
        save() {
          return this.textFileService.save(this.userDataProfileService.currentProfile.keybindingsResource);
        }
        updateKeybinding(t, e, n, i, r) {
          const {
              tabSize: s,
              insertSpaces: o
            } = i.getOptions(),
            a = i.getEOL();
          if (r !== -1) {
            this.applyEditsToBuffer(Ape(i.getValue(), [r, "key"], e, {
              tabSize: s,
              insertSpaces: o,
              eol: a
            })[0], i);
            const l = Ape(i.getValue(), [r, "when"], n, {
              tabSize: s,
              insertSpaces: o,
              eol: a
            });
            l.length > 0 && this.applyEditsToBuffer(l[0], i);
          } else this.applyEditsToBuffer(Ape(i.getValue(), [-1], this.asObject(e, t.command, n, !1), {
            tabSize: s,
            insertSpaces: o,
            eol: a
          })[0], i);
        }
        removeUserKeybinding(t, e) {
          const {
              tabSize: n,
              insertSpaces: i
            } = e.getOptions(),
            r = e.getEOL(),
            s = VT(e.getValue()),
            o = this.findUserKeybindingEntryIndex(t, s);
          o !== -1 && this.applyEditsToBuffer(Ape(e.getValue(), [o], void 0, {
            tabSize: n,
            insertSpaces: i,
            eol: r
          })[0], e);
        }
        removeDefaultKeybinding(t, e) {
          const {
              tabSize: n,
              insertSpaces: i
            } = e.getOptions(),
            r = e.getEOL(),
            s = t.resolvedKeybinding ? t.resolvedKeybinding.getUserSettingsLabel() : null;
          if (s) {
            const o = this.asObject(s, t.command, t.when ? t.when.serialize() : void 0, !0);
            VT(e.getValue()).every(l => !this.areSame(l, o)) && this.applyEditsToBuffer(Ape(e.getValue(), [-1], o, {
              tabSize: n,
              insertSpaces: i,
              eol: r
            })[0], e);
          }
        }
        removeUnassignedDefaultKeybinding(t, e) {
          const {
              tabSize: n,
              insertSpaces: i
            } = e.getOptions(),
            r = e.getEOL(),
            s = VT(e.getValue()),
            o = this.findUnassignedDefaultKeybindingEntryIndex(t, s).reverse();
          for (const a of o) this.applyEditsToBuffer(Ape(e.getValue(), [a], void 0, {
            tabSize: n,
            insertSpaces: i,
            eol: r
          })[0], e);
        }
        findUserKeybindingEntryIndex(t, e) {
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            if (i.command === t.command) {
              if (!i.when && !t.when) return n;
              if (i.when && t.when) {
                const r = ft.deserialize(i.when);
                if (r && r.serialize() === t.when.serialize()) return n;
              }
            }
          }
          return -1;
        }
        findUnassignedDefaultKeybindingEntryIndex(t, e) {
          const n = [];
          for (let i = 0; i < e.length; i++) e[i].command === `-${t.command}` && n.push(i);
          return n;
        }
        asObject(t, e, n, i) {
          const r = {
            key: t
          };
          return e && (r.command = i ? `-${e}` : e), n && (r.when = n), r;
        }
        areSame(t, e) {
          if (t.command !== e.command || t.key !== e.key) return !1;
          const n = ft.deserialize(t.when),
            i = ft.deserialize(e.when);
          return !(n && !i || !n && i || n && i && !n.equals(i) || !Jh(t.args, e.args));
        }
        applyEditsToBuffer(t, e) {
          const n = e.getPositionAt(t.offset),
            i = e.getPositionAt(t.offset + t.length),
            r = new zt(n.lineNumber, n.column, i.lineNumber, i.column),
            o = e.getValueInRange(r) ? Ak.replace(r, t.content) : Ak.insert(n, t.content);
          e.pushEditOperations([new _u(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []);
        }
        async resolveModelReference() {
          return (await this.fileService.exists(this.userDataProfileService.currentProfile.keybindingsResource)) || (await this.textFileService.write(this.userDataProfileService.currentProfile.keybindingsResource, this.getEmptyContent(), {
            encoding: "utf8"
          })), this.textModelResolverService.createModelReference(this.userDataProfileService.currentProfile.keybindingsResource);
        }
        async resolveAndValidate() {
          if (this.textFileService.isDirty(this.userDataProfileService.currentProfile.keybindingsResource)) throw new Error(D(12875, null));
          const t = await this.resolveModelReference(),
            e = t.object.textEditorModel,
            n = e.getEOL();
          if (e.getValue()) {
            const i = this.parse(e);
            if (i.parseErrors.length) throw t.dispose(), new Error(D(12876, null));
            if (i.result) {
              if (!Array.isArray(i.result)) throw t.dispose(), new Error(D(12877, null));
            } else {
              const r = n + "[]";
              this.applyEditsToBuffer({
                content: r,
                length: r.length,
                offset: e.getValueLength()
              }, e);
            }
          } else {
            const i = this.getEmptyContent();
            this.applyEditsToBuffer({
              content: i,
              length: i.length,
              offset: 0
            }, e);
          }
          return t;
        }
        parse(t) {
          const e = [];
          return {
            result: VT(t.getValue(), e, {
              allowTrailingComma: !0,
              allowEmptyContent: !0
            }),
            parseErrors: e
          };
        }
        getEmptyContent() {
          return "// " + D(12878, null) + `
[
]`;
        }
      }, ygs = Ae([F(0, zh), F(1, lv), F(2, Vr), F(3, O0)], ygs), Cn(VYt, ygs, 1);
    }
  }),
  tCl,
  nCl,
  iCl = L({
    "lexicalReducerService.js"() {
      "use strict";

      E(), kt(), tCl = (t => (t.FocusTask = "BasicLexicalReducerFocusTask", t))(tCl || {}), nCl = Qn("lexicalReducerService");
    }
  }),
  jO,
  r7 = L({
    "panecomposite.js"() {
      "use strict";

      E(), kt(), jO = Qn("paneCompositePartService");
    }
  }),
  $Pi,
  rCl,
  Sgs = L({
    "updateNotificationService.js"() {
      "use strict";

      E(), Ve(), kt(), Xk(), wu(), er(), $Pi = Qn("updateNotificationService"), rCl = class extends at {
        constructor(t) {
          super(), this.storageService = t, this.showing = this._register(new Pb(!1)), this.version = this._register(new Pb(void 0)), this.shouldShowReleaseNotes = this._register(new Pb(!1)), this.lastUpdateHiddenTimeInUnixSeconds = this._register(tp(this.storageService, "lastUpdateHiddenTimeInUnixSeconds")), this.lastUpdateHiddenVersion = this._register(tp(this.storageService, "lastUpdateHiddenVersion")), this.lastPromptTime = this._register(tp(this.storageService, "updatePromptLastPromptTime")), this.promptsShownForVersion = this._register(tp(this.storageService, "updatePromptPromptsShownForVersion")), this.promptsShownToday = this._register(tp(this.storageService, "updatePromptPromptsShownToday")), this.promptsShownTodayDate = this._register(tp(this.storageService, "updatePromptPromptsShownTodayDate")), this.snoozedUntilTime = this._register(tp(this.storageService, "updatePromptSnoozedUntilTime")), this.forceUpdate = this._register(tp(this.storageService, "updatePromptForceUpdate"));
        }
        setShowing(t) {
          this.showing.value !== t && this.showing.change(t);
        }
        setVersion(t) {
          this.version.value !== t && this.version.change(t);
        }
        setShouldShowReleaseNotes(t) {
          this.shouldShowReleaseNotes.value !== t && this.shouldShowReleaseNotes.change(t);
        }
        recordPromptShown(t) {
          const e = Date.now(),
            n = new Date().toISOString().slice(0, 10);
          this.promptsShownTodayDate.get() !== n && (this.promptsShownTodayDate.set(n, void 0), this.promptsShownToday.set(0, void 0)), this.lastPromptTime.set(e, void 0), this.promptsShownToday.set(this.promptsShownToday.get() + 1, void 0);
          const i = {
            ...this.promptsShownForVersion.get()
          };
          i[t] = (i[t] || 0) + 1, this.promptsShownForVersion.set(i, void 0);
        }
        setSnooze(t) {
          const e = Date.now() + t * 60 * 60 * 1e3;
          this.snoozedUntilTime.set(e, void 0);
        }
        clearSnooze() {
          this.snoozedUntilTime.set(0, void 0);
        }
        shouldShowPrompt(t, e) {
          const n = Date.now(),
            i = new Date().toISOString().slice(0, 10);
          this.promptsShownTodayDate.get() !== i && (this.promptsShownTodayDate.set(i, void 0), this.promptsShownToday.set(0, void 0));
          const r = this.snoozedUntilTime.get();
          if (r > 0 && n < r) return !1;
          const s = this.lastPromptTime.get();
          return !(s > 0 && (n - s) / 36e5 < t.min_hours_between_prompts || (this.promptsShownForVersion.get()[e] || 0) >= t.max_prompts_per_version || this.promptsShownToday.get() >= t.max_prompts_per_day);
        }
        setForceUpdate(t) {
          this.forceUpdate.set(t, void 0);
        }
        cleanupOldVersionEntries(t) {
          const e = this.promptsShownForVersion.get();
          if (!e || typeof e != "object") return;
          const n = a => a.split(".").map(l => {
              const c = parseInt(l, 10);
              return Number.isNaN(c) ? 0 : c;
            }),
            i = n(t),
            r = (a, l) => {
              for (let c = 0; c < Math.max(a.length, l.length); c++) {
                const u = a[c] ?? 0,
                  d = l[c] ?? 0;
                if (u < d) return !0;
                if (u > d) return !1;
              }
              return !1;
            },
            s = {};
          let o = !1;
          for (const [a, l] of Object.entries(e)) {
            const c = n(a);
            !r(c, i) && a !== t ? s[a] = l : o = !0;
          }
          o && this.promptsShownForVersion.set(s, void 0);
        }
      }, rCl = Ae([F(0, yi)], rCl);
    }
  }),
  pTe,
  Hlt = L({
    "workspaceEditing.js"() {
      "use strict";

      E(), kt(), pTe = Qn("workspaceEditingService");
    }
  }),
  XS,
  sCl,
  mI = L({
    "backgroundComposer.js"() {
      "use strict";

      E(), kt(), XS = Qn("backgroundComposerService"), sCl = t => {
        let e = t.trim();
        return e.startsWith("https://") && (e = e.substring(8)), e.startsWith("http://") && (e = e.substring(7)), e.startsWith("ssh://") && (e = e.substring(6).replace(/:(?!\/)/, "/")), e.includes("@") && (e = e.split("@")[1].replace(/:(?!\/)/, "/")), e.endsWith(".git") && (e = e.substring(0, e.length - 4)), e;
      };
    }
  });
function D_0(t) {
  const e = [];
  let n = 0;
  const i = new e9o(t);
  for (; i.pos < i.len;) {
    const o = i.pos,
      [a, l] = i.tag();
    i.skip(l, a), a !== dqf && (e.push([o, i.pos]), n += i.pos - o);
  }
  if (n === t.byteLength) return t;
  const r = new Uint8Array(n);
  let s = 0;
  for (const [o, a] of e) r.set(t.subarray(o, a), s), s += a - o;
  return r;
}
var kgs,
  $Pn,
  uqf,
  dqf,
  MIt,
  oCl = L({
    "backgroundComposerCachedDetailsStorageService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), er(), g_(), Xn(), qu(), Hu(), hr(), kgs = Qn("backgroundComposerCachedDetailsStorageService"), $Pn = "bcCachedDetails", uqf = 10, dqf = PIn.fields.findJsonName("detailedDiff")?.no, MIt = class extends at {
        constructor(t) {
          super(), this._storageService = t, this._storeGenerations = new Map();
        }
        _bumpStoreGeneration(t) {
          const e = (this._storeGenerations.get(t) ?? 0) + 1;
          return this._storeGenerations.set(t, e), e;
        }
        async storeCachedDetails(t, e) {
          if (!t) throw new Error("[backgroundComposer] bcId is undefined");
          const n = this._bumpStoreGeneration(t);
          try {
            const i = new PIn({
                diffChangesHash: e.diffChangesHash ?? "",
                detailedDiff: e.detailedDiff ? new jke(e.detailedDiff) : void 0,
                bc: e.bc
              }),
              r = await this._encodeInSlices(i);
            if (await this._pendingClearAll, this._storeGenerations.get(t) !== n) return;
            await this._storageService.cursorDiskKVSetBinary(`${$Pn}:${t}`, r);
          } catch (i) {
            console.error("[backgroundComposer] Failed to store cached details as binary, skipping cache write", i);
          }
        }
        async _encodeInSlices(t) {
          const e = t.detailedDiff,
            n = e?.diff,
            i = n?.diffs ?? [];
          if (!e || !n || i.length <= 1) return t.toBinary();
          const r = [];
          let s = 0;
          const o = h => {
              r.push(h), s += h.byteLength;
            },
            a = new PIn();
          a.diffChangesHash = t.diffChangesHash, a.bc = t.bc, a.detailedDiff = new jke(e), a.detailedDiff.diff = new Oj({
            diffType: n.diffType,
            fileContentsOmitted: n.fileContentsOmitted
          }), o(a.toBinary());
          const l = new PIn();
          l.detailedDiff = new jke(), l.detailedDiff.diff = new Oj();
          let c = performance.now();
          for (const h of i) performance.now() - c > uqf && (await pd(0), c = performance.now()), l.detailedDiff.diff.diffs = [h], o(l.toBinary());
          const u = new Uint8Array(s);
          let d = 0;
          for (const h of r) u.set(h, d), d += h.byteLength;
          return u;
        }
        async getCachedDetails(t, e) {
          if (!t) throw new Error("[backgroundComposer] bcId is undefined");
          try {
            const n = await this._storageService.cursorDiskKVGetBinary(`${$Pn}:${t}`);
            if (n) return this._readBinaryFormat(n, e?.skipDetailedDiff);
          } catch (n) {
            console.error("[backgroundComposer] Failed to read binary cached details", n);
          }
          try {
            const n = await this._storageService.cursorDiskKVGet(`${$Pn}:${t}`);
            if (n) return this._readLegacyJsonFormat(n, e?.skipDetailedDiff);
          } catch (n) {
            console.error("[backgroundComposer] Failed to read legacy cached details", n);
          }
        }
        _readBinaryFormat(t, e) {
          const n = PIn.fromBinary(e ? D_0(t) : t);
          return {
            bc: n.bc,
            detailedDiff: n.detailedDiff ? {
              ...n.detailedDiff
            } : void 0,
            diffChangesHash: n.diffChangesHash || void 0
          };
        }
        _readLegacyJsonFormat(t, e) {
          const n = JSON.parse(t),
            i = n.bc ? new szt().fromJsonString(n.bc, {
              ignoreUnknownFields: !0
            }) : void 0,
            r = n.detailedDiff && !e ? {
              ...jke.fromJsonString(n.detailedDiff, {
                ignoreUnknownFields: !0
              })
            } : void 0;
          return {
            ...n,
            bc: i,
            detailedDiff: r
          };
        }
        async deleteCachedDetails(t) {
          if (!t) throw new Error("[backgroundComposer] bcId is undefined");
          this._bumpStoreGeneration(t), await this._storageService.cursorDiskKVSet(`${$Pn}:${t}`, void 0);
        }
        async clearAll() {
          for (const e of this._storeGenerations.keys()) this._bumpStoreGeneration(e);
          const t = this._storageService.cursorDiskKVClearPrefix(`${$Pn}:`).catch(e => {
            console.error("[backgroundComposer] Failed to clear cached details", e);
          });
          this._pendingClearAll = t;
          try {
            await t;
          } finally {
            this._pendingClearAll === t && (this._pendingClearAll = void 0);
          }
        }
      }, Ae([la("BackgroundComposerCachedDetailsStorageService.storeCachedDetails")], MIt.prototype, "storeCachedDetails", null), Ae([la("BackgroundComposerCachedDetailsStorageService.getCachedDetails")], MIt.prototype, "getCachedDetails", null), Ae([la("BackgroundComposerCachedDetailsStorageService.deleteCachedDetails")], MIt.prototype, "deleteCachedDetails", null), Ae([la("BackgroundComposerCachedDetailsStorageService.clearAll")], MIt.prototype, "clearAll", null), MIt = Ae([F(0, yi)], MIt), Cn(kgs, MIt, 2);
    }
  });
function aCl(t) {
  const e = t.lastIndexOf("."),
    n = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return e === -1 || e < n ? "" : t.slice(e + 1);
}
function N_0(t) {
  try {
    let e = t;
    return t.includes("@") && !t.startsWith("http") && (t.startsWith("ssh://") || (e = t.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3"))), new URL(e);
  } catch {
    return null;
  }
}
function HPi(t) {
  if (!t) return;
  const e = t.replace("https///", "https://").replace("http///", "http://");
  if (e.startsWith("gitlab-remote://")) try {
    const c = new URL(e).searchParams.get("project");
    if (c) return c.includes("/") ? c : void 0;
  } catch {}
  const n = N_0(e);
  if (!n) return;
  const i = n.hostname.toLowerCase(),
    r = n.pathname.split("/").filter(l => l.length > 0);
  if (r.length > 0 && r[r.length - 1].endsWith(".git") && (r[r.length - 1] = r[r.length - 1].slice(0, -4)), i === "dev.azure.com" || i === "ssh.dev.azure.com" || i.endsWith(".visualstudio.com")) {
    const l = [...r];
    i === "ssh.dev.azure.com" && l.length > 0 && l[0].toLowerCase() === "v3" && l.shift();
    const c = l.filter(u => u.toLowerCase() !== "_git");
    return c.length >= 1 ? c.join("/") : void 0;
  }
  if (i.includes("github") || i.endsWith(".ghe.com")) return r.length >= 2 ? r.slice(0, 2).join("/") : void 0;
  if (i.includes("gitlab")) return r.length >= 1 ? r.join("/") : void 0;
  if (i.includes("bitbucket") || i.includes("stash")) return r.length >= 3 && r[0].toLowerCase() === "scm" ? r.slice(1, 3).join("/") : r.length >= 2 ? r.slice(0, 2).join("/") : void 0;
  const o = i.includes("gerrit"),
    a = r.length > 0 && r[0].toLowerCase() === "gerrit";
  if (o || a) {
    const l = [...r];
    return a && l.shift(), l.length > 0 && l[0].toLowerCase() === "a" && l.shift(), l.length >= 1 ? l.join("/") : void 0;
  }
  if (r.length >= 2) return r.slice(0, 2).join("/");
}
var wgs = L({
  "git-repo-utils.ts"() {
    "use strict";

    E();
  }
});
function KYt(t, e) {
  let n = t;
  const i = e.startsWith(".") ? e.toLowerCase() : `.${e.toLowerCase()}`;
  return n = n.trim(), (i === ".js" || i === ".ts" || i === ".jsx" || i === ".tsx") && (n = n.replace(/\(\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\)\s*=>/g, "$1=>"), n = n.replace(/\$\{\s*([^}]+)\s*\}/g, "${$1}")), i === ".py" && (n = n.replace(/'''/g, '"'), n = n.replace(/"""/g, '"'), n = n.replace(/f"/g, '"'), n = n.replace(/f'/g, '"'), n = n.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(?![=])/g, "$1=")), i === ".rb" && (n = n.replace(/:\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=>/g, "$1:"), n = n.replace(/#\{\s*([^}]+)\s*\}/g, "#{$1}")), n = n.replace(/\s+/g, ""), n = n.replace(/'/g, '"'), (i === ".js" || i === ".ts" || i === ".jsx" || i === ".tsx") && (n = n.replace(/`/g, '"')), n = n.replace(/;/g, ""), n = n.replace(/,/g, ""), n;
}
var HPn = L({
    "line-normalizer.ts"() {
      "use strict";

      E();
    }
  }),
  mTe,
  YYt = L({
    "murmurhash.ts"() {
      "use strict";

      E(), mTe = class {
        static hash(t, e) {
          let n, i, r, a, l;
          n = t.length & 3;
          const c = t.length - n;
          for (i = e, l = 0; l < c;) a = t.charCodeAt(l) & 255 | (t.charCodeAt(++l) & 255) << 8 | (t.charCodeAt(++l) & 255) << 16 | (t.charCodeAt(++l) & 255) << 24, ++l, a = ((a & 65535) * 3432918353 + (((a >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, a = a << 15 | a >>> 17, a = ((a & 65535) * 461845907 + (((a >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, i ^= a, i = i << 13 | i >>> 19, r = ((i & 65535) * 5 + (((i >>> 16) * 5 & 65535) << 16) & 4294967295) >>> 0, i = (r & 65535) + 27492 + (((r >>> 16) + 58964 & 65535) << 16) >>> 0;
          return a = 0, n >= 3 && (a ^= (t.charCodeAt(l + 2) & 255) << 16), n >= 2 && (a ^= (t.charCodeAt(l + 1) & 255) << 8), n >= 1 && (a ^= t.charCodeAt(l) & 255, a = ((a & 65535) * 3432918353 + (((a >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, a = a << 15 | a >>> 17, a = ((a & 65535) * 461845907 + (((a >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, i ^= a), i ^= t.length, i ^= i >>> 16, i = ((i & 65535) * 2246822507 + (((i >>> 16) * 2246822507 & 65535) << 16) & 4294967295) >>> 0, i ^= i >>> 13, i = ((i & 65535) * 3266489909 + (((i >>> 16) * 3266489909 & 65535) << 16) & 4294967295) >>> 0, i ^= i >>> 16, (i >>> 0).toString(16);
        }
      };
    }
  }),
  WPn = L({
    "types.ts"() {
      "use strict";

      E();
    }
  });
function L_0(t, e = {}) {
  const {
      conversationId: n,
      model: i
    } = e,
    r = [];
  for (const s of t) {
    const o = s.to || s.from || "";
    if (!o || o === "/dev/null") continue;
    const a = o.replace(/\\/g, "/"),
      l = aCl(a),
      c = {
        source: "composer",
        fileExtension: l,
        fileName: a,
        conversationId: n,
        model: i
      };
    for (const u of s.chunks || []) for (const d of u.changes || []) {
      if (d.type !== "add" && d.type !== "del" || !d.content) continue;
      const h = d.content.slice(1),
        p = h.trim() === "";
      if (!p && hqf.includes(d.content.trim()) || p) continue;
      const g = mTe.hash(`${a}:${d.content}`, 0);
      r.push({
        hash: g,
        metadata: c
      });
      const _ = KYt(h, l);
      if (_ !== h) {
        const b = d.content.charAt(0),
          y = mTe.hash(`${a}:${b}${_}`, 0);
        r.push({
          hash: y,
          metadata: c
        });
      }
    }
  }
  return r;
}
var hqf,
  O_0 = L({
    "agent-commit-hashes.ts"() {
      "use strict";

      E(), wgs(), HPn(), YYt(), WPn(), hqf = ["+", "-", "\\ No newline at end of file"];
    }
  });
function pqf(t, e) {
  const n = e.map(i => `${i.metadata.source}:${i.hash}`).sort();
  return mTe.hash(`${t}:${n.join(",")}`, 0);
}
var mqf = L({
    "change-id.ts"() {
      "use strict";

      E(), YYt();
    }
  }),
  F_0 = L({
    "command-filter.ts"() {
      "use strict";

      E();
    }
  }),
  B_0 = L({
    "diff-utils.ts"() {
      "use strict";

      E();
    }
  });
function U_0(t, e, n, i) {
  const r = t.split(`
`),
    s = e.split(`
`),
    o = new Map();
  for (const a of i) {
    const l = a.original.startLineNumber,
      c = a.original.endLineNumberExclusive,
      u = a.modified.startLineNumber,
      d = a.modified.endLineNumberExclusive,
      h = fqf(r, l, c),
      p = fqf(s, u, d);
    if (!(h.length === 0 || p.length === 0) && gqf(h, n) === gqf(p, n)) {
      const g = $_0(u, d).join(",");
      for (let _ = l; _ < c; _++) o.set(String(_), g);
    }
  }
  return o;
}
async function j_0(t, e, n, i, r, s, o) {
  const a = e.split(`
`),
    l = n.split(`
`),
    c = new Map();
  for (const [f, g] of t.entries()) {
    const _ = parseInt(f, 10);
    if (Number.isNaN(_) || _ < 1 || _ > a.length) continue;
    const b = a[_ - 1],
      y = s ? KYt(b, r) : b;
    if (!y.trim()) continue;
    const S = `${i}:+${y}`,
      k = mTe.hash(S, 0);
    c.set(k, {
      originalLineNum: _,
      newLinesStr: g
    });
  }
  const u = Array.from(c.keys());
  if (u.length === 0) return 0;
  const d = await o.getAiGeneratedBatch(u),
    h = new Set(),
    p = [];
  for (const [f, {
    newLinesStr: g
  }] of c.entries()) {
    const _ = d[f];
    if (!_) continue;
    if (_.source === "tab" && _.conversationId) {
      console.warn(`[FormatDetection] Found TAB source with conversationId for hash ${f}. This may indicate a hash collision or data corruption. Skipping format propagation.`);
      continue;
    }
    const b = g.split(",").map(y => parseInt(y.trim(), 10)).filter(y => !Number.isNaN(y) && y >= 1 && y <= l.length);
    for (const y of b) {
      if (h.has(y)) continue;
      const S = l[y - 1],
        k = s ? KYt(S, r) : S;
      if (!k.trim()) continue;
      const w = `${i}:+${k}`,
        T = mTe.hash(w, 0),
        I = {
          ..._,
          fileExtension: r,
          timestamp: Date.now(),
          conversationId: _.source === "tab" ? void 0 : _.conversationId
        };
      p.push({
        hash: T,
        metadata: I
      }), h.add(y);
    }
  }
  return p.length > 0 && (await o.storeHashes(p)), p.length;
}
function fqf(t, e, n) {
  return t.slice(e - 1, n - 1);
}
function gqf(t, e) {
  return t.map(n => KYt(n, e)).filter(n => n.length > 0).join("");
}
function $_0(t, e) {
  const n = [];
  for (let i = t; i < e; i++) n.push(i);
  return n;
}
var H_0 = L({
  "format-detection.ts"() {
    "use strict";

    E(), HPn(), YYt(), WPn();
  }
});
function vqf(t, e, n, i, r, s = {}) {
  const {
      normalizeLines: o = !0
    } = s,
    a = r.fileExtension || aCl(t),
    l = [],
    c = Date.now();
  for (const u of i) {
    for (let d = u.original.startLineNumber; d < u.original.endLineNumberExclusive; d++) {
      const h = d - 1;
      if (h < 0 || h >= e.length) continue;
      const p = e[h],
        f = o ? KYt(p, a) : p;
      if (!f.trim()) continue;
      const g = `${t}:-${f}`,
        _ = mTe.hash(g, 0);
      l.push({
        hash: _,
        metadata: {
          ...r,
          fileExtension: a,
          timestamp: c
        },
        operationType: "deletion"
      });
    }
    for (let d = u.modified.startLineNumber; d < u.modified.endLineNumberExclusive; d++) {
      const h = d - 1;
      if (h < 0 || h >= n.length) continue;
      const p = n[h],
        f = o ? KYt(p, a) : p;
      if (!f.trim()) continue;
      const g = `${t}:+${f}`,
        _ = mTe.hash(g, 0);
      l.push({
        hash: _,
        metadata: {
          ...r,
          fileExtension: a,
          timestamp: c
        },
        operationType: "addition"
      });
    }
  }
  return l;
}
var W_0 = L({
    "generate-hashes.ts"() {
      "use strict";

      E(), wgs(), HPn(), YYt(), WPn();
    }
  }),
  G_0 = L({
    "hash-line.ts"() {
      "use strict";

      E(), HPn(), YYt();
    }
  });
function q_0(t, e = {}) {
  const {
      fillMissingModelFromSingleCommitModel: n = !0,
      fillMissingConversationFromSingleCommitConversation: i = !0
    } = e,
    r = z_0(t);
  for (const s of r.values()) for (const [o, a] of s.entries()) o !== "composer" && o !== "cli" || (a.additions = _qf(a.additions), a.deletions = _qf(a.deletions));
  if (n) {
    const s = V_0(r);
    if (s.size === 1) {
      const [o] = [...s];
      o && Y_0(r, o);
    }
  }
  if (i) {
    const s = K_0(r);
    if (s.size === 1) {
      const [o] = [...s];
      o && X_0(r, o);
    }
  }
  return r;
}
function z_0(t) {
  const e = new Map();
  for (const [n, i] of t.entries()) {
    const r = new Map();
    for (const [s, o] of i.entries()) r.set(s, {
      additions: o.additions.map(a => ({
        ...a
      })),
      deletions: o.deletions.map(a => ({
        ...a
      }))
    });
    e.set(n, r);
  }
  return e;
}
function _qf(t) {
  if (t.length <= 1) return t;
  const e = [...t].sort((r, s) => r.lineNumber - s.lineNumber),
    n = [];
  let i = 0;
  for (let r = 1; r <= e.length; r++) {
    if (!(r === e.length || e[r].lineNumber !== e[r - 1].lineNumber + 1)) continue;
    const o = e.slice(i, r),
      a = bqf(o.map(d => d.conversationId)),
      l = bqf(o.map(d => d.model)),
      c = a.size === 1 ? [...a][0] : void 0,
      u = l.size === 1 ? [...l][0] : void 0;
    for (const d of o) {
      const h = Wlt(d.conversationId),
        p = Wlt(d.model);
      n.push({
        ...d,
        conversationId: h ?? c,
        model: p ?? u
      });
    }
    i = r;
  }
  return n;
}
function bqf(t) {
  const e = new Set();
  for (const n of t) {
    const i = Wlt(n);
    i !== void 0 && e.add(i);
  }
  return e;
}
function Wlt(t) {
  if (t === void 0) return;
  const e = t.trim();
  return e.length > 0 ? e : void 0;
}
function V_0(t) {
  const e = new Set();
  for (const n of t.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) for (const s of [...r.additions, ...r.deletions]) {
    const o = Wlt(s.model);
    o !== void 0 && e.add(o);
  }
  return e;
}
function K_0(t) {
  const e = new Set();
  for (const n of t.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) for (const s of [...r.additions, ...r.deletions]) {
    const o = Wlt(s.conversationId);
    o !== void 0 && e.add(o);
  }
  return e;
}
function Y_0(t, e) {
  for (const n of t.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) {
    for (const s of r.additions) s.model = Wlt(s.model) ?? e;
    for (const s of r.deletions) s.model = Wlt(s.model) ?? e;
  }
}
function X_0(t, e) {
  for (const n of t.values()) for (const [i, r] of n.entries()) if (!(i !== "composer" && i !== "cli")) {
    for (const s of r.additions) s.conversationId = Wlt(s.conversationId) ?? e;
    for (const s of r.deletions) s.conversationId = Wlt(s.conversationId) ?? e;
  }
}
var Q_0 = L({
  "normalize-ai-line-ranges.ts"() {
    "use strict";

    E(), WPn();
  }
});
function yqf(t) {
  const e = [];
  let n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  for (const u of t) {
    const d = Z_0(u);
    e.push(d), n += d.composerLinesAdded, i += d.composerLinesDeleted, r += d.blankLinesAdded, s += d.blankLinesDeleted, o += d.linesAdded, a += d.linesDeleted;
  }
  const l = o + a - r - s,
    c = new Map();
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
    files: e,
    aiPercentage: l > 0 ? "100.00" : "0.00",
    aiLineRanges: c,
    unattributedFullDeletionLines: 0,
    unattributedFullDeletionBlankLines: 0
  };
}
function Z_0(t) {
  const e = !t.to || t.to === "/dev/null",
    i = ((e ? t.from : t.to) ?? "").replace(/\\/g, "/");
  let r = 0,
    s = 0,
    o = 0,
    a = 0,
    l = 0,
    c = 0;
  for (const u of t.chunks) for (const d of u.changes) {
    if (d.type !== "add" && d.type !== "del") continue;
    const p = d.content.slice(1).trim().length === 0;
    !p && Sqf.has(d.content.trim()) || (d.type === "add" ? (l += 1, p ? o += 1 : r += 1) : (c += 1, p ? a += 1 : s += 1));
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
    linesAdded: l,
    linesDeleted: c,
    hashes: [],
    aiLineRanges: new Map(),
    isFullDeletion: e
  };
}
var Sqf,
  J_0 = L({
    "score-all-ai-commit.ts"() {
      "use strict";

      E(), Sqf = new Set(["+", "-", "\\ No newline at end of file"]);
    }
  });