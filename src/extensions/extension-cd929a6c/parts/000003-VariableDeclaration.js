var wn = f(ct => {
  "use strict";

  Object.defineProperty(ct, "__esModule", {
    value: !0
  });
  ct.DarwinChromeBrowserFinder = void 0;
  var dc = F(),
    hc = at(),
    hr = class extends hc.DarwinFinderBase {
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
          r = ["/Applications/Google Chrome.app", "/Applications/Google Chrome Canary.app"],
          s = await this.findLaunchRegisteredApps("google chrome[A-Za-z() ]*.app", r, e);
        return (0, dc.sort)(s, this.createPriorities([{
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
  ct.DarwinChromeBrowserFinder = hr;
});
var xn = f(lt => {
  "use strict";

  Object.defineProperty(lt, "__esModule", {
    value: !0
  });
  lt.DarwinEdgeBrowserFinder = void 0;
  var pc = F(),
    mc = at(),
    pr = class extends mc.DarwinFinderBase {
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
          r = ["/Applications/Microsoft Edge.app"],
          s = await this.findLaunchRegisteredApps("Microsoft Edge[A-Za-z ]*.app", r, e);
        return (0, pc.sort)(s, this.createPriorities([{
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
  lt.DarwinEdgeBrowserFinder = pr;
});
var Sn = f(ut => {
  "use strict";

  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.DarwinFirefoxBrowserFinder = void 0;
  var gc = F(),
    yc = at(),
    mr = class extends yc.DarwinFinderBase {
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
          r = ["/Applications/Firefox.app"],
          s = await this.findLaunchRegisteredApps("Firefox[A-Za-z ]*.app", r, e);
        return (0, gc.sort)(s, this.createPriorities([{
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
  ut.DarwinFirefoxBrowserFinder = mr;
});
var dt = f(ft => {
  "use strict";

  Object.defineProperty(ft, "__esModule", {
    value: !0
  });
  ft.LinuxChromeBrowserFinder = void 0;
  var _c = require("path"),
    ne = F(),
    gr = require("child_process"),
    wc = require("os"),
    xc = require("fs"),
    En = /\r?\n/,
    yr = class {
      constructor(e = process.env, r = xc.promises) {
        this.env = e, this.fs = r, this.pathEnvironmentVar = "CHROME_PATH", this.priorities = [{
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
          r = this.env[this.pathEnvironmentVar];
        r && (await (0, ne.canAccess)(this.fs, r)) && e.add(r), [_c.posix.join((0, wc.homedir)(), ".local/share/applications/"), "/usr/share/applications/", "/usr/bin", "/opt/google"].forEach(o => {
          for (let a in this.findChromeExecutables(o)) e.add(a);
        }), await Promise.all(this.executablesOnPath.map(async o => {
          try {
            let a = (0, gr.execFileSync)("which", [o], {
              stdio: "pipe"
            }).toString().split(En)[0];
            (await (0, ne.canAccess)(this.fs, a)) && e.add(a);
          } catch {}
        }));
        let i = r ? [{
          regex: new RegExp((0, ne.escapeRegexSpecialChars)(r)),
          weight: 101,
          quality: "custom"
        }].concat(this.priorities) : this.priorities;
        return (0, ne.sort)(e, i);
      }
      async findChromeExecutables(e) {
        let r = /(^[^ ]+).*/,
          s = `^Exec=/.*/(${this.executablesOnPath.join("|")})-.*`,
          n = [];
        if (await (0, ne.canAccess)(this.fs, e)) {
          let i;
          try {
            i = (0, gr.execSync)(`grep -ERI "${s}" ${e} | awk -F '=' '{print $2}'`);
          } catch {
            i = (0, gr.execSync)(`grep -Er "${s}" ${e} | awk -F '=' '{print $2}'`);
          }
          let o = i.toString().split(En).map(a => a.replace(r, "$1"));
          await Promise.all(o.map(async a => {
            (await (0, ne.canAccess)(this.fs, a)) && n.push(a);
          }));
        }
        return n;
      }
    };
  ft.LinuxChromeBrowserFinder = yr;
});
var vn = f(ht => {
  "use strict";

  Object.defineProperty(ht, "__esModule", {
    value: !0
  });
  ht.LinuxEdgeBrowserFinder = void 0;
  var Sc = dt(),
    _r = class extends Sc.LinuxChromeBrowserFinder {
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
  ht.LinuxEdgeBrowserFinder = _r;
});
var bn = f(pt => {
  "use strict";

  Object.defineProperty(pt, "__esModule", {
    value: !0
  });
  pt.LinuxFirefoxBrowserFinder = void 0;
  var Ec = dt(),
    wr = class extends Ec.LinuxChromeBrowserFinder {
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
  pt.LinuxFirefoxBrowserFinder = wr;
});
var Pn = f(mt => {
  "use strict";

  Object.defineProperty(mt, "__esModule", {
    value: !0
  });
  mt.WindowsChromeBrowserFinder = void 0;
  var vc = require("path"),
    Cn = F(),
    bc = require("fs"),
    xr = class {
      constructor(e = process.env, r = bc.promises) {
        this.env = e, this.fs = r;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = vc.win32.sep,
          r = [{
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
          s = await (0, Cn.findWindowsCandidates)(this.env, this.fs, r),
          n = await (0, Cn.preferredChromePath)(this.fs, this.env);
        return n && s.unshift({
          path: n,
          quality: "custom"
        }), s;
      }
    };
  mt.WindowsChromeBrowserFinder = xr;
});
var Tn = f(gt => {
  "use strict";

  Object.defineProperty(gt, "__esModule", {
    value: !0
  });
  gt.WindowsEdgeBrowserFinder = void 0;
  var b = require("path"),
    Cc = require("fs"),
    On = F(),
    Sr = class {
      constructor(e = process.env, r = Cc.promises) {
        this.env = e, this.fs = r;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = [{
            name: `${b.sep}Microsoft${b.sep}Edge SxS${b.sep}Application${b.sep}msedge.exe`,
            type: "canary"
          }, {
            name: `${b.sep}Microsoft${b.sep}Edge Dev${b.sep}Application${b.sep}msedge.exe`,
            type: "dev"
          }, {
            name: `${b.sep}Microsoft${b.sep}Edge Beta${b.sep}Application${b.sep}msedge.exe`,
            type: "beta"
          }, {
            name: `${b.sep}Microsoft${b.sep}Edge${b.sep}Application${b.sep}msedge.exe`,
            type: "stable"
          }],
          r = await (0, On.findWindowsCandidates)(this.env, this.fs, e),
          s = await (0, On.preferredEdgePath)(this.fs, this.env);
        return s && r.unshift({
          path: s,
          quality: "custom"
        }), r;
      }
    };
  gt.WindowsEdgeBrowserFinder = Sr;
});
var In = f(yt => {
  "use strict";

  Object.defineProperty(yt, "__esModule", {
    value: !0
  });
  yt.WindowsFirefoxBrowserFinder = void 0;
  var Pc = require("path"),
    kn = F(),
    Oc = require("fs"),
    Er = class {
      constructor(e = process.env, r = Oc.promises) {
        this.env = e, this.fs = r;
      }
      async findWhere(e) {
        return (await this.findAll()).find(e);
      }
      async findAll() {
        let e = Pc.win32.sep,
          r = [{
            name: `${e}Firefox Developer Edition${e}firefox.exe`,
            type: "dev"
          }, {
            name: `${e}Firefox Nightly${e}firefox.exe`,
            type: "canary"
          }, {
            name: `${e}Mozilla Firefox${e}firefox.exe`,
            type: "stable"
          }],
          s = await (0, kn.findWindowsCandidates)(this.env, this.fs, r),
          n = await (0, kn.preferredFirefoxPath)(this.fs, this.env);
        return n && s.unshift({
          path: n,
          quality: "custom"
        }), s;
      }
    };
  yt.WindowsFirefoxBrowserFinder = Er;
});
var An = f(O => {
  "use strict";

  Object.defineProperty(O, "__esModule", {
    value: !0
  });
  O.FirefoxBrowserFinder = O.EdgeBrowserFinder = O.ChromeBrowserFinder = O.isQuality = O.allQualities = void 0;
  var Tc = wn(),
    kc = xn(),
    Ic = Sn(),
    Ac = dt(),
    Lc = vn(),
    Rc = bn(),
    Bc = Pn(),
    qc = Tn(),
    Nc = In(),
    Mc = {
      canary: null,
      stable: null,
      beta: null,
      dev: null,
      custom: null
    };
  O.allQualities = new Set(Object.keys(Mc));
  var Fc = t => O.allQualities.has(t);
  O.isQuality = Fc;
  O.ChromeBrowserFinder = process.platform === "win32" ? Bc.WindowsChromeBrowserFinder : process.platform === "darwin" ? Tc.DarwinChromeBrowserFinder : Ac.LinuxChromeBrowserFinder;
  O.EdgeBrowserFinder = process.platform === "win32" ? qc.WindowsEdgeBrowserFinder : process.platform === "darwin" ? kc.DarwinEdgeBrowserFinder : Lc.LinuxEdgeBrowserFinder;
  O.FirefoxBrowserFinder = process.platform === "win32" ? Nc.WindowsFirefoxBrowserFinder : process.platform === "darwin" ? Ic.DarwinFirefoxBrowserFinder : Rc.LinuxFirefoxBrowserFinder;
});
var Nn = f((Nf, qn) => {
  "use strict";

  qn.exports = Bn;
  Bn.sync = $c;
  var Ln = require("fs");
  function Dc(t, e) {
    var r = e.pathExt !== void 0 ? e.pathExt : process.env.PATHEXT;
    if (!r || (r = r.split(";"), r.indexOf("") !== -1)) return !0;
    for (var s = 0; s < r.length; s++) {
      var n = r[s].toLowerCase();
      if (n && t.substr(-n.length).toLowerCase() === n) return !0;
    }
    return !1;
  }
  function Rn(t, e, r) {
    return !t.isSymbolicLink() && !t.isFile() ? !1 : Dc(e, r);
  }
  function Bn(t, e, r) {
    Ln.stat(t, function (s, n) {
      r(s, s ? !1 : Rn(n, t, e));
    });
  }
  function $c(t, e) {
    return Rn(Ln.statSync(t), t, e);
  }
});
var Un = f((Mf, $n) => {
  "use strict";

  $n.exports = Fn;
  Fn.sync = Uc;
  var Mn = require("fs");
  function Fn(t, e, r) {
    Mn.stat(t, function (s, n) {
      r(s, s ? !1 : Dn(n, e));
    });
  }
  function Uc(t, e) {
    return Dn(Mn.statSync(t), e);
  }
  function Dn(t, e) {
    return t.isFile() && Gc(t, e);
  }
  function Gc(t, e) {
    var r = t.mode,
      s = t.uid,
      n = t.gid,
      i = e.uid !== void 0 ? e.uid : process.getuid && process.getuid(),
      o = e.gid !== void 0 ? e.gid : process.getgid && process.getgid(),
      a = parseInt("100", 8),
      c = parseInt("010", 8),
      l = parseInt("001", 8),
      u = a | c,
      d = r & l || r & c && n === o || r & a && s === i || r & u && i === 0;
    return d;
  }
});
var Wn = f((Df, Gn) => {
  "use strict";

  var Ff = require("fs"),
    _t;
  process.platform === "win32" || global.TESTING_WINDOWS ? _t = Nn() : _t = Un();
  Gn.exports = vr;
  vr.sync = Wc;
  function vr(t, e, r) {
    if (typeof e == "function" && (r = e, e = {}), !r) {
      if (typeof Promise != "function") throw new TypeError("callback not provided");
      return new Promise(function (s, n) {
        vr(t, e || {}, function (i, o) {
          i ? n(i) : s(o);
        });
      });
    }
    _t(t, e || {}, function (s, n) {
      s && (s.code === "EACCES" || e && e.ignoreErrors) && (s = null, n = !1), r(s, n);
    });
  }
  function Wc(t, e) {
    try {
      return _t.sync(t, e || {});
    } catch (r) {
      if (e && e.ignoreErrors || r.code === "EACCES") return !1;
      throw r;
    }
  }
});
var Yn = f(($f, Xn) => {
  "use strict";

  var ie = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
    jn = require("path"),
    jc = ie ? ";" : ":",
    Hn = Wn(),
    Vn = t => Object.assign(new Error(`not found: ${t}`), {
      code: "ENOENT"
    }),
    zn = (t, e) => {
      let r = e.colon || jc,
        s = t.match(/\//) || ie && t.match(/\\/) ? [""] : [...(ie ? [process.cwd()] : []), ...(e.path || process.env.PATH || "").split(r)],
        n = ie ? e.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
        i = ie ? n.split(r) : [""];
      return ie && t.indexOf(".") !== -1 && i[0] !== "" && i.unshift(""), {
        pathEnv: s,
        pathExt: i,
        pathExtExe: n
      };
    },
    Kn = (t, e, r) => {
      typeof e == "function" && (r = e, e = {}), e || (e = {});
      let {
          pathEnv: s,
          pathExt: n,
          pathExtExe: i
        } = zn(t, e),
        o = [],
        a = l => new Promise((u, d) => {
          if (l === s.length) return e.all && o.length ? u(o) : d(Vn(t));
          let p = s[l],
            g = /^".*"$/.test(p) ? p.slice(1, -1) : p,
            m = jn.join(g, t),
            h = !g && /^\.[\\\/]/.test(t) ? t.slice(0, 2) + m : m;
          u(c(h, l, 0));
        }),
        c = (l, u, d) => new Promise((p, g) => {
          if (d === n.length) return p(a(u + 1));
          let m = n[d];
          Hn(l + m, {
            pathExt: i
          }, (h, _) => {
            if (!h && _) if (e.all) o.push(l + m);else return p(l + m);
            return p(c(l, u, d + 1));
          });
        });
      return r ? a(0).then(l => r(null, l), r) : a(0);
    },
    Hc = (t, e) => {
      e = e || {};
      let {
          pathEnv: r,
          pathExt: s,
          pathExtExe: n
        } = zn(t, e),
        i = [];
      for (let o = 0; o < r.length; o++) {
        let a = r[o],
          c = /^".*"$/.test(a) ? a.slice(1, -1) : a,
          l = jn.join(c, t),
          u = !c && /^\.[\\\/]/.test(t) ? t.slice(0, 2) + l : l;
        for (let d = 0; d < s.length; d++) {
          let p = u + s[d];
          try {
            if (Hn.sync(p, {
              pathExt: n
            })) if (e.all) i.push(p);else return p;
          } catch {}
        }
      }
      if (e.all && i.length) return i;
      if (e.nothrow) return null;
      throw Vn(t);
    };
  Xn.exports = Kn;
  Kn.sync = Hc;
});
var Cr = f((Uf, br) => {
  "use strict";

  var Qn = (t = {}) => {
    let e = t.env || process.env;
    return (t.platform || process.platform) !== "win32" ? "PATH" : Object.keys(e).reverse().find(s => s.toUpperCase() === "PATH") || "Path";
  };
  br.exports = Qn;
  br.exports.default = Qn;
});
var ti = f((Gf, ei) => {
  "use strict";

  var Zn = require("path"),
    Vc = Yn(),
    zc = Cr();
  function Jn(t, e) {
    let r = t.options.env || process.env,
      s = process.cwd(),
      n = t.options.cwd != null,
      i = n && process.chdir !== void 0 && !process.chdir.disabled;
    if (i) try {
      process.chdir(t.options.cwd);
    } catch {}
    let o;
    try {
      o = Vc.sync(t.command, {
        path: r[zc({
          env: r
        })],
        pathExt: e ? Zn.delimiter : void 0
      });
    } catch {} finally {
      i && process.chdir(s);
    }
    return o && (o = Zn.resolve(n ? t.options.cwd : "", o)), o;
  }
  function Kc(t) {
    return Jn(t) || Jn(t, !0);
  }
  ei.exports = Kc;
});
var ri = f((Wf, Or) => {
  "use strict";

  var Pr = /([()\][%!^"`<>&|;, *?])/g;
  function Xc(t) {
    return t = t.replace(Pr, "^$1"), t;
  }
  function Yc(t, e) {
    return t = `${t}`, t = t.replace(/(\\*)"/g, '$1$1\\"'), t = t.replace(/(\\*)$/, "$1$1"), t = `"${t}"`, t = t.replace(Pr, "^$1"), e && (t = t.replace(Pr, "^$1")), t;
  }
  Or.exports.command = Xc;
  Or.exports.argument = Yc;
});
var ni = f((jf, si) => {
  "use strict";

  si.exports = /^#!(.*)/;
});
var oi = f((Hf, ii) => {
  "use strict";

  var Qc = ni();
  ii.exports = (t = "") => {
    let e = t.match(Qc);
    if (!e) return null;
    let [r, s] = e[0].replace(/#! ?/, "").split(" "),
      n = r.split("/").pop();
    return n === "env" ? s : s ? `${n} ${s}` : n;
  };
});
var ci = f((Vf, ai) => {
  "use strict";

  var Tr = require("fs"),
    Zc = oi();
  function Jc(t) {
    let r = Buffer.alloc(150),
      s;
    try {
      s = Tr.openSync(t, "r"), Tr.readSync(s, r, 0, 150, 0), Tr.closeSync(s);
    } catch {}
    return Zc(r.toString());
  }
  ai.exports = Jc;
});
var di = f((zf, fi) => {
  "use strict";

  var el = require("path"),
    li = ti(),
    ui = ri(),
    tl = ci(),
    rl = process.platform === "win32",
    sl = /\.(?:com|exe)$/i,
    nl = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
  function il(t) {
    t.file = li(t);
    let e = t.file && tl(t.file);
    return e ? (t.args.unshift(t.file), t.command = e, li(t)) : t.file;
  }
  function ol(t) {
    if (!rl) return t;
    let e = il(t),
      r = !sl.test(e);
    if (t.options.forceShell || r) {
      let s = nl.test(e);
      t.command = el.normalize(t.command), t.command = ui.command(t.command), t.args = t.args.map(i => ui.argument(i, s));
      let n = [t.command].concat(t.args).join(" ");
      t.args = ["/d", "/s", "/c", `"${n}"`], t.command = process.env.comspec || "cmd.exe", t.options.windowsVerbatimArguments = !0;
    }
    return t;
  }
  function al(t, e, r) {
    e && !Array.isArray(e) && (r = e, e = null), e = e ? e.slice(0) : [], r = Object.assign({}, r);
    let s = {
      command: t,
      args: e,
      options: r,
      file: void 0,
      original: {
        command: t,
        args: e
      }
    };
    return r.shell ? s : ol(s);
  }
  fi.exports = al;
});
var mi = f((Kf, pi) => {
  "use strict";

  var kr = process.platform === "win32";
  function Ir(t, e) {
    return Object.assign(new Error(`${e} ${t.command} ENOENT`), {
      code: "ENOENT",
      errno: "ENOENT",
      syscall: `${e} ${t.command}`,
      path: t.command,
      spawnargs: t.args
    });
  }
  function cl(t, e) {
    if (!kr) return;
    let r = t.emit;
    t.emit = function (s, n) {
      if (s === "exit") {
        let i = hi(n, e, "spawn");
        if (i) return r.call(t, "error", i);
      }
      return r.apply(t, arguments);
    };
  }
  function hi(t, e) {
    return kr && t === 1 && !e.file ? Ir(e.original, "spawn") : null;
  }
  function ll(t, e) {
    return kr && t === 1 && !e.file ? Ir(e.original, "spawnSync") : null;
  }
  pi.exports = {
    hookChildProcess: cl,
    verifyENOENT: hi,
    verifyENOENTSync: ll,
    notFoundError: Ir
  };
});
var _i = f((Xf, oe) => {
  "use strict";

  var gi = require("child_process"),
    Ar = di(),
    Lr = mi();
  function yi(t, e, r) {
    let s = Ar(t, e, r),
      n = gi.spawn(s.command, s.args, s.options);
    return Lr.hookChildProcess(n, s), n;
  }
  function ul(t, e, r) {
    let s = Ar(t, e, r),
      n = gi.spawnSync(s.command, s.args, s.options);
    return n.error = n.error || Lr.verifyENOENTSync(n.status, s), n;
  }
  oe.exports = yi;
  oe.exports.spawn = yi;
  oe.exports.sync = ul;
  oe.exports._parse = Ar;
  oe.exports._enoent = Lr;
});
var xi = f((Yf, wi) => {
  "use strict";

  wi.exports = t => {
    let e = typeof t == "string" ? `
` : 10,
      r = typeof t == "string" ? "\r" : 13;
    return t[t.length - 1] === e && (t = t.slice(0, t.length - 1)), t[t.length - 1] === r && (t = t.slice(0, t.length - 1)), t;
  };
});
var vi = f((Qf, Ie) => {
  "use strict";

  var ke = require("path"),
    Si = Cr(),
    Ei = t => {
      t = {
        cwd: process.cwd(),
        path: process.env[Si()],
        execPath: process.execPath,
        ...t
      };
      let e,
        r = ke.resolve(t.cwd),
        s = [];
      for (; e !== r;) s.push(ke.join(r, "node_modules/.bin")), e = r, r = ke.resolve(r, "..");
      let n = ke.resolve(t.cwd, t.execPath, "..");
      return s.push(n), s.concat(t.path).join(ke.delimiter);
    };
  Ie.exports = Ei;
  Ie.exports.default = Ei;
  Ie.exports.env = t => {
    t = {
      env: process.env,
      ...t
    };
    let e = {
        ...t.env
      },
      r = Si({
        env: e
      });
    return t.path = e[r], e[r] = Ie.exports(t), e;
  };
});
var Ci = f((Zf, Rr) => {
  "use strict";

  var bi = (t, e) => {
    for (let r of Reflect.ownKeys(e)) Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
    return t;
  };
  Rr.exports = bi;
  Rr.exports.default = bi;
});
var Oi = f((Jf, xt) => {
  "use strict";

  var fl = Ci(),
    wt = new WeakMap(),
    Pi = (t, e = {}) => {
      if (typeof t != "function") throw new TypeError("Expected a function");
      let r,
        s = 0,
        n = t.displayName || t.name || "<anonymous>",
        i = function (...o) {
          if (wt.set(i, ++s), s === 1) r = t.apply(this, o), t = null;else if (e.throw === !0) throw new Error(`Function \`${n}\` can only be called once`);
          return r;
        };
      return fl(i, t), wt.set(i, s), i;
    };
  xt.exports = Pi;
  xt.exports.default = Pi;
  xt.exports.callCount = t => {
    if (!wt.has(t)) throw new Error(`The given function \`${t.name}\` is not wrapped by the \`onetime\` package`);
    return wt.get(t);
  };
});
var Ti = f(St => {
  "use strict";

  Object.defineProperty(St, "__esModule", {
    value: !0
  });
  St.SIGNALS = void 0;
  var dl = [{
    name: "SIGHUP",
    number: 1,
    action: "terminate",
    description: "Terminal closed",
    standard: "posix"
  }, {
    name: "SIGINT",
    number: 2,
    action: "terminate",
    description: "User interruption with CTRL-C",
    standard: "ansi"
  }, {
    name: "SIGQUIT",
    number: 3,
    action: "core",
    description: "User interruption with CTRL-\\",
    standard: "posix"
  }, {
    name: "SIGILL",
    number: 4,
    action: "core",
    description: "Invalid machine instruction",
    standard: "ansi"
  }, {
    name: "SIGTRAP",
    number: 5,
    action: "core",
    description: "Debugger breakpoint",
    standard: "posix"
  }, {
    name: "SIGABRT",
    number: 6,
    action: "core",
    description: "Aborted",
    standard: "ansi"
  }, {
    name: "SIGIOT",
    number: 6,
    action: "core",
    description: "Aborted",
    standard: "bsd"
  }, {
    name: "SIGBUS",
    number: 7,
    action: "core",
    description: "Bus error due to misaligned, non-existing address or paging error",
    standard: "bsd"
  }, {
    name: "SIGEMT",
    number: 7,
    action: "terminate",
    description: "Command should be emulated but is not implemented",
    standard: "other"
  }, {
    name: "SIGFPE",
    number: 8,
    action: "core",
    description: "Floating point arithmetic error",
    standard: "ansi"
  }, {
    name: "SIGKILL",
    number: 9,
    action: "terminate",
    description: "Forced termination",
    standard: "posix",
    forced: !0
  }, {
    name: "SIGUSR1",
    number: 10,
    action: "terminate",
    description: "Application-specific signal",
    standard: "posix"
  }, {
    name: "SIGSEGV",
    number: 11,
    action: "core",
    description: "Segmentation fault",
    standard: "ansi"
  }, {
    name: "SIGUSR2",
    number: 12,
    action: "terminate",
    description: "Application-specific signal",
    standard: "posix"
  }, {
    name: "SIGPIPE",
    number: 13,
    action: "terminate",
    description: "Broken pipe or socket",
    standard: "posix"
  }, {
    name: "SIGALRM",
    number: 14,
    action: "terminate",
    description: "Timeout or timer",
    standard: "posix"
  }, {
    name: "SIGTERM",
    number: 15,
    action: "terminate",
    description: "Termination",
    standard: "ansi"
  }, {
    name: "SIGSTKFLT",
    number: 16,
    action: "terminate",
    description: "Stack is empty or overflowed",
    standard: "other"
  }, {
    name: "SIGCHLD",
    number: 17,
    action: "ignore",
    description: "Child process terminated, paused or unpaused",
    standard: "posix"
  }, {
    name: "SIGCLD",
    number: 17,
    action: "ignore",
    description: "Child process terminated, paused or unpaused",
    standard: "other"
  }, {
    name: "SIGCONT",
    number: 18,
    action: "unpause",
    description: "Unpaused",
    standard: "posix",
    forced: !0
  }, {
    name: "SIGSTOP",
    number: 19,
    action: "pause",
    description: "Paused",
    standard: "posix",
    forced: !0
  }, {
    name: "SIGTSTP",
    number: 20,
    action: "pause",
    description: 'Paused using CTRL-Z or "suspend"',
    standard: "posix"
  }, {
    name: "SIGTTIN",
    number: 21,
    action: "pause",
    description: "Background process cannot read terminal input",
    standard: "posix"
  }, {
    name: "SIGBREAK",
    number: 21,
    action: "terminate",
    description: "User interruption with CTRL-BREAK",
    standard: "other"
  }, {
    name: "SIGTTOU",
    number: 22,
    action: "pause",
    description: "Background process cannot write to terminal output",
    standard: "posix"
  }, {
    name: "SIGURG",
    number: 23,
    action: "ignore",
    description: "Socket received out-of-band data",
    standard: "bsd"
  }, {
    name: "SIGXCPU",
    number: 24,
    action: "core",
    description: "Process timed out",
    standard: "bsd"
  }, {
    name: "SIGXFSZ",
    number: 25,
    action: "core",
    description: "File too big",
    standard: "bsd"
  }, {
    name: "SIGVTALRM",
    number: 26,
    action: "terminate",
    description: "Timeout or timer",
    standard: "bsd"
  }, {
    name: "SIGPROF",
    number: 27,
    action: "terminate",
    description: "Timeout or timer",
    standard: "bsd"
  }, {
    name: "SIGWINCH",
    number: 28,
    action: "ignore",
    description: "Terminal window size changed",
    standard: "bsd"
  }, {
    name: "SIGIO",
    number: 29,
    action: "terminate",
    description: "I/O is available",
    standard: "other"
  }, {
    name: "SIGPOLL",
    number: 29,
    action: "terminate",
    description: "Watched event",
    standard: "other"
  }, {
    name: "SIGINFO",
    number: 29,
    action: "ignore",
    description: "Request for process information",
    standard: "other"
  }, {
    name: "SIGPWR",
    number: 30,
    action: "terminate",
    description: "Device running out of power",
    standard: "systemv"
  }, {
    name: "SIGSYS",
    number: 31,
    action: "core",
    description: "Invalid system call",
    standard: "other"
  }, {
    name: "SIGUNUSED",
    number: 31,
    action: "terminate",
    description: "Invalid system call",
    standard: "other"
  }];
  St.SIGNALS = dl;
});
var Br = f(ae => {
  "use strict";

  Object.defineProperty(ae, "__esModule", {
    value: !0
  });
  ae.SIGRTMAX = ae.getRealtimeSignals = void 0;
  var hl = function () {
    let t = Ii - ki + 1;
    return Array.from({
      length: t
    }, pl);
  };
  ae.getRealtimeSignals = hl;
  var pl = function (t, e) {
      return {
        name: `SIGRT${e + 1}`,
        number: ki + e,
        action: "terminate",
        description: "Application-specific signal (realtime)",
        standard: "posix"
      };
    },
    ki = 34,
    Ii = 64;
  ae.SIGRTMAX = Ii;
});
var Ai = f(Et => {
  "use strict";

  Object.defineProperty(Et, "__esModule", {
    value: !0
  });
  Et.getSignals = void 0;
  var ml = require("os"),
    gl = Ti(),
    yl = Br(),
    _l = function () {
      let t = (0, yl.getRealtimeSignals)();
      return [...gl.SIGNALS, ...t].map(wl);
    };
  Et.getSignals = _l;
  var wl = function ({
    name: t,
    number: e,
    description: r,
    action: s,
    forced: n = !1,
    standard: i
  }) {
    let {
        signals: {
          [t]: o
        }
      } = ml.constants,
      a = o !== void 0;
    return {
      name: t,
      number: a ? o : e,
      description: r,
      supported: a,
      action: s,
      forced: n,
      standard: i
    };
  };
});
var Ri = f(ce => {
  "use strict";

  Object.defineProperty(ce, "__esModule", {
    value: !0
  });
  ce.signalsByNumber = ce.signalsByName = void 0;
  var xl = require("os"),
    Li = Ai(),
    Sl = Br(),
    El = function () {
      return (0, Li.getSignals)().reduce(vl, {});
    },
    vl = function (t, {
      name: e,
      number: r,
      description: s,
      supported: n,
      action: i,
      forced: o,
      standard: a
    }) {
      return {
        ...t,
        [e]: {
          name: e,
          number: r,
          description: s,
          supported: n,
          action: i,
          forced: o,
          standard: a
        }
      };
    },
    bl = El();
  ce.signalsByName = bl;
  var Cl = function () {
      let t = (0, Li.getSignals)(),
        e = Sl.SIGRTMAX + 1,
        r = Array.from({
          length: e
        }, (s, n) => Pl(n, t));
      return Object.assign({}, ...r);
    },
    Pl = function (t, e) {
      let r = Ol(t, e);
      if (r === void 0) return {};
      let {
        name: s,
        description: n,
        supported: i,
        action: o,
        forced: a,
        standard: c
      } = r;
      return {
        [t]: {
          name: s,
          number: t,
          description: n,
          supported: i,
          action: o,
          forced: a,
          standard: c
        }
      };
    },
    Ol = function (t, e) {
      let r = e.find(({
        name: s
      }) => xl.constants.signals[s] === t);
      return r !== void 0 ? r : e.find(s => s.number === t);
    },
    Tl = Cl();
  ce.signalsByNumber = Tl;
});
var qi = f((nd, Bi) => {
  "use strict";

  var {
      signalsByName: kl
    } = Ri(),
    Il = ({
      timedOut: t,
      timeout: e,
      errorCode: r,
      signal: s,
      signalDescription: n,
      exitCode: i,
      isCanceled: o
    }) => t ? `timed out after ${e} milliseconds` : o ? "was canceled" : r !== void 0 ? `failed with ${r}` : s !== void 0 ? `was killed with ${s} (${n})` : i !== void 0 ? `failed with exit code ${i}` : "failed",
    Al = ({
      stdout: t,
      stderr: e,
      all: r,
      error: s,
      signal: n,
      exitCode: i,
      command: o,
      escapedCommand: a,
      timedOut: c,
      isCanceled: l,
      killed: u,
      parsed: {
        options: {
          timeout: d
        }
      }
    }) => {
      i = i === null ? void 0 : i, n = n === null ? void 0 : n;
      let p = n === void 0 ? void 0 : kl[n].description,
        g = s && s.code,
        h = `Command ${Il({
          timedOut: c,
          timeout: d,
          errorCode: g,
          signal: n,
          signalDescription: p,
          exitCode: i,
          isCanceled: l
        })}: ${o}`,
        _ = Object.prototype.toString.call(s) === "[object Error]",
        k = _ ? `${h}
${s.message}` : h,
        A = [k, e, t].filter(Boolean).join(`
`);
      return _ ? (s.originalMessage = s.message, s.message = A) : s = new Error(A), s.shortMessage = k, s.command = o, s.escapedCommand = a, s.exitCode = i, s.signal = n, s.signalDescription = p, s.stdout = t, s.stderr = e, r !== void 0 && (s.all = r), "bufferedData" in s && delete s.bufferedData, s.failed = !0, s.timedOut = !!c, s.isCanceled = l, s.killed = u && !c, s;
    };
  Bi.exports = Al;
});