function J0_(e, t = 1e3) {
  let n,
    i,
    r = !1;
  const s = () => {
    if (!r) return;
    r = !1;
    const o = i;
    i = void 0, e(o());
  };
  return {
    schedule(o) {
      i = o, r = !0, n === void 0 && (n = setTimeout(() => {
        n = void 0;
        try {
          s();
        } catch {}
      }, t));
    },
    flush() {
      n !== void 0 && (clearTimeout(n), n = void 0), s();
    },
    dispose() {
      n !== void 0 && (clearTimeout(n), n = void 0), r = !1, i = void 0;
    }
  };
}
var WAh,
  Ob,
  v4,
  zd,
  yzt,
  Zxo,
  L1 = W({
    "reactive.js"() {
      "use strict";

      I(), we(), bu(), WAh = "__MUTABLE_REACTIVE_TRACE_STRUCTURALLY_EQUAL_SETS__", Ob = {
        pending() {},
        resolved(e) {
          return {
            type: "resolved",
            value: e
          };
        },
        isResolved(e) {
          return e !== void 0;
        }
      }, v4 = class {
        constructor(e) {
          this.value = e;
        }
        onChange(e) {
          return Ee.None;
        }
      }, zd = class {
        constructor(e) {
          this._listeners = new Set(), this._value = e;
        }
        get value() {
          return this._value;
        }
        get hasListeners() {
          return this._listeners.size > 0;
        }
        set(e) {
          const t = this._value;
          if (!Object.is(t, e)) {
            if (Q0_() && t !== null && e !== null && typeof t == "object" && typeof e == "object") try {
              Wd(t, e) && console.trace("[MutableReactive] set called with a new reference that is structurally equal to the previous value.", {
                previousValue: t,
                value: e
              });
            } catch {}
            this._value = e;
            for (const n of this._listeners) n(e);
          }
        }
        onChange(e) {
          return this._listeners.add(e), {
            dispose: () => this._listeners.delete(e)
          };
        }
      }, yzt = class extends Ee {
        constructor(e, t) {
          super(), this.sources = e, this.derive = t, this._listeners = new Set(), this._subscriptions = this._register(new We()), this._value = this._compute();
          for (const n of e) this._subscriptions.add(n.onChange(() => {
            this._value = this._compute();
            for (const i of this._listeners) i(this._value);
          }));
        }
        get value() {
          return this._value;
        }
        onChange(e) {
          return this._listeners.add(e), {
            dispose: () => this._listeners.delete(e)
          };
        }
        dispose() {
          this._listeners.clear(), super.dispose();
        }
        _compute() {
          const e = this.sources.map(t => t.value);
          return this.derive(...e);
        }
      }, Zxo = class {
        constructor(e, t) {
          this._initial = e, this._warmed = !1, this._publishedSinceConstruction = !1, this._disposed = !1, this._options = {
            load: t.load,
            loadAsync: t.loadAsync,
            save: t.save,
            serialize: t.serialize ?? (r => r),
            deserialize: t.deserialize ?? (r => r)
          };
          const n = t.debounceSave ?? (r => J0_(r));
          this._debouncedSave = n(this._options.save);
          let i = this._initial;
          try {
            const r = this._options.load?.();
            r !== void 0 && (i = this._options.deserialize(r));
          } catch {}
          this._inner = new zd(i);
        }
        get value() {
          return this._inner.value;
        }
        set(e) {
          this._publishedSinceConstruction = !0, this._inner.set(e), this._debouncedSave.schedule(() => this._options.serialize(e));
        }
        setTransient(e) {
          this._publishedSinceConstruction = !0, this._inner.set(e);
        }
        warm() {
          if (this._warmed) return;
          this._warmed = !0;
          const e = this._options.loadAsync;
          e !== void 0 && (async () => {
            let t;
            try {
              t = await e();
            } catch {
              return;
            }
            if (!(t === void 0 || this._disposed || this._publishedSinceConstruction)) try {
              this._inner.set(this._options.deserialize(t));
            } catch {}
          })();
        }
        flush() {
          try {
            this._debouncedSave.flush();
          } catch {}
        }
        onChange(e) {
          return this._inner.onChange(e);
        }
        dispose() {
          this._disposed = !0;
          try {
            this._debouncedSave.flush();
          } catch {}
          this._debouncedSave.dispose(), this._inner.set(this._initial);
        }
      };
    }
  });
function e1_(e) {
  const t = qAh.safeParse(e);
  if (!t.success) return;
  const {
    displayPath: n,
    path: i,
    uri: r
  } = t.data;
  let s;
  if (r != null) try {
    s = Ae.revive(r);
  } catch {
    s = void 0;
  }
  const o = i?.trim();
  if (!s && o) try {
    s = Ae.parse(o);
  } catch {
    s = void 0;
  }
  if (s) return {
    uri: s,
    displayPath: n
  };
}
function t1_(e, t) {
  return xc(e.uri, t.uri) && e.displayPath === t.displayPath;
}
function Szt(e) {
  return e.scheme === ft.vscodeRemote ? aR(e, !0, !0) : e.fsPath;
}
function kzt(e) {
  if (!e) return [];
  const t = [],
    n = new Set();
  for (const i of e.trackedGitRepos) {
    const r = i.repoUrl;
    r && !n.has(r) && (n.add(r), t.push(r));
  }
  return t;
}
function Qxo(e) {
  const t = [...kzt(e)],
    n = e.worktreeInfo?.spawnedFromRepo;
  return n && t.push(n), y9n(t);
}
function y9n(e) {
  return [...new Set((e ?? []).map(t => a0(t)).filter(Boolean))];
}
function n1_(e, t) {
  const n = y9n(e),
    i = new Set(y9n(t));
  return n.length === i.size && n.every(r => i.has(r));
}
function i1_(e) {
  return kzt(e)[0];
}
function Wtr({
  repoUrl: e,
  originRepoUrl: t
}) {
  return t !== e ? t : void 0;
}
function r1_(e) {
  if (!e) return [];
  const t = [],
    n = new Set();
  for (const i of e.trackedGitRepos) {
    const r = i.originRepoUrl;
    r && !n.has(r) && (n.add(r), t.push(r));
  }
  return t;
}
function s1_(e) {
  return e?.paths?.length ? e.paths.map(t => Oko(t.uri, t.displayPath)) : [];
}
function GAh(e, t, n) {
  const i = e.getMetadata(t)?.paths;
  if (i !== void 0 && i.length > 0) return i.map(r => aR(r.uri, !0, n));
  if (hp(t)) return [aR(t.uri, !0, n)];
}
function o1_(e) {
  const t = e?.paths?.[0]?.uri;
  if (!(!t || t.scheme !== ft.vscodeRemote)) return t.authority;
}
function jAh(e) {
  if (hp(e) && e.uri.scheme === ft.vscodeRemote) return e.uri.authority;
  if (mk(e) && e.configPath.scheme === ft.vscodeRemote) return e.configPath.authority;
}
function Jte(e, t) {
  return o1_(e.getMetadata(t)) ?? jAh(t);
}
var G2,
  VAh,
  qAh,
  Jxo,
  d0 = W({
    "workspaceMetadataService.js"() {
      "use strict";

      I(), hi(), Ui(), Qt(), nt(), Kw(), di(), PM(), G2 = Zu("workspaceMetadataService"), VAh = Pe.custom(e => typeof e == "object" && e !== null && xyi(e), {
        message: "Invalid UriComponents"
      }), qAh = Pe.looseObject({
        displayPath: Pe.string().optional(),
        path: Pe.string().nullish(),
        uri: VAh.nullish()
      }), Jxo = vn("workspaceMetadataProviderService");
    }
  });
function a1_(e) {
  if (DW === dS.Linux && /^penguin(\.|$)/i.test(e)) return "chromebook";
}
function c1_(e, t, n, i, r, s, o, a, c, l, u) {
  const h = Object.create(null);
  h["common.machineId"] = s, h["common.macMachineId"] = o, h["common.sqmId"] = a, h["common.devDeviceId"] = c, h.sessionID = zn() + Date.now(), h.commitHash = i, h.version = r, h["common.platformVersion"] = (e || "").replace(/^(\d+)(\.\d+)?(\.\d+)?(.*)/, "$1$2$3"), h["common.platform"] = Gvn(DW), h["common.nodePlatform"] = BKe, h["common.nodeArch"] = n, h["common.product"] = u || "desktop", l && (h["common.msftInternal"] = l);
  let p = 0;
  const g = Date.now();
  Object.defineProperties(h, {
    timestamp: {
      get: () => new Date(),
      enumerable: !0
    },
    "common.timesincesessionstart": {
      get: () => Date.now() - g,
      enumerable: !0
    },
    "common.sequence": {
      get: () => p++,
      enumerable: !0
    }
  }), qvn && (h["common.snap"] = "true");
  const f = a1_(t);
  return f && (h["common.platformDetail"] = f), h;
}
function l1_(e) {
  const t = oR.USERDNSDOMAIN;
  if (!t) return !1;
  const n = t.toLowerCase();
  return e.some(i => n === i);
}
var zAh = W({
  "commonProperties.js"() {
    "use strict";

    I(), qn(), PW(), eo();
  }
});
function E1t(e, t) {
  return !t.isBuilt && !t.disableTelemetry ? !0 : !(t.disableTelemetry || !e.enableTelemetry);
}
function eAo(e, t) {
  return t.extensionTestsLocationURI ? !0 : !(t.isBuilt || t.disableTelemetry || e.enableTelemetry && e.aiConfig?.ariaKey);
}
function S9n(e) {
  const t = e.getValue(kXe),
    n = e.getValue(Jds);
  if (e.getValue(ZSn) === !1 || n === !1) return 0;
  switch (t ?? "all") {
    case "all":
      return 3;
    case "off":
      return 0;
  }
}
function oEe(e) {
  if (!e) return "none";
  const t = sLe(e);
  return ZAh.has(t) ? t : "other";
}
function u1_(e, t) {
  const n = e.msftInternalDomains || [],
    i = t.getValue("telemetry.internalTesting");
  return l1_(n) || i;
}
function d1_(e) {
  return [e.appRoot, e.extensionsPath, e.userHome.fsPath, e.tmpDir.fsPath, e.userDataPath];
}
function h1_(e, t) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let n = e;
  const i = [];
  for (const a of t) for (;;) {
    const c = a.exec(e);
    if (!c) break;
    i.push([c.index, a.lastIndex]);
  }
  const r = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    s = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let o = 0;
  for (n = "";;) {
    const a = s.exec(e);
    if (!a) break;
    const c = i.some(([l, u]) => a.index < u && l < s.lastIndex);
    !r.test(a[0]) && !c && (n += e.substring(o, a.index) + "<REDACTED: user-file-path>", o = s.lastIndex);
  }
  return o < e.length && (n += e.substr(o)), n;
}
function p1_(e) {
  if (!e) return e;
  const t = [{
    label: "Google API Key",
    regex: /AIza[A-Za-z0-9_\\\-]{35}/
  }, {
    label: "Slack Token",
    regex: /xox[pbar]\-[A-Za-z0-9]/
  }, {
    label: "GitHub Token",
    regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
  }, {
    label: "Generic Secret",
    regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
  }, {
    label: "CLI Credentials",
    regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
  }, {
    label: "Microsoft Entra ID",
    regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
  }, {
    label: "Email",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  }];
  for (const n of t) if (n.regex.test(e)) return `<REDACTED: ${n.label}>`;
  return e;
}
function KAh(e, t) {
  return mwi(e, n => {
    if (n instanceof Gtr || Object.hasOwnProperty.call(n, "isTrustedTelemetryValue")) return n.value;
    if (typeof n == "string") {
      let i = n.replaceAll("%20", " ");
      i = h1_(i, t);
      for (const r of t) i = i.replace(r, "");
      return i = p1_(i), i;
    }
  });
}
var Gtr,
  YAh,
  XAh,
  wzt,
  jtr,
  ZAh,
  _4 = W({
    "telemetryUtils.js"() {
      "use strict";

      I(), bu(), Ir(), ut(), voe(), zAh(), ap(), Gtr = class {
        constructor(e) {
          this.value = e, this.isTrustedTelemetryValue = !0;
        }
      }, YAh = class {
        constructor() {
          this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
        }
        registerAuthId() {}
        publicLogError() {}
        publicLogError2() {}
        publicLogCapture() {}
        setExperimentProperty() {}
      }, XAh = new YAh(), wzt = "telemetry", jtr = {
        id: wzt,
        name: k(2254, null)
      }, ZAh = new Set(["ssh-remote", "dev-container", "attached-container", "wsl", "tunnel", "codespaces", "amlext"]);
    }
  });
function Ao(e, t) {
  return e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id ? !0 : Ufe(e.id, t.id) === 0;
}
function tAo(e) {
  const t = nRh.exec(e);
  return t && t[1] ? [k9n(t[1]), t[2]] : [k9n(e), void 0];
}
function Joe(e, t) {
  return `${e}.${t}`;
}
function k9n(e) {
  return e.toLowerCase();
}
function b4(e, t) {
  return k9n(Joe(e ?? NXs, t));
}
function QAh(e, t) {
  const n = [],
    i = r => {
      for (const s of n) if (s.some(o => Ao(t(o), t(r)))) return s;
      return null;
    };
  for (const r of e) {
    const s = i(r);
    s ? s.push(r) : n.push([r]);
  }
  return n;
}
function m1_(e) {
  return {
    id: e.identifier.id,
    name: e.manifest.name,
    galleryId: null,
    publisherId: e.publisherId,
    publisherName: e.manifest.publisher,
    publisherDisplayName: e.publisherDisplayName,
    dependencies: e.manifest.extensionDependencies && e.manifest.extensionDependencies.length > 0
  };
}
function g1_(e) {
  return {
    id: new Gtr(e.identifier.id),
    name: new Gtr(e.name),
    extensionVersion: e.version,
    galleryId: e.identifier.uuid,
    publisherId: e.publisherId,
    publisherName: e.publisher,
    publisherDisplayName: e.publisherDisplayName,
    isPreReleaseVersion: e.properties.isPreReleaseVersion,
    dependencies: !!(e.properties.dependencies && e.properties.dependencies.length > 0),
    isSigned: e.isSigned,
    ...e.telemetryData
  };
}
function Vtr(e, t) {
  const n = [],
    i = t.manifest.extensionDependencies?.slice(0) ?? [];
  for (; i.length;) {
    const r = i.shift();
    if (r && n.every(s => !Ao(s.identifier, {
      id: r
    }))) {
      const s = e.filter(o => Ao(o.identifier, {
        id: r
      }));
      s.length === 1 && (n.push(s[0]), i.push(...(s[0].manifest.extensionDependencies?.slice(0) ?? [])));
    }
  }
  return n;
}
async function f1_(e, t) {
  if (!ff) return !1;
  let n;
  try {
    n = (await e.readFile(Ae.file("/etc/os-release"))).value.toString();
  } catch {
    try {
      n = (await e.readFile(Ae.file("/usr/lib/os-release"))).value.toString();
    } catch (r) {
      t.debug("Error while getting the os-release file.", Wm(r));
    }
  }
  return !!n && (n.match(/^ID=([^\u001b\r\n]*)/m) || [])[1] === "alpine";
}
async function JAh(e, t) {
  const n = await f1_(e, t),
    i = nph(n ? "alpine" : DW, myi);
  return t.debug("ComputeTargetPlatform:", i), i;
}
function nAo(e, t) {
  return t.some(n => ns(n) ? Ufe(e.id.split(".")[0], n) === 0 : Ao(e, n));
}
var eRh,
  tRh,
  nRh,
  iRh,
  Xw = W({
    "extensionManagementUtil.js"() {
      "use strict";

      I(), Ls(), Bg(), V_(), qn(), Qt(), ii(), PW(), _4(), Ir(), eRh = /^([^.]+\..+)-(\d+\.\d+\.\d+)(-(.+))?$/, tRh = class xPr {
        constructor(t, n, i = "undefined") {
          this.identifier = t, this.version = n, this.targetPlatform = i, this.id = t.id;
        }
        static create(t) {
          const n = t.manifest ? t.manifest.version : t.version,
            i = t.manifest ? t.targetPlatform : t.properties.targetPlatform;
          return new xPr(t.identifier, n, i);
        }
        static parse(t) {
          const n = eRh.exec(t);
          return n && n[1] && n[2] ? new xPr({
            id: n[1]
          }, n[2], n[4] || void 0) : null;
        }
        toString() {
          return `${this.id}-${this.version}${this.targetPlatform !== "undefined" ? `-${this.targetPlatform}` : ""}`;
        }
        equals(t) {
          return t instanceof xPr ? Ao(this, t) && this.version === t.version && this.targetPlatform === t.targetPlatform : !1;
        }
      }, nRh = /^([^.]+\..+)@((prerelease)|(\d+\.\d+\.\d+(-.*)?))$/, iRh = new Bu("pprice.better-merge");
    }
  }),
  rRh,
  I1t,
  iAo = W({
    "implicitActivationEvents.js"() {
      "use strict";

      I(), ii(), V_(), rRh = class {
        constructor() {
          this._generators = new Map(), this._cache = new WeakMap();
        }
        register(e, t) {
          this._generators.set(e, t);
        }
        readActivationEvents(e) {
          return this._cache.has(e) || this._cache.set(e, this._readActivationEvents(e)), this._cache.get(e);
        }
        createActivationEventsMap(e) {
          const t = Object.create(null);
          for (const n of e) {
            const i = this.readActivationEvents(n);
            i.length > 0 && (t[Bu.toKey(n.identifier)] = i);
          }
          return t;
        }
        _readActivationEvents(e) {
          if (typeof e.main > "u" && typeof e.browser > "u") return [];
          const t = Array.isArray(e.activationEvents) ? e.activationEvents.slice(0) : [];
          for (let n = 0; n < t.length; n++) t[n] === "onUri" && (t[n] = `onUri:${Bu.toKey(e.identifier)}`);
          if (!e.contributes) return t;
          for (const n in e.contributes) {
            const i = this._generators.get(n);
            if (!i) continue;
            const r = e.contributes[n],
              s = Array.isArray(r) ? r : [r];
            try {
              i(s, t);
            } catch (o) {
              Vr(o);
            }
          }
          return t;
        }
      }, I1t = new rRh();
    }
  });
function sRh(e) {
  const t = new CN();
  for (const n of e) t.set(n.identifier, n);
  return t;
}
function MNe(e, t) {
  return (t === "control" || t === "cursor" || t === "cursorAgentHost" || t === "cursorNoDeps" || t === "cursorPseudoterminal") && !e.isBuiltin || !e.enabledApiProposals ? !1 : e.enabledApiProposals.includes(t);
}
function v1_(e, t) {
  if (!MNe(e, t)) throw new Error(`Extension '${e.identifier.value}' CANNOT use API proposal: ${t}.
Its package.json#enabledApiProposals-property declares: ${e.enabledApiProposals?.join(", ") ?? "[]"} but NOT ${t}.
 The missing proposal MUST be added and you must start in extension development mode or use the following command line switch: --enable-proposed-api ${e.identifier.value}. Note that the cursor, cursorAgentHost, cursorNoDeps, control, and cursorPseudoterminal proposals are only available for built-in extensions`);
}
function DNe(e) {
  return {
    type: e.isBuiltin ? 0 : 1,
    isBuiltin: e.isBuiltin || e.isUserBuiltin,
    identifier: {
      id: b4(e.publisher, e.name),
      uuid: e.uuid
    },
    manifest: e,
    location: e.extensionLocation,
    targetPlatform: e.targetPlatform,
    validations: [],
    isValid: !0,
    preRelease: e.preRelease,
    publisherDisplayName: e.publisherDisplayName
  };
}
function kit(e, t) {
  const n = Joe(e.manifest.publisher, e.manifest.name);
  return {
    id: n,
    identifier: new Bu(n),
    isBuiltin: e.type === 0,
    isUserBuiltin: e.type === 1 && e.isBuiltin,
    isUnderDevelopment: !!t,
    extensionLocation: e.location,
    uuid: e.identifier.uuid,
    targetPlatform: e.targetPlatform,
    publisherDisplayName: e.publisherDisplayName,
    preRelease: e.preRelease,
    ...e.manifest
  };
}
var _1_,
  rAo,
  Ua,
  x1t,
  oRh,
  aRh,
  mc = W({
    "extensions.js"() {
      "use strict";

      I(), Ct(), Qt(), Xw(), iAo(), V_(), nt(), _1_ = Object.freeze({
        identifier: new Bu("nullExtensionDescription"),
        name: "Null Extension Description",
        version: "0.0.0",
        publisher: "vscode",
        engines: {
          vscode: ""
        },
        extensionLocation: Ae.parse("void:location"),
        isBuiltin: !1,
        targetPlatform: "undefined",
        isUserBuiltin: !1,
        isUnderDevelopment: !1,
        preRelease: !1
      }), rAo = "extensions.webWorker", Ua = vn("extensionService"), x1t = class {
        get versionId() {
          return this._versionId;
        }
        get allExtensions() {
          return this._allExtensions;
        }
        get myExtensions() {
          return this._myExtensions;
        }
        constructor(e, t, n) {
          this._versionId = e, this._allExtensions = t.slice(0), this._myExtensions = n.slice(0), this._myActivationEvents = null;
        }
        toSnapshot() {
          return {
            versionId: this._versionId,
            allExtensions: this._allExtensions,
            myExtensions: this._myExtensions,
            activationEvents: I1t.createActivationEventsMap(this._allExtensions)
          };
        }
        set(e, t, n) {
          if (this._versionId > e) throw new Error(`ExtensionHostExtensions: invalid versionId ${e} (current: ${this._versionId})`);
          const i = [],
            r = [],
            s = [],
            o = [],
            a = sRh(this._allExtensions),
            c = sRh(t),
            l = (f, v) => f.extensionLocation.toString() === v.extensionLocation.toString() || f.isBuiltin === v.isBuiltin || f.isUserBuiltin === v.isUserBuiltin || f.isUnderDevelopment === v.isUnderDevelopment;
          for (const f of this._allExtensions) {
            const v = c.get(f.identifier);
            if (!v) {
              i.push(f.identifier), a.delete(f.identifier);
              continue;
            }
            if (!l(f, v)) {
              i.push(f.identifier), a.delete(f.identifier);
              continue;
            }
          }
          for (const f of t) {
            const v = a.get(f.identifier);
            if (!v) {
              r.push(f);
              continue;
            }
            if (!l(v, f)) {
              i.push(v.identifier), a.delete(v.identifier);
              continue;
            }
          }
          const u = new _oe(this._myExtensions),
            h = new _oe(n);
          for (const f of this._myExtensions) h.has(f) || s.push(f);
          for (const f of n) u.has(f) || o.push(f);
          const p = I1t.createActivationEventsMap(r),
            g = {
              versionId: e,
              toRemove: i,
              toAdd: r,
              addActivationEvents: p,
              myToRemove: s,
              myToAdd: o
            };
          return this.delta(g), g;
        }
        delta(e) {
          if (this._versionId >= e.versionId) return null;
          const {
              toRemove: t,
              toAdd: n,
              myToRemove: i,
              myToAdd: r
            } = e,
            s = new _oe(t),
            o = new _oe(i);
          for (let a = 0; a < this._allExtensions.length; a++) s.has(this._allExtensions[a].identifier) && (this._allExtensions.splice(a, 1), a--);
          for (let a = 0; a < this._myExtensions.length; a++) o.has(this._myExtensions[a]) && (this._myExtensions.splice(a, 1), a--);
          for (const a of n) this._allExtensions.push(a);
          for (const a of r) this._myExtensions.push(a);
          return this._myActivationEvents = null, e;
        }
        containsExtension(e) {
          for (const t of this._myExtensions) if (Bu.equals(t, e)) return !0;
          return !1;
        }
        containsActivationEvent(e) {
          return this._myActivationEvents || (this._myActivationEvents = this._readMyActivationEvents()), this._myActivationEvents.has(e);
        }
        _readMyActivationEvents() {
          const e = new Set();
          for (const t of this._allExtensions) {
            if (!this.containsExtension(t.identifier)) continue;
            const n = I1t.readActivationEvents(t);
            for (const i of n) e.add(i);
          }
          return e;
        }
      }, oRh = class {
        constructor(e, t, n, i) {
          this.codeLoadingTime = e, this.activateCallTime = t, this.activateResolvedTime = n, this.activationReason = i;
        }
      }, aRh = class {
        constructor(e, t) {
          this.description = e, this.value = t;
        }
      };
    }
  });
function cRh(e) {
  const t = e.replaceAll("\\", "/").replace(/^\/+/, "");
  if (!(t.length === 0 || t.split("/").some(n => n === ".."))) return t;
}
function b1_(e, t) {
  const n = cRh(e);
  if (!n) return;
  const i = n.lastIndexOf("/"),
    r = i === -1 ? n : n.slice(i + 1);
  return {
    index: t,
    relativePath: n,
    label: r,
    relativePathLowercase: n.toLowerCase(),
    labelLowercase: r.toLowerCase()
  };
}
function lRh(e, t, n, i) {
  for (let r = n; r < i; r++) {
    const s = b1_(t[r], r);
    s && e.push(s);
  }
  return e;
}
function uRh(e, t, n) {
  for (let i = n; i < t.length; i++) {
    const r = t[i].relativePath;
    for (let s = r.lastIndexOf("/"); s > 0; s = r.lastIndexOf("/", s - 1)) {
      const o = r.slice(0, s);
      if (e.has(o)) break;
      e.add(o);
    }
  }
  return e;
}
function y1_(e) {
  return e.replaceAll("\\", "/").replace(/^\/+|\/+$/g, "");
}
function dRh(e) {
  if (e.expectContiguousMatch && !e.originalLowercase.slice(1, -1).includes('"')) {
    const t = u4c(e.originalLowercase.slice(1, -1).trim()).trim().replaceAll("\\", "/");
    return t ? [{
      value: t,
      contiguous: !0
    }] : [];
  }
  return (e.values ?? [e]).map(t => ({
    value: t.normalizedLowercase.replaceAll("\\", "/"),
    contiguous: t.expectContiguousMatch
  })).filter(t => t.value.length > 0);
}
function S1_(e, t) {
  let n = 0;
  for (const i of t) {
    const r = e.labelLowercase.indexOf(i.value);
    if (r >= 0) {
      n += (r === 0 ? 4e6 : 3e6) - r * 100 - e.label.length;
      continue;
    }
    const s = e.relativePathLowercase.indexOf(i.value);
    if (s >= 0) {
      n += 2e6 - s * 10 - e.relativePath.length;
      continue;
    }
    if (!i.contiguous && Xvn(e.labelLowercase, i.value)) {
      n += 1e6 - e.label.length;
      continue;
    }
    return;
  }
  return n;
}
function k1_(e, t) {
  return e.value.startsWith(t.value) && (e.contiguous || !t.contiguous);
}
function hRh(e, t) {
  return e.length >= t.length && t.every((n, i) => k1_(e[i], n));
}
function pRh(e, t) {
  return e.score !== t.score ? t.score - e.score : e.item.index - t.item.index;
}
function mRh(e, t, n) {
  return e.length < n || pRh(t, e[n - 1]) < 0;
}
function w1_(e, t, n) {
  if (!mRh(e, t, n)) return;
  let i = 0,
    r = e.length;
  for (; i < r;) {
    const s = i + r >>> 1;
    pRh(t, e[s]) < 0 ? r = s : i = s + 1;
  }
  e.splice(i, 0, t), e.length > n && e.pop();
}
function C1_(e) {
  return Xq(e.trim().replace(/^@/, ""));
}
function sAo(e) {
  return {
    relativePath: e.relativePath,
    label: e.label,
    description: e.relativePath.length > e.label.length ? e.relativePath.slice(0, -(e.label.length + 1)) : void 0
  };
}
function gRh(e, t) {
  return e.retryAfter !== void 0 && Date.now() < e.retryAfter && (e.requestedBy === "query" || t === "prewarm");
}
function fRh(e) {
  const t = {
    index: "index" in e ? e.index : void 0,
    fresh: e.kind === "ready",
    failed: (e.kind === "failed" || e.kind === "stale") && e.requestedBy === "query"
  };
  return vRh(t, qtr) ? qtr : t;
}
function vRh(e, t) {
  return e.index === t.index && e.fresh === t.fresh && e.failed === t.failed;
}