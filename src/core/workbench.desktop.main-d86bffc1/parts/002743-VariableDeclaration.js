var Nvm = 50,
  Fma = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.environmentService = e, this.contextService = t, this.pathService = n, this.remoteAgentService = i, this._onDidChangeFormatters = this._register(new be({
        leakWarningThreshold: 400
      })), this.onDidChangeFormatters = this._onDidChangeFormatters.event, this.os = dp, this.userHome = n.defaultUriScheme === ft.file ? this.pathService.userHome({
        preferLocal: !0
      }) : void 0;
      const o = this.storedFormattersMemento = new b9("cachedResourceLabelFormatters2", r);
      this.storedFormatters = o.getMemento(0, 1), this.formatters = this.storedFormatters?.formatters?.slice() || [], this.resolveRemoteEnvironment();
    }
    async resolveRemoteEnvironment() {
      const e = await this.remoteAgentService.getEnvironment();
      this.os = e?.os ?? dp, this.userHome = await this.pathService.userHome();
    }
    findFormatting(e) {
      let t;
      for (const n of this.formatters) if (n.scheme === e.scheme) {
        if (!n.authority && (!t || n.priority)) {
          t = n;
          continue;
        }
        if (!n.authority) continue;
        EF(n.authority.toLowerCase(), e.authority.toLowerCase()) && (!t || !t.authority || n.authority.length > t.authority.length || n.authority.length === t.authority.length && n.priority) && (t = n);
      }
      return t ? t.formatting : void 0;
    }
    getUriLabel(e, t = {}) {
      let n = this.findFormatting(e);
      n && t.separator && (n = {
        ...n,
        separator: t.separator
      });
      let i = this.doGetUriLabel(e, n, t);
      return !n && t.separator && (i = i.replace(Lvm, t.separator)), t.appendWorkspaceSuffix && n?.workspaceSuffix && (i = this.appendWorkspaceSuffix(i, e)), i;
    }
    doGetUriLabel(e, t, n = {}) {
      if (!t) return l9u(e, {
        os: this.os,
        tildify: this.userHome ? {
          userHome: this.userHome
        } : void 0,
        relative: n.relative ? {
          noPrefix: n.noPrefix,
          getWorkspace: () => this.contextService.getWorkspace(),
          getWorkspaceFolder: i => this.contextService.getWorkspaceFolder(i)
        } : void 0
      });
      if (n.relative && this.contextService) {
        let i = this.contextService.getWorkspaceFolder(e);
        if (!i) {
          const s = this.contextService.getWorkspace().folders.at(0);
          s && e.scheme !== s.uri.scheme && e.path.startsWith(su.sep) && (i = this.contextService.getWorkspaceFolder(s.uri.with({
            path: e.path
          })));
        }
        if (i) {
          const r = this.formatUri(i.uri, t, n.noPrefix);
          let s = this.formatUri(e, t, n.noPrefix),
            o = 0;
          for (; s[o] && s[o] === r[o];) o++;
          if (!s[o] || s[o] === t.separator ? s = s.substring(1 + o) : o === r.length && i.uri.path === su.sep && (s = s.substring(o)), this.contextService.getWorkspace().folders.length > 1 && !n.noPrefix) {
            const c = i?.name ?? _D(i.uri);
            s = s ? `${c} \u2022 ${s}` : c;
          }
          return s;
        }
      }
      return this.formatUri(e, t, n.noPrefix);
    }
    getUriBasenameLabel(e) {
      const t = this.findFormatting(e),
        n = this.doGetUriLabel(e, t);
      let i;
      return t?.separator === rw.sep ? i = rw : t?.separator === su.sep ? i = su : i = this.os === Wl.Windows ? rw : su, i.basename(n);
    }
    getWorkspaceLabel(e, t) {
      if (pBt(e)) {
        const n = fS(e);
        return hp(n) || mk(n) ? this.getWorkspaceLabel(n, t) : "";
      }
      return Ae.isUri(e) ? this.doGetSingleFolderWorkspaceLabel(e, t) : hp(e) ? this.doGetSingleFolderWorkspaceLabel(e.uri, t) : mk(e) ? this.doGetWorkspaceLabel(e.configPath, t) : "";
    }
    doGetWorkspaceLabel(e, t) {
      if (VCe(e, this.environmentService)) return k(12888, null);
      if (EMe(e)) return k(12889, null);
      let n = _o(e);
      n.endsWith(vee) && (n = n.substr(0, n.length - vee.length - 1));
      let i;
      switch (t?.verbose) {
        case 0:
          i = n;
          break;
        case 2:
          i = k(12890, null, this.getUriLabel(Zr(fl(e), n)));
          break;
        case 1:
        default:
          i = k(12891, null, n);
          break;
      }
      return t?.verbose === 0 ? i : this.appendWorkspaceSuffix(i, e);
    }
    doGetSingleFolderWorkspaceLabel(e, t) {
      let n;
      switch (t?.verbose) {
        case 2:
          n = this.getUriLabel(e);
          break;
        case 0:
        case 1:
        default:
          n = _o(e) || su.sep;
          break;
      }
      return t?.verbose === 0 ? n : this.appendWorkspaceSuffix(n, e);
    }
    getSeparator(e, t) {
      return this.findFormatting(Ae.from({
        scheme: e,
        authority: t
      }))?.separator || su.sep;
    }
    getHostLabel(e, t) {
      return this.findFormatting(Ae.from({
        scheme: e,
        authority: t
      }))?.workspaceSuffix || t || "";
    }
    getHostTooltip(e, t) {
      return this.findFormatting(Ae.from({
        scheme: e,
        authority: t
      }))?.workspaceTooltip;
    }
    registerCachedFormatter(e) {
      const t = this.storedFormatters.formatters ??= [];
      let n = t.findIndex(i => i.scheme === e.scheme && i.authority === e.authority);
      if (n === -1 && t.length >= Nvm && (n = Nvm - 1), n === -1) t.unshift(e);else {
        for (let i = n; i > 0; i--) t[i] = t[i - 1];
        t[0] = e;
      }
      return this.storedFormattersMemento.saveMemento(), this.registerFormatter(e);
    }
    registerFormatter(e) {
      return this.formatters.push(e), this._onDidChangeFormatters.fire({
        scheme: e.scheme
      }), {
        dispose: () => {
          this.formatters = this.formatters.filter(t => t !== e), this._onDidChangeFormatters.fire({
            scheme: e.scheme
          });
        }
      };
    }
    formatUri(e, t, n) {
      let i = t.label.replace(L3S, (r, s, o, a) => {
        switch (s) {
          case "scheme":
            return e.scheme;
          case "authority":
            return e.authority;
          case "authoritySuffix":
            {
              const c = e.authority.indexOf("+");
              return c === -1 ? e.authority : e.authority.slice(c + 1);
            }
          case "path":
            return t.stripPathStartingSeparator ? e.path.slice(e.path[0] === t.separator ? 1 : 0) : e.path;
          default:
            {
              if (o === "query") {
                const {
                  query: c
                } = e;
                if (c && c[0] === "{" && c[c.length - 1] === "}") try {
                  return JSON.parse(c)[a] || "";
                } catch {}
              }
              return "";
            }
        }
      });
      return t.normalizeDriveLetter && N3S(i) && (i = i.charAt(1).toUpperCase() + i.substr(2)), t.tildify && !n && this.userHome && (i = Let(i, this.userHome.fsPath, this.os)), t.authorityPrefix && e.authority && (i = t.authorityPrefix + i), i.replace(Lvm, t.separator);
    }
    appendWorkspaceSuffix(e, t) {
      const n = this.findFormatting(t),
        i = n && typeof n.workspaceSuffix == "string" ? n.workspaceSuffix : void 0;
      return i ? `${e} [${i}]` : e;
    }
  };
Fma = re([C(0, nr), C(1, ei), C(2, ql), C(3, Jd), C(4, _n), C(5, Ed)], Fma), un(pc, Fma, 1), I(), Bg(), Sn(), Xa(), Wi(), Xn(), Vn(), ap(), tf(), I(), br(), Lr(), xo(), ii(), qn(), PW(), Ir(), Qt(), I();
var Bma = "Offline";
function Ovm(e) {
  return e instanceof Fvm ? !0 : e instanceof Error && e.name === Bma && e.message === Bma;
}
var Fvm = class extends Error {
  constructor() {
    super(Bma), this.name = this.message;
  }
};
Sn(), tf(), Bg(), Xw(), I(), _4();
async function Bvm(e, t, n, i, r, s) {
  const o = {
    "X-Market-Client-Id": `VSCode ${Uvm(e)}`,
    "User-Agent": `VSCode ${Uvm(e)} (Code)`
  };
  if (E1t(e, t) && S9n(n) === 3) {
    const a = await oFp(t, i, r);
    o["X-Market-User-Id"] = a, o["VSCode-SessionId"] = s.machineId || a;
  }
  return o;
}
function Uvm(e) {
  return e.vscodeVersion;
}
I(), xo(), Ui(), Zp(), ut(), V_();
var $vm = /^(\^|>=)?((\d+)|x)\.((\d+)|x)\.((\d+)|x)(\-.*)?$/,
  O3S = /^-(\d{4})(\d{2})(\d{2})$/;
function F3S(e) {
  return e = e.trim(), e === "*" || $vm.test(e);
}
function Uma(e) {
  if (!F3S(e)) return null;
  if (e = e.trim(), e === "*") return {
    hasCaret: !1,
    hasGreaterEquals: !1,
    majorBase: 0,
    majorMustEqual: !1,
    minorBase: 0,
    minorMustEqual: !1,
    patchBase: 0,
    patchMustEqual: !1,
    preRelease: null
  };
  const t = e.match($vm);
  return t ? {
    hasCaret: t[1] === "^",
    hasGreaterEquals: t[1] === ">=",
    majorBase: t[2] === "x" ? 0 : parseInt(t[2], 10),
    majorMustEqual: t[2] !== "x",
    minorBase: t[4] === "x" ? 0 : parseInt(t[4], 10),
    minorMustEqual: t[4] !== "x",
    patchBase: t[6] === "x" ? 0 : parseInt(t[6], 10),
    patchMustEqual: t[6] !== "x",
    preRelease: t[8] || null
  } : null;
}
function $ma(e) {
  if (!e) return null;
  const t = e.majorBase,
    n = e.majorMustEqual,
    i = e.minorBase;
  let r = e.minorMustEqual;
  const s = e.patchBase;
  let o = e.patchMustEqual;
  e.hasCaret && (t === 0 || (r = !1), o = !1);
  let a = 0;
  if (e.preRelease) {
    const c = O3S.exec(e.preRelease);
    if (c) {
      const [, l, u, h] = c;
      a = Date.UTC(Number(l), Number(u) - 1, Number(h));
    }
  }
  return {
    majorBase: t,
    majorMustEqual: n,
    minorBase: i,
    minorMustEqual: r,
    patchBase: s,
    patchMustEqual: o,
    isMinimum: e.hasGreaterEquals,
    notBefore: a
  };
}
function B3S(e, t, n) {
  let i;
  typeof e == "string" ? i = $ma(Uma(e)) : i = e;
  let r;
  t instanceof Date ? r = t.getTime() : typeof t == "string" && (r = new Date(t).getTime());
  let s;
  if (typeof n == "string" ? s = $ma(Uma(n)) : s = n, !i || !s) return !1;
  const o = i.majorBase,
    a = i.minorBase,
    c = i.patchBase;
  let l = s.majorBase,
    u = s.minorBase,
    h = s.patchBase;
  const p = s.notBefore;
  let g = s.majorMustEqual,
    f = s.minorMustEqual,
    v = s.patchMustEqual;
  return s.isMinimum ? o > l ? !0 : o < l ? !1 : a > u ? !0 : a < u || r && r < p ? !1 : c >= h : (o === 1 && l === 0 && (!g || !f || !v) && (l = 1, u = 0, h = 0, g = !0, f = !1, v = !1), o < l ? !1 : o > l ? !g : a < u ? !1 : a > u ? !f : c < h ? !1 : c > h ? !v : !(r && r < p));
}
function U3S(e, t, n, i, r, s) {
  const o = [];
  if (typeof i.publisher < "u" && typeof i.publisher != "string") return o.push([Ws.Error, k(1996, null)]), o;
  if (typeof i.name != "string") return o.push([Ws.Error, k(1997, null, "name")]), o;
  if (typeof i.version != "string") return o.push([Ws.Error, k(1998, null, "version")]), o;
  if (!i.engines) return o.push([Ws.Error, k(1999, null, "engines")]), o;
  if (typeof i.engines.vscode != "string") return o.push([Ws.Error, k(2e3, null, "engines.vscode")]), o;
  if (typeof i.extensionDependencies < "u" && !Wvm(i.extensionDependencies)) return o.push([Ws.Error, k(2001, null, "extensionDependencies")]), o;
  if (typeof i.activationEvents < "u") {
    if (!Wvm(i.activationEvents)) return o.push([Ws.Error, k(2002, null, "activationEvents")]), o;
    if (typeof i.main > "u" && typeof i.browser > "u") return o.push([Ws.Error, k(2003, null, "activationEvents", "main", "browser")]), o;
  }
  if (typeof i.extensionKind < "u" && typeof i.main > "u" && o.push([Ws.Warning, k(2004, null, "extensionKind")]), typeof i.main < "u") {
    if (typeof i.main != "string") return o.push([Ws.Error, k(2005, null, "main")]), o;
    {
      const l = Zr(n, i.main);
      P3(l, n) || o.push([Ws.Warning, k(2006, null, l.path, n.path)]);
    }
  }
  if (typeof i.browser < "u") {
    if (typeof i.browser != "string") return o.push([Ws.Error, k(2007, null, "browser")]), o;
    {
      const l = Zr(n, i.browser);
      P3(l, n) || o.push([Ws.Warning, k(2008, null, l.path, n.path)]);
    }
  }
  if (!mWn(i.version)) return o.push([Ws.Error, k(2009, null)]), o;
  const a = [];
  if (!$3S(e, t, i, r, a)) for (const l of a) o.push([Ws.Error, l]);
  if (s && i.enabledApiProposals?.length) {
    const l = [];
    if (!Zqn([...i.enabledApiProposals], l)) for (const u of l) o.push([Ws.Error, u]);
  }
  return o;
}
function $3S(e, t, n, i, r) {
  return i || typeof n.main > "u" && typeof n.browser > "u" || __n.includes(`${n.publisher}.${n.name}`.toLowerCase()) ? !0 : Hvm(e, t, n.engines.vscode, r);
}
function vGe(e, t, n) {
  return e === "*" || Hvm(t, n, e);
}
function Zqn(e, t) {
  if (e.length === 0) return !0;
  const n = Array.isArray(t) ? t : void 0,
    i = (n ? void 0 : t) ?? YIt,
    r = [],
    s = d7v(e);
  for (const {
    proposalName: o,
    version: a
  } of s) {
    if (!a) continue;
    i[o]?.version !== a && r.push(o);
  }
  return r.length ? (n && (r.length === 1 ? n.push(k(2010, null, r[0])) : n.push(k(2011, null, r.slice(0, r.length - 1).map(o => `'${o}'`).join(", "), r[r.length - 1]))), !1) : !0;
}
function Hvm(e, t, n, i = []) {
  const r = $ma(Uma(n));
  if (!r) return i.push(k(2012, null, n)), !1;
  if (r.majorBase === 0) {
    if (!r.majorMustEqual || !r.minorMustEqual) return i.push(k(2013, null, n)), !1;
  } else if (!r.majorMustEqual) return i.push(k(2014, null, n)), !1;
  return B3S(e, t, r) ? !0 : (i.push(k(2015, null, e, n)), !1);
}
function Wvm(e) {
  if (!Array.isArray(e)) return !1;
  for (let t = 0, n = e.length; t < n; t++) if (typeof e[t] != "string") return !1;
  return !0;
}
Wi(), Xn(), Xa(), Vn(), ap(), Ls();
var Hma = Fl ? "web" : nph(DW, myi),
  H3S = "https://marketplace.cursorapi.com/",
  W3S = "https://localhost:8000/",
  Gvm = "2025.6.1",
  Wma = "ms-python.python",
  G3S = ["https://open-vsx.org", "https://marketplace.cursorapi.com"];
function Gma(e) {
  return G3S.some(t => e.startsWith(t));
}
var j3S = ["39a52826-2472-403d-8410-37905302f26a", "94d8b289-9db0-4c3c-b4f3-a3294c789678", "d7f9f831-2239-4783-9d06-18d27f285818", "033f8d91-0c9e-44cd-a3d2-b35fc4fd12da", "73a45d83-83c7-4b22-bebf-c9130b0ab3f3", "5dfd8b1d-4334-491c-87dc-399d73599a8a", "1b129845-b202-4b23-8fe1-724f80b0bdc6"],
  V3S = "1b129845-b202-4b23-8fe1-724f80b0",
  Qqn = "X-Market-Search-Activity-Id",
  Xz = {
    Icon: "Microsoft.VisualStudio.Services.Icons.Default",
    Details: "Microsoft.VisualStudio.Services.Content.Details",
    Changelog: "Microsoft.VisualStudio.Services.Content.Changelog",
    Manifest: "Microsoft.VisualStudio.Code.Manifest",
    VSIX: "Microsoft.VisualStudio.Services.VSIXPackage",
    License: "Microsoft.VisualStudio.Services.Content.License",
    Repository: "Microsoft.VisualStudio.Services.Links.Source",
    Signature: "Microsoft.VisualStudio.Services.VsixSignature"
  },
  qOe = {
    Dependency: "Microsoft.VisualStudio.Code.ExtensionDependencies",
    ExtensionPack: "Microsoft.VisualStudio.Code.ExtensionPack",
    Engine: "Microsoft.VisualStudio.Code.Engine",
    PreRelease: "Microsoft.VisualStudio.Code.PreRelease",
    EnabledApiProposals: "Microsoft.VisualStudio.Code.EnabledApiProposals",
    LocalizedLanguages: "Microsoft.VisualStudio.Code.LocalizedLanguages",
    WebExtension: "Microsoft.VisualStudio.Code.WebExtension",
    SponsorLink: "Microsoft.VisualStudio.Code.SponsorLink",
    SupportLink: "Microsoft.VisualStudio.Services.Links.Support",
    ExecutesCode: "Microsoft.VisualStudio.Code.ExecutesCode",
    Private: "PrivateMarketplace"
  },
  q3S = 10,
  z3S = 50,
  jvm = 5,
  K3S = {
    pageNumber: 1,
    pageSize: q3S,
    sortBy: "NoneOrRelevance",
    sortOrder: 0,
    flags: [],
    criteria: [],
    assetTypes: []
  };
function Y3S(e, t, n = Date.now()) {
  if (!isFinite(t) || t <= 0 || e === void 0 || !isFinite(e) || isNaN(e)) return !0;
  const i = n - e;
  if (i < 0) return !0;
  const r = Math.floor(t) * 60 * 60 * 1e3;
  return i >= r;
}
var Jqn = class Klt {
  constructor(t = K3S) {
    this.state = t;
  }
  get pageNumber() {
    return this.state.pageNumber;
  }
  get pageSize() {
    return this.state.pageSize;
  }
  get sortBy() {
    return this.state.sortBy;
  }
  get sortOrder() {
    return this.state.sortOrder;
  }
  get flags() {
    return this.state.flags;
  }
  get criteria() {
    return this.state.criteria;
  }
  get assetTypes() {
    return this.state.assetTypes;
  }
  get source() {
    return this.state.source;
  }
  get searchText() {
    const t = this.state.criteria.filter(n => n.filterType === "SearchText")[0];
    return t && t.value ? t.value : "";
  }
  withPage(t, n = this.state.pageSize) {
    return new Klt({
      ...this.state,
      pageNumber: t,
      pageSize: n
    });
  }
  withFilter(t, ...n) {
    const i = [...this.state.criteria, ...(n.length ? n.map(r => ({
      filterType: t,
      value: r
    })) : [{
      filterType: t
    }])];
    return new Klt({
      ...this.state,
      criteria: i
    });
  }
  withSortBy(t) {
    return new Klt({
      ...this.state,
      sortBy: t
    });
  }
  withSortOrder(t) {
    return new Klt({
      ...this.state,
      sortOrder: t
    });
  }
  withFlags(...t) {
    return new Klt({
      ...this.state,
      flags: eg(t)
    });
  }
  withAssetTypes(...t) {
    return new Klt({
      ...this.state,
      assetTypes: t
    });
  }
  withSource(t) {
    return new Klt({
      ...this.state,
      source: t
    });
  }
};
function jma(e, t) {
  const n = (e || []).filter(i => i.statisticName === t)[0];
  return n ? n.value : 0;
}
function X3S(e) {
  const t = "Microsoft.VisualStudio.Code.Translation.";
  return e.files.filter(i => i.assetType.indexOf(t) === 0).reduce((i, r) => {
    const s = _Ge(e, r.assetType);
    return s && i.push([r.assetType.substring(t.length), s]), i;
  }, []);
}
function Z3S(e) {
  if (e.properties) {
    const t = e.properties.filter(r => r.key === Xz.Repository),
      n = new RegExp("((git|ssh|http(s)?)|(git@[\\w.]+))(:(//)?)([\\w.@:/\\-~]+)(.git)(/)?"),
      i = t.filter(r => n.test(r.value))[0];
    return i ? {
      uri: i.value,
      fallbackUri: i.value
    } : null;
  }
  return _Ge(e, Xz.Repository);
}
function Q3S(e) {
  return {
    uri: `${e.fallbackAssetUri}/${Xz.VSIX}?redirect=true${e.targetPlatform ? `&targetPlatform=${e.targetPlatform}` : ""}`,
    fallbackUri: `${e.fallbackAssetUri}/${Xz.VSIX}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`
  };
}
function _Ge(e, t) {
  return e.files.filter(i => i.assetType === t)[0] ? {
    uri: `${e.assetUri}/${t}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`,
    fallbackUri: `${e.fallbackAssetUri}/${t}${e.targetPlatform ? `?targetPlatform=${e.targetPlatform}` : ""}`
  } : null;
}
function Vvm(e, t) {
  const n = e.properties ? e.properties.filter(r => r.key === t) : [],
    i = n.length > 0 && n[0].value;
  return i ? i.split(",").map(r => k9n(r)) : [];
}
function J3S(e) {
  return Vvm(e, qOe.Dependency);
}
function Vma(e) {
  const t = e.properties ? e.properties.filter(n => n.key === qOe.Engine) : [];
  return t.length > 0 && t[0].value || "";
}
function ezn(e) {
  const t = e.properties ? e.properties.filter(n => n.key === qOe.PreRelease) : [];
  return t.length > 0 && t[0].value === "true";
}
function eBS(e) {
  const t = e.properties ? e.properties.filter(n => n.key === qOe.Private) : [];
  return t.length > 0 && t[0].value === "true";
}
function tBS(e) {
  const t = e.properties ? e.properties.filter(n => n.key === qOe.ExecutesCode) : [];
  return t.length > 0 ? t[0].value === "true" : void 0;
}
function qma(e) {
  const t = e.properties ? e.properties.filter(i => i.key === qOe.EnabledApiProposals) : [],
    n = t.length > 0 && t[0].value || "";
  return n ? n.split(",") : [];
}
function nBS(e) {
  const t = e.properties ? e.properties.filter(i => i.key === qOe.LocalizedLanguages) : [],
    n = t.length > 0 && t[0].value || "";
  return n ? n.split(",") : [];
}
function iBS(e) {
  return e.properties?.find(t => t.key === qOe.SponsorLink)?.value;
}
function rBS(e) {
  return e.properties?.find(t => t.key === qOe.SupportLink)?.value;
}
function sBS(e) {
  return e.indexOf("preview") !== -1;
}
function P0r(e) {
  return e.targetPlatform ? Po_(e.targetPlatform) : "undefined";
}
function tzn(e) {
  const t = eg(e.versions.map(P0r)),
    n = !!e.tags?.includes(CSo),
    i = t.indexOf("web");
  return n ? i === -1 && t.push("web") : i !== -1 && t.splice(i, 1), t;
}
function qvm(e, t) {
  let n = 0;
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    if (r.version !== e[i - 1]?.version) n = i;else if (P0r(r) === t) {
      for (let s = i; s > n; s--) e[s] = e[s - 1];
      e[n] = r;
    }
  }
  return e;
}
function zvm(e, t, n) {
  e.telemetryData = {
    index: t,
    querySource: n,
    queryActivityId: e.queryContext?.[Qqn]
  };
}
function L0r(e, t, n, i, r) {
  const s = e.versions[0],
    o = {
      manifest: _Ge(t, Xz.Manifest),
      readme: _Ge(t, Xz.Details),
      changelog: _Ge(t, Xz.Changelog),
      license: _Ge(t, Xz.License),
      repository: Z3S(t),
      download: Q3S(t),
      icon: _Ge(t, Xz.Icon),
      signature: _Ge(t, Xz.Signature),
      coreTranslations: X3S(t)
    },
    a = bIe(i, "ExtensionDetailsViewUriTemplate"),
    c = bIe(i, "PublisherViewUriTemplate"),
    l = bIe(i, "ExtensionRatingViewUriTemplate");
  return {
    type: "gallery",
    identifier: {
      id: b4(e.publisher.publisherName, e.extensionName),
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
    publisherSponsorLink: iBS(s),
    description: e.shortDescription ?? "",
    installCount: jma(e.statistics, "install"),
    rating: jma(e.statistics, "averagerating"),
    ratingCount: jma(e.statistics, "ratingcount"),
    categories: e.categories || [],
    tags: e.tags || [],
    releaseDate: Date.parse(e.releaseDate),
    lastUpdated: Date.parse(e.lastUpdated),
    allTargetPlatforms: n,
    assets: o,
    properties: {
      dependencies: J3S(t),
      extensionPack: Vvm(t, qOe.ExtensionPack),
      engine: Vma(t),
      enabledApiProposals: qma(t),
      localizedLanguages: nBS(t),
      targetPlatform: P0r(t),
      isPreReleaseVersion: ezn(t),
      executesCode: tBS(t)
    },
    hasPreReleaseVersion: ezn(s),
    hasReleaseVersion: !0,
    private: eBS(s),
    preview: sBS(e.flags),
    isSigned: !!o.signature,
    queryContext: r,
    supportLink: rBS(s),
    detailsLink: a ? Qmt(a, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0,
    publisherLink: c ? Qmt(c, {
      publisher: e.publisher.publisherName
    }) : void 0,
    ratingLink: l ? Qmt(l, {
      publisher: e.publisher.publisherName,
      name: e.extensionName
    }) : void 0
  };
}