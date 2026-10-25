var hp = E((Fb, up) => {
  var op = Va(),
    _S = uc(),
    vS = dc(),
    ip = di(),
    RS = Lh(),
    Oi = Hh(),
    sp = $h(),
    Ac = zh(),
    cp = Qh(),
    Nt = Xh(),
    wS = np(),
    {
      KeyObject: kS,
      createSecretKey: PS,
      createPrivateKey: OS
    } = require("crypto"),
    lp = ["RS256", "RS384", "RS512", "ES256", "ES384", "ES512", "HS256", "HS384", "HS512", "none"];
  _S && lp.splice(3, 0, "PS256", "PS384", "PS512");
  var bS = {
      expiresIn: {
        isValid: function (r) {
          return sp(r) || Nt(r) && r;
        },
        message: '"expiresIn" should be a number of seconds or string representing a timespan'
      },
      notBefore: {
        isValid: function (r) {
          return sp(r) || Nt(r) && r;
        },
        message: '"notBefore" should be a number of seconds or string representing a timespan'
      },
      audience: {
        isValid: function (r) {
          return Nt(r) || Array.isArray(r);
        },
        message: '"audience" must be a string or array'
      },
      algorithm: {
        isValid: RS.bind(null, lp),
        message: '"algorithm" must be a valid string enum value'
      },
      header: {
        isValid: cp,
        message: '"header" must be an object'
      },
      encoding: {
        isValid: Nt,
        message: '"encoding" must be a string'
      },
      issuer: {
        isValid: Nt,
        message: '"issuer" must be a string'
      },
      subject: {
        isValid: Nt,
        message: '"subject" must be a string'
      },
      jwtid: {
        isValid: Nt,
        message: '"jwtid" must be a string'
      },
      noTimestamp: {
        isValid: Oi,
        message: '"noTimestamp" must be a boolean'
      },
      keyid: {
        isValid: Nt,
        message: '"keyid" must be a string'
      },
      mutatePayload: {
        isValid: Oi,
        message: '"mutatePayload" must be a boolean'
      },
      allowInsecureKeySizes: {
        isValid: Oi,
        message: '"allowInsecureKeySizes" must be a boolean'
      },
      allowInvalidAsymmetricKeyTypes: {
        isValid: Oi,
        message: '"allowInvalidAsymmetricKeyTypes" must be a boolean'
      }
    },
    NS = {
      iat: {
        isValid: Ac,
        message: '"iat" should be a number of seconds'
      },
      exp: {
        isValid: Ac,
        message: '"exp" should be a number of seconds'
      },
      nbf: {
        isValid: Ac,
        message: '"nbf" should be a number of seconds'
      }
    };
  function dp(r, e, t, n) {
    if (!cp(t)) throw new Error('Expected "' + n + '" to be a plain object.');
    Object.keys(t).forEach(function (o) {
      let i = r[o];
      if (!i) {
        if (!e) throw new Error('"' + o + '" is not allowed in "' + n + '"');
        return;
      }
      if (!i.isValid(t[o])) throw new Error(i.message);
    });
  }
  function MS(r) {
    return dp(bS, !1, r, "options");
  }
  function DS(r) {
    return dp(NS, !0, r, "payload");
  }
  var ap = {
      audience: "aud",
      issuer: "iss",
      subject: "sub",
      jwtid: "jti"
    },
    US = ["expiresIn", "notBefore", "noTimestamp", "audience", "issuer", "subject", "jwtid"];
  up.exports = function (r, e, t, n) {
    typeof t == "function" ? (n = t, t = {}) : t = t || {};
    let o = typeof r == "object" && !Buffer.isBuffer(r),
      i = Object.assign({
        alg: t.algorithm || "HS256",
        typ: o ? "JWT" : void 0,
        kid: t.keyid
      }, t.header);
    function s(l) {
      if (n) return n(l);
      throw l;
    }
    if (!e && t.algorithm !== "none") return s(new Error("secretOrPrivateKey must have a value"));
    if (e != null && !(e instanceof kS)) try {
      e = OS(e);
    } catch {
      try {
        e = PS(typeof e == "string" ? Buffer.from(e) : e);
      } catch {
        return s(new Error("secretOrPrivateKey is not valid key material"));
      }
    }
    if (i.alg.startsWith("HS") && e.type !== "secret") return s(new Error(`secretOrPrivateKey must be a symmetric key when using ${i.alg}`));
    if (/^(?:RS|PS|ES)/.test(i.alg)) {
      if (e.type !== "private") return s(new Error(`secretOrPrivateKey must be an asymmetric key when using ${i.alg}`));
      if (!t.allowInsecureKeySizes && !i.alg.startsWith("ES") && e.asymmetricKeyDetails !== void 0 && e.asymmetricKeyDetails.modulusLength < 2048) return s(new Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${i.alg}`));
    }
    if (typeof r > "u") return s(new Error("payload is required"));
    if (o) {
      try {
        DS(r);
      } catch (l) {
        return s(l);
      }
      t.mutatePayload || (r = Object.assign({}, r));
    } else {
      let l = US.filter(function (d) {
        return typeof t[d] < "u";
      });
      if (l.length > 0) return s(new Error("invalid " + l.join(",") + " option for " + typeof r + " payload"));
    }
    if (typeof r.exp < "u" && typeof t.expiresIn < "u") return s(new Error('Bad "options.expiresIn" option the payload already has an "exp" property.'));
    if (typeof r.nbf < "u" && typeof t.notBefore < "u") return s(new Error('Bad "options.notBefore" option the payload already has an "nbf" property.'));
    try {
      MS(t);
    } catch (l) {
      return s(l);
    }
    if (!t.allowInvalidAsymmetricKeyTypes) try {
      vS(i.alg, e);
    } catch (l) {
      return s(l);
    }
    let a = r.iat || Math.floor(Date.now() / 1e3);
    if (t.noTimestamp ? delete r.iat : o && (r.iat = a), typeof t.notBefore < "u") {
      try {
        r.nbf = op(t.notBefore, a);
      } catch (l) {
        return s(l);
      }
      if (typeof r.nbf > "u") return s(new Error('"notBefore" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'));
    }
    if (typeof t.expiresIn < "u" && typeof r == "object") {
      try {
        r.exp = op(t.expiresIn, a);
      } catch (l) {
        return s(l);
      }
      if (typeof r.exp > "u") return s(new Error('"expiresIn" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'));
    }
    Object.keys(ap).forEach(function (l) {
      let d = ap[l];
      if (typeof t[l] < "u") {
        if (typeof r[d] < "u") return s(new Error('Bad "options.' + l + '" option. The payload already has an "' + d + '" property.'));
        r[d] = t[l];
      }
    });
    let c = t.encoding || "utf8";
    if (typeof n == "function") n = n && wS(n), ip.createSign({
      header: i,
      privateKey: e,
      payload: r,
      encoding: c
    }).once("error", n).once("done", function (l) {
      if (!t.allowInsecureKeySizes && /^(?:RS|PS)/.test(i.alg) && l.length < 256) return n(new Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${i.alg}`));
      n(null, l);
    });else {
      let l = ip.sign({
        header: i,
        payload: r,
        secret: e,
        encoding: c
      });
      if (!t.allowInsecureKeySizes && /^(?:RS|PS)/.test(i.alg) && l.length < 256) throw new Error(`secretOrPrivateKey has a minimum key size of 2048 bits for ${i.alg}`);
      return l;
    }
  };
});
var mp = E((Hb, pp) => {
  pp.exports = {
    decode: Ba(),
    verify: bh(),
    sign: hp(),
    JsonWebTokenError: qn(),
    NotBeforeError: qa(),
    TokenExpiredError: Ga()
  };
});
var _c = E(Bi => {
  "use strict";

  Bi.setPassword = () => Promise.resolve();
  Bi.getPassword = () => Promise.resolve();
  Bi.deletePassword = () => Promise.resolve();
});
var AI = {};
pt(AI, {
  activate: () => gI,
  deactivate: () => EI
});
module.exports = ef(AI);
var ve = require("vscode");
var H = J(require("vscode"));
var Re = (function () {
  function r(e) {
    if (this.validateAuthority = !0, !e || typeof e != "object") throw new Error("'parameters' is a required parameter and must be of type 'object'.");
    var t = ["name", "portalUrl", "managementEndpointUrl", "resourceManagerEndpointUrl", "activeDirectoryEndpointUrl", "activeDirectoryResourceId"];
    t.forEach(function (n) {
      if (!e[n] || typeof e[n].valueOf() != "string") throw new Error('Please provide "' + n + '" for the environment and it must be of type "string".');
    }), this.name = e.name, this.portalUrl = e.portalUrl, this.managementEndpointUrl = e.managementEndpointUrl, this.resourceManagerEndpointUrl = e.resourceManagerEndpointUrl, this.activeDirectoryEndpointUrl = e.activeDirectoryEndpointUrl, this.activeDirectoryResourceId = e.activeDirectoryResourceId, this.activeDirectoryGraphApiVersion && (this.activeDirectoryGraphApiVersion = e.activeDirectoryGraphApiVersion), this.activeDirectoryGraphResourceId && (this.activeDirectoryGraphResourceId = e.activeDirectoryGraphResourceId), this.azureDataLakeAnalyticsCatalogAndJobEndpointSuffix && (this.azureDataLakeAnalyticsCatalogAndJobEndpointSuffix = e.azureDataLakeAnalyticsCatalogAndJobEndpointSuffix), this.azureDataLakeStoreFileSystemEndpointSuffix && (this.azureDataLakeStoreFileSystemEndpointSuffix = e.azureDataLakeStoreFileSystemEndpointSuffix), this.batchResourceId && (this.batchResourceId = e.batchResourceId), this.galleryEndpointUrl && (this.galleryEndpointUrl = e.galleryEndpointUrl), this.keyVaultDnsSuffix && (this.keyVaultDnsSuffix = e.keyVaultDnsSuffix), this.publishingProfileUrl && (this.publishingProfileUrl = e.publishingProfileUrl), this.sqlManagementEndpointUrl && (this.sqlManagementEndpointUrl = e.sqlManagementEndpointUrl), this.sqlServerHostnameSuffix && (this.sqlServerHostnameSuffix = e.sqlServerHostnameSuffix), this.storageEndpointSuffix && (this.storageEndpointSuffix = e.storageEndpointSuffix);
  }
  return r.add = function (e) {
    var t = {},
      n = new r(e);
    t[e.name] = n, Object.assign(r, t);
  }, r.get = function (e) {
    if (!e) throw new TypeError("name cannot be null or undefined and must be of type string.");
    return r[e];
  }, r.AzureCloud = {
    name: "AzureCloud",
    portalUrl: "https://portal.azure.com",
    publishingProfileUrl: "https://go.microsoft.com/fwlink/?LinkId=254432",
    managementEndpointUrl: "https://management.core.windows.net",
    resourceManagerEndpointUrl: "https://management.azure.com/",
    sqlManagementEndpointUrl: "https://management.core.windows.net:8443/",
    sqlServerHostnameSuffix: ".database.windows.net",
    galleryEndpointUrl: "https://gallery.azure.com/",
    activeDirectoryEndpointUrl: "https://login.microsoftonline.com/",
    activeDirectoryResourceId: "https://management.core.windows.net/",
    activeDirectoryGraphResourceId: "https://graph.windows.net/",
    batchResourceId: "https://batch.core.windows.net/",
    activeDirectoryGraphApiVersion: "2013-04-05",
    storageEndpointSuffix: "core.windows.net",
    keyVaultDnsSuffix: ".vault.azure.net",
    azureDataLakeStoreFileSystemEndpointSuffix: "azuredatalakestore.net",
    azureDataLakeAnalyticsCatalogAndJobEndpointSuffix: "azuredatalakeanalytics.net",
    validateAuthority: !0
  }, r.ChinaCloud = {
    name: "AzureChinaCloud",
    portalUrl: "https://portal.azure.cn",
    publishingProfileUrl: "https://go.microsoft.com/fwlink/?LinkID=301774",
    managementEndpointUrl: "https://management.core.chinacloudapi.cn",
    resourceManagerEndpointUrl: "https://management.chinacloudapi.cn",
    sqlManagementEndpointUrl: "https://management.core.chinacloudapi.cn:8443/",
    sqlServerHostnameSuffix: ".database.chinacloudapi.cn",
    galleryEndpointUrl: "https://gallery.chinacloudapi.cn/",
    activeDirectoryEndpointUrl: "https://login.chinacloudapi.cn/",
    activeDirectoryResourceId: "https://management.core.chinacloudapi.cn/",
    activeDirectoryGraphResourceId: "https://graph.chinacloudapi.cn/",
    activeDirectoryGraphApiVersion: "2013-04-05",
    batchResourceId: "https://batch.chinacloudapi.cn/",
    storageEndpointSuffix: "core.chinacloudapi.cn",
    keyVaultDnsSuffix: ".vault.azure.cn",
    azureDataLakeStoreFileSystemEndpointSuffix: "N/A",
    azureDataLakeAnalyticsCatalogAndJobEndpointSuffix: "N/A",
    validateAuthority: !0
  }, r.USGovernment = {
    name: "AzureUSGovernment",
    portalUrl: "https://portal.azure.us",
    publishingProfileUrl: "https://manage.windowsazure.us/publishsettings/index",
    managementEndpointUrl: "https://management.core.usgovcloudapi.net",
    resourceManagerEndpointUrl: "https://management.usgovcloudapi.net",
    sqlManagementEndpointUrl: "https://management.core.usgovcloudapi.net:8443/",
    sqlServerHostnameSuffix: ".database.usgovcloudapi.net",
    galleryEndpointUrl: "https://gallery.usgovcloudapi.net/",
    activeDirectoryEndpointUrl: "https://login.microsoftonline.us/",
    activeDirectoryResourceId: "https://management.core.usgovcloudapi.net/",
    activeDirectoryGraphResourceId: "https://graph.windows.net/",
    batchResourceId: "https://batch.core.usgovcloudapi.net/",
    activeDirectoryGraphApiVersion: "2013-04-05",
    storageEndpointSuffix: "core.usgovcloudapi.net",
    keyVaultDnsSuffix: ".vault.usgovcloudapi.net",
    azureDataLakeStoreFileSystemEndpointSuffix: "N/A",
    azureDataLakeAnalyticsCatalogAndJobEndpointSuffix: "N/A",
    validateAuthority: !0
  }, r.GermanCloud = {
    name: "AzureGermanCloud",
    portalUrl: "https://portal.microsoftazure.de/",
    publishingProfileUrl: "https://manage.microsoftazure.de/publishsettings/index",
    managementEndpointUrl: "https://management.core.cloudapi.de",
    resourceManagerEndpointUrl: "https://management.microsoftazure.de",
    sqlManagementEndpointUrl: "https://management.core.cloudapi.de:8443/",
    sqlServerHostnameSuffix: ".database.cloudapi.de",
    galleryEndpointUrl: "https://gallery.cloudapi.de/",
    activeDirectoryEndpointUrl: "https://login.microsoftonline.de/",
    activeDirectoryResourceId: "https://management.core.cloudapi.de/",
    activeDirectoryGraphResourceId: "https://graph.cloudapi.de/",
    batchResourceId: "https://batch.microsoftazure.de/",
    activeDirectoryGraphApiVersion: "2013-04-05",
    storageEndpointSuffix: "core.cloudapi.de",
    keyVaultDnsSuffix: ".vault.microsoftazure.de",
    azureDataLakeStoreFileSystemEndpointSuffix: "N/A",
    azureDataLakeAnalyticsCatalogAndJobEndpointSuffix: "N/A",
    validateAuthority: !0
  }, r;
})();
var R = J(require("vscode")),
  jc = J(require("path"));
var oo = require("vscode"),
  tf = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"];
function rf(r) {
  if (!/^https?$/i.test(r.scheme)) return !1;
  let e = r.authority.split(":")[0];
  return tf.indexOf(e) >= 0;
}
function Hc(r) {
  return oo.env.uiKind === oo.UIKind.Desktop || rf(r) ? !0 : r.scheme !== "https" ? !1 : /(?:^|\.)vscode\.dev$/.test(r.authority) || /(?:^|\.)github\.dev$/.test(r.authority) || /(?:^|\.)github\.localhost$/.test(r.authority);
}
var ur = require("vscode"),
  io = class {
    constructor() {
      this.promiseMap = new Map();
    }
    queue(e, t) {
      let o = (this.promiseMap.get(e) ?? Promise.resolve()).catch(() => {}).then(t).finally(() => {
        this.promiseMap.get(e) === o && this.promiseMap.delete(e);
      });
      return this.promiseMap.set(e, o), o;
    }
  },
  so = class extends ur.Disposable {
    constructor() {
      super(() => this.cancel()), this._token = -1;
    }
    cancel() {
      this._token !== -1 && (clearInterval(this._token), this._token = -1);
    }
    cancelAndSet(e, t) {
      this.cancel(), this._token = setInterval(() => {
        e();
      }, t);
    }
  };
function nf(r, e) {
  return new Promise((t, n) => {
    let o = e.onCancellationRequested(() => {
      o.dispose(), n(new ur.CancellationError());
    });
    r.then(t, n).finally(() => o.dispose());
  });
}
function of(r, e) {
  return new Promise((t, n) => {
    let o = setTimeout(() => {
      n(new ur.CancellationError());
    }, e);
    r.then(t, n).finally(() => clearTimeout(o));
  });
}
function Xr(r, e, t) {
  return nf(of(r, t), e);
}
function sf(r) {
  return (e, t = null, n) => {
    let o = !1,
      i;
    return i = r(s => {
      if (!o) return i ? i.dispose() : o = !0, e.call(t, s);
    }, null, n), o && i.dispose(), i;
  };
}
function Bc(r) {
  return new Promise(e => sf(r)(e));
}
var ao = class {
  get isRejected() {
    return this.outcome?.outcome === 1;
  }
  get isResolved() {
    return this.outcome?.outcome === 0;
  }
  get isSettled() {
    return !!this.outcome;
  }
  get value() {
    return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
  }
  constructor() {
    this.p = new Promise((e, t) => {
      this.completeCallback = e, this.errorCallback = t;
    });
  }
  complete(e) {
    return new Promise(t => {
      this.completeCallback(e), this.outcome = {
        outcome: 0,
        value: e
      }, t();
    });
  }
  error(e) {
    return new Promise(t => {
      this.errorCallback(e), this.outcome = {
        outcome: 1,
        value: e
      }, t();
    });
  }
  cancel() {
    return this.error(new ur.CancellationError());
  }
};
function qc(r) {
  return Buffer.from(r, "binary").toString("base64");
}
function ls(r) {
  return Buffer.from(r, "base64").toString("utf8");
}
function Gc() {
  return crypto.randomUUID();
}
function af(r) {
  return ("0" + r.toString(16)).slice(-2);
}
function co() {
  let r = new Uint32Array(28);
  return crypto.getRandomValues(r), Array.from(r, af).join("");
}
function cf(r) {
  let t = new TextEncoder().encode(r);
  return crypto.subtle.digest("SHA-256", t);
}
function lf(r) {
  let e = "",
    t = new Uint8Array(r),
    n = t.byteLength;
  for (let o = 0; o < n; o++) e += String.fromCharCode(t[o]);
  return qc(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function ds(r) {
  let e = await cf(r);
  return lf(e);
}
var $c = J(require("http")),
  us = require("url"),
  Kc = J(require("fs")),
  hs = J(require("path")),
  zc = require("crypto");
function Vc(r, e) {
  Kc.readFile(e, (t, n) => {
    t ? (console.error(t), r.writeHead(404), r.end()) : (r.writeHead(200, {
      "content-length": n.length
    }), r.end(n));
  });
}
var lo = class {
  constructor(e, t) {
    this.nonce = (0, zc.randomBytes)(16).toString("base64");
    if (!e) throw new Error("serveRoot must be defined");
    if (!t) throw new Error("startingRedirect must be defined");
    this._startingRedirect = new us.URL(t);
    let n;
    this._resultPromise = new Promise((o, i) => n = {
      resolve: o,
      reject: i
    }), this._server = $c.createServer((o, i) => {
      let s = new us.URL(o.url, `http://${o.headers.host}`);
      switch (s.pathname) {
        case "/signin":
          {
            (s.searchParams.get("nonce") ?? "").replace(/ /g, "+") !== this.nonce && (i.writeHead(302, {
              location: `/?error=${encodeURIComponent("Nonce does not match.")}`
            }), i.end()), i.writeHead(302, {
              location: this._startingRedirect.toString()
            }), i.end();
            break;
          }
        case "/callback":
          {
            let a = s.searchParams.get("code") ?? void 0,
              c = s.searchParams.get("state") ?? void 0,
              l = (s.searchParams.get("nonce") ?? "").replace(/ /g, "+"),
              d = s.searchParams.get("error") ?? void 0;
            if (d) {
              i.writeHead(302, {
                location: `/?error=${s.searchParams.get("error_description")}`
              }), i.end(), n.reject(new Error(d));
              break;
            }
            if (!a || !c || !l) {
              i.writeHead(400), i.end();
              break;
            }
            if (this.state !== c) {
              i.writeHead(302, {
                location: `/?error=${encodeURIComponent("State does not match.")}`
              }), i.end(), n.reject(new Error("State does not match."));
              break;
            }
            if (this.nonce !== l) {
              i.writeHead(302, {
                location: `/?error=${encodeURIComponent("Nonce does not match.")}`
              }), i.end(), n.reject(new Error("Nonce does not match."));
              break;
            }
            n.resolve({
              code: a,
              state: c
            }), i.writeHead(302, {
              location: "/"
            }), i.end();
            break;
          }
        case "/":
          Vc(i, hs.join(e, "index.html"));
          break;
        default:
          Vc(i, hs.join(e, s.pathname.substring(1)));
          break;
      }
    });
  }
  set state(e) {
    e ? this._startingRedirect.searchParams.set("state", e) : this._startingRedirect.searchParams.delete("state");
  }
  get state() {
    return this._startingRedirect.searchParams.get("state") ?? void 0;
  }
  start() {
    return new Promise((e, t) => {
      if (this._server.listening) throw new Error("Server is already started");
      let n = setTimeout(() => {
        t(new Error("Timeout waiting for port"));
      }, 5e3);
      this._server.on("listening", () => {
        let o = this._server.address();
        if (typeof o == "string") this.port = parseInt(o);else if (o instanceof Object) this.port = o.port;else throw new Error("Unable to determine port");
        clearTimeout(n), this.state = `http://127.0.0.1:${this.port}/callback?nonce=${encodeURIComponent(this.nonce)}`, e(this.port);
      }), this._server.on("error", o => {
        t(new Error(`Error listening to server: ${o}`));
      }), this._server.on("close", () => {
        t(new Error("Closed"));
      }), this._server.listen(0, "127.0.0.1");
    });
  }
  stop() {
    return new Promise((e, t) => {
      if (!this._server.listening) throw new Error("Server is not started");
      this._server.close(n => {
        n ? t(n) : e();
      });
    });
  }
  waitForOAuthResponse() {
    return this._resultPromise;
  }
};
var ps;
try {
  ps = require("electron").net.fetch;
} catch {
  ps = fetch;
}
var Yc = ps;
var ms = "https://vscode.dev/redirect",
  fs = Re.AzureCloud.activeDirectoryEndpointUrl,
  gs = "aebc6443-996d-45c2-90f0-388ff96faa56",
  df = "organizations",
  uf = "9188040d-6c67-4c5b-b112-36a304b66dad",
  hf = "f8cdef31-a31e-4b4a-93e4-5f571e91255a";