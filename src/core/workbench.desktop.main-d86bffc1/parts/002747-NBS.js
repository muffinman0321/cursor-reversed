function NBS(e, t, n) {
  const i = t.findIndex(s => s.setting?.key === e),
    r = t[i - 1];
  if (r) {
    if (r.setting) {
      const o = rzn(r.setting.key, n);
      if (o) return {
        index: n.indexOf(o),
        insertAfter: !0
      };
    } else {
      const o = aga(i, t);
      if (o) {
        const a = rzn(o.setting.key, n);
        if (a) {
          const c = F0r(n.indexOf(a), n),
            l = ztn(t, o, t[i]);
          if (c) {
            const u = ztn(n, a, c),
              h = B0r(l, u);
            return h ? {
              index: n.indexOf(h),
              insertAfter: !0
            } : {
              index: n.indexOf(c),
              insertAfter: !1
            };
          } else {
            const u = ztn(n, a, n[n.length - 1]),
              h = B0r(l, u);
            return h ? {
              index: n.indexOf(h),
              insertAfter: !0
            } : {
              index: n.length - 1,
              insertAfter: !0
            };
          }
        }
      }
    }
    const s = t[i + 1];
    if (s) if (s.setting) {
      const o = rzn(s.setting.key, n);
      if (o) return {
        index: n.indexOf(o),
        insertAfter: !1
      };
    } else {
      const o = F0r(i, t);
      if (o) {
        const a = rzn(o.setting.key, n);
        if (a) {
          const c = aga(n.indexOf(a), n),
            l = ztn(t, t[i], o);
          if (c) {
            const u = ztn(n, c, a),
              h = B0r(l.reverse(), u.reverse());
            return h ? {
              index: n.indexOf(h),
              insertAfter: !1
            } : {
              index: n.indexOf(c),
              insertAfter: !0
            };
          } else {
            const u = ztn(n, n[0], a),
              h = B0r(l.reverse(), u.reverse());
            return h ? {
              index: n.indexOf(h),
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
function OBS(e, t, n, i, r, s) {
  let o;
  return i.index === -1 ? o = Yq(e, [t], n, s) : o = FBS(e, t, n, i, r, s).map(a => L0t(e, a, s)[0]), fBn(e, o);
}
function FBS(e, t, n, i, r, s) {
  const o = `${JSON.stringify(t)}: ${JSON.stringify(n)}`,
    a = pph(s, e),
    c = r[i.index];
  if (i.insertAfter) {
    const l = [];
    if (c.setting) l.push({
      offset: c.endOffset,
      length: 0,
      content: "," + o
    });else {
      const u = F0r(i.index, r),
        h = aga(i.index, r),
        p = h?.setting?.commaOffset;
      h && p === void 0 && l.push({
        offset: h.endOffset,
        length: 0,
        content: ","
      });
      const g = p !== void 0 && p > c.endOffset;
      l.push({
        offset: g ? p + 1 : c.endOffset,
        length: 0,
        content: u ? a + o + "," : a + o
      });
    }
    return l;
  } else {
    if (c.setting) return [{
      offset: c.startOffset,
      length: 0,
      content: o + ","
    }];
    const l = (r[i.index - 1] && !r[i.index - 1].setting ? a : "") + o + (F0r(i.index, r) ? "," : "") + a;
    return [{
      offset: c.startOffset,
      length: 0,
      content: l
    }];
  }
}
function rzn(e, t) {
  return t.filter(n => n.setting?.key === e)[0];
}
function aga(e, t) {
  for (let n = e - 1; n >= 0; n--) if (t[n].setting) return t[n];
}
function F0r(e, t) {
  for (let n = e + 1; n < t.length; n++) if (t[n].setting) return t[n];
}
function ztn(e, t, n) {
  const i = e.indexOf(t),
    r = e.indexOf(n);
  return e.filter((s, o) => i < o && o < r);
}
function B0r(e, t) {
  if (e.length && t.length) {
    let n = 0;
    for (; n < t.length && n < e.length; n++) if (e[n].value !== t[n].value) return t[n - 1];
    return t[n - 1];
  }
}
function cga(e) {
  const t = [];
  let n = -1,
    i,
    r;
  return Nnt(e, {
    onObjectBegin: o => {
      n++;
    },
    onObjectProperty: (o, a, c) => {
      n === 0 && (i = a, r = o);
    },
    onObjectEnd: (o, a) => {
      n--, n === 0 && t.push({
        startOffset: i,
        endOffset: o + a,
        value: e.substring(i, o + a),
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
      n--, n === 0 && t.push({
        startOffset: i,
        endOffset: o + a,
        value: e.substring(i, o + a),
        setting: {
          key: r,
          commaOffset: void 0
        }
      });
    },
    onLiteralValue: (o, a, c) => {
      n === 0 && t.push({
        startOffset: i,
        endOffset: a + c,
        value: e.substring(i, a + c),
        setting: {
          key: r,
          commaOffset: void 0
        }
      });
    },
    onSeparator: (o, a, c) => {
      if (n === 0 && o === ",") {
        let l = t.length - 1;
        for (; l >= 0 && !t[l].setting; l--);
        const u = t[l];
        u && t.splice(l, 1, {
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
      n === 0 && t.push({
        startOffset: o,
        endOffset: o + a,
        value: e.substring(o, o + a)
      });
    }
  }), t;
}
bd(), x4(), nt(), ut(), ul();
function BBS(e) {
  try {
    const t = JSON.parse(e);
    if (typeof t == "string") return {
      settings: t
    };
    if (t && typeof t == "object" && (typeof t.settings == "string" || t.settings === null)) return t;
  } catch {}
  return {
    settings: e
  };
}
var Kat = class {
  constructor(e, t, n) {
    this.fileService = e, this.userDataSyncUtilService = t, this.logService = n;
  }
  async getContent(e) {
    const t = await this.getSettingsContent(e);
    return JSON.stringify(t);
  }
  async getSettingsContent(e) {
    const t = await this.getLocalFileContent(e);
    if (t === null) return {
      settings: null
    };
    {
      const n = this.getIgnoredSettings(),
        i = await this.userDataSyncUtilService.resolveFormattingOptions(e.settingsResource);
      return {
        settings: t_m(t || "{}", "{}", n, i)
      };
    }
  }
  async apply(e, t) {
    const n = BBS(e);
    if (n.settings === null) {
      this.logService.info(`Importing Profile (${t.name}): No settings to apply...`);
      return;
    }
    const i = await this.getLocalFileContent(t),
      r = await this.userDataSyncUtilService.resolveFormattingOptions(t.settingsResource);
    let s;
    try {
      s = t_m(n.settings, i || "{}", this.getIgnoredSettings(), r);
    } catch (o) {
      this.logService.warn(`Importing Profile (${t.name}): Failed to merge ignored settings. Applying raw settings content.`, o), s = n.settings;
    }
    await this.fileService.writeFile(t.settingsResource, Ai.fromString(s));
  }
  getIgnoredSettings() {
    const e = yn.as(gu.Configuration).getConfigurationProperties();
    return Object.keys(e).filter(n => e[n]?.scope === 2 || e[n]?.scope === 3 || e[n]?.scope === 7);
  }
  async getLocalFileContent(e) {
    try {
      return (await this.fileService.readFile(e.settingsResource)).value.toString();
    } catch (t) {
      if (t instanceof qT && t.fileOperationResult === 1) return null;
      throw t;
    }
  }
};
Kat = re([C(0, Mi), C(1, Zvm), C(2, Gn)], Kat);
var szn = class {
  constructor(e, t, n) {
    this.profile = e, this.uriIdentityService = t, this.instantiationService = n, this.type = "settings", this.handle = "settings", this.label = {
      label: k(13278, null)
    }, this.collapsibleState = RF.Expanded;
  }
  async getChildren() {
    return [{
      handle: this.profile.settingsResource.toString(),
      resourceUri: this.profile.settingsResource,
      collapsibleState: RF.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: Bye,
        title: "",
        arguments: [this.profile.settingsResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Kat).getSettingsContent(this.profile)).settings !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Kat).getContent(this.profile);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.settings;
  }
};
szn = re([C(1, xa), C(2, wt)], szn), I(), Fo(), Wi(), Xn(), qn(), bd(), x4(), nt(), ut(), ul();
var Yat = class {
  constructor(e, t) {
    this.fileService = e, this.logService = t;
  }
  async getContent(e) {
    const t = await this.getKeybindingsResourceContent(e);
    return JSON.stringify(t);
  }
  async getKeybindingsResourceContent(e) {
    return {
      keybindings: await this.getKeybindingsContent(e),
      platform: DW
    };
  }
  async apply(e, t) {
    const n = JSON.parse(e);
    if (n.keybindings === null) {
      this.logService.info(`Importing Profile (${t.name}): No keybindings to apply...`);
      return;
    }
    await this.fileService.writeFile(t.keybindingsResource, Ai.fromString(n.keybindings));
  }
  async getKeybindingsContent(e) {
    try {
      return (await this.fileService.readFile(e.keybindingsResource)).value.toString();
    } catch (t) {
      if (t instanceof qT && t.fileOperationResult === 1) return null;
      throw t;
    }
  }
};
Yat = re([C(0, Mi), C(1, Gn)], Yat);
var ozn = class {
  constructor(e, t, n) {
    this.profile = e, this.uriIdentityService = t, this.instantiationService = n, this.type = "keybindings", this.handle = "keybindings", this.label = {
      label: k(13277, null)
    }, this.collapsibleState = RF.Expanded;
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.keybindings;
  }
  async getChildren() {
    return [{
      handle: this.profile.keybindingsResource.toString(),
      resourceUri: this.profile.keybindingsResource,
      collapsibleState: RF.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: Bye,
        title: "",
        arguments: [this.profile.keybindingsResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Yat).getKeybindingsResourceContent(this.profile)).keybindings !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Yat).getContent(this.profile);
  }
};
ozn = re([C(1, xa), C(2, wt)], ozn), I(), Fo(), lc(), ut(), Wi(), nt(), Xn(), ul(), x4(), bd();
function UBS(e, t, n) {
  const i = e.joinPath(t, n);
  if (!(!e.isEqualOrParent(i, t) || e.isEqual(i, t))) return i;
}
var yGe = class {
  constructor(e, t, n) {
    this.fileService = e, this.uriIdentityService = t, this.logService = n;
  }
  async getContent(e, t) {
    const n = await this.getSnippets(e, t);
    return JSON.stringify({
      snippets: n
    });
  }
  async apply(e, t) {
    const n = JSON.parse(e);
    for (const i in n.snippets) {
      const r = UBS(this.uriIdentityService.extUri, t.snippetsHome, i);
      if (!r) {
        this.logService.warn(`SnippetsResource: Ignoring snippet with key '${i}' as it escapes the snippets folder.`);
        continue;
      }
      await this.fileService.writeFile(r, Ai.fromString(n.snippets[i]));
    }
  }
  async getSnippets(e, t) {
    const n = {},
      i = await this.getSnippetsResources(e, t);
    for (const r of i) {
      const s = this.uriIdentityService.extUri.relativePath(e.snippetsHome, r),
        o = await this.fileService.readFile(r);
      n[s] = o.value.toString();
    }
    return n;
  }
  async getSnippetsResources(e, t) {
    const n = [];
    let i;
    try {
      i = await this.fileService.resolve(e.snippetsHome);
    } catch (r) {
      if (r instanceof qT && r.fileOperationResult === 1) return n;
      throw r;
    }
    for (const {
      resource: r
    } of i.children || []) {
      if (t?.has(r)) continue;
      const s = this.uriIdentityService.extUri.extname(r);
      (s === ".json" || s === ".code-snippets") && n.push(r);
    }
    return n;
  }
};
yGe = re([C(0, Mi), C(1, xa), C(2, Gn)], yGe);
var azn = class {
  constructor(e, t, n) {
    this.profile = e, this.instantiationService = t, this.uriIdentityService = n, this.type = "snippets", this.label = {
      label: k(13279, null)
    }, this.collapsibleState = RF.Collapsed, this.excludedSnippets = new UO(), this.handle = this.profile.snippetsHome.toString();
  }
  async getChildren() {
    const e = await this.instantiationService.createInstance(yGe).getSnippetsResources(this.profile),
      t = this;
    return e.map(n => ({
      handle: n.toString(),
      parent: t,
      resourceUri: n,
      collapsibleState: RF.None,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(n)
      },
      checkbox: t.checkbox ? {
        get isChecked() {
          return !t.excludedSnippets.has(n);
        },
        set isChecked(i) {
          i ? t.excludedSnippets.delete(n) : t.excludedSnippets.add(n);
        },
        accessibilityInformation: {
          label: k(13280, null, this.uriIdentityService.extUri.basename(n))
        }
      } : void 0,
      command: {
        id: Bye,
        title: "",
        arguments: [n, void 0, void 0]
      }
    }));
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(yGe).getSnippetsResources(this.profile)).length > 0;
  }
  async getContent() {
    return this.instantiationService.createInstance(yGe).getContent(this.profile, this.excludedSnippets);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.snippets;
  }
};
azn = re([C(1, wt), C(2, xa)], azn), I(), Fo(), ut(), Wi(), nt(), Xn(), ul(), x4(), bd();
var Xat = class {
  constructor(e, t) {
    this.fileService = e, this.logService = t;
  }
  async getContent(e) {
    const t = await this.getTasksResourceContent(e);
    return JSON.stringify(t);
  }
  async getTasksResourceContent(e) {
    return {
      tasks: await this.getTasksContent(e)
    };
  }
  async apply(e, t) {
    const n = JSON.parse(e);
    if (!n.tasks) {
      this.logService.info(`Importing Profile (${t.name}): No tasks to apply...`);
      return;
    }
    await this.fileService.writeFile(t.tasksResource, Ai.fromString(n.tasks));
  }
  async getTasksContent(e) {
    try {
      return (await this.fileService.readFile(e.tasksResource)).value.toString();
    } catch (t) {
      if (t instanceof qT && t.fileOperationResult === 1) return null;
      throw t;
    }
  }
};
Xat = re([C(0, Mi), C(1, Gn)], Xat);
var czn = class {
  constructor(e, t, n) {
    this.profile = e, this.uriIdentityService = t, this.instantiationService = n, this.type = "tasks", this.handle = "tasks", this.label = {
      label: k(13281, null)
    }, this.collapsibleState = RF.Expanded;
  }
  async getChildren() {
    return [{
      handle: this.profile.tasksResource.toString(),
      resourceUri: this.profile.tasksResource,
      collapsibleState: RF.None,
      parent: this,
      accessibilityInformation: {
        label: this.uriIdentityService.extUri.basename(this.profile.settingsResource)
      },
      command: {
        id: Bye,
        title: "",
        arguments: [this.profile.tasksResource, void 0, void 0]
      }
    }];
  }
  async hasContent() {
    return (await this.instantiationService.createInstance(Xat).getTasksResourceContent(this.profile)).tasks !== null;
  }
  async getContent() {
    return this.instantiationService.createInstance(Xat).getContent(this.profile);
  }
  isFromDefaultProfile() {
    return !this.profile.isDefault && !!this.profile.useDefaultFlags?.tasks;
  }
};
czn = re([C(1, xa), C(2, wt)], czn), I(), Lr(), Si(), we(), ut(), Bg(), Xw(), nt(), XC(), Xn(), Vn(), I(), we(), Sos(), nt(), Vn(), Ct(), I(), xo(), Ct(), we(), Fo();
var n_m = class extends Ee {
    constructor(e, t, n) {
      super(), this.channel = e, this.profile = t, this.workspace = n;
    }
    async getItems() {
      const e = {
          profile: this.profile,
          workspace: this.workspace
        },
        t = await this.channel.call("getItems", e);
      return new Map(t);
    }
    async collectionBulkInsert(e, t) {
      return this.channel.call("collectionBulkInsert", [this.profile, this.workspace, e, t]);
    }
    async collectionUpsertIfPreferred(e, t) {
      return this.channel.call("collectionUpsertIfPreferred", [this.profile, this.workspace, e, t]);
    }
    async collectionDeleteMany(e, t) {
      return this.channel.call("collectionDeleteMany", [this.profile, this.workspace, e, t]);
    }
    async collectionQuery(e, t) {
      return this.channel.call("collectionQuery", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVGet(e, t) {
      return t?.(`[storageIpc] BaseStorageDatabaseClient.cursorDiskKVGet: ${e}`), this.channel.call("cursorDiskKVGet", [this.profile, this.workspace, e]);
    }
    async cursorDiskKVGetWithLogs(e) {
      return this.channel.call("cursorDiskKVGetWithLogs", [this.profile, this.workspace, e]);
    }
    async cursorDiskKVGetBatch(e) {
      return this.channel.call("cursorDiskKVGetBatch", [this.profile, this.workspace, e]);
    }
    async cursorDiskKVSet(e, t) {
      return this.channel.call("cursorDiskKVSet", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVSetIfAbsent(e, t) {
      return this.channel.call("cursorDiskKVSetIfAbsent", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVReplaceIfEquals(e, t, n) {
      return this.channel.call("cursorDiskKVReplaceIfEquals", [this.profile, this.workspace, e, t, n]);
    }
    async cursorDiskKVSetBinary(e, t) {
      return this.channel.call("cursorDiskKVSetBinary", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVSetBinaryBatch(e) {
      const t = e.map(([n, i]) => [n, Ai.wrap(i)]);
      return this.channel.call("cursorDiskKVSetBinaryBatch", [this.profile, this.workspace, t]);
    }
    async cursorDiskKVSetBatch(e, t) {
      return this.channel.call("cursorDiskKVSetBatch", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVGetBinary(e) {
      return this.channel.call("cursorDiskKVGetBinary", [this.profile, this.workspace, e]);
    }
    async cursorDiskKVDelete(e, t) {
      return this.channel.call("cursorDiskKVDelete", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVClearPrefix(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: e
      };
      return this.channel.call("cursorDiskKVClearPrefix", t);
    }
    async cursorDiskKVGetPrefix(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: e
      };
      return this.channel.call("cursorDiskKVGetPrefix", t);
    }
    async cursorDiskKVGetPrefixKeys(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: e
      };
      return this.channel.call("cursorDiskKVGetPrefixKeys", t);
    }
    async cursorDiskKVGetPrefixBinary(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        prefix: e
      };
      return this.channel.call("cursorDiskKVGetPrefixBinary", t);
    }
    async updateItems(e, t) {
      const n = e.insert ? Array.from(e.insert.entries()) : [],
        i = e.delete ? Array.from(e.delete.values()) : [],
        r = h => {
          let p = 100;
          for (const [g, f] of h) p += g.length + f.length + 20;
          return p;
        },
        s = h => {
          let p = 100;
          for (const g of h) p += g.length + 10;
          return p;
        },
        o = n.length > 0 ? r(n) : 0,
        a = i.length > 0 ? s(i) : 0;
      if (o + a < Cgt) return this.channel.call("updateItems", {
        profile: this.profile,
        workspace: this.workspace,
        insert: n.length > 0 ? n : void 0,
        delete: i.length > 0 ? i : void 0
      });
      const c = async h => {
        await this.channel.call("updateItems", {
          profile: this.profile,
          workspace: this.workspace,
          ...h
        }), t?.({
          insert: h.insert && new Map(h.insert),
          delete: h.delete && new Set(h.delete)
        });
      };
      let l = [],
        u = 0;
      for (const h of n) {
        const p = h[0].length + h[1].length + 20;
        if (p > Cgt) {
          l.length > 0 && (await c({
            insert: l
          }), l = [], u = 0), console.warn(`[storage] Item exceeds IPC threshold: key="${h[0].substring(0, 100)}..." size=${p.toLocaleString()} bytes`), await c({
            insert: [h]
          });
          continue;
        }
        u + p > Cgt && l.length > 0 && (await c({
          insert: l
        }), l = [], u = 0), l.push(h), u += p;
      }
      if (l.length > 0 && (await c({
        insert: l
      })), i.length > 0) if (s(i) < Cgt) await c({
        delete: i
      });else {
        let p = [],
          g = 0;
        for (const f of i) {
          const v = f.length + 10;
          g + v > Cgt && p.length > 0 && (await c({
            delete: p
          }), p = [], g = 0), p.push(f), g += v;
        }
        p.length > 0 && (await c({
          delete: p
        }));
      }
    }
    optimize(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        incrementalPages: e?.incrementalPages,
        checkpointWal: e?.checkpointWal
      };
      return this.channel.call("optimize", t);
    }
    getStorageStats() {
      const e = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("getStorageStats", e);
    }
    getVacuumState() {
      const e = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("getVacuumState", e);
    }
    getStorageSizeBreakdown(e) {
      const t = {
        profile: this.profile,
        workspace: this.workspace,
        payload: e
      };
      return this.channel.call("getStorageSizeBreakdown", t);
    }
    cancelStorageSizeBreakdown() {
      const e = {
        profile: this.profile,
        workspace: this.workspace
      };
      return this.channel.call("cancelStorageSizeBreakdown", e);
    }
  },
  i_m = class extends n_m {
    constructor(e, t) {
      super(e, t, void 0), this._onDidChangeItemsExternal = this._register(new be()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
    }
    registerListeners() {
      this._register(this.channel.listen("onDidChangeStorage", {
        profile: this.profile
      })(e => this.onDidChangeStorage(e)));
    }
    onDidChangeStorage(e) {
      (Array.isArray(e.changed) || Array.isArray(e.deleted)) && this._onDidChangeItemsExternal.fire({
        changed: e.changed ? new Map(e.changed) : void 0,
        deleted: e.deleted ? new Set(e.deleted) : void 0
      });
    }
  },
  $BS = class extends n_m {
    constructor(e, t, n) {
      super(e, void 0, n), this._onDidChangeItemsExternal = this._register(new be()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
    }
    registerListeners() {
      this._register(this.channel.listen("onDidChangeStorage", {
        profile: void 0,
        workspace: this.workspace
      })(e => this.onDidChangeStorage(e)));
    }
    onDidChangeStorage(e) {
      if (Array.isArray(e.changed)) {
        const t = new Map(e.changed);
        t.has(R_n) && this._onDidChangeItemsExternal.fire({
          changed: new Map([[R_n, t.get(R_n)]]),
          deleted: void 0
        });
      }
    }
  },
  r_m = class extends i_m {
    constructor(e) {
      super(e, void 0);
    }
    async close() {
      this.dispose();
    }
  },
  s_m = class extends i_m {
    constructor(e, t) {
      super(e, t);
    }
    async close() {
      this.dispose();
    }
  },
  HBS = class extends $BS {
    constructor(e, t) {
      super(e, void 0, t);
    }
    async close() {
      this.dispose();
    }
  };
SC();
var U0r = vn("IUserDataProfileStorageService"),
  lga = class extends Ee {
    constructor(e, t) {
      super(), this.storageService = t, e && (this.storageServicesMap = this._register(new fo()));
    }
    async readStorageData(e) {
      return this.withProfileScopedStorageService(e, async t => this.getItems(t));
    }
    async updateStorageData(e, t, n) {
      return this.withProfileScopedStorageService(e, async i => this.writeItems(i, t, n));
    }
    async withProfileScopedStorageService(e, t) {
      if (this.storageService.hasScope(e)) return t(this.storageService);
      let n = this.storageServicesMap?.get(e.id);
      if (!n) {
        n = new GBS(this.createStorageDatabase(e)), this.storageServicesMap?.set(e.id, n);
        try {
          await n.initialize();
        } catch (i) {
          throw this.storageServicesMap?.has(e.id) ? this.storageServicesMap.deleteAndDispose(e.id) : n.dispose(), i;
        }
      }
      try {
        const i = await t(n);
        return await n.flush(), i;
      } finally {
        this.storageServicesMap?.has(e.id) || n.dispose();
      }
    }
    getItems(e) {
      const t = new Map(),
        n = i => {
          for (const r of e.keys(0, i)) t.set(r, {
            value: e.get(r, 0),
            target: i
          });
        };
      return n(0), n(1), t;
    }
    writeItems(e, t, n) {
      e.storeAll(Array.from(t.entries()).map(([i, r]) => ({
        key: i,
        value: r,
        scope: 0,
        target: n
      })), !0);
    }
  };
lga = re([C(1, _n)], lga);
var WBS = class extends lga {
    constructor(e, t, n, i, r) {
      super(e, i), this.remoteService = t;
      const s = t.getChannel("profileStorageListener"),
        o = this._register(new on());
      this._onDidChange = this._register(new be({
        onWillAddFirstListener: () => {
          o.value = s.listen("onDidChange")(a => {
            r.trace("profile storage changes", a), this._onDidChange.fire({
              targetChanges: a.targetChanges.map(c => ave(c, n.profilesHome.scheme)),
              valueChanges: a.valueChanges.map(c => ({
                ...c,
                profile: ave(c.profile, n.profilesHome.scheme)
              }))
            });
          });
        },
        onDidRemoveLastListener: () => o.value = void 0
      })), this.onDidChange = this._onDidChange.event;
    }
    async createStorageDatabase(e) {
      const t = this.remoteService.getChannel("storage");
      return Xbn(e) ? new r_m(t) : new s_m(t, e);
    }
  },
  GBS = class extends Zbn {
    constructor(e) {
      super({
        flushInterval: 100
      }), this.profileStorageDatabase = e;
    }
    async doInitialize() {
      const e = await this.profileStorageDatabase,
        t = new O9e(e);
      return this._register(t.onDidChangeStorage(n => {
        this.emitDidChangeValue(0, n);
      })), this._register(en(() => {
        t.close(), t.dispose(), o$(e) && e.dispose();
      })), this.profileStorage = t, this.profileStorage.init();
    }
    getStorage(e) {
      return e === 0 ? this.profileStorage : void 0;
    }
    getLogDetails() {}
    async switchToProfile() {}
    async switchToWorkspace() {}
    hasScope() {
      return !1;
    }
  };
bd(), ES();
function o_m(e) {
  const t = e.map(({
    id: n
  }) => n).join(", ");
  return k(13263, null, t);
}
var uga = class extends Error {
    constructor(e) {
      super(o_m(e)), this.name = "ProfileExtensionsSkippedError", this.skippedExtensions = e;
    }
  },
  YOe = class extends Error {
    constructor(e, t = !1) {
      super(e), this.hasAppliedExtensions = t, this.name = "InvalidProfileExtensionsError";
    }
  },
  XOe = class {
    constructor(e, t, n, i, r) {
      this.extensionManagementService = e, this.extensionGalleryService = t, this.userDataProfileStorageService = n, this.instantiationService = i, this.logService = r;
    }
    async getContent(e, t) {
      const n = await this.getLocalExtensions(e);
      return this.toContent(n, t);
    }
    toContent(e, t) {
      return JSON.stringify(t?.length ? e.filter(n => !t.includes(n.identifier.id.toLowerCase())) : e);
    }
    async apply(e, t, n, i) {
      return this.withProfileScopedServices(t, async r => {
        const {
            profileExtensions: s,
            invalidEntries: o
          } = this.parseProfileExtensions(e),
          a = await this.extensionManagementService.getInstalled(void 0, t.extensionsResource),
          c = [],
          l = [],
          u = [];
        for (const p of s) {
          const g = r.getDisabledExtensions().some(v => Ao(v, p.identifier)),
            f = a.find(v => Ao(v.identifier, p.identifier));
          (!f || !f.isBuiltin && f.preRelease !== p.preRelease) && l.push(p), g !== !!p.disabled && c.push({
            extension: p.identifier,
            enable: !p.disabled
          });
        }
        const h = a.filter(p => !p.isBuiltin && !s.some(({
          identifier: g
        }) => Ao(g, p.identifier)) && !p.isApplicationScoped);
        for (const {
          extension: p,
          enable: g
        } of c) g ? (this.logService.trace(`Importing Profile (${t.name}): Enabling extension...`, p.id), await r.enableExtension(p), this.logService.info(`Importing Profile (${t.name}): Enabled extension...`, p.id)) : (this.logService.trace(`Importing Profile (${t.name}): Disabling extension...`, p.id), await r.disableExtension(p), this.logService.info(`Importing Profile (${t.name}): Disabled extension...`, p.id));
        if (l.length) {
          this.logService.info(`Importing Profile (${t.name}): Started installing extensions.`);
          const p = await this.extensionGalleryService.getExtensions(l.map(f => ({
              ...f.identifier,
              version: f.version,
              hasPreRelease: f.version ? void 0 : f.preRelease
            })), ur.None),
            g = [];
          if (await Promise.all(l.map(async f => {
            const v = p.find(b => Ao(b.identifier, f.identifier));
            if (!v) {
              u.push({
                id: f.identifier.id,
                reason: "notFoundInGallery"
              }), this.logService.info(`Importing Profile (${t.name}): Skipped installing extension because it was not found in the gallery.`, f.identifier.id);
              return;
            }
            (await this.extensionManagementService.canInstall(v)) === !0 ? g.push({
              extension: v,
              options: this.extensionManagementService.createImportInstallOptions({
                isMachineScoped: !1,
                donotIncludePackAndDependencies: !0,
                installGivenVersion: !!f.version,
                installPreReleaseVersion: f.preRelease,
                profileLocation: t.extensionsResource,
                context: {
                  [MZi]: !0
                }
              })
            }) : (u.push({
              id: v.identifier.id,
              reason: "cannotInstall"
            }), this.logService.info(`Importing Profile (${t.name}): Skipped installing extension because it cannot be installed.`, v.identifier.id));
          })), g.length) if (i) {
            await this.extensionManagementService.requestPublisherTrust(g);
            for (const f of g) {
              if (i.isCancellationRequested) return;
              n?.(k(13264, null, f.extension.displayName ?? f.extension.identifier.id)), await this.extensionManagementService.installFromGallery(f.extension, f.options);
            }
          } else await this.extensionManagementService.installGalleryExtensions(g);
          this.logService.info(`Importing Profile (${t.name}): Finished installing extensions.`);
        }
        if (h.length && (await Promise.all(h.map(p => this.extensionManagementService.uninstall(p)))), o.length) throw new YOe(this.getInvalidProfileExtensionsMessage(o, u), s.length > u.length);
        if (u.length) throw new uga(u);
      });
    }
    async copy(e, t, n) {
      await this.extensionManagementService.copyExtensions(e.extensionsResource, t.extensionsResource);
      const i = await this.withProfileScopedServices(e, async r => r.getDisabledExtensions());
      if (n) {
        const r = await this.extensionManagementService.getInstalled(1, t.extensionsResource);
        for (const s of r) i.push(s.identifier);
      }
      await this.withProfileScopedServices(t, async r => Promise.all(i.map(s => r.disableExtension(s))));
    }
    async getLocalExtensions(e) {
      return this.withProfileScopedServices(e, async t => {
        const n = new Map(),
          i = await this.extensionManagementService.getInstalled(void 0, e.extensionsResource),
          r = t.getDisabledExtensions();
        for (const s of i) {
          const {
              identifier: o,
              preRelease: a
            } = s,
            c = r.some(h => Ao(h, o));
          if (s.isBuiltin && !c || !s.isBuiltin && !s.identifier.uuid) continue;
          n.get(o.id.toLowerCase())?.disabled && n.delete(o.id.toLowerCase());
          const u = {
            identifier: o,
            displayName: s.manifest.displayName
          };
          c && (u.disabled = !0), !s.isBuiltin && s.pinned && (u.version = s.manifest.version), !u.version && a && (u.preRelease = !0), u.applicationScoped = s.isApplicationScoped, n.set(u.identifier.id.toLowerCase(), u);
        }
        return [...n.values()];
      });
    }
    async getProfileExtensions(e) {
      const {
        profileExtensions: t,
        invalidEntries: n
      } = this.parseProfileExtensions(e);
      if (n.length && !t.length) throw new YOe(this.getInvalidProfileExtensionsMessage(n));
      return t;
    }
    parseProfileExtensions(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch {
        throw new YOe(k(13265, null));
      }
      if (!Array.isArray(t)) throw new YOe(k(13266, null));
      const n = [],
        i = [];
      for (let r = 0; r < t.length; r++) try {
        n.push(this.parseProfileExtension(t[r], r));
      } catch (s) {
        if (s instanceof YOe) {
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
    parseProfileExtension(e, t) {
      if (typeof e == "string") {
        const o = e.trim();
        if (!o) throw new YOe(k(13267, null, t + 1));
        return {
          identifier: {
            id: o
          }
        };
      }
      if (!e || typeof e != "object") throw new YOe(k(13268, null, t + 1));
      const n = e,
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
      if (!r) throw new YOe(k(13269, null, t + 1));
      const s = {
        identifier: r
      };
      return typeof n.displayName == "string" && (s.displayName = n.displayName), typeof n.preRelease == "boolean" && (s.preRelease = n.preRelease), typeof n.applicationScoped == "boolean" && (s.applicationScoped = n.applicationScoped), typeof n.disabled == "boolean" && (s.disabled = n.disabled), typeof n.version == "string" && (s.version = n.version), s;
    }
    getInvalidProfileExtensionsMessage(e, t = []) {
      const n = e.length === 1 ? k(13270, null, e[0]) : k(13271, null, e.join(", "));
      return t.length ? `${n} ${o_m(t)}` : n;
    }
    async withProfileScopedServices(e, t) {
      return this.userDataProfileStorageService.withProfileScopedStorageService(e, async n => {
        const i = new We(),
          r = i.add(this.instantiationService.createChild(new wy([_n, n]))),
          s = i.add(r.createInstance(N0r));
        try {
          return await t(s);
        } finally {
          i.dispose();
        }
      });
    }
  };
XOe = re([C(0, aP), C(1, l0), C(2, U0r), C(3, wt), C(4, Gn)], XOe);