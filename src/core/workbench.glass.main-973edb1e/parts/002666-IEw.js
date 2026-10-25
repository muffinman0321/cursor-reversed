function IEw(t, e, n, i, r, s) {
  const o = [];
  if (typeof i.publisher < "u" && typeof i.publisher != "string") return o.push([Wa.Error, D(1996, null)]), o;
  if (typeof i.name != "string") return o.push([Wa.Error, D(1997, null, "name")]), o;
  if (typeof i.version != "string") return o.push([Wa.Error, D(1998, null, "version")]), o;
  if (!i.engines) return o.push([Wa.Error, D(1999, null, "engines")]), o;
  if (typeof i.engines.vscode != "string") return o.push([Wa.Error, D(2e3, null, "engines.vscode")]), o;
  if (typeof i.extensionDependencies < "u" && !akv(i.extensionDependencies)) return o.push([Wa.Error, D(2001, null, "extensionDependencies")]), o;
  if (typeof i.activationEvents < "u") {
    if (!akv(i.activationEvents)) return o.push([Wa.Error, D(2002, null, "activationEvents")]), o;
    if (typeof i.main > "u" && typeof i.browser > "u") return o.push([Wa.Error, D(2003, null, "activationEvents", "main", "browser")]), o;
  }
  if (typeof i.extensionKind < "u" && typeof i.main > "u" && o.push([Wa.Warning, D(2004, null, "extensionKind")]), typeof i.main < "u") {
    if (typeof i.main != "string") return o.push([Wa.Error, D(2005, null, "main")]), o;
    {
      const c = js(n, i.main);
      t2(c, n) || o.push([Wa.Warning, D(2006, null, c.path, n.path)]);
    }
  }
  if (typeof i.browser < "u") {
    if (typeof i.browser != "string") return o.push([Wa.Error, D(2007, null, "browser")]), o;
    {
      const c = js(n, i.browser);
      t2(c, n) || o.push([Wa.Warning, D(2008, null, c.path, n.path)]);
    }
  }
  if (!eQt(i.version)) return o.push([Wa.Error, D(2009, null)]), o;
  const a = [];
  if (!xEw(t, e, i, r, a)) for (const c of a) o.push([Wa.Error, c]);
  if (s && i.enabledApiProposals?.length) {
    const c = [];
    if (!WFi([...i.enabledApiProposals], c)) for (const u of c) o.push([Wa.Error, u]);
  }
  return o;
}
function xEw(t, e, n, i, r) {
  return i || typeof n.main > "u" && typeof n.browser > "u" || Cfn.includes(`${n.publisher}.${n.name}`.toLowerCase()) ? !0 : okv(t, e, n.engines.vscode, r);
}
function Zut(t, e, n) {
  return t === "*" || okv(e, n, t);
}
function WFi(t, e) {
  if (t.length === 0) return !0;
  const n = Array.isArray(e) ? e : void 0,
    i = (n ? void 0 : e) ?? Wxt,
    r = [],
    s = zgk(t);
  for (const {
    proposalName: o,
    version: a
  } of s) {
    if (!a) continue;
    i[o]?.version !== a && r.push(o);
  }
  return r.length ? (n && (r.length === 1 ? n.push(D(2010, null, r[0])) : n.push(D(2011, null, r.slice(0, r.length - 1).map(o => `'${o}'`).join(", "), r[r.length - 1]))), !1) : !0;
}
function okv(t, e, n, i = []) {
  const r = zQl(qQl(n));
  if (!r) return i.push(D(2012, null, n)), !1;
  if (r.majorBase === 0) {
    if (!r.majorMustEqual || !r.minorMustEqual) return i.push(D(2013, null, n)), !1;
  } else if (!r.majorMustEqual) return i.push(D(2014, null, n)), !1;
  return EEw(t, e, r) ? !0 : (i.push(D(2015, null, t, n)), !1);
}
function akv(t) {
  if (!Array.isArray(t)) return !1;
  for (let e = 0, n = t.length; e < n; e++) if (typeof t[e] != "string") return !1;
  return !0;
}
var VQl,
  lkv,
  FOn = L({
    "extensionValidator.js"() {
      "use strict";

      E(), ba(), Rr(), rb(), Lt(), F9e(), M0(), JRl(), VQl = /^(\^|>=)?((\d+)|x)\.((\d+)|x)\.((\d+)|x)(\-.*)?$/, lkv = /^-(\d{4})(\d{2})(\d{2})$/;
    }
  }),
  BOn,
  h2s = L({
    "textMateTokenizationFeature.js"() {
      "use strict";

      E(), kt(), BOn = Qn("textMateTokenizationFeature");
    }
  }),
  UOn,
  p2s = L({
    "outageAlert.js"() {
      "use strict";

      E(), kt(), UOn = gl("desktopOutageAlertService");
    }
  }),
  jOn,
  m2s,
  GFi = L({
    "aiGenerationRegistryService.js"() {
      "use strict";

      E(), ta(), hu(), Ve(), Xk(), kt(), Un(), Xi(), er(), jOn = gl("aiGenerationRegistryService"), m2s = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._logService = e, this.inprogressAIGenerations = this._register(new Pb([])), this.streamingAbortControllers = new Map(), this.generationCache = new Mv(50), this.GENERATIONS_STORAGE_KEY = "aiService.generations", this.loadGenerationsFromStorage();
          let n = [...this.inprogressAIGenerations.value];
          this._register(this.inprogressAIGenerations.event(i => {
            const r = i.map(s => s.generationUUID);
            for (const [s, o] of this.streamingAbortControllers) if (!r.includes(s)) {
              const a = n.find(c => c.generationUUID === s);
              a?.metadata?.type === "composer" && a?.metadata?.isNAL || o.abort(), this.streamingAbortControllers.delete(s);
            }
            n = [...i];
          })), this._register(this._storageService.onWillSaveState(() => {
            this.saveGenerationsToStorage();
          }));
        }
        getPastGenerations() {
          return Array.from(this.generationCache.values()).sort((t, e) => e.unixMs - t.unixMs);
        }
        clearGenerationCache() {
          this.generationCache.clear(), this._storageService.store(this.GENERATIONS_STORAGE_KEY, JSON.stringify([]), 1, 1);
        }
        registerNewGeneration(t) {
          this.streamingAbortControllers.size > 100 && (console.warn("There are more than 100 streaming abort controllers. This should not happen unless the user is starting a massive amount of generations in parallel. Clearing all of them."), this.streamingAbortControllers.clear());
          const e = t.generationUUID ?? xi(),
            n = new AbortController();
          this.streamingAbortControllers.set(e, n), this.inprogressAIGenerations.change([...this.inprogressAIGenerations.value, {
            generationUUID: e,
            metadata: t.metadata ?? {
              type: void 0
            },
            queuePositionResponse: void 0,
            rerunQuery: t.rerunQuery
          }]);
          const i = t.metadata !== void 0 && "textDescription" in t.metadata ? t.metadata.textDescription : void 0,
            r = 100 * 1024,
            s = i !== void 0 && i.length > r ? i.slice(0, r) : i;
          return this.generationCache.set(e, {
            unixMs: Date.now(),
            generationUUID: e,
            type: t.metadata?.type,
            textDescription: s
          }), this.saveGenerationsToStorage(), [e, n];
        }
        removeInprogressAIGeneration(t) {
          const e = this.inprogressAIGenerations.value.filter(n => n.generationUUID !== t);
          e.length !== this.inprogressAIGenerations.value.length && this.inprogressAIGenerations.change(e);
        }
        getGenerationMetadata(t) {
          return this.inprogressAIGenerations.value.find(n => n.generationUUID === t)?.metadata;
        }
        loadGenerationsFromStorage() {
          const t = this._storageService.get(this.GENERATIONS_STORAGE_KEY, 1, "[]");
          try {
            const e = JSON.parse(t);
            if (!Array.isArray(e)) throw new Error("Stored generation cache is not an array");
            e.forEach(n => this.generationCache.set(n.generationUUID, n));
          } catch (e) {
            this._logService.warn("[AIGenerationRegistryService] Failed to load generation cache; resetting it.", e), this.clearGenerationCache();
          }
        }
        saveGenerationsToStorage() {
          const t = Array.from(this.generationCache.values());
          this._storageService.store(this.GENERATIONS_STORAGE_KEY, JSON.stringify(t), 1, 1);
        }
      }, m2s = Ae([F(0, yi), F(1, Ni)], m2s), Cn(jOn, m2s, 1, 1);
    }
  });
function KQl(t) {
  return t.replace(/\\/g, "/");
}
function FBe(t) {
  const e = KQl(t).replace(/^\/([a-zA-Z]:\/)/, "$1").replace(/^([a-zA-Z]:)/, n => n.toLowerCase());
  return e.length > 1 && e.endsWith("/") ? e.slice(0, -1) : e;
}
function ckv(t, e) {
  const n = FBe(t),
    i = FBe(e);
  return n === i || n.startsWith(`${i}/`);
}
function ukv(t, e) {
  if (!ckv(t, e)) return;
  const n = FBe(t),
    i = FBe(e);
  return n === i ? "" : n.slice(i.length + 1);
}
function YQl(t, e) {
  return ukv(t, e.uri.fsPath) ?? ukv(t, e.uri.path);
}
function dkv(t, e) {
  return e.some(n => ckv(t, n));
}
function hkv(t, e) {
  return t.endsWith("SKILL.md") && (Qat(t) || dkv(t, e));
}
function AEw(t, e) {
  return e || Yu(KQl(t));
}
function pkv(t) {
  return t.replace(/\.md$/i, "");
}
function Hye(t, e) {
  return e in t;
}
function f2s(t, e) {
  if (Hye(t, e)) return typeof t[e] == "string" ? t[e] : void 0;
}
function qFi(t, e) {
  if (Hye(t, e)) return typeof t[e] == "string" ? t[e] : void 0;
}
function REw(t, e) {
  if (Hye(t, e)) return typeof t[e] == "boolean" ? t[e] : void 0;
}
function PEw(t) {
  return t === "skill" || t === "mcp" || t === "subagent" || t === "command";
}
function MEw(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = f2s(t, "kind"),
    n = Hye(t, "authorship") ? t.authorship : void 0;
  return typeof f2s(t, "id") == "string" && (PEw(e) || e === "rule") && typeof f2s(t, "name") == "string" && typeof f2s(t, "filePath") == "string" && (Array.isArray(Hye(t, "aliases") ? t.aliases : void 0) || !Hye(t, "aliases")) && (qFi(t, "description") !== void 0 || !Hye(t, "description")) && (qFi(t, "scope") !== void 0 || !Hye(t, "scope")) && (qFi(t, "sourceLabel") !== void 0 || !Hye(t, "sourceLabel")) && (qFi(t, "pluginId") !== void 0 || !Hye(t, "pluginId")) && (qFi(t, "marketplaceId") !== void 0 || !Hye(t, "marketplaceId")) && typeof REw(t, "isWorkspaceViewable") == "boolean" && (n == null || typeof n == "string");
}
function DEw(t) {
  if (t === void 0) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (typeof e != "object" || e === null || !Hye(e, "lastWrittenAt") || typeof e.lastWrittenAt != "number" || !Hye(e, "descriptors") || !Array.isArray(e.descriptors) || !e.descriptors.every(MEw)) return;
  const n = Hye(e, "authorshipVersion") && typeof e.authorshipVersion == "number" ? e.authorshipVersion : void 0;
  return {
    lastWrittenAt: e.lastWrittenAt,
    ...(n !== void 0 && {
      authorshipVersion: n
    }),
    descriptors: e.descriptors
  };
}
function g2s(t) {
  if (t.authorship === void 0) return t;
  const {
    authorship: e,
    ...n
  } = t;
  return n;
}
function v2s() {
  return {
    skill: [],
    rule: [],
    mcp: [],
    subagent: [],
    command: []
  };
}
function mkv() {
  return {
    skill: !1,
    rule: !1,
    mcp: !1,
    subagent: !1,
    command: !1
  };
}
function NEw() {
  return {
    skill: void 0,
    rule: void 0,
    mcp: void 0,
    subagent: void 0,
    command: void 0
  };
}
function LEw() {
  return {
    skill: 0,
    rule: 0,
    mcp: 0,
    subagent: 0,
    command: 0
  };
}
function OEw() {
  return {
    skill: new Set(),
    rule: new Set(),
    mcp: new Set(),
    subagent: new Set(),
    command: new Set()
  };
}