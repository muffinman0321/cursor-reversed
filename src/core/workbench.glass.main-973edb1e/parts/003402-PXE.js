function PXE(t, e, n) {
  const i = e.findIndex(s => s.setting?.key === t),
    r = e[i - 1];
  if (r) {
    if (r.setting) {
      const o = MVi(r.setting.key, n);
      if (o) return {
        index: n.indexOf(o),
        insertAfter: !0
      };
    } else {
      const o = xHc(i, e);
      if (o) {
        const a = MVi(o.setting.key, n);
        if (a) {
          const l = OYs(n.indexOf(a), n),
            c = VUn(e, o, e[i]);
          if (l) {
            const u = VUn(n, a, l),
              d = FYs(c, u);
            return d ? {
              index: n.indexOf(d),
              insertAfter: !0
            } : {
              index: n.indexOf(l),
              insertAfter: !1
            };
          } else {
            const u = VUn(n, a, n[n.length - 1]),
              d = FYs(c, u);
            return d ? {
              index: n.indexOf(d),
              insertAfter: !0
            } : {
              index: n.length - 1,
              insertAfter: !0
            };
          }
        }
      }
    }
    const s = e[i + 1];
    if (s) if (s.setting) {
      const o = MVi(s.setting.key, n);
      if (o) return {
        index: n.indexOf(o),
        insertAfter: !1
      };
    } else {
      const o = OYs(i, e);
      if (o) {
        const a = MVi(o.setting.key, n);
        if (a) {
          const l = xHc(n.indexOf(a), n),
            c = VUn(e, e[i], o);
          if (l) {
            const u = VUn(n, l, a),
              d = FYs(c.reverse(), u.reverse());
            return d ? {
              index: n.indexOf(d),
              insertAfter: !1
            } : {
              index: n.indexOf(l),
              insertAfter: !0
            };
          } else {
            const u = VUn(n, n[0], a),
              d = FYs(c.reverse(), u.reverse());
            return d ? {
              index: n.indexOf(d),
              insertAfter: !1
            } : {
              index: 0,
              insertAfter: !1
            };
          }
        }
      }
    }
  }
  return {
    index: n.length - 1,
    insertAfter: !0
  };
}
function MXE(t, e, n, i, r, s) {
  let o;
  return i.index === -1 ? o = Ape(t, [e], n, s) : o = DXE(t, e, n, i, r, s).map(a => aVt(t, a, s)[0]), UEi(t, o);
}
function DXE(t, e, n, i, r, s) {
  const o = `${JSON.stringify(e)}: ${JSON.stringify(n)}`,
    a = oof(s, t),
    l = r[i.index];
  if (i.insertAfter) {
    const c = [];
    if (l.setting) c.push({
      offset: l.endOffset,
      length: 0,
      content: "," + o
    });else {
      const u = OYs(i.index, r),
        d = xHc(i.index, r),
        h = d?.setting?.commaOffset;
      d && h === void 0 && c.push({
        offset: d.endOffset,
        length: 0,
        content: ","
      });
      const p = h !== void 0 && h > l.endOffset;
      c.push({
        offset: p ? h + 1 : l.endOffset,
        length: 0,
        content: u ? a + o + "," : a + o
      });
    }
    return c;
  } else {
    if (l.setting) return [{
      offset: l.startOffset,
      length: 0,
      content: o + ","
    }];
    const c = (r[i.index - 1] && !r[i.index - 1].setting ? a : "") + o + (OYs(i.index, r) ? "," : "") + a;
    return [{
      offset: l.startOffset,
      length: 0,
      content: c
    }];
  }
}
function MVi(t, e) {
  return e.filter(n => n.setting?.key === t)[0];
}
function xHc(t, e) {
  for (let n = t - 1; n >= 0; n--) if (e[n].setting) return e[n];
}
function OYs(t, e) {
  for (let n = t + 1; n < e.length; n++) if (e[n].setting) return e[n];
}
function VUn(t, e, n) {
  const i = t.indexOf(e),
    r = t.indexOf(n);
  return t.filter((s, o) => i < o && o < r);
}
function FYs(t, e) {
  if (t.length && e.length) {
    let n = 0;
    for (; n < e.length && n < t.length; n++) if (t[n].value !== e[n].value) return e[n - 1];
    return e[n - 1];
  }
}
function AHc(t) {
  const e = [];
  let n = -1,
    i,
    r;
  return oVt(t, {
    onObjectBegin: o => {
      n++;
    },
    onObjectProperty: (o, a, l) => {
      n === 0 && (i = a, r = o);
    },
    onObjectEnd: (o, a) => {
      n--, n === 0 && e.push({
        startOffset: i,
        endOffset: o + a,
        value: t.substring(i, o + a),
        setting: {
          key: r,
          commaOffset: void 0
        }
      });
    },
    onArrayBegin: (o, a) => {
      n++;
    },
    onArrayEnd: (o, a) => {
      n--, n === 0 && e.push({
        startOffset: i,
        endOffset: o + a,
        value: t.substring(i, o + a),
        setting: {
          key: r,
          commaOffset: void 0
        }
      });
    },
    onLiteralValue: (o, a, l) => {
      n === 0 && e.push({
        startOffset: i,
        endOffset: a + l,
        value: t.substring(i, a + l),
        setting: {
          key: r,
          commaOffset: void 0
        }
      });
    },
    onSeparator: (o, a, l) => {
      if (n === 0 && o === ",") {
        let c = e.length - 1;
        for (; c >= 0 && !e[c].setting; c--);
        const u = e[c];
        u && e.splice(c, 1, {
          startOffset: u.startOffset,
          endOffset: u.endOffset,
          value: u.value,
          setting: {
            key: u.setting.key,
            commaOffset: a
          }
        });
      }
    },
    onComment: (o, a) => {
      n === 0 && e.push({
        startOffset: o,
        endOffset: o + a,
        value: t.substring(o, o + a)
      });
    }
  }), e;
}
dk(), $J(), kt(), Lt(), zp();
function NXE(t) {
  try {
    const e = JSON.parse(t);
    if (typeof e == "string") return {
      settings: e
    };
    if (e && typeof e == "object" && (typeof e.settings == "string" || e.settings === null)) return e;
  } catch {}
  return {
    settings: t
  };
}
var Psn = class {
  constructor(t, e, n) {
    this.fileService = t, this.userDataSyncUtilService = e, this.logService = n;
  }
  async getContent(t) {
    const e = await this.getSettingsContent(t);
    return JSON.stringify(e);
  }
  async getSettingsContent(t) {
    const e = await this.getLocalFileContent(t);
    if (e === null) return {
      settings: null
    };
    {
      const n = this.getIgnoredSettings(),
        i = await this.userDataSyncUtilService.resolveFormattingOptions(t.settingsResource);
      return {
        settings: hTb(e || "{}", "{}", n, i)
      };
    }
  }
  async apply(t, e) {
    const n = NXE(t);
    if (n.settings === null) {
      this.logService.info(`Importing Profile (${e.name}): No settings to apply...`);
      return;
    }
    const i = await this.getLocalFileContent(e),
      r = await this.userDataSyncUtilService.resolveFormattingOptions(e.settingsResource);
    let s;
    try {
      s = hTb(n.settings, i || "{}", this.getIgnoredSettings(), r);
    } catch (o) {
      this.logService.warn(`Importing Profile (${e.name}): Failed to merge ignored settings. Applying raw settings content.`, o), s = n.settings;
    }
    await this.fileService.writeFile(e.settingsResource, Ar.fromString(s));
  }
  getIgnoredSettings() {
    const t = Ui.as(_p.Configuration).getConfigurationProperties();
    return Object.keys(t).filter(n => t[n]?.scope === 2 || t[n]?.scope === 3 || t[n]?.scope === 7);
  }
  async getLocalFileContent(t) {
    try {
      return (await this.fileService.readFile(t.settingsResource)).value.toString();
    } catch (e) {
      if (e instanceof vA && e.fileOperationResult === 1) return null;
      throw e;
    }
  }
};
Psn = Ae([F(0, Vr), F(1, cTb), F(2, Ni)], Psn);
var BYs = class {
  constructor(t, e, n) {
    this.profile = t, this.uriIdentityService = e, this.instantiationService = n, this.type = "settings", this.handle = "settings", this.label = {
      label: D(13278, null)
    }, this.collapsibleState = VB.Expanded;
  }
  async getChildren() {
    return [{
      handle: this.profile.settingsResource.toString(),
      resourceUri: this.profile.settingsResource,
      collapsibleState: VB.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: yct,
        title: "",
        arguments: [this.profile.settingsResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Psn).getSettingsContent(this.profile)).settings !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Psn).getContent(this.profile);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.settings;
  }
};
BYs = Ae([F(1, rh), F(2, _n)], BYs), E(), za(), fs(), Xi(), Ri(), dk(), $J(), kt(), Lt(), zp();
var Msn = class {
  constructor(t, e) {
    this.fileService = t, this.logService = e;
  }
  async getContent(t) {
    const e = await this.getKeybindingsResourceContent(t);
    return JSON.stringify(e);
  }
  async getKeybindingsResourceContent(t) {
    return {
      keybindings: await this.getKeybindingsContent(t),
      platform: ove
    };
  }
  async apply(t, e) {
    const n = JSON.parse(t);
    if (n.keybindings === null) {
      this.logService.info(`Importing Profile (${e.name}): No keybindings to apply...`);
      return;
    }
    await this.fileService.writeFile(e.keybindingsResource, Ar.fromString(n.keybindings));
  }
  async getKeybindingsContent(t) {
    try {
      return (await this.fileService.readFile(t.keybindingsResource)).value.toString();
    } catch (e) {
      if (e instanceof vA && e.fileOperationResult === 1) return null;
      throw e;
    }
  }
};
Msn = Ae([F(0, Vr), F(1, Ni)], Msn);
var UYs = class {
  constructor(t, e, n) {
    this.profile = t, this.uriIdentityService = e, this.instantiationService = n, this.type = "keybindings", this.handle = "keybindings", this.label = {
      label: D(13277, null)
    }, this.collapsibleState = VB.Expanded;
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.keybindings;
  }
  async getChildren() {
    return [{
      handle: this.profile.keybindingsResource.toString(),
      resourceUri: this.profile.keybindingsResource,
      collapsibleState: VB.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: yct,
        title: "",
        arguments: [this.profile.keybindingsResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Msn).getKeybindingsResourceContent(this.profile)).keybindings !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Msn).getContent(this.profile);
  }
};
UYs = Ae([F(1, rh), F(2, _n)], UYs), E(), za(), hu(), Lt(), fs(), kt(), Xi(), zp(), $J(), dk();
function LXE(t, e, n) {
  const i = t.joinPath(e, n);
  if (!(!t.isEqualOrParent(i, e) || t.isEqual(i, e))) return i;
}
var G3t = class {
  constructor(t, e, n) {
    this.fileService = t, this.uriIdentityService = e, this.logService = n;
  }
  async getContent(t, e) {
    const n = await this.getSnippets(t, e);
    return JSON.stringify({
      snippets: n
    });
  }
  async apply(t, e) {
    const n = JSON.parse(t);
    for (const i in n.snippets) {
      const r = LXE(this.uriIdentityService.extUri, e.snippetsHome, i);
      if (!r) {
        this.logService.warn(`SnippetsResource: Ignoring snippet with key '${i}' as it escapes the snippets folder.`);
        continue;
      }
      await this.fileService.writeFile(r, Ar.fromString(n.snippets[i]));
    }
  }
  async getSnippets(t, e) {
    const n = {},
      i = await this.getSnippetsResources(t, e);
    for (const r of i) {
      const s = this.uriIdentityService.extUri.relativePath(t.snippetsHome, r),
        o = await this.fileService.readFile(r);
      n[s] = o.value.toString();
    }
    return n;
  }
  async getSnippetsResources(t, e) {
    const n = [];
    let i;
    try {
      i = await this.fileService.resolve(t.snippetsHome);
    } catch (r) {
      if (r instanceof vA && r.fileOperationResult === 1) return n;
      throw r;
    }
    for (const {
      resource: r
    } of i.children || []) {
      if (e?.has(r)) continue;
      const s = this.uriIdentityService.extUri.extname(r);
      (s === ".json" || s === ".code-snippets") && n.push(r);
    }
    return n;
  }
};
G3t = Ae([F(0, Vr), F(1, rh), F(2, Ni)], G3t);
var jYs = class {
  constructor(t, e, n) {
    this.profile = t, this.instantiationService = e, this.uriIdentityService = n, this.type = "snippets", this.label = {
      label: D(13279, null)
    }, this.collapsibleState = VB.Collapsed, this.excludedSnippets = new lZ(), this.handle = this.profile.snippetsHome.toString();
  }
  async getChildren() {
    const t = await this.instantiationService.createInstance(G3t).getSnippetsResources(this.profile),
      e = this;
    return t.map(n => ({
      handle: n.toString(),
      parent: e,
      resourceUri: n,
      collapsibleState: VB.None,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(n)
      },
      checkbox: e.checkbox ? {
        get isChecked() {
          return !e.excludedSnippets.has(n);
        },
        set isChecked(i) {
          i ? e.excludedSnippets.delete(n) : e.excludedSnippets.add(n);
        },
        accessibilityInformation: {
          label: D(13280, null, this.uriIdentityService.extUri.basename(n))
        }
      } : void 0,
      command: {
        id: yct,
        title: "",
        arguments: [n, void 0, void 0]
      }
    }));
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(G3t).getSnippetsResources(this.profile)).length > 0;
  }
  async getContent() {
    return this.instantiationService.createInstance(G3t).getContent(this.profile, this.excludedSnippets);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.snippets;
  }
};
jYs = Ae([F(1, _n), F(2, rh)], jYs), E(), za(), Lt(), fs(), kt(), Xi(), zp(), $J(), dk();
var Dsn = class {
  constructor(t, e) {
    this.fileService = t, this.logService = e;
  }
  async getContent(t) {
    const e = await this.getTasksResourceContent(t);
    return JSON.stringify(e);
  }
  async getTasksResourceContent(t) {
    return {
      tasks: await this.getTasksContent(t)
    };
  }
  async apply(t, e) {
    const n = JSON.parse(t);
    if (!n.tasks) {
      this.logService.info(`Importing Profile (${e.name}): No tasks to apply...`);
      return;
    }
    await this.fileService.writeFile(e.tasksResource, Ar.fromString(n.tasks));
  }
  async getTasksContent(t) {
    try {
      return (await this.fileService.readFile(t.tasksResource)).value.toString();
    } catch (e) {
      if (e instanceof vA && e.fileOperationResult === 1) return null;
      throw e;
    }
  }
};
Dsn = Ae([F(0, Vr), F(1, Ni)], Dsn);
var $Ys = class {
  constructor(t, e, n) {
    this.profile = t, this.uriIdentityService = e, this.instantiationService = n, this.type = "tasks", this.handle = "tasks", this.label = {
      label: D(13281, null)
    }, this.collapsibleState = VB.Expanded;
  }
  async getChildren() {
    return [{
      handle: this.profile.tasksResource.toString(),
      resourceUri: this.profile.tasksResource,
      collapsibleState: VB.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: yct,
        title: "",
        arguments: [this.profile.tasksResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Dsn).getTasksResourceContent(this.profile)).tasks !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Dsn).getContent(this.profile);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.tasks;
  }
};
$Ys = Ae([F(1, rh), F(2, _n)], $Ys), E(), fo(), vs(), Ve(), Lt(), By(), n5(), kt(), IW(), Xi(), er(), E(), Ve(), O3o(), kt(), er(), qt(), E(), ba(), qt(), Ve(), za();
var pTb = class extends at {
    constructor(t, e, n) {
      super(), this.channel = t, this.profile = e, this.workspace = n;
    }
    async getItems() {
      const t = {
          profile: this.profile,
          workspace: this.workspace
        },
        e = await this.channel.call("getItems", t);
      return new Map(e);
    }
    async collectionBulkInsert(t, e) {
      return this.channel.call("collectionBulkInsert", [this.profile, this.workspace, t, e]);
    }
    async collectionUpsertIfPreferred(t, e) {
      return this.channel.call("collectionUpsertIfPreferred", [this.profile, this.workspace, t, e]);
    }
    async collectionDeleteMany(t, e) {
      return this.channel.call("collectionDeleteMany", [this.profile, this.workspace, t, e]);
    }
    async collectionQuery(t, e) {
      return this.channel.call("collectionQuery", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVGet(t, e) {
      return e?.(`[storageIpc] BaseStorageDatabaseClient.cursorDiskKVGet: ${t}`), this.channel.call("cursorDiskKVGet", [this.profile, this.workspace, t]);
    }
    async cursorDiskKVGetWithLogs(t) {
      return this.channel.call("cursorDiskKVGetWithLogs", [this.profile, this.workspace, t]);
    }
    async cursorDiskKVGetBatch(t) {
      return this.channel.call("cursorDiskKVGetBatch", [this.profile, this.workspace, t]);
    }
    async cursorDiskKVSet(t, e) {
      return this.channel.call("cursorDiskKVSet", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVSetIfAbsent(t, e) {
      return this.channel.call("cursorDiskKVSetIfAbsent", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVReplaceIfEquals(t, e, n) {
      return this.channel.call("cursorDiskKVReplaceIfEquals", [this.profile, this.workspace, t, e, n]);
    }
    async cursorDiskKVSetBinary(t, e) {
      return this.channel.call("cursorDiskKVSetBinary", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVSetBinaryBatch(t) {
      const e = t.map(([n, i]) => [n, Ar.wrap(i)]);
      return this.channel.call("cursorDiskKVSetBinaryBatch", [this.profile, this.workspace, e]);
    }
    async cursorDiskKVSetBatch(t, e) {
      return this.channel.call("cursorDiskKVSetBatch", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVGetBinary(t) {
      return this.channel.call("cursorDiskKVGetBinary", [this.profile, this.workspace, t]);
    }
    async cursorDiskKVDelete(t, e) {
      return this.channel.call("cursorDiskKVDelete", [this.profile, this.workspace, t, e]);
    }
    async cursorDiskKVClearPrefix(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: t
      };
      return this.channel.call("cursorDiskKVClearPrefix", e);
    }
    async cursorDiskKVGetPrefix(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: t
      };
      return this.channel.call("cursorDiskKVGetPrefix", e);
    }
    async cursorDiskKVGetPrefixKeys(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: t
      };
      return this.channel.call("cursorDiskKVGetPrefixKeys", e);
    }
    async cursorDiskKVGetPrefixBinary(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: t
      };
      return this.channel.call("cursorDiskKVGetPrefixBinary", e);
    }
    async updateItems(t, e) {
      const n = t.insert ? Array.from(t.insert.entries()) : [],
        i = t.delete ? Array.from(t.delete.values()) : [],
        r = d => {
          let h = 100;
          for (const [p, f] of d) h += p.length + f.length + 20;
          return h;
        },
        s = d => {
          let h = 100;
          for (const p of d) h += p.length + 10;
          return h;
        },
        o = n.length > 0 ? r(n) : 0,
        a = i.length > 0 ? s(i) : 0;
      if (o + a < eBt) return this.channel.call("updateItems", {
        profile: this.profile,
        workspace: this.workspace,
        insert: n.length > 0 ? n : void 0,
        delete: i.length > 0 ? i : void 0
      });
      const l = async d => {
        await this.channel.call("updateItems", {
          profile: this.profile,
          workspace: this.workspace,
          ...d
        }), e?.({
          insert: d.insert && new Map(d.insert),
          delete: d.delete && new Set(d.delete)
        });
      };
      let c = [],
        u = 0;
      for (const d of n) {
        const h = d[0].length + d[1].length + 20;
        if (h > eBt) {
          c.length > 0 && (await l({
            insert: c
          }), c = [], u = 0), console.warn(`[storage] Item exceeds IPC threshold: key="${d[0].substring(0, 100)}..." size=${h.toLocaleString()} bytes`), await l({
            insert: [d]
          });
          continue;
        }
        u + h > eBt && c.length > 0 && (await l({
          insert: c
        }), c = [], u = 0), c.push(d), u += h;
      }
      if (c.length > 0 && (await l({
        insert: c
      })), i.length > 0) if (s(i) < eBt) await l({
        delete: i
      });else {
        let h = [],
          p = 0;
        for (const f of i) {
          const g = f.length + 10;
          p + g > eBt && h.length > 0 && (await l({
            delete: h
          }), h = [], p = 0), h.push(f), p += g;
        }
        h.length > 0 && (await l({
          delete: h
        }));
      }
    }
    optimize(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        incrementalPages: t?.incrementalPages,
        checkpointWal: t?.checkpointWal
      };
      return this.channel.call("optimize", e);
    }
    getStorageStats() {
      const t = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("getStorageStats", t);
    }
    getVacuumState() {
      const t = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("getVacuumState", t);
    }
    getStorageSizeBreakdown(t) {
      const e = {
        profile: this.profile,
        workspace: this.workspace,
        payload: t
      };
      return this.channel.call("getStorageSizeBreakdown", e);
    }
    cancelStorageSizeBreakdown() {
      const t = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("cancelStorageSizeBreakdown", t);
    }
  },
  mTb = class extends pTb {
    constructor(t, e) {
      super(t, e, void 0), this._onDidChangeItemsExternal = this._register(new Ze()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
    }
    registerListeners() {
      this._register(this.channel.listen("onDidChangeStorage", {
        profile: this.profile
      })(t => this.onDidChangeStorage(t)));
    }
    onDidChangeStorage(t) {
      (Array.isArray(t.changed) || Array.isArray(t.deleted)) && this._onDidChangeItemsExternal.fire({
        changed: t.changed ? new Map(t.changed) : void 0,
        deleted: t.deleted ? new Set(t.deleted) : void 0
      });
    }
  },
  OXE = class extends pTb {
    constructor(t, e, n) {
      super(t, void 0, n), this._onDidChangeItemsExternal = this._register(new Ze()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
    }
    registerListeners() {
      this._register(this.channel.listen("onDidChangeStorage", {
        profile: void 0,
        workspace: this.workspace
      })(t => this.onDidChangeStorage(t)));
    }
    onDidChangeStorage(t) {
      if (Array.isArray(t.changed)) {
        const e = new Map(t.changed);
        e.has(Nni) && this._onDidChangeItemsExternal.fire({
          changed: new Map([[Nni, e.get(Nni)]]),
          deleted: void 0
        });
      }
    }
  },
  fTb = class extends mTb {
    constructor(t) {
      super(t, void 0);
    }
    async close() {
      this.dispose();
    }
  },
  gTb = class extends mTb {
    constructor(t, e) {
      super(t, e);
    }
    async close() {
      this.dispose();
    }
  },
  FXE = class extends OXE {
    constructor(t, e) {
      super(t, void 0, e);
    }
    async close() {
      this.dispose();
    }
  };
s2();
var HYs = Qn("IUserDataProfileStorageService"),
  RHc = class extends at {
    constructor(t, e) {
      super(), this.storageService = e, t && (this.storageServicesMap = this._register(new ua()));
    }
    async readStorageData(t) {
      return this.withProfileScopedStorageService(t, async e => this.getItems(e));
    }
    async updateStorageData(t, e, n) {
      return this.withProfileScopedStorageService(t, async i => this.writeItems(i, e, n));
    }
    async withProfileScopedStorageService(t, e) {
      if (this.storageService.hasScope(t)) return e(this.storageService);
      let n = this.storageServicesMap?.get(t.id);
      if (!n) {
        n = new UXE(this.createStorageDatabase(t)), this.storageServicesMap?.set(t.id, n);
        try {
          await n.initialize();
        } catch (i) {
          throw this.storageServicesMap?.has(t.id) ? this.storageServicesMap.deleteAndDispose(t.id) : n.dispose(), i;
        }
      }
      try {
        const i = await e(n);
        return await n.flush(), i;
      } finally {
        this.storageServicesMap?.has(t.id) || n.dispose();
      }
    }
    getItems(t) {
      const e = new Map(),
        n = i => {
          for (const r of t.keys(0, i)) e.set(r, {
            value: t.get(r, 0),
            target: i
          });
        };
      return n(0), n(1), e;
    }
    writeItems(t, e, n) {
      t.storeAll(Array.from(e.entries()).map(([i, r]) => ({
        key: i,
        value: r,
        scope: 0,
        target: n
      })), !0);
    }
  };
RHc = Ae([F(1, yi)], RHc);
var BXE = class extends RHc {
    constructor(t, e, n, i, r) {
      super(t, i), this.remoteService = e;
      const s = e.getChannel("profileStorageListener"),
        o = this._register(new ei());
      this._onDidChange = this._register(new Ze({
        onWillAddFirstListener: () => {
          o.value = s.listen("onDidChange")(a => {
            r.trace("profile storage changes", a), this._onDidChange.fire({
              targetChanges: a.targetChanges.map(l => wAe(l, n.profilesHome.scheme)),
              valueChanges: a.valueChanges.map(l => ({
                ...l,
                profile: wAe(l.profile, n.profilesHome.scheme)
              }))
            });
          });
        },
        onDidRemoveLastListener: () => o.value = void 0
      })), this.onDidChange = this._onDidChange.event;
    }
    async createStorageDatabase(t) {
      const e = this.remoteService.getChannel("storage");
      return lti(t) ? new fTb(e) : new gTb(e, t);
    }
  },
  UXE = class extends cti {
    constructor(t) {
      super({
        flushInterval: 100
      }), this.profileStorageDatabase = t;
    }
    async doInitialize() {
      const t = await this.profileStorageDatabase,
        e = new ntt(t);
      return this._register(e.onDidChangeStorage(n => {
        this.emitDidChangeValue(0, n);
      })), this._register(On(() => {
        e.close(), e.dispose(), Cke(t) && t.dispose();
      })), this.profileStorage = e, this.profileStorage.init();
    }
    getStorage(t) {
      return t === 0 ? this.profileStorage : void 0;
    }
    getLogDetails() {}
    async switchToProfile() {}
    async switchToWorkspace() {}
    hasScope() {
      return !1;
    }
  };
dk(), FA();
function vTb(t) {
  const e = t.map(({
    id: n
  }) => n).join(", ");
  return D(13263, null, e);
}
var PHc = class extends Error {
    constructor(t) {
      super(vTb(t)), this.name = "ProfileExtensionsSkippedError", this.skippedExtensions = t;
    }
  },
  vQe = class extends Error {
    constructor(t, e = !1) {
      super(t), this.hasAppliedExtensions = e, this.name = "InvalidProfileExtensionsError";
    }
  },
  _Qe = class {
    constructor(t, e, n, i, r) {
      this.extensionManagementService = t, this.extensionGalleryService = e, this.userDataProfileStorageService = n, this.instantiationService = i, this.logService = r;
    }
    async getContent(t, e) {
      const n = await this.getLocalExtensions(t);
      return this.toContent(n, e);
    }
    toContent(t, e) {
      return JSON.stringify(e?.length ? t.filter(n => !e.includes(n.identifier.id.toLowerCase())) : t);
    }
    async apply(t, e, n, i) {
      return this.withProfileScopedServices(e, async r => {
        const {
            profileExtensions: s,
            invalidEntries: o
          } = this.parseProfileExtensions(t),
          a = await this.extensionManagementService.getInstalled(void 0, e.extensionsResource),
          l = [],
          c = [],
          u = [];
        for (const h of s) {
          const p = r.getDisabledExtensions().some(g => Yc(g, h.identifier)),
            f = a.find(g => Yc(g.identifier, h.identifier));
          (!f || !f.isBuiltin && f.preRelease !== h.preRelease) && c.push(h), p !== !!h.disabled && l.push({
            extension: h.identifier,
            enable: !h.disabled
          });
        }
        const d = a.filter(h => !h.isBuiltin && !s.some(({
          identifier: p
        }) => Yc(p, h.identifier)) && !h.isApplicationScoped);
        for (const {
          extension: h,
          enable: p
        } of l) p ? (this.logService.trace(`Importing Profile (${e.name}): Enabling extension...`, h.id), await r.enableExtension(h), this.logService.info(`Importing Profile (${e.name}): Enabled extension...`, h.id)) : (this.logService.trace(`Importing Profile (${e.name}): Disabling extension...`, h.id), await r.disableExtension(h), this.logService.info(`Importing Profile (${e.name}): Disabled extension...`, h.id));
        if (c.length) {
          this.logService.info(`Importing Profile (${e.name}): Started installing extensions.`);
          const h = await this.extensionGalleryService.getExtensions(c.map(f => ({
              ...f.identifier,
              version: f.version,
              hasPreRelease: f.version ? void 0 : f.preRelease
            })), Qs.None),
            p = [];
          if (await Promise.all(c.map(async f => {
            const g = h.find(_ => Yc(_.identifier, f.identifier));
            if (!g) {
              u.push({
                id: f.identifier.id,
                reason: "notFoundInGallery"
              }), this.logService.info(`Importing Profile (${e.name}): Skipped installing extension because it was not found in the gallery.`, f.identifier.id);
              return;
            }
            (await this.extensionManagementService.canInstall(g)) === !0 ? p.push({
              extension: g,
              options: this.extensionManagementService.createImportInstallOptions({
                isMachineScoped: !1,
                donotIncludePackAndDependencies: !0,
                installGivenVersion: !!f.version,
                installPreReleaseVersion: f.preRelease,
                profileLocation: e.extensionsResource,
                context: {
                  [zrs]: !0
                }
              })
            }) : (u.push({
              id: g.identifier.id,
              reason: "cannotInstall"
            }), this.logService.info(`Importing Profile (${e.name}): Skipped installing extension because it cannot be installed.`, g.identifier.id));
          })), p.length) if (i) {
            await this.extensionManagementService.requestPublisherTrust(p);
            for (const f of p) {
              if (i.isCancellationRequested) return;
              n?.(D(13264, null, f.extension.displayName ?? f.extension.identifier.id)), await this.extensionManagementService.installFromGallery(f.extension, f.options);
            }
          } else await this.extensionManagementService.installGalleryExtensions(p);
          this.logService.info(`Importing Profile (${e.name}): Finished installing extensions.`);
        }
        if (d.length && (await Promise.all(d.map(h => this.extensionManagementService.uninstall(h)))), o.length) throw new vQe(this.getInvalidProfileExtensionsMessage(o, u), s.length > u.length);
        if (u.length) throw new PHc(u);
      });
    }
    async copy(t, e, n) {
      await this.extensionManagementService.copyExtensions(t.extensionsResource, e.extensionsResource);
      const i = await this.withProfileScopedServices(t, async r => r.getDisabledExtensions());
      if (n) {
        const r = await this.extensionManagementService.getInstalled(1, e.extensionsResource);
        for (const s of r) i.push(s.identifier);
      }
      await this.withProfileScopedServices(e, async r => Promise.all(i.map(s => r.disableExtension(s))));
    }
    async getLocalExtensions(t) {
      return this.withProfileScopedServices(t, async e => {
        const n = new Map(),
          i = await this.extensionManagementService.getInstalled(void 0, t.extensionsResource),
          r = e.getDisabledExtensions();
        for (const s of i) {
          const {
              identifier: o,
              preRelease: a
            } = s,
            l = r.some(d => Yc(d, o));
          if (s.isBuiltin && !l || !s.isBuiltin && !s.identifier.uuid) continue;
          n.get(o.id.toLowerCase())?.disabled && n.delete(o.id.toLowerCase());
          const u = {
            identifier: o,
            displayName: s.manifest.displayName
          };
          l && (u.disabled = !0), !s.isBuiltin && s.pinned && (u.version = s.manifest.version), !u.version && a && (u.preRelease = !0), u.applicationScoped = s.isApplicationScoped, n.set(u.identifier.id.toLowerCase(), u);
        }
        return [...n.values()];
      });
    }
    async getProfileExtensions(t) {
      const {
        profileExtensions: e,
        invalidEntries: n
      } = this.parseProfileExtensions(t);
      if (n.length && !e.length) throw new vQe(this.getInvalidProfileExtensionsMessage(n));
      return e;
    }
    parseProfileExtensions(t) {
      let e;
      try {
        e = JSON.parse(t);
      } catch {
        throw new vQe(D(13265, null));
      }
      if (!Array.isArray(e)) throw new vQe(D(13266, null));
      const n = [],
        i = [];
      for (let r = 0; r < e.length; r++) try {
        n.push(this.parseProfileExtension(e[r], r));
      } catch (s) {
        if (s instanceof vQe) {
          i.push(r + 1);
          continue;
        }
        throw s;
      }
      return {
        profileExtensions: n,
        invalidEntries: i
      };
    }
    parseProfileExtension(t, e) {
      if (typeof t == "string") {
        const o = t.trim();
        if (!o) throw new vQe(D(13267, null, e + 1));
        return {
          identifier: {
            id: o
          }
        };
      }
      if (!t || typeof t != "object") throw new vQe(D(13268, null, e + 1));
      const n = t,
        i = n.identifier;
      let r;
      if (typeof i == "string") {
        const o = i.trim();
        o && (r = {
          id: o
        });
      } else if (i && typeof i == "object") {
        const o = i,
          a = typeof o.id == "string" ? o.id.trim() : "";
        a && (o.uuid === null || o.uuid === void 0 || typeof o.uuid == "string") && (r = typeof o.uuid == "string" ? {
          id: a,
          uuid: o.uuid
        } : {
          id: a
        });
      }
      if (!r) throw new vQe(D(13269, null, e + 1));
      const s = {
        identifier: r
      };
      return typeof n.displayName == "string" && (s.displayName = n.displayName), typeof n.preRelease == "boolean" && (s.preRelease = n.preRelease), typeof n.applicationScoped == "boolean" && (s.applicationScoped = n.applicationScoped), typeof n.disabled == "boolean" && (s.disabled = n.disabled), typeof n.version == "string" && (s.version = n.version), s;
    }
    getInvalidProfileExtensionsMessage(t, e = []) {
      const n = t.length === 1 ? D(13270, null, t[0]) : D(13271, null, t.join(", "));
      return e.length ? `${n} ${vTb(e)}` : n;
    }
    async withProfileScopedServices(t, e) {
      return this.userDataProfileStorageService.withProfileScopedStorageService(t, async n => {
        const i = new Pt(),
          r = i.add(this.instantiationService.createChild(new EW([yi, n]))),
          s = i.add(r.createInstance(NYs));
        try {
          return await e(s);
        } finally {
          i.dispose();
        }
      });
    }
  };
_Qe = Ae([F(0, NG), F(1, $D), F(2, HYs), F(3, _n), F(4, Ni)], _Qe);