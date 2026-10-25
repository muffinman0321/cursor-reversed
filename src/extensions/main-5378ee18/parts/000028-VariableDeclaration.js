const f = class {
        constructor(e, t = !1, r = null) {
          if (null == e || "" === e) throw new Error("UserAgent parameter can't be empty");
          this._ua = e;
          let n = !1;
          "boolean" == typeof t ? (n = t, this._hints = r) : this._hints = null != t && "object" == typeof t ? t : null, this.parsedResult = {}, !0 !== n && this.parse();
        }
        getHints() {
          return this._hints;
        }
        hasBrand(e) {
          if (!this._hints || !Array.isArray(this._hints.brands)) return !1;
          const t = e.toLowerCase();
          return this._hints.brands.some(e => e.brand && e.brand.toLowerCase() === t);
        }
        getBrandVersion(e) {
          if (!this._hints || !Array.isArray(this._hints.brands)) return;
          const t = e.toLowerCase(),
            r = this._hints.brands.find(e => e.brand && e.brand.toLowerCase() === t);
          return r ? r.version : void 0;
        }
        getUA() {
          return this._ua;
        }
        test(e) {
          return e.test(this._ua);
        }
        parseBrowser() {
          this.parsedResult.browser = {};
          const e = l.find(d, e => {
            if ("function" == typeof e.test) return e.test(this);
            if (Array.isArray(e.test)) return e.test.some(e => this.test(e));
            throw new Error("Browser's test function is not valid");
          });
          return e && (this.parsedResult.browser = e.describe(this.getUA(), this)), this.parsedResult.browser;
        }
        getBrowser() {
          return this.parsedResult.browser ? this.parsedResult.browser : this.parseBrowser();
        }
        getBrowserName(e) {
          return e ? String(this.getBrowser().name).toLowerCase() || "" : this.getBrowser().name || "";
        }
        getBrowserVersion() {
          return this.getBrowser().version;
        }
        getOS() {
          return this.parsedResult.os ? this.parsedResult.os : this.parseOS();
        }
        parseOS() {
          this.parsedResult.os = {};
          const e = l.find(p, e => {
            if ("function" == typeof e.test) return e.test(this);
            if (Array.isArray(e.test)) return e.test.some(e => this.test(e));
            throw new Error("Browser's test function is not valid");
          });
          return e && (this.parsedResult.os = e.describe(this.getUA())), this.parsedResult.os;
        }
        getOSName(e) {
          const {
            name: t
          } = this.getOS();
          return e ? String(t).toLowerCase() || "" : t || "";
        }
        getOSVersion() {
          return this.getOS().version;
        }
        getPlatform() {
          return this.parsedResult.platform ? this.parsedResult.platform : this.parsePlatform();
        }
        getPlatformType(e = !1) {
          const {
            type: t
          } = this.getPlatform();
          return e ? String(t).toLowerCase() || "" : t || "";
        }
        parsePlatform() {
          this.parsedResult.platform = {};
          const e = l.find(h, e => {
            if ("function" == typeof e.test) return e.test(this);
            if (Array.isArray(e.test)) return e.test.some(e => this.test(e));
            throw new Error("Browser's test function is not valid");
          });
          return e && (this.parsedResult.platform = e.describe(this.getUA())), this.parsedResult.platform;
        }
        getEngine() {
          return this.parsedResult.engine ? this.parsedResult.engine : this.parseEngine();
        }
        getEngineName(e) {
          return e ? String(this.getEngine().name).toLowerCase() || "" : this.getEngine().name || "";
        }
        parseEngine() {
          this.parsedResult.engine = {};
          const e = l.find(m, e => {
            if ("function" == typeof e.test) return e.test(this);
            if (Array.isArray(e.test)) return e.test.some(e => this.test(e));
            throw new Error("Browser's test function is not valid");
          });
          return e && (this.parsedResult.engine = e.describe(this.getUA())), this.parsedResult.engine;
        }
        parse() {
          return this.parseBrowser(), this.parseOS(), this.parsePlatform(), this.parseEngine(), this;
        }
        getResult() {
          return l.assign({}, this.parsedResult);
        }
        satisfies(e) {
          const t = {};
          let r = 0;
          const n = {};
          let o = 0;
          if (Object.keys(e).forEach(s => {
            const i = e[s];
            "string" == typeof i ? (n[s] = i, o += 1) : "object" == typeof i && (t[s] = i, r += 1);
          }), r > 0) {
            const e = Object.keys(t),
              r = l.find(e, e => this.isOS(e));
            if (r) {
              const e = this.satisfies(t[r]);
              if (void 0 !== e) return e;
            }
            const n = l.find(e, e => this.isPlatform(e));
            if (n) {
              const e = this.satisfies(t[n]);
              if (void 0 !== e) return e;
            }
          }
          if (o > 0) {
            const e = Object.keys(n),
              t = l.find(e, e => this.isBrowser(e, !0));
            if (void 0 !== t) return this.compareVersion(n[t]);
          }
        }
        isBrowser(e, t = !1) {
          const r = this.getBrowserName().toLowerCase();
          let n = e.toLowerCase();
          const o = l.getBrowserTypeByAlias(n);
          return t && o && (n = o.toLowerCase()), n === r;
        }
        compareVersion(e) {
          let t = [0],
            r = e,
            n = !1;
          const o = this.getBrowserVersion();
          if ("string" == typeof o) return ">" === e[0] || "<" === e[0] ? (r = e.substr(1), "=" === e[1] ? (n = !0, r = e.substr(2)) : t = [], ">" === e[0] ? t.push(1) : t.push(-1)) : "=" === e[0] ? r = e.substr(1) : "~" === e[0] && (n = !0, r = e.substr(1)), t.indexOf(l.compareVersions(o, r, n)) > -1;
        }
        isOS(e) {
          return this.getOSName(!0) === String(e).toLowerCase();
        }
        isPlatform(e) {
          return this.getPlatformType(!0) === String(e).toLowerCase();
        }
        isEngine(e) {
          return this.getEngineName(!0) === String(e).toLowerCase();
        }
        is(e, t = !1) {
          return this.isBrowser(e, t) || this.isOS(e) || this.isPlatform(e);
        }
        some(e = []) {
          return e.some(e => this.is(e));
        }
      };
      const g = class {
        static getParser(e, t = !1, r = null) {
          if ("string" != typeof e) throw new Error("UserAgent should be a string");
          return new f(e, t, r);
        }
        static parse(e, t = null) {
          return new f(e, t).getResult();
        }
        static get BROWSER_MAP() {
          return o;
        }
        static get ENGINE_MAP() {
          return a;
        }
        static get OS_MAP() {
          return i;
        }
        static get PLATFORMS_MAP() {
          return s;
        }
      };