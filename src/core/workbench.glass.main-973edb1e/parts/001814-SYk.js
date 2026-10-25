function SYk(t, e, n) {
  const i = t.find(r => r.repoPath === e);
  if (i) return i.repoPath;
  if (t.length === 1) return t[0].repoPath;
}
var wG,
  ypl,
  vb = L({
    "agentRepositoryService.js"() {
      "use strict";

      E(), Da(), Hu(), wr(), KCi(), fV(), wG = "New Agent", ypl = 48;
    }
  });
function kYk() {
  return !!globalThis[Fwf];
}
function wYk(t, e = 1e3) {
  let n,
    i,
    r = !1;
  const s = () => {
    if (!r) return;
    r = !1;
    const o = i;
    i = void 0, t(o());
  };
  return {
    schedule(o) {
      i = o, r = !0, n === void 0 && (n = setTimeout(() => {
        n = void 0;
        try {
          s();
        } catch {}
      }, e));
    },
    flush() {
      n !== void 0 && (clearTimeout(n), n = void 0), s();
    },
    dispose() {
      n !== void 0 && (clearTimeout(n), n = void 0), r = !1, i = void 0;
    }
  };
}
var Fwf,
  Mp,
  W4,
  aa,
  I4e,
  Spl,
  kpl,
  Ug = L({
    "reactive.js"() {
      "use strict";

      E(), Ve(), sp(), Fwf = "__MUTABLE_REACTIVE_TRACE_STRUCTURALLY_EQUAL_SETS__", Mp = {
        pending() {},
        resolved(t) {
          return {
            type: "resolved",
            value: t
          };
        },
        isResolved(t) {
          return t !== void 0;
        }
      }, W4 = class {
        constructor(t) {
          this.value = t;
        }
        onChange(t) {
          return at.None;
        }
      }, aa = class {
        constructor(t) {
          this._listeners = new Set(), this._value = t;
        }
        get value() {
          return this._value;
        }
        get hasListeners() {
          return this._listeners.size > 0;
        }
        set(t) {
          const e = this._value;
          if (!Object.is(e, t)) {
            if (kYk() && e !== null && t !== null && typeof e == "object" && typeof t == "object") try {
              Jh(e, t) && console.trace("[MutableReactive] set called with a new reference that is structurally equal to the previous value.", {
                previousValue: e,
                value: t
              });
            } catch {}
            this._value = t;
            for (const n of this._listeners) n(t);
          }
        }
        onChange(t) {
          return this._listeners.add(t), {
            dispose: () => this._listeners.delete(t)
          };
        }
      }, I4e = class extends at {
        constructor(t, e) {
          super(), this.sources = t, this.derive = e, this._listeners = new Set(), this._subscriptions = this._register(new Pt()), this._value = this._compute();
          for (const n of t) this._subscriptions.add(n.onChange(() => {
            this._value = this._compute();
            for (const i of this._listeners) i(this._value);
          }));
        }
        get value() {
          return this._value;
        }
        onChange(t) {
          return this._listeners.add(t), {
            dispose: () => this._listeners.delete(t)
          };
        }
        dispose() {
          this._listeners.clear(), super.dispose();
        }
        _compute() {
          const t = this.sources.map(e => e.value);
          return this.derive(...t);
        }
      }, Spl = class extends at {
        constructor(t) {
          super(), this.sources = t, this._listeners = new Set(), this._subscriptions = this._register(new Pt()), this._value = this._compute();
          for (const e of t) this._subscriptions.add(e.onChange(() => {
            this._value = this._compute();
            for (const n of this._listeners) n(this._value);
          }));
        }
        get value() {
          return this._value;
        }
        onChange(t) {
          return this._listeners.add(t), {
            dispose: () => this._listeners.delete(t)
          };
        }
        dispose() {
          this._listeners.clear(), super.dispose();
        }
        _compute() {
          return this.sources.flatMap(t => t.value);
        }
      }, kpl = class {
        constructor(t, e) {
          this._initial = t, this._warmed = !1, this._publishedSinceConstruction = !1, this._disposed = !1, this._options = {
            load: e.load,
            loadAsync: e.loadAsync,
            save: e.save,
            serialize: e.serialize ?? (r => r),
            deserialize: e.deserialize ?? (r => r)
          };
          const n = e.debounceSave ?? (r => wYk(r));
          this._debouncedSave = n(this._options.save);
          let i = this._initial;
          try {
            const r = this._options.load?.();
            r !== void 0 && (i = this._options.deserialize(r));
          } catch {}
          this._inner = new aa(i);
        }
        get value() {
          return this._inner.value;
        }
        set(t) {
          this._publishedSinceConstruction = !0, this._inner.set(t), this._debouncedSave.schedule(() => this._options.serialize(t));
        }
        setTransient(t) {
          this._publishedSinceConstruction = !0, this._inner.set(t);
        }
        warm() {
          if (this._warmed) return;
          this._warmed = !0;
          const t = this._options.loadAsync;
          t !== void 0 && (async () => {
            let e;
            try {
              e = await t();
            } catch {
              return;
            }
            if (!(e === void 0 || this._disposed || this._publishedSinceConstruction)) try {
              this._inner.set(this._options.deserialize(e));
            } catch {}
          })();
        }
        flush() {
          try {
            this._debouncedSave.flush();
          } catch {}
        }
        onChange(t) {
          return this._inner.onChange(t);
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
function CYk(t) {
  const e = jwf.safeParse(t);
  if (!e.success) return;
  const {
    displayPath: n,
    path: i,
    uri: r
  } = e.data;
  let s;
  if (r != null) try {
    s = st.revive(r);
  } catch {
    s = void 0;
  }
  const o = i?.trim();
  if (!s && o) try {
    s = st.parse(o);
  } catch {
    s = void 0;
  }
  if (s) return {
    uri: s,
    displayPath: n
  };
}
function TYk(t, e) {
  return Xc(t.uri, e.uri) && t.displayPath === e.displayPath;
}
function dKt(t) {
  return t.scheme === Mt.vscodeRemote ? iR(t, !0, !0) : t.fsPath;
}
function lle(t) {
  if (!t) return [];
  const e = [],
    n = new Set();
  for (const i of t.trackedGitRepos) {
    const r = i.repoUrl;
    r && !n.has(r) && (n.add(r), e.push(r));
  }
  return e;
}
function wpl(t) {
  const e = [...lle(t)],
    n = t.worktreeInfo?.spawnedFromRepo;
  return n && e.push(n), Ize(e);
}
function Ize(t) {
  return [...new Set((t ?? []).map(e => cg(e)).filter(Boolean))];
}
function Cpl(t, e) {
  const n = Ize(t),
    i = new Set(Ize(e));
  return n.length === i.size && n.every(r => i.has(r));
}
function Tpl(t) {
  return lle(t)[0];
}
function Tcs({
  repoUrl: t,
  originRepoUrl: e
}) {
  return e !== t ? e : void 0;
}
function EYk(t) {
  if (!t) return [];
  const e = [],
    n = new Set();
  for (const i of t.trackedGitRepos) {
    const r = i.originRepoUrl;
    r && !n.has(r) && (n.add(r), e.push(r));
  }
  return e;
}
function IYk(t) {
  return t?.paths?.length ? t.paths.map(e => xrl(e.uri, e.displayPath)) : [];
}
function Ecs(t, e, n) {
  const i = t.getMetadata(e)?.paths;
  if (i !== void 0 && i.length > 0) return i.map(r => iR(r.uri, !0, n));
  if (Kl(e)) return [iR(e.uri, !0, n)];
}
function Bwf(t) {
  const e = t?.paths?.[0]?.uri;
  if (!(!e || e.scheme !== Mt.vscodeRemote)) return e.authority;
}
function Epl(t) {
  const e = new Set();
  for (const n of t) {
    const i = n.workerId?.trim();
    i && Bwf(n) === void 0 && e.add(i);
  }
  return e;
}
function hKt(t) {
  if (Kl(t) && t.uri.scheme === Mt.vscodeRemote) return t.uri.authority;
  if (Eh(t) && t.configPath.scheme === Mt.vscodeRemote) return t.configPath.authority;
}
function N0(t, e) {
  return Bwf(t.getMetadata(e)) ?? hKt(e);
}
var tg,
  Uwf,
  jwf,
  Ics,
  Bh = L({
    "workspaceMetadataService.js"() {
      "use strict";

      E(), Yi(), Rr(), Sn(), kt(), S_(), wr(), Ng(), tg = gl("workspaceMetadataService"), Uwf = Ge.custom(t => typeof t == "object" && t !== null && fyr(t), {
        message: "Invalid UriComponents"
      }), jwf = Ge.looseObject({
        displayPath: Ge.string().optional(),
        path: Ge.string().nullish(),
        uri: Uwf.nullish()
      }), Ics = Qn("workspaceMetadataProviderService");
    }
  });
function xYk(t) {
  if (ove === EC.Linux && /^penguin(\.|$)/i.test(t)) return "chromebook";
}
function AYk(t, e, n, i, r, s, o, a, l, c, u) {
  const d = Object.create(null);
  d["common.machineId"] = s, d["common.macMachineId"] = o, d["common.sqmId"] = a, d["common.devDeviceId"] = l, d.sessionID = xi() + Date.now(), d.commitHash = i, d.version = r, d["common.platformVersion"] = (t || "").replace(/^(\d+)(\.\d+)?(\.\d+)?(.*)/, "$1$2$3"), d["common.platform"] = Ybr(ove), d["common.nodePlatform"] = V_t, d["common.nodeArch"] = n, d["common.product"] = u || "desktop", c && (d["common.msftInternal"] = c);
  let h = 0;
  const p = Date.now();
  Object.defineProperties(d, {
    timestamp: {
      get: () => new Date(),
      enumerable: !0
    },
    "common.timesincesessionstart": {
      get: () => Date.now() - p,
      enumerable: !0
    },
    "common.sequence": {
      get: () => h++,
      enumerable: !0
    }
  }), _ei && (d["common.snap"] = "true");
  const f = xYk(e);
  return f && (d["common.platformDetail"] = f), d;
}
function RYk(t) {
  const e = dD.USERDNSDOMAIN;
  if (!e) return !1;
  const n = e.toLowerCase();
  return t.some(i => n === i);
}
var $wf = L({
  "commonProperties.js"() {
    "use strict";

    E(), Ri(), mY(), ta();
  }
});
function pKt(t, e) {
  return !e.isBuilt && !e.disableTelemetry ? !0 : !(e.disableTelemetry || !t.enableTelemetry);
}
function Ipl(t, e) {
  return e.extensionTestsLocationURI ? !0 : !(e.isBuilt || e.disableTelemetry || t.enableTelemetry && t.aiConfig?.ariaKey);
}
function xcs(t) {
  const e = t.getValue(K1t),
    n = t.getValue(Cea);
  if (t.getValue(Bci) === !1 || n === !1) return 0;
  switch (e ?? "all") {
    case "all":
      return 3;
    case "off":
      return 0;
  }
}
function x4e(t) {
  if (!t) return "none";
  const e = xFe(t);
  return qwf.has(e) ? e : "other";
}
function PYk(t, e) {
  const n = t.msftInternalDomains || [],
    i = e.getValue("telemetry.internalTesting");
  return RYk(n) || i;
}
function MYk(t) {
  return [t.appRoot, t.extensionsPath, t.userHome.fsPath, t.tmpDir.fsPath, t.userDataPath];
}
function DYk(t, e) {
  if (!t || !t.includes("/") && !t.includes("\\")) return t;
  let n = t;
  const i = [];
  for (const a of e) for (;;) {
    const l = a.exec(t);
    if (!l) break;
    i.push([l.index, a.lastIndex]);
  }
  const r = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    s = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let o = 0;
  for (n = "";;) {
    const a = s.exec(t);
    if (!a) break;
    const l = i.some(([c, u]) => a.index < u && c < s.lastIndex);
    !r.test(a[0]) && !l && (n += t.substring(o, a.index) + "<REDACTED: user-file-path>", o = s.lastIndex);
  }
  return o < t.length && (n += t.substr(o)), n;
}
function NYk(t) {
  if (!t) return t;
  const e = [{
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
  for (const n of e) if (n.regex.test(t)) return `<REDACTED: ${n.label}>`;
  return t;
}
function Hwf(t, e) {
  return Wxr(t, n => {
    if (n instanceof Acs || Object.hasOwnProperty.call(n, "isTrustedTelemetryValue")) return n.value;
    if (typeof n == "string") {
      let i = n.replaceAll("%20", " ");
      i = DYk(i, e);
      for (const r of e) i = i.replace(r, "");
      return i = NYk(i), i;
    }
  });
}
var Acs,
  Wwf,
  Gwf,
  SRn,
  Rcs,
  qwf,
  wV = L({
    "telemetryUtils.js"() {
      "use strict";

      E(), sp(), Eo(), Lt(), ape(), $wf(), zv(), Acs = class {
        constructor(t) {
          this.value = t, this.isTrustedTelemetryValue = !0;
        }
      }, Wwf = class {
        constructor() {
          this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
        }
        registerAuthId() {}
        publicLogError() {}
        publicLogError2() {}
        publicLogCapture() {}
        setExperimentProperty() {}
      }, Gwf = new Wwf(), SRn = "telemetry", Rcs = {
        id: SRn,
        name: D(2254, null)
      }, qwf = new Set(["ssh-remote", "dev-container", "attached-container", "wsl", "tunnel", "codespaces", "amlext"]);
    }
  });
function Yc(t, e) {
  return t.uuid && e.uuid ? t.uuid === e.uuid : t.id === e.id ? !0 : uAe(t.id, e.id) === 0;
}
function xpl(t) {
  const e = Qwf.exec(t);
  return e && e[1] ? [iAi(e[1]), e[2]] : [iAi(t), void 0];
}
function CEt(t, e) {
  return `${t}.${e}`;
}
function iAi(t) {
  return t.toLowerCase();
}
function CG(t, e) {
  return iAi(CEt(t ?? hUa, e));
}
function zwf(t, e) {
  const n = [],
    i = r => {
      for (const s of n) if (s.some(o => Yc(e(o), e(r)))) return s;
      return null;
    };
  for (const r of t) {
    const s = i(r);
    s ? s.push(r) : n.push([r]);
  }
  return n;
}
function LYk(t) {
  return {
    id: t.identifier.id,
    name: t.manifest.name,
    galleryId: null,
    publisherId: t.publisherId,
    publisherName: t.manifest.publisher,
    publisherDisplayName: t.publisherDisplayName,
    dependencies: t.manifest.extensionDependencies && t.manifest.extensionDependencies.length > 0
  };
}
function OYk(t) {
  return {
    id: new Acs(t.identifier.id),
    name: new Acs(t.name),
    extensionVersion: t.version,
    galleryId: t.identifier.uuid,
    publisherId: t.publisherId,
    publisherName: t.publisher,
    publisherDisplayName: t.publisherDisplayName,
    isPreReleaseVersion: t.properties.isPreReleaseVersion,
    dependencies: !!(t.properties.dependencies && t.properties.dependencies.length > 0),
    isSigned: t.isSigned,
    ...t.telemetryData
  };
}
function Vwf(t, e) {
  const n = [],
    i = e.manifest.extensionDependencies?.slice(0) ?? [];
  for (; i.length;) {
    const r = i.shift();
    if (r && n.every(s => !Yc(s.identifier, {
      id: r
    }))) {
      const s = t.filter(o => Yc(o.identifier, {
        id: r
      }));
      s.length === 1 && (n.push(s[0]), i.push(...(s[0].manifest.extensionDependencies?.slice(0) ?? [])));
    }
  }
  return n;
}
async function FYk(t, e) {
  if (!n_) return !1;
  let n;
  try {
    n = (await t.readFile(st.file("/etc/os-release"))).value.toString();
  } catch {
    try {
      n = (await t.readFile(st.file("/usr/lib/os-release"))).value.toString();
    } catch (r) {
      e.debug("Error while getting the os-release file.", sg(r));
    }
  }
  return !!n && (n.match(/^ID=([^\u001b\r\n]*)/m) || [])[1] === "alpine";
}
async function Kwf(t, e) {
  const n = await FYk(t, e),
    i = Ksf(n ? "alpine" : ove, tyr);
  return e.debug("ComputeTargetPlatform:", i), i;
}
function Apl(t, e) {
  return e.some(n => Zo(n) ? uAe(t.id.split(".")[0], n) === 0 : Yc(t, n));
}
var Ywf,
  Xwf,
  Qwf,
  Zwf,
  n5 = L({
    "extensionManagementUtil.js"() {
      "use strict";

      E(), Da(), By(), M0(), Ri(), Sn(), bi(), mY(), wV(), Eo(), Ywf = /^([^.]+\..+)-(\d+\.\d+\.\d+)(-(.+))?$/, Xwf = class Cso {
        constructor(e, n, i = "undefined") {
          this.identifier = e, this.version = n, this.targetPlatform = i, this.id = e.id;
        }
        static create(e) {
          const n = e.manifest ? e.manifest.version : e.version,
            i = e.manifest ? e.targetPlatform : e.properties.targetPlatform;
          return new Cso(e.identifier, n, i);
        }
        static parse(e) {
          const n = Ywf.exec(e);
          return n && n[1] && n[2] ? new Cso({
            id: n[1]
          }, n[2], n[4] || void 0) : null;
        }
        toString() {
          return `${this.id}-${this.version}${this.targetPlatform !== "undefined" ? `-${this.targetPlatform}` : ""}`;
        }
        equals(e) {
          return e instanceof Cso ? Yc(this, e) && this.version === e.version && this.targetPlatform === e.targetPlatform : !1;
        }
      }, Qwf = /^([^.]+\..+)@((prerelease)|(\d+\.\d+\.\d+(-.*)?))$/, Zwf = new am("pprice.better-merge");
    }
  }),
  Jwf,
  mKt,
  Rpl = L({
    "implicitActivationEvents.js"() {
      "use strict";

      E(), bi(), M0(), Jwf = class {
        constructor() {
          this._generators = new Map(), this._cache = new WeakMap();
        }
        register(t, e) {
          this._generators.set(t, e);
        }
        readActivationEvents(t) {
          return this._cache.has(t) || this._cache.set(t, this._readActivationEvents(t)), this._cache.get(t);
        }
        createActivationEventsMap(t) {
          const e = Object.create(null);
          for (const n of t) {
            const i = this.readActivationEvents(n);
            i.length > 0 && (e[am.toKey(n.identifier)] = i);
          }
          return e;
        }
        _readActivationEvents(t) {
          if (typeof t.main > "u" && typeof t.browser > "u") return [];
          const e = Array.isArray(t.activationEvents) ? t.activationEvents.slice(0) : [];
          for (let n = 0; n < e.length; n++) e[n] === "onUri" && (e[n] = `onUri:${am.toKey(t.identifier)}`);
          if (!t.contributes) return e;
          for (const n in t.contributes) {
            const i = this._generators.get(n);
            if (!i) continue;
            const r = t.contributes[n],
              s = Array.isArray(r) ? r : [r];
            try {
              i(s, e);
            } catch (o) {
              Sr(o);
            }
          }
          return e;
        }
      }, mKt = new Jwf();
    }
  });
function eCf(t) {
  const e = new D4();
  for (const n of t) e.set(n.identifier, n);
  return e;
}
function nlt(t, e) {
  return (e === "control" || e === "cursor" || e === "cursorAgentHost" || e === "cursorNoDeps" || e === "cursorPseudoterminal") && !t.isBuiltin || !t.enabledApiProposals ? !1 : t.enabledApiProposals.includes(e);
}
function BYk(t, e) {
  if (!nlt(t, e)) throw new Error(`Extension '${t.identifier.value}' CANNOT use API proposal: ${e}.
Its package.json#enabledApiProposals-property declares: ${t.enabledApiProposals?.join(", ") ?? "[]"} but NOT ${e}.
 The missing proposal MUST be added and you must start in extension development mode or use the following command line switch: --enable-proposed-api ${t.identifier.value}. Note that the cursor, cursorAgentHost, cursorNoDeps, control, and cursorPseudoterminal proposals are only available for built-in extensions`);
}
function fKt(t) {
  return {
    type: t.isBuiltin ? 0 : 1,
    isBuiltin: t.isBuiltin || t.isUserBuiltin,
    identifier: {
      id: CG(t.publisher, t.name),
      uuid: t.uuid
    },
    manifest: t,
    location: t.extensionLocation,
    targetPlatform: t.targetPlatform,
    validations: [],
    isValid: !0,
    preRelease: t.preRelease,
    publisherDisplayName: t.publisherDisplayName
  };
}
function kRn(t, e) {
  const n = CEt(t.manifest.publisher, t.manifest.name);
  return {
    id: n,
    identifier: new am(n),
    isBuiltin: t.type === 0,
    isUserBuiltin: t.type === 1 && t.isBuiltin,
    isUnderDevelopment: !!e,
    extensionLocation: t.location,
    uuid: t.identifier.uuid,
    targetPlatform: t.targetPlatform,
    publisherDisplayName: t.publisherDisplayName,
    preRelease: t.preRelease,
    ...t.manifest
  };
}
var UYk,
  Ppl,
  nd,
  gKt,
  tCf,
  nCf,
  id = L({
    "extensions.js"() {
      "use strict";

      E(), qt(), Sn(), n5(), Rpl(), M0(), kt(), UYk = Object.freeze({
        identifier: new am("nullExtensionDescription"),
        name: "Null Extension Description",
        version: "0.0.0",
        publisher: "vscode",
        engines: {
          vscode: ""
        },
        extensionLocation: st.parse("void:location"),
        isBuiltin: !1,
        targetPlatform: "undefined",
        isUserBuiltin: !1,
        isUnderDevelopment: !1,
        preRelease: !1
      }), Ppl = "extensions.webWorker", nd = Qn("extensionService"), gKt = class {
        get versionId() {
          return this._versionId;
        }
        get allExtensions() {
          return this._allExtensions;
        }
        get myExtensions() {
          return this._myExtensions;
        }
        constructor(t, e, n) {
          this._versionId = t, this._allExtensions = e.slice(0), this._myExtensions = n.slice(0), this._myActivationEvents = null;
        }
        toSnapshot() {
          return {
            versionId: this._versionId,
            allExtensions: this._allExtensions,
            myExtensions: this._myExtensions,
            activationEvents: mKt.createActivationEventsMap(this._allExtensions)
          };
        }
        set(t, e, n) {
          if (this._versionId > t) throw new Error(`ExtensionHostExtensions: invalid versionId ${t} (current: ${this._versionId})`);
          const i = [],
            r = [],
            s = [],
            o = [],
            a = eCf(this._allExtensions),
            l = eCf(e),
            c = (f, g) => f.extensionLocation.toString() === g.extensionLocation.toString() || f.isBuiltin === g.isBuiltin || f.isUserBuiltin === g.isUserBuiltin || f.isUnderDevelopment === g.isUnderDevelopment;
          for (const f of this._allExtensions) {
            const g = l.get(f.identifier);
            if (!g) {
              i.push(f.identifier), a.delete(f.identifier);
              continue;
            }
            if (!c(f, g)) {
              i.push(f.identifier), a.delete(f.identifier);
              continue;
            }
          }
          for (const f of e) {
            const g = a.get(f.identifier);
            if (!g) {
              r.push(f);
              continue;
            }
            if (!c(g, f)) {
              i.push(g.identifier), a.delete(g.identifier);
              continue;
            }
          }
          const u = new ebe(this._myExtensions),
            d = new ebe(n);
          for (const f of this._myExtensions) d.has(f) || s.push(f);
          for (const f of n) u.has(f) || o.push(f);
          const h = mKt.createActivationEventsMap(r),
            p = {
              versionId: t,
              toRemove: i,
              toAdd: r,
              addActivationEvents: h,
              myToRemove: s,
              myToAdd: o
            };
          return this.delta(p), p;
        }
        delta(t) {
          if (this._versionId >= t.versionId) return null;
          const {
              toRemove: e,
              toAdd: n,
              myToRemove: i,
              myToAdd: r
            } = t,
            s = new ebe(e),
            o = new ebe(i);
          for (let a = 0; a < this._allExtensions.length; a++) s.has(this._allExtensions[a].identifier) && (this._allExtensions.splice(a, 1), a--);
          for (let a = 0; a < this._myExtensions.length; a++) o.has(this._myExtensions[a]) && (this._myExtensions.splice(a, 1), a--);
          for (const a of n) this._allExtensions.push(a);
          for (const a of r) this._myExtensions.push(a);
          return this._myActivationEvents = null, t;
        }
        containsExtension(t) {
          for (const e of this._myExtensions) if (am.equals(e, t)) return !0;
          return !1;
        }
        containsActivationEvent(t) {
          return this._myActivationEvents || (this._myActivationEvents = this._readMyActivationEvents()), this._myActivationEvents.has(t);
        }
        _readMyActivationEvents() {
          const t = new Set();
          for (const e of this._allExtensions) {
            if (!this.containsExtension(e.identifier)) continue;
            const n = mKt.readActivationEvents(e);
            for (const i of n) t.add(i);
          }
          return t;
        }
      }, tCf = class {
        constructor(t, e, n, i) {
          this.codeLoadingTime = t, this.activateCallTime = e, this.activateResolvedTime = n, this.activationReason = i;
        }
      }, nCf = class {
        constructor(t, e) {
          this.description = t, this.value = e;
        }
      };
    }
  });
function iCf(t) {
  const e = t.replaceAll("\\", "/").replace(/^\/+/, "");
  if (!(e.length === 0 || e.split("/").some(n => n === ".."))) return e;
}
function jYk(t, e) {
  const n = iCf(t);
  if (!n) return;
  const i = n.lastIndexOf("/"),
    r = i === -1 ? n : n.slice(i + 1);
  return {
    index: e,
    relativePath: n,
    label: r,
    relativePathLowercase: n.toLowerCase(),
    labelLowercase: r.toLowerCase()
  };
}
function rCf(t, e, n, i) {
  for (let r = n; r < i; r++) {
    const s = jYk(e[r], r);
    s && t.push(s);
  }
  return t;
}
function sCf(t, e, n) {
  for (let i = n; i < e.length; i++) {
    const r = e[i].relativePath;
    for (let s = r.lastIndexOf("/"); s > 0; s = r.lastIndexOf("/", s - 1)) {
      const o = r.slice(0, s);
      if (t.has(o)) break;
      t.add(o);
    }
  }
  return t;
}
function $Yk(t) {
  return t.replaceAll("\\", "/").replace(/^\/+|\/+$/g, "");
}
function oCf(t) {
  if (t.expectContiguousMatch && !t.originalLowercase.slice(1, -1).includes('"')) {
    const e = umd(t.originalLowercase.slice(1, -1).trim()).trim().replaceAll("\\", "/");
    return e ? [{
      value: e,
      contiguous: !0
    }] : [];
  }
  return (t.values ?? [t]).map(e => ({
    value: e.normalizedLowercase.replaceAll("\\", "/"),
    contiguous: e.expectContiguousMatch
  })).filter(e => e.value.length > 0);
}
function HYk(t, e) {
  let n = 0;
  for (const i of e) {
    const r = t.labelLowercase.indexOf(i.value);
    if (r >= 0) {
      n += (r === 0 ? 4e6 : 3e6) - r * 100 - t.label.length;
      continue;
    }
    const s = t.relativePathLowercase.indexOf(i.value);
    if (s >= 0) {
      n += 2e6 - s * 10 - t.relativePath.length;
      continue;
    }
    if (!i.contiguous && IMo(t.labelLowercase, i.value)) {
      n += 1e6 - t.label.length;
      continue;
    }
    return;
  }
  return n;
}
function WYk(t, e) {
  return t.value.startsWith(e.value) && (t.contiguous || !e.contiguous);
}
function aCf(t, e) {
  return t.length >= e.length && e.every((n, i) => WYk(t[i], n));
}
function lCf(t, e) {
  return t.score !== e.score ? e.score - t.score : t.item.index - e.item.index;
}
function cCf(t, e, n) {
  return t.length < n || lCf(e, t[n - 1]) < 0;
}
function GYk(t, e, n) {
  if (!cCf(t, e, n)) return;
  let i = 0,
    r = t.length;
  for (; i < r;) {
    const s = i + r >>> 1;
    lCf(e, t[s]) < 0 ? r = s : i = s + 1;
  }
  t.splice(i, 0, e), t.length > n && t.pop();
}
function qYk(t) {
  return qB(t.trim().replace(/^@/, ""));
}
function Mpl(t) {
  return {
    relativePath: t.relativePath,
    label: t.label,
    description: t.relativePath.length > t.label.length ? t.relativePath.slice(0, -(t.label.length + 1)) : void 0
  };
}
function uCf(t, e) {
  return t.retryAfter !== void 0 && Date.now() < t.retryAfter && (t.requestedBy === "query" || e === "prewarm");
}
function dCf(t) {
  const e = {
    index: "index" in t ? t.index : void 0,
    fresh: t.kind === "ready",
    failed: (t.kind === "failed" || t.kind === "stale") && t.requestedBy === "query"
  };
  return hCf(e, Pcs) ? Pcs : e;
}
function hCf(t, e) {
  return t.index === e.index && t.fresh === e.fresh && t.failed === e.failed;
}