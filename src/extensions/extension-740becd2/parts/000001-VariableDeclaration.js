var Pj = Object.create;
var Vp = Object.defineProperty;
var TP = Object.getOwnPropertyDescriptor;
var Cj = Object.getOwnPropertyNames;
var xj = Object.getPrototypeOf,
  Dj = Object.prototype.hasOwnProperty;
var Cc = (r, e) => () => (r && (e = r(r = 0)), e);
var y = (r, e) => () => (e || r((e = {
    exports: {}
  }).exports, e), e.exports),
  $P = (r, e) => {
    for (var t in e) Vp(r, t, {
      get: e[t],
      enumerable: !0
    });
  },
  kP = (r, e, t, n) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of Cj(e)) !Dj.call(r, i) && i !== t && Vp(r, i, {
      get: () => e[i],
      enumerable: !(n = TP(e, i)) || n.enumerable
    });
    return r;
  };
var g = (r, e, t) => (t = r != null ? Pj(xj(r)) : {}, kP(e || !r || !r.__esModule ? Vp(t, "default", {
    value: r,
    enumerable: !0
  }) : t, r)),
  Lj = r => kP(Vp({}, "__esModule", {
    value: !0
  }), r),
  I = (r, e, t, n) => {
    for (var i = n > 1 ? void 0 : n ? TP(e, t) : e, o = r.length - 1, s; o >= 0; o--) (s = r[o]) && (i = (n ? s(e, t, i) : s(i)) || i);
    return n && i && Vp(e, t, i), i;
  },
  m = (r, e) => (t, n) => e(t, n, r);
var ie = y((Aie, NP) => {
  "use strict";

  var gI = Object.defineProperty,
    Tj = Object.getOwnPropertyDescriptor,
    $j = Object.getOwnPropertyNames,
    kj = Object.prototype.hasOwnProperty,
    Rj = (r, e) => {
      for (var t in e) gI(r, t, {
        get: e[t],
        enumerable: !0
      });
    },
    Mj = (r, e, t, n) => {
      if (e && typeof e == "object" || typeof e == "function") for (let i of $j(e)) !kj.call(r, i) && i !== t && gI(r, i, {
        get: () => e[i],
        enumerable: !(n = Tj(e, i)) || n.enumerable
      });
      return r;
    },
    Oj = r => Mj(gI({}, "__esModule", {
      value: !0
    }), r),
    MP = {};
  Rj(MP, {
    config: () => Wj,
    t: () => OP
  });
  NP.exports = Oj(MP);
  var Nj = require("fs"),
    Fj = require("fs/promises");
  async function Bj(r) {
    if (r.protocol === "file:") return await (0, Fj.readFile)(r, "utf8");
    if (r.protocol === "http:" || r.protocol === "https:") {
      let e = await fetch(r.toString(), {
        headers: {
          "Accept-Encoding": "gzip, deflate",
          Accept: "application/json"
        },
        redirect: "follow"
      });
      if (!e.ok) {
        let n = `Unexpected ${e.status} response while trying to read ${r}`;
        try {
          n += `: ${await e.text()}`;
        } catch {}
        throw new Error(n);
      }
      return await e.text();
    }
    throw new Error("Unsupported protocol");
  }
  function Uj(r) {
    return (0, Nj.readFileSync)(r, "utf8");
  }
  var qp;
  function Wj(r) {
    if ("contents" in r) {
      typeof r.contents == "string" ? qp = JSON.parse(r.contents) : qp = r.contents;
      return;
    }
    if ("fsPath" in r) {
      let e = Uj(r.fsPath),
        t = JSON.parse(e);
      qp = RP(t) ? t.contents.bundle : t;
      return;
    }
    if (r.uri) {
      let e = r.uri;
      return typeof r.uri == "string" && (e = new URL(r.uri)), new Promise((t, n) => {
        Bj(e).then(i => {
          try {
            let o = JSON.parse(i);
            qp = RP(o) ? o.contents.bundle : o, t();
          } catch (o) {
            n(o);
          }
        }).catch(i => {
          n(i);
        });
      });
    }
  }
  function OP(...r) {
    let e = r[0],
      t,
      n,
      i;
    if (typeof e == "string") t = e, n = e, r.splice(0, 1), i = !r || typeof r[0] != "object" ? r : r[0];else if (e instanceof Array) {
      let s = r.slice(1);
      if (e.length !== s.length + 1) throw new Error("expected a string as the first argument to l10n.t");
      let a = e[0];
      for (let c = 1; c < e.length; c++) a += `{${c - 1}}` + e[c];
      return OP(a, ...s);
    } else n = e.message, t = n, e.comment && e.comment.length > 0 && (t += `/${Array.isArray(e.comment) ? e.comment.join("") : e.comment}`), i = e.args ?? {};
    let o = qp?.[t];
    return o ? typeof o == "string" ? wh(o, i) : o.comment ? wh(o.message, i) : wh(n, i) : wh(n, i);
  }
  var jj = /{([^}]+)}/g;
  function wh(r, e) {
    return Object.keys(e).length === 0 ? r : r.replace(jj, (t, n) => e[n] ?? t);
  }
  function RP(r) {
    return typeof r?.contents?.bundle == "object" && typeof r?.version == "string";
  }
});
var oo = y(Zt => {
  "use strict";

  Object.defineProperty(Zt, "__esModule", {
    value: !0
  });
  Zt.findWindowsCandidates = Zt.sort = Zt.preferredEdgePath = Zt.preferredFirefoxPath = Zt.preferredChromePath = Zt.escapeRegexSpecialChars = Zt.canAccess = void 0;
  var Zj = require("path");
  async function zp({
    access: r
  }, e) {
    if (!e) return !1;
    try {
      return await r(e), !0;
    } catch {
      return !1;
    }
  }
  Zt.canAccess = zp;
  var eV = "/\\.?*()^${}|[]+";
  function tV(r, e) {
    let t = eV.split("").filter(i => !e || e.indexOf(i) < 0).join("").replace(/[\\\]]/g, "\\$&"),
      n = new RegExp(`[${t}]`, "g");
    return r.replace(n, "\\$&");
  }
  Zt.escapeRegexSpecialChars = tV;
  async function rV(r, e) {
    if (await zp(r, e.CHROME_PATH)) return e.CHROME_PATH;
  }
  Zt.preferredChromePath = rV;
  async function nV(r, e) {
    if (await zp(r, e.FIREFOX_PATH)) return e.FIREFOX_PATH;
  }
  Zt.preferredFirefoxPath = nV;
  async function iV(r, e) {
    if (await zp(r, e.EDGE_PATH)) return e.EDGE_PATH;
  }
  Zt.preferredEdgePath = iV;
  function oV(r, e) {
    return [...r].filter(n => !!n).map(n => {
      let i = e.find(o => o.regex.test(n));
      return i ? {
        path: n,
        weight: i.weight,
        quality: i.quality
      } : {
        path: n,
        weight: 10,
        quality: "dev"
      };
    }).sort((n, i) => i.weight - n.weight).map(n => ({
      path: n.path,
      quality: n.quality
    }));
  }
  Zt.sort = oV;
  async function sV(r, e, t) {
    let n = [r.LOCALAPPDATA, r.PROGRAMFILES, r["PROGRAMFILES(X86)"]].filter(o => !!o),
      i = [];
    for (let o of n) for (let s of t) {
      let a = Zj.win32.join(o, s.name);
      i.push(zp(e, a).then(c => c ? {
        path: a,
        quality: s.type
      } : void 0));
    }
    return (await Promise.all(i)).filter(o => !!o);
  }
  Zt.findWindowsCandidates = sV;
});
var Rh = y(kh => {
  "use strict";

  Object.defineProperty(kh, "__esModule", {
    value: !0
  });
  kh.DarwinFinderBase = void 0;
  var aV = require("path"),
    cV = require("fs"),
    DI = oo(),
    zP = /( \(0x[a-f0-9]+\))/,
    LI = class {
      constructor(e = process.env, t = cV.promises, n = n) {
        this.env = e, this.fs = t, this.execa = n, this.lsRegisterCommand = "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/LaunchServices.framework/Versions/A/Support/lsregister -dump", this.wellKnownPaths = [];
      }
      async findWhere(e) {
        for (let t of this.wellKnownPaths) if (e(t) && (await (0, DI.canAccess)(this.fs, t.path))) return t;
        return (await this.findAll()).find(e);
      }
      findAll() {
        var e;
        return (e = this.foundAll) !== null && e !== void 0 || (this.foundAll = this.findAllInner()), this.foundAll;
      }
      async findLaunchRegisteredApps(e, t, n) {
        let {
            stdout: i
          } = await this.execa.command(`${this.lsRegisterCommand} | awk 'tolower($0) ~ /${e.toLowerCase()}${zP.source}?$/ { $1=""; print $0 }'`, {
            shell: !0,
            stdio: "pipe"
          }),
          o = [...t, ...i.split(`
`).map(c => c.trim().replace(zP, ""))].filter(c => !!c),
          s = this.getPreferredPath();
        s && o.push(s);
        let a = new Set();
        for (let c of o) for (let u of n) {
          let l = aV.posix.join(c.trim(), u);
          try {
            await this.fs.access(l), a.add(l);
          } catch {}
        }
        return a;
      }
      createPriorities(e) {
        let t = this.env.HOME && (0, DI.escapeRegexSpecialChars)(this.env.HOME),
          n = this.getPreferredPath(),
          i = e.reduce((o, s) => [...o, {
            regex: new RegExp(`^/Applications/.*${s.name}`),
            weight: s.weight + 100,
            quality: s.quality
          }, {
            regex: new RegExp(`^${t}/Applications/.*${s.name}`),
            weight: s.weight,
            quality: s.quality
          }, {
            regex: new RegExp(`^/Volumes/.*${s.name}`),
            weight: s.weight - 100,
            quality: s.quality
          }], []);
        return n && i.unshift({
          regex: new RegExp((0, DI.escapeRegexSpecialChars)(n)),
          weight: 151,
          quality: "custom"
        }), i;
      }
    };
  kh.DarwinFinderBase = LI;
});
var JP = y(Mh => {
  "use strict";

  Object.defineProperty(Mh, "__esModule", {
    value: !0
  });
  Mh.DarwinChromeBrowserFinder = void 0;
  var uV = oo(),
    lV = Rh(),
    TI = class extends lV.DarwinFinderBase {
      constructor() {
        super(...arguments), this.wellKnownPaths = [{
          path: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          quality: "stable"
        }, {
          path: "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
          quality: "canary"
        }, {
          path: "/Applications/Google Chrome Beta.app/Contents/MacOS/Google Chrome Beta",
          quality: "beta"
        }, {
          path: "/Applications/Google Chrome Dev.app/Contents/MacOS/Google Chrome Dev",
          quality: "dev"
        }];
      }
      async findAllInner() {
        let e = ["/Contents/MacOS/Google Chrome Canary", "/Contents/MacOS/Google Chrome Beta", "/Contents/MacOS/Google Chrome Dev", "/Contents/MacOS/Google Chrome"],
          t = ["/Applications/Google Chrome.app", "/Applications/Google Chrome Canary.app"],
          n = await this.findLaunchRegisteredApps("google chrome[A-Za-z() ]*.app", t, e);
        return (0, uV.sort)(n, this.createPriorities([{
          name: "Chrome.app",
          weight: 0,
          quality: "stable"
        }, {
          name: "Chrome Canary.app",
          weight: 1,
          quality: "canary"
        }, {
          name: "Chrome Beta.app",
          weight: 2,
          quality: "beta"
        }, {
          name: "Chrome Dev.app",
          weight: 3,
          quality: "dev"
        }]));
      }
      getPreferredPath() {
        return this.env.CHROME_PATH;
      }
    };
  Mh.DarwinChromeBrowserFinder = TI;
});
var YP = y(Oh => {
  "use strict";

  Object.defineProperty(Oh, "__esModule", {
    value: !0
  });
  Oh.DarwinEdgeBrowserFinder = void 0;
  var pV = oo(),
    dV = Rh(),
    $I = class extends dV.DarwinFinderBase {
      constructor() {
        super(...arguments), this.wellKnownPaths = [{
          path: "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
          quality: "stable"
        }, {
          path: "/Applications/Microsoft Edge Canary.app/Contents/MacOS/Microsoft Edge Canary",
          quality: "canary"
        }, {
          path: "/Applications/Microsoft Edge Beta.app/Contents/MacOS/Microsoft Edge Beta",
          quality: "beta"
        }, {
          path: "/Applications/Microsoft Edge Dev.app/Contents/MacOS/Microsoft Edge Dev",
          quality: "dev"
        }];
      }
      async findAllInner() {
        let e = ["/Contents/MacOS/Microsoft Edge Canary", "/Contents/MacOS/Microsoft Edge Beta", "/Contents/MacOS/Microsoft Edge Dev", "/Contents/MacOS/Microsoft Edge"],
          t = ["/Applications/Microsoft Edge.app"],
          n = await this.findLaunchRegisteredApps("Microsoft Edge[A-Za-z ]*.app", t, e);
        return (0, pV.sort)(n, this.createPriorities([{
          name: "Microsoft Edge.app",
          weight: 0,
          quality: "stable"
        }, {
          name: "Microsoft Edge Canary.app",
          weight: 1,
          quality: "canary"
        }, {
          name: "Microsoft Edge Beta.app",
          weight: 2,
          quality: "beta"
        }, {
          name: "Microsoft Edge Dev.app",
          weight: 3,
          quality: "dev"
        }]));
      }
      getPreferredPath() {
        return this.env.EDGE_PATH;
      }
    };
  Oh.DarwinEdgeBrowserFinder = $I;
});
var QP = y(Nh => {
  "use strict";

  Object.defineProperty(Nh, "__esModule", {
    value: !0
  });
  Nh.DarwinFirefoxBrowserFinder = void 0;
  var fV = oo(),
    hV = Rh(),
    kI = class extends hV.DarwinFinderBase {
      constructor() {
        super(...arguments), this.wellKnownPaths = [{
          path: "/Applications/Firefox.app/Contents/MacOS/firefox",
          quality: "stable"
        }, {
          path: "/Applications/Firefox Developer Edition.app/Contents/MacOS/firefox",
          quality: "dev"
        }, {
          path: "/Applications/Firefox Nightly.app/Contents/MacOS/firefox",
          quality: "canary"
        }];
      }
      async findAllInner() {
        let e = ["/Contents/MacOS/firefox"],
          t = ["/Applications/Firefox.app"],
          n = await this.findLaunchRegisteredApps("Firefox[A-Za-z ]*.app", t, e);
        return (0, fV.sort)(n, this.createPriorities([{
          name: "Firefox.app",
          weight: 0,
          quality: "stable"
        }, {
          name: "Firefox Nightly.app",
          weight: 1,
          quality: "canary"
        }, {
          name: "Firefox Developer Edition.app",
          weight: 2,
          quality: "dev"
        }]));
      }
      getPreferredPath() {
        return this.env.FIREFOX_PATH;
      }
    };
  Nh.DarwinFirefoxBrowserFinder = kI;
});
var Bh = y(Fh => {
  "use strict";

  Object.defineProperty(Fh, "__esModule", {
    value: !0
  });
  Fh.LinuxChromeBrowserFinder = void 0;
  var mV = require("path"),
    Tc = oo(),
    RI = require("child_process"),
    HV = require("os"),
    gV = require("fs"),
    ZP = /\r?\n/,
    MI = class {
      constructor(e = process.env, t = gV.promises) {
        this.env = e, this.fs = t, this.pathEnvironmentVar = "CHROME_PATH", this.priorities = [{
          regex: /chrome-wrapper$/,
          weight: 54,
          quality: "custom"
        }, {
          regex: /google-chrome-dev$/,
          weight: 53,
          quality: "dev"
        }, {
          regex: /google-chrome-canary$/,
          weight: 52,
          quality: "canary"
        }, {
          regex: /google-chrome-unstable$/,
          weight: 51,
          quality: "canary"
        }, {
          regex: /google-chrome-canary$/,
          weight: 51,
          quality: "canary"
        }, {
          regex: /google-chrome-stable$/,
          weight: 50,
          quality: "stable"
        }, {
          regex: /(google-)?chrome$/,
          weight: 49,
          quality: "stable"
        }, {
          regex: /chromium-browser$/,
          weight: 48,
          quality: "custom"
        }, {
          regex: /chromium$/,
          weight: 47,
          quality: "custom"
        }], this.executablesOnPath = ["google-chrome-unstable", "google-chrome-dev", "google-chrome-beta", "google-chrome-canary", "google-chrome-stable", "google-chrome", "chromium-browser", "chromium"];
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = new Set(),
          t = this.env[this.pathEnvironmentVar];
        t && (await (0, Tc.canAccess)(this.fs, t)) && e.add(t), [mV.posix.join((0, HV.homedir)(), ".local/share/applications/"), "/usr/share/applications/", "/usr/bin", "/opt/google"].forEach(s => {
          for (let a in this.findChromeExecutables(s)) e.add(a);
        }), await Promise.all(this.executablesOnPath.map(async s => {
          try {
            let a = (0, RI.execFileSync)("which", [s], {
              stdio: "pipe"
            }).toString().split(ZP)[0];
            (await (0, Tc.canAccess)(this.fs, a)) && e.add(a);
          } catch {}
        }));
        let o = t ? [{
          regex: new RegExp((0, Tc.escapeRegexSpecialChars)(t)),
          weight: 101,
          quality: "custom"
        }].concat(this.priorities) : this.priorities;
        return (0, Tc.sort)(e, o);
      }
      async findChromeExecutables(e) {
        let t = /(^[^ ]+).*/,
          n = `^Exec=/.*/(${this.executablesOnPath.join("|")})-.*`,
          i = [];
        if (await (0, Tc.canAccess)(this.fs, e)) {
          let o;
          try {
            o = (0, RI.execSync)(`grep -ERI "${n}" ${e} | awk -F '=' '{print $2}'`);
          } catch {
            o = (0, RI.execSync)(`grep -Er "${n}" ${e} | awk -F '=' '{print $2}'`);
          }
          let s = o.toString().split(ZP).map(a => a.replace(t, "$1"));
          await Promise.all(s.map(async a => {
            (await (0, Tc.canAccess)(this.fs, a)) && i.push(a);
          }));
        }
        return i;
      }
    };
  Fh.LinuxChromeBrowserFinder = MI;
});
var eC = y(Uh => {
  "use strict";

  Object.defineProperty(Uh, "__esModule", {
    value: !0
  });
  Uh.LinuxEdgeBrowserFinder = void 0;
  var yV = Bh(),
    OI = class extends yV.LinuxChromeBrowserFinder {
      constructor() {
        super(...arguments), this.pathEnvironmentVar = "EDGE_PATH", this.executablesOnPath = ["microsoft-edge-dev", "microsoft-edge-beta", "microsoft-edge-stable", "microsoft-edge"], this.priorities = [{
          regex: /microsoft-edge\-wrapper$/,
          weight: 52,
          quality: "custom"
        }, {
          regex: /microsoft-edge\-dev$/,
          weight: 51,
          quality: "dev"
        }, {
          regex: /microsoft-edge\-beta$/,
          weight: 51,
          quality: "beta"
        }, {
          regex: /microsoft-edge\-stable$/,
          weight: 50,
          quality: "stable"
        }, {
          regex: /microsoft-edge$/,
          weight: 49,
          quality: "stable"
        }];
      }
    };
  Uh.LinuxEdgeBrowserFinder = OI;
});
var tC = y(Wh => {
  "use strict";

  Object.defineProperty(Wh, "__esModule", {
    value: !0
  });
  Wh.LinuxFirefoxBrowserFinder = void 0;
  var bV = Bh(),
    NI = class extends bV.LinuxChromeBrowserFinder {
      constructor() {
        super(...arguments), this.pathEnvironmentVar = "FIREFOX_PATH", this.executablesOnPath = ["firefox-aurora", "firefox-dev", "firefox-developer", "firefox-trunk", "firefox-nightly", "firefox"], this.priorities = [{
          regex: /firefox\-aurora$/,
          weight: 51,
          quality: "dev"
        }, {
          regex: /firefox\-dev$/,
          weight: 51,
          quality: "dev"
        }, {
          regex: /firefox\-developer$/,
          weight: 51,
          quality: "dev"
        }, {
          regex: /firefox\-trunk'$/,
          weight: 50,
          quality: "canary"
        }, {
          regex: /firefox\-nightly'$/,
          weight: 50,
          quality: "canary"
        }, {
          regex: /firefox$/,
          weight: 49,
          quality: "stable"
        }];
      }
    };
  Wh.LinuxFirefoxBrowserFinder = NI;
});
var nC = y(jh => {
  "use strict";

  Object.defineProperty(jh, "__esModule", {
    value: !0
  });
  jh.WindowsChromeBrowserFinder = void 0;
  var vV = require("path"),
    rC = oo(),
    IV = require("fs"),
    FI = class {
      constructor(e = process.env, t = IV.promises) {
        this.env = e, this.fs = t;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = vV.win32.sep,
          t = [{
            name: `${e}Google${e}Chrome Dev${e}Application${e}chrome.exe`,
            type: "dev"
          }, {
            name: `${e}Google${e}Chrome SxS${e}Application${e}chrome.exe`,
            type: "canary"
          }, {
            name: `${e}Google${e}Chrome Beta${e}Application${e}chrome.exe`,
            type: "beta"
          }, {
            name: `${e}Google${e}Chrome${e}Application${e}chrome.exe`,
            type: "stable"
          }],
          n = await (0, rC.findWindowsCandidates)(this.env, this.fs, t),
          i = await (0, rC.preferredChromePath)(this.fs, this.env);
        return i && n.unshift({
          path: i,
          quality: "custom"
        }), n;
      }
    };
  jh.WindowsChromeBrowserFinder = FI;
});
var oC = y(Vh => {
  "use strict";

  Object.defineProperty(Vh, "__esModule", {
    value: !0
  });
  Vh.WindowsEdgeBrowserFinder = void 0;
  var er = require("path"),
    wV = require("fs"),
    iC = oo(),
    BI = class {
      constructor(e = process.env, t = wV.promises) {
        this.env = e, this.fs = t;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = [{
            name: `${er.sep}Microsoft${er.sep}Edge SxS${er.sep}Application${er.sep}msedge.exe`,
            type: "canary"
          }, {
            name: `${er.sep}Microsoft${er.sep}Edge Dev${er.sep}Application${er.sep}msedge.exe`,
            type: "dev"
          }, {
            name: `${er.sep}Microsoft${er.sep}Edge Beta${er.sep}Application${er.sep}msedge.exe`,
            type: "beta"
          }, {
            name: `${er.sep}Microsoft${er.sep}Edge${er.sep}Application${er.sep}msedge.exe`,
            type: "stable"
          }],
          t = await (0, iC.findWindowsCandidates)(this.env, this.fs, e),
          n = await (0, iC.preferredEdgePath)(this.fs, this.env);
        return n && t.unshift({
          path: n,
          quality: "custom"
        }), t;
      }
    };
  Vh.WindowsEdgeBrowserFinder = BI;
});
var aC = y(qh => {
  "use strict";

  Object.defineProperty(qh, "__esModule", {
    value: !0
  });
  qh.WindowsFirefoxBrowserFinder = void 0;
  var AV = require("path"),
    sC = oo(),
    _V = require("fs"),
    UI = class {
      constructor(e = process.env, t = _V.promises) {
        this.env = e, this.fs = t;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = AV.win32.sep,
          t = [{
            name: `${e}Firefox Developer Edition${e}firefox.exe`,
            type: "dev"
          }, {
            name: `${e}Firefox Nightly${e}firefox.exe`,
            type: "canary"
          }, {
            name: `${e}Mozilla Firefox${e}firefox.exe`,
            type: "stable"
          }],
          n = await (0, sC.findWindowsCandidates)(this.env, this.fs, t),
          i = await (0, sC.preferredFirefoxPath)(this.fs, this.env);
        return i && n.unshift({
          path: i,
          quality: "custom"
        }), n;
      }
    };
  qh.WindowsFirefoxBrowserFinder = UI;
});
var WI = y(Or => {
  "use strict";

  Object.defineProperty(Or, "__esModule", {
    value: !0
  });
  Or.FirefoxBrowserFinder = Or.EdgeBrowserFinder = Or.ChromeBrowserFinder = Or.isQuality = Or.allQualities = void 0;
  var SV = JP(),
    EV = YP(),
    PV = QP(),
    CV = Bh(),
    xV = eC(),
    DV = tC(),
    LV = nC(),
    TV = oC(),
    $V = aC(),
    kV = {
      canary: null,
      stable: null,
      beta: null,
      dev: null,
      custom: null
    };
  Or.allQualities = new Set(Object.keys(kV));
  var RV = r => Or.allQualities.has(r);
  Or.isQuality = RV;
  Or.ChromeBrowserFinder = process.platform === "win32" ? LV.WindowsChromeBrowserFinder : process.platform === "darwin" ? SV.DarwinChromeBrowserFinder : CV.LinuxChromeBrowserFinder;
  Or.EdgeBrowserFinder = process.platform === "win32" ? TV.WindowsEdgeBrowserFinder : process.platform === "darwin" ? EV.DarwinEdgeBrowserFinder : xV.LinuxEdgeBrowserFinder;
  Or.FirefoxBrowserFinder = process.platform === "win32" ? $V.WindowsFirefoxBrowserFinder : process.platform === "darwin" ? PV.DarwinFirefoxBrowserFinder : DV.LinuxFirefoxBrowserFinder;
});
var dC = y((Wie, pC) => {
  pC.exports = lC;
  lC.sync = OV;
  var cC = require("fs");
  function MV(r, e) {
    var t = e.pathExt !== void 0 ? e.pathExt : process.env.PATHEXT;
    if (!t || (t = t.split(";"), t.indexOf("") !== -1)) return !0;
    for (var n = 0; n < t.length; n++) {
      var i = t[n].toLowerCase();
      if (i && r.substr(-i.length).toLowerCase() === i) return !0;
    }
    return !1;
  }
  function uC(r, e, t) {
    return !r.isSymbolicLink() && !r.isFile() ? !1 : MV(e, t);
  }
  function lC(r, e, t) {
    cC.stat(r, function (n, i) {
      t(n, n ? !1 : uC(i, r, e));
    });
  }
  function OV(r, e) {
    return uC(cC.statSync(r), r, e);
  }
});
var gC = y((jie, HC) => {
  HC.exports = hC;
  hC.sync = NV;
  var fC = require("fs");
  function hC(r, e, t) {
    fC.stat(r, function (n, i) {
      t(n, n ? !1 : mC(i, e));
    });
  }
  function NV(r, e) {
    return mC(fC.statSync(r), e);
  }
  function mC(r, e) {
    return r.isFile() && FV(r, e);
  }
  function FV(r, e) {
    var t = r.mode,
      n = r.uid,
      i = r.gid,
      o = e.uid !== void 0 ? e.uid : process.getuid && process.getuid(),
      s = e.gid !== void 0 ? e.gid : process.getgid && process.getgid(),
      a = parseInt("100", 8),
      c = parseInt("010", 8),
      u = parseInt("001", 8),
      l = a | c,
      p = t & u || t & c && i === s || t & a && n === o || t & l && o === 0;
    return p;
  }
});
var bC = y((qie, yC) => {
  var Vie = require("fs"),
    Gh;
  process.platform === "win32" || global.TESTING_WINDOWS ? Gh = dC() : Gh = gC();
  yC.exports = jI;
  jI.sync = BV;
  function jI(r, e, t) {
    if (typeof e == "function" && (t = e, e = {}), !t) {
      if (typeof Promise != "function") throw new TypeError("callback not provided");
      return new Promise(function (n, i) {
        jI(r, e || {}, function (o, s) {
          o ? i(o) : n(s);
        });
      });
    }
    Gh(r, e || {}, function (n, i) {
      n && (n.code === "EACCES" || e && e.ignoreErrors) && (n = null, i = !1), t(n, i);
    });
  }
  function BV(r, e) {
    try {
      return Gh.sync(r, e || {});
    } catch (t) {
      if (e && e.ignoreErrors || t.code === "EACCES") return !1;
      throw t;
    }
  }
});
var EC = y((Gie, SC) => {
  var $c = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
    vC = require("path"),
    UV = $c ? ";" : ":",
    IC = bC(),
    wC = r => Object.assign(new Error(`not found: ${r}`), {
      code: "ENOENT"
    }),
    AC = (r, e) => {
      let t = e.colon || UV,
        n = r.match(/\//) || $c && r.match(/\\/) ? [""] : [...($c ? [process.cwd()] : []), ...(e.path || process.env.PATH || "").split(t)],
        i = $c ? e.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
        o = $c ? i.split(t) : [""];
      return $c && r.indexOf(".") !== -1 && o[0] !== "" && o.unshift(""), {
        pathEnv: n,
        pathExt: o,
        pathExtExe: i
      };
    },
    _C = (r, e, t) => {
      typeof e == "function" && (t = e, e = {}), e || (e = {});
      let {
          pathEnv: n,
          pathExt: i,
          pathExtExe: o
        } = AC(r, e),
        s = [],
        a = u => new Promise((l, p) => {
          if (u === n.length) return e.all && s.length ? l(s) : p(wC(r));
          let d = n[u],
            f = /^".*"$/.test(d) ? d.slice(1, -1) : d,
            h = vC.join(f, r),
            H = !f && /^\.[\\\/]/.test(r) ? r.slice(0, 2) + h : h;
          l(c(H, u, 0));
        }),
        c = (u, l, p) => new Promise((d, f) => {
          if (p === i.length) return d(a(l + 1));
          let h = i[p];
          IC(u + h, {
            pathExt: o
          }, (H, b) => {
            if (!H && b) if (e.all) s.push(u + h);else return d(u + h);
            return d(c(u, l, p + 1));
          });
        });
      return t ? a(0).then(u => t(null, u), t) : a(0);
    },
    WV = (r, e) => {
      e = e || {};
      let {
          pathEnv: t,
          pathExt: n,
          pathExtExe: i
        } = AC(r, e),
        o = [];
      for (let s = 0; s < t.length; s++) {
        let a = t[s],
          c = /^".*"$/.test(a) ? a.slice(1, -1) : a,
          u = vC.join(c, r),
          l = !c && /^\.[\\\/]/.test(r) ? r.slice(0, 2) + u : u;
        for (let p = 0; p < n.length; p++) {
          let d = l + n[p];
          try {
            if (IC.sync(d, {
              pathExt: i
            })) if (e.all) o.push(d);else return d;
          } catch {}
        }
      }
      if (e.all && o.length) return o;
      if (e.nothrow) return null;
      throw wC(r);
    };
  SC.exports = _C;
  _C.sync = WV;
});
var CC = y((Kie, VI) => {
  "use strict";

  var PC = (r = {}) => {
    let e = r.env || process.env;
    return (r.platform || process.platform) !== "win32" ? "PATH" : Object.keys(e).reverse().find(n => n.toUpperCase() === "PATH") || "Path";
  };
  VI.exports = PC;
  VI.exports.default = PC;
});
var TC = y((Xie, LC) => {
  "use strict";

  var xC = require("path"),
    jV = EC(),
    VV = CC();
  function DC(r, e) {
    let t = r.options.env || process.env,
      n = process.cwd(),
      i = r.options.cwd != null,
      o = i && process.chdir !== void 0 && !process.chdir.disabled;
    if (o) try {
      process.chdir(r.options.cwd);
    } catch {}
    let s;
    try {
      s = jV.sync(r.command, {
        path: t[VV({
          env: t
        })],
        pathExt: e ? xC.delimiter : void 0
      });
    } catch {} finally {
      o && process.chdir(n);
    }
    return s && (s = xC.resolve(i ? r.options.cwd : "", s)), s;
  }
  function qV(r) {
    return DC(r) || DC(r, !0);
  }
  LC.exports = qV;
});
var $C = y((zie, GI) => {
  "use strict";

  var qI = /([()\][%!^"`<>&|;, *?])/g;
  function GV(r) {
    return r = r.replace(qI, "^$1"), r;
  }
  function KV(r, e) {
    return r = `${r}`, r = r.replace(/(\\*)"/g, '$1$1\\"'), r = r.replace(/(\\*)$/, "$1$1"), r = `"${r}"`, r = r.replace(qI, "^$1"), e && (r = r.replace(qI, "^$1")), r;
  }
  GI.exports.command = GV;
  GI.exports.argument = KV;
});
var RC = y((Jie, kC) => {
  "use strict";

  kC.exports = /^#!(.*)/;
});
var OC = y((Yie, MC) => {
  "use strict";

  var XV = RC();
  MC.exports = (r = "") => {
    let e = r.match(XV);
    if (!e) return null;
    let [t, n] = e[0].replace(/#! ?/, "").split(" "),
      i = t.split("/").pop();
    return i === "env" ? n : n ? `${i} ${n}` : i;
  };
});
var FC = y((Qie, NC) => {
  "use strict";

  var KI = require("fs"),
    zV = OC();
  function JV(r) {
    let t = Buffer.alloc(150),
      n;
    try {
      n = KI.openSync(r, "r"), KI.readSync(n, t, 0, 150, 0), KI.closeSync(n);
    } catch {}
    return zV(t.toString());
  }
  NC.exports = JV;
});
var jC = y((Zie, WC) => {
  "use strict";

  var YV = require("path"),
    BC = TC(),
    UC = $C(),
    QV = FC(),
    ZV = process.platform === "win32",
    eq = /\.(?:com|exe)$/i,
    tq = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
  function rq(r) {
    r.file = BC(r);
    let e = r.file && QV(r.file);
    return e ? (r.args.unshift(r.file), r.command = e, BC(r)) : r.file;
  }
  function nq(r) {
    if (!ZV) return r;
    let e = rq(r),
      t = !eq.test(e);
    if (r.options.forceShell || t) {
      let n = tq.test(e);
      r.command = YV.normalize(r.command), r.command = UC.command(r.command), r.args = r.args.map(o => UC.argument(o, n));
      let i = [r.command].concat(r.args).join(" ");
      r.args = ["/d", "/s", "/c", `"${i}"`], r.command = process.env.comspec || "cmd.exe", r.options.windowsVerbatimArguments = !0;
    }
    return r;
  }
  function iq(r, e, t) {
    e && !Array.isArray(e) && (t = e, e = null), e = e ? e.slice(0) : [], t = Object.assign({}, t);
    let n = {
      command: r,
      args: e,
      options: t,
      file: void 0,
      original: {
        command: r,
        args: e
      }
    };
    return t.shell ? n : nq(n);
  }
  WC.exports = iq;
});
var GC = y((eoe, qC) => {
  "use strict";

  var XI = process.platform === "win32";
  function zI(r, e) {
    return Object.assign(new Error(`${e} ${r.command} ENOENT`), {
      code: "ENOENT",
      errno: "ENOENT",
      syscall: `${e} ${r.command}`,
      path: r.command,
      spawnargs: r.args
    });
  }
  function oq(r, e) {
    if (!XI) return;
    let t = r.emit;
    r.emit = function (n, i) {
      if (n === "exit") {
        let o = VC(i, e, "spawn");
        if (o) return t.call(r, "error", o);
      }
      return t.apply(r, arguments);
    };
  }
  function VC(r, e) {
    return XI && r === 1 && !e.file ? zI(e.original, "spawn") : null;
  }
  function sq(r, e) {
    return XI && r === 1 && !e.file ? zI(e.original, "spawnSync") : null;
  }
  qC.exports = {
    hookChildProcess: oq,
    verifyENOENT: VC,
    verifyENOENTSync: sq,
    notFoundError: zI
  };
});
var zC = y((toe, kc) => {
  "use strict";

  var KC = require("child_process"),
    JI = jC(),
    YI = GC();
  function XC(r, e, t) {
    let n = JI(r, e, t),
      i = KC.spawn(n.command, n.args, n.options);
    return YI.hookChildProcess(i, n), i;
  }
  function aq(r, e, t) {
    let n = JI(r, e, t),
      i = KC.spawnSync(n.command, n.args, n.options);
    return i.error = i.error || YI.verifyENOENTSync(i.status, n), i;
  }
  kc.exports = XC;
  kc.exports.spawn = XC;
  kc.exports.sync = aq;
  kc.exports._parse = JI;
  kc.exports._enoent = YI;
});
var YC = y((roe, JC) => {
  "use strict";

  JC.exports = r => {
    let e = typeof r == "string" ? `
` : 10,
      t = typeof r == "string" ? "\r" : 13;
    return r[r.length - 1] === e && (r = r.slice(0, r.length - 1)), r[r.length - 1] === t && (r = r.slice(0, r.length - 1)), r;
  };
});
var ZC = y((noe, QI) => {
  "use strict";

  var QC = (r = {}) => {
    let e = r.env || process.env;
    return (r.platform || process.platform) !== "win32" ? "PATH" : Object.keys(e).reverse().find(n => n.toUpperCase() === "PATH") || "Path";
  };
  QI.exports = QC;
  QI.exports.default = QC;
});
var rx = y((ioe, Yp) => {
  "use strict";

  var Jp = require("path"),
    ex = ZC(),
    tx = r => {
      r = {
        cwd: process.cwd(),
        path: process.env[ex()],
        execPath: process.execPath,
        ...r
      };
      let e,
        t = Jp.resolve(r.cwd),
        n = [];
      for (; e !== t;) n.push(Jp.join(t, "node_modules/.bin")), e = t, t = Jp.resolve(t, "..");
      let i = Jp.resolve(r.cwd, r.execPath, "..");
      return n.push(i), n.concat(r.path).join(Jp.delimiter);
    };
  Yp.exports = tx;
  Yp.exports.default = tx;
  Yp.exports.env = r => {
    r = {
      env: process.env,
      ...r
    };
    let e = {
        ...r.env
      },
      t = ex({
        env: e
      });
    return r.path = e[t], e[t] = Yp.exports(r), e;
  };
});
var ix = y((ooe, ZI) => {
  "use strict";

  var nx = (r, e) => {
    for (let t of Reflect.ownKeys(e)) Object.defineProperty(r, t, Object.getOwnPropertyDescriptor(e, t));
    return r;
  };
  ZI.exports = nx;
  ZI.exports.default = nx;
});
var sx = y((soe, Xh) => {
  "use strict";

  var cq = ix(),
    Kh = new WeakMap(),
    ox = (r, e = {}) => {
      if (typeof r != "function") throw new TypeError("Expected a function");
      let t,
        n = 0,
        i = r.displayName || r.name || "<anonymous>",
        o = function (...s) {
          if (Kh.set(o, ++n), n === 1) t = r.apply(this, s), r = null;else if (e.throw === !0) throw new Error(`Function \`${i}\` can only be called once`);
          return t;
        };
      return cq(o, r), Kh.set(o, n), o;
    };
  Xh.exports = ox;
  Xh.exports.default = ox;
  Xh.exports.callCount = r => {
    if (!Kh.has(r)) throw new Error(`The given function \`${r.name}\` is not wrapped by the \`onetime\` package`);
    return Kh.get(r);
  };
});