eg = class {
        static {
          a(this, "Interpolator");
        }
        constructor(e = {}) {
          this.logger = sn.create("interpolator"), this.options = e, this.format = e?.interpolation?.format || (t => t), this.init(e);
        }
        init(e = {}) {
          e.interpolation || (e.interpolation = {
            escapeValue: !0
          });
          const {
            escape: t,
            escapeValue: r,
            useRawValueToEscape: o,
            prefix: n,
            prefixEscaped: i,
            suffix: c,
            suffixEscaped: s,
            formatSeparator: m,
            unescapeSuffix: l,
            unescapePrefix: u,
            nestingPrefix: d,
            nestingPrefixEscaped: p,
            nestingSuffix: h,
            nestingSuffixEscaped: f,
            nestingOptionsSeparator: g,
            maxReplaces: x,
            alwaysFormat: v
          } = e.interpolation;
          this.escape = t !== void 0 ? t : uT, this.escapeValue = r !== void 0 ? r : !0, this.useRawValueToEscape = o !== void 0 ? o : !1, this.prefix = n ? Vn(n) : i || "{{", this.suffix = c ? Vn(c) : s || "}}", this.formatSeparator = m || ",", this.unescapePrefix = l ? "" : u ? Vn(u) : "-", this.unescapeSuffix = this.unescapePrefix ? "" : l ? Vn(l) : "", this.nestingPrefix = d ? Vn(d) : p || Vn("$t("), this.nestingSuffix = h ? Vn(h) : f || Vn(")"), this.nestingOptionsSeparator = g || ",", this.maxReplaces = x || 1e3, this.alwaysFormat = v !== void 0 ? v : !1, this.resetRegExp();
        }
        reset() {
          this.options && this.init(this.options);
        }
        resetRegExp() {
          const e = a((t, r) => t?.source === r ? (t.lastIndex = 0, t) : new RegExp(r, "g"), "getOrResetRegExp");
          this.regexp = e(this.regexp, `${this.prefix}(.+?)${this.suffix}`), this.regexpUnescape = e(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`), this.nestingRegexp = e(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
        }
        interpolate(e, t, r, o) {
          let n, i, c;
          const s = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {},
            m = a(p => {
              if (!p.includes(this.formatSeparator)) {
                const x = Qx(t, s, p, this.options.keySeparator, this.options.ignoreJSONStructure);
                return this.alwaysFormat ? this.format(x, void 0, r, {
                  ...o,
                  ...t,
                  interpolationkey: p
                }) : x;
              }
              const h = p.split(this.formatSeparator),
                f = h.shift().trim(),
                g = h.join(this.formatSeparator).trim();
              return this.format(Qx(t, s, f, this.options.keySeparator, this.options.ignoreJSONStructure), g, r, {
                ...o,
                ...t,
                interpolationkey: f
              });
            }, "handleFormat");
          this.resetRegExp(), !this.escapeValue && typeof e == "string" && /\$t\([^)]*\{[^}]*\{\{/.test(e) && this.logger.warn("nesting options string contains interpolated variables with escapeValue: false \u2014 if any of those values are attacker-controlled they can inject additional nesting options (e.g. redirect lng/ns). Sanitise untrusted input before passing it to t(), or keep escapeValue: true.");
          const l = o?.missingInterpolationHandler || this.options.missingInterpolationHandler,
            u = o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
          return [{
            regex: this.regexpUnescape,
            safeValue: a(p => p, "safeValue")
          }, {
            regex: this.regexp,
            safeValue: a(p => this.escapeValue ? this.escape(p) : p, "safeValue")
          }].forEach(p => {
            for (c = 0; n = p.regex.exec(e);) {
              const h = n[1].trim();
              if (i = m(h), i === void 0) {
                if (typeof l == "function") {
                  const g = l(e, n, o);
                  i = qe(g) ? g : "";
                } else if (o && Object.prototype.hasOwnProperty.call(o, h)) i = "";else if (u) {
                  i = n[0];
                  continue;
                } else this.logger.warn(`missed to pass in variable ${h} for interpolating ${e}`), i = "";
              } else !qe(i) && !this.useRawValueToEscape && (i = Ju(i));
              const f = p.safeValue(i);
              if (e = e.replace(n[0], Jx(f)), u ? (p.regex.lastIndex += f.length, p.regex.lastIndex -= n[0].length) : p.regex.lastIndex = 0, c++, c >= this.maxReplaces) break;
            }
          }), e;
        }
        nest(e, t, r = {}) {
          let o, n, i;
          const c = a((s, m) => {
            const l = this.nestingOptionsSeparator;
            if (!s.includes(l)) return s;
            const u = s.split(new RegExp(`${Vn(l)}[ ]*{`));
            let d = `{${u[1]}`;
            s = u[0], d = this.interpolate(d, i);
            const p = d.match(/'/g),
              h = d.match(/"/g);
            ((p?.length ?? 0) % 2 === 0 && !h || (h?.length ?? 0) % 2 !== 0) && (d = d.replace(/'/g, '"'));
            try {
              i = JSON.parse(d), m && (i = {
                ...m,
                ...i
              });
            } catch (f) {
              return this.logger.warn(`failed parsing options string in nesting for key ${s}`, f), `${s}${l}${d}`;
            }
            return i.defaultValue && i.defaultValue.includes(this.prefix) && delete i.defaultValue, s;
          }, "handleHasOptions");
          for (; o = this.nestingRegexp.exec(e);) {
            let s = [];
            i = {
              ...r
            }, i = i.replace && !qe(i.replace) ? i.replace : i, i.applyPostProcessor = !1, delete i.defaultValue;
            const m = /{.*}/s.test(o[1]) ? o[1].lastIndexOf("}") + 1 : o[1].indexOf(this.formatSeparator);
            if (m !== -1 && (s = o[1].slice(m).split(this.formatSeparator).map(l => l.trim()).filter(Boolean), o[1] = o[1].slice(0, m)), n = t(c.call(this, o[1].trim(), i), i), n && o[0] === e && !qe(n)) return n;
            qe(n) || (n = Ju(n)), n || (this.logger.warn(`missed to resolve ${o[1]} for nesting ${e}`), n = ""), s.length && (n = s.reduce((l, u) => this.format(l, u, r.lng, {
              ...r,
              interpolationkey: o[1].trim()
            }), n.trim())), e = e.replace(o[0], Jx(Ju(n))), this.regexp.lastIndex = 0;
          }
          return e;
        }
      }, bT = a(e => {
        let t = e.toLowerCase().trim();
        const r = {};
        if (e.includes("(")) {
          const o = e.split("(");
          t = o[0].toLowerCase().trim();
          const n = o[1].slice(0, -1);
          t === "currency" && !n.includes(":") ? r.currency || (r.currency = n.trim()) : t === "relativetime" && !n.includes(":") ? r.range || (r.range = n.trim()) : n.split(";").forEach(c => {
            if (c) {
              const [s, ...m] = c.split(":"),
                l = m.join(":").trim().replace(/^'+|'+$/g, ""),
                u = s.trim();
              r[u] || (r[u] = l), l === "false" && (r[u] = !1), l === "true" && (r[u] = !0), isNaN(l) || (r[u] = parseInt(l, 10));
            }
          });
        }
        return {
          formatName: t,
          formatOptions: r
        };
      }, "parseFormatStr"), tg = a(e => {
        const t = {};
        return (r, o, n) => {
          let i = n;
          n && n.interpolationkey && n.formatParams && n.formatParams[n.interpolationkey] && n[n.interpolationkey] && (i = {
            ...i,
            [n.interpolationkey]: void 0
          });
          const c = o + JSON.stringify(i);
          let s = t[c];
          return s || (s = e(Vc(o), n), t[c] = s), s(r);
        };
      }, "createCachedFormatter"), wT = a(e => (t, r, o) => e(Vc(r), o)(t), "createNonCachedFormatter"), yT = class {
        static {
          a(this, "Formatter");
        }
        constructor(e = {}) {
          this.logger = sn.create("formatter"), this.options = e, this.init(e);
        }
        init(e, t = {
          interpolation: {}
        }) {
          this.formatSeparator = t.interpolation.formatSeparator || ",";
          const r = t.cacheInBuiltFormats ? tg : wT;
          this.formats = {
            number: r((o, n) => {
              const i = new Intl.NumberFormat(o, {
                ...n
              });
              return c => i.format(c);
            }),
            currency: r((o, n) => {
              const i = new Intl.NumberFormat(o, {
                ...n,
                style: "currency"
              });
              return c => i.format(c);
            }),
            datetime: r((o, n) => {
              const i = new Intl.DateTimeFormat(o, {
                ...n
              });
              return c => i.format(c);
            }),
            relativetime: r((o, n) => {
              const i = new Intl.RelativeTimeFormat(o, {
                ...n
              });
              return c => i.format(c, n.range || "day");
            }),
            list: r((o, n) => {
              const i = new Intl.ListFormat(o, {
                ...n
              });
              return c => i.format(c);
            })
          };
        }
        add(e, t) {
          this.formats[e.toLowerCase().trim()] = t;
        }
        addCached(e, t) {
          this.formats[e.toLowerCase().trim()] = tg(t);
        }
        format(e, t, r, o = {}) {
          if (!t || e == null) return e;
          const n = t.split(this.formatSeparator),
            i = [];
          for (let s = 0; s < n.length; s++) {
            let m = n[s];
            for (; m.indexOf("(") > -1 && !m.includes(")") && s + 1 < n.length;) m = `${m}${this.formatSeparator}${n[++s]}`;
            i.push(m);
          }
          return i.reduce((s, m) => {
            const {
              formatName: l,
              formatOptions: u
            } = bT(m);
            if (this.formats[l]) {
              let d = s;
              try {
                const p = o?.formatParams?.[o.interpolationkey] || {},
                  h = p.locale || p.lng || o.locale || o.lng || r;
                d = this.formats[l](s, h, {
                  ...u,
                  ...o,
                  ...p
                });
              } catch (p) {
                this.logger.warn(p);
              }
              return d;
            } else this.logger.warn(`there was no format function for ${l}`);
            return s;
          }, e);
        }
      }, ST = a((e, t) => {
        e.pending[t] !== void 0 && (delete e.pending[t], e.pendingCount--);
      }, "removePending"), CT = class extends vm {
        static {
          a(this, "Connector");
        }
        constructor(e, t, r, o = {}) {
          super(), this.backend = e, this.store = t, this.services = r, this.languageUtils = r.languageUtils, this.options = o, this.logger = sn.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = o.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = o.maxRetries >= 0 ? o.maxRetries : 5, this.retryTimeout = o.retryTimeout >= 1 ? o.retryTimeout : 350, this.state = {}, this.queue = [], this.backend?.init?.(r, o.backend, o);
        }
        queueLoad(e, t, r, o) {
          const n = {},
            i = {},
            c = {},
            s = {};
          return e.forEach(m => {
            let l = !0;
            t.forEach(u => {
              const d = `${m}|${u}`;
              !r.reload && this.store.hasResourceBundle(m, u) ? this.state[d] = 2 : this.state[d] < 0 || (this.state[d] === 1 ? i[d] === void 0 && (i[d] = !0) : (this.state[d] = 1, l = !1, i[d] === void 0 && (i[d] = !0), n[d] === void 0 && (n[d] = !0), s[u] === void 0 && (s[u] = !0)));
            }), l || (c[m] = !0);
          }), (Object.keys(n).length || Object.keys(i).length) && this.queue.push({
            pending: i,
            pendingCount: Object.keys(i).length,
            loaded: {},
            errors: [],
            callback: o
          }), {
            toLoad: Object.keys(n),
            pending: Object.keys(i),
            toLoadLanguages: Object.keys(c),
            toLoadNamespaces: Object.keys(s)
          };
        }
        loaded(e, t, r) {
          const o = e.split("|"),
            n = o[0],
            i = o[1];
          t && this.emit("failedLoading", n, i, t), !t && r && this.store.addResourceBundle(n, i, r, void 0, void 0, {
            skipCopy: !0
          }), this.state[e] = t ? -1 : 2, t && r && (this.state[e] = 0);
          const c = {};
          this.queue.forEach(s => {
            sT(s.loaded, [n], i), ST(s, e), t && s.errors.push(t), s.pendingCount === 0 && !s.done && (Object.keys(s.loaded).forEach(m => {
              c[m] || (c[m] = {});
              const l = s.loaded[m];
              l.length && l.forEach(u => {
                c[m][u] === void 0 && (c[m][u] = !0);
              });
            }), s.done = !0, s.errors.length ? s.callback(s.errors) : s.callback());
          }), this.emit("loaded", c), this.queue = this.queue.filter(s => !s.done);
        }
        read(e, t, r, o = 0, n = this.retryTimeout, i) {
          if (!e.length) return i(null, {});
          if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
              lng: e,
              ns: t,
              fcName: r,
              tried: o,
              wait: n,
              callback: i
            });
            return;
          }
          this.readingCalls++;
          const c = a((m, l) => {
              if (this.readingCalls--, this.waitingReads.length > 0) {
                const u = this.waitingReads.shift();
                this.read(u.lng, u.ns, u.fcName, u.tried, u.wait, u.callback);
              }
              if (m && l && o < this.maxRetries) {
                setTimeout(() => {
                  this.read(e, t, r, o + 1, n * 2, i);
                }, n);
                return;
              }
              i(m, l);
            }, "resolver"),
            s = this.backend[r].bind(this.backend);
          if (s.length === 2) {
            try {
              const m = s(e, t);
              m && typeof m.then == "function" ? m.then(l => c(null, l)).catch(c) : c(null, m);
            } catch (m) {
              c(m);
            }
            return;
          }
          return s(e, t, c);
        }
        prepareLoading(e, t, r = {}, o) {
          if (!this.backend) return this.logger.warn("No backend was added via i18next.use. Will not load resources."), o && o();
          qe(e) && (e = this.languageUtils.toResolveHierarchy(e)), qe(t) && (t = [t]);
          const n = this.queueLoad(e, t, r, o);
          if (!n.toLoad.length) return n.pending.length || o(), null;
          n.toLoad.forEach(i => {
            this.loadOne(i);
          });
        }
        load(e, t, r) {
          this.prepareLoading(e, t, {}, r);
        }
        reload(e, t, r) {
          this.prepareLoading(e, t, {
            reload: !0
          }, r);
        }
        loadOne(e, t = "") {
          const r = e.split("|"),
            o = r[0],
            n = r[1];
          this.read(o, n, "read", void 0, void 0, (i, c) => {
            i && this.logger.warn(`${t}loading namespace ${n} for language ${o} failed`, i), !i && c && this.logger.log(`${t}loaded namespace ${n} for language ${o}`, c), this.loaded(e, i, c);
          });
        }
        saveMissing(e, t, r, o, n, i = {}, c = () => {}) {
          if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(t)) {
            this.logger.warn(`did not save key "${r}" as the namespace "${t}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return;
          }
          if (!(r == null || r === "")) {
            if (this.backend?.create) {
              const s = {
                  ...i,
                  isUpdate: n
                },
                m = this.backend.create.bind(this.backend);
              if (m.length < 6) try {
                let l;
                m.length === 5 ? l = m(e, t, r, o, s) : l = m(e, t, r, o), l && typeof l.then == "function" ? l.then(u => c(null, u)).catch(c) : c(null, l);
              } catch (l) {
                c(l);
              } else m(e, t, r, o, c, s);
            }
            !e || !e[0] || this.store.addResource(e[0], t, r, o);
          }
        }
      }, rd = a(() => ({
        debug: !1,
        initAsync: !0,
        ns: ["translation"],
        defaultNS: ["translation"],
        fallbackLng: ["dev"],
        fallbackNS: !1,
        supportedLngs: !1,
        nonExplicitSupportedLngs: !1,
        load: "all",
        preload: !1,
        keySeparator: ".",
        nsSeparator: ":",
        pluralSeparator: "_",
        contextSeparator: "_",
        enableSelector: !1,
        partialBundledLanguages: !1,
        saveMissing: !1,
        updateMissing: !1,
        saveMissingTo: "fallback",
        saveMissingPlurals: !0,
        missingKeyHandler: !1,
        missingInterpolationHandler: !1,
        postProcess: !1,
        postProcessPassResolved: !1,
        returnNull: !1,
        returnEmptyString: !0,
        returnObjects: !1,
        joinArrays: !1,
        returnedObjectHandler: !1,
        parseMissingKeyHandler: !1,
        appendNamespaceToMissingKey: !1,
        appendNamespaceToCIMode: !1,
        overloadTranslationOptionHandler: a(e => {
          let t = {};
          if (typeof e[1] == "object" && (t = e[1]), qe(e[1]) && (t.defaultValue = e[1]), qe(e[2]) && (t.tDescription = e[2]), typeof e[2] == "object" || typeof e[3] == "object") {
            const r = e[3] || e[2];
            Object.keys(r).forEach(o => {
              t[o] = r[o];
            });
          }
          return t;
        }, "overloadTranslationOptionHandler"),
        interpolation: {
          escapeValue: !0,
          prefix: "{{",
          suffix: "}}",
          formatSeparator: ",",
          unescapePrefix: "-",
          nestingPrefix: "$t(",
          nestingSuffix: ")",
          nestingOptionsSeparator: ",",
          maxReplaces: 1e3,
          skipOnVariables: !0
        },
        cacheInBuiltFormats: !0
      }), "get"), rg = a(e => (qe(e.ns) && (e.ns = [e.ns]), qe(e.fallbackLng) && (e.fallbackLng = [e.fallbackLng]), qe(e.fallbackNS) && (e.fallbackNS = [e.fallbackNS]), e.supportedLngs && !e.supportedLngs.includes("cimode") && (e.supportedLngs = e.supportedLngs.concat(["cimode"])), e), "transformOptions"), bm = a(() => {}, "noop"), ET = a(e => {
        Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(r => {
          typeof e[r] == "function" && (e[r] = e[r].bind(e));
        });
      }, "bindMemberFunctions"), kT = class cx extends vm {
        static {
          a(this, "I18n");
        }
        constructor(t = {}, r) {
          if (super(), this.options = rg(t), this.services = {}, this.logger = sn, this.modules = {
            external: []
          }, ET(this), r && !this.isInitialized && !t.isClone) {
            if (!this.options.initAsync) return this.init(t, r), this;
            setTimeout(() => {
              this.init(t, r);
            }, 0);
          }
        }
        init(t = {}, r) {
          this.isInitializing = !0, typeof t == "function" && (r = t, t = {}), t.defaultNS == null && t.ns && (qe(t.ns) ? t.defaultNS = t.ns : t.ns.includes("translation") || (t.defaultNS = t.ns[0]));
          const o = rd();
          this.options = {
            ...o,
            ...this.options,
            ...rg(t)
          }, this.options.interpolation = {
            ...o.interpolation,
            ...this.options.interpolation
          }, t.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = t.keySeparator), t.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = t.nsSeparator), typeof this.options.overloadTranslationOptionHandler != "function" && (this.options.overloadTranslationOptionHandler = o.overloadTranslationOptionHandler);
          const n = a(l => l ? typeof l == "function" ? new l() : l : null, "createClassOnDemand");
          if (!this.options.isClone) {
            this.modules.logger ? sn.init(n(this.modules.logger), this.options) : sn.init(null, this.options);
            let l;
            this.modules.formatter ? l = this.modules.formatter : l = yT;
            const u = new Xx(this.options);
            this.store = new Kx(this.options.resources, this.options);
            const d = this.services;
            d.logger = sn, d.resourceStore = this.store, d.languageUtils = u, d.pluralResolver = new vT(u, {
              prepend: this.options.pluralSeparator
            }), l && (d.formatter = n(l), d.formatter.init && d.formatter.init(d, this.options), this.options.interpolation.format = d.formatter.format.bind(d.formatter)), d.interpolator = new eg(this.options), d.utils = {
              hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            }, d.backendConnector = new CT(n(this.modules.backend), d.resourceStore, d, this.options), d.backendConnector.on("*", (p, ...h) => {
              this.emit(p, ...h);
            }), this.modules.languageDetector && (d.languageDetector = n(this.modules.languageDetector), d.languageDetector.init && d.languageDetector.init(d, this.options.detection, this.options)), this.modules.i18nFormat && (d.i18nFormat = n(this.modules.i18nFormat), d.i18nFormat.init && d.i18nFormat.init(this)), this.translator = new Yx(this.services, this.options), this.translator.on("*", (p, ...h) => {
              this.emit(p, ...h);
            }), this.modules.external.forEach(p => {
              p.init && p.init(this);
            });
          }
          if (this.format = this.options.interpolation.format, r || (r = bm), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const l = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            l.length > 0 && l[0] !== "dev" && (this.options.lng = l[0]);
          }
          !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(l => {
            this[l] = (...u) => this.store[l](...u);
          }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(l => {
            this[l] = (...u) => (this.store[l](...u), this);
          });
          const s = Lc(),
            m = a(() => {
              const l = a((u, d) => {
                this.isInitializing = !1, this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), s.resolve(d), r(u, d);
              }, "finish");
              if ((this.languages || this.isLanguageChangingTo) && !this.isInitialized) return l(null, this.t.bind(this));
              this.changeLanguage(this.options.lng, l);
            }, "load");
          return this.options.resources || !this.options.initAsync ? m() : setTimeout(m, 0), s;
        }
        loadResources(t, r = bm) {
          let o = r;
          const n = qe(t) ? t : this.language;
          if (typeof t == "function" && (o = t), !this.options.resources || this.options.partialBundledLanguages) {
            if (n?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return o();
            const i = [],
              c = a(s => {
                if (!s || s === "cimode") return;
                this.services.languageUtils.toResolveHierarchy(s).forEach(l => {
                  l !== "cimode" && (i.includes(l) || i.push(l));
                });
              }, "append");
            n ? c(n) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(m => c(m)), this.options.preload?.forEach?.(s => c(s)), this.services.backendConnector.load(i, this.options.ns, s => {
              !s && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), o(s);
            });
          } else o(null);
        }
        reloadResources(t, r, o) {
          const n = Lc();
          return typeof t == "function" && (o = t, t = void 0), typeof r == "function" && (o = r, r = void 0), t || (t = this.languages), r || (r = this.options.ns), o || (o = bm), this.services.backendConnector.reload(t, r, i => {
            n.resolve(), o(i);
          }), n;
        }
        use(t) {
          if (!t) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
          if (!t.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
          return t.type === "backend" && (this.modules.backend = t), (t.type === "logger" || t.log && t.warn && t.error) && (this.modules.logger = t), t.type === "languageDetector" && (this.modules.languageDetector = t), t.type === "i18nFormat" && (this.modules.i18nFormat = t), t.type === "postProcessor" && Wx.addPostProcessor(t), t.type === "formatter" && (this.modules.formatter = t), t.type === "3rdParty" && this.modules.external.push(t), this;
        }
        setResolvedLanguage(t) {
          if (!(!t || !this.languages) && !["cimode", "dev"].includes(t)) {
            for (let r = 0; r < this.languages.length; r++) {
              const o = this.languages[r];
              if (!["cimode", "dev"].includes(o) && this.store.hasLanguageSomeTranslations(o)) {
                this.resolvedLanguage = o;
                break;
              }
            }
            !this.resolvedLanguage && !this.languages.includes(t) && this.store.hasLanguageSomeTranslations(t) && (this.resolvedLanguage = t, this.languages.unshift(t));
          }
        }
        changeLanguage(t, r) {
          this.isLanguageChangingTo = t;
          const o = Lc();
          this.emit("languageChanging", t);
          const n = a(s => {
              this.language = s, this.languages = this.services.languageUtils.toResolveHierarchy(s), this.resolvedLanguage = void 0, this.setResolvedLanguage(s);
            }, "setLngProps"),
            i = a((s, m) => {
              m ? this.isLanguageChangingTo === t && (n(m), this.translator.changeLanguage(m), this.isLanguageChangingTo = void 0, this.emit("languageChanged", m), this.logger.log("languageChanged", m)) : this.isLanguageChangingTo = void 0, o.resolve((...l) => this.t(...l)), r && r(s, (...l) => this.t(...l));
            }, "done"),
            c = a(s => {
              !t && !s && this.services.languageDetector && (s = []);
              const m = qe(s) ? s : s && s[0],
                l = this.store.hasLanguageSomeTranslations(m) ? m : this.services.languageUtils.getBestMatchFromCodes(qe(s) ? [s] : s);
              l && (this.language || n(l), this.translator.language || this.translator.changeLanguage(l), this.services.languageDetector?.cacheUserLanguage?.(l)), this.loadResources(l, u => {
                i(u, l);
              });
            }, "setLng");
          return !t && this.services.languageDetector && !this.services.languageDetector.async ? c(this.services.languageDetector.detect()) : !t && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(c) : this.services.languageDetector.detect(c) : c(t), o;
        }
        getFixedT(t, r, o, n) {
          const i = n?.scopeNs,
            c = a((s, m, ...l) => {
              let u;
              typeof m != "object" ? u = this.options.overloadTranslationOptionHandler([s, m].concat(l)) : u = {
                ...m
              }, u.lng = u.lng || c.lng, u.lngs = u.lngs || c.lngs;
              const d = u.ns !== void 0 && u.ns !== null;
              u.ns = u.ns || c.ns, u.keyPrefix !== "" && (u.keyPrefix = u.keyPrefix || o || c.keyPrefix);
              const p = {
                ...this.options,
                ...u
              };
              Array.isArray(i) && !d && (p.ns = i), typeof u.keyPrefix == "function" && (u.keyPrefix = Ka(u.keyPrefix, p));
              const h = this.options.keySeparator || ".";
              let f;
              return u.keyPrefix && Array.isArray(s) ? f = s.map(g => (typeof g == "function" && (g = Ka(g, p)), `${u.keyPrefix}${h}${g}`)) : (typeof s == "function" && (s = Ka(s, p)), f = u.keyPrefix ? `${u.keyPrefix}${h}${s}` : s), this.t(f, u);
            }, "fixedT");
          return qe(t) ? c.lng = t : c.lngs = t, c.ns = r, c.keyPrefix = o, c;
        }
        t(...t) {
          return this.translator?.translate(...t);
        }
        exists(...t) {
          return this.translator?.exists(...t);
        }
        setDefaultNamespace(t) {
          this.options.defaultNS = t;
        }
        hasLoadedNamespace(t, r = {}) {
          if (!this.isInitialized) return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
          if (!this.languages || !this.languages.length) return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
          const o = r.lng || this.resolvedLanguage || this.languages[0],
            n = this.options ? this.options.fallbackLng : !1,
            i = this.languages[this.languages.length - 1];
          if (o.toLowerCase() === "cimode") return !0;
          const c = a((s, m) => {
            const l = this.services.backendConnector.state[`${s}|${m}`];
            return l === -1 || l === 0 || l === 2;
          }, "loadNotPending");
          if (r.precheck) {
            const s = r.precheck(this, c);
            if (s !== void 0) return s;
          }
          return !!(this.hasResourceBundle(o, t) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || c(o, t) && (!n || c(i, t)));
        }
        loadNamespaces(t, r) {
          const o = Lc();
          return this.options.ns ? (qe(t) && (t = [t]), t.forEach(n => {
            this.options.ns.includes(n) || this.options.ns.push(n);
          }), this.loadResources(n => {
            o.resolve(), r && r(n);
          }), o) : (r && r(), Promise.resolve());
        }
        loadLanguages(t, r) {
          const o = Lc();
          qe(t) && (t = [t]);
          const n = this.options.preload || [],
            i = t.filter(c => !n.includes(c) && this.services.languageUtils.isSupportedCode(c));
          return i.length ? (this.options.preload = n.concat(i), this.loadResources(c => {
            o.resolve(), r && r(c);
          }), o) : (r && r(), Promise.resolve());
        }
        dir(t) {
          if (t || (t = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)), !t) return "rtl";
          try {
            const n = new Intl.Locale(t);
            if (n && n.getTextInfo) {
              const i = n.getTextInfo();
              if (i && i.direction) return i.direction;
            }
          } catch {}
          const r = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"],
            o = this.services?.languageUtils || new Xx(rd());
          return t.toLowerCase().indexOf("-latn") > 1 ? "ltr" : r.includes(o.getLanguagePartFromCode(t)) || t.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
        }
        static createInstance(t = {}, r) {
          const o = new cx(t, r);
          return o.createInstance = cx.createInstance, o;
        }
        cloneInstance(t = {}, r = bm) {
          const o = t.forkResourceStore;
          o && delete t.forkResourceStore;
          const n = {
              ...this.options,
              ...t,
              isClone: !0
            },
            i = new cx(n);
          if ((t.debug !== void 0 || t.prefix !== void 0) && (i.logger = i.logger.clone(t)), ["store", "services", "language"].forEach(s => {
            i[s] = this[s];
          }), i.services = {
            ...this.services
          }, i.services.utils = {
            hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
          }, o) {
            const s = Object.keys(this.store.data).reduce((m, l) => (m[l] = {
              ...this.store.data[l]
            }, m[l] = Object.keys(m[l]).reduce((u, d) => (u[d] = {
              ...m[l][d]
            }, u), m[l]), m), {});
            i.store = new Kx(s, n), i.services.resourceStore = i.store;
          }
          if (t.interpolation) {
            const m = {
                ...rd().interpolation,
                ...this.options.interpolation,
                ...t.interpolation
              },
              l = {
                ...n,
                interpolation: m
              };
            i.services.interpolator = new eg(l);
          }
          return i.translator = new Yx(i.services, n), i.translator.on("*", (s, ...m) => {
            i.emit(s, ...m);
          }), i.init(n, r), i.translator.options = n, i.translator.backendConnector.services.utils = {
            hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
          }, i;
        }
        toJSON() {
          return {
            options: this.options,
            store: this.store,
            language: this.language,
            languages: this.languages,
            resolvedLanguage: this.resolvedLanguage
          };
        }
      }, io = kT.createInstance(), og = io.createInstance, uX = io.dir, dX = io.init, pX = io.loadResources, fX = io.reloadResources, hX = io.use, xX = io.changeLanguage, gX = io.getFixedT, vX = io.t, bX = io.exists, wX = io.setDefaultNamespace, yX = io.hasLoadedNamespace, SX = io.loadNamespaces, CX = io.loadLanguages