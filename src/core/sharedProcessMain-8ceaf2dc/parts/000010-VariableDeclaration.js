var zc = K("languagePackService"),
  Kc = class extends $ {
    constructor(e) {
      super(), this.extensionGalleryService = e;
    }
    async getAvailableLanguages() {
      const e = new Mt();
      setTimeout(() => e.cancel(), 1e3);
      let t;
      try {
        t = await this.extensionGalleryService.query({
          text: 'category:"language packs"',
          pageSize: 20
        }, e.token);
      } catch {
        return [];
      }
      const r = t.firstPage.filter(s => s.properties.localizedLanguages?.length && s.tags.some(n => n.startsWith("lp-"))).map(s => {
        const n = s.properties.localizedLanguages?.[0],
          o = rS(s);
        return {
          ...this.createQuickPickItem(o, n, s),
          extensionId: s.identifier.id,
          galleryExtension: s
        };
      });
      return r.push(this.createQuickPickItem("en", "English")), r;
    }
    createQuickPickItem(e, t, i) {
      const r = t ?? e;
      let s;
      if (r !== e && (s = `(${e})`), e.toLowerCase() === ci.toLowerCase() && (s ??= "", s += y(2075, null)), i?.installCount) {
        s ??= "";
        const n = i.installCount;
        let o;
        n > 1e6 ? o = `${Math.floor(n / 1e5) / 10}M` : n > 1e3 ? o = `${Math.floor(n / 1e3)}K` : o = String(n), s += ` $(cloud-download) ${o}`;
      }
      return {
        id: e,
        label: r,
        description: s
      };
    }
  };
Kc = C([E(0, qi)], Kc);
var jc = class extends $ {
  constructor(e) {
    super(), this.localizationsService = e, this.updateLocalizations();
  }
  updateLocalizations() {
    this.localizationsService.update();
  }
};
jc = C([E(0, zc)], jc), g();
var Xc = class extends $ {
  constructor(e, t) {
    super(), this.environmentService = e, this.logService = t, this._register(new Ri(() => {
      this.cleanUpOldLogs();
    }, 10 * 1e3)).schedule();
  }
  async cleanUpOldLogs() {
    this.logService.trace("[logs cleanup]: Starting to clean up old logs.");
    try {
      const e = Rs(this.environmentService.logsHome),
        t = Cf(this.environmentService.logsHome.with({
          scheme: ne.file
        })).fsPath,
        s = (await re.readdir(t)).filter(o => /^\d{8}T\d{6}$/.test(o)).sort().filter(o => o !== e),
        n = s.slice(0, Math.max(0, s.length - 9));
      n.length > 0 && (this.logService.trace(`[logs cleanup]: Removing log folders '${n.join(", ")}'`), await Promise.all(n.map(o => re.rm(q(t, o)))));
    } catch (e) {
      $e(e);
    }
  }
};
Xc = C([E(0, Yt), E(1, se)], Xc), g(), g(), g();
var pP = Date.now(),
  gP = 1800 * 1e3,
  sS = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  bp = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...sS, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  nS = "typescriptteam.native-preview",
  wo = ["typescriptteam.vscode-typescript", nS],
  Ip = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...wo, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  mP = [...Ip],
  oS = [...bp, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  aS = [...bp, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  cS = [...aS, ...Ip],
  vP = [...cS, ...oS],
  xp = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  _P = `${xp}.applicationUser`,
  yP = `${xp}.applicationUser.subscription`,
  lS = "workbench.panel.aichat.view",
  wP = lS + ".aichat.chatdata",
  Yc = "composer.composerData",
  uS = [.85, 1, 1.15, 1.3],
  hS = "default",
  SP = [hS, ...uS.map(e => `${e}`)],
  dS = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  fS = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  EP = new Set([...dS, ...fS]),
  Gs = 4e6,
  Pp = class extends $ {
    constructor(e, t, i) {
      super(), this.channel = e, this.profile = t, this.workspace = i;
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
    async cursorDiskKVReplaceIfEquals(e, t, i) {
      return this.channel.call("cursorDiskKVReplaceIfEquals", [this.profile, this.workspace, e, t, i]);
    }
    async cursorDiskKVSetBinary(e, t) {
      return this.channel.call("cursorDiskKVSetBinary", [this.profile, this.workspace, e, t]);
    }
    async cursorDiskKVSetBinaryBatch(e) {
      const t = e.map(([i, r]) => [i, F.wrap(r)]);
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
      const i = e.insert ? Array.from(e.insert.entries()) : [],
        r = e.delete ? Array.from(e.delete.values()) : [],
        s = d => {
          let f = 100;
          for (const [p, m] of d) f += p.length + m.length + 20;
          return f;
        },
        n = d => {
          let f = 100;
          for (const p of d) f += p.length + 10;
          return f;
        },
        o = i.length > 0 ? s(i) : 0,
        a = r.length > 0 ? n(r) : 0;
      if (o + a < Gs) return this.channel.call("updateItems", {
        profile: this.profile,
        workspace: this.workspace,
        insert: i.length > 0 ? i : void 0,
        delete: r.length > 0 ? r : void 0
      });
      const c = async d => {
        await this.channel.call("updateItems", {
          profile: this.profile,
          workspace: this.workspace,
          ...d
        }), t?.({
          insert: d.insert && new Map(d.insert),
          delete: d.delete && new Set(d.delete)
        });
      };
      let l = [],
        h = 0;
      for (const d of i) {
        const f = d[0].length + d[1].length + 20;
        if (f > Gs) {
          l.length > 0 && (await c({
            insert: l
          }), l = [], h = 0), console.warn(`[storage] Item exceeds IPC threshold: key="${d[0].substring(0, 100)}..." size=${f.toLocaleString()} bytes`), await c({
            insert: [d]
          });
          continue;
        }
        h + f > Gs && l.length > 0 && (await c({
          insert: l
        }), l = [], h = 0), l.push(d), h += f;
      }
      if (l.length > 0 && (await c({
        insert: l
      })), r.length > 0) if (n(r) < Gs) await c({
        delete: r
      });else {
        let f = [],
          p = 0;
        for (const m of r) {
          const v = m.length + 10;
          p + v > Gs && f.length > 0 && (await c({
            delete: f
          }), f = [], p = 0), f.push(m), p += v;
        }
        f.length > 0 && (await c({
          delete: f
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
  Rp = class extends Pp {
    constructor(e, t) {
      super(e, t, void 0), this._onDidChangeItemsExternal = this._register(new D()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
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
  pS = class extends Pp {
    constructor(e, t, i) {
      super(e, void 0, i), this._onDidChangeItemsExternal = this._register(new D()), this.onDidChangeItemsExternal = this._onDidChangeItemsExternal.event, this.registerListeners();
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
        t.has(Yc) && this._onDidChangeItemsExternal.fire({
          changed: new Map([[Yc, t.get(Yc)]]),
          deleted: void 0
        });
      }
    }
  },
  kp = class extends Rp {
    constructor(e) {
      super(e, void 0);
    }
    async close() {
      this.dispose();
    }
  },
  Tp = class extends Rp {
    constructor(e, t) {
      super(e, t);
    }
    async close() {
      this.dispose();
    }
  },
  gS = class extends pS {
    constructor(e, t) {
      super(e, void 0, t);
    }
    async close() {
      this.dispose();
    }
  },
  mS = class {
    constructor(e) {
      this.channel = e;
    }
    isUsed(e) {
      const t = {
        payload: e,
        profile: void 0,
        workspace: void 0
      };
      return this.channel.call("isUsed", t);
    }
  };
g(), g();
var vS = class {
    constructor() {
      this._value = "", this._pos = 0;
    }
    reset(e) {
      return this._value = e, this._pos = 0, this;
    }
    next() {
      return this._pos += 1, this;
    }
    hasNext() {
      return this._pos < this._value.length - 1;
    }
    cmp(e) {
      const t = e.charCodeAt(0),
        i = this._value.charCodeAt(this._pos);
      return t - i;
    }
    value() {
      return this._value[this._pos];
    }
  },
  _S = class {
    constructor(e = !0) {
      this._caseSensitive = e;
    }
    reset(e) {
      return this._value = e, this._from = 0, this._to = 0, this.next();
    }
    hasNext() {
      return this._to < this._value.length;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
        if (e) this._from++;else break;
      } else e = !1;
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? ac(e, this._value, 0, e.length, this._from, this._to) : ir(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  Ap = class {
    constructor(e = !0, t = !0) {
      this._splitOnBackslash = e, this._caseSensitive = t;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
        const i = this._value.charCodeAt(t);
        if (!(i === 47 || this._splitOnBackslash && i === 92)) break;
      }
      return this.next();
    }
    hasNext() {
      return this._to < this._valueLen;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._valueLen; this._to++) {
        const t = this._value.charCodeAt(this._to);
        if (t === 47 || this._splitOnBackslash && t === 92) {
          if (e) this._from++;else break;
        } else e = !1;
      }
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? ac(e, this._value, 0, e.length, this._from, this._to) : ir(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  yS = class {
    constructor(e, t) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new Ap(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return eo(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return eo(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return oc(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return oc(e, this._value.fragment);
      throw new Error();
    }
    value() {
      if (this._states[this._stateIdx] === 1) return this._value.scheme;
      if (this._states[this._stateIdx] === 2) return this._value.authority;
      if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
      if (this._states[this._stateIdx] === 4) return this._value.query;
      if (this._states[this._stateIdx] === 5) return this._value.fragment;
      throw new Error();
    }
  },
  Dp = class ad {
    static wrap(t) {
      return t === void 0 ? ad.Val : t;
    }
    static unwrap(t) {
      return t === ad.Val ? void 0 : t;
    }
  };
Dp.Val = Symbol("undefined_placeholder");
var dr = Dp,
  So = class {
    constructor() {
      this.height = 1;
    }
    isEmpty() {
      return !this.left && !this.mid && !this.right && this.value === void 0;
    }
    rotateLeft() {
      const e = this.right;
      return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
    }
    rotateRight() {
      const e = this.left;
      return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
    }
    updateHeight() {
      this.height = 1 + Math.max(this.heightLeft, this.heightRight);
    }
    balanceFactor() {
      return this.heightRight - this.heightLeft;
    }
    get heightLeft() {
      return this.left?.height ?? 0;
    }
    get heightRight() {
      return this.right?.height ?? 0;
    }
  },
  Wr = class Un {
    static forUris(t = () => !1, i = () => !1) {
      return new Un(new yS(t, i));
    }
    static forPaths(t = !1) {
      return new Un(new Ap(void 0, !t));
    }
    static forStrings() {
      return new Un(new vS());
    }
    static forConfigKeys() {
      return new Un(new _S());
    }
    constructor(t) {
      this._iter = t;
    }
    clear() {
      this._root = void 0;
    }
    fill(t, i) {
      if (i) {
        const r = i.slice(0);
        wd(r);
        for (const s of r) this.set(s, t);
      } else {
        const r = t.slice(0);
        wd(r);
        for (const s of r) this.set(s[0], s[1]);
      }
    }
    set(t, i) {
      const r = this._iter.reset(t);
      let s;
      this._root || (this._root = new So(), this._root.segment = r.value());
      const n = [];
      for (s = this._root;;) {
        const a = r.cmp(s.segment);
        if (a > 0) s.left || (s.left = new So(), s.left.segment = r.value()), n.push([-1, s]), s = s.left;else if (a < 0) s.right || (s.right = new So(), s.right.segment = r.value()), n.push([1, s]), s = s.right;else if (r.hasNext()) r.next(), s.mid || (s.mid = new So(), s.mid.segment = r.value()), n.push([0, s]), s = s.mid;else break;
      }
      const o = dr.unwrap(s.value);
      s.value = dr.wrap(i), s.key = t;
      for (let a = n.length - 1; a >= 0; a--) {
        const c = n[a][1];
        c.updateHeight();
        const l = c.balanceFactor();
        if (l < -1 || l > 1) {
          const h = n[a][0],
            d = n[a + 1][0];
          if (h === 1 && d === 1) n[a][1] = c.rotateLeft();else if (h === -1 && d === -1) n[a][1] = c.rotateRight();else if (h === 1 && d === -1) c.right = n[a + 1][1] = n[a + 1][1].rotateRight(), n[a][1] = c.rotateLeft();else if (h === -1 && d === 1) c.left = n[a + 1][1] = n[a + 1][1].rotateLeft(), n[a][1] = c.rotateRight();else throw new Error();
          if (a > 0) switch (n[a - 1][0]) {
            case -1:
              n[a - 1][1].left = n[a][1];
              break;
            case 1:
              n[a - 1][1].right = n[a][1];
              break;
            case 0:
              n[a - 1][1].mid = n[a][1];
              break;
          } else this._root = n[0][1];
        }
      }
      return o;
    }
    get(t) {
      return dr.unwrap(this._getNode(t)?.value);
    }
    _getNode(t) {
      const i = this._iter.reset(t);
      let r = this._root;
      for (; r;) {
        const s = i.cmp(r.segment);
        if (s > 0) r = r.left;else if (s < 0) r = r.right;else if (i.hasNext()) i.next(), r = r.mid;else break;
      }
      return r;
    }
    has(t) {
      const i = this._getNode(t);
      return !(i?.value === void 0 && i?.mid === void 0);
    }
    delete(t) {
      return this._delete(t, !1);
    }
    deleteSuperstr(t) {
      return this._delete(t, !0);
    }
    _delete(t, i) {
      const r = this._iter.reset(t),
        s = [];
      let n = this._root;
      for (; n;) {
        const o = r.cmp(n.segment);
        if (o > 0) s.push([-1, n]), n = n.left;else if (o < 0) s.push([1, n]), n = n.right;else if (r.hasNext()) r.next(), s.push([0, n]), n = n.mid;else break;
      }
      if (n) {
        if (i ? (n.left = void 0, n.mid = void 0, n.right = void 0, n.height = 1) : (n.key = void 0, n.value = void 0), !n.mid && !n.value) if (n.left && n.right) {
          const o = this._min(n.right);
          if (o.key) {
            const {
              key: a,
              value: c,
              segment: l
            } = o;
            this._delete(o.key, !1), n.key = a, n.value = c, n.segment = l;
          }
        } else {
          const o = n.left ?? n.right;
          if (s.length > 0) {
            const [a, c] = s[s.length - 1];
            switch (a) {
              case -1:
                c.left = o;
                break;
              case 0:
                c.mid = o;
                break;
              case 1:
                c.right = o;
                break;
            }
          } else this._root = o;
        }
        for (let o = s.length - 1; o >= 0; o--) {
          const a = s[o][1];
          a.updateHeight();
          const c = a.balanceFactor();
          if (c > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), s[o][1] = a.rotateLeft()) : c < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), s[o][1] = a.rotateRight()), o > 0) switch (s[o - 1][0]) {
            case -1:
              s[o - 1][1].left = s[o][1];
              break;
            case 1:
              s[o - 1][1].right = s[o][1];
              break;
            case 0:
              s[o - 1][1].mid = s[o][1];
              break;
          } else this._root = s[0][1];
        }
      }
    }
    _min(t) {
      for (; t.left;) t = t.left;
      return t;
    }
    findSubstr(t) {
      const i = this._iter.reset(t);
      let r = this._root,
        s;
      for (; r;) {
        const n = i.cmp(r.segment);
        if (n > 0) r = r.left;else if (n < 0) r = r.right;else if (i.hasNext()) i.next(), s = dr.unwrap(r.value) || s, r = r.mid;else break;
      }
      return r && dr.unwrap(r.value) || s;
    }
    findSuperstr(t) {
      return this._findSuperstrOrElement(t, !1);
    }
    _findSuperstrOrElement(t, i) {
      const r = this._iter.reset(t);
      let s = this._root;
      for (; s;) {
        const n = r.cmp(s.segment);
        if (n > 0) s = s.left;else if (n < 0) s = s.right;else if (r.hasNext()) r.next(), s = s.mid;else return s.mid ? this._entries(s.mid) : i ? dr.unwrap(s.value) : void 0;
      }
    }
    hasElementOrSubtree(t) {
      return this._findSuperstrOrElement(t, !0) !== void 0;
    }
    forEach(t) {
      for (const [i, r] of this) t(r, i);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(t) {
      const i = [];
      return this._dfsEntries(t, i), i[Symbol.iterator]();
    }
    _dfsEntries(t, i) {
      t && (t.left && this._dfsEntries(t.left, i), t.value !== void 0 && i.push([t.key, dr.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, i), t.right && this._dfsEntries(t.right, i));
    }
    _isBalanced() {
      const t = i => {
        if (!i) return !0;
        const r = i.balanceFactor();
        return r < -1 || r > 1 ? !1 : t(i.left) && t(i.right);
      };
      return t(this._root);
    }
  },
  bP = K("contextService");
function wS(e) {
  const t = e;
  return typeof t?.id == "string" && P.isUri(t.uri);
}
var SS = {
    id: "ext-dev"
  },
  ES = {
    id: "empty-window"
  };
function bS(e) {
  const t = e;
  return typeof t?.id == "string" && P.isUri(t.configPath);
}
var Cp = "code-workspace",
  IP = `.${Cp}`,
  xP = [{
    name: y(2692, null),
    extensions: [Cp]
  }];
g();
import "crypto";
var IS = 128 / 4;
g();
var Jc = K("nativeHostService");
g();
var Eo = K("mainProcessService"),
  xS = class {
    constructor(e, t) {
      this.server = e, this.router = t;
    }
    getChannel(e) {
      return this.server.getChannel(e, this.router);
    }
    registerChannel(e, t) {
      this.server.registerChannel(e, t);
    }
    sendRawMessage(e, t) {}
  },
  Qc = class extends $ {
    constructor(e, t, i, r) {
      super(), this.environmentService = e, this.logService = t, this.nativeHostService = i, this.mainProcessService = r, this._register(new Ri(() => {
        this.cleanUpStorage();
      }, 30 * 1e3)).schedule();
    }
    async cleanUpStorage() {
      this.logService.trace("[storage cleanup]: Starting to clean up workspace storage folders for unused empty workspaces.");
      try {
        const e = this.environmentService.workspaceStorageHome.with({
            scheme: ne.file
          }).fsPath,
          t = await re.readdir(e),
          i = new mS(this.mainProcessService.getChannel("storage"));
        await Promise.all(t.map(async r => {
          const s = q(e, r);
          r.length === IS || r === SS.id || r === ES.id || (await this.nativeHostService.getWindows({
            includeAuxiliaryWindows: !1
          })).some(a => a.workspace?.id === r) || (await i.isUsed(s)) || (this.logService.trace(`[storage cleanup]: Deleting workspace storage folder ${r} as it seems to be an unused empty workspace.`), await re.rm(s));
        }));
      } catch (e) {
        $e(e);
      }
    }
  };
Qc = C([E(0, vt), E(1, se), E(2, Jc), E(3, Eo)], Qc), g(), g();
var ut = K("configurationService");
function Zc(e) {
  return e && typeof e == "object" && (!e.overrideIdentifier || typeof e.overrideIdentifier == "string") && (!e.resource || e.resource instanceof P);
}
function PS(e) {
  return e && typeof e == "object" && (!e.overrideIdentifiers || Array.isArray(e.overrideIdentifiers)) && !e.overrideIdentifier && (!e.resource || e.resource instanceof P);
}
function el(e, t) {
  const i = Object.create(null);
  for (const r in e) Lp(i, r, e[r], t);
  return i;
}
function Lp(e, t, i, r) {
  const s = t.split("."),
    n = s.pop();
  let o = e;
  for (let a = 0; a < s.length; a++) {
    const c = s[a];
    let l = o[c];
    switch (typeof l) {
      case "undefined":
        l = o[c] = Object.create(null);
        break;
      case "object":
        if (l === null) {
          r(`Ignoring ${t} as ${s.slice(0, a + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        r(`Ignoring ${t} as ${s.slice(0, a + 1).join(".")} is ${JSON.stringify(l)}`);
        return;
    }
    o = l;
  }
  if (typeof o == "object" && o !== null) try {
    o[n] = i;
  } catch {
    r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(o)}`);
  } else r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(o)}`);
}
function RS(e, t) {
  const i = t.split(".");
  Op(e, i);
}
function Op(e, t) {
  if (!e) return;
  const i = t.shift();
  if (t.length === 0) {
    delete e[i];
    return;
  }
  if (Object.keys(e).indexOf(i) !== -1) {
    const r = e[i];
    typeof r == "object" && !Array.isArray(r) && (Op(r, t), Object.keys(r).length === 0 && delete e[i]);
  }
}
function bo(e, t, i) {
  function r(o, a) {
    let c = o;
    for (const l of a) {
      if (typeof c != "object" || c === null) return;
      c = c[l];
    }
    return c;
  }
  const s = t.split("."),
    n = r(e, s);
  return typeof n > "u" ? i : n;
}
function kS(e) {
  return e.replace(/[\[\]]/g, "");
}
g(), g(), g(), g();
function TS(e) {
  let t = !1;
  const i = new Map(),
    r = new Map();
  if (AS(e, h => {
    if (e === h) return !0;
    const d = JSON.stringify(h);
    if (d.length < 30) return !0;
    const f = i.get(d);
    if (!f) {
      const p = {
        schemas: [h]
      };
      return i.set(d, p), r.set(h, p), !0;
    }
    return f.schemas.push(h), r.set(h, f), t = !0, !1;
  }), i.clear(), !t) return JSON.stringify(e);
  let n = "$defs";
  for (; e.hasOwnProperty(n);) n += "_";
  const o = [];
  function a(h) {
    return JSON.stringify(h, (d, f) => {
      if (f !== h) {
        const p = r.get(f);
        if (p && p.schemas.length > 1) return p.id || (p.id = `_${o.length}`, o.push(p.schemas[0])), {
          $ref: `#/${n}/${p.id}`
        };
      }
      return f;
    });
  }
  const c = a(e),
    l = [];
  for (let h = 0; h < o.length; h++) l.push(`"_${h}":${a(o[h])}`);
  return l.length ? `${c.substring(0, c.length - 1)},"${n}":{${l.join(",")}}}` : c;
}
function Vr(e) {
  return typeof e == "object" && e !== null;
}
function AS(e, t) {
  if (!e || typeof e != "object") return;
  const i = (...c) => {
      for (const l of c) Vr(l) && o.push(l);
    },
    r = (...c) => {
      for (const l of c) if (Vr(l)) for (const h in l) {
        const d = l[h];
        Vr(d) && o.push(d);
      }
    },
    s = (...c) => {
      for (const l of c) if (Array.isArray(l)) for (const h of l) Vr(h) && o.push(h);
    },
    n = c => {
      if (Array.isArray(c)) for (const l of c) Vr(l) && o.push(l);else Vr(c) && o.push(c);
    },
    o = [e];
  let a = o.pop();
  for (; a;) t(a) && (i(a.additionalItems, a.additionalProperties, a.not, a.contains, a.propertyNames, a.if, a.then, a.else, a.unevaluatedItems, a.unevaluatedProperties), r(a.definitions, a.$defs, a.properties, a.patternProperties, a.dependencies, a.dependentSchemas), s(a.anyOf, a.allOf, a.oneOf, a.prefixItems), n(a.items)), a = o.pop();
}
g();
var DS = class {
    constructor() {
      this.data = new Map();
    }
    add(e, t) {
      qa(Ce(e)), qa(Ve(t)), qa(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        Ha(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  $t = new DS(),
  Np = {
    JSONContribution: "base.contributions.json"
  };
function Fp(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var CS = class extends $ {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new D()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new D()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, t, i) {
      const r = Fp(e);
      this.schemasById[r] = t, this._onDidChangeSchema.fire(e), i && i.add(pe(() => {
        delete this.schemasById[r], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, t) {
      const i = Fp(e);
      return this.schemaAssociations[i] || (this.schemaAssociations[i] = []), this.schemaAssociations[i].includes(t) || (this.schemaAssociations[i].push(t), this._onDidChangeSchemaAssociations.fire()), pe(() => {
        const r = this.schemaAssociations[i];
        if (r) {
          const s = r.indexOf(t);
          s !== -1 && (r.splice(s, 1), r.length === 0 && delete this.schemaAssociations[i], this._onDidChangeSchemaAssociations.fire());
        }
      });
    }
    notifySchemaChanged(e) {
      this._onDidChangeSchema.fire(e);
    }
    getSchemaContributions() {
      return {
        schemas: this.schemasById
      };
    }
    getSchemaContent(e) {
      const t = this.schemasById[e];
      return t ? TS(t) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  LS = new CS();
$t.add(Np.JSONContribution, LS);